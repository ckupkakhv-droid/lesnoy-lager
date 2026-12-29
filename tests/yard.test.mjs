import test from 'node:test';
import assert from 'node:assert/strict';
import {SiteQueue} from '../src/js/yard.js';

test('spare time warms a single future site, removing jobs completed during play',()=>{
  const ready=[], calls=[];
  const queue=new SiteQueue(id=>ready.push(id),fn=>calls.push(fn));
  const pad={id:'saw_out'};
  const deliver=ms=>calls.shift()({timeRemaining:()=>ms});
  queue.add('workbench');
  queue.add('workbench');
  queue.add('sawmill');
  queue.add(pad);
  assert.equal(calls.length,1);
  deliver(1);
  assert.deepEqual(ready,[]);
  assert.equal(calls.length,1);
  deliver(12);
  assert.deepEqual(ready,['workbench']);
  queue.take('sawmill');
  deliver(12);
  assert.deepEqual(ready,['workbench',pad]);
  assert.equal(calls.length,0);
  assert.equal(queue.pending.size,0);
  queue.add('charcoal');
  queue.take('charcoal');
  deliver(10);
  assert.equal(calls.length,0);
});

test('browsers without idle callbacks retain no background queue',()=>{
  const queue=new SiteQueue(()=>assert.fail(),null);
  queue.add('sawmill');
  assert.equal(queue.pending.size,0);
  assert.equal(queue.waiting,false);
});
