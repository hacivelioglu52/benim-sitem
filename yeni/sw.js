/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v39';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=39','./veri.js?v=39','./uygkapat.js?v=39','./kayit.js?v=39','./yedek.js?v=39','./personel.js?v=39','./teksen.js?v=39','./jszip.min.js?v=39','./rapor.js?v=39','./pdfindir.js?v=39','./evrak.js?v=39','./depo.js?v=39','./katilim.js?v=39','./teksen-logo.png','./ziyaret.js?v=39','./kontrol.js?v=39','./kontrol-esit.js?v=39','./uygkapat-esit.js?v=39','./esitle.js?v=39','./teksen-esit.js?v=39','./karne.js?v=39','./planal.js?v=39','./program.js?v=39','./hazirlik.js?v=39','./uygulama.js?v=39'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=39','./yerlesim.json?v=39','./teksenpdf.js?v=39','./vendor/pdf-lib.min.js?v=39','./vendor/fontkit.umd.min.js?v=39','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
