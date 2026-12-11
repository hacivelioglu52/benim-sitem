/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v159';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=159','./veri.js?v=159','./uygkapat.js?v=159','./kayit.js?v=159','./yedek.js?v=159','./personel.js?v=159','./teksen.js?v=159','./jszip.min.js?v=159','./rapor.js?v=159','./pdfindir.js?v=159','./evrak.js?v=159','./depo.js?v=159','./katilim.js?v=159','./sinav.js?v=159','./kaza.js?v=159','./risk.js?v=159','./acildurum.js?v=159','./fotoper.js?v=159','./sertifika.js?v=159','./personelevrak.js?v=159','./evraktakim.js?v=159','./hazirla.js?v=159','./degerlendirme.js?v=159','./koton.js?v=159','./ortak.js?v=159','./plan.js?v=159','./teksenpdf.js?v=159','./eski.js?v=159','./teksen-logo.png','./ziyaret.js?v=159','./kontrol.js?v=159','./kontrol-esit.js?v=159','./uygkapat-esit.js?v=159','./kaza-esit.js?v=159','./fark-esit.js?v=159','./esitle.js?v=159','./teksen-esit.js?v=159','./karne.js?v=159','./planal.js?v=159','./program.js?v=159','./hazirlik.js?v=159','./egitimicerik.js?v=159','./evrakoku.js?v=159','./foto.js?v=159','./siklik.js?v=159','./merkez.js?v=159','./sihirbaz.js?v=159','./perioku.js?v=159','./periyodik.js?v=159','./belge.js?v=159','./akis.js?v=159','./uygulama.js?v=159'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=159','./yerlesim.json?v=159','./ekler/formmgz004.1.pdf?v=159','./ekler/formmgz004.4.pdf?v=159','./ekler/formmgz004.3.pdf?v=159','./ekler/formmgz006.3.pdf?v=159','./ekler/formek1-acil-ekip.pdf?v=159','./ekler/formrisk-ekip-atama.pdf?v=159','./vendor/pdf-lib.min.js?v=159','./vendor/fontkit.umd.min.js?v=159','./vendor/pdf.min.mjs?v=159','./vendor/pdf.worker.min.mjs?v=159','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
