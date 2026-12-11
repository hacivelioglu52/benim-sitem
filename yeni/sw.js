/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v160';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=160','./veri.js?v=160','./uygkapat.js?v=160','./kayit.js?v=160','./yedek.js?v=160','./personel.js?v=160','./teksen.js?v=160','./jszip.min.js?v=160','./rapor.js?v=160','./pdfindir.js?v=160','./evrak.js?v=160','./depo.js?v=160','./katilim.js?v=160','./sinav.js?v=160','./kaza.js?v=160','./risk.js?v=160','./acildurum.js?v=160','./fotoper.js?v=160','./sertifika.js?v=160','./personelevrak.js?v=160','./evraktakim.js?v=160','./hazirla.js?v=160','./degerlendirme.js?v=160','./koton.js?v=160','./ortak.js?v=160','./plan.js?v=160','./teksenpdf.js?v=160','./eski.js?v=160','./teksen-logo.png','./ziyaret.js?v=160','./kontrol.js?v=160','./kontrol-esit.js?v=160','./uygkapat-esit.js?v=160','./kaza-esit.js?v=160','./fark-esit.js?v=160','./esitle.js?v=160','./teksen-esit.js?v=160','./karne.js?v=160','./planal.js?v=160','./program.js?v=160','./hazirlik.js?v=160','./egitimicerik.js?v=160','./evrakoku.js?v=160','./foto.js?v=160','./siklik.js?v=160','./merkez.js?v=160','./sihirbaz.js?v=160','./perioku.js?v=160','./periyodik.js?v=160','./belge.js?v=160','./akis.js?v=160','./uygulama.js?v=160'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=160','./yerlesim.json?v=160','./ekler/formmgz004.1.pdf?v=160','./ekler/formmgz004.4.pdf?v=160','./ekler/formmgz004.3.pdf?v=160','./ekler/formmgz006.3.pdf?v=160','./ekler/formek1-acil-ekip.pdf?v=160','./ekler/formrisk-ekip-atama.pdf?v=160','./vendor/pdf-lib.min.js?v=160','./vendor/fontkit.umd.min.js?v=160','./vendor/pdf.min.mjs?v=160','./vendor/pdf.worker.min.mjs?v=160','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
