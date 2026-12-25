/* Sektöre göre İSG kontrol listeleri. Genel öneridir; süre ve sayı içermez. Her liste: [grup adı, [maddeler]] */
(function(){
  var L={};
  L.ortak=[
    ['Belgeler',['İşyeri bilgileri (unvan, adres, çalışan sayısı, tehlike sınıfı) güncel','Risk değerlendirmesi var, güncel ve ekibin bilgisinde','Acil durum planı var; toplanma yeri ve ekipler belirlenmiş','Tatbikat yapılmış ve kaydı var','Çalışanların eğitim ve katılım kayıtları tam','Kurul toplantı kayıtları (kurul kurulması gerekiyorsa)']],
    ['Saha',['Çıkış yolları açık, kapılar kilitli değil, yönlendirme levhaları görünür','Yangın söndürücüler yerinde, erişilebilir, kontrol etiketi güncel','Elektrik panosu kapalı ve önü boş; kablolar, uzatmalar, prizler sağlam','İlk yardım dolabı mevcut, içeriği eksiksiz, son kullanma tarihleri geçmemiş','Zemin kuru, engelsiz; merdiven ve basamaklar güvenli','Aydınlatma, havalandırma ve ısıtma yeterli','Acil durum telefonları (112) ve sorumlu kişiler görünür yerde']],
    ['Çalışanlar',['Gerekli kişisel koruyucu donanım verilmiş ve kullanılıyor','Destek elemanları ve ilk yardımcı belirlenmiş, eğitimleri var','Yeni başlayanlara işe giriş eğitimi verilmiş']],
    ['Kayıt',['Eksikler, sorumlular ve tamamlama tarihleri not edildi','Kontrol eden ve tarih yazıldı']]
  ];
  L.mag=[
    ['Satış alanı',['Koridorlar ve çıkış yolları ürün, koli ve paletle kapanmamış','Raflar ve vitrinler sabit, devrilmeye karşı sağlam; ağır ürünler alt rafta','Zemin kuru; ıslak zemin için uyarı levhası kullanılıyor','Camlar ve vitrinler kırık/çatlak değil','Kasa ve ekipman kabloları yürüme yolundan geçmiyor']],
    ['Depo ve yükleme',['Merdiven ve basamaklı taburelerle yüksek rafa çıkılıyor; sandalye/koli üzerine çıkılmıyor','Elle taşımada yük sınırı gözetiliyor, el arabası/transpalet kullanılıyor','Koliler devrilmeyecek şekilde istiflenmiş','Arka kapı ve yükleme çıkışı açık tutulabilir durumda']],
    ['Çalışanlar',['Kesici aletler (maket bıçağı, makas) güvenli saklanıyor','Kasiyer ve reyon personeli için oturma/mola düzeni var','Şiddet, hırsızlık ve gergin müşteri durumunda yapılacaklar çalışanlarca biliniyor','Kapanış sırasında elektrikli cihazlar ve ısıtıcılar kontrol ediliyor']],
    ['Acil durum',['Müşteri tahliyesi için görevli kişi ve toplanma yeri belli','Alarm ve yangın ihbar yöntemi çalışanlarca biliniyor']]
  ];
  L.ofis=[
    ['Çalışma düzeni',['Ekran göz hizasında, ekran–göz mesafesi rahat','Sandalye ayarlanabilir; ayaklar yere basıyor, sırt destekleniyor','Klavye ve fare rahat erişimde; bilekler zorlanmıyor','Ekran ışık yansıması yapmıyor, aydınlatma yeterli','Çalışanlar düzenli aralıklarla kısa mola veriyor']],
    ['Elektrik ve yangın',['Çoklu priz zincirleme bağlanmamış, aşırı yüklenmemiş','Kablolar yürüme yolunda değil, kablo kanalı veya bağlayıcı kullanılıyor','Yazıcı, kopyalama ve sunucu odasında havalandırma sağlanmış','Kağıt ve arşiv malzemesi ısı kaynaklarından uzak, çıkışları kapatmıyor','Mutfak köşesi cihazları (çay makinesi, mikrodalga) kullanım sonrası kapatılıyor']],
    ['Saha',['Arşiv rafları duvara sabit; ağır dosyalar alt rafta','Koridor ve çıkışlar açık','Islak zemin (temizlik sonrası) için uyarı levhası kullanılıyor','Bardak, kablo ve çekmece gibi takılma ve çarpma noktaları giderilmiş']],
    ['Acil durum',['Toplanma yeri ve tahliye yolu tüm çalışanlarca biliniyor','Ziyaretçiler için tahliye sorumlusu belli','Yangın söndürücü yeri ve kullanımı çalışanlarca biliniyor']]
  ];
  L.depo=[
    ['Raf ve istif',['Raflar yere ve birbirine sabit; yük kapasitesi etiketi var, aşılmıyor','Raf ayaklarında eğilme, çarpma hasarı yok','Paletler düzgün istiflenmiş, devrilme riski yok','Ağır yükler alt raflarda','Yangın söndürücü ve panoların önü istifle kapatılmamış']],
    ['Forklift, transpalet ve araç trafiği',['Forklift operatörlerinin belgeleri ve yetkilendirmesi var','Forklift günlük kontrolü yapılıyor (fren, korna, far, çatal, hidrolik)','Yürüme yolları ve araç yolları ayrılmış, yer çizgileriyle işaretli','Hız sınırı ve kör noktalarda uyarı levhası / ayna var','Şarj istasyonu havalandırılmış, yangına karşı önlemli','Transpalet ve el arabaları sağlam, tekerlekleri çalışıyor']],
    ['Yükleme ve boşaltma',['Rampa ve yan kapılarında düşme koruması veya uyarı var','Kamyon boşaltmada araç sabitlenmiş (el freni, takoz)','Elle kaldırma için yük sınırları ve doğru kaldırma teknikleri çalışanlarca biliniyor']],
    ['Çalışanlar',['Kask, eldiven, güvenlik ayakkabısı, yüksek görünürlük yelek verilmiş ve kullanılıyor','Forklift ve raf konularında eğitim kayıtları tam']],
    ['Acil durum',['Yükleme alanında ve depo içinde çıkış yolları açık, tahliye planı asılı','Yangın söndürücüler her çalışma bölgesinden kolay erişilebilir mesafede']]
  ];
  L.yem=[
    ['Zemin ve çalışma alanı',['Zemin kaymaz, kuru; yağ ve su birikintisi anında temizleniyor','Islak zemin için uyarı levhası kullanılıyor','Çalışma tezgahları ve geçiş yolları düzenli, takılma riski yok','Bulaşık yıkama alanında zemin ve elektrik güvenli']],
    ['Sıcak, gaz ve elektrik',['Ocak, fırın ve fritöz çevresi temiz; yağ birikimi yok','Aspiratör ve davlumbaz filtreleri temizleniyor','Gaz tesisatında kaçak belirtisi yok; kapatma vanası yeri çalışanlarca biliniyor','Elektrikli cihazlar topraklama/koruma açısından sağlam; ıslak elle kullanım yok','Yangın battaniyesi ve uygun söndürücü mutfakta, erişilebilir yerde']],
    ['Makine ve kesici aletler',['Et kıyma, dilimleme ve soyma makinelerinin koruyucuları takılı','Bıçaklar ve kesici aletler güvenli saklanıyor, keskin ve sağlam','Temizlik sırasında makine fişi çekiliyor']],
    ['Hijyen ve gıda güvenliği',['Soğuk zincir: buzdolabı ve derin dondurucu ısıları takip ediliyor, kayıt tutuluyor','Çiğ ve pişmiş ürünler ayrı saklanıyor, çapraz bulaşma önleniyor','Personel hijyen kurallarına uyuyor (eğitimi, sağlık tarama gözetimi, iş kıyafeti)','Kimyasal temizlik ürünleri gıdadan ayrı, etiketli, güvenlik bilgi formu erişilebilir']],
    ['Çalışanlar',['İş eldiveni, önlük, kaymaz ayakkabı ve sıcak için koruyucu eldiven verilmiş','Yanık, kesik ve ilk yardım müdahalesi çalışanlarca biliniyor']],
    ['Acil durum',['Yağ yangınında su kullanılmayacağı çalışanlarca biliniyor','Gaz kokusunda yapılacaklar (vana kapat, açma–kapama yapma, dışarı çık, 112/187) belli']]
  ];
  L.okul=[
    ['Bina ve sınıflar',['Merdiven, korkuluk ve basamaklar sağlam; kaymaz bant yerinde','Koridor ve merdiven çıkışları eşya, çanta ve dolapla kapanmamış','Pencere ve balkon korkulukları çocukların tırmanıp düşmesini engelleyecek durumda','Sınıf eşyaları (dolap, kitaplık, pano) devrilmeye karşı sabitlenmiş','Elektrik prizleri çocuk erişiminden korunmuş; kablo ve uzatma düzenli','Cam ve kırılabilir yüzeyler güvenli, çatlak yok']],
    ['Bahçe, spor ve teneffüs',['Okul bahçesi ve oyun alanı zemini düzgün; oyun ekipmanı sağlam','Spor salonu ekipmanı (pota, kale) zemine sabit','Teneffüs nöbetçisi ve nöbet yerleri belirlenmiş','Öğrenci giriş–çıkış saatlerinde kapı güvenliği ve ziyaretçi kontrolü var']],
    ['Laboratuvar',['Kimyasallar etiketli, kilitli dolapta; güvenlik bilgi formları erişilebilir','Göz yıkama, ilk yardım ve yangın söndürücü laboratuvarda mevcut','Deney sırasında öğrenci gözetimi ve kişisel koruyucu kullanımı sağlanıyor']],
    ['Kantin, yemekhane ve temizlik',['Kantin ve yemekhane hijyen ve gıda güvenliği şartlarını sağlıyor','Temizlik kimyasalları öğrenci erişiminden uzak, kilitli','Islak zemin için uyarı levhası kullanılıyor']],
    ['Servis ve kreş',['Servis araçlarının bakımı güncel; öğrencilerin binme–inme alanı güvenli','Servis görevlisi ve öğrenci sayımı yapılıyor','Kreş/anasınıfında küçük parçalı eşya, keskin kenar ve iletilen ilaç kayıtları kontrol ediliyor']],
    ['Acil durum',['Tahliye planı her sınıfta asılı; sınıf sayma ve toplanma düzeni öğretmenlerce biliniyor','Deprem, yangın ve kayıp öğrenci senaryoları için tatbikat yapıldı','Veli iletişim listesi güncel ve erişilebilir','İlk yardım görevlileri ve çocuklara uygun ilk yardım malzemesi var']]
  ];
  L.uretim=[
    ['Makine ve ekipman',['Makinelerin dönen/hareketli kısımlarında koruyucu var ve takılı','Acil durdurma düğmesi çalışıyor, erişilebilir','Bakım ve ayar öncesi makine enerjisi kesiliyor (kilitleme / etiketleme uygulanıyor)','El aletleri sağlam; kablo ve fişler hasarsız','Taşlama ve kesme disklerinde çatlak yok, koruyucu siperlik yerinde','Bakım ve kontrol kayıtları tutuluyor']],
    ['Kimyasal, toz ve gürültü',['Kimyasallar etiketli, kapalı ve uygun saklama yerinde; güvenlik bilgi formları erişilebilir','Boya, yapıştırıcı ve solvent kullanılan yerlerde havalandırma yeterli','Toz ve talaş toplama düzeni var; toz birikimi giderilmiş','Gürültülü alanlar belli; kulaklık verilmiş ve kullanılıyor']],
    ['Saha düzeni',['Geçiş yolları ve çıkışlar açık, zemin yağ ve talaşlardan temiz','Aydınlatma atölye işi için yeterli','Malzeme ve mamul istifleri güvenli','Elle taşıma ve kaldırmada uygun ekipman kullanılıyor','Yanıcı maddeler (boya, solvent, ambalaj) ateş kaynaklarından uzak']],
    ['Çalışanlar',['Gözlük, eldiven, iş ayakkabısı ve gerekiyorsa maske verilmiş ve kullanılıyor','Makine başında çalışanların kullanım eğitimi var','Geniş/sarkık giysi, takı ve uzun saç için makine başında önlem alınıyor']],
    ['Acil durum',['Yangın söndürücüler türü işe uygun (elektrik, sıvı, katı yangınları)','Göz yıkama ve ilk yardım malzemesi atölyeye yakın','Tahliye yolları ve toplanma yeri belli, tatbikat yapılmış']]
  ];
  L.servis=[
    ['Garaj ve park alanı',['Araç yolları ve yaya yolları ayrılmış, işaretli','Geri manevra için yönlendirici görevli veya uyarı sistemi var','Zemin yağdan ve sudan temiz, kaymaz','Aydınlatma gece kullanımı için yeterli','Yangın söndürücüler garajda ve araç yakınında erişilebilir']],
    ['Araç ve sürücü',['Araç bakım ve muayene kayıtları güncel','Sürücülerin ehliyet ve eğitim kayıtları tam','Günlük araç kontrolü (fren, lastik, ışık, kapı) yapılıyor','Yolcu kemerleri ve acil çıkış kapıları çalışıyor','Araçta ilk yardım çantası ve yangın söndürücü mevcut']],
    ['Yakıt ve bakım',['Yakıt ikmal alanında sigara, kıvılcım ve cep telefonu kullanımı yasak','Yağ, akü ve atık yağ güvenli saklanıyor, sızıntı yok','Kriko ve araç altı çalışmalarda sabitleme ve destek kullanılıyor']],
    ['Acil durum',['Araç yangını, kaza ve arıza durumunda yapılacaklar sürücülerce biliniyor','Acil durum numarası (112) ve sorumlu kişi araçta görünür']]
  ];
  window.KONTROLLISTE=L;
})();
