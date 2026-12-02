/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v45';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=45','./veri.js?v=45','./uygkapat.js?v=45','./kayit.js?v=45','./yedek.js?v=45','./personel.js?v=45','./teksen.js?v=45','./jszip.min.js?v=45','./rapor.js?v=45','./pdfindir.js?v=45','./evrak.js?v=45','./depo.js?v=45','./katilim.js?v=45','./sinav.js?v=45','./kaza.js?v=45','./plan.js?v=45','./teksen-logo.png','./ziyaret.js?v=45','./kontrol.js?v=45','./kontrol-esit.js?v=45','./uygkapat-esit.js?v=45','./esitle.js?v=45','./teksen-esit.js?v=45','./karne.js?v=45','./planal.js?v=45','./program.js?v=45','./hazirlik.js?v=45','./uygulama.js?v=45'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=45','./yerlesim.json?v=45','./ekler/formmgz004.1.pdf?v=45','./ekler/formmgz004.4.pdf?v=45','./ekler/formmgz004.3.pdf?v=45','./ekler/formmgz006.3.pdf?v=45','./teksenpdf.js?v=45','./vendor/pdf-lib.min.js?v=45','./vendor/fontkit.umd.min.js?v=45','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
