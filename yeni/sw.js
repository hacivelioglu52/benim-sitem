/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v60';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=60','./veri.js?v=60','./uygkapat.js?v=60','./kayit.js?v=60','./yedek.js?v=60','./personel.js?v=60','./teksen.js?v=60','./jszip.min.js?v=60','./rapor.js?v=60','./pdfindir.js?v=60','./evrak.js?v=60','./depo.js?v=60','./katilim.js?v=60','./sinav.js?v=60','./kaza.js?v=60','./plan.js?v=60','./teksenpdf.js?v=60','./eski.js?v=60','./teksen-logo.png','./ziyaret.js?v=60','./kontrol.js?v=60','./kontrol-esit.js?v=60','./uygkapat-esit.js?v=60','./kaza-esit.js?v=60','./esitle.js?v=60','./teksen-esit.js?v=60','./karne.js?v=60','./planal.js?v=60','./program.js?v=60','./hazirlik.js?v=60','./uygulama.js?v=60'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=60','./yerlesim.json?v=60','./ekler/formmgz004.1.pdf?v=60','./ekler/formmgz004.4.pdf?v=60','./ekler/formmgz004.3.pdf?v=60','./ekler/formmgz006.3.pdf?v=60','./vendor/pdf-lib.min.js?v=60','./vendor/fontkit.umd.min.js?v=60','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
