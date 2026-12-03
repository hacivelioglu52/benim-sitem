/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v58';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=58','./veri.js?v=58','./uygkapat.js?v=58','./kayit.js?v=58','./yedek.js?v=58','./personel.js?v=58','./teksen.js?v=58','./jszip.min.js?v=58','./rapor.js?v=58','./pdfindir.js?v=58','./evrak.js?v=58','./depo.js?v=58','./katilim.js?v=58','./sinav.js?v=58','./kaza.js?v=58','./plan.js?v=58','./teksenpdf.js?v=58','./eski.js?v=58','./teksen-logo.png','./ziyaret.js?v=58','./kontrol.js?v=58','./kontrol-esit.js?v=58','./uygkapat-esit.js?v=58','./kaza-esit.js?v=58','./esitle.js?v=58','./teksen-esit.js?v=58','./karne.js?v=58','./planal.js?v=58','./program.js?v=58','./hazirlik.js?v=58','./uygulama.js?v=58'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=58','./yerlesim.json?v=58','./ekler/formmgz004.1.pdf?v=58','./ekler/formmgz004.4.pdf?v=58','./ekler/formmgz004.3.pdf?v=58','./ekler/formmgz006.3.pdf?v=58','./vendor/pdf-lib.min.js?v=58','./vendor/fontkit.umd.min.js?v=58','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
