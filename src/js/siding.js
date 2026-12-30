// The narrow mine siding runs east to west. It shares the same timetable
// as the rendered train, even when following the hero on foot.
import {emptyRun,railMotion,railBed} from "./freight.js";

const run=emptyRun();
const buffers=1.98,last=1.876,half=1.061;
const back=count=>railBed.first+(count-1)*railBed.pitch;
const north=railBed.z-half,south=railBed.z+half;
const margin=.002;

// Sample the same envelope without mutating the hero. The companion
// steps aside even when a moving train reaches her while she is waiting.
export function freightOccupies(yard,x,z) {
  if(!yard?.level || z<=north || z>=south || x< -57 || x> -19) return false;
  const m=railMotion(yard,run);
  return x>m.x-back(m.count)-last && x<m.x+buffers;
}

// Called only for a hero close to the line. Use the whole consist as one
// body so a tap can never squeeze the player into a narrow coupling.
export function meetFreight(world,yard,x,z) {
  const h=world.hero;
  if(!freightOccupies(yard,h.x,h.z)) return false;
  const left=run.x-back(run.count)-last,right=run.x+buffers;

  // Allow motion along a platform face and around the buffers. If the
  // player is already on a moving train's path, step to the nearest
  // clear verge instead of dragging them along in front of the train.
  if(z>north && z<south && (x<=left || x>=right)) {
    const sign=x<=left?-1:1;
    h.x=sign<0?left-margin:right+margin;
    if(sign*h.vx<0) h.vx=0;
  } else {
    // Behind the discharge grate there is no standing room between
    // hopper and train. The other side is also clear of the gantry legs.
    const blocked=h.x> -33.65 && h.x< -19 ||
      Math.abs(h.x+49.29)<.66 || Math.abs(h.x+47.71)<.66;
    const sign=z<=north || z<south && z<railBed.z && !blocked?-1:1;
    h.z=sign<0?north-margin:south+margin;
    if(sign*h.vz<0) h.vz=0;
  }
  h.speed=Math.hypot(h.vx,h.vz);
  return true;
}

export function sidingFixtures(world) {
  const peg=(x,z,r)=>world.addObstacle({x,z,r,mine184:true});
  for(const x of [-49.29,-47.71]) {
    peg(x,-97.67,.256);
    peg(x,railBed.z-.87,.22);
  }
  peg(-47.274,-97.794,.253);
  for(let i=0;i<4;i++) peg(-27.102+i*.936,railBed.z+2.34,.559);
  for(let i=0;i<13;i++) peg(-32.589+i*.994,railBed.z-1.675,.876);
  for(const s of [-1,0,1]) peg(-18.3,railBed.z+.46*s,.201);
}

// Only taps that could cross the consist need this overlay. The worker
// pathfinder and the main station retain their own unmodified occupancy
// masks. Reuse the A* buffers and change just the last few marked rows.
const grids=new WeakMap();
export function sidingNav(base,yard,hero,x,z) {
  if(!yard?.level || Math.min(hero.z,z)>south+.333 || Math.max(hero.z,z)<north-.333 ||
      Math.min(hero.x,x)>-18 || Math.max(hero.x,x)<-57) return base;
  const {x:front,count}=railMotion(yard,run);
  const left=front-back(count)-last,right=front+buffers;
  if(Math.max(x,hero.x)<left-1 || Math.min(x,hero.x)>right+1) return base;
  let nav=grids.get(base);
  if(!nav) {
    nav=new base.constructor({x0:base.x0,z0:base.z0,x1:base.x0+base.cell*base.nx,z1:base.z0+base.cell*base.nz});
    nav.base=base;
    nav.estateNetwork=true;
    nav.estateWorld=base.estateWorld;
    nav.regions=base.regions;
    nav.blocked.set(base.blocked);
    nav.changed=[];
    grids.set(base,nav);
  }
  if(left===nav.left && right===nav.right) return nav;
  nav.left=left;
  nav.right=right;
  for(const i of nav.changed) nav.blocked[i]=base.blocked[i];
  nav.changed.length=0;
  const clearance=(px,pz)=>Math.max(left-px,px-right,north-pz,pz-south);
  const pose={visible:true,position:{x:(left+right)*.5,z:railBed.z},rotation:{y:0}};
  nav.berth=[...(base.berth||[]),{pose,w:(right-left)*.5,l:half,clearance}];
  for(let j=nav.cj(north-.36);j<=nav.cj(south+.36);j++)
    for(let i=nav.ci(left-.36);i<=nav.ci(right+.36);i++) {
      if(clearance(...nav.center(i,j))>.333) continue;
      const k=j*nav.nx+i;
      nav.blocked[k]=1;
      nav.changed.push(k);
    }
  return nav;
}
