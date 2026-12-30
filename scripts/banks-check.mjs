// Use an earned story save and walk into and back out of the pool.
// No access to the actor or its position. Read only the GPU inputs.
import assert from "node:assert/strict";
import {setupTrail} from "./trail-check.mjs";

export async function checkBanks(browser,url,errors) {
  const {page,checking,calm,enter,lodge,field,waitStart,step,shot,dir}=await setupTrail(browser,url,errors,"trip19.json");
  assert.ok(checking,"Set CAMP_PROFILE=1 for the bank test");
  let sounds=0;
  page.on("request",r=>{if(r.url().includes("/z-puddle.mp3")) sounds++;});
  await page.addInitScript(()=>{window.readImprints=true;});
  async function travel(code,frames) {
    await page.keyboard.down(code);
    await step(frames);
    await page.keyboard.up(code);
  }
  async function read(name) {
    if(dir) await shot(name);
    else await step("draw");
    const v=await page.evaluate(()=>window.contactStats);
    console.log(name,JSON.stringify(v));
    assert.ok(Math.abs(v.x)<78 && Math.abs(v.y)<63,"hero in frame "+JSON.stringify(v));
    assert.ok(v.size===28||v.size===44);
    assert.ok(v.count<=v.size);
    return v;
  }
  try {
    await enter();
    assert.equal(sounds,0);
    await lodge("tab-list");await lodge("order-4");
    const initial=await waitStart("start-4");
    assert.equal(initial.phase,"track");
    const start=await read("pool-start");
    assert.equal(start.count,0);
    await travel("ArrowLeft",10);
    const dry=await read("pool-dry");
    assert.ok(dry.boot>=5);
    assert.equal(dry.wet,0);
    await travel("ArrowUp",9);
    const wet=await read("pool-crossing");
    assert.ok(wet.boot>=dry.boot);
    assert.equal(wet.wet>0,!calm);
    await travel("ArrowDown",9);
    // Ripples continue behind the person for up to .88 s.
    await step(7);
    const back=await read("pool-back");
    assert.equal(back.wet,0);
    assert.ok(back.boot>wet.boot);
    await travel("ArrowRight",19);
    const opposite=await read("other-bank");
    assert.ok(opposite.count>=28);
    await step(96);
    const old=await read("faded");
    assert.equal(old.visible,false);
    await travel("ArrowUp",9);
    const sound=await step("footsteps");
    assert.equal(sounds,process.env.CAMP_MUTE?0:1);
    assert.equal(sound.water,!process.env.CAMP_MUTE);
    assert.equal(sound.played,!process.env.CAMP_MUTE);
    await field("exit");
    const resume=await waitStart("resume");
    assert.equal(resume.career.outing.id,initial.career.outing.id);
    const resumed=await read("resumed");
    assert.equal(resumed.count,0);
    assert.equal(resumed.visible,false);
    assert.deepEqual(errors,[]);
    console.log("Bank crossing",sound,"requests",sounds,"calm",calm);
  } finally {
    await page.close();
  }
}
