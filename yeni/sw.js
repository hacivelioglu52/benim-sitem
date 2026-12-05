/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v76';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=76','./veri.js?v=76','./uygkapat.js?v=76','./kayit.js?v=76','./yedek.js?v=76','./personel.js?v=76','./teksen.js?v=76','./jszip.min.js?v=76','./rapor.js?v=76','./pdfindir.js?v=76','./evrak.js?v=76','./depo.js?v=76','./katilim.js?v=76','./sinav.js?v=76','./kaza.js?v=76','./degerlendirme.js?v=76','./koton.js?v=76','./plan.js?v=76','./teksenpdf.js?v=76','./eski.js?v=76','./teksen-logo.png','./ziyaret.js?v=76','./kontrol.js?v=76','./kontrol-esit.js?v=76','./uygkapat-esit.js?v=76','./kaza-esit.js?v=76','./fark-esit.js?v=76','./esitle.js?v=76','./teksen-esit.js?v=76','./karne.js?v=76','./planal.js?v=76','./program.js?v=76','./hazirlik.js?v=76','./uygulama.js?v=76'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=76','./yerlesim.json?v=76','./ekler/formmgz004.1.pdf?v=76','./ekler/formmgz004.4.pdf?v=76','./ekler/formmgz004.3.pdf?v=76','./ekler/formmgz006.3.pdf?v=76','./ekler/formek1-acil-ekip.pdf?v=76','./ekler/formrisk-ekip-atama.pdf?v=76','./vendor/pdf-lib.min.js?v=76','./vendor/fontkit.umd.min.js?v=76','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
