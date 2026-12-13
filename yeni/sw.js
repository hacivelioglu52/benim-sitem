/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v187';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=187','./veri.js?v=187','./uygkapat.js?v=187','./kayit.js?v=187','./yedek.js?v=187','./personel.js?v=187','./teksen.js?v=187','./jszip.min.js?v=187','./rapor.js?v=187','./pdfindir.js?v=187','./evrak.js?v=187','./depo.js?v=187','./katilim.js?v=187','./sinav.js?v=187','./kaza.js?v=187','./risk.js?v=187','./acildurum.js?v=187','./fotoper.js?v=187','./sertifika.js?v=187','./personelevrak.js?v=187','./evraktakim.js?v=187','./hazirla.js?v=187','./degerlendirme.js?v=187','./yillik.js?v=187','./logo.js?v=187','./koton.js?v=187','./ortak.js?v=187','./plan.js?v=187','./teksenpdf.js?v=187','./eski.js?v=187','./teksen-logo.png','./ziyaret.js?v=187','./kontrol.js?v=187','./kontrol-esit.js?v=187','./uygkapat-esit.js?v=187','./kaza-esit.js?v=187','./fark-esit.js?v=187','./esitle.js?v=187','./teksen-esit.js?v=187','./karne.js?v=187','./planal.js?v=187','./program.js?v=187','./hazirlik.js?v=187','./egitimicerik.js?v=187','./evrakoku.js?v=187','./foto.js?v=187','./siklik.js?v=187','./merkez.js?v=187','./sihirbaz.js?v=187','./perioku.js?v=187','./periyodik.js?v=187','./belge.js?v=187','./akis.js?v=187','./uygulama.js?v=187'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=187','./yerlesim.json?v=187','./ekler/formmgz004.1.pdf?v=187','./ekler/formmgz004.4.pdf?v=187','./ekler/formmgz004.3.pdf?v=187','./ekler/formmgz006.3.pdf?v=187','./ekler/formek1-acil-ekip.pdf?v=187','./ekler/formrisk-ekip-atama.pdf?v=187','./vendor/pdf-lib.min.js?v=187','./vendor/fontkit.umd.min.js?v=187','./vendor/pdf.min.mjs?v=187','./vendor/pdf.worker.min.mjs?v=187','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
