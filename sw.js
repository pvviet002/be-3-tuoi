/* Service worker đơn giản: lưu trang vào bộ nhớ đệm để chơi được cả khi mất mạng. */
const CACHE = 'san-choi-be-v33';
const FILES = ['./', 'index.html', 'hoc-chu.html', 'be-hoc-dem.html', 'be-phan-loai.html',
  'hoc-do-vat.html', 'tieng-con-vat.html', 'hoc-mau.html', 'hinh-khoi.html', 'hoc-tieng-anh.html', 'so-vui.html', 'tap-viet-so.html', 'tap-viet-chu.html', 'tap-viet-abc.html', 'lat-the.html', 'glyphs.js', 'ghep_hinh.html', 'do_vat.html', 'parent.html', 'tracker.js', 'icon.svg', 'fit.css', 'manifest.webmanifest',
  'vendor/confetti.browser.min.js', 'vendor/tailwind.css', 'vendor/react.production.min.js',
  'bai-bien.html', 'nong-trai.html', 'chung.css', 'chung.js', 'giong.js', 'giong-ds.js',
  'vendor/react-dom.production.min.js', 'vendor/ghep_hinh.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && !k.startsWith('giong-')).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
/* Ưu tiên mạng (để luôn có bản mới), mất mạng thì dùng bản đã lưu. */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  /* Giọng đọc thu sẵn: có bản lưu thì dùng ngay. Mỗi bộ thu có số phiên bản (?v=), bộ mới thay bộ cũ. */
  const u = new URL(e.request.url);
  if (u.origin === location.origin && /\/giong\/[^/]+\.mp3$/.test(u.pathname)) {
    const kho = 'giong-' + (u.searchParams.get('v') || '0');
    e.respondWith(caches.open(kho).then(c => c.match(e.request.url).then(co => co || fetch(e.request.url).then(res => {
      if (res.ok) { c.put(e.request.url, res.clone()).catch(() => {}); caches.keys().then(ks => ks.forEach(k => { if (k.startsWith('giong-') && k !== kho) caches.delete(k); })); }
      return res;
    }))));
    return;
  }
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(e.request))
  );
});
