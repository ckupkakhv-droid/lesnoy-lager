// The first visit to a clearing must be playable even when a mobile
// connection drops after leaving camp. Keep hit boxes and AI untouched.
// Build these little articulated figures only if a nearby animal is
// still waiting for its pack. The full rig replaces it in the same frame.
const templates=new Map();
const tau=Math.PI*2;
const dark="#282424",ivory="#ffe8b8";
function sculpt(kind,api) {
  const deer=kind==="deer",wolf=kind==="wolf",boar=kind==="boar",sheep=kind==="sheep"||kind==="shorn";
  const body=new api.Batch(),head=new api.Batch(),hoof=new api.Batch();
  const fur=wolf?"#797b7a":deer?"#a9592b":sheep?"#ad7b46":"#674332";
  const belly=wolf?"#dfdac8":deer?"#f7d9aa":sheep?"#dac398":"#916042";
  const brow=wolf?"#4a4949":deer?"#914626":sheep?"#604536":"#432f2b";
  const leg=wolf?"#95918b":deer?"#b76c47":sheep?"#62493d":"#50312c";
  let b=body;
  function rod(a,c,r,s,color){api.rod(b,a,c,r,s,color,6);}
  // Rounded sections lie in XY, positions run from rump to nose.
  function loft(row,col,under=col,back=col,count=9){
    let prev;
    for(const [x,y,z,w,h] of row) {
      const ring=Array.from({length:count},(_,i)=>{
        const a=tau*i/count;
        return [x+w*Math.cos(a),y+h*Math.sin(a),z];
      });
      if(prev) for(let i=0;i<count;i++){
        const mid=Math.sin(tau*(i+.5)/count),j=(i+1)%count;
        const c=mid<-.74?under:mid>.84?back:col;
        const shade=.94+mid*.1+.025*Math.cos(i*2);
        if(prev[0][0]===prev[1][0]) b.face(prev[i],ring[j],ring[i],c,shade);
        else if(!w) b.face(prev[i],prev[j],ring[i],c,shade);
        else b.quad(prev[i],prev[j],ring[j],ring[i],c,shade);
      }
      prev=ring;
    }
  }
  function oval(x,y,z,w,h,d,c,under=c,count=7){
    loft([[x,y,z-d,0,0],[x,y,z-d*.55,.84*w,.83*h],[x,y,z+.28*d,w,h],[x,y,z+d,0,0]],c,under,c,count);
  }
  const shorn=kind==="shorn";
  const y=deer?.85:boar?.56:sheep?.57:.58;
  const rise=deer?.285:boar?-.015:sheep?.115:.105;
  const span=deer?.38:wolf?.39:boar?.41:.339;
  const reach=deer?.62:wolf?.565:boar?.568:.479;
  const size=deer?.196:wolf?.164:boar?.25:shorn?.172:.221;
  const hip=deer?.782:boar?.447:sheep?.448:.489;
  const wool=sheep && !shorn,colour=shorn?"#e0c5a0":fur;
  loft([[0,y,-span*1.56,0,0],[0,y,-span*1.27,size*.83,size],
     [0,y,-span*.79,size,size*1.26],[0,y-.02,.0,size*.91,size*(wolf?1.06:1.25)],
     [0,y+.015,span*.73,size*1.03,size*1.33],[0,y+.023,span*1.16,size*.79,size],
     [0,y+rise*.47,span*1.56,0,0]],colour,belly,wool?"#c58d4f":brow,10);
  if(deer || wolf || sheep) {
    rod([0,y+.04,span*.8],[0,y+rise,reach+.045],size*.92,size*.61,colour);
    rod([0,y-.013,span+.081],[0,y+rise-.051,reach+.073],size*.53,size*.42,belly);
  }
  if(wool) for(const side of [-1,1]) for(let j=0;j<6;j++)
    oval(side*.145,y+.12,.124*j-.304,.098,.129,.132,j%2?"#b6824c":"#b98854");
  if(boar) for(let i=0;i<9;i++)
    rod([0,y+.21,span*.99-i*.087],[0,y+.42-i*.009,span*.76-i*.087],.059,.002,brow);
  if(wolf) {
    rod([0,y+.079,-span],[0,y-.064,-.78],.084,.109,brow);
    rod([0,y-.064,-.78],[0,y-.248,-.939],.109,.035,fur);
    rod([0,y-.246,-.939],[0,y-.321,-1],.04,.007,dark);
  } else {
    oval(0,y+.007,-span*1.34,.062,.115,.107,deer?ivory:brow);
  }
  for(const s of [-1,1]){
    if(deer) for(let j=0;j<7;j++) {
      const a=.086*j-.26;
      oval(s*.166,y+(j%2?.077:.115),a,.019,.015,.022,ivory,ivory,5);
    }
    for(const z of [-span,span]) oval(s*size*.61,y-.093,z,size*.4,size*.81,size*.65,colour,leg);
  }
  b=head;
  const radius=boar?.199:wolf?.15:.138,chin=boar?-.16:sheep?-.088:deer?-.047:.01;
  const nose=boar?.425:wolf?.365:deer?.316:.265;
  loft([[0,.026,-.141,0,0],[0,.01,-.073,radius*.87,radius*.87],
    [0,.008,.061,radius,radius],[0,-.02,.172,radius*.73,radius*.72],
    [0,chin,nose-.025,radius*.41,radius*.41],[0,chin,nose+.026,0,0]],sheep?brow:fur,boar?leg:belly,brow);
  const snout=boar?"#c78a70":dark;
  oval(0,chin+.022,nose,radius*.501,radius*.308,.047,snout);
  for(const s of [-1,1]){
    const x=radius*.78*s;
    oval(x,.029,.15,.026,.029,.034,dark);
    oval(x*1.06,.04,.168,.011,.011,.015,"#fff8d3",ivory,5);
    const top=[s*(wolf?.154:.237),wolf?.314:deer?.237:.245,-.093];
    rod([x*.77,.088,-.009],top,.075,.008,brow);
    rod([x*.83,.118,.032],[top[0]*.951,top[1]*.9,-.071],.048,.006,"#d3947d");
    if(boar) {
      oval(s*.046,chin+.025,nose+.032,.02,.025,.018,dark);
      rod([x*.78,-.17,.251],[x,-.104,.273],.029,.024,ivory);
      rod([x,-.104,.273],[x*1.16,-.036,.253],.024,.002,ivory);
    }
    if(deer) {
      const horn="#d1ad7e";
      rod([x*.57,.068,0],[s*.152,.298,-.062],.029,.025,brow);
      rod([s*.152,.298,-.062],[s*.263,.398,-.182],.026,.019,horn);
      rod([s*.263,.398,-.182],[s*.335,.515,-.211],.019,.003,ivory);
      rod([s*.144,.286,-.056],[s*.138,.381,.126],.023,.003,horn);
      rod([s*.255,.391,-.171],[s*.218,.502,-.13],.017,.003,ivory);
    }
    if(sheep){
      const horn="#f1ce85";
      let p=[s*.093,.113,.025];
      for(let j=0;j<=9;j++){
        const angle=j*.56, r=.153-j*.008;
        const next=[s*(.169+.005*j),.016+Math.cos(angle)*r,.008-Math.sin(angle)*r];
        rod(p,next,.052-j*.004,.048-j*.004,j%2?horn:"#cc9c63");
        p=next;
      }
    }
  }
  b=hoof;
  const knee=[0,-hip*.48,-.054],ankle=[0,-hip+.086,0];
  rod([0,.035,0],knee,size*.285,size*.193,leg);
  rod(knee,ankle,size*.18,size*.145,deer?belly:leg);
  rod(ankle,[0,-hip+.013,.027],size*.169,size*.224,wolf?belly:dark);
  oval(0,-hip+.035,.052,size*.24,.034,wolf?.091:.063,wolf?leg:dark);
  return {base:body.mesh(kind+" · frame"),head:head.mesh(kind+" · head"),foot:hoof.mesh(kind+" · leg"),
    y:y+rise,z:reach,hip,span,side:size*.63};
}

export function fieldStandin(group,kind,api) {
  if(!templates.has(kind)) templates.set(kind,sculpt(kind,api));
  const t=templates.get(kind);
  const root=new api.Group(),body=new api.Group(),head=t.head.clone(),legs=[];
  head.position.set(0,t.y,t.z);
  root.name="Trail · "+kind;
  body.add(t.base.clone(),head);
  for(let i=0;i<4;i++) {
    const foot=t.foot.clone();
    foot.position.set(i%2?t.side:-t.side,t.hip,i<2?t.span:-t.span);
    body.add(foot);
    legs.push(foot);
  }
  root.add(body,api.shadow(.51,.31));
  group.add(root);
  return {root,body,head,legs,hip:t.hip,phase:0,kind};
}

export function trackStandin(view,a,ground,dt,time,quiet=false) {
  const {root,body,head,legs}=view;
  const active=a.alive!==false;
  if(!(root.visible=active)) return;
  root.position.set(a.x,ground,a.z);
  body.rotation.y=a.rot;
  const speed=a.speed||0, walk=Math.min(1,speed*1.3);
  const alarm=a.state==="warn" || a.state==="charge";
  const cycle=view.phase+=Math.min(.12,dt)*Math.min(19,2.65+speed*2.8);
  head.rotation.x=(alarm?.38:0)+(quiet?0:.082*walk*Math.sin(cycle*2)+.052*Math.sin(time*2.8));
  head.rotation.y=quiet?0:.146*(1-walk)*Math.sin(time*1.89);
  for(let j=0;j<4;j++){
    const foot=legs[j],theta=cycle+((j===0||j===3)?Math.PI:0);
    foot.rotation.x=Math.sin(theta)*walk*(quiet?.235:.417);
    foot.position.y=view.hip;
    foot.position.y+=Math.max(0,Math.cos(theta))*.046*walk;
  }
}

export class Standins {
  actors=new Map();
  constructor(group,api) {
    this.group=group;
    this.api=api;
  }
  track(a,kind,ground,dt,time,near) {
    let v=this.actors.get(a.id);
    if(!a.alive || (v && v.kind!==kind)) {
      this.drop(a.id);
      v=null;
    }
    if(!near || !a.alive) {
      if(v) v.root.visible=false;
      return;
    }
    if(!v) {
      v=fieldStandin(this.group,kind,this.api);
      this.actors.set(a.id,v);
    }
    trackStandin(v,a,ground,dt,time,this.api.quiet.matches);
  }
  drop(id) {
    const v=this.actors.get(id);
    if(!v) return;
    v.root.removeFromParent();
    this.actors.delete(id);
  }
  clear() {
    for(const id of this.actors.keys()) this.drop(id);
  }
}
