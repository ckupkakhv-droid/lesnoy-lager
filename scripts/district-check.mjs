// Compare the full and compact instance buffers *at one simulation time*.
// Checkpoints are earned by the campaign driver. Reuse an existing directory
// via CAMP_SAVES when benchmarking render changes at another quality setting.
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {readFile} from 'node:fs/promises';
import {installDriver} from './driver.mjs';

export async function checkDistricts(browser,url,errors,checkpoints = []) {
  const chapters = (process.env.CAMP_CHAPTERS || '5,7,8,9,10').split(',').map(Number);
  const seed = Number(process.env.CAMP_SEED || 888);
  const quality = process.env.CAMP_QUALITY || 'low';
  const cycles = Number(process.env.CAMP_CYCLES || 0);
  assert.ok(Number.isInteger(seed) && seed >= 1 && seed <= 65536);
  assert.ok(['high','medium','lite','low'].includes(quality));
  assert.ok(Number.isInteger(cycles) && cycles >= 0 && cycles <= 100);
  const results = [];
  for (const chapter of chapters) {
    assert.ok([5,7,8,9,10].includes(chapter));
    let save = checkpoints[chapter-1];
    if (!save) {
      assert.ok(process.env.CAMP_SAVES,'Set CAMP_SAVES or use npm run test:campaign -- --districts');
      save = JSON.parse(await readFile(join(process.env.CAMP_SAVES,'chapter-'+chapter+'.json'),'utf8'));
    }
    assert.equal(save.estate.journal.stamped,chapter);
    // The last payment happens back at the workshop and rail till. For
    // these two checkpoints load a copy at the actual production site.
    const site = chapter===7 ? {x:-32,z:-49.8} : chapter===9 ? {x:-83,z:-30} : null;
    if (site) save = {...save,hero_pos:{...save.hero_pos,...site}};
    const page = await browser.newPage({
      locale:'ru-RU',viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:.8,
      isMobile:browser.browserType().name() !== 'firefox'
    });
    page.setDefaultTimeout(180000);
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => {
      if (m.type()==='error' || m.text().includes('THREE.Material:')) errors.push(m.text());
    });
    page.on('response', r => {if (r.status()>=400) errors.push(r.status()+' '+r.url());});
    await page.addInitScript(saved => {
      localStorage.setItem('lesnoy-lager-save',JSON.stringify(saved));
      Date.now = () => saved.updated;
    },save);
    await installDriver(page,seed,compareDistricts,quality);
    await page.goto(url);
    await page.waitForFunction(() => window.campDriver && !document.querySelector('#boot'));
    const samples = await page.evaluate(cycles => window.campDriver(cycles),cycles);
    await page.close();
    results.push(...samples);
    console.table(samples);
  }
  assert.deepEqual(errors,[]);
  for (const row of results) {
    assert.ok(row.full >= row.filtered && row.filtered > 0,'Inconsistent draw in '+row.view);
    assert.equal(row.differences,0,'Image changed at '+row.view);
  }
  assert.ok(results.some(row => row.full>row.filtered),'No instance culling observed');
  console.log('District geometry verified at '+results.length+' camera positions on '+quality);
}

async function compareDistricts(cycles) {
  const stamp = n.campJournal.stamped;
  const {camera,renderer} = h, render = renderer.render;
  renderer.render = () => {};
  if (b.sheetOpen) b.closeSheet();
  for (const key of [...n.reveals195.pending]) CampRevealQueue195.ack(n.reveals195,key);
  const ready = () => stamp===5 ? rv.ready && sv.ready :
    stamp===7 ? hv.ready && hv.root.visible :
    stamp===8 ? railView.ready && sv.ready :
    stamp===9 ? worksView.ready && worksView.root.visible :
    forestView.ready && forestView.wildlife?.ready && forestView.wildlife.people;
  for (let i=0;i<500;i++) {
    It(W+40);
    if (i>=5 && ready()) break;
    await new Promise(resolve => setTimeout(resolve,30));
  }
  if (!ready()) throw Error('Model load failed, stamp '+stamp);
  for (let i=0;i<10;i++) It(W+40);
  // Catch missing fittings and accidental returns of bevelled geometry.
  const mesh = (name,budget) => {
    const object=h.scene.getObjectByName(name);
    if (!object?.isMesh) throw Error('Missing '+name);
    const geo=object.geometry;
    if (geo.attributes.position.count>budget*3) throw Error('Over budget '+name);
    if (geo.attributes.lampLevel && !geo.attributes.lampLevel.array.some(v=>v>0)) {
      throw Error('Unlit glass '+name);
    }
  };
  if (stamp===5) { mesh('river-landings',1100); mesh('settlement-landing',110); }
  if (stamp===8) mesh('station-verge',1100);
  if (stamp===10) { mesh('guest-porch',1000); mesh('wildlife-trail-desks',700); }
  renderer.render = render;
  // A cordon tree reads the wall clock in its onBeforeRender callback.
  // Freeze decorative wind too. Retain the real timer for elapsed costs.
  const now = performance.now.bind(performance);
  const moment = now();
  performance.now = () => moment;
  const gl = renderer.getContext(), width = gl.drawingBufferWidth, height = gl.drawingBufferHeight;
  const pixels = new Uint8Array(width*height*4), reduced = pixels.slice();
  const snapshots = [...h.batches.groups].map(({mesh}) => {
    return {mesh,source:mesh.instanceMatrix,copy:mesh.instanceMatrix.array.slice(),count:mesh.count,visible:mesh.visible};
  });
  const clean = () => {
    for (const {mesh,source,copy,count,visible} of snapshots) {
      if (mesh.instanceMatrix!==source || mesh.count!==count || mesh.visible!==visible ||
          !source.array.every((v,i)=>Object.is(v,copy[i]))) throw Error('Source changed on '+mesh.name);
    }
  };
  const measure = compact => {
    const start = now();
    if (compact) h.drawCamp();
    else renderer.render(h.scene,camera);
    gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,compact ? reduced : pixels);
    if (gl.isContextLost() || gl.getError()!==gl.NO_ERROR) throw Error('WebGL read failed');
    return now()-start;
  };
  const cameras = {
    5:[['village',-47,-28],['river',-37,-36]],
    7:[['grove',-29.7,-54],['ferry',-32,-45]],
    8:[['pasture',-62,-14],['tracks',-63,-31]],
    9:[['factory',-88,-33],['east yard',-81,-34]],
    10:[['walnut',-117,-33],['trail',-132,-31]]
  };
  const hero = n.world.hero;
  const samples = [];
  for (const [view,x,z] of [['stamp '+stamp],...cameras[stamp]]) {
    if (x!==undefined) {
      camera.position.set(x,12.3,z+9.4);
      camera.lookAt(x,0,z);
      camera.updateMatrixWorld();
      h.sun.target.position.set(x,0,z-1.5);
      h.sun.position.copy(Yd).normalize().multiplyScalar(30).add(h.sun.target.position);
      h.updateCampStands(0,.1,hero,true);
    }
    measure(false);
    const full = renderer.info.render.triangles;
    measure(true);
    const filtered = renderer.info.render.triangles;
    const row = {view,full,filtered,differences:0};
    clean();
    if (pixels.every((v,i) => v===pixels[i%4])) throw Error('Blank '+view);
    for (let i=0;i<pixels.length;i++) if (pixels[i]!==reduced[i]) row.differences++;
    if (cycles && !samples.length) {
      const ms = [[],[]];
      for (let i=0;i<cycles;i++) for (let j=0;j<2;j++) {
        const mode = (i+j)%2;
        ms[mode].push(measure(mode));
      }
      const median = list=>Math.round(list.sort((a,b)=>a-b)[Math.floor(list.length/2)]*10)/10;
      row.fullMs = median(ms[0]);
      row.filteredMs = median(ms[1]);
      row.size = width+'x'+height;
    }
    samples.push(row);
  }
  return samples;
}
