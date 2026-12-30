import {checkRetrieval} from "./companion-check.mjs";
import {checkSearches} from "./search-check.mjs";
import {checkFreight} from "./freight-check.mjs";
import {checkForge} from "./forge-check.mjs";
import {checkCharter} from "./charter-check.mjs";
import {checkPilot} from "./pilot-check.mjs";
import {checkBandMill} from "./bandmill-check.mjs";
import {checkBeacon} from "./beacon-check.mjs";
import {checkRefuge} from "./refuge-check.mjs";
import {checkFauna} from "./fauna-check.mjs";
import {checkTrails} from "./trail-check.mjs";
import {checkCarts} from "./handcart-check.mjs";
import {checkForwarders} from "./forwarder-check.mjs";
import {checkWinch} from "./winch-check.mjs";
import {checkTide} from "./tide-check.mjs";
import {checkFleet} from "./fleet-check.mjs";
import {checkBid} from "./bid-check.mjs";
import {checkVoyage} from "./voyage-check.mjs";
import {checkPass} from "./pass-check.mjs";
import {checkParcels} from "./parcel-check.mjs";
import {checkDispatch} from './dispatch-check.mjs';
import {checkTill} from './till-check.mjs';
import {checkCrowd} from './crowd-check.mjs';
import {checkActors} from './actors-check.mjs';
import {checkSession} from './session-check.mjs';
import {checkHands} from './animation-check.mjs';
import {checkOutfits} from './outfit-check.mjs';
import {checkOrientation} from './orientation-check.mjs';
import {checkControls} from './controls-check.mjs';
import {checkStation} from "./station-check.mjs";
import {checkPhotos} from './photo-check.mjs';
import {join} from 'node:path';
import {checkYard} from "./yard-check.mjs";
import {checkPortage} from "./portage-check.mjs";
import assert from 'node:assert/strict';
import {checkDistricts} from './district-check.mjs';
import {checkFelling} from "./felling-check.mjs";
import {checkGround} from './ground-check.mjs';
import {installDriver} from './driver.mjs';
import {gzipSync, gunzipSync} from 'node:zlib';
import {readFile, writeFile} from 'node:fs/promises';

export async function checkRender(browser, url, errors) {
  if (process.argv.includes("--felling")) return checkFelling(browser,url,errors);
  if (process.argv.includes("--refuge")) return checkRefuge(browser,url,errors);
  if (process.argv.includes("--fauna")) return checkFauna(browser,url,errors);
  if (process.argv.includes("--retrieve")) return checkRetrieval(browser,url,errors);
  if (process.argv.includes("--search")) return checkSearches(browser,url,errors);
  if (process.argv.includes("--banks")) return (await import("./banks-check.mjs")).checkBanks(browser,url,errors);
  if (process.argv.includes("--raven")) return (await import("./flight-check.mjs")).checkFlights(browser,url,errors);
  if (process.argv.includes("--herd")) return (await import("./herd-check.mjs")).checkHerd(browser,url,errors);
  if (process.argv.includes("--watch")) return (await import("./watch-check.mjs")).checkWatch(browser,url,errors);
  if (process.argv.includes("--trails")) return checkTrails(browser,url,errors);
  if (process.argv.includes("--carts")) return checkCarts(browser,url,errors);
  if (process.argv.includes("--trucks")) return checkForwarders(browser,url,errors);
  if (process.argv.includes("--bandsaw")) return checkBandMill(browser,url,errors);
  if (process.argv.includes("--freight")) return checkFreight(browser,url,errors);
  if (process.argv.includes("--forge")) return checkForge(browser,url,errors);
  if (process.argv.includes("--charter")) return checkCharter(browser,url,errors);
  if (process.argv.includes("--pilot")) return checkPilot(browser,url,errors);
  if (process.argv.includes("--beacon")) return checkBeacon(browser,url,errors);
  if (process.argv.includes("--winch")) return checkWinch(browser,url,errors);
  if (process.argv.includes("--tide")) return checkTide(browser,url,errors);
  if (process.argv.includes("--fleet")) return checkFleet(browser,url,errors);
  if (process.argv.includes("--bid")) return checkBid(browser,url,errors);
  if (process.argv.includes("--voyage")) return checkVoyage(browser,url,errors);
  if (process.argv.includes("--pass")) return checkPass(browser,url,errors);
  if (process.argv.includes("--parcels")) return checkParcels(browser,url,errors);
  if (process.argv.includes('--dispatch')) return checkDispatch(browser,url,errors);
  if (process.argv.includes('--till')) return checkTill(browser,url,errors);
  if (process.argv.includes('--crowd')) return checkCrowd(browser,url,errors);
  if (process.argv.includes('--actors')) return checkActors(browser,url,errors);
  if (process.argv.includes('--session')) return checkSession(browser,url,errors);
  if (process.argv.includes('--hands')) return checkHands(browser,url,errors);
  if (process.argv.includes('--outfits')) return checkOutfits(browser,url,errors);
  if (process.argv.includes('--store')) return (await import('./storefront-check.mjs')).checkStorefront(browser,url,errors);
  if (process.argv.includes('--welcome')) return checkOrientation(browser,url,errors);
  if (process.argv.includes('--controls')) return checkControls(browser,url,errors);
  if (process.argv.includes("--station")) return checkStation(browser,url,errors);
  if (process.argv.includes('--photos')) {
    assert.ok(process.env.CAMP_SAVES,'Set CAMP_SAVES to a test:campaign output directory');
    const saved=JSON.parse(await readFile(join(process.env.CAMP_SAVES,'chapter-10.json'),'utf8'));
    return checkPhotos(browser,url,errors,saved);
  }
  if (process.argv.includes("--yard")) return checkYard(browser,url,errors);
  if (process.argv.includes('--portage')) return checkPortage(browser,url,errors);
  if (process.argv.includes('--districts')) return checkDistricts(browser,url,errors);
  if (process.argv.includes('--ground') || process.argv.includes('--bake-ground')) return checkGround(browser,url,errors);
  const quality = process.env.CAMP_QUALITY || 'low';
  assert.ok(['high','medium','lite','low'].includes(quality));
  const page = await browser.newPage({viewport:{width:600,height:370}});
  page.setDefaultTimeout(180000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => {
    if (m.type() === 'error' || m.text().includes('THREE.Material:')) errors.push(m.text());
  });
  const bake = process.argv.includes('--bake-sky');
  const fallback = bake || process.argv.includes('--fallback');
  if (fallback) {
    // No pre-baked textures. All nine views must still work and the sky
    // generator must reproduce the packaged lighting data.
    await page.route('**/assets/world/ground-v1.webp', route => route.fulfill({status:204}));
    await page.route('**/assets/world/country-v1.bin', route => route.fulfill({status:204}));
    await page.route('**/assets/world/sky-r170.bin', route => route.fulfill({status:204}));
  }
  await installDriver(page,888,compareFrames,quality);
  await page.goto(url);
  await page.locator('.front45-confirm').click();
  await page.waitForFunction(() => window.campDriver && !document.querySelector('#boot'));
  const {samples,generated,sky,country} = await page.evaluate(() => window.campDriver());
  console.table(samples);
  assert.deepEqual(errors,[]);
  assert.equal(generated,fallback);
  assert.deepEqual(country, fallback ? [1,1,0] : [256,128,3]);
  for (const sample of samples) {
    assert.ok(sample.full >= sample.visible && sample.visible > 0, 'Invalid draw statistics');
    assert.equal(sample.differences,0,'Culling changed the rendered image at ' + sample.view);
  }
  const first = samples[0];
  assert.equal(first.cached > 0,quality === "low" && !fallback,"Unexpected ground mode");
  if (quality === 'low') assert.ok(first.visible < first.full*.8,'Opening view should skip at least 20% of triangles');
  if (fallback) {
    const file = 'src/assets/world/sky-r170.bin';
    const bytes = Buffer.from(sky,'base64');
    assert.equal(bytes.byteLength,336*128*4*2);
    assert.ok(bytes.some(v => v !== 0),'Empty environment');
    if (bake) {
      await writeFile(file,gzipSync(bytes,{level:9}));
      console.log('Rebuilt lighting data. Run npm run pack to keep it.');
    } else {
      const expected = gunzipSync(await readFile(file));
      assert.equal(bytes.byteLength,expected.byteLength);
      // Different GPUs can round 16-bit channels slightly differently.
      let difference = 0;
      for (let i=0; i<bytes.length; i+=2) difference += Math.abs(bytes.readUInt16LE(i)-expected.readUInt16LE(i));
      assert.ok(difference / (bytes.length/2) < 8,'Lighting texture is out of date');
    }
  }
  console.log('Visibility verified at ' + samples.length + ' camera positions on ' + quality);
}

// Hold lighting, camera and the simulation fixed between each pair. The second
// pass restores all static instances, clouds and terrain indices. Compare RGBA
// directly in WebGL, without depending on fonts, device clocks or OS settings.
function compareFrames() {
  for (let frame=0; frame<3; frame++) It(W+40);
  const camera = h.camera, renderer = h.renderer, gl = renderer.getContext();
  const width = gl.drawingBufferWidth, height = gl.drawingBufferHeight;
  const full = new Uint8Array(width*height*4), visible = full.slice();
  function draw(buffer) {
    if (buffer===visible) h.drawCamp();
    else {
      const submit=renderer.renderBufferDirect;
      if(!submit.unfiltered) throw Error('Expected a draw range filter');
      try {
        renderer.renderBufferDirect=submit.unfiltered;
        renderer.render(h.scene,camera);
      } finally { renderer.renderBufferDirect=submit; }
    }
    gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,buffer);
    if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) throw Error('WebGL read failed');
    return renderer.info.render.triangles;
  }
  const views = [[0,1.6],[5,4],[12,-5],[21,-8],[27,-16],[0,-19],[-6,-12],[-35,-6],[0,2,true]];
  const samples = views.map(([x,z,sky]) => {
    camera.position.set(x,sky ? 8 : 11.5,z+(sky ? 12 : 9.4));
    camera.lookAt(x,sky ? 10 : 0,sky ? z-38 : z);
    camera.updateMatrixWorld();
    h.sun.target.position.set(x,0,z-1.5);
    h.sun.position.copy(Yd).normalize().multiplyScalar(30).add(h.sun.target.position);
    h.updateCampStands(0,.1,n.world.hero,true);
    const triangles = draw(visible);
    const cached = h.campGround238.patches.glade?.geometry.drawRange.count || 0;
    for (const stand of h.staticFoliage) stand.update(null,false);
    h.campGround238.patches.update(null);
    h.clouds.update(0,camera,n.world.hero,null);
    const unfiltered = draw(full);
    let differences = 0;
    for (let i=0; i<full.length; i++) if (visible[i] !== full[i]) differences++;
    if (full.every((channel,i) => channel === full[i%4])) throw Error('Blank frame');
    return {view:sky ? 'sky' : [x,z].join(', '), full:unfiltered,visible:triangles,cached:cached/3,differences};
  });
  const cart = campForestCart40(false,true);
  const country = [campCordonMap200().image.width,campWaterMap76().image.width,0];
  cart.root.traverse(node => {
    if (!node.name.startsWith('Forma · ')) return;
    const mesh = node.geometry;
    if (!(mesh.boundingSphere.radius > .1 && mesh.boundingSphere.radius < 4) ||
        mesh.index.array.some(i => i>=mesh.attributes.position.count)) throw Error('Invalid wagon mesh');
    country[2]++;
  });
  const target = h._campEnvironment78;
  if (!target) {
    if (!h.scene.environment?.isDataTexture) throw Error('Missing sky data');
    return {samples,generated:false,country};
  }
  if (target.texture.mapping !== Ho || target.texture.type !== Ba || target.texture.format !== vi ||
      target.width !== 336 || target.height !== 128) throw Error('Check the new Three.js PMREM format');
  const raw = new Uint16Array(target.width*target.height*4);
  renderer.readRenderTargetPixels(target,0,0,target.width,target.height,raw);
  const bytes = new Uint8Array(raw.buffer);
  let binary = '';
  for (let i=0; i<bytes.length; i+=32768) binary += String.fromCharCode(...bytes.subarray(i,i+32768));
  return {samples,generated:true,country,sky:btoa(binary)};
}
