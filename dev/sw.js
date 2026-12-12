// Service Worker: macht die App offline nutzbar.
// Normale Version und DEV-Version (Ordner /dev/) haben je einen eigenen Cache. Beide liegen auf
// derselben Website wie andere Apps (dfoerder.github.io) – beim Aufräumen nur die eigenen löschen.
// Bei Änderungen an der App VERSION hochzählen.
const VERSION = 'v5';
const IS_DEV = /\/dev\/$/.test(self.registration.scope);
const PREFIX = IS_DEV ? 'einkaufsapp-dev-' : 'einkaufsapp-';
const CACHE = PREFIX + VERSION;
const isOwnCache = k => k.startsWith(PREFIX) && (IS_DEV || !k.startsWith('einkaufsapp-dev-'));

const ASSETS = [
  './',
  './index.html',
  './config.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  'https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore-compat.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => isOwnCache(k) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // Firestore/Anmeldung nie cachen: die Firebase-Bibliothek hat ihren eigenen Offline-Speicher
  if (url.hostname.endsWith('googleapis.com') && !url.hostname.startsWith('fonts.')) return;
  if (url.hostname.endsWith('firebaseapp.com')) return;

  const fresh = url.origin === location.origin &&
    (url.pathname.endsWith('/') || url.pathname.endsWith('.html') || url.pathname.endsWith('config.js'));
  if (fresh) {
    // Netz zuerst: immer die neueste Version holen, offline aus dem Cache
    e.respondWith(
      fetch(e.request).then(r => {
        if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
        return r;
      }).catch(() => caches.match(e.request, {ignoreSearch: true}))
    );
  } else {
    e.respondWith(
      caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
        if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
        return r;
      }))
    );
  }
});
