import {firstFlight,flightMission,flights,readFlight} from "./flight-state.js";
import {acceptsTrail,completed,rank,readMission,tracks} from "../trail-state.js";

export const airborne=r=>!!r?.def.flight && !r.a.mode;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const mod=(x,n)=>((x%n)+n)%n;
const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
export function launchFlight(g,key) {
  if(!acceptsTrail(g)) return false;
  const s=g.trailCareer;
  if(!s||s.outing||s.trips>=1e9) return false;
  const d=flightMission(s,key,completed(s));
  if(!d) return false;
  s.outing=readFlight({id:++s.trips},d,s.gear);
  return true;
}

export function flightFee(d,stars,best) {
  const fresh=!d.extra&&!best;
  const coins=fresh?22+d.n*6+stars*8:d.extra?55+8*stars:5+stars;
  const marks=fresh?3+stars:d.extra?2+stars:1+Math.max(0,stars-best);
  return {coins,marks};
}

export function landFlight(g,id,proof,harvest) {
  if(!acceptsTrail(g)) return null;
  const s=g.trailCareer,a=s?.outing,d=a&&readMission(s,g.peaceful);
  if(!d?.flight || !a.mode || a.id!==id || proof?.id!==id || !proof.complete ||
     proof.task!==d.task || !a.atHide || a.signs!==d.count) return null;
  const stars=1+Number(a.plume)+Number(!a.mistakes&&!a.misses&&!a.scares&&!a.unsteady&&!a.tips&&proof.precise);
  const index=d.key-firstFlight,old=rank(s),before=flights(s);
  const prize=flightFee(d,stars,s.flight.stars[index]||0);
  s.outing=null;
  if(d.extra) s.flight.round=Math.min(1e8,s.flight.round+1);
  else s.flight.stars[index]=Math.max(stars,s.flight.stars[index]);
  s.marks+=prize.marks;s.earned+=prize.coins;
  g.coins+=prize.coins;g.stats.earned+=prize.coins;g.stats.lastProgress=g.time;
  s.records[tracks.indexOf(d.kind)]++;
  if(d.task!=="hunt") s.sightings++;
  if(g.fieldbook37?.pages && g.fieldbook37.pages[d.kind]!=="seen")
    g.fieldbook37.pages[d.kind]=d.task==="hunt"?"hunt":"seen";
  const loot=d.task==="hunt"?harvest?.(d.kind):null;
  return {...d,...prize,stars,plume:a.plume,mistakes:a.mistakes+a.misses,hints:a.tips,
    loot,rank:rank(s),promotion:rank(s)>old,milestone:flights(s)>before?flights(s):0};
}

// The next clues are a fan on the ground. The bird can fly straight to
// a mark, turn to a tap anywhere on the ground, or follow a held key.
function scatter(seed) {
  // Adjacent outing ids and consecutive clearings must not follow a fixed lane.
  let value=Math.imul(seed^(seed>>>16),0x7feb352d);
  value=Math.imul(value^(value>>>15),0x846ca68b);
  return (value^(value>>>16))>>>0;
}
export function flightPlan(d,seed) {
  const i=tracks.indexOf(d.kind),plan=[];
  for(let j=0;j<d.count;j++) {
    const tag=scatter(seed+Math.imul(j+17*d.n,0x9e3779b9))%65536;
    let right=tag%3;
    if(j && right===plan[j-1].right && (d.count===2 || j>=2 && right===plan[j-2].right))
      right=(right+1+(tag>>4&1))%3;
    const rule=!j||!d.n?"kind":j===1 && d.n<4?"age":j===2 && d.n<4?"back":
      ["kind","age","back","mixed"][mod(j+d.n,4)];
    const z=(d.count-1-j)*5.17+1.81;
    const signs=Array.from({length:3},(_,k)=>{
      const t=mod(k-right,3);
      const other=tracks[(i+1+mod(tag+t*5,6))%7];
      return {x:(k-1)*(2.66+.084*mod(tag,4))+.19*Math.cos(tag*3.287+k*1.91),
        z:z+.62*Math.sin(tag*1.55+k*2.06),side:k,rule,correct:!t,
        old:rule==="age"?t>0:rule==="mixed"?t===1:rule==="back"&&t===1,
        back:rule==="back"?t>0:rule==="mixed"?t===2:rule==="age" && t===2,
        kind:t && rule==="kind"?other:d.kind};
    });
    const plume=j===Math.floor(d.count/2)?{x:plan[j-1].right===2 || plan[j-1].right===1 && tag%2?-1.69:1.69,z:z+3.32}:null;
    plan.push({signs,plume,right,z,rule});
  }
  return plan;
}
function phase(r,name) {
  r.phase=name;r.phaseNonce++;r.phaseTime=0;r.tipTime=0;
}
function pilot(r) {
  const b=r.bird;
  b.goal=null;
  b.bank=0;b.pitch=0;b.speed=0;b.turn=0;
  const j=r.a.signs,place=r.plan[j];
  r.clue=place||null;
  if(!place) {
    phase(r,"quarry");
    b.x=.03;b.z=-4.18;
    return;
  }
  phase(r,"soar");
  b.x=j?r.plan[j-1].signs[r.plan[j-1].right].x*.56:0;
  b.z=place.z+4.65;b.rot=0;
}
export function startFlight(r,peaceful) {
  r.quiet=true;
  r.peaceful=peaceful;
  r.plan=flightPlan(r.def,r.seed);
  r.footprints=r.plan.map(q=>q.signs);
  r.bird={x:0,z:0,rot:0,y:3.7,bank:0,pitch:0,cycle:0,speed:0,goal:null};
  r.windTime=0;
  pilot(r);
}

export function flightTap(r,x,z,mark=null) {
  if(r.phase!=="soar" || !Number.isFinite(x+z)) return false;
  const row=r.clue;
  if(!mark) {
    if(row.plume&&!r.a.plume&&Math.hypot(row.plume.x-x,row.plume.z-z)<1.04) mark=row.plume;
    else mark=row.signs.find(m=>Math.hypot(m.x-x,m.z-z)<1.08);
  }
  r.bird.goal=mark||{x:clamp(x,-4.45,4.45),z:clamp(z,row.z-1.37,row.z+5.42)};
  r.tipTime=0;
  if(r.calm && mark) {
    r.bird.x=mark.x;r.bird.z=mark.z;
    inspect(r,mark);
  }
  return true;
}
function inspect(r,p) {
  const b=r.bird,a=r.a;
  b.goal=null;
  if(p===r.clue.plume && !a.plume) {
    a.plume=true;
    r.signal="open";r.tip="plume";r.tipTime=1.74;r.phaseNonce++;
  } else if(r.clue.signs.includes(p)) {
    if(!p.correct) {
      a.mistakes=Math.min(99,a.mistakes+1);
      r.signal="miss";r.tip=p.old?"old":p.back?"back":"wrong";
      r.tipTime=2.35;r.wrong=p.side;r.phaseNonce++;
      return;
    }
    a.signs++;a.revealed=false;
    r.signal=a.signs===r.def.count?"caw":"print";phase(r,"swoop");
    b.fromX=b.x;b.fromZ=b.z;b.fromY=b.y;
    if(r.calm) pilot(r);
  }
}
export function commandBird(r,id) {
  if(!airborne(r)) return false;
  if(r.phase==="quarry") {
    if(id!=="look" && (id!=="hunt" || r.peaceful)) return false;
    r.a.mode=id;r.def.task=id;
    r.optics=id==="hunt"?r.rifle:0;
    r.signal="hide";r.target.browse=false;r.bird=null;phase(r,"approach");
    return true;
  }
  if(r.phase!=="soar") return false;
  const a=r.a,c=r.clue;
  if(id==="help" && !a.revealed) {
    a.revealed=true;a.tips++;r.phaseNonce++;r.signal="raven";r.tipTime=0;
    return true;
  }
  const mark=id==="plume" && !a.plume?c.plume:/^trace[0-2]$/.test(id)?c.signs[Number(id[5])]:null;
  if(!mark) return false;
  return flightTap(r,mark.x,mark.z,mark);
}
export function tickFlight(r,dt,axis) {
  if(r.phase==="quarry") {
    r.target.browse=true;
    r.target.rot=1.22;
    return;
  }
  const b=r.bird,c=r.clue;
  if(r.phase==="swoop") {
    const u=Math.min(1,r.phaseTime/1.27),t=u*u*(3-2*u);
    const next=r.plan[r.a.signs];
    b.x=b.fromX*(1-(next?.44:.86)*t);
    if(!next) {
      r.target.browse=true;r.target.rot=1.22;
      // Peel away from the centre as the camera closes on the animal.
      const side=b.fromX>0?1:-1;
      b.x+=side*4.7*t*t;
      b.rot=wrap(b.rot+wrap(-side*1.08-b.rot)*dt*t*5);
    }
    b.z=b.fromZ+((next?next.z+4.65:-4.18)-b.fromZ)*t;
    b.y=b.fromY+(3.72-b.fromY)*t-.48*Math.sin(u*Math.PI);
    b.rot*=Math.exp(-dt*(next?4.38:1.24));b.bank=(next?-.33:b.x>0?-.49:.49)*Math.sin(u*Math.PI);
    b.pitch=.19*Math.sin(u*2*Math.PI-.9);b.cycle+=dt*11.34;
    if(u>=1) pilot(r);
    return;
  }
  if(r.phase!=="soar") return;
  const manual=axis && Number.isFinite(axis.x+axis.y) && (axis.x||axis.y);
  if(manual) b.goal=null;
  const p=b.goal;
  const x=manual?axis.x:p?p.x-b.x:0,z=manual?-axis.y:p?p.z-b.z:0;
  const len=Math.hypot(x,z),flying=len>.03;
  const speed=4.46+r.gear.raven*.34;
  const step=Math.min(len,dt*speed);
  if(flying) {
    b.x=clamp(b.x+x/len*step,-4.45,4.45);
    b.z=clamp(b.z+z/len*step,c.z-1.41,c.z+5.42);
  }
  const yaw=flying?Math.atan2(-x,-z):0;
  const turn=wrap(yaw-b.rot);
  b.rot+=turn*Math.min(1,dt*9.45);
  b.speed+=((flying?1:0)-b.speed)*Math.min(1,dt*7);
  b.bank+=(-clamp(turn,-.683,.683)-b.bank)*Math.min(1,dt*8);
  b.pitch+=((flying?-.13:.064)-b.pitch)*Math.min(1,dt*4.7);
  b.cycle+=dt*(9.8-4.8*b.speed);
  const landing=p && (p===c.plume||c.signs.includes(p));
  const y=landing?.97+Math.min(1,len/3.1)*2.67:3.71;
  b.y+=(y-b.y)*Math.min(1,dt*6.61);
  if(p && len<=step+.035) inspect(r,p);
  else if(manual && !r.tipTime) {
    if(c.plume && !r.a.plume && Math.hypot(c.plume.x-b.x,c.plume.z-b.z)<.58) inspect(r,c.plume);
    else for(const pt of c.signs) if(Math.hypot(pt.x-b.x,pt.z-b.z)<.49) {inspect(r,pt);break;}
  }
}
