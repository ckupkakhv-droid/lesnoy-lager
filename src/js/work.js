// The journal reserves supplies for the project selected in its current
// chapter. A pin on the map always has priority and can still be removed
// independently. Never inherit a reservation from another chapter.
const projects = {5:['cordon'],6:['bank'],8:['rail','works'],9:['forest','trail']};

export function chapterSupply(journal) {
  const index = journal?.stamped;
  return Number.isInteger(index) && projects[index]?.includes(journal.supply) ? journal.supply : '';
}

export function supplyTarget(game) {
  return game.estateFollow || chapterSupply(game.campJournal);
}

export function reserveProject(game,project) {
  const journal = game.campJournal;
  if (journal.guide && Number.isInteger(journal.stamped) && projects[journal.stamped]?.includes(project)) {
    journal.supply = project;
    game.estateFollow = '';
    game.estateWaypoint = null;
  } else {
    delete journal.supply;
    game.estateFollow = project;
  }
  game.estateRiverSupply = null;
}

const workSites = new Set(['build','shop','output','cordon','shipyard','rail','railHead',
  'wharf','works','home','forest','trail','worksSupplies','depot','road','hall']);
const trees = {
  cedar: ['Рубим кедр','Felling cedar'],
  grove: ['Рубим лиственницу','Felling larch'],
  mapleTree: ['Рубим клён','Felling maple'],
  walnut: ['Рубим орех','Felling walnut']
};

// Leave the route planner untouched. Only offer to walk when there is still
// a walk to make. On activation the caller must read the live plan again.
export function workAtSite(game,plan,services,lang) {
  if (!plan || plan.atTill || plan.trees || plan.riverAction || plan.villageTrack ||
      plan.mapleAction || plan.factoryAction || plan.build || game.journeyWalk) return plan;
  const hero = game.world.hero;
  const {spot,riverStop:stop} = plan;
  const k = lang==='ru' ? 0 : 1;
  const w = (ru,en)=>k ? en : ru;
  function working(reason,part) {
    return {...plan,atWork:true,reason,progress:Number.isFinite(part)? Math.max(0,Math.min(part,1)) : null};
  }
  function timer(title,left,duration) {
    const seconds = Math.max(1,Math.ceil(left));
    return working(title+' · '+seconds+w(' с',' s'), 1-left/duration);
  }
  if (plan.porchWait || plan.wharfWait215 || plan.worksWait217 || plan.rangerWait218)
    return working(plan.reason,plan.progress);
  const rail = services.rail;
  const onPlatform = rail && services.atHead && (plan.railWait || stop==='railHead' && !rail.bank);
  if (onPlatform && rail.cargo) {
    const left = Math.max(1,Math.ceil(services.tripTime-rail.elapsed));
    const confirmed = rail.signalTrip===rail.trips+1;
    const body = w('Поезд вернётся через ','Train returns in ')+left+w(' с. ',' s. ')+
      (confirmed ? w('Депеша принята. За рейс получите ещё 40 монет.','Wire received. This run earns 40 extra coins.') :
      w('Передайте три знака по телеграфу, чтобы получить ещё 40 монет.','Send three marks on the telegraph to earn 40 extra coins.'));
    return working(body,rail.elapsed/services.tripTime);
  }
  if (onPlatform && rail.crewContract && rail.crew && !rail.bank) {
    const goal=rail.stage===3 ? 8 : 4;
    if (rail.stock<goal) {
      return working(w('Артель грузит кедр. Брёвен для рейса ','The crew is loading cedar. Logs for this run ')+
        rail.stock+'/'+goal+w('. Поезд отправится сам.','. The train leaves when full.'),rail.stock/goal);
    }
  }
  if (plan.railWait) return working(plan.reason);
  if (!spot) return plan;
  const distance = Math.hypot(hero.x-spot.x,hero.z-spot.z);
  if (!Number.isFinite(distance)) return plan;
  if (Object.hasOwn(trees,stop)) {
    const part=services.cut(stop,spot);
    if (!(part>0)) return plan;
    return working(trees[stop][k]+w('. Останьтесь у ствола до конца рубки.','. Stay by the trunk until it falls.'),part);
  }
  // 0.85 m fits inside the interaction ring of each of these stations.
  // Never suppress a station button just because it is visible on the HUD.
  if (distance>.85 && !(stop==='railHead' && services.atHead)) return plan;
  if (stop==='rack') {
    const s=services.town, count=s.leatherRack+'/'+plan.wanted;
    if (s.rackLeft>0) return timer(w('Выделка кожи. На раме ','Curing leather. On the rack ')+count,s.rackLeft,7);
    if (!s.trapHides) return timer(w('Ждём шкуру. На раме ','Waiting for a hide. On the rack ')+count,
      (services.trapTime-s.trapTime)/4,services.trapTime/4);
    return working(w('Готовим раму для выделки кожи.','Preparing the curing frame.'));
  }
  if (stop==='trail' && plan.tanner) {
    const s=services.town, count=plan.installed+'/'+(plan.installed+plan.tanner);
    if (s.leatherRack) return working(w('Крепим ремни · ','Fitting straps · ')+count,plan.installed/(plan.installed+plan.tanner));
    if (s.rackLeft) return timer(w('Кожевник сушит кожу · ','Curing leather · ')+count,s.rackLeft,7);
    if (!s.trapHides) return timer(w('Ждём шкуру · ','Waiting for a hide · ')+count,(services.trapTime-s.trapTime)/4,services.trapTime/4);
    return working(plan.reason);
  }
  if (stop==='guests' && services.tourLeft!=null) {
    return timer(w('Группа возвращается к кассе','Guests returning to the desk'),services.tourLeft,12);
  }
  if (!workSites.has(stop)) return plan;
  const yard=services.yard;
  if (stop==='output' && yard?.joinTime && !yard.ready)
    return timer(w('Столяр собирает стол','Assembling a table'),8-yard.joinTime,8);
  if (stop==='shop' && services.town?.craftTime && !services.town.ready)
    return timer(w('Мастер обивает кресло','Upholstering a chair'),8-services.town.craftTime,8);
  if (stop==='rail' && rail?.stage===2 && rail.crew && rail.crewContract && rail.reserve && rail.paid.cedar<24) {
    return working(w('Артель подвозит кедр. В разъезд уложено ','The crew is supplying the siding. Logs fitted ')+
      rail.paid.cedar+'/24.',rail.paid.cedar/24);
  }
  const rows=plan.resources;
  const missing=kind=>rows?.some(r=>r.kind===kind && r.short);
  if (rows?.length && !['depot','output','shop','home'].includes(stop)) {
    if (missing('brackets') && yard?.reserve.ingots>0)
      return timer(w('Кузница готовит две скобы','Forging two brackets'),4-yard.forgeTime,4);
    if (missing('brackets') && yard?.cargo.ingots>0)
      return timer(w('Подвода везёт слитки','Iron delivery on the way'),yard.cartTime,yard.cartLeg);
    if (missing('beams') && yard?.sawTime && services.sawTime)
      return timer(w('Пилим балку для стройки','Cutting a beam for the site'),services.sawTime-yard.sawTime,services.sawTime);
    const total=rows.reduce((s,r)=>s+r.paid/Math.max(1,r.total),0);
    return working(w('Бригада принимает материалы. Готово ','The crew is fitting parts. Progress ')+
      Math.floor(100*total/rows.length)+w(' %','%'),total/rows.length);
  }
  if (stop==='railHead' && rail?.bank)
    return working(w('Станционная касса выдаёт выручку.','Collecting takings at the station.'));
  return working(plan.reason);
}

const workBars = new WeakMap();
export function showWorkBar(note,plan) {
  let track=workBars.get(note);
  const percent=Number.isFinite(plan?.progress) ? Math.min(100,Math.max(0,Math.floor(plan.progress*100))) : -1;
  if (percent<0) {
    if(track && !track.hidden) track.hidden=true;
    return;
  }
  if (!track) {
    track=document.createElement('span');
    track.className='cl-work';
    track.setAttribute('aria-hidden','true');
    track.appendChild(document.createElement('i'));
    note.appendChild(track);
    workBars.set(note,track);
  }
  if (track.hidden) track.hidden=false;
  const size=percent+'%';
  if(track.firstChild.style.width!==size) track.firstChild.style.width=size;
}

export function crewOffer(game,rail) {
  return game.campJournal?.stamped===8 && rail?.stage>=2 && rail.collected>0 && !rail.crewContract;
}

// The starting valley has a separate axe, inventory and construction model.
// Keep navigation live until the exact tree or payment circle is active.
export function valleyWork(game,plan,lang) {
  if (!plan || game.journeyWalk || game.heroLocked() || !game.campJournal?.stamped) return plan;
  const ru=lang==="ru";
  if (plan.trees) {
    const tree=game.axe.target;
    if (tree?.state==="grown" && tree.hp<tree.maxHp && plan.trees.includes(tree))
      return {...plan,atWork:true,progress:1-tree.hp/tree.maxHp,
        reason:ru?"Рубим дерево. Останьтесь рядом до последнего удара.":"Felling the tree. Stay close until the last swing."};
    if (game.lastFelled?.state==="falling" && !game.lastFelled.by || game.pending.some(job=>job.item.startsWith("log_")))
      return {...plan,atWork:true,progress:1,reason:ru?"Укладываем брёвна в ранец.":"Packing the logs."};
  }
  if (plan.build && plan.resources && plan.spot) {
    const hero=game.world.hero, site=game.builds.get(plan.build);
    if (!site || !game.visibleHolos().includes(site) || game.passenger39?.aboard ||
        Math.hypot(plan.spot.x-hero.x,plan.spot.z-hero.z)>plan.spot.r) return plan;
    // Do not block a trip away for supplies when the hero has run out.
    if (!plan.resources.some(row=>row.total>row.paid && row.have>0)) return plan;
    const progress=plan.resources.reduce((sum,row)=>sum+row.paid/row.total,0)/plan.resources.length;
    return {...plan,atWork:true,progress,
      reason:ru?"Передаём монеты и материалы. Останьтесь в круге стройки.":"Contributing coins and supplies. Stay inside the building circle."};
  }
  return plan;
}

export function buildCountdown(blueprint,build,here,help,lang) {
  const ru=lang==="ru";
  const seconds=Math.max(1,Math.ceil((blueprint.buildSec-build.timer)/(here?help:1)));
  const text=here
    ? ru?"Строим вместе. Осталось ":"Building together. Time left "
    : ru?"Стройка идёт. Без вашей помощи осталось ":"Construction in progress. Time left without your help ";
  return {atWork:true,progress:build.timer/blueprint.buildSec,reason:text+seconds+(ru?" с.":" s.")};
}

// Chapter 10 can send an iron order from a marked project. A different
// stage at the same place is a different quote. The depot stays available.
export function fieldPost(game,site) {
  if (!site || game.campJournal?.stamped!==9 || site.deadline ||
      (site.id!=='forest' && site.id!=='trail') || supplyTarget(game)!==site.id ||
      (site.stage!==0 && site.stage!==1) || site.extra) return '';
  return site.id+'/'+site.stage;
}

export function acceptsWire(game,site,post) {
  if (!post || post!==fieldPost(game,site) || game.heroLocked()) return false;
  const h=game.world.hero;
  return Math.hypot(h.x-site.at.x,h.z-site.at.z)<1.22;
}

export function matchOrder(quote,offer) {
  return !!offer?.can && quote?.riverAction==='iron' &&
    quote.quotedPrice===offer.price && quote.quotedCount===offer.qty &&
    (quote.quotedPost || '')===(offer.wire || '');
}

export function useCampTill(game,rail,total) {
  const due=total-game.coins;
  if (rail.trips<4 || due<=0 || rail.bank>=due || game.table<due) return false;
  // A train already on the way is often quicker than walking both ways.
  // Keep the original route if one return trip would cover the difference.
  const fare=rail.cargo-rail.factoryLogs===8 ? 520 : 220;
  const bonus=rail.signalTrip===rail.trips+1 ? 40 : 0;
  if (rail.cargo && due<=rail.bank+fare+bonus) return false;
  return true;
}


// Keep accepting the outpost's own hides only during an active trail job.
// The rack still has four hooks. Each finished leather is collected by
// the same construction workers and charged to the site once.
export function trailOrder(game,town,due) {
  return !!town?.trailOrder && game.campJournal?.stamped===9 && due>0 &&
    supplyTarget(game)==='trail' && !!town.delivered;
}

export function projectIncome(game,amount,rail,works,stockValue) {
  const short=amount-game.coins;
  if (short<=0) return '';
  // Finish collecting the current till before comparing the two balances.
  if (game.playerAtCashier() && (game.table || game.queue.length && stockValue<short && rail.bank<short)) return 'camp';
  const x=game.world.hero.x;
  if (rail.bank>=short && (x<-29 || game.table<short)) return 'rail';
  if (game.table>=short) return 'camp';
  // The factory can only sell finished pieces on its public shelf. The
  // first display model, pieces in transit and booked items are excluded.
  if (stockValue && x<-74 && (stockValue>=short || x<-89 || stockValue>=game.table)) return 'works';
  if (rail.bank && (rail.bank+game.table>=short && x<-49 || rail.bank>game.table && x<-28)) return 'rail';
  if (x<-74 && works?.job && works.recipe==='buffet' && works.sampleBuffet && !works.veneerOrder &&
      (!works.ready.length || stockValue<short) && game.table<short*.75) return 'craft';
  if (stockValue && stockValue>=short) return 'works';
  return game.table>0 ? 'camp' : 'sales';
}

// A construction cost is shown directly after the number, including
// on expansion projects where the counts exceed twenty.
const supplies={
  ingots:['слиток','слитка','слитков','ingot','ingots'],
  brackets:['скоба','скобы','скоб','bracket','brackets'],
  beams:['балка','балки','балок','beam','beams'],
  table:['стол','стола','столов','table','tables'],
  chair:['кресло','кресла','кресел','chair','chairs'],
  cedar:['кедр','кедра','кедров','cedar','cedar']
};
export function quantityLabel(key,n,en) {
  const forms=supplies[key];
  if (!forms) return '';
  if (en) return forms[n===1 ? 3 : 4];
  const last=n%10, pair=n%100;
  return forms[pair>=11 && pair<=14 ? 2 : last===1 ? 0 : last>=2 && last<=4 ? 1 : 2];
}

// Short supplies runs in the valley. Only suggest another tree while
// there's space for its logs and no drop is under way at the stockpile.
export function valleyLoad(g,task,kind) {
  if (!g.isBuilt("workbench") || g.isBuilt("hut") || g.campOrders?.active ||
      g.bagFull() || g.onPad(g.pads.get("pad_wood")) || g.onPad(g.pads.get("saw_in"))) return 0;
  let goal;
  if (task==="market" && kind==="pine") goal=10-g.stats.sold;
  else if (task==="birch" && kind==="pine") goal=Math.ceil((g.remaining("trail_birch").coins-g.coins)/3);
  else if (task==="saw" && kind==="birch") goal=Math.ceil((g.remaining("sawmill").coins-g.coins)/5);
  else if (task==="hut" && kind==="pine") goal=6;
  else return 0;
  const have=g.bagCount("log_"+kind);
  return Math.max(0, Math.min(6,goal,g.cap-g.bag.length+have)-have);
}

export function atMillFeed(g) {
  return !g.walkingToPoint && !g.passenger39?.aboard && !g.heroLocked() &&
    g.onPad(g.pads.get("saw_in"));
}

export function millStep(g,plan,lang) {
  if (!plan?.millHand || g.journeyWalk) return plan;
  const row=plan.resources?.find(r=>r.kind.startsWith("plank") && r.short);
  const ru=lang==="ru";
  if (!atMillFeed(g)) {
    if (row && row.short<=2 && g.isBuilt("hut")) {
      return {...plan,spot:null,atWork:true,progress:1-row.short/row.total,
        reason:ru?"Пила заканчивает партию. Досок осталось · "+row.short:
          "Finishing the batch. Boards left · "+row.short};
    }
    return plan;
  }
  const saw=g.sawProgress || 0;
  const progress=row ? (row.total-row.short+saw)/row.total : saw;
  const need=row ? (ru ? " Ещё досок · " : " Boards left · ")+row.short : "";
  return {...plan,atWork:true,progress,
    reason:(ru?"Подаём брёвна. У настила пила работает втрое быстрее.":"Feeding logs. At the inlet you triple the cutting speed.")+need};
}
