// An isolated subdirectory emulates two consecutive releases without editing
// the game files. Count actual requests at the server, not browser events.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {packageNames} from '../../src/js/cache-names.js';

export async function versionCheck(browser) {
  const script=await readFile('dist/play/camp-worker.js');
  const {version}=JSON.parse(await readFile('dist/play/camp-files.json','utf8'));
  const root='/two-games/first/play/';
  const next=version===('1'.repeat(20)) ? '2'.repeat(20) : '1'.repeat(20);
  let live=version, fault=false;
  const html=()=>'<meta name="camp-package" content="'+live+'" /><p>'+live+'</p>';
  const requests=[];
  const files=['js/main.js?v=abc','styles/game.css?v=234','assets/world/test.bin','assets/images/ui/thumb.webp'];
  const server=createServer((req,res)=>{
    const target=req.url.slice(root.length);
    const send=(type,body,code=200)=>{
      res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store'});
      res.end(body);
    };
    if(target==='camp-worker.js') return send('text/javascript',script);
    if(!target || target.startsWith('?')) return send('text/html',html());
    if(target==='favicon.ico' || req.url==='/favicon.ico') return send('image/x-icon','');
    requests.push(target);
    send('text/plain','network '+live,fault ? 503 : 200);
  });
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  const url='http://127.0.0.1:'+server.address().port+root;
  const context=await browser.newContext();
  try {
    const page=await context.newPage();
    await page.goto(url);
    const scope=packageNames(url);
    await page.evaluate(async({scope,version,files})=>{
      const name=scope.prefix+'1';
      const local=await caches.open(name);
      await Promise.all(files.map(key=>local.put(key,new Response('local '+version))));
      const meta=await caches.open(scope.meta);
      await meta.put(scope.marker,new Response(JSON.stringify({version,name,count:files.length})));
      await navigator.serviceWorker.register('camp-worker.js');
      await navigator.serviceWorker.ready;
    },{scope,version,files});
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const open=async target=>{
      requests.length=0;
      const response=await page.goto(url+'?'+target);
      assert.ok(response.fromServiceWorker());
      assert.equal(await page.locator('p').textContent(),live);
    };
    const download=(keys,headers={})=>page.evaluate(({keys,headers})=>
      Promise.all(keys.map(async key=>(await fetch(key,{headers})).text())),{keys,headers});
    await open('same');
    assert.deepEqual(await download(files),files.map(()=>'local '+version));
    assert.deepEqual(requests,[]);
    const bypass=['js/main.js?v=different','assets/other.bin','camp-files.json'];
    assert.deepEqual(await download(bypass),bypass.map(()=>'network '+version));
    assert.deepEqual(await download([files[0]],{'X-Camp-Download':'1'}),['network '+version]);
    assert.deepEqual(requests.sort(),[...bypass,files[0]].sort());
    live=next;
    await open('new');
    assert.deepEqual(await download(files),files.map(()=>'network '+next));
    assert.deepEqual(requests.sort(),files.slice().sort());
    fault=true;
    const status=await page.evaluate(async file=>(await fetch(file)).status,files[2]);
    assert.equal(status,503,'Returned an older resource to a newer game');
    console.log('Offline copy matched the live release, no asset requests. New release fetched all '+files.length+' files.');
  } finally {
    await context.close();
    server.closeAllConnections();
    server.close();
  }
}
