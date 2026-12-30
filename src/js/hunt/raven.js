import {coatMaterial} from "../fauna.js";

// One skinned draw for the whole bird, including its wing tips and fan.
// The two wrists lag behind the shoulders as each stroke reverses.
export function makeRaven(api) {
  const bones=[],bind=[],ids=[],weights=[],texture=[];
  const b=new api.Batch(),ink="#141d2d",ash="#2d4158",mid="#253551";
  function joint(name,x,y,z,parent) {
    const p=bind[parent]||[0,0,0],j=new api.Bone();
    j.name=name;j.position.set(x-p[0],y-p[1],z-p[2]);
    if(parent!==undefined) bones[parent].add(j);
    bones.push(j);bind.push([x,y,z]);return bones.length-1;
  }
  const body=joint("Raven keel",0,0,0);
  const neck=joint("Raven head",0,.045,-.148,body);
  const tail=joint("Fan",0,.012,.16,body);
  const pair=[];
  function face(a,c,d,tint,value=1,gloss=.88) {
    b.face(a,c,d,tint,value);
    for(const p of [a,c,d]) {
      const [x,y,z,j,k=j,t=0]=p;
      ids.push(j,k,0,0);weights.push(1-t,t,0,0);
      texture.push((x+y*.37)*1.28-z*.386,z*.452+y*.68,gloss);
    }
  }
  function quad(a,c,d,e,tint,value,gloss) {
    face(a,c,d,tint,value,gloss);
    face(a,d,e,tint,value,gloss);
  }
  // A rounded chest narrows at the rump, with a short heavy bill.
  function loft(rows,n,colours,gloss=.9) {
    const pt=([z,y,w,h,j,k,f,x=0],i)=>{
      const theta=i*Math.PI*2/n;
      return [x+w*Math.cos(theta),y+h*Math.sin(theta),z,j,k,f];
    };
    for(let j=1;j<rows.length;j++) for(let i=0;i<n;i++) {
      const low=rows[j-1],high=rows[j];
      quad(pt(low,i),pt(low,i+1),pt(high,i+1),pt(high,i),colours[(j*7+i)%colours.length],
        1+.106*Math.sin(i*21.3+j*.78),gloss);
    }
  }
  loft([[-.212,.04,.056,.048,neck,body,.27],[-.153,.009,.113,.112,body,neck,.29],
    [-.068,0,.139,.146,body],[.05,.006,.131,.127,body],[.17,.019,.083,.079,body],
    [.244,.011,.02,.023,tail]],12,[ink,mid,"#1b2840","#222f4b","#1b2431"]);
  loft([[-.307,.105,.016,.015,neck],[-.289,.114,.078,.063,neck],[-.243,.127,.09,.089,neck],
    [-.19,.119,.094,.085,neck],[-.106,.066,.052,.053,neck,body,.41]],12,[ink,mid,"#1b293e"]);
  loft([[-.438,.068,.004,.008,neck],[-.409,.092,.018,.022,neck],[-.345,.112,.038,.029,neck],
    [-.269,.106,.062,.046,neck]],8,["#1c1e26","#334357","#343545"],.081);
  for(const s of [-1,1]) {
    for(const [x,y,z,r,col] of [[.086,.136,-.256,.017,"#efb24e"],[.094,.136,-.26,.012,ink],
      [.101,.141,-.264,.005,"#fff5d8"]]) {
      loft([[-1,.28],[0,1],[1,.21]].map(([v,f])=>[z+v*r,y,r*f,r*f,neck,neck,0,x*s]),7,[col],0);
    }
    for(let i=0;i<6;i++) {
      const x=s*(.057+i*.009),y=.159-i*.013,z=-.181+i*.008;
      face([x,y,z,neck],[x+s*.012,y-.032,z,neck],[x+.027*s,y-.052,z+.122,body,neck,.4],
        i%2?mid:ash,.76);
    }
    // Narrow hammered brass identification ring and the two folded feet.
    const leg=joint("Ankle",s*.052,-.061,.041,body);
    loft([[.044,-.064,.021,.032,leg],[.102,-.123,.015,.013,leg],[.121,-.119,.016,.016,leg],
      [.161,-.131,.011,.009,leg]].map(row=>[...row,leg,0,.054*s]),5,[s<0?"#ad7133":"#3c3941","#47434a"],.12);
    for(let k=-1;k<=1;k++) face([s*.061,-.123,.162,leg],[s*.047,-.139,.161,leg],
      [s*.049+k*.037,-.137,.206-Math.abs(k)*.016,leg],"#322c29",.92,.11);
    const shoulder=joint("Humerus",s*.093,.055,-.073,body);
    const wrist=joint("Wrist",s*.409,.079,-.131,shoulder);
    pair.push({shoulder,wrist,leg,s});
    const mark=(x,y,z)=>{
      const part=x<.11?body:x<.38?shoulder:wrist;
      const frac=x<.11?.43:x<.38?Math.max(0,(x-.27)*4.12):Math.min(.51,Math.max(0,(.502-x)*4.11));
      return [s*x,y,z,part,part===shoulder?wrist:shoulder,frac];
    };
    const ribs=[[.068,.043,-.135,.104],[.178,.1,-.144,.163],[.295,.085,-.129,.148],
      [.416,.062,-.189,.06],[.564,.066,-.168,-.028],[.699,.051,-.075,-.034]];
    for(let i=1;i<ribs.length;i++) {
      const rib=(j,t)=>{const [x,y,a,c]=ribs[j];return mark(x,y+.035*Math.sin(Math.PI*t),a+t*(c-a));};
      for(let k=0;k<3;k++) quad(rib(i-1,k/3),rib(i,k/3),rib(i,(k+1)/3),rib(i-1,(k+1)/3),k===1?ash:mid);
      quad(rib(i-1,0),rib(i,0),rib(i,1),rib(i-1,1),ink);
    }
    // Split each vane at its raised shaft. Outer primaries spread into fingers.
    function vane(x,y,z,d,e,w,k,tone) {
      const u=d-x,v=e-z,r=1/Math.hypot(u,v);
      const q=(t,side,high=0)=>mark(x+t*u+w*side*v*r,y+high-.076*t*t,z+t*v-w*side*u*r);
      const base=q(0,0),a=q(.34,-.91),c=q(.34,.83),ridge=q(.47,0,.016);
      const end=q(1,0),l=q(.845,-.9),h=q(.853,.57);
      face(base,ridge,a,tone,1.11);
      face(base,c,ridge,k,.85);
      face(a,ridge,l,tone);face(l,ridge,end,tone,.93);
      face(ridge,c,h,k);face(ridge,h,end,k,.81);
    }
    for(let i=0;i<9;i++) {
      vane(.412+i*.023,.079+i*.0006,-.077-i*.009,.525+.337*Math.sin(i*.206),
        .334-.051*i,.045+i*.0014,i%2?ink:mid,i%2?mid:"#344459");
    }
    for(let i=0;i<9;i++) vane(.123+i*.036,.109,.029-i*.009,.178+i*.046,
      .285+.053*Math.sin(i*.296),.044,ink,i%3?"#2a4161":"#375c71");
    for(let i=0;i<12;i++) vane(.093+i*.037,.132,-.076-.009*i,.15+i*.044,.16-.016*i,.038,mid,i%2?"#35566e":"#354d74");
    for(let i=0;i<8;i++) {
      const a=.116+i*.041;
      quad(mark(a,.117,-.093),mark(a+.036,.119,-.12),mark(a+.091,.115,-.006),mark(a+.057,.11,.032),
        i%3?mid:"#3c5c75");
    }
  }
  for(let i=-5;i<=5;i++) {
    const x=i*.029,z=.517-.018*Math.abs(i);
    const a=[x*.25,.033,.17,tail,body,.35],end=[x,-.081,z,tail];
    face(a,[x-.031,-.058,z-.027,tail],end,ink);
    face(a,end,[x+.03,-.065,z-.025,tail],i%2?mid:ash);
    face([x*.24-.022,.026,.166,tail],[x*.24+.015,.026,.166,tail],end,mid);
  }
  const geom=new api.Geometry();
  for(const [name,data,count] of [["position",b.ps,3],["color",b.cs,3],["hair",texture,3],
    ["skinWeight",weights,4]]) geom.setAttribute(name,new api.Attribute(data,count));
  geom.setAttribute("skinIndex",new api.Joints(ids,4));
  geom.computeVertexNormals();
  const skin=new api.Skin(geom,coatMaterial(api.wildKit,true));
  skin.name="Raven · iridescent flight feathers";
  skin.frustumCulled=false;skin.castShadow=skin.receiveShadow=false;
  skin.add(bones[body]);skin.updateMatrixWorld(true);
  skin.bind(new api.Skeleton(bones));
  const root=new api.Group();
  root.add(skin);
  root.name="wilds · companion";
  function flap(time,spread,fold,bank=0) {
    const wave=Math.sin(time),swing=spread*wave;
    bones[neck].rotation.set(-.11*spread*wave,.27*bank,.14*wave*spread-bank*.71);
    bones[tail].rotation.set(.06+.18*swing,.29*bank,.11*bank);
    for(const joint of pair) {
      const {s,shoulder,wrist,leg}=joint;
      bones[shoulder].rotation.set(.12*swing,-s*(.026+fold*1.42),s*(.096+.72*swing-.31*fold),"YXZ");
      bones[wrist].rotation.set(-.24*swing,-s*(.03+fold*.86),s*(.42*Math.sin(time-.86)*spread-.162-.41*fold));
      bones[leg].rotation.x=fold*1.21;
    }
  }
  let landing=0;
  function follow(run,dt,point) {
    const rest=run.a.atHide && !run.def.patrol && !run.def.search;
    landing=run.calm?Number(rest):Math.min(1,Math.max(0,landing+dt*(rest?1.31:-2.18)));
    const land=landing*landing*(3-2*landing),to=point||run.hero;
    const hover=run.calm?0:Math.sin(run.elapsed*2.7)*.14;
    const stopX=run.hero.x>0?-.79:.144;
    const stopY=.671-.084*stopX/2.45+(run.def.biome===3?.059:0);
    const x=to.x+(point?0:(to.x>0?-1:1)*(1.12+hover*2));
    const z=to.z+(point?0:-.89);
    const blend=run.calm?1:1-Math.exp(-dt*5)*(1-land);
    root.position.x+=(x+(stopX-x)*land-root.position.x)*blend;
    root.position.z+=(z+(-1.77+.05*stopX-z)*land-root.position.z)*blend;
    root.position.y=stopY*land+((point?1.13:1.91)+hover+.35*land)*(1-land);
    root.rotation.set(.32*land,(.33+(point?1.48:hover))*(1-land)+Math.sign(stopX)*1.03*land,0,"YXZ");
    root.scale.setScalar(.78);
    const fold=Math.max(0,(landing-.54)/.46);
    flap(run.elapsed*9.5,run.calm?0:1-fold,fold);
  }
  return {root,follow,start(r) {
    landing=r.a.atHide?1:0;
    root.position.set(r.hero.x+1,1.5,r.hero.z-.6);
    follow(r,1);
  },fly(r) {
    const p=r.bird;
    const still=r.calm;
    const soaring=r.phase==="soar",v=p.speed;
    const drift=still?0:soaring&&!p.goal?1-v:0;
    const time=r.elapsed*1.28;
    const bank=still?0:p.bank-.25*drift*Math.sin(time);
    const flutter=still?0:Math.sin(p.cycle-.36);
    const y=p.y+(still?0:.11*flutter+.174*drift*Math.sin(time*.72));
    root.position.set(p.x+.58*drift*Math.sin(time),y,p.z+.31*drift*Math.sin(time*2));
    root.rotation.set(still?0:p.pitch+.043*flutter,p.rot-.43*drift*Math.cos(time),bank,"YXZ");
    root.scale.setScalar(1.29);
    const stretch=still?0:soaring?(.83-.57*v):.67;
    flap(p.cycle,stretch,0,bank);
  }};
}
