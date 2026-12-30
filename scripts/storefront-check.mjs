import assert from 'node:assert/strict';
import {join} from 'node:path';
import {mkdir} from 'node:fs/promises';
import {installDriver} from './driver.mjs';

export async function checkStorefront(browser,url,errors) {
  const engine=browser.browserType().name(), dir=process.env.CAMP_SHOTS;
  if(dir) await mkdir(dir,{recursive:true});
  for(const [hero,fallback] of [['forester',false],['goblin',true]]){
    const page=await browser.newPage({hasTouch:true,isMobile:engine!=='firefox',
      locale:'ru-RU',viewport:{width:414,height:812},deviceScaleFactor:1,
      reducedMotion:fallback ? 'reduce':'no-preference'});
    page.setDefaultTimeout(98000);
    page.on('pageerror',e=>{errors.push(e.message);console.error(e);});
    page.on('console',msg=>{if(msg.type()==='error') errors.push(msg.text());});
    let requests=0;
    await page.route('**/weatherboards-v1.webp*',route=>{
      requests++;
      return fallback ? route.fulfill({status:200,contentType:'image/webp',body:'bad tile'}) : route.continue();
    });
    await installDriver(page,888,storeTrial,process.env.CAMP_QUALITY||'low');
    const run=(mode,draw=false)=>page.evaluate(([id,draw])=>window.campDriver(id,draw),[mode,draw]);
    const ready=()=>page.waitForFunction(()=>window.campDriver && !document.querySelector('#boot'));
    const shot=suffix=>dir && page.screenshot({path:join(dir,hero+'-'+suffix+'.png'),scale:'css'});
    try{
      await page.goto(url);
      await page.locator('.hcard[data-hero='+hero+']').tap();
      await page.locator('.front45-confirm').tap();
      await ready();
      const base=await run('start',true);
      assert.equal(base.cue,'move');
      assert.equal(base.amount,0);
      assert.equal(requests,0,'The character picker must not load an optional warehouse texture');
      assert.equal(base.travel,0);
      assert.ok(base.calls<85 && base.geometry<150);
      for (const [cue,next] of [['move','timber'],['timber','stock'],['stock','till'],['till','stamp']]) {
        await page.locator('.camp-lesson[data-lesson='+cue+'] .cl-map').tap();
        const state=await run(next,!!dir || next==='stamp');
        assert.equal(state.cue,next,JSON.stringify(state));
        if(next==='till') {
          assert.ok(state.high>1.2,'closed door at unload '+JSON.stringify(state));
          if(!fallback)assert.ok(state.motion>5,'no moving frames');
          await shot('handoff');
        }
        if(next==='stamp'){
          assert.equal(state.amount,state.paid);
          assert.ok(state.paid>0 && state.units===4);
          assert.ok(state.drawer<-.085);
          assert.equal(state.travel,0,'door still open after walking to cashier');
          await shot('sold');
          console.log(engine,hero,'sale',state);
        }
      }
      const cash=await run('save');
      assert.equal(cash.loaded,!fallback);
      assert.equal(requests,1);
      assert.equal(cash.drawer,0);
      await page.reload();
      await ready();
      const restored=await run('restored');
      assert.equal(restored.amount,cash.paid);
      assert.equal(restored.units,4);
      assert.equal(restored.cue,'stamp');
      for (const phase of ['clerks','stall-night','open','shut','loft','oak','dusk']) {
        const v=await run(phase,true);
        assert.equal(v.amount,cash.paid);
        assert.equal(v.shadow,v.travel);
        assert.equal(v.front,v.travel);
        if(phase==='open') assert.equal(v.travel,1.22);
        if(phase==='shut') assert.equal(v.travel,0);
        if(phase==='loft') assert.ok(v.extra>0 && v.stock===v.base);
        if(phase==='oak' || phase==='dusk') assert.ok(v.extra>0 && v.stock===v.base+v.extra);
        if(phase==='dusk' || phase==='stall-night') assert.ok(v.light>.96,JSON.stringify(v));
        await shot(phase);
      }
      assert.equal(requests,2);
      assert.deepEqual(errors,[]);
      console.log(engine,hero,'timber, door, coin drawer, receipt reload, loft, oak, lanterns and '+(fallback?'missing':'shared')+' board map passed');
    } finally {await page.close();}
  }
}

// Use guide controls for the full first sale. Isolate construction at the end
// so we can compare the same sight line at noon and dusk, on all three tiers.
async function storeTrial(mode,draw) {
  const renderer=h.renderer, actual=renderer.render, site=h.camp.site, till=h.camp.cashDesk51;
  const state=window.storeReport??={high:0, motion:0};
  const cue=()=>estateAtlas.lessons.current;
  const tick=()=>{
    It(W+40);
    const travel=site.door.travel.value;
    state.high=Math.max(state.high,travel);
    if(travel>0 && travel<1.22)state.motion++;
  };
  const advance=count=>{for(let j=0;j<count;j++)tick();};
  renderer.render=()=>{};
  try{
    if(mode==='start'||mode==='restored')advance(35);
    else if(mode==='save'){
      advance(37);
      M();
      await site.grain.loaded;
    } else if(['timber','stock','till','stamp'].includes(mode)){
      for(let i=0;i<520;i++){
        tick();
        if(cue()===mode && (mode==='timber' ? n.bagCount('log')>=2 && !n.axe.active :
            mode==='stock' ? n.bagCount('log')===4 : mode==='till' ? site.door.open===1 :
            till.clock>.29 && till.clock<.55))break;
      }
    } else {
      document.getElementById('ui').style.visibility='hidden';
      const stall=mode==='clerks' || mode==='stall-night';
      if(mode==='loft')n.builds.get('warehouse2').state='done';
      if(mode==='oak')n.builds.get('warehouse3').state='done';
      n.lightClock190=mode==='dusk'||mode==='stall-night'?215:65;
      // Let the ordinary simulation apply the lighting clock and building
      // upgrade before the tour freezes the town.
      h.tour.active=false;
      advance(4);
      h.tour.active=true;
      h.tour.index=stall?3:mode==='shut'?0:2;
      h.tour.step=()=>{
        h.tour.pose=stall
          ?{x:4.61,y:1.23,z:2.9,distance:3.24,yaw:2.71,pitch:21}
          :{x:-2.61,y:1.47,z:-4.4,distance:8.4,yaw:1.24,pitch:19};
      };
      advance(41);
      await site.grain.loaded;
    }
    if(draw) {
      renderer.render=actual;
      h.nextDrawAt=0;tick();
      const gl=renderer.getContext();
      const error=gl.getError();
      if(error!==gl.NO_ERROR) throw Error('WebGL '+error+' at '+mode);
    }
    const warehouse=p.buildings.real.get('warehouse2') || h.camp.store;
    let front,shadow;
    warehouse.traverse(m=>{
      if(!m.isMesh || !m.customDepthMaterial) return;
      const uniform=mat=>{
        const shader={uniforms:{},vertexShader:'',fragmentShader:''};
        mat.onBeforeCompile(shader);
        return shader.uniforms.leafTravel.value;
      };
      front=uniform(m.material);
      shadow=uniform(m.customDepthMaterial);
      const attr=m.geometry.attributes;
      if(attr.lampLevel.count!==attr.position.count||attr.depotFinish223.count!==attr.position.count)
        throw Error('Incomplete warehouse surface');
    });
    return {cue:cue(),cargo:n.bag.length,hero:[o.x,o.z],high:state.high,motion:state.motion,travel:site.door.travel.value,
      front,shadow,light:site.light.value.z,loaded:!!site.grain.ready.value,
      drawer:till.slide.position.z-till.shut,amount:till.amount,paid:n.tillReceipt51?.coins,
      units:n.stats.sold,extra:site.stock ? site.stock.full-site.stock.count : 0,
      stock:site.stock?.geo.drawRange.count,base:site.stock?.count,
      calls:renderer.info.render.calls,geometry:renderer.info.memory.geometries};
  } finally {renderer.render=actual;}
}
