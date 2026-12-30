
## v168
- Şube evrak sayfası (`evrak.js`): 15 kart 3 gruba ayrıldı: "Sık kullanılanlar" (pano, risk, acil durum, 3 yıllık plan), "Eğitim ve personel" (sertifika, personel evrakları, katılım formu, sınav), kapalı "Diğer araçlar".
- Yıllık firma sayfası (`yillik.js`): şube satırı kart düzeni (ad+onay kutusu üstte, düğmeler altta tek sıra); toplu çıkar çubuğu artık yapışkan değil, satırların altında.

## v169
- Bugün sayfası: tarih kutusu tam genişlik, büyük (`.bg-tarih`). Pano, depo, personel, risk sayfaları telefonda incelendi; değişiklik gerekmedi.

## v170
- Tüm sayfalar telefon boyutunda gözden geçirildi (51 ekran). Düzeltilen: Eğitim içerikleri "Kime verilecek" seçicisi tam genişlik (`label.form-alan`). Diğer sayfalarda değişiklik gerekmedi.

## v171
- Yıllık plan listelerinde sıra tutarlı: Firma geneli başta, şubeler sonra, "tüm şubeler birlikte" sonda.

## v172
- Uyarılar: yıl sonu hazırlığı kutuları (`Hazirlik.yeniYil(V,UI)`, kayıt yazmaz).
  - 1-31 Aralık: "Yeni yıl planları (gelecek yıl)": şubede gelecek yıla ait (tarihi >= 1 Ocak) eğitim/çalışma planı dosyası Teksen verisinde yoksa eksik sayılır.
  - 1 Aralık-31 Ocak: "Yıllık değerlendirme raporları (biten yıl)": tarihi >= biten yılın 1 Aralığı olan dosya yoksa eksik; Koton hariç.
  - Kutuya basınca pencere: "Hepsini hazırla (ZIP, PDF)" + şube şube bağlantılar (#yillik/...). Akkurtlar, pasif/arşiv ve belge verisi hiç alınmamış kayıtlar dışarıda.
  - Uyarı, Teksen'de yeni tarihli belge görünene kadar kalkmaz (işaret saklanmaz).
- `Program.disari(V)` ve `Hesap.vDate` dışa açıldı.

## v173
- Yeni yıl planı kuralı yükleme tarihine göre: tarihi >= (gelecek yıl-1) 1 Aralık olan eğitim/çalışma planı dosyası "hazır" sayılır (değerlendirme raporu kuralıyla aynı).
- Takvim sayfasına aynı iki yıl sonu uyarı kutusu eklendi (şube listesi, "Hazırla ›" bağlantıları, biçim seçimi, toplu ZIP). Kutular yalnız Aralık / Aralık-Ocak aylarında ve eksik varsa görünür.

## v174
- Resmî form planı artık Word ve Excel olarak da çıkar (`plan.js`: `refView()`; `view()` ref düzeninde resmî şablonun seçili satırlarını ve `refMonths` ay işaretlerini verir; toplu çıkarma ve Yıllık sayfasındaki "kısa plana dönüştürme" kuralı kaldırıldı). Word/Excel'de birebir form çizimi yoktur, tablo olarak verilir; birebir çizim yalnız PDF'tedir.
- Firma planları (9 firma, 18 xlsx: İPEKYOL, KOTON, Loccitane, NOCTURNE, POZİTERA, Save the Duck, SO CHIC, Adil Işık, Dagi) incelendi; depoya konmadı. Çalışma planı 9 firmada aynı 54 satırlık form; eğitim planı 27 konulu form. Üç şablonla birebir eşleşmiyor (dördüncü biçim).

## v175
- Plan şablonu: dördüncü seçenek "Firma formu" (`plan.js`: `P['cal-frm']`, `P['egt-frm']`, `scK()`; `st.scope==='frm'`). Müşteri firmaların (İPEKYOL, KOTON, Loccitane, NOCTURNE, POZİTERA, Save the Duck, SO CHIC, Adil Işık, Dagi) kullandığı çalışma (12 grup, kurul satırları 50+ çalışanda) ve eğitim (27 konu) formunun içeriği, yazım/mantık hataları düzeltilmiş halde. Aylar boş gelir, ayrı ayrı işaretlenir.
- Eğitim formunda ayarlar: "Eğitim verme şekli" (Uzaktan/Örgün; `st.frmT`) ve "platform/veren adı" (`st.frmP`, varsayılan Teksen Akademi); satır metinlerinde {vr} ve {tr} yer tutucuları (`tok`).
- PDF/Word/Excel, toplu çıkarma ve Yıllık sayfası tüm şablonlarda çalışır (`__planBuild` tpl 'frm').
- Düzeltilenler: Yanıgın Söndirme, tedbilerinin, Tesbiti, ramakkala, Tesis\Tesisat, KKD' lerin, Tetenos, Muayenlerinin, Dezenfektesi, KONTROLU, "lektrik", ögretmek, OLUŞTURALAN, "ve ya"; mantık: Faaliyetin genel tehlike hedefi İSG politikası metniydi, "ilkyardım" yinelenen konu → "Sertifikalı ilkyardımcı eğitimi (dış eğitim)", "Havalandırma" ölçüm/kontrol yinelenmesi, açıklama satırları (Planlanan/Tamamlanan çalışmalar) satır sayılmaz, "İSG Yıllık Çalışma Planı" ve "Çalışan temsilcisi" kurul grubundan çıkarıldı, "Mağazada" → "İşyerinde".

## v176
- Firma formunda tekrar eden maddeler birleştirildi: "Saha denetimleri ve denetim tutanakları" (genel denetim satırı kaldırıldı), "Tesis/tesisat periyodik kontrol takibi" kaldırıldı (ekipman kontrolleri grubu zaten var). Ayrıntılı eğitim planında acil durum ekibi "İlkyardım" satırı ayrıştırıldı.

## v177
- Firma formu eğitim planı: Yer/Katılımcılar/Hedef sütunları varsayılan kapalı (Ek sütunlar ayarıyla eklenir; sayfa sayısı 8 -> 3). Konu süreleri tehlike sınıfına göre ölçeklenir ({dkN} belirteci, frmDk): 8/12/16 saat, işe başlama ve diğer örgün eğitimler hariç. Ayrıntılı eğitim planında işe başlama alt maddeleri satırın hedef metnine taşındı.

## v178 (13.12.2026)
- Şube evrak sayfasında "Değerlendirme Planı" artık Koton son kontrol sayfasına gitmez; şubenin kendi "Yıllık değerlendirme raporu" sayfasına (#yillik/deg/<firma>/<şube>) gider.
- Tatbikat planı ve raporu formu hazır dolu açılır (`Depo.tatbikatHazir`): firma, mağaza, tarih, tür, amaç, senaryo, yer, katılanlar (şube personelinden), sayı, ekipman, değerlendirme iskeleti. Boş ya da "…" içeren alanlar turuncu çerçeveli; kullanıcı tamamlar. Hem şube evrak sayfasından hem Program/Takvim'den aynı doldurma kullanılır.

## v179 (13.12.2026)
- Bugün/şube panosundaki "Atama yazıları" içindeki Tatbikat planı kutusu da hazır dolu açılır (`Depo.tatbikatHazir`).
- Program, Takvim, Uyarılar ve Bugün sayfalarındaki bağlantılar tarandı: şubeye özel hedeflerin hepsi firma+şube taşıyor (ziyaret, personel, yıllık, evrak, pano, fotoper); şube dışına atan bağlantı yok. Genel sayfa bağlantıları (#firmalar, #prog vb.) yalnız menü niteliğinde.

## v180 (13.12.2026)
- Firmalar sayfası (akis.js) yana açılan 4 sütun yerine kutu düzeni: önce firma kutuları; firmaya basınca yalnız şube kutuları; şubeye basınca Personel ve Evraklar (2 sütun). Gereksiz sütunlar gizlenir (`!important`).
- Her firma ve şube kutusunda uyarı etiketleri (`.akis-chip`: c-kot kırmızı, c-uy sarı, c-iyi yeşil): evrak eksik/dolmuş/yaklaşıyor/kontrol, belge bilgisi alınmamış, personel yok, bilgi eksik, Teksen'de görünmüyor, pasif/arşiv, "her şey güncel". Firma kutusunda değerler gruptaki tüm birimlerin toplamıdır (`hepsi[].oz`).

## v181 (13.12.2026)
- Hata: şubede plan şablonu "Resmî form" saklıysa toplu ZIP "Hazırlanamadı: Cannot read properties of undefined (reading 'cb'/'eb')" veriyordu. Neden: `REFT`, `REFX_DEF`, `REFX_OPT` `sayfa()` içinde, ilk `view()` çağrısından sonra tanımlıydı (var, undefined). Üçü `sayfa()` başına taşındı. Resmî form seçiliyken yıllık eğitim ve çalışma toplu ZIP denendi, çalışıyor.

## v182 (13.12.2026)
- Yıllık eğitim/çalışma planı firma sayfasına "Plan şablonu (bu sayfadaki tüm çıktılar için)" seçici eklendi: Her şubenin kayıtlı şablonu (varsayılan) / Kısa / Ayrıntılı / Resmî form / Firma formu. Seçim kaydedilmez (`SEC.tpl`, yalnız bellekte); `__planDosya(fm,type,branch,fmt,yil,tpl)` 6. parametre ile üretimde geçici olarak uygular. 5 seçenek × 2 plan PDF olarak denendi.
- Kullanıcı kuralı: yapılan her iş istek üzerine hazırlandığı için ayrıca sormadan `main`'e yayınlanır.

## v184 (13.12.2026)
- `logo.js`: Firmalar sayfasında "Firma logolarını yükle". Birden fazla logo dosyası seçilir; dosya adı firma adıyla eşleştirilir (`skor`), kullanıcı listeden düzeltir, "Seçilenleri kaydet" `Kayit.firmaLogo` ile yalnız bu cihaza yazar. Akkurtlar kaydı korumalı olduğu için listede yoktur. Logolar depoya konmadı (müşteri listesi herkese açık olmasın).

## v185 (13.12.2026)
- Firmalar > şube alt sayfası kutu düzenine çevrildi: Personel bölümü (şube bilgisi, ortak bilgiler, personel) ve Evraklar bölümü `.akis-izgara` kutu ızgarası; her evrak kutusu kendi "Var / Yok notu" düğmesiyle `.akis-evrak` içinde; iç kaydırma kaldırıldı, bölümler alt alta; periyodik kontrol formları ve Şube panosu ızgara altında.

## v186 (13.12.2026)
- Genel kutu düzeni: `uygulama.js` içinde `#ana` için MutationObserver; yan yana en az 2 `.satir` çocuğu olan her kap `.satir-izgara` sınıfı alır (CSS: ızgara, kutu görünümü). Zaten kutu olan sayfalar (Ana, Program, Uyarılar, Evrak, Personel özet, Şube) değişmedi.

## v187 (13.12.2026)
- İSG Katip sözleşmesi her zaman "Var" sayılır (`Hesap.docEval('sozlesme_dosya')` hep `ok`; `akis.js belgeler` hep `var_`, Teksen belge bilgisi olmasa da). Atama İSG-Katip'ten kullanıcı tarafından takip edilir; Teksen'de atama alanı yok. Sözleşme eksik/eski uyarıları ve "sözleşme dahil" ibaresi kalktı.

## v188 (13.12.2026)
- Yıllık eğitim/çalışma firma listesi sayfasına "Tüm firmaların planlarını bir arada çıkar (ZIP)": yıl, şablon (varsayılan Firma formu), PDF/Word/Excel; aktif tüm firmaların tüm birimleri firma klasörleriyle tek ZIP. Firma logosu yüklüyse planda çıkar; yüklü olmayanların sayısı sayfada yazar. `tekDosya` ve `topluZip` şablon (`tpl`) alır.

## v189 (13.12.2026)
- Resmî çalışma formu (PDF) son sayfasında Tatbikat satırından sonraki boş satır kaldırıldı: `plan.js` içinde REFT yüklendikten sonra bir kez çalışan yama (çizgiler kısaltılır/kaydırılır, boş bant silinir, açıklama ve imza alanı yukarı alınır). Word/Excel resmî form listeden üretildiği için boş satır zaten yoktu.
- İmza alanı: 4'lü imza (İş Güvenliği Uzmanı, İşyeri Hekimi, İşletme Müdür Yardımcısı, İşveren Vekili/İşletme Müdürü) yalnız Resmî form PDF'inde var; Kısa, Ayrıntılı ve Firma formunda 3'lü (İSG Uzmanı, İşyeri Hekimi, İşveren veya İşveren Vekili). Firma örnekleri de 3'lü.

## v192 — Firma sektörü (yemek / fast food)
- Firma kaydında `sektor:'yem'` (Kayit.firmaSektor). Yıllık eğitim/çalışma firma sayfasında "Firma sektörü" seçici (yedek onayı gerekir).
- plan.js: sektör yem ise `scK()` frm→`frm-yem`, kap→`kap-yem` listelerini seçer (P['cal|egt-frm-yem'], P['cal|egt-kap-yem']). Kurye maddeleri YOK, toz ölçümü yok. Ekranlı çalışma eğitimi kalır.
- v191'deki ayrı 'yem' şablon seçeneği kaldırıldı (sektör ayarı yerine geçti).

## v193 — Kısa plana da yemek maddeleri
- sektor=yem ise Kısa plan: P[cal-ozet-yem] (+4 mutfak/gıda kontrolü) ve P[egt-ozet-yem] (+2 eğitim). scK artık her şablonda sektöre göre -yem listesi seçer (Resmî form hariç).

## v194 — Ayrıntılı plan mutfak satırları dolduruldu
- cal-kap-yem satırlarına sorumlu/dayanak/periyot/aylar eklendi (calEk(ay)); firma formunda aylar boş kalır.

## v195 — Grup numaraları görünenlere göre yeniden sıralanır (İSG Kurulu gizliyse 1. grup kaybolmaz)
- view() sonunda "N. " ile başlayan grup başlıkları sırayla numaralanır; kap-yem mutfak grubu "9." olarak eklendi.

## v196 — 50 altı için tek satır İSG Kurulu açıklaması
- cal-kap başına `kn` (kn()) satırları: emp!==ge iken görünür, ge iken gizlenir; kurul satırları (kk) tersi.

## v197 — Kısa planda da tek satır İSG Kurulu açıklaması (50 altı)
- cal-ozet içine kn satırı. Firma formuna dokunulmadı.

## v198 — Hazır firma logoları (depoda)
- yeni/logolar/*.png (20 logo) + logolar.js (FirmaLogo.bul(firmaAdi)). Firmada yüklü logo yoksa firma adına göre buradan gelir (plan.js logoF, yillik.js logo bölümü). Kullanıcı logoların kişisel veri olmadığını söyledi; her cihazda görünür.
- Yeni firma logosu için: PNG ekle + logolar.js listesine [ad, yol] ekle.

## v199 — Eğitim bilgileri (yer/katılımcı/amaç) Kısa ve Ayrıntılı planlara da kopyalanır
- plan.js: egt-frm satırlarından adı eşleşen egt-kap/egt-ozet satırlarına py/pk/ph kopyalanır (yem listelerinden önce). Ek sütunlar (xc) açıkken görünür.

## v200 — Eğitim verme şekli / platform (KotonEdge vb.) tüm eğitim şablonlarında
- plan.js: "Eğitim verme şekli" ve "Eğitim platformu" alanları Kısa/Ayrıntılı için de görünür (fT()). Firma formunda varsayılan uzaktan, diğerlerinde örgün (değişmez). Uzaktan seçilince Ayrıntılı 1-3. grup ve Kısa Temel İSG Eğitimi satırında sorumlu = platform, süre sonuna " · Uzaktan".

## v201 — Eğitim şekli/platform firma bazında otomatik
- logolar.js: FirmaLogo.egt(firmaAdi): Nocturne/İpekyol/Poz Tera=Teksen Akademi uzaktan; Koton=KotonEdge uzaktan; L Occitane/Adil Işık/Save the Duck/Dagi/So Chic=örgün (firma örneklerine göre). plan.js fD()/fT()/fP(); elle seçim önceliklidir. Tüm şablonlarda geçerli.

## v202 — Dürümle eğitim şekli örgün (logolar.js egt listesi)

## v203 — Ayrıntılı eğitim planına 2 satır (Söndürme-kurtarma-koruma; Sertifikalı ilkyardımcı dış eğitim)
- egt-kap; yer/katılımcı/hedef firma örneğinden kopyalanır. Kısa planda ilkyardımcı zaten vardı. Ek sütunlar açıkken Kısa/Ayrıntılı Excel doğrulandı.

## v204 — Değerlendirme planı toplu ZIP (Koton hariç, Akkurt hariç)
- yillik.js: #yillik/deg firma listesinde "Tüm firmaların değerlendirme planlarını bir arada çıkar (ZIP, Koton hariç)". Hazırlanmamış şubeler için onay sorar (boş taslak).

## v205 — Yayın/hazırlanma tarihi varsayılanı
- __planDosya/__planBuild: firmada Yayın tarihi boşsa plan yılından bir önceki yılın 28 Aralığı (2027 planı = 28.12.2026) yazılır. Elle girilen tarih kazanır. Değerlendirme raporunda böyle bir alan yok, dokunulmadı.

## v206 — ZIP panelinde logosu olmayan firmaların adları listelenir (hazır logolar sayılır)

## v207 — İskan=Manolya logosu, RS CTA=Nocturne (logo + uzaktan Teksen Akademi), Tavuk Dünyası logosu; Dürümle/Tavuk Dünyası varsayılan sektör yemek
- logolar.js: FirmaLogo.sektor(); plan.js sekY(): f.sektor yem/g elle seçilmediyse ada göre; yillik.js sektör seçicide Genel değeri "g".

## v208 — MOS Mutfak varsayılan sektör yemek (ziyaret edilmiyor, pasif olabilir)

## v209 — Koton yıllık değerlendirme listesinde yok (ayrı hazırlandı); yıllık çalışma ve eğitim planlarında var

## v210 — Ziyaret takvimine göre ay işaretleri + hazırlanma listesi
- logolar.js ZV listesi (kullanıcının ziyaret_takvimi.docx): FirmaLogo.ziyaret(ad) -> ziyaret ayları (ayda 1/2/4 = 12 ay; 2 ayda 1 = 1,3,5,7,9,11; 3 ayda 1 = 1,4,7,10). Dürümle listede yok, ayda 1 varsayıldı.
- plan.js view(): Firma formu/yemek çalışma planında aylar boş olan satırlar ziyaret aylarıyla işaretlenir (Sağlık ve Yıllık rapor grupları hariç).
- yillik.js: listede olmayan firmalar yıllık plan listelerine ve ZIP e girmez (sistemde durur).
- Koton yıllık değerlendirme listesinde yeniden var (ZIP dahil); yeni Koton değerlendirme kaydı varsayılan biçimi "Gerçekleştirildi/Gerçekleştirilemedi" (kontrol).

## v211 — Firma formu eğitim planında boş alanlar dolduruldu
- Yönetmelik/Kanun sütunu: temel eğitimler U, söndürme AC, ilkyardımcı İlkyardım Yönetmeliği, çalışan temsilcisi K md.20, risk eğitimi RD Yönetmeliği. Aylar ziyaret takvimine göre (dış eğitim/ihtiyaç satırları hariç). Ek sütunlar (hedef/katılımcı) hâlâ ayrı seçenek.

## v212 — Teksen formu: eğitim planı firmanın 7 sütunlu düzeninde (PDF/Excel/Word)
- Plan şablonu adı "Firma formu" yerine "Teksen formu" (plan.js seçici, yillik.js seçiciler).
- plan.js tfOn()/tfRows()/TFH: scope frm|yem ve type egt iken sütunlar Konu, Hedef, Veren, Katılacak bölüm, Süre (dk), Tarih, Tür; ay/dayanak sütunu yok; başlıkta temel amaç satırları. Çalışma planı (cal) aynen eski düzende (aylar ziyaret takvimine göre).

## v213 — Teksen formu süreleri örneğe eşit (az tehlikeli: 120 + 360 dk), imza etiketi "İş Güvenliği Uzmanı"
- frmDk toplamı az 360 / tehlikeli 600 / çok tehlikeli 840 (+120 dk işe başlama = 480/720/960). Tehlikeli ve çok tehlikeli için örnek yok, orantılı ölçeklenir.
- Tüm plan şablonlarında imza kutusu "İş Güvenliği Uzmanı".

## v214 — Teksen formu çalışma planında boş Sorumlu/Yönetmelik/Periyot sütunları kaldırıldı
- plan.js tfcOn(): scope frm|yem ve type cal iken sütunlar No, İşin konusu, 12 ay (PDF/Excel/Word). Firma örneğindeki haftalık (4x12) ızgara yapılmadı; istenirse ayrı iş.

## v215
- Teksen formu çalışma planı: örnekteki gibi haftalık şablon (12 ay × 4 hafta = 48 sütun), PDF/Excel/Word. Ziyaret aylarında yalnız 1. hafta işaretli; ayda 2 ziyaret (Manolya, İskan, Wind) 1.+3. hafta; Akkurtlar 4 hafta. `FirmaLogo.hafta()`, plan.js `zHf()`/`tfcRows()`.

## v216
- Ziyaret düzeltmesi: ayda 2 ziyaret yalnız Manolya (1.+3. hafta); İskan ayda 1; Wind 2 ayda 1 (Ocak,Mart,…). Akkurtlar 4 hafta. Koton değerlendirme: kendi formatı = 'kontrol' (onaylandı). Poz Tera listeye alınmayacak.

## v217
- Teksen formu çalışma planı: "SAĞLIK KONTROL VE FAALİYETLERİ" satırları artık her ziyarette işaretli; "YILLIK RAPOR" yılın son ziyaret ayında (aylık firmada Aralık; 2 ayda 1'de Kasım; 3 ayda 1'de Ekim), 1. hafta.

## v218
- Teksen formu çalışma planı: sağlık/hekim işleri boş (SAĞLIK KONTROL grubu, Sağlık ve hijyen eğitimleri, Özel politika gerektiren çalışan listesi); YILLIK RAPOR tüm firmalarda Aralık (1. hafta).

## v219
- Çalışma planı (Teksen formu): Periyodik muayene yılda 1 (Temmuz, 1. hafta); İlkyardım malzeme kontrolü ve Özel politika gerektiren çalışan listesi ziyaretlerde işaretli (uzman işi); diğer sağlık/hekim satırları (işe giriş/dönüş muayenesi, tetanos, sebil, Sağlık ve hijyen eğitimleri) boş.

## v220
- Teksen formu çalışma planı işaret mantığı (`zCal()` plan.js): tek seferlik işler (organizasyon, çalışma planı, atamalar, KKD ihtiyaç, yıllık eğitim planı, acil durum planı/ekip/tahliye/şema, risk ekip-tespit-rapor, iç yönetmelik) = ilk ziyaret ayı; periyodik kontroller (elektrik, yangın tesisatı, havalandırma, söndürme cihazları; yılda 1, Yangın Söndürme cihazı genel kontrol yılda 1) = 3'e en yakın ziyaret ayı; ortam ölçümleri (mevzuat sabit periyot vermez, risk değerlendirmesine göre) yılda 1 = 5'e en yakın ziyaret ayı; tatbikat Temmuz; periyodik muayene Temmuz; yıllık rapor Aralık; İSG Kurulu toplantısı 3 ayda bir (1,4,7,10; yalnız ≥50 işçi); sağlık/hekim satırları boş; İlkyardım malzeme kontrolü, Saha denetimi, KKD kontrolü, düzeltici faaliyet vb. her ziyarette.

## v221
- Ortam ölçümleri Temmuz'a en yakın ziyaret ayı. Çalışan sayısı (50 altı/üstü → İSG Kurulu) artık her açılışta ve toplu ZIP'te her firma/şube için Teksen birim kaydındaki `calisan` değerinden alınır (`empOto()`); elle seçilmişse (`emps`) veya firma bilgisinde `emp` varsa ona dokunulmaz. Toplu ZIP'te önceki sayfanın seçimi artık taşınmaz.

## v222
- Ziyaret sıklığı (vz) artık Teksen kaydından değil, kullanıcının ziyaret takviminden (`FirmaLogo.ziyaret`, logolar.js ZV) alınır (`takvimVz()` → `sikVz()`); takvimde olmayan firmada Teksen periyodu yedek. Teksen verisinden yalnız çalışan sayısı (emp) ve tehlike sınıfı alınır.

## v223
- Teksen formu periyodik muayene: Haziran'a en yakın ziyaret ayı (eşitlikte sonraki ay); aylık firmada Haziran, 3 ayda 1'de Temmuz, 2 ayda 1'de Temmuz. Kısa/Ayrıntılı planlarda zaten Haziran.

## v224
- Tatbikat senaryo kitaplığı `tatbikat.js` (`window.Tatbikat`): 4 tür (yangın, deprem, işe özgü, ilkyardım) × yer (AVM, cadde, bina/iş hanı, müstakil, genel). Yer türü şube/mağaza adından anlaşılır (`yerBul`: AVM/outlet/forum…, işhanı/plaza/ofis…, depo/atölye/mutfak…, cadde/sokak…; yoksa genel). İşe özgü: yemek firmalarında mutfak yağ yangını + LPG, mağazada yoğun müşteri/engelli-gebe tahliyesi, bina katında asansör+duman, müstakilde kimyasal dökülme/raf devrilmesi.
- `Depo.tatbikatHazir(fa,mg,tr,kisiler,tur)` artık `Tatbikat.hazir`e yönlenir. Şube panosu "Atama yazıları"ında 4 ayrı kutu: Tatbikat: yangın / deprem / işe özgü / ilkyardım. Hazırlık listesindeki tatbikat bağlantısı varsayılan yangın.

## v225
- Şube panosunda "Tatbikat yer türü" seçimi (otomatik / AVM / cadde / bina / müstakil / genel); `Tatbikat.yerGet/yerSet`, localStorage `isg-tatbikat-yer-v1` (anahtar `fid|sube`). Seçim varsa senaryo ona göre, yoksa şube adından.

## v226
- Sayfa sadeleştirme: Ziyaret takvimi (Teksen veri tarihi + aylık plan tek satır; yıl sonu kutusunda tekrar eden açıklamalar başlık ipucuna alındı, biçim onay kutuları yan yana, "Toplu hazırla (ZIP)"); üst gezinti "Geri + en yakın üst sayfa" (çift/üçlü üst bağlantı kalktı); Yıllık plan sayfası biçim kutuları yan yana, her şube altındaki tekrar eden "Firma ayarından türetilir" metni kalktı, uzun şablon açıklaması kısaldı; Firmalar sayfasında Silinenler / arşive al / sil düğmeleri "Diğer işlemler" altına alındı; Evrak deposu açıklaması kısaldı. Tarama: 28 rota × (390px, 1280px) taşma/JS hatası yok.

## v227
- Kontrol ve ölçüm ile İş kazası artık firma/şube içinde de var: şube sayfasında iki kutu (durum özetiyle), rota `#kontrol/fid/sube`, `#kaza/fid/sube` (liste o yere süzülü, yeni kayıtta firma/şube hazır ve kilitli, üst bağlantı "Şube sayfası"). Program sayfasındaki kutular "tüm firmalar" genel özeti olarak etiketlendi. `Kontrol.durumYazi(V,fid,sube)`, `Kaza.durumYazi(fid,sube)`, `Kontrol.sayfa(UI,fid,sube)`, `Kaza.sayfa(UI,fid,sube)`.

## v228
- Program sayfasından genel "Kontrol ve ölçüm" ve "İş kazası" kutuları kaldırıldı (kullanıcı kararı: yalnız şubelerde). Rotalar `#kontrol`, `#kaza` duruyor; ziyaret hazırlık listesi kontrol tarihlerini şubeye göre göstermeye devam eder.

## v229
- Kontrol ve ölçüm (şube içi, `#kontrol/fid/sube`): "Standart seti ekle" (mağaza: elektrik, topraklama, yangın tesisatı, söndürme cihazları, havalandırma, aydınlatma, termal; yemek firmaları + doğalgaz/LPG tesisatı ve davlumbaz-yağ filtresi bakımı; tarihler boş, var olan tür tekrar eklenmez), "Toplu tarih gir" (her satıra son kontrol + süre; sonraki tarih hesaplanır), düzenleme formunda "Bugün yapıldı" (tarihi yazar, Kaydet'e basılana kadar kaydetmez).

## v230
- Ana sayfa: "Genel durum" paneli (`genelDurum()` uygulama.js): geciken/yaklaşan kontrol, açık kaza/DÖF, geciken kurul; dikkat isteyen şubeler satır olarak (`Kontrol.say`, `Kaza.say`, `Kurul.say`).
- İş kazası listesinde yıllık "kaza istatistiği" kartı (`Kaza.istatistikKarti`): toplam, ramak kala, yaralanmalı, kayıp iş günü, 12 aylık çubuk.
- Yeni `kurul.js`: İSG Kurulu toplantı kaydı, yalnız Teksen çalışan sayısı ≥50 olan şubelerde; rota `#kurul/fid/sube`; sonraki toplantı = son + 3 ay. Anahtar `kigu-kurul-v1` (yalnız cihazda, yedeğe dahil, eşitlenmez).
- Atlananlar (kullanıcı kararı): tespit ve öneri defteri, KKD teslim.

## v231
- Yeni `ontest.js` (`window.OnTest`), rota `#ontest`, Eğitim sayfasında "Ön test / Son test" kutusu.
- 10 soru: 5 temel İSG + 5 sektöre özel (Mağaza/giyim, Yemek/mutfak, Ofis/genel). Kişi başına bir A4 sayfa, isteğe bağlı cevap anahtarı sayfası; yazdırma penceresi (PDF kaydedilir). Hiçbir şey kaydedilmez.
- Sonraki iş (kullanıcı isteği): toolbox örnekleri paylaşılacak; kısa, resimli/görselli anlatım ve resimli/görselli soru çalışmaları hazırlanacak.
- Atlananlar: aylık zorunlu hizmet süresi (Teksen'e göre çalışılıyor).

## v232
- Yeni `toolbox.js` + `toolboxveri.js` (`window.Toolbox`, `window.ToolboxVeri`), rota `#toolbox` ve `#toolbox/<id>`, Eğitim sayfasında "Toolbox (iş başı konuşması)" kutusu.
- 19 konu (kullanıcının gönderdiği toolbox metinlerinden kendi kısa anlatımımızla): her konuda 5 kısa madde, doğru/yanlış kartları, 3 resimli soru. Sektör süzgeci: mağaza / yemek / sanayi.
- Telefon: kaydırmalı slayt (dokun/kaydır), soruya basınca doğru-yanlış renklenir. Yazdırma: A4 (1. sayfa konu, 2. sayfa resimli sorular, isteğe bağlı cevaplar).
- Resimler `toolbox.js` içindeki kendi çizdiğimiz SVG simgelerdir (31 simge); hazır/telifli görsel yok.
- İşaret renkleri Türk yönetmeliğine göre yazıldı (kırmızı yasak, sarı uyarı, mavi zorunluluk, yeşil çıkış); kaynak metindeki ANSI renk anlamı kullanılmadı.
- Kullanıcının Excel dosyası (300 konu başlığı + katılım şablonu) depoya KONULMADI (içinde kişi adı/TC var). Sıradaki konular için başlık listesi: TLBX-001..300.

## v233
- `evrakliste.js` (`window.EvrakListesi`, route `#evrakliste/fid/sube`, key `kigu-evrakliste-v1`, yedekte): her şube için 23 maddelik personel evrak takip listesi (Kartal Referans ziyaret listesinden): durum (Belirsiz/Hazırlanacak/Gözden geçirilecek/Var·kontrol et/Tamam/Gerekmiyor) + tarih + not, "yalnız bitmeyenler" süzgeci, bitmeyenleri yazdır. Şube evrakları sayfasında "Evrak listesi" kutusu. Liste tüm firmalarda aynı; veri cihazda, kendiliğinden gönderilmez.

## v234
- Evrak listesine "Kişi bazlı evraklar": ilkyardım, MYK/diploma, araç-sürücü, yüksekte çalışma (katılım, sertifika), KKD teslim için şube personelinden kişi başına var işareti + tarih. Aynı anahtar `kigu-evrakliste-v1`, `p` alanı (eski kayıtlarla uyumlu).

## v235
- Evrak listesi: MYK, araç-sürücü ve yüksekte çalışma (katılım+sertifika) maddeleri varsayılan KAPALI (mağaza, genel müdürlük, ulaşım şubelerinde yok); sayfa altındaki işaretle şube bazında açılır (`a` alanı). Kapalıyken sayıma, listeye, yazdırmaya ve kişi bazlı bölüme girmez; verisi varsa görünür kalır.

## Devir (16.12.2026) — Toolbox konuları YARIM
**Uygulama değişmedi** (son sürüm hâlâ v235). Yalnız taslak ve bu not eklendi.

### Taslaklar (`yeni/taslak/`) — 53 konu yazıldı, uygulamaya henüz eklenmedi
- `toolbox-24-42.txt` (18 konu; 35 hariç), `toolbox-43-59.txt` (17), `toolbox-62-80.txt` (18; 64 hariç).
- Biçim: `@id|ad|sektor(hepsi/magaza/yemek/sanayi)|ikon`, sonra özet satırı; `- ikon|madde` (5); `+ ikon|doğru` / `x ikon|yanlış` (4); `?soru` + alt satır `*doğru|ikon;yanlış|ikon;yanlış|ikon` (3, ikon isteğe bağlı, yoksa sorudan/konudan seçilecek).
- Yapılacak: küçük bir çeviriciyle `toolboxveri.js` biçimine dök; doğru şıkkın yerini karıştır (taslakta hep ilk sırada); id çakışması ve ikon adlarını denetle.

### Kalan işler (kullanıcı onayladı)
1. Yazılacak: 60 (İşitmenin korunması; 42'den ayrı) ve 82–97 (16 konu). Kaynaklar okundu ama taslak yazılmadı → Word dosyaları yeniden yüklenecek. 81 numara hiç gelmedi; 61 istenen listede yok.
2. Birleştirme (ikinci konu açma): 35 → mevcut `alkol` (18 saat; 4857 md.84 yerine 6331 md.28 yaz); 64 → mevcut `isaret` (100'den fazla işaret). Bu iki dosya da yeniden yüklensin.
3. Eski 19 konuya sayılar: göz %94 (kaynak 41), alkol 18 saat (35). Kazı 0,5/1,5/1,25 m, bariyer bandı 1–1,2 m, soğuk 36 °C / −30 °C, merdiven +1 m ve 4 basamak korkuluk, iskele yük sınırı için eski kaynak Word'ler istenecek (tahminle yazılmayacak).
4. Levhalar: kullanıcı "çizimler gerçek/yönetmelik levhalarıyla aynı değil" dedi. `toolbox.js` `IK` içindekiler Güvenlik ve Sağlık İşaretleri Yönetmeliği / ISO 7010'a göre yeniden çizilecek. Bilinen hata: yasak çizgisi ters yönde (sol üstten sağ alta olmalı). Zorunlu: mavi daire içinde piktogram; yangın ekipmanı: kırmızı kare; acil/ilkyardım: yeşil kare.
5. Taslakların istediği yeni ikonlar: kaynak, maske, zehir, kimyasal, asindirici, siper, kulak, ayakkabi, patlayici, lazer, sicak, basinc, biyo, sigara, sondurucu, arac, platform, vinc, kapali, kisi/soru/uyari (olanları denetle).
6. Şube sayfası düzeni (kullanıcı ekran görüntüsü gönderdi: "sayfa karışık, düzenler misin"). Öneri: "Yapılması gerekenler" en üste; atama yazıları ve tatbikat formları ayrı, derli toplu bir bölüme; "Tatbikat yer türü" seçimi tatbikat formlarının yanına.
7. Bitince: sürüm numarası + `sw.js`, ekran görüntüsüyle kontrol, commit + push.

### Yabancı kaynak değerleri (taslaklarda kaynak sayı korundu, yanına TR değeri yazıldı)
Gürültü 80/85/87 dB(A) ve aseton 500 ppm arama ile doğrulandı; CO 20/100 ppm ikincil kaynaktan. H2S 5/10 ppm, yüksek gerilim 1000 V üstü, kaçak akım 30 mA, iş kazası SGK bildirimi 3 iş günü, göz koruyucu TS EN 166 bilgiden yazıldı → eklemeden önce doğrulanmalı.

## v236 — Toolbox 72 konu, levhalar yeniden çizildi (17.12.2026)
- 53 taslak konu uygulamada: `yeni/toolboxveri2.js` (toolboxveri.js'den sonra yüklenir). `yeni/taslak/` artık yalnız kaynak; yeniden eklenmeyecek.
- Toolbox listesine "Konu ara" kutusu ve konu sayısı.
- `toolbox.js` `IK`: uyarı/yasak/zorunluluk/yangın/acil levhaları yönetmelik (ISO 7010) biçimine göre kendi çizimimiz; yasak çizgisi düzeltildi. KKD konularında mavi "gozluk"; "goz" bakmak/kontrol anlamında kaldı.
- Doğrulandı: H2S 5/10 ppm, yüksek gerilim 1000 V üstü, 30 mA, SGK 3 iş günü. EN 166 yerine EN ISO 16321 geldi (metinde ikisi de yazılı).
- Kalan: konu 60 ve 82–97 (Word'ler yeniden yüklenecek), 35→alkol ve 64→işaret birleştirmesi, eski 19 konuya sayılar, şube sayfası düzeni (yukarıdaki "Devir" maddeleri 1–3 ve 6). 300 başlıklık Excel sonra gelecek.
- Telefonda ve gerçek yazdırmada denenmedi.

## v237 (17.12.2026)
- Toolbox: 89 konu. Yüklenen Word dosyalarından 60 ve 82–97 eklendi (yeni/taslak/toolbox-60-97.txt).
- 35 alkol konusuyla, 64 işaret konusuyla birleştirildi. Gözlük konusuna %94 sayısı eklendi.
- Kaynaktan farklı yazılanlar: deprem (kapı eşiği yerine Çök-Kapan-Tutun, AFAD), forkliftle insan kaldırma (yalnız uygun donanım; forklift ancak istisna, önlem ve gözetimle).
- Şube sayfası (merkez.js firma): üst kartlar, Yapılması gerekenler, Atama yazıları, Tatbikat formları; kutular iki sütun.
- Bekleyen: levha ve şube sayfasının telefonda kontrolü; 300 başlıklık Excel (kişisel bilgi depoya girmeyecek). 81 numaralı dosya gelmedi.

## v238 (17.12.2026)
- Toolbox: 107 konu. 98, 99, 116–125, 127–134 eklendi (taslak/toolbox-98-134.txt).
- 125 (merdiven inip çıkma) 99 ile; 127 (benzin) mevcut benzin bidonu konusuyla birleştirildi.
- 120'deki ABD sigorta anlatımı yerine SGK'ya 3 iş günü bildirim yazıldı. 131'de sınıflar A, B, C, D, F.
- 126 numaralı dosya gelmedi.

## v239 (17.12.2026)
- Toolbox: 120 konu (taslak/toolbox-137-160.txt).
- Aynı ya da çakışan olduğu için ayrı konu yapılmayanlar: 136 (=120), 139 (düşmeler), 141 (tertip), 155 (=116), 156 (göz), "157 Kaynak Yangınları" (=123), 158 (yeni işçiler konusuna eklendi).
- Kullanıcı: toplam 600'den fazla toolbox/talimat belgesi var; numaralar atlayabilir, bazılarında numara olmayabilir. 126 yok.

## v240 (17.12.2026)
- Toolbox listesi başlıklara ayrıldı (toolbox.js içinde KAT). Yeni konu eklenince id KAT'a yazılır, yoksa "Diğer"de görünür. "Başlık" süzgeci eklendi.
- Göz (goz) işareti iki göz oldu (kullanıcı çerçeveli ve tek göz istemedi).
- "Talimatlar" adlı belgeler: kullanıcı sırası gelince gönderecek; ayrı bölüm düşünülecek.

## v241 (17.12.2026)
- Toolbox: 134 konu (taslak/toolbox-161-185.txt).
- Mevcut konulara eklenenler: 163 (merdiven kusurları konusuna), 167 (bel), 183 (soğuk algınlığı ilacı), 185 (el aletleri). 164 (lazer) ve 165 (ofis) zaten vardı.

## v242 (17.12.2026)
- Toolbox: 148 konu (taslak/toolbox-186-212.txt).
- 187, 186 ile birleşti. Benzeri olduğu için ayrı yapılmayanlar: 194 (KKD), 195 (kaza önleme alışkanlıkları), 200 (kapalı alan), 206 (gürültü), 210 (parlayıcı sıvılar).

## v243
- Toolbox 213–232 eklendi: 13 yeni konu (toplam 161). Taslak: `taslak/toolbox-213-232.txt`.
- Aynı konu olduğu için ayrı açılmayanlar: 219 (eller), 220 (kayma/düşme), 222 (kan yoluyla bulaşan), 224 (ramak), 225 (herkes sorumlu), 227 (tehlike bilinci), 229 (iş ayakkabısı).
- Yanlışlıkla gönderilen risk değerlendirmesi dosyaları açılmadı, depoya konmadı.

## v244
- Toolbox 233–250, 272, 276–278 (20 dosya) eklendi: 15 yeni konu (toplam 176). Taslak: `taslak/toolbox-233-278.txt`.
- Aynı konu olduğu için ayrı açılmayanlar: 234 (karbon monoksit), 236 (elektrik), 242 (tekrarlı hareketler), 248 (bel/torba), 277 (kapalı alana giriş).

## v245
- Kullanıcı isteğiyle "Düğümlü halatla tekneye geçiş" (halattransfer) konusu çıkarıldı.
- Toolbox 279–308 arasından 20 dosya eklendi: 8 yeni konu (toplam 183). Taslak: `taslak/toolbox-279-308.txt`.
- Aynı konu olduğu için ayrı açılmayanlar: 280 (kazı), 283 (KKD), 290–291 (işitme), 292 (merdiven), 294–295 (LOTO), 300 (aşırı sıcak), 306–307 (yükseltici platform). 301–302 ve 303–305 birleştirildi.

## v246
- "Vinçte el işaretleri" konusuna 12 çizimli işaret eklendi (Sağlık ve Güvenlik İşaretleri Yönetmeliği Ek-9'a göre; kod `toolbox.js` içinde `figur` ve `ISARET`). Telefon gösteriminde ve A4'te çıkar.
- Toolbox 309–327 (19 dosya): 6 yeni konu (toplam 189). Taslak: `taslak/toolbox-309-327.txt`.
- Açılmayanlar: 309, 311–313, 320–325 (aynı konu var). 318 ve 319 dosyalarında resim dışında neredeyse metin yok.

## v247
- Toolbox 331–350: 12 yeni konu (201 toplam). Eklenenler: kesikyanik, kemerkontrol, varilkaldirma, vinctehlike, elektrikvaka, kazicukur, yukleyici, bireyselkalite, ilkyardimcantasi, yeniyil, kisiselalet, oksiasetilen.
- Atlananlar (mevcutla aynı): 332, 340, 341, 344, 347, 349, 350. 337+338 tek konuda birleşti. Yabancı sayı/mevzuat değerleri yazılmadı.
- Sayfa düzeni işi: plan kullanıcıya gösterilecek, "yap" beklenir.

## v248
- Adlı (numarasız) toolbox dosyaları, ilk parti: 6 yeni konu (207 toplam): agirtorba, alcakis, akaryakit, acilkaza, kacisplani, adimdikkat. Taslak: taslak/toolbox-ad1.txt.
- Atlananlar (mevcutla aynı): ağır ekipman, akü şarjı, alev geri tepmesi, alkol, ABC söndürücü, deprem, acil hazırlık, göz yıkama (iki dosya), söndürücü nerede, ahşap iskele (yabancı kereste), Acil Durum Yangın (boş form).
- Sayfa düzeni planı onaylandı (uygun); sıradaki iş.

## v249
- Sayfa düzeni: uygulama.js `gruplaSayfa(s)`: isler, evrak, evraktakim, ortak, katilim, karne sayfalarında H2 başlıklarına göre açılır bölümler (ilk ve son açık). Katılım formuna 3 başlık eklendi (sonradan, metin eşleştirmesiyle).
- Ana sayfadaki "Diğer araçlar"dan Acil durum rehberi, Görsel afiş ve Sertifika (İSG) satırları kaldırıldı (şube içindeki eşdeğerleri durur; rotalar çalışır).
- Kurul ve Evrak listesi: firma seçilmeden açılmaz (menüden ulaşılmıyor), dokunulmadı.

## v250
- Katılım formunda "Katılımcılar" bölümü açık gelir.
- Yeni: birlikte.js ("Birlikte hazırla"), rota #birlikte/fid/sube/paket; şube evrak takımı sayfasının en üstünde. Paketler: temsilci (atama + eğitim katılım), kaza (tutanak + kök neden + araştırma raporu). Ortak alanlar bir kez yazılır, seçili formlar tek ZIP olarak iner. Depo.motor + __OSGB.formPdf kullanır. Yeni paket eklemek için PAKET listesine bir giriş yeterli.
- Bekleyen fikir: acil durum ekip formları (tablolu) için paket; tablolar ortak sayfada doldurulamadığı için eklenmedi.

## v251
- Toolbox: "Kime / nerede" listesinin ilk (varsayılan) seçeneği "Mağaza / ofis ziyareti (seçme konular)": toolbox.js `MO` listesi (+ mağaza etiketli konular) = 75 konu. "Tümü" 207 konuyu gösterir. test.py önce 75'i sonra Tümü'yü sayar.
- depo.js: b-acilekip'ten otomatik b-acilekip-a..e (her ekip tek form, başlık bilgisi + tek tablo).
- birlikte.js: SERI.acil "Acil durum ekipleri: hepsi sırayla" (toplu form, 5 tek ekip, ekip listesi, destek elemanı, risk ekibi; firma ve tarih hazır gelir, formlar tek tek açılır). Evrak takımı sayfasında 'Birlikte hazırlanacak formlar' altında ve ilgili listelerde tek tek de var.

## v252
- Talimatlar alanı: talimatveri.js (window.TalimatVeri.konular, şimdilik boş; biçim dosyanın başındaki yorumda), talimat.js (liste+arama, ayrıntı, A4 yazdır + 14 satırlık tebliğ/imza tablosu), rota #talimat ve #talimat/<id>, Eğitim sayfasında "Talimatlar" kutusu.
- Bulgu: "- Talimat" adlı 6 dosya (Ağır ekipman, Ahşap iskele, Akü şarjı, Alkol ve iş emniyeti, Göz yıkama ve duşlar, Yangın söndürücü nerede) toolboxtopics kaynaklı toolbox/eğitim notu; talimat değil. Talimat alanına konmadı; benzerleri v248'de toolbox olarak zaten var.
- Gerçek talimat belgeleri (…Kullanma Talimatı vb.) gelince talimatveri.js'e eklenecek.

## v253
- Şube sayfası (#pano/fid/sube) üç başlığa ayrıldı: "Ziyarette yapılacaklar" (Evraklar, Ziyaret formu, Toolbox, Kontrol ve ölçüm, İş kazası), "Durum" (sayılar), "Şube bilgisi" (ortak bilgiler, personel, kurul, fotoğraftan personel). Evraklar ve Toolbox kısa yolu yeniydi.
- Menü sekmesi: firma/şube adresli kaza, kontrol, ziyaret, personel, fotoper, kurul sayfaları Firmalar sekmesinde kalır.
- v253 şube sayfası düzeni kullanıcı tarafından "beğendim" olarak işaretlendi (15:37, 18.12.2026). Uygunluğu ilerleyen zamanda, gerçek kullanımda belli olacak; o zamana kadar değişiklik yok.
- Ayarlar'daki tekrar eden Teksen kutuları ve Firmalar listesi kasıtlı olarak değiştirilmedi.

## v254
- Teksen formları aynen duruyor. Yanlarına "(Güncel)" kopyalar eklendi (depo.js, `kopya()` bloğu): g-destek (imza/belge/eğitim tablosu, sayı notu), g-ekiplist (112/122/114/184, İŞYERİ GENELİ, doğrulanamayan 113 çıkarıldı), g-isbasi (yüz yüze/uygulamalı, ≥2 saat, söndürücü/ilk yardım dolabı), g-talimat (taahhüt cümlesi, çalışmaktan kaçınma hakkı, ramak kala bildirimi, dil düzeltmeleri), g-kaza (yeni alanlar, kolluk derhal / SGK 3 iş günü notu), g-refe, g-gebe (refakatçi imzası).
- Listelendiği yer: evraktakim.js "Güncel sürümler" grubu. personelevrak.js (toplu işbaşı/talimat) hâlâ Teksen sürümünü kullanıyor; kullanıcı onayı bekleniyor.
- Acil ekip tek tek formlarında "Acil Durum Acil durum…" ad hatası düzeltildi.

## v255
- Kullanıcı onayı: personelevrak.js toplu işbaşı/talimat artık g-isbasi/g-talimat kullanıyor (eğitim şekli yalnız "yüz yüze, uygulamalı"); birlikte.js kaza paketi g-kaza, acil serisi g-ekiplist/g-destek kullanıyor.
- Güncel kopyaların üst bilgisinde "Esas alınan Teksen formu: <döküman no · rev · tarih>" yazar (kendi döküman numarası iddia edilmez).

## v256
- Ziyaret takvimi (hazirlik.js): boş günde PDF paneli ve "0 ziyaret" satırı gizlendi, hafta sonu notu, kısa plan uyarıları, Teksen verisi yoksa yönlendirme, PDF onay kutusu adı netleştirildi.
- Tüm sayfa envanteri gözden geçirildi (gez2.py); uzun sayfalar: acildurum, ortak, karne, firmalar (hepsi gruplu).

## v257
- Mevzuattan doğrulandı (19.12.2026): RD ve acil durum planı yenileme 6/4/2 yıl; tatbikat yılda en az 1; destek elemanı 50/40/30 (söndürme, kurtarma, koruma); ilkyardımcı 20/15/10; çalışan temsilcisi 1-6; eğitim tekrarı 3/2/1. hesap.js değişmedi. Doğrulanmayanlar: kontrol/ölçüm süreleri.
- g-destek notuna koruma ekibi ve 10dan az çalışan istisnası eklendi.

## v258
- 2021 Acil Durumlar değişikliği (RG 31615) esas alındı: g-ekiplist'e UNVANI sütunu ve asma/ekip başı notu; g-destek notlarına vardiya, eğitim belgesi imzası, yeniden görevlendirme; g-refe/g-gebe notu md.10(4) refakat tedbiri.

## v259
- Toolbox: arama kutusuna yazı girilince seçili "Kime / nerede" süzgeci uygulanmaz; tüm konularda aranır (vinç gibi sanayi konuları mağaza seçiliyken bulunsun diye). Kullanıcı vinç çizimlerini kontrol etti: anlaşılır.

## v260
- Sorun: Teksen alımı yalnız yazar, Teksen'de silinen kayıtlar cihazda kalıyordu (Ev mağazacılık uyarıları). Çözüm: teksen.js tam alımda meta "gorulen" (sicil listesi) yazar; veri.js bununla V.stale çıkarır; uygulama.js gorunmeyen() bu kayıtları saymaz → firma "Teksen'de görünmüyor" listesine girer. Uyarılar sayfasında kutu + pencerede "Hepsini arşive al/pasife al" ve "Hepsini sil" (onay sorulur). veri.js: pasif/arşiv firma ve pasif şube kayıtları uyarı sayılarına girmez.
- Not: ilk tam Teksen alımından sonra liste dolar; o zamana kadar elle: Firmalar > firma > Pasife al / Arşive al.

## v261
- "Uyarılar" sayfası **Genel kontrol** oldu (evde/ofiste; rota #uyarilar aynı). Beş bölüm: Ziyaretler, Evrak ve planlar, Personel ve eğitim, Kontrol-kaza-uygunsuzluk, Kayıt ve şube bilgisi. Yeni kutular: Evrak durumu, Personel listesi girilmemiş, Kontrol ve ölçüm, Açık kaza/DÖF, İSG kurulu, Şube bilgisi eksik. Satırlar doğrudan ilgili sayfaya gider (hedefAdres: ziyaret, evrak, evraktakim, personel).
- Program sırası: Bugün, Takvim, Genel kontrol, Yeni ziyaret. Şube sayfasında Ziyaret formu en üstte.
- Yeni ziyaret: kutu akışı (firma ekle → yer seç → 6 adım). Eski 9 maddelik kayıtlı liste varsa silinmeden altta durur. birlikte.js SERI.yeni = "Yeni işyeri evrak paketi" (evraktakim kutuları: yeni, temsilci, kaza, acil).
- Güncel formlar kalan yerlerde: merkez.js (g-destek/g-refe/g-gebe), kaza.js (g-kaza), fotoper.js (g-ekiplist). Teksen orijinalleri evraktakim listelerinde duruyor.
- Bağlantısız sayfalar (afis, acilrehber) kodda duruyor; kullanıcıya görünmüyor.

## v262
- Genel kontrol kapsam denetimi: sihirbazdaki ilk/periyodik maddeler (KKD, ramak kala, özel politika grupları, taşeron, EK-2, teknik kontrol takvimi vb.) için ayrı veri yok; bunlar ziyaret formunda işaretlenir. Yeni kutu "Ziyaretten kalan işler" (Ziyaret.kalanYerler) bunları Genel kontrol'e taşır. Sağlık muayenesi (EK-2) uygulamada takip edilmiyor (bilinçli: kişisel sağlık verisi).

## v263
- Teksen verisi alırken yedek zorunluluğu kaldırıldı (yedek indirme isteğe bağlı). Genel kontrol "Teksen'de görünmeyen" kutusu her zaman görünür: tam alım yapılmadıysa "?" , yapıldıysa kaç kayıt görüldüğünü yazar (veri.js gorulenSay/kayitSay).

## v264
- Raporlar: yeni bölümler "Ziyaret formundan kalan işler", "Kontrol ve ölçüm takibi", "İş kazası ve DÖF" (uygulama kayıtları, firma|şube anahtarıyla). Hazır raporlar eklendi. Yeni rota #raporlar/sube/<fid>/<sube> (şube sayfasında "Rapor al" kutusu); Program ekranında "Rapor al" kutusu.

## v265
- Raporlar: şube adı il yerine gerçek şube/AVM adı (Hesap.yerSube); belge raporu ≤4 belge türünde her şube tek satır (sütunlar belge türleri); yalnız belge seçilince "Firma ve şube bazında sayılar" tablosu çıkmaz; bölümlerin varsayılanı boş (kullanıcı seçer).

## v266
- Belge raporu: satırlar seçilen duruma göre (eksik / güncel / ...) süzülür, hücrelerde belgenin gerçek durumu yazılır.

## v267
- Raporlar formu sadeleşti: 1) konular 2) firma/şube; kişi bilgileri, dönem, diziliş, sütunlar "Daha fazla ayar" altında kapalı; konu adları kısaltıldı.

## v268
- Evrak sayfası: Raporlar "Sık kullanılanlar" başına alındı.

## v269
Sistem değerlendirmesi (yeni firma ziyareti, mevcut şube ziyareti, iş olmayan gün) sonrası düzenlemeler. Kural: ziyarette ÖNCE personel listesi güncellenir, sonra diğer işlere geçilir.
- Sihirbaz sırası: 1 Personel, 2 Gelmeyenler, 3 Eksikler, 4 Kaza ve ramak kala, 5 Eğitim. İlk ziyarette "Kaza" adımı yok (önceki ziyaret yok). Personel adımının önerilen yolu "Fotoğraftan / listeden güncelle": #fotoper açılır (window.ZiyaretOn ile "Ziyarete dön" bağlantısı gelir); eski panel "Excel, CSV veya yazarak güncelle" olarak altta durur.
- Çift işaretleme kalktı: periyodik listede p_hareket, p_cikis (Personel), p_giris (Eğitim), p_olay (Kaza) sihirbaz adımı tamamlanınca "yapıldı" sayılır (ziyaret.js SIH/dur; kayda yazılmaz, hesapla bulunur; kişi kendisi işaretlediyse onunki geçerli).
- Şube sayfası: "1. Personeli güncelle" ve "2. Ziyaret formu" ilk iki kutu; alttaki yinelenen Fotoğraftan personel kutusu kaldırıldı.
- Bugün'deki firma sayfası: "1. Personeli güncelle", "2. Ziyareti başlat", ..., "Evrak takımı". Atama yazıları ve Tatbikat blokları buradan kaldırıldı; hepsi Evrak takımında (tatbikat yer türü seçimi ve Yangın/Deprem/İşe özgü/İlkyardım kutuları evraktakim.js'e taşındı).
- Yeni işyeri akışı 8 adım: Şube bilgileri, Personel (fotoper), Personel evrakları (ZIP), Acil durum ekipleri (tablo), Çalışan temsilcisi, Yeni işyeri evrak paketi, Zorunlu belgeler, İlk ziyaret formu. SERI.yeni'den işbaşı/talimat/EK-1 çıkarıldı (kişi başına Personel evrakları ve tablo paketi var).
- Yeni paket "Acil durum ekipleri: tabloları birlikte doldur" (#birlikte/<fid>/<sube>/ekip, birlikte.js ekip()): 5 ekibin tablosu tek sayfada; ad soyad şube personelinden seçilir, işyerindeki görev otomatik gelir, "Üye satırı ekle"; çıktı EK-1 (hepsi bir arada) ve/veya her ekip ayrı PDF (birden çoksa ZIP). Hiçbir şey kaydedilmez. Evrak takımında kutu var.
- Değerlendirmede bulunan ama YAPILMAYAN: "Geciken ziyaretler" (#program) sayfasına menüden ulaşılmıyor (işi Genel kontrol ve Takvim görüyor); üç ayrı fotoğraf okuma motoru (sihirbaz, Evrak oku, Resimden yazıya); ziyaret başlatırken firma/şube/tür tekrar soruluyor. Karar kullanıcıya ait.

## v270
- Ziyaret başlatma: yer zaten biliniyorsa (Bugün, şube sayfası) Firma/Şube seçimi gizlenir, yerin adı yazılır; tür ve tarih kalır.
- Program menüsüne "Geciken ziyaretler" kutusu eklendi (#program: gecikenler + Teksen aylık planı; önceden menüden ulaşılmıyordu).

## v271
- Hata düzeltmesi (v268 öncesinden kalma): ziyaret sihirbazında bir adım işaretlenince kayıt doğru yazılıyordu ama ekrandaki sayaç ("n / m adım tamam"), "✔ tamam" rozeti ve "geri al" düğmesi eski kalıyordu (ciz'e verilen z, kaydet'ten sonra yenilenmiyordu). sihirbaz.js ayarla() artık yerel z.sih'i de günceller.
- Tarama: 55 rota boş veriyle, ~40 rota sahte firma/şube/personelle (geçici test tarayıcısı, gerçek veri yok) açıldı; sayfa hatası çıkmadı.

## v272 — Talimatlar: 11 taslak belge
- `talimatveri.js` dolduruldu: elle taşıma, manuel transpalet, istif makinesi/forklift, portatif merdiven, yangın söndürücü, temizlik kimyasalları, ekranlı araç, maket bıçağı, elektrikli el aleti, raf istifleme, elektrik genel.
- Kaynak: kamuya açık İSG rehberleri ve yönetmelikler (ÇSGB/İSGGM, Ekranlı Araçlar, Elle Taşıma). Metinler kendi sözlerimle yazıldı, kopya değildir. Kilo sınırı gibi sayısal değerler bilerek yazılmadı.
- Bunlar TASLAK: kullanıcının gerçek talimat belgeleri gelince yenisiyle değiştirilecek/eklenecek.
- Kontrol: liste ve 11 detay sayfası hatasız açıldı.
- Sıra: önce toolbox dosyaları (toolboxveri*.js), sonra gerçek talimatlar.

## v273 — Talimatlar görev/ünvana göre
- Her talimata `gorev:[...]` alanı eklendi (`hepsi` ya da görev grupları: satis, kasa, depo, istif, temizlik, ofis, guvenlik, teknik, sofor).
- 8 yeni "Göreve özgü" talimat: satış/reyon, kasiyer, depo görevlisi, temizlik, ofis, güvenlik, teknik-bakım, şoför/sevkiyat (kendi cümlelerimle, taslak). Toplam 19.
- `talimat.js`: personelin serbest yazılı görevi `sade()` ile normalleştirilip `GRUP` kalıplarıyla gruba eşlenir (örn. "MAĞAZA MÜDÜRÜ" → satış + ofis). Tanınmayan görev uyarıyla gösterilir.
- Talimat listesinde "Göreve göre" seçimi ve "Şube personeline göre" seçimi. Şube seçilince her talimatın yanında kaç kişiye uyduğu yazar; talimata tıklayınca işyeri adı ve uygun kişilerin ad/görevi A4 imza listesine hazır gelir (`window.TalimatOn`, hiçbir şey kaydedilmez).
- Not: görev eşleme kalıpları ilk sürüm; gerçek personel görevleri görüldükçe `GRUP` genişletilecek.

## v274 — Bahçıvan / peyzaj talimatı
- Yeni görev grubu `bahce` (bahçıvan, peyzaj, ziraat, park) ve "Bahçıvan ve peyzaj görevlisi talimatı" (taslak, kendi cümlelerimle). Elle taşıma, kimyasal, portatif merdiven ve elektrikli el aleti talimatlarına bahçe görevi eklendi. Toplam 20 talimat.
- Test: görevi "BAHÇIVAN" olan kişi tanındı, talimat şube listesinde 1 kişi olarak çıktı.

## v275 — Bahçe ilaçlaması talimatı
- "Bahçe ve peyzaj ilaçlaması talimatı" (görev grubu `bahce`): yetkili uygulayıcı, ruhsatlı ürün, önceden duyuru, uyarı levhası, bekleme süresi, KKD, ambalaj/atık, saklama, kayıt, zehirlenmede 114. Toplam 21 talimat.
- Kaynak: Tarım ve Orman Bakanlığı uygulama yönetmelikleri ve rehberleri (uyarı levhası, boş ambalaj, yetkili uygulayıcı, etiket). Metin kendi cümlelerimle, taslak. Bekleme süresi gün sayısı bilerek yazılmadı: ürün etiketine göre.
- Dikkat: 13.12.2025 tarihli yeni uygulama yönetmeliğinin süs bahçesi/peyzaj kapsamı doğrulanmadı; ilaçlamayı yetkili bir firmaya yaptırma ve kayıt şartı yetkili kuruma sorulmalı.

## v276 — Site içi bahçe görevlisi talimatı
- "Site içi bahçe görevlisi talimatı" (grup `bahce`): çalışma saatleri/gürültü, çocuk oyun alanı ve otopark, havuz/sulama, ağaç budama, ilaçlama duyurusunun site yönetimince asılması, sakin ve hayvanlarla ilişki. Toplam 22 talimat (taslak, kendi cümlelerimle).
- "SİTE BAHÇE GÖREVLİSİ" ünvanı mevcut `bahce` kalıbıyla tanınıyor (test edildi); üç bahçe talimatı da şube listesinde çıkıyor.
- Sistemde "site/apartman" iş türü yok. İstenirse kapıcı/site görevlisi grubu ve personel evraklarındaki işyeri türü listesine "Site / apartman" eklenebilir.

## v277 — Site / apartman işyeri türü ve kapıcı talimatı
- Personel evrakları "İşyeri türü" listesine "Site / apartman" eklendi (`personelevrak.js` TAL.TUR + TAL.OZEL.site: işyerine özel 8 kural; İSG talimat/taahhütname PDF'ine eklenir).
- Yeni görev grubu `site` (kapıcı, site görevlisi, apartman, blok/kat görevlisi) ve "Site ve apartman görevlisi (kapıcı) talimatı" (12 madde, taslak). Elle taşıma, kimyasal, portatif merdiven, elektrikli el aleti talimatlarına `site` eklendi. Toplam 23 talimat.
- Test: tür listesinde "Site / apartman" görünüyor; görevi KAPICI olan kişi tanındı; hata yok. PDF'e özel kuralların girdiği ayrıca gözle denenmedi.

## v278 — İlaçlama duyuru yazısı
- Talimatlar sayfasının başında "İlaçlama duyuru yazısı" kutusu (`#talimat/duyuru`, `talimat.js` duyuru/duyuruYazdir). Alanlar: site/işyeri, alan, tarih, saat aralığı, uygulayan, ürün, bekleme süresi, telefon. Boş alan çizgi olarak çıkar; A4 tek sayfa, dikkat edilecekler listesi, 114/112, asan kişi ve asılma tarihi satırı. Hiçbir şey kaydedilmez.
- Test: doldurulan alanlar doğru geldi, boşlar çizgi, görsel kontrol yapıldı (A4 tek sayfa).

## v279 — Görev, yetki ve alan sınırları
- Yeni genel talimat "Görev, yetki ve alan sınırları talimatı" (herkes için): görev dışı iş yapılmaz, yetki gerektiren işi yalnız yetkili yapar, kilitli/levhalı alana girilmez, güvenlik düzeneği devre dışı bırakılmaz, ziyaretçi/taşeron/yeni çalışan bilgilendirme ve eşlik, belirsizlikte sorumluya sorulur. Toplam 24 talimat.
- 12 göreve özgü talimata (satış, kasiyer, depo, temizlik, ofis, güvenlik, teknik, şoför, bahçıvan, ilaçlama, site bahçe, kapıcı) o göreve uygun "görev dışı" yasaklar ve "yalnız görevinizdeki işi yapın" maddesi eklendi.

## v280 — Yeni personel evrakı: Görev, Yetki ve Alan Sınırları Taahhütnamesi
- `personelevrak.js`: Personel evrakları sayfasına üçüncü evrak "Görev, Yetki ve Alan Sınırları Taahhütnamesi (yeni)". Kişi başına ayrı PDF; mevcut iki evrak (işbaşı eğitim formu, İSG talimat ve taahhütnamesi) aynen durur. Şablon g-talimat'tan türetilir (`id:'g-sinir'`, metin `SINIR_METIN`), alanlar aynı: işyeri adı, ad soyad, görev, tarih; tebliğ/tebellüğ imzası.
- Test: tek kişilik PDF üretildi, tek A4 sayfa, alanlar dolu, imza kutuları aynı sayfada. Üç evrak birlikte seçilince ZIP içine girer (mevcut mantık).
- Not: bu belge Teksen'in formu değil, kendi metnimizdir; Teksen formlarının yerine geçmez.

## v281 — Genel sayfa kontrolü sonrası düzeltmeler
- Kontrol: 57 sayfa/yol tohum verisiyle gezildi (firma, şube, personel, fotoper, personel evrakları, evrak takımı, ziyaret, talimat, duyuru, eğitim, raporlar, kontrol, ayarlar…); sayfa hatası ve konsol hatası yok.
- HATA (v269'dan beri): `index.html` içindeki `<span id="appver">` metni "Yeni sürüm 268" olarak kalmıştı. Uygulamadaki "Yeni sürüm var · Yenile" düğmesi bu metni karşılaştırdığı için v269–v280 boyunca hiç çıkmadı. v281'de "Yeni sürüm 281 · 20.12.2026" yapıldı.
- KURAL: her sürümde `appver` metni de güncellenmeli (sed `v=NNN`, `kigu-vNNN` ile birlikte: `Yeni sürüm NNN · gg.aa.yyyy`).
- Şube sayfasına (Ziyarette yapılacaklar) "Talimatlar" kutusu eklendi: tıklayınca Talimatlar sayfası o şubenin personeline göre açılır (`window.TalimatSube`).
- Talimat arama kutusu diğer alanlarla aynı görünsün diye `type='text'` yapıldı.
- Not: Teksen verisi olmayan tohum verisiyle denendi; Bugün, Program ve şube "ziyaret/uygunsuzluk/belge" kutuları gerçek Teksen verisiyle ayrıca denenmeli.

## v282 — Teksen verisi yokken yol gösterme
- `UI.teksenYok()` (uygulama.js): Teksen verisi olmayan Evrak, Bugün, Program ve Raporlar sayfalarında boş uyarı yerine iki kutu çıkar: "Teksen verisi al" (#tek) ve "Firmalar" (Teksen olmadan personel, evrak ve talimat işleri).
- Karışıklık değerlendirmesi (karar): parametresiz `#acildurum`, `#risk`, `#hazirla` yolları hep "Evrak durumu" sayfasına düşer; menüden erişilmediği için dokunulmadı. Aynı konuya bakan sayfalar (Evrak durumu / Evrak listesi / Şube evrakları) şimdilik ayrı bırakıldı; gerçek Teksen verisiyle denendikten sonra sadeleştirilecek.
- Sürüm yazısı (appver) 282 yapıldı.

## v283 — Talimat A4 çıktısı
- 24 talimatın A4 yazdırma görünümü denendi: hepsi 1–1,3 sayfa; imza tablosu artık sayfa arasında bölünmez (`table,tr{page-break-inside:avoid}`), başlık ile içeriği ayrılmaz. Kapıcı talimatında bozuk cümle düzeltildi. Sürüm yazısı 283.

## v284 — Toolbox 218 konu; gizli depo `isg-kutuphane` ve Excel incelemesi (20.12.2026)
- KULLANICI YÜKLEMELERİ: yükleme sınırı yüzünden dosyalar GİZLİ depo `hacivelioglu52/isg-kutuphane` içine yüklendi (github.com'dan "Upload files"). `benim-sitem` herkese açıktır; yüklemeler oraya konmaz. Yeni sohbette bu depo `add_repo` + `git clone --depth 1` ile eklenir (okuma yeterli). İçinde (20.12): "A" ile başlayan 49 Word/PDF/Excel/PPT dosyası (çiftli: "- Talimatı" ve "- Toolbox Eğitimi" aynı içerik; talimat değil, toolbox/eğitim notu sayılır), `İŞ BAŞI KONUŞALARI.xlsx` (300 sayfa TLBX-001..300; içinde hazırlayan uzman adı ve bir firma adı var, izinli; kişisel veri/TC numarası yok) ve "aaaa - Yıllık Çalışma Planı - 2026.pdf" (işlenmedi).
- Excel incelemesi: 300 konuşma aynı kaynak seri; çoğu uygulamadaki 207 konuda zaten var (çok kopya: aynı başlık birkaç numarada). Başlık eşleştirme sonucu yaklaşık 30 konu eksik çıktı. Metin kopyalanmaz; kendi kısa anlatımımızla yazılır (silika, MGBF vb.). Geçici araçlar /tmp'de (kalıcı değil): `tlbx300.json` (başlık+metin), `uret.py` (konu üretici).
- Bu sürümde 11 yeni konu eklendi (toplam 218), `toolboxveri2.js` sonuna: silikatozu, mgbf, zincirlitestere, sapanlama, hijyen, ramazan, karkuremek, asbest, zimpara, dumandedektoru, halkacikalan. `toolbox.js` KAT listesine id'leri yazıldı. Test: tümü açılıyor, 11 slayt, hata yok. Doğru şık konumu karıştırıldı.
- KALAN eksikler (sıradaki parti, yaklaşık 20): kimyasal tehlikeler (genel), tehlikeli madde nedir, kurşunla çalışma, hidrolik hortum kaçakları, yangın söndürücü nerede/kullanımı/ABC, güvenli sürüş + yük kamyonları + kışa hazırlık, kaza mı hata mı, güvenlik toplantıları neden, iş güvenliğinin dört anlamı, kazalar (genel), atölyedeki tipik olaylar, aydınlatma ve görüş, ahşap iskele kurma, düğümlü halat, mobil vinç, pehlivan kriko, sıkma tabancası, çivi çakma/sökme, kalıp sökümü, kişisel ergonomi, reçetesiz ilaç, H2S, radyografi (son ikisi düşük öncelik).
- Sürüm yazısı (appver) 284.

## v285 — Toolbox 242 konu (20.12.2026)
- `toolboxveri2.js` sonuna 24 yeni konu (kendi kısa anlatımımızla, Excel/Word metni kopyalanmadı, sayısal sınır yazılmadı): kimyasalgenel, tehlikelimadde, kursun, h2s, hidrolikhortum, atolyeolay, sikmatabancasi, civicakma, sondurucukullanim, guvenlisurus, yukkamyonu, kisahazirlik, dugumluhalat, mobilvinc, krikopehlivan, ahsapiskele, kisiselergonomi, receteisiz, aydinlatma, kalipsokum, kazamihata, guvenliktoplanti, dortanlam, kazalargenel. `toolbox.js` KAT listesine id'leri yazıldı.
- Test: 24 konu tarayıcıda açıldı (tam sayfa, 11 slayt), konsol hatası yok; ikon adları geçerli; doğru şık konumları karışık.
- Toolbox'ta kalan tek eksik: radyografi (düşük öncelik, bilerek yazılmadı).
- "aaaa - Yıllık Çalışma Planı - 2026.pdf" incelendi (Teksen çıktısı örneği, 1 sayfa, 14 faaliyet: risk revizyonu, tehlike kaynak analizi, asansör, basınçlı kap, elektrik tesisatı, topraklama, söndürücü kontrolü, gürültü/toz/aydınlatma ölçümü, yangın ve deprem tatbikatı, İSG kurulu, periyodik sağlık muayenesi; imza: İG Uzmanı, İşveren, İşyeri Hekimi). Uygulamanın plan.js'inde "Tehlike Kaynak Analizi" adlı faaliyet yok; diğerleri var. Ekleme için kullanıcı kararı bekleniyor. PDF depoya konmadı.
- Yapılamayan: Gerçek Teksen verisi (kişi adsız) bu oturuma gelmedi; Bugün/Program/şube kontrolü sürüyor. Gerçek talimat belgeleri henüz yok.
- Sürüm yazısı (appver) 285, index.html v=285, sw.js kigu-v285.

## Fotoğraftan risk analizi (karar, 20.12.2026; henüz uygulanmadı)
- Yükleme: gizli depo `isg-kutuphane`, `foto/<firma-sube-tarih>/` klasörü, en fazla 20 fotoğraf, küçük boyut, yüz görünmesin. Teksen örnek verisi `teksen/` klasörüne (kişi adsız).
- Akış: fotoğraf başına analiz → kullanıcıya numaralı sorular → cevaplarla RD taslağı → kullanıcı kontrol eder. Çıktı: Word (RD raporu), PDF (aynısı), Excel (risk tablosu). Fotoğraftan yalnız görünen çıkarılır; olasılık/şiddet/çalışan sayısı kullanıcı cevabından gelir.
- Silme: fotoğraflar teslimden sonra yalnız kullanıcı onayıyla silinir. Teslimden sonra 3 kez onay sorulur; cevap gelmezse 7. günde silinir. Ücretsiz planda zamanlanmış görev yok: bu 7 gün kuralını oturum açıldığında kontrol et ya da GitHub Actions önerisini (kullanıcı onayı bekliyor) uygula.
- Toolbox için yüklenen dosyalar 20.12.2026'da gizli depodan silindi (geçmişte kalır).

## v286 — Risk sayfası: fotoğraf maddeleri ve "cevaplanacak sorular" (21.12.2026)
- `risk.js` Mağaza listesi 28 → 46 satır (ADL Finans Merkezi fotoğraf analizinden, giyim mağazasına özgü; yeni bölümler: "Mağaza acil çıkış ve yangın", "Mağaza yasal uygunluk", "Mağaza ortak alan"; Depo ve Satış alanına eklemeler). Bu bölüm adları ORTAK filtresinde olmadığı için Ofis/Yemekhane listelerine sızmaz. Puanlar ön değerdir.
- Yeni: "Şubede mutlaka cevaplanacak sorular" bölümü (Mağaza 13, Ofis 10, Yemekhane 11 soru). Cevaplar şube kaydında `sorular` alanında durur; PDF'te "Cevaplanması gereken sorular" tablosu çıkar, boş olanlar "CEVAPLANMADI" yazar. Excel çıktısına henüz eklenmedi.
- Test: boş veri 55 yol, gerçek biçimli sahte veri 67 yol (hata yok); risk sayfasında satır ekleme, soru cevaplama, grup değiştirme ve PDF içeriği denendi.
- Dikkat (test aracı): firma verisi `isg-firms-v1` = `{list:[...]}` biçimindedir; sayfalar sayfa yüklendikten sonra `location.hash` ile açılmalıdır (adres çubuğundan doğrudan açış testte ana sayfaya düşüyor). v285'te yapılan "sahte veri" taramasında veri yanlış biçimde yüklenmişti; v286'da düzeltilip yeniden tarandı.
- RD taslağı (Word/PDF/Excel, ADL) uygulamadan farklı sınıf adları kullanıyor ("Çok yüksek/Yüksek..."), uygulama "Tolerans gösterilemez / Esaslı / Önemli / Olası / Önemsiz risk" der; cevaplar gelince dosyalar uygulamanın adlarıyla yenilenecek. Dosyalar çalışma alanında `/home/claude/rd285` içinde.
- Bekleyen: kullanıcı 8 doğrulama sorusunu cevaplayacak; RD yenilenecek, gizli depoya yüklenecek (kullanıcı onayıyla), fotoğraflar teslimden sonra onayla silinecek (GitHub kuralı 7 gün).

## v287 — Risk Excel çıktısına "Cevaplanacak sorular" sayfası (21.12.2026)
- `risk.js` `soruBolum(k)`: Excel'e ikinci sayfa eklendi (Soru / Cevap; boşlar "CEVAPLANMADI"). Test: Excel çağrısı iki bölümle (Risk tablosu + Cevaplanacak sorular) yapıldı. v286 GitHub'a gönderildi (63f4404).
- Kullanıcı yönlendirmesi: Teksen örnek dosyası gizli depoda `teksen/`, fotoğraflar `foto/`, RD çıktıları `cikti/` klasörüne.

## v288 · 21.12.2026 — RD soruları sayfası
- Yeni: `rdsoruveri.js` (Excel "ISG_Risk_Degerlendirmesi_Konu_Basliklari_Guncel_v2.xlsx" Soru Listesi'nden üretildi; 6.5 ve 6.8 ikiye bölündü → 119 soru: 108 madde sorusu + 11 denetim A-01..A-11) ve `rdsoru.js` (sayfa `#rdsoru/fid/sube`).
- Şubede işyeri türü (5) + ölçek (Küçük / Orta=Küçük+Orta / Büyük=hepsi) seçilir; uygun sorular listelenir. Cevap: Evet/Hayır/Kısmen/Gerekmez + not. Kayıt: `kigu-rdsoru-v1` (yedek.js'e eklendi).
- "Hayır" cevaplılar, kullanıcı düğmeye basınca Risk listesine satır olarak eklenir (satırda `rdkod`; aynı kod ikinci kez eklenmez; puan varsayılan 3·3·7, kullanıcı düzeltir). Habersiz otomatik ekleme YOK.
- Risk sayfasına "RD soruları" düğmesi eklendi. PDF: sayfadan "Cevapları PDF al".
- Risk sınıfı sınırları Excel ile eşitlendi: >400 Tolerans gösterilemez, >200 Esaslı, >70 Önemli, >20 Olası, aksi Önemsiz (önceden ≥ idi).
- Veri güncelleme: Excel değişirse `rdsoruveri.js` yeniden üretilir (sütunlar dosyanın başındaki yorumda).
- Test: `/tmp/test285/rd.py` (sayfa, filtre, Hayır→Risk, tekrar eklememe) ve `tara.py` temiz.

## 21.12.2026 — ADL RD raporu (çalışma alanı, depoda değil)
- ADL RD: 23 madde (Tolerans 1, Esaslı 1, Önemli 10, Olası 9, Önemsiz 2). Kullanıcı cevapları işlendi (2 KKT + 1 CO2 son kullanma 2030; FM200/sprinkler Ekim 2026 yeni, belge yok; acil çıkış fotoğraf 24; ilkyardımcı yok; defter yok; prova kabini kapıları içeri açılıyor, kapı altı boşluk önerilir).
- Rapora "Cevaplanan RD soruları" bölümü eklendi (AVM içi, Küçük ölçek: 46 sorudan 14'ü cevaplı).
- "RD Soru Listesi v3.xlsx" üretildi (v2 + 6.5/6.8 bölünmesi; 108 madde, 119 soru; uygulamadaki rdsoruveri.js ile birebir aynı). Gizli depoya yükleme kullanıcı onayı bekliyor.
- v287 ve v288 GitHub'a gönderildi (087875d).

## v289 · 21.12.2026 — RD soruları: adım adım sihirbaz
- `rdsoru.js` iki görünüm: "Adım adım" (varsayılan) ve "Liste". Kayıt alanları: `sinif` (tehlike sınıfı 0-2), `olcek`, `kol` (Mağaza/Ofis/Depo/Üretim), `yer` (AVM içi/Cadde/Diğer; yalnız Mağaza için), `g` (kapı cevapları E/H), `mod`.
- Akış: 1) işyeri bilgileri (tehlike sınıfı, ölçek, iş kolu, yer → `tur` hesaplanır) 2) her soru tek ekranda; bağlı sorulardan önce "var mı?" (kapı) sorusu. Kapı "Yok" ise bağlı sorular sorulmaz, "Gerekmez" sayılır (sayımda ve PDF'te "Gerekmez (yok)").
- Kapılar `rdsoruveri.js` içinde `KAPI:[[id,soru,[kodlar]]]` (47 adet). Bir soru birden çok kapıya bağlıysa hepsi "Yok" olunca elenir (örnek: 17.1 → Asansör, Yürüyen merdiven).
- Tehlike sınıfına göre ipucu: A-03 (yenileme 6/4/2 yıl), 12.2 (ilkyardımcı 20/15/10 çalışana 1).
- Cevap verilince otomatik sonraki adım; Geri / Atla / İşyeri bilgileri düğmeleri; son ekranda "Hayır" → Risk satırı (kullanıcı düğmeye basınca).
- Testler: `/tmp/test285/rd2.py` (sihirbaz baştan sona), `dbg2.py` (asansör zinciri), `rd.py` (liste modu), `tara.py`.

## v290 · 22.12.2026 — Belge süreleri (hesap.js docEval) ve tatbikat notu
- Çalışma, Değerlendirme, Eğitim planı: dosyanın yılı geçmişse `eski` (Ocak dahil, Ocak sonrası da eksik kalır); cari yıl dosyası varsa 1-31 Aralık `yak` ("Yeni yıl planı hazırlanmalı (1 Aralık-31 Ocak)"); gelecek yıl tarihli dosya varsa güncel. `due` = dosya yılı 31 Aralık. Önceden `ly!==y` idi (gelecek yıllı dosya da eski sayılıyordu).
- Tatbikat planı: son dosya tarihi + 1 yıl yenileme tarihi (İşyerlerinde Acil Durumlar Yönetmeliği md.13/2 "en geç yılda bir"); 90 gün kala `yak`, tarih gelince `eski`. Eskiden takvim yılı farkıydı. Kullanıcı "yönetmelik artık 2 tatbikat istiyor" dedi; mevzuat taramasında doğrulanamadı (md.13: en geç yılda bir; yeni Bina Yangın Yönetmeliği md.134: yılda en az bir yangın tahliye ve söndürme tatbikatı, 1.1.2028'de yürürlüğe giriyor). Yıllık plan PDF'inde "yangın ve deprem tatbikatı" ayrı yazıyor; iki tür kastedilmiş olabilir. Doğrulanmadan kural 2'ye çıkarılmadı.
- Tatbikat notu (`evrak.js` `tatbikatNot`, anahtar `kigu-tatnot-v1`, yedeğe girer): belge ayrıntı penceresinde açıklama, "AVM yönetimine yazılı başvuru yapıldı" işareti ve tarih. Not satırda görünür ama uyarıyı kaldırmaz (AVM'de tatbikat yapılamıyor; yönetmeliğe aykırı işlem yapılmaz, AVM yönetimine yazılı başvuru yapılır).
- Eski uygulama (index.html v234) kuralları değişmedi; iki uygulamanın sayıları artık plan ve tatbikat için farklı çıkabilir.
- Test: `node` ile 14 durum denendi (Aralık/Ocak sınırları, gelecek yıl dosyası, tatbikat 90 gün ve yıldönümü).

## v291 · 23.12.2026 — Talimattan eğitim slaytı
- Yeni `talimatslayt.js` (`window.TalimatSlayt`): talimat verisinden (amaç, kapsam, md, yasak, kkd, sorumlu) otomatik slayt üretir; hiçbir şey kaydedilmez. Slayt türleri: kapak, amaç/kapsam, yapılacaklar (3-4 madde/slayt), yasaklar (kırmızı), KKD+sorumluluk, "Hatırlayalım" (genel tartışma soruları; maddelerden türetilmiş değildir), katılım (şube seçiliyse personel adları).
- `ac(k,isim,kisiler)`: tam ekran gösteri (ok tuşları, boşluk, kaydırma, Geri/İleri, Tam ekran, Kapat). `pdf(k,isim,kisiler)`: yatay A4, her slayt bir sayfa (yazdırma penceresi). `kur()` saf işlev.
- `talimat.js` konu(): "Slayt olarak göster (eğitim)" ve "Slayt PDF (yatay A4)" düğmeleri.
- Test: 24 talimat → 250 slayt, yatay A4 / telefon dikey / 1280x720 ekranda taşma 0 (headless Chrome ile `.sl-ic` scrollHeight ölçüldü); kasiyer ve site bahçe PDF'i Chrome'da 10 ve 15 sayfa. Tarayıcıda düğmelerin tıklanması (ac/kapat/Tam ekran) denenmedi.
- Fotoğraf eklenmedi; görsellik renk şeritleri ve simgelerle. İstenirse slayta fotoğraf alanı eklenebilir. PPTX üretilmedi (karar: önce uygulama içi gösteri + PDF).

## v292 · 23.12.2026 — Slaytlara fotoğraf
- `talimatslayt.js`: fotoğraflar yalnız cihazda, IndexedDB `kigu-talfoto` (talimat başına, en uzun kenar 1280 px JPEG %80'e küçültülür). `liste/ekle/sil`. Yedeğe GİRMEZ (yedek.js'e eklenmedi); tarayıcı verisi silinirse gider.
- Bir kurala bağlanan fotoğraf, o kuralın slaytının hemen arkasına "Görüntü · N. kural" slaytı olarak girer (yan yana iki fotoğraf; önce aynı slayta koyma denendi, metin kırpıldığı için vazgeçildi). Bağlanmayanlar yapılacaklardan sonra "Sahadan görüntüler" slaytı.
- `talimat.js` konu(): "Slayt fotoğrafları (bu cihazda)" bölümü: kural seçimi, alt yazı, çoklu fotoğraf seçimi/çekimi, liste ve silme. Yüz/kişisel veri uyarısı metinde.
- Test: IndexedDB ekle/listele/sil headless Chrome'da denendi (3000x2000 → 1280x853); 24 talimat + fotoğraflı örnek, yatay A4/telefon/ekranda taşma 0. Dosya seçme penceresi ve telefon kamerası denenmedi.

## v293 · 23.12.2026 — Mutfak / yemek talimatları
- `talimat.js` GRUP: yeni görev grubu `mutfak` ("Mutfak / yemek": mutfak, aşçı, yemek, fritöz, ocak, ızgara, bulaşık, komi, garson, pasta, pizza, kebap, dürümcü, lokanta, restoran).
- `talimatveri.js` 6 yeni taslak talimat (kendi cümlelerimle, sayısal sınır yok; yalnız 112 acil numarası): mutfakgorevli, sicakyag (sıcak yağ ve fritöz), ocakizgara (ocak, ızgara, fırın), gazkokusu (gaz kokusu ve tüp güvenliği; görev mutfak+teknik), mutfakbicak (bıçak ve dilimleme makinesi), kayma (ıslak zemin, kayma ve düşme; hepsi). `elletasima` ve `kimyasaltemizlik` görevlerine `mutfak` eklendi. Toplam 30 talimat, 310 slayt; taşma 0.
- Bunlar TASLAK. Yangın söndürücü türü (yağ yangını), gaz tesisatı kontrol süreleri ve tüp saklama kuralları işyerine ve mevzuata göre uzman tarafından kontrol edilmelidir; sayısal süre/mesafe bilerek yazılmadı.
- Gıda hijyeni (HACCP) kapsam dışıdır; iş sağlığı ve güvenliği talimatlarıdır.

## v294 · 23.12.2026 — Mağaza ve acil durum talimatları
- `talimatveri.js` 5 yeni taslak talimat (kendi cümlelerimle, sayısal sınır yok; yalnız 112): provakabini (prova kabini ve ürün toplama; görev satış+kasa), mankenvitrin (manken giydirme ve vitrin; satış), alarmsokum (güvenlik etiketi ve alarm sökme; satış+kasa), avmacil (AVM içi mağazada acil durum davranışı; hepsi), kazabildirim (kaza, ilk yardım ve olay bildirimi; hepsi). Toplam 35 talimat, 363 slayt, taşma 0.
- Bunlar TASLAK; AVM tahliye düzeni, kabin kontrolü ve iş kazası bildirim süresi işyeri ve mevzuata göre uzmanca doğrulanmalıdır (süre bilerek yazılmadı).

## v295 · 23.12.2026 — Genel gözden geçirme
- Kontrol edilenler: 68 js dosyasında söz dizimi hatası yok; index.html'deki 67 betik dosyası var; sw.js listesi eksiksiz; 33 rota boş veride hatasız açılıyor; talimat → slayt gösterisi → fotoğraf ekleme/silme tarayıcıda tıklanarak denendi (hata yok); yedek-geri yükleme gidiş-dönüş (tatnot, siklik) çalışıyor.
- Düzeltilen: yangın ihbarı için eski "110" kaldırıldı, 112'ye çevrildi (talimatveri yangintupu, egitimicerik yangın adımı ve sınav sorusu, acildurum.js telefon listesi: 110/155/156/122 satırları çıkarıldı, 112 açıklaması genişletildi). Gerekçe: acil çağrı numaraları 112'de birleştirildi (Temmuz 2021). acildurum.js içindeki senaryo metinlerinde "155'i ya da 112'yi arayın" ifadeleri duruyor; 155 hâlâ yönlendirme yapıyor olabilir, doğrulanmadı.
- Düzeltilen: `kigu-siklik` (elle yazılan ziyaret sıklığı) yedeğe girmiyordu, eklendi.
- Bilinen / bırakılan: `kigu-talfoto` (slayt fotoğrafları), `kigu-foto` yedekte yok (bilinçli). sw.js içindeki bazı `?v=` numaraları eski (191, 271...) — zararsız (ignoreSearch). Eski uygulama (kök index.html v234) kuralları güncellenmedi. Gerçek Teksen verisiyle deneme yapılmadı.

## v296 — şube bilgisi tek merkez (bilgi.js)
- `Bilgi.al(UI,fid,sube)`: adres/çalışan sayısı önce Teksen kaydı, yoksa şube ortak bilgisi (kigu-sube-v1), firma kaydı, personel listesi. İşveren/uzman/hekim/alan: şube ortak bilgisi.
- `Bilgi.esitle(...)`: formda farklı değer yazılırsa "şube bilgisi güncellensin mi?" (Ortak.yaz). Teksen'le farkta yalnız uyarı; Teksen'e yazılmaz.
- Depo formları: yeni etiketler (İşyeri adresi, Çalışan sayısı, İşyeri alanı (m²), İşveren / vekili, İş güvenliği uzmanı, İşyeri hekimi) şubeden dolar; PDF al'da karşılaştırılır. b-tatbikat bu alanları içerir.
- acildurum.js: adres/işveren/uzman boşsa Bilgi'den dolar; değişince esitle.
- tatbikat.js: kalan "110 aranır" → 112.
- Test: node (Bilgi) + headless Chrome (tohumlu firma, Teksen kaydı, form doldurma, PDF al).

## v297 — tatbikat formuna Word formundaki bölümler eklendi (ekipler, katılım sayıları, saatler, koordinasyon, eksik/düzeltici faaliyet).

## v298 — 'Çalışan sayısı ve tehlike sınıfı' alanı şubeden dolar.

## v299 — PowerPoint slaytları: slayt/ klasörü (18 eğitim + 35 talimat, fotoğrafsız), slaytliste.js, Eğitim içerikleri sayfasında 'indir' listeleri. Üretim betikleri depoda yok (python-pptx ile üretildi); talimat metni değişirse yeniden üretilmeli.

## v300 — animasyon.js: 5 kısa SVG/CSS animasyon (kayma, yangın söndürücü, deprem, doğru kaldırma, acil çıkış). Rota #animasyon[/N], Eğitim sayfasında kutu. Ses yok, internet gerekmez. Yeni animasyon eklemek için A dizisine {ad,renk,adim,svg,css} eklenir.

## v301 — animasyonlar: yeni karakter (yürüme animasyonu), mağaza arka planı, ilerleme çubuğu; ses: cihazın Türkçe sesiyle anlatım (speechSynthesis) + WebAudio efektleri (alarm, kayma, fıs, sarsıntı...). Oynat'a basınca başlar (ses için dokunuş gerekir); Türkçe ses yoksa efekt+yazı ile 4,2 sn/adım.

## v302 — animasyonlara ekran yazıları: üstte kısa afiş (kırmızı/yeşil/mavi), sahnede etiketler, bitişte 'Hatırlayalım' özeti.

## v303 — animasyon yükleme: JSON dosyası (kigu-anim-ek, yedeğe dahil), süzgeç (script/href/url/olay kodu atılır). Rehber: isg-kutuphane/animasyon-rehber.md + animasyon-ornek.json.

## v304 — animasyon sayfasında 'Başka yapay zekaya animasyon hazırlat': konu yaz, Metni kopyala (kural+örnek hazır istem), cevabı yapıştır, Cevabı ekle.

## v305 — animasyon cevabı yapıştırma: JSON bloğu metinden ayıklanır (öncesi/sonrası yazı, ``` işaretleri), akıllı tırnak düzeltilir, hata mesajı sebebi söyler.

## v306 — JSON onarımı: geçersiz kaçış (\' \. vb.), sondaki virgül ve kontrol karakterleri otomatik düzeltilir.

## v307 — SÜRÜM ETİKETİ: index.html'deki <span id=appver> metni her sürümde elle güncellenmeli (güncelleme düğmesi bu metni karşılaştırır). v290-v306'da unutulmuştu; etiket 289'da kalmıştı.

## v308 — animasyon karakterine KKD parçaları (p-baret, p-gozluk, p-yelek, p-eldiven; token {{kisi:sinif:#renk:bgye}}), hazır 'KKD takmadan çalışılmaz' animasyonu. Etiket 308.

## v309 — resimli/videolu animasyon: sayfa altında editör (başlık, 2-8 adım: metin, afiş, tip, görsel/video), IndexedDB 'kigu-anim-medya' (yedeğe GİRMEZ, cihazda kalır), görseller 1280 px'e küçülür, video olduğu gibi. Oynatıcı: afiş, alt yazı, ses, özet kartı aynı. 'Görsel istemini kopyala' başka yapay zekaya yapıştırılacak istem verir. Etiket 309.

## v310 — Hızlı yol: tek video (başlık + dosya) eklenir; sesli, kontrollü oynatılır. Etiket 310.

## v311 — 4 yeni hazır animasyon: yüksekte çalışma (merdiven), kimyasal karıştırma, elektrik (hasarlı kablo), transpalet. Etiket 311.

## v323 (25.12.2026)
- Konu/modül sayfası slayt görünümüne çevrildi (`egitimicerik.js` `konu()`): 16:9 büyük kart, kapak + içerik + "Birlikte yapalım" slaytı, madde işaretli büyük yazı, nokta göstergesi, ok tuşları/kaydırma/dokunma, tam ekran, PDF, katılım formu, PowerPoint indir. Sınav kart kart, büyük yazı, doğru yeşil/yanlış kırmızı. Telefonda 4:5 dikey kart.

## v324 (25.12.2026)
- Geri tuşu: açık pencere (dialog) varken geri önce pencereyi kapatır (uygulama.js, showModal sarmalayıcı; plan.js dahil).
- Temel İSG sayfası 11.286 px -> ~1.300 px: yapışkan özet/işlem çubuğu, Konular/Paketler/Video sekmeleri, resmî başlıklar açılır grup, kompakt modül kartı. `.ana-oge` yerine `.blok` (ana-oge sağa yaslı flex, `.satir` ise ızgaraya çevriliyordu: dağınıklığın nedeni).
- Eğitim içerikleri listesi: arama kutusu, mikro modüller Temel İSG kartında toplandı (3279 -> ~840 px).

## v325 (25.12.2026)
- Eğitim sayfası 3 gruba ayrıldı: 1 Anlat/izlet (Temel İSG, işe özel konular, animasyon, toolbox), 2 İndir/yazdır (PowerPoint, talimat, sınav kâğıdı, ön/son test), 3 Belge ve takip. Yeni sayfa `#slaytlar` (PowerPoint indirme listesi, arama); içerik listesinden ve Temel İSG kartlarından indirme listeleri kaldırıldı.
- Geri: uygulama içi "Geri" düğmesi önceki kayıt yoksa üst sayfaya gider (navigation.canGoBack); pencereden kalan boş geçmiş kaydı popstate'te atlanır.

## v326 (25.12.2026)
- Yıllık eğitim planı kopyası Eğitim sayfasından kaldırıldı; tek yer: Evrak > Yıllık plan ve raporlar.

## v327 (25.12.2026)
- Geri düğmesi tarayıcı geçmişine bağlı değil: uygulama kendi sayfa yığınını tutar (window.__gecmis, yonlendir içinde) ve önceki sayfaya gider; yığın boşsa üst sayfa. v324 pencere-geçmiş (pushState) düzeneği kaldırıldı (döngü riski).

## v328 (25.12.2026)
- Klavye: Backspace ve sol ok tuşu Geri işlevi görür (yazı alanı, açık pencere ve slayt gösterisinde sol ok hariç). `geriGit()` ortak.

## v329 (25.12.2026)
- Animasyon listesine arama kutusu; "hazır" etiketi kaldırıldı. Katılım formu zaten bölümlü (kontrol edildi, değişmedi).

## v330 (25.12.2026) Eğitim kurumları (okul, kreş, kurs) paketi
- 8 yeni talimat (kat "Okul / eğitim kurumu", gorev:['okul']): ogretmensinif, okulnobet, okullab, okulspor, okulkantin, okulservis, okulkres, okultahliye. talimat.js GRUP'a 'okul' eklendi (talimat sayısı 43).
- RD soruları: TUR'a "Okul / eğitim kurumu" (indeks 5); genel sorulara 5 eklendi; yeni 18.x bölümü (18 soru).
- Acil durum planı: işyeri türü 'Okul / eğitim kurumu'.
- Tatbikat: firma adında okul/kolej/kreş/lise/kurs/akademi geçerse sektör 'okul': yangın/deprem/ilk yardım metinleri öğrenciye çevrilir, 'işe özgü' için okul senaryosu (sınıf sayımı, kayıp öğrenci). Form alan adları (Mağaza adı, müşteri sayısı) şablon gereği aynı kaldı.
- Temel İSG paketleri: Okul öğretmen/idari, Okul kantin-yemekhane-temizlik, Okul güvenlik-servis-kreş.
- Not: okul atölyesi/meslek lisesi makineli işler tehlikeli sınıfa girebilir: C belgesi kapsamı dışı, uzmana yönlendirme notu RD sorusunda var.

## v331 (25.12.2026)
- Bilfen sayfaları CAPTCHA ile kapalıydı (aşılmadı); kamuya açık haberlerden grup alanları: okul, yayıncılık, matbaa/ambalaj, toplu yemek, servis, inşaat/gayrimenkul, tarım/besicilik.
- Eklendi: talimat topluyemek (44 talimat); acil durum işyeri türleri "Toplu yemek üretimi (merkezi mutfak)" ve "Servis ve araç garajı".
- Kapsam dışı (tehlikeli/çok tehlikeli, C belgesi dışı): matbaa/ambalaj, inşaat, tarım-hayvancılık.

## v332 (25.12.2026)
- Yeni okul.js: #okul "Okul / eğitim kurumu seti" (5 adımlı işaretlenebilir iş listesi, kayıt kigu-okul-v1, A4 saha kontrol formu RD 18.x sorularından). Eğitim sayfasında 4. grup. Yedek anahtarı okulseti eklendi.

## v333 (25.12.2026)
- Toolbox: 6 okul konusu (toolboxveri3.js, s:["okul"], kategori "Okul ve öğrenci güvenliği", sektör seçeneği "Okul / eğitim kurumu"). Afiş sayfası eski uygulamada (Eski.sayfa) olduğu için dokunulmadı.

## v334 (25.12.2026)
- Eski uygulama bölümleri (RD, sertifika, afiş, OCR, acil rehber) yeni içinde iframe ile açılıyor; oraya dokunulmadı. Yeni uygulamadaki eksik: okul türü RD sihirbazında (rdsoru.js KOL) seçilemiyordu -> eklendi; risk.js hazır tehlike listesine "Okul / eğitim kurumu" (15 satır + ortak) eklendi.

## v335 (25.12.2026)
- Animasyon 14 "Teneffüste merdiven" (m-kayma modülüne bağlandı), 15 "Okul servisi: kemer, dur, araç gidince geç". Toplam 16 animasyon.

## v336 · 26.12.2026 — Firma sektörü ve kontrol listesi
- `sektor.js` (`window.Sektor`): firma kaydındaki `f.sektor` artık mag/ofis/depo/yem/okul/uretim/servis olabilir (eski `g` ve `yem` korunur; `yem` = yemek/toplu yemek). Seçilmemişse firma adından tahmin edilir (okul, yemek).
- Firma sayfasında "Firmanın sektörü" seçimi. Sektör acil durum planı (ilk kayıtta işyeri türü), RD sihirbazı (ilk kayıtta iş kolu) ve tatbikat (okul/yemek) için varsayılan olur; mevcut kayıtlar değişmez.
- `kontrollisteveri.js` + `#kontrolliste/<firma>/<şube>`: ortak liste + sektör listesi, işaretlenir (`kigu-kl-v1`, yedeğe eklendi), boş form yazdırılır. Evrak > "Kontrol listesi" kartı.

## v337 · 26.12.2026 — Tehlike sınıfı uyarısı, küçük düzeltmeler
- `Sektor.uyari(UI,fid,sube,ana)`: Teksen kaydında tehlike sınıfı "Tehlikeli / Çok tehlikeli" ise kontrol listesi, acil durum, RD soruları ve risk sayfasının üstünde uyarı çıkar (belge sınıfı C: yalnız az tehlikeli).
- Eğitim hub: grup sırası 1-2-3-4 oldu. Toolbox sayfası "75 / 248 konu" gösterir (sektör süzgeci yüzünden farklı görünüyordu).

## v338 · 26.12.2026 — Kontrol listesi ↔ ziyaret formu
- Kontrol listesi sayfasında "İşaretlenmeyenleri ziyaret formuna ekle": `Ziyaret.eksikEkle(fid,sube,liste)` şubenin açık (tamamlanmamış) en son ziyaretine `devir` işi olarak ("Kontrol listesi: …", durum eksik) yazar; aynı madde ikinci kez eklenmez. Açık ziyaret yoksa uyarı verir.
- Ziyaret formunda "Sektör kontrol listesini aç" bağlantısı.

## v339 · 26.12.2026 — Kaza SGK takibi, C sınıfı onayı, hata kaydı
- `kaza.js`: "İşverenin SGK'ya bildirim tarihi" alanı (`sgkTarih`). Kart, son günü (3 iş günü; hafta sonu hariç, resmî tatil hesaba katılmaz) gösterir; bildirilmediyse/geçtiyse uyarı. Ramak kala için gösterilmez. Süre 6331 md.14'e dayanır (ikincil kaynaklarda doğrulandı, resmî metin okunmadı). Bildirim işverenin sorumluluğu; uygulama yalnız takip eder.
- `Sektor.sinifOnay(sınıf)`: tehlikeli/çok tehlikeli sınıfta risk PDF/Excel ve acil durum yazdırmadan önce onay sorar.
- `hatakaydi.js` (`window.HataKaydi`): yakalanmayan hata/promise/yükleme hataları son 30 kayıt (`kigu-hata-v1`, yedeğe girmez). Ayarlar > Hata kaydı.

## v340 · 26.12.2026 — Belge durumu
- `belgedurum.js` (`window.BelgeDurum.kutu(UI,yer,key,kap)`, `kigu-bdurum-v1`, yedeğe eklendi): risk ve acil durum sayfalarının üstünde "Belge durumu" (taslak / işverene sunuldu / imzalandı) ve tarih. Belgenin kendisi değil yalnız aşaması tutulur.

## v341 · 26.12.2026 — Fotoğraf yedeği
- Saha fotoğrafları bilerek genel yedeğe/eşitlemeye girmez (gizlilik). `Foto.yedekle()` / `Foto.geriYukle(zip)`: Ayarlar'da "Fotoğraf yedeği al" (zip + liste.json) ve "Fotoğrafları geri yükle" (aynı kimlikli olanlar atlanır). Yalnız kullanıcı isterse iner.

## v342 · 26.12.2026 — Sağlık muayenesi takibi
- `saglik.js` (`window.Saglik`, `kigu-saglik-v1`, yedeğe eklendi): kişi penceresinde "Son muayene" ve "Sonraki muayene (hekimin belirlediği)" tarihleri; şube personel sayfasında özet (geçen / 30 gün içinde / tarih girilmemiş). Hazır yasal süre yok; sağlık bilgisi tutulmaz. Akkurt kişileri yalnız görüntülenir (tarih yazılmaz).

## v343 · 30.12.2026 · Tatbikat belge biçimleri (tüm Teksen firmaları)
- Evrak takımı > Tatbikat formları: belge biçimi seçilir (tam rapor `b-tatbikat`, kısa tutanak `b-tat-kisa`, katılım formu `b-tat-katilim`, fotoğraf sayfası `b-tat-foto`), sonra Yangın / Deprem / İşe özgü / İlkyardım.
- Teksen'den gelen: firma ünvanı, şube, adres, SGK sicil no, tehlike sınıfı, personel listesi. Tatbikat tarihi ve sonuçlar boş gelir (geriye dönük tarih yazılmaz).
- Şablonlar `depo.js` içinde; senaryo metni `tatbikat.js` sektör/yer türüne göre.

## v344 · 30.12.2026 · Tatbikat tek giriş
- Tatbikat belgeleri yalnız firma/şube Evrak takımı sayfasından hazırlanır. Eğitim hub'ı, ziyaret akışı, okul listesi ve takvim bağlantıları oraya (veya firma seçimine `#evrak`) yönlenir; hazır bilgisiz boş form açılmaz (`depo.js`: b-tatbikat/b-tat-* doğrudan açılırsa `#evrak`a döner).
