/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v139';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=139','./veri.js?v=139','./uygkapat.js?v=139','./kayit.js?v=139','./yedek.js?v=139','./personel.js?v=139','./teksen.js?v=139','./jszip.min.js?v=139','./rapor.js?v=139','./pdfindir.js?v=139','./evrak.js?v=139','./depo.js?v=139','./katilim.js?v=139','./sinav.js?v=139','./kaza.js?v=139','./risk.js?v=139','./acildurum.js?v=139','./fotoper.js?v=139','./degerlendirme.js?v=139','./koton.js?v=139','./ortak.js?v=139','./plan.js?v=139','./teksenpdf.js?v=139','./eski.js?v=139','./teksen-logo.png','./ziyaret.js?v=139','./kontrol.js?v=139','./kontrol-esit.js?v=139','./uygkapat-esit.js?v=139','./kaza-esit.js?v=139','./fark-esit.js?v=139','./esitle.js?v=139','./teksen-esit.js?v=139','./karne.js?v=139','./planal.js?v=139','./program.js?v=139','./hazirlik.js?v=139','./egitimicerik.js?v=139','./evrakoku.js?v=139','./foto.js?v=139','./siklik.js?v=139','./merkez.js?v=139','./sihirbaz.js?v=139','./perioku.js?v=139','./periyodik.js?v=139','./belge.js?v=139','./akis.js?v=139','./uygulama.js?v=139'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=139','./yerlesim.json?v=139','./ekler/formmgz004.1.pdf?v=139','./ekler/formmgz004.4.pdf?v=139','./ekler/formmgz004.3.pdf?v=139','./ekler/formmgz006.3.pdf?v=139','./ekler/formek1-acil-ekip.pdf?v=139','./ekler/formrisk-ekip-atama.pdf?v=139','./vendor/pdf-lib.min.js?v=139','./vendor/fontkit.umd.min.js?v=139','./vendor/pdf.min.mjs?v=139','./vendor/pdf.worker.min.mjs?v=139','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
