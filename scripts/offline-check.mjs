// Production bundle and an isolated browser profile. Real Cache Storage,
// service worker, offline navigation and audio. No files outside the test.
import assert from 'node:assert/strict';
import {readFile,mkdtemp,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {excerpts,seaExcerpts,tourExcerpts} from '../src/js/narration.js';
import {packageNames} from '../src/js/cache-names.js';

export async function checkOffline(type,options,url,errors,serve) {
  // A temporary directory lets us quit the browser completely and launch
  // the same non-private profile with the test server physically stopped.
  const profile=await mkdtemp(join(tmpdir(),'camp-offline-'));
  let context;
  const launch=async()=>{
    context=await type.launchPersistentContext(profile,{
      ...options,locale:'ru-RU',viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:.52,reducedMotion:'reduce'
    });
    console.log(type.name(),context.browser()?.version());
    return context;
  };
  try {
    await run(launch,url,errors,serve);
  } catch (error) {
    const page=context?.pages()[0];
    if(page) console.error((await page.locator('body').innerText({timeout:3000}).catch(()=>'No page')).slice(-800));
    throw error;
  } finally {
    await context?.close();
    await rm(profile,{recursive:true,force:true,maxRetries:3});
  }
}

async function run(launch,url,errors,serve) {
  const pkg=JSON.parse(await readFile('dist/play/camp-files.json','utf8'));
  const scope=packageNames(url);
  const started=Date.now();
  let context=await launch();
  const recordings=[];
  let served=0, failed=[];
  const open=async()=>{
    const page=context.pages()[0] || await context.newPage();
    page.setDefaultTimeout(155000);
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{ if (m.type()==='error') errors.push(m.text()); });
    page.on('response',r=>{
      if(r.url().includes('/world/voice/')) recordings.push(new URL(r.url()).pathname.split('/').slice(-4).join('/'));
      if(r.fromServiceWorker()) served++;
    });
    if(process.env.CAMP_DIAG) {
      console.log('Opened',page.url(),'with',context.pages().length,'pages');
      const watch=r=>/\/(models\/characters|world\/(country|sky))/.test(r.url()) || r.isNavigationRequest();
      for (const kind of ['request','requestfailed','requestfinished']) page.on(kind,r=>{
        if(watch(r)) console.log(kind,r.url(),r.failure()?.errorText,Date.now()-started);
      });
    }
    page.on('requestfailed',r=>failed.push([r.url().slice(url.length),r.failure()?.errorText]));
    return page;
  };
  let page=await open();
  const tap=sel=>page.locator(sel).click();
  const state=s=>page.locator('.camp-offline[data-state="'+s+'"]').waitFor();
  const snapshot=name=>process.env.CAMP_SHOTS && page.screenshot({
    path:process.env.CAMP_SHOTS+'/'+name+'.png',scale:'css',timeout:120000
  });
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('lesnoy-lager-save')));
  const settings=async()=>{
    await tap('[data-k=settings]');
    await tap('.camp-offline summary');
  };
  const names=()=>page.evaluate(()=>caches.keys());
  const packages=async()=>(await names()).filter(k=>k.startsWith(scope.prefix));
  const calls=()=>page.evaluate(()=>window.renders);
  await page.addInitScript(()=>{
    window.renders=0;
    const gl=WebGL2RenderingContext.prototype;
    for(const name of ['drawElements','drawArrays','drawArraysInstanced','drawElementsInstanced']) {
      const native=gl[name];
      gl[name]=function(...args) {
        window.renders++;
        return native.apply(this,args);
      };
    }
  });
  await page.goto(url);
  await tap('.hcard[data-hero=goblin]');
  await tap('.front45-confirm');
  await page.locator('#boot').waitFor({state:'detached'});
  assert.equal((await read()).hero,'goblin');
  assert.equal(recordings.length,0);
  assert.deepEqual(await names(),[]);
  assert.equal(await page.evaluate(async()=>!!await navigator.serviceWorker.getRegistration()),false);
  await page.evaluate(async()=>{
    await caches.open('other-app');
    // Simulate one stalled request for cancellation and corrupt one copy
    // of an updated asset. The response is never written to the server.
    const real=window.fetch.bind(window);
    window.testMode='pause';
    window.fetch=(req,opts)=>{
      if(opts?.headers?.['X-Camp-Download'] && String(req).endsWith('/camp-files.json') && window.testMode==='pause') {
        return new Promise((ok,fail)=>opts.signal.addEventListener('abort',()=>fail(Error('cancelled'))));
      }
      if(opts?.headers?.['X-Camp-Download'] && String(req).includes('/assets/audio/') && window.testMode==='broken') {
        return Promise.resolve(new Response('wrong file'));
      }
      return real(req,opts);
    };
  });
  await settings();
  await state('none');
  await snapshot('option');
  const opencalls=await calls();
  assert.ok(opencalls>0);
  await page.evaluate(scope=>new Promise(held=>{
    navigator.locks.request(scope.lock,()=>new Promise(release=>{
      window.releaseLock=release;
      held();
    }));
  }),scope);
  await tap('[data-copy-start]');
  await state('busy');
  await page.evaluate(()=>window.releaseLock());
  const downloading=Date.now();
  await tap('[data-copy-start]');
  await state('download');
  await tap('[data-copy-cancel]');
  await state('canceled');
  assert.deepEqual(await names(),['other-app']);
  assert.equal(recordings.length,0);
  await page.evaluate(()=>{
    window.testMode='quota';
    const put=Cache.prototype.put;
    Cache.prototype.put=function(...args) {
      if(window.testMode==='quota') return Promise.reject(new DOMException('Full','QuotaExceededError'));
      return put.apply(this,args);
    };
  });
  await tap('[data-copy-start]');
  await state('storage');
  assert.deepEqual(await names(),['other-app']);
  await page.evaluate(()=>{window.testMode='';});
  await tap('[data-copy-start]');
  await state('download');
  await page.locator('progress[value]:visible').first().waitFor();
  await snapshot('loading');
  await page.waitForFunction(()=>['ready','failed','storage','stale','blocked'].includes(
    document.querySelector('.camp-offline')?.dataset.state));
  assert.equal(await page.locator('.camp-offline').getAttribute('data-state'),'ready');
  await snapshot('ready');
  const current=await packages();
  assert.equal(current.length,1);
  assert.equal(await page.evaluate(async name=>(await (await caches.open(name)).keys()).length,current[0]),pkg.files.length);
  assert.deepEqual([...recordings].sort(),excerpts.concat(seaExcerpts,tourExcerpts));
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  console.log('Opt-in install and cancel passed, '+pkg.files.length+' local files, '+(Date.now()-downloading)+' ms including test captures');
  assert.equal(await calls(),opencalls,'WebGL redrew under settings');
  await page.setViewportSize({width:844,height:390});
  await page.waitForFunction(count=>window.renders>count,opencalls);
  await page.waitForFunction(()=>{
    const box=document.querySelector('[data-copy-remove]').getBoundingClientRect();
    return box.bottom<innerHeight && box.top>50;
  });
  await snapshot('rotated');
  await page.setViewportSize({width:390,height:844});
  await page.evaluate(async names=>{
    const meta=await caches.open(names.meta);
    const record=await (await meta.match(names.marker)).json();
    await meta.put(names.marker,new Response(JSON.stringify({...record,version:'earlier-release'})));
    window.testMode='broken';
  },scope);
  await tap('.camp-offline summary');
  await page.waitForFunction(()=>!document.querySelector('.camp-offline').open);
  await tap('.camp-offline summary');
  await state('old');
  await tap('[data-copy-start]');
  await state('failed');
  assert.deepEqual(await packages(),current);
  await snapshot('interrupted');
  console.log('The previous package survived a corrupt update');
  const before=await calls();
  await tap('[data-k=settings-sheet] [data-k=close]');
  await page.waitForFunction(count=>window.renders>count,before);
  // Leave the browser at a blank page. Session restore in a persistent
  // profile would otherwise start a second game before our explicit launch.
  await page.goto('about:blank');
  await context.close();
  failed=[];
  served=0;
  // Switch off the HTTP server too. In WebKit a service worker has
  // a network process separate from the page.
  await serve(false);
  context=await launch();
  page=await open();
  console.log('Reopening offline at '+(Date.now()-started)+' ms');
  const response=await page.goto(url+'?from=shortcut');
  assert.ok(response.ok() && response.fromServiceWorker());
  await page.locator('#boot').waitFor({state:'detached'});
  assert.equal((await read()).hero,'goblin');
  const decoded=await page.evaluate(async()=>{
    const img=new Image();
    img.src='assets/images/ui/img-3d7d4a99d0.webp';
    await img.decode();
    return img.naturalWidth;
  });
  assert.equal(decoded,222);
  // The network is off for both requests. Verify the final reward is
  // available without changing the Goblin’s early campaign save.
  const lastPage=await page.evaluate(async voice=>{
    const img=new Image();
    img.src="assets/world/z-homecoming.webp";
    await img.decode();
    const r=await fetch(voice);
    const data=new Uint8Array(await r.arrayBuffer());
    return [img.naturalWidth,img.naturalHeight,r.ok,String.fromCharCode(...data.slice(0,3))];
  },seaExcerpts.at(-1));
  assert.deepEqual(lastPage,[966,644,true,"ID3"]);
  await tap('.camp-journal-button');
  await tap('.ranger-voice button');
  await page.locator('.ranger-voice [data-state=playing]').waitFor({timeout:30000});
  await snapshot('offline');
  await tap('.camp-journal-sheet .close');
  assert.deepEqual(failed,[]);
  assert.ok(served>5);
  console.log('Offline launch, saved hero and on-demand narration passed');
  await serve(true);

  await settings();
  await state('old');
  await tap('[data-copy-start]');
  await state('ready');
  const installed=await packages();
  assert.equal(installed.length,1);
  assert.notDeepEqual(installed,current);
  await tap('[data-copy-remove]');
  await state('ask');
  await tap('[data-copy-keep]');
  await state('ready');
  assert.deepEqual(await packages(),installed);
  await page.evaluate(async name=>{
    const cache=await caches.open(name);
    await cache.delete((await cache.keys()).at(-1));
  },installed[0]);
  await tap('.camp-offline summary');
  await page.waitForFunction(()=>!document.querySelector('.camp-offline').open);
  await tap('.camp-offline summary');
  await state('repair');
  await tap('[data-copy-remove]');
  await tap('[data-copy-keep]');
  await state('repair');
  await tap('[data-copy-remove]');
  await tap('[data-copy-erase]');
  await state('removed');
  assert.deepEqual(await names(),['other-app']);
  assert.equal(await page.evaluate(async()=>!!await navigator.serviceWorker.getRegistration()),false);
  assert.equal((await read()).hero,'goblin');
  assert.deepEqual(errors,[]);
  await snapshot('removed');
  console.log('Update and removal preserved game progress and unrelated caches, '+(Date.now()-started)+' ms total');
}
