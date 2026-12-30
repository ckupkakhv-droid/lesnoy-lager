import {join} from "node:path";
import assert from "node:assert/strict";
import {setupTrail,checkLayout} from "./trail-check.mjs";
import {firstFlight,flights} from "../src/js/hunt/flight-state.js";
import {startRun,frameCell} from "../src/js/hunt/field.js";
import {flightFee} from "../src/js/hunt/flight.js";

export async function checkFlights(browser,url,errors) {
  const group=await setupTrail(browser,url,errors,"trip19.json");
  const {page,step,tap,save,enter,lodge,field,layouts,waitStart,shot,calm,data}=group;
  let calls=0;
  page.on("request",r=>{if(r.url().endsWith("/z-raven.mp3")) calls++;});
  const peaceful=data.settings.peaceful;
  const count=Math.min(24,Number(process.env.CAMP_TRIPS||13));
  const fast=!!process.env.CAMP_FAST;
  const press=async key=>{await page.keyboard.press(key);return step(1);};
  const control=id=>tap('.tr-controls [data-field="'+id+'"]');
  try {
    let v=await enter();
    assert.equal(flights(v.career),0);
    await lodge("wing-home");
    await shot("book",false);
    assert.equal(calls,0);
    await layouts("flight-list");
    for(let i=0;i<count;i++) {
      const id=Math.min(i,12),show=!fast && [0,1,3,6,9,11,12].includes(i);
      const baseline=v;
      v=await waitStart("fly-"+(firstFlight+id));
      assert.equal(v.phase,"soar");
      const run=()=>startRun(v.career,peaceful,calm);
      const r=run();
      if(show||!i) await shot(i+"view");
      if(!i) await layouts("view");
      const n=r.def.count;
      for(let j=0;j<n;j++) {
        const p=run(),side=p.clue.right;
        assert.equal(p.a.signs,j);
        if(!fast) assert.deepEqual(await page.evaluate(checkLayout),[]);
        if(i===1&&!j) {
          v=await field("help");
          assert.equal(v.career.outing.tips,1);
          await shot("hint");
        }
        if(i===2&&!j) {
          v=await control("trace"+((side+2)%3));
          v=await step(23);
          assert.equal(v.career.outing.mistakes,1);
        }
        if(p.clue.plume) {
          if(show) await shot(i+"bonus");
          if(!i) await layouts("plume");
          v=i%2?await press("f"):await control("plume");
          v=await step(19);
          assert.equal(v.career.outing.plume,true);
          if(!i&&!fast) {
            await save("feather");await enter();
            v=await waitStart("resume");
            assert.ok(v.career.outing.plume);
          }
        }
        if(i===0&&j===0) v=await tap('.rf-pin[data-field="trace'+side+'"]');
        else if(i%2) v=await press("Digit"+(1+side));
        else v=await control("trace"+side);
        if(show && !j && !calm) {await step(5);await shot(i+"glide");}
        v=await step({until:"signs",count:j+1});
        if(show && v.phase==="swoop" && j+1===n) {
          await step(6);await shot(i+"dive");
        }
        if(v.phase==="swoop") v=await step({until:j+1===n?"quarry":"soar"});
        assert.equal(v.career.outing.signs,j+1);
        assert.equal(v.phase,j+1===n?"quarry":"soar");
      }
      if(show) await shot(i+"seen");
      if(!i) await layouts("gear-choice");
      if(!i) assert.equal(calls,process.env.CAMP_MUTE?0:fast?1:2);
      const hunt=!peaceful&&i%2===1;
      assert.equal(await page.locator('.trail-hud [data-field="hunt"]').count(),Number(!peaceful));
      v=await control(hunt?"hunt":"look");
      assert.equal(v.phase,"approach");
      if(i===1&&!fast) {
        await save("approach");await enter();v=await waitStart("resume");
        assert.equal(v.phase,"approach");
        assert.equal(run().def.task,hunt?"hunt":"look");
      }
      if(show) await shot(i+"walk");
      await field("move"+run().wind);
      v=await step({until:"hide"});
      assert.equal(v.phase,"hide");
      if(show) await shot(i+"hide");
      await field("take");v=await step(6);
      assert.equal(v.phase,"sight");
      if(show) await shot(i+"aim");
      if(!calm) {await field("steady");await step({until:"green"});}
      if(!calm && !i) {
        // Keep the finger on the button until the needle has left the band.
        // Check both real touch delivery and cancellation before releasing.
        await step({until:"held"});
        assert.equal(await page.locator(".tr-focus.held").count(),1);
        if(!fast) await shot("steady");
        const node=page.locator(".tr-action[data-field=fire]");
        const box=await node.boundingBox();
        const mouse={x:box.x+box.width/2,y:box.y+box.height/2};
        if(browser.browserType().name()==="chromium") {
          const cdp=await page.context().newCDPSession(page);
          const dispatch=(type,down)=>cdp.send("Input.dispatchTouchEvent",{type,touchPoints:down?[{...mouse,id:11}]:[]});
          const starts=await page.evaluate(()=>window.touches.touchstart);
          await dispatch("touchStart",true);await dispatch("touchCancel",false);
          await page.waitForFunction(n=>window.touches.touchstart>n && !!window.touches.touchcancel,starts);
          assert.equal((await step(1)).phase,"sight");
          await dispatch("touchStart",true);
          await page.waitForFunction(n=>window.touches.touchstart>n+1,starts);
          v=await step({until:"off-target"});
          assert.equal(v.phase,"sight");
          assert.equal(await page.locator(".tr-action.on-target").count(),0);
          await dispatch("touchEnd",false);
          await page.locator('.trail-hud[data-phase=finish]').waitFor({timeout:2600});
          await cdp.detach();
        } else {
          await page.mouse.move(mouse.x,mouse.y);await page.mouse.down();
          v=await step({until:"off-target"});
          assert.equal(await page.locator(".tr-action.on-target").count(),0);
          await page.mouse.up();
        }
        console.log("Shutter held past target");
      } else await field(calm?"cell"+frameCell(r):"fire");
      await step("draw");v=await step(12);
      if(show||!i) await shot(i+"result",false);
      assert.equal(v.sheet,"trail-book");assert.equal(v.career.outing,null);
      const stars=i===1||i===2?2:3;
      assert.equal(flights(v.career),Math.min(i+1,12));
      if(i<12) assert.equal(v.career.flight.stars[i],stars);
      assert.equal(v.career.flight.round,Math.max(0,i-11));
      const fee=flightFee(r.def,stars,0);
      assert.equal(v.career.marks,baseline.career.marks+fee.marks);
      assert.ok(v.coins>=baseline.coins+fee.coins);
      assert.equal(await page.locator(".tr-print canvas").count(),Number(!hunt));
      console.log("Flight",i,r.def.kind,hunt?"hunt":"photo",stars,"stars",v.coins,"coins");
      if(!i&&group.dir) {
        const download=page.waitForEvent("download");
        await lodge("print");
        const file=await download;assert.match(file.suggestedFilename(),/hare.*png$/);
        await file.saveAs(join(group.dir,"hare.png"));
      }
      if(!i) await layouts("result");
      if([0,2,5,8,11].includes(i)) await save("end"+i);
      await lodge("wing-home");
    }
    const final=await save("all");
    const again=await enter();
    assert.equal(final.coins,again.coins);
    assert.deepEqual(final.career.flight,again.career.flight);
    await lodge("herd-home");
    v=await waitStart("drive-60");
    assert.equal(v.phase,"herding");await shot("herd");
    console.log("Raven",count,"flights",group.viewCount,"layouts",calm?"reduced":"regular");
    assert.deepEqual(errors,[]);
  } catch(e) {
    console.error(errors.slice(0,6));
    console.error((await page.locator("body").innerText()).slice(-415));
    if(group.dir) await page.screenshot({path:join(group.dir,"error.png")});
    throw e;
  } finally {await page.close();}
}
