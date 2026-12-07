/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v90';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=90','./veri.js?v=90','./uygkapat.js?v=90','./kayit.js?v=90','./yedek.js?v=90','./personel.js?v=90','./teksen.js?v=90','./jszip.min.js?v=90','./rapor.js?v=90','./pdfindir.js?v=90','./evrak.js?v=90','./depo.js?v=90','./katilim.js?v=90','./sinav.js?v=90','./kaza.js?v=90','./degerlendirme.js?v=90','./koton.js?v=90','./ortak.js?v=90','./plan.js?v=90','./teksenpdf.js?v=90','./eski.js?v=90','./teksen-logo.png','./ziyaret.js?v=90','./kontrol.js?v=90','./kontrol-esit.js?v=90','./uygkapat-esit.js?v=90','./kaza-esit.js?v=90','./fark-esit.js?v=90','./esitle.js?v=90','./teksen-esit.js?v=90','./karne.js?v=90','./planal.js?v=90','./program.js?v=90','./hazirlik.js?v=90','./perioku.js?v=90','./periyodik.js?v=90','./belge.js?v=90','./akis.js?v=90','./uygulama.js?v=90'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=90','./yerlesim.json?v=90','./ekler/formmgz004.1.pdf?v=90','./ekler/formmgz004.4.pdf?v=90','./ekler/formmgz004.3.pdf?v=90','./ekler/formmgz006.3.pdf?v=90','./ekler/formek1-acil-ekip.pdf?v=90','./ekler/formrisk-ekip-atama.pdf?v=90','./vendor/pdf-lib.min.js?v=90','./vendor/fontkit.umd.min.js?v=90','./vendor/pdf.min.mjs?v=90','./vendor/pdf.worker.min.mjs?v=90','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
