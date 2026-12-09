/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v121';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=121','./veri.js?v=121','./uygkapat.js?v=121','./kayit.js?v=121','./yedek.js?v=121','./personel.js?v=121','./teksen.js?v=121','./jszip.min.js?v=121','./rapor.js?v=121','./pdfindir.js?v=121','./evrak.js?v=121','./depo.js?v=121','./katilim.js?v=121','./sinav.js?v=121','./kaza.js?v=121','./degerlendirme.js?v=121','./koton.js?v=121','./ortak.js?v=121','./plan.js?v=121','./teksenpdf.js?v=121','./eski.js?v=121','./teksen-logo.png','./ziyaret.js?v=121','./kontrol.js?v=121','./kontrol-esit.js?v=121','./uygkapat-esit.js?v=121','./kaza-esit.js?v=121','./fark-esit.js?v=121','./esitle.js?v=121','./teksen-esit.js?v=121','./karne.js?v=121','./planal.js?v=121','./program.js?v=121','./hazirlik.js?v=121','./egitimicerik.js?v=121','./evrakoku.js?v=121','./foto.js?v=121','./siklik.js?v=121','./merkez.js?v=121','./sihirbaz.js?v=121','./perioku.js?v=121','./periyodik.js?v=121','./belge.js?v=121','./akis.js?v=121','./uygulama.js?v=121'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=121','./yerlesim.json?v=121','./ekler/formmgz004.1.pdf?v=121','./ekler/formmgz004.4.pdf?v=121','./ekler/formmgz004.3.pdf?v=121','./ekler/formmgz006.3.pdf?v=121','./ekler/formek1-acil-ekip.pdf?v=121','./ekler/formrisk-ekip-atama.pdf?v=121','./vendor/pdf-lib.min.js?v=121','./vendor/fontkit.umd.min.js?v=121','./vendor/pdf.min.mjs?v=121','./vendor/pdf.worker.min.mjs?v=121','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
