import test from 'node:test';
import assert from 'node:assert/strict';
import {fairBonus, fairOpen, restoreFair, ringFair, collectionRate} from '../src/js/market.js';

test('a fair requires the counter, a workbench and an idle bell', () => {
  let here = false, built = false;
  const game = {
    cashDispatch45:{fair:restoreFair()}, coins:21,
    playerAtCashier:()=>here,
    isBuilt:id=>id==='workbench' && built
  };
  assert.equal(restoreFair(undefined),0);
  assert.equal(ringFair(game),false);
  here = true;
  assert.equal(ringFair(game),false);
  built = true;
  assert.equal(ringFair(game),true);
  assert.equal(game.coins,21);
  assert.equal(game.cashDispatch45.fair,30);
  assert.ok(fairOpen(game));
  game.cashDispatch45.fair = 14.5;
  assert.equal(ringFair(game),false);
  assert.equal(game.cashDispatch45.fair,14.5);
  here = false;
  assert.equal(fairOpen(game),false);
  assert.equal(fairBonus(9, fairOpen(game)),0);
  here = true;
  assert.equal(fairBonus(9, fairOpen(game)),5);
  assert.equal(fairBonus(24, fairOpen(game)),12);
  assert.equal(fairBonus(0, fairOpen(game)),0);
  game.cashDispatch45.fair = restoreFair(10);
  assert.equal(fairOpen(game),false);
  assert.equal(ringFair(game),false);
  game.cashDispatch45.fair = restoreFair(0);
  assert.equal(ringFair(game),true);
});

test('missing timers keep old saves ready and invalid timers cannot stack', () => {
  for (const raw of [null,undefined,-1,NaN,'20',Infinity,{},false]) assert.equal(restoreFair(raw),0);
  assert.equal(restoreFair(31),30);
  assert.equal(restoreFair(9.4),9.4);
});

test('large returns are collected in a few seconds with no change in value', () => {
  for (const rate of [30,150]) for (const total of [1,12,30,500,7688,33595]) {
    let money = 0, balance = total, held = 0, ticks = 0;
    while (balance && ticks++<900) {
      held += collectionRate(rate,balance)/30;
      const cash = Math.min(balance,Math.floor(held));
      balance -= cash;
      money += cash;
      held -= cash;
    }
    assert.equal(balance,0);
    assert.equal(money,total);
    assert.ok(ticks<200);
  }
  assert.equal(collectionRate(30,18),30);
  assert.equal(collectionRate(150,90),150);
});
