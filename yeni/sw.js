/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v57';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=57','./veri.js?v=57','./uygkapat.js?v=57','./kayit.js?v=57','./yedek.js?v=57','./personel.js?v=57','./teksen.js?v=57','./jszip.min.js?v=57','./rapor.js?v=57','./pdfindir.js?v=57','./evrak.js?v=57','./depo.js?v=57','./katilim.js?v=57','./sinav.js?v=57','./kaza.js?v=57','./plan.js?v=57','./teksenpdf.js?v=57','./eski.js?v=57','./teksen-logo.png','./ziyaret.js?v=57','./kontrol.js?v=57','./kontrol-esit.js?v=57','./uygkapat-esit.js?v=57','./kaza-esit.js?v=57','./esitle.js?v=57','./teksen-esit.js?v=57','./karne.js?v=57','./planal.js?v=57','./program.js?v=57','./hazirlik.js?v=57','./uygulama.js?v=57'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=57','./yerlesim.json?v=57','./ekler/formmgz004.1.pdf?v=57','./ekler/formmgz004.4.pdf?v=57','./ekler/formmgz004.3.pdf?v=57','./ekler/formmgz006.3.pdf?v=57','./vendor/pdf-lib.min.js?v=57','./vendor/fontkit.umd.min.js?v=57','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
