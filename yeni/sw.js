/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v46';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=46','./veri.js?v=46','./uygkapat.js?v=46','./kayit.js?v=46','./yedek.js?v=46','./personel.js?v=46','./teksen.js?v=46','./jszip.min.js?v=46','./rapor.js?v=46','./pdfindir.js?v=46','./evrak.js?v=46','./depo.js?v=46','./katilim.js?v=46','./sinav.js?v=46','./kaza.js?v=46','./plan.js?v=46','./teksen-logo.png','./ziyaret.js?v=46','./kontrol.js?v=46','./kontrol-esit.js?v=46','./uygkapat-esit.js?v=46','./kaza-esit.js?v=46','./esitle.js?v=46','./teksen-esit.js?v=46','./karne.js?v=46','./planal.js?v=46','./program.js?v=46','./hazirlik.js?v=46','./uygulama.js?v=46'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=46','./yerlesim.json?v=46','./ekler/formmgz004.1.pdf?v=46','./ekler/formmgz004.4.pdf?v=46','./ekler/formmgz004.3.pdf?v=46','./ekler/formmgz006.3.pdf?v=46','./teksenpdf.js?v=46','./vendor/pdf-lib.min.js?v=46','./vendor/fontkit.umd.min.js?v=46','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
