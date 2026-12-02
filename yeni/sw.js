/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v41';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=41','./veri.js?v=41','./uygkapat.js?v=41','./kayit.js?v=41','./yedek.js?v=41','./personel.js?v=41','./teksen.js?v=41','./jszip.min.js?v=41','./rapor.js?v=41','./pdfindir.js?v=41','./evrak.js?v=41','./depo.js?v=41','./katilim.js?v=41','./sinav.js?v=41','./teksen-logo.png','./ziyaret.js?v=41','./kontrol.js?v=41','./kontrol-esit.js?v=41','./uygkapat-esit.js?v=41','./esitle.js?v=41','./teksen-esit.js?v=41','./karne.js?v=41','./planal.js?v=41','./program.js?v=41','./hazirlik.js?v=41','./uygulama.js?v=41'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=41','./yerlesim.json?v=41','./ekler/formmgz004.1.pdf?v=41','./ekler/formmgz004.4.pdf?v=41','./ekler/formmgz004.3.pdf?v=41','./ekler/formmgz006.3.pdf?v=41','./teksenpdf.js?v=41','./vendor/pdf-lib.min.js?v=41','./vendor/fontkit.umd.min.js?v=41','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
