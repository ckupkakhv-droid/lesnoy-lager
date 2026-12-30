// Isolate model lifetimes from the economy. Only this test swaps site states
// directly. The campaign test earns the same workshops through normal play.
import assert from 'node:assert/strict';
import {installDriver} from './driver.mjs';

export async function checkYard(browser,url,errors) {
  const page=await browser.newPage({locale:'ru-RU',viewport:{width:640,height:384}});
  page.setDefaultTimeout(155000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{ if(m.type()==='error') errors.push(m.text()); });
  await installDriver(page,888,inspectYard,'low');
  await page.goto(url);
  await page.locator('.front45-confirm').click();
  await page.waitForFunction(()=>window.campDriver && !document.querySelector('#boot'));
  const report=await page.evaluate(()=>window.campDriver());
  await page.close();
  assert.deepEqual(errors,[]);
  console.log(report);
  assert.equal(report.sites,45);
  assert.equal(report.decks,28);
  assert.equal(report.states,135);
  assert.equal(report.rings,45);
  assert.ok(report.shared>=12);
  assert.ok(report.opening.nodes<4 && report.opening.bytes<5000);
  assert.ok(report.worst.bytes<12*1024*1024);
  console.log('Construction, machine poses, workshop arrivals and queued yarn notification passed');
}

function inspectYard() {
  const check=(ok,message)=>{if(!ok) throw Error(message);};
  function cost(yard) {
    const seen=new Set();
    let nodes=0,bytes=0;
    for(const obj of [yard.group,...yard.prototypes.values()]) {
      obj.traverse(k=>{
        nodes++;
        if (!k.geometry || seen.has(k.geometry)) return;
        const geo=k.geometry; seen.add(geo);
        for(const a of Object.values(geo.attributes)) bytes+=a.array.byteLength;
        if (geo.index) bytes+=geo.index.array.byteLength;
      });
    }
    return {nodes,bytes};
  }
  // With idle work disabled the visible sites must still work on the first
  // tick. This covers unsupported and heavily throttled browsers.
  const yard=new mq(n,h.camp.site);
  yard.queue.schedule=null;
  const hero=n.world.hero;
  const move=s=>{hero.x=s.x;hero.z=s.z;};
  const frame=id=>yard.update(0,0,id);
  frame();
  const opening=cost(yard);
  let states=0,rings=0,shared=0;
  const verify=(model,label)=>{
    check(model?.visible,label+' invisible');
    model.updateMatrixWorld(true);
    let count=0;
    model.traverseVisible(k=>{
      if(!k.isMesh) return;
      check(k.matrixWorld.elements.every(Number.isFinite),label+' transform');
      const g=k.geometry,a=g.attributes.position;
      if (!a) return;
      check(a.array.every(Number.isFinite),label+' position');
      for(const key of ['normal','color','depotFinish223']) {
        const attr=g.attributes[key];
        if (attr) check(attr.count===a.count && attr.array.every(Number.isFinite),label+' '+key);
      }
      count++;
    });
    check(count>0,label+' empty');
  };
  for(const id of yard.sites) {
    const task=n.builds.get(id);
    move(Oe[id]);
    task.state='holo';
    n.visibleHolos=()=>[task];
    frame(id);
    const plan=yard.holos.get(id);
    verify(plan.group,id+' drawing');
    states++;
    const template=yard.prototypes.get(id);
    if(template) {
      const pair=(a,b)=>{
        check(a!==b && a.children.length===b.children.length,id+' scene hierarchy');
        if(a.isMesh) {
          check(a.geometry===b.geometry && a.position!==b.position,id+' geometry');
          if (a.isInstancedMesh) check(a.instanceMatrix!==b.instanceMatrix,id+' mutable instance');
        }
        a.children.forEach((v,i)=>pair(v,b.children[i]));
      };
      pair(template,plan.ghost);
      shared++;
    }
    let ring;
    for(const fraction of [.1,.55,1,0,.2]) {
      plan.setProgress(fraction);
      ring ||= plan.prog.geometry;
      check(ring===plan.prog.geometry,id+' lost payment buffer');
      if(fraction===0) check(!ring.drawRange.count,id+' ring did not reset');
      else {
        const attr=ring.attributes.position;
        const end=attr.count-1, r=Oe[id].r-.02;
        const theta=Math.PI/2-fraction*Math.PI*2;
        check(Math.abs(attr.getX(end)-Math.cos(theta)*r)<1e-5 && Math.abs(attr.getZ(end)+Math.sin(theta)*r)<1e-5,id+' ring angle');
      }
    }
    rings++;
    n.visibleHolos=()=>[];
    task.state='building';
    task.timer=.58*n.buildDef(id).buildSec;
    frame(id);
    verify(plan.group,id+' construction');
    check(plan.assembly ? plan.assembly.parts.some(p=>p.mesh.visible) : plan.scaffold.visible,id+' scaffold');
    states++;
    task.state='done';
    frame(id);
    const real=yard.real.get(id);
    check(!plan.group.visible,id+' old plan remained visible');
    if(template) check(template===real,id+' rebuilt a machine');
    verify(real,id+' done');
    states++;
  }
  check(yard.real.get('sawmill').userData.workshop.wheel,'saw wheel missing');
  check(yard.real.get('jam').userData.preservesHeat237,'stove missing');
  check(yard.wheels.length && yard.smokes.length,'production effects missing');
  check(!yard.prototypes.size,'stale prototypes');
  for(const spot of yard.decks) {
    move(spot);
    n.pads.get(spot.id).built=true;
    frame();
    verify(yard.pads.get(spot.id),spot.id);
  }
  // A new view restoring from the last state skips all drawings and only
  // materialises buildings in range. Walk back and check identity on return.
  const restored=new mq(n,h.camp.site);
  restored.queue.schedule=null;
  move({x:-130,z:-28});
  restored.update(0,0,null);
  check(!restored.real.size && !restored.pads.size,'distant yard loaded');
  move(Oe.sawmill);
  restored.update(0,0,null);
  const mill=restored.real.get('sawmill');
  verify(mill,'restored sawmill');
  check(!restored.holos.size,'restored a drawing for a finished site');
  move({x:-130,z:-28});
  restored.update(0,0,null);
  check(!mill.visible,'mill remained visible at the guest hall');
  move(Oe.sawmill);
  restored.update(0,0,null);
  check(mill.visible && restored.real.get('sawmill')===mill,'lost the mill on return');
  // Only trigger a workshop after arrival. A route may cross two adjacent
  // interaction circles, and a production notification may arrive mid-walk.
  for(const [spot,fn,kind] of [[Cn,'stepWorkbench','openWorkbench'],[ks,'stepHut','openHut']]) {
    move(spot);
    n.drainEvents();
    check(tapWalk.destination(0,1.6,null),'no way past '+kind);
    n[fn](.6);
    check(!n.drainEvents().some(e=>e.type===kind),'interrupted walk at '+kind);
    tapWalk.cancel();
    n[fn](.36);
    n[fn](.5);
    check(n.drainEvents().filter(e=>e.type===kind).length===1,'arrival at '+kind);
  }
  move({x:0,z:1.6});
  check(tapWalk.destination(ks.x,ks.z,null),'missing return to the hut');
  n.stats.spun=1;
  p.onM2({type:'spin'});
  const yarn='native:first_yarn265';
  check(n.reveals195.pending.includes(yarn) && !b.sheetOpen,'yarn interrupted travel');
  n.reveals195=CampRevealQueue195.restore(n.reveals195);
  unlockPump195(W+100);
  check(!b.sheetOpen,'queued yarn blocked the path');
  tapWalk.cancel();
  unlockPump195(W+200);
  check(b.sheetOpen && b.sheet.querySelector('.bench-reveal-go254'),'lost yarn reveal');
  b.sheet.querySelector('[data-k=close]').click();
  unlockPump195(W+300);
  check(n.reveals195.seen.includes(yarn) && !n.reveals195.pending.includes(yarn),'lost acknowledgement');
  return {sites:yard.real.size,decks:yard.pads.size,states,rings,shared,opening,worst:cost(yard)};
}
