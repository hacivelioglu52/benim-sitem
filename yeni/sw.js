/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v81';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=81','./veri.js?v=81','./uygkapat.js?v=81','./kayit.js?v=81','./yedek.js?v=81','./personel.js?v=81','./teksen.js?v=81','./jszip.min.js?v=81','./rapor.js?v=81','./pdfindir.js?v=81','./evrak.js?v=81','./depo.js?v=81','./katilim.js?v=81','./sinav.js?v=81','./kaza.js?v=81','./degerlendirme.js?v=81','./koton.js?v=81','./ortak.js?v=81','./plan.js?v=81','./teksenpdf.js?v=81','./eski.js?v=81','./teksen-logo.png','./ziyaret.js?v=81','./kontrol.js?v=81','./kontrol-esit.js?v=81','./uygkapat-esit.js?v=81','./kaza-esit.js?v=81','./fark-esit.js?v=81','./esitle.js?v=81','./teksen-esit.js?v=81','./karne.js?v=81','./planal.js?v=81','./program.js?v=81','./hazirlik.js?v=81','./perioku.js?v=81','./periyodik.js?v=81','./akis.js?v=81','./uygulama.js?v=81'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=81','./yerlesim.json?v=81','./ekler/formmgz004.1.pdf?v=81','./ekler/formmgz004.4.pdf?v=81','./ekler/formmgz004.3.pdf?v=81','./ekler/formmgz006.3.pdf?v=81','./ekler/formek1-acil-ekip.pdf?v=81','./ekler/formrisk-ekip-atama.pdf?v=81','./vendor/pdf-lib.min.js?v=81','./vendor/fontkit.umd.min.js?v=81','./vendor/pdf.min.mjs?v=81','./vendor/pdf.worker.min.mjs?v=81','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
