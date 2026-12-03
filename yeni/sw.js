/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v55';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=55','./veri.js?v=55','./uygkapat.js?v=55','./kayit.js?v=55','./yedek.js?v=55','./personel.js?v=55','./teksen.js?v=55','./jszip.min.js?v=55','./rapor.js?v=55','./pdfindir.js?v=55','./evrak.js?v=55','./depo.js?v=55','./katilim.js?v=55','./sinav.js?v=55','./kaza.js?v=55','./plan.js?v=55','./eski.js?v=55','./teksen-logo.png','./ziyaret.js?v=55','./kontrol.js?v=55','./kontrol-esit.js?v=55','./uygkapat-esit.js?v=55','./kaza-esit.js?v=55','./esitle.js?v=55','./teksen-esit.js?v=55','./karne.js?v=55','./planal.js?v=55','./program.js?v=55','./hazirlik.js?v=55','./uygulama.js?v=55'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=55','./yerlesim.json?v=55','./ekler/formmgz004.1.pdf?v=55','./ekler/formmgz004.4.pdf?v=55','./ekler/formmgz004.3.pdf?v=55','./ekler/formmgz006.3.pdf?v=55','./teksenpdf.js?v=55','./vendor/pdf-lib.min.js?v=55','./vendor/fontkit.umd.min.js?v=55','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
