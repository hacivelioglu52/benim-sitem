/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v167';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=167','./veri.js?v=167','./uygkapat.js?v=167','./kayit.js?v=167','./yedek.js?v=167','./personel.js?v=167','./teksen.js?v=167','./jszip.min.js?v=167','./rapor.js?v=167','./pdfindir.js?v=167','./evrak.js?v=167','./depo.js?v=167','./katilim.js?v=167','./sinav.js?v=167','./kaza.js?v=167','./risk.js?v=167','./acildurum.js?v=167','./fotoper.js?v=167','./sertifika.js?v=167','./personelevrak.js?v=167','./evraktakim.js?v=167','./hazirla.js?v=167','./degerlendirme.js?v=167','./yillik.js?v=167','./koton.js?v=167','./ortak.js?v=167','./plan.js?v=167','./teksenpdf.js?v=167','./eski.js?v=167','./teksen-logo.png','./ziyaret.js?v=167','./kontrol.js?v=167','./kontrol-esit.js?v=167','./uygkapat-esit.js?v=167','./kaza-esit.js?v=167','./fark-esit.js?v=167','./esitle.js?v=167','./teksen-esit.js?v=167','./karne.js?v=167','./planal.js?v=167','./program.js?v=167','./hazirlik.js?v=167','./egitimicerik.js?v=167','./evrakoku.js?v=167','./foto.js?v=167','./siklik.js?v=167','./merkez.js?v=167','./sihirbaz.js?v=167','./perioku.js?v=167','./periyodik.js?v=167','./belge.js?v=167','./akis.js?v=167','./uygulama.js?v=167'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=167','./yerlesim.json?v=167','./ekler/formmgz004.1.pdf?v=167','./ekler/formmgz004.4.pdf?v=167','./ekler/formmgz004.3.pdf?v=167','./ekler/formmgz006.3.pdf?v=167','./ekler/formek1-acil-ekip.pdf?v=167','./ekler/formrisk-ekip-atama.pdf?v=167','./vendor/pdf-lib.min.js?v=167','./vendor/fontkit.umd.min.js?v=167','./vendor/pdf.min.mjs?v=167','./vendor/pdf.worker.min.mjs?v=167','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
