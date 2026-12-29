import assert from "node:assert/strict";
import {test} from "node:test";
import {tradeRoutes,tonnages,freight,canSign,kitPrice,installKit,worksQuote,approveWorks,
  joinExpedition,castAnchors,advanceCasting,saleAtSea,rate,lastFreight,voyageRestore,
  expeditionStage,dollarLimit,setRepeat} from "../src/js/voyage.js";
function stock(stamped=10) {
  const g={campJournal:{stamped},coins:0,table:0,stats:{earned:0},
    mine184:{cash:0,phase:0,haul:{store:{iron:0}}},port160:{open:false,done:0,works172:{level:0},largest:0,
      gross:0,shipped:0,ship:{phase:"moored"}}};
  g.expedition=voyageRestore({},g.campJournal,g.port160);
  return g;
}
test("City grants pay for an adit and wharf once, even without stock, and never turn into coins",()=>{
  const g=stock();
  assert.ok(!joinExpedition(stock(9)));
  assert.ok(joinExpedition(g));
  assert.equal(g.expedition.credit,2100);
  assert.equal(expeditionStage(g),11);
  const a=worksQuote(g,"mine",0,{boards:12,coins:1650},0,0);
  assert.equal(a.coins,0);
  assert.equal(a.credit,2010);
  assert.ok(approveWorks(g,a,a.token,new Map()));
  assert.ok(!approveWorks(g,a,a.token,new Map()));
  assert.ok(!joinExpedition(g));
  g.mine184.phase=1;
  g.mine184.haul.store.iron=5;
  assert.ok(!castAnchors(g));
  g.mine184.haul.store.iron=12;
  assert.ok(castAnchors(g));
  assert.ok(!castAnchors(g));
  assert.ok(!advanceCasting(g,5));
  g.expedition=voyageRestore(g.expedition,g.campJournal,g.port160);
  assert.equal(g.expedition.casting,3);
  assert.ok(advanceCasting(g,3));
  assert.ok(!advanceCasting(g,20));
  assert.ok(!castAnchors(g));
  assert.equal(g.mine184.haul.store.iron,6);
  assert.equal(g.expedition.credit,3890);
  assert.equal(expeditionStage(g),12);
  const b=worksQuote(g,"port",0,{boards:10,coins:3200},0,0);
  assert.ok(approveWorks(g,b,b.token,new Map()));
  assert.equal(g.expedition.credit,390);
  assert.equal(g.coins,0);
});
test("A quote cannot charge when a buyer reserves a board or the site changes",()=>{
  const g=stock();
  joinExpedition(g);
  const d={boards:12,coins:1650};
  const bag=["log_pine","plank_oak","plank_oak"];
  const a=worksQuote(g,"mine",0,d,0,2);
  const b=worksQuote(g,"mine",0,d,0,1);
  assert.ok(!approveWorks(g,b,a.token,new Map([[bag,[1]]])));
  assert.ok(!approveWorks(g,a,a.token,new Map([[bag,[1,1]]])));
  assert.ok(!approveWorks(g,a,a.token,new Map([[bag,[0,1]]])));
  assert.equal(bag.length,3);
  assert.ok(approveWorks(g,a,a.token,new Map([[bag,[2,1]]])));
  assert.deepEqual(bag,["log_pine"]);
  assert.equal(g.expedition.credit,150);
});
test("A voyage settles the full manifest exactly once. Legacy cargo retains its original coin payment",()=>{
  const g=stock(),p=g.port160;
  for (const qty of tonnages) {
    const order=p.order={qty,terms:"harbor",state:"sailing"};
    const d=tradeRoutes[qty];
    p.ship={phase:"sailing",elapsed:d.seconds-.001};
    const old=g.mine184.cash;
    assert.ok(!saleAtSea(g,p,order,qty));
    p.ship.elapsed=d.seconds;
    assert.ok(!saleAtSea(g,p,order,qty-1));
    assert.ok(!saleAtSea(g,p,{...order},qty));
    assert.ok(saleAtSea(g,p,order,qty));
    assert.ok(!saleAtSea(g,p,order,qty));
    assert.equal(p.ship.phase,"return");
    assert.equal(g.mine184.cash,old+d.dollars);
    assert.deepEqual(lastFreight(p.last),freight(qty));
    assert.equal(p.gross,g.coins);
    assert.equal(p.dollars,g.mine184.cash);
    assert.equal(g.table,0);
  }
  assert.equal(p.done,6);
  assert.equal(p.shipped,16748);
  for(const qty of [500,1000,5000]) {
    const order=p.order={qty,state:"sailing"};
    p.ship={phase:"sailing",elapsed:100};
    const old=g.table;
    assert.ok(saleAtSea(g,p,order,qty));
    assert.equal(g.table-old,tradeRoutes[qty].legacy);
    assert.deepEqual(lastFreight(p.last),p.last);
    assert.equal(lastFreight({qty,coins:old}).dollars,0);
  }
  assert.equal(g.stats.earned,g.coins+g.table);
  const order=p.order={qty:48,state:"sailing"};
  p.ship={phase:"sailing",elapsed:100};
  g.mine184.cash=dollarLimit;
  assert.ok(!saleAtSea(g,p,order,48));
  assert.equal(p.order,order);
  assert.equal(p.done,9);
});
test("Trade upgrades work at their actual price, persist and reject stale double presses",()=>{
  const g=stock(),p=g.port160;
  joinExpedition(g);
  assert.equal(rate(g,"crane"),48);
  assert.equal(rate(g,"mill"),1);
  assert.equal(kitPrice(g,"beacon"),null);
  assert.ok(!setRepeat(g,48));
  assert.ok(!canSign(48,p));
  p.open=true;
  p.works172.level=1;
  assert.ok(canSign(200,p));
  assert.ok(!canSign(1000,p));
  p.largest=500;
  assert.ok(!canSign(1000,p));
  p.works172.level=3;
  assert.ok(canSign(1000,p));
  assert.ok(!canSign(5000,p));
  for (const key of ["tractor","mill","drill","crane","beacon"]) {
    const a=kitPrice(g,key);
    g.mine184.cash=a.price-1;
    assert.ok(!installKit(g,key,a.token));
    g.mine184.cash=a.price*10;
    assert.ok(installKit(g,key,a.token));
    assert.equal(g.mine184.cash,a.price*9);
    assert.ok(!installKit(g,key,a.token));
    assert.ok(!installKit(g,"other",a.token));
  }
  assert.ok(!setRepeat(g,10000));
  assert.ok(setRepeat(g,500));
  g.expedition=voyageRestore(g.expedition,g.campJournal,p);
  assert.equal(g.expedition.repeat,500);
  assert.ok(setRepeat(g,0));
  assert.equal(rate(g,"tractor"),2);
  assert.equal(rate(g,"mill"),1.35);
  assert.equal(rate(g,"drill"),1.5);
  assert.equal(rate(g,"crane"),96);
  assert.equal(kitPrice(g,"beacon"),null);
});
test("Legacy saves already on the coast stay open, with no second grant or retroactive sale",()=>{
  const g=stock(7);
  g.port160.open=true;
  g.port160.done=14;
  g.port160.largest=5000;
  g.port160.works172.level=3;
  assert.ok(joinExpedition(g));
  assert.equal(g.expedition.credit,0);
  assert.equal(g.expedition.anchored,true);
  assert.equal(g.mine184.cash,0);
  const raw={started:true,credit:Infinity,spent:-4,casting:42,kits:{crane:1e6,tractor:"2",mill:1.75},repeat:48};
  const s=voyageRestore(raw,g.campJournal,g.port160);
  assert.deepEqual([s.credit,s.casting,s.spent,s.repeat],[0,0,0,0]);
  assert.deepEqual([s.kits.crane,s.kits.tractor,s.kits.mill],[3,0,0]);
});

test("Only a valid voyage can restart or buy equipment",()=>{
  const g=stock();
  g.port160.open=true;
  const raw={started:false,kits:{tractor:1,beacon:1},repeat:48};
  const state=voyageRestore(raw,g.campJournal,g.port160);
  assert.equal(state.kits.tractor,0);
  assert.equal(state.repeat,0);
  assert.equal(rate({},"tractor"),1);
  for(const size of ["constructor","toString",[],"48",undefined,null]) {
    assert.equal(canSign(size,g.port160),false);
    assert.equal(freight(size),null);
  }
});

import {pierCamera,followVessel} from "../src/js/shipview.js";
test("Every approach to the quay has a continuous camera and the follow shot is independent of aspect",()=>{
  assert.equal(pierCamera(0,0,false,1,1,1),null);
  for(const aspect of [.39,.48,.73,1,1.3,1.97,2.4]) {
    let last=null;
    for(let i=0;i<562;i++) {
      const cam=pierCamera(68.05+i*.1,-204.35,aspect<1,aspect,0,1);
      assert.ok(cam && Object.values(cam).every(Number.isFinite));
      if(last) {
        assert.ok(Math.abs(last.yaw-cam.yaw)<.02);
        assert.ok(Math.abs(last.distance-cam.distance)<.17);
      }
      last=cam;
    }
    const look={},lens={};
    followVessel(lens,look,{x:103.5,z:27.5,yaw:1.55},{x:48,z:-206},aspect);
    assert.deepEqual(look,{x:151.5,z:-178.5});
    assert.ok(lens.distP>26 && lens.distL>25 && lens.yaw>0 && lens.yaw<1.6);
  }
});

import {signalAt,signalTarget,markSignal} from "../src/js/signal.js";
test("One crane signal per window and only during the signed loading order",()=>{
  const g=stock();
  joinExpedition(g);
  const p=g.port160;
  p.open=true;
  const order=p.order={qty:48,loaded:0,state:"loading"};
  const a=signalTarget(g);
  assert.equal(signalAt(-1),signalAt(0));
  assert.equal(markSignal(g,order,a,signalAt(0)),false);
  assert.equal(markSignal(g,{...order},a,a),false);
  assert.equal(markSignal(g,order,a,NaN),false);
  assert.equal(g.expedition.shift,0);
  assert.ok(markSignal(g,order,a,a));
  assert.equal(g.expedition.shift,15);
  g.expedition.shift-=4;
  assert.ok(!markSignal(g,order,a,a));
  g.expedition=voyageRestore(g.expedition,g.campJournal,p);
  assert.equal(g.expedition.shift,11);
  order.state="ready";
  g.expedition=voyageRestore(g.expedition,g.campJournal,p);
  assert.equal(g.expedition.shift,0);
  assert.ok(!markSignal(g,order,a,a));
});
