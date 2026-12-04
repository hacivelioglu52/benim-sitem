/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v70';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=70','./veri.js?v=70','./uygkapat.js?v=70','./kayit.js?v=70','./yedek.js?v=70','./personel.js?v=70','./teksen.js?v=70','./jszip.min.js?v=70','./rapor.js?v=70','./pdfindir.js?v=70','./evrak.js?v=70','./depo.js?v=70','./katilim.js?v=70','./sinav.js?v=70','./kaza.js?v=70','./plan.js?v=70','./teksenpdf.js?v=70','./eski.js?v=70','./teksen-logo.png','./ziyaret.js?v=70','./kontrol.js?v=70','./kontrol-esit.js?v=70','./uygkapat-esit.js?v=70','./kaza-esit.js?v=70','./fark-esit.js?v=70','./esitle.js?v=70','./teksen-esit.js?v=70','./karne.js?v=70','./planal.js?v=70','./program.js?v=70','./hazirlik.js?v=70','./uygulama.js?v=70'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=70','./yerlesim.json?v=70','./ekler/formmgz004.1.pdf?v=70','./ekler/formmgz004.4.pdf?v=70','./ekler/formmgz004.3.pdf?v=70','./ekler/formmgz006.3.pdf?v=70','./ekler/formek1-acil-ekip.pdf?v=70','./ekler/formrisk-ekip-atama.pdf?v=70','./vendor/pdf-lib.min.js?v=70','./vendor/fontkit.umd.min.js?v=70','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
