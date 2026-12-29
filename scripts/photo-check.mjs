// Start from a completed journal earned by test:campaign. The bundled
// test uses the normal animation loop. The source test also verifies draw
// counts, temporary visibility, and restoration at the exact same world pose.
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {readFile} from 'node:fs/promises';
import {installDriver} from './driver.mjs';

export async function checkPhotos(browser,url,errors,checkpoint) {
  const scripted=!!checkpoint;
  if (!checkpoint) {
    assert.ok(process.env.CAMP_SAVES,'Set CAMP_SAVES to a test:campaign output directory');
    checkpoint=JSON.parse(await readFile(join(process.env.CAMP_SAVES,'chapter-10.json'),'utf8'));
  }
  assert.equal(checkpoint.estate.journal.stamped,10);
  assert.equal(checkpoint.forest.trail.stage,2);
  assert.ok(!checkpoint.estate.journal.photoBook);

  // The accelerated route does not show/dequeue all workshop notices. They
  // are independent of this test. Treat the queued ones as already seen.
  const save=structuredClone(checkpoint);
  const notices=save.estate.reveals195;
  notices.seen.push(...notices.pending.splice(0));
  const quality=process.env.CAMP_QUALITY||'low';
  assert.ok(['high','medium','lite','low'].includes(quality));
  save.settings.quality=quality;
  const locale=process.env.CAMP_LOCALE || 'ru-RU';
  save.settings.lang=locale.startsWith('en')?'en':'ru';
  const page=await browser.newPage({locale,viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=='firefox',deviceScaleFactor:.7,reducedMotion:'reduce'});
  page.setDefaultTimeout(155000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',res=>{if(res.status()>=400) errors.push(res.status()+' '+res.url());});
  page.on('console',msg=>{
    if(msg.type()==='error' || /\bINVALID_OPERATION|THREE.Material:/.test(msg.text())) errors.push(msg.text());
  });
  const dir=process.env.CAMP_SHOTS;
  const shot=name=>dir && page.screenshot({path:join(dir,name+'.png'),scale:'css'});
  const press=selector=>page.locator(selector).tap();
  const open=async()=>{
    await page.locator('#boot').waitFor({state:'detached'});
    await page.evaluate(async()=>{
      await document.fonts.ready;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    });
  };
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('lesnoy-lager-save')));
  const drive=step=>scripted && page.evaluate(step=>window.campDriver(step),step);
  const exportPng=async (button,width,height)=>{
    const link=page.locator(button+'[href]');
    await link.waitFor();
    const [download]=await Promise.all([page.waitForEvent('download'),link.click()]);
    const bytes=await readFile(await download.path());
    assert.equal(bytes.toString('hex',0,8),'89504e470d0a1a0a');
    assert.equal(bytes.readUInt32BE(16),width);
    assert.equal(bytes.readUInt32BE(20),height);
    assert.ok(bytes.length>20000);
    if(dir) await download.saveAs(join(dir,download.suggestedFilename()));
    await download.delete();
  };
  const layout=async (width,height)=>{
    await page.setViewportSize({width,height});
    await page.evaluate(async()=>{
      await document.fonts.ready;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    });
    const data=await page.evaluate(()=>{
      const camera=document.querySelector('.fc-sheet');
      const nodes=[...camera.querySelectorAll('button,.fc-finder,.fc-hint')];
      const rect=el=>el.getBoundingClientRect();
      const clipped=nodes.filter(el=>{
        const b=rect(el);
        return !b.width || b.left<-1 || b.right>innerWidth+1 || b.top<-1 || b.bottom>innerHeight+1;
      }).map(el=>el.className || el.textContent);
      const points=nodes.filter(el=>el.localName==='button' && !el.disabled);
      const blocked=points.filter(el=>{
        const b=rect(el);
        return !el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2));
      }).map(el=>el.className || el.textContent);
      const frame=rect(document.getElementById('c'));
      return {clipped,blocked,ratio:frame.width/frame.height,overflow:camera.scrollWidth-camera.clientWidth};
    });
    if(data.clipped.length || data.blocked.length) await shot('clipped-'+width);
    const tag=width+'×'+height+' '+JSON.stringify(data);
    assert.deepEqual([...data.clipped,...data.blocked],[],tag);
    assert.ok(data.overflow<2 && Math.abs(1.5-data.ratio)<.02,tag);
    if(width===320 || width===568) await shot('finder-'+width);
  };

  await page.addInitScript(saved=>{
    if (!sessionStorage.getItem('loaded-camp')) {
      localStorage.setItem('lesnoy-lager-save',JSON.stringify(saved));
      sessionStorage.setItem('loaded-camp','1');
    }
    // Preserve the clock used by the simulated train and settlement.
    Date.now=()=>saved.updated;
  },save);
  if(scripted) await installDriver(page,Number(process.env.CAMP_SEED||888),studio,quality);
  await page.goto(url);
  await open();
  await drive('start');
  await press('.camp-journal-button');
  await press('[data-cj=chronicle]');
  await shot('chronicle');
  await exportPng('[data-cc-card]',1200,850);
  await press('[data-cc-book]');
  await shot('blank-album');
  await press('[data-fb-go]');
  await drive('walk');
  await page.locator('.fc-finder #c').waitFor({state:'attached'});
  console.log('Chronicle, postcard and walk from the guest hall passed');
  const label=page.locator('.fc-sheet');
  const shoot=async kind=>{
    await press('[data-fc-kind='+kind+']');
    const info=await drive('draw');
    if(scripted) {
      console.log(kind,info);
      assert.ok(info.draws>0 && info.triangles>4000 && info.triangles<90000);
      assert.equal(info.gl,0);
    }
    await page.locator('.fc-sheet:is([data-quality="1"],[data-quality="2"],[data-quality="3"])').waitFor();
    await shot('finder-'+kind);
    await press('[data-fc-shutter]');
    await page.waitForFunction(kind=>JSON.parse(localStorage.getItem('lesnoy-lager-save')).estate.journal.photoBook?.pictures?.[kind],kind);
    const picture=(await read()).estate.journal.photoBook.pictures[kind];
    assert.match(picture.image,/^data:image\/jpeg;base64,/);
    assert.ok(picture.image.length<=58000 && picture.score>=1 && picture.score<=3);
    const stats=await page.evaluate(async url=>{
      const img=new Image();
      img.src=url;
      await img.decode();
      const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
      ctx.drawImage(img,0,0,100,100);
      const samples=ctx.getImageData(0,0,100,100).data;
      const tones=new Set();
      for (let i=0;i<samples.length;i+=4) tones.add(samples[i+1]);
      return [img.width,img.height,tones.size];
    },picture.image);
    assert.ok(stats[0]===432 && stats[1]===288 && stats[2]>50,kind+' portrait '+stats);
    return picture;
  };
  await drive('draw');
  await page.locator('.fc-finder #c').waitFor();
  for(const size of [[320,568],[568,320],[667,375],[844,390],[768,1024],[1080,620],[390,844]]) await layout(...size);
  // A focused window button must change the aperture, never fire the shutter.
  const aperture=page.locator('[data-fc-aperture]');
  const initial=await aperture.innerText();
  await aperture.press('Enter');
  assert.notEqual(await aperture.innerText(),initial);
  assert.equal((await read()).estate.journal.photoBook,undefined);
  await press('[data-fc-zoom="1"]');
  assert.match(await label.locator('output').innerText(),/1[.,]25/);
  await press('[data-fc-zoom="-1"]');
  await page.locator('.fc-finder').press('ArrowLeft');
  const box=await page.locator('.fc-finder').boundingBox();
  await page.mouse.move(box.x+box.width*.5,box.y+box.height*.52);
  await page.mouse.down();
  await page.mouse.move(box.x+box.width*.7,box.y+box.height*.47,{steps:3});
  await page.mouse.up();
  if (scripted) await drive('drag');
  await shoot('stag');
  await shoot('hind');
  await shoot('fawn');
  await press('[data-fc-album]');
  assert.equal(await page.locator('body>#c').count(),1);
  await shot('album-claim');
  const before=await read();
  await press('[data-fb-claim]');
  await page.locator('.fb-earned').waitFor();
  const reward=await read();
  assert.equal(reward.camp.coins,before.camp.coins+900);
  assert.equal(reward.estate.journal.photoBook.awarded,true);
  assert.equal(await page.locator('[data-fb-claim]').isVisible(),false);
  await exportPng('[data-fb-print]',1440,640);
  await shot('album');
  await press('[data-fb-go]');
  await drive('draw');
  await press('.fc-sheet [data-k=close]');
  await drive('back');
  await page.locator('body>#c').waitFor();
  assert.equal(await page.locator('#c').count(),1);
  console.log('Three printable JPEGs, reward, repeat visit and canvas restoration passed');
  await page.reload();
  await open();
  await drive('start');
  await press('.camp-journal-button');
  await press('[data-cj=photoBook]');
  await page.locator('[data-fb-print][href]').waitFor();
  assert.equal(await page.locator('[data-fb-claim]').isVisible(),false);
  const restored=await read();
  assert.deepEqual(restored.estate.journal.photoBook,reward.estate.journal.photoBook);
  assert.deepEqual(restored.estate.journal.keepsake,reward.estate.journal.keepsake);
  assert.deepEqual(errors,[]);
  console.log('Album persisted through reload, award cannot repeat');
  await page.close();
}

function studio(step) {
  const field=h.fieldCamera34,renderer=h.renderer;
  const tick=()=>It(W+41);
  if(step==='start') {
    window.renderScene=renderer.render;
    renderer.render=()=>{};
    for(let i=0;i<8;i++) tick();
  } else if(step==='walk') {
    for(let i=0;i<450&&b.sheetKind!=='camp-photo';i++) tick();
    if(b.sheetKind!=='camp-photo') throw Error('Could not reach the hide');
  } else if (step==='drag') {
    if(field.held || !(field.offset.x<-.5 && field.offset.y<-.05)) throw Error('Pan interrupted '+JSON.stringify([field.held,field.offset,field.position,field.aim]));
  } else if (step==='draw') {
    renderer.render=()=>{};
    for (let i=0;i<3;i++) tick();
    renderer.render=window.renderScene;
    field.lastDraw=0;
    if(!field.render(false)) throw Error('Viewfinder not ready');
    const {calls,triangles}=renderer.info.render;
    if(field.lighting.hidden.length || h.batches.active.length) throw Error('Photo objects leaked');
    return {draws:calls,triangles,gl:renderer.getContext().getError()};
  } else if(step==='back') {
    tick();
    if(field.anchor || field.wrap || !h.canvas.isConnected ||
      h.canvas.width!==Math.max(1,Math.floor(h.canvas.clientWidth*h.campPixelRatio))) throw Error('Wrong main camera size');
  }
}
