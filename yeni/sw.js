/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v108';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=108','./veri.js?v=108','./uygkapat.js?v=108','./kayit.js?v=108','./yedek.js?v=108','./personel.js?v=108','./teksen.js?v=108','./jszip.min.js?v=108','./rapor.js?v=108','./pdfindir.js?v=108','./evrak.js?v=108','./depo.js?v=108','./katilim.js?v=108','./sinav.js?v=108','./kaza.js?v=108','./degerlendirme.js?v=108','./koton.js?v=108','./ortak.js?v=108','./plan.js?v=108','./teksenpdf.js?v=108','./eski.js?v=108','./teksen-logo.png','./ziyaret.js?v=108','./kontrol.js?v=108','./kontrol-esit.js?v=108','./uygkapat-esit.js?v=108','./kaza-esit.js?v=108','./fark-esit.js?v=108','./esitle.js?v=108','./teksen-esit.js?v=108','./karne.js?v=108','./planal.js?v=108','./program.js?v=108','./hazirlik.js?v=108','./egitimicerik.js?v=108','./evrakoku.js?v=108','./foto.js?v=108','./siklik.js?v=108','./merkez.js?v=108','./sihirbaz.js?v=108','./perioku.js?v=108','./periyodik.js?v=108','./belge.js?v=108','./akis.js?v=108','./uygulama.js?v=108'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=108','./yerlesim.json?v=108','./ekler/formmgz004.1.pdf?v=108','./ekler/formmgz004.4.pdf?v=108','./ekler/formmgz004.3.pdf?v=108','./ekler/formmgz006.3.pdf?v=108','./ekler/formek1-acil-ekip.pdf?v=108','./ekler/formrisk-ekip-atama.pdf?v=108','./vendor/pdf-lib.min.js?v=108','./vendor/fontkit.umd.min.js?v=108','./vendor/pdf.min.mjs?v=108','./vendor/pdf.worker.min.mjs?v=108','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
