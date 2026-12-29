import test from 'node:test';
import assert from 'node:assert/strict';
import { AutoResolution, terrainNoise } from '../src/js/quality.js';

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
