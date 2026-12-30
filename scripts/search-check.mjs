import assert from "node:assert/strict";
import {firstSearch,graduated} from "../src/js/hunt/search-state.js";
import {readMission} from "../src/js/trail-state.js";
import {scentLine} from "../src/js/hunt/nose.js";
import {setupTrail} from "./trail-check.mjs";

export async function checkSearches(browser,url,errors) {
  const group=await setupTrail(browser,url,errors,"trip19.json");
  const {page,data,step,tap,lodge,field,shot,save,enter,waitStart,layouts}=group;
  const count=Math.min(14,Number(process.env.CAMP_TRIPS||13));
  const isTiny=process.env.CAMP_FAST;
  let calls=0;
  page.on("request",r=>{if(r.url().endsWith("z-iskra.mp3")) calls++;});
  const reach=async phase=>{
    const v=await step({until:phase});
    assert.equal(v.phase,phase,JSON.stringify(v.career.outing)+" expected "+phase+" got "+v.phase);
    return v;
  };
  try {
    let v=await enter();
    assert.equal(0,calls);
    assert.equal(v.career.trips,20);
    assert.equal(graduated(v.career),0);
    await shot("camp",false);
    await lodge("dog-home");await shot("first",false);
    await layouts("first");
    for(let i=0;i<count;i++) {
      const key=firstSearch+Math.min(12,i);
      const previous=v;
      const show=!isTiny && [0,1,4,8,11,12].includes(i);
      v=await waitStart("search-"+key);
      const d=readMission(v.career,data.settings.peaceful);
      assert.equal(d.key,key);
      assert.equal(v.phase,"nose");
      if(show) await shot(i+"meet");
      if(!i) await layouts("meet");
      const posts=scentLine(d);
      for(let j=0;j<posts.length;j++) {
        v=await field("sniff");
        if(show && j===0) {
          await step(3);
          await shot(i+"range");
        }
        v=await reach("mark");
        if(show && (j===0 || j===posts.length-1)) await shot(i+"point"+j);
        if(i===1 && j===0) await layouts("point");
        const right=posts[j].right;
        if(i===1 && j===0) {
          await field("spot"+(right?0:-1));
          v=await reach("mark");
          assert.equal(v.career.outing.misses,1);
          await field("restart");await reach("mark");
          await field("help");
          assert.equal(await page.locator(".ik-choice .hint").first().getAttribute("data-field"),"spot"+right);
        }
        await field("spot"+right);
        v=await reach(j===posts.length-1?"fetch":"nose");
        if(i===1 && j===0 && !isTiny) {
          await save("stage");
          const s=await enter();
          assert.equal(s.career.outing.found,1);
          v=await waitStart("resume");
          assert.equal(v.phase,"nose");
        }
        assert.equal(v.career.outing.found,j+1);
      }
      await step(6);
      if(show) await shot(i+"item");
      if(!i) await layouts("pickup");
      if(i===2 && !isTiny) {
        await save("returning");await enter();
        v=await waitStart("resume");
        assert.equal(v.phase,"fetch");
      }
      await field("recall");
      v=await reach("give");
      await step(6);
      if(show) await shot(i+"bring");
      if(!i) await layouts("give");
      if(i===3 && !isTiny) {
        await save("handoff");await enter();
        v=await waitStart("resume");
        assert.equal(v.phase,"give");
      }
      await field("accept");
      v=await step(12);
      assert.ok(!v.active && v.sheet==="trail-book" && !v.career.outing);
      assert.ok(v.coins>previous.coins && v.career.marks>previous.career.marks &&
        v.career.hut.supplies>previous.career.hut.supplies);
      assert.equal(graduated(v.career),Math.min(12,i+1));
      assert.equal(v.career.search.extras,Math.max(0,i-11));
      console.log("Found",i,"bank",v.coins,"supplies",v.career.hut.supplies,"audio",v.bark,calls);
      if(show) await shot(i+"result",false);
      if(!i) await layouts("result");
      if([0,6,11].includes(i)) await save("trained"+i);
      await lodge("dog-home");
      if(i===1) {
        await lodge("rest-0");
        v=await step(1);
        assert.equal(v.career.search.rest,true);
        await lodge("rest-1");
        await layouts("book");
      }
    }
    await shot("logbook",false);
    const done=await save("completed");
    if(!isTiny) {
      const back=await enter();
      assert.equal(back.coins,done.coins);
      assert.deepEqual(back.career.search,done.career.search);
      await lodge("dog-home");
      await lodge("dog-27");
      v=await waitStart("search-27");
      await field("exit");
      await lodge("abandon");
      await lodge("cancel-"+v.career.outing.id);
      await lodge("tab-orders");
      v=await waitStart("start-20");
      await field("help");
      v=await step(19);
      assert.equal(v.phase,"track");await shot("heel");
      await field("exit");
      await tap(".tr-book .close");
      await step(14);
      await shot("home");
    }
    assert.deepEqual(errors,[]);
    console.log("Searches",count,"layouts",group.viewCount,"sound requests",calls);
  } catch(e) {
    console.error(errors.slice(0,2));
    console.error((await page.locator("body").innerText()).slice(-680));
    await shot("failure",false);
    throw e;
  } finally {await page.close();}
}
