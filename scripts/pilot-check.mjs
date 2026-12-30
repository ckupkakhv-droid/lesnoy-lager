// Commission the pilot with earned dollars, acquire radar while under
// way, check handover at the next departure and reload both contracts.
import {crossingTime,timeLeft} from "../src/js/sea-route.js";
import {tradeRoutes} from "../src/js/voyage.js";
import {installDriver} from "./driver.mjs";
import {join} from "node:path";
import {readFile,writeFile,mkdir} from "node:fs/promises";
import assert from "node:assert/strict";

export async function checkPilot(browser,url,errors) {
  const dir=process.env.CAMP_SHOTS;
  const qty=process.env.CAMP_BULK?10000:500;
  const {seconds,dollars}=tradeRoutes[qty];
  const en=(process.env.CAMP_LOCALE || "ru").startsWith("en"),calm=!!process.env.CAMP_CALM;
  if(dir) await mkdir(dir,{recursive:true});
  const data=JSON.parse(await readFile(join(process.env.CAMP_SAVES,"finished.json"),"utf8"));
  assert.equal(data.estate.coast160.done,8);
  assert.equal(data.estate.expedition.kits.beacon,1);
  data.settings.lang=en?"en":"ru";
  const page=await browser.newPage({locale:en?"en-US":"ru-RU",viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:.94,reducedMotion:calm?"reduce":"no-preference"});
  page.setDefaultTimeout(155000);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
  await page.addInitScript(saved=>{
    if(!sessionStorage.getItem("trade")) {
      localStorage.setItem("lesnoy-lager-save",JSON.stringify(saved));
      sessionStorage.setItem("trade","1");
    }
    const updated=JSON.parse(localStorage.getItem("lesnoy-lager-save")).updated;
    Date.now=()=>updated;
  },data);
  await installDriver(page,888,pilotTrial,process.env.CAMP_QUALITY||"low");
  const step=arg=>page.evaluate(arg=>window.campDriver(arg),arg);
  const shot=id=>dir && page.screenshot({path:join(dir,id+".png"),scale:"css"});
  const save=async id=>{
    const v=await step("save");
    const raw=await page.evaluate(()=>localStorage.getItem("lesnoy-lager-save"));
    if(dir && id) await writeFile(join(dir,id+".json"),raw);
    return v;
  };
  const open=async()=>{
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    await page.evaluate(()=>document.fonts.ready);
    return step("start");
  };
  let input="",clicks=0;
  const press=async id=>{
    input=id;
    const css=/^[a-z]/.test(id)?'[data-sea="'+id+'"]':id;
    const button=page.locator(css+":visible").first();
    await button.tap({timeout:13500});
    ++clicks;
    return step(2);
  };
  const menu=async pane=>{
    const v=await step(0);
    if(v.sheet==="unlock195") await press(".unlock195-later");
    if((await step(0)).sheet!=="expedition") await press(".sea-log");
    return press("tab-"+pane);
  };
  const resize=async(width,height)=>{
    await page.setViewportSize({width,height});
    await step("resize");
    await step(2);
  };
  try {
    const initial=await open();
    assert.equal(initial.kit,0);
    const draw=async id=>{
      const v=await step("draw");
      await shot(id);
      console.log(id,JSON.stringify(v));
      assert.ok(v.pilot);
      assert.equal(v.x,initial.x);
      assert.equal(v.z,initial.z);
      assert.ok(v.calls<110 && v.triangles<92000);
      assert.ok(v.wet && v.visible && v.radar===(v.pilot===2));
      if(v.site==="pilot") {
        assert.ok(!v.outside);
        assert.ok(v.title.includes(en?"Swift":"Стриж"));
      }
      return v;
    };
    const close=".sea-view > button:not(.sea-manifest-open)";
    const swap=()=>press(".sea-manifest-open");
    const on=async()=>{
      await menu("workshop");
      return press("observe-pilot");
    };
    await menu("workshop");
    let v=await press("kit-pilot");
    assert.equal(v.cash,initial.cash-4600);
    assert.equal(v.kit,1);
    await shot("bought");
    await press("observe-pilot");
    await step("day");
    await draw("pilot");
    await resize(720,440);
    await draw("cabin");
    await step("night");
    await draw("light");
    await swap();
    await shot("run");
    for(let i=1;i<=2;i++){
      await menu("ships");
      await press("series-1");
      await press("auto-"+qty);
      v=await step({wait:qty===500?150:1800,sailing:true});
      const budget=1.2+(seconds-1.2-(qty===500?5.9:10.1))/(i===1?1.5:2)+(qty===500?5.9:10.1);
      assert.ok(Math.abs(crossingTime(qty,i)-budget)<1e-8);
      const start=v.time-v.elapsed;
      const cash=v.cash;
      assert.equal(v.qty,qty);
      assert.equal(v.travel,i);
      assert.ok(v.elapsed<1);
      await on();
      v=await draw("sail"+i);
      if(i===1) {
        await press(close);
        await menu("workshop");
        v=await press("kit-pilot");
        assert.equal(v.cash,cash-14000);
        assert.equal(v.kit,2);
        assert.equal(v.travel,1);
        await shot("next");
        await on();
        v=await draw("first-level");
      }
      v=await step({wait:1.824});
      v=await draw("turn"+i);
      await swap();
      assert.equal((await step(0)).site,"");
      v=await draw("duo"+i);
      const lens=page.locator(".sea-lens button");
      assert.equal(await lens.innerText(),en?"Wide":"Общий");
      await lens.tap({timeout:13000});
      assert.equal(await lens.innerText(),en?"Bow":"Нос");
      await swap();
      assert.equal(await lens.isVisible(),false);
      v=await save("pilot"+i);
      const eta=timeLeft({phase:v.phase,elapsed:v.elapsed,pilot:i},qty);
      assert.ok(Math.abs((v.time-start)+eta-budget)<.06);
      const reloaded=await open();
      // Camp uptime is quantized in the common save. The contract stores
      // its exact route coordinate, so discard that one clock rounding.
      const rounding=reloaded.time-v.time-(reloaded.elapsed-v.elapsed)/(1+i*.5);
      assert.ok(Math.abs(rounding)<.051);
      assert.equal(reloaded.cash,v.cash);
      assert.equal(reloaded.travel,i);
      assert.equal(reloaded.kit,2);
      assert.equal(reloaded.done,initial.done+i-1);
      await on();
      await resize(390,844);
      v=await draw("restored"+i);
      if(i===2) {
        for(const [w,h] of [[320,568],[568,320],[667,375],[844,390],[740,600],[768,1024],[1280,720]]) {
          await resize(w,h);
          await draw("view"+w);
        }
      }
      await resize(720,440);
      await step("night");
      v=await step(0);
      const left=timeLeft({phase:v.phase,elapsed:v.elapsed,pilot:i},qty);
      assert.ok(left>3);
      v=await step({wait:left-3});
      assert.equal(v.done,initial.done+i-1);
      assert.equal(v.phase,"sailing");
      assert.equal(v.travel,i);
      assert.ok(v.elapsed>seconds-5.9 && v.elapsed<seconds-.5);
      await draw("quay"+i);
      await swap();
      await draw("crane"+i);
      await swap();
      const actual=await step({untilPaid:5});
      const trip=actual.time-start-rounding;
      console.log("Contract",qty,"logs with pilot",i,"paid after",trip.toFixed(3),"s, expected",budget.toFixed(2));
      assert.ok(trip>=budget-.004 && trip<budget+.045);
      v=await step(1);
      assert.equal(v.done,initial.done+i);
      assert.equal(v.cash,initial.cash-18600+dollars*i);
      assert.equal(v.shipped,initial.shipped+qty*i);
      assert.equal(v.repeat,0);
      assert.equal(v.phase,"return");
      assert.equal(v.travel,i);
      await draw("return"+i);
      v=await step({wait:22});
      assert.equal(v.done,initial.done+i);
      assert.equal(v.phase,"moored");
      assert.equal(v.travel,0);
      v=await draw("idle"+i);
      assert.equal(v.pilot,2);
      await press(close);
    }
    await save("radar");
    assert.deepEqual(errors,[]);
    console.log("Both pilot levels and mixed purchase, reloaded and paid once each.",clicks,"taps.");
  } catch(e) {
    console.error("At",input,JSON.stringify(await step(0).catch(e=>e.message)).slice(0,840));
    console.error(errors.slice(0,3));
    await shot("failure");throw e;
  } finally {await page.close();}
}

function pilotTrial(mode) {
  const r=h.renderer,port=n.port160;
  if(mode==="start"){
    window.drawLight=r.render;
    r.render=()=>{};
    h.snapCamera();
    for(let i=0;i<6;i++) It(W+41);
  }
  if(mode==="resize") h.resize();
  if(mode==="night") n.lightClock190=214;
  if(mode==="day") n.lightClock190=84;
  if(Number.isFinite(mode)) for(let i=0;i<mode;i++) It(W+150);
  if(mode?.wait) {
    for(let i=0;i<mode.wait*30;i++) {
      advanceCampWorld(1/30,idle);
      if(mode.done && port.done>=mode.done || mode.sailing && port.ship.phase==="sailing") break;
    }
    for(let j=0;j<4;j++) It(W+95);
  }
  if(mode?.untilPaid) {
    for(let i=0;i<mode.untilPaid*30 && port.ship.phase==="sailing";i++) advanceCampWorld(1/30,idle);
  }
  if(mode==="save") M();
  if(mode==="draw") {
    h.nextDrawAt=0;r.render=window.drawLight;It(W+34);
    const gl=r.getContext();
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
    if(gl.isContextLost() || gl.getError()!==gl.NO_ERROR) throw Error("Bad frame");
    r.render=()=>{};
  }
  const v=h.campPortView160,s=n.expedition;
  const boat=v?.launch,wet=!!v?.sea.material.uniforms.tender.value.x;
  const {x,z}=n.world.hero;
  const site=n.seaView.site;
  let outside=false;
  if(mode==="draw" && boat?.root.visible) {
    for(const [x,y,z] of [[0,0,2.77],[0,0,-2.712],[1.125,.87,0],[-1.125,.87,0],[0,3.124,-.53]]) {
      const pt=boat.root.localToWorld(new T(x,y,z)).project(h.camera);
      outside||=Math.abs(pt.x)>.994||Math.abs(pt.y)>.948||Math.abs(pt.z)>1;
    }
  }
  return {x,z,sheet:b.sheetKind,site,pilot:port.ship.phase==="moored"?s.kits.pilot:port.ship.pilot,
    wet,visible:!!boat?.root.visible,radar:!!boat?.radar?.visible,outside,title:document.querySelector(".sea-view header strong").textContent,
    triangles:r.info.render.triangles,calls:r.info.render.calls,cash:n.mine184.cash,repeat:s.repeat,kit:s.kits.pilot,
    travel:port.ship.pilot,qty:port.order?.qty||0,phase:port.ship.phase,done:port.done,shipped:port.shipped,
    time:n.time,elapsed:port.ship.elapsed};
}
