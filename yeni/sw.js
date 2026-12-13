/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v190';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=190','./veri.js?v=190','./uygkapat.js?v=190','./kayit.js?v=190','./yedek.js?v=190','./personel.js?v=190','./teksen.js?v=190','./jszip.min.js?v=190','./rapor.js?v=190','./pdfindir.js?v=190','./evrak.js?v=190','./depo.js?v=190','./katilim.js?v=190','./sinav.js?v=190','./kaza.js?v=190','./risk.js?v=190','./acildurum.js?v=190','./fotoper.js?v=190','./sertifika.js?v=190','./personelevrak.js?v=190','./evraktakim.js?v=190','./hazirla.js?v=190','./degerlendirme.js?v=190','./yillik.js?v=190','./logo.js?v=190','./koton.js?v=190','./ortak.js?v=190','./plan.js?v=190','./teksenpdf.js?v=190','./eski.js?v=190','./teksen-logo.png','./ziyaret.js?v=190','./kontrol.js?v=190','./kontrol-esit.js?v=190','./uygkapat-esit.js?v=190','./kaza-esit.js?v=190','./fark-esit.js?v=190','./esitle.js?v=190','./teksen-esit.js?v=190','./karne.js?v=190','./planal.js?v=190','./program.js?v=190','./hazirlik.js?v=190','./egitimicerik.js?v=190','./evrakoku.js?v=190','./foto.js?v=190','./siklik.js?v=190','./merkez.js?v=190','./sihirbaz.js?v=190','./perioku.js?v=190','./periyodik.js?v=190','./belge.js?v=190','./akis.js?v=190','./uygulama.js?v=190'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=190','./yerlesim.json?v=190','./ekler/formmgz004.1.pdf?v=190','./ekler/formmgz004.4.pdf?v=190','./ekler/formmgz004.3.pdf?v=190','./ekler/formmgz006.3.pdf?v=190','./ekler/formek1-acil-ekip.pdf?v=190','./ekler/formrisk-ekip-atama.pdf?v=190','./vendor/pdf-lib.min.js?v=190','./vendor/fontkit.umd.min.js?v=190','./vendor/pdf.min.mjs?v=190','./vendor/pdf.worker.min.mjs?v=190','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
