/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v144';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=144','./veri.js?v=144','./uygkapat.js?v=144','./kayit.js?v=144','./yedek.js?v=144','./personel.js?v=144','./teksen.js?v=144','./jszip.min.js?v=144','./rapor.js?v=144','./pdfindir.js?v=144','./evrak.js?v=144','./depo.js?v=144','./katilim.js?v=144','./sinav.js?v=144','./kaza.js?v=144','./risk.js?v=144','./acildurum.js?v=144','./fotoper.js?v=144','./sertifika.js?v=144','./degerlendirme.js?v=144','./koton.js?v=144','./ortak.js?v=144','./plan.js?v=144','./teksenpdf.js?v=144','./eski.js?v=144','./teksen-logo.png','./ziyaret.js?v=144','./kontrol.js?v=144','./kontrol-esit.js?v=144','./uygkapat-esit.js?v=144','./kaza-esit.js?v=144','./fark-esit.js?v=144','./esitle.js?v=144','./teksen-esit.js?v=144','./karne.js?v=144','./planal.js?v=144','./program.js?v=144','./hazirlik.js?v=144','./egitimicerik.js?v=144','./evrakoku.js?v=144','./foto.js?v=144','./siklik.js?v=144','./merkez.js?v=144','./sihirbaz.js?v=144','./perioku.js?v=144','./periyodik.js?v=144','./belge.js?v=144','./akis.js?v=144','./uygulama.js?v=144'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=144','./yerlesim.json?v=144','./ekler/formmgz004.1.pdf?v=144','./ekler/formmgz004.4.pdf?v=144','./ekler/formmgz004.3.pdf?v=144','./ekler/formmgz006.3.pdf?v=144','./ekler/formek1-acil-ekip.pdf?v=144','./ekler/formrisk-ekip-atama.pdf?v=144','./vendor/pdf-lib.min.js?v=144','./vendor/fontkit.umd.min.js?v=144','./vendor/pdf.min.mjs?v=144','./vendor/pdf.worker.min.mjs?v=144','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
