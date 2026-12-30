import {test} from "node:test";
import assert from "node:assert/strict";
import {band,bandPose,drumSpeed,millShot,turnBand} from "../src/js/bandmill.js";

const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,"expected "+a+" ≈ "+b);

test("band crosses the log once, has room over the log and under the table",()=>{
  const front=band.z+band.r,back=band.z-band.r;
  assert.ok(Math.abs(front-.031)<.025 && back<-.305);
  assert.ok(band.lower+band.r<.69-.052 && band.lower>band.r);
  assert.ok(band.guide>.887+.147*1.042 && band.guide<band.upper-band.r);
});

test("in-step pulleys and crank stay on the drive through each full revolution",()=>{
  const pump={position:{set(x,y,z){Object.assign(this,{x,y,z});}}};
  const line={upper:{rotation:{}},lower:{rotation:{}},pump,pose:{}};
  const m={wheel:{rotation:{z:0}},band:line};
  let time=0;
  turnBand(m);
  for(const level of [0,1,2,3]) {
    const speed=drumSpeed(level);
    if(level>1) assert.ok(speed>drumSpeed(level-1));
    for(let i=0;i<180;i++) {
      const dt=i%2?.014:.027;
      time+=dt*speed;
      m.wheel.rotation.z=(m.wheel.rotation.z-speed*dt)%(Math.PI*2);
      turnBand(m);
      const ideal=bandPose(-time);
      near(ideal.piston,pump.position.y-band.upper);
      near(ideal.crank,pump.position.z-band.z);
      near(Math.hypot(ideal.piston,ideal.crank),.039);
      near(line.upper.rotation.x,line.lower.rotation.x);
      near(Math.sin(line.upper.rotation.x),Math.sin(time));
      near(Math.cos(line.upper.rotation.x),Math.cos(time));
    }
  }
});

test("the mill camera is continuous while a split view is being resized",()=>{
  let last;
  for(let i=310;i<=2650;i++){
    const pose=millShot(i*.001);
    for(const k of ["x","y","z","focus"]) {
      assert.ok(Number.isFinite(pose[k]));
      if(last) assert.ok(Math.abs(pose[k]-last[k])<.045);
    }
    assert.ok(pose.y>pose.focus && pose.x>1.45 && pose.z>1.34);
    last=pose;
  }
});
