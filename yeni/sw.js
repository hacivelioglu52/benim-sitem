/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v98';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=98','./veri.js?v=98','./uygkapat.js?v=98','./kayit.js?v=98','./yedek.js?v=98','./personel.js?v=98','./teksen.js?v=98','./jszip.min.js?v=98','./rapor.js?v=98','./pdfindir.js?v=98','./evrak.js?v=98','./depo.js?v=98','./katilim.js?v=98','./sinav.js?v=98','./kaza.js?v=98','./degerlendirme.js?v=98','./koton.js?v=98','./ortak.js?v=98','./plan.js?v=98','./teksenpdf.js?v=98','./eski.js?v=98','./teksen-logo.png','./ziyaret.js?v=98','./kontrol.js?v=98','./kontrol-esit.js?v=98','./uygkapat-esit.js?v=98','./kaza-esit.js?v=98','./fark-esit.js?v=98','./esitle.js?v=98','./teksen-esit.js?v=98','./karne.js?v=98','./planal.js?v=98','./program.js?v=98','./hazirlik.js?v=98','./egitimicerik.js?v=98','./evrakoku.js?v=98','./merkez.js?v=98','./sihirbaz.js?v=98','./perioku.js?v=98','./periyodik.js?v=98','./belge.js?v=98','./akis.js?v=98','./uygulama.js?v=98'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=98','./yerlesim.json?v=98','./ekler/formmgz004.1.pdf?v=98','./ekler/formmgz004.4.pdf?v=98','./ekler/formmgz004.3.pdf?v=98','./ekler/formmgz006.3.pdf?v=98','./ekler/formek1-acil-ekip.pdf?v=98','./ekler/formrisk-ekip-atama.pdf?v=98','./vendor/pdf-lib.min.js?v=98','./vendor/fontkit.umd.min.js?v=98','./vendor/pdf.min.mjs?v=98','./vendor/pdf.worker.min.mjs?v=98','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
