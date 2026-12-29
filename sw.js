// Đổi VER mỗi khi sửa bất kỳ tệp nào để máy tải bản mới
const VER='dl-6f7e64eb81',FILES=['./', 'index.html', 'data.js', 'data2.js', 'data3.js', 'app.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'font/latin-400.woff2', 'font/latin-600.woff2', 'font/latin-800.woff2', 'font/vietnamese-400.woff2', 'font/vietnamese-600.woff2', 'font/vietnamese-800.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VER).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dl-')&&x!==VER).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(VER).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
