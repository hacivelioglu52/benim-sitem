/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v89';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=89','./veri.js?v=89','./uygkapat.js?v=89','./kayit.js?v=89','./yedek.js?v=89','./personel.js?v=89','./teksen.js?v=89','./jszip.min.js?v=89','./rapor.js?v=89','./pdfindir.js?v=89','./evrak.js?v=89','./depo.js?v=89','./katilim.js?v=89','./sinav.js?v=89','./kaza.js?v=89','./degerlendirme.js?v=89','./koton.js?v=89','./ortak.js?v=89','./plan.js?v=89','./teksenpdf.js?v=89','./eski.js?v=89','./teksen-logo.png','./ziyaret.js?v=89','./kontrol.js?v=89','./kontrol-esit.js?v=89','./uygkapat-esit.js?v=89','./kaza-esit.js?v=89','./fark-esit.js?v=89','./esitle.js?v=89','./teksen-esit.js?v=89','./karne.js?v=89','./planal.js?v=89','./program.js?v=89','./hazirlik.js?v=89','./perioku.js?v=89','./periyodik.js?v=89','./belge.js?v=89','./akis.js?v=89','./uygulama.js?v=89'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=89','./yerlesim.json?v=89','./ekler/formmgz004.1.pdf?v=89','./ekler/formmgz004.4.pdf?v=89','./ekler/formmgz004.3.pdf?v=89','./ekler/formmgz006.3.pdf?v=89','./ekler/formek1-acil-ekip.pdf?v=89','./ekler/formrisk-ekip-atama.pdf?v=89','./vendor/pdf-lib.min.js?v=89','./vendor/fontkit.umd.min.js?v=89','./vendor/pdf.min.mjs?v=89','./vendor/pdf.worker.min.mjs?v=89','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
