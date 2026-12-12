/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v164';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=164','./veri.js?v=164','./uygkapat.js?v=164','./kayit.js?v=164','./yedek.js?v=164','./personel.js?v=164','./teksen.js?v=164','./jszip.min.js?v=164','./rapor.js?v=164','./pdfindir.js?v=164','./evrak.js?v=164','./depo.js?v=164','./katilim.js?v=164','./sinav.js?v=164','./kaza.js?v=164','./risk.js?v=164','./acildurum.js?v=164','./fotoper.js?v=164','./sertifika.js?v=164','./personelevrak.js?v=164','./evraktakim.js?v=164','./hazirla.js?v=164','./degerlendirme.js?v=164','./yillik.js?v=164','./koton.js?v=164','./ortak.js?v=164','./plan.js?v=164','./teksenpdf.js?v=164','./eski.js?v=164','./teksen-logo.png','./ziyaret.js?v=164','./kontrol.js?v=164','./kontrol-esit.js?v=164','./uygkapat-esit.js?v=164','./kaza-esit.js?v=164','./fark-esit.js?v=164','./esitle.js?v=164','./teksen-esit.js?v=164','./karne.js?v=164','./planal.js?v=164','./program.js?v=164','./hazirlik.js?v=164','./egitimicerik.js?v=164','./evrakoku.js?v=164','./foto.js?v=164','./siklik.js?v=164','./merkez.js?v=164','./sihirbaz.js?v=164','./perioku.js?v=164','./periyodik.js?v=164','./belge.js?v=164','./akis.js?v=164','./uygulama.js?v=164'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=164','./yerlesim.json?v=164','./ekler/formmgz004.1.pdf?v=164','./ekler/formmgz004.4.pdf?v=164','./ekler/formmgz004.3.pdf?v=164','./ekler/formmgz006.3.pdf?v=164','./ekler/formek1-acil-ekip.pdf?v=164','./ekler/formrisk-ekip-atama.pdf?v=164','./vendor/pdf-lib.min.js?v=164','./vendor/fontkit.umd.min.js?v=164','./vendor/pdf.min.mjs?v=164','./vendor/pdf.worker.min.mjs?v=164','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
