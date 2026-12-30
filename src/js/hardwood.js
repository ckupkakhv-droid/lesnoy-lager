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
      const normal=arc(j),p=top?b:a;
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
  const at=t=>[.13*t+.068*Math.sin(6*t),height*t,.06*Math.sin(7*t)];
  const radius=oak?.204:.133;
  limb([0,-.079,0],at(.089),radius*1.45,radius,8,0,.234);
  limb(at(.089),at(.49),radius,radius*.79,8);
  limb(at(.49),at(.795),radius*.79,.071,7);
  limb(at(.795),at(1),.071,.02,5);
  for(let i=0;i<5;i++) {
    const a=i*2.4+1.22;
    limb(at(.076),[Math.cos(a)*radius*2.52,-.053,Math.sin(a)*radius*2.52],.085,.024,3);
  }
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
