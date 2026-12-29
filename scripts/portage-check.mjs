import assert from 'node:assert/strict';
import {join} from 'node:path';
import {installDriver} from './driver.mjs';

export async function checkPortage(browser,url,errors) {
  for (const hero of ['forester','goblin']) {
    const page=await browser.newPage({locale:'ru-RU',viewport:{width:390,height:844},hasTouch:true});
    page.setDefaultTimeout(155000);
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{ if(m.type()==='error') errors.push(m.text()); });
    await installDriver(page,888,walkWithCargo,hero==='forester'?'low':'medium');
    await page.goto(url);
    await page.locator('.hcard[data-hero='+hero+']').tap();
    await page.locator('.front45-confirm').tap();
    await page.waitForFunction(()=>window.campDriver && !document.querySelector('#boot'));
    for (const step of ['cut','carry','unload','done']) {
      const probe=await page.evaluate(([step,draw])=>window.campDriver(step,draw),[step,!!process.env.CAMP_SHOTS]);
      console.log(hero,step,probe);
      if (process.env.CAMP_SHOTS) {
        await page.screenshot({path:join(process.env.CAMP_SHOTS,hero+'-'+step+'.png')});
      }
      if (step==='done') {
        assert.ok(probe.frames>0 && probe.running>0 && probe.chopping>0 && probe.unloading>0);
        assert.equal(probe.bag,0);
        assert.ok(probe.checked>=2);
      }
    }
    await page.close();
  }
  assert.deepEqual(errors,[]);
  console.log('Both heroes carried and deposited four logs, frame and instances aligned');
}

// Follow the opening guide. Check real instance positions on *every* tick,
// including the frames in which the hero swings an axe and hands over logs.
function walkWithCargo(step,draw) {
  const view=p.stack, frame=view.frame.mesh;
  const stats=window.portageReport ||= {frames:0,running:0,chopping:0,unloading:0};
  const r=h.renderer, render=r.render;
  r.render=()=>{};
  const transform=new vt(), centre=new T(), joint=new T();
  const cue=()=>estateAtlas.lessons.current;
  function tick() {
    It(W+40);
    stats.bag=n.bag.length;
    if (cue()==='stock' && n.onPad(n.pads.get('pad_wood')) && stats.bag>0 && p.unload233.pulse>0) {
      const shown=estateAtlas.lessons.body.textContent;
      if (!shown.includes(stats.bag+'/'+n.cap)) throw Error('Stale unloading count '+shown+' for '+stats.bag);
      stats.checked=(stats.checked || 0)+1;
    }
    const visible=view.plan.count;
    if (!!visible!==frame.visible || view.staged) throw Error('Bad carry visibility at '+cue());
    if (!visible) return;
    stats.frames++;
    if (n.world.hero.speed>1) stats.running++;
    if (n.axe.active) stats.chopping++;
    if (p.unload233.pulse>0) stats.unloading++;
    const spine=view.spine;
    spine.getWorldPosition(joint);
    const gap=joint.distanceTo(frame.position);
    if (!(gap<.065 && frame.quaternion.length()>.999 && frame.quaternion.length()<1.001)) {
      throw Error('Frame left the shoulders at '+cue()+', gap '+gap);
    }
    if (!frame.geometry.attributes.position.array.every(Number.isFinite)) throw Error('Invalid frame vertices');
    for(let i=0;i<visible;i++) {
      const kind=view.plan.cache[i], mesh=p.items.meshes[kind], index=view.marks[i];
      if (!(index>=0 && index<mesh.count && mesh.visible && kind===n.bag[i])) throw Error('Missing cargo '+i+' at '+cue());
      mesh.getMatrixAt(index,transform);
      const gap=centre.setFromMatrixPosition(transform).distanceTo(view.slotPos(i));
      if (!(gap<.001 && transform.determinant()>.001)) throw Error('Detached parcel '+i+' at '+cue());
    }
  }
  function reach(when,label) {
    for(let i=0;i<480;i++) {
      tick();
      if (when()) return;
    }
    throw Error('Never reached '+label+' from '+cue()+', bag '+stats.bag);
  }
  function next(label) {
    if (cue()!==label) throw Error('Expected '+label+', found '+cue());
    document.querySelector('.cl-map').click();
  }
  try {
    if (step==='cut') {
      reach(()=>cue()==='move','start');
      next('move');
      reach(()=>cue()==='timber' && n.bagCount('log')>=2,'second tree');
      next('timber');
      reach(()=>view.plan.count>=2 && n.axe.active,'chop with load');
    } else if (step==='carry') {
      reach(()=>cue()==='stock' && view.plan.count===4,'first delivery');
      next('stock');
      reach(()=>n.world.hero.speed>2 && view.plan.count===4,'running with logs');
    } else if (step==='unload') {
      reach(()=>p.unload233.pulse>0 && view.plan.count>0 && view.plan.count<4,'hand-over');
    } else {
      reach(()=>cue()==='till' && n.bag.length===0 && !frame.visible,'empty frame');
    }
    if (draw) {
      r.render=render;
      h.drawCamp();
    }
    return stats;
  } finally {
    r.render=render;
  }
}
