/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v130';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=130','./veri.js?v=130','./uygkapat.js?v=130','./kayit.js?v=130','./yedek.js?v=130','./personel.js?v=130','./teksen.js?v=130','./jszip.min.js?v=130','./rapor.js?v=130','./pdfindir.js?v=130','./evrak.js?v=130','./depo.js?v=130','./katilim.js?v=130','./sinav.js?v=130','./kaza.js?v=130','./risk.js?v=130','./fotoper.js?v=130','./degerlendirme.js?v=130','./koton.js?v=130','./ortak.js?v=130','./plan.js?v=130','./teksenpdf.js?v=130','./eski.js?v=130','./teksen-logo.png','./ziyaret.js?v=130','./kontrol.js?v=130','./kontrol-esit.js?v=130','./uygkapat-esit.js?v=130','./kaza-esit.js?v=130','./fark-esit.js?v=130','./esitle.js?v=130','./teksen-esit.js?v=130','./karne.js?v=130','./planal.js?v=130','./program.js?v=130','./hazirlik.js?v=130','./egitimicerik.js?v=130','./evrakoku.js?v=130','./foto.js?v=130','./siklik.js?v=130','./merkez.js?v=130','./sihirbaz.js?v=130','./perioku.js?v=130','./periyodik.js?v=130','./belge.js?v=130','./akis.js?v=130','./uygulama.js?v=130'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=130','./yerlesim.json?v=130','./ekler/formmgz004.1.pdf?v=130','./ekler/formmgz004.4.pdf?v=130','./ekler/formmgz004.3.pdf?v=130','./ekler/formmgz006.3.pdf?v=130','./ekler/formek1-acil-ekip.pdf?v=130','./ekler/formrisk-ekip-atama.pdf?v=130','./vendor/pdf-lib.min.js?v=130','./vendor/fontkit.umd.min.js?v=130','./vendor/pdf.min.mjs?v=130','./vendor/pdf.worker.min.mjs?v=130','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
