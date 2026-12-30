// All forest timber shares the needle atlas. The opaque parts never
// sample the transparent fronds, even with bilinear filtering at a seam.
export const atlasHeight = 512;
export const needleV = v => 1 - (1 - v) * 128 / atlasHeight;
export const timberLight = 1.71; // compensate the midtone of the baked sRGB tile
const tile = 224, top = 148;
export function barkUV(x,y) {
  return [(16 + tile*x)/256, 1-(top+tile*(1-y))/atlasHeight];
}
export function barkStrip(uv, side, sides, lower, upper) {
  const l = (16 + tile * side / sides) / 256;
  const r = (16 + tile * (side + 1) / sides) / 256;
  const v0 = 1 - (top + tile * (1 - lower)) / atlasHeight;
  const v1 = 1 - (top + tile * (1 - upper)) / atlasHeight;
  uv.splice(uv.length - 12, 12, l,v0, l,v1, r,v0, l,v1, r,v1, r,v0);
}

export function endGrain(uv, side, sides, reverse = false) {
  const a = 2 * Math.PI * side / sides, b = 2 * Math.PI * (side + 1) / sides;
  const x = reverse ? 192 : 64;
  const u = angle => (x + 56 * Math.cos(angle)) / 256;
  const v = angle => (64 + 56 * Math.sin(angle)) / atlasHeight;
  if (reverse) uv.splice(uv.length-6,6, u(a),v(a), u(b),v(b), x/256,64/atlasHeight);
  else uv.splice(uv.length-6,6, u(a),v(a), x/256,64/atlasHeight, u(b),v(b));
}

function cut(ctx, offset, seed) {
  ctx.save();
  ctx.translate(64 + offset, 448);
  ctx.fillStyle="#8a634b";
  ctx.fillRect(-64,-64,128,128);
  const circle = Math.PI*2;
  const disk = (r, colour) => {
    ctx.beginPath();
    for (let i=0; i<=68; i++) {
      const a=i*circle/68, t=1-r/48;
      const radius=r+.58*Math.cos(5*a+seed)+.48*Math.sin(3*a+r*.04)+.43*Math.cos(9*a+seed+r*.1);
      ctx.lineTo(4.2*t*Math.sin(seed)+Math.cos(a)*radius,5*t+Math.sin(a)*radius);
    }
    ctx.closePath();
    ctx.fillStyle=colour;
    ctx.fill();
  };
  disk(50,"#a97a55");
  disk(48.5,"#fffbea");
  for (let r=45; r>3; r-=3.1+1.7*(1+Math.sin(.73*r+seed))) {
    disk(r,"#c19367");
    disk(r-.9,r>35 ? "#fff4d8" : r>20 ? "#f6dbb5" : "#e6b587");
  }
  disk(3,"#b78359");
  for (let i=0;i<5;i++) {
    ctx.rotate(1.29+.25*Math.sin(i+seed));
    const reach = i===1 ? 13 : 34+8*Math.cos(i+seed);
    ctx.beginPath();
    ctx.moveTo(55,-1.4);
    ctx.lineTo(41,.4);
    ctx.lineTo(40,-1.7);
    ctx.lineTo(reach,1.1);
    ctx.lineTo(39,-.52);
    ctx.lineTo(40,1.4);
    ctx.lineTo(55,.74);
    ctx.fillStyle="#60391ecc";
    ctx.fill();
  }
  ctx.restore();
}

// A complete, deterministic first frame also works when texture loading is
// disabled. Upgrading the same atlas does not create another draw call.
export async function finishTimber(texture) {
  const ctx=texture.image.getContext("2d");
  cut(ctx,0,2.6);
  cut(ctx,128,5.13);
  ctx.fillStyle="#c3c1be";
  ctx.fillRect(0,138,256,246);
  for (let i=0; i<144; i++) {
    const x=(i*131.1)%256, y=138+(i*67.45)%199;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo(x+4*Math.cos(i),y+17,x+2*Math.cos(i*5),y+38);
    ctx.strokeStyle=i%2 ? "#41312752" : "#fff5d979";
    ctx.lineWidth=1+i%3;
    ctx.stroke();
  }
  try {
    const img = new Image();
    img.decoding="async";
    img.fetchPriority="low";
    img.src="assets/world/pine-bark-v1.webp";
    await img.decode();
    ctx.save();
    ctx.beginPath();
    ctx.rect(0,138,256,246);
    ctx.clip();
    for (let i=-1;i<=1;i++) for (let j=-1;j<=1;j++)
      ctx.drawImage(img,16+tile*i,top+tile*j,tile,tile);
    ctx.restore();
    texture.needsUpdate=true;
    return true;
  } catch {
    return false;
  }
}
