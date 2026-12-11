/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v147';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=147','./veri.js?v=147','./uygkapat.js?v=147','./kayit.js?v=147','./yedek.js?v=147','./personel.js?v=147','./teksen.js?v=147','./jszip.min.js?v=147','./rapor.js?v=147','./pdfindir.js?v=147','./evrak.js?v=147','./depo.js?v=147','./katilim.js?v=147','./sinav.js?v=147','./kaza.js?v=147','./risk.js?v=147','./acildurum.js?v=147','./fotoper.js?v=147','./sertifika.js?v=147','./degerlendirme.js?v=147','./koton.js?v=147','./ortak.js?v=147','./plan.js?v=147','./teksenpdf.js?v=147','./eski.js?v=147','./teksen-logo.png','./ziyaret.js?v=147','./kontrol.js?v=147','./kontrol-esit.js?v=147','./uygkapat-esit.js?v=147','./kaza-esit.js?v=147','./fark-esit.js?v=147','./esitle.js?v=147','./teksen-esit.js?v=147','./karne.js?v=147','./planal.js?v=147','./program.js?v=147','./hazirlik.js?v=147','./egitimicerik.js?v=147','./evrakoku.js?v=147','./foto.js?v=147','./siklik.js?v=147','./merkez.js?v=147','./sihirbaz.js?v=147','./perioku.js?v=147','./periyodik.js?v=147','./belge.js?v=147','./akis.js?v=147','./uygulama.js?v=147'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=147','./yerlesim.json?v=147','./ekler/formmgz004.1.pdf?v=147','./ekler/formmgz004.4.pdf?v=147','./ekler/formmgz004.3.pdf?v=147','./ekler/formmgz006.3.pdf?v=147','./ekler/formek1-acil-ekip.pdf?v=147','./ekler/formrisk-ekip-atama.pdf?v=147','./vendor/pdf-lib.min.js?v=147','./vendor/fontkit.umd.min.js?v=147','./vendor/pdf.min.mjs?v=147','./vendor/pdf.worker.min.mjs?v=147','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
