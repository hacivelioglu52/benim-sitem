/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v134';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=134','./veri.js?v=134','./uygkapat.js?v=134','./kayit.js?v=134','./yedek.js?v=134','./personel.js?v=134','./teksen.js?v=134','./jszip.min.js?v=134','./rapor.js?v=134','./pdfindir.js?v=134','./evrak.js?v=134','./depo.js?v=134','./katilim.js?v=134','./sinav.js?v=134','./kaza.js?v=134','./risk.js?v=134','./acildurum.js?v=134','./fotoper.js?v=134','./degerlendirme.js?v=134','./koton.js?v=134','./ortak.js?v=134','./plan.js?v=134','./teksenpdf.js?v=134','./eski.js?v=134','./teksen-logo.png','./ziyaret.js?v=134','./kontrol.js?v=134','./kontrol-esit.js?v=134','./uygkapat-esit.js?v=134','./kaza-esit.js?v=134','./fark-esit.js?v=134','./esitle.js?v=134','./teksen-esit.js?v=134','./karne.js?v=134','./planal.js?v=134','./program.js?v=134','./hazirlik.js?v=134','./egitimicerik.js?v=134','./evrakoku.js?v=134','./foto.js?v=134','./siklik.js?v=134','./merkez.js?v=134','./sihirbaz.js?v=134','./perioku.js?v=134','./periyodik.js?v=134','./belge.js?v=134','./akis.js?v=134','./uygulama.js?v=134'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=134','./yerlesim.json?v=134','./ekler/formmgz004.1.pdf?v=134','./ekler/formmgz004.4.pdf?v=134','./ekler/formmgz004.3.pdf?v=134','./ekler/formmgz006.3.pdf?v=134','./ekler/formek1-acil-ekip.pdf?v=134','./ekler/formrisk-ekip-atama.pdf?v=134','./vendor/pdf-lib.min.js?v=134','./vendor/fontkit.umd.min.js?v=134','./vendor/pdf.min.mjs?v=134','./vendor/pdf.worker.min.mjs?v=134','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
