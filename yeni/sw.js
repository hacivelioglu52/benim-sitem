/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v42';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=42','./veri.js?v=42','./uygkapat.js?v=42','./kayit.js?v=42','./yedek.js?v=42','./personel.js?v=42','./teksen.js?v=42','./jszip.min.js?v=42','./rapor.js?v=42','./pdfindir.js?v=42','./evrak.js?v=42','./depo.js?v=42','./katilim.js?v=42','./sinav.js?v=42','./teksen-logo.png','./ziyaret.js?v=42','./kontrol.js?v=42','./kontrol-esit.js?v=42','./uygkapat-esit.js?v=42','./esitle.js?v=42','./teksen-esit.js?v=42','./karne.js?v=42','./planal.js?v=42','./program.js?v=42','./hazirlik.js?v=42','./uygulama.js?v=42'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=42','./yerlesim.json?v=42','./ekler/formmgz004.1.pdf?v=42','./ekler/formmgz004.4.pdf?v=42','./ekler/formmgz004.3.pdf?v=42','./ekler/formmgz006.3.pdf?v=42','./teksenpdf.js?v=42','./vendor/pdf-lib.min.js?v=42','./vendor/fontkit.umd.min.js?v=42','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
