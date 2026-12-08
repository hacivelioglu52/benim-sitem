/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v101';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=101','./veri.js?v=101','./uygkapat.js?v=101','./kayit.js?v=101','./yedek.js?v=101','./personel.js?v=101','./teksen.js?v=101','./jszip.min.js?v=101','./rapor.js?v=101','./pdfindir.js?v=101','./evrak.js?v=101','./depo.js?v=101','./katilim.js?v=101','./sinav.js?v=101','./kaza.js?v=101','./degerlendirme.js?v=101','./koton.js?v=101','./ortak.js?v=101','./plan.js?v=101','./teksenpdf.js?v=101','./eski.js?v=101','./teksen-logo.png','./ziyaret.js?v=101','./kontrol.js?v=101','./kontrol-esit.js?v=101','./uygkapat-esit.js?v=101','./kaza-esit.js?v=101','./fark-esit.js?v=101','./esitle.js?v=101','./teksen-esit.js?v=101','./karne.js?v=101','./planal.js?v=101','./program.js?v=101','./hazirlik.js?v=101','./egitimicerik.js?v=101','./evrakoku.js?v=101','./foto.js?v=101','./merkez.js?v=101','./sihirbaz.js?v=101','./perioku.js?v=101','./periyodik.js?v=101','./belge.js?v=101','./akis.js?v=101','./uygulama.js?v=101'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=101','./yerlesim.json?v=101','./ekler/formmgz004.1.pdf?v=101','./ekler/formmgz004.4.pdf?v=101','./ekler/formmgz004.3.pdf?v=101','./ekler/formmgz006.3.pdf?v=101','./ekler/formek1-acil-ekip.pdf?v=101','./ekler/formrisk-ekip-atama.pdf?v=101','./vendor/pdf-lib.min.js?v=101','./vendor/fontkit.umd.min.js?v=101','./vendor/pdf.min.mjs?v=101','./vendor/pdf.worker.min.mjs?v=101','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
