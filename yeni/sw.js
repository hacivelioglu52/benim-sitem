/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v188';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=188','./veri.js?v=188','./uygkapat.js?v=188','./kayit.js?v=188','./yedek.js?v=188','./personel.js?v=188','./teksen.js?v=188','./jszip.min.js?v=188','./rapor.js?v=188','./pdfindir.js?v=188','./evrak.js?v=188','./depo.js?v=188','./katilim.js?v=188','./sinav.js?v=188','./kaza.js?v=188','./risk.js?v=188','./acildurum.js?v=188','./fotoper.js?v=188','./sertifika.js?v=188','./personelevrak.js?v=188','./evraktakim.js?v=188','./hazirla.js?v=188','./degerlendirme.js?v=188','./yillik.js?v=188','./logo.js?v=188','./koton.js?v=188','./ortak.js?v=188','./plan.js?v=188','./teksenpdf.js?v=188','./eski.js?v=188','./teksen-logo.png','./ziyaret.js?v=188','./kontrol.js?v=188','./kontrol-esit.js?v=188','./uygkapat-esit.js?v=188','./kaza-esit.js?v=188','./fark-esit.js?v=188','./esitle.js?v=188','./teksen-esit.js?v=188','./karne.js?v=188','./planal.js?v=188','./program.js?v=188','./hazirlik.js?v=188','./egitimicerik.js?v=188','./evrakoku.js?v=188','./foto.js?v=188','./siklik.js?v=188','./merkez.js?v=188','./sihirbaz.js?v=188','./perioku.js?v=188','./periyodik.js?v=188','./belge.js?v=188','./akis.js?v=188','./uygulama.js?v=188'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=188','./yerlesim.json?v=188','./ekler/formmgz004.1.pdf?v=188','./ekler/formmgz004.4.pdf?v=188','./ekler/formmgz004.3.pdf?v=188','./ekler/formmgz006.3.pdf?v=188','./ekler/formek1-acil-ekip.pdf?v=188','./ekler/formrisk-ekip-atama.pdf?v=188','./vendor/pdf-lib.min.js?v=188','./vendor/fontkit.umd.min.js?v=188','./vendor/pdf.min.mjs?v=188','./vendor/pdf.worker.min.mjs?v=188','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
