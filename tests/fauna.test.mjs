import {test} from "node:test";
import assert from "node:assert/strict";
import {coatTile,peltColour,harePose} from "../src/js/fauna.js";
import {startRun,tickField,choose,markPoint} from "../src/js/hunt/field.js";
import {restoreTrail} from "../src/js/trail-state.js";

test("Fur noise is a reproducible single-channel tile with short directional strokes",()=>{
  const tile=coatTile();
  assert.equal(tile.byteLength,16384);
  assert.deepEqual(tile,coatTile());
  let x=0,y=0;
  tile.forEach((v,i)=>{
    x+=Math.abs(tile[(i&~127)+((i+1)&127)]-v);
    y+=Math.abs(tile[(i+128)&16383]-v);
  });
  assert.ok(y<x*.79 && x>tile.length*26);
  assert.equal(peltColour({},3),false);
  const coat={userData:{tint:{value:0},coat:{value:{set(...args){this.colour=args;}}}}};
  peltColour({coat},1);
  assert.ok(coat.userData.tint.value>.4);
  const white=coat.userData.coat.value.colour;
  peltColour({coat},3);
  assert.ok(white.every((v,i)=>v>coat.userData.coat.value.colour[i]));
  peltColour({coat},0);
  assert.equal(coat.userData.tint.value,0);
});

test("Hare gait stays bounded while running and reduced motion suppresses idle head movements",()=>{
  const bones=Array.from({length:10},()=>({rotation:{},position:{},scale:{}}));
  const rig={bones};
  let min=0,max=0;
  for(let i=0;i<600;i++) {
    harePose(rig,i/60,i*.17,3.5);
    for(const bone of bones) for(const angle of Object.values(bone.rotation))
      assert.ok(Math.abs(angle)<.8 && Number.isFinite(angle));
    min=Math.min(min,bones[5].rotation.x);max=Math.max(max,bones[5].rotation.x);
  }
  assert.ok(max>.51 && min<-.51);
  harePose(rig,4,0,0,true);
  const still=structuredClone(rig);
  harePose(rig,24.3,0,0,true);
  assert.deepEqual(JSON.parse(JSON.stringify(rig)),JSON.parse(JSON.stringify(still)));
});

test("A new fork never pulls the Goblin forward and the quarry rests between walks",()=>{
  const run=startRun(restoreTrail({stars:Array(20).fill(3),trips:1,outing:{id:1,key:19}}));
  const dt=1/60;
  let rests=0,moves=0;
  for(let i=0;i<1800;i++) {
    if(!run.goal && run.phase==="track") choose(run,markPoint(run).side);
    const {x,z}=run.hero;
    tickField(run,dt);
    assert.ok(Math.hypot(run.hero.x-x,run.hero.z-z)<=3.75*dt);
    if(run.target.browse) rests++;
    if(run.target.speed>.21) moves++;
  }
  assert.equal(run.phase,"approach");
  assert.ok(moves>360 && rests>360);
  const trapped=startRun(restoreTrail({stars:Array(20).fill(3),trips:5,outing:{id:5,key:2}}));
  for(let i=0;i<100;i++) tickField(trapped,.1);
  assert.ok(!trapped.target.speed && !trapped.target.browse);
});
