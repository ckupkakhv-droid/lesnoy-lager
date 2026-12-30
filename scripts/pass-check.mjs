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
  const cues=[];
  page.on("response",r=>{if(r.url().includes("z-hammer.mp3")) cues.push(r.status());});
  const call=mode=>page.evaluate(mode=>window.campDriver(mode),mode);
  const shot=id=>dir && page.screenshot({path:join(dir,id+".png"),scale:"css"});
  const verify=!!process.env.CAMP_PROFILE;
  const fallback=!!process.env.CAMP_NO_CLIFF;
  if(fallback) await page.route("**/world/rock-face-v1.webp*",route=>route.fulfill({status:204}));
  const draw=async id=>{
    if(!dir && !verify) return;
    if(verify) {
      const result=await call("compare");
      console.log("Cut",id,result);
      assert.equal(result.changes,0,id);
      assert.ok(result.triangles<=result.original);
      assert.equal(result.texture,!fallback);
    } else await call("draw");
    await shot(id);
  };
  await page.addInitScript(saved=>{
    if(!sessionStorage.getItem("trial")) {
      localStorage.setItem("lesnoy-lager-save",JSON.stringify(saved));
      sessionStorage.setItem("trial","true");
    }
    Date.now=()=>JSON.parse(localStorage.getItem("lesnoy-lager-save")).updated;
  },data);
  await installDriver(page,888,passTrial,process.env.CAMP_QUALITY||"low");
  const open=async()=>{
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    await page.evaluate(()=>document.fonts.ready);
    const start=await call("start");
    if(verify) await page.waitForFunction(()=>window.campDriver("material"));
    return start;
  };
  const button=page.locator(".mine184-open");
  const failures=[];
  try {
    let v=await open();
    console.log("Office",v);
    assert.ok(v.office && v.ready && v.visible);
    assert.ok(!v.hat && !v.lit);
    assert.deepEqual(cues,[]);
    await draw("gate");
    if(verify) {
      // First gesture at the mine office, before walking down the adit.
      await page.keyboard.press("Shift");
      await call("rig");
      await draw("drill");
      for(let i=1;i<=3;i++) {
        const tool=await call("upgrade-"+i);
        assert.equal(tool.level,i);
        assert.equal(tool.sleeves,1);
        assert.ok(tool.name.endsWith(" "+i));
      }
      await page.waitForFunction(()=>window.campDriver("cue"),null,{timeout:36000});
      assert.deepEqual(cues,[200]);
      await button.tap({timeout:6000});
      let tool=await call(11);
      assert.equal(tool.pick,!quiet);
      assert.ok(tool.left>0 && tool.left<.5);
      console.log("Grip",tool.grip,tool.lit,"cue",cues);
      if(!quiet) {
        assert.ok(tool.grip.every(d=>d<.023));
        assert.ok(tool.contact<.012,"Power hammer misses the vein");
        assert.ok(tool.beam>.999,"Lamp not pointed at hammer");
      }
      assert.equal(!!tool.grip,!quiet);
      assert.ok(tool.hat && tool.lit===1);
      await draw("powered");
      tool=await call(11);
      assert.equal(tool.left,0);
      assert.ok(!tool.grip);
      assert.deepEqual(cues,[200]);
      assert.ok(tool.heard);
      await call("return");
    }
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
    assert.ok(v.hat && v.lit===1);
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
    if(!quiet) {
      assert.ok(v.rocks>0 && v.pick);
      assert.ok(v.contact<.006,"Pick misses the vein");
      assert.ok(v.beam>.999,"Lamp not pointed at pick");
      assert.ok(v.fracture<.0001,"Strike and fissure use different points");
    }
    await draw("ore");
    if(verify && !quiet) {
      v=await call(15);
      assert.ok(v.rocks>0 && !v.pick && !v.grip);
      await draw("chips");
    }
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
    if(verify) {
      await call(59);
      await draw("track");
    }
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
    assert.ok(!v.hat && !v.lit && !v.grip);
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
  if(mode==="material") return prepareCliff().then(()=>true);
  if(mode==="cue") return pt.buf.has("pass_hammer");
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
  if(mode==="rig") {
    window.aditMine=n.mine184;
    window.aditExpedition=n.expedition;
    n.expedition=voyageRestore({started:true,anchored:true},n.campJournal,n.port160);
    n.mine184=CampMine184.restore({phase:3,miners:3,light190:2,yard:{level:2}});
    campMineGround184(n);
    Object.assign(n.world.hero,{x:-57.76,z:-94.69});
    h.snapCamera();
    for(let i=0;i<5;i++) tick();
  }
  if(typeof mode==="string" && mode.startsWith("upgrade-")) {
    n.expedition.kits.drill=Number(mode.at(-1));
    for(let i=0;i<5;i++) tick();
    const view=h.mineView184;
    const sleeves=view.carriage.children.filter(child=>child===view.motor || child.name?.startsWith("Power drill")).length;
    return {level:n.expedition.kits.drill,sleeves,name:view.pick.name};
  }
  if(mode==="return") {
    n.mine184=window.aditMine;
    n.expedition=window.aditExpedition;
    n.mineSwing=null;
    campMineGround184(n);
    Object.assign(n.world.hero,{x:-50.5,z:-95});
    for(const key of n.reveals195.pending.slice()) CampRevealQueue195.ack(n.reveals195,key);
    h.snapCamera();
    for(let i=0;i<4;i++) tick();
  }
  if(mode==="compare") {
    h.nextDrawAt=0;tick();
    const r=h.renderer,gl=r.getContext();
    const width=gl.drawingBufferWidth,height=gl.drawingBufferHeight;
    const a=new Uint8Array(width*height*4),d=a.slice();
    const view=h.mineView184,group=view.tiles,north=h.northLine38.land,line=north.tiles;
    const present=group.bounds.map(({mesh})=>mesh.visible);
    const now=performance.now.bind(performance),at=now();
    const put=dst=>{
      h.drawCamp();
      gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,dst);
      if(gl.isContextLost() || gl.getError()!==gl.NO_ERROR) throw Error("Bad frame");
      return r.info.render.triangles;
    };
    let original,triangles,changes=0;
    try {
      r.render=window.passRender;
      performance.now=()=>at;
      view.tiles=null;
      north.tiles=null;
      original=put(a);
      view.tiles=group;
      north.tiles=line;
      triangles=put(d);
    } finally {
      view.tiles=group;
      north.tiles=line;
      performance.now=now;
      r.render=()=>{};
    }
    for(let i=0;i<a.length;i+=4) if(a[i]!==d[i] || a[i+1]!==d[i+1] || a[i+2]!==d[i+2]) changes++;
    if(!group.bounds.every(({mesh},i)=>mesh.visible===present[i] && !mesh.geometry.index))
      throw Error("Mine geometry not restored");
    return {original,triangles,changes,texture:!!view.passReady.value};
  }
  if(mode==="draw") {
    h.nextDrawAt=0;h.renderer.render=window.passRender;tick();
    const gl=h.renderer.getContext();
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
    h.renderer.render=()=>{};
  }
  const {x,z}=n.world.hero,view=h.mineView184,s=n.mine184;
  const grip=h.hero.minerGrip;
  const reach=side=>{
    const pos=grip.arms[side===1?"left":"right"].fist.getWorldPosition(new T());
    return new T(0,0,.14*side).applyMatrix4(view.pick.matrixWorld).distanceTo(pos);
  };
  const swing=n.mineSwing,hit=swing?.hit;
  let contact=null,beam=null,fracture=null;
  if(hit && view.pick.visible) {
    const spot=new T(hit.x,hit.y,hit.z);
    view.pick.updateWorldMatrix(true,false);
    const tip=swing.level?new T(0,.745,0):new T(.291,.439,0);
    contact=tip.applyMatrix4(view.pick.matrixWorld).distanceTo(spot);
    const lamp=view.lamp;
    beam=new T().subVectors(spot,lamp.source.value).normalize().dot(lamp.axis.value);
    fracture=spot.distanceTo(lamp.cut.value);
  }
  return {x,z,contact,beam,fracture,hat:view?.lamp.hat?.visible,lit:view?.lamp.source.value.w,
    heard:pt.last.has("pass_hammer"),
    grip:grip?.applied && swing?.level?[reach(-1),reach(1)]:null,office:campMineNear184(n,CAMP_MINE_OFFICE184),face:campMineNear184(n,CAMP_MINE_DIG184,1.6),
    ready:CampMine184.ready(n),visible:!mineButton184.hidden,phase:s.phase,path:tapWalk.path.length,
    inside:n.world.inAreas(x,z),pick:view?.pick.visible,rocks:view?.fx.stone.count,
    iron:s.haul.store.iron,total:s.iron+s.haul.iron+s.haul.store.iron,
    left:s.cooldown,yaw:h.controlYaw,height:h.camera.position.y,kind:b.sheetKind};
}
