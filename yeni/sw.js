/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v178';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=178','./veri.js?v=178','./uygkapat.js?v=178','./kayit.js?v=178','./yedek.js?v=178','./personel.js?v=178','./teksen.js?v=178','./jszip.min.js?v=178','./rapor.js?v=178','./pdfindir.js?v=178','./evrak.js?v=178','./depo.js?v=178','./katilim.js?v=178','./sinav.js?v=178','./kaza.js?v=178','./risk.js?v=178','./acildurum.js?v=178','./fotoper.js?v=178','./sertifika.js?v=178','./personelevrak.js?v=178','./evraktakim.js?v=178','./hazirla.js?v=178','./degerlendirme.js?v=178','./yillik.js?v=178','./koton.js?v=178','./ortak.js?v=178','./plan.js?v=178','./teksenpdf.js?v=178','./eski.js?v=178','./teksen-logo.png','./ziyaret.js?v=178','./kontrol.js?v=178','./kontrol-esit.js?v=178','./uygkapat-esit.js?v=178','./kaza-esit.js?v=178','./fark-esit.js?v=178','./esitle.js?v=178','./teksen-esit.js?v=178','./karne.js?v=178','./planal.js?v=178','./program.js?v=178','./hazirlik.js?v=178','./egitimicerik.js?v=178','./evrakoku.js?v=178','./foto.js?v=178','./siklik.js?v=178','./merkez.js?v=178','./sihirbaz.js?v=178','./perioku.js?v=178','./periyodik.js?v=178','./belge.js?v=178','./akis.js?v=178','./uygulama.js?v=178'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=178','./yerlesim.json?v=178','./ekler/formmgz004.1.pdf?v=178','./ekler/formmgz004.4.pdf?v=178','./ekler/formmgz004.3.pdf?v=178','./ekler/formmgz006.3.pdf?v=178','./ekler/formek1-acil-ekip.pdf?v=178','./ekler/formrisk-ekip-atama.pdf?v=178','./vendor/pdf-lib.min.js?v=178','./vendor/fontkit.umd.min.js?v=178','./vendor/pdf.min.mjs?v=178','./vendor/pdf.worker.min.mjs?v=178','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
