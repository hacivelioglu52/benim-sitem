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
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur."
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
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur."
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
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur."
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
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur."
 },
 {
  "id": "yangintupu",
  "ad": "Yangın söndürücü kullanma talimatı",
  "kat": "Acil durum",
  "amac": "Başlangıç aşamasındaki yangınlara doğru ve güvenli müdahale etmek.",
  "kapsam": "İşyerindeki tüm çalışanlar.",
  "md": [
   "Yangını fark edince önce alarmı verin, 110 ile itfaiyeyi arayın ve başkalarını uyarın.",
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
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur."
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
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur."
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
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur."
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
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur."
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
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur."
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
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur."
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
  "sorumlu": "İşveren veya vekili uygulamanın sağlanmasından, amirler denetimden, çalışanlar kurallara uymaktan ve güvensiz durumu bildirmekten sorumludur."
 }
]};
