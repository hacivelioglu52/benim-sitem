/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v44';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=44','./veri.js?v=44','./uygkapat.js?v=44','./kayit.js?v=44','./yedek.js?v=44','./personel.js?v=44','./teksen.js?v=44','./jszip.min.js?v=44','./rapor.js?v=44','./pdfindir.js?v=44','./evrak.js?v=44','./depo.js?v=44','./katilim.js?v=44','./sinav.js?v=44','./kaza.js?v=44','./teksen-logo.png','./ziyaret.js?v=44','./kontrol.js?v=44','./kontrol-esit.js?v=44','./uygkapat-esit.js?v=44','./esitle.js?v=44','./teksen-esit.js?v=44','./karne.js?v=44','./planal.js?v=44','./program.js?v=44','./hazirlik.js?v=44','./uygulama.js?v=44'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=44','./yerlesim.json?v=44','./ekler/formmgz004.1.pdf?v=44','./ekler/formmgz004.4.pdf?v=44','./ekler/formmgz004.3.pdf?v=44','./ekler/formmgz006.3.pdf?v=44','./teksenpdf.js?v=44','./vendor/pdf-lib.min.js?v=44','./vendor/fontkit.umd.min.js?v=44','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
/* Yalnız kendi eski önbellekleri silinir; eski uygulamanınkine dokunulmaz */
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('kigu-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
/* Önce ağ, olmazsa kayıtlı kopya */
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope)) return;
  const yedek=()=>caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?c.match('./index.html'):Response.error())));
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(res=>{
    if(!res.ok) return res.status>=500?yedek().then(r=>r.type==='error'?res:r):res;
    const kopya=res.clone(); e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,kopya))); return res;
  }).catch(yedek));
});
