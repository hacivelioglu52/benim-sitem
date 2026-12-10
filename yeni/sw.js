/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v141';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=141','./veri.js?v=141','./uygkapat.js?v=141','./kayit.js?v=141','./yedek.js?v=141','./personel.js?v=141','./teksen.js?v=141','./jszip.min.js?v=141','./rapor.js?v=141','./pdfindir.js?v=141','./evrak.js?v=141','./depo.js?v=141','./katilim.js?v=141','./sinav.js?v=141','./kaza.js?v=141','./risk.js?v=141','./acildurum.js?v=141','./fotoper.js?v=141','./degerlendirme.js?v=141','./koton.js?v=141','./ortak.js?v=141','./plan.js?v=141','./teksenpdf.js?v=141','./eski.js?v=141','./teksen-logo.png','./ziyaret.js?v=141','./kontrol.js?v=141','./kontrol-esit.js?v=141','./uygkapat-esit.js?v=141','./kaza-esit.js?v=141','./fark-esit.js?v=141','./esitle.js?v=141','./teksen-esit.js?v=141','./karne.js?v=141','./planal.js?v=141','./program.js?v=141','./hazirlik.js?v=141','./egitimicerik.js?v=141','./evrakoku.js?v=141','./foto.js?v=141','./siklik.js?v=141','./merkez.js?v=141','./sihirbaz.js?v=141','./perioku.js?v=141','./periyodik.js?v=141','./belge.js?v=141','./akis.js?v=141','./uygulama.js?v=141'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=141','./yerlesim.json?v=141','./ekler/formmgz004.1.pdf?v=141','./ekler/formmgz004.4.pdf?v=141','./ekler/formmgz004.3.pdf?v=141','./ekler/formmgz006.3.pdf?v=141','./ekler/formek1-acil-ekip.pdf?v=141','./ekler/formrisk-ekip-atama.pdf?v=141','./vendor/pdf-lib.min.js?v=141','./vendor/fontkit.umd.min.js?v=141','./vendor/pdf.min.mjs?v=141','./vendor/pdf.worker.min.mjs?v=141','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
