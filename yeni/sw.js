/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v112';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=112','./veri.js?v=112','./uygkapat.js?v=112','./kayit.js?v=112','./yedek.js?v=112','./personel.js?v=112','./teksen.js?v=112','./jszip.min.js?v=112','./rapor.js?v=112','./pdfindir.js?v=112','./evrak.js?v=112','./depo.js?v=112','./katilim.js?v=112','./sinav.js?v=112','./kaza.js?v=112','./degerlendirme.js?v=112','./koton.js?v=112','./ortak.js?v=112','./plan.js?v=112','./teksenpdf.js?v=112','./eski.js?v=112','./teksen-logo.png','./ziyaret.js?v=112','./kontrol.js?v=112','./kontrol-esit.js?v=112','./uygkapat-esit.js?v=112','./kaza-esit.js?v=112','./fark-esit.js?v=112','./esitle.js?v=112','./teksen-esit.js?v=112','./karne.js?v=112','./planal.js?v=112','./program.js?v=112','./hazirlik.js?v=112','./egitimicerik.js?v=112','./evrakoku.js?v=112','./foto.js?v=112','./siklik.js?v=112','./merkez.js?v=112','./sihirbaz.js?v=112','./perioku.js?v=112','./periyodik.js?v=112','./belge.js?v=112','./akis.js?v=112','./uygulama.js?v=112'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=112','./yerlesim.json?v=112','./ekler/formmgz004.1.pdf?v=112','./ekler/formmgz004.4.pdf?v=112','./ekler/formmgz004.3.pdf?v=112','./ekler/formmgz006.3.pdf?v=112','./ekler/formek1-acil-ekip.pdf?v=112','./ekler/formrisk-ekip-atama.pdf?v=112','./vendor/pdf-lib.min.js?v=112','./vendor/fontkit.umd.min.js?v=112','./vendor/pdf.min.mjs?v=112','./vendor/pdf.worker.min.mjs?v=112','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
