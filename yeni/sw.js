/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v93';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=93','./veri.js?v=93','./uygkapat.js?v=93','./kayit.js?v=93','./yedek.js?v=93','./personel.js?v=93','./teksen.js?v=93','./jszip.min.js?v=93','./rapor.js?v=93','./pdfindir.js?v=93','./evrak.js?v=93','./depo.js?v=93','./katilim.js?v=93','./sinav.js?v=93','./kaza.js?v=93','./degerlendirme.js?v=93','./koton.js?v=93','./ortak.js?v=93','./plan.js?v=93','./teksenpdf.js?v=93','./eski.js?v=93','./teksen-logo.png','./ziyaret.js?v=93','./kontrol.js?v=93','./kontrol-esit.js?v=93','./uygkapat-esit.js?v=93','./kaza-esit.js?v=93','./fark-esit.js?v=93','./esitle.js?v=93','./teksen-esit.js?v=93','./karne.js?v=93','./planal.js?v=93','./program.js?v=93','./hazirlik.js?v=93','./merkez.js?v=93','./sihirbaz.js?v=93','./perioku.js?v=93','./periyodik.js?v=93','./belge.js?v=93','./akis.js?v=93','./uygulama.js?v=93'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=93','./yerlesim.json?v=93','./ekler/formmgz004.1.pdf?v=93','./ekler/formmgz004.4.pdf?v=93','./ekler/formmgz004.3.pdf?v=93','./ekler/formmgz006.3.pdf?v=93','./ekler/formek1-acil-ekip.pdf?v=93','./ekler/formrisk-ekip-atama.pdf?v=93','./vendor/pdf-lib.min.js?v=93','./vendor/fontkit.umd.min.js?v=93','./vendor/pdf.min.mjs?v=93','./vendor/pdf.worker.min.mjs?v=93','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
