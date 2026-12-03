/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v66';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=66','./veri.js?v=66','./uygkapat.js?v=66','./kayit.js?v=66','./yedek.js?v=66','./personel.js?v=66','./teksen.js?v=66','./jszip.min.js?v=66','./rapor.js?v=66','./pdfindir.js?v=66','./evrak.js?v=66','./depo.js?v=66','./katilim.js?v=66','./sinav.js?v=66','./kaza.js?v=66','./plan.js?v=66','./teksenpdf.js?v=66','./eski.js?v=66','./teksen-logo.png','./ziyaret.js?v=66','./kontrol.js?v=66','./kontrol-esit.js?v=66','./uygkapat-esit.js?v=66','./kaza-esit.js?v=66','./fark-esit.js?v=66','./esitle.js?v=66','./teksen-esit.js?v=66','./karne.js?v=66','./planal.js?v=66','./program.js?v=66','./hazirlik.js?v=66','./uygulama.js?v=66'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=66','./yerlesim.json?v=66','./ekler/formmgz004.1.pdf?v=66','./ekler/formmgz004.4.pdf?v=66','./ekler/formmgz004.3.pdf?v=66','./ekler/formmgz006.3.pdf?v=66','./ekler/formek1-acil-ekip.pdf?v=66','./ekler/formrisk-ekip-atama.pdf?v=66','./vendor/pdf-lib.min.js?v=66','./vendor/fontkit.umd.min.js?v=66','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
