import test from 'node:test';
import assert from 'node:assert/strict';
import { excerpts, LetterPlayer } from '../src/js/narration.js';
import { letters } from '../src/js/campaign.js';

function setup() {
  const events = [], sources = [], reads = [];
  const mixer = {
    sound: true, music: true, musicLevel: 50, soundLevel: 70, fxBus: {},
    musicBus: { gain: { setTargetAtTime: value => events.push(['duck', value]) } },
    setVolumes(s, m) { events.push(['restore', s, m]); },
    ctx: {
      resume() {},
      createBufferSource() {
        const node = {
          connect(bus) { assert.equal(bus, mixer.fxBus); },
          disconnect() {},
          start() { events.push('start'); },
          stop() { events.push('stop'); }
        };
        sources.push(node);
        return node;
      }
    }
  };
  const player = new LetterPlayer((ctx, file, signal) =>
    new Promise((ok, fail) => reads.push({file, signal, ok, fail})));
  const play = index => player.start(index, mixer, s => events.push(s));
  return {mixer, events, sources, reads, player, play};
}

test('closing a page during load cancels the request and ignores a late decode', async () => {
  assert.equal(excerpts.length, letters.length);
  const {events, sources, reads, player, play} = setup();
  const old = play(0);
  player.stop();
  assert.ok(reads[0].signal.aborted);
  const current = play(10);
  assert.match(reads[1].file,/11\.mp3$/);
  reads[0].ok({duration:2});
  await old;
  assert.equal(sources.length, 0);
  reads[1].ok({duration:3});
  await current;
  assert.deepEqual(events, ['loading','idle','loading','start',['duck',.15],'playing']);
  sources[0].onended();
  assert.deepEqual(events.slice(-3), ['stop',['restore',70,50],'idle']);
  player.stop();
  assert.equal(events.filter(x => x==='stop').length,1);
});

test('one recording at a time, no voice while muted, and a recoverable missing file', async () => {
  const {events, sources, reads, mixer, play, player} = setup();
  mixer.soundLevel = 0;
  await play(1);
  assert.equal(reads.length,0);
  mixer.soundLevel = 70;
  mixer.music = false;
  const bad = play(1);
  reads[0].fail(Error('offline'));
  await bad;
  assert.equal(events.at(-1),'failed');
  const first = play(1);
  reads[1].ok({duration:4});
  await first;
  assert.deepEqual(events.at(-2),['duck',0]);
  const lateEnd = sources[0].onended;
  const next = play(2);
  assert.equal(sources[0].onended,null);
  reads[2].ok({duration:4});
  await next;
  lateEnd();
  assert.equal(events.at(-1),'playing');
  player.stop();
  assert.equal(events.at(-1),'idle');
});
