import {test} from "node:test";
import assert from "node:assert/strict";
import {castingTime} from "../src/js/voyage.js";
import {ironBed,minerCap,looseOre,archBlocks,quarryWall,quarrySide,makeFoundry,skipFrame,tramWheel,headgear,orePile} from "../src/js/stone.js";
import {followCasting,followOreCart,foundry,heatPhase} from "../src/js/pass.js";
import {faceLamp,braceGate,fitHammer,passPick,railDetails,seamAndScree} from "../src/js/pass-art.js";

const point=p=>assert.ok(p.length===3 && p.every(Number.isFinite),String(p));
const pigment=c=>assert.match(c,/^#[a-f\d]{6}$/i);
class Group {
  position={set:(...p)=>point(p)};
  rotation={};
  children=[];
  scale={set:(...p)=>assert.ok(p.length===3 && p.every(x=>Number.isFinite(x) && x>0))};
  add(item) { this.children.push(item); }
}
class Batch {
  faces=0;
  box(x,y,z,w,h,d,c,roll=0) {
    point([x,y,z]);point([w,h,d]);pigment(c);
    assert.ok(w>0 && h>0 && d>0 && Number.isFinite(roll));
    this.faces+=12;
  }
  face(a,b,c,shade,weight=1) {
    point(a);point(b);point(c);pigment(shade);
    assert.ok(Number.isFinite(weight) && weight>=0);
    this.faces++;
  }
  quad(a,b,c,d,shade,weight) {
    this.face(a,b,c,shade,weight);this.face(a,c,d,shade,weight);
  }
  mesh(name) {
    assert.ok(this.faces>0,name);
    return Object.assign(new Group(),{name,material:{emissive:{set:pigment}},faces:this.faces});
  }
}
function rod(b,a,c,lo,hi,col,sides=8) {
  point(a);point(c);pigment(col);
  assert.ok(lo>0 && hi>0 && sides>=3);
  assert.notDeepEqual(a,c);
  b.faces+=sides*4;
}

test("The strike sits on the nearest triangle along the entire working face",()=>{
  let faces=0;
  const band=[];
  const batch={face(a,b,c) {
    faces++;
    if(a[2]>-95 && Math.min(a[1],b[1],c[1])<.85 && Math.max(a[1],b[1],c[1])>.78)
      band.push([a,b,c]);
  }};
  quarryWall(batch);
  const trace=quarrySide(batch);
  assert.ok(faces<=1932,faces);
  for(let i=0;i<=260;i++) {
    const {x,y,z}=trace(-59.29+i/100);
    assert.ok(x>=-59.19 && x<=-56.91);
    assert.ok(z> -93.97 && z< -93.67);
    assert.ok(Math.abs(y-ironBed(x,z+95))<.12);
    // Independently slice each triangle at tool height, then interpolate
    // between the two points of this slice along the working face.
    let nearest=Infinity;
    for(const tri of band) {
      const u=[];
      for(let j=0;j<3;j++) {
        const a=tri[j],b=tri[(j+1)%3];
        if((a[1]>y)===(b[1]>y)) continue;
        const t=(y-a[1])/(b[1]-a[1]);
        u.push([a[0]+(b[0]-a[0])*t,a[2]+(b[2]-a[2])*t]);
      }
      if(u.length!==2) continue;
      const [a,b]=u,t=(x-a[0])/(b[0]-a[0]);
      if(t>=0 && t<=1) nearest=Math.min(nearest,a[1]+(b[1]-a[1])*t);
    }
    assert.ok(Math.abs(z-nearest)<1e-6,`${x} at ${z}, expected ${nearest}`);
    const emitted=[];
    looseOre({x,y,z,iron:1},0,true,(x,y,z)=>emitted.push([x,y,z]));
    assert.equal(emitted.length,1);
    assert.equal(emitted[0][1],y);
    assert.ok(emitted[0][2]<z);
  }
  const mount=new Batch(),glass=new Batch();
  faceLamp(mount,glass);
  assert.ok(mount.faces && glass.faces && mount.faces+glass.faces<=320);
});

test("Mineral strata, supports, rolling stock and drill accessories have finite geometry",()=>{
  const walls=new Batch(),wheels=new Batch(),tram=new Batch(),bin=new Batch();
  const arc=(x,r)=>Array.from({length:9},(_,i)=>[x,Math.sin(i*Math.PI/8)*r,-95+r*Math.cos(i*Math.PI/8)]);
  archBlocks(walls,arc(-54,2),arc(-55,3.8),arc(-56,5));
  quarryWall(walls);quarrySide(walls);seamAndScree(walls);
  braceGate(new Batch());railDetails(walls,rod);
  skipFrame(bin,tram,rod);
  for(const s of [-1,1]) tramWheel(wheels,rod,s);
  for(const kind of ["iron","coal","metal"]) for(const store of [false,true]) {
    const pile=orePile(new Batch(),kind,21,store);
    assert.ok(pile.faces>=100 && pile.faces<=300);
  }
  const rig=new Batch();
  headgear(rig,rod,-59.6,-95.06);
  let faces=0;
  for(let level=0;level<=3;level++) {
    const tool=passPick(new Batch(),rod,level);
    assert.equal(tool.visible,false);
    assert.ok(tool.faces>faces);
    faces=tool.faces;
    if(level) fitHammer(rig,rod,level);
  }
  assert.ok(walls.faces>2800 && wheels.faces>300 && tram.faces>240 && bin.faces>120);
});

test("Pouring follows the saved clock, cools and stops, quiet mode never throws sparks",()=>{
  const root=new Group();
  let sparks=0;
  const stage={woodlandFX:{burst(kind,...p){assert.equal(kind,"ore");point(p);sparks++;}},gameRef:{port160:{open:false}}};
  const api={Group,Batch,rod,heatPhase,duration:castingTime,site:foundry};
  const scene=makeFoundry(stage,root,api);
  const s={started:true,casting:0,anchored:false};
  const size=scene.shop.children.length;
  assert.equal(root.children.length,1);
  scene.paint(s,false,0);
  assert.ok(!scene.jet.visible && !scene.tops.visible);
  let filled=0;
  for(let j=0;j<=480;j++) {
    const t=j/480;
    s.casting=castingTime*(1-t);
    s.anchored=t===1;
    const phase=heatPhase(t);
    assert.ok(Object.values(phase).every(v=>v>=0 && v<=1));
    assert.ok(phase.fill>=filled);
    filled=phase.fill;
    scene.paint(s,true,t*castingTime);
    assert.ok(!scene.jet.visible);
    assert.equal(sparks,0);
    assert.equal(scene.shop.children.length,size);
    const shot={},target={};
    followCasting(shot,target,t,false);
    point([target.x,shot.lookY,target.z]);
  }
  assert.equal(scene.tops.material.emissiveIntensity,0);
  assert.ok(scene.tops.visible && filled===1);
  scene.paint({...s,casting:4,anchored:false},false,15);
  assert.ok(scene.jet.visible && scene.tops.visible && sparks===1);
  stage.gameRef.port160.open=true;
  scene.paint(s,false,16);
  assert.ok(!scene.shop.visible);
});

test("The ore camera keeps the wagon in frame on both legs at different aspect ratios",()=>{
  for(const ratio of [320/844,.5,1,1.6,2.1]) {
    const shot={},target={};
    let angle;
    for(let i=0;i<513;i++) {
      const t=1-Math.abs(256-i)/256;
      followOreCart(shot,target,t,ratio);
      point([target.x,shot.lookY,target.z]);
      assert.ok(Math.abs(target.x-(-57.1+8.6*t))<.33);
      assert.ok(Math.abs(target.z+95.71)<.3);
      if(angle!==undefined) assert.ok(Math.abs(shot.yaw-angle)<.013);
      angle=shot.yaw;
    }
  }
});

test("A permanent foundry reuses four moulds and hides the previous casting",async()=>{
  const {castings,hotShop}=await import("../src/js/ironworks.js");
  const root=new Group();
  let sparks=0;
  const stage={woodlandFX:{burst(kind,...p){assert.equal(kind,"ore");point(p);sparks++;}},gameRef:{port160:{open:true}}};
  const scene=makeFoundry(stage,root,{Group,Batch,rod,heatPhase,site:hotShop,permanent:true});
  const s={started:true,anchored:true,forge:null};
  const count=scene.shop.children.length;
  scene.paint(s,false,0);
  assert.ok(!scene.shop.visible);
  const pieces=new Set();
  let t=0;
  for(let i=0;i<3;i++) for(const [job,recipe] of Object.entries(castings)) {
    s.forge={job,left:recipe.time/2};
    scene.paint(s,true,t);
    assert.ok(scene.shop.visible && !scene.jet.visible);
    assert.equal(sparks,t);
    scene.paint(s,false,t);
    assert.ok(scene.jet.visible && scene.tops.visible);
    assert.ok(scene.tops.name.endsWith(job));
    assert.ok(scene.tops.material.emissiveIntensity>0);
    pieces.add(scene.tops);
    assert.equal([...pieces].filter(mesh=>mesh.visible).length,1);
    t++;
    assert.equal(sparks,t);
    s.forge={job:"",last:job,left:0};
    scene.paint(s,false,t);
    assert.ok(!scene.jet.visible && scene.tops.visible);
    assert.equal(scene.tops.material.emissiveIntensity,0);
  }
  assert.equal(pieces.size,4);
  assert.equal(scene.shop.children.length,count+4);
});

test("Both casings fit the hero skeleton and include the lit lens in one mesh",()=>{
  for(const hood of [false,true]) {
    const b=new Batch();
    const lens=minerCap(b,rod,hood);
    point(lens);
    assert.ok(lens[0]===0 && lens[1]>3 && lens[2]>.75);
    assert.ok(b.faces>450 && b.faces<=1250,b.faces);
  }
});

test("Loose minerals leave the seam, land, bounce, stop and fade within the next cycle",()=>{
  for(const low of [true,false]) for(const level of [0,1,2,3]) {
    const target={x:-58.3,z:-93.87,iron:1,coal:2,metal:1,level};
    const rows=[];
    for(let tick=0;tick<=330;tick++) {
      const chips=[];
      const t=tick*.005;
      looseOre(target,t,low,(x,y,z,angle,size,tint)=>{
        point([x,y,z]);pigment(tint);
        assert.ok(size>0 && size<.06 && Number.isFinite(angle));
        assert.ok(y>=.043 && y<1.1 && z<target.z && z>target.z-1.3);
        chips.push({x,y,z,angle,size,tint});
      });
      rows.push(chips);
    }
    assert.equal(rows[0].length,1);
    assert.equal(rows[60].length,low?4:8);
    assert.equal(rows[301].length,0);
    const first=rows.slice(0,232).map(r=>r[0]);
    assert.ok(first[12].y>first[0].y);
    assert.ok(first[79].y<first[0].y);
    const floor=first.at(-1).y;
    const down=first.findIndex(c=>c.y<=floor+.02);
    assert.ok(down>70 && first[down+15].y>floor+.03);
    assert.equal(first.at(-1).z,first[219].z);
    assert.equal(first.at(-1).angle,first[219].angle);
    assert.ok(first.at(-1).size<first[219].size);
  }
});
