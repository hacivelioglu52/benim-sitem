/* Talimatlar (iş / ekipman kullanma talimatları). Biçim:
   {id:'ornek', ad:'Başlık', kat:'Makine', amac:'...', kapsam:'...', md:['madde',...], yasak:['...'], kkd:'...', sorumlu:'...'}
   Toolbox (iş başı konuşması / eğitim notu) niteliğindeki belgeler buraya değil, toolboxveri*.js içine konur. */
window.TalimatVeri={konular:[
 {
  "id": "elletasima",
  "ad": "Elle taşıma ve kaldırma talimatı",
  "kat": "Genel",
  "amac": "Yüklerin elle taşınması sırasında sırt ve bel incinmelerini önlemek.",
  "kapsam": "Mağaza, depo ve ofiste yük kaldıran, indiren, iten, çeken veya taşıyan tüm çalışanlar.",
  "md": [
   "Yükü kaldırmadan önce ağırlığına, şekline ve tutma yerlerine bakın; bilmiyorsanız önce yerinden hafifçe oynatarak deneyin.",
   "Yük size ağır, büyük veya dengesiz geliyorsa tek başınıza kaldırmayın; yardım isteyin ya da transpalet, el arabası gibi bir araç kullanın.",
   "Yola çıkmadan önce güzergâhın açık, kuru ve aydınlık olduğundan emin olun; kapı ve köşeleri kontrol edin.",
   "Ayaklarınızı omuz genişliğinde açın, yüke yaklaşın, dizlerinizi bükerek çömelin, sırtınızı düz tutun.",
   "Yükü vücudunuza yakın tutun ve iki elle sağlam kavrayın.",
   "Yükü bacak gücüyle kaldırın; kaldırırken ve taşırken gövdenizi bükmeyin, dönmeniz gerekirse ayaklarınızla dönün.",
   "Yükü bırakırken de dizlerinizi bükerek indirin; ayağınızın, parmaklarınızın altında kalmasına dikkat edin.",
   "İki kişi taşıyorsanız önceden anlaşın, aynı anda kaldırıp indirin.",
   "Taşıma sırasında bel, sırt veya kol ağrısı hissederseniz işi bırakıp amirinize bildirin."
  ],
  "yasak": [
   "Görüşünüzü kapatan yığınlarla yürümek.",
   "Ağır yükü omuz hizasının üzerine tek başına kaldırmak.",
   "Yükü dönerek veya atarak yere bırakmak."
  ],
  "kkd": "İş ayakkabısı (burun korumalı olması önerilir), kaymaz eldiven.",
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur.",
  "gorev": [
   "satis",
   "depo",
   "istif",
   "temizlik",
   "teknik",
   "sofor",
   "bahce",
   "site", "mutfak"]
 },
 {
  "id": "manueltranspalet",
  "ad": "Manuel transpalet kullanma talimatı",
  "kat": "Makine",
  "amac": "Paletli yüklerin transpalet ile güvenli taşınması ve çalışanların ezilme, çarpma ve devrilme tehlikesine karşı korunması.",
  "kapsam": "Depo, mağaza arkası ve yükleme alanlarında manuel transpalet kullanan çalışanlar.",
  "md": [
   "Transpaleti yalnızca kullanımı gösterilmiş çalışanlar kullanır.",
   "Kullanmadan önce çatalları, tekerlekleri, kolu ve kaldırma pompasını gözle kontrol edin; arızalı transpaleti kullanmayın ve amirinize bildirin.",
   "Palet ve yükün durumuna bakın; kırık palet ya da düzensiz yük taşımayın.",
   "Çatalları paletin altına sonuna kadar sokun, yükü yerden yalnızca gerektiği kadar kaldırın.",
   "Transpaleti çekmek yerine mümkün olduğunca ittirin; yönlendirirken yükün sizi sıkıştırabileceği alandan uzak durun.",
   "Yokuşta yükle birlikte inmeyin; rampa ve eğimli yerlerde amirinizin belirlediği yöntemi uygulayın.",
   "Dönüşlerde ve köşelerde yavaşlayın; çevredeki kişileri uyarın.",
   "İş bitince çatalları indirin, transpaleti geçiş yollarını kapatmayacak şekilde belirlenen yere bırakın."
  ],
  "yasak": [
   "Transpalete binmek veya başkasını bindirmek.",
   "Çatallar yükseltilmiş hâlde yük taşımak.",
   "Anma yükünü aşan yük taşımak.",
   "Ayakları transpaletin tekerleği yönünde tutmak."
  ],
  "kkd": "Burun korumalı iş ayakkabısı, eldiven.",
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur.",
  "gorev": [
   "depo",
   "istif",
   "satis"
  ]
 },
 {
  "id": "istifmakinesi",
  "ad": "Elektrikli istif makinesi ve forklift kullanma talimatı",
  "kat": "Makine",
  "amac": "Forklift ve elektrikli istif makinesi ile yapılan taşıma işlerinde çarpma, devrilme, yük düşmesi ve ezilme kazalarını önlemek.",
  "kapsam": "Depo ve yükleme alanlarında bu araçları kullanan operatörler ve aynı alanda çalışan yayalar.",
  "md": [
   "Aracı yalnızca eğitimi alınmış, yetkilendirilmiş ve geçerli operatör belgesi olan kişiler kullanır.",
   "Her vardiya başında fren, direksiyon, korna, ışıklar, çatallar, zincirler ve hidrolik sızıntılarını kontrol edin; eksik varsa aracı kullanmayın.",
   "Koltuk kemeri bulunan araçlarda kemer takılır.",
   "Yükü araca yaklaştırın, çatalları tam yerleştirin, yükü ancak kaldırma yüksekliğine göre dengeli olarak yükseltin.",
   "Yükle giderken çatallar yere yakın ve direk hafifçe geriye eğik olsun; yük görüşü kapatıyorsa geri geri sürün.",
   "Yaya geçişlerinde, köşelerde ve kapılarda hızı düşürün, kornaya basın.",
   "Rampada yükle inerken yük yokuşun yukarı tarafında kalsın.",
   "Aracı park ederken çatalları indirin, el frenini çekin, kontağı kapatın, anahtarı çıkarın.",
   "Akülü araçların şarjı havalandırılan, belirlenmiş yerde yapılır; şarj alanında ateş yakmayın, sigara içmeyin."
  ],
  "yasak": [
   "Araçla kimseyi kaldırmak veya çatallarda insan taşımak.",
   "Yük kaldırılmış hâlde sürmek.",
   "Aracı yetkisiz kişiye vermek.",
   "Yükün altında veya çatalların önünde durmak."
  ],
  "kkd": "Burun korumalı iş ayakkabısı, uyarı yeleği; gerekirse kask.",
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur.",
  "gorev": [
   "istif",
   "depo"
  ]
 },
 {
  "id": "portatifmerdiven",
  "ad": "Portatif merdiven kullanma talimatı",
  "kat": "Yüksekte çalışma",
  "amac": "Merdivenden düşme kazalarını önlemek.",
  "kapsam": "Raf, tavan, tabela ve benzeri yüksek noktalara portatif merdivenle ulaşan tüm çalışanlar.",
  "md": [
   "Önce merdivene gerçekten gerek olup olmadığına bakın; yerden ulaşılabiliyorsa ya da platform kullanılabiliyorsa onu tercih edin.",
   "İşe uygun boyutta ve taşıma kapasitesi yeterli merdiven seçin.",
   "Kullanmadan önce basamakları, ayakları, kilitleri ve menteşeleri kontrol edin; kırık veya gevşek merdiveni kullanmayın.",
   "Merdiveni sağlam, düz ve kaymayan zemine kurun; çift taraflı merdivenin kilitlerini tam açık konuma getirin.",
   "Dayamalı merdivende eğimi yaklaşık 4’e 1 olacak şekilde ayarlayın (4 birim yükseklik için 1 birim açıklık).",
   "Çıkarken ve inerken yüzünüz merdivene dönük olsun, her an iki ayak ve bir el ya da iki el ve bir ayak ile temas halinde kalın.",
   "Elinizde ağır veya hacimli yük taşımayın; küçük aletleri kemer ya da çanta ile taşıyın.",
   "Merdivenin en üst basamağında çalışmayın; vücudunuzu merdivenin yanına taşıracak kadar uzanmayın, gerekirse merdiveni yeniden konumlandırın.",
   "Kapı önü gibi geçiş yerlerinde kullanırken çevreyi uyarın veya kapıyı kilitleyin.",
   "Rüzgârlı, ıslak ya da kaygan zeminde kullanmayın."
  ],
  "yasak": [
   "Merdiven üstünde iki kişinin çalışması.",
   "Metal merdiveni elektrik tesisatı yakınında kullanmak.",
   "Merdiveni kendi üzerinde kayarak veya atlayarak taşımak.",
   "Kutu, sandalye veya palet üzerine çıkarak merdiven yerine kullanmak."
  ],
  "kkd": "Kaymaz tabanlı iş ayakkabısı.",
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur.",
  "gorev": [
   "satis",
   "depo",
   "teknik",
   "temizlik",
   "bahce",
   "site"
  ]
 },
 {
  "id": "yangintupu",
  "ad": "Yangın söndürücü kullanma talimatı",
  "kat": "Acil durum",
  "amac": "Başlangıç aşamasındaki yangınlara doğru ve güvenli müdahale etmek.",
  "kapsam": "İşyerindeki tüm çalışanlar.",
  "md": [
   "Yangını fark edince önce alarmı verin, 112'yi arayın ve başkalarını uyarın.",
   "Yangın başlangıç aşamasındaysa, kendi güvenliğiniz tehlikede değilse ve çıkış yolunuz arkanızda açıksa söndürücüyü yerinden alın.",
   "Rüzgâr varsa arkanıza alın; yangına yaklaşık iki üç metreye kadar yaklaşın.",
   "Güvenlik pimini çekin.",
   "Hortumu veya lülesini alevin kendisine değil, yangının tabanına doğrultun.",
   "Kolu sıkın ve söndürücü maddeyi alevin tabanına, yanlara doğru süpürerek püskürtün.",
   "Yangın sönse de alandan hemen ayrılmayın, yeniden alevlenip alevlenmediğini izleyin.",
   "Yangın büyüyorsa, duman yoğunlaşıyorsa veya söndürücü boşalıyorsa müdahaleyi bırakıp tahliye olun ve kapıyı kapatın.",
   "Kullanılan veya basıncı düşen söndürücüyü amirinize bildirin; yetkili firmaya doldurtulmadan yerine asmayın."
  ],
  "yasak": [
   "Elektrik yangınında su veya köpüklü söndürücü kullanmak.",
   "Söndürücüyü insanların yüzüne püskürtmek.",
   "Tehlikeli duruma girerek müdahaleye devam etmek."
  ],
  "kkd": "Gerekmedikçe ek koruyucu donanım kullanılmaz; kendi güvenliğiniz öncelikli.",
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur.",
  "gorev": [
   "hepsi"
  ]
 },
 {
  "id": "kimyasaltemizlik",
  "ad": "Temizlik kimyasallarını kullanma talimatı",
  "kat": "Kimyasal",
  "amac": "Temizlik ve bakım kimyasallarının neden olabileceği zehirlenme, yanık, tahriş ve yangın risklerini önlemek.",
  "kapsam": "İşyerinde temizlik, dezenfektan ve benzeri kimyasalları kullanan veya depolayan çalışanlar.",
  "md": [
   "Ürünü kullanmadan önce etiketi ve varsa Türkçe güvenlik bilgi formunu (MSDS/SDS) okuyun.",
   "Yalnızca etiketinde belirtilen amaç ve oranda kullanın; “daha çok daha iyi” diye fazla madde kullanmayın.",
   "Kimyasalları kendi orijinal, etiketli kaplarında tutun; başka kaba aktarmanız gerekiyorsa kabı etiketleyin.",
   "Farklı kimyasalları birbirine karıştırmayın; özellikle çamaşır suyu ile asit veya amonyaklı ürünleri karıştırmayın.",
   "Kapalı alanlarda havalandırmayı sağlayın; buhar ve sisi solumayın.",
   "Eldiven ve gerekiyorsa gözlük takın; işiniz bitince ellerinizi yıkayın.",
   "Kimyasalları yiyecek, içecek ve ilaçlardan uzakta, kilitli veya erişimi sınırlı yerde ve ısı kaynaklarından uzak saklayın.",
   "Dökülme olursa bölgeyi uyarın, uygun emici malzeme ile toplayın, atığı amirinize sorarak ayrı bertaraf edin.",
   "Göze veya cilde bulaşırsa bol suyla durulayın; etikette belirtilen ilk yardımı uygulayın ve amirinize haber verin, gerekirse sağlık kuruluşuna başvurun."
  ],
  "yasak": [
   "Kimyasalın kokusuna bakarak tanımaya çalışmak.",
   "Su şişesi gibi yiyecek kaplarına kimyasal koymak.",
   "Etiketsiz ürünü kullanmak."
  ],
  "kkd": "Kimyasala uygun eldiven, gerekirse göz koruyucu ve önlük; etiket ve güvenlik bilgi formuna göre.",
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur.",
  "gorev": [
   "temizlik",
   "teknik",
   "bahce",
   "site", "mutfak"]
 },
 {
  "id": "ekranliarac",
  "ad": "Ekranlı araçlarla (bilgisayar) çalışma talimatı",
  "kat": "Ofis",
  "amac": "Bilgisayar başında çalışmaktan kaynaklanabilecek göz yorgunluğu, boyun-bel ağrısı ve kas-iskelet rahatsızlıklarını önlemek.",
  "kapsam": "Günün önemli bölümünü bilgisayar ve benzeri ekranlı araç başında geçiren çalışanlar.",
  "md": [
   "Ekranı göz hizasının biraz altında ve kolay okunur uzaklıkta tutun; pencere ve lambadan gelen yansımayı engelleyin.",
   "Sandalyenin yüksekliğini ayarlayın; ayaklarınız yere, sırtınız arkalığa dayansın, dizleriniz yaklaşık dik açı yapsın.",
   "Klavye ve fareyi bileğiniz bükülmeden, dirsekleriniz vücuda yakın kalacak şekilde yerleştirin.",
   "Aydınlatma ekrandan daha parlak olmasın; ekran parlaklığını çevreye göre ayarlayın.",
   "Uzun süre aynı pozisyonda kalmayın; yaklaşık saatte bir kısa ara verip ayağa kalkın ve esneyin.",
   "Gözlerinizi dinlendirmek için ara sıra uzağa bakın ve bilinçli göz kırpın.",
   "Kabloları ve prizleri yürüyüş yoluna sarkıtmayın.",
   "Göz, bel, boyun veya bilek ağrıları sürerse işyeri hekimine başvurun; ekranlı araçlarla çalışmaya başlamadan önce ve hekimin belirleyeceği aralıklarla göz muayenesi yapılır."
  ],
  "yasak": [
   "Dizüstü bilgisayarı uzun süre kucakta veya düşük masada kullanmak.",
   "Ekran başında yemek yerken sıvı dökülmesine açık çalışmak."
  ],
  "kkd": "Gerekmez; gerekiyorsa hekimin önerdiği gözlük kullanılır.",
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur.",
  "gorev": [
   "ofis",
   "kasa"
  ]
 },
 {
  "id": "maketbicagi",
  "ad": "Maket bıçağı ve kesici alet kullanma talimatı",
  "kat": "El aleti",
  "amac": "Koli açma ve kesme işlerinde yaralanmaları önlemek.",
  "kapsam": "Koli, ambalaj ve etiket kesmek için kesici alet kullanan tüm çalışanlar.",
  "md": [
   "Mümkünse emniyetli, bıçağı otomatik geri çekilen tip kesici alet kullanın.",
   "Bıçağı yalnızca kesilecek kadar çıkarın; iş bitince hemen geri çekin.",
   "Keskin bıçak güvenlidir; körelmiş bıçağı değiştirin.",
   "Kesme hareketini kendinizden ve diğer elinizden uzağa doğru yapın; kesilecek malzemeyi sabit bir yüzeye koyun.",
   "Koliyi açarken içindeki ürüne zarar vermemek için yalnızca bant hattını yüzeysel kesin.",
   "Kırık ve kullanılmış bıçakları kapaklı, delinmez bir atık kutusuna atın.",
   "Aleti kullanmadığınızda cebinize koymayın, raf ve tezgâhın üzerinde açık bırakmayın."
  ],
  "yasak": [
   "Elinizi kesilecek yerin önünde tutmak.",
   "Bıçakla şaka yapmak veya birine uzatırken ucunu çevirmek.",
   "Bıçağı başka işler (açma, kazıma) için kullanmak."
  ],
  "kkd": "Kesilmeye dayanıklı eldiven, iş ayakkabısı.",
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur.",
  "gorev": [
   "satis",
   "depo"
  ]
 },
 {
  "id": "elektrikliel",
  "ad": "Elektrikli el aletleri ve uzatma kablosu kullanma talimatı",
  "kat": "El aleti",
  "amac": "Elektrik çarpması, yangın ve alet kaynaklı yaralanmaları önlemek.",
  "kapsam": "Matkap, taşlama, şarjlı alet ve benzerlerini kullanan çalışanlar.",
  "md": [
   "Aleti kullanım kılavuzuna göre ve yalnızca yapılacak iş için kullanın.",
   "Kullanmadan önce kabloyu, fişi, gövdeyi ve koruyucuyu gözle kontrol edin; hasarlı aleti kullanmayın ve etiketleyip amirinize bildirin.",
   "Islak zeminde ve ıslak elle kullanmayın.",
   "Uzatma kablosunu aletin gücüne uygun seçin; yürüyüş yoluna germeyin, kabloyu ezilmeye karşı koruyun.",
   "Prizi ve fişi çekerken kablodan değil fişten tutun.",
   "Aleti değiştirirken, bıçak ya da uç takarken önce fişi çekin.",
   "Çalışma alanını düzenli tutun; iş parçasını mengene veya benzeri ile sabitleyin.",
   "Aleti kullandıktan sonra fişi prizden çekin, temiz ve kuru yerde saklayın.",
   "Elektrik çarpması veya duman fark ederseniz önce enerjiyi kesin, ardından yardım isteyin."
  ],
  "yasak": [
   "Koruyucuyu sökerek kullanmak.",
   "Birden çok aleti aynı çoklu prize takarak aşırı yüklemek.",
   "Kablodan tutarak aleti taşımak."
  ],
  "kkd": "İş gözlüğü, uygun eldiven, işe göre kulak ve toz koruyucu, iş ayakkabısı.",
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur.",
  "gorev": [
   "teknik",
   "bahce",
   "site"
  ]
 },
 {
  "id": "rafistif",
  "ad": "Raf ve ürün istifleme talimatı",
  "kat": "Depo",
  "amac": "Raftan ürün düşmesi, raf devrilmesi ve istif çökmesi kazalarını önlemek.",
  "kapsam": "Depo ve mağaza raflarına ürün yerleştiren, alan çalışanlar.",
  "md": [
   "Rafın taşıma kapasitesini aşmayın; kapasite etiketi varsa uyun.",
   "Ağır ve büyük ürünleri alt raflara, hafif ürünleri üst raflara koyun.",
   "Ürünleri raf kenarından taşırmayın, yan yatmaya ve devrilmeye karşı dengeli koyun.",
   "Koli yığınlarını kararlı biçimde ve çok yükseğe çıkarmadan istifleyin; yığının üst kısmını yaslamayın.",
   "Rafa tırmanmayın; yüksek rafa ulaşmak için portatif merdiven veya platform kullanın.",
   "Geçit, acil çıkış, yangın dolabı, elektrik panosu ve söndürücü önlerini boş tutun.",
   "Hasarlı rafı, eğilmiş dikmeyi veya çıkmış bağlantıyı görürseniz kullanımı durdurun ve amirinize bildirin.",
   "Dökülen sıvı ve düşen ürünü hemen temizleyin; ıslak zemin işaretini kullanın."
  ],
  "yasak": [
   "Rafın dikmesine veya traversine basarak çıkmak.",
   "Yığının yanından geçerken ürünü çekerek almak.",
   "Kapıyı veya geçidi kapatacak şekilde istif yapmak."
  ],
  "kkd": "Burun korumalı iş ayakkabısı, eldiven.",
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur.",
  "gorev": [
   "satis",
   "depo"
  ]
 },
 {
  "id": "elektrikgenel",
  "ad": "Elektrikli cihaz, priz ve pano güvenliği talimatı",
  "kat": "Elektrik",
  "amac": "Elektrik çarpması ve elektrik kaynaklı yangınları önlemek.",
  "kapsam": "İşyerinde elektrikli cihaz, priz ve elektrik panosu bulunan tüm alanlar.",
  "md": [
   "Elektrik tesisatına ve panoya yalnızca yetkili ve yeterli kişiler müdahale eder; diğer çalışanlar kendileri tamir etmeye çalışmaz.",
   "Elektrik panosu kapağı kapalı ve kilitli tutulur; önü ve çevresi boş bırakılır, pano içine malzeme konmaz.",
   "Prizlere gücünün üstünde cihaz takmayın; çoklu priz ve uzatma kablosunu zincir gibi birbirine eklemeyin.",
   "Kablolar yürüyüş yolunda, kapı arasında veya ezilecek yerde durmasın; hasarlı kablo ve fişi kullanmayın.",
   "Isınan priz, kıvılcım, yanık kokusu veya çıtırtı fark ederseniz cihazı kapatın, mümkünse enerjiyi kesin ve amirinize bildirin.",
   "Islak elle fiş takıp çıkarmayın; sıvı ile temas ihtimali olan yerlerde cihazları korunaklı yerleştirin.",
   "Elektrik yangınında önce enerjiyi kesin; söndürmek için su kullanmayın, uygun söndürücü kullanın.",
   "Mesai bitiminde gereksiz cihazların fişini çekin veya kapatın."
  ],
  "yasak": [
   "Sigortayı atıyor diye daha yüksek amperli sigorta takmak.",
   "Çıplak kablo uçlarını açıkta bırakmak.",
   "Cihazı fişten çekmeden temizlemek."
  ],
  "kkd": "Yetkili kişi için işe uygun yalıtkan eldiven ve ayakkabı.",
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur.",
  "gorev": [
   "hepsi"
  ]
 },
 {
  "id": "satisgorevli",
  "ad": "Mağaza satış danışmanı ve reyon görevlisi talimatı",
  "kat": "Göreve özgü",
  "gorev": [
   "satis"
  ],
  "amac": "Satış alanında ve reyonda çalışırken kayma, düşme, kesilme ve yük kaldırma kazalarını önlemek.",
  "kapsam": "Mağazada satış, reyon düzeni, ürün dizme ve müşteriyle ilgilenme görevi yapan tüm çalışanlar.",
  "md": [
   "Reyon aralarını ve geçişleri açık tutun; koli, palet ve arabaları yürüme yoluna ya da yangın çıkışının önüne bırakmayın.",
   "Yere dökülen sıvıyı, kırık ürünü ve kopan ambalajı görür görmez temizleyin; temizlenene kadar uyarı levhası koyun.",
   "Üst raflara ulaşmak için sandalyeye, koliye ya da kasaya çıkmayın; portatif merdiven veya basamaklı platform kullanın.",
   "Ağır ürünleri alt raflara, hafif ürünleri üst raflara dizin; rafın taşıma sınırını aşmayın.",
   "Ağır kolileri belinizi bükerek değil, dizlerinizi kırarak kaldırın; ağır geliyorsa yardım isteyin ya da araç kullanın.",
   "Koli açarken bıçağı vücudunuzdan uzağa doğru kullanın, işiniz bitince bıçağı kapatıp yerine koyun.",
   "Kırılan cam, ayna ya da vitrin parçalarını çıplak elle toplamayın; eldiven kullanın ve alanı kapatıp yetkiliye haber verin.",
   "Yangın söndürücünün, acil çıkışın ve toplanma yerinin nerede olduğunu bilin; acil durumda müşterileri yönlendirin.",
   "Kaza ve ramak kalayı hemen mağaza sorumlusuna bildirin.",
   "Yalnızca görev tanımınızdaki işi ve yetkili olduğunuz alanı kullanın; görev ve yetkinizin dışında kalan bir iş ya da alan için sorumlunuza başvurun. Ayrıntı için \"Görev, yetki ve alan sınırları talimatı\"."
  ],
  "yasak": [
   "Rafa tırmanmak.",
   "Acil çıkışı ya da elektrik panosunun önünü ürünle kapatmak.",
   "Arızalı merdiveni, arabayı veya bıçağı kullanmak.",
   "Kasa, depo, elektrik panosu ve çalışan odası gibi görevi dışındaki alanlarda yetkisiz işlem yapmak.",
   "Yetkisiz olarak forklift, transpalet ya da elektrikli makine kullanmak."
  ],
  "kkd": "Ürün taşırken ve koli açarken iş eldiveni; kaymayan, kapalı ayakkabı.",
  "sorumlu": "Mağaza sorumlusu uygulamayı izler; her çalışan kendi reyonunda bu kuralları uygular."
 },
 {
  "id": "kasiyer",
  "ad": "Kasiyer iş güvenliği talimatı",
  "kat": "Göreve özgü",
  "gorev": [
   "kasa"
  ],
  "amac": "Kasada uzun süre çalışmaktan doğan bel, boyun ve bilek yakınmalarını, kayma ve düşme riskini ve kasa güvenliği risklerini azaltmak.",
  "kapsam": "Kasada çalışan, ödeme alan ve paket hazırlayan tüm çalışanlar.",
  "md": [
   "Kasa sandalyenizi ve ekran yüksekliğini size göre ayarlayın; sırtınız dayalı, ayaklarınız yere basar şekilde oturun.",
   "Ürünü okutmak için gövdenizi çevirerek uzanmayın; ağır ürünlerde yardım isteyin ya da bant kullanın.",
   "Aynı hareketi saatlerce tekrar etmemek için kısa aralarla esneme hareketi yapın; bilek ve omuz ağrısını sorumlunuza söyleyin.",
   "Kasa çevresindeki kabloları sabitleyin; yerde sarkan kablo bırakmayın.",
   "Kasa altı ve çevresi ıslak veya kaygansa hemen silin ya da uyarı levhası koyun.",
   "Etiket ve fiş rulosunu değiştirirken cihazın fişini çekmeden içini kurcalamayın; kesici bıçak kısmına elinizi sokmayın.",
   "Kasadaki parayı, bu konudaki işyeri kurallarına göre teslim edin; para ve güvenlik konusunda tek başınıza risk almayın.",
   "Sert ya da saldırgan bir müşteriyle tartışmayın; sakin kalın, sorumluya haber verin, gerekirse güvenliği çağırın.",
   "Yalnızca görev tanımınızdaki işi ve yetkili olduğunuz alanı kullanın; görev ve yetkinizin dışında kalan bir iş ya da alan için sorumlunuza başvurun. Ayrıntı için \"Görev, yetki ve alan sınırları talimatı\"."
  ],
  "yasak": [
   "Islak elle kasa cihazına ya da prize dokunmak.",
   "Kasa arkasını ve çıkış yolunu koliyle kapatmak.",
   "Kasa dışında depo ve idari odalarda izinsiz dolaşmak.",
   "Kasa cihazının içini açıp onarmaya çalışmak."
  ],
  "kkd": "Genellikle gerekmez; nemli ya da ıslak zeminde kaymayan ayakkabı önerilir.",
  "sorumlu": "Mağaza sorumlusu kasa düzenini ve molaları izler; kasiyer şikâyetlerini zamanında bildirir."
 },
 {
  "id": "depogorevli",
  "ad": "Depo görevlisi talimatı",
  "kat": "Göreve özgü",
  "gorev": [
   "depo"
  ],
  "amac": "Depoda mal kabul, istif, sevkiyat ve toplama işlerinde ezilme, düşme, çarpma ve yük kaldırma kazalarını önlemek.",
  "kapsam": "Depoda ve mal kabul alanında çalışan tüm çalışanlar ve geçici personel.",
  "md": [
   "Yürüme yollarını ve araç yollarını net ayırın; yaya geçişlerini ürünle kapatmayın.",
   "Forklift ve transpalet çalışırken yaklaşmayın; sürücüyle göz teması kurmadan önünden geçmeyin.",
   "Palet ve kolileri raf güvenli yüksekliğini aşmadan, düzgün ve devrilmeyecek biçimde istifleyin.",
   "Ağır yükleri alt raflara yerleştirin; hasarlı palet ve raf düzeneğini kullanmayın, yetkiliye bildirin.",
   "Kamyon yükleme-boşaltmada araç sabitlenmeden ve kapı rampası kontrol edilmeden içeri girmeyin.",
   "Yük taşırken görüşünüzü kapatacak kadar yüklenmeyin; gerekirse yardım isteyin.",
   "Koli bıçağını, çemberleme ve streç filmi dikkatle kullanın; kesilmiş çemberi hemen toplayın.",
   "Yangın söndürücü, acil çıkış ve toplanma yerini bilin; koridor ve çıkışlarda malzeme bırakmayın.",
   "Kaza ve ramak kalayı hemen depo sorumlusuna bildirin.",
   "Yalnızca görev tanımınızdaki işi ve yetkili olduğunuz alanı kullanın; görev ve yetkinizin dışında kalan bir iş ya da alan için sorumlunuza başvurun. Ayrıntı için \"Görev, yetki ve alan sınırları talimatı\"."
  ],
  "yasak": [
   "Forklift çatalının altında veya yük altında durmak.",
   "Palet üzerinde insan taşımak.",
   "Rafa tırmanmak.",
   "Sigara içmek veya açık alev kullanmak.",
   "Eğitimi ve yetkisi olmadan forklift, istif makinesi ya da vinç kullanmak.",
   "Elektrik panosu ve makine dairesine izinsiz girmek."
  ],
  "kkd": "İş eldiveni, çelik burunlu iş ayakkabısı, gerekirse reflektörlü yelek ve baret.",
  "sorumlu": "Depo sorumlusu düzeni izler; çalışanlar kuralları uygular ve tehlikeyi bildirir."
 },
 {
  "id": "temizlikgorevli",
  "ad": "Temizlik görevlisi talimatı",
  "kat": "Göreve özgü",
  "gorev": [
   "temizlik"
  ],
  "amac": "Temizlik işlerinde kayma, düşme, kimyasal teması ve elektrik kazalarını önlemek.",
  "kapsam": "Mağaza, ofis, depo ve ortak alanlarda temizlik yapan tüm çalışanlar.",
  "md": [
   "Islak zemine temizlik başlamadan önce uyarı levhası koyun ve işiniz bitip zemin kuruyana kadar kaldırmayın.",
   "Kimyasalları etiketli kaplarında kullanın; farklı ürünleri, özellikle çamaşır suyu ile asitli ürünü asla karıştırmayın.",
   "Ürünün etiketini ve güvenlik bilgi formunu okuyun; eldiven ve gerekiyorsa gözlük takın.",
   "Kapalı alanda kimyasal kullanırken kapı ve pencereyi açın, havalandırın.",
   "Elektrikli temizlik makinesini, kablosu ve fişi sağlam değilse kullanmayın; ıslak elle prize dokunmayın.",
   "Yüksek yerleri silmek için sandalye yerine uygun merdiven kullanın; ihtiyaç halinde yardım isteyin.",
   "Çöp torbasındaki kırık cam ve iğne gibi kesici maddelere karşı torbayı tutarak değil, kenarından ve dikkatle taşıyın.",
   "Boş kimyasal kabını gıda kabı olarak ya da içecek şişesine koyarak kullanmayın.",
   "Kimyasal sıçrarsa ya da kaza olursa hemen sorumluya haber verin, göze sıçrarsa bol suyla yıkayın.",
   "Yalnızca görev tanımınızdaki işi ve yetkili olduğunuz alanı kullanın; görev ve yetkinizin dışında kalan bir iş ya da alan için sorumlunuza başvurun. Ayrıntı için \"Görev, yetki ve alan sınırları talimatı\"."
  ],
  "yasak": [
   "Kimyasalları karıştırmak.",
   "Kimyasalı içecek şişesine boşaltmak.",
   "Islak zemini uyarısız bırakmak.",
   "Elektrik panosu, kazan dairesi ve makine odasında temizlik dışı işlem yapmak ya da bu alanlarda yetkisiz temizlik yapmak.",
   "Yetkisiz olarak ilaçlama yapmak."
  ],
  "kkd": "Kimyasala dayanıklı eldiven, gerekirse gözlük ve önlük; kaymayan ayakkabı.",
  "sorumlu": "Birim sorumlusu kimyasal ve malzeme tedarikini sağlar; çalışan talimata uyar."
 },
 {
  "id": "ofispersonel",
  "ad": "Ofis çalışanı talimatı",
  "kat": "Göreve özgü",
  "gorev": [
   "ofis"
  ],
  "amac": "Ofis ortamında ekran, oturma, elektrik, yangın ve kayma-düşme kaynaklı riskleri azaltmak.",
  "kapsam": "Ofiste ve genel müdürlükte masa başı veya idari işlerde çalışan tüm çalışanlar.",
  "md": [
   "Ekranınızı göz hizasında ve kolay bakacağınız uzaklıkta tutun; pencere ya da lamba ışığı ekranda parlama yapmasın.",
   "Düzenli aralıklarla ayağa kalkın, esneyin ve gözlerinizi dinlendirin.",
   "Sandalyenizi sırtınızı destekleyecek, ayaklarınız yere basacak biçimde ayarlayın.",
   "Kabloların yürüme yoluna uzanmasını önleyin; çoklu prizleri üst üste takmayın.",
   "Yazıcı, çay-kahve makinesi ve ısıtıcı gibi cihazları iş bittiğinde ya da arıza durumunda fişten çekin.",
   "Çekmeceleri aynı anda birden fazla açmayın; kullandıktan sonra kapatın.",
   "Yüksek dolaplara ulaşmak için sandalyeye çıkmayın; uygun merdiven kullanın.",
   "Yangın söndürücü, acil çıkış, toplanma yeri ve ilk yardım dolabının yerini bilin; koridorları kapatmayın.",
   "Yalnızca görev tanımınızdaki işi ve yetkili olduğunuz alanı kullanın; görev ve yetkinizin dışında kalan bir iş ya da alan için sorumlunuza başvurun. Ayrıntı için \"Görev, yetki ve alan sınırları talimatı\"."
  ],
  "yasak": [
   "Sandalyeye çıkıp yüksek yere uzanmak.",
   "Prizi aşırı yüklemek.",
   "Acil çıkış kapısını kilitli tutmak ya da önünü kapatmak.",
   "Teknik oda, elektrik panosu ve sunucu alanına izinsiz girmek.",
   "Arızalı cihazı kendi başına onarmaya çalışmak."
  ],
  "kkd": "Genellikle gerekmez.",
  "sorumlu": "İşveren veya vekili ortam düzenini sağlar; çalışan bu kurallara uyar ve tehlikeyi bildirir."
 },
 {
  "id": "guvenlikgorevli",
  "ad": "Güvenlik görevlisi talimatı",
  "kat": "Göreve özgü",
  "gorev": [
   "guvenlik"
  ],
  "amac": "Nöbet, devriye ve acil durum görevlerinde görevliyi ve işyerini korumak.",
  "kapsam": "İşyerinde güvenlik görevi yapan tüm çalışanlar.",
  "md": [
   "Görev yerinizi, nöbet defterini, telefon ve acil numaraları ve yangın alarm panosunu nöbetin başında kontrol edin.",
   "Devriyede el feneri kullanın, kaygan, merdivenli ve karanlık yerlere dikkat edin.",
   "Tüm acil çıkışların açık ve yolların boş olduğunu düzenli olarak kontrol edin; eksiği yetkiliye bildirin.",
   "Araç trafiğini yönlendirirken yansıtıcı yelek giyin, araçların önünde ve arkasında durmayın.",
   "Tehlikeli ya da şüpheli bir durumla karşılaşırsanız tek başınıza müdahale etmeyin; haber verin ve yardım isteyin.",
   "Yangın, deprem ve benzeri olayda alarmı verin, acil ekibe ve ilgili kişilere haber verin; ziyaretçileri çıkışa yönlendirin.",
   "Uzun süre ayakta ya da dışarıda kalırken sıcak ve soğuk hava önlemlerini alın; su ve mola ihtiyacınızı bildirin.",
   "Ziyaretçi ve araç girişlerini işyeri kurallarına göre kaydedin.",
   "Yalnızca görev tanımınızdaki işi ve yetkili olduğunuz alanı kullanın; görev ve yetkinizin dışında kalan bir iş ya da alan için sorumlunuza başvurun. Ayrıntı için \"Görev, yetki ve alan sınırları talimatı\"."
  ],
  "yasak": [
   "Görev yerini haber vermeden terk etmek.",
   "Çıkış kapısını kilitli bırakmak.",
   "Görev tanımı dışındaki işi (satış, temizlik, teknik onarım gibi) yapmak.",
   "Yetkisiz kişiye anahtar ya da kapı açmak."
  ],
  "kkd": "Reflektörlü yelek, havaya uygun kıyafet, kaymayan ayakkabı.",
  "sorumlu": "Güvenlik amiri ya da işyeri yetkilisi nöbet düzenini kurar; görevli kuralları uygular."
 },
 {
  "id": "teknikbakim",
  "ad": "Teknik servis ve bakım onarım talimatı",
  "kat": "Göreve özgü",
  "gorev": [
   "teknik"
  ],
  "amac": "Bakım ve onarım işlerinde elektrik, yüksekte çalışma, el aleti ve enerji kaynaklı kazaları önlemek.",
  "kapsam": "İşyerinde bakım, onarım, montaj ve tamirat işi yapan tüm çalışanlar.",
  "md": [
   "İşe başlamadan önce işi, riskleri ve gereken donanımı belirleyin; yetkiniz olmayan işe girişmeyin.",
   "Elektrikli, mekanik veya basınçlı cihazda çalışmadan önce enerjiyi kesin, kilitleyip etiketleyin ve gerilim olmadığını doğrulayın.",
   "Alet ve ekipmanı iş öncesi kontrol edin; hasarlı kablo, kırık sap ve aşınmış ucu kullanmayın.",
   "Yüksekte çalışırken sağlam, kurallara uygun merdiven ya da platform kullanın; gerekiyorsa emniyet kemeri takın.",
   "Sıcak iş (kaynak, taşlama, kesme) yaparken yakında yanıcı madde bırakmayın, söndürücüyü yanınıza alın.",
   "İş yapılan alanı bariyer veya şeritle çevirin, yetkisiz kişileri yaklaştırmayın.",
   "İş bitince aleti, atığı ve malzemeyi toplayın; enerjiyi açmadan önce herkesin güvende olduğunu kontrol edin.",
   "Kaza, yaralanma ve ramak kalayı hemen yetkiliye bildirin.",
   "Yalnızca görev tanımınızdaki işi ve yetkili olduğunuz alanı kullanın; görev ve yetkinizin dışında kalan bir iş ya da alan için sorumlunuza başvurun. Ayrıntı için \"Görev, yetki ve alan sınırları talimatı\"."
  ],
  "yasak": [
   "Enerjisi kesilmemiş cihazda çalışmak.",
   "Başkasının kilidini ya da etiketini kaldırmak.",
   "Koruyucu kapağı çıkarılmış makineyi çalıştırmak.",
   "Yetki ve eğitimi olmadığı iş türünde (örneğin elektrik, kaynak, yüksekte çalışma) çalışmak.",
   "Yetkisiz kişiye bakım alanında iş yaptırmak."
  ],
  "kkd": "İş eldiveni, gözlük, iş ayakkabısı; işe göre kulak koruyucu, maske veya baret.",
  "sorumlu": "Bakım sorumlusu işleri planlar ve kontrol eder; çalışan talimata ve yetkisine uyar."
 },
 {
  "id": "sofor",
  "ad": "Şoför ve sevkiyat görevlisi talimatı",
  "kat": "Göreve özgü",
  "gorev": [
   "sofor"
  ],
  "amac": "Araç kullanırken ve yükleme-boşaltma sırasında trafik, çarpma, ezilme ve yük kaynaklı kazaları azaltmak.",
  "kapsam": "İşyeri aracı kullanan, yük taşıyan veya sevkiyat işi yapan tüm çalışanlar.",
  "md": [
   "Yola çıkmadan önce lastik, fren, far, silecek, yakıt ve araç belgelerini kontrol edin; arızalı aracı kullanmayın.",
   "Emniyet kemerini her zaman takın; sürüş sırasında telefonla konuşmayın ya da mesaj yazmayın.",
   "Yorgunken, uykusuzken veya ilaç kullanmışken araç sürmeyin; uzun yolda düzenli mola verin.",
   "Hız limitine ve yol-hava şartlarına göre mesafe bırakın.",
   "Yükü bağlayıp sabitlemeden yola çıkmayın; yükü aracın taşıma sınırını aşmadan yerleştirin.",
   "Geri manevrada yardımcı kişi veya kamera kullanın; görmüyorsanız araçtan inip kontrol edin.",
   "Yük indirirken çevreyi kontrol edin; araç park halindeyken el frenini çekin, motoru durdurun.",
   "Yakıt ikmalinde motoru durdurun, sigara içmeyin ve telefonu kullanmayın.",
   "Kaza olursa aracı güvenli yere çekin, uyarı üçgenini koyun, gerekirse 112 ve yetkiliye haber verin.",
   "Yalnızca görev tanımınızdaki işi ve yetkili olduğunuz alanı kullanın; görev ve yetkinizin dışında kalan bir iş ya da alan için sorumlunuza başvurun. Ayrıntı için \"Görev, yetki ve alan sınırları talimatı\"."
  ],
  "yasak": [
   "Alkollüyken araç kullanmak.",
   "Aracın yük kasasında insan taşımak.",
   "Yükü sabitlemeden yola çıkmak.",
   "Yetkisi ve belgesi olmayan araç ya da iş makinesi kullanmak.",
   "Görevi olmayan araca ve depoya girmek."
  ],
  "kkd": "Yük işlerinde eldiven ve iş ayakkabısı; gece ya da yolda reflektörlü yelek.",
  "sorumlu": "Araç sorumlusu bakım ve belgeleri takip eder; sürücü kurallara uyar ve arızayı bildirir."
 },
 {
  "id": "bahcivan",
  "ad": "Bahçıvan ve peyzaj görevlisi talimatı",
  "kat": "Göreve özgü",
  "gorev": [
   "bahce"
  ],
  "amac": "Bahçe ve açık alan işlerinde kesilme, makine, kimyasal, sıcak hava, böcek ve düşme kaynaklı kazaları önlemek.",
  "kapsam": "Bahçe, çevre düzenleme, sulama, budama ve çim bakımı yapan tüm çalışanlar.",
  "md": [
   "İşe başlamadan önce alanı gezin; çukur, taş, kablo, sulama borusu ve diğer engelleri kontrol edin.",
   "Çim biçme makinesi, tırpan ve budama aletinin koruyucularının yerinde olduğunu kontrol edin; makine çalışırken yakınına kimseyi yaklaştırmayın.",
   "Makinenin bıçağına temizlik, ayar ya da taş çıkarma gibi işlerde önce motoru durdurun, bujiyi ya da fişi çekin, bıçağın durmasını bekleyin.",
   "Budama ve ağaç kesimi gibi yüksek işlerde sağlam merdiven kullanın, ağaca çıkmayın; elektrik tellerine yakın dal kesmeyin.",
   "Akülü ve elektrikli aletleri sulama ve yağmurda ya da ıslak zeminde kullanmayın; uzatma kablosunu su birikintisinden uzak tutun.",
   "İlaç, gübre ve zirai kimyasalı etiketine göre kullanın; rüzgârlı havada püskürtmeyin, eldiven ve maske takın, kullandıktan sonra ellerinizi yıkayın.",
   "Sıcak havada gölgede mola verin, bol su için; şapka ve açık renkli, uzun kıyafet giyin, öğle sıcağında ağır işi mümkünse sabaha ya da akşama alın.",
   "Arı, kene, yılan ve zehirli bitkilere karşı dikkatli olun; sokma ya da ısırma olursa hemen sorumluya haber verin ve sağlık kuruluşuna başvurun.",
   "Atık dal, yaprak ve alet yürüme yollarını kapatmasın; iş bitince aletleri temizleyip kilitli yerinde saklayın.",
   "Yalnızca görev tanımınızdaki işi ve yetkili olduğunuz alanı kullanın; görev ve yetkinizin dışında kalan bir iş ya da alan için sorumlunuza başvurun. Ayrıntı için \"Görev, yetki ve alan sınırları talimatı\"."
  ],
  "yasak": [
   "Koruyucusu çıkarılmış makineyi çalıştırmak.",
   "Motor çalışırken bıçağa elle müdahale etmek.",
   "Kimyasal ilacı içecek şişesinde saklamak.",
   "Ağaca ya da çatıya merdivensiz çıkmak.",
   "Elektrik panosu, kazan ve makine odasında işlem yapmak.",
   "Yetkisi olmadan ilaç uygulamak."
  ],
  "kkd": "İş eldiveni, gözlük, kulak koruyucu, kapalı ve kaymayan iş ayakkabısı; ilaçlamada maske; gerektiğinde şapka ve uzun kıyafet.",
  "sorumlu": "İşyeri yetkilisi alet ve kimyasal tedarikini sağlar; çalışan talimata uyar, arıza ve kazaları bildirir."
 },
 {
  "id": "bahceilaclama",
  "ad": "Bahçe ve peyzaj ilaçlaması talimatı",
  "kat": "Göreve özgü",
  "gorev": [
   "bahce"
  ],
  "amac": "Bahçede ve açık alanda zirai ilaç, böcek ve ot ilacı uygulanırken çalışanların, müşterilerin ve çevredekilerin zehirlenme ve temas riskini önlemek.",
  "kapsam": "İşyeri bahçesinde, peyzaj alanında ve çevresinde ilaç uygulayan ya da bu alanda bulunan tüm çalışanlar.",
  "md": [
   "İlaçlama yalnızca yetkili ve eğitimli kişiye yaptırılır; yetki belgesi olmayan kişi, ilacı kendi başına uygulamaz.",
   "Ruhsatlı ve etiketi Türkçe olan ürün kullanılır; ruhsatsız ya da etiketsiz ilaç kullanılmaz. Uygulamadan önce etiket ve güvenlik bilgi formu okunur.",
   "İlaçlama günü ve saati önceden işyeri yetkilisine, çalışanlara ve gerekiyorsa komşu işyerlerine duyurulur; yazılı duyuru ya da panoya ilan asılır.",
   "İlaçlama; müşteri, çocuk ve çalışan yoğunluğunun az olduğu saatlerde (mesai dışı ya da kapalı gün) ve rüzgârsız, yağmursuz havada planlanır.",
   "Uygulama başlamadan alanın girişlerine \"İlaçlama var, girilmez\" uyarı levhası konur; alan şeritle çevrilir ve yetkisiz kişi yaklaştırılmaz.",
   "Yakındaki yiyecek, içecek, oyuncak, havalandırma girişi, açık pencere ve su kaynakları örtülür ya da uzaklaştırılır; ilaç bu yerlere bulaşmasın.",
   "İlaç etiketteki dozda hazırlanır; hazırlayan kişi eldiven, maske ve gözlük takar; yemek, içmek ve sigara içmek yasaktır.",
   "Aynı gün kullanılacak kadar ilaç hazırlanır; tank aşırı doldurulmaz, kalan karışım gelişigüzel dökülmez.",
   "İlaçlama bitince etiketteki bekleme süresi dolmadan alana girilmez ve levhalar kaldırılmaz; ilgili alan bu süre bitince açılır.",
   "Uygulayan kişi ellerini ve yüzünü sabunla yıkar, kıyafetini ayrı yıkar, mümkünse duş alır.",
   "Boş ilaç ambalajı çevreye atılmaz; ilaç artığı dere, göl ve kanalizasyona dökülmez, alet bu sularda yıkanmaz. Yetkilinin gösterdiği yere teslim edilir.",
   "İlaç, kilitli, havalı ve gıdadan uzak ayrı bir yerde, kendi ambalajında saklanır; başka şişeye boşaltılmaz.",
   "İlaçlama tarihi, yeri, ürünün adı, miktarı ve yapanın adı kayda geçirilir; kayıt işyerinde saklanır.",
   "Baş ağrısı, bulantı, göz ya da deride tahriş gibi belirtilerde ilaçlamayı bırakın, temiz havaya çıkın, bulaşan giysiyi çıkarıp teni bol suyla yıkayın ve sağlık kuruluşuna başvurun; ürün etiketini yanınıza alın. Ulusal Zehir Danışma Merkezi 114.",
   "Yalnızca görev tanımınızdaki işi ve yetkili olduğunuz alanı kullanın; görev ve yetkinizin dışında kalan bir iş ya da alan için sorumlunuza başvurun. Ayrıntı için \"Görev, yetki ve alan sınırları talimatı\"."
  ],
  "yasak": [
   "Yetkisiz kişinin ilaç uygulaması.",
   "Önceden haber vermeden ilaçlamak.",
   "Rüzgârlı havada püskürtmek.",
   "Boş ambalajı yeniden kullanmak ya da çöpe gelişigüzel atmak.",
   "İlaçlı alana bekleme süresi dolmadan girmek.",
   "Yetki belgesi olmayan kişinin ilaç hazırlaması ya da uygulaması."
  ],
  "kkd": "Kimyasala dayanıklı eldiven, koruyucu gözlük, ilaç etiketinin gerektirdiği maske, uzun kollu koruyucu kıyafet ve kapalı iş ayakkabısı.",
  "sorumlu": "İşyeri yetkilisi yetkili uygulayıcıyı seçer, duyuruyu yaptırır ve kaydı tutturur; uygulayıcı etikete ve bu talimata uyar; diğer çalışanlar yasaklı alana girmez."
 },
 {
  "id": "sitebahce",
  "ad": "Site içi bahçe görevlisi talimatı",
  "kat": "Göreve özgü",
  "gorev": [
   "bahce"
  ],
  "amac": "Konut sitesi ve apartman bahçelerinde çalışırken çalışanın ve site sakinlerinin, özellikle çocukların ve evcil hayvanların zarar görmesini önlemek.",
  "kapsam": "Site ve apartman yönetimine bağlı bahçe, peyzaj, sulama ve çevre düzenleme işlerini yapan görevliler.",
  "md": [
   "Gürültülü makineleri (çim biçme, tırpan, üfleyici) site yönetiminin belirlediği saatlerde kullanın; sabah erken ve akşam geç saatlerde ve dinlenme saatlerinde çalıştırmayın.",
   "Çocuk oyun alanı, yürüyüş yolu ve otopark çevresinde çalışırken alanı koni, bant ya da levha ile işaretleyin; makine çalışırken çocukları ve sakinleri uzak tutun.",
   "Çim biçerken ve tırpan kullanırken taş, kum ve parça fırlayabilir; araçlara, camlara ve insanlara doğru yönelmeyin, bu tür yerlerde koruyucu siper ya da bariyer kullanın.",
   "Otopark ve araç yollarında çalışırken reflektörlü yelek giyin; araç geçişinde işi durdurun, sürücülerle göz teması kurun.",
   "Havuz, süs havuzu ve sulama gölünün kenarında kayma ve düşme riskine karşı kaymaz ayakkabı giyin; sulama sistemini ve elektrikli pompaları ıslak elle ya da ıslak zeminde açıp kapatmayın.",
   "Sulama sistemi saat ve otomatiğini kontrol edin; yürüyüş yolunun ıslanıp kaymasına ve sakinlerin yolunun kapanmasına izin vermeyin, gerekirse uyarı levhası koyun.",
   "Ağaç budarken dal düşme alanını çevirin; yüksek dal için merdivenle tek başınıza çalışmayın, elektrik hatları ve aydınlatma direklerine yakın dallara dokunmayın; gerekiyorsa uzman kişi çağırın.",
   "İlaç ve gübre kullanılacaksa önceden site yönetimine bildirin; yönetim giriş kapısına, blok girişlerine, asansöre ve ilan panosuna tarih, saat ve ürün adı ile bekleme süresini yazan duyuruyu asar. İşlem yetkili kişi tarafından \"Bahçe ve peyzaj ilaçlaması talimatı\"na göre yapılır.",
   "İlaç uygulanmış alanı çocuk, yaşlı ve evcil hayvanlara kapalı tutun; etiketteki bekleme süresi bitmeden levhayı kaldırmayın.",
   "Çöp, dal ve yaprak yığınlarını yürüme yollarında ve otopark girişinde bırakmayın; atığı site yönetiminin gösterdiği yere taşıyın.",
   "Sakinlerle ve evcil hayvanlarla karşılaşırsanız sakin olun; tartışmayın, sorunu site yönetimine bildirin. Arı kovanı, yılan ya da agresif hayvan görürseniz müdahale etmeyin, yönetimi bilgilendirin.",
   "Alet ve ilaçları işiniz bitince kilitli depoya koyun; çocukların girebileceği bir yerde bırakmayın.",
   "Yalnızca görev tanımınızdaki işi ve yetkili olduğunuz alanı kullanın; görev ve yetkinizin dışında kalan bir iş ya da alan için sorumlunuza başvurun. Ayrıntı için \"Görev, yetki ve alan sınırları talimatı\"."
  ],
  "yasak": [
   "Makineyi çocuğun ya da sakinin yakınında çalıştırmak.",
   "Dinlenme saatlerinde gürültülü makine kullanmak.",
   "İlaç ya da yakıtı sakinlerin ulaşabileceği yerde bırakmak.",
   "Duyuru yapmadan ilaçlamak.",
   "Görevi dışındaki elektrik, kazan ve asansör işlerine müdahale etmek."
  ],
  "kkd": "Reflektörlü yelek, iş eldiveni, koruyucu gözlük, kulak koruyucu, kaymaz kapalı iş ayakkabısı; ilaçlamada kimyasala uygun eldiven ve maske.",
  "sorumlu": "Site yöneticisi saatleri, duyuruları ve yetkili uygulayıcıyı organize eder; bahçe görevlisi talimata uyar, tehlike ve şikâyetleri yönetime bildirir."
 },
 {
  "id": "kapici",
  "ad": "Site ve apartman görevlisi (kapıcı) talimatı",
  "kat": "Göreve özgü",
  "gorev": [
   "site"
  ],
  "amac": "Site ve apartman ortak alanlarında temizlik, bakım ve gözetim işleri sırasında görevlinin ve sakinlerin zarar görmesini önlemek.",
  "kapsam": "Konut sitesi ve apartmanda kapıcı, site görevlisi veya ortak alan görevlisi olarak çalışan kişiler.",
  "md": [
   "Merdiven, giriş ve ortak alanları ıslak temizlediğinizde uyarı levhası koyun; kuruyana kadar kaldırmayın, kaygan zemin bırakmayın.",
   "Çöp ve atık toplarken eldiven takın; torbaları sıkıştırıp bastırmayın, içindeki kırık cam ve iğneye karşı torbayı gövdenizden uzakta tutun.",
   "Ağır çöp, kömür, odun ve eşyaları tek başınıza taşımayın; el arabası kullanın ya da yardım isteyin, bel ve dizlerinizi zorlamayın.",
   "Kazan dairesi, elektrik panosu, hidrofor ve asansör makine dairesine yalnızca yetkiniz varsa girin; yetkisiz müdahale etmeyin, arıza olursa site yönetimine bildirin.",
   "Ortak alan lambası ve ampul değiştirirken enerjiyi kesin, sağlam merdiven kullanın; ıslak elle ya da ıslak zeminde elektrikli cihaza dokunmayın.",
   "Kış aylarında buzlanma, kar ve don olan yolları tuzlayın ya da temizleyin; çatı ve saçak buzlarına karşı alanı işaretleyin.",
   "Temizlik kimyasallarını etiketli kaplarında kullanın, karıştırmayın ve çocukların ulaşamayacağı kilitli yerde saklayın.",
   "Asansörde sıkışma olursa kapıyı zorla açmaya çalışmayın; sakinleri sakinleştirin, asansör firmasına ve gerekirse itfaiyeye (112) haber verin.",
   "Yangın merdiveni, kaçış yolu ve bina girişlerini eşya ve çöple kapatmayın; sakinlerin koyduğu eşyayı yönetime bildirin.",
   "Yangın söndürücünün ve yangın dolabının nerede olduğunu, toplanma yerini bilin; yangın ve gaz kokusunda binayı boşaltmaya yardım edin.",
   "Çatı, teras ve balkon gibi yüksek yerlerde emniyetsiz çalışmayın; gerektiğinde uzman bir firma çağırın.",
   "Kaza ve ramak kalayı hemen site yöneticisine bildirin; yönetici ile iletişimi her zaman açık tutun.",
   "Yalnızca görev tanımınızdaki işi ve yetkili olduğunuz alanı kullanın; görev ve yetkinizin dışında kalan bir iş ya da alan için sorumlunuza başvurun. Ayrıntı için \"Görev, yetki ve alan sınırları talimatı\"."
  ],
  "yasak": [
   "Yetkisiz olarak kazan dairesi ya da elektrik panosuna müdahale etmek.",
   "Kaçış yolunu kilitli ya da dolu bırakmak.",
   "Kimyasalı içecek şişesine boşaltmak.",
   "Asansör boşluğuna girmek.",
   "Görevi dışındaki elektrik, tesisat ya da asansör onarımına girişmek.",
   "Sakinlerin dairesine yetkisiz girmek."
  ],
  "kkd": "İş eldiveni, kaymaz kapalı iş ayakkabısı; temizlikte kimyasala dayanıklı eldiven ve gerekirse gözlük; gece ya da dışarıda yansıtıcı yelek.",
  "sorumlu": "Site yöneticisi görev dağılımını, yetkileri ve malzemeyi sağlar; görevli talimata uyar, tehlikeleri ve arızaları yönetime bildirir."
 },
 {
  "id": "gorevsinir",
  "ad": "Görev, yetki ve alan sınırları talimatı",
  "kat": "Genel",
  "gorev": [
   "hepsi"
  ],
  "amac": "Herkesin yalnızca kendi görevini ve yetkisi dahilindeki işi yapmasını, yetkisi olmayan iş ve alanlara girmemesini sağlayarak kazaları ve yetkisiz müdahaleleri önlemek.",
  "kapsam": "İşyerinde çalışan tüm personel, geçici çalışanlar, stajyerler, taşeron çalışanları ve ziyaretçiler.",
  "md": [
   "Her çalışan, görev tanımında yazan işi yapar; görev dışı bir iş istendiğinde yetkisi ve eğitimi yoksa yapmaz, sorumlusuna bildirir.",
   "Yetki ve eğitim gerektiren işleri (forklift, yüksekte çalışma, elektrik, kimyasal ve ilaç uygulaması, kazan ve pano işleri gibi) yalnızca bu eğitimi almış ve yetkilendirilmiş kişi yapar.",
   "Çalışan, görev yeri dışındaki alanlara iş gerekmedikçe girmez; elektrik odası, kazan dairesi, depo, makine dairesi, çatı ve teras gibi yerler yetkisiz kişilere kapalıdır.",
   "\"Yetkili personel dışında giremez\" ve benzeri levha ya da kilitli kapı olan yere izinsiz girilmez; kapı ve kilit açılmaya çalışılmaz.",
   "Başkasının görevini ya da makinesini, sahibinin bilgisi olmadan kullanmayın; aracı, aleti ve anahtarı yetkili kişiden izinle alın.",
   "Arızalı ya da bozuk bir makine, elektrik panosu veya ekipmanı kendiniz onarmaya çalışmayın; kullanmayı bırakın, uyarı levhası koyun ve sorumluya haber verin.",
   "Koruyucu kapak, emniyet düzeneği ve alarm gibi güvenlik sistemlerini kimse devre dışı bırakmaz, değiştirmez ya da çıkarmaz.",
   "Yeni gelen, geçici ve taşeron çalışanlara hangi alanlara girebilecekleri, hangi işleri yapabilecekleri ve kimden talimat alacakları ilk gün anlatılır.",
   "Ziyaretçiler ve dışarıdan gelen kişiler yalnızca kendilerine gösterilen alanda ve eşlikle dolaşır; çalışma alanına yetkisiz girenleri görenler sorumluya haber verir.",
   "Acil bir durumda herkes, kendi eğitimi dahilinde ilk müdahaleyi yapar ve yardım ister; tehlikeli bir ortama kendi başına girmez.",
   "Görev ve yetki sınırı belirsiz bir durumda, işi yapmadan önce sorumluya sorulur."
  ],
  "yasak": [
   "Yetkisi ve eğitimi olmadığı işi yapmak.",
   "Yetkisiz olarak kilitli, kapalı ya da levhalı alana girmek.",
   "Güvenlik düzeneğini devre dışı bırakmak.",
   "Başkasının makinesini ya da aracını izinsiz kullanmak."
  ],
  "kkd": "Girilen alana ve yapılan işe göre ilgili talimattaki donanım kullanılır.",
  "sorumlu": "İşveren veya vekili görev ve yetkileri belirler, yetki gerektiren alanları işaretler ve kilitler; çalışan bu sınırlara uyar; amir yetkisiz işe ve alana girişi engeller."
 },
 {
   "id": "mutfakgorevli",
   "ad": "Mutfak ve üretim görevlisi talimatı",
   "kat": "Göreve özgü",
   "gorev": [
     "mutfak"
   ],
   "amac": "Mutfakta yanık, kesik, kayma ve yangın risklerini azaltmak; çalışanın kendisini ve çevresindekileri korumasını sağlamak.",
   "kapsam": "Mutfakta ve üretim alanında yemek hazırlayan, pişiren, bulaşık yıkayan ve temizlik yapan tüm çalışanlar.",
   "md": [
     "Vardiya başında çalışma alanına bakın; zemin kuru, yürüyüş yolu açık ve ocak, fritöz, makine ve aydınlatma çalışır durumda olmalıdır. Bir eksik görürseniz işe başlamadan sorumluya bildirin.",
     "Kaymaz tabanlı, kapalı ve rahat iş ayakkabısı giyin; uzun saçı toplayın, kolye, bileklik ve sarkan takıları çıkarın.",
     "Sıcak tencere, tava ve tepsiyi taşırken yolun açık olduğundan emin olun, yüksek sesle \"arkanızdan geçiyorum, sıcak\" gibi uyarı verin; kapları aşırı doldurmayın.",
     "Sıcak kaplara, fırın ve ocak yüzeylerine kuru ve kalın tutuş bezi ya da eldivenle dokunun; ıslak bez buharla yakabilir, kullanmayın.",
     "Kapak açarken buhar yüzünüze gelmeyecek şekilde kapağı kendinizden uzağa doğru kaldırın.",
     "Bıçakları keskin tutun, kesme tahtası üzerinde ve kendinizden uzağa kesin; kullanmadığınız bıçağı yerine koyun, bulaşık suyunun içinde bırakmayın.",
     "Yere dökülen su, yağ ve yiyeceği hemen temizleyin; temizlenene kadar uyarı levhası koyun.",
     "Ağır gıda kutusu, gaz tüpü ve çuvalı tek başınıza zorlanarak taşımayın; yardım isteyin ya da el arabası kullanın.",
     "Temizlik kimyasallarını yalnızca etiketinde yazan şekilde kullanın, farklı ürünleri birbirine karıştırmayın ve başka bir kaba boşaltmayın.",
     "Yanık, kesik ya da kayma gibi her kazayı ve az kalan olayı, küçük de olsa, sorumluya bildirin.",
     "Görev tanımınızın dışında kalan makine ve alana girmeyin; ayrıntı için \"Görev, yetki ve alan sınırları talimatı\"."
   ],
   "yasak": [
     "Islak elle elektrikli makineye, prize ya da fişe dokunmak.",
     "Sıcak kabı, yolu kapatan ya da kalabalık bir yerde taşımak.",
     "Acil çıkışı ve yangın söndürücünün önünü kasa, koli ya da araçla kapatmak.",
     "Koruyucu kapağı çıkarılmış ya da arızalı makineyi kullanmak."
   ],
   "kkd": "Kaymaz iş ayakkabısı; sıcak yüzeyle çalışırken ısıya dayanıklı eldiven ya da tutuş bezi; bulaşık ve kimyasalda su geçirmez eldiven; gerektiğinde önlük ve gözlük.",
   "sorumlu": "Mutfak sorumlusu alanı vardiya başında kontrol eder, eksikleri giderir; çalışan bu talimata uyar, kazaları ve tehlikeli durumları bildirir."
 },
 {
   "id": "sicakyag",
   "ad": "Sıcak yağ ve fritöz kullanma talimatı",
   "kat": "Mutfak",
   "gorev": [
     "mutfak"
   ],
   "amac": "Fritöz ve kızartma yağından kaynaklanan yanık ve yağ yangını risklerini önlemek.",
   "kapsam": "Fritöz, tava ya da kızartma ocağı kullanan, yağ filtresi ve temizliği yapan çalışanlar.",
   "md": [
     "Kullanmadan önce fritöz ve çevresine bakın; kablo ve fiş sağlam, zemin kuru ve yağ damlası ya da sızıntısı olmamalıdır.",
     "Yağ kabını, üreticinin gösterdiği seviye çizgisini aşmayacak şekilde doldurun; hem çok az hem çok fazla yağ tehlikelidir.",
     "Donmuş ürünün buzunu ve ıslak ürünün suyunu, yağa atmadan önce giderin; su sıcak yağda sıçrayarak yanığa neden olur.",
     "Ürünü sepetle yağa yavaşça ve kendinizden uzaktan bırakın; yağa atlayarak ya da yukarıdan fırlatarak bırakmayın.",
     "Yağı sürekli kontrol edin; duman çıkarmaya başlayan ya da yanık kokan yağı kullanmayın, sorumluya haber verin.",
     "Fritöz çalışırken başından ayrılmayın; ayrılmanız gerekiyorsa cihazı kapatın ya da yerinize birini bırakın.",
     "Yağı değiştirirken ve süzerken cihazın kapalı olduğundan ve yağın yeterince soğuduğundan emin olun; yağı uygun, sağlam ve kapaklı kaba alın, yola ya da gideri dökmeyin.",
     "Yağ yangınında suya ve hortuma asla yönelmeyin: cihazı kapatın, mümkünse kapakla ya da yangın battaniyesiyle üzerini örtün, yağ yangınına uygun söndürücü varsa onu kullanın; yangın büyürse 112'yi arayın ve herkesi dışarı çıkarın."
   ],
   "yasak": [
     "Yağ yangınına su dökmek.",
     "Isınmış yağı taşımak ve kullanılmış yağı gidere dökmek.",
     "Yağı fritöz kapağı açıkken, çalışırken başsız bırakmak.",
     "Islak ya da buzlu ürünü yağa doğrudan atmak."
   ],
   "kkd": "Isıya dayanıklı eldiven ya da tutuş bezi, kol örten önlük, kaymaz ayakkabı, gerektiğinde yüz koruyucu.",
   "sorumlu": "Mutfak sorumlusu fritöz bakımını, yağ değişimini ve yağ yangınına uygun söndürücünün yerini takip eder; çalışan talimata uyar, arızayı bildirir."
 },
 {
   "id": "ocakizgara",
   "ad": "Ocak, ızgara ve fırın kullanma talimatı",
   "kat": "Mutfak",
   "gorev": [
     "mutfak"
   ],
   "amac": "Ocak, ızgara ve fırın kullanımında yanık, patlama ve yangın risklerini azaltmak.",
   "kapsam": "Gazlı ya da elektrikli ocak, ızgara, tava ve fırın kullanan çalışanlar.",
   "md": [
     "Kullanmadan önce ocak, ızgara ve fırının çevresine bakın; yanıcı bez, kâğıt, karton ve yağlı malzeme yakında olmamalıdır.",
     "Gazlı cihazı yakmadan önce gaz kokusu olup olmadığına bakın; koku varsa yakmayın (gaz kokusu talimatına bakın).",
     "Ocağı, kullanılmayan gözün kapalı olduğundan emin olarak yakın; yanma düzgün değilse ya da alev dalgalanıyorsa durdurun ve sorumluya bildirin.",
     "Tencere ve tavanın sapını, başkasının çarpmayacağı şekilde içe doğru çevirin.",
     "Cihazın havalandırma ve davlumbaz sistemlerini açık tutun; yağlı filtreler dolmadan temizlenmelidir.",
     "Çalışan ocak, ızgara ve fırının başından uzun süre ayrılmayın; ayrılmanız gerekirse kapatın ya da birine devredin.",
     "Fırını açarken yüzünüzü ve gövdenizi kapaktan uzak tutun; sıcak hava ve buhar çıkabilir. Sıcak tepsiyi ısıya dayanıklı eldivenle çıkarın.",
     "Vardiya sonunda tüm cihazları ve gaz vanasını kapatın, gaz tüpü varsa vanasının kapalı olduğunu kontrol edin.",
     "Cihazlarda arıza, sızıntı ya da olağan dışı ses görürseniz kullanmayı bırakın, uyarı levhası koyun ve sorumluya haber verin."
   ],
   "yasak": [
     "Gaz kokusu varken ocak, çakmak ya da kibrit yakmak.",
     "Cihazın üzerine ya da çevresine yanıcı malzeme koymak.",
     "Çalışırken cihazın gaz bağlantısını ya da hortumunu kendi başına sökmek.",
     "Cihazı ıslak elle ya da ıslak zeminde elektrik bağlantısına dokunarak kullanmak."
   ],
   "kkd": "Isıya dayanıklı eldiven ya da tutuş bezi, kapalı ve kaymaz ayakkabı, gerekirse önlük.",
   "sorumlu": "Mutfak sorumlusu cihaz bakımını, davlumbaz temizliğini ve gaz tesisatının yetkili kişilerce kontrolünü takip eder; çalışan talimata uyar."
 },
 {
   "id": "gazkokusu",
   "ad": "Gaz kokusu ve gaz tüpü güvenliği talimatı",
   "kat": "Acil durum",
   "gorev": ["mutfak", "teknik"],
   "amac": "Gaz kaçağı ve tüp kullanımından doğabilecek patlama ve yangını önlemek, kaçak durumunda doğru davranışı bilmek.",
   "kapsam": "Doğal gaz ya da tüp gaz bulunan mutfak, kafe ve kazan dairesinde çalışan veya bulunan herkes.",
   "md": [
     "Gaz kokusu alırsanız hemen ocağı, cihazları ve gaz vanasını kapatın.",
     "Ateş yakmayın; kibrit, çakmak ve ocak kullanmayın; elektrik düğmesini açıp kapatmayın, zil ve telefonu aynı ortamda kullanmayın, vantilatör çalıştırmayın.",
     "Pencere ve kapıları açarak ortamı havalandırın.",
     "Çalışanları ve müşterileri dışarıya, güvenli yere çıkarın; sorumluya ve yetkili gaz dağıtım firmasına dışarıdan haber verin, tehlike büyükse 112'yi arayın.",
     "Gaz tüpünü, üretici ve yetkili servisin gösterdiği şekilde, dik, sağlam, sıcaktan ve ateşten uzak durumda tutun; tüpü yatırmayın.",
     "Tüp bağlantısını ve hortumu kullanmadan önce eksik, çatlak, yıpranma ya da koku açısından kontrol edin; sızıntıyı sabunlu su ile arayın, kibrit ve çakmakla aramayın.",
     "Tüp değişimini yalnızca bu konuda bilgilendirilmiş ve yetkilendirilmiş kişi yapar; boş ve dolu tüpleri ayrı ve havadar bir yerde saklayın.",
     "Doğal gaz tesisatı ve cihaz bakımı yalnızca yetkili kişilerce yapılır."
   ],
   "yasak": [
     "Gaz kaçağını kibrit ya da çakmakla aramak.",
     "Tüp ya da gaz hortumunu çatlak, yıpranmış ya da süresi geçmiş haliyle kullanmak.",
     "Tüpü ısı kaynağının yanında, tahliye yolunda ya da kapalı, havasız dolapta tutmak.",
     "Gaz tesisatına yetkisiz müdahale etmek."
   ],
   "kkd": "Normal koşullarda gerekmez; tüp taşırken iş eldiveni ve koruyucu ayakkabı.",
   "sorumlu": "İşveren ya da vekili gaz tesisatının ve cihazların yetkili kişilerce kontrolünü, vanaların yerinin işaretlenmesini ve acil durum numaralarının görünür yerde bulunmasını sağlar; çalışan bu talimata uyar."
 },
 {
   "id": "mutfakbicak",
   "ad": "Mutfakta bıçak ve dilimleme makinesi kullanma talimatı",
   "kat": "Mutfak",
   "gorev": [
     "mutfak"
   ],
   "amac": "Bıçak, döner bıçağı ve dilimleme/kıyma makinelerinden doğan kesik ve uzuv yaralanması risklerini önlemek.",
   "kapsam": "Mutfakta bıçak, et ve sebze dilimleme makinesi, kıyma makinesi ve döner bıçağı kullanan çalışanlar.",
   "md": [
     "Yalnızca bu makine ve bıçağı kullanması için eğitim almış kişi çalıştırır.",
     "Makineyi çalıştırmadan önce koruyucu kapak ve emniyet düzeneğinin yerinde ve sağlam olduğunu kontrol edin; eksikse kullanmayın.",
     "Makineyi temizlemeden, bıçağı değiştirmeden ya da sıkışmayı gidermeden önce kapatın ve fişini çekin; bıçağın tam durmasını bekleyin.",
     "Ürünü makineye iterken eliniz yerine itme aparatını kullanın; ürünün son kısmını elle bastırmayın.",
     "Bıçağı kesme tahtasının üzerinde, ıslak ve kaygan olmayan sabit bir yüzeyde kullanın; tahtanın altına ıslak bez koyarak kaymasını önleyin.",
     "Düşen bıçağı tutmaya çalışmayın, geri çekilin ve düşmesine izin verin.",
     "Bıçağı taşırken ucunu aşağı ve vücudunuzdan uzağa doğru tutun; yere ya da önünüzdeki kişiye doğrultmayın.",
     "Kesici aleti temizlerken bıçağın kesmeyen sırtından başlayın ve bulaşık suyunda bırakmayın; bıçağı yerine ya da bıçaklığına koyun.",
     "Kesik ya da yaralanmada temiz bir bezle baskı uygulayın ve sorumluya bildirin; kanama durmuyorsa 112'yi arayın."
   ],
   "yasak": [
     "Makine çalışırken koruyucu kapağı açmak ya da çıkarmak.",
     "Makine çalışırken elle ürün itmek, temizlemek ya da sıkışmayı gidermek.",
     "Eğitimi olmayan kişinin makineyi kullanması.",
     "Bıçağı yere atmak ya da elde tutarak başka bir işe geçmek."
   ],
   "kkd": "Kesilmeye dayanıklı eldiven (tezgâhta tutan elde), kapalı ve kaymaz ayakkabı; makine temizliğinde su geçirmez eldiven.",
   "sorumlu": "Mutfak sorumlusu makine eğitimini, bakımını ve koruyucu kapakların yerinde olmasını sağlar; çalışan talimata uyar."
 },
 {
   "id": "kayma",
   "ad": "Islak zemin, kayma ve düşmeyi önleme talimatı",
   "kat": "Genel",
   "gorev": [
     "hepsi"
   ],
   "amac": "Islak, yağlı ya da dağınık zeminden doğan kayma, takılma ve düşme yaralanmalarını önlemek.",
   "kapsam": "Mağaza, mutfak, depo ve ortak alanlarda çalışan, temizlik yapan ve geçiş yapan herkes.",
   "md": [
     "Yola çıkarken zemine bakın; ıslak, yağlı ya da kaygan bir yer görürseniz üstünden geçmeyin, etrafından dolaşın ya da temizleyin.",
     "Döküntüyü fark eden kişi, ilgisi olmasa da, ya hemen siler ya da temizlenene kadar başında bekler ve sorumluya haber verir.",
     "Silme ve paspas yaparken uyarı levhasını ıslak alanın hem başlangıcına hem sonuna koyun, işi bitince kaldırın; paspasın zemini kuruturken geride ıslak bırakmamasına dikkat edin.",
     "Yağmurlu havada girişteki paspası ve zemini sık kontrol edin; ıslak ayakkabı zemini kayganlaştırır.",
     "Geçiş yollarını, merdiven başını ve acil çıkışı koli, kablo, hortum ve çöp torbasıyla kapatmayın.",
     "Kabloları geçiş yolunda sarkıtmayın; zorunluysa kablo koruyucuyla sabitleyin ya da yola paralel yerleştirin.",
     "Uygun, kaymaz tabanlı ve kapalı ayakkabı giyin; yüksek topuklu ya da gevşek ayakkabıyla yük taşımayın.",
     "Koşmayın, telefona bakarak yürümeyin; görüşünüzü kapatan yük taşımayın.",
     "Düşme, kayma ya da az kalan olayı hemen sorumluya bildirin; kazanın tekrarlanmaması için nedenini birlikte inceleyin."
   ],
   "yasak": [
     "Silinmemiş döküntünün başından, görmezden gelerek geçmek.",
     "Uyarı levhasız ıslak paspas yapmak.",
     "Geçiş yolunu ve acil çıkışı koli, kablo ya da malzemeyle kapatmak.",
     "Kaygan zeminde koşmak."
   ],
   "kkd": "Kaymaz tabanlı kapalı ayakkabı; temizlik yapanlar için su geçirmez eldiven.",
   "sorumlu": "İşveren ya da vekili zeminin kaymaz ve temiz olmasını, uyarı levhalarının bulunmasını ve geçiş yollarının açık kalmasını sağlar; çalışan talimata uyar ve döküntüyü bildirir."
 },
 {
   "id": "provakabini",
   "ad": "Prova kabini ve ürün toplama talimatı",
   "kat": "Mağaza",
   "gorev": [
     "satis",
     "kasa"
   ],
   "amac": "Prova kabininde ve kabin çevresinde müşteri ile çalışanın düşme, takılma ve yaralanma risklerini azaltmak; acil durumda kabinlerin kontrol edilmesini sağlamak.",
   "kapsam": "Prova kabinini açan, düzenleyen, kabinden ürün toplayan ve müşteriyi karşılayan tüm mağaza çalışanları.",
   "md": [
     "Vardiya başında her kabini kontrol edin: zemin kuru ve temiz, ayna ve askı çubuğu sağlam, perde ya da kapı düzgün çalışıyor, ışık yanıyor olmalıdır.",
     "Kabin içine ürün dışında gereksiz malzeme, koli ve fazla askı koymayın; yerdeki ürün ve askı müşteriyi düşürebilir.",
     "Kabin çevresinde ve çıkışında geçiş yolunu açık tutun; toplanmış ürün arabasını yolu kapatacak şekilde bırakmayın.",
     "Askıları toplarken kollarınızın arasında görüşünüzü kapatacak kadar yük taşımayın; gerekirse iki seferde ya da bir arabayla taşıyın.",
     "Kabinden ürün toplarken kabine girmeden önce seslenin ya da kontrol edin; içinde müşteri varsa perdeyi açmayın.",
     "Kabin zemini ıslak, kaygan ya da kırık cam, iğne ve toplu iğne gibi keskin madde varsa hemen temizleyin; gerekiyorsa kabini kapalı tutun ve sorumluya haber verin.",
     "Ayna, askılık ve perde rayı gevşekse ya da sallanıyorsa kullandırmayın; sorumluya bildirin ve onarılana kadar kabini kapatın.",
     "Çocuklu müşteriyi ve yardıma ihtiyacı olanı, kabin kullanırken yalnız bırakmayın ya da kabine yakın yerde bekleyerek destek olun.",
     "Acil durum ya da tahliyede, çıkmadan önce kabinleri hızlıca kontrol edip içerideki müşterileri çıkışa yönlendirin; tehlikeli bir yere girmeyin, kabin kapılarını kilitlemeyin.",
     "Kabin çevresinde şüpheli bir durum ya da hırsızlık şüphesi görürseniz müşteriyle tartışmayın, sorumluya ve güvenliğe haber verin."
   ],
   "yasak": [
     "Kabinin içini ya da önünü koliyle ve araçla kapatmak.",
     "Kabin kapısını ya da perdesini içeriden kilitli bırakmak.",
     "Müşteri içindeyken kabine girmek ya da perdeyi açmak.",
     "Arızalı ayna ya da askılığı kullanıma açık bırakmak."
   ],
   "kkd": "Normal koşullarda gerekmez; kaymaz tabanlı kapalı ayakkabı önerilir.",
   "sorumlu": "Mağaza sorumlusu kabinlerin günlük kontrolünü ve arızaların giderilmesini sağlar; çalışan talimata uyar ve eksikleri bildirir."
 },
 {
   "id": "mankenvitrin",
   "ad": "Manken giydirme ve vitrin düzenleme talimatı",
   "kat": "Mağaza",
   "gorev": [
     "satis"
   ],
   "amac": "Manken giydirme, vitrin ve ürün sergileme işlerinde devrilme, ezilme, kesilme ve düşme risklerini azaltmak.",
   "kapsam": "Manken giydiren, vitrin ve reyon düzenleyen, süsleme ve ışıklandırma yapan mağaza çalışanları.",
   "md": [
     "Mankeni giydirmeden önce sabit olup olmadığına bakın; sabit olmayan mankeni devrilmeyecek şekilde, sağlam bir zeminde ve gerekirse ikinci bir kişiyle tutarak çalışın.",
     "Mankeni taşırken bacak, kol ve gövdeyi sıkıca kavrayın; kolu ya da başı çıkarırken parmaklarınızın ayrılan parçaların arasında kalmamasına dikkat edin.",
     "Ağır ya da büyük mankeni tek başınıza kaldırmayın, yardım isteyin; yüksekteki mankeni ya da ürünü sabit ve sağlam bir basamakla çalışarak indirin.",
     "Toplu iğne, ataç ve iğneyi tek bir kutuda tutun; ağzınızda ya da giysinizde taşımayın, kullandıktan sonra yerde bırakmayın.",
     "Vitrin camı ve aynayı, kenar ve köşelerini kontrol ederek kullanın; çatlak ya da kırık cam varsa vitrini kapatın ve sorumluya bildirin.",
     "Vitrin içinde çalışırken zemindeki kablo, süs ve ürünü toplayın; çıkışın ve geçiş yolunun açık olduğundan emin olun.",
     "Vitrin ışığına ve spota dokunmadan önce ampulün soğumasını bekleyin; sıcak ampulü ve spotu elleyerek ayarlamayın. Elektrik bağlantılarını ıslak elle ya da ıslak bezle silerek temizlemeyin.",
     "Yüksek bir yerde (vitrin üstü, raf tepesi) çalışırken portatif merdiveni talimata uygun kullanın; masa, sandalye ya da koli üzerine çıkmayın.",
     "Kaldırma, itme ve çekme işlerinde bel ve sırtınızı zorlamayın; \"Elle taşıma ve kaldırma talimatı\"na uyun."
   ],
   "yasak": [
     "Sabit olmayan mankeni yalnız başına, dengesiz zeminde taşımak ya da bırakmak.",
     "Sandalye, koli ya da masa üzerine çıkarak yüksekte çalışmak.",
     "Toplu iğne ve iğneyi ağızda ya da giysi üzerinde taşımak.",
     "Sıcak spot ya da ampulü elle ayarlamak."
   ],
   "kkd": "Gerektiğinde iş eldiveni (cam ve keskin kenar için), kaymaz kapalı ayakkabı.",
   "sorumlu": "Mağaza sorumlusu vitrin düzenini, mankenlerin sabitliğini ve sağlam basamak ya da merdiven bulunmasını sağlar; çalışan talimata uyar."
 },
 {
   "id": "alarmsokum",
   "ad": "Güvenlik etiketi ve alarm sökme talimatı",
   "kat": "Mağaza",
   "gorev": [
     "satis",
     "kasa"
   ],
   "amac": "Ürünlerden alarm etiketi, iğneli etiket ve güvenlik aparatı sökerken kesik, batma ve mürekkep teması risklerini önlemek.",
   "kapsam": "Kasada ya da satış alanında ürünlerden güvenlik etiketi ve alarm aparatı söken tüm çalışanlar.",
   "md": [
     "Etiketi yalnızca mağazanın verdiği sökme aygıtıyla ve kendisi için tasarlandığı şekilde sökün; çatal, makas ya da bıçakla zorlamayın.",
     "Sökücüyü sabit bir tezgâhta ve ürünü tutan elinizin sökücü ile iğnenin önüne gelmeyeceği şekilde kullanın; iğnenin ucunu kendinizden ve başkasından uzağa tutun.",
     "Ürünü sökerken elinizi ya da parmağınızı etiketin arkasına koymayın; zorlayarak çekmeyin, gerekiyorsa sorumluya sorun.",
     "Sökülen iğne ve etiketi, kasanın yanındaki kapaklı kutuda toplayın; masada, ceplerde ve yerde bırakmayın.",
     "Mıknatıslı sökücüyü kredi kartı, telefon ve saat gibi cihazlardan uzak tutun. Kalp pili ya da benzeri tıbbi cihaz kullanan çalışan, sökücüyü kullanmadan önce sorumlusuna ve hekimine danışsın.",
     "Mürekkepli etiketi yalnızca sökme aygıtıyla açın; zorlayarak ya da elle koparmayın, mürekkep ürüne ve elinize bulaşabilir. Cildinize bulaşırsa su ve sabunla yıkayın; göze ya da ağza gelirse bol suyla yıkayıp sorumluya bildirin.",
     "Kasada ya da yakınında bir şey sökülemez ya da bozulmuşsa sökücüyü kullanmayı bırakın, sorumluya bildirin.",
     "Müşteri ile tartışma çıkarsa tartışmayın, sakin kalın ve sorumluya haber verin."
   ],
   "yasak": [
     "Etiketi makas, bıçak ya da başka sivri aletle zorlayarak çıkarmak.",
     "Sökülmüş iğneyi masada, ceplerde ya da yerde bırakmak.",
     "Sökücüyü çocukların ya da müşterilerin erişebileceği yerde bırakmak.",
     "Mürekkepli etiketi müşterinin ya da başkasının yüzüne yakın açmak."
   ],
   "kkd": "Gerektiğinde kesilmeye ve batmaya dayanıklı eldiven.",
   "sorumlu": "Mağaza sorumlusu sökme aygıtlarının bakımını, kapaklı atık kutusunu ve çalışan eğitimini sağlar; çalışan talimata uyar."
 },
 {
   "id": "avmacil",
   "ad": "AVM içi mağazada acil durum davranış talimatı",
   "kat": "Acil durum",
   "gorev": [
     "hepsi"
   ],
   "amac": "AVM içinde yer alan mağazada yangın, deprem ya da tahliye gibi durumlarda çalışanın ve müşterinin doğru ve hızlı hareket etmesini sağlamak.",
   "kapsam": "AVM içinde bulunan mağazada çalışan, görev yapan ve bulunan herkes.",
   "md": [
     "Mağazanın acil çıkışlarını, AVM'nin yönlendirme levhalarını ve toplanma alanını önceden öğrenin; AVM yönetiminin ve acil durum planının gösterdiği yolu izleyin.",
     "AVM'nin alarm ya da anonsunu duyduğunuzda işinizi bırakın, sakin kalın ve acil durum ekibinin ya da sorumlunun yönlendirmesini izleyin.",
     "Müşterilere sakin ve net bir şekilde en yakın güvenli çıkışı gösterin; koşmadan, itişmeden çıkmalarını sağlayın.",
     "Prova kabinleri, depo ve yan odalar dahil mağazayı hızlıca kontrol edin; içeride kalan olmadığından emin olun. Kendinizi tehlikeye atmayın, yangın ya da duman varsa kontrolden vazgeçin.",
     "Asansörü kullanmayın; yalnızca acil çıkış ve merdiveni kullanın.",
     "Değerli eşyayı, parayı ya da kişisel eşyayı toplamak için zaman kaybetmeyin; önce insanların çıkmasını sağlayın.",
     "Toplanma alanında kendi mağazanızın çalışanlarını sayın, eksik varsa sorumluya ve AVM görevlisine bildirin.",
     "Mağaza sorumlusu, AVM yönetimi ile tahliye ve tatbikat koordinasyonunu kurar; mağaza acil durum ekiplerinin ve AVM ekiplerinin görev paylaşımı önceden bilinir.",
     "Yangın ve duman tespitinde 112'yi ve AVM güvenliğini aramaktan çekinmeyin; küçük bir başlangıç yangınında yalnızca eğitimliyseniz ve kendinizi tehlikeye atmıyorsanız söndürücü kullanın."
   ],
   "yasak": [
     "Asansör kullanarak tahliye olmak.",
     "Acil çıkışı kilitli, kapalı ya da önü kapalı bırakmak.",
     "Müşteriyi ya da çalışanı geride bırakıp yalnız çıkmak.",
     "Eşyayı almak için tahliye yolunda oyalanmak."
   ],
   "kkd": "Gerekmez.",
   "sorumlu": "İşveren ya da vekili AVM yönetimi ile acil durum koordinasyonunu kurar, tahliye planını ve yönlendirme levhalarını görünür tutar, destek elemanlarını eğitir; çalışan talimata uyar."
 },
 {
   "id": "kazabildirim",
   "ad": "Kaza, ilk yardım ve olay bildirim talimatı",
   "kat": "Acil durum",
   "gorev": [
     "hepsi"
   ],
   "amac": "Yaralanma ve olay olduğunda doğru ilk müdahaleyi yapmak ve olayı eksiksiz bildirmek.",
   "kapsam": "İşyerinde çalışan, ziyaret eden ya da bulunan herkes.",
   "md": [
     "İlk yardım çantasının yerini ve ilk yardımcı olarak görevlendirilen kişilerin kim olduğunu bilin; çanta kolay ulaşılır yerde ve içi eksiksiz olmalıdır.",
     "Bir yaralanma olduğunda önce kendi güvenliğinizi sağlayın: tehlike devam ediyorsa (elektrik, yangın, düşen yük) önce kaynağı kesin ya da yaralıyı güvenle uzaklaştırın, kendinizi tehlikeye atmayın.",
     "Durumu sorumluya ve ilk yardımcıya hemen bildirin; ciddi yaralanma, bilinç kaybı, ağır kanama, yanık ya da solunum güçlüğünde derhal 112'yi arayın.",
     "Eğitimli değilseniz yaralıyı gereksiz yere hareket ettirmeyin; ilk yardımcı ya da sağlık ekibi gelene kadar yanında kalın, onu rahat ve sakin tutun.",
     "Küçük kesik ve yanıkta temiz ve uygun malzemeyle ilk bakımı yapın, ilk yardım çantasından kullanılan malzemeyi sorumluya bildirin.",
     "Her yaralanmayı, az kalan olayı ve maddi hasarı, küçük de olsa, sorumluya bildirin; kim, nerede, ne zaman, nasıl ve ne olduğu kısa notla yazılır.",
     "İş kazası, yasal süre içinde ve usulüne uygun biçimde işveren tarafından ilgili kuruma bildirilir; çalışan bu konuda sorumluya bilgi ve yardım sağlar.",
     "Kazanın nedeni sorumlu ile birlikte incelenir; tekrarlanmaması için düzeltici önlem alınır ve ilgili çalışanlara anlatılır."
   ],
   "yasak": [
     "Yaralanmayı ya da olayı gizlemek ya da bildirmemek.",
     "Eğitimsiz olarak yaralıya ilaç vermek ya da yarayı kendi yöntemleriyle tedavi etmek.",
     "İlk yardım çantasının yerini kilitli ya da ulaşılamaz bırakmak.",
     "Tehlike sürerken yaralıya kendini tehlikeye atarak müdahale etmeye çalışmak."
   ],
   "kkd": "İlk yardım uygularken eldiven.",
   "sorumlu": "İşveren ya da vekili ilk yardım malzemesini ve görevlendirilmiş ilk yardımcıyı bulundurur, kazaları kayıt altına alır ve yasal süre içinde bildirir; çalışan olayı gecikmeden bildirir."
 },
 {
  "id": "ogretmensinif",
  "ad": "Öğretmen ve sınıf güvenliği talimatı",
  "kat": "Okul / eğitim kurumu",
  "gorev": [
   "okul"
  ],
  "amac": "Dersin başından sonuna sınıfta öğrenci ve öğretmenin zarar görmesini önlemek.",
  "kapsam": "Sınıf, derslik ve etüt odasında ders veren öğretmenler ve eğitim görevlileri.",
  "md": [
   "Derse girmeden önce sınıfın kapı, pencere, sıra ve zemin durumuna bakın; kırık cam, çıkıntılı çivi, devrilmeye yatkın dolap veya ıslak zemin görürseniz öğrenciyi oturtmadan idareye bildirin.",
   "Sınıfın çıkış yolunu ve kapı önünü kapatmayın; sıra düzeni ile çanta ve eşyalar acil çıkışı engellemeyecek biçimde yerleştirilsin.",
   "Pencere ve balkon kenarında öğrencinin oturmasına, eğilmesine veya pencereye çıkmasına izin vermeyin; pencere kolu ve sınırlayıcıları sağlam tutulsun.",
   "Projeksiyon, akıllı tahta ve uzatma kablolarını öğrencilerin ulaşacağı yerde açık bırakmayın; kablo yere değil kanala veya duvara sabitlensin; ıslak elle prize dokunmayın.",
   "Dolap, kitaplık ve askılı cihazların devrilmeye veya düşmeye karşı sabit olduğunu dönem başında kontrol edin.",
   "Tenefüste sınıfı kilitli ve öğrencisiz bırakmayın; teneffüs nöbeti çizelgesine uyun, koridor ve merdivende koşmaya izin vermeyin.",
   "Öğrencinin alerjisi, astımı, diyabeti, sara gibi bilinen sağlık durumunu idarenin verdiği listeden öğrenin; acil durumda uygulanacak adımları bilin.",
   "Yaralanma, bayılma veya kavga olduğunda öğrenciyi yalnız bırakmayın; ilk yardımcıyı ve idareyi çağırın, ciddi durumda 112'yi arayın, olayı tutanağa geçirin.",
   "Yangın alarmı, deprem veya tahliye durumunda sınıf listesini alın, öğrencileri sakin biçimde belirlenen yoldan toplanma alanına götürün ve sayım yapın.",
   "Uzun süre ayakta kalma, ses yorgunluğu ve öğrenci veya veli kaynaklı şiddet gibi riskleri yaşarsanız idareye ve işyeri hekimine bildirin."
  ],
  "yasak": [
   "Öğrenciyi sınıfta gözetimsiz bırakmak.",
   "Sınıf kapısını dışarıdan kilitlemek.",
   "Sandalye veya sıra üzerine çıkarak yüksekteki işi yapmak.",
   "Elektrik prizini, panosunu öğrenciye açık bırakmak."
  ],
  "kkd": "Genellikle KKD gerekmez; ilk yardım müdahalesinde eldiven.",
  "sorumlu": "Okul müdürü derslik güvenliğini ve nöbet düzenini sağlar; öğretmen kendi sınıfında yukarıdaki kurallara uyar ve eksikliği bildirir."
 },
 {
  "id": "okulnobet",
  "ad": "Okul bahçesi ve nöbet görevi talimatı",
  "kat": "Okul / eğitim kurumu",
  "gorev": [
   "okul"
  ],
  "amac": "Nöbet sırasında bahçe, koridor ve giriş-çıkış alanlarında öğrenci kazalarını ve yetkisiz girişi önlemek.",
  "kapsam": "Okul bahçesi, koridor, kantin önü ve giriş kapısında nöbet tutan öğretmen ve görevliler.",
  "md": [
   "Nöbet yerinize zamanında gidin; çizelgedeki yerinizi bırakmayın, bırakmanız gerekirse yerinize birini bildirin.",
   "Bahçede zeminin kırık, çukur, buzlu veya ıslak olup olmadığına bakın; tehlikeli yeri işaretleyin ve idareye bildirin.",
   "Oyun ve spor araçlarının (kale, pota, salıncak, kaydırak) sağlam ve sabit olduğunu gözleyin; bozuk olanı kullanıma kapatın.",
   "Merdiven, koridor ve kapı önlerinde itişme, koşma ve tırmanma gibi tehlikeli oyunları durdurun.",
   "Okul kapısında öğrencinin yalnız çıkışını ve yetkisiz kişinin girişini idarenin belirlediği kurala göre denetleyin; tanımadığınız kişiyi kapıdan geri çevirin veya idareye yönlendirin.",
   "Servis ve veli araçlarının indirme-bindirme alanını yaya yolundan ayrı tutun; öğrencinin araç geçerken yola inmesine izin vermeyin.",
   "Kavga veya kendine zarar verme durumunda öğrenciyi ayırın, sakinleştirin ve idareye bildirin; müdahale ederken kendinizi tehlikeye atmayın.",
   "Yaralanma olursa öğrenciyi hareket ettirmeden ilk yardımcıyı çağırın; kafa, boyun veya sırt yaralanmasında 112'yi arayın.",
   "Sıcak ve soğuk havada öğrencilerin gölge, su ve uygun kıyafet durumuna dikkat edin.",
   "Nöbet sonunda gördüğünüz tehlike ve olayı nöbet defterine yazın."
  ],
  "yasak": [
   "Nöbet yerini haber vermeden terk etmek.",
   "Öğrenciyi okul sınırı dışına tek başına göndermek.",
   "Kapıyı kilitleyip acil çıkışı engellemek."
  ],
  "kkd": "Nöbette görünür yelek (yol kenarında), mevsime uygun giysi.",
  "sorumlu": "Okul müdürü nöbet çizelgesini ve alanları belirler; nöbetçi öğretmen kurallara uyar, tehlike ve olayı kayda geçirir."
 },
 {
  "id": "okullab",
  "ad": "Okul laboratuvarı kullanma talimatı",
  "kat": "Okul / eğitim kurumu",
  "gorev": [
   "okul"
  ],
  "amac": "Fen, kimya, biyoloji ve bilişim laboratuvarında öğrenci ve öğretmenin kimyasal, elektrik ve kesici alet kaynaklı zarar görmesini önlemek.",
  "kapsam": "Okul laboratuvarlarında ders yapan öğretmen, laborant ve öğrenciler.",
  "md": [
   "Laboratuvara öğrenciyi öğretmensiz almayın; deneyi önceden kendiniz deneyin ve öğrencinin yaşına uygun olmayan deneyi yapmayın.",
   "Kimyasalları etiketli, kapalı ve kilitli dolapta saklayın; asit, baz, yanıcı ve oksitleyici maddeleri ayrı yerde tutun.",
   "Kimyasal şişelerin etiketini ve güvenlik bilgi formunu okuyun; etiketsiz şişeyi kullanmayın.",
   "Deney sırasında gözlük, önlük ve eldiven kullanın; uzun saçı toplayın, açık ayakkabı giymeyin.",
   "Isıtma ve alevli işte (spirto, bunsen) yanıcıları uzakta tutun; alevi bırakıp gitmeyin, işiniz bitince kapatın.",
   "Cam malzemeyi çatlak veya kırık kullanmayın; kırık camı elle toplamayın, faraş ve eldivenle toplayıp kırık cam kutusuna atın.",
   "Kimyasalı koklamayın, tatmayın; buhar çıkaran işi çeker ocakta veya havalandırması iyi olan yerde yapın.",
   "Dökülme ve sıçramada öğrenciyi uzaklaştırın; göze sıçramada göz yıkama, deriye sıçramada bol suyla yıkama yapın ve ilk yardımcıyı çağırın.",
   "Deney artığını lavaboya veya çöpe gelişigüzel atmayın; kimyasal atık kabında biriktirin ve atık için idareye başvurun.",
   "Laboratuvardan çıkarken elinizi yıkayın; yangın söndürücü, ilk yardım dolabı ve acil çıkışın yerini öğrencilere gösterin."
  ],
  "yasak": [
   "Laboratuvarda yemek veya içmek.",
   "Kimyasalı içecek şişesine koymak.",
   "Öğrenciyi gözetimsiz bırakmak.",
   "Birbirine karışması tehlikeli maddeleri aynı kapta toplamak."
  ],
  "kkd": "Koruyucu gözlük, laboratuvar önlüğü, eldiven.",
  "sorumlu": "Okul müdürü laboratuvarın düzenini ve malzemesini sağlar; öğretmen ve laborant deneyi denetler ve eksikleri bildirir."
 },
 {
  "id": "okulspor",
  "ad": "Spor salonu ve beden eğitimi talimatı",
  "kat": "Okul / eğitim kurumu",
  "gorev": [
   "okul"
  ],
  "amac": "Beden eğitimi ve spor etkinliklerinde öğrencinin çarpma, düşme ve burkulma gibi yaralanmalarını önlemek.",
  "kapsam": "Okul spor salonu, spor sahası ve beden eğitimi derslerinde görevli öğretmenler.",
  "md": [
   "Derse başlamadan zemini, kale ve potaların sabitliğini, yer minderlerini ve araç gerecin durumunu kontrol edin.",
   "Islak ve kaygan zeminde dersi yapmayın; terli veya ıslak zemini silin.",
   "Öğrencilerin ısınma hareketlerini yaptırmadan zorlu harekete geçirmeyin.",
   "Öğrencinin sağlık durumunu (astım, kalp, alerji, kemik sorunu) önceden öğrenin; şikayeti olanı zorlamayın.",
   "Takı, saat, uzun kolye gibi tehlikeli eşyaları çıkartın; ayakkabı bağcığı bağlı olsun.",
   "Kale, pota ve ağır araçların devrilmesine karşı sabitlendiğinden emin olun; öğrencinin kaleye veya potaya asılmasına izin vermeyin.",
   "Atlama, kaydırma ve yüksekten iniş gibi harekette minder ve yardımcı kişi kullanın.",
   "Sıcak havada su ve gölge molası verin; öğrencinin bayılma veya halsizlik belirtisini izleyin.",
   "Yaralanmada öğrenciyi yerinden oynatmayın, ilk yardımcıyı çağırın; kafa-boyun yaralanmasında 112'yi arayın.",
   "Salonu terk ederken ışıkları, kapıları ve araç depo kilidini kontrol edin."
  ],
  "yasak": [
   "Öğrenciyi gözetimsiz bırakmak.",
   "Bozuk veya sabitlenmemiş araçla ders yapmak.",
   "Ayakkabısız veya tehlikeli kıyafetle derse almak."
  ],
  "kkd": "Spor ayakkabısı; öğretmen için gerektiğinde düdük ve ilk yardım çantası.",
  "sorumlu": "Okul müdürü salon ve araç bakımını sağlar; beden eğitimi öğretmeni dersi güvenli yürütür ve eksikleri bildirir."
 },
 {
  "id": "okulkantin",
  "ad": "Okul kantini ve yemekhane talimatı",
  "kat": "Okul / eğitim kurumu",
  "gorev": [
   "okul"
  ],
  "amac": "Okul kantin ve yemekhanesinde gıda güvenliği, yanık, kayma ve yangın risklerini önlemek.",
  "kapsam": "Okul kantin ve yemekhanesinde çalışan personel ve yönetici.",
  "md": [
   "Gıdaya dokunmadan önce ellerinizi sabunla yıkayın; hasta iseniz gıda ile çalışmayın ve amirinize bildirin.",
   "Soğutucu ve dondurucu ısılarını izleyin, kayda geçirin; son kullanma tarihi geçen ürünü satmayın.",
   "Kantinde alerjen (süt, fındık, gluten gibi) içeren ürünlerin etiketini yerinde tutun; öğrencinin alerjisi bildirilmişse ürün seçiminde uyarın.",
   "Sıcak yağ, kazan ve ocakta çocuk ve yetkisiz kişiyi mutfak arkasına almayın; sıcak kapları gövdenizden uzak taşıyın.",
   "LPG veya doğal gaz kokusu alırsanız ocağı, ateşi ve elektrik düğmesini çalıştırmayın; pencereleri açın, gazı kapatın, binayı boşaltın ve 187'yi, gerekirse 112'yi arayın.",
   "Yağ yangınına su dökmeyin; ocağı kapatın, kapağı kapatın ve yangın battaniyesi veya uygun söndürücü kullanın.",
   "Zemini kuru tutun; ıslak zemin için uyarı levhası koyun, kaymaz ayakkabı giyin.",
   "Kesici aletleri yerinde, keskin tarafı kendinizden uzakta kullanın ve kilitli yerde saklayın.",
   "Temizlik kimyasalını gıdadan ayrı, etiketli kapta ve öğrencinin ulaşamayacağı yerde saklayın.",
   "Öğrenciye servis ederken kuyruk düzenini koruyun; sıcak içecek ve yemeği küçük çocuğa tek başına vermeyin."
  ],
  "yasak": [
   "Ocak yanarken başından ayrılmak.",
   "Etiketsiz ve tarihi geçmiş ürün satmak.",
   "Islak elle elektrikli cihaza dokunmak.",
   "Temizlik maddesini yiyecek kabına koymak."
  ],
  "kkd": "Bone, önlük, kaymaz ayakkabı, ısıya dayanıklı eldiven.",
  "sorumlu": "İşletmeci ve okul yönetimi hijyen ve güvenlik şartlarını sağlar; çalışanlar kurallara uyar."
 },
 {
  "id": "okulservis",
  "ad": "Okul servis aracı ve öğrenci taşıma talimatı",
  "kat": "Okul / eğitim kurumu",
  "gorev": [
   "okul"
  ],
  "amac": "Öğrencinin servis aracına binme, inme ve yolculuk sırasında zarar görmesini önlemek.",
  "kapsam": "Okul servis şoförü, servis hostesi/rehber personel ve servisi organize eden idareciler.",
  "md": [
   "Araç yola çıkmadan önce lastik, fren, ayna, kapı kilidi, kemer ve yangın söndürücüyü kontrol edin; eksik varsa sefere çıkmayın.",
   "Her öğrenci oturmuş ve kemerli olmadan aracı hareket ettirmeyin; ayakta öğrenci taşımayın.",
   "Servis rehber personeli öğrenci listesini yoklayarak bindirin ve indirin; her öğrencinin kimlerle indiği belli olsun.",
   "Öğrenciyi güvenli alanda, trafiğe kapalı yönde indirin; araç durmadan kapıyı açmayın ve öğrenci araçtan indikten sonra aracın önünden veya arkasından geçirmeyin.",
   "Aracı terk etmeden önce içeride unutulan öğrenci olup olmadığını koltuk koltuk kontrol edin.",
   "Dar sokak ve geri manevrada rehber personelden yardım alın; öğrenciler araç etrafında yokken geri gidin.",
   "Hız sınırlarına uyun, cep telefonu kullanmayın; yorgun, ilaçlı veya uykusuz iken araç sürmeyin.",
   "Kaza veya arıza durumunda aracı güvenli yere çekin, dörtlüleri yakın, öğrencileri araçtan güvenli alana alın ve 112'yi arayın; idareyi ve velileri bilgilendirin.",
   "Kış koşullarında zincir ve buzlanma önlemini alın; yol durumu tehlikeliyse idareye bildirin.",
   "Aracı temiz tutun, acil çıkış kapısı ve camını açılır durumda bulundurun."
  ],
  "yasak": [
   "Aşırı yolcu almak.",
   "Öğrenciyi yola indirmek.",
   "Telefonla konuşarak araç kullanmak.",
   "Aracı içeride öğrenci varken terk etmek."
  ],
  "kkd": "Yansıtıcı yelek (indirme sırasında yolda), şoför için emniyet kemeri.",
  "sorumlu": "Servis işleticisi aracın bakımını ve personeli sağlar; okul idaresi güzergâh ve rehber personeli denetler; şoför ve rehber bu talimata uyar."
 },
 {
  "id": "okulkres",
  "ad": "Anaokulu ve kreşte çocuk bakımı güvenliği talimatı",
  "kat": "Okul / eğitim kurumu",
  "gorev": [
   "okul"
  ],
  "amac": "Küçük çocukların bakım, oyun ve beslenme sırasında yaralanma ve hastalıklara karşı korunması.",
  "kapsam": "Anaokulu, kreş ve gündüz bakım hizmetinde çalışan eğitimci ve bakım personeli.",
  "md": [
   "Çocukları hiçbir zaman gözetimsiz bırakmayın; sayıyı sabah, öğlen ve çıkışta yoklayın.",
   "Küçük parça, boncuk, para, pil gibi yutulabilecek eşyaları çocuğun ulaşacağı yerde bırakmayın; oyuncakları kırık ve keskin kenar açısından kontrol edin.",
   "Prizlere koruyucu takın; kablo, ısıtıcı, sıcak su ve kimyasalı çocuğun ulaşamayacağı yerde tutun.",
   "Kapılarda parmak sıkışmasına karşı koruyucu kullanın; merdiven ve pencerede kapı ve korkuluk tam olsun.",
   "Bebek değiştirme ve bakımda elinizi yıkayın; kullandığınız yüzeyi dezenfekte edin ve çöpü kapalı kutuya atın.",
   "Yemek sırasında çocuğu oturtun; boğulma riski olan besin (bütün üzüm, fındık gibi) vermeyin ve çocuğu yemek sırasında yalnız bırakmayın.",
   "Çocuğun alerji, ilaç ve sağlık bilgisini kayıtta tutun; ilaçı yalnız veli yazılı izni ve talimatıyla verin.",
   "Ateş, kusma, döküntü gibi bulaşıcı hastalık belirtisinde çocuğu ayırın ve veliyi çağırın; bildirim kurallarına uyun.",
   "Çocuğu kaldırırken dizlerinizi bükün, sırtınızı düz tutun; alçak masa ve sandalyede uzun süre eğilmeyin.",
   "Tahliyede çocukları ip veya liste ile gruplayın, en küçükleri yardımcıyla taşıyın ve toplanma alanında sayın."
  ],
  "yasak": [
   "Çocuğu gözetimsiz bırakmak.",
   "İlaç ve temizlik maddesini erişilebilir yerde saklamak.",
   "Kapıyı kilitleyip acil çıkışı engellemek."
  ],
  "kkd": "Eldiven (bakım ve temizlikte), kaymaz ayakkabı.",
  "sorumlu": "Kurum müdürü bakım ortamını ve personel sayısını sağlar; eğitimci ve bakım personeli bu talimata uyar."
 },
 {
  "id": "okultahliye",
  "ad": "Okulda yangın, deprem ve tahliye talimatı",
  "kat": "Okul / eğitim kurumu",
  "gorev": [
   "okul"
  ],
  "amac": "Okulda acil durumda öğrenci ve personelin düzenli ve güvenli tahliyesini sağlamak.",
  "kapsam": "Okulda görevli tüm öğretmen, idari ve yardımcı personel.",
  "md": [
   "Acil durum ekiplerini (söndürme, kurtarma, koruma, ilk yardım) ve görevlilerini okul panosunda ilan edin; her dönem başında yeniler.",
   "Her sınıfta tahliye yolunu ve toplanma alanını gösteren plan asılı olsun; öğrenciler bu planı bilsin.",
   "Alarm duyulduğunda dersi hemen bırakın; sınıf listesini ve varsa ilaç çantasını alın, öğrencileri sıraya dizerek belirlenen yoldan çıkarın.",
   "Deprem anında öğrenciye çök-kapan-tutun hareketini yaptırın; sarsıntı bitince tahliye emri gelince sakin biçimde çıkın.",
   "Yangında kapıyı kontrol ederek açın; duman varsa eğilerek ilerleyin, asansör kullanmayın, kapıları kapalı tutun.",
   "Merdivende itişmeyin, geriye dönmeyin; en yaşlı veya engelli öğrenci ve personeli yardım ekibi ile birlikte çıkarın.",
   "Toplanma alanında sınıf sayımı yapın, eksik öğrenciyi hemen ekip sorumlusuna bildirin; kimse binaya geri dönmesin.",
   "112'yi arayın; okul adresini ve olayın türünü söyleyin.",
   "Tahliye yolları ve çıkış kapıları ders sırasında kilitli olmasın; kapı önüne sıra, dolap ve çöp konmasın.",
   "Yılda en az bir kez tatbikat yapın, sonuçları rapora geçirin ve eksikleri giderin."
  ],
  "yasak": [
   "Alarmı ciddiye almamak.",
   "Öğrenciyi asansörle tahliye etmek.",
   "Tahliye yolunu eşya ile kapatmak."
  ],
  "kkd": "Acil durum ekibi için baret ve yelek (varsa), el feneri.",
  "sorumlu": "Okul müdürü acil durum planını uygular ve tatbikatı yaptırır; öğretmenler sınıfını tahliye eder; acil durum ekipleri görevini yerine getirir."
 },
 {
  "id": "topluyemek",
  "ad": "Toplu yemek üretimi ve dağıtımı talimatı",
  "kat": "Mutfak",
  "gorev": [
   "mutfak"
  ],
  "amac": "Merkezi mutfakta büyük miktarda yemek üretimi, bekletme ve araçla dağıtım sırasında gıda güvenliği, yanık, yük taşıma ve kayma kazalarını önlemek.",
  "kapsam": "Toplu yemek üretim mutfağında, soğuk hava deposunda ve dağıtımda çalışan personel ile vardiya sorumluları.",
  "md": [
   "Vardiyaya girerken ellerinizi yıkayın, bone, önlük ve temiz iş ayakkabısı giyin; hastaysanız gıdaya dokunmadan amirinize bildirin.",
   "Hammaddeyi teslim alırken ısıyı, etiketi ve son kullanma tarihini kontrol edin; uygun olmayanı kabul etmeyin ve kayda geçirin.",
   "Soğuk ve sıcak muhafaza ısılarını belirlenen aralıkta tutun, ölçüp kayda geçirin; pişmiş yemeği oda ısısında uzun süre bekletmeyin.",
   "Büyük kazan, devrilir kazan ve fırınlarda kaynar yemeği dökmeden önce yolu açın; kazanı kapatın, kapakları kendinizden uzağa açın ve buhara karşı yüzünüzü çevirin.",
   "Ağır gastronom kabı, kazan ve kasaları tek başınıza kaldırmayın; el arabası ve transpalet kullanın, iki kişi taşıyın.",
   "Soğuk hava deposuna girerken kapının içeriden açılabildiğini bilin, yalnız başınıza uzun süre kalmayın ve uygun mont ile girin.",
   "Zemini kuru tutun, dökülen yağ ve suyu hemen temizleyin; kaymaz ayakkabı giyin ve ıslak zemin levhasını kullanın.",
   "Dilimleme makinesi, kıyma makinesi ve karıştırıcıda koruyucuları takılı kullanın; temizlik öncesi makineyi durdurun ve elektriğini kesin.",
   "Gaz kokusu alırsanız cihazı ve ateşi açmayın; gazı kapatın, pencereleri açın, binayı boşaltın ve 187 ile gerekirse 112'yi arayın.",
   "Dağıtım aracına yüklerken kapları sabitleyin, sıcak kabı sürücü ve yolcudan ayrı tutun; araç hareketliyken ayakta kap taşımayın.",
   "Temizlik kimyasallarını gıdadan ayrı, etiketli kapta saklayın; kimyasalları karıştırmayın."
  ],
  "yasak": [
   "Isı kaydı tutmadan yemek dağıtmak.",
   "Kimyasalı gıda kabına koymak.",
   "Koruyucusuz makine kullanmak.",
   "Kaynar yemeği ayak veya geçit üzerinden taşımak."
  ],
  "kkd": "Bone, önlük, kaymaz ayakkabı, ısıya dayanıklı eldiven; soğuk depoda mont.",
  "sorumlu": "İşveren ve mutfak şefi hijyen, ısı kontrolü ve makine koruyucularını sağlar; çalışanlar bu talimata uyar ve eksiği bildirir."
 }
]};
