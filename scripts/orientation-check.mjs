import assert from 'node:assert/strict';
import {join} from 'node:path';
import {installDriver} from './driver.mjs';
import {mkdir} from 'node:fs/promises';

export async function checkOrientation(browser,url,errors) {
  const engine=browser.browserType().name();
  const output=process.env.CAMP_SHOTS;
  if(output) await mkdir(output,{recursive:true});
  for(const [name,width,height,ru,touch,still] of [
    ['phone',390,844,true,true,false],['desk',1140,670,false,false,false],
    ['pocket',320,568,true,true,true],['wide',696,320,true,true,true],
    ['pad',768,1024,false,true,false]
  ]) {
    const page=await browser.newPage({locale:ru?'ru-RU':'en-US',hasTouch:touch,
      viewport:{width,height},isMobile:touch && engine!=='firefox',deviceScaleFactor:1,
      reducedMotion:still?'reduce':'no-preference'});
    page.setDefaultTimeout(43000);
    const requests=[];
    page.on('pageerror',e=>{errors.push(e.message);console.error(e);});
    page.on('request',r=>{if(/\/voice\/.*\.mp3/.test(r.url()))requests.push(r.url());});
    page.on('response',r=>{if(r.status()>=400) errors.push(r.status()+' '+r.url());});
    page.on('console',m=>{ if(m.type()==='error') errors.push(m.text()); });
    const shot=async suffix=>output && page.screenshot({path:join(output,name+'-'+suffix+'.png'),scale:'css'});
    const tick=(count=0,paint=false)=>page.evaluate(([n,draw])=>window.campDriver(n,draw),[count,!!output && paint]);
    const enter=selector=>touch?page.locator(selector).tap():page.locator(selector).click();
    try {
      await installDriver(page,888,orientationDriver,process.env.CAMP_QUALITY || 'low');
      await page.goto(url);
      await enter('.hcard[data-hero='+(name==='phone'||name==='wide'?'goblin':'forester')+']');
      await enter('.front45-confirm');
      await page.waitForFunction(()=>window.campDriver && !document.querySelector('#boot'));
      const first=await tick(36,true);
      assert.equal(first.lesson,'move');
      await shot('start');
      await enter('.orientation-start');
      const ready=await tick(4,true);
      assert.ok(ready.active);
      assert.equal(ready.time,first.time);
      await page.keyboard.press('KeyJ');
      await page.keyboard.press('KeyZ');
      assert.equal((await tick()).wide,first.wide);
      await page.keyboard.press('Escape');
      await page.locator('.first-walk').waitFor({state:'detached'});
      assert.equal((await tick()).path,0);
      await tick(2,true);
      await enter('.orientation-start');
      const before=await tick();
      for(let i=0;i<4;i++){
        if(i===1) {
          await page.keyboard.press('ArrowLeft');
          await tick(1);
          assert.equal((await tick()).at,0);
          await page.keyboard.press('ArrowRight');
        }
        const state=await tick(still?1:32,true);
        assert.equal(state.time,before.time);
        assert.equal(state.at,i);
        assert.equal(state.enabled,false);
        assert.equal(state.coins,first.coins);
        assert.equal(state.z,first.z);
        assert.equal(state.x,first.x);
        assert.equal(state.wide,first.wide);
        await shot(i);
        const bounds=await page.locator('.fw-sheet').evaluate(el=>{
          const buttons=[...document.querySelectorAll('.first-walk button:not([hidden])')];
          return {overflow:el.scrollWidth-el.clientWidth,hidden:buttons.filter(b=>{
            const r=b.getBoundingClientRect();
            return r.height<43 || r.left<0 || r.right>innerWidth || r.bottom>innerHeight ||
              !b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
          }).map(b=>b.className),voice:!!el.querySelector('.ranger-voice button:not([hidden])')};
        });
        assert.ok(bounds.overflow<=1,name+' horizontal overflow '+JSON.stringify(bounds));
        assert.deepEqual(bounds.hidden,[],name+' '+i);
        assert.equal(bounds.voice,ru);
        const plays=name==='phone';
        assert.equal(requests.length,plays?i:0);
        if(plays) {
          const speaker=page.locator('.first-walk .ranger-voice button');
          assert.equal(await speaker.getAttribute('data-state'),'idle');
          await enter('.first-walk .ranger-voice button');
          await page.locator('.first-walk [data-state=playing]').waitFor({timeout:12000});
          assert.equal(requests.length,i+1);
          assert.ok(requests[i].endsWith('/'+['01','17','18','19'][i]+'.mp3'));
        }
        if(name==='phone' && i===2) {
          await page.setViewportSize({width:844,height:390});
          await page.waitForFunction(()=>innerWidth>innerHeight);
          await page.waitForTimeout(180);
          await tick(2,true);await shot('turn');
          await page.setViewportSize({width,height});
          await page.waitForTimeout(180);
        }
        await enter('.fw-next');
      }
      const result=await tick();
      assert.ok(!result.active && result.enabled && result.path,'Missing guided walk '+JSON.stringify(result));
      assert.equal(result.tree,first.goal);
      assert.equal(result.time,before.time);
      assert.equal(result.covers,0);
      await tick(11,true);
      const back=await tick();
      assert.equal(back.covers,3);
      assert.ok(back.time>first.time && back.x!==first.x);
      assert.equal(await page.locator('.first-walk').count(),0);
      await shot('walk');
      console.log(engine,name,'tour, pause, return and route OK');
    } finally {await page.close();}
    if(process.env.CAMP_PHONE_ONLY) break;
  }
}

function orientationDriver(frames,paint) {
  const renderer=h.renderer, actual=renderer.render;
  renderer.render=()=>{};
  try {
    for(let i=0;i<frames;i++){
      if(paint && i===frames-1){h.nextDrawAt=0;renderer.render=actual;}
      It(W+40);
    }
    return {
      x:o.x,z:o.z,time:n.time,coins:n.coins,at:h.tour.index,active:h.tour.active,
      enabled:m.enabled,wide:h.overview40,path:tapWalk.path.length,tree:tapWalk.tree?.id,
      goal:n.guide()?.id,lesson:estateAtlas.lessons.current,covers:h.camp.fades.filter(a=>a.visible).length
    };
  } finally {renderer.render=actual;}
}
