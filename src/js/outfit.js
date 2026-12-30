// Outfits are built in the same bind pose as the two camp characters.
// Each trim, shoe and buckle follows a named joint of the original skeleton.
// All colours are linear vertex colours, shared by every pose of a hero.
const TAU=Math.PI*2;
const round=n=>Math.sign(n)*Math.pow(Math.abs(n),.78);
const brass='#eeb457', bronze='#ac6131', cord='#562f24', sole='#36242a';
const gear=new Map();

// Extrude closed rings. Rings are counterclockwise as seen from above,
// or clockwise from the front for the rows of the hood.
function join(batch,lo,hi,color,shade=1) {
  for (let i=0;i<lo.length;i++) {
    const j=(i+1)%lo.length;
    const c=Array.isArray(color)?color[i%color.length]:color;
    batch.quad(lo[i],lo[j],hi[j],hi[i],c,shade);
  }
}
function cap(batch,ring,center,color,reverse=false) {
  for (let i=0;i<ring.length;i++) {
    const a=ring[i], b=ring[(i+1)%ring.length];
    batch.face(center,reverse?b:a,reverse?a:b,color);
  }
}

function layers(batch,rows,sides=10,close=false) {
  let prev;
  for (const [y,x,z,color,dx=0,dz=0] of rows) {
    const ring=Array.from({length:sides},(_,i)=>{
      const a=i*TAU/sides;
      return [dx+round(Math.sin(a))*x,y,dz+round(Math.cos(a))*z];
    });
    if (prev) join(batch,prev,ring,color);
    else if (close) cap(batch,ring,[dx,y,dz],rows[1][3],true);
    prev=ring;
  }
  if (close) {
    const [y,,,color,dx=0,dz=0]=rows.at(-1);
    cap(batch,prev,[dx,y,dz],typeof color==='string'?color:color[0]);
  }
}

// A lenticular badge, nose or cord end facing forwards.
function stud(batch,x,y,z,w,h,d,color,side=color,sides=8) {
  const ring=Array.from({length:sides},(_,i)=>[x+w*Math.cos(i*TAU/sides),y+h*Math.sin(i*TAU/sides),z]);
  for(let i=0;i<sides;i++) batch.face(ring[i],ring[(i+1)%sides],[x,y,z+d],i<sides/2?color:side);
}

function hood(b) {
  const edge='#ba773b', outside='#945e40', inside='#552e26', flax='#f5c46b';
  // A cutout for the face. The edge follows the brow and sits back at
  // the ears. A gathered peak at the rear keeps the hood clear of the pack.
  function row(rx,ry,cy,z,side=0,rise=0) {
    return Array.from({length:16},(_,i)=>{
      const a=i*TAU/16, x=round(Math.sin(a)), y=round(Math.cos(a));
      const peak=Math.max(0,Math.abs(y)-.88)/.12;
      return [rx*x*(1-.09*y),cy+y*ry+rise*peak,z-side*x*x];
    });
  }
  const rings=[
    [row(.438,.39,2.52,.389,.166,.027)],
    [row(.449,.411,2.52,.551,.237,.035),inside],
    [row(.466,.43,2.52,.57,.239,.04),cord],
    [row(.49,.456,2.52,.559,.228,.045),flax],
    [row(.544,.515,2.54,.494,.214,.057),edge],
    [row(.566,.542,2.566,.382,.195,.068),'#ad6a3f'],
    [row(.572,.579,2.588,.13,.109,.068),outside],
    [row(.581,.562,2.604,-.166,.021,.065),'#a56541'],
    [row(.538,.51,2.608,-.392,.023,.058),outside],
    [row(.41,.389,2.614,-.523,.012,.05),'#8c583d'],
    [row(.191,.197,2.692,-.612,0,.03),'#77412c']
  ];
  for (let i=1;i<rings.length;i++) join(b,rings[i-1][0],rings[i][0],rings[i][1]);
  cap(b,rings.at(-1)[0],[0,2.736,-.635],cord);
  // Tailored seam, visible from the overhead camera on both sides.
  for(let i=5;i<rings.length-2;i++){
    const strip=ring=>{
      const [,y,z]=ring[0];
      return [[-.021,y+.004,z],[.021,y+.004,z]];
    };
    const [a,d]=strip(rings[i][0]),[c,e]=strip(rings[i+1][0]);
    b.quad(a,d,e,c,i%2?edge:'#c4834e');
  }
  // A pair of autumn leaves stitched to the side of the hood.
  for(const [tip,width,color] of [[[.472,3.187,.183],.064,'#ee8b31'],[[.38,3.234,.324],.057,'#f1c848']]) {
    const stem=[.431,2.856,.434],mid=stem.map((v,i)=>(v+tip[i])/2);
    mid[0]+=.032;
    mid[2]+=.043;
    const a=mid.map((v,i)=>i===0?v-width:i===2?v+width:v);
    const c=mid.map((v,i)=>i===0?v+width:i===2?v-width:v);
    const ridge=[mid[0]+.023,mid[1],mid[2]+.023];
    b.face(stem,ridge,a,color);
    b.face(a,ridge,tip,color);
    b.face(ridge,stem,c,'#cc612e');
    b.face(ridge,c,tip,'#dd7e2a');
  }
  stud(b,.431,2.856,.431,.057,.058,.043,brass,bronze);
  // The warm ridge of the nose breaks the green silhouette in profile.
  const a=[0,2.592,.485],c=[-.097,2.434,.473],d=[.097,2.434,.473],e=[0,2.427,.61];
  b.face(a,c,e,'#ea9a53');
  b.face(a,e,d,'#d98142');
  b.face(c,[0,2.41,.481],e,'#ac552c');
  b.face(d,e,[0,2.41,.481],'#b05f37');
}

function cape(b) {
  layers(b,[
    [1.245,.384,.327,null,0,-.045],
    [1.358,.38,.307,'#704332',0,-.023],
    [1.686,.381,.258,'#ae713c',0,-.003],
    [1.871,.412,.245,'#bb7a3d',0,-.006],
    [1.996,.229,.196,'#996341',0,-.005]
  ],12);
  b.quad([-.304,1.256,.312],[-.189,1.256,.316],[.291,1.804,.292],[.175,1.847,.307],'#854325');
  b.quad([-.189,1.256,.316],[-.169,1.256,.316],[.311,1.804,.292],[.291,1.804,.292],bronze);
  b.box(.077,1.612,.319,.156,.068,.028,brass,-.7);
  // Carry the shoulder strap over the back, stitched into the cape rig.
  // The three short rows follow the curve of the coat above the belt.
  const strap=[[.27,1.252,-.304],[.111,1.421,-.338],[-.157,1.674,-.269],[-.293,1.807,-.247]];
  for(let i=1;i<strap.length;i++) {
    const [x,y,z]=strap[i-1],[a,c,d]=strap[i];
    const bound=(q,k,w,s)=>[q+.093*s,k+.061*s,w+.029*s*(q>0?1:-1)];
    for(const s of [-.5,.34])
      b.quad(bound(x,y,z,s),bound(a,c,d,s),bound(a,c,d,s<0?.34:.5),bound(x,y,z,s<0?.34:.5),s<0?'#542c21':'#d39351');
  }
  b.box(.071,1.475,-.354,.153,.108,.035,brass,.61);
  b.box(.071,1.475,-.376,.092,.055,.013,cord,.61);
  b.box(-.209,1.343,-.332,.241,.184,.124,'#543025',-.17);
  b.box(-.208,1.389,-.398,.257,.106,.026,'#88512a',-.17);
  b.box(-.21,1.338,-.411,.049,.086,.022,brass,-.17);
  layers(b,[
    [1.778,.464,.351,null,0,-.035],
    [1.813,.487,.353,cord,0,-.028],
    [1.846,.487,.359,'#cb8742',0,-.022],
    [1.977,.437,.307,'#894a2f',0,-.022],
    [2.089,.289,.277,'#6b392a',0,-.02]
  ],12);
  for (const side of [-1,1]) {
    const a=[side*.383,1.892,.203],c=[side*.039,1.91,.331],d=[side*.129,1.682,.33];
    b.face(c,side>0?d:a,side>0?a:d,'#9b5736');
    stud(b,side*.117,1.854,.351,.061,.059,.027,brass,bronze);
  }
  b.box(0,1.851,.357,.141,.029,.018,brass);
}

function boots(b,side) {
  const x=.265*side;
  layers(b,[
    [-.028,.13,.202,null,x,.021],
    [.039,.136,.207,sole,x,.023],
    [.118,.135,.2,'#75412b',x,.023],
    [.184,.122,.129,'#995334',x,-.031],
    [.277,.126,.143,'#663527',x,-.033],
    [.303,.145,.153,'#a26239',x,-.035],
    [.362,.145,.156,'#84472e',x,-.036],
    [.371,.117,.13,'#c08645',x,-.036]
  ],8,true);
  b.box(x,.31,.123,.07,.053,.019,brass);
}

function cuff(b,side) {
  let prev;
  for (const [x,r,col] of [[.913,.127],[.945,.135,bronze],[1.142,.137,'#743e2b'],[1.16,.144,brass],[1.219,.141,'#87422a']]) {
    const ring=Array.from({length:8},(_,i)=>{
      const a=i*TAU/8;
      return [side*x,1.887+r*Math.cos(a),r*side*Math.sin(a)-.009];
    });
    if(prev) join(b,prev,ring,col);
    prev=ring;
  }
}

function belt(b) {
  // A deep waistband joins the shirt and trousers when the hips twist.
  layers(b,[
    [.881,.296,.203,null,0,-.055],
    [1.035,.388,.303,sole,0,-.052],
    [1.105,.413,.343,'#492421',0,-.051],
    [1.134,.421,.349,'#75412a',0,-.049],
    [1.255,.407,.335,'#653827',0,-.048],
    [1.281,.397,.328,'#995a33',0,-.046],
    [1.397,.308,.21,cord,0,-.046]
  ],12);
  b.box(0,1.196,.309,.213,.16,.031,brass);
  b.box(0,1.196,.335,.134,.083,.024,cord);
  b.box(.042,1.196,.353,.108,.022,.013,brass);
}

function foresterHead(b) {
  const base='#572a26',beard='#773928',hair='#87472f',locks='#a35833';
  // Cut away the front of the hairline, leaving the eyes and ears exposed.
  const crown=(x,low,high,z,offset=0)=>{
    return Array.from({length:16},(_,i)=>{
      const a=i*TAU/16, c=Math.cos(a);
      return [x*round(Math.sin(a)),low+(high-low)*Math.max(0,Math.min(1,c*1.72+.1)),offset+z*round(c)];
    });
  };
  const lower=crown(.485,2.239,2.86,.476,-.002),root=crown(.551,2.683,2.92,.535,-.003);
  const nape=crown(.354,2.119,2.867,.396,-.021);
  for(let i=5;i<=11;i++) {
    lower[i][1]+=(i%2?.077:.014);
    nape[i][1]+=(i%2?.04:0);
  }
  join(b,nape,lower,base);
  const mid=crown(.517,2.947,3.015,.493,-.01),top=crown(.372,3.15,3.149,.345,-.035);
  join(b,lower,root,base);
  join(b,root,mid,hair);
  join(b,mid,top,beard);
  cap(b,top,[0,3.222,-.081],hair);
  // Overlapping tufts with a low side part, visible from above.
  for(let i=0;i<3;i++) {
    const x=-.197+i*.169, y=2.919+i*.014, z=.388-i*.028;
    const locksAt=(cx,cy,cz,w,d)=>Array.from({length:7},(_,k)=>{
      const a=k*TAU/7;
      return [cx+w*Math.sin(a),cy,cz+d*Math.cos(a)];
    });
    const low=locksAt(x-.005,y-.056,z-.015,.197,.126);
    const fringe=locksAt(x+.036,y+.112,z,.239,.181);
    const swept=locksAt(x+.143,y+.276,z-.109,.215,.157);
    const tip=[x+.353-i*.037,y+.421-i*.049,z-.212];
    join(b,low,fringe,i%2?beard:hair);
    join(b,fringe,swept,[hair,beard,beard,hair,locks,locks,hair]);
    cap(b,swept,tip,locks);
  }
  for(const side of [1,-1]) {
    // Sideburn from the temple to the cheek.
    const a=[side*.438,2.59,.316],c=[side*.501,2.63,.118],
          d=[side*.516,2.414,.119],e=[side*.433,2.343,.281];
    if (side>0) b.quad(a,e,d,c,base); else b.quad(a,c,d,e,base);
    stud(b,side*.482,2.517,.138,.101,.136,.092,'#e99872','#c67456');
  }
  // A continuous jawline reads better than separate overlapping spheres.
  layers(b,[
    [1.969,.201,.19,null,0,.225],
    [2.048,.351,.297,base,0,.242],
    [2.178,.461,.376,beard,0,.192],
    [2.303,.474,.348,hair,0,.164],
    [2.371,.46,.303,beard,0,.135]
  ],12,true);
  for(const s of [-1,1]){
    const a=[s*.452,2.232,.177],c=[s*.306,2.307,.415],d=[s*.474,2.614,.162];
    b.face(a,s>0?d:c,s>0?c:d,base);
  }
  stud(b,0,2.443,.497,.09,.071,.089,'#efaa78','#c6764f');
}

function shirt(b) {
  layers(b,[
    [1.223,.366,.323,null,0,-.038],
    [1.399,.366,.304,'#355d39',0,-.023],
    [1.55,.34,.248,'#508038',0,-.027]
  ],12);
  // Folded rust-coloured neckerchief.
  layers(b,[
    [1.994,.254,.198,null,0,-.024],
    [2.043,.226,.199,'#bf562c',0,-.023],
    [2.152,.167,.178,'#ec9036',0,-.012]
  ]);
  for(const s of [-1,1]) {
    const a=[s*.036,1.793,.24],c=[s*.056,1.793,.236],d=[s*.095,1.988,.201],e=[s*.049,1.997,.216];
    if(s>0) b.quad(a,c,d,e,'#37582c'); else b.quad(a,e,d,c,'#37582c');
  }
  // Cord fastener above the belt.
  for (const angle of [-.61,.61]) b.box(0,1.825,.264,.217,.037,.023,'#dfad65',angle);
}

export function sewOutfit(batch,kind,assign) {
  const part=(joint,make)=>{
    const start=batch.ps.length/3;
    make(batch);
    assign(joint,start,batch.ps.length/3);
  };
  const goblin=kind==='goblin';
  part('Head',b=>{
    if(goblin) hood(b);
    else foresterHead(b);
    for(const s of [1,-1]) {
      // Highlights are set into the original eyes, in front of the lids.
      stud(b,s*.23,2.589,.486,.019,.022,.012,'#ffeecc','#ffdfa0',6);
    }
  });
  part('Torso',goblin?cape:shirt);
  part('Hips',belt);
  for(const s of [1,-1]) {
    part('LowerLeg'+(s>0?'L':'R'),b=>boots(b,s));
    part('LowerArm'+(s>0?'L':'R'),b=>cuff(b,s));
  }
}

// The gold guide behind a tree only needs the outline of the body. A simple
// proxy keeps the hands and feet moving without skinning every buckle twice.
// Its surfaces sit inside the visible costume.
export function sewGuide(batch,kind,assign) {
  function zone(bone,rows,sides=6,close=false) {
    const start=batch.ps.length/3;
    layers(batch,rows,sides,close);
    assign(bone,start,batch.ps.length/3);
  }
  const shade='#ffffff',goblin=kind==='goblin';
  zone('Head',[
    [2.068,.3,.34,shade,0,.112],
    [2.32,.45,.465,shade,0,.031],
    [2.815,.49,.485,shade],
    [3.106,.324,.337,shade,0,-.015]
  ],10,true);
  zone('Torso',[
    [1.237,.307,.232,shade],
    [1.884,.376,.232,shade],
    [2.076,.164,.149,shade]
  ],8,true);
  zone('Hips',[
    [.858,.286,.176,shade,0,-.027],
    [1.2,.35,.258,shade,0,-.051],
    [1.414,.291,.212,shade]
  ],6,true);
  for(const s of [-1,1]) {
    const side=s>0?'L':'R',x=.263*s;
    zone('UpperLeg'+side,[[.493,.094,.1,shade,x,-.03],[1.037,.137,.118,shade,x,-.035]]);
    zone('LowerLeg'+side,[[.037,.119,.133,shade,x,.022],[.544,.086,.102,shade,x,-.035]],6,true);
    for(const [bone,start,end,r] of [['UpperArm',.363,.877,.108],['LowerArm',.85,1.255,.097],['Fist',1.22,1.59,.094]]) {
      const row=u=>Array.from({length:6},(_,i)=>[s*u,1.884+r*Math.cos(i*TAU/6),r*s*Math.sin(i*TAU/6)]);
      const p=batch.ps.length/3;
      join(batch,row(start),row(end),shade);
      assign(bone+side,p,batch.ps.length/3);
    }
    if(goblin) {
      const p=batch.ps.length/3;
      const a=[s*.39,2.4,.032],c=[s*.806,2.769,.043],d=[s*.379,2.688,.024];
      batch.face(a,c,d,shade);
      batch.face(a,d,c,shade);
      assign('Head',p,batch.ps.length/3);
    }
  }
}

function guideMesh(bones,kind,{Batch,Attribute,Short,Geometry}) {
  const b=new Batch(),joints=[],weights=[];
  sewGuide(b,kind,(name,start,end)=>{
    const bone=bones.indexOf(name);
    if(bone<0) throw Error('Missing guide bone '+name);
    for(let i=start;i<end;i++) {
      joints.push(bone,0,0,0);
      weights.push(1,0,0,0);
    }
  });
  const g=new Geometry();
  g.setAttribute('position',new Attribute(b.ps,3));
  g.setAttribute('skinIndex',new Short(joints,4));
  g.setAttribute('skinWeight',new Attribute(weights,4));
  g.computeBoundingSphere();
  return g;
}

// Reject only complete source triangles inside solid clothing. All three
// vertices must be covered by the same part in bind space.
function covered(x,y,z,kind) {
  if(y<.268) return 1;
  if(y>2.229 && y<3.19 && Math.abs(x)<.491 && (z<-.041 || y>2.93)) return 2;
  if(kind==='goblin' && Math.abs(x)<.265 && y>1.3 && y<1.879) return 3;
  return 0;
}

// Keep the source skin weights and indexed triangles. The additional pieces
// use the same bind space, so the existing mixer, hand poses and equipment
// still work. Cache only immutable geometry and materials, never a skeleton.
function tailored(kind,skin,chunks,{Batch,Attribute,Short,Geometry,Surface,Color},uniform) {
  const pos=[],norm=[],col=[],joint=[],weight=[],tri=[];
  const baseColor=new Color();
  const goblin=kind==='goblin';
  const colors=uniform || (goblin?
    {Pants:'#66412e',Skin:'#8fc457',Face:'#321e1c',Teeth:'#fff2d6'}:
    {Skin:'#efac82',Face:'#2f1714',Top:'#447342',Jacket:'#638f42',Scarf:'#e7913e',Pants:'#3e5061',Hair:'#60291c'});
  const lining=new Color('#de8954');
  const cloth=new Color('#538d3c');
  for(const mesh of chunks) {
    const name=mesh.material.name;
    // The old HatBrown mesh includes a belt and the underside of a brim.
    // The new belt, shoes and hair cover the corresponding regions.
    if (!(name in colors) || (uniform && !mesh.visible)) continue;
    baseColor.set(colors[name]);
    const {index,attributes:a}=mesh.geometry;
    const start=pos.length/3;
    const mask=name==='Skin'?new Uint8Array(a.position.count):null;
    for(let i=0;i<a.position.count;i++) {
      let x=a.position.getX(i), y=a.position.getY(i), z=a.position.getZ(i);
      if(goblin && name==='Skin' && Math.abs(x)>.5 && y>2.3) {
        x+=Math.sign(x)*(Math.abs(x)-.5)*.51;
        y+=.056;
        z+=.032;
      }
      if(mask) mask[i]=uniform ? Number(y<.268) : covered(x,y,z,kind);
      pos.push(x,y,z);
      norm.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));
      const tone=goblin && name==='Skin' && Math.abs(x)>.555 && y>2.4 && y<2.81 && z>.037?lining:
        !uniform && name==='Top' && (Math.abs(x)<.24 || z>.08)?cloth:baseColor;
      col.push(tone.r,tone.g,tone.b);
      for(let j=0;j<4;j++) {
        joint.push(a.skinIndex.getComponent(i,j));
        weight.push(a.skinWeight.getComponent(i,j));
      }
    }
    const count=index?index.count:a.position.count;
    for(let j=0;j<count;j+=3) {
      const u=index?index.getX(j):j,v=index?index.getX(j+1):j+1,w=index?index.getX(j+2):j+2;
      if(mask && mask[u] && mask[u]===mask[v] && mask[u]===mask[w]) continue;
      tri.push(start+u,start+v,start+w);
    }
  }
  const b=new Batch(),base=pos.length/3;
  const bones=skin.skeleton.bones.map(b=>b.name);
  const sew=kind==="raftsman"?sewRiver:uniform?minerGear:sewOutfit;
  sew(b,kind,(name,start,end)=>{
    const bone=bones.indexOf(name);
    if(bone<0) throw Error('Missing hero bone '+name);
    for(let i=start;i<end;i++) {
      tri.push(base+i);
      joint.push(bone,0,0,0);
      weight.push(1,0,0,0);
    }
  });
  const panels=new Geometry();
  panels.setAttribute('position',new Attribute(b.ps,3));
  panels.computeVertexNormals();
  const geometry=new Geometry();
  geometry.setAttribute('position',new Attribute(pos.concat(b.ps),3));
  geometry.setAttribute('normal',new Attribute(norm.concat(Array.from(panels.attributes.normal.array)),3));
  geometry.setAttribute('color',new Attribute(col.concat(b.cs),3));
  geometry.setAttribute('skinIndex',new Short(joint,4));
  geometry.setAttribute('skinWeight',new Attribute(weight,4));
  geometry.setIndex(tri);
  geometry.computeBoundingSphere();
  const material=new Surface({vertexColors:true,emissive:'#191311'});
  if(uniform) return {geometry,material,bones};
  const guide=guideMesh(bones,kind,{Batch,Attribute,Short,Geometry});
  // A vertex light for the player only. It follows the nearest warm light
  // without affecting other meshes or changing the scene's shader count.
  const key=material.userData.lantern={value:new Float32Array(4)};
  material.customProgramCacheKey=()=>'ranger-lamp-1';
  material.onBeforeCompile=shader=>{
    shader.uniforms.nearLamp=key;
    shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
      uniform vec4 nearLamp;
      varying float localLamp;
    `).replace('#include <project_vertex>',`#include <project_vertex>
      localLamp=0.;
      if(nearLamp.w>0.) {
        vec3 delta=(viewMatrix*vec4(nearLamp.xyz,1.)).xyz-mvPosition.xyz;
        float len2=max(.05,dot(delta,delta));
        float nDotL=dot(transformedNormal,delta)*inversesqrt(len2)/max(.001,length(transformedNormal));
        localLamp=nearLamp.w*(.14+.86*max(0.,nDotL))/(1.+len2*.43);
      }
    `);
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
      varying float localLamp;
    `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      totalEmissiveRadiance+=diffuseColor.rgb*localLamp*vec3(1.,.51,.18);
    `);
  };
  return {geometry,material,guide,bones};
}

export function fitHero(avatar,kind,three) {
  const skin=avatar.skinMesh;
  if (!skin) return false;
  const chunks=[];
  avatar.model.traverse(mesh=>{
    if (mesh.isSkinnedMesh && mesh.name!=='outline') chunks.push(mesh);
  });
  // Leave other rigs alone if a later resource pack changes their bind space.
  if (!chunks.length || chunks.some(m=>!m.bindMatrix.equals(skin.bindMatrix) ||
        m.skeleton.bones.some((b,i)=>b!==skin.skeleton.bones[i]))) return false;
  if(!gear.has(kind)) gear.set(kind,tailored(kind,skin,chunks,three));
  const {geometry,material,guide,bones}=gear.get(kind);
  if(!bones.every((name,i)=>name===skin.skeleton.bones[i]?.name)) return false;
  for(const m of chunks) if(m!==skin) m.removeFromParent();
  skin.geometry=geometry;
  skin.material=material;
  skin.name='ranger-'+kind;
  skin.renderOrder=2;
  const outline=new three.Skin(geometry,three.outline(.012/avatar.scale));
  outline.name='outline';
  outline.renderOrder=2;
  outline.bind(skin.skeleton,skin.bindMatrix);
  outline.castShadow=outline.frustumCulled=false;
  skin.parent.add(outline);
  avatar.outline.push(outline);
  return guide;
}

// HatBrown includes the original belt and the soles of the boots. Miners
// wear a separate hardhat, so give their work clothes proper replacements.
function minerGear(batch,kind,assign) {
  function add(joint,fn){
    const from=batch.ps.length/3;
    fn(batch);
    assign(joint,from,batch.ps.length/3);
  }
  add('Hips',belt);
  for(const s of [-1,1]) add('LowerLeg'+(s>0?'L':'R'),b=>boots(b,s));
  add('Head',b=>{
    const hair=['#55372f','#734736','#654e3a','#3e312b','#40332e'][kind];
    const row=(height,rx,rz,rise)=>Array.from({length:14},(_,i)=>{
      const t=TAU*i/14;
      return [round(Math.sin(t))*rx,height+rise*Math.max(0,Math.cos(t)),round(Math.cos(t))*rz-.024];
    });
    const low=row(2.305,.472,.447,.521),mid=row(2.536,.548,.526,.301),high=row(2.89,.533,.521,.02);
    join(b,low,mid,hair);
    join(b,mid,high,hair,1.08);
  });
}

// Red wool watch cap and waxed flotation vest. The river and mine
// outfits share a human rig and the same single-pass skinning path.
export function sewRiver(batch,kind,assign) {
  const part=(bone,fn)=>{
    const at=batch.ps.length/3;
    fn(batch);assign(bone,at,batch.ps.length/3);
  };
  part("Hips",belt);
  for(const side of [-1,1]) {
    const limb=side>0?"L":"R";
    part("LowerLeg"+limb,b=>boots(b,side));
    part("LowerArm"+limb,b=>cuff(b,side));
  }
  part("Head",b=>{
    const knitted="#b84f31",rim="#862e22",fold="#d96c3b";
    layers(b,[
      [2.329,.415,.426,null,0,-.061],
      [2.526,.509,.488,"#5a372b",0,-.054],
      [2.697,.541,.507,"#643e2d",0,-.049],
      [2.739,.578,.559,rim,0,-.035],
      [2.876,.583,.564,fold,0,-.027],
      [2.922,.549,.519,knitted,0,-.024],
      [3.071,.531,.497,rim,-.004,-.027],
      [3.204,.429,.405,knitted,-.033,-.061],
      [3.298,.296,.292,knitted,-.081,-.115],
      [3.346,.117,.135,fold,-.128,-.146],
      [3.346,.004,.004,rim,-.128,-.146]
    ],16);
    for(const side of [-1,1]){
      stud(b,side*.476,2.47,.153,.093,.127,.063,"#e8a179","#ce8965",7);
      stud(b,side*.206,2.588,.483,.021,.024,.011,"#ffe6c1","#deb287",5);
      b.box(side*.128,2.338,.466,.281,.076,.074,"#64352a",side*-.298);
    }
    stud(b,0,2.43,.494,.09,.073,.09,"#eda06e","#c57954");
    b.box(-.178,2.811,.501,.112,.117,.041,"#e9b666");
  });
  part("Torso",b=>{
    layers(b,[
      [1.203,.404,.337,null,0,-.044],
      [1.328,.409,.35,"#344448",0,-.039],
      [1.677,.395,.319,"#954326",0,-.04],
      [1.735,.406,.326,"#e9aa4f",0,-.046],
      [1.963,.361,.277,"#c36031",0,-.049],
      [2.031,.242,.231,"#814027",0,-.037]
    ],12);
    for(const side of [-1,1]){
      b.box(.202*side,1.601,.244,.277,.475,.131,"#ca6231",side*-.117);
      b.box(.226*side,1.732,.323,.264,.09,.042,"#ffd381");
      b.box(.199*side,1.448,.318,.221,.051,.045,"#683f32");
    }
    for(const y of [1.374,1.592,1.806]){
      b.box(0,y,.346,.259,.063,.024,"#414342");
      b.box(.044,y,.363,.081,.085,.022,brass);
    }
  });
}

export function fitRafter(avatar,colors,three) {
  return fitUniform(avatar,"raftsman",colors,three);
}
export function fitMiner(avatar,slot,colors,three) {
  return fitUniform(avatar,slot,colors,three);
}
function fitUniform(avatar,slot,colors,three) {
  const skin=avatar.skinMesh;
  if (!skin || !skin.skeleton.bones.some(b=>b.name==='Hips')) return false;
  const chunks=[];
  avatar.model.traverse(m=>{if(m.isSkinnedMesh && m.skeleton===skin.skeleton) chunks.push(m);});
  const river=slot==="raftsman",key=river?slot:"mine"+slot;
  if(river&&(!chunks.length||!["Head","Torso","LowerArmR","LowerArmL","LowerLegL","LowerLegR"].every(name=>
    skin.skeleton.bones.some(b=>name===b.name)))) return false;
  if(!gear.has(key)) gear.set(key,tailored(slot,skin,chunks,three,colors));
  const {geometry,material,bones}=gear.get(key);
  if(!bones.every((name,i)=>name===skin.skeleton.bones[i]?.name)) return false;
  for(const m of chunks) if(m!==skin) m.removeFromParent();
  skin.geometry=geometry;
  skin.material=material;
  skin.name=river?slot:'miner-'+slot;
  return true;
}
