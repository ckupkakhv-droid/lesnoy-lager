// Compact articulated forestry forwarder. Positive Z is the direction
// of travel. Cab, suspension, tyre axles, bunk and boom have distinct
// pivots. A single set of meshes is shared by all four logging crews.
import {padHeight,wetTread} from "./skidway.js";

const rubber="#202725",iron="#333e3e",paint="#df8726",edge="#f4b241",
  brass="#dca759",line="#f4dfa5",shade="#9e501d",hydraulic="#a5a998",
  dark="#212d2b",steel="#616f6f",rim="#445051",brake="#b32d1d";
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=t=>(t=clamp(t),t*t*(3-2*t));

function forgeCab(b,prism,rod,near) {
  const box=(...args)=>b.box(...args);
  const slab=(lo,hi,z,w,d,c,r=.086)=>{
    const a=z-d,b0=z+d;
    prism(b,[[-w+r,a],[w-r,a],[w,a+r],[w,b0-r],[w-r,b0],[-w+r,b0],[-w,b0-r],[-w,a+r]],lo,hi,c,c);
  };
  // Longitudinal frame, differential, cross-members, counterweight.
  for(const s of [-1,1]) {
    box(.47*s,.543,-.132,.119,.291,4.52,iron);
    box(.6*s,.7,-1.23,.12,.187,2.52,steel);
    box(.62*s,.76,.58,.21,.203,.91,shade);
    box(.61*s,.95,.93,.176,.315,1.05,paint);
    if(near) {
      box(.707*s,.991,.948,.02,.058,1,line);
      box(.674*s,.73,.733,.081,.099,1.25,steel);
      box(.694*s,.616,.438,.177,.054,.612,rim);
      box(.773*s,.466,.438,.182,.047,.551,iron);
      box(.774*s,.331,.428,.21,.039,.488,steel);
      for(const z of [.206,.651]) box(.725*s,.47,z,.07,.309,.051,rim);
    }
  }
  for(const z of [-1.97,-.94,1.451]) {
    box(0,.429,z,1.55,.156,.159,dark);
    if(near)box(0,.38,z,.43,.251,.285,iron);
  }
  slab(.685,1.142,1.023,.659,.945,paint);
  slab(1.13,1.19,.902,.67,.769,edge);
  slab(1.13,1.299,1.816,.61,.547,paint);
  slab(.541,.683,2.247,.83,.198,rim,.134);
  slab(.412,.542,2.19,.734,.184,iron);
  box(0,.925,2.371,.829,.444,.051,dark);
  box(0,.67,2.423,.49,.136,.097,rubber);
  box(0,.658,2.481,.207,.041,.045,hydraulic);
  // Distinct grille, enamel hood and raised badge.
  if(near) {
    for(let i=0;i<6;i++) box(0,.777+i*.061,2.404,.724,.019,.027,i%2?steel:rim);
    box(0,.964,2.436,.115,.121,.043,brass,Math.PI/4);
    box(0,.964,2.467,.061,.061,.02,dark,Math.PI/4);
    box(0,1.306,1.892,.104,.032,.784,edge);
    for(const s of [-1,1]) {
      box(.408*s,1.301,1.94,.125,.027,.47,shade);
      for(let j=0;j<5;j++) box(.408*s,1.324,1.777+j*.076,.092,.026,.031,iron);
    }
  }
  for(const s of [-1,1]) {
    box(.535*s,1.015,2.314,.24,.286,.12,shade);
    box(.546*s,.98,2.385,.246,.235,.093,rim);
    box(.555*s,.806,2.385,.199,.073,.059,"#f99232");
    box(.753*s,.944,1.465,.446,.113,1.082,paint);
    box(.779*s,.887,1.48,.446,.066,1.024,shade);
    box(.747*s,.972,-1.46,.425,.078,2.245,paint);
    box(.738*s,.92,-1.46,.428,.046,2.185,shade);
    box(.743*s,.69,-2.496,.39,.557,.099,rubber);
    if(near) {
      for(let k=0;k<4;k++) box(.704*s,.618+k*.136,2.406,.105,.087,.078,k%2?line:dark);
      box(.738*s,.719,-2.563,.368,.143,.055,rim);
      box(.756*s,.716,-2.604,.15,.097,.04,brake);
      box(.671*s,.565,-2.59,.097,.085,.044,line);
      box(.966*s,.907,-1.374,.029,.045,2.047,line);
      for(const z of [-2.276,-1.241,-.575]) box(.976*s,.979,z,.021,.058,.129,brass);
    }
  }
  box(0,.718,-2.414,1.68,.189,.141,iron);
  box(0,.853,-1.351,1.28,.188,2.32,steel);
  for(const z of [-2.202,-.708]) {
    box(0,1.021,z,1.642,.111,.144,iron);
    for(const s of [-1,1]) {
      box(.799*s,1.553,z,.096,1.25,.134,rim,-s*.041);
      box(.823*s,2.095,z,.106,.181,.143,edge,-s*.041);
      if(near) box(.775*s,1.186,z,.149,.124,.179,paint);
    }
  }
  // Tapered cabin. The windscreen leans back, side panes have rubber
  // gaskets and narrow pillars. A visor and seals frame the tinted panes.
  slab(1.166,1.236,.863,.718,.587,iron,.068);
  slab(2.082,2.181,.836,.757,.668,paint);
  slab(2.175,2.228,.836,.699,.616,edge);
  slab(2.055,2.097,.836,.776,.71,shade);
  const corners=(x,y)=>[x*(.64-.016*y),1.209+.877*y,1.455-.148*y];
  for(const s of [-1,1]) {
    rod(b,corners(s,0),corners(s,1),.061,.06,dark,5);
    box(.642*s,1.65,.299,.113,.898,.126,iron);
    box(.667*s,1.661,.755,.046,.832,.049,iron);
    box(.66*s,1.27,.825,.093,.074,1.084,shade);
    box(.647*s,2.239,.851,.115,.078,1.12,rim);
    if(near){
      box(.714*s,1.13,.584,.053,.041,.206,iron);
      box(.65*s,2.007,1.315,.096,.063,.366,iron);
      box(.77*s,1.93,1.375,.312,.046,.042,rim);
      box(.924*s,1.846,1.366,.089,.226,.159,dark);
      box(.95*s,1.846,1.374,.066,.171,.12,hydraulic);
      rod(b,[s*.499,1.285,1.469],[s*.246,1.461,1.443],.014,.014,iron,4);
      rod(b,[s*.458,1.372,1.45],[s*.058,1.486,1.448],.019,.018,dark,4);
      box(.52*s,2.169,1.527,.234,.148,.085,rim);
    }
    // Guard rails protect the roll cage behind the driver.
    box(.591*s,1.68,.155,.095,1.095,.073,dark);
  }
  for(let i=0;i<5;i++) box(0,1.328+.165*i,.154,1.139,.052,.054,rim);
  box(0,1.731,1.383,.057,.809,.074,rim);
  if(near) {
    // Tall exhaust, heat shield, rain cap, air filter, warning beacon.
    rod(b,[.768,.689,.07],[.768,2.36,.07],.069,.061,rubber,8);
    rod(b,[.768,1.036,.07],[.768,1.82,.07],.102,.1,steel,8);
    for(let j=0;j<4;j++) rod(b,[.768,1.086+j*.219,.07],[.768,1.119+j*.219,.07],.106,.108,iron,7);
    rod(b,[.768,2.33,.07],[.767,2.398,-.081],.065,.054,dark,8);
    rod(b,[-.743,.75,.054],[-.743,1.98,.054],.066,.068,rim,7);
    rod(b,[-.743,1.791,.054],[-.743,1.999,.054],.099,.126,dark,8);
    rod(b,[-.399,2.23,.625],[-.399,2.59,.627],.013,.01,iron,4);
    for(let i=0;i<5;i++) box(0,2.247,.484+i*.143,1.254,.038,.045,shade);
    box(.443,2.276,.681,.218,.088,.207,iron);
    rod(b,[.443,2.321,.681],[.443,2.454,.681],.089,.075,"#ed6f24",8);
  }
  const glass=b.ps.length/3;
  const pane="#367483";
  for(const s of [-1,1]) {
    const m=(y,z)=>[s*.65,y,z];
    const front=(x,y)=>[s*x,1.246+y*.81,1.452-y*.145];
    b.quad(front(.021,0),front(.649,0),front(.633,1),front(.021,1),pane);
    b.quad(m(1.235,.307),m(1.235,1.445),m(2.07,1.298),m(2.07,.307),"#2b5361");
  }
  b.box(0,1.668,.284,1.25,.828,.042,pane);
  if(near) b.box(-.025,1.09,2.416,.062,.047,.016,line);
  const lights=b.ps.length/3;
  for(const s of [-1,1]) {
    box(.546*s,.986,2.444,.166,.14,.037,"#ffe3a2");
    if(near) {
      box(.52*s,2.17,1.578,.168,.084,.026,"#fff4bf");
      box(.789*s,.951,2.038,.168,.071,.047,"#ffd080");
    }
  }
  const mesh=b.mesh(near?"Forwarder · cab, engine, winch and bunks":"Forwarder · cab at distance");
  const level=new Float32Array(b.ps.length/3);
  level.fill(1,glass,lights);
  level.fill(2,lights);
  const Attribute=mesh.geometry.attributes.position.constructor;
  mesh.geometry.setAttribute("surface",new Attribute(level,1));
  return mesh;
}


// Inexpensive view-dependent reflections use the existing Lambert lighting,
// plus a sky and treeline gradient on the curved glass and polished edges.
export function enamel(material,light) {
  material.customProgramCacheKey=()=>"forwarder-windows-v2";
  material.onBeforeCompile=shader=>{
    shader.uniforms.dayColour=light;
    shader.vertexShader="attribute float surface; varying float coating; varying vec3 localCab;\n"+
      shader.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        coating=surface;
        localCab=position;
      `);
    shader.fragmentShader="uniform vec4 dayColour; varying float coating; varying vec3 localCab;\n"+
      shader.fragmentShader.replace("#include <opaque_fragment>",`
        float night=dayColour.z;
        if(coating>1.5) {
          outgoingLight+=vec3(3.41,1.56,.36)*(.18+.82*night);
        } else {
          vec3 eye=normalize(vViewPosition);
          vec3 bounce=reflect(-eye,normal);
          vec3 world=vec3(bounce*mat3(viewMatrix));
          float shine=clamp(dot(bounce,normalize(vec3(.33,.86,.27))),0.,1.);
          if(coating>.5) {
            float t=world.x*4.+world.z*2.;
            float line=.12+.08*sin(t*2.15)+.04*sin(t*7.7)+.09*(localCab.y-1.6);
            float horizon=smoothstep(line-.046,line+.055,world.y);
            float streak=smoothstep(.45,.46,localCab.y*.31+localCab.x*.24)*
              (1.-smoothstep(.48,.53,localCab.y*.31+localCab.x*.24));
            vec3 sky=mix(vec3(.047,.134,.109),vec3(.31,.562,.664),horizon);
            float edge=pow(max(0.,1.-abs(dot(eye,normal))),2.);
            outgoingLight=mix(outgoingLight*.34,sky,(.35+edge*.49)*(1.-night*.8));
            outgoingLight+=vec3(.135,.18,.19)*(.04+.65*streak+pow(shine,14.))*(1.-night*.85);
            outgoingLight+=vec3(.112,.047,.015)*night*smoothstep(1.84,2.1,localCab.y);
          } else {
            float dirt=1.-smoothstep(.16,1.32,localCab.y);
            float dirtHue=fract(dot(floor(localCab*21.),vec3(.378,.673,.449)));
            outgoingLight=mix(outgoingLight,outgoingLight*vec3(.71,.63,.54),dirt*dirtHue);
            outgoingLight+=vec3(.86,.64,.44)*(.11*pow(shine,22.)+.025*max(0.,world.y))*(1.-night);
          }
        }
        #include <opaque_fragment>
      `);
  };
}

function tyre(b,near) {
  const edges=near?18:10;
  // A tyre is a lathed cross section running along X. The opposite
  // wheel is rotated instead of using a negative determinant.
  const at=(i,x,r)=>{
    const a=2*Math.PI*i/edges;
    return [x,r*Math.sin(a),r*Math.cos(a)];
  };
  const bands=near?[
    [-.176,.113,rim],[-.176,.334,rubber],[-.128,.391,"#303534"],
    [.135,.391,rubber],[.172,.351,"#3d413e"],[.187,.263,"#2c3432"],
    [.165,.242,iron],[.177,.209,edge],[.129,.176,shade],[.153,.103,paint],
    [.192,.098,steel],[.209,.067,iron]
  ]:[[-.176,.191,rubber],[-.166,.401,rubber],[.166,.401,rubber],[.17,.23,"#39403c"],[.177,.16,edge],[.177,.074,shade]];
  for(let i=0;i<edges;i++){
    let first=at(i,...bands[0]),end=at(i+1,...bands[0]);
    b.face([bands[0][0],0,0],first,end,iron);
    for(let j=1;j<bands.length;j++) {
      const next=at(i,...bands[j]),nextEnd=at(i+1,...bands[j]);
      b.quad(first,end,nextEnd,next,bands[j][2],.91+(i%3)*.06);
      first=next;end=nextEnd;
    }
    b.face([bands.at(-1)[0],0,0],first,end,rim);
    if(!near) continue;
    // Alternating herringbone lugs and six exposed wheel nuts.
    for(const s of [-1,1]) {
      const a=at(i+.02,.003*s,.429),c=at(i+.25,.146*s,.42),d=at(i+.61,.146*s,.42),e=at(i+.36,.003*s,.429);
      b.quad(a,c,d,e,"#3e4239");
      b.quad(at(i+.02,.003*s,.394),at(i+.25,.146*s,.388),c,a,iron);
      b.quad(c,at(i+.25,.146*s,.388),at(i+.61,.146*s,.388),d,rubber);
    }
    if(i%3===0) {
      b.quad(at(i-.31,.168,.126),at(i+.31,.168,.126),at(i+.25,.168,.167),at(i-.25,.168,.167),hydraulic);
    }
  }
  return b.mesh("Forwarder · chevron tyre and inset hub");
}

// A short folding log loader. Hydraulic piston and outriggers share the
// pivot with their arm. The boom swings out to the wood at each stop.
function craneParts(Batch,rod) {
  const arm=new Batch(),jib=new Batch(),grip=new Batch();
  for(const s of [-1,1]) {
    const x=s*.105;
    rod(arm,[x,0,0],[x,1.62,-.116],.121,.089,shade,5);
    rod(arm,[s*.18,.077,.034],[s*.18,.68,-.102],.071,.057,iron,6);
    rod(arm,[s*.18,.65,-.102],[s*.16,1.439,-.176],.035,.037,hydraulic,6);
    rod(jib,[s*.068,.06,0],[s*.068,.13,-1.57],.082,.069,paint,5);
    rod(jib,[s*.113,.158,-.34],[s*.11,.235,-1.508],.026,.03,iron,5);
  }
  rod(arm,[0,.11,.015],[0,1.59,-.116],.19,.139,paint,6);
  rod(arm,[-.186,1.61,-.114],[.186,1.61,-.114],.108,.108,steel,8);
  rod(jib,[0,.135,-1.491],[0,.126,-2.16],.089,.061,rim,6);
  rod(jib,[0,.126,-2.14],[0,-.058,-2.14],.087,.078,iron,6);
  grip.box(0,-.16,0,.378,.21,.205,edge);
  for(const s of [-1,1]){
    rod(grip,[s*.15,-.14,0],[s*.296,-.372,0],.066,.055,rim,6);
    rod(grip,[s*.296,-.372,0],[s*.09,-.535,0],.061,.026,dark,6);
  }
  return [arm.mesh("Forwarder · hydraulic pedestal"),jib.mesh("Forwarder · boom"),grip.mesh("Forwarder · grapple")];
}

function bunk(Batch,cylinder) {
  const logs=new Batch();
  for(let row=0;row<3;row++) {
    for(let j=0;j<4-row;j++) {
      cylinder(logs,(j-(3-row)*.5)*.352,.183+row*.301,Math.sin(j*4+row)*.04,.178,2.21+.068*Math.cos(j+row),8,
        ["#7f4826","#a66932","#70462e"][(j+row)%3],j%2?"#edb265":"#ce9250");
    }
  }
  for(const z of [-.723,.723]) {
    logs.box(0,.962,z,.474,.032,.064,dark);
    for(const s of [-1,1]) logs.box(s*.48,.6,z,.044,.88,.064,dark,s*.509);
  }
  return logs.mesh("Forwarder · timber secured in the bunk");
}


// Angles are a pure function of travelled distance. A restored truck
// and a continuously simulated truck have the same suspension and pose.
export function craneMotion(progress) {
  const phase=(a,b)=>ease((progress-a)/(b-a));
  const swing=phase(.06,.303)-phase(.696,.85);
  const hoist=phase(0,.15)-phase(.278,.466)+phase(.537,.695)-phase(.85,.935);
  const down=phase(.29,.443)-phase(.545,.679);
  const drop=phase(.852,.932)-phase(.943,1);
  const carrying=progress>.482 && progress<.938;
  return {yaw:swing*1.04,pitch:.162+.247*hoist-1.024*down-.781*drop,
    length:1+.148*down-.358*(phase(.73,.88)-phase(.934,1)),carrying,placed:progress>=.938};
}

export function makeForwarders({Batch,Group,Instances,Matrix,rod,prism,cylinder},light) {
  const close=forgeCab(new Batch(),prism,rod,true);
  const far=forgeCab(new Batch(),prism,rod,false);
  far.material.dispose();far.material=close.material;
  enamel(close.material,light);
  const tread=tyre(new Batch(),true),small=tyre(new Batch(),false);
  const movable=craneParts(Batch,rod);
  const timber=bunk(Batch,cylinder),bundle=new Batch();
  cylinder(bundle,0,0,0,.175,2.13,8,"#9d5730","#eac17d");
  const hanging=bundle.mesh("Forwarder · loose stem");
  const axles=[1.451,-.94,-1.97];
  const wheelMatrix=new Matrix(),spin=new Matrix();
  return index=>{
    const truck=new Group(),body=close.clone(),logs=timber.clone();
    const [arm,reach,grip]=movable.map(m=>m.clone());
    const stem=hanging.clone();
    arm.rotation.order="YXZ";
    truck.name="Saltwind · forestry forwarder "+(index+1);
    const wheels=new Instances(tread.geometry,tread.material,6);
    wheels.name="Forwarder · six turning wheels";
    wheels.receiveShadow=true;
    wheels.castShadow=false;
    arm.position.set(0,.889,-.147);
    reach.position.set(0,1.61,-.114);
    logs.position.set(0,1.082,-1.455);
    arm.add(reach);
    reach.add(grip);
    grip.position.set(0,-.058,-2.14);
    body.add(logs,arm,stem);
    truck.add(body,wheels);
    let last=-100;
    const paint=(pose,crew,level,d,quiet,fx,origin,map)=>{
      const near=d<9.5;
      const {x,z,yaw,steering,drive,speed,load}=pose;
      truck.visible=true;
      body.geometry=near?close.geometry:far.geometry;
      wheels.geometry=near?tread.geometry:small.geometry;
      const cs=Math.cos(yaw),sn=Math.sin(yaw);
      const fy=padHeight(x+sn*1.451,z+cs*1.451),by=padHeight(x-1.6*sn,z-1.6*cs);
      const h=(fy+by)*.5;
      truck.position.set(x,h+.007,z);
      truck.rotation.set(Math.atan2(by-fy,3.051),yaw,0,"YXZ");
      const sway=quiet?0:speed*(.014*Math.sin(drive*1.45)+.012*Math.sin(drive*4.32));
      body.rotation.set(sway,-steering*.036,quiet?0:-.037*steering*speed+sway*.49);
      body.position.y=(load?-.026:0)+sway;
      const lift=craneMotion(crew.phase==="cut" && !quiet?crew.progress:0);
      arm.rotation.y=lift.yaw;
      reach.rotation.x=lift.pitch;
      reach.scale.z=lift.length;
      grip.rotation.x=-lift.pitch;
      grip.scale.z=1/lift.length;
      const loose=crew.phase==="cut" && !quiet;
      stem.visible=loose;
      if(stem.visible) {
        const stretch=2.14*lift.length;
        const sin=Math.sin(lift.pitch),cos=Math.cos(lift.pitch);
        const length=.114+stretch*cos+.058*sin;
        stem.position.set(-Math.sin(lift.yaw)*length,.889+1.61-.058*cos+stretch*sin-.387,-.147-length*Math.cos(lift.yaw));
        if(!lift.carrying) {
          if(lift.placed) stem.position.set(0,1.254,-1.358);
          else stem.position.set(-1.435,.193,-.987);
        }
      }
      // The crane arm remains on the vehicle while it is unloaded.
      logs.visible=load>0;
      const settle=crew.phase==="haul" && !quiet ? .19+.81*ease(crew.elapsed/.49):1;
      logs.scale.set(.73+level*.084,(.58+Math.min(1,load/115)*.42)*settle,.84+level*.051);
      const wheelPhase=drive/.423;
      let j=0;
      for(const az of axles) for(const side of [-1,1]) {
        const steer=steering*(az>0?.467:az< -1.5?-.161:0);
        const bob=quiet?0:.009*Math.sin(drive*2.7+az+.4*side)*speed;
        wheelMatrix.makeRotationY(steer+(side<0?Math.PI:0));
        spin.makeRotationX(side*wheelPhase);
        wheelMatrix.multiply(spin).setPosition(side*.733,.42+bob,az);
        wheels.setMatrixAt(j++,wheelMatrix);
      }
      wheels.instanceMatrix.needsUpdate=true;
      if(!wheels.boundingSphere) {
        wheels.computeBoundingSphere();
        wheels.boundingSphere.radius+=.54;
      }
      if(near && !quiet && Math.abs(last-drive)>.396 && speed>.22) {
        last=drive;
        for(const sign of [-1,1]) {
          const wx=x+.725*sign*cs,wz=z-.725*sign*sn;
          const vx=.64*sign*cs-.77*sn,vz=-.64*sign*sn-.77*cs;
          if(wetTread(map,wx+1.45*sn,wz+1.45*cs))
            fx.splash(origin.x+wx+1.44*sn,h+.17,origin.z+wz+1.44*cs,vx,vz);
          if(wetTread(map,wx-1.95*sn,wz-1.95*cs))
            fx.splash(origin.x+wx-2.09*sn,h+.16,origin.z+wz-2.09*cs,vx,vz);
          else if((Math.floor(drive*1.65)%2?1:-1)===sign)
            fx.burst("step",origin.x+wx-2.21*sn,h+.15,origin.z+wz-2.21*cs);
        }
      }
    };
    return {root:truck,paint,body,logs,arm,reach,grip,wheels,stem};
  };
}
