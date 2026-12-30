import test from 'node:test';
import assert from 'node:assert/strict';
import { skipEmptyDraws, trunkEnvelope, trunkSupport, trunkPass, trunkPlanes, AutoResolution, terrainNoise, GroundPatches, StaticFoliage, ViewBatches, castsIntoView, campField } from '../src/js/quality.js';

function run(resolution, fps, seconds) {
  let resizes = 0;
  for (let frame = 0; frame < fps * seconds; frame++) {
    if (resolution.sample(1 / fps)) resizes++;
  }
  return resizes;
}

test('a single hitch and invalid intervals do not lower resolution', () => {
  const scale = new AutoResolution();
  for (const dt of [0, -1, NaN, Infinity, 4]) assert.equal(scale.sample(dt), false);
  assert.equal(run(scale, 30, 20), 0);
  assert.equal(scale.scale, 1);
});

test('load progressively reduces pixels, with a floor and slow recovery', () => {
  const scale = new AutoResolution();
  assert.equal(run(scale, 12, 14), 2);
  assert.equal(scale.scale, .7);
  assert.equal(run(scale, 25, 30), 0);
  assert.equal(run(scale, 30, 8), 0);
  assert.equal(run(scale, 30, 22), 2);
  assert.equal(scale.scale, 1);
});

test('resume clears frame history, explicit quality changes restore native preset', () => {
  const scale = new AutoResolution();
  run(scale, 10, 3);
  assert.equal(scale.scale, .84);
  scale.reset(true);
  assert.equal(scale.scale, .84);
  assert.equal(run(scale, 10, 1), 0);
  scale.reset();
  assert.equal(scale.scale, 1);
});

test('ground noise is a reproducible 16 KiB repeating texture', () => {
  class Texture {
    constructor(data, width, height) { Object.assign(this,{data, width, height}); }
  }
  const texture = () => terrainNoise(Texture, 1, 2, 3, 4);
  const a = texture();
  assert.equal(a.data.byteLength, 16384);
  assert.deepEqual(a.data, texture().data);
  assert.equal(a.wrapS, 4);
  assert.equal(a.wrapT, 4);
  assert.equal(a.minFilter, 3);
  assert.equal(a.magFilter, 3);
  assert.equal(a.needsUpdate, true);
  assert.ok(new Set(a.data).size >= 250);
});

test('foliage keeps tint and pose together when the camera moves, and restores shadow casters', () => {
  class Sphere {
    constructor(x, radius) { Object.assign(this,{x,radius}); }
    clone() { return new Sphere(this.x,this.radius); }
    applyMatrix4(m) { this.x += m.x; return this; }
  }
  const mesh = {
    count:3, castShadow:true, matrixWorld:{x:10},
    instanceMatrix:{array:Float32Array.from({length:48}, (_,i)=>i)},
    instanceColor:{array:Float32Array.from([1,0,0, 0,1,0, 0,0,1])},
    geometry:{boundingSphere:new Sphere(0,1)},
    computeBoundingSphere() { this.boundingSphere = new Sphere(4,5); },
    updateWorldMatrix() {},
    getMatrixAt(i, m) { m.x = 4*i; }
  };
  const filter = new StaticFoliage(mesh, {premultiply(m) { this.x += m.x; return this; }});
  const visible = x => ({intersectsSphere: s => Math.abs(s.x-x) < s.radius});
  const assertOrder = (...ids) => {
    assert.equal(mesh.count,ids.length);
    for (const [i,id] of ids.entries()) {
      const poses = mesh.instanceMatrix.array.slice(i*16,i*16+16);
      assert.deepEqual([...poses], Array.from({length:16}, (_,k)=>16*id+k));
      assert.deepEqual([...mesh.instanceColor.array.slice(i*3,i*3+3)], [0,1,2].map(j=>Number(j===id)));
    }
  };
  filter.update(visible(18),false);
  assertOrder(2);
  assert.equal(mesh.instanceMatrix.needsUpdate,true);
  assert.equal(mesh.instanceColor.needsUpdate,true);
  mesh.instanceColor.needsUpdate = mesh.instanceMatrix.needsUpdate = false;
  filter.update(visible(19.2),false); // wind padding
  assertOrder(2);
  assert.equal(mesh.instanceMatrix.needsUpdate,false);
  assert.equal(mesh.instanceColor.needsUpdate,false);
  filter.update(visible(42),false);
  assertOrder();
  filter.update(visible(14),false);
  assertOrder(1);
  filter.update(visible(18),true);
  assertOrder(0,1,2);
  mesh.castShadow = false;
  filter.update(visible(18),true);
  assertOrder(2);
  filter.limit = 1;
  filter.update(null,false);
  assertOrder(0);
  filter.limit = 3;
  filter.update(null,false);
  assertOrder(0,1,2);
});

test('camp mask keeps roads, plots and soft shadows independent, including gated routes', () => {
  class Texture {
    constructor(data, width, height) { Object.assign(this,{data, width, height}); }
  }
  const lattice = terrainNoise(Texture,1,2,3,4);
  const layout = {
    paths:[[0,0,4,0],[4,0,4,0]],plots:[{x:6,z:4,r:2}],gate:{x:0,z:-15.5},
    warehouse:{x:-7,z:-3},cashier:{x:9,z:8},campfire:{x:0,z:0},woodPad:{x:-1,z:-4}
  };
  const make = gates => campField(layout,gates,lattice.data,Texture,1,2,3);
  const demo = make(false), full = make(true);
  assert.equal(full.data.byteLength,384*384*4);
  assert.equal(full.magFilter,3);
  assert.equal(full.minFilter,3);
  assert.equal(full.needsUpdate,true);
  function texel(x,z,field=full) {
    const toPixel = v => Math.floor((v/48+.5)*field.width);
    const start = 4*(toPixel(z)*field.width+toPixel(x));
    return field.data.slice(start,start+4);
  }
  assert.ok(texel(2,0)[0] < 12);
  assert.ok(texel(2,.5)[0] > 60 && texel(2,.5)[0] < 80);
  assert.equal(texel(2,0)[2],0);
  assert.equal(texel(0,0)[2],96);
  assert.ok(texel(6,4)[1] < 10);
  assert.ok(Math.abs(texel(8,4)[1]-170)<7);
  assert.equal(texel(0,-18, demo)[0],255);
  assert.ok(texel(0,-18)[0] < 12);
  assert.ok(texel(-20,0)[0] < 12);
  assert.equal(texel(-7,-3.2)[2],96);
  for (const x of [-23.99,23.99]) {
    for (let z=-23.99;z<24;z+=.125) {
      assert.deepEqual([...texel(x,z).slice(0,3)],[255,255,0]);
      assert.deepEqual([...texel(z,x).slice(0,3)],[255,255,0]);
    }
  }
});

test('a tree may be off screen while its shadow still reaches the visible trail', () => {
  const view = {planes:[
    {normal:{x:-1,y:0,z:0},distanceToPoint:p=>6-p.x},
    {normal:{x:1,y:0,z:0},distanceToPoint:p=>6+p.x}
  ]};
  const light = {intersectsSphere:s=>s.center.x<16};
  const tree = (x,y=3) => ({center:{x,y,z:0},radius:1.75});
  assert.equal(castsIntoView(tree(10),view,light),true);
  assert.equal(castsIntoView(tree(-10),view,light),false);
  assert.equal(castsIntoView(tree(16,12),view,light),false);
});

test('trunks use their real crown, wind, stump footprint and the path of offscreen shadows', () => {
  const mesh=(x,y,z,w=0)=>({geometry:{attributes:{
    position:{count:1,getX:()=>x,getY:()=>y,getZ:()=>z},aSway:{getX:()=>w}
  }}});
  const shape=trunkEnvelope(mesh(0,-.1,0),mesh(0,4.5,1.6),null,mesh(1.15,3.1,1.15,1));
  assert.ok(shape.radius>1.95 && shape.radius<2.05);
  assert.ok(shape.low<-.1 && shape.high>4.5);
  const frustum=(half,offset=0)=>({planes:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(
    ([x,y,z])=>({normal:{x,y,z},constant:half-x*offset}))});
  const camera=frustum(6),view=trunkPlanes(camera),light=trunkPlanes(frustum(13));
  const contains=(x,y,z,k=1,s=light)=>{
    trunkSupport(shape,view,s);
    return trunkPass(shape,x,y,z,k,view,s)>0;
  };
  assert.equal(contains(7.8,0,0,1,null),true);
  assert.equal(contains(8.3,0,0,1,null),false);
  assert.equal(contains(8.3,0,0,1.22,null),true);
  assert.equal(contains(8.3,0,0),true);
  assert.equal(trunkPass(shape,0,0,0,1,view,light),2);
  assert.equal(trunkPass(shape,8.3,0,0,1,view,light),1);
  assert.equal(trunkPass(shape,8.3,0,0,1,view,null),0);
  assert.equal(contains(-10,0,0),false);
  assert.equal(contains(15,0,0),true);
  assert.equal(contains(15.1,0,0),false);
  assert.equal(contains(5,0,9.4),true);
  assert.equal(contains(-7.9,0,10),false);
  assert.equal(contains(0,0,-10),false);
  assert.equal(contains(0,-11,0,1,null),false);
  assert.equal(contains(0,-11,0,1.26,null),true);
  camera.planes=frustum(6,10).planes;
  assert.equal(trunkPlanes(camera),view);
  assert.equal(contains(10,0,0,1,null),true);
  assert.equal(contains(0,0,0),false);
});

test('ground tiles are drawn once, including gates, culling and quality changes', () => {
  class Point {
    fromBufferAttribute(pos,i) { return pos.data[i]; }
  }
  class Bounds {
    min = {x:Infinity,z:Infinity};
    max = {x:-Infinity,z:-Infinity};
    expandByPoint(p) {
      for (const k of ['x','z']) {
        this.min[k] = Math.min(this.min[k],p[k]);
        this.max[k] = Math.max(this.max[k],p[k]);
      }
    }
    expandByScalar() {}
  }
  const data = [];
  for (const z of [-14,-6,-2,2,11,16]) for (const x of [-18,-14,0,8,12,16]) data.push({x,z});
  const all = Array.from({length:5*5*6},(_,i)=>i);
  const surface = () => ({
    attributes:{position:{data,count:data.length}},
    index:{array:Uint16Array.from(all),setUsage(){},clearUpdateRanges(){},addUpdateRange(){}},
    count:all.length,
    setDrawRange(start,count) { assert.equal(start,0); this.count=count; }
  });
  const primary = surface(), ink = surface();
  const tiles = new GroundPatches(primary,6,Bounds,Point,1);
  tiles.glade = {geometry:ink,visible:false};
  const indices = geo => [...geo.index.array.slice(0,geo.count)];
  function check(mode,frustum,reference) {
    tiles.mode = mode;
    tiles.update(frustum);
    const cached = tiles.glade.visible ? indices(ink) : [];
    assert.deepEqual([...indices(primary),...cached].sort((a,b)=>a-b),reference);
    return cached.length;
  }
  const cached = check(1,null,all);
  assert.ok(cached>0 && cached<all.length);
  const withGate = check(2,null,all);
  assert.ok(withGate>0 && withGate<cached);
  assert.equal(check(0,null,all),0);
  assert.equal(check(2,{intersectsBox:box=>box.min.z>=11},all.slice(-30)),0);
  assert.equal(check(1,{intersectsBox:()=>false},[]),0);
  assert.equal(check(1,null,all),cached);

  // A coarse block must never share the distant margin with a visible
  // tile, including on maps smaller than the default block size.
  const coarse=new GroundPatches(surface(),6,Bounds,Point);
  assert.equal(coarse.tiles.length,9);
  const centre=coarse.tiles.find(t=>t.box.min.x===-14 && t.box.min.z===-6);
  assert.deepEqual(centre.box.max,{x:12,z:11});
  assert.equal(centre.indices.length,3*3*6);
  assert.deepEqual(coarse.tiles.flatMap(t=>Array.from(t.indices)).sort((a,b)=>a-b),all);
});

test('one-draw batches respect growth, pickup, relocated parents and unfiltered picking', () => {
  class Pose {
    constructor(x=0) { this.x=x; }
    clone() { return new Pose(this.x); }
    copy(other) { this.x=other.x; return this; }
    premultiply(m) { this.x+=m.x; return this; }
    equals(m) { return this.x===m.x; }
  }
  class Bounds {
    center={x:0,y:1,z:0};
    radius=.25;
    clone() { return new Bounds(); }
    copy(b) { this.center.x=b.center.x; this.radius=b.radius; return this; }
    applyMatrix4(m) { this.center.x+=m.x; return this; }
  }
  const source = {
    count:3, array:new Float32Array(48), version:0,
    clone() { return {...this,array:this.array.slice()}; }
  };
  source.array[12] = -20;
  source.array[28] = 4;
  source.array[44] = 10;
  const mesh = {
    matrixWorld:new Pose(), geometry:{boundingSphere:new Bounds()}, parent:{visible:true},
    visible:true, count:3, instanceMatrix:source, castShadow:true,
    addEventListener(type, cb) { if (type==='dispose') this.dispose=cb; },
    updateWorldMatrix() {},
    computeBoundingSphere() { this.boundingSphere = new Bounds(); },
    getMatrixAt(i, m) { m.x=this.instanceMatrix.array[i*16+12]; }
  };
  const filter = new ViewBatches(new Pose());
  const view = {planes:[],intersectsSphere:s=>Math.abs(s.center.x)<6+s.radius};
  const shadows = {intersectsSphere:s=>s.center.x>0};
  filter.track(mesh);
  const check = (frustum, light, expected) => {
    const original = source.array.slice(), count = mesh.count;
    filter.prepare(frustum,light);
    const drawn = mesh.visible ? Array.from({length:mesh.count},(_,i)=>mesh.instanceMatrix.array[i*16+12]) : [];
    assert.deepEqual(drawn,expected);
    filter.restore();
    assert.equal(mesh.visible,true);
    assert.equal(mesh.count,count);
    assert.equal(mesh.instanceMatrix,source);
    assert.deepEqual(source.array,original);
  };
  check(view,null,[4]);
  check(view,shadows,[4,10]);
  // Changing between the coast and land cameras changes the shared
  // geometry without touching the instance matrices or their parent.
  const original=mesh.geometry;
  mesh.geometry={boundingSphere:Object.assign(new Bounds(),{radius:5})};
  check(view,null,[4,10]);
  mesh.geometry=original;
  check(view,null,[4]);
  check(null,null,[-20,4,10]);
  source.array[12] = 1;
  source.version++;
  check(view,null,[1,4]);
  mesh.count=1;
  check(view,null,[1]);
  mesh.matrixWorld.x=40;
  check(view,null,[]);
  mesh.matrixWorld.x=-10;
  mesh.count=3;
  check(view,null,[4,10]);
  mesh.dispose();
  assert.equal(filter.groups.size,0);

  // At the port, a hidden tree can project a long shadow into the
  // driver camera. Only the shadow pass should draw those extra leaves.
  const frustum=half=>({planes:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(
    ([x,y,z])=>({normal:{x,y,z},constant:half}))});
  Object.defineProperty(Pose.prototype,"elements",{get(){
    return [1,0,0,0,0,1,0,0,0,0,1,0,this.x,0,0,1];
  }});
  const position={count:2,getX:()=>1.5,getY:i=>4*i,getZ:()=>0};
  mesh.geometry={attributes:{position},boundingSphere:new Bounds()};
  mesh.matrixWorld.x=0;
  source.array[12]=-20;
  source.array[28]=8.5;
  source.array[44]=.5;
  source.version++;
  filter.track(mesh,.48,true,true);
  const eye=frustum(6),sun=frustum(13);
  const saved=source.array.slice();
  for(let loop=0;loop<2;loop++) {
    const camera=loop?{occludesCab:p=>p.x<=1}:null;
    filter.prepare(eye,sun,camera);
    assert.equal(mesh.count,1-loop);
    assert.equal(mesh.visible,true);
    if(!loop) assert.equal(mesh.instanceMatrix.array[12],.5);
    mesh.onBeforeShadow();
    assert.equal(mesh.count,2-loop);
    assert.equal(mesh.instanceMatrix.array[(mesh.count-1)*16+12],8.5);
    mesh.onAfterShadow();
    assert.equal(mesh.count,1-loop);
    filter.restore();
    assert.equal(mesh.count,3);
    assert.equal(mesh.instanceMatrix,source);
    assert.deepEqual(source.array,saved);
  }
  check(eye,null,[.5]);
  mesh.dispose();
  assert.equal(filter.groups.size,0);
});

test("Indexed fence sectors trim hidden ends, retain light casters and restore full draw ranges",async()=>{
  const {BoundaryRanges}=await import("../src/js/quality.js");
  class Point {
    clone(){return new Point();}
    fromBufferAttribute(p,i){return p[i];}
  }
  class Box {
    min=new Point();
    a=0;b=4;
    clone(){return new Box();}
    makeEmpty(){this.a=Infinity;this.b=-Infinity;return this;}
    expandByPoint(p){this.a=Math.min(this.a,p);this.b=Math.max(this.b,p);}
    expandByScalar(){return this;}
  }
  const index=Array.from({length:4*192+21},(_,i)=>Math.floor(i/192));
  const geometry={attributes:{position:[0,1,2,3,4]},index:{array:index,count:index.length},boundingBox:new Box(),
    computeBoundingBox(){},setDrawRange(start,count){this.range=[start,count];}};
  const mesh={geometry,visible:true,castShadow:true};
  const sectors=new Map(),cut=new BoundaryRanges(sectors);
  const at=x=>({intersectsBox:b=>b.a<=x && b.b>=x});
  const frame=(eye,lamp,expected)=>{
    geometry.setDrawRange(0,Infinity);
    cut.before(eye,lamp);
    assert.deepEqual(mesh.visible?geometry.range:null,expected);
    assert.equal(geometry.index.array,index);
    cut.after();
    assert.deepEqual(geometry.range,[0,Infinity]);
    assert.ok(mesh.visible);
    assert.equal(cut.held.length,0);
  };
  sectors.set("test",{mesh,span:cut.index(mesh)});
  frame(at(2),null,[384,192]);
  frame(at(2),at(4),[384,405]);
  frame(at(8),at(4),[768,21]);
  frame(at(0),at(4),[0,Infinity]);
  frame(at(7),null,null);
  frame(null,null,[0,Infinity]);
  mesh.castShadow=false;
  frame(at(7),at(4),null);
  sectors.clear();
  frame(at(7),null,[0,Infinity]);
});

test("Zero range submissions prepare no material, including the empty half of a shadow batch",()=>{
  const calls=[];
  const renderer={renderBufferDirect(...args){assert.equal(this,renderer);calls.push(args);return 17;}};
  const original=renderer.renderBufferDirect;
  skipEmptyDraws(renderer);
  assert.equal(renderer.renderBufferDirect.unfiltered,original);
  const camera={},scene={},geometry={drawRange:{start:0,count:Infinity}},material={};
  const tree={isInstancedMesh:true,count:0};
  const draw=(mesh,group)=>renderer.renderBufferDirect(camera,scene,geometry,material,mesh,group);
  assert.equal(draw(tree,null),undefined);
  draw({}, {count:0});
  geometry.drawRange.count=0;
  draw({},null);
  geometry.drawRange.count=Infinity;
  geometry.isInstancedBufferGeometry=true;
  geometry.instanceCount=0;
  draw({},null);
  assert.equal(calls.length,0);
  geometry.instanceCount=1;
  tree.count=4; // after onBeforeShadow
  const group={count:6};
  assert.equal(draw(tree,group),17);
  assert.deepEqual(calls[0],[camera,scene,geometry,material,tree,group]);
  tree.count=0; // after onAfterShadow
  draw(tree,null);
  assert.equal(draw({count:0},null),17); // unrelated field on a non-instanced mesh
  assert.equal(calls.length,2);
});
