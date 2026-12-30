// Saltwind Bay. World coordinates relative to the port. The warehouse
// sling and the one on the jib are the same pallet, with a single owner.
import {setDown} from "./stowage.js";
import {enamel} from "./forwarder.js";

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

const coal="#303f42",steel="#566164",iron="#455357",silver="#b7baad",
  light="#ffd285",cream="#f3deb1",paint="#dc8d2b",brass="#ffbf52",rust="#93401f",
  edge="#a85a25",red="#ba4033",dark="#202e32",blue="#286166";
const both=[-1,1];

// The operators are part of the cab draw. Elbows, hands, knees and feet
// are fixed to the controls. Both yard trucks use the same seat layout.
export function seatOperator(b,rod,heavy=false) {
  const work=heavy?"#3f6358":"#3f5b6d",vest=heavy?"#e9b841":"#dc6624",skin="#d48d59",
    boot="#392d27",hat=heavy?"#e5e2c6":"#edab30";
  const limb=(from,to,r1,r2,c)=>rod(b,from,to,r1,r2,c,6);
  limb([0,.963,-.355],[0,1.321,-.295],.151,.179,work);
  limb([0,1.09,-.34],[0,1.364,-.298],.165,.186,vest);
  limb([0,1.168,-.315],[0,1.215,-.311],.179,.18,cream);
  b.box(0,1.214,-.154,.039,.249,.033,work);
  b.box(0,1.327,-.276,.33,.109,.213,work);
  for(const s of both) {
    const x=s*.112;
    limb([x,1.02,-.358],[x,1.026,.018],.091,.089,work);
    limb([x,1.03,.024],[x,.716,.163],.081,.067,work);
    b.box(x,.697,.217,.132,.093,.221,boot);
    b.box(x,.651,.214,.137,.03,.225,dark);
    limb([s*.171,1.32,-.305],[s*.222,1.163,-.086],.084,.069,work);
    const palm=s<0?[s*.101,1.299,.159]:[.255,1.246,.077];
    limb([s*.216,1.164,-.083],palm,.067,.047,"#b97951");
    limb([s*.212,1.17,-.08],[s*.192,1.198,-.044],.073,.068,cream);
    b.box(...palm,.098,.086,.091,boot);
    b.box(x,1.275,-.174,.036,.122,.066,cream);
  }
  limb([0,1.332,-.295],[0,1.442,-.254],.084,.079,skin);
  rod(b,[0,1.397,-.254],[0,1.637,-.25],.116,.165,skin,8);
  b.box(0,1.455,-.271,.247,.111,.24,"#5b3a2c");
  b.box(0,1.533,-.357,.297,.169,.09,"#4c3129");
  for(const s of both) {
    b.box(s*.143,1.508,-.243,.056,.076,.059,skin);
    b.box(s*.062,1.553,-.113,.047,.029,.03,"#3d2920");
    b.box(s*.062,1.582,-.111,.063,.015,.022,boot);
  }
  b.box(0,1.502,-.102,.045,.052,.049,"#c37948");
  rod(b,[0,1.606,-.234],[0,1.643,-.234],.19,.188,hat,9);
  rod(b,[0,1.638,-.254],[0,1.731,-.254],.169,.119,hat,9);
  b.box(0,1.739,-.256,.055,.022,.186,"#ffcf68");
  b.box(0,1.622,-.063,.226,.025,.073,hat);
}

export function loadingRamp(b) {
  const slope=Math.atan((base.y-pavement)/1.61);
  for(let i=0;i<2;i++) {
    const z=1.462+(i-.5)*1.067;
    b.box(58.255,.049,z,1.632,.053,1.062,steel,slope);
    for(let j=1;j<12;j++) b.box(57.45+j*.134,.025+j*.00835,z,.035,.01,1.04,silver,slope);
    b.box(58.255,.061,z+(i-.5)*.995,1.614,.062,.058,brass,slope);
  }
  // Alignment chevrons stop short of the bollards and crane plinth.
  for(let i=0;i<8;i++) for(const s of both) {
    const x=60.06+i*1.57;
    const z=startZ+(x-startX)*dz/dx+s*.969;
    b.box(x,.129,z,.78,.009,.057,i%3===0?paint:cream);
  }
  for(const x of [70.94,71.64]) for(const s of both)
    b.box(x,.133,.16+s*.81,.096,.008,.481,brass);
}

// Open-ended channel sections. The two hidden end caps meet other
// beams at every joint, so four faces suffice even for close views.
function girder(b,a,c,r,color) {
  const x=c[0]-a[0],y=c[1]-a[1],z=c[2]-a[2];
  const d=Math.hypot(x,y,z),len=Math.hypot(x,z);
  const u=len?[-z*r/len,0,x*r/len]:[r,0,0];
  const v=[(u[1]*z-u[2]*y)/d,(u[2]*x-u[0]*z)/d,(u[0]*y-u[1]*x)/d];
  const ring=point=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>point.map((n,k)=>n+i*u[k]+j*v[k]));
  const p=ring(a),q=ring(c);
  for(let i=0;i<4;i++) b.quad(p[i],q[i],q[(i+1)%4],p[(i+1)%4],color,1-i*.07);
}

function finish(b,name,light,glass,lamps) {
  const model=b.mesh(name);
  const Attribute=model.geometry.attributes.position.constructor;
  const type=new Float32Array(b.ps.length/3);
  if(glass!=null) type.fill(1,glass,lamps);
  if(lamps!=null) type.fill(2,lamps);
  model.geometry.setAttribute("surface",new Attribute(type,1));
  enamel(model.material,light);
  return model;
}
const post=(b,x,z,y,r,c,n)=>b.box(x,y,z,r,n,r,c);
function tower(Q,light) {
  const b=new Q.Batch();
  b.box(0,.068,0,1.42,.136,1.36,"#888677");
  b.box(0,.154,0,1.32,.08,1.25,coal);
  b.box(0,.258,0,1.18,.129,1.17,steel);
  b.box(0,.413,0,1.07,.23,1.068,edge);
  const rad=i=>.468-i*.034;
  const y=i=>.52+i*.866;
  for(const side of both) for(const end of both) {
    b.box(.545*side,.214,.514*end,.157,.128,.16,lightGrey);
    girder(b,[side*rad(0),.43,end*rad(0)],[side*rad(6),y(6),end*rad(6)],.064,paint);
    b.box(side*.456,.75,end*.456,.176,.508,.175,edge);
  }
  for(const side of both) {
    for(let i=0;i<6;i++) {
      const t=i%2?-1:1;
      const a=rad(i),c=rad(i+1);
      girder(b,[side*a,y(i),t*a],[side*c,y(i+1),-t*c],.036,brass);
      girder(b,[t*a,y(i),side*a],[-t*c,y(i+1),side*c],.036,paint);
    }
    for(let i=0;i<6;i+=2)
      b.box(side*rad(i),y(i),0,.093,.074,2*rad(i)+.016,steel);
    b.box(side*.186,2.994,-.602,.042,5.183,.044,silver);
    girder(b,[side*.19,.872,-.618],[side*.19,.872,-.429],.039,coal);
    girder(b,[side*.19,5.348,-.618],[side*.19,5.348,-.284],.039,coal);
  }
  for(let i=0;i<16;i++)
    b.box(0,.552+i*.328,-.608,.379,.037,.039,i%4?steel:brass);
  for(let i=0;i<4;i++)
    b.box((i-1.5)*.216,.412,.544,.122,.22,.022,coal,-.36);
  // Fixed riser and bearings below the slewing platform.
  Q.rod(b,[0,.36,0],[0,5.665,0],.131,.109,steel,7);
  Q.rod(b,[0,5.327,0],[0,5.58,0],.593,.542,iron,10);
  Q.rod(b,[0,5.536,0],[0,5.741,0],.494,.544,brass,10);
  b.box(0,5.746,0,1.418,.171,1.35,coal);
  b.box(.71,.984,0,.072,.45,.469,cream);
  b.box(.718,.992,0,.092,.23,.112,coal);
  return finish(b,"No. 4 · braced mast, riser and turntable",light);
}
const lightGrey="#b7ad9c";

function lattice(Q,light) {
  const b=new Q.Batch();
  const top=6.658;
  b.box(-.374,5.87,0,3.728,.18,1.256,edge);
  b.box(-.408,5.993,0,3.71,.075,1.326,brass);
  b.box(-1.851,6.287,0,.826,.602,1.073,iron);
  b.box(-1.872,6.591,0,.816,.067,1.103,silver);
  b.box(-2.272,6.329,0,.091,.314,1.115,red);
  b.box(4.052,5.969,0,11.38,.123,.493,iron);
  b.box(4.249,top,0,10.879,.14,.181,brass);
  b.box(9.595,6.232,0,.247,.778,.542,red);
  for(const s of both) {
    b.box(4.183,6.062,s*.196,11.05,.125,.11,paint);
    for(let i=0;i<19;i++) {
      const left=-1.071+i*.553;
      const foot=x=>[x,6.084,s*.174];
      const peak=x=>[x,top,s*.057];
      girder(b,i%2?peak(left):foot(left),i%2?foot(left+.553):peak(left+.553),.031,i%4<2?paint:edge);
      if(i%4===0) girder(b,foot(left),peak(left),.023,brass);
    }
    // A-frame, backstay, pendant, cap and walkway rail along the motor.
    girder(b,[-1.42,5.962,s*.51],[-.28,7.83,s*.198],.075,edge);
    girder(b,[.82,5.962,s*.505],[-.28,7.83,s*.198],.074,paint);
    girder(b,[-.28,7.802,s*.198],[8.65,6.636,s*.065],.021,iron);
    girder(b,[-.29,7.801,s*.198],[4.32,6.636,s*.066],.018,steel);
    girder(b,[-.28,7.805,s*.212],[-2.139,6.568,s*.46],.025,coal);
    b.box(-1.84,6.19,s*.542,.729,.158,.039,red);
    for(const x of [-2.121,-1.842,-1.568])
      b.box(x,6.192,s*.57,.117,.141,.02,cream,.434);
    b.box(-.858,6.219,s*.742,1.32,.034,.036,silver);
    b.box(-.858,6.6,s*.742,1.32,.034,.036,brass);
    for(const x of [-1.514,-.859,-.199]) post(b,x,s*.741,6.26,.034,iron,.688);
    b.box(1.054,5.794,s*.849,1.22,.087,.646,coal);
    b.box(1.67,5.975,s*.847,.054,.467,.082,iron);
    b.box(1.635,6.175,s*.862,.142,.118,.322,dark);
    b.box(9.503,5.817,s*.167,.317,.196,.183,dark);
  }
  b.box(-.28,7.829,0,.235,.169,.624,paint);
  b.box(-.28,7.989,0,.149,.209,.154,red);
  // One cab outside the running rail. Steel mullions are part
  // of this mesh, as are the work light housings and their glazing.
  b.box(1.052,5.695,.941,1.082,.271,.823,edge);
  b.box(1.047,5.314,.941,.987,.589,.764,paint);
  b.box(1.036,5.084,.941,1.037,.205,.817,iron);
  b.box(1.047,6.354,.941,1.187,.105,.894,paint);
  for(const x of [.564,1.538]) for(const z of [.576,1.304])
    b.box(x,5.957,z,.07,.818,.07,coal);
  b.box(1.055,5.959,1.31,.044,.761,.043,iron);
  b.box(1.548,5.964,.942,.052,.748,.064,iron);
  b.box(.565,5.952,.941,.046,.74,.042,iron);
  b.box(1.053,5.648,1.32,1.026,.082,.054,cream);
  // Sliding rails under the boom and the hoist return rope.
  b.box(4.861,5.873,0,9.688,.078,.298,steel);
  b.box(5.11,5.831,0,9.156,.027,.41,coal);
  b.box(4.364,6.263,0,10.648,.026,.031,iron);
  const glass=b.ps.length/3;
  b.box(1.044,5.969,.941,.971,.693,.729,blue);
  const lamps=b.ps.length/3;
  for(const s of both) {
    b.box(1.707,6.145,s*.862,.066,.094,.237,light);
    b.box(9.513,5.716,s*.167,.211,.041,.117,light);
  }
  b.box(-.28,8.084,0,.112,.061,.118,"#eb5a32");
  return finish(b,"Saltwind · lattice jib, pendants, cab and counterweight",light,glass,lamps);
}

function windingDrum(Q,index) {
  const b=new Q.Batch();
  const c=[iron,paint,red,blue][index];
  Q.rod(b,[0,0,-.416],[0,0,.416],.175,.175,coal,10);
  for(const s of both) {
    Q.rod(b,[0,0,s*.269],[0,0,s*.318],.236,.236,c,10);
    Q.rod(b,[0,0,s*.32],[0,0,s*.348],.178,.167,steel,9);
    Q.rod(b,[0,0,s*.35],[0,0,s*.42],.105,.105,brass,7);
    b.box(.14,0,.352*s,.163,.046,.026,cream);
    b.box(-.114,0,.352*s,.094,.047,.03,rust);
  }
  for(let i=0;i<6;i++) {
    const z=-.26+.086*i;
    Q.rod(b,[0,0,z],[0,0,z+.079],.186,.186,i%2?silver:"#82918d",8);
  }
  const rotor=b.mesh("Hoist · cable reel "+(index+1));
  rotor.position.set(.079,6.434,-.553-index*.217);
  return rotor;
}

// Add a single tier at a time. No unused machinery or spinning parts
// on a new pier. Each upgrade adds its hardware to the previous one.
function motors(Q,light,grade) {
  const b=new Q.Batch();
  if(grade===1) {
    b.box(-.16,6.041,-.831,1.683,.103,1.21,edge);
    for(let s of both) {
      b.box(s*.491+.063,6.243,-1.207,.117,.361,.182,iron);
      b.box(s*.49+.049,6.117,-1.267,.183,.131,.209,paint);
    }
    b.box(-.685,6.306,-.986,.439,.431,.688,red);
    for(let i=0;i<5;i++) b.box(-.83+i*.069,6.294,-1.337,.031,.216,.024,coal);
    b.box(-.682,6.538,-1.004,.475,.066,.671,cream);
  } else if(grade===2) {
    b.box(-.18,6.064,-1.023,1.911,.156,1.499,paint);
    b.box(.064,6.184,-1.559,.875,.111,.396,iron);
    b.box(-.737,6.354,-1.55,.563,.492,.401,blue);
    b.box(-.746,6.591,-1.53,.633,.096,.494,silver);
    for(let i=0;i<3;i++) b.box(-.744,6.233+i*.097,-1.758,.417,.047,.023,coal);
    girder(b,[-.623,5.934,-.611],[-.636,6.014,-1.733],.049,steel);
  } else if(grade===3) {
    b.box(-.24,6.071,-1.58,2.351,.128,1.107,coal);
    b.box(-1.058,6.52,-1.839,.72,.883,.6,blue);
    b.box(-1.058,6.812,-1.852,.688,.476,.629,coal);
    b.box(-1.052,7.049,-1.854,.823,.109,.745,paint);
    b.box(-1.058,6.552,-2.16,.721,.069,.069,cream);
    for(let i=0;i<3;i++) {
      b.box(-1.276+i*.202,6.366,-2.146,.115,.118,.049,brass);
      post(b,-.614+i*.696,-2.087,6.372,.044,brass,.648);
    }
    b.box(.077,6.689,-2.087,1.448,.032,.039,brass);
    b.box(.077,6.375,-2.087,1.448,.032,.039,steel);
    b.box(-.18,6.831,-1.362,1.425,.105,1.332,red);
    const glass=b.ps.length/3;
    b.box(-1.049,6.823,-2.181,.612,.272,.052,blue);
    const lamps=b.ps.length/3;
    b.box(-1.058,7.137,-1.88,.113,.113,.123,light);
    return finish(b,"Hoist · powered gear control and gauge",light,glass,lamps);
  }
  return finish(b,"Hoist · motor "+grade,light);
}

export function buildWinch(Q,light) {
  const root=new Q.Group(),arm=new Q.Group();
  root.position.set(base.x,base.y,base.z);
  root.name="Saltwind No. 4 · harbour crane";
  root.add(tower(Q,light),arm);
  arm.add(lattice(Q,light));
  const shoe=new Q.Batch(),line=new Q.Batch(),grab=new Q.Batch();
  shoe.box(0,5.734,0,.529,.172,.51,paint);
  shoe.box(0,5.633,0,.381,.081,.412,coal);
  for(const side of both) {
    shoe.box(0,5.847,side*.239,.567,.187,.041,edge);
    for(const x of [-.173,.173]) Q.rod(shoe,[x,5.858,side*.243],[x,5.858,side*.291],.079,.077,steel,8);
    line.box(0,0,side*.048,.024,1,.021,coal);
    // Four legs of the sling bear on the two straps, not the top log.
    for(const z of both) {
      girder(grab,[side*.063,1.123,.042*z],[side*.462,.864,.39*z],.019,coal);
      girder(grab,[side*.47,.864,.39*z],[side*.724,.334,.39*z],.021,iron);
      grab.box(side*.724,.306,z*.39,.098,.109,.13,brass);
    }
    grab.box(side*.398,.888,0,.064,.057,.878,iron);
    grab.box(0,.881,side*.392,1.009,.078,.073,edge);
    grab.box(side*.413,.884,side*.399,.19,.095,.086,brass);
  }
  Q.rod(grab,[0,1.113,-.089],[0,1.113,.089],.104,.104,steel,9);
  Q.rod(grab,[0,1.113,-.094],[0,1.113,.1],.05,.05,brass,8);
  const carriage=finish(shoe,"Running trolley and sheaves",light);
  const cable=line.mesh("Twin steel falls");
  const hook=finish(grab,"Spreaders and slings",light);
  arm.add(cable,carriage);
  root.add(hook);
  const rotors=[],kits=[];
  const setTier=tier=>{
    while(rotors.length<=tier) {
      const i=rotors.length,drum=windingDrum(Q,i);
      if(i) {
        const part=motors(Q,light,i);
        kits.push(part);
        arm.add(part);
      }
      rotors.push(drum);
      arm.add(drum);
    }
    for(let i=0;i<rotors.length;i++) {
      rotors[i].visible=i===tier;
      if(i) kits[i-1].visible=i<=tier;
    }
  };
  return {root,arm,cable,carriage,hook,setTier,rotors,lift:{},pose:{},tier:-1};
}

export function paintWinch(v,state,level) {
  const c=v.crane,lift=v.lift,a=state.order,f=state.forklift;
  v.ship.cargo.paint(a?.qty,a?.loaded);
  if(c.tier!==level) {c.setTier(level);c.tier=level;}
  const trip=liftPose(f,c.lift),p=jibPose(f,a,state.ship.phase==="moored",c.pose);
  v.liftShadow.value.set(trip.x,trip.z,trip.loaded?1:0,trip.mast);
  lift.root.position.set(trip.x,trip.y,trip.z);
  lift.root.rotation.set(trip.pitch,trip.yaw,0,"YXZ");
  lift.mast.position.y=trip.mast;
  lift.wheels.spin(trip.turn);
  c.arm.rotation.y=p.arm;
  c.rotors[level].rotation.z=p.spool;
  c.carriage.position.x=p.radius;
  c.cable.scale.y=p.rope;
  c.cable.position.set(p.radius,p.bottom+p.rope*.5,0);
  c.hook.position.set(p.x,p.y,p.z);
  c.hook.rotation.y=p.yaw;
  lift.timber.position.y=forkTop;
  if(a && (trip.loaded || p.held)) {
    const bundle=trip.loaded?lift.timber:c.payload;
    bundle.userData.shape(a.qty);
  }
  lift.timber.visible=trip.loaded;
  c.payload.visible=p.held;
  c.payload.position.copy(c.hook.position);
  c.payload.rotation.y=p.yaw;
}

// Continuous profile from the inner rim to the outer hub. The tread is
// cut into shoulders, leaving the two sidewalls fully visible. All four
// axles share a single geometry, material and instanced draw.
export function liftTyre(Batch) {
  const b=new Batch(),steps=18;
  const point=(i,x,r)=>[x,Math.sin(i*Math.PI*2/steps)*r,Math.cos(i*Math.PI*2/steps)*r];
  const rings=[
    [-.135,.121,iron],[-.136,.247,"#303735"],[-.107,.277,coal],
    [.105,.277,"#232b2a"],[.138,.254,"#39403b"],[.145,.189,"#323631"],
    [.138,.173,"#4a504e"],[.15,.152,"#988975"],[.13,.124,steel],
    [.139,.097,"#776e59"],[.158,.065,lightGrey],[.181,.044,"#706849"]
  ];
  for(let i=0;i<steps;i++) {
    let a=point(i,...rings[0]),c=point(i+1,...rings[0]);
    b.face([-.135,0,0],a,c,iron);
    for(let j=1;j<rings.length;j++) {
      const row=rings[j],d=point(i+1,...row),e=point(i,...row);
      b.quad(a,c,d,e,row[2],.9+.077*(i%3));
      a=e;c=d;
    }
    b.face([.181,0,0],c,a,steel);
    for(const s of both) {
      const a=point(i+.01,.009*s,.297),c=point(i+.193,.104*s,.291);
      const d=point(i+.68,.104*s,.291),e=point(i+.414,.009*s,.297);
      b.quad(a,c,d,e,"#3e423c");
      b.quad(point(i,.009*s,.268),point(i+.193,.104*s,.265),c,a,coal);
      b.quad(c,point(i+.193,.104*s,.268),point(i+.68,.104*s,.266),d,dark);
    }
    if(i%3===0) {
      b.quad(point(i-.38,.154,.086),point(i+.38,.154,.086),point(i+.27,.154,.116),point(i-.27,.154,.116),silver);
      b.quad(point(i-.38,.154,.086),point(i-.27,.154,.116),point(i-.27,.133,.116),point(i-.38,.133,.086),iron);
    }
  }
  return b.mesh("Forklift · solid tread and bolted hub");
}
export function fitLiftWheels(root,tyre,Instances,Matrix) {
  const mesh=new Instances(tyre.geometry,tyre.material,4),m=new Matrix();
  mesh.name=tyre.name;
  mesh.castShadow=mesh.receiveShadow=true;
  root.add(mesh);
  let angle=null;
  function spin(t) {
    if(angle===t || !mesh.visible) return;
    let i=0;
    for(const s of both) for(const z of [-.65,.61]) {
      m.makeRotationX(t).setPosition(.65*s,.271,z);
      if(s<0) {
        const a=m.elements;
        a[0]*=-1;a[9]*=-1;a[10]*=-1;
      }
      mesh.setMatrixAt(i++,m);
    }
    mesh.instanceMatrix.needsUpdate=true;
    angle=t;
  }
  spin(0);
  mesh.computeBoundingSphere();
  mesh.boundingSphere.radius+=.04;
  return {mesh,spin};
}
