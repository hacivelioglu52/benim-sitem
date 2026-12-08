/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v102';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=102','./veri.js?v=102','./uygkapat.js?v=102','./kayit.js?v=102','./yedek.js?v=102','./personel.js?v=102','./teksen.js?v=102','./jszip.min.js?v=102','./rapor.js?v=102','./pdfindir.js?v=102','./evrak.js?v=102','./depo.js?v=102','./katilim.js?v=102','./sinav.js?v=102','./kaza.js?v=102','./degerlendirme.js?v=102','./koton.js?v=102','./ortak.js?v=102','./plan.js?v=102','./teksenpdf.js?v=102','./eski.js?v=102','./teksen-logo.png','./ziyaret.js?v=102','./kontrol.js?v=102','./kontrol-esit.js?v=102','./uygkapat-esit.js?v=102','./kaza-esit.js?v=102','./fark-esit.js?v=102','./esitle.js?v=102','./teksen-esit.js?v=102','./karne.js?v=102','./planal.js?v=102','./program.js?v=102','./hazirlik.js?v=102','./egitimicerik.js?v=102','./evrakoku.js?v=102','./foto.js?v=102','./merkez.js?v=102','./sihirbaz.js?v=102','./perioku.js?v=102','./periyodik.js?v=102','./belge.js?v=102','./akis.js?v=102','./uygulama.js?v=102'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=102','./yerlesim.json?v=102','./ekler/formmgz004.1.pdf?v=102','./ekler/formmgz004.4.pdf?v=102','./ekler/formmgz004.3.pdf?v=102','./ekler/formmgz006.3.pdf?v=102','./ekler/formek1-acil-ekip.pdf?v=102','./ekler/formrisk-ekip-atama.pdf?v=102','./vendor/pdf-lib.min.js?v=102','./vendor/fontkit.umd.min.js?v=102','./vendor/pdf.min.mjs?v=102','./vendor/pdf.worker.min.mjs?v=102','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
