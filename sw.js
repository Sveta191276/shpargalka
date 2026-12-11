// минимальный service worker: нужен Chrome, чтобы ставить шпаргалку как приложение.
// Всегда берёт свежую версию из сети, поэтому обновления приходят сразу.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});
