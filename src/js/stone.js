import {weatherIron} from "./metal.js";
import {forgePhase} from "./ironworks.js";
// The same tilted stratum continues around the corners. Use world
// metres for the centreline, including on the apron of the working face.
// Near x = -58.4, z = -93.84 the hammer catches the lower lip of the vein.
export function ironBed(x,z) {
  const a=Math.max(0,Math.min(1,(-x-59.36)*.72));
  return 1.062-.132*z+a*a*(3-2*a)*(.45-.246*z);
}
const shale=["#545e63","#596368","#626a6b","#565f62","#545d60","#5b6465"];
// Each ledge has a narrow overhang and an inset foot. Adjacent blocks share
// the same grid, even on faces that carry small raised crystals.
const ledges=[[-3,-.08],[-1.2,.06],[-.91,-.034],[-.77,.032],[-.57,.136],[-.49,-.035],
  [-.34,.048],[-.201,.074],[-.139,-.016],[-.042,.035],[.128,.075],[.217,.025],
  [.278,-.04],[.406,.055],[.713,.146],[.798,-.018],[1.09,.062],[1.48,.084],[1.6,-.059],
  [2.08,.095],[3,.004],[4.48,.082]];
function ledgeCut(b,side) {
  let seed=38127+side*287;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const cols=side?14:18,rock=side?1.27:0;
  const course=side?[0,1,2,4,5,6,8,9,10,11,12,14,15,17,20].map(i=>ledges[i]):ledges;
  const grid=course.map(([h,relief],j)=>Array.from({length:cols+1},(_,i)=>{
    const u=i+.178*Math.sin(j*.63+i*1.31)+.105*(rand()-.5);
    const ledge=(.8+.2*Math.sin(i*3.77+j*.83))*relief;
    const reach=Math.sin(u*1.3+j*.17)*.059+Math.sin(u*2.87+j*.61)*.031+ledge+.036*(rand()-.5);
    const x=side?-56.61-u*.371:-61.23+reach*1.22;
    // The working lip projects from the left wall, leaving the track
    // and the original navigable corridor clear.
    const bite=side>0?Math.max(0,1-Math.abs(h+.075)*1.53):0;
    const z=side?side*(rock+(side<0?.185:0)-reach*(.76-.36*bite)-.089*bite+.049*Math.max(0,-x-59.91)):(u-cols/2)*.3;
    const rise=h*(1+.038*Math.sin(u*2.67+j*.08))+.133*Math.sin(u*.69+.27*side)+
      .044*Math.sin(1.96*u+j*.17)+.022*(rand()-.5);
    return [x,ironBed(x,z)+rise,z-95];
  }));
  for(let j=1;j<grid.length;j++) for(let i=0;i<cols;i++) {
    const a=grid[j-1][i],d=grid[j-1][i+1],c=grid[j][i+1],e=grid[j][i];
    const mid=(course[j-1][0]+course[j][0])*.5;
    const value=course[j][1]<0?.68:.951;
    const pigment=shale[(i*13+j*17)%6];
    const shade=value*(.86+.16*rand());
    b.face(a,e,d,pigment,shade);
    b.face(d,e,c,pigment,shade*(.96+.07*rand()));
    if(Math.abs(mid)>.25 || rand()>.214) continue;
    // An uneven five-sided outcrop, anchored inside one real host face.
    // Run the bevel along the flake for a highlight which moves with the eye.
    const p=rand()<.5?[a,d,e]:[c,e,d];
    const size=.019+.023*rand();
    function point(s,t,h) {
      const v=p[0].map((q,k)=>q+(p[1][k]-q)*s+(p[2][k]-q)*t);
      if(side) v[2]-=side*size*h; else v[0]+=size*h;
      return v;
    }
    const left=point(.105,.23,0),heel=point(.268,.105,0),end=point(.794,.086,0),
      lip=point(.46,.473,0),top=point(.115,.694,0);
    const peak=point(.289,.316,.78),crest=point(.563,.205,.93);
    b.face(left,heel,peak,pigment,.61);
    b.face(peak,heel,crest,pigment,.99);
    b.face(heel,end,crest,pigment,.77);
    b.face(end,lip,crest,pigment,.91);
    b.face(lip,peak,crest,pigment,1.18);
    b.face(lip,top,peak,pigment,1.11);
    b.face(top,left,peak,pigment,.84);
  }
}
export function quarryWall(b) {ledgeCut(b,0);}
// Keep only the triangles crossed by the tools at waist height. Resolve
// the first surface from inside the tunnel once per swing. The exact same
// point drives the tip, the fracture, the lamp and the ballistic fragments.
export function quarrySide(b) {
  ledgeCut(b,-1);
  const band=[];
  ledgeCut({face(a,c,d,tint,shade) {
    b.face(a,c,d,tint,shade);
    if(Math.min(a[1],c[1],d[1])>.85 || Math.max(a[1],c[1],d[1])<.78) return;
    const ux=c[0]-a[0],uy=c[1]-a[1],vx=d[0]-a[0],vy=d[1]-a[1];
    const det=ux*vy-uy*vx;
    if(Math.abs(det)>1e-8) band.push([a,vy/det,-vx/det,-uy/det,ux/det,c[2]-a[2],d[2]-a[2]]);
  }},1);
  return x=>{
    x=Math.max(-59.19,Math.min(-56.91,x));
    const y=ironBed(x,1.16)-.095;
    let z=Infinity;
    for(const [p,ux,uy,vx,vy,dz,ez] of band) {
      const dx=x-p[0],dy=y-p[1],s=ux*dx+uy*dy,t=vx*dx+vy*dy;
      if(s>=-1e-6 && t>=-1e-6 && s+t<=1.000001)
        z=Math.min(z,p[2]+dz*s+ez*t);
    }
    return {x,y,z};
  };
}

export function archBlocks(b,lip,rim,edge) {
  // Follow three existing rings of the tunnel. All edges share positions
  // with the original cut, so seams cannot show daylight through the cliff.
  const a=[lip,rim,edge],n=lip.length-1,cols=6,rows=9;
  const lerp=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t);
  const levels=Array.from({length:rows+1},(_,j)=>{
    const ring=j<5?0:1;
    const t=ring?(j-5)/4:j/5;
    return Array.from({length:n*cols+1},(_,k)=>{
      const i=Math.min(n-1,Math.floor(k/cols));
      const w=(k-i*cols)/cols;
      const edge=lerp(a[ring][i],a[ring][i+1],w);
      const below=lerp(a[ring+1][i],a[ring+1][i+1],w);
      const p=lerp(edge,below,t);
      if(j && j<rows && k>0 && k<n*cols) {
        const d=Math.sin(j*2.21+k*1.36),stone=Math.cos(k*5.86+j*.88);
        p[0]+=.146*d+.113*stone-.212*(j===3||j===7)+.114;
        p[1]+=.092*Math.cos(k*1.68+j*2.45);
        p[2]+=.083*Math.sin(k*2.734+j*6.37);
      }
      return p;
    });
  });
  const basalt=["#76796d","#838476","#6f786e","#828477","#898a7e"];
  for(let i=0;i<n*cols;i++) for(let j=0;j<rows;j++) {
    const near=levels[j],far=levels[j+1];
    const colour=basalt[(i*3+j)%5];
    const shade=(j===3||j===7?.74:1)*(.86+.168*Math.sin(i*4.68+j*1.17));
    b.face(near[i],near[i+1],far[i+1],colour,shade);
    b.face(near[i],far[i+1],far[i],colour,shade*1.061);
  }
}

// Keep the ore colour continuous as the surface turns a corner. Apply it
// before lighting so the headlamp, furnace bounce and rain-darkened cracks
// all read the same mineral. Reuse the rock, soil noise and grit samples.
const stratum=`
  float dzBed=oreP188.z+95.;
  float alongBed=clamp((-oreP188.x-59.36)*.72,0.,1.);
  float heart=1.062-.132*dzBed+alongBed*alongBed*(3.-2.*alongBed)*(.45-.246*dzBed);
  float splitRock=.051*(fleck188-.48)+.096*(tone-.41);
  float fold=oreP188.y-heart+.32*(n188-.5)+splitRock;
  float grain=fold-.069*(n188-.45)-.28*splitRock;
  float stoneMask=smoothstep(56.69,56.95,-oreP188.x);
  float rust=stoneMask*(1.-smoothstep(.103,.294,abs(fold)+.117*(n188-.48)));
  float seamDist=min(abs(grain-.021),abs(fold+.151-.134*(fleck188-.52))*1.72);
  seamDist=min(seamDist,abs(grain-.24-.27*(n188-.4))*2.84);
  float melt=1.-smoothstep(.008,.085,seamDist);
  float sparkMask=smoothstep(.26,.75,tone+.33*(fleck188-.48));
  float streak=stoneMask*melt*(.41+.59*sparkMask);
  float quartz=stoneMask*(1.-smoothstep(.006,.045,abs(fold+.108)))*sparkMask;
  float ironBand=max(rust*.87,streak);
  float oreVein=clamp(ironBand+quartz*.72,0.,1.);
  vec3 ferrite=mix(vec3(.131,.052,.026),vec3(.48,.161,.053),.26+.56*fleck188);
  vec3 pyrite=mix(vec3(.403,.167,.031),vec3(1.,.64,.224),sparkMask);
  vec3 bedLight=mix(ferrite,pyrite,streak);
  bedLight=mix(bedLight,vec3(.83,.648,.351),quartz);
  float valueRatio=clamp(dot(diffuseColor.rgb,vec3(1.4,3.,1.1)),.38,1.33);
  diffuseColor.rgb=mix(diffuseColor.rgb,bedLight*(.42+.61*valueRatio),oreVein);
`;
// Luminance packs monochrome colour and ambient occlusion. Chroma
// offsets encode the two surface slopes in the same filtered sample.
export const stoneLight=inside=>`
  vec3 wallN=normal*mat3(viewMatrix);
  vec3 stoneAxis=abs(wallN);
  vec2 pickUV=vec2(oreP188.z-oreP188.x*.92,oreP188.y+.153*oreP188.z+.123*oreP188.x);
  vec2 stoneUV=${inside?"pickUV*.425":"mix(pickUV,oreP188.xz,smoothstep(.72,.93,stoneAxis.y))*.338"};
  vec3 rockSample=texture2D(passStone,stoneUV).rgb;
  float tone=dot(rockSample,vec3(.299,.587,.114));
  vec2 slope=(rockSample.rb-tone)*passReady;
  ${inside?stratum:"float oreVein=smoothstep(.035,.191,diffuseColor.r-diffuseColor.b);"}
  vec3 axisU=vec3(-.92,0.,1.);
  vec3 axisV=vec3(.123,1.,.153);
  vec3 grad=slope.x*axisU+slope.y*axisV;
  vec3 warped=normalize(wallN+(grad-wallN*dot(grad,wallN))*1.91);
  normal=mat3(viewMatrix)*warped;
  float crag=clamp(.24+1.63*tone,.24,1.66);
  diffuseColor.rgb*=mix(vec3(1.),vec3(crag),passReady);
  diffuseColor.rgb*=mix(vec3(.83,.9,1.02),vec3(.77,.74,.72),oreVein);
  vec3 pickEye=normalize(cameraPosition-oreP188);
  float adit=1.-smoothstep(-56.43,-52.73,oreP188.x);
  float wetFace=clamp(n188*.92+fleck188*.49-.27,.01,1.);
  vec3 lamp=normalize(vec3(-58.23,2.1,-94.62)-oreP188);
  float wetDot=max(dot(warped,normalize(lamp+pickEye)),0.);
  float sheen=wetDot*wetDot;
  sheen*=sheen; sheen*=sheen; sheen*=sheen;
  float darkBase=smoothstep(-.02,.58,oreP188.y);
  diffuseColor.rgb*=.61+.39*darkBase;
`;

export const caveLight=`
  float tungsten=smoothstep(.0,.115,mineBounce191.x);
  float oreFlash=sheen*(.27+.73*sheen*sheen)*wetFace;
  float shear=max(dot(warped,normalize(vec3(1.,.56,-.92))),0.);
  float grade=(.42+.54*shear+.24*crag);
  vec2 litPatch=(oreP188.yz-vec2(1.37,-95.1))*vec2(.65,.39);
  float lode=max(0.,1.-dot(litPatch,litPatch));
  vec3 haze=vec3(.031,.061,.099)*(.65+.35*shear);
  vec3 sparkle=vec3(1.0,.762,.427)*(.046+.16*oreVein+.18*streak)*oreFlash*grade;
  // Only polished edges line up with the moving lamp. Finer grains
  // still catch the light alongside the static tungsten work lamp.
  float facet=max(dot(warped,pickEye),0.);
  facet*=facet;facet*=facet;facet*=facet;facet*=facet;
  float cone=max(0.,dot(normalize(oreP188-headLight.xyz),headAxis.xyz));
  sparkle+=vec3(1.,.823,.48)*facet*streak*sparkMask*headLight.w*cone*cone*.27;
  // Compress tungsten highlights in the dark. Beyond the door there is
  // no direct view of the sun, even when the surface lights are at noon.
  float roof=(1.-smoothstep(-56.38,-53.,oreP188.x))*(1.-smoothstep(1.7,2.48,abs(oreP188.z+95.)));
  outgoingLight*=mix(1.,.49-.196*oreVein,roof)*(.78+.22*grade);
  // Mineral colour also follows the normal-map crevices instead of
  // ending abruptly at a triangle edge.
  float stain=roof*oreVein;
  float oxide=smoothstep(.22,.74,tone+.21*(n188-.5));
  outgoingLight=mix(outgoingLight,outgoingLight*vec3(.39,.66,.92)+vec3(.018,.021,.03)*crag,
    stain*(.982-.92*oxide));
  outgoingLight/=1.+outgoingLight*roof*.633;
  outgoingLight+=tungsten*adit*(
    (sparkle+diffuseColor.rgb*(vec3(.34,.31,.248)*grade+vec3(.117,.063,.029)*lode))*(.36+.64*darkBase)
    +haze*(.19+.45*darkBase)*(1.-oreVein)*crag);
  vec3 lanternDiff=(oreP188-vec3(-59.24,1.946,-94.184))*vec3(.96,.95,1.46);
  float wallPool=1.-smoothstep(.02,1.35,dot(lanternDiff,lanternDiff));
  outgoingLight+=vec3(.289,.137,.024)*wallPool*wallPool*tungsten*crag;
  if(cutFace.w>=0. && oreP188.z>-94.1){
    vec3 delta=oreP188-cutFace.xyz;
    vec2 patchUV=delta.xy*vec2(3.68,4.813);
    float impact=dot(patchUV,patchUV)+.33*delta.z*delta.z+.67*(tone-.42)+.23*(fleck188-.6);
    float bruise=(1.-smoothstep(.27,.91,impact))*(1.-smoothstep(1.26,2.3,cutFace.w));
    vec2 cracks=patchUV+.095*(rockSample.rg-.5)+.047*(n188-.5);
    float split=min(abs(cracks.x+.39*cracks.y),abs(cracks.y+.27*cracks.x));
    split=min(split,abs(cracks.x-.94*cracks.y));
    float fracture=1.-smoothstep(.018,.061,split);
    outgoingLight*=1.-bruise*(.31+.5*fracture);
    outgoingLight+=vec3(1.,.646,.272)*bruise*
      ((1.-smoothstep(.015,.115,cutFace.w))*.47+.193*(1.-fracture)*oxide);
  }
`;

export const mountainLight=`
  float polish=1.-abs(dot(warped,pickEye));
  outgoingLight+=vec3(.039,.071,.11)*polish*wetFace*darkBase*(.2+.8*(1.-districtLight.z));
  vec3 gate=oreP188-vec3(-54.18,1.25,-95.);
  float bloom=1.-smoothstep(.96,1.35,length(gate.yz*vec2(.43,.58)));
  outgoingLight+=vec3(.122,.064,.023)*bloom*mineBounce191.x*2.;
`;

export const pitWater=`
  // Shallow hollows at the gate and under the left wall. Reflections
  // are evaluated where the eye ray hits the mirrored lamp line.
  if (yard.y> -102.33 && yard.y< -92.96 && yard.x< -40.48 && yard.x> -59.3) {
  vec2 wet1=(yard+vec2(51.96,94.82))*vec2(.68,2.57);
  vec2 wet2=(yard+vec2(56.24,94.38))*vec2(.72,3.8);
  vec2 wet3=(yard+vec2(54.61,95.82))*vec2(.38,2.6);
  float pool=min(dot(wet1,wet1),min(dot(wet2,wet2),dot(wet3,wet3)));
  vec2 wet4=(yard+vec2(42.761,95.491))*vec2(.73,2.68);
  wet4.y-=.374*wet4.x;
  vec2 wet5=(yard+vec2(46.856,101.264))*vec2(.566,3.19);
  vec2 wet6=(yard+vec2(43.289,94.819))*vec2(1.67,4.2);
  float puddle=min(dot(wet4,wet4),min(dot(wet5,wet5),dot(wet6,wet6)));
  pool=min(pool,puddle+2.*(1.-sidingUse.y));
  if(pool<2.16){
  pool+=.31*groundNoise(yard*3.2)+.18*groundNoise(yard*14.3)-.22;
  float edge=pool+.9*(wash-.47)+.53*(fleck188-.5);
  float shine=1.-smoothstep(.51,.91,edge);
  float surface=1.-smoothstep(.491,.55,edge);
  vec3 eyeRay=normalize(cameraPosition-p188);
  vec2 reflectLine=yard-eyeRay.xz*(1.93/max(.07,eyeRay.y));
  float rim=1.-smoothstep(.03,.085,abs(edge-.55));
  float eddy=sin(yard.y*19.+wash*7.9+passClock*.7)*.072+.151*(fleck188-.45);
  bool outdoor=yard.x> -49.71;
  float shinePost=1.-smoothstep(.03,.26,abs(reflectLine.y+93.51+eddy));
  float slant=reflectLine.y+94.16+.2*(reflectLine.x+58.)+.21*eddy;
  float lampRipple=smoothstep(.16,.88,sin(39.*yard.x+eddy*22.+passClock*1.27))*
    smoothstep(.305,.78,fleck188+.13*(n188-.5));
  float strip=(1.-smoothstep(.03,.26,abs(slant)))*lampRipple;
  vec3 image=mix(vec3(.051,.082,.122),vec3(.19,.328,.443),smoothstep(.1,.76,eyeRay.y)*(1.-hollow));
  image*=1.-.44*districtLight.z;
  if(outdoor) {
    // Use the lamp, roof line and rail beam at their real heights, so a
    // moving camera catches short reflections even with no shadow maps.
    vec2 slope=eyeRay.xz/max(.07,eyeRay.y);
    vec2 wobble=vec2(eddy,eddy*.426);
    vec2 sky=yard-slope*3.36+wobble;
    float beam=contact(sky,vec2(-48.84,-99.971),vec2(.59,3.18),.33);
    float roof=contact(sky,vec2(-40.14,-97.44),vec2(1.766,1.23),.46);
    float rail=1.-smoothstep(.07,.26,abs(yard.y-slope.y*1.18+102.403+eddy));
    float glint=contact(yard-slope*1.63+wobble,vec2(-43.28,-97.03),vec2(.081),.206);
    float fixture=contact(sky,vec2(-48.06,-103.27),vec2(.118,.445),.39);
    image*=.96+.187*wash-.59*max(beam,roof)-.28*rail;
    image+=vec3(.73,.49,.167)*(glint*(.21+yardGlow192.x*7.)+fixture*(.21+yardGlow192.y*6.));
    image+=vec3(.204,.231,.25)*lampRipple*(.48+.52*rail);
  } else {
  image+=passState.x*vec3(.83,.41,.097)*(shinePost*.72+.16*pow(1.-smoothstep(.11,.84,abs(yard.y+94.63+eddy)),2.));
  vec2 pendant=reflectLine-vec2(-59.24,-94.184)+vec2(eddy*2.53,eddy*.68);
  float lanternReflection=1.-smoothstep(.013,.197,dot(pendant*vec2(.342,1.),pendant*vec2(.342,1.)));
  image+=passState.x*vec3(1.,.55,.168)*(.46*strip+lanternReflection*(.41+.73*lampRipple));
  // Project the miner onto the puddle in the eye plane. Sample the
  // silhouette at the boots and the hardhat in the floor material.
  vec2 rippleRay=eyeRay.xz/max(.091,eyeRay.y);
  vec2 heroDelta=yard-minerFoot.xz+vec2(eddy,eddy*.41);
  float shadowHeight=clamp(dot(heroDelta,rippleRay)/max(.01,dot(rippleRay,rippleRay)),0.,1.31);
  vec2 toBody=heroDelta-shadowHeight*rippleRay;
  float bodyMask=1.-smoothstep(.018,.081,dot(toBody,toBody));
  image=mix(image,vec3(.087,.041,.029)+vec3(.48,.186,.018)*smoothstep(1.05,1.23,shadowHeight),bodyMask*.73);
  vec2 lens=yard-rippleRay*headLight.y-headLight.xz+vec2(eddy*1.71,eddy*.57);
  image+=headLight.w*vec3(.93,.71,.36)*(1.-smoothstep(.002,.066,dot(lens,lens)))*(.46+.54*lampRipple);
  }
  image+=vec3(.24,.28,.315)*smoothstep(.84,.99,fleck188)*lampRipple;
  float horizon=1.-clamp(eyeRay.y,0.,1.);
  float reflectivity=.49+.46*horizon*horizon;
  diffuseColor.rgb*=1.-.45*shine;
  diffuseColor.rgb=mix(diffuseColor.rgb,image*(1.-shadow*.75),surface*reflectivity);
  diffuseColor.rgb+=rim*.024*vec3(.95,.91,.84);
  }
  }
`;

// Direct and reflected light still need a contact under the feet and
// the moving axles, even when dynamic shadow maps are disabled.
export const underFoot=`
  outgoingLight+=yardLight192(oreP188,diffuseColor.rgb);
  vec2 foot=(oreP188.xz-minerFoot.xz)*vec2(2.31,2.77);
  float heel=1.-smoothstep(.059,1.12,dot(foot,foot));
  vec2 shopPos=passState.w>1.5?vec2(-45.04,-99.33):vec2(-46.48,-98.45);
  float litShop=min(1.,passState.w);
  float shopFoot=litShop*contact(yard,shopPos,vec2(1.95,.96),.67);
  float under=max(heel*.63,max(.42*shadow,shopFoot*.69));
  outgoingLight*=1.-under;
  outgoingLight+=vec3(.16,.046,.006)*litShop*contact(yard,shopPos+vec2(-1.3,.47),vec2(.26,.26),1.29)*(1.-shopFoot);
`;

// Stiffeners, retaining side plates, sprung axle boxes and rolled steel lip.
export function skipFrame(body,b,rod) {
  const paint="#a66229", steel="#40504e", band="#293737", brass="#dab47d";
  const pt=(x,y,z)=>[x*(.369+y*.136),.436+y*.337,z*(.201+y*.127)];
  b.box(0,.348,0,.892,.112,.461,band);
  body.box(0,.439,0,.758,.051,.435,paint);
  for(const s of [-1,1]) {
    const z=s*.328,x=s*.505;
    b.box(.02,.379,s*.225,1.012,.076,.064,steel);
    b.box(x,.328,0,.069,.085,.38,band);
    rod(b,[x,.331,0],[x*1.155,.331,0],.042,.059,"#67706e",8);
    rod(b,[x*1.155,.331,0],[x*1.2,.331,0],.083,.076,steel,10);
    body.quad(pt(-1,0,s),pt(1,0,s),pt(1,1,s),pt(-1,1,s),paint);
    body.quad(pt(s,0,-1),pt(s,0,1),pt(s,1,1),pt(s,1,-1),"#a26931");
    body.box(0,.782,z,1.061,.059,.046,steel);
    body.box(0,.816,z,1.057,.011,.04,"#92917c");
    body.box(x,.782,0,.048,.057,.656,steel);
    body.box(x,.815,0,.041,.013,.636,"#a3aea1");
    body.box(0,.48,s*.221,.843,.049,.043,band);
    body.box(s*.407,.48,0,.038,.045,.477,steel);
    for(const delta of [-.84,-.31,.31,.84]) {
      const col=Math.abs(delta)>.6?steel:"#e5a545";
      body.quad(pt(delta-.044,.01,s*1.033),pt(delta+.044,.01,s*1.033),
        pt(delta+.044,1,s*1.033),pt(delta-.044,1,s*1.033),col);
      for(const h of [.19,.82]) {
        const [u,v,w]=pt(delta,h,s*1.048);
        body.box(u,v,w,.025,.026,.026,brass);
      }
    }
    for(const side of [-1,1]) {
      const a=s*.34;
      // Split leaf spring and the square bracket surrounding each journal.
      b.box(a,.324,side*.243,.174,.046,.16,band);
      b.box(a,.367,side*.307,.28,.022,.035,steel);
      b.box(a,.391,side*.307,.211,.021,.034,"#73847d");
      for(const r of [-1,1]) b.box(a+.069*r,.372,side*.324,.024,.094,.021,brass);
      body.quad(pt(s*1.028,.01,side*.92),pt(s*1.028,.01,side*.744),
        pt(s*1.028,.94,side*.744),pt(s*1.028,.94,side*.92),steel);
    }
    // Ivory bars on the outside of the bin, following the incline.
    for(let i=0;i<4;i++) {
      const start=-.66+.36*i;
      body.quad(pt(s*1.014,.29,start),pt(s*1.014,.29,start+.162),
        pt(s*1.014,.58,start+.26),pt(s*1.014,.58,start+.098),i%2?"#ffdca2":"#473f33");
    }
  }
}

export function tramWheel(b,rod,side) {
  const rim=(a,z,r)=>[r*Math.cos(a),r*Math.sin(a),z*side];
  for(let i=0;i<14;i++) {
    const a=2*Math.PI*i/14,e=2*Math.PI*(i+1)/14;
    const profile=[[-.044,.129],[-.03,.129],[-.025,.112],[.039,.111],[.039,.091],[.021,.082],[.021,.045]];
    for(let j=1;j<profile.length;j++) {
      const l=profile[j-1],r=profile[j];
      b.quad(rim(a,...l),rim(e,...l),rim(e,...r),rim(a,...r),
        ["","#56605d","#9f9e89","#919b96","#616963","#44504b","#333936"][j]);
    }
    if(i%2===0) {
      const [x,y,z]=rim(a,.023,.067);
      b.box(x,y,z,.014,.014,.024,"#838673");
    }
  }
  rod(b,[0,0,-.02*side],[0,0,.061*side],.047,.042,"#c28b4f",8);
  rod(b,[0,0,.062*side],[0,0,.071*side],.024,.025,"#5f6b65",6);
}

export function headgear(b,rod,x,z) {
  const brass="#d29c50", teal="#49605c", dark="#273335", faded="#84908a";
  const px=x+1.175;
  // Drill guide and oil-fed jack. Nothing crosses the bit's travel.
  for(const side of [-1,1]) {
    const dz=z+side*.476;
    rod(b,[x+.41,.41,dz],[x+.41,3.54,dz],.052,.052,faded);
    for(const y of [.44,2.1,3.38]) {
      rod(b,[x+.41,y,dz],[x+.41,y+.112,dz],.078,.078,teal);
      b.box(x+.455,y+.061,dz,.146,.069,.13,brass);
    }
    b.box(x+.186,.655,z+.978*side,2.008,.266,.086,teal);
    b.box(x+.206,.806,z+.978*side,2.004,.044,.09,brass);
    for(const w of [-1,1]) b.box(x+.835*w,.56,z+side*.837,.39,.286,.28,dark);
    for(let i=0;i<6;i++) {
      const y=.762+.418*i;
      b.box(px-.15*y,y,z+side*(.856-.106*y),.07,.103,.108,"#76847a");
    }
    const sx=side*.098;
    b.box(px+.133,.386,z+side*.85,.187,.177,.15,teal);
    b.box(px+.134,.489,z+side*.85,.20,.027,.154,faded);
    for(const t of [-1,1]) b.box(px+.221,.387,z+side*.85+.45*t*sx,.03,.047,.034,brass);
    // Gold-edged wheel and six steel spokes at the head of the rig.
    const tip=[x+.55,3.14,z+side*.513];
    const wheel=(a,r)=>[tip[0],tip[1]+Math.sin(a)*r,tip[2]+Math.cos(a)*r];
    for(let i=0;i<12;i++) {
      const a=i*Math.PI/6,d=a+Math.PI/6;
      b.quad(wheel(a,.143),wheel(d,.143),wheel(d,.202),wheel(a,.202),i%3?brass:faded);
      if(!(i%2)) b.face(wheel(a,.169),wheel(a+.22,.169),tip,teal);
    }
    rod(b,[tip[0]-.095,tip[1],tip[2]],tip,.074,.061,dark);
    rod(b,tip,[tip[0]+.04,tip[1],tip[2]],.063,.047,brass);
  }
  // Motor, cooling fins and a pressure gauge.
  const motorZ=z-.655;
  b.box(px+.206,.595,motorZ,.102,.41,.562,teal);
  for(let i=0;i<6;i++) b.box(px+.276,.435+i*.057,motorZ,.055,.022,.456,i===5?faded:dark);
  b.box(px+.115,.972,motorZ,.23,.139,.41,teal);
  rod(b,[px+.08,1.17,motorZ],[px+.226,1.17,motorZ],.145,.147,dark,12);
  rod(b,[px+.226,1.17,motorZ],[px+.24,1.17,motorZ],.123,.123,"#e2cb92",12);
  manometer(b,px+.243,1.17,motorZ);
  rod(b,[px+.246,1.17,motorZ],[px+.258,1.17,motorZ],.022,.022,dark,6);
  rod(b,[px+.245,1.17,motorZ],[px+.246,1.247,motorZ-.054],.012,.009,"#813726",5);
  for(let row=0;row<2;row++) {
    const tube=t=>[px+.17-.98*t,1.02+2.02*t+.38*Math.sin(t*7.7),
      motorZ+(row?.13:.61)*t+(row?.07:-.07)-.124*Math.sin(5.1*t)];
    for(let i=0;i<9;i++) rod(b,tube(i/9),tube((i+1)/9),.022,.022,row?brass:dark,4);
  }
  for(const side of [-1,1]) {
    // Chamfered foot and railings with a striped warning plate.
    b.box(x+1.523,.226,z+.605*side,.047,.223,1.128,dark);
    for(let i=0;i<8;i++) {
      const p=z+.605*side-.55+i*.134;
      b.quad([x+1.55,.127,p],[x+1.55,.127,p+.07],
        [x+1.55,.312,p+.145],[x+1.55,.312,p+.075],i%4?"#dda646":"#ae823f");
    }
    b.box(x+1.556,.362,z+.605*side,.074,.056,1.16,faded);
  }
}

// The foundry shares one fixed shell. The ladle pivots on the same trunnion
// throughout each pour. The shipyard borrows a temporary shed for the
// bollards. A permanent shop to its east clears the freight siding.
export function makeFoundry(stage,root,api) {
  const {Group,Batch,rod,site}=api;
  const shop=new Group(),shell=new Batch();
  shop.name="Stone Pass · casting shed";
  shop.position.set(site.x,.043,site.z);
  root.add(shop);
  const brass="#b5874e",brushed="#abbaac",black="#343837",teal="#35585b",stone="#685748";
  const brick=["#9e5632","#b06e41","#86472f","#a85736"];
  const cyl=(b,x,y,z,r,top,height,color,sides=12)=>rod(b,[x,y,z],[x,y+height,z],r,top,color,sides);
  const add=(b,name,parent=shop)=>{
    const mesh=b.mesh(name);
    mesh.castShadow=false;
    parent.add(mesh);
    return mesh;
  };
  shell.box(0,.039,0,3.98,.132,2.01,stone);
  for(let i=0;i<12;i++)
    shell.box(-1.819+i*.33,.117,.928,.313,.045,.155,i%3?"#a58c70":"#908068");
  const cx=-1.342,cz=-.379;
  for(let i=0;i<9;i++) {
    const radius=i<6?.512:.492-.092*(i-6);
    for(let j=0;j<12;j++) {
      const row=(i%2)*.25+j;
      const at=(t,h,r)=>[cx+r*Math.cos((row+t)*Math.PI/6),.126+i*.184+h,cz+r*Math.sin((row+t)*Math.PI/6)];
      shell.quad(at(0,0,radius),at(.98,0,radius),at(.98,.173,radius),at(0,.173,radius),brick[(i+3*j)%4]);
      if(i>=5) shell.quad(at(0,.172,radius),at(.98,.172,radius),
        at(.98,.201,radius-.115),at(0,.201,radius-.115),stone);
    }
  }
  cyl(shell,cx,.112,cz,.47,.47,1.26,"#4f3d37");
  cyl(shell,cx,1.692,cz,.259,.178,1.64,black);
  for(let i=0;i<3;i++) {
    cyl(shell,cx,1.692+.77*i,cz,.293-.026*i,.293-.026*i,.107,brass);
    cyl(shell,cx,.21+.526*i,cz,.556,.556,.081,teal);
  }
  shell.box(cx,.733,.119,.525,.729,.19,black);
  shell.box(cx,.709,.232,.404,.596,.039,"#ef6b17");
  for(let i=0;i<5;i++) {
    const x=cx-.172+i*.086;
    shell.box(x,.587,.263,.029,.358,.031,black);
    shell.box(x,.824,.258,.063,.167+.129*Math.sin(i+1),.027,"#ffda79");
    shell.box(cx,.453+i*.117,.289,.478,.019,.016,brass);
  }
  for(const z of [-.501,.49]) {
    const x=-.397;
    shell.box(x,.699,z,.164,1.15,.128,teal);
    shell.box(x,.222,z,.288,.189,.227,black);
    shell.box(x,1.203,z,.201,.165,.173,brass);
    rod(shell,[x,1.2,z-.104],[x,1.2,z+.104],.062,.062,brushed,8);
  }
  // Receiving mould with two flared bollards joined by a short runner.
  shell.box(.68,.283,0,1.37,.352,.98,teal);
  shell.box(.68,.471,0,1.424,.073,1.01,black);
  shell.box(.68,.524,0,1.363,.065,.938,"#b78d59");
  shell.box(.68,.562,0,1.26,.029,.854,"#423d39");
  for(const side of [-1,1]) {
    const z=side*.473;
    shell.box(.674,.449,z,1.404,.086,.102,brass);
    for(const x of [.209,1.13]) {
      shell.box(x,.347,z,.081,.412,.097,brushed);
      shell.box(x,.386,z*1.126,.04,.05,.024,black);
    }
  }
  for(let i=0;i<4;i++) {
    const z=i*.118-.307;
    rod(shell,[1.58,.12,z],[1.68+.088*i,1.35+.114*i,z-.061],.029,.025,brass,6);
    shell.box(1.59,.66,z,.3,.11,.109,stone);
  }
  if(api.permanent) dressShop(shell,rod);
  const main=weatherIron(add(shell,"Stone Pass · furnace and casting table"),stage);
  const pivot=new Group();pivot.position.set(-.397,1.2,0);
  shop.add(pivot);
  const bowl=new Batch();
  cyl(bowl,0,-.344,0,.224,.36,.594,black,16);
  cyl(bowl,0,-.198,0,.284,.297,.067,brass,16);
  cyl(bowl,0,.21,0,.377,.377,.068,brushed,16);
  cyl(bowl,0,.276,0,.326,.326,.011,"#ffab38",16);
  for(const side of [-1,1]) {
    const h=side*.085;
    bowl.quad([.308,.22,h],[.485,.27,h],[.485,.344,h],[.308,.317,h],stone);
    bowl.box(-.11,.03,side*.286,.291,.063,.127,teal);
    rod(bowl,[0,0,.274*side],[0,0,.433*side],.074,.074,black,8);
  }
  bowl.box(.398,.269,0,.203,.033,.162,brass);
  rod(bowl,[-.294,.112,0],[-.857,.262,0],.041,.034,black,8);
  weatherIron(add(bowl,"Stone Pass · crucible",pivot),stage);
  const flow=new Batch(),forms=new Batch();
  cyl(flow,0,0,0,.031,.047,1,"#ffaf24",9);
  const jet=add(flow,"Stone Pass · molten iron");
  jet.position.set(0,.60,0);
  jet.material.emissive.set("#ff7111");
  jet.material.emissiveIntensity=2.4;
  forms.box(.627,.026,0,1.03,.047,.123,"#786755");
  for(const x of [.367,.965]) {
    cyl(forms,x,0,0,.227,.211,.075,brushed);
    cyl(forms,x,.064,0,.167,.112,.115,black);
    cyl(forms,x,.145,0,.113,.123,.28,teal);
    cyl(forms,x,.406,0,.144,.171,.089,black);
    cyl(forms,x,.465,0,.171,.16,.054,brass);
    for(let j=0;j<4;j++) cyl(forms,x+.18*Math.cos(j*Math.PI/2),.062,.18*Math.sin(j*Math.PI/2),.026,.028,.05,brass,6);
  }
  const dies=api.permanent?new Map():null;
  const tops=api.permanent?null:add(forms,"Stone Pass · cast mooring bollards");
  const fit=item=>{
    item.position.y=.572;
    item.material.emissive.set("#ff650d");
  };
  if(tops) fit(tops);
  let current=tops,key="";
  let next=0;
  function paint(s,quiet,time) {
    const forge=api.permanent?s?.forge:null;
    shop.visible=api.permanent?!!forge:!!(s?.started&&(s.casting || !s.anchored || !stage.gameRef?.port160?.open));
    if(!shop.visible) return;
    if(forge && key!==(forge.job||forge.last)) {
      key=forge.job||forge.last;
      if(current) current.visible=false;
      current=dies.get(key);
      if(!current && key) {
        const blank=new Batch();
        castingBlank(key,blank,rod);
        current=add(blank,"Stone Pass · "+key);
        fit(current);dies.set(key,current);
      }
    }
    const active=forge?!!forge.job:s.casting>0;
    const amount=forge?forgePhase(forge):s.anchored?1:active?1-s.casting/api.duration:0;
    const phase=api.heatPhase(amount);
    const a=quiet?0:phase.tilt;
    pivot.rotation.z=-.941*a;
    jet.visible=!quiet && active && phase.pour>0;
    if(jet.visible) {
      const u=Math.cos(.941*a),v=Math.sin(.941*a);
      jet.position.x=.485*u+.27*v-.397;
      jet.scale.set(.52+phase.pour*.53,(.6-.485*v+.27*u)*phase.pour,.87);
      jet.position.y=1.2-.485*v+.27*u-jet.scale.y;
      if(time>=next && phase.pour>.92) {
        next=time+.46;
        stage.woodlandFX.burst("ore",site.x+jet.position.x,.616,site.z);
      }
    }
    if(current) {
      current.visible=phase.fill>.02;
      current.material.emissiveIntensity=1.243*phase.heat;
      current.scale.y=.12+phase.fill*.88;
    }
  }
  return {paint,main,shop,get tops(){return current;},jet};
}

// Broad, chipped ironstone, coal or gangue. Each load is a single mesh.
// Build from a common floor so changes in stored volume never lift a heap.
const batches={
  coal:["#28292c","#3a4143","#303434","#464947","#414344","#636562"],
  iron:["#643e31","#774934","#aa7453","#734b3b","#855844","#d4a778"],
  metal:["#655339","#957548","#79573b","#a68553","#8e7052","#e9bc6d"]
};
export function orePile(b,type,seed,store=false) {
  const tones=batches[type];
  let hash=4057+seed*974+type.length*37;
  const rand=()=>((hash=Math.imul(hash,1664525)+1013904223>>>0)/4294967296);
  function piece(x,y,z,rx,ry,rz) {
    const rim=[],base=[],angle=rand()*6.28,spread=.55+rand()*.21;
    const a=tones[1+Math.floor(rand()*3)];
    for(let i=0;i<5;i++){
      const d=angle+i*1.257+rand()*.34;
      const u=rx*(.79+.29*rand())*Math.cos(d),v=rz*(.8+.32*rand())*Math.sin(d);
      base.push([x+u,y,z+v]);
      rim.push([x+u*spread+rx*.069,y+ry*(.68+rand()*.31),z+v*spread]);
    }
    const crown=[x-.12*rx,y+ry,z+.112*rz];
    for(let i=0;i<5;i++) {
      const j=(i+1)%5;
      b.quad(base[i],base[j],rim[j],rim[i],i===3?tones[0]:a,.79+rand()*.21);
      b.face(rim[i],rim[j],crown,rand()>.914?tones[5]:tones[4],.75+.39*rand());
    }
  }
  if(store) {
    for(let i=0;i<4;i++) for(let j=0;j<3;j++) {
      const x=(i-1.5)*.216,z=(j-1)*.201;
      const r=.167+.05*rand();
      piece(x,0,z,r,.23+rand()*.181-x*x,r*.901);
    }
    for(let i=0;i<7;i++) piece(Math.cos(i*2.7)*.23,0,Math.sin(i*2.7)*.151,.194,.317+.162*rand(),.158);
  } else {
    for(let i=0;i<3;i++) {
      for(let j=0;j<2;j++) {
        const x=(i-1)*.103+.028*(rand()-.5),z=(j-.5)*.123;
        const r=.074+rand()*.042;
        piece(x,0,z,r,.273+.11*rand(),r*.891);
      }
    }
    piece((rand()-.5)*.073,.22,.022,.121,.135+.063*rand(),.099);
  }
  return b;
}

// Permanent furnace fittings share the same textured, tiled shell.
// The copper cooling pipes wrap around the body behind the fire door.
function dressShop(b,rod) {
  const dark="#26373b",steel="#83999e",rim="#e1ad57",copper="#ba7041",body="#236966";
  b.box(.052,.68,-.776,3.69,1.22,.116,dark);
  for(let i=0;i<17;i++) {
    b.box(-1.696+.218*i,.692,-.705,.179,1.12,.054,i%3===0?"#495c61":"#3b4d51");
  }
  for(const x of [-1.665,.152,1.789]) {
    b.box(x,1.044,-.798,.111,1.865,.17,body);
    b.box(x,.204,-.798,.212,.124,.25,rim);
    b.box(x,1.892,-.798,.186,.107,.227,rim);
  }
  for(const y of [1.285,1.792,1.861]) b.box(.063,y,-.775,3.86,.049,.077,steel);
  for(const y of [1.01,1.093,1.178]) {
    rod(b,[-.905,y,-.505],[1.632,y,-.505],.028,.028,copper,7);
    for(const x of [-.779,.233,.988,1.582]) rod(b,[x,y,-.505],[x+.06,y,-.505],.043,.043,rim,6);
  }
  // Motor controller, ceramic feed-throughs and a pressure gauge.
  b.box(.801,1.58,-.645,.96,.65,.223,body);
  b.box(.805,1.59,-.52,.875,.554,.063,dark);
  rod(b,[.621,1.633,-.481],[.621,1.633,-.399],.177,.183,rim,14);
  rod(b,[.621,1.633,-.397],[.621,1.633,-.381],.151,.151,"#fff4dc",14);
  rod(b,[.59,1.58,-.37],[.684,1.74,-.37],.018,.009,"#af341c",5);
  for(const x of [.498,.617,.735]) b.box(x,1.419,-.457,.075,.07,.069,x<.55?"#e7763b":rim);
  for(const x of [.918,1.036,1.154]) {
    b.box(x,1.594,-.45,.062,.32,.075,steel);
    b.box(x,1.65,-.393,.07,.077,.109,rim);
    rod(b,[x,1.89,-.64],[x,1.999,-.64],.048,.044,"#e8d4a0",7);
    rod(b,[x,1.985,-.64],[x,2.033,-.64],.061,.049,steel,7);
  }
  // A segmented band and bolts around the stack, free of the side posts.
  for(const y of [2.03,2.611,3.304]) {
    const r=y>3?.203:.243;
    rod(b,[-1.342,y,-.379],[-1.342,y+.065,-.379],r+.046,r+.042,copper,11);
    for(let j=0;j<8;j++) {
      const a=j*Math.PI/4;
      const at=t=>[-1.342+t*Math.cos(a),y+.033,-.379+t*Math.sin(a)];
      rod(b,at(r+.015),at(r+.063),.022,.023,rim,5);
    }
  }
}

// Rising surface inside the sand box. All four moulds fit the same runner.
// Only the current casting is visible, one buffer per shape on first use.
export function castingBlank(key,b,rod) {
  const steel="#657c83",rust="#9a562e",edge="#d3d4bd",brass="#c7a15f",dark="#454748";
  const axis=(x,y,z,h,r,c,n=10)=>rod(b,[x,y,z],[x,y+h,z],r,r,c,n);
  b.box(.63,.038,0,1.108,.061,.091,rust);
  if(key==="brace") {
    for(const x of [.29,.66,1.03]) {
      const at=a=>[x,.095+Math.sin(a)*.285,Math.cos(a)*.281];
      for(let i=0;i<10;i++) {
        const a=at(Math.PI*i/10),d=at(Math.PI*(i+1)/10);
        rod(b,a,d,.056,.056,i===4||i===5?edge:steel,7);
      }
      for(const z of [-.284,.284]) {
        b.box(x,.063,z,.116,.083,.108,dark);
        b.box(x,.021,z,.196,.042,.171,brass);
      }
    }
    for(const z of [-.16,.16]) rod(b,[.239,.327,z],[1.094,.327,z],.022,.022,edge,6);
  } else if(key==="drum") {
    const shaft=(a,d,r,col)=>rod(b,[a,.334,0],[d,.334,0],r,r,col,16);
    shaft(.13,1.181,.218,steel);
    for(const x of [.185,1.016]) {
      shaft(x,x+.105,.317,brass);
      shaft(x-.017,x+.122,.273,dark);
      shaft(x-.04,x+.15,.121,edge);
    }
    for(let i=0;i<9;i++) shaft(.307+i*.08,.346+i*.08,.229,i%2?dark:steel);
    for(const x of [.343,.96]) b.box(x,.072,0,.132,.125,.484,dark);
  } else if(key==="axle") {
    for(const z of [-.184,.184]) {
      const run=(a,d,r,col)=>rod(b,[a,.146,z],[d,.146,z],r,r,col,10);
      run(.09,1.202,.068,steel);
      run(.512,.779,.145,dark);
      run(.571,.72,.161,steel);
      for(const x of [.142,.968]) {
        run(x,x+.153,.106,brass);
        run(x+.047,x+.094,.134,edge);
      }
    }
  } else {
    // Eyes are hollow even at the lowest quality.
    for(const x of [.297,.68,1.063]) {
      axis(x,.022,0,.06,.176,dark);
      const at=a=>[x,.192+Math.sin(a)*.131,Math.cos(a)*.136];
      for(let i=0;i<14;i++) rod(b,at(i*Math.PI/7),at((i+1)*Math.PI/7),.036,.036,edge,6);
      for(const z of [-.109,.109]) axis(x,.06,z,.055,.051,brass,7);
    }
  }
}

// A pressed shell sitting just above the ears, in avatar bind space.
// Join the brow lamp, its cable and the battery into the same piece.
export function minerCap(b,rod,hood) {
  const ochre=hood?"#d06f27":"#e79020",amber=hood?"#ed8c29":"#ffb92d";
  const black="#29222a",bronze="#754122",steel="#5e6567";
  const edge="#ffcf60",shine="#fff6bc",salt="#ebd896";
  const z=hood?-.015:-.021;
  const shell=[
    [2.826,.558,.565,null], [2.843,.625,.635,black],
    [2.855,.674,.688,bronze], [2.882,.671,.69,edge],
    [2.91,.61,.626,ochre], [2.98,.622,.636,black],
    [3.01,.615,.632,"#57372b"], [3.057,.61,.629,amber],
    [3.118,.597,.607,shine], [3.18,.569,.578,ochre],
    [3.30,.478,.492,amber], [3.393,.302,.321,amber],
    [3.424,.158,.193,edge]
  ];
  let lower;
  const n=16;
  for(const [y,rx,rz,tint] of shell) {
    const row=[];
    for(let i=0;i<n;i++) {
      const u=i*Math.PI*2/n, c=Math.cos(u);
      const peak=y>=2.84 && y<=2.89?Math.pow(Math.max(0,c),4):0;
      const side=Math.sin(u);
      const soft=x=>Math.sign(x)*Math.pow(Math.abs(x),.82);
      row.push([soft(side)*rx,y-.026*peak,z+soft(c)*rz+.106*peak]);
    }
    if(lower) for(let i=0;i<n;i++) {
      const next=(i+1)%n;
      b.quad(lower[i],lower[next],row[next],row[i],tint);
    }
    lower=row;
  }
  for(let i=0;i<n;i++) b.face([0,3.44,z],lower[i],lower[(i+1)%n],amber);

  // Three embossed stiffeners on top, tapering at the rear.
  for(const x of [-.214,0,.214]) {
    const central=x===0,w=central?.056:.024;
    const arc=[
      [3.21,.562],[3.315,.48],[3.42,.295],[3.47,.068],
      [3.456,-.178],[3.38,-.415],[3.251,-.562],[3.16,-.583]
    ].map(([y,p])=>[y-(central?0:.05),z+p*(central?1:.946)]);
    for(let j=1;j<arc.length;j++) {
      const [y,p]=arc[j-1],[v,q]=arc[j];
      b.quad([x-w,y,p],[x+w,y,p],[x+w,v,q],[x-w,v,q],central?edge:amber);
      for(const d of [-w,w]) {
        const s=x+d;
        b.quad([s,y,p],[s,v,q],[s,v-.07,q*.89],[s,y-.07,p*.89],ochre);
      }
    }
  }
  // Rear latch and enamel reflector. These catch the light when entering.
  b.box(0,2.99,z-.644,.319,.211,.1,black);
  b.box(0,3.013,z-.707,.272,.111,.047,steel);
  b.box(0,3.024,z-.736,.21,.055,.02,"#ff603e");
  b.box(0,3.039,z-.749,.153,.014,.012,"#fff1ac");
  for(const s of [-1,1]) {
    b.box(s*.113,2.927,z-.704,.046,.057,.063,salt);
    b.box(s*.619,2.94,z,.067,.121,.158,bronze);
    b.box(s*.655,2.953,z,.022,.087,.106,salt);
  }
  const cable=[[.117,3.063,z-.678],[.387,3.008,z-.55],[.584,2.95,z-.32],
    [.639,2.945,z-.026],[.592,2.956,z+.344],[.422,2.98,z+.549],[.111,3.058,z+.648]];
  for(let j=1;j<cable.length;j++) rod(b,cable[j-1],cable[j],.021,.021,black,5);
  b.box(0,3.089,z+.608,.237,.26,.128,bronze);
  const bezel=[[.614,.176],[.686,.179,black],[.709,.19,steel],[.76,.187,black],
               [.787,.162,edge],[.802,.135,bronze],[.817,.122,"#fffcd9"]];
  for(let j=1;j<bezel.length;j++) {
    const [a,r]=bezel[j-1],[c,s,t]=bezel[j];
    rod(b,[0,3.084,z+a],[0,3.084,z+c],r,s,t,12);
  }
  return [0,3.084,z+.82];
}

// Bind the shell to the existing head. Never reset a live skeleton to its
// bind pose here: it can interrupt a swing for a frame after a saved game.
export function helmetLamp({Batch,rod,Matrix,Vector,Point}) {
  const source={value:new Vector(0,0,0,0)},axis={value:new Vector(0,0,0,0)};
  const lens=new Point(),world=new Point();
  let hat,wearer;
  function fit(skin) {
    const {skeleton}=skin;
    const index=skeleton.bones.findIndex(b=>b.name==="Head");
    if(index<0) return;
    const b=new Batch();
    lens.set(...minerCap(b,rod,skin.name==="ranger-goblin"));
    hat=b.mesh("Stone Pass · headlamp and shell");
    hat.castShadow=hat.receiveShadow=false;
    hat.material.emissive.set("#24170c");
    hat.applyMatrix4(new Matrix().copy(skeleton.boneInverses[index]).multiply(skin.bindMatrix));
    skeleton.bones[index].add(hat);
  }
  function update(actor,hero,inside,calm,age,hit) {
    const skin=actor?.char?.skinMesh;
    if(!inside || !skin || hero.down) {
      if(hat) hat.visible=false;
      source.value.w=0;
      return;
    }
    if(skin!==wearer) {
      if(hat) {
        hat.removeFromParent();
        hat.geometry.dispose();hat.material.dispose();
        hat=null;
      }
      wearer=skin;
      fit(skin);
    }
    if(!hat) {source.value.w=0;return;}
    hat.visible=true;
    hat.localToWorld(world.copy(lens));
    const angle=actor.char.body.rotation.y;
    const fade=Math.min(1,Math.max(0,(-hero.x-52.28)*.9));
    const dip=calm?.15:.125+.105*Math.max(0,1-Math.abs(age-.48)*3);
    const norm=1/Math.sqrt(1+dip*dip);
    source.value.set(world.x,world.y,world.z,fade);
    let x=Math.sin(angle)*norm,y=-dip*norm,z=Math.cos(angle)*norm;
    if(hit && !calm) {
      const dx=hit.x-world.x,dy=hit.y-world.y,dz=hit.z-world.z;
      const n=1/Math.max(.01,Math.hypot(dx,dy,dz));
      let w=Math.min(1,age*4,Math.max(0,(.78-age)*5));
      w=w*w*(3-2*w);
      x+=(dx*n-x)*w;y+=(dy*n-y)*w;z+=(dz*n-z)*w;
      const r=1/Math.max(.01,Math.hypot(x,y,z));
      x*=r;y*=r;z*=r;
    }
    axis.value.set(x,y,z,0);
  }
  return {update,get hat(){return hat;},source,axis,cut:{value:new Vector(0,0,0,-1)}};
}

// Light only the receiving surfaces, in their existing pass. All
// locations are world-space. The cone does not brighten rock behind it.
export const lampLight=`
  if(headLight.w>0.){
    vec3 ray=oreP188-headLight.xyz;
    float d2=dot(ray,ray);
    float zLamp=dot(ray,headAxis.xyz);
    float sqCone=max(0.,d2-zLamp*zLamp)/(.037+.214*zLamp*zLamp);
    float penumbra=1.-smoothstep(.54,1.41,sqCone);
    float sharp=1.-smoothstep(.064,.42,sqCone);
    float fall=headLight.w*smoothstep(-.16,.09,zLamp)/(1.+.247*d2);
    vec3 incident=ray*inversesqrt(max(.012,d2));
    float cosine=abs(dot(incident,normal*mat3(viewMatrix)));
    vec3 reflector=vec3(1.,.829,.517)*(.41*penumbra+.6*sharp)+vec3(.029,.032,.038);
    outgoingLight+=fall*reflector*(.35+.65*cosine)*
      (diffuseColor.rgb*1.92+vec3(.12,.111,.082)*(.63+.48*fleck188));
  }
`;

// Keep one ballistic clock per strike. Each chip falls to the stone
// floor, rebounds, rolls a little and settles before the loose ore fades.
const chipColors={
  iron:["#995030","#dd8e44","#facc74","#c98442","#e6b365"],
  coal:["#343643","#4f4952","#514e48","#2a3037","#5a5d63"],
  metal:["#848c8f","#b1afa4","#e6d0a2","#928779","#e3c373"],
  shale:["#655753","#9f816b","#565967","#7a6b57","#ada395"]
};
export function looseOre(strike,age,low,emit) {
  if(!strike || age<0 || age>1.49) return;
  const drill=!!strike.level;
  const width=low?4:8;
  for(let i=0;i<width;i++) {
    const t=age-i*(drill?.034:.012);
    if(t<0 || t>=1.21) continue;
    const r=.027+.006*((i*17+3)%6);
    const speed=.64+.187*((i*11+2)%8);
    const y0=(strike.y??.781)+.021*(i%3);
    const floor=.043+r*.78;
    const hit=(Math.sqrt(speed*speed+19.6*(y0-floor))+speed)/9.8;
    const bounce=(9.8*hit-speed)*(.255+.022*(i%3));
    const settle=hit+bounce/4.9;
    const first=Math.min(t,hit);
    const u=Math.max(0,Math.min(settle,t)-hit);
    const y=t<hit?y0+speed*t-4.9*t*t:floor+Math.max(0,bounce*u-4.9*u*u);
    const roll=Math.min(.139,Math.max(0,t-settle));
    const run=first+u*.61+.52*roll*(1-roll/.278);
    const spin=(7.1+1.2*(i%5))*run;
    const size=r*Math.min(1,(1.21-t)/.23);
    const x=strike.x+.83*Math.sin(i*4.19+.34)*(.031+run);
    const z=strike.z-.10-run*(.51+.15*(i%4));
    const kind=i%4===3?"shale":strike.metal && i%2===0?"metal":strike.coal && (i%3===0||!strike.iron)?"coal":strike.iron?"iron":"shale";
    emit(x,y,z,i+spin,size,chipColors[kind][i%5]);
  }
}

// Hardened steel assembly sliding down the four stationary guides.
// The clamp, oil hose bosses and opposed nuts move with the ram.
export function ramHead(b,rod) {
  const bronze="#b47b32",enamel="#315659",steel="#76827e",black="#263337";
  rod(b,[0,.27,0],[0,.752,0],.118,.12,black,10);
  for(const y of [.29,.413,.714,1.28])
    rod(b,[0,y,0],[0,y+.055,0],.131,.131,y===.29?steel:bronze,10);
  for(const d of [-1,1]) {
    b.box(0,.969,d*.307,.246,.196,.221,enamel);
    b.box(.117,.972,d*.423,.223,.136,.137,steel);
    b.box(.239,.967,d*.439,.128,.131,.11,black);
    // The shoe runs on the outside of the column.
    b.box(.342,.964,d*.473,.069,.314,.171,bronze);
    b.box(.478,.964,d*.473,.066,.314,.171,black);
    b.box(.411,.962,d*.55,.203,.298,.046,enamel);
    for(const y of [.866,1.057]) {
      rod(b,[.488,y,d*.475],[.533,y,d*.475],.036,.031,steel,6);
      rod(b,[.207,y,d*.149],[.253,y,d*.149],.037,.035,black,6);
    }
  }
  b.box(.231,.97,0,.039,.214,.242,black);
  b.box(.257,.971,0,.017,.172,.198,enamel);
  for(let i=0;i<3;i++) b.box(.269,.913+i*.056,0,.015,.022,.146,steel);
}

// Graduations run clockwise around the gauge. Its red sector can be seen
// on a small screen without an extra decal texture.
function manometer(b,x,y,z) {
  for(let j=0;j<11;j++) {
    const a=(j-5)*.445;
    const outer=.106,inner=j%2?.084:.069;
    const tick=(angle,r)=>[x,y+Math.cos(angle)*r*1.21,z-Math.sin(angle)*r];
    b.quad(tick(a-.047,outer),tick(a+.047,outer),
      tick(a+.06,inner),tick(a-.06,inner),j>7?"#b43120":"#292628");
  }
  const hoop=(t,r)=>[x+.001,y+r*Math.cos(t)*1.214,z-r*Math.sin(t)];
  for(let j=0;j<16;j++) {
    const a=j*Math.PI/8,c=a+Math.PI/8;
    b.quad(hoop(a,.114),hoop(c,.114),hoop(c,.148),hoop(a,.148),j%4?"#ae8246":"#e7b760");
  }
}
