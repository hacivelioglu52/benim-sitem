/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v78';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=78','./veri.js?v=78','./uygkapat.js?v=78','./kayit.js?v=78','./yedek.js?v=78','./personel.js?v=78','./teksen.js?v=78','./jszip.min.js?v=78','./rapor.js?v=78','./pdfindir.js?v=78','./evrak.js?v=78','./depo.js?v=78','./katilim.js?v=78','./sinav.js?v=78','./kaza.js?v=78','./degerlendirme.js?v=78','./koton.js?v=78','./ortak.js?v=78','./plan.js?v=78','./teksenpdf.js?v=78','./eski.js?v=78','./teksen-logo.png','./ziyaret.js?v=78','./kontrol.js?v=78','./kontrol-esit.js?v=78','./uygkapat-esit.js?v=78','./kaza-esit.js?v=78','./fark-esit.js?v=78','./esitle.js?v=78','./teksen-esit.js?v=78','./karne.js?v=78','./planal.js?v=78','./program.js?v=78','./hazirlik.js?v=78','./uygulama.js?v=78'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=78','./yerlesim.json?v=78','./ekler/formmgz004.1.pdf?v=78','./ekler/formmgz004.4.pdf?v=78','./ekler/formmgz004.3.pdf?v=78','./ekler/formmgz006.3.pdf?v=78','./ekler/formek1-acil-ekip.pdf?v=78','./ekler/formrisk-ekip-atama.pdf?v=78','./vendor/pdf-lib.min.js?v=78','./vendor/fontkit.umd.min.js?v=78','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
