/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v36';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=36','./veri.js?v=36','./uygkapat.js?v=36','./kayit.js?v=36','./yedek.js?v=36','./personel.js?v=36','./teksen.js?v=36','./jszip.min.js?v=36','./rapor.js?v=36','./pdfindir.js?v=36','./evrak.js?v=36','./depo.js?v=36','./katilim.js?v=36','./teksen-logo.png','./ziyaret.js?v=36','./kontrol.js?v=36','./kontrol-esit.js?v=36','./uygkapat-esit.js?v=36','./esitle.js?v=36','./teksen-esit.js?v=36','./karne.js?v=36','./planal.js?v=36','./program.js?v=36','./hazirlik.js?v=36','./uygulama.js?v=36'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=36','./yerlesim.json?v=36','./teksenpdf.js?v=36','./vendor/pdf-lib.min.js?v=36','./vendor/fontkit.umd.min.js?v=36','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
