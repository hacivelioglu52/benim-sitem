/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v104';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=104','./veri.js?v=104','./uygkapat.js?v=104','./kayit.js?v=104','./yedek.js?v=104','./personel.js?v=104','./teksen.js?v=104','./jszip.min.js?v=104','./rapor.js?v=104','./pdfindir.js?v=104','./evrak.js?v=104','./depo.js?v=104','./katilim.js?v=104','./sinav.js?v=104','./kaza.js?v=104','./degerlendirme.js?v=104','./koton.js?v=104','./ortak.js?v=104','./plan.js?v=104','./teksenpdf.js?v=104','./eski.js?v=104','./teksen-logo.png','./ziyaret.js?v=104','./kontrol.js?v=104','./kontrol-esit.js?v=104','./uygkapat-esit.js?v=104','./kaza-esit.js?v=104','./fark-esit.js?v=104','./esitle.js?v=104','./teksen-esit.js?v=104','./karne.js?v=104','./planal.js?v=104','./program.js?v=104','./hazirlik.js?v=104','./egitimicerik.js?v=104','./evrakoku.js?v=104','./foto.js?v=104','./merkez.js?v=104','./sihirbaz.js?v=104','./perioku.js?v=104','./periyodik.js?v=104','./belge.js?v=104','./akis.js?v=104','./uygulama.js?v=104'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=104','./yerlesim.json?v=104','./ekler/formmgz004.1.pdf?v=104','./ekler/formmgz004.4.pdf?v=104','./ekler/formmgz004.3.pdf?v=104','./ekler/formmgz006.3.pdf?v=104','./ekler/formek1-acil-ekip.pdf?v=104','./ekler/formrisk-ekip-atama.pdf?v=104','./vendor/pdf-lib.min.js?v=104','./vendor/fontkit.umd.min.js?v=104','./vendor/pdf.min.mjs?v=104','./vendor/pdf.worker.min.mjs?v=104','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
