// Exercise the real load path with a completed journal. This is a save
// fixture, independent from the fresh-player route in browser-check.mjs.
import assert from 'node:assert/strict';
import {letters, chapters} from '../src/js/campaign.js';

export async function checkEpilogue(browser, url, errors) {
  const page = await browser.newPage({locale:'en-US', reducedMotion:'reduce',
    viewport:{width:930,height:610}, deviceScaleFactor:.52});
  page.setDefaultTimeout(120000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => {if (r.status()>=400) errors.push(r.status()+' '+r.url());});
  page.on('console', m => {if(m.type()==='error') errors.push(m.text());});
  const journal = {stamped:10, trade:'axe', settlementPage:true, freightPage:true,
    keepsake:{trains:12, exports:3, tours:5}};
  await page.addInitScript(journal => {
    localStorage.setItem('lesnoy-lager-save', JSON.stringify({
      schema:5, hero:'forester', settings:{lang:'en'}, camp:{coins:315}, estate:{journal}
    }));
  }, journal);
  await page.goto(url);
  const last = letters.at(-1)[1];
  await page.locator('.letter-intro').filter({hasText:last}).waitFor();
  await page.locator('#boot').waitFor({state:'detached'});
  await page.locator('.camp-journal-button').click();
  await page.locator('.camp-letter p').filter({hasText:last}).waitFor();
  assert.equal(await page.locator('.camp-letter button.sealed').count(), chapters.length);
  assert.equal(await page.locator('.ranger-voice button').isVisible(),false);
  await page.getByRole('button',{name:'Letter from town'}).click();
  await page.locator('.camp-letter p').filter({hasText:letters.at(-2)[1]}).waitFor();
  await page.getByRole('button',{name:'Final entry'}).click();
  await page.locator('.camp-letter p').filter({hasText:last}).waitFor();
  assert.equal(await page.locator('[data-cj=claim]').isVisible(), false);
  await page.locator('.camp-letter button[data-page="6"]').click();
  await page.locator('.camp-letter p').filter({hasText:letters[6][1]}).waitFor();
  const saved = await page.evaluate(()=>JSON.parse(localStorage.getItem('lesnoy-lager-save')));
  assert.equal(saved.camp.coins,315);
  assert.deepEqual(saved.estate.journal.keepsake,journal.keepsake);
  assert.deepEqual(errors,[]);
  console.log('English epilogue, keepsake and past chapter replay passed');
  await page.close();
}
