/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v49';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=49','./veri.js?v=49','./uygkapat.js?v=49','./kayit.js?v=49','./yedek.js?v=49','./personel.js?v=49','./teksen.js?v=49','./jszip.min.js?v=49','./rapor.js?v=49','./pdfindir.js?v=49','./evrak.js?v=49','./depo.js?v=49','./katilim.js?v=49','./sinav.js?v=49','./kaza.js?v=49','./plan.js?v=49','./eski.js?v=49','./teksen-logo.png','./ziyaret.js?v=49','./kontrol.js?v=49','./kontrol-esit.js?v=49','./uygkapat-esit.js?v=49','./kaza-esit.js?v=49','./esitle.js?v=49','./teksen-esit.js?v=49','./karne.js?v=49','./planal.js?v=49','./program.js?v=49','./hazirlik.js?v=49','./uygulama.js?v=49'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=49','./yerlesim.json?v=49','./ekler/formmgz004.1.pdf?v=49','./ekler/formmgz004.4.pdf?v=49','./ekler/formmgz004.3.pdf?v=49','./ekler/formmgz006.3.pdf?v=49','./teksenpdf.js?v=49','./vendor/pdf-lib.min.js?v=49','./vendor/fontkit.umd.min.js?v=49','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
