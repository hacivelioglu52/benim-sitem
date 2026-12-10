/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v138';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=138','./veri.js?v=138','./uygkapat.js?v=138','./kayit.js?v=138','./yedek.js?v=138','./personel.js?v=138','./teksen.js?v=138','./jszip.min.js?v=138','./rapor.js?v=138','./pdfindir.js?v=138','./evrak.js?v=138','./depo.js?v=138','./katilim.js?v=138','./sinav.js?v=138','./kaza.js?v=138','./risk.js?v=138','./acildurum.js?v=138','./fotoper.js?v=138','./degerlendirme.js?v=138','./koton.js?v=138','./ortak.js?v=138','./plan.js?v=138','./teksenpdf.js?v=138','./eski.js?v=138','./teksen-logo.png','./ziyaret.js?v=138','./kontrol.js?v=138','./kontrol-esit.js?v=138','./uygkapat-esit.js?v=138','./kaza-esit.js?v=138','./fark-esit.js?v=138','./esitle.js?v=138','./teksen-esit.js?v=138','./karne.js?v=138','./planal.js?v=138','./program.js?v=138','./hazirlik.js?v=138','./egitimicerik.js?v=138','./evrakoku.js?v=138','./foto.js?v=138','./siklik.js?v=138','./merkez.js?v=138','./sihirbaz.js?v=138','./perioku.js?v=138','./periyodik.js?v=138','./belge.js?v=138','./akis.js?v=138','./uygulama.js?v=138'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=138','./yerlesim.json?v=138','./ekler/formmgz004.1.pdf?v=138','./ekler/formmgz004.4.pdf?v=138','./ekler/formmgz004.3.pdf?v=138','./ekler/formmgz006.3.pdf?v=138','./ekler/formek1-acil-ekip.pdf?v=138','./ekler/formrisk-ekip-atama.pdf?v=138','./vendor/pdf-lib.min.js?v=138','./vendor/fontkit.umd.min.js?v=138','./vendor/pdf.min.mjs?v=138','./vendor/pdf.worker.min.mjs?v=138','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
