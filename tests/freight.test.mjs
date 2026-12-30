import test from "node:test";
import assert from "node:assert/strict";
import {
  quoteFreight,reserveFreight,railPay,railCapacity,readWaybill,railBed,
  emptyRun,railMotion,followFreight,tipper
} from "../src/js/freight.js";

const yard=(wagon=0,phase="home",time=0)=>({
  wagon,level:Math.min(3,wagon+1),runs:0,
  train:{phase,time,total:1,coal:0,metal:0}
});
const mine=(wagon=0,coal=20,metal=10)=>({haul:{store:{coal,metal,iron:42}},yard:yard(wagon)});

test("Every freight quote reserves exactly the displayed coal and concentrate",()=>{
  for(let wagon=0;wagon<4;wagon++) {
    const limit=12+wagon*6;
    for(let coal=0;coal<=limit+2;coal+=2) for(let metal=0;metal<=limit+2;metal+=2) {
      for(const kind of ["mixed","metal","coal"]) {
        const m=mine(wagon,coal,metal),s=m.haul.store;
        const bill=quoteFreight(m,kind);
        const placed=Math.min(limit,(kind==="metal"?0:coal)+(kind==="coal"?0:metal));
        if(!placed) {
          assert.equal(bill,null);
          assert.equal(reserveFreight(m,kind),false);
          continue;
        }
        assert.equal(railCapacity(m),limit);
        assert.equal(bill.coal+bill.metal,placed);
        assert.equal(bill.value,4*bill.coal+19*bill.metal);
        if(kind==="coal") assert.equal(bill.metal,0);
        if(kind==="metal") assert.equal(bill.coal,0);
        const deal=reserveFreight(m,kind,bill.key);
        assert.ok(deal.ok);
        assert.equal(deal.value,bill.value);
        assert.equal(m.yard.train.phase,"load");
        assert.equal(s.coal+bill.coal,coal);
        assert.equal(s.metal+bill.metal,metal);
        assert.equal(s.iron,42);
        assert.equal(reserveFreight(m,kind,bill.key),false);
        const run=railMotion(m.yard);
        assert.equal(run.sacks.reduce((n,k)=>n+k.coal,0),bill.coal);
        assert.equal(run.sacks.reduce((n,k)=>n+k.metal,0),bill.metal);
        assert.ok(run.loaded<=run.count);
      }
    }
  }
});

test("Expired quantities and unknown cargo cannot debit the depot",()=>{
  const m=mine(3,7,16),old=quoteFreight(m);
  assert.equal(old.value,332);
  m.haul.store.coal+=1;
  const live=structuredClone(m);
  assert.equal(reserveFreight(m,"mixed",old.key),false);
  assert.equal(reserveFreight(m,"coal","metal/0/16"),false);
  assert.equal(reserveFreight(m,"__proto__",""),false);
  assert.equal(reserveFreight(m,"fast"),false);
  assert.deepEqual(m,live);
  assert.equal(readWaybill({coal:7,metal:16},3,0),null);
  assert.equal(readWaybill({coal:7,metal:16},0,1),null);
  assert.equal(readWaybill({coal:7,metal:25},3,2),null);
  assert.equal(readWaybill({coal:-1,metal:2},2,3),null);
  const receipt=readWaybill({coal:7,metal:16,value:1e8},3,2);
  assert.deepEqual(receipt,{coal:7,metal:16});
  assert.equal(railPay(receipt.coal,receipt.metal),332);
});

test("Wheels align with each trolley stop and tip only above the receiving grid",()=>{
  const run=emptyRun();
  for(const wagon of [0,1,2,3]) for(const units of [1,5,7,12,15,23,30]) {
    const m=mine(wagon,units,0);
    assert.ok(reserveFreight(m));
    const y=m.yard,t=y.train;
    t.total=1;
    const {loaded}=railMotion(y,run);
    for(let i=0;i<loaded;i++) {
      t.time=(i+.73)/loaded;
      railMotion(y,run);
      assert.equal(run.slot,i);
      assert.ok(Math.abs(run.x-railBed.first-i*railBed.pitch+48.5)<.01);
    }
    t.time=1;const end=railMotion(y,run).x;
    t.phase="out";t.time=0;
    assert.equal(railMotion(y,run).x,end);
    const empty=[0,0,0],spill=[0,0,0];
    let last=end;
    for(let i=0;i<=480;i++) {
      t.time=i/480;
      assert.equal(railMotion(y,run),run);
      assert.ok(last<=run.x+1e-7 && run.x<=railBed.end+1e-7);
      last=run.x;
      for(let j=0;j<loaded;j++) {
        const {radians,door,fill,drop}=tipper(run,j);
        assert.ok(Math.min(fill,drop,door)>=-1e-8 && fill<=1 && drop<=1 && radians<=1e-7);
        if(radians || drop) assert.ok(Math.abs(run.x-railBed.end)<1e-7);
        if(drop>.5) spill[j]++;
        if(fill===0) empty[j]++;
        if(i===480) assert.ok(fill===0 && drop===0 && radians===0 && door===0);
      }
    }
    assert.ok(empty.slice(0,loaded).every(n=>n>3));
    assert.ok(spill.slice(0,loaded).every(n=>n>5));
    t.coal=t.metal=0;t.phase="return";t.time=0;
    assert.equal(railMotion(y,run).x,last);
    t.time=1;
    assert.equal(railMotion(y,run).x,railBed.x);
  }
});

test("Portrait and landscape views keep a smooth sight line over the sale and return",()=>{
  const frame={},target={},run=emptyRun();
  for(const aspect of [.39,.46,.62,.8,1,1.32,1.75,2.17]) for(const calm of [true,false]) {
    const y=yard(3,"out");
    y.train.coal=30;
    let eye;
    for(const phase of ["out","return"]) {
      y.train.phase=phase;
      if(phase==="return") y.train.coal=0;
      for(let i=0;i<=600;i++) {
        y.train.time=i/600;
        railMotion(y,run);
        followFreight(frame,target,run,aspect,calm);
        const d=aspect<=1?frame.distP:frame.distL;
        const r=frame.pitch*Math.PI/180,k=Math.cos(r)*d;
        const now=[target.x+k*Math.sin(frame.yaw),frame.lookY+Math.sin(r)*d,target.z+k*Math.cos(frame.yaw)];
        if(eye) assert.ok(Math.hypot(...now.map((v,j)=>v-eye[j]))<.46);
        assert.ok(now.every(Number.isFinite) && now[1]>2.13);
        if(calm) assert.equal(frame.pitch,29);
        eye=now;
      }
    }
  }
});
