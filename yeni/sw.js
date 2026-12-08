/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v109';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=109','./veri.js?v=109','./uygkapat.js?v=109','./kayit.js?v=109','./yedek.js?v=109','./personel.js?v=109','./teksen.js?v=109','./jszip.min.js?v=109','./rapor.js?v=109','./pdfindir.js?v=109','./evrak.js?v=109','./depo.js?v=109','./katilim.js?v=109','./sinav.js?v=109','./kaza.js?v=109','./degerlendirme.js?v=109','./koton.js?v=109','./ortak.js?v=109','./plan.js?v=109','./teksenpdf.js?v=109','./eski.js?v=109','./teksen-logo.png','./ziyaret.js?v=109','./kontrol.js?v=109','./kontrol-esit.js?v=109','./uygkapat-esit.js?v=109','./kaza-esit.js?v=109','./fark-esit.js?v=109','./esitle.js?v=109','./teksen-esit.js?v=109','./karne.js?v=109','./planal.js?v=109','./program.js?v=109','./hazirlik.js?v=109','./egitimicerik.js?v=109','./evrakoku.js?v=109','./foto.js?v=109','./siklik.js?v=109','./merkez.js?v=109','./sihirbaz.js?v=109','./perioku.js?v=109','./periyodik.js?v=109','./belge.js?v=109','./akis.js?v=109','./uygulama.js?v=109'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=109','./yerlesim.json?v=109','./ekler/formmgz004.1.pdf?v=109','./ekler/formmgz004.4.pdf?v=109','./ekler/formmgz004.3.pdf?v=109','./ekler/formmgz006.3.pdf?v=109','./ekler/formek1-acil-ekip.pdf?v=109','./ekler/formrisk-ekip-atama.pdf?v=109','./vendor/pdf-lib.min.js?v=109','./vendor/fontkit.umd.min.js?v=109','./vendor/pdf.min.mjs?v=109','./vendor/pdf.worker.min.mjs?v=109','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
