/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v142';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=142','./veri.js?v=142','./uygkapat.js?v=142','./kayit.js?v=142','./yedek.js?v=142','./personel.js?v=142','./teksen.js?v=142','./jszip.min.js?v=142','./rapor.js?v=142','./pdfindir.js?v=142','./evrak.js?v=142','./depo.js?v=142','./katilim.js?v=142','./sinav.js?v=142','./kaza.js?v=142','./risk.js?v=142','./acildurum.js?v=142','./fotoper.js?v=142','./sertifika.js?v=142','./degerlendirme.js?v=142','./koton.js?v=142','./ortak.js?v=142','./plan.js?v=142','./teksenpdf.js?v=142','./eski.js?v=142','./teksen-logo.png','./ziyaret.js?v=142','./kontrol.js?v=142','./kontrol-esit.js?v=142','./uygkapat-esit.js?v=142','./kaza-esit.js?v=142','./fark-esit.js?v=142','./esitle.js?v=142','./teksen-esit.js?v=142','./karne.js?v=142','./planal.js?v=142','./program.js?v=142','./hazirlik.js?v=142','./egitimicerik.js?v=142','./evrakoku.js?v=142','./foto.js?v=142','./siklik.js?v=142','./merkez.js?v=142','./sihirbaz.js?v=142','./perioku.js?v=142','./periyodik.js?v=142','./belge.js?v=142','./akis.js?v=142','./uygulama.js?v=142'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=142','./yerlesim.json?v=142','./ekler/formmgz004.1.pdf?v=142','./ekler/formmgz004.4.pdf?v=142','./ekler/formmgz004.3.pdf?v=142','./ekler/formmgz006.3.pdf?v=142','./ekler/formek1-acil-ekip.pdf?v=142','./ekler/formrisk-ekip-atama.pdf?v=142','./vendor/pdf-lib.min.js?v=142','./vendor/fontkit.umd.min.js?v=142','./vendor/pdf.min.mjs?v=142','./vendor/pdf.worker.min.mjs?v=142','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
