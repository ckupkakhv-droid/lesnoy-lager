// Shared by cameras and local harbor scenery. These coordinates and
// timers can be used from camp without importing meshes and shaders.
import {pilotLane} from "./sea-route.js";

// BL-04 cargo plan. Units are in the ship's local space, with the bow on +Z.
// Stow near the centre of mass first, then load paired port/starboard
// stacks, from the bottom up. Keep the deck at the bow and bridge clear.
const holds=[-.78,2.14,-3.62,5.04];
const layouts={
  48:[2,1,1,1.35,1.54,.70],
  200:[4,1,1,1.63,2.16,.81],
  500:[4,2,1,1.46,2.14,.77],
  1000:[4,2,1,1.70,2.51,.85],
  5000:[4,2,2,1.70,2.51,.85],
  10000:[4,2,3,1.70,2.51,.85]
};
const plans={};
export function deckPlan(qty) {
  if(plans[qty]) return plans[qty];
  if(!layouts[qty]) return [];
  const [bays,cols,rows,width,length,height]=layouts[qty];
  const result=[];
  for(let row=0; row<rows; row++) for(let bay=0; bay<bays; bay++) for(let side=0; side<cols; side++) {
    const x=cols===1?0:(side===0?-1:1)*(width*.5+.026);
    const y=1.233+row*height;
    result.push({x,y,z:holds[bay],width,length,height,bay,row,side});
  }
  return plans[qty]=result;
}
export function stowed(loaded,qty) {
  const capacity=deckPlan(qty).length;
  return loaded>0 && capacity>0 ? Math.max(1,Math.min(capacity,Math.floor(loaded*capacity/qty))) : 0;
}

// The fork and crane use the same tally as the hold, even when several
// lifts are needed to fill one slot, or a stronger winch fills several.
export function setDown(qty,loaded,amount) {
  const before=stowed(loaded,qty),after=stowed(loaded+amount,qty);
  const slot=deckPlan(qty)[Math.max(0,after-1)];
  if(!slot) return null;
  return {x:slot.x,y:slot.y+(before===after?slot.height:0),z:slot.z};
}

const clamp=t=>Math.max(0,Math.min(1,t));
const ease=t=>(t=clamp(t),t*t*(3-2*t));
const mix=(a,b,t)=>a+(b-a)*t;
const base={x:74.08,y:.1245,z:-2.36};
const pavement=.025;
const tyre=.293, axle=.271, lift=.337;
const startX=55,startZ=1.8,dx=16.6,dz=-1.72;
const lane=Math.hypot(dx,dz),bearing=Math.atan2(dx,dz);
const pickupX=startX+dx+dx/lane*1.727,pickupZ=startZ+dz+dz/lane*1.727;
const polar=Math.atan2(base.z-pickupZ,pickupX-base.x);
const reach=Math.hypot(pickupX-base.x,pickupZ-base.z);
const forkTop=.066;
const pickupY=tyre-axle+lift+forkTop,park=pickupY+1.55,high=4.246;
const spreader=1.179,sheave=5.774;
export const craneBed={base,pavement,startX,startZ,dx,dz,forkTop};
export const clearJib=1.16;

function ramp(x) {
  return mix(pavement,base.y,clamp((x-57.45)/1.61));
}

// Integral of acceleration, cruise and braking. Keep the final approach
// straight so that a suspended load starts exactly at the fork position.
function distance(t) {
  const part=t<.5?t:1-t;
  const d=(part<.18?part*part/.36:part-.09)/.82;
  return t<=.5?d:1-d;
}

export function liftPose(f,out={}) {
  const p=clamp(f?.progress||0),phase=f?.phase;
  const t=phase==="haul"?distance(p):phase==="drop"?1:phase==="return"?distance(1-p):0;
  out.x=startX+dx*t;
  out.z=startZ+dz*t;
  const front=ramp(out.x+dx/lane*.61),rear=ramp(out.x-dx/lane*.65);
  out.pitch=-Math.atan2(front-rear,1.26);
  out.y=mix(rear,front,.65/1.26)+tyre-axle;
  out.yaw=bearing;
  out.turn=lane*t/tyre;
  out.mast=phase==="pick"?mix(.046,lift,ease((p-.11)/.89)):phase==="haul"?lift:
    phase==="drop"?mix(lift,.046,ease((p-.219)/.298)):.046;
  out.fraction=t;
  out.loaded=!!(f?.cargo && (phase==="pick" || phase==="haul" || phase==="drop" && p<.17));
  return out;
}

// No clock outside the simulation. Re-entering the view, even on the
// empty return leg after a save, gives the same rope lengths and angle.
export function jibPose(f,a,moored=true,out={}) {
  const p=clamp(f?.progress||0);
  const drop=moored && f?.phase==="drop" && f.cargo>0 && a?.state==="loading";
  const retract=moored && f?.phase==="return" && f.elapsed<clearJib && a;
  const count=drop?f.cargo:f?.lastLanded||0;
  const target=(drop || retract) && setDown(a.qty,drop?a.loaded:Math.max(0,a.loaded-count),count);
  let arm=polar,radius=reach,y=park,yaw=bearing,held=false,swing=0;
  if(target) {
    const x=78.8+target.x-base.x,z=target.z-base.z;
    const final=Math.atan2(-z,x);
    const delta=Math.atan2(Math.sin(final-polar),Math.cos(final-polar));
    const atDeck=target.y-.075-base.y;
    if(drop) {
      held=p>=.17;
      swing=ease((p-.36)/.33);
      y=p<.17?mix(park,pickupY,ease(p/.17)):p<.36?mix(pickupY,high,ease((p-.17)/.19)):
        mix(high,atDeck,ease((p-.69)/.31));
    } else {
      const t=clamp(f.elapsed/clearJib);
      swing=1-ease((t-.225)/.665);
      y=t<.225?mix(atDeck,high,ease(t/.225)):mix(high,park,ease((t-.73)/.27));
    }
    radius=mix(reach,Math.hypot(x,z),swing);
    arm+=delta*swing;
    yaw=mix(bearing,Math.PI/2,swing);
  }
  out.y=y;out.yaw=yaw;out.arm=arm;out.held=held;
  out.x=Math.cos(arm)*radius;
  out.z=-Math.sin(arm)*radius;
  out.radius=radius;
  out.bottom=y+spreader;
  out.rope=sheave-out.bottom;
  out.spool=(out.rope+radius-reach)/.241;
  out.swing=swing;
  return out;
}

export const lightPoint=Object.freeze({x:68.5,z:-12.8,y:9.12});

export function followLight(shot,target,origin,aspect) {
  const wide=Math.min(1,Math.max(0,(aspect-.61)/.91));
  shot.centered=true;
  shot.yaw=-2.624+wide*.607;
  shot.pitch=16.5+wide*3.3;
  shot.distP=26.23;
  shot.distL=26.56+wide*.34;
  shot.lookY=5.28;
  target.x=origin.x+lightPoint.x+.663+wide*2.036;
  target.z=origin.z+lightPoint.z+.154-wide*4.68;
}

export function activePilot(port,expedition) {
  return port.ship.phase==="moored"?expedition?.kits?.pilot||0:port.ship.pilot||0;
}
export function pilotPose(ship,clock,out={}) {
  pilotLane(ship,out);
  const way=ship.throttle;
  const rocking=clock ? Math.sin(clock*1.67+1.485) : 0;
  out.y=-.119+rocking*(.037+way*.047);
  out.roll=-out.bank*way*.111+rocking*.024;
  out.pitch=-way*.042+rocking*.018;
  out.power=way;
  return out;
}

export function followPilot(shot,target,ship,origin,aspect,clock,pose={}) {
  const boat=pilotPose(ship,clock,pose);
  const widescreen=ease((aspect-.5)/1.188);
  const close=ship.arrival||0;
  const wet=ship.throttle;
  const side=mix(.633,.82,widescreen)+wet*.121;
  const bearing=boat.heading+side;
  shot.centered=true;
  shot.yaw=bearing;
  shot.distP=13.316+close*.617;
  shot.distL=mix(10.591,8.52,widescreen)+wet*.541;
  shot.pitch=mix(30.42,26.8,widescreen)+1.2*close;
  shot.lookY=.902;
  target.x=origin.x+boat.x-.162*Math.cos(boat.heading);
  target.z=origin.z+boat.z+.162*Math.sin(boat.heading);
  return shot;
}
