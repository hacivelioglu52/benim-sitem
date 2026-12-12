/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v163';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=163','./veri.js?v=163','./uygkapat.js?v=163','./kayit.js?v=163','./yedek.js?v=163','./personel.js?v=163','./teksen.js?v=163','./jszip.min.js?v=163','./rapor.js?v=163','./pdfindir.js?v=163','./evrak.js?v=163','./depo.js?v=163','./katilim.js?v=163','./sinav.js?v=163','./kaza.js?v=163','./risk.js?v=163','./acildurum.js?v=163','./fotoper.js?v=163','./sertifika.js?v=163','./personelevrak.js?v=163','./evraktakim.js?v=163','./hazirla.js?v=163','./degerlendirme.js?v=163','./yillik.js?v=163','./koton.js?v=163','./ortak.js?v=163','./plan.js?v=163','./teksenpdf.js?v=163','./eski.js?v=163','./teksen-logo.png','./ziyaret.js?v=163','./kontrol.js?v=163','./kontrol-esit.js?v=163','./uygkapat-esit.js?v=163','./kaza-esit.js?v=163','./fark-esit.js?v=163','./esitle.js?v=163','./teksen-esit.js?v=163','./karne.js?v=163','./planal.js?v=163','./program.js?v=163','./hazirlik.js?v=163','./egitimicerik.js?v=163','./evrakoku.js?v=163','./foto.js?v=163','./siklik.js?v=163','./merkez.js?v=163','./sihirbaz.js?v=163','./perioku.js?v=163','./periyodik.js?v=163','./belge.js?v=163','./akis.js?v=163','./uygulama.js?v=163'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=163','./yerlesim.json?v=163','./ekler/formmgz004.1.pdf?v=163','./ekler/formmgz004.4.pdf?v=163','./ekler/formmgz004.3.pdf?v=163','./ekler/formmgz006.3.pdf?v=163','./ekler/formek1-acil-ekip.pdf?v=163','./ekler/formrisk-ekip-atama.pdf?v=163','./vendor/pdf-lib.min.js?v=163','./vendor/fontkit.umd.min.js?v=163','./vendor/pdf.min.mjs?v=163','./vendor/pdf.worker.min.mjs?v=163','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
