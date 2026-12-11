/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v157';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=157','./veri.js?v=157','./uygkapat.js?v=157','./kayit.js?v=157','./yedek.js?v=157','./personel.js?v=157','./teksen.js?v=157','./jszip.min.js?v=157','./rapor.js?v=157','./pdfindir.js?v=157','./evrak.js?v=157','./depo.js?v=157','./katilim.js?v=157','./sinav.js?v=157','./kaza.js?v=157','./risk.js?v=157','./acildurum.js?v=157','./fotoper.js?v=157','./sertifika.js?v=157','./personelevrak.js?v=157','./evraktakim.js?v=157','./hazirla.js?v=157','./degerlendirme.js?v=157','./koton.js?v=157','./ortak.js?v=157','./plan.js?v=157','./teksenpdf.js?v=157','./eski.js?v=157','./teksen-logo.png','./ziyaret.js?v=157','./kontrol.js?v=157','./kontrol-esit.js?v=157','./uygkapat-esit.js?v=157','./kaza-esit.js?v=157','./fark-esit.js?v=157','./esitle.js?v=157','./teksen-esit.js?v=157','./karne.js?v=157','./planal.js?v=157','./program.js?v=157','./hazirlik.js?v=157','./egitimicerik.js?v=157','./evrakoku.js?v=157','./foto.js?v=157','./siklik.js?v=157','./merkez.js?v=157','./sihirbaz.js?v=157','./perioku.js?v=157','./periyodik.js?v=157','./belge.js?v=157','./akis.js?v=157','./uygulama.js?v=157'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=157','./yerlesim.json?v=157','./ekler/formmgz004.1.pdf?v=157','./ekler/formmgz004.4.pdf?v=157','./ekler/formmgz004.3.pdf?v=157','./ekler/formmgz006.3.pdf?v=157','./ekler/formek1-acil-ekip.pdf?v=157','./ekler/formrisk-ekip-atama.pdf?v=157','./vendor/pdf-lib.min.js?v=157','./vendor/fontkit.umd.min.js?v=157','./vendor/pdf.min.mjs?v=157','./vendor/pdf.worker.min.mjs?v=157','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
