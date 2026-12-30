import assert from "node:assert/strict";
import {join} from "node:path";
import {readFile} from "node:fs/promises";
import {installDriver} from "./driver.mjs";

export async function checkWinch(browser,url,errors) {
  const en=(process.env.CAMP_LOCALE || "ru").startsWith("en"),calm=!!process.env.CAMP_CALM;
  const dir=process.env.CAMP_SHOTS,small=!!process.env.CAMP_FIRST;
  const save=JSON.parse(await readFile(join(process.env.CAMP_SAVES,small?"loading.json":"mid-lift.json"),"utf8"));
  const wharf=save.estate.coast160,before=save.estate.expedition;
  assert.equal(wharf.order.state,"loading");
  assert.equal(before.kits.crane,small?0:3);
  assert.equal(wharf.order.qty,small?48:5000);
  save.settings.lang=en?"en":"ru";
  const page=await browser.newPage({locale:en?"en-US":"ru-RU",viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:.9,reducedMotion:calm?"reduce":"no-preference"});
  page.setDefaultTimeout(75000);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
  const call=mode=>page.evaluate(mode=>window.campDriver(mode),mode);
  const shot=id=>dir && page.screenshot({path:join(dir,id+".png"),scale:"css"});
  await page.addInitScript(saved=>{
    localStorage.setItem("lesnoy-lager-save",JSON.stringify(saved));
    Date.now=()=>saved.updated;
  },save);
  await installDriver(page,888,winchTrial,process.env.CAMP_QUALITY||"low");
  if(process.env.CAMP_TRACE_TAPS) {
    page.on("console",m=>{if(m.text().startsWith("Tap:")) console.log(m.text());});
    await page.addInitScript(()=>{
      for(const key of ["pointerdown","mousedown","touchstart","pointercancel","pointerup","touchend","mouseup","click"])
        document.addEventListener(key,e=>{
          const t=e.target?.closest("button"),p=e.changedTouches?.[0]||e;
          console.log("Tap:",e.type,e.target.tagName,t?.className,t?.dataset.sea,p.clientX,p.clientY,e.cancelable,e.defaultPrevented);
        },true);
    });
  }
  const press=async id=>page.locator(/^[a-z]/.test(id)?"[data-sea="+id+"]":id).first().tap({timeout:8000});
  try {
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    await page.evaluate(()=>document.fonts.ready);
    const start=await call("start");
    assert.equal(start.tier,small?0:3);
    const enter=async()=>{
      await press(".sea-log");
      await press("tab-ships");
      await shot("trade");
      await press("observe-crane");
      assert.ok(await page.locator(".sea-view:visible").count());
    };
    if(process.env.CAMP_TAPS) {
      // The exact same clock, reservation and cargo remain in the game
      // throughout the repeated open, switch and close gestures.
      for(let j=0;j<Number(process.env.CAMP_TAPS);j++) {
        await press(".sea-log");
        await press("tab-ships");
        await press("observe-crane");
        await press(".sea-view>button");
        assert.ok(!await page.locator(".sea-view:visible").count());
      }
    }
    await enter();
    const draw=async id=>{
      const v=await call("draw");
      console.log(id,JSON.stringify(v));
      assert.equal(v.camera,"crane");
      assert.equal(v.moving,false);
      assert.equal(v.x,start.x);
      assert.equal(v.z,start.z);
      assert.equal(v.tier,start.tier);
      assert.equal(v.cash,start.cash);
      assert.ok(v.rope>.3);
      assert.ok(v.draws<93);
      assert.ok(v.triangles<64000);
      assert.equal(v.ball,v.sling||v.forks);
      assert.ok(!(v.forks&&v.sling));
      if(v.sling || v.forks) {
        assert.ok(Math.abs(v.u)<1 && Math.abs(v.v)<.87);
        assert.equal(v.match,true);
      }
      await shot(id);
      return v;
    };
    let v=await draw("restored");
    const find=async(phase,p=0,steps=650)=>{
      v=await call({phase,p,steps});
      assert.equal(v.phase,phase);
      return v;
    };
    await find("return");
    await draw("back");
    await find("pick",.33);
    await draw("rise");
    await find("haul",.37);
    await draw("roll");
    await page.setViewportSize({width:844,height:390});
    await call("resize");
    await draw("road");
    await find("drop",.045);
    await draw("arrive");
    await find("drop",.20);
    const hook=await draw("attach");
    assert.ok(hook.sling&&!hook.forks);
    await find("drop",.49);
    await draw("above");
    await page.setViewportSize({width:390,height:844});
    await call("resize");
    await draw("lift");
    await find("drop",.79);
    await draw("swing");
    await find("drop",.923);
    await draw("deck");
    await find("return");
    await draw("clear");
    const manifest=page.locator(".sea-manifest-open");
    assert.equal(await manifest.isVisible(),small);
    if(small) {
      await press(".sea-manifest-open");
      await page.locator("[data-sea=launch]").waitFor({state:"visible"});
      await shot("manifest");
      await press("observe-crane");
    }
    await press(".sea-view>button");
    assert.ok(!await page.locator(".sea-view:visible").count());
    const left=await call(4);
    assert.equal(left.camera,"");
    assert.equal(left.x,start.x);
    assert.equal(left.z,start.z);
    assert.ok(left.loaded>=hook.loaded+hook.cargo);
    if(!small) {
      await press(".sea-log");
      await press("tab-workshop");
      await press("observe-crane");
      await find("drop",.34);
      await call("night");
      await draw("late");
      await page.keyboard.press("Escape");
      assert.ok(!await page.locator(".sea-view:visible").count());
    }
    assert.deepEqual(errors,[]);
    console.log("Winch and loader tracked without moving the hero, charging an extra fee or interrupting the order.");
  } catch(e) {
    console.error(errors.slice(0,4),await call(0).catch(e=>e.message));
    await shot("failure");
    throw e;
  } finally {await page.close();}
}

function winchTrial(mode) {
  const r=h.renderer,port=n.port160;
  if(mode==="start"){
    window.drawWinch=r.render;
    r.render=()=>{};
    h.snapCamera();
    for(let i=0;i<6;i++) It(W+41);
  }
  if(mode==="resize") h.resize();
  if(mode==="night") n.lightClock190=214;
  if(Number.isFinite(mode)) for(let i=0;i<mode;i++) It(W+150);
  if(mode?.phase) for(let j=0;j<mode.steps;j++) {
    const {phase,progress}=port.forklift;
    if(phase===mode.phase && progress>=mode.p) break;
    It(W+(phase===mode.phase?24:60));
  }
  if(mode==="draw") {
    h.nextDrawAt=0;r.render=window.drawWinch;It(W+34);
    const gl=r.getContext();
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
    if(gl.isContextLost() || gl.getError()!==gl.NO_ERROR) throw Error("Bad frame");
    r.render=()=>{};
  }
  const {crane:c,lift,ship}=h.campPortView160;
  const {x,z}=n.world.hero,{phase,cargo,progress}=port.forklift;
  const load=(c.payload.visible?c.payload:lift.timber),pt=new T();
  load.getWorldPosition(pt);
  pt.y+=.39;
  pt.project(h.camera);
  return {x,z,camera:n.seaView.site,moving:n.seaView.sailing,phase,cargo,loaded:port.order?.loaded,
    tier:c.tier,rope:c.pose.rope,cash:n.mine184.cash,p:progress,sling:c.payload.visible,forks:lift.timber.visible,ball:cargo>0,
    u:+pt.x.toFixed(3),v:+pt.y.toFixed(3),match:ship.cargo.mesh.geometry===load.geometry,
    triangles:r.info.render.triangles,draws:r.info.render.calls};
}
