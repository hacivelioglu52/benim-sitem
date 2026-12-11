/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v155';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=155','./veri.js?v=155','./uygkapat.js?v=155','./kayit.js?v=155','./yedek.js?v=155','./personel.js?v=155','./teksen.js?v=155','./jszip.min.js?v=155','./rapor.js?v=155','./pdfindir.js?v=155','./evrak.js?v=155','./depo.js?v=155','./katilim.js?v=155','./sinav.js?v=155','./kaza.js?v=155','./risk.js?v=155','./acildurum.js?v=155','./fotoper.js?v=155','./sertifika.js?v=155','./personelevrak.js?v=155','./degerlendirme.js?v=155','./koton.js?v=155','./ortak.js?v=155','./plan.js?v=155','./teksenpdf.js?v=155','./eski.js?v=155','./teksen-logo.png','./ziyaret.js?v=155','./kontrol.js?v=155','./kontrol-esit.js?v=155','./uygkapat-esit.js?v=155','./kaza-esit.js?v=155','./fark-esit.js?v=155','./esitle.js?v=155','./teksen-esit.js?v=155','./karne.js?v=155','./planal.js?v=155','./program.js?v=155','./hazirlik.js?v=155','./egitimicerik.js?v=155','./evrakoku.js?v=155','./foto.js?v=155','./siklik.js?v=155','./merkez.js?v=155','./sihirbaz.js?v=155','./perioku.js?v=155','./periyodik.js?v=155','./belge.js?v=155','./akis.js?v=155','./uygulama.js?v=155'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=155','./yerlesim.json?v=155','./ekler/formmgz004.1.pdf?v=155','./ekler/formmgz004.4.pdf?v=155','./ekler/formmgz004.3.pdf?v=155','./ekler/formmgz006.3.pdf?v=155','./ekler/formek1-acil-ekip.pdf?v=155','./ekler/formrisk-ekip-atama.pdf?v=155','./vendor/pdf-lib.min.js?v=155','./vendor/fontkit.umd.min.js?v=155','./vendor/pdf.min.mjs?v=155','./vendor/pdf.worker.min.mjs?v=155','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
