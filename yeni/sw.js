/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v64';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=64','./veri.js?v=64','./uygkapat.js?v=64','./kayit.js?v=64','./yedek.js?v=64','./personel.js?v=64','./teksen.js?v=64','./jszip.min.js?v=64','./rapor.js?v=64','./pdfindir.js?v=64','./evrak.js?v=64','./depo.js?v=64','./katilim.js?v=64','./sinav.js?v=64','./kaza.js?v=64','./plan.js?v=64','./teksenpdf.js?v=64','./eski.js?v=64','./teksen-logo.png','./ziyaret.js?v=64','./kontrol.js?v=64','./kontrol-esit.js?v=64','./uygkapat-esit.js?v=64','./kaza-esit.js?v=64','./esitle.js?v=64','./teksen-esit.js?v=64','./karne.js?v=64','./planal.js?v=64','./program.js?v=64','./hazirlik.js?v=64','./uygulama.js?v=64'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=64','./yerlesim.json?v=64','./ekler/formmgz004.1.pdf?v=64','./ekler/formmgz004.4.pdf?v=64','./ekler/formmgz004.3.pdf?v=64','./ekler/formmgz006.3.pdf?v=64','./ekler/formek1-acil-ekip.pdf?v=64','./ekler/formrisk-ekip-atama.pdf?v=64','./vendor/pdf-lib.min.js?v=64','./vendor/fontkit.umd.min.js?v=64','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
