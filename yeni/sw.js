/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v123';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=123','./veri.js?v=123','./uygkapat.js?v=123','./kayit.js?v=123','./yedek.js?v=123','./personel.js?v=123','./teksen.js?v=123','./jszip.min.js?v=123','./rapor.js?v=123','./pdfindir.js?v=123','./evrak.js?v=123','./depo.js?v=123','./katilim.js?v=123','./sinav.js?v=123','./kaza.js?v=123','./degerlendirme.js?v=123','./koton.js?v=123','./ortak.js?v=123','./plan.js?v=123','./teksenpdf.js?v=123','./eski.js?v=123','./teksen-logo.png','./ziyaret.js?v=123','./kontrol.js?v=123','./kontrol-esit.js?v=123','./uygkapat-esit.js?v=123','./kaza-esit.js?v=123','./fark-esit.js?v=123','./esitle.js?v=123','./teksen-esit.js?v=123','./karne.js?v=123','./planal.js?v=123','./program.js?v=123','./hazirlik.js?v=123','./egitimicerik.js?v=123','./evrakoku.js?v=123','./foto.js?v=123','./siklik.js?v=123','./merkez.js?v=123','./sihirbaz.js?v=123','./perioku.js?v=123','./periyodik.js?v=123','./belge.js?v=123','./akis.js?v=123','./uygulama.js?v=123'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=123','./yerlesim.json?v=123','./ekler/formmgz004.1.pdf?v=123','./ekler/formmgz004.4.pdf?v=123','./ekler/formmgz004.3.pdf?v=123','./ekler/formmgz006.3.pdf?v=123','./ekler/formek1-acil-ekip.pdf?v=123','./ekler/formrisk-ekip-atama.pdf?v=123','./vendor/pdf-lib.min.js?v=123','./vendor/fontkit.umd.min.js?v=123','./vendor/pdf.min.mjs?v=123','./vendor/pdf.worker.min.mjs?v=123','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
