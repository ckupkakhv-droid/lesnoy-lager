// All distances are in world units. The logs, tufts and their ground shadows
// share one layout. Decorative objects never enter the navigation grid.
export const hearthLogs = [2.4,4].map(yaw => ({
  x: Math.cos(yaw)*1.9, z: Math.sin(yaw)*1.9, yaw, length:1.3, radius:.2
}));

export function gladePlan(layout, floor) {
  let state = 0x7cc059;
  const random = () => ((state = Math.imul(state,1664525) + 1013904223 >>> 0) / 4294967296);
  const stump = {x:layout.warehouse.x+2.75, z:layout.warehouse.z+1.75};
  const shadows = [], shoots = [];
  const shade = (x,z,dx,dz,radius,strength) => shadows.push([x,z,dx,dz,radius,strength]);
  for (const log of hearthLogs) {
    const dx = (log.length-.13)*Math.cos(log.yaw), dz = (log.length-.13)*Math.sin(log.yaw);
    const x = log.x-.5*dx, z = log.z-.5*dz;
    shade(x-.15,z-.06,dx,dz,.49,.59);
    shade(x,z,dx,dz,.34,1);
  }
  shade(stump.x-.12,stump.z-.05,.09,.04,.57,.97);
  shade(stump.x-.56,stump.z-.26,.39,.18,.12,.48);

  // The cut path and construction clearances remain open as the camp grows.
  const beds = [
    [-2.7,1.66], [-2.12,.53], [-2.03,3.54], [-1.4,4.2], [-.42,3.56],
    [1.32,4.44], [1.86,3.63], [2.57,2.52], [3.38,1.65], [1.64,.52],
    [2.46,-.44], [4.57,-1.45], [5.67,-2.14], [6.66,-3.69],
    [-2.59,-1.39], [-4.6,.65], [-5.37,.15], [-6.65,1.82], [2.75,-6.69]
  ];
  for (let i=0; i<beds.length; i++) {
    const [cx,cz] = beds[i];
    for (let j=0; j<8; j++) {
      const t = random()*6.28, r = j ? .25+.78*random() : 0;
      const x = cx+r*Math.cos(t), z = cz+r*Math.sin(t)*.67;
      if (floor.room(x,z) < -.04 || floor.track(x,z) < .8 || Math.hypot(x,z) < 2.26) continue;
      const size = (.62+random()*.54) * (1-r*.38);
      shoots.push({x,z,size,yaw:random()*6.28,kind:j===0 ? i%3+1 : 0});
      shade(x-.105*size,z-.04*size,.11*size,.04*size,.24*size,.49);
    }
  }
  return {stump,shadows,shoots};
}

// Paint into the blue channel already sampled by the terrain shader.
// Projected shadows are softer than the dark seam directly under each log.
export function bakeContacts(plan, fill, bytes) {
  for (const [x0,z0,dx,dz,radius,strength] of plan.shadows) {
    const length2 = dx*dx+dz*dz || 1;
    fill(x0,z0,x0+dx,z0+dz,radius,(offset,u,v) => {
      const t = Math.max(0,Math.min(1,(u*dx+v*dz)/length2));
      const d = Math.hypot(u-dx*t,v-dz*t)/radius;
      if (d>=1) return;
      const a = 1-d*d*(3-2*d);
      bytes[offset+2] = Math.max(bytes[offset+2],Math.round(255*strength*a));
    });
  }
}

export function flowerShoots(batch, floor, shoots) {
  const tau = Math.PI*2;
  const firstLeaf = batch.ps.length/3;
  for (const {x,z,size,yaw,kind} of shoots) {
    const base = floor.offsetAt(x,z);
    const point = (a,r,h) => [x+size*r*Math.cos(a),base+size*h,z+size*r*Math.sin(a)];
    for (let k=0; k<6; k++) {
      const angle = k*2.4+yaw;
      const height = .18+.075*Math.cos(2.4*k-1.6)+.025*Math.sin(yaw);
      const width = .59+k*.034;
      const root = point(angle+width,.071,-.014), edge = point(angle-width,.071,-.014);
      const top = point(angle+.09,.19+.052*Math.sin(k+yaw),height);
      const middle = point(angle,.061,.042);
      batch.face(root,top,middle,k%2 ? '#829b45' : '#9da94b');
      batch.face(middle,top,edge,k%2 ? '#687f3b' : '#748637');
      for (let j=batch.cs.length-18; j<batch.cs.length; j+=9) {
        for (let c=0; c<3; c++) {
          batch.cs[j+c]*=.42;
          batch.cs[j+3+c]*=1.42;
          batch.cs[j+6+c]*=.64;
        }
      }
    }
    if (!kind) continue;
    // Small groups of fireweed, bellflowers and buttercups along the track.
    const color = ['','#f39153','#a79ae3','#ffd06a'][kind];
    for (let s=0; s<3; s++) {
      const a = yaw+s*tau/3, h = .32+.12*Math.sin(a+.3);
      const [u,y,v] = point(a,.12,h);
      batch.face(point(a+.36,.043,-.01),[u,y,v],point(a-.36,.043,-.01),'#688a41');
      const petal = (t,r,dy) => [u+size*r*Math.cos(t),y+size*dy,v+size*r*Math.sin(t)];
      for (let j=0; j<5; j++) {
        const angle = a+j*tau/5;
        batch.face([u,y,v],petal(angle+.54,.062,.032),petal(angle-.54,.062,.039),color,.84+.06*j);
      }
      batch.face(petal(0,.028,.024),petal(-2,.028,.021),petal(2,.028,.02),'#ffe793',1.22);
    }
  }
  const lastLeaf = batch.ps.length/3;
  // Bend foliage normals toward the sky for soft, even backlighting.
  return normal => {
    for (let i=firstLeaf; i<lastLeaf; i++) {
      const x = normal.getX(i)*.27, z = normal.getZ(i)*.27;
      normal.setXYZ(i,x,Math.sqrt(1-x*x-z*z),z);
    }
  };
}

export function paintGlade(batch, floor, plan) {
  const bend = flowerShoots(batch, floor, plan.shoots);
  const {x,z} = plan.stump;
  for (let i=0; i<17; i++) {
    const a = i*2.4, distance = .42+.21*(1+Math.sin(i*17));
    const u = x+Math.cos(a)*distance, v = z+Math.sin(a)*distance;
    const top = floor.offsetAt(u,v)+.022;
    batch.face([u-.042,top,v-.018],[u+.04,top+.018,v+.052*Math.sin(i)],[u+.06,top,v-.024],
      ['#b77845','#efc081','#cb9258'][i%3]);
  }
  // The wedge is sunk into the end grain. Handle and head use the same
  // rotation about the eye, so the two faces stay aligned at all scales.
  const eye = [x-.09,.57,z], roll = -.91;
  const box = (u,v,length,width,depth,tint) => batch.box(
    eye[0]+u*Math.cos(roll)-v*Math.sin(roll),eye[1]+u*Math.sin(roll)+v*Math.cos(roll),z,
    length,width,depth,tint,roll
  );
  box(0,.38,.077,.84,.075,'#9b562f');
  box(.008,.66,.095,.25,.093,'#b64429');
  box(.01,.806,.111,.051,.098,'#6f351f');
  box(-.04,0,.26,.154,.112,'#475052');
  box(.124,-.01,.14,.212,.088,'#859295');
  box(.198,-.01,.043,.245,.054,'#d7e3de');
  box(-.11,0,.073,.173,.127,'#5e6a70');
  return bend;
}

// Short, uneven strips of outer bark on large stationary wood. No decals,
// extra textures or separate draw calls for the grain.
export function barkScars(a,b,c,d,side,tri) {
  const point = (u,v) => a.map((ax,k) => {
    const left = ax+(b[k]-ax)*u;
    const right = c[k]+(d[k]-c[k])*u;
    return (left+(right-left)*v)*(k===1 ? 1 : 1.024);
  });
  const start = .12+.08*Math.sin(4.2*side);
  const end = .79+.14*Math.cos(1.7*side);
  const tone = side%3===0 ? '#5d3c28' : '#c68c56';
  tri(point(.29,start),point(.34,end),point(.49,start+.18),tone,.84);
  tri(point(.69,1-end),point(.58,.8),point(.78,.68),'#5b3928',.8);
}
