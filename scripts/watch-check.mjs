import assert from "node:assert/strict";
import {join} from "node:path";
import {firstWatch,lantern,nights,trace} from "../src/js/hunt/watch-state.js";
import {nightSites,watchFee} from "../src/js/hunt/watch.js";
import {readMission} from "../src/js/trail-state.js";
import {setupTrail} from "./trail-check.mjs";

export async function checkWatch(browser,url,errors) {
  const group=await setupTrail(browser,url,errors,"trip19.json");
  const {page,data,calm,step,tap,lodge,field,shot,save,enter,waitStart,layouts}=group;
  const count=Math.min(20,Number(process.env.CAMP_TRIPS||13));
  const fast=!!process.env.CAMP_FAST;
  const aim=n=>tap('.tr-controls [data-field="beam'+(n+1)+'"]');
  const reach=async phase=>{
    const v=await step({until:phase});
    assert.equal(v.phase,phase,JSON.stringify(v.career.outing)+" expected "+phase+" got "+v.phase);
    return v;
  };
  let calls=0;
  page.on("request",r=>{if(/z-(moose|howl|bugle)\.mp3/.test(r.url())) calls++;});
  try {
    let v=await enter();
    assert.equal(nights(v.career),0);
    assert.equal(calls,0);
    await shot("camp",false);
    await lodge("night-home");await shot("night",false);
    await layouts("night");
    for(let i=0;i<count;i++) {
      const key=firstWatch+Math.min(i,12),before=v;
      v=await waitStart("watch-"+key);
      const d=readMission(v.career,data.settings.peaceful);
      assert.equal(d.key,key);
      const show=!fast && [0,1,2,3,6,8,10,11,12].includes(i);
      for(let j=0;j<d.stops;j++) {
        assert.equal(v.phase,"listen");
        const {right}=nightSites(d,j);
        await step(6);
        if(show && !j) await shot(i+"listen");
        if(!i) await layouts("listen");
        if(i===1 && !j) {
          await aim(right?0:1);
          v=await field("follow");
          assert.equal(v.career.outing.misses,1);
          await field("help");
          await field("hear");
        }
        if(i%2) await aim(right);
        else await tap('.nw-guide [data-field="beam'+(right+1)+'"]');
        await step(4);
        if(show && j===d.stops-1) await shot(i+"beam");
        await field("follow");
        if(!calm && show && !j) {await step(5);await shot(i+"walk");}
        v=await reach(j+1<d.stops?"listen":"lanterns");
        assert.equal(v.career.outing.found,j+1);
        if(!fast && i===2 && !j) {
          await save("hearing");await enter();
          v=await waitStart("resume");
          assert.equal(v.phase,"listen");
          assert.equal(v.career.outing.found,1);
        }
      }
      if(show) await shot(i+"lanterns");
      if(!i || i===8) await layouts(i?"full":"straight");
      if(i===1) {
        await field("help");
        const id=await page.locator(".nw-tile.hint").getAttribute("data-field");
        assert.ok(id.startsWith("lamp"));
        await field(id);
        v=await field("undo");assert.equal(v.career.outing.bits,d.initial);
      }
      let turns=0;
      while(!trace(d,v.career.outing.bits).open) {
        assert.ok(turns<28);
        const idx=d.path.find(k=>lantern(d,k,v.career.outing.bits)!==d.pieces[k]);
        v=await field("lamp"+idx);
        if(!fast && i===3 && !turns) {
          const bits=v.career.outing.bits;
          await save("mirror");await enter();
          v=await waitStart("resume");
          assert.equal(v.phase,"lanterns");
          assert.equal(v.career.outing.bits,bits);
        }
        turns++;
      }
      if(show) await shot(i+"linked");
      await field("cross");
      if(show) {await step(7);await shot(i+"river");}
      v=await reach("safe");
      if(!fast && i===1) {
        await save("otherbank");await enter();
        v=await waitStart("resume");
        assert.equal(v.phase,"lanterns");
        assert.ok(trace(d,v.career.outing.bits).open);
        await field("cross");await reach("safe");
      }
      await step(7);
      if(show) await shot(i+"safe");
      if(!i || i===3) await layouts(i?"moose":"deer");
      await field("keep");
      if(show || !i) {
        // Re-enable the renderer while capture reads the back buffer.
        // The normal simulation driver skips draws between key frames.
        await step("draw");
      }
      v=await step(12);
      assert.ok(!v.active && v.sheet==="trail-book" && !v.career.outing);
      const reward=watchFee(d,i===1?1:3,0);
      assert.equal(v.coins,before.coins+reward.coins);
      assert.equal(v.career.marks,before.career.marks+reward.marks);
      assert.equal(v.career.hut.supplies,before.career.hut.supplies+reward.supplies);
      assert.equal(nights(v.career),Math.min(i+1,12));
      assert.equal(v.career.watch.extra,Math.max(0,i-11));
      console.log("Crossed",i,"turns",turns,"bank",v.coins,"supplies",v.career.hut.supplies,"calls",calls);
      if(show) await shot(i+"result",false);
      if(show || !i) {
        const palette=await page.locator(".tr-print canvas").evaluate(canvas=>{
          const ctx=canvas.getContext("2d");
          const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
          const tones=new Set();
          for(let n=0;n<pixels.length;n+=116) tones.add((pixels[n]>>3)*1024+(pixels[n+1]>>3)*32+(pixels[n+2]>>3));
          return tones.size;
        });
        assert.ok(palette>30,i+" photo contains "+palette+" tones");
      }
      if(!i) {
        await layouts("report");
        if(group.dir) {
          const download=page.waitForEvent("download");
          await lodge("print");
          const file=await download;
          assert.match(file.suggestedFilename(),/deer.*png$/);
          await file.saveAs(join(group.dir,"deer.png"));
        }
      }
      if([0,2,5,8,11].includes(i)) await save("joined"+i);
      await lodge("night-home");
    }
    await shot("logbook",false);
    const done=await save("completed");
    if(!fast) {
      const back=await enter();
      assert.equal(back.coins,done.coins);assert.deepEqual(back.career.watch,done.career.watch);
      await lodge("night-home");
      await lodge("night-40");
      v=await waitStart("watch-40");
      await field("exit");await step(14);
      await shot("aside",false);
      await lodge("abandon");
      await lodge("cancel-"+v.career.outing.id);
      await lodge("tab-list");
      await lodge("order-0");
      const daylight=await waitStart("start-0");
      assert.equal(daylight.phase,"track");
      assert.ok(!await page.locator(".nw-guide").count());
      await shot("morning");
      if(group.checking && group.dir) assert.ok(await page.evaluate(()=>!window.poseView.scene.getObjectByName("Night · rafts")));
      await field("exit");
    }
    assert.deepEqual(errors,[]);
    console.log("Watches",count,"layouts",group.viewCount,"calls",calls);
  } catch(e) {
    console.error(errors.slice(0,2));
    console.error((await page.locator("body").innerText()).slice(-680));
    await shot("failure",false);throw e;
  } finally {await page.close();}
}
