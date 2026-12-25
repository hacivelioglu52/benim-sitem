/* Tatbikat plan ve senaryo kitaplığı: tür (yangın, deprem, işe özgü, ilkyardım) x yer (AVM, cadde, bina, müstakil, genel). */
window.Tatbikat=(function(){
  var TUR=[['yangin','Yangın ve tahliye'],['deprem','Deprem ve tahliye'],['ozgu','İşe özgü'],['ilkyardim','İlkyardım']];
  var YER={
    avm:{ad:'AVM içi mağaza',
      cikis:'mağaza giriş-çıkış kapıları, AVM ortak koridoru ve AVM acil çıkış/yangın merdivenleri',
      topla:'AVM yönetiminin belirlediği toplanma alanı (AVM dışı, açık alan)',
      koor:'AVM güvenlik kontrol merkezi ile koordinasyon sağlanır; AVM anonsu ve yangın algılama sistemi tatbikat için önceden haberlendirilir.',
      dikkat:'Asansör ve yürüyen merdiven kullanılmaz; kalabalık ortak koridorda AVM güvenlik görevlilerinin yönlendirmesi esas alınır.'},
    cadde:{ad:'cadde / sokak mağazası',
      cikis:'mağaza ana giriş kapısı ve (varsa) arka/servis acil çıkış kapısı',
      topla:'mağaza önündeki kaldırım/meydan dışında, trafikten uzak ve itfaiye araçlarının girişini kapatmayan toplanma noktası',
      koor:'Yan işyerleri ve bina yönetimi tatbikattan haberdar edilir; kaldırım ve araç trafiği için gerekli önlem alınır.',
      dikkat:'Toplanma sırasında yolun trafiğe açık kısmına çıkılmaz; kepenk/kapı tamamen açık tutulur.'},
    bina:{ad:'iş hanı / plaza / ofis binası katı',
      cikis:'kat çıkış kapısı, bina koridoru ve bina yangın merdiveni',
      topla:'bina yönetiminin belirlediği bina dışı toplanma alanı',
      koor:'Bina yönetimi ve diğer kat/ofislerle koordinasyon sağlanır; bina yangın alarmı ve anons sistemi için önceden bilgi verilir.',
      dikkat:'Asansör kullanılmaz; yangın merdiveni kapıları kapalı tutularak duman geçişi önlenir, merdiven boşluğunda depolama yapılmaz.'},
    mustakil:{ad:'müstakil işyeri / atölye / depo',
      cikis:'işyeri ana kapısı ve acil çıkış kapıları',
      topla:'işyeri dışında, bina ve depolama alanlarından güvenli uzaklıktaki açık toplanma alanı',
      koor:'Komşu işyerleri bilgilendirilir; forklift/araç hareketi tatbikat süresince durdurulur.',
      dikkat:'Yanıcı/parlayıcı madde depolarına yaklaşılmaz; araç yolları tahliye sırasında boş tutulur.'},
    genel:{ad:'işyeri',
      cikis:'işyeri acil çıkış kapıları',
      topla:'işyeri dışında belirlenen toplanma yeri',
      koor:'İlgili yönetici ve (varsa) bina/yer yönetimi tatbikattan önce haberdar edilir.',
      dikkat:'Asansör kullanılmaz; acil çıkış yolları engelsiz tutulur.'}
  };
  function yerBul(ad){
    var s=String(ad||'').toLocaleLowerCase('tr');
    if(/avm|alışveriş merkezi|alisveris merkezi|outlet|\bmall\b|forum|shopping|\bcenter\b|\bcentre\b|\bpark\b|carrefoursa|çarşı avm/.test(s)) return 'avm';
    if(/iş\s?hanı|is\s?hani|işhanı|plaza|\bhan\b|ofis|office|rezidans|residence|kule|tower|apartman|\bblok\b|iş merkezi|is merkezi/.test(s)) return 'bina';
    if(/fabrika|atölye|atolye|depo|tesis|üretim|uretim|sanayi|\bosb\b|lojistik|mutfak|merkez mutfak/.test(s)) return 'mustakil';
    if(/cadde|caddesi|\bcd\b|sokak|bulvar|çarşı|carsi|meydan/.test(s)) return 'cadde';
    return 'genel';
  }
  function sektorBul(firma){ try{ var sa=window.Sektor&&window.Sektor.adaGore(firma); if(sa==='okul') return 'okul'; if(sa==='yem') return 'yem'; }catch(e){} if(/okul|kolej|kreş|kres|anaokul|dershane|kurs\b|kursu|lise|akademi|eğitim kurum|egitim kurum|üniversite|universite/i.test(String(firma||''))) return 'okul'; try{ return (window.FirmaLogo&&window.FirmaLogo.sektor&&window.FirmaLogo.sektor(firma))||''; }catch(e){ return ''; } }
  var EKP_Y='Yangın söndürücüler, yangın dolabı/hortum, alarm ve anons sistemi, megafon, acil çıkış levhaları, yoklama listesi, kronometre';
  var EKP_D='Megafon/anons, yoklama listesi, kronometre, el feneri, ilkyardım çantası, acil çıkış levhaları, toplanma yeri levhası';
  var EKP_I='İlkyardım çantası, battaniye, eldiven ve maske, AED (varsa), acil çağrı telefonu (112), yoklama ve not formu, kronometre';
  var DEG_STD='Alarm tüm çalışanlar tarafından duyuldu: Evet / Hayır\nEkipler görevine zamanında geçti: Evet / Hayır\nAcil çıkışlar açık ve engelsizdi: Evet / Hayır\nToplanma yerinde yoklama alındı: Evet / Hayır\nGörülen aksaklıklar: …';
  var DEG_ILK='112 zamanında ve doğru bilgiyle arandı: Evet / Hayır\nİlkyardımcı olay yerine … dakikada ulaştı\nYaralı doğru pozisyona alındı, hayati bulgular kontrol edildi: Evet / Hayır\nİlkyardım malzemeleri eksiksiz ve kullanıma hazırdı: Evet / Hayır\nGörülen aksaklıklar: …';
  var SON='Tatbikat amacına uygun tamamlandı. Eksikler: … Düzeltici faaliyet ve sorumlusu: … Termin: …';

  function yangin(Y,sek){
    var mg=sek==='yem'?'mutfak ve servis alanı':'satış alanı';
    return {tur:'yangın ve tahliye',sure:'11:00 - 11:30 (30 dakika)',
      amac:'Yangın çıktığında çalışanların alarmı duyup ilk müdahaleyi yapmasını, müşteri ve çalışanların güvenli çıkışlardan toplanma yerine ulaşmasını ve acil durum ekiplerinin görevlerini bilmesini sınamak; tahliye süresini ölçmek; eksikleri belirleyip gidermek.',
      senaryo:'İşyerinin '+mg+'nda yangın çıktığı varsayılır (elektrik panosu/priz kaynaklı alev ve duman). Yangını ilk gören çalışan alarmı verir ve acil durum sorumlusunu bilgilendirir. Söndürme ekibi uygun söndürücüyle ilk müdahaleyi dener; müdahale sonuçsuz kalırsa 112 aranır. Koruma ekibi elektriği keser, kapı ve pencereleri kapatır. Kurtarma/tahliye ekibi müşteri ve çalışanları '+Y.cikis+' üzerinden dışarı yönlendirir; engelli, yaşlı ve gebe kişilere refakat edilir. '+Y.dikkat+' Toplanma yerinde yoklama alınır, eksik kişi varsa ekip sorumlusuna bildirilir; tahliye süresi not edilir.',
      yer:Y.cikis+'; toplanma yeri: '+Y.topla,ekip:EKP_Y,deg:DEG_STD,not:Y.koor};
  }
  function deprem(Y){
    return {tur:'deprem ve tahliye',sure:'11:00 - 11:30 (30 dakika)',
      amac:'Deprem anında çalışanların "çök-kapan-tutun" hareketini doğru uygulamasını, sarsıntı sonrası güvenli şekilde tahliye edip toplanma yerine ulaşmasını ve ekiplerin sarsıntı sonrası görevlerini (doğalgaz/elektrik kesme, yaralı kontrolü) bilmesini sınamak.',
      senaryo:'Büyük bir deprem olduğu varsayılır. Sarsıntı başladığında çalışanlar ve müşteriler raf, vitrin, cam ve asılı ürünlerden uzaklaşır, sağlam bir masa/tezgâh yanında çök-kapan-tutun yapar; kimse sarsıntı sırasında dışarı koşmaz. Sarsıntı durunca acil durum sorumlusu anons/megafonla tahliye komutunu verir. Koruma ekibi elektrik ve doğalgazı keser. Kurtarma/tahliye ekibi '+Y.cikis+' üzerinden herkesi, düşen ürün ve cam parçalarına dikkat ederek tahliye eder. '+Y.dikkat+' Toplanma yerinde yoklama alınır, yaralı veya eksik kişi için ilkyardım ve arama bildirimi yapılır; artçı sarsıntı uyarısı verilir ve binaya izin çıkana kadar girilmez.',
      yer:Y.cikis+'; toplanma yeri: '+Y.topla+' (bina, direk, cam ve elektrik hatlarından uzak açık alan)',ekip:EKP_D,deg:DEG_STD+'\nÇök-kapan-tutun doğru uygulandı: Evet / Hayır\nElektrik ve doğalgaz kesildi: Evet / Hayır',not:Y.koor};
  }
  function ilkyardim(Y){
    return {tur:'ilkyardım',sure:'11:00 - 11:30 (30 dakika)',
      amac:'Bir çalışan veya müşterinin ani rahatsızlandığı ya da yaralandığı durumda ilkyardım ekibinin doğru ve hızlı müdahalesini, 112\'nin doğru bilgiyle aranmasını ve ilkyardım malzemelerinin hazır olup olmadığını sınamak.',
      senaryo:'Bir çalışanın/müşterinin bilincini kaybederek yere yığıldığı (bayılma / kalp krizi şüphesi) ve düşme sırasında başını çarpıp küçük bir kesik oluştuğu varsayılır. Olayı gören kişi ilkyardımcıya haber verir. İlkyardımcı güvenliği sağlar, bilinç ve solunumu kontrol eder, kanamayı bastırarak durdurur, gerekirse temel yaşam desteği ve (varsa) AED uygular. Bir çalışan 112\'yi arar; adres, olayın türü ve yaralı sayısını söyler. Diğer ekip üyeleri kalabalığı uzaklaştırır, ambulansı '+(Y===YER.avm?'AVM güvenliği ile birlikte AVM giriş kapısında':(Y===YER.bina?'bina girişinde':'kapıda'))+' karşılar. '+Y.koor,
      yer:'Olay yeri: işyeri içinde ilkyardımın verileceği alan; ilkyardım çantası konumu: …; ambulans karşılama noktası: …',ekip:EKP_I,deg:DEG_ILK,not:'İlkyardım sertifikalı çalışanların güncel olduğu ve ilkyardım çantasının eksiksiz olduğu kontrol edilir.'};
  }
  function ozgu(Y,sek,yerKey){
    if(sek==='yem') return {tur:'işe özgü (mutfak yağ yangını ve LPG/doğalgaz kaçağı)',sure:'11:00 - 11:30 (30 dakika)',
      amac:'Mutfakta yağ yangını ve gaz kaçağı durumunda doğru müdahale (yangın battaniyesi/uygun söndürücü, gaz ve elektriği kesme) ile tahliyenin sınanması; yağ yangınına suyla müdahale edilmemesi gerektiğinin pekiştirilmesi.',
      senaryo:'Fritöz/ocak başında yağ tutuşarak yangın çıktığı ve aynı anda gaz kokusu geldiği varsayılır. Yangını gören mutfak personeli alarmı verir, suyla müdahale ETMEZ; gaz ve elektriği ana vanadan/şalterden keser, havalandırmayı durdurur. Söndürme ekibi yangın battaniyesi veya K sınıfı/ABC söndürücü ile müdahale eder. Müdahale sonuçsuz kalırsa 112 aranır. Servis personeli müşterileri '+Y.cikis+' üzerinden dışarı yönlendirir. '+Y.dikkat+' Toplanma yerinde yoklama alınır; yanık yaralanması olan kişiye ilkyardım uygulanır (yanık bölgesi soğuk akan suyla soğutulur, kabarcıklar patlatılmaz).',
      yer:'Mutfak, servis alanı ve '+Y.cikis+'; toplanma yeri: '+Y.topla,ekip:'Yangın battaniyesi, K sınıfı/ABC söndürücü, gaz ve elektrik ana kesme noktaları, alarm, megafon, ilkyardım çantası (yanık malzemesi), yoklama listesi, kronometre',deg:DEG_STD+'\nGaz ve elektrik kesildi: Evet / Hayır\nYağ yangınına suyla müdahale edilmedi: Evet / Hayır',not:Y.koor};
    if(yerKey==='mustakil') return {tur:'işe özgü (depo/atölye: kimyasal dökülme ve raf devrilmesi)',sure:'11:00 - 11:30 (30 dakika)',
      amac:'Depo/atölyede kimyasal dökülmesi veya raf devrilmesi sonucu oluşan yaralanma ve tehlikeli durumda ekiplerin doğru davranmasını, alanın güvenceye alınmasını ve tahliyeyi sınamak.',
      senaryo:'Depoda forklift çarpması sonucu bir raf devrildiği, bir kimyasal ambalajın delinerek zemine döküldüğü ve bir çalışanın ayağının sıkıştığı varsayılır. Olayı gören alarmı verir, forklift ve makineler durdurulur. Kimyasal alanı işaretlenir, güvenlik bilgi formuna göre (KKD ile) emici malzemeyle kontrol altına alınır, ortam havalandırılır. Yaralıya ilkyardım uygulanır, 112 aranır. Diğer çalışanlar '+Y.cikis+' üzerinden toplanma yerine tahliye edilir. '+Y.dikkat+' Yoklama alınır.',
      yer:'Depo/atölye ve '+Y.cikis+'; toplanma yeri: '+Y.topla,ekip:'Emici malzeme (kimyasal dökülme seti), KKD (eldiven, gözlük, maske), uyarı bandı, ilkyardım çantası, megafon, yoklama listesi, kronometre',deg:DEG_STD+'\nKimyasal alan güvenceye alındı: Evet / Hayır\nMalzeme güvenlik bilgi formu (MSDS) erişilebilirdi: Evet / Hayır',not:Y.koor};
    if(yerKey==='bina') return {tur:'işe özgü (asansörde mahsur kalma ve duman)',sure:'11:00 - 11:30 (30 dakika)',
      amac:'Bina katında duman algılandığında asansör kullanılmaması, asansörde mahsur kalan kişiyle iletişim ve engelli/hareket kısıtlı çalışanın tahliyesini sınamak.',
      senaryo:'Bina katında duman algılandığı ve bir ziyaretçinin asansörde mahsur kaldığı varsayılır. Alarm verilir, asansör kullanılmaz. Bina yönetimi/asansör firması aranır, mahsur kalan kişiyle interkom veya telefonla iletişim kurularak sakin kalması sağlanır. Kurtarma/tahliye ekibi hareket kısıtlı bir çalışana refakat ederek '+Y.cikis+' üzerinden tahliyeyi yapar. '+Y.dikkat+' Toplanma yerinde yoklama alınır; 112 gerekirse aranır.',
      yer:'Kat, asansör önü ve '+Y.cikis+'; toplanma yeri: '+Y.topla,ekip:'Telefon (bina yönetimi ve asansör firması numaraları), megafon, el feneri, yoklama listesi, kronometre',deg:DEG_STD+'\nAsansör kullanılmadı: Evet / Hayır\nMahsur kalan kişiyle iletişim kuruldu: Evet / Hayır\nHareket kısıtlı kişiye refakat edildi: Evet / Hayır',not:Y.koor};
    return {tur:'işe özgü (yoğun müşteri ve engelli/yaşlı/gebe müşteri tahliyesi)',sure:'11:00 - 11:30 (30 dakika)',
      amac:'Mağaza yoğun müşteri varken acil durum yaşandığında panik oluşmadan tahliye yapılmasını, engelli, yaşlı, gebe müşteri ve çocukların refakatle çıkarılmasını ve kasa/değerli eşya güvenliğinin atlanmamasını sınamak.',
      senaryo:'Mağaza yoğunken alarm verildiği ve mağazada tekerlekli sandalyedeki bir müşteri, hamile bir müşteri ve çocuklu bir aile bulunduğu varsayılır. Satış personeli panik yaratmadan müşterileri anons ve sözlü yönlendirmeyle '+Y.cikis+' kapılarına yönlendirir; refakatçi atanan çalışan engelli ve gebe müşteriye eşlik eder. Soyunma kabinleri kontrol edilir, kasa kapatılır (para ve değerli eşya almak için zaman kaybedilmez). '+Y.dikkat+' Toplanma yerinde müşteri ve personel sayımı yapılır; kayıp çocuk/kişi bildirimi güvenliğe iletilir.',
      yer:'Satış alanı, kabinler, kasa ve '+Y.cikis+'; toplanma yeri: '+Y.topla,ekip:'Megafon/anons, el feneri, yoklama listesi, kronometre, acil çıkış levhaları, tekerlekli sandalye (varsa)',deg:DEG_STD+'\nSoyunma kabinleri kontrol edildi: Evet / Hayır\nEngelli/gebe müşteriye refakat edildi: Evet / Hayır\nKasa/değerli eşya için tahliye geciktirilmedi: Evet / Hayır',not:Y.koor};
  }
  function okulaCevir(s){
    var R=[[/çalışanlar ve müşteriler/g,'öğretmen ve öğrenciler'],[/Çalışanlar ve müşteriler/g,'Öğretmen ve öğrenciler'],[/çalışan ve müşteri/g,'öğretmen ve öğrenci'],[/raf, vitrin, cam ve asılı ürünlerden/g,'cam, dolap ve asılı eşyalardan'],[/masa\/tezgâh/g,'sıra veya masa'],[/İşyerinin /g,'Okulun '],[/müşterilerin/g,'öğrencilerin'],[/müşterileri/g,'öğrencileri'],[/müşteriler/g,'öğrenciler'],[/Müşteri/g,'Öğrenci'],[/müşteri/g,'öğrenci'],[/satış alanı/g,'sınıf ve koridor alanı'],[/Satış alanı/g,'Sınıf ve koridor alanı'],[/vitrin, /g,''],[/soyunma kabinleri/g,'tuvalet ve soyunma odaları'],[/kabinler, /g,''],[/Çalışanlar/g,'Öğretmen ve öğrenciler'],[/çalışanlar/g,'öğretmen ve öğrenciler']];
    ['amac','senaryo','yer','ekip','deg','not'].forEach(function(k){ if(typeof s[k]==='string') R.forEach(function(r){ s[k]=s[k].replace(r[0],r[1]); }); });
    s.senaryo+=' Okul uygulaması: Her öğretmen sınıf listesini alır, öğrencileri sıralı biçimde toplanma alanına götürür ve sayım yapar; eksik öğrenci hemen acil durum sorumlusuna bildirilir.'; s.deg+='\nSınıf listesi alındı ve sayım yapıldı: Evet / Hayır\nEksik öğrenci yoktu veya hemen bildirildi: Evet / Hayır';
    return s; }
  function okulOzgu(Y){
    return {tur:'işe özgü (okulda tahliye, öğrenci sayımı ve kayıp öğrenci)',sure:'11:00 - 11:30 (30 dakika)',
      amac:'Okulda alarm anında öğretmenlerin sınıflarını liste ile tahliye etmesini, toplanma alanında sayımı, eksik öğrencinin hızlı bildirilmesini ve engelli veya hastalığı olan öğrencilere refakat edilmesini sınamak.',
      senaryo:'Teneffüs sonrası alt kat koridorunda yangın alarmı verildiği ve duman kokusu geldiği varsayılır. Öğretmenler sınıf listesini ve ilaç çantasını alır, öğrencileri sıraya dizerek planda belirtilen yoldan çıkarır. Asansör kullanılmaz. Hareket kısıtlı bir öğrenciye refakatçi görevlendirilir. Toplanma alanında her sınıf kendi sayımını yapar; bir öğrencinin eksik olduğu bildirildiğinde acil durum sorumlusu ekipleri yönlendirir. 112 aranır ve okul adresi bildirilir. Tatbikat bitince değerlendirme yapılır.',
      yer:'Sınıflar, koridor, merdiven ve '+Y.cikis+'; toplanma yeri: '+Y.topla,ekip:'Sınıf listeleri, megafon veya zil/alarm, yoklama formu, ilkyardım çantası, kronometre, toplanma alanı işaretleri',deg:DEG_STD+'\nSınıf sayımı yapıldı: Evet / Hayır\nHareket kısıtlı öğrenciye refakat edildi: Evet / Hayır',not:Y.koor};
  }
  function senaryo(tur,mg,firma,yerOv){
    var yk=(yerOv&&YER[yerOv])?yerOv:yerBul(mg), Y=YER[yk], sek=sektorBul(firma||mg);
    var s=tur==='deprem'?deprem(Y):(tur==='ozgu'?(sek==='okul'?okulOzgu(Y):ozgu(Y,sek,yk)):(tur==='ilkyardim'?ilkyardim(Y):yangin(Y,sek)));
    if(sek==='okul'&&tur!=='ozgu') s=okulaCevir(s);
    s.yerKey=yk; s.yerAd=Y.ad; return s;
  }
  /* Depo formunun alan adlarıyla dolu harita döndürür */
  var EKIP_SATIR='Söndürme ekibi: …\nKoruma ekibi: …\nKurtarma / tahliye ekibi: …\nİlkyardım ekibi: …\nAcil durum sorumlusu: …';
  function hazir(fa,mg,tr,kisiler,tur,yerOv){
    var s=senaryo(tur||'yangin',mg,fa,yerOv), kl=(kisiler||[]).filter(function(k){ return k&&k.ad; });
    return {'Firma adı':fa,'Mağaza adı':mg,'Tarih':tr,'Tatbikat türü':s.tur,'Tatbikat tarihi':tr,
      'Tatbikat saati (başlama - bitiş) ve süre':s.sure,'Tatbikatın amacı ve hedefi':s.amac,'Tatbikat senaryosu':s.senaryo,
      'Tatbikat yeri / toplanma yeri':s.yer,'Tatbikatı yönetecek kişi (ad soyad)':'',
      'Katılanlar ve görevleri (ad soyad - görev)':kl.length?kl.map(function(k){ return k.ad+' - '+(k.gorev||'…'); }).join('\n'):'',
      'Acil durum ekipleri ve görevlileri':EKIP_SATIR,'Katılımcı sayısı':kl.length?String(kl.length):'','Katılan müşteri / ziyaretçi sayısı':'','Yardım gerektiren kişi sayısı (engelli, yaşlı, gebe vb.)':'','Alarm / anons saati':'','Tahliyenin başladığı saat':'','Yoklamanın tamamlandığı saat':'','Tahliye süresi':'… dakika … saniye','AVM / bina yönetimi ile koordinasyon (yazı tarihi, görüşülen kişi)':s.koor,'Tespit edilen eksikler ve düzeltici faaliyet (eksik - düzeltme - sorumlu - termin)':'1) … - … - … - …\n2) … - … - … - …',
      'Haberli mi (önceden duyuruldu / habersiz)':'Önceden duyuruldu',
      'Kullanılan ekipman (söndürücü, alarm, megafon vb.)':s.ekip,'Tatbikat izlenim ve değerlendirmesi':s.deg,
      'Tatbikat sonucu ve öneriler (eksikler, düzeltici faaliyet)':SON,
      '__not':'Form '+s.yerAd+' ('+s.tur+') senaryosuyla hazır geldi; yer türü '+(yerOv?'sizin seçiminizden':'şube adından')+' alındı, uymuyorsa şube panosundan yer türünü değiştirin veya metni düzeltin. '+s.not+' Turuncu çerçeveli alanlar sizin tamamlayacağınız yerlerdir (yönetici, tahliye süresi, değerlendirme).'};
  }
  var AK='isg-tatbikat-yer-v1';
  function yerGet(k){ try{ var d=JSON.parse(localStorage.getItem(AK)||'{}'); return d[k]||''; }catch(e){ return ''; } }
  function yerSet(k,v){ try{ var d=JSON.parse(localStorage.getItem(AK)||'{}'); if(v) d[k]=v; else delete d[k]; localStorage.setItem(AK,JSON.stringify(d)); }catch(e){} }
  return {yerGet:yerGet,yerSet:yerSet,TUR:TUR,YER:YER,yerBul:yerBul,senaryo:senaryo,hazir:hazir};
})();
