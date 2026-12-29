// Start with a player at the station after the first rail delivery. Exercise
// actual controls and tick the regular railway, including its trip timer.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {installDriver} from './driver.mjs';

export async function checkStation(browser,url,errors,save) {
  if (!save) {
    assert.ok(process.env.CAMP_SAVES,'Set CAMP_SAVES to a test:campaign output directory');
    save=JSON.parse(await readFile(join(process.env.CAMP_SAVES,'chapter-8.json'),'utf8'));
  }
  assert.equal(save.estate.journal.stamped,8);
  assert.ok(save.rail.trips>=1 && save.rail.collected>0 && !save.rail.crewContract);
  const ru=!(process.env.CAMP_LOCALE || 'ru').startsWith('en');
  const locale=ru?'ru-RU':'en-US';
  const page=await browser.newPage({locale,viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=='firefox',deviceScaleFactor:.9,reducedMotion:'reduce'});
  page.setDefaultTimeout(95000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',res=>{if(res.status()>=400) errors.push(res.status()+' '+res.url());});
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const dir=process.env.CAMP_SHOTS;
  const shot=id=>dir && page.screenshot({path:join(dir,id+'.png'),scale:'css'});
  const press=sel=>page.locator(sel).tap({timeout:18000});
  const step=(mode,n=0)=>page.evaluate(([mode,n])=>window.campDriver(mode,n),[mode,n]);
  const start=async()=>{
    await page.goto(url);
    await page.waitForFunction(()=>window.campDriver && !document.querySelector('#boot'));
    await step('start');
    await documentReady();
  };
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('lesnoy-lager-save')));
  const documentReady=()=>page.evaluate(async()=>{
    await document.fonts.ready;
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  });
  const sizes=async (id,sel)=>{
    for (const [width,height] of [[320,568],[568,320],[667,375],[844,390],[740,600],[768,1024],[1280,720],[390,844]]) {
      await page.setViewportSize({width,height});
      await step('resize');
      await documentReady();
      const clipped=await page.evaluate(sel=>{
        const elements=Array.from(document.querySelectorAll(sel));
        const active=elements.filter(el=>el.offsetWidth && el.offsetHeight);
        if(!active.length) return ['empty'];
        return active.filter(el=>{
          const b=el.getBoundingClientRect();
          return b.left<-1 || b.top<-1 || b.right>innerWidth+1 || b.bottom>innerHeight+1 ||
            (el.localName==='button' && !el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)));
        }).map(el=>el.className || el.textContent);
      },sel);
      if(width===320||width===568||clipped.length) await shot(id+'-'+width);
      assert.deepEqual(clipped,[],id+' '+width+'×'+height+' '+JSON.stringify(clipped));
    }
  };

  const loaded=structuredClone(save);
  loaded.settings.lang=ru?'ru':'en';
  const notes=loaded.estate.reveals195;
  notes.seen.push(...notes.pending.splice(0));
  await page.addInitScript(saved=>{
    if (!sessionStorage.getItem('station')) {
      localStorage.setItem('lesnoy-lager-save',JSON.stringify(saved));
      sessionStorage.setItem('station','1');
    }
    const time=JSON.parse(localStorage.getItem('lesnoy-lager-save')).updated;
    Date.now=()=>time;
  },loaded);
  await installDriver(page,Number(process.env.CAMP_SEED||888),stationDriver,'low');
  try {
    await start();
    if(!(await read()).estate.journal.guide) {
      await press('.camp-journal-button');
      await press('[data-cj=guide]');
      await step('tick',8);
    }
    await sizes('crew','.camp-lesson[data-lesson=guide],.cl-solo,.cl-map,.tg-local');
    if(dir) await step('draw');
    await shot('crew');
    const before=await read();
    await press('.camp-lesson[data-lesson=guide] .cl-solo');
    const contract=page.locator('.cedar-offer button');
    await documentReady();
    assert.equal((await read()).camp.coins,before.camp.coins);
    await shot('offer');
    await contract.tap();
    assert.equal((await read()).camp.coins,before.camp.coins-160);
    assert.ok((await read()).rail.crewContract);
    assert.equal(await contract.isVisible(),false);
    await press('.camp-journal-sheet [data-k=close]');
    await step('tick',10);
    assert.equal(await page.locator('.cl-solo').isVisible(),false);
    await step('train');
    if(dir) await step('draw');
    await shot('arrival');
    const note=page.locator('.camp-lesson[data-lesson=guide]');
    assert.match(await note.innerText(),/40/);
    await press('[data-telegraph-open]');
    await sizes('wire','.tg-sheet .tg-key,.tg-sheet [data-k=close],.tg-line,.tg-code,.tg-stamp,.tg-note,.tg-sheet [data-rail-watch]');
    const strip=page.locator('.tg-code i');
    const code=await strip.evaluateAll(items=>items.map(el=>el.classList.contains('short')?'.':'-'));
    assert.equal(code.length,3);
    const pulse=s=>'[data-tg-pulse="'+s+'"]';
    await shot('telegram');
    await press(pulse(code[0]==='.'?'-':'.'));
    assert.equal(await page.locator('.tg-code .sent').count(),0);
    await press(pulse(code[0]));
    assert.equal(await page.locator('.tg-code .sent').count(),1);
    assert.equal((await read()).rail.signalDraft,code[0]);
    await shot('first-mark');
    await start();
    await press('[data-telegraph-open]');
    assert.equal(await page.locator('.tg-code .sent').count(),1);
    await page.locator(pulse(code[1])).press(code[1]);
    await press(pulse(code[2]));
    const tagged=await read();
    assert.equal(tagged.rail.signalTrip,before.rail.trips+1);
    assert.equal(tagged.rail.signalDraft,'');
    assert.equal(await page.locator('.tg-key:disabled').count(),2);
    await shot('received');
    await press('.tg-sheet [data-k=close]');
    await step('tick',7);
    assert.match(await note.innerText(),ru?/Депеша принята/:/Wire received/);
    const outcome=await step('arrival');
    assert.equal(outcome.signalLast,tagged.rail.signalTrip);
    assert.equal(outcome.delta,260);
    assert.equal(outcome.signalTrip,0);
    assert.equal(outcome.banked,0);
    assert.equal(outcome.contract,true);
    assert.deepEqual(errors,[]);
    console.log('Station controls, optional cedar crew, telegram retry, saved draft and 220 + 40 coins passed');
  } catch(e) {
    await shot('station-error');
    throw e;
  } finally { await page.close(); }
}

function stationDriver(mode,count) {
  const renderer=h.renderer;
  const rail=RailLogic.visual(n);
  const tick=()=>It(W+41);
  if(mode==='start') {
    window.renderStation=renderer.render;
    renderer.render=()=>{};
    if(b.sheetOpen) b.closeSheet();
    for(let i=0;i<8;i++)tick();
    if(!campTelegraphNear(n))throw Error('Station too far from the hero');
  }
  if(mode==='resize') {
    h.resize();
    tick();
  }
  if(mode==='draw') {
    renderer.render=window.renderStation;
    h.nextDrawAt=0;
    tick();
    renderer.render=()=>{};
  }
  if(mode==='tick') for(let i=0;i<count;i++)tick();
  if(mode==='train' || mode==='arrival') {
    const running=mode==='train';
    const trip=rail.trips;
    const before=rail.collected;
    for(let i=0;i<1900 && (running ? !rail.cargo : rail.trips===trip || rail.bank);i++)tick();
    for(let i=0;i<10;i++)tick();
    if(running && !rail.cargo) throw Error('Crew did not load the train');
    return {signalLast:rail.signalLast,delta:rail.collected-before,signalTrip:rail.signalTrip,banked:rail.bank,contract:rail.crewContract};
  }
}
