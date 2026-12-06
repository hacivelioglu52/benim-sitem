/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v82';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=82','./veri.js?v=82','./uygkapat.js?v=82','./kayit.js?v=82','./yedek.js?v=82','./personel.js?v=82','./teksen.js?v=82','./jszip.min.js?v=82','./rapor.js?v=82','./pdfindir.js?v=82','./evrak.js?v=82','./depo.js?v=82','./katilim.js?v=82','./sinav.js?v=82','./kaza.js?v=82','./degerlendirme.js?v=82','./koton.js?v=82','./ortak.js?v=82','./plan.js?v=82','./teksenpdf.js?v=82','./eski.js?v=82','./teksen-logo.png','./ziyaret.js?v=82','./kontrol.js?v=82','./kontrol-esit.js?v=82','./uygkapat-esit.js?v=82','./kaza-esit.js?v=82','./fark-esit.js?v=82','./esitle.js?v=82','./teksen-esit.js?v=82','./karne.js?v=82','./planal.js?v=82','./program.js?v=82','./hazirlik.js?v=82','./perioku.js?v=82','./periyodik.js?v=82','./belge.js?v=82','./akis.js?v=82','./uygulama.js?v=82'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=82','./yerlesim.json?v=82','./ekler/formmgz004.1.pdf?v=82','./ekler/formmgz004.4.pdf?v=82','./ekler/formmgz004.3.pdf?v=82','./ekler/formmgz006.3.pdf?v=82','./ekler/formek1-acil-ekip.pdf?v=82','./ekler/formrisk-ekip-atama.pdf?v=82','./vendor/pdf-lib.min.js?v=82','./vendor/fontkit.umd.min.js?v=82','./vendor/pdf.min.mjs?v=82','./vendor/pdf.worker.min.mjs?v=82','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
