/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v158';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=158','./veri.js?v=158','./uygkapat.js?v=158','./kayit.js?v=158','./yedek.js?v=158','./personel.js?v=158','./teksen.js?v=158','./jszip.min.js?v=158','./rapor.js?v=158','./pdfindir.js?v=158','./evrak.js?v=158','./depo.js?v=158','./katilim.js?v=158','./sinav.js?v=158','./kaza.js?v=158','./risk.js?v=158','./acildurum.js?v=158','./fotoper.js?v=158','./sertifika.js?v=158','./personelevrak.js?v=158','./evraktakim.js?v=158','./hazirla.js?v=158','./degerlendirme.js?v=158','./koton.js?v=158','./ortak.js?v=158','./plan.js?v=158','./teksenpdf.js?v=158','./eski.js?v=158','./teksen-logo.png','./ziyaret.js?v=158','./kontrol.js?v=158','./kontrol-esit.js?v=158','./uygkapat-esit.js?v=158','./kaza-esit.js?v=158','./fark-esit.js?v=158','./esitle.js?v=158','./teksen-esit.js?v=158','./karne.js?v=158','./planal.js?v=158','./program.js?v=158','./hazirlik.js?v=158','./egitimicerik.js?v=158','./evrakoku.js?v=158','./foto.js?v=158','./siklik.js?v=158','./merkez.js?v=158','./sihirbaz.js?v=158','./perioku.js?v=158','./periyodik.js?v=158','./belge.js?v=158','./akis.js?v=158','./uygulama.js?v=158'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=158','./yerlesim.json?v=158','./ekler/formmgz004.1.pdf?v=158','./ekler/formmgz004.4.pdf?v=158','./ekler/formmgz004.3.pdf?v=158','./ekler/formmgz006.3.pdf?v=158','./ekler/formek1-acil-ekip.pdf?v=158','./ekler/formrisk-ekip-atama.pdf?v=158','./vendor/pdf-lib.min.js?v=158','./vendor/fontkit.umd.min.js?v=158','./vendor/pdf.min.mjs?v=158','./vendor/pdf.worker.min.mjs?v=158','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
