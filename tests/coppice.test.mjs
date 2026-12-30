import {test} from "node:test";
import assert from "node:assert/strict";
import {DriverSight} from "../src/js/forwarder.js";
import {hardwoodGeometry,rootShadows} from "../src/js/hardwood.js";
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
