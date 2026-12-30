import {enamel} from "./metal.js";
// Compact articulated forestry forwarder. Positive Z is the direction
// of travel. Cab, suspension, tyre axles, bunk and boom have distinct
// pivots. A single set of meshes is shared by all four logging crews.
import {skidLoops,roadHeight,wetTread,deliverySide,landingRadius,haulPose} from "./skidway.js";
import {atlasHeight,barkUV,needleV,timberLight} from "./bark.js";

const rubber="#202725",iron="#333e3e",paint="#df8726",edge="#f4b241",
  brass="#dca759",line="#f4dfa5",shade="#9e501d",hydraulic="#a5a998",
  dark="#212d2b",steel="#616f6f",rim="#445051",brake="#b32d1d";

// The operator sits behind a sloped pane. Keep the seat, dashboard,
// hands and helmet in the opaque chassis batch, only near the camera.
function cabInterior(b,rod) {
  const jacket="#eb7924", skin="#e1aa78", hair="#623c2b",hat="#ffb427";
  const cx=-.249;
  const square=(x,y,z,w,h,d,c)=>b.box(cx+x,y,z,w,h,d,c);
  b.box(0,1.307,.683,1.219,.139,.713,dark);
  b.box(0,1.374,1.272,1.157,.14,.244,iron);
  b.box(0,1.465,1.293,1.117,.041,.149,rubber);
  for(const seat of [cx,.301]) {
    b.box(seat,1.507,.475,.394,.378,.119,iron);
    b.box(seat,1.663,.465,.323,.167,.093,rim);
    b.box(seat,1.351,.653,.372,.052,.418,"#564a38");
  }
  square(0,1.488,.682,.311,.26,.243,jacket);
  square(0,1.509,.681,.316,.038,.247,line);
  square(0,1.625,.709,.124,.099,.14,hair);
  rod(b,[cx,1.638,.728],[cx,1.866,.71],.104,.128,skin,8);
  square(0,1.754,.637,.162,.181,.079,hair);
  square(0,1.68,.804,.13,.086,.059,hair);
  square(0,1.752,.851,.035,.05,.039,"#cb8254");
  square(0,1.788,.835,.2,.047,.029,rubber);
  rod(b,[cx,1.845,.72],[cx,1.893,.72],.155,.148,hat,9);
  rod(b,[cx,1.893,.72],[cx,1.971,.72],.146,.077,hat,9);
  square(0,1.851,.857,.232,.033,.117,"#ffce44");
  square(0,1.949,.726,.047,.055,.151,edge);
  const wheel=t=>[cx+.148*Math.cos(t),1.507+.095*Math.sin(t),1.062+.109*Math.sin(t)];
  rod(b,[cx,1.391,1.174],[cx,1.505,1.062],.034,.023,rubber,5);
  for(let j=0;j<10;j++) {
    const a=j*Math.PI*.2;
    rod(b,wheel(a),wheel(a+Math.PI*.2),.015,.015,dark,4);
  }
  for(const s of [-1,1]) {
    square(s*.125,1.772,.721,.039,.113,.095,shade);
    square(s*.087,1.564,.797,.042,.111,.027,line);
    const hand=wheel(s<0?2.83:.31);
    const elbow=[cx+s*.211,1.433,.852];
    rod(b,[cx+s*.13,1.561,.677],elbow,.08,.054,jacket,6);
    rod(b,elbow,hand,.051,.04,shade,6);
    b.box(...hand,.068,.067,.066,brass);
    square(s*.052,1.483,1.189,.068,.031,.012,"#baf3d8");
  }
}
function forgeCab(b,prism,rod,near,panes=null) {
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
  if(near) {
    // Rear crossbeam with pin hitch, tow eyes and non-slip bed planks.
    for(let j=-3;j<=3;j++) {
      box(j*.155,.962,-1.442,.143,.038,2.166,j%2?"#785339":"#926746");
      box(j*.155,.985,-1.446,.017,.008,2.016,"#6d4b34");
    }
    box(0,.912,-2.534,1.35,.085,.048,rim);
    box(0,.739,-2.497,.515,.178,.087,rubber);
    box(0,.732,-2.546,.396,.115,.026,brass);
    box(0,.636,-2.506,.212,.056,.139,rim);
    box(0,.491,-2.506,.176,.053,.139,rim);
    rod(b,[0,.459,-2.539],[0,.692,-2.539],.044,.04,hydraulic,7);
    for(const s of [-1,1]) {
      box(.411*s,.769,-2.499,.224,.064,.03,line);
      box(.411*s,.769,-2.517,.075,.058,.012,brake);
      box(.393*s,.604,-2.401,.13,.105,.094,paint);
      box(.527*s,.889,-1.409,.063,.061,2.027,iron);
      for(const z of [-2.202,-.708]) {
        box(.819*s,1.226,z+.085,.115,.134,.02,brass);
        box(.817*s,1.226,z+.101,.06,.057,.02,steel);
        box(.85*s,1.627,z,.019,.63,.044,steel);
        for(let j=0;j<2;j++) box(.871*s,1.854+j*.081,z,.018,.042,.134,line);
      }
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
    rod(b,[.443,2.304,.681],[.443,2.342,.681],.1,.101,rim,8);
    rod(b,[.443,2.443,.681],[.443,2.462,.681],.083,.076,shade,8);
    // External door hinges and recessed handle, outside the safety glass.
    for(const s of [-1,1]) {
      box(.703*s,1.376,.574,.047,.064,.171,dark);
      box(.728*s,1.383,.574,.02,.019,.114,hydraulic);
      for(const y of [1.306,1.968]) box(.679*s,y,1.26,.068,.103,.046,steel);
      rod(b,[.718*s,.583,.133],[.717*s,1.092,.135],.021,.02,edge,5);
      rod(b,[.716*s,1.085,.134],[.681*s,1.115,.242],.021,.02,edge,5);
    }
  }
  if(near) {
    cabInterior(b,rod);
    b.box(-.025,1.09,2.416,.062,.047,.016,line);
  }
  const glass=b.ps.length/3;
  const pane="#367483";
  for(const s of [-1,1]) {
    const m=(y,z)=>[s*.65,y,z];
    const front=(x,y)=>[s*x,1.246+y*.81,1.452-y*.145];
    const span=(flip,a,c,d,e,col)=>(panes||b).quad(a,flip?e:c,d,flip?c:e,col);
    span(s<0,front(.021,0),front(.649,0),front(.633,1),front(.021,1),pane);
    span(s>0,m(1.235,.307),m(1.235,1.445),m(2.07,1.298),m(2.07,.307),"#2b5361");
  }
  (panes||b).quad([-.646,1.234,.283],[-.646,2.073,.283],[.646,2.073,.283],[.646,1.234,.283],pane);
  const lights=b.ps.length/3;
  for(const s of [-1,1]) {
    box(.546*s,.986,2.444,.166,.14,.037,"#ffe3a2");
    if(near) {
      box(.52*s,2.17,1.578,.168,.084,.026,"#fff4bf");
      box(.789*s,.951,2.038,.168,.071,.047,"#ffd080");
      box(.756*s,.716,-2.628,.128,.065,.012,"#dc3020");
      box(.671*s,.565,-2.616,.081,.059,.012,"#ffb541");
    }
  }
  const beacon=b.ps.length/3;
  if(near) rod(b,[.443,2.33,.681],[.443,2.448,.681],.094,.082,"#e66a19",10);
  const mesh=b.mesh(near?"Forwarder · cab, engine, winch and bunks":"Forwarder · cab at distance");
  const level=new Float32Array(b.ps.length/3);
  level.fill(1,glass,lights);
  level.fill(2,lights,beacon);
  level.fill(3,beacon);
  const Attribute=mesh.geometry.attributes.position.constructor;
  mesh.geometry.setAttribute("surface",new Attribute(level,1));
  return mesh;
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

// Move a single bound sling of roundwood. The anchor is the ram pivot,
// not the centre of the vehicle. A sliding extension follows the rigid
// boom. The rotator keeps the jaws vertical and parallel to the load.
export const loadHeight=.493;
const deck=1.077, axisY=2.54, axisZ=-.194;
export const centreZ=-1.455;
const neck=.94, shelf=deck+loadHeight, loose=loadHeight+.027, hover=2.94;
const hinge=3.064;
const smooth=t=>(t=t<0?0:t>1?1:t,t*t*(3-2*t));
const mix=(a,b,t)=>a+(b-a)*t;
export function laneSide(crew) {
  // Leave the cab and the standing timber behind the crane in the shot.
  return crew===0 || crew===3 ? 1 : -1;
}
// Keep a bound sling back from the turn until the loader is parked.
// At the inner landings it feeds lengthwise, at the outer ones across.
export function feedPosition(index,progress,out={}) {
  const remaining=1-smooth(progress/.251);
  const end=index===0 || index===2;
  out.x=laneSide(index)*(landingRadius+(end?1.04*remaining:0));
  out.z=centreZ+(end?0:2.13*remaining);
  return out;
}
function bedLevel(x,z) {
  let peak=0;
  for(const dx of [-.18,.18]) for(const dz of [-1.145,0,1.145])
    peak=Math.max(peak,roadHeight(x+dx,z+dz));
  return peak+loadHeight+.016;
}
function restingHeight(pose,side) {
  const c=Math.cos(pose.yaw);
  const front=roadHeight(pose.x,pose.z+1.451*c),back=roadHeight(pose.x,pose.z-1.6*c);
  const pitch=Math.atan2(back-front,3.051);
  const base=(front+back)*.5+.007-centreZ*Math.sin(pitch);
  const ground=bedLevel(pose.x+c*landingRadius*side,pose.z+c*centreZ);
  return Math.max(loadHeight+.011,(ground-base)/Math.cos(pitch));
}
export function craneMotion(progress,side=1,out={},floor=loose) {
  const t=progress;
  const rise=smooth(t/.105);
  const reach=smooth((t-.061)/.198)-smooth((t-.641)/.159);
  const approach=smooth((t-.254)/.138);
  const hoist=smooth((t-.456)/.188);
  const lower=smooth((t-.801)/.121);
  const release=smooth((t-.947)/.053);
  const pinch=smooth((t-.391)/.061)-smooth((t-.923)/.039);
  const pick=landingRadius*side;
  const x=pick*reach;
  const park=hinge-neck;
  let y=t<.235?mix(park,hover,rise):mix(hover,floor,approach);
  if(t>=.456) y=mix(floor,hover,hoist);
  if(t>=.801) y=mix(hover,shelf,lower);
  if(t>=.947) y=mix(shelf,park,release);
  const tip=y+neck;
  const radial=Math.hypot(x,centreZ-axisZ);
  const span=Math.hypot(radial,tip-axisY);
  out.x=x;out.y=tip;out.z=centreZ;
  out.yaw=Math.atan2(-x,axisZ-centreZ);
  out.pitch=Math.atan2(tip-axisY,radial);
  out.length=span;
  out.close=pinch;
  out.carrying=t>=.452 && t<.923;
  out.placed=t>=.923;
  out.logX=out.carrying?x:out.placed?0:pick;
  out.logY=out.carrying?y:out.placed?shelf:floor;
  return out;
}

const ramBase=axisY-.43;
export function loaderRig(api) {
  const {Batch,rod,Bone,Skeleton,Skin,Joints,Attr}=api;
  const names=["Pedestal","Housing","Rail","Shuttle","Barrel","Ram","Rotator","Port","Starboard"];
  const tool=(near)=>{
    const b=new Batch(),ids=[],weights=[];
    function rigid(part,build) {
      const from=b.ps.length;
      build();
      for(let i=from;i<b.ps.length;i+=3) {
        ids.push(part,0,0,0);
        weights.push(1,0,0,0);
      }
    }
    function strut(a,p,r,c,end=r,n=5) { rod(b,a,p,r,end,c,n); }
    function bolt(x,y,z,r,w,c,shine=true) {
      strut([x-w*.5,y,z],[x+w*.5,y,z],r,c,r,near?8:5);
      if(near && shine) strut([x-w*.57,y,z],[x+w*.57,y,z],r*.55,hydraulic,r*.55,6);
    }
    // A tapered steel pedestal. The rotating foot clears the deck.
    rigid(0,()=>{
      const H=axisY-.89;
      strut([0,.005,0],[0,.21,0],.24,iron,.231,9);
      strut([0,.17,0],[0,H-.013,0],.193,paint,.131,6);
      bolt(0,H,0,.116,.413,iron);
      for(const s of [-1,1]) {
        const x=.135*s;
        strut([x,.196,.057],[x,H,-.011],.078,shade,.063);
        if(!near) continue;
        strut([x,.22,-.105],[x,H-.43,-.139],.061,iron,.044);
        strut([x*1.34,.178,-.067],[x*1.19,H-.453,-.153],.018,dark,.027,4);
        strut([x*1.3,.214,.014],[x*1.21,H-.407,-.092],.014,steel,.023,4);
      }
      if(near) {
        strut([0,.178,0],[0,.245,0],.238,rim,.238,9);
        bolt(0,H-.43,-.129,.075,.403,steel);
        b.box(0,.41,.132,.173,.083,.053,edge);
        for(let i=0;i<3;i++) b.box(0,.59+i*.125,.16,.21,.039,.03,rim);
      }
    });
    rigid(1,()=>{
      b.box(0,0,-.505,.231,.172,1.087,paint);
      b.box(0,-.009,-1.017,.264,.213,.125,iron);
      bolt(0,-.119,-.814,.061,.214,steel);
      if(near) {
        b.box(0,.083,-.456,.153,.042,.976,edge);
        for(const s of [-1,1]) {
          b.box(s*.115,.031,-.506,.017,.048,.78,brass);
          strut([s*.079,.133,-.096],[s*.079,.138,-.986],.021,iron,.015);
          b.box(s*.128,-.023,-.792,.013,.072,.219,rim);
          for(let j=0;j<3;j++) b.box(s*.136,-.023,-.716-j*.063,.008,.068,.023,line);
        }
      }
    });
    rigid(2,()=>{
      b.box(0,0,-.549,.174,.132,1.098,steel);
      b.box(0,0,-1.062,.193,.165,.076,rim);
      if(near) for(const s of [-1,1]) b.box(.084*s,.022,-.518,.013,.039,.97,hydraulic);
    });
    rigid(3,()=>{
      b.box(0,0,.543,.132,.101,1.085,dark);
      bolt(0,0,0,.084,.196,rim);
      if(near) {
        b.box(0,.049,.581,.088,.01,.96,steel);
        for(const s of [-1,1]) b.box(.065*s,.014,.14,.01,.052,.189,edge);
      }
    });
    rigid(4,()=>{
      strut([0,0,0],[0,0,-.496],.073,rim,.081,near?8:5);
      if(near) {
        strut([0,0,-.458],[0,0,-.514],.089,shade,.089,7);
        strut([0,.068,-.063],[0,.079,-.443],.018,dark);
      }
    });
    rigid(5,()=>{
      strut([0,0,0],[0,0,-1],.041,hydraulic,.041,6);
    });
    rigid(6,()=>{
      strut([0,0,0],[0,-.265,0],.074,steel,.093,7);
      b.box(0,-.271,0,.531,.133,.365,edge);
      if(near) {
        strut([0,-.083,0],[0,-.187,0],.117,iron,.117,9);
        b.box(0,-.226,0,.357,.086,.387,paint);
        for(const s of [-1,1]) {
          strut([s*.207,-.278,-.226],[s*.207,-.278,.226],.061,iron,.061,7);
          strut([s*.207,-.278,-.243],[s*.207,-.278,.243],.029,brass,.029,6);
        }
      }
    });
    // The curved jaws consist of two paired plates with replaceable tips.
    // Coordinates are relative to the retaining pins, not the payload.
    for(const s of [-1,1]) rigid(s<0?7:8,()=>{
      const path=[[0,0,.082],[.229,-.145,.087],[.39,-.466,.071],
        [.391,-.785,.063],[.26,-1.007,.055],[.112,-1.111,.02]];
      for(const lane of near?[-.149,.149]:[0]) {
        const sets=path.map(([x,y,w],i)=>{
          const p=path[Math.max(0,i-1)],q=path[Math.min(path.length-1,i+1)];
          const length=Math.hypot(q[0]-p[0],q[1]-p[1]);
          const u=(p[1]-q[1])*w/length,v=(q[0]-p[0])*w/length;
          const at=(sign,z)=>[(x+u*sign)*s,y+v*sign,lane+z*(near?.037:.083)];
          return [at(-1,-1),at(1,-1),at(1,1),at(-1,1)];
        });
        for(let j=1;j<sets.length;j++) for(let k=0;k<4;k++) {
          const a=sets[j-1],c=sets[j],e=(k+1)%4;
          b.quad(a[k],c[k],c[e],a[e],j===5?hydraulic:k===1?steel:k===3?dark:rim);
        }
        for(const cap of [sets[0],sets.at(-1)]) b.quad(...cap,rim);
      }
      if(near) {
        strut([s*.356,-.417,-.187],[s*.356,-.417,.187],.044,steel);
        b.box(s*.389,-.712,0,.064,.106,.278,iron);
        b.box(s*.421,-.706,0,.019,.048,.278,brass);
      }
    });
    const source=b.mesh("Articulated loader");
    source.geometry.setAttribute("skinIndex",new Joints(ids,4));
    source.geometry.setAttribute("skinWeight",new Attr(weights,4));
    return source;
  };
  const fine=tool(true),simple=tool(false);
  simple.material.dispose();
  return ()=>{
    const bones=names.map(name=>{const b=new Bone();b.name=name;return b;});
    const [arm,boom,slide,bar,barrel,piston,grip,jawA,jawB]=bones;
    const mesh=new Skin(fine.geometry,fine.material);
    mesh.name="Forwarder · telescopic log crane";
    mesh.castShadow=mesh.receiveShadow=true;
    mesh.add(arm,grip);
    arm.add(boom,barrel);
    boom.add(slide,bar);
    barrel.add(piston);
    grip.add(jawA,jawB);
    mesh.updateMatrixWorld(true);
    mesh.bind(new Skeleton(bones));
    // Motion envelope includes a raised tip, jaws and a lowered rod.
    mesh.boundingSphere=fine.geometry.boundingSphere.clone();
    mesh.boundingSphere.center.set(0,2,-1);
    mesh.boundingSphere.radius=4;
    arm.position.set(0,.89,axisZ);
    boom.position.y=axisY-.89;
    barrel.position.set(0,ramBase-.89,-.129);
    piston.position.z=-.445;
    jawA.position.set(-.207,-.278,0);
    jawB.position.set(.207,-.278,0);
    const step=(lift,near)=>{
      mesh.geometry=near?fine.geometry:simple.geometry;
      arm.rotation.y=lift.yaw;
      boom.rotation.x=lift.pitch;
      slide.position.z=-(lift.length-1.096)*.5;
      bar.position.z=-lift.length;
      const dz=.814*Math.cos(lift.pitch)+.119*Math.sin(lift.pitch)-.129;
      const dy=axisY-ramBase+.814*Math.sin(lift.pitch)-.119*Math.cos(lift.pitch);
      barrel.rotation.x=Math.atan2(dy,dz);
      piston.scale.z=Math.hypot(dy,dz)-.445;
      grip.position.set(lift.x,lift.y,lift.z);
      jawB.rotation.z=.615*(1-lift.close);
      jawA.rotation.z=-jawB.rotation.z;
    };
    return {mesh,arm,reach:boom,slide,bar,barrel,piston,grip,jawA,jawB,step};
  };
}

// Seven logs sit in the same two slings on the ground, on the hook and
// in the truck. The stripes wrap around the hexagonal pack, not through it.
const profile=[[0,0],[-.36,0],[.36,0],[-.18,-.312],[.18,-.312],[-.18,.312],[.18,.312]];
export const boundLogs=profile;
const grade=[
  ["#845235","#a56740","#764b35","#ffdaa0"],
  ["#c6bda8","#cfc5b0","#bcb9a9","#ffe5b2"],
  ["#604737","#795540","#614537","#eec080"],
  ["#8a4b30","#995939","#88492b","#ffcd93"]
];
function boundWood({Batch,Attr,timber,rod},species) {
  const b=new Batch(),uv=[],color=grade[species];
  const k=12;
  for (let part=0;part<profile.length;part++) {
    const [x,y]=profile[part];
    const half=1.074+Math.cos(part*2.153)*.043;
    const tip=.035*Math.sin(part*4.51);
    const angle=i=>i*Math.PI*2/k+.6*part;
    const point=(i,side)=>{
      const a=angle(i),r=.182+.002*Math.sin(i*4*Math.PI/k+part*7.22);
      return [x+Math.cos(a)*r,y+Math.sin(a)*r,tip+side*half];
    };
    for(let i=0;i<k;i++) {
      const a=point(i,-1),c=point(i,1),d=point(i+1,1),e=point(i+1,-1);
      const tint=color[(part+Math.floor(i/2))%3];
      const gain=(species===1?1.43:timberLight)*(.93+.13*Math.sin(angle(i)+.2));
      b.face(a,e,c,tint,gain);b.face(c,e,d,tint,gain);
      const l=barkUV(i/k,0),r=barkUV((i+1)/k,0),h=barkUV(i/k,1),j=barkUV((i+1)/k,1);
      uv.push(...l,...r,...h,...h,...r,...j);
      b.face(e,a,[x,y,tip-half],color[3]);
      b.face(c,d,[x,y,tip+half],color[3]);
      const slice=(x,i)=>[(x+Math.cos(angle(i))*56)/256,(64+Math.sin(angle(i))*56)/atlasHeight];
      uv.push(...slice(192,i+1),...slice(192,i),192/256,64/atlasHeight,
        ...slice(64,i),...slice(64,i+1),64/256,64/atlasHeight);
      if(species===1 && (i+part)%2===0) {
        const p=a.map((v,j)=>mix(v,c[j],.17+.63*((i+part*7)%5)/5));
        const q=e.map((v,j)=>mix(v,d[j],.189+.63*((i+part*7)%5)/5));
        for(const v of [p,q]) {v[0]+=(v[0]-x)*.019;v[1]+=(v[1]-y)*.019;}
        b.face(p,q,[p[0],p[1],p[2]+.068],"#503f31");
        uv.push(.04,needleV(.91),.04,needleV(.91),.04,needleV(.91));
      }
    }
  }
  for(const sign of [-1,1]) {
    const z=sign*.715;
    const edge=(i,d)=>{
      const a=i*Math.PI/6;
      const r=(i%2===0?.562:.503);
      return [Math.cos(a)*r,Math.sin(a)*r,z+d];
    };
    for(let i=0;i<12;i++) {
      b.quad(edge(i,-.032),edge(i+1,-.032),edge(i+1,.032),edge(i,.032),rubber);
    }
    for(const s of [-1,1]) {
      b.box(.552*s,.019,z,.061,.141,.096,iron,s*.095);
      b.box(.579*s,.033,z,.016,.062,.074,brass);
    }
    b.box(0,.504,z,.205,.038,.08,rim);
  }
  while(uv.length<b.ps.length*2/3) uv.push(.04,needleV(.91));
  const mesh=b.mesh("Forwarder · seven "+["pine","birch","oak","spruce"][species]+" logs");
  mesh.geometry.setAttribute("uv",new Attr(uv,2));
  mesh.material.map=timber;
  return mesh;
}

// Each spindle travels a different arc around a clearing. Calibrate the
// rotations to a whole number per lap so a parked wheel never snaps back.
// Limit steering to the available fender and tandem bogie clearance.
export function wheelPaths(index) {
  const [left,right,,radius,sign]=skidLoops[index];
  const wheels=[];
  for(const az of [1.451,-.94,-1.97]) for(const side of [-1,1]) {
    const offset=radius+sign*side*.733,arc=Math.hypot(offset,az);
    const half=right-left+Math.PI*arc;
    const spin=Math.PI*Math.round(half/(Math.PI*.423))/half;
    const lock=az>0?Math.min(.581,Math.atan2(az,offset)):
      -Math.min(.235,Math.atan2(-az,offset)*.324);
    wheels.push({side,az,lock,delta:arc-radius,spin});
  }
  return wheels;
}

export function makeForwarders(api,light,surface) {
  const {Batch,Group,Instances,Matrix,rod,prism}=api;
  const panes=new Batch();
  const close=forgeCab(new Batch(),prism,rod,true,panes);
  const windows=panes.mesh("Forwarder · smoked safety glass");
  windows.material.transparent=true;
  windows.material.side=0;
  windows.material.depthWrite=false;
  windows.material.opacity=.427;
  windows.castShadow=false;
  windows.receiveShadow=false;
  windows.geometry.setAttribute("surface",new api.Attr(new Float32Array(panes.ps.length/3).fill(1),1));
  enamel(windows.material,light);
  const far=forgeCab(new Batch(),prism,rod,false);
  far.material.dispose();far.material=close.material;
  enamel(close.material,light,surface);
  const tread=tyre(new Batch(),true),small=tyre(new Batch(),false);
  const loader=loaderRig(api);
  const wheelMatrix=new Matrix(),spin=new Matrix();
  return index=>{
    const truck=new Group(),body=close.clone(),logs=boundWood(api,index);
    const rig=loader(),lift={},side=laneSide(index);
    const lot=haulPose({phase:"cut"},index),feed={},inverse=new Matrix();
    const alignment=Math.cos(lot.yaw);
    const pickup=restingHeight(lot,side);
    const drop=restingHeight(haulPose({phase:"wait"},index),deliverySide(index));
    const parked=feedPosition(index,0);
    const rest=bedLevel(lot.x+alignment*parked.x,lot.z+alignment*parked.z);
    truck.name="Saltwind · forestry forwarder "+(index+1);
    const wheels=new Instances(tread.geometry,tread.material,6);
    wheels.name="Forwarder · six turning wheels";
    wheels.receiveShadow=true;
    wheels.castShadow=false;
    const glass=windows.clone();
    body.add(logs,rig.mesh,glass);
    truck.add(body,wheels);
    const paths=wheelPaths(index);
    let last=-100;
    const paint=(pose,crew,level,d,quiet,fx,origin,map,shadow,wake)=>{
      const near=d<9.5;
      const {x,z,yaw,steering,drive,speed,load}=pose;
      truck.visible=true;
      glass.visible=near;
      body.geometry=near?close.geometry:far.geometry;
      wheels.geometry=near?tread.geometry:small.geometry;
      const cs=Math.cos(yaw),sn=Math.sin(yaw);
      const fy=roadHeight(x+sn*1.451,z+cs*1.451),by=roadHeight(x-1.6*sn,z-1.6*cs);
      const h=(fy+by)*.5;
      truck.position.set(x,h+.007,z);
      truck.rotation.set(Math.atan2(by-fy,3.051),yaw,0,"YXZ");
      const sway=quiet?0:speed*(.014*Math.sin(drive*1.45)+.012*Math.sin(drive*4.32));
      body.rotation.set(sway,-steering*.036*speed,quiet?0:-.037*steering*speed+sway*.49);
      const picking=crew.phase==="cut",unloading=pose.unload>0 && crew.canUnload!==false;
      // The same articulation runs in reverse at the receiving end.
      // A truck that has nowhere to drop its load stays strapped.
      const t=quiet?0:picking?crew.progress:unloading?1-pose.unload:0;
      craneMotion(t,unloading?deliverySide(index):side,lift,unloading?drop:pickup);
      rig.step(lift,near);
      const staged=crew.phase==="out";
      logs.visible=staged || picking || load>0;
      const onDeck=unloading ? (quiet?pose.unload<.66:smooth((t-.78)/.145)):
        picking ? (quiet?crew.progress>=.85:smooth((t-.81)/.16)):load>0;
      body.position.y=sway-.026*onDeck;
      if(shadow) shadow.w=0;
      if(logs.visible) {
        const move=!quiet ? picking||unloading : (picking && !onDeck || unloading && !onDeck);
        // Before pickup the pack belongs to the clearing. Undo both
        // vehicle transforms so it cannot sway or turn with the wheels.
        if(staged || picking && move && t<=.456) {
          feedPosition(index,staged?0:quiet?.251:t,feed);
          const wx=lot.x+alignment*feed.x,wz=lot.z+alignment*feed.z;
          const y=staged?rest:bedLevel(wx,wz);
          truck.updateMatrix();
          body.updateMatrix();
          inverse.copy(truck.matrix).multiply(body.matrix).invert();
          logs.position.set(wx,y,wz).applyMatrix4(inverse);
          logs.quaternion.setFromRotationMatrix(inverse);
          logs.rotateY(lot.yaw);
          if(shadow) shadow.set(wx,wz,0,1);
          if(!staged && !quiet && t>.251) {
            const end=smooth((t-.251)/.139);
            logs.position.x=mix(logs.position.x,lift.logX,end);
            logs.position.y=mix(logs.position.y,lift.logY,end);
            logs.position.z=mix(logs.position.z,centreZ,end);
            logs.rotation.x*=1-end;
            logs.rotation.z*=1-end;
          }
        } else {
          logs.rotation.set(0,0,0);
          logs.position.set(move?lift.logX:0,move?lift.logY:shelf,centreZ);
          if(shadow && move && Math.abs(lift.logX)>.14) {
            const above=Math.max(0,lift.logY-loose);
            shadow.set(x+cs*lift.logX+sn*centreZ,z-sn*lift.logX+cs*centreZ,above,1/(1+.72*above));
          }
        }
      }
      for(let j=0;j<6;j++) {
        const {side,az,lock,delta,spin:rate}=paths[j];
        const steer=steering*lock;
        const wheelPhase=(drive+pose.turn*delta)*rate;
        const bob=quiet?0:.009*Math.sin(drive*2.7+az+.4*side)*speed;
        wheelMatrix.makeRotationY(steer+(side<0?Math.PI:0));
        spin.makeRotationX(side*wheelPhase);
        wheelMatrix.multiply(spin).setPosition(side*.733,.42+bob,az);
        wheels.setMatrixAt(j,wheelMatrix);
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
          if(wetTread(map,wx+1.45*sn,wz+1.45*cs)) {
            fx.splash(origin.x+wx+1.44*sn,h+.17,origin.z+wz+1.44*cs,vx,vz);
            wake?.impact(wx+1.45*sn,wz+1.45*cs,speed);
          }
          if(wetTread(map,wx-1.95*sn,wz-1.95*cs)) {
            fx.splash(origin.x+wx-2.09*sn,h+.16,origin.z+wz-2.09*cs,vx,vz);
            wake?.impact(wx-1.95*sn,wz-1.95*cs,speed);
          } else if((Math.floor(drive*1.65)%2?1:-1)===sign)
            fx.burst("step",origin.x+wx-2.21*sn,h+.15,origin.z+wz-2.21*cs);
        }
      }
    };
    const sight=new DriverSight();
    function frame(camera) {
      sight.start(camera);
      body.updateWorldMatrix(true,false);
      const m=body.matrixWorld;
      sight.include(m,-1,-.08,-.06,1,2.45,2.57);
      sight.include(m,-1,-.08,-2.68,1,2.45,.04);
      const reach=.67+.65*(1-lift.close);
      sight.include(m,Math.min(-.28,lift.x-reach),Math.min(2.3,lift.y-1.12),-1.8,
        Math.max(.28,lift.x+reach),Math.max(2.79,lift.y+.24),.15);
      if(logs.visible) {
        logs.updateWorldMatrix(false,false);
        sight.include(logs.matrixWorld,-.585,-.51,-1.16,.585,.51,1.16);
      }
      return sight;
    }
    return {root:truck,paint,body,glass,logs,rig,lift,wheels,frame};
  };
}

// A crown is only in the way if it can enter the volume between the eye
// and the truck. A depth interval and a screen rectangle also include
// trunks behind an angled vehicle. Use its silhouette edges instead.
// All four parts move by rigid transforms. The columns of matrixWorld
// therefore form an orthonormal basis, including pitch and suspension.
class SightVolume {
  planes=Array.from({length:12},()=>({}));
  limits=new Float64Array(6);
  plane(i,a,j,b,d) {
    const m=this.matrix,p=this.planes[this.count++];
    const s=1/Math.hypot(a,b);
    a*=s;b*=s;
    p.x=m[i]*a+m[j]*b;
    p.y=m[i+1]*a+m[j+1]*b;
    p.z=m[i+2]*a+m[j+2]*b;
    p.horizontal=Math.hypot(p.x,p.z);
    p.d=d*s+.073;
  }
  set(eye,m,x0,y0,z0,x1,y1,z1) {
    this.matrix=m;
    this.count=0;
    const l=this.limits;
    l[0]=x0;l[1]=x1;l[2]=y0;l[3]=y1;l[4]=z0;l[5]=z1;
    const x=m[12]-eye.x,y=m[13]-eye.y,z=m[14]-eye.z;
    for(let i=0;i<3;i++) {
      const a=i*4,base=i*2;
      const t=m[a]*x+m[a+1]*y+m[a+2]*z;
      const low=l[base]+=t,high=l[base+1]+=t;
      // Retain only faces which do not separate the eye from the box.
      if(low<=0) this.plane(a,1,0,0,-low);
      if(high>=0) this.plane(a,-1,0,0,high);
      for(let j=0;j<i;j++) for(let k=0;k<4;k++) {
        // Project along the remaining axis. A tangent through an edge
        // has both inward edge directions on the same side of the line.
        const u=l[base+(k&1)],v=l[2*j+(k>>1)];
        const h=k&1?v:-v,w=k&2?-u:u;
        if(h*w<=0) continue;
        const sign=h+w<0?-1:1;
        this.plane(a,-v*sign,4*j,u*sign,0);
      }
    }
  }
  overlaps(eye,bound,shape) {
    const c=bound.center,x=c.x-eye.x,y=c.y-eye.y,z=c.z-eye.z;
    for(let i=0;i<this.count;i++) {
      const p=this.planes[i];
      if(p.x*x+p.y*y+p.z*z+p.d< -bound.radius) return false;
    }
    // A falling tree rotates out of its vertical envelope. Its sphere
    // still holds the entire trunk. Never touch its pose or regrow clock.
    if(!bound.straight || !shape) return true;
    const u=bound.x-eye.x,v=bound.y-eye.y,w=bound.z-eye.z;
    for(let i=0;i<this.count;i++) {
      const p=this.planes[i];
      const d=-(p.x*u+p.y*v+p.z*w+p.d)/bound.scale;
      if(d<=0) continue;
      let pass=false;
      for(const layer of shape.bands) {
        const h=p.y>0?layer.high:layer.low;
        if(p.y*h+p.horizontal*layer.radius>=d) { pass=true;break; }
      }
      if(!pass) return false;
    }
    return true;
  }
}

export class DriverSight {
  boxes=Array.from({length:4},()=>new SightVolume());
  start(camera) {
    this.eye=camera.position;
    this.count=0;
  }
  include(matrix,x0,y0,z0,x1,y1,z1) {
    this.boxes[this.count++].set(this.eye,matrix.elements,x0,y0,z0,x1,y1,z1);
  }
  blocks(bound,shape) {
    for(let i=0;i<this.count;i++)
      if(this.boxes[i].overlaps(this.eye,bound,shape)) return true;
    return false;
  }
}
