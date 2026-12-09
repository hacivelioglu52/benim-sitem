/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v117';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=117','./veri.js?v=117','./uygkapat.js?v=117','./kayit.js?v=117','./yedek.js?v=117','./personel.js?v=117','./teksen.js?v=117','./jszip.min.js?v=117','./rapor.js?v=117','./pdfindir.js?v=117','./evrak.js?v=117','./depo.js?v=117','./katilim.js?v=117','./sinav.js?v=117','./kaza.js?v=117','./degerlendirme.js?v=117','./koton.js?v=117','./ortak.js?v=117','./plan.js?v=117','./teksenpdf.js?v=117','./eski.js?v=117','./teksen-logo.png','./ziyaret.js?v=117','./kontrol.js?v=117','./kontrol-esit.js?v=117','./uygkapat-esit.js?v=117','./kaza-esit.js?v=117','./fark-esit.js?v=117','./esitle.js?v=117','./teksen-esit.js?v=117','./karne.js?v=117','./planal.js?v=117','./program.js?v=117','./hazirlik.js?v=117','./egitimicerik.js?v=117','./evrakoku.js?v=117','./foto.js?v=117','./siklik.js?v=117','./merkez.js?v=117','./sihirbaz.js?v=117','./perioku.js?v=117','./periyodik.js?v=117','./belge.js?v=117','./akis.js?v=117','./uygulama.js?v=117'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=117','./yerlesim.json?v=117','./ekler/formmgz004.1.pdf?v=117','./ekler/formmgz004.4.pdf?v=117','./ekler/formmgz004.3.pdf?v=117','./ekler/formmgz006.3.pdf?v=117','./ekler/formek1-acil-ekip.pdf?v=117','./ekler/formrisk-ekip-atama.pdf?v=117','./vendor/pdf-lib.min.js?v=117','./vendor/fontkit.umd.min.js?v=117','./vendor/pdf.min.mjs?v=117','./vendor/pdf.worker.min.mjs?v=117','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
