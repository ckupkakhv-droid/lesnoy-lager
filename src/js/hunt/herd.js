import {acceptsTrail,completed,rank,readMission,tracks} from "../trail-state.js";
import {training} from "./search-state.js";
import {driveMission,readDrive,firstDrive,landing,drives} from "./herd-state.js";

export const step=4.46,width=2.19;
export const placeX=lane=>(lane-1)*width;
export const placeZ=(d,row)=>(d.path.length-row)*step-8.32;
const clamp=t=>Math.max(0,Math.min(1,t));
const ease=t=>(t=clamp(t),t*t*(3-2*t));
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export function assignDrive(g,key) {
  const s=g.trailCareer;
  if(!acceptsTrail(g)||!s||s.outing||s.trips>=1e9) return false;
  const d=driveMission(s,key,completed(s));
  if(!d) return false;
  s.outing=readDrive({id:++s.trips},d);
  return true;
}
export function driveFee(d,stars,best) {
  const first=!d.extra&&!best;
  const coins=first?37+d.n*6+stars*8:d.extra?71+stars*7:6+stars;
  const marks=first?3+stars:d.extra?1+stars:1+Math.max(0,stars-best);
  const supplies=first?3+d.biome+stars:d.extra?5+stars:1;
  return {coins,marks,supplies};
}
export function journey(d,moves) {
  const lanes=[1];
  let flower=false;
  for(const move of moves) {
    const row=d.path[lanes.length-1],lane=landing(row,lanes[lanes.length-1],move);
    if(lane<0) return null;
    if(row.cells[lane]==="*") flower=true;
    lanes.push(lane);
  }
  return {lanes,lane:lanes[lanes.length-1],flower};
}
export function endDrive(g,id,proof) {
  const s=g.trailCareer,a=s?.outing,d=a&&readMission(s);
  if(!acceptsTrail(g)||!d?.herd||id!==a.id||proof?.id!==id||proof.task!=="drive"||
    !proof.complete||!Array.isArray(a.moves)||a.moves.length!==d.path.length||
    proof.route!==a.moves.join("")) return null;
  const path=journey(d,a.moves);
  if(!path) return null;
  const before=drives(s),old=rank(s),i=d.key-firstDrive;
  const stars=1+Number(path.flower)+Number(!a.hints);
  const fee=driveFee(d,stars,s.herd.stars[i]||0);
  if(d.extra) s.herd.extra=Math.min(1e8,s.herd.extra+1);
  else s.herd.stars[i]=Math.max(stars,s.herd.stars[i]);
  s.outing=null;
  s.marks+=fee.marks;s.hut.supplies+=fee.supplies;s.earned+=fee.coins;
  g.coins+=fee.coins;g.stats.earned+=fee.coins;g.stats.lastProgress=g.time;
  s.records[tracks.indexOf(d.kind)]++;s.sightings++;s.rescues++;
  if(g.fieldbook37?.pages) g.fieldbook37.pages[d.kind]="seen";
  return {...d,...fee,stars,hints:a.hints,flower:path.flower,promotion:rank(s)>old,
    rank:rank(s),milestone:drives(s)>before?drives(s):0};
}
// Score the remaining clearings from the gate back. A hint prefers
// fireweed, then a route that needs fewer whistles and fewer turns.
export function guidance(r) {
  const {def:d,path,a}=r;
  let scores=[0,0,0],choice;
  for(let i=d.path.length-1;i>=a.moves.length;i--) {
    const row=d.path[i],values=[];
    choice=[];
    for(let lane=0;lane<3;lane++) {
      let best=-Infinity,command=-1;
      for(const move of [1,0,2,4,3,5]) {
        const k=landing(row,lane,move);
        if(k<0) continue;
        const value=scores[k]+Number(row.cells[k]==="*")*100-Number(k!==lane)-
          Number((move>=3)!==(i===a.moves.length && a.gathered))*2;
        if(value>best) {best=value;command=move;}
      }
      values.push(best);
      choice.push(command);
    }
    scores=values;
  }
  const move=choice?.[path.lane]??-1;
  if(move<0) return "back";
  return (move>=3)!==a.gathered?"gather":"steer"+(move%3);
}
export function moveTo(r,i) {
  const {a,path,def}=r;
  return landing(def.path[a.moves.length],path.lane,i+(a.gathered?3:0));
}
function enter(r,phase) {
  r.phase=phase;r.phaseNonce++;r.phaseTime=0;
  r.tip="";r.tipTime=0;r.reveal="";
}
function setPose(p,x,z,rot,dt) {
  const dx=x-p.x,dz=z-p.z,dist=Math.hypot(dx,dz);
  const heading=dt && dist>.002?Math.atan2(dx,dz):rot;
  p.rot=dt?p.rot+wrap(heading-p.rot)*(1-Math.exp(-15*dt)):rot;
  p.speed=dt?dist/dt:0;
  if(p.distance!==undefined) p.distance+=dt?dist:0;
  p.x=x;p.z=z;
}
// Sample every moving body on the same trail at a different distance.
// Even a tight zigzag keeps the calves on the safe side of the log piles.
function track(r,u) {
  const lanes=r.path.lanes,n=Math.floor(u);
  if(n<0) return 0;
  if(n>=lanes.length-1) return placeX(lanes[lanes.length-1]);
  return placeX(lanes[n]+(lanes[n+1]-lanes[n])*ease((u-n-.1)/.8));
}
function walk(r,next,dt) {
  const phase=r.phase==="passage",t=r.phaseTime;
  const arrive=phase?t/2.39:1;
  const p=phase?next-1+ease((arrive-.16)/.72):next;
  const row=next-1;
  const x=track(r,p),z=placeZ(r.def,p);
  const close=phase?r.a.moves[row]>=3?1-ease((arrive-.35)/.6):0:r.a.gathered?1:0;
  r.spacing=dt?r.spacing+(close-r.spacing)*(1-Math.exp(-dt*14)):close;
  const side=phase?1-r.a.moves[row]%3:0;
  const pressure=phase?ease(arrive*4.73)*(1-ease((arrive-.51)*2.06)):0;
  setPose(r.target,x,z,Math.PI,dt);
  r.target.browse=!phase && Math.sin(r.elapsed*.63)>.51;
  for(let i=0;i<2;i++) {
    const calf=r.young[i];
    const f=(phase?row+ease((arrive-.195-.04*i)/.76):next)-(1.63+.37*i)/step;
    const sign=i?1:-1;
    const h=track(r,f)+sign*(.636-.069*r.spacing);
    setPose(calf,h,placeZ(r.def,f),Math.PI-sign*.16,dt);
    calf.browse=!phase && Math.sin(r.elapsed*1.67+3*i)>-.18;
  }
  const behind=(phase?row+ease((arrive-.21)/.79):next);
  const h=behind-4.65/step;
  setPose(r.hero,track(r,h),placeZ(r.def,h),Math.PI,dt);
  const dog=r.dog;
  // Keep clear of the rear calf even when a gust sends them past
  // the dog's flank. Iskra sweeps around the tail of the column.
  const q=behind-3.4/step;
  const mx=track(r,q)+pressure*side*1.026;
  const mz=placeZ(r.def,q);
  setPose(dog,mx,mz,Math.atan2(x-mx,z-mz),dt);
  dog.look=phase?0:.13*Math.sin(r.elapsed*1.92);dog.ears=phase||r.a.gathered?1:.42;
  dog.wag=phase?.9:.59;
}
// The whistle brings them around for a portrait. The gap and a
// short stretch of clear trail behind it stay inside the shot at any FOV.
function groupPhoto(r,dt) {
  const x=placeX(r.path.lane),z=placeZ(r.def,r.def.path.length);
  const sign=x>0?-1:1;
  const lane=track(r,r.def.path.length-3.4/step);
  const settling=r.phase==="arrival",t=settling?clamp(r.phaseTime/1.87):1;
  const by=(q,u,v,x,z,end,angle)=>{
    const f=ease(t/end);
    setPose(q,u+f*(x-u),v+f*(z-v),angle,dt);
    if(settling) q.speed=Math.max(q.speed,Math.sin(t*Math.PI)*.46);
  };
  by(r.target,x,z,x-.33*sign,z+.03,.62,sign*.59);
  r.target.browse=false;
  for(let i=0;i<2;i++) {
    const calf=r.young[i],offset=1.63+.37*i,left=i?1:-1,near=left===sign;
    by(calf,track(r,r.def.path.length-offset/step)+left*.636,z+offset,
      x+(near?.87:-1.04)*sign,z+(near?.75:1.64),near?.76:.85,near?-.48*sign:1.14*sign);
    calf.browse=false;
  }
  by(r.dog,lane,z+3.4,x+.32*sign,z+2.72,.75,sign*-2.16);
  r.dog.look=.14;r.dog.wag=.83;
}
function rest(r) {
  const n=r.a.moves.length;
  r.path=journey(r.def,r.a.moves);
  enter(r,n===r.def.path.length?"meadow":"herding");
  walk(r,n,0);
  if(r.phase==="meadow") groupPhoto(r,0);
  r.blocked=r.phase==="herding" && guidance(r)==="back";
}
export function startDrive(r,s) {
  r.footprints=[];r.trained=training(s);r.drift=0;
  r.young=[{},{}];
  r.dog={distance:0,show:true,carry:false,sniff:0};
  rest(r);
}
export function driveInput(r,id) {
  if(r.phase==="passage"||r.phase==="arrival"||r.phase==="finish") return false;
  const a=r.a,n=a.moves.length,row=r.def.path[n];
  if(id==="back" && n) {
    a.moves.pop();a.gathered=false;rest(r);r.signal="lamp";
    return true;
  }
  if(r.phase==="meadow") {
    if(id!=="keep") return false;
    enter(r,"finish");
    r.proof={id:a.id,task:"drive",route:a.moves.join(""),complete:true};
    r.signal="photo";r.flash=.31;
    return true;
  }
  if(id==="help") {
    const answer=guidance(r);
    if(answer===r.reveal) return false;
    a.hints=Math.min(99,a.hints+1);
    r.reveal=answer;r.phaseNonce++;r.tipTime=0;r.signal="raven";
    return true;
  }
  if(id==="gather" && row.wind) {
    a.gathered=!a.gathered;
    r.signal=a.gathered?"pipe":"lamp";
    enter(r,"herding");
    return true;
  }
  if(!/^steer[012]$/.test(id)) return false;
  const steer=Number(id[5]);
  const dest=moveTo(r,steer);
  if(dest<0) {
    r.tip=row.wind&&!a.gathered?"gust":"blocked";
    r.tipTime=2;r.phaseNonce++;r.signal="miss";
    return false;
  }
  a.moves.push(steer+(a.gathered?3:0));
  a.gathered=false;
  const flower=r.path.flower;
  r.path=journey(r.def,a.moves);
  r.plucked=!flower && r.path.flower;
  enter(r,"passage");
  r.signal="bark";
  if(r.calm) rest(r);
  return true;
}
export function tapDrive(r,x,z) {
  if(r.phase!=="herding"||!Number.isFinite(x+z)) return false;
  const next=r.a.moves.length+1;
  if(Math.abs(z-placeZ(r.def,next))>1.12) return false;
  const lane=Math.round(x/width)+1;
  if(lane<0||lane>2) return false;
  // A direct tap names a destination. It never silently spends a whistle.
  for(let i=0;i<3;i++) if(moveTo(r,i)===lane) return driveInput(r,"steer"+i);
  if(r.def.path[next-1].wind && !r.a.gathered) {
    r.tip="gust";r.tipTime=2;r.phaseNonce++;
  }
  return false;
}
export function tickDrive(r,dt) {
  const n=r.a.moves.length;
  const gust=r.def.path[n-Number(r.phase==="passage")]?.wind||0;
  if(!r.calm) r.drift=(r.drift+gust*dt*1.58)%15;
  if(r.phase==="arrival"||r.phase==="meadow") {
    groupPhoto(r,dt);
    if(r.phase==="arrival" && r.phaseTime>=1.87) rest(r);
    return;
  }
  if(r.phase!=="passage") {
    walk(r,n,dt);
    return;
  }
  if(r.phaseTime>=2.39) {
    if(n===r.def.path.length) {
      walk(r,n,0);enter(r,"arrival");r.signal="open";
    } else {
      rest(r);
      if(r.plucked) r.signal="open";
    }
  } else walk(r,n,dt);
}
