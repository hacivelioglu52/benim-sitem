/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v150';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=150','./veri.js?v=150','./uygkapat.js?v=150','./kayit.js?v=150','./yedek.js?v=150','./personel.js?v=150','./teksen.js?v=150','./jszip.min.js?v=150','./rapor.js?v=150','./pdfindir.js?v=150','./evrak.js?v=150','./depo.js?v=150','./katilim.js?v=150','./sinav.js?v=150','./kaza.js?v=150','./risk.js?v=150','./acildurum.js?v=150','./fotoper.js?v=150','./sertifika.js?v=150','./degerlendirme.js?v=150','./koton.js?v=150','./ortak.js?v=150','./plan.js?v=150','./teksenpdf.js?v=150','./eski.js?v=150','./teksen-logo.png','./ziyaret.js?v=150','./kontrol.js?v=150','./kontrol-esit.js?v=150','./uygkapat-esit.js?v=150','./kaza-esit.js?v=150','./fark-esit.js?v=150','./esitle.js?v=150','./teksen-esit.js?v=150','./karne.js?v=150','./planal.js?v=150','./program.js?v=150','./hazirlik.js?v=150','./egitimicerik.js?v=150','./evrakoku.js?v=150','./foto.js?v=150','./siklik.js?v=150','./merkez.js?v=150','./sihirbaz.js?v=150','./perioku.js?v=150','./periyodik.js?v=150','./belge.js?v=150','./akis.js?v=150','./uygulama.js?v=150'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=150','./yerlesim.json?v=150','./ekler/formmgz004.1.pdf?v=150','./ekler/formmgz004.4.pdf?v=150','./ekler/formmgz004.3.pdf?v=150','./ekler/formmgz006.3.pdf?v=150','./ekler/formek1-acil-ekip.pdf?v=150','./ekler/formrisk-ekip-atama.pdf?v=150','./vendor/pdf-lib.min.js?v=150','./vendor/fontkit.umd.min.js?v=150','./vendor/pdf.min.mjs?v=150','./vendor/pdf.worker.min.mjs?v=150','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
