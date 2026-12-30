// Forest materials use the same timber atlas as the main valley.
// Unpainted faces carry no UV data at authoring time. A single attribute
// is added only to batches with timber, with a zero mask for other faces.
import {barkUV,needleV} from "../bark.js";
const tau=Math.PI*2;
const record=(batch,start,paint)=>{
  const faces=batch.timberFaces??=[];
  faces.push({start,paint});
};
// Only the frond silhouettes sample the transparent strip of the atlas.
// Store one run per card, with no individual per-leaf closures or meshes.
const sprayBase=needleV(.015),sprayTip=needleV(.989);
export function spray(b,a,c,d,e,col,light,snow=false) {
  const cards=b.fronds??=[];
  cards.push(b.ps.length/3,snow?.81:.705);
  b.quad(a,c,d,e,col,light);
}
function paintSprays(attr,cards) {
  for(let i=0;i<cards.length;i+=2) {
    let k=cards[i];
    const m=cards[i+1];
    attr.setXYZ(k++,.115,sprayBase,m);
    attr.setXYZ(k++,.947,sprayBase,m);
    attr.setXYZ(k++,.947,sprayTip,m);
    attr.setXYZ(k++,.115,sprayBase,m);
    attr.setXYZ(k++,.947,sprayTip,m);
    attr.setXYZ(k,.115,sprayTip,m);
  }
}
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
  b.shade.mark(x-.14,z-.1,len*.86,rad*2.33,.84,ang);
  b.shade.mark(x,z,len*.72,rad*1.06,.93,ang);
  const at=(q,y=0,r=0)=>[x+c*q*len-s*r,rad*(.872-.144*q)+y,z+s*q*len+c*r];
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
    }
    // A short split follows the rings across the pale cut.
    const cut=(y,r)=>at(end*.512,rad*y,rad*r);
    b.face(cut(.07,.16),cut(-.18,.56),cut(-.14,.57),"#874b31");
    b.face(cut(.07,.16),cut(.19,-.72),cut(.22,-.69),"#724124");
  }
  if(winter) {
    let prev=null;
    for(let i=0;i<10;i++) {
      const k=i/9-.5,edge=i===0 || i===9;
      const row=[];
      for(let j=-3;j<=3;j++) {
        const lump=Math.sin(4.7*i+j*11.8+len*18);
        const a=j*.321+.064*lump;
        const lip=Math.abs(j)===3 || edge;
        const size=rad*(.935-.14*k)*(lip?.923:1.16+.084*lump);
        row.push(at(k*(.966+.028*lump),size*Math.cos(a)+(lip?0:.021),size*Math.sin(a)));
      }
      if(prev) for(let j=0;j<6;j++) {
        const rim=j===0 || j===5;
        b.quad(prev[j],row[j],row[j+1],prev[j+1],rim?"#caddec":"#e3f1fa",.926+.054*Math.cos(j+i));
      }
      prev=row;
    }
  } else {
    // Bracket fungi grow out of one damp side of the log.
    for(const [k,dy,w] of [[-.28,.49,.111],[-.22,.12,.093],[-.33,-.036,.074]]) {
      const shelf=(a,f)=>at(k+w*Math.cos(a)*f/len,rad*dy+w*(.16-.42*f),rad*(.84-.32*dy)+w*f*Math.sin(a));
      for(let j=0;j<5;j++) {
        const a=j*tau/10,t=(j+1)*tau/10;
        b.face(shelf(0,0),shelf(a,.76),shelf(t,.76),"#a55c2d");
        b.quad(shelf(a,.76),shelf(a,1),shelf(t,1),shelf(t,.76),"#e9bf85");
      }
    }
  }
  // Ragged stubs and the bleached heart of the last broken twig.
  for(const [k,y,r] of [[.215,2.28,.12],[-.168,1.48,.89],[-.4,1.21,-.86]]) {
    const tip=at(k+.066,rad*y,rad*r);
    api.rod(b,at(k,rad*.47,.12*r),tip,rad*.354,.04,"#65422e",5);
    for(let j=0;j<5;j++) {
      const tooth=(a,v)=>at(k+.066+.041*Math.cos(a)/len,rad*y+v,rad*r+.038*Math.sin(a));
      const a=tau*j/5;
      b.face(tooth(a,-.036),tooth(a+tau/5,-.036),tooth(a+.51,.031+.033*Math.sin(7*j)),"#d8b080");
    }
    if(y>2) {
      api.rod(b,at(k+.04,rad*1.63,.021),at(k-.041,rad*1.97,-.07),.045,.024,"#724b37",4);
      if(winter) api.rod(b,tip,at(k+.066,rad*y+.046,rad*r),.045,.025,"#e6edee",4);
    }
  }
}

// Tag contiguous parts of a batch without a second material. A tag of
// .1 is hewn wood, .16 lamplight, .21 stone. It never crosses a triangle.
export function finish(b,start,kind) {
  const end=b.ps.length/3;
  record(b,start,(attr,i)=>{
    for(;i<end;i++) attr.setZ(i,kind);
  });
}
export function cabinWall(b,x,z) {
  // Horizontal courses bulge out between the two dark caulking seams.
  // The back of the wall faces the mountain. Only the end returns and
  // front surface can be seen from this bank.
  const beam=(x0,z0,x1,z1,y,index,colour)=>{
    const joint=(r,h,d)=>[x0+(x1-x0)*r+(z1-z0)*d,y+h,z0+(z1-z0)*r-(x1-x0)*d];
    const levels=[[-.15,0,.49],[-.084,.014,.81],[.05,.018,1],[.126,.01,1.16],[.14,0,.73]];
    for(let i=0;i<levels.length-1;i++) {
      const [low,d,shade]=levels[i],[high,e]=levels[i+1];
      // Adjacent courses deliberately use different slices of the bark.
      const v=(24-(i+index*5)%24)/24;
      const u=.04+index*.048;
      record(b,b.ps.length/3,(attr,k)=>{
        const mark=(a,h)=>attr.setXYZ(k++,a,h,.55);
        mark(v,u);mark(v-1/24,u);mark(v-1/24,u+.5);
        mark(v,u);mark(v-1/24,u+.5);mark(v,u+.5);
      });
      b.quad(joint(0,low,d),joint(0,high,e),joint(1,high,e),joint(1,low,d),colour,shade);
    }
  };
  for(let j=0;j<10;j++){
    const y=.151+j*.286;
    const wood=["#975532","#b16c3d","#895134","#9b603b"][j%4];
    beam(x+2.12,z+1.751,x-2.12,z+1.751,y,j,wood);
    for(const s of [-1,1]) {
      beam(x+s*2.19,z+s*1.83,x+s*2.19,z-s*1.83,y,j,wood);
      const base=b.ps.length/3;
      const px=x+s*2.084,end=z+1.96+.03*Math.cos(s+j);
      const at=(a,r,h=end)=>[px+Math.cos(a)*r,y+Math.sin(a)*r,h];
      const centre=[px,y,end];
      for(let i=0;i<8;i++) {
        const a=tau*i/8,t=tau*(i+1)/8;
        b.face(at(a,.137),at(t,.137),centre,"#ffe6b8",1.08);
      }
      record(b,base,(attr,k)=>{
        const u=.25+.5*(j%2);
        for(let i=0;i<8;i++) {
          for(const a of [tau*i/8,tau*(i+1)/8]) attr.setXYZ(k++,u+.211*Math.cos(a),.125+.105*Math.sin(a),1);
          attr.setXYZ(k++,u,.125,1);
        }
      });
      const rim=b.ps.length/3;
      for(let i=0;i<8;i++) {
        const a=tau*i/8,t=tau*(i+1)/8;
        b.quad(at(a,.137),at(a,.162,z+1.67),at(t,.162,z+1.67),at(t,.137),wood,.88+.11*Math.sin(a));
      }
      finish(b,rim,.1);
    }
  }
}

export function forestMesh(b,name,api,stage) {
  const mesh=b.mesh(name);
  if(!b.timberFaces && !b.fronds) return mesh;
  // Normalized bytes. One horizontal texel per step on a 256 px atlas.
  const attr=api.forestUV(mesh.geometry.attributes.position.count);
  if(b.timberFaces) for(const spec of b.timberFaces) spec.paint(attr,spec.start);
  if(b.fronds) paintSprays(attr,b.fronds);
  mesh.geometry.setAttribute("wildTimber",attr);
  const mat=mesh.material;
  mat.customProgramCacheKey=()=>"wild-timber-3";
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
        vec2 sampleUV=pineCoord.xy;
        if(pineCoord.z>.523 && pineCoord.z<.6) {
          sampleUV=vec2(.0625,.2734375)+vec2(.875,.4375)*sampleUV;
        }
        vec4 tree=texture2D(trailAtlas,sampleUV);
        if(pineCoord.z>.62 && pineCoord.z<.9) {
          if(tree.a<.286) discard;
          // Pine needles transmit some light on their shadow side. Only
          // the upper sprays catch snow, leaving the tips green.
          diffuseColor.rgb*=tree.rgb*1.49;
          if(pineCoord.z>.75) {
            vec2 drift=mossPos.xz*.027+mossPos.y*.005;
            float powder=texture2D(forestNoise,drift).r+.11*tree.g;
            float ridge=abs(pineCoord.y-.88)*4.26;
            float snow=smoothstep(.18,.39,powder+.21-ridge-.23*pineCoord.x);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.765,.89)*(.86+.24*tree.g),snow);
          }
        } else {
          vec3 colour=tree.rgb*(pineCoord.z>.9?1.18:1.94);
          if(pineCoord.z>.523 && pineCoord.z<.6) {
            colour=mix(colour,vec3(1.),.38);
            colour*=1.-.45*smoothstep(2.19,2.91,mossPos.y);
          }
          diffuseColor.rgb*=colour*(.71+.29*smoothstep(.012,.39,mossPos.y));
        }
      }else if(pineCoord.z>.185) {
        // Veins follow tilted sediment beds in the pass.
        vec2 plane=vec2(mossPos.x+.53*mossPos.z,mossPos.y+.031*mossPos.z);
        float chip=texture2D(forestNoise,plane*.086).r;
        float crust=texture2D(forestNoise,plane*.016).r;
        float layer=plane.y*.96+plane.x*.157+.23*crust+.054*chip;
        float fault=abs(fract(layer)-.5);
        float flake=smoothstep(.15,.42,chip*crust);
        float stratum=.67+.42*crust+.179*chip;
        stratum-=.25*(1.-smoothstep(.002,.044,fault));
        stratum+=.18*(1.-smoothstep(.003,.021,abs(fault-.08)))*flake;
        diffuseColor.rgb*=stratum;
        float lichen=smoothstep(.55,.77,crust+.12*chip)*(1.-smoothstep(.18,3.,mossPos.y));
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.063,1.215,.642),lichen*.52);
      }else if(pineCoord.z>.13) {
        vec2 light=mossPos.xy*vec2(1.2,1.7)+mossPos.z*.27;
        float flicker=texture2D(forestNoise,light*.023).r;
        diffuseColor.rgb*=vec3(1.92,.98,.73)*(.87+.33*flicker);
      }else if(pineCoord.z>.08) {
        vec2 plane=vec2(mossPos.x+mossPos.z*.65,mossPos.y);
        float grain=texture2D(forestNoise,plane*vec2(.037,.287)).r;
        diffuseColor.rgb*=.74+.48*grain;
      }else if(mossPos.y<8.){
        vec2 uv=vec2(mossPos.x+mossPos.z*.517,mossPos.y+mossPos.z*.612);
        float field=texture2D(forestNoise,uv*.097).r;
        float detail=texture2D(forestNoise,uv*.589).r;
        float blade=.51+.49*smoothstep(-.04,.375,mossPos.y);
        float fine=1.+.236*(detail-.5)+.18*(field-.5);
        diffuseColor.rgb*=fine*mix(.76+.24*blade,blade,grass);
      }
    `).replace("#include <opaque_fragment>",`
      if(pineCoord.z>.13 && pineCoord.z<.185) {
        float lamp=1.-smoothstep(.045,.52,abs(mossPos.y-1.52));
        outgoingLight+=vec3(.88,.52,.116)*(.29+.71*lamp);
      }
      #include <opaque_fragment>
    `);
  };
  return mesh;
}
