// Distinct landmarks for the camera walk. These models are part of the
// existing footprint mesh. Only the small camera moves between the posts.
const dark="#503631",brass="#d59942",pine="#ad6436",iron="#41433a";
function stem(b,x,z,api,height,radius) {
  api.rod(b,[x,.005,z],[x,height,z],radius*1.1,radius,pine,9);
  api.rod(b,[x,height,z],[x,height+.01,z],radius,radius,"#eab880",9);
  api.rod(b,[x,height+.012,z],[x,height+.017,z],radius*.66,radius*.66,"#be8150",9);
  api.rod(b,[x,height+.019,z],[x,height+.023,z],radius*.56,radius*.51,"#d69d64",9);
  if(radius>.2) {
    for(let i=0;i<6;i++) {
      const t=i*1.05,dx=Math.sin(t),dz=Math.cos(t);
      api.rod(b,[x+dx*radius*.89,height*.63,z+dz*radius*.89],
        [x+dx*radius*1.6,.01,z+dz*radius*1.6],.081,.031,i%2?dark:"#824521",4);
    }
  }
}
function reed(b,x,z,api) {
  for(let i=-3;i<=3;i++) {
    const k=x+i*.092,w=z+.099*Math.sin(i),y=.66+Math.sin(7*i)*.16;
    b.quad([k-.015,0,w],[k+.02,0,w],[k+.039+.066*i,y,w],[k+.01+.066*i,y,w],"#80934c");
    b.face([k-.045,0,w],[k+.045,0,w],[k-.076*i,.42+i*.065,w+.16],"#b8a64d");
    b.face([k-.034,.01,w],[k+.034,0,w-.06],[k+.14*i,.39-i*.031,w-.1],"#849838");
    if(i%2!==0) api.rod(b,[k+.066*i+.02,y-.042,w],[k+.09*i+.02,y+.19,w],.044,.032,"#833b1c",5);
  }
}
function cairn(b,x,z,api) {
  for(let i=0;i<4;i++) {
    const y=i*.187,r=.39-.07*i;
    const c=["#665d52","#7e7360","#9a8b79","#b9aba1"][i];
    api.rod(b,[x+.04*Math.sin(i),y,z],[x+.031*i,y+.18,z],r,r*.91,c,6);
    api.rod(b,[x+.031*i,y+.18,z],[x+.031*i,y+.201,z],r*.91,r*.49,"#a79c8c",6);
  }
}
export function cameraPosts(b,r,api) {
  for(const p of r.sites) {
    const x=p.x+(p.side===2?-.58:.58),z=p.z-.24;
    p.marker={x,z};
    if(p.place===0) stem(b,x,z,api,.54,.32);
    if(p.place===1) reed(b,x,z,api);
    if(p.place===2) cairn(b,x,z,api);
    stem(b,x-.22,z+.17,api,.91,.068);
    b.box(x-.22,.76,z+.17,.16,.096,.16,brass);
    b.box(x-.22,.58,z+.07,.11,.041,.19,iron);
  }
}
export function makeCamera(api) {
  const b=new api.Batch();
  b.box(0,0,0,.409,.353,.229,"#405044");
  b.box(0,.17,.002,.462,.056,.28,iron);
  b.box(.119,.202,0,.133,.035,.157,brass);
  for(const s of [-1,1]) {
    b.box(.151*s,0,.119,.047,.31,.033,dark);
    b.box(.151*s,0,.14,.047,.056,.024,brass);
  }
  b.box(0,.014,.124,.198,.132,.029,"#7ab7b6");
  b.box(0,.017,.14,.158,.08,.019,"#32676a");
  for(let i=0;i<3;i++) b.box((i-1)*.067,-.112,.125,.043,.023,.013,"#dbaf6b");
  api.rod(b,[0,0,-.116],[0,0,-.202],.142,.129,dark,10);
  api.rod(b,[0,0,-.206],[0,0,-.26],.127,.112,brass,10);
  api.rod(b,[0,0,-.26],[0,0,-.275],.09,.09,"#497b78",10);
  const lens=b.mesh("wilds · trail camera");
  lens.castShadow=lens.receiveShadow=false;
  return lens;
}
export function siteCamera(camera,focus,origin,r,aspect,s,aperture) {
  const fitted=Math.min(1,aspect);
  const range=Math.max(9.9/aperture*.44,(3.86+1.6*(1-fitted))/(aperture*aspect)-1.12);
  const close=r.phase==="post";
  const post=r.sites[r.a.post]||r.sites[0];
  const aimX=close?post.x+.1:r.hero.x*.085;
  const aimZ=close?post.z+.02:7.55;
  const pitch=close?.45:.918;
  const dist=close?Math.max(3,1.52/(aperture*aspect)):range;
  camera.position.lerp(origin.set(aimX+(close?2:0),dist*Math.sin(pitch)+(close?.69:.17),
    aimZ+dist*Math.cos(pitch)),s);
  focus.lerp(origin.set(aimX,close?.71:.17,aimZ),s);
  camera.lookAt(focus);
  camera.updateMatrixWorld();
}
