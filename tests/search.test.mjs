import assert from "node:assert/strict";
import test from "node:test";
import {restoreTrail,readMission,trailSave,startTrail,shelveTrail,finishTrail} from "../src/js/trail-state.js";
import {beginSearch,finishSearch,searchFee} from "../src/js/hunt/search.js";
import {scentLine,dispatchDog} from "../src/js/hunt/nose.js";
import {graduated,dogGuides,training,firstSearch,repeatSearch} from "../src/js/hunt/search-state.js";
import {tickField,startRun,help,aids,markPoint,walkTo} from "../src/js/hunt/field.js";
import {assignPatrol,patrolEnd} from "../src/js/hunt/refuge.js";

const game=(n=20)=>({heroKind:"goblin",time:99,isBuilt:k=>k==="workbench",coins:211,peaceful:false,
  stats:{earned:0},trailCareer:restoreTrail({stars:Array(n).fill(1),trips:n})});
const resume=(g,calm)=>startRun(g.trailCareer=restoreTrail(JSON.parse(JSON.stringify(trailSave(g.trailCareer)))),g.peaceful,calm);
const tick=(r,target,dt)=>{
  for(let i=0;i<10/dt && r.phase!==target;i++) {
    tickField(r,dt);
    for(const p of [r.hero,r.dog]) assert.ok(Number.isFinite(p.x+p.z+p.speed+p.rot));
  }
  assert.equal(r.phase,target,"Time out in "+r.phase+" for "+r.def.key);
};
function go(g,key,dt=1/30,calm=false,err=false) {
  const before=g.coins,old=g.trailCareer.search.badges[key-firstSearch]||0;
  assert.ok(beginSearch(g,key));
  assert.ok(!startTrail(g,0) && !assignPatrol(g,0) && !beginSearch(g,key));
  let r=resume(g,calm);
  const d=r.def,id=r.a.id;
  assert.ok(!finishSearch(g,id,{id,task:"search",complete:true}));
  for(let i=0;i<d.steps;i++){
    assert.equal(r.a.found,i);
    assert.equal(r.phase,"nose");
    const path=scentLine(readMission(g.trailCareer));
    assert.deepEqual(path,r.posts);
    assert.ok(!dispatchDog(r,"accept") && !dispatchDog(r,"recall"));
    assert.ok(dispatchDog(r,"sniff"));
    assert.ok(!dispatchDog(r,"sniff"));
    tick(r,"mark",dt);
    const x=r.fork.right;
    const facing=Math.atan2(x*2.18,-2.03)-r.dog.rot;
    assert.ok(Math.abs(Math.sin(facing))<.01 && Math.cos(facing)>.99);
    if(err && i===0) {
      assert.ok(dispatchDog(r,"restart"));
      tick(r,"mark",dt);
      assert.ok(dispatchDog(r,x?-x:-1));
      assert.ok(!dispatchDog(r,x));
      tick(r,"mark",dt);
      assert.equal(r.a.misses,1);
      assert.ok(dispatchDog(r,"help"));
      assert.ok(!dispatchDog(r,"help"));
      assert.equal(r.a.help,1);
    }
    if(i%2) assert.ok(walkTo(r,x*2.18,r.fork.z));
    else assert.ok(dispatchDog(r,x));
    assert.ok(!dispatchDog(r,x));
    tick(r,i===d.steps-1?"fetch":"nose",dt);
    r=resume(g,calm);
    assert.equal(r.a.found,i+1);
    assert.equal(r.a.id,id);
  }
  assert.ok(r.dog.carry && r.a.carrying);
  assert.equal(r.phase,"fetch");
  assert.ok(!dispatchDog(r,"accept"));
  assert.ok(dispatchDog(r,"recall"));
  tick(r,"give",dt);
  r=resume(g,calm);
  assert.equal(r.phase,"give");
  assert.ok(Math.hypot(r.dog.x-r.hero.x,r.dog.z-r.hero.z)<1.1);
  assert.ok(dispatchDog(r,"accept"));
  assert.ok(!dispatchDog(r,"accept"));
  assert.equal(finishTrail(g,id,r.proof),null);
  assert.equal(patrolEnd(g,id,r.proof),null);
  assert.equal(finishSearch(g,id+1,r.proof),null);
  assert.equal(finishSearch(g,id,{...r.proof,task:"hunt"}),null);
  assert.equal(g.coins,before);
  const m=g.trailCareer.marks,box=g.trailCareer.hut.supplies;
  const result=finishSearch(g,id,r.proof);
  assert.equal(result.stars,err?1:3);
  const fee=searchFee(d,result.stars,old);
  assert.equal(g.coins,before+fee.coins);
  assert.equal(g.stats.earned,g.coins-211);
  assert.equal(g.trailCareer.marks,m+fee.marks);
  assert.equal(g.trailCareer.hut.supplies,box+fee.supplies);
  assert.equal(resume(g,calm),null);
  assert.equal(finishSearch(g,id,r.proof),null);
  assert.equal(g.coins,before+fee.coins);
  return result;
}

test("Twelve scent jobs, wind, item collection, false choices and repeated receipts survive save/load and variable frame rates",()=>{
  for(const [dt,calm] of [[1/60,true],[1/27,false],[.21,false]]) {
    const g=game();g.peaceful=calm;
    for(let i=0;i<12;i++) {
      const key=firstSearch+i;
      assert.equal(graduated(g.trailCareer),i);
      assert.equal(beginSearch(g,key+1),false);
      const got=go(g,key,dt,calm,i===5);
      assert.equal(got.bond,[0,6,11].includes(i)?training(g.trailCareer):0);
    }
    assert.equal(graduated(g.trailCareer),12);
    assert.equal(g.trailCareer.search.badges[5],1);
    const again=go(g,firstSearch+5,dt,calm);
    assert.equal(g.trailCareer.search.badges[5],3);
    assert.equal(again.bond,0);
    assert.equal(training(g.trailCareer),3);
    assert.ok(dogGuides(g.trailCareer));
    assert.equal(aids(g.trailCareer),2);
    const seen=new Set();
    for(let i=0;i<32;i++) {
      const got=go(g,repeatSearch,dt,calm);
      assert.equal(got.round,i);
      assert.equal(g.trailCareer.search.extras,i+1);
      seen.add(got.item);
    }
    assert.equal(seen.size,12);
  }
});

test("The Laika belongs to the Goblin. The trail and each new region still gate the search log",()=>{
  for(const n of [0,1,2,3,4,5,8,9,12,13,20]) {
    const g=game(n);
    g.heroKind="forester";
    assert.ok(!beginSearch(g,firstSearch));
    g.heroKind="goblin";
    for(const key of [26,28,39,40,"27",NaN,27.1,{},-1]) assert.ok(!beginSearch(g,key));
    if(n<4) {assert.ok(!beginSearch(g,firstSearch));continue;}
    const allowed=n>=13?12:n>=9?9:n>=5?6:3;
    for(let i=0;i<allowed;i++) go(g,firstSearch+i,.133);
    if(allowed!==12) assert.ok(!beginSearch(g,firstSearch+allowed));
    assert.ok(beginSearch(g,firstSearch));
    const id=g.trailCareer.outing.id;
    assert.ok(!shelveTrail(g,id-1)&&shelveTrail(g,id));
    assert.ok(!shelveTrail(g,id));
  }
});

test("An earned companion follows real tracks, waits at a hide, and can stay behind on request",()=>{
  const g=game(4);
  go(g,27);
  assert.ok(startTrail(g,1,true));
  const r=resume(g,false);
  assert.ok(r.dog?.show);
  const post=markPoint(r);
  assert.ok(help(r,g.trailCareer));
  for(let i=0;i<140;i++) tickField(r,1/30);
  assert.ok(Math.sign(r.dog.x)===post.side);
  assert.ok(r.dog.z>post.z && r.dog.z-post.z<1.4);
  r.hero.z=.5;r.phase="approach";
  tickField(r,1/30);
  assert.ok(r.dog.show);
  r.phase="sight";tickField(r,1/30);
  assert.ok(!r.dog.show);
  assert.ok(shelveTrail(g,r.a.id));
  g.trailCareer.search.rest=true;
  assert.ok(startTrail(g,0));
  assert.ok(!resume(g,false).dog);
  assert.equal(dogGuides(g.trailCareer),false);
});

test("Missing or corrupt search progress never awards or advances inaccessible jobs",()=>{
  const g=game(4);
  const s=restoreTrail({...g.trailCareer,search:{badges:[3,2,1,3,2],rest:true,extras:1e9},
    outing:{key:30,id:4,found:8,carrying:true,delivered:true}});
  assert.equal(s.outing,null);
  assert.equal(graduated(s),3);
  assert.equal(s.search.extras,0);
  for(const v of [null,{},[],3.1,-1,"1"]) {
    const state=restoreTrail({...s,search:{badges:[v,3]}});
    assert.equal(graduated(state),0);
    assert.equal(state.search.rest,false);
    assert.equal(state.search.badges[1],0);
  }
});
