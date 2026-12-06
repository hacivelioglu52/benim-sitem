/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v87';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=87','./veri.js?v=87','./uygkapat.js?v=87','./kayit.js?v=87','./yedek.js?v=87','./personel.js?v=87','./teksen.js?v=87','./jszip.min.js?v=87','./rapor.js?v=87','./pdfindir.js?v=87','./evrak.js?v=87','./depo.js?v=87','./katilim.js?v=87','./sinav.js?v=87','./kaza.js?v=87','./degerlendirme.js?v=87','./koton.js?v=87','./ortak.js?v=87','./plan.js?v=87','./teksenpdf.js?v=87','./eski.js?v=87','./teksen-logo.png','./ziyaret.js?v=87','./kontrol.js?v=87','./kontrol-esit.js?v=87','./uygkapat-esit.js?v=87','./kaza-esit.js?v=87','./fark-esit.js?v=87','./esitle.js?v=87','./teksen-esit.js?v=87','./karne.js?v=87','./planal.js?v=87','./program.js?v=87','./hazirlik.js?v=87','./perioku.js?v=87','./periyodik.js?v=87','./belge.js?v=87','./akis.js?v=87','./uygulama.js?v=87'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=87','./yerlesim.json?v=87','./ekler/formmgz004.1.pdf?v=87','./ekler/formmgz004.4.pdf?v=87','./ekler/formmgz004.3.pdf?v=87','./ekler/formmgz006.3.pdf?v=87','./ekler/formek1-acil-ekip.pdf?v=87','./ekler/formrisk-ekip-atama.pdf?v=87','./vendor/pdf-lib.min.js?v=87','./vendor/fontkit.umd.min.js?v=87','./vendor/pdf.min.mjs?v=87','./vendor/pdf.worker.min.mjs?v=87','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
