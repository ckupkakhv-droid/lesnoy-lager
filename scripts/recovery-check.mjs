// Production bundle and real browser storage. All profiles, downloads and
// simulated faults belong to this isolated test, never to the user's game.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

export async function checkRecovery(browser, url, errors) {
  const slot = 'lesnoy-lager-save';
  const context = await browser.newContext({
    locale:'ru-RU', viewport:{width:720,height:540}, deviceScaleFactor:.52,
    acceptDownloads:true, reducedMotion:'reduce'
  });
  const page = await context.newPage();
  page.setDefaultTimeout(180000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type()==='error') errors.push(m.text()); });
  page.on('response', r => {if (r.status()>=400) errors.push(r.status()+' '+r.url());});
  const read = (suffix='') => page.evaluate(key=>localStorage.getItem(key),slot+suffix);
  const saved = async () => JSON.parse(await read());
  const open = async (recovered=false) => {
    await page.locator('#boot').waitFor({state:'detached'});
    if (recovered) {
      await page.locator('.camp-backup-used').waitFor();
      await snapshot('backup');
      await page.locator('.town46-away [data-k=take]').click();
    }
    await page.locator('[data-k=settings]').waitFor();
  };
  const upload = (el,raw) => el.setInputFiles({name:'camp.json',mimeType:'application/json',buffer:Buffer.from(raw)});
  const snapshot = name => process.env.CAMP_SHOTS && page.screenshot({
    path:process.env.CAMP_SHOTS+'/'+name+'.png',scale:'css',timeout:120000
  });
  await page.goto(url);
  await page.locator('.front45-confirm').waitFor();
  const select = page.locator('.camp-resume-entry input');
  const dialog = page.locator('.camp-resume-dialog[open]');
  const seed = {
    game:'lesnoy-lager',format:1,slot,
    save:{schema:4,hero:'goblin',settings:{quality:'low',music:false},camp:{level:2,coins:227},estate:{journal:{stamped:1}}}
  };
  // Reject malformed backups, another game and a newer schema. Backing
  // out of a valid preview must also leave the active slot alone.
  for (const raw of ['{', JSON.stringify({...seed,game:'other'}),
    JSON.stringify({...seed,save:{...seed.save,schema:999}}), JSON.stringify(seed)]) {
    await upload(select,raw);
    await dialog.waitFor();
    assert.equal(await dialog.locator('[data-resume-play]').isVisible(),raw===JSON.stringify(seed));
    await dialog.locator('[data-resume-close]').click();
    assert.equal(await read(),null);
  }
  await upload(select, JSON.stringify(seed));
  await dialog.waitFor();
  await Promise.all([page.waitForEvent('load'), dialog.locator('[data-resume-play]').click()]);
  await open();
  const first = await saved();
  assert.equal(first.hero,'goblin');
  assert.equal(first.camp.coins,227);
  assert.equal(first.schema,5);
  assert.equal(first.estate.journal.stamped,1);
  console.log('Invalid previews, cancellation and schema 4 migration passed');

  // Capture a file via the browser download event, then read the same
  // bytes via the ordinary settings file picker and confirmation.
  const settings = page.locator('[data-k=settings-sheet]');
  await page.locator('[data-k=settings]').click();
  await settings.locator('.camp-files summary').click();
  const [file] = await Promise.all([page.waitForEvent('download'),settings.locator('[data-backup]').click()]);
  const raw = await readFile(await file.path(),'utf8');
  assert.equal(JSON.parse(raw).save.camp.coins,227);
  await file.delete();
  await upload(settings.locator('.camp-files input[type=file]'),raw);
  await settings.locator('[data-apply]').waitFor();
  await snapshot('restore');
  await settings.locator('[data-cancel]').click();
  assert.equal(await settings.locator('[data-apply]').isVisible(),false);
  await settings.locator('[data-k=close]').click();
  console.log('Download and settings restore preview passed');

  const lost = await page.evaluate(()=>{
    const gl = document.getElementById('c').getContext('webgl2');
    const ext = gl.getExtension('WEBGL_lose_context');
    if (!ext) return false;
    window.restoreImage = ()=>ext.restoreContext();
    ext.loseContext();
    return true;
  });
  if (lost) {
    await page.locator('.camp-recovery').waitFor();
    await snapshot('context');
    await page.evaluate(()=>window.restoreImage());
    await page.locator('.camp-recovery').waitFor({state:'detached'});
    await page.waitForFunction(()=> {
      const c = document.getElementById('c');
      const gl = c.getContext('webgl2');
      return !gl.isContextLost() && gl.drawingBufferWidth>0;
    });
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    // A non-lost WebGL context can still show a blank canvas. Sample the
    // middle of the scene, outside menu buttons and training panels.
    const picture = await page.screenshot({clip:{x:242,y:120,width:228,height:204},scale:'css'});
    const colors = await page.evaluate(async data=>{
      const bitmap = await createImageBitmap(new Blob([data],{type:'image/png'}));
      const ctx = document.createElement('canvas').getContext('2d');
      ctx.drawImage(bitmap,0,0,96,96);
      const rgba = ctx.getImageData(0,0,96,96).data;
      bitmap.close();
      const colors = new Set();
      for (let i=0;i<rgba.length;i+=4)
        colors.add((rgba[i]>>4)*256+(rgba[i+1]>>4)*16+(rgba[i+2]>>4));
      return colors.size;
    },new Uint8Array(picture));
    assert.ok(colors>16,'Blank camp after context restore, colors=' + colors);
    await snapshot('restored');
    assert.equal((await saved()).estate.journal.stamped,1);
    console.log('WebGL loss, restore and saved chapter passed');
  } else console.log('WEBGL_lose_context unavailable on this engine');

  // Place a newer save in the shared origin from another page. The first
  // page must not overwrite it when a toggle tries to autosave.
  const other = await context.newPage();
  await other.route(url+'other.html',route=>route.fulfill({
    contentType:'text/html',body:'<!doctype html><link rel="icon" href="data:,"><title>Save test</title>'
  }));
  await other.goto(url+'other.html');
  const newer = await other.evaluate(key=>{
    const value = JSON.parse(localStorage.getItem(key));
    value.updated += 100;
    value.camp.coins = 358;
    const raw = JSON.stringify(value);
    localStorage.setItem(key,raw);
    return raw;
  },slot);
  await page.locator('[data-k=settings]').click();
  await settings.locator('[data-a=sound][data-v="0"]').click();
  await settings.locator('[data-refresh]').waitFor();
  await page.locator('.camp-save-warning .camp-file-status').waitFor();
  assert.ok(await settings.locator('[data-refresh]').evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight));
  await snapshot('conflict');
  assert.equal(await read(),newer);
  await Promise.all([page.waitForEvent('load'), settings.locator('[data-refresh]').click()]);
  await open();
  assert.equal((await saved()).camp.coins,358);
  await other.close();
  console.log('Conflicting saves and reload of newest camp passed');

  // Simulate power loss with a damaged primary record, then a later
  // edition of the game. Both must keep the last valid backup intact.
  for (const [main,issue] of [['{',false],['{"schema":999,"camp":{}}',true]]) {
    await page.addInitScript(({slot,main,backup,issue})=>{
      const once='tested-'+issue;
      if (sessionStorage.getItem(once)) return;
      sessionStorage.setItem(once,'yes');
      localStorage.setItem(slot,main);
      localStorage.setItem(slot+'.bak',backup);
    },{slot,main,issue,backup:newer});
    await page.reload();
    await open(!issue);
    if (issue) {
      await page.locator('.camp-alert').waitFor();
      assert.equal(await read(),main);
    } else {
      assert.equal((await saved()).camp.coins,358);
    }
    assert.equal(JSON.parse(await read('.bak')).camp.coins,358);
  }
  console.log('Damaged primary record and newer edition protection passed');

  // On mobile, even if the quota is exhausted the user must be able to
  // open settings and download an up-to-date copy of this session.
  await page.setViewportSize({width:320,height:568});
  await page.addInitScript(({slot,newer})=>{
    if (sessionStorage.getItem('quota')) return;
    sessionStorage.setItem('quota','tested');
    localStorage.setItem(slot,newer);
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key,value) {
      if (key===slot) throw new DOMException('Full','QuotaExceededError');
      return set.call(this,key,value);
    };
  },{slot,newer});
  await page.reload();
  await open();
  await page.locator('.camp-alert').waitFor();
  await snapshot('full');
  await page.locator('[data-k=settings]').click();
  assert.match(await settings.locator('.camp-file-status').innerText(),/Браузер/);
  await snapshot('rescue');
  await settings.locator('[data-a=sound][data-v="0"]').click();
  const [backup] = await Promise.all([page.waitForEvent('download'),settings.locator('[data-backup]').click()]);
  const copy = JSON.parse(await readFile(await backup.path(),'utf8'));
  assert.equal(copy.save.camp.coins,358);
  assert.equal(copy.save.settings.sound,false);
  assert.equal(await read(),newer);
  await backup.delete();
  console.log('Storage full and rescue file passed');

  // A damaged record with no backup must be explained before starting over.
  await page.addInitScript(key=>{
    localStorage.setItem(key,'broken');
    localStorage.removeItem(key+'.bak');
  },slot);
  await page.reload();
  await dialog.waitFor();
  assert.match(await dialog.innerText(),/Не удалось прочитать/);
  await snapshot('damaged');
  await dialog.locator('[data-resume-close]').click();
  await upload(select,raw);
  await dialog.locator('[data-resume-play]').waitFor();
  assert.equal(await read(),'broken');
  console.log('Broken save and file rescue before choosing a hero passed');
  assert.deepEqual(errors,[]);
  await context.close();
}
