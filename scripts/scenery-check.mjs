// Cold start and three interrupted district transfers in a production build.
// Save points come from --voyage. No driver or simulated clock is needed.
import {join} from "node:path";
import {mkdir,readFile} from "node:fs/promises";
import assert from "node:assert/strict";

export async function checkScenery(browser,url,errors) {
  const dir=process.env.CAMP_SHOTS;
  if(dir) await mkdir(dir,{recursive:true});
  const save=process.env.CAMP_SAVES;
  const ru=!(process.env.CAMP_LOCALE||"ru").startsWith("en");
  const pattern=/\/(river|port|mine)-scene[-.]/;
  for (const target of (process.env.CAMP_DISTRICT||"first river mine port").split(" ")) {
    const page=await browser.newPage({viewport:{width:390,height:844},locale:ru?"ru-RU":"en-US",hasTouch:true,
      isMobile:browser.browserType().name()!=="firefox",reducedMotion:"reduce",deviceScaleFactor:.82});
    page.setDefaultTimeout(144000);
    page.on("pageerror",err=>errors.push(err.message));
    const shot=async name=>dir && page.screenshot({path:join(dir,name+".png"),scale:"css"});
    const sent=[],bad=[];
    page.on("request",r=>{if(pattern.test(r.url())) sent.push(r.url().match(pattern)[1]);});
    page.on("response",r=>{if(r.status()>=400) bad.push(r.url());});
    try {
      if(target==="first") {
        await page.goto(url,{waitUntil:"domcontentloaded"});
        await page.locator(".select .hcard[data-hero=forester]").tap();
        await page.locator(".front45-confirm").tap();
        await page.locator("#boot").waitFor({state:"detached"});
        await page.locator(".camp-journal-button:visible").waitFor();
        assert.deepEqual(sent,[]);
        assert.deepEqual(errors,[]);
        assert.deepEqual(bad,[]);
        await shot("start");
        console.log("No river, mine or port scenes on first play");
        continue;
      }
      const data=JSON.parse(await readFile(join(save,target==="mine"?"hot.json":"loading.json"),"utf8"));
      data.settings.lang=ru?"ru":"en";
      const notes=data.estate.reveals195;
      notes.seen.push(...notes.pending.splice(0));
      await page.addInitScript(s=>{
        if(!sessionStorage.getItem("scenery")) {
          s.updated=Date.now();
          localStorage.setItem("lesnoy-lager-save",JSON.stringify(s));
          sessionStorage.setItem("scenery","true");
        }
      },data);
      const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("lesnoy-lager-save")));
      let reject=true,rejected=0;
      const match=new RegExp("/"+target+"-scene[-.]");
      await page.route(match,route=>{
        if(reject) {rejected++;return route.abort("failed");}
        return route.continue();
      });
      await page.goto(url,{waitUntil:"domcontentloaded"});
      const wait=page.locator(".distant-loading");
      const retry=wait.locator("button").first();
      await retry.waitFor({state:"visible"});
      await page.locator("#boot").waitFor({state:"detached"});
      assert.ok(rejected>0);
      const from=await read();
      assert.deepEqual(from.hero_pos,data.hero_pos);
      const old=JSON.stringify(from.estate.expedition);
      assert.equal(await wait.getAttribute("open"),"");
      await page.keyboard.press("Escape");
      assert.ok(await wait.isVisible());
      await page.keyboard.press("a");
      for(const [width,height] of [[320,568],[568,320],[390,844]]) {
        await page.setViewportSize({width,height});
        const ok=await wait.evaluate(d=>{
          const rect=d.getBoundingClientRect();
          return rect.left>=0 && rect.top>=0 && rect.bottom<=innerHeight+.5 &&
            rect.right<=innerWidth+.5 && d.scrollWidth<=d.clientWidth+1 &&
            d.querySelector("button").getBoundingClientRect().height>=44;
        });
        await shot(target+"-"+width);assert.ok(ok);
      }
      const paused=await read();
      assert.deepEqual(paused.hero_pos,from.hero_pos);
      assert.equal(JSON.stringify(paused.estate.expedition),old);
      reject=false;
      console.log("Retrying",target,sent,rejected);
      await retry.tap();
      await wait.waitFor({state:"detached",timeout:24000});
      await page.locator(".camp-journal-button:visible").waitFor();
      await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
      await shot(target+"-resume");
      const after=await read();
      assert.equal(after.hero,data.hero);
      assert.deepEqual(after.estate.journal.stamped,10);
      assert.equal(after.camp.coins,data.camp.coins);
      assert.equal(after.estate.mine184.phase,data.estate.mine184.phase);
      assert.deepEqual(errors,[]);
      assert.deepEqual(bad,[]);
      console.log(target,"recovered",sent,"chapter",after.estate.journal.stamped);
    } catch(e) {
      console.error(target,sent,bad,errors);
      console.error((await page.locator("body").innerText()).slice(-350));
      await shot(target+"-error").catch(()=>{});
      throw e;
    } finally {await page.close();}
  }
}
