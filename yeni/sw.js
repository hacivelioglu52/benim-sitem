/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v176';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=176','./veri.js?v=176','./uygkapat.js?v=176','./kayit.js?v=176','./yedek.js?v=176','./personel.js?v=176','./teksen.js?v=176','./jszip.min.js?v=176','./rapor.js?v=176','./pdfindir.js?v=176','./evrak.js?v=176','./depo.js?v=176','./katilim.js?v=176','./sinav.js?v=176','./kaza.js?v=176','./risk.js?v=176','./acildurum.js?v=176','./fotoper.js?v=176','./sertifika.js?v=176','./personelevrak.js?v=176','./evraktakim.js?v=176','./hazirla.js?v=176','./degerlendirme.js?v=176','./yillik.js?v=176','./koton.js?v=176','./ortak.js?v=176','./plan.js?v=176','./teksenpdf.js?v=176','./eski.js?v=176','./teksen-logo.png','./ziyaret.js?v=176','./kontrol.js?v=176','./kontrol-esit.js?v=176','./uygkapat-esit.js?v=176','./kaza-esit.js?v=176','./fark-esit.js?v=176','./esitle.js?v=176','./teksen-esit.js?v=176','./karne.js?v=176','./planal.js?v=176','./program.js?v=176','./hazirlik.js?v=176','./egitimicerik.js?v=176','./evrakoku.js?v=176','./foto.js?v=176','./siklik.js?v=176','./merkez.js?v=176','./sihirbaz.js?v=176','./perioku.js?v=176','./periyodik.js?v=176','./belge.js?v=176','./akis.js?v=176','./uygulama.js?v=176'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=176','./yerlesim.json?v=176','./ekler/formmgz004.1.pdf?v=176','./ekler/formmgz004.4.pdf?v=176','./ekler/formmgz004.3.pdf?v=176','./ekler/formmgz006.3.pdf?v=176','./ekler/formek1-acil-ekip.pdf?v=176','./ekler/formrisk-ekip-atama.pdf?v=176','./vendor/pdf-lib.min.js?v=176','./vendor/fontkit.umd.min.js?v=176','./vendor/pdf.min.mjs?v=176','./vendor/pdf.worker.min.mjs?v=176','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
