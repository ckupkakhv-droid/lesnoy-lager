// Real, earned saves from the 20-trip check. Move the Goblin by tapping
// the visible sites. Accept no supplies, album photos or gear by injection.
import {installDriver} from "./driver.mjs";
import {join} from "node:path";
import {mkdir,readFile,writeFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {startRun} from "../src/js/hunt/field.js";
import {restoreTrail} from "../src/js/trail-state.js";
import {folderSize} from "../src/js/hunt/hut-state.js";
import {trial,checkLayout} from "./trail-check.mjs";
export async function checkRefuge(browser,url,errors) {
  const en=(process.env.CAMP_LOCALE||"ru").startsWith("en"),calm=!!process.env.CAMP_CALM;
  const dir=process.env.CAMP_SHOTS;
  if(dir) await mkdir(dir,{recursive:true});
  const data=JSON.parse(await readFile(join(process.env.CAMP_SAVES,"trip19.json"),"utf8"));
  assert.equal(data.hero,"goblin");
  data.settings.lang=en?"en":"ru";
  data.settings.peaceful=!!process.env.CAMP_PEACE;
  assert.equal(data.estate.trailCareer.trips,20);
  const page=await browser.newPage({locale:en?"en-US":"ru-RU",viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:.9,reducedMotion:calm?"reduce":"no-preference"});
  page.setDefaultTimeout(58000);
  page.on("pageerror",e=>{errors.push(e.message);console.error("Page",e.stack?.slice(0,440));});
  page.on("response",res=>{if(res.status()>=400) errors.push(res.status()+" "+res.url());});
  page.on("console",m=>{if(m.type()==="error") {console.error(m.text().slice(0,420));errors.push(m.text());}
    if(m.type()==="warning"&&m.text().includes("Trail")) console.warn(m.text());});
  await page.addInitScript(saved=>{
    if(!sessionStorage.getItem("trial")) {
      localStorage.setItem("lesnoy-lager-save",JSON.stringify(saved));
      sessionStorage.setItem("trial","true");
    }
    Date.now=()=>JSON.parse(localStorage.getItem("lesnoy-lager-save")).updated;
  },data);
  await installDriver(page,888,trial,process.env.CAMP_QUALITY||"low");
  const step=value=>page.evaluate(v=>window.campDriver(v),value);
  const tap=async selector=>{
    await page.locator(selector+":visible").first().tap({timeout:10000});
    return step(1);
  };
  const lodge=id=>tap('[data-trail="'+id+'"]');
  const field=id=>tap('.trail-hud [data-field="'+id+'"]:not(.tr-pin)');
  const shot=async(name,draw=true)=>{
    if(!dir) return;
    if(draw) {
      const current=await step("draw");
      console.log("Frame",name,current.triangles,current.calls,current.phase);
    }
    await page.screenshot({path:join(dir,name+".png"),scale:"css",animations:"disabled"});
  };
  const save=async name=>{
    const s=await step("save");
    if(dir) await writeFile(join(dir,name+".json"),await page.evaluate(()=>localStorage.getItem("lesnoy-lager-save")));
    return s;
  };
  const enter=async()=>{
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    await page.evaluate(()=>document.fonts.ready);
    const started=await step("start");
    await tap(".camp-journal-button");
    await tap("[data-cj=tracker]");
    await page.locator(".tr-book").waitFor({timeout:13000});
    return started;
  };
  const waitStart=async button=>{
    await lodge(button);
    await page.locator(".trail-hud:visible").waitFor({timeout:15000});
    return step(3);
  };
  // The driver normally pauses between frames while a finger is down.
  // Keep the button alive through multiple frames, including a complete
  // redraw, as a user would need when playing at the device's refresh rate.
  const steady=async id=>{
    const button=await page.locator(".tr-controls "+id).first().elementHandle();
    assert.ok(button,id);
    await step(4);
    await step("draw");
    assert.ok(await button.evaluate(node=>node.isConnected),id+" was replaced mid-tap");
    await button.dispose();
  };
  let views=0;
  const sizes=[[320,568],[568,320],[667,375],[844,390],[740,600],[768,1024],[1280,720],[390,844]];
  const layouts=async id=>{
    if(!process.env.CAMP_LAYOUT) return;
    for(const [width,height] of sizes) {
      await page.setViewportSize({width,height});
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      await step(1);
      const issues=await page.evaluate(checkLayout);
      if(issues.length || [320,568,1280].includes(width)) {
        const name=id+"-"+width;
        await shot(name,width!==320 && (await step(1)).active);
      }
      assert.deepEqual(issues,[],id+" "+width+"x"+height+": "+JSON.stringify(issues));
      views++;
    }
  };
  const count=Number(process.env.CAMP_TRIPS||4);
  try {
    let v=await enter();
    console.log("Initial",v.hero,v.coins,v.career.trips);
    await shot("board",false);
    await lodge("hut-home");await shot("hut",false);await layouts("hut");
    await lodge("hut-stock");await shot("pantry",false);await layouts("stock");
    const before=await step("inventory");
    if(before.drops.length) {
      await lodge("stow");
      const next=await step("inventory");
      const amount=next.career.hut.stock.reduce((x,y)=>x+y);
      assert.equal(before.drops.length-next.drops.length,amount);assert.ok(amount>0);
      assert.deepEqual(before.items,next.items);
      assert.deepEqual(next.travois,before.travois);
      const trade=page.locator('[data-trail^="swap-"]:enabled').first();
      const quote=await trade.getAttribute("data-trail");
      await lodge(quote);const loaded=await save("barter");
      assert.equal(loaded.career.hut.supplies,1);
      await shot("extra",false);
      v=await enter();
      assert.deepEqual(v.career.hut,loaded.career.hut);
    }
    await lodge("hut-home");
    for(let i=0;i<count;i++) {
      const zone=i<4?i:3;
      v=await waitStart("patrol-"+zone);
      assert.equal(v.phase,"survey");
      const r=startRun(restoreTrail(v.career),false,calm);
      const camera=r.rightSite;
      if(i<4) await shot(i+"walk");
      if(i===0) {
        await steady(".tr-clue");
        await layouts("survey");
      }
      for(const site of [1,2,0]) {
        await field("check"+site);
        v=await step(19);
        assert.ok(v.career.outing.mask & 1<<site);
        if(i===0 && site===1) {
          await shot("notebook");
          const checkpoint=await save("clue");
          const ret=await enter();
          assert.deepEqual(ret.career.outing,checkpoint.career.outing);
          v=await waitStart("resume");
          assert.equal(v.phase,"survey");
        }
      }
      assert.equal(v.phase,"choose");
      if(i<4) await shot(i+"choose");
      if(i===0) {
        await steady(".tr-clue");
        await layouts("choose");
        await field("check"+((camera+1)%3));
        v=await step(19);assert.equal(v.career.outing.misses,1);
      }
      await field("check"+camera);
      v=await step(19);assert.equal(v.phase,"post");
      if(i<4) await shot(i+"stand");
      if(i===0) {
        await layouts("post");await field("exit");await shot("resume",false);
        v=await waitStart("resume");assert.equal(v.phase,"post");
      }
      await field("lens");v=await step(6);
      assert.equal(v.phase,"framing");
      if(i<4) await shot(i+"tilt");
      if(i===0) {
        await steady(".tr-dial");
        await layouts("framing");
        await field("photo");v=await step(6);assert.equal(v.career.outing.misses,2);
      }
      for(let k=0;k<Math.abs(r.bearing);k++) await field(r.bearing<0?"left":"right");
      await field(r.scale<r.zoom?"farther":"closer");
      await step(7);
      if(i<4) await shot(i+"posed");
      // The clock stops at 136 ms after the shutter. Draw the next real
      // WebGL frame (251 ms) before the game copies it to the photo canvas.
      await field("photo");
      await step("draw");
      if(i<4 || (i+1)===count) await shot(i+"photo",false);
      v=await step(7);
      assert.equal(v.active,false);
      assert.equal(v.career.outing,null);
      assert.equal(folderSize(v.career.hut),Math.min(21,i+1));
      assert.ok(v.career.hut.album.filter(Boolean).every(it=>it.photo.startsWith("data:image/jpeg;base64,")));
      console.log("Encounter",i,zone,r.def.kind,r.def.variant,v.career.hut.supplies,v.coins);
      if(i<4 || (i+1)===count) await shot(i+"result",false);
      if(i===0) await layouts("prize");
      await lodge("hut-build");
      if(i===0) {await shot("build",false);await layouts("build");}
      for(const name of ["sled","bridge","blind","feeder"]) {
        const offer=page.locator('[data-trail^="work-'+name+'-"]:enabled').first();
        if(await offer.count()) {
          const key=await offer.getAttribute("data-trail");
          const state=await lodge(key);
          assert.equal(state.career.hut[name],Number(key.split("-")[2])+1);
        }
      }
      await lodge("hut-home");
    }
    await shot("built",false);await lodge("hut-album");
    await page.evaluate(()=>Promise.all([...document.querySelectorAll(".hut-roll img")].map(x=>x.decode())));
    await shot("album",false);await layouts("album");
    const saved=await save("completed");
    v=await enter();
    assert.deepEqual(v.career.hut,saved.career.hut);
    assert.ok(JSON.stringify(v.career.hut).length<=261000);
    await lodge("hut-home");await lodge("hut-album");
    const detail=await page.evaluate(async()=>{
      const c=document.createElement("canvas");
      const ctx=c.getContext("2d");
      c.width=c.height=64;
      return Promise.all(Array.from(document.querySelectorAll(".hut-roll img"),async img=>{
        await img.decode();ctx.drawImage(img,0,0,64,64);
        const pixels=ctx.getImageData(0,0,64,64).data;
        const values=new Set();
        for(let i=1;i<pixels.length;i+=4) values.add(pixels[i]);
        return values.size;
      }));
    });
    console.log("Photo tones",detail);
    assert.ok(detail.every(n=>n>48));
    assert.equal(await page.locator(".hut-roll img").count(),Math.min(count,21));
    await tap(".tr-book .close");
    await step(10);
    await shot("camp");
    console.log("Camera checks",views,"trips",count,"data",JSON.stringify(v.career.hut).length);
    assert.deepEqual(errors,[]);
  } catch(e) {
    await shot("error",false);
    console.error((await page.locator("body").innerText()).slice(-520));
    throw e;
  } finally {await page.close();}
}
