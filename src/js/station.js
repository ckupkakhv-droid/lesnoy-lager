// Oriented collision boxes are shared by the physics step and the route planner.
// A player who loads inside a carriage may move out, but never further in.
export function railTravelFraction(o, w, l, x, z, hx2, hz, safe) {
  if (!o?.visible) return safe;
  // A parked mine train has a single long body, ordinary cars a short one.
  const reach=Math.max(4,w+l);
  if(Math.abs(o.position.x-x)>reach && Math.abs(o.position.x-hx2)>reach && (o.position.x-x)*(o.position.x-hx2)>0 ||
     Math.abs(o.position.z-z)>reach && Math.abs(o.position.z-hz)>reach && (o.position.z-z)*(o.position.z-hz)>0) return safe;
  let c = Math.cos(o.rotation.y), s = Math.sin(o.rotation.y), ax2 = x - o.position.x, az = z - o.position.z, bx2 = hx2 - x, bz = hz - z, a02 = ax2 * c - az * s, a12 = ax2 * s + az * c, b02 = bx2 * c - bz * s, b12 = bx2 * s + bz * c;
  if (Math.abs(a02) < w - 1e-5 && Math.abs(a12) < l - 1e-5) {
    let before = Math.min(w - Math.abs(a02), l - Math.abs(a12));
    return Math.min(w - Math.abs(a02 + b02), l - Math.abs(a12 + b12)) > before + 1e-4 ? 0 : safe;
  }
  let lo2 = 0, hi2 = 1;
  if (Math.abs(b02) < 1e-7) {
    if (Math.abs(a02) >= w) return safe;
  } else {
    let m = (-w - a02) / b02, n = (w - a02) / b02;
    lo2 = Math.max(lo2, Math.min(m, n)), hi2 = Math.min(hi2, Math.max(m, n));
  }
  if (Math.abs(b12) < 1e-7) {
    if (Math.abs(a12) >= l) return safe;
  } else {
    let m = (-l - a12) / b12, n = (l - a12) / b12;
    lo2 = Math.max(lo2, Math.min(m, n)), hi2 = Math.min(hi2, Math.max(m, n));
  }
  return hi2 > lo2 && lo2 < safe ? Math.max(0, lo2 - 0.012) : safe;
}

// Reserve the platform while the train is away, too. A return trip can finish
// mid-walk. The original worker grid stays unchanged and keeps its A* buffers.
function platform(base, view, home, stage) {
  const van = Boolean(view.van);
  const cached = view.stationGrid;
  if (cached?.base === base && cached.home === home && cached.stage === stage && cached.van === van) return cached;
  const nav = new base.constructor({
    x0:base.x0, z0:base.z0, x1:base.x0 + base.nx * base.cell, z1:base.z0 + base.nz * base.cell
  });
  nav.blocked.set(base.blocked);
  nav.estateWorld = base.estateWorld;
  nav.estateNetwork = true;
  nav.regions = base.regions;
  const bodies = [[0, 1.11, 1.6], [-3.19, 1, 1.5]];
  if (stage >= 3) bodies.push([-6.04, 1, 1.5]);
  if (van) bodies.push([-8.92, 1, 1.48]);
  let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
  nav.berth = bodies.map(([offset, w, l]) => {
    const pose = {
      visible:true, rotation:{y:0},
      position:{set(x, _y, z) {this.x = x; this.z = z;}}
    };
    view.placeOnTrack(pose, home + offset);
    const {x, z} = pose.position;
    const c = Math.cos(pose.rotation.y), s = Math.sin(pose.rotation.y);
    const clearance = (px, pz) => Math.max(
      Math.abs((px-x)*c - (pz-z)*s) - w, Math.abs((px-x)*s + (pz-z)*c) - l
    );
    const span = Math.hypot(w, l) + 1;
    x0 = Math.min(x0, x-span);
    z0 = Math.min(z0, z-span);
    x1 = Math.max(x1, x+span);
    z1 = Math.max(z1, z+span);
    for (let j = nav.cj(z-span); j <= nav.cj(z+span); j++) {
      for (let i = nav.ci(x-span); i <= nav.ci(x+span); i++) {
        if (clearance(...nav.center(i,j)) <= .29) nav.blocked[j*nav.nx + i] = 1;
      }
    }
    return {pose, w, l, clearance};
  });
  nav.base = base;
  return view.stationGrid = {base, nav, home, stage, van, x0, x1, z0, z1};
}

export function stationNav(base, view, home, stage, hero, x, z) {
  const p = platform(base, view, home, stage);
  return Math.max(hero.x,x) < p.x0 || Math.min(hero.x,x) > p.x1 ||
    Math.max(hero.z,z) < p.z0 || Math.min(hero.z,z) > p.z1 ? base : p.nav;
}

function safeExit(nav, hero, target) {
  const {x,z} = hero;
  let best = Infinity, exit;
  // nearestFree alone can start on the wrong side of a carriage. Check the
  // first movement as well as the entire segment, especially near couplings.
  function candidate(px, pz) {
    const distance = Math.hypot(px-x, pz-z);
    if (distance < .28 || distance > 2.6 || !nav.free(px,pz)) return;
    const score = distance + .1 * Math.hypot(px-target[0],pz-target[1]);
    if (score >= best || !nav.base.sight(x,z,px,pz)) return;
    const hx = x+(px-x)*.05/distance, hz = z+(pz-z)*.05/distance;
    for (const {pose,w,l,clearance} of nav.berth) {
      if (clearance(px,pz) < .52 ||
          railTravelFraction(pose,w,l,x,z,hx,hz,1) < 1 ||
          railTravelFraction(pose,w,l,x,z,px,pz,1) < 1) return;
    }
    exit = [px,pz];
    best = score;
  }
  for (let j = nav.cj(z-2.6); j <= nav.cj(z+2.6); j++) {
    // At a coupling, moving along one axis first can be the only legal exit.
    candidate(x,nav.center(nav.ci(x),j)[1]);
    for (let i = nav.ci(x-2.6); i <= nav.ci(x+2.6); i++) candidate(...nav.center(i,j));
  }
  return exit;
}

export function stationPath(nav, hero, chosen) {
  const near = !nav.free(hero.x,hero.z) && nav.berth.some(b => b.clearance(hero.x,hero.z) <= .65);
  const exit = near && safeExit(nav, hero, chosen);
  if (!exit) return nav.path(hero.x, hero.z, ...chosen);
  const path = nav.path(...exit, ...chosen);
  if (path.length && Math.hypot(path[0][0]-exit[0],path[0][1]-exit[1]) > .12) path.unshift(exit);
  return path;
}
