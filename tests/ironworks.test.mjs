import {test} from "node:test";
import assert from "node:assert/strict";
import {
  readForge,forgeGate,installFurnace,canPour,orderCast,advanceForge,forgePhase,
  roadRate,hotShop,furnacePrice,castings,dollarLimit
} from "../src/js/ironworks.js";
import {voyageRestore} from "../src/js/voyage.js";

const token="foundry/"+furnacePrice;
function pass() {
  return {
    expedition:{anchored:true,started:true,spent:360,forge:null},
    port160:{open:true,largest:1000},
    mine184:{phase:2,cash:3000,haul:{store:{iron:48,coal:28,metal:6}}},
    world:{hero:{x:0,z:0}}
  };
}
function reload(g) {
  const data=structuredClone(g);
  data.expedition=voyageRestore(data.expedition,{},data.port160,"forester",data.mine184);
  return data;
}

test("Stone Pass checks both routes, the footprint and the price at confirmation time",()=>{
  const g=pass();
  g.port160.largest=500;
  assert.equal(forgeGate(g),"voyage");
  assert.ok(!installFurnace(g,token));
  g.port160.largest=1000;
  g.mine184.phase=1;
  assert.equal(forgeGate(g),"hamlet");
  g.mine184.phase=2;
  g.world.hero={...hotShop};
  assert.equal(forgeGate(g),"clear");
  assert.ok(!installFurnace(g,token));
  g.world.hero.x+=3;
  g.mine184.cash=furnacePrice-1;
  assert.equal(forgeGate(g),"cash");
  assert.ok(!installFurnace(g,token));
  g.mine184.cash++;
  assert.equal(forgeGate(g),"buy");
  assert.ok(!installFurnace(g,"foundry/1"));
  assert.equal(g.mine184.cash,furnacePrice);
  assert.ok(installFurnace(g,token));
  assert.equal(g.mine184.cash,0);
  assert.equal(g.expedition.spent,360+furnacePrice);
  assert.equal(forgeGate(g),"ready");
  g.mine184.cash=5000;
  assert.ok(!installFurnace(g,token));
  assert.equal(g.mine184.cash,5000);
});

test("All four casts keep their remaining heat, one payment per charge, even across reloads",()=>{
  let g=pass();
  assert.ok(installFurnace(g,token));
  assert.equal(forgePhase(g.expedition.forge),0);
  for(const [part,recipe] of Object.entries(castings)) {
    assert.ok(canPour(g,part));
    assert.ok(orderCast(g,part));
    assert.equal(forgePhase(g.expedition.forge),0);
    const before=structuredClone(g);
    assert.ok(!orderCast(g,part) && !orderCast(g,"rings"));
    assert.deepEqual(before,g);
    assert.ok(!advanceForge(g,-1) && !advanceForge(g,Infinity));
    assert.ok(!advanceForge(g,recipe.time*.4));
    g=reload(g);
    assert.ok(Math.abs(forgePhase(g.expedition.forge)-.4)<1e-7);
    assert.equal(g.expedition.forge.job,part);
    assert.deepEqual(before.mine184,g.mine184);
    assert.ok(advanceForge(g,recipe.time*.6));
    g=reload(g);
    assert.equal(forgePhase(g.expedition.forge),1);
    assert.equal(g.expedition.forge.last,part);
    assert.ok(!advanceForge(g,1e5));
    assert.ok(!orderCast(g,part));
  }
  assert.deepEqual(g.mine184.haul.store,{iron:0,coal:0,metal:0});
  assert.equal(g.mine184.cash,3000-furnacePrice+154);
  const works=g.expedition.forge;
  assert.deepEqual(works,{installed:true,brace:true,drum:true,axle:true,job:"",left:0,last:"rings",sold:1});
  Object.assign(g.mine184.haul.store,{iron:6,coal:4});
  assert.ok(orderCast(g,"rings"));
  for(let i=0;i<12*60;i++) advanceForge(g,1/60);
  assert.equal(works.sold,2);
  assert.equal(g.mine184.cash,3000-furnacePrice+308);
  for(const phase of ["out","haul","cut","unload","idle"]) {
    assert.equal(roadRate({phase},works),["out","haul"].includes(phase)?1.25:1);
    assert.equal(roadRate({phase}),1);
  }
});

test("Ore picked up by another worker or still in the cart cannot pay a stale quote",()=>{
  const g=pass();
  assert.ok(installFurnace(g,token));
  assert.ok(canPour(g,"drum"));
  g.mine184.haul.store.metal=1;
  g.mine184.haul.metal=12;
  const state=structuredClone(g);
  assert.ok(!orderCast(g,"drum"));
  for(const field of ["","__proto__","toString","iron"]) assert.ok(!orderCast(g,field));
  assert.deepEqual(g,state);
  g.mine184.haul.store.iron=NaN;
  assert.ok(!orderCast(g,"brace"));
});

test("The shipyard settles in full after a simultaneous ship payment and a reload",()=>{
  let g=pass();
  assert.ok(installFurnace(g,token));
  assert.ok(orderCast(g,"rings"));
  g.mine184.cash=dollarLimit-153;
  assert.ok(!advanceForge(g,80));
  g=reload(g);
  assert.ok(!advanceForge(g,10));
  assert.equal(g.expedition.forge.job,"rings");
  assert.equal(g.expedition.forge.sold,0);
  g.mine184.cash--;
  assert.ok(advanceForge(g,.001));
  assert.equal(g.mine184.cash,dollarLimit);
  assert.ok(!canPour(g,"rings"));
  assert.ok(!advanceForge(g,1));
  assert.equal(g.expedition.forge.sold,1);
});

test("Legacy and damaged saves do not commission work or invent payments",()=>{
  const g=pass(),p=g.port160,m=g.mine184;
  assert.equal(readForge(null,p,m),null);
  assert.equal(readForge({installed:true},{...p,open:false},m),null);
  assert.equal(readForge({installed:true},p,{phase:1}),null);
  assert.equal(readForge({installed:true},{...p,largest:999},m),null);
  for(const [job,left] of [["drum",15],["brace",4],["constructor",1],["rings","4"],["rings",0],["rings",Infinity]]) {
    const state=readForge({installed:true,brace:true,sold:-1,last:"rings",price:900,job,left},p,m);
    assert.equal(state.left,0);
    assert.equal(state.job,"");
    assert.equal(state.last,"");
    assert.equal(state.sold,0);
    assert.ok(!("price" in state));
  }
  assert.equal(reload(g).expedition.forge,null);
});
