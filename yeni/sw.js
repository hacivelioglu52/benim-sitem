/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v145';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=145','./veri.js?v=145','./uygkapat.js?v=145','./kayit.js?v=145','./yedek.js?v=145','./personel.js?v=145','./teksen.js?v=145','./jszip.min.js?v=145','./rapor.js?v=145','./pdfindir.js?v=145','./evrak.js?v=145','./depo.js?v=145','./katilim.js?v=145','./sinav.js?v=145','./kaza.js?v=145','./risk.js?v=145','./acildurum.js?v=145','./fotoper.js?v=145','./sertifika.js?v=145','./degerlendirme.js?v=145','./koton.js?v=145','./ortak.js?v=145','./plan.js?v=145','./teksenpdf.js?v=145','./eski.js?v=145','./teksen-logo.png','./ziyaret.js?v=145','./kontrol.js?v=145','./kontrol-esit.js?v=145','./uygkapat-esit.js?v=145','./kaza-esit.js?v=145','./fark-esit.js?v=145','./esitle.js?v=145','./teksen-esit.js?v=145','./karne.js?v=145','./planal.js?v=145','./program.js?v=145','./hazirlik.js?v=145','./egitimicerik.js?v=145','./evrakoku.js?v=145','./foto.js?v=145','./siklik.js?v=145','./merkez.js?v=145','./sihirbaz.js?v=145','./perioku.js?v=145','./periyodik.js?v=145','./belge.js?v=145','./akis.js?v=145','./uygulama.js?v=145'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=145','./yerlesim.json?v=145','./ekler/formmgz004.1.pdf?v=145','./ekler/formmgz004.4.pdf?v=145','./ekler/formmgz004.3.pdf?v=145','./ekler/formmgz006.3.pdf?v=145','./ekler/formek1-acil-ekip.pdf?v=145','./ekler/formrisk-ekip-atama.pdf?v=145','./vendor/pdf-lib.min.js?v=145','./vendor/fontkit.umd.min.js?v=145','./vendor/pdf.min.mjs?v=145','./vendor/pdf.worker.min.mjs?v=145','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
