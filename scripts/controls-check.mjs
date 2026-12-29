import assert from 'node:assert/strict';
import {join} from 'node:path';
import {installDriver} from './driver.mjs';

export async function checkControls(browser,url,errors) {
  const agent=browser.browserType().name();
  for (const mobile of [false,true]) {
    const page=await browser.newPage({locale:mobile?'ru-RU':'en-US', hasTouch:mobile,
      viewport:mobile?{width:390,height:844}:{width:920,height:592},
      isMobile:mobile && agent!=='firefox',deviceScaleFactor:.65});
    page.setDefaultTimeout(95000);
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.status()>=400) errors.push(r.status()+' '+r.url());});
    page.on('console',m=>{ if(m.type()==='error') errors.push(m.text()); });
    const output=process.env.CAMP_SHOTS;
    const shot=async label=>output && page.screenshot({path:join(output,(mobile?'touch-':'keys-')+label+'.png'),scale:'css'});
    const tick=(count=0,paint=false)=>page.evaluate(([n,draw])=>window.campDriver(n,draw),[count,!!output && paint]);
    const enter=async selector=>{
      const el=page.locator(selector);
      if (mobile) await el.tap();
      else await el.click();
    };
    const marker=async()=>{
      const el=page.locator('.camp-compass.on');
      await el.waitFor({timeout:15000});
      const rect=await el.boundingBox();
      const x=rect.x+rect.width/2, y=rect.y+rect.height/2;
      if (mobile) await page.touchscreen.tap(x,y);
      else await page.mouse.click(x,y);
      const state=await tick();
      assert.ok(state.path && !state.sheet,'Expected route from '+state.lesson+' '+JSON.stringify(state));
      return state;
    };
    try {
      await installDriver(page,888,controlsDriver,'low');
      await page.goto(url);
      await enter('.hcard[data-hero='+(mobile?'goblin':'forester')+']');
      await enter('.front45-confirm');
      await page.waitForFunction(()=>window.campDriver && !document.querySelector('#boot'));
      const first=await tick(36);
      assert.equal(first.lesson,'move');
      const start=await marker();
      assert.equal(start.tree,start.goal.id);
      await page.keyboard.press('Escape');
      assert.equal((await tick()).path,0);
      if (mobile && agent==='chromium') {
        // Chromium can send genuine simultaneous touch contacts in addition
        // to the single-finger taps shared by the other two browser engines.
        const input=await page.context().newCDPSession(page);
        const touch=(type,...points)=>input.send('Input.dispatchTouchEvent',{type,
          touchPoints:points.map(([x,y],id)=>({x,y,id:id+1}))});
        await touch('touchStart',[97,440]);
        assert.equal((await tick()).stick,false,'Joystick flashed on a stationary finger');
        await touch('touchMove',[155,440]);
        await page.locator('.joy.on').waitFor({state:'attached',timeout:3000});
        const dragged=await tick(2);
        assert.ok(dragged.stick && dragged.dx>.8 && dragged.x>first.x);
        await touch('touchCancel');
        // CDP returns before Chromium dispatches pointercancel under load.
        // Observe removal first, before advancing any simulation ticks.
        await page.locator('.joy.on').waitFor({state:'detached',timeout:3000});
        assert.equal((await tick(3)).dx,0);
        const pinch=async (from,to)=>{
          await touch('touchStart',[from,405],[390-from,405]);
          await touch('touchMove',[to,405],[390-to,405]);
          await touch('touchEnd');
          const state=await tick(5);
          assert.ok(!state.path && !state.stick && !state.dx && !state.dy);
          return state.wide;
        };
        assert.equal(await pinch(85,89),false);
        assert.equal(await pinch(85,145),true);
        assert.equal(await pinch(145,85),false);
        await input.detach();
        console.log('Joystick drag, cancellation, pinch dead zone and both zoom levels passed');
      } else if (!mobile) {
        const key=page.keyboard;
        await key.down('w');
        await key.down('ArrowUp');
        await key.up('w');
        const forward=await tick(2);
        assert.ok(forward.dy===1 && forward.z<first.z);
        await key.down('d');
        const diagonal=await tick();
        assert.ok(diagonal.dx>0 && diagonal.dy>0 && Math.abs(Math.hypot(diagonal.dx,diagonal.dy)-1)<1e-5);
        await key.up('d');
        await key.up('ArrowUp');
        await page.mouse.move(368,345);
        await page.mouse.wheel(0,104);
        await page.waitForFunction(()=>document.querySelector('.camp-view40').getAttribute('aria-pressed')==='true');
        await key.press('z');
        assert.equal((await tick()).wide,false);
        await key.down('a');
        await key.press('j');
        await page.locator('.camp-journal-sheet').waitFor();
        await key.up('a');
        await key.down('s');
        await key.press('z');
        const paused=await tick(3);
        assert.ok(!paused.dy && !paused.dx && !paused.wide && paused.sheet==='camp-journal');
        await key.press('Escape');
        await key.up('s');
        assert.equal((await tick()).sheet,'');
        await page.mouse.move(250,349);
        await page.mouse.down();
        await page.mouse.move(314,349,{steps:3});
        assert.ok((await tick()).dx>.9);
        await page.mouse.up();
        const dropped=await tick(1);
        assert.ok(!dropped.stick && !dropped.path && !dropped.dx);
        console.log('Physical keys, diagonal speed, stationary journal, zoom, drag and Escape passed');
      }
      await enter('.camp-view40');
      assert.equal((await tick(10)).wide,true);
      await enter('.camp-view40');
      assert.equal((await tick(23,true)).wide,false);
      await shot('start');

      for (const [cue,next] of [['move','timber'],['timber','stock'],['stock','till'],['till','stamp']]) {
        const route=await marker();
        assert.equal(route.lesson,cue);
        if (route.goal.kind==='tree') assert.equal(route.tree,route.goal.id);
        else assert.ok(Math.hypot(route.goal.x-route.end[0],route.goal.z-route.end[1])<1.16);
        const reached=await tick(150,next==='till' || next==='stamp');
        if (next==='till' || next==='stamp') await shot(next);
        assert.equal(reached.lesson,next,JSON.stringify(reached));
        if (next==='stock') assert.equal(reached.cargo,4);
        if (next==='till') assert.equal(reached.cargo,0);
        if (next==='stamp') {
          assert.equal(await page.locator('.camp-compass.on').count(),0,'The stamp should not point back into the forest');
          assert.ok(reached.sold>0 && reached.coins>0);
          assert.equal(reached.stamped,0,'Movement must not trigger reward collection');
        }
      }
      await enter('.camp-lesson[data-lesson=stamp] .cl-map');
      await tick(8);
      assert.equal(await page.locator('.camp-compass.on').count(),0,'No movement goal while reading the new letter');
      await enter('.camp-lesson[data-lesson=letter] .cl-dismiss');
      await enter('.camp-journal-button');
      await enter('[data-cj=guide]');
      // The stamp is available after the first customer pays. The bench
      // itself opens after four sales, occasionally across two customers.
      let route=await tick(13);
      for (let i=0;i<16 && route.sold<4;i++) route=await tick(80);
      assert.ok(route.sold>=4,'The bench stayed locked at '+route.sold+' sales');
      route=await tick(10,true);
      assert.equal(route.stamped,1);
      assert.equal(route.lesson,'guide');
      assert.ok((await marker()).journey);
      await page.keyboard.down('a');
      const manual=await tick(1);
      assert.ok(manual.dx<0 && !manual.journey && !manual.path);
      await page.keyboard.up('a');
      assert.deepEqual(errors,[]);
      console.log((mobile?'Touch':'Mouse')+' markers, four logs, empty pack, receipt, guide and manual override passed');
    } catch (e) {
      console.error(await tick().catch(()=>null));
      await shot('failure');
      throw e;
    } finally { await page.close(); }
  }
}

function controlsDriver(frames,paint) {
  const renderer=h.renderer, actual=renderer.render;
  renderer.render=()=>{};
  try {
    for(let i=0;i<frames;i++) {
      if(paint && i===frames-1) {
        h.nextDrawAt=0;
        renderer.render=actual;
      }
      It(W+40);
    }
    const input=m.read(W);
    const hero=n.world.hero;
    return {
      x:hero.x,z:hero.z,dx:input.x,dy:input.y,
      stick:m.base.classList.contains('on'),sheet:b.sheetKind,wide:h.overview40,
      path:tapWalk.path.length,end:tapWalk.path.at(-1),tree:tapWalk.tree?.id,journey:!!n.journeyWalk,
      goal:n.guide(), lesson:estateAtlas.lessons.current,cargo:n.bag.length,coins:n.coins,
      sold:n.stats.sold,stamped:n.campJournal.stamped
    };
  } finally {renderer.render=actual;}
}
