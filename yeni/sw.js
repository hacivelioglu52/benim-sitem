/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v152';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=152','./veri.js?v=152','./uygkapat.js?v=152','./kayit.js?v=152','./yedek.js?v=152','./personel.js?v=152','./teksen.js?v=152','./jszip.min.js?v=152','./rapor.js?v=152','./pdfindir.js?v=152','./evrak.js?v=152','./depo.js?v=152','./katilim.js?v=152','./sinav.js?v=152','./kaza.js?v=152','./risk.js?v=152','./acildurum.js?v=152','./fotoper.js?v=152','./sertifika.js?v=152','./degerlendirme.js?v=152','./koton.js?v=152','./ortak.js?v=152','./plan.js?v=152','./teksenpdf.js?v=152','./eski.js?v=152','./teksen-logo.png','./ziyaret.js?v=152','./kontrol.js?v=152','./kontrol-esit.js?v=152','./uygkapat-esit.js?v=152','./kaza-esit.js?v=152','./fark-esit.js?v=152','./esitle.js?v=152','./teksen-esit.js?v=152','./karne.js?v=152','./planal.js?v=152','./program.js?v=152','./hazirlik.js?v=152','./egitimicerik.js?v=152','./evrakoku.js?v=152','./foto.js?v=152','./siklik.js?v=152','./merkez.js?v=152','./sihirbaz.js?v=152','./perioku.js?v=152','./periyodik.js?v=152','./belge.js?v=152','./akis.js?v=152','./uygulama.js?v=152'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=152','./yerlesim.json?v=152','./ekler/formmgz004.1.pdf?v=152','./ekler/formmgz004.4.pdf?v=152','./ekler/formmgz004.3.pdf?v=152','./ekler/formmgz006.3.pdf?v=152','./ekler/formek1-acil-ekip.pdf?v=152','./ekler/formrisk-ekip-atama.pdf?v=152','./vendor/pdf-lib.min.js?v=152','./vendor/fontkit.umd.min.js?v=152','./vendor/pdf.min.mjs?v=152','./vendor/pdf.worker.min.mjs?v=152','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
