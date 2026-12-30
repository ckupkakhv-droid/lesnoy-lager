// The dog follows the Goblin through the ordinary camp. A carried item
// remains the original entry in g.drops up to the moment it reaches the
// backpack. On reload the object is on the ground at its last safe point.
import {makeLaika} from "./laika.js";
import {dogGuides,training,fetchRadius} from "./search-state.js";
import {hides} from "./hut-state.js";

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
const square=(x,z)=>x*x+z*z;
const range=(a,b)=>Math.hypot(b.x-a.x,b.z-a.z);
const slot=g=>g.bag.length+g.pending.length<g.cap;

export function inCamp(g) {
  return g.heroKind==="goblin" && !!g.trailCareer?.search?.badges[0] && dogGuides(g.trailCareer) &&
    g.isBuilt("workbench") && !g.trailActive && !g.passenger39?.aboard && !g.uf;
}

// Small independent cache. Probing Iskra's route must not evict the
// Goblin's collision cache when she runs out to a distant hide.
export function dogGround(g,ops) {
  const w=g.world;
  // Only rebuild the 4 m grid when construction changes the map. Cleared
  // trees and regrowth are read directly from the live tree records.
  const cells=new Map();
  let total=-1,last=null,trees=-1;
  const key=(i,j)=>i*1024+j;
  function add(item) {
    const pad=item.r+.43;
    for(let i=Math.floor((item.x-pad)*.25);i<=Math.floor((item.x+pad)*.25);i++)
      for(let j=Math.floor((item.z-pad)*.25);j<=Math.floor((item.z+pad)*.25);j++) {
        const k=key(i,j);
        if(!cells.has(k)) cells.set(k,[]);
        cells.get(k).push(item);
      }
  }
  function index() {
    cells.clear();
    total=w.obstacles.length;last=w.obstacles[total-1];trees=g.trees?.length;
    for(const o of w.obstacles) add(o);
    // The hero already treats camp pines and the northern timber stands as solids.
    if(g.trees) for(const tree of g.trees) if(tree.zone==="birch" || tree.zone==="oak" || tree.zone==="spruce") add(tree);
  }
  const floor=(x,z,r)=>{
    if(!w.inAreas(x,z) || ops.blocked(x,z)) return false;
    if(total!==w.obstacles.length || last!==w.obstacles[total-1] || trees!==g.trees?.length) index();
    const nearby=cells.get(key(Math.floor(x*.25),Math.floor(z*.25)));
    if(nearby) for(const o of nearby) {
      if(o.kind && o.zone && (o.state!=="grown" || !g.treeOpen(o))) continue;
      if(square(x-o.x,z-o.z)<(o.r+r)**2) return false;
    }
    const spans=ops.fences(x,z);
    if(spans) for(const f of spans) {
      const along=f.vertical?z:x;
      const side=(f.vertical?x:z)-f.line;
      if(Math.abs(side)<r+.046 && square(along-clamp(along,f.from,f.to),side)<(r+.046)**2) return false;
    }
    return true;
  };
  function clear(x,z,toX,toZ,r=.253) {
    const n=Math.max(1,Math.ceil(Math.hypot(toX-x,toZ-z)*5.5));
    for(let i=1;i<=n;i++) if(!floor(x+(toX-x)*i/n,z+(toZ-z)*i/n,r)) return false;
    return ops.track(x,z,toX,toZ);
  }
  return {floor,clear};
}

export function campFollower(g,ops) {
  const p={x:0,z:0,rot:0,distance:0,speed:0,sniff:0,ears:1,look:0,wag:.54,show:false};
  const {floor,clear}=dogGround(g,ops);
  const h=g.world.hero;
  let seek=null,carry=null,check=0,wait=0,side=-1,detour=0,loiter=0,stalled=0;
  let lastX=NaN,lastZ=NaN,previous=0,returnSide=0;
  const crumbs=[];
  const aim={x:0,z:0},home={x:0,z:0};
  const ready=d=>d.from==="hunt" && d.life>0 && hides.includes(d.item) && slot(g) && ops.canTake(d);
  function release() {
    seek=null;carry=null;wait=0;check=.62;stalled=0;returnSide=0;
  }
  function sleep(){
    if(p.show) release();
    p.show=false;p.speed=0;crumbs.length=0;
  }
  function place() {
    for(const a of [-2.11,2.11,-1.34,1.34,Math.PI,.54,-.54,0]) {
      const x=h.x+Math.sin(h.rot+a)*1.02,z=h.z+Math.cos(h.rot+a)*1.02;
      if(!clear(h.x,h.z,x,z)) continue;
      p.x=x;p.z=z;p.rot=h.rot;side=Math.sign(a)||1;
      p.show=true;lastX=h.x;lastZ=h.z;previous=h.rot;loiter=0;
      return true;
    }
    return false;
  }
  function find() {
    let best=null,score=Infinity;
    const radius=fetchRadius(g.trailCareer);
    const reach=ops.pickRadius(),priority=ops.needHide?.();
    for(const d of g.drops) {
      if(d.from!=="hunt" || d.life<.75 || !hides.includes(d.item)) continue;
      const dist=square(h.x-d.x,h.z-d.z);
      if(!(dist<=radius*radius && dist>(reach+.1)**2)) continue;
      const value=dist+(d.item==="hide"?0:priority?radius*radius:3);
      if(value>=score || !clear(p.x,p.z,d.x,d.z) || !clear(d.x,d.z,h.x,h.z) || !ready(d)) continue;
      score=value;best=d;
    }
    return best;
  }
  function noteStep() {
    const delta=Math.hypot(h.x-lastX,h.z-lastZ);
    if(delta<.19) return;
    // A short trace around corners, shared by heel and return. It contains
    // actual safe positions, so a sharp bend need not cut through a fence.
    crumbs.push({x:lastX,z:lastZ});
    if(crumbs.length>40) crumbs.shift();
    lastX=h.x;lastZ=h.z;
  }
  function heel(dt) {
    const speed=h.speed||0;
    previous+=angle(h.rot-previous)*Math.min(1,dt*7.3);
    if(loiter>.436 && range(p,h)<1.49 && range(p,h)>.78 && floor(p.x,p.z,.25)) {
      aim.x=p.x;aim.z=p.z;return;
    }
    const rear=g.travois?.hitched ? .11 : .6+Math.min(.5,speed*.116);
    const lateral=g.travois?.hitched?1.16:.926;
    for(const sign of [side,-side]) {
      const x=h.x+Math.cos(previous)*lateral*sign-Math.sin(previous)*rear;
      const z=h.z-Math.sin(previous)*lateral*sign-Math.cos(previous)*rear;
      if(floor(x,z,.276) && clear(h.x,h.z,x,z)) {
        side=sign;aim.x=x;aim.z=z;return;
      }
    }
    let i=crumbs.length-1;
    while(i>=0 && range(crumbs[i],h)<.926) i--;
    const end=crumbs[i]||h;
    aim.x=end.x;aim.z=end.z;
  }
  function steer(dt,target,pace,stop) {
    let dx=target.x-p.x,dz=target.z-p.z;
    let span=Math.hypot(dx,dz);
    const direct=Math.atan2(dx,dz);
    let turn=direct;
    if(span>stop && !clear(p.x,p.z,target.x,target.z)) {
      let reroute=false;
      if(!seek) for(let i=crumbs.length-1;i>=0;i--) {
        const q=crumbs[i];
        if(range(q,h)>range(p,h)+.32 || range(q,p)<.24 || !clear(p.x,p.z,q.x,q.z)) continue;
        turn=Math.atan2(q.x-p.x,q.z-p.z);reroute=true;
        span=Math.hypot(q.x-p.x,q.z-p.z);
        break;
      }
      if(!reroute) {
        const sign=detour||side;
        for(const delta of [0,.54,-.54,1.077,-1.077,1.6,-1.6]) {
          const a=direct+delta*sign,step=Math.min(.51,span);
          if(!clear(p.x,p.z,p.x+Math.sin(a)*step,p.z+Math.cos(a)*step)) continue;
          turn=a;
          if(delta!==0 && !detour) detour=delta>0?sign:-sign;
          break;
        }
      }
    } else detour=0;
    const desired=span>stop+.013?Math.min(pace,(span-stop)*6.4):0;
    if(desired>0) p.rot+=clamp(angle(turn-p.rot),-dt*10.2,dt*10.2);
    const facing=Math.max(0,Math.cos(angle(p.rot-turn)));
    const speed=p.speed+clamp(desired*facing-p.speed,-dt*24,dt*15);
    const length=Math.min(speed*dt,Math.max(0,span-stop));
    if(length>.00001) {
      let x=p.x+Math.sin(p.rot)*length,z=p.z+Math.cos(p.rot)*length;
      let valid=clear(p.x,p.z,x,z);
      if(!valid && turn!==p.rot) {
        x=p.x+Math.sin(turn)*length;z=p.z+Math.cos(turn)*length;
        valid=clear(p.x,p.z,x,z);
      }
      if(valid) {
        p.x=x;p.z=z;p.distance+=length;
        p.speed=length/dt;stalled=0;return;
      }
    }
    p.speed=0;
    if(desired>.52) stalled+=dt; else stalled=0;
  }
  function returnToHand(dt) {
    // In the fixed camp view the bag obscures a dog directly behind the
    // player. Curve the last few steps to a free shoulder. Keep the
    // direct path in narrow spaces and while the player is sprinting.
    if(range(h,p)<2.95 && h.speed<1.16) {
      const first=returnSide || (p.x<h.x?-1:1);
      for(let i=0;i<2;i++) {
        const sign=i?-first:first;
        const x=h.x+sign*.933,z=h.z+.115;
        if(!clear(h.x,h.z,x,z) || !clear(p.x,p.z,x,z)) continue;
        returnSide=sign;
        home.x=x;home.z=z;
        steer(dt,home,5.9,.035);
        if(range(p,home)<.265 && range(p,h)<1.137) {
          const turn=Math.atan2(h.x-p.x,h.z-p.z)-p.rot;
          p.rot+=clamp(angle(turn),-dt*11,dt*11);
          return true;
        }
        return false;
      }
    }
    steer(dt,h,6.97,.704);
    return range(p,h)<.935;
  }
  function update(dt,time) {
    if(!inCamp(g) || ops.away()) {sleep();return;}
    if(p.show && (range(p,h)>10.9 || Math.hypot(lastX-h.x,lastZ-h.z)>3.6 || !floor(p.x,p.z,.215))) sleep();
    if(!p.show && !place()) return;
    noteStep();
    const s=g.trailCareer,dispatch=s.search.fetch;
    loiter=h.speed>.32?0:loiter+dt;
    if((seek || carry) && (!dispatch || !slot(g) || !g.drops.includes(seek||carry) || stalled>.74)) release();
    if(seek && (range(seek,h)>fetchRadius(s)+.64 || seek.life<=0)) release();
    if(carry && carry.life<=0) release();
    check-=dt;
    if(check<=0) {
      check=.328;
      if(!seek && !carry && dispatch && slot(g) && g.drops.length && !g.dropT) seek=find();
      if((seek || carry) && !ready(seek||carry)) release();
    }
    p.ears=seek?1:carry?.84:.69;
    p.look=0;p.wag=carry?.85:seek?.44:.36;
    p.sniff=0;
    let arrived=false;
    if(seek) {
      steer(dt,seek,4.85,.314);
      if(range(p,seek)<.43) {
        p.sniff=1;wait+=dt;
        if(wait>=.326) {
          if(ready(seek)) {carry=seek;seek=null;wait=0;}
          else release();
        }
      } else wait=0;
    } else if(carry) {
      // Come to the hero's side. Only the ordinary pickup rule can
      // transfer ownership, after checking reservations one last time.
      arrived=returnToHand(dt);
    } else {
      heel(dt);steer(dt,aim,Math.min(7.9,2.89+(h.speed||0)+range(h,p)),.105);
      if(p.speed<.19) {
        const nearby=angle(Math.atan2(h.x-p.x,h.z-p.z)-p.rot);
        p.look=clamp(nearby,-.52,.52);
        p.sniff=loiter>1.8 && Math.sin(time*.973)>.39?.84:0;
        p.wag=.55;
      }
      if(stalled>.97 || range(p,h)>7.66) sleep();
    }
    if(carry) {
      carry.x=p.x;carry.z=p.z;
      if(arrived && !g.dropT) {
        if(ready(carry) && ops.deliver(carry,p)) {
          s.search.fetched=Math.min(1e8,s.search.fetched+1);
          release();check=.77;
        } else release();
      }
    }
  }
  return {p,update,sleep,get carried(){return carry;},get target(){return seek;}};
}

export function joinCamp(g,stage,ops,kit) {
  const guide=campFollower(g,ops),dog=makeLaika(kit);
  const shade=kit.shadow(.89,.52);
  const at=new kit.Vec(),rot=new kit.Quaternion();
  shade.scale.set(.62,1,1.04);
  dog.root.add(shade);
  dog.root.name="camp · Iskra";
  dog.root.visible=false;
  stage.scene.add(dog.root);
  let time=0,last=0;
  function step(dt) {
    time+=dt;
    guide.update(dt,time);
  }
  function draw(view) {
    const p=guide.p;
    const dt=Math.min(.22,time-last);last=time;
    dog.root.visible=p.show && inCamp(g) && !ops.away();
    if(!dog.root.visible) return;
    dog.update(p,time,dt,kit.quiet.matches,training(g.trailCareer)===3);
    dog.root.position.y=.006+ops.y(p.x,p.z);
    if(guide.carried && g.drops.includes(guide.carried)) {
      dog.jaw.getWorldPosition(at);
      at.y-=.037;
      rot.setFromAxisAngle(kit.up,p.rot+1.571);
      view.items.add(guide.carried.item,at,rot,.68);
    }
  }
  return {step,draw,guide};
}
