/* Service worker: full offline precache + auto-update.
   gen-sw.mjs stamps the content version and precache list here after every build.

   Startup design (v2): installing waits only for the small app shell (CORE), so the
   app opens fast. Everything else fills in the background AFTER the page is up,
   and files that did not change between versions copy across from the previous
   cache locally instead of downloading again. The old cache is only deleted once
   the fill is complete, so sounds and photos keep working offline the whole time. */
const VERSION = 'isl21-dab0d013';
const CACHE = 'yalla-game-' + VERSION;
const PRECACHE = [
  "./assets/index-5b4a28c7.css",
  "./assets/index-dab0d013.js",
  "./audio/kcheck.enc",
  "./fonts/Cairo-OFL.txt",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./v.txt",
];

// The shell needed to open the app: page, entry bundle, manifest, icons, fonts,
// audio self-check. Game chunks and media are cached on use + by the background fill.
const CORE = (u) => /index\.html$|manifest\.webmanifest$|\/icons\/|\/fonts\/|v\.txt$|kcheck\.enc$|assets\/index-[^/]+\.(js|css)$/.test(u);
// Files whose names carry a content hash are immutable: safe to copy between caches.
const HASHED = (u) => /-[A-Za-z0-9_-]{8}\.(js|css|webp)$/.test(u);

const pathOf = (u) => new URL(u, self.location.href).pathname;
const olderCaches = () => caches.keys().then((ks) => ks.filter((k) => k.startsWith('yalla-game-') && k !== CACHE));
const fromOlder = (u) => olderCaches().then((olds) => {
  let i = 0;
  const next = () => i >= olds.length ? null : caches.open(olds[i++]).then((c) => c.match(u, { ignoreSearch: true })).then((r) => r || next());
  return next();
});
const getNet = (cache, u) => fetch(new Request(u, { cache: 'no-cache' })).then((r) => {
  if (!r.ok) throw new Error('precache failed: ' + u);
  return cache.put(u, r);
});
const getInto = (cache, u) =>
  (HASHED(u) ? fromOlder(u).then((r) => r ? cache.put(u, r).then(() => true) : false) : Promise.resolve(false))
    .then((copied) => copied || getNet(cache, u));

const missingUrls = (cache) => cache.keys().then((ks) => {
  const have = new Set(ks.map((r) => new URL(r.url).pathname));
  return PRECACHE.filter((u) => !have.has(pathOf(u)));
});

// Background fill of everything not in CORE. Retries failures, resumes where it
// stopped, and only removes the previous version's cache once nothing is missing.
let FILLING = null, DONE = false, ARMED = false;
setTimeout(() => { ARMED = true; }, 30000); // backstop; the page normally posts 'fill' after load
const fillRest = () => {
  if (DONE) return Promise.resolve(true);
  if (FILLING) return FILLING;
  FILLING = caches.open(CACHE).then(async (cache) => {
    for (let round = 0; round < 4; round++) {
      const miss = await missingUrls(cache);
      if (!miss.length) { DONE = true; break; }
      for (let i = 0; i < miss.length; i += 6) {
        await Promise.all(miss.slice(i, i + 6).map((u) => getInto(cache, u).catch(() => {})));
      }
      if (round) await new Promise((r) => setTimeout(r, 1500 * round));
    }
    if (!DONE) {
      const left = await missingUrls(cache);
      if (!left.length) DONE = true;
    }
    if (DONE) {
      // The new cache is complete: the old version's cache can go.
      const olds = await olderCaches();
      await Promise.all(olds.map((k) => caches.delete(k)));
    }
    return DONE;
  }).catch(() => false).finally(() => { FILLING = null; });
  return FILLING;
};

self.addEventListener('install', (event) => {
  // Only the shell blocks installation. First open and updates both stay fast;
  // the previous version's cache (if any) keeps serving until the fill completes.
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(PRECACHE.filter(CORE).map((u) => getNet(cache, u)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  // Take control at once and drop every older cache immediately, so a previous
  // version's HTML can never be served by this worker's offline fallback.
  event.waitUntil((async () => {
    await self.clients.claim();
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('yalla-game-') && k !== CACHE).map((k) => caches.delete(k).catch(() => false)));
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'fill') { ARMED = true; event.waitUntil(fillRest()); }
  if (event.data === 'status' && event.ports && event.ports[0]) {
    event.waitUntil(caches.open(CACHE).then(missingUrls).then((m) => event.ports[0].postMessage({ total: PRECACHE.length, missing: m.length })).catch(() => event.ports[0].postMessage(null)));
  }
  if (event.data === 'version' && event.ports && event.ports[0]) event.ports[0].postMessage(VERSION);
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (ARMED && !DONE && !FILLING) event.waitUntil(fillRest());
  if (url.pathname.endsWith('/version.json')) return; // always straight from the network

  // Page navigations: try the network first so updates appear as soon as they exist;
  // fall back to the cached copy when offline (any version's cache will do).
  if (req.mode === 'navigate') {
    const APP_ROOT = new URL('./', self.location).pathname;
    const isShell = url.pathname === APP_ROOT || url.pathname === APP_ROOT + 'index.html';
    // The app shell must never come from a cache, not the browser's and not a CDN's.
    // Ask for a URL stamped with this worker's version, with no-store, so an installed
    // home-screen copy always lands on the newest build on the next open.
    const target = isShell
      ? new URL('./index.html?swv=' + encodeURIComponent(VERSION), self.location).href
      : req.url;
    event.respondWith(
      fetch(new Request(target, { cache: 'no-store', credentials: 'same-origin', redirect: 'follow' }))
        .then((res) => {
          // Only the app's own shell may refresh the offline copy; other pages
          // (e.g. /islamic/) must not overwrite it.
          if (isShell && res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          // Offline: fall back to the stored copy so the app still opens.
          const hit = isShell ? await caches.match('./index.html') : await caches.match(req, { ignoreSearch: true });
          return hit || Response.error();
        })
    );
    return;
  }

  // Code (js, css) always asks the network first, revalidating rather than
  // re-downloading, so a device can never keep running an older bundle that a
  // previous cache happens to hold. Offline, it falls back to any stored copy.
  const isCode = /\.(js|css)$/.test(url.pathname);
  event.respondWith((async () => {
    const cur = await caches.open(CACHE);
    if (isCode) {
      try {
        const res = await fetch(new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' }));
        if (res && res.ok) {
          const copy = res.clone();
          cur.put(req, copy).catch(() => {});
          return res;
        }
      } catch {}
      const stale = (await cur.match(req, { ignoreSearch: true })) || (HASHED(url.pathname) ? await fromOlder(req.url) : null);
      return stale || Response.error();
    }
    // Everything else (audio, images, icons): the CURRENT version's cache first,
    // then the network, keeping a copy. Immutable hashed files may also come from an
    // older cache; unhashed files never do.
    const hit = await cur.match(req, { ignoreSearch: true });
    if (hit) return hit;
    if (HASHED(url.pathname)) {
      const old = await fromOlder(req.url);
      if (old) {
        const back = old.clone();
        cur.put(req, back).catch(() => {});
        return old;
      }
    }
    const res = await fetch(req);
    if (res && res.ok) {
      const copy = res.clone();
      cur.put(req, copy).catch(() => {});
    }
    return res;
  })());
});
