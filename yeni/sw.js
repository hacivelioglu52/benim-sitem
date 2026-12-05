/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v77';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=77','./veri.js?v=77','./uygkapat.js?v=77','./kayit.js?v=77','./yedek.js?v=77','./personel.js?v=77','./teksen.js?v=77','./jszip.min.js?v=77','./rapor.js?v=77','./pdfindir.js?v=77','./evrak.js?v=77','./depo.js?v=77','./katilim.js?v=77','./sinav.js?v=77','./kaza.js?v=77','./degerlendirme.js?v=77','./koton.js?v=77','./plan.js?v=77','./teksenpdf.js?v=77','./eski.js?v=77','./teksen-logo.png','./ziyaret.js?v=77','./kontrol.js?v=77','./kontrol-esit.js?v=77','./uygkapat-esit.js?v=77','./kaza-esit.js?v=77','./fark-esit.js?v=77','./esitle.js?v=77','./teksen-esit.js?v=77','./karne.js?v=77','./planal.js?v=77','./program.js?v=77','./hazirlik.js?v=77','./uygulama.js?v=77'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=77','./yerlesim.json?v=77','./ekler/formmgz004.1.pdf?v=77','./ekler/formmgz004.4.pdf?v=77','./ekler/formmgz004.3.pdf?v=77','./ekler/formmgz006.3.pdf?v=77','./ekler/formek1-acil-ekip.pdf?v=77','./ekler/formrisk-ekip-atama.pdf?v=77','./vendor/pdf-lib.min.js?v=77','./vendor/fontkit.umd.min.js?v=77','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
