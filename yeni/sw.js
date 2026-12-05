/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v79';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=79','./veri.js?v=79','./uygkapat.js?v=79','./kayit.js?v=79','./yedek.js?v=79','./personel.js?v=79','./teksen.js?v=79','./jszip.min.js?v=79','./rapor.js?v=79','./pdfindir.js?v=79','./evrak.js?v=79','./depo.js?v=79','./katilim.js?v=79','./sinav.js?v=79','./kaza.js?v=79','./degerlendirme.js?v=79','./koton.js?v=79','./ortak.js?v=79','./plan.js?v=79','./teksenpdf.js?v=79','./eski.js?v=79','./teksen-logo.png','./ziyaret.js?v=79','./kontrol.js?v=79','./kontrol-esit.js?v=79','./uygkapat-esit.js?v=79','./kaza-esit.js?v=79','./fark-esit.js?v=79','./esitle.js?v=79','./teksen-esit.js?v=79','./karne.js?v=79','./planal.js?v=79','./program.js?v=79','./hazirlik.js?v=79','./periyodik.js?v=79','./akis.js?v=79','./uygulama.js?v=79'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=79','./yerlesim.json?v=79','./ekler/formmgz004.1.pdf?v=79','./ekler/formmgz004.4.pdf?v=79','./ekler/formmgz004.3.pdf?v=79','./ekler/formmgz006.3.pdf?v=79','./ekler/formek1-acil-ekip.pdf?v=79','./ekler/formrisk-ekip-atama.pdf?v=79','./vendor/pdf-lib.min.js?v=79','./vendor/fontkit.umd.min.js?v=79','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
