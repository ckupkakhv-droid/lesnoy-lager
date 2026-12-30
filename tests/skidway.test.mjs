import assert from "node:assert/strict";
import {test} from "node:test";
import {skidLoops,haulPose,liftTimes,haulCamera,underTruck,wetTread} from "../src/js/skidway.js";
import {craneMotion} from "../src/js/forwarder.js";
import {gunzipSync} from "node:zlib";
import {readFileSync} from "node:fs";

const route=(i,t)=>haulPose({phase:t<=1?"out":"haul",elapsed:(t>1?t-1:t*.52)*liftTimes[i],cargo:128},i);
const diff=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const separation=(a,b)=>{
  const dx=b.x-a.x,dz=b.z-a.z;
  return Math.max(...[a,b].flatMap(p=>{
    const ang=a.yaw-b.yaw,c=Math.abs(Math.cos(ang)),s=Math.abs(Math.sin(ang));
    const aX=p===a?a:b,bX=p===a?b:a;
    return [
      Math.abs(dx*Math.cos(p.yaw)-dz*Math.sin(p.yaw))-aX.w-bX.w*c-bX.d*s,
      Math.abs(dx*Math.sin(p.yaw)+dz*Math.cos(p.yaw))-aX.d-bX.w*s-bX.d*c
    ];
  }));
};
const car=p=>({...p,w:.991,d:2.65});

test("Every crew drives a continuous route, stops at both ends and waits with its cargo",()=>{
  for(let i=0;i<4;i++) {
    let v=route(i,0);
    for(let k=1;k<=1600;k++) {
      const t=k/800,q=route(i,t);
      assert.ok(diff(v,q)<.057);
      assert.ok(Math.abs(q.yaw-v.yaw)<.023);
      assert.ok(underTruck(q.x,q.z));
      assert.ok(q.drive>v.drive);
      assert.equal(q.load,t>1?128:0);
      assert.ok(Math.abs(q.steering)<=1);
      const [a,b,z,r]=skidLoops[i];
      assert.ok(Math.abs(Math.hypot(Math.max(0,a-q.x,q.x-b),q.z-z)-r)<1e-8);
      v=q;
    }
    const home=route(i,0),woods=haulPose({phase:"cut"},i);
    assert.ok(diff(v,home)<1e-6);
    assert.equal(v.speed,0);
    assert.equal(woods.speed,0);
    assert.equal(woods.load,0);
    assert.ok(diff(woods,route(i,1))<1e-6);
    const wait=haulPose({phase:"wait",cargo:96},i);
    assert.ok(diff(wait,home)<1e-6);
    assert.equal(wait.load,96);
  }
});

test("Turning space for the six-wheel chassis clears timber stacks, groves, sheds and other vehicles",()=>{
  const fixed=[
    [40,-16,4.89,4.87],[47,15,3.94,4.22],[34,7.55,3.04,2.02],
    [29.25,9.4,1.69,1.52],[29.7,-10.16,.85,1.28],[32.03,-10.18,.85,1.28],
    [28,-33,.85,1.28],[25,33,.85,1.28],[48,24,.85,1.28],
    ...[9,23].flatMap(x=>[-22,22].map(z=>[x,z,1.99,2.11])),
  ].map(([x,z,w,d])=>({x,z,w,d,yaw:0}));
  const loops=skidLoops.map((_,i)=>Array.from({length:260},(_,k)=>car(route(i,k/130))));
  for(const [i,loop] of loops.entries()) for(const v of loop) {
    for(const box of fixed) assert.ok(separation(v,box)>.01,JSON.stringify([i,v,box]));
    for(let j=0;j<i;j++) for(const u of loops[j]) {
      if(Math.abs(u.x-v.x)>6 || Math.abs(u.z-v.z)>6) continue;
      assert.ok(separation(u,v)>.05,JSON.stringify([i,j,u,v]));
    }
  }
});

test("Both lanes have wet patches, and the wheel samples the same texel as the road",()=>{
  const map=gunzipSync(readFileSync("src/assets/world/skid-roads-v1.bin"));
  assert.equal(map.length,480*512*4);
  for(let i=0;i<4;i++) {
    let wet=0;
    for(let j=0;j<800;j++) {
      const v=route(i,j/400);
      for(const s of [-1,1]) {
        if(wetTread(map,v.x+s*.725*Math.cos(v.yaw),v.z-s*.725*Math.sin(v.yaw))) wet++;
      }
    }
    assert.ok(wet>18 && wet<375,"road "+i+" wet "+wet);
  }
  assert.equal(wetTread(null,16,-13),false);
  assert.equal(wetTread(map,-26,100),false);
});

test("Camera framing across aspect ratios stays away from the top and bottom controls",()=>{
  for(let i=0;i<4;i++) for(const aspect of [.4,.46,.56,.63,.74,.91,1,1.02,1.32,1.75,2.38]) {
    const shot={};
    for(const quiet of [true,false]) for(let j=0;j<120;j++) {
      const v=route(i,j/60);
      haulCamera(shot,v,i,aspect,quiet);
      const dist=aspect<=1?shot.distP*Math.max(1,.49/aspect):shot.distL;
      const field= Math.tan((aspect<=1?20:17)*Math.PI/180);
      const pitch=shot.pitch*Math.PI/180;
      for(const dx of [-.97,.97]) for(const dz of [-2.57,2.48]) for(const h of [.46,1.15]) {
        const a=v.yaw-shot.yaw;
        const x=dx*Math.cos(a)+dz*Math.sin(a),z=-dx*Math.sin(a)+dz*Math.cos(a);
        const y=h-1.135;
        const depth=dist-z*Math.cos(pitch)-y*Math.sin(pitch);
        assert.ok(Math.abs(x)/(depth*field*aspect)<1,"width "+aspect);
        assert.ok(Math.abs(y*Math.cos(pitch)-z*Math.sin(pitch))/(depth*field)<.86,"height "+aspect);
      }
    }
  }
  assert.ok(craneMotion(.55).carrying);
  assert.ok(craneMotion(.95).placed);
  assert.equal(craneMotion(.35).carrying,false);
});
