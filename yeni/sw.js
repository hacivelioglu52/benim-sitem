/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v166';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=166','./veri.js?v=166','./uygkapat.js?v=166','./kayit.js?v=166','./yedek.js?v=166','./personel.js?v=166','./teksen.js?v=166','./jszip.min.js?v=166','./rapor.js?v=166','./pdfindir.js?v=166','./evrak.js?v=166','./depo.js?v=166','./katilim.js?v=166','./sinav.js?v=166','./kaza.js?v=166','./risk.js?v=166','./acildurum.js?v=166','./fotoper.js?v=166','./sertifika.js?v=166','./personelevrak.js?v=166','./evraktakim.js?v=166','./hazirla.js?v=166','./degerlendirme.js?v=166','./yillik.js?v=166','./koton.js?v=166','./ortak.js?v=166','./plan.js?v=166','./teksenpdf.js?v=166','./eski.js?v=166','./teksen-logo.png','./ziyaret.js?v=166','./kontrol.js?v=166','./kontrol-esit.js?v=166','./uygkapat-esit.js?v=166','./kaza-esit.js?v=166','./fark-esit.js?v=166','./esitle.js?v=166','./teksen-esit.js?v=166','./karne.js?v=166','./planal.js?v=166','./program.js?v=166','./hazirlik.js?v=166','./egitimicerik.js?v=166','./evrakoku.js?v=166','./foto.js?v=166','./siklik.js?v=166','./merkez.js?v=166','./sihirbaz.js?v=166','./perioku.js?v=166','./periyodik.js?v=166','./belge.js?v=166','./akis.js?v=166','./uygulama.js?v=166'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=166','./yerlesim.json?v=166','./ekler/formmgz004.1.pdf?v=166','./ekler/formmgz004.4.pdf?v=166','./ekler/formmgz004.3.pdf?v=166','./ekler/formmgz006.3.pdf?v=166','./ekler/formek1-acil-ekip.pdf?v=166','./ekler/formrisk-ekip-atama.pdf?v=166','./vendor/pdf-lib.min.js?v=166','./vendor/fontkit.umd.min.js?v=166','./vendor/pdf.min.mjs?v=166','./vendor/pdf.worker.min.mjs?v=166','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
