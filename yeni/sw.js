/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v56';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=56','./veri.js?v=56','./uygkapat.js?v=56','./kayit.js?v=56','./yedek.js?v=56','./personel.js?v=56','./teksen.js?v=56','./jszip.min.js?v=56','./rapor.js?v=56','./pdfindir.js?v=56','./evrak.js?v=56','./depo.js?v=56','./katilim.js?v=56','./sinav.js?v=56','./kaza.js?v=56','./plan.js?v=56','./teksenpdf.js?v=56','./eski.js?v=56','./teksen-logo.png','./ziyaret.js?v=56','./kontrol.js?v=56','./kontrol-esit.js?v=56','./uygkapat-esit.js?v=56','./kaza-esit.js?v=56','./esitle.js?v=56','./teksen-esit.js?v=56','./karne.js?v=56','./planal.js?v=56','./program.js?v=56','./hazirlik.js?v=56','./uygulama.js?v=56'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=56','./yerlesim.json?v=56','./ekler/formmgz004.1.pdf?v=56','./ekler/formmgz004.4.pdf?v=56','./ekler/formmgz004.3.pdf?v=56','./ekler/formmgz006.3.pdf?v=56','./vendor/pdf-lib.min.js?v=56','./vendor/fontkit.umd.min.js?v=56','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
