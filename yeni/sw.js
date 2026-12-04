/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v72';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=72','./veri.js?v=72','./uygkapat.js?v=72','./kayit.js?v=72','./yedek.js?v=72','./personel.js?v=72','./teksen.js?v=72','./jszip.min.js?v=72','./rapor.js?v=72','./pdfindir.js?v=72','./evrak.js?v=72','./depo.js?v=72','./katilim.js?v=72','./sinav.js?v=72','./kaza.js?v=72','./plan.js?v=72','./teksenpdf.js?v=72','./eski.js?v=72','./teksen-logo.png','./ziyaret.js?v=72','./kontrol.js?v=72','./kontrol-esit.js?v=72','./uygkapat-esit.js?v=72','./kaza-esit.js?v=72','./fark-esit.js?v=72','./esitle.js?v=72','./teksen-esit.js?v=72','./karne.js?v=72','./planal.js?v=72','./program.js?v=72','./hazirlik.js?v=72','./uygulama.js?v=72'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=72','./yerlesim.json?v=72','./ekler/formmgz004.1.pdf?v=72','./ekler/formmgz004.4.pdf?v=72','./ekler/formmgz004.3.pdf?v=72','./ekler/formmgz006.3.pdf?v=72','./ekler/formek1-acil-ekip.pdf?v=72','./ekler/formrisk-ekip-atama.pdf?v=72','./vendor/pdf-lib.min.js?v=72','./vendor/fontkit.umd.min.js?v=72','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
