/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v143';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=143','./veri.js?v=143','./uygkapat.js?v=143','./kayit.js?v=143','./yedek.js?v=143','./personel.js?v=143','./teksen.js?v=143','./jszip.min.js?v=143','./rapor.js?v=143','./pdfindir.js?v=143','./evrak.js?v=143','./depo.js?v=143','./katilim.js?v=143','./sinav.js?v=143','./kaza.js?v=143','./risk.js?v=143','./acildurum.js?v=143','./fotoper.js?v=143','./sertifika.js?v=143','./degerlendirme.js?v=143','./koton.js?v=143','./ortak.js?v=143','./plan.js?v=143','./teksenpdf.js?v=143','./eski.js?v=143','./teksen-logo.png','./ziyaret.js?v=143','./kontrol.js?v=143','./kontrol-esit.js?v=143','./uygkapat-esit.js?v=143','./kaza-esit.js?v=143','./fark-esit.js?v=143','./esitle.js?v=143','./teksen-esit.js?v=143','./karne.js?v=143','./planal.js?v=143','./program.js?v=143','./hazirlik.js?v=143','./egitimicerik.js?v=143','./evrakoku.js?v=143','./foto.js?v=143','./siklik.js?v=143','./merkez.js?v=143','./sihirbaz.js?v=143','./perioku.js?v=143','./periyodik.js?v=143','./belge.js?v=143','./akis.js?v=143','./uygulama.js?v=143'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=143','./yerlesim.json?v=143','./ekler/formmgz004.1.pdf?v=143','./ekler/formmgz004.4.pdf?v=143','./ekler/formmgz004.3.pdf?v=143','./ekler/formmgz006.3.pdf?v=143','./ekler/formek1-acil-ekip.pdf?v=143','./ekler/formrisk-ekip-atama.pdf?v=143','./vendor/pdf-lib.min.js?v=143','./vendor/fontkit.umd.min.js?v=143','./vendor/pdf.min.mjs?v=143','./vendor/pdf.worker.min.mjs?v=143','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
