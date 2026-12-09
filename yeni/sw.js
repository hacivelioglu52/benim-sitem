/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v126';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=126','./veri.js?v=126','./uygkapat.js?v=126','./kayit.js?v=126','./yedek.js?v=126','./personel.js?v=126','./teksen.js?v=126','./jszip.min.js?v=126','./rapor.js?v=126','./pdfindir.js?v=126','./evrak.js?v=126','./depo.js?v=126','./katilim.js?v=126','./sinav.js?v=126','./kaza.js?v=126','./degerlendirme.js?v=126','./koton.js?v=126','./ortak.js?v=126','./plan.js?v=126','./teksenpdf.js?v=126','./eski.js?v=126','./teksen-logo.png','./ziyaret.js?v=126','./kontrol.js?v=126','./kontrol-esit.js?v=126','./uygkapat-esit.js?v=126','./kaza-esit.js?v=126','./fark-esit.js?v=126','./esitle.js?v=126','./teksen-esit.js?v=126','./karne.js?v=126','./planal.js?v=126','./program.js?v=126','./hazirlik.js?v=126','./egitimicerik.js?v=126','./evrakoku.js?v=126','./foto.js?v=126','./siklik.js?v=126','./merkez.js?v=126','./sihirbaz.js?v=126','./perioku.js?v=126','./periyodik.js?v=126','./belge.js?v=126','./akis.js?v=126','./uygulama.js?v=126'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=126','./yerlesim.json?v=126','./ekler/formmgz004.1.pdf?v=126','./ekler/formmgz004.4.pdf?v=126','./ekler/formmgz004.3.pdf?v=126','./ekler/formmgz006.3.pdf?v=126','./ekler/formek1-acil-ekip.pdf?v=126','./ekler/formrisk-ekip-atama.pdf?v=126','./vendor/pdf-lib.min.js?v=126','./vendor/fontkit.umd.min.js?v=126','./vendor/pdf.min.mjs?v=126','./vendor/pdf.worker.min.mjs?v=126','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
