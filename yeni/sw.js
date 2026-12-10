/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v133';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=133','./veri.js?v=133','./uygkapat.js?v=133','./kayit.js?v=133','./yedek.js?v=133','./personel.js?v=133','./teksen.js?v=133','./jszip.min.js?v=133','./rapor.js?v=133','./pdfindir.js?v=133','./evrak.js?v=133','./depo.js?v=133','./katilim.js?v=133','./sinav.js?v=133','./kaza.js?v=133','./risk.js?v=133','./acildurum.js?v=133','./fotoper.js?v=133','./degerlendirme.js?v=133','./koton.js?v=133','./ortak.js?v=133','./plan.js?v=133','./teksenpdf.js?v=133','./eski.js?v=133','./teksen-logo.png','./ziyaret.js?v=133','./kontrol.js?v=133','./kontrol-esit.js?v=133','./uygkapat-esit.js?v=133','./kaza-esit.js?v=133','./fark-esit.js?v=133','./esitle.js?v=133','./teksen-esit.js?v=133','./karne.js?v=133','./planal.js?v=133','./program.js?v=133','./hazirlik.js?v=133','./egitimicerik.js?v=133','./evrakoku.js?v=133','./foto.js?v=133','./siklik.js?v=133','./merkez.js?v=133','./sihirbaz.js?v=133','./perioku.js?v=133','./periyodik.js?v=133','./belge.js?v=133','./akis.js?v=133','./uygulama.js?v=133'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=133','./yerlesim.json?v=133','./ekler/formmgz004.1.pdf?v=133','./ekler/formmgz004.4.pdf?v=133','./ekler/formmgz004.3.pdf?v=133','./ekler/formmgz006.3.pdf?v=133','./ekler/formek1-acil-ekip.pdf?v=133','./ekler/formrisk-ekip-atama.pdf?v=133','./vendor/pdf-lib.min.js?v=133','./vendor/fontkit.umd.min.js?v=133','./vendor/pdf.min.mjs?v=133','./vendor/pdf.worker.min.mjs?v=133','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
