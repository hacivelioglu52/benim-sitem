/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v74';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=74','./veri.js?v=74','./uygkapat.js?v=74','./kayit.js?v=74','./yedek.js?v=74','./personel.js?v=74','./teksen.js?v=74','./jszip.min.js?v=74','./rapor.js?v=74','./pdfindir.js?v=74','./evrak.js?v=74','./depo.js?v=74','./katilim.js?v=74','./sinav.js?v=74','./kaza.js?v=74','./plan.js?v=74','./teksenpdf.js?v=74','./eski.js?v=74','./teksen-logo.png','./ziyaret.js?v=74','./kontrol.js?v=74','./kontrol-esit.js?v=74','./uygkapat-esit.js?v=74','./kaza-esit.js?v=74','./fark-esit.js?v=74','./esitle.js?v=74','./teksen-esit.js?v=74','./karne.js?v=74','./planal.js?v=74','./program.js?v=74','./hazirlik.js?v=74','./uygulama.js?v=74'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=74','./yerlesim.json?v=74','./ekler/formmgz004.1.pdf?v=74','./ekler/formmgz004.4.pdf?v=74','./ekler/formmgz004.3.pdf?v=74','./ekler/formmgz006.3.pdf?v=74','./ekler/formek1-acil-ekip.pdf?v=74','./ekler/formrisk-ekip-atama.pdf?v=74','./vendor/pdf-lib.min.js?v=74','./vendor/fontkit.umd.min.js?v=74','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
