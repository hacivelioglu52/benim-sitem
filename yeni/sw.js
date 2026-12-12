/* Yeni uygulamanın internetsiz kullanımı. Her sürümde CACHE adı ve ?v= numaraları artırılır. */
const CACHE='kigu-v169';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./hesap.js?v=169','./veri.js?v=169','./uygkapat.js?v=169','./kayit.js?v=169','./yedek.js?v=169','./personel.js?v=169','./teksen.js?v=169','./jszip.min.js?v=169','./rapor.js?v=169','./pdfindir.js?v=169','./evrak.js?v=169','./depo.js?v=169','./katilim.js?v=169','./sinav.js?v=169','./kaza.js?v=169','./risk.js?v=169','./acildurum.js?v=169','./fotoper.js?v=169','./sertifika.js?v=169','./personelevrak.js?v=169','./evraktakim.js?v=169','./hazirla.js?v=169','./degerlendirme.js?v=169','./yillik.js?v=169','./koton.js?v=169','./ortak.js?v=169','./plan.js?v=169','./teksenpdf.js?v=169','./eski.js?v=169','./teksen-logo.png','./ziyaret.js?v=169','./kontrol.js?v=169','./kontrol-esit.js?v=169','./uygkapat-esit.js?v=169','./kaza-esit.js?v=169','./fark-esit.js?v=169','./esitle.js?v=169','./teksen-esit.js?v=169','./karne.js?v=169','./planal.js?v=169','./program.js?v=169','./hazirlik.js?v=169','./egitimicerik.js?v=169','./evrakoku.js?v=169','./foto.js?v=169','./siklik.js?v=169','./merkez.js?v=169','./sihirbaz.js?v=169','./perioku.js?v=169','./periyodik.js?v=169','./belge.js?v=169','./akis.js?v=169','./uygulama.js?v=169'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.all(['./formlar.json?v=169','./yerlesim.json?v=169','./ekler/formmgz004.1.pdf?v=169','./ekler/formmgz004.4.pdf?v=169','./ekler/formmgz004.3.pdf?v=169','./ekler/formmgz006.3.pdf?v=169','./ekler/formek1-acil-ekip.pdf?v=169','./ekler/formrisk-ekip-atama.pdf?v=169','./vendor/pdf-lib.min.js?v=169','./vendor/fontkit.umd.min.js?v=169','./vendor/pdf.min.mjs?v=169','./vendor/pdf.worker.min.mjs?v=169','./fontlar/LiberationSans-Regular.ttf','./fontlar/LiberationSans-Bold.ttf'].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting()));});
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
