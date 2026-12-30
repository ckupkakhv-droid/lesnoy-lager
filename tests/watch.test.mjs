import test from "node:test";
import assert from "node:assert/strict";
import {startTrail,finishTrail,shelveTrail,restoreTrail,trailSave,readMission} from "../src/js/trail-state.js";
import {startRun,tickField,walkTo,aids,help} from "../src/js/hunt/field.js";
import {assignPatrol,patrolEnd,supplyAmount} from "../src/js/hunt/refuge.js";
import {beginSearch,finishSearch} from "../src/js/hunt/search.js";
import {assignWatch,endWatch,suggest,watchInput,nightSites,watchFee} from "../src/js/hunt/watch.js";
import {nights,gateWatch,lantern,trace,firstWatch,watchCount,watchMission,extraWatch,turnLamp,dial} from "../src/js/hunt/watch-state.js";

const game=(n=20)=>({heroKind:"goblin",time:78,isBuilt:name=>name==="workbench",coins:60,stats:{earned:0},
  fieldbook37:{pages:{}},trailCareer:restoreTrail({stars:Array(n).fill(2),trips:n})});
const restore=(g,calm)=>startRun(g.trailCareer=restoreTrail(JSON.parse(JSON.stringify(trailSave(g.trailCareer)))),g.peaceful,calm);
function waitFor(r,phase,dt) {
  for(let i=0;i<15/dt && r.phase!==phase;i++) {
    tickField(r,dt);
    for(const p of [r.hero,r.target]) assert.ok(Number.isFinite(p.x+p.z+p.rot+p.speed));
  }
  assert.equal(r.phase,phase);
}
function follow(r,dt) {
  while(r.phase==="listen") {
    const goal=r.bank.sites.find(p=>p.good);
    assert.equal(r.bank.sites.filter(p=>p.kind===r.def.kind&&!p.old&&!p.back).length,1);
    assert.ok(walkTo(r,goal.x,goal.z));
    assert.equal(goal.i,r.lamp);
    const n=r.a.found;
    assert.ok(watchInput(r,"follow"));
    assert.equal(r.a.found,n+1);
    if(r.phase==="advance") {
      assert.ok(!watchInput(r,"follow"));
      waitFor(r,r.a.found===r.def.stops?"lanterns":"listen",dt);
    }
  }
  assert.equal(r.phase,"lanterns");
}
function solve(r) {
  for(let n=0;n<27 && !r.chain.open;n++) {
    const pos=suggest(r);
    assert.ok(pos>=0 && pos<=8);
    assert.ok(watchInput(r,"lamp"+pos));
  }
  assert.ok(r.chain.open);
  const {cells}=r.chain;
  assert.equal(new Set(cells).size,cells.length);
  assert.equal(cells[0],r.def.start);assert.equal(cells.at(-1),r.def.exit);
  for(let i=1;i<cells.length;i++) {
    const a=cells[i-1],b=cells[i];
    assert.equal(Math.abs(a%3-b%3)+Math.abs(Math.floor(a/3)-Math.floor(b/3)),1);
  }
}
test("Night watch opens in story order and never replaces a different outing",()=>{
  const g=game(7);
  assert.equal(assignWatch(g,firstWatch),false);
  const guide=game();
  for(const key of [-1,3,22,24,39,40.1,41,extraWatch,Infinity,"40",NaN]) assert.equal(assignWatch(guide,key),false);
  guide.heroKind="forester";
  assert.ok(!assignWatch(guide,40));
  guide.heroKind="goblin";
  guide.isBuilt=()=>false;
  assert.ok(!assignWatch(guide,40));
  for(let n=0;n<21;n++) {
    const s=restoreTrail({stars:Array(n).fill(2),watch:{stars:Array(12).fill(3),extra:40}});
    assert.equal(nights(s),s.watch.stars.filter(Boolean).length);
    assert.equal(nights(s),s.watch.stars.filter((_,i)=>n>=gateWatch(i)).length);
    assert.equal(s.watch.extra,n>=17?40:0);
  }
  assert.ok(!assignWatch(game(8),41));
});

test("A lamp turns only in its own slot and each route starts dark but has a solution",()=>{
  const s=restoreTrail({stars:Array(20).fill(3),watch:{stars:Array(12).fill(3)}});
  const extra=new Set();
  for(let i=0;i<140;i++) {
    const k=Math.min(i+firstWatch,extraWatch);
    s.watch.extra=Math.max(0,i-watchCount);
    const d=watchMission(s,k,20);
    assert.ok(!trace(d,d.initial).open);
    if(d.extra) extra.add([d.biome,d.kind,d.initial,d.path.join("")].join("/"));
    assert.deepEqual(trace(d,0).cells,d.path);
    assert.ok(trace(d,0).open);
    for(let j=0;j<9;j++) {
      const state=turnLamp(d.initial,j);
      assert.equal(dial(state,j),(dial(d.initial,j)+1)%4);
      assert.equal(turnLamp(state,j,3),d.initial);
      for(let p=0;p<9;p++) if(j!==p) assert.equal(lantern(d,p,state),lantern(d,p,d.initial));
    }
    for(let j=0;j<d.stops;j++) {
      const clues=nightSites(d,j);
      assert.equal(clues.sites.filter(p=>p.good).length,1);
      assert.equal(clues.sites.filter(p=>p.kind===d.kind&&!p.back&&!p.old).length,1);
    }
  }
  assert.ok(extra.size>60);
});
for(const calm of [false,true]) test("Twelve nights and sixteen new calls, saving after every turn · "+(calm?"still":"motion"),()=>{
  const g=game();
  g.peaceful=calm;
  const dt=calm?.17:1/30;
  let expected=0,supplies=0,marks=0;
  for(let n=0;n<watchCount+16;n++) {
    const key=Math.min(extraWatch,n+firstWatch);
    assert.ok(assignWatch(g,key));
    assert.ok(!assignWatch(g,key));assert.ok(!startTrail(g,0));
    assert.ok(!assignPatrol(g,0));assert.ok(!beginSearch(g,27));
    let r=restore(g,calm);
    const id=r.a.id;
    assert.deepEqual(r.def,readMission(g.trailCareer,!calm));
    follow(r,dt);
    assert.equal(watchInput(r,"cross"),false);
    for(let j=0;j<28 && !r.chain.open;j++) {
      const pos=suggest(r);
      assert.ok(watchInput(r,"lamp"+pos));
      const state=structuredClone(r.a),chain=r.chain;
      r=restore(g,calm);
      assert.deepEqual(r.a,state);
      assert.deepEqual(r.chain,chain);
    }
    assert.ok(watchInput(r,"cross"));
    assert.ok(!watchInput(r,"keep"));
    assert.ok(!watchInput(r,"lamp0"));
    assert.equal(endWatch(g,id,r.proof),null);
    waitFor(r,"safe",dt);
    assert.ok(watchInput(r,"keep"));
    assert.ok(!watchInput(r,"keep"));
    assert.equal(finishTrail(g,id,r.proof),null);
    assert.equal(patrolEnd(g,id,r.proof),null);
    assert.equal(finishSearch(g,id,r.proof),null);
    assert.equal(endWatch(g,id-1,r.proof),null);
    assert.equal(endWatch(g,id,{...r.proof,bits:r.a.bits^2}),null);
    const fee=watchFee(r.def,3,0);
    const reward=endWatch(g,id,r.proof);
    assert.equal(reward.stars,3);
    assert.equal(endWatch(g,id,r.proof),null);
    expected+=fee.coins;supplies+=fee.supplies;marks+=fee.marks;
    assert.equal(g.coins,60+expected);
    const s=g.trailCareer;
    assert.equal(s.watch.extra,Math.max(0,n-watchCount+1));
    assert.equal(nights(s),Math.min(watchCount,n+1));
    assert.equal(s.sightings,n+1);assert.equal(s.rescues,n+1);
    assert.equal(s.hut.supplies,supplies);assert.equal(s.marks,marks);
    assert.equal(g.stats.earned,expected);assert.equal(s.earned,expected);
    assert.equal(s.round,0);assert.ok(s.stars.every(i=>i===2));
    assert.equal(g.fieldbook37.pages[reward.kind],"seen");
    assert.deepEqual(trailSave(s),s);
  }
});

test("Bad input, an old proof, a partial replay or an interrupted walk cannot pay a night twice",()=>{
  const g=game(8);
  assert.ok(assignWatch(g,firstWatch));
  const saved=g.trailCareer;
  let r=restore(g,false);
  assert.ok(!watchInput(r,"beam3"));
  assert.ok(!walkTo(r,NaN,1));
  assert.ok(watchInput(r,"follow"));
  assert.equal(r.a.misses,1);
  assert.ok(watchInput(r,"help"));
  assert.equal(r.a.hints,1);
  assert.ok(watchInput(r,"follow"));
  assert.equal(r.phase,"advance");
  r=restore(g,true);
  assert.equal(r.phase,"lanterns");
  for(const key of ["lamp0","lamp1","lamp7","lamp-2","lamp4xyz","lamp9","lamp7.1",null]) assert.equal(watchInput(r,key),false);
  solve(r);
  const first=r.a.bits;
  assert.ok(watchInput(r,"undo"));
  assert.equal(r.a.bits,r.def.initial);
  assert.equal(endWatch(g,r.a.id,{complete:true,bits:first,id:r.a.id,task:"watch"}),null);
  solve(r);watchInput(r,"cross");tickField(r,.1);
  r=restore(g,false);
  assert.equal(r.phase,"lanterns");
  assert.ok(r.chain.open);
  assert.ok(watchInput(r,"cross"));
  waitFor(r,"safe",.033);
  watchInput(r,"keep");
  const pay=endWatch(g,r.a.id,r.proof);
  assert.equal(pay.stars,1);assert.equal(pay.milestone,1);
  assert.ok(assignWatch(g,firstWatch));
  const next=restore(g,false);
  follow(next,.18);solve(next);
  assert.equal(endWatch(g,next.a.id,r.proof),null);
  watchInput(next,"cross");waitFor(next,"safe",.18);watchInput(next,"keep");
  const again=endWatch(g,next.a.id,next.proof);
  assert.equal(again.stars,3);assert.ok(again.coins<pay.coins);
  assert.equal(again.milestone,0);
  const s=g.trailCareer;
  assert.equal(s.watch.stars[0],3);
  assert.ok(assignWatch(g,firstWatch));
  assert.ok(!shelveTrail(g,s.outing.id-1));assert.ok(shelveTrail(g,s.outing.id));
  assert.equal(nights(s),1);
  assert.equal(restoreTrail({...saved,trips:80}).outing,null);
  const bad=restoreTrail({...saved,outing:{...saved.outing,found:Infinity,bits:1e10,hints:"y",misses:-19}});
  assert.equal(bad.outing.bits,readMission(bad).initial);
  assert.equal(bad.outing.hints+bad.outing.found+bad.outing.misses,0);
});

test("Rescues help with clues, patrol supplies and quiet steps at the three milestones",()=>{
  const noise=[],pay=[],hints=[];
  for(const n of [0,2,3,5,6,8,9,12]) {
    const g=game();
    const s=g.trailCareer;
    s.watch.stars.fill(1,0,n);
    assert.ok(startTrail(g,0));
    s.outing.signs=1;
    const r=restore(g,false),c=g.trailCareer;
    assert.equal(r.phase,"approach");
    r.hero.z=1.34;
    tickField(r,.074,{x:0,y:1});
    assert.ok(r.noise>0);
    noise[n]=r.noise;
    pay[n]=supplyAmount(c.hut,r.def,3,c);
    hints[n]=aids(c);
    assert.equal(hints[n],1+Number(n>=3));
    assert.equal(pay[n],pay[0]+Number(n>=6));
    assert.ok(Math.abs(noise[n]/noise[0]-(n>=9?.88:1))<1e-10);
  }
  const g=game();
  const s=g.trailCareer;
  s.watch.stars.fill(3);
  s.search.badges.fill(3);
  s.gear.raven=2;
  assert.ok(startTrail(g,19));
  assert.equal(aids(s),5);
  for(let i=0;i<5;i++) {
    const r=restore(g,false);
    assert.equal(r.a.assist,i);
    assert.ok(help(r,g.trailCareer));
  }
  const last=restore(g,false);
  assert.equal(last.a.assist,5);
  assert.ok(!help(last,g.trailCareer));
});
