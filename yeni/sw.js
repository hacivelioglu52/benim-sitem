/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v95';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=95','./veri.js?v=95','./uygkapat.js?v=95','./kayit.js?v=95','./yedek.js?v=95','./personel.js?v=95','./teksen.js?v=95','./jszip.min.js?v=95','./rapor.js?v=95','./pdfindir.js?v=95','./evrak.js?v=95','./depo.js?v=95','./katilim.js?v=95','./sinav.js?v=95','./kaza.js?v=95','./degerlendirme.js?v=95','./koton.js?v=95','./ortak.js?v=95','./plan.js?v=95','./teksenpdf.js?v=95','./eski.js?v=95','./teksen-logo.png','./ziyaret.js?v=95','./kontrol.js?v=95','./kontrol-esit.js?v=95','./uygkapat-esit.js?v=95','./kaza-esit.js?v=95','./fark-esit.js?v=95','./esitle.js?v=95','./teksen-esit.js?v=95','./karne.js?v=95','./planal.js?v=95','./program.js?v=95','./hazirlik.js?v=95','./egitimicerik.js?v=95','./merkez.js?v=95','./sihirbaz.js?v=95','./perioku.js?v=95','./periyodik.js?v=95','./belge.js?v=95','./akis.js?v=95','./uygulama.js?v=95'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=95','./yerlesim.json?v=95','./ekler/formmgz004.1.pdf?v=95','./ekler/formmgz004.4.pdf?v=95','./ekler/formmgz004.3.pdf?v=95','./ekler/formmgz006.3.pdf?v=95','./ekler/formek1-acil-ekip.pdf?v=95','./ekler/formrisk-ekip-atama.pdf?v=95','./vendor/pdf-lib.min.js?v=95','./vendor/fontkit.umd.min.js?v=95','./vendor/pdf.min.mjs?v=95','./vendor/pdf.worker.min.mjs?v=95','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
