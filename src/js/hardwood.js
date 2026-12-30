import {barkUV,needleV,atlasHeight,timberLight} from "./bark.js";

// One cutout atlas, shared by the coppice and the birch wood. Each
// quadrant has a gutter. Only the two lower cells have transparency.
function dice(seed) {
  return () => (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
}

export function coppiceAtlas(Texture) {
  const canvas=document.createElement("canvas");
  canvas.width=canvas.height=512;
  const g=canvas.getContext("2d");
  const random=dice(161);
  function stroke(x,y,u,v,bend,color,w) {
    g.strokeStyle=color;g.lineWidth=w;
    g.beginPath();g.moveTo(x,y);
    g.quadraticCurveTo((x+u)/2+bend,(y+v)/2,u,v);
    g.stroke();
  }
  g.lineCap="round";
  for(const oak of [false,true]) {
    g.save();
    g.translate(oak?256:0,0);
    g.beginPath();g.rect(0,0,256,256);g.clip();
    g.fillStyle=oak?"#805b44":"#e4decc";g.fillRect(0,0,256,256);
    // Fissures run up the oak. Paper bark curls across a silver birch.
    for(let i=0;i<535;i++) {
      const x=random()*284-18,y=random()*295-39;
      const n=random(),v=27+n*64,dx=random()*18-9,bend=6-random()*12;
      if(oak) {
        stroke(x,y,x+dx,y+v,bend,i%2?"#f4bd803f":"#321e1682",2+4*random());
        stroke(x+3,y,x+dx+3,y+v,bend,"#422d2254",1.4);
      } else {
        const w=4+random()*26;
        stroke(x,y,x+w,y+dx*.5,bend,i%4?"#7f72573d":"#fffff9be",1+n*4);
        if(i%7===0) stroke(x,y,x+w*.76,y+1,bend,"#241f20cb",1+n*2);
      }
    }
    for(let i=0;i<20;i++) {
      const x=random()*256,y=random()*256;
      for(let j=0;j<3;j++)
        stroke(x+j-14,y+j*2,x+6+j*6,y+j*3,2,"#2a2421a6",3.4-j);
      stroke(x-11,y-2,x+6,y-2,2,"#ffeec89f",1.4);
    }
    g.restore();
    g.save();g.translate(oak?256:0,256);
    g.beginPath();g.rect(3,3,250,250);g.clip();
    // Branchlets fill the core. The outermost leaves silhouette against
    // clear air and the low alpha threshold keeps the mip levels full.
    const palette=oak?["#749265","#93af71","#bdc883","#c8d19b","#8ba867"]:
      ["#84ad69","#9fc66c","#d0d77c","#c8dd90","#b0c764"];
    stroke(123,240,130,61,-13,"#5d4939",5);
    for(let i=0;i<34;i++) {
      const a=i*2.39996;
      const r=(.47+.51*random())*(i<5?.6:1);
      const x=125+92*Math.cos(a)*r,y=113+88*Math.sin(a)*r;
      stroke(125,149,x,y,8,"#7c693d",2.3);
      for(let j=0;j<11;j++) {
        const phase=a+j*2.39996,t=(j/11)**.6;
        const u=x+t*29*Math.cos(phase),v=y+t*32*Math.sin(phase);
        const size=7+random()*10;
        g.save();g.translate(u,v);g.rotate(phase+1.57);
        g.beginPath();g.moveTo(0,7);
        if(oak) {
          for(let k=1;k<19;k++) {
            const a=k*Math.PI/9,w=k%2?.54:.37;
            g.lineTo(Math.sin(a)*w*size,Math.cos(a)*size*.86-size*.4);
          }
        } else {
          g.quadraticCurveTo(-size*1.34,-size*.5,0,-size);
          g.quadraticCurveTo(size,-size*.6,0,7);
        }
        g.closePath();g.fillStyle=palette[Math.floor(random()*5)];g.fill();
        stroke(0,2,0,-size*.76,0,"#e1eea762",1.2);
        g.restore();
      }
    }
    g.restore();
  }
  const atlas=new Texture(canvas);
  atlas.colorSpace="srgb";
  atlas.name="Saltwind · silver birch and oak";
  return atlas;
}

// A branch grows along an arbitrary axis. Share the same angles at both
// ends, keep joins inside the parent and shape each fan around the tip.
export function hardwoodGeometry(oak,Geometry,Attr) {
  const rand=dice(oak?4773:922);
  const pos=[],uv=[],tint=[],wind=[],normals=[];
  const base=oak?.5:0;
  function point(p,normal,u,v,light,bend) {
    pos.push(...p);normals.push(...normal);
    uv.push(base+.018+.464*u,(bend>0?0:.5)+.018+.464*v);
    tint.push(light,light,light*(bend>0?1.028:1));
    wind.push(bend);
  }
  const unit=([x,y,z])=>{
    const r=Math.hypot(x,y,z);
    return [x/r,y/r,z/r];
  };
  const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
  function limb(a,b,r,t,n,v0=0,v1=1) {
    const axis=unit([b[0]-a[0],b[1]-a[1],b[2]-a[2]]);
    const east=unit(cross(axis,Math.abs(axis[2])>.95?[1,0,0]:[0,0,1]));
    const north=cross(axis,east);
    const arc=j=>{
      const q=j*Math.PI*2/n;
      return east.map((v,k)=>v*Math.cos(q)+north[k]*Math.sin(q));
    };
    const edge=(j,top)=>{
      const baseRing=!top && a[1]===cutHeights[oak?2:1];
      const normal=baseRing?[Math.cos(j*2*Math.PI/n),0,-Math.sin(j*2*Math.PI/n)]:arc(j),p=top?b:a;
      const k=top?t:r;
      const light=p[1]<.03?.51:p[1]<.4?.86:1.14;
      point(p.map((v,i)=>v+k*normal[i]),normal,j/n,top?v1:v0,light,0);
    };
    for(let i=0;i<n;i++) {
      edge(i,0);edge(i+1,0);edge(i,1);
      edge(i,1);edge(i+1,0);edge(i+1,1);
    }
  }
  const height=oak?4.74:5.74;
  const cut=cutHeights[oak?2:1],radius=cutRadii[oak?2:1];
  const at=t=>[.13*t+.068*Math.sin(6*t),height*t,.06*Math.sin(7*t)];
  const hinge=[0,cut,0];
  limb([0,-.079,0],hinge,radius*1.45,radius,8,0,.234);
  for(let i=0;i<5;i++) {
    const a=i*2.4+1.22;
    limb([0,cut*.74,0],[Math.cos(a)*radius*2.38,-.053,Math.sin(a)*radius*2.38],.072,.024,3);
  }
  const above=pos.length/3;
  limb(hinge,at(.49),radius,radius*.79,8);
  limb(at(.49),at(.795),radius*.79,.071,7);
  limb(at(.795),at(1),.071,.02,5);
  const count=oak?14:13;
  for(let i=0;i<count;i++) {
    const phase=i/(count-1),a=i*2.39996+rand()*.642;
    const t=(oak?.29:.433)+(oak?.58:.49)*phase;
    const origin=at(t);
    const length=(oak?1.49:1.001)*(.84+rand()*.29)*(1-.88*phase**2);
    const dx=Math.cos(a),dz=Math.sin(a);
    const bend=rand()*.42-.21;
    const elbow=[origin[0]+dx*length*.53-bend*dz,origin[1]+(oak?.56:.46),origin[2]+dz*length*.53+bend*dx];
    const tip=[origin[0]+dx*length,elbow[1]+(oak?.428:.021)+.32*rand()-.37*phase,origin[2]+dz*length];
    const r=(1-phase*.55)*(oak?.084:.046);
    limb(origin,elbow,r,r*.66,4);
    limb(elbow,tip,r*.7,.012,3);
    // Irregular, overlapping fans form the crown. Use upward-facing
    // canopy normals so the unlit side receives scattered skylight.
    for(let j=0;j<7;j++) {
      const angle=a+j*2.39996+rand()*.29;
      const x=Math.cos(angle),z=Math.sin(angle);
      const lean=j===0?.22:j===1?1.57:rand()*1.8+(oak?.29:1.024);
      const reach=(oak?.995:.844)*(.82+rand()*.48)*(1-.194*phase);
      const width=(oak?.752:.581)*(.86+rand()*.36);
      const ox=j<2?elbow[0]:tip[0],oy=j<2?elbow[1]:tip[1],oz=j<2?elbow[2]:tip[2];
      const light=(oak?.574:.819)+.31*phase+(j<2?-.267:.078)+rand()*.141;
      const n=unit([.29*dx+.56*x,.631+.6*Math.cos(lean),.29*dz+.56*z]);
      const corner=(u,v)=>{
        const run=(v-.163)*reach,side=(u-.5)*2*width;
        const d=run*Math.sin(lean);
        point([ox+x*d-z*side,oy+Math.cos(lean)*run,oz+z*d+x*side],
          n,u,v,light*(v?1.25:.55),.204+.22*phase+v*(oak?.55:.732));
      };
      corner(0,0);corner(1,0);corner(0,1);
      corner(0,1);corner(1,0);corner(1,1);
    }
  }
  const g=new Geometry();
  g.crownStart=above;
  for(const [key,data,size] of [["position",pos,3],["normal",normals,3],
    ["color",tint,3],["uv",uv,2],["aSway",wind,1]])
    g.setAttribute(key,new Attr(data,size));
  g.computeBoundingSphere();
  return g;
}

export function coppiceMaterial(Texture,sway) {
  const mat=sway({map:coppiceAtlas(Texture),vertexColors:true,side:2,alphaTest:.303},.057,"birch-stem");
  const before=mat.onBeforeCompile;
  mat.customProgramCacheKey=()=>"windward-coppice-v1";
  mat.onBeforeCompile=shader=>{
    before(shader);
    shader.fragmentShader=shader.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
      #ifdef DOUBLE_SIDED
        if(vMapUv.y<.5 && !gl_FrontFacing) normal*=-1.;
      #endif
    `);
  };
  return mat;
}

// Keep the chopper on the yard-facing side where possible. Stems
// in the next row still need space for a full backswing. The target in
// the production queue is always the tree, never the worker's boots.
export function stanceAt(sites,idx,yard) {
  const {x,z}=sites[idx];
  const forward=Math.atan2(x-yard[0],z-yard[1]);
  let best=-Infinity,chosen;
  for(let j=0;j<18;j++) {
    const angle=forward+Math.PI/9*Math.ceil(j/2)*(j%2?1:-1);
    const dx=.655*Math.sin(angle),dz=.655*Math.cos(angle);
    let score=1.08;
    for(let i=0;i<sites.length;i++) if(i!==idx) {
      const p=sites[i],vx=x-dx-p.x,vz=z-dz-p.z;
      score=Math.min(score,Math.hypot(vx,vz)-.153*p.size);
    }
    score-=.029*j;
    if(score>best) {
      chosen={dx,dz,angle};
      best=score;
    }
  }
  return chosen;
}

// A small single-channel contact field shared by all four lots. Touch
// the texture only after a tree falls or grows back. No extra geometry.
export function rootShadows() {
  const w=256,h=320,data=new Uint8Array(w*h);
  const paint=(x,z,r,depth)=>{
    const u=x*4-.5,v=(z+40)*4-.5;
    const radius=r*4;
    const x1=Math.min(w-1,u+radius),z1=Math.min(h-1,v+radius);
    const inv=1/(radius*radius);
    for(let j=Math.max(0,Math.ceil(v-radius));j<=z1;j++) {
      const y=(j-v)**2;
      for(let i=Math.max(0,Math.ceil(u-radius));i<=x1;i++) {
        const dot=(y+(i-u)**2)*inv;
        if(dot>1) continue;
        const f=1-dot,k=i+j*w;
        data[k]=Math.max(data[k],Math.round(depth*f*f));
      }
    }
  };
  function mark(x,z,size,r) {
    paint(x,z,.72*size,217);
    paint(x-.14*size,z-.069*size,.94*size,124);
    if(r>0) {
      paint(x-.72*size,z-.32*size,r*size,87);
      paint(x-1.51*size,z-.537*size,r*size,63);
    }
  }
  let native;
  function freeze() {native=data.slice();}
  function reset(groves) {
    data.set(native);
    for(const grove of groves) {
      if(!grove.sites175 || !grove.codes175) continue;
      for(let i=0;i<grove.n;i++) {
        const p=grove.sites175[i];
        mark(p.x,p.z,p.size,grove.codes175[i]===0?(grove.d.kind==="oak"?2.47:1.85):0);
      }
    }
  }
  return {w,h,data,mark,freeze,reset};
}

// The resin lot has high, light crowns. The spruce has shorter drooping
// tiers and a narrow spire. Use the same three atlas regions as the
// timber on the cart. There is no extra texture or shadow pass.
export function evergreenGeometry(pine,Geometry,Attr) {
  const random=dice(pine?85:415);
  const vertices=[],colour=[],wind=[],uv=[],normals=[];
  const bark=pine?[.305,.139,.067]:[.208,.132,.081];
  const dark=pine?[.091,.185,.104]:[.047,.131,.093];
  const light=pine?[.282,.412,.152]:[.183,.351,.216];
  const vertex=(p,n,map,tone,k,bend=0)=>{
    vertices.push(...p);normals.push(...n);uv.push(...map);
    colour.push(tone[0]*k,tone[1]*k,tone[2]*k);
    wind.push(bend);
  };
  const tau=Math.PI*2;
  const unit=(x,y,z)=>{
    const s=1/Math.hypot(x,y,z);
    return [s*x,s*y,s*z];
  };
  const crown=pine?4.39:4.61;
  const axis=y=>y<=.32?[0,y,0]:[.029*y*Math.sin(1.8*y),y,.019*y*Math.sin(3*y)];
  const ring=(y,r,sides)=>{
    const a=axis(y);
    return Array.from({length:sides+1},(_,i)=>{
      const angle=i*tau/sides,dx=Math.cos(angle),dz=Math.sin(angle);
      const size=r*(1+.058*Math.cos(3*angle));
      return {p:[a[0]+dx*size,y,a[2]+dz*size],n:unit(dx,.049,dz)};
    });
  };
  for(let i=0;i<5;i++) {
    const a=tau*i/5,reach=.343+random()*.063;
    limb(axis(.236),[reach*Math.cos(a),-.021,reach*Math.sin(a)],.077,.026,3,true);
  }
  let last=ring(-.077,.22,9),j=0,above=0;
  for(const [y,r] of [[.122,.173],[cutHeights[0],.152],[1.84,.115],[2.48,.089],[3.37,.049],[crown,.011]]) {
    if(j===2) above=vertices.length/3;
    const top=ring(y,r,9);
    for(let i=0;i<9;i++) {
      const v=(x,k)=>{
        const {p,n}=(k?top:last)[x],u=x/9;
        const z=j<3?Math.max(0,p[1]/1.84):(p[1]-1.84)/(crown-1.84);
        const depth=p[1]<.02?.38:p[1]<.2?.64:1;
        vertex(p,n,barkUV(u,z),bark,depth*timberLight*(.96+.077*Math.sin(3*i)),Math.max(0,p[1]-1)*.09);
      };
      v(i,0);v(i,1);v(i+1,0);v(i,1);v(i+1,1);v(i+1,0);
    }
    last=top;j++;
  }
  function limb(base,end,r,s,facets,root=false) {
    const dx=end[0]-base[0],dz=end[2]-base[2],dy=end[1]-base[1];
    const [ex,,ez]=unit(-dz,0,dx);
    const u=unit(dy*ez,dz*ex-dx*ez,-dy*ex);
    const v=(i,t)=>{
      const a=i*tau/facets,co=Math.cos(a),si=Math.sin(a);
      const n=[ex*co+u[0]*si,u[1]*si,ez*co+u[2]*si];
      const k=t?s:r,q=t?end:base;
      const p=[q[0]+k*n[0],q[1]+k*n[1],q[2]+k*n[2]];
      const tint=root?(t?.52:.9):.95;
      vertex(p,n,barkUV(.41*i/facets,t*.56),bark,tint*timberLight,root?0:.18);
    };
    for(let i=0;i<facets;i++) {
      v(i,0);v(i+1,0);v(i,1);v(i,1);v(i+1,0);v(i+1,1);
    }
  }
  function spray(p,a,len,spread,rise,roll,tone) {
    const dx=Math.cos(a),dz=Math.sin(a),c=Math.cos(roll),s=Math.sin(roll);
    const n=unit(-dx*rise+dz*s,.91+c*.21,-dz*rise-dx*s);
    const v=(end,side)=>{
      const u=side*spread*.5;
      const x=p[0]+dx*len*end-dz*c*u,z=p[2]+dz*len*end+dx*c*u;
      const y=p[1]+rise*len*end+s*u;
      const map=[end?.997:.112,needleV(side<0?.003:.997)];
      vertex([x,y,z],n,map,end?light:dark,tone,Math.max(.045,y*.208+.123*end));
    };
    v(0,-1);v(0,1);v(1,-1);
    v(1,-1);v(0,1);v(1,1);
  }
  const tiers=pine?7:8;
  for(let i=0;i<tiers;i++) {
    const u=i/(tiers-1),a0=i*2.4221;
    const y=pine?1.91+u*2.28:1.76+u*2.641;
    const n=i<tiers-2?(pine?5:6):4;
    for(let k=0;k<n;k++) {
      const a=a0+tau*k/n+.32*random();
      const h=y+.115*(random()-.5);
      const span=(pine?.316+.938*Math.sin(.85+u*2.17):1.225-.959*u)*(.78+.226*random());
      const drop=pine?-.093+.23*u:-.182+.143*u;
      const root=axis(h),dx=Math.cos(a),dz=Math.sin(a);
      const point=(t,r=0)=>[root[0]+dx*t*span,h+drop*t*span+r,root[2]+dz*t*span];
      const fork=point(.687,-.019);
      if(i<3) limb(root,fork,.029,.007,3);
      const shade=.89+.35*u+.22*random();
      spray(point(.012),a,span*.891,span*.674,drop,.18,shade);
      spray(point(.337),a,span*.848,span*.589,.033+u*.192,1.23,shade*1.1);
      for(const side of [-1,1]) {
        const roll=side*(.56+.427*random());
        spray(point(.315+random()*.245),a+side*.557,span*.605,span*.478,drop-.118,roll,shade);
      }
      if(i<tiers-2) spray(fork,a,span*.478,span*.42,.082+u*.17,-.111,shade*1.12);
    }
  }
  for(let i=0;i<4;i++) spray(axis(crown-.32),i*1.571,.216,.263,1.99,.016,1.19);
  const g=new Geometry();
  g.crownStart=above;
  for(const [key,data,size] of [["position",vertices,3],["normal",normals,3],["color",colour,3],["uv",uv,2],["aSway",wind,1]])
    g.setAttribute(key,new Attr(data,size));
  g.computeBoundingSphere();
  return g;
}
export function groveNeedles(sway,atlas) {
  const mat=sway({map:atlas,vertexColors:true,side:2,alphaTest:.283},.057,"pine-coast");
  const before=mat.onBeforeCompile;
  mat.customProgramCacheKey=()=>"windward-conifer-v1";
  mat.onBeforeCompile=shader=>{
    before(shader);
    shader.fragmentShader=shader.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
      #ifdef DOUBLE_SIDED
        if(vMapUv.y>.745 && !gl_FrontFacing) normal*=-1.;
      #endif
    `);
  };
  return mat;
}

export const cutHeights=[.311,.354,.369,.311];
export const cutRadii=[.152,.134,.207,.152];

export function stumpArt(b,kind) {
  const edges=10,h=cutHeights[kind],r=cutRadii[kind];
  const bark=["#a56944","#f8eedf","#805437","#82573f"][kind];
  const light=kind===1?1.42:timberLight;
  const uv=[],ring=i=>kind*1.7+i*2*Math.PI/edges;
  const p=(i,y,s)=>{
    const a=ring(i),radius=r*s*(1+.071*Math.cos(a*3));
    return [Math.cos(a)*radius,y+.0121*Math.sin(a),Math.sin(a)*radius];
  };
  const map=i=>[(64+Math.cos(ring(i))*56)/256,(64+Math.sin(ring(i))*56)/atlasHeight];
  for(let i=0;i<edges;i++) {
    const a=p(i,h,1),c=p(i+1,h,1);
    const u=i/edges,v=(i+1)/edges;
    const low=p(i,-.043,1.358),high=p(i+1,-.043,1.358);
    b.quad(low,a,c,high,bark,(i%3?.877:1.07)*light);
    const l=barkUV(u,0),m=barkUV(u,.25),n=barkUV(v,.25),o=barkUV(v,0);
    uv.push(...l,...m,...n,...l,...n,...o);
    b.face(c,a,[.008,h,.007],kind===2?"#ebc797":"#ffe3b7",1.082);
    uv.push(...map(i+1),...map(i),.25,64/atlasHeight);
    if(!(i%2)) continue;
    const tip=p(i,.026,2.15+.351*Math.cos(i*2.3));
    const top=p(i,.205,1.148);
    b.face(top,p(i-.55,-.02,1.26),tip,bark,light*.82);
    b.face(top,tip,p(i+.55,-.021,1.26),bark,light*.71);
    uv.push(...m,...l,...o,...m,...o,...n);
    // A split on a freshly cut edge, and pale curls in the dark duff.
    const n0=p(i,h+.003,.82),n1=p(i+.165,h+.004,.9),n2=p(i+.025,h+.011,.553);
    b.face(n0,n1,n2,"#896042");
    const d=p(i+.33,.037,1.618);
    b.face(d,[d[0]+.061,d[1]+.017,d[2]+.017],[d[0]+.014,d[1]-.002,d[2]-.015],"#d9b681");
    for(let j=0;j<6;j++) uv.push(.042,needleV(.91));
  }
  return uv;
}

// Use a range of the very same attributes. A cut trunk never takes the
// roots with it, and only the short fall requires drawing a separate batch.
export function crownGeometry(geometry,Geometry) {
  const crown=new Geometry();
  for(const [name,attr] of Object.entries(geometry.attributes)) crown.setAttribute(name,attr);
  const start=geometry.crownStart;
  crown.setDrawRange(start,geometry.attributes.position.count-start);
  crown.boundingSphere=geometry.boundingSphere;
  return crown;
}

// Rotate about the far lip of the cut. The hinge must stay at the
// stump in both axes, regardless of species, slope or bark direction.
export function tipTrunk(tree,kind,angle,t) {
  const h=tree.size*cutHeights[kind],r=tree.size*cutRadii[kind];
  const co=Math.cos(angle),si=Math.sin(angle),drift=r*(1-co)-h*si;
  const yaw=tree.step.angle;
  t.rotation.set(0,yaw,0,"YXZ");
  t.rotateX(angle);
  t.rotateY(tree.yaw-yaw);
  t.position.set(tree.x+drift*Math.sin(yaw),tree.y+h*(1-co)+r*si,tree.z+drift*Math.cos(yaw));
}

// Only one stem per concession can be under the axe. Its lower ring
// folds towards the cut after each impact. Keep the upper disk attached
// to the falling trunk so its open underside never shows through.
export function fellingCut(kind,{Batch,Attr,material}) {
  const radius=cutRadii[kind],height=cutHeights[kind];
  const trunk=new Batch(),uv=stumpArt(trunk,kind),disk=new Batch(),map=[];
  const edges=kind===0 || kind===3?9:8;
  for(let i=0;i<edges;i++) {
    const a=i*Math.PI*2/edges,b=(i+1)*Math.PI*2/edges;
    const rim=t=>{
      const r=radius*(edges===9?1+.058*Math.cos(3*t):1);
      return [r*Math.cos(t),height,r*Math.sin(t)];
    };
    const ring=t=>[(192+Math.cos(t)*56)/256,(64+Math.sin(t)*56)/atlasHeight];
    disk.face(rim(a),rim(b),[0,height+.0005,0],"#ffe7b5");
    map.push(...ring(a),...ring(b),.75,64/atlasHeight);
  }
  function solid(batch,coords,name) {
    const mesh=batch.mesh(name);
    mesh.material.dispose();
    mesh.material=material;
    mesh.geometry.setAttribute("uv",new Attr(coords,2));
    mesh.castShadow=false;
    mesh.visible=false;
    return mesh;
  }
  const lower=solid(trunk,uv,"Axe notch · rooted stem"),upper=solid(disk,map,"Axe notch · end grain");
  // Upload an independent working copy. Restoring the untouched vertices
  // before each stroke avoids cumulative damage across successive stems.
  const position=lower.geometry.attributes.position;
  function open(p,depth) {
    const a=p.step.angle-p.yaw,s=Math.sin(a),c=Math.cos(a);
    const reach=radius*(.82-1.31*depth);
    const from=trunk.ps,dst=position.array;
    for(let i=0;i<from.length;i+=3) if(from[i+1]>.231) {
      const side=-from[i]*s-from[i+2]*c;
      const cut=Math.max(0,side-reach);
      dst[i+1]=Math.min(height-.001,from[i+1]-cut*.591);
    }
    position.needsUpdate=true;
    lower.geometry.computeVertexNormals();
    lower.position.set(p.x,p.y,p.z);
    lower.rotation.set(0,p.yaw,0);
    lower.scale.setScalar(p.size);
    lower.visible=true;
  }
  function cap(t) {
    upper.position.copy(t.position);
    upper.quaternion.copy(t.quaternion);
    upper.scale.copy(t.scale);
    upper.visible=true;
  }
  return {lower,upper,open,cap};
}
