import {activePackage,packageNames} from './cache-names.js';

const marker = document.querySelector('meta[name=camp-package]');
const names = marker && packageNames(document.baseURI);
const own = worker => worker?.scriptURL===names.worker;
let view, job, last, reason='';

// Keep the current action in reach on rotation. Once the player scrolls
// away from the section, preserve their new position instead.
if (names) window.addEventListener('resize',()=>{
  const current=view;
  if (!current?.follow || !current.panel.open || !current.panel.isConnected) return;
  requestAnimationFrame(()=>{
    if (current===view && current.follow) reveal(current);
  });
});

function reveal(current) {
  const panel=current.panel;
  if (!panel.open || !panel.isConnected) return;
  current.follow=true;
  const target=panel.offsetHeight>innerHeight-100 ?
    panel.querySelector('[data-copy-confirm]:not([hidden]),button:not([hidden])') || panel : panel;
  target.scrollIntoView({block:'nearest'});
}

function show() {
  if (!view?.panel.isConnected) return;
  const {panel,ru}=view;
  const previous=panel.dataset.state;
  const w=(a,b)=>ru?a:b;
  const hasCopy=!!last;
  const same=last?.version===marker.content && !last?.repair;
  const old=hasCopy && !same && !last?.repair;
  const progress=panel.querySelector('progress');
  const label=panel.querySelector('[data-copy-state]');
  const start=panel.querySelector('[data-copy-start]');
  const remove=panel.querySelector('[data-copy-remove]');
  const stop=panel.querySelector('[data-copy-cancel]');
  const confirm=panel.querySelector('[data-copy-confirm]');
  const size=ru ? marker.dataset.size.replace('.',',')+' МБ' : marker.dataset.size+' MB';
  const fallback=w('Теперь та же ссылка работает без сети.','You can open the same game link without a connection.');
  const messages={
    ready:w('Игра сохранена. ','Game saved. ')+fallback,
    old:w('Доступна новая версия. Текущая копия останется доступна до конца обновления.',
      'An update is available. You can use the current copy until the update finishes.'),
    none:w('Скачай игру вместе с главами, звуками и письмами Семёна. Прогресс хранится отдельно.',
      'Save the game, chapters, sounds and Semyon’s letters. Your progress is stored separately.'),
    removed:w('Файлы игры удалены с устройства. Твой лагерь сохранён.','The downloaded files were removed. Your camp is safe.'),
    ask:w('Удалить скачанные файлы? Лагерь и настройки останутся на устройстве.',
      'Remove the downloaded files? Your camp and settings will stay on this device.'),
    busy:w('Другая вкладка уже обновляет файлы игры.','Another tab is updating the game files.'),
    blocked:w('Браузер ограничил доступ к хранилищу. Разреши хранение данных сайта.',
      'Storage is unavailable. Allow site data in your browser.'),
    storage:w('Не хватило места. Освободи место на устройстве и повтори загрузку.',
      'There is not enough space. Free some storage and try again.'),
    failed:w('Не удалось скачать все файлы. Проверь связь и попробуй снова.',
      'Could not download all files. Check your connection and try again.'),
    stale:w('На сервере другая версия. Перезагрузи игру перед скачиванием.',
      'The version on the server has changed. Reload the game before downloading.'),
    repair:w('Браузер очистил часть файлов. Скачай игру заново.',
      'Your browser cleared some files. Download the game again.'),
    canceled:w('Загрузка отменена.','Download canceled.'),
    checking:w('Проверяем файлы…','Checking files…'),
    deleting:w('Удаляем скачанные файлы…','Removing downloaded files…'),
    locked:w('Для этого адреса уже установлено другое приложение.','Another app is installed at this address.'),
    unavailable:w('Не удалось удалить файлы. Попробуй ещё раз.','Could not remove the files. Try again.')
  };
  const status=reason || (last?.repair?'repair':old?'old':same?'ready':'none');
  let text=messages[status] || messages.none;
  const pending=!!job;
  const confirming=reason==='ask';
  const busy=pending || reason==='checking';
  if(job?.kind==='download') text=w('Скачиваем игру…','Downloading game…');
  if(!pending && old && ['failed','storage','stale','canceled'].includes(reason)) {
    text+=' '+w('Предыдущая копия доступна.','Your previous copy is available.');
  }
  if(label.textContent!==text) label.textContent=text;
  const current=pending?job.kind:status;
  if(previous!==current) panel.dataset.state=current;
  start.hidden=busy || confirming || same || reason==='blocked' || reason==='locked';
  remove.hidden=busy || !hasCopy || confirming;
  stop.hidden=job?.kind!=='download' || job.closing;
  confirm.hidden=!confirming;
  const title=w(old?'Обновить':'Скачать',old?'Update':'Download')+' · '+size;
  if(start.textContent!==title) start.textContent=title;
  progress.hidden=job?.kind!=='download';
  const bar=panel.querySelector('[data-copy-progress]');
  bar.hidden=progress.hidden;
  if (!bar.hidden) {
    progress.value=job.percent;
    bar.textContent=job.percent+'%';
  }
  panel.querySelector('[data-copy-hint]').hidden=!same || busy || confirming || reason==='repair';
  if(panel.open && previous!==panel.dataset.state && reason!=='checking') {
    reveal(view);
  }
}

function state(value) {
  reason=value;
  show();
}

async function register() {
  const api=navigator.serviceWorker;
  const existing=await api.getRegistration(names.scope);
  if (existing?.scope===names.scope && [existing.active,existing.installing,existing.waiting].some(w=>w && !own(w))) throw Error('locked');
  const reg=await api.register(names.worker,{scope:names.scope,updateViaCache:'none'});
  if(!own(reg.active) || reg.active.state!=='activated') {
    const sw=reg.installing || reg.waiting || reg.active;
    if(!own(sw)) throw Error('failed');
    await new Promise((resolve,reject)=>{
      function finish(error) {
        clearTimeout(timer);
        sw.removeEventListener('statechange',check);
        if(error) reject(error); else resolve();
      }
      function check() {
        if(sw.state==='activated') finish();
        if(sw.state==='redundant') finish(Error('failed'));
      }
      const timer=setTimeout(()=>finish(Error('failed')),25000);
      sw.addEventListener('statechange',check);
      check();
    });
  }
  return reg;
}

const hash=async data=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),
  b=>b.toString(16).padStart(2,'0')).join('');

async function fetchFile(relative,control) {
  const url=new URL(relative,names.scope);
  if(!url.href.startsWith(names.scope)) throw Error('failed');
  const timer=setTimeout(()=>control.abort(),45000);
  try {
    const response=await fetch(url,{headers:{'X-Camp-Download':'1'},cache:'reload',mode:'same-origin',redirect:'error',signal:control.signal});
    if(response.status!==200) throw Error('failed');
    const data=await response.arrayBuffer();
    return {url:url.href,data,type:response.headers.get('Content-Type')};
  } finally { clearTimeout(timer); }
}

async function catalog(control) {
  const {data}=await fetchFile('camp-files.json',control);
  const pkg=JSON.parse(new TextDecoder().decode(data));
  if(pkg.version!==marker.content) throw Error('stale');
  if(!(pkg.bytes>0) || !Array.isArray(pkg.files) || !pkg.files.some(row=>row[0]==='index.html')) throw Error('failed');
  return pkg;
}

async function install(task) {
  const {control}=task;
  const pkg=await catalog(control);
  const name=names.prefix+crypto.randomUUID();
  const target=await caches.open(name);
  let index=0,bytes=0,finished=false;
  async function fill() {
    while(index<pkg.files.length && !control.signal.aborted) {
      const [file,size,checksum]=pkg.files[index++];
      const {url,data,type}=await fetchFile(file,control);
      if(size!==data.byteLength || await hash(data)!==checksum) throw Error('failed');
      await target.put(url,new Response(data,{headers:{'Content-Type':type || 'application/octet-stream'}}));
      bytes+=size;
      const pct=Math.min(99,Math.floor(bytes*100/pkg.bytes));
      if(pct!==task.percent) { task.percent=pct; show(); }
    }
  }
  try {
    // All requests must have finished, including failed lanes, before deleting
    // a partial package. Do not write to the active cache during installation.
    let firstError;
    await Promise.all(Array.from({length:5},async()=>{
      try { await fill(); }
      catch (error) { firstError ||= error; control.abort(); }
    }));
    if(firstError) throw firstError;
    if(control.signal.aborted || bytes!==pkg.bytes || (await target.keys()).length!==pkg.files.length) throw Error('failed');
    task.closing=true;
    show();
    const reg=await register();
    const data={name,version:pkg.version,count:pkg.files.length};
    const meta=await caches.open(names.meta);
    // Single publication point. Previous package still exists if this fails.
    await meta.put(names.marker,new Response(JSON.stringify(data)));
    finished=true;
    last=data;
    refreshWorker(reg);
    task.percent=100;
  } finally {
    if(!finished) await caches.delete(name).catch(()=>{});
  }
}

function refreshWorker(reg) {
  // A concurrent browser update can retire the worker after publication.
  try { reg.active?.postMessage('camp-refresh'); } catch {}
}

async function removeCopy() {
  const reg=await navigator.serviceWorker.getRegistration(names.scope);
  await cleanup(null);
  await caches.delete(names.meta);
  if(reg?.scope===names.scope && own(reg.active)) {
    refreshWorker(reg);
    await reg.unregister();
  }
  last=null;
}

async function cleanup(keep) {
  const list=await caches.keys();
  for(const name of list) {
    if(name.startsWith(names.prefix) && name!==keep) await caches.delete(name);
  }
}

async function change(kind) {
  if(job) return;
  const task=job={kind,control:new AbortController(),percent:0,closing:false,canceled:false};
  state(kind==='remove'?'deleting':'');
  let result='';
  const run=async lock=>{
    if(!lock) {
      // Firefox may report a rejected lock callback as an uncaught page
      // error, even when the request promise is handled. This is normal UI.
      result='busy';
      return;
    }
    const active=await activePackage(names);
    await cleanup(active?.name);
    if(kind==='remove') return removeCopy();
    await install(task);
    await cleanup(last?.name).catch(()=>{});
  };
  try {
    await navigator.locks.request(names.lock,{ifAvailable:true},run);
    if(!result && kind==='remove') result='removed';
  } catch(error) {
    result=task.canceled?'canceled':error.name==='QuotaExceededError'?'storage':
      ['locked','stale'].includes(error.message)?error.message:kind==='remove'?'unavailable':'failed';
  } finally {
    job=null;
    state(result);
  }
}

async function inspect(current) {
  if(job) return show();
  state('checking');
  try {
    const data=await activePackage(names);
    const ok=!data || (await (await caches.open(data.name)).keys()).length===data.count;
    const reg=data && await navigator.serviceWorker.getRegistration(names.scope);
    if(view!==current || job) return;
    const repair=!!data && (!ok || !own(reg?.active));
    last=repair ? {...data,repair:true} : data;
    state(repair?'repair':'');
  } catch {
    if(view===current && !job) state('blocked');
  }
}

export function offlineSetting(tools,ru) {
  try {
    if(!tools || !marker || !window.isSecureContext || !navigator.serviceWorker || !navigator.locks ||
       !('caches' in window) || !crypto.subtle || !crypto.randomUUID) return;
  } catch { return; }
  const panel=document.createElement('details');
  const w=(a,b)=>ru?a:b;
  panel.className='camp-storage camp-offline';
  panel.innerHTML='<summary>'+w('Игра без сети','Offline play')+'</summary>'+
    '<p role="status" data-copy-state></p>'+
    '<progress aria-label="'+w('Скачивание','Download')+'" max="100" hidden></progress><span data-copy-progress hidden></span>'+
    '<div class="camp-storage-buttons">'+
    '<button type="button" data-copy-start hidden></button>'+
    '<button type="button" data-copy-cancel hidden>'+w('Отменить','Cancel')+'</button>'+
    '<button type="button" data-copy-remove hidden>'+w('Удалить файлы','Remove files')+'</button></div>'+
    '<div data-copy-confirm hidden><button type="button" data-copy-keep>'+w('Оставить','Keep files')+'</button> '+
    '<button type="button" data-copy-erase>'+w('Удалить','Remove')+'</button></div>'+
    '<p data-copy-hint hidden>'+w('Добавь игру на главный экран из меню браузера. В приватном режиме или при нехватке места файлы могут исчезнуть.','Add the game to your home screen from the browser menu. Private browsing or low storage may clear these files.')+'</p>';
  tools.append(panel);
  const current=view={panel,ru,follow:false};
  const sheet=panel.closest('.sheet') || tools;
  const release=()=>{ current.follow=false; };
  for (const event of ['wheel','touchmove','keydown']) sheet.addEventListener(event,release,{passive:true});
  panel.addEventListener('toggle',()=>{
    if(panel.open) inspect(current);
    else current.follow=false;
  });
  panel.querySelector('[data-copy-start]').onclick=()=>change('download');
  panel.querySelector('[data-copy-remove]').onclick=()=>{
    state('ask');
    panel.querySelector('[data-copy-keep]').focus();
  };
  panel.querySelector('[data-copy-keep]').onclick=()=>{
    state('');
    panel.querySelector('[data-copy-remove]').focus();
  };
  panel.querySelector('[data-copy-erase]').onclick=()=>change('remove');
  panel.querySelector('[data-copy-cancel]').onclick=()=>{
    if(job && !job.closing) { job.canceled=true; job.control.abort(); }
  };
  if(job) { panel.open=true; show(); }
}
