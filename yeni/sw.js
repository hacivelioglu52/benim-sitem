/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v113';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=113','./veri.js?v=113','./uygkapat.js?v=113','./kayit.js?v=113','./yedek.js?v=113','./personel.js?v=113','./teksen.js?v=113','./jszip.min.js?v=113','./rapor.js?v=113','./pdfindir.js?v=113','./evrak.js?v=113','./depo.js?v=113','./katilim.js?v=113','./sinav.js?v=113','./kaza.js?v=113','./degerlendirme.js?v=113','./koton.js?v=113','./ortak.js?v=113','./plan.js?v=113','./teksenpdf.js?v=113','./eski.js?v=113','./teksen-logo.png','./ziyaret.js?v=113','./kontrol.js?v=113','./kontrol-esit.js?v=113','./uygkapat-esit.js?v=113','./kaza-esit.js?v=113','./fark-esit.js?v=113','./esitle.js?v=113','./teksen-esit.js?v=113','./karne.js?v=113','./planal.js?v=113','./program.js?v=113','./hazirlik.js?v=113','./egitimicerik.js?v=113','./evrakoku.js?v=113','./foto.js?v=113','./siklik.js?v=113','./merkez.js?v=113','./sihirbaz.js?v=113','./perioku.js?v=113','./periyodik.js?v=113','./belge.js?v=113','./akis.js?v=113','./uygulama.js?v=113'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=113','./yerlesim.json?v=113','./ekler/formmgz004.1.pdf?v=113','./ekler/formmgz004.4.pdf?v=113','./ekler/formmgz004.3.pdf?v=113','./ekler/formmgz006.3.pdf?v=113','./ekler/formek1-acil-ekip.pdf?v=113','./ekler/formrisk-ekip-atama.pdf?v=113','./vendor/pdf-lib.min.js?v=113','./vendor/fontkit.umd.min.js?v=113','./vendor/pdf.min.mjs?v=113','./vendor/pdf.worker.min.mjs?v=113','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
