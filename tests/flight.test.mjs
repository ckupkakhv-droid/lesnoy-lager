import test from "node:test";
import assert from "node:assert/strict";
import {restoreTrail,readMission,trailSave,shelveTrail,gamePickup,finishTrail,startTrail,
  fieldMission,trailFee,buyFieldKit,tracks} from "../src/js/trail-state.js";
import {startRun,tickField,choose,takeCover,aimHit,aimMeter,aimReset,frameCell,walkTo} from "../src/js/hunt/field.js";
import {flightGate,firstFlight,flights,flightMission,freeFlight} from "../src/js/hunt/flight-state.js";
import {airborne,launchFlight,landFlight,flightPlan,flightFee,commandBird} from "../src/js/hunt/flight.js";

const game=(n=20,raven=1)=>({heroKind:"goblin",peaceful:false,time:123,coins:6,isBuilt:x=>x==="workbench",stats:{earned:0},
  fieldbook37:{pages:{}},trailCareer:restoreTrail({stars:Array(n).fill(3),trips:n,marks:10,gear:{raven}})});
const resume=(g,calm=false)=>startRun(g.trailCareer=restoreTrail(JSON.parse(JSON.stringify(trailSave(g.trailCareer)))),g.peaceful,calm);
function reach(r,ready,step=.033) {
  for(let time=0;time<13 && !ready();time+=step) {
    tickField(r,step);
    if(r.bird) assert.ok(Number.isFinite(r.bird.x+r.bird.y+r.bird.z+r.bird.rot+r.bird.cycle));
  }
  assert.ok(ready(),r.phase);
}
function scan(r) {
  const j=r.a.signs,side=r.clue.right;
  assert.ok(commandBird(r,"trace"+side));
  reach(r,()=>r.a.signs===j+1 && r.phase!=="swoop");
  assert.equal(r.phase,r.a.signs===r.def.count?"quarry":"soar");
  assert.equal(r.a.revealed,false);
}
function finish(r) {
  assert.ok(takeCover(r));
  assert.equal(r.phase,"sight");
  if(!r.calm) assert.ok(aimReset(r));
  reach(r,()=>r.phaseTime>.27&&Math.abs(aimMeter(r)-.5)<.041);
  assert.ok(aimHit(r,frameCell(r)));
  assert.equal(r.phase,"finish");
  return r.proof;
}

test("Scouting is a Goblin workbench activity gated on the first three trail trips and the raven",()=>{
  const g=game(3,0);
  const s=g.trailCareer;
  assert.equal(launchFlight(g,80),false);
  assert.ok(buyFieldKit(g,"raven",0));
  assert.equal(s.marks,5);
  assert.equal(buyFieldKit(g,"raven",0),false);
  assert.equal(launchFlight({...g,heroKind:"forester"},80),false);
  assert.equal(launchFlight({...g,isBuilt:()=>false},80),false);
  assert.equal(launchFlight(game(2),80),false);
  assert.equal(startTrail(g,80),false);
  for(const key of [79,"80",81,80.1,freeFlight,93,Infinity,NaN,null]) assert.equal(launchFlight(g,key),false);
  assert.ok(launchFlight(g,firstFlight));
  assert.equal(launchFlight(g,80),false);
  assert.equal(startTrail(g,1),false);
  assert.equal(shelveTrail(g,s.trips-1),false);
  assert.ok(shelveTrail(g,s.trips));
  assert.ok(startTrail(g,1));
  assert.equal(launchFlight(g,80),false);
  assert.equal(landFlight(g,s.trips,{id:s.trips,complete:true,task:"hunt"}),null);
  assert.equal(s.outing.key,1);
});

test("Each clearing offers one correct trail and a distinct optional feather, even on repeat routes",()=>{
  const s=game().trailCareer;
  const species=new Set(),rules=new Set();
  s.flight.stars.fill(3);
  for(let n=0;n<=12;n++) {
    const lanes=new Set();
    for(let k=0;k<100;k++) {
      s.flight.round=k;
      const d=flightMission(s,firstFlight+n,20);
      const plan=flightPlan(d,k*71341301);
      lanes.add(plan.map(q=>q.right).join(""));
      assert.ok(new Set(plan.map(q=>q.right)).size>1);
      assert.equal(plan.filter(q=>q.plume).length,1);
      assert.equal(plan.length,d.count);
      species.add(d.kind);
      for(const c of plan) {
        rules.add(c.rule);
        assert.equal(c.signs.length,3);
        assert.equal(c.signs.filter(p=>p.correct).length,1);
        assert.equal(c.signs[c.right].kind,d.kind);
        if(c.rule==="kind") assert.equal(new Set(c.signs.map(p=>p.kind)).size,3);
        for(const p of c.signs) {
          assert.equal(p.correct,p.kind===d.kind&&!p.old&&!p.back);
          if(c.plume) assert.ok(Math.hypot(c.plume.x-p.x,c.plume.z-p.z)>2.2);
          assert.ok(Math.abs(p.x)<3.13 && Math.abs(p.z-c.z)<.63);
        }
      }
    }
    assert.ok(lanes.size>=6);
  }
  assert.deepEqual(species,new Set(tracks));
  assert.deepEqual(rules,new Set(["kind","age","back","mixed"]));
});

test("Manual flight, ground taps, hints and a feather survive leaving the app at each checkpoint",()=>{
  const g=game();
  assert.ok(launchFlight(g,80));
  let r=resume(g);
  assert.equal(commandBird(r,"hunt"),false);
  assert.equal(commandBird(r,"plume"),false);
  assert.equal(walkTo(r,NaN,1),false);
  assert.ok(walkTo(r,8,33));
  reach(r,()=>!r.bird.goal);
  assert.equal(r.bird.x,4.45);
  const wrong=r.clue.signs[(r.clue.right+2)%3];
  assert.ok(walkTo(r,wrong.x,wrong.z));
  reach(r,()=>r.a.mistakes===1);
  assert.ok(commandBird(r,"help"));
  assert.equal(commandBird(r,"help"),false);
  r=resume(g);
  assert.equal(r.a.revealed,true);
  assert.equal(r.a.tips,1);assert.equal(r.a.mistakes,1);
  assert.ok(airborne(r));
  const dest=r.clue.signs[r.clue.right];
  for(let n=0;n<99&&r.phase==="soar";n++) {
    tickField(r,.032,{x:dest.x-r.bird.x,y:r.bird.z-dest.z});
  }
  assert.equal(r.phase,"swoop");
  // Reload while crossing the clearing. The previous print counts exactly once.
  r=resume(g);
  assert.equal(r.a.signs,1);
  assert.ok(commandBird(r,"plume"));
  reach(r,()=>r.a.plume);
  r=resume(g);
  assert.equal(commandBird(r,"plume"),false);
  scan(r);
  r=resume(g);
  assert.equal(r.phase,"quarry");
  assert.ok(commandBird(r,"hunt"));
  const z=r.hero.z;
  assert.equal(r.def.task,"hunt");
  g.peaceful=true;
  r=resume(g,true);
  assert.equal(r.def.task,"look");assert.equal(r.hero.z,z);
  assert.equal(airborne(r),false);
  assert.equal(commandBird(r,"hunt"),false);
  assert.ok(choose(r,r.wind));
  reach(r,()=>r.phase==="hide");
  const outcome=landFlight(g,r.a.id,finish(r),()=>assert.fail("peaceful mode"));
  assert.equal(outcome.stars,2);
  assert.equal(outcome.mistakes,1);assert.equal(outcome.hints,1);
  assert.equal(g.trailCareer.sightings,1);
  assert.equal(g.fieldbook37.pages.hare,"seen");
});

test("Twelve scouting flights and rotating trips pay once, persist and improve regular hunting",()=>{
  const g=game(20,3),base=game().trailCareer;
  function route(key,n,repeat) {
    assert.ok(launchFlight(g,key));
    const calm=n%2===0;
    let r=resume(g,calm);
    const d=r.def,id=r.a.id;
    assert.equal(d.extra,repeat);
    assert.equal(landFlight(g,id,{id,task:"look",complete:true}),null);
    while(r.phase==="soar") {
      if(r.clue.plume) {
        assert.ok(commandBird(r,"plume"));
        reach(r,()=>r.a.plume);
      }
      scan(r);
      r=resume(g,calm);
    }
    const hunt=n%3===1;
    const task=hunt?"hunt":"look";
    assert.equal(r.phase,"quarry");
    assert.ok(commandBird(r,task));
    assert.equal(readMission(g.trailCareer).task,task);
    assert.ok(choose(r,r.wind));
    reach(r,()=>r.phase==="hide");
    r=resume(g,calm);
    assert.equal(r.phase,"hide");
    assert.equal(r.a.side,r.wind);
    const proof=finish(r);
    assert.equal(landFlight(g,id-1,proof),null);
    assert.equal(landFlight(g,id,{...proof,task:hunt?"look":"hunt"}),null);
    assert.equal(finishTrail(g,id,proof),null);
    let collected=0;
    const bag=type=>{collected++;return {type};};
    const s=g.trailCareer,coins=g.coins,marks=s.marks;
    const prize=landFlight(g,id,proof,bag);
    assert.equal(landFlight(g,id,proof,bag),null);
    assert.equal(collected,Number(hunt));
    if(hunt) assert.equal(prize.loot.type,d.kind);
    assert.equal(prize.stars,3);
    assert.equal(s.marks-marks,flightFee(d,3,0).marks);
    assert.equal(g.coins-coins,flightFee(d,3,0).coins);
    assert.equal(g.coins,6+g.stats.earned);
    assert.equal(s.earned,g.stats.earned);
    assert.equal(prize.milestone,repeat?0:n+1);
    assert.deepEqual(s.stars,base.stars);
    assert.equal(s.outing,null);
    return prize.kind;
  }
  for(let n=0;n<12;n++) {
    route(firstFlight+n,n,false);
    const s=g.trailCareer;
    assert.equal(flights(s),n+1);
    assert.equal(s.flight.round,0);
    assert.equal(gamePickup(g,2),n<2?2.85:n<8?3.1:3.35);
    assert.equal(gamePickup({...g,heroKind:"forester"},2),2);
    for(let i=0;i<4;i++) {
      const d=fieldMission(s,i);
      assert.equal(trailFee(d,s,3).marks-trailFee(d,base,3).marks,Number(!i&&n>=5||i===1&&n>=11));
    }
  }
  const classes=new Set();
  for(let i=0;i<12;i++) {
    classes.add(route(freeFlight,12+i,true));
    assert.equal(g.trailCareer.flight.round,i+1);
  }
  assert.deepEqual(classes,new Set(tracks));
  assert.equal(g.trailCareer.sightings,16);
  assert.equal(g.trailCareer.records.reduce((a,b)=>a+b,0),24);
  assert.deepEqual(g.trailCareer.flight.stars,Array(12).fill(3));
});

test("Old saves cannot open later biomes or grant bonuses for missing flights",()=>{
  for(let n=0;n<12;n++) {
    const g=game(flightGate(n)-1),s=g.trailCareer;
    s.flight.stars.fill(3);s.flight.round=999;
    const read=restoreTrail(s);
    assert.equal(flights(read),3*Math.floor(n/3));
    assert.equal(read.flight.round,0);
    assert.equal(flightMission(read,firstFlight+n,flightGate(n)-1),null);
  }
  const g=game(20,0);
  const s=g.trailCareer;
  s.flight.stars.fill(3);
  s.outing={key:80,id:s.trips,signs:2,atHide:true,mode:"hunt"};
  assert.equal(resume(g),null);
  assert.equal(gamePickup(g,2),2);
  s.gear.raven=1;
  s.flight.stars[1]=0;
  s.outing={key:81,id:s.trips,signs:-1,plume:true,atHide:true,mode:"hunt",tips:0,revealed:true};
  const read=restoreTrail(s);
  assert.equal(flights(read),1);
  for(const k of ["plume","mode","atHide","signs","revealed"]) assert.ok(!read.outing[k]);
  assert.equal(readMission(read).task,"look");
});
