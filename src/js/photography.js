// The glass is 3:2 regardless of phone orientation. Render the finder in place
// and transfer pixels only for the shutter. A tiny screen can still print a
// full-size portrait. Keep upload and localStorage within the album's budget.
export const printWidth = 432, printHeight = 288;
export function lensWidth(level, shooting) {
  return shooting || level === 'high' ? 864 : level === 'medium' ? 648 : level === 'lite' ? 540 : 432;
}

export function printPortrait(canvas, source) {
  if (canvas.width!==printWidth || canvas.height!==printHeight) {
    canvas.width=printWidth;
    canvas.height=printHeight;
  }
  const c=canvas.getContext('2d',{alpha:false});
  if (!c || !source.width || !source.height) return '';
  c.imageSmoothingEnabled=true;
  c.imageSmoothingQuality='high';
  c.drawImage(source,0,0,printWidth,printHeight);
  for (const q of [.90,.80,.68,.5,.38]) {
    const url=canvas.toDataURL('image/jpeg',q);
    if (url.startsWith('data:image/jpeg;base64,') && url.length<=58000) return url;
  }
  return '';
}

// A subject can stand in shade after sundown. Keep the warm side light on
// antlers, use the sky as fill, and fade distant workshops into the hills.
// The rest of the camp retains its exact light, fog and visibility afterward.
export class FieldLighting {
  constructor(stage) {
    this.stage=stage;
    this.sunColor=stage.sun.color.clone();
    this.sunPosition=stage.sun.position.clone();
    this.direction=stage.sun.position.clone().set(-.62,.84,-.28).normalize().multiplyScalar(30);
    this.sky=stage.hemi.color.clone();
    this.ground=stage.hemi.groundColor.clone();
    this.haze=stage.scene.fog.color.clone();
    this.hidden=[];
  }

  hide(root) {
    if (root?.visible) {
      this.hidden.push(root);
      root.visible=false;
    }
  }

  begin(view) {
    const {sun,hemi,scene,hero,carry}=this.stage;
    for (const root of scene.children) {
      if (root!==view.root && root!==this.stage.photoHills && root!==this.stage.photoForest && !root.isLight && root!==sun.target)
        this.hide(root);
    }
    this.hide(view.parts.watch_hide);
    this.hide(view.parts.trail_gate);
    this.hide(view.hospitality33?.sign);
    this.hide(hero.root);
    this.hide(carry?.frame.mesh);
    if (view.people) for (const guest of view.people) this.hide(guest.root);

    this.sunPosition.copy(sun.position);
    this.sunColor.copy(sun.color);
    this.sunPower=sun.intensity;
    this.sky.copy(hemi.color);
    this.ground.copy(hemi.groundColor);
    this.fillPower=hemi.intensity;
    const fog=scene.fog;
    this.haze.copy(fog.color);
    this.near=fog.near;
    this.far=fog.far;

    sun.position.copy(sun.target.position).add(this.direction);
    sun.color.set('#ffe3b5');
    sun.intensity=2.04+this.sunPower*.45;
    hemi.color.set('#e5f4ff');
    hemi.groundColor.set('#e0b993');
    hemi.intensity=1.48+this.fillPower*.52;
    fog.near=4.75;
    fog.far=20.5;
    fog.color.set('#c5d5bf');
  }

  restore() {
    for (const root of this.hidden) root.visible=true;
    this.hidden.length=0;
    const {sun,hemi,scene}=this.stage;
    sun.position.copy(this.sunPosition);
    sun.color.copy(this.sunColor);
    sun.intensity=this.sunPower;
    hemi.color.copy(this.sky);
    hemi.groundColor.copy(this.ground);
    hemi.intensity=this.fillPower;
    scene.fog.color.copy(this.haze);
    scene.fog.near=this.near;
    scene.fog.far=this.far;
  }
}

// Resolve the far edge of the meadow without drawing distant machinery
// through the herd. Everything here uses local trail coordinates. Layer 5
// belongs to the field camera and is excluded from gameplay and navigation.
export function fieldBackdrop(batch) {
  let seed=5011;
  const random=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const point=(r,a,h)=>[-134+r*Math.cos(a),h,-33+r*Math.sin(a)];
  const rise=(r,a)=>.03+Math.max(0,r-7)*(.07+.061*Math.cos(4*a+.2)+.04*Math.sin(6*a-.39));
  const tau=Math.PI*2;
  for(let i=0;i<78;i++) {
    const a=tau*i/78, next=tau*(i+1)/78;
    for(const [r,w] of [[1,7],[7,12],[12,20],[20,32]]) {
      const corners=[point(r,a,rise(r,a)),point(r,next,rise(r,next)),
        point(w,next,rise(w,next)),point(w,a,rise(w,a))];
      batch.quad(...corners,r>8?'#6c945e':'#87a054',.97+.1*random());
    }
  }
  const conifer=(r,a,h) => {
    const [x,y,z]=point(r,a,Math.max(0,rise(r,a))-.08);
    const yaw=random()*tau;
    const ring=(angle,distance,top)=>[x+distance*Math.cos(angle),y+top,z+distance*Math.sin(angle)];
    const pine=['#2f5945','#3e7357','#607d4c','#345948','#496e40'][Math.floor(random()*5)];
    batch.box(x,y+h*.19,z,.045*h,h*.42,.044*h,'#755136');
    for(let k=0;k<4;k++){
      const broad=h*(.233-k*.042);
      const base=h*(.14+k*.18);
      const leaf=i=>ring(yaw+i*tau/10+k*.53,broad*(i%2?.79:1),base+h*(i%2?.046:0));
      for(let i=0;i<10;i++){
        const d=yaw+(i+.5)*tau/10+k*.53;
        batch.face(leaf(i),[x,y+base+h*(.48-k*.048),z],leaf(i+1),pine,
          .65+k*.15-.18*Math.cos(d)-.13*Math.sin(d)+.09*random());
      }
    }
  };
  // The three windows look east and northeast. Keep individual sight lines
  // open to show the mountain ridges and leave the nearest branches in shade.
  for(let i=0;i<37;i++){
    const a=-1.96+i*.089+(random()-.5)*.064;
    conifer(12.5+5*random(),a,3.8+random()*5.4);
  }
  for(const [a,r,h] of [[-1.42,8,4.4],[-1.21,8.7,3.2],[-.89,10,5.6],[-.43,8.94,3.46],
    [-.19,7.36,5.3],[.44,9.12,3.75],[.56,8.7,5.1],[.89,8.12,3.61]]) conifer(r,a,h);
  const mesh=batch.mesh('Pines on the east ridge');
  mesh.layers.set(5);
  mesh.castShadow=mesh.receiveShadow=false;
  return mesh;
}
