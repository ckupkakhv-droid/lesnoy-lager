import assert from 'node:assert/strict';
import test from 'node:test';
import {readKeys,pinchDirection} from '../src/js/controls.js';
import {Wayfinder} from '../src/js/wayfinding.js';

test('movement is normalized, independent of keyboard layout and shared between equivalent keys',()=>{
  const keys=new Set(['KeyW','ArrowUp']);
  assert.deepEqual(readKeys(keys),{x:0,y:1});
  keys.delete('KeyW');
  assert.equal(readKeys(keys).y,1);
  keys.add('KeyD');
  const {x,y}=readKeys(keys);
  assert.ok(x>0 && y>0 && Math.abs(Math.hypot(x,y)-1)<1e-8);
  keys.add('ArrowDown');
  keys.add('KeyA');
  assert.deepEqual(readKeys(keys),{x:0,y:0});
  assert.deepEqual(readKeys(new Set(['ArrowLeft'])),{x:-1,y:0});
  assert.deepEqual(readKeys(new Set(['KeyS'])),{x:0,y:-1});
});

test('two camera levels require a deliberate finger movement',()=>{
  assert.equal(pinchDirection(0,200),null);
  assert.equal(pinchDirection(180,191),null);
  assert.equal(pinchDirection(180,169),null);
  assert.equal(pinchDirection(500,530),null);
  assert.equal(pinchDirection(200,158),true);
  assert.equal(pinchDirection(150,207),false);
});

test('a pointer hits the displayed marker after HUD avoidance, never the hidden one',()=>{
  const marker=new Wayfinder({setAttribute(){},classList:{add(){},remove(){}},style:{},dataset:{}});
  assert.equal(marker.hit(0,0),null);
  const goal={x:4,z:21,kind:'pad'};
  Object.assign(marker,{x:200,y:1278,hx:175,hy:270,active:true,kind:'pad',goal});
  marker.draw({w:390,h:844,panels:[],placed:[]});
  assert.equal(marker.key,'edge');
  const hit=marker.hit(marker.pinX+20,marker.pinY+2);
  assert.deepEqual(hit,goal);
  assert.equal(marker.hit(marker.pinX+32,marker.pinY),null);
  goal.z+=40;
  assert.equal(hit.z,21);
  marker.hide();
  assert.equal(marker.hit(marker.pinX,marker.pinY),null);
});
