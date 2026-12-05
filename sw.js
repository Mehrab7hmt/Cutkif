const CACHE_NAME = 'jib-shell-v58';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './sms-parser.js',
  './app.css',
  './engine.js',
  './app.js',
  './features.js',
  './icon-192.png',
  './icon-512.png',
  './logo.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS.map(u => new Request(u, { cache: 'no-cache' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

function netWithTimeout(req, ms) {
  return new Promise((resolve, reject) => {
    let done = false;
    const t = setTimeout(() => {
      if (done) return;
      caches.match(req, { ignoreSearch: true }).then(c => {
        if (done) return;
        if (c) { done = true; resolve(c); }
      });
    }, ms);
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (done) {
        // نسخه کش‌شده قبلاً نشان داده شده؛ نسخه تازه برای باز شدن بعدی ذخیره می‌شود
        if (res && res.status === 200) { const u = new URL(req.url); caches.open(CACHE_NAME).then(c => c.put(u.origin + u.pathname, res)); }
        return;
      }
      done = true; clearTimeout(t); resolve(res);
    }).catch(err => {
      if (done) return;
      done = true; clearTimeout(t); reject(err);
    });
  });
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.includes('script.google.com') || url.hostname.includes('googleusercontent.com')) return;

  const isDoc = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/manifest.json') || url.pathname.endsWith('/sms-parser.js') || url.pathname.endsWith('/app.css') || url.pathname.endsWith('/engine.js') || url.pathname.endsWith('/app.js') || url.pathname.endsWith('/features.js');

  // Network-First برای صفحه اصلی و مانیفست: همیشه آخرین نسخه گیت‌هاب بدون نیاز به پاک کردن کش
  if (isDoc && url.origin === location.origin) {
    event.respondWith(
      // v58: روی اینترنت کند/فیلترشده بیش از ۴ ثانیه منتظر نمی‌ماند و نسخه ذخیره‌شده را نشان می‌دهد
      netWithTimeout(req, 4000).then(res => {
        if (res && res.status === 200) {
          const clone = res.clone();
          // کلید کش بدون query string: متن پیامکِ اشتراک‌گذاری‌شده (?text=...) هرگز در کش ذخیره نشود
          caches.open(CACHE_NAME).then(c => c.put(url.origin + url.pathname, clone));
        }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then(c => c || caches.match('./index.html')))
    );
    return;
  }

  // Cache-First برای آیکون‌ها و فونت‌ها (سرعت فوری و آفلاین)
  event.respondWith(
    caches.match(req).then(cached => {
      const networkFetch = fetch(req).then(res => {
        const isFont = url.hostname.includes('fonts.googleapis.com') || url.hostname.includes('fonts.gstatic.com');
        if (res && (res.status === 200 || (isFont && res.type === 'opaque')) && (url.origin === location.origin || isFont)) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});
