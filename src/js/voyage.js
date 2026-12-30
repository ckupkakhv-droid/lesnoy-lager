import {readForge,dollarLimit} from "./ironworks.js";
// The captain pays game dollars for the wood. The inland freight fee is
// paid in regular coins. Contracts that predate this ledger keep their
// promised coin rate and delivery to the till.
export const tradeRoutes=Object.freeze({
  48:{seconds:18,dollars:90,coins:1000},
  200:{seconds:22,dollars:420,coins:4200},
  500:{seconds:26,dollars:1100,coins:9400,legacy:16000},
  1000:{seconds:36,dollars:2300,coins:18000,legacy:34750,previous:500,level:3},
  5000:{seconds:60,dollars:12500,coins:75000,legacy:192500,previous:1000,level:3},
  10000:{seconds:80,dollars:27000,coins:140000,previous:5000,level:3}
});
export const tonnages=Object.keys(tradeRoutes).map(Number);
export {dollarLimit};
export const ironDue=6;
export const castingTime=8;
const grant=2100, pierGrant=3800, plankPrice=30;
const integer=(n,max=dollarLimit)=>Number.isSafeInteger(n)?Math.min(max,Math.max(0,n)):0;
export const terms="harbor";
export const improvements=Object.freeze({
  tractor:{prices:[75,320,900],rates:[1,2,4,8],name:["Лесные тягачи","Haul tractors"],icon:"tractor"},
  crane:{prices:[90,380,1000],rates:[48,96,192,384],name:["Лебёдка крана","Cargo winch"],icon:"winch"},
  mill:{prices:[90,290,740],rates:[1,1.35,1.7,2.1],name:["Ленточная пила","Band saw"],icon:"saw"},
  drill:{prices:[85,260,650],rates:[1,1.5,2,3],name:["Буровой молот","Power drill"],icon:"drill"},
  beacon:{prices:[420],name:["Маяк бухты","Harbor beacon"],icon:"beacon",unlock:500},
  pilot:{prices:[4600,14000],rates:[1,1.5,2],name:["Лоцманский катер","Pilot boat"],icon:"pilot",unlock:1000,second:10000}
});

export function canSign(size,port) {
  const d=tradeRoutes[size];
  return !!(port?.open && Number.isSafeInteger(size) && d && (!d.level || port.works172.level>=d.level) &&
    (!d.previous || port.largest>=d.previous));
}

export function freight(size,contract=terms) {
  const route=tradeRoutes[size];
  if (!Number.isSafeInteger(size) || !route) return null;
  const old=contract!==terms && !!route.legacy;
  return {qty:size,coins:old?route.legacy:route.coins,dollars:route.dollars,till:old};
}

export function lastFreight(raw) {
  if(!raw || !tradeRoutes[+raw.qty]) return null;
  const quote=freight(+raw.qty,raw.till ? "" : terms);
  if(!raw.dollars) {
    // A ship already paid in an earlier version must never pay a second time.
    const {coins,qty}=freight(+raw.qty,"");
    return {qty,coins,dollars:0,till:true};
  }
  return quote;
}

// A charter is a receipt, never another payment. Keep the first full hold's
// totals even as the lighthouse continues to schedule new contracts. Saves
// from before the charter record the oldest totals we can actually verify.
export function charterRecord(raw,port,captain) {
  const full=tradeRoutes[10000].dollars;
  if(!port?.open || port.largest!==10000) return null;
  const fits=(value,min,max)=>Number.isSafeInteger(value) && value>=min && value<=max;
  const valid=entry=>fits(entry?.trips,1,port.done) &&
    fits(entry.logs,10000,port.shipped) && fits(entry.dollars,full,port.dollars);
  const current={trips:port.done,logs:port.shipped,dollars:port.dollars};
  if(!valid(current)) return null;
  const receipt=valid(raw)?raw:current;
  const kind=receipt.captain??captain;
  return {
    trips:receipt.trips,logs:receipt.logs,dollars:receipt.dollars,
    captain:kind==="goblin"?"goblin":"forester",
    opened:receipt.opened===true
  };
}

export function voyageRestore(raw,journal,port,captain,mine) {
  const available=journal?.stamped===10 || !!port?.open;
  const started=available && raw?.started===true;
  const anchored=started && (port?.open || raw.anchored===true);
  const duration=started && !anchored && Number.isFinite(raw.casting) ?
    Math.max(0,Math.min(castingTime,raw.casting)) : 0;
  const kits={};
  for(const [key,d] of Object.entries(improvements)) {
    kits[key]=started?integer(raw?.kits?.[key],d.prices.length):0;
  }
  // Saves made before limited runs only had the repeating tonnage.
  // Never turn a malformed bounded series into an unlimited one.
  const limit=raw?.repeatLeft===undefined?0:raw.repeatLeft;
  const repeat=kits.beacon && canSign(raw?.repeat,port) &&
    Number.isInteger(limit) && limit>=0 && limit<=5 ? raw.repeat : 0;
  return {
    started,anchored,casting:duration,
    forge:started?readForge(raw.forge,port,mine):null,
    charter:started?charterRecord(raw.charter,port,captain):null,
    shift:started && port?.order?.state==="loading" && Number.isFinite(raw.shift)?Math.min(15,Math.max(0,raw.shift)):0,
    credit:started?integer(raw.credit,grant+(anchored?pierGrant:0)):0,
    kits,
    spent:started?integer(raw?.spent):0,
    repeat,repeatLeft:repeat?limit:0,
    repeatSailing:!!(repeat && raw.repeatSailing===true &&
      port.order?.qty===repeat && port.order.state==="sailing" && port.ship.phase==="sailing")
  };
}

export function canJoin(g) {
  return g.campJournal?.stamped===10 || !!g.port160?.open;
}

export function joinExpedition(g) {
  const state=g.expedition;
  if(!canJoin(g) || !state || state.started) return false;
  const port=g.port160;
  state.started=true;
  state.charter=charterRecord(null,port,g.heroKind);
  // Do not subsidize a second construction on a developed save.
  state.anchored=!!(port.open || port.works172.left>0);
  state.credit=!state.anchored && !g.mine184.phase && !g.mine184.building ? grant : 0;
  return true;
}

export function castAnchors(g) {
  const s=g.expedition, ore=g.mine184?.haul?.store;
  if(!s?.started || s.anchored || s.casting || !g.mine184.phase || !(ore?.iron>=ironDue)) return false;
  ore.iron-=ironDue;
  s.casting=castingTime;
  return true;
}

export function advanceCasting(g,dt) {
  const s=g.expedition;
  if(!s?.casting || !s.started || s.anchored || !Number.isFinite(dt) || dt<=0) return false;
  s.casting=Math.max(0,s.casting-dt);
  if(s.casting>1e-7) return false;
  s.casting=0;
  s.anchored=true;
  if(!g.port160.open && !g.port160.works172.left) s.credit+=pierGrant;
  return true;
}

// Free stock comes from the same reservation ledger as other camp projects.
// A price increase, site change, double tap or a larger automatic withdrawal
// invalidates the displayed quote. Refresh it before spending anything.
export function worksQuote(g,place,stage,def,paid,free) {
  if(!def || !g.expedition.started || !Number.isSafeInteger(stage) || stage<0) return null;
  const need=Math.max(0,def.boards-paid);
  const own=Math.min(need,free);
  const imported=need-own;
  const total=def.coins+imported*plankPrice;
  const credit=Math.min(total,g.expedition.credit);
  const coins=total-credit;
  const token=[place,stage,paid,own,credit,coins].join("/");
  return {place,stage,need,own,imported,plankPrice,total,credit,coins,token};
}

export function approveWorks(g,quote,token,removals) {
  if(!quote || quote.token!==token || quote.coins>g.coins || quote.credit>g.expedition.credit) return false;
  let quantity=0;
  for(const [list,indices] of removals) {
    if(new Set(indices).size!==indices.length || indices.some(i=>!list[i]?.startsWith("plank_"))) return false;
    quantity+=indices.length;
  }
  if(quantity!==quote.own) return false;
  for(const [list,indices] of removals) for(const i of indices.sort((a,b)=>b-a)) list.splice(i,1);
  g.expedition.credit-=quote.credit;
  g.coins-=quote.coins;
  return true;
}

export function kitPrice(g,key) {
  const d=improvements[key];
  if(!Object.hasOwn(improvements,key) || !g.expedition?.started) return null;
  if(d.unlock && g.port160.largest<d.unlock) return null;
  const level=g.expedition.kits[key];
  if(!Number.isInteger(level) || !d.prices[level] || (level && d.second && g.port160.largest<d.second)) return null;
  return {price:d.prices[level],level,token:key+"/"+level+"/"+d.prices[level]};
}

export function installKit(g,key,token) {
  const quote=kitPrice(g,key);
  if(!quote || quote.token!==token || !(g.mine184.cash>=quote.price)) return false;
  g.mine184.cash-=quote.price;
  g.expedition.spent=Math.min(dollarLimit,g.expedition.spent+quote.price);
  g.expedition.kits[key]++;
  return true;
}

export function rate(g,key) {
  const level=g?.expedition?.kits?.[key] || 0;
  return improvements[key].rates[level];
}

export const repeatSizes=Object.freeze([1,3,5,0]);

export function setRepeat(g,size,limit=0) {
  const s=g.expedition;
  if(!s?.started || !s.kits.beacon || !repeatSizes.includes(limit)) return false;
  if(size!==0 && (s.repeat || !canSign(size,g.port160))) return false;
  s.repeat=size;
  s.repeatLeft=size?limit:0;
  // Only count voyages that will cast off under this signal. The previous
  // captain may still be at sea, even on an identical contract.
  s.repeatSailing=false;
  return true;
}

export function beaconPlan(g) {
  const {repeat:qty,repeatLeft:left,repeatSailing:underway}=g.expedition;
  if(!qty) return null;
  const {order,ship}=g.port160;
  const current=order?.qty===qty && (ship.phase!=="sailing" || underway);
  const quote=freight(qty);
  const count=left||1;
  const inFlight=current ? freight(qty,order.terms??"") : quote;
  return {qty,left,current,waiting:!!order && !current,
    logs:qty*count,coins:quote.coins*(count-1)+inFlight.coins,dollars:quote.dollars*count,
    till:inFlight.till};
}

export function upgradeCount(g) {
  return Object.values(g.expedition.kits).reduce((a,b)=>a+b,0);
}

export function expeditionStage(g) {
  const s=g.expedition,port=g.port160;
  if(!s?.started || !s.anchored) return 11;
  if(!port.done) return 12;
  if(port.largest<500 || port.works172.level<2 || upgradeCount(g)<2) return 13;
  return port.largest>=10000 ? 15 : 14;
}

export function saleAtSea(g,port,order,actual) {
  if(port.order!==order || !order || port.ship.phase!=="sailing" || order.state!=="sailing" || actual!==order.qty) return false;
  const quote=freight(order.qty,order.terms??"");
  if(!quote || port.ship.elapsed<tradeRoutes[quote.qty].seconds || !g.mine184 ||
     g.mine184.cash>dollarLimit-quote.dollars) return false;
  const s=g.expedition;
  if(s?.repeatSailing) {
    s.repeatSailing=false;
    if(s.repeat===order.qty && s.repeatLeft && --s.repeatLeft===0) s.repeat=0;
  }
  port.order=null;
  port.done++;
  port.shipped+=quote.qty;
  port.gross=Math.min(Number.MAX_SAFE_INTEGER,port.gross+quote.coins);
  port.dollars=Math.min(Number.MAX_SAFE_INTEGER,(port.dollars||0)+quote.dollars);
  port.largest=Math.max(port.largest,quote.qty);
  if(quote.qty===10000 && s?.started && !s.charter)
    s.charter=charterRecord(null,port,g.heroKind);
  port.last=quote;
  port.ship.phase="return";
  port.ship.elapsed=port.ship.progress=0;
  g.mine184.cash+=quote.dollars;
  if(quote.till) g.table=(g.table || 0)+quote.coins;
  else g.coins+=quote.coins;
  if(g.stats) g.stats.earned=(g.stats.earned||0)+quote.coins;
  return true;
}
