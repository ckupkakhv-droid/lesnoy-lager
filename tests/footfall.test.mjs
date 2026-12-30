import test from "node:test";
import assert from "node:assert/strict";
import {terrainNoise} from "../src/js/quality.js";
import {bankEdge,Walker,footfalls} from "../src/js/hunt/footfall.js";

const noise=terrainNoise(class {constructor(bytes){this.bytes=bytes;}}).bytes;
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} differs from ${b}`);

test("The same bank winds through all four habitats and widens on the floodplain",()=>{
  assert.ok(bankEdge(noise,-3.95,3.3,0)<-.14);
  assert.ok(bankEdge(noise,4,3,1)>.14);
  for(const zone of [0,1,2,3]) {
    assert.ok(bankEdge(noise,0,1,zone)>2.5);
    assert.ok(bankEdge(noise,0,-11.9,zone)<0);
    close(bankEdge(noise,-3.95,3.3,zone),bankEdge(noise,-3.95,3.3,0)-(zone===1?.14:0));
  }
  close(bankEdge(noise,4,3,0)-bankEdge(noise,4,3,1),1.52);
});

test("Stride and alternating soles are independent of frame rate, even across a long frame",()=>{
  for(const dog of [false,true]) {
    const move=fps=>{
      const feet=new Walker(dog),marks=[];
      for(let i=0;i<=fps*4;i++) feet.follow({x:i*2/fps,z:i*1.5/fps},1/fps,(...mark)=>marks.push(mark));
      return marks;
    };
    const reference=move(60);
    assert.equal(reference.length,dog?24:17);
    for(const fps of [2,10,30]) {
      const actual=move(fps);
      assert.equal(actual.length,reference.length);
      actual.forEach(([x,z,ux,uz,side,paw],i)=>{
        assert.equal(paw,dog);
        assert.equal(side,i%2?-1:1);
        close(x,reference[i][0]);close(z,reference[i][1]);
        close(ux,.8);close(uz,.6);
        close(.6*x-.8*z,side*(dog?.087:.124));
        if(i) close(.8*(x-actual[i-1][0])+.6*(z-actual[i-1][1]),dog?.414:.583);
      });
    }
  }
});

test("A teleport, a hidden dog and a stationary companion leave no connecting marks",()=>{
  const feet=new Walker(true),marks=[];
  for(const p of [{x:0,z:0},{x:0,z:3},null,{x:1,z:3},{x:1,z:3.3,show:false},
    {x:2,z:4},{x:2,z:4},{x:NaN,z:4},{x:3,z:4},{x:3,z:4.3}])
    feet.follow(p,1/30,(...mark)=>marks.push(mark));
  assert.equal(marks.length,1);
  close(marks[0][0],3+.087);
});

function sceneFixture(level="low") {
  class Geometry {
    attributes={};
    setAttribute(key,attr){this.attributes[key]=attr;}
    setDrawRange(start,count){this.drawRange={start,count};}
  }
  class Attribute {
    constructor(n,size) {this.array=new Float32Array(n);this.itemSize=size;}
    setXY(i,...args){this.array.set(args,i*this.itemSize);}
    setXYZ(i,...args){this.setXY(i,...args);}
  }
  const sounds=[],requests=[];
  const audio={buf:new Set(["water_step","snow_step"]),library:{want:key=>requests.push(key)},play:(...args)=>sounds.push(args)};
  const scene={add(item){this.mesh=item;}};
  const steps=footfalls(scene,{Geometry,Attribute,audio,
    Shader:class {constructor(o){Object.assign(this,o);}},
    Mesh:class {constructor(g,m){this.geometry=g;this.material=m;}}
  },{level,campGround238:{districts:{districtNoise:{value:{image:{data:noise}}}}}});
  const {mesh}=scene;
  function walk(r,dx,dz,n=1){
    for(let i=0;i<n;i++){
      r.elapsed+=.26;
      r.hero.x+=dx;r.hero.z+=dz;
      steps.tick(r,.26);steps.display(r);
    }
  }
  return {steps,mesh,geo:mesh.geometry,sounds,requests,walk,audio};
}

test("One shared mesh keeps bounded history, fades with game time and clears at the next fork",()=>{
  for(const [level,size] of [["lite",28],["low",28],["high",44]]) {
    const {mesh,steps,geo,walk,requests}=sceneFixture(level);
    const run={elapsed:0,hero:{x:0,z:0},dog:{x:1,z:0},def:{biome:3}};
    steps.reset(run);
    assert.deepEqual(requests,["snow_step"]);
    run.dog.z+=.3;walk(run,0,.4);
    assert.equal(geo.drawRange.count,12);
    const data=geo.attributes.tread.array;
    assert.equal(data[0],0);
    assert.equal(data[18],1);
    walk(run,0,.48,180);
    assert.equal(data.length,size*18);
    assert.equal(geo.drawRange.count,size*6);
    assert.ok(mesh.visible);
    steps.display(run);
    assert.ok(mesh.visible);
    run.elapsed+=12.1;steps.display(run);
    assert.ok(!mesh.visible);
    const other={elapsed:0,hero:{x:2,z:1},def:{biome:0}};
    steps.tick(other,.025);steps.display(other);
    assert.equal(geo.drawRange.count,0);
    assert.equal(mesh.material.uniforms.winter.value,0);
  }
});

test("Water makes a short wake, calm mode suppresses it, missing snow audio falls back to grass",()=>{
  for(const calm of [false,true]){
    const {mesh,steps,walk,geo,audio,requests,sounds}=sceneFixture();
    const run={def:{biome:1},elapsed:0,hero:{x:-4.08,z:3},calm};
    steps.reset(run);
    walk(run,0,.34);
    assert.equal(sounds[0][0],"water_step");
    assert.equal(geo.drawRange.count,calm?0:6);
    assert.equal(mesh.visible,!calm);
    if(!calm) assert.equal(geo.attributes.tread.array[0],2);
    run.elapsed+=.9;steps.display(run);
    assert.ok(!mesh.visible);
    run.def.biome=3;run.hero={x:0,z:0};
    steps.reset(run);walk(run,0,.4);
    run.quiet=true;walk(run,0,.6);
    assert.equal(sounds[1][0],"snow_step");
    assert.equal(sounds[2][0],"snow_step");
    assert.ok(sounds[2][1].vol<sounds[1][1].vol*.51);
    audio.buf.clear();walk(run,0,.6);
    assert.match(sounds[3][0],/^footstep_grass_/);
    assert.deepEqual(requests,["water_step","snow_step","snow_step"]);
  }
});
