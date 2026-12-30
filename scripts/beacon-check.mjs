// Start on the earned, fully developed dock. Drive only actual controls.
// Check a bounded run on both sides of reload and a handover at sea.
import {installDriver} from "./driver.mjs";
import {join} from "node:path";
import {readFile,writeFile,mkdir} from "node:fs/promises";
import assert from "node:assert/strict";

export async function checkBeacon(browser,url,errors) {
  const dir=process.env.CAMP_SHOTS;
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
  await installDriver(page,888,beaconTrial,process.env.CAMP_QUALITY||"low");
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
    assert.equal(initial.qty,0);
    const draw=async id=>{
      const v=await step(process.env.CAMP_PROFILE?"stats":"draw");
      console.log(id,JSON.stringify(v));
      await shot(id);
      assert.equal(v.camera,"beacon");
      assert.equal(v.x,initial.x);
      assert.equal(v.z,initial.z);
      assert.ok(v.top<=.83 && v.bottom>=-.86);
      assert.ok(v.calls<120 && v.triangles<90000);
      return v;
    };
    await menu("workshop");
    await press("observe-beacon");
    await step("day");
    await draw("day");
    await press(".sea-manifest-open");
    assert.ok(await page.locator(".sea-beacon").isVisible());
    await press("series-3");
    await shot("selection");
    let v=await press("auto-200");
    assert.equal(v.left,3);
    const expected=await page.locator(".sea-forecast").innerText();
    assert.ok(expected.replace(/[^\d]/g,"").includes("600126012600"),expected);
    await shot("confirmed");
    await press("observe-beacon");
    await step("night");
    const first=await draw("night");
    await step(16);
    const second=await draw("late");
    assert.equal(first.dx===second.dx,calm);
    assert.ok(first.beam && second.beam);
    for(const [w,h] of [[320,568],[568,320],[844,390],[740,600],[768,1024],[1280,720]]) {
      await resize(w,h);
      await draw("view-"+w);
      await press(".sea-manifest-open");
      const bad=await page.evaluate(()=>[...document.querySelectorAll(".sea-beacon,.sea-beacon button")].filter(
        el=>el.scrollWidth>el.clientWidth+1).map(el=>el.className));
      assert.deepEqual(bad,[]);
      await press("observe-beacon");
    }
    await resize(390,844);
    await press(".sea-view>button");
    v=await step({wait:60,done:9});
    assert.equal(v.done,9);
    assert.equal(v.left,2);
    v=await step({wait:60,sailing:true});
    assert.ok(v.underway);
    assert.equal(v.done,9);
    v=await save("second");
    v=await open();
    assert.ok(v.underway);
    assert.equal(v.left,2);
    v=await step({wait:174});
    assert.equal(v.done,11);
    assert.equal(v.repeat,0);
    assert.equal(v.qty,0);
    assert.equal(v.cash-initial.cash,1260);
    assert.equal(v.shipped-initial.shipped,600);
    assert.equal(v.gross-initial.gross,12600);
    await menu("ships");
    await press("series-5");
    await press("auto-48");
    v=await step({wait:40,sailing:true});
    assert.equal(v.left,5);
    v=await press("auto-0");
    assert.equal(v.phase,"sailing");
    await press("series-1");
    v=await press("auto-48");
    assert.equal(v.left,1);
    assert.ok(!v.underway);
    await shot("handover");
    v=await step({wait:45,done:12});
    assert.equal(v.left,1);
    assert.equal(v.done,12);
    v=await step({wait:180});
    assert.equal(v.done,13);
    assert.equal(v.qty,0);
    assert.equal(v.repeat,0);
    assert.equal(v.cash-initial.cash,1440);
    assert.equal(v.shipped-initial.shipped,696);
    assert.equal(v.gross-initial.gross,14600);
    assert.deepEqual(errors,[]);
    console.log("Three automatic contracts, one crossing, one replacement contract. No duplicate voyages.",clicks,"taps.");
  } catch(e) {
    console.error("At",input,JSON.stringify(await step(0).catch(e=>e.message)).slice(0,840));
    console.error(errors.slice(0,3));
    await shot("failure");throw e;
  } finally {await page.close();}
}

function beaconTrial(mode) {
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
  if(mode==="save") M();
  if(mode==="stats") {
    const seen={};
    const draw=r.renderBufferDirect;
    r.renderBufferDirect=function(camera,scene,geometry,mat,mesh,group) {
      const was=r.info.render.triangles;
      const out=draw.call(this,camera,scene,geometry,mat,mesh,group);
      const name=mesh.name||mesh.parent?.name||"anon";
      seen[name]=(seen[name]||0)+(r.info.render.triangles-was);
      return out;
    };
    window.seen=seen;
    window.statsOff=()=>{r.renderBufferDirect=draw;};
  }
  if(mode==="draw" || mode==="stats") {
    h.nextDrawAt=0;r.render=window.drawLight;It(W+34);
    const gl=r.getContext();
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
    if(gl.isContextLost() || gl.getError()!==gl.NO_ERROR) throw Error("Bad frame");
    r.render=()=>{};
    if(mode==="stats") window.statsOff();
  }
  const v=h.campPortView160,s=n.expedition;
  const {x,z}=n.world.hero,pt=new T();
  const project=y=>{
    v.beacon.root.getWorldPosition(pt);
    pt.y=y;
    return +pt.project(h.camera).y.toFixed(3);
  };
  return {x,z,sheet:b.sheetKind,camera:n.seaView.site,dx:v.sea.material.uniforms.bearing.value.x,
    beam:v.beacon.beam.visible,top:project(11.25),bottom:project(0),triangles:r.info.render.triangles,calls:r.info.render.calls,
    cash:n.mine184.cash,repeat:s.repeat,left:s.repeatLeft,underway:s.repeatSailing,qty:port.order?.qty||0,
    phase:port.ship.phase,done:port.done,shipped:port.shipped,gross:port.gross,
    seen:mode==="stats"?Object.entries(window.seen).sort((a,b)=>b[1]-a[1]).slice(0,8):undefined};
}
