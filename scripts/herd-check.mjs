import assert from "node:assert/strict";
import {join} from "node:path";
import {setupTrail,checkLayout} from "./trail-check.mjs";
import {startRun} from "../src/js/hunt/field.js";
import {firstDrive,drives} from "../src/js/hunt/herd-state.js";
import {guidance,driveFee} from "../src/js/hunt/herd.js";

// Boot a real old-campaign save. Only time and draw gating are controlled.
// Read the route in Node, steer exclusively via the published controls.
export async function checkHerd(browser,url,errors) {
  const group=await setupTrail(browser,url,errors,"trip19.json");
  const {page,data,calm,step,tap,lodge,field,shot,save,enter,waitStart,layouts}=group;
  const count=Math.min(24,Number(process.env.CAMP_TRIPS||13)),fast=!!process.env.CAMP_FAST;
  const key=async code=>{await page.keyboard.press(code);return step(1);};
  const marker=id=>tap('.hd-mark[data-field="'+id+'"]');
  try {
    let v=await enter();
    assert.equal(drives(v.career),0);
    await lodge("herd-home");
    await shot("book",false);
    if(!fast) await layouts("drives");
    for(let i=0;i<count;i++) {
      const before=v,k=firstDrive+Math.min(i,12);
      const show=!fast&&[0,1,3,6,8,10,11].includes(i);
      v=await waitStart("drive-"+k);
      assert.equal(v.phase,"herding");
      const r=startRun(v.career,data.settings.peaceful,calm);
      assert.equal(r.def.key,k);
      if(!i || show) {
        const report=await step("draw");
        console.log("Herd",i,"calls",report.calls,"triangles",report.triangles);
        await shot(i+"route",false);
      }
      if(!fast && (!i || i===3)) await layouts(i?"wind":"field");
      if(i===1) {
        v=await field("help");assert.equal(v.career.outing.hints,1);
        await shot("help");
      }
      let tried=false;
      for(let j=0;j<26 && v.phase==="herding";j++) {
        const path=startRun(v.career,data.settings.peaceful,calm);
        const n=path.a.moves.length;
        const id=i===3 && !n && !path.a.gathered?"gather":guidance(path);
        assert.notEqual(id,"back");
        if(!fast) assert.deepEqual(await page.evaluate(checkLayout),[]);
        if(i===4 && n===1 && !path.a.gathered && !fast) await layouts("choice");
        if(id==="gather") {
          v=await field(id);
          assert.notEqual(v.career.outing.gathered,path.a.gathered);
          if(i===3&&!fast&&!tried) {
            tried=true;await shot("gathered");await layouts("gathered");
            await save("whistle");await enter();v=await waitStart("resume");
            assert.ok(v.career.outing.gathered);
          }
          continue;
        }
        if(!i && n===0) v=await marker(id);
        else if((n+i)%4===2) v=await key(["ArrowLeft","ArrowUp","ArrowRight"][Number(id[5])]);
        else v=await field(id);
        assert.equal(v.career.outing.moves.length,n+1);
        const next=n+1===r.def.path.length?"meadow":"herding";
        if(!i&&!n&&!fast) {
          if(!calm) {await step(3);await shot("gesture");await step(3);await shot("circling");}
          await save("moving");await enter();
          v=await waitStart("resume");
          assert.equal(v.phase,next);
          assert.equal(v.career.outing.moves.length,1);
          await shot("resumed");
        } else {
          assert.equal(v.phase,calm?next:"passage");
          if(!calm&&show&&n===1) {await step(9);await shot(i+"onward");}
          v=await step({until:next});
          assert.equal(v.phase,next);
        }
        if(i===2&&!tried && v.phase==="meadow") {
          tried=true;
          v=await field("back");
          assert.equal(v.phase,"herding");assert.equal(v.career.outing.moves.length,n);
        }
      }
      assert.equal(v.phase,"meadow");
      if(show) await shot(i+"meadow");
      if(!i&&!fast) {
        await layouts("photo");
        await field("exit");v=await waitStart("resume");assert.equal(v.phase,"meadow");
      }
      await field("keep");
      if(show||!i) await step("draw");
      v=await step(12);
      assert.ok(!v.active && v.sheet==="trail-book" && !v.career.outing);
      const stars=i===1?2:3,reward=driveFee(r.def,stars,0);
      assert.equal(v.coins,before.coins+reward.coins);
      assert.equal(v.career.marks,before.career.marks+reward.marks);
      assert.equal(v.career.hut.supplies,before.career.hut.supplies+reward.supplies);
      assert.equal(drives(v.career),Math.min(i+1,12));
      if(i<12) assert.equal(v.career.herd.stars[i],stars);
      assert.equal(v.career.herd.extra,Math.max(0,i-11));
      console.log("Through",i,r.def.kind,"stars",stars,"balance",v.coins);
      if(show || !i) {
        await shot(i+"result",false);
        const colours=await page.locator(".tr-print canvas").evaluate(c=>{
          const pixels=c.getContext("2d").getImageData(0,0,c.width,c.height).data,tones=new Set();
          for(let n=0;n<pixels.length;n+=116) tones.add((pixels[n]>>3)*1024+(pixels[n+1]>>3)*32+(pixels[n+2]>>3));
          return tones.size;
        });
        assert.ok(colours>30,i+" empty print");
        if(group.dir && !i) {
          const file=page.waitForEvent("download");
          await lodge("print");
          const photo=await file;
          assert.match(photo.suggestedFilename(),/deer.*png$/);
          await photo.saveAs(join(group.dir,"family.png"));
        }
      }
      if(!i&&!fast) await layouts("album");
      if([0,2,5,8,11].includes(i)) await save("trip"+i);
      await lodge("herd-home");
    }
    const done=await save("all");
    if(!fast) {
      const back=await enter();
      assert.equal(done.coins,back.coins);
      assert.deepEqual(done.career.herd,back.career.herd);
      await lodge("night-home");
      v=await waitStart("watch-40");
      assert.equal(v.phase,"listen");await shot("watch");
      await field("exit");
    }
    assert.deepEqual(errors,[]);
    console.log("Family drives",count,"layouts",group.viewCount,"calm",calm);
  } catch(e) {
    console.error(errors.slice(0,2));
    console.error((await page.locator("body").innerText()).slice(-440));
    await shot("failed",false).catch(()=>{});
    throw e;
  } finally {await page.close();}
}
