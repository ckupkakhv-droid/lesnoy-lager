import {bakeContacts} from "./glade.js";

// Adapt only the 3D framebuffer after the automatic presets bottom out.
// Use real painted intervals (simulation time is clamped). Require several
// windows to recover so a short pause or a quiet view cannot cause flicker.
const scales = [1, .84, .70];

export class AutoResolution {
  index = 0;
  elapsed = 0;
  frames = 0;
  stable = 0;

  get scale() { return scales[this.index]; }

  reset(keepScale = false) {
    this.elapsed = this.frames = this.stable = 0;
    if (!keepScale) this.index = 0;
  }

  sample(dt) {
    if (!Number.isFinite(dt) || dt <= 0) return false;
    this.elapsed += Math.min(dt, .5);
    this.frames++;
    if (this.elapsed < 2 || this.frames < 10) return false;
    const fps = this.frames / this.elapsed;
    const previous = this.index;
    this.elapsed = this.frames = 0;
    if (fps < 20 && this.index < scales.length - 1) this.index++;
    this.stable = fps > 28 && this.index > 0 ? this.stable + 1 : 0;
    if (this.stable >= 6) this.index--;
    if (this.index === previous) return false;
    this.stable = 0;
    return true;
  }
}

// A repeating lattice for smooth value noise. One bilinear sample replaces
// four sine hashes per octave. No additional image requests or runtime RNG.
export function terrainNoise(DataTexture, red, unsignedByte, linear, repeat) {
  const size = 128, bytes = new Uint8Array(size * size);
  for (let y = -64; y < 64; y++) {
    for (let x = -64; x < 64; x++) {
      const hash = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      bytes[(y & 127) * size + (x & 127)] = Math.round((hash - Math.floor(hash)) * 255);
    }
  }
  const noise = new DataTexture(bytes, size, size, red, unsignedByte);
  noise.magFilter = noise.minFilter = linear;
  noise.wrapS = noise.wrapT = repeat;
  noise.needsUpdate = true;
  return noise;
}

// A grove can surround the camera even when none of its trees is in view.
// A directional shadow can enter the view even when the object is offscreen.
// Intersect the caster with the light first. Then clip its swept sphere against
// each camera plane down past the lowest receivers in the forest.
export function castsIntoView(sphere, camera, light) {
  if (!light.intersectsSphere(sphere)) return false;
  const {center, radius} = sphere;
  const length = Math.max(0,center.y+radius+4);
  // Light direction in the camp is (15,15,6). Pad for the shadow filter.
  const extent = radius + .6;
  for (const plane of camera.planes) {
    const n = plane.normal;
    const distance = plane.distanceToPoint(center);
    if (distance < -extent && distance - length*(n.x+n.y+.4*n.z) < -extent) return false;
  }
  return true;
}

// Preserve the immutable source instances and write a compact visible prefix.
// Never apply this to interactive objects, skinned meshes or moving parents.
export class StaticFoliage {
  constructor(mesh, matrix, wind = .45) {
    this.mesh = mesh;
    mesh.updateWorldMatrix(true, false);
    mesh.computeBoundingSphere();
    mesh.boundingSphere.radius += wind;
    this.whole = mesh.boundingSphere.clone().applyMatrix4(mesh.matrixWorld);
    const source = mesh.geometry.boundingSphere;
    this.bounds = [];
    this.limit = mesh.count;
    this.ids = new Int32Array(mesh.count);
    this.matrices = mesh.instanceMatrix.array.slice();
    this.colors = mesh.instanceColor?.array.slice();
    for (let i=0; i<mesh.count; i++) {
      mesh.getMatrixAt(i, matrix);
      const sphere = source.clone().applyMatrix4(matrix.premultiply(mesh.matrixWorld));
      sphere.radius += wind;
      this.bounds.push(sphere);
      this.ids[i] = i;
    }
  }

  update(frustum, shadows) {
    const {mesh, bounds, matrices, colors, ids} = this;
    // The photo camera gets all instances at the chosen detail level.
    const light = mesh.castShadow && shadows;
    const cull = frustum && light !== true;
    if (cull && !frustum.intersectsSphere(this.whole) &&
        !(light && light.intersectsSphere(this.whole))) {
      mesh.count = 0;
      return;
    }
    let count = 0, changed = false;
    for (let i=0; i<this.limit; i++) {
      if (cull && !frustum.intersectsSphere(bounds[i]) &&
          !(light && castsIntoView(bounds[i],frustum,light))) continue;
      if (ids[count] !== i) {
        ids[count] = i;
        changed = true;
        const dst = mesh.instanceMatrix.array;
        for (let j=0; j<16; j++) dst[count*16+j] = matrices[i*16+j];
        if (colors) {
          const tint = mesh.instanceColor.array;
          for (let j=0; j<3; j++) tint[count*3+j] = colors[i*3+j];
        }
      }
      count++;
    }
    mesh.count = count;
    if (changed) {
      mesh.instanceMatrix.needsUpdate = true;
      if (colors) mesh.instanceColor.needsUpdate = true;
    }
  }
}

// Render a smaller set of instances for one draw. These groups can change
// as trees grow, rails replace trees or a worker carries a pile away. The
// original slots must still be there for ray picks, clearing land and photos.
export class ViewBatches {
  groups = new Set();
  active = [];
  constructor(matrix) {
    this.matrix = matrix;
  }

  track(mesh, pad = .48, canMaskCab = false) {
    const group = {mesh,pad,canMaskCab,bounds:[],world:this.matrix.clone(),version:-1};
    this.groups.add(group);
    mesh.addEventListener("dispose", () => this.groups.delete(group));
    return mesh;
  }

  prepare(frustum, shadows, cabCamera = null) {
    if (!frustum) return;
    for (const group of this.groups) {
      const {mesh, pad, bounds, world} = group;
      const source = mesh.instanceMatrix;
      if (!mesh.count || !mesh.parent || mesh.instanceColor || mesh.morphTexture) continue;
      let parent = mesh;
      while (parent && parent.visible) parent = parent.parent;
      if (parent) continue;
      mesh.updateWorldMatrix(true,false);
      // r170 sorts by the aggregate centre even when frustumCulled is off.
      if (!mesh.boundingSphere) mesh.computeBoundingSphere();
      if (source.version!==group.version || mesh.count!==group.total ||
          mesh.geometry!==group.geometry || !world.equals(mesh.matrixWorld)) {
        group.geometry=mesh.geometry;
        const sphere = mesh.geometry.boundingSphere;
        world.copy(mesh.matrixWorld);
        for (let i=0;i<mesh.count;i++) {
          const bound = bounds[i] ||= sphere.clone();
          mesh.getMatrixAt(i,this.matrix);
          bound.copy(sphere).applyMatrix4(this.matrix.premultiply(world));
          bound.radius += pad;
        }
        group.version = source.version;
        group.total = mesh.count;
      }
      const light = mesh.castShadow && shadows;
      let used = 0;
      const slots = group.slots ||= new Uint32Array(source.count);
      for (let i=0;i<mesh.count;i++) {
        const bound = bounds[i];
        if (!frustum.intersectsSphere(bound) && !(light && castsIntoView(bound,frustum,light))) continue;
        // A chase shot can pass through the pine canopy at a hairpin.
        // Leave an open sight line for this draw only.
        if (cabCamera && group.canMaskCab && cabCamera.occludesCab(bound.center)) continue;
        slots[used++] = i;
      }
      if (used === mesh.count) continue;
      group.original = source;
      this.active.push(group);
      if (!used) {
        mesh.visible = false;
        continue;
      }
      const compact = group.compact ||= source.clone();
      const from = source.array, to = compact.array;
      let changed = false;
      for (let i=0;i<used;i++) {
        const start = slots[i]*16;
        for (let j=0;j<16;j++) {
          const f = from[start+j];
          if (f!==to[i*16+j]) {
            to[i*16+j] = f;
            changed = true;
          }
        }
      }
      if (changed) compact.needsUpdate = true;
      mesh.instanceMatrix = compact;
      mesh.count = used;
    }
  }

  restore() {
    for (const {mesh,original,total} of this.active) {
      mesh.instanceMatrix = original;
      mesh.count = total;
      mesh.visible = true;
    }
    this.active.length = 0;
  }
}


// The continuous height field is also used to place click-to-walk targets.
// Keep that surface complete. Rendering only needs the index ranges of the
// patches intersecting the current view. At low quality the opening glade
// can use cached soil, sharing the same vertex data in a second draw.
export class GroundPatches {
  constructor(geometry, columns, Box, Vector, block = 8) {
    this.geometry = geometry;
    this.tiles = [];
    this.mode = this.lastMode = 0;
    const positions = geometry.attributes.position;
    const rows = positions.count / columns;
    const source = geometry.index.array;
    const point = new Vector();
    for (let z=0; z<rows-1; z+=block) {
      const bottom = Math.min(z+block,rows-1);
      for (let x=0; x<columns-1; x+=block) {
        const right = Math.min(x+block,columns-1);
        const box = new Box();
        const stride = (right-x)*6;
        const indices = new source.constructor(stride*(bottom-z));
        for (let j=z; j<=bottom; j++) {
          for (let i=x; i<=right; i++) {
            box.expandByPoint(point.fromBufferAttribute(positions,j*columns+i));
          }
          if (j === bottom) continue;
          const start = (j*(columns-1)+x)*6;
          indices.set(source.subarray(start,start+stride),(j-z)*stride);
        }
        // The texture only covers the original centre. Keep all junctions
        // with eastern roads on the live shader, as well as northern tiles
        // once the oak gate unlocks. New plots and shadows are live in both.
        const {min,max} = box;
        const central = min.x >= -14 && max.x <= 12 && min.z >= -14 && max.z <= 11;
        const east = max.x > 8 && min.z < -2;
        const cache = !central || east ? 0 : min.z < -6 ? 1 : 2;
        box.expandByScalar(.03);
        this.tiles.push({box,indices,visible:true,cache});
      }
    }
    geometry.index.setUsage(35048); // DYNAMIC_DRAW
  }

  update(frustum) {
    const mode = this.glade ? this.mode : 0;
    let changed = mode !== this.lastMode;
    this.lastMode = mode;
    for (const tile of this.tiles) {
      const visible = !frustum || frustum.intersectsBox(tile.box);
      if (visible !== tile.visible) {
        tile.visible = visible;
        changed = true;
      }
    }
    if (!changed) return;
    const {index} = this.geometry;
    const patch = this.glade?.geometry;
    let count = 0, cached = 0;
    for (const tile of this.tiles) {
      if (!tile.visible) continue;
      if (mode && tile.cache >= mode) {
        patch.index.array.set(tile.indices,cached);
        cached += tile.indices.length;
      } else {
        index.array.set(tile.indices,count);
        count += tile.indices.length;
      }
    }
    this.commit(this.geometry,count);
    if (patch) {
      this.glade.visible = cached > 0;
      this.commit(patch,cached);
    }
  }

  commit(geometry,count) {
    geometry.setDrawRange(0,count);
    const {index} = geometry;
    index.clearUpdateRanges();
    if (count) {
      index.addUpdateRange(0,count);
      index.needsUpdate = true;
    }
  }
}

// Bake the camp's static trail distances, plot edges and contact shadows once.
// Only visit texels touched by a feature. The empty border clamps safely even
// when travelling far beyond the camp. The fourth channel is base grass noise.
export function campField(layout, gates, noise, DataTexture, rgba, unsignedByte, linear, glade) {
  const size = 384, width = 48, scale = size/width, half = size/2;
  const bytes = new Uint8Array(size*size*4);
  const smooth = t => t*t*(3-2*t);
  function lattice(x,z) {
    const ix = Math.floor(x), iz = Math.floor(z);
    const u = smooth(x-ix), v = smooth(z-iz);
    const left = ix&127, right = (ix+1)&127, a = (iz&127)*128, b = ((iz+1)&127)*128;
    return (noise[a+left]*(1-u) + noise[a+right]*u)*(1-v)
      + (noise[b+left]*(1-u) + noise[b+right]*u)*v;
  }
  for (let z=0; z<size; z++) {
    const pz = (z+.5-half)*.28/scale;
    for (let x=0; x<size; x++) {
      const px = (x+.5-half)*.28/scale;
      const offset = (z*size+x)*4;
      bytes[offset] = bytes[offset+1] = 255;
      bytes[offset+3] = Math.round(lattice(px,pz)*.55 +
        lattice(px*2.1+3.7,pz*2.1+3.7)*.30 + lattice(px*4.3-1.3,pz*4.3-1.3)*.15);
    }
  }
  function fill(x0,z0,x1,z1,radius,paint) {
    const xMin = Math.max(0, Math.floor((Math.min(x0,x1)-radius)*scale+half));
    const xMax = Math.min(size, Math.ceil((Math.max(x0,x1)+radius)*scale+half));
    const zMin = Math.max(0, Math.floor((Math.min(z0,z1)-radius)*scale+half));
    const zMax = Math.min(size, Math.ceil((Math.max(z0,z1)+radius)*scale+half));
    for (let j=zMin; j<zMax; j++) {
      const dz = (j+.5-half)/scale-z0;
      for (let i=xMin; i<xMax; i++) paint((j*size+i)*4,(i+.5-half)/scale-x0,dz);
    }
  }
  const paths = gates ? [...layout.paths,[0,-9.2,0,-21],[-9.2,0,-21,0]] : layout.paths;
  for (const [x0,z0,x1,z1] of paths) {
    const dx = x1-x0, dz = z1-z0, length2 = dx*dx+dz*dz || 1;
    fill(x0,z0,x1,z1,2,(offset,x,z) => {
      const t = Math.max(0,Math.min(1,(x*dx+z*dz)/length2));
      const d = Math.sqrt((x-t*dx)**2 + (z-t*dz)**2);
      bytes[offset] = Math.min(bytes[offset],Math.round(d*127.5));
    });
  }
  for (const {x,z,r} of layout.plots) {
    fill(x,z,x,z,1.5*r,(offset,u,v) => {
      const ratio = Math.sqrt(u*u+v*v)/r;
      bytes[offset+1] = Math.min(bytes[offset+1],Math.round(ratio*170));
    });
  }
  const contacts = [[layout.warehouse,3.4,-.2],[layout.cashier,1.8],[layout.campfire,1.5],
    [layout.woodPad,1.3],[layout.gate,2.5]];
  for (const [{x,z},radius,dz=0] of contacts) {
    fill(x,z+dz,x,z+dz,radius,(offset,u,v) => {
      const d = Math.sqrt(u*u+v*v)/radius;
      if (d>=1) return;
      const strength = 1-smooth(Math.max(0,(d-.35)/.65));
      bytes[offset+2] = Math.max(bytes[offset+2],Math.round(strength*96));
    });
  }
  // Reserve the brightest part of this channel for narrow contact shadows.
  if (glade) bakeContacts(glade,fill,bytes);
  const texture = new DataTexture(bytes,size,size,rgba,unsignedByte);
  texture.magFilter = texture.minFilter = linear;
  texture.needsUpdate = true;
  return texture;
}

// The rails of each fence sector are appended in survey order. Trim only
// the ends of an indexed strip. A gap in the middle stays in the draw to
// keep a single call and the original index buffer, also in shadow passes.
export class BoundaryRanges {
  held=[];
  constructor(sectors) {this.sectors=sectors;}
  index(mesh) {
    const g=mesh.geometry,p=g.attributes.position,idx=g.index;
    g.computeBoundingBox();
    const box=g.boundingBox.clone().expandByScalar(.11);
    const slices=[],point=box.min.clone();
    // No transforms on terrain sectors. 192 indices cover about a post.
    const stride=192;
    if(idx.count>2*stride) for(let start=0;start<idx.count;start+=stride) {
      const part=box.clone().makeEmpty(),end=Math.min(start+stride,idx.count);
      for(let i=start;i<end;i++)
        part.expandByPoint(point.fromBufferAttribute(p,idx.array[i]));
      slices.push(part.expandByScalar(.094));
    }
    return {box,slices,stride,mesh};
  }
  before(view,light) {
    if(!view) return;
    for(const {span} of this.sectors.values()) {
      const {box,slices,stride,mesh}=span;
      if(!mesh.visible) continue;
      const lamp=light && mesh.castShadow?light:null;
      if(!view.intersectsBox(box) && !lamp?.intersectsBox(box)) {
        this.held.push(span);
        mesh.visible=false;
        continue;
      }
      const n=slices.length;
      if(!n) continue;
      let lo=0,hi=n;
      while(lo<hi && !view.intersectsBox(slices[lo]) && !lamp?.intersectsBox(slices[lo])) lo++;
      while(lo<hi && !view.intersectsBox(slices[hi-1]) && !lamp?.intersectsBox(slices[hi-1])) hi--;
      if(!lo && hi===n) continue;
      this.held.push(span);
      if(lo===hi) mesh.visible=false;
      else {
        const g=mesh.geometry;
        g.setDrawRange(lo*stride,Math.min(hi*stride,g.index.count)-lo*stride);
      }
    }
  }
  after() {
    for(const {mesh} of this.held) {
      if(!mesh.visible) mesh.visible=true;
      else mesh.geometry.setDrawRange(0,Infinity);
    }
    this.held.length=0;
  }
}
