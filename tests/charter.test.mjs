import {test} from "node:test";
import assert from "node:assert/strict";
import {charterRecord,voyageRestore,joinExpedition,expeditionStage,saleAtSea,dollarLimit} from "../src/js/voyage.js";
import {goal} from "../src/js/expedition.js";
import {shipPennant} from "../src/js/shipyard.js";

function charterGame() {
  const port={open:true,ship:{phase:"moored"},done:7,largest:5000,shipped:6844,gross:70000,dollars:16590,works172:{level:3}};
  const g={coins:0,heroKind:"goblin",world:{hero:{x:108,z:-206}},campJournal:{stamped:10},
    port160:port,mine184:{cash:6690,phase:1,haul:{store:{iron:0}}}};
  g.expedition=voyageRestore({started:true,kits:{tractor:2}},g.campJournal,port);
  return g;
}
function pay(g) {
  const p=g.port160;
  p.ship={phase:"sailing",elapsed:80};
  p.order={qty:10000,state:"sailing",terms:"harbor"};
  return saleAtSea(g,p,p.order,10000);
}
const receipt={trips:8,logs:16844,dollars:43590,captain:"goblin",opened:false};

test("Only the completed full-hold sale stamps a charter, which never pays or changes on repeat voyages",()=>{
  const g=charterGame(),p=g.port160;
  assert.equal(g.expedition.charter,null);
  assert.equal(expeditionStage(g),14);
  g.mine184.cash=dollarLimit-26999;
  assert.equal(pay(g),false);
  assert.equal(g.expedition.charter,null);
  assert.equal(p.done,7);
  g.mine184.cash=6690;
  const order=p.order;
  assert.ok(saleAtSea(g,p,order,10000));
  assert.ok(!saleAtSea(g,p,order,10000));
  assert.deepEqual(g.expedition.charter,receipt);
  assert.equal(expeditionStage(g),15);
  const choose=()=>goal(g,{},rus=>rus).action;
  assert.equal(choose(),"charter");
  g.expedition.charter.opened=true;
  assert.equal(choose(),"tab-ships");
  g.heroKind="forester";
  assert.ok(pay(g));
  g.expedition=voyageRestore(g.expedition,g.campJournal,p,g.heroKind);
  assert.deepEqual(g.expedition.charter,{...receipt,opened:true});
  assert.equal(p.done,9);
  assert.equal(g.mine184.cash,60690);
  assert.equal(g.coins,280000);
  assert.equal(choose(),"tab-ships");
});

test("Existing captains get a read-only receipt on restore. A torn or early record cannot fabricate a payment",()=>{
  const g=charterGame(),p=g.port160,j=g.campJournal;
  assert.equal(charterRecord(receipt,p),null);
  assert.ok(pay(g));
  assert.equal(voyageRestore({started:false,charter:receipt},j,p).charter,null);
  const money=g.mine184.cash;
  const state=voyageRestore({started:true},j,p,g.heroKind);
  assert.deepEqual(state.charter,receipt);
  g.expedition=voyageRestore({},j,p);
  assert.ok(joinExpedition(g));
  assert.deepEqual(g.expedition.charter,receipt);
  assert.equal(g.mine184.cash,money);
  assert.equal(p.done,8);
  for(const [field,invalid] of Object.entries({logs:[9999,"16844",NaN,16845,Infinity],dollars:[26999,43591,0,30000.4],trips:[0,9,1.5,-1]})) {
    for(const bad of invalid) assert.deepEqual(charterRecord({...receipt,opened:true,[field]:bad},p,"goblin"),receipt);
  }
  for(const extra of [{done:0},{open:false},{largest:5000},{shipped:9999},{dollars:26999},{dollars:undefined}])
    assert.equal(charterRecord(receipt,{...p,...extra}),null);
  assert.deepEqual(charterRecord({...receipt,captain:"unexpected",opened:"yes"},p),{...receipt,captain:"forester"});
});

test("A sewn swallowtail remains watertight across its cuts while its colors change in place",()=>{
  class Batch {
    ps=[];cs=[];
    tint={set:hex=>({toArray:(a,k)=>a.set([parseInt(hex.slice(1),16),0,0],k)})};
    face(a,b,c,color) {
      this.ps.push(...a,...b,...c);
      for(let i=0;i<3;i++) this.cs.push(parseInt(color.slice(1),16),0,0);
    }
    quad(a,b,c,d,col) {this.face(a,b,c,col);this.face(a,c,d,col);}
    mesh() {
      const position={array:new Float32Array(this.ps),count:this.ps.length/3,
        setY(i,y){this.array[3*i+1]=y;},setZ(i,z){this.array[3*i+2]=z;}};
      return {position:{},geometry:{attributes:{position,color:{array:new Float32Array(this.cs)}}}};
    }
  }
  const {mesh,paint}=shipPennant(Batch);
  const {position,color}=mesh.geometry.attributes;
  const points=position.array,colors=color.array,plain=colors.slice();
  function vertices() {
    const edges=new Map(),signs=new Set(),base=new Set();
    const pt=k=>points.slice(k,k+3).join(",");
    for(let j=0;j<points.length;j+=9) {
      const area=(points[j+3]-points[j])*(points[j+7]-points[j+1])-(points[j+6]-points[j])*(points[j+4]-points[j+1]);
      assert.ok(Math.abs(area)>.002);
      signs.add(Math.sign(area));
      for(let i=0;i<3;i++) {
        const a=j+i*3,b=j+(i+1)%3*3;
        if(!points[a]) base.add(pt(a));
        const key=[pt(a),pt(b)].sort().join("|");
        edges.set(key,(edges.get(key)||0)+1);
      }
    }
    assert.equal(signs.size,1);
    assert.equal([...edges.values()].filter(n=>n===1).length,18);
    assert.ok([...edges.values()].every(n=>n<=2));
    return base;
  }
  const mast=vertices();
  for(const t of [0,1.2,21,601.213]) {
    paint(t,true);
    assert.deepEqual(vertices(),mast);
    assert.notDeepEqual(colors,plain);
    assert.equal(position.array,points);
    assert.equal(color.array,colors);
  }
  paint(0,false);
  assert.deepEqual(colors,plain);
});
