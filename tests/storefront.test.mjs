import test from "node:test";
import assert from "node:assert/strict";
import {doorState, doorTravel, updateDoor, approach, loadingBay,
  ivoryDials, setDials, seasonedBoards, slideDepth} from "../src/js/storefront.js";

test("Loading starts for heroes, buyers and assistants only when someone reaches the deck",()=>{
  const deck={x:-1.2,z:-4}, camp={x:0,z:1.6}, game={world:{hero:camp},customers:[],workers:{list:[]}};
  assert.equal(approach(game,deck),false);
  game.customers.push({x:-1.22,z:-4.44});
  assert.equal(approach(game,deck),true);
  game.customers[0].z=-6.01;
  assert.equal(approach(game,deck),false);
  game.workers.list.push({...deck});
  assert.equal(approach(game,deck),true);
  game.workers.list.length=0;
  game.world.hero=deck;
  assert.equal(approach(game,deck),true);
});

test("Door lingers after a pickup, reverses in place, and respects reduced motion and bounded deltas",()=>{
  for(const dt of [.008,1/60,.04,.11,.25]){
    const state=doorState(), uniform=state.travel;
    let last=0;
    for(let i=0;i<Math.ceil(.76/dt);i++){
      updateDoor(state,dt,true,false);
      assert.ok(state.open>=last && state.open<=1);
      last=state.open;
    }
    assert.equal(uniform.value,doorTravel);
    updateDoor(state,.25,false,false);
    updateDoor(state,.25,false,false);
    assert.equal(uniform.value,doorTravel);
    updateDoor(state,.17,false,false);
    const mid=uniform.value;
    assert.ok(mid>0 && mid<doorTravel);
    updateDoor(state,.01,true,false);
    assert.ok(uniform.value>mid && uniform.value<doorTravel);
    for(let i=0;i<Math.ceil(2/dt);i++) updateDoor(state,dt,false,false);
    assert.equal(uniform.value,0);
    updateDoor(state,6,true,false);
    assert.ok(state.fraction<.5);
    updateDoor(state,0,true,true);
    assert.equal(uniform.value,doorTravel);
    for(let i=0;i<4;i++) updateDoor(state,.25,false,true);
    assert.equal(uniform.value,0);
  }
});

test("Both gables, pulley and the oak racks have solid faces, and the leaf clears the entrance",()=>{
  for(const loft of [false,true]){
    let left=Infinity,right=-Infinity,high=-Infinity,faces=0,glass=0,tag;
    const set=(type,axis,center)=>{
      assert.ok([0,2,3,4,6,8,11].includes(type));
      assert.ok([0,1,2].includes(axis));
      assert.ok(center==null || Number.isFinite(center));
      tag=type;
    };
    const point=(x,y,z)=>{
      assert.ok([x,y,z].every(Number.isFinite));
      if(tag>=8){left=Math.min(left,z);right=Math.max(right,z);}
      high=Math.max(high,y);
    };
    const batch={
      box(x,y,z,w,h,d,c){
        assert.match(c,/^#[a-f\d]{6}$/i);
        assert.ok(w>0 && h>0 && d>0);
        point(x-w/2,y-h/2,z-d/2);point(x+w/2,y+h/2,z+d/2);
        faces+=12;
        if(tag===4) glass++;
      },
      quad(a,b,c,d,col){this.face(a,b,c,col);this.face(a,c,d,col);},
      face(a,b,c,col) {
        assert.match(col,/^#[a-f\d]{6}$/i);
        point(...a);point(...b);point(...c);
        const [u,v,w]=b.map((p,i)=>p-a[i]), [x,y,z]=c.map((p,i)=>p-a[i]);
        assert.ok(Math.hypot(v*z-w*y,w*x-u*z,u*y-v*x)>1e-8);
        faces++;
      }
    };
    const extension=loadingBay(batch,set,1.628,loft);
    assert.equal(!!extension,loft);
    const before=faces;
    extension?.();
    if(loft) assert.ok(faces>before);
    assert.ok(faces>1000 && faces<(loft ? 5000:3200));
    assert.ok(high>(loft ? 3.62:2.55) && high<(loft ? 3.78:2.72));
    assert.ok(left<-.62 && right>.55 && left-doorTravel> -2 && right-doorTravel<-.63);
    assert.equal(glass,loft ? 3 : 1);
  }
});

test("Colour and depth passes slide the same leaf and a failed tile leaves the grain fallback",()=>{
  const travel=doorState().travel;
  const grain={tile:{value:{}},ready:{value:0}}, light={value:{}};
  const real=seasonedBoards({material:{}},grain,light,travel).material;
  const shadow=slideDepth({},travel);
  for (const material of [real,shadow]){
    const s={uniforms:{},vertexShader:"#include <begin_vertex>",fragmentShader:"#include <color_fragment>\n#include <opaque_fragment>"};
    material.onBeforeCompile(s);
    assert.equal(s.uniforms.leafTravel,travel);
    assert.match(s.vertexShader,/transformed\.z-=.*leafTravel/);
    if(material===real){
      assert.equal(s.uniforms.dusk,light);
      assert.equal(s.uniforms.plankReady,grain.ready);
      assert.equal(s.uniforms.plankTile,grain.tile);
      assert.match(s.fragmentShader,/mix\(etch.*plankReady/);
    }
  }
});

test("Receipt wheels read from the clerk's side, skip repeated updates and cannot wrap a large receipt",()=>{
  const cs=[1,2,3],positions=[];
  const batch={cs,box(){cs.push(99);},quad(a,b,c,d){
    positions.push(a[0]+b[0]+c[0]+d[0]);
    for(let i=0;i<18;i++) cs.push(0);
  }};
  const offset=ivoryDials(batch,0,0,0);
  assert.equal(positions.length,28);
  assert.ok(positions[0]>positions[7] && positions[7]>positions[14]);
  const colors={array:new Float32Array([...cs,42]),writes:0,clearUpdateRanges(){},addUpdateRange(i,n){
    this.writes++;assert.equal(i,offset);assert.equal(n,28*18);
  }};
  const read=()=>Array.from({length:4},(_,i)=>{
    let m=0;
    for(let j=0;j<7;j++) if(colors.array[offset+(7*i+j)*18]<.1) m|=1<<j;
    return m;
  });
  const till={offset,colors};
  for(const [sum,mask] of [[0,[63,63,63,63]],[15,[63,63,6,109]],[2987,[91,111,127,7]],
    [3465,[79,102,125,109]],[10000,[64,64,64,64]],[NaN,[63,63,63,63]]]){
    setDials(till,sum);
    const writes=colors.writes;
    setDials(till,sum);
    assert.equal(colors.writes,writes);
    assert.deepEqual(read(),mask);
    assert.equal(colors.array.at(-1),42);
    assert.equal(colors.array[offset-1],99);
  }
});
