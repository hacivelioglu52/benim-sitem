/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v156';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=156','./veri.js?v=156','./uygkapat.js?v=156','./kayit.js?v=156','./yedek.js?v=156','./personel.js?v=156','./teksen.js?v=156','./jszip.min.js?v=156','./rapor.js?v=156','./pdfindir.js?v=156','./evrak.js?v=156','./depo.js?v=156','./katilim.js?v=156','./sinav.js?v=156','./kaza.js?v=156','./risk.js?v=156','./acildurum.js?v=156','./fotoper.js?v=156','./sertifika.js?v=156','./personelevrak.js?v=156','./evraktakim.js?v=156','./degerlendirme.js?v=156','./koton.js?v=156','./ortak.js?v=156','./plan.js?v=156','./teksenpdf.js?v=156','./eski.js?v=156','./teksen-logo.png','./ziyaret.js?v=156','./kontrol.js?v=156','./kontrol-esit.js?v=156','./uygkapat-esit.js?v=156','./kaza-esit.js?v=156','./fark-esit.js?v=156','./esitle.js?v=156','./teksen-esit.js?v=156','./karne.js?v=156','./planal.js?v=156','./program.js?v=156','./hazirlik.js?v=156','./egitimicerik.js?v=156','./evrakoku.js?v=156','./foto.js?v=156','./siklik.js?v=156','./merkez.js?v=156','./sihirbaz.js?v=156','./perioku.js?v=156','./periyodik.js?v=156','./belge.js?v=156','./akis.js?v=156','./uygulama.js?v=156'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=156','./yerlesim.json?v=156','./ekler/formmgz004.1.pdf?v=156','./ekler/formmgz004.4.pdf?v=156','./ekler/formmgz004.3.pdf?v=156','./ekler/formmgz006.3.pdf?v=156','./ekler/formek1-acil-ekip.pdf?v=156','./ekler/formrisk-ekip-atama.pdf?v=156','./vendor/pdf-lib.min.js?v=156','./vendor/fontkit.umd.min.js?v=156','./vendor/pdf.min.mjs?v=156','./vendor/pdf.worker.min.mjs?v=156','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
