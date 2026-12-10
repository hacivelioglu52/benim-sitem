/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v140';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=140','./veri.js?v=140','./uygkapat.js?v=140','./kayit.js?v=140','./yedek.js?v=140','./personel.js?v=140','./teksen.js?v=140','./jszip.min.js?v=140','./rapor.js?v=140','./pdfindir.js?v=140','./evrak.js?v=140','./depo.js?v=140','./katilim.js?v=140','./sinav.js?v=140','./kaza.js?v=140','./risk.js?v=140','./acildurum.js?v=140','./fotoper.js?v=140','./degerlendirme.js?v=140','./koton.js?v=140','./ortak.js?v=140','./plan.js?v=140','./teksenpdf.js?v=140','./eski.js?v=140','./teksen-logo.png','./ziyaret.js?v=140','./kontrol.js?v=140','./kontrol-esit.js?v=140','./uygkapat-esit.js?v=140','./kaza-esit.js?v=140','./fark-esit.js?v=140','./esitle.js?v=140','./teksen-esit.js?v=140','./karne.js?v=140','./planal.js?v=140','./program.js?v=140','./hazirlik.js?v=140','./egitimicerik.js?v=140','./evrakoku.js?v=140','./foto.js?v=140','./siklik.js?v=140','./merkez.js?v=140','./sihirbaz.js?v=140','./perioku.js?v=140','./periyodik.js?v=140','./belge.js?v=140','./akis.js?v=140','./uygulama.js?v=140'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=140','./yerlesim.json?v=140','./ekler/formmgz004.1.pdf?v=140','./ekler/formmgz004.4.pdf?v=140','./ekler/formmgz004.3.pdf?v=140','./ekler/formmgz006.3.pdf?v=140','./ekler/formek1-acil-ekip.pdf?v=140','./ekler/formrisk-ekip-atama.pdf?v=140','./vendor/pdf-lib.min.js?v=140','./vendor/fontkit.umd.min.js?v=140','./vendor/pdf.min.mjs?v=140','./vendor/pdf.worker.min.mjs?v=140','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
