// An assembly is animated independently from the finished workshop. Clone
// transforms, not geometry, textures, materials or the live machine objects
// in userData. Instance attributes change on moving parts, e.g. saw rollers.
export function planCopy(node, Group, Mesh) {
  let out;
  if (node.isInstancedMesh) {
    out = new node.constructor(node.geometry,node.material,node.count);
    out.instanceMatrix.copy(node.instanceMatrix);
    if (node.instanceColor) out.instanceColor = node.instanceColor.clone();
  } else out = node.isMesh ? new Mesh(node.geometry,node.material) : new Group();
  out.name = node.name;
  out.position.copy(node.position);
  out.quaternion.copy(node.quaternion);
  out.scale.copy(node.scale);
  out.matrixAutoUpdate = node.matrixAutoUpdate;
  if (!out.matrixAutoUpdate) out.matrix.copy(node.matrix);
  out.visible = node.visible;
  out.renderOrder = node.renderOrder;
  out.castShadow = node.castShadow;
  out.receiveShadow = node.receiveShadow;
  out.frustumCulled = node.frustumCulled;
  out.layers.mask = node.layers.mask;
  if (node.userData.siteArt224) out.userData.siteArt224 = true;
  if (node.userData.depotFloor223) out.userData.depotFloor223 = true;
  for (const child of node.children) out.add(planCopy(child,Group,Mesh));
  return out;
}

// During the construction timer there is time to prepare a dependent
// building or an input deck. Run only one factory in an idle turn. The
// synchronous path is authoritative, even if the browser throttles idle work.
export class SiteQueue {
  constructor(run, schedule = globalThis.requestIdleCallback?.bind(globalThis)) {
    this.run = run;
    this.schedule = schedule;
    this.pending = new Set();
    this.waiting = false;
    this.consume = budget => {
      this.waiting = false;
      if (!this.pending.size) return;
      if (budget.timeRemaining() >= 5) {
        const job = this.pending.values().next().value;
        this.pending.delete(job);
        this.run(job);
      }
      this.resume();
    };
  }
  add(job) {
    if (!this.schedule || !job) return;
    this.pending.add(job);
    this.resume();
  }
  resume() {
    if (this.waiting || !this.pending.size) return;
    this.waiting = true;
    this.schedule(this.consume);
  }
  take(job) {
    this.pending.delete(job);
  }
}
