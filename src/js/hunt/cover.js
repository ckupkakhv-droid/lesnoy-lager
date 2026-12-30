// Layer a low, balanced stance over the regular walk. Restore the pose
// before advancing the mixer, including when a different trip starts.
// The tool meshes and the two-handed reach solver come from the valley.
import {makeCamera} from "./stations.js";

export function fieldPose(scene,api,person) {
  const rig=person.char;
  const bones=rig.skinMesh.skeleton.bones;
  const links=["UpperLegL","LowerLegL","UpperLegR","LowerLegR","Abdomen","Head",
    "UpperArmL","LowerArmL","UpperArmR","LowerArmR"].map(name=>bones.find(b=>b.name===name));
  const base=links.map(b=>b.quaternion.clone());
  const arms=api.pair(rig);
  const guns=[];
  let camera=null,prop=null,last=null,bend=0,applied=false;
  const right=new api.Vec(1,0,0);
  const delta=base[0].clone();
  const point=new api.Vec(),from=new api.Vec(),to=new api.Vec(),root=rig.root;
  function release() {
    if(prop) prop.visible=false;
    if(!applied) return;
    for(let i=0;i<links.length;i++) links[i].quaternion.copy(base[i]);
    root.position.set(0,0,0);
    applied=false;
  }
  function pitch(i,a) {
    links[i].quaternion.premultiply(delta.setFromAxisAngle(right,a));
  }
  function feet(v) {
    // Both boots are attached to the shin. Hold their mean contact
    // point while the knees move forward and the pelvis drops back.
    links[1].updateWorldMatrix(true,false);
    links[3].updateWorldMatrix(true,false);
    v.set(0,.469,0).applyMatrix4(links[1].matrixWorld);
    point.set(0,.469,0).applyMatrix4(links[3].matrixWorld);
    v.lerp(point,.5);
  }
  function grip(hand,x,y,z) {
    point.set(x,y,z).applyMatrix4(prop.matrixWorld);
    api.grip(arms,hand,point.x,point.y,point.z);
    if(hand===arms.left && prop!==camera) api.grip(arms,hand,point.x,point.y,point.z);
  }
  function draw(run,dt) {
    const hiding=run.phase==="hide";
    const creeping=run.phase==="approach" && run.quiet;
    const ready=run.a.atHide && !run.def.patrol && !run.def.search;
    const carry=run.phase==="approach";
    const goal=ready?1:creeping?.44:0;
    if(run!==last || run.calm) bend=goal;
    else bend+=(goal-bend)*(1-Math.exp(-dt*(hiding?14:9)));
    last=run;
    const guiding=arms && run.def.herd && run.phase==="passage" && run.phaseTime<.86 && !run.calm;
    if(!person.root.visible || (!carry && !ready && !guiding && bend<.008)) return;
    for(let i=0;i<links.length;i++) base[i].copy(links[i].quaternion);
    applied=true;
    if(guiding) {
      // Point towards the dog's flank before following the animals.
      const flank=1-run.a.moves.at(-1)%3;
      const arm=flank<0?arms.left:arms.right;
      const fade=Math.sin(Math.PI*run.phaseTime/.86);
      arm.upper.getWorldPosition(from);arm.fist.getWorldPosition(to);
      point.set(from.x+flank*.51,from.y+.16,from.z-(flank?.22:.55));
      to.lerp(point,fade);
      api.grip(arms,arm,to.x,to.y,to.z);
      return;
    }
    if(bend>.008) {
      const k=bend;
      feet(from);
      pitch(0,-.84*k);pitch(1,1.28*k);
      pitch(2,-.72*k);pitch(3,1.12*k);
      pitch(4,.465*k);pitch(5,-.318*k);
      feet(to);
      root.position.copy(from).sub(to);
    }
    if(!(carry || ready) || !arms) return;
    const gun=run.def.task==="hunt";
    if(gun) {
      const grade=Math.max(1,Math.min(3,run.optics|0));
      prop=guns[grade]??=api.rifleModel(grade);
    } else {
      prop=camera??=makeCamera(api);
      prop.scale.setScalar(.61);
    }
    if(!prop.parent) scene.add(prop);
    prop.visible=true;
    const yaw=rig.body.rotation.y;
    const x=Math.sin(yaw),z=Math.cos(yaw);
    arms.left.upper.getWorldPosition(to);
    arms.right.upper.getWorldPosition(from);
    // The sling is low while walking. Raise the lens or the stock as
    // the Goblin settles behind cover, without detaching either hand.
    const raise=ready?(run.calm || !hiding?1:Math.min(1,run.phaseTime*3.3)):0;
    from.lerp(to,gun?.323-.043*raise:.5);
    const reach=gun?.21-.094*raise:.244;
    const offset=gun?-.075+.044*raise:0;
    const height=gun?-.189+.111*raise:-.165+.211*raise;
    prop.position.set(from.x+x*reach+z*offset,from.y+height,from.z+z*reach-x*offset);
    prop.rotation.set(gun?-.32+.288*raise:-.036,yaw+(gun?1.22-.965*raise:Math.PI),0,"YXZ");
    prop.updateMatrixWorld();
    if(gun) {
      grip(arms.right,0,-.036,-.036);
      grip(arms.left,0,-.01,.144);
    } else {
      grip(arms.right,.211,0,.043);
      grip(arms.left,-.211,-.034,.043);
    }
  }
  return {release,draw};
}
