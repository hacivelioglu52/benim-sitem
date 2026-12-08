/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v94';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=94','./veri.js?v=94','./uygkapat.js?v=94','./kayit.js?v=94','./yedek.js?v=94','./personel.js?v=94','./teksen.js?v=94','./jszip.min.js?v=94','./rapor.js?v=94','./pdfindir.js?v=94','./evrak.js?v=94','./depo.js?v=94','./katilim.js?v=94','./sinav.js?v=94','./kaza.js?v=94','./degerlendirme.js?v=94','./koton.js?v=94','./ortak.js?v=94','./plan.js?v=94','./teksenpdf.js?v=94','./eski.js?v=94','./teksen-logo.png','./ziyaret.js?v=94','./kontrol.js?v=94','./kontrol-esit.js?v=94','./uygkapat-esit.js?v=94','./kaza-esit.js?v=94','./fark-esit.js?v=94','./esitle.js?v=94','./teksen-esit.js?v=94','./karne.js?v=94','./planal.js?v=94','./program.js?v=94','./hazirlik.js?v=94','./merkez.js?v=94','./sihirbaz.js?v=94','./perioku.js?v=94','./periyodik.js?v=94','./belge.js?v=94','./akis.js?v=94','./uygulama.js?v=94'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=94','./yerlesim.json?v=94','./ekler/formmgz004.1.pdf?v=94','./ekler/formmgz004.4.pdf?v=94','./ekler/formmgz004.3.pdf?v=94','./ekler/formmgz006.3.pdf?v=94','./ekler/formek1-acil-ekip.pdf?v=94','./ekler/formrisk-ekip-atama.pdf?v=94','./vendor/pdf-lib.min.js?v=94','./vendor/fontkit.umd.min.js?v=94','./vendor/pdf.min.mjs?v=94','./vendor/pdf.worker.min.mjs?v=94','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
