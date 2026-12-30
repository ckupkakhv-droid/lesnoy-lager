// Saltwind shipyard. The glass, deck lights and reflected light share the
// existing world clock. Vertex masks keep lights off the GPU's light list.
import {receivingSurface} from "./stowage.js";
import {pilotHalo} from "./pilot.js";
import {lampGlint} from "./beacon.js";
import {litGlass} from "./districts.js";

export function workLamp(b,x,y,z) {
  b.box(x,y-.185,z,.28,.085,.28,"#4c4a3b");
  b.box(x,y+.186,z,.32,.082,.32,"#32423d");
  b.box(x,y+.252,z,.21,.062,.21,"#476054");
  for(const s of [-1,1]) b.box(x+s*.128,y,z,.022,.28,.06,"#715c37");
}

export function pierLights(dock,light) {
  const lamps=[[64.3,-2.62],[68.2,2.62],[72.55,-2.62],[74.63,2.56]];
  for(const [x,z] of lamps) {
    dock.box(x,.83,z,.163,1.53,.168,"#644529");
    dock.box(x,.23,z,.27,.25,.27,"#4a524a");
    dock.box(x,1.54,z,.236,.092,.236,"#a77b47");
    for(const k of [.63,.78,1.26])dock.box(x,k,z,.185,.054,.185,"#413c33");
    workLamp(dock,x,1.8,z);
  }
  const glass=dock.ps.length/3;
  for(const [x,z] of lamps) dock.box(x,1.8,z,.223,.324,.212,"#ffdd8f");
  const mesh=dock.mesh("Finished wharf · deck boards and supports");
  return litGlass(mesh,light,(i,p)=>{
    if(i>=glass) return 1.33;
    const x=p.getX(i),z=p.getZ(i);
    let r=0;
    for(const [u,v] of lamps) r=Math.max(r,1-((x-u)**2+(z-v)**2)*.079);
    return .105+r*r*.34;
  });
}

// Dress both ends of the wheelhouse. Reuse the commissioned ship's palette
// and mast. A single batch also handles lamps, life rings and brass horns.
export function finishBridge(deck,light,cargo) {
  const cream="#ebd6ac",dark="#294944",tan="#bd8050",red="#ce5537";
  deck.box(0,2.18,-5.34,3.54,.063,.76,dark);
  deck.box(0,2.28,-5.01,2.87,.038,.052,cream);
  deck.box(0,3.09,-7.16,2.72,.068,1.08,"#5b7466");
  // Brass signal horn and red stack.
  deck.box(1.09,3.43,-7.6,.493,.35,.594,red);
  deck.box(1.09,3.51,-7.6,.504,.077,.601,cream);
  deck.box(1.09,3.83,-7.6,.37,.075,.46,"#233434");
  deck.box(.31,3.29,-6.69,.105,.46,.107,dark);
  deck.box(.31,3.46,-6.42,.19,.19,.65,"#be8d44");
  deck.box(.31,3.47,-6.081,.32,.32,.099,"#e1b354");
  deck.box(.31,3.47,-6.023,.246,.246,.018,"#725032");
  for(const s of [-1,1]) {
    deck.box(s*1.72,2.18,-6.74,.092,.072,2.78,cream);
    deck.box(s*1.74,2.93,-6.8,.082,.18,2.9,tan);
    deck.box(s*1.824,2.17,-6.95,.067,.077,3.04,dark);
    for(const z of [-5.66,-6.2,-7.5,-8.4]) deck.box(s*1.825,1.93,z,.036,.51,.055,dark);
    // Lifebuoys attached to either handrail, red and cream canvas panels.
    for(let i=0;i<16;i++) {
      const t=i*Math.PI/8;
      const v=i%4===0?cream:red;
      const ring=(x,r,a)=>[s*x,1.91+r*Math.sin(a),-5.73+r*Math.cos(a)];
      const a=t+Math.PI/8;
      deck.quad(ring(1.91,.197,t),ring(1.91,.328,t),ring(1.91,.328,a),ring(1.91,.197,a),v);
      deck.quad(ring(1.91,.328,t),ring(1.81,.328,t),ring(1.81,.328,a),ring(1.91,.328,a),v,.82);
    }
    deck.box(s*1.9,1.82,-4.78,.086,1.21,.094,"#484c3c");
    workLamp(deck,s*1.9,2.42,-4.78);
    deck.box(s*1.04,1.54,7.36,.1,.79,.089,dark);
    workLamp(deck,s*1.04,2.02,7.36);
  }
  // Mooring gear, mast cap and the brass ridge line.
  deck.box(0,3.48,8.57,.087,.73,.081,"#846340");
  deck.box(0,3.875,8.57,.135,.119,.135,"#dfb15d");
  deck.box(0,2.926,-5.458,3.53,.118,.089,cream);
  deck.box(0,2.926,-8.26,3.53,.12,.083,cream);
  const bulbs=deck.ps.length/3;
  for(const s of [-1,1]) {
    deck.box(s*1.9,2.42,-4.78,.225,.31,.22,"#ffe1a3");
    deck.box(s*1.04,2.02,7.36,.225,.31,.22,"#ffe1a3");
  }
  deck.box(.56,3.165,8.57,.13,.166,.18,"#ffe794");
  const windows=deck.ps.length/3;
  for(let i=-3;i<=3;i++) {
    deck.box(i*.425,2.571,-5.598,.285,.315,.01,i%2?"#397074":"#54868b");
    deck.box(i*.425,2.57,-8.089,.284,.31,.017,"#395c5e");
  }
  for(const s of [-1,1]) for(let i=0;i<3;i++) deck.box(s*1.656,2.57,-6.14-i*.62,.018,.327,.38,"#396065");
  const ship=litGlass(deck.mesh("Vessel · bridge, winch and cargo deck"),light,(i,p)=>{
    if(i>=windows) return i%72<36?.92:.76;
    if(i>=bulbs) return 1.32;
    const x=Math.abs(p.getX(i)),z=p.getZ(i),y=p.getY(i);
    const warm=Math.max(0,1-Math.min((x-1.9)**2+(z+4.78)**2,(x-1.04)**2+(z-7.36)**2)*.079);
    return .087+.31*warm*warm+(y>1.3?.065:0);
  });
  receivingSurface(ship.material,cargo);
  return ship;
}

// Shared cut lines keep the swallowtail stitched together even at full
// speed. Two thread palettes, one fabric mesh and no texture or draw swap.
export function shipPennant(Batch) {
  const b=new Batch();
  const cloth=["#de352e","#ffa53b","#ffdc7b","#fff1b1"];
  const award=["#085955","#098a70","#ffba31","#fff6b8"];
  const stitch=[];
  const point=(i,j)=>{
    const u=[0,.11,.38,.65,.74,1][i]-(i===5?.1*(2-Math.abs(j-2)):0);
    return [u*1.39,3.86-j*.191-.051*u,-.57*u];
  };
  for(let i=0;i<5;i++) for(let j=0;j<4;j++) {
    const a=point(i,j),d=point(i,j+1),c=point(i+1,j+1),e=point(i+1,j);
    if(i===0) {
      b.quad(a,e,c,d,cloth[2]);
      stitch.push(2,2);
    } else if(i<=2) {
      const [v,w,x,y]=(i===1)===(j<2)?[a,e,c,d]:[e,c,d,a];
      const center=i===1?j>=2:j<2;
      const h=j===1 || j===2;
      const lo=h?(center?3:0):(center?1:0),hi=h?(center?0:2):(center?0:1);
      b.face(v,w,x,cloth[lo]);
      b.face(v,x,y,cloth[hi]);
      stitch.push(lo,hi);
    } else {
      const k=i===3?0:j===0 || j===3?2:1;
      b.quad(a,e,c,d,cloth[k]);
      stitch.push(k,k);
    }
  }
  const m=b.mesh("Camp pennant · wind over the bow");
  m.castShadow=false;
  m.position.z=8.57;
  const {position:a,color}=m.geometry.attributes,rest=a.array.slice();
  const plain=color.array.slice(),gold=plain.slice();
  stitch.forEach((k,f)=>{
    const tint=b.tint.set(award[k]);
    for(let j=0;j<3;j++) tint.toArray(gold,f*9+j*3);
  });
  let chartered=false;
  const paint=(time,earned=false)=>{
    if(earned!==chartered) {
      chartered=earned;
      color.array.set(earned?gold:plain);
      color.needsUpdate=true;
    }
    for(let i=0;i<a.count;i++) {
      const x=rest[i*3],wind=Math.sin(x*5-time*4.4);
      a.setY(i,rest[i*3+1]+.045*x*wind);
      a.setZ(i,rest[i*3+2]+.16*x*wind);
    }
    a.needsUpdate=true;
  };
  return {mesh:m,paint};
}

export function deckHalos(fx,n,view,night) {
  const s=view?.ship?.root;
  if(!s || !view.root.visible || !s.visible || night<.1) return n;
  n=lampGlint(fx,n,view,night);
  const x=view.origin.x+s.position.x,z=view.origin.z+s.position.z;
  if(Math.abs(x-fx.stage.camLook.x)>23 || Math.abs(z-fx.stage.camLook.z)>23) return n;
  if(view.launch) n=pilotHalo(fx,n,view,night);
  if(view.crane && Math.abs(fx.stage.camLook.x-view.origin.x-74)<22) {
    const crane=view.crane,angle=crane.arm.rotation.y;
    const dx=Math.cos(angle),dz=-Math.sin(angle);
    const add=(u,y,v,dia,strength)=>{
      const wx=view.origin.x+74.08+dx*u-dz*v;
      const wz=view.origin.z-2.36+dz*u+dx*v;
      fx.xyz.setXYZ(n,wx,y,wz);
      fx.rgba.setXYZW(n,3.8,1.48,.21,strength*night);
      fx.size.setXY(n++,dia,2);
    };
    add(-.28,8.269,0,.794,.87);
    add(9.516,5.749,0,1.64,.76);
    add(1.769,6.27,.863,1.34,.53);
    const lift=view.lift.root;
    for(const k of [-.491,.491]) {
      const px=lift.position.x,pz=lift.position.z;
      fx.xyz.setXYZ(n,view.origin.x+px+.997+k*-.103,.846+lift.position.y,view.origin.z+pz-.103-k*.995);
      fx.rgba.setXYZW(n,3.86,1.91,.54,.56*night);
      fx.size.setXY(n++,1.16,2);
    }
  }
  const a=s.rotation.y,c=Math.cos(a),r=Math.sin(a);
  for(const sign of [-1,1]) {
    for(let i=0;i<2;i++) {
      const dx=sign*(i?1.04:1.9),dz=i?7.36:-4.78;
      fx.xyz.setXYZ(n,x+c*dx+r*dz,s.position.y+(i?2.12:2.56),z+c*dz-r*dx+.15);
      fx.rgba.setXYZW(n,3.8,1.5,.15,.61*night);
      fx.size.setXY(n++,1.95,2);
    }
  }
  if(view.arrival?.group.visible) {
    const lamp=(dx,height,dz,dia,f=1)=>{
      fx.xyz.setXYZ(n,view.origin.x+159+dx,height,view.origin.z+dz);
      fx.rgba.setXYZW(n,3.8,1.42,.156,f*.69*night);
      fx.size.setXY(n++,dia,2);
    };
    for(const side of [-1,1]) {
      lamp(10.65*side,5.405,34.94,2.74,.737);
      lamp(19.9*side,5.405,34.94,2.74,.737);
      lamp(22.71*side,4.59,35.18,2.788);
      lamp(6.133*side,7.79,28.569,2.86,.88);
      lamp(6.133*side,7.86,35.65,2.48,.57);
      lamp(.71+7.44*side,12.33,37.58,2.14,.694);
    }
    lamp(-7.088,7.682,33.85,3.04);
  }
  return n;
}

// Leave a few drifting wisps in the wake. Use continuous, time-based
// sampling to avoid one puff per display frame, especially at low FPS.
export function engineTrail(fx,n,view,night) {
  const pose=view?.portPose169,ship=view?.ship?.root;
  if(!ship || !view.root.visible || !ship.visible || !(pose.throttle>.025)) return n;
  const x=view.origin.x+ship.position.x,z=view.origin.z+ship.position.z;
  if(Math.abs(x-fx.stage.camLook.x)>24 || Math.abs(z-fx.stage.camLook.z)>24) return n;
  const a=pose.yaw,c=Math.cos(a),r=Math.sin(a);
  const stackX=x+c*1.09-r*7.6,stackZ=z-c*7.6-r*1.09;
  const count=fx.stage.level==="low"?8:15;
  for(let i=0;i<count;i++) {
    const u=(fx.clock*.667+i/count)%1,roll=fx.clock*.54+i*4.7;
    const spread=u*pose.throttle*(pose.back?8.23:5.72);
    const drift=u*(.62+Math.sin(roll)*.42);
    const alpha=(1-u)*pose.throttle*(1-.23*night);
    const g=.172+u*.36;
    fx.xyz.setXYZ(n,stackX-r*spread+drift,ship.position.y+3.89+u*(2.26+.32*Math.sin(roll)),stackZ-c*spread+.56*drift);
    fx.rgba.setXYZW(n,g*.83,g,g*1.037,alpha*.448);
    fx.size.setXY(n++,.764+u*2.648,2);
  }
  return n;
}
