import {installDriver} from "./driver.mjs";
import {join} from "node:path";
import {mkdir,readFile} from "node:fs/promises";
import assert from "node:assert/strict";

export async function checkCarts(browser,url,errors) {
  const quality=process.env.CAMP_QUALITY||"low";
  const dir=process.env.CAMP_SHOTS;
  if(dir) await mkdir(dir,{recursive:true});
  const first=process.env.CAMP_FIRST_CART;
  const save=JSON.parse(await readFile(join(process.env.CAMP_SAVES,first?"loading.json":"finished.json"),"utf8"));
  if(!first) {
    // Exercise all four manual teams on the earned fleet save. Only the
    // fixture loses its tractor. Also test a pristine first-order save.
    assert.equal(save.estate.coast160.crews.filter(w=>w.hired).length,4);
    save.estate.expedition.kits.tractor=0;
  }
  assert.equal(save.estate.expedition.kits.tractor,0);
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
  await installDriver(page,888,examineCart,quality);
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
    for(const i of first?[0]:[0,1,2,3]) {
      const portrait=process.env.CAMP_FLIP?i%2===0:i%2===1;
      await page.setViewportSize(portrait?(i<2?{width:320,height:640}:{width:390,height:844}):(i<2?{width:844,height:390}:{width:720,height:440}));
      await step(3);
      await tap(".sea-log");
      await tap(i===0?"tab-workshop":"tab-sites");
      await capture("desk"+i);
      assert.equal((await tap("observe-"+i)).camera,i);
      await page.waitForFunction(i=>window.campDriver({ready:i}),i);
      const phases=[["out","road"],["out","foot"],["cut","axe"],["haul","fall"],["haul","arm"],
        ["haul","bed"],["haul","road"],["haul","drop"]];
      for(const [phase,at] of phases) {
        const v=await step({i,phase,at});
        const key=i+"-"+phase+"-"+at;
        await capture(key);
        console.log(key,v.triangles,v.calls);
        assert.equal(v.camera,i);
        assert.equal(v.phase,phase);
        assert.equal(v.axe,phase==="cut" || at==="foot");
        assert.equal(v.pack,phase==="haul" && at!=="fall");
        assert.ok(v.active && v.positioned && v.centered && v.rolling,key+" "+JSON.stringify(v));
        assert.ok(v.calls>5 && v.triangles>2400);
        total++;
        maxTri=Math.max(maxTri,v.triangles);
      }
      if(portrait) await tap(".sea-view>button");
      else await page.keyboard.press("Escape");
      const end=await step(2);
      assert.equal(end.camera,-1);
      assert.deepEqual(end.hero,start.hero);
    }
    if(!first) {
      await step({swap:true});
      await tap(".sea-log");
      await tap("tab-workshop");
      assert.equal((await tap("observe-0")).camera,0);
      await page.waitForFunction(()=>window.campDriver({fleet:true}));
      if(page.viewportSize().width<page.viewportSize().height) await tap(".sea-view>button");
      else await page.keyboard.press("Escape");
      assert.deepEqual((await step(2)).hero,start.hero);
    }
    console.log("Handcarts",quality,reduce?"reduced":"regular",total,"shots, max triangles",maxTri);
    assert.ok(maxTri<90000);
    assert.deepEqual(errors,[]);
  } finally {await page.close();}
}

function examineCart(arg) {
  const r=h.renderer;
  if(arg==="start") {
    window.drawTruck=r.render;
    r.render=()=>{};
    if(b.sheetOpen) b.closeSheet();
    for(let i=0;i<8;i++) It(W+41);
  }
  if(Number.isFinite(arg)) for(let j=0;j<arg;j++) It(W+78);
  const hero=[n.world.hero.x,n.world.hero.z];
  if(arg?.swap) {
    n.expedition.kits.tractor=1;
    return;
  }
  if(arg?.fleet) {
    It(W+18);
    const view=h.campPortView160;
    return view?.fleet?.[0]?.root.visible &&
      [...view.actors.values()].every(a=>!a.cart?.carrier.visible);
  }
  if(Number.isInteger(arg?.ready)) {
    It(W+10);
    return !!h.campPortView160?.actors.get(arg.ready)?.rig;
  }
  if(!arg?.phase) return {camera:n.seaView.vehicle,hero};
  const {i,phase,at}=arg,view=h.campPortView160;
  const crew=n.port160.crews[i];
  function ready() {
    if(crew.phase!==phase) return false;
    const p=view.cartPose(crew,i);
    if(at==="road") return Math.abs(p.leg-(phase==="haul"?1.57:.49))<.014;
    if(at==="foot") return p.step>p.trip.length*.34 && p.step<p.trip.length*.55;
    if(at==="axe") return Math.abs(crew.swing-.52)<.05 && crew.progress>.54;
    if(at==="fall") return Math.abs(crew.elapsed-.552)<.06;
    if(at==="arm") return p.step<p.trip.length*.61 && p.step>p.trip.length*.42 && p.carried;
    if(at==="bed") return Math.abs(p.transfer-.41)<.06;
    return p.unload>.42 && p.unload<.49;
  }
  for(let j=0;j<4800 && !ready();j++) advanceCampWorld(1/85,idle);
  if(!ready()) throw Error("Missing "+i+" "+phase+" "+at+" "+crew.phase+" "+crew.elapsed);
  n.lightClock190=69;
  for(let j=0;j<5;j++) It(W+9);
  const gl=r.getContext();
  r.render=window.drawTruck;
  h.nextDrawAt=0;It(W+11);
  gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
  r.render=()=>{};
  if(gl.isContextLost() || gl.getError()!==gl.NO_ERROR) throw Error("Bad frame");
  const w=view.actors.get(i),cart=w.cart,pose=view.cartPose(crew,i),v=cart.root.position;
  const grove=view.groves[i],scar=grove.scar;
  if(at==="axe" || at==="fall") {
    if(!scar.upper.visible || !grove.fall.visible || !grove.fall.count || scar.lower.visible!==(at==="axe"))
      throw Error("Missing cut at "+i+" "+at);
    if(geomMismatch(grove)) throw Error("The crown must share the standing tree buffers");
  } else if(scar.upper.visible || scar.lower.visible) throw Error("Old cut has not cleared");
  function geomMismatch(grove) {
    return grove.standing.geometry.attributes.position!==grove.fall.geometry.attributes.position;
  }
  const pt=w.root.position.clone();
  const positioned=Math.hypot(pt.x-view.origin.x-pose.x,pt.z-view.origin.z-pose.z)<.001;
  pt.y+=.63;pt.project(h.camera);
  return {camera:n.seaView.vehicle,phase:crew.phase,axe:w.rig.axe.visible,pack:cart.logs.visible,
    active:w.root.visible && cart.carrier.visible,positioned,centered:Math.max(Math.abs(pt.x),Math.abs(pt.y))<.77,
    rolling:cart.wheels.count===2 && Math.hypot(v.x-pose.cart.x,v.z-pose.cart.z)<.002,
    triangles:r.info.render.triangles,calls:r.info.render.calls};
}
