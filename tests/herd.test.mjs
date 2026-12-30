import test from "node:test";
import assert from "node:assert/strict";
import {restoreTrail,readMission,trailSave,shelveTrail,finishTrail,trailFee} from "../src/js/trail-state.js";
import {startRun,tickField,walkTo} from "../src/js/hunt/field.js";
import {assignDrive,driveFee,journey,guidance,driveInput,endDrive,moveTo,placeX,placeZ} from "../src/js/hunt/herd.js";
import {firstDrive,driveMission,drives,driveGate,extraDrive,landing,readDrive} from "../src/js/hunt/herd-state.js";
import {fetchRadius} from "../src/js/hunt/search-state.js";
import {assignWatch,endWatch} from "../src/js/hunt/watch.js";
import {beginSearch,finishSearch} from "../src/js/hunt/search.js";
import {assignPatrol,patrolEnd} from "../src/js/hunt/refuge.js";

const game=(n=20)=>({heroKind:"goblin",peaceful:true,time:123,coins:6,isBuilt:x=>x==="workbench",stats:{earned:0},
  fieldbook37:{pages:{}},trailCareer:restoreTrail({stars:Array(n).fill(3),trips:n})});
const reload=(g,calm=false)=>startRun(g.trailCareer=restoreTrail(JSON.parse(JSON.stringify(trailSave(g.trailCareer)))),g.peaceful,calm);
function settle(r,dt=.03) {
  for(let t=0;t<5 && ["passage","arrival"].includes(r.phase);t+=dt) {
    tickField(r,dt);
    for(const q of [r.hero,r.dog,r.target,...r.young]) {
      assert.ok(Number.isFinite(q.x+q.z+q.rot+q.speed));
      assert.ok(q.speed<15,"no jumps during stride "+q.speed);
      assert.ok(Math.abs(q.x)<3.94 && q.z<29 && q.z>=-8.33);
    }
  }
  assert.ok(["herding","meadow"].includes(r.phase));
}
function follow(r,dt=.03) {
  for(let i=0;i<20&&r.phase==="herding";i++) {
    const act=guidance(r);
    assert.notEqual(act,"back");
    if(act==="gather") assert.ok(driveInput(r,act));
    else {
      const k=moveTo(r,Number(act[5]));
      assert.ok(walkTo(r,placeX(k),placeZ(r.def,r.a.moves.length+1)));
      if(!r.calm) {
        assert.equal(r.phase,"passage");
        assert.ok(!driveInput(r,act));
        assert.ok(!driveInput(r,"back"));
        settle(r,dt);
      }
    }
  }
  assert.equal(r.phase,"meadow");
  assert.ok(r.path.flower);
  assert.ok(driveInput(r,"keep"));
  assert.ok(!driveInput(r,"keep"));
}
test("Drive cards follow the Goblin’s own trail and respect open trips and old saves",()=>{
  for(let count=0;count<=20;count++) {
    const g=game(count);
    assert.equal(drives(g.trailCareer),0);
    g.trailCareer=restoreTrail({...g.trailCareer,herd:{stars:Array(12).fill(3),extra:17}});
    const s=g.trailCareer;
    assert.equal(s.herd.stars.length,12);
    assert.equal(s.herd.extra,count>=18?17:0);
    for(let i=0;i<=12;i++) assert.equal(Boolean(driveMission(s,firstDrive+i,count)),count>=driveGate(i));
  }
  const g=game();
  g.heroKind="forester";assert.ok(!assignDrive(g,60));
  g.heroKind="goblin";g.isBuilt=()=>false;assert.ok(!assignDrive(g,60));
  g.isBuilt=()=>true;
  for(const k of [59,61,60.1,undefined,"60",NaN,73,extraDrive]) assert.ok(!assignDrive(g,k));
  assert.ok(assignDrive(g,60));
  assert.ok(!assignWatch(g,40) && !beginSearch(g,27) && !assignPatrol(g,0));
  const a=g.trailCareer.outing;
  assert.equal(readMission(g.trailCareer).task,"drive");
  for(const fn of [finishSearch,endWatch,patrolEnd,finishTrail]) assert.equal(fn(g,a.id,{complete:true,id:a.id,task:"drive"}),null);
  assert.ok(shelveTrail(g,a.id));
  assert.equal(reload(g),null);
  assert.ok(assignWatch(g,40));assert.ok(!assignDrive(g,60));
});
test("All family walks and 96 rotating routes admit a three-star crossing. Payout survives exactly once",()=>{
  const g=game();
  const s=g.trailCareer;
  s.search.badges.fill(2);
  const seen=new Set();
  for(let j=0;j<108;j++) {
    const k=firstDrive+Math.min(j,12);
    assert.ok(assignDrive(g,k));
    const r=startRun(s,true,j>=15),d=r.def,id=r.a.id;
    if(d.extra) seen.add(JSON.stringify([d.kind,d.biome,d.path]));
    assert.ok(!endDrive(g,id,r.proof));
    follow(r,[.009,.027,.061,.24][j%4]);
    const fee=driveFee(d,3,0);
    const before=g.coins;
    assert.equal(endDrive(g,id,{...r.proof,route:""}),null);
    assert.equal(endDrive(g,id-1,r.proof),null);
    const result=endDrive(g,id,r.proof);
    assert.equal(result.stars,3);
    assert.equal(result.coins,fee.coins);assert.equal(result.marks,fee.marks);assert.equal(result.supplies,fee.supplies);
    assert.equal(endDrive(g,id,r.proof),null);assert.equal(g.coins,before+fee.coins);
    assert.equal(fetchRadius(s),7+Number(j>=2)+Number(j>=8));
    assert.equal(trailFee({key:2,level:0,task:"rescue"},s,3).marks,1+Number(j>=5));
    assert.equal(trailFee({key:1,level:0,task:"hunt"},s,3).marks,1);
    assert.equal(s.sightings,j+1);assert.equal(s.rescues,j+1);
    assert.equal(g.coins,g.stats.earned+6);
    assert.equal(g.fieldbook37.pages[d.kind],"seen");
  }
  assert.equal(s.herd.extra,96);assert.ok(seen.size>=32);
  assert.deepEqual(restoreTrail(trailSave(s)),s);
});
test("Checkpoints survive a reload at every whistle, midway through a run and before the photograph",()=>{
  const g=game();
  g.trailCareer.herd.stars.fill(2);
  for(let k=60;k<=72;k++) {
    assert.ok(assignDrive(g,k));
    let r=reload(g);
    for(let n=0;n<22 && r.phase==="herding";n++) {
      const a=guidance(r);
      assert.ok(driveInput(r,a));
      assert.deepEqual(reload(g).a,r.a);
      if(a!=="gather") {
        tickField(r,.13);
        assert.equal(r.phase,"passage");
      }
      r=reload(g);
    }
    assert.equal(r.phase,"meadow");
    assert.ok(driveInput(r,"back"));
    assert.equal(r.phase,"herding");
    follow(r);
    assert.ok(endDrive(g,r.a.id,r.proof));
    assert.equal(reload(g),null);
  }
});
test("Rock piles block shortcuts. Hints, flowers, resets and lost stars never overwrite a better trip",()=>{
  const g=game();assignDrive(g,60);
  let r=reload(g,true);
  const {def:d,a}=r;
  assert.ok(!driveInput(r,"back") && !driveInput(r,"gather"));
  assert.ok(!driveInput(r,"steer2")&&!driveInput(r,"steer1"));
  assert.ok(!walkTo(r,NaN,0) && !walkTo(r,0,-8.32));
  assert.equal(guidance(r),"steer0");
  for(const bad of [[2,1,1],[0,-1],[0,3],[0,null],[0,"1"],[-8],[0,1,6],[4]]) {
    assert.equal(journey(d,bad),null);
    assert.ok(readDrive({...a,moves:bad},d).moves.length<bad.length);
  }
  assert.equal(landing({cells:"...",wind:-1},2,0),-1);
  assert.ok(!readDrive({...a,moves:[0],gathered:true},d).gathered);
  follow(r);
  assert.equal(endDrive(g,a.id,r.proof).stars,3);
  assignDrive(g,60);r=reload(g,true);
  assert.ok(driveInput(r,"help"));assert.ok(!driveInput(r,"help"));assert.equal(r.a.hints,1);
  for(const i of [0,2,0]) assert.ok(driveInput(r,"steer"+i));
  assert.ok(!r.path.flower);
  driveInput(r,"keep");const good=r.a.moves[1];
  r.a.moves[1]=4;
  assert.equal(endDrive(g,r.a.id,{...r.proof,route:r.a.moves.join("")}),null);
  r.a.moves[1]=good;
  const result=endDrive(g,r.a.id,r.proof);
  assert.equal(result.stars,1);assert.equal(result.coins,7);assert.equal(g.trailCareer.herd.stars[0],3);
});

test("Sweeping flanks stay clear of the young and of obstacles at 30 Hz, including windy zigzags",()=>{
  const g=game(),s=g.trailCareer;
  s.herd.stars.fill(3);
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
  for(let i=0;i<12+48;i++) {
    s.herd.extra=Math.max(0,i-12);
    assert.ok(assignDrive(g,firstDrive+Math.min(12,i)));
    const r=startRun(s,true);
    const stones=[];
    r.def.path.forEach(({cells},k)=>{
      for(let lane=0;lane<3;lane++) if(cells[lane]==="#")
        stones.push({x:placeX(lane),z:placeZ(r.def,k+1)});
    });
    for(let n=0;r.phase!=="meadow"&&n<900;n++) {
      if(r.phase==="herding") driveInput(r,guidance(r));
      tickField(r,1/30);
      const [a,b]=r.young;
      assert.ok(distance(a,b)>.81);
      assert.ok(distance(r.dog,r.hero)>1.21);
      assert.ok(distance(a,r.dog)>1.23 && distance(b,r.dog)>1.23);
      assert.ok(distance(a,r.target)>1.13 && distance(b,r.target)>1.13);
      for(const point of [r.hero,r.dog,r.target,a,b]) for(const obstacle of stones)
        assert.ok(distance(point,obstacle)>1.21,"obstacle on route "+i);
    }
    assert.equal(r.phase,"meadow");
    assert.ok(shelveTrail(g,r.a.id));
  }
});
