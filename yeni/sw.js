/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v151';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=151','./veri.js?v=151','./uygkapat.js?v=151','./kayit.js?v=151','./yedek.js?v=151','./personel.js?v=151','./teksen.js?v=151','./jszip.min.js?v=151','./rapor.js?v=151','./pdfindir.js?v=151','./evrak.js?v=151','./depo.js?v=151','./katilim.js?v=151','./sinav.js?v=151','./kaza.js?v=151','./risk.js?v=151','./acildurum.js?v=151','./fotoper.js?v=151','./sertifika.js?v=151','./degerlendirme.js?v=151','./koton.js?v=151','./ortak.js?v=151','./plan.js?v=151','./teksenpdf.js?v=151','./eski.js?v=151','./teksen-logo.png','./ziyaret.js?v=151','./kontrol.js?v=151','./kontrol-esit.js?v=151','./uygkapat-esit.js?v=151','./kaza-esit.js?v=151','./fark-esit.js?v=151','./esitle.js?v=151','./teksen-esit.js?v=151','./karne.js?v=151','./planal.js?v=151','./program.js?v=151','./hazirlik.js?v=151','./egitimicerik.js?v=151','./evrakoku.js?v=151','./foto.js?v=151','./siklik.js?v=151','./merkez.js?v=151','./sihirbaz.js?v=151','./perioku.js?v=151','./periyodik.js?v=151','./belge.js?v=151','./akis.js?v=151','./uygulama.js?v=151'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=151','./yerlesim.json?v=151','./ekler/formmgz004.1.pdf?v=151','./ekler/formmgz004.4.pdf?v=151','./ekler/formmgz004.3.pdf?v=151','./ekler/formmgz006.3.pdf?v=151','./ekler/formek1-acil-ekip.pdf?v=151','./ekler/formrisk-ekip-atama.pdf?v=151','./vendor/pdf-lib.min.js?v=151','./vendor/fontkit.umd.min.js?v=151','./vendor/pdf.min.mjs?v=151','./vendor/pdf.worker.min.mjs?v=151','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
