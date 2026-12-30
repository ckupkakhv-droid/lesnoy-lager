// Start with an unmodified, earned save written by --voyage. Use native
// touch controls throughout, including hiring, building and signing. Only
// idle production time is accelerated. No editor or test hooks in dist.
import {installDriver} from "./driver.mjs";
import {tradeRoutes} from "../src/js/voyage.js";
import {join} from "node:path";
import {readFile,writeFile,mkdir} from "node:fs/promises";
import assert from "node:assert/strict";

export async function checkFleet(browser,url,errors) {
  const dir=process.env.CAMP_SHOTS;
  const pilot=process.env.CAMP_PILOT==="1";
  const en=(process.env.CAMP_LOCALE || "ru").startsWith("en");
  if(dir) await mkdir(dir,{recursive:true});
  const data=JSON.parse(await readFile(join(process.env.CAMP_SAVES,"trading.json"),"utf8"));
  assert.equal(data.estate.coast160.done,1);
  assert.equal(data.estate.journal.stamped,10);
  assert.equal(data.estate.coast160.largest,48);
  assert.equal(data.estate.expedition.kits.tractor,1);
  assert.equal(data.estate.mine184.cash,15);
  data.settings.lang=en?"en":"ru";
  const page=await browser.newPage({locale:en?"en-US":"ru-RU",viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:.68,reducedMotion:"reduce"});
  page.setDefaultTimeout(155000);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",res=>{if(res.status()>=400) errors.push(res.status()+" "+res.url());});
  page.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
  await page.addInitScript(saved=>{
    if(!sessionStorage.getItem("trade")) {
      localStorage.setItem("lesnoy-lager-save",JSON.stringify(saved));
      sessionStorage.setItem("trade","1");
    }
    Date.now=()=>JSON.parse(localStorage.getItem("lesnoy-lager-save")).updated;
  },data);
  await installDriver(page,888,tradeTrial,process.env.CAMP_QUALITY||"low");
  const step=arg=>page.evaluate(arg=>window.campDriver(arg),arg);
  const shot=id=>dir && page.screenshot({path:join(dir,id+".png"),scale:"css"});
  const draw=async id=>{if(dir){await step("draw");await shot(id);}};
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
  const close=()=>press(".sea-sheet .close");
  const kit=async keys=>{
    await menu("workshop");
    for(const key of keys) {
      const was=await step(0);
      const v=await press("kit-"+key);
      assert.equal(v.kits[key],was.kits[key]+1);
      assert.ok(v.cash<was.cash && v.cash>=0);
      assert.equal(v.cash+v.spent,v.dollars);
    }
    await shot("kit-"+keys.join("-"));
    return close();
  };
  const hire=async idx=>{
    const plan=await menu("sites");
    if(idx!==2) {
      const v=await press("hire-"+idx);
      assert.equal(v.crews,idx+1);
      assert.equal(plan.coins-v.coins,idx===1?4200:12600);
      await shot("crew-"+idx);
      assert.equal((await press("observe-"+idx)).vehicle,idx);
      assert.equal((await press(".sea-view>button")).vehicle,-1);
      return;
    }
    const was=await press("classic-crews");
    assert.equal(was.sheet,"seaPort160");
    await shot("crew-"+idx);
    const v=await press('[data-p160=crew][data-arg="'+idx+'"]');
    assert.equal(v.crews,idx+1);
    assert.ok(v.coins<was.coins && v.coins>=0);
    await press(".port171-sheet [data-k=close]");
  };
  const build=async target=>{
    await menu("sites");
    if((await step(0)).at!=="office") {
      await press("walk-port");
      const arrived=await step(135);
      assert.equal(arrived.at,"office");
      await menu("sites");
    }
    await shot("plans-"+target);
    const paid=await press("build-port");
    assert.ok(paid.left>0);
    const v=await step(150);
    assert.equal(v.level,target);
    console.log("Terminal level",target,"coins",v.coins,"crews",v.crews);
    if(v.sheet==="unlock195") await press(".unlock195-later");
  };
  async function reload(id) {
    const v=await save(id);
    const next=await open();
    for(const key of ["done","cash","dollars","spent","repeat","largest","level","qty","shipped","coins","crews"])
      assert.equal(next[key],v[key],"Persist "+key);
    assert.deepEqual(next.kits,v.kits);
    return next;
  }
  async function sailing(qty) {
    await menu("ships");
    const start=await step(0);
    await shot("offer-"+qty);
    let v=await press("order-"+qty);
    assert.equal(v.qty,qty);
    if(v.path) v=await step(125);
    if(qty===200) {
      assert.ok(v.loaded+v.lift>0);
      await menu("ships");
      const a=await step(0);
      const cancelled=await press("cancel");
      assert.equal(cancelled.qty,0);
      assert.ok(cancelled.stock>=a.stock+a.loaded+a.lift);
      await reload("cancelled");
      await menu("ships");
      v=await press("order-"+qty);
    }
    if(qty===5000) {
      v=await step({wait:12});
      await draw("loading-"+qty);
      v=await reload("mid-lift");
    }
    const before=v.clock;
    v=await step({wait:1600,until:"ready"});
    assert.equal(v.loaded,qty);
    assert.ok(v.clear);
    assert.equal(v.cash,start.cash);
    console.log("Cargo",qty,"loading",Math.round(v.clock-before),"sec","harvest",v.harvest,"stock",v.stock);
    if(qty>=1000) await draw("full-"+qty);
    await menu("route");
    v=await press("launch");
    assert.equal(v.phase,"sailing");
    if(qty===10000) {
      await step(143);
      await press(".sea-guide");
      await draw("deep");
      await press(".sea-view>button");
      await step(3);
      v=await reload("sailing-"+qty);
      assert.equal(v.phase,"sailing");
      assert.equal(v.pilot,pilot?1:0);
      v=await step({wait:(69.9-v.elapsed)/(pilot?1.5:1)+3.4});
      assert.ok(v.elapsed>72 && v.elapsed<75);
      await press(".sea-guide");
      await draw("working-quay");
      assert.match(await page.locator(".sea-view header").innerText(),en?/Unloading/:/Разгрузка/);
      const before=v;
      v=await reload("terminal-transfer");
      assert.equal(v.phase,"sailing");
      assert.equal(v.done,start.done);
      assert.equal(v.cash,start.cash);
      assert.ok(v.elapsed>=before.elapsed && v.elapsed<78);
      await press(".sea-guide");
      await draw("resumed-quay");
      assert.match(await page.locator(".sea-view header").innerText(),en?/Unloading/:/Разгрузка/);
      await press(".sea-view>button");
    }
    v=await step({wait:100,until:"paid"});
    const q=tradeRoutes[qty];
    assert.equal(v.phase,"return");
    assert.equal(v.done,start.done+1);
    assert.equal(v.shipped,start.shipped+qty);
    assert.equal(v.coins,start.coins+q.coins);
    assert.equal(v.cash,start.cash+q.dollars);
    assert.equal(v.cash+v.spent,v.dollars);
    v=await step({wait:20,until:"moored"});
    assert.equal(v.phase,"moored");
    console.log("Voyage",v.done,qty,"chapter",v.stage,"credits",v.coins,"$"+v.cash);
    return save("paid-"+qty);
  }
  try {
    let v=await open();
    await press(".camp-journal-button");
    await press("[data-cj=expedition]");
    await press("go-port");
    v=await step(6);
    assert.equal(v.at,"pier");
    v=await sailing(200);
    await kit(["tractor","crane"]);
    await hire(1);
    v=await sailing(500);
    await kit(["tractor","mill","drill"]);
    await build(2);
    await build(3);
    v=await reload("terminal");
    assert.equal(v.stage,14);
    v=await sailing(1000);
    await kit(["beacon","crane","crane","mill"]);
    await hire(2);
    await menu("ships");
    await press("auto-48");
    await shot("auto");
    await press("go-camp");
    v=await step(4);
    assert.equal(v.at,"camp");
    assert.equal(v.repeat,48);
    v=await reload("repeat");
    const first=v.done;
    v=await step({wait:150,done:first+2});
    assert.equal(v.done,first+2);
    assert.equal(v.cash+v.spent,v.dollars);
    await press(".camp-journal-button");
    await press("[data-cj=expedition]");
    await press("tab-ships");
    v=await press("auto-0");
    assert.equal(v.repeat,0);
    await press("go-port");
    v=await step({wait:90});
    assert.equal(v.done,first+2);
    assert.equal(v.qty,0);
    console.log("Beacon repeated twice and stopped. Stock",v.stock,"coins",v.coins);
    await hire(3);
    v=await sailing(5000);
    await kit(["mill","drill","drill",...(pilot?["pilot"]:[])]);
    v=await sailing(10000);
    assert.equal(v.stage,15);
    assert.equal(v.largest,10000);
    assert.equal(v.crews,4);
    assert.equal(v.shipped,16844);
    if(pilot) {
      assert.equal(v.kits.pilot,1);
      await kit(["pilot"]);
      v=await step(1);
      assert.equal(v.kits.pilot,2);
    } else assert.equal(v.kits.pilot,0);
    assert.ok(Object.entries(v.kits).every(([key,level])=>key==="pilot"||level>0));
    await menu("route");
    await shot("ending");
    await close();
    v=await reload("finished");
    assert.equal(v.stage,15);
    await draw("after");
    assert.deepEqual(errors,[]);
    console.log("Northern route through 10,000 logs",JSON.stringify(v),"taps",clicks);
  } catch(e) {
    console.error("At",input,JSON.stringify(await step(0).catch(e=>e.message)).slice(0,840));
    console.error((await page.locator("body").innerText()).slice(-800));
    await shot("failure");throw e;
  } finally {await page.close();}
}

export function tradeTrial(mode) {
  if(!window.seaRenderer) {
    window.seaRenderer=h.renderer.render;
    h.renderer.render=()=>{};
  }
  const port=n.port160;
  if(mode==="resize") h.resize();
  if(mode==="siding") {
    const hero=n.world.hero, zRail=railBed.z, dt=1/30;
    // The sea campaign can reach this mine before the optional forestry
    // spur. Exercise the branch once it opens too, in this disposable page.
    const spur=n.forestLine38;
    spur.started=spur.crew=spur.rail=true;
    spur.delivered=Math.max(1,spur.delivered);
    campNorthGround38(n);
    const road=(x,z)=>({x,z});
    const nav=estateWorkerNav(n.workers);
    const walk=(x0,z0,x,z)=>{
      tapWalk.cancel();
      Object.assign(hero,{x:x0,z:z0,vx:0,vz:0,speed:0});
      if(!n.world.inAreas(x0,z0) || !n.world.inAreas(x,z)) return "Site locked";
      n.world.collide();
      if(!tapWalk.destination(x,z,null)) return "No route";
      const path=tapWalk.path.map(([x,z])=>[+x.toFixed(2),+z.toFixed(2)]);
      let nearest=1e3;
      for(let i=0;i<840 && tapWalk.path.length;i++) {
        const input=tapWalk.read(idle,dt);
        advanceCampWorld(dt,input);
        if(hero.x> -56.5 && hero.x< -43) nearest=Math.min(nearest,Math.abs(hero.z-zRail));
      }
      return {path,length:path.length,nearest,end:road(hero.x,hero.z),left:Math.hypot(hero.x-x,hero.z-z)};
    };
    const around=walk(-43.11,-101.094,-44.95,-104.36);
    const through=walk(-15.8,-98.4,-15.4,-106.64);
    const returnRoute=walk(-21.7,-106.47,-22.53,-96.31);
    const ready=walk(-46.1,-95.14,-50.5,-95);
    const at=n.world.inAreas(-15,-106);
    Object.assign(hero,{x:-44.7,z:-101.18,vx:0,vz:0,speed:0});
    for(let i=0;i<75;i++) advanceCampWorld(dt,{x:0,y:1});
    const blocked=road(hero.x,hero.z);
    Object.assign(hero,{x:-46,z:zRail+.1,vx:0,vz:0,speed:0});
    advanceCampWorld(dt,idle);
    const out=road(hero.x,hero.z);
    Object.assign(hero,{x:-15.5,z:-103.2,vx:0,vz:0,speed:0});
    campMinePaint184(h,n,dt);
    return {around,through,returnRoute,ready,blocked,out,at,visible:h.mineView184.root.visible,
      same:estateWorkerNav(n.workers)===nav};
  }
  if(mode==="rail-cost") {
    const r=h.renderer,gl=r.getContext(),mask=h.fenceRanges;
    const width=gl.drawingBufferWidth,height=gl.drawingBufferHeight;
    const a=new Uint8Array(width*height*4),d=a.slice();
    const reset=performance.now.bind(performance),at=reset();
    const put=dst=>{
      h.drawCamp();
      gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,dst);
      if(gl.isContextLost() || gl.getError()!==gl.NO_ERROR) throw Error("Bad freight frame");
      return [r.info.render.triangles,r.info.render.calls];
    };
    let original,trimmed,changes=0;
    try {
      r.render=window.seaRenderer;
      performance.now=()=>at;
      h.fenceRanges=null;
      original=put(a);
      h.fenceRanges=mask;
      trimmed=put(d);
    } finally {
      h.fenceRanges=mask;
      performance.now=reset;
      r.render=()=>{};
    }
    for(let i=0;i<a.length;i+=4) if(a[i]!==d[i] || a[i+1]!==d[i+1] || a[i+2]!==d[i+2]) changes++;
    for(const {mesh} of mask.sectors.values()) if(!mesh.visible || mesh.geometry.drawRange.count!==Infinity || mesh.geometry.drawRange.start!==0)
      throw Error("Fence draw state leaked");
    return {original,trimmed,changes};
  }
  if(mode==="rail-profile") {
    h.renderer.render=window.seaRenderer;
    const counters={};
    const backup=[];
    try {
      h.scene.traverseVisible(o=>{
        if(!o.isMesh) return;
        const fn=o.onBeforeRender;
        backup.push([o,fn]);
        o.onBeforeRender=function(r,s,c,g,m,group) {
          let key=this;
          while(!key.name&&key.parent) key=key.parent;
          const count=group?.count??Math.min(g.drawRange.count,g.index?.count??g.attributes.position.count);
          const tri=count/3*(this.isInstancedMesh?this.count:1);
          const name=key.name||"mesh";
          counters[name]=(counters[name]||0)+tri;
          fn.call(this,r,s,c,g,m,group);
        };
      });
      h.drawCamp();
    } finally {
      for(const [o,fn] of backup)o.onBeforeRender=fn;
      h.renderer.render=()=>{};
    }
    return Object.entries(counters).sort((a,b)=>b[1]-a[1]).slice(0,13);
  }
  if(mode==="rail") {
    const m=n.mine184,y=m.yard,v=h.mineView184.yard,d=v.freight;
    const project=(x,yy,z)=>{const p=new T(x,yy,z).project(h.camera);return [p.x,p.y,p.z];};
    const x=v.trainRoot.position.x,z=v.trainRoot.position.z;
    return {train:y.train,caption:document.querySelector(".sea-view header")?.innerText,mask:seaView.maskTrees,
      runs:y.runs,bill:y.bill,store:m.haul.store,sold:[m.soldCoal,m.soldMetal],cash:m.cash,clock:n.time,
      trucks:y.wagon,count:v.run.count,sheet:b.sheetKind,active:seaView.active,tilt:v.run.dump,travel:v.run.travel,x,
      depot:v.hoppers?.visible,engine:d?.engine.mesh.count,trailer:d?.trail.mesh.count,cam:h.camera.position.toArray(),
      pivot:project(x,1.104,z),bay:project(-26.7,.35,z-1.21),hoist:project(-48.5,1.45,z),
      cars:d?.cars.map(v=>[v.c.visible,v.o.visible,v.lift.rotation.x,v.door.rotation.x,...v.shower.map(s=>s.visible)]),
      trees:n.northTrees38.filter(t=>t.x< -17.9 && t.x> -35 && Math.abs(t.z-z)<2.04).length,
      calls:h.renderer.info.render.calls,triangles:h.renderer.info.render.triangles};
  }
  if(mode==="mine") {
    const m=n.mine184,foundry=h.mineView184?.forge;
    return {phase:m.phase,store:{...m.haul.store},miners:m.miners,runs:m.haul.runs,iron:m.iron,metal:m.metal,
      forge:n.expedition.forge,clock:n.time,shaft:m.yard.shaft,level:m.yard.level,oldSmelter:!!n.isBuilt("smelter2"),
      gate:CampMine184.can(n,m,"shaftUp"),deep:CampIronMine193.deep(m),near:seaAtSite(n,"mine"),
      sheet:b.sheetKind,active:seaView.active,crucible:!!foundry?.jet.visible,product:foundry?.tops?.name,
      visible:!!foundry?.shop.visible,obstacle:!!n.world.hasForge,cash:m.cash,spent:n.expedition.spent,
      calls:h.renderer.info.render.calls,triangles:h.renderer.info.render.triangles};
  }
  if(mode==="cloth") {
    const v=h.campPortView160;
    const colors=v.ship.pennant.mesh.geometry.attributes.color;
    return [v.chartered,colors.count,...colors.array.slice(0,3)];
  }
  const cleared=()=>port.order?.state==="ready" && campPortClear167(port);
  const inventory=()=>{
    const known=port.stock+port.queued+port.waiting+port.apron.stock+port.apron.shuttle.cargo+port.train.cargo+port.forklift.cargo+
      port.crews.reduce((a,b)=>a+b.cargo,0)+(port.order?.loaded || 0)+port.shipped+port.localDelivered;
    if(known!==port.harvest+port.imported) throw Error("Timber ledger "+known+" vs "+(port.harvest+port.imported));
  };
  if(mode==="start") {
    h.snapCamera();
    for(let i=0;i<9;i++) It(W+41);
  }
  if(Number.isFinite(mode)) for(let i=0;i<mode;i++) It(W+150);
  if(mode==="draw") {
    h.nextDrawAt=0;h.renderer.render=window.seaRenderer;It(W+41);
    const gl=h.renderer.getContext();
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
    if(gl.isContextLost() || gl.getError()!==gl.NO_ERROR) throw Error("Invalid frame");
    h.renderer.render=()=>{};
  }
  if(mode?.wait) {
    const max=Math.ceil(mode.wait*30);
    for(let i=0;i<max;i++){
      advanceCampWorld(1/30,idle);
      if(i%60===0) inventory();
      if(mode.until==="ready" && cleared() || mode.until==="paid" && port.ship.phase==="return" ||
         mode.until==="moored" && port.ship.phase==="moored" || mode.done && port.done>=mode.done) break;
    }
    for(let i=0;i<4;i++) It(W+95);
  }
  if(mode?.railFrame) {
    const t=n.mine184.yard.train;
    if(t.phase!==mode.railFrame) throw Error("Cannot step "+t.phase+" as "+mode.railFrame);
    const ahead=(mode.pos*t.total-t.time)-.1;
    if(ahead>.001) advanceCampWorld(ahead,idle);
    It(W+51);
  }
  if(mode==="save") M();
  inventory();
  const s=n.expedition,{x,z}=n.world.hero;
  return {x,z,clock:n.time,path:tapWalk.path.length,at:seaAtSite(n,"port")?"office":expeditionZone(n)==="port"?(Math.hypot(x-seaPier.x,z-seaPier.z)<3?"pier":"port"):"camp",
    level:port.works172.level,left:port.works172.left,crews:port.crews.filter(w=>w.hired).length,stage:expeditionStage(n),charter:s.charter,
    cash:n.mine184.cash,coins:n.coins,spent:s.spent,dollars:port.dollars,kits:s.kits,repeat:s.repeat,stock:port.stock,harvest:port.harvest,
    qty:port.order?.qty||0,loaded:port.order?.loaded||0,pilot:port.ship.pilot,lift:port.forklift.cargo,clear:!!cleared(),elapsed:port.ship.elapsed,phase:port.ship.phase,done:port.done,
    shipped:port.shipped,largest:port.largest,sheet:b.sheetKind,vehicle:seaView.vehicle};
}
