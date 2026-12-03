/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v52';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=52','./veri.js?v=52','./uygkapat.js?v=52','./kayit.js?v=52','./yedek.js?v=52','./personel.js?v=52','./teksen.js?v=52','./jszip.min.js?v=52','./rapor.js?v=52','./pdfindir.js?v=52','./evrak.js?v=52','./depo.js?v=52','./katilim.js?v=52','./sinav.js?v=52','./kaza.js?v=52','./plan.js?v=52','./eski.js?v=52','./teksen-logo.png','./ziyaret.js?v=52','./kontrol.js?v=52','./kontrol-esit.js?v=52','./uygkapat-esit.js?v=52','./kaza-esit.js?v=52','./esitle.js?v=52','./teksen-esit.js?v=52','./karne.js?v=52','./planal.js?v=52','./program.js?v=52','./hazirlik.js?v=52','./uygulama.js?v=52'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=52','./yerlesim.json?v=52','./ekler/formmgz004.1.pdf?v=52','./ekler/formmgz004.4.pdf?v=52','./ekler/formmgz004.3.pdf?v=52','./ekler/formmgz006.3.pdf?v=52','./teksenpdf.js?v=52','./vendor/pdf-lib.min.js?v=52','./vendor/fontkit.umd.min.js?v=52','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
