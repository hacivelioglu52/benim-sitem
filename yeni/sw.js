/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v68';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=68','./veri.js?v=68','./uygkapat.js?v=68','./kayit.js?v=68','./yedek.js?v=68','./personel.js?v=68','./teksen.js?v=68','./jszip.min.js?v=68','./rapor.js?v=68','./pdfindir.js?v=68','./evrak.js?v=68','./depo.js?v=68','./katilim.js?v=68','./sinav.js?v=68','./kaza.js?v=68','./plan.js?v=68','./teksenpdf.js?v=68','./eski.js?v=68','./teksen-logo.png','./ziyaret.js?v=68','./kontrol.js?v=68','./kontrol-esit.js?v=68','./uygkapat-esit.js?v=68','./kaza-esit.js?v=68','./fark-esit.js?v=68','./esitle.js?v=68','./teksen-esit.js?v=68','./karne.js?v=68','./planal.js?v=68','./program.js?v=68','./hazirlik.js?v=68','./uygulama.js?v=68'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=68','./yerlesim.json?v=68','./ekler/formmgz004.1.pdf?v=68','./ekler/formmgz004.4.pdf?v=68','./ekler/formmgz004.3.pdf?v=68','./ekler/formmgz006.3.pdf?v=68','./ekler/formek1-acil-ekip.pdf?v=68','./ekler/formrisk-ekip-atama.pdf?v=68','./vendor/pdf-lib.min.js?v=68','./vendor/fontkit.umd.min.js?v=68','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
