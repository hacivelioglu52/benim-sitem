/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v61';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=61','./veri.js?v=61','./uygkapat.js?v=61','./kayit.js?v=61','./yedek.js?v=61','./personel.js?v=61','./teksen.js?v=61','./jszip.min.js?v=61','./rapor.js?v=61','./pdfindir.js?v=61','./evrak.js?v=61','./depo.js?v=61','./katilim.js?v=61','./sinav.js?v=61','./kaza.js?v=61','./plan.js?v=61','./teksenpdf.js?v=61','./eski.js?v=61','./teksen-logo.png','./ziyaret.js?v=61','./kontrol.js?v=61','./kontrol-esit.js?v=61','./uygkapat-esit.js?v=61','./kaza-esit.js?v=61','./esitle.js?v=61','./teksen-esit.js?v=61','./karne.js?v=61','./planal.js?v=61','./program.js?v=61','./hazirlik.js?v=61','./uygulama.js?v=61'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=61','./yerlesim.json?v=61','./ekler/formmgz004.1.pdf?v=61','./ekler/formmgz004.4.pdf?v=61','./ekler/formmgz004.3.pdf?v=61','./ekler/formmgz006.3.pdf?v=61','./vendor/pdf-lib.min.js?v=61','./vendor/fontkit.umd.min.js?v=61','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
