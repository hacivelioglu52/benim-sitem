/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v88';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=88','./veri.js?v=88','./uygkapat.js?v=88','./kayit.js?v=88','./yedek.js?v=88','./personel.js?v=88','./teksen.js?v=88','./jszip.min.js?v=88','./rapor.js?v=88','./pdfindir.js?v=88','./evrak.js?v=88','./depo.js?v=88','./katilim.js?v=88','./sinav.js?v=88','./kaza.js?v=88','./degerlendirme.js?v=88','./koton.js?v=88','./ortak.js?v=88','./plan.js?v=88','./teksenpdf.js?v=88','./eski.js?v=88','./teksen-logo.png','./ziyaret.js?v=88','./kontrol.js?v=88','./kontrol-esit.js?v=88','./uygkapat-esit.js?v=88','./kaza-esit.js?v=88','./fark-esit.js?v=88','./esitle.js?v=88','./teksen-esit.js?v=88','./karne.js?v=88','./planal.js?v=88','./program.js?v=88','./hazirlik.js?v=88','./perioku.js?v=88','./periyodik.js?v=88','./belge.js?v=88','./akis.js?v=88','./uygulama.js?v=88'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=88','./yerlesim.json?v=88','./ekler/formmgz004.1.pdf?v=88','./ekler/formmgz004.4.pdf?v=88','./ekler/formmgz004.3.pdf?v=88','./ekler/formmgz006.3.pdf?v=88','./ekler/formek1-acil-ekip.pdf?v=88','./ekler/formrisk-ekip-atama.pdf?v=88','./vendor/pdf-lib.min.js?v=88','./vendor/fontkit.umd.min.js?v=88','./vendor/pdf.min.mjs?v=88','./vendor/pdf.worker.min.mjs?v=88','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
