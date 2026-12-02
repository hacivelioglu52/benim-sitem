/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v35';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=35','./veri.js?v=35','./uygkapat.js?v=35','./kayit.js?v=35','./yedek.js?v=35','./personel.js?v=35','./teksen.js?v=35','./jszip.min.js?v=35','./rapor.js?v=35','./pdfindir.js?v=35','./evrak.js?v=35','./depo.js?v=35','./katilim.js?v=35','./teksen-logo.png','./ziyaret.js?v=35','./kontrol.js?v=35','./kontrol-esit.js?v=35','./uygkapat-esit.js?v=35','./esitle.js?v=35','./teksen-esit.js?v=35','./karne.js?v=35','./planal.js?v=35','./program.js?v=35','./hazirlik.js?v=35','./uygulama.js?v=35'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=35','./yerlesim.json?v=35','./teksenpdf.js?v=35','./vendor/pdf-lib.min.js?v=35','./vendor/fontkit.umd.min.js?v=35','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
