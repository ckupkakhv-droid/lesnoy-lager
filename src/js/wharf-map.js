// Building footprints stay available to navigation even when the wharf is not visible.
export const sheds=[[40,-16,9.5,9.5,false],[47,15,7.6,8.2,true],[34,9.09,5.8,3.52,true]];
export const quarters=[[29.25,9.4,3.1,2.8,true]];
export const crates=([x,z,w,d])=>w>9?[[37,-9.6],[40,-9.6],[43,-9.6]]:
  w<4?[[26.736,z-.674],[26.736,z+.674]]:
  w<6?[[38.3,7.1],[38.3,9.65],[38.3,12.2]]:
  [[x-1.316,z+d*.5+1.26],[x,z+d*.5+1.26],[x+1.316,z+d*.5+1.26]];

// Cover a building by overlapping circles matching the world's contact
// test and the A* grid. Adjacent buildings must not leave a narrow trap.
function footprint([x,z,w,d]) {
  const countX=Math.ceil(w/1.94),countZ=Math.ceil(d/1.94);
  const a=w/countX,c=d/countZ;
  const r=Math.max(a,c)*.589;
  const result=[];
  for(let i=0;i<countX;i++) for(let j=0;j<countZ;j++)
    result.push([x+(i+.5)*a-w*.5,z+(j+.5)*c-d*.5,r]);
  return result;
}

const storeSolids=plans=>plans.flatMap(row=>[...footprint(row),...crates(row).map(([x,z])=>[x,z,.581])]);
export const wharfSolids=[...storeSolids(sheds),[61,6,1.6]];
export const crewSolids=storeSolids(quarters);
export const depotBounds=[...sheds,...quarters].flatMap(row=>{
  const [x,z,w,d]=row;
  return [[x,z,w*.5+.295,d*.5+.282],...crates(row).map(([u,v])=>[u,v,.611,.551])];
});

// A saved location can be inside new timberwork. Check only when
// scenery is installed. Restore at the nearest unobstructed footprint.
export function freeApron(hero,origin,obstacles,radius) {
  const {x,z}=hero;
  if(Math.abs(x-origin.x-38)>26 || Math.abs(z-origin.z)>25) return;
  const here=obstacles.filter(o=>o.port160 && Math.abs(o.x-x)<9+o.r && Math.abs(o.z-z)<9+o.r);
  const free=(u,v,margin=0)=>here.every(o=>(o.x-u)**2+(o.z-v)**2>=(o.r+radius+margin)**2-1e-8);
  if(free(x,z)) return;
  for(let k=1;k<=34;k++) for(let j=0;j<24;j++){
    const u=x+Math.sin(j*Math.PI/12)*k*.226,v=z+Math.cos(j*Math.PI/12)*k*.226;
    if(u-origin.x>61.57 || !free(u,v,.07)) continue;
    Object.assign(hero,{x:u,z:v,vx:0,vz:0});
    return;
  }
}

export const officeSolids=[
  [36.11,-1.521,.996],[37.721,-1.521,1.017],[36.11,-.092,1.054],[37.721,-.091,1.071],
  [36.161,1.061,.308],[39.667,-1.372,.51],[32.091,1.44,.132],[37.308,4.522,.132],
  ...[[40.39,5.54],[30.78,-1.45],[27.49,5.26]].flatMap(([x,z])=>[[x,z-.412,.397],[x,z+.412,.397]])
];
