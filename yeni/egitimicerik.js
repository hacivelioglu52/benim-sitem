/* Eğitim içerikleri: hazır konu slaytları + kısa sınav + katılım formuna geçiş.
   Hiçbir kaydı YAZMAZ. Slaytlar genel bilgidir; firmaya özel durum için eğitimi veren uzman kontrol eder. */
window.EgitimIcerik=(function(){
  var K=[
  {id:'isbasi',ad:'İşbaşı ve oryantasyon',tur:'isbasi',kim:'Yeni başlayan herkes',sl:[
    ['Hoş geldiniz','İşe başlayan her çalışana işbaşı eğitimi verilir.\nAmaç: işyerindeki riskleri, kuralları ve acil durumda ne yapılacağını bilmek.'],
    ['Tehlike ve risk','Tehlike: zarar verme potansiyeli (kaygan zemin, açık kablo).\nRisk: o zararın olma ihtimali ve şiddeti.\nTehlikeli durum veya hareket görürseniz amirinize bildirin.'],
    ['Temel kurallar','Yürüme yolları ve acil çıkışlar her zaman boş olmalı.\nElektrik panosu önüne eşya konmaz.\nYetkisiz kişi elektrik panosuna veya makineye dokunmaz.'],
    ['Acil durumda','Yangın veya deprem alarmında sakin kalın.\nToplanma alanına yönlendirmelere göre gidin.\nAsansör kullanmayın; merdiven kullanın.'],
    ['Kaza ve ramak kala','Küçük de olsa her kaza ve ramak kala olay amire bildirilir.\nİşveren, iş kazasını SGK\'ya kazadan sonraki 3 iş günü içinde bildirir.'],
    ['İlk yardım','İlk yardım dolabının yerini öğrenin.\nİlk yardımcının kim olduğunu bilin.\nAcil durumda 112 aranır.'],
    ['Haklarınız ve görevleriniz','Sağlıklı ve güvenli çalışma hakkınız vardır.\nTehlikeli durumda çalışmayı durdurma hakkınız vardır.\nKKD verildiyse kullanmak ve eğitimlere katılmak görevinizdir.']],
   q:[['Tehlikeli bir durum görürseniz ne yapılır?',['Görmezden gelinir','Amire bildirilir','Sonra konuşulur'],1],
      ['Yangın alarmında hangisi kullanılmaz?',['Merdiven','Asansör','Acil çıkış'],1],
      ['Acil durumda hangi numara aranır?',['112','155','Hiçbiri'],0],
      ['Küçük kazalar bildirilmeli midir?',['Evet, her biri','Hayır','Yalnız ağırsa'],0]]},
  {id:'yangin',ad:'Yangın ve tahliye',tur:'tahliye',kim:'Tüm çalışanlar, acil durum ekipleri',sl:[
    ['Yangın nedir','Yangın için yanıcı madde, oksijen ve ısı birlikte gerekir.\nBunlardan biri kesilirse yangın söner.'],
    ['Önlem','Elektrik prizlerine aşırı yük bindirmeyin.\nYanıcı maddeleri ısı kaynağından uzak tutun.\nYangın söndürücü ve çıkış önü kapanmasın.'],
    ['Yangın çıkarsa','1. Alarmı verin.\n2. 112\'yi arayın.\n3. Küçükse ve eğitiminiz varsa söndürücü kullanın.\n4. Büyükse kendinizi kurtarın.'],
    ['Söndürücü kullanımı','Pimi çekin, hortumu ateşin tabanına doğrultun, kolu sıkın, sağa sola süpürün.\nRüzgârı arkanıza alın.'],
    ['Tahliye','Acil çıkış levhalarını izleyin.\nKoşmayın, itmeyin, geri dönmeyin.\nToplanma alanında ekip sorumlusuna yoklama verin.'],
    ['Acil durum ekipleri','Söndürme, kurtarma, koruma ve ilk yardım ekipleri görevlendirilir.\nEkip üyeleri adlarını ve görevlerini bilmelidir.']],
   q:[['Yangın için hangisi gerekmez?',['Yanıcı madde','Oksijen','Su'],2],
      ['Tahliyede ne yapılmaz?',['Çıkış levhası izlenir','Geri dönülür','Toplanma alanına gidilir'],1],
      ['Yangın ihbar numarası?',['112','110','155'],0],
      ['Söndürücü ateşin neresine tutulur?',['Alevin üstüne','Tabanına','Duvara'],1]]},
  {id:'isaret',ad:'Güvenlik işaretleri',tur:'isaret',kim:'Tüm çalışanlar',sl:[
    ['Neden işaret','İşaretler tehlikeyi, yasağı ve çıkışı hızlıca anlatır.'],
    ['Kırmızı','Yasak ve yangın ekipmanı.\nÖrnek: sigara içilmez, yangın söndürücü.'],
    ['Sarı','Uyarı.\nÖrnek: kaygan zemin, elektrik tehlikesi.'],
    ['Mavi','Zorunluluk.\nÖrnek: koruyucu gözlük tak, eldiven tak.'],
    ['Yeşil','Acil çıkış, ilk yardım, toplanma alanı.'],
    ['Uygulama','İşaretlerin önü kapatılmamalı, zarar görmüşse bildirilmeli.']],
   q:[['Yasak işaretlerinin rengi?',['Kırmızı','Yeşil','Sarı'],0],
      ['Acil çıkış levhası rengi?',['Mavi','Yeşil','Sarı'],1],
      ['Sarı işaret neyi anlatır?',['Uyarı','Yasak','Çıkış'],0]]},
  {id:'bolge',ad:'Reyon, kasa ve depo',tur:'bolge',kim:'Mağaza personeli',sl:[
    ['Reyon düzeni','Yürüme yolları açık kalmalı.\nAğır ürünler alt raflara konur.\nKoliler yolu kapatmaz.'],
    ['Kaygan zemin','Dökülme olursa hemen silin ve uyarı levhası koyun.\nIslak zeminde koşmayın.'],
    ['Seyyar merdiven','Sağlam ve kaymaz ayaklı olmalı.\nTepe basamağına çıkılmaz.\nBir kişi tutarken çıkmak daha güvenlidir.'],
    ['Elle taşıma','Dizleri bükün, sırtı düz tutun, yükü gövdeye yakın taşıyın.\nAğırsa yardım isteyin.'],
    ['Depo','Raflara taşıma sınırının üstünde yük konmaz.\nİstif devrilmeyecek yükseklikte olmalı.'],
    ['Kasa','Kablolar yürüme yolundan geçmesin.\nUzun süre ayakta kalanlar ara versin.']],
   q:[['Ağır ürünler nereye konur?',['Üst rafa','Alt rafa','Fark etmez'],1],
      ['Yük taşırken sırt nasıl olmalı?',['Düz','Eğik','Fark etmez'],0],
      ['Dökülen sıvı için ilk iş?',['Beklemek','Silip uyarı koymak','Yok saymak'],1]]},
  {id:'elektrik',ad:'Elektrik güvenliği',tur:'elektrik',kim:'Tüm çalışanlar',sl:[
    ['Tehlike','Elektrik çarpması ve yangına yol açabilir.'],
    ['Pano','Pano önü açık, panonun kapağı kapalı olmalı.\nPanoya yetkili kişi dokunur.'],
    ['Kablo ve priz','Hasarlı kablo ve prizleri kullanmayın, bildirin.\nÇoklu priz zincirleme bağlanmaz.'],
    ['Islak ortam','Islak elle elektrikli cihaza dokunmayın.'],
    ['Kaza halinde','Önce enerjiyi kesin, sonra kazazedeye dokunun.\n112\'yi arayın.']],
   q:[['Hasarlı kablo görürseniz?',['Kullanırım','Bildiririm','Bantlarım'],1],
      ['Kazazedeye dokunmadan önce?',['Enerjiyi keserim','Çekerim','Su dökerim'],0],
      ['Panoya kim dokunur?',['Herkes','Yetkili kişi','Müşteri'],1]]},
  {id:'ilkyardim',ad:'İlk yardım temel bilgiler',tur:'ilkyardim',kim:'Tüm çalışanlar, ilk yardımcılar',sl:[
    ['İlk yardım','Sağlık ekibi gelene kadar yapılan ilk müdahaledir.\nAmaç: hayatı korumak, durumu kötüleştirmemek.'],
    ['Önce güvenlik','Önce kendi ve çevre güvenliğinizi sağlayın, sonra yaklaşın.'],
    ['112','Ne oldu, nerede, kaç kişi etkilendi söyleyin.\nHat kapanmadan telefonu kapatmayın.'],
    ['Kanama','Temiz bezle yarayı bastırın.\nKan geçerse bezi çıkarmadan üstüne ekleyin.'],
    ['Yanık','Yanan bölgeyi serin akan suyla soğutun.\nKabarcıkları patlatmayın.'],
    ['Dolap','İlk yardım dolabının yeri bilinmeli.\nMalzemeler eksiksiz ve tarihi geçmemiş olmalı.']],
   q:[['Önce ne yapılır?',['Güvenliği sağlamak','Taşımak','Su vermek'],0],
      ['Kanamada ne yapılır?',['Bezle bastırılır','Beklenir','Yıkanır'],0],
      ['Yanıkta kabarcık?',['Patlatılır','Patlatılmaz','Fark etmez'],1]]},
  {id:'ergonomi',ad:'Ergonomi ve ayakta çalışma',tur:'ergonomi',kim:'Mağaza, kasa ve ofis personeli',sl:[
    ['Ergonomi nedir','İşin kişiye uygun düzenlenmesi.\nAmaç: bel, boyun, bacak ağrılarını azaltmak.'],
    ['Ayakta çalışma','Ağırlığı iki ayağa dağıtın.\nMümkünse ara verip oturun.\nRahat ayakkabı giyin.'],
    ['Kaldırma','Yüke yaklaşın, dizlerden bükülün, sırtı düz tutun, bükülerek dönmeyin.'],
    ['Bilgisayar başı','Ekran göz hizasında olmalı.\nDirsekler 90 derece, ayaklar yerde.\nSaatte bir kısa mola verin.'],
    ['Belirti','Süregelen ağrı ve uyuşmayı amire ve işyeri hekimine bildirin.']],
   q:[['Ekran nerede olmalı?',['Göz hizasında','Çok aşağıda','Yukarıda'],0],
      ['Kaldırırken ne yapılır?',['Dizlerden bükülür','Belden eğilir','Zıplanır'],0],
      ['Ağrı olursa?',['Gizlenir','Bildirilir','Beklenir'],1]]},
  {id:'alarm',ad:'Ürün güvenlik alarmı ve alarm iğnesi',tur:'alarm',kim:'Mağaza personeli',sl:[
    ['Alarm iğnesi','Ürüne takılan koruma etiketidir.\nKasada özel cihazla çıkarılır.'],
    ['Risk','İğne ve cihaz sivri/sert olabilir; yaralanma riski vardır.'],
    ['Doğru kullanım','İğneyi vücudunuzdan uzak tutun.\nEldiven veya uygun alet kullanın.'],
    ['Atık','İğne ve parçalar kutuya atılır; yere düşenler toplanır.'],
    ['Yaralanma','Batma olursa yarayı temizleyin, amire ve ilk yardımcıya bildirin.']],
   q:[['İğne nasıl çıkarılır?',['Özel cihazla','Elle çekerek','Makasla'],0],
      ['Batma olursa?',['Gizlenir','Bildirilir','Önemsenmez'],1]]}
  ];

  function bul(id){ for(var i=0;i<K.length;i++) if(K[i].id===id) return K[i]; return null; }

  function liste(UI){
    var E=UI.E, ana=document.getElementById('ana');
    UI.sayfa('Eğitim içerikleri','Konuyu seç: slaytlar, kısa sınav ve katılım formu.',[['Eğitim','#egitim']]);
    var GR=[['Tümü',''],['Yeni başlayan','yeni'],['Mağaza personeli','mağaza'],['Kasa ve ofis','kasa|ofis'],['Acil durum ekibi','acil durum|ilk yardımcı']];
    var lf=E('label','form-alan'); lf.appendChild(E('span',null,'Kime verilecek')); var sf=document.createElement('select'); GR.forEach(function(x,i){ var o=E('option',null,x[0]); o.value=String(i); sf.appendChild(o); }); lf.appendChild(sf); ana.appendChild(lf);
    var ar=document.createElement('input'); ar.type='search'; ar.placeholder='Konu ara…'; ar.style.cssText='width:100%;box-sizing:border-box;padding:12px;font-size:16px;margin:8px 0;border:1px solid #bcc7d3;border-radius:9px'; ana.appendChild(ar);
    var tl=E('a','ana-kart'); tl.href='#temel'; tl.appendChild(E('b',null,'Temel İSG · küçük konular (31 modül)')); tl.appendChild(E('span',null,'Resmî konu başlıklarına göre 5-8 dakikalık modüller · seç, anlat, işaretle')); ana.appendChild(tl);
    var g=E('div','ana-izgara'); ana.appendChild(g);
    function ciz(){ g.textContent=''; var re=GR[+sf.value][1]?new RegExp(GR[+sf.value][1],'i'):null, q=ar.value.trim().toLocaleLowerCase('tr');
    K.filter(function(k){ if(k.mikro) return false; if(q&&(k.ad+' '+k.kim).toLocaleLowerCase('tr').indexOf(q)<0) return false; return !re||re.test(k.kim)||/^Tüm|Yeni/.test(k.kim)&&sf.value!=='1'; }).forEach(function(k){
      var a=E('a','ana-kart'); a.href='#icerik/'+k.id;
      a.appendChild(E('b',null,k.ad)); a.appendChild(E('span',null,k.sl.length+' slayt · '+k.q.length+' soru · '+k.kim)); g.appendChild(a);
    }); }
    sf.addEventListener('change',ciz); ar.addEventListener('input',ciz); ciz();
    ana.appendChild(E('p','not','Hazır içerik genel bilgidir. Firmaya özel risk için eğitimi veren uzman kontrol eder.'));
    var SL=window.SlaytListe||[];
    if(SL.length){
      [['egitim','PowerPoint eğitim slaytları'],['talimat','PowerPoint talimat slaytları']].forEach(function(x){
        var L=SL.filter(function(y){ return y.tur===x[0]; }); if(!L.length) return;
        var d=E('details','kutu'); d.appendChild(E('summary',null,x[1]+' ('+L.length+') · indir'));
        var u=E('ul'); L.forEach(function(y){ var li=E('li'), a=E('a',null,y.ad); a.href='slayt/'+y.f; a.setAttribute('download',''); li.appendChild(a); u.appendChild(li); }); d.appendChild(u);
        ana.appendChild(d);
      });
      ana.appendChild(E('p','not','Slaytlar fotoğrafsızdır; PowerPoint\'te düzenlenir. Fotoğraflı gösteri için talimat sayfasındaki "Slayt olarak göster" kullanılır.'));
    }
  }

  function yazdir(k){
    var w=window.open('','_blank'); if(!w){ alert('Açılır pencereye izin ver.'); return; }
    function esc(s){ return String(s).replace(/[&<>]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]; }); }
    var h='<meta charset="utf-8"><title>'+esc(k.ad)+'</title><style>body{font-family:Arial,sans-serif}section{page-break-after:always;padding:30px}h1{font-size:30px;color:#0b4f8a}p{font-size:22px;line-height:1.5;white-space:pre-line}@page{size:A4 landscape;margin:12mm}</style>';
    h+='<section><h1>'+esc(k.ad)+'</h1><p>Hedef kitle: '+esc(k.kim)+'</p></section>';
    k.sl.forEach(function(s,i){ h+='<section><h1>'+(i+1)+'. '+esc(s[0])+'</h1><p>'+esc(s[1])+'</p></section>'; });
    w.document.write(h); w.document.close(); setTimeout(function(){ w.print(); },400);
  }

  function slStil(){
    if(document.getElementById('sl-stil')) return;
    var st=document.createElement('style'); st.id='sl-stil';
    st.textContent=
'.sl-sar{max-width:980px;margin:0}'+
'.sl-sahne{container-type:inline-size;position:relative;width:100%;aspect-ratio:16/9;background:linear-gradient(135deg,#0b3d6e 0%,#1565a8 60%,#1b7fc4 100%);color:#fff;border-radius:14px;overflow:hidden;box-shadow:0 4px 18px rgba(0,0,0,.25);user-select:none}'+
'.sl-sahne.dar{aspect-ratio:4/5}'+
'.sl-ic{position:absolute;inset:0;padding:5cqw 6cqw 8cqw;display:flex;flex-direction:column;justify-content:center}'+
'.sl-sahne.kapak .sl-ic{align-items:center;text-align:center}'+
'.sl-baslik{color:#fff !important;font-size:4.6cqw;font-weight:800;line-height:1.15;margin:0 0 3cqw;padding-bottom:2cqw;border-bottom:.4cqw solid rgba(255,255,255,.35)}'+
'.sl-sahne.kapak .sl-baslik{font-size:6.4cqw;border:0;margin-bottom:2cqw}'+
'.sl-sahne.dar .sl-baslik{font-size:7.4cqw}.sl-sahne.dar.kapak .sl-baslik{font-size:9cqw}'+
'.sl-metin{font-size:3.2cqw;line-height:1.38;margin:0;padding:0;list-style:none}'+
'.sl-metin li{position:relative;padding-left:3.4cqw;margin:0 0 1.8cqw}'+
'.sl-metin li:before{content:"";position:absolute;left:0;top:1.3cqw;width:1.5cqw;height:1.5cqw;border-radius:50%;background:#ffd54f}'+
'.sl-metin p{margin:0 0 1.6cqw}'+
'.sl-sahne.kapak .sl-metin{font-size:3cqw;opacity:.9}'+
'.sl-sahne.dar .sl-metin{font-size:5.6cqw}.sl-sahne.dar.kapak .sl-metin{font-size:5cqw}'+
'.sl-sahne.etk{background:linear-gradient(135deg,#1b5e20,#2e7d32 60%,#43a047)}'+
'.sl-alt{position:absolute;left:0;right:0;bottom:0;padding:1.6cqw 3cqw;display:flex;align-items:center;justify-content:space-between;font-size:2.2cqw;background:rgba(0,0,0,.22)}'+
'.sl-sahne.dar .sl-alt{font-size:3.6cqw;padding:2.4cqw 4cqw}'+
'.sl-nok{display:flex;gap:.9cqw}.sl-nok i{width:1.2cqw;height:1.2cqw;border-radius:50%;background:rgba(255,255,255,.4);display:block}.sl-nok i.a{background:#ffd54f}'+
'.sl-ctl a.dugme{text-decoration:none;color:inherit;display:inline-flex;align-items:center;justify-content:center}.sl-ctl{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0 4px}'+
'.sl-ctl .dugme,.sl-ctl a.dugme{font-size:1.05em;padding:12px 20px;min-height:46px}'+
'.sl-ctl .sl-b{flex:1 1 140px}'+
'.sl-bol{margin:26px 0 10px;font-size:1.35em;font-weight:700}'+
'.sl-soru{background:#fff;border:1px solid #d5dde5;border-radius:12px;padding:16px 18px;margin:0 0 14px}'+
'.sl-soru b{display:block;font-size:1.12em;margin-bottom:8px}'+
'.sl-sec{display:block;padding:11px 12px;margin:6px 0;border:1px solid #cfd8e0;border-radius:9px;font-size:1.05em;cursor:pointer}'+
'.sl-sec:hover{background:#f1f7fc}.sl-sec input{width:auto;margin-right:10px;transform:scale(1.2)}'+
'.sl-sec.d{background:#e6f4ea;border-color:#2e7d32}.sl-sec.y{background:#fdecea;border-color:#c62828}'+
'.sl-sonuc{font-size:1.1em;font-weight:700;margin:12px 0}'+
'.sl-sahne:fullscreen{border-radius:0;aspect-ratio:auto;width:100vw;height:100vh}';
    document.head.appendChild(st);
  }
  function slMetin(m,kapak){
    var ul=document.createElement('div'), L=String(m||'').split('\n').filter(function(x){ return x.trim(); });
    if(kapak||(L.length<=1&&String(m||'').length<90)){ var p=document.createElement('p'); p.textContent=L.join(' · '); p.className='sl-metin'; return p; }
    var u=document.createElement('ul'); u.className='sl-metin';
    L.forEach(function(x){ var li=document.createElement('li'); li.textContent=x.replace(/^[-*•]\s*/,''); u.appendChild(li); });
    return u;
  }
  function konu(UI,id){
    var E=UI.E, ana=document.getElementById('ana'), k=bul(id);
    if(!k){ liste(UI); return; }
    slStil();
    UI.sayfa(k.ad,k.kim,[['Eğitim içerikleri','#icerik']]);
    var sar=E('div','sl-sar'); ana.appendChild(sar);
    // slaytlar: kapak + içerik + etkinlik
    var S=[{t:k.ad,m:(k.kim||'')+(k.dk?'\n'+k.dk+' dakika':''),kapak:1}];
    k.sl.forEach(function(x){ S.push({t:x[0],m:x[1]}); });
    if(k.uyg) S.push({t:'Birlikte yapalım',m:k.uyg,etk:1});
    var no=0, sah=E('div','sl-sahne'), ic=E('div','sl-ic'), alt=E('div','sl-alt'), say=E('span'), nok=E('div','sl-nok');
    sah.appendChild(ic); alt.appendChild(say); alt.appendChild(nok); sah.appendChild(alt); sar.appendChild(sah);
    S.forEach(function(){ nok.appendChild(document.createElement('i')); });
    function olc(){ sah.classList.toggle('dar',sah.clientWidth<640&&!document.fullscreenElement); }
    function goster(){
      var x=S[no]; ic.innerHTML=''; var h=E('h2','sl-baslik'); h.textContent=x.t; ic.appendChild(h); ic.appendChild(slMetin(x.m,x.kapak));
      sah.classList.toggle('kapak',!!x.kapak); sah.classList.toggle('etk',!!x.etk);
      say.textContent=(no+1)+' / '+S.length; Array.prototype.forEach.call(nok.children,function(d,i){ d.className=i===no?'a':''; });
      geri.disabled=no===0; ileri.disabled=no===S.length-1; olc();
    }
    var ctl=E('div','sl-ctl'), geri=E('button','dugme sl-b','‹ Önceki'), ileri=E('button','dugme ana sl-b','Sonraki ›');
    geri.type='button'; ileri.type='button';
    function git(d){ var n=no+d; if(n>=0&&n<S.length){ no=n; goster(); } }
    geri.addEventListener('click',function(){ git(-1); }); ileri.addEventListener('click',function(){ git(1); });
    ctl.appendChild(geri); ctl.appendChild(ileri); sar.appendChild(ctl);
    var tam=E('button','dugme','Tam ekran'); tam.type='button'; tam.addEventListener('click',function(){ if(document.fullscreenElement){ document.exitFullscreen(); } else if(sah.requestFullscreen){ sah.requestFullscreen(); } });
    var pdf=E('button','dugme','Slaytları PDF yap / yazdır'); pdf.type='button'; pdf.addEventListener('click',function(){ yazdir(k); });
    var kat=E('a','dugme','Katılım formu hazırla'); kat.href='#katilim/'+k.tur;
    var c2=E('div','sl-ctl'); c2.appendChild(tam); c2.appendChild(pdf); c2.appendChild(kat); sar.appendChild(c2);
    if(k.ppt){ var pp=E('a','dugme','PowerPoint indir'); pp.href='slayt/'+k.ppt; pp.setAttribute('download',''); c2.appendChild(pp); }
    // klavye ve kaydırma
    function tus(e){ if(!document.body.contains(sah)){ document.removeEventListener('keydown',tus); return; } var t=(e.target&&e.target.tagName)||''; if(/INPUT|TEXTAREA|SELECT/.test(t)) return; if(e.key==='ArrowRight'||e.key===' '){ git(1); e.preventDefault(); } else if(e.key==='ArrowLeft'){ git(-1); } }
    document.addEventListener('keydown',tus);
    var tx=null; sah.addEventListener('touchstart',function(e){ tx=e.touches[0].clientX; },{passive:true});
    sah.addEventListener('touchend',function(e){ if(tx==null) return; var dx=e.changedTouches[0].clientX-tx; tx=null; if(Math.abs(dx)>50) git(dx<0?1:-1); },{passive:true});
    sah.addEventListener('click',function(e){ var r=sah.getBoundingClientRect(); git(e.clientX-r.left>r.width/2?1:-1); });
    window.addEventListener('resize',olc); document.addEventListener('fullscreenchange',olc);
    goster();
    if(k.anim&&k.anim.length&&window.Animasyon){ var ab=E('div','sl-ctl'); k.anim.forEach(function(i){ var an=window.Animasyon.liste[i]; if(an){ var al=E('a','dugme','▶ Animasyon: '+an.ad.split(':')[0]); al.href='#animasyon/'+i; ab.appendChild(al); } }); if(ab.childNodes.length) sar.appendChild(ab); }
    // sınav
    sar.appendChild(E('div','sl-bol','Kısa sınav'));
    var sonuc=E('div','sl-sonuc',''), cevap=[], kaplar=[];
    k.q.forEach(function(q,qi){
      var kap=E('div','sl-soru'); kap.appendChild(E('b',null,(qi+1)+'. '+q[0])); kaplar.push([]);
      q[1].forEach(function(sec,si){
        var l=E('label','sl-sec'), r=document.createElement('input'); r.type='radio'; r.name='q'+qi; r.addEventListener('change',function(){ cevap[qi]=si; });
        l.appendChild(r); l.appendChild(document.createTextNode(sec)); kap.appendChild(l); kaplar[qi].push(l);
      });
      sar.appendChild(kap);
    });
    var bit=E('button','dugme ana','Sonucu göster'); bit.type='button'; bit.style.cssText='font-size:1.05em;padding:12px 22px';
    bit.addEventListener('click',function(){
      var d=0; k.q.forEach(function(q,i){ if(cevap[i]===q[2]) d++; kaplar[i].forEach(function(l,si){ l.classList.remove('d','y'); if(si===q[2]) l.classList.add('d'); else if(cevap[i]===si) l.classList.add('y'); }); });
      sonuc.textContent='Doğru: '+d+' / '+k.q.length+(d===k.q.length?' · Hepsi doğru.':' · Yeşil doğru cevaptır, kırmızı sizin yanlış seçiminizdir.');
    });
    sar.appendChild(bit); sar.appendChild(sonuc);
  }

  return {liste:liste,konu:konu,konular:K};
})();
