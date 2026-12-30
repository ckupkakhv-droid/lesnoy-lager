// Replace the animation scheduler in this isolated page only. Keep the game
// free of test globals and fail explicitly if the integration points move.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

export async function installDriver(page, seed, driver, quality) {
  // The truck pose and mine rail coordinates are now local to the
  // late scenery modules. Only inspection code needs the same names here.
  const source = 'import {railBed} from "./freight.js";import {haulPose} from "./skidway.js";\n' +
    await readFile('src/js/main.js','utf8');
  const scheduler = `h.snapCamera(), requestAnimationFrame((N) => {
    W = N, requestAnimationFrame(It);
  }), vo(1);`;
  const seedDefault = 'function campRestoreRuntime(save, seed = (Date.now() & 65535) + 1)';
  const scheduleNext = '\n    requestAnimationFrame(It);';
  const warmup = 'await warmCampView(h, Zo, vt, rt);';
  for (const anchor of [scheduler, seedDefault, warmup, scheduleNext]) {
    assert.equal(source.split(anchor).length, 2, 'Update the test harness for ' + anchor);
  }
  let body = source.replace(seedDefault, 'function campRestoreRuntime(save, seed = ' + seed + ')')
    .replace(warmup, '')
    .replace(scheduleNext, '')
    .replace(scheduler, () => `h.snapCamera(), window.campDriver = (${driver}), vo(1);`);
  if (quality) {
    const startup = 't.stats.sessions++,';
    assert.equal(body.split(startup).length,2);
    body = body.replace(startup, 't.settings.quality='+JSON.stringify(quality)+', '+startup);
  }
  await page.route('**/js/main.js*', route => route.fulfill({contentType:'text/javascript',body}));
}
