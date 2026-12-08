/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v103';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=103','./veri.js?v=103','./uygkapat.js?v=103','./kayit.js?v=103','./yedek.js?v=103','./personel.js?v=103','./teksen.js?v=103','./jszip.min.js?v=103','./rapor.js?v=103','./pdfindir.js?v=103','./evrak.js?v=103','./depo.js?v=103','./katilim.js?v=103','./sinav.js?v=103','./kaza.js?v=103','./degerlendirme.js?v=103','./koton.js?v=103','./ortak.js?v=103','./plan.js?v=103','./teksenpdf.js?v=103','./eski.js?v=103','./teksen-logo.png','./ziyaret.js?v=103','./kontrol.js?v=103','./kontrol-esit.js?v=103','./uygkapat-esit.js?v=103','./kaza-esit.js?v=103','./fark-esit.js?v=103','./esitle.js?v=103','./teksen-esit.js?v=103','./karne.js?v=103','./planal.js?v=103','./program.js?v=103','./hazirlik.js?v=103','./egitimicerik.js?v=103','./evrakoku.js?v=103','./foto.js?v=103','./merkez.js?v=103','./sihirbaz.js?v=103','./perioku.js?v=103','./periyodik.js?v=103','./belge.js?v=103','./akis.js?v=103','./uygulama.js?v=103'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=103','./yerlesim.json?v=103','./ekler/formmgz004.1.pdf?v=103','./ekler/formmgz004.4.pdf?v=103','./ekler/formmgz004.3.pdf?v=103','./ekler/formmgz006.3.pdf?v=103','./ekler/formek1-acil-ekip.pdf?v=103','./ekler/formrisk-ekip-atama.pdf?v=103','./vendor/pdf-lib.min.js?v=103','./vendor/fontkit.umd.min.js?v=103','./vendor/pdf.min.mjs?v=103','./vendor/pdf.worker.min.mjs?v=103','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
