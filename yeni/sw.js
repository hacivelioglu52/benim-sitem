/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v172';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=172','./veri.js?v=172','./uygkapat.js?v=172','./kayit.js?v=172','./yedek.js?v=172','./personel.js?v=172','./teksen.js?v=172','./jszip.min.js?v=172','./rapor.js?v=172','./pdfindir.js?v=172','./evrak.js?v=172','./depo.js?v=172','./katilim.js?v=172','./sinav.js?v=172','./kaza.js?v=172','./risk.js?v=172','./acildurum.js?v=172','./fotoper.js?v=172','./sertifika.js?v=172','./personelevrak.js?v=172','./evraktakim.js?v=172','./hazirla.js?v=172','./degerlendirme.js?v=172','./yillik.js?v=172','./koton.js?v=172','./ortak.js?v=172','./plan.js?v=172','./teksenpdf.js?v=172','./eski.js?v=172','./teksen-logo.png','./ziyaret.js?v=172','./kontrol.js?v=172','./kontrol-esit.js?v=172','./uygkapat-esit.js?v=172','./kaza-esit.js?v=172','./fark-esit.js?v=172','./esitle.js?v=172','./teksen-esit.js?v=172','./karne.js?v=172','./planal.js?v=172','./program.js?v=172','./hazirlik.js?v=172','./egitimicerik.js?v=172','./evrakoku.js?v=172','./foto.js?v=172','./siklik.js?v=172','./merkez.js?v=172','./sihirbaz.js?v=172','./perioku.js?v=172','./periyodik.js?v=172','./belge.js?v=172','./akis.js?v=172','./uygulama.js?v=172'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=172','./yerlesim.json?v=172','./ekler/formmgz004.1.pdf?v=172','./ekler/formmgz004.4.pdf?v=172','./ekler/formmgz004.3.pdf?v=172','./ekler/formmgz006.3.pdf?v=172','./ekler/formek1-acil-ekip.pdf?v=172','./ekler/formrisk-ekip-atama.pdf?v=172','./vendor/pdf-lib.min.js?v=172','./vendor/fontkit.umd.min.js?v=172','./vendor/pdf.min.mjs?v=172','./vendor/pdf.worker.min.mjs?v=172','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
