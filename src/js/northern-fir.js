// Permanent treeline in the far districts and on the hills above the
// buyer's wharf. Keep a faceted trunk, an asymmetric leader and overlapping
// drooping boughs in the existing static batch. No alpha or depth prepass.
const woods=[
  ["#254f47","#326757","#4d7960","#65955c"],
  ["#234641","#345f4d","#46735a","#5a845c"],
  ["#2f5947","#466e51","#5d875a","#70955e"],
  ["#1d4543","#2c554d","#456e57","#66906c"]
];
const turn=Math.PI*2;
const rows=[5,5,4,4,3];
const cuts=[5,4,4,3];
export function northernFir(batch,x,z,h,seed,y=0,compact=false) {
  const tones=woods[seed&3],angle=seed*2.1861;
  const trunk=[x,y+.87*h,z];
  const stem=i=>[x+Math.cos(angle+i*turn/3)*h*.036,y-.025*h,z+Math.sin(angle+i*turn/3)*h*.036];
  for(let i=0;i<3;i++) batch.face(stem(i+1),stem(i),trunk,i?"#654b36":"#493b2c",1-.12*i);
  const count=compact?cuts:rows;
  const drift=.017*Math.sin(seed*13.4);
  const width=(.222+.016*Math.sin(seed*1.63))*(compact?.882:1);
  for(let j=0;j<count.length;j++) {
    const n=count[j],t=j/(count.length-1);
    const cy=y+h*(.158+.559*t);
    const axis=x+drift*t*h;
    const spread=h*width*(1-.59*t);
    const joint=[axis+drift*.29*h,Math.min(y+h,cy+h*(.365-.057*t)),z];
    const colour=tones[Math.floor(3.2*t)];
    let a=angle+j*2.397;
    const inner=theta=>[axis+Math.cos(theta)*spread*.442,cy+.103*h,z+Math.sin(theta)*spread*.442];
    let last=inner(a);
    for(let i=0;i<n;i++) {
      const k=a+Math.PI/n,v=Math.sin(seed*7.304+j*2.83+i*21.783);
      const reach=spread*(1+v*.154);
      const toe=[axis+Math.cos(k)*reach,cy+h*(.033*v-.011),z+Math.sin(k)*reach];
      a+=turn/n;
      const next=inner(a);
      batch.face(last,joint,toe,colour,.961+.096*v);
      batch.face(toe,joint,next,colour,1.173-.114*v);
      last=next;
    }
  }
}
