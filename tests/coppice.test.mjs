import {test} from "node:test";
import assert from "node:assert/strict";
import {DriverSight} from "../src/js/forwarder.js";
import {WoodlandFX} from "../src/js/woodland.js";
import {crownGeometry,cutHeights,cutRadii,evergreenGeometry,tipTrunk,stumpArt,hardwoodGeometry,rootShadows} from "../src/js/hardwood.js";
import {haulCamera,haulPose,liftTimes} from "../src/js/skidway.js";

test("A crown in front of the cab stays clear even with its trunk off to the side",()=>{
  const sight=new DriverSight();
  const pose={elements:[1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]};
  sight.start({position:{x:0,y:6,z:12}});
  sight.include(pose,-1,0,0,1,2.45,2.57);
  const tree=(x,z,scale=1)=>{
    const bound={x,y:0,z,scale,straight:true,radius:4*scale,center:{x,y:3*scale,z}};
    return sight.blocks(bound,{bands:[
      {low:0,high:3,radius:.15},{low:3,high:5.7,radius:2.06}
    ]});
  };
  assert.equal(tree(2,6),true);
  assert.equal(tree(2,6,.3),false);
  assert.equal(tree(3.71,6),false);
  assert.equal(tree(0,-2.19),false);
  assert.equal(tree(0,16),false);
  assert.equal(tree(0,6),true);
});

test("No blind spots on the drive, at the landing or beneath an extended grapple",()=>{
  const view=new DriverSight();
  for(let i=0;i<4;i++) for(let step=0;step<=60;step++) for(const a of [.36,.78,1,1.02,2.16]) {
    const t=step/30;
    const v=haulPose({phase:t<=1?"out":"haul",elapsed:t<=1?t*.52*liftTimes[i]:(t-1)*(liftTimes[i]-3.4)},i);
    const shot={};
    haulCamera(shot,v,i,a,step%3===0);
    const pitch=shot.pitch*Math.PI/180,dist=a<=1?shot.distP*Math.max(1,.49/a):shot.distL;
    const tx=v.x+48,tz=v.z-206,ty=.071;
    const eye={x:tx+shot.shiftX+Math.sin(shot.yaw)*Math.cos(pitch)*dist,
      y:shot.lookY+Math.sin(pitch)*dist,z:tz+shot.shiftZ+Math.cos(shot.yaw)*Math.cos(pitch)*dist};
    view.start({position:eye});
    const c=Math.cos(v.yaw),s=Math.sin(v.yaw);
    const matrix={elements:[c,0,-s,0, 0,1,0,0, s,0,c,0, tx,ty,tz,1]};
    view.include(matrix,-1,.04,-2.64,1,2.46,2.57);
    view.include(matrix,-3.4,1,-1.82,.23,4.01,.155);
    for(const x of [-3.4,-1,1]) for(const z of x< -2?[-1.82,.155]:[-2.64,2.57]) {
      const h=x< -2?4.01:.04;
      for(const f of [.29,.76,1]) {
        const center={x:eye.x+(tx+c*x+s*z-eye.x)*f,y:eye.y+(h+ty-eye.y)*f,
          z:eye.z+(tz-s*x+c*z-eye.z)*f};
        assert.equal(view.blocks({center,radius:.001}),true);
      }
    }
    assert.equal(view.blocks({center:{x:tx,y:12.5+eye.y,z:tz},radius:1}),false);
  }
});

test("Birch and oak each use one batch with a separate cell for bark and leaf clusters",()=>{
  class Buffer {
    constructor(values,n) {this.array=values;this.count=values.length/n;}
  }
  class Geometry {
    attributes={};
    setAttribute(k,b) {this.attributes[k]=b;}
    computeBoundingSphere() {}
  }
  for(const oak of [false,true]) {
    const {position,normal,color,uv,aSway}=hardwoodGeometry(oak,Geometry,Buffer).attributes;
    assert.ok(position.count/3<570);
    assert.equal(position.count%3,0);
    const half=oak?.5:0;
    for(const attr of [position,normal,color,uv,aSway]) {
      assert.equal(attr.count,position.count);
      assert.ok(attr.array.every(Number.isFinite));
    }
    for(let i=0;i<position.count;i++) {
      const [u,v]=uv.array.slice(i*2,i*2+2);
      assert.ok(u>half+.01 && u<half+.49);
      assert.equal(aSway.array[i]===0,v>.5);
      assert.ok(Math.abs(v-.5)>.01 && v>.01 && v<.99);
      assert.ok(Math.abs(Math.hypot(...normal.array.slice(3*i,3*i+3))-1)<1e-6);
    }
  }
});

test("Stumps retain soft ground contact when the tree is gone and the crown shade returns once",()=>{
  const field=rootShadows(),index=(x,z)=>Math.floor((z+40)*4)*field.w+Math.floor(x*4);
  field.mark(15,7,1,1.7);
  field.freeze();
  const far=field.data[index(15,7)];
  const lot={d:{kind:"oak"},n:1,sites175:[{x:8,z:22,size:1}],codes175:new Int32Array([0])};
  field.reset([lot]);
  const grown=field.data.slice();
  assert.ok(grown[index(6,22)]>0);
  lot.codes175[0]=-1;
  field.reset([lot]);
  assert.equal(field.data[index(6,22)],0);
  assert.ok(field.data[index(8,22)]>170);
  assert.equal(field.data[index(15,7)],far);
  lot.codes175[0]=0;
  field.reset([lot]);
  assert.deepEqual(field.data,grown);
});

test("Every falling tree shares geometry above the cut without moving its roots or hinging in the air",()=>{
  class Attr {
    constructor(values,n) {this.array=values;this.count=values.length/n;}
  }
  class Geometry {
    attributes={};
    setAttribute(k,b) {this.attributes[k]=b;}
    computeBoundingSphere() {}
    setDrawRange(start,count) {this.drawRange={start,count};}
  }
  for(let i=0;i<4;i++) {
    const evergreen=i===0 || i===3;
    const original=evergreen?evergreenGeometry(i===0,Geometry,Attr):hardwoodGeometry(i===2,Geometry,Attr);
    const crown=crownGeometry(original,Geometry),{start,count}=crown.drawRange;
    const {position,uv,color,normal,aSway}=original.attributes;
    for(const [name,attribute] of Object.entries(original.attributes)) {
      assert.equal(crown.attributes[name],attribute);
      assert.equal(attribute.count,position.count);
      assert.ok(attribute.array.every(Number.isFinite));
    }
    assert.equal(count+start,position.count);
    assert.ok(count>0 && start>0 && position.count<3*690);
    assert.equal(start%3,0);
    for(let j=0;j<position.count;j++) {
      const h=position.array[3*j+1];
      assert.ok(j<start?h<=cutHeights[i]+1e-6:h>=cutHeights[i]-1e-6,"species "+i+" height "+h);
      assert.ok(Math.abs(1-Math.hypot(...normal.array.slice(3*j,3*j+3)))<.0001);
      if(evergreen) {
        const [u,v]=uv.array.slice(2*j,2*j+2);
        assert.ok(u>.01 && u<1 && v>.25 && v<1);
        if(v>.746) assert.ok(h>1.13 && aSway.array[j]>0);
        else assert.ok(v<.72);
        assert.ok(color.array[j*3]>0);
      }
    }
    const b={points:[],face(a,b,c){this.points.push(a,b,c);},quad(a,b,c,d){this.face(a,b,c);this.face(a,c,d);}};
    const coords=stumpArt(b,i);
    assert.equal(coords.length,b.points.length*2);
    assert.ok(coords.every(x=>x>0 && x<1));
    assert.ok(b.points.length<=168);
    for(const size of [.83,1,1.507]) for(let n=0;n<=48;n++) {
      const yaw=n*2.399,angle=1.554*n/48,tree={x:22,y:.18,z:23,yaw:n*.033,size,step:{angle:yaw}};
      let x=0,y=0,z=0;
      const t={position:{set(a,b,c){x=a;y=b;z=c;}},rotation:{set(){}},rotateX(a){assert.equal(a,angle);},rotateY(){}};
      tipTrunk(tree,i,angle,t);
      const r=size*cutRadii[i],h=size*cutHeights[i];
      const drift=r*Math.cos(angle)+h*Math.sin(angle);
      assert.ok(Math.abs(y+h*Math.cos(angle)-r*Math.sin(angle)-(tree.y+h))<1e-6);
      assert.ok(Math.abs(x+(drift-r)*Math.sin(yaw)-tree.x)<1e-6);
      assert.ok(Math.abs(z+(drift-r)*Math.cos(yaw)-tree.z)<1e-6);
    }
  }
});

test("Splinters start on the cut, fly out of the bark and respect the motion setting",()=>{
  const fx={motion:{matches:true},particles:Array.from({length:76},()=>({})),cursor:0,stage:{level:"low"},clock:46};
  const strike=()=>WoodlandFX.prototype.chips.call(fx,12,.39,19,.6,.8);
  strike();assert.equal(fx.cursor,0);
  fx.motion.matches=false;
  strike();assert.equal(fx.cursor,3);
  fx.stage.level="high";
  strike();assert.equal(fx.cursor,12);
  for(const p of fx.particles.slice(0,12)) {
    assert.deepEqual([p.x,p.y,p.z],[12,.39,19]);
    assert.ok(p.life>0 && p.life<.57 && p.vy>0 && p.vx*.6+p.vz*.8<0);
  }
});
