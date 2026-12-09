/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v129';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=129','./veri.js?v=129','./uygkapat.js?v=129','./kayit.js?v=129','./yedek.js?v=129','./personel.js?v=129','./teksen.js?v=129','./jszip.min.js?v=129','./rapor.js?v=129','./pdfindir.js?v=129','./evrak.js?v=129','./depo.js?v=129','./katilim.js?v=129','./sinav.js?v=129','./kaza.js?v=129','./risk.js?v=129','./degerlendirme.js?v=129','./koton.js?v=129','./ortak.js?v=129','./plan.js?v=129','./teksenpdf.js?v=129','./eski.js?v=129','./teksen-logo.png','./ziyaret.js?v=129','./kontrol.js?v=129','./kontrol-esit.js?v=129','./uygkapat-esit.js?v=129','./kaza-esit.js?v=129','./fark-esit.js?v=129','./esitle.js?v=129','./teksen-esit.js?v=129','./karne.js?v=129','./planal.js?v=129','./program.js?v=129','./hazirlik.js?v=129','./egitimicerik.js?v=129','./evrakoku.js?v=129','./foto.js?v=129','./siklik.js?v=129','./merkez.js?v=129','./sihirbaz.js?v=129','./perioku.js?v=129','./periyodik.js?v=129','./belge.js?v=129','./akis.js?v=129','./uygulama.js?v=129'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=129','./yerlesim.json?v=129','./ekler/formmgz004.1.pdf?v=129','./ekler/formmgz004.4.pdf?v=129','./ekler/formmgz004.3.pdf?v=129','./ekler/formmgz006.3.pdf?v=129','./ekler/formek1-acil-ekip.pdf?v=129','./ekler/formrisk-ekip-atama.pdf?v=129','./vendor/pdf-lib.min.js?v=129','./vendor/fontkit.umd.min.js?v=129','./vendor/pdf.min.mjs?v=129','./vendor/pdf.worker.min.mjs?v=129','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
