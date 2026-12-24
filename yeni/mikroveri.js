/* Temel İSG mikro eğitim modülleri (5-10 dk). EgitimIcerik.konular'a eklenir; slayt + etkinlik + kısa sınav.
   Genel bilgidir; işyerine özgü kısmı eğitimi veren uzman ekler. Hiçbir kaydı YAZMAZ. */
(function(){
  var M=[
  {id:'m-tehlike',grup:'Genel',dk:6,ad:'Tehlike ve risk nedir',kim:'Tüm çalışanlar',sl:[
    ['Neden öğreniyoruz','İş kazalarının çoğu önlenebilir.\nÖnlemenin ilk adımı tehlikeyi görmek.'],
    ['Tehlike','Zarar verme potansiyeli olan her şey.\nÖrnek: kaygan zemin, açık kablo, ağır koli, kimyasal.'],
    ['Risk','Tehlikenin zarar verme ihtimali ve zararın büyüklüğü.\nAynı tehlike, sık karşılaşılıyorsa ve sonucu ağırsa risk yüksektir.'],
    ['Risk nasıl azalır','Önce tehlikeyi ortadan kaldırın veya değiştirin.\nOlmuyorsa ayırın, yönlendirin, uyarı koyun.\nSon çare koruyucu donanımdır (KKD).'],
    ['Sizin göreviniz','Gördüğünüz tehlikeyi amirinize bildirin.\nGüvenli olmayan bir işi "idare eder" diye yapmayın.']],
   uyg:'Bulunduğunuz yere 2 dakika bakın. Üç tehlike bulun. Her biri için "ne olabilir, nasıl önlenir" konuşun.',
   q:[['Tehlike nedir?',['Zarar verme potansiyeli','Yapılan kaza','Verilen ceza'],0],
      ['Risk azaltmada ilk adım hangisi?',['KKD vermek','Tehlikeyi ortadan kaldırmak','Uyarı yazmak'],1],
      ['Tehlike görünce ne yapılır?',['Amire bildirilir','Kimseye söylenmez','Yarın bakılır'],0]]},
  {id:'m-haklar',grup:'Genel',dk:6,ad:'Çalışanın hak ve sorumlulukları',kim:'Tüm çalışanlar',sl:[
    ['Haklarınız','Güvenli ve sağlıklı bir işyerinde çalışma.\nİSG eğitimi alma.\nSağlık gözetimi ve gerekli koruyucu donanım.'],
    ['Bildirme hakkı','Tehlike veya eksik görürseniz bildirebilirsiniz.\nBildirdiğiniz için olumsuz bir işleme tabi tutulamazsınız.'],
    ['Çalışmayı durdurma','Ciddi ve yakın bir tehlike varsa amirinize bildirip çalışmayı durdurabilirsiniz.\nKendinizi ve başkalarını tehlikeye atmayın.'],
    ['Sorumluluklarınız','Eğitime katılmak, talimatlara uymak.\nKKD verildiyse kullanmak.\nMakine ve donanımı amacına uygun kullanmak.'],
    ['Birbirimizi koruyoruz','Güvenlik donanımını bozmayın, devre dışı bırakmayın.\nBir arkadaşınız riskli çalışıyorsa nazikçe uyarın.']],
   uyg:'"Ben ne zaman çalışmayı durdururdum?" sorusuna her katılımcı bir örnek versin.',
   q:[['KKD verildiğinde ne yapılır?',['Kullanılır','Dolapta saklanır','İsteğe bağlıdır'],0],
      ['Ciddi ve yakın tehlikede ne yapılır?',['Çalışmaya devam edilir','Amire bildirilip çalışma durdurulur','Beklenir'],1],
      ['Eğitime katılmak kimin görevidir?',['Yalnız amirin','Çalışanın da','Kimsenin'],1]]},
  {id:'m-duzen',grup:'Genel',dk:5,ad:'İşyeri düzeni ve temizlik',kim:'Tüm çalışanlar',sl:[
    ['Düzen güvenliktir','Dağınık işyerinde takılma, düşme ve yangın riski artar.'],
    ['Yollar ve çıkışlar','Yürüme yolu ve acil çıkış önü her zaman boş.\nKoli, araç ve eşya bırakılmaz.'],
    ['Zemin','Dökülen sıvı hemen silinir, uyarı levhası konur.\nKablo yoldan geçmez; geçmesi gerekiyorsa korumalıdır.'],
    ['Malzeme istifi','Ağır malzeme alta, hafif üste.\nİstif devrilmeyecek yükseklikte olmalı.'],
    ['Atıklar','Atık ve çöp biriktirilmez.\nYanıcı atık (karton, ambalaj) çıkış ve panolardan uzak tutulur.']],
   uyg:'İşyerinde acil çıkış ve elektrik panosu önünü beraber kontrol edin. Sorun varsa hemen düzeltin.',
   q:[['Acil çıkış önüne ne konur?',['Hiçbir şey','Boş koliler','Reyon fazlası'],0],
      ['Dökülen sıvı için ilk iş?',['Beklenir','Silinir ve uyarı konur','Üstünden geçilir'],1],
      ['Ağır malzeme nereye konur?',['Üst rafa','Alt rafa','Fark etmez'],1]]},
  {id:'m-kaza',grup:'Genel',dk:7,ad:'İş kazası ve ramak kala',kim:'Tüm çalışanlar',sl:[
    ['İş kazası','İşte veya işle bağlantılı olarak çalışanı yaralayan veya sağlığını bozan olay.'],
    ['Ramak kala','Kazaya yol açabilecek ama kimsenin yaralanmadığı olay.\nKaza geçirmeden aldığımız bedava uyarıdır.'],
    ['Bildirim zinciri','Önce kendinizi ve yaralıyı güvene alın.\nGerekirse 112\'yi arayın.\nSonra amirinize ve İSG uzmanına bildirin.'],
    ['Neden bildirilir','Aynı olay bir daha olmasın diye nedeni bulunur.\nİş kazası SGK\'ya kazadan sonraki 3 iş günü içinde işveren tarafından bildirilir.'],
    ['Suçlamak değil öğrenmek','Amaç kişiyi suçlamak değil, nedeni bulup düzeltmek.\nBildirmemek aynı kazanın tekrarına yol açar.']],
   uyg:'Yakın zamanda yaşadığınız veya duyduğunuz bir ramak kala olayı anlatın. Neden oldu, nasıl önlenirdi?',
   q:[['Ramak kala nedir?',['Yaralanmasız ama tehlikeli olay','Ağır kaza','Hastalık'],0],
      ['Küçük kazalar bildirilir mi?',['Evet','Hayır','Yalnız ağırsa'],0],
      ['Kaza sonrası acil durumda hangi numara aranır?',['112','155','110'],0],
      ['Kaza incelemesinin amacı nedir?',['Suçlu bulmak','Tekrarını önlemek','Ceza vermek'],1]]},
  {id:'m-hastalik',grup:'Sağlık',dk:6,ad:'Meslek hastalığı ve sağlığını koruma',kim:'Tüm çalışanlar',sl:[
    ['Meslek hastalığı','Yapılan işin yol açtığı, çoğunlukla zamanla ortaya çıkan hastalık.\nÖrnek: sürekli gürültüye maruz kalmaya bağlı işitme kaybı, bel-boyun ağrıları.'],
    ['Sinsi ilerler','Hemen hissedilmez; yıllar içinde ortaya çıkar.\nErken fark edilirse ilerlemesi durdurulabilir.'],
    ['Sağlık gözetimi','İşe girişte ve periyodik olarak işyeri hekimi muayenesi yapılır.\nMuayeneye katılın ve şikâyetlerinizi söyleyin.'],
    ['Kendinizi koruyun','Doğru duruş ve düzenli mola.\nKKD kullanımı (kulak tıkacı, maske, eldiven).\nSağlıklı beslenme, uyku ve hareket.'],
    ['Şikâyet var mı?','Sürekli ağrı, öksürük, cilt tahrişi veya uyuşma varsa işyeri hekimine ve amirinize söyleyin.']],
   uyg:'Herkes yaptığı işte vücudunu en çok zorlayan hareketi söylesin; birlikte bir düzeltme önerisi bulun.',
   q:[['Meslek hastalığı nasıl ortaya çıkar?',['Çoğunlukla zamanla','Hep aniden','Hiç çıkmaz'],0],
      ['Periyodik muayene kimin kontrolünde yapılır?',['İşyeri hekimi','Amir','Güvenlik'],0],
      ['Sürekli ağrı olursa ne yapılır?',['Beklenir','Hekime ve amire söylenir','Gizlenir'],1]]},
  {id:'m-hijyen',grup:'Sağlık',dk:5,ad:'El hijyeni ve bulaşıcı hastalıklar',kim:'Tüm çalışanlar',sl:[
    ['Eller en büyük taşıyıcıdır','Mikroplar en çok ellerle bulaşır.\nTemizlik tüm işyerleri için önemlidir, özellikle yiyecek ve müşteri ile çalışırken.'],
    ['Ne zaman yıkanır','İşe başlarken, tuvaletten sonra, yemekten önce ve sonra.\nÇöp, para veya kirli malzemeye dokunduktan sonra.\nÖksürük veya hapşırıktan sonra.'],
    ['Nasıl yıkanır','Eller ıslatılır, sabunlanır, avuç içi, parmak arası ve tırnak altı ovulur.\nEn az 20 saniye ovulur, durulanır, kâğıt havluyla kurulanır.'],
    ['Hastayken','Ateş, kusma veya ishaliniz varsa amirinize haber verin ve gerekirse evde kalın.\nÖksürürken ağzınızı dirseğinizle kapatın.'],
    ['Ortak alanlar','Tuvalet, mutfak ve soyunma yerleri temiz bırakılır.\nSabun ve kâğıt havlu bitmişse bildirilir.']],
   uyg:'El yıkama adımlarını sırayla uygulayın. Sürenin 20 saniyeyi bulmasına dikkat edin.',
   q:[['El yıkama en az kaç saniye sürmeli?',['5','20','60'],1],
      ['Tuvaletten sonra ne yapılır?',['Eller yıkanır','Fark etmez','Eldiven takılır'],0],
      ['Hasta olunca ne yapılır?',['Amire haber verilir','Gizlenir','Yemek servisi yapılır'],0]]},
  {id:'m-psiko',grup:'Sağlık',dk:6,ad:'Stres, baskı ve işyerinde şiddet',kim:'Tüm çalışanlar',sl:[
    ['Ruh sağlığı da iş sağlığı','Yoğun iş temposu, baskı ve belirsizlik zamanla yorgunluk ve hata getirir.'],
    ['Stres belirtileri','Uykusuzluk, sinirlilik, dikkat dağınıklığı, sürekli yorgunluk.\nFark edince konuşun; yalnız kalmayın.'],
    ['Kötü davranış','Aşağılama, sürekli eleştiri, dışlama veya tehdit kabul edilemez.\nYaşayan veya gören kişi amirine ya da yetkili kişiye bildirir.'],
    ['Zor müşteri','Sakin kalın, sesinizi yükseltmeyin, tartışmayın.\nTehdit veya şiddet varsa uzaklaşın, yardım çağırın, güvenliğe ve amirinize bildirin.'],
    ['Birbirinize destek olun','Zor bir olay yaşayan arkadaşınızı yalnız bırakmayın.\nİşyeri hekiminden ve amirinizden destek isteyin.']],
   uyg:'"Sakin kalma" cümlelerini beraber üretin, örn. "Sizi anlıyorum, yardımcı olmaya çalışıyorum." Rol yaparak deneyin.',
   q:[['Zor müşteri sesini yükseltince ne yapılır?',['Sakin kalınır','Tartışılır','Tehdit edilir'],0],
      ['Tehdit veya şiddet varsa ne yapılır?',['Yardım çağrılır, amire bildirilir','Sessiz kalınır','Karşılık verilir'],0],
      ['Stres belirtisi hissedince?',['Gizlenir','Konuşulur ve destek istenir','İş bırakılır'],1]]},
  {id:'m-kayma',grup:'Teknik',dk:7,ad:'Kayma, takılma, düşme ve merdiven',kim:'Tüm çalışanlar',anim:[5,1],sl:[
    ['En sık kazalar','Kayma, takılma ve düşme en sık iş kazası nedenleri arasındadır.'],
    ['Kayma','Islak zemin tehlikelidir. Dökülen şeyi hemen silin, uyarı levhası koyun.\nIslak yerde koşmayın; kaymaz tabanlı ayakkabı giyin.'],
    ['Takılma','Yolda kablo, koli veya eşya bırakmayın.\nYürürken telefona bakmayın.'],
    ['Merdiven','Sandalye, koli veya masaya çıkmayın.\nMerdiveni sağlam ve düz zemine kurun, kayma önlemi olsun.\nÇıkarken yüz merdivene dönük, iki el ve bir ayak sürekli temasta.'],
    ['Yüksekte','Merdivenin üst basamağında çalışmayın.\nMümkünse ikinci kişi merdiveni tutsun.\nYorgun veya sersemse yükseğe çıkmayın.']],
   uyg:'Taşınabilir merdivenin kontrol listesini uygulayın: ayaklar, basamaklar, kilit, zemin.',
   q:[['Yüksekteki işte hangisi doğrudur?',['Sandalyeye çıkmak','Uygun merdiven kullanmak','Kolinin üstüne çıkmak'],1],
      ['Dökülen sıvı için ne yapılır?',['Silinir ve uyarı konur','Beklenir','Aşılır'],0],
      ['Merdivende hangisi doğrudur?',['Üst basamakta çalışmak','Yüz merdivene dönük çıkmak','Telefonla konuşmak'],1]]},
  {id:'m-elle',grup:'Teknik',dk:6,ad:'Elle taşıma ve doğru kaldırma',kim:'Mağaza, depo, mutfak personeli',anim:[8],sl:[
    ['Neden önemli','Yanlış kaldırma bel ve sırt incinmelerinin başlıca nedenidir.'],
    ['Önce düşünün','Yük ağır veya büyükse yardım isteyin ya da araç (el arabası, transpalet) kullanın.\nYolun açık ve zeminin kuru olduğundan emin olun.'],
    ['Doğru kaldırma','Yüke yaklaşın, ayaklar omuz genişliğinde.\nDizlerden çömelin, sırt dik.\nYükü vücuda yakın tutarak bacak gücüyle kalkın.'],
    ['Yapmayın','Belden öne eğilerek kaldırmayın.\nKaldırırken gövdeyi bükmeyin; dönmek için ayaklarınızla dönün.'],
    ['Tekrar ve mola','Çok tekrarlı işlerde sık ara verin.\nAğrı varsa devam etmeyin, söyleyin.']],
   uyg:'Boş bir kolinin üzerinde doğru kaldırma adımlarını sırayla gösterin; herkes bir kez denesin.',
   q:[['Ağır yük için ilk tercih?',['Tek başına kaldırmak','Yardım veya araç','Hızlı kaldırmak'],1],
      ['Kaldırırken hangi bölge kullanılır?',['Bacaklar','Bel','Boyun'],0],
      ['Yönü değiştirirken?',['Gövde bükülür','Ayaklarla dönülür','Hızlı savrulur'],1]]},
  {id:'m-kimyasal',grup:'Teknik',dk:7,ad:'Kimyasal ve etiket bilgisi',kim:'Temizlik, mutfak, depo personeli',anim:[2],sl:[
    ['Kimyasallar evde de işte de','Temizlik ürünleri bile doğru kullanılmazsa yaralayabilir veya zehirleyebilir.'],
    ['Etiketi okuyun','Etikette ürünün adı, tehlike simgeleri ve uyarı cümleleri bulunur.\nOkumadığınız ürünü kullanmayın.'],
    ['Güvenlik bilgi formu','Her tehlikeli kimyasalın bir güvenlik bilgi formu (GBF) vardır.\nİlk yardım, döküntü ve saklama bilgisi orada yazar.'],
    ['Asla karıştırmayın','Farklı temizlik ürünlerini birbirine karıştırmayın.\nBazı karışımlar zehirli gaz çıkarır.'],
    ['Saklama ve kullanım','Orijinal kabında saklayın; su şişesine boşaltmayın.\nEldiven ve gerekiyorsa gözlük kullanın; ortamı havalandırın.\nTemas olursa bol suyla yıkayın ve amire bildirin.']],
   uyg:'İşyerinde bir kimyasal ürün alın; etiketindeki simgeleri ve uyarıları birlikte okuyun.',
   q:[['Temizlik ürünleri birbirine karıştırılır mı?',['Hayır','Evet','Gerekirse'],0],
      ['Kimyasal nerede saklanır?',['Su şişesinde','Kendi etiketli kabında','Açık kovada'],1],
      ['Cilde temas olursa ilk iş?',['Bol suyla yıkamak','Silmek','Beklemek'],0]]},
  {id:'m-kkd',grup:'Teknik',dk:6,ad:'Kişisel koruyucu donanım (KKD)',kim:'Tüm çalışanlar',anim:[0],sl:[
    ['KKD son çaredir','Önce tehlike ortadan kaldırılır veya azaltılır.\nKKD kalan riske karşı sizi korur.'],
    ['Çeşitleri','Baret: baş. Gözlük: göz. Eldiven: el. İş ayakkabısı: ayak.\nKulak tıkacı: gürültü. Maske: toz ve gaz.\nYelek: görünürlük.'],
    ['Doğru seçim','Her iş için farklıdır; verilen KKD işe uygun olmalıdır.\nBeden ve model size uymalı.'],
    ['Doğru kullanım','İş boyunca takın; yarım takmayın.\nHasarlı veya eskiyse kullanmayın, değiştirilmesini isteyin.'],
    ['Bakım','Temiz tutun, uygun yerde saklayın.\nBaşkasıyla paylaşmayın (kulak tıkacı, maske gibi).']],
   uyg:'Katılımcılar işlerine uygun KKD\'yi seçsin ve doğru takmayı göstersin.',
   q:[['KKD kaçıncı önlemdir?',['İlk','Son çare','Gereksiz'],1],
      ['Hasarlı KKD ile ne yapılır?',['Kullanılır','Değiştirilmesi istenir','Saklanır'],1],
      ['Kulak tıkacı paylaşılır mı?',['Hayır','Evet','Bazen'],0]]},
  {id:'m-deprem',grup:'Teknik',dk:6,ad:'Deprem ve tahliye',kim:'Tüm çalışanlar',anim:[7,9],sl:[
    ['Deprem anında','Çök, kapan, tutun.\nSağlam bir masanın altına girin veya iç duvar dibinde başınızı koruyun.'],
    ['Uzak durun','Cam, raf, ayna ve asılı eşyadan uzak durun.\nAsansör kullanmayın.'],
    ['Sarsıntı bitince','Sakin olun, çevreyi kontrol edin.\nGaz, elektrik ve yangın riskine bakın.\nYetkili talimat verirse tahliye edin.'],
    ['Tahliye','Merdivenleri kullanın, koşmayın, itmeyin.\nToplanma alanına gidin; ekip sorumlusuna yoklama verin.'],
    ['Toplanma alanında','Ekip talimatı olmadan binaya dönmeyin.\nEksik kişi varsa ekip sorumlusuna söyleyin.']],
   uyg:'İşyerinin toplanma alanı ve tahliye yolunu birlikte yürüyerek gösterin.',
   q:[['Deprem anında ilk davranış?',['Çök, kapan, tutun','Asansöre binmek','Pencereye koşmak'],0],
      ['Tahliyede hangisi kullanılmaz?',['Merdiven','Asansör','Acil çıkış'],1],
      ['Tahliye sonrası ne yapılır?',['Binaya dönülür','Toplanma alanında yoklama verilir','Evlere gidilir'],1]]}
  ];
  // Mevcut konulardan mikro programa alınanlar: [id, grup, dk, animasyon dizinleri]
  var MEV=[['isbasi','Genel',8,[]],['yangin','Teknik',8,[6]],['elektrik','Teknik',7,[3]],['isaret','Teknik',5,[]],['ilkyardim','Sağlık',8,[]],['ergonomi','Teknik',6,[]]];
  var E=window.EgitimIcerik; if(!E) return;
  var TM={"m-tehlike": "isbasi", "m-haklar": "isbasi", "m-duzen": "isbasi", "m-kaza": "isbasi", "m-hastalik": "temel", "m-hijyen": "temel", "m-psiko": "temel", "m-kayma": "merdiven", "m-elle": "ergonomi", "m-kimyasal": "temel", "m-kkd": "temel", "m-deprem": "tahliye"};
  M.forEach(function(m){ m.tur=TM[m.id]||'temel'; m.mikro=true; E.konular.push(m); });
  E.konular.forEach(function(k){ MEV.forEach(function(x){ if(k.id===x[0]){ k.mikro=true; k.grup=x[1]; k.dk=x[2]; k.anim=x[3]; } }); });
  E.mikro=function(){ return E.konular.filter(function(k){ return k.mikro; }); };
})();
