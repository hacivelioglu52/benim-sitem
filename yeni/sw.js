/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v184';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=184','./veri.js?v=184','./uygkapat.js?v=184','./kayit.js?v=184','./yedek.js?v=184','./personel.js?v=184','./teksen.js?v=184','./jszip.min.js?v=184','./rapor.js?v=184','./pdfindir.js?v=184','./evrak.js?v=184','./depo.js?v=184','./katilim.js?v=184','./sinav.js?v=184','./kaza.js?v=184','./risk.js?v=184','./acildurum.js?v=184','./fotoper.js?v=184','./sertifika.js?v=184','./personelevrak.js?v=184','./evraktakim.js?v=184','./hazirla.js?v=184','./degerlendirme.js?v=184','./yillik.js?v=184','./logo.js?v=184','./koton.js?v=184','./ortak.js?v=184','./plan.js?v=184','./teksenpdf.js?v=184','./eski.js?v=184','./teksen-logo.png','./ziyaret.js?v=184','./kontrol.js?v=184','./kontrol-esit.js?v=184','./uygkapat-esit.js?v=184','./kaza-esit.js?v=184','./fark-esit.js?v=184','./esitle.js?v=184','./teksen-esit.js?v=184','./karne.js?v=184','./planal.js?v=184','./program.js?v=184','./hazirlik.js?v=184','./egitimicerik.js?v=184','./evrakoku.js?v=184','./foto.js?v=184','./siklik.js?v=184','./merkez.js?v=184','./sihirbaz.js?v=184','./perioku.js?v=184','./periyodik.js?v=184','./belge.js?v=184','./akis.js?v=184','./uygulama.js?v=184'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=184','./yerlesim.json?v=184','./ekler/formmgz004.1.pdf?v=184','./ekler/formmgz004.4.pdf?v=184','./ekler/formmgz004.3.pdf?v=184','./ekler/formmgz006.3.pdf?v=184','./ekler/formek1-acil-ekip.pdf?v=184','./ekler/formrisk-ekip-atama.pdf?v=184','./vendor/pdf-lib.min.js?v=184','./vendor/fontkit.umd.min.js?v=184','./vendor/pdf.min.mjs?v=184','./vendor/pdf.worker.min.mjs?v=184','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
