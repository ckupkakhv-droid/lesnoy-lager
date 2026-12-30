// A night watch runs on the same clock as a normal trip. Nothing is
// timed against the player. The lamp can be aimed with taps or keys.
import {acceptsTrail,completed,readMission,rank,tracks} from "../trail-state.js";
import {firstWatch,watchMission,readCrossing,turnLamp,trace,lantern,nights} from "./watch-state.js";

export const streamZ=-7.58, spacing=1.84;
export const atLamp=i=>({x:(i%3-1)*spacing,z:streamZ+(Math.floor(i/3)-1)*spacing});
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const callOf=kind=>({wolf:"night_wolf",deer:"night_stag",moose:"night_moose",boar:"boar_grunt"})[kind];
export const bearing=i=>i*2.13;
export function nightSites(d,found) {
  const z=3.97+(d.stops-1-found)*5.63;
  const code=d.seed+found*17;
  const right=d.n===0?1:(code+Math.floor(code/7))%3-1;
  const kinds=["deer","boar","moose","wolf"].filter(k=>k!==d.kind);
  let other=0;
  const sites=[-1,0,1].map(i=>{
    const good=i===right;
    const kind=good || found>0?d.kind:kinds[(code+other++)%kinds.length];
    // At the third stop both direction and freshness matter.
    const old=found>0 && !good && (found===1 || i===(right===1?0:1));
    const back=found>1 && !good && !old;
    return {i,kind,good,old,back,x:bearing(i),z};
  });
  return {z,sites,right};
}
export function assignWatch(g,key) {
  const s=g.trailCareer;
  if(!acceptsTrail(g)||!s||s.outing||s.trips>=1e9) return false;
  const d=watchMission(s,key,completed(s));
  if(!d) return false;
  s.outing=readCrossing({id:++s.trips},d);
  return true;
}
export function watchFee(d,stars,best) {
  const first=!d.extra && !best;
  const coins=first?44+7*stars+6*d.n:d.extra?84+8*stars:6+stars;
  const marks=first?3+stars:d.extra?2+stars:1+Math.max(0,stars-best);
  const supplies=first?4+stars+d.biome:d.extra?6+stars:1;
  return {coins,marks,supplies};
}
export function endWatch(g,id,proof) {
  const s=g.trailCareer,a=s?.outing,d=a&&readMission(s);
  if(!acceptsTrail(g)||!d?.watch||id!==a.id||a.found!==d.stops||
      proof?.id!==a.id||proof.task!=="watch"||proof.bits!==a.bits||!proof.complete||
      !trace(d,a.bits).open) return null;
  const i=d.key-firstWatch,book=s.watch;
  const stars=1+Number(!a.misses)+Number(!a.hints);
  const before=nights(s),old=rank(s);
  const {coins,supplies,marks}=watchFee(d,stars,book.stars[i]||0);
  s.outing=null;
  if(d.extra) book.extra++;
  else book.stars[i]=Math.max(stars,book.stars[i]);
  s.marks+=marks;s.hut.supplies+=supplies;
  s.earned+=coins;g.coins+=coins;g.stats.earned+=coins;
  s.records[tracks.indexOf(d.kind)]++;
  s.sightings++;s.rescues++;g.stats.lastProgress=g.time;
  if(g.fieldbook37?.pages) g.fieldbook37.pages[d.kind]="seen";
  return {...d,stars,coins,marks,supplies,misses:a.misses,hints:a.hints,
    promotion:rank(s)>old,rank:rank(s),milestone:nights(s)>before?nights(s):0};
}
function enter(r,phase) {
  r.phase=phase;r.phaseNonce++;r.phaseTime=0;
  r.tip="";r.tipTime=0;r.reveal=-1;
}
function note(r,kind,time=2.3) {
  r.tip=kind;r.tipTime=time;
}
function point(r) {
  const place=nightSites(r.def,r.a.found);
  r.bank=place;r.lamp=0;r.peek=0;r.ring=0;
  r.hero.x=0;r.hero.z=place.z+4.13;r.hero.rot=Math.PI;r.hero.speed=0;
  enter(r,"listen");
}
function bridge(r) {
  r.walk=null;
  r.hero.x=0;r.hero.z=-3.14;r.hero.speed=0;
  const animal=r.target;
  const spawn=atLamp(r.def.start);
  animal.x=spawn.x;animal.z=spawn.z-spacing*.88;animal.rot=0;
  animal.speed=0;animal.browse=false;
  enter(r,"lanterns");
  r.chain=trace(r.def,r.a.bits);
}
export function startWatch(r,s) {
  r.footprints=[];
  r.skill=nights(s);
  r.voiced=false;r.cool=0;
  if(r.a.found===r.def.stops) bridge(r);
  else point(r);
}
export function suggest(r) {
  if(r.phase==="listen") return r.bank.right;
  if(r.phase!=="lanterns" || r.chain.open) return -1;
  return r.def.path.find(i=>lantern(r.def,i,r.a.bits)!==r.def.pieces[i])??-1;
}
function hint(r) {
  if(r.phase!=="listen" && r.phase!=="lanterns") return false;
  if(r.phase==="lanterns" && r.chain.open) return false;
  const index=suggest(r);
  if(r.reveal===index+2) return r.phase==="listen" && aim(r,index);
  r.reveal=index+2;r.a.hints=Math.min(99,r.a.hints+1);
  if(r.phase==="listen") {aim(r,index);note(r,"here");}
  else note(r,"turn");
  r.signal="raven";
  return true;
}
function aim(r,i) {
  if(!Number.isInteger(i) || i< -1 || i>1) return false;
  r.lamp=i;r.peek=0;r.tipTime=0;
  r.phaseNonce++;
  return true;
}
function listen(r) {
  r.signal="wild";r.ring=1.85;r.voiced=true;
}
function follow(r) {
  const site=r.bank.sites[r.lamp+1];
  if(!site.good) {
    if(r.cool>0) return false;
    r.a.misses=Math.min(99,r.a.misses+1);
    note(r,site.old?"leaves":site.back?"away":"species");
    r.signal="miss";r.cool=.64;
    return true;
  }
  // Anchor progress before the walk. If the tab closes mid-stride the
  // next load begins at the next call or at the bridge with no penalty.
  r.a.found++;
  const last=r.a.found===r.def.stops;
  const start={x:r.hero.x,z:r.hero.z};
  const end={x:0,z:last?-3.14:nightSites(r.def,r.a.found).z+4.13};
  r.walk=[start,{x:site.x,z:site.z},end];
  r.leg=1;r.signal="print";
  enter(r,"advance");
  if(r.calm) next(r);
  return true;
}
function next(r) {
  r.walk=null;r.voiced=false;
  if(r.a.found===r.def.stops) bridge(r);
  else point(r);
}
function release(r) {
  if(!r.chain.open) {note(r,"broken");return false;}
  const {x,z}=r.target;
  r.walk=[{x,z},...r.chain.cells.map(atLamp)];
  const bank=atLamp(r.def.exit);
  r.walk.push({x:bank.x,z:bank.z+spacing*1.71});
  r.leg=1;r.signal="open";
  enter(r,"cross");
  return true;
}
export function watchInput(r,cmd) {
  if(!r?.def.watch || typeof cmd!=="string") return false;
  if(cmd==="help") return hint(r);
  if(r.phase==="listen"){
    if(cmd==="hear"){listen(r);return true;}
    if(cmd==="follow") return follow(r);
    if(/^beam[0-2]$/.test(cmd)) return aim(r,Number(cmd.at(-1))-1);
    if(cmd==="left" || cmd==="right") return aim(r,Math.min(1,Math.max(-1,r.lamp+(cmd==="left"?-1:1))));
  }
  if(r.phase==="lanterns") {
    if(cmd==="cross") return release(r);
    if(cmd==="undo") {
      if(r.a.bits===r.def.initial) return false;
      r.a.bits=r.def.initial;
    } else if(/^lamp[0-8]$/.test(cmd)) {
      const i=Number(cmd.at(-1));
      if(!r.def.pieces[i]||r.def.fixed&1<<i) return false;
      r.a.bits=turnLamp(r.a.bits,i);
    } else return false;
    r.chain=trace(r.def,r.a.bits);
    r.signal=r.chain.open?"open":"lamp";r.reveal=-1;
    r.tipTime=0;r.phaseNonce++;
    return true;
  }
  if(r.phase==="safe" && cmd==="keep") {
    enter(r,"finish");
    r.proof={task:"watch",id:r.a.id,bits:r.a.bits,complete:true};
    r.signal="photo";r.flash=.18;
    return true;
  }
  return false;
}
export function watchTap(r,x,z) {
  if(!Number.isFinite(x+z) || r.phase!=="listen") return false;
  return aim(r,Math.min(1,Math.max(-1,Math.round(x/2.13))));
}
function travel(r,actor,dt,pace) {
  let time=dt;
  while(time>0) {
    const goal=r.walk[r.leg];
    if(!goal){actor.speed=0;return true;}
    const dx=goal.x-actor.x,dz=goal.z-actor.z;
    const d=Math.hypot(dx,dz);
    const step=Math.min(pace*time,d);
    if(d>1e-6) {
      actor.rot+=wrap(Math.atan2(dx,dz)-actor.rot)*Math.min(1,dt*10);
      actor.x+=step*dx/d;actor.z+=step*dz/d;
      actor.speed=pace;
    }
    if(d>step) return false;
    actor.x=goal.x;actor.z=goal.z;
    r.leg++;time-=step/pace;
  }
  return false;
}
export function tickWatch(r,dt) {
  if(r.phase==="listen") {
    if(!r.voiced && r.phaseTime>.31) listen(r);
    r.ring=Math.max(0,r.ring-dt);
    r.peek=Math.min(1,r.peek+dt*6);
    r.cool=Math.max(0,r.cool-dt);
    const turn=Math.atan2(bearing(r.lamp),-4.13);
    r.hero.rot+=wrap(turn-r.hero.rot)*(r.calm?1:Math.min(1,dt*10));
  } else if(r.phase==="advance") {
    if(travel(r,r.hero,dt,4.24)) next(r);
  } else if(r.phase==="cross") {
    if(travel(r,r.target,dt,r.calm?3.85:2.74)) {
      enter(r,"safe");r.signal="wild";
    }
  } else if(r.phase==="safe") {
    r.target.rot+=wrap((r.def.exit===8?-1:1)*1.19-r.target.rot)*(r.calm?1:Math.min(1,dt*3.91));
    r.target.browse=r.phaseTime>2.5;
  }
}
