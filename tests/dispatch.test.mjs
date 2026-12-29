import {test} from 'node:test';
import assert from 'node:assert/strict';
import {quantityLabel,fieldPost,acceptsWire,matchOrder,useCampTill,trailOrder,projectIncome,workAtSite} from '../src/js/work.js';

function fixture() {
  const game={campJournal:{stamped:9,supply:'trail'},world:{hero:{x:-128,z:-30}},
    table:140,coins:40,queue:[],playerAtCashier:()=>false,heroLocked:()=>false};
  const site={id:'trail',stage:0,at:{x:-128,z:-30}};
  return {game,site};
}

test('remote orders are valid only at the selected chapter-ten foundation',()=>{
  const {game,site}=fixture(), post=fieldPost(game,site);
  assert.equal(post,'trail/0');
  assert.ok(acceptsWire(game,site,post));
  for (const other of [null,{...site,stage:2},{...site,extra:'furniture'},{...site,deadline:500},{...site,id:'forest'}])
    assert.equal(fieldPost(game,other),'');
  assert.equal(acceptsWire(game,{...site,stage:1},post),false);
  game.world.hero.z-=2;
  assert.equal(acceptsWire(game,site,post),false);
  game.world.hero.z+=2;
  game.heroLocked=()=>true;
  assert.equal(acceptsWire(game,site,post),false);
  game.estateFollow='forest';
  assert.equal(fieldPost(game,site),'');
  assert.equal(fieldPost(game,{...site,id:'forest'}),'forest/0');
  game.campJournal.stamped=10;
  assert.equal(fieldPost(game,{...site,id:'forest'}),'');
});

test('reject a stale price, weight, stage or pickup point, even when a new order costs the same',()=>{
  const quote={riverAction:'iron',quotedPost:'trail/1',quotedCount:4,quotedPrice:140};
  const offer={can:true,wire:'trail/1',qty:4,price:140};
  assert.ok(matchOrder(quote,offer));
  for (const patch of [{can:false},{price:105},{qty:3},{wire:'trail/0'},{wire:'forest/1'},{wire:''}])
    assert.ok(!matchOrder(quote,{...offer,...patch}));
  assert.ok(matchOrder({...quote,quotedPost:undefined},{...offer,wire:''}));
  assert.ok(!matchOrder({...quote,riverAction:''},offer));
});

test('tannery supplies the selected project, including after reload, without carrying the job into free play',()=>{
  const {game,site}=fixture(), town={trailOrder:true,delivered:1,rackLeft:3.5,trapHides:2};
  assert.ok(trailOrder(game,JSON.parse(JSON.stringify(town)),2));
  assert.ok(!trailOrder(game,town,0));
  assert.ok(!trailOrder(game,{...town,trailOrder:false},3));
  assert.ok(!trailOrder(game,{...town,delivered:0},2));
  const plan={riverStop:'trail',tanner:4,installed:2,spot:site.at};
  const wait=workAtSite(game,plan,{town},'ru');
  assert.equal(wait.progress,.5);
  assert.match(wait.reason,/2\/6 · 4 с/);
  game.estateFollow='rail';
  assert.ok(!trailOrder(game,town,4));
  game.estateFollow='trail';
  game.campJournal.stamped++;
  assert.ok(!trailOrder(game,town,4));
});

test('required train trips, rail income and shop takings are separate sources',()=>{
  const {game}=fixture(),rail={bank:120,trips:4,stage:2,cargo:0};
  assert.equal(useCampTill(game,rail,180),true);
  assert.equal(useCampTill(game,rail,181),false);
  assert.equal(useCampTill(game,rail,160),false);
  assert.equal(useCampTill(game,rail,35),false);
  assert.equal(useCampTill(game,{...rail,trips:3},180),false);
  assert.equal(useCampTill(game,{...rail,cargo:4},180),false);
  const works={ready:[],job:'buffet',recipe:'buffet',sampleBuffet:true};
  assert.equal(projectIncome(game,25,rail,works,0),'');
  assert.equal(projectIncome(game,130,rail,works,0),'rail');
  assert.equal(projectIncome(game,175,rail,works,0),'camp');
  assert.equal(projectIncome(game,900,rail,works,780),'works');
  assert.equal(projectIncome(game,900,rail,works,0),'craft');
  assert.notEqual(projectIncome(game,900,rail,{...works,veneerOrder:{}},0),'craft');
  game.playerAtCashier=()=>true;
  assert.equal(projectIncome(game,900,rail,works,780),'camp');
});

test('construction labels handle singular units and Russian teen numbers',()=>{
  assert.equal(quantityLabel('coins',15,false),'');
  assert.equal(quantityLabel('brackets',1,true),'bracket');
  assert.equal(quantityLabel('beams',4,true),'beams');
  assert.deepEqual([1,4,8,11,12,21,24].map(n=>quantityLabel('brackets',n,false)),
    ['скоба','скобы','скоб','скоб','скоб','скоба','скобы']);
});
