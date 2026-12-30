import assert from "node:assert/strict";
import {join} from "node:path";
import {readFile} from "node:fs/promises";
import {installDriver} from "./driver.mjs";
import {measureHud} from "./hud-check.mjs";
import {packingFee} from "../src/js/parcel.js";

// Stock a test copy of a real valley save. Production playthroughs below
// test the same trade using only timber cut and delivered by the crew.
export async function checkParcels(browser,url,errors) {
  const en=(process.env.CAMP_LOCALE || "ru").startsWith("en");
  assert.ok(process.env.CAMP_SAVES,"Supply a directory from test:campaign");
  const data=JSON.parse(await readFile(join(process.env.CAMP_SAVES,"chapter-3.json"),"utf8"));
  assert.equal(data.estate.journal.stamped,3);
  data.estate.journal.guide=true;
  const notes=data.estate.reveals195;
  notes.seen.push(...notes.pending.splice(0));
  data.settings.lang=en?"en":"ru";
  data.cashier.table=0;
  Object.assign(data.hero_pos,{x:5.63,z:2.03});
  const page=await browser.newPage({locale:en?"en-US":"ru-RU",viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:.75,
    reducedMotion:process.env.CAMP_CALM?"reduce":"no-preference"});
  page.setDefaultTimeout(95000);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",res=>{if(res.status()>=400) errors.push(res.status()+" "+res.url());});
  page.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
  const dir=process.env.CAMP_SHOTS;
  const call=mode=>page.evaluate(mode=>window.campDriver(mode),mode);
  const shot=id=>dir && page.screenshot({path:join(dir,id+".png"),scale:"css"});
  await page.addInitScript(saved=>{
    if(!sessionStorage.getItem("trial")) {
      localStorage.setItem("lesnoy-lager-save",JSON.stringify(saved));
      sessionStorage.setItem("trial","true");
    }
    Date.now=()=>JSON.parse(localStorage.getItem("lesnoy-lager-save")).updated;
  },data);
  await installDriver(page,888,marketTrial,"low");
  const open=async()=>{
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    await page.evaluate(()=>document.fonts.ready);
  };
  const button=i=>page.locator('[data-seal="'+i+'"]');
  const choice=()=>page.locator(".parcel-desk").evaluate(panel=>{
    const goal=panel.querySelector("i").innerHTML;
    return Array.from(panel.querySelectorAll("button")).findIndex(el=>el.innerHTML===goal);
  });
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("lesnoy-lager-save")).cashier.checkout);
  // Playwright's locator honours aria-disabled and waits for a new
  // parcel. Tap the physical screen at the same instant to exercise
  // the game's own guard against a duplicate click within this order.
  async function repeat(index) {
    const target=button(index);
    assert.equal(await target.getAttribute("aria-disabled"),"true");
    const box=await target.boundingBox();
    await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
  }
  const failures=[];
  try {
    await open();
    console.log(await call("mill"));
    assert.equal(await call("init"),"ready");
    await page.locator(".camp-bell").tap({timeout:8000});
    const wrong=await choice();
    assert.ok(wrong>=0);
    await button((wrong+1)%3).tap({timeout:8000});
    assert.equal((await read()).buyers[0].seal,-1);
    await repeat(wrong);
    assert.equal((await read()).buyers[0].seal,-1);
    const plain=await call("complete");
    assert.equal(plain.count,1);
    assert.equal(plain.amount,plain.gain);
    assert.ok(plain.amount>0);
    assert.equal(await call("init"),"ready");
    await page.locator(".camp-bell").tap({timeout:8000});
    await page.locator(".parcel-desk").waitFor({timeout:8000});
    for(const [width,height] of [[320,568],[568,320],[667,375],[844,390],[740,600],[768,1024],[1280,720],[390,844]]) {
      await page.setViewportSize({width,height});
      await call("resize");
      await page.waitForTimeout(170);
      const issues=await page.evaluate(measureHud,{stamp:3,gems:data.camp.gems});
      if(issues.length) failures.push({width,height,issues});
      if(dir && (issues.length || [320,568,390,1280].includes(width))) {
        await call("draw");
        await shot("stamps-"+width);
      }
    }
    const match=await choice();
    assert.ok(match>=0);
    const before=await call("status");
    await button(match).tap({timeout:8000});
    const packed=await call("status");
    assert.equal(packed.stamp,1);
    assert.equal(packed.table,before.table);
    assert.equal(packed.purse,before.purse);
    assert.equal((await read()).buyers[0].seal,1);
    await repeat(match);
    await shot("packed");
    await open();
    const restored=await call("status");
    assert.equal(restored.stamp,1);
    assert.equal(restored.table,packed.table);
    assert.equal(restored.purse,packed.purse);
    const extra=await call("complete");
    assert.equal(extra.count,1);
    assert.equal(extra.gain,extra.amount);
    assert.equal(extra.amount,plain.amount+packingFee);
    assert.equal(extra.amount,extra.cash);
    assert.equal(extra.units,plain.units);
    for(const [width,height] of [[320,568],[568,320],[390,844],[1280,720]]) {
      await page.setViewportSize({width,height});
      await call("receipt");
      await page.waitForTimeout(140);
      const issues=await page.evaluate(measureHud,{stamp:3,gems:data.camp.gems});
      const slip=page.locator(".sale-slip");
      assert.equal(await slip.count(),1);
      assert.ok(await slip.isVisible(),"No receipt at "+width);
      assert.match(await slip.innerText(),/44/);
      const positions=await page.evaluate(()=>{
        const mood=document.querySelector(".wl.bub.mood");
        if(!mood) throw Error("The departing buyer has no reaction");
        // A busy renderer may finish this half-second animation before
        // the first measurement. Restart it without changing its CSS.
        const icon=mood.querySelector(".ic");
        const animation=getComputedStyle(icon).animationName;
        mood.style.animation="none";
        icon.style.animation="none";
        void icon.offsetHeight;
        mood.style.removeProperty("animation");
        icon.style.removeProperty("animation");
        const motion=mood.getAnimations({subtree:true});
        const receipt=document.querySelector(".sale-slip").getBoundingClientRect();
        // Sweep the entire entrance, including the moment the icon is tiny.
        const offsets=[];
        for(const m of motion) m.pause();
        for(let i=0;i<21;i++) {
          for(const m of motion) m.currentTime=i*25;
          const box=mood.getBoundingClientRect();
          offsets.push([box.x,box.y]);
          if(getComputedStyle(mood).visibility==="hidden") continue;
          if(Math.min(box.right,receipt.right)>Math.max(box.left,receipt.left)+2 &&
            Math.min(box.bottom,receipt.bottom)>Math.max(box.top,receipt.top)+2)
            throw Error("Customer over payment at "+i*25+"ms");
        }
        for(const m of motion) m.play();
        return {offsets,animated:motion.length,animation};
      });
      if(process.env.CAMP_CALM) assert.equal(positions.animated,0);
      else {
        assert.equal(positions.animation,"rise");
        assert.ok(positions.animated);
      }
      for(const pair of positions.offsets) assert.deepEqual(pair,positions.offsets[0]);
      if(issues.length) failures.push({width,height,issues});
      if(dir && (issues.length || [320,390,568].includes(width))) {
        await call("draw");
        await shot("receipt-"+width);
      }
    }
    console.log("Fair with "+plain.units+" goods. Ordinary receipt "+plain.amount+", packed "+extra.amount+", reload passed");
    assert.deepEqual(errors,[]);
    assert.deepEqual(failures,[]);
  } catch(e) {
    await shot("failure");
    throw e;
  } finally {await page.close();}
}

function marketTrial(mode) {
  const tick=()=>It(W+41);
  if (!window.parcelRender) {
    window.parcelRender=h.renderer.render;
    h.renderer.render=()=>{};
  }
  if(mode==="mill") {
    const test=(withHero,online,managed)=>{
      const save=Bc();
      xS(n,save);
      const g=campRestoreRuntime(JSON.parse(JSON.stringify(save)),888);
      const inlet=g.pads.get("saw_in"),outlet=g.pads.get("saw_out");
      g.builds.get("sawmill2").state=managed?"done":"locked";
      if(!g.isBuilt("hut")) throw Error("No valley crew");
      Object.assign(g.world.hero,{x:inlet.spot.x,z:inlet.spot.z+(withHero?0:4)});
      inlet.stock=["log_pine","log_pine","log_pine"];
      outlet.stock=[];
      g.estateMill.log="";
      g.sawT=0;
      const sec=g.sawSecFor("log_pine");
      let used=0;
      for(let f=0;f<450 && !outlet.stock.length;f++) {
        g.stepSawmill(1/60,online);
        used++;
      }
      if(inlet.stock.length!==2 || outlet.stock[0]!=="plank_pine" || outlet.stock.length!==1)
        throw Error("No one-for-one saw transaction");
      const expected=sec/((online && withHero)?3:1);
      if(Math.abs(used/60-expected)>.02) throw Error("Incorrect assistance time "+used+" "+expected);
      return used;
    };
    return [false,true].map(managed=>[test(true,true,managed),test(false,true,managed),test(true,false,managed)]);
  }
  if(mode==="draw") {
    h.renderer.render=window.parcelRender;
    h.nextDrawAt=0;
    tick();
    h.renderer.render=()=>{};
    return;
  }
  if(mode==="init") {
    if (b.sheetOpen) b.closeSheet();
    for(const key of [...n.reveals195.pending]) CampRevealQueue195.ack(n,key);
    [n.world.hero.x,n.world.hero.z]=ei.playerRing;
    h.snapCamera();
    for(let i=0;i<8;i++)tick();
    n.cashDispatch45.fair=0;
    n.queue=[];n.customers=[];n.spawnT=0;n.serveT=0;n.table=0;
    if(b.sheetOpen) b.closeSheet();
    const pile=n.pads.get("pad_wood");
    for(const p of n.salePads()) p.stock=[];
    pile.stock=Array(8).fill("log_birch");
    n.spawnCustomer([pile],new Map());
    const c=n.customers[0];
    if(!c) throw Error("No shop customer");
    c.n=3;
    n.spawnT=-100;
    marketBell.tick(true);
    return marketBell.button.hidden ? "blocked "+b.sheetKind+" "+marketBell.blocked()+" "+n.playerAtCashier() : marketBell.button.dataset.state;
  }
  if (mode==="resize" || mode===3) {
    h.resize();
    for(let i=0;i<4;i++) tick();
    return;
  }
  if(mode==="receipt") {
    h.resize();
    [n.world.hero.x,n.world.hero.z]=ei.playerRing;
    h.snapCamera();
    const item="log_birch";
    const p=n.pads.get("pad_wood");
    n.customers=[];n.queue=[];
    n.spawnT=-100;n.serveT=0;n.cashDispatch45.fair=25;
    n.bag=["log_pine","log_pine"];
    if(!n.spawnCustomer([p],new Map())) {
      p.stock=Array(8).fill(item);
      n.spawnCustomer([p],new Map());
    }
    for(let i=0;i<32;i++) {n.spawnT=-100;tick();}
    n.customers=[];n.queue=[];
    p.stock=Array(8).fill(item);
    n.spawnCustomer([p],new Map());
    const customer=n.customers[0];
    [customer.x,customer.z]=n.queueSlot(0);
    Object.assign(customer,{n:3,got:Array(3).fill(item),want:item,state:"queue",path:[],seal:1,after:"queue",queueT:0});
    n.queue.push(customer);
    n.serveT=n.serveSec();
    n.spawnT=-100;
    tick();
    return;
  }
  if(mode==="complete") {
    const earned=n.stats.earned;
    n.table=0;
    const paid=[];
    n.drainEvents();
    // Do not spawn a second buyer. Move only this basket and run the real
    // checkout twice, checking that the receipt isn't replayed.
    n.spawnT=-100;
    for(let i=0;i<1500;i++) {
      n.time+=.033;
      n.spawnT=-100;
      n.stepCustomers(.033);
      campTillServe51(n,.033);
      for(const event of n.drainEvents()) if(event.type==="pay") paid.push(event);
    }
    return {gain:n.stats.earned-earned,count:paid.length,amount:paid[0]?.coins,
      units:n.tillReceipt51.qty,cash:n.table};
  }
  return {stamp:n.customers[0]?.seal,purse:n.coins,table:n.table};
}
