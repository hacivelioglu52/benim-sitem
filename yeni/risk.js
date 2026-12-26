/* Risk analizi taslağı (Fine-Kinney): şube için tehlike satırları, puan/sınıf hesabı, ekip alanı, PDF. Kayıtlar bu cihazda durur; hiçbir şey sizin eklemeniz dışında yazılmaz. Taslaktır: değerlendirmeyi ekip şubede kontrol edip onaylar. */
window.Risk=(function(){
  var ANAHTAR='kigu-risk-v1';
  var OLAS=[['0,2','Beklenmez'],['0,5','Mümkün ama beklenmez'],['1','Düşük olasılık'],['3','Olası'],['6','Yüksek / oldukça mümkün'],['10','Beklenir, kesin']];
  var FREK=[['0,5','Çok seyrek (yılda bir veya daha seyrek)'],['1','Seyrek (yılda birkaç defa)'],['2','Sık değil (ayda bir veya birkaç defa)'],['3','Ara sıra (haftada bir veya birkaç defa)'],['6','Sıklıkla (günde bir veya birkaç defa)'],['10','Hemen hemen sürekli (saatte birkaç defa)']];
  var SIDD=[['1','Ucuz atlatma, zarar yok'],['3','Küçük hasar / dahili ilk yardım'],['7','Önemli hasar / dış ilk yardım'],['15','Kalıcı hasar, iş kaybı'],['40','Öldürücü kaza'],['100','Birden fazla ölümlü kaza']];
  var SINIF={'Az tehlikeli':6,'Tehlikeli':4,'Çok tehlikeli':2};
  var EKIP=['İşveren / işveren vekili','İş güvenliği uzmanı','İşyeri hekimi','Çalışan temsilcisi','Destek elemanı','Riskler hakkında bilgi sahibi çalışan'];
  /* Mağaza için başlangıç listesi: öneridir, her satır şubede gözlemle kontrol edilip düzeltilir. [bölüm, tehlike, risk, sonuç, önlem, O, F, Ş] */
  var MAGAZA=[
    ['Elektrik','Elektrik panosuna yetkisiz erişim, kapağın açık olması','Elektrik çarpması, yangın','Yaralanma, ölüm','Pano kapağı kapalı ve kilitli olmalı, yetkili kişi bilgisi asılmalı, önü boş bırakılmalı.',3,6,15],
    ['Elektrik','Elektrik tesisatı ve topraklama periyodik kontrol raporunun olmaması','Kaçak akım, yangın, elektrik çarpması','Yaralanma, ölüm, yangın','Tesisat ve topraklama yılda bir yetkili kişilerce ölçülüp raporlanmalı, rapor dosyada saklanmalı.',3,3,40],
    ['Elektrik','Çoğaltma kablosu / çoklu priz kullanımı','Aşırı yüklenme ve ısınma kaynaklı yangın','Yangın, can ve mal kaybı','Kalıcı gereksinim için sabit priz çekilmeli, çoklu priz ve zincirleme uzatma kullanılmamalı.',3,6,15],
    ['Elektrik','Açıkta veya hasarlı kablo, kırık priz','Elektrik çarpması, yangın','Yaralanma, yangın','Hasarlı kablo ve prizler değiştirilmeli, kablolar kanal içine alınmalı.',3,3,15],
    ['Elektrik','Elektrik odasında uygun söndürücünün bulunmaması','Elektrik kaynaklı yangına geç müdahale','Yangın, can kaybı','Elektrik odası ve panolar yakınında CO₂ tipi söndürücü bulundurulmalı.',3,1,40],
    ['Yangın','Yangın söndürücülerin bakım ve doluluk kontrolünün yapılmaması','Yangına müdahale edilememesi','Yangın, yaralanma, ölüm','Söndürücüler yetkili firmaya kontrol ettirilmeli, etiketlenmeli, kolay ulaşılır yerde asılı durmalı.',3,6,15],
    ['Yangın','Yangın algılama ve alarm sisteminin periyodik kontrolünün olmaması','Alarmın çalışmaması, geç tahliye','Yaralanma, ölüm','Sistem yılda bir yetkili firmaca kontrol edilmeli, raporu saklanmalı, çalışma durumu düzenli izlenmeli.',3,3,40],
    ['Yangın','Yangın merdiveni ve acil çıkış yollarında malzeme istiflenmesi','Tahliyenin gecikmesi, takılma','Yaralanma, ölüm','Kaçış yolları ve acil çıkış kapıları her zaman açık ve boş tutulmalı, depo malzemesi yola konmamalı.',3,6,15],
    ['Acil durum','Acil durum eylem planı, ekipleri ve iletişim listesinin eksik olması','Acil durumda karışıklık','Yaralanma, ölüm','Acil durum planı hazırlanmalı, ekipler görevlendirilmeli, görevli listesi ve acil numaralar asılmalı.',3,1,40],
    ['Acil durum','Acil durum tatbikatının yapılmaması','Çalışanların ne yapacağını bilmemesi','Yaralanma, ölüm','Yılda en az bir tatbikat yapılmalı, rapor edilmeli, eksikler giderilmeli.',3,1,15],
    ['Acil durum','Toplanma yerinin ve tahliye planının belirlenmemesi veya işaretlenmemesi','Tahliyenin düzensiz olması','Yaralanma, ölüm','Toplanma noktası belirlenmeli ve işaretlenmeli, tahliye planı görünür yere asılmalı.',3,1,40],
    ['Acil durum','Binanın deprem dayanımının bilinmemesi, sabitlenmemiş raf ve ekipman','Devrilme, yapısal hasar','Yaralanma, ölüm','Bina için etüt/rapor kayıtları istenmeli; raflar, ekranlar ve dolaplar sabitlenmeli.',1,1,40],
    ['İlk yardım','İlk yardım malzemesinin eksik veya tarihi geçmiş olması','İlk müdahalenin gecikmesi','Yaralanmanın ağırlaşması','Dolap ihtiyaca uygun malzemeyle tamamlanmalı, son kullanma tarihleri düzenli kontrol edilmeli.',3,3,7],
    ['İlk yardım','Yeterli sayıda sertifikalı ilk yardımcının bulunmaması','Yaralıya zamanında müdahale edilememesi','Yaralanmanın ağırlaşması, ölüm','Tehlike sınıfı ve çalışan sayısına göre sertifikalı ilk yardımcı görevlendirilmeli.',3,1,15],
    ['Eğitim','Temel İSG eğitiminin verilmemesi veya kayıtlarının bulunmaması','Bilinçsiz çalışma','İş kazası, yaralanma','Eğitimler tehlike sınıfına göre planlanıp verilmeli, katılım ve sertifikalar saklanmalı.',3,6,7],
    ['Sağlık','İşe giriş ve periyodik sağlık muayenelerinin yapılmaması','İşe uygunluğun belirlenememesi','Meslek hastalığı, iş kazası','Muayeneler tehlike sınıfına göre yaptırılmalı, raporlar özlük/İSG dosyasında tutulmalı.',3,1,15],
    ['Depo','Depoda raf ve yüklerin devrilmesi, düzensiz istif','Malzeme düşmesi, ezilme','Yaralanma','Raflar yere sabitlenmeli, taşıma kapasitesi yazılmalı, ağır yükler alt rafa konmalı, istif yüksekliği sınırlanmalı.',3,6,7],
    ['Depo','Merdiven veya tabure ile yüksek rafa çıkılması','Düşme','Yaralanma','Platformlu uygun merdiven kullanılmalı, sandalye veya koli üzerine çıkılmamalı.',3,3,15],
    ['Depo','Ağır yükün elle taşınması','Bel ve sırt rahatsızlıkları','Kas-iskelet hastalığı','Elle taşıma eğitimi verilmeli, arabalar kullanılmalı, ağır yükte yardım alınmalı.',3,6,7],
    ['Depo','Seyyar merdivenin standart dışı olması (gergi yok, basamak/ayak kusuru)','Düşme, devrilme','Yaralanma','Standartlara uygun, gergili, etiketli merdiven kullanılmalı; kullanılmadığında pano önü ve kaçış yolundan kaldırılmalı.',6,3,7],
    ['Depo','Yüksek raflarda koli istifi, rafta yük sınırı levhasının olmaması','Düşen cisim, raf devrilmesi','Yaralanma','Raf yük sınırı levhayla belirtilmeli; ağır koli alt rafa konmalı; raflar duvar/zemine sabitlenmeli.',3,6,7],
    ['Depo','Plastik kılıflı giysiyle yoğun yangın yükü, sigara içilmez levhasının olmaması','Yangın çıkışı ve hızlı yayılma','Yaralanma, maddi hasar','Sigara içilmez levhası asılmalı; ısı ve kıvılcım kaynağı bulundurulmamalı.',0.5,10,15],
    ['Depo','Depo zemininde geçiş yolu ve istif alanı çizgisinin olmaması','Takılma, yolun kapanması','Yaralanma','Geçiş yolları sarı-siyah çizgiyle belirlenmeli, yol açık tutulmalı.',3,6,3],
    ['Depo','Elektrik panosunun depoda, önünde giysi askısı ve merdiven bulunması','Elektrik yangını, panoya geç müdahale','Yangın, yaralanma','Pano önünde güvenli boşluk bırakılmalı; yanıcı malzeme uzaklaştırılmalı; uygun harici söndürücü konmalı.',1,10,15],
    ['Satış alanı','Kayma, takılma ve düşme (ıslak zemin, kablo, kutu)','Düşme, takılma','Yaralanma','Zemin temiz ve kuru tutulmalı, ıslak zemin uyarısı kullanılmalı, geçiş yolları kutu ve kablodan arındırılmalı.',3,6,7],
    ['Satış alanı','Vitrin, ayna ve cam yüzeylerin kırılması','Kesik, ezilme','Yaralanma','Camlar sağlam monte edilmeli, kırık veya çatlak olanlar değiştirilmeli, cam yüzeyler işaretlenmeli.',1,2,15],
    ['Satış alanı','Dekor, vitrin ve ürün askılarının düşmesi','Çarpma, ezilme','Yaralanma','Askı sistemleri ve dekor ürünleri sabitlenmeli, yüksek dekor işlerinde uygun ekipman kullanılmalı.',1,3,15],
    ['Satış alanı','Halı kenarı ve alçak mobilyanın yürüme alanında olması','Takılma, düşme','Yaralanma','Halı kenarları sabitlenmeli; alçak mobilya geçiş yolundan uzak tutulmalı.',1,6,3],
    ['Satış alanı','Işıklı vitrin görsel panelinin sabit olmaması veya öne eğik durması','Devrilme','Ağır yaralanma','Panel zemin ve duvara sabitlenmeli; yetkili statik kontrol yapmalı.',3,6,15],
    ['Satış alanı','Cam bölme ve vitrinde çarpma uyarı işaretinin olmaması','Çarpma, cam kesiği','Yaralanma','Göz hizasında uyarı bandı veya sticker yapıştırılmalı.',3,6,3],
    ['Satış alanı','Yer aynalarının sabitlenmemesi','Devrilme, cam kesiği','Yaralanma','Aynalar duvara sabitlenmeli veya devrilmeyi önleyen ayakla desteklenmeli.',3,6,3],
    ['Satış alanı','Prova kabini kapılarının dışarıdan müdahaleye izin vermemesi','Fenalaşan kişiye geç müdahale','Yaralanma, ölüm','Kapılar dışarıdan acil açılabilmeli; kapı altında görülebilir boşluk olmalı.',1,6,15],
    ['Kasa','Uzun süre ayakta çalışma, oturma alanı bulunmaması','Bel, bacak ve damar rahatsızlıkları','Kas-iskelet ve dolaşım hastalığı','Oturma/tabure sağlanmalı, ara dinlenme verilmeli, uygun zemin paspası kullanılmalı.',3,6,3],
    ['Kasa','Müşteri kaynaklı şiddet, tehdit veya hırsızlık','Fiziksel/psikolojik zarar','Yaralanma, stres','Olay bildirim ve güvenlik prosedürü belirlenmeli, çalışanlara bilgilendirme yapılmalı.',1,3,15],
    ['Mağaza acil çıkış ve yangın','Mağaza içi acil çıkış kapısının kilitli olması veya uygun olmaması','Tahliyenin engellenmesi','Ölüm','Kapı kullanılacaksa kilitsiz ve panik barlı olmalı; kullanılmayacaksa levha kaldırılıp güzergâh düzenlenmeli.',1,10,40],
    ['Mağaza acil çıkış ve yangın','Acil çıkış levhalarının eski tip olması','Tahliyede yanlış yönlenme','Yaralanma','Levhalar güncel standartlara uygun yenilenmeli.',1,10,15],
    ['Mağaza acil çıkış ve yangın','Söndürücü, yangın dolabı ve acil durum butonunun önünün kapanması, yer gösterir işaretin olmaması','Yangına geç müdahale','Yaralanma, ölüm','Önü açık tutulmalı; yer gösterir levha eklenmeli; söndürücüler duvara monte edilmeli.',1,10,15],
    ['Mağaza acil çıkış ve yangın','Gizli sprinkler ve gazlı söndürme sistemi bakım kaydının bulunmaması','Sistemin devreye girmemesi','Yangın, ölüm','Bakım raporu istenmeli; sprinkler kapağı boyanmamalı ve önü kapanmamalı.',0.5,10,15],
    ['Mağaza yasal uygunluk','Kamera kaydı olup KVKK bilgilendirme levhasının bulunmaması','Hukuki uygunsuzluk','İdari yaptırım','Kamera alanları girişine KVKK aydınlatma levhası asılmalı.',1,10,1],
    ['Mağaza yasal uygunluk','Tespit öneri defterinin bulunmaması','Hukuki uygunsuzluk','İdari yaptırım','Defter temin edilip işyerinde bulundurulmalı.',1,10,1],
    ['Mağaza ortak alan','Personel dolaplarının duvara sabitlenmemesi, üstüne eşya konması','Devrilme, düşen cisim','Yaralanma','Dolaplar duvara monte edilmeli; üstüne eşya konmamalı.',3,3,7],
    ['Mağaza ortak alan','Su sebilinin priz yanında olması, temizlik etiketinin bulunmaması','Elektrik teması, hijyen','Yaralanma, hastalık','Priz korumalı veya uzakta olmalı; temizlik tarihi etiketlenmeli.',3,6,3],
    ['Genel','Soyunma, yemek ve tuvalet alanlarının kadın/erkek için uygun ve hijyenik olmaması','Bulaşıcı hastalık, uygunsuz çalışma koşulu','Hastalık, memnuniyetsizlik','Ayrı ve temiz soyunma alanı, dolaplar, sabun ve havlu sağlanmalı, temizlik takibi yapılmalı.',3,6,3],
    ['Genel','Temizlik kimyasallarının uygunsuz kullanımı ve karıştırılması','Zehirlenme, cilt ve solunum tahrişi','Yaralanma, hastalık','Kimyasallar orijinal ambalajında saklanmalı, güvenlik bilgi formu bulundurulmalı, çamaşır suyu ve asit karıştırılmamalı.',3,3,7],
    ['Genel','Havalandırma, aydınlatma ve ısı konforunun yetersizliği','Baş ağrısı, göz yorgunluğu, kas ağrısı','Sağlık sorunları','Havalandırma ve klima bakımı yapılmalı, aydınlatma yeterli ve arızasız olmalı.',3,6,3],
    ['Genel','Uyarı, yönlendirme ve güvenlik işaretlerinin eksik olması','Tehlikenin fark edilmemesi','Yaralanma','Yönetmeliğe uygun uyarı ve yönlendirme levhaları görünür yerlere konulmalı.',3,6,3]
  ];
  /* Ortak bölümler (elektrik, yangın, acil durum, ilk yardım, eğitim, sağlık, genel) her listede kullanılır; sektöre özel satırlar eklenir. */
  var ORTAK=MAGAZA.filter(function(b){ return ['Elektrik','Yangın','Acil durum','İlk yardım','Eğitim','Sağlık','Genel'].indexOf(b[0])>=0; });
  var OFIS=ORTAK.concat([
    ['Ofis','Ekranlı araçla uzun süre çalışma, uygunsuz masa-sandalye düzeni','Göz yorgunluğu, bel-boyun-bilek rahatsızlıkları','Kas-iskelet ve göz sağlığı sorunları','Ayarlanabilir sandalye, doğru ekran yüksekliği ve aydınlatma sağlanmalı; düzenli ara verilmeli, ergonomi bilgilendirmesi yapılmalı.',6,6,3],
    ['Ofis','Kablo, çanta ve kutuların yürüme yollarında bulunması','Takılma ve düşme','Yaralanma','Kablolar kanal içine alınmalı, geçiş yolları boş tutulmalı, kutu ve çanta geçişe konmamalı.',3,6,7],
    ['Ofis','Çekmece, dolap ve arşiv raflarının devrilmesi veya açık bırakılması','Çarpma, ezilme, devrilme','Yaralanma','Dolaplar duvara sabitlenmeli, çekmeceler kullanım sonrası kapatılmalı, ağır dosyalar alt rafa konmalı.',3,3,7],
    ['Ofis','Arşivde yüksek rafa tabure veya sandalyeyle çıkılması','Düşme','Yaralanma','Platformlu merdiven kullanılmalı, sandalye ve masaya çıkılmamalı.',3,3,15],
    ['Ofis','Yazıcı, fotokopi ve toner kullanımı (sıcak yüzey, toz, kağıt kesiği)','Yanık, kesik, solunum tahrişi','Hafif yaralanma, tahriş','Cihazlar havalandırılan yerde kullanılmalı, toner değişimi bilgi sahibi kişince yapılmalı, kullanım talimatı bulundurulmalı.',3,6,3],
    ['Ofis','Havalandırma ve klima filtrelerinin bakımının yapılmaması','Solunum rahatsızlığı, bulaşıcı hastalık','Hastalık','Klima ve havalandırma bakımı düzenli yapılmalı, filtreler temizlenmeli.',3,6,3],
    ['Ofis','Yetersiz aydınlatma ve ekran yansıması','Göz yorgunluğu, baş ağrısı','Sağlık sorunları','Aydınlatma yeterli düzeyde olmalı, ekran yansımaları perde ya da yerleşimle azaltılmalı.',3,6,3],
    ['Ofis','Mutfak/çay ocağında sıcak su ve elektrikli cihaz kullanımı','Haşlanma, yanık, elektrik çarpması','Yaralanma, yangın','Elektrikli cihazlar kontrol edilmeli, kullanılmadığında fişten çekilmeli, çay ocağında söndürücü bulundurulmalı.',3,6,7],
    ['Ofis','Psikososyal risk (iş yükü, stres, taciz, mobbing)','Stres, motivasyon kaybı','Psikolojik rahatsızlık','Görev tanımları açık olmalı, iş yükü dengelenmeli, şikayet ve bildirim yolu belirlenmeli.',3,6,3],
    ['Ofis','Servis ve iş seyahatleri sırasında trafik kazası','Trafik kazası','Yaralanma, ölüm','Araç bakımı yapılmalı, sürücüye kurallara uyma bilgisi verilmeli, uzun yolda mola planlanmalı.',1,3,40]
  ]);
  var YEMEK=ORTAK.concat([
    ['Mutfak','Doğal gaz ve LPG tesisatı, tüp kullanımı','Gaz kaçağı, patlama, yangın','Yaralanma, ölüm, yangın','Tesisat yetkili kişilerce kontrol edilmeli, gaz alarmı ve kesme vanası bulunmalı, tüpler sabitlenmeli.',1,6,40],
    ['Mutfak','Yağlı yüzeyler ve ocak/fırında yağ yangını','Yangın, yanık','Yaralanma, yangın','Davlumbaz ve yağ süzgeçleri düzenli temizlenmeli, mutfak tipi (K sınıfı) yangın battaniyesi ve söndürücü bulundurulmalı.',3,6,15],
    ['Mutfak','Sıcak yüzeyler, kaynar su ve yağ','Yanık, haşlanma','Yaralanma','Uygun eldiven ve önlük kullanılmalı, kapların sapları dışa çevrilmemeli, kayma önleyici ayakkabı giyilmeli.',6,6,7],
    ['Mutfak','Kesici aletler (bıçak, dilimleme makinesi, kıyma makinesi)','Kesik, ezilme, uzuv kaybı','Yaralanma, uzuv kaybı','Makinelerin koruyucuları takılı olmalı, kesici-koruyucu eldiven kullanılmalı, bıçaklar uygun yerde saklanmalı.',3,6,15],
    ['Mutfak','Islak ve yağlı zeminde kayma','Düşme, kayma','Yaralanma','Zemin kaymaz kaplama olmalı, dökülenler anında silinmeli, kaymaz ayakkabı giyilmeli.',6,6,7],
    ['Mutfak','Ağır tencere, tepsi ve gıda kolilerinin elle taşınması','Bel ve sırt rahatsızlığı','Kas-iskelet hastalığı','Taşıma araçları kullanılmalı, ağır yük paylaşılmalı, elle taşıma eğitimi verilmeli.',3,6,7],
    ['Gıda güvenliği','Soğuk zincir ve depolama sıcaklıklarına uyulmaması','Gıda zehirlenmesi','Hastalık, toplu zehirlenme','Buzdolabı ve dondurucu sıcaklıkları kayıt altında izlenmeli, çapraz bulaşmayı önleyen ayrı saklama sağlanmalı.',3,6,15],
    ['Gıda güvenliği','Personel hijyeni (el yıkama, saç-önlük, sağlık raporu/portör muayenesi)','Gıda kaynaklı hastalık bulaşması','Hastalık','Hijyen eğitimi verilmeli, el yıkama alanı ve sabun bulundurulmalı, ilgili sağlık muayeneleri yaptırılmalı.',3,6,15],
    ['Gıda güvenliği','Alerjen bilgisinin yetersizliği','Alerjik reaksiyon','Yaralanma, ölüm','Alerjen listesi hazırlanıp görevlilere öğretilmeli, ürün ve menü bilgisi açık olmalı.',1,6,15],
    ['Temizlik','Temizlik kimyasallarının karıştırılması ve uygunsuz saklanması','Zehirlenme, yanık','Yaralanma, hastalık','Kimyasallar orijinal kapta saklanmalı, SDS bulundurulmalı, eldiven ve gerekirse gözlük kullanılmalı.',3,3,7],
    ['Havalandırma','Mutfakta ısı, buhar ve duman, yetersiz havalandırma','Isı stresi, solunum rahatsızlığı','Sağlık sorunları','Davlumbaz ve havalandırma bakımı yapılmalı, sıcak ortamda mola ve su sağlanmalı.',6,6,3],
    ['Zararlı','Haşere ve kemirgen','Gıda bulaşması, hastalık','Hastalık','İlaçlama sözleşmesi ve kayıtları bulunmalı, giriş noktaları kapatılmalı, atıklar kapalı kaplarda tutulmalı.',3,6,7]
  ]);
  var OKUL=ORTAK.concat([
    ['Okul',"Merdiven, korkuluk ve koridorlarda öğrenci kalabalığı, itişme ve koşma","Düşme, çarpma, ezilme","Yaralanma, kırık","Korkuluk ve kaydırmaz bant tam olmalı, teneffüs nöbeti tutulmalı, koşma ve itişme engellenmeli, aydınlatma yeterli olmalı.",6,6,7],
    ['Okul',"Sınıf, koridor ve acil çıkış yollarının eşya ile kapalı veya kilitli olması","Tahliye gecikmesi, ezilme","Yaralanma, ölüm","Çıkışlar serbest tutulmalı, kapılar içeriden kilitsiz olmalı, tahliye planı asılmalı, düzenli kontrol edilmeli.",1,6,40],
    ['Okul',"Üst kat pencere, balkon ve camların sınırlayıcı veya koruma olmadan kullanılması","Düşme, cam kesiği","Yaralanma, ölüm","Pencere sınırlayıcı takılmalı, kırık cam hemen değiştirilmeli, camlara koruyucu film uygulanmalı.",1,6,40],
    ['Okul',"Dolap, kitaplık, projeksiyon ve akıllı tahtanın sabitlenmemesi","Devrilme, düşme, ezilme","Yaralanma","Ağır eşya duvara sabitlenmeli, ağır malzeme alt rafa konmalı, depremde devrilmeye karşı önlem alınmalı.",3,6,15],
    ['Okul',"Fen ve kimya laboratuvarında kimyasal ve deney kullanımı","Yanık, zehirlenme, göz sıçraması, yangın","Yaralanma, hastalık","Kimyasallar etiketli ve kilitli dolapta saklanmalı, KKD (gözlük, önlük, eldiven) kullanılmalı, öğrenci gözetimsiz bırakılmamalı, atık ayrı toplanmalı.",3,3,15],
    ['Okul',"Spor salonu, bahçe ve oyun alanındaki ekipman ve zemin","Çarpma, düşme, burkulma, devrilme","Yaralanma, kırık","Kale ve potalar sabitlenmeli, bozuk ekipman kullanıma kapatılmalı, zemin düzenli kontrol edilmeli, ders öncesi ısınma yapılmalı.",6,6,7],
    ['Okul',"Kantin ve yemekhanede gıda hijyeni, sıcak yüzey ve gaz kullanımı","Gıda zehirlenmesi, yanık, gaz kaçağı, yağ yangını","Hastalık, yaralanma, yangın","Hijyen kuralları ve ısı kaydı uygulanmalı, gaz tesisatı yetkili kişilerce bakılmalı, yangın battaniyesi ve söndürücü bulunmalı.",3,6,15],
    ['Okul',"Okul servis araçlarına binme-inme ve okul önü trafik","Araç çarpması, kapıya sıkışma, öğrencinin araçta unutulması","Yaralanma, ölüm","Rehber personel ve yoklama sistemi olmalı, indirme-bindirme alanı belirlenmeli, araç bakımı yapılmalı.",3,6,40],
    ['Okul',"Okul giriş-çıkışında ziyaretçi ve yetkisiz kişi kontrolünün yapılmaması","Saldırı, kayıp öğrenci","Yaralanma, psikolojik etki","Giriş kontrolü ve ziyaretçi kaydı tutulmalı, nöbet düzeni kurulmalı, öğrenci çıkışı kuralla yapılmalı.",3,3,15],
    ['Okul',"Kalorifer kazanı, soba ve kombi ile ısıtma, havalandırma yetersizliği","Karbonmonoksit zehirlenmesi, yangın, patlama","Ölüm, yaralanma","Yıllık bakım yapılmalı, havalandırma ve CO dedektörü olmalı, kazan dairesine yetkisiz giriş engellenmeli.",1,6,40],
    ['Okul',"Elektrik panosu, priz ve kabloların öğrenci erişiminde olması","Elektrik çarpması, yangın","Yaralanma, yangın","Pano kilitli olmalı, priz koruyucu takılmalı, kablolar sabitlenmeli, topraklama ve kaçak akım rölesi kontrol edilmeli.",3,6,15],
    ['Okul',"Temizlik kimyasallarının öğrencinin ulaşabileceği yerde saklanması","Zehirlenme, sıçrama","Hastalık, yaralanma","Kimyasallar kilitli dolapta ve etiketli saklanmalı, güvenlik bilgi formu bulundurulmalı.",3,3,15],
    ['Okul',"Öğrenci sağlık acilleri (alerji, astım, bayılma) ve ilk yardıma hazırlıksızlık","Müdahale gecikmesi","Yaralanma, ölüm","Her katta ilk yardım dolabı olmalı, ilk yardımcı görevlendirilmeli, öğrencinin sağlık bilgisi öğretmene iletilmeli.",3,3,40],
    ['Okul',"Öğretmen ve personelde uzun süre ayakta kalma, ses yorgunluğu, öğrenci veya veli kaynaklı şiddet","Varis, ses kısıklığı, psikolojik rahatsızlık","Meslek hastalığı, stres","Dinlenme düzeni ve mola sağlanmalı, şiddet bildirim prosedürü uygulanmalı, destek ve eğitim verilmeli.",6,6,3],
    ['Okul',"Okulda acil durum planı, tatbikat ve öğrenci sayım düzeninin eksik olması","Panik, tahliye gecikmesi, kayıp öğrenci","Yaralanma, ölüm","Acil durum ekipleri belirlenmeli, tatbikat yılda en az bir kez yapılmalı, sınıf listesiyle sayım yapılmalı.",3,3,40],
    ['Okul',"Anaokulu ve kreşte küçük parça, kapı, priz ve bakım hijyeni","Yutma, boğulma, parmak sıkışması, bulaşıcı hastalık","Yaralanma, hastalık","Yaşa uygun oyuncak seçilmeli, kapı koruyucu ve priz kapağı takılmalı, bakım hijyeni uygulanmalı, çocuk yoklaması yapılmalı.",3,6,15]
  ]);
  var LISTELER=[['Mağaza',MAGAZA],['Ofis',OFIS],['Yemekhane / mutfak',YEMEK],['Okul / eğitim kurumu',OKUL]];
  /* Şubede mutlaka cevaplanacak sorular: puanların doğru verilmesi için bilgi gerekir. Cevaplanmayan soru PDF'te "CEVAPLANMADI" yazar. [id, soru] */
  var SORU_ORTAK=[['calisan','Çalışan sayısı ve vardiya düzeni nedir?'],['alan','Şube alanı (m²) ve kat sayısı nedir?'],['sondurucu','Kaç söndürücü var; türü, ağırlığı ve kontrol tarihi nedir?'],['sistem','Yangın algılama, sprinkler veya gazlı söndürme sistemi için güncel bakım belgesi var mı?'],['cikis','Acil çıkış kapıları açılabiliyor mu; çıkış yolları açık mı?'],['ilkyardim','İlk yardım çantası nerede, tarihi geçmiş malzeme var mı; ilkyardımcı kim?'],['defter','Tespit öneri defteri işyerinde mevcut mu?'],['kamera','Kamera var mı; KVKK bilgilendirmesi asılı mı?'],['onceki','Önceki tespitlerden hangileri giderildi?']];
  var SORU_MAGAZA=[['kabin','Prova kabini kapıları içeriden açılıyor mu; kapı altı boşluğu yaklaşık kaç cm?'],['vitrin','Vitrin paneli veya büyük görseli kim, nasıl sabitlemiş?'],['merdiven','Seyyar merdiven standartlara uygun mu; gergisi var mı?'],['depopano','Elektrik panosu nerede; önünde yanıcı malzeme var mı?']];
  var SORU_OFIS=[['ekran','Ekranlı araçla günde kaç saat çalışan var; masa ve sandalye ayarlanabilir mi?']];
  var SORU_YEMEK=[['gaz','Doğalgaz/LPG tesisat kontrol belgesi var mı; kaçak algılama dedektörü var mı?'],['davlumbaz','Davlumbaz ve yağ filtresi ne sıklıkla temizleniyor?']];
  var SORULAR=[['Mağaza',SORU_ORTAK.concat(SORU_MAGAZA)],['Ofis',SORU_ORTAK.concat(SORU_OFIS)],['Yemekhane / mutfak',SORU_ORTAK.concat(SORU_YEMEK)]];
  function coz(ham){ var o=null; try{ o=ham?JSON.parse(ham):null; }catch(e){} if(!o||typeof o.y!=='object'||!o.y) o={v:1,y:{}}; return o; }
  function oku(){ return coz(localStorage.getItem(ANAHTAR)); }
  function yaz(o){ try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); } if(window.Esitle&&window.Esitle.degisti) window.Esitle.degisti(); }
  function say(v){ return parseFloat(String(v).replace(',','.'))||0; }
  function puan(o,f,s){ return Math.round(say(o)*say(f)*say(s)*100)/100; }
  function sinifi(r){ if(!r) return ''; if(r>400) return 'Tolerans gösterilemez'; if(r>200) return 'Esaslı risk'; if(r>70) return 'Önemli risk'; if(r>20) return 'Olası risk'; return 'Önemsiz risk'; }
  function sayiYaz(r){ return String(r).replace('.',','); }
  function bugun(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function tr(v){ var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||''); return m?m[3]+'.'+m[2]+'.'+m[1]:(v||''); }
  function gecerlilik(t,sinif){ var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(t||''); var y=SINIF[sinif]; if(!m||!y) return ''; return tr((+m[1]+y)+'-'+m[2]+'-'+m[3]); }
  function bosKayit(){ return {tarih:bugun(),sinif:'Az tehlikeli',sgk:'',ekip:{},rows:[],sorular:{},soruGrup:'0'}; }
  function yeniSatir(b){ return {id:'r'+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36),bolum:(b&&b[0])||'',faaliyet:'',tehlike:(b&&b[1])||'',risk:(b&&b[2])||'',sonuc:(b&&b[3])||'',etk:'Çalışanlar, müşteriler',mevcut:'',onlem:(b&&b[4])||'',sorumlu:'İşveren / işveren vekili',termin:'',o:b?String(b[5]).replace('.',','):'3',f:b?String(b[6]).replace('.',','):'3',s:b?String(b[7]).replace('.',','):'7',o2:'1',f2:b?String(b[6]).replace('.',','):'3',s2:b?String(b[7]).replace('.',','):'7'}; }

  function sayfa(UI,fid,sube){
    var E=UI.E, ana=document.getElementById('ana'), F=fid?UI.firma(fid):null;
    if(!F){ location.replace('#evrak'); return; }
    var yer=fid+'|'+(sube||''), ad=UI.firmaAd(F)+(sube?' · '+sube:'');
    UI.sayfa('Risk analizi taslağı','Fine-Kinney yöntemi: '+ad+'. Satırları şubede gözlemle kontrol edip düzeltin; onay ekibindedir.',[['Şube evrakları','#evrak/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~')]]);
    try{ window.Sektor.uyari(UI,fid,sube,ana); }catch(e){}
    try{ window.BelgeDurum.kutu(UI,yer,'risk',ana); }catch(e){}
    function K(){ var o=oku(); if(!o.y[yer]) o.y[yer]=bosKayit(); return o; }
    function kaydet(o){ try{ yaz(o); durum.textContent=''; }catch(e){ durum.textContent=e.message; } }
    var durum=E('p','not'); durum.setAttribute('role','status');
    ana.appendChild(E('p','bilgi','Bu bir taslaktır: puanları ve önlemleri şubedeki gözlemlerinize göre siz belirlersiniz. Kayıtlar yalnızca bu cihazda tutulur. Hukuki bir değerlendirme değildir; Risk Değerlendirmesi Yönetmeliği gereği değerlendirme, ekip tarafından işyerinde yapılır ve imzalanır.'));
    var ust=E('div','form'); ana.appendChild(ust);
    function alan(yer2,ad2,el){ var l=E('label','alt-alan'); l.appendChild(E('span',null,ad2)); l.appendChild(el); yer2.appendChild(l); return el; }
    var r0=K().y[yer];
    var iT=document.createElement('input'); iT.type='date'; iT.value=r0.tarih||''; alan(ust,'Hazırlanma tarihi',iT);
    var sS=document.createElement('select'); Object.keys(SINIF).forEach(function(k){ var op=E('option',null,k); op.value=k; if(k===r0.sinif) op.selected=true; sS.appendChild(op); }); alan(ust,'Tehlike sınıfı',sS);
    var iG=document.createElement('input'); iG.value=r0.sgk||''; iG.placeholder='SGK sicil no (isteğe bağlı)'; alan(ust,'SGK sicil no',iG);
    var gec=E('p','not'); ust.appendChild(gec);
    function gecYaz(){ var g=gecerlilik(iT.value,sS.value); gec.textContent=g?'Azami yenileme tarihi: '+g+' (yönetmelikte '+SINIF[sS.value]+' yıl).':''; }
    function ustKaydet(){ var o=K(); var k=o.y[yer]; k.tarih=iT.value; k.sinif=sS.value; k.sgk=iG.value.trim(); kaydet(o); gecYaz(); }
    [iT,sS,iG].forEach(function(e){ e.addEventListener('change',ustKaydet); }); gecYaz();

    var bar=E('div','islemler'); ana.appendChild(bar); ana.appendChild(durum);
    function dugme(ad2,fn,sn){ var b=E('button',sn||'dugme',ad2); b.type='button'; b.addEventListener('click',fn); bar.appendChild(b); return b; }
    var kutuHazir=E('details','depo-grup'); kutuHazir.appendChild(E('summary',null,'Hazır tehlike listelerinden ekle')); ana.appendChild(kutuHazir);
    var kutuSoru=E('details','depo-grup'), sumSoru=E('summary'); kutuSoru.appendChild(sumSoru); ana.appendChild(kutuSoru);
    function soruCiz(){
      kutuSoru.querySelectorAll('.sq').forEach(function(x){ x.remove(); });
      var kap=E('div','form sq'); kutuSoru.appendChild(kap);
      var k0=K().y[yer]; if(!k0.sorular) k0.sorular={};
      var g=+(k0.soruGrup||0), SL=SORULAR[g][1], dolu=0; SL.forEach(function(q){ if((k0.sorular[q[0]]||'').trim()) dolu++; });
      sumSoru.textContent='Şubede mutlaka cevaplanacak sorular ('+dolu+' / '+SL.length+' cevaplandı)';
      var sg=document.createElement('select'); SORULAR.forEach(function(x,i){ var op=E('option',null,x[0]); op.value=String(i); if(i===g) op.selected=true; sg.appendChild(op); });
      alan(kap,'Soru grubu',sg); sg.addEventListener('change',function(){ var o=K(); o.y[yer].soruGrup=sg.value; kaydet(o); soruCiz(); });
      kap.appendChild(E('p','not','Puanların doğru verilmesi için bu bilgiler gerekir. Cevaplanmayan sorular PDF\'te "CEVAPLANMADI" olarak görünür.'));
      SL.forEach(function(q){ var t=document.createElement('textarea'); t.rows=2; t.value=k0.sorular[q[0]]||''; alan(kap,q[1],t); t.addEventListener('change',function(){ var o=K(); var kk=o.y[yer]; if(!kk.sorular) kk.sorular={}; kk.sorular[q[0]]=t.value.trim(); kaydet(o); var d2=0; SL.forEach(function(z){ if((kk.sorular[z[0]]||'').trim()) d2++; }); sumSoru.textContent='Şubede mutlaka cevaplanacak sorular ('+d2+' / '+SL.length+' cevaplandı)'; }); });
    }
    soruCiz();
    var secL=document.createElement('select'); LISTELER.forEach(function(x,i){ var op=E('option',null,x[0]); op.value=String(i); secL.appendChild(op); }); var lSec=E('label'); lSec.appendChild(E('span',null,'Liste')); lSec.appendChild(secL); kutuHazir.appendChild(lSec); secL.addEventListener('change',function(){ hazirCiz(); });
    var liste=E('div'); ana.appendChild(liste);
    function hazirCiz(){
      kutuHazir.querySelectorAll('.hz').forEach(function(x){ x.remove(); });
      var kap=E('div','form hz'); kutuHazir.appendChild(kap);
      kap.appendChild(E('p','not','Şubede gördüğünüz veya kontrol etmek istediğiniz tehlikeleri işaretleyin. Puanlar öneridir, eklendikten sonra düzenlenir.'));
      var secili={}, bolum='';
      var AKT=LISTELER[+secL.value][1];
      AKT.forEach(function(b,i){
        if(b[0]!==bolum){ bolum=b[0]; kap.appendChild(E('h3',null,bolum)); }
        var l=E('label','secim'), c=document.createElement('input'); c.type='checkbox'; c.addEventListener('change',function(){ secili[i]=c.checked; });
        l.appendChild(c); l.appendChild(E('span',null,' '+b[1])); kap.appendChild(l);
      });
      var ekle=E('button','dugme ana','İşaretlileri ekle'); ekle.type='button'; kap.appendChild(ekle);
      ekle.addEventListener('click',function(){ var o=K(), k=o.y[yer], n=0; Object.keys(secili).forEach(function(i){ if(secili[i]){ k.rows.push(yeniSatir(AKT[+i])); n++; } }); if(!n){ durum.textContent='Önce eklenecek tehlikeleri işaretleyin.'; return; } kaydet(o); kutuHazir.open=false; hazirCiz(); satirlar(); durum.textContent=n+' satır eklendi. Puanları ve önlemleri şubenize göre kontrol edin.'; });
    }
    hazirCiz();
    dugme('Boş satır ekle',function(){ var o=K(); o.y[yer].rows.push(yeniSatir(null)); kaydet(o); satirlar(); });
    dugme('RD soruları',function(){ location.hash='#rdsoru/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~'); });
    dugme('PDF al',function(){ var k=K().y[yer]; if(!k.rows.length){ durum.textContent='Önce satır ekleyin.'; return; } if(!window.Sektor.sinifOnay(k.sinif)) return; yazdir(ad,k,F); },'dugme ana');
    dugme('Excel indir',function(){ var k=K().y[yer]; if(!k.rows.length){ durum.textContent='Önce satır ekleyin.'; return; } if(!window.Sektor.sinifOnay(k.sinif)) return; excel(ad,k).then(function(b){ window.Rapor.indir(b,'Risk analizi - '+ad.replace(/[\\\/:*?"<>|]+/g,' ')+'.xlsx'); durum.textContent='Excel indirildi.'; },function(e){ durum.textContent='Excel hazırlanamadı: '+(e&&e.message||e); }); });

    var ekipK=E('details','depo-grup'); ekipK.appendChild(E('summary',null,'Risk değerlendirme ekibi (PDF imza alanı)')); ana.appendChild(ekipK);
    var ekipI=E('div','form'); ekipK.appendChild(ekipI);
    EKIP.forEach(function(g){ var i=document.createElement('input'); i.value=(r0.ekip||{})[g]||''; i.placeholder='Ad soyad (isteğe bağlı)'; alan(ekipI,g,i); i.addEventListener('change',function(){ var o=K(); o.y[yer].ekip[g]=i.value.trim(); kaydet(o); }); });

    function secim(tablo,deger,ad2,hedef,fn){ var s=document.createElement('select'); tablo.forEach(function(t){ var op=E('option',null,t[0]+' · '+t[1]); op.value=t[0]; if(t[0]===String(deger)) op.selected=true; s.appendChild(op); }); s.addEventListener('change',fn); alan(hedef,ad2,s); return s; }
    function satirlar(){
      liste.textContent=''; var k=K().y[yer];
      if(!k.rows.length){ liste.appendChild(E('p','not','Henüz satır yok. Hazır listeden ekleyin ya da boş satır açın.')); return; }
      k.rows.forEach(function(r,idx){
        var d=E('details','depo-grup'), sm=E('summary'); d.appendChild(sm);
        var ic=E('div','form'); d.appendChild(ic);
        function ozet(){ var p=puan(r.o,r.f,r.s), p2=puan(r.o2,r.f2,r.s2); sm.textContent=(idx+1)+'. '+(r.tehlike||'(tehlike yazılmadı)')+' — '+sayiYaz(p)+' '+sinifi(p)+' → '+sayiYaz(p2)+' '+sinifi(p2); }
        function kay(){ var o=K(); var h=o.y[yer].rows.filter(function(x){ return x.id===r.id; })[0]; if(h){ Object.keys(r).forEach(function(a){ h[a]=r[a]; }); kaydet(o); } ozet(); }
        function metin(a,ad2,uzun){ var e=document.createElement(uzun?'textarea':'input'); if(uzun) e.rows=3; e.value=r[a]||''; alan(ic,ad2,e); e.addEventListener('change',function(){ r[a]=e.value.trim(); kay(); }); return e; }
        metin('bolum','Bölüm'); metin('faaliyet','Faaliyet'); metin('tehlike','Tehlike',true); metin('risk','Tespit edilen risk',true); metin('sonuc','Tehlikenin sonucu'); metin('etk','Etkilenecek kişiler'); metin('mevcut','Mevcut durum (şubede gördüğünüz)',true); metin('onlem','Düzeltici ve önleyici tedbirler',true); metin('sorumlu','Sorumlu kişi / bölüm');
        var t=document.createElement('input'); t.type='date'; t.value=r.termin||''; alan(ic,'Termin tarihi',t); t.addEventListener('change',function(){ r.termin=t.value; kay(); });
        ic.appendChild(E('h3',null,'Mevcut durum puanı'));
        secim(OLAS,r.o,'Olasılık',ic,function(){ r.o=this.value; kay(); }); secim(FREK,r.f,'Frekans',ic,function(){ r.f=this.value; kay(); }); secim(SIDD,r.s,'Şiddet',ic,function(){ r.s=this.value; kay(); });
        ic.appendChild(E('h3',null,'Önlem sonrası puan'));
        secim(OLAS,r.o2,'Olasılık',ic,function(){ r.o2=this.value; kay(); }); secim(FREK,r.f2,'Frekans',ic,function(){ r.f2=this.value; kay(); }); secim(SIDD,r.s2,'Şiddet',ic,function(){ r.s2=this.value; kay(); });
        var sil=E('button','dugme','Bu satırı sil'); sil.type='button'; sil.addEventListener('click',function(){ if(!window.confirm('Bu satır silinsin mi?')) return; var o=K(); o.y[yer].rows=o.y[yer].rows.filter(function(x){ return x.id!==r.id; }); kaydet(o); satirlar(); }); ic.appendChild(sil);
        ozet(); liste.appendChild(d);
      });
    }
    satirlar();
  }

  var RENK={'Tolerans gösterilemez':['#8b0000','#fff'],'Esaslı risk':['#e53935','#fff'],'Önemli risk':['#ffb300','#000'],'Olası risk':['#fff176','#000'],'Önemsiz risk':['#a5d6a7','#000']};
  function soruBolum(k){ var SL=(SORULAR[+(k.soruGrup||0)]||SORULAR[0])[1], C=k.sorular||{}; return {id:'sorular',ad:'Cevaplanacak sorular',kisa:'Sorular',bos:'',sutunlar:[{ad:'Soru',gen:30},{ad:'Cevap',gen:30}],satirlar:SL.map(function(q){ var c=(C[q[0]]||'').trim(); return [q[1],c||'CEVAPLANMADI']; })}; }
  function excel(ad,k){
    var S=k.rows.slice().sort(function(a,b){ return puan(b.o,b.f,b.s)-puan(a.o,a.f,a.s); });
    var sut=[['No',4],['Bölüm / faaliyet',10],['Tehlike',14],['Risk ve sonuç',12],['Etkilenen',8],['Mevcut durum',10],['O',3],['F',3],['Ş',3],['Risk',5],['Sınıf',9],['Düzeltici ve önleyici tedbirler',16],['Sorumlu / termin',8],['O',3],['F',3],['Ş',3],['Risk',5],['Sınıf',9]];
    var satir=S.map(function(r,i){ var p=puan(r.o,r.f,r.s), p2=puan(r.o2,r.f2,r.s2); return [String(i+1),[r.bolum,r.faaliyet].filter(Boolean).join(' / '),r.tehlike||'',[r.risk,r.sonuc].filter(Boolean).join('; '),r.etk||'',r.mevcut||'',String(r.o),String(r.f),String(r.s),sayiYaz(p),sinifi(p),r.onlem||'',[r.sorumlu,tr(r.termin)].filter(Boolean).join(' / '),String(r.o2),String(r.f2),String(r.s2),sayiYaz(p2),sinifi(p2)]; });
    return Promise.resolve(window.Rapor.excel({baslik:'Risk Değerlendirmesi (Fine-Kinney) - Taslak',notlar:[ad+' · Tehlike sınıfı: '+k.sinif+' · Hazırlanma: '+tr(k.tarih)+' · Azami yenileme: '+gecerlilik(k.tarih,k.sinif)+(k.sgk?' · SGK sicil: '+k.sgk:''),'Risk = Olasılık x Frekans x Şiddet. 400 üstü tolerans gösterilemez, 200 ve üstü esaslı, 70 ve üstü önemli, 20 ve üstü olası, 20 altı önemsiz risk.'],bolumler:[{id:'risk',ad:'Risk tablosu',kisa:'Risk tablosu',bos:'',sutunlar:sut.map(function(c){ return {ad:c[0],gen:c[1]}; }),satirlar:satir},soruBolum(k)]}));
  }
  function yazdir(ad,k,F){
    var y=document.getElementById('yazdir'); if(!y){ y=document.createElement('div'); y.id='yazdir'; document.body.appendChild(y); }
    y.textContent=''; y.className='risk';
    function el(t,v,yer){ var e=document.createElement(t); if(v!=null) e.textContent=String(v); (yer||y).appendChild(e); return e; }
    var lg=F&&F.logos&&F.logos.firma; if(lg&&lg.mode==='img'&&lg.data){ var im=document.createElement('img'); im.src=lg.data; im.alt=''; im.style.cssText='max-height:42px;max-width:180px;display:block;margin-bottom:4px'; y.appendChild(im); }
    el('h1','Risk Değerlendirmesi (Fine-Kinney) - Taslak');
    el('p',ad+' · Tehlike sınıfı: '+k.sinif+' · Hazırlanma: '+tr(k.tarih)+' · Azami yenileme: '+gecerlilik(k.tarih,k.sinif)+(k.sgk?' · SGK sicil: '+k.sgk:''));
    el('p','Risk = Olasılık x Frekans x Şiddet. 400 üstü tolerans gösterilemez, 200-400 esaslı, 70-200 önemli, 20-70 olası, 20 altı önemsiz risk.');
    var t=el('table','sik'), th=el('tr',null,el('thead',null,t));
    ['No','Bölüm / faaliyet','Tehlike','Risk ve sonuç','Etkilenen','Mevcut durum','O','F','Ş','Risk','Sınıf','Düzeltici ve önleyici tedbirler','Sorumlu / termin','O','F','Ş','Risk','Sınıf'].forEach(function(h){ el('th',h,th); });
    var tb=el('tbody',null,t);
    k.rows.slice().sort(function(a,b){ return puan(b.o,b.f,b.s)-puan(a.o,a.f,a.s); }).forEach(function(r,i){
      var tr1=el('tr',null,tb), p=puan(r.o,r.f,r.s), p2=puan(r.o2,r.f2,r.s2);
      [i+1,[r.bolum,r.faaliyet].filter(Boolean).join(' / '),r.tehlike,[r.risk,r.sonuc].filter(Boolean).join('; '),r.etk,r.mevcut,r.o,r.f,r.s,sayiYaz(p),sinifi(p),r.onlem,[r.sorumlu,tr(r.termin)].filter(Boolean).join(' / '),r.o2,r.f2,r.s2,sayiYaz(p2),sinifi(p2)].forEach(function(v,ix){ var td=el('td',v,tr1); var c=(ix===9||ix===10)?RENK[sinifi(p)]:((ix===16||ix===17)?RENK[sinifi(p2)]:null); if(c){ td.style.backgroundColor=c[0]; td.style.color=c[1]; td.style.fontWeight='bold'; } });
    });
    (function(){ var g=+(k.soruGrup||0), SL=(SORULAR[g]||SORULAR[0])[1], C=k.sorular||{}; el('h2','Cevaplanması gereken sorular');
      var ts=el('table'), hs=el('tr',null,el('thead',null,ts)); ['Soru','Cevap'].forEach(function(h){ el('th',h,hs); });
      var bs=el('tbody',null,ts); SL.forEach(function(q){ var r1=el('tr',null,bs); el('td',q[1],r1); var c=(C[q[0]]||'').trim(); var td=el('td',c||'CEVAPLANMADI',r1); if(!c) td.style.fontWeight='bold'; }); })();
    el('h2','Risk değerlendirme ekibi');
    var te=el('table'), ht=el('tr',null,el('thead',null,te)); ['Görev','Ad soyad','İmza'].forEach(function(h){ el('th',h,ht); });
    var tb2=el('tbody',null,te); EKIP.forEach(function(g){ var r1=el('tr',null,tb2); el('td',g,r1); el('td',(k.ekip||{})[g]||'',r1); el('td','',r1).style.height='28px'; });
    var onceki=document.title; document.title='Risk analizi - '+ad; window.print(); document.title=onceki;
  }
  window.addEventListener('hashchange',function(){ var y=document.getElementById('yazdir'); if(y&&y.className==='risk') y.remove(); });
  return {sayfa:sayfa,coz:coz,MAGAZA:MAGAZA,OFIS:OFIS,YEMEK:YEMEK,SORULAR:SORULAR,puan:puan,sinifi:sinifi};
})();
