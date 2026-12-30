import {coatMaterial} from "../fauna.js";

// Iskra, a small spitz-type tracking dog. Bind once, then let the GPU
// articulate the whole coat (including paws, ears and tail) in one draw.
// Local coordinates point forwards along +Z. All dimensions are in metres.
const tau=2*Math.PI;
const cream="#f7edcf",bib="#fff4db",foam="#e5d4b3",tan="#d99754",
  rusty="#a5683d",brow="#f2bf70",sable="#484447",charcoal="#39383c",
  smoke="#635652",seal="#2b292b",nose="#231f22",ink="#211d21",flax="#c48b50",
  band="#cf4731",edge="#853a28",gold="#f2b53b",brass="#bb7e26";
const smooth=new Set([band,edge,gold,brass,nose,ink,"#fff9e1","#494342","#905425","#856047"]);
const cap=v=>Math.min(1,Math.max(0,v));
const mix=(a,b,v)=>a+(b-a)*v;
const sides=[-1,1];

export function makeLaika(api) {
  const root=new api.Group();
  root.name="Iskra";
  const bones=[],bind=[],ids=[],weights=[],trim=[],hair=[],b=new api.Batch();
  function joint(name,x,y,z,parent) {
    const bone=new api.Bone();
    const pivot=bind[parent]||[0,0,0];
    bone.name=name;bone.position.set(x-pivot[0],y-pivot[1],z-pivot[2]);
    if(parent!==undefined) bones[parent].add(bone);
    bones.push(bone);bind.push([x,y,z]);
    return bones.length-1;
  }
  function tri(a,c,d,color,light=1) {
    b.face(a,c,d,color,light);
    const mask=smooth.has(color)?0:.93;
    for(const p of [a,c,d]) {
      if(color===band) trim.push([ids.length/4,light]);
      // Pigment belongs to the rest pose. Brushed patches sweep from
      // the cheek to the spine and stay attached as the collar rolls.
      const [x,y,z]=p;
      hair.push(x*1.37+y*.77+z*1.21,1.6*y-.42*z-.49*x,mask);
      ids.push(p[3],p[4]??0,0,0);
      weights.push(1-(p[5]||0),p[5]||0,0,0);
    }
  }
  function surface(rings,col,ends=true) {
    const n=rings[0].length;
    for(let i=1;i<rings.length;i++) {
      const a=rings[i-1],c=rings[i];
      for(let j=0;j<n;j++) {
        const k=(j+1)%n;
        const color=typeof col==="function"?col((j+.5)/n,i-1,j):col;
        const light=.991+.022*Math.sin(i*7.951+j*.764);
        tri(a[j],a[k],c[k],color,light);
        tri(a[j],c[k],c[j],color,light);
      }
    }
    if(!ends) return;
    for(const i of [0,rings.length-1]) {
      const a=rings[i];
      const color=typeof col==="function"?col(.25,i?i-1:0,0):col;
      for(let j=2;j<n;j++) i?tri(a[0],a[j-1],a[j],color):tri(a[0],a[j],a[j-1],color);
    }
  }
  // Cross-sections follow a smooth centreline with the first axis across
  // the shoulders. The same method works on the arched tail and tarsus.
  function loft(rows,n,col,axis=false) {
    const rings=rows.map((r,i)=>{
      const a=rows[Math.max(0,i-1)],c=rows[Math.min(rows.length-1,i+1)];
      const angle=axis?0:Math.atan2(c[1]-a[1],c[2]-a[2]),cs=Math.cos(angle),sn=Math.sin(angle);
      return Array.from({length:n},(_,k)=>{
        const t=tau*k/n,u=Math.cos(t)*r[3],v=Math.sin(t)*r[4];
        return [r[0]+u,r[1]+v*cs,r[2]-v*sn,r[5],r[6],r[7]];
      });
    });
    surface(rings,col);
  }
  function nut(id,x,y,z,w,h,d,c,n=6) {
    loft([[x,y,z-d,w*.25,h*.19,id],[x,y,z-d*.42,w*.92,h*.88,id],
      [x,y,z+d*.43,w,h,id],[x,y,z+d,w*.21,h*.19,id]],n,c,true);
  }
  const body=joint("Back",0,.482,-.04);
  const neck=joint("Ruff",0,.535,.204,body);
  const skull=joint("Head",0,.68,.374,neck);
  const tail=joint("Tail",0,.548,-.32,body);
  const plume=joint("Tail tip",.018,.773,-.444,tail);
  const ears=[],feet=[];
  loft([
    [0,.48,-.388,.056,.073,body],[0,.476,-.318,.125,.139,body],
    [0,.489,-.225,.133,.152,body],[0,.494,-.104,.112,.131,body],
    [0,.474,.048,.137,.17,body],[0,.482,.171,.162,.194,body,neck,.11],
    [0,.501,.262,.137,.169,body,neck,.34],[0,.513,.333,.071,.097,body,neck,.47]
  ],12,(q,i,j)=>i>4 && j>6?bib:q<.5?(q>.12 && q<.38?charcoal:sable):
    q<.6 || q>.9?i===2 || i===3?smoke:rusty:q<.67||q>.83?tan:foam,true);
  // Cream breast and fuller grey winter ruff.
  loft([
    [0,.427,.246,.103,.092,body,neck,.22],[0,.507,.237,.158,.159,body,neck,.63],
    [0,.576,.261,.163,.174,neck],[0,.641,.309,.126,.12,neck,skull,.18],
    [0,.684,.358,.117,.096,skull,neck,.32]
  ],12,(q,i,j)=>j>=6?i===2?foam:bib:j===0 || j===5?rusty:i===1?smoke:sable);
  for(const side of sides) {
    const wedge=(x,y,z,weight=.68)=>[side*x,y,z,neck,body,1-weight];
    for(let j=0;j<3;j++) {
      const up=.031*j;
      tri(wedge(.142,.49+up,.26+up),wedge(.178,.494+up,.163),
        wedge(.148,.562+up,.251+up),j?tan:foam);
    }
  }
  // A red leather collar and brass locator. The tag sits on the front.
  loft([[0,.568,.27,.173,.173,neck],[0,.576,.278,.174,.173,neck],
    [0,.617,.305,.158,.154,neck],[0,.625,.31,.153,.149,neck]],14,
    (q,i)=>i===1?band:edge);
  nut(neck,.133,.609,.34,.028,.031,.043,gold);
  nut(neck,0,.487,.437,.032,.041,.011,brass,8);
  nut(neck,0,.487,.446,.023,.027,.011,gold);
  // Forehead mask with a bright central blaze. Round muzzle narrows to a
  // short black nose, pale lips and a dark line along the lower jaw.
  loft([
    [0,.708,.264,.081,.097,skull],[0,.715,.341,.137,.134,skull],
    [0,.708,.409,.139,.136,skull],[0,.71,.477,.11,.103,skull],
    [0,.685,.526,.061,.054,skull]
  ],16,(q,i,j)=>j>=8?j===8||j===15?foam:bib:
    i>=2 && (j===3 || j===4)?cream:j===0||j===7?rusty:i===3?tan:sable,true);
  loft([[0,.666,.452,.091,.068,skull],[0,.672,.528,.077,.059,skull],
    [0,.669,.594,.057,.044,skull],[0,.672,.628,.039,.03,skull]],10,
    (q,i,j)=>j===6||j===8?i===0?foam:nose:j===7?foam:q<.5 && i===0?cream:bib,true);
  nut(skull,0,.689,.622,.049,.034,.034,nose,9);
  nut(skull,0,.698,.648,.027,.013,.011,"#494342",5);
  for(const s of sides) {
    const ear=joint(s>0?"Ear L":"Ear R",s*.084,.791,.352,skull);
    ears.push(ear);
    // Tapered, independently rotating pricked ears. Separate inner faces.
    loft([[s*.078,.775,.341,.072,.055,ear,skull,.32],
      [s*.099,.832,.34,.058,.044,ear],[s*.123,.933,.331,.018,.015,ear],
      [s*.126,.956,.326,.004,.003,ear]],7,(q,i)=>i>1?charcoal:smoke);
    tri([s*.069,.814,.392,ear],[s*.139,.816,.378,ear],[s*.12,.924,.349,ear],"#b37563");
    tri([s*.082,.815,.393,ear],[s*.126,.837,.381,ear],[s*.12,.887,.363,ear],"#72473d");
    nut(skull,s*.078,.749,.478,.031,.018,.02,brow,7);
    nut(skull,s*.078,.711,.492,.024,.023,.021,ink,8);
    nut(skull,s*.079,.711,.504,.016,.016,.013,"#905425",7);
    nut(skull,s*.078,.713,.511,.011,.013,.008,nose,6);
    nut(skull,s*.073,.719,.518,.0047,.0051,.0038,"#fff9e1",5);
    tri([s*.033,.709,.525,skull],[s*.137,.693,.439,skull],[s*.095,.645,.489,skull],cream);
    tri([s*.101,.725,.475,skull],[s*.124,.749,.425,skull],[s*.148,.691,.371,skull],charcoal);
  }
  // Tail curls over the croup with a white brush.
  loft([[0,.499,-.305,.066,.072,body,tail,.61],[0,.553,-.38,.075,.067,tail],
    [.007,.609,-.47,.081,.078,tail],[.014,.701,-.485,.087,.082,tail],
    [.024,.783,-.443,.088,.091,tail,plume,.57],[.028,.827,-.356,.093,.098,plume],
    [.035,.824,-.253,.076,.083,plume],[.05,.753,-.172,.066,.058,plume],
    [.058,.712,-.167,.029,.027,plume]],9,(q,i)=>i>4?i===5?foam:cream:q>.5?tan:i<3?charcoal:smoke);

  // The foreleg bends back at the elbow. The rear stifle bends forwards
  // and the metatarsal angles back down to a separate paw joint.
  for(const front of [true,false]) for(const sign of sides) {
    const x=sign*(front?.093:.089);
    const z=front?.19:-.255;
    const prefix=(front?"Front ":"Hind ")+(sign>0?"L":"R");
    const a=joint(prefix,x,front?.503:.491,z,body);
    const b=joint(prefix+" bend",x,front?.293:.325,front?.132:-.139,a);
    const c=joint(prefix+" cuff",x,front?.077:.178,front?.223:-.318,b);
    const d=joint(prefix+" paw",x,.061,front?.224:-.288,c);
    const place=(bone,w,h,s=0,t=0,parent,k)=>[x,bind[bone][1]+s,bind[bone][2]+t,w,h,bone,parent,k];
    const thigh=front?
      [place(a,.063,.089,.051,-.009,body,.46),place(a,.07,.082,-.029,.012,body,.19),
        place(a,.059,.059,-.109,-.028,b,.27),place(b,.041,.042,.044,.019,a,.55),place(b,.033,.041,.004,.005)]:
      [place(a,.068,.108,.073,-.006,body,.32),place(a,.079,.134,-.035,.011,body,.11),
        place(a,.072,.112,-.096,.059,b,.23),place(b,.054,.088,.041,-.018,a,.43),place(b,.043,.062)];
    loft(thigh,8,(q,i,j)=>i<2?(front?foam:j<4?smoke:sable):front?cream:tan);
    const shank=[place(b,.034,.047,.013,front?-.009:.014,a,.14),
      place(b,.041,.051,-.051,front?.022:-.061),place(c,.028,.033,.037,front?-.013:.041,b,.76),
      place(c,.029,.034,.008),place(d,.026,.029,.01,-.002,c,.5)];
    if(!front) shank.splice(4,0,place(c,.023,.024,-.066,.015));
    loft(shank,7,(q,i)=>front?i===0?foam:bib:i<=1?flax:i===2?foam:cream);
    const end=bind[d][2];
    loft([[x,.041,end-.048,.028,.026,d],[x,.044,end-.002,.042,.04,d],
      [x,.037,end+.047,.047,.037,d],[x,.026,end+.085,.031,.022,d]],8,(q,i)=>q>.58 && q<.91?i===2?foam:"#aa7951":bib,true);
    for(let i=-1;i<=1;i++) {
      const u=x+i*.024;
      tri([u-.008,.018,end+.085,d],[u,.031,end+.085,d],[u+.007,.014,end+.092,d],"#856047");
    }
    const angle=(i,j)=>Math.atan2(bind[j][2]-bind[i][2],bind[i][1]-bind[j][1]);
    const len=(i,j)=>Math.hypot(bind[j][2]-bind[i][2],bind[i][1]-bind[j][1]);
    feet.push({a,b,c,d,front,sign,rest:angle(a,b),low:angle(b,c),met:angle(c,d),
      first:len(a,b),second:len(b,c),short:len(c,d),offset:front=== (sign>0)?0:.5});
  }
  const geometry=new api.Geometry();
  geometry.setAttribute("position",new api.Attribute(b.ps,3));
  geometry.setAttribute("color",new api.Attribute(b.cs,3));
  geometry.setAttribute("skinIndex",new api.Joints(ids,4));
  geometry.setAttribute("skinWeight",new api.Attribute(weights,4));
  geometry.computeVertexNormals();
  geometry.setAttribute("hair",new api.Attribute(hair,3));
  const material=coatMaterial(api.wildKit,true);
  const mesh=new api.Skin(geometry,material);
  mesh.name="Iskra · silver sable";
  mesh.frustumCulled=false;
  mesh.castShadow=mesh.receiveShadow=false;
  mesh.add(bones[body]);mesh.updateMatrixWorld(true);
  mesh.bind(new api.Skeleton(bones));
  root.add(mesh);
  const jaw=new api.Group();
  jaw.position.set(0,-.051,.226);
  bones[skull].add(jaw);

  // Two-link solver per leg. The planted paw travels backwards exactly as
  // fast as the animal travels forwards. Opposite diagonal pairs alternate.
  function plant(f,advance,lift,fall,fold) {
    const {a,b,c,d,first,second,short}=f;
    const meta=f.met-fold*(f.front?.17:.73);
    const down=bind[a][1]+fall-.061-lift-short*Math.cos(meta);
    const reach=bind[d][2]-bind[a][2]+advance-short*Math.sin(meta);
    const length=Math.min(first+second-.00001,Math.max(.095,Math.hypot(reach,down)));
    const base=Math.atan2(reach,down);
    const direction=f.front?-1:1;
    const upper=base+direction*Math.acos(2*cap(.5+(first*first+length*length-second*second)/(4*length*first))-1);
    const lower=base-direction*Math.acos(2*cap(.5+(second*second+length*length-first*first)/(4*length*second))-1);
    bones[a].rotation.x=f.rest-upper;
    bones[b].rotation.x=f.low-lower-bones[a].rotation.x;
    bones[c].rotation.x=f.met-meta-(f.low-lower);
    bones[d].rotation.x=-.31*fold-(f.met-meta);
  }
  let gait=0,travel=0,last=null,speed=0,sniff=0;
  const tint=geometry.attributes.color;
  const red=b.shades.get(band),other=new api.Color("#30978c").toArray();
  let lead=false;
  function update(p,t,dt,quiet=false,decorated=false){
    if(decorated!==lead) {
      lead=decorated;
      const [x,y,z]=lead?other:red;
      for(const [i,f] of trim) tint.setXYZ(i,x*f,y*f,z*f);
      tint.needsUpdate=true;
    }
    if(last!==p) {
      last=p;gait=0;travel=p.distance;speed=0;sniff=p.sniff;
    }
    const moved=Math.max(0,p.distance-travel);
    travel=p.distance;
    speed=mix(speed,cap(Math.max(p.speed,moved/Math.max(dt,.01))*.61),cap(dt*16));
    const stride=.74+.17*cap(p.speed*.35);
    gait=(gait+Math.min(.43,moved/stride))%1;
    const bounce=quiet?0:Math.cos(gait*tau*2)*speed;
    const breathe=quiet?0:Math.sin(t*4.2)*(1-speed);
    const fall=-.008-.026*bounce+.005*breathe-.014*speed-.009*sniff;
    bones[body].position.y=bind[body][1]+fall;
    for(const f of feet) {
      const phase=(gait+f.offset)%1;
      const k=cap((phase-.5)*2),u=k*k*(3-2*k);
      const advance=(phase<.5?.25-phase:(u-.5)*.5)*stride*speed;
      const high=Math.sin(k*Math.PI)*speed;
      plant(f,advance,high*(f.front?.117:.096),fall,high);
    }
    const time=quiet?0:t;
    sniff=mix(sniff,p.sniff,cap(dt*9));
    const nod=.021*breathe+.043*bounce+.033*sniff*Math.sin(time*22);
    // Reach beyond the front paws instead of folding the muzzle back
    // under the brisket. The ruff blends into the shoulders as it drops.
    bones[neck].position.y=bind[neck][1]-bind[body][1]-.096*sniff;
    bones[neck].position.z=bind[neck][2]-bind[body][2]+.077*sniff;
    bones[neck].rotation.x=1.13*sniff+nod;
    bones[skull].rotation.set(.293*sniff+.03*breathe-.045*p.ears,p.look||0,.047*(1-speed)*Math.sin(2.7*time));
    for(let i=0;i<2;i++) {
      const flick=quiet?0:Math.max(0,Math.cos(1.94*time+i*2.38))**13;
      bones[ears[i]].rotation.set(-.19*(1-p.ears)-.22*speed-.49*flick,0,sides[i]*(-.04+.18*flick));
    }
    const wag=Math.sin(time*10.53)*p.wag;
    bones[tail].rotation.set(.073*bounce+.13*speed,.59*wag,-.137-.36*wag);
    bones[plume].rotation.z=-.41*wag;
    root.position.set(p.x,.001,p.z);root.rotation.y=p.rot;
    root.visible=p.show;
  }
  // One envelope for the posed coat, independent of the culling of trees.
  return {root,mesh,jaw,bones,update};
}
