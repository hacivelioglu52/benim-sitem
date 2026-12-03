/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v50';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=50','./veri.js?v=50','./uygkapat.js?v=50','./kayit.js?v=50','./yedek.js?v=50','./personel.js?v=50','./teksen.js?v=50','./jszip.min.js?v=50','./rapor.js?v=50','./pdfindir.js?v=50','./evrak.js?v=50','./depo.js?v=50','./katilim.js?v=50','./sinav.js?v=50','./kaza.js?v=50','./plan.js?v=50','./eski.js?v=50','./teksen-logo.png','./ziyaret.js?v=50','./kontrol.js?v=50','./kontrol-esit.js?v=50','./uygkapat-esit.js?v=50','./kaza-esit.js?v=50','./esitle.js?v=50','./teksen-esit.js?v=50','./karne.js?v=50','./planal.js?v=50','./program.js?v=50','./hazirlik.js?v=50','./uygulama.js?v=50'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=50','./yerlesim.json?v=50','./ekler/formmgz004.1.pdf?v=50','./ekler/formmgz004.4.pdf?v=50','./ekler/formmgz004.3.pdf?v=50','./ekler/formmgz006.3.pdf?v=50','./teksenpdf.js?v=50','./vendor/pdf-lib.min.js?v=50','./vendor/fontkit.umd.min.js?v=50','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
