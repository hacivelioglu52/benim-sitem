/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v136';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=136','./veri.js?v=136','./uygkapat.js?v=136','./kayit.js?v=136','./yedek.js?v=136','./personel.js?v=136','./teksen.js?v=136','./jszip.min.js?v=136','./rapor.js?v=136','./pdfindir.js?v=136','./evrak.js?v=136','./depo.js?v=136','./katilim.js?v=136','./sinav.js?v=136','./kaza.js?v=136','./risk.js?v=136','./acildurum.js?v=136','./fotoper.js?v=136','./degerlendirme.js?v=136','./koton.js?v=136','./ortak.js?v=136','./plan.js?v=136','./teksenpdf.js?v=136','./eski.js?v=136','./teksen-logo.png','./ziyaret.js?v=136','./kontrol.js?v=136','./kontrol-esit.js?v=136','./uygkapat-esit.js?v=136','./kaza-esit.js?v=136','./fark-esit.js?v=136','./esitle.js?v=136','./teksen-esit.js?v=136','./karne.js?v=136','./planal.js?v=136','./program.js?v=136','./hazirlik.js?v=136','./egitimicerik.js?v=136','./evrakoku.js?v=136','./foto.js?v=136','./siklik.js?v=136','./merkez.js?v=136','./sihirbaz.js?v=136','./perioku.js?v=136','./periyodik.js?v=136','./belge.js?v=136','./akis.js?v=136','./uygulama.js?v=136'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=136','./yerlesim.json?v=136','./ekler/formmgz004.1.pdf?v=136','./ekler/formmgz004.4.pdf?v=136','./ekler/formmgz004.3.pdf?v=136','./ekler/formmgz006.3.pdf?v=136','./ekler/formek1-acil-ekip.pdf?v=136','./ekler/formrisk-ekip-atama.pdf?v=136','./vendor/pdf-lib.min.js?v=136','./vendor/fontkit.umd.min.js?v=136','./vendor/pdf.min.mjs?v=136','./vendor/pdf.worker.min.mjs?v=136','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
