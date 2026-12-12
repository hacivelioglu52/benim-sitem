/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v161';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=161','./veri.js?v=161','./uygkapat.js?v=161','./kayit.js?v=161','./yedek.js?v=161','./personel.js?v=161','./teksen.js?v=161','./jszip.min.js?v=161','./rapor.js?v=161','./pdfindir.js?v=161','./evrak.js?v=161','./depo.js?v=161','./katilim.js?v=161','./sinav.js?v=161','./kaza.js?v=161','./risk.js?v=161','./acildurum.js?v=161','./fotoper.js?v=161','./sertifika.js?v=161','./personelevrak.js?v=161','./evraktakim.js?v=161','./hazirla.js?v=161','./degerlendirme.js?v=161','./yillik.js?v=161','./koton.js?v=161','./ortak.js?v=161','./plan.js?v=161','./teksenpdf.js?v=161','./eski.js?v=161','./teksen-logo.png','./ziyaret.js?v=161','./kontrol.js?v=161','./kontrol-esit.js?v=161','./uygkapat-esit.js?v=161','./kaza-esit.js?v=161','./fark-esit.js?v=161','./esitle.js?v=161','./teksen-esit.js?v=161','./karne.js?v=161','./planal.js?v=161','./program.js?v=161','./hazirlik.js?v=161','./egitimicerik.js?v=161','./evrakoku.js?v=161','./foto.js?v=161','./siklik.js?v=161','./merkez.js?v=161','./sihirbaz.js?v=161','./perioku.js?v=161','./periyodik.js?v=161','./belge.js?v=161','./akis.js?v=161','./uygulama.js?v=161'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=161','./yerlesim.json?v=161','./ekler/formmgz004.1.pdf?v=161','./ekler/formmgz004.4.pdf?v=161','./ekler/formmgz004.3.pdf?v=161','./ekler/formmgz006.3.pdf?v=161','./ekler/formek1-acil-ekip.pdf?v=161','./ekler/formrisk-ekip-atama.pdf?v=161','./vendor/pdf-lib.min.js?v=161','./vendor/fontkit.umd.min.js?v=161','./vendor/pdf.min.mjs?v=161','./vendor/pdf.worker.min.mjs?v=161','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
