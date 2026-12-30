// Start on the four-concession save earned by --fleet. Test the actual
// workshop camera controls, then wait for the real orders to move the rigs.
import {installDriver} from "./driver.mjs";
import {join} from "node:path";
import {mkdir,readFile} from "node:fs/promises";
import assert from "node:assert/strict";

export async function checkForwarders(browser,url,errors) {
  const quality=process.env.CAMP_QUALITY||"low";
  const dir=process.env.CAMP_SHOTS;
  if(dir) await mkdir(dir,{recursive:true});
  const save=JSON.parse(await readFile(join(process.env.CAMP_SAVES,"finished.json"),"utf8"));
  assert.equal(save.estate.coast160.crews.filter(w=>w.hired).length,4);
  assert.equal(save.estate.expedition.kits.tractor,3);
  const reduce=!!process.env.CAMP_QUIET;
  const page=await browser.newPage({locale:"ru-RU",viewport:{width:720,height:440},
    hasTouch:true,isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:.81,
    reducedMotion:reduce?"reduce":"no-preference"});
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
  page.setDefaultTimeout(155000);
  await page.addInitScript(saved=>{
    localStorage.setItem("lesnoy-lager-save",JSON.stringify(saved));
    Date.now=()=>saved.updated;
  },save);
  await installDriver(page,888,examineTruck,quality);
  const step=arg=>page.evaluate(arg=>window.campDriver(arg),arg);
  const tap=async id=>{
    const css=id.startsWith(".")?id:'[data-sea="'+id+'"]';
    await page.locator(css+":visible").first().tap({timeout:9500});
    return step(2);
  };
  const capture=async id=>{if(dir) await page.screenshot({path:join(dir,id+".png"),scale:"css"});};
  try {
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    const start=await step("start");
    let total=0,maxTri=0;
    for(const i of [0,1,2,3]) {
      const portrait=i%2===1;
      await page.setViewportSize(portrait?{width:390,height:844}:{width:720,height:440});
      await step(3);
      await tap(".sea-log");
      await tap(i===0?"tab-workshop":"tab-sites");
      await capture("desk"+i);
      assert.equal((await tap("observe-"+i)).camera,i);
      if(!i) {
        const qa=await step("clearance");
        assert.ok(qa.clear>0 && qa.peak>2.3 && qa.loaded);
      }
      const phases=i===0?[["out",.55],["cut",.48],["cut",.672],["cut",.82],["haul",.08],["haul",.47],["haul",.9]]:
        i===1?[["out",.49],["cut",.45],["haul",.45]]:
        i===2?[["haul",.47],["haul",.92]]:[["cut",.47],["haul",.48]];
      for(const [phase,progress] of phases) {
        const night=i===2 || (i===3 && phase==="haul");
        const v=await step({i,phase,progress,night,debug:!!process.env.CAMP_PROFILE});
        const key=i+phase+Math.round(progress*100);
        console.log(key,JSON.stringify(v));
        await capture(key);
        assert.equal(v.camera,i);
        assert.equal(v.phase,phase);
        assert.equal(v.packed,phase==="haul");
        assert.ok(v.centered && v.onRoad && v.steered);
        assert.ok(v.calls>=4 && v.triangles>=2200);
        maxTri=Math.max(maxTri,v.triangles);total++;
      }
      if(portrait) await tap(".sea-view>button");
      else await page.keyboard.press("Escape");
      const end=await step(2);
      assert.equal(end.camera,-1);
      assert.deepEqual(end.hero,start.hero);
    }
    console.log("Forwarders",quality,reduce?"reduced":"regular",total,"shots, max triangles",maxTri);
    assert.ok(maxTri<75000);
    assert.deepEqual(errors,[]);
  } finally {await page.close();}
}

function examineTruck(arg) {
  const r=h.renderer;
  if(arg==="start") {
    window.drawTruck=r.render;
    r.render=()=>{};
    if(b.sheetOpen) b.closeSheet();
    for(let i=0;i<8;i++) It(W+41);
  }
  if(Number.isFinite(arg)) for(let j=0;j<arg;j++) It(W+78);
  const hero=[n.world.hero.x,n.world.hero.z];
  if(arg==="clearance") {
    const v=h.campPortView160.fleet[0];
    const pose=haulPose({phase:"cut",elapsed:0},0);
    let clear=999,peak=0,loaded=false;
    for(let i=0;i<200;i++) {
      const crew={phase:"cut",progress:i/200};
      v.paint(pose,crew,3,1,false,h.woodlandFX,CAMP_PORT_ORIGIN160);
      if(!v.stem.visible) throw Error("Missing loose log");
      const {x,y}=v.stem.position;
      clear=Math.min(clear,y-.175);
      peak=Math.max(peak,y);
      if(Math.abs(x)<.075 && y<1.38) loaded=true;
      if(Math.abs(Math.abs(x)-.79)<.222 && y<2.351) throw Error("Loader clipped a stake at "+i);
    }
    return {clear,peak,loaded};
  }
  if(!arg?.phase) return {camera:n.seaView.vehicle,hero};
  const {i,phase,progress,night,debug}=arg;
  const p=n.port160,crew=p.crews[i];
  const onMark=()=>crew.phase===phase && crew.progress>=progress-.02 && crew.progress<=progress+.02;
  for(let j=0;j<1800 && !onMark();j++) advanceCampWorld(1/30,idle);
  if(!onMark()) throw Error("No crew "+i+" "+phase+" "+crew.phase+" "+crew.progress);
  n.lightClock190=night?215:69;
  for(let j=0;j<4;j++) It(W+26);
  const gl=r.getContext();
  const items=[],direct=r.renderBufferDirect;
  if(debug) r.renderBufferDirect=function(camera,scene,geo,mat,object,group) {
    const before=r.info.render.triangles;
    direct.call(this,camera,scene,geo,mat,object,group);
    const count=r.info.render.triangles-before;
    if(count>200) items.push([count,object.name.slice(0,39),Math.round(object.matrixWorld.elements[12]),Math.round(object.matrixWorld.elements[14])]);
  };
  r.render=window.drawTruck;
  h.nextDrawAt=0;It(W+26);
  gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
  r.render=()=>{};
  r.renderBufferDirect=direct;
  if(gl.isContextLost() || gl.getError()!==gl.NO_ERROR) throw Error("Bad frame");
  const v=h.campPortView160.fleet[i],truck=v.root.position,t=haulPose(crew,i);
  const inFrame=Math.hypot(h.camLook.x-CAMP_PORT_ORIGIN160.x-t.x,h.camLook.z-CAMP_PORT_ORIGIN160.z-t.z);
  const onRoad=Math.hypot(t.x-truck.x,t.z-truck.z)<.001 && v.root.visible;
  return {camera:n.seaView.vehicle,phase:crew.phase,progress:crew.progress,packed:v.logs.visible,
    onRoad,centered:inFrame<.05,steered:v.wheels.count===6 && Math.abs(v.root.rotation.y-t.yaw)<.001,
    triangles:r.info.render.triangles,calls:r.info.render.calls,
    items:debug?items.sort((a,b)=>b[0]-a[0]):undefined};
}
