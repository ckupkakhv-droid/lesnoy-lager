// Distances in metres, relative to the shore origin. The left end of
// each skid road is the log landing. Whichever tree is being cut, the
// truck turns in the clearing instead of crossing the grove or the yard.
export const skidLoops=[
  [12.87,29.88,-15.63,2.13,1],
  [29.55,43.72,-25.5,1.86,1],
  [12.68,32.79,15.63,2.17,-1],
  [29.81,38.94,23.59,1.99,-1]
];
// Both the port and the offline road rasterizer must use exactly the same stems.
export const crewSites=[
  {yard:[31,-10],trees:[9,-22],stems:16},
  {yard:[39,-10],trees:[23,-22],stems:16},
  {yard:[36,12],trees:[9,22],stems:15},
  {yard:[46,11],trees:[23,22],stems:17}
];
export function crewEndpoint(i,tree,site=crewSites[i]) {
  const yard=site?.yard||[9+i*4,13],woods=site?.trees||[4+i*8,4],n=tree+1+i*31;
  const target=site?.targets?.[tree]||[
    woods[0]+(tree%4-1.5)*1.05+.18*Math.sin(n*4.231),
    woods[1]+(Math.floor(tree/4)-1.5)*1.15+.18*Math.cos(n*3.371)
  ];
  return {yard,target};
}
export const liftTimes=[14,18,22,24];
// The landing has no moving vehicle while the grapple is down. These
// points sit on the outer shoulder, away from a neighbouring road.
export const unloadingTime=3.4;
export const landingRadius=2.115;
export const deliverySide=index=>index===1?1:-1;
const clamp=v=>Math.min(1,Math.max(0,v));
const ease=t=>(t=clamp(t),t*t*(3-2*t));

export function haulPose(crew,index) {
  const {phase,elapsed}=crew;
  const leg=phase==="out"?ease(elapsed/(liftTimes[index]*.52)):
    phase==="cut"?1:phase==="haul"?1+ease(elapsed/(liftTimes[index]-unloadingTime)):phase==="wait"?2:0;
  const unload=phase==="haul"?clamp(1-(liftTimes[index]-elapsed)/unloadingTime):0;
  return roadPose(index,leg,phase==="haul" || phase==="wait"?crew.cargo:0,unload);
}

// Share the actual road, including the turning circles, between vehicles.
export function roadPose(index,leg,load=0,unload=0) {
  const [left,right,z,r,sign]=skidLoops[index];
  const straight=right-left;
  const quarter=Math.PI*r/2,half=straight+2*quarter;
  const drive=leg*half;
  // End the loop on a whole rotation so an idle truck does not jump.
  const wheelPhase=leg*Math.PI*Math.round(half/(Math.PI*.423));
  const home=leg>1,offset=home?drive-half:drive;
  let x,y,heading;
  if(offset<quarter) {
    heading=offset/r;
    x=right+r*Math.cos(heading);
    y=r*Math.sin(heading);
  } else if(offset<quarter+straight) {
    heading=Math.PI*.5;
    x=right-(offset-quarter);
    y=r;
  } else {
    heading=Math.PI*.5+(offset-straight-quarter)/r;
    x=left+r*Math.cos(heading);
    y=r*Math.sin(heading);
  }
  if(home) {x=left+right-x;y=-y;heading+=Math.PI;}
  const yaw=sign>0?-heading:heading+Math.PI;
  const steering=-sign*(1-ease((Math.min(offset-quarter,quarter+straight-offset)+.65)/1.28));
  const moving=leg%1;
  return {x,z:z+sign*y,yaw,turn:heading,steering,drive,wheelPhase,speed:Math.sin(moving*Math.PI),leg,unload,
    load};
}

// A side-on tracking shot keeps the driver in view, including on tight
// bends. A front-mounted camera would spin twice through the warehouses.
export function haulCamera(shot,pose,index,aspect,quiet) {
  const turn=quiet?0:pose.steering*.051;
  const portrait=aspect<=1;
  const side=index===1 || index===3 ? 1:-1;
  const dir=side*(portrait?.78:.513)+turn;
  shot.yaw=index===1?Math.PI-dir:dir;
  shot.pitch=quiet?39:portrait?36:29;
  shot.centered=true;
  shot.distP=10.92+5.86*(1-ease((aspect-.47)/.48));
  shot.distL=10.13+.84*(1-ease((aspect-1)/.32))+(quiet?1.32:0);
  // Ease the camera into the landing before the crane starts to unfold.
  // The driver, both jaws and the outer ends of the timber stay in shot.
  const landing=ease((.097-Math.abs(1-pose.leg))/.09);
  const atYard=ease((Math.abs(1-pose.leg)-.916)/.079);
  const opening=quiet?1:landing+atYard;
  const turnIn=1-ease((aspect-.48)/.99);
  const lateral=(index===1 || index===2?-1:1)*landing+(index<2?-1:1)*atYard;
  const shift=quiet?0:lateral*turnIn*.516;
  shot.shiftX=Math.cos(shot.yaw)*shift;
  shot.shiftZ=-Math.sin(shot.yaw)*shift;
  shot.lookY=1.135+opening*(portrait?.284:.182);
  shot.distP+=opening*(2.18+(quiet?4.26:2.72)*(1-ease((aspect-.49)/.366)));
  shot.distL+=opening*(2.12+1.28*(1-ease((aspect-1)/.39)))+
    1.86*(quiet?1:index===0?landing:index===1 || index===3?atYard:0);
}
export function padHeight(x,z) {
  return .025+.14*clamp((Math.abs(z)-9)/15)*clamp((30-x)/12)*
    (.5+.5*Math.sin(x*.34+z*.57)*Math.cos(z*.41))*clamp((Math.abs(z)-10)/4);
}

// The harbour mesh has two triangles per cell. Sample the same diagonal
// under each bunk and axle so a bundle stays put on a cambered turn.
export const shoreEdge=z=>61+Math.sin(z*.182)*.91+Math.sin(z*.395)*.23;
export function terraceStart(z) {
  const join=clamp((Math.abs(z-2.32)-5.3)/3.2);
  return -(.7+.55*Math.sin(z*.46)+.32*Math.sin(z*.93))*join;
}
const strips=[];
function strip(k) {
  if(strips[k]) return strips[k];
  const z=2*k-38,x=terraceStart(z),step=(shoreEdge(z)-x)/31;
  const y=Float32Array.from({length:32},(_,i)=>padHeight(x+i*step,z));
  return strips[k]={x,step,y};
}
export function roadHeight(x,z) {
  if(x>=33 || Math.abs(z)<8 || Math.abs(z)>=38) return .025;
  const row=19+z*.5,k=Math.floor(row),t=row-k;
  const a=strip(k),b=strip(k+1);
  const step=a.step+(b.step-a.step)*t;
  const u=clamp((x-a.x-(b.x-a.x)*t)/(31*step))*31,j=Math.min(30,Math.floor(u));
  const dx=x-a.x-a.step*j-t*(b.x-a.x+(b.step-a.step)*j);
  const slope=dx-t*b.step;
  if(slope>=0) return a.y[j]+t*(b.y[j+1]-a.y[j])+(slope/a.step)*(a.y[j+1]-a.y[j]);
  return a.y[j]+t*(b.y[j]-a.y[j])+(dx/b.step)*(b.y[j+1]-b.y[j]);
}

export function underTruck(x,z) {
  if(Math.abs(z)<10 || Math.abs(z)>30 || x<8 || x>49) return false;
  return skidLoops.some(([a,b,y,r])=>
    Math.abs(Math.hypot(Math.max(0,a-x,x-b),z-y)-r)<1.86);
}

export function wetTread(map,x,z) {
  if(!map) return false;
  const u=Math.floor((x+10)*6.4),v=Math.floor((z+40)*6.4);
  return u>=0 && u<480 && v>=0 && v<512 && map[(v*480+u)*4+2]>121;
}
