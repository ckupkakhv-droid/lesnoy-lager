// Earned saves before the upgrade and after each of its three levels.
// Exercise the same mill through the port's ledger and the yard controls.
import {installDriver} from "./driver.mjs";
import {join} from "node:path";
import {readFile,mkdir} from "node:fs/promises";
import assert from "node:assert/strict";

export async function checkBandMill(browser,url,errors) {
  const dir=process.env.CAMP_SHOTS;
  const en=(process.env.CAMP_LOCALE || "ru").startsWith("en"),calm=!!process.env.CAMP_CALM;
  if(dir) await mkdir(dir,{recursive:true});
  const all=["paid-200","paid-1000","paid-5000","finished"];
  const levels=process.env.CAMP_MILLS?process.env.CAMP_MILLS.split(",").map(Number):[3,0,1,2];
  const sizes=[[390,844],[320,568],[568,320],[667,375],[844,390],[740,600],[768,1024],[1280,720]];
  for(const level of levels) {
    const data=JSON.parse(await readFile(join(process.env.CAMP_SAVES,all[level]+".json"),"utf8"));
    assert.equal(data.estate.expedition.kits.mill,level);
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
    await installDriver(page,888,trial,process.env.CAMP_QUALITY||"low");
    const step=arg=>page.evaluate(arg=>window.campDriver(arg),arg);
    const shot=id=>dir && page.screenshot({path:join(dir,"saw-"+level+"-"+id+".png"),scale:"css"});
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
      await page.locator(css+":visible").first().tap({timeout:13500});
      ++clicks;
      return step(2);
    };
    const watch=async()=>{
      if((await step(0)).sheet==="unlock195") await press(".unlock195-later");
      await press(".sea-log");
      await press("tab-workshop");
      return press("observe-mill");
    };
    try {
      const initial=await open();
      assert.equal(initial.level,level);
      assert.equal(initial.hasRoom,false);
      const draw=async id=>{
        const v=await step("draw");
        console.log(id,JSON.stringify(v));
        await shot(id);
        assert.equal(v.camera,"mill");
        assert.equal(v.level,level);
        assert.equal(v.machine,level);
        assert.equal(v.x,initial.x);
        assert.equal(v.z,initial.z);
        assert.ok(!v.outside);
        assert.equal(v.stack,Math.min(v.stock[1],16));
        assert.equal(v.hiddenFrames,0);
        assert.ok(v.calls<16 && v.triangles<15000 && v.triangles>4000);
        assert.equal(v.spray,!calm && v.running && v.progress>.12 && v.progress<.89);
        if(v.running && v.progress>0) assert.ok(Math.abs(v.feed-v.progress)<1e-6);
        if(v.feed>.15 && v.feed<.85) {
          assert.ok(v.log && v.plank);
          assert.ok(Math.abs(v.length-1.18)<1e-6);
        }
        assert.equal(v.visibleDisk,level===0);
        if(calm) assert.equal(v.angle,0);
        return v;
      };
      let v=await watch();
      assert.equal(v.camera,"mill");
      await step("day");
      if(v.running) await step("feed");
      v=await draw("day");
      if(v.running && !calm) assert.ok(v.angle);
      const machine=v.id;
      const bench=await step("bench");
      assert.equal(bench.tested,4);
      assert.deepEqual(bench.stock,bench.benchStock);
      const panel=await press(".sea-manifest-open");
      assert.equal(panel.camera,"");
      assert.ok(panel.mill);
      if(level===3) await shot("controls");
      await press(".estate-mill-panel[open] .mill-inspect");
      v=await draw("back");
      assert.equal(v.id,machine);
      const exit=".sea-view > button:not(.sea-manifest-open)";
      if(level===3) {
        for(const [width,height] of sizes.slice(1)) {
          await page.setViewportSize({width,height});
          await step("resize");
          await step(width>670?"day":"night");
          await step(1);
          v=await draw("view-"+width);
          assert.equal(v.id,machine);
          assert.ok(v.buttons);
        }
      }
      v=await press(exit);
      assert.ok(!v.camera && !v.watching && !v.custom);
      assert.equal(v.x,initial.x);
      assert.equal(v.z,initial.z);
      const seen=await step("save");
      assert.ok(seen.checked>0);
      if(seen.initialRun) assert.ok(seen.boards>0);
      if(!initial.restored[0] && !seen.stock[0]) assert.ok(!seen.running);
      if(level===3) {
        const atSave=await open();
        assert.equal(atSave.machine,0);
        assert.deepEqual(atSave.restored,seen.stock);
        await watch();
        const cuts=await step("limits");
        assert.equal(cuts.checkedLimits,3);
        assert.deepEqual(cuts.stock, cuts.beforeLimits);
        v=await draw("restored");
        await page.keyboard.press("Escape");
        v=await step(2);
        assert.ok(!v.camera && !v.watching && !v.custom);
      }
      assert.deepEqual(errors,[]);
      console.log("Mill",level,clicks,"taps,",seen.checked,"stock checks,",seen.boards,"boards.");
    } catch(e) {
      console.error("At",input,JSON.stringify(await step(0).catch(e=>e.message)).slice(0,840));
      console.error(errors.slice(0,3));
      await shot("failure");throw e;
    } finally {await page.close();}
  }
}


function trial(mode) {
  const r=h.renderer,hero=n.world.hero,I=n.pads.get("saw_in"),O=n.pads.get("saw_out");
  const count=()=>[I.stock.length,O.stock.length,n.estateMill?.log||"",n.sawT];
  let restored,beforeLimits,checkedLimits=0,benchStock,tested=0;
  if(mode==="start"){
    restored=count();
    const canopy=h.updateCampStands;
    h.updateCampStands=function(...args) {
      if(n.seaView.site==="mill") ++window.cutReport.hiddenFrames;
      return canopy.apply(this,args);
    };
    window.bandDraw=r.render;
    window.cutReport={boards:0,checked:0,hiddenFrames:0,initialRun:n.sawWorking()};
    r.render=()=>{};
    h.snapCamera();
    const cut=n.stepSawmill;
    n.stepSawmill=function(dt,help) {
      const was=I.stock.length,before=O.stock.length;
      const raw=this.estateMill?.log||estateMillCut(this).log;
      cut.call(this,dt,help);
      ++window.cutReport.checked;
      const used=was-I.stock.length;
      if(used!==O.stock.length-before || used<0 || used>1) throw Error("Stock mismatch");
      if(used) {
        if(this.sawT>0 || O.stock.at(-1)!==Yc[raw]) throw Error("Wrong plank");
        ++window.cutReport.boards;
      }
    };
    for(let i=0;i<5;i++) It(W+41);
  }
  if(mode==="resize") h.resize();
  if(mode==="night") n.lightClock190=214;
  if(mode==="day") n.lightClock190=84;
  if(Number.isFinite(mode)) for(let i=0;i<mode;i++) It(W+42);
  if(mode==="feed") {
    for(let i=0;i<100 && n.sawWorking() && (n.sawProgress<.379 || n.sawProgress>.553);i++) It(W+57);
  }
  if(mode==="save") {
    for(let i=0;i<120 && window.cutReport.initialRun && !window.cutReport.boards && n.sawWorking();i++) It(W+45);
    M();
  }
  const view=h.valleyRoom;
  if(mode==="bench") {
    // A valid fleet save can have an empty inlet. Exercise every species
    // in a separate world, including the tier-zero circular saw.
    benchStock=count();
    const copy=campRestoreRuntime(JSON.parse(localStorage.getItem("lesnoy-lager-save")),888);
    const input=copy.pads.get("saw_in"),output=copy.pads.get("saw_out");
    for(const kind of ["log_pine","log_spruce","log_oak","log_birch"]) {
      input.stock=[kind];output.stock=[];
      copy.estateMill.log="";copy.estateMill.priority=false;copy.sawT=0;
      const seconds=copy.sawSecFor(kind);
      copy.stepSawmill(seconds*.5);
      view.draw(copy,.05);
      const m=view.machine;
      const mid=m.log.geometry;
      if(m.kind!==kind || !m.log.visible || !m.plank.visible || !m.log.material.map ||
        mid.attributes.position.count!==mid.attributes.uv.count || Math.abs(m.lastFeed230-.5)>.001 ||
        input.stock.length!==1 || output.stock.length) throw Error("Bark or timing on "+kind);
      copy.stepSawmill(seconds*.51);
      if(input.stock.length || output.stock.length!==1 || output.stock[0]!==Yc[kind] || copy.sawWorking())
        throw Error("Wrong product for "+kind);
      ++tested;
    }
    view.draw(n,0);
  }
  if(mode==="limits") {
    // Overflow and empty tests use a second simulation. The real profile
    // remains untouched while the room follows each stop and restart.
    beforeLimits=count();
    const copy=campRestoreRuntime(JSON.parse(localStorage.getItem("lesnoy-lager-save")),888);
    const input=copy.pads.get("saw_in"),output=copy.pads.get("saw_out");
    input.stock=["log_pine"];
    copy.estateMill.log="log_pine";
    copy.estateMill.priority=true;
    copy.sawT=copy.sawSecFor("log_pine")*.5;
    const time=copy.sawT;
    output.stock=Array(output.cap+B.sawmill.needOver).fill("plank_pine");
    const monitor=(active,feed)=>{
      for(let i=0;i<31;i++) view.draw(copy,.1);
      const m=view.machine;
      if(copy.sawWorking()!==active || Math.abs(m.lastFeed230-feed)>.001 ||
        (!active && (m.rpm55 || view.chips.cloud.visible))) throw Error("Unexpected feed at "+feed);
      ++checkedLimits;
    };
    copy.stepSawmill(4,true);
    if(copy.sawT!==time || input.stock.length!==1) throw Error("Overflow consumed a log");
    monitor(false,.5);
    output.stock.pop();
    monitor(true,.5);
    copy.stepSawmill(2);
    if(input.stock.length!==0 || output.stock.length!==output.cap+B.sawmill.needOver) throw Error("Did not resume");
    monitor(false,0);
  }
  if(mode==="draw") {
    h.nextDrawAt=0;r.render=window.bandDraw;It(W+34);
    const gl=r.getContext();
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
    if(gl.isContextLost() || gl.getError()!==gl.NO_ERROR) throw Error("Bad frame");
    r.render=()=>{};
  }
  const m=h.valleyRoom?.machine;
  let outside=false,buttons=true;
  if(mode==="draw" && m){
    const lens=h.valleyRoom.camera;
    for(const [x,y,z] of [[-1.38,.67,.26],[1.2,.69,.26],[-1.04,0,.24],[.94,0,.24],[0,1.773,-.234]]) {
      const pt=new T(x,y,z).project(lens);
      if(Math.abs(pt.x)>.995 || Math.abs(pt.y)>.994 || Math.abs(pt.z)>1) outside=true;
    }
    const items=[...document.querySelectorAll(".sea-view > button")].map(el=>el.getBoundingClientRect());
    for(const box of items) if(box.left<0 || box.right>innerWidth+.5 || box.bottom>innerHeight+.5 ||
      box.height<34 || box.width<64) buttons=false;
    const [a,c]=items;
    if(Math.min(a.right,c.right)>Math.max(a.left,c.left) && Math.min(a.bottom,c.bottom)>Math.max(a.top,c.top)) buttons=false;
  }
  return {x:hero.x,z:hero.z,level:n.expedition.kits.mill,sheet:b.sheetKind,camera:n.seaView.site,
    hasRoom:!!m,mill:!!estateAtlas.mill.open,watching:n.seaView.active,custom:!!h.lookAt||!!h.selectCam,
    machine:m?.band?.level||0,id:m?.rig.id,progress:n.sawProgress,feed:m?.lastFeed230,
    stack:h.valleyRoom?.rack.count,spray:h.valleyRoom?.chips.cloud.visible,log:m?.log.visible,plank:m?.plank.visible,
    length:m?.log.scale.x+m?.plank.scale.x,angle:m?.wheel.rotation.z,visibleDisk:m?.wheel.visible,
    running:n.sawWorking(),stock:count(),restored,beforeLimits,checkedLimits,benchStock,tested,outside,buttons,
    triangles:r.info.render.triangles,calls:r.info.render.calls,...window.cutReport};
}
