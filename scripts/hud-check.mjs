// Load actual journal checkpoints. Advance the game's UI on each viewport
// change, including the first frame after a district's controls have mounted.
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {readFile} from 'node:fs/promises';
import {installDriver} from './driver.mjs';

const screens = [[390,844],[320,568],[568,320],[667,375],[844,390],[740,600],[768,1024],[1280,720]];

export async function savedHudCheck(browser,url,errors) {
  const chapters = (process.env.CAMP_CHAPTERS || '1,2,3,4,5,6,7,8,9,10').split(',').map(Number);
  const checkpoints = [];
  for (const chapter of chapters) {
    const data = await readFile(join(process.env.CAMP_SAVES,'chapter-'+chapter+'.json'),'utf8');
    const save = JSON.parse(data);
    assert.equal(save.estate.journal.stamped,chapter);
    checkpoints.push(save);
  }
  await checkHud(browser,url,errors,checkpoints);
}

export async function checkHud(browser,url,errors,checkpoints) {
  const seed = Number(process.env.CAMP_SEED || 888);
  const failures = [];
  let checked = 0;
  assert.ok(Number.isInteger(seed) && seed >= 1 && seed <= 65536);
  for (const save of checkpoints) {
    const stamp = save.estate.journal.stamped;
    const page = await browser.newPage({
      locale:process.env.CAMP_LOCALE || 'ru-RU', viewport:{width:390,height:844},
      hasTouch:true, isMobile:browser.browserType().name() !== 'firefox', deviceScaleFactor:.65
    });
    page.setDefaultTimeout(120000);
    page.on('pageerror', e => errors.push(e.message));
    page.on('response', r => {if (r.status()>=400) errors.push(r.status()+' '+r.url());});
    await page.addInitScript(saved => {
      localStorage.setItem('lesnoy-lager-save',JSON.stringify(saved));
      Date.now = () => saved.updated;
    },save);
    await installDriver(page,seed,advanceHud,'low');
    await page.goto(url);
    await page.waitForFunction(() => window.campDriver && !document.querySelector('#boot'));
    for (const [width,height] of screens) {
      await page.setViewportSize({width,height});
      await page.evaluate(async () => {
        window.campDriver(14);
        await document.fonts.ready;
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      // Allow the CSS transitions and the resize observer to settle.
      await page.waitForTimeout(260);
      const issues = await page.evaluate(measureHud,{stamp,gems:save.camp.gems});
      if (issues.length) {
        console.log('HUD',stamp,width,height,issues);
        failures.push([stamp,width,height,issues]);
        if (process.env.CAMP_SHOTS) {
          await page.screenshot({path:join(process.env.CAMP_SHOTS,'hud-'+stamp+'-'+width+'.png'),scale:'css'});
        }
      }
      checked++;
    }
    await page.close();
    console.log('Checked HUD layouts after stamp '+stamp);
  }
  assert.deepEqual(errors,[]);
  assert.deepEqual(failures,[]);
  console.log(checked+' HUD layouts passed, including landscape rotations');
}

// Called from the game's lexical scope. Dismiss the one-off construction
// reveals so they don't obscure the HUD during viewport changes.
function advanceHud(frames) {
  if (b.sheetOpen) b.closeSheet();
  for (const key of [...n.reveals195.pending]) CampRevealQueue195.ack(n.reveals195,key);
  h.renderer.render = () => {};
  h.resize();
  for (let frame=0;frame<frames;frame++) It(W+40);
}

export async function measureHud({stamp,gems}) {
  window.campDriver(3);
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const selectors = 'button,summary,.sale-slip,.parcel-desk,.camp-lesson,.hk-coins,.hk-gems,.camp-compass.on,.hud-hearts,.wl.price,.wl.bagk,.wl.timer,.wl.bub,.wl.wishk,.wl.hp';
  const controls = Array.from(document.querySelectorAll('#ui :is('+selectors+')')).filter(el => {
    const style = getComputedStyle(el);
    // A keyboard shortcut on the 3D sign only paints its focus outline.
    if (el.matches('.hg38-pick:not(:focus-visible)') && style.pointerEvents === 'none') return false;
    return el.offsetWidth && el.offsetHeight && style.visibility==='visible' && Number(style.opacity)>0;
  });
  const boxes = controls.map(el => el.getBoundingClientRect());
  const issues = [];
  const visible = selector => controls.some(el => el.matches(selector));
  for (const selector of ['.hk-coins','.camp-journal-button','.hk-set','.camp-view40']) {
    if (!visible(selector)) issues.push('Missing '+selector);
  }
  if (visible('.hk-gems') !== (gems>0)) issues.push('Unexpected gem counter');
  if (stamp===10 && visible('.camp-lesson.story-cue')) issues.push('Stale campaign cue');
  for (const [i,el] of controls.entries()) {
    const r = boxes[i];
    if (r.x<-1 || r.y<-1 || r.right>innerWidth+1 || r.bottom>innerHeight+1) {
      issues.push(el.className+' outside viewport');
    }
    if (el.matches('button:enabled') && getComputedStyle(el).pointerEvents !== 'none') {
      const hit = document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
      if (!el.contains(hit)) issues.push(el.className+' covered by '+hit?.className);
    }
    for (let j=0;j<i;j++) {
      if (controls[j].contains(el) || el.contains(controls[j])) continue;
      const s = boxes[j];
      const dx = Math.min(r.right,s.right)-Math.max(r.left,s.left);
      const dy = Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top);
      if (dx>=3 && dy>=3) issues.push(el.className+' × '+controls[j].className);
    }
  }
  return issues;
}
