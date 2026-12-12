/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v165';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=165','./veri.js?v=165','./uygkapat.js?v=165','./kayit.js?v=165','./yedek.js?v=165','./personel.js?v=165','./teksen.js?v=165','./jszip.min.js?v=165','./rapor.js?v=165','./pdfindir.js?v=165','./evrak.js?v=165','./depo.js?v=165','./katilim.js?v=165','./sinav.js?v=165','./kaza.js?v=165','./risk.js?v=165','./acildurum.js?v=165','./fotoper.js?v=165','./sertifika.js?v=165','./personelevrak.js?v=165','./evraktakim.js?v=165','./hazirla.js?v=165','./degerlendirme.js?v=165','./yillik.js?v=165','./koton.js?v=165','./ortak.js?v=165','./plan.js?v=165','./teksenpdf.js?v=165','./eski.js?v=165','./teksen-logo.png','./ziyaret.js?v=165','./kontrol.js?v=165','./kontrol-esit.js?v=165','./uygkapat-esit.js?v=165','./kaza-esit.js?v=165','./fark-esit.js?v=165','./esitle.js?v=165','./teksen-esit.js?v=165','./karne.js?v=165','./planal.js?v=165','./program.js?v=165','./hazirlik.js?v=165','./egitimicerik.js?v=165','./evrakoku.js?v=165','./foto.js?v=165','./siklik.js?v=165','./merkez.js?v=165','./sihirbaz.js?v=165','./perioku.js?v=165','./periyodik.js?v=165','./belge.js?v=165','./akis.js?v=165','./uygulama.js?v=165'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=165','./yerlesim.json?v=165','./ekler/formmgz004.1.pdf?v=165','./ekler/formmgz004.4.pdf?v=165','./ekler/formmgz004.3.pdf?v=165','./ekler/formmgz006.3.pdf?v=165','./ekler/formek1-acil-ekip.pdf?v=165','./ekler/formrisk-ekip-atama.pdf?v=165','./vendor/pdf-lib.min.js?v=165','./vendor/fontkit.umd.min.js?v=165','./vendor/pdf.min.mjs?v=165','./vendor/pdf.worker.min.mjs?v=165','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
