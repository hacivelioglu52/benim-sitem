/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v34';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=34','./veri.js?v=34','./uygkapat.js?v=34','./kayit.js?v=34','./yedek.js?v=34','./personel.js?v=34','./teksen.js?v=34','./jszip.min.js?v=34','./rapor.js?v=34','./pdfindir.js?v=34','./evrak.js?v=34','./depo.js?v=34','./katilim.js?v=34','./teksen-logo.png','./ziyaret.js?v=34','./kontrol.js?v=34','./kontrol-esit.js?v=34','./uygkapat-esit.js?v=34','./esitle.js?v=34','./teksen-esit.js?v=34','./karne.js?v=34','./planal.js?v=34','./program.js?v=34','./hazirlik.js?v=34','./uygulama.js?v=34'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>c.add(new Request('./formlar.json?v=34',{cache:'reload'})).catch(()=>{}))).then(()=>self.skipWaiting()));});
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
