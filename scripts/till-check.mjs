// The tutorial routes four logs to the same buyer. Exercise smaller manual
// loads too, including a save in the middle of the first pickup and payment.
import assert from 'node:assert/strict';
import {installDriver} from './driver.mjs';

export async function checkTill(browser,url,errors) {
  const page=await browser.newPage({locale:'ru-RU',viewport:{width:390,height:844},hasTouch:true});
  page.setDefaultTimeout(155000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{ if(m.type()==='error') errors.push(m.text()); });
  try {
    await installDriver(page,888,firstBuyer,'low');
    await page.goto(url);
    await page.locator('.front45-confirm').tap();
    await page.waitForFunction(()=>window.campDriver && !document.querySelector('#boot'));
    const cases=await page.evaluate(()=>window.campDriver());
    console.table(cases);
    for(const c of cases) {
      assert.equal(c.paid,1);
      assert.equal(c.sold,c.logs);
      assert.equal(c.left,0);
      assert.equal(c.ordered,c.logs);
      assert.equal(c.earned,c.purse);
      assert.ok(c.purse>0 && c.stall<=.55 && c.sale<11);
      assert.ok(c.restored>=2);
    }
    assert.deepEqual(errors,[]);
  } finally {await page.close();}
}

function firstBuyer(){
  const cases=[];
  const backedUp=g=>{
    const save=Bc();
    xS(g,save);
    return campRestoreRuntime(JSON.parse(JSON.stringify(save)),888);
  };
  for(const dt of [1/60,.05,.1]) for(const logs of [1,2,3,4]) {
    const save=Bc();
    save.hero='forester';
    let game=campRestoreRuntime(save,888);
    const hero=game.world.hero, pile=game.pads.get('pad_wood');
    hero.x=pile.spot.x; hero.z=pile.spot.z;
    for(let i=0;i<logs;i++) game.bag.push('log_pine');
    let placed=0, ordered=0, paid=0, stall=0, sale=0,pack=false,bill=false,restored=0;
    for(let i=0;i<Math.ceil(24/dt);i++) {
      game.time+=dt;
      game.stepPads(dt);
      if(!placed && pile.stock.length) placed=game.time;
      if(!game.bag.length) [game.world.hero.x,game.world.hero.z]=ei.playerRing;
      game.stepCustomers(dt);
      game.stepCashier(dt);
      for(const ev of game.drainEvents()){
        if(ev.type==='custSpawn' && !ordered) {
          ordered=ev.cust.n;
          stall=game.time-placed;
        }
        if(ev.type==='pay') {paid++;sale=game.time;}
      }
      const c=game.customers[0];
      if(c?.got.length && !pack) {
        const part=c.got.length;
        game=backedUp(game);restored++;pack=true;
        const buyer=game.customers[0];
        if(buyer?.n!==logs || buyer.got.length!==part) throw Error('Pickup quantity changed after save');
      }else if(!bill && game.serveT>0) {
        game=backedUp(game);restored++;bill=true;
        if(!game.queue.length || !game.serveT) throw Error('Lost checkout');
      }
    }
    cases.push({logs,fps:Math.round(1/dt),stall:+stall.toFixed(2),sale:+sale.toFixed(2),paid,
      ordered,restored,left:game.pads.get('pad_wood').stock.length+game.bag.length+game.table,
      sold:game.stats.sold,earned:game.stats.earned,purse:game.coins});
  }
  return cases;
}
