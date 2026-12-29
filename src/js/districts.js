import {flowerShoots} from "./glade.js";

// Rivers, rail yards and forest clearings use the same metre scale and
// light clock as the starting glade. Reuse its fully resident textures.
export function districtTextures(shader, stage) {
  Object.assign(shader.uniforms, stage.campGround238.districts);
}

export const districtSoil = `
uniform sampler2D districtNoise, districtInk, districtLitter;
uniform vec4 districtLight;

float groundNoise(vec2 p) {
  vec2 q=fract(p);
  q=q*q*(3.-2.*q);
  return texture2D(districtNoise,(floor(p)+q+.5)/128.).r;
}
float contact(vec2 p,vec2 origin,vec2 size,float spread) {
  vec2 v=max(vec2(0.),abs(p-origin)-size)/spread;
  float t=max(0.,1.-dot(v,v));
  return t*t;
}
vec3 pathWatercolour(vec2 p,vec3 base,float broad,float fine) {
  vec2 offset=vec2(fine*.31,broad*.27);
  vec2 specks=texture2D(districtInk,(p+offset)*.172).rg-vec2(128./255.);
  vec4 leaf=texture2D(districtLitter,p*.398+offset*.18);
  float daylight=1.-districtLight.z;
  float stroke=leaf.r-.52;
  float field=smoothstep(.15,.83,broad*.52+fine*.27+leaf.r*.21);
  float turf=smoothstep(-.012,.084,base.g-base.r);
  vec3 shade=mix(vec3(.48,.66,.82),vec3(1.09,1.08,.93),field);
  float streak=(p.x+p.y*.46)*1.59+broad*4.05+fine*.65+districtLight.w;
  float beam=smoothstep(.23,.94,sin(streak))*smoothstep(.2,.72,fine+stroke*.28);
  base*=mix(vec3(.77,.90,1.03),shade,daylight);
  base+=base*daylight*beam*vec3(.29,.215,.055);
  base*=mix(vec3(1.),vec3(.84,.966,.97),turf);
  base*=1.+stroke*.29+(leaf.a-.58)*.12+(specks.x+.35*specks.y)*1.33;
  base*=1.-leaf.b*(.23-.13*turf);
  base=mix(base,vec3(.46,.395,.126),leaf.g*turf*(.14+.26*field));
  vec2 foot=p-districtLight.xy;
  vec2 contactPoint=vec2(foot.x-foot.y*.46+.22,foot.y*1.67);
  float hero=max(0.,1.-dot(contactPoint,contactPoint));
  return base*(1.-.44*hero*hero);
}`;

export const villageShadows = `
  float porch=contact(p,vec2(-43.32,-36.52),vec2(1.77,1.98),.82);
  float eating=contact(p,vec2(-42.58,-34.06),vec2(.73,.41),.53);
  float delivery=contact(p,vec2(-43.,-33.),vec2(.63,.39),.36);
  float warm=contact(p,vec2(-43.25,-34.81),vec2(1.39,.24),1.72);
  col*=1.-max(max(.52*porch,.42*eating),.36*delivery);
  col+=districtLight.z*vec3(.476,.217,.022)*warm;
`;

export const sidingShadows = `
  float platform=contact(p,vec2(-55.62,-27.94),vec2(.91,.55),.45);
  float post=contact(p,vec2(-56.87,-30.65),vec2(.18,.15),.41);
  float gravel=1.-smoothstep(.65,1.16,ballast+.18*f);
  land*=1.-max(max(.5*platform,.43*post),.37*gravel);
  land+=districtLight.z*vec3(.5,.205,.03)*contact(p,vec2(-55.,-27.55),vec2(0.),1.81);
`;

export const hallShadows = `
  float stand=contact(p,vec2(-141.,-30.7),vec2(.45,.32),.58);
  float gate=contact(p,vec2(-134.8,-30.6),vec2(.45,.32),.58);
  float lobby=contact(p,vec2(-140.47,-33.5),vec2(2.67,1.57),.85)*step(1.5,trailStage);
  float warm=contact(p,vec2(-140.41,-31.85),vec2(1.3,0.),2.11)*step(1.5,trailStage);
  grove*=1.-max(max(.44*gate,.49*stand),.62*lobby);
  grove+=vec3(.58,.253,.03)*districtLight.z*warm;
  if (p.x > -134. && p.x < -129. && p.y < -30. && p.y > -37.) {
    float hoof=0.;
    for(int i=0;i<3;i++) {
      if(i==2 && trailStage<1.5) break;
      vec2 h=p-herdXZ[i];
      float scale=i==2?1.66:1.;
      vec2 projectedHoof=(h-vec2(.24,.13))*vec2(.83,1.14)*scale;
      hoof=max(hoof,.36*max(0.,1.-dot(projectedHoof,projectedHoof))+.20*max(0.,1.-dot(h,h)*scale*scale*3.2));
    }
    grove*=1.-hoof;
  }
`;


// A single late-evening pass for lamp glass, sunlit panes and shaded sills.
// The same uniform used by the soil also lights the glass. No point lights.
export function litGlass(mesh, light, mask) {
  const pos = mesh.geometry.attributes.position;
  const levels = new Float32Array(pos.count);
  for (let i=0; i<levels.length; i++) levels[i] = mask(i,pos);
  mesh.geometry.setAttribute('lampLevel',new pos.constructor(levels,1));
  const mat = mesh.material;
  const prepare = mat.onBeforeCompile;
  const key = mat.customProgramCacheKey();
  mat.customProgramCacheKey = () => key + ':lamp-glass-v1';
  mat.onBeforeCompile = function(shader,renderer) {
    prepare.call(this,shader,renderer);
    shader.uniforms.lampTime = light;
    shader.vertexShader = shader.vertexShader.replace('#include <common>',`#include <common>
      attribute float lampLevel;
      varying float vLampLevel;
    `).replace('#include <begin_vertex>',`#include <begin_vertex>
      vLampLevel=lampLevel;
    `);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>',`#include <common>
      uniform vec4 lampTime;
      varying float vLampLevel;
    `).replace('#include <opaque_fragment>',`
      float late=smoothstep(.04,.86,lampTime.z);
      float lantern=step(1.01,vLampLevel);
      vec3 amber=mix(vec3(1.25,.475,.087),vec3(3.2,1.65,.44),lantern);
      outgoingLight=mix(outgoingLight,amber*vLampLevel,late*min(1.,vLampLevel*1.6));
      #include <opaque_fragment>
    `);
  };
  return mesh;
}

// The original upgrade is a pair of hexagonal lanterns. The inner cylinders
// keep their paint in daylight and light up only after the third expansion.
export function lightGuestLanterns(group,light) {
  group.traverse(mesh=>{
    if (!mesh.isMesh) return;
    mesh.geometry=mesh.geometry.clone();
    mesh.material=mesh.material.clone();
    litGlass(mesh,light,(i,pos)=>{
      const x=Math.abs(pos.getX(i))-.79, y=pos.getY(i), z=pos.getZ(i)-1.76;
      return y>1.41 && y<1.69 && x*x+z*z<.135*.135 ? 1.15 : 0;
    });
  });
}

function flowerBorder(batch, y, clumps) {
  const shoots = [];
  for (const [x,z,num,s] of clumps) {
    for(let i=0; i<num; i++) {
      const a=i*2.4+x+z, r=i ? .17*Math.sqrt(i) : 0;
      shoots.push({
        x:x+Math.cos(a)*r, z:z+Math.sin(a)*r*.59, yaw:a,
        size:s*(.88+.2*Math.cos(i*1.3)),kind:i%2 ? 0 : (i/2)%3+1
      });
    }
  }
  return flowerShoots(batch,{offsetAt:()=>y},shoots);
}

// Each board has a sawn edge and a lighter planed face. Most of the
// old bevels on these tiny pieces were less than one pixel wide.
function boards(b,x,y,z,width,height,spacing,colors) {
  const w = width/2, d = (spacing-.02)/2;
  for (let i=0; i<4; i++) {
    const v=z+(i-1.5)*spacing;
    const c=colors[i%colors.length];
    const corners = (a,h)=>[[x-a,y+h,v-d],[x-a,y+h,v+d],[x+a,y+h,v+d],[x+a,y+h,v-d]];
    const base=corners(w,0), shoulder=corners(w,height-.017), top=corners(w-.021,height);
    b.quad(...top,c,1.1);
    for(let j=0; j<4; j++) {
      const k=(j+1)%4;
      b.quad(base[j],base[k],shoulder[k],shoulder[j],c,j%2 ? .82 : .68);
      b.quad(shoulder[j],shoulder[k],top[k],top[j],c,j%2 ? .97 : 1.16);
    }
    const tip=y+height+.002;
    const sign=i%2 ? 1 : -1;
    b.face([x-w*.93,tip,v+.024*sign],[x-w*.91,tip,v+.062*sign],[x+w*.43,tip,v+.049*sign],c,.77);
    for(const edge of [x-w+.103,x+w-.103]) {
      b.face([edge-.022,tip,v-.016],[edge,tip,v+.023],[edge+.022,tip,v-.016],'#564530');
    }
  }
}

export function settlementDock(batch) {
  boards(batch,0,.038,0,1.38,.08,.262,['#8d6743','#af8960','#976d47','#bc9466']);
  return batch.mesh('settlement-landing');
}

export function riverLandings(batch,light) {
  for(const [x,z] of [[-29,-20],[-30,-27],[-36,-29],[-43,-33]]) {
    boards(batch,x,.037,z,1.32,.07,.31,['#bd8e56','#a77c49','#c69b64','#a6784c']);
  }
  const bend=flowerBorder(batch,.016,[
    [-44.93,-34.53,7,1.03],[-41.31,-34.77,8,1.22],
    [-41.28,-33.95,4,.72],[-44.35,-31.79,4,.78],[-41.87,-32.12,3,.83]
  ]);
  const start=batch.ps.length/3;
  // Match the yaw of the two oil lamps under the dining-hall eaves.
  const c=Math.cos(.13), s=Math.sin(.13);
  for (const x of [-1.13,1.13]) {
    const v = (u,y,z)=>[-43.4+(x+u)*c+(1.434+z)*s,y,-36.55-(x+u)*s+(1.434+z)*c];
    for (const i of [-1,1]) {
      const a=.046*i;
      batch.quad(v(-.04,1.54,a),v(.04,1.54,a),v(.04,1.64,a),v(-.04,1.64,a),'#f4c368');
      batch.quad(v(a,1.54,-.04),v(a,1.54,.04),v(a,1.64,.04),v(a,1.64,-.04),'#f4c368');
    }
  }
  const mesh=batch.mesh('river-landings');
  bend(mesh.geometry.attributes.normal);
  return litGlass(mesh,light,i=>i>=start ? 1.2 : 0);
}

export function stationVerge(b,trackPoint,light) {
  // Seat the cut stones in the rail bed, outside the two steel running rails.
  const stone=['#837664','#a59882','#62675e','#918671','#6c6961'];
  for (const sign of [-1,1]) {
    for(let i=0; i<53; i++) {
      const t=2.4*i+sign;
      const at=-57.42+i*.118+.024*Math.cos(t);
      const offset=sign*(1.015+.102*Math.sin(t));
      const {x,z}=trackPoint(at,offset);
      if (sign>0 && x>-56.42 && x< -54.65) continue;
      const r=.075+.044*Math.cos(1.7*t), y=.103+.68*r;
      const pt=a=>[x+Math.cos(a+t)*r,.032,z+Math.sin(a+t)*r*1.14];
      for (let k=0;k<4;k++) {
        b.face(pt(k*Math.PI/2),[x+.026*Math.sin(t),y,z],pt((k+1)*Math.PI/2),stone[i%5],.72+.1*k);
      }
    }
  }
  const x=-54.85, z=-27.52;
  b.box(x,.784,z,.126,1.1,.126,'#88552f');
  b.box(x,.316,z,.176,.163,.176,'#504c43');
  b.box(x,1.28,z,.19,.074,.19,'#583e28');
  b.box(x,1.343,z,.302,.058,.302,'#3a514b');
  b.box(x,1.705,z,.32,.07,.32,'#3c5954');
  b.box(x,1.767,z,.19,.065,.19,'#566860');
  b.box(x,1.835,z,.068,.084,.068,'#daa365');
  for(const u of [-.119,.119]) for(const v of [-.119,.119]) {
    b.box(x+u,1.52,z+v,.026,.316,.026,'#53463a');
  }
  // Old brass trim and a navy enamel railway sign on the front rail.
  b.box(-55.52,.60,-27.077,.85,.195,.022,'#304f54');
  for(const dy of [-.078,.078]) b.box(-55.52,.60+dy,-27.06,.83,.019,.016,'#d7ad6f');
  for(const dx of [-.23,0,.23]) {
    b.box(-55.52+dx,.60,-27.057,.128,.034,.016,'#fee19a');
  }
  const bend=flowerBorder(b,.045,[
    [-54.18,-27.86,5,.9],[-56.83,-30.83,6,.86],[-57.19,-27.71,4,.72]
  ]);
  const start=b.ps.length/3;
  b.box(x,1.518,z,.229,.304,.229,'#ffcb71');
  const mesh=b.mesh('station-verge');
  bend(mesh.geometry.attributes.normal);
  return litGlass(mesh,light,i=>i>=start ? 1.12 : 0);
}

export function lodgePorch(b,light) {
  const x=-140.3;
  // Two risers, oak nosings and tiny pegs lead to the existing sill.
  for(const [z,y,w] of [[-31.63,.163,1.25],[-31.9,.27,1.17]]) {
    b.box(x,(y+.068)*.5,z,w-.054,y-.068,.267,'#895833');
    b.box(x,y-.022,z,w,.049,.277,'#bd8e59');
    for(const a of [-1,1]) b.box(x+a*(w*.5-.087),y+.005,z,.033,.01,.036,'#674d38');
  }
  const bend=flowerBorder(b,.07,[
    [-141.86,-31.79,11,1.13],[-142.68,-31.82,5,.91],
    [-138.86,-31.65,11,1.15],[-137.93,-31.87,6,.86]
  ]);
  // Only the eight panes light up. Match the size and depth of the mullions
  // so glass and frames cannot flicker or overlap the unlocked flower boxes.
  let start=b.ps.length/3;
  for (const wing of [-1,1]) {
    const center=x+1.45*wing;
    for(const u of [-.28,.28]) for (const [low,high] of [[1.095,1.485],[1.555,1.97]]) {
      const pane=(dx,y)=>[center+u+dx,y,-32.204];
      b.quad(pane(-.245,low),pane(.245,low),pane(.245,high),pane(-.245,high),'#779c89');
      const shine=(dx,y)=>[center+u+dx,y,-32.201];
      b.quad(shine(-.193,low+.002),shine(-.12,low+.002),shine(.173,high-.002),shine(.103,high-.002),'#9bb598');
    }
  }
  const mesh=b.mesh('guest-porch');
  bend(mesh.geometry.attributes.normal);
  return litGlass(mesh,light,(i,pos)=>i<start ? 0 : .72+.28*(pos.getY(i)-1.09));
}

export function meadowBorder(batch) {
  const bend=flowerBorder(batch,.073,[
    [-131.84,-32.46,7,.55],[-130.14,-35.23,9,.78],[-132.61,-35.96,8,.64],
    [-136.68,-31.63,6,.57],[-142.6,-29.88,7,.68],[-145.12,-25.03,7,.54],
    [-133.03,-33.95,5,.43],[-132.83,-32.12,5,.52],[-131.94,-31.08,4,.48],
    [-129.37,-33.38,8,.73],[-128.64,-31.15,7,.76]
  ]);
  const mesh=batch.mesh('meadow-herbs');
  bend(mesh.geometry.attributes.normal);
  mesh.castShadow=false;
  return mesh;
}

export function trailDesksMesh(b,desks,rails) {
  for (const [x,z] of desks) {
    for (const side of [-.39,.39]) {
      b.box(x+side,.486,z-.062,.105,.837,.1,'#95603a');
      b.box(x+side,.11,z-.04,.153,.083,.46,'#775036');
      b.box(x+side,.862,z-.05,.108,.07,.455,'#ab7747');
    }
    b.box(x,.818,z-.064,.803,.093,.074,'#734d34');
    for(let i=0;i<3;i++) {
      b.box(x,.948,z-.05+(i-1)*.185,1,.104,.18,i===1?'#bd8552':'#c89662');
    }
    b.box(x,1.005,z-.04,.73,.021,.36,'#749181');
  }
  // A folded field map, an ink trail and a red pencil at the empty desk.
  const [x,z]=desks[0];
  for(let i=0;i<3;i++) {
    b.box(x-.21+.16*i,1.02,z-.044,.16,.012,.302,i===1?'#f8e6bf':'#dfce99');
    b.box(x-.21+.16*i,1.03,z-.068+.041*Math.cos(i*3),.11,.006,.02,'#598581');
  }
  b.box(x+.242,1.025,z-.044,.037,.023,.255,'#b95437');
  b.box(x+.242,1.025,z+.09,.03,.021,.034,'#eeb765');
  for (const [x,z] of rails) {
    b.box(x,.46,z,.111,.8,.111,'#896645');
    b.box(x,.848,z,.137,.04,.137,'#c5985e');
    // Build the rail directly along the line of the level's collision posts.
    const corners=t=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([v,w])=>
      [x+1.72*t,.69-.12*t+.043*v,z-.14*t+.043*w]);
    const a=corners(0), c=corners(1);
    for(let j=0;j<4;j++) {
      const k=(j+1)%4;
      b.quad(a[j],a[k],c[k],c[j],'#b7996b',.86+.09*j);
    }
    b.quad(...c,'#8e653c');
  }
  return b.mesh('wildlife-trail-desks');
}
