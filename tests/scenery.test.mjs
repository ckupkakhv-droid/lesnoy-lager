import {test} from "node:test";
import assert from "node:assert/strict";
import {passInView,sceneLoader} from "../src/js/scenery.js";

test("The pass preview, adit, train and footbridge share the original visibility bounds",()=>{
  for(const [x,z,plain,freight] of [
    [0,1,false,false],[82,-204,false,false],[-57.87,-95,true,true],
    [-38,-92,true,true],[-41,-62,false,false],[-36,-62.01,true,true],[-24,-84,true,true],
    [-18,-86,false,true],[-3,-100,false,true],[-3,-82,false,false],[-18,-122,false,false]
  ]){
    assert.equal(passInView({x,z},0),plain);
    assert.equal(passInView({x,z},1),freight);
  }
});

test("Loading a district is shared, a repeated visit does not fetch or rebind it",async()=>{
  let calls=0;
  const draw=()=>1,scene=sceneLoader(async()=>{calls++;return draw;});
  assert.equal(calls,0);
  const a=scene.prepare(),b=scene.prepare(true);
  assert.equal(a,b);
  assert.equal(await a,true);
  assert.equal(scene.draw,draw);
  assert.equal(await scene.prepare(),true);
  assert.equal(calls,1);
});

test("A broken scene leaves the other district ready and can be retried on demand",async t=>{
  t.mock.method(console,"warn",()=>{});
  let attempts=0;
  const draw=()=>14;
  const bad=sceneLoader(async()=>{
    if(++attempts===1) throw new Error("Offline");
    if(attempts===2) return null;
    return draw;
  });
  const good=sceneLoader(()=>draw);
  assert.deepEqual(await Promise.all([bad.prepare(),good.prepare()]),[false,true]);
  assert.equal(good.draw(),14);
  for(let i=0;i<44;i++) assert.equal(await bad.prepare(),false);
  assert.equal(attempts,1);
  assert.equal(await bad.prepare(true),false);
  assert.equal(bad.failed,true);
  assert.equal(bad.draw,null);
  assert.ok(await bad.prepare(true));
  assert.equal(bad.draw,draw);
  assert.equal(bad.failed,false);
});

test("An expired request cannot replace a working scene after a retry",async t=>{
  t.mock.method(console,"warn",()=>{});
  let first;
  const scene=sceneLoader(()=>first?()=>2:new Promise(resolve=>{first=resolve;}),8);
  assert.equal(await scene.prepare(),false);
  assert.equal(await scene.prepare(true),true);
  first(()=>1);await Promise.resolve();
  assert.equal(scene.draw(),2);
});
