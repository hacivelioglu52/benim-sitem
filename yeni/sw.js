/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v215';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=191','./veri.js?v=191','./uygkapat.js?v=191','./kayit.js?v=191','./yedek.js?v=191','./personel.js?v=191','./teksen.js?v=191','./jszip.min.js?v=191','./rapor.js?v=191','./pdfindir.js?v=191','./evrak.js?v=191','./depo.js?v=191','./katilim.js?v=191','./sinav.js?v=191','./kaza.js?v=191','./risk.js?v=191','./acildurum.js?v=191','./fotoper.js?v=191','./sertifika.js?v=191','./personelevrak.js?v=191','./evraktakim.js?v=191','./hazirla.js?v=191','./degerlendirme.js?v=191','./yillik.js?v=191','./logolar.js?v=199','./logo.js?v=191','./koton.js?v=191','./ortak.js?v=191','./plan.js?v=191','./teksenpdf.js?v=191','./eski.js?v=191','./teksen-logo.png','./ziyaret.js?v=191','./kontrol.js?v=191','./kontrol-esit.js?v=191','./uygkapat-esit.js?v=191','./kaza-esit.js?v=191','./fark-esit.js?v=191','./esitle.js?v=191','./teksen-esit.js?v=191','./karne.js?v=191','./planal.js?v=191','./program.js?v=191','./hazirlik.js?v=191','./egitimicerik.js?v=191','./evrakoku.js?v=191','./foto.js?v=191','./siklik.js?v=191','./merkez.js?v=191','./sihirbaz.js?v=191','./perioku.js?v=191','./periyodik.js?v=191','./belge.js?v=191','./akis.js?v=191','./uygulama.js?v=191'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=191','./yerlesim.json?v=191','./ekler/formmgz004.1.pdf?v=191','./ekler/formmgz004.4.pdf?v=191','./ekler/formmgz004.3.pdf?v=191','./ekler/formmgz006.3.pdf?v=191','./ekler/formek1-acil-ekip.pdf?v=191','./ekler/formrisk-ekip-atama.pdf?v=191','./vendor/pdf-lib.min.js?v=191','./vendor/fontkit.umd.min.js?v=191','./vendor/pdf.min.mjs?v=191','./vendor/pdf.worker.min.mjs?v=191','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
