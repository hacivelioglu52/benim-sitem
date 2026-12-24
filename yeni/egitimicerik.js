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
    var g=E('div','ana-izgara'); ana.appendChild(g);
    function ciz(){ g.textContent=''; var re=GR[+sf.value][1]?new RegExp(GR[+sf.value][1],'i'):null;
    K.filter(function(k){ return !re||re.test(k.kim)||/^Tüm|Yeni/.test(k.kim)&&sf.value!=='1'; }).forEach(function(k){
      var a=E('a','ana-kart'); a.href='#icerik/'+k.id;
      a.appendChild(E('b',null,k.ad)); a.appendChild(E('span',null,k.sl.length+' slayt · '+k.q.length+' soru · '+k.kim)); g.appendChild(a);
    }); }
    sf.addEventListener('change',ciz); ciz();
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

  function konu(UI,id){
    var E=UI.E, ana=document.getElementById('ana'), k=bul(id);
    if(!k){ liste(UI); return; }
    UI.sayfa(k.ad,k.kim,[['Eğitim içerikleri','#icerik']]);
    var no=0, kart=E('div','ana-oge'), bas=E('b',null,''), met=E('span',null,''); met.style.whiteSpace='pre-line'; met.style.fontSize='1.1em';
    kart.appendChild(bas); kart.appendChild(met); ana.appendChild(kart);
    var say=E('p','not',''), bar=E('div','satir'); ana.appendChild(say); ana.appendChild(bar);
    function goster(){ bas.textContent=(no+1)+'. '+k.sl[no][0]; met.textContent=k.sl[no][1]; say.textContent='Slayt '+(no+1)+' / '+k.sl.length; geri.disabled=no===0; ileri.disabled=no===k.sl.length-1; }
    var geri=E('button','dugme','‹ Önceki'), ileri=E('button','dugme','Sonraki ›');
    geri.type='button'; ileri.type='button';
    geri.addEventListener('click',function(){ if(no>0){ no--; goster(); } });
    ileri.addEventListener('click',function(){ if(no<k.sl.length-1){ no++; goster(); } });
    bar.appendChild(geri); bar.appendChild(ileri); goster();
    var b2=E('div','satir'); ana.appendChild(b2);
    var pdf=E('button','dugme','Slaytları PDF yap / yazdır'); pdf.type='button'; pdf.addEventListener('click',function(){ yazdir(k); });
    var kat=E('a','dugme','Katılım formu hazırla'); kat.href='#katilim/'+k.tur;
    b2.appendChild(pdf); b2.appendChild(kat);
    if(k.uyg){ ana.appendChild(E('h2',null,'Birlikte yapalım'+(k.dk?' · toplam '+k.dk+' dk':''))); var ue=E('div','ana-oge'); ue.appendChild(E('span',null,k.uyg)); ana.appendChild(ue); }
    if(k.anim&&k.anim.length&&window.Animasyon){ var ab=E('div','satir'); ab.style.cssText='flex-wrap:wrap;gap:8px'; k.anim.forEach(function(i){ var an=window.Animasyon.liste[i]; if(an){ var al=E('a','dugme','▶ '+an.ad.split(':')[0]); al.href='#animasyon/'+i; ab.appendChild(al); } }); ana.appendChild(ab); }
    // sınav
    ana.appendChild(E('h2',null,'Kısa sınav'));
    var sonuc=E('p','not',''), cevap=[];
    k.q.forEach(function(q,qi){
      var kap=E('div','ana-oge'); kap.appendChild(E('b',null,(qi+1)+'. '+q[0]));
      q[1].forEach(function(sec,si){
        var l=E('label',null,''); l.style.display='block'; l.style.padding='6px 0';
        var r=document.createElement('input'); r.type='radio'; r.name='q'+qi; r.addEventListener('change',function(){ cevap[qi]=si; });
        l.appendChild(r); l.appendChild(document.createTextNode(' '+sec)); kap.appendChild(l);
      });
      ana.appendChild(kap);
    });
    var bit=E('button','dugme','Sonucu göster'); bit.type='button';
    bit.addEventListener('click',function(){
      var d=0, yanlis=[]; k.q.forEach(function(q,i){ if(cevap[i]===q[2]) d++; else yanlis.push(i+1); });
      sonuc.textContent='Doğru: '+d+' / '+k.q.length+(yanlis.length?' · Yanlış veya boş: '+yanlis.join(', ')+'. numaralı soru(lar)':' · Hepsi doğru.');
    });
    ana.appendChild(bit); ana.appendChild(sonuc);
  }

  return {liste:liste,konu:konu,konular:K};
})();
