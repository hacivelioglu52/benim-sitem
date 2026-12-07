/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v91';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=91','./veri.js?v=91','./uygkapat.js?v=91','./kayit.js?v=91','./yedek.js?v=91','./personel.js?v=91','./teksen.js?v=91','./jszip.min.js?v=91','./rapor.js?v=91','./pdfindir.js?v=91','./evrak.js?v=91','./depo.js?v=91','./katilim.js?v=91','./sinav.js?v=91','./kaza.js?v=91','./degerlendirme.js?v=91','./koton.js?v=91','./ortak.js?v=91','./plan.js?v=91','./teksenpdf.js?v=91','./eski.js?v=91','./teksen-logo.png','./ziyaret.js?v=91','./kontrol.js?v=91','./kontrol-esit.js?v=91','./uygkapat-esit.js?v=91','./kaza-esit.js?v=91','./fark-esit.js?v=91','./esitle.js?v=91','./teksen-esit.js?v=91','./karne.js?v=91','./planal.js?v=91','./program.js?v=91','./hazirlik.js?v=91','./merkez.js?v=91','./perioku.js?v=91','./periyodik.js?v=91','./belge.js?v=91','./akis.js?v=91','./uygulama.js?v=91'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=91','./yerlesim.json?v=91','./ekler/formmgz004.1.pdf?v=91','./ekler/formmgz004.4.pdf?v=91','./ekler/formmgz004.3.pdf?v=91','./ekler/formmgz006.3.pdf?v=91','./ekler/formek1-acil-ekip.pdf?v=91','./ekler/formrisk-ekip-atama.pdf?v=91','./vendor/pdf-lib.min.js?v=91','./vendor/fontkit.umd.min.js?v=91','./vendor/pdf.min.mjs?v=91','./vendor/pdf.worker.min.mjs?v=91','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
