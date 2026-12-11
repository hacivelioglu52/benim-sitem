/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v149';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=149','./veri.js?v=149','./uygkapat.js?v=149','./kayit.js?v=149','./yedek.js?v=149','./personel.js?v=149','./teksen.js?v=149','./jszip.min.js?v=149','./rapor.js?v=149','./pdfindir.js?v=149','./evrak.js?v=149','./depo.js?v=149','./katilim.js?v=149','./sinav.js?v=149','./kaza.js?v=149','./risk.js?v=149','./acildurum.js?v=149','./fotoper.js?v=149','./sertifika.js?v=149','./degerlendirme.js?v=149','./koton.js?v=149','./ortak.js?v=149','./plan.js?v=149','./teksenpdf.js?v=149','./eski.js?v=149','./teksen-logo.png','./ziyaret.js?v=149','./kontrol.js?v=149','./kontrol-esit.js?v=149','./uygkapat-esit.js?v=149','./kaza-esit.js?v=149','./fark-esit.js?v=149','./esitle.js?v=149','./teksen-esit.js?v=149','./karne.js?v=149','./planal.js?v=149','./program.js?v=149','./hazirlik.js?v=149','./egitimicerik.js?v=149','./evrakoku.js?v=149','./foto.js?v=149','./siklik.js?v=149','./merkez.js?v=149','./sihirbaz.js?v=149','./perioku.js?v=149','./periyodik.js?v=149','./belge.js?v=149','./akis.js?v=149','./uygulama.js?v=149'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=149','./yerlesim.json?v=149','./ekler/formmgz004.1.pdf?v=149','./ekler/formmgz004.4.pdf?v=149','./ekler/formmgz004.3.pdf?v=149','./ekler/formmgz006.3.pdf?v=149','./ekler/formek1-acil-ekip.pdf?v=149','./ekler/formrisk-ekip-atama.pdf?v=149','./vendor/pdf-lib.min.js?v=149','./vendor/fontkit.umd.min.js?v=149','./vendor/pdf.min.mjs?v=149','./vendor/pdf.worker.min.mjs?v=149','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
