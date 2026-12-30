// Compare the culler and the full scene at one fixed instant of an
// earned voyage. Does not ship any test globals with the game.
import assert from "node:assert/strict";
import {freightOff,receivedTimber} from "../src/js/sea-route.js";
import {deckPlan} from "../src/js/stowage.js";
import {join} from "node:path";
import {readFile,mkdir} from "node:fs/promises";
import {installDriver} from "./driver.mjs";

export async function checkTide(browser,url,errors) {
  const quality=process.env.CAMP_QUALITY||"low";
  const dir=process.env.CAMP_SHOTS;
  if(dir) await mkdir(dir,{recursive:true});
  const save=JSON.parse(await readFile(join(process.env.CAMP_SAVES,"sailing-10000.json"),"utf8"));
  assert.equal(save.estate.coast160.order.loaded,10000);
  const page=await browser.newPage({locale:"ru-RU",viewport:{width:720,height:440},deviceScaleFactor:.72});
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
  page.setDefaultTimeout(155000);
  await page.addInitScript(saved=>{
    localStorage.setItem("lesnoy-lager-save",JSON.stringify(saved));
    Date.now=()=>saved.updated;
  },save);
  await installDriver(page,888,examineTide,quality);
  try {
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    const debug=!!process.env.CAMP_PROFILE;
    const sample=arg=>page.evaluate(arg=>window.campDriver(arg),arg);
    await sample({start:true});
    let removed=0;
    for(const [id,elapsed,time] of [
      ["pier",.2,68],["cast",1.01,214],["pass",20,74],["turn",32,72],
      ["run",47,90],["reach",58,105],["approach",63,104],["tie",69.3,103],
      ["sling",72,100],["lift",74.2,101],["swing",76.1,100],["berth",79,102],
      ["night",78,216],["tower",74.7,218],["away",80.8,182],["bend",82.17,81],
      ["channel",83.24,102],["stern",84.8,103],["home",87,180]
    ]) {
      if(id==="pass" || id==="night") await page.setViewportSize({width:390,height:844});
      if(id==="run" || id==="bend") await page.setViewportSize({width:720,height:440});
      const result=await sample({elapsed,time,debug});
      if(dir) await page.screenshot({path:join(dir,id+".png"),scale:"css"});
      const {changes,original,actual,calls,bundles}=result;
      console.log(quality,id,JSON.stringify(result));
      assert.equal(changes,0);
      assert.ok(original>=actual);
      const {delivered,aboard,elapsed:at,receipt}=result;
      const back=elapsed>80;
      const lift=freightOff({phase:back?"return":"sailing",elapsed:at},10000);
      assert.equal(bundles,back?0:deckPlan(10000).length);
      assert.equal(aboard,!back && !lift);
      if(!back || id==="away") assert.equal(delivered,back || lift?24:0);
      if(lift) assert.ok(receipt.includes("Принято"+receivedTimber(10000,lift)+"/10000"));
      if(id==="home") assert.equal(delivered,0);
      assert.ok(calls<75);
      assert.ok(actual<52000,id+" "+actual);
      const tall=["pass","turn","night","tower","away"].includes(id);
      assert.deepEqual(result.size,tall?[390,844]:[720,440]);
      removed+=original-actual;
    }
    assert.ok(removed>0,"No bounds filtering detected");
    assert.ok(await sample({returnToPier:true}),"Full shore crowns should return with the player");
    assert.deepEqual(errors,[]);
  } finally {await page.close();}
}

function examineTide({start,elapsed,time,debug,returnToPier}) {
  const r=h.renderer,ship=n.port160.ship;
  if(start) {
    window.drawSea=r.render;
    r.render=()=>{};
    if(b.sheetOpen) b.closeSheet();
    for(let i=0;i<8;i++) It(W+41);
    if(!n.seaView.watch()) throw Error("No vessel");
    return;
  }
  if(returnToPier) {
    const wharf=h.campPortView160;
    if(!wharf.farShore || !wharf.coastalStands?.length) return false;
    const counts=wharf.coastalStands.map(m=>m.geometry.attributes.position.count);
    n.seaView.leave();
    for(let i=0;i<6;i++) It(W+41);
    return !wharf.farShore && wharf.coastalStands.every((m,i)=>m.geometry.attributes.position.count>counts[i]*2);
  }
  // setViewportSize can run before the window's asynchronous resize.
  // Require this sample to be drawn using the requested aspect.
  if(h.hudWidth!==innerWidth || h.hudHeight!==innerHeight) h.resize();
  n.lightClock190=time;
  ship.elapsed=elapsed>80?elapsed-80:elapsed;
  if(elapsed>80) {
    ship.phase="return";
    n.port160.last={qty:10000,coins:140000,dollars:27000};
    n.port160.order=null;
  }
  for(let i=0;i<5;i++) It(W+41);
  const view=h.campPortView160;
  const gl=r.getContext();
  const width=gl.drawingBufferWidth,height=gl.drawingBufferHeight;
  const a=new Uint8Array(width*height*4),b2=a.slice();
  const now=performance.now.bind(performance),at=now();
  performance.now=()=>at;
  const present=view.tiles.bounds.map(({mesh})=>mesh.visible);
  const actorVisible=h.hero.root.visible;
  const paint=(ar,compact)=>{
    if(compact) h.drawCamp();
    else {
      try {
        h.batches.prepare(h.deliveryView,h.deliveryLight);
        r.render(h.scene,h.camera);
      } finally {h.batches.restore();}
    }
    gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,ar);
    if(gl.isContextLost() || gl.getError()!==gl.NO_ERROR) throw Error("Bad frame");
    return r.info.render.triangles;
  };
  r.render=window.drawSea;
  const original=paint(a,false);
  const items=[],direct=r.renderBufferDirect;
  if(debug) r.renderBufferDirect=function(camera,scene,geo,mat,object,group) {
    const before=r.info.render.triangles;
    direct.call(this,camera,scene,geo,mat,object,group);
    const count=r.info.render.triangles-before;
    if(count>200) items.push([count,object.name.slice(0,39),Math.round(object.matrixWorld.elements[12]),Math.round(object.matrixWorld.elements[14])]);
  };
  const actual=paint(b2,true);
  r.renderBufferDirect=direct;
  r.render=()=>{};
  performance.now=now;
  let changes=0;
  for(let i=0;i<a.length;i+=4) if(a[i]!==b2[i] || a[i+1]!==b2[i+1] || a[i+2]!==b2[i+2]) changes++;
  if(actorVisible!==h.hero.root.visible) throw Error("Unrestored hero");
  if(!view.tiles.bounds.every(({mesh},i)=>mesh.visible===present[i])) throw Error("Unrestored geometry");
  return {original,actual,changes,items:debug?items.sort((a,b)=>b[0]-a[0]):undefined,calls:r.info.render.calls,bundles:view.ship.cargo.mesh.count,
    delivered:view.arrival?.group.visible && view.arrival?.quantity.visible?view.arrival.quantity.count:0,
    aboard:view.ship.cargo.mesh.visible,elapsed:ship.elapsed,
    receipt:document.querySelector(".sea-view span").innerText.replace(/\s/g,""),
    size:[h.hudWidth,h.hudHeight],at:[view.portPose169.x,view.portPose169.z]};
}
