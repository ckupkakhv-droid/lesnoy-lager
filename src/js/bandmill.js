// Equipment in the valley and close-up view use the same saw, feed
// and order clock. X is the feed direction. The band runs in the YZ
// plane on two equal drums and crosses the log once, along its length.
import {litGlass} from "./districts.js";

export const band=Object.freeze({r:.251,z:-.232,lower:.349,upper:1.482,guide:1.079});
const iron="#36494b",teal="#21635a",mint="#538577",blade="#e1e3cc",brass="#d6a558";
const shadow="#233333",plum="#713527",scarlet="#be4930",ash="#97704e",steel="#92a8a5",coal="#19272a";
const tau=Math.PI*2;
const face=(b,x,h,z,r,t,col,sides=12)=>{
  const at=(u,i)=>[u,h+Math.sin(i*tau/sides)*r,z+Math.cos(i*tau/sides)*r];
  for(let i=0;i<sides;i++) {
    b.quad(at(x,i),at(x+t,i),at(x+t,i+1),at(x,i+1),col,.819);
    b.face([x+t,h,z],at(x+t,i+1),at(x+t,i),col);
    b.face([x,h,z],at(x,i),at(x,i+1),col,.768);
  }
};
export function drumSpeed(level) {
  return 17*(level===3?1.27:level===2?1.15:1);
}
export function bandPose(phase,out={}) {
  out.angle=-phase;
  out.piston=.039*Math.cos(out.angle);
  out.crank=.039*Math.sin(out.angle);
  return out;
}
function drum(b,level) {
  const pos=(x,r,i)=>[x,Math.sin(i*tau/20)*r,Math.cos(i*tau/20)*r];
  const rim=level===3?scarlet:teal;
  for(let i=0;i<20;i++) {
    const j=i+1;
    b.quad(pos(-.07,band.r,i),pos(.07,band.r,i),pos(.07,band.r,j),pos(-.07,band.r,j),steel);
    b.quad(pos(-.066,.193,i),pos(-.066,.193,j),pos(.066,.193,j),pos(.066,.193,i),iron);
    for(const s of [-1,1]) {
      const x=.067*s;
      b.quad(pos(x,.193,i),pos(x,band.r,i),pos(x,band.r,j),pos(x,.193,j),rim);
      b.quad(pos(x*1.03,.22,i),pos(x*1.03,.229,i),pos(x*1.03,.229,j),pos(x*1.03,.22,j),brass);
    }
    if(i%4===0) {
      const a=i-.44,d=i+.44;
      for(const x of [-.04,.04]) b.quad(pos(x,.053,a-.9),pos(x,.2,a),pos(x,.2,d),pos(x,.053,d+.9),mint);
      b.quad(pos(-.04,.053,a-.9),pos(-.04,.2,a),pos(.04,.2,a),pos(.04,.053,a-.9),iron);
      b.quad(pos(-.04,.053,d+.9),pos(.04,.053,d+.9),pos(.04,.2,d),pos(-.04,.2,d),iron);
      const [,y,z]=pos(0,.204,i);
      face(b,.07,y,z,.011,.014,blade,5);
    }
  }
  face(b,-.094,0,0,.074,.198,iron);
  face(b,.105,0,0,.055,.024,brass);
  face(b,.129,0,0,.038,.026,steel,6);
}
function bridge(b,rod,level) {
  const tone=level===3?scarlet:teal;
  const {upper,lower,z,r,guide}=band;
  b.box(-.135,.098,-.531,.556,.142,.578,shadow);
  b.box(-.186,.911,-.609,.201,1.599,.157,tone);
  b.box(-.186,.858,-.515,.16,1.27,.044,iron);
  b.box(-.08,.39,-.636,.017,.32,.052,brass);
  for(const y of [lower,upper]) {
    b.box(-.206,y,-.429,.165,.149,.545,tone);
    b.box(-.206,y+.028,-.426,.182,.047,.515,level===3?brass:mint);
    face(b,-.311,y,z,.097,.238,iron,10);
    face(b,-.34,y,z,.051,.041,brass,6);
    // Hood with a raised coloured trim over the pulley.
    const tip=y===upper?1:-1;
    const at=(x,arc,rad)=>[x,y+tip*rad*Math.sin(arc),z+rad*Math.cos(arc)];
    for(let i=0;i<10;i++) {
      const a=.289+i*.288,c=a+.288;
      b.quad(at(-.143,a,.289),at(-.143,c,.289),at(.128,c,.289),at(.128,a,.289),tone);
      b.quad(at(.128,a,.242),at(.128,a,.29),at(.128,c,.29),at(.128,c,.242),level===3?brass:mint);
      b.quad(at(-.145,a,.251),at(-.145,c,.251),at(-.145,c,.289),at(-.145,a,.289),iron);
    }
  }
  // Common areas of the saw line are clear of the blade return run.
  b.box(0,(upper+lower)*.5,z-r,.051,upper-lower,.006,"#485e60");
  b.box(0,(upper+lower)*.5,z+r,.048,upper-lower,.008,steel);
  b.box(.023,(upper+lower)*.5,z+r,.005,upper-lower,.009,blade);
  for(let i=0;i<19;i++) {
    const y=.506+i*.04;
    b.face([.023,y,.024],[.043,y-.026,.024],[.023,y-.027,.024],blade);
  }
  b.box(-.16,guide+.047,-.286,.129,.113,.723,iron);
  b.box(-.076,guide+.047,.028,.228,.091,.092,tone);
  b.box(.019,guide+.047,.022,.111,.066,.136,brass);
  b.box(-.143,1.195,-.202,.086,.055,.202,mint);
  b.box(-.14,1.205,-.211,.042,.163,.042,steel);
  rod(b,[-.14,1.258,-.211],[-.14,1.282,-.211],.073,.073,scarlet,8);
  b.box(-.129,.55,-.481,.32,.071,.061,iron);
  for(const x of [-.202,.015,.254]) {
    b.box(x,.146,-.694,.105,.055,.17,tone);
    rod(b,[x,.173,-.72],[x,.194,-.72],.024,.024,steel,6);
  }
  // Guard and drive casing under the chain table.
  b.box(.132,.376,-.286,.169,.341,.471,tone);
  b.box(.142,.424,-.032,.186,.228,.045,iron);
  for(let i=0;i<4;i++) b.box(.142,.346+.043*i,-.002,.137,.016,.018,steel);
  for(const side of [-1,1]) {
    const x=side*.16;
    b.box(x,.556,.003,.13,.073,.465,iron);
    b.box(x,.619,.098,.091,.067,.219,brass);
  }
  if(level>1) {
    // Brass tensioner and pressure guides at the infeed.
    rod(b,[.139,.249,-.628],[.139,1.335,-.628],.073,.07,brass,8);
    rod(b,[.139,1.316,-.628],[.139,1.493,-.628],.039,.039,steel,7);
    for(const y of [.35,.611,1.302,1.48]) b.box(.049,y,-.63,.336,.043,.202,iron);
    for(const x of [.485,.767]) {
      b.box(x,.907,-.265,.088,.511,.086,teal);
      b.box(x,1.128,-.149,.08,.105,.27,brass);
      b.box(x,1.067,-.079,.054,.096,.069,iron);
      rod(b,[x,1.083,-.183],[x,1.083,.112],.053,.053,steel,10);
      rod(b,[x,1.083,.111],[x,1.083,.144],.035,.035,iron,7);
    }
  }
  if(level>2) {
    // Visible oil pump, pressure dial and an inspection lamp.
    b.box(-.63,.458,-.123,.352,.21,.304,teal);
    b.box(-.63,.428,.12,.343,.332,.168,iron);
    for(const x of [-.751,-.51]) {
      b.box(x,.441,.281,.048,.29,.157,brass);
      b.box(x,.316,.311,.083,.045,.112,tone);
    }
    rod(b,[-.63,.445,.187],[-.63,.445,.246],.149,.149,brass,15);
    rod(b,[-.63,.445,.24],[-.63,.445,.259],.128,.128,"#ede0ba",15);
    for(let i=0;i<7;i++) {
      const a=i*.56-.136;
      b.box(-.63+.098*Math.cos(a),.445+.098*Math.sin(a),.263,.012,.033,.006,i===0?scarlet:iron,a-1.57);
    }
    b.box(-.598,.477,.27,.112,.014,.006,scarlet,.804);
    rod(b,[-.63,.445,.266],[-.63,.445,.28],.021,.021,iron,7);
    rod(b,[-.254,1.286,-.63],[-.552,1.6,-.402],.021,.021,iron,5);
    rod(b,[-.552,1.6,-.402],[-.71,1.6,-.19],.021,.021,brass,5);
    rod(b,[-.71,1.555,-.19],[-.71,1.61,-.19],.068,.022,iron,8);
    rod(b,[-.71,1.506,-.19],[-.71,1.555,-.19],.107,.068,teal,9);
    rod(b,[-.71,1.491,-.19],[-.71,1.51,-.19],.112,.108,brass,9);
  }
}


// The surface shader uses the same small noise map as the forest floor.
// Reflected edge colour is an approximation, without a cubemap or extra pass.
function enamel(mesh,field) {
  const mat=mesh.material;
  const prior=mat.onBeforeCompile,key=mat.customProgramCacheKey();
  mat.customProgramCacheKey=()=>key+":bandsaw-v1";
  mat.onBeforeCompile=function(s,r) {
    prior.call(this,s,r);
    s.uniforms.sawNoise=field;
    s.vertexShader="varying vec3 vMetal;\n"+s.vertexShader.replace(
      "#include <begin_vertex>",`#include <begin_vertex>
      vMetal=position;`);
    s.fragmentShader=`uniform sampler2D sawNoise;
      varying vec3 vMetal;
    `+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 uvStock=vec2(vMetal.x-.826*vMetal.z,vMetal.y+.156*vMetal.x+.062*vMetal.z);
      float streak=texture2D(sawNoise,uvStock*vec2(.21,1.303)).g-.5;
      float fleck=texture2D(sawNoise,uvStock*.688).r-.5;
      diffuseColor.rgb*=1.+.242*fleck+.227*streak;
    `).replace("#include <opaque_fragment>",`
      vec3 eyeRay=normalize(vViewPosition);
      vec3 ray=reflect(-eyeRay,normal)*mat3(viewMatrix);
      float edge=1.-abs(dot(eyeRay,normal));
      float hit=smoothstep(.916,.998,dot(ray,normalize(vec3(.32,.68,.754))));
      float castValue=smoothstep(-.05,.65,ray.y);
      outgoingLight+=vec3(.195,.244,.248)*(.376*edge*edge+.223*castValue)+vec3(.677,.419,.173)*hit;
      #include <opaque_fragment>
    `);
  };
  return mesh;
}
export function attachBandMill(m,level,stage,Q) {
  if(!level || m.band?.level===level) return;
  const {Batch,Group,rod}=Q;
  const field=stage.campGround238.districts.districtNoise;
  const lamp=stage.campGround238.material.userData.rangerLight;
  if(!m.band) {
    m.wheel.visible=false;
    m.bench.geometry.setDrawRange(0,m.frameCount);
    m.band={root:new Group(),pose:{}};
    m.band.root.name="Live band saw";
    m.rig.add(m.band.root);
  }
  const line=m.band;
  for(const mesh of line.root.children) {
    if(mesh!==line.lower) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
  }
  line.root.clear();
  line.level=level;
  const top=new Batch(),body=new Batch();
  bridge(body,rod,level);
  const mark=body.ps.length/3;
  if(level>2) rod(body,[-.71,1.476,-.19],[-.71,1.492,-.19],.078,.087,"#ffe7a4",9);
  let frame=body.mesh("Iron frame and band guides");
  if(level>2) frame=litGlass(frame,lamp,i=>i>=mark?1.612:0);
  enamel(frame,field);
  drum(top,level);
  line.upper=enamel(top.mesh("Drive pulley and spokes"),field);
  line.lower=line.upper.clone();
  line.lower.name="Return pulley";
  line.upper.position.set(0,band.upper,band.z);
  line.lower.position.set(0,band.lower,band.z);
  line.root.add(frame,line.upper,line.lower);
  if(level>2) {
    const b=new Batch();
    b.box(.02,0,0,.107,.079,.053,brass);
    rod(b,[.074,0,0],[.105,0,0],.024,.024,steel,6);
    line.pump=enamel(b.mesh("Metering pump crank"),field);
    line.root.add(line.pump);
  } else line.pump=null;
  turnBand(m);
}
export function turnBand(m) {
  const line=m.band;
  if(!line) return;
  const q=bandPose(m.wheel.rotation.z,line.pose);
  line.upper.rotation.x=line.lower.rotation.x=q.angle;
  if(line.pump) line.pump.position.set(.156,band.upper+q.piston,band.z+q.crank);
}


// The close-up is composed around the feed table, away from the backs
// of shop signs and the customer queue. No second canvas or scene pass.
export function millShot(aspect) {
  const ratio=Math.max(.31,aspect);
  const reach=Math.max(3.28,3.639/ratio);
  const yaw=.511+.234*Math.min(1,ratio/1.716);
  const y=.788;
  return {x:Math.sin(yaw)*reach-.064,y:y+.269*reach,z:Math.cos(yaw)*reach+.05,focus:y};
}
function bayFloor(b,rod) {
  const planks=["#97714b","#ad7e50","#a67848","#8e6640","#98663a"];
  b.box(.9,-.137,1.08,13.16,.154,12.76,"#472815");
  b.box(-3.056,1.97,.813,.161,4.16,9.725,"#492e23");
  b.box(1.71,2.088,-2.729,9.701,4.435,.142,"#482f21");
  b.box(.716,3.96,2.424,10.22,.224,11.07,"#4c3022");
  for(let i=0;i<42;i++) {
    const x=-3.41+i*.218,c=planks[i*3%5];
    b.box(x,-.067,1.823,.215,.106,10.352,c);
    for(const z of [-1.34,.213,1.76]) {
      b.box(x+.068,-.011,z,.014,.006,.014,iron);
      b.box(x-.068,-.011,z,.014,.006,.014,iron);
    }
  }
  for(const z of [-2.114,-1.69]) {
    for(let i=0;i<9;i++) b.box(-1.6+i*.392,.291,z,.358,.581,.378,planks[i%5]);
    b.box(-.023,.676,z,3.642,.161,.433,"#a68252");
    for(const x of [-1.527,.106,1.496]) b.box(x,.328,z+.219,.131,.663,.073,ash);
  }
  for(let i=0;i<18;i++) {
    const z=-2.277+i*.445;
    b.box(-2.976,1.956,z,.129,4.064,.437,planks[(i+2)%5]);
    if(i>7) b.box(-2.852,.969,z,.082,2.21,.096,shadow);
  }
  for(const x of [-2.746,-1.716,.43,2.272]) {
    b.box(x,1.427,-2.496,.269,2.81,.238,ash);
    b.box(x+.023,1.441,-2.341,.225,2.66,.111,"#916139");
    for(const y of [.51,2.311]) {
      b.box(x,y,-2.458,.307,.106,.376,iron);
      rod(b,[x,y,-2.275],[x,y,-2.228],.037,.032,steel,6);
    }
  }
  for(let i=0;i<18;i++) {
    const c=planks[(i*2)%5],y=.11+i*.224;
    b.box(3.089,y,-2.571,7.338,.218,.153,c);
    if(i<5||i>9) b.box(-1.753,y,-2.571,2.442,.218,.153,c);
  }
  // Glazed opening and the bevel on its hand-planed sill.
  b.box(-1.775,1.666,-2.748,2.578,1.242,.077,"#698d89");
  for(let i=0;i<6;i++) {
    const x=-2.749+i*.428;
    b.box(x,1.721,-2.253,.047,1.247,.061,"#c0ab78");
    if(i<5) {
      const col=i%2?"#94a795":"#9db5a8";
      b.box(x+.213,1.706,-2.691,.421,1.23,.106,col);
    }
  }
  b.box(-1.687,1.755,-2.257,2.226,.054,.072,"#b49a68");
  b.box(-1.686,1.14,-2.306,2.355,.124,.458,"#c79154");
  b.box(-1.686,2.267,-2.362,2.295,.118,.332,"#854f2e");
  b.box(-1.681,2.406,-2.33,2.376,.126,.284,ash);
  b.box(-2.781,2.288,1.331,.124,.17,7.486,ash);
  for(const z of [-2.204,-.051]) {
    b.box(.852,2.944,z,7.516,.253,.222,"#704125");
    b.box(-2.066,2.674,z,1.693,.181,.19,"#805133",.558);
    b.box(-2.344,2.881,z,.131,.413,.264,iron);
    rod(b,[-2.413,2.792,z+.127],[-2.413,2.792,z+.168],.036,.036,steel,6);
  }
  for(const x of [-2.258,-1.053,.091,1.247,2.441]) b.box(x,3.115,-1.088,.164,.151,2.743,"#81502e");
  for(let i=0;i<16;i++) b.box(.705,3.248,-2.216+.34*i,7.862,.147,.333,planks[i%5]);
  b.box(-.256,2.801,-2.39,5.461,.211,.151,"#794728");
  // A low pendant with a warm shade over the tool bench.
  rod(b,[-2.067,2.908,-.671],[-2.067,2.126,-.671],.013,.013,coal,5);
  rod(b,[-2.067,2.162,-.671],[-2.067,2.044,-.671],.039,.044,brass,8);
  rod(b,[-2.067,1.902,-.671],[-2.067,2.094,-.671],.303,.042,teal,14);
  rod(b,[-2.067,1.879,-.671],[-2.067,1.905,-.671],.308,.308,brass,14);
  rod(b,[-2.067,1.871,-.671],[-2.067,1.884,-.671],.274,.278,"#fff8cf",14);
  rod(b,[-2.067,1.77,-.671],[-2.067,1.875,-.671],.051,.095,"#fff8cf",10);
  rod(b,[-2.067,1.734,-.671],[-2.067,1.774,-.671],.031,.051,"#fff8cf",10);
  for(const z of [-2.402,-1.41,.054,1.364,2.616,3.903]) b.box(-2.82,1.469,z,.271,3.067,.17,ash);
  for(let i=0;i<6;i++) {
    const x=-2.411+.79*(i%3),y=.11+.216*Math.floor(i/3);
    b.box(x,y,-.919,.773,.169,.261,i%2?ash:"#bb8751");
    b.box(x+.318,y+.004,-.787,.049,.173,.016,iron);
  }
}
function implementsWall(b,rod) {
  // Bench plane, fence square, four chisels and an old toothed blade.
  b.box(-1.256,.786,-1.642,.423,.107,.194,iron);
  b.box(-1.128,.858,-1.636,.083,.194,.082,ash,-.34);
  b.box(-1.366,.883,-1.641,.089,.133,.086,ash,.16);
  b.box(-.391,.8,-1.825,.418,.105,.269,"#c27d42");
  for(let i=0;i<4;i++) {
    const x=-.543+i*.105;
    rod(b,[x,.856,-1.82],[x,.991+.036*(i%3),-1.785],.026,.028,steel,5);
    rod(b,[x,.987+.036*(i%3),-1.785],[x,1.188+.04*(i%3),-1.747],.034,.037,i%2?ash:plum,6);
    b.box(x,1.025+.034*(i%3),-1.777,.077,.028,.074,brass);
  }
  b.box(.991,1.429,-2.311,.123,.864,.054,steel);
  b.box(1.226,1.056,-2.31,.584,.112,.057,brass);
  for(let i=0;i<13;i++) b.box(1.016,1.161+i*.054,-2.277,i%3?.04:.072,.008,.01,iron);
  // End stops and feet of the output rack. The stack is instanced
  // separately so a completed board can fill its actual slot.
  for(const x of [-2.606,-1.746]) {
    b.box(x,.055,-.191,.125,.11,.738,iron);
    b.box(x,.276,-.54,.088,.532,.078,teal);
    b.box(x,.251,.153,.082,.448,.069,iron);
    b.box(x,.443,.153,.091,.094,.084,brass);
  }
  const pos=(i,r,z)=>[-1.126+Math.sin(i*tau/32)*r,1.528+Math.cos(i*tau/32)*r,z];
  for(let i=0;i<32;i++) {
    b.quad(pos(i,.274,-2.001),pos(i+1,.274,-2.001),pos(i+1,.053,-2.001),pos(i,.053,-2.001),i%4?steel:"#c1c4ad");
    b.face(pos(i,.273,-2.002),pos(i+.254,.323,-2.002),pos(i+.922,.273,-2.002),blade);
  }
  b.box(-1.126,1.12,-2.123,.059,.841,.069,iron);
  rod(b,[-1.126,1.529,-2.14],[-1.126,1.529,-1.959],.049,.049,brass,9);
  for(const [x,z,r,h] of [[.031,-1.65,.094,.291],[-.727,-1.77,.086,.237],[-2.279,-1.31,.139,.431]]) {
    rod(b,[x,.761,z],[x,.761+h,z],r,r,teal,10);
    rod(b,[x,.752+h,z],[x,.79+h,z],r*1.04,r*1.04,iron,10);
    rod(b,[x,.87,z],[x,.961,z],r*1.025,r*1.025,"#e8c491",10);
  }
  for(let i=0;i<87;i++) {
    const p=i*3.296,r=.247+.823*(.5+.5*Math.cos(i*.814)),x=Math.sin(p)*r,z=Math.cos(p)*r+.334;
    const c=i%3?"#dcb87c":"#ffd395";
    b.face([x-.056,-.011,z],[x+.034,-.01,z+.022],[x+.029,.01,z],c);
  }
}


// Patterns stay fixed to the boards. Rings, veneer and shadows reuse the
// existing ground noise and daylight phase, including in offline games.
function workshopWood(mesh,field,night,boards) {
  const mat=mesh.material;
  mat.customProgramCacheKey=()=>"valley-mill-room-v1";
  mat.onBeforeCompile=s=>{
    s.uniforms.sawNoise=field;
    s.uniforms.roomLight=night;
    s.uniforms.sawPlanks=boards.tile;
    s.uniforms.sawHasWood=boards.ready;
    s.vertexShader=`varying vec3 vBay,vAxis;
    `+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBay=position;
      vAxis=abs(normal);
    `);
    s.fragmentShader=`uniform sampler2D sawNoise;
      uniform vec4 roomLight;
      uniform sampler2D sawPlanks;
      uniform float sawHasWood;
      varying vec3 vBay,vAxis;
    `+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 faceUV=vAxis.y>.72?vBay.xz:vAxis.z>.67?vBay.yx:vBay.zy;
      float knot=texture2D(sawNoise,faceUV*vec2(.269,.186)).g;
      vec2 sliced=vec2(faceUV.x+sin(faceUV.y*5.7)*.006+knot*.024,faceUV.y);
      float grain=texture2D(sawNoise,sliced*vec2(1.136,.045)).r;
      vec3 wood=texture2D(sawPlanks,faceUV.yx*vec2(.45,.325)).rgb;
      float pigment=dot(wood,vec3(.299,.587,.114));
      float fibre=clamp(.904+(grain-.504)*.315+(pigment-.49)*1.01*sawHasWood,.391,1.52);
      vec2 leg=abs(vec2(vBay.x+.05,vBay.z))-vec2(.99,.24);
      vec2 castValue=max(abs(vBay.xz+vec2(.14,.08))-vec2(1.04,.28),vec2(0.));
      float shade=1.-.313*(1.-smoothstep(.0,.32,length(leg)))-.468*(1.-smoothstep(.05,.539,length(castValue)));
      float floorLevel=1.-smoothstep(-.012,.013,vBay.y);
      float gap=smoothstep(.04,.9,vBay.y);
      float wall=.778+.216*gap;
      float pane=step(.236,diffuseColor.b)*step(vBay.z,-2.61);
      float frosted=step(.85,diffuseColor.r)*step(.767,diffuseColor.g);
      float edge=min(vBay.x+2.874,vBay.z+2.47);
      float seam=1.-.33*(1.-smoothstep(.0,.43,edge))*(1.-smoothstep(.03,.46,vBay.y));
      float corners=1.-.36*(1.-smoothstep(.08,.842,length(vBay.xz+vec2(2.874,2.47))));
      float under=1.-.547*(1.-smoothstep(.0,.43,length(max(abs(vBay.xz+vec2(.12,1.972))-vec2(1.724,.56),vec2(0.)))));
      diffuseColor.rgb*=mix(fibre,1.,max(pane,frosted))*mix(wall,shade*under,floorLevel)*seam*corners;
      vec2 day=vec2(vBay.x+.788-.199*vBay.z,vBay.z+.318);
      float sunPatch=(1.-smoothstep(.947,1.27,abs(day.x)))*(1.-smoothstep(.849,1.284,abs(day.y)));
      float frame=smoothstep(.016,.09,abs(fract(day.x*2.365)-.5));
      diffuseColor.rgb*=1.+sunPatch*frame*.49*floorLevel;
    `).replace("#include <opaque_fragment>",`
      vec3 lantern=vec3(-2.067,1.813,-.671)-vBay;
      float shadeGlow=.32+.68*roomLight.z;
      outgoingLight+=vec3(3.91,2.146,.84)*shadeGlow*(diffuseColor.rgb+vec3(.018))/(1.+3.067*dot(lantern,lantern));
      outgoingLight+=vec3(2.36,1.74,.671)*shadeGlow*frosted;
      outgoingLight+=vec3(.504,.606,.562)*(1.-.933*roomLight.z)*pane;
      #include <opaque_fragment>
    `);
  };
  return mesh;
}
function rackBoards(Q) {
  const b=new Q.Batch();
  b.box(0,0,0,1.189,.081,.278,"#c18a56");
  b.box(.596,-.003,.009,.006,.064,.253,"#e7b87a");
  for(let i=0;i<3;i++) {
    const z=i*.08-.094;
    b.face([-.55,.041,z],[.47,.041,z-.021],[-.206,.041,z-.017],i===1?"#c5894a":"#a57144");
  }
  const planks=b.mesh("Cut planks");
  const rack=new Q.Instances(planks.geometry,planks.material,16);
  rack.name="Ready planks on trestles";
  const mat=new Q.Matrix();
  for(let i=0;i<16;i++) {
    mat.makeRotationY(Math.sin(i*12.474)*.017);
    mat.setPosition(-2.179+.032*Math.sin(5.78*i),.153+Math.floor(i*.5)*.084,-.346+.292*(i%2));
    rack.setMatrixAt(i,mat);
  }
  rack.frustumCulled=false;
  return rack;
}

// Use a fixed end-grain radius and measure from the leading end. The
// texture travels with the timber even while the uncut portion shrinks.
function bark(mesh,field) {
  const mat=mesh.material;
  mat.customProgramCacheKey=()=>"feed-bark-v1";
  mat.onBeforeCompile=s=>{
    s.uniforms.sawNoise=field;
    s.vertexShader="varying vec4 vStem;\n"+s.vertexShader.replace(
      "#include <begin_vertex>",`#include <begin_vertex>
      vStem=vec4((position.x-.5)*length(modelMatrix[0].xyz),position.yz,abs(normal.x));`);
    s.fragmentShader=`uniform sampler2D sawNoise;
      varying vec4 vStem;
    `+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 fiber=vStem.xyz*vec3(.11,1.71,1.71);
      vec2 xy=vec2(fiber.x,fiber.y+fiber.z*.372);
      float streak=texture2D(sawNoise,xy).g;
      float sap=texture2D(sawNoise,vStem.yz*.478).r;
      float cut=length(vStem.yz)+sap*.009;
      float end=1.+.129*cos(427.*cut)*max(0.,1.-fwidth(cut)*98.);
      diffuseColor.rgb*=mix(.524+.853*streak,end,smoothstep(.78,.97,vStem.w));
    `);
  };
}
function shavings(Q) {
  const count=21,g=new Q.Geometry(),coords=new Q.Attribute(new Float32Array(count*3),3);
  g.setAttribute("position",coords);
  const m=new Q.Shader({
    uniforms:{lens:{value:1}},
    vertexShader:`
      uniform float lens;
      varying float flash;
      void main(){
        flash=clamp(position.y*.51+.28,.29,1.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(lens/(max(.35,gl_Position.w)),1.,9.);
      }`,
    fragmentShader:`
      varying float flash;
      void main(){
        vec2 p=gl_PointCoord-.5;
        if(abs(p.x-.41*p.y)+abs(p.y)*.531>.296) discard;
        gl_FragColor=vec4(vec3(.94,.631,.268)*flash,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const cloud=new Q.Points(g,m);
  cloud.frustumCulled=false;
  cloud.name="Mill · flying curls";
  const update=(clock,active,h)=>{
    cloud.visible=active;
    if(!active) return;
    m.uniforms.lens.value=h*.0153;
    for(let i=0;i<count;i++) {
      const t=(clock*1.806+i*.648)%1;
      const a=i*44.27;
      coords.setXYZ(i,-t*(.307+.326*Math.sin(a)),.877+t*(.748+.434*Math.cos(a))-1.488*t*t,
        .077+t*(.472+.263*Math.sin(1.804*a)));
    }
    coords.needsUpdate=true;
  };
  return {cloud,update};
}

export function millRoom(stage,Q) {
  const {Batch,Scene,Camera,rod}=Q;
  const scene=new Scene(),camera=new Camera(48,1,.05,30);
  const sky=stage.hemi.clone(false),key=stage.sun.clone(false);
  key.castShadow=false;
  key.target.position.set(0,0,0);
  key.target.updateMatrixWorld();
  key.position.set(1.75,4.27,2.1);
  scene.background=stage.scene.fog.color;
  scene.environment=stage.scene.environment;
  const field=stage.campGround238.districts.districtNoise,lamp=stage.campGround238.material.userData.rangerLight;
  const b=new Batch();
  bayFloor(b,rod);
  implementsWall(b,rod);
  const cabin=workshopWood(b.mesh("Sawmill · board floor and workbench"),field,lamp,Q.boards);
  const chips=shavings(Q);
  const rack=rackBoards(Q);
  scene.add(cabin,sky,key,chips.cloud,rack);
  const machine=Q.workshop();
  bark(machine.log,field);
  enamel(machine.bench,field);
  const roller=machine.rig.children.find(node=>node.isInstancedMesh);
  if(roller) enamel(roller,field);
  enamel(machine.wheel,field);
  scene.add(machine.rig);
  machine.rig.rotation.y=0;
  machine.rig.position.set(0,0,0);
  const calm=matchMedia("(prefers-reduced-motion: reduce)");
  let aspect=-1;
  function draw(game,dt) {
    if(stage.camera.aspect!==aspect) {
      aspect=stage.camera.aspect;
      const {x,y,z,focus}=millShot(aspect);
      camera.position.set(x,y,z);
      camera.aspect=aspect;
      camera.lookAt(-.064,focus,.036);
      camera.updateProjectionMatrix();
    }
    sky.color.copy(stage.hemi.color);
    sky.groundColor.copy(stage.hemi.groundColor);
    sky.intensity=stage.hemi.intensity*(1+.69*stage.night190);
    key.color.copy(stage.sun.color);
    key.color.lerp({r:1,g:.718,b:.42},.81*stage.night190);
    key.intensity=stage.sun.intensity*.795+1.179*stage.night190;
    rack.count=Math.min(16,game.pads.get("saw_out").stock.length);
    rack.visible=rack.count>0;
    Q.pose(game,machine,calm.matches?0:dt,null,stage);
    const current=machine.lastFeed230;
    const active=current>.12 && current<.89 && game.sawWorking();
    chips.update(game.time,active&&!calm.matches,stage.renderer.domElement.height);
    stage.renderer.render(scene,camera);
  }
  return {scene,machine,draw,camera,chips,rack};
}
