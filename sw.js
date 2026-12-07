// オフラインでも起動できるようにアプリ本体と画像をキャッシュ（更新時は VERSION を上げる）
// PDF用の日本語フォント（fonts/）は大きいので、初めてPDFを作ったときにキャッシュする
const VERSION='mot-v1';
const FILES=['./','./index.html','./manifest.webmanifest','./apple-touch-icon.png','./icon-192.png','./icon-512.png',
  './vendor/pdfmake.min.js',
  './img/hero.jpg','./img/cover.jpg','./img/band.jpg','./img/wait.jpg',
  './img/d1.jpg','./img/d2.jpg','./img/d3.jpg','./img/d4.jpg','./img/d5.jpg','./img/d6.jpg','./img/d7.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// ネット優先・失敗したらキャッシュ（更新がすぐ反映され、圏外でも動く）
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
