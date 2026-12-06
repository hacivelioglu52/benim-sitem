/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v86';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=86','./veri.js?v=86','./uygkapat.js?v=86','./kayit.js?v=86','./yedek.js?v=86','./personel.js?v=86','./teksen.js?v=86','./jszip.min.js?v=86','./rapor.js?v=86','./pdfindir.js?v=86','./evrak.js?v=86','./depo.js?v=86','./katilim.js?v=86','./sinav.js?v=86','./kaza.js?v=86','./degerlendirme.js?v=86','./koton.js?v=86','./ortak.js?v=86','./plan.js?v=86','./teksenpdf.js?v=86','./eski.js?v=86','./teksen-logo.png','./ziyaret.js?v=86','./kontrol.js?v=86','./kontrol-esit.js?v=86','./uygkapat-esit.js?v=86','./kaza-esit.js?v=86','./fark-esit.js?v=86','./esitle.js?v=86','./teksen-esit.js?v=86','./karne.js?v=86','./planal.js?v=86','./program.js?v=86','./hazirlik.js?v=86','./perioku.js?v=86','./periyodik.js?v=86','./belge.js?v=86','./akis.js?v=86','./uygulama.js?v=86'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=86','./yerlesim.json?v=86','./ekler/formmgz004.1.pdf?v=86','./ekler/formmgz004.4.pdf?v=86','./ekler/formmgz004.3.pdf?v=86','./ekler/formmgz006.3.pdf?v=86','./ekler/formek1-acil-ekip.pdf?v=86','./ekler/formrisk-ekip-atama.pdf?v=86','./vendor/pdf-lib.min.js?v=86','./vendor/fontkit.umd.min.js?v=86','./vendor/pdf.min.mjs?v=86','./vendor/pdf.worker.min.mjs?v=86','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
