/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v180';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=180','./veri.js?v=180','./uygkapat.js?v=180','./kayit.js?v=180','./yedek.js?v=180','./personel.js?v=180','./teksen.js?v=180','./jszip.min.js?v=180','./rapor.js?v=180','./pdfindir.js?v=180','./evrak.js?v=180','./depo.js?v=180','./katilim.js?v=180','./sinav.js?v=180','./kaza.js?v=180','./risk.js?v=180','./acildurum.js?v=180','./fotoper.js?v=180','./sertifika.js?v=180','./personelevrak.js?v=180','./evraktakim.js?v=180','./hazirla.js?v=180','./degerlendirme.js?v=180','./yillik.js?v=180','./koton.js?v=180','./ortak.js?v=180','./plan.js?v=180','./teksenpdf.js?v=180','./eski.js?v=180','./teksen-logo.png','./ziyaret.js?v=180','./kontrol.js?v=180','./kontrol-esit.js?v=180','./uygkapat-esit.js?v=180','./kaza-esit.js?v=180','./fark-esit.js?v=180','./esitle.js?v=180','./teksen-esit.js?v=180','./karne.js?v=180','./planal.js?v=180','./program.js?v=180','./hazirlik.js?v=180','./egitimicerik.js?v=180','./evrakoku.js?v=180','./foto.js?v=180','./siklik.js?v=180','./merkez.js?v=180','./sihirbaz.js?v=180','./perioku.js?v=180','./periyodik.js?v=180','./belge.js?v=180','./akis.js?v=180','./uygulama.js?v=180'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=180','./yerlesim.json?v=180','./ekler/formmgz004.1.pdf?v=180','./ekler/formmgz004.4.pdf?v=180','./ekler/formmgz004.3.pdf?v=180','./ekler/formmgz006.3.pdf?v=180','./ekler/formek1-acil-ekip.pdf?v=180','./ekler/formrisk-ekip-atama.pdf?v=180','./vendor/pdf-lib.min.js?v=180','./vendor/fontkit.umd.min.js?v=180','./vendor/pdf.min.mjs?v=180','./vendor/pdf.worker.min.mjs?v=180','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
