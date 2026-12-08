/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v106';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=106','./veri.js?v=106','./uygkapat.js?v=106','./kayit.js?v=106','./yedek.js?v=106','./personel.js?v=106','./teksen.js?v=106','./jszip.min.js?v=106','./rapor.js?v=106','./pdfindir.js?v=106','./evrak.js?v=106','./depo.js?v=106','./katilim.js?v=106','./sinav.js?v=106','./kaza.js?v=106','./degerlendirme.js?v=106','./koton.js?v=106','./ortak.js?v=106','./plan.js?v=106','./teksenpdf.js?v=106','./eski.js?v=106','./teksen-logo.png','./ziyaret.js?v=106','./kontrol.js?v=106','./kontrol-esit.js?v=106','./uygkapat-esit.js?v=106','./kaza-esit.js?v=106','./fark-esit.js?v=106','./esitle.js?v=106','./teksen-esit.js?v=106','./karne.js?v=106','./planal.js?v=106','./program.js?v=106','./hazirlik.js?v=106','./egitimicerik.js?v=106','./evrakoku.js?v=106','./foto.js?v=106','./merkez.js?v=106','./sihirbaz.js?v=106','./perioku.js?v=106','./periyodik.js?v=106','./belge.js?v=106','./akis.js?v=106','./uygulama.js?v=106'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=106','./yerlesim.json?v=106','./ekler/formmgz004.1.pdf?v=106','./ekler/formmgz004.4.pdf?v=106','./ekler/formmgz004.3.pdf?v=106','./ekler/formmgz006.3.pdf?v=106','./ekler/formek1-acil-ekip.pdf?v=106','./ekler/formrisk-ekip-atama.pdf?v=106','./vendor/pdf-lib.min.js?v=106','./vendor/fontkit.umd.min.js?v=106','./vendor/pdf.min.mjs?v=106','./vendor/pdf.worker.min.mjs?v=106','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
