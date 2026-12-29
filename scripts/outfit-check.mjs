// Compare the same live rig with and without the occlusion pass, both in
// front of the camera and behind a solid prop. The test only changes its
// local scene. Frame statistics exclude HUD and unrelated scenery.
import assert from 'node:assert/strict';
import {installDriver} from './driver.mjs';

export async function checkOutfits(browser,url,errors) {
  const page=await browser.newPage({viewport:{width:640,height:464}});
  page.setDefaultTimeout(155000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{ if(m.type()==='error') errors.push(m.text()); });
  try {
    await installDriver(page,888,compareOutfits,'low');
    await page.goto(url);
    await page.locator('.front45-confirm').click();
    await page.waitForFunction(()=>window.campDriver && !document.querySelector('#boot'));
    const heroes=await page.evaluate(()=>window.campDriver());
    console.table(heroes);
    for(const row of heroes) {
      assert.ok(row.lit>450,'Firelight did not reach '+row.kind+' '+row.pose);
      assert.equal(row.unlit,0,'Lamp remained active in daylight');
      assert.equal(row.visibleDiff,0,'The hero sees their own silhouette at '+row.pose);
      assert.ok(row.blockedDiff>900 && row.blockedDiff<10000,'Missing or excessive guide at '+row.pose);
      assert.ok(row.guideFaces<400);
      assert.ok(row.triangles<4700,'Costume geometry exceeded the budget');
      assert.equal(row.calls,3);
      assert.equal(row.highCalls,4);
      assert.ok(row.highTriangles<9000);
    }
    assert.equal(heroes.length,8);
    assert.deepEqual(errors,[]);
  } finally { await page.close(); }
}

async function compareOutfits() {
  const r=h.renderer,scene=new lb(),actor=h.hero;
  const camera=new mc(-.88,.88,1.56,-.2,.1,12);
  const target=new Zn(192,192);
  const pixels=new Uint8Array(192*192*4);
  const wall=new Ft(new Mi(5,5,.075),new we({color:'#344331'}));
  wall.position.set(0,.61,2);
  scene.add(wall,new vb(0xffefd6,0xc0daa2,2));
  scene.background=new lt('#7c9385');
  const results=[];
  const old=actor.root.parent;
  scene.add(actor.root);
  actor.root.position.set(0,0,0);
  camera.position.set(0,0,4);
  const paths=[['Idle',0],['Walk',.78],['Run',-1.6],['SwordSlash',2.74]];
  const draw=()=>{
    r.render(scene,camera);
    r.readRenderTargetPixels(target,0,0,192,192,pixels);
    return pixels.slice();
  };
  const diff=(a,b)=>{
    let count=0;
    for(let i=0;i<a.length;i+=4) if (a[i]!==b[i] || a[i+1]!==b[i+1] || a[i+2]!==b[i+2]) count++;
    return count;
  };
  function validate(mesh) {
    const {index,attributes:a}=mesh.geometry;
    const size=a.position.count;
    if (index && index.array.some(i=>i<0 || i>=size)) throw Error('Invalid outfit index');
    for(const attr of Object.values(a)) if (attr.count!==size || !attr.array.every(Number.isFinite)) throw Error('Invalid hero attribute');
    if(a.skinIndex.array.some(i=>i>=mesh.skeleton.bones.length)) throw Error('Invalid hero joint');
    for(let i=0;i<size;i++) {
      let sum=0;
      for(let j=0;j<4;j++) sum+=a.skinWeight.getComponent(i,j);
      if(Math.abs(sum-1)>.004) throw Error('Bad skin weights '+sum);
    }
  }
  try {
    r.setRenderTarget(target);
    const cached=new Map();
    for(const kind of ['forester','goblin','forester','goblin']) {
      const previous=actor.char;
      if (actor.kind!==kind) await actor.load(kind);
      const rig=actor.char;
      if(previous!==rig && (previous.root.parent || Hl.has(previous))) throw Error('Previous model is still active');
      const guide=rig.model.getObjectByName('silhouette'),skin=rig.skinMesh;
      if(!guide || guide.skeleton!==skin.skeleton || skin.name!=='ranger-'+kind) throw Error('Missing costume');
      if(cached.has(kind)) {
        const [geometry,pass]=cached.get(kind);
        if(geometry!==skin.geometry || pass!==guide.geometry) throw Error('Changing heroes rebuilt the geometry');
        continue;
      }
      cached.set(kind,[skin.geometry,guide.geometry]);
      validate(skin);
      validate(guide);
      const guideFaces=guide.geometry.attributes.position.count/3;
      for(const [pose,yaw] of paths) {
        rig.body.rotation.y=yaw;
        rig.play(pose,.01);
        rig.mixer.update(.276);
        wall.visible=false;
        actor.setOutline(false);
        guide.visible=false;
        h.woodlandFX.lightHero(0,-1.3,0);
        const front=draw();
        // Actor is at the origin of this isolated scene. Move the
        // sampled world-space hearth to the corresponding local space.
        h.woodlandFX.lightHero(0,-1.3,1);
        skin.material.userData.lantern.value[2]=1.3;
        const lit=diff(front,draw());
        h.woodlandFX.lightHero(0,-1.3,0);
        const unlit=diff(front,draw());
        guide.visible=true;
        const visibleDiff=diff(front,draw());
        const {triangles,calls}=r.info.render;
        actor.setOutline(true);
        draw();
        const {triangles:highTriangles,calls:highCalls}=r.info.render;
        wall.visible=true;
        const hidden=draw();
        guide.visible=false;
        const blockedDiff=diff(hidden,draw());
        results.push({kind,pose,guideFaces,calls,triangles,highCalls,highTriangles,lit,unlit,visibleDiff,blockedDiff});
      }
    }
    return results;
  } finally {
    r.setRenderTarget(null);
    target.dispose();
    old.add(actor.root);
  }
}
