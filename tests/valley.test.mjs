import test from 'node:test';
import assert from 'node:assert/strict';
import {atMillFeed,millStep,valleyLoad} from '../src/js/work.js';
import {payParcel,nextParcel,sealParcel,sealFor,readSeal,packingFee} from '../src/js/parcel.js';

function setup() {
  const built=new Set(["workbench"]);
  const g={campJournal:{stamped:2},cap:10,bag:[],stats:{sold:4},pads:new Map([["pad_wood","pile"],["saw_in","log deck"]]),
    isBuilt:id=>built.has(id),onPad:pad=>g.at===pad,remaining:id=>({coins:id==="sawmill"?80:40}),
    coins:25,bagFull:()=>g.bag.length>=g.cap,bagCount:item=>g.bag.filter(v=>v===item).length,
    heroLocked:()=>false,customers:[],cashDispatch45:{fair:15},playerAtCashier:()=>g.at==="cashier"};
  return {built,g};
}

test("early restocking respects the current order, pack space, unlock and budget",()=>{
  const {g,built}=setup();
  g.bag=['log_pine','log_pine'];
  assert.equal(valleyLoad(g,"market","pine"),4);
  g.stats.sold=7;
  assert.equal(valleyLoad(g,"market","pine"),1);
  assert.equal(valleyLoad(g,"birch","pine"),3);
  assert.equal(valleyLoad(g,"saw","pine"),0);
  g.coins=59;
  assert.equal(valleyLoad(g,"saw","birch"),5);
  g.bag.push('log_birch','log_birch','hide','hide','hide','berry');
  assert.equal(valleyLoad(g,"saw","birch"),2);
  assert.equal(valleyLoad(g,"hut","pine"),2);
  g.campOrders={active:"bath"};
  assert.equal(valleyLoad(g,"hut","pine"),0);
  g.campOrders=null;
  for(const place of ["pile","log deck"]) {
    g.at=place;
    assert.equal(valleyLoad(g,"hut","pine"),0);
  }
  g.at=null;
  g.coins=76;
  assert.equal(valleyLoad(g,"saw","birch"),0);
  built.add("hut");
  assert.equal(valleyLoad(g,"hut","pine"),0);
});

test("mill deck gives progress only while on foot and not on another trip",()=>{
  const {g,built}=setup();
  const plan={millHand:true,resources:[{kind:'plank',total:20,short:11}],spot:{x:-4.2,z:5}};
  g.at='log deck';
  g.sawProgress=.4;
  assert.ok(atMillFeed(g));
  assert.ok(Math.abs(millStep(g,plan,'ru').progress-.47)<1e-10);
  for(const flag of [{walkingToPoint:true},{passenger39:{aboard:true}},{heroLocked:()=>true}])
    assert.equal(atMillFeed({...g,...flag}),false);
  g.at='pile';
  assert.equal(millStep(g,plan,'en'),plan);
  built.add('hut');
  plan.resources[0].short=2;
  const last=millStep(g,plan,'en');
  assert.equal(last.atWork,true);
  assert.equal(last.progress,.9);
  assert.equal(last.spot,null);
});

test("parcel seals give one packing fee on a real sale, with no second attempt",()=>{
  const {g,built}=setup();
  const buyer={id:6,state:'walk',after:'take',path:[[],[],[]]};
  g.customers=[buyer];
  g.at='cashier';
  assert.equal(nextParcel(g),null);
  assert.equal(sealParcel(g,buyer,sealFor(buyer.id)),0);
  built.add('hut');
  assert.equal(nextParcel(g),buyer);
  assert.equal(sealParcel(g,{...buyer},sealFor(buyer.id)),0);
  assert.equal(sealParcel(g,buyer,sealFor(buyer.id)),1);
  assert.equal(nextParcel(g),null);
  assert.equal(g.coins,25);
  assert.equal(sealParcel(g,buyer,1),0);
  g.at='away';
  g.cashDispatch45.fair=0;
  assert.equal(payParcel(null,['log_pine']),0);
  assert.equal(payParcel(buyer,[]),0);
  assert.equal(payParcel(buyer,['log_pine']),packingFee);
  assert.equal(payParcel(buyer,['log_pine']),0);
});

test("abandoned, relabelled and tourist baskets cannot be stamped by accident",()=>{
  const {g,built}=setup();
  built.add("hut");
  const list=g.customers=[{id:1,state:'leave'},{id:2,state:'queue'},{id:3,state:'take',outing51:2},
    {id:4,state:'walk',after:'queue',path:[[]]},{id:5,state:'take'}];
  assert.equal(nextParcel(g),list[4]);
  assert.equal(sealParcel(g,list[4],0),0);
  g.at='cashier';
  for(const c of [list[0],list[2]]) assert.equal(sealParcel(g,c,0),0);
  for(const value of [false,null,2,18,-2,'1',Infinity,{},[1]]) assert.equal(readSeal(value),0);
  assert.equal(readSeal(-1),-1);
  assert.equal(readSeal(1),1);
  const c=list[4];
  assert.equal(sealParcel(g,c,(sealFor(c.id)+1)%3),-1);
  assert.equal(sealParcel(g,c,sealFor(c.id)),0);
  assert.equal(payParcel(c,['meat']),0);
  assert.equal(nextParcel(g),null);
});
