// Upper log boom and the pedestrian crossing at Stone Pass. The water,
// raft curves, navigation and the edges of the bridge use one centreline.
// All dimensions are metres. The mill still receives freight at p = 1.
const clip=(n,a,b)=>Math.max(a,Math.min(b,n));
const mix=(a,b,k)=>a+(b-a)*k;
export const brook={
  z:-85.64, x:-40.77, width:2.12, head:-94.91, mouth:-71.90,
  deck:.813, half:3.31, ramp:1.63
};
const survey=[
  // Z, X, half-width on an east-west slice, dx/dz
  [brook.head,-39.81,.12,.08],
  [-94.49,-39.77,1.28,.08],
  [-93.91,-39.72,1.71,.081],
  [-92.4,-39.59,1.889,.05],
  [-90.82,-39.56,1.932,-.009],
  [-88.69,-39.73,2.04,-.184],
  [brook.z,brook.x,2.431,-.468],
  [-83.22,-42.231,2.726,-.755],
  [-79.11,-46.165,3.196,-.989],
  [-76.31,-48.505,3.01,-.677],
  [-74.23,-49.573,2.821,-.354],
  [-73.17,-49.854,2.735,-.183],
  [-71.30,-49.971,2.765,.052],
  [-69.21,-49.637,2.671,.214],
  [-68.30,-49.40,2.59,.134]
];
export function bank(z,axis=1) {
  let i=1;
  while(i<survey.length-1 && survey[i][0]<z) i++;
  const a=survey[i-1],b=survey[i],dz=b[0]-a[0],t=clip((z-a[0])/dz,0,1);
  if(axis===2) return mix(a[2],b[2],t);
  return mix(a[1],b[1],(3-2*t)*t*t)+t*(1-t)*dz*(a[3]*(1-t)-b[3]*t);
}

export function streamSurvey(tail) {
  // Use horizontal cross-sections up to the saw wheel. Fixed Z keeps
  // both embankments monotone even at the narrow turn under the bridge.
  const start=brook.head,end=-68.30-start;
  const lower=[[-49.4,-68.3],...tail.slice(1)],marks=[0];
  for(let i=1;i<lower.length;i++) {
    const [x,z]=lower[i-1],p=lower[i];
    marks.push(marks[i-1]+Math.hypot(p[0]-x,p[1]-z));
  }
  function along(d) {
    const t=clip(d,0,marks.at(-1));
    let i=1;
    while(i<marks.length-1 && marks[i]<t) i++;
    const a=lower[i-1],b=lower[i],s=(t-marks[i-1])/(marks[i]-marks[i-1]);
    return [mix(a[0],b[0],s),mix(a[1],b[1],s)];
  }
  function at(d,side=0,y=.094) {
    if(d<=end) {
      const z=start+Math.max(0,d);
      return [bank(z)+side*bank(z,2),y,z];
    }
    const k=d-end,p=along(k),a=along(k-.6),b=along(k+.6);
    const gain=Math.min(1,k*.63);
    const v=Math.atan2(b[0]-a[0],b[1]-a[1])*gain;
    const r=side*(2.59+.071*Math.sin(k*.45));
    return [p[0]+r*Math.cos(v),y,p[1]-r*Math.sin(v)];
  }
  return {at,end:end+marks.at(-1),source:end};
}

// Keep the existing save format: the same normalised progress and cargo
// specify the entire train of timber, including partially filled rafts.
export function course() {
  const points=[],lengths=[];
  let end=0;
  for(let i=0;i<=280;i++) {
    const z=mix(brook.head,-68.3,i/280),x=bank(z);
    if(i) end+=Math.hypot(x-points[i-1][0],z-points[i-1][1]);
    points.push([x,z]);lengths.push(end);
  }
  function measure(z) {
    const at=(z-brook.head)*280/(-68.3-brook.head),i=Math.floor(at);
    return mix(lengths[i],lengths[i+1],at-i);
  }
  const launch=measure(-90.84),mill=measure(brook.mouth);
  function pose(p,d=0,out={}) {
    const s=clip(mix(launch,mill,clip(p,0,1))+d,0,end);
    let low=0,high=points.length-1;
    while(high-low>1) {
      const middle=(low+high)>>1;
      if(lengths[middle]<s) low=middle;else high=middle;
    }
    const z=mix(points[low][1],points[high][1],(s-lengths[low])/(lengths[high]-lengths[low]));
    out.x=bank(z);
    out.z=z;
    out.rot=Math.atan2(bank(z+.27)-bank(z-.27),.54);
    return out;
  }
  return {pose,points:points.filter((p,i)=>!(i%4)&&p[1]>=-90.94&&p[1]<-71.21),end:mill-launch};
}

export function crossingY(x,z) {
  if(Math.abs(z-brook.z)>brook.width/2+.15) return 0;
  const u=(Math.abs(x-brook.x)-brook.half)/brook.ramp;
  return u>=1 ? 0 : mix(brook.deck,.043,Math.max(0,u));
}
export function boomY(x,z) {
  if(Math.abs(z+91.22)>1.313 || x< -38.20 || x> -35.53) return 0;
  return mix(.467,.044,clip((x+36.53),0,1));
}

// A wall of overlapping rock colliders could trap a player loading an old
// save in the water. Project onto the nearer bank instead. The shallow ramp
// begins on land. A side rail stops the player stepping off the deck.
const rail=brook.width*.5-.27,reach=brook.half+brook.ramp-.21;
export function streamBlocked(x,z,dock,padding=0) {
  if(z<brook.head-.14 || z> -76.8 || x< -51.7 || x> -35) return false;
  const dz=Math.abs(z-brook.z);
  if(dz<=rail-padding) return false;
  if(dz<brook.width*.5+.175+padding && Math.abs(x-brook.x)<reach+padding) return true;
  if(dock && z> -92.31+padding && z< -90.14-padding && x> -37.83+padding) return false;
  return Math.abs(x-bank(z))<bank(z,2)+.135+padding;
}
export function resolveStream(h,x0=h.x,z0=h.z,dock=false) {
  const x=h.x,z=h.z;
  if(!streamBlocked(x,z,dock)) return;
  const delta=z-brook.z;
  if(Math.abs(delta)<1.55 && Math.abs(x-brook.x)<reach+.08) {
    const side=delta<0?-1:1;
    // Loading on the rail can drop the player onto the deck. Approaching
    // the same timber laterally from land must leave them on the bank.
    if(Math.abs(z0-brook.z)<=rail+.001 || (z0===z && x0===x && Math.abs(delta)<brook.width*.5))
      h.z=brook.z+side*(rail-.001);
    else {
      h.z=brook.z+side*(brook.width*.5+.20);
      if(streamBlocked(x,h.z,dock)) {
        if(Math.abs(z0-brook.z)>brook.width*.5+.17&&!streamBlocked(x0,z0,dock)) {
          h.x=x0;h.z=z0;
        } else h.z=brook.z+side*(rail-.001);
      }
    }
    h.vz=0;
    return;
  }
  if(dock && z> -92.45 && z< -89.99 && x> -38.06) {
    h.z=clip(z,-92.30,-90.15);
    h.x=Math.max(x,-37.825);h.vx=0;
    return;
  }
  // Project the rounded upstream end onto the dry side of the weir.
  if(z<brook.head+.71 && z0<brook.head+.05) {
    h.z=brook.head-.158;h.vz=0;return;
  }
  const c=bank(z);
  h.x=c+(x0>=c?1:-1)*(bank(z,2)+.149);
  h.vx=0;
}
export function clearStreamFence(p,runs) {
  // Only affects the visible rails. World boundaries and the movement
  // clamp remain authoritative even where the rafting channel exits.
  if(p.vertical) {
    if(p.line< -51 || p.line> -38) return runs;
    const next=[];
    for(const [a,b] of runs) {
      if(b< -94.95 || a> -73){next.push([a,b]);continue;}
      let at=a;
      const n=Math.ceil((b-a)*6);
      for(let j=0;j<n;j++){
        const start=mix(a,b,j/n),z=start+.08;
        if(z>brook.head && z< -73 && Math.abs(p.line-bank(z))<bank(z,2)+.29){
          if(start-at>.12) next.push([at,start]);
          at=mix(a,b,(j+1)/n);
        }
      }
      if(b-at>.12) next.push([at,b]);
    }
    return next;
  }
  const z=p.line;
  if(z<brook.head || z> -73) return runs;
  const x=bank(z),r=bank(z,2)+.44;
  return runs.flatMap(([a,b])=>b<=x-r || a>=x+r ? [[a,b]] :
    [[a,x-r],[x+r,b]].filter(([lo,hi])=>hi-lo>.09));
}
export function keepYardClear(x,z) {
  return x> -55.83 && x< -31.21 && z> -106.41 && z< -78.4;
}
export function timberRows(count) {
  const rows=Math.max(1,Math.ceil(count/13)),per=Math.ceil(count/rows);
  return {rows,per,pitch:.204,length:1.347,spacing:1.775};
}

// One static mesh. The piers, diagonal braces and handrails sit entirely
// outside the maximum 13-log raft. Plank ends follow the same ramp as feet.
export function crossingArt(b,rod) {
  const {x,z,half,ramp,width}=brook;
  const dark="#594132",beam="#7d563b",pale="#dbaf7c",iron="#435052";
  const timber=["#b88655","#be9568","#a77650","#a9774c","#c49161","#b68356"];
  const v=(u,d,h)=>[x+u,crossingY(x+u,z)+h,z+d];
  function span(a,c,d,k,y,h,colour) {
    const p=v(a,d,y),q=v(c,d,y),r=v(c,k,y),s=v(a,k,y);
    const t=v(a,d,y-h),u=v(c,d,y-h),l=v(c,k,y-h),m=v(a,k,y-h);
    b.quad(p,s,r,q,colour);
    b.quad(p,q,u,t,colour,.72);
    b.quad(m,l,r,s,colour,.79);
    b.quad(s,p,t,m,colour,.81);
    b.quad(q,r,l,u,colour,.89);
    b.quad(t,u,l,m,colour,.61);
  }
  const rail=width/2-.06;
  for(const side of [-1,1]) {
    const j=side*rail;
    for(const h of [.06,.647]) {
      for(const [a,c] of [[-half-ramp,-half],[-half,half],[half,half+ramp]])
        span(a,c,j-.056,j+.056,h,.095,h<.1?dark:pale);
    }
    for(const u of [-half,half]) {
      const X=x+u,Z=z+j;
      b.box(X,.236,Z,.282,.649,.315,"#645c51");
      b.box(X,.508,Z,.332,.12,.382,"#84847c");
      b.box(X,.626,Z,.205,.215,.215,dark);
      rod(b,[X,.235,Z],[X-Math.sign(u)*.594,.618,Z],.082,.063,beam,6);
    }
    for(let i=-3;i<=3;i++){
      const u=clip(i,-2,2)*half/2+(Math.abs(i)===3?Math.sign(i)*(ramp-.079):0);
      const X=x+u,y=crossingY(X,z),Z=z+j;
      b.box(X,y+.291,Z,.123,.803,.135,beam);
      b.box(X,y+.696,Z,.154,.063,.157,pale);
      b.box(X,y+.559,Z,.148,.066,.149,iron);
      b.box(X,y+.741,Z,.124,.027,.13,iron);
      if(i>-2 && i<=2) {
        const a=u-half/2;
        rod(b,v(a,j,.123),v(u,j,.534),.039,.039,beam,5);
        rod(b,v(a,j,.534),v(u,j,.123),.046,.046,dark,5);
      }
    }
    for(const k of [-1,1]) {
      const X=x+side*half,Z=z+k*.617;
      b.box(X,.585,Z,.349,.171,.314,beam);
    }
    b.box(x,.619,z+.607*side,half*2+.317,.164,.167,dark);
  }
  for(const [a,c,n] of [[-half-ramp,-half,6],[-half,half,26],[half,half+ramp,6]]) {
    const h=(c-a)/n;
    for(let i=0;i<n;i++) {
      const e=a+i*h,f=e+h;
      const off=.018*Math.sin(i*9+a);
      span(e+.006,f-.006,-width*.534+off,width*.534+off,0,.106,timber[(i*5+2)%6]);
      if(i%2===0) {
        for(const side of [-1,1]) {
          const d=.689*side;
          b.quad(v(e+.097,d-.02,.004),v(e+.097,d+.02,.004),v(e+.14,d+.02,.004),v(e+.14,d-.02,.004),iron);
        }
      }
    }
  }
  // Stringer faces under the sloping ends, set back from the open span.
  for(const s of [-1,1]) for(const d of [-.68,.68])
    span(half*s,(half+ramp)*s,d-.086,d+.086,-.096,.151,dark);
  return b;
}

// The saved carrier follows the freight route. Let the visible worker
// walk the final metre onto the landing and turn to face the water.
// If the visitor comes right up to the winch, give them the nearer side.
export function winchPose(p,w,wait,visible,hero,dt) {
  const turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
  if(!visible) { p.near=false;return p; }
  if(!wait) p.south=false;
  else if(!p.south && Math.hypot(hero.x+37.077,hero.z+91.867)<.67) p.south=true;
  else if(p.south && Math.hypot(hero.x+37.077,hero.z+90.484)<.67) p.south=false;
  const x=wait?-37.077:w.x,z=wait?p.south?-90.484:-91.867:w.z;
  const face=wait?p.south?-1.96:-1.126:w.rot||0;
  const distance=Math.hypot(p.x-x,p.z-z);
  if(!p.near||distance>4.1){
    p.near=true;p.x=x;p.z=z;p.angle=face;p.moving=!!w.walking;
    return p;
  }
  const moving=distance>.075;
  const angle=moving?Math.atan2(x-p.x,z-p.z):face;
  const step=Math.min(1,dt*(wait?2.13:3.91)/Math.max(.001,distance));
  p.x=mix(p.x,x,step);
  p.z=mix(p.z,z,step);
  p.angle+=turn(p.angle,angle)*Math.min(1,11.6*dt);
  p.moving=!!w.walking||moving;
  return p;
}

export function dockRamp(b) {
  const z=-91.22;
  for(const end of [-1,1]) {
    const y=z+end*1.01;
    b.quad([-36.539,.359,y-.08],[-36.539,.359,y+.08],[-35.527,-.063,y+.08],[-35.527,-.063,y-.08],"#6b4937");
    b.quad([-36.539,.359,y],[-35.527,-.063,y],[-35.527,-.153,y],[-36.539,.269,y],"#644536");
  }
  for(let i=0;i<6;i++) {
    const a=-36.53+i/6,c=a+.161;
    const p=(x,d,t=0)=>[x,.467-(x+36.53)*.423+t,z+d];
    b.quad(p(a,-1.169),p(a,1.169),p(c,1.169),p(c,-1.169),i%2?"#bd8b5b":"#b68152");
    for(const s of [-1,1]) b.quad(p(a,s*1.169),p(c,s*1.169),p(c,s*1.169,-.076),p(a,s*1.169,-.076),"#795039");
  }
}

// Cool water enters the boom through an arched stone culvert. Its lintel
// is low, leaving the warehouse doors and their approach visible.
export function headwater(b,rod) {
  const x=-39.79,z=-94.77;
  const stone=["#696d67","#8b8879","#6d756f","#75746a","#807e71"];
  for(let i=0;i<2;i++) for(let j=-4;j<=4;j++) {
    if(!i && Math.abs(j)<2) continue;
    b.box(x+j*.307,.155+i*.255,z-.13,.301,.243,.47,stone[(j+4+i)%5]);
  }
  b.box(x,.568,z-.12,2.93,.079,.61,"#989078");
  b.box(x,.178,z+.003,.935,.34,.066,"#242c2c");
  for(let j=-2;j<=2;j++) b.box(x+.179*j,.18,z+.066,.026,.267,.064,"#45504a");
  for(const sign of [-1,1]) {
    for(let j=0;j<4;j++) b.box(x+sign*(1.202+j*.166),.142-j*.012,z+.223+j*.316,
      .339,.393-j*.049,.39,stone[(4-j)%5],.453*sign);
    // Log guides are parallel to, and outside, the swept width of the raft.
    const p=[x+sign*1.64,.152,z+1.042],q=[x+.22+sign*1.704,.154,-92.15];
    rod(b,p,q,.075,.072,"#906a44",7);
    for(const v of [p,q]){
      b.box(v[0],.185,v[2],.155,.416,.15,"#6b4f33");
      b.box(v[0],.362,v[2],.173,.053,.175,"#554b3e");
    }
  }
}

export const bridgeWater=`
  vec2 foot43=p-vec2(-40.77,-85.64);
  float cover43=1.-smoothstep(.83,1.54,abs(foot43.y+.036*detail));
  float shadow43=bridgeOpen43*cover43*(1.-smoothstep(2.64,4.13,abs(foot43.x)));
  water*=1.-.61*shadow43;
  float nearDeck43=1.-smoothstep(1.45,3.6,abs(foot43.y));
  vec2 ray43=cameraPosition.xz-p;
  vec2 mirror43=foot43-ray43*.658/max(.39,cameraPosition.y-.094);
  float beam43=(1.-smoothstep(.03,.174,abs(abs(mirror43.y)-1.+.04*sin(p.x*8.+raftTime43*1.64))));
  water=mix(water,vec3(.114,.068,.038),.494*beam43*nearDeck43*bridgeOpen43);
  float pool43=1.-smoothstep(.312,1.09,length((p+vec2(39.79,94.48))*vec2(1.24,1.328)));
  float wake43=.5+.5*sin(p.x*12.14+p.y*22.6-raftTime43*6.4+sin(p.x*47.+p.y*14.));
  water+=vec3(.48,.56,.61)*pool43*wake43*wake43;
`;


// Re-use the tree sheet. Each trunk needs just four triangles per side,
// including the bark, rings and both end faces. UVs for tools and lashings
// use the neutral patch already present in the tree atlas.
import {atlasHeight,barkUV,needleV,timberLight} from "./bark.js";
export function boomLog(b,x,y,z,length,r,kind,palette) {
  const uv=b.riverUV??=[],n=9;
  const birch=kind==="birch",half=length*.5;
  const seed=x*13.21+z*163.13+y*21.13;
  const k=birch?1.46:timberLight;
  const a=i=>i*Math.PI*2/n;
  const point=(i,side)=>{
    const t=a(i),radius=r*(side<0?1:.95)*(.975+.025*Math.cos(t*3-seed));
    return [x+radius*Math.cos(t),y+radius*Math.sin(t),z+side*half];
  };
  const warm=palette[0],light=birch?"#ffe7c1":kind==="oak"?"#edc698":"#ffdfad";
  const ring=(u,i)=>[(u+Math.cos(a(i))*56)/256,(64+Math.sin(a(i))*56)/atlasHeight];
  for(let i=0;i<n;i++) {
    const p=point(i,-1),q=point(i+1,-1),s=point(i,1),t=point(i+1,1);
    const damp=.855+.189*Math.sin(a(i)+.47);
    const f=k*damp*(1+.097*Math.cos(seed+i*7));
    b.quad(p,q,t,s,warm,f);
    const l=barkUV(i/n,0),e=barkUV((i+1)/n,0);
    const top=barkUV((i+1)/n,1),bot=barkUV(i/n,1);
    uv.push(...l,...e,...top,...l,...top,...bot);
    b.face(q,p,[x,y,z-half],light);
    b.face(s,t,[x,y,z+half],light);
    uv.push(...ring(192,i+1),...ring(192,i),.75,64/atlasHeight,
      ...ring(64,i),...ring(64,i+1),.25,64/atlasHeight);
    if(birch && i%2===0) {
      const t=.5+.29*Math.cos(seed*3+i*4.2);
      const mark=(v,k)=>[v[0]+(v[0]-x)*.012,v[1]+(v[1]-y)*.012,z-half+length*t+k];
      b.face(mark(p,-.023),mark(q,.004),mark(q,.037),"#675a4f");
      neutralUV(b);
    }
  }
}
function neutralUV(b) {
  while(b.riverUV.length<b.ps.length*2/3) b.riverUV.push(.04,needleV(.91));
}
export function boomWood(b,name,texture,Attr) {
  const mesh=b.mesh(name);
  if(b.riverUV){
    neutralUV(b);
    mesh.geometry.setAttribute("uv",new Attr(b.riverUV,2));
    mesh.material.map=texture;
  }
  return mesh;
}

export function bankside(b,stone,rod) {
  // Reeds in little fans on the shallow toe, drift gravel around their
  // roots. Leave clear access at the landing, footbridge and mill sluice.
  let seed=7487;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const rock=["#827f71","#968a74","#62695d","#848276","#b1ae8a"];
  for(const side of [-1,1]) for(let group=0;group<29;group++) {
    const z=-93.57+(group+.74*random())*.831;
    if(Math.abs(z-brook.z)<1.4 ||
      side>0&&(Math.abs(z+91.22)<1.76||Math.abs(z+73.73)<2.14) ||
      side<0&&Math.abs(z+89.92)<1.38)continue;
    const x=bank(z)+side*bank(z,2)*1.038;
    const qty=2+Math.floor(random()*4);
    const radius=.039+random()*.154;
    for(let i=0;i<qty;i++) {
      const a=x+side*(random()-.28)*.356,c=z+(random()-.5)*.73;
      const r=i?.034+random()*.089:radius;
      stone(b,a,.073,c,r,r*(.43+.64*random())+.055,rock[(group+i)%rock.length],random()*3);
    }
    if(group%3===1)continue;
    for(let i=0;i<22;i++){
      const a=x+side*random()*.23,c=z+(random()-.5)*.52;
      const h=.24+.377*random(),s=random()*Math.PI*2;
      const w=.011+random()*.025,X=Math.cos(s),Z=Math.sin(s),v=.072+.13*random();
      const base=[a-w*Z,.121,c+w*X],foot=[a+w*Z,.121,c-w*X];
      const mid=[a+X*v*.32-w*Z*.63,h*.7,c+Z*v*.32+w*X*.63];
      const top=[a+X*v*.32+w*Z*.63,h*.7,c+Z*v*.32-w*X*.63];
      const green=["#6c793a","#7e8d45","#9b9952","#748842","#64804c"][i%5];
      b.quad(base,foot,top,mid,green,.744);
      b.face(mid,top,[a+X*v,h,c+Z*v],green,1.243);
    }
    if(group%5<2) for(let i=0;i<3;i++) {
      const a=x+side*random()*.15,c=z+(random()-.5)*.26;
      const h=.46+random()*.32,X=(random()-.5)*.23;
      rod(b,[a,.111,c],[a+X*.77,h-.07,c],.014,.009,"#697745",4);
      rod(b,[a+X*.77,h-.07,c],[a+X,h+.071,c+.003],.027,.023,"#935d39",5);
    }
  }
}

// Damp margin, dry shelf and gravel read the existing woodland tiles.
export const riverside=`
vec3 base=diffuseColor.rgb;
vec2 p=bankPoint.xz;
float grit=groundNoise(p*13.2);
float wash=groundNoise(p*.677);
float smudge=groundNoise(p*4.2);
if (bankPoint.y<.220) {
  float sand=1.-smoothstep(.126,.176,bankPoint.y+(smudge-.51)*.05);
  float bankGreen=smoothstep(.002,.049,base.g-base.r);
  float gritEdge=smoothstep(.53,.78,grit+.137*(smudge-.53));
  vec3 marsh=mix(vec3(.135,.201,.072),vec3(.287,.321,.121),wash);
  vec3 pebbles=mix(vec3(.228,.169,.125),vec3(.52,.467,.327),grit);
  float wet=1.-smoothstep(.08,.124,bankPoint.y);
  vec3 bank=mix(marsh,pebbles,clamp(sand*(1.-.82*bankGreen)+gritEdge*.48,0.,1.));
  vec3 ground=pathWatercolour(p,bank,wash,smudge);
  ground*=.903+.218*grit;
  ground*=1.-.229*wet;
  float shadow=contact(p,vec2(-40.77,-85.64),vec2(4.75,1.014),.48)*bridgeOpen43;
  shadow=max(shadow,contact(p,vec2(-37.41,-91.22),vec2(.735,1.173),.48)*landingOpen43);
  diffuseColor.rgb=ground*(1.-.37*shadow);
} else {
  diffuseColor.rgb=base*(.73+.28*wash+.28*grit);
}`;
