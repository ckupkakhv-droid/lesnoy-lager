import test from 'node:test';
import assert from 'node:assert/strict';
import { chapters, letters, chapterState, restoredIndex, grantChapter, firstDelivery, collectOpeningLogs, remainingSales, campaignCue, openingCopy } from '../src/js/campaign.js';
import { sunlight, WoodlandFX } from '../src/js/woodland.js';

const actions = Object.fromEntries(chapters.flatMap(ch => ch.tasks.map(key => [key, {}])));
actions.market.total = 10;
actions.tours.total = 3;
actions.benches.total = 2;
actions.joinery.total = 5;
actions.ranger.total = 2;
const read = (g, key) => g.counts[key] || 0;
const record = () => ({ trains: 8, tours: 3, exports: 2 });
const grant = (g, i) => grantChapter(g, i, actions, read, record);
const newGame = () => ({campJournal: {stamped: 0}, counts: {}, coins: 0});

test('ten chapters, thirty unique objectives and bilingual letters through the epilogue', () => {
  assert.equal(chapters.length, 10);
  assert.equal(Object.keys(actions).length, 30);
  assert.equal(letters.length, chapters.length + 1);
  for (const [ru, en] of letters) {
    assert.match(ru, /[а-я]/i);
    assert.ok(en.length > 30 && !/[а-я]/i.test(en));
  }
});

test('out-of-order, incomplete, duplicate, and post-finale claims cannot pay', () => {
  let game = newGame(), expected = 0;
  for (const [i,chapter] of chapters.entries()) {
    assert.equal(grant(game, i+1), false);
    for (const key of chapter.tasks) {
      assert.equal(chapterState(game, chapters, actions, read).next, key);
      game.counts[key] = (actions[key].total || 1) - 1;
      assert.equal(grant(game, i), false);
      game.counts[key]++;
    }
    assert.equal(grant(game, i), true);
    assert.equal(grant(game, i), false);
    expected += chapter.reward;
    assert.equal(game.coins, expected);
    game = JSON.parse(JSON.stringify(game));
    assert.equal(restoredIndex(game.campJournal), i+1);
  }
  assert.equal(grant(game, chapters.length), false);
  assert.deepEqual(game.campJournal.keepsake, record());
  assert.equal(chapterState(game, chapters, actions, read), null);
});

test('missing pages in old journals migrate once and outliers are bounded', () => {
  assert.equal(restoredIndex(null), 0);
  assert.equal(restoredIndex({stamped:-3}), 0);
  assert.equal(restoredIndex({stamped:6}), 7);
  assert.equal(restoredIndex({stamped:7}), 9);
  assert.equal(restoredIndex({stamped:8, settlementPage:true}), 9);
  assert.equal(restoredIndex({stamped:8, settlementPage:true, freightPage:true}), 8);
  assert.equal(restoredIndex({stamped:300}), 10);
});

test('first delivery follows the bench cost, current progress and pack capacity', () => {
  const g = {cap: 10, buildDef: () => ({unlock:'sold:4'}), stats:{sold:0}, bagCount:()=>0};
  assert.equal(firstDelivery(g), 4);
  g.cap = 2;
  assert.equal(firstDelivery(g), 2);
  g.stats.sold = 3;
  assert.equal(firstDelivery(g), 1);
  assert.match(openingCopy(g, 'move', false, 'ru')[1], /WASD/);
  assert.match(openingCopy(g, 'move', true, 'en')[1], /drag/);
});

test('the stamp prompt yields to an active route, order or dismissal', () => {
  const game = newGame(), card = {};
  const cue = () => campaignCue(game, card, chapters, actions, read, 'ru');
  assert.equal(cue(), null);
  game.counts = {chop:1,unload:1,sale:1};
  assert.equal(cue().index, 0);
  for (const key of ['estateFollow','journeyWalk','campOrders']) {
    game[key] = {follow:true};
    assert.equal(cue(), null);
    delete game[key];
  }
  card.dismissedStamp = 0;
  assert.equal(cue(), null);
});

test('warmth is continuous through dawn and fades at night', () => {
  for (let t=0;t<270;t++) assert.ok(sunlight(t)>=0 && sunlight(t)<=1);
  assert.equal(sunlight(0),sunlight(270));
  assert.equal(sunlight(172),1);
  assert.equal(sunlight(222),0);
});

test('bursts recycle a bounded buffer, respect reduced motion and skip low idle frames', () => {
  class Geometry {
    setAttribute() {}
    setDrawRange(start,count) { this.count = count; }
  }
  class Attribute {
    constructor(data,stride) { this.capacity = data.length/stride; }
    setXYZ(n) { assert.ok(n<this.capacity); }
    setXYZW(n) { assert.ok(n<this.capacity); }
    setXY(n) { assert.ok(n<this.capacity); }
  }
  class Points { constructor(g) {this.geometry=g;} }
  const motion = {matches:false};
  const stage = {scene:{add(){}}, campGround238:{material:{userData:{rangerLight:{value:{set(){}}}}}}, camLook:{x:0,z:0}, renderer:{domElement:{height:800}}, level:'high', night190:0};
  const fx = new WoodlandFX(stage, motion, {Geometry, Attribute, Shader: class {}, Points});
  const tick = () => fx.tick(.03,{x:0,z:0,speed:0},false);
  for (let i=0;i<100;i++) fx.burst('stamp',0,1,1);
  tick();
  assert.ok(fx.cloud.geometry.count <= fx.xyz.capacity);
  assert.ok(fx.particles.every(p => p.life > 0));
  motion.matches=true;
  tick();
  assert.equal(fx.cloud.visible,false);
  motion.matches=false;
  stage.level='low';
  tick();
  assert.equal(fx.cloud.visible,false);
});

test('the journal and tutorial agree until the delivery, including a manual early visit', () => {
  const game = {
    cap: 10, buildDef: () => ({unlock:'sold:4'}), isBuilt: () => false,
    stats: {sold:0, unloads:0, firstSale:-1, firstBuild:-1}, estateLessons:{seen:{}},
    bagFull: () => false, bagCount: () => 2
  };
  assert.equal(collectOpeningLogs(game), true);
  game.bagCount = () => 4;
  assert.equal(collectOpeningLogs(game), false);
  game.bagCount = () => 2;
  game.estateLessons.seen.skipFill228 = true;
  assert.equal(collectOpeningLogs(game), false);
  game.estateLessons.seen = {};
  game.stats.unloads = 1;
  assert.equal(collectOpeningLogs(game), false);
  for (const language of ['ru', 'en']) {
    assert.equal(remainingSales(0,language), '');
    assert.match(remainingSales(2,language), /2/);
  }
});
