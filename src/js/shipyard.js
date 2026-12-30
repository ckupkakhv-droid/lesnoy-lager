// Saltwind shipyard. The glass, deck lights and reflected light share the
// existing world clock. Vertex masks keep lights off the GPU's light list.
import {receivingSurface} from "./stowage.js";
import {pilotHalo} from "./pilot.js";
import {lampGlint} from "./beacon.js";
import {litGlass} from "./districts.js";
import {boards as fitGrain} from "./wharf-yard.js";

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
export function finishBridge(deck,light,cargo,boards,planks) {
  const cream="#ebd6ac",dark="#294944",tan="#bd8050",red="#ce5537";
  deck.box(0,2.18,-5.34,3.54,.063,.76,dark);
  deck.box(0,2.28,-5.01,2.87,.038,.052,cream);
  deck.box(0,3.09,-7.16,2.72,.068,1.08,"#5b7466");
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
  const markers=deck.ps.length/3;
  for(const s of [-1,1]) deck.box(s*1.741,2.81,-6.21,.176,.113,.167,s<0?"#278462":"#d13624");
  const bulbs=deck.ps.length/3;
  for(const s of [-1,1]) {
    deck.box(s*1.9,2.42,-4.78,.225,.31,.22,"#ffe1a3");
    deck.box(s*1.04,2.02,7.36,.225,.31,.22,"#ffe1a3");
  }
  deck.box(.56,3.165,8.57,.13,.166,.18,"#ffe794");
  // Mullions and glazing use one front-facing quad per surface. The former
  // boxes hid the aft panes under the cream trim when seen from astern.
  const pane=(x,z,dx,dz,h,color,tilt=0)=>{
    const a=[x-dx,2.57-h,z-dz],d=[x+dx,2.57-h,z+dz];
    deck.quad(a,d,[d[0],2.57+h,d[2]+tilt],[a[0],2.57+h,a[2]+tilt],color);
  };
  const bridge=(trim)=>{
    for(let i=-3;i<=3;i++) {
      pane(i*.425,trim?-5.638:-5.611,trim?.197:.16,0,trim?.215:.168,trim?bone:"#3d767b",.041);
      pane(i*.425,trim?-8.088:-8.105,trim?.197:.16,0,trim?.215:.168,trim?bone:"#3b6b6e");
    }
    for(const s of [-1,1]) for(let i=0;i<3;i++)
      pane(s*(trim?1.615:1.633),-6.14-i*.62,0,trim?.259:.208,trim?.218:.169,trim?bone:"#3d636a");
  };
  const frames=deck.ps.length/3;
  bridge(true);
  const windows=deck.ps.length/3;
  bridge(false);
  const ship=litGlass(deck.mesh("Vessel · bridge, winch and cargo deck"),light,(i,p)=>{
    if(i>=windows) return p.getZ(i)<-7.7?.85:.76;
    if(i>=frames) return .133;
    if(i>=bulbs) return 1.32;
    if(i>=markers) return p.getX(i)<0?2:3;
    const x=Math.abs(p.getX(i)),z=p.getZ(i),y=p.getY(i);
    const warm=Math.max(0,1-Math.min((x-1.9)**2+(z+4.78)**2,(x-1.04)**2+(z-7.36)**2)*.114);
    return .063+.153*warm*warm+(y>1.3?.039:0);
  });
  fitGrain(ship,planks,[boards]);
  receivingSurface(ship.material,cargo);
  glazing(ship.material);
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
    const u=sign*1.809;
    fx.xyz.setXYZ(n,x+c*u-r*6.21,s.position.y+2.815,z-c*6.21-r*u);
    if(sign>0) fx.rgba.setXYZW(n,2.27,.07,.036,.69*night);
    else fx.rgba.setXYZW(n,.051,1.191,.397,.74*night);
    fx.size.setXY(n++,.872,2);
    for(let i=0;i<2;i++) {
      const dx=sign*(i?1.04:1.9),dz=i?7.36:-4.78;
      fx.xyz.setXYZ(n,x+c*dx+r*dz,s.position.y+(i?2.12:2.56),z+c*dz-r*dx+.15);
      fx.rgba.setXYZW(n,3.8,1.5,.15,.49*night);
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

// Deck coordinates are in metres, bow at +Z. Never generate a new mesh per
// board, anchor or window. All of them ride with the original bridge batch.
const paint="#23514e",iron="#28383b",brass="#c4944e",steel="#6b807c",bone="#ead8a9",rust="#aa4f34";
const deckY=z=>1.21+Math.max(0,Math.abs(z)-7)*.055;
const beam=(stations,z)=>{
  for(let i=1;i<stations.length;i++) {
    const [b,w]=stations[i];
    if(z<=b) {
      const [a,u]=stations[i-1];
      return u+(w-u)*(z-a)/(b-a);
    }
  }
  return stations.at(-1)[1];
};

// Four sides, no buried ends. A half-round rubbing strip reads as one
// continuous highlight even when a stanchion is under a pixel wide.
function pipe(b,p,q,r,color,sides=4,cap=false) {
  const [x,y,z]=q.map((v,i)=>v-p[i]),len=Math.hypot(x,y,z);
  const h=Math.hypot(x,z);
  const a=h?[z/h,0,-x/h]:[1,0,0];
  const d=[y*a[2]/len,(z*a[0]-x*a[2])/len,-y*a[0]/len];
  const start=[],end=[];
  for(let j=0;j<sides;j++) {
    const t=(j+.5)*2*Math.PI/sides;
    const vec=a.map((c,k)=>r*(Math.cos(t)*c+Math.sin(t)*d[k]));
    start.push(p.map((c,k)=>c+vec[k]));
    end.push(q.map((c,k)=>c+vec[k]));
  }
  for(let j=0;j<sides;j++) {
    const k=(j+1)%sides;
    b.quad(start[j],start[k],end[k],end[j],color,1+.08*Math.cos((j+1)*2*Math.PI/sides));
    if(cap) b.face(end[j],end[k],q,color,1.12);
  }
}
function roundel(b,x,y,z,u,v,r,inner,ring,centre,n=10) {
  const pt=(i,a)=>[x,y,z].map((k,j)=>k+a*(u[j]*Math.cos(2*Math.PI*i/n)+v[j]*Math.sin(2*Math.PI*i/n)));
  for(let i=0;i<n;i++) {
    b.quad(pt(i,inner),pt(i,r),pt(i+1,r),pt(i+1,inner),ring,.88+.23*Math.sin((i+.5)*2*Math.PI/n));
    if(centre) b.face(pt(i,inner),pt(i+1,inner),[x,y,z],centre);
  }
}
const flat=[1,0,0],up=[0,1,0],along=[0,0,1];
export function deckBoards(b,stations) {
  const base=b.ps.length/3;
  const stain=["#b28258","#a97b53","#b48660","#c19065","#ab7953","#ad805b"];
  // Taper the last boards into the bow. Ends run to the same stations as
  // the hull. The sill covers the outside row, even in the heaviest swell.
  const stops=[-10,-9.45,-8.65,-7.25,-7,-6,-4.96,-2.95,-.25,2.38,4.65,6,7,7.35,8.45,9.35,10];
  const span=14;
  for(let i=1;i<stops.length;i++) {
    const z0=stops[i-1]+.009,z1=stops[i]-.009;
    const edge=(z,k,sign)=>[(beam(stations,z)-.034)*(k/span*2-1)+sign*.006,deckY(z),z];
    for(let j=0;j<span;j++) {
      if(z1< -5 && z0> -8.36 && j>1 && j<span-2) continue;
      b.quad(edge(z0,j,1),edge(z1,j,1),edge(z1,j+1,-1),edge(z0,j+1,-1),
        stain[(i*3+j*7+Math.floor(i*j*.41))%stain.length]);
    }
  }
  return [base,b.ps.length/3];
}

export function shipRail(b,stations) {
  const bow=[5.98,6.94,7.35,8.45,9.35,9.936];
  for(const s of [-1,1]) {
    const x=s*2.275;
    const sill=(z,y)=>[s*(beam(stations,z)-.06),deckY(z)+y,z];
    // A single long rail replaces a box for every span. Keep split rails
    // forward so the mooring lines still lead through an open fairlead.
    for(const [y,r,col] of [[1.714,.046,bone],[1.471,.028,steel],[1.246,.068,paint]])
      pipe(b,[x,y,-5.86],[x,y,5.98],r,col);
    for(let i=0;i<17;i++) {
      const z=-5.86+i*.74;
      pipe(b,[x,1.221,z],[x,1.715,z],.044,i%2?steel:bone);
    }
    for(let i=1;i<bow.length;i++) {
      const a=bow[i-1],c=bow[i];
      if(i>1) {
        pipe(b,sill(a,.506),sill(c,.506),.047,bone);
        pipe(b,sill(a,.283),sill(c,.283),.027,steel);
      }
      pipe(b,sill(a,.055),sill(c,.055),.077,paint);
      pipe(b,sill(c,0),sill(c,.532),.041,steel);
    }
    for(let j=0;j<15;j++){
      const z=-5.34+j*.67;
      b.quad([s*1.797,1.217,z-.2],[s*1.797,1.217,z+.2],[s*1.86,1.217,z+.2],[s*1.86,1.217,z-.2],"#ecba53");
    }
    const stern=[-8.67,-9.45,-9.936];
    for(let i=0;i<stern.length;i++) {
      const at=stern[i];
      pipe(b,sill(at,.016),sill(at,.471),.044,steel);
      if(i) {
        pipe(b,sill(stern[i-1],.451),sill(at,.451),.047,bone);
        pipe(b,sill(stern[i-1],.072),sill(at,.072),.075,paint);
      }
    }
    for(const z of [-8.561,6.62]) for(const shift of [-.15,.15]) {
      const x=s*(z<0?1.269:1.83)+shift;
      pipe(b,[x,1.202,z],[x,1.493,z],.075,iron);
      pipe(b,[x,1.491,z],[x,1.566,z],.093,steel,4,true);
    }
  }
  pipe(b,[-.132,1.88,9.936],[.132,1.88,9.936],.049,bone);
  pipe(b,[-.466,1.82,-9.936],[.466,1.82,-9.936],.047,bone);
  pipe(b,[-.466,1.44,-9.936],[.466,1.44,-9.936],.075,paint);
}

// Windlass, twin brake drums, hawse pipes and two runs of anchor chain.
// The forward hatch and raised king post leave the last cargo slot clear.
export function forecastle(b,skin) {
  b.box(0,1.29,7.171,1.76,.157,.74,paint);
  b.box(0,1.392,7.171,1.83,.072,.822,steel);
  pipe(b,[-.784,1.602,7.18],[.784,1.602,7.18],.112,iron,8,true);
  b.box(0,1.572,7.18,.312,.376,.38,"#41746c");
  for(const s of [-1,1]) {
    const axle=(a,c,r,col)=>pipe(b,[s*a,1.602,7.18],[s*c,1.602,7.18],r,col,10,true);
    axle(.22,.566,.181,iron);
    axle(.188,.244,.246,rust);
    axle(.56,.63,.246,rust);
    axle(.645,.684,.167,brass);
    for(const u of [.291,.402,.514]) pipe(b,[s*(u-.031),1.602,7.18],[s*(u+.031),1.602,7.18],.19,"#64665a",10);
    const a=[s*.411,1.759,7.31],d=[s*.414,1.35,7.63],e=[s*1.038,1.347,8.38];
    pipe(b,a,d,.061,iron);
    pipe(b,d,e,.061,iron);
    roundel(b,s*1.038,1.344,8.38,along,flat,.206,.117,brass,iron);
    for(let i=1;i<6;i++) {
      const p=d.map((c,j)=>c+(e[j]-c)*i/6);
      pipe(b,[p[0]+.053,p[1],p[2]-s*.052],[p[0]-.053,p[1],p[2]+s*.052],.051,steel);
    }
    // A matching port and starboard socket on the raked hull.
    const u=[s*-.38,0,.92],v=[s*.144,.99,0];
    roundel(b,1.596*s,.814,8.29,u,v,.188,.131,brass,iron);
    const hub=[s*1.6,.789,8.32],foot=[s*1.558,.462,8.36];
    pipe(b,hub,foot,.063,iron);
    for(const j of [-1,1]) pipe(b,foot,[s*(1.59-.103*j),.562,8.33+.236*j],.071,iron,4,true);
  }
  pipe(b,[0,1.344,8.57],[0,3.45,8.57],.082,paint,8);
  pipe(b,[0,1.276,8.57],[0,1.53,8.57],.151,brass,8,true);
  pipe(b,[-.603,3.065,8.57],[.612,3.065,8.57],.049,bone);
  for(const s of [-1,1]) pipe(b,skin(7.86,1.258,s*1.448),[0,3.38,8.57],.019,iron);
  b.box(.55,3.135,8.57,.18,.13,.17,brass);
  // Painted emergency access with a raised gasket and two hinges.
  b.box(0,1.368,9.137,.646,.116,.502,paint);
  b.box(0,1.442,9.137,.623,.053,.477,rust);
  for(const x of [-.21,.21]) b.box(x,1.465,8.918,.08,.034,.151,steel);
  roundel(b,0,1.476,9.137,along,flat,.111,.071,bone,iron,8);
}

export function wheelhouse(b) {
  // Narrow top cabin with a projecting brow above the sloped glass.
  b.box(0,1.25,-6.7,3.84,.11,3.43,iron);
  b.box(0,1.661,-6.65,3.51,.82,3.29,"#d9cba8");
  b.box(0,1.426,-6.65,3.546,.273,3.34,paint);
  b.box(0,2.128,-6.75,3.35,.21,2.8,"#38615a");
  b.box(0,2.298,-6.86,3.2,.222,2.46,"#f1d7a4");
  b.box(0,2.596,-6.86,3.198,.445,2.433,iron);
  b.box(0,2.918,-6.86,3.53,.175,2.74,paint);
  b.box(0,3.03,-6.8,3.22,.055,2.42,"#638274");
  for(const s of [-1,1]) {
    b.box(s*1.773,1.71,-6.98,.051,.689,.63,paint);
    b.box(s*1.812,1.713,-6.98,.034,.532,.5,bone);
    b.box(s*1.837,1.699,-6.82,.032,.033,.12,brass);
    for(const z of [-5.38,-5.85,-6.98,-7.77]) roundel(b,s*(z===-6.98?1.835:1.762),1.819,z,along,up,.139,.102,brass,iron,8);
    for(const j of [-1,1]) roundel(b,s*(.703+.238*j),1.79,-4.995,flat,up,.152,.115,brass,"#214148",8);
    b.box(s*1.699,2.817,-6.21,.151,.18,.192,iron);
    // Grab rails along the roof.
    for(const x of [-.166,.641]) {
      pipe(b,[s*1.49,3.03,-6.566-x],[s*1.49,3.24,-6.566-x],.024,steel);
    }
    pipe(b,[s*1.49,3.231,-6.324],[s*1.49,3.231,-7.296],.026,bone);
  }
  for(const x of [-1.58,-1.28]) pipe(b,[x,1.227,-4.969],[x,2.802,-4.969],.029,steel);
  for(let i=0;i<7;i++) b.box(-1.43,1.32+i*.212,-4.95,.313,.044,.054,brass);
  b.box(0,1.724,-4.968,.556,.67,.088,"#55736a");
  b.box(0,1.718,-4.914,.443,.558,.029,bone);
  roundel(b,0,1.804,-4.892,flat,up,.137,.102,paint,"#25434b",8);
  b.box(.146,1.644,-4.891,.084,.032,.032,brass);
  // Hollow funnel with a buff band, a soot-black rim and a lip.
  const point=(i,r,y)=>[1.09+r*Math.cos(i*Math.PI/6),y,-7.59+r*Math.sin(i*Math.PI/6)];
  for(let i=0;i<12;i++) {
    let prev=3.035;
    for(const [y,r,col] of [[3.234,.321,iron],[3.48,.321,rust],[3.583,.321,bone],[3.729,.321,rust],[3.854,.34,iron]]) {
      b.quad(point(i,r,prev),point(i,r,y),point(i+1,r,y),point(i+1,r,prev),col);
      prev=y;
    }
  }
  roundel(b,1.09,3.855,-7.59,along,flat,.344,.248,steel,"#1a2020",12);
  pipe(b,[-.83,3.03,-6.92],[-.83,3.78,-6.92],.069,paint,6,true);
  pipe(b,[-1.46,3.539,-6.92],[-.21,3.539,-6.92],.054,steel);
  for(const s of [-1,1]) pipe(b,[-.83+s*.393,3.54,-6.92],[-.83,3.19,-6.92],.027,bone);
  b.box(-.83,3.808,-6.92,.929,.103,.154,bone);
  b.box(-1.243,3.82,-6.914,.155,.121,.162,rust);
  b.box(-.62,3.114,-6.167,.951,.113,.562,iron);
  for(let i=0;i<5;i++) b.box(-.986+i*.182,3.177,-6.167,.121,.035,.472,"#628b93");
  // Flared brass whistle.
  pipe(b,[.374,3.045,-6.52],[.374,3.396,-6.52],.071,paint);
  pipe(b,[.374,3.396,-6.864],[.374,3.396,-6.45],.101,brass,8);
  const cone=(i,r,z)=>[.374+r*Math.cos(i*Math.PI/4),3.396+r*Math.sin(i*Math.PI/4),z];
  for(let i=0;i<8;i++) b.quad(cone(i,.089,-6.45),cone(i+1,.089,-6.45),
    cone(i+1,.183,-6.162),cone(i,.183,-6.162),"#dcaa54");
  roundel(b,.374,3.396,-6.161,flat,up,.188,.153,"#e8b65c","#663f23",8);
}

// One reflected sky gradient on just the glazing. Reuse the lamp mask,
// local coordinates and camera direction of the existing receiving surface.
function glazing(mat) {
  const prior=mat.onBeforeCompile,key=mat.customProgramCacheKey();
  mat.customProgramCacheKey=()=>key+":bridge-glass";
  mat.onBeforeCompile=function(shader,renderer) {
    prior.call(this,shader,renderer);
    shader.fragmentShader=shader.fragmentShader.replace("#include <opaque_fragment>",`
      if(vLampLevel>1.5) {
        vec3 lamp=vLampLevel>2.5?vec3(2.9,.045,.015):vec3(.031,1.49,.53);
        outgoingLight=mix(diffuseColor.rgb,lamp,.12+.88*smoothstep(.035,.74,lampTime.z));
      } else if(vLampLevel>.7 && vLampLevel<1.) {
        vec3 ray=normalize(vViewPosition);
        vec3 sky=inverseTransformDirection(reflect(-ray,normal),viewMatrix);
        float rim=1.-abs(dot(ray,normal));
        float band=smoothstep(.041,.179,sky.y+.15);
        float sweep=abs(vSurface.y-2.49+.183*sky.y-(vSurface.x+.377*vSurface.z)*.047);
        vec3 glass=mix(vec3(.016,.084,.107),vec3(.26,.518,.61),band*.62+rim*.38);
        glass+=vec3(.325,.455,.436)*(1.-smoothstep(.012,.06,sweep));
        outgoingLight=mix(outgoingLight,glass,(1.-smoothstep(.035,.773,lampTime.z))*.75);
      }
      #include <opaque_fragment>
    `);
  };
}
