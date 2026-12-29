// The play inventory can grow much larger than the hero. Carry two pieces
// per layer on a wooden frame. Limit only the visual stack, never the bag.
export const packScale = .79;
export const deck = -.186;
const limit = 16;
const maximum = .96;
const wood = '#97552d', end = '#c7874a', leather = '#623627';
const brass = '#efb64e', rope = '#d2a970';

export class PackLayout {
  constructor() {
    this.height = 0;
    this.count = 0;
    this.rows = Array.from({length:limit},()=>({y:deck,z:-.24,scale:packScale}));
    this.dimensions = new Map();
    this.cache = [];
  }
  measure(mesh) {
    // Use real model bounds. Berries and antlers are not centred at y=0.
    let d=this.dimensions.get(mesh);
    if (!d) {
      const geo=mesh.geometry;
      if (!geo.boundingBox) geo.computeBoundingBox();
      const {min,max}=geo.boundingBox;
      const h=max.y-min.y, depth=max.z-min.z;
      const scale=Math.min(packScale,.191/depth);
      d={h:h*scale, foot:-min.y*scale, z:-(max.z+min.z)*.5*scale, scale};
      this.dimensions.set(mesh,d);
    }
    return d;
  }
  place(bag, visible, models) {
    const n=Math.max(0,Math.min(visible,bag.length,limit));
    let change=this.count!==n;
    for(let i=0;i<n;i++) {
      if (this.cache[i]!==bag[i]) change=true;
      this.cache[i]=bag[i];
    }
    if (!change) return this;
    this.count=n;
    let rise=0;
    for(let i=0;i<n;i+=2) {
      const a=this.measure(models[bag[i]]);
      const b=i+1<n ? this.measure(models[bag[i+1]]) : null;
      const near=this.rows[i];
      near.y=rise+a.foot;
      near.z=(b ? -.227 : -.295)+a.z;
      near.scale=a.scale;
      if (b) {
        const far=this.rows[i+1];
        far.y=rise+b.foot;
        far.z=-.42+b.z;
        far.scale=b.scale;
      }
      rise+=Math.max(a.h,b ? b.h : 0);
    }
    this.squash=rise>maximum ? maximum/rise : 1;
    this.height=Math.min(maximum,rise);
    for(let i=0;i<n;i++) this.rows[i].y=deck+this.rows[i].y*this.squash;
    return this;
  }
}

export function portageFrame(b) {
  // The origin follows the torso, with +z toward the chest.
  for(const s of [-1,1]) {
    const x=.146*s, u=.105*s;
    b.box(x,-.027,-.11,.041,.454,.047,wood,s*.06);
    b.box(x,-.213,-.306,.051,.05,.485,end);
    b.box(x,-.158,-.519,.048,.155,.037,wood);
    b.box(x,-.096,-.519,.052,.04,.043,brass);
    b.box(x,-.135,-.105,.056,.055,.064,leather);
    b.box(x,.13,-.11,.057,.063,.057,'#88472b');
    b.box(x,.15,-.11,.061,.021,.063,brass);
    // Rolled leather shoulder straps. Flats turn over the shoulders.
    const corners=[[-.11,.094],[-.068,.14],[.04,.148],[.136,.102],[.151,-.012],[.129,-.129]];
    for(let i=0;i<corners.length-1;i++) {
      const [z0,y0]=corners[i],[z1,y1]=corners[i+1];
      b.quad([u-.024,y0,z0],[u-.024,y1,z1],[u+.024,y1,z1],[u+.024,y0,z0],leather,i===1 ? 1.32 : 1);
    }
    b.box(u,.031,.145,.055,.048,.022,brass);
    b.box(u,.032,.158,.033,.019,.012,'#8a4c26');
  }
  b.box(0,-.055,-.09,.315,.174,.046,'#845139');
  b.box(0,-.138,-.074,.34,.053,.08,leather);
  b.box(0,.1,-.114,.346,.043,.045,end);
  b.box(0,deck-.019,-.318,.383,.038,.421,'#a96535');
  b.box(0,-.169,-.531,.375,.069,.043,'#774329');
  b.box(0,-.17,-.555,.102,.069,.016,brass);
  b.box(0,-.17,-.568,.037,.036,.012,'#784931',.785);
  // One strip of twine on either side of the centre. Stretch the tops
  // only when the contents change. No second material, texture or mesh.
  const ends = [];
  for(const x of [-.118,.118]) {
    for(const z of [-.513,-.129]) {
      const start=b.ps.length/3;
      b.quad([x-.013,deck,z],[x+.013,deck,z],[x+.013,0,z],[x-.013,0,z],rope);
      ends.push(start+2,start+4,start+5);
    }
    const start=b.ps.length/3;
    b.quad([x-.013,0,-.513],[x+.013,0,-.513],[x+.013,0,-.129],[x-.013,0,-.129],'#e7c68a');
    for(let k=0;k<6;k++) ends.push(start+k);
  }
  const mesh=b.mesh('ranger-portage');
  const geo=mesh.geometry, pos=geo.attributes.position;
  // Include twine at full extension in the immutable culling bound.
  geo.boundingSphere.radius+=maximum;
  let previous=-1;
  return {mesh,fasten(height) {
    if (previous===height) return;
    previous=height;
    const top=deck+height+.008;
    for(let i=0;i<ends.length;i++) pos.setY(ends[i],top);
    pos.needsUpdate=true;
  }};
}
