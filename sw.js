// Keeps the page and every song on the device, so the majlis can run without internet.
const CACHE = 'lagu-persandingan-v1';
const MEDIA = /\.(mp4|mp3|m4a|aac|wav|ogg|oga|webm|opus|mov)$/i;

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './index.html', './lagu/senarai.js', ...['bunga-atas.webp','bunga-kiri.webp','bunga-kanan.webp','cinzel-latin-500-normal.woff2','cinzel-latin-700-normal.woff2','cormorant-garamond-latin-500-normal.woff2','cormorant-garamond-latin-600-normal.woff2','cormorant-garamond-latin-700-normal.woff2','great-vibes-latin-400-normal.woff2'].map(f => './aset/' + f)])).catch(() => {}));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (MEDIA.test(url.pathname)) { e.respondWith(media(req)); return; }
  // page and list: try the network (to get updates), fall back to the saved copy
  e.respondWith(
    fetch(req.url, { cache: 'no-cache' }).then(r => {
      if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(url.href.split('?')[0], cp)); }
      return r;
    }).catch(() => caches.match(url.href.split('?')[0]).then(r => r || caches.match('./index.html')))
  );
});

// Serve saved songs, including the byte ranges video players ask for.
async function media(req) {
  const key = req.url.split('#')[0].split('?')[0];
  const hit = await caches.match(key);
  if (!hit) return fetch(req);
  const range = req.headers.get('range');
  if (!range) return hit;
  const blob = await hit.blob();
  const size = blob.size;
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  let start = 0, end = size - 1;
  if (m) {
    if (m[1] === '' && m[2] !== '') { start = Math.max(0, size - +m[2]); }
    else { start = +m[1] || 0; if (m[2] !== '') end = Math.min(+m[2], size - 1); }
  }
  if (start >= size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  return new Response(blob.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': hit.headers.get('Content-Type') || 'video/mp4',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}
