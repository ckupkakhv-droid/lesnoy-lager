import assert from "node:assert/strict";
import {join} from "node:path";
import {readFile,writeFile} from "node:fs/promises";
import {installDriver} from "./driver.mjs";
import {measureHud} from "./hud-check.mjs";

export async function checkVoyage(browser,url,errors) {
  const en=(process.env.CAMP_LOCALE || "ru").startsWith("en");
  const quiet=!!process.env.CAMP_CALM;
  const basic=!!process.env.CAMP_NO_YARD;
  assert.ok(process.env.CAMP_SAVES,"Supply saves from test:campaign");
  const data=JSON.parse(await readFile(join(process.env.CAMP_SAVES,"chapter-10.json"),"utf8"));
  assert.equal(data.estate.journal.stamped,10);
  assert.ok(!data.estate.forestLine38.rail && !data.estate.coast160 && !data.estate.mine184);
  const notes=data.estate.reveals195;
  notes.seen.push(...notes.pending.splice(0));
  data.settings.lang=en?"en":"ru";
  const page=await browser.newPage({locale:en?"en-US":"ru-RU",viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:.87,reducedMotion:quiet?"reduce":"no-preference"});
  page.setDefaultTimeout(95000);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",res=>{if(res.status()>=400) errors.push(res.status()+" "+res.url());});
  page.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
  const yard=[];
  page.on("request",req=>{
    if(/\/(?:yard-gravel|weatherboards)-v1\.webp/.test(req.url())) yard.push(req.url());
  });
  if(basic) for(const key of ["yard-gravel","weatherboards"])
    await page.route("**/world/"+key+"-v1.webp*",route=>route.fulfill({status:204}));
  const dir=process.env.CAMP_SHOTS;
  const call=mode=>page.evaluate(mode=>window.campDriver(mode),mode);
  const shot=id=>dir && page.screenshot({path:join(dir,id+".png"),scale:"css"});
  const draw=async id=>{if(dir){await call("draw");await shot(id);}};
  const save=async id=>{
    const v=await call("save");
    const raw=await page.evaluate(()=>localStorage.getItem("lesnoy-lager-save"));
    if(dir) await writeFile(join(dir,id+".json"),raw);
    return v;
  };
  await page.addInitScript(saved=>{
    if(!sessionStorage.getItem("trial")) {
      localStorage.setItem("lesnoy-lager-save",JSON.stringify(saved));
      sessionStorage.setItem("trial","true");
    }
    Date.now=()=>JSON.parse(localStorage.getItem("lesnoy-lager-save")).updated;
  },data);
  await installDriver(page,888,voyageTrial,process.env.CAMP_QUALITY||"low");
  const open=async()=>{
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    await page.evaluate(()=>document.fonts.ready);
    return call("start");
  };
  const press=async id=>{
    const selector=/^[a-z]/.test(id)?'[data-sea="'+id+'"]':id;
    const target=page.locator(selector+":visible").first();
    await target.tap({timeout:8000});
    await page.waitForTimeout(73);
  };
  const resize=async(width,height)=>{
    await page.setViewportSize({width,height});
    await call(3);
    await page.waitForTimeout(180);
  };
  const info=(key,v)=>console.log(key,JSON.stringify(v));
  const failures=[];
  async function hud(id) {
    for(const [width,height] of [[320,568],[568,320],[667,375],[844,390],[740,600],[768,1024],[1280,720],[390,844]]) {
      await resize(width,height);
      const issues=await page.evaluate(measureHud,{stamp:10,gems:data.camp.gems});
      if(issues.length) {
        failures.push([id,width,issues]);
        console.log("HUD",id,width,issues);
        await shot(id+"-"+width);
      }
    }
  }
  try {
    let v=await open();
    info("Chapter 10",v);
    await press(".camp-journal-button");
    await shot("journal");
    await press("[data-cj=chronicle]");
    await shot("chronicle");
    await press("[data-cc-expedition]");
    await shot("letter");
    await press("join");
    assert.equal((await call(4)).credit,2100);
    await shot("begin");
    await press("go-mine");
    v=await call(7);
    info("Pass",v);
    assert.ok(v.mine);
    await draw("pass");
    await press(".sea-log");
    await shot("estimate");
    await press("build-mine");
    v=await call(96);
    info("Adit",v);
    assert.equal(v.phase,1);
    assert.equal(v.coins,data.camp.coins);
    await shot("adit");
    await press(".unlock195-primary");
    v=await call(44);
    info("Face",v);
    assert.ok(v.face && !v.path);
    await draw("vein");
    await hud("vein");
    for(let i=0;i<2;i++) {
      await press(".mine184-open");
      if(!i){await call(3);await draw("strike");}
      v=await call(22);
      assert.equal(v.oreTotal,(i+1)*3);
    }
    const passCamera=page.locator(".sea-view");
    await press(".sea-guide");
    await call(1);
    assert.ok(await passCamera.isVisible());
    await draw("haul");
    await press(".sea-view>button");
    await call(3);
    await press(".sea-log");
    await press("cart");
    await call(2);
    assert.ok(await passCamera.isVisible());
    for(const [id,at,s] of [["empty","back",.66],["load","out",.85],
      ["bridge","out",2.5],["yard","out",5.5],["dump","dock",.5]]) {
      for(let j=0;j<90 && (v.cart!==at || v.haulSec<s);j++) v=await call(1);
      console.log("Found",id,at,v.cart,v.haulSec);
      assert.equal(v.cart,at);
      assert.equal(v.offshore,false);
      assert.ok(v.watching && v.face);
      await draw(id);
    }
    v=await call(21);
    assert.ok(!v.watching && v.face);
    await draw("delivered");
    info("Cart",v);
    assert.equal(v.store,6);
    await press(".sea-guide");
    await shot("forge");
    await press("cast");
    v=await call(4);
    assert.equal(v.watching,!quiet);
    if(quiet) {
      await press(".sea-guide");
      v=await call(1);
    }
    assert.ok(v.watching);
    await draw("foundry");
    v=await call(18);
    assert.equal(v.pouring,!quiet);
    assert.ok(v.cast>0 && v.store===0 && !v.anchored && v.watching);
    await draw("pour");
    const ironShot=await save("hot");
    // A restart while the iron is in the mould must not take another
    // six, award a second grant, or leave the camera stuck at the furnace.
    v=await open();
    assert.ok(!v.watching && v.face && v.store===0 && v.cast>0 && v.cast<=ironShot.cast);
    assert.equal(v.credit,ironShot.credit);
    await press(".sea-guide");
    v=await call(1);
    assert.ok(v.watching && !v.offshore);
    await draw("resumed");
    v=await call(29);
    await draw("cast");
    v=await call(15);
    info("Fittings",v);
    assert.ok(!v.watching && ironShot.credit+3800===v.credit);
    const grant=v.credit;
    v=await call(21);
    assert.equal(v.credit,grant);
    assert.ok(v.anchored && v.store===0 && v.credit>=3800);
    await press(".sea-log");
    await shot("charter");
    assert.equal(yard.length,0);
    await press("go-port");
    v=await call(10);
    info("Bay",v);
    assert.ok(v.bay && !v.port);
    const dock=await call("office");
    assert.equal(dock.tiles,basic?0:2);
    assert.equal(dock.office,true);
    assert.equal(dock.plans,true);
    assert.equal(new Set(yard).size,2);
    assert.equal(dock.clear,true);
    await draw("quay");
    await press(".sea-log");
    await shot("wharf");
    await press("build-port");
    v=await call(96);
    assert.equal(v.port,1);
    await shot("notice");
    await press(".unlock195-primary");
    v=await call(130);
    info("Pier",v);
    assert.ok(v.pier && v.bay && !v.path);
    const updated=await call("office");
    assert.equal(dock.tiles,updated.tiles);
    assert.equal(updated.clear,true);
    assert.equal(yard.length,2);
    await draw("pier");
    await hud("pier");
    await press(".sea-log");
    await shot("first");
    await press("order-48");
    v=await call(27);
    info("Loading",v);
    await draw("loading");
    await press(".sea-guide");
    await call(1);
    const signal=page.locator(".sea-signal");
    assert.ok(await signal.isVisible());
    const hit=async()=>signal.evaluate(root=>{
      const a=root.querySelector(".signal-zone i").getBoundingClientRect();
      const p=root.querySelector(".signal-zone b").getBoundingClientRect();
      const choices=[...root.querySelectorAll(".signal-options button")];
      if(choices.length===1)return +(p.x+p.width/2>=a.x && p.x+p.width/2<=a.right);
      return choices.findIndex(node=>{
        const r=node.getBoundingClientRect();
        return r.x+r.width/2>a.x && r.x+r.width/2<a.right;
      });
    });
    const target=await hit();
    await shot("signal");
    const option=idx=>signal.locator(".signal-options button").nth(idx).tap();
    if(quiet) {
      assert.ok(target>=0);
      await option((target+1)%3);
    } else {
      assert.equal(target,0);
      await option(0);
    }
    assert.ok(await signal.isVisible());
    assert.equal((await call(5)).shift,0);
    if(quiet) await option(target);
    else {
      for(let j=0;j<20 && !await hit();j++) await call(1);
      assert.equal(await hit(),1);
      await page.keyboard.press("Space");
    }
    assert.ok(!await signal.isVisible());
    v=await call(3);
    assert.ok(v.shift>14 && v.shift<15);
    await shot("fast");
    await save("loading");
    if(process.env.CAMP_FLEET) {
      v=await open();
      assert.ok(v.shift>13 && v.shift<15 && v.qty===48);
    }
    for(let i=0;i<20 && !v.clear;i++) v=await call(35);
    info("Manifest",v);
    assert.equal(v.qty,48);
    assert.equal(v.loaded,48);
    assert.ok(v.clear);
    await draw("loaded");
    await hud("loaded");
    await press(".sea-log");
    await shot("ready");
    await press("launch");
    v=await call(43);
    info("At sea",v);
    await draw("at-sea");
    assert.equal(v.ship,"sailing");
    assert.equal(v.cash,0);
    const watching=page.locator(".sea-view");
    assert.equal(await watching.isVisible(),!quiet);
    if(quiet) {
      await press(".sea-guide");
      await call(4);
      assert.ok(await watching.isVisible());
    }
    await resize(844,390);
    await draw("underway");
    await resize(390,844);
    await page.keyboard.press("Escape");
    assert.ok(!await watching.isVisible());
    await call(4);
    await press(".sea-guide");
    await call(3);
    assert.ok(await watching.isVisible());
    await save("sailing");
    v=await open();
    assert.equal(v.ship,"sailing");
    assert.ok(!await watching.isVisible());
    await call(4);
    await press(".sea-guide");
    assert.ok(await watching.isVisible());
    v=await call(0);
    for(let i=0;i<64 && v.atSea<15.5;i++) v=await call(1);
    assert.equal(v.ship,"sailing");
    assert.equal(v.cash,0);
    assert.match(await watching.locator("header").innerText(),/Unloading|Разгрузка/);
    await draw("first-handover");
    assert.equal(v.transfer,2);
    v=await call(24);
    info("Paid",v);
    assert.equal(v.cash,90);
    assert.equal(v.done,1);
    assert.equal(v.qty,0);
    assert.equal(v.coins,data.camp.coins+1000);
    await draw("paid");
    assert.ok(await watching.isVisible());
    assert.match(await watching.locator("aside").innerText(),/90 \$/);
    await press(".sea-view>button");
    assert.ok(!await watching.isVisible());
    await call(5);
    await hud("paid");
    v=await call(140);
    await press(".sea-log");
    await press("tab-workshop");
    await shot("workshop");
    for(const [width,height] of [[320,568],[568,320],[844,390],[390,844]]) {
      await resize(width,height);
      await shot("workshop-"+width);
      const bad=await page.locator(".sea-sheet").evaluate(sheet=>{
        const body=sheet.querySelector(".sea-body");
        const defects=[];
        if(body.scrollWidth>body.clientWidth+1) defects.push("content wider than viewport");
        const r=sheet.getBoundingClientRect();
        if(r.left<0||r.top<0||r.bottom>innerHeight+1||r.right>innerWidth+1) defects.push("sheet outside viewport");
        for(const button of sheet.querySelectorAll("nav button:not([hidden]),.close")) {
          const box=button.getBoundingClientRect();
          if(!button.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2))) defects.push("cannot reach "+button.textContent);
          if(box.right>r.right || box.bottom>r.bottom || box.top<r.top || box.left<r.left ||
             button.scrollWidth>button.clientWidth+1 || button.scrollHeight>button.clientHeight+1) defects.push("clipped "+button.textContent);
        }
        return defects;
      });
      if(bad.length) failures.push(["kit",width,bad]);
    }
    await press("kit-tractor");
    v=await call(5);
    assert.equal(v.cash,15);
    assert.equal(v.tractor,1);
    await shot("installed");
    await press("go-camp");
    v=await save("trading");
    info("Camp",v);
    assert.ok(!v.mine && !v.bay && v.cash===15 && v.tractor===1);
    v=await open();
    assert.equal(v.cash,15);
    assert.equal(v.done,1);
    assert.equal(v.tractor,1);
    assert.equal(v.stamps,10);
    assert.deepEqual(errors,[]);
    assert.deepEqual(failures,[]);
    console.log("Ore delivery, casting across reload, one grant, wharf, first payment, tractor and return verified.");
  } catch(e) {
    console.error(failures,errors.slice(0,4));
    console.error("State",await call(0).catch(e=>e.message));
    await shot("failure");
    throw e;
  } finally {await page.close();}
}

function voyageTrial(mode) {
  if(mode==="office") {
    const view=h.campPortView160;
    const hero=n.world.hero;
    return Promise.all([view.gravel.loaded,view.planks.loaded]).then(()=>({
      tiles:view.gravel.ready.value+view.planks.ready.value,
      office:!!view.office?.visible,plans:!!view.blueprint172.visible,
      clear:n.world.obstacles.every(o=>!o.port160 || Math.hypot(o.x-hero.x,o.z-hero.z)>=o.r+.3499)
    }));
  }
  if (!window.seaRender) {
    window.seaRender=h.renderer.render;
    h.renderer.render=()=>{};
  }
  if(mode==="start"){
    h.snapCamera();
    for(let i=0;i<9;i++) It(W+41);
  }
  if(mode===3) h.resize();
  if(Number.isFinite(mode)) for(let i=0;i<mode;i++) It(W+150);
  if(mode==="save") M();
  if(mode==="draw") {
    h.nextDrawAt=0;h.renderer.render=window.seaRender;It(W+41);
    const gl=h.renderer.getContext();
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
    h.renderer.render=()=>{};
  }
  const {x,z}=n.world.hero,s=n.mine184,t=n.port160,v=n.expedition;
  return {x,z,stamps:n.campJournal.stamped,mine:expeditionZone(n)==="mine",face:campMineNear184(n,CAMP_MINE_DIG184,1.6),
    cast:v.casting,pouring:h.mineView184?.casting?.jet.visible,watching:n.seaView.active,
    cart:s.haul.at,haulSec:s.haul.seconds,offshore:n.seaView.offshore,
    phase:s.phase,path:tapWalk.path.length,oreTotal:s.iron+s.haul.iron+s.haul.store.iron,store:s.haul.store.iron,
    credit:v.credit,anchored:v.anchored,bay:expeditionZone(n)==="port",port:t.works172.level,
    pier:Math.hypot(x-seaPier.x,z-seaPier.z)<3,ship:t.ship.phase,atSea:t.ship.elapsed,transfer:h.campPortView160?.arrival?.quantity?.count,done:t.done,stock:t.stock,
    qty:t.order?.qty||0,loaded:t.order?.loaded||0,clear:t.order?.state==="ready"&&campPortClear167(t),
    cash:s.cash,coins:n.coins,tractor:v.kits.tractor,shift:v.shift,kind:b.sheetKind};
}
