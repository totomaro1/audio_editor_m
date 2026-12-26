const PREFIX='mobile-audio-editor-';
const CACHE=PREFIX+'v1';
const SHELL=['./audio_editor_mobile.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL.map(url=>new Request(url,{cache:'reload'})))));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET')return;const u=new URL(r.url);const allowed=SHELL.some(p=>new URL(p,self.registration.scope).pathname===u.pathname);if(u.origin!==self.location.origin||!allowed)return;event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(r);if(response.ok)await cache.put(r,response.clone());return response;}catch(e){const saved=await cache.match(r,{ignoreSearch:true});if(saved)return saved;throw e;}})());});
