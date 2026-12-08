/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v115';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=115','./veri.js?v=115','./uygkapat.js?v=115','./kayit.js?v=115','./yedek.js?v=115','./personel.js?v=115','./teksen.js?v=115','./jszip.min.js?v=115','./rapor.js?v=115','./pdfindir.js?v=115','./evrak.js?v=115','./depo.js?v=115','./katilim.js?v=115','./sinav.js?v=115','./kaza.js?v=115','./degerlendirme.js?v=115','./koton.js?v=115','./ortak.js?v=115','./plan.js?v=115','./teksenpdf.js?v=115','./eski.js?v=115','./teksen-logo.png','./ziyaret.js?v=115','./kontrol.js?v=115','./kontrol-esit.js?v=115','./uygkapat-esit.js?v=115','./kaza-esit.js?v=115','./fark-esit.js?v=115','./esitle.js?v=115','./teksen-esit.js?v=115','./karne.js?v=115','./planal.js?v=115','./program.js?v=115','./hazirlik.js?v=115','./egitimicerik.js?v=115','./evrakoku.js?v=115','./foto.js?v=115','./siklik.js?v=115','./merkez.js?v=115','./sihirbaz.js?v=115','./perioku.js?v=115','./periyodik.js?v=115','./belge.js?v=115','./akis.js?v=115','./uygulama.js?v=115'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=115','./yerlesim.json?v=115','./ekler/formmgz004.1.pdf?v=115','./ekler/formmgz004.4.pdf?v=115','./ekler/formmgz004.3.pdf?v=115','./ekler/formmgz006.3.pdf?v=115','./ekler/formek1-acil-ekip.pdf?v=115','./ekler/formrisk-ekip-atama.pdf?v=115','./vendor/pdf-lib.min.js?v=115','./vendor/fontkit.umd.min.js?v=115','./vendor/pdf.min.mjs?v=115','./vendor/pdf.worker.min.mjs?v=115','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
