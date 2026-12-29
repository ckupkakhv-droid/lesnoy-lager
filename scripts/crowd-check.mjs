// Compare the native and lower detail versions using a dry lighting stage
// in the same game page. Include clothing colours, skinning, carry and head
// rotations. The original skeleton and source glTF remain independent.
import assert from 'node:assert/strict';
import {writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {installDriver} from './driver.mjs';

export async function checkCrowd(browser,url,errors) {
  const page=await browser.newPage({viewport:{width:640,height:464}});
  page.setDefaultTimeout(155000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{ if(m.type()==='error') errors.push(m.text()); });
  try {
    await installDriver(page,888,compareCrowd,'low');
    await page.goto(url);
    await page.locator('.front45-confirm').click();
    await page.waitForFunction(()=>window.campDriver && !document.querySelector('#boot'));
    const dir=process.env.CAMP_SHOTS;
    const {samples,sheet}=await page.evaluate(shots=>window.campDriver(shots),!!dir);
    console.table(samples);
    if(dir) {
      await mkdir(dir,{recursive:true});
      await writeFile(join(dir,'crowd.png'),Buffer.from(sheet,'base64'));
    }
    assert.equal(samples.length,3);
    for(const row of samples) {
      assert.ok(row.oldCalls>=6 && row.calls===1 && row.compactCalls===1);
      assert.equal(row.source,row.full);
      assert.ok(row.low<row.source*.67);
      assert.ok(row.originalDelta<.6,'Full quality changed');
      assert.ok(row.lowDelta<2.8 && row.edge<.03,'Hairstyle changed excessively');
    }
    assert.deepEqual(errors,[]);
  } finally { await page.close(); }
}

async function compareCrowd(shots) {
  const samples=[],r=h.renderer,scene=new lb(),size=144;
  const target=new Zn(size,size);
  const camera=new mc(-.82,.82,.82,-.82,.1,10);
  const sky=h.hemi.clone(), sun=h.sun.clone();
  sky.intensity=2.1;
  sky.color.set('#fffbee');
  sky.groundColor.set('#f5ddaf');
  sun.position.set(-4,6,3);
  sun.intensity=2.5;
  sun.castShadow=false;
  scene.add(sky,sun);
  scene.background=new lt('#759980');
  target.texture.colorSpace=r.outputColorSpace;
  const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d');
  sheet.width=size*6;sheet.height=size*3;
  const caster=[...Jq.map((key,i)=>({key,palette:t1(i),height:1.22})),o1.cashier.forester];
  function read(actor) {
    scene.add(actor.root);
    r.render(scene,camera);
    const pixels=new Uint8Array(size*size*4);
    r.readRenderTargetPixels(target,0,0,size,size,pixels);
    actor.root.removeFromParent();
    return pixels;
  }
  function show(pixels,x,y) {
    if(!shots) return;
    const image=ctx.createImageData(size,size);
    for(let i=0;i<size;i++) image.data.set(pixels.subarray(i*size*4,(i+1)*size*4),(size-1-i)*size*4);
    ctx.putImageData(image,x*size,y*size);
  }
  function delta(a,b) {
    let count=0,error=0,edge=0;
    for(let i=0;i<a.length;i+=4) {
      const blank=p=>p[i]===p[0] && p[i+1]===p[1] && p[i+2]===p[2];
      if(blank(a) && blank(b)) continue;
      if(blank(a)!==blank(b)) edge++;
      count++;
      for(let k=i;k<i+3;k++) error+=Math.abs(a[k]-b[k]);
    }
    if(count<1000) throw Error('Empty character');
    return [error/(count*3),edge/count];
  }
  try {
    r.setRenderTarget(target);
    for(const [i,{key,palette,height}] of caster.entries()) {
      const model=await Xe(key);
      const old=new _n(model,palette,height), rig=new _n(model,palette,height);
      const sample={name:key,originalDelta:0,lowDelta:0,edge:0};
      if(!dressShopper(rig,model,palette,'high',campShopKit)) throw Error('Unexpected crowd fallback');
      for(const [j,[yaw,pitch,clip]] of [[.28,.17,'Idle'],[-.68,.78,'Walk'],[1.9,.97,'Walk_Carry']].entries()) {
        for(const actor of [old,rig]) {
          actor.body.rotation.y=yaw;
          actor.play(clip,.01);
          actor.mixer.update(.264);
        }
        camera.position.set(0,.63+Math.sin(pitch)*4,Math.cos(pitch)*4);
        camera.lookAt(0,.63,0);camera.updateMatrixWorld();
        const reference=read(old);
        sample.oldCalls=r.info.render.calls;sample.source=r.info.render.triangles;
        updateShopLevel(rig,'high');
        const full=read(rig);
        sample.calls=r.info.render.calls;sample.full=r.info.render.triangles;
        updateShopLevel(rig,'low');
        const compact=read(rig);
        sample.compactCalls=r.info.render.calls;sample.low=r.info.render.triangles;
        show(reference,2*j,i);
        show(compact,2*j+1,i);
        const [fullDelta]=delta(reference,full),[lowDelta,edge]=delta(reference,compact);
        sample.originalDelta=Math.max(sample.originalDelta,+fullDelta.toFixed(5));
        sample.lowDelta=Math.max(sample.lowDelta,+lowDelta.toFixed(5));
        sample.edge=Math.max(sample.edge,+edge.toFixed(5));
      }
      old.dispose(); rig.dispose();
      samples.push(sample);
    }
    return {samples,sheet:shots?sheet.toDataURL('image/png').split(',')[1]:null};
  } finally {r.setRenderTarget(null);target.dispose();}
}
