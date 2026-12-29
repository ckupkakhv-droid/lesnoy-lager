// Play the whole campaign by pressing visible controls. Unlike the faster
// simulation test, every frame includes the real HUD, notifications, collisions,
// camera, characters, timers and saving. Only the WebGL submission is omitted.
// Installed in an isolated test page by driver.mjs. Never included in the build.
export async function playThrough(guide, resume, fair, crew) {
  const g=n, hero=g.world.hero, tips=estateAtlas.lessons;
  const epoch=Math.max(Date.now(),t.estate?.offlineAt || 0);
  if(!guide || resume) throw Error('Start the guided playthrough from a new game');
  let millis=0, bells=0, sales=0, reveals=0, upgrades=0, trips=0, buttons=0, station;
  let earlyWork=0, stationWork=0, lagged=0, lastRail=0, sentWire=0;
  let parcels=0;
  const drain=g.drainEvents.bind(g);
  g.drainEvents=()=>{
    const events=drain();
    for(const ev of events) if(ev.type==='pay' && ev.fair) sales++;
    return events;
  };
  Date.now=()=>epoch+millis;
  h.renderer.render=()=>{};
  const chapter=()=>g.campJournal.stamped;
  const task=()=>campJournalChapters[chapter()]?.tasks.find(
    key=>campJournalValue(g,key)<(campJournalActions[key].total || 1));
  const saved=()=>JSON.parse(localStorage.getItem('lesnoy-lager-save'));
  const close='.sheet-wrap [data-k=close]';
  const recent=[];
  const describe=()=>[
    chapter()+1,task(),g.time.toFixed(1),[hero.x,hero.z].map(x=>x.toFixed(1)).join(','),
    g.coins,g.bag.join('+'),b.sheetKind,tips.current,tips.map.textContent
  ].join(' ');
  function fail(reason) {
    throw Error(reason+' at '+describe()+'\nRecent actions\n'+recent.join('\n'));
  }
  async function press(selector) {
    if(recent.length>=10) recent.shift();
    recent.push(describe()+' → '+selector);
    if(++buttons>3500) fail('Too many presses');
    try { await window.pressControl(selector); }
    catch(e) {fail(e.message);}
  }
  const cue=part=>'.camp-lesson[data-lesson="'+tips.current+'"] .cl-'+part;
  const step=(ms=150)=>{millis+=ms; It(W+ms);};
  for(let i=0;i<6;i++) step(40);
  if(chapter() || g.stats.sold) fail('Expected a new game');
  let idle=0, last='', repeats=0, hired=false;
  async function sheet() {
    if(document.querySelector('[data-construction-reveal]')) {
      reveals++;
      await press('[data-bench-reveal=upgrade]');
      if(b.sheetKind!=='workbench') fail('Reveal did not open the workshop');
    }
    if(b.sheetKind==='workbench' && !g.up.axe) {
      const funds=g.coins;
      await press('.wbv-picker [data-tool=axe]');
      await press('.wbv-buy');
      if(!g.up.axe || g.coins!==funds) fail('Missing free axe upgrade');
      upgrades++;
    } else if(b.sheetKind==='unlock195') {
      reveals++;
      await press('.unlock195-later');
      return;
    } else if(document.querySelector('.bench-reveal-go254')) {
      reveals++;
      await press('.bench-reveal-go254');
      return;
    }
    if(b.sheetOpen) await press(close);
  }
  async function action() {
    const plan=campJournal.routePlan;
    if(!plan) fail('Missing route');
    await press('[data-cj=walk]');
    if(plan.mapleAction==='manifest') {
      if(b.sheetKind!=='ferry') fail('Missing cargo manifest');
      await window.playActivity('ferry');
      if(!HarborLogic.visual(g)?.lashed) fail('Unsecured cargo');
    } else if(plan.factoryAction==='guestScope218') {
      if(b.sheetKind!=='trail-scope') fail('Missing trail scope');
      const d=TrailLogic.get(g),group=d.total+1;
      await window.playActivity('trail',TrailLogic.watchPlace(d),TrailLogic.watchSubject(d));
      if(d.watchTicket!==group || b.sheetOpen) fail('Rejected sighting');
    }
    if(b.sheetOpen) await press(close);
  }
  let target=null,arrived=0,wait=0,fromCuts=0,fromCoins=0,goal;
  for(let i=0;i<95000;i++) {
    step();
    // Allow asset loads, queued UI handlers and ready promises to finish.
    if(i%40===0) await new Promise(resolve=>setTimeout(resolve,0));
    if(document.querySelector('.estate-mill-panel[open]')) {
      await press('.estate-mill-close');
      continue;
    }
    if(b.sheetOpen) {
      if(tapWalk.path.length || g.journeyWalk) fail('Sheet interrupted a walk');
      await sheet();
      continue;
    }
    if(tapWalk.path.length || g.journeyWalk || HarborLogic.sailing(g) || g.heroLocked()) {
      if(++idle>700) fail('Route or vehicle timeout');
      continue;
    }
    if(target) {
      arrived=g.time;
      fromCuts=g.stats.heroTrees;
      fromCoins=g.coins;
      wait=target.trees ? 6 : target.build ? 5 : g.playerAtCashier() ? 12 : 2.5;
      goal=target;
      target=null;
    }
    const key=task(),start=chapter();
    if(fair && g.playerAtCashier() && !marketBell.button.hidden && marketBell.button.dataset.state==='ready') {
      await press('.camp-bell');
      if(!fairOpen(g)) fail('Market bell did not open a fair');
      bells++;
    }
    const desk=marketBell.parcels;
    if(fair && !desk.desk.hidden && desk.state==='pick') {
      const current=desk.current;
      const symbol=desk.symbol.innerHTML;
      const index=desk.buttons.findIndex(btn=>btn.innerHTML===symbol);
      if(index===-1) fail('No matching wax seal');
      await press('[data-seal="'+index+'"]');
      if(current.seal!==1 || desk.state!=='matched') fail('Package seal went to another customer');
      parcels++;
    }
    if(tips.current==='guide' && !tips.note.hidden && tips.map.hidden &&
        tips.note.querySelector('.cl-work:not([hidden])')) {
      if(start<4) earlyWork++;
      if(start>=7) stationWork++;
    }
    if(wait && g.time<arrived+wait && key) {
      if(goal.trees && (g.stats.heroTrees>fromCuts || g.bagFull())) {
        goal={}; arrived=g.time; wait=.9;
      } else if(goal.build && g.isBuilt(goal.build) || g.playerAtCashier() && g.coins>fromCoins+15) wait=0;
      else continue;
    }
    wait=0;
    // With a hired crew we can stay here through several automatic trips.
    // Count real cargo deliveries as progress, never a ticking clock alone.
    if(start>=7) {
      const rail=RailLogic.known(g);
      if(rail?.trips>lastRail) {
        lastRail=rail.trips;
        idle=0;
        if(sentWire && rail.signalLast!==sentWire) fail('Lost telegram on arrival');
      }
      if(start===8 && !sentWire && rail?.cargo && campTelegraphNear(g) &&
          document.querySelector('[data-telegraph-open]:not([hidden])')) {
        await press('[data-telegraph-open]');
        const marks=[...document.querySelectorAll('.tg-code i')].map(i=>i.classList.contains('short')?'.':'-');
        if(marks.length!==3) fail('Missing message');
        for(const m of marks) await press('[data-tg-pulse="'+m+'"]');
        sentWire=rail.trips+1;
        if(saved().rail.signalTrip!==sentWire) fail('Wire not stored');
        await press('.tg-sheet [data-k=close]');
        continue;
      }
    }
    if(++idle>720) {
      const plan=key && campJourney(g,key);
      fail('No actionable cue for 108s: '+(plan?.label || '')+' '+(plan?.reason || ''));
    }
    if(tips.note.hidden || !tips.current) continue;
    if(tips.current==='stamp') {
      if(!start && g.stats.sold<4) continue;
      const funds=g.coins+campJournalChapters[start].reward;
      await press(cue('map'));
      const data=saved();
      if(chapter()!==start+1 || data.estate.journal.stamped!==start+1) fail('Missing stamp');
      if(g.coins!==funds || data.camp.coins!==funds) fail('Incorrect reward');
      if(start===8) station=data;
      await window.storeCheckpoint?.(start+1,data);
      console.log('Chapter '+(start+1)+' in '+Math.round(g.time)+'s, '+buttons+' controls, '+trips+
        ' guided trips, '+reveals+' reveals, '+g.coins+' coins');
      idle=0;
      if(start+1===campJournalChapters.length) {
        if(b.sheetKind!=='chronicle' || data.estate.journal.guide) fail('No final chronicle');
        if(!sentWire) fail('No train signal sent');
        if(!earlyWork || !stationWork) fail('Missing timed guidance');
        if(upgrades!==1 || !reveals || trips<10) fail('Missing gift, reveal or guidance');
        console.log('Chapter progress frames: '+earlyWork+' at camp, '+stationWork+' at later stops. Safely redirected to current page: '+lagged);
        if(!parcels) fail('Never saw a fair parcel');
        console.log('Chapter fair parcels stamped: '+parcels);
        return {result:data,station,bells,sales};
      }
      continue;
    }
    if(tips.current==='letter') {
      if(!g.campJournal.guide) {
        await press(cue('map'));
        await press('[data-cj=guide]');
        if(!saved().estate.journal.guide) fail('Route not saved');
      } else await press(cue('dismiss'));
      idle=0;
      continue;
    }
    if(!start) {
      if(!['move','timber','stock','till'].includes(tips.current)) continue;
      if(tips.current==='till' && g.playerAtCashier()) continue;
      if(g.axe.active || tips.map.hidden) continue;
      target={trees:['move','timber'].includes(tips.current)};
      await press(cue('map'));
      idle=0;
      continue;
    }
    if(tips.current!=='guide' || !key) continue;
    if(crew && !hired && start===8 && g.coins>=160 && !tips.solo.hidden) {
      const funds=g.coins;
      await press(cue('solo'));
      await press('[data-cj=hireCedar]');
      const rail=RailLogic.visual(g);
      if(!rail.crewContract || !rail.crew || g.coins!==funds-160) fail('Incorrect crew purchase');
      await press(close);
      hired=true;
      continue;
    }
    if(tips.map.hidden) continue;
    const plan=campJourney(g,key,campJournal.routeChoice);
    if(!plan || plan.atWork || plan.atTill) continue;
    const op=plan.factoryAction || plan.mapleAction || plan.riverAction || plan.villageTrack;
    if(!op && !plan.spot) continue;
    const now=JSON.stringify([key,plan.label,plan.reason,plan.resources,g.coins,g.bag,op]);
    repeats=now===last ? repeats+1 : 0;
    last=now;
    if(repeats>28) fail('No progress with '+now);
    // A worker can finish while the button is still visible. The click must
    // open the current journal, without moving or approving the new action.
    if(!sameGuideStep(tips.shownGuide,tips.guideStep())) {
      if(tips.lastCargo!==g.bag.length) fail('Stale cargo instruction');
      const funds=g.coins;
      await press(cue('map'));
      if(b.sheetKind!=='camp-journal' || tapWalk.path.length || g.journeyWalk || funds!==g.coins)
        fail('The previous instruction did not open the updated page safely');
      await press(close);
      lagged++;
      continue;
    }
    if(Boolean(op)===Boolean(tips.shownGuide?.plan)) continue;
    await press(cue('map'));
    if(op) {
      if(b.sheetKind!=='camp-journal') fail('Missing journal action '+op);
      await action();
      for(let j=0;j<5 && !b.sheetOpen;j++) step();
    } else {
      if(!tapWalk.path.length) fail('Route failed to '+plan.label);
      trips++;
      target=plan;
    }
    idle=0;
  }
  fail('Exceeded 95,000 interface frames');
}
