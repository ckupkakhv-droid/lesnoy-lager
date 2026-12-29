import {activePackage,gameResource,packageNames} from '../../src/js/cache-names.js';

const names=packageNames(self.registration.scope);
const sessions=new Map();
let reading;

self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{
  if (event.data==='camp-refresh') {
    reading=null;
    sessions.clear();
  }
});

async function current() {
  const data=await activePackage(names);
  return data ? {version:data.version,cache:await caches.open(data.name)} : null;
}

async function saved(url) {
  try {
    const data=await (reading ||= current());
    if (!data) { reading=null; return null; }
    return await data.cache.match(url,{ignoreVary:true});
  } catch {
    reading=null;
    return null;
  }
}

function remember(event,local) {
  const id=event.resultingClientId;
  if (!id) return;
  if (sessions.size>=32) sessions.delete(sessions.keys().next().value);
  sessions.set(id,local);
}

// A fresh HTML request checks for new releases. Use the downloaded assets
// only for a matching page, without adding a round-trip for a manifest.
async function useInstalledVersion(event,response) {
  if (!event.resultingClientId) return;
  remember(event,false);
  if (!response.headers.get('Content-Type')?.includes('text/html')) return;
  const length=Number(response.headers.get('Content-Length'));
  if (length>65536) return;
  const snapshot=reading ||= current();
  try {
    const data=await snapshot;
    if (!data) return;
    const html=await response.clone().text();
    const version=html.match(/<meta name="camp-package" content="([a-f0-9]{20})"/)?.[1];
    if (version && version===data.version && snapshot===reading) remember(event,true);
  } catch { /* The network copy is sufficient for an online launch. */ }
}

async function serve(event,key) {
  const {request}=event;
  const page=request.mode==='navigate';
  // Refresh the pointer on every navigation. Do not rely on navigator.onLine
  // to identify a release. On some web views the origin can still be reached.
  if (page) reading=null;
  const local=!page ? sessions.get(event.clientId) : undefined;
  if (local) {
    const asset=await saved(key);
    if (asset) return asset;
  }
  let response, failure;
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),page ? 5500 : 12000);
  try {
    response=await fetch(request,{signal:controller.signal});
    if (page && response.ok) await useInstalledVersion(event,response);
    if (response.ok || response.status<500) return response;
  } catch (error) {
    failure=error;
  } finally { clearTimeout(timer); }
  // A server error on one asset of a newer release must not silently
  // substitute the older version. A fresh worker has no session history.
  const asset=local===false ? null : await saved(key);
  if (asset) {
    if (page) remember(event,true);
    return asset;
  }
  if (response) return response;
  throw failure;
}

self.addEventListener('fetch',event=>{
  const request=event.request;
  if (request.headers.has('X-Camp-Download') || request.cache==='only-if-cached') return;
  const key=gameResource(request,names.scope);
  if (key) event.respondWith(serve(event,key));
});
