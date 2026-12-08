/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v99';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=99','./veri.js?v=99','./uygkapat.js?v=99','./kayit.js?v=99','./yedek.js?v=99','./personel.js?v=99','./teksen.js?v=99','./jszip.min.js?v=99','./rapor.js?v=99','./pdfindir.js?v=99','./evrak.js?v=99','./depo.js?v=99','./katilim.js?v=99','./sinav.js?v=99','./kaza.js?v=99','./degerlendirme.js?v=99','./koton.js?v=99','./ortak.js?v=99','./plan.js?v=99','./teksenpdf.js?v=99','./eski.js?v=99','./teksen-logo.png','./ziyaret.js?v=99','./kontrol.js?v=99','./kontrol-esit.js?v=99','./uygkapat-esit.js?v=99','./kaza-esit.js?v=99','./fark-esit.js?v=99','./esitle.js?v=99','./teksen-esit.js?v=99','./karne.js?v=99','./planal.js?v=99','./program.js?v=99','./hazirlik.js?v=99','./egitimicerik.js?v=99','./evrakoku.js?v=99','./merkez.js?v=99','./sihirbaz.js?v=99','./perioku.js?v=99','./periyodik.js?v=99','./belge.js?v=99','./akis.js?v=99','./uygulama.js?v=99'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=99','./yerlesim.json?v=99','./ekler/formmgz004.1.pdf?v=99','./ekler/formmgz004.4.pdf?v=99','./ekler/formmgz004.3.pdf?v=99','./ekler/formmgz006.3.pdf?v=99','./ekler/formek1-acil-ekip.pdf?v=99','./ekler/formrisk-ekip-atama.pdf?v=99','./vendor/pdf-lib.min.js?v=99','./vendor/fontkit.umd.min.js?v=99','./vendor/pdf.min.mjs?v=99','./vendor/pdf.worker.min.mjs?v=99','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
