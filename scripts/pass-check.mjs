import assert from "node:assert/strict";
import {join} from "node:path";
import {readFile} from "node:fs/promises";
import {installDriver} from "./driver.mjs";
import {measureHud} from "./hud-check.mjs";

export async function checkPass(browser,url,errors) {
  const en=(process.env.CAMP_LOCALE || "ru").startsWith("en");
  const quiet=!!process.env.CAMP_CALM;
  assert.ok(process.env.CAMP_SAVES,"Supply saves from test:campaign");
  const data=JSON.parse(await readFile(join(process.env.CAMP_SAVES,"chapter-10.json"),"utf8"));
  assert.equal(data.estate.journal.stamped,10);
  Object.assign(data.estate.forestLine38,{rail:true,crew:true,started:true});
  data.estate.township38.level=3;
  data.estate.mine184={phase:1};
  const notes=data.estate.reveals195;
  notes.seen.push(...notes.pending.splice(0));
  data.settings.lang=en?"en":"ru";
  Object.assign(data.hero_pos,{x:-50.5,z:-95,rot:-1.55});
  const page=await browser.newPage({locale:en?"en-US":"ru-RU",viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:.9,reducedMotion:quiet?"reduce":"no-preference"});
  page.setDefaultTimeout(95000);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",res=>{if(res.status()>=400) errors.push(res.status()+" "+res.url());});
  page.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
  const dir=process.env.CAMP_SHOTS;
  const call=mode=>page.evaluate(mode=>window.campDriver(mode),mode);
  const shot=id=>dir && page.screenshot({path:join(dir,id+".png"),scale:"css"});
  const draw=async id=>{if(dir){await call("draw");await shot(id);}};
  await page.addInitScript(saved=>{
    if(!sessionStorage.getItem("trial")) {
      localStorage.setItem("lesnoy-lager-save",JSON.stringify(saved));
      sessionStorage.setItem("trial","true");
    }
    Date.now=()=>JSON.parse(localStorage.getItem("lesnoy-lager-save")).updated;
  },data);
  await installDriver(page,888,passTrial,"low");
  const open=async()=>{
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    await page.evaluate(()=>document.fonts.ready);
    return call("start");
  };
  const button=page.locator(".mine184-open");
  const failures=[];
  try {
    let v=await open();
    console.log("Office",v);
    assert.ok(v.office && v.ready && v.visible);
    await draw("gate");
    await button.tap({timeout:6000});
    await page.waitForTimeout(330);
    await shot("mine");
    await page.locator("[data-mine184=walk]").tap({timeout:6500});
    for(let i=0;i<5;i++) {
      v=await call(13);
      console.log("Pass",i,v.x,v.z,v.path,v.yaw);
      if(v.x<-56.45 && v.path===0) break;
    }
    v=await call(10);
    console.log("Face",v);
    assert.ok(v.face && v.path===0 && v.visible);
    assert.ok(v.x<-57.15 && v.z>=-95.1);
    assert.ok(v.yaw>1.45 && v.height<2.8);
    await draw("face");
    await button.tap({timeout:6000});
    const box=await button.boundingBox();
    await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
    v=await call(5);
    console.log("Lift",v);
    assert.equal(v.total,3);
    assert.equal(v.pick,!quiet);
    await draw("pick");
    v=await call(7);
    console.log("Hit",v);
    if(!quiet) assert.ok(v.rocks>0 && v.pick);
    await draw("ore");
    for(const [width,height] of [[320,568],[568,320],[667,375],[844,390],[740,600],[768,1024],[1280,720],[390,844]]) {
      await page.setViewportSize({width,height});
      await call(3);
      await page.waitForTimeout(162);
      const issues=await page.evaluate(measureHud,{stamp:10,gems:data.camp.gems});
      if(issues.length) failures.push({width,height,issues});
      if(issues.length || [320,568,1280].includes(width)) await draw("dig-"+width);
    }
    v=await call(36);
    assert.ok(!v.pick && v.total===3);
    v=await call("save");
    v=await open();
    console.log("Reload",v);
    assert.equal(v.total,3);
    assert.ok(v.face && !v.pick);
    v=await call(231);
    assert.equal(v.iron,3);
    await page.keyboard.down("ArrowDown");
    v=await call(36);
    await page.keyboard.up("ArrowDown");
    console.log("Exit",v);
    assert.ok(v.x>-54.7 && !v.pick && v.path===0);
    v=await call("legacy");
    console.log("Legacy",v);
    assert.ok(v.inside && v.path===0 && v.office);
    await button.tap({timeout:6000});
    await page.locator("[data-mine184=walk]").tap({timeout:6500});
    v=await call(94);
    assert.ok(v.face && !v.path);
    await page.locator(".mine184-back").tap({timeout:6000});
    v=await call(103);
    assert.ok(v.office && !v.path && v.total===3);
    console.log("Ore car, cooldown, save, previous adit bounds, keyboard and tap return verified");
    assert.deepEqual(errors,[]);
    assert.deepEqual(failures,[]);
  } catch(e) {
    console.error(failures,errors.slice(0,4));
    await draw("failure");
    throw e;
  } finally {await page.close();}
}

function passTrial(mode) {
  const tick=()=>It(W+41);
  if (!window.passRender) {
    window.passRender=h.renderer.render;
    h.renderer.render=()=>{};
  }
  if(mode==="start"){
    n.lightClock190=215;
    h.snapCamera();
    for(let i=0;i<10;i++) tick();
  }
  if(mode===3) h.resize();
  if(Number.isFinite(mode)) for(let i=0;i<mode;i++) tick();
  if(mode==="save") M();
  if(mode==="legacy"){
    // The old adit was wider and extended behind the new drill.
    Object.assign(n.world.hero,{x:-59.7,z:-96.22,vx:0,vz:0});
    estateSavedActor(n);
    if(!n.world.inAreas(n.world.hero.x,n.world.hero.z)) throw Error("Clamped outside adit");
    if(!campJournal.navigateToTask({spot:CAMP_MINE_OFFICE184})) throw Error("No path out of adit");
    for(let i=0;i<125;i++) tick();
  }
  if(mode==="draw") {
    h.nextDrawAt=0;h.renderer.render=window.passRender;tick();
    const gl=h.renderer.getContext();
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
    h.renderer.render=()=>{};
  }
  const {x,z}=n.world.hero,view=h.mineView184,s=n.mine184;
  return {x,z,office:campMineNear184(n,CAMP_MINE_OFFICE184),face:campMineNear184(n,CAMP_MINE_DIG184,1.6),
    ready:CampMine184.ready(n),visible:!mineButton184.hidden,phase:s.phase,path:tapWalk.path.length,
    inside:n.world.inAreas(x,z),pick:view?.pick.visible,rocks:view?.fx.stone.count,
    iron:s.haul.store.iron,total:s.iron+s.haul.iron+s.haul.store.iron,
    yaw:h.controlYaw,height:h.camera.position.y,kind:b.sheetKind};
}
