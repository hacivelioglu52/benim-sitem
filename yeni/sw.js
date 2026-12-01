/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v32';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=32','./veri.js?v=32','./uygkapat.js?v=32','./kayit.js?v=32','./yedek.js?v=32','./personel.js?v=32','./teksen.js?v=32','./jszip.min.js?v=32','./rapor.js?v=32','./pdfindir.js?v=32','./evrak.js?v=32','./depo.js?v=32','./ziyaret.js?v=32','./kontrol.js?v=32','./kontrol-esit.js?v=32','./uygkapat-esit.js?v=32','./esitle.js?v=32','./teksen-esit.js?v=32','./karne.js?v=32','./planal.js?v=32','./program.js?v=32','./hazirlik.js?v=32','./uygulama.js?v=32'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>c.add(new Request('./formlar.json?v=32',{cache:'reload'})).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
