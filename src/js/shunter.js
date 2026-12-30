// Short-wheelbase industrial diesel and side-dump mine cars.
// Local +X points towards the buffer stop, +Z towards the mine office.
import {enamel} from "./forwarder.js";
import {railBed,tipper} from "./freight.js";
const iron="#303d3d",dark="#1f2829",spring="#485252",rim="#969d92",steel="#61716e",
  enamelGreen="#27615e",shade="#234745",highlight="#598581",yellow="#d89033",brass="#e1ad50",
  bone="#f0dbad",oxide="#954936",edge="#b46926",rubber="#242d2d",red="#bd3829";
const both=[-1,1];

function outlineBox(b,corners,z,material,lip,ends=material) {
  const ring=(i,s)=>[...corners[i],s*z];
  for(let i=0;i<corners.length;i++) {
    const j=(i+1)%corners.length;
    b.quad(ring(i,-1),ring(i,1),ring(j,1),ring(j,-1),i===2?lip:material);
  }
  for(let i=1;i<corners.length-1;i++) {
    b.face(ring(0,1),ring(i,1),ring(i+1,1),ends);
    b.face(ring(0,-1),ring(i+1,-1),ring(i,-1),ends);
  }
}
function stripe(b,x,w,y,h,z,c) {
  const a=h*.75;
  const side=z<0?-1:1;
  b.quad([x,y,z],[x+w*side,y,z],[x+w*side+a,y+h,z],[x+a,y+h,z],c);
}
function coupler(b,x,side,rod) {
  b.box(x+side*.084,.528,0,.22,.114,.176,iron);
  b.box(x+side*.172,.53,0,.084,.138,.211,spring);
  rod(b,[x+side*.172,.443,0],[x+side*.172,.624,0],.041,.043,rim,7);
  for(const s of both) {
    const z=.388*s;
    rod(b,[x,.568,z],[x+side*.094,.568,z],.062,.062,iron,7);
    rod(b,[x+side*.091,.568,z],[x+side*.122,.568,z],.102,.093,rubber,9);
  }
}

export function buildShunter(b,rod) {
  // Lower sill and the open gap around the axle boxes.
  b.box(.013,.555,0,3.036,.223,1.013,iron);
  b.box(-.138,.408,0,1.16,.282,.819,dark);
  b.box(0,.726,0,3.14,.092,1.38,shade);
  for(const s of both) {
    b.box(.008,.736,.678*s,3.12,.071,.038,brass);
    b.box(-.15,.479,.504*s,1.15,.281,.074,steel);
    b.box(-.15,.474,.549*s,1.043,.226,.038,iron);
    b.box(-.15,.493,.577*s,.782,.14,.028,spring);
    for(const x of [-.419,.127]) b.box(x,.497,.598*s,.049,.185,.031,rim);
    b.box(s*1.516,.585,0,.109,.272,1.387,oxide);
    coupler(b,s*1.556,s,rod);
    for(const x of [-1.073,.946]) {
      b.box(x,.62,.598*s,.432,.074,.068,iron);
      for(const k of both) {
        b.box(x+k*.185,.554,.612*s,.059,.15,.065,rim);
        b.box(x+k*.182,.553,.62*s,.076,.042,.081,steel);
      }
      b.box(x,.628,.628*s,.221,.094,.017,oxide);
      for(let j=-1;j<=1;j++) b.box(x+j*.083,.628,.643*s,.026,.024,.012,brass);
    }
  }
  // Radiused cab and pitched rain cap.
  outlineBox(b,[[-1.398,.781],[-.212,.781],[-.212,1.26],[-.265,1.96],[-1.384,1.96]],.588,enamelGreen,highlight);
  b.box(-.823,1.29,0,1.186,.074,1.205,bone);
  b.box(-.836,1.949,0,1.395,.083,1.335,shade);
  for(const s of both) {
    const cap=[[ -.731,1.939],[-.677,2.015],[-.27,2.089],[.27,2.089],[.677,2.015],[.731,1.939]];
    const point=(j,x)=>[x,cap[j][1],s*cap[j][0]];
    for(let j=0;j<2;j++) {
      b.quad(point(j,-1.536),point(j,-.114),point(j+1,-.114),point(j+1,-1.536),shade);
      for(const x of [-1.536,-.114]) b.face(point(j,x),point(j+1,x),[x,1.947,0],steel);
    }
    b.box(-.827,1.957,s*.695,1.451,.057,.038,brass);
    b.box(-.773,1.61,s*.602,1.024,.531,.035,shade);
    b.box(-.892,1.093,s*.606,.591,.281,.032,shade);
    b.box(-.89,1.093,s*.627,.545,.226,.03,enamelGreen);
    b.box(-.698,1.164,s*.664,.112,.028,.046,brass);
    b.box(-.853,1.615,s*.64,.047,.458,.044,highlight);
    b.box(-.79,1.342,s*.636,1.121,.044,.072,highlight);
    b.box(-1.362,1.228,s*.645,.044,.746,.043,brass);
    b.box(-.233,1.197,s*.649,.044,.675,.042,brass);
    for(const y of [.325,.53]) {
      b.box(-1.354,y,s*.693,.399,.043,.147,steel);
      b.box(-1.354,y+.012,s*.77,.401,.038,.023,brass);
    }
    for(const x of [-1.527,-1.185]) b.box(x,.544,s*.707,.035,.43,.041,iron);
    for(const x of [-1.399,-.245]) {
      b.box(x,1.656,s*.301,.041,.452,.482,rubber);
      b.box(x+(x< -1?-.025:.022),1.425,s*.309,.051,.037,.489,highlight);
    }
    b.box(-1.418,1.049,s*.326,.061,.101,.106,iron);
    b.box(-1.455,1.049,s*.326,.036,.068,.081,red);
    // Handrails, bolster and the yellow hood inspection doors.
    rod(b,[-.09,1.35,s*.662],[1.387,1.35,s*.662],.019,.019,bone,6);
    for(const x of [-.084,.656,1.386]) {
      rod(b,[x,.768,s*.662],[x,1.346,s*.662],.018,.018,brass,5);
      b.box(x,.808,s*.661,.068,.072,.037,iron);
    }
    for(const [x,c] of [[.061,.418],[.733,.794]]) {
      b.box(x,1.036,s*.499,c,.398,.031,edge);
      b.box(x,1.042,s*.524,c-.034,.37,.033,yellow);
      b.box(x,.922,s*.544,.09,.026,.024,brass);
    }
    b.box(.753,1.081,s*.543,.617,.209,.023,iron);
    for(let i=0;i<8;i++) b.box(.49+.075*i,1.079,s*.558,.031,.189,.031,steel,-.067);
    b.box(.056,1.097,s*.548,.313,.158,.036,shade);
    // The two brass numerals on both number plates read 07.
    const line=(x,y,w,h)=>b.box(.056+x*s,y,s*.573,w,h,.014,bone);
    for(const y of [1.051,1.143]) line(-.059,y,.053,.016);
    line(-.086,1.097,.014,.109);line(-.032,1.097,.014,.109);
    line(.055,1.143,.064,.017);line(.082,1.097,.016,.112);
    for(const x of [-1.481,1.428]) stripe(b,x,.044,.49,.147,.659*s,bone);
  }
  b.box(-.824,2.039,0,1.427,.099,.542,shade);
  for(const x of [-1.39,-.993,-.595,-.197]) b.box(x,2.092,0,.025,.019,.527,steel);
  b.box(-.835,2.108,0,.42,.045,.486,steel);
  for(let j=-2;j<=2;j++) b.box(-.835+j*.07,2.137,0,.039,.02,.416,iron);
  rod(b,[-.332,2.081,.151],[-.332,2.401,.151],.018,.011,iron,6);
  b.box(-1.19,1.997,.005,.16,.174,.166,iron);
  rod(b,[-1.19,2.096,.004],[-1.19,2.178,.004],.076,.065,brass,9);

  // Louvred radiator, rounded bonnet and exhaust guard.
  outlineBox(b,[[-.202,.775],[1.461,.775],[1.461,1.199],[1.343,1.332],[-.202,1.332]],.493,yellow,brass);
  b.box(.579,1.342,0,1.579,.046,1.057,brass);
  b.box(1.478,1.031,0,.064,.471,.831,rubber);
  for(let i=-4;i<=4;i++) b.box(1.516,1.037,i*.082,.038,.384,.026,steel);
  b.box(1.535,1.097,0,.035,.037,.799,brass);
  b.box(1.554,1.08,0,.036,.106,.136,oxide);
  b.box(1.579,1.08,0,.026,.035,.108,bone);
  for(const s of both) {
    rod(b,[1.458,1.255,.31*s],[1.627,1.255,.31*s],.115,.097,iron,10);
    rod(b,[1.608,1.255,.31*s],[1.628,1.255,.31*s],.109,.101,brass,10);
    b.box(1.485,.887,.517*s,.075,.26,.038,iron);
    rod(b,[1.491,.982,.517*s],[1.556,1.12,.46*s],.023,.023,bone,6);
  }
  b.box(.283,1.383,0,.556,.064,.789,edge);
  for(const [y,r,h,c] of [[1.42,.116,.058,steel],[1.55,.085,.23,iron],[1.681,.112,.079,dark],[1.772,.072,.146,spring],[1.847,.107,.028,dark]]) {
    rod(b,[.382,y-h/2,-.206],[.382,y+h/2,-.206],r,r,c,10);
  }
  for(const y of [1.49,1.542,1.594]) b.box(.38,y,-.295,.153,.017,.016,rim);
  for(const s of both) {
    rod(b,[-.423,1.872,s*.594],[-.293,1.815,s*.811],.018,.018,rim,5);
    b.box(-.289,1.754,s*.81,.059,.151,.077,iron);
  }
  const glass=b.ps.length/3;
  for(const s of both) {
    b.box(-.801,1.616,s*.627,.946,.428,.019,"#47797d");
    b.box(-.222,1.659,s*.301,.018,.381,.405,"#85a9a7");
    b.box(-1.428,1.659,s*.301,.018,.381,.405,"#4d7e7d");
    b.box(-.256,1.754,s*.811,.009,.122,.059,"#719091");
  }
  const lights=b.ps.length/3;
  for(const s of both) rod(b,[1.627,1.255,s*.31],[1.637,1.255,s*.31],.082,.081,"#ffe2a4",10);
  return {glass,lights};
}

function railWheel(b,r,rod,loco) {
  // The face on the negative side uses a second instance turned about Y.
  rod(b,[0,0,-.056],[0,0,.046],r,r,steel,14);
  rod(b,[0,0,.046],[0,0,.056],r*.826,r*.81,iron,12);
  rod(b,[0,0,.054],[0,0,.081],r*.62,r*.571,loco?oxide:spring,10);
  rod(b,[0,0,.079],[0,0,.105],r*.32,r*.284,rim,8);
  rod(b,[0,0,.103],[0,0,.114],r*.139,r*.131,iron,7);
  for(let i=0;i<5;i++) {
    const theta=i*Math.PI*2/5,dx=Math.cos(theta)*r*.432,dy=Math.sin(theta)*r*.432;
    b.box(dx,dy,.085,.028,.026,.019,loco?brass:rim);
  }
}
function wheelSet(root,Q,loco) {
  const {Batch,rod,Instances,Matrix}=Q;
  const r=loco ? .239 : .188;
  const b=new Batch();
  railWheel(b,r,rod,loco);
  const wheel=b.mesh("Stone Pass · flanged wheelset");
  const mesh=new Instances(wheel.geometry,wheel.material,loco?4:12);
  mesh.name=loco?"Stone Pass · diesel wheelsets":"Stone Pass · tipper wheelsets";
  mesh.receiveShadow=true;
  const matrix=new Matrix();
  root.add(mesh);
  let angle=null;
  function draw(travel,count) {
    const n=loco?1:count;
    if(angle===travel && mesh.count===n*4) return;
    angle=travel;mesh.count=n*4;
    for(let w=0,i=0;w<n;w++) for(const front of both) for(const side of both) {
      const x=loco?(front<0?-1.073:.946):-railBed.first-w*railBed.pitch+front*.89;
      matrix.makeRotationZ(-travel/r).setPosition(x,.229+r,side*.553);
      // Rz * Ry(pi) gives the same direction of rolling on the other rail.
      if(side<0) {
        const e=matrix.elements;
        e[0]*=-1;e[1]*=-1;e[10]*=-1;
      }
      mesh.setMatrixAt(i++,matrix);
    }
    mesh.instanceMatrix.needsUpdate=true;
  }
  draw(0,3);
  mesh.computeBoundingSphere();
  mesh.boundingSphere.radius+=.024;
  return {mesh,draw};
}

export function oreReceiver(b,rod) {
  // Slotted hopper and a shielded chain conveyor on the far side of the
  // track. Both the wooden joinery and its footpath stay on the south.
  const z=railBed.z;
  const house=-21.158;
  const col=["#7f6750","#988166","#856851","#735b4b"];
  b.box(-26.771,.033,z-1.528,12.8,.143,1.848,"#786f60");
  b.box(-26.771,.108,z-1.536,12.68,.071,1.711,"#4d4d46");
  b.box(-27.73,.171,z-1.47,10.59,.134,1.216,"#282e2f");
  for(let i=0;i<3;i++) {
    const x=railBed.end-railBed.first-i*railBed.pitch;
    for(const s of both) {
      b.box(x,.308,z-1.469+s*.611,3.18,.211,.104,iron);
      b.box(x,.428,z-1.469+s*.615,3.18,.046,.146,s===1?steel:edge);
    }
    for(let j=-5;j<=5;j++) {
      b.box(x+j*.26,.233,z-1.462,.067,.102,1.171,j%2?steel:spring);
      b.box(x+j*.26,.293,z-1.462,.067,.019,1.147,rim);
    }
    for(const s of both) {
      const at=x+s*1.492;
      b.box(at,.306,z-1.472,.155,.276,1.43,steel);
      b.box(at,.458,z-1.462,.137,.039,1.421,brass);
      b.box(at,.28,z-2.174,.118,.379,.121,edge);
    }
    const west=x-1.46;
    for(let j=0;j<7;j++) stripe(b,west+.42*j,.203,.246,.107,z-2.139,yellow);
  }
  // Weigh house with a sloped sheet-metal roof and a fenced platform.
  const gate=z-1.851;
  b.box(house,.159,gate,2.111,.287,1.22,"#686960");
  b.box(house,.311,gate,1.937,.131,1.198,iron);
  for(let j=0;j<9;j++) b.box(house,.451+.139*j,gate,1.829,.137,1.085,col[j%4]);
  for(const s of both) {
    for(const r of both) b.box(house+.88*s,1.002,gate+.497*r,.094,1.254,.128,shade);
    b.box(house+.913*s,1.188,gate,.038,.544,.779,bone);
    b.box(house+.943*s,1.198,gate,.045,.438,.67,"#496764");
    b.box(house+.966*s,1.203,gate,.025,.447,.055,bone);
    b.box(house,1.144,gate+s*.555,1.418,.647,.046,bone);
    b.box(house,1.153,gate+s*.598,1.291,.514,.044,"#527378");
    for(const x of [-.223,.223]) b.box(house+x,1.164,gate+s*.624,.055,.521,.038,bone);
    b.box(house,.853,gate+s*.622,1.507,.064,.109,shade);
  }
  b.box(house,1.652,gate,2.104,.147,1.36,shade,-.079);
  for(let j=-5;j<=5;j++)
    b.box(house+.201*j,1.748-j*.0159,gate,.021,.057,1.377,highlight);
  rod(b,[house-.57,1.681,gate],[house-.57,2.221,gate],.071,.054,iron,7);
  rod(b,[house-.57,2.18,gate],[house-.57,2.259,gate],.117,.116,rim,7);
  for(let j=0;j<5;j++) {
    const x=-19.888+j*.302;
    b.box(x,.237,gate,.268,.281,.816,col[j%4]);
    b.box(x,.393,gate,.28,.035,.871,brass);
  }
  // Timber retaining wall and end posts. Leave a small clear gap for the
  // rail head, the wheel flange and the discharge door.
  for(let i=0;i<6;i++) {
    const x=-32.33+2.414*i;
    b.box(x,.421,z-2.493,.133,.797,.119,iron);
    b.box(x,.793,z-2.49,.17,.132,.144,brass);
    if(i<5) for(const y of [.42,.683]) b.box(x+1.207,y,z-2.506,2.38,.059,.066,spring);
  }
  for(let j=0;j<7;j++) {
    const x=-32.68+j*2.253;
    b.box(x,-.098,z-2.153,2.296,.36,.863,col[j%4]);
  }
}

function oreCars(root,Q) {
  const {Batch,Group,rod,finish}=Q;
  const deck=new Batch(),bin=new Batch(),gate=new Batch();
  // Common fixed frame, brake gear and coupler.
  deck.box(0,.516,0,2.824,.139,1.051,iron);
  deck.box(0,.611,0,2.757,.094,1.164,spring);
  deck.box(0,.564,.526,2.721,.047,.065,brass);
  for(const s of both) {
    coupler(deck,s*1.417,s,rod);
    for(const end of both) {
      const x=end*.888;
      deck.box(x,.537,s*.59,.388,.149,.051,steel);
      deck.box(x,.56,s*.621,.327,.057,.026,iron);
    }
    deck.box(s*.981,.654,-.533,.134,.151,.144,edge);
    rod(deck,[s*.899,.693,-.56],[s*1.08,.693,-.56],.057,.057,rim,7);
    deck.box(s*1.239,.618,.593,.104,.08,.067,oxide);
  }
  // The open side is an independent top-hinged gate. The load rolls out
  // over the low hinge while the wheelset stays on both rails.
  bin.box(0,.69,0,2.682,.091,1.089,"#664836");
  for(const s of both) {
    const x=1.311*s;
    bin.box(x,.971,0,.104,.538,1.094,"#92674a");
    bin.box(x,1.258,0,.137,.072,1.118,steel);
    for(const side of both) bin.box(x,.96,side*.519,.092,.598,.063,iron);
    bin.box(x*1.035,1.047,0,.063,.074,1.133,spring);
    bin.box(x*1.034,.773,0,.071,.087,1.131,spring);
    bin.box(x,1.216,-.561,.109,.124,.097,brass);
  }
  for(const s of both) {
    const panel=s===1?bin:gate;
    const z=s*.526;
    for(let i=0;i<4;i++) panel.box(0,.791+.132*i,z,2.566,.13,.059,["#896241","#99694a","#9d7453","#aa7e53"][i]);
    for(let y of [.739,1.239]) panel.box(0,y,s*.535,2.711,.083,.124,steel);
    for(let j=0;j<=5;j++) {
      const x=-1.27+j*.508;
      panel.box(x,.975,s*.574,.069,.459,.069,spring);
      for(const y of [.822,1.156]) panel.box(x,y,s*.615,.028,.032,.019,rim);
    }
    panel.box(0,.979,s*.577,.384,.209,.032,shade);
    for(const x of [-.094,0,.094]) panel.box(x,.981,s*.599,.049,.133,.015,bone,.35*s);
  }
  const templates=[deck,bin,gate].map((b,i)=>{
    const mesh=b.mesh(["Steel subframe","Side-tipping ore box","Top-hinged door"][i]);
    mesh.castShadow=false;
    return i?finish(mesh,"timber"):mesh;
  });
  const coal=Q.ore("coal"),metal=Q.ore("metal");
  const wagons=[],cars=[];
  const particles=both.map((s,i)=>{
    const b=new Batch();
    for(let k=0;k<22;k++) {
      const x=Math.sin(k*2.51)*.919,y=-.07-(k%7)*.058,z=-.033-(k%3)*.077;
      const r=.038+.016*(k%4);
      const c=i?["#896b41","#e2b95c","#ac9565"]:["#282522","#626659","#414241"];
      const front=[x,y+r,z];
      const a=[x-r,y,z-r],u=[x+r,y,z],v=[x+.017,y-r,z+r],w=[x,y-r,z-r];
      b.face(front,a,u,c[0]);b.face(front,u,v,c[1]);b.face(front,v,a,c[2]);
      b.face(a,v,w,c[2]);b.face(v,u,w,c[0]);b.face(w,u,a,c[1]);
    }
    return b.mesh(i?"Concentrate spill":"Coal spill");
  });
  for(let i=0;i<3;i++) {
    const wagon=new Group(),lift=new Group(),door=new Group(),box=new Group();
    root.add(wagon);
    wagon.position.x=-railBed.first-i*railBed.pitch;
    wagons.push(wagon);
    const [floor,body,side]=templates.map(v=>v.clone());
    wagon.add(floor,lift);
    lift.position.set(0,.691,-.527);
    box.position.set(0,-.691,.527);
    lift.add(box);box.add(body,door);
    door.position.set(0,1.229,-.547);
    side.position.set(0,-1.229,.547);
    door.add(side);
    const c=coal.clone(),o=metal.clone();
    box.add(c,o);
    const shower=particles.map(v=>v.clone());
    for(const piece of [c,o,...shower]) piece.visible=false;
    wagon.add(...shower);
    cars.push({lift,door,c,o,shower});
  }
  const pose={};
  function draw(motion,quiet) {
    const {mode,p,slot}=motion;
    for(let i=0;i<3;i++) {
      const car=cars[i],present=i<motion.count;
      wagons[i].visible=present;
      if(!present) continue;
      const {coal,metal}=motion.sacks[i];
      const filled=mode==="out" || mode==="load"&&(i<slot||i===slot&&p>=.76);
      const live=mode==="out" && coal+metal>0;
      tipper(motion,i,pose);
      car.lift.rotation.x=live&&!quiet?pose.radians:0;
      car.door.rotation.x=live&&!quiet?pose.door:0;
      const both=!!(coal&&metal);
      for(let j=0;j<2;j++) {
        const piece=j?car.o:car.c,spill=car.shower[j],has=j?metal:coal;
        piece.visible=!!(filled && has && pose.fill>.016);
        const x=both ? (j ? .594 : -.594) : 0;
        if(piece.visible) {
          piece.scale.set(both ? .481 : .978,pose.fill,1);
          piece.position.set(x,.734,-.371*(1-pose.fill));
        }
        spill.visible=!quiet && !!(live && has && pose.drop>.017);
        if(spill.visible) {
          spill.position.set(x,.822,-.799-.413*pose.drop);
          spill.scale.set(both ? .516 : 1,pose.drop,1);
        }
      }
    }
  }
  return {wagons,cars,draw};
}

export function freightModels(root,Q) {
  const {Batch,rod,light}=Q;
  const b=new Batch();
  const {glass,lights}=buildShunter(b,rod);
  const loco=b.mesh("Stone Pass · industrial mine locomotive");
  const attr=loco.geometry.attributes.position;
  const surface=new Float32Array(attr.count);
  surface.fill(1,glass,lights);surface.fill(2,lights);
  loco.geometry.setAttribute("surface",new attr.constructor(surface,1));
  enamel(loco.material,light);
  root.add(loco);
  const engine=wheelSet(root,Q,true),trail=wheelSet(root,Q,false);
  const ore=oreCars(root,Q);
  const quiet=window.matchMedia("(prefers-reduced-motion: reduce)");
  function paint(run,night) {
    light.value.z=night;
    engine.draw(run.travel,1);
    trail.draw(run.travel,run.count);
    ore.draw(run,quiet.matches);
  }
  return {paint,loco,wagons:ore.wagons,cars:ore.cars,engine,trail};
}

// Reuse the existing rail material and its noise field. A single pair of
// coordinates moves the contact shadow on all sleepers, ballast and steel.
// No shadow texture, extra transparent layer or scene pass on phones.
export function ballastSurface(material,uniform) {
  const compile=material.onBeforeCompile;
  material.customProgramCacheKey=()=>"stone-pass-ballast-and-contact-1";
  material.onBeforeCompile=q=>{
    compile(q);
    q.uniforms.stockEnds=uniform;
    q.fragmentShader=q.fragmentShader.replace("uniform vec3 yard188Finish;",
      "uniform vec2 stockEnds;\nuniform vec3 yard188Finish;")
      .replace("diffuseColor.rgb*=1.0+wear188;",`
      float lateral=abs(vYard188.z-(${railBed.z.toFixed(1)}));
      // Crushed stone sits below the sleeper faces. Keep the fine grain
      // stable on a moving camera, and let distant rail heads keep their rim.
      float edgeFade=detail188;
      float chip=smoothstep(-.16,.23,pat188)-.5;
      float bed=1.-step(.093,vYard188.y);
      float dSleeper=abs(fract((vYard188.x+56.87)/.527+.5)-.5);
      float seam=bed*(1.-smoothstep(.092,.319,dSleeper))*edgeFade;
      float steelTop=step(.225,vYard188.y)*step(abs(lateral-.56),.044);
      float endDistance=max(vYard188.x-stockEnds.x,stockEnds.y-vYard188.x);
      float contact=1.-smoothstep(.478,1.067,lateral+.24*max(endDistance,0.));
      contact*=1.-smoothstep(1.108,1.94,endDistance);
      float footprint=1.-smoothstep(.063,.192,abs(lateral-.54));
      float smallShadow=1.-smoothstep(.731,1.15,endDistance);
      diffuseColor.rgb*=1.+wear188+bed*(edgeFade*chip*.96+large188*.23)-seam*.24;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.52,.53),steelTop*.71);
      diffuseColor.rgb*=1.-contact*(.55+.213*smallShadow*footprint);
      `);
  };
}

// Three open bins sit across from the weigh house. Keep the footway
// between the stacks and the loading apron clear for the sawmill crew.
export function ballastBins(b) {
  const z=railBed.z+2.34,base=-27.352;
  const rock=["#797369","#625e55","#8c857a","#564f47","#878578","#5c5c53"];
  for(let i=0;i<4;i++){
    const x=base+1.102*i;
    for(const s of both) {
      b.box(x,.364,z+s*.537,.113,.713,.139,s>0?iron:spring);
      b.box(x,.734,z+s*.536,.111,.051,.146,brass);
    }
    for(let j=0;j<3;j++) b.box(x,.154+j*.181,z,.084,.179,.987,j%2?"#8c7252":"#775c40");
    if(!i) continue;
    for(const s of both) for(let j=0;j<3;j++) {
      const height=s===1?.148:.121;
      b.box(x-.551,.138+j*height,z+.515*s,1.091,height-.003,.071,j%2?"#826648":"#957651");
    }
    // Irregular, separately lit faces follow the crest of each pile.
    const at=(a,h,d)=>[x-.551+a,h,z+d];
    let last;
    for(let j=0;j<=10;j++) {
      const t=j*Math.PI*.2,r=.402+Math.sin(j*3.187+i)*.061;
      const row=[at(.491*Math.cos(t),.366,.477*Math.sin(t)),
        at(r*Math.cos(t),.631+Math.sin(j*2.349+i)*.116+.027*i,r*Math.sin(t))];
      if(j===10) {
        const a=.402+Math.sin(i)*.061;
        row[1]=at(a,.631+Math.sin(i)*.116+.027*i,0);
      }
      if(last) {
        b.quad(last[0],last[1],row[1],row[0],rock[(i+2*j)%6]);
        b.face(last[1],at(-.059,.926-i*.043,.041),row[1],rock[(i+5*j)%6]);
      }
      last=row;
    }
  }
}
