// Train and use the same four-footed companion in the existing reserve.
// +Z faces the hunter. Progress is saved at each scent post and on pickup.
// Pure simulation: the input, field art and save reader all take their
// bearings from the same immutable search line.
import {dogGuides,training,firstSearch} from "./search-state.js";

const turn=a=>Math.atan2(Math.sin(a),Math.cos(a));
const yaw=(x,z)=>Math.atan2(x,z);
const side=.76;
const step=5.32;
const start=3.11;
const lane=2.18;
const far=(d,n)=>start+(d.steps-1-n)*step;

export function scentLine(d) {
  const i=d.key-firstSearch;
  const seed=(((d.item+3)*839+13*d.key)^(d.round||0)*25367)>>>0;
  const list=[];
  for(let j=0;j<d.steps;j++) {
    const key=(Math.imul(seed+811*(j+1),2654435761)^(seed>>4))>>>0;
    const wind=d.biome===0?0:(key>>4&1)?1:-1;
    const options=i===0?[-1,1]:[-1,0,1];
    const index=i===0?1:(Math.floor(key/73)+j)%3;
    let right=options[index];
    if(j && right===list.at(-1).right) right=options[(index+1+(key&1))%3];
    const z=far(d,j);
    const xs=options.map(s=>({x:s*lane,z,side:s}));
    // On the pass and in winter a stale scent may draw the dog away
    // during the sweep. The final stance always points to the right spot.
    list.push({z,wind,xs,right,decoy:d.biome>1 && j>0 && ((key&4)>0 || j===d.steps-1),
      falseSide:right===0?wind:-right});
  }
  return list;
}

function span(r,x,z) {
  r.phase=x;r.phaseTime=0;r.phaseNonce++;
  r.goal=null;r.assist=false;r.tipTime=0;
  r.hero.speed=0;
  if(z) r.signal=z;
}
function scentDog(x,z,rot) {
  return {x,z,rot,speed:0,distance:0,sniff:0,carry:false,ears:0,wag:.26,show:true,look:0};
}

export function followDog(r,s) {
  if(!dogGuides(s) || r.def.patrol) return;
  r.dog=scentDog(r.hero.x+side,r.hero.z+.25,Math.PI);
  r.trained=training(s);
}

function walk(p,x,z,dt,pace,face,rate=11) {
  const dx=x-p.x,dz=z-p.z;
  const len=Math.hypot(dx,dz);
  const delta=Math.min(len,dt*pace);
  const heading=len>.061?yaw(dx,dz):face;
  if(len>1e-5) {p.x+=dx*delta/len;p.z+=dz*delta/len;}
  if(heading!==undefined) p.rot+=turn(heading-p.rot)*Math.min(1,rate*dt);
  p.speed=dt>0?delta/dt:0;
  if("distance" in p) p.distance+=delta;
  return len<=delta+.025;
}

export function heel(r,dt) {
  const p=r.dog;
  if(!p || r.def.search) return;
  const h=r.hero,tracking=r.phase==="track",hint=tracking && r.assist;
  // Stay one pace behind in cover. The same dolly that hides the
  // hunter will take the dog out of frame, without a pop by the hide.
  const show=tracking || r.phase==="approach" || r.phase==="hide";
  const goal=hint?r.pair.find(q=>q.correct):null;
  const x=hint?goal.x*.79:h.x+side*(h.x>2.89?-1:1);
  const z=hint?goal.z+1.29:h.z+(tracking?.32:.89);
  if(!p.show && show) {p.x=x;p.z=z;p.rot=h.rot;}
  p.show=show;
  if(!show) return;
  const here=walk(p,x,z,dt,hint?4.7:Math.max(2.9,h.speed+.56),hint?Math.PI:h.rot);
  p.sniff=tracking && !here?.62:0;
  p.wag=hint?.74:.3;
  p.ears=hint?1:0;
}

export function startHunt(r,s) {
  r.trained=training(s);
  const {a,def:d}=r;
  r.posts=scentLine(d);r.footprints=[];
  const n=Math.min(a.found,d.steps-1);
  const fork=r.fork=r.posts[n];
  const prev=r.posts[n-1];
  const x=a.carrying?0:prev?prev.right*lane:0;
  const z=a.carrying?start+2.58:fork.z+step+.77;
  r.hero.x=x;r.hero.z=z;r.hero.rot=a.carrying?.79:Math.PI;
  r.wind=fork.wind;
  r.phase=a.delivered?"give":a.carrying?"fetch":"nose";
  r.dog=a.carrying?scentDog(a.delivered?.87:fork.right*lane,
    a.delivered?z+.52:fork.z+.78,a.delivered?-1.89:yaw(-x-fork.right*lane,1.8)):
    scentDog(x>1?x-side:x+side,z-.14,x>1?1.39:-1.39);
  if(!a.carrying) r.hero.rot=yaw(r.dog.x-x,r.dog.z-z);
  r.dog.carry=a.carrying;
  r.mark=0;
}

export function dispatchDog(r,action) {
  if(!r?.def?.search || r.phase==="finish") return false;
  const a=r.a;
  if(action==="sniff" && r.phase==="nose") {
    span(r,"range","steady");
    return true;
  }
  if(action==="restart" && r.phase==="mark") {
    span(r,"range");return true;
  }
  if(action==="help" && r.phase==="mark" && !r.assist) {
    r.assist=true;
    a.help=Math.min(9,a.help+1);
    r.signal="raven";return true;
  }
  if(action==="recall" && r.phase==="fetch") {
    span(r,"returnDog","steady");
    return true;
  }
  if(action==="accept" && r.phase==="give" && a.delivered) {
    span(r,"finish","print");
    r.proof={task:"search",id:a.id,complete:true};
    r.dog.carry=false;r.dog.wag=1;
    r.hero.rot=1.06;
    return true;
  }
  if(r.phase!=="mark" || !Number.isInteger(action)) return false;
  const node=r.fork.xs.find(q=>q.side===action);
  if(!node) return false;
  r.mark=action;
  if(action!==r.fork.right) {
    a.misses=Math.min(99,a.misses+1);
    span(r,"cold","miss");
    return true;
  }
  span(r,"pursuit","print");
  return true;
}

export function scentTap(r,x,z) {
  if(!r?.def?.search || !Number.isFinite(x+z)) return false;
  if(r.phase==="mark") {
    for(const p of r.fork.xs) if(Math.hypot(x-p.x,z-p.z)<.98) return dispatchDog(r,p.side);
  }
  return false;
}

// A crosswind bends the approach. At the standoff distance the dog faces
// the original source of the scent. Never move a marker during the choice.
export function sniffStep(r,dt) {
  const {dog:p,hero:h,fork:f,phase,a}=r;
  const focus=f.right*lane;
  const seek=f.z+2.03;
  const t=r.phaseTime,lean=turn(yaw(focus,-2.03)-Math.PI);
  const aim=Math.PI+lean;
  p.look=0;
  const pace=r.calm?6:4.37;
  if(phase==="nose") {
    p.sniff=.22;p.ears=1;p.wag=.62;
    p.rot+=turn(yaw(h.x-p.x,h.z-p.z)-p.rot)*Math.min(1,dt*3);
    h.rot+=turn(yaw(p.x-h.x,p.z-h.z)-h.rot)*Math.min(1,dt*5);
    return;
  }
  if(phase==="range") {
    const bend=r.calm?0:f.decoy?f.falseSide*1.31:f.wind*.92;
    const pass=(!r.calm && t<.82);
    const arrive=walk(p,pass?bend:0,pass?seek+.59:seek,dt,pace,pass?Math.PI:aim,9.6);
    p.sniff=.92;
    p.ears=.21;
    p.wag=.27;
    h.rot+=turn(yaw(p.x-h.x,p.z-h.z)-h.rot)*Math.min(1,dt*7);
    if(!pass && arrive && Math.abs(turn(p.rot-aim))<.081) {
      span(r,"mark","bark");
      p.rot=aim;p.ears=1;p.sniff=0;p.wag=.083;
    }
    return;
  }
  if(phase==="mark") {
    p.speed=0;
    p.rot=aim;p.sniff=0;p.wag=.083;p.ears=1;
    p.look=r.calm?0:Math.sin(t*1.37)*.044;
    return;
  }
  if(phase==="cold") {
    const turnBack=t>.48;
    p.sniff=turnBack?.11:1;
    p.ears=0;
    p.wag=.3;
    if(walk(p,turnBack?0:r.mark*.93,turnBack?seek:seek-.64,dt,3.6,turnBack?aim:Math.PI) && turnBack) {
      span(r,"mark","bark");p.rot=aim;
    }
    return;
  }
  if(phase==="pursuit") {
    const last=a.found===r.def.steps-1;
    const offset=last?0:focus>0?-side:side;
    const arrival=walk(p,focus+offset,f.z+(last?.78:.63),dt,pace,Math.PI);
    p.wag=.36;
    p.sniff=arrival?1:.12;
    // Make room at the destination. The last item must return to hand,
    // so the hunter stops and calls the dog back from the final deposit.
    const targetX=last?0:focus, targetZ=f.z+(last?2.58:.77);
    const close=walk(h,targetX,targetZ,dt,3.72,Math.PI);
    if(!arrival || !close || t<.92) return;
    a.found++;
    if(last) {
      a.carrying=true;p.carry=true;p.sniff=0;
      span(r,"fetch","bark");
    } else {
      r.fork=r.posts[a.found];
      r.wind=r.fork.wind;
      span(r,"nose","hide");
    }
    return;
  }
  if(phase==="fetch") {
    p.speed=0;p.sniff=0;p.ears=1;p.wag=.8;
    p.rot+=turn(yaw(h.x-p.x,h.z-p.z)-p.rot)*Math.min(1,dt*7);
    h.rot+=turn(yaw(p.x-h.x,p.z-h.z)-h.rot)*Math.min(1,dt*6);
    return;
  }
  if(phase==="returnDog") {
    p.sniff=0;p.wag=.86;
    const arrive=walk(p,h.x+.87,h.z+.52,dt,pace,-1.89);
    h.rot+=turn(1.03-h.rot)*Math.min(1,dt*6);
    if(arrive && t>.63 && Math.abs(turn(p.rot+1.89))<.07) {
      a.delivered=true;
      span(r,"give","bark");
    }
  }
  if(phase==="give") {
    p.speed=0;p.wag=.87;p.ears=1;p.sniff=0;
    h.rot+=turn(1.03-h.rot)*Math.min(1,dt*7);
  }
}
