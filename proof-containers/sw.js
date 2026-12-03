// PMI container app: the service worker (proof 0.96.0-a, Prompts no. 324 stage 0). Makes the page installable and usable offline,
// WITHOUT ever serving an old page while online: the page (index.html / the folder) and version.json always come from the network
// first; the stored copy is used only when the network fails. Icons and the manifest: stored copy first. Door calls (script.google.com),
// the sheet and every other site are never touched (only this folder's own files).
const CACHE = 'pmi-proof-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET') return;
  const u = new URL(q.url), here = new URL(self.registration.scope);
  if (u.origin !== here.origin || u.pathname.indexOf(here.pathname) !== 0) return;   // not this folder: the browser does it
  const rel = u.pathname.slice(here.pathname.length);
  if (rel === 'version.json') return;   // always the network (the update badge)
  if (q.mode === 'navigate' || rel === '' || rel === 'index.html') {   // the page: network first, stored copy only offline
    e.respondWith(fetch(q.url, { cache: 'no-store', credentials: 'same-origin' }).then(r => { if (r && r.ok) { const c2 = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', c2)); } return r; })
      .catch(() => caches.match('./index.html').then(r => r || caches.match('./'))));
    return; }
  if (rel === 'sw.js') return;
  e.respondWith(caches.match(q).then(r => r || fetch(q)));   // icons / manifest
});
