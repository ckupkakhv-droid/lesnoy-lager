// BL-04 follows the same shipping lane with or without a spectator.
// Each leg includes the time spent on the lines and under the gantries.
// All coordinates are local to the Saltwind harbour.
import {tradeRoutes,improvements} from "./voyage.js";

export const rockport={x:159,z:31,edge:34.64,landing:39.63,floor:.831,roof:7.91,lift:3.34};
// Half-beam at each station along the keel, shared with the hull builder.
export const hullSections=[[-10,.46],[-9.45,1.05],[-8.65,1.62],[-7.25,2.16],[-6,2.36],
  [-3.9,2.36],[0,2.36],[4.5,2.35],[6,2.35],[7.35,2.02],[8.45,1.55],[9.35,.84],[10,.12]];
const tie=1.2,berth=78.8,lead=16,radius=rockport.z-lead;
const arc=Math.PI*radius/2;
const lane=lead+arc+rockport.x-berth-radius;
const loop=Math.PI*rockport.z;
const half=Math.PI*.5;

// Swift follows a shorter parallel channel on the inside of both turns.
// Keep line and arc tangents continuous, including where the outward leg
// ends and the returning boat starts its half-circle. A fixed world-space
// offset from BL-04 would slide sideways when its bow enters a bend.
const inset=5.118,ahead=5.879,run=lead-ahead,inner=radius-inset;
const bend=inner*half,straight=rockport.x-berth-radius;
const hook=(rockport.z-inset)*Math.PI;
const corner=berth+radius;
export function pilotLane(ship,out={}) {
  const back=ship.back;
  let d=ship.moved*(straight+bend+(back?hook+lead+ahead:run));
  let x=berth+inset,z=ahead,yaw=0,bank=0;
  if(back && d<hook) {
    const arc=d/(rockport.z-inset);
    x=rockport.x+(rockport.z-inset)*Math.sin(arc);
    z=(rockport.z-inset)*Math.cos(arc);
    yaw=half+arc;
    bank=.56*Math.sin(arc);
  } else {
    if(back) d=straight+bend-(d-hook);
    else d-=run;
    if(d<=0) z=lead+d;
    else if(d<bend) {
      yaw=d/inner;
      x=corner-inner*Math.cos(yaw);
      z=lead+inner*Math.sin(yaw);
      bank=Math.sin(2*yaw);
    } else {
      x=corner+(d-bend);
      z=rockport.z-inset;
      yaw=half;
    }
    if(back) {z=-z;yaw=2*Math.PI-yaw;}
  }
  out.x=x;out.z=z;out.heading=yaw;out.bank=bank;
  return out;
}
const clamp=t=>Math.max(0,Math.min(1,t));
const ease=t=>(t=clamp(t),t*t*(3-2*t));
const unloadTimes={48:4.7,200:5.1,500:5.9,1000:6.4,5000:8.2,10000:10.1};
export const unloadTime=qty=>unloadTimes[qty]||5.9;
// Keep the original route coordinate in the save. Only the open-water
// segment runs faster. Crossing a boundary partway through a frame must
// not speed up the winches or spend the same fraction of dt twice.
export function shipPilot(ship) {
  return ship?.pilot===2?2:ship?.pilot===1?1:0;
}
export function tickCrossing(ship,qty,dt) {
  if(!(dt>0) || !Number.isFinite(dt) || ship.phase==="moored") return;
  const level=shipPilot(ship);
  if(!level || ship.phase!=="sailing" || !tradeRoutes[qty]) {
    ship.elapsed+=dt;
    return;
  }
  const pace=improvements.pilot.rates[level];
  const end=tradeRoutes[qty].seconds-unloadTime(qty);
  const from=Math.max(tie,ship.elapsed);
  const sailing=Math.max(0,Math.min(dt-(from-ship.elapsed),(end-from)/pace));
  ship.elapsed+=dt+sailing*(pace-1);
}
export function timeLeft(ship,qty) {
  if(ship?.phase==="return") return Math.max(0,14-ship.elapsed);
  if(ship?.phase!=="sailing") return 0;
  return crossingTime(qty,shipPilot(ship),ship.elapsed);
}
export function crossingTime(qty,level=0,elapsed=0) {
  const full=tradeRoutes[qty]?.seconds;
  if(!full) return 0;
  const pace=improvements.pilot.rates[level] || 1;
  const leg=Math.max(0,full-unloadTime(qty)-Math.max(elapsed,tie));
  return Math.max(0,full-elapsed-leg*(1-1/pace));
}
export function freightOff(ship,qty) {
  if(ship?.phase!=="sailing" || !tradeRoutes[qty]) return 0;
  const n=unloadTime(qty);
  return clamp(1-(tradeRoutes[qty].seconds-ship.elapsed)/n);
}

export function portMode(ship,qty) {
  if(ship?.phase==="sailing") {
    if(ship.elapsed<tie) return "casting";
    return freightOff(ship,qty)>0?"unload":"voyage";
  }
  if(ship?.phase==="return") return ship.elapsed>=14-tie?"tying":ship.elapsed>10?"approach":"return";
  return "tied";
}

// Integral of a trapezoidal speed profile with a stationary start and end.
function distance(t,blend) {
  const part=t<.5?t:1-t;
  const d=(part<blend?part*part/(2*blend):part-blend*.5)/(1-blend);
  return t<=.5?d:1-d;
}

export function sailingRoute(ship,qty,out={}) {
  const mode=portMode(ship,qty);
  const elapsed=ship?.elapsed||0;
  let x=berth,z=0,yaw=0,turn=0,throttle=0,rope=mode==="tied"?1:0;
  let arrival=0,transfer=0,pan=0,moved=0;
  const back=ship?.phase==="return";
  if(mode==="casting") rope=1-ease((elapsed-.15)/(tie-.15));
  else if(back || ship?.phase==="sailing") {
    const secs=back?14:(tradeRoutes[qty]?.seconds||26)-unloadTime(qty);
    const t=clamp((elapsed-(back?0:tie))/(secs-tie));
    const ramp=back?.126:.217;
    throttle=ease(t/ramp)*ease((1-t)/ramp);
    moved=distance(t,ramp);
    const way=back?moved*(loop+lane):moved*lane;
    if(back && way<loop) {
      const curve=way/rockport.z;
      x=rockport.x+rockport.z*Math.sin(curve);
      z=rockport.z*Math.cos(curve);
      yaw=half+curve;
      turn=.56*Math.sin(curve);
    } else {
      const left=back?Math.max(0,loop+lane-way):way;
      if(left<lead) z=left;
      else if(left<lead+arc) {
        const a=(left-lead)/radius;
        x+=radius*(1-Math.cos(a));z=lead+radius*Math.sin(a);
        yaw=a;turn=Math.sin(2*a);
      } else {
        x+=radius+left-lead-arc;
        z=rockport.z;yaw=half;
      }
      if(back) {z=-z;yaw=2*Math.PI-yaw;turn=-turn;}
    }
    arrival=back?1-ease(way/62):ease((way-lane+37)/37);
    // Cross the bow while still in open water. On the way home, give
    // the camera the whole bend to settle rather than orbiting twice.
    pan=back?1-ease((way-9)/(loop-9)):ease((way-lane+65)/53);
    if(back) rope=ease((elapsed-14+tie)/tie);
    else transfer=freightOff(ship,qty);
  }
  out.x=x;out.z=z;out.yaw=yaw;out.turn=turn;out.throttle=throttle;
  out.pilot=shipPilot(ship);out.moved=moved;
  out.rope=rope;out.arrival=arrival;out.pan=pan;out.transfer=transfer;out.back=back;
  return out;
}

// A spreader grips a complete bay, never an arbitrary fraction of a log.
// Lower onto the bundle, lift cleanly over the bulwark, traverse the quay,
// settle onto rollers, release and retract. A saved elapsed time completely
// determines each movement. The ledger is settled once, after all lifts.
export function liftPose(fraction,bay,stackHeight,out={}) {
  const t=clamp((fraction-.062*bay)/.814);
  const down=ease(t/.18),up=ease((t-.18)/.21);
  const across=ease((t-.39)/.29),land=ease((t-.68)/.17),clear=ease((t-.85)/.15);
  const deck=1.233-.075;
  out.z=rockport.z+(rockport.landing-rockport.z)*across;
  out.y=deck+(rockport.lift-deck)*up+(rockport.floor-rockport.lift)*land;
  out.hook=out.y+stackHeight+.041+(rockport.lift-deck)*(1-down)+(rockport.lift-rockport.floor)*clear;
  out.cable=rockport.roof-.28-out.hook;
  out.released=t>=.85;
  return out;
}

export function receivedTimber(qty,fraction) {
  if(!tradeRoutes[qty] || fraction<=0) return 0;
  const bays=qty===48?2:4;
  let count=0;
  while(count<bays && fraction>=.062*count+.814*.85) count++;
  return Math.floor(qty*count/bays);
}
