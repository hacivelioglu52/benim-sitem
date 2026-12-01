/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v33';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=33','./veri.js?v=33','./uygkapat.js?v=33','./kayit.js?v=33','./yedek.js?v=33','./personel.js?v=33','./teksen.js?v=33','./jszip.min.js?v=33','./rapor.js?v=33','./pdfindir.js?v=33','./evrak.js?v=33','./depo.js?v=33','./katilim.js?v=33','./teksen-logo.png','./ziyaret.js?v=33','./kontrol.js?v=33','./kontrol-esit.js?v=33','./uygkapat-esit.js?v=33','./esitle.js?v=33','./teksen-esit.js?v=33','./karne.js?v=33','./planal.js?v=33','./program.js?v=33','./hazirlik.js?v=33','./uygulama.js?v=33'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>c.add(new Request('./formlar.json?v=33',{cache:'reload'})).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
