// Forest materials use the same timber atlas as the main valley.
// Unpainted faces carry no UV data at authoring time. A single attribute
// is added only to batches with timber, with a zero mask for other faces.
import {barkUV} from "../bark.js";
const tau=Math.PI*2;
const record=(batch,start,paint)=>{
  const faces=batch.timberFaces??=[];
  faces.push({start,paint});
};
const surface=(b,n,from,to)=>{
  const a=b.ps.length/3;
  record(b,a,(attr,index)=>{
    for(let i=0;i<n;i++) {
      const left=barkUV(i/n,from),right=barkUV((i+1)/n,to);
      const x=left[0],y=left[1],z=right[0],u=right[1];
      const shade=.5;
      attr.setXYZ(index++,x,y,shade);
      attr.setXYZ(index++,x,u,shade);
      attr.setXYZ(index++,z,u,shade);
      attr.setXYZ(index++,x,y,shade);
      attr.setXYZ(index++,z,u,shade);
      attr.setXYZ(index++,z,y,shade);
    }
  });
};
export function trunk(b,x,z,r,h,angle,far) {
  const n=far?5:8;
  const ring=(size,y)=>Array.from({length:n},(_,i)=>{
    const theta=angle+i*tau/n;
    const k=Math.max(0,1-y/(h*.18));
    const radius=size*(1+k*(i%2?.27:.05));
    return [x+Math.cos(theta)*radius+.045*y/h,y,z+Math.sin(theta)*radius];
  });
  const base=ring(r,0),mid=ring(r*.754,h*.28),top=ring(r*.402,h);
  const join=(a,c,bottom,upper)=>{
    surface(b,n,bottom,upper);
    for(let i=0;i<n;i++) {
      const j=(i+1)%n;
      b.quad(a[i],c[i],c[j],a[j],i%2?"#80533a":"#89654a",.814+.164*Math.cos(angle+i*.5));
    }
  };
  if(far) join(base,top,0,1);
  else {
    join(base,mid,.03,.36);join(mid,top,.36,1);
    for(let j=0;j<n;j+=2) {
      const a=angle+j*tau/n;
      const v=[x+.51*Math.cos(a),-.023,z+.51*Math.sin(a)];
      const q=[x+Math.cos(a)*r*.61,.297,z+Math.sin(a)*r*.61];
      b.face(base[j],q,v,"#483225");
      b.face(q,base[j+1],v,"#734933");
    }
  }
}

// Bark arcs and the inner wood share an edge at each irregular cut.
// Every end is a disc, rather than three stacked solid cylinders.
export function fallen(b,x,z,len,rad,ang,winter,api) {
  const n=11,c=Math.cos(ang),s=Math.sin(ang);
  const at=(q,y=0,r=0)=>[x+c*q*len-s*r,rad+.08*q+y,z+s*q*len+c*r];
  function ring(k,r,uneven) {
    return Array.from({length:n},(_,i)=>{
      const a=tau*i/n;
      const off=uneven?.012*Math.sin(i*19+k*2):0;
      const size=r*(.98+.044*Math.cos(a*6+k*2));
      return at(k+off,Math.cos(a)*size,Math.sin(a)*size);
    });
  }
  const lo=ring(-.5,rad,true),hi=ring(.5,.85*rad,true);
  // In this frame, increasing angle goes from up towards +Z.
  surface(b,n,0,1);
  for(let i=0;i<n;i++) {
    const j=(i+1)%n;
    b.quad(hi[i],lo[i],lo[j],hi[j],i%3?"#8f5d3e":"#724c39",.92+.17*Math.cos(tau*(i+.5)/n));
  }
  for(const end of [-1,1]) {
    const base=end===1?hi:lo;
    const edge=ring(end*.503,rad*(end===1?.73:.852));
    const heart=at(end*.507,rad*.041,rad*.036);
    const u=end===1?.75:.25;
    const grain=(i)=>[u+Math.cos(tau*i/n)*.22,.125+Math.sin(tau*i/n)*.11];
    for(let i=0;i<n;i++) {
      const j=(i+1)%n;
      b.quad(base[i],base[j],edge[j],edge[i],i%4?"#54301f":"#c78741");
      record(b,b.ps.length/3,(a,k)=>{
        a.setXYZ(k,...grain(i),1);a.setXYZ(k+1,...grain(j),1);a.setXYZ(k+2,u,.125,1);
      });
      b.face(edge[i],edge[j],heart,"#fff1d1",.998+.037*Math.sin(i*1.22));
      if(winter && (i<2 || i>=n-2)) {
        const cap=k=>{
          const a=tau*k/n;
          return at(end*.471,rad*Math.cos(a)*1.034+.039,rad*Math.sin(a)*.96);
        };
        b.quad(cap(i),cap(j),at(0,rad*Math.cos(j*tau/n)+.048,rad*Math.sin(j*tau/n)),at(0,rad*Math.cos(i*tau/n)+.048,rad*Math.sin(i*tau/n)),"#d9e8ee");
      }
    }
  }
  for(const [k,y,r] of [[.215,2.35,.02],[-.197,1.35,.75]]) {
    const tip=at(k+.066,rad*y,rad*r);
    api.rod(b,at(k,0,.12*r),tip,rad*.44,.038,"#54382b",5);
    api.rod(b,tip,at(k+.069,rad*y+.016,rad*r),.034,.028,"#cda56b",5);
  }
}

export function forestMesh(b,name,api,stage) {
  const mesh=b.mesh(name);
  if(!b.timberFaces) return mesh;
  // Normalized bytes. One horizontal texel per step on a 256 px atlas.
  const attr=api.forestUV(mesh.geometry.attributes.position.count);
  for(const spec of b.timberFaces) spec.paint(attr,spec.start);
  mesh.geometry.setAttribute("wildTimber",attr);
  const mat=mesh.material;
  mat.customProgramCacheKey=()=>"wild-timber-2";
  mat.onBeforeCompile=program=>{
    program.uniforms.trailAtlas={value:api.trailAtlas()};
    program.uniforms.forestNoise=stage.campGround238.districts.districtNoise;
    program.vertexShader=program.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 wildTimber;
      varying vec3 pineCoord,mossPos;
    `).replace("#include <begin_vertex>",`#include <begin_vertex>
      pineCoord=wildTimber;
      mossPos=position;`);
    program.fragmentShader=program.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 pineCoord,mossPos;
      uniform sampler2D trailAtlas,forestNoise;
    `).replace("#include <color_fragment>",`#include <color_fragment>
      float grass=smoothstep(.008,.04,diffuseColor.g-diffuseColor.r);
      if(pineCoord.z>.25) {
        vec3 colour=texture2D(trailAtlas,pineCoord.xy).rgb;
        diffuseColor.rgb*=colour*(pineCoord.z>.75?1.18:1.72);
        diffuseColor.rgb*=.71+.29*smoothstep(.012,.39,mossPos.y);
      }else if(mossPos.y<8.){
        vec2 uv=vec2(mossPos.x+mossPos.z*.517,mossPos.y+mossPos.z*.612);
        float field=texture2D(forestNoise,uv*.097).r;
        float detail=texture2D(forestNoise,uv*.589).r;
        float blade=.51+.49*smoothstep(-.04,.375,mossPos.y);
        float fine=1.+.236*(detail-.5)+.18*(field-.5);
        diffuseColor.rgb*=fine*mix(.76+.24*blade,blade,grass);
      }
    `);
  };
  return mesh;
}
