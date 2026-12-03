/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v59';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=59','./veri.js?v=59','./uygkapat.js?v=59','./kayit.js?v=59','./yedek.js?v=59','./personel.js?v=59','./teksen.js?v=59','./jszip.min.js?v=59','./rapor.js?v=59','./pdfindir.js?v=59','./evrak.js?v=59','./depo.js?v=59','./katilim.js?v=59','./sinav.js?v=59','./kaza.js?v=59','./plan.js?v=59','./teksenpdf.js?v=59','./eski.js?v=59','./teksen-logo.png','./ziyaret.js?v=59','./kontrol.js?v=59','./kontrol-esit.js?v=59','./uygkapat-esit.js?v=59','./kaza-esit.js?v=59','./esitle.js?v=59','./teksen-esit.js?v=59','./karne.js?v=59','./planal.js?v=59','./program.js?v=59','./hazirlik.js?v=59','./uygulama.js?v=59'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=59','./yerlesim.json?v=59','./ekler/formmgz004.1.pdf?v=59','./ekler/formmgz004.4.pdf?v=59','./ekler/formmgz004.3.pdf?v=59','./ekler/formmgz006.3.pdf?v=59','./vendor/pdf-lib.min.js?v=59','./vendor/fontkit.umd.min.js?v=59','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
