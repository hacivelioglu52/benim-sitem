/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v53';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=53','./veri.js?v=53','./uygkapat.js?v=53','./kayit.js?v=53','./yedek.js?v=53','./personel.js?v=53','./teksen.js?v=53','./jszip.min.js?v=53','./rapor.js?v=53','./pdfindir.js?v=53','./evrak.js?v=53','./depo.js?v=53','./katilim.js?v=53','./sinav.js?v=53','./kaza.js?v=53','./plan.js?v=53','./eski.js?v=53','./teksen-logo.png','./ziyaret.js?v=53','./kontrol.js?v=53','./kontrol-esit.js?v=53','./uygkapat-esit.js?v=53','./kaza-esit.js?v=53','./esitle.js?v=53','./teksen-esit.js?v=53','./karne.js?v=53','./planal.js?v=53','./program.js?v=53','./hazirlik.js?v=53','./uygulama.js?v=53'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=53','./yerlesim.json?v=53','./ekler/formmgz004.1.pdf?v=53','./ekler/formmgz004.4.pdf?v=53','./ekler/formmgz004.3.pdf?v=53','./ekler/formmgz006.3.pdf?v=53','./teksenpdf.js?v=53','./vendor/pdf-lib.min.js?v=53','./vendor/fontkit.umd.min.js?v=53','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
