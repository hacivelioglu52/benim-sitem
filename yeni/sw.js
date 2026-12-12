/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v168';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=168','./veri.js?v=168','./uygkapat.js?v=168','./kayit.js?v=168','./yedek.js?v=168','./personel.js?v=168','./teksen.js?v=168','./jszip.min.js?v=168','./rapor.js?v=168','./pdfindir.js?v=168','./evrak.js?v=168','./depo.js?v=168','./katilim.js?v=168','./sinav.js?v=168','./kaza.js?v=168','./risk.js?v=168','./acildurum.js?v=168','./fotoper.js?v=168','./sertifika.js?v=168','./personelevrak.js?v=168','./evraktakim.js?v=168','./hazirla.js?v=168','./degerlendirme.js?v=168','./yillik.js?v=168','./koton.js?v=168','./ortak.js?v=168','./plan.js?v=168','./teksenpdf.js?v=168','./eski.js?v=168','./teksen-logo.png','./ziyaret.js?v=168','./kontrol.js?v=168','./kontrol-esit.js?v=168','./uygkapat-esit.js?v=168','./kaza-esit.js?v=168','./fark-esit.js?v=168','./esitle.js?v=168','./teksen-esit.js?v=168','./karne.js?v=168','./planal.js?v=168','./program.js?v=168','./hazirlik.js?v=168','./egitimicerik.js?v=168','./evrakoku.js?v=168','./foto.js?v=168','./siklik.js?v=168','./merkez.js?v=168','./sihirbaz.js?v=168','./perioku.js?v=168','./periyodik.js?v=168','./belge.js?v=168','./akis.js?v=168','./uygulama.js?v=168'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=168','./yerlesim.json?v=168','./ekler/formmgz004.1.pdf?v=168','./ekler/formmgz004.4.pdf?v=168','./ekler/formmgz004.3.pdf?v=168','./ekler/formmgz006.3.pdf?v=168','./ekler/formek1-acil-ekip.pdf?v=168','./ekler/formrisk-ekip-atama.pdf?v=168','./vendor/pdf-lib.min.js?v=168','./vendor/fontkit.umd.min.js?v=168','./vendor/pdf.min.mjs?v=168','./vendor/pdf.worker.min.mjs?v=168','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
