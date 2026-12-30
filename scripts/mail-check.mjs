// Production bundle, normal touch controls and an earned save before
// guest-book pages were added. No injected objects in the running game.
import assert from "node:assert/strict";
import {mkdir,readFile} from "node:fs/promises";
import {join} from "node:path";
import {mail} from "../src/js/north-mail.js";

export async function checkNorthMail(browser,url,errors) {
  const dir=process.env.CAMP_SHOTS;
  if(dir) await mkdir(dir,{recursive:true});
  const en=process.env.CAMP_LOCALE==="en";
  const early=process.env.CAMP_BEGIN==="1";
  const name=process.env.CAMP_LETTER_SAVE||(early?"chapter-10.json":"finished.json");
  const state=JSON.parse(await readFile(join(process.env.CAMP_SAVES,name),"utf8"));
  const last=Number(process.env.CAMP_LETTER_STAGE||(early?11:15));
  assert.equal(state.estate.journal.stamped,10);
  assert.ok(last>=11 && last<=15);
  state.settings.lang=en?"en":"ru";
  const page=await browser.newPage({locale:en?"en-US":"ru-RU",viewport:{width:390,height:844},
    hasTouch:true,isMobile:browser.browserType().name()!=="firefox",deviceScaleFactor:.77,
    reducedMotion:en?"reduce":"no-preference"});
  page.setDefaultTimeout(65000);
  const requests=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
  page.on("response",r=>{if(r.status()>=400) errors.push(r.url());});
  page.on("request",r=>{if(/world\/(?:voice|z-homecoming)/.test(r.url()))requests.push(r.url());});
  const shot=label=>dir&&page.screenshot({path:join(dir,label+".png"),scale:"css"});
  const loc=s=>page.locator(s);
  const tap=s=>loc(s).tap();
  const save=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("lesnoy-lager-save")));
  await page.addInitScript(s=>{
    if(!sessionStorage.getItem("mail-trial")){
      s.updated=Date.now();localStorage.setItem("lesnoy-lager-save",JSON.stringify(s));sessionStorage.setItem("mail-trial","1");
    }
  },state);
  const book=".north-book",voice=book+" .ranger-voice button",body=book+" .north-reader p";
  const choose=n=>book+" [data-north='"+n+"']";
  const active=n=>loc(choose(n)+"[aria-current=page]").waitFor();
  const checked=async()=>{
    const data=await save();
    return [data.hero,data.estate.journal.stamped,data.estate.coast160?.largest||0,
      data.estate.coast160?.done||0,data.estate.mine184?.cash||0,data.estate.expedition?.spent||0];
  };
  try {
    await page.goto(url);
    if(state.estate.expedition?.started) await loc(".letter-intro").filter({hasText:mail[last-11][+en]}).waitFor();
    await loc("#boot").waitFor({state:"detached"});
    const balances=await checked();
    const away=page.getByRole("button",{name:en?"Back to camp":"К игре",exact:true});
    if(await away.isVisible()) await away.click();
    await tap(".camp-journal-button");
    await tap("[data-cj=expedition]");
    await shot("route");
    await tap("[data-sea=mail]");
    await active(last);
    await page.evaluate(()=>document.fonts.ready);
    await page.evaluate(()=>Promise.all(document.getAnimations().filter(a=>a.effect?.target?.matches?.(".north-book,.sheet-wrap")).map(a=>a.finished.catch(()=>{}))));
    await shot("page");
    assert.equal(await loc(book+" button[data-north]:enabled").count(),last-10);
    assert.equal(await loc(book+" .north-open").isVisible(),last===15);
    assert.equal(await loc(voice).isVisible(),!en);
    const art=()=>requests.filter(url=>url.includes("z-homecoming")).length;
    const audio=()=>requests.filter(url=>url.includes("voice")).length;
    assert.equal(audio(),0); assert.equal(art(),+(last===15));
    for(let i=last;i>=11;i--){
      if(i!==last) await tap(choose(i));
      await active(i);
      assert.equal(await loc(body).textContent(),mail[i-11][+en]);
      if(!en) {
        const clip=page.waitForResponse(r=>r.url().endsWith("/world/voice/"+(i+1)+".mp3"));
        await tap(voice);
        assert.equal((await clip).ok(),true);
        await loc(voice+"[data-state=playing]").waitFor({timeout:15000});
        assert.equal(await loc(voice).getAttribute("aria-pressed"),"true");
        await shot("track-"+i);
      }
    }
    assert.equal(audio(),en?0:last-10);
    await loc(choose(11)).press("ArrowLeft");
    await active(last);
    if(!en && last>11) assert.equal(await loc(voice).getAttribute("aria-pressed"),"false");
    if(!en && last===11) await tap(voice);
    if(last===15) {
      await tap(".north-open");
      await loc(".reading-drawing").waitFor();
      await shot("drawing");
      await loc(".north-gift a[href]").waitFor();
      const [download]=await Promise.all([page.waitForEvent("download",{timeout:15000}),tap(".north-gift a[href]")]);
      assert.equal(art(),1);
      assert.equal(download.suggestedFilename(),"lesnoy-lager-dom.png");
      const png=await readFile(await download.path());
      assert.equal(png.subarray(1,4).toString(),"PNG");
      assert.equal(png.readUInt32BE(16),966);
      assert.equal(png.readUInt32BE(20),644);
      assert.ok(png.length>300000);
      const mismatch=await loc(".north-open img").evaluate(async (img,bytes)=>{
        const copy=new Image();
        copy.src="data:image/png;base64,"+bytes;
        await copy.decode();
        const c=document.createElement("canvas");
        c.width=img.naturalWidth;
        c.height=img.naturalHeight;
        const ctx=c.getContext("2d",{alpha:false,willReadFrequently:true});
        const pixels=image=>{
          ctx.drawImage(image,0,0);
          return ctx.getImageData(0,0,c.width,c.height).data;
        };
        const source=pixels(img);
        return pixels(copy).findIndex((x,i)=>Math.abs(x-source[i])>1);
      },png.toString("base64"));
      assert.equal(mismatch,-1);
      await tap(".north-zoom");
      await loc(".north-detail").waitFor();
      const starting=await loc(".north-pan").evaluate(el=>[el.scrollLeft,el.scrollHeight-el.clientHeight]);
      assert.ok(starting[0]>90 && starting[1]>5);
      await shot("detail");
      await loc(".north-open").press("ArrowLeft");
      assert.ok(await loc(".north-pan").evaluate(el=>el.scrollLeft)<starting[0]);
      if(browser.browserType().name()==="chromium"){
        const cdp=await page.context().newCDPSession(page);
        const box=await loc(".north-pan").boundingBox();
        const start=await loc(".north-pan").evaluate(el=>el.scrollLeft);
        for(let j=0;j<=12;j++) await cdp.send("Input.dispatchTouchEvent",{
          type:j?"touchMove":"touchStart",touchPoints:[{x:box.x+box.width*.25+12*j,y:box.y+box.height*.5}]
        });
        await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
        await page.waitForFunction(start=>document.querySelector(".north-pan").scrollLeft<start-50,start,{timeout:5000});
        // Chrome consumes a tap during a fling to brake inertial
        // scrolling. Wait for the final frame before testing the button.
        await page.evaluate(()=>new Promise(resolve=>{
          const pan=document.querySelector(".north-pan");
          let pos=pan.scrollLeft,still=0;
          const check=()=>{
            still=pos===pan.scrollLeft?still+1:0;
            pos=pan.scrollLeft;
            if(still>=5) resolve();else requestAnimationFrame(check);
          };
          requestAnimationFrame(check);
        }));
        await cdp.detach();
        assert.equal(await loc(".north-detail").count(),1);
      }
      await tap(".north-return");
      await loc(".reading-drawing").waitFor({state:"detached",timeout:4000});
    }
    const sizes=process.env.CAMP_LAYOUT!=="1"?[[390,844]]:[[320,568],[568,320],[480,320],[667,375],[844,390],
      [640,480],[360,640],[412,915],[1024,768],[1280,720],[390,844]];
    for(const [width,height] of sizes) {
      await page.setViewportSize({width,height});
      await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
      const faults=await loc(book).evaluate(el=>{
        const issues=[],r=el.getBoundingClientRect(),body=el.querySelector(".north-pages");
        if(r.left<-.5 || r.top<-.5 || r.right>innerWidth+.5 || r.bottom>innerHeight+.5) issues.push("sheet");
        if(body.scrollWidth>body.clientWidth+2)issues.push("body");
        for(const b of el.querySelectorAll("button,a[href]")){
          if(!b.getClientRects().length)continue;
          b.scrollIntoView({block:"nearest",behavior:"instant"});
          const q=b.getBoundingClientRect(),l=b.innerText;
          if(b.matches(".north-tabs button") && q.width<36) issues.push(l+" width");
          if(!b.contains(document.elementFromPoint(q.x+q.width/2,q.y+q.height/2)))issues.push(l+" hit");
          if(q.left<r.left-2 || q.right>r.right+2 || b.scrollWidth>b.clientWidth+2)issues.push(l+" overflow");
        }
        body.scrollTop=0;
        return issues;
      });
      if(faults.length || sizes.length>1)await shot("layout-"+width);
      assert.deepEqual(faults,[],width+"x"+height+" "+faults.join(" "));
    }
    await tap(".north-back");
    await loc("[data-sea=mail]").waitFor();
    await tap(".sea-sheet .close");
    await tap(".camp-journal-button");
    await tap("[data-cj=mail]");
    await active(last);
    await tap(".north-log");
    await loc(".camp-journal-sheet").waitFor();
    await tap(".camp-journal-sheet .close");
    assert.deepEqual(await checked(),balances);
    assert.deepEqual(errors,[]);
    console.log("Letters",last-10,en?"en":"ru","active",last,"audio",audio(),"drawing",art(),"layouts",sizes.length,"ledger",balances);
  } catch(error) {
    console.error("Mail page",errors,(await loc("body").innerText()).slice(-420));
    await shot("failed");
    throw error;
  } finally {await page.close();}
}
