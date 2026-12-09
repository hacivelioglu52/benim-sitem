/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v125';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=125','./veri.js?v=125','./uygkapat.js?v=125','./kayit.js?v=125','./yedek.js?v=125','./personel.js?v=125','./teksen.js?v=125','./jszip.min.js?v=125','./rapor.js?v=125','./pdfindir.js?v=125','./evrak.js?v=125','./depo.js?v=125','./katilim.js?v=125','./sinav.js?v=125','./kaza.js?v=125','./degerlendirme.js?v=125','./koton.js?v=125','./ortak.js?v=125','./plan.js?v=125','./teksenpdf.js?v=125','./eski.js?v=125','./teksen-logo.png','./ziyaret.js?v=125','./kontrol.js?v=125','./kontrol-esit.js?v=125','./uygkapat-esit.js?v=125','./kaza-esit.js?v=125','./fark-esit.js?v=125','./esitle.js?v=125','./teksen-esit.js?v=125','./karne.js?v=125','./planal.js?v=125','./program.js?v=125','./hazirlik.js?v=125','./egitimicerik.js?v=125','./evrakoku.js?v=125','./foto.js?v=125','./siklik.js?v=125','./merkez.js?v=125','./sihirbaz.js?v=125','./perioku.js?v=125','./periyodik.js?v=125','./belge.js?v=125','./akis.js?v=125','./uygulama.js?v=125'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=125','./yerlesim.json?v=125','./ekler/formmgz004.1.pdf?v=125','./ekler/formmgz004.4.pdf?v=125','./ekler/formmgz004.3.pdf?v=125','./ekler/formmgz006.3.pdf?v=125','./ekler/formek1-acil-ekip.pdf?v=125','./ekler/formrisk-ekip-atama.pdf?v=125','./vendor/pdf-lib.min.js?v=125','./vendor/fontkit.umd.min.js?v=125','./vendor/pdf.min.mjs?v=125','./vendor/pdf.worker.min.mjs?v=125','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
