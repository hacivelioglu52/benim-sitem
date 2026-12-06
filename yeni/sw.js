/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v80';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=80','./veri.js?v=80','./uygkapat.js?v=80','./kayit.js?v=80','./yedek.js?v=80','./personel.js?v=80','./teksen.js?v=80','./jszip.min.js?v=80','./rapor.js?v=80','./pdfindir.js?v=80','./evrak.js?v=80','./depo.js?v=80','./katilim.js?v=80','./sinav.js?v=80','./kaza.js?v=80','./degerlendirme.js?v=80','./koton.js?v=80','./ortak.js?v=80','./plan.js?v=80','./teksenpdf.js?v=80','./eski.js?v=80','./teksen-logo.png','./ziyaret.js?v=80','./kontrol.js?v=80','./kontrol-esit.js?v=80','./uygkapat-esit.js?v=80','./kaza-esit.js?v=80','./fark-esit.js?v=80','./esitle.js?v=80','./teksen-esit.js?v=80','./karne.js?v=80','./planal.js?v=80','./program.js?v=80','./hazirlik.js?v=80','./perioku.js?v=80','./periyodik.js?v=80','./akis.js?v=80','./uygulama.js?v=80'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=80','./yerlesim.json?v=80','./ekler/formmgz004.1.pdf?v=80','./ekler/formmgz004.4.pdf?v=80','./ekler/formmgz004.3.pdf?v=80','./ekler/formmgz006.3.pdf?v=80','./ekler/formek1-acil-ekip.pdf?v=80','./ekler/formrisk-ekip-atama.pdf?v=80','./vendor/pdf-lib.min.js?v=80','./vendor/fontkit.umd.min.js?v=80','./vendor/pdf.min.mjs?v=80','./vendor/pdf.worker.min.mjs?v=80','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
