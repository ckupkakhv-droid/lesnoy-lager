import assert from "node:assert/strict";
import {test} from "node:test";
import {
  completed,finishTrail,readMission,restoreTrail,shelveTrail,startTrail,trailSave
} from "../src/js/trail-state.js";
import {
  boxCount,coatSlot,folderSize,hutCapacity,openZones,readHut,siteCount,sitePrices,tracks
} from "../src/js/hunt/hut-state.js";
import {
  assignPatrol,barter,hasCabin,improve,inReach,patrolEnd,stow,withdraw
} from "../src/js/hunt/refuge.js";
import {startRun,walkTo,tickField} from "../src/js/hunt/field.js";
import {adjust,cameraHint,inspectSite} from "../src/js/hunt/patrol.js";

function game(n=20,peaceful=false) {
  return {isBuilt:k=>k==="workbench",heroKind:"goblin",world:{hero:{x:0,z:0}},
    drops:[],bag:[],cap:4,pending:[],events:[],coins:2,stats:{earned:3,dropsPicked:0},time:40,
    peaceful,fieldbook37:{pages:{}},trailCareer:restoreTrail({stars:Array(n).fill(2),trips:n})};
}
const reload=g=>g.trailCareer=restoreTrail(JSON.parse(JSON.stringify(trailSave(g.trailCareer))));
const wait=(r,dt=1/30)=>{for(let i=0;i<5/dt;i++) tickField(r,dt);};
const ops={mayStow:d=>!d.booked,mayCarry:k=>k!=="antler"};
function visit(r,i,dt) {
  assert.ok(inspectSite(r,i));wait(r,dt);
  assert.ok(r.a.mask & 1<<i);
}
function shoot(r,dt) {
  assert.ok(adjust(r,"lens"));wait(r,dt);
  for(let i=0;i<Math.abs(r.bearing);i++) assert.ok(adjust(r,r.bearing>0?"right":"left"));
  assert.ok(adjust(r,r.zoom<r.scale?"closer":"farther"));
  assert.ok(!adjust(r,"photo"));wait(r,dt);
  assert.equal(cameraHint(r),"ready");
  assert.ok(adjust(r,"photo"));
  assert.equal(r.phase,"finish");
  assert.ok(!adjust(r,"photo"));
}
test("Lodge and routes unlock in sequence only for a Goblin with a workbench",()=>{
  for(let n=0;n<=20;n++) {
    const g=game(n);
    const count=[4,5,9,13].filter(k=>k<=n).length;
    assert.equal(completed(g.trailCareer),n);
    assert.equal(hasCabin(g),count>0);
    assert.equal(openZones(n),count);
    assert.ok(!assignPatrol(g,count));
    for(const z of [-1,.6,null,"0",13]) assert.ok(!assignPatrol(g,z));
    assert.ok(!startTrail(g,23));
    for(let i=0;i<count;i++) {
      assert.ok(assignPatrol(g,i));
      assert.ok(!assignPatrol(g,i));
      const d=readMission(reload(g));
      assert.equal(d.patrol,true);assert.equal(d.biome,i);assert.equal(d.task,"camera");
      assert.ok(!startTrail(g,0));
      g.heroKind="forester";
      assert.ok(!hasCabin(g));assert.ok(!shelveTrail(g,g.trailCareer.trips));
      assert.ok(!improve(g,"bridge",0));
      g.heroKind="goblin";g.isBuilt=()=>false;
      assert.ok(!hasCabin(g));assert.ok(!assignPatrol(g,0));g.isBuilt=()=>true;
      assert.ok(shelveTrail(g,g.trailCareer.trips));
      assert.deepEqual(reload(g).hut.runs,[0,0,0,0]);
    }
  }
});
test("Pantry only accepts nearby, unreserved game and conserves stock across reload, withdrawal and exchange",()=>{
  const g=game();
  const drop=(item,x=0,z=.7,extra={})=>({item,x,z,life:2,from:"hunt",...extra});
  const locked=[drop("fur",2),drop("hide",0,0,{booked:true}),drop("meat",0,0,{life:0}),drop("table"),
    drop("hide",0,0,{from:"uf"}),drop("meat",NaN)];
  g.drops.push(...locked,...Array.from({length:5},()=>drop("meat")),drop("antler"),...Array.from({length:32},()=>drop("hide")));
  g.bag.push("table","hide","antler","meat");
  const original=g.bag.slice(),total=g.drops.length;
  assert.equal(inReach(g,ops).length,16);
  g.heroKind="forester";assert.equal(stow(g,ops),0);g.heroKind="goblin";
  assert.equal(stow(g,ops),16);
  assert.deepEqual(g.bag,original);
  assert.equal(stow(g,ops),0);
  assert.equal(withdraw(g,0,ops),0);g.bag.pop();g.pending.push({});
  assert.equal(withdraw(g,0,ops),0);g.pending.length=0;
  assert.equal(withdraw(g,3,ops),0);
  let hut=reload(g).hut;
  assert.equal(hutCapacity(hut),16);
  assert.deepEqual(hut.stock,[5,10,0,1]);
  assert.equal(g.events.filter(e=>e.type==="dropGone").length,16);
  assert.ok(!improve(g,"sled",0));
  assert.ok(barter(g,0,5));assert.ok(!barter(g,0,5));
  assert.ok(barter(g,3,1));assert.ok(!barter(g,3,1));
  assert.ok(improve(g,"sled",0));assert.ok(!improve(g,"sled",0));
  assert.equal(hutCapacity(hut),40);
  assert.equal(stow(g,ops),22);
  assert.deepEqual(g.drops,locked);
  assert.equal(withdraw(g,1,ops),1);
  assert.equal(g.bag.at(-1),"hide");assert.equal(withdraw(g,0,ops),0);
  hut=reload(g).hut;
  assert.equal(g.drops.length+boxCount(hut)+1+5,total);
  assert.equal(g.stats.dropsPicked,38);
  assert.equal(hut.sled,1);
  for(const name of ["__proto__","constructor",null,"boiler"]) assert.ok(!improve(g,name,0));
  for(const n of ["1",-1,7,null]) {assert.equal(withdraw(g,n,ops),0);assert.ok(!barter(g,n,0));}
});

for(const peaceful of [true,false]) test("Camera collection, all 12 builds, duplicate finishes and replays · "+(peaceful?"peaceful":"hunting"),()=>{
  const g=game(20,peaceful),photo="data:image/jpeg;base64,/9j/"+"a".repeat(300);
  const pictures=new Set(),awards=[];
  for(let turn=0;turn<42;turn++) {
    const zone=turn<4?turn:3;
    const dt=[1/60,.1,.18][turn%3];
    assert.ok(assignPatrol(g,zone));
    const calm=turn%2===0;
    const r=startRun(g.trailCareer,peaceful,calm);
    assert.equal(r.phase,"survey");
    const {id}=r.a;
    const found=r.sites.filter(p=>p.kind===r.def.kind && !p.back && !p.old);
    assert.equal(found.length,1);assert.equal(found[0].side,r.rightSite);
    assert.deepEqual(r.sites.map(s=>s.place).sort(),[0,1,2]);
    assert.ok(!inspectSite(r,6));assert.ok(!adjust(r,"photo"));assert.ok(!adjust(r,"lens"));
    assert.ok(!patrolEnd(g,id,{task:"camera",complete:true,id,post:r.rightSite},photo));
    visit(r,2,dt);
    assert.ok(!inspectSite(r,2));
    const after=startRun(reload(g),peaceful,calm);
    assert.deepEqual(r.sites,after.sites);
    assert.equal(after.a.mask,4);
    visit(after,1,dt);
    assert.ok(walkTo(after,after.sites[0].x,after.sites[0].z));
    wait(after,dt);
    assert.equal(after.phase,"choose");
    const ready=startRun(reload(g),peaceful,calm);
    assert.equal(ready.phase,"choose");assert.equal(ready.a.signs,3);
    if(turn===0) {
      visit(ready,(ready.rightSite+2)%3,dt);
      assert.equal(ready.a.misses,1);assert.equal(ready.phase,"choose");
    }
    visit(ready,ready.rightSite,dt);
    assert.equal(ready.phase,"post");
    const end=startRun(reload(g),peaceful,calm);
    assert.equal(end.phase,"post");assert.equal(end.a.installed,true);
    assert.equal(end.a.post,ready.rightSite);
    shoot(end,dt);
    const balance=g.coins;
    assert.ok(!finishTrail(g,id,end.proof));
    assert.ok(!patrolEnd(g,id+1,end.proof));
    assert.ok(!patrolEnd(g,id,{...end.proof,post:-1}));
    assert.equal(g.coins,balance);
    const item=patrolEnd(g,id,end.proof,photo);
    assert.ok(item);assert.equal(item.stars,turn===0?2:3);
    assert.ok(!patrolEnd(g,id,end.proof));
    assert.equal(item.fresh,turn<21);
    assert.equal(g.coins,balance+item.coins);
    if(item.bonus) awards.push(turn);
    pictures.add(coatSlot(item.kind,item.variant));
    const s=reload(g);
    assert.equal(s.outing,null);
    assert.equal(s.hut.runs.reduce((a,b)=>a+b),turn+1);
    assert.equal(folderSize(s.hut),Math.min(21,turn+1));
    for(const key of Object.keys(sitePrices)) {
      const current=s.hut[key],price=sitePrices[key][current];
      if(!price || price>s.hut.supplies) continue;
      const before=s.hut.supplies;
      assert.ok(improve(g,key,current));
      assert.ok(!improve(g,key,current));
      assert.equal(s.hut.supplies,before-price);
    }
  }
  assert.equal(pictures.size,21);
  assert.deepEqual(awards,[20]);
  assert.equal(g.trailCareer.sightings,42);
  assert.equal(g.trailCareer.round,0);
  assert.equal(siteCount(reload(g).hut),12);
  for(const kind of tracks) assert.equal(g.fieldbook37.pages[kind],"seen");
  assert.ok(g.trailCareer.hut.album.every(v=>v.photo===photo));
});
test("A second shutter attempt cannot bypass focus, or create a second reward on blur",()=>{
  const g=game(4);
  assert.ok(assignPatrol(g,0));
  const r=startRun(g.trailCareer);
  visit(r,0);visit(r,1);visit(r,2);visit(r,r.rightSite);
  assert.ok(adjust(r,"lens"));
  assert.ok(!adjust(r,"photo"));wait(r);
  assert.ok(adjust(r,"photo"));assert.equal(r.a.misses,1);
  assert.ok(!adjust(r,"photo"));assert.equal(r.a.misses,1);
  assert.ok(!patrolEnd(g,r.a.id,r.proof,""));
  const v=startRun(reload(g));
  assert.equal(v.a.misses,1);shoot(v);
  g.heroKind="forester";assert.equal(patrolEnd(g,v.a.id,v.proof),null);
  g.heroKind="goblin";const outcome=patrolEnd(g,v.a.id,v.proof);
  assert.equal(outcome.stars,2);
  assert.equal(folderSize(reload(g).hut),1);
  assert.ok(!patrolEnd(g,v.a.id,v.proof,""));
  assert.ok(startTrail(g,4));
  assert.ok(!patrolEnd(g,g.trailCareer.outing.id,v.proof,""));
});
test("Imported hut stock, album thumbnails and checkpoint keys are bounded",()=>{
  const h=readHut({sled:-1,bridge:9999,supplies:"1",stock:[99,15,99,-2],album:[
    {stars:9,photo:"https://invalid.invalid/unknown.jpg"},
    {stars:1,photo:'data:image/jpeg;base64,/9j/" onload="bad'+"a".repeat(128)},
    {stars:2,photo:"data:image/jpeg;base64,/9j/"+"s".repeat(12288)}]},6);
  assert.deepEqual(h.stock,[16,0,0,0]);
  assert.equal(h.bridge,3);
  assert.equal(h.supplies,0);
  assert.equal(h.album.length,21);
  for(const entry of h.album.slice(0,3)) assert.equal(entry.photo,"");
  const source=game(4).trailCareer;
  assert.equal(restoreTrail({...source,outing:{id:4,key:26}}).outing,null);
  assert.equal(restoreTrail({...source,outing:{id:4,key:"23"}}).outing,null);
  for(const post of [0,1,2]) {
    const s=restoreTrail({...source,outing:{id:4,key:23,mask:7,post,installed:true}});
    const run=startRun(s);
    assert.equal(run.phase,post===run.rightSite?"post":"choose");
  }
  assert.equal(restoreTrail({...source,outing:{id:4,key:23,mask:2,post:-1,installed:true}}).outing.installed,false);
  assert.ok(!restoreTrail({...source,outing:{id:4,key:23,mask:6,post:0,installed:true}}).outing.installed);
  assert.ok(!restoreTrail({...source,outing:{id:4,key:23,mask:7,post:99,installed:true}}).outing.installed);
  assert.equal(restoreTrail({...source,outing:{id:4,key:23,mask:100,post:0}}).outing.mask,7);
});
