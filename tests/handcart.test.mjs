import {test} from "node:test";
import assert from "node:assert/strict";
import {handPose,plotGrove} from "../src/js/teamster.js";
import {stanceAt} from "../src/js/hardwood.js";
import {liftTimes,roadPose} from "../src/js/skidway.js";
import {depotBounds} from "../src/js/wharf-map.js";

const lots=[[31,-10,9,-22,16],[39,-10,23,-22,16],[36,12,9,22,15],[46,11,23,22,17]];
function grove(i) {
  const [a,b,ox,oz,count]=lots[i];
  const sites=Array.from({length:count},(_,j)=>{
    const n=j+1+i*31;
    const x=ox+(j%4-1.5)*1.05+.18*Math.sin(n*4.231);
    const z=oz+(Math.floor(j/4)-1.5)*1.15+.18*Math.cos(n*3.371);
    const v=Math.sin(x*127.1+z*311.7)*43758.5453;
    return {x,z,size:(.83+(v-Math.floor(v))*.27)*(i===0||i===3?1.37:1)};
  });
  sites.forEach((s,j)=>s.step=stanceAt(sites,j,[a,b]));
  plotGrove(sites,i);
  return sites;
}
const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
test("All 64 work positions have a clear approach from the skid road, even after regrowth",()=>{
  for(let i=0;i<4;i++) {
    const sites=grove(i);
    for(const {trip} of sites) {
      assert.ok(trip.pad>=.19,"clearance in "+i+": "+trip.pad);
      for(const edge of trip.track) {
        for(const p of sites) {
          const {a,b,d}=edge,x=b.x-a.x,z=b.z-a.z;
          const t=Math.min(1,Math.max(0,((p.x-a.x)*x+(p.z-a.z)*z)/(d*d)));
          assert.ok(Math.hypot(a.x+x*t-p.x,a.z+z*t-p.z)>.153*p.size+.189);
        }
      }
      const {x,z,angle,cart}=handPose({phase:"cut",elapsed:2},i,trip),p=trip.tree;
      assert.ok(gap({x,z},p)>.654 && gap({x,z},p)<.656);
      assert.ok(gap(cart,roadPose(i,1))<1e-6);
      assert.ok(Math.cos(angle-p.step.angle)>.99999);
    }
  }
});

test("Walks, waits for the fall, carries, loads and brakes at the yard without changing the timer",()=>{
  for(let i=0;i<4;i++) {
    const sites=grove(i),time=liftTimes[i];
    for(const {trip} of sites) {
      const pose=(phase,elapsed=0,canUnload=true)=>handPose({phase,elapsed,cargo:phase==="haul" || phase==="wait"?14:0,canUnload},i,trip);
      const cut=pose("cut"),idle=pose("idle");
      const close=(a,b)=>{
        assert.ok(gap(a,b)<1e-5);
        assert.ok(gap(a.cart,b.cart)<1e-5);
        assert.ok(Math.cos(a.angle-b.angle)>.9999);
      };
      close(idle,pose("out"));
      close(cut,pose("out",time*.52));
      close(cut,pose("haul"));
      close(pose("haul",time),idle);
      assert.equal(pose("haul",time).unload,1);
      assert.equal(pose("haul",time,false).unload,0);
      close(pose("haul",time,false),pose("wait"));
      assert.equal(pose("wait").transfer,1);
      assert.equal(pose("wait").unload,0);
      assert.ok(pose("haul",.7).falling && !pose("haul",.7).pickup);
      let last=idle,carried=false,loaded=false;
      for(const [phase,d] of [["out",time*.52],["haul",time]]) {
        let leg=0;
        for(let k=0;k<=300;k++) {
          const p=pose(phase,d*k/300);
          assert.ok(p.leg>=leg && p.speed>=0);
          leg=p.leg;
          assert.ok(gap(p,last)<.72 && gap(p.cart,last.cart)<.67);
          if(p.carried && p.step>.7) carried=true;
          if(p.pulling && p.transfer===1 && p.speed>.61) loaded=true;
          if(p.pulling) {
            assert.ok(Math.abs(gap(p,p.cart)-1.082)<.00001);
            assert.ok(p.leg<1 || p.transfer===1);
          }
          if(p.onFoot) assert.equal(p.leg,1);
          last=p;
        }
      }
      assert.ok(carried && loaded,JSON.stringify([i,trip.length,carried,loaded]));
    }
    for(let j=0;j<=300;j++) {
      const c=roadPose(i,j/150);
      const driver={x:c.x+1.082*Math.sin(c.yaw),z:c.z+1.082*Math.cos(c.yaw)};
      for(const [x,z,w,h] of depotBounds) {
        assert.ok(Math.abs(c.x-x)>w+.91 || Math.abs(c.z-z)>h+.91);
        assert.ok(Math.abs(driver.x-x)>w+.32 || Math.abs(driver.z-z)>h+.32);
      }
    }
  }
});
