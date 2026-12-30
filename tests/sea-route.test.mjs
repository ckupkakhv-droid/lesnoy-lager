import test from "node:test";
import assert from "node:assert/strict";
import {rockport as quay,hullSections,unloadTime,portMode,sailingRoute,liftPose,receivedTimber,pilotLane} from "../src/js/sea-route.js";
import {tradeRoutes,tonnages} from "../src/js/voyage.js";
import {deckPlan} from "../src/js/stowage.js";
import {followVessel} from "../src/js/shipview.js";

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} differs from ${b}`);
const outward=(qty,elapsed)=>sailingRoute({phase:"sailing",elapsed},qty);
const home=(elapsed)=>sailingRoute({phase:"return",elapsed});
test("All six sailing times include an unbroken stop at the buyer's quay",()=>{
  const moving={};
  for(const qty of tonnages) {
    const total=tradeRoutes[qty].seconds;
    const start=total-unloadTime(qty);
    assert.equal(portMode({phase:"sailing",elapsed:.4},qty),"casting");
    assert.equal(portMode({phase:"sailing",elapsed:start-.1},qty),"voyage");
    assert.equal(portMode({phase:"sailing",elapsed:start+.1},qty),"unload");
    let last=outward(qty,0);
    for(let i=0;i<=1500;i++) {
      const elapsed=i/1500*total;
      const pose=outward(qty,elapsed);
      sailingRoute({phase:"sailing",elapsed},qty,moving);
      assert.deepEqual(moving,pose);
      const {x,z,yaw,throttle,rope,transfer}=pose;
      for(const k of [throttle,rope,transfer,pose.arrival,pose.pan]) assert.ok(k>=0 && k<=1);
      assert.ok(x>=last.x && z>=last.z && yaw>=last.yaw);
      if(rope>0) {close(z,0);close(throttle,0);}
      if(elapsed>=start) {
        close(x,quay.x);close(z,quay.z);
        close(yaw,Math.PI/2);close(throttle,0);
      } else close(transfer,0);
      assert.ok(transfer>=last.transfer);
      last=pose;
    }
    close(last.transfer,1);
    for(const k of ["x","z","yaw","arrival","throttle","pan","rope"]) close(last[k],home(0)[k]);
    assert.ok(outward(qty,start-.001).x<outward(qty,start).x);
    assert.ok(quay.x-outward(qty,start-.001).x<.000003);
  }
  assert.equal(portMode({phase:"return",elapsed:13.9}),"tying");
  const tied=sailingRoute(null);
  for(const key of ["x","z","rope","throttle","arrival","transfer","pan"]) close(home(14)[key],tied[key]);
});

test("Even the stern turning away from Stonehaven clears the projecting fenders",()=>{
  const outline=[...hullSections,[-4.95,2.46],[5.01,2.46]];
  for(let i=0;i<1400;i++) {
    const {x,z,yaw}=home(i/100);
    const c=Math.cos(yaw),s=Math.sin(yaw);
    for(const [u,w] of outline) for(const side of [-w,w]) {
      const X=x+u*s+side*c,Z=z+u*c-side*s;
      if(Math.abs(X-quay.x)<24.5) assert.ok(Z<quay.edge-.464-.20);
    }
  }
});

test("Each spreader reaches its own stack and clears the crane, railing and rollers",()=>{
  for(const qty of tonnages) {
    const plan=deckPlan(qty);
    const bays=qty===48?2:4;
    const height=plan.at(-1).y-1.233+plan.at(-1).height;
    let last=0;
    for(let i=0;i<=1800;i++) {
      const u=i/1800;
      let released=0;
      for(let j=0;j<bays;j++) {
        const {y,z,hook,cable,released:landed}=liftPose(u,j,height);
        assert.ok(y>=quay.floor-1e-9 && y<quay.roof);
        assert.ok(cable>1.3 && hook>=y+height);
        assert.ok(hook+.35<quay.roof-.28);
        if(z>quay.z+1e-9 && z<quay.landing-1e-9) close(y,quay.lift);
        if(!i) {close(y,1.233-.075);close(z,quay.z);}
        if(landed) {
          close(y,quay.floor);close(z,quay.landing);released++;
        }
      }
      const accepted=receivedTimber(qty,u);
      assert.ok(accepted>=last);
      assert.equal(accepted,Math.floor(qty*released/bays));
      last=accepted;
    }
    assert.equal(last,qty);
  }
});

test("Ship camera remains continuous through payment on tall phones and wide displays",()=>{
  const origin={x:48,z:-206};
  for(const aspect of [.39,.462,.79,1,1.77,2.5]) {
    const lens={},target={};
    for(const qty of [48,10000]) {
      const duration=tradeRoutes[qty].seconds;
      let prev=null;
      for(let i=0;i<=(duration+14)*20;i++) {
        const t=i/20;
        const pose=t>=duration?home(t-duration):outward(qty,t);
        followVessel(lens,target,pose,origin,aspect);
        assert.ok(lens.centered);
        if(prev) {
          assert.ok(Math.abs(lens.yaw-prev.yaw)<.085);
          assert.ok(Math.abs(lens.distP-prev.distP)<.49);
          assert.ok(Math.abs(lens.pitch-prev.pitch)<.19);
          assert.ok(Math.hypot(target.x-prev.x,target.z-prev.z)<1.02);
        }
        if(pose.transfer>0) assert.ok(Math.cos(lens.yaw)<0);
        prev={...lens,...target};
      }
    }
  }
});


test("Both ends of BL-04 stay framed at sea and under the crane",()=>{
  const origin={x:48,z:-206};
  const fixed=[[-7.60,1.09,3.90],[8.57,.82,3.93]];
  for(const [z,x] of hullSections) fixed.push([z,x,-.18],[z,x,1.39]);
  const loaded=[...fixed,[6.36,1.76,3.73],[-4.92,1.76,3.73]];
  for(const aspect of [.39,.462,.59,.79,1,1.1,1.4,1.77,2.2]){
    const tall=aspect<=1;
    const lens={},target={};
    const tangent=Math.tan((tall?20:17)*Math.PI/180);
    for(let i=0;i<=640;i++) {
      const t=i/20;
      const pose=t>=18?home(t-18):outward(48,t);
      followVessel(lens,target,pose,origin,aspect);
      const c=Math.cos(pose.yaw),s=Math.sin(pose.yaw);
      const a=Math.cos(lens.yaw),b=Math.sin(lens.yaw);
      const cp=Math.cos(lens.pitch*Math.PI/180),sp=Math.sin(lens.pitch*Math.PI/180);
      const distance=tall?lens.distP*Math.max(1,.49/aspect):lens.distL;
      for(const [z,w,y] of pose.back?fixed:loaded) for(const x of [-w,w]) {
        const X=pose.x+origin.x+c*x+s*z-target.x;
        const Z=pose.z+origin.z+c*z-s*x-target.z;
        const eye=X*b+Z*a,Y=y-lens.lookY;
        const h=tangent*(distance-Y*sp-eye*cp);
        assert.ok(Math.abs((X*a-Z*b)/(h*aspect))<.91);
        assert.ok(Math.abs((Y*cp-eye*sp)/h)<(tall?.68:.81));
      }
    }
  }
});

test("The convoy camera anticipates both bends and keeps Swift alongside BL-04 in portrait",()=>{
  const origin={x:48,z:-206},lens={},target={},boat={},pose={};
  const deck=[[-7.6,1.09,3.9],[8.57,.82,3.93],[6.36,1.76,3.73],[-4.92,1.76,3.73],
    ...hullSections.map(([z,x])=>[z,x,1.39])];
  const launch=[[2.798,.105,.94],[1.68,.884,.846],[.36,1.146,.84],[-2.716,.506,.783],
    [-1.89,1.12,.84],[-.534,.31,3.159],[1.16,.145,2.53]];
  for(const aspect of [.33,.39,.462,.49,.58,.63,.7,.79,.96,1,1.01,1.1,1.41,1.7,2.2]){
    const tall=aspect<=1;
    const tangent=Math.tan((tall?20:17)*Math.PI/180);
    let previous;
    for(let i=0;i<=1920;i++) {
      const t=i/60;
      sailingRoute(t<18?{phase:"sailing",elapsed:t,pilot:2}:{phase:"return",elapsed:t-18,pilot:2},48,pose);
      pilotLane(pose,boat);
      followVessel(lens,target,pose,origin,aspect);
      const a=Math.cos(lens.yaw),b=Math.sin(lens.yaw);
      const cp=Math.cos(lens.pitch*Math.PI/180),sp=Math.sin(lens.pitch*Math.PI/180);
      const distance=tall?lens.distP*Math.max(1,.49/aspect):lens.distL;
      if(previous) {
        assert.ok(Math.abs(distance-previous.distance)<.26,`zoom at ${aspect} ${t}`);
        assert.ok(Math.hypot(target.x-previous.x,target.z-previous.z)<.45);
      }
      previous={distance,...target};
      for(const [ship,hull,yaw] of [[pose,deck,pose.yaw],[boat,launch,boat.heading]]) {
        const c=Math.cos(yaw),s=Math.sin(yaw);
        for(const [z,w,top] of hull) for(const x of [-w,w]) for(const y of [-.18,top]) {
          const X=ship.x+origin.x+c*x+s*z-target.x;
          const Z=ship.z+origin.z+c*z-s*x-target.z;
          const eye=X*b+Z*a,Y=y-lens.lookY;
          const h=tangent*(distance-Y*sp-eye*cp);
          assert.ok(Math.abs((X*a-Z*b)/(h*aspect))<.945);
          assert.ok(Math.abs((Y*cp-eye*sp)/h)<(tall?.672:.81));
        }
      }
    }
  }
});
