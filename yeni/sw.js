/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v153';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=153','./veri.js?v=153','./uygkapat.js?v=153','./kayit.js?v=153','./yedek.js?v=153','./personel.js?v=153','./teksen.js?v=153','./jszip.min.js?v=153','./rapor.js?v=153','./pdfindir.js?v=153','./evrak.js?v=153','./depo.js?v=153','./katilim.js?v=153','./sinav.js?v=153','./kaza.js?v=153','./risk.js?v=153','./acildurum.js?v=153','./fotoper.js?v=153','./sertifika.js?v=153','./degerlendirme.js?v=153','./koton.js?v=153','./ortak.js?v=153','./plan.js?v=153','./teksenpdf.js?v=153','./eski.js?v=153','./teksen-logo.png','./ziyaret.js?v=153','./kontrol.js?v=153','./kontrol-esit.js?v=153','./uygkapat-esit.js?v=153','./kaza-esit.js?v=153','./fark-esit.js?v=153','./esitle.js?v=153','./teksen-esit.js?v=153','./karne.js?v=153','./planal.js?v=153','./program.js?v=153','./hazirlik.js?v=153','./egitimicerik.js?v=153','./evrakoku.js?v=153','./foto.js?v=153','./siklik.js?v=153','./merkez.js?v=153','./sihirbaz.js?v=153','./perioku.js?v=153','./periyodik.js?v=153','./belge.js?v=153','./akis.js?v=153','./uygulama.js?v=153'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=153','./yerlesim.json?v=153','./ekler/formmgz004.1.pdf?v=153','./ekler/formmgz004.4.pdf?v=153','./ekler/formmgz004.3.pdf?v=153','./ekler/formmgz006.3.pdf?v=153','./ekler/formek1-acil-ekip.pdf?v=153','./ekler/formrisk-ekip-atama.pdf?v=153','./vendor/pdf-lib.min.js?v=153','./vendor/fontkit.umd.min.js?v=153','./vendor/pdf.min.mjs?v=153','./vendor/pdf.worker.min.mjs?v=153','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
