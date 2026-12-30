import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {installDriver} from "./driver.mjs";

// Both ways of opening the upper river share the player, worker and save code.
// Use the real movement loop, click navigation and the in-game save slot.
export async function checkBoom(browser,url,errors) {
  const saved=JSON.parse(await readFile(join(process.env.CAMP_SAVES,"chapter-10.json"),"utf8"));
  const e=saved.estate,notes=e.reveals195;
  notes.seen.push(...notes.pending.splice(0));
  Object.assign(e.forestLine38,{rail:true,crew:true,started:true});
  Object.assign(e.forestLine38.concession40,{open:true,manual:17});
  e.township38.level=3;
  e.mine184={phase:3,miners:4,light190:2,yard:{level:2,light190:2}};
  e.raft43={built:true,worker:true,level:2,hand:{pine:26,birch:12,spruce:6,oak:4}};
  saved.settings.lang=process.env.CAMP_LOCALE?.startsWith("en")?"en":"ru";
  Object.assign(saved.hero_pos,{x:-36.1,z:-91,rot:1.67});
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:1,reducedMotion:process.env.CAMP_CALM?"reduce":"no-preference"});
  page.setDefaultTimeout(100000);
  page.on("pageerror",err=>errors.push(err.message));
  page.on("console",msg=>{if(msg.type()==="error") errors.push(msg.text());});
  page.on("response",res=>{if(res.status()>=400) errors.push(res.status()+" "+res.url());});
  await page.addInitScript(saved=>{
    if(!sessionStorage.getItem("started")) {
      localStorage.setItem("lesnoy-lager-save",JSON.stringify(saved));
      sessionStorage.setItem("started","1");
    }
    Date.now=()=>JSON.parse(localStorage.getItem("lesnoy-lager-save")).updated;
  },saved);
  await installDriver(page,888,trial,process.env.CAMP_QUALITY||"low");
  const call=mode=>page.evaluate(mode=>campDriver(mode),mode);
  const open=async()=>{
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    return call("start");
  };
  const shot=async id=>{
    if(!process.env.CAMP_SHOTS)return;
    const {before,after,changed}=await call("draw");
    console.log("Camera",id,before,after,changed);
    assert.equal(changed,0);
    assert.ok(before>0&&after<before);
    await page.screenshot({path:join(process.env.CAMP_SHOTS,id+".png"),scale:"css"});
  };
  try {
    let v=await open();
    console.log("Launch",v);
    assert.ok(v.ready&&v.bridge);
    assert.equal(v.rows,4);
    assert.equal(v.total,48);
    await shot("raft");
    for(const command of ["east","west","back","save"]){
      v=await call(command);
      console.log(command,v);
      assert.equal(v.total,48);
      if(command==="west"||command==="back"){
        assert.ok(v.ok && v.distance<.62 && v.high>.78);
        assert.equal(v.wet,0);
        assert.ok(v.worker && !v.cuts);
      }
    }
    assert.equal(v.step,"timber");
    assert.equal(v.rows,4);
    const restored=await open();
    console.log("Resume",restored);
    assert.ok(restored.progress>=v.progress && restored.progress<v.progress+.06);
    assert.equal(restored.step,"timber");
    assert.ok(restored.height>.78 && restored.total===48);
    await shot("deck");
    const name=page.locator(".river-summary .river-name").first();
    const district=page.locator(".river-summary:visible").first();
    const en=saved.settings.lang==="en";
    assert.equal((await name.innerText()).trim(),en?"Log boom bridge":"Мост у запани");
    await district.click();
    await page.locator(".rf43-sheet:visible").waitFor({timeout:5000});
    if(process.env.CAMP_SHOTS) await page.screenshot({path:join(process.env.CAMP_SHOTS,"river-menu.png")});
    const follow=page.locator(".rf43-watch:visible"),camera=page.locator(".sea-view:visible");
    assert.equal((await follow.innerText()).trim(),en?"Follow raft":"Следить за плотом");
    await follow.tap();
    const travelling=await call("checkFilm");
    assert.equal(travelling.lens,"boom");
    assert.ok(travelling.follows&&!travelling.sailing);
    assert.ok(travelling.progress>restored.progress&&travelling.runs===0&&travelling.total===48);
    assert.ok(Math.hypot(restored.x-travelling.x,restored.z-travelling.z)<.001);
    await shot("follow");
    await camera.locator(".sea-manifest-open").tap();
    await follow.waitFor({timeout:5000});
    await follow.tap();
    await page.keyboard.press("Escape");
    assert.ok(!await camera.isVisible());
    const standing=await call("checkFilm");
    assert.ok(!standing.follows&&standing.total===48&&!standing.lens);
    await call("yard");
    assert.equal((await name.innerText()).trim(),en?"Stone Pass":"Каменный перевал");
    await district.click();
    const atOffice=await call("office");
    console.log("To office",atOffice);
    assert.ok(atOffice.arrived && atOffice.wet===0);
    await district.click();
    await page.locator(".mine184-sheet:visible").waitFor({timeout:5000});
    await call("close");
    const delivery=await call("delivery");
    console.log("Mill",delivery);
    assert.ok(delivery.runs===1&&delivery.rows===0&&delivery.total===48&&delivery.floated===48);
    await shot("mill");
    const dry=await call("old");
    console.log("Recovery",dry);
    assert.equal(dry.wet,0);
    assert.equal(dry.trapped,0);
    assert.equal(dry.total,48);
    const early=await call("early");
    console.log("Rafting before mine",early);
    assert.ok(!early.bridge && early.ok && early.distance<.76);
    await shot("early");
    const remote=await call("atCamp");
    assert.equal(remote.total,56);
    await follow.tap();
    const underway=await call("halfway");
    assert.equal(underway.lens,"boom");
    assert.ok(underway.tracked && underway.progress>.43 && underway.runs===1 && underway.total===56);
    await shot("remote");
    const done=await call("arrive");
    assert.equal(done.lens,"boom");
    assert.ok(done.runs===2 && done.rows===0 && done.total===56 && done.floated===56);
    assert.ok((await camera.innerText()).includes(en?"Logs delivered · 8":"Принято брёвен · 8"));
    await shot("receipt");
    const home=await call("settled");
    assert.ok(!home.lens&&!home.follows&&!home.tracked);
    assert.ok(home.runs===2 && home.total===56 && home.floated===56);
    assert.ok(Math.hypot(home.x-remote.x,home.z-remote.z)<.002);
    assert.ok(!await camera.isVisible());
    assert.deepEqual(errors,[]);
    console.log("Log boom, both bridge approaches, foot traffic, downstream delivery and save recovery verified");
  } finally {await page.close();}
}

function trial(mode){
  const w=n.world,p=w.hero,r=n.raft43;
  if(!window.drawBoom){
    window.drawBoom=h.renderer.render;
    h.renderer.render=()=>{};
  }
  const step=(count=1)=>{for(let j=0;j<count;j++)It(W+41);};
  const set=(x,z)=>{
    Object.assign(p,{x,z,vx:0,vz:0,speed:0});
    h.snapCamera();
  };
  const report={};
  if(mode==="start"){
    if(b.sheetOpen)b.closeSheet();
    for(const key of n.reveals195.pending.slice())CampRevealQueue195.ack(n.reveals195,key);
    n.lightClock190=71;
    h.snapCamera();
    step(7);
  }
  if(mode==="atCamp"){
    set(0,1.6);
    r.raft={cargo:{pine:8,birch:0,spruce:0,oak:0},p:0,manual:true};
    step(4);b.openRaft43();
  }
  if(mode==="checkFilm") step(6);
  if(mode==="halfway"){
    for(let i=0;i<240 && r.raft?.p<.469;i++)step();
  }
  if(mode==="arrive"){
    for(let i=0;i<380 && r.raft;i++)step();
    step(62);
  }
  if(mode==="settled")step(71);
  if(mode==="draw"){
    const reach=h.reachView43.land,tiles=reach.tiles;
    const render=h.renderer,gl=render.getContext();
    const full=gl.drawingBufferWidth,high=gl.drawingBufferHeight;
    const a=new Uint8Array(full*high*4),d=a.slice();
    const clock=performance.now,at=performance.now();
    const capture=dest=>{
      h.drawCamp();
      gl.readPixels(0,0,full,high,gl.RGBA,gl.UNSIGNED_BYTE,dest);
      if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR)throw Error("Invalid WebGL frame");
      return render.info.render.triangles;
    };
    let before,after,changed=0;
    try {
      render.render=window.drawBoom;
      performance.now=()=>at;
      reach.tiles=null;
      before=capture(a);
      reach.tiles=tiles;
      after=capture(d);
      for(let j=0;j<d.length;j+=4) if(d[j]!==a[j]||d[j+1]!==a[j+1]||d[j+2]!==a[j+2])changed++;
      if(tiles.held.length||tiles.bounds.some(v=>v.mesh.geometry.index))throw Error("Static geometry not restored");
    } finally {
      reach.tiles=tiles;
      performance.now=clock;
      render.render=()=>{};
    }
    return {before,after,changed};
  }
  if(mode==="east") {
    set(-34.8,brook.z);
    step(3);
  }
  if(mode==="west"||mode==="back"){
    const x=mode==="west"?-47:-34.8,z=brook.z;
    const nav=estateWorkerNav(n.workers),points=nav.path(p.x,p.z,x,z)||[];
    let cuts=0,u=p.x,v=p.z;
    for(const [a,c] of points) {
      for(let j=0;j<=32;j++) if(streamBlocked(u+(a-u)*j/32,v+(c-v)*j/32,true)) cuts++;
      u=a;v=c;
    }
    const ok=campJournal.navigateToTask({spot:{x,z}});
    let wet=0,high=0;
    for(let i=0;i<174;i++){
      step();high=Math.max(high,h.hero.root.position.y);
      if(streamBlocked(p.x,p.z,true)) wet++;
      if(i>3&&!tapWalk.path.length) break;
    }
    Object.assign(report,{ok,wet,high,distance:Math.hypot(x-p.x,z-p.z),worker:points.length,cuts});
  }
  if(mode==="save"){
    set(brook.x,brook.z);step(3);M();
  }
  if(mode==="close"){b.closeSheet();step(4);}
  if(mode==="yard"){
    b.closeSheet();set(-34.91,-86.1);step(8);
  }
  if(mode==="office"){
    let wet=0,arrived=false;
    for(let i=0;i<335 && tapWalk.path.length;i++) {
      step();if(streamBlocked(p.x,p.z,true))wet++;
    }
    step(8);
    arrived=campMineNear184(n,CAMP_MINE_OFFICE184);
    Object.assign(report,{arrived,wet});
  }
  if(mode==="delivery"){
    set(-44.1,-71.3);
    for(let j=0;j<570&&r.raft;j++)step();
    step(9);
  }
  if(mode==="early"){
    // Level two township and a sawmill, before the smelter.
    n.township38.level=2;
    n.expedition.started=false;
    const built=n.isBuilt;
    n.isBuilt=function(id){return id==="smelter"?false:built.call(this,id)};
    campMineGround184(n);
    set(-33.5,-90.5);step(6);
    report.ok=campJournal.navigateToTask({spot:campRaftBoom43});
    for(let i=0;i<90 && tapWalk.path.length;i++) step();
    report.distance=Math.hypot(p.x+36.1,p.z+91);
  }
  if(mode==="old"){
    let wet=0;
    for(const [x,z] of [[-39.52,-91],[-39.81,-94.6],[-42,-83],[-40.7,-88.9],[-44.2,-85.64]]){
      set(x,z);estateSavedActor(n);step(2);
      if(streamBlocked(p.x,p.z,true)||!w.inAreas(p.x,p.z))wet++;
    }
    // Also test every slice of the narrow path between the cliff cabin
    // and the west bank. Reloading an old river save must be idempotent.
    let trapped=0;
    for(let j=0;j<=57;j++){
      set(-40.28,-91.42+j*.053);estateSavedActor(n);
      const x=p.x,z=p.z;
      if(streamBlocked(x,z,true)||!w.inAreas(x,z))wet++;
      w.collide();
      if(Math.hypot(p.x-x,p.z-z)>.002)trapped++;
    }
    Object.assign(report,{wet,trapped});
  }
  const view=h.reachView43;
  const rows=view?.floating?.visible?view.loads.get("float")?.m?.children?.length||0:0;
  const total=[r.raft?.cargo,r.hand,r.intake,r.boards].reduce((sum,mix)=>sum+campRaftCount43(mix),r.saw?1:0);
  return {...report,rows,total,progress:r.raft?.p,x:p.x,z:p.z,height:h.hero.root.position.y,
    ready:!!(w.logChannel&&w.mineMask184),bridge:h.reachView43?.land?.bridge?.visible,step:campBootSurface198(n,p.x,p.z),
    lens:n.seaView.site,follows:!!(h.selectCam&&h.lookAt),sailing:n.seaView.sailing,
    tracked:!!view?.land?.root.visible,runs:r.runs,floated:r.floated};
}
