/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v43';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=43','./veri.js?v=43','./uygkapat.js?v=43','./kayit.js?v=43','./yedek.js?v=43','./personel.js?v=43','./teksen.js?v=43','./jszip.min.js?v=43','./rapor.js?v=43','./pdfindir.js?v=43','./evrak.js?v=43','./depo.js?v=43','./katilim.js?v=43','./sinav.js?v=43','./teksen-logo.png','./ziyaret.js?v=43','./kontrol.js?v=43','./kontrol-esit.js?v=43','./uygkapat-esit.js?v=43','./esitle.js?v=43','./teksen-esit.js?v=43','./karne.js?v=43','./planal.js?v=43','./program.js?v=43','./hazirlik.js?v=43','./uygulama.js?v=43'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=43','./yerlesim.json?v=43','./ekler/formmgz004.1.pdf?v=43','./ekler/formmgz004.4.pdf?v=43','./ekler/formmgz004.3.pdf?v=43','./ekler/formmgz006.3.pdf?v=43','./teksenpdf.js?v=43','./vendor/pdf-lib.min.js?v=43','./vendor/fontkit.umd.min.js?v=43','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
