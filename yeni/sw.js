/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v128';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=128','./veri.js?v=128','./uygkapat.js?v=128','./kayit.js?v=128','./yedek.js?v=128','./personel.js?v=128','./teksen.js?v=128','./jszip.min.js?v=128','./rapor.js?v=128','./pdfindir.js?v=128','./evrak.js?v=128','./depo.js?v=128','./katilim.js?v=128','./sinav.js?v=128','./kaza.js?v=128','./degerlendirme.js?v=128','./koton.js?v=128','./ortak.js?v=128','./plan.js?v=128','./teksenpdf.js?v=128','./eski.js?v=128','./teksen-logo.png','./ziyaret.js?v=128','./kontrol.js?v=128','./kontrol-esit.js?v=128','./uygkapat-esit.js?v=128','./kaza-esit.js?v=128','./fark-esit.js?v=128','./esitle.js?v=128','./teksen-esit.js?v=128','./karne.js?v=128','./planal.js?v=128','./program.js?v=128','./hazirlik.js?v=128','./egitimicerik.js?v=128','./evrakoku.js?v=128','./foto.js?v=128','./siklik.js?v=128','./merkez.js?v=128','./sihirbaz.js?v=128','./perioku.js?v=128','./periyodik.js?v=128','./belge.js?v=128','./akis.js?v=128','./uygulama.js?v=128'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=128','./yerlesim.json?v=128','./ekler/formmgz004.1.pdf?v=128','./ekler/formmgz004.4.pdf?v=128','./ekler/formmgz004.3.pdf?v=128','./ekler/formmgz006.3.pdf?v=128','./ekler/formek1-acil-ekip.pdf?v=128','./ekler/formrisk-ekip-atama.pdf?v=128','./vendor/pdf-lib.min.js?v=128','./vendor/fontkit.umd.min.js?v=128','./vendor/pdf.min.mjs?v=128','./vendor/pdf.worker.min.mjs?v=128','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
