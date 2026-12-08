/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v110';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=110','./veri.js?v=110','./uygkapat.js?v=110','./kayit.js?v=110','./yedek.js?v=110','./personel.js?v=110','./teksen.js?v=110','./jszip.min.js?v=110','./rapor.js?v=110','./pdfindir.js?v=110','./evrak.js?v=110','./depo.js?v=110','./katilim.js?v=110','./sinav.js?v=110','./kaza.js?v=110','./degerlendirme.js?v=110','./koton.js?v=110','./ortak.js?v=110','./plan.js?v=110','./teksenpdf.js?v=110','./eski.js?v=110','./teksen-logo.png','./ziyaret.js?v=110','./kontrol.js?v=110','./kontrol-esit.js?v=110','./uygkapat-esit.js?v=110','./kaza-esit.js?v=110','./fark-esit.js?v=110','./esitle.js?v=110','./teksen-esit.js?v=110','./karne.js?v=110','./planal.js?v=110','./program.js?v=110','./hazirlik.js?v=110','./egitimicerik.js?v=110','./evrakoku.js?v=110','./foto.js?v=110','./siklik.js?v=110','./merkez.js?v=110','./sihirbaz.js?v=110','./perioku.js?v=110','./periyodik.js?v=110','./belge.js?v=110','./akis.js?v=110','./uygulama.js?v=110'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=110','./yerlesim.json?v=110','./ekler/formmgz004.1.pdf?v=110','./ekler/formmgz004.4.pdf?v=110','./ekler/formmgz004.3.pdf?v=110','./ekler/formmgz006.3.pdf?v=110','./ekler/formek1-acil-ekip.pdf?v=110','./ekler/formrisk-ekip-atama.pdf?v=110','./vendor/pdf-lib.min.js?v=110','./vendor/fontkit.umd.min.js?v=110','./vendor/pdf.min.mjs?v=110','./vendor/pdf.worker.min.mjs?v=110','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
