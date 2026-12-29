import {test} from "node:test";
import assert from "node:assert/strict";
import {deckPlan,setDown,stowed} from "../src/js/stowage.js";
import {tonnages} from "../src/js/voyage.js";

test("Six growing cargo plans clear the mast, bridge, hatch rails and crane jib",()=>{
  let volume=0;
  for(const qty of tonnages) {
    const plan=deckPlan(qty);
    let next=0;
    for(const [i,s] of plan.entries()) {
      assert.ok(Math.abs(s.x)+s.width*.5<=1.73);
      assert.ok(s.z-s.length*.5>=-4.9 && s.z+s.length*.5<6.56);
      assert.ok(s.y>=1.23 && s.y+s.height<3.86);
      assert.ok(Math.hypot(s.x+78.8-74.08,s.z+2.4)<9.49);
      for(const other of plan.slice(0,i)) {
        const clearX=Math.abs(s.x-other.x)>=(s.width+other.width)*.5;
        const clearZ=Math.abs(s.z-other.z)>=(s.length+other.length)*.5;
        assert.ok(clearX || clearZ || s.y+1e-8>=other.y+other.height);
      }
      next+=s.width*s.length*s.height;
    }
    assert.ok(next>volume);
    volume=next;
  }
});

test("Every winch tier can fill all holds without a discontinuity on retraction",()=>{
  for(const qty of tonnages) for(const lift of [1,48,96,192,384]) {
    const plan=deckPlan(qty);
    assert.equal(stowed(0,qty),0);
    for(let n=0;n<qty;n+=lift) {
      const amount=Math.min(lift,qty-n),after=stowed(n+amount,qty);
      assert.ok(after>=stowed(n,qty));
      const slot=plan[after-1],dest=setDown(qty,n,amount);
      assert.equal(dest.x,slot.x);
      assert.equal(dest.z,slot.z);
      assert.ok(dest.y-.095+1.16<5.08);
      assert.equal(dest.y,slot.y+(stowed(n,qty)===after?slot.height:0));
    }
    assert.equal(stowed(qty,qty),plan.length);
  }
  assert.equal(stowed(1,0),0);
  assert.equal(stowed(undefined,undefined),0);
  assert.equal(setDown(0,0,1),null);
});
