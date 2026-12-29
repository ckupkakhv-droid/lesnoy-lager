import {activePackage,gameResource,packageNames} from '../../src/js/cache-names.js';

const names=packageNames(self.registration.scope);
const fallbackClients=new Set();
let reading;

self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{
  if (event.data==='camp-refresh') {
    reading=null;
    fallbackClients.clear();
  }
});

async function current() {
  const data=await activePackage(names);
  return data ? caches.open(data.name) : null;
}
async function saved(url,refresh=false) {
  try {
    if (refresh) reading=null;
    const cache=await (reading ||= current());
    if (!cache) { reading=null; return null; }
    return await cache.match(url,{ignoreVary:true});
  } catch {
    reading=null;
    return null;
  }
}

async function serve(event,key) {
  const {request}=event;
  const page=request.mode==='navigate';
  // If a launch already fell back to the installed copy, read its entire
  // resource set locally, even if online status changes halfway through.
  if (!page && (fallbackClients.has(event.clientId) || !self.navigator.onLine)) {
    const asset=await saved(key);
    if (asset) return asset;
  }
  let response, failure;
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),page ? 5500 : 12000);
  try {
    response=await fetch(request,{signal:controller.signal});
    if (response.ok || response.status<500) return response;
  } catch (error) {
    failure=error;
  } finally { clearTimeout(timer); }
  const asset=await saved(key,page);
  if (asset) {
    if (page && event.resultingClientId) {
      if (fallbackClients.size>=32) fallbackClients.clear();
      fallbackClients.add(event.resultingClientId);
    }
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
