/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v85';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=85','./veri.js?v=85','./uygkapat.js?v=85','./kayit.js?v=85','./yedek.js?v=85','./personel.js?v=85','./teksen.js?v=85','./jszip.min.js?v=85','./rapor.js?v=85','./pdfindir.js?v=85','./evrak.js?v=85','./depo.js?v=85','./katilim.js?v=85','./sinav.js?v=85','./kaza.js?v=85','./degerlendirme.js?v=85','./koton.js?v=85','./ortak.js?v=85','./plan.js?v=85','./teksenpdf.js?v=85','./eski.js?v=85','./teksen-logo.png','./ziyaret.js?v=85','./kontrol.js?v=85','./kontrol-esit.js?v=85','./uygkapat-esit.js?v=85','./kaza-esit.js?v=85','./fark-esit.js?v=85','./esitle.js?v=85','./teksen-esit.js?v=85','./karne.js?v=85','./planal.js?v=85','./program.js?v=85','./hazirlik.js?v=85','./perioku.js?v=85','./periyodik.js?v=85','./belge.js?v=85','./akis.js?v=85','./uygulama.js?v=85'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=85','./yerlesim.json?v=85','./ekler/formmgz004.1.pdf?v=85','./ekler/formmgz004.4.pdf?v=85','./ekler/formmgz004.3.pdf?v=85','./ekler/formmgz006.3.pdf?v=85','./ekler/formek1-acil-ekip.pdf?v=85','./ekler/formrisk-ekip-atama.pdf?v=85','./vendor/pdf-lib.min.js?v=85','./vendor/fontkit.umd.min.js?v=85','./vendor/pdf.min.mjs?v=85','./vendor/pdf.worker.min.mjs?v=85','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
