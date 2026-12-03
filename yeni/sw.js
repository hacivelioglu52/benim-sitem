/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v54';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=54','./veri.js?v=54','./uygkapat.js?v=54','./kayit.js?v=54','./yedek.js?v=54','./personel.js?v=54','./teksen.js?v=54','./jszip.min.js?v=54','./rapor.js?v=54','./pdfindir.js?v=54','./evrak.js?v=54','./depo.js?v=54','./katilim.js?v=54','./sinav.js?v=54','./kaza.js?v=54','./plan.js?v=54','./eski.js?v=54','./teksen-logo.png','./ziyaret.js?v=54','./kontrol.js?v=54','./kontrol-esit.js?v=54','./uygkapat-esit.js?v=54','./kaza-esit.js?v=54','./esitle.js?v=54','./teksen-esit.js?v=54','./karne.js?v=54','./planal.js?v=54','./program.js?v=54','./hazirlik.js?v=54','./uygulama.js?v=54'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=54','./yerlesim.json?v=54','./ekler/formmgz004.1.pdf?v=54','./ekler/formmgz004.4.pdf?v=54','./ekler/formmgz004.3.pdf?v=54','./ekler/formmgz006.3.pdf?v=54','./teksenpdf.js?v=54','./vendor/pdf-lib.min.js?v=54','./vendor/fontkit.umd.min.js?v=54','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
