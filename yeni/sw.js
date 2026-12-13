/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v174';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=174','./veri.js?v=174','./uygkapat.js?v=174','./kayit.js?v=174','./yedek.js?v=174','./personel.js?v=174','./teksen.js?v=174','./jszip.min.js?v=174','./rapor.js?v=174','./pdfindir.js?v=174','./evrak.js?v=174','./depo.js?v=174','./katilim.js?v=174','./sinav.js?v=174','./kaza.js?v=174','./risk.js?v=174','./acildurum.js?v=174','./fotoper.js?v=174','./sertifika.js?v=174','./personelevrak.js?v=174','./evraktakim.js?v=174','./hazirla.js?v=174','./degerlendirme.js?v=174','./yillik.js?v=174','./koton.js?v=174','./ortak.js?v=174','./plan.js?v=174','./teksenpdf.js?v=174','./eski.js?v=174','./teksen-logo.png','./ziyaret.js?v=174','./kontrol.js?v=174','./kontrol-esit.js?v=174','./uygkapat-esit.js?v=174','./kaza-esit.js?v=174','./fark-esit.js?v=174','./esitle.js?v=174','./teksen-esit.js?v=174','./karne.js?v=174','./planal.js?v=174','./program.js?v=174','./hazirlik.js?v=174','./egitimicerik.js?v=174','./evrakoku.js?v=174','./foto.js?v=174','./siklik.js?v=174','./merkez.js?v=174','./sihirbaz.js?v=174','./perioku.js?v=174','./periyodik.js?v=174','./belge.js?v=174','./akis.js?v=174','./uygulama.js?v=174'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=174','./yerlesim.json?v=174','./ekler/formmgz004.1.pdf?v=174','./ekler/formmgz004.4.pdf?v=174','./ekler/formmgz004.3.pdf?v=174','./ekler/formmgz006.3.pdf?v=174','./ekler/formek1-acil-ekip.pdf?v=174','./ekler/formrisk-ekip-atama.pdf?v=174','./vendor/pdf-lib.min.js?v=174','./vendor/fontkit.umd.min.js?v=174','./vendor/pdf.min.mjs?v=174','./vendor/pdf.worker.min.mjs?v=174','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
