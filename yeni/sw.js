/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v173';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=173','./veri.js?v=173','./uygkapat.js?v=173','./kayit.js?v=173','./yedek.js?v=173','./personel.js?v=173','./teksen.js?v=173','./jszip.min.js?v=173','./rapor.js?v=173','./pdfindir.js?v=173','./evrak.js?v=173','./depo.js?v=173','./katilim.js?v=173','./sinav.js?v=173','./kaza.js?v=173','./risk.js?v=173','./acildurum.js?v=173','./fotoper.js?v=173','./sertifika.js?v=173','./personelevrak.js?v=173','./evraktakim.js?v=173','./hazirla.js?v=173','./degerlendirme.js?v=173','./yillik.js?v=173','./koton.js?v=173','./ortak.js?v=173','./plan.js?v=173','./teksenpdf.js?v=173','./eski.js?v=173','./teksen-logo.png','./ziyaret.js?v=173','./kontrol.js?v=173','./kontrol-esit.js?v=173','./uygkapat-esit.js?v=173','./kaza-esit.js?v=173','./fark-esit.js?v=173','./esitle.js?v=173','./teksen-esit.js?v=173','./karne.js?v=173','./planal.js?v=173','./program.js?v=173','./hazirlik.js?v=173','./egitimicerik.js?v=173','./evrakoku.js?v=173','./foto.js?v=173','./siklik.js?v=173','./merkez.js?v=173','./sihirbaz.js?v=173','./perioku.js?v=173','./periyodik.js?v=173','./belge.js?v=173','./akis.js?v=173','./uygulama.js?v=173'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=173','./yerlesim.json?v=173','./ekler/formmgz004.1.pdf?v=173','./ekler/formmgz004.4.pdf?v=173','./ekler/formmgz004.3.pdf?v=173','./ekler/formmgz006.3.pdf?v=173','./ekler/formek1-acil-ekip.pdf?v=173','./ekler/formrisk-ekip-atama.pdf?v=173','./vendor/pdf-lib.min.js?v=173','./vendor/fontkit.umd.min.js?v=173','./vendor/pdf.min.mjs?v=173','./vendor/pdf.worker.min.mjs?v=173','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
