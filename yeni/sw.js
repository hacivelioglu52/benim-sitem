/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v175';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=175','./veri.js?v=175','./uygkapat.js?v=175','./kayit.js?v=175','./yedek.js?v=175','./personel.js?v=175','./teksen.js?v=175','./jszip.min.js?v=175','./rapor.js?v=175','./pdfindir.js?v=175','./evrak.js?v=175','./depo.js?v=175','./katilim.js?v=175','./sinav.js?v=175','./kaza.js?v=175','./risk.js?v=175','./acildurum.js?v=175','./fotoper.js?v=175','./sertifika.js?v=175','./personelevrak.js?v=175','./evraktakim.js?v=175','./hazirla.js?v=175','./degerlendirme.js?v=175','./yillik.js?v=175','./koton.js?v=175','./ortak.js?v=175','./plan.js?v=175','./teksenpdf.js?v=175','./eski.js?v=175','./teksen-logo.png','./ziyaret.js?v=175','./kontrol.js?v=175','./kontrol-esit.js?v=175','./uygkapat-esit.js?v=175','./kaza-esit.js?v=175','./fark-esit.js?v=175','./esitle.js?v=175','./teksen-esit.js?v=175','./karne.js?v=175','./planal.js?v=175','./program.js?v=175','./hazirlik.js?v=175','./egitimicerik.js?v=175','./evrakoku.js?v=175','./foto.js?v=175','./siklik.js?v=175','./merkez.js?v=175','./sihirbaz.js?v=175','./perioku.js?v=175','./periyodik.js?v=175','./belge.js?v=175','./akis.js?v=175','./uygulama.js?v=175'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=175','./yerlesim.json?v=175','./ekler/formmgz004.1.pdf?v=175','./ekler/formmgz004.4.pdf?v=175','./ekler/formmgz004.3.pdf?v=175','./ekler/formmgz006.3.pdf?v=175','./ekler/formek1-acil-ekip.pdf?v=175','./ekler/formrisk-ekip-atama.pdf?v=175','./vendor/pdf-lib.min.js?v=175','./vendor/fontkit.umd.min.js?v=175','./vendor/pdf.min.mjs?v=175','./vendor/pdf.worker.min.mjs?v=175','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
