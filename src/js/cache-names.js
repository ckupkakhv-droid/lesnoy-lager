// A Pages domain can host multiple projects. Reserve only the game's own
// directory and never touch other caches, service workers or local saves.
export function packageNames(scope) {
  const root = new URL('./',scope);
  const base = 'lesnoy-v1:'+encodeURIComponent(root.pathname)+':';
  return {
    scope:root.href,
    worker:new URL('camp-worker.js',root).href,
    marker:new URL('.camp-current',root).href,
    meta:base+'current',
    prefix:base+'package:',
    lock:base+'download'
  };
}

export async function activePackage(names) {
  const item = await caches.match(names.marker,{cacheName:names.meta});
  if (!item) return null;
  const data = await item.json();
  if (!data.name?.startsWith(names.prefix) || !await caches.has(data.name)) return null;
  return data;
}

export function gameResource(request,scope) {
  if (request.method!=='GET') return null;
  const url = new URL(request.url);
  if (!url.href.startsWith(scope)) return null;
  const path = url.href.slice(scope.length).split('?')[0];
  if (!path || path==='index.html') return request.mode==='navigate' ? scope+'index.html' : null;
  if (request.mode==='navigate') return null;
  if (/^(assets|styles|js|vendor|icons)\//.test(path) || path==='favicon.svg' || path==='manifest.webmanifest') {
    return url.href;
  }
  return null;
}
