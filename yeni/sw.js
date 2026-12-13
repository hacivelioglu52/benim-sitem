/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v179';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=179','./veri.js?v=179','./uygkapat.js?v=179','./kayit.js?v=179','./yedek.js?v=179','./personel.js?v=179','./teksen.js?v=179','./jszip.min.js?v=179','./rapor.js?v=179','./pdfindir.js?v=179','./evrak.js?v=179','./depo.js?v=179','./katilim.js?v=179','./sinav.js?v=179','./kaza.js?v=179','./risk.js?v=179','./acildurum.js?v=179','./fotoper.js?v=179','./sertifika.js?v=179','./personelevrak.js?v=179','./evraktakim.js?v=179','./hazirla.js?v=179','./degerlendirme.js?v=179','./yillik.js?v=179','./koton.js?v=179','./ortak.js?v=179','./plan.js?v=179','./teksenpdf.js?v=179','./eski.js?v=179','./teksen-logo.png','./ziyaret.js?v=179','./kontrol.js?v=179','./kontrol-esit.js?v=179','./uygkapat-esit.js?v=179','./kaza-esit.js?v=179','./fark-esit.js?v=179','./esitle.js?v=179','./teksen-esit.js?v=179','./karne.js?v=179','./planal.js?v=179','./program.js?v=179','./hazirlik.js?v=179','./egitimicerik.js?v=179','./evrakoku.js?v=179','./foto.js?v=179','./siklik.js?v=179','./merkez.js?v=179','./sihirbaz.js?v=179','./perioku.js?v=179','./periyodik.js?v=179','./belge.js?v=179','./akis.js?v=179','./uygulama.js?v=179'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=179','./yerlesim.json?v=179','./ekler/formmgz004.1.pdf?v=179','./ekler/formmgz004.4.pdf?v=179','./ekler/formmgz004.3.pdf?v=179','./ekler/formmgz006.3.pdf?v=179','./ekler/formek1-acil-ekip.pdf?v=179','./ekler/formrisk-ekip-atama.pdf?v=179','./vendor/pdf-lib.min.js?v=179','./vendor/fontkit.umd.min.js?v=179','./vendor/pdf.min.mjs?v=179','./vendor/pdf.worker.min.mjs?v=179','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
