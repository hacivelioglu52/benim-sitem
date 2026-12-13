/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v181';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=181','./veri.js?v=181','./uygkapat.js?v=181','./kayit.js?v=181','./yedek.js?v=181','./personel.js?v=181','./teksen.js?v=181','./jszip.min.js?v=181','./rapor.js?v=181','./pdfindir.js?v=181','./evrak.js?v=181','./depo.js?v=181','./katilim.js?v=181','./sinav.js?v=181','./kaza.js?v=181','./risk.js?v=181','./acildurum.js?v=181','./fotoper.js?v=181','./sertifika.js?v=181','./personelevrak.js?v=181','./evraktakim.js?v=181','./hazirla.js?v=181','./degerlendirme.js?v=181','./yillik.js?v=181','./koton.js?v=181','./ortak.js?v=181','./plan.js?v=181','./teksenpdf.js?v=181','./eski.js?v=181','./teksen-logo.png','./ziyaret.js?v=181','./kontrol.js?v=181','./kontrol-esit.js?v=181','./uygkapat-esit.js?v=181','./kaza-esit.js?v=181','./fark-esit.js?v=181','./esitle.js?v=181','./teksen-esit.js?v=181','./karne.js?v=181','./planal.js?v=181','./program.js?v=181','./hazirlik.js?v=181','./egitimicerik.js?v=181','./evrakoku.js?v=181','./foto.js?v=181','./siklik.js?v=181','./merkez.js?v=181','./sihirbaz.js?v=181','./perioku.js?v=181','./periyodik.js?v=181','./belge.js?v=181','./akis.js?v=181','./uygulama.js?v=181'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=181','./yerlesim.json?v=181','./ekler/formmgz004.1.pdf?v=181','./ekler/formmgz004.4.pdf?v=181','./ekler/formmgz004.3.pdf?v=181','./ekler/formmgz006.3.pdf?v=181','./ekler/formek1-acil-ekip.pdf?v=181','./ekler/formrisk-ekip-atama.pdf?v=181','./vendor/pdf-lib.min.js?v=181','./vendor/fontkit.umd.min.js?v=181','./vendor/pdf.min.mjs?v=181','./vendor/pdf.worker.min.mjs?v=181','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
