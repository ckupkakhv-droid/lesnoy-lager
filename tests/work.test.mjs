import test from 'node:test';
import assert from 'node:assert/strict';
import {chapterSupply,reserveProject,supplyTarget,workAtSite,crewOffer} from '../src/js/work.js';
import {grantChapter,chapters} from '../src/js/campaign.js';

const makeGame = (stamped=9) => ({
  world:{hero:{x:1,z:2}},campJournal:{guide:true,stamped},coins:160,
  estateWaypoint:{id:'camp'},estateRiverSupply:{key:'old'}
});
const point = (stop,opts={}) => ({riverStop:stop,spot:{x:1,z:2},...opts});

test('supplying a chapter site preserves guidance, and a manual pin takes precedence',()=>{
  const game=makeGame();
  reserveProject(game,'forest');
  assert.equal(game.campJournal.guide,true);
  assert.equal(game.estateFollow,'');
  assert.equal(game.estateWaypoint,null);
  assert.equal(game.estateRiverSupply,null);
  assert.equal(supplyTarget(game),'forest');
  game.estateFollow='cordon';
  assert.equal(supplyTarget(game),'cordon');
  game.estateFollow='';
  assert.equal(supplyTarget(game),'forest');
  reserveProject(game,'trail');
  assert.equal(chapterSupply(JSON.parse(JSON.stringify(game.campJournal))),'trail');
  const tasks=Object.fromEntries(chapters[9].tasks.map(k=>[k,{}]));
  assert.equal(grantChapter(game,9,tasks,()=>0,()=>({})),false);
  assert.equal(supplyTarget(game),'trail');
  assert.equal(grantChapter(game,9,tasks,()=>1,()=>({})),true);
  assert.equal(supplyTarget(game),'');
  assert.ok(!('supply' in game.campJournal));
});

test('invalid reservations never transfer to other chapters or hijack free play',()=>{
  assert.equal(chapterSupply(), '');
  for (const [stamped,supply,expected] of [
    [5,'cordon','cordon'],[6,'bank','bank'],[8,'rail','rail'],[8,'works','works'],[8,'forest',''],
    [10,'trail',''],['9','trail',''],['constructor','rail',''],[5,{},''],[9,'__proto__','']
  ]) assert.equal(chapterSupply({stamped,supply}),expected);
  const game=makeGame();
  reserveProject(game,'forest');
  game.campJournal.guide=false;
  reserveProject(game,'trail');
  assert.equal(game.estateFollow,'trail');
  assert.equal(chapterSupply(game.campJournal),'');
});

test('show activity while working, and offer the walk again when the hero leaves',()=>{
  const game=makeGame();
  const rack=point('rack',{wanted:3}), town={leatherRack:1,rackLeft:3.1};
  const activity=workAtSite(game,rack,{town},'ru');
  assert.match(activity.reason,/1\/3 · 4 с/);
  assert.ok(activity.atWork && activity.progress>0 && activity.progress<1);
  game.world.hero.z+=1;
  assert.equal(workAtSite(game,rack,{town},'ru'),rack);
  game.world.hero.z=2;
  for (const tree of ['cedar','grove','mapleTree','walnut']) {
    const plan=point(tree);
    assert.equal(workAtSite(game,plan,{cut:()=>0},'ru'),plan);
    assert.equal(workAtSite(game,plan,{cut:()=>.42},'ru').progress,.42);
    assert.match(workAtSite(game,plan,{cut:()=>.5},'en').reason,/Stay by the trunk/);
  }
  for(const [stop,services,progress] of [
    ['guests',{tourLeft:6},.5],
    ['shop',{town:{craftTime:2}},.25],
    ['output',{yard:{joinTime:4}},.5],
    ['rail',{rail:{stage:2,crew:true,crewContract:true,reserve:true,paid:{cedar:12}}},.5]
  ]) assert.equal(workAtSite(game,point(stop),services,'ru').progress,progress);
  for (const flag of ['journeyWalk','riverAction','atTill','villageTrack','mapleAction','factoryAction','build','trees']) {
    const p=point('shop',{[flag]:true});
    game.journeyWalk=flag==='journeyWalk';
    assert.equal(workAtSite(game,p,{},'en'),p);
  }
});

test('the telegraph guide follows only the live train and never replaces an explicit choice',()=>{
  const game=makeGame(8), rail={stage:2,trips:4,cargo:4,collected:220,elapsed:12,signalTrip:4};
  const services={rail,atHead:true,tripTime:30};
  assert.ok(crewOffer(game,rail));
  const train={railWait:true};
  const pending=workAtSite(game,train,services,'en');
  assert.match(pending.reason,/18 s.*Send three/);
  assert.equal(pending.progress,.4);
  const action={factoryAction:'hireCedar'};
  assert.equal(workAtSite(game,action,services,'ru'),action);
  assert.equal(rail.crewContract,undefined);
  assert.equal(game.coins,160);
  rail.signalTrip=5;
  assert.match(workAtSite(game,train,services,'ru').reason,/Депеша принята/);
  const other={reason:'At the carpenter'};
  assert.equal(workAtSite(game,other,services,'ru'),other);
  for (const flag of ['porchWait','wharfWait215','worksWait217','rangerWait218']) {
    const job=workAtSite(game,{[flag]:true,reason:'Stay',progress:.76},services,'en');
    assert.equal(job.reason,'Stay');
    assert.equal(job.progress,.76);
    assert.ok(job.atWork);
  }
  const cedar=workAtSite(game,train,{...services,rail:{stage:2,trips:2,crew:true,crewContract:true,reserve:true,stock:3}},'ru');
  assert.match(cedar.reason,/3\/4/);
  assert.equal(cedar.progress,.75);
  assert.ok(!crewOffer(game,{...rail,crewContract:true}));
  assert.ok(!crewOffer(game,{...rail,collected:0}));
  assert.ok(!crewOffer(makeGame(7),rail));
  services.atHead=false;
  assert.equal(workAtSite(game,{},services,'ru').atWork,undefined);
});
