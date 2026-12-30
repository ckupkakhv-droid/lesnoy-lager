// Pigment and direction are painted in the animal's rest pose. The fur
// follows the skin through every gait. A mipmapped 16 KiB red channel is
// shared by the entire herd, so the guard hairs fade cleanly at a distance.
const furs=new WeakMap(),nursery=new WeakMap();
let swatch=null;
const clamp=x=>Math.max(0,Math.min(x,1));
const smooth=x=>(x=clamp(x),x*x*(3-2*x));
export function coatTile() {
  let bits=4581;
  const rand=()=>((bits=Math.imul(bits,1664525)+1013904223>>>0)>>>8)/16777216;
  const noise=Float32Array.from({length:128*128},()=>rand()-.5);
  const at=(x,y)=>noise[(x&127)+(y&127)*128];
  const bytes=new Uint8Array(128*128);
  for(let y=0;y<128;y++) for(let x=0;x<128;x++) {
    // Layer short, slightly curved strokes and soft underfur. The patch
    // wraps at every edge even where the roots cross the seam.
    let grain=0,soft=0;
    for(let i=0;i<8;i++) {
      grain+=at(x+(i>4?1:0),y-i)*(.35-.038*i);
      soft+=at(x+(i&3),y+(i>>2))*.075;
    }
    const value=grain*.78+soft+at(x-36,y+3)*.17;
    bytes[x+y*128]=Math.round(255*clamp(.5+value));
  }
  return bytes;
}
export function coatMaterial(api,twoSided=false) {
  if(!swatch) {
    swatch=new api.Texture(coatTile(),128,128,api.red,api.byte);
    swatch.magFilter=api.linear;swatch.minFilter=api.mip;
    swatch.generateMipmaps=true;
    swatch.wrapS=swatch.wrapT=api.repeat;
    swatch.needsUpdate=true;
    swatch.name="guard hair";
  }
  const m=new api.Diffuse({vertexColors:true,side:twoSided?api.double:0});
  const variation=m.userData.coat={value:new api.Vec(1,1,1)};
  const tint=m.userData.tint={value:0};
  m.name="winter-coat";
  m.onBeforeCompile=shader=>{
    shader.uniforms.guardHair={value:swatch};
    shader.uniforms.wildColour=variation;
    shader.uniforms.pigment=tint;
    shader.vertexShader=shader.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 hair;
      varying vec3 vCoat;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vCoat=hair;`);
    shader.fragmentShader=shader.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D guardHair;
      uniform vec3 wildColour;
      uniform float pigment;
      varying vec3 vCoat;`).replace("#include <color_fragment>",`#include <color_fragment>
      float hairMask=vCoat.z;
      float tuft=texture2D(guardHair,vCoat.xy).r-.5;
      vec3 fur=diffuseColor.rgb;
      float tone=dot(fur,vec3(.29,.64,.07));
      vec3 stripe=wildColour*(.44+tone*1.72);
      fur=mix(fur,min(stripe,vec3(.97)),pigment*hairMask);
      diffuseColor.rgb=fur*(1.+tuft*.74*hairMask);`).replace("#include <opaque_fragment>",`
      float fuzz=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      outgoingLight+=hairMask*fuzz*fuzz*(diffuseColor.rgb*.24+vec3(.032,.025,.016));
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey=()=>"camp-fur-1";
  return m;
}
export function peltColour(animal,variant) {
  const mat=animal.coat;
  if(!mat?.userData.coat) return false;
  const {coat,tint}=mat.userData;
  if(variant===1) coat.value.set(.65,.72,.74);
  if(variant===2) coat.value.set(.61,.238,.043);
  if(variant===3) coat.value.set(.065,.064,.091);
  tint.value=variant>0?.89:0;
  return true;
}

const dyed={
  fox:{Main:"#c85f23",Main_Light:"#eee0c7",Grey:"#492f26",Black:"#1a1517",Eyes:"#1b1416"},
  bull:{Main:"#6f4731",Main_Light:"#936544",Hooves:"#302924",Horns:"#e1bf85",Eye_Black:"#211416"},
  boar:{"Material.003":"#9d7958",Material:"#423530"},
  deer:{Material:"#a56432","Material.003":"#ddbd94","Material.001":"#53361e"},
  wolf:{Main:"#928b80",Main_Light:"#e7d9be"}
};
function markings(kind,name,base,x,y,z,height) {
  const h=y/height,side=Math.abs(x)/height;
  const strokes=Math.sin(23*h+5.9*z+2.7*x)*.024+Math.sin(53*z-43*h+side*7.4)*.021;
  const shade=.69+.45*smooth(h*1.53)+strokes;
  if(name==="FaunaDetails" || /eye|muzzle|nose|horn|tusk|black|hooves|material\.01/i.test(name)) return 0;
  base.multiplyScalar(shade);
  if(kind==="boar" && name==="Material" || kind==="deer" && name==="Material.001") return 0;
  const pale=name==="Main_Light" || (kind==="deer" && name==="Material.003");
  if(kind==="boar") {
    const mane=smooth((h-.66)*3.1+strokes)*(.96-.32*smooth(-z*3));
    const snout=smooth((z-.81)*4);
    base.multiplyScalar((1-.67*mane)*(1-.48*snout));
    base.r+=snout*.032;
  } else if(kind==="bull") {
    base.multiplyScalar(1-.39*smooth(z-.09)+.26*smooth(-.32-z));
  } else if(kind==="wolf") {
    if(!pale) base.multiplyScalar(1-.71*smooth((h-.42)*2.5+strokes));
  } else if(kind==="fox") {
    if(name==="Grey") base.multiplyScalar(.47+.66*smooth(h*3));
    else if(!pale) base.multiplyScalar(1-.39*smooth((h-.54)*2.5));
  } else if(kind==="deer" && !pale) {
    base.multiplyScalar(.76+.18*smooth(z+.18)+.21*Math.sin((h-.39)*7));
  }
  return pale?.34:1;
}

// The pale side stripes of young boar and the staggered rows of spots
// on fawns belong to the rest pose. Only young bodies require a second
// set of coordinates, and both siblings share the same geometry.
function youngCoat(material,boar) {
  const paint=material.onBeforeCompile;
  material.onBeforeCompile=shader=>{
    paint(shader);
    shader.vertexShader=shader.vertexShader
      .replace("#include <common>","#include <common>\nattribute vec3 flank; varying vec3 vFlank;")
      .replace("#include <begin_vertex>","#include <begin_vertex>\nvFlank=flank;");
    shader.fragmentShader=shader.fragmentShader
      .replace("#include <common>","#include <common>\nvarying vec3 vFlank;")
      .replace("vec3 fur=diffuseColor.rgb;",`vec3 fur=diffuseColor.rgb;
        vec3 p=vFlank;
        float flank=smoothstep(.34,.8,hairMask)*smoothstep(.036,.12,abs(p.x))*
          smoothstep(.3,.45,p.y)*(1.-smoothstep(.79,.9,p.y))*(1.-smoothstep(.145,.32,p.z));
        float cream;
        ${boar?`
          float band=.5+.5*sin(69.*p.y+3.6*p.z+.63*sin(p.z*17.)+tuft*1.51+7.*p.x);
          cream=smoothstep(.51,.94,band);
          fur=mix(fur,vec3(.193,.072,.023),flank*.57);`:`
          vec2 row=p.zy*vec2(9.3,12.6);
          row.y+=.37*sin(9.25*p.z)+p.x*.45;
          row.x+=.5*floor(row.y)+p.x*2.37;
          vec2 dotCentre=fract(row)-.5;
          float filterSize=min(.19,max(.063,fwidth(row.x)*.47));
          cream=1.-smoothstep(.191-filterSize,.191+filterSize,length(dotCentre)+.071*tuft);
          fur=mix(fur,vec3(.58,.143,.031),flank*.28);`}
        fur=mix(fur,vec3(.98,.732,.368),flank*cream*${boar?".73":".97"});`);
  };
  material.customProgramCacheKey=()=>boar?"young-boar-1":"young-deer-1";
}
function buffers(meshes,kind,height,api,young) {
  const total=meshes.reduce((n,m)=>n+m.geometry.attributes.position.count,0);
  const p=new Float32Array(3*total),normal=new Float32Array(3*total);
  const c=new Float32Array(3*total),fur=new Float32Array(3*total);
  const joints=new Uint16Array(4*total),weights=new Float32Array(4*total);
  const indices=[],base=new api.Color(),pt=new api.Vec();
  const flank=young?new Float32Array(3*total):null;
  let start=0;
  for(const mesh of meshes) {
    const {index,attributes:a}=mesh.geometry;
    const name=mesh.material.name;
    const tint=dyed[kind]?.[name]||mesh.material.color;
    for(let i=0;i<a.position.count;i++) {
      const o=(start+i)*3;
      pt.fromBufferAttribute(a.position,i).toArray(p,o);
      // Some packs use metre units, some use bind poses on Z-up armatures.
      // Project the actual posed vertex into actor space before painting.
      mesh.getVertexPosition(i,pt).applyMatrix4(mesh.matrixWorld);
      const {x,y,z}=pt;
      if(flank) {flank[o]=x/height;flank[o+1]=y/height;flank[o+2]=z/height;}
      base.set(tint);
      if(a.color) {
        base.r*=a.color.getX(i);base.g*=a.color.getY(i);base.b*=a.color.getZ(i);
      }
      fur[o+2]=markings(kind,name,base,x,y,z,height);
      fur[o]=z*1.49+y*.84+x*.94;
      fur[o+1]=y*1.61-z*.32-x*.75;
      base.toArray(c,o);
      normal[o]=a.normal.getX(i);normal[o+1]=a.normal.getY(i);normal[o+2]=a.normal.getZ(i);
      for(let j=0;j<4;j++) {
        joints[(start+i)*4+j]=a.skinIndex.getComponent(i,j);
        weights[(start+i)*4+j]=a.skinWeight.getComponent(i,j);
      }
    }
    for(let i=0;i<(index?.count??a.position.count);i++) indices.push(start+(index?index.getX(i):i));
    start+=a.position.count;
  }
  const g=new api.Geometry(),put=(key,array,size=3)=>g.setAttribute(key,new api.Attribute(array,size));
  put("position",p);put("normal",normal);put("color",c);put("hair",fur);
  if(flank) put("flank",flank);
  put("skinIndex",joints,4);put("skinWeight",weights,4);
  g.setIndex(indices);g.computeBoundingBox();g.computeBoundingSphere();
  return g;
}

// The original GLB is split at material boundaries. Never combine unrelated
// transforms, animation rigs, or the stag's separately jointed antlers.
export function furRig(actor,kind,height,api,young=false) {
  const meshes=[];
  actor.model.traverse(o=>{if(o.isSkinnedMesh && o.visible) meshes.push(o);});
  const skin=meshes[0];
  if(!skin || meshes.some(m=>m.parent!==skin.parent || m.skeleton!==skin.skeleton ||
    !m.matrix.equals(skin.matrix) || !m.bindMatrix.equals(skin.bindMatrix) || m.children.length ||
    !m.geometry.attributes.normal || !m.geometry.attributes.skinWeight || m.material.map)) return null;
  const cache=young?nursery:furs;
  let geometry=cache.get(skin.geometry);
  if(!geometry) {
    actor.model.updateMatrixWorld(true);
    geometry=buffers(meshes,kind,height,api,young);
    cache.set(skin.geometry,geometry);
  }
  for(const m of meshes) if(m!==skin) m.removeFromParent();
  skin.geometry=geometry;
  skin.material=coatMaterial(api);
  if(young) youngCoat(skin.material,kind==="boar");
  skin.boundingBox=skin.boundingSphere=null;
  actor.skinMesh=skin;
  return skin.material;
}
export function mooseHide(mesh,api) {
  const {geometry:g}=mesh,a=g.attributes;
  const hair=new Float32Array(3*a.position.count);
  for(let i=0;i<a.position.count;i++) {
    const x=a.position.getX(i),y=a.position.getY(i),z=a.position.getZ(i);
    const ochre=a.color.getX(i);
    hair[i*3]=x*1.1+y*.61+z*1.62;
    hair[i*3+1]=y*1.22-x*.83-z*.33;
    hair[i*3+2]=y>1.82 || ochre<.023 || ochre>.48?0:1;
  }
  g.setAttribute("hair",new api.Attribute(hair,3));
  mesh.material=coatMaterial(api,true);
  return mesh.material;
}

// The camp hare used to have no hinges at all. Shape the haunches, forefeet,
// poll and long pinnae along profile rings. One mesh for shadow and colour,
// with a small skeleton per hare. The same geometry is reused in both worlds.
let hareTemplate;
const pivots=[
  ["back",0,.224,-.038,-1],["poll",0,.361,.173,0],["muzzle",0,.388,.445,1],
  ["earL",-.049,.51,.245,1],["earR",.049,.51,.245,1],
  ["shoulderL",-.077,.24,.14,0],["shoulderR",.077,.24,.14,0],
  ["thighL",-.126,.22,-.159,0],["thighR",.126,.22,-.159,0],
  ["scut",0,.264,-.296,0]
];
const cream="#f9e3ba",bone="#ece0bf",belly="#d8bf96",russet="#a97141",umber="#70432f";
function hareTemplateFor(api) {
  const pos=[],col=[],joint=[],weight=[],hair=[],index=[];
  const rgb=new api.Color();
  // For a vertical section the local positive front is +Z. End sections
  // shrink to a single vertex so there are no collapsed triangles at poles.
  function loft(part,vertical,rows,n,colour,fuzz=1) {
    let prev=null;
    for(let i=0;i<rows.length;i++) {
      const row=rows[i],tip=!row[3];
      const next=[];
      for(let j=0;j<(tip?1:n);j++) {
        const a=Math.PI*2*j/n,u=Math.cos(a),v=Math.sin(a);
        const x=row[0]+u*row[3],y=row[1]+(vertical?0:v*row[4]),z=row[2]-(vertical?v*row[4]:0);
        const dye=typeof colour==="function"?colour(u,v,x,y,z,i):colour;
        rgb.set(dye).multiplyScalar(1+fuzz*(.055*Math.cos(j*2.7+i*19)-.18*(1-smooth(y*2.56))));
        next.push(pos.length/3);
        pos.push(x,y,z);col.push(rgb.r,rgb.g,rgb.b);
        joint.push(part,0,0,0);weight.push(1,0,0,0);
        hair.push(z*1.75+y*.73+x*.88,y*1.97-z*.41-x*.82,fuzz);
      }
      if(prev) for(let j=0;j<n;j++) {
        const k=(j+1)%n;
        if(prev.length===1) index.push(prev[0],next[k],next[j]);
        else if(tip) index.push(prev[j],prev[k],next[0]);
        else index.push(prev[j],prev[k],next[j], prev[k],next[k],next[j]);
      }
      prev=next;
    }
  }
  const ellipsoid=(part,x,y,z,w,h,d,c,n=8,fuzz=1,rings=4)=>{
    const rows=[];
    for(let k=0;k<=rings;k++) {
      const t=k*Math.PI/rings;
      const r=k===rings?0:Math.sin(t);
      rows.push([x,y,z-d*Math.cos(t),w*r,h*r]);
    }
    loft(part,false,rows,n,c,fuzz);
  };
  loft(0,false,[
    [0,.28,-.352,0,0],[0,.251,-.31,.119,.122],[0,.247,-.22,.177,.193],
    [0,.244,-.09,.174,.196],[0,.24,.044,.147,.162],
    [0,.273,.148,.137,.151],[0,.311,.223,.118,.123],[0,.337,.269,0,0]
  ],12,(u,v,x,y,z)=>v<-.6?cream:v<-.05?belly:v>.66&&z<.11?umber:russet);
  loft(1,false,[
    [0,.42,.142,0,0],[0,.438,.181,.085,.097],[0,.454,.252,.132,.136],
    [0,.448,.343,.142,.144],[0,.431,.423,.113,.11],
    [0,.409,.465,.081,.069],[0,.402,.512,.055,.046],[0,.399,.538,0,0]
  ],12,(u,v,x,y,z)=>v<-.6?cream:v<-.1?belly:Math.abs(u)<.38&&z>.39?"#c19160":v>.7?umber:russet);
  ellipsoid(9,0,.273,-.37,.069,.078,.073,(u,v)=>v>.32?belly:cream,8,.95);
  for(const s of [-1,1]) {
    const front=s<0?5:6,back=front+2,ear=front-2;
    const limb=(u,v,x,y,z)=>y<.059?cream:y<.11?belly:russet;
    loft(back,true,[
      [s*.13,.039,-.225,0,0],[s*.14,.071,-.214,.062,.088],
      [s*.139,.144,-.164,.092,.146],[s*.131,.243,-.154,.096,.137],
      [s*.124,.31,-.183,.074,.104],[s*.119,.354,-.19,0,0]
    ],10,limb);
    ellipsoid(back,s*.14,.043,-.144,.062,.043,.144,limb,8,.91,5);
    loft(front,true,[
      [s*.082,.033,.172,0,0],[s*.082,.058,.168,.038,.045],
      [s*.079,.156,.141,.04,.063],[s*.075,.246,.143,.065,.09],
      [s*.072,.31,.152,.058,.073],[s*.067,.343,.132,0,0]
    ],8,limb);
    ellipsoid(front,s*.084,.038,.21,.046,.038,.087,limb,8,.76);
    loft(ear,true,[
      [s*.048,.499,.253,0,0],[s*.056,.551,.246,.028,.022],
      [s*.071,.624,.211,.041,.027],[s*.09,.737,.169,.049,.032],
      [s*.099,.8,.153,.036,.023],[s*.104,.842,.151,.015,.013],
      [s*.102,.855,.155,0,0]
    ],10,(u,v,x,y,z)=>y>.803?"#372728":v<-.65&&y>.565?"#cf836c":v<-.14?belly:umber,.6);
    // Keep eyes, catchlights and nose independent of winter pigmentation.
    ellipsoid(1,s*.116,.478,.38,.023,.024,.029,"#553020",8,.13);
    ellipsoid(1,s*.123,.48,.384,.02,.021,.024,"#1d1919",8,0);
    ellipsoid(1,s*.137,.49,.395,.006,.007,.007,"#fff9e2",6,0,3);
    ellipsoid(1,s*.112,.506,.382,.018,.009,.038,belly,6,.71,3);
    ellipsoid(2,s*.036,.388,.489,.048,.045,.047,cream,8,.5);
    for(let j=0;j<3;j++) {
      const start=pos.length/3;
      const y=.381+j*.008,z=.516-j*.009;
      for(const [x,dy,dz] of [[.055,0,0],[.055,.003,0],[.149+.019*j,.019*(j-1),.027-j*.025]]) {
        pos.push(s*x,y+dy,z+dz);
        col.push(.52,.373,.29);joint.push(2,0,0,0);weight.push(1,0,0,0);hair.push(0,0,0);
      }
      index.push(start,start+1,start+2,start+2,start+1,start);
    }
  }
  ellipsoid(2,0,.409,.528,.03,.016,.018,"#984f4c",7,0);
  const g=new api.Geometry(),put=(key,array,size=3)=>g.setAttribute(key,new api.Attribute(array,size));
  put("position",new Float32Array(pos));put("color",new Float32Array(col));put("hair",new Float32Array(hair));
  put("skinIndex",new Uint16Array(joint),4);put("skinWeight",new Float32Array(weight),4);
  g.setIndex(index);g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
  return g;
}

export function fieldHare(api) {
  hareTemplate??=hareTemplateFor(api);
  const coat=coatMaterial(api);
  coat.emissive.setScalar(1);coat.emissiveIntensity=0;
  const mesh=new api.Skin(hareTemplate,coat);
  const bones=[];
  for(const [name,x,y,z,parent] of pivots) {
    const bone=new api.Bone(),prev=pivots[parent];
    bone.name=name;
    bone.position.set(x-(prev?.[1]||0),y-(prev?.[2]||0),z-(prev?.[3]||0));
    (bones[parent]||mesh).add(bone);
    bones.push(bone);
  }
  mesh.name="brown-hare";
  mesh.castShadow=mesh.receiveShadow=true;
  mesh.updateMatrixWorld(true);
  mesh.bind(new api.Skeleton(bones));
  mesh.boundingSphere=hareTemplate.boundingSphere.clone();
  mesh.boundingSphere.radius+=.24;
  return {mesh,coat,bones};
}

export function harePose(actor,t,phase,speed,still=false) {
  const [back,head,snout,left,right,lArm,rArm,lLeg,rLeg,tail]=actor.bones;
  const leap=Math.abs(Math.sin(phase));
  const move=smooth(speed*6),drive=move*(.46+.54*Math.min(1,speed/3.5));
  const look=still?0:1-move;
  const beat=still?0:Math.max(0,Math.sin(t*2.47))**10;
  const graze=look*smooth((Math.sin(t*1.15+1.9)-.38)*1.6);
  const stride=drive*Math.sin(phase*2);
  back.rotation.x=-.14*stride+.084*graze;
  back.scale.y=1+.016*look*Math.sin(4.5*t)-.059*drive*(1-leap);
  head.rotation.x=.54*graze+.019*look*Math.sin(t*6)-.07*stride;
  head.rotation.y=.27*look*Math.sin(t*1.88);
  head.rotation.z=.048*look*Math.cos(t*2.2);
  snout.position.y=.027+.004*Math.sin(17*t)*look;
  left.rotation.x=-.19-.43*drive-.15*beat+.041*Math.cos(t*3)*look;
  right.rotation.x=.14-.36*drive+.24*beat+.04*Math.sin(t*2.63)*look;
  left.rotation.z=.15+.11*beat;
  right.rotation.z=-.048-.096*beat;
  lArm.rotation.x=rArm.rotation.x=.52*stride;
  lLeg.rotation.x=rLeg.rotation.x=-.59*stride;
  tail.rotation.x=drive*leap*.62;
}
