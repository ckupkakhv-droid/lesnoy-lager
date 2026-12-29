import test from 'node:test';
import assert from 'node:assert/strict';
import {railTravelFraction} from '../src/js/station.js';

test('a corner inside the locomotive permits an exit but blocks a step deeper in', () => {
  const engine = {visible:true, position:{x:-57.1933411122902,z:-29.4},rotation:{y:-Math.PI/2}};
  const step = (x,z) => railTravelFraction(engine,1.11,1.6,-55.63,-28.46,x,z,1);
  assert.equal(step(-55.69,-28.45),0);
  assert.equal(step(-55.63,-28.4),1);
  assert.equal(step(-55.63,-27.75),1);
});

test('swept segments clip against a rotated carriage and respect earlier collisions', () => {
  const angle = -Math.PI * .54;
  const wagon = {visible:true,position:{x:0,z:0},rotation:{y:angle}};
  const step = (from,to,allowed) => railTravelFraction(wagon,1,1.5,
    from*Math.cos(angle),-from*Math.sin(angle),to*Math.cos(angle),-to*Math.sin(angle),allowed);
  for (const sign of [-1,1]) {
    const safe = step(2*sign,-2*sign,1);
    assert.ok(safe > .22 && safe < .25);
    assert.equal(step(2*sign,-2*sign,.1),.1);
    assert.equal(step(2*sign,3*sign,1),1);
  }
  wagon.visible=false;
  assert.equal(step(2,-2,1),1);
});
