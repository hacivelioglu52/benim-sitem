/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v162';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=162','./veri.js?v=162','./uygkapat.js?v=162','./kayit.js?v=162','./yedek.js?v=162','./personel.js?v=162','./teksen.js?v=162','./jszip.min.js?v=162','./rapor.js?v=162','./pdfindir.js?v=162','./evrak.js?v=162','./depo.js?v=162','./katilim.js?v=162','./sinav.js?v=162','./kaza.js?v=162','./risk.js?v=162','./acildurum.js?v=162','./fotoper.js?v=162','./sertifika.js?v=162','./personelevrak.js?v=162','./evraktakim.js?v=162','./hazirla.js?v=162','./degerlendirme.js?v=162','./yillik.js?v=162','./koton.js?v=162','./ortak.js?v=162','./plan.js?v=162','./teksenpdf.js?v=162','./eski.js?v=162','./teksen-logo.png','./ziyaret.js?v=162','./kontrol.js?v=162','./kontrol-esit.js?v=162','./uygkapat-esit.js?v=162','./kaza-esit.js?v=162','./fark-esit.js?v=162','./esitle.js?v=162','./teksen-esit.js?v=162','./karne.js?v=162','./planal.js?v=162','./program.js?v=162','./hazirlik.js?v=162','./egitimicerik.js?v=162','./evrakoku.js?v=162','./foto.js?v=162','./siklik.js?v=162','./merkez.js?v=162','./sihirbaz.js?v=162','./perioku.js?v=162','./periyodik.js?v=162','./belge.js?v=162','./akis.js?v=162','./uygulama.js?v=162'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=162','./yerlesim.json?v=162','./ekler/formmgz004.1.pdf?v=162','./ekler/formmgz004.4.pdf?v=162','./ekler/formmgz004.3.pdf?v=162','./ekler/formmgz006.3.pdf?v=162','./ekler/formek1-acil-ekip.pdf?v=162','./ekler/formrisk-ekip-atama.pdf?v=162','./vendor/pdf-lib.min.js?v=162','./vendor/fontkit.umd.min.js?v=162','./vendor/pdf.min.mjs?v=162','./vendor/pdf.worker.min.mjs?v=162','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
