/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v177';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=177','./veri.js?v=177','./uygkapat.js?v=177','./kayit.js?v=177','./yedek.js?v=177','./personel.js?v=177','./teksen.js?v=177','./jszip.min.js?v=177','./rapor.js?v=177','./pdfindir.js?v=177','./evrak.js?v=177','./depo.js?v=177','./katilim.js?v=177','./sinav.js?v=177','./kaza.js?v=177','./risk.js?v=177','./acildurum.js?v=177','./fotoper.js?v=177','./sertifika.js?v=177','./personelevrak.js?v=177','./evraktakim.js?v=177','./hazirla.js?v=177','./degerlendirme.js?v=177','./yillik.js?v=177','./koton.js?v=177','./ortak.js?v=177','./plan.js?v=177','./teksenpdf.js?v=177','./eski.js?v=177','./teksen-logo.png','./ziyaret.js?v=177','./kontrol.js?v=177','./kontrol-esit.js?v=177','./uygkapat-esit.js?v=177','./kaza-esit.js?v=177','./fark-esit.js?v=177','./esitle.js?v=177','./teksen-esit.js?v=177','./karne.js?v=177','./planal.js?v=177','./program.js?v=177','./hazirlik.js?v=177','./egitimicerik.js?v=177','./evrakoku.js?v=177','./foto.js?v=177','./siklik.js?v=177','./merkez.js?v=177','./sihirbaz.js?v=177','./perioku.js?v=177','./periyodik.js?v=177','./belge.js?v=177','./akis.js?v=177','./uygulama.js?v=177'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=177','./yerlesim.json?v=177','./ekler/formmgz004.1.pdf?v=177','./ekler/formmgz004.4.pdf?v=177','./ekler/formmgz004.3.pdf?v=177','./ekler/formmgz006.3.pdf?v=177','./ekler/formek1-acil-ekip.pdf?v=177','./ekler/formrisk-ekip-atama.pdf?v=177','./vendor/pdf-lib.min.js?v=177','./vendor/fontkit.umd.min.js?v=177','./vendor/pdf.min.mjs?v=177','./vendor/pdf.worker.min.mjs?v=177','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
