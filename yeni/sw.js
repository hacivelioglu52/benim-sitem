/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v131';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=131','./veri.js?v=131','./uygkapat.js?v=131','./kayit.js?v=131','./yedek.js?v=131','./personel.js?v=131','./teksen.js?v=131','./jszip.min.js?v=131','./rapor.js?v=131','./pdfindir.js?v=131','./evrak.js?v=131','./depo.js?v=131','./katilim.js?v=131','./sinav.js?v=131','./kaza.js?v=131','./risk.js?v=131','./acildurum.js?v=131','./fotoper.js?v=131','./degerlendirme.js?v=131','./koton.js?v=131','./ortak.js?v=131','./plan.js?v=131','./teksenpdf.js?v=131','./eski.js?v=131','./teksen-logo.png','./ziyaret.js?v=131','./kontrol.js?v=131','./kontrol-esit.js?v=131','./uygkapat-esit.js?v=131','./kaza-esit.js?v=131','./fark-esit.js?v=131','./esitle.js?v=131','./teksen-esit.js?v=131','./karne.js?v=131','./planal.js?v=131','./program.js?v=131','./hazirlik.js?v=131','./egitimicerik.js?v=131','./evrakoku.js?v=131','./foto.js?v=131','./siklik.js?v=131','./merkez.js?v=131','./sihirbaz.js?v=131','./perioku.js?v=131','./periyodik.js?v=131','./belge.js?v=131','./akis.js?v=131','./uygulama.js?v=131'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=131','./yerlesim.json?v=131','./ekler/formmgz004.1.pdf?v=131','./ekler/formmgz004.4.pdf?v=131','./ekler/formmgz004.3.pdf?v=131','./ekler/formmgz006.3.pdf?v=131','./ekler/formek1-acil-ekip.pdf?v=131','./ekler/formrisk-ekip-atama.pdf?v=131','./vendor/pdf-lib.min.js?v=131','./vendor/fontkit.umd.min.js?v=131','./vendor/pdf.min.mjs?v=131','./vendor/pdf.worker.min.mjs?v=131','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
