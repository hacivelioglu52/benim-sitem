/* Merkez: ana sayfadaki 6 alanın sayfaları (Bugün, Evrak, Eğitim, Teksen).
   Bugünün ziyaret yerleri Teksen aylık planından gelir (program.js + hazirlik.js). Hiçbir kaydı YAZMAZ, DEĞİŞTİRMEZ, SİLMEZ.
   Bu sayfalar yalnız mevcut sayfalara yönlendirir; yeni veri tutmaz. */
window.Merkez=(function(){
  var H=window.Hesap;
  var AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  var GUN=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];

  function tarihYazi(iso){
    var d=new Date(Date.UTC(+iso.slice(0,4),+iso.slice(5,7)-1,+iso.slice(8,10)));
    return (+iso.slice(8,10))+' '+AY[+iso.slice(5,7)-1]+' '+iso.slice(0,4)+' '+GUN[d.getUTCDay()];
  }
  function oge(UI,yer,o){
    var x=UI.E(o.href?'a':'button','ana-oge'+(o.ton?' '+o.ton:'')); if(o.href) x.href=o.href; else{ x.type='button'; x.addEventListener('click',o.tik); }
    x.appendChild(UI.E('b',null,o.ad)); if(o.alt) x.appendChild(UI.E('span',null,o.alt)); yer.appendChild(x); return x;
  }
  function liste(UI,baslik,ogeler,not){
    var E=UI.E, ana=document.getElementById('ana');
    ana.appendChild(E('h2',null,baslik));
    if(not) ana.appendChild(E('p','not',not));
    var l=E('div','ana-liste'); ana.appendChild(l);
    ogeler.forEach(function(o){ oge(UI,l,o); });
  }

  /* ---- Bugün ---- */
  function bugun(UI){
    var E=UI.E, V=UI.veri(), ana=document.getElementById('ana'), bg=H.today();
    UI.sayfa('Bugün',tarihYazi(bg));
    if(!V.data.f.length){ ana.appendChild(E('p','bilgi','Bu tarayıcıda kayıtlı Teksen verisi yok. Önce “Teksen” alanından veri alın.')); liste(UI,'İşlemler',[{ad:'Teksen verisi al',alt:'yer imi ile yapıştır veya dosya yükle',href:'#tek'}]); return; }
    var R=window.Program.hesapla(V,bg), L=window.Hazirlik.liste(R,bg,bg,bg), ortak=window.Hazirlik.hazirVeri(V,bg);
    var yerler=L.gelecek.filter(function(x){ return x.d===bg; });
    var uyar=window.Program.sonHaftaUyarisi(R,bg); if(uyar) ana.appendChild(E('p','bilgi uyari',uyar));
    ana.appendChild(E('h2',null,'Bugün ziyaret edilecek yerler'));
    var tahmin=yerler.length&&yerler.every(function(x){ return x.tahmin; });
    if(!yerler.length){
      ana.appendChild(E('p','bilgi',L.plansizAy.length?'Bu ayın Teksen ziyaret planı bu cihazda yok. Teksen alanından “Aylık ziyaret planını al”a basın.':'Teksen planına göre bugün ziyaret edilecek yer yok.'));
    } else if(tahmin) ana.appendChild(E('p','not','Bu ayın planı bu cihazda yok; yerler son hizmet kaydı ve ziyaret sıklığına göre tahmin edildi.'));
    var gz=UI.izgara();
    yerler.forEach(function(x){
      var l=V.lk.byRec[x.sicil], M=null; try{ var hz=window.Hazirlik.hazirlik(V,x.sicil,bg,bg,ortak); M=hz?hz.maddeler:null; }catch(e){}
      var eksik=M?M.filter(function(m){ return m.b==='hazirla'||m.b==='yerinde'; }).length:0;
      UI.kutu(gz,{sayi:M?eksik:'',ad:x.ad||x.sicil,alt:(M?(eksik?'konu hazırlanacak veya yerinde bakılacak':'hazırlık listesi temiz'):'hazırlık bilgisi yok')+(l?'':' · firma kartıyla eşleşmedi'),ton:eksik?'uyari':'',tik:function(){
        var g=UI.pencere(x.ad||x.sicil), s=E('div','islemler');
        if(l){
          var a=E('a','dugme ana','Ziyareti başlat'); a.href='#ziyaret/'+encodeURIComponent(l.fid)+'/'+encodeURIComponent(l.sube||''); s.appendChild(a);
          var b=E('a','dugme','Firma panosu'); b.href=UI.panoAdres(l.fid,l.sube); s.appendChild(b);
        } else g.appendChild(E('p','not','Bu yer firma kartıyla eşleşmedi; önce Firmalar alanından eşleştirin.'));
        g.appendChild(s);
        if(M&&M.length){
          g.appendChild(E('h3',null,'Yapılması gerekenler ('+M.length+')'));
          M.forEach(function(m){ g.appendChild(E('p','not',(m.b==='hazirla'?'Eksik: ':m.b==='yerinde'?'Yerinde: ':m.b==='yaklasan'?'Yaklaşıyor: ':'Bilgi: ')+m.m)); });
        }
      }});
    });
    liste(UI,'Yeni ziyaret',[
      {ad:'Yeni ziyaret başlat',alt:'plan dışı veya yeni şube/firma; firmayı siz seçersiniz',href:'#ziyaret'},
      {ad:'Yeni şube/firma açılışı',alt:'Teksen’den veri alın, sonra ilk ziyareti başlatın',href:'#tek'}]);
    liste(UI,'Diğer ziyaret işleri',[
      {ad:'Ziyaret takvimi',alt:window.Hazirlik.durumYazi(V)+' · hafta ve ay görünümü',href:'#takvim'},
      {ad:'Ziyaret programı',alt:'gecikenler ve sıradaki ziyaretler',href:'#program'},
      {ad:'Kontrol ve ölçüm takvimi',alt:window.Kontrol.durumYazi(V),href:'#kontrol'},
      {ad:'İş kazası takibi',alt:window.Kaza.durumYazi()+' · kaza formları ve DÖF',href:'#kaza'},
      {ad:'Uyarılar',alt:'hangi firmada hangi iş bekliyor',href:'#uyarilar'}]);
  }

  /* ---- Evrak ---- */
  function evrak(UI){
    UI.sayfa('Evrak','Firma evrakları, hazır formlar ve raporlar.');
    liste(UI,'Firma evrakları',[
      {ad:'Evrak durumu',alt:'firma belgelerinin durumu',href:'#evrak'},
      {ad:'Evrak deposu',alt:'hazır formlar, kendi evraklarınız, form şablonları',href:'#depo'},
      {ad:'Resimden yazıya',alt:'fotoğraftan metin çıkarma (rapor, liste)',href:'#ocr'}]);
    liste(UI,'Hazırlanacak evraklar',[
      {ad:'Risk değerlendirme (RD)',alt:'araç ve iş yeri risk belgeleri',href:'#risk'},
      {ad:'Acil durum rehberi',alt:'ne yapılır, nasıl yapılır',href:'#acilrehber'},
      {ad:'Yıllık plan',alt:'yıllık eğitim ve çalışma planı (PDF, Word, Excel)',href:'#plan'},
      {ad:'Yıllık değerlendirme raporu',alt:'EK-2 düzeninde; PDF veya Word',href:'#degerlendirme'},
      {ad:'Koton yıl sonu raporu',alt:'Koton formu; Teksen verisi ve periyodik kontroller',href:'#koton'},
      {ad:'Görsel afiş',alt:'resimli bilgilendirme afişi',href:'#afis'}]);
    liste(UI,'Raporlar',[{ad:'Raporlar',alt:'PDF, Excel veya Word raporu al',href:'#raporlar'}]);
  }

  /* ---- Eğitim ---- */
  function egitim(UI){
    UI.sayfa('Eğitim','İki bölüm: yönetmeliğin gerektirdiği eğitimler ve işe özel eğitimler.');
    liste(UI,'1. Yönetmeliğin gerektirdiği',[
      {ad:'Personel ve eğitim durumu',alt:window.Personel.say(UI)+' kişi · kimin eğitimi eksik',href:'#personel'},
      {ad:'Eğitim katılım formu',alt:'PDF; şube personelinden isim alınabilir',href:'#katilim'},
      {ad:'Sınav hazırla',alt:'Teksen sınav kâğıdı; kişi başına bir sayfa',href:'#sinav'},
      {ad:'Sertifika (İSG)',alt:'Temel İSG eğitim belgesi',href:'#sertifika'},
      {ad:'Yıllık eğitim planı',alt:'yıllık eğitim ve çalışma planı',href:'#plan'}],
      'Temel İSG, işe giriş ve oryantasyon, acil durum ekipleri, çalışan temsilcisi, işveren vekili.');
    liste(UI,'2. İşe özel',[
      {ad:'İşe özel eğitimler',alt:'iş koluna, unvana, bölüme ve tehlike sınıfına göre konu seçimi — sonraki aşamada eklenecek',href:'#egitim'}]);
  }

  /* ---- Teksen ---- */
  function teksen(UI,tik,son){
    UI.sayfa('Teksen','Teksen’den veri alma, yapıştırma ve yükleme.');
    liste(UI,'Veri',[
      {ad:'Teksen verisi al',alt:son,tik:tik},
      {ad:'Aylık ziyaret planını al',alt:'Bugün alanındaki ziyaret listesi bu plandan gelir',tik:function(){ window.PlanAl.pencere(UI); }},
      {ad:'Teksen eşitlemesi ve iki cihaz',alt:window.Esitle.durumYazi(),ton:window.Esitle.hataVar()?'uyari':'',href:'#esitle'},
      {ad:'Cihaz farkı',alt:'iki cihazı karşılaştır, eksikleri ekle',href:'#fark'}]);
  }

  return {bugun:bugun,evrak:evrak,egitim:egitim,teksen:teksen};
})();
