/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v100';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=100','./veri.js?v=100','./uygkapat.js?v=100','./kayit.js?v=100','./yedek.js?v=100','./personel.js?v=100','./teksen.js?v=100','./jszip.min.js?v=100','./rapor.js?v=100','./pdfindir.js?v=100','./evrak.js?v=100','./depo.js?v=100','./katilim.js?v=100','./sinav.js?v=100','./kaza.js?v=100','./degerlendirme.js?v=100','./koton.js?v=100','./ortak.js?v=100','./plan.js?v=100','./teksenpdf.js?v=100','./eski.js?v=100','./teksen-logo.png','./ziyaret.js?v=100','./kontrol.js?v=100','./kontrol-esit.js?v=100','./uygkapat-esit.js?v=100','./kaza-esit.js?v=100','./fark-esit.js?v=100','./esitle.js?v=100','./teksen-esit.js?v=100','./karne.js?v=100','./planal.js?v=100','./program.js?v=100','./hazirlik.js?v=100','./egitimicerik.js?v=100','./evrakoku.js?v=100','./merkez.js?v=100','./sihirbaz.js?v=100','./perioku.js?v=100','./periyodik.js?v=100','./belge.js?v=100','./akis.js?v=100','./uygulama.js?v=100'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=100','./yerlesim.json?v=100','./ekler/formmgz004.1.pdf?v=100','./ekler/formmgz004.4.pdf?v=100','./ekler/formmgz004.3.pdf?v=100','./ekler/formmgz006.3.pdf?v=100','./ekler/formek1-acil-ekip.pdf?v=100','./ekler/formrisk-ekip-atama.pdf?v=100','./vendor/pdf-lib.min.js?v=100','./vendor/fontkit.umd.min.js?v=100','./vendor/pdf.min.mjs?v=100','./vendor/pdf.worker.min.mjs?v=100','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
