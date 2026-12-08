/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v97';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=97','./veri.js?v=97','./uygkapat.js?v=97','./kayit.js?v=97','./yedek.js?v=97','./personel.js?v=97','./teksen.js?v=97','./jszip.min.js?v=97','./rapor.js?v=97','./pdfindir.js?v=97','./evrak.js?v=97','./depo.js?v=97','./katilim.js?v=97','./sinav.js?v=97','./kaza.js?v=97','./degerlendirme.js?v=97','./koton.js?v=97','./ortak.js?v=97','./plan.js?v=97','./teksenpdf.js?v=97','./eski.js?v=97','./teksen-logo.png','./ziyaret.js?v=97','./kontrol.js?v=97','./kontrol-esit.js?v=97','./uygkapat-esit.js?v=97','./kaza-esit.js?v=97','./fark-esit.js?v=97','./esitle.js?v=97','./teksen-esit.js?v=97','./karne.js?v=97','./planal.js?v=97','./program.js?v=97','./hazirlik.js?v=97','./egitimicerik.js?v=97','./evrakoku.js?v=97','./merkez.js?v=97','./sihirbaz.js?v=97','./perioku.js?v=97','./periyodik.js?v=97','./belge.js?v=97','./akis.js?v=97','./uygulama.js?v=97'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=97','./yerlesim.json?v=97','./ekler/formmgz004.1.pdf?v=97','./ekler/formmgz004.4.pdf?v=97','./ekler/formmgz004.3.pdf?v=97','./ekler/formmgz006.3.pdf?v=97','./ekler/formek1-acil-ekip.pdf?v=97','./ekler/formrisk-ekip-atama.pdf?v=97','./vendor/pdf-lib.min.js?v=97','./vendor/fontkit.umd.min.js?v=97','./vendor/pdf.min.mjs?v=97','./vendor/pdf.worker.min.mjs?v=97','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
