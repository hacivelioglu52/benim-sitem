/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v40';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=40','./veri.js?v=40','./uygkapat.js?v=40','./kayit.js?v=40','./yedek.js?v=40','./personel.js?v=40','./teksen.js?v=40','./jszip.min.js?v=40','./rapor.js?v=40','./pdfindir.js?v=40','./evrak.js?v=40','./depo.js?v=40','./katilim.js?v=40','./teksen-logo.png','./ziyaret.js?v=40','./kontrol.js?v=40','./kontrol-esit.js?v=40','./uygkapat-esit.js?v=40','./esitle.js?v=40','./teksen-esit.js?v=40','./karne.js?v=40','./planal.js?v=40','./program.js?v=40','./hazirlik.js?v=40','./uygulama.js?v=40'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=40','./yerlesim.json?v=40','./ekler/formmgz004.1.pdf?v=40','./ekler/formmgz004.4.pdf?v=40','./teksenpdf.js?v=40','./vendor/pdf-lib.min.js?v=40','./vendor/fontkit.umd.min.js?v=40','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
