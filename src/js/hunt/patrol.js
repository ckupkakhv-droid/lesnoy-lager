import {crossing,surveyCount} from "./hut-state.js";

const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
const zoomByKind={hare:3,fox:3,wolf:2,boar:2,deer:2,moose:1,bull:1};
const delay=.24;
export function beginPatrol(r,s) {
  const pattern=crossing(s.hut,r.def),a=r.a;
  r.hut=s.hut;
  r.sites=pattern.sites;
  r.rightSite=pattern.target;
  r.phase=a.installed?"post":a.mask===7?"choose":"survey";
  r.footprints=[pattern.sites];
  r.seed=pattern.seed;
  r.bearing=((r.seed>>>6)%2?1:-1)*(1+((r.seed>>>16)%2));
  r.scale=zoomByKind[r.def.kind];
  r.zoom=r.scale===2?((r.seed>>>11)&1?1:3):2;
  r.pan=0;r.cooldown=0;r.err=0;
  r.target.x=0;r.target.z=-7.65;r.target.rot=(r.seed&1?1:-1)*1.23;
  const last=r.sites[a.post];
  r.hero.x=last?.x??0;
  r.hero.z=last?last.z+.67:12.06;
}
export function cameraHint(r) {
  const error=r.bearing-r.pan;
  if(error) return error<0?"panLeft":"panRight";
  if(r.scale!==r.zoom) return r.zoom>r.scale?"farther":"closer";
  if(r.cooldown>0) return "settling";
  return "ready";
}
function feedback(r,key,signal="print",time=2.2) {
  r.tip=key;r.tipTime=time;r.signal=signal;
}
export function adjust(r,control) {
  if(!r.def.patrol) return false;
  if(r.phase==="post" && control==="lens") {
    r.phase="framing";r.phaseNonce++;r.phaseTime=0;
    r.cooldown=.5;r.signal="steady";r.tipTime=0;
    return true;
  }
  if(r.phase!=="framing") return false;
  const hint=cameraHint(r);
  if(control==="photo") {
    if(r.cooldown>0 || r.slip>0) return false;
    if(hint!=="ready") {
      r.err++;
      if(r.err>r.hut.blind) r.a.misses=Math.min(99,r.a.misses+1);
      r.slip=.36;
      feedback(r,hint,"miss");
      return true;
    }
    r.phase="finish";r.phaseTime=0;r.phaseNonce++;
    r.flash=.22;r.tipTime=0;r.signal="photo";
    r.proof={id:r.a.id,complete:true,task:"camera",post:r.a.post,precise:r.a.misses<=1};
    return true;
  }
  if(control==="left") r.pan=clamp(r.pan-1,-2,2);
  else if(control==="right") r.pan=clamp(r.pan+1,-2,2);
  else if(control==="closer") r.zoom=clamp(r.zoom+1,1,3);
  else if(control==="farther") r.zoom=clamp(r.zoom-1,1,3);
  else return false;
  r.tipTime=0;
  r.cooldown=r.calm?.05:delay;
  r.signal="steady";r.phaseNonce++;
  return true;
}
export function inspectSite(r,index) {
  if(!r.def.patrol || !["survey","choose"].includes(r.phase) || !Number.isInteger(index)) return false;
  const p=r.sites[index];
  if(!p || r.phase==="survey" && r.a.mask & 1<<index) return false;
  r.goal={x:p.x,z:p.z+.67,choice:p};
  r.tipTime=0;
  return true;
}
export function scout(r,x,z) {
  if(!["survey","choose"].includes(r.phase) || !Number.isFinite(x+z)) return false;
  for(const p of r.sites) if(Math.hypot(p.x-x,p.z-z)<.91) return inspectSite(r,p.side);
  r.goal={x:clamp(x,-3.9,3.9),z:clamp(z,4.2,12.14),choice:null};
  return true;
}
function arrive(r,p) {
  const a=r.a;
  a.post=p.side;
  r.hero.rot=Math.PI;r.hero.speed=0;
  r.phaseNonce++;
  if(r.phase==="survey") {
    a.mask|=1<<p.side;a.signs=surveyCount(a.mask);
    if(a.mask===7) {
      r.phase="choose";r.phaseTime=0;feedback(r,"choose","raven");
    } else feedback(r,"examined");
    return;
  }
  if(p.side!==r.rightSite) {
    a.misses=Math.min(99,a.misses+1);
    feedback(r,p.old?"age":p.back?"heading":"kind","miss");
    return;
  }
  a.installed=true;r.phase="post";r.phaseTime=0;
  feedback(r,"mounted","knot");
}
export function patrolTick(r,dt,axis) {
  r.cooldown=Math.max(0,r.cooldown-dt);
  const h=r.hero;
  h.speed=0;
  const p=r.target;
  if(r.phase==="framing") {
    p.rot=(r.seed&1?1:-1)*(1.23+(r.calm?0:Math.sin(r.elapsed*.9)*.13));
    p.browse=!r.calm && Math.sin(.85*r.elapsed)>.68;
    return;
  }
  if(r.phase!=="survey"&&r.phase!=="choose") return;
  const manual=axis && Math.hypot(axis.x,axis.y)>.03;
  if(manual) r.goal=null;
  if(!manual&&!r.goal) return;
  const dx=manual?axis.x:r.goal.x-h.x,dz=manual?-axis.y:r.goal.z-h.z;
  const dist=Math.hypot(dx,dz),step=Math.min(dist,dt*(3.46+.47*r.hut.bridge+.115*r.gear.boots));
  if(dist>.001) {
    const turn=Math.atan2(dx,dz)-h.rot;
    h.rot+=Math.atan2(Math.sin(turn),Math.cos(turn))*Math.min(1,14*dt);
    const x=clamp(h.x+dx*step/dist,-3.9,3.9),z=clamp(h.z+dz*step/dist,4.2,12.14);
    h.speed=Math.hypot(x-h.x,z-h.z)/dt;h.x=x;h.z=z;
  }
  if(manual) {
    const found=r.sites.find(p=>Math.hypot(h.x-p.x,h.z-p.z-.67)<.41);
    if(found && found!==r.nearSite && (r.phase==="choose" || !(r.a.mask & 1<<found.side))) arrive(r,found);
    r.nearSite=found;
  } else if(dist<=step+.02) {
    const site=r.goal.choice;r.goal=null;r.nearSite=site;
    if(site) arrive(r,site);
  }
}
