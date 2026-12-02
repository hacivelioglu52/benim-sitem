/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v47';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=47','./veri.js?v=47','./uygkapat.js?v=47','./kayit.js?v=47','./yedek.js?v=47','./personel.js?v=47','./teksen.js?v=47','./jszip.min.js?v=47','./rapor.js?v=47','./pdfindir.js?v=47','./evrak.js?v=47','./depo.js?v=47','./katilim.js?v=47','./sinav.js?v=47','./kaza.js?v=47','./plan.js?v=47','./teksen-logo.png','./ziyaret.js?v=47','./kontrol.js?v=47','./kontrol-esit.js?v=47','./uygkapat-esit.js?v=47','./kaza-esit.js?v=47','./esitle.js?v=47','./teksen-esit.js?v=47','./karne.js?v=47','./planal.js?v=47','./program.js?v=47','./hazirlik.js?v=47','./uygulama.js?v=47'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=47','./yerlesim.json?v=47','./ekler/formmgz004.1.pdf?v=47','./ekler/formmgz004.4.pdf?v=47','./ekler/formmgz004.3.pdf?v=47','./ekler/formmgz006.3.pdf?v=47','./teksenpdf.js?v=47','./vendor/pdf-lib.min.js?v=47','./vendor/fontkit.umd.min.js?v=47','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
