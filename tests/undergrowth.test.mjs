import {test} from "node:test";
import assert from "node:assert/strict";
import {makeShade} from "../src/js/hunt/shade.js";
import {forestMesh,fallen,cabinWall,spray,finish} from "../src/js/hunt/riverside.js";

function grove(){
  const shade=makeShade({shadeMap(data,width,depth){
    return {data,width,depth,dispose(){this.released=true;}};
  }});
  const {data,width,depth}=shade.map;
  assert.equal(data.byteLength,width*depth);
  assert.ok(data.byteLength<=96*1024);
  return shade;
}

test("Ground contact is stable, survives overlapping casters and never leaks onto the opposite bank",()=>{
  const shade=grove(),{data,width,depth}=shade.map;
  const at=(x,z)=>data[Math.floor((z+20)*8)*width+Math.floor((x+12)*8)];
  shade.mark(-1,-1.77,2,.58,.76,.08);
  const start=at(-1,-1.77);
  assert.ok(start>161 && start<=194);
  assert.ok(at(-1,-.87)===0 && at(-.16,-1.77)>0);
  shade.mark(-1,-1.77,1,.44,.72);
  assert.ok(at(-1,-1.77)>start);
  shade.tree(6,8,1.6);
  assert.ok(at(6,8)>158 && at(3,5.45)>30);
  const previous=data.slice();
  shade.tree(-179,0,1);shade.tree(8,76,2);
  assert.deepEqual(data,previous);
  shade.mark(12,-20,2,2,.94);
  assert.ok(data[width+width-2]>192);
  for(let x=0;x<width;x++) assert.equal(data[x]+data[width*(depth-1)+x],0);
  for(let z=0;z<depth;z++) assert.equal(data[width*z]+data[width*(z+1)-1],0);
  shade.dispose();assert.equal(shade.map.released,true);
});

function timber(winter){
  const b={
    shade:grove(),ps:[],
    face(a,c,d){this.ps.push(...a,...c,...d);},
    quad(a,c,d,e){this.face(a,c,d);this.face(a,d,e);},
    mesh(){return {material:{},geometry:{
      attributes:{position:{count:b.ps.length/3}},
      setAttribute(key,v){this.attributes[key]=v;}
    }};}
  };
  const tagged=[];
  const mark=(k,z,u=0,v=0)=>{
    assert.ok(k<b.ps.length/3 && !tagged[k]);
    assert.ok([u,v,z].every(n=>Number.isFinite(n) && n>=0 && n<=1));
    tagged[k]={u,v,z};
  };
  const api={rod(){},forestUV(){return {setZ:mark,setXYZ:(k,u,v,z)=>mark(k,z,u,v)};}};
  const a=[0,0,0],c=[0,1,0],d=[1,1,0],e=[1,0,0];
  b.face(a,c,d);
  spray(b,a,c,d,e,"#77995e",1,winter);
  fallen(b,0,-1.77,2.45,.29,.05,winter,api);
  cabinWall(b,-2.14,-16.3);
  const start=b.ps.length/3;
  b.quad(a,c,d,e);finish(b,start,.16);
  forestMesh(b,"test",api,{});
  assert.ok(b.ps.every(Number.isFinite));
  assert.equal(tagged.length,b.ps.length/3);
  assert.ok(!tagged[0]);
  assert.ok(tagged[3].v>.75 && tagged[3].v<tagged[5].v);
  assert.equal(tagged[3].z,winter?.81:.705);
  assert.ok(tagged.some(x=>x?.z===1 && x.v<.25));
  assert.ok(tagged.some(x=>x?.z===.5 && x.v>.25 && x.v<.75));
  assert.equal(tagged.at(-1).z,.16);
  for(let i=0;i<tagged.length;i+=3) {
    assert.equal(tagged[i]?.z,tagged[i+1]?.z);
    assert.equal(tagged[i]?.z,tagged[i+2]?.z);
  }
}
test("End grain, foliage and glass share one forest batch without bleeding between triangles",()=>{
  timber(false);timber(true);
});
