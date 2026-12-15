// Service Worker für dolabst.de als App (PWA).
// Seiten kommen immer zuerst frisch aus dem Netz; nur ohne Netz wird die gespeicherte Fassung gezeigt.
// App-Seiten (FullOut, RIVET, WakeDeal, Privacy) und der Kundenbereich werden bewusst NICHT angefasst.
const STAND = 'dolabst-v1';
const VORAB = ['/', '/impressum/', '/datenschutz/', '/manifest.webmanifest', '/app/icon-192.png', '/logo/dolabst-logo-hell.svg', '/logo/dolabst-logo-dunkel.svg', '/logo/dolabst-zeichen-hell.svg', '/fullout/symbol.png', '/rivet/symbol.png', '/wakedeal/symbol.svg'];
const AUSGENOMMEN = /^\/(fullout|rivet|wakedeal|privacy|briefing|kunde)\//;

self.addEventListener('install', e => { e.waitUntil(caches.open(STAND).then(c => c.addAll(VORAB)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== STAND).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname === '/sw.js') return;
  if (AUSGENOMMEN.test(u.pathname) && !/symbol\.(png|svg)$/.test(u.pathname)) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(a => { const k = a.clone(); caches.open(STAND).then(c => c.put(u.pathname, k)); return a; })
      .catch(() => caches.match(u.pathname).then(t => t || caches.match('/'))));
    return;
  }
  e.respondWith(caches.match(r).then(t => {
    const netz = fetch(r).then(a => { if (a.ok) { const k = a.clone(); caches.open(STAND).then(c => c.put(r, k)); } return a; }).catch(() => t);
    return t || netz;
  }));
});
