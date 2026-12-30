import {test} from "node:test";
import assert from "node:assert/strict";
import {restoreTrail} from "../src/js/trail-state.js";
import {dogGuides,fetchRadius} from "../src/js/hunt/search-state.js";
import {campFollower,inCamp,dogGround} from "../src/js/hunt/companion.js";
import {inReach} from "../src/js/hunt/refuge.js";

function model(n=12){
  const s=restoreTrail({stars:Array(20).fill(3),search:{badges:Array(n).fill(2),fetch:true}});
  const hero={x:0,z:0,rot:Math.PI,speed:0};
  const g={heroKind:"goblin",isBuilt:()=>true,bag:[],cap:5,pending:[],trailCareer:s,dropT:0,
    world:{hero,obstacles:[],inAreas:(x,z)=>Math.abs(x)<20 && Math.abs(z)<20},drops:[]};
  const ops={
    canTake:d=>!d.protected,
    deliver(d) {
      const i=g.drops.indexOf(d);
      assert.ok(i>=0);
      assert.ok(g.bag.length+g.pending.length<g.cap);
      assert.ok(!d.protected);
      g.drops.splice(i,1);g.bag.push(d.item);return true;
    },
    pickRadius:()=>1,away:()=>false,track:()=>true,blocked:()=>false,fences:()=>undefined
  };
  const dog=campFollower(g,ops);
  g.iskra={guide:dog};
  let t=0;
  function tick(seconds,each,dt=1/30) {
    for(let i=0;i<Math.round(seconds/dt);i++) {
      dog.update(dt,t+=dt);
      each?.(dog.p);
      assert.ok([dog.p.distance,dog.p.speed,dog.p.rot,dog.p.x,dog.p.z].every(Number.isFinite));
    }
  }
  function drop(x=3,z=-.77,item="meat"){
    const d={x,z,item,from:"hunt",quarry:"boar",life:210};
    g.drops.push(d);return d;
  }
  const start=()=>{
    const d=drop(4,-1);
    for(let j=0;j<60&&!dog.carried;j++) tick(.1);
    assert.equal(dog.carried,d);
    assert.equal(g.drops.length,1);assert.deepEqual(g.bag,[]);
    return d;
  };
  return {g,s,dog,hero,drop,tick,ops,start};
}

test("One real item stays in the world while running home, including a mid-run save",()=>{
  const {g,s,dog,start,tick}=model();
  const d=start();tick(.21);
  assert.ok(d.x<3.9);
  assert.deepEqual(g.drops,[d]);
  assert.equal(g.drops[0],dog.carried);
  const copy=structuredClone(g.drops);
  assert.equal(inReach(g,{mayStow:()=>true}).length,0);
  assert.equal(restoreTrail(s).search.fetched,0);
  tick(3);
  assert.deepEqual(g.bag,["meat"]);assert.deepEqual(g.drops,[]);
  assert.equal(s.search.fetched,1);
  assert.equal(restoreTrail(s).search.fetched,1);
  const again=model();
  again.g.drops=copy;again.tick(6);
  assert.deepEqual(again.g.bag,["meat"]);assert.equal(again.s.search.fetched,1);
  assert.equal(again.g.drops.length,0);
});

test("Only the trained Goblin can use the companion; old saves opt in explicitly",()=>{
  for(const [finds,r] of [[0,0],[1,4],[6,4],[7,5.5],[11,5.5],[12,7]]) {
    const {g,s,drop,tick}=model(finds);
    assert.equal(fetchRadius(s),r);
    assert.equal(dogGuides(s),!!finds);
    assert.equal(inCamp(g),!!finds);
    delete s.search.fetch;
    assert.equal(restoreTrail(s).search.fetch,false);
    drop(3);tick(2);assert.equal(g.bag.length,0);
    s.search.fetch=true;g.heroKind="forester";
    assert.equal(inCamp(g),false);tick(7);assert.equal(g.bag.length,0);
  }
  for(const [job,x,retrieved] of [[1,4.4,0],[7,4.4,1],[7,6.7,0],[12,6.7,1]]) {
    const {s,drop,tick}=model(job);drop(x,0);tick(8);
    assert.equal(s.search.fetched,retrieved);
  }
});

test("Full pack, reservation, manual pickup, expiry, rest and boarding cannot mint a second copy",()=>{
  for(const reason of ["pack","pending","reservation","order","train","lost","expired","rest","scene"]) {
    const {g,s,dog,ops,start,tick}=model();
    const d=start();
    if(reason==="pack") g.bag=Array(g.cap).fill("log");
    if(reason==="pending") g.pending=Array(g.cap).fill({});
    if(reason==="reservation") d.protected=true;
    if(reason==="order") s.search.fetch=false;
    if(reason==="train") g.passenger39={aboard:true};
    if(reason==="rest") s.search.rest=true;
    if(reason==="scene") ops.away=()=>true;
    if(reason==="lost") g.drops.splice(0,1);
    if(reason==="expired") d.life=0;
    tick(4);
    assert.equal(s.search.fetched,0,reason);
    assert.equal(g.bag.includes("meat"),false,reason);
    assert.equal(g.drops.length,reason==="lost"?0:1);
    assert.equal(dog.carried,null);
    assert.equal(dog.target,null);
  }
});

test("No trips across a fence, brook, passing train, pile, building or out of the open map",()=>{
  const {g,ops,drop,tick,dog}=model();
  const block=dogGround(g,ops);
  const fence=[{from:-4,to:4,vertical:true,line:2}];
  assert.ok(block.clear(0,0,4,0));
  ops.fences=()=>fence;
  assert.equal(block.clear(0,0,4,0),false);
  assert.ok(block.clear(0,0,-2,0));
  drop(3,0);drop(1.5,-.2,"ore");drop(3,-1).from="uf";
  tick(5);
  assert.equal(g.bag.length,0);assert.equal(dog.target,null);
  ops.fences=()=>null;
  ops.blocked=x=>x>2;
  tick(3);
  assert.equal(g.bag.length,0);
  ops.blocked=()=>false;
  ops.track=(x,z,X)=>X<2;
  tick(3);assert.equal(g.bag.length,0);
  ops.track=()=>true;
  g.world.obstacles.push({x:2,z:0,r:.75});
  assert.equal(block.clear(0,0,4,0),false);
  assert.equal(block.clear(0,0,0,22),false);
  tick(6);assert.equal(g.bag.length,0);
  g.world.obstacles.length=0;
  tick(6);assert.deepEqual(g.bag,["meat"]);assert.equal(g.drops.length,2);
});

test("The dog turns with the player, stands still at rest and does not push them or tunnel through obstacles",()=>{
  const {g,s,dog,hero,tick}=model();
  s.search.fetch=false;
  g.world.obstacles.push({x:1.15,z:-3,r:.46});
  tick(.5);
  hero.speed=4.2;
  const test=p=>{
    assert.equal(p.show,true);
    assert.ok(Math.hypot(p.x-1.15,p.z+3)>.66);
    assert.ok(Math.hypot(hero.x-p.x,hero.z-p.z)<4);
    assert.ok(p.speed<8);
    hero.z-=.14;
  };
  tick(2,test);
  hero.rot=Math.PI*.5;
  tick(1.4,p=>{assert.ok(Math.hypot(hero.x-p.x,hero.z-p.z)<4);hero.x+=.14;});
  hero.speed=0;
  const end={...hero};
  tick(4);
  assert.ok(dog.p.distance>7);
  assert.equal(dog.p.speed,0);
  assert.ok(Math.hypot(hero.x-dog.p.x,hero.z-dog.p.z)<1.59);
  assert.deepEqual(hero,end);
  hero.x=-6;tick(.3);
  assert.ok(Math.hypot(hero.x-dog.p.x,hero.z-dog.p.z)<1.59);
});

test("Trees, new buildings and a changed mine yard invalidate only relevant paths",()=>{
  const {g,ops}=model();
  const ground=dogGround(g,ops);
  const access=()=>ground.clear(-1,-4.01,-5,-4.01);
  assert.ok(access());
  g.trees=[{x:-3.91,z:-4.1,r:.46,state:"grown",zone:"oak",kind:"oak"}];
  let open=true;g.treeOpen=()=>open;
  assert.equal(access(),false);
  g.trees[0].state="stump";
  assert.ok(access());
  g.trees[0].state="grown";open=false;
  assert.ok(access());
  g.world.obstacles.push({x:-2.91,z:-3.89,r:.6});
  assert.equal(access(),false);
  g.world.obstacles.splice(0,1,{x:-2.91,z:-5.89,r:.6});
  assert.ok(access());
});

test("Prefer a needed hide and recheck the last free slot before delivery",()=>{
  const {g,ops,dog,drop,tick,s}=model();
  g.cap=1;
  ops.needHide=()=>true;
  const a=drop(2,-1),b=drop(5,0,"hide");
  tick(.3);assert.equal(dog.target,b);
  tick(5);
  assert.deepEqual(g.bag,["hide"]);
  assert.deepEqual(g.drops,[a]);assert.equal(s.search.fetched,1);
});
