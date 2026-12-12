/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v170';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=170','./veri.js?v=170','./uygkapat.js?v=170','./kayit.js?v=170','./yedek.js?v=170','./personel.js?v=170','./teksen.js?v=170','./jszip.min.js?v=170','./rapor.js?v=170','./pdfindir.js?v=170','./evrak.js?v=170','./depo.js?v=170','./katilim.js?v=170','./sinav.js?v=170','./kaza.js?v=170','./risk.js?v=170','./acildurum.js?v=170','./fotoper.js?v=170','./sertifika.js?v=170','./personelevrak.js?v=170','./evraktakim.js?v=170','./hazirla.js?v=170','./degerlendirme.js?v=170','./yillik.js?v=170','./koton.js?v=170','./ortak.js?v=170','./plan.js?v=170','./teksenpdf.js?v=170','./eski.js?v=170','./teksen-logo.png','./ziyaret.js?v=170','./kontrol.js?v=170','./kontrol-esit.js?v=170','./uygkapat-esit.js?v=170','./kaza-esit.js?v=170','./fark-esit.js?v=170','./esitle.js?v=170','./teksen-esit.js?v=170','./karne.js?v=170','./planal.js?v=170','./program.js?v=170','./hazirlik.js?v=170','./egitimicerik.js?v=170','./evrakoku.js?v=170','./foto.js?v=170','./siklik.js?v=170','./merkez.js?v=170','./sihirbaz.js?v=170','./perioku.js?v=170','./periyodik.js?v=170','./belge.js?v=170','./akis.js?v=170','./uygulama.js?v=170'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=170','./yerlesim.json?v=170','./ekler/formmgz004.1.pdf?v=170','./ekler/formmgz004.4.pdf?v=170','./ekler/formmgz004.3.pdf?v=170','./ekler/formmgz006.3.pdf?v=170','./ekler/formek1-acil-ekip.pdf?v=170','./ekler/formrisk-ekip-atama.pdf?v=170','./vendor/pdf-lib.min.js?v=170','./vendor/fontkit.umd.min.js?v=170','./vendor/pdf.min.mjs?v=170','./vendor/pdf.worker.min.mjs?v=170','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
