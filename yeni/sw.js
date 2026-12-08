/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v111';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=111','./veri.js?v=111','./uygkapat.js?v=111','./kayit.js?v=111','./yedek.js?v=111','./personel.js?v=111','./teksen.js?v=111','./jszip.min.js?v=111','./rapor.js?v=111','./pdfindir.js?v=111','./evrak.js?v=111','./depo.js?v=111','./katilim.js?v=111','./sinav.js?v=111','./kaza.js?v=111','./degerlendirme.js?v=111','./koton.js?v=111','./ortak.js?v=111','./plan.js?v=111','./teksenpdf.js?v=111','./eski.js?v=111','./teksen-logo.png','./ziyaret.js?v=111','./kontrol.js?v=111','./kontrol-esit.js?v=111','./uygkapat-esit.js?v=111','./kaza-esit.js?v=111','./fark-esit.js?v=111','./esitle.js?v=111','./teksen-esit.js?v=111','./karne.js?v=111','./planal.js?v=111','./program.js?v=111','./hazirlik.js?v=111','./egitimicerik.js?v=111','./evrakoku.js?v=111','./foto.js?v=111','./siklik.js?v=111','./merkez.js?v=111','./sihirbaz.js?v=111','./perioku.js?v=111','./periyodik.js?v=111','./belge.js?v=111','./akis.js?v=111','./uygulama.js?v=111'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=111','./yerlesim.json?v=111','./ekler/formmgz004.1.pdf?v=111','./ekler/formmgz004.4.pdf?v=111','./ekler/formmgz004.3.pdf?v=111','./ekler/formmgz006.3.pdf?v=111','./ekler/formek1-acil-ekip.pdf?v=111','./ekler/formrisk-ekip-atama.pdf?v=111','./vendor/pdf-lib.min.js?v=111','./vendor/fontkit.umd.min.js?v=111','./vendor/pdf.min.mjs?v=111','./vendor/pdf.worker.min.mjs?v=111','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
