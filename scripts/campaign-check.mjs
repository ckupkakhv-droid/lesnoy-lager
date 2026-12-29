// Fixed-step playthrough in a real browser. The driver replaces only the animation
// scheduler on the local test server. No test hooks are shipped in the game.
import assert from 'node:assert/strict';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {chapters} from '../src/js/campaign.js';

export async function checkCampaign(browser, url, errors) {
  const seed = Number(process.env.CAMP_SEED || 888);
  const hero = process.env.CAMP_HERO || 'forester';
  assert.ok(Number.isInteger(seed) && seed >= 1 && seed <= 65536);
  assert.ok(['forester', 'goblin'].includes(hero));
  const page = await browser.newPage({locale:process.env.CAMP_LOCALE || 'ru-RU', viewport:{width:800,height:640}});
  page.setDefaultTimeout(120000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => {if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());});
  page.on('console', m => {
    if (m.type() === 'error') errors.push(m.text());
    if (m.text().startsWith('Chapter ')) console.log(m.text());
  });

  const source = await readFile('src/js/main.js', 'utf8');
  const scheduler = `h.snapCamera(), requestAnimationFrame((N) => {
    W = N, requestAnimationFrame(It);
  }), vo(1);`;
  const seedDefault = 'function campRestoreRuntime(save, seed = (Date.now() & 65535) + 1)';
  const scheduleNext = '\n    requestAnimationFrame(It);';
  const warmup = 'await warmCampView(h, Zo, vt, rt);';
  for (const anchor of [scheduler, seedDefault, warmup, scheduleNext]) {
    assert.equal(source.split(anchor).length, 2, 'Update the test harness for ' + anchor);
  }
  const body = source.replace(seedDefault, 'function campRestoreRuntime(save, seed = ' + seed + ')')
    .replace(warmup, '')
    .replace(scheduleNext, '')
    .replace(scheduler, () => `h.snapCamera(), window.runCampaignCheck = (${runCampaign}), vo(1);`);
  await page.route('**/js/main.js*', route => route.fulfill({contentType:'text/javascript',body}));
  if (process.env.CAMP_SAVES) {
    await mkdir(process.env.CAMP_SAVES, {recursive:true});
    await page.exposeFunction('storeCheckpoint', (chapter, data) =>
      writeFile(join(process.env.CAMP_SAVES, 'chapter-' + chapter + '.json'), JSON.stringify(data)));
  }
  await page.goto(url);
  await page.locator('.hcard[data-hero=' + hero + ']').click();
  await page.locator('.front45-confirm').click();
  await page.waitForFunction(() => window.runCampaignCheck && !document.querySelector('#boot'));
  const result = await page.evaluate(() => window.runCampaignCheck());
  assert.equal(result.hero, hero);
  assert.equal(result.estate.journal.stamped, chapters.length);
  assert.ok(result.estate.journal.keepsake.tours >= 3);
  assert.ok(result.estate.journal.keepsake.trains >= 1);
  assert.ok(result.estate.journal.keepsake.exports >= 1);
  assert.deepEqual(errors, []);
  console.log(`All ${chapters.length} chapters completed from a new game with ${hero}, seed ${seed}`);
}

// Inserted into the game's lexical scope by Playwright. Follow the journal's
// recommended route, without teleportation, resource grants or unlocking sites.
async function runCampaign() {
  const g = n, hero = g.world.hero, dt = 1 / 30, zero = {x:0, y:0};
  // Exercise several consecutive UI frames before fast-forwarding. Keep all
  // world and HUD updates enabled, skipping just the final WebGL submission.
  const draw = h.renderer.render;
  try {
    h.renderer.render = () => {};
    for (let frame=0; frame<6; frame++) It(W+40);
  } finally {
    h.renderer.render = draw;
  }
  const epoch = Math.max(Date.now(), t.estate?.offlineAt || 0);
  let clock = 0, repeated = 0, previous;
  Date.now = () => epoch + Math.round(clock * dt * 1000);
  const chapter = () => g.campJournal.stamped;
  const task = () => campJournalChapters[chapter()]?.tasks.find(
    key => campJournalValue(g,key) < (campJournalActions[key].total || 1));
  function fail(message) {
    throw Error(`${message} at chapter ${chapter()+1} (${task()}) near ${hero.x.toFixed(1)}, ${hero.z.toFixed(1)} after ${Math.round(g.time)}s`);
  }
  function advance(seconds, until) {
    for (let i=0; i<Math.round(seconds/dt) && !until?.(); i++) {
      advanceCampWorld(dt, crossGuide165.read(zero,dt));
      notices.fill(null);
      if (g.campOrders?.active && !HarborLogic.sailing(g)) campOrderDeliver(g);
      if (++clock % 15 === 0 || g.estateCommitted) {
        estateGround(g);
        g.estateCommitted = false;
      }
      t.stats.playSec += dt;
      g.drainEvents();
    }
  }
  function press(button) {
    if (b.sheetOpen) b.closeSheet();
    campJournal.open();
    const el = campJournal.el.querySelector('[data-cj="'+button+'"]');
    if (!el || el.disabled || el.closest('[hidden]')) fail('Missing button ' + button);
    el.click();
    if (b.sheetOpen) b.closeSheet();
  }
  const checked = new Set();
  function walk(key, plan) {
    // Check the real journal button for every new destination. Reuse its path
    // planner directly on repeated trips to avoid rendering thousands of sheets.
    if (!checked.has(key)) {
      press('walk');
      checked.add(key);
    } else campJournal.navigateToTask(plan);
    if (!tapWalk.path.length) fail('No route to ' + plan.label);
    advance(80, () => !tapWalk.path.length);
    if (tapWalk.path.length) fail('Route timed out');
    if (plan.trees) {
      const cuts = g.stats.heroTrees;
      advance(6, () => g.stats.heroTrees > cuts || g.bagFull());
      advance(.9);
    } else if (plan.build) {
      advance(5, () => g.isBuilt(plan.build));
    } else if (Math.hypot(hero.x-ei.playerRing[0], hero.z-ei.playerRing[1]) < 1.5) {
      const coins = g.coins;
      advance(12, () => g.coins > coins+15 || task() !== key);
    } else advance(2.5);
  }
  function interact(plan) {
    // Supply successful minigame inputs through the same validated actions.
    if (plan.mapleAction === 'manifest') {
      if (!HarborLogic.secureCargo(g, plan.mapleQuote)) fail('Cargo rejected');
    } else if (plan.factoryAction === 'guestScope218') {
      const d = TrailLogic.get(g);
      if (!TrailLogic.sight(g,d.total+1,TrailLogic.watchPlace(d),TrailLogic.watchSubject(d))) fail('Sighting rejected');
    } else press('walk');
    advance(.8);
  }
  advance(.5);
  if (chapter() !== 0 || g.stats.sold > 0) fail('Expected a new game');
  for (let i=0; i<5000; i++) {
    const key = task();
    if (!key) {
      const done = chapter() + 1;
      const expected = g.coins + campJournalChapters[chapter()].reward;
      press('claim');
      const saved = JSON.parse(localStorage.getItem('lesnoy-lager-save'));
      if (chapter() !== done || saved.estate.journal.stamped !== done) fail('Missing stamp');
      if (g.coins !== expected || saved.camp.coins !== expected) fail('Incorrect reward');
      await window.storeCheckpoint?.(done, saved);
      console.log(`Chapter ${done} complete in ${Math.round(g.time)} simulated seconds, ${g.coins} coins`);
      if (done === campJournalChapters.length) return saved;
      advance(.25);
      continue;
    }
    if (g.isBuilt('workbench') && campStarterChoice(g,'axe') &&
      Math.hypot(hero.x-Oe.workbench.x,hero.z-Oe.workbench.z)<3) g.buy('axe');
    const plan = campJourney(g,key);
    if (!plan) fail('Journal has no next step');
    const signature = JSON.stringify([key,g.coins,g.bag,plan.site,plan.label,
      plan.resources?.map(r => [r.paid,r.short]),plan.reason]);
    repeated = signature === previous ? repeated+1 : 0;
    previous = signature;
    if (repeated > 40) fail('No progress on ' + (plan.reason || plan.label));
    if (plan.riverAction || plan.mapleAction || plan.factoryAction || plan.villageTrack) interact(plan);
    else if (plan.spot) walk(key,plan);
    else advance(2);
  }
  fail('Exceeded 5,000 actions');
}
