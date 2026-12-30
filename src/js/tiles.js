// These immutable batches are long, shallow and static. The default sphere
// around the whole coast still touches the frustum from the far shore.
// Hide a batch for just one draw if its padded box misses camera and light.
export class WharfTiles {
  bounds=[];
  held=[];
  track(mesh,cell=11/3) {
    mesh.updateWorldMatrix(true,false);
    const geo=mesh.geometry;
    geo.computeBoundingBox();
    const box=geo.boundingBox.clone().applyMatrix4(mesh.matrixWorld).expandByScalar(.24);
    const entry={mesh,box};
    this.bounds.push(entry);
    // Each batch keeps one draw call and the original face order. Bin its
    // triangles by centroid, then rebuild the visible index prefix only on
    // changes to the set of boxes in view. No raycasts or gameplay depend
    // on the render indices in these static harbor props.
    const pos=geo.attributes.position;
    if(geo.index || pos.count<810) return;
    const width=cell*3;
    const map=new Map(),ids=new Uint16Array(pos.count/3);
    const v=box.min.clone(),bounds=[];
    for(let i=0;i<pos.count;i+=3) {
      const col=Math.floor((pos.getX(i)+pos.getX(i+1)+pos.getX(i+2))/width);
      const row=Math.floor((pos.getZ(i)+pos.getZ(i+1)+pos.getZ(i+2))/width);
      const key=col*4096+row;
      let id=map.get(key);
      if(id===undefined) {
        id=bounds.length;
        map.set(key,id);
        bounds.push(box.clone().makeEmpty());
      }
      ids[i/3]=id;
      for(let j=0;j<3;j++) bounds[id].expandByPoint(v.fromBufferAttribute(pos,i+j));
    }
    for(const part of bounds) part.applyMatrix4(mesh.matrixWorld).expandByScalar(.16);
    const source=Array.from({length:pos.count},(_,i)=>i);
    geo.setIndex(source);
    const prefix=geo.index;
    prefix.setUsage(35048);
    geo.setIndex(null);
    Object.assign(entry,{prefix,ids,bounds,mask:new Uint8Array(bounds.length).fill(2),size:0});
  }
  before(view,light) {
    if(!view) return;
    for(const bin of this.bounds) {
      const {mesh,box,bounds,mask,prefix,ids}=bin;
      if(!mesh.visible || !mesh.parent.visible || this.growing===mesh.parent) continue;
      const shadow=mesh.castShadow && light;
      if(!view.intersectsBox(box) && !(shadow && shadow.intersectsBox(box))) {
        this.held.push(bin);
        mesh.visible=false;
        continue;
      }
      if(!bounds) continue;
      let changed=false;
      for(let i=0;i<bounds.length;i++) {
        const part=bounds[i];
        const shown=view.intersectsBox(part) || (shadow && shadow.intersectsBox(part))?1:0;
        if(mask[i]!==shown) {
          mask[i]=shown;
          changed=true;
        }
      }
      if(changed) {
        const a=prefix.array;
        let size=0;
        for(let i=0;i<ids.length;i++) if(mask[ids[i]]) {
          a[size++]=i*3;a[size++]=i*3+1;a[size++]=i*3+2;
        }
        bin.size=size;
        prefix.clearUpdateRanges();
        if(size && size<prefix.count) {
          prefix.addUpdateRange(0,size);
          prefix.needsUpdate=true;
        }
      }
      if(bin.size>=prefix.count) continue;
      this.held.push(bin);
      if(bin.size) {
        mesh.geometry.setIndex(prefix);
        mesh.geometry.setDrawRange(0,bin.size);
      } else mesh.visible=false;
    }
  }
  after() {
    for(const {mesh,prefix} of this.held) {
      if(prefix && mesh.visible) {
        mesh.geometry.setIndex(null);
        mesh.geometry.setDrawRange(0,Infinity);
      }
      mesh.visible=true;
    }
    this.held.length=0;
  }
}
