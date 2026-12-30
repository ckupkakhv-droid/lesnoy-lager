import {airborne,startFlight,tickFlight,flightTap} from "./flight.js";
import {startDrive,tickDrive,tapDrive} from "./herd.js";
import {nights} from "./watch-state.js";
import {startWatch,tickWatch,watchTap} from "./watch.js";
import {training,dogGuides} from "./search-state.js";
import {followDog,heel,startHunt,sniffStep,scentTap} from "./nose.js";
// Field simulation has no DOM, audio, random timer or display-size inputs.
// Z decreases from the camp cairn to the lookout. Saving at a fork or a
// hide is enough to reconstruct the exact trail, even on another device.
import {beginPatrol,patrolTick,scout} from "./patrol.js";
import {signCount,readMission,tracks} from "../trail-state.js";

export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const smooth=t=>(t=clamp(t),t*t*(3-2*t));
export const distance=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z);
export const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const hash=(x,y)=>{const a=Math.sin(x*52.743+y*98.371)*47002;return a-Math.floor(a);};
export const lastZ=-7.65;
export const stepZ=6.9;
export const hideZ=-2.16;
export const coverX=3.12;
export const aids=s=>1+Number(nights(s)>=3)+Math.min(2,s.gear.raven)+Number(dogGuides(s)&&training(s)===3);
export const fieldCount=signCount;
const sideOf=n=>n<0?-1:n>0?1:0;
const orders={hunt:"sight",look:"sight",rescue:"snare",call:"echo"};

export function printPair(run,index) {
  const d=run.def,seed=run.seed;
  const z=(signCount(d)-1-index)*stepZ+3.89;
  const first=d.key===0;
  const pos=tracks.indexOf(d.kind);
  const decoy=tracks[(pos+1+(seed*13+index*5)%6)%7];
  const rule=first || index===0?"kind":index===1?"age":"heading";
  const fresh=(seed*9+(seed%13)*7+index*17)%5>=2?1:-1;
  return [-1,1].map(side=>({
    x:side*(2.24+.32*hash(index+4,seed)),z,side,rule,
    kind:rule==="kind" && side!==fresh?decoy:d.kind,
    old:rule==="age" && side!==fresh,back:rule==="heading" && side!==fresh,
    correct:side===fresh
  }));
}

export function approach(run) {
  const actors=run.def.level;
  const wind=run.wind;
  const rock=run.def.biome===2;
  const deep=actors>=2;
  const blocked=wind>0?-1:1;
  return [-1,0,1].map(side=>{
    const ground=!side?(deep?"sticks":"moss"):side===blocked?(rock?"scree":"sticks"):"moss";
    const risk=side===blocked?2:side===0?1:0;
    return {x:side*coverX,z:hideZ+(side?0:1.04),side,ground,risk};
  });
}
export function callNotes(run) {
  const count=run.def.level>=3?4:3;
  return Array.from({length:count},(_,i)=>(Math.floor(hash(run.seed+i,13)*3)+i)%3);
}
export function knotOrder(run,index) {
  return index===0?run.seed%3:(run.seed+1+(run.seed%2))%3;
}
export function startRun(s,peaceful=false,calm=false) {
  const a=s.outing,def=readMission(s,peaceful);
  if(!a || !def) return null;
  const n=signCount(def),seed=def.key*61+13*a.id+17;
  const x=a.atHide?a.side*coverX:0;
  const z=a.atHide?hideZ+(a.side?0:1.04):def.flight?4.31:(n-(a.signs||0))*stepZ+1.79;
  const run={
    a,def,hut:s.hut,gear:s.gear,seed,calm,skill:nights(s),phase:a.atHide?"hide":a.signs===n?"approach":"track",
    hero:{x,z,rot:Math.PI,speed:0},target:{x:0,z:lastZ,rot:Math.PI/2,speed:0},
    goal:null,noise:0,wind:seed%7<3?-1:1,windTime:0,quiet:a.signs===n&&def.key<=1,
    assist:false,elapsed:0,phaseTime:0,phaseNonce:0,tip:"",tipTime:0,
    slip:0,combo:0,misses:0,breath:false,pulse:0,flash:0,echoAt:0,
    callStart:-1,clock:0,signal:"",hintPoint:null,
    precise:true,
    proof:null
  };
  run.precise=!a.unsteady;
  if(def.flight) {
    run.covers=approach(run);
    run.footprints=[];
    if(!a.mode) startFlight(run,peaceful);
    else run.quiet=true;
    return run;
  }
  if(def.herd) {startDrive(run,s);return run;}
  if(def.watch) {startWatch(run,s);return run;}
  if(def.patrol) {beginPatrol(run,s);return run;}
  if(def.search) {startHunt(run,s);return run;}
  followDog(run,s);
  run.pair=printPair(run,Math.min(a.signs,n-1));
  run.covers=approach(run);
  run.notes=callNotes(run);
  run.footprints=buildForks(run);
  return run;
}
function buildForks(run) {
  return Array.from({length:signCount(run.def)},(_,i)=>printPair(run,i));
}

function goPhase(r,p) {
  r.phase=p;
  r.phaseTime=0;r.phaseNonce++;
  r.hero.speed=0;r.goal=null;r.assist=false;
  r.tip="";r.tipTime=0;r.hintPoint=null;
}
function note(r,key,time=2.3) {r.tip=key;r.tipTime=time;}
function miss(r,msg) {
  r.a.misses=Math.min(99,r.a.misses+1);
  if(r.phase==="sight") {r.precise=false;r.a.unsteady=true;}
  r.misses++;
  note(r,msg);
  r.signal="miss";
}
export function help(r,s) {
  if(!r || r.assist || !["track","approach"].includes(r.phase) || r.a.assist>=aids(s)) return false;
  r.assist=true;r.a.assist++;
  r.signal=r.dog && r.phase==="track"?"bark":"raven";
  note(r,r.dog && r.phase==="track"?"point":r.gear.raven?"bird":"scent");
  return true;
}
export function markPoint(r) {
  if(r.phase==="track") return r.pair.find(p=>p.correct);
  if(r.phase==="approach") return r.covers.find(p=>p.risk===0);
  return null;
}
export function walkTo(r,x,z,choice=null) {
  if(airborne(r)) return flightTap(r,x,z);
  if(r?.def.herd) return tapDrive(r,x,z);
  if(r?.def.watch) return watchTap(r,x,z);
  if(r?.def.search) return scentTap(r,x,z);
  if(r?.def.patrol) return scout(r,x,z);
  if(!r || !["track","approach"].includes(r.phase) || !Number.isFinite(x+z)) return false;
  const low=r.phase==="track"?r.pair[0].z-.44:hideZ-.38;
  const high=r.phase==="track"?r.pair[0].z+stepZ+.37:6.14;
  r.goal={x:clamp(x,-4.21,4.21),z:clamp(z,low,high),choice};
  r.tipTime=0;
  return true;
}
export function choose(r,side) {
  if(!r || ![-1,0,1].includes(side)) return false;
  const p=(r.phase==="track"?r.pair:r.phase==="approach"?r.covers:[]).find(p=>p.side===side);
  return !!p && walkTo(r,p.x,p.z,p);
}

export function whistle(r) {
  if(!r?.gear.pipe || r.a.lured || !["approach","hide","sight"].includes(r.phase)) return false;
  r.a.lured=true;
  r.noise=Math.max(0,r.noise-.46-.09*r.gear.pipe);
  r.signal="pipe";
  note(r,"lure");
  return true;
}
export function takeCover(r) {
  if(r.phase!=="hide") return false;
  goPhase(r,orders[r.def.task]);
  r.clock=0;r.breath=false;r.combo=0;
  if(r.phase==="echo" && r.a.calls || r.phase==="snare" && r.a.snags===2) goPhase(r,"sight");
  if(r.phase==="echo") playEcho(r);
  return true;
}
export function playEcho(r) {
  if(r.phase!=="echo") return false;
  r.combo=0;
  r.callStart=r.phaseTime+.25;
  r.echoAt=-1;
  r.tipTime=0;
  return true;
}
export function currentEcho(r) {
  if(r.callStart===-1) return -1;
  const t=(r.phaseTime-r.callStart)/.79;
  const i=Math.floor(t);
  return i>=0 && i<r.notes.length && t-i<.74 ? i:-1;
}
export function answer(r,index) {
  if(!Number.isInteger(index)||index<0||index>2) return false;
  if(r.phase==="echo") {
    if(r.callStart>=0) return false;
    if(index!==r.notes[r.combo]) {
      r.combo=0;miss(r,"echo");return true;
    }
    r.signal="note"+index;
    r.combo++;
    if(r.combo===r.notes.length) {
      r.a.calls=1;goPhase(r,"sight");note(r,"called");
    }
    return true;
  }
  if(r.phase==="snare") {
    if(knotOrder(r,r.a.snags)!==index) {miss(r,"knot");return true;}
    r.a.snags++;r.signal="knot";
    if(r.a.snags===2) {goPhase(r,"sight");note(r,"free");}
    else {note(r,"one");r.phaseNonce++;}
    return true;
  }
  return false;
}

function alarm(r) {
  r.a.scares=Math.min(99,r.a.scares+1);r.a.atHide=false;
  r.a.calls=0;r.a.snags=0;
  r.precise=false;
  goPhase(r,"flight");
  r.quiet=true;r.signal="alert";r.noise=1;
}
function arrive(r,p) {
  if(r.phase==="track") {
    if(!p.correct) {
      miss(r,p.rule);
      r.hintPoint=p;
      return;
    }
    r.a.signs++;r.signal="print";
    const next=r.a.signs<signCount(r.def);
    goPhase(r,next?"track":"approach");
    if(next) r.pair=r.footprints[r.a.signs];
    else if(r.def.key<2) r.quiet=true;
    note(r,next?"trail":"there",1.65);
    r.hero.rot=Math.PI;
  } else {
    const cover=r.covers.find(c=>c.side===p.side);
    if(!r.a.lured && !r.quiet && cover.risk===2 && r.gear.cloak===0 && r.def.key!==0) {
      alarm(r);return;
    }
    r.a.side=p.side;r.a.atHide=true;r.signal="hide";
    goPhase(r,"hide");
    if(cover.risk===2 && !r.a.lured) {r.noise=Math.max(.56,r.noise);note(r,"risky");}
    else if(cover.risk===0) {r.noise=Math.min(.13,r.noise);note(r,"perfect");}
  }
}

export function aimWidth(r) {
  return clamp(.206-r.def.level*.014+.033*r.gear.glass+Math.max(0,(r.optics||0)-1)*.018+(r.a.lured?.03+.015*r.gear.pipe:0)+
    (r.breath?.058:0)+Math.min(.075,r.misses*.025),.13,.345);
}
// A steady hand enlarges the release window at the expense of a short
// build-up. Reduced motion uses a static set of selectable viewfinders.
const aimRate=r=>1.68+.21*r.def.level;
export function aimMeter(r) {
  if(r.calm) return .5;
  return .5+.5*Math.sin(r.clock*aimRate(r)-1.46);
}
export function frameCell(r) {
  return (r.seed*7+Math.floor(r.a.id/3))%3;
}
export function aimReset(r) {
  if(r.phase!=="sight" || r.calm || r.breath) return false;
  r.breath=true;
  r.pulse=2.42+r.gear.glass*.46;
  // A single controlled exhale. Ease into the next centre crossing, hold
  // briefly, then let the sight drift again. The player still fires.
  const rate=aimRate(r),angle=r.clock*rate-1.46;
  const target=Math.ceil((angle-.30)/Math.PI)*Math.PI;
  const gap=target-angle;
  r.settleAt=(target+1.46)/rate;
  r.settleIn=Math.max(.13,Math.min(1.39,Math.abs(gap)/rate*1.42));
  r.holdFor=.54+.093*r.gear.glass;
  r.signal="steady";
  return true;
}
function breathe(r,dt) {
  if(!r.breath) {r.clock+=dt;return;}
  const elapsed=Math.min(dt,r.pulse);
  let remaining=elapsed;
  if(r.settleIn>0) {
    const step=Math.min(remaining,r.settleIn),weight=step/r.settleIn;
    r.clock+=(r.settleAt-r.clock)*weight*(2-weight);
    r.settleIn-=step;remaining-=step;
  }
  if(remaining>0 && r.holdFor>0) {
    const hold=Math.min(remaining,r.holdFor);
    r.holdFor-=hold;remaining-=hold;
  }
  r.clock+=remaining*.38+(dt-elapsed);
  r.pulse-=elapsed;
  if(!r.pulse) r.breath=false;
}

// The simulation can tick between displayed frames. A release uses the
// aim that was visible on contact, including optics and breath at the time.
export function aimFrame(r,frame={}) {
  frame.meter=aimMeter(r);frame.width=aimWidth(r);frame.steady=r.breath;
  frame.trip=r.a.id;frame.phase=r.phaseNonce;frame.shot=r.misses;
  return frame;
}
export function aimHit(r,index=-1,frame=null) {
  if(r.phase!=="sight" || r.phaseTime<.26 || r.slip>0) return false;
  if(frame && (frame.trip!==r.a.id || frame.phase!==r.phaseNonce || frame.shot!==r.misses)) return false;
  const error=Math.abs((frame?frame.meter:aimMeter(r))-.5);
  const width=frame?frame.width:aimWidth(r);
  const good=r.calm?index===frameCell(r):error<=width;
  if(!good) {
    miss(r,r.calm?"frame":"early");
    r.slip=.52;
    r.noise+=.246;
    if(r.noise>=1) alarm(r);
    return true;
  }
  r.precise=r.precise && (r.calm || error<=width*.74 || (frame?frame.steady:r.breath));
  r.flash=.22;r.signal=r.def.task==="hunt"?"fire":"photo";
  goPhase(r,"finish");
  r.proof={task:r.def.task,id:r.a.id,complete:true,precise:r.precise};
  return true;
}

export function tickField(r,dt,input) {
  if(!r || !Number.isFinite(dt) || dt<=0 || dt>.26) return;
  r.elapsed+=dt;r.phaseTime+=dt;
  r.tipTime=Math.max(0,r.tipTime-dt);
  r.slip=Math.max(0,r.slip-dt);
  r.flash=Math.max(0,r.flash-dt);
  if(r.phase==="finish") return;
  if(airborne(r)) return tickFlight(r,dt,input);
  if(r.def.herd) return tickDrive(r,dt);
  if(r.def.watch) return tickWatch(r,dt);
  if(r.def.patrol) return patrolTick(r,dt,input);
  if(r.def.search) return sniffStep(r,dt);
  if(r.phase==="flight") {
    if(r.phaseTime>=2.06) {
      goPhase(r,"approach");
      r.noise=0;r.hero.z=4.4;r.hero.x=0;
      note(r,"back");
    }
  } else if(r.phase==="track" || r.phase==="approach") {
    const hero=r.hero;
    const manual=!!input && Math.hypot(input.x,input.y)>.03;
    if(manual) r.goal=null;
    const dx=manual?input.x:r.goal?r.goal.x-hero.x:0,dz=manual?-input.y:r.goal?r.goal.z-hero.z:0;
    const len=Math.hypot(dx,dz);
    const pace=r.phase==="approach" && r.quiet?1.39+.119*r.gear.boots:3.74+.12*r.gear.boots;
    const step=Math.min(len,dt*pace);
    const speed=step/dt;
    hero.speed=speed;
    if(len>.001) {
      const bound=r.phase==="track"?r.pair[0].z:hideZ;
      hero.x=clamp(hero.x+dx*step/len,-4.21,4.21);
      hero.z=clamp(hero.z+dz*step/len,bound-.49,bound+(r.phase==="track"?stepZ+.4:8.33));
      hero.rot+=wrap(Math.atan2(dx,dz)-hero.rot)*Math.min(1,14*dt);
    }
    const arrived=r.goal && len<=step+.052;
    const choice=arrived?r.goal.choice:null;
    if(arrived) r.goal=null;
    if(r.phase==="approach") {
      const t=sideOf(hero.x);
      const risk=t===-r.wind && Math.abs(hero.x)>.84?2:Math.abs(hero.x)<.84?1:0;
      if(r.def.level>=2 && !r.calm) {
        r.windTime+=dt;
        if(r.windTime>8.9-r.def.level*.37 && hero.z>.23) {
          r.windTime=0;r.wind*=-1;r.covers=approach(r);
          r.signal="wind";note(r,"turn",1.27);
        }
      }
      const sound=r.quiet?.19:1;
      const wind=.47+.61*risk;
      const weather=r.def.biome===1?.71:r.def.biome===3?1.28:1;
      const shield=(1-.112*r.gear.cloak-.091*r.gear.boots)*(r.trained>=2?.83:1)*(r.skill>=9?.88:1);
      if(hero.z<3.41 && speed>.05) {
        const rate=sound*wind*weather*shield*(r.a.lured?.39:1)*(.081+.014*r.def.level);
        r.noise+=rate*step;
      } else r.noise=Math.max(0,r.noise-dt*.17);
      if(r.noise>=1) alarm(r);
    }
    if(choice && r.phase!=="flight") arrive(r,choice);
    if(!manual && arrived && !choice) {
      const match=(r.phase==="track"?r.pair:r.phase==="approach"?r.covers:[]).find(p=>distance(hero,p)<.64);
      if(match) arrive(r,match);
    }
    if(manual) {
      const next=r.phase==="track"?r.pair:r.phase==="approach"?r.covers:[];
      const p=next.find(point=>distance(hero,point)<.33);
      if(p && p!==r.hintPoint) arrive(r,p);
      else if(!p) r.hintPoint=null;
    }
  } else {
    r.hero.speed=0;
    r.hero.rot+=wrap(Math.atan2(r.target.x-r.hero.x,r.target.z-r.hero.z)-r.hero.rot)*Math.min(1,11*dt);
    if(r.phase!=="sight") r.noise=Math.max(0,r.noise-.07*dt);
    if(r.phase==="echo") {
      const at=currentEcho(r);
      if(at>=0 && at!==r.echoAt) r.signal="note"+r.notes[at];
      r.echoAt=at;
      if(r.callStart>=0 && r.phaseTime-r.callStart>=r.notes.length*.79) r.callStart=-1;
    }
    if(r.phase==="sight") breathe(r,dt);
  }
  if(r.dog) heel(r,dt);
  const fox=r.def.kind==="fox" || r.def.kind==="hare";
  const target=r.target,go=r.phase==="flight";
  const focus=r.phase==="hide"||r.phase==="sight"||r.phase==="echo"||r.phase==="snare";
  const time=r.elapsed*(r.calm?.21:fox?1.55:1);
  // Walk on a short crosswind traverse, then stand and listen or graze.
  // Stop before reversing. A snared animal stays put until both knots open.
  const stuck=r.def.task==="rescue" && r.a.snags<2;
  const wide=focus?.67:1.68;
  const pulse=Math.sin(time*.49+.1);
  const bearing=Math.cos(time*.49+.1);
  const path=2*smooth(.5+pulse*.78)-1;
  const next=go?6*Math.sign(target.x||1):stuck?0:path*wide;
  const z=lastZ+(stuck?0:Math.sin(time*.49+.3)*.17)+(r.a.lured||r.a.calls?1.18:0)-(go?3.6:0);
  const oldX=target.x,oldZ=target.z;
  const max=dt*(go?6.6:focus?.84:1.64);
  target.x+=clamp(next-target.x,-max,max);target.z+=clamp(z-target.z,-max,max);
  target.speed=Math.hypot(target.x-oldX,target.z-oldZ)/dt;
  const pause=Math.abs(pulse)>.64 && !stuck && !go && !r.a.calls;
  target.browse=pause && target.speed<.12;
  const yaw=go?Math.atan2(next-oldX,z-oldZ):stuck?1.19:
    Math.sign(bearing)*(1.43-.29*smooth((Math.abs(pulse)-.4)*2.1));
  target.rot+=wrap(yaw-target.rot)*Math.min(1,dt*3.86);
}
