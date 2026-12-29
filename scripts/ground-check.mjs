// Run via npm run test:render -- --ground or --bake-ground. Both act on
// source only. The optional generator uses the game's own shader and mesh.
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {installDriver} from './driver.mjs';

export async function checkGround(browser,url,errors) {
  const page = await browser.newPage({viewport:{width:720,height:440}});
  page.setDefaultTimeout(180000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type()==='error') errors.push(m.text()); });
  const bake = process.argv.includes('--bake-ground');
  const cycles = Number(process.env.CAMP_CYCLES || 15);
  assert.ok(Number.isInteger(cycles) && cycles > 0 && cycles <= 200);
  await installDriver(page,888,bake ? bakeSoil : compareSoil,'low');
  await page.goto(url);
  await page.locator('.front45-confirm').click();
  await page.waitForFunction(()=>window.campDriver && !document.querySelector('#boot'));
  const result = await page.evaluate(cycles=>window.campDriver(cycles),cycles);
  assert.deepEqual(errors,[]);
  if (bake) {
    const bytes = Buffer.from(result,'base64');
    assert.equal(bytes.toString('ascii',8,12),'WEBP');
    assert.ok(bytes.length>20000);
    await writeFile('src/assets/world/ground-v1.webp', bytes);
    console.log('Rebuilt the glade texture, '+bytes.length+' bytes. Run npm run pack to keep it.');
    return;
  }
  console.table(result);
  assert.ok(result.cachedTriangles > 0 && result.fullTriangles > result.cachedTriangles);
  assert.ok(result.mean < 4 && result.p99 < 20,'Review ground texture or UV alignment');
  // Performance varies with the host and GPU. Report the comparison without
  // treating it as a pass/fail condition on a shared runner.
}

async function compareSoil(cycles) {
  if (!await h.soil) throw Error('Missing ground texture');
  for (let frame=0; frame<10; frame++) It(W+40);
  const ground = h.campGround238, patches = ground.patches;
  const renderer = h.renderer, gl = renderer.getContext();
  const width = gl.drawingBufferWidth, height = gl.drawingBufferHeight;
  const full = new Uint8Array(width*height*4), cached = full.slice();
  function draw(fast) {
    ground.useGroundLevel(fast ? 'low' : 'high');
    patches.update(h.trees.treeFrustum);
    const start = performance.now();
    renderer.render(h.scene,h.camera);
    gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,fast ? cached : full);
    if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) throw Error('WebGL read failed');
    return performance.now()-start;
  }
  draw(false);
  const fullTriangles = ground.geometry.drawRange.count/3;
  draw(true);
  const cachedTriangles = patches.glade.geometry.drawRange.count/3;
  if (ground.geometry.drawRange.count/3 + cachedTriangles !== fullTriangles) throw Error('Lost soil triangles');
  const ms = [[],[]];
  for (let i=0; i<cycles; i++) {
    // Alternate order to distribute transient delays over both techniques.
    for (let j=0; j<2; j++) {
      const mode = (i+j)%2;
      ms[mode].push(draw(mode));
    }
  }
  const median = list=>Math.round(list.sort((a,b)=>a-b)[Math.floor(list.length/2)]*10)/10;
  const histogram = new Uint32Array(256);
  let total = 0, p99 = 0, cumulative = 0;
  for (let i=0; i<full.length; i+=4) {
    const d = Math.max(Math.abs(full[i]-cached[i]),Math.abs(full[i+1]-cached[i+1]),Math.abs(full[i+2]-cached[i+2]));
    total += d;
    histogram[d]++;
  }
  while (p99<255 && (cumulative+=histogram[p99]) < .99*width*height) p99++;
  return {width,height,cycles,fullTriangles,cachedTriangles,mean:+(total/width/height).toFixed(3),
    p99,fullMs:median(ms[0]),cachedMs:median(ms[1])};
}

async function bakeSoil() {
  const renderer = h.renderer, ground = h.campGround238;
  const size = 1024;
  const code = {uniforms:{},vertexShader:'',fragmentShader:'#include <common>\nvoid main() {\nvec4 diffuseColor = vec4( diffuse, opacity );\n}'};
  ground.material.onBeforeCompile(code);
  const {uniforms,fragmentShader} = code;
  const ink = uniforms.uCampGroundInk.value;
  if (!Ce.has(n) || uniforms.uGateOpen182.value || uniforms.uBirchOpen.value) throw Error('Start from a new camp');
  if (ink.image.width<10) await new Promise(resolve=>setTimeout(resolve,300));
  if (ink.image.width<10) throw Error('Missing trail grain');
  // Stop before any unlock-dependent roads, trees, fire, fences or lighting.
  const end = fragmentShader.indexOf('if(uOakRoad>.5)');
  if (end < 0 || !fragmentShader.slice(0,end).includes('vec2 P = vGW.xz;')) throw Error('Update the ground shader hook');
  const material = new xn({uniforms,side:2,depthTest:false,depthWrite:false,
    vertexShader:'varying vec3 vGW; attribute vec4 campSoil238; varying vec4 vSoil238; void main(){vSoil238=campSoil238; vGW=position;gl_Position=vec4(position.xz/16.,0.,1.);}',
    fragmentShader: fragmentShader.slice(0,end)+'\n#endif\ngl_FragColor = vec4(sqrt(clamp(col,0.,1.)),1.);\n}'
  });
  const scene = new lb(), plane = new Ft(ground.fullSurface.geometry,material);
  plane.frustumCulled = false;
  scene.add(plane);
  const target = new Zn(size,size,{depthBuffer:false});
  const bytes = new Uint8Array(size*size*4);
  try {
    renderer.setRenderTarget(target);
    renderer.render(scene,new mc());
    renderer.readRenderTargetPixels(target,0,0,size,size,bytes);
  } finally {
    renderer.setRenderTarget(null);
    target.dispose();
    material.dispose();
  }
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(bytes.buffer),size,size),0,0);
  return canvas.toDataURL('image/webp',.94).split(',')[1];
}
