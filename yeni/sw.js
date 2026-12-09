/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v124';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=124','./veri.js?v=124','./uygkapat.js?v=124','./kayit.js?v=124','./yedek.js?v=124','./personel.js?v=124','./teksen.js?v=124','./jszip.min.js?v=124','./rapor.js?v=124','./pdfindir.js?v=124','./evrak.js?v=124','./depo.js?v=124','./katilim.js?v=124','./sinav.js?v=124','./kaza.js?v=124','./degerlendirme.js?v=124','./koton.js?v=124','./ortak.js?v=124','./plan.js?v=124','./teksenpdf.js?v=124','./eski.js?v=124','./teksen-logo.png','./ziyaret.js?v=124','./kontrol.js?v=124','./kontrol-esit.js?v=124','./uygkapat-esit.js?v=124','./kaza-esit.js?v=124','./fark-esit.js?v=124','./esitle.js?v=124','./teksen-esit.js?v=124','./karne.js?v=124','./planal.js?v=124','./program.js?v=124','./hazirlik.js?v=124','./egitimicerik.js?v=124','./evrakoku.js?v=124','./foto.js?v=124','./siklik.js?v=124','./merkez.js?v=124','./sihirbaz.js?v=124','./perioku.js?v=124','./periyodik.js?v=124','./belge.js?v=124','./akis.js?v=124','./uygulama.js?v=124'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=124','./yerlesim.json?v=124','./ekler/formmgz004.1.pdf?v=124','./ekler/formmgz004.4.pdf?v=124','./ekler/formmgz004.3.pdf?v=124','./ekler/formmgz006.3.pdf?v=124','./ekler/formek1-acil-ekip.pdf?v=124','./ekler/formrisk-ekip-atama.pdf?v=124','./vendor/pdf-lib.min.js?v=124','./vendor/fontkit.umd.min.js?v=124','./vendor/pdf.min.mjs?v=124','./vendor/pdf.worker.min.mjs?v=124','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
