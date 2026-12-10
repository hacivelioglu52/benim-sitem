/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v132';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=132','./veri.js?v=132','./uygkapat.js?v=132','./kayit.js?v=132','./yedek.js?v=132','./personel.js?v=132','./teksen.js?v=132','./jszip.min.js?v=132','./rapor.js?v=132','./pdfindir.js?v=132','./evrak.js?v=132','./depo.js?v=132','./katilim.js?v=132','./sinav.js?v=132','./kaza.js?v=132','./risk.js?v=132','./acildurum.js?v=132','./fotoper.js?v=132','./degerlendirme.js?v=132','./koton.js?v=132','./ortak.js?v=132','./plan.js?v=132','./teksenpdf.js?v=132','./eski.js?v=132','./teksen-logo.png','./ziyaret.js?v=132','./kontrol.js?v=132','./kontrol-esit.js?v=132','./uygkapat-esit.js?v=132','./kaza-esit.js?v=132','./fark-esit.js?v=132','./esitle.js?v=132','./teksen-esit.js?v=132','./karne.js?v=132','./planal.js?v=132','./program.js?v=132','./hazirlik.js?v=132','./egitimicerik.js?v=132','./evrakoku.js?v=132','./foto.js?v=132','./siklik.js?v=132','./merkez.js?v=132','./sihirbaz.js?v=132','./perioku.js?v=132','./periyodik.js?v=132','./belge.js?v=132','./akis.js?v=132','./uygulama.js?v=132'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=132','./yerlesim.json?v=132','./ekler/formmgz004.1.pdf?v=132','./ekler/formmgz004.4.pdf?v=132','./ekler/formmgz004.3.pdf?v=132','./ekler/formmgz006.3.pdf?v=132','./ekler/formek1-acil-ekip.pdf?v=132','./ekler/formrisk-ekip-atama.pdf?v=132','./vendor/pdf-lib.min.js?v=132','./vendor/fontkit.umd.min.js?v=132','./vendor/pdf.min.mjs?v=132','./vendor/pdf.worker.min.mjs?v=132','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
