/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v185';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=185','./veri.js?v=185','./uygkapat.js?v=185','./kayit.js?v=185','./yedek.js?v=185','./personel.js?v=185','./teksen.js?v=185','./jszip.min.js?v=185','./rapor.js?v=185','./pdfindir.js?v=185','./evrak.js?v=185','./depo.js?v=185','./katilim.js?v=185','./sinav.js?v=185','./kaza.js?v=185','./risk.js?v=185','./acildurum.js?v=185','./fotoper.js?v=185','./sertifika.js?v=185','./personelevrak.js?v=185','./evraktakim.js?v=185','./hazirla.js?v=185','./degerlendirme.js?v=185','./yillik.js?v=185','./logo.js?v=185','./koton.js?v=185','./ortak.js?v=185','./plan.js?v=185','./teksenpdf.js?v=185','./eski.js?v=185','./teksen-logo.png','./ziyaret.js?v=185','./kontrol.js?v=185','./kontrol-esit.js?v=185','./uygkapat-esit.js?v=185','./kaza-esit.js?v=185','./fark-esit.js?v=185','./esitle.js?v=185','./teksen-esit.js?v=185','./karne.js?v=185','./planal.js?v=185','./program.js?v=185','./hazirlik.js?v=185','./egitimicerik.js?v=185','./evrakoku.js?v=185','./foto.js?v=185','./siklik.js?v=185','./merkez.js?v=185','./sihirbaz.js?v=185','./perioku.js?v=185','./periyodik.js?v=185','./belge.js?v=185','./akis.js?v=185','./uygulama.js?v=185'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=185','./yerlesim.json?v=185','./ekler/formmgz004.1.pdf?v=185','./ekler/formmgz004.4.pdf?v=185','./ekler/formmgz004.3.pdf?v=185','./ekler/formmgz006.3.pdf?v=185','./ekler/formek1-acil-ekip.pdf?v=185','./ekler/formrisk-ekip-atama.pdf?v=185','./vendor/pdf-lib.min.js?v=185','./vendor/fontkit.umd.min.js?v=185','./vendor/pdf.min.mjs?v=185','./vendor/pdf.worker.min.mjs?v=185','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
