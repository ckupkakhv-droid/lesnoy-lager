import test from 'node:test';
import assert from 'node:assert/strict';
import { warmCampView, chapters, letters, chapterState, restoredIndex, grantChapter, firstDelivery, collectOpeningLogs, remainingSales, campaignCue, chapterGuide, sameGuideStep, openingCopy } from '../src/js/campaign.js';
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
    setUsage(value) { assert.equal(value,35048); }
    setXYZ(n,...values) { assert.ok(n<this.capacity && values.every(Number.isFinite)); }
    setXYZW(n,...values) { assert.ok(n<this.capacity && values.every(Number.isFinite)); }
    setXY(n) { assert.ok(n<this.capacity); }
  }
  class Points { constructor(g) {this.geometry=g;} }
  const motion = {matches:false};
  const stage = {scene:{add(){}}, campGround238:{material:{userData:{rangerLight:{value:{set(){}}}}}}, camLook:{x:0,z:0}, renderer:{domElement:{height:800}}, level:'high', night190:0};
  const fx = new WoodlandFX(stage, motion, {Geometry, Attribute, Shader: class {}, Points});
  const tick = () => fx.tick(.03,{x:0,z:0,speed:0},false);
  const tree = {x:0,z:0,by:0,fallX:0,fallZ:-1};
  fx.fell({...tree,x:38},'pine',3,.4,.1);
  assert.equal(fx.cursor,0);
  fx.fell(tree,'pine',4,.1,-.3);
  assert.equal(fx.cursor,32);
  assert.ok(fx.particles.some(p=>p.kind===4 && p.z > -1));
  assert.ok(fx.particles.some(p=>p.kind===4 && p.z < -3));
  fx.fell(tree,'birch',3,0,0);
  assert.ok(fx.particles.slice(32,64).every(p=>p.kind===3));
  fx.burst('sale',0,1,1);
  tick();
  for (let i=0;i<100;i++) fx.burst('stamp',0,1,1);
  tick();
  assert.ok(fx.cloud.geometry.count <= fx.xyz.capacity);
  assert.ok(fx.particles.every(p => p.life > 0));
  assert.ok(fx.particles.every(p => p.kind===5 || p.kind===6));
  motion.matches=true;
  tick();
  assert.equal(fx.cloud.visible,false);
  fx.fell(tree,'oak',2,0,0);
  fx.burst('stamp',0,1,1);
  assert.ok(fx.particles.every(p=>p.life===0));
  motion.matches=false;
  stage.level='low';
  tick();
  assert.equal(fx.cloud.visible,false);
  stage.camLook={x:-43,z:-33};
  stage.night190=1;
  stage.camera={position:{x:-43,y:12,z:-24}};
  fx.districts={river:{root:{visible:true},stations:{visible:true}},forest:{},rail:{}};
  tick();
  assert.equal(fx.cloud.geometry.count,2);
  stage.camLook={x:-140,z:-30};
  fx.districts.forest.wildlife={root:{visible:true},hallDetails:[{},{},{visible:false}]};
  tick();
  assert.equal(fx.cloud.visible,false);
  fx.districts.forest.wildlife.hallDetails[2].visible=true;
  stage.level='high';
  for(let i=0;i<5;i++) fx.burst('stamp',-140,1,-30);
  tick();
  assert.ok(fx.cloud.geometry.count<=fx.xyz.capacity);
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

test('a pinned route follows live progress and never executes paid or station actions', () => {
  const g = newGame();
  g.campJournal.stamped = 1;
  g.counts = {bench:1,market:4};
  const tasks = {bench:{},market:{total:10,label:['Рынок','Market'],hint:['Продать дрова','Sell logs']},
    birch:{label:['Берёзы','Birches'],hint:['Дорога','Trail']}};
  const spot = {x:-3,z:2}, route = {spot,label:'К кассе',reason:'Заберите монеты.'};
  const next = (plan,lang='ru') => chapterGuide(g,tasks,read,()=>plan,undefined,lang);
  assert.equal(next(route),null);
  g.campJournal.guide = true;
  const live = next(route);
  assert.equal(live.action,'К кассе');
  const atTill = next({...route,atTill:true});
  assert.equal(atTill.action,'В дневник');
  assert.match(atTill.body,/дождитесь оплаты/);
  assert.equal(atTill.plan,null);
  const project = {...route,atTill:true,resources:[{kind:'coins',total:350,paid:50,have:10,short:290}]};
  assert.match(next(project).body,/300 мон/);
  assert.match(next(project,'en').body,/300 coins/);
  assert.ok(!sameGuideStep(live,atTill));
  assert.equal(live.caption,'Глава 2 · Шаг 2/3');
  assert.equal(live.title,'Рынок · 4/10');
  assert.ok(sameGuideStep(live,next({...route,spot:{...spot}})));
  assert.equal(sameGuideStep(live,next({...route,spot:{x:-2,z:5}})),false);
  for (const action of ['riverAction','mapleAction','factoryAction','villageTrack']) {
    const sale = next({...route,[action]:'buy'},'en');
    assert.equal(sale.action,'Open journal');
    assert.equal(sale.plan,null);
    assert.equal(sameGuideStep(live,sale),false);
  }
  g.counts.market = 10;
  assert.equal(next(null,'en').next,'birch');
  assert.equal(sameGuideStep(live,next(route)),false);
  for (const [k,v] of Object.entries({estateLessons:{off:true},journeyWalk:{},estateFollow:'river',campOrders:{follow:true}})) {
    g[k] = v;
    assert.equal(next(route),null);
    delete g[k];
  }
  g.counts.birch=1;
  assert.equal(next(route),null);
  assert.equal(g.coins,0);
  assert.equal(g.campJournal.stamped,1);
});

test('the last stamp also puts away the guide', () => {
  const g = newGame();
  g.campJournal = {stamped:9,guide:true};
  g.counts = {ranger:2,tours:3,hall:1};
  assert.ok(grant(g,9));
  assert.equal(g.campJournal.guide,undefined);
  assert.equal(g.campJournal.stamped,10);
});

test('night light follows the player and stays still in reduced motion', () => {
  const value=new Float32Array(4);
  const fx=Object.create(WoodlandFX.prototype);
  fx.stage={hero:{char:{skinMesh:{material:{userData:{lantern:{value}}}}}}};
  fx.clock=4.2;
  fx.pathLights=[];
  fx.lampSites=[-44.335,1.59,-34.982,.145,.69,0];
  fx.lightHero(.2,1.6,0);
  assert.equal(value[3],0);
  fx.lightHero(.2,1.6,1);
  assert.ok(value[3]>.3 && value[0]===0);
  fx.lightHero(5.6,2.1,1);
  assert.ok(value[3]>.1 && Math.abs(value[0]-5.03)<.001);
  fx.lightHero(-44,-34,1);
  assert.equal(value[3],0,'Do not light an unopened settlement');
  fx.districts={river:{root:{visible:true},stations:{visible:true}},rail:{},forest:{}};
  fx.lightHero(-44,-34,1);
  assert.ok(value[3]>0);
  fx.lampSites=[-44,1.5,-34,.1,.7,0, -42,1.5,-34,.1,.7,0];
  fx.lightHero(-43.01,-35.25,1);
  const left=value[0];
  fx.lightHero(-42.99,-35.25,1);
  assert.ok(value[0]>left && value[0]-left<.05,'No snap at the door');
  fx.lightHero(-70,-31,1);
  assert.equal(value[3],0);
  fx.stage.campGround238={material:{userData:{rangerLight:{value:{set(){}}}}}};
  fx.stage.night190=1;
  fx.cloud={visible:true};
  fx.motion={matches:true};
  fx.particles=[];
  fx.tick(.1,{x:.2,z:1.6},false);
  const still=value[3];
  assert.ok(still>0 && !fx.cloud.visible);
  for(let i=0;i<20;i++) fx.tick(.08,{x:.2,z:1.6},false);
  assert.equal(value[3],still);
});

test("Warm-up skips an empty floor but compiles its visible child and respects camera layers", async()=>{
  const camera={layers:{},projectionMatrix:{},matrixWorldInverse:{}};
  const part=(props={})=>({material:{},isMesh:true,frustumCulled:true,layers:{test:()=>true},...props});
  const patch=part({geometry:{drawRange:{count:12}}}),sprite=part({isSprite:true});
  const nodes=[part({geometry:{drawRange:{count:0}}}),patch,part({count:0}),
    part({material:{visible:false}}),part({layers:{test:()=>false}}),part({miss:true}),sprite];
  const scene={updateMatrixWorld(){},traverseVisible(fn){nodes.forEach(fn);}};
  class Group { children=[]; }
  class Matrix { multiplyMatrices(){} }
  class View { setFromProjectionMatrix(){return this;} intersectsObject(n){return !n.miss;} intersectsSprite(){return true;} }
  for(const parallel of [true,false]){
    const calls=[];
    const check=(batch,c,s)=>{
      assert.equal(c,camera);assert.equal(s,scene);assert.deepEqual(batch.children,[patch,sprite]);
    };
    const renderer={extensions:{has:()=>parallel},
      async compileAsync(...args){check(...args);calls.push("async");},
      compile(...args){check(...args);calls.push("sync");},
      getContext:()=>({flush(){calls.push("flush");}})};
    await warmCampView({scene,camera,renderer},View,Matrix,Group);
    assert.deepEqual(calls,parallel?["async"]:["sync","flush"]);
  }
});
