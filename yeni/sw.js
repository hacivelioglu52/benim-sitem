/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v189';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=189','./veri.js?v=189','./uygkapat.js?v=189','./kayit.js?v=189','./yedek.js?v=189','./personel.js?v=189','./teksen.js?v=189','./jszip.min.js?v=189','./rapor.js?v=189','./pdfindir.js?v=189','./evrak.js?v=189','./depo.js?v=189','./katilim.js?v=189','./sinav.js?v=189','./kaza.js?v=189','./risk.js?v=189','./acildurum.js?v=189','./fotoper.js?v=189','./sertifika.js?v=189','./personelevrak.js?v=189','./evraktakim.js?v=189','./hazirla.js?v=189','./degerlendirme.js?v=189','./yillik.js?v=189','./logo.js?v=189','./koton.js?v=189','./ortak.js?v=189','./plan.js?v=189','./teksenpdf.js?v=189','./eski.js?v=189','./teksen-logo.png','./ziyaret.js?v=189','./kontrol.js?v=189','./kontrol-esit.js?v=189','./uygkapat-esit.js?v=189','./kaza-esit.js?v=189','./fark-esit.js?v=189','./esitle.js?v=189','./teksen-esit.js?v=189','./karne.js?v=189','./planal.js?v=189','./program.js?v=189','./hazirlik.js?v=189','./egitimicerik.js?v=189','./evrakoku.js?v=189','./foto.js?v=189','./siklik.js?v=189','./merkez.js?v=189','./sihirbaz.js?v=189','./perioku.js?v=189','./periyodik.js?v=189','./belge.js?v=189','./akis.js?v=189','./uygulama.js?v=189'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=189','./yerlesim.json?v=189','./ekler/formmgz004.1.pdf?v=189','./ekler/formmgz004.4.pdf?v=189','./ekler/formmgz004.3.pdf?v=189','./ekler/formmgz006.3.pdf?v=189','./ekler/formek1-acil-ekip.pdf?v=189','./ekler/formrisk-ekip-atama.pdf?v=189','./vendor/pdf-lib.min.js?v=189','./vendor/fontkit.umd.min.js?v=189','./vendor/pdf.min.mjs?v=189','./vendor/pdf.worker.min.mjs?v=189','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
