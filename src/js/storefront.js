// The loading face runs along Z. The opening and all the furniture stay
// inside the existing obstacle. Only the door moves, on the exterior rail.
export const doorTravel=1.22;

export function loadingBay(batch, mark, front=1.628, loft=false) {
  const ink="#263d39", spruce="#375d4c", cream="#d7b880", oak="#8b552e", tar="#4a3425";
  const brass="#c7984e", bark="#66422b", iron="#414744", pitch="#2b231c";
  const use=(kind,axis,x,y,z,w,h,d,c)=>{
    mark(kind,axis,axis===1 && d<.31 ? z : undefined);
    batch.box(x,y,z,w,h,d,c);
  };
  const timber=(axis,...args)=>use(0,axis,...args);
  const hardware=(...args)=>use(3,0,...args);
  const post=(x,y,z,w,h,d,c)=>timber(1,x,y,z,w,h,d,c);
  const lintel=(x,y,z,w,h,d,c)=>timber(2,x,y,z,w,h,d,c);
  const sloped=(x,y,z,toY,toZ,depth,thickness,c)=>{
    const len=Math.hypot(toZ-z,toY-y);
    const dy=(z-toZ)*thickness/len*.5, dz=(toY-y)*thickness/len*.5;
    const quad=X=>[[X,y+dy,z+dz],[X,toY+dy,toZ+dz],[X,toY-dy,toZ-dz],[X,y-dy,z-dz]];
    const a=quad(x-depth*.5),b=quad(x+depth*.5);
    batch.quad(a[3],a[2],a[1],a[0],c,.82);
    batch.quad(...b,c);
    for(let i=0;i<4;i++) {
      const j=(i+1)%4;
      batch.quad(a[i],a[j],b[j],b[i],c,i===2?1.09:.81);
    }
  };

  // Milled vertical siding with recessed backing, staggered natural colour
  // and a continuous header under the gable. The back and sides are closed.
  const hues=["#a57146","#97633b","#a97448","#b8804b","#a36d3e","#b17b4a","#996039"];
  const panelX=1.46, panelZ=1.914;
  const lift=loft ? .945 : 0, ridge=loft ? 1.092 : 0;
  const slope=(2.606+ridge-1.745-lift)/2.1;
  for(const s of [-1,1]) {
    timber(0,0,.92+lift/2,s*panelZ,3.08,1.59+lift,.076,tar);
    for(let i=0;i<15;i++) {
      const x=(i-7)*.203;
      const z=s*(panelZ+.081), bottom=.173, top=1.707+lift, c=hues[(i*5+2+s)%7];
      mark(0,1);
      const board=(u,v,y)=>[x+u,y,z-s*v];
      batch.quad(board(-.099,0,bottom),board(.099,0,bottom),board(.099,0,top),board(-.099,0,top),c);
      batch.quad(board(-.104,.052,bottom),board(-.099,0,bottom),board(-.099,0,top),board(-.104,.052,top),c,.63);
    }
    for(const y of (loft ? [.234,1.66,1.66+lift] : [.234,1.66]))
      timber(0,0,y,s*(panelZ+.084),3.12,.138,.1,y>1?bark:tar);
    for(let i=0;i<2;i++) {
      const x=panelX*(i?1:-1);
      post(x,.945+lift/2,s*1.91,.189,1.62+lift,.19,tar);
    }
  }
  const tones=["#ae7644","#996239","#b27e52","#ae7545","#956036","#b57948"];
  for(const side of [-1,1]) {
    const X=panelX*side;
    const window=side===1;
    if(window) {
      for(const s of [-1,1])
        lintel(X-.084,.928,1.232*s,.107,1.61,1.342,pitch);
      lintel(X-.085,1.614+lift/2,0,.102,.288+lift,loft ? 3.82 : 1.22,bark);
    } else lintel(X+.09,.94+lift/2,0,.115,1.652+lift,3.91,tar);
    for(let j=0;j<20;j++) {
      const z=(j-9.5)*.195;
      const top=2.606+ridge-Math.abs(z)*slope;
      const y=window && j>=7 && j<13 ? 1.476:.17;
      const colour=tones[(j*5+2+side)%6];
      // A slightly tapered edge reads as a bevel under a grazing sun.
      mark(0,1,z);
      const x=X+side*(.009+.005*Math.sin(j*13.16));
      const left=z-.095, right=z+.095;
      const yL=top+Math.sign(z)*.095*slope, yR=top-Math.sign(z)*.095*slope;
      const a=[x,y,left], b=[x,y,right], c=[x,yR,right], d=[x,yL,left];
      batch.quad(a,d,c,b,colour);
      const q=[x-side*.031,y,left-.006], r=[x-side*.031,yL,left-.006];
      batch.quad(q,r,d,a,colour,.68);
      if(window && (j<7 || j>=13)) {
        const n=Math.sin(j*20.3);
        mark(3,2);
        const px=x+.002, height=1.39+.022*n;
        batch.quad([px,height-.009,z-.013],[px,height+.009,z-.013],
          [px,height+.009,z+.013],[px,height-.009,z+.013],tar);
      }
    }
    // Infill over the door prevents thin slivers of daylight at the ridge.
    mark(2,1);
    batch.face([X-side*.039,2.608+ridge,0],[X-side*.039,1.68+lift,-2.02],[X-side*.039,1.68+lift,2.02],bark);
    const x=side*(panelX+.063);
    lintel(x,1.729,0,.114,.138,4.06,tar);
    if(loft) lintel(x,1.729+lift,0,.114,.138,4.06,tar);
    lintel(x+side*.03,1.805+lift,0,.119,.031,3.89,cream);
    for(const s of [-1,1]) {
      mark(0,2);
      sloped(x,2.576+ridge,0,1.724+lift,2.119*s,.098,.118,bark);
      if(window) {
        lintel(x,.226,s*1.265,.105,.138,1.343,tar);
        post(x,1.012+lift/2,s*1.865,.089,1.314+lift,.106,bark);
      }
    }
  }
  // Boxed-in timber along the ground looks dark even on the shadowless
  // phone setting. The gap in front is deliberately wider than the leaf.
  for(const s of [-1,1]){
    lintel(1.354,.147,1.26*s,.26,.186,1.37,bark);
    timber(0,.04,.13,1.87*s,2.98,.124,.25,bark);
  }
  lintel(-panelX,.165,0,.18,.19,3.91,bark);

  // Recessed store, with a hanging lantern, stock bins and two short stacks
  // of split kindling. They sit behind the pad reserved for the player's logs.
  lintel(.815,.902,0,.095,1.59,1.37,"#261f1a");
  timber(0,1.18,.174,0,.81,.072,1.31,"#4f3323");
  for(const s of [-1,1]) post(1.15,.938,s*.615,.846,1.464,.103,"#54301c");
  for(let j=0;j<6;j++) post(.872,.93,(j-2.5)*.192,.029,1.36,.181,j%2?"#5b361e":"#4e301e");
  for(const y of [.306,.754,1.093]) lintel(1.057,y,0,.35,.055,1.07,"#a36932");
  for(const z of [-.381,-.047,.314]) {
    lintel(1.075,.486,z,.251,.285,.303,oak);
    for(const y of [.382,.588]) lintel(1.206,y,z,.027,.037,.306,cream);
    post(1.22,.516,z,.01,.066,.119,"#e5bf6f");
  }
  for(let row=0;row<2;row++) for(let col=0;col<7-row;col++) {
    const z=(col-3+row*.5)*.133, y=.854+row*.106, x=1.21+.03*Math.sin(col*6.9+row);
    const end=(i,r)=>[x,y+Math.cos(i*Math.PI*.333333)*r,z+Math.sin(i*Math.PI*.333333)*r];
    mark(0,0);
    for(let i=0;i<6;i++){
      const a=end(i,.061), b=end(i+1,.061);
      batch.quad(a,b,[.94,b[1],b[2]],[.94,a[1],a[2]],bark);
      batch.face(a,b,[x+.002,y,z],i%2?"#d39850":"#dfa452");
    }
  }
  for(let j=0;j<3;j++){
    const z=-.326+j*.233;
    post(1.01,1.214,z,.143,.187,.157,j===0?ink:oak);
    hardware(1.01,1.321,z,.151,.031,.168,cream);
    hardware(1.085,1.234,z,.016,.047,.115,"#e3c783");
  }
  hardware(1.255,1.488,.357,.023,.261,.023,iron);
  use(4,1,1.255,1.316,.357,.109,.151,.112,"#ffcc67");
  for(const y of [1.219,1.414]) hardware(1.255,y,.357,.169,.042,.169,tar);

  // Braced rails and high vent, all inset under the cap.
  for(const s of [-1,1]) {
    post(front-.047,.886,-.041+s*.607,.176,1.374,.107,oak);
    post(front+.048,.854,-.041+s*.593,.03,1.31,.024,tar);
    mark(0,2);sloped(1.55,1.712+lift,s*.841,2.123+lift,s*.42,.066,.066,"#704123");
  }
  lintel(front,1.483,-.04,.149,.174,1.36,"#754125");
  lintel(front+.085,1.56,-.605,.069,.051,2.681,iron);
  lintel(front+.092,1.599,-.605,.098,.035,2.73,"#a18154");
  for(const z of [-1.875,-1.26,-.53,.531,.691]) hardware(front+.115,1.563,z,.073,.082,.049,tar);
  post(1.526,2.096+lift,0,.118,.45,.412,pitch);
  for(const z of [-.24,.24]) post(1.573,2.095+lift,z,.089,.515,.06,spruce);
  for(let i=0;i<5;i++) lintel(1.606,1.925+lift+i*.081,0,.067,.046,.415,spruce);
  for(const y of [1.845,2.346]) lintel(1.57,y+lift,0,.143,.046,.527,cream);

  if(loft) {
    // Daylight above the heavy ground-floor timbers. A wood truss carries
    // the projecting beam. Both pulley cheeks and the sheave share the batch.
    const blue="#557b78", glint="#92afa1", red="#994a30";
    for(const s of [-1,1]) {
      const z=1.114*s;
      post(1.51,2.208,z,.074,.644,.772,ink);
      use(4,1,1.554,2.208,z,.034,.542,.659,blue);
      for(const u of [-1,1]) {
        post(1.563,2.2,z+u*.36,.104,.667,.065,spruce);
        lintel(1.569,2.2+u*.31,z,.128,.066,.872,cream);
        post(1.539,2.198,z+u*.445,.113,.616,.116,bark);
        mark(6,1);
        batch.quad([1.572,2.25,z+u*.159-.11],[1.572,2.46,z+u*.159+.013],
          [1.572,2.46,z+u*.159+.085],[1.572,2.25,z+u*.159-.038],glint);
      }
      post(1.581,2.202,z,.038,.561,.043,cream);
      lintel(1.581,2.206,z,.04,.046,.678,cream);
      post(1.556,2.208,s*.438,.132,.861,.084,tar);
      mark(0,2);
      sloped(1.555,2.56,s*.482,1.843,s*.063,.108,.082,oak);
      post(1.544,2.203,s*1.767,.095,.794,.094,bark);
      // Matching green shutters on the returns, facing the tracks.
      timber(0,0,2.183,2.003*s,.986,.698,.07,ink);
      for(let j=0;j<6;j++) post((j-2.5)*.15,2.183,2.052*s,.143,.567,.042,j%2?spruce:"#497259");
      for(const y of [1.873,2.491]) timber(0,0,y,s*2.075,1.034,.07,.071,cream);
      for(const y of [1.971,2.393]) timber(0,0,y,s*2.099,.94,.048,.036,ink);
    }
    timber(0,1.754,2.858,0,.611,.124,.097,tar);
    hardware(2.02,2.858,0,.085,.134,.114,iron);
    hardware(1.766,2.858,0,.057,.136,.114,brass);
    const disc=(x,y,z,r,depth,c)=>{
      const at=(j,X)=>[X,y+r*Math.sin(Math.PI*j/6),z+r*Math.cos(Math.PI*j/6)];
      const X=x+depth/2;
      mark(3,2);
      for(let i=0;i<12;i++){
        const a=at(i,X), d=at(i+1,X);
        batch.quad(a,d,at(i+1,x-depth/2),at(i,x-depth/2),c,.87);
        batch.face(d,a,[X,y,z],c);
      }
    };
    disc(1.937,2.711,0,.135,.065,iron);
    disc(1.987,2.711,0,.099,.042,red);
    disc(2.016,2.711,0,.046,.027,brass);
    for(const s of [-1,1]) {
      hardware(1.943,2.515,s*.119,.025,.398,.024,"#e0b771");
      mark(3,1);sloped(1.943,2.325,s*.119,2.245,s*.024,.025,.026,"#c9995c");
    }
    hardware(1.945,2.25,0,.067,.091,.089,brass);
    for(const [y,z,y2,z2] of [[2.21,0,2.155,.006],[2.155,.006,2.128,.061],[2.128,.061,2.086,.052],[2.086,.052,2.067,.003],[2.067,.003,2.084,-.057],[2.084,-.057,2.132,-.069]]) {
      mark(3,1);sloped(1.945,y,z,y2,z2,.043,.034,"#393931");
    }
  }

  // Sliding leaf, centre strap, forged hangers and a picked-out brass pull.
  // Tag 8 is added to the moving faces and stripped by the vertex shader.
  const leaf=(axis,x,y,z,w,h,d,c)=>use(8,axis,x,y,z,w,h,d,c);
  const ironwork=(...a)=>use(11,1,...a);
  const centre=-.041;
  leaf(1,1.733,.851,centre,.072,1.21,1.218,ink);
  for(let i=0;i<7;i++) {
    leaf(1,1.77,.846,centre+(i-3)*.173,.045,1.202,.166,
      ["#457053","#3e664d","#4f7758","#39604c","#477955","#427152","#396746"][i]);
  }
  for(const y of [.329,1.36]) {
    leaf(2,1.806,y,centre,.057,.093,1.215,ink);
    for(const z of [-.524,-.32,.33,.52]) ironwork(1.841,y,z+centre,.015,.027,.027,brass);
  }
  mark(8,2);sloped(1.814,.38,centre-.51,1.318,centre+.51,.042,.075,"#34533d");
  for(const z of [-.477,.408]) {
    ironwork(1.81,1.44,z,.057,.213,.069,iron);
    ironwork(1.768,1.54,z,.097,.151,.074,iron);
    ironwork(1.844,1.447,z,.025,.039,.036,brass);
  }
  for(const y of [.733,.907]) ironwork(1.838,y,.408,.093,.047,.062,iron);
  ironwork(1.894,.818,.408,.036,.228,.044,brass);
  if(loft) return ()=>{
    // The third tier adds two oak freight racks and strapped bundles.
    for(const s of [-1,1]){
      const z=1.156*s;
      lintel(1.768,1.829,z,.501,.096,1.254,bark);
      for(const side of [-1,1]){
        const u=z+side*.456;
        post(1.99,2.025,u,.074,.4,.078,tar);
        hardware(1.99,2.213,u,.085,.04,.093,brass);
      }
      for(let i=0;i<4;i++){
        const y=1.91+i*.074;
        lintel(1.757,y,z,.375,.067,1.157-.039*(i%3),i%2 ? "#c18b4c" : "#bb804f");
      }
      for(const u of [-.313,.313]){
        hardware(1.757,2.175,z+u,.39,.019,.047,iron);
        hardware(1.951,2.028,z+u,.018,.3,.047,iron);
        hardware(1.966,2.013,z+u,.024,.079,.069,brass);
      }
      lintel(1.995,1.89,z,.085,.06,1.142,ink);
    }
  };
}

export function doorState() {
  return {open:0, fraction:0, latch:0, travel:{value:0}};
}

export function updateDoor(door,dt,near,still) {
  const time=Math.max(0,Math.min(dt,.25));
  door.latch=near ? .58 : Math.max(0,door.latch-time);
  const direction=door.latch>0;
  const f=still?Number(direction):Math.max(0,Math.min(1,door.fraction+(direction?1:-1)*time*1.42));
  door.fraction=f;
  door.open=f*f*(3-2*f);
  door.travel.value=doorTravel*door.open;
}

export function atDoor(p,deck) {
  const dx=p.x-deck.x,dz=p.z-deck.z;
  return dx> -1.7 && dx<1.53 && dx*dx+dz*dz < 2.46;
}

export function approach(game,pad) {
  if (atDoor(game.world.hero,pad)) return true;
  for(const c of game.customers) if(atDoor(c,pad)) return true;
  for(const w of game.workers.list) if(atDoor(w,pad)) return true;
  return false;
}

// The surface and its shadow use the same tagged vertices and progress.
// No per-frame geometry, extra render target, or separate moving object.
export function slideDepth(material,travel) {
  material.customProgramCacheKey=()=>"store-depth-1";
  material.onBeforeCompile=s=>{
    s.uniforms.leafTravel=travel;
    s.vertexShader=`attribute vec4 depotFinish223;
      uniform float leafTravel;
      `+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      transformed.z-=step(7.5,depotFinish223.x)*leafTravel;`);
  };
  return material;
}

// The early camp shares one colour pass and one board image between three
// fixtures. The tint, iron and warm light stay usable with no downloaded tile.
// Type 0 is wood. Types 1, 3 and 4 denote stone, iron and glowing glass.
export function seasonedBoards(mesh,grain,clock,travel) {
  const mat=mesh.material;
  mat.customProgramCacheKey=()=>"camp-planed-timber-v1";
  mat.onBeforeCompile=shader=>{
    shader.uniforms.leafTravel=travel;
    shader.uniforms.plankTile=grain.tile;
    shader.uniforms.plankReady=grain.ready;
    shader.uniforms.dusk=clock;
    shader.vertexShader=`attribute vec4 depotFinish223;
      attribute float lampLevel;
      uniform float leafTravel;
      varying vec4 vPlank;
      varying vec2 vFinish;
    `+shader.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float leaf=step(7.5,depotFinish223.x);
      transformed.z-=leaf*leafTravel;
      vec4 data=depotFinish223;
      data.x-=leaf*8.;
      vec3 cell=data.y<.5?position.xyz:data.y<1.5?position.yxz:position.zxy;
      vec3 face=data.y<.5?abs(normal.xyz):data.y<1.5?abs(normal.yxz):abs(normal.zxy);
      float across=face.y<face.z?cell.y:cell.z;
      // The shared photo has thirteen sawn boards. Centre the broad
      // decking and front faces on a whole plank, away from its seams.
      vec2 uv=vec2(cell.x*.396+data.z,across*.2+data.w);
      vPlank=vec4(uv,data.x,position.y);
      vFinish=vec2(lampLevel*1.275, .965+.069*fract(data.z*11.));
    `);
    shader.fragmentShader=`uniform sampler2D plankTile;
      uniform float plankReady;
      uniform vec4 dusk;
      varying vec4 vPlank;
      varying vec2 vFinish;
    `+shader.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 planeSample=texture2D(plankTile,vPlank.xy).rgb;
      float lightness=dot(planeSample,vec3(.299,.587,.114));
      float print=clamp((lightness-.515)*1.68+(planeSample.b-lightness)*.36,-.588,.48);
      float printWidth=fwidth(vPlank.y);
      float fine=1.-smoothstep(.008,.069,printWidth);
      float wood=1.-step(.5,vPlank.z);
      float stone=step(.5,vPlank.z)*(1.-step(1.5,vPlank.z));
      float etch=sin(vPlank.y*286.+sin(vPlank.x*15.)*.66)*.074;
      float grain=mix(etch*fine,print*(.46+.54*fine),plankReady);
      float wet=1.-smoothstep(.095,.425,vPlank.w);
      float breakUp=sin(32.*vPlank.x+vPlank.y*59.)*sin(52.*vPlank.y);
      float tint=mix(1.,vFinish.y,wood)+grain*wood+.133*stone*breakUp*fine;
      diffuseColor.rgb*=tint*(1.-wet*(wood*.15+stone*.22));
    `).replace('#include <opaque_fragment>',`
      float lamp=smoothstep(.04,.86,dusk.z);
      float glow=vFinish.x;
      // Near the camera, rough glass and brass catch a broad sky reflection
      // that follows the actual view direction. Mute it at dusk.
      float metal=step(2.51,vPlank.z)*(1.-step(4.51,vPlank.z));
      float up=dot(normal,viewMatrix[1].xyz);
      float facing=max(0.,dot(normal,normalize(vViewPosition)));
      float fresnel=1.-min(1.,facing);
      float spec=(.5+.5*up)*(.5+.5*up);
      outgoingLight+=mix(vec3(.05,.077,.092),vec3(.16,.127,.078),spec)
        *(.23+.67*fresnel*fresnel)*(.32+.68*spec)*metal*(1.-lamp);
      // Work lights multiply the object's albedo so the contents are
      // still recognisable. Only the panes and lanterns are self-lit.
      float litPane=step(3.5,vPlank.z)*(1.-step(4.5,vPlank.z));
      float inside=step(.8,glow);
      outgoingLight+=lamp*(diffuseColor.rgb*vec3(1.44,.816,.365)*glow
        +vec3(1.8,.786,.155)*inside*(glow-.49)
        +vec3(.26,.16,.048)*step(5.5,vPlank.z));
      outgoingLight+=litPane*(1.-lamp)*vec3(.11,.154,.165)*(.4+.6*fresnel);
      #include <opaque_fragment>`);
  };
  return mesh;
}

// Ivory windows in reading order as seen from the clerk's side (negative Z).
// The price lives on the receipt. Never keep a separate balance or truncate
// a total that overflows the four wheels of the model.
const segments=[0x3f,0x06,0x5b,0x4f,0x66,0x6d,0x7d,0x07,0x7f,0x6f];

export function ivoryDials(batch,x,y,z) {
  const spacing=.078;
  const wheel=i=>x+(1.5-i)*spacing;
  batch.box(x,y,z+.046,.346,.117,.059,"#183434");
  for(let i=0;i<4;i++) batch.box(wheel(i),y,z+.018,.069,.088,.025,"#f5dfa8");
  const offset=batch.cs.length;
  for(let i=0;i<4;i++) {
    const line=(u,v,w,h)=>{
      const at=(dx,dy)=>[wheel(i)+u+dx,y+v+dy,z];
      batch.quad(at(-w,-h),at(-w,h),at(w,h),at(w,-h),"#413129");
    };
    line(0,.031,.018,.005);
    line(-.018,.016,.005,.014);
    line(-.018,-.016,.005,.014);
    line(0,-.031,.018,.005);
    line(.018,-.016,.005,.014);
    line(.018,.016,.005,.014);
    line(0,0,.018,.005);
  }
  return offset;
}

export function setDials(till,paid) {
  const amount=Number.isSafeInteger(paid) && paid>0 ? paid : 0;
  if(till.amount===amount) return;
  const {colors,offset}=till;
  till.amount=amount;
  let k=offset;
  for (let i=0;i<4;i++) {
    const mask=amount>9999 ? 0x40 : segments[Math.floor(amount/10**(3-i))%10];
    for(let j=0;j<7;j++) {
      const dark=mask & (1<<j);
      for(let n=0;n<6;n++){
        colors.array[k++]=dark ? .024 : .883;
        colors.array[k++]=dark ? .017 : .702;
        colors.array[k++]=dark ? .011 : .372;
      }
    }
  }
  colors.clearUpdateRanges();
  colors.addUpdateRange(offset,k-offset);
  colors.needsUpdate=true;
}
