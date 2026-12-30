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
      const portrait=process.env.CAMP_FLIP?i%2===0:i%2===1;
      await page.setViewportSize(portrait?{width:390,height:844}:{width:720,height:440});
      await step(3);
      await tap(".sea-log");
      await tap(i===0?"tab-workshop":"tab-sites");
      await capture("desk"+i);
      assert.equal((await tap("observe-"+i)).camera,i);
      const qa=await step({rig:i});
      console.log("Rig "+i,qa);
      assert.ok(qa.clear>0 && qa.clear<.07 && qa.peak>2.3 && qa.loaded);
      assert.ok(qa.joint<.00002 && qa.slide<.00002);
      assert.ok(qa.still<.00001);
      assert.equal(qa.storage,4);
      assert.ok(qa.clearance>.30 && qa.grounded,JSON.stringify(qa));

      const phases=i===0?[["out",.55],["cut",.48],["cut",.672],["cut",.82],["haul",.08],["haul",.47],["haul",.69]]:
        i===1?[["out",.49],["cut",.45],["haul",.45]]:
        i===2?[["cut",.48],["cut",.67],["haul",.47],["haul",.76]]:[["cut",.47],["haul",.48]];
      phases.push(["unload",.16],["unload",.427],["unload",.71]);
      if(process.env.CAMP_CROWN) {
        phases.splice(0,phases.length,["cut",.43],["cut",.636],["haul",.06],["haul",.47],["unload",.461]);
      }
      const wet=!!process.env.CAMP_WET;
      if(wet) {
        // The front and trailing tyres meet different patches on each road.
        const marks=[[.64,.78,.324,.435],[.685,.844,.194,.327],[.601,.722,.271,.389],[.584,.783,.416,.609]][i];
        phases.splice(0,phases.length,...marks.map((p,k)=>[k<2?"out":"haul",p]));
      }
      for(const [phase,progress] of phases) {
        const night=i===2 || (i===3 && phase==="haul");
        const v=await step({i,phase,progress,night,wet,debug:!!process.env.CAMP_PROFILE,compare:!!process.env.CAMP_COMPARE});
        const key=i+phase+Math.round(progress*100);
        console.log(key,JSON.stringify(v));
        await capture(key);
        if(wet) assert.equal(v.ripples>0,!reduce,key+" wake");
        assert.equal(v.camera,i);
        assert.equal(v.phase,phase==="unload"?"haul":phase);
        if(phase==="unload") assert.ok(v.unloading>0 && v.waiting===false);
        if(process.env.CAMP_COMPARE) {
          assert.equal(v.diff,0,key);
          assert.ok(v.triangles<=v.reference,key);
        }
        assert.equal(v.packed,phase==="haul" || phase==="unload");
        assert.equal(v.bundle,true);
        if(phase==="cut") assert.ok(v.steppedBack && v.sight,key);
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
  if(Number.isInteger(arg?.rig)) {
    const idx=arg.rig;
    const v=h.campPortView160.fleet[idx];
    const spec=campPortGrovePlans160[idx],tool=v.rig;
    const pose=haulPose({phase:"cut",elapsed:0},idx);
    let clear=999,peak=0,loaded=false,joint=0,slide=0,still=0;
    const world=new T(),anchor=new T(),top=new T();
    for(let i=0;i<=200;i++) {
      const crew={phase:"cut",progress:i/200};
      v.paint(pose,crew,3,1,false,h.woodlandFX,CAMP_PORT_ORIGIN160);
      if(!v.logs.visible || !v.glass.visible) throw Error("Missing pack or cabin");
      const {x,y}=v.logs.position;
      if(i<=91) {
        for(const dx of [-.18,.18]) for(const dz of [-1.145,0,1.145]) {
          anchor.set(dx,-.495,dz);
          v.logs.localToWorld(anchor);
          const ground=roadHeight(anchor.x-CAMP_PORT_ORIGIN160.x,anchor.z-CAMP_PORT_ORIGIN160.z);
          clear=Math.min(clear,anchor.y-ground);
        }
      }
      peak=Math.max(peak,y);
      if(Math.abs(x)<.075 && y<1.58) loaded=true;
      if(Math.abs(Math.abs(x)-.79)<.619 && y<2.71) throw Error("Loader clipped a stake at "+i);
      tool.bar.getWorldPosition(world);
      tool.grip.getWorldPosition(anchor);
      joint=Math.max(joint,world.distanceTo(anchor));
      top.set(0,-.119,-.814);
      tool.reach.localToWorld(top);
      anchor.set(0,0,-1);
      tool.piston.localToWorld(anchor);
      slide=Math.max(slide,top.distanceTo(anchor));
      if(v.lift.carrying && (Math.abs(tool.jawA.rotation.z)>.001 || Math.abs(tool.jawB.rotation.z)>.001)) throw Error("Open claws");
      if(Math.abs(v.logs.position.x-v.lift.x)>.001 && v.lift.carrying) throw Error("Detached");
    }
    for(let i=0;i<128;i++) {
      const crew={phase:"out",elapsed:.52*spec.haul*i/128};
      v.paint(haulPose(crew,idx),crew,3,17,true,null,CAMP_PORT_ORIGIN160);
      if(v.glass.visible) throw Error("Interior LOD");
      v.logs.getWorldPosition(world);
      if(!i) anchor.copy(world);
      still=Math.max(still,anchor.distanceTo(world));
    }
    // Exercise the real restore/tick code in isolation. Never edit the
    // save used by the four journeys or their active production queues.
    let storage=0;
    for(const destination of ["common","port"]) for(const room of [0,43]) {
      const stock=destination==="port"?"warehouses":"common";
      const cap=stock==="warehouses"?campPortCap160:campPortCommonCap160;
      const incoming=destination==="port"?17:0;
      const count=cap-room-incoming;
      const crew={hired:true,phase:"haul",cargo:32,destination,elapsed:spec.haul-1.63};
      const state=campPortRestore160({open:true,[stock]:{pine:count},inbound:{oak:incoming},crews:{[idx]:crew}});
      const restart=raw=>campPortRestore160(JSON.parse(JSON.stringify(raw)));
      const current=restart(state);
      const player={};
      const haul=current.crews[idx];
      if(haul.canUnload!==(room>=32)) throw Error("Bad available space");
      v.paint(haulPose(haul,idx),haul,3,1,false,null,CAMP_PORT_ORIGIN160);
      const onDeck=Math.abs(v.logs.position.y-1.57)<.001 && v.logs.position.x===0;
      if(onDeck!==!room) throw Error("Wrong position at warehouse: "+v.logs.position.toArray());
      for(let k=0;k<20;k++) campPortCrewTick160(player,current,idx,.1);
      if(!room) {
        if(haul.phase!=="wait" || haul.cargo!==32 || campPortTotal160(current[stock])!==count) throw Error("Dropped full load");
        current[stock].pine-=11;
        campPortCrewTick160(player,current,idx,.1);
        if(haul.cargo!==21 || campPortTotal160(current[stock])!==count) throw Error("Partial drop");
        current[stock].pine-=21;
      }
      const resumed=restart(current);
      for(let k=0;k<4;k++) campPortCrewTick160(player,resumed,idx,.1);
      const again=restart(resumed);
      if(again.crews[idx].cargo!==0 || campPortTotal160(again[stock])!==count+(room?32:0)) throw Error("Lost or duplicate cargo");
      storage++;
    }
    let clearance=Infinity,grounded=true;
    const grove=h.campPortView160.groves[idx];
    for(const p of grove.sites175) {
      const {dx,dz}=p.step;
      for(const q of grove.sites175) if(p!==q)
        clearance=Math.min(clearance,Math.hypot(p.x-dx-q.x,p.z-dz-q.z)-.153*q.size);
      if(Math.abs(p.y-roadHeight(p.x,p.z))>.009) grounded=false;
    }
    return {clear,peak,loaded,joint,slide,still,storage,clearance,grounded};
  }
  if(!arg?.phase) return {camera:n.seaView.vehicle,hero};
  const {i,phase,progress,night,debug,compare}=arg;
  const p=n.port160,crew=p.crews[i];
  const marks=h.campPortView160.wake;
  if(arg.wet) marks.advance(0,true);
  const onMark=()=>phase==="unload"?
    crew.phase==="haul" && Math.abs(haulPose(crew,i).unload-progress)<.014:
    crew.phase===phase && crew.progress>=progress-.02 && crew.progress<=progress+.02;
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
  let diff=0,reference=0;
  const triangles=r.info.render.triangles,calls=r.info.render.calls;
  if(compare) {
    const snap=()=>{
      const w=gl.drawingBufferWidth,height=gl.drawingBufferHeight;
      const bytes=new Uint8Array(w*height*4);
      gl.readPixels(0,0,w,height,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
      if(gl.isContextLost() || gl.getError()!==gl.NO_ERROR) throw Error("Readback");
      return bytes;
    };
    const render=()=>{
      r.shadowMap.needsUpdate=true;
      r.render=window.drawTruck;
      h.drawCamp();
      r.render=()=>{};
      return snap();
    };
    const visible=render();
    const groups=Array.from(h.batches.groups).filter(g=>g.tree);
    for(const g of groups) g.tree=false;
    const all=render();
    reference=r.info.render.triangles;
    for(const g of groups) g.tree=true;
    for(let k=0;k<all.length;k+=4) if(all[k]!==visible[k]||all[k+1]!==visible[k+1]||all[k+2]!==visible[k+2]) diff++;
    render();
  }
  const v=h.campPortView160.fleet[i],truck=v.root.position,t=haulPose(crew,i);
  const inFrame=Math.hypot(h.camLook.x-CAMP_PORT_ORIGIN160.x-t.x,h.camLook.z-CAMP_PORT_ORIGIN160.z-t.z);
  const onRoad=Math.hypot(t.x-truck.x,t.z-truck.z)<.001 && v.root.visible;
  const portrait=h.camera.aspect<1;
  let steppedBack=false,sight=true;
  if(phase==="cut") {
    const p=h.campPortView160.actors.get(i)?.root.position;
    const tree=h.campPortView160.groves[i].sites175[crew.tree];
    const dx=p.x-CAMP_PORT_ORIGIN160.x,dz=p.z-CAMP_PORT_ORIGIN160.z;
    steppedBack=Math.abs(Math.hypot(tree.x-dx,tree.z-dz)-.655)<.003 &&
      Math.abs(p.y-roadHeight(dx,dz))<.014;
    // This tree used to obscure the forwarder's lamps on the third
    // portrait route. A thin crown crossing the cab must not be missed.
    const guard=n.seaView.frameCab(),corner=new T(.612,1.12,2.36);
    corner.applyMatrix4(v.body.matrixWorld).lerp(h.camera.position,.43);
    sight=guard.blocks({center:corner,radius:.025});
    if(i===2 && portrait) {
      const g=[...h.batches.groups].find(g=>g.mesh===h.campPortView160.groves[i].standing);
      if(g.total && g.bounds.length && g.mesh.visible) {
        for(let j=0;j<g.total;j++)
          if(guard.blocks(g.bounds[j],g.shape) && Array.from(g.slots.slice(0,g.camera)).includes(j)) sight=false;
      }
    }
  }
  return {steppedBack,sight,camera:n.seaView.vehicle,phase:crew.phase,progress:crew.progress,unloading:t.unload,waiting:crew.canUnload===false,
    packed:v.logs.visible&&t.load>0,bundle:v.logs.visible,
    onRoad,centered:inFrame<.7,steered:v.wheels.count===6 && Math.abs(v.root.rotation.y-t.yaw)<.001,
    ripples:[0,4,8,12].filter(j=>marks.data[j+3]>0 &&
      Math.hypot(marks.data[j]-t.x,marks.data[j+1]-t.z)<3).length,
    triangles,calls,reference,diff,
    items:debug?items.sort((a,b)=>b[0]-a[0]):undefined};
}
