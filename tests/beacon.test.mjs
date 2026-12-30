import assert from "node:assert/strict";
import {test} from "node:test";
import {beaconPlan,setRepeat,voyageRestore,saleAtSea,tradeRoutes,terms,dollarLimit} from "../src/js/voyage.js";
const setup=(raw={})=>{
  const port160={open:true,works172:{level:3},largest:10000,ship:{phase:"moored"},done:0,shipped:0,gross:0};
  const expedition=voyageRestore({started:true,kits:{beacon:1},...raw},{},port160);
  return {port160,expedition,coins:0,mine184:{cash:0}};
};
const restore=g=>g.expedition=voyageRestore(JSON.parse(JSON.stringify(g.expedition)),{},g.port160);
const start=(g,qty)=>{
  const p=g.port160;
  p.order={qty,state:"sailing",terms};
  p.ship={phase:"sailing",elapsed:tradeRoutes[qty].seconds};
  g.expedition.repeatSailing=g.expedition.repeat===qty;
};
test("A finite series counts a paid delivery once across saves, even at the dollar limit",()=>{
  for(const size of [1,3,5]) for(const qty of [48,200,500,1000,5000,10000]) {
    const g=setup(),p=g.port160;
    assert.ok(setRepeat(g,qty,size));
    assert.ok(!setRepeat(g,qty,size));
    const plan=beaconPlan(g);
    assert.deepEqual([plan.dollars,plan.coins,plan.logs],[tradeRoutes[qty].dollars*size,tradeRoutes[qty].coins*size,qty*size]);
    for(let i=0;i<size;i++) {
      start(g,qty);restore(g);
      const old=g.mine184.cash,a=p.order;
      g.mine184.cash=dollarLimit;
      assert.ok(!saleAtSea(g,p,a,qty));
      assert.equal(beaconPlan(g).left,size-i);
      g.mine184.cash=old;
      assert.ok(saleAtSea(g,p,a,qty));
      assert.ok(!saleAtSea(g,p,a,qty));
      restore(g);
      assert.equal(g.expedition.repeatLeft,size-i-1);
      assert.equal(!!beaconPlan(g),i+1!==size);
    }
    assert.deepEqual([g.mine184.cash,g.coins,p.shipped],[plan.dollars,plan.coins,plan.logs]);
  }
});
test("A new signal cannot claim an earlier voyage, even of the same size",()=>{
  const g=setup(),p=g.port160;
  start(g,200);
  assert.ok(setRepeat(g,200,1));
  assert.equal(beaconPlan(g).waiting,true);
  restore(g);
  assert.equal(beaconPlan(g).current,false);
  assert.ok(saleAtSea(g,p,p.order,200));
  assert.equal(beaconPlan(g).left,1);
  start(g,200);
  assert.equal(beaconPlan(g).current,true);
  assert.ok(setRepeat(g,0));
  assert.ok(setRepeat(g,200,5));
  restore(g);
  assert.ok(saleAtSea(g,p,p.order,200));
  assert.equal(beaconPlan(g).left,5);
});
test("Earlier beacon saves keep the unlimited option. A damaged counter never enables it",()=>{
  const g=setup({repeat:500});
  assert.equal(g.expedition.repeat,500);
  assert.equal(g.expedition.repeatLeft,0);
  for(const repeatLeft of [NaN,-1,6,2.5,"3",false,null]) {
    assert.equal(setup({repeat:500,repeatLeft}).expedition.repeat,0);
    assert.ok(!setRepeat(setup(),500,repeatLeft));
  }
  g.port160.order={state:"loading",qty:48,terms};
  assert.ok(beaconPlan(g).waiting);
  assert.ok(setRepeat(g,0));
  assert.equal(g.port160.order.qty,48);
  assert.equal(beaconPlan(g),null);
  assert.ok(setRepeat(g,48,3));
  assert.ok(beaconPlan(g).current);
});
