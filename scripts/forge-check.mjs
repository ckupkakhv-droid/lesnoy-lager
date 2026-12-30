// Start on the pier with only the original adit. Use real timber-sale
// earnings to hire the crew, build the hamlet and upgrade the shaft.
import {installDriver} from "./driver.mjs";
import {tradeTrial} from "./fleet-check.mjs";
import {furnacePrice,castings} from "../src/js/ironworks.js";
import {join} from "node:path";
import {readFile,writeFile,mkdir} from "node:fs/promises";
import assert from "node:assert/strict";

export async function checkForge(browser,url,errors) {
  const dir=process.env.CAMP_SHOTS,calm=!!process.env.CAMP_CALM;
  const en=(process.env.CAMP_LOCALE||"ru").startsWith("en");
  const data=JSON.parse(await readFile(join(process.env.CAMP_SAVES,"finished.json"),"utf8"));
  assert.equal(data.estate.coast160.largest,10000);
  assert.equal(data.estate.mine184.phase,1);
  data.settings.lang=en?"en":"ru";
  if(dir) await mkdir(dir,{recursive:true});
  const page=await browser.newPage({locale:en?"en-US":"ru-RU",viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:.91,reducedMotion:calm?"reduce":"no-preference"});
  page.setDefaultTimeout(156000);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
  await page.addInitScript(raw=>{
    if(!sessionStorage.getItem("mining")) {
      localStorage.setItem("lesnoy-lager-save",JSON.stringify(raw));
      sessionStorage.setItem("mining","1");
    }
    const updated=JSON.parse(localStorage.getItem("lesnoy-lager-save")).updated;
    Date.now=()=>updated;
  },data);
  await installDriver(page,888,tradeTrial,process.env.CAMP_QUALITY||"low");
  const step=arg=>page.evaluate(arg=>window.campDriver(arg),arg);
  const mine=()=>step("mine");
  const shot=id=>dir && page.screenshot({path:join(dir,id+".png"),scale:"css"});
  const open=async()=>{
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    await page.evaluate(()=>document.fonts.ready);
    return step("start");
  };
  const draw=async id=>{
    await step("draw");
    const v=await mine();
    if(v.forge) {
      assert.ok(v.obstacle && v.visible);
      assert.ok(v.calls<155 && v.triangles<130000);
    }
    console.log(id,v.phase,v.level,v.store,v.forge?.job||v.forge?.last,v.triangles,v.calls);
    await shot(id);
    return v;
  };
  const save=async (id,load=false)=>{
    await step("save");
    const v=await mine();
    const raw=await page.evaluate(()=>localStorage.getItem("lesnoy-lager-save"));
    if(dir) await writeFile(join(dir,id+".json"),raw);
    if(load) {
      await open();
      const q=await mine();
      assert.equal(q.cash,v.cash);
      assert.equal(q.forge?.job,v.forge?.job);
      assert.equal(q.forge?.last,v.forge?.last);
      if(q.forge?.job) assert.ok(q.forge.left<=v.forge.left && v.forge.left-q.forge.left<1);
    }
    return v;
  };
  let input="",clicks=0;
  const press=async id=>{
    input=id;
    const css=/^[a-z]/.test(id)?'[data-sea="'+id+'"]':id;
    await page.locator(css+":visible").first().tap({timeout:14000});
    clicks++;return step(3);
  };
  const unlock=async()=>{
    for(let i=0;i<5 && (await mine()).sheet==="unlock195";i++) await press(".unlock195-later");
  };
  const menu=async pane=>{
    await unlock();
    const v=await mine();
    if(v.sheet==="mine184") await press(".mine184-sheet .close");
    if((await mine()).sheet!=="expedition") await press(".sea-log");
    return press("tab-"+pane);
  };
  const office=async()=>{
    await menu("sites");
    await press("mine-desk");
    assert.equal((await mine()).sheet,"mine184");
  };
  const upgrade=async(key,total)=>{
    await menu("sites");
    let v=await press("build-"+key);
    if(v.sheet==="expedition" && await page.locator(".sea-confirm").count()) v=await press("build-"+key);
    assert.ok(!v.sheet || v.sheet==="unlock195");
    await step({wait:total+.6});
    await step(8);
    await unlock();
    const current=await mine();
    console.log(key,current.phase,current.level,current.miners,current.store);
    return current;
  };
  const panel=async()=>{
    await menu("workshop");
    await press("tab-forge");
    assert.ok(await page.locator(".forge-header").isVisible());
  };
  const view=async(width,height)=>{
    await page.setViewportSize({width,height});
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height]);
    await step("resize");
    await step(2);
  };
  const forgeLoad=async key=>{
    await unlock();
    const d=castings[key],before=await mine();
    await panel();
    const button=page.locator('[data-sea="pour-'+key+'"]');
    assert.ok(await button.isEnabled(),key+" "+JSON.stringify(before.store));
    await press("pour-"+key);
    const v=await mine();
    assert.equal(v.forge.job,key);
    for(const resource of ["iron","coal","metal"]) assert.ok(v.store[resource]>=before.store[resource]-d[resource]);
    assert.equal(v.active,!calm);
    if(calm) await press("inspect-forge");
    await step({wait:d.time*.4});
    if(key==="drum") await view(844,390);
    const drawing=await draw(key);
    assert.equal(drawing.crucible,!calm);
    assert.ok(drawing.product.endsWith(key));
    if(key==="brace" || key==="rings") {
      await save(key+"-pour",true);
      await panel();
      await press("inspect-forge");
      assert.equal((await mine()).forge.job,key);
    }
    await step({wait:d.time*.76});
    const done=await draw(key+"-done");
    assert.equal(done.forge.job,"");
    assert.equal(done.crucible,false);
    if(d.price) {
      assert.equal(done.cash,before.cash+d.price);
      assert.equal(done.forge.sold,before.forge.sold+1);
    } else {
      assert.ok(done.forge[key]);
      assert.equal(done.cash,before.cash);
    }
    await press(".sea-manifest-open");
    assert.ok(await page.locator(".forge-header").isVisible());
    if(!d.price) assert.equal(await button.count(),0);
    if(key==="drum") await view(390,844);
    await press(".sea-sheet .close");
    await unlock();
  };
  try {
    const first=await open();
    await panel();
    assert.ok(await page.locator('[data-sea="build-furnace"]').isDisabled());
    await press("go-mine");
    await step(12);
    await unlock();
    assert.ok((await mine()).near);
    assert.equal((await upgrade("mine",18)).phase,2);
    await office();
    await press("[data-mine184=hire]");
    await unlock();
    if((await mine()).sheet!=="mine184") await office();
    await press("[data-mine184=hire]");
    assert.equal((await mine()).miners,2);
    await press("[data-mine184=forge]");
    await step(7);
    await shot("plan");
    await press("build-furnace");
    const works=await mine();
    assert.ok(works.forge.installed);
    assert.equal(works.cash,first.cash-furnacePrice);
    assert.equal(works.spent,first.spent+furnacePrice);
    assert.equal(works.oldSmelter,false);
    await press("inspect-forge");
    await draw("furnace");
    await press(".sea-view > button:not(.sea-manifest-open)");
    await step({wait:98});
    await save("hamlet");
    await panel();
    for(const [width,height] of [[390,844],[320,568],[568,320],[844,390],[1280,720],[360,640]]) {
      await view(width,height);
      const trouble=await page.locator(".sea-body").evaluate(body=>[body,...body.querySelectorAll("article,p,button,.forge-inventory")]
        .filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>[el.className,el.clientWidth,el.scrollWidth]));
      await shot("panel-"+width);
      assert.deepEqual(trouble,[],width+"×"+height);
    }
    await view(390,844);
    await press(".sea-sheet .close");
    await forgeLoad("brace");
    assert.equal((await upgrade("mine",24)).phase,3);
    assert.equal((await upgrade("yard",15)).level,1);
    assert.equal((await upgrade("yard",22)).level,2);
    await office();
    await press("[data-m-yard]>summary");
    for(let tier=1;tier<=2;tier++) {
      assert.equal((await mine()).gate,"ok");
      await press("[data-mine184=shaftUp]");
      assert.equal((await mine()).shaft,tier);
    }
    assert.ok((await mine()).deep);
    await press(".mine184-sheet .close");
    await step({wait:220});
    await step(9);
    await unlock();
    await save("depth",true);
    await draw("yard");
    await forgeLoad("drum");
    await step({wait:194});
    await forgeLoad("axle");
    await step({wait:124});
    await forgeLoad("rings");
    await save("outfitted",true);
    await step({wait:70});
    const last=await mine();
    assert.equal(last.cash,first.cash-furnacePrice+castings.rings.price);
    assert.equal(last.forge.sold,1);
    assert.ok(last.forge.axle&&last.forge.brace&&last.forge.drum&&last.deep);
    assert.equal(last.oldSmelter,false);
    await panel();
    await shot("products");
    await press("go-port");
    await step(10);
    await save("harbor");
    await menu("workshop");
    await shot("outfitted");
    await press("tab-forge");
    assert.equal(await page.locator('[data-sea="pour-rings"]').count(),0);
    assert.deepEqual(errors,[]);
    console.log("Foundry, four products, mining and reloading",clicks,"taps",last.cash,last.forge);
  } catch(e) {
    console.error("At",input,errors,JSON.stringify(await mine().catch(e=>e.message)).slice(0,727));
    console.error((await page.locator("body").innerText()).slice(-468));
    await shot("failure");throw e;
  } finally {await page.close();}
}
