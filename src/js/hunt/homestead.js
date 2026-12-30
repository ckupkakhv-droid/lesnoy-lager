// Small working buildings on the far bank. Panels, beams, cables and
// ironwork are submitted with the same static tiles as the forest floor.
const wood="#7b4c32", dark="#503734",cap="#e6ab60",ochre="#af6533";
const aged="#906048",brass="#ffad3f",iron="#414648",roof="#365456";
const ice="#e9f4f4", plank="#bb8554";
function panel(b,x,y,z,w,h,color) {
  b.quad([x-w*.5,y-h*.5,z],[x+w*.5,y-h*.5,z],[x+w*.5,y+h*.5,z],[x-w*.5,y+h*.5,z],color);
}
function span(b,x,y,z,w,d,pitch,snow) {
  for(const s of [-1,1]) {
    const t=-s*pitch,r=w*.25*Math.cos(t);
    b.box(x+s*r,y,z,w*.54,.112,d,roof,t);
    if(snow) b.box(x+s*r,y+.075,z,w*.56,.078,d+.068,ice,t);
    b.box(x+s*r,y,z+d*.52,w*.56,.134,.069,wood,t);
  }
  b.box(x,y+w*.25*Math.sin(pitch)+.04,z,.13,.14,d+.08,snow?ice:"#5d695b");
}
function planks(b,n,x,z,snow) {
  for(let i=0;i<8;i++) {
    const t=i*.367;
    const y=.073+.06*Math.sin(i*.45);
    b.box(x,y,z+t,1.18,.138,.35,i%3===0?aged:plank);
    for(const s of [-1,1]) {
      if(n>1 || i%3===0) b.box(x+s*.47,y+.074,z+t,.04,.019,.04,iron);
      if(snow && i%4===0) b.box(x+s*.44,y+.091,z+t,.24,.046,.33,ice);
    }
  }
  for(const s of [-1,1]) {
    b.box(x+s*.43,.02,z+1.24,.148,.098,2.77,dark);
    if(n>=2) {
      for(let j=0;j<3;j++) b.box(x+s*.576,.43,z+1.34*j,.095,.85,.11,wood);
      b.box(x+s*.576,.85,z+1.34,.12,.11,2.89,aged);
      if(snow) b.box(x+s*.576,.921,z+1.34,.135,.04,2.88,ice);
    }
    if(n===3) {
      b.box(x+s*.576,.47,z+1.34,.085,.064,2.68,ochre);
      b.box(x+s*.576,.99,z+2.68,.17,.19,.187,brass);
      b.box(x+s*.576,1.12,z+2.68,.201,.081,.217,iron);
    }
  }
}
function tower(b,n,x,z,snow,api) {
  const h=1.42+.45*n;
  for(const s of [-1,1]) {
    for(const d of [-1,1]) {
      b.box(x+s*.54,h*.5,z+d*.39,.112,h,.117,wood,.063*s);
      b.box(x+s*.48,h+.55,z+d*.39,.098,1.09,.098,aged);
    }
    b.box(x,h*.5,z+s*.39,.095,Math.hypot(1,h),.082,dark,s*Math.atan(1/h));
  }
  b.box(x,h,z,1.38,.13,1.12,ochre);
  b.box(x,h+.36,z,1.08,.61,.8,wood);
  b.box(x,h+.4,z+.415,.91,.29,.035,n===3?brass:dark);
  b.box(x,h+.62,z+.45,1.11,.11,.14,plank);
  for(let k=0;k<6;k++) panel(b,x+(k-2.5)*.167,h+.357,z+.452,.03,.309,dark);
  span(b,x,h+1.18,z,1.64,1.44,.38,snow);
  if(n>1) {
    for(const s of [-1,1]) b.box(x+.74+s*.156,h*.5,z+.49,.057,h,.056,plank,.12);
    for(let i=0;i<8;i++) b.box(x+.74+.12*h*(.5-i/8),h*i/8+.12,z+.54,.31,.05,.058,aged);
  }
  if(n===3) {
    b.box(x-.58,h+1.34,z,.052,1.42,.054,dark);
    b.quad([x-.57,h+2.05,z],[x-.57,h+1.76,z],[x-.17,h+1.82,z+.14],[x+.04,h+1.96,z+.04],"#c35827");
    api.rod(b,[x+.22,h+.9,z+.34],[x+.19,h+.93,z+.8],.084,.119,iron,7);
    api.rod(b,[x+.19,h+.93,z+.8],[x+.19,h+.93,z+.812],.091,.083,"#98b5ad",7);
  }
}
function sled(b,n,x,z,snow) {
  for(const s of [-1,1]) {
    b.box(x,.104,z+s*.244,1.51,.072,.077,dark);
    b.box(x+.838,.177,z+s*.244,.293,.074,.077,dark,.59);
    for(const p of [-1,1]) b.box(x+p*.53,.225,z+s*.244,.09,.19,.083,iron);
  }
  b.box(x,.34,z,1.45,.107,.63,ochre);
  for(let i=0;i<n;i++) {
    const a=x-.45+i*.445,h=i===1?.37:.27;
    b.box(a,.394+h*.5,z,.426,h,.51,i===1?"#995228":"#ad7438");
    b.box(a,.41+h,z,.45,.05,.54,snow?ice:plank);
    b.box(a,.415+h*.5,z,.093,h+.066,.55,dark);
    panel(b,a,.39+h*.54,z+.28,.08,.07,brass);
  }
}
function rack(b,n,x,z,snow) {
  for(const s of [-1,1]) b.box(x+s*.48,.668,z,.098,1.33,.115,wood);
  b.box(x,.58,z,1.19,.18,.61,ochre);
  b.box(x,.69,z,1.08,.048,.53,"#e3ac49");
  for(let i=0;i<6;i++) b.box(x+(i-2.5)*.18,.737,z,.156,.121,.46,i%2?"#9b9946":"#d99b37",i%2?.28:-.24);
  if(n>1) {
    b.box(x,.963,z-.236,.94,.46,.106,dark);
    span(b,x,1.38,z,1.52,1.02,.41,snow);
  }
  if(n===3) {
    b.box(x+.67,1.193,z,.047,.29,.046,iron);
    b.box(x+.67,1.038,z,.139,.24,.156,"#ffd367");
    b.box(x+.67,.911,z,.17,.065,.167,iron);
    for(const s of [-1,1]) b.box(x+s*.44,.34,z,.102,.68,.102,aged,s*.39);
  }
}
export function growHomestead(b,api,zone,hut) {
  if(!hut) return;
  const snow=zone===3;
  if(hut.bridge) planks(b,hut.bridge,-.43,-13.22,snow);
  if(hut.sled) sled(b,hut.sled,snow?-1.98:-2.57,snow?-10.05:-9.51,snow);
  if(hut.feeder) rack(b,hut.feeder,1.43,-10.54,snow);
  if(hut.blind) tower(b,hut.blind,2.28,-13.3,snow,api);
}

// The cabin is just a few metres behind large animals in a portrait shot.
// No extra window pass. Brass rims, smoke flue, shutters, snow ridges,
// a stocked wood rack and the winter star live in the horizon batch.
export function joinery(b,x,z,api) {
  const piece=(u,y,v,w,h,d,c,roll=0)=>b.box(x+u,y,z+v,w,h,d,c,roll);
  for(const s of [-1,1]) {
    for(let j=0;j<10;j++) {
      const px=x+s*2.087,y=.149+j*.286;
      const r=j%2?.142:.126;
      for(let i=0;i<8;i++) {
        const rim=t=>[px+Math.cos(t)*r,y+Math.sin(t)*r,z+1.908];
        b.face([px,y,z+1.908],rim(.785*i),rim(.785*(i+1)),j%2?plank:cap,1+i*.014);
      }
    }
    const a=s*1.23;
    for(const d of [-1,1]) {
      piece(a+d*.568,1.54,1.933,.117,1.24,.13,aged);
      piece(a+d*.221,1.54,1.961,.033,.89,.032,wood);
      piece(a+d*.53,1.545,2.021,.038,1.154,.035,ochre);
    }
    for(const y of [.966,2.134]) {
      piece(a,y,1.961,1.3,.12,.196,aged);
      piece(a,y+.074,1.992,1.28,.049,.202,ice);
    }
    piece(s*.517,1.08,1.941,.091,2.08,.085,aged);
    piece(s*1.21,3.376,2.292,2.971,.184,.131,dark,-s*.54);
    piece(s*1.21,3.54,2.351,3.03,.115,.132,ice,-s*.54);
    for(let i=0;i<6;i++) {
      const u=s*(.76+i*.299);
      const h=.08+.2*Math.abs(Math.sin(i*17.64));
      const y=4.097-.603*Math.abs(u);
      b.face([x+u-.047,y,z+2.34],[x+u,y-h,z+2.34],[x+u+.047,y,z+2.34],"#a4cee2");
    }
    piece(s*.36,2.28,1.958,.677,.107,.16,wood,-s*.18);
    piece(s*.48,2.166,1.994,.143,.11,.17,dark);
    piece(s*.352,.48,2.386,.089,.647,.096,aged);
  }
  piece(0,2.117,1.93,1.09,.136,.114,aged);
  for(let i=0;i<5;i++) panel(b,x+.169*(i-2),1.122,z+1.885,.152,1.721,i%2===0?"#77462b":"#885133");
  for(const y of [.537,1.67]) piece(-.247,y,1.932,.396,.061,.041,iron);
  piece(.265,1.118,1.948,.095,.102,.083,cap);
  piece(0,.122,2.531,1.75,.132,.362,aged);
  piece(0,.042,2.89,1.91,.083,.392,wood);
  for(let j=0;j<3;j++) {
    const y=2.91+j*.22;
    panel(b,x,y,z+1.758,3.9-j*.756,.21,j%2===0?aged:wood);
  }
  for(let i=0;i<8;i++) {
    const v=a=>[x+Math.sin(a),3.29+Math.cos(a),z+1.817];
    const t=i*Math.PI/4;
    const point=(angle,r)=>{const a=v(angle);return [x+(a[0]-x)*r,3.29+(a[1]-3.29)*r,a[2]];};
    b.face(point(t,.32),point(t+.39,.119),point(t-.39,.119),brass);
  }
  piece(0,3.29,1.802,.174,.174,.07,cap,.78);
  api.rod(b,[x+1.58,.294,z+2.4],[x+1.58,.294,z+3.78],.208,.208,wood,7);
  for(let i=0;i<4;i++) panel(b,x-1.355,4.212+i*.07,z+.008,.573,.028,dark);
}
