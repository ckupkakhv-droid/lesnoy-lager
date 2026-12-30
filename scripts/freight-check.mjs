// Continue from --forge, with a working mine. Loading, tipping and payment
// use the production timers, including a reload en route and one after sale.
import {installDriver} from "./driver.mjs";
import {tradeTrial} from "./fleet-check.mjs";
import {quoteFreight} from "../src/js/freight.js";
import {join} from "node:path";
import {readFile,writeFile,mkdir} from "node:fs/promises";
import assert from "node:assert/strict";

export async function checkFreight(browser,url,errors) {
  const dir=process.env.CAMP_SHOTS,calm=!!process.env.CAMP_CALM;
  const en=(process.env.CAMP_LOCALE||"ru").startsWith("en");
  const data=JSON.parse(await readFile(join(process.env.CAMP_SAVES,"outfitted.json"),"utf8"));
  assert.equal(data.estate.mine184.yard.level,2);
  assert.equal(data.estate.mine184.yard.runs,0);
  data.settings.lang=en?"en":"ru";
  if(dir) await mkdir(dir,{recursive:true});
  const page=await browser.newPage({locale:en?"en-US":"ru-RU",viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:.81,reducedMotion:calm?"reduce":"no-preference"});
  page.setDefaultTimeout(130000);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
  await page.addInitScript(saved=>{
    if(!sessionStorage.getItem("miner")) {
      localStorage.setItem("lesnoy-lager-save",JSON.stringify(saved));
      sessionStorage.setItem("miner","1");
    }
    const updated=JSON.parse(localStorage.getItem("lesnoy-lager-save")).updated;
    Date.now=()=>updated;
  },data);
  await installDriver(page,888,tradeTrial,process.env.CAMP_QUALITY||"low");
  const step=arg=>page.evaluate(arg=>window.campDriver(arg),arg);
  const read=()=>step("rail");
  const shot=id=>dir && page.screenshot({path:join(dir,id+".png"),scale:"css"});
  const open=async()=>{
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    await page.evaluate(()=>document.fonts.ready);
    return step("start");
  };
  let input="",clicks=0,top=0;
  const press=async id=>{
    input=id;
    const css=/^[a-z]/.test(id)?'[data-sea="'+id+'"]':id;
    await page.locator(css+":visible").first().tap({timeout:17000});
    clicks++;return step(3);
  };
  const unlock=async()=>{
    for(let i=0;i<5 && (await read()).sheet==="unlock195";i++) await press(".unlock195-later");
  };
  const view=async(w,h)=>{
    await page.setViewportSize({width:w,height:h});
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[w,h]);
    await step("resize");
  };
  const draw=async(id,phase,pos)=>{
    if(phase) await step({railFrame:phase,pos});
    await step("draw");
    const v=await read();
    top=Math.max(top,v.triangles);
    const a=v.train.phase==="load"?v.hoist:v.tilt>0?v.bay:v.pivot;
    console.log(id,v.train.phase,v.train.time.toFixed(1),v.x.toFixed(1),a.slice(0,2).map(n=>n.toFixed(2)).join(" "),
      v.triangles,v.calls,v.trees,v.cars.map(c=>c[2].toFixed(1)).join(" "));
    await shot(id);
    if(process.env.CAMP_COMPARE) {
      const result=await step("rail-cost");
      console.log("Fences",id,JSON.stringify(result));
      assert.equal(result.changes,0);
      assert.ok(result.trimmed[0]<=result.original[0] && result.trimmed[1]<=result.original[1]);
    }
    if(process.env.CAMP_PROFILE && ["idle","pass","loco","onward","flip"].includes(id)) console.log("Profile",id,JSON.stringify(await step("rail-profile")));
    assert.ok(v.active && v.mask && v.depot);
    assert.equal(v.trailer,v.count*4);
    assert.equal(v.engine,4);
    assert.equal(v.trees,0);
    assert.ok(v.calls<175 && v.triangles<164000);
    if(calm) assert.ok(v.cars.every(c=>c.slice(2).every(x=>!x)));
    return v;
  };
  async function checkPath(){
    const result=await step("siding");
    for(const key of ["around","through","returnRoute","ready"])
      assert.ok(result[key].left<.23,key+" "+JSON.stringify(result[key]));
    assert.ok(result.around.nearest>1 && result.around.length>=3);
    assert.ok(result.returnRoute.length>1);
    assert.ok(result.at && result.visible && result.same);
    for(const key of ["blocked","out"]) assert.ok(result[key].z> -101.35);
    console.log("Tap route around the buffers, north trail, warehouse, manual contact and track clearance passed");
    assert.deepEqual(errors,[]);
  }
  const menu=async()=>{
    await unlock();
    if((await read()).sheet!=="expedition") await press(".sea-log");
    await press("tab-sites");
    await press("tab-rail");
  };
  const save=async(id,reload=true)=>{
    await step("save");
    const v=await read();
    const raw=await page.evaluate(()=>localStorage.getItem("lesnoy-lager-save"));
    if(dir) await writeFile(join(dir,id+".json"),raw);
    if(reload){
      await open();
      const q=await read();
      assert.equal(v.cash,q.cash);
      assert.deepEqual(v.bill,q.bill);
      assert.equal(q.train.phase,v.train.phase);
      assert.equal(q.train.coal,v.train.coal);
      assert.equal(q.train.metal,v.train.metal);
      assert.deepEqual(q.sold,v.sold);
    }
  };
  const send=async what=>{
    const before=await read();
    const lot=quoteFreight({yard:{level:2,wagon:before.trucks,train:before.train},haul:{store:before.store}},what);
    assert.ok(lot);
    assert.equal(await page.locator('[data-sea="freight-'+what+'"]').getAttribute("data-token"),lot.key);
    await press("freight-"+what);
    const after=await read();
    assert.equal(after.train.phase,"load");
    assert.equal(after.train.coal,lot.coal);
    assert.equal(after.train.metal,lot.metal);
    assert.equal(after.active,!calm);
    if(calm) await press("train");
    return lot;
  };
  try {
    await open();
    const first=await read();
    assert.ok(first.depot);
    if(process.env.CAMP_SIDING) {await checkPath();return;}
    await menu();
    for(const [w,h] of [[390,844],[320,568],[568,320],[844,390],[1280,720],[360,640]]) {
      await view(w,h);
      await step(2);
      const issues=await page.locator(".sea-body").evaluate(el=>[el,...el.querySelectorAll("article,p,button,.rail-lot,.forge-inventory")]
        .filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>[e.className,e.clientWidth,e.scrollWidth]));
      await shot("quote-"+w);
      assert.deepEqual(issues,[]);
    }
    await view(390,844);
    await press("train");
    await draw("idle");
    await press(".sea-manifest-open");
    await press("mine-desk");
    await press("[data-m-yard]>summary");
    await press("[data-mine184=wagonUp]");
    await press("[data-mine184=wagonUp]");
    assert.equal((await read()).trucks,2);
    await press("[data-mine184=railSend]");
    await step(6);
    await shot("office");
    const a=await send("mixed");
    assert.equal(a.value,216);
    await draw("first","load",.153);
    await draw("second","load",.541);
    await draw("loaded","load",.919);
    await step({wait:.39});
    await draw("departure","out",.077);
    await draw("signal","out",.224);
    await draw("pass","out",.349);
    await save("en-route",true);
    await menu();
    assert.equal(await page.locator(".rail-lot").count(),0);
    await press("train");
    await draw("bridge","out",.483);
    await draw("approach","out",.667);
    await draw("arrived","out",.738);
    const tilt=await draw("tip","out",.824);
    assert.equal(tilt.cash,first.cash);
    assert.equal(!!tilt.cars.find(c=>c[4]),!calm);
    await draw("hopper","out",.887);
    await draw("clear","out",.969);
    await step({wait:.14});
    const paid=await draw("paid");
    assert.equal(paid.train.phase,"return");
    assert.equal(paid.runs,1);
    assert.equal(paid.cash,first.cash+a.value);
    assert.deepEqual(paid.bill,{coal:16,metal:8});
    await draw("rolling","return",.58);
    await save("receipt");
    await step({wait:6});
    await unlock();
    await view(844,390);
    await menu();
    await shot("receipt");
    const b=await send("coal");
    assert.equal(b.value,96);
    await draw("gantry","load",.37);
    await step({wait:3});
    await draw("loco","out",.241);
    await draw("onward","out",.411);
    await draw("flip","out",.839);
    await draw("feed","out",.881);
    await step({wait:4});
    const q=await read();
    assert.equal(q.runs,2);
    assert.equal(q.sold[1],paid.sold[1]);
    await press(".sea-manifest-open");
    await step({wait:16});
    const c=await send("metal");
    assert.equal(c.value,456);
    await step({wait:34});
    const last=await read();
    assert.equal(last.cash,first.cash+768);
    assert.deepEqual(last.sold,[first.sold[0]+40,first.sold[1]+32]);
    await save("finished");
    await checkPath();
    assert.deepEqual(errors,[]);
    console.log("Three freight orders, cash and cargo verified",clicks,"taps",top,"peak",last.cash);
  } catch(e) {
    console.error("At",input,errors.slice(0,2),JSON.stringify(await read().catch(e=>e.message)).slice(0,665));
    console.error((await page.locator("body").innerText()).slice(-305));
    await shot("failure");throw e;
  } finally {await page.close();}
}
