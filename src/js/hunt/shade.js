// Paint the footprints of fixed objects once per clearing. A single byte
// for each 12.5 cm of ground keeps the cost independent of the plant count.
const width=192,depth=448,scale=8;
export function makeShade(api) {
  const data=new Uint8Array(width*depth);
  const map=api.shadeMap(data,width,depth);
  function mark(x,z,rx,rz,amount,angle=0) {
    const cos=Math.cos(angle),sin=Math.sin(angle);
    const a=rx*scale,b=rz*scale;
    const cx=x*scale+96-.5,cy=z*scale+160-.5;
    const w=Math.abs(cos)*a+Math.abs(sin)*b,h=Math.abs(cos)*b+Math.abs(sin)*a;
    const left=Math.max(1,Math.ceil(cx-w)),right=Math.min(width-2,Math.floor(cx+w));
    const start=Math.max(1,Math.ceil(cy-h)),end=Math.min(depth-2,Math.floor(cy+h));
    for(let i=start;i<=end;i++) for(let j=left;j<=right;j++) {
      const dx=j-cx,dz=i-cy;
      const u=(dx*cos+dz*sin)/a,v=(dz*cos-dx*sin)/b;
      const fall=1-u*u-v*v;
      if(fall<=0) continue;
      const k=i*width+j;
      const stamp=amount*fall*fall;
      data[k]=Math.round(data[k]+(255-data[k])*stamp);
    }
  }
  function tree(x,z,s) {
    mark(x,z,.81*s,.84*s,.68);
    mark(x-.92*s,z-.74*s,2.22*s,.27*s,.54,.665);
    mark(x-2.34*s,z-1.88*s,2.91*s,1.76*s,.51,.665);
  }
  return {
    map,mark,tree,
    dispose(){map.dispose();}
  };
}
export const shadeCode=`
  uniform sampler2D undergrowth;
  float rootShade(vec2 p) {
    return texture2D(undergrowth,(p+vec2(12.,20.))/vec2(24.,56.)).r;
  }`;
