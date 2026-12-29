// Start from the save earned on opening chapter 10. Only these test copies
// supply a specific amount of material to isolate a payment or a reload.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {installDriver} from './driver.mjs';

export async function checkDispatch(browser,url,errors,save) {
  if (!save) {
    assert.ok(process.env.CAMP_SAVES,'Set CAMP_SAVES to a test:campaign output directory');
    save=JSON.parse(await readFile(join(process.env.CAMP_SAVES,'chapter-9.json'),'utf8'));
  }
  assert.equal(save.estate.journal.stamped,9);
  const en=(process.env.CAMP_LOCALE || 'ru').startsWith('en');
  const page=await browser.newPage({locale:en?'en-US':'ru-RU',viewport:{width:390,height:844},hasTouch:true,
    isMobile:browser.browserType().name()!=='firefox',deviceScaleFactor:.75,reducedMotion:'reduce'});
  page.setDefaultTimeout(95000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',res=>{if(res.status()>=400) errors.push(res.status()+' '+res.url());});
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const dir=process.env.CAMP_SHOTS;
  const shot=id=>dir && page.screenshot({path:join(dir,id+'.png'),scale:'css'});
  const press=sel=>page.locator(sel).tap({timeout:18000});
  const step=mode=>page.evaluate(mode=>window.campDriver(mode),mode);
  const loaded=structuredClone(save);
  loaded.settings.lang=en?'en':'ru';
  const notes=loaded.estate.reveals195;
  notes.seen.push(...notes.pending.splice(0));
  loaded.camp.coins=140;
  loaded.estate.follow='';
  Object.assign(loaded.estate.journal,{guide:true,supply:'trail'});
  Object.assign(loaded.forest,{stage:2,fieldSet:true,buildAt:0,trail:{stage:1,total:3,guide:true,paid:{
    leather:10,beams:24,brackets:0,coins:4800
  }}});
  Object.assign(loaded.hero_pos,{x:-140.1,z:-29.7});
  Object.assign(loaded.river,{cartLeg:14,cartTime:0,cartBack:0,cartFrom:'',cargo:{boards:0,oak:0,ingots:0}});
  Object.assign(loaded.river.reserve,{ingots:0,brackets:0,beams:0});
  loaded.settlement.trailOrder=true;
  loaded.settlement.assignment='hunting';
  await page.addInitScript(saved=>{
    if (!sessionStorage.getItem('dispatch')) {
      localStorage.setItem('lesnoy-lager-save',JSON.stringify(saved));
      sessionStorage.setItem('dispatch','1');
    }
    const time=JSON.parse(localStorage.getItem('lesnoy-lager-save')).updated;
    Date.now=()=>time;
  },loaded);
  await installDriver(page,888,dispatchDriver,'low');
  try {
    const start=async()=>{
      await page.goto(url);
      await page.waitForFunction(()=>window.campDriver && !document.querySelector('#boot'));
      await step('start');
      await page.evaluate(()=>document.fonts.ready);
    };
    await start();
    console.log(await step('accounting'));
    const control=page.locator('.camp-journal-sheet [data-cj=walk]');
    await press('.camp-lesson[data-lesson=guide] .cl-map');
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    await control.waitFor();
    assert.match(await control.innerText(),/140/);
    const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('lesnoy-lager-save')));
    assert.equal((await read()).camp.coins,140);
    for (const [width,height] of [[390,844],[320,568],[568,320],[844,390],[1280,720]]) {
      if(width!==390) {
        await press('.camp-journal-sheet [data-k=close]');
        await page.setViewportSize({width,height});
        await step('resize');
        await press('.camp-lesson[data-lesson=guide] .cl-map');
      }
      await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
      const onScreen=await control.evaluate(el=>{
        const r=el.getBoundingClientRect();
        const note=el.parentNode.querySelector('p');
        const b=note.getBoundingClientRect();
        const readable=[b.y+3,b.bottom-3].every(y=>note.contains(document.elementFromPoint(b.x+b.width/2,y)));
        return readable && r.top>0 && r.bottom<=innerHeight+1 && [r.y+5,r.bottom-5].every(y=>el.contains(document.elementFromPoint(r.x+r.width/2,y)));
      });
      if(dir) await shot('wire-'+width);
      assert.ok(onScreen,'Wire confirmation clipped at '+width);
    }
    // Simulate an ingot arriving between the displayed quote and the click.
    await step('forge');
    await control.tap();
    assert.equal((await step('status')).coins,140);
    assert.match(await control.innerText(),/105/);
    await step('reset');
    await control.tap();
    assert.equal((await step('status')).coins,140);
    assert.match(await control.innerText(),/140/);
    await control.tap();
    const ordered=await read();
    assert.equal(ordered.camp.coins,0);
    assert.equal(ordered.river.cargo.ingots,4);
    assert.equal(ordered.river.railIronBought,save.river.railIronBought+4);
    await page.setViewportSize({width:390,height:844});
    await start();
    const loadedAgain=await step('status');
    assert.equal(loadedAgain.coins,0);
    assert.equal(loadedAgain.inbound,4);
    assert.equal(loadedAgain.ordered,ordered.river.railIronBought);
    if(dir) await step('draw');
    await shot('order');
    const end=await step('delivery');
    assert.equal(end.ordered,ordered.river.railIronBought);
    assert.ok(end.finish>0);
    assert.equal(end.fitted,8);
    assert.equal(end.coins,0);
    assert.equal(end.inbound,0);
    console.log('Stale quotes, four ingots, save in transit, forge and hall payment passed');
    assert.deepEqual(errors,[]);
  } catch(e) {
    await shot('failure');
    throw e;
  } finally {await page.close();}
}

function dispatchDriver(mode) {
  const renderer=h.renderer;
  const tick=()=>It(W+41);
  if(mode==='start') {
    window.renderDispatch=renderer.render;
    renderer.render=()=>{};
    if(b.sheetOpen) b.closeSheet();
    for(let i=0;i<8;i++)tick();
    return;
  }
  if(mode==='resize') {
    h.resize();
    for(let i=0;i<5;i++)tick();
    return;
  }
  if(mode==='draw') {
    renderer.render=window.renderDispatch;
    h.nextDrawAt=0;
    tick();
    renderer.render=()=>{};
    return;
  }
  const mainYard=RiverLogic.siteState(n),hall=TrailLogic.get(n);
  if (mode==='forge' || mode==='reset') {
    mainYard.reserve.ingots=mode==='forge'?1:0;
    return;
  }
  if (mode==='delivery') {
    for(let i=0;i<1200 && !hall.finish;i++)tick();
  }
  if(mode!=='accounting') return {
    coins:n.coins,ordered:mainYard.railIronBought,inbound:mainYard.cargo.ingots,
    fitted:hall.paid.brackets,finish:hall.finish
  };
  const require=(ok,what)=>{if(!ok) throw Error(what);};
  const save=g=>{
    const s=Bc();
    xS(g,s);
    return JSON.parse(JSON.stringify(s));
  };
  const reload=g=>campRestoreRuntime(save(g),888);
  const ring=(g,spot)=>Object.assign(g.world.hero,{x:spot.x,z:spot.z});
  const sample=save(n);
  const make=()=>campRestoreRuntime(structuredClone(sample),888);
  const route=make();
  let works=FactoryLogic.visual(route);
  route.coins=5000;
  route.walkingToPoint=true;
  const at=FactoryLogic.spots;
  works.ready=['buffet'];
  const paid=JSON.stringify(works.paid);
  for (const spot of [at.site,at.shipping,at.supplies]) {
    ring(route,spot);
    for(let i=0;i<24;i++)FactoryLogic.tick(route,.05);
  }
  require(paid===JSON.stringify(works.paid) && route.coins===5000 && works.ready.length===1,'Paid or sold at the factory while passing through');
  route.walkingToPoint=false;
  ring(route,at.shipping);
  for(let i=0;i<24;i++) FactoryLogic.tick(route,.05);
  require(route.coins===5780 && !works.ready.length,'Customer failed to pay after arrival');
  const check=make();
  const offer=campIronOffer(check);
  const wire={riverAction:'iron',quotedPost:'trail/1',quotedCount:4,quotedPrice:140};
  require(offer.can && offer.wire==='trail/1','Expected a trail order '+JSON.stringify(offer));
  require(!campBuyIron(check),'No order without a quote');
  require(!campBuyIron(check,{...wire,quotedPost:'forest/1'}),'Stale destination accepted');
  check.bag.push('ingot');
  require(!campBuyIron(check,wire),'A spare ingot was ignored');
  check.bag.pop();
  require(campBuyIron(check,wire) && !campBuyIron(check,wire),'Charged for one shipment twice');
  const stage={cart:new rt()};
  estateSupplyLoad(stage,RiverLogic.siteState(check).cargo);
  const metal=stage.cargoPieces[2];
  require(metal.count===4 && metal.instanceMatrix.count>=4,'Cart overflow');
  const points=new Set(),m=new vt();
  for(let i=0;i<4;i++){metal.getMatrixAt(i,m);points.add(m.elements[12]);}
  require(points.size===4,'Overlapping cargo');
  for(const slot of stage.cargoPieces) slot.geometry.dispose();
  const leather=make(), town=SettlementLogic.siteState(leather);
  const gate=TrailLogic.get(leather);
  Object.assign(gate,{stage:0,total:0,paid:{coins:1600,leather:0,brackets:4,beams:14}});
  Object.assign(town,{trailOrder:false,rackOrder:false,rackLeft:0,trapHides:4,trapTime:0,leatherRack:0});
  require(!SettlementLogic.orderLeathers(leather),'A trail order must be opened at the outpost');
  ring(leather,SettlementLogic.spots.cordon);
  require(SettlementLogic.orderLeathers(leather) && !SettlementLogic.orderLeathers(leather),'Outpost order not idempotent');
  const tickOutpost=(g,k)=>{for(let i=0;i<k;i++){g.time+=.05;SettlementLogic.tick(g,.05);}};
  tickOutpost(leather,40);
  require(town.trapHides===3 && town.rackLeft>4.5,'Starting one batch must take one hide');
  const moving=reload(leather), tanner=SettlementLogic.siteState(moving);
  require(tanner.trailOrder && tanner.trapHides===3 && tanner.rackLeft===town.rackLeft,'Mid-batch quantities changed');
  ring(moving,estateFront.trail);
  tickOutpost(moving,560);
  require(tanner.leatherRack===4 && !tanner.rackLeft,'Rack must stop at four');
  require(SettlementLogic.takeLeather(moving,2)===0,'Worker spent construction supplies');
  const loaded=reload(moving), post=SettlementLogic.siteState(loaded), trail=TrailLogic.get(loaded);
  require(post.leatherRack===4 && post.trailOrder,'Reload emptied the rack');
  for(let i=0;i<1100 && trail.stage===0;i++){
    tickOutpost(loaded,1);
    TrailLogic.tick(loaded,.05);
  }
  require(trail.stage===1 && trail.total===0 && !post.leatherRack && !post.rackLeft,'Incorrect gate materials '+JSON.stringify([trail,post]));
  tickOutpost(loaded,1000);
  require(!post.rackLeft && !post.leatherRack,'No further tanning until three tours');
  return 'Factory payments, transit, duplicate orders, tanner stop, reload, six fittings and tour boundary passed';
}
