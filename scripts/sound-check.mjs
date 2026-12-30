// Production audio: collect calls made by the real AudioContext. Do not
// replace the decoder or the scheduler with a fixture.
import assert from "node:assert/strict";
import {soundSets} from "../src/js/audio-bank.js";

export async function checkSounds(browser,url,errors) {
  const test=async mode=>{
    const muted=mode==="muted";
    const requests=[];
    const page=await browser.newPage({locale:"ru-RU",viewport:{width:390,height:844},
      deviceScaleFactor:.59,hasTouch:true,isMobile:browser.browserType().name()!=="firefox"});
    page.setDefaultTimeout(97000);
    page.on("pageerror",e=>errors.push(e.message));
    page.on("request",r=>{
      if(r.url().includes("/assets/audio/")) requests.push(r.url().split("/").at(-1));
    });
    const broken=mode==="missing",compat=mode==="compat",resume=mode==="reconnect";
    let dropped=0;
    if(broken || resume) await page.route("**/assets/audio/woods-*.bin",route=>{
      if(dropped<(resume?2:1)) {dropped++;return route.fulfill({status:503,body:"unavailable"});}
      return route.continue();
    });
    await page.addInitScript(compat=>{
      if(compat) {
        const can=HTMLMediaElement.prototype.canPlayType;
        HTMLMediaElement.prototype.canPlayType=function(mime) {
          if(mime.includes("ogg")) return "";
          return can.call(this,mime);
        };
      }
      const state=window.probe={active:0,peak:0,started:0,good:0,bad:0,on:[],durations:[]};
      const proto=(window.AudioContext||window.webkitAudioContext).prototype;
      const decode=proto.decodeAudioData;
      proto.decodeAudioData=function(...args) {
        state.active++;
        state.peak=Math.max(state.peak,state.active);
        const result=decode.apply(this,args);
        result.then(buf=>{
          state.active--;state.good++;state.durations.push(buf.duration);
        },()=>{state.active--;state.bad++;});
        return result;
      };
      const start=AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start=function(...args) {
        state.started++;
        if(this.loop && this.buffer) state.on.push(this.buffer.duration);
        return start.apply(this,args);
      };
    },compat);
    try {
      await page.goto(url);
      const hero=page.locator(".hcard[data-hero=forester]");
      await hero.waitFor();
      assert.deepEqual(requests,[]);
      await hero.tap();
      await page.locator(".front45-confirm").tap();
      await page.locator(".letter-intro").waitFor();
      if(muted) {
        await page.locator("[data-k=settings]").tap();
        const toggle=(key,enabled)=>page.locator('[data-k=settings-sheet] [data-a="'+key+'"][data-v="'+Number(enabled)+'"]').tap();
        await toggle("sound",false);
        await toggle("music",false);
        await page.waitForFunction(()=>{
          const save=JSON.parse(localStorage.getItem("lesnoy-lager-save"));
          return save && !save.settings.sound && !save.settings.music;
        });
        await page.reload();
        await page.locator("#boot").waitFor({state:"detached"});
        requests.length=0;
        await page.locator("[data-k=settings]").tap();
        await page.locator("[data-k=settings-sheet]").waitFor();
        assert.deepEqual(requests,[]);
        assert.equal(await page.evaluate(()=>window.probe.good),0);
        await toggle("sound",true);
        await page.waitForFunction(()=>window.probe.good===54);
        assert.equal(requests.length,2);
        assert.ok(requests.every(url=>url.endsWith(".bin")));
        await toggle("music",true);
        await page.waitForFunction(()=>window.probe.good===55);
        await toggle("sound",false);
        await toggle("sound",true);
        await page.locator("[data-k=settings-sheet] [data-k=close]").tap();
      }
      const clips=1+Object.values(soundSets).flat().length;
      if(resume) {
        await page.waitForFunction(count=>window.probe.good===count,clips-soundSets.woods.length);
        await page.waitForTimeout(350);
        assert.equal(dropped,2);
        assert.equal(requests.length,4);
        await page.evaluate(()=>window.dispatchEvent(new Event("online")));
      }
      await page.waitForFunction(count=>window.probe.good===count && window.probe.on.length>=3,clips);
      const before=await page.evaluate(()=>window.probe);
      assert.equal(before.good,clips);
      assert.ok(before.durations.every(n=>Number.isFinite(n)&&n>.005));
      assert.ok(before.peak<=3);
      assert.equal(dropped,resume?2:broken?1:0);
      assert.equal(requests.length,3+dropped);
      assert.equal(new Set(requests).size,requests.length-Number(resume));
      if(compat) assert.ok(requests.every(file=>file.includes("mp3")));
      await page.locator(".camp-journal-button").tap();
      await page.locator(".camp-journal-sheet").waitFor();
      await page.waitForFunction(n=>window.probe.started>n,before.started);
      assert.deepEqual(errors,[]);
      console.log("Sounds",mode,requests.join(", "),before.good,"decoded, peak",before.peak,"loops",before.on.length);
    } catch(e) {
      console.error(mode,requests,await page.evaluate(()=>window.probe).catch(()=>null));
      throw e;
    } finally {await page.close();}
  };
  for(const mode of (process.env.CAMP_CODECS||"native compat missing reconnect muted").split(" ")) await test(mode);
}
