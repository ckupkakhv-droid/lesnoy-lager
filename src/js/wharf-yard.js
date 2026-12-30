// Saltwind's customs house faces the construction table. Hold the centre
// of the main road open for the walk from the survey office to the pier.
import {flowerShoots} from "./glade.js";
import {litGlass} from "./districts.js";

const iron="#2d4142",metal="#5e7779",trim="#dfc48f",wood="#945b34",beam="#623d2b";
const glass="#86a8a1",roof="#315d58",rust="#b74e32",honey="#dc9d47",planks="#ad7148";
const corn="#f3cb78",warm="#ffdf91",ink="#1b4144";
const verts=b=>b.ps.length/3;

// Reuse the grain texture for all timber. Metal, glass, lamps and
// roofing share the batch, with a value of zero at the masking attribute.
function boards(mesh,grain,ranges) {
  const pos=mesh.geometry.attributes.position;
  const weight=new Uint8Array(pos.count);
  for(const [a,b] of ranges) weight.fill(1,a,b);
  mesh.geometry.setAttribute("timber",new pos.constructor(weight,1));
  const mat=mesh.material;
  const prior=mat.onBeforeCompile,key=mat.customProgramCacheKey();
  mat.customProgramCacheKey=()=>key+":weatherboards-v1";
  mat.onBeforeCompile=function(shader,renderer) {
    prior.call(this,shader,renderer);
    shader.uniforms.boardPhoto=grain.tile;
    shader.uniforms.boardReady=grain.ready;
    shader.vertexShader="attribute float timber; varying vec3 vSiding;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>",`#include <begin_vertex>
      vec3 n=abs(normal);
      vec2 side=n.x>n.z?position.zy:position.xy;
      vSiding=vec3((n.y>.69?position.zx:side)*vec2(.37,.313),timber);
    `);
    shader.fragmentShader=`
      uniform sampler2D boardPhoto;
      uniform float boardReady;
      varying vec3 vSiding;
    `+shader.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 printGrain=texture2D(boardPhoto,vSiding.xy).rgb;
      float bark=dot(printGrain,vec3(.299,.587,.114));
      float gilt=.94+(bark-.489)*1.57+(printGrain.b-bark)*.45;
      diffuseColor.rgb*=mix(1.,clamp(gilt,.292,1.53),vSiding.z*boardReady);
    `);
  };
  return mesh;
}

export function pierPlanks(mesh,grain,trolley) {
  boards(mesh,grain,[[0,mesh.geometry.attributes.position.count]]);
  const mat=mesh.material;
  const prior=mat.onBeforeCompile,key=mat.customProgramCacheKey();
  mat.customProgramCacheKey=()=>key+":dock-floor-v1";
  mat.onBeforeCompile=function(shader,renderer) {
    prior.call(this,shader,renderer);
    shader.uniforms.warehouseLift=trolley;
    shader.vertexShader="varying vec3 vQuay;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>",`#include <begin_vertex>
      vQuay=position;
    `);
    shader.fragmentShader=`
      uniform vec4 warehouseLift;
      varying vec3 vQuay;
    `+shader.fragmentShader.replace("#include <opaque_fragment>",`
      if(vQuay.y<.193) {
        vec2 st=vQuay.xz-warehouseLift.xy;
        // Project axle shadows and the pair of work lamps from the
        // actual path, with no second light or depth texture on mobile.
        vec2 q=vec2(dot(st,vec2(.99468,-.10306)),dot(st,vec2(.10306,.99468)));
        vec2 r=abs(q)-vec2(.89,.613);
        float body=1.-smoothstep(-.134,.326,max(r.x,r.y));
        vec2 wh=abs(abs(q)-vec2(.648,.651));
        float tyres=1.-smoothstep(.064,.239,max(wh.x,wh.y));
        vec2 left=abs(q-vec2(1.76,.006))-vec2(.804,1.097);
        float load=warehouseLift.z*(1.-smoothstep(-.15,.282+.499*warehouseLift.w,max(left.x,left.y)));
        vec2 mast=abs(vQuay.xz-vec2(74.08,-2.36));
        float plinth=1.-smoothstep(.578,.987,max(mast.x,mast.y));
        float pool=(1.-smoothstep(.024,3.8,abs(q.x-1.55)))*
          (1.-smoothstep(.03,1.277,abs(abs(q.y)-.456)))*smoothstep(.341,1.4,q.x);
        outgoingLight+=diffuseColor.rgb*vec3(1.15,.69,.32)*pool*lampTime.z;
        float contact=max(max(body*.513,tyres*.693),max(load*.391,plinth*.49));
        outgoingLight*=1.-contact;
      }
      #include <opaque_fragment>
    `);
  };
  return mesh;
}

function scribedBuilding(name,b,view,emit,wooden,leaves) {
  const mesh=b.mesh(name);
  if(leaves) leaves(mesh.geometry.attributes.normal);
  let group=0;
  litGlass(mesh,view.light,(i,p)=>{
    while(emit[group] && i>=emit[group][1]) group++;
    if(emit[group] && i>=emit[group][0]) return emit[group][2];
    return 0;
  });
  return boards(mesh,view.planks,wooden);
}

function yardBatch(Batch) {
  const b=new Batch(),lit=[],painted=[];
  function layer(k,fn) {
    const start=verts(b);
    fn();
    if(k>0) lit.push([start,verts(b),k]);
    if(k<0) painted.push([start,verts(b)]);
  }
  return {b,layer,lit,painted};
}

// Standing-seam roof, eave flashing, gable ends and a single ridge cap.
function pitched(b,x,z,h,w,d,r,metallic) {
  const sheet=metallic?roof:"#8e4a34",edge=metallic?"#527975":"#b06544";
  for(const s of [-1,1]) {
    const v=z+s*(d/2+.033),u=x+s*w*.5;
    b.face([x-w*.5,h,v],[x+w*.5,h,v],[x,h+r,v],wood);
    b.box(u,h-.05,z,.147,.147,d+.617,beam);
    b.box(x,h-.043,v,w+.181,.15,.187,trim);
    const top=(t,a,raise=0,shift=0)=>[x+(u-x+s*.258)*t+shift,h+r+.071-(r+.125)*t+raise,z+a];
    const end=d/2+.23;
    b.quad(top(0,-end),top(1,-end),top(1,end),top(0,end),sheet);
    const ribs=Math.ceil(2*end/.41);
    for(let i=0;i<ribs;i++){
      const a=i/ribs*(end*2)-end;
      b.quad(top(0,a,.036),top(1,a,.036),top(1,a+.056,.036),top(0,a+.056,.036),edge);
    }
    for(const a of [-end,end]) {
      b.quad(top(0,a),top(1,a),top(1,a,-.125),top(0,a,-.125),trim);
      b.quad(top(0,a,.046),top(1,a,.046),top(1,a,-.014),top(0,a,-.014),edge);
    }
    b.box(u+.246*s,h-.078,z,.109,.114,d+.52,metal);
  }
  b.box(x,h+r+.09,z,.194,.103,d+.59,edge);
}

function clerkOffice(view,{Batch,rod}) {
  const {b,lit,layer,painted}=yardBatch(Batch);
  const x=36.96,z=-.864,front=x-1.715,left=z-1.59,right=z+1.59;
  b.box(x,.131,z,3.54,.257,3.29,"#6a665b");
  b.box(front-.204,.076,z,.58,.122,3.02,metal);
  layer(-1,()=>{
    b.box(x,1.255,z,3.43,2.073,3.18,"#b66a39");
    b.box(x,.337,z,3.52,.183,3.227,beam);
    b.box(x,.486,z,3.53,.1,3.264,planks);
    b.box(x,2.186,z,3.56,.171,3.27,beam);
    for(const s of [-1,1]) {
      for(const q of [-1,1]) b.box(x+1.666*s,1.266,z+1.566*q,.178,2.109,.158,"#664737");
      b.box(front-.057,1.041,z+.638+s*.416,.115,1.74,.117,trim);
    }
    // A red plank door and brass handle.
    b.box(front-.033,1.036,z+.638,.111,1.661,.774,ink);
    for(let j=0;j<4;j++) b.box(front-.109,.738,z+.638+(j-1.5)*.167,.041,.849,.156,rust);
    b.box(front-.12,1.75,z+.638,.083,.086,.74,trim);
    b.box(front-.149,.202,z+.638,.476,.136,.993,wood);
    b.box(front-.39,.123,z+.638,.15,.115,1.065,planks);
  });
  b.box(front-.162,.958,z+.872,.069,.113,.056,"#ffe7a7");
  pitched(b,x,z,2.263,3.437,3.18,.766,true);
  // Pairs of six-pane windows sit on opposite sides of the bureau.
  for(const s of [-1,1]) {
    const a=x+s*1.72;
    b.box(a,1.31,z-.674,.114,1.012,1.221,beam);
    b.box(a+s*.112,1.306,z-.674,.081,.923,1.073,trim);
    b.box(a+s*.17,.803,z-.674,.208,.089,1.276,wood);
    b.box(a+s*.184,1.842,z-.674,.235,.085,1.31,trim);
    b.box(x,1.299,z+s*1.594,1.55,1.018,.113,beam);
    b.box(x,1.296,z+s*1.668,1.434,.925,.095,trim);
    b.box(x,.789,z+s*1.703,1.628,.094,.236,planks);
    for(const d of [-1,1]) for(const e of [-1,1]) layer(e===s?.94:.774,()=>{
      b.box(a+s*.157,1.316+e*.202,z-.674+d*.251,.013,.35,.427,glass);
      b.box(x+d*.326,1.312+e*.21,z+s*1.719,.562,.347,.014,glass);
    });
  }
  for(const k of [-1,1]) layer(.825,()=>b.box(front-.091,1.452,z+.638+.147*k,.053,.387,.212,glass));
  // Shallow porch on forged brackets. Leave the line of sight to the plan.
  for (const q of [-1,1]) {
    const v=z+.621+q*.618;
    rod(b,[front-.035,1.578,v],[front-.494,2.045,v],.035,.037,beam,5);
    b.box(front-.305,2.019,v,.616,.089,.073,beam,.101);
  }
  b.box(front-.313,2.085,z+.614,.764,.096,1.458,roof,.109);
  b.box(front-.701,2.048,z+.614,.082,.093,1.56,trim);
  // A carved anchor above each gable. No text tied to the UI language.
  for(const q of [-1,1]) {
    const v=q<0?left:right;
    const sign=v+.173*q;
    b.box(x,2.519,v+q*.056,.769,.627,.138,ink);
    b.box(x,2.492,sign,.048,.368,.053,corn);
    b.box(x,2.614,sign,.236,.05,.058,corn);
    rod(b,[x,2.702,sign-.029],[x,2.702,sign+.03],.062,.062,trim,6);
    for(const s of [-1,1]) {
      b.box(x+s*.107,2.377,sign,.251,.051,.056,warm,s*.551);
      b.box(x+s*.206,2.48,sign,.064,.125,.061,warm,s*.355);
    }
  }
  for(const s of [-1,1]) {
    const v=z+s*1.365;
    b.box(front-.148,1.831,v,.349,.045,.086,iron);
    b.box(front-.308,1.786,v,.216,.083,.236,iron);
    b.box(front-.306,1.567,v,.194,.058,.197,metal);
    layer(1.34,()=>b.box(front-.31,1.667,v,.134,.185,.134,warm));
  }
  // Rainwater barrel, copper drainpipe, chimney and a little wind vane.
  const drain=x-.848,flue=x+.94;
  for(const side of [-1,1]) {
    rod(b,[x+side*1.957,.188,left-.08],[x+side*1.957,2.183,left-.08],.053,.052,metal,6);
  }
  rod(b,[drain,.068,right+.347],[drain,.707,right+.347],.298,.335,wood,10);
  for(const y of [.123,.564,.748]) rod(b,[drain,y,right+.347],[drain,y+.044,right+.347],.343,.345,iron,10);
  rod(b,[drain,.744,right+.347],[drain,.765,right+.347],.308,.308,"#54848d",10);
  b.box(flue,2.854,z-.747,.399,1.195,.352,"#875345");
  for(const y of [2.78,3.19,3.466]) b.box(flue,y,z-.747,.482,.082,.436,"#b0886b");
  b.box(flue,3.522,z-.747,.297,.046,.277,iron);
  rod(b,[x,3.05,z+1.084],[x,3.756,z+1.084],.03,.026,iron,5);
  b.box(x,3.571,z+1.084,.07,.057,.809,honey);
  b.face([x-.02,3.552,z+1.414],[x-.011,3.732,z+1.611],[x,3.395,z+1.58],rust);
  b.face([x,3.581,z+.535],[x-.02,3.713,z+.864],[x,3.432,z+.851],corn);
  return scribedBuilding("Saltwind · tide office",b,view,lit,painted);
}

// The builders lift off the drawing and leave the inlaid compass on
// the pad. Its red point is aligned with the route to the cargo crane.
function compassRose(b) {
  const x=34,z=4.084;
  b.box(x,.042,z,3.98,.056,1.692,"#534938");
  b.box(x,.078,z,3.907,.038,1.63,"#a3834f");
  b.box(x,.099,z,3.85,.022,1.56,"#535953");
  const point=(angle,radius,h=.155)=>[x+Math.cos(angle)*radius,h,z+Math.sin(angle)*radius];
  const stone=["#898067","#767463","#9a8f76","#87816f"];
  for(let i=0;i<8;i++) for(let j=0;j<3;j++)
    b.box(x+(i-3.5)*.477,.111,z+(j-1)*.516,.465,.023,.505,stone[(7*i+j*3)%4]);
  for(let i=0;i<24;i++) {
    const a=i*Math.PI/12,d=a+Math.PI/12;
    b.face([x,.129,z],point(d,.753,.129),point(a,.753,.129),i%2?"#1e4042":"#214848");
    b.quad(point(a,.688,.14),point(d,.688,.14),point(d,.751,.14),point(a,.751,.14),i%3?trim:honey);
  }
  for(const s of [-1,1]) {
    const tint=s===1?"#c25039":"#dac08a";
    for(let i=0;i<3;i++) {
      const px=x+s*(1.231+i*.27);
      for(const q of [-1,1]) b.quad([px,.142,z],[px-.156*s,.142,z+q*.244],[px-.039*s,.142,z+q*.244],[px+.117*s,.142,z],tint);
    }
    for(const q of [-1,1]) b.box(x+1.717*s,.134,z+q*.558,.096,.043,.096,"#cbac66");
  }
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,d=Math.PI/8;
    const c=point(0,0),tip=point(a,i%2?.477:i%4?.676:.987);
    b.face(c,point(a+d,.204),tip,i===0?"#f07a49":"#ffe1a3");
    b.face(c,tip,point(a-d,.204),i===0?rust:"#b78d49");
  }
  b.box(x,.167,z,.151,.032,.15,"#77472d");
}

const sheds=[[40,-16,9.5,9.5,false],[47,15,7.6,8.2,true],[34,9.09,5.8,3.52,true]];
const quarters=[[29.25,9.4,3.1,2.8,true]];
const crates=([x,z,w,d])=>w>9?[[37,-9.6],[40,-9.6],[43,-9.6]]:
  w<4?[[26.736,z-.674],[26.736,z+.674]]:
  w<6?[[38.3,7.1],[38.3,9.65],[38.3,12.2]]:
  [[x-1.316,z+d*.5+1.26],[x,z+d*.5+1.26],[x+1.316,z+d*.5+1.26]];

// Cover a building by overlapping circles matching the world's contact
// test and the A* grid. Adjacent buildings must not leave a narrow trap.
function footprint([x,z,w,d]) {
  const countX=Math.ceil(w/1.94),countZ=Math.ceil(d/1.94);
  const a=w/countX,c=d/countZ;
  const r=Math.max(a,c)*.589;
  const result=[];
  for(let i=0;i<countX;i++) for(let j=0;j<countZ;j++)
    result.push([x+(i+.5)*a-w*.5,z+(j+.5)*c-d*.5,r]);
  return result;
}

const storeSolids=plans=>plans.flatMap(row=>[...footprint(row),...crates(row).map(([x,z])=>[x,z,.581])]);
export const wharfSolids=[...storeSolids(sheds),[61,6,1.6]];
export const crewSolids=storeSolids(quarters);
export const depotBounds=[...sheds,...quarters].flatMap(row=>{
  const [x,z,w,d]=row;
  return [[x,z,w*.5+.295,d*.5+.282],...crates(row).map(([u,v])=>[u,v,.611,.551])];
});

// A saved location can be inside new timberwork. Check only when
// scenery is installed. Restore at the nearest unobstructed footprint.
export function freeApron(hero,origin,obstacles,radius) {
  const {x,z}=hero;
  if(Math.abs(x-origin.x-38)>26 || Math.abs(z-origin.z)>25) return;
  const here=obstacles.filter(o=>o.port160 && Math.abs(o.x-x)<9+o.r && Math.abs(o.z-z)<9+o.r);
  const free=(u,v,margin=0)=>here.every(o=>(o.x-u)**2+(o.z-v)**2>=(o.r+radius+margin)**2-1e-8);
  if(free(x,z)) return;
  for(let k=1;k<=34;k++) for(let j=0;j<24;j++){
    const u=x+Math.sin(j*Math.PI/12)*k*.226,v=z+Math.cos(j*Math.PI/12)*k*.226;
    if(u-origin.x>61.57 || !free(u,v,.07)) continue;
    Object.assign(hero,{x:u,z:v,vx:0,vz:0});
    return;
  }
}

// Timber stores are visible from the back on the way to the wharf.
// The small western house has a fully glazed front instead of a blind wall.
export function storehouses(view,Q,big=true) {
  const {Batch,rod,pallet}=Q;
  const {b,lit,layer,painted}=yardBatch(Batch);
  if(!big) compassRose(b);
  const stores=big?sheds:quarters;
  for(const [x,z,w,d,green] of stores) {
    const h=w<6?2.585:3.64;
    const wood=green?"#587459":"#a77553";
    const shutter=green?"#3f5846":"#724735";
    const front=z-d*.5;
    b.box(x,.158,z,w+.225,.27,d+.259,"#817461");
    layer(-1,()=>{
      b.box(x,.5*(h+.2),z,w,h-.2,d,wood);
      b.box(x,.336,z,w+.134,.125,d+.164,beam);
      b.box(x,h-.122,z,w+.119,.169,d+.137,beam);
      for(const s of [-1,1]) {
        const a=z+s*d/2,v=z+s*(d/2+.088);
        for(let i=0;i<Math.round(d/1.53)+1;i++)
          b.box(x+s*w/2,h*.49,z-d/2+d*i/Math.round(d/1.53),.134,h-.103,.121,beam);
        const width=w<4?1.27:w<6?1.8:3.02;
        b.box(x,h*.48,a,width+.21,h-.436,.17,beam);
        for(const q of [-1,1]) {
          b.box(x+q*width*.247,h*.48,v,width*.479,h-.521,.076,shutter);
          for(const j of [.231,.724]) b.box(x+q*width*.247,h*j,v+.046*s,width*.483,.094,.069,wood);
          const edge=x+q*width*.472;
          rod(b,[edge,h*.214,v+s*.083],[x+.038*q,h*.732,v+s*.083],.052,.061,wood,5);
          b.box(x+.093*q,h*.466,v+.091*s,.054,.241,.046,metal);
        }
        b.box(x,h-.133,v,width+.492,.126,.42,ink);
        b.box(x,h-.084,v+s*.218,width+.516,.088,.054,trim);
      }
    });
    for(const s of [-1,1]) {
      const door=front-.092;
      const edgeX=x+s*w*.5;
      const n=Math.max(1,Math.floor(d/2));
      const size=Math.min(.57,w*.112);
      for(const f of [-1,1]) {
        const u=x+.35*w*s,t=z+f*(d/2+.13);
        b.box(u,h*.596,t,size*2.13,h*.348,.123,beam);
        b.box(u,h*.594,t+.066*f,size*2,h*.305,.084,trim);
        b.box(u,h*.409,t+.132*f,size*2.36,.129,.229,shutter);
        for(const q of [-1,1]) for(const j of [-1,1]) {
          layer(j===1?.79:.58,()=>b.box(u+q*.449*size,h*(.593+.069*j),t+f*.115,size*.771,h*.108,.028,glass));
        }
      }
      for(let j=0;j<n;j++){
        const a=z-d*.5+(j+.531)/n*d,v=edgeX+s*.091;
        b.box(v,h*.616,a,.08,h*.291,.972,shutter);
        b.box(v,h*.454,a,.212,.111,1.123,trim);
        for(const q of [-1,1]) layer(.74,()=>b.box(v+s*.055,h*.617,a+q*.221,.045,h*.229,.353,glass));
      }
      b.box(edgeX,1.13,door-.091,.137,2.223,.192,beam);
      b.box(edgeX,2.165,door-.194,.16,.069,.439,metal);
      layer(1.115,()=>b.box(edgeX,2.055,door-.342,.191,.191,.129,warm));
    }
    pitched(b,x,z,h,w,d,w<6?.871:1.55,green);
    for(const [i,[u,v]] of crates([x,z,w,d]).entries()) {
      const y=w>9?.12:0;
      if(u!==38.3) pallet(b,u,v,1.17,1.03,y);
      b.box(u,.537+y,v,.978,.691,.863,i%2?"#af783f":"#8e5e3a");
      for(const q of [-1,1]) b.box(u+q*.316,.543+y,v,.075,.732,.881,metal);
    }
  }
  return scribedBuilding(big?"Saltwind · bonded timber sheds":"Saltwind · crew shelter",b,view,lit,painted);
}

function verge(view,{Batch,rod}) {
  const {b,lit,layer,painted}=yardBatch(Batch);
  // The yellow markers lead from the benches to the gangway.
  for(const side of [-1,1]) {
    const v=side===1?4.977:.148;
    for(let i=0;i<6;i++) {
      const x=38.33+2.585*i;
      b.box(x,.063,v+.081*Math.sin(i),1.142,.022,.086,"#dbaf6a");
    }
  }
  for(const [x,z] of [[32.091,1.44],[37.308,4.522]]) {
    b.box(x,.117,z,.384,.183,.407,"#585344");
    b.box(x,1.281,z,.128,2.334,.141,beam);
    b.box(x,.263,z,.17,.285,.188,metal);
    b.box(x,2.24,z+.225,.09,.133,.744,wood);
    b.box(x,2.439,z,.18,.116,.178,metal);
    b.box(x,2.149,z+.529,.288,.089,.279,ink);
    b.box(x,1.829,z+.529,.237,.073,.231,iron);
    layer(1.34,()=>b.box(x,1.985,z+.529,.175,.273,.166,warm));
  }
  for(const [x,z] of [[40.39,5.54],[30.78,-1.45],[27.49,5.26]]) {
    for(let i=0;i<3;i++) {
      b.box(x+(i-1)*.201,.372,z,.194,.082,1.744,i===1?wood:planks);
      b.box(x+.296,.527+i*.173,z,.07,.159,1.75,wood);
    }
    for(const s of [-1,1]){
      b.box(x,.184,z+s*.618,.578,.323,.114,iron);
      b.box(x+.247,.63,z+s*.618,.081,.699,.103,metal);
    }
  }
  // Old cable reel and coils beside the loading boards.
  const cx=39.67,cz=-1.372;
  rod(b,[cx-.449,.545,cz],[cx+.418,.545,cz],.424,.424,iron,12);
  for(const s of [-1,1]) {
    rod(b,[cx+s*.378,.545,cz],[cx+s*.469,.545,cz],.512,.512,wood,14);
    rod(b,[cx+s*.438,.545,cz],[cx+s*.512,.545,cz],.146,.146,iron,9);
  }
  for(let i=0;i<13;i++) {
    const pos=cx+.051*(i-6);
    rod(b,[pos,.545,cz],[pos+.039,.545,cz],.443,.443,"#796445",8);
  }
  let seed=312;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const shoots=[];
  for(const [x,z,len,turn] of [
    [30.633,5.336,4,.013],[32.322,1.23,1.23,.83],[39.187,5.58,3.901,-.066],[30.624,-2.36,6.32,.219],
    [36.138,1.209,1.986,-.132],[38.93,-1.221,3.78,1.57],[29.668,6.369,2.74,.705],
    [45.64,5.78,5.889,.12],[49.91,.612,3.662,-.11],[55.245,4.627,3.435,-.253],
    [23.38,-1.716,6.77,-.01],[22.35,6.352,6.44,-.047],[35.593,-3.04,3.74,.031]
  ]) {
    const dx=Math.cos(turn),dz=Math.sin(turn);
    for(let i=0;i<3.36*len;i++) {
      const t=(rand()-.5)*len,u=(rand()-.5)*.443;
      const px=x+t*dx-u*dz,pz=z+t*dz+u*dx;
      const h=.691+rand()*.781;
      shoots.push({x:px,z:pz,size:h,kind:rand()<.154?1+Math.floor(rand()*3):0,yaw:6.28*rand()});
      if(rand()<.223) {
        const r=.103+rand()*.137;
        const at=j=>[px+Math.cos(j*1.257)*r,.014,pz+Math.sin(j*1.257)*r*.69];
        for(let j=0;j<5;j++) b.face(at(j),[px-.041,r*.67,pz+.066],at(j+1),j<2?"#968f76":"#747969");
      }
    }
  }
  const bend=flowerShoots(b,{offsetAt:()=>.063},shoots);
  const mesh=scribedBuilding("Saltwind · lamps, reel and wild flowers",b,view,lit,painted,bend);
  mesh.castShadow=false;
  return mesh;
}

export const officeSolids=[
  [36.11,-1.521,.996],[37.721,-1.521,1.017],[36.11,-.092,1.054],[37.721,-.091,1.071],
  [36.161,1.061,.308],[39.667,-1.372,.51],[32.091,1.44,.132],[37.308,4.522,.132],
  ...[[40.39,5.54],[30.78,-1.45],[27.49,5.26]].flatMap(([x,z])=>[[x,z-.412,.397],[x,z+.412,.397]])
];

export function portOffice(view,Q) {
  const desk=clerkOffice(view,Q),greenery=verge(view,Q);
  view.root.add(desk,greenery);
  view.tiles.track(desk,2.08);
  view.tiles.track(greenery,2.41);
  return desk;
}
