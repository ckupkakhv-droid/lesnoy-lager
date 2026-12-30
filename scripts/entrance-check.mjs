// Hold back the actual runtime. The hero screen must be usable on a slow
// connection, but it must not claim a slot or perform its own save import.
import assert from "node:assert/strict";
import {join} from "node:path";
import {mkdir} from "node:fs/promises";

export async function checkEntrance(browser,url,errors) {
  // Screenshots also await document.fonts.ready unless explicitly skipped.
  // The two required faces are loaded explicitly during the hold below.
  process.env.PW_TEST_SCREENSHOT_NO_FONTS_READY="1";
  const slot="lesnoy-lager-save";
  const dir=process.env.CAMP_SHOTS;
  if(dir) await mkdir(dir,{recursive:true});
  const raw=JSON.stringify({game:"lesnoy-lager",format:1,slot,save:{hero:"forester",schema:4,
    settings:{quality:"low",music:false,sound:false},camp:{level:2,coins:227},estate:{journal:{stamped:1}}}});
  const example=JSON.stringify(JSON.parse(raw).save);
  async function attempt(name,run,locale="ru-RU",seed="",fail=false) {
    const page=await browser.newPage({locale,viewport:{width:390,height:844},hasTouch:true,
      isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:.81,reducedMotion:"reduce"});
    page.setDefaultTimeout(90000);
    page.on("pageerror",e=>{if(!fail) errors.push(e.message);});
    page.on("console",e=>{if(!fail && e.type()==="error")errors.push(e.text());});
    await page.addInitScript(()=>{
      const orig=HTMLCanvasElement.prototype.getContext;
      window.campContexts=[];
      HTMLCanvasElement.prototype.getContext=function(type,...args){
        const ctx=orig.call(this,type,...args);
        if(type==="webgl2" && this.id==="c" && ctx) {
          window.campContexts.push({canvas:this,ctx,aa:args[0]?.antialias});
        }
        return ctx;
      };
    });
    let count=0,assets=[],resolve;
    const suspended=new Promise(r=>{resolve=r;});
    // Some automation drivers wait for page load even after dispatching a tap.
    // Release stalled requests before collecting a screenshot or closing a page.
    let expired=false;
    const timer=setTimeout(()=>{expired=true;resolve();},45000);
    const open=()=>{clearTimeout(timer);resolve();};
    const read=()=>page.evaluate(k=>localStorage.getItem(k),slot);
    const picker=page.locator(".select");
    const selected=()=>page.locator(".hcard.picked").getAttribute("data-hero");
    const btn=page.locator(".front45-confirm");
    const shot=label=>dir&&page.screenshot({path:join(dir,name+label+".png"),scale:"css"});
    if(seed) await page.addInitScript(({key,data})=>localStorage.setItem(key,data),{key:slot+seed.replace("main",""),data:example});
    page.on("request",r=>{if(r.url().includes("/assets/"))assets.push(r.url());});
    await page.route("**/js/main.js*",async route=>{
      count++;
      await suspended;
      if(fail) await route.abort();else await route.continue();
    });
    try {
      await page.goto(url+"?hero=goblin",{waitUntil:"commit"});
      await page.waitForFunction(()=>!!window.campEntry,null,{timeout:14000});
      if(!seed) {
        await btn.waitFor({timeout:6000});
        assert.equal(await selected(),"goblin");
        assert.equal(await page.evaluate(()=>campContexts.length),0,"GPU allocated before selection");
        assert.match(await picker.locator(".sel-title").innerText(),/15%/);
        assert.equal(await read(),null);
        await page.waitForFunction(()=>performance.getEntriesByType("resource").some(r=>/actors-camp-[a-f0-9]+\.bin$/.test(r.name)),null,{timeout:7500});
        assert.ok(!assets.some(a=>a.includes("/audio/")||a.includes("/world/voice/")));
      }
      await run({page,open,read,picker,btn,shot,selected});
      assert.equal(expired,false,name+" waited for the main script");
      assert.equal(count,1,name);
      assert.deepEqual(errors,[]);
      console.log("Hero entry",name,"passed");
    } catch(e) {
      open();console.log(name,(await page.locator("body").innerText()).slice(-450));
      await shot("-failure");throw e;
    } finally {open();await page.close();}
  }
  await attempt("early",async({page,open,read,picker,btn,shot,selected})=>{
    const label=picker.locator(".sel-title");
    // In WebKit/Gecko the global fonts.ready can await document load
    // (blocked on purpose). Only wait for the type used on the cards.
    await page.evaluate(()=>Promise.all([700,800].map(weight=>document.fonts.load(weight+" 13px Rubik","Гоблин"))));
    assert.match(await btn.innerText(),/Выбрать/i);
    await picker.locator(".picked").focus();
    await page.keyboard.press("ArrowLeft");
    assert.equal(await selected(),"forester");
    assert.match(await label.innerText(),/10/);
    assert.match(await label.innerText(),/15 глав/);
    const tap=async loc=>{
      const box=await loc.boundingBox();
      await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
    };
    await tap(picker.locator("[data-hero=goblin]"));
    assert.equal(await selected(),"goblin");
    assert.match(await label.innerText(),/лайка/);
    const sizes=[[320,568],[568,320],[667,375],[844,390],[360,640],[1280,720],[390,844]];
    for(const [width,height] of sizes) {
      await page.setViewportSize({width,height});
      await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
      const faults=await picker.evaluate(el=>[...el.querySelectorAll("button")].flatMap(b=>{
        const r=b.getBoundingClientRect(),top=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
        return r.top<0 || r.bottom>innerHeight+.5 || r.left<0 || r.right>innerWidth+.5 ||
          !b.contains(top) || (b.matches(".hcard")?[...b.querySelectorAll(".hc-name,.hc-bonus")].some(span=>{
            const sr=span.getBoundingClientRect();
            return sr.left<r.x-1||sr.right>r.right+1;
          }):b.scrollWidth>b.clientWidth+2)?[b.className||b.innerText]:[];
      }));
      if(faults.length||[320,568,390].includes(width)) await shot("-"+width);
      assert.deepEqual(faults,[],width+"×"+height+" "+faults);
    }
    await tap(btn);
    await page.locator("#boot:visible").waitFor();
    const note=page.locator(".letter-intro");
    await note.waitFor({timeout:5000});
    assert.match(await note.innerText(),/Я оставил топор/);
    await page.waitForFunction(()=>campContexts.length===1);
    assert.equal(await page.locator("dialog").count(),0);
    assert.equal(await page.evaluate(()=>document.readyState==="complete"),false);
    assert.equal(await page.locator("#boot .boot-bar").getAttribute("aria-valuenow"),null);
    await shot("-letter");
    for(const [width,height] of [[320,568],[568,320],[390,844]]) {
      await page.setViewportSize({width,height});
      const clipped=await note.evaluate(n=>{
        const r=n.getBoundingClientRect(),s=document.querySelector("#boot-sub").getBoundingClientRect();
        const b=document.querySelector("#boot .boot-bar").getBoundingClientRect();
        return r.top<0 || r.bottom>s.top+.5 || s.bottom>b.top+.5 || b.bottom>innerHeight;
      });
      if(clipped) await shot("-clip"+width);
      assert.equal(clipped,false,"Early letter clipped at "+width+"x"+height);
    }
    assert.equal(await picker.count(),0);
    assert.equal(await read(),null);
    open();
    await page.locator("#boot").waitFor({state:"detached"});
    const s=JSON.parse(await read());
    assert.equal(s.hero,"goblin");assert.equal(s.stats.sessions,1);
    assert.ok(await page.evaluate(()=>{
      const [{canvas,ctx},end]=campContexts;
      return end && end.ctx===ctx && canvas===end.canvas &&
        document.getElementById("c")===canvas && !ctx.isContextLost();
    }),"The renderer must reuse the prepared WebGL context");
    const loads=await page.evaluate(()=>performance.getEntriesByType("resource").map(r=>r.name.split("/").pop()));
    assert.ok(loads.filter(f=>f==="ground-v1.webp").length<=1,"Duplicate soil image");
    const models=loads.filter(f=>f.startsWith("actors-"));
    assert.equal(models.length,1,models.join(","));
    assert.match(models[0],/^actors-camp-[a-f0-9]{12}\.bin$/);
    assert.ok(!loads.includes("characters.bin") && !loads.includes("characters.json"));
    for(const asset of ["country-v1.bin","sky-r170.bin"]) {
      assert.equal(loads.filter(f=>f===asset).length,1,asset+" loaded more than once or missing");
    }
    await shot("-play");
  });
  await attempt("file",async({page,open,read,picker,btn,shot})=>{
    await picker.locator("input").evaluate((el,raw)=>{
      const data=new DataTransfer();
      data.items.add(new File([raw],"camp.json",{type:"application/json"}));
      el.files=data.files;el.dispatchEvent(new Event("change",{bubbles:true}));
    },raw);
    assert.equal(await read(),null);
    assert.equal(await btn.isDisabled(),true);
    open();
    const modal=page.locator(".camp-resume-dialog[open]");
    await modal.waitFor();
    assert.match(await modal.innerText(),/Forester/i);
    assert.match(await modal.innerText(),/227/);
    await shot("-view");
    assert.equal(await read(),null);
    await modal.locator("[data-resume-close]").click();
    assert.ok(await btn.isEnabled());
    assert.equal(await read(),null);
  },"en-US");
  for(const seed of ["main",".bak"]) await attempt(seed,async({picker,page,open,read})=>{
    assert.equal(await picker.count(),0);
    assert.equal(await read(),seed==="main"?example:null);
    open();
    await page.locator(".letter-intro").waitFor();
    assert.equal(await picker.count(),0);
    await page.locator("#boot").waitFor({state:"detached"});
    const s=JSON.parse(await read());
    assert.equal(s.hero,"forester");
    assert.equal(s.camp.coins,227);
  },"en-US",seed);
  await attempt("changed",async({page,open,read,btn})=>{
    await btn.evaluate(el=>el.click());
    await page.waitForFunction(()=>campContexts.length===1);
    await page.evaluate(([key,body])=>localStorage.setItem(key,body),[slot,example]);
    open();
    await page.locator("#boot").waitFor({state:"detached"});
    const s=JSON.parse(await read());
    assert.equal(s.hero,"forester");assert.equal(s.camp.coins,227);
    assert.ok(await page.evaluate(()=>{
      const [early,last]=campContexts;
      return early.aa && last.aa===false && early.canvas!==last.canvas &&
        last.canvas===document.getElementById("c") && !last.ctx.isContextLost();
    }),"A late save with antialiasing off needs a fresh canvas");
  });
  await attempt("interrupted",async({page,picker,open,read,shot})=>{
    open();
    await page.locator("#boot [data-retry]").waitFor({timeout:15000});
    assert.equal(await picker.count(),0);
    assert.equal(await read(),null);
    await shot("-retry");
  },"ru-RU","",true);
  const offline=await browser.newPage();
  try {
    await offline.route("**/js/*",r=>r.abort());
    await offline.goto(url);
    await offline.locator("#boot [data-retry]").waitFor({timeout:7500});
    assert.equal(await offline.locator(".select").count(),0);
    assert.equal(await offline.evaluate(k=>localStorage.getItem(k),slot),null);
    console.log("Both script transfers interrupted, retry available");
  } finally {await offline.close();}
}
