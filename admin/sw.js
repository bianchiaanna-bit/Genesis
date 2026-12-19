/* Service worker minimo: serve solo a rendere il pannello installabile.
   Non salva nulla in cache: il pannello usa sempre i dati aggiornati. */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{e.respondWith(fetch(e.request))});
