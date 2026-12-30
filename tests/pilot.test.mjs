import test from "node:test";
import assert from "node:assert/strict";
import {rockport,shipPilot,tickCrossing,timeLeft,crossingTime,sailingRoute,unloadTime,freightOff} from "../src/js/sea-route.js";
import {tradeRoutes,tonnages,saleAtSea,kitPrice,installKit,voyageRestore,terms} from "../src/js/voyage.js";
import {activePilot,pilotPose,followPilot} from "../src/js/pilot.js";

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} differs from ${b}`);
test("Calendar time, rope handling and final lifts agree at every cadence and pilot level",()=>{
  for(const qty of tonnages) for(const [pilot,pace] of [1,1.5,2].entries()) {
    const total=tradeRoutes[qty].seconds;
    const lifting=unloadTime(qty);
    const arrival=1.2+(total-1.2-lifting)/pace;
    const duration=arrival+lifting;
    close(crossingTime(qty,pilot),duration);
    for(const dt of [1/60,.137,.597,1.2,3.8,100]) {
      const ship={phase:"sailing",elapsed:0,pilot};
      for(let clock=0;clock<duration+dt;clock+=dt) {
        close(timeLeft(ship,qty),Math.max(0,duration-clock));
        close(freightOff(ship,qty),Math.max(0,Math.min(1,(clock-arrival)/lifting)));
        tickCrossing(ship,qty,dt);
      }
      ship.phase="return";ship.elapsed=0;
      tickCrossing(ship,qty,2.4);
      close(timeLeft(ship,qty),11.6);
      ship.phase="moored";ship.elapsed=0;
      tickCrossing(ship,qty,12);
      close(ship.elapsed,0);
    }
    const ship={phase:"sailing",pilot,elapsed:0};
    const port={ship,gross:0,done:0,shipped:0,largest:0};
    const order=port.order={state:"sailing",qty,terms};
    const game={mine184:{cash:0},coins:0};
    tickCrossing(ship,qty,duration-.001);
    assert.ok(!saleAtSea(game,port,order,qty));
    assert.equal(game.mine184.cash,0);
    tickCrossing(ship,qty,.002);
    assert.ok(saleAtSea(game,port,order,qty));
    assert.ok(!saleAtSea(game,port,order,qty));
    assert.equal(game.mine184.cash,tradeRoutes[qty].dollars);
    assert.equal(game.coins,tradeRoutes[qty].coins);
  }
  close(crossingTime(10000),80);
  close(crossingTime(10000,1),57.1);
  close(crossingTime(10000,2),45.65);
});

test("Gate the first purchase and radar separately, preserving pre-pilot and outbound contracts",()=>{
  const port={open:true,largest:500,ship:{phase:"sailing",elapsed:3}};
  const game={port160:port,mine184:{cash:20000},expedition:voyageRestore({started:true},null,port)};
  assert.equal(kitPrice(game,"pilot"),null);
  assert.equal(game.expedition.kits.pilot,0);
  assert.equal(activePilot(port,game.expedition),0);
  for(const raw of [null,undefined,NaN,-1,1.5,3,"2",true]) assert.equal(shipPilot({pilot:raw}),0);
  port.largest=1000;
  const first=kitPrice(game,"pilot");
  game.mine184.cash=4599;
  assert.ok(!installKit(game,"pilot",first.token));
  game.mine184.cash=20000;
  assert.ok(installKit(game,"pilot",first.token));
  assert.equal(activePilot(port,game.expedition),0);
  close(timeLeft(port.ship,500),23);
  assert.equal(kitPrice(game,"pilot"),null);
  port.largest=10000;
  port.ship.pilot=1;
  assert.ok(!installKit(game,"pilot",first.token));
  const radar=kitPrice(game,"pilot");
  assert.ok(installKit(game,"pilot",radar.token));
  assert.ok(!installKit(game,"pilot",radar.token));
  assert.equal(kitPrice(game,"pilot"),null);
  assert.equal(game.expedition.spent,18600);
  assert.equal(game.mine184.cash,1400);
  game.expedition=voyageRestore(JSON.parse(JSON.stringify(game.expedition)),null,port);
  assert.equal(activePilot(port,game.expedition),1);
  port.ship.phase="return";
  assert.equal(activePilot(port,game.expedition),1);
  port.ship.phase="moored";
  assert.equal(activePilot(port,game.expedition),2);
});

test("Swift holds a tangent on both inner bends and keeps the full launch clear of BL-04 and Stonehaven",()=>{
  const pose={},boat={};
  let last;
  for(let i=0;i<=32000;i++) {
    const t=i/1000;
    sailingRoute(t<18?{phase:"sailing",elapsed:t}:{phase:"return",elapsed:t-18},48,pose);
    pilotPose(pose,t,boat);
    const c=Math.cos(pose.yaw),s=Math.sin(pose.yaw);
    const a=Math.cos(boat.heading),b=Math.sin(boat.heading);
    for(const x of [-1.132,1.132]) for(const z of [-2.74,2.81]) {
      const X=boat.x+a*x+b*z,Z=boat.z+a*z-b*x;
      assert.ok((X-pose.x)*c-(Z-pose.z)*s>3.5);
      if(Math.abs(X-rockport.x)<24.5) assert.ok(Z<rockport.edge-1.12);
      assert.ok(X>81);
    }
    if(last) {
      const dx=boat.x-last.x,dz=boat.z-last.z;
      const d=Math.hypot(dx,dz);
      assert.ok(d<.017);
      assert.ok(Math.abs(boat.heading-last.heading)<.002);
      assert.ok(dx*b+dz*a>=d*.999998);
    }
    last={...boat};
  }
  const tied=pilotPose(sailingRoute(null),0);
  close(boat.x,tied.x);close(boat.z,tied.z);
  close(boat.heading,tied.heading+2*Math.PI);
});

test("The launch fits the follow camera through both legs and changes of aspect",()=>{
  const origin={x:48,z:-206};
  const frame=[[2.798,.105,.94],[1.68,.884,.846],[.36,1.146,.84],[-2.716,.506,.783],
    [-1.89,1.12,.84],[-.534,.31,3.159],[1.16,.145,2.53]];
  const lens={},target={},boat={};
  for(const aspect of [.39,.462,.59,.79,1,1.01,1.1,1.4,1.77,2.2]){
    const tall=aspect<=1;
    const tangent=Math.tan((tall?20:17)*Math.PI/180);
    for(let i=0;i<=640;i++) {
      const t=i/20;
      const pose=sailingRoute(t<18?{phase:"sailing",elapsed:t}:{phase:"return",elapsed:t-18},48);
      followPilot(lens,target,pose,origin,aspect,t,boat);
      const c=Math.cos(boat.heading),s=Math.sin(boat.heading);
      const a=Math.cos(lens.yaw),b=Math.sin(lens.yaw);
      const cp=Math.cos(lens.pitch*Math.PI/180),sp=Math.sin(lens.pitch*Math.PI/180);
      const distance=tall?lens.distP*Math.max(1,.49/aspect):lens.distL;
      for(const [z,w,top] of frame) for(const x of [-w,w]) for(const y of [0,top]) {
        const X=boat.x+origin.x+c*x+s*z-target.x;
        const Z=boat.z+origin.z+c*z-s*x-target.z;
        const eye=X*b+Z*a,Y=y+boat.y-lens.lookY;
        const h=tangent*(distance-Y*sp-eye*cp);
        assert.ok(Math.abs((X*a-Z*b)/(h*aspect))<.952);
        assert.ok(Math.abs((Y*cp-eye*sp)/h)<.89);
      }
    }
  }
});
