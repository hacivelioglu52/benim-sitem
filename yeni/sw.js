/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v148';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=148','./veri.js?v=148','./uygkapat.js?v=148','./kayit.js?v=148','./yedek.js?v=148','./personel.js?v=148','./teksen.js?v=148','./jszip.min.js?v=148','./rapor.js?v=148','./pdfindir.js?v=148','./evrak.js?v=148','./depo.js?v=148','./katilim.js?v=148','./sinav.js?v=148','./kaza.js?v=148','./risk.js?v=148','./acildurum.js?v=148','./fotoper.js?v=148','./sertifika.js?v=148','./degerlendirme.js?v=148','./koton.js?v=148','./ortak.js?v=148','./plan.js?v=148','./teksenpdf.js?v=148','./eski.js?v=148','./teksen-logo.png','./ziyaret.js?v=148','./kontrol.js?v=148','./kontrol-esit.js?v=148','./uygkapat-esit.js?v=148','./kaza-esit.js?v=148','./fark-esit.js?v=148','./esitle.js?v=148','./teksen-esit.js?v=148','./karne.js?v=148','./planal.js?v=148','./program.js?v=148','./hazirlik.js?v=148','./egitimicerik.js?v=148','./evrakoku.js?v=148','./foto.js?v=148','./siklik.js?v=148','./merkez.js?v=148','./sihirbaz.js?v=148','./perioku.js?v=148','./periyodik.js?v=148','./belge.js?v=148','./akis.js?v=148','./uygulama.js?v=148'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=148','./yerlesim.json?v=148','./ekler/formmgz004.1.pdf?v=148','./ekler/formmgz004.4.pdf?v=148','./ekler/formmgz004.3.pdf?v=148','./ekler/formmgz006.3.pdf?v=148','./ekler/formek1-acil-ekip.pdf?v=148','./ekler/formrisk-ekip-atama.pdf?v=148','./vendor/pdf-lib.min.js?v=148','./vendor/fontkit.umd.min.js?v=148','./vendor/pdf.min.mjs?v=148','./vendor/pdf.worker.min.mjs?v=148','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
