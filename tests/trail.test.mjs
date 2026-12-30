import assert from "node:assert/strict";
import {test} from "node:test";
import {
  tracks,errands,gearPrices,totalStars,completed,rank,acceptsTrail,fieldMission,
  restoreTrail,trailSave,readMission,signCount,startTrail,shelveTrail,buyFieldKit,finishTrail
} from "../src/js/trail-state.js";
import {
  startRun,choose,walkTo,tickField,aimFrame,aimMeter,aimWidth,aimHit,aimReset,frameCell,answer,playEcho,
  takeCover,help,whistle,markPoint,knotOrder,printPair,aids
} from "../src/js/hunt/field.js";

const game=(peaceful=false)=>({heroKind:"goblin",isBuilt:k=>k==="workbench",fieldbook37:{pages:{}},
  peaceful,time:120,coins:12,stats:{earned:3},trailCareer:restoreTrail(null)});
const reload=g=>g.trailCareer=restoreTrail(structuredClone(trailSave(g.trailCareer)));
const advance=(r,predicate,dt=1/30)=>{
  for(let i=0;i<18/dt;i++) {
    tickField(r,dt);
    if(predicate(r)) return;
  }
  assert.fail("stalled in "+r.phase+" for "+r.def.kind+" #"+r.def.key);
};
function follow(r) {
  while(r.phase==="track") {
    assert.equal(r.pair.filter(p=>p.correct).length,1);
    const previous=r.a.signs;
    assert.ok(choose(r,markPoint(r).side));
    advance(r,()=>previous!==r.a.signs);
    assert.ok(!r.goal);
  }
  assert.equal(r.phase,"approach");
  const side=markPoint(r).side;
  assert.equal(side,r.wind);
  r.quiet=true;
  assert.ok(choose(r,side));
  advance(r,()=>r.phase!=="approach");
  assert.equal(r.phase,"hide");
  assert.ok(r.a.atHide);
  assert.equal(r.a.side,side);
}
function shoot(r,dt=1/30) {
  assert.ok(takeCover(r));
  if(r.def.task==="rescue" && r.a.snags<2) {
    assert.equal(r.phase,"snare");
    for(let i=0;i<2;i++) assert.ok(answer(r,knotOrder(r,i)));
  }
  if(r.def.task==="call" && !r.a.calls) {
    assert.equal(r.phase,"echo");
    assert.ok(!answer(r,r.notes[0]));
    assert.ok(playEcho(r));
    const heard=[];
    advance(r,()=>{
      if(r.signal.startsWith("note")) {heard.push(Number(r.signal.slice(-1)));r.signal="";}
      return r.callStart===-1;
    },dt);
    assert.deepEqual(heard,r.notes);
    for(const n of heard) assert.ok(answer(r,n));
  }
  assert.equal(r.phase,"sight");
  advance(r,()=>r.phaseTime>.28 && Math.abs(aimMeter(r)-.5)<aimWidth(r)*.74,dt);
  assert.ok(aimHit(r,frameCell(r)));
  assert.equal(r.phase,"finish");
  assert.ok(!aimHit(r,frameCell(r)));
}
test("Only a Goblin with a workbench can open the trail. Switching heroes keeps checkpoints dormant",()=>{
  const g=game();
  assert.equal(trailSave(g.trailCareer),undefined);
  g.heroKind="forester";
  assert.ok(!acceptsTrail(g));
  assert.ok(!startTrail(g,0));
  g.heroKind="goblin";
  g.isBuilt=()=>false;
  assert.ok(!startTrail(g,0));
  g.isBuilt=()=>true;
  for(const key of [1,-1,.1,"0",20,112,NaN]) assert.ok(!startTrail(g,key));
  assert.ok(startTrail(g,0));
  assert.ok(!startTrail(g,0));
  const r=startRun(g.trailCareer);
  follow(r);
  shoot(r);
  g.heroKind="forester";
  assert.equal(finishTrail(g,1,r.proof),null);
  assert.ok(!shelveTrail(g,1));
  assert.ok(!buyFieldKit(g,"boots",0));
  const s=reload(g);
  assert.equal(s.outing.atHide,true);
  g.heroKind="goblin";
  assert.ok(!shelveTrail(g,2));
  assert.ok(shelveTrail(g,1));
  assert.ok(startTrail(g,0));
  assert.equal(finishTrail(g,1,r.proof),null);
  assert.equal(g.coins,12);
});
for(const peaceful of [false,true]) test("Twenty linked field trips and forty-two changing orders · "+(peaceful?"observe":"hunt"),()=>{
  const g=game(peaceful);
  const bags=[];
  let sum=0;
  let marks=0,previousOrder=null;
  const seen=new Set(),zones=new Set();
  for(let step=0;step<errands.length+42;step++) {
    const key=step<20?step:20+(step%3);
    const s=g.trailCareer;
    if(step>3) {
      const offer=[20,21,22].map(k=>fieldMission(s,k));
      assert.equal(new Set(offer.map(d=>d.kind)).size,3);
      assert.equal(new Set(offer.map(d=>d.task)).size,3);
    }
    assert.ok(startTrail(g,key));
    const calm=step%2===0;
    const r=startRun(s,peaceful,calm);
    assert.deepEqual(r.pair,startRun(reload(g),peaceful,calm).pair);
    const fresh=startRun(g.trailCareer,peaceful,calm);
    assert.ok(!finishTrail(g,fresh.a.id,{id:fresh.a.id,task:fresh.def.task,complete:true,precise:true}));
    follow(fresh);
    const last=startRun(reload(g),peaceful,calm);
    assert.equal(last.phase,"hide");
    assert.ok(Math.abs(fresh.hero.x-last.hero.x)<.053);
    assert.deepEqual(fresh.notes,last.notes);
    shoot(last,[1/60,.1,.18][step%3]);
    const d=last.def;
    if(d.special) {
      assert.notEqual(previousOrder,d.kind);
      previousOrder=d.kind;
    }
    seen.add(d.kind);zones.add(d.biome);
    const result=finishTrail(g,last.a.id,last.proof,k=>bags.push(k));
    assert.ok(result);
    assert.equal(result.stars,3);
    assert.ok(!finishTrail(g,last.a.id,last.proof,k=>bags.push(k)));
    if(peaceful) assert.notEqual(result.task,"hunt");
    if(d.task==="hunt") assert.deepEqual(bags.at(-1),d.kind);
    sum+=result.coins;marks+=result.marks;
    const saved=reload(g);
    assert.equal(saved.marks,marks);
    assert.equal(saved.earned,sum);
    assert.equal(g.coins,12+sum);
    assert.equal(g.stats.earned,3+sum);
    assert.equal(saved.outing,null);
    assert.equal(totalStars(saved),3*Math.min(step+1,20));
    assert.equal(completed(saved),Math.min(step+1,20));
  }
  assert.equal(seen.size,7);
  assert.equal(zones.size,4);
  assert.equal(Object.keys(g.fieldbook37.pages).length,7);
  assert.equal(g.trailCareer.round,42);
  assert.equal(g.trailCareer.trips,62);
  assert.equal(bags.length===0,peaceful);
  assert.equal(g.trailCareer.sightings+bags.length,62);
  assert.ok(rank(g.trailCareer)>=6);
  assert.ok(g.trailCareer.rescues>=10);
  assert.ok(g.trailCareer.rare.every(s=>s===3));
  assert.ok(!buyFieldKit(g,"constructor",0));
  for(const [k,costs] of Object.entries(gearPrices)) {
    for(let i=0;i<costs.length;i++) {
      assert.ok(buyFieldKit(g,k,i));
      assert.ok(!buyFieldKit(g,k,i));
      marks-=costs[i];
      assert.equal(reload(g).marks,marks);
    }
    assert.ok(!buyFieldKit(g,k,costs.length));
  }
});
test("A wrong trail costs a star once, a scare sends you back, optional gear persists",()=>{
  const g=game();
  g.trailCareer=restoreTrail({stars:[2,1,1,2],marks:150});
  assert.ok(buyFieldKit(g,"raven",0));
  assert.ok(buyFieldKit(g,"pipe",0));
  assert.ok(startTrail(g,4));
  let r=startRun(g.trailCareer);
  assert.equal(aids(g.trailCareer),2);
  assert.ok(!whistle(r));
  assert.ok(help(r,g.trailCareer));
  assert.ok(!help(r,g.trailCareer));
  assert.ok(!choose(r,0));
  assert.ok(!walkTo(r,NaN,3));
  assert.ok(choose(r,-markPoint(r).side));
  advance(r,()=>!!r.a.misses);
  assert.equal(r.a.signs,0);
  assert.equal(r.tip,"kind");
  const p=markPoint(r);
  assert.ok(walkTo(r,p.x,p.z));
  advance(r,()=>r.a.signs===1);
  assert.ok(help(r,g.trailCareer));
  r=startRun(reload(g));
  assert.ok(!help(r,g.trailCareer));
  assert.ok(choose(r,markPoint(r).side));
  advance(r,()=>r.phase==="approach");
  assert.ok(choose(r,-r.wind));
  advance(r,()=>r.phase==="flight");
  advance(r,()=>r.phase==="approach");
  assert.ok(whistle(r));
  assert.ok(!whistle(r));
  follow(r);
  r=startRun(reload(g));
  assert.ok(!whistle(r));
  shoot(r);
  const result=finishTrail(g,r.a.id,r.proof);
  assert.equal(result.stars,1);
  assert.equal(result.scares,1);
  assert.equal(result.misses,1);
  assert.ok(startTrail(g,4));
  const repeat=startRun(g.trailCareer);
  follow(repeat);shoot(repeat);
  const better=finishTrail(g,repeat.a.id,repeat.proof);
  assert.equal(better.stars,3);
  assert.ok(better.coins<result.coins);
  assert.equal(g.trailCareer.stars[4],3);
});
test("Borrowed optics, calm aiming, echoed calls and two-part snares survive interruptions",()=>{
  for(const [key,mode] of [[1,true],[2,false],[3,true]]) {
    const g=game();
    g.trailCareer=restoreTrail({stars:[3,3,3]});
    assert.ok(startTrail(g,key,true));
    let r=startRun(g.trailCareer,false,mode);
    assert.notEqual(r.def.task,"hunt");
    follow(r);takeCover(r);
    if(key===2) {
      const knot=knotOrder(r,0);
      assert.ok(answer(r,(knot+1)%3));
      answer(r,knot);
      r=startRun(reload(g));
      assert.equal(r.a.snags,1);
      takeCover(r);
      answer(r,knotOrder(r,1));
    } else if(key===3) {
      advance(r,()=>r.callStart===-1);
      answer(r,(r.notes[0]+1)%3);
      for(const index of r.notes) answer(r,index);
      r=startRun(reload(g),false,mode);
      takeCover(r);
    }
    assert.equal(r.phase,"sight");
    if(mode) {
      tickField(r,.15);tickField(r,.15);
      assert.ok(aimHit(r,(frameCell(r)+2)%3));
      assert.ok(!aimHit(r,frameCell(r)));
      assert.ok(startRun(reload(g)).a.unsteady);
    } else {
      assert.ok(aimReset(r));
      assert.ok(!aimReset(r));
    }
    r=startRun(g.trailCareer,false,mode);shoot(r);
    const result=finishTrail(g,r.a.id,r.proof);
    assert.equal(result.stars,mode?1:2);
  }
});
test("Save repair limits malformed fields, sealed chapters and unfinished proof",()=>{
  const s=restoreTrail({trips:1,gear:{raven:100,pipe:-300},stars:[5,0,2],records:[-1,"5",1e30],
    marks:null,outing:{key:18,id:1}});
  assert.equal(s.outing,null);
  assert.equal(s.gear.raven,3);
  assert.equal(s.gear.pipe,0);
  assert.equal(completed(s),1);
  assert.equal(totalStars(s),3);
  assert.deepEqual(s.records,tracks.map(()=>0));
  assert.equal(readMission(s),null);
  assert.equal(startRun(s),null);
  for(let trial=1;trial<=360;trial++) {
    const raw=restoreTrail({trips:trial,stars:Array(20).fill(2),outing:{id:trial,key:trial%23}});
    const run=startRun(raw);
    assert.ok(run);
    assert.ok(signCount(run.def)<=3);
    for(let i=0;i<signCount(run.def);i++) {
      const pair=printPair(run,i);
      assert.ok(pair.some(p=>p.correct)&&pair.some(p=>!p.correct));
      const [a,b]=pair;
      assert.ok(a.kind!==b.kind || a.back!==b.back || a.old!==b.old);
    }
  }
});

test("Holding breath settles once, stays centred and drifts naturally for every sight",()=>{
  for(const dt of [.008,.034,.116,.18]) for(const level of [0,1,3,5]) for(const glass of [0,3]) {
    const g=game();
    assert.ok(startTrail(g,0));
    const r=startRun(g.trailCareer);
    follow(r);takeCover(r);
    r.def.level=level;r.gear.glass=glass;
    for(let k=0;k<7;k++) {
      for(let j=0;j<k*3;j++) tickField(r,dt);
      assert.ok(aimReset(r));
      const period=r.pulse;
      let elapsed=0,onCentre=0;
      while(r.breath) {
        assert.equal(aimReset(r),false);
        tickField(r,dt);elapsed+=dt;
        if(Math.abs(aimMeter(r)-.5)<1e-6) onCentre+=dt;
        assert.ok(elapsed<period+dt+.00001);
      }
      assert.ok(onCentre>=.54+.09*glass-dt-.00001);
      assert.ok(elapsed>=period-1e-5);
      assert.equal(r.phase,"sight");
    }
  }
});

test("A shutter tap scores the visible instant, rejects stale taps and never retries a miss on release",()=>{
  for(const hunt of [true,false]) {
    const g=game();
    g.trailCareer=restoreTrail({stars:[3]});
    assert.ok(startTrail(g,Number(hunt)));
    const r=startRun(g.trailCareer);
    follow(r);takeCover(r);
    advance(r,()=>r.phaseTime>.29 && aimMeter(r)<.2);
    const early=aimFrame(r);
    advance(r,()=>Math.abs(aimMeter(r)-.5)<.02);
    assert.equal(aimHit(r,-1,{...early,phase:early.phase-1}),false);
    assert.equal(aimHit(r,-1,{...early,trip:early.trip+1}),false);
    assert.equal(r.misses,0);
    assert.ok(aimHit(r,-1,early));
    assert.equal(r.misses,1);
    advance(r,()=>!r.slip);
    assert.equal(aimHit(r,-1,early),false);
    assert.ok(aimReset(r));
    advance(r,()=>Math.abs(aimMeter(r)-.5)<.002);
    const centred=aimFrame(r);
    advance(r,()=>Math.abs(aimMeter(r)-.5)>aimWidth(r));
    assert.ok(aimHit(r,-1,centred));
    assert.equal(r.phase,"finish");assert.equal(r.misses,1);
    assert.equal(r.proof.task,hunt?"hunt":"look");
    assert.equal(aimHit(r,-1,centred),false);
  }
});
