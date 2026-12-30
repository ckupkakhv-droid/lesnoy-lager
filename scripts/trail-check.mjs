// Start on the Goblin's earned workbench save. Only the frame clock and
// WebGL draw gating are replaced. All decisions use visible UI controls.
import {installDriver} from "./driver.mjs";
import {join} from "node:path";
import {mkdir,readFile,writeFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {restoreTrail,readMission,signCount} from "../src/js/trail-state.js";
import {startRun,knotOrder,frameCell} from "../src/js/hunt/field.js";
// Shared driver for the trail and dog searches. Campaign progress is
// earned by clicking the same controls the player uses, never seeded here.
export async function setupTrail(browser,url,errors,checkpoint="chapter-2.json") {
  const en=(process.env.CAMP_LOCALE||"ru").startsWith("en"),calm=!!process.env.CAMP_CALM;
  const dir=process.env.CAMP_SHOTS;
  const checking=!!process.env.CAMP_PROFILE;
  if(dir) await mkdir(dir,{recursive:true});
  const data=JSON.parse(await readFile(join(process.env.CAMP_SAVES,checkpoint),"utf8"));
  assert.equal(data.hero,"goblin");
  if(checkpoint==="chapter-2.json") assert.equal(data.estate.rifleHunt.level,0);
  data.settings.lang=en?"en":"ru";
  data.settings.peaceful=!!process.env.CAMP_PEACE;
  if(process.env.CAMP_MUTE) data.settings.sound=false;
  const notes=data.estate.reveals195;
  notes.seen.push(...notes.pending.splice(0));
  const page=await browser.newPage({locale:en?"en-US":"ru-RU",viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:.9,reducedMotion:calm?"reduce":"no-preference"});
  page.setDefaultTimeout(128000);
  page.on("pageerror",e=>{errors.push(e.message);console.error("Page",e.stack?.slice(0,440));});
  page.on("response",res=>{if(res.status()>=400) errors.push(res.status()+" "+res.url());});
  page.on("console",m=>{if(m.type()==="error") {console.error(m.text().slice(0,420));errors.push(m.text());}
    if(m.type()==="warning"&&m.text().includes("Trail")) console.warn(m.text());});
  await page.addInitScript(saved=>{
    if(!sessionStorage.getItem("trial")) {
      localStorage.setItem("lesnoy-lager-save",JSON.stringify(saved));
      sessionStorage.setItem("trial","true");
    }
    Date.now=()=>JSON.parse(localStorage.getItem("lesnoy-lager-save")).updated;
    window.countTap=0;window.touches={};
    for(const k of ["touchstart","touchend","touchcancel"]) document.addEventListener(k,()=>window.touches[k]=(window.touches[k]||0)+1,true);
    document.addEventListener("click",event=>{
      // Saving a photo also invokes a temporary download link. Count
      // the originating control once, independently of the download.
      if(event.target.closest?.("a[download]")) return;
      window.countTap++;
      window.hit=event.target.closest?.("button")?.outerHTML.slice(0,142);
    },true);
  },data);
  if(checking) {
    const source=await readFile("src/js/hunt/landscape.js","utf8");
    const start="  function before(camera) {";
    assert.equal(source.split(start).length,2);
    // Compare the actual optimized draw to a full draw of precisely the
    // same pose. The runtime has no access to this test-only closure.
    await page.route("**/hunt/landscape.js*",req=>req.fulfill({contentType:"text/javascript",
      body:source.replace(start,start+'window.originalGrove=grove;')}));
    await page.addInitScript(()=>{window.compareView=true;});
  }
  await installDriver(page,888,trial,process.env.CAMP_QUALITY||"low");
  const step=value=>page.evaluate(v=>window.campDriver(v),value);
  const tap=async selector=>{
    const loc=page.locator(selector+":visible").first();
    const last=await page.evaluate(()=>window.countTap);
    await loc.tap({timeout:12000});
    // Firefox can deliver a synthesized click after touchend. Do not fast
    // forward 17 virtual seconds in one JS task until the click arrives.
    await page.waitForFunction(n=>window.countTap>n,last,{timeout:4500}).catch(async e=>{
      throw Error("No click on "+selector+" after "+await page.evaluate(()=>window.hit),{cause:e});
    });
    if(await page.evaluate(()=>window.countTap)!==last+1) throw Error("Double activation of "+selector);
    return step(1);
  };
  const lodge=id=>tap('[data-trail="'+id+'"]');
  const field=id=>tap('.trail-hud [data-field="'+id+'"]:not(.tr-pin)');
  const shot=async(name,draw=true)=>{
    if(!dir) return;
    if(draw) {
      const current=await step("draw");
      console.log("Frame",name,current.triangles,current.calls,current.phase,current.sample||"");
      if(checking && current.phase && current.sample) {
        assert.equal(current.sample.differences,0);
        assert.ok(current.triangles<=current.sample.full);
        if(current.phase==="sight" && name!=="sight-1280")
          assert.ok(current.triangles<current.sample.full*.88);
      }
    }
    await page.screenshot({path:join(dir,name+".png"),scale:"css",animations:"disabled"});
  };
  const save=async name=>{
    const s=await step("save");
    if(dir) await writeFile(join(dir,name+".json"),await page.evaluate(()=>localStorage.getItem("lesnoy-lager-save")));
    return s;
  };
  let loaded=0;
  page.on("request",r=>{if(r.url().includes("/hunt/lodge")) loaded++;});
  const enter=async()=>{
    loaded=0;
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    await page.evaluate(()=>document.fonts.ready);
    const started=await step("start");
    assert.equal(loaded,0);
    await tap(".camp-journal-button");
    await shot("journal",false);
    await tap("[data-cj=tracker]");
    await page.locator(".tr-book").waitFor({timeout:10000});
    assert.equal(loaded,1);
    return started;
  };
  const waitStart=async button=>{
    await lodge(button);
    await page.locator(".trail-hud:visible").waitFor({timeout:15000});
    return step(3);
  };
  let views=0;
  const sizes=[[320,568],[568,320],[667,375],[844,390],[740,600],[768,1024],[1280,720],[390,844]];
  const layouts=async id=>{
    if(!process.env.CAMP_LAYOUT) return;
    for(const [width,height] of sizes) {
      await page.setViewportSize({width,height});
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      await step(1);
      const issues=await page.evaluate(checkLayout);
      if(issues.length || [320,568,1280].includes(width)) {
        const name=id+"-"+width;
        await shot(name,(width!==320 || process.argv.includes("--herd") || process.argv.includes("--raven")) && id!=="lodge" && id!=="gear");
      }
      assert.deepEqual(issues,[],id+" "+width+"x"+height+": "+JSON.stringify(issues));
      views++;
    }
  };
  return {page,data,en,calm,dir,checking,step,tap,lodge,field,shot,save,enter,waitStart,
    layouts,get viewCount(){return views;}};
}
export async function checkTrails(browser,url,errors) {
  const connection=await setupTrail(browser,url,errors);
  const {page,data,en,calm,dir,checking,step,tap,lodge,field,shot,save,enter,waitStart,layouts}=connection;
  const max=Number(process.env.CAMP_TRIPS||20);
  async function equipment(d,name) {
    if(!dir || !checking || !process.env.CAMP_POSE || d.key>1) return;
    const {tool,hands}=await step("hands");
    console.log(name,tool,hands);
    if(d.task==="hunt") assert.match(tool,/^ranger-rifle-grade-[123]$/);
    else assert.equal(tool,"wilds · trail camera");
    assert.ok(hands.every(n=>n<.035),"Lost grip "+JSON.stringify(hands));
    await shot(name,false);
  }
  try {
    let v=await enter();
    console.log("Launch",v.hero,v.coins,v.career.trips);
    await shot("lodge",false);await layouts("lodge");
    for(let i=0;i<max;i++) {
      const key=i<20?i:20+(i-20)%3;
      if(i>=20 && key!==20) await lodge("order-"+key);
      if(i===2) {
        const before=await step(1);
        await lodge("tab-gear");
        await shot("gear",false);await layouts("gear");
        const bought=await lodge("buy-raven-0");
        assert.equal(bought.career.marks,before.career.marks-5);
        assert.equal(bought.career.gear.raven,1);
        await lodge("tab-orders");
      }
      v=await waitStart("start-"+key);
      const walking=restoreTrail(v.career);
      const r=startRun(walking,data.settings.peaceful,calm);
      assert.equal(r.def.key,key);
      const d=readMission(walking,data.settings.peaceful);
      assert.equal(v.phase,"track");
      const image=i<5||i===7||i===8||i===12||i===16||i===19;
      if(image) await shot(i+"track");
      if(i===0) await layouts("track");
      if(i===0) {
        if(browser.browserType().name()==="chromium") {
          const input=await page.context().newCDPSession(page);
          const touch=(type,...points)=>input.send("Input.dispatchTouchEvent",{type,
            touchPoints:points.map(([x,y],id)=>({x,y,id:id+1}))});
          const {x,y,width,height}=await page.locator('.tr-help').boundingBox();
          const cx=x+width/2,cy=y+height/2;
          const taps=await page.evaluate(()=>window.countTap);
          await touch("touchStart",[cx,cy]);
          await touch("touchCancel");
          await touch("touchStart",[cx,cy]);
          await touch("touchMove",[cx,cy+72]);
          await touch("touchEnd");
          await touch("touchStart",[cx,cy],[cx-82,cy]);
          await touch("touchEnd");
          await input.detach();
          assert.equal((await step(1)).career.outing.assist,0);
          assert.equal(await page.evaluate(()=>window.countTap),taps);
        }
        v=await field("help");
        assert.equal(v.career.outing.assist,1);
        await shot("hint",false);
      }
      for(let j=0;j<signCount(d);j++) {
        const side=r.footprints[j].find(p=>p.correct).side;
        if(i===1 && j===0) {
          await field("move"+(-side));
          v=await step(34);
          assert.equal(v.career.outing.misses,1);
          await shot("miss");
        }
        await field("move"+side);
        v=await step({until:"signs",count:j+1});
        assert.equal(v.career.outing.signs,j+1);
        if(i===2 && j===0) {
          await save("fork");
          const state=await enter();
          assert.equal(state.career.outing.signs,1);
          v=await waitStart("resume");
        }
      }
      assert.equal(v.phase,"approach");
      if(image) await shot(i+"approach");
      await equipment(d,i+"carry");
      if(i===0) await layouts("approach");
      if(i>=2) await field("quiet");
      await field("move"+r.wind);
      v=await step({until:"hide"});
      assert.equal(v.phase,"hide");
      if(image) {
        await shot(i+"cover");
        await step(7);
        await shot(i+"stay");
        await equipment(d,i+"hands");
      }
      if(i===0) await layouts("cover");
      if(i===0) {
        await field("exit");
        const saved=await save("cover");
        assert.ok(!saved.active && saved.career.outing.atHide);
        v=await waitStart("resume");
        assert.equal(v.phase,"hide");
      }
      await field("take");
      v=await step(7);
      if(d.task==="rescue") {
        assert.equal(v.phase,"snare");
        if(image) await shot(i+"snare");
        if(i===2) await layouts("snare");
        await field("answer"+knotOrder(r,0));
        await field("answer"+knotOrder(r,1));
      }
      if(d.task==="call") {
        assert.equal(v.phase,"echo");
        if(image) await shot(i+"echo");
        if(i===3) await layouts("echo");
        await step(28);
        for(const n of r.notes) await field("answer"+n);
      }
      v=await step(5);
      assert.equal(v.phase,"sight");
      if(!calm) {
        if(i===0) await field("steady");
        await step({until:"green"});
      }
      if(i===0) await layouts("sight");
      if(image) await shot(i+"sight");
      if(!calm) await step({until:"green"});
      await field(calm?"cell"+frameCell(r):"fire");
      if(image) await shot(i+"finish");
      v=await step(7);
      if(image) await shot(i+"result",false);
      assert.equal(v.career.outing,null);
      assert.equal(v.active,false);
      assert.equal(v.sheet,"trail-book");
      assert.ok(v.coins>0);
      assert.ok(v.career.stars[Math.min(19,key)]);
      console.log("Completed",i,d.kind,d.task,v.coins,v.career.marks,v.career.stars.join(""));
      if(i===0) {
        const download=page.waitForEvent("download");
        await lodge("print");
        const file=await download;
        assert.match(file.suggestedFilename(),/hare.*png$/);
        if(dir) await file.saveAs(join(dir,"hare.png"));
      }
      if([0,3,7,11,15,19].includes(i)) await save("trip"+i);
      await lodge("tab-orders");
    }
    await lodge("tab-record");await shot("atlas",false);
    await lodge("tab-list");await shot("orders",false);
    await tap(".tr-book .close");
    await step(10);
    await shot("camp");
    console.log("Field HUD checks",connection.viewCount,"trips",max,"contacts",await page.evaluate(()=>window.touches));
    assert.deepEqual(errors,[]);
  } catch(e) {
    await shot("error",false);
    console.error((await page.locator("body").innerText()).slice(-520));
    throw e;
  } finally {await page.close();}
}
export function trial(arg) {
  const r=h.renderer;
  if(arg==="start") {
    window.renderTrail=r.render;r.render=()=>{};
    if(b.sheetOpen) b.closeSheet();
    for(let i=0;i<7;i++) It(W+41);
  }
  if(typeof arg==="number") for(let i=0;i<arg;i++) It(W+136);
  if(arg==="save") M();
  if(arg==="camp-clearing") {
    const hero=n.world.hero;
    hero.x=2.2;hero.z=1.88;hero.rot=2.74;hero.vx=hero.vz=hero.speed=0;
    n.drops.length=n.bag.length=n.pending.length=0;n.lightClock190=65;
    n.iskra?.guide.sleep();h.snapCamera();
  }
  if(arg==="camp-meat") campLootGround52(n,"meat",2.36,-1.67,"hare");
  if(arg==="iskra") {
    const guide=n.iskra?.guide;
    const counts={kills:n.stats.hunted,pickups:n.stats.dropsPicked};
    return {counts,loaded:!!guide,visible:h.scene.getObjectByName("camp · Iskra")?.visible||false,
      active:guide?.p.show,carry:guide?.carried?.item,seek:guide?.target?.item,
      walked:guide?.p.distance,order:n.trailCareer.search.fetch,fetched:n.trailCareer.search.fetched,
      drops:n.drops.map(d=>d.item),items:n.bag.slice(),pos:guide?[guide.p.x,guide.p.z]:null};
  }
  if(arg==="footsteps") return {water:pt.buf.has("water_step"),played:pt.last.has("reserve_step")};
  const phase=()=>document.querySelector(".trail-hud:not([hidden])")?.dataset.phase || "";
  if(arg?.until) for(let j=0;j<149;j++) {
    const ready=arg.until==="green"?document.querySelector(".tr-action.on-target:not(:disabled)") && Math.abs(parseFloat(document.querySelector(".tr-meter b").style.transform.split("(")[1])-50)<5:
      arg.until==="held"?document.querySelector(".tr-focus.held"):
      arg.until==="off-target"?!document.querySelector(".tr-action.on-target"):
      arg.until==="signs"?n.trailCareer.outing.signs===arg.count:phase()===arg.until;
    if(ready) break;
    It(W+(arg.until==="green"?34:116));
  }
  let sample=null,snapshot=null;
  if(arg==="hands") {
    if(!window.compareView || !lodge?.active) throw Error("Missing pose");
    const {scene,camera}=window.poseView;
    const hero=scene.getObjectByName("hero");
    const tool=scene.children.find(o=>o.visible && (o.name==="wilds · trail camera"||o.name?.startsWith("ranger-rifle-")));
    if(!tool) throw Error("No visible equipment");
    const gun=tool.name!=="wilds · trail camera";
    const hands=["R","L"].map((side,i)=>{
      const local=hero.position.clone();
      hero.getObjectByName("Fist"+side).getWorldPosition(local);
      const grip=local.clone().fromArray(gun?(i?[0,-.01,.144]:[0,-.036,-.036]):(i?[-.211,-.034,.043]:[.211,0,.043]));
      return local.distanceTo(tool.localToWorld(grip));
    });
    const aux=camera.clone(),mark=hero.position.clone();
    mark.y+=.64;mark.z-=.11;
    const dir=hero.position.clone();
    // Look across the torso. Remove foreground vegetation in the
    // diagnostic view only, after comparing the normal and full forest.
    hero.getObjectByName("Torso").getWorldDirection(dir);
    dir.y=0;dir.normalize();
    const side=gun?1:-1;
    aux.position.set(mark.x+side*(-dir.z)*2.46+dir.x*1.09,1.18,mark.z+side*dir.x*2.46+dir.z*1.09);
    aux.fov=51;aux.aspect=h.hudWidth/h.hudHeight;
    aux.lookAt(mark);aux.updateProjectionMatrix();aux.updateMatrixWorld();
    const occluders=[];
    scene.traverse(obj=>{
      if(obj.visible && obj.name.startsWith("wilds · verge ")) {obj.visible=false;occluders.push(obj);}
    });
    try {window.renderTrail.call(r,scene,aux);}
    finally {for(const o of occluders) o.visible=true;}
    return {tool:tool.name,hands};
  }
  if(arg==="draw") {
    const compare=window.compareView && lodge?.active;
    r.render=compare?function(scene,camera) {
      snapshot=window.poseView={scene,camera};
      return window.renderTrail.call(r,scene,camera);
    }:window.renderTrail;
    const gl=r.getContext();
    h.nextDrawAt=0;It(W+(phase()==="finish"?115:26));
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
    if(snapshot) {
      const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
      const frame=new Uint8Array(w*h*4),ref=new Uint8Array(frame.length);
      const {triangles,calls}=r.info.render;
      gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,frame);
      const grove=window.originalGrove;
      if(grove) {
        const {node,source}=grove;
        node.instanceMatrix.array.set(source);
        node.instanceMatrix.needsUpdate=true;
        node.count=source.length/16;node.visible=true;grove.mask=-1;
      }
      window.renderTrail.call(r,snapshot.scene,snapshot.camera);
      const full=r.info.render.triangles;
      gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,ref);
      let differences=0;
      for(let i=0;i<ref.length;i+=4) if(frame[i]!==ref[i] || frame[i+1]!==ref[i+1] || frame[i+2]!==ref[i+2])
        differences++;
      sample={triangles,calls,full,differences};
      if(window.readImprints) {
        const obj=snapshot.scene.getObjectByName("Wilds · impressions and shallow water");
        const {attributes,drawRange}=obj.geometry;
        const t=obj.material.uniforms.fieldTime.value;
        const track=window.contactStats={size:attributes.position.count/6,count:drawRange.count/6,
          wet:0,boot:0,paw:0,visible:obj.visible};
        const hunter=snapshot.scene.getObjectByName("hero");
        const center=hunter.position.clone();
        center.y+=.62;
        center.project(snapshot.camera);
        track.x=Math.round(center.x*100);track.y=Math.round(center.y*100);
        const a=attributes.tread.array;
        for(let i=0;i<drawRange.count*3;i+=18) {
          const type=a[i];
          if(t-a[i+1]<(type===2?.88:12)) track[["boot","paw","wet"][type]]++;
        }
      }
    }
    r.render=()=>{};
    if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR) throw Error("Bad frame");
  }
  return {bark:pt.buf.has("iskra"),phase:phase(),active:!!lodge?.active,sheet:b.sheetKind,hero:n.heroKind,coins:n.coins,
    ...(arg==="inventory"?{items:n.bag,drops:n.drops.map(d=>d.item),travois:n.travois?.cargo}:{}),
    career:n.trailCareer,sample,triangles:sample?.triangles??r.info.render.triangles,calls:sample?.calls??r.info.render.calls};
}


export function checkLayout() {
  const panel=document.querySelector(".tr-book")||document.querySelector(".trail-hud");
  const fails=[],rects=[];
  const scroll=panel.querySelector(".sea-body");
  if(scroll && (scroll.scrollWidth>scroll.clientWidth+1 || scroll.clientHeight<104)) fails.push("scroll area");
  const visible=panel.querySelectorAll("button:not(.tr-pin),.tr-wind,.tr-site,.tr-advice,.tr-meter,.tr-ropes");
  for(const node of visible) {
    const rect=node.getBoundingClientRect();
    if(!rect.width || !rect.height) continue;
    const label=node.dataset.trail||node.dataset.field||node.className?.baseVal||node.className;
    if(node.scrollWidth>node.clientWidth+2 && node.clientWidth) fails.push(["text",label,node.scrollWidth,node.clientWidth]);
    if(scroll?.contains(node)) continue;
    if(rect.x<-.5||rect.right>innerWidth+.5||rect.top<-.5||rect.bottom>innerHeight+.5)
      fails.push(["bounds",label,Math.round(rect.x),Math.round(rect.y)]);
    if(node.tagName==="BUTTON") {
      const touch=document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2);
      if(!node.contains(touch)) fails.push(["covered",label,touch?.outerHTML.slice(0,40)]);
    }
    for(const [other,key] of rects) {
      if(Math.min(rect.bottom,other.bottom)-Math.max(rect.top,other.top)>2 &&
        Math.min(rect.right,other.right)-Math.max(rect.left,other.left)>2) fails.push(["overlap",label,key]);
    }
    rects.push([rect,label]);
  }
  return fails;
}
