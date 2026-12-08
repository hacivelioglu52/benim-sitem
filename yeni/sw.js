/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v96';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=96','./veri.js?v=96','./uygkapat.js?v=96','./kayit.js?v=96','./yedek.js?v=96','./personel.js?v=96','./teksen.js?v=96','./jszip.min.js?v=96','./rapor.js?v=96','./pdfindir.js?v=96','./evrak.js?v=96','./depo.js?v=96','./katilim.js?v=96','./sinav.js?v=96','./kaza.js?v=96','./degerlendirme.js?v=96','./koton.js?v=96','./ortak.js?v=96','./plan.js?v=96','./teksenpdf.js?v=96','./eski.js?v=96','./teksen-logo.png','./ziyaret.js?v=96','./kontrol.js?v=96','./kontrol-esit.js?v=96','./uygkapat-esit.js?v=96','./kaza-esit.js?v=96','./fark-esit.js?v=96','./esitle.js?v=96','./teksen-esit.js?v=96','./karne.js?v=96','./planal.js?v=96','./program.js?v=96','./hazirlik.js?v=96','./egitimicerik.js?v=96','./evrakoku.js?v=96','./merkez.js?v=96','./sihirbaz.js?v=96','./perioku.js?v=96','./periyodik.js?v=96','./belge.js?v=96','./akis.js?v=96','./uygulama.js?v=96'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=96','./yerlesim.json?v=96','./ekler/formmgz004.1.pdf?v=96','./ekler/formmgz004.4.pdf?v=96','./ekler/formmgz004.3.pdf?v=96','./ekler/formmgz006.3.pdf?v=96','./ekler/formek1-acil-ekip.pdf?v=96','./ekler/formrisk-ekip-atama.pdf?v=96','./vendor/pdf-lib.min.js?v=96','./vendor/fontkit.umd.min.js?v=96','./vendor/pdf.min.mjs?v=96','./vendor/pdf.worker.min.mjs?v=96','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
