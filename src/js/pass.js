// Stone Pass runs east to west. Frame the timber arch from its open
// side, then keep the lens *below* the lintels as the player walks in.
// Derive the pose from the actor's position, not frame rate. A second
// time filter here used to leave the lens inside the roof after a sprint.
const ease = t => (t=Math.min(1,Math.max(0,t)), t*t*(3-2*t));
const mix = (a,b,t) => a+(b-a)*t;

export function passCamera(x,z,portrait,aspect,survey,scale) {
  if (x>=-43 || x < -61 || Math.abs(z+95)>=8) return null;
  const lane = ease((8-Math.abs(z+95))/5.8);
  const approach = ease((-x-43)/9)*lane;
  const inside = ease((-x-51.2)/4.3)*lane;
  const turn = ease((-x-46.3)/8.5)*lane;
  const wide = Math.min(1.31, Math.max(1,.51/aspect));
  // The hero walks beside the moving ore car. Keep the tracks in view
  // even when standing against the fence on the left of the drift.
  const side = portrait ? 1.53 : .86;
  const off = (1-inside)*approach*side;
  const zoom = Math.max(.76,Math.min(1.4,scale));
  const span = (portrait ? 15.55*wide : 14.6)*zoom*(1+survey*.17);
  const distance = (portrait ? 6.05*wide : 5.57)*Math.min(1.28,zoom*(1+survey*.18));
  return {
    weight:approach, turn,
    yaw:mix(.72*approach,1.56,turn),
    pitch:mix(50-15*approach,10.8,inside),
    lookY:mix(.63+.18*approach,1,inside),
    distance:mix(span,distance,inside),
    x:x-off-.16*inside,
    z:mix(z+.26*off,-94.714+(z+95)*.37,inside)
  };
}

// The player can stand immediately behind the ore depot, a steep roof or
// the bunkhouse. Only fade the part of the building between the lens and
// the player. World shadows, other characters and guided shots are intact.
export function passSight(mat,focus) {
  const previous=mat.onBeforeCompile.bind(mat);
  const key=mat.customProgramCacheKey();
  mat.customProgramCacheKey=()=>key+"-pass-sight";
  mat.onBeforeCompile=(s,renderer)=>{
    previous(s,renderer);
    s.uniforms.passFocus=focus;
    s.vertexShader=`varying vec3 passEye;
`+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    passEye=mvPosition.xyz;`);
    s.fragmentShader=`varying vec3 passEye;
      uniform vec4 passFocus;
`+s.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
    if(passFocus.w>.5 && passEye.z>passFocus.z-.69 && passEye.z<-.001){
      vec2 offset=passEye.xy*(passFocus.z/passEye.z)-passFocus.xy;
      float d=dot(offset*vec2(1.21,1.),offset*vec2(1.21,1.));
      if(d<1.28) {
        float mask=(1.-smoothstep(.52,1.28,d))*smoothstep(-.69,-.478,passEye.z-passFocus.z);
        float stipple=fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.5625,.3125))+.03125);
        if(mask>stipple)discard;
      }
    }`);
  };
}

// Rotate only the user's joystick or keys. Pathfinding already sends
// world-space velocities and must continue to reach the original point.
export function viewInput(input,yaw) {
  if (!yaw || !(input.x || input.y)) return input;
  const c=Math.cos(yaw), s=Math.sin(yaw);
  return {x:c*input.x-s*input.y, y:s*input.x+c*input.y};
}

export function passGround(x,z) {
  return x<-43 && x>-60 && Math.abs(z+95)<2.4 ? .043*ease((-x-43)/2) : 0;
}

// Pigment remains in the rock. Use the cut surface and the same mineral
// tile in the arch and the drift so the stone never slides as you move.
export const rockFace = `
float stained=smoothstep(.03,.14,diffuseColor.r-diffuseColor.b);
vec3 stoneTone=mix(vec3(.637,.74,.886),vec3(1.13,1.08,1.02),.23+.72*fleck188);
diffuseColor.rgb*=mix(stoneTone,vec3(1.03,1.03,.99),stained);
`;

// World-space pigments for the mine floor, river bank, and adjoining grass.
// The edges of these surfaces meet on a slight change of grade. Draw the
// same flecks and wheel ruts on either surface when crossing that line.
export const mineVerge=`
uniform vec4 sidingUse;
float spurLine(vec2 p, vec2 a, vec2 b) {
  vec2 axis=b-a,r=p-a;
  return length(r-axis*clamp(dot(r,axis)/dot(axis,axis),0.,1.));
}
vec3 vergePigment(vec2 p,float broad,float grit,float fleck) {
  vec3 field=mix(vec3(.135,.199,.069),vec3(.241,.266,.117),broad);
  float variation=.54*(broad-.49)+.47*(grit-.5)+.29*(fleck-.5);
  float damp=smoothstep(.43,.73,broad+.25*(grit-.55));
  field=mix(field,vec3(.091,.143,.056),.47*damp);
  vec3 mineral=mix(vec3(.213,.142,.081),vec3(.478,.393,.252),grit);
  float curve=abs(p.y+95.+.23*sin(p.x*.53)+.34*(broad-.5));
  float lane=(1.-smoothstep(.91,2.16,curve+variation))*sidingUse.x;
  float run=spurLine(p,vec2(-32.47,-95.),vec2(-24.8,-92.87));
  run=min(run,spurLine(p,vec2(-24.8,-92.87),vec2(-18.41,-88.43)));
  float branch=(1.-smoothstep(.43,1.46,run+variation))*sidingUse.x;
  float gravel=abs(p.y+102.4);
  float ballast=(1.-smoothstep(.63,1.76,gravel+variation))*sidingUse.y;
  float tow=spurLine(p,vec2(-46.39,-85.64),vec2(-34.13,-85.64));
  tow=min(tow,spurLine(p,vec2(-46.39,-85.64),vec2(-48.73,-88.24)));
  tow=min(tow,spurLine(p,vec2(-48.73,-88.24),vec2(-49.95,-94.89)));
  tow=min(tow,spurLine(p,vec2(-34.13,-85.64),vec2(-34.65,-91.)));
  float walk=(1.-smoothstep(.39,1.42,tow+variation))*sidingUse.x*sidingUse.z;
  float wheels=1.-smoothstep(.035,.23,abs(curve-.521+.09*(grit-.49)));
  float ruts=1.-smoothstep(.035,.191,abs(run-.462+.11*(grit-.53)));
  float worn=max(max(lane,branch),walk*.825);
  // The two handcart lanes continue into the yard pigment. No raised
  // strips or extra draws when the boom is built before the mine.
  float cart=spurLine(p,vec2(-18.10,-88.35),vec2(-25.25,-88.25));
  cart=min(cart,spurLine(p,vec2(-25.25,-88.25),vec2(-36.10,-91.)));
  cart=min(cart,spurLine(p,vec2(-37.4,-63.25),vec2(-44.1,-71.3))*1.25);
  if(p.x< -38.1 && p.y> -76. && p.y< -67.) {
    float route=spurLine(p,vec2(-45.68,-71.23),vec2(-43.96,-71.27));
    route=min(route,spurLine(p,vec2(-43.96,-71.27),vec2(-42.49,-72.52)));
    route=min(route,spurLine(p,vec2(-42.49,-72.52),vec2(-40.28,-72.73)));
    cart=min(cart,route);
  }
  float portage=(1.-smoothstep(.26,1.17,cart+variation))*sidingUse.z;
  worn=max(worn,portage);
  float tire=1.-smoothstep(.042,.137,abs(cart-.382-.116*(fleck-.48)));
  vec3 dust=mix(mineral,vec3(.458,.377,.238),.31);
  dust*=1.-.263*max(portage*tire,max(lane*wheels,branch*ruts));
  vec3 base=mix(field,dust,worn);
  vec3 rock=mix(vec3(.114,.093,.078),vec3(.492,.411,.32),fleck);
  base=mix(base,rock,ballast*.913);
  float silt=smoothstep(.54,.879,grit*.61+.39*fleck);
  base*=.953+.086*fleck+.079*silt;
  return base;
}
vec3 vergeGrass(vec2 p) {
  float a=groundNoise(p*.44),n=groundNoise(p*1.28),f=groundNoise(p*14.5);
  return pathWatercolour(p,vergePigment(p,a,n,f),a,n);
}
`;

export const northFields=`
  if(p.x< -14.67&&p.y< -62.1){
    float reach=smoothstep(14.67,17.79,-p.x)*smoothstep(62.1,64.38,-p.y);
    reach*=1.-smoothstep(109.7,121.,-p.y);
    vec3 grass=vergeGrass(p);
    float knees=contact(p,vec2(-45.75,-73.72),vec2(1.084,1.096),.594);
    grass*=1.-.46*knees*min(1.,sidingUse.w);
    diffuseColor.rgb=mix(diffuseColor.rgb,grass,reach);
  }
`;

// Footprints, scree, contact shadows under the sleepers, worker and cart.
// A single existing shader for all levels, including devices without shadows.
export const mineFloor = `
vec2 yard=p188.xz;
float wash=groundNoise(yard*.44);
float trailCurve=abs(yard.y+95.+.69*(wash-.47)+.32*(n188-.5)+.23*(fleck188-.5));
float border=1.-smoothstep(1.21,2.24,trailCurve);
vec3 meadow=mix(vec3(.14,.211,.075),vec3(.244,.265,.123),wash);
float pad=max(pad192,emb188*.7);
vec3 trailBase=mix(meadow,mix(diffuseColor.rgb,soil188,.89),max(pad,border));
float outer=min(min(yard.x+61.,-32.05-yard.x),min(yard.y+106.,-81.69-yard.y));
float fade=1.-smoothstep(.119,2.17,outer+.148*(n188-.5));
float railStrip72=1.-smoothstep(1.04,2.41,abs(yard.y+102.4));
float walked=1.-smoothstep(.761,2.30,abs(yard.y+85.64));
float portageBlur=smoothstep(-38.61,-37.12,yard.x)*(1.-smoothstep(1.46,3.47,abs(yard.y+90.41)));
float imprint=max(fade,max(railStrip72*sidingUse.y,max(.98*walked,portageBlur)*sidingUse.z));
if(imprint>.001) trailBase=mix(trailBase,vergePigment(yard,wash,n188,fleck188),imprint);
vec3 clay=pathWatercolour(yard,trailBase,wash,n188);
float nearRail=contact(yard,vec2(-52.80,-95.71),vec2(4.78,.26),.34);
float slat=1.-smoothstep(.023,.16,abs(fract((yard.x+57.4)/.42+.5)-.5)*.42);
float depot=contact(yard,vec2(-47.84,-96.71),vec2(1.86,.42),.46);
vec2 berth=yard+vec2(46.85,91.60),shed=yard+vec2(40.,97.48);
berth=mat2(-.795,-.606,.606,-.795)*berth;
shed=mat2(.8525,.5227,-.5227,.8525)*shed;
float gantry=contact(berth,vec2(.0),vec2(1.78,1.24),.51);
float nook=contact(yard,vec2(-43.54,-89.92),vec2(1.1,1.075),.586);
float stow=sidingUse.y*contact(shed,vec2(.0),vec2(2.04,1.35),.712);
float shadeDock=max(0.,sidingUse.w-1.)*contact(yard,vec2(-35.9,-94.28),vec2(1.064,.87),.45);
float mouth=contact(yard,vec2(-54.1,-95.),vec2(.34,1.7),1.02);
float hollow=1.-smoothstep(-55.3,-53.37,yard.x);
float shadow=max(max(depot*.53,nearRail*(.43+.32*slat))*passState.x,.558*max(gantry,nook)*passState.y);
shadow=max(shadow,.6*max(stow,shadeDock));
vec2 oreCart=(yard-vec2(passState.z,-95.71))*vec2(1.28,1.93);
shadow=max(shadow,passState.x*max(0.,1.-dot(oreCart,oreCart))*.89);
clay*=mix(vec3(.30,.34,.43),mix(vec3(.91,.97,.94),vec3(1.),fade), 1.-hollow);
float sconce=passState.y*districtLight.z;
clay+=vec3(.286,.114,.017)*sconce*max(
    contact(berth,vec2(.0,1.83),vec2(.34,.09),.94),
    contact(yard,vec2(-43.54,-88.43),vec2(.37,.151),.916));
float warm=1.-smoothstep(.09,1.08,length((yard+vec2(57.6,94.9))*vec2(.33,.77)));
clay+=passState.x*(warm*vec3(.078,.039,.013)+mouth*vec3(.061,.026,.004));
clay*=1.-.14*mouth-.23*nearRail*(1.-n188)*passState.x;
diffuseColor.rgb=clay*(1.-shadow);
`;

// Model in world units. The material and draw calls are shared by all
// details in a batch and survive camera changes and mine improvements.
const rockColours = ['#41474c','#5b6264','#6c7270','#4d5254','#7d8074'];
const veinColours = ['#64483e','#885840','#9b6b46','#6e4841','#bd9368'];
function mineral(b,x,y,z,rx,ry,rz,seed,ore=false) {
  const tones=ore?veinColours:rockColours;
  const bottom=[],top=[];
  for(let i=0;i<6;i++) {
    const t=i*Math.PI/3+seed*3.13;
    const c=Math.cos(t)*rx,s=Math.sin(t)*rz;
    const r=.77+.24*Math.cos((i+seed)*4.21);
    bottom.push([x+r*c,y-ry*.25,z+r*s]);
    top.push([x+.69*r*c+rx*.16,y+ry*(.68+.21*Math.sin(t+seed)),z+.61*r*s]);
  }
  for(let i=0;i<6;i++) {
    const j=(i+1)%6;
    b.quad(bottom[i],bottom[j],top[j],top[i],tones[(seed+i)%5],.72+i*.065);
    b.face(top[i],top[j],[x+.09*rx,y+ry,z+.08*rz],tones[(seed+i+2)%5],1.22);
  }
}

export function seamAndScree(b) {
  // Fallen fragments stay on either side of the clear track.
  for(let i=0;i<38;i++) {
    const d=i%2?1:-1,r=.07+.18*(.5+.5*Math.sin(i*1.23));
    const x=-55.1-(i*.527%5.9);
    const z=-95+d*((d>0?1.18:1.35)+.115*Math.sin(i*3.35));
    mineral(b,x,.012,z,r*1.23,r*.92,r,i,i%5===0);
  }
  for(let i=0;i<12;i++)
    mineral(b,-60.72+.14*Math.cos(i),.031,-96.45+.276*i,.49,.16+.34*(1+Math.cos(i*3.6)),.42,i,i%5===0);
  for(let i=0;i<28;i++) {
    const k=i*Math.PI*.84;
    const x=-54.28+.08*i+Math.sin(k)*.16;
    const z=-95+(i%2===0?-1:1)*(1.81+Math.abs(Math.cos(k))*1.02);
    const r=.1+.18*(.5+.5*Math.cos(i*2.7));
    mineral(b,x,.03,z,r*1.35,r*.94,r,i,i%8===0);
    for(let j=0;j<5;j++) {
      const t=k+j*2.4;
      const a=x+.32*Math.sin(t),c=z+.26*Math.cos(t);
      b.face([a-.045,.04,c],[a+.026,.04,c+.033],[a+.105*Math.cos(t),.11+.17*r+.09*Math.sin(t),c+.092*Math.sin(t)],
        ['#71814e','#9a9d55','#677e53','#a7ae68','#81955c'][j]);
    }
  }
}

export function railDetails(b,rod) {
  // A low bronze shoe and a bolt at each timber joint, not flat paint.
  for(let row=0; row<3; row++) {
    const x=[-54.1,-56.8,-59.3][row];
    for(const side of [-1,1]) {
      const z=-95+side*(row?1.43:1.53);
      b.box(x+.138,2.53,z,.026,.34,.277,'#41494a');
      b.box(x+.148,2.695,z-side*.11,.044,.202,.43,'#505956');
      for(const y of [2.431,2.68]) rod(b,[x+.162,y,z],[x+.2,y,z],.034,.03,'#d7ad6e',6);
      b.box(x+.14,1.16,z,.032,.105,.27,'#695443');
      if(!row) {
        b.box(x+.148,1.32,z,.043,.19,.272,'#b99552');
        for(let i=0;i<3;i++) {
          const delta=(i-1)*.105;
          b.quad([x+.172,1.228,z+delta-.05],[x+.172,1.228,z+delta+.002],
            [x+.172,1.411,z+delta+.057],[x+.172,1.411,z+delta+.005],'#383832');
        }
      }
    }
    for(const side of [-1,1]) {
      const z=-95+side*1.1;
      rod(b,[x+.14,2.57,z],[x+.14,2.57,z-side*.076],.074,.072,'#333f43',6);
    }
  }
  for(let i=0;i<22;i++) {
    const x=-57.34+i*.418;
    for(const side of [-1,1]) {
      const z=-95.71+side*.252;
      b.box(x,.12,z,.114,.019,.192,'#393c39');
      b.box(x,.139,z+side*.075,.043,.039,.04,'#9b9180');
    }
    for(let j=0;j<3;j++) {
      const r=.026+.037*Math.abs(Math.cos(i*3.4+j));
      const z=-95.71+Math.sin(i*3.43+2.2*j)*.6;
      const a=[x+.128-r,.034,z-r],c=[x+.15+r,.034,z],d=[x+.121,.034,z+r],e=[x+.14,r*.73+.043,z-.019];
      const tone=j===0?'#5c5451':'#857969';
      b.face(a,c,e,tone);b.face(d,a,e,tone,.83);b.face(c,d,e,tone,.779);
    }
  }
  // Telegraph wire mounted clear of the track under the roof.
  for(let j=0;j<2;j++) {
    const from=j ? -56.8 : -54.1;
    for(let i=0;i<6;i++) {
      const at=t=>[from-2.65*t,2.36-.19*Math.sin(Math.PI*t),-96.29];
      rod(b,at(i/6),at((i+1)/6),.017,.017,'#252f2e',5);
    }
  }
}

export function braceGate(b) {
  // Planks span the future opening and are dismantled during the build.
  for(const z of [-96.23,-93.77]) {
    b.box(-54.05,.82,z,.205,1.63,.18,'#714931');
    b.box(-54.05,1.61,z,.232,.085,.202,'#c79854');
    b.box(-54.05,.19,z,.253,.34,.238,'#3e4d4e');
  }
  for(let i=0;i<3;i++) {
    const y=.38+i*.46;
    b.box(-53.918,y,-95,.121,.254,2.96,i===1?'#8f5b39':'#99663f');
    for(let j=0;j<10;j++) {
      const z=-96.38+j*.28;
      b.quad([-53.853,y-.101,z],[-53.853,y-.101,z+.116],[-53.853,y+.101,z+.239],[-53.853,y+.101,z+.123],
        i===2?'#fcc251':'#705243');
    }
  }
  // The rockfall is deep enough to obscure the operating face. Rest the
  // smaller fragments on a solid wedge so none float in the opening.
  for(let i=0;i<5;i++) {
    const z=-96.22+i*.607;
    mineral(b,-55.127,.017,z,.912,1.23+.57*Math.sin(.84*i),.812,i);
    mineral(b,-55.97,.012,z,1.085,1.85+.975*Math.sin(.79*i),.845,i+7);
    mineral(b,-54.619,.011,z,.504,.72+.18*Math.sin(i),.576,i+3);
  }
  for(const s of [-1,1]) {
    const diagonal=(h,width)=>[-53.817+.167*(s===1),h,-95+s*(h-.97)*1.32+width];
    b.quad(diagonal(.136,-.14),diagonal(.136,.14),diagonal(1.81,.14),diagonal(1.81,-.14),'#b28552');
    for(const y of [.374,1.318]) {
      const [x,h,z]=diagonal(y,0);
      b.box(x+.02,h,z,.064,.057,.063,'#403c38');
    }
  }
  // An enamel warning triangle reads from the road in either language.
  const mark=(x,y,r,c)=>b.face([x,y+r,-95],[x,y-r,-95-r*1.18],[x,y-r,-95+r*1.18],c);
  mark(-53.595,1.01,.471,'#423633');
  mark(-53.588,.989,.363,'#eeb444');
  b.box(-53.563,.996,-95,.067,.273,.077,'#422f29');
  b.box(-53.563,.771,-95,.068,.084,.085,'#422f29');
  return b.mesh("Stone Pass · boarded entrance and survey stakes");
}

// Exchange the pick for a compact air hammer as soon as the first
// shipyard drill kit is bought. Each upgrade adds a visible brass sleeve.
export function passPick(b,rod,level=0) {
  if(level>0) {
    const steel="#496064",bronze="#ca944d",yellow="#c77c29",rubber="#322d2c";
    const turn=(u,v,r,t,col,n=8)=>rod(b,[0,u,0],[0,v,0],r,t,col,n);
    turn(-.146,.146,.039,.037,rubber);
    // Transverse hand grips behind the hot cylinder. These locations
    // are shared with braceHammer below.
    rod(b,[0,0,-.208],[0,0,.208],.024,.024,steel);
    for(const side of [-1,1]) {
      rod(b,[0,0,side*.067],[0,0,side*.215],.038,.036,rubber);
      rod(b,[0,0,side*.21],[0,0,side*.227],.04,.039,bronze);
      rod(b,[0,0,side*.081],[0,.122,side*.06],.02,.024,bronze,5);
    }
    b.box(0,.172,0,.196,.181,.18,yellow);
    b.box(0,.276,0,.134,.04,.143,steel);
    b.box(0,-.153,0,.163,.096,.134,steel);
    for(const s of [-1,1]) {
      b.box(s*.085,.132,.093,.019,.132,.031,bronze);
      rod(b,[s*.066,-.139,0],[s*.17,.142,.006],.017,.024,rubber,5);
    }
    turn(.296,.513,.083,.073,steel);
    for(let i=0;i<level;i++) turn(.315+i*.064,.349+i*.064,.091,.088,bronze);
    turn(.509,.564,.065,.037,"#84887b");
    turn(.564,.745,.03,.004,"#c0c3ab",6);
    b.box(0,.165,-.095,.138,.101,.022,steel);
    for(let i=0;i<3;i++) b.box(0,.13+i*.033,-.112,.105,.015,.013,rubber);
    const tool=b.mesh("Stone Pass · brass-sleeved power hammer "+level);
    tool.castShadow=tool.visible=false;
    return tool;
  }
  // Local +Y along the haft. Origin sits in the middle of the right fist.
  rod(b,[0,-.214,0],[0,.572,0],.024,.033,'#b57841',8);
  rod(b,[0,-.135,0],[0,.112,0],.027,.031,'#513a2b',8);
  rod(b,[0,.432,0],[0,.523,0],.036,.039,'#ddb56e',8);
  b.box(0,.543,0,.117,.102,.107,'#455158');
  for(const side of [-1,1]) {
    rod(b,[0,.54,0],[side*.164,.514,0],.064,.042,'#697c83',6);
    rod(b,[side*.164,.514,0],[side*.291,.439,0],.043,.005,'#bdc9c7',6);
  }
  const mesh=b.mesh("Stone Pass · ranger’s iron pick");
  mesh.castShadow=false;
  mesh.visible=false;
  return mesh;
}

export function fitHammer(b,rod,level) {
  const brass="#d6aa5e",black="#45413a",teal="#375456";
  // A pair of oil accumulators beside the driven ram.
  for(const side of [-1,1]) {
    const dz=.253*side;
    rod(b,[.042,.565,dz],[.042,1.15,dz],.077,.074,teal);
    rod(b,[.042,.536,dz],[.042,.62,dz],.098,.097,brass);
    rod(b,[.042,1.125,dz],[.042,1.224,dz],.083,.076,black);
    rod(b,[.042,1.224,dz],[.042,1.393,0],.025,.023,brass,5);
  }
  rod(b,[0,1.167,0],[0,1.784,0],.137,.11,teal,10);
  rod(b,[0,1.781,0],[0,1.834,0],.164,.144,black);
  b.box(.172,1.021,0,.15,.29,.418,teal);
  for(let i=0;i<level;i++) {
    const a=1.276+i*.155;
    rod(b,[0,a,0],[0,a+.106,0],.156,.159,brass,10);
    b.box(.25,.919+i*.096,0,.032,.049,.289,brass);
  }
}

function forearms(actor,makeArms) {
  const rig=actor.char,arms=makeArms(rig);
  if(!arms) return;
  const links=[arms.right.upper,arms.right.lower,arms.left.upper,arms.left.lower];
  const original=links.map(joint=>joint.quaternion.clone());
  return {
    rig,arms,applied:false,
    release() {
      if(!this.applied) return;
      for(let i=0;i<4;i++) links[i].quaternion.copy(original[i]);
      this.applied=false;
    },
    place(tool,solve) {
      for(let i=0;i<4;i++) original[i].copy(links[i].quaternion);
      tool.updateWorldMatrix(true,false);
      for(let side=-1;side<=1;side+=2) {
        const p=arms.target.set(0,0,.14*side).applyMatrix4(tool.matrixWorld);
        const hand=side===1?arms.left:arms.right;
        solve(arms,hand,p.x,p.y,p.z);
      }
      this.applied=true;
    }
  };
}

function braceHammer(actor,tool,aim,swing,state,t,elapsed,makeArms,solve) {
  if(actor.minerGrip?.rig!==actor.char) actor.minerGrip=forearms(actor,makeArms);
  const grip=actor.minerGrip;
  if(!grip) return;
  const weight=ease(t*5)*ease((1-t)*5);
  const drive=ease((t-.19)/.31)*(1-ease((t-.76)/.21));
  const push=drive*Math.sin(elapsed*93)*.015;
  const angle=mix(actor.char.body.rotation.y,aim,ease(t*3));
  const dist=Math.hypot(swing.x-state.x,swing.z-state.z);
  const extension=Math.max(.19,Math.min(.367,dist-.689));
  const reach=.216*(1-drive)+extension*drive+push;
  const y=.744+.043*drive-.105*(1-weight)+push*.25;
  tool.position.set(state.x+Math.sin(angle)*reach,y,state.z+Math.cos(angle)*reach);
  tool.rotation.set(Math.PI/2+.24*(1-drive)-push,angle,0,"YXZ");
  tool.rotateY(Math.PI/2);
  tool.scale.setScalar(.69+.31*weight);
  tool.visible=weight>.01;
  if(tool.visible) grip.place(tool,solve);
}

export function posePick(view,actor,state,elapsed,quiet,makeArms,solve) {
  const pick=view.pick;
  pick.visible=false;
  const swing=view.swing;
  if (!swing) return;
  const hero=actor.char;
  if (!hero || elapsed>.78 || state.speed>.72 || state.down) {
    view.swing=null;
    return;
  }
  if (quiet) return;
  if (swing.owner!==hero) {
    swing.owner=hero;
    swing.fist=hero.skinMesh?.skeleton.bones.find(b=>b.name==="FistR");
  }
  if (!swing.fist) return;
  swing.fist.getWorldPosition(pick.position);
  const t=elapsed/.78;
  const aim=Math.atan2(swing.x-state.x,swing.z-state.z);
  const power=ease((t-.05)/.33);
  const fall=ease((t-.38)/.245);
  const tail=ease((t-.63)/.37);
  if(swing.level && makeArms && solve)
    return braceHammer(actor,pick,aim,swing,state,t,elapsed,makeArms,solve);
  const yaw=aim+.35*power-.38*fall;
  const tilt=.49+1.23*power-1.94*fall+.6*tail;
  pick.rotation.set(Math.PI/2-tilt,yaw,0,"YXZ");
  pick.rotateY(Math.PI/2);
  pick.scale.setScalar(Math.min(1,t*8,(1-t)*8));
  pick.visible=true;
}

// The same easing function drives the wagon and its tracking shot.
export function followOreCart(shot,target,travel,aspect) {
  const turn=ease((travel-.39)/.56);
  const dock=ease((travel-.85)/.15);
  shot.centered=true;
  shot.yaw=1.27-.88*turn;
  shot.pitch=18+12*turn;
  shot.distP=3.92+1.36*turn+.77*dock;
  shot.distL=3.24+.64*turn+.66*dock;
  shot.lookY=.589;
  target.x=-57.1+8.6*travel+.32*dock;
  target.z=-95.71-.29*dock;
  // Look slightly down the line at very tall aspect ratios. The lens
  // stays inside the opening even on the way back under the lintel.
  if(aspect<.49) shot.yaw+=(.49-aspect)*.64*(1-turn);
}
export const foundry={x:-46.48,z:-98.45};
export function followCasting(shot,target,fraction,calm,site=foundry) {
  shot.centered=true;
  shot.yaw=.59-(calm?0:.35*ease(fraction));
  shot.pitch=27;
  shot.distP=7.21;
  shot.distL=5.59;
  shot.lookY=.93;
  target.x=site.x+.12;
  target.z=site.z+.17;
}
export function heatPhase(fraction) {
  const rise=ease((fraction-.05)/.23),fall=ease((fraction-.61)/.19);
  const pour=ease((fraction-.2)/.08)*(1-ease((fraction-.58)/.09));
  return {tilt:rise-fall,pour,fill:ease((fraction-.24)/.42),
    heat:ease((fraction-.24)/.04)*(1-ease((fraction-.63)/.32))};
}


// One detail batch for a cabin, cut relative to the four walls. Window
// casements sit in front of the glazing so their crossbars show at night.
export function cabinTrim(b,x,z,w,d,seed,rod) {
  const feet=w*.5,side=d*.5;
  const iron="#45504e",brass="#d7a458",oiled="#563b2a",reed="#bf955e";
  const red="#79452f",door=seed?["#546864","#617573"]:["#864d2b","#945432"];
  const wall=seed?"#663d2a":"#725039";
  const front=z+side,back=z-side;
  const skirt=w*.54+.17,peak=2.79;
  const ridge="#263f3d";
  // Tapered foundation stones and a ventilated sill.
  const row=Math.ceil(w/.415);
  for(let j=0;j<row;j++){
    for(const sign of [-1,1]){
      b.box(x+(j-(row-1)*.5)*(w+.27)/row,.143,z+sign*(side+.093),(w+.24)/row-.018,
        .177+.028*((j+seed)%3),.151,["#77796b","#616762","#908471"][(j+seed)%3]);
    }
  }
  for(const s of [-1,1]){
    const u=x+s*(feet+.046),v=z+s*side;
    b.box(u,1.974,z,.186,.131,d+.215,wall);
    b.box(x,.324,v+s*.079,w+.26,.093,.084,oiled);
    b.box(x,2.025,v+s*.078,w+.266,.157,.133,wall);
    for(const t of [-1,1]) {
      const px=x+t*(feet-.028);
      b.box(px,1.161,v+s*.094,.137,1.869,.146,wall);
      for(const y of [.42,1.865]) b.box(px,y,v+s*.098,.149,.104,.166,iron);
      const e=z+s*(side+.171);
      const a=[x,peak+.012,e],m=[x+t*skirt,2.098,e];
      const c=[m[0],m[1]-.143,e],f=[x,peak-.138,e];
      b.quad(a,m,c,f,wall);
      b.quad(m,[m[0],m[1],e-s*.075],[m[0],m[1]-.143,e-s*.075],c,oiled);
      b.quad([a[0],a[1],e-s*.153],a,m,[m[0],m[1],e-s*.153],ridge);
    }
    const u2=x+s*skirt;
    b.box(u2,2.053,z,.067,.105,d+.376,ridge);
    b.box(x+s*(feet+.015),.343,z,.185,.07,d+.158,wall);
    for(let t=-2;t<=2;t++) {
      rod(b,[u,1.882,z+t*d*.216],[u2,2.047,z+t*d*.216],.048,.055,oiled,4);
    }
    // Batten seams cast a thin line without duplicated roof sheets.
    for(let j=-3;j<=3;j++){
      const at=z+(d+.34)*j/8;
      rod(b,[x,peak+.009,at],[u2,2.094,at],.017,.019,seed?"#526f72":"#789083",4);
    }
  }
  b.box(x,2.799,z,.16,.09,d+.456,seed?"#3c5356":"#364e49");
  // Vent, stone cap, rain shield and stove flash.
  const sx=x+w*.31,sz=z-d*.23;
  for(const shade of [-1,1]){
    for(let i=0;i<5;i++) b.box(sx,2.59+i*.125,sz+.175*shade,.372,.015,.019,"#86644c");
    b.box(sx+.13*shade,3.31,sz,.056,.244,.238,iron);
  }
  b.box(sx,3.422,sz,.51,.065,.488,ridge);
  b.box(sx,3.107,sz,.423,.063,.396,iron);
  b.box(sx,2.476,sz,.468,.106,.46,iron,-.41);
  // Rear drying rack under the eave.
  b.box(x,1.684,back-.131,w*.73,.085,.172,oiled);
  for(let i=-1;i<=1;i++){
    const u=x+i*w*.216;
    b.box(u,1.62,back-.219,.045,.172,.047,iron);
    if(i!==1) {
      const hue=i===0?"#9e7957":"#495f5a";
      b.box(u,1.185,back-.224,w*.157,.764,.065,hue,.052);
      b.box(u,1.47,back-.22,w*.219,.182,.08,hue);
      b.box(u,.875,back-.263,w*.154,.045,.03,reed,.051);
    } else {
      rod(b,[u-.124,.416,back-.271],[u+.074,1.627,back-.242],.037,.029,reed,5);
      b.box(u-.144,.447,back-.252,.23,.297,.057,iron,-.089);
    }
  }
  const oak=front+.122;
  for(let i=-2;i<=2;i++) b.box(x+i*.099,1.103,oak,.095,1.47,.035,door[(i+2)%2]);
  for(const t of [-1,1]) {
    b.box(x+t*.29,1.079,front+.121,.087,1.604,.119,oiled);
    b.box(x,1.09+t*.573,front+.154,.49,.076,.051,t===1?red:oiled);
    b.box(x-.18,1.09+t*.573,front+.19,.162,.04,.019,iron);
    b.box(x-.18,1.09+t*.573,front+.204,.024,.024,.014,brass);
  }
  b.box(x,1.931,front+.12,.788,.133,.167,wall);
  b.box(x,.311,front+.195,.789,.095,.351,wall);
  b.box(x,.216,front+.39,.886,.092,.259,reed);
  b.box(x,.126,front+.631,.982,.103,.22,"#837861");
  b.box(x+.16,1.09,front+.171,.081,.152,.036,iron);
  rod(b,[x+.137,1.115,front+.212],[x+.223,1.115,front+.212],.024,.023,brass,7);

  const gap=seed?.73:.84;
  for(const sign of [-1,1]){
    const tx=x+gap*sign;
    for(const s of [-1,1]) {
      b.box(tx+.256*s,1.457,front+.131,.044,.528,.073,wall);
      b.box(tx,1.45+.249*s,front+.14,.624,.059,.118,oiled);
    }
    b.box(tx,1.189,front+.18,.677,.072,.198,reed);
    b.box(tx,1.745,front+.139,.59,.048,.129,reed);
    b.box(tx,1.449,front+.173,.033,.431,.024,wall);
    b.box(tx,1.449,front+.174,.459,.025,.024,wall);
    if(!seed){
      const u=tx+sign*.396;
      for(const s of [-1,1]) {
        b.box(u+s*.057,1.45,front+.134,.106,.475,.049,door[0]);
        b.box(u,1.45+s*.155,front+.162,.211,.037,.021,iron);
      }
    }
    // Side lights catch highlights from the mine road and the river.
    const u=x+sign*feet;
    b.box(u+sign*.081,1.277,z,.087,.713,.869,wall);
    b.box(u+sign*.142,1.284,z,.045,.568,.766,reed);
    b.box(u+sign*.174,1.288,z,.027,.484,.674,seed?"#5b8384":"#456765");
    b.box(u+sign*.212,1.286,z,.046,.486,.041,wall);
    b.box(u+sign*.212,1.286,z,.044,.038,.716,wall);
    b.box(u+sign*.198,.963,z,.23,.087,.978,reed);
    b.box(u+sign*.152,1.638,z,.221,.092,.979,oiled);
    for (const e of [-1,1]) {
      b.box(u+sign*.187,1.472,z+e*.17,.014,.032,.17,"#a5b5a0");
      b.box(u+sign*.131,1.266,z+e*.512,.123,.614,.207,seed?"#5b675b":"#395751");
      for(const j of [-1,1]) b.box(u+sign*.203,1.266+j*.158,z+e*.512,.033,.062,.226,iron);
    }
  }
  return b;
}


// Loading doors and a tool bench face the siding. The upper slit, rivets,
// boards and corner fittings are part of the existing warehouse batch.
export function loadingDoors(b,x,z,w,d,rod) {
  const rear=z-d*.5,front=z+d*.5;
  const wall="#7e563a",timber="#ad8050",dark="#4b372a",iron="#435054",brass="#d2954f",moss="#415b56";
  const board=["#805631","#845c39","#986645","#895f3e","#9d7043"];
  for(const sign of [-1,1]){
    const u=x+sign*(w*.5+.02);
    b.box(u,1.12,z,.069,1.762,d-.009,dark);
    for(const k of [-1,1]){
      b.box(u,1.183,z+k*(d*.5-.047),.145,1.956,.153,wall);
      b.box(u,.387,z+k*(d*.5-.047),.166,.137,.178,iron);
      b.box(u,1.85,z+k*(d*.5-.047),.166,.1,.178,iron);
    }
    b.box(u,1.24,z,.194,.671,1.097,wall);
    b.box(u+.111*sign,1.24,z,.052,.567,.962,timber);
    b.box(u+.145*sign,1.24,z,.037,.474,.892,"#45646b");
    for(const k of [-1,1]){
      b.box(u+.18*sign,1.24,z+k*.169,.057,.519,.049,dark);
      b.box(u+.15*sign,1.24+k*.307,z,.154,.061,1.104,wall);
      b.box(u+.194*sign,1.399,z+k*.315,.025,.044,.164,"#a2b3a6");
    }
    b.box(u+.185*sign,1.232,z,.041,.032,.928,dark);
    b.box(u+.152*sign,.875,z,.228,.07,1.161,timber);
    // Strap the outer uprights to the top plate.
    const right=x+sign*1.833;
    b.box(right,1.106,rear-.066,.188,1.83,.127,wall);
    for(const y of [.376,1.889]) b.box(right,y,rear-.114,.216,.122,.071,iron);
  }
  const doors=(v,sign,open,half)=>{
    const y=open?1.007:1.054;
    const posts=half*2;
    const height=open?1.362:1.674;
    const pair=["#3d4f46","#576c5e"];
    const lip=v+sign*.182;
    b.box(x,y,v+sign*.02,2*half+.127,height+.151,.104,dark);
    b.box(x,y+height*.51+.09,v+sign*.079,posts+.34,.091,.15,iron);
    for(let k=0;k<10;k++) {
      const u=x+(k-4.5)*half*.198+(k<5?-.013:.013);
      b.box(u,y,v+sign*.103,half*.188,height-.052,.073,
        open?board[(k+1)%5]:pair[Math.floor(k/5)]);
    }
    for(const side of [-1,1]){
      const mid=x+side*half*.5;
      for(const t of [-1,1]) {
        const u=mid+t*half*.416;
        b.box(u,y,lip,.061,height-.031,.049,wall);
        b.box(mid,y+t*(height*.5-.087),lip,half*.923,.093,.068,timber);
      }
      rod(b,[x+side*half*.932,y+height*.5-.11,lip],[x+side*.085,y-height*.5+.11,lip],.047,.049,timber,4);
      b.box(x+side*.118,y,lip+sign*.047,.108,.237,.036,iron);
      b.box(x+side*.102,y,lip+sign*.072,.028,.156,.029,brass);
      for(const dx of [.127,.816]){
        const u=x+side*half*dx;
        b.box(u,y+height*.5+.066,v+sign*.164,.083,.209,.049,iron);
        b.box(u,y+height*.5+.117,v+sign*.197,.061,.062,.036,brass);
      }
    }
  };
  doors(rear,-1,false,1.098);
  doors(front,1,true,.718);
  for(const s of [-1,1]) {
    for(let j=0;j<3;j++)b.box(x+1.45*s,1.508+j*.118,rear-.073,.438,.091,.061,moss);
    b.box(x+1.45*s,1.879,rear-.095,.594,.069,.119,wall);
    b.box(x+s*1.411,1.046,front+.119,.731,.089,.145,timber);
  }
  b.box(x,2.309,rear-.067,.644,.286,.09,dark);
  for(let k=-1;k<=1;k++) b.box(x,2.309+k*.091,rear-.115,.567,.041,.099,timber);
}

// Seeded clusters on the uphill side of the track. Keep the rails, the
// freight entrance and the path along the station side clear of debris.
export function shoulderArt(b){
  let seed=87926;
  const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function scree(x,z,y,r,i) {
    const c=i%3===0?"#868578":i%5===0?"#8f795f":"#6c7169";
    const ring=[];
    for(let j=0;j<5;j++) {
      const a=1.256637*j+i;
      ring.push([x+r*Math.cos(a),y-.024,z+r*(.76+.14*noise())*Math.sin(a)]);
    }
    const cap=[x+.29*r,y+.74*r,z+.231*r];
    for(let j=0;j<5;j++) b.face(ring[j],cap,ring[(j+1)%5],c,.72+.517*noise());
  }
  function sedge(x,z,y,scale,kind) {
    for(let j=0;j<9;j++){
      const a=j*2.4+x+z+noise()*.862,h=(.119+noise()*.254)*scale;
      const r=(noise()*.136+.04)*scale,u=x+Math.cos(a)*r,v=z+Math.sin(a)*r;
      const t=Math.cos(a)*h*.592,s=Math.sin(a)*h*.592;
      const p=[u-.13*s,y-.019,v+.13*t],q=[u+.13*s,y-.019,v-.13*t],top=[u+t,h+y,v+s];
      const green=["#8f8b40","#788441","#596c3b","#868244","#979652"][j%5];
      b.face(p,q,top,green);
      const k=b.cs.length;
      for(let i=k-9;i<k;i++)b.cs[i]*=i<k-3?.554:1.42;
    }
    if(!kind)return;
    const col=kind===1?"#dbab58":"#b9a2c9",h=.364*scale;
    for(let j=0;j<3;j++){
      const u=x+.089*Math.sin(j*2.1),v=z+.133*Math.cos(j*2.1),t=h*(.96+j*.09);
      b.face([u-.018,y,v],[u+.018,y,v],[u+.034,t+y,v-.051],"#567333");
      b.face([u-.032,t+y-.015,v-.051],[u+.083,t+y+.005,v-.101],[u+.027,t+y+.023,v+.017],col);
      b.face([u-.006,t+y-.034,v-.032],[u+.061,t+y+.057,v-.025],[u+.026,t+y-.011,v-.084],col);
    }
  }
  for(let j=0;j<22;j++){
    const x=-51.44+j*.843+noise()*.472,z=-107.56-Math.sin(j*.67)*.738+.427*noise();
    const r=(.068+.33*Math.pow(noise(),2.26));
    if(j%3!==0)mineral(b,x,.009,z,r*1.244,r*.98,r,j);
    for(let i=0;i<7;i++) {
      scree(x+noise()*.983-.473,z+noise()*.614-.27,.017,.04+.111*noise(),i+j);
      sedge(x+noise()*.854-.432,z+noise()*.934-.484,.015,.684+noise()*.445,i===0?1+j%2:0);
    }
    for(let i=0;i<4;i++)scree(x-.37+noise()*.873,-103.42-noise()*.228,.018,.06+noise()*.101,j+i);
  }
  for(const [x,z,n] of [[-43.78,-88.41,5],[-43.86,-92.94,6],[-50.71,-88.63,16],[-51.7,-92.48,6],
    [-35.56,-99.74,9],[-33.37,-93.455,9],[-33.51,-96.53,6],[-41.683,-99.769,5],[-36.733,-97.437,7]]){
    for(let j=0;j<n;j++)sedge(x+noise()*.57-.285,z+noise()*.817-.405,.031,.639+.481*noise(),j%5===0?1+j%2:0);
  }
  return b;
}
