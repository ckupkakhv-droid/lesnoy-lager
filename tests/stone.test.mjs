import {test} from "node:test";
import assert from "node:assert/strict";
import {castingTime} from "../src/js/voyage.js";
import {archBlocks,quarryWall,quarrySide,makeFoundry,skipFrame,tramWheel,headgear,orePile} from "../src/js/stone.js";
import {braceGate,fitHammer,followCasting,followOreCart,foundry,heatPhase,passPick,railDetails,seamAndScree} from "../src/js/pass.js";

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
