/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v107';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=107','./veri.js?v=107','./uygkapat.js?v=107','./kayit.js?v=107','./yedek.js?v=107','./personel.js?v=107','./teksen.js?v=107','./jszip.min.js?v=107','./rapor.js?v=107','./pdfindir.js?v=107','./evrak.js?v=107','./depo.js?v=107','./katilim.js?v=107','./sinav.js?v=107','./kaza.js?v=107','./degerlendirme.js?v=107','./koton.js?v=107','./ortak.js?v=107','./plan.js?v=107','./teksenpdf.js?v=107','./eski.js?v=107','./teksen-logo.png','./ziyaret.js?v=107','./kontrol.js?v=107','./kontrol-esit.js?v=107','./uygkapat-esit.js?v=107','./kaza-esit.js?v=107','./fark-esit.js?v=107','./esitle.js?v=107','./teksen-esit.js?v=107','./karne.js?v=107','./planal.js?v=107','./program.js?v=107','./hazirlik.js?v=107','./egitimicerik.js?v=107','./evrakoku.js?v=107','./foto.js?v=107','./siklik.js?v=107','./merkez.js?v=107','./sihirbaz.js?v=107','./perioku.js?v=107','./periyodik.js?v=107','./belge.js?v=107','./akis.js?v=107','./uygulama.js?v=107'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=107','./yerlesim.json?v=107','./ekler/formmgz004.1.pdf?v=107','./ekler/formmgz004.4.pdf?v=107','./ekler/formmgz004.3.pdf?v=107','./ekler/formmgz006.3.pdf?v=107','./ekler/formek1-acil-ekip.pdf?v=107','./ekler/formrisk-ekip-atama.pdf?v=107','./vendor/pdf-lib.min.js?v=107','./vendor/fontkit.umd.min.js?v=107','./vendor/pdf.min.mjs?v=107','./vendor/pdf.worker.min.mjs?v=107','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
