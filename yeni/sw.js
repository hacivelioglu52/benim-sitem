/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v71';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=71','./veri.js?v=71','./uygkapat.js?v=71','./kayit.js?v=71','./yedek.js?v=71','./personel.js?v=71','./teksen.js?v=71','./jszip.min.js?v=71','./rapor.js?v=71','./pdfindir.js?v=71','./evrak.js?v=71','./depo.js?v=71','./katilim.js?v=71','./sinav.js?v=71','./kaza.js?v=71','./plan.js?v=71','./teksenpdf.js?v=71','./eski.js?v=71','./teksen-logo.png','./ziyaret.js?v=71','./kontrol.js?v=71','./kontrol-esit.js?v=71','./uygkapat-esit.js?v=71','./kaza-esit.js?v=71','./fark-esit.js?v=71','./esitle.js?v=71','./teksen-esit.js?v=71','./karne.js?v=71','./planal.js?v=71','./program.js?v=71','./hazirlik.js?v=71','./uygulama.js?v=71'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=71','./yerlesim.json?v=71','./ekler/formmgz004.1.pdf?v=71','./ekler/formmgz004.4.pdf?v=71','./ekler/formmgz004.3.pdf?v=71','./ekler/formmgz006.3.pdf?v=71','./ekler/formek1-acil-ekip.pdf?v=71','./ekler/formrisk-ekip-atama.pdf?v=71','./vendor/pdf-lib.min.js?v=71','./vendor/fontkit.umd.min.js?v=71','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
