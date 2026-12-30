import {test} from "node:test";
import assert from "node:assert/strict";
import {clearJib,jibPose,liftPose} from "../src/js/winch.js";
import {tradeRoutes} from "../src/js/voyage.js";
import {setDown,deckPlan} from "../src/js/stowage.js";
import {followWinch} from "../src/js/shipview.js";

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,"Expected "+x+" = "+y);
const order={qty:48,loaded:0,state:"loading"};
const at=(phase,progress,cargo=24)=>({phase,progress,cargo,elapsed:progress*3.4});

test("The loader rests on four wheels, brakes and picks up the load without jumping",()=>{
  for(let i=0;i<=480;i++) {
    const t=i/480,haul=liftPose(at("haul",t)),back=liftPose(at("return",1-t,0));
    for(const key of ["x","z","pitch","yaw","turn","y"]) near(haul[key],back[key]);
    assert.ok(haul.loaded&&!back.loaded && Math.abs(haul.pitch)<.063);
    assert.ok(haul.y>=.0469 && haul.y<=.1471);
    near(haul.turn*.293,Math.hypot(haul.x-55,haul.z-1.8));
    // Both curbs and the stationary bollards must be outside the tyre track.
    if(haul.x>59.1) assert.ok(haul.z+.8<2.58);
    if(haul.x>=61) near(haul.y-.293+.271,.1245);
    for(const [x,z] of [[62,2.57],[68,2.57],[74,2.57],[68.2,2.62],[74.63,2.56]])
      assert.ok(Math.hypot(haul.x-x,haul.z-z)>1.108);
  }
  for(const [first,last] of [["pick","haul"],["haul","drop"],["drop","return"],["return","idle"]]) {
    const p=liftPose(at(first,1)),q=liftPose(at(last,0));
    for(const key of ["x","z","pitch","yaw","turn","y","mast"]) near(p[key],q[key]);
  }
  assert.ok(liftPose(at("haul",.001)).fraction<.000004);
  assert.ok(liftPose(at("haul",.999)).fraction>.999996);
});

test("Only one carrier owns the timber and all crane tiers line up with every bay",()=>{
  const fork=liftPose(at("drop",.17));
  const cradle=jibPose(at("drop",.17),order);
  near(fork.x+1.727*Math.sin(fork.yaw),74.08+cradle.x);
  near(fork.z+1.727*Math.cos(fork.yaw),-2.36+cradle.z);
  near(fork.y+fork.mast+.066,.1245+cradle.y);
  near(fork.yaw,cradle.yaw);
  for(const qty of Object.keys(tradeRoutes).map(Number)) for(const capacity of [48,96,192,384]) {
    for(let n=0;n<qty;n+=capacity) {
      const cargo=Math.min(qty-n,capacity),a={qty,loaded:n,state:"loading"};
      const goal=setDown(qty,n,cargo),max=deckPlan(qty).at(-1);
      const last=jibPose(at("drop",1,cargo),a);
      const back={qty,loaded:cargo+n,state:n+cargo>=qty?"ready":"loading"};
      const first=jibPose({...at("return",0,0),lastLanded:cargo},back);
      for(const key of ["x","y","z","arm","yaw","rope","spool","radius"]) near(last[key],first[key]);
      near(last.x+74.08,goal.x+78.8);
      near(last.z-2.36,goal.z);
      near(last.y+.1245,goal.y-.075);
      near(last.yaw,Math.PI/2);
      for(let k=0;k<=100;k++) {
        const f=at("drop",k/100,cargo),trip=liftPose(f),hook=jibPose(f,a);
        assert.equal(Number(trip.loaded)+Number(hook.held),1);
        assert.ok(hook.radius>2.31 && hook.radius<9.5 && hook.rope>.3);
        near(hook.rope+hook.bottom,5.774);
        if(hook.swing>0 && hook.swing<1) assert.ok(hook.y>max.y+max.height);
      }
      const clear=jibPose({...at("return",0,0),elapsed:clearJib-1e-7,lastLanded:cargo},back);
      const idle=jibPose(at("idle",0,0),back);
      for(const key of ["x","z","y","yaw","arm","spool","rope"]) near(clear[key],idle[key]);
    }
  }
});

test("The freight camera frames all loads on narrow phones, tablets and wide screens",()=>{
  for(const aspect of [.39,.462,.59,.79,1,1.08,1.33,1.69,2.17,2.35]) for(const calm of [true,false]) {
    const pose={},focus={},origin={x:0,z:0};
    const port={order:{state:"loading",loaded:0,qty:10000},ship:{phase:"moored"}};
    const points=[];
    for(const phase of ["pick","haul","drop"]) {
      for(let slot=0;slot<(phase==="drop"?24:1);slot++) {
        port.order.loaded=Math.round(10000*slot/24);
        for(let i=0;i<=28;i++) {
          const f=port.forklift=at(phase,i/28,384);
          const fork=liftPose(f),hook=jibPose(f,port.order);
          followWinch(pose,focus,port,origin,aspect,calm);
          const x=hook.held?hook.x+74.08:fork.x+1.727*Math.sin(fork.yaw);
          const z=hook.held?hook.z-2.36:fork.z+1.727*Math.cos(fork.yaw);
          const y=(hook.held?hook.y+.1245:fork.y+fork.mast+.066)+.425;
          const yaw=pose.yaw,pitch=pose.pitch*Math.PI/180;
          const side=(x-focus.x)*Math.cos(yaw)-(z-focus.z)*Math.sin(yaw);
          const d=(x-focus.x)*Math.sin(yaw)+(z-focus.z)*Math.cos(yaw);
          const v=(y-pose.lookY)*Math.cos(pitch)-d*Math.sin(pitch);
          const zEye=d*Math.cos(pitch)+(y-pose.lookY)*Math.sin(pitch);
          const distance=aspect<=1?pose.distP*Math.max(1,.49/aspect):pose.distL;
          const h=(distance-zEye)*Math.tan((aspect<=1?20:17)*Math.PI/180);
          const u=Math.abs(side/(h*aspect)),w=Math.abs(v/h);
          if(u>.878 || w>.78) points.push([phase,slot,i,+u.toFixed(3),+w.toFixed(3)]);
        }
      }
    }
    assert.ok(!points.length,JSON.stringify({aspect,calm,count:points.length,bad:points.slice(0,3)}));
  }
});
