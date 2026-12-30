// Play from the save earned on Search with Iskra #12. Only the location
// and one ordinary piece of game are staged. All orders use real touches.
import {setupTrail} from "./trail-check.mjs";
import assert from "node:assert/strict";

export async function checkRetrieval(browser,url,errors) {
  const group=await setupTrail(browser,url,errors,"trained11.json");
  const {page,en,step,tap,lodge,shot,save,enter,layouts}=group;
  const status=()=>step("iskra");
  const close=()=>tap(".tr-book .close");
  const journal=async()=>{
    await tap(".camp-journal-button");await tap("[data-cj=tracker]");
    await page.locator(".tr-book").waitFor();await lodge("dog-home");
  };
  const ready=async()=>{
    await page.waitForFunction(()=>window.campDriver("iskra").loaded,null,{timeout:13000});
    await step(2);
  };
  const held=async()=>{
    for(let i=0;i<60;i++){
      await step(1);const v=await status();
      if(v.carry==="meat") {
        assert.deepEqual(v.items,[]);
        assert.deepEqual(v.drops,["meat"]);
        assert.equal(v.fetched,0);
        return;
      }
    }
    assert.fail("Nothing retrieved "+JSON.stringify(await status()));
  };
  try {
    const first=await enter();await ready();await lodge("dog-home");
    assert.equal(first.career.search.fetch,false);
    assert.equal(first.career.search.fetched,0);
    await page.locator("[data-trail=fetch-0]").scrollIntoViewIfNeeded();
    await shot("profile",false);await layouts("profile");
    await close();await step("camp-clearing");await step(4);
    await step("camp-meat");await step(27);await shot("heel");
    let v=await status();
    assert.ok(v.visible && v.active && !v.order && !v.carry && !v.seek);
    assert.deepEqual(v.drops,["meat"]);
    await journal();await lodge("fetch-0");
    assert.ok((await status()).order);
    await page.locator("[data-trail=fetch-1]").scrollIntoViewIfNeeded();
    await shot("fetch",false);await close();await held();
    await save("carrying");await shot("carry");
    // Reload while the same object is still on the way, then finish
    // exactly once. Reopening the journal must not award a second item.
    const restored=await enter();
    assert.equal(restored.career.search.fetch,true);
    assert.equal(restored.career.search.fetched,0);
    await ready();await close();await held();
    for(let i=0;i<55&&!(await status()).fetched;i++) await step(1);
    await step(1);await shot("delivery");
    v=await status();
    assert.deepEqual(v.items,["meat"]);
    assert.equal(v.fetched,1);
    assert.deepEqual(v.drops,[]);
    assert.equal(v.carry,undefined);
    console.log("At handoff",v.counts,v.items);
    assert.equal(v.counts.pickups,1);
    // Restore before running past the live hares. Catching one while
    // moving grants two pieces of meat, separate from any ground pickup.
    await save("delivered");await enter();await ready();
    await lodge("dog-home");
    assert.match(await page.locator(".ik-camp small").innerText(),en?/Items retrieved\s*·\s*1/:/Принесено вещей\s*·\s*1/);
    await lodge("fetch-1");await lodge("rest-0");await close();await step(5);
    const rest=await status();
    assert.ok(!rest.active && !rest.visible && !rest.order);
    assert.equal(rest.fetched,1);
    assert.deepEqual(rest.items,["meat"]);
    await journal();await lodge("rest-1");await close();await step(4);await shot("recalled");
    const called=await status();
    assert.ok(called.active && called.visible);
    assert.deepEqual(called.items,["meat"]);
    await page.keyboard.down("d");await step(10);await page.keyboard.up("d");
    await step(14);await shot("after");
    const after=await status();
    assert.equal(after.counts.pickups,called.counts.pickups);
    assert.equal(after.fetched,1);
    assert.ok(after.active && after.walked>called.walked+2);
    await step(9);assert.deepEqual((await status()).pos,after.pos);
    assert.deepEqual(errors,[]);
    console.log("Iskra · heel, opt-in, reload carrying, one delivery, rest, recall, run · layouts",group.viewCount);
  } catch(e) {
    console.error(await status().catch(()=>null));
    await shot("failure",false).catch(()=>{});
    throw e;
  } finally {await page.close();}
}
