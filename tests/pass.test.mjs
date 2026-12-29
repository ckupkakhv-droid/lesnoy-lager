import {test} from 'node:test';
import assert from 'node:assert/strict';
import {passCamera,passGround,viewInput,posePick} from '../src/js/pass.js';

test('Manual input follows the camera, retaining its magnitude and diagonal angle',()=>{
  const move={x:.25,y:.42};
  assert.equal(viewInput(move,0),move);
  assert.deepEqual(move,{x:.25,y:.42});
  for(const yaw of [-1.4,-.03,.32,1,1.56,Math.PI]) {
    const {x,y}=viewInput(move,yaw);
    assert.ok(Math.abs(Math.hypot(x,y)-Math.hypot(move.x,move.y))<1e-10);
    const undo=viewInput({x,y},-yaw);
    assert.ok(Math.hypot(undo.x-move.x,undo.y-move.y)<1e-10);
  }
  assert.ok(viewInput({x:0,y:1},1.56).x<-.99);
  assert.ok(viewInput({x:1,y:0},1.56).y>.99);
});

test('Stone Pass turns smoothly and the centre ray clears the support beams on all zoom levels',()=>{
  assert.equal(passCamera(-34,-95,false,1,0,1),null);
  assert.equal(passGround(-37,-95),0);
  for(const aspect of [320/844,390/844,1,844/390]) {
    for(const survey of [0,1]) for(const zoom of [.58,1,1.45]) {
      let yaw=0;
      for(let x=-43.01;x>=-58.49;x-=.05) {
        const c=passCamera(x,-94.69,aspect<=1,aspect,survey,zoom);
        assert.ok(c.weight>=0 && c.weight<=1 && Math.abs(yaw-c.yaw)<.02);
        yaw=c.yaw;
        if(x> -55.5) continue;
        assert.ok(Math.abs(c.yaw-Math.PI/2)<.02);
        assert.ok(c.lookY>=.85 && c.lookY<1.2 && c.distance>4);
        const pitch=c.pitch*Math.PI/180;
        for(const support of [-56.8,-54.1]) {
          const span=(support-c.x)/Math.sin(c.yaw);
          if(span<=0 || span>=c.distance*Math.cos(pitch)) continue;
          assert.ok(Math.abs(c.z+Math.cos(c.yaw)*span+95)<.82);
          assert.ok(c.lookY+span*Math.tan(pitch)<2.42);
          assert.ok(passGround(x,-94.69)>.03);
        }
      }
    }
  }
});

test('The mining pick releases on movement and stays hidden with reduced motion',()=>{
  const pick={visible:true};
  const swing={};
  const view={swing,pick};
  posePick(view,{char:{}},{speed:0},.2,true);
  assert.equal(pick.visible,false);
  assert.equal(view.swing,swing);
  posePick(view,{char:{}},{speed:1.6},.3,false);
  assert.equal(view.swing,null);
  assert.equal(pick.visible,false);
  view.swing={};
  posePick(view,{char:{}},{speed:0},.81,false);
  assert.equal(view.swing,null);
});
