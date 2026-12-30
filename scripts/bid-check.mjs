import assert from "node:assert/strict";
import {join} from "node:path";
import {readFile} from "node:fs/promises";
import {installDriver} from "./driver.mjs";

// A real, mid-pour save made by --voyage. Only the extra board on the
// stockpile is staged here, to make its arrival land inside the pointer press.
export async function checkBid(browser,url,errors) {
  const en=(process.env.CAMP_LOCALE || "ru").startsWith("en");
  const data=JSON.parse(await readFile(join(process.env.CAMP_SAVES,"hot.json"),"utf8"));
  data.settings.lang=en?"en":"ru";
  const page=await browser.newPage({locale:en?"en-US":"ru-RU",viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:.75,reducedMotion:"reduce"});
  page.setDefaultTimeout(75000);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
  const dir=process.env.CAMP_SHOTS;
  const call=mode=>page.evaluate(mode=>window.campDriver(mode),mode);
  const shot=id=>dir && page.screenshot({path:join(dir,id+".png"),scale:"css"});
  await page.addInitScript(saved=>{
    localStorage.setItem("lesnoy-lager-save",JSON.stringify(saved));
    Date.now=()=>saved.updated;
  },data);
  await installDriver(page,888,bidTrial,process.env.CAMP_QUALITY||"low");
  const press=async target=>{
    await target.scrollIntoViewIfNeeded();
    const box=await target.boundingBox();
    await page.mouse.move(box.x+box.width*.5,box.y+box.height*.52);
    await page.mouse.down();
  };
  try {
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    await page.evaluate(()=>document.fonts.ready);
    const start=await call("start");
    assert.ok(start.cast>0 && !start.anchored && start.mine);
    const guide=page.locator(".sea-guide:visible");
    await press(guide);
    const completed=await call(42);
    assert.ok(completed.anchored && completed.mine && !completed.cast);
    await page.mouse.up();
    const end=await call(2);
    assert.ok(end.mine && !end.bay && !end.watching);
    assert.equal(end.credit,start.credit+3800);
    assert.equal(end.kind,"expedition");
    await page.locator(".sea-card [data-sea=go-port]").tap({timeout:4000});
    const v=await call(8);
    assert.ok(v.bay && !v.started);
    await guide.tap();
    const bid=page.locator("[data-sea=build-port]");
    const button=await bid.elementHandle();
    const changed=await bid.getAttribute("data-token");
    assert.equal(changed,v.token);
    await press(bid);
    const next=await call("board");
    assert.equal(v.total-next.total,30);
    assert.equal(next.own,v.own+1);
    await page.mouse.up();
    const check=await call(0);
    assert.equal(check.coins,v.coins);
    assert.equal(check.credit,v.credit);
    assert.equal(check.own,next.own);
    assert.ok(!check.started);
    assert.equal(await bid.getAttribute("data-token"),next.token);
    assert.match(await bid.innerText(),/Подтвердить|Confirm/i);
    assert.equal(await button.evaluate(b=>b===document.querySelector("[data-sea=build-port]")),true);
    const note=await page.locator(".sea-note").innerText();
    assert.match(note.replace(/[\s,]/g,""),new RegExp(v.total+"→"+next.total));
    await shot("new-price");
    // Make another change while the space bar is held down, and let the
    // normal timer repaint the button before the browser delivers click.
    await button.focus();
    await page.keyboard.down("Space");
    await call("board");
    const again=await call(3);
    assert.notEqual(again.token,next.token);
    assert.ok(await button.evaluate(b=>document.activeElement===b));
    await page.keyboard.up("Space");
    const latest=await call(0);
    assert.equal(latest.credit,v.credit);
    assert.ok(!latest.started);
    assert.equal(latest.own,again.own);
    assert.equal(latest.coins,v.coins);
    assert.equal(await bid.getAttribute("data-token"),latest.token);
    for(const [width,height] of [[320,568],[568,320],[390,844]]) {
      await page.setViewportSize({width,height});
      await bid.scrollIntoViewIfNeeded();
      assert.ok(await button.evaluate(b=>{
        const {x,y,width,height}=b.getBoundingClientRect();
        return b.isConnected && b.scrollWidth<=b.clientWidth+1 &&
          document.elementFromPoint(x+width/2,y+height/2)===b;
      }));
      await shot("confirm-"+width);
    }
    await bid.tap({timeout:4000});
    const paid=await call(0);
    assert.ok(paid.started);
    assert.equal(v.credit+v.coins-paid.credit-paid.coins,latest.total);
    assert.equal(paid.owned,latest.owned-latest.own);
    assert.deepEqual(errors,[]);
    console.log("Pinned pour, rejected two changed quotes, focus and touch preserved. Confirmed",v.total,next.total,latest.total);
  } catch(e) {
    console.error(errors.slice(0,4),await call(0).catch(e=>e.message));
    await shot("failure");
    throw e;
  } finally {await page.close();}
}

function bidTrial(mode) {
  if(mode==="start"){
    h.renderer.render=()=>{};
    h.snapCamera();
    for(let i=0;i<9;i++) It(W+41);
  }
  if(Number.isFinite(mode)) for(let i=0;i<mode;i++) It(W+150);
  const stock=n.pads.get("saw_out").stock;
  if(mode==="board") stock.push(campYardTimber38[0]);
  const v=n.expedition,quote=seaSite(n,"port")?.quote;
  return {mine:expeditionZone(n)==="mine",bay:expeditionZone(n)==="port",watching:n.seaView.active,
    anchored:v.anchored,credit:v.credit,cast:v.casting,coins:n.coins,kind:b.sheetKind,token:quote?.token,
    own:quote?.own,total:quote?.total,owned:n.bag.length+stock.length,started:n.port160.works172.left>0};
}
