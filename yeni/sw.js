/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v73';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=73','./veri.js?v=73','./uygkapat.js?v=73','./kayit.js?v=73','./yedek.js?v=73','./personel.js?v=73','./teksen.js?v=73','./jszip.min.js?v=73','./rapor.js?v=73','./pdfindir.js?v=73','./evrak.js?v=73','./depo.js?v=73','./katilim.js?v=73','./sinav.js?v=73','./kaza.js?v=73','./plan.js?v=73','./teksenpdf.js?v=73','./eski.js?v=73','./teksen-logo.png','./ziyaret.js?v=73','./kontrol.js?v=73','./kontrol-esit.js?v=73','./uygkapat-esit.js?v=73','./kaza-esit.js?v=73','./fark-esit.js?v=73','./esitle.js?v=73','./teksen-esit.js?v=73','./karne.js?v=73','./planal.js?v=73','./program.js?v=73','./hazirlik.js?v=73','./uygulama.js?v=73'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=73','./yerlesim.json?v=73','./ekler/formmgz004.1.pdf?v=73','./ekler/formmgz004.4.pdf?v=73','./ekler/formmgz004.3.pdf?v=73','./ekler/formmgz006.3.pdf?v=73','./ekler/formek1-acil-ekip.pdf?v=73','./ekler/formrisk-ekip-atama.pdf?v=73','./vendor/pdf-lib.min.js?v=73','./vendor/fontkit.umd.min.js?v=73','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
