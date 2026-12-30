// Run in a fresh browser profile. Isolated frame drivers run against source.
import {checkSounds} from "./sound-check.mjs";
import {checkPhotos} from './photo-check.mjs';
import {checkLanding} from './landing-check.mjs';
import {savedHudCheck} from './hud-check.mjs';
import {versionCheck} from './offline/version-check.mjs';
import {checkOffline} from './offline-check.mjs';
import {checkRender} from './render-check.mjs';
import {checkRecovery} from './recovery-check.mjs';
import {checkCampaign} from './campaign-check.mjs';
import {checkEpilogue} from './epilogue.mjs';
import {chromium,firefox,webkit} from 'playwright';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {existsSync} from 'node:fs';
import assert from 'node:assert/strict';

const engine = process.env.CAMP_BROWSER || 'chromium';
assert.ok(['chromium','firefox','webkit'].includes(engine));
const campaign = process.argv.includes('--campaign');
const render = process.argv.includes('--render');
const useSource = campaign || render || process.argv.includes('--hud-only');
if (!useSource) assert.ok(existsSync('dist/play/index.html'), 'Run npm run build first');
const port = Number(process.env.CAMP_TEST_PORT || 4174);
let server, browser;
const errors = [];
async function serve(online) {
  if (online) {
    server = spawn(process.execPath,['scripts/serve.mjs',useSource ? 'src' : 'dist',String(port)],
      {stdio:['ignore','pipe','inherit']});
    await Promise.race([once(server.stdout,'data'), once(server,'exit').then(() => {throw Error('Test server failed');})]);
  } else {
    const stopped=once(server,'exit');
    server.kill();
    await stopped;
    server=null;
  }
}
try {
  await serve(true);
  const headless = process.env.CAMP_HEADED !== '1';
  const options = engine === 'chromium' ? {
    executablePath: process.env.CHROMIUM || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined),
    args:['--enable-unsafe-swiftshader']
  } : {};
  if (engine === 'firefox' && process.env.LIBGL_ALWAYS_SOFTWARE === '1') {
    options.firefoxUserPrefs = {'webgl.force-enabled':true};
  }
  const type = {chromium,firefox,webkit}[engine];
  const url = 'http://127.0.0.1:'+port+(useSource ? '/' : '/play/');
  if (process.argv.includes('--offline')) {
    await checkOffline(type,{headless,...options},url,errors,serve);
  } else {
    browser = await type.launch({headless,...options});
    console.log(engine,browser.version());
    await runChecks(browser,url);
  }
} catch (error) {
  const page = browser?.contexts()[0]?.pages()[0];
  if (page) console.error(await page.locator('body').innerText().catch(() => 'Page unavailable'));
  throw error;
} finally {
  if (errors.length) console.error(errors);
  await browser?.close();
  server?.kill();
}

async function runChecks(browser,url) {
  if(process.argv.includes('--scenery')) {
    assert.ok(!useSource,"Scenery checks use the packaged build");
    await (await import('./scenery-check.mjs')).checkScenery(browser,url,errors);
  } else if(process.argv.includes('--boom')) {
    assert.ok(useSource && process.env.CAMP_SAVES,"Use --render --boom with CAMP_SAVES");
    await (await import('./boom-check.mjs')).checkBoom(browser,url,errors);
  } else if(process.argv.includes('--models')) {
    await (await import('./models-check.mjs')).checkModels(browser,url,errors,useSource);
  } else if(process.argv.includes('--mail')) {
    await (await import('./mail-check.mjs')).checkNorthMail(browser,url,errors);
  } else if(process.argv.includes('--entrance')) {
    await (await import('./entrance-check.mjs')).checkEntrance(browser,url,errors);
  } else if(process.argv.includes('--sounds')) {
    await checkSounds(browser,url,errors);
  } else if (process.argv.includes('--landing')) {
    await checkLanding(browser,url,errors);
  } else if (process.argv.includes('--photos') && !useSource) {
    await checkPhotos(browser,url,errors);
  } else if (process.argv.includes('--versions')) {
    await versionCheck(browser);
  } else if (render) {
    await checkRender(browser,url,errors);
  } else if (process.argv.includes('--hud-only')) {
    await savedHudCheck(browser,url,errors);
  } else if (campaign) {
    await checkCampaign(browser,url,errors);
  } else if (process.argv.includes('--recovery')) {
    await checkRecovery(browser, url, errors);
  } else if (process.argv.includes('--epilogue')) {
    await checkEpilogue(browser, url, errors);
  } else {
    await checkOpening(browser, url, errors);
  }
}

async function checkOpening(browser, url, errors) {
  const page = await browser.newPage({locale:'ru-RU', viewport:{width:390,height:844}, hasTouch:true, isMobile:engine!=='firefox', deviceScaleFactor:0.65});
  page.setDefaultTimeout(120000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type()==='error' || m.text().includes('THREE.Material:')) errors.push(m.text()); });
  page.on('response', r => {if (r.status()>=400) errors.push(r.status()+' '+r.url());});
  const capture = name => process.env.CAMP_SHOTS && page.screenshot({
    path: process.env.CAMP_SHOTS+'/'+name+'.png', scale:'css', timeout:120000
  });
  const save = () => page.evaluate(() => JSON.parse(localStorage.getItem('lesnoy-lager-save')));
  const cue = key => page.locator('.camp-lesson[data-lesson="'+key+'"]:visible');
  const assertFits = async selector => {
    const element = page.locator(selector);
    await element.waitFor();
    await element.evaluate(async el => {
      await document.fonts.ready;
      // The sheet slides into the viewport. Only measure its settled bounds.
      const animations = [el, el.parentElement].flatMap(node => node.getAnimations());
      await Promise.allSettled(animations.filter(a=>a.effect.getTiming().iterations !== Infinity).map(a=>a.finished));
    });
    const rect = await element.boundingBox(), screen = page.viewportSize();
    assert.ok(rect && rect.x >= -1 && rect.y >= -1 && rect.x+rect.width <= screen.width+1 && rect.y+rect.height <= screen.height+1, selector + ' clipped ' + JSON.stringify(rect));
  };
  await page.goto(url);
  await page.locator('.hcard[data-hero=goblin]').tap();
  await page.locator('.front45-confirm').tap();
  await page.locator('.letter-intro').waitFor();
  await cue('move').waitFor();
  assert.equal((await save()).hero,'goblin');
  await assertFits('.camp-lesson');
  assert.match(await cue('move').innerText(),/пальцем/);
  const marker = '.camp-compass.on[data-target=tree]';
  await assertFits(marker);
  assert.equal(await page.locator(marker).evaluate(el => getComputedStyle(el).pointerEvents), 'none');
  await capture('mobile');
  console.log('Mobile launch and hero selection passed');
  await page.locator('.camp-journal-button').tap();
  await assertFits('.camp-journal-sheet');
  assert.equal(await page.locator('.camp-letter nav button').count(),10);
  const voice = page.locator('.ranger-voice button');
  const clips = [];
  page.on('request', req => {
    if (req.url().includes('/world/voice/')) clips.push(req.url().split('/').pop());
  });
  assert.equal(await voice.getAttribute('aria-label'), 'Послушать Семёна');
  await capture('journal');
  assert.deepEqual(clips, []);
  await voice.tap();
  await page.locator('.ranger-voice [data-state=playing]').waitFor({timeout:30000});
  assert.deepEqual(clips, ['01.mp3']);
  console.log('On-demand Russian narration passed');
  await page.locator('.camp-letter button[data-page="9"]').tap();
  await page.locator('.camp-journal-sheet[data-chapter="10"]').waitFor();
  assert.equal(await page.locator('[data-cj=claim]').isVisible(),false);
  assert.equal(await voice.isVisible(),false);
  assert.equal(await voice.getAttribute('aria-pressed'), 'false');
  await page.locator('.camp-letter button[data-page="0"]').tap();
  assert.equal(await voice.getAttribute('data-state'),'idle');
  await page.locator('.camp-journal-sheet .close').first().tap();
  assert.deepEqual(clips,['01.mp3']);
  console.log('Chapter navigation passed');
  if (process.argv.includes('--journey') || process.env.CAMP_FULL_RUN === '1') {
    await cue('move').locator('.cl-map').tap();
    await cue('timber').filter({hasText:'2/4'}).waitFor();
    await page.locator('.camp-journal-button').filter({hasText:'Брёвна 2/4'}).waitFor();
    await cue('timber').locator('.cl-map').tap();
    for (const step of ['stock','till','stamp']) {
      const action=cue(step).locator('.cl-map');
      await action.waitFor();
      console.log('Reached '+step);
      await action.tap();
    }
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem('lesnoy-lager-save')).estate.journal.stamped===1);
    assert.equal((await save()).progress.sold,4);
    const receipt = cue('letter').locator('.cl-reward');
    await receipt.waitFor();
    assert.equal(await receipt.innerText(),'+12');
    await capture('paid');
    await cue('letter').locator('.cl-dismiss').tap();
    const bench = cue('benchRoute79').locator('.cl-map').filter({hasText:'К верстаку'});
    await bench.tap();
    console.log('Reached workbench site');
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem('lesnoy-lager-save')).buildings.workbench?.state==='done');
    assert.ok((await save()).progress.sold >= 4);
    const card = page.locator('[data-construction-reveal]');
    await card.waitFor();
    await capture('bench');
    await card.locator('[data-k="close"]').tap();
    // Closing a reveal acknowledges it on the next game tick. Reload only
    // after that acknowledgement has reached persistent storage.
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem('lesnoy-lager-save')).estate.reveals195.seen.includes('native:workbench'));
    await page.goto(url+'?hero=forester');
    await page.locator('#boot').waitFor({state:'detached'});
    assert.equal((await save()).hero,'goblin');
    assert.equal((await save()).estate.journal.stamped,1);
    assert.equal((await save()).buildings.workbench.state,'done');
    assert.equal(await card.count(),0);
    assert.equal(await page.locator('.select').count(),0);
    await assertFits('.camp-journal-button');
    await cue('upgradeStarter228').locator('.cl-map').tap();
    const workshop = page.locator('.sheet-wrap').filter({has:page.locator('.wbv-buy')});
    await workshop.locator('.wbv-buy').waitFor();
    await workshop.locator('[data-k="close"]').tap();
    console.log('First delivery, payment, reward, chapter two construction, reload and manual workshop access passed');
    await page.locator('.camp-journal-button').tap();
    const pin = page.locator('.folio62-foot [data-cj=guide]');
    await assertFits('.camp-journal-sheet');
    await pin.waitFor();
    assert.equal(await pin.getAttribute('aria-pressed'),'false');
    await capture('guide-journal');
    await pin.tap();
    await assertFits('.camp-lesson[data-lesson=guide]');
    assert.equal((await save()).estate.journal.guide,true);
    const step = await cue('guide').locator('.cl-copy small').innerText();
    assert.match(step,/ГЛАВА 2|Глава 2/);
    await capture('guide');
    await page.reload();
    await page.locator('#boot').waitFor({state:'detached'});
    await cue('guide').waitFor();
    assert.equal((await save()).estate.journal.guide,true);
    await cue('guide').locator('.cl-dismiss').tap();
    assert.equal((await save()).estate.journal.guide,undefined);
    assert.equal((await save()).hero,'goblin');
    assert.equal((await save()).estate.journal.stamped,1);
    console.log('Chapter guide pin, restore and dismissal passed');
  }
  await page.setViewportSize({width:844,height:390});
  await page.waitForTimeout(500);
  await assertFits('.camp-journal-button');
  assert.deepEqual(errors,[]);
  console.log('Landscape HUD and resources passed');
}
