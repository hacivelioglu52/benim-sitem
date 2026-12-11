/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v146';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=146','./veri.js?v=146','./uygkapat.js?v=146','./kayit.js?v=146','./yedek.js?v=146','./personel.js?v=146','./teksen.js?v=146','./jszip.min.js?v=146','./rapor.js?v=146','./pdfindir.js?v=146','./evrak.js?v=146','./depo.js?v=146','./katilim.js?v=146','./sinav.js?v=146','./kaza.js?v=146','./risk.js?v=146','./acildurum.js?v=146','./fotoper.js?v=146','./sertifika.js?v=146','./degerlendirme.js?v=146','./koton.js?v=146','./ortak.js?v=146','./plan.js?v=146','./teksenpdf.js?v=146','./eski.js?v=146','./teksen-logo.png','./ziyaret.js?v=146','./kontrol.js?v=146','./kontrol-esit.js?v=146','./uygkapat-esit.js?v=146','./kaza-esit.js?v=146','./fark-esit.js?v=146','./esitle.js?v=146','./teksen-esit.js?v=146','./karne.js?v=146','./planal.js?v=146','./program.js?v=146','./hazirlik.js?v=146','./egitimicerik.js?v=146','./evrakoku.js?v=146','./foto.js?v=146','./siklik.js?v=146','./merkez.js?v=146','./sihirbaz.js?v=146','./perioku.js?v=146','./periyodik.js?v=146','./belge.js?v=146','./akis.js?v=146','./uygulama.js?v=146'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=146','./yerlesim.json?v=146','./ekler/formmgz004.1.pdf?v=146','./ekler/formmgz004.4.pdf?v=146','./ekler/formmgz004.3.pdf?v=146','./ekler/formmgz006.3.pdf?v=146','./ekler/formek1-acil-ekip.pdf?v=146','./ekler/formrisk-ekip-atama.pdf?v=146','./vendor/pdf-lib.min.js?v=146','./vendor/fontkit.umd.min.js?v=146','./vendor/pdf.min.mjs?v=146','./vendor/pdf.worker.min.mjs?v=146','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
