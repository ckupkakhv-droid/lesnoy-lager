// Fixed-step playthrough in a real browser. The driver replaces only the animation
// scheduler on the local test server. No test hooks are shipped in the game.
import assert from 'node:assert/strict';
import {mkdir, writeFile} from 'node:fs/promises';
import {checkStation} from './station-check.mjs';
import {checkPhotos} from './photo-check.mjs';
import {checkDistricts} from './district-check.mjs';
import {checkHud} from './hud-check.mjs';
import {playThrough} from './playthrough.mjs';
import {installDriver} from './driver.mjs';
import {join} from 'node:path';
import {chapters} from '../src/js/campaign.js';

export async function checkCampaign(browser, url, errors) {
  const through=process.argv.includes('--playthrough');
  const seed = Number(process.env.CAMP_SEED || 888);
  const hero = process.env.CAMP_HERO || 'forester';
  assert.ok(Number.isInteger(seed) && seed >= 1 && seed <= 65536);
  assert.ok(['forester', 'goblin'].includes(hero));
  const touch = process.env.CAMP_TOUCH === '1';
  const page = await browser.newPage({
    locale: process.env.CAMP_LOCALE || 'ru-RU',
    viewport: touch ? {width:360,height:720} : {width:800,height:640},
    hasTouch: touch, isMobile: touch && browser.browserType().name() !== 'firefox'
  });
  page.setDefaultTimeout(120000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => {if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());});
  page.on('console', m => {
    if (m.type() === 'error') errors.push(m.text());
    if (m.text().startsWith('Chapter ')) console.log(m.text());
  });

  // Play the two side activities through real controls even during the
  // accelerated run. The world clock stays fixed during each interaction.
  let cargo = 0, outings = 0;
  const capture = name => process.env.CAMP_SHOTS && page.screenshot({
    path: join(process.env.CAMP_SHOTS,name+'.png'), scale:'css', timeout:120000
  });
  const click = selector => page.locator(selector)[touch ? 'tap' : 'click']({timeout:15000});
  const fits = async selector => {
    const sheet = page.locator(selector);
    await sheet.waitFor({timeout:15000});
    const overflow = await sheet.evaluate(el => el.scrollWidth - el.clientWidth);
    assert.ok(overflow <= 2, selector + ' has ' + overflow + 'px horizontal overflow');
  };
  await page.exposeFunction('playActivity', async (kind, place, species) => {
    if (kind === 'ferry') {
      const rope = page.locator('[data-ferry-lash]');
      await rope.waitFor({timeout:15000});
      await fits('.fr-sheet');
      if (!cargo) await capture('ferry');
      if (touch) await rope.tap();
      else {
        await rope.scrollIntoViewIfNeeded();
        const area = await rope.boundingBox(), y = area.y + area.height/2;
        await page.mouse.move(area.x + area.width*.2, y);
        await page.mouse.down();
        await page.mouse.move(area.x + area.width*.78, y, {steps:7});
        await page.mouse.up();
      }
      await rope.waitFor({state:'hidden',timeout:5000});
      if (!cargo) await capture('ferry-tied');
      cargo++;
    } else {
      assert.equal(kind,'trail');
      await fits('.sc-sheet');
      if (!outings) {
        await capture('clearing');
        await click('[data-watch-place="'+((place+1)%3)+'"]');
        await click('[data-watch-back]');
      }
      await click('[data-watch-place="'+place+'"]');
      if (!outings) {
        await click('[data-watch-id="'+(species==='stag'?'hind':'stag')+'"]');
        await capture('tracks');
        assert.equal(await page.locator('[data-watch-id=stag]').isVisible(),true);
      }
      await click('[data-watch-id="'+species+'"]');
      if (!outings) await capture('sighting');
      await click('[data-watch-back]');
      outings++;
    }
  });
  if (through) await page.exposeFunction('pressControl',click);
  await installDriver(page,seed,through ? playThrough : runCampaign,through ? 'low' : undefined);
  const hud = process.argv.includes('--hud');
  const districts = process.argv.includes('--districts');
  const wire = process.argv.includes('--station');
  const checkpoints = [];
  if (process.env.CAMP_SAVES) await mkdir(process.env.CAMP_SAVES, {recursive:true});
  if (hud || districts || wire || process.env.CAMP_SAVES) {
    await page.exposeFunction('storeCheckpoint', async (chapter, data) => {
      if (hud || districts || wire) checkpoints.push(data);
      if (process.env.CAMP_SAVES) {
        await writeFile(join(process.env.CAMP_SAVES, 'chapter-' + chapter + '.json'), JSON.stringify(data));
      }
    });
  }
  await page.goto(url);
  await click('.hcard[data-hero=' + hero + ']');
  await click('.front45-confirm');
  await page.waitForFunction(() => window.campDriver && !document.querySelector('#boot'));
  const guide = through || process.env.CAMP_GUIDE === '1';
  const fair = through || process.env.CAMP_FAIR === '1';
  const crew = process.env.CAMP_CREW === '1';
  const {result, station, bells, sales} = await page.evaluate(
    ([guide,fair,crew]) => window.campDriver(guide,false,fair,crew),[guide,fair,crew]);
  assert.equal(!!result.rail.crewContract,crew);
  console.log('Market bells rung: ' + bells + ', fair receipts: ' + sales);
  assert.ok(fair ? bells > 0 && sales > 0 : !bells && !sales);
  console.log('Cargo loads secured: ' + cargo + ', animals identified: ' + outings);
  assert.ok(cargo > 0 && outings >= 3);
  assert.equal(result.hero, hero);
  assert.equal(result.estate.journal.stamped, chapters.length);
  assert.ok(result.estate.journal.keepsake.tours >= 3);
  assert.ok(result.estate.journal.keepsake.trains >= 1);
  assert.ok(result.estate.journal.keepsake.exports >= 1);
  assert.deepEqual(errors, []);
  console.log(`All ${chapters.length} chapters completed from a new game with ${hero}, seed ${seed}`);

  // A pre-fix save made at the bridge till could put the hero between the
  // locomotive and the first wagon after reload. Use the earned inventory and
  // progress with the original failing coordinates for this regression only.
  assert.equal(station.estate.journal.stamped,9);
  Object.assign(station.hero_pos,{x:-55.63,z:-28.46});
  await page.addInitScript(saved => {
    localStorage.setItem('lesnoy-lager-save',JSON.stringify(saved));
    Date.now = () => saved.updated;
  },station);
  if (through) await installDriver(page,seed,runCampaign,'low');
  await page.reload();
  await page.waitForFunction(() => window.campDriver && !document.querySelector('#boot'));
  await page.evaluate(guide => window.campDriver(guide,true),guide);
  assert.deepEqual(errors, []);
  console.log('Station save, departure past parked locomotive and return to till passed');
  await page.close();
  if (wire) await checkStation(browser,url,errors,checkpoints[7]);
  if (process.argv.includes('--photos')) await checkPhotos(browser,url,errors,result);
  if (hud || districts) {
    assert.equal(checkpoints.length,chapters.length);
    if (hud) await checkHud(browser,url,errors,checkpoints);
    if (districts) await checkDistricts(browser,url,errors,checkpoints);
  }
}

// Inserted into the game's lexical scope by Playwright. Follow the journal's
// recommended route, without teleportation, resource grants or unlocking sites.
async function runCampaign(useGuide, resume = false, fair = false, crew = false) {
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
  let bells = 0, sales = 0, parcels=0;
  let clock = 0, repeated = 0, previous, station;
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
      if (clock % 3 === 0) railView.update(3*dt);
      notices.fill(null);
      if (g.campOrders?.active && !HarborLogic.sailing(g)) campOrderDeliver(g);
      if (++clock % 15 === 0 || g.estateCommitted) {
        estateGround(g);
        g.estateCommitted = false;
      }
      t.stats.playSec += dt;
      for (const event of g.drainEvents()) if (event.type === 'pay' && event.fair) sales++;
      if (fair && clock % 15 === 0 && g.playerAtCashier()) {
        marketBell.tick(true);
        const desk=marketBell.parcels;
        if(!desk.desk.hidden && desk.state==='pick') {
          const btn=desk.buttons.find(el=>el.innerHTML===desk.symbol.innerHTML);
          if(!btn) fail('Missing fair stamp');
          btn.click();
          if(desk.state!=='matched') fail('Wrong parcel stamp');
          parcels++;
        }
        if (!g.cashDispatch45.fair && !marketBell.button.hidden) {
          marketBell.button.click();
          if (!fairOpen(g)) fail('Market bell did not start a fair');
          bells++;
        }
      }
    }
  }
  function press(button, keepOpen = false) {
    if (b.sheetOpen) b.closeSheet();
    campJournal.open();
    const el = campJournal.el.querySelector('[data-cj="'+button+'"]');
    if (!el || el.disabled || el.closest('[hidden]')) fail('Missing button ' + button);
    el.click();
    if (!keepOpen && b.sheetOpen) b.closeSheet();
  }
  const checked = new Set();
  let guideTrips = 0, working = 0, finalTrips = 0, hired = false;
  function refreshGuide() {
    const tips = estateAtlas.lessons;
    tips.tick(.5,false,g.isBuilt('sawmill'));
    if (tips.current === 'letter') {
      tips.dismiss.click();
      tips.tick(.5,false,g.isBuilt('sawmill'));
    }
    return tips;
  }
  function tryGuide() {
    if (!useGuide || !g.campJournal.guide || g.campOrders?.follow || g.estateFollow || g.journeyWalk) return false;
    const tips = refreshGuide();
    if (tips.current !== 'guide' || !tips.shownGuide?.plan) return false;
    if (tips.note.hidden || tips.map.hidden) fail('Guide button is hidden');
    tips.map.click();
    guideTrips++;
    if (chapter() === 9) finalTrips++;
    return true;
  }
  function walk(key, plan) {
    // Check the real journal button for every new destination. Reuse its path
    // planner directly on repeated trips to avoid rendering thousands of sheets.
    if (tryGuide()) {
      checked.add(key);
    } else if (!checked.has(key)) {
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
  async function interact(plan) {
    if (plan.mapleAction === 'manifest') {
      press('walk', true);
      if (b.sheetKind !== 'ferry') fail('Barge controls missing');
      await window.playActivity('ferry');
      if (!HarborLogic.visual(g)?.lashed) fail('Cargo rejected');
      b.closeSheet();
    } else if (plan.factoryAction === 'guestScope218') {
      const d = TrailLogic.get(g), group = d.total + 1;
      press('walk', true);
      if (b.sheetKind !== 'trail-scope') fail('Trail scope missing');
      await window.playActivity('trail',TrailLogic.watchPlace(d),TrailLogic.watchSubject(d));
      if (d.watchTicket !== group || b.sheetOpen) fail('Sighting rejected');
    } else press('walk');
    advance(.8);
  }
  async function loadTrain() {
    // Let requests for the train models complete between simulated ticks.
    for (let i=0; i<300 && !railView.ready; i++) {
      railView.update(.3);
      await new Promise(resolve => setTimeout(resolve,30));
    }
    railView.update(0);
    if (!railView.ready || !railView.engine?.visible || !railView.root.visible) fail('Train is missing');
  }
  if (resume) {
    await loadTrain();
    if (chapter() !== 9 || Math.hypot(hero.x+55.63,hero.z+28.46) > .05) fail('Expected station save');
    if (b.sheetOpen) b.closeSheet();
    // The optional crew can dispatch another load before we claim the stamp.
    // Finish real journeys before exercising collision against parked stock.
    const rail = RailLogic.visual(g);
    if (rail.crew) RailLogic.setCrew(g,false);
    if (rail.cargo) advance(180, () => !rail.cargo);
    railView.update(0);
    if (rail.cargo) fail('Train did not return to the station');
    for (const key of [...g.reveals195.pending]) CampRevealQueue195.ack(g.reveals195,key);
    const plan = campJourney(g,task());
    if (!plan?.spot || plan.spot.x > -62) fail('Expected westbound assignment');
    if (!tryGuide() && !campJournal.navigateToTask(plan)) fail('Could not leave the train');
    advance(30, () => !tapWalk.path.length);
    if (Math.hypot(hero.x-plan.spot.x,hero.z-plan.spot.z)>1.2) fail('Stuck at the train');
    const {x,z} = RailLogic.spots.head;
    if (!tapWalk.destination(x,z,null)) fail('No way back to station');
    advance(30, () => !tapWalk.path.length);
    if (Math.hypot(hero.x-x,hero.z-z)>1.25) fail('Station till unreachable');
    return;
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
      if (done === 9) station = saved;
      await window.storeCheckpoint?.(done, saved);
      console.log(`Chapter ${done} complete in ${Math.round(g.time)} simulated seconds, ${g.coins} coins`);
      if (done === campJournalChapters.length) {
        if (useGuide && (guideTrips < 10 || saved.estate.journal.guide)) fail('Guide did not follow campaign');
        if (useGuide && (!working || !finalTrips)) fail('Missing progress or final chapter route');
        if (useGuide) console.log('Chapter guide completed ' + guideTrips + ' trips, ' + finalTrips +
          ' in the last chapter, and showed work progress ' + working + ' times');
        if(fair) console.log('Chapter fair parcels stamped: '+parcels);
        return {result:saved,station,bells,sales};
      }
      if (useGuide && done === 1) {
        press('guide');
        if (!JSON.parse(localStorage.getItem('lesnoy-lager-save')).estate.journal.guide) fail('Guide not saved');
      }
      advance(.25);
      continue;
    }
    if (g.isBuilt('workbench') && campStarterChoice(g,'axe') &&
      Math.hypot(hero.x-Oe.workbench.x,hero.z-Oe.workbench.z)<3) g.buy('axe');
    if (railView.root?.visible && RailLogic.visual(g)?.stage >= 2 && !railView.ready) await loadTrain();
    if (crew && !hired && chapter() === 8 && g.coins >= 160) {
      const rail = RailLogic.visual(g);
      if (rail.collected) {
        const funds = g.coins;
        press('hireCedar');
        if (!rail.crewContract || !rail.crew || g.coins !== funds - 160) fail('No crew or incorrect cost');
        hired = true;
      }
    }
    const plan = campJourney(g,key);
    if (!plan) fail('Journal has no next step');
    const signature = JSON.stringify([key,g.coins,g.bag,plan.site,plan.label,
      plan.resources?.map(r => [r.paid,r.short]),plan.reason]);
    repeated = signature === previous ? repeated+1 : 0;
    previous = signature;
    if (repeated > 40) fail('No progress on ' + (plan.reason || plan.label));
    if (plan.riverAction || plan.mapleAction || plan.factoryAction || plan.villageTrack) await interact(plan);
    else if (plan.atWork) {
      if (useGuide && !g.journeyWalk && !g.estateFollow && !g.campOrders?.follow) {
        const tips = refreshGuide();
        if (tips.current === 'guide') {
          if (!tips.map.hidden || tips.shownGuide?.plan || tips.note.hidden) fail('Walk offered while working');
          if (Number.isFinite(plan.progress)) {
            const bar = tips.note.querySelector('.cl-work');
            if (!bar || bar.hidden) fail('Progress missing');
            working++;
          }
        }
      }
      advance(2, () => task() !== key);
    }
    else if (plan.atTill) advance(4, () => task() !== key);
    else if (plan.spot) walk(key,plan);
    else advance(2);
  }
  fail('Exceeded 5,000 actions');
}
