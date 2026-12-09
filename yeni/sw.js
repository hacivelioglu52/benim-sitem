/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v122';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=122','./veri.js?v=122','./uygkapat.js?v=122','./kayit.js?v=122','./yedek.js?v=122','./personel.js?v=122','./teksen.js?v=122','./jszip.min.js?v=122','./rapor.js?v=122','./pdfindir.js?v=122','./evrak.js?v=122','./depo.js?v=122','./katilim.js?v=122','./sinav.js?v=122','./kaza.js?v=122','./degerlendirme.js?v=122','./koton.js?v=122','./ortak.js?v=122','./plan.js?v=122','./teksenpdf.js?v=122','./eski.js?v=122','./teksen-logo.png','./ziyaret.js?v=122','./kontrol.js?v=122','./kontrol-esit.js?v=122','./uygkapat-esit.js?v=122','./kaza-esit.js?v=122','./fark-esit.js?v=122','./esitle.js?v=122','./teksen-esit.js?v=122','./karne.js?v=122','./planal.js?v=122','./program.js?v=122','./hazirlik.js?v=122','./egitimicerik.js?v=122','./evrakoku.js?v=122','./foto.js?v=122','./siklik.js?v=122','./merkez.js?v=122','./sihirbaz.js?v=122','./perioku.js?v=122','./periyodik.js?v=122','./belge.js?v=122','./akis.js?v=122','./uygulama.js?v=122'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=122','./yerlesim.json?v=122','./ekler/formmgz004.1.pdf?v=122','./ekler/formmgz004.4.pdf?v=122','./ekler/formmgz004.3.pdf?v=122','./ekler/formmgz006.3.pdf?v=122','./ekler/formek1-acil-ekip.pdf?v=122','./ekler/formrisk-ekip-atama.pdf?v=122','./vendor/pdf-lib.min.js?v=122','./vendor/fontkit.umd.min.js?v=122','./vendor/pdf.min.mjs?v=122','./vendor/pdf.worker.min.mjs?v=122','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
