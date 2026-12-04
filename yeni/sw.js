/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v69';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=69','./veri.js?v=69','./uygkapat.js?v=69','./kayit.js?v=69','./yedek.js?v=69','./personel.js?v=69','./teksen.js?v=69','./jszip.min.js?v=69','./rapor.js?v=69','./pdfindir.js?v=69','./evrak.js?v=69','./depo.js?v=69','./katilim.js?v=69','./sinav.js?v=69','./kaza.js?v=69','./plan.js?v=69','./teksenpdf.js?v=69','./eski.js?v=69','./teksen-logo.png','./ziyaret.js?v=69','./kontrol.js?v=69','./kontrol-esit.js?v=69','./uygkapat-esit.js?v=69','./kaza-esit.js?v=69','./fark-esit.js?v=69','./esitle.js?v=69','./teksen-esit.js?v=69','./karne.js?v=69','./planal.js?v=69','./program.js?v=69','./hazirlik.js?v=69','./uygulama.js?v=69'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=69','./yerlesim.json?v=69','./ekler/formmgz004.1.pdf?v=69','./ekler/formmgz004.4.pdf?v=69','./ekler/formmgz004.3.pdf?v=69','./ekler/formmgz006.3.pdf?v=69','./ekler/formek1-acil-ekip.pdf?v=69','./ekler/formrisk-ekip-atama.pdf?v=69','./vendor/pdf-lib.min.js?v=69','./vendor/fontkit.umd.min.js?v=69','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
