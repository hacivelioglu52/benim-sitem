/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v135';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=135','./veri.js?v=135','./uygkapat.js?v=135','./kayit.js?v=135','./yedek.js?v=135','./personel.js?v=135','./teksen.js?v=135','./jszip.min.js?v=135','./rapor.js?v=135','./pdfindir.js?v=135','./evrak.js?v=135','./depo.js?v=135','./katilim.js?v=135','./sinav.js?v=135','./kaza.js?v=135','./risk.js?v=135','./acildurum.js?v=135','./fotoper.js?v=135','./degerlendirme.js?v=135','./koton.js?v=135','./ortak.js?v=135','./plan.js?v=135','./teksenpdf.js?v=135','./eski.js?v=135','./teksen-logo.png','./ziyaret.js?v=135','./kontrol.js?v=135','./kontrol-esit.js?v=135','./uygkapat-esit.js?v=135','./kaza-esit.js?v=135','./fark-esit.js?v=135','./esitle.js?v=135','./teksen-esit.js?v=135','./karne.js?v=135','./planal.js?v=135','./program.js?v=135','./hazirlik.js?v=135','./egitimicerik.js?v=135','./evrakoku.js?v=135','./foto.js?v=135','./siklik.js?v=135','./merkez.js?v=135','./sihirbaz.js?v=135','./perioku.js?v=135','./periyodik.js?v=135','./belge.js?v=135','./akis.js?v=135','./uygulama.js?v=135'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=135','./yerlesim.json?v=135','./ekler/formmgz004.1.pdf?v=135','./ekler/formmgz004.4.pdf?v=135','./ekler/formmgz004.3.pdf?v=135','./ekler/formmgz006.3.pdf?v=135','./ekler/formek1-acil-ekip.pdf?v=135','./ekler/formrisk-ekip-atama.pdf?v=135','./vendor/pdf-lib.min.js?v=135','./vendor/fontkit.umd.min.js?v=135','./vendor/pdf.min.mjs?v=135','./vendor/pdf.worker.min.mjs?v=135','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
