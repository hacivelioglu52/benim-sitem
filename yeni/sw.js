/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v119';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=119','./veri.js?v=119','./uygkapat.js?v=119','./kayit.js?v=119','./yedek.js?v=119','./personel.js?v=119','./teksen.js?v=119','./jszip.min.js?v=119','./rapor.js?v=119','./pdfindir.js?v=119','./evrak.js?v=119','./depo.js?v=119','./katilim.js?v=119','./sinav.js?v=119','./kaza.js?v=119','./degerlendirme.js?v=119','./koton.js?v=119','./ortak.js?v=119','./plan.js?v=119','./teksenpdf.js?v=119','./eski.js?v=119','./teksen-logo.png','./ziyaret.js?v=119','./kontrol.js?v=119','./kontrol-esit.js?v=119','./uygkapat-esit.js?v=119','./kaza-esit.js?v=119','./fark-esit.js?v=119','./esitle.js?v=119','./teksen-esit.js?v=119','./karne.js?v=119','./planal.js?v=119','./program.js?v=119','./hazirlik.js?v=119','./egitimicerik.js?v=119','./evrakoku.js?v=119','./foto.js?v=119','./siklik.js?v=119','./merkez.js?v=119','./sihirbaz.js?v=119','./perioku.js?v=119','./periyodik.js?v=119','./belge.js?v=119','./akis.js?v=119','./uygulama.js?v=119'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=119','./yerlesim.json?v=119','./ekler/formmgz004.1.pdf?v=119','./ekler/formmgz004.4.pdf?v=119','./ekler/formmgz004.3.pdf?v=119','./ekler/formmgz006.3.pdf?v=119','./ekler/formek1-acil-ekip.pdf?v=119','./ekler/formrisk-ekip-atama.pdf?v=119','./vendor/pdf-lib.min.js?v=119','./vendor/fontkit.umd.min.js?v=119','./vendor/pdf.min.mjs?v=119','./vendor/pdf.worker.min.mjs?v=119','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
