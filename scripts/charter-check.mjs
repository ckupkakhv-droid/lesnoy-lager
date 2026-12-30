// Reload the last lift of an earned cargo, verify the pennant, both
// copies of the receipt and the bytes of the downloaded PNG.
import {installDriver} from "./driver.mjs";
import {tradeTrial} from "./fleet-check.mjs";
import {join} from "node:path";
import {readFile,writeFile,mkdir} from "node:fs/promises";
import assert from "node:assert/strict";

export async function checkCharter(browser,url,errors) {
  const engine=browser.browserType().name();
  const dir=process.env.CAMP_SHOTS,old=!!process.env.CAMP_OLD;
  const en=(process.env.CAMP_LOCALE||"ru").startsWith("en");
  if(dir) await mkdir(dir,{recursive:true});
  const file=old?"finished.json":"terminal-transfer.json";
  const data=JSON.parse(await readFile(join(process.env.CAMP_SAVES,file),"utf8"));
  assert.equal(data.estate.coast160.done,old?8:7);
  if(old) delete data.estate.expedition.charter;
  else assert.ok(!data.estate.expedition.charter);
  data.settings.lang=en?"en":"ru";
  const page=await browser.newPage({locale:en?"en-US":"ru-RU",viewport:{width:390,height:844},hasTouch:true,
    isMobile:engine!=="firefox",deviceScaleFactor:.94,reducedMotion:process.env.CAMP_CALM?"reduce":"no-preference"});
  page.setDefaultTimeout(110000);
  page.on("pageerror",error=>errors.push(error.message));
  page.on("console",msg=>{if(msg.type()==="error") errors.push(msg.text());});
  await page.addInitScript(save=>{
    if(!sessionStorage.getItem("charter")) {
      localStorage.setItem("lesnoy-lager-save",JSON.stringify(save));
      sessionStorage.setItem("charter","1");
    }
    const updated=JSON.parse(localStorage.getItem("lesnoy-lager-save")).updated;
    Date.now=()=>updated;
  },data);
  await installDriver(page,888,tradeTrial,process.env.CAMP_QUALITY||"low");
  const step=arg=>page.evaluate(arg=>window.campDriver(arg),arg);
  const shot=id=>dir && page.screenshot({path:join(dir,id+".png"),scale:"css"});
  const open=async()=>{
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector("#boot"));
    await page.evaluate(()=>document.fonts.ready);
    return step("start");
  };
  let input="";
  const press=async selector=>{
    input=selector;
    await page.locator(selector+":visible").first().tap({timeout:15000});
    return step(3);
  };
  const resize=async(width,height)=>{
    await page.setViewportSize({width,height});
    await step("resize");await step(1);
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  };
  const route=async()=>{
    if((await step(0)).sheet==="unlock195") await press(".unlock195-later");
    await press(".sea-log");
    await press("[data-sea=tab-route]");
  };
  const link=".captain-charter a[download][href]";
  const start=async selector=>{
    await press(selector);
    await page.locator(link).waitFor({timeout:13000});
    assert.match(await page.locator(".charter-note h3").innerText(),en?/Captain/:/Капитанская/);
    const figures=await page.locator(".charter-note dd").allTextContents();
    assert.deepEqual(figures.map(x=>+x.replace(/\D/g,"")),[8,16844,43590]);
    assert.equal((await step(0)).charter.opened,true);
  };
  const saved=async()=>{
    const v=await step("save");
    const raw=await page.evaluate(()=>localStorage.getItem("lesnoy-lager-save"));
    if(dir) await writeFile(join(dir,v.charter.opened?"read.json":"paid.json"),raw);
    assert.deepEqual(JSON.parse(raw).estate.expedition.charter,v.charter);
    return v;
  };
  try {
    const initial=await open();
    let original;
    if(!old) {
      assert.equal(initial.charter,null);
      await press(".sea-guide");
      await step("draw");
      original=await step("cloth");
      assert.equal(original[0],false);
      await shot("before");
      // A change of lens during a lift is local presentation state. Each
      // tap consumes ordinary animation time, without settling the trade.
      const lens=page.locator(".sea-lens button");
      assert.equal(await lens.innerText(),en?"Wide":"Общий");
      for(const [i,[width,height,name]] of [[320,568,"bow"],[568,320,"bridge"]].entries()) {
        await resize(width,height);
        const prior=await step(0);
        await lens.tap({timeout:13000});
        assert.deepEqual(await step(0),prior);
        assert.equal(await lens.innerText(),(en?["Bow","Bridge"]:["Нос","Рубка"])[i]);
        const clear=await page.evaluate(()=>{
          const cam=document.querySelector(".sea-lens button").getBoundingClientRect();
          const info=document.querySelector(".sea-view header").getBoundingClientRect();
          return cam.left>=info.right && cam.width>=44 && cam.height>=44 && cam.right<=innerWidth;
        });
        assert.ok(clear,"Camera button obscures the voyage");
        await step("draw");
        await shot(name);
      }
      await resize(390,844);
      await step({wait:12,until:"paid"});
      await step("draw");
      await shot("return");
      await lens.tap();
      assert.equal(await lens.innerText(),en?"Wide":"Общий");
      await step("draw");
      await shot("homebound");
      await press(".sea-view > button:not(.sea-manifest-open)");
      assert.equal(await lens.isVisible(),false);
      await step(5);
    }
    const paid=await saved();
    assert.equal(paid.cash,initial.cash+(old?0:27000));
    assert.equal(paid.coins,initial.coins+(old?0:140000));
    assert.equal(paid.stage,15);
    assert.deepEqual(paid.charter,{trips:8,logs:16844,dollars:43590,captain:data.hero,opened:false});
    await step("draw");
    const gold=await step("cloth");
    assert.equal(gold[0],true);
    if(!old) {
      assert.equal(gold[1],original[1]);
      assert.notDeepEqual(gold.slice(2),original.slice(2));
    }
    const repeat=await open();
    assert.deepEqual(repeat.charter,paid.charter);
    assert.equal(repeat.cash,paid.cash);
    if(repeat.sheet==="unlock195") await press(".unlock195-later");
    await step(6);
    await step("draw");
    await shot("award");
    await start(".sea-guide");
    const sizes=[[390,844],[375,667],[320,568],[360,640],[568,320],[667,375],[844,390],
      [1024,768],[768,1024],[1280,720],[1366,420],[531,315],[760,540],[812,320],[344,882]];
    for(const [width,height] of sizes) {
      await resize(width,height);
      const issues=await page.locator(".captain-charter").evaluate(sheet=>{
        let trouble=[];
        const rect=sheet.getBoundingClientRect();
        if(rect.left<-1||rect.right>innerWidth+1||rect.top<-1||rect.bottom>innerHeight+1) trouble.push(["window",rect.toJSON()]);
        for(const el of [sheet,...sheet.querySelectorAll("a,button,dd,h2,h3,dt,.charter-note,.charter-inner,figure,canvas")]) {
          const r=el.getBoundingClientRect();
          if(!r.width || !r.height) continue;
          if(el.clientWidth+1<el.scrollWidth || r.left<rect.left-1 || r.right>rect.right+1)
            trouble.push([el.tagName,el.className,el.clientWidth,el.scrollWidth,r.left,r.right]);
          if(el.closest(".charter-actions") && r.height<43) trouble.push(["small",el.tagName,r.height]);
          if(el.tagName==="CANVAS" && Math.abs(r.width/r.height-1440/1072)>.01)
            trouble.push(["stretch",r.width,r.height]);
        }
        return trouble;
      });
      if([390,320,568,844,1024,1366,360].includes(width)) await shot("print-"+width);
      assert.deepEqual(issues,[],width+"×"+height+" "+JSON.stringify(issues));
    }
    await resize(390,844);
    const urlBefore=await page.locator(link).getAttribute("href");
    assert.match(urlBefore,/^blob:/);
    const [event]=await Promise.all([page.waitForEvent("download",{timeout:15000}),page.locator(link).tap()]);
    assert.equal(event.suggestedFilename(),"lesnoy-lager-XV.png");
    const png=await readFile(await event.path());
    assert.ok(png.length>220000);
    assert.equal(png.subarray(1,4).toString(),"PNG");
    assert.equal(png.readUInt32BE(16),1440);
    assert.equal(png.readUInt32BE(20),1072);
    if(dir) await writeFile(join(dir,"charter.png"),png);
    await press(".charter-actions button");
    assert.equal(await page.locator(".captain-charter").count(),0);
    assert.ok(await page.locator(".sea-tabs").isVisible());
    await press(".sea-sheet .close");
    const read=await saved();
    assert.deepEqual(read.charter,{...paid.charter,opened:true});
    const result=await open();
    assert.deepEqual(result.charter,read.charter);
    assert.equal(result.cash,paid.cash);
    assert.equal(result.done,paid.done);
    assert.equal(result.coins,paid.coins);
    await step({wait:20,until:"moored"});
    await route();
    await shot("story");
    await start("[data-sea=charter]");
    assert.notEqual(urlBefore,await page.locator(link).getAttribute("href"));
    await press(".captain-charter .close");
    assert.equal((await step(2)).sheet,"");
    assert.deepEqual(errors,[]);
    console.log(engine,old?"migrated":"paid once",sizes.length,"layouts",png.length,"bytes",JSON.stringify(result.charter));
  } catch(e) {
    console.error("At",input,errors,JSON.stringify(await step(0).catch(e=>e.message)).slice(-536));
    console.error((await page.locator("body").innerText()).slice(-390));
    await shot("failure");throw e;
  } finally {await page.close();}
}
