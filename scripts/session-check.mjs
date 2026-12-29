// An hour on an established save, with repeated trips through the journal.
// Advance the actual update loop. Draw a WebGL frame at every stop to collect
// renderer counts, but do not use software rasterization as a gameplay timer.
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {installDriver} from './driver.mjs';

export async function checkSession(browser,url,errors) {
  assert.equal(browser.browserType().name(),'chromium','Memory counters require CDP');
  assert.ok(process.env.CAMP_SAVES,'Set CAMP_SAVES to a test:playthrough output directory');
  const saved=JSON.parse(await readFile(join(process.env.CAMP_SAVES,'chapter-10.json'),'utf8'));
  assert.equal(saved.estate.journal.stamped,10);
  const page=await browser.newPage({locale:'ru-RU',viewport:{width:390,height:844},
    deviceScaleFactor:.52,hasTouch:true,isMobile:true});
  page.setDefaultTimeout(180000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  await page.addInitScript(saved=>{
    localStorage.setItem('lesnoy-lager-save',JSON.stringify(saved));
    Date.now=()=>saved.updated;
  },saved);
  await installDriver(page,888,runSession,'low');
  await page.goto(url);
  await page.waitForFunction(()=>window.campDriver && !document.querySelector('#boot'));
  const client=await page.context().newCDPSession(page);
  const samples=[];
  const batches=Number(process.env.CAMP_CYCLES || 10);
  const frames=Number(process.env.CAMP_FRAMES || 2400);
  assert.ok(Number.isInteger(batches) && batches>=2 && batches<=120);
  assert.ok(Number.isInteger(frames) && frames>=20 && frames<=12000);
  for(let i=0;i<=batches;i++) {
    const stats=await page.evaluate(opts=>window.campDriver(opts),{i,frames:i ? frames : 30});
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    await client.send('HeapProfiler.collectGarbage');
    const heap=await client.send('Runtime.getHeapUsage');
    const {documents,nodes,jsEventListeners}=await client.send('Memory.getDOMCounters');
    const sample={i,...stats,heap:Math.round(heap.usedSize/1024),
      buffers:Math.round(heap.backingStorageSize/1024),documents,nodes,listeners:jsEventListeners};
    samples.push(sample);
    console.log(JSON.stringify(sample));
    assert.deepEqual(errors,[]);
    assert.equal(stats.gl,0);
    assert.ok(stats.journal && stats.saved && stats.tris>0);
    assert.ok(stats.pool<=24 && stats.gone===0,'A reused shopper left the visibility set');
  }
  await client.detach();
  await page.close();
  assert.ok(samples.at(-1).time>=Math.floor(batches*frames*.15)-1);
  // Start after two tours of all six districts. Shader variants and the
  // customer pool can still warm up. Leave room for engine differences,
  // but flag an unbounded increase in the world, UI or backing storage.
  if(frames>=2400 && batches>=5) {
    const start=samples[2],end=samples.at(-1);
    const limits={heap:12*1024,buffers:8*1024,scene:240,geometries:30,textures:15,
      programs:14,listeners:15,nodes:500,groups:3,documents:4};
    for (const [k,v] of Object.entries(limits)) {
      assert.ok(end[k]-start[k]<v,k+' grew from '+start[k]+' to '+end[k]);
    }
    if(saved.rail.crewContract) assert.ok(end.trips>start.trips,'Stopped freight service');
    console.log('Long session passed, '+end.time+' seconds, '+(end.trips-samples[0].trips)+' train trips');
  }
}

async function runSession({i,frames}) {
  const renderer=h.renderer, gl=renderer.getContext();
  if(!i) {
    const epoch=Date.now();
    window.clock=0;
    window.initialTime=n.time;
    Date.now=()=>epoch+window.clock;
    window.actualDraw=renderer.render;
    renderer.render=()=>{};
  }
  const step=(ms=150)=>{window.clock+=ms;It(W+ms);};
  if(!i) for(let j=0;j<6;j++) step(40);
  if(b.sheetOpen) b.closeSheet();
  const sites=[[-140.2,-29.7],[5.35,1.85],[-43.12,-33.06],[-32,-49.8],[-56.12,-27.75],[-83,-30]];
  let journal=true;
  const times=[];
  for(let j=0;j<frames;j++) {
    if(j%400===0) {
      const [x,z]=sites[(j/400+i)%sites.length];
      Object.assign(n.world.hero,{x,z});
      h.snapCamera();
      step();
      if(b.sheetOpen) b.closeSheet();
      campJournal.open((i+j/400)%10);
      journal &&= b.sheetKind==='camp-journal';
      step();
      b.closeSheet();
      h.nextDrawAt=0;
      renderer.render=window.actualDraw;
      try {
        step();
        const pixel=new Uint8Array(4);
        gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
      } finally {renderer.render=()=>{};}
    }
    const start=performance.now();
    step();
    times.push(performance.now()-start);
    if(j%50===49) await new Promise(resolve=>setTimeout(resolve,0));
  }
  times.sort((a,b)=>a-b);
  const measurements=new Set();
  let scene=0;
  h.scene.traverse(obj=>{
    scene++;
    if(obj.geometry) {
      for(const field of Object.values(obj.geometry.attributes)) measurements.add(field.array?.buffer);
      if(obj.geometry.index) measurements.add(obj.geometry.index.array.buffer);
    }
    if(obj.instanceMatrix) measurements.add(obj.instanceMatrix.array.buffer);
  });
  const sum=[...measurements].reduce((v,b)=>v+(b?.byteLength||0),0);
  const data=JSON.parse(localStorage.getItem('lesnoy-lager-save'));
  const stock=[...p.customers.pool.values()].flat();
  const gone=stock.reduce((v,s)=>v+Number(Hl.has(s.ch)),0) +
    [...p.customers.views.values()].reduce((v,s)=>v+Number(!Hl.has(s.ch)),0);
  const clips=[...Hl,...stock.map(s=>s.ch)].reduce((v,r)=>v+r.mixer._actions.length,0);
  return {time:Math.round(n.time-window.initialTime),median:+times[Math.floor(frames*.5)].toFixed(2),
    p90:+times[Math.floor(frames*.9)].toFixed(2),...renderer.info.memory,
    programs:renderer.info.programs.length,scene,groups:h.batches.groups.size,
    clips,pool:stock.length+p.customers.views.size,gone,
    meshKB:Math.round(sum/1024),dom:document.querySelectorAll('*').length,
    trips:data.rail.trips,gl:gl.getError(),tris:renderer.info.render.triangles,
    saved:data.estate.journal.stamped===10,journal};
}
