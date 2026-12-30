# DEVİR NOTU (26.11.2026 gece)

## Kişi / kurallar
Kerem, İSG uzmanı, teknik değil: sade Türkçe. Önce açıkla, onay al, sonra yap, sonra rapor. Mesaj sonunda numaralı onay soruları.
Akkurtlar ayarları/şablonu, RD/sertifika akışı, "ADE" kısaltması: onaysız dokunma. Koton mağaza sayfalarına dokunma.
GitHub'a otomatik yükleme izni var (hacivelioglu52/benim-sitem). Her push öncesi `git pull --rebase`. Başka otomatik oturum da depoyu düzenleyebilir.
Her sürümde #appver ve sw.js CACHE artır. Teksen belirsiz = "yapılmamış". Doküman No/Revizyon yeni belgelerde boş.

## Eski uygulama (Kerem Sertifika)
index.html v234 (canlı). Yedek: dal `yedek-v234`, GERI_DON.md. Veri: localStorage isg-firms-v1, isg-evrak-v1, isg-evrakp-v1; IndexedDB teksen-takip (firms,hizmet,uyg,docs,meta), kerem-trash.

## Yeni uygulama kararı (Kerem onayladı)
1. Eskinin yanında ayrı klasör `/yeni/` (aynı tarayıcı verisini okur; eski çalışmaya devam eder).
2. Koton'dan haber gelene kadar yeni uygulamayı geliştir: önce iskelet (Bugün, Firmalar→Şube→Pano), sonra Personel, Evrak, Raporlar.
3. Yeni bir isim bulunacak (Kerem isim seçecek; çalışma adı "Yeni").
Her sayfa aynı şablon: başlık + tek cümle açıklama + yan yana küçük kutular, ayrıntı açılır pencerede. Akkurtlar RD/sertifika en sona.

## Koton 2026 Yıl Sonu Raporu (bitiş Aralık sonu)
Mağaza başına Koton şablonu, başlıklar değişmez, "Sağlık" boş (hekim). Dosyalar çalışma dizininde yoksa Kerem'den yeniden iste. Mağaza adı=Teksen adresi; uygunsuzluk sayıları 2026. Kerem periyodik kontrol, ölçüm vb. belgeleri yükleyecek; eksikleri raporla, genel değerlendirme taslağı yaz.

## Durum (27.11.2026)
- `/yeni/` yayına yüklendi: ad geçici olarak "Kerem İGU". Yeni sürüm 3. Eski uygulama v235.
- Hazır: Bugün, Firmalar → Şube → Pano; Teksen'e göre otomatik firma/şube kaydı (yalnız eksikler eklenir, yedek onayından sonra); elle firma/şube/personel ekleme ve düzenleme; internetsiz kullanım.
- Yeni uygulamada yok: silme, şube adı değiştirme, Teksen verisi alma (eski uygulamada). Akkurtlar kaydı yalnız görüntülenir.
- Sürüm kuralı: `yeni/index.html` içinde #appver ve `?v=`; `yeni/sw.js` içinde CACHE ve `?v=` birlikte artar.
- `yeni/hesap.js` eski uygulamadaki uyarı kurallarının kopyasıdır; biri değişirse diğeri de değişmeli. `yeni/kayit.js` otomatik kayıt kuralı eskideki ile aynı olmalı.
- v235: eski uygulama, firma listesi başka sekmede değiştiyse üzerine yazmaz. `isg-firms-v1` yazan yeni kod `firmaYaz()` / `saveFirms()` kullanmalı.
- Tespit (değiştirilmedi): index.html içinde `window.__PWA=false` olduğu için eski uygulama sw.js'yi yeni cihazda kaydetmiyor.
- GERI_DON.md'de yazan `yedek-v234-2026-11-26` etiketi uzak depoda görünmüyor; `yedek-v234` dalı var.
- Sonraki aşama: Personel, Evrak, Raporlar.

## Yeni sürüm 4 ve çalışma sırası (27.11.2026)
- Öncelik yeni uygulamayı tamamlamak. Eski uygulamada yalnız gerekirse ve önce onay alarak çalışılır.
- Yapıldı: yeni ana sayfa; Ayarlar altında yedek alma / geri yükleme (`yeni/yedek.js`, eski yedek biçimiyle iki yönlü uyumlu). Eskideki BK yedek listesine anahtar eklenirse `yedek.js` de güncellenmeli.
- Onaylanan sıra: (2) Personel: tüm kişiler, arama, toplu ekleme, eğitim tarihleri, geri alınabilir silme; (3) Teksen verisi alma ve kalan firma/şube işlemleri; (4) Evrak; (5) Eğitim; (6) Raporlar, Teksen OSGB, araçlar, kalan ayarlar; en son Akkurtlar RD/sertifika.
- Koton belgeleri erken gelirse Koton raporu öne alınır.
- Onay: her adım testten geçince ayrıca sormadan yüklenebilir. Eski uygulama, Akkurtlar veya veri silme riski taşıyan işlerde yine önce onay alınır.
- Kaşe görselleri yeni uygulamanın koduna eklenmeyecek.

## Yeni sürüm 5: Personel (27.11.2026)
- Yapıldı: tüm kişiler / şube personeli, arama, eğitim durumu süzgeçleri, tekli ve yapıştırarak toplu ekleme (önizlemeli), tekli ve toplu eğitim tarihi girme, kişi silme ve geri alma (`yeni/personel.js`).
- Silinenler eski uygulamayla ortak (`kerem-trash`, tür `kisi`, 30 gün). Yeni uygulama kopya kaydedilemezse silmez.
- Kişi eğitim durumu kuralı eskideki `egState` ile aynı; biri değişirse diğeri de değişmeli.
- Henüz yok: dosyadan (Excel/PDF/resim) toplu ekleme, Teksen'deki eğitim tarihlerini kişilere işleme, eğitim kaydı silme (eski uygulamada).
- Sıradaki: (3) Teksen verisi alma ve kalan firma/şube işlemleri.

## Yeni sohbete devir (27.11.2026, 14.02)
- **Yeni sohbet kuralı (Kerem):** Sohbet uzarsa yeni sohbete geçilir. Bunun için: (1) bu not güncellenir ve yüklenir, (2) yeni sohbete yazılacak mesaj kopyalanabilir tek bir kutu içinde hazırlanır, (3) o mesaja bu kural da eklenir. Sohbeti asistan kendisi açamıyorsa bunu söyler; Kerem açar.
- Güncel durum: `/yeni/` sürüm 5, eski uygulama v235. Adım 3'ün incelemesi bitti; uygulama dosyaları ve kayıtlar değiştirilmedi. **Aşağıdaki plan henüz onaylanmadı.**
- Yeni uygulama kuralları: Akkurtlar yalnız görüntülenir (personeli ve Teksen kayıtları dahil). TC kimlik no gösterilmez ve istenmez; düzenlemede mevcut değer korunur. Kullanıcıdan yedek dosyasını GitHub'a ya da sohbete yüklemesi istenmez.

### Adım 3 inceleme bulguları (eski index.html, "Takip merkezi" bölümü)
- Teksen alma: `parse`, `plan`, `periyot`, `importText`. `plan` kayıt yazmaz, yalnız yazılacakları ve raporu hesaplar. Alma silme yapmaz; aynı kimlikli kayıtları günceller. Tek işlemde yazılır; meta `son` ve `gunluk`. İrtibat bilgisi seçeneği varsayılan kapalı.
- Teksen kaydı silme (`askDel`): silinenler kopyası alınamazsa da siliyor.
- Firma silmek Teksen kayıtlarını silmez; kayıtlar boşta kalır ve otomatik kayıt (eskide `autoBind`, yenide `Kayit.otomatik`) firmayı yeniden oluşturabilir.
- Şube adı değiştirme (incelenen satır) yalnız sb/sbi/sbp günceller; personel (`fid|sube`) ve `link:` kayıtları taşınmaz.

### Adım 3 planı (onay bekliyor)
- 3a (sürüm 6): Teksen verisi alma. Kurallar eskiden birebir kopyalanır (hesap.js yöntemi); yazmadan önce özet gösterilir; onaydan önce yedek indirilir; tek işlemde yazılır; irtibat kapalı; sonra otomatik kayıt çalışır. Akkurtlar'ın mevcut Teksen kayıtlarının güncellenip güncellenmeyeceği Kerem'e soruldu (öneri: yeni uygulama güncellemesin).
- 3b (sürüm 7): firma/şube pasife alma, arşivleme, geri açma. Silme yalnız Teksen kaydı bağlı olmayan firma/şubede; silinenler kopyası kaydedilemezse silinmez. Şube adı değiştirme, toplu silme ve Teksen verisi silme şimdilik eski uygulamada.
- 3b'de karar verilmedi / sonraya: firma kopyalama ve listede elle sıralama.

### Testler
- Önceki testler çalışma ortamındaki geçici klasördeydi, depoda yok; yeni sohbette gerekirse yeniden yazılmalı. `yeni/hesap.js` üreten betik de (eski index.html'den işlevleri birebir kopyalar) aynı durumda.
- Gerçek telefonda ve gerçek veriyle deneme yapılmadı. Kerem, yeni "Bugün" sayılarının eskiyle aynı olduğunu henüz doğrulamadı.

## Yeni sürüm 6: Teksen verisi alma (27.11.2026)
- Kerem onayladı: sürüm 6 planı, Akkurtlar'ın mevcut Teksen kayıtlarının değişmemesi, silme sınırlamalı sürüm 7 planı. (Yukarıdaki "plan onay bekliyor" notu geçersiz.)
- Yapıldı: `yeni/teksen.js` + Ana sayfa / Bugün / Ayarlar'da "Teksen verisi al". Özet → yedek indirme → onay → tek işlemde yazma → otomatik firma/şube kaydı. İrtibat varsayılan kapalı.
- teksen.js içindeki "KOPYA" bölümü eski index.html'den harfi harfine alındı; eskide değişirse burada da değişmeli.
- Akkurtlar: ada, SGK numarasına veya elle bağa göre Akkurtlar'a ait girdiler hiç yazılmaz (yeni kayıtlar da). Güncelleme eski uygulamadan.
- Uydurma veriyle tarayıcı testi geçti (eski/yeni kayıt karşılaştırması dahil). Gerçek veriyle ve telefonda denenmedi.
- Sürüm 7 için ayrıca onay istendi (aşağıda).

## Yeni sürüm 7: firma/şube işlemleri (27.11.2026, Kerem onayıyla yüklendi)
- Pasife alma, arşivleme, geri açma; Teksen kaydı bağlı olmayan firma/şubede silme; "Silinenler"den geri alma (eskiyle ortak `kerem-trash`, tür `firm` / `sube`). Kopya kaydedilemezse silinmez. Akkurtlar kapalı.
- Yeni uygulamada yok: şube adı değiştirme, toplu silme, Teksen verisi silme, firma kopyalama, elle sıralama.
- Adım 3 tamamlandı. Sıradaki: (4) Evrak.
- Şimdi: Kerem kendi cihazında gerçek veriyle ilk denemeyi yapacak (yedek, Bugün sayılarını eskiyle karşılaştırma, Teksen alma özeti). Sonuç henüz bilinmiyor. Canlı sitenin sürümü asistan tarafından doğrulanamadı.
- Test betikleri ve `yeni/teksen.js` üreten betik depoda değil (çalışma ortamında).

## Yeni sohbete devir (28.11.2026, 00.52)
- Güncel durum: `/yeni/` sürüm 7, eski uygulama v235. Kerem sayfada "sürüm 7" yazısını gördüğünü bildirdi.
- Yeni uygulama adresi (Kerem'e verildi): https://hacivelioglu52.github.io/benim-sitem/yeni/
- Sıradaki iş: Kerem'in cihazında gerçek veriyle ilk deneme. A, B, C adımlarının sonucu **henüz bildirilmedi**; kayıtlarının bu adreste göründüğü de doğrulanmadı.
  - A: eski uygulamada "Sürüm 235", yedek indir, diğer sekmeleri kapat (karşılaştırma için bir tane kalsın).
  - B: yenide "Yedek aldım, kayıtları başlat" görünüyorsa bas (basınca eksik firma/şube otomatik eklenir).
  - C: yeni veri almadan önce eski ve yeni "Bugün" sayılarını karşılaştır. Fark varsa dur. Aynıysa eski sekmeyi kapat.
  - D: "Teksen'den al" yer imi → yenide "Teksen verisi al" → "Özeti göster". **Kaydetmeden önce** sayıları ve uyarıları birlikte kontrol et.
- Kerem'den firma adı, kişi bilgisi, yedek dosyası veya Teksen çıktısı istenmez; sayılar yeterli.
- Bu denemeden sonra: adım (4) Evrak (önce inceleme ve plan, onayla).

### Sohbet kuralları (her yeni sohbette geçerli)
- Sade Türkçe. Önce açıkla, onay al, sonra yap, sonra rapor ver. Mesaj sonunda onay soruları numaralı.
- Cevabı boş olan onay sorusu varsa o işe başlamadan önce sor.
- Yeni sohbet kuralı: yukarıdaki "Yeni sohbet kuralı (Kerem)" maddesi.

## Gerçek veriyle ilk deneme + yeni sürüm 8 (28.11.2026)
- Kerem'in bildirdiği sonuç: A yapıldı. B: "Yedek aldım, kayıtları başlat" düğmesine basılmış; firma ve şubeler doğru görünüyor. C: "Bugün"deki tüm veriler eskiyle aynı.
- D **beklemede**: Kerem sorunun Teksen tarafında olduğunu bildirdi. Teksen düzelince: yer imi → yenide "Teksen verisi al" → "Özeti göster"; kaydetmeden önce sayı ve uyarılar birlikte kontrol edilecek.
- Sürüm 8 (Kerem onayladı): "Belge uyarısı" penceresinde Risk Analizi, Acil Durum Planı (Kerem: "ADEP"), Çalışma Planı, Eğitim Planı listeleri. Her listede "Eksik veya yenilenecek" ve ayrı "Kontrol edilmeli (tarih okunamadı)". "Tüm belge uyarıları" listesi de duruyor. Yalnız görüntüleme; `yeni/hesap.js` ve Bugün sayıları değişmedi.
- Uydurma veriyle tarayıcı testi geçti (sürüm 7 ile Bugün kutuları aynı, kayıtlar değişmedi). Gerçek veriyle ve telefonda henüz denenmedi.
- Bilinen sınır: Ana sayfada "Belge uyarısı" kutusu yalnız sayısı sıfırdan büyükse görünür; Bugün sayfasında hep görünür.
- **Açık soru:** Kerem "ayrıca toplu veri almada olsun" dedi; ne kastettiği netleşmedi. Netleşmeden yapılmayacak.

## Yeni sürüm 9: seçmeli Teksen alma (28.11.2026, Kerem onayıyla)
- Veri türü (firma/şube, hizmet, uygunsuzluk), 8 belge türü, firma/şube seçimi; tümünü seç/kaldır. İrtibat kapalı başlar ve yalnız firma/şube bilgisiyle alınır.
- Dönem: tüm zamanlar / bu yıl / geçen yıl / son 12 ay / iki tarih arası. Yalnız hizmet ve uygunsuzluğa uygulanır. Açık ve kayıtta açık görünüp kapanan uygunsuzluklar her dönemde alınır. Tarihi okunamayanlar alınır ve sayılır.
- Seçilmeyen veri yazılmaz. Zorunlu istisnalar: yeni kayıtta temel firma bilgisi; belge geçmişi olmayan kayıtta bir belge türü bile seçilirse tüm belge bilgileri.
- Kısmi alma `meta son R.kismi` içine yazılır; yeni uygulamada gösterilir, eski uygulama bu notu göstermez. Veri türü/dönem kısıtlıysa ayrıntılı değişiklik listesi tutulmaz.
- Kod: `yeni/teksen.js` içinde `secimUygula` (KOPYA bölümünün dışında; kopya değişmedi). teksen.js artık elle düzenleniyor, üreten betikle ezilmemeli.
- Uydurma veriyle tarayıcı testi geçti (tam seçimde kayıtlar, meta hariç, sürüm 8 ile aynı). Gerçek veri, gerçek yer imi çıktısı ve telefonda denenmedi. Betikler depoda değil.
- Kerem: yer iminden ek veri istemiyor. Sürüm 8 belge listelerine henüz bakmadı. D hâlâ beklemede (Teksen).

### Onaylı sıradaki iş: sürüm 10, rapor
- Uygulamada kayıtlı veriden, veri türü + firma/şube kutularıyla seçmeli rapor; **PDF, Excel ve Word** seçenekleri. Zaman dilimi seçilebilir. Akkurtlar rapora girmez. İrtibat seçilmedikçe girmez, TC no hiç yazılmaz. Rapor kayıt değiştirmez; verinin alınma tarihi ve kısmi alma notu yazılır.
- Önceki planda PDF için yazdırma ekranı ("PDF olarak kaydet") önerilip onaylandı. Telefonda denenmeli.
- PDF'den veri aktarma: Kerem "zaten yapılıyor" dedi; yeni iş açılmadı.

### Netleşmemiş (cevap gelmeden başlanmayacak)
- Kerem: uygunsuzluk kapanışı Teksen'i izlesin ("Teksen'de kapandıktan sonra kapanacak, burada işlem yapmayacağım") "yine de burada da işlem yapabileyim". Elle işlemin kapsamı belirsiz. Yeni uygulamada elle kapatma yok.
- Teksen'e yüklü belge dosyalarını indirme: cevap "b şuan için gerek gibi" ("gerek yok" mu "gerekli" mi belirsiz).
- Daha eski "toplu veri alma" sorusu netleşti: seçmeli alma (sürüm 9) ve rapor (sürüm 10).

## Yeni sürüm 10: seçmeli rapor (28.11.2026, Kerem onayıyla)
- Kerem'in onayları: dönem dışı açık uygunsuzluklar ayrı bölüm ve ayrı sayı; belge durumu seçmeli bölüm; pasif/arşiv normalde dışarıda, kutuyla eklenir; elle kapatma sonraya; Teksen'deki belge dosyalarını indirme **gerekmiyor**.
- Yapıldı: Ana sayfa "Raporlar" → `#raporlar` (`yeni/rapor.js`). PDF (yazdırma ekranı), Excel (.xlsx), Word (.docx). `yeni/jszip.min.js` eski index.html'deki JSZip 3.10.1'in aynen kopyası. Eski uygulama değişmedi.
- Dönem: hizmette hizmet tarihi, uygunsuzlukta tespit tarihi. Dönem dışında tespit edilip dönem içinde kapananlar rapora girmez. Açık/kapalı durumu bugünkü kayda göredir. Tarihi okunamayan hizmet kaydı alınır ve ayrı sayılır; tespit tarihi okunamayan uygunsuzluk ayrı bölümdedir. Teksen'de "silindi" olanlar rapora girmez, sayısı yazılır.
- Gizlilik: Akkurtlar girmez; yalnız kodda adı yazılan alanlar girer (kişi listeleri girmez); irtibat ve uygunsuzluk "sorumlu" alanı yalnız irtibat seçilirse; serbest metinde TC biçimli sayılar gizlenir, irtibat kapalıyken telefon ve e-posta da gizlenir. Ad soyad gibi metin içindeki bilgiler otomatik ayıklanamaz.
- Rapor yalnız Teksen kaydı olan firma/şubeleri kapsar (elle eklenip Teksen kaydı olmayanlar girmez).
- Belge durumu 7 belge türünü gösterir (eksik veya yenilenecek / yaklaşıyor / kontrol edilmeli).
- Uydurma veriyle tarayıcı testi geçti; Excel/Word LibreOffice'te açıldı. **Gerçek veri, telefon ve telefonda PDF kaydetme denenmedi.** Test betikleri depoda değil.

### Sonraki işler / bekleyenler
- D (gerçek Teksen alımı) beklemede (Teksen). Kerem sürüm 9'u sayfada henüz kontrol etmemişti.
- Elle uygunsuzluk kapatma (sürüm 10'dan sonra, ayrıca plan ve onay): öncelik Teksen'de, elle işlem isteğe bağlı. Öneri: yalnız bu uygulamada "kapatıldı" işareti; Teksen'e bir şey gönderilmez. Teksen'le çelişme durumu başlamadan sorulacak. Kerem: elle kapatma sonrası oluşan sayı farklarında karışıklık olursa yeniden düzenleme isteyebilir.

## Yeni istek (28.11.2026, 08.17): ziyaret akışlarını destekleyen uygulama — PLAN ONAY BEKLİYOR
Kerem: "yaptığım bu iş ve işlemlere yardımcı olacak destek verecek uygulama istiyorum". Henüz kod yazılmadı.

### A. İlk (yeni) firma/şube ziyareti
1. Yasal atama ve süre: İSG-KATİP sözleşme onayı; tehlike sınıfına göre aylık zorunlu süre.
2. Veri temini: NACE kodu/tehlike sınıfı, güncel SGK hizmet listesi, çalışan görev tanımları.
3. Saha gezisi ve analiz: tüm bölümler, tehlike fotoğrafları; makine, ekipman, kimyasal, çalışma yöntemi.
4. Temel dokümanlar: Risk Değerlendirmesi; ADEP ve tahliye krokileri; Yıllık Çalışma ve Eğitim Planı; Çalışan Temsilcisi ve Destek Elemanı (arama-kurtarma, yangın, ilk yardım) atama yazıları; alt işveren ve ziyaretçi İSG prosedürleri.
5. Temel İSG eğitimleri; KKD zimmet tutanakları; personel İSG dosyaları.
6. İşyeri hekimiyle EK-2 muayene planı; periyodik teknik kontroller (basınçlı kap, kaldırma, topraklama) ve ortam ölçümü takvimi.
7. İlk tespit ve öneriler İSG Onaylı Defteri'ne; işveren/vekiline imza.

### B. Periyodik ziyaret
1. Yetkiliyle görüşme: personel hareketi, iş kazası/ramak kala, ortam değişikliği (makine, proses, tadilat).
2. Yeni giriş: eğitim, KKD zimmeti, özlük evrakı; özel politika gerektiren gruplar için ek belge/önlem. Çıkış: temsilci, destek elemanı, ekip listeleri ve atamalar güncellenir.
3. Kaza/meslek hastalığı şüphesi: yasal bildirim süresi, kök neden analizi; ramak kala kaydı ve önleyici faaliyet.
4. Evrak, sağlık, teknik takip: İSG klasöründe eksikler; EK-2 geçerlilik; periyodik muayene ve ölçüm güncelliği; taşeron/bakım ekibi evrakı (SGK, eğitim, KKD).
5. Önceki uygunsuzlukların yerinde kontrolü ve saha denetimi.
6. 50 ve üzeri çalışanda İSG Kurulu; yeni tespit ve öneriler Onaylı Defter'e.

### Önerilen sıra (onaylanmadı)
- 11: "Ziyaret" ekranı: şube seç → İlk / Periyodik → adım listesi (yapıldı / eksik / gerekmiyor + not); uygulamadaki veriden hatırlatma; eksikler sonraki ziyarete taşınır; ziyaret özeti ve Onaylı Defter taslak metni (Kerem düzenler). Yedeğe dahil edilir (yedek.js; eski uygulamanın yeni anahtarı geri yükleyip yüklemediği kontrol edilmeli).
- 12: Takvim: periyodik teknik kontrol, ölçüm, EK-2 (yalnız tarih; sağlık sonucu/tanı tutulmaz).
- 13: Atama yazıları, KKD zimmeti (Kerem'in kendi şablonlarıyla).
- Sonra: kaza/ramak kala, taşeron evrakı, kurul, fotoğraf (cihaz alanı ve yedek boyutu incelenmeli).
- Yasal süre ve eşikler uygulamaya yazılmadan önce güncel mevzuattan doğrulanacak.
- Elle uygunsuzluk kapatma işi de bekliyor; sırası Kerem'e sorulacak.
- Akkurtlar'da ziyaret kaydı tutulup tutulmayacağı sorulacak (şimdiye kadar yeni uygulamada yalnız görüntüleme).

## Yeni sürüm 11: Ziyaret ekranı (28.11.2026, Kerem onayıyla)
- Kerem'in cevapları: Ziyaret ekranı sıradaki iş; Yapıldı/Eksik/Gerekmiyor + not + eksik taşıma uygun; cihazlar **telefon ve bilgisayar**; Akkurtlar için ziyaret notu tutulabilir (mevcut kayıt/şablon değişmez); Onaylı Defter için belli yazım biçimi **yok**. (Yukarıdaki "plan onay bekliyor" notu bu iş için geçersiz.)
- Yapıldı: `yeni/ziyaret.js`, `#ziyaret`, `#zform/<id>`, ana sayfa ve pano kutuları. İlk ziyaret 20, periyodik 16 iş. Adım kodları kayıtlarda saklanır, değiştirilmemeli. Adımlar Kerem'in akışıdır, mevzuat doğrulaması yapılmadı.
- Kayıt: localStorage `kigu-ziyaret-v1` (yalnız yeni uygulama). Yazdıkça kaydedilir. Silme geri alınabilir (süresiz, aynı kayıtta `silindi`).
- Taşıma: "Eksik" olanlar ve önceden kalıp işaretlenmeyenler yeni ziyarete geçer. Aynı yerde tek tamamlanmamış ziyaret olur. Liste ziyaret açılırken sabitlenir.
- Yedek: `yedek.js` içinde `ziyaret` bölümü; geri yüklemede ziyaretler **birleştirilir** (son değiştirilen kalır). Eski uygulamanın yedeğinde bu bölüm yok ve eski uygulama bu kayda dokunmaz.
- Akkurtlar ziyaret kayıtları raporlara girmez (raporda ziyaret formu verisi hiç yok).
- Uydurma veriyle tarayıcı testi geçti (telefon ve bilgisayar genişliği; firma/personel/Teksen kayıtları değişmedi). Gerçek veri ve gerçek telefonda denenmedi. Test betikleri depoda değil.

### Açık konu: iki cihaz (onay bekliyor)
- Şu an ziyaretleri diğer cihaza geçirmenin tek yolu tam yedek yüklemek; bu, firma/personel/Teksen kayıtlarını da yedektekiyle değiştirir.
- Firma kimlikleri cihazlarda ayrı ayrı oluşturulduysa farklıdır; aktarılan ziyaret listede görünür ama oradaki firmaya bağlanmaz (hatırlatma ve eksik taşıma çalışmaz).
- Öneri (sürüm 12): "Yalnız ziyaretleri aktar" (dışa/içe), birleştirmeli; firma eşleştirme SGK sicil no ile, gerekirse ad+şube ile ve onaylatarak.

## İki cihaz: kendiliğinden eşitleme isteği (28.11.2026, 08.28) — ONAY BEKLİYOR, kod yazılmadı
Kerem: "ikisi de aynı olmalı, ayrıca iş yükü olmamalı". Elle dosya aktarma önerisi (sürüm 12) bu yüzden geçersiz. Aktarım iki yönlü olacak.
- Öneri: ayrı, **gizli (private)** bir GitHub deposu; veri cihazda parola ile şifrelenip yüklenir. Her cihazda bir kez erişim anahtarı (yalnız o depo, içerik oku/yaz) + parola; sonrası kendiliğinden. İnternet yoksa sonra eşitlenir. Herkese açık benim-sitem deposuna veri yazılmaz.
- Aşama 1: yalnız ziyaretler (firma eşleştirme SGK no ile; emin olunmayan sorulur). Aşama 2: firma/şube ve personel (silme ve çakışma kuralları ayrıca planlanacak; eski uygulamadaki değişiklikler dahil). Teksen verisi ayrıca değerlendirilecek.
- Riskler: veri yurt dışı sunucuya gider (KVKK yurt dışı aktarım; şifreleme hukuki yükümlülüğü kaldırır diye söylenemez, uzmana/OSGB'ye sorulmalı). Parola unutulursa buluttaki kopya açılamaz. Anahtar cihazda saklanır; aynı github.io adresindeki sayfalar aynı depolamayı görür. Git geçmişi eski şifreli sürümleri tutar. TC alanı eşitlemeye alınmamalı.
- Akkurtlar eşitlemeye girip girmeyeceği sorulacak.
- Cevapsız: Kerem iki cihazda kullanmaya başladı mı; bilgisayardaki kayıtlar telefon yedeğinden mi, ayrı mı oluştu?

## Yeni sürüm 12: ziyaret eşitleme, 1. aşama (28.11.2026, Kerem onayıyla)
(Yukarıdaki "Açık konu: iki cihaz" ve "ONAY BEKLİYOR" eşitleme notları bu iş için geçersiz.)
- Kerem'in cevapları: eşitleme onaylı, **gerçek veriyle**; "KVKK bilgilendirmesi mevcut personelde"; Akkurtlar ziyaretleri eşitlensin; bilgisayar kayıtları "yedekle diye hatırlıyorum" (kesin değil); denemeyi en sonda Kerem yapacak.
- KVKK: yurt dışına aktarım dayanağı (m.9) doğrulanmadı / hukuki görüş alınmadı. Aydınlatmanın tek başına yeterli sayılacağı söylenmemeli.
- Yapıldı: `yeni/esitle.js`, `#esitle` (Ayarlar → İki cihaz eşitleme). Gizli GitHub deposunda `ziyaretler.sifreli.json`; PBKDF2-SHA256 600.000 + AES-GCM. Parola saklanmaz; erişim anahtarı ve dışa çıkarılamayan şifre anahtarı IndexedDB `kigu-esit`; yedeğe girmez. Depo herkese açıksa veya `benim-sitem` ise gönderilmez.
- Eşitleme zamanı: açılışta, yazdıktan ~10 sn sonra, sekmeye dönünce/ayrılınca, internet gelince, açıkken 2 dakikada bir. Uygulama kapalıyken çalışmaz.
- Birleştirme alan alan (üç yönlü). İki cihaz aynı yazıyı değiştirirse ikisi de tutulur ("[Diğer cihazda yazılan]:"). Aynı işin Yapıldı/Eksik seçimi iki cihazda farklıysa son değiştirilen kayıt kazanır. İki cihazda internetsiz ayrı ayrı açılan iki ziyaret ikisi de kalır.
- Firma eşleştirme: aynı kimlik → SGK sicil no → firma adı + şube (tek aday); emin değilse ziyaret formunda kullanıcı seçer. Firma/personel/Teksen kayıtları yazılmaz.
- Uydurma veri + taklit GitHub ile iki cihaz tarayıcı testi geçti. **Gerçek GitHub, gerçek veri ve gerçek telefonda denenmedi.** Test betikleri depoda değil.
- Not: eski uygulama bazı işlerde dış kaynaktan (jsdelivr, cdnjs) kütüphane yüklüyor; aynı adresteki kod cihaz kayıtlarına erişebilir. Anahtar yalnız eşitleme deposuna izinli olmalı.
- Kerem'den erişim anahtarı veya parola **sohbette istenmez**.

### Bekleyenler
- Kerem: gizli depo + erişim anahtarı + iki cihazda kurulum. Sonra sürüm 10, 11, 12 denemesi.
- TC kimlik no: Kerem "tc kuralı olmasın. kişi izin vermedikçe yazmıyorum" dedi. Eski "TC gösterilmez/istenmez" kuralı kalkıyor; öneri: personel ekle/düzenle ekranına isteğe bağlı, boş TC alanı (raporlara girmez). Kapsam onayı bekliyor, kod yazılmadı.
- Eşitleme 2. aşama (firma/şube, personel) ayrıca planlanacak. D (Teksen) beklemede. Elle uygunsuzluk kapatma bekliyor.

## 28.11.2026 öğleden sonra: kurulum ve çalışma şekli
- Kerem iki cihazda eşitlemeyi kurdu ("eşitlendi" / "telefon eşitlendi"). Gerçek cihazlar arasında kayıt geçişi **denenmedi**.
- Kerem'in çalışma şekli: ziyarette veriyi **önce Teksen'e** girer, sonra bu uygulamaya alır; Teksen'e girmeden burada işlem yapmaz. Genelde **bilgisayardan** alır. Teksen sayfası hâlâ çalışmıyor (hafta sonu).
- Ziyaret ekranı kalsın.

## Yeni sürüm 13: isteğe bağlı TC (28.11.2026, Kerem onayıyla)
- Eski "TC gösterilmez/istenmez" kuralı değişti. Tekli ekleme, düzenleme ve toplu eklemede "Ekle / Ekleme", varsayılan **Ekleme**. Toplu eklemede satır bazında boşaltılabilir.
- Numara listelerde, kişi penceresinde, aramada, raporlarda gösterilmez. Düzenlemede eski numara gösterilmez; değiştirme ve silme seçeneği var. Yalnız 11 rakam ve ilk hane 0 değil kontrolü (doğrulama algoritması yok). Zaten kayıtlı kişinin numarası toplu eklemeyle değişmez.
- TC yedek dosyasına girer; ziyaret eşitlemesine girmez (personel eşitlenmiyor).
- Uydurma veriyle tarayıcı testi geçti (eşitleme testi de yeniden geçti). Gerçek veri ve telefonda denenmedi.

## Teksen eşitlemesi: inceleme ve plan (28.11.2026) — PLAN ONAY BEKLİYOR, kod yazılmadı
Kerem: "sayfa çalışmıyor, yine de incele".
### Bulgular
- Veri: IndexedDB `teksen-takip`: firms/docs (anahtar sicil), hizmet/uyg (id), meta (`son`, `gunluk`, `link:`, `plan:`, `plannames`). Kayıtlarda yalnız gün tarihi var (firms/docs `guncelleme`, uyg `sonGorulme`); `meta son.t` tam saat. Tek başına kayıt bazlı "yenisi kazanır" yeterli değil.
- Eski uygulama silmeleri (delRecs, clearAll) iz bırakmaz: düz birleştirme silineni geri getirir.
- `link:` içindeki fid cihaza özgü olabilir; ziyaretteki gibi SGK no / ad ile çevrilmeli. Elle eklenen firma/şube ve personel eşitlenmediği için karşı cihazda olmayabilir.
- Boyut: uydurma veriyle 3–13 MB ham, gzip ile 0,3–1,3 MB (gerçek ölçüm yok). Sıkıştır, sonra şifrele. GitHub dosya sınırı 100 MB; geçmiş her gönderimde büyür.
- Teksen sitesi gerekmeden, cihazda kayıtlı veriyle denenebilir.
### Önerilen plan
1. Aynı gizli depo ve parola, ayrı dosya. Sürüm numarası: her cihaz son eşitlediği sürümü saklar.
2. Yalnız karşı taraf değiştiyse kopyası aynen alınır (silmeler dahil); yalnız bu cihaz değiştiyse gönderilir.
3. İkisi de değiştiyse kendiliğinden yazılmaz/silinmez; kullanıcıya sorulur (birleştir: silme yok, yeni tarihli kalır).
4. İlk bağlantıda ana cihaz sorulur (öneri: bilgisayar); diğerinde önce yedek.
5. Üzerine yazmadan önce önceki kopya cihazda saklanır (geri al). Gelen veri belirgin azsa onay istenir.
6. Eski uygulamada yapılan alma/silme de, yeni uygulama açılınca fark edilip gönderilir.
7. Test: uydurma veri + taklit GitHub; sonra Kerem'in gerçek verisi.
### Cevap bekleyen
Ana cihaz; Akkurtlar Teksen kayıtları; kayıtlı irtibat bilgisi; plan onayı.

## Yeni sürüm 14: Teksen eşitlemesi (28.11.2026 akşam, Kerem onayıyla)
(Yukarıdaki "Teksen eşitlemesi: PLAN ONAY BEKLİYOR" ve "Cevap bekleyen" notları geçersiz.)
- Kerem'in cevapları: plan onaylı ("sen eşitlemeyi yap"); ana cihaz **bilgisayar**; Akkurtlar Teksen kayıtları **kopyalansın**; kayıtlı irtibat bilgisi şifreli kopyaya **girsin**; telefonda bilgisayarda olmayan Teksen verisi **yok**. Teksen sayfası hâlâ çalışmıyor.
- Kerem'in beyanı (KVKK): İSG hizmeti alınırken/verilirken firmalara personel verilerinin ne için kullanılacağı söylenmiş; KVKK bilgilendirmesi var; hizmet için gereken izin alınmış. Asistan bunu ve yurt dışına aktarım dayanağını (m.9) doğrulamadı; hukuki görüş değildir.
- Yapıldı: `yeni/teksen-esit.js` (yeni), `yeni/esitle.js`, `yeni/uygulama.js`. Aynı gizli depo ve parola, ayrı dosya `teksen.sifreli.json` (gzip + AES-GCM). Teksen sitesine bağlanmaz.
- Her cihazda bir kez Ayarlar → İki cihaz eşitleme → "Teksen verisi eşitleme" altında cihaz seçilir (önce bilgisayar = ana cihaz). Seçilmeden Teksen verisi gönderilmez.
- "Sürüm" olarak içerik özeti + dosya sha saklanır. Yalnız karşı taraf değiştiyse aynen alınır; yalnız bu cihaz değiştiyse gönderilir. İkisi de değiştiyse sorulur (birleştir). Veri belirgin azaldıysa (bir tür boşaldı ya da en az 3 kayıt ve %10'dan fazla) veya son alım tarihi eskiye döndüyse sorulur (planda yalnız gelen veri vardı; gönderimde de sorulur).
- İkinci cihazda kendi Teksen verisi varsa ilk alımdan önce yedek indirme şart; boşsa doğrudan alır. Tek adımlık "Önceki kopyayı geri al"; geri alınca kullanıcı seçene kadar eşitleme bekler. Eşitleme kapatılsa da bu kopya cihazda kalır.
- Teksen hizmet kayıtları olduğu gibi taşınır; içlerinde eğitime katılan adları ve varsa kazazede bilgisi olabilir.
- Elle kurulan Teksen–firma bağı SGK no / ad ile çevrilir; eşleşemezse kayıt SGK ile eşleşir ya da otomatik kayıt Teksen adından firma açabilir. Elle eklenen firma/şube ve personel hâlâ eşitlenmiyor.
- Bağımsız kod incelemesi yapıldı; geri alma kopyası, geçersiz kurulumda gönderim, çevrimdışı onay ve geri alma sorusu düzeltildi.
- Uydurma veri + taklit GitHub ile iki cihaz tarayıcı testi geçti (41 kontrol, ~2 MB şifreli dosya). **Gerçek GitHub, gerçek veri ve gerçek telefonda denenmedi.** Test betikleri depoda değil.
- Sıradaki: Kerem'in gerçek cihaz denemesi (önce yedek, sonra bilgisayarda "ana cihaz", sonra telefonda "ikinci cihaz"). Bekleyenler: ziyaret kaydı geçiş denemesi, D (gerçek Teksen alımı), personel/firma eşitlemesi (ayrı plan), elle uygunsuzluk kapatma.

## 28.11.2026 gece: deneme sonucu, onaylı sıra, KVKK durumu
### Gerçek cihaz denemesi (Kerem'in bildirdiği)
- Telefon ve bilgisayarda sürüm 14 görünüyor; 19:26–19:28 arasında eşitlendi. Karşılaştırılan: rakamlar, sürüm no, eşitleme saati ("fark yok").
- Sonra: deneme-telefon ve deneme-PC ziyaret kayıtları **eşitlenmemiş**. Gerçek cihazlar arasında kayıt geçişi doğrulanmadı. Nedeni henüz bilinmiyor.
- Teksen eşitlemesinde cihaz seçimi (ana / ikinci) yapılıp yapılmadığı teyit edilmedi. Teksen verisinin gerçek geçişi doğrulanmadı.
### Asistanın incelemesi (uygulama kodu değiştirilmedi)
- Uydurma veri + taklit GitHub, sürüm 14: ziyaret notu PC→telefon ve telefon→PC geçti.
- Açık ziyaret formunda imleç yazı kutusundayken o ziyarete gelen değişiklik bekliyor; alt satırda eski saat kalıyor, açıklama yalnız eşitleme sayfasında. İmleç çıkınca geliyor. Gerçek sorunun nedeni olduğu gösterilmedi.
- Kontrol edilecek: iki cihazda eşitleme sayfasındaki "Depo:" adı aynı mı; durum satırında hata var mı; gönderen cihazda yazıdan sonra eşitlendi mi.

### Onaylı sıra
1 ziyaret geçiş denemesi; 2 sürüm 15 Evrak (yalnız görüntüleme: firma/şube seç, kayıtlı Teksen belge bilgileri, durum, son tarih, süzgeç); 3 bilgisayarda sol menü ve geniş sayfa (telefon düzeni kalır); 4 firma uyum karnesi; 5 ziyaret programı ve periyodik kontrol takvimi; 6 personel/firma eşitlemesi (ayrı plan); 7 eğitim, planlar, tutanaklar, iş kazası, DÖF; 8 atama yazıları ve tahliyede refakat; 9 Akkurtlar RD/sertifika; 10 KVKK soruları ve çözüm.
- Sürüm 15'i kodlamaya başlamak için ayrıca sorulan soru (yap ve yükle) net cevaplanmadı; başlamadan sor.
- Koton belgeleri henüz yok; Kerem haber verecek. (Rapor bitişi: Aralık sonu.)
- D (gerçek Teksen alımı) beklemede.

### Ekran görüntüleri
- 150 görüntü İSG Pratik adlı başka bir programdan. Yalnız düzen ve eksik tespiti için; tasarım, metin, afiş, şablon, risk listesi ve arşiv dosyaları kopyalanmaz. Görüntüler depoya eklenmedi.

## KVKK: SON DURUM ve HATIRLATMA (sorular uygulama bitince; KAPANMADI)
- Kerem'in kararı: KVKK soruları en sona bırakıldı. Eşitleme açık kalacak.
- Kerem'in isteği: KVKK gerektiren veriler için hatırlatma tutulsun; personelden veya imza yetkilisinden ayrıca imzalı evrak/onay istenecek. Henüz metin hazırlanmadı, onay alınmadı.
- Asistan uyarısı: ertelemek yükümlülükleri ertelemez. İmza yetkilisinin imzası, personelin kendi açık rızasının yerine geçer sayılmamalı. İmzalı onayın tek başına yurt dışı aktarımı (m.9) çözdüğü söylenemez. Hukuki görüş alınmadı.
- Hatırlatma listesi:
  1. Engelli bilgisi (tür, oran) ve gebelik: sağlık verisi. Netleşmeden gerçek bilgi girilmemesi önerildi. Tanı/rapor tutulmayacak.
  2. TC kimlik no (isteğe bağlı alan; yedeğe girer).
  3. Teksen eşitlemesi: irtibat, hizmet kayıtlarındaki kişi ve varsa kazazede bilgisi, Akkurtlar; yurt dışı sunucuya şifreli gider.
  4. Ziyaret notları eşitlenir: nota ad soyad veya sağlık bilgisi yazılmaması önerilir.
  5. Yedek dosyaları kişisel veri içerir.
  6. Personel eşitlemesi (sıra 6) başlamadan KVKK durumu yeniden hatırlatılacak.
- Refakat taslağı (kodlanmadı): gerekçe (engelli/gebe/yaşlı/diğer), gereken yardım (yürüme/görme/işitme/anlama/diğer), engel türü ve oranı, gebelikte takip bitiş tarihi, refakatçi ve yedeği. Yönetmelik refakat tedbiri istiyor; incelenen metinde oran şartı görülmedi.

## Yeni sürüm 15 (29.11.2026 gece)
- Kerem'in cevapları: iki cihazda "Depo:" adı aynı; bilgisayar ana, telefon ikinci cihaz seçildi; uyarı konusunda ve dosya arşivinde karar asistana bırakıldı; KVKK hatırlatması uygulama içinde de olsun. Sürüm 15 sorusuna "hâlâ sürüm 14 gözüküyor" dedi; yap ve yükle olarak yorumlandı.
- Yapıldı: `yeni/evrak.js`, `#evrak` (yalnız görüntüleme; 7 belge türü, firma/şube/tür seçimi, durum süzgeci, arama, ayrıntı penceresi; pasif/arşiv listelenmez; kural `hesap.js` docEval).
- Yapıldı: imleç yazı kutusundayken gelen not beklerse ekranın altında uyarı; imleç çıkınca hemen eşitler.
- Yapıldı: Ana sayfa ve Ayarlar'da "KVKK hatırlatması" (yalnız bilgi). KVKK listesi değişirse uygulamadaki metin de güncellenmeli.
- Uydurma veriyle tarayıcı testi geçti (1300 ve 375 px; kayıtlar değişmedi; iki cihaz ziyaret notu ve bekleyen not uyarısı taklit GitHub ile). Teksen eşitleme testi yeniden çalıştırılmadı (kodu değişmedi). Gerçek cihaz ve gerçek veriyle denenmedi.
- Açık: gerçek cihazlarda ziyaret notu geçmedi; nedeni bilinmiyor. Sürüm 15 ile, "Şimdi eşitle" sırasıyla yeniden denenecek (önce yazan cihaz, sonra diğeri).
- Sıra eki: "Dosya arşivi" (yalnız Kerem'in kendi veya kullanma izni olan belgeleri; herkese açık depoya dosya konmaz). Evrak'tan sonraki bir iş; yeri öneri olarak sol menüden sonra, saklama yeri ayrıca planlanacak.
- Not: benim-sitem herkese açık; bu devir notu (KVKK durumu dahil) herkesçe okunabilir. Gizli depoya taşınması Kerem'e soruldu.
- Sıradaki: bilgisayarda sol menü ve geniş sayfa (önce plan, onay).

## Yeni sohbete devir (29.11.2026, 00.35) — buradan devam et
(Yukarıdaki "Sıradaki: sol menü" satırı yerine bu bölüm geçerli.)
### Durum
- `/yeni/` sürüm 15, eski uygulama v235. Kerem: iki cihazda 15 görünüyor; Evrak durum ve tarihleri doğru.
- **Açık sorun:** gerçek cihazlar arasında ziyaret notu geçmiyor. Depo adı aynı; bilgisayar ana, telefon ikinci cihaz. Nedeni bilinmiyor. Taklit GitHub + uydurma veride iki yön de geçiyor.
- Cevapsız: (a) ana "Ziyaret" listesinde diğer cihazın ziyareti ayrı satır olarak var mı; (b) iki cihazda en alttaki "Ziyaret eşitleme: …" satırı aynen ne yazıyor.
### Kararlar (Kerem "sen karar ver" dedi)
1. Sürüm 16: eşitleme sayfasına "Eşitleme denetimi" (yalnız görüntüleme): bu cihazdaki ziyaret sayısı, depodan okunan sayı, son okuma ve gönderme saati, dosya ve şifreleme kurulumunu karşılaştırmaya yarayan kısa kodlar, hata veya yarıda kalan adım. Firma adı, not içeriği, parola, anahtar gösterilmez. Testten geçince yüklenir. Önce (a) ve (b) sorulur; cevap (a) "var" ise sorun buna göre yeniden değerlendirilir.
2. İncelenecek olasılık (doğrulanmadı): `esitle.js` istek() için zaman aşımı yok; takılan bir istek sonraki eşitlemeleri bekletebilir.
3. Bulunan sorun düzeltilir. Sonra sol menü (plan Kerem'e anlatıldı).
### Sol menü planı
- Geniş ekranda solda sabit menü: Günlük (Ana sayfa, Bugün, Ziyaret); Kayıtlar (Firmalar, Personel, Evrak); İşlemler (Teksen verisi al, Raporlar); Sistem (İki cihaz eşitleme, Ayarlar ve yedek, KVKK hatırlatması).
- Seçili sayfa belirgin; eşitleme sorunu/onay bekleyen işte uyarı. Listeler genişler, formlar okunur genişlikte kalır. Telefon ve dar ekran değişmez. Hazır olmayan bölüm menüye girmez. Kayıtlar değişmez. Test: telefon, dar, farklı bilgisayar genişlikleri, yazdırma.
### Bekleyenler
- Devir notunu gizli depoya taşıma: Kerem "daha sonra" dedi (benim-sitem herkese açık; eski metin geçmişte kalır).
- Koton belgeleri (Kerem haber verecek; rapor bitişi Aralık sonu). D: gerçek Teksen alımı. KVKK: yukarıdaki listede, en sonda.
- Test betikleri depoda değil; yeni sohbette yeniden yazılır (Playwright, adres https://test.local, api.github.com taklidi).

## Yeni sürüm 16: Eşitleme denetimi (29.11.2026 gece)
(Yukarıdaki "Açık sorun" ve "Cevapsız (a)/(b)" satırlarının güncel hali budur.)
- Sürüm 16 öncesi, gerçek cihazlarda sürüm 15 ile denendi (Kerem'in bildirdiği): iki cihazda da 2 deneme ziyareti var ve notlar iki cihazda görünüyor. Bir ara bilgisayarda 2, telefonda 1 ziyaret vardı; sonra telefonda da 2 oldu.
- İlk denemelerde notun neden geçmediği **bilinmiyor**; şu an tekrarlamıyor. Deneme firmalarında SGK no boştu; koda göre bu aktarımı engellemez (yalnız firmaya bağlamayı etkiler).
- Yapıldı: `yeni/esitle.js` içinde, eşitleme sayfasında "Eşitleme denetimi": cihazdaki ve depodan okunan ziyaret sayısı, son okuma/gönderme saati, dosya kodu, şifreleme kurulum kodu (tuz özeti), şu anki adım ve süresi (60 sn üstü uyarı), bu açılışta son deneme ve hata. Uygulama kapanırsa yarıda kalan adım saklanmaz.
- Uydurma veri + taklit GitHub, iki cihaz tarayıcı testi 18/18 geçti. Teksen cihaz seçimi yapılmış halde ve "imleç yazı kutusunda, bekletildi" satırı denenmedi (Teksen eşitleme kodu değişmedi). Gerçek cihazda sürüm 16 henüz görülmedi. Betikler depoda değil.
- Sıradaki: sorun tekrarlarsa denetim bilgisine bakılır. `esitle.js` istek() için zaman aşımı hâlâ yok (sorunun nedeni olduğu gösterilmedi; Kerem'e sorulacak). Sonra bilgisayar için sol menü.

## Yeni sürüm 17: eşitlemede 60 sn süre sınırı (29.11.2026 sabah, Kerem onayıyla)
- Kerem sürüm 16'yı iki cihazda gördü; dosya kodu ve şifreleme kurulum kodu aynı.
- Yapıldı: `esitle.js` istek() — her GitHub isteği (cevabın tamamı dahil) 60 sn sonra bırakılır, hata yazılır, sonraki turda yeniden denenir. Teksen eşitlemesi de aynı yolu kullanır.
- Uydurma veri + taklit GitHub testi 23/23 geçti (takılan okuma, cevapsız yazma sonrası kayıp/çift kayıt yok, Teksen verisinin ikinci cihaza geçişi). Yavaş bağlantıda büyük dosya denenmedi: aktarım 60 sn'den uzun sürerse her denemede kesilir; böyle bir hata görülürse süre artırılmalı. Gerçek cihazda henüz görülmedi.
- **Açık / netleşecek:** Kerem: "hala deneme telefon, telefonda, deneme pc ise pc de". Firmalar listesi mi, ziyaretler mi kastedildiği soruldu. Elle eklenen firmaların geçmemesi mevcut tasarım (personel/firma eşitlemesi sıra 6, ayrı plan, önce KVKK hatırlatması).
- Kerem onayı: sürüm 17'den sonra yeni sohbete geçilecek, sol menüye orada başlanacak.

## Yeni sohbete devir (29.11.2026, sabah, sürüm 17 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümünün yerine geçer; Sol menü planı ve KVKK hatırlatma listesi yukarıda aynen geçerli.)
- Durum: `/yeni/` sürüm 17 yüklendi (6d22958), eski uygulama v235. Sürüm 17'nin yayında göründüğü henüz doğrulanmadı.
- Eşitleme: Kerem'in sürüm 15-16 denemesinde iki cihazda 2 ziyaret ve notlar görüldü; dosya ve kurulum kodu aynıydı. İlk başarısızlığın nedeni bilinmiyor.
- Önce sorulacak: (1) sürüm 17 iki cihazda görünüyor mu; (2) "hala deneme telefon telefonda, deneme pc pc de" sözü Firmalar listesi için mi, Ziyaret listesi için mi. Firmalar ise beklenen durum (elle eklenen firmalar eşitlenmiyor). Ziyaretler ise iki cihazın "Eşitleme denetimi" görüntüsü istenecek.
- Sıradaki: bilgisayarda sol menü ve geniş sayfa (plan yukarıda). Başlamadan planı anlatıp onay al.
- Testler depoda değil; yeniden yazılırken not: cihaz seçimi `confirm` açar (testte dialog kabul edilmeli).
- Sohbet kuralları ve "Yeni sohbet kuralı (Kerem)" geçerli.

## Yeni sürüm 18: bilgisayarda sol menü ve geniş sayfa (29.11.2026 sabah, Kerem onayıyla)
- Kerem: sürüm 17 görünüyor; "deneme telefon / deneme PC" sözü **Firmalar** içindi (beklenen durum: elle eklenen firmalar eşitlenmiyor). Sol menü planı ve yükleme onaylandı. (Aşağıdaki/üstteki "önce sorulacak" maddeleri kapandı.)
- Yapıldı: `yeni/index.html` içinde #yanmenu ve yalnız ekranda 1000 px üstü kurallar; `uygulama.js` seçili sayfa + menuUyari(); `esitle.js` durumCiz menü işaretini günceller. Geniş ekranda üst sekmeler gizli. Ziyaret formu, Raporlar, Eşitleme sayfaları 760 px.
- Uydurma veriyle tarayıcı testi 639/639 (360–2560 px, yazdırma; 375 ve 999 px sürüm 17 ile yerleşim aynı). Teksen verisi yüklü haliyle geniş ekran ve gerçek cihaz **denenmedi**. Betikler depoda değil; test verisinde isg-firms-v1 biçimi {"list":[...]}.
- Kalan sıra (onaylı): 4 firma uyum karnesi; 5 ziyaret programı ve periyodik kontrol takvimi; 6 personel/firma eşitlemesi (ayrı plan, önce KVKK hatırlatması); 7 eğitim, planlar, tutanaklar, iş kazası, DÖF; 8 atama yazıları ve tahliyede refakat; 9 Akkurtlar RD/sertifika; 10 KVKK soruları ve çözüm. Sırası belirsiz: dosya arşivi, elle uygunsuzluk kapatma. Dış bağımlı: D (gerçek Teksen alımı), Koton raporu (bitiş Aralık sonu).
- Kerem bitiş ve devreye alma zamanını sordu; kesin tarih verilmedi. Öneri (onaylanmadı): Koton belgeleri gelince öne al; gerçek veriyle kontrol sonrası günlük kullanıma geç; 6 ve gerçek kişi verisi gerektiren işlerden önce KVKK'yi öne çekmeyi değerlendir.

## Yeni sohbete devir (29.11.2026, sürüm 18 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümünün yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli.)
- Durum: `/yeni/` sürüm 18, eski uygulama v235.
- Önce sorulacak: sürüm 18 bilgisayarda sol menüyle, telefonda eski düzenle görünüyor mu; sıralama/takvim önerisine cevap.
- Sıradaki: 4 firma uyum karnesi (önce inceleme ve plan, onay).
- Sohbet kuralları ve "Yeni sohbet kuralı (Kerem)" geçerli.

## Yeni sohbete devir (29.11.2026, 07.42) — buradan devam et
(Önceki "buradan devam et" bölümlerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli.)
### Kerem'in cevapları
- Sürüm 18 bilgisayarda sol menüyle, telefonda eski düzenle görünüyor ("evet").
- Onaylı iş sırası aynı kalsın ("evet"). KVKK **sona** kalsın (6. işten önceye alınmayacak; 6'ya başlarken KVKK durumu yine hatırlatılacak).
### Yeni istek: rapor
- Kerem: "raporda her kombinasyon olsun, eksik evrak, zamanı gelen vs, firma firma, şube şube, karışık, tarihli vs".
- Kod yazılmadı, `yeni/rapor.js` bu istek için henüz incelenmedi. Mevcut rapor (sürüm 10 notu): veri türü, firma/şube seçimi, dönem, belge durumu. Önce mevcutla istek karşılaştırılacak, plan ve onay.
- Sıradaki iş 4 (firma uyum karnesi) mi, rapor mu önce: sorulacak.
### Yeni soru: dosya kütüphanesi
- Kerem bilgisayarında bir klasör oluşturulup asistanın görmesini, her seferinde dosya yüklememeyi istiyor.
- Verilen cevap: mevcut ücretsiz planda asistan bilgisayardaki dosyalara bağlanamaz (ücretli planda var). Seçenek: ayrı **gizli** GitHub deposu (kütüphane); asistanın erişebildiği denenmeli. Yalnız kişisel veri içermeyen, Kerem'in kendi veya kullanma izni olan belgeler (boş şablon vb.). Yedek, personel listesi, sağlık belgesi, imzalı evrak konmaz. Herkese açık benim-sitem'e dosya konmaz. Henüz onaylanmadı, depo açılmadı.

### Ek (29.11.2026, 07.47) — son cevaplar; yukarıdaki "sorulacak" maddelerinin güncel hali
- Sıra: "sen karar ver" → **önce rapor** (önce karşılaştırma, plan, onay), sonra 4 firma uyum karnesi.
- Dosya kütüphanesi: "**deneyelim**". Gizli depo henüz açılmadı.
- Konacaklar: İSG evrak örnekleri, talimatlar, raporlar, formlar vb. Kerem: "kontrol ettikten sonra uygunluğu verirsin".
- **Cevaplanacak soru:** Çok yer kaplar mı, uygulamayı ağırlaştırır mı, başka olumsuzluğu olur mu?
  - Cevap için bilgi: ayrı depo uygulamaya yüklenmez, uygulamayı ağırlaştırmaz (uygulamaya bağlanmadığı sürece). GitHub sınırı: tarayıcıdan dosya başına 25 MiB ve bir seferde 100 dosya; git ile 50 MiB üstü uyarı, 100 MiB üstü engel (docs.github.com, 29.11.2026'da bakıldı).
  - Riskler: dolu raporlarda ad, imza, sağlık bilgisi olabilir (yüklenmeden Kerem ayıklamalı; yüklenen dosya silinse de geçmişte kalır); yalnız kendi veya izinli belgeler; eşitleme deposundan ayrı tutulmalı; asistan her sohbette yalnız gereken dosyayı okumalı (büyük okuma mesaj sınırını tüketir); taranmış ve eski biçimli dosyalar zor okunabilir. Uygunluk incelemesi hukuki onay değildir; güncel mevzuat ayrıca doğrulanır.

## Yeni sürüm 19: rapor süzgeçleri, zamanı gelenler, seçmeli ad (29.11.2026, Kerem onayıyla)
- Kerem'in cevapları: iki aşamalı rapor planı uygun; sürüm 19 testten geçerse yüklensin; firma adı, ad soyad dahil ne varsa **seçilebilsin**; Akkurtlar rapor dışında kalsın; kütüphaneye her dosya türü konacak.
- Yapıldı (`yeni/rapor.js`): "Zamanı gelenler" (belge, ziyaret, Teksen eğitim kaydı, kişi eğitimi, uygunsuzluk termini, görevlendirme eksiği; yalnız gecikenler / 7, 30, 60, 90 gün / tarihe kadar); belge durumu ve türü, uygunsuzluk durumu ve önemi, il, tehlike sınıfı süzgeci; firmayı tüm şubeleriyle seçme; bu ay / geçen ay; kişi listesi bölümü.
- Kişi adları ayrı kutu, kapalı başlar (kişi listesi, kişi eğitimleri, Teksen katılımcıları, ekipte adı geçenler). Seçilmezse yalnız sayı. TC, kazazede alanları, Akkurtlar rapora girmez. Teksen kaydı olmayan yerlerin kişileri girmez, sayısı yazılır. Uygunsuzluk metnine elle yazılan adlar ayıklanamaz.
- Ekip adları, eski uygulamadaki rol anahtarı yöntemiyle okunur; gerçek Teksen verisinde hangi alanların geldiği **doğrulanmadı**.
- `rapor.js` içinde `sonrakiTarih` ve `kisiVade`, `hesap.js` / `personel.js` kurallarına bağlıdır; biri değişirse diğeri de değişmeli. `hesap.js` değişmedi. Tarihler uygulama kuralıdır, mevzuat doğrulaması yapılmadı.
- KVKK hatırlatmasına (uygulama içi dahil) "Raporlar" maddesi eklendi. KVKK listesine ek: 7. Kişi adlı raporlar kişisel veri içerir.
- Uydurma veriyle tarayıcı testi 74/74 geçti (1300 ve 375 px; eski seçimlerde rapor tabloları sürüm 18 ile aynı; kayıtlar değişmedi). Excel ve Word LibreOffice'te açıldı. Gerçek veri, gerçek telefon, telefonda PDF kaydetme denenmedi. Betikler depoda değil.
- Sıradaki: sürüm 20 (firma firma / şube şube / karışık diziliş, her biri yeni sayfada, firmaya ayrı dosya, tek tıkla hazır raporlar; sütun / alan seçimi, firma adı dahil, bu aşamada ele alınacak). Sonra 4 firma uyum karnesi.
- Dosya kütüphanesi: açma adımları Kerem'e anlatıldı (önerilen ad `isg-kutuphane`, Private). Depo henüz açılmadı.

## Yeni sohbete devir (29.11.2026, sürüm 19 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli; sürüm 19 bölümündeki 7. madde eklenir.)
- Durum: `/yeni/` sürüm 19 yüklendi (f39d473), eski uygulama v235. Yayında göründüğü ve gerçek veriyle sonucu **henüz doğrulanmadı**.
- Önce sorulacak: (1) sürüm 19 görünüyor mu, raporda sorun var mı; (2) sürüm 20 planı ve yükleme onayı; (3) TC kimlik no rapor dışında kalsın mı ("ne varsa seçilebilsin" dedi; eski kural "raporlarda gösterilmez" olduğu için eklenmedi, netleşmedi).
- Sıradaki: sürüm 20 (ayrıntı sürüm 19 bölümünde), sonra 4 firma uyum karnesi. KVKK en sonda.
- Dosya kütüphanesi: Kerem depoyu açınca erişim denenecek; her dosya türü konacak (Word, Excel, PDF, taranmış, fotoğraf). Kişisel bilgi içeren dosya konmaz.
- Testler depoda değil. Yöntem: Playwright, https://test.local, `service_workers='block'`, sabit saat; uydurma veride localStorage `isg-firms-v1` {"list":[...]}, `isg-evrakp-v1`, IndexedDB `teksen-takip`; yeni rapor eski seçimlerde önceki sürümle karşılaştırılır.
- Sohbet kuralları ve "Yeni sohbet kuralı (Kerem)" geçerli.

## Yeni sürüm 20: rapor dizilişi, ayrı dosyalar, hazır raporlar, sütun seçimi (29.11.2026 öğleden sonra)
- Kerem "kontrol etme imkanım şuan yok, sen karar ver, devam et" dedi. Asistanın kararları: sürüm 20 yapılsın, testten geçerse yüklensin; TC rapor dışında kalsın; kütüphane deposuna bakılsın. Sürüm 19 Kerem'in cihazında **doğrulanmadı**.
- Yapıldı (`yeni/rapor.js`): D bölümü diziliş (karışık / firma firma / şube şube, her biri yeni sayfada; Excel'de ayrı sekme); her firmaya ayrı Excel/Word dosyası (zip; bu seçimde PDF kapalı); 5 hazır rapor (kişi adı ve irtibat kapanır, firma seçimi korunur); E bölümü sütun seçimi (Firma ve Şube tüm tablolarda; diğerleri tablo tablo). Gizlenen sütunun verisi dosyaya yazılmaz; firma gizlenince başlık ve dosya adında da yazılmaz. "Ad soyad" sütunu listede yoktur; adları yalnız "Kişi adları" kutusu belirler.
- Ayrı dosyalar her firma için baştan hazırlanır; tüm listeye ait notlar (seçilmeyen kayıt sayısı, rapora alınmayan kişi sayısı, pasif sayısı, kısmi alma ayrıntısı) bu dosyalara yazılmaz. Elle yazılmış uygunsuzluk metnindeki başka adlar ayıklanamaz. Uygulamada tek firmaya elle bağlanan farklı unvanlı kayıtlar aynı dosyaya girer.
- Firma adı gizlense de şube adı, adres, SGK no ve serbest metin firmayı belli edebilir (ekranda uyarı var).
- Bilinen sınır: gruplu Excel sayfaları kâğıda basılırsa yazı küçük çıkar.
- Uydurma veriyle tarayıcı testi 269/269 geçti (sürüm 19 ile karışık diziliş tabloları ve notları aynı; parça toplamları genel özetle aynı; ayrı dosyalarda başka firma verisi yok; 1300 ve 375 px; kayıtlar değişmedi). Word/Excel LibreOffice'te açıldı, PDF sayfaları gözle bakıldı. 303 uydurma kayıtta firma firma hazırlama ~1 sn, ayrı Excel dosyaları ~2 sn (bu ortamda; telefonda daha yavaş olabilir).
- Gerçek veri, gerçek telefon, telefonda PDF kaydetme ve zip açma **denenmedi**. GitHub yayınlama işi başarılı görünüyor (fb6a9e5); canlı sayfa asistan tarafından açılamadı. Betikler depoda değil.
- Dosya kütüphanesi: 29.11.2026'da erişilebilen depolar yalnız `benim-sitem` ve gizli `ziyaret-esitleme` (eşitleme deposu, kütüphane olarak kullanılmayacak). Kütüphane deposu henüz görünmüyor.

## Yeni sohbete devir (29.11.2026, sürüm 20 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli; sürüm 19 bölümündeki 7. madde eklenir.)
- Durum: `/yeni/` sürüm 20 yüklendi (fb6a9e5), eski uygulama v235. Sürüm 19 ve 20 Kerem'in cihazında henüz doğrulanmadı.
- Sıradaki: 4 firma uyum karnesi. Henüz karne için kod incelemesi yapılmadı, kod yazılmadı. Önce inceleme ve plan, Kerem'in onayı.
- Kararlar: TC rapor dışında; KVKK en sonda; Akkurtlar rapor dışında.
- Dosya kütüphanesi: Kerem gizli depoyu açınca (önerilen ad `isg-kutuphane`, Private) erişim denenecek. Her dosya türü konacak. Kişisel bilgi içeren dosya konmaz.
- Testler depoda değil. Yöntem: Playwright, https://test.local, `service_workers='block'`, sabit saat; uydurma veride localStorage `isg-firms-v1` {"list":[...]}, `isg-evrakp-v1`, IndexedDB `teksen-takip`; yeni rapor eski seçimlerde önceki sürümle karşılaştırılır.
- Sohbet kuralları ve "Yeni sohbet kuralı (Kerem)" geçerli.

## Yeni sürüm 21: firma karnesi (29.11.2026 akşam, Kerem onayıyla)
- Kerem: sürüm 20'ye henüz bakamadı, devam edilsin. Plan "yaz ve yükle" ile onaylandı. Akkurtlar karne dışında, puan/yüzde yok, ek istek yok. Sürüm 19, 20 ve 21 cihazında **doğrulanmadı**.
- Yapıldı: `yeni/karne.js`, `#karne` (yan menüde Kayıtlar altında, ana sayfada kutu). Yalnız görüntüleme. 6 konu: ziyaret, belgeler (5 temel), uygunsuzluk, Teksen eğitimi, kişi eğitimleri, görevlendirme. Durumlar: sorun / yaklaşıyor / bilinmiyor-kontrol / sorun görünmüyor. Şubeli firmada en çok dikkat isteyen durum gösterilir. Arama, konu ve durum süzgeci. Pasif/arşiv, Akkurtlar, TC, kişi adı, uygunsuzluk metni yok.
- Bilinmeyen durum "sorun yok" sayılmaz (belge bilgisi yok, ziyaret sıklığı yok, hizmet kaydı yok, çalışan sayısı veya tehlike sınıfı yok, kişi listesi boş, Teksen kaydı yok). Uygunsuzluk termini `Teksen.gunOku` ile okunur. `hesap.js` değişmedi; kişi eğitimi `Rapor.kisiVade` kullanır.
- Uydurma veriyle tarayıcı testi 63/63 geçti (durumlar, Bugün kurallarıyla karşılaştırma, kayıtlar değişmedi, 360–1920 px yatay taşma yok). Gerçek veri ve gerçek cihaz **denenmedi**. Betikler depoda değil.
- Sonraki aşama (ayrı plan ve onay): karnenin PDF/Excel çıktısı. Sırada 5: ziyaret programı ve periyodik kontrol takvimi (önce inceleme ve plan). TC rapor dışında, Akkurtlar rapor dışında, KVKK en sonda.
- Dosya kütüphanesi: Kerem depo adı bildirmedi; bu oturumda yeniden bakılmadı.

## Yeni sohbete devir (29.11.2026, sürüm 21 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli; sürüm 19 bölümündeki 7. madde eklenir.)
- Durum: `/yeni/` sürüm 21, eski uygulama v235.
- Önce sorulacak: sürüm 21 görünüyor mu; karne ve raporda sorun var mı.
- Sıradaki ve bekleyenler: sürüm 21 bölümünde. Sohbet kuralları ve "Yeni sohbet kuralı (Kerem)" geçerli.

## Ziyaret programı ve periyodik kontrol takvimi: inceleme ve plan (29.11.2026 akşam) — PLAN ONAY BEKLİYOR, kod yazılmadı
Kerem: "sen şu anda devam et, ben sonra bakacağım". Yalnız inceleme ve plan olarak yorumlandı. Sürüm 21 cihazında hâlâ doğrulanmadı.
### Bulgular
- Eski uygulamada "Aylık plan karşılaştırması" var: Teksen "Aylık Plan Formu" sayfa kaynağı yapıştırılır; `teksen-takip` meta `plan:<tarih>` (sicil listesi) ve `plannames`. Durumlar: kaydı var / aynı ay başka gün / kaydı yok (tarihi geçti) / bekliyor / Teksen'de yok. Yeni uygulama bu veriyi okuyabilir ama göstermiyor (yalnız Teksen eşitlemesi taşıyor). Gerçek cihazda plan verisi olup olmadığı bilinmiyor.
- Sonraki ziyaret tahmini: son hizmet tarihi + `periyotGun` ("AYDA 1" yaklaşık 30 gün); periyot yoksa hesaplanamaz.
- Periyodik kontrol / ölçüm tarihi için incelenen yeni uygulama dosyalarında kayıt alanı görülmedi (ziyaret formunda yalnız adım var). Yeni kayıt türü; yedek (`yedek.js`) ve iki cihaz eşitlemesine ayrıca eklenmeli (ziyaret dosyasından ayrı). Eski uygulama yedeği bu kaydı içermez; geri yüklemede silinmemeli.
### Önerilen plan
- Sürüm 22 (yalnız görüntüleme): "Ziyaret programı". Gecikenler, bu hafta, bu ay, sonraki ay, hesaplanamayanlar; Teksen aylık planı varsa planlanan günler ve gerçekleşme karşılaştırması (kural eskidekiyle aynı). Akkurtlar dışarıda.
- Sürüm 23 (kayıt tutar): periyodik kontrol ve ortam ölçümü takvimi; firma/şube, tür, ad, son tarih, süre (ay, Kerem yazar; hazır yasal süre yok) veya raporda yazan sonraki tarih; silme geri alınabilir; yedek + eşitleme. 
- EK-2 ilk aşamada yok (kişiye bağlı, sağlıkla ilgili; KVKK sonrası ayrıca).

## Yeni sürüm 22: ziyaret programı (29.11.2026 gece)
(Yukarıdaki "Ziyaret programı ve periyodik kontrol takvimi" başlığındaki "PLAN ONAY BEKLİYOR" notu sürüm 22 kısmı için geçersiz.)
- Kerem: "Kontrol edemiyorum, sen karar ve devam et." Asistanın kararları: sürüm 22 yazılsın, testten geçerse yüklensin; Teksen aylık planı için Kerem'den şimdi işlem istenmesin; EK-2 sonraya; sürüm 23 bu turda yazılmasın (yedek ve eşitlemeye dokunur, başlamadan ayrıca onay). Sürüm 19, 20, 21 ve 22 Kerem'in cihazında **doğrulanmadı**.
- Yapıldı: `yeni/program.js`, `#program` (yan menüde Günlük altında, ana sayfada kutu). Yalnız görüntüleme. Gruplar: gecikenler, zamanı gelmiş (7 günlük pay içinde), önümüzdeki 7 gün, bu ayın kalanı, gelecek ay, daha sonra, hiç ziyaret kaydı yok, hesaplanamayanlar. Arama. Plandaki "bu hafta" yerine "önümüzdeki 7 gün" kullanıldı. Hedef tarih = son hizmet kaydı + periyotGun; gecikmiş ve kayıt yok kuralı `hesap.js` visitStats ile aynı. Uygulamadaki ziyaret formları hesaba katılmaz.
- Teksen aylık planı varsa: ay seçimi, sayılar ve beş durum (kural eski plCalc ile aynı). Plan yeni uygulamadan alınamaz; eski uygulamadan alınır. `program.js` içindeki vDate kopyadır.
- Akkurtlar ve pasif/arşiv listelenmez (plan satırları dahil; sayıları not olarak yazılır, bu yüzden eskidekinden az olabilir).
- Uydurma veriyle tarayıcı testi 85/85 geçti (360 ve 1300 px; plan satırları eski plCalc işleviyle karşılaştırıldı; kayıtlar değişmedi). Ayrı kod incelemesi ciddi hata bulmadı; üç küçük eksik düzeltildi. Gerçek veri, gerçek cihaz ve gerçek plan verisi **denenmedi**. Betikler depoda değil.

## Yeni sohbete devir (29.11.2026, sürüm 22 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli; sürüm 19 bölümündeki 7. madde eklenir.)
- Durum: `/yeni/` sürüm 22, eski uygulama v235. Sürüm 19–22 cihazda doğrulanmadı.
- Sıradaki: sürüm 23, periyodik kontrol ve ortam ölçümü takvimi (plan "Ziyaret programı ve periyodik kontrol takvimi" bölümünde). Kayıt tutar; yedek (`yedek.js`) ve iki cihaz eşitlemesine dokunur. Kod yazılmadı; başlamadan planı sade anlat ve onay al.
- Bekleyenler: karnenin PDF/Excel çıktısı (ayrı plan), personel/firma eşitlemesi (ayrı plan, önce KVKK hatırlatması), elle uygunsuzluk kapatma, dosya arşivi, D (gerçek Teksen alımı), Koton raporu (bitiş Aralık sonu; Kerem belgeleri haber verecek).
- Kararlar: TC rapor dışında; Akkurtlar rapor, karne ve program dışında; EK-2 sonraya; KVKK en sonda.
- Dosya kütüphanesi: ayrı gizli GitHub deposu denenecek (önerilen ad `isg-kutuphane`, Private). 29.11.2026 akşamı erişilebilen depolar yalnız `benim-sitem` ve `ziyaret-esitleme`; kütüphane deposu görünmedi. Her dosya türü konacak; kişisel bilgi içeren dosya konmaz.
- Testler depoda değil. Yöntem: Playwright, https://test.local, `service_workers='block'`, sabit saat; uydurma veride localStorage `isg-firms-v1` {"list":[...]}, IndexedDB `teksen-takip`.
- Sohbet kuralları ve "Yeni sohbet kuralı (Kerem)" geçerli.

## Yeni sürüm 23: ziyaret takvimi ve ziyaret hazırlığı (29.11.2026 gece, Kerem onayıyla)
- Kerem: sürüm 22 görünüyor ("sürüm 22"); sorun bildirmedi. "Yazılsın ve yükle". İstek: "Takvim Teksen verilerine göre işlem yapmalı, aylık ziyarete göre destek vermeli; kademeli: bugün, bu hafta, bu ay; gidilecek firmalardaki eksik veri ve belgeler için hazırlık yapmalı."
- Asistanın yorumu: sürüm 23 bu istek oldu. Daha önce planlanan **elle periyodik kontrol / ölçüm kaydı yazılmadı** (yedek ve eşitleme kodu değişmedi); ayrıca sorulacak. Akkurtlar mevcut "program dışında" kararıyla takvime girmedi. Sürüm 19–21 cihazda doğrulanmadı; 22 için yalnız göründüğü bildirildi.
- Yapıldı: `yeni/hazirlik.js`, `#takvim` (yan menüde Günlük altında, ana sayfada kutu). Yalnız görüntüleme. Bugün / Bu hafta / Gelecek hafta / Bu ay / Gelecek ay (hafta pazartesi başlar); boşsa "sıradaki ziyaret günü". Planı olan ayda günler Teksen aylık planından (`program.js` planAyi); planı olmayan ayda tahmini hedef tarih. Planlanıp kaydı olmayanlar, planda görünmeyen gecikmişler ve kaydı olanlar ayrı grup. Dönem için ortak hazırlık özeti (konu başına yer sayısı).
- Yer kartı: hazırlanacak (7 belge türü, ziyaret gününe kadar dolacaklar dahil, sözleşme hariç; eğitim; görevlendirme; kişi eğitimi yalnız sayı), yerinde kontrol (açık uygunsuzluk metinleri, son ziyaret formundan kalanlar), yaklaşanlar, bilgisi eksik. Kişi adı ve TC alanı alınmaz; serbest metin (uygunsuzluk, ziyaret notu) yazıldığı gibi görünür. Şube panosu ve ziyaret formu bağlantısı.
- Diğer değişiklik: `ziyaret.js` adimAd dışa açıldı. `hazirlik.js` hesap.js / rapor.js kisiVade / program.js kurallarını kullanır.
- Uydurma veriyle tarayıcı testi 97/97 geçti (360 ve 1300 px; plan satır durumları eski plCalc ile karşılaştırıldı; kayıtlar değişmedi; 300 yerlik liste). Ayrı bağımsız kod incelemesi yapılmadı. Gerçek veri, gerçek plan ve gerçek cihaz **denenmedi**. Betikler depoda değil.
- Sınır: aylık plan yeni uygulamadan alınamıyor; eski uygulamadaki "Aylık plan karşılaştırması" ile alınır (telefona Teksen eşitlemesiyle gider; gerçek cihazda doğrulanmadı). Öneri (onaylanmadı): planı yeni uygulamadan yapıştırarak alma.

## Yeni sohbete devir (29.11.2026, sürüm 23 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli; sürüm 19 bölümündeki 7. madde eklenir.)
- Durum: `/yeni/` sürüm 23, eski uygulama v235.
- Önce sorulacak: sürüm 23 görünüyor mu; bu cihazda aylık plan var mı; takvimde yanlış veya eksik ne var.
- Sırada (onay gerekir): planı yeni uygulamadan alma; hazırlık listesini yazdırma/PDF; elle periyodik kontrol ve ölçüm takvimi (yedek ve eşitlemeye dokunur).
- Diğer bekleyenler: karnenin PDF/Excel çıktısı, personel/firma eşitlemesi (ayrı plan, önce KVKK hatırlatması), elle uygunsuzluk kapatma, dosya arşivi, D (gerçek Teksen alımı), Koton raporu (bitiş Aralık sonu).
- Kararlar: TC rapor dışında; Akkurtlar rapor, karne, program ve takvim dışında; EK-2 sonraya; KVKK en sonda.
- Dosya kütüphanesi: `isg-kutuphane` (gizli) açıldı; 29.11.2026'da erişim ve indirme çalıştı, depo boştu, yazma yapılmadı. Dosya okuma henüz denenmedi (deneme dosyaları bekleniyor). Kişisel bilgi içeren dosya konmaz.
- Testler depoda değil. Yöntem: Playwright, https://test.local, `service_workers='block'`, sabit saat; uydurma veride localStorage `isg-firms-v1` {"list":[...]}, IndexedDB `teksen-takip`.
- Sohbet kuralları ve "Yeni sohbet kuralı (Kerem)" geçerli.

## Aralık planı sorunu: inceleme (30.11.2026) — DÜZELTME ONAY BEKLİYOR, kod yazılmadı
- Kerem tarafının plan okuma denemesine göre Kasım plan sayfasında 1–4 Aralık günleri de var. Bu oturumda gerçek sayfa görülmedi.
- Kodda görülen: bir ayda planlı yeri olan tek gün bile varsa o ay "plan alınmış" sayılıyor (`program.js` planAylari). Bu günler planlı yerlerle kaydedilirse: "Aralık planı henüz alınmadı" uyarısı çıkmaz; `hazirlik.js` liste() Aralık'ın tamamı için tahmini hedef günleri göstermez (gecikmişler ayrı grupta kalır). Eski uygulamanın uyarısı da aynı mantıkta.
- Eski uygulama kayıtta planın hangi ayın sayfasından alındığını saklamıyor (plParse ay/yıl okuyor, plSave günlere yazmıyor).
- Tarayıcıda canlandırılmadı. "Sıradaki ziyaretler" listesinin grupları ve hedef tarihleri plana bağlı değil.
- Konuşulan öneri: yalnız ilk 6 günde planı olan ay "yarım" sayılsın (o günler plan, kalanı tahmin, uyarı devam). Yalnız yeni uygulama.
- Kerem: "Teksen'de hangi aylar için veri varsa onlara göre işlem yapılabilsin. Genelde mevcut ayın son haftasında gelecek ayın planı yapılır." Bu, düzeltme/yükleme onayı sayılmadı; sorulacak.
- Kerem: kullandığı cihazda aylık plan yok, Teksen sayfasında var. (Planı yeni uygulamadan alma işi hâlâ onaylanmadı.)

## Yeni sürüm 24: telefon kısayolu (30.11.2026, Kerem onayıyla)
- Kerem'in telefonu Android. Sürüm 23 görünüyor. Takvimi kontrol ediyor (sonuç bekleniyor).
- Yapıldı: `yeni/manifest.webmanifest` (ad "Kerem İGU", yalnız `/yeni/`), `yeni/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`; `yeni/index.html` bağlantıları; `yeni/sw.js` önbellek listesi. Eski uygulamanın dosyaları değişmedi.
- Bilgisayarda yerel sunucu + uydurma veriyle tarayıcı testi 11/11 geçti (manifest hatasız, kurulabilirlik hatası yok, sunucu kapalıyken açılıyor, deneme kaydı duruyor). Gerçek Android telefonda **denenmedi**. Betik depoda değil.
- Not: eski uygulamanın manifest kapsamı `/yeni/` adresini de içerir. Eski uygulama telefonda yüklüyse yeninin kurulmasına etkisi gerçek telefonda görülmeli.

## Yeni sohbete devir (30.11.2026, sürüm 24 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli; sürüm 19 bölümündeki 7. madde eklenir.)
- Durum: `/yeni/` sürüm 24, eski uygulama v235.
- Önce sorulacak: Aralık planı düzeltmesi onayı (yukarıdaki bölüm); telefonda kısayol çalışıyor mu, kayıtlar görünüyor mu; takvim kontrolünün sonucu.
- Sırada (onay gerekir): planı yeni uygulamadan alma; hazırlık listesini yazdırma/PDF; elle periyodik kontrol ve ölçüm takvimi.
- Diğer bekleyenler: karnenin PDF/Excel çıktısı, personel/firma eşitlemesi (ayrı plan, önce KVKK hatırlatması), elle uygunsuzluk kapatma, dosya arşivi, D (gerçek Teksen alımı), Koton raporu (bitiş Aralık sonu; Kerem belgeleri haber verecek).
- Kararlar: TC rapor dışında; Akkurtlar rapor, karne, program ve takvim dışında; EK-2 sonraya; KVKK en sonda.
- Dosya kütüphanesi `isg-kutuphane` (gizli): dosya okuma henüz denenmedi. Kişisel bilgi içeren dosya depoya veya kütüphaneye konmaz.
- Testler depoda değil. Yöntem: Playwright, https://test.local, `service_workers='block'`, sabit saat; uydurma veride localStorage `isg-firms-v1` {"list":[...]}, IndexedDB `teksen-takip`.
- Sohbet kuralları geçerli. **Yeni sohbet kuralı (Kerem):** sohbet uzarsa 1) DEVIR_NOTU.md güncellenip GitHub'a yüklenir; 2) yeni sohbete yazılacak mesaj, bu kural da eklenerek, tek kutuda hazırlanır; 3) asistan yeni sohbeti kendisi açamıyorsa söyler, Kerem açar.

## Yeni sürüm 25: planı yeni uygulamadan alma (30.11.2026, Kerem onayıyla)
(Yukarıdaki "Aralık planı sorunu: DÜZELTME ONAY BEKLİYOR" notu geçersiz.)
- Kerem'in cevapları: Aralık için B; plan onaylı, testten geçerse yüklensin; Akkurtlar plan satırları saklansın ama gösterilmesin; sonraki iki çıktı işi (hazırlık listesi PDF, karne PDF/Excel) ayrıca sorulmadan yapılıp yüklensin; her yüklemede bu not güncellensin. Koton belgeleri henüz hazır değil. Takvimde "olumsuzluk yok gibi". Kısayolu linkten kendisi kuracak.
- Yapıldı: `yeni/planal.js` (yeni), `program.js`, `hazirlik.js`, `uygulama.js`. Ziyaret programı → "Planı al" → "Özeti göster" → yedek indir → "Planı kaydet". Yalnız `teksen-takip` meta: `plan:<gün>`, `plannames`, yeni `planay:<ay>` (hangi ayın sayfası alındı). Eski uygulama değişmedi, `planay:` kaydını okumaz.
- planal.js "KOPYA" bölümü eski plJson/plParse'tır; eskide değişirse burada da değişmeli.
- Kaydetmez: sayfada ay/yıl yoksa, günler yazan ayla uyuşmuyorsa, o ayda planlı yer yoksa. Sayfanın kendi ayı bütünüyle yenilenir; komşu ayın planı "tam" ise korunur.
- Ay "tam": kendi sayfası alınmış; ya da (eski plan, ay bilgisi yok) planlı günler yalnız ilk 6 güne veya yalnız son 6 güne sıkışmamış. "Son 6 gün" kuralı onaylanan plana asistanın eki (sonraki ayın sayfasındaki önceki ay günleri için). Yarım ayda plan günleri + diğer günlerde tahmin; son hafta uyarısı programda ve takvimde.
- Eski uygulamadan sonradan plan alınırsa aynı tarihlerin üzerine yine yazabilir; plan yeni uygulamadan alınmalı. İki cihaz birleştirmesinde aynı günün yeni tarihli kaydı kalır (komşu ay koruması orada uygulanmaz).
- Testler (uydurma veri): sorun sürüm 24'te canlandırıldı 2/2; sürüm 25 58/58 (1300 ve 375 px; okuma sonucu eski uygulamayla aynı; diğer kayıtlar değişmedi; yedek ve geri yükleme); taklit GitHub ile iki cihazda plan geçişi doğrulandı. **Gerçek plan sayfası, gerçek veri ve gerçek cihaz denenmedi.** İlk gerçek alımda kaydetmeden önce özet sayıları Teksen ile karşılaştırılmalı. Betikler depoda değil.

## Yeni sürüm 26: hazırlık PDF, firma karnesi PDF/Excel; sürüm 25 düzeltmeleri (30.11.2026, Kerem onayıyla)
- Takvim: "Hazırlık listesini yazdır / PDF" (seçili dönem ve arama; gecikmişler kutuyla, kapalı başlar). Aynı yer bir kez yazılır, tüm tarihlerin maddeleri birleştirilir. Serbest metinde TC biçimli sayı, telefon, e-posta gizlenir; adlar ayıklanamaz.
- Karne: "Yazdır / PDF" ve "Excel indir" (ekranda süzülen firmalar; ayrıntı tablosu kutuyla). `rapor.js` yazdir ve indir dışa açıldı. Çıktılar kayıt değiştirmez; Akkurtlar yok.
- Bağımsız kod incelemesi (sürüm 25 + 26) üç hata buldu, üçü de düzeltildi: (1) iki komşu sayfa bir ayın başını ve sonunu doldurunca ay yanlışlıkla "tam" oluyordu. Yeni kural: ay bilgisi yoksa her planlı gün ilk 6 veya son 6 gün içindeyse ay "yarım" (sürüm 25 notundaki kuralın yerine geçer); (2) PDF ikinci ziyaret gününün uyarısını atlayabiliyordu; (3) Teksen kaydı olmayan cihazda alınan plan yedeğe girmiyordu: artık Teksen verisi yokken plan kaydedilmiyor (`yedek.js` değişmedi).
- Testler (uydurma veri): düzeltmeler 5/5, plan alma 58/58, iki cihaz plan geçişi (taklit GitHub; anlamlı 5 kontrol + 1 boş kontrol, hepsi geçti), çıktılar 30/30. PDF sayfaları gözle bakıldı; karne Excel'i LibreOffice'te açıldı. **Gerçek veri, gerçek plan sayfası, gerçek telefon ve telefonda PDF kaydetme denenmedi.** Betikler depoda değil.

## Yeni sohbete devir (30.11.2026, sürüm 26 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli; sürüm 19 bölümündeki 7. madde eklenir.)
- Durum: `/yeni/` sürüm 26, eski uygulama v235. Yayında göründüğü doğrulanmadı.
- Önce sorulacak: sürüm 26 görünüyor mu; telefonda kısayol çalışıyor ve kayıtlar görünüyor mu; ilk gerçek plan alımında özet sayıları Teksen ile uyuştu mu (kaydetmeden önce kontrol; plan sayfası kaynağı sohbete veya depoya konmaz); iki çıktıda sorun var mı.
- Sırada, önce ayrı plan ve onay: elle periyodik kontrol ve ölçüm takvimi; elle uygunsuzluk kapatma; personel/firma eşitlemesi (önce KVKK hatırlatması); dosya arşivi.
- Onaylı sırada daha sonra: eğitim, planlar, tutanaklar, iş kazası, DÖF; atama yazıları ve tahliyede refakat; Akkurtlar işleri; KVKK soruları.
- Dışarıdan bekleyen: Koton raporu (Kerem 30.11'de belgelerin henüz hazır olmadığını yazdı; bitiş Aralık sonu), D (gerçek Teksen alımı), dosya kütüphanesi okuma denemesi.
- Kararlar: TC rapor dışında; Akkurtlar rapor, karne, program ve takvim dışında (plan satırları saklanır, gösterilmez); EK-2 sonraya; KVKK en sonda.
- Testler depoda değil. Yöntem: Playwright, yerel http sunucusu, `service_workers='block'`, saat 30.11.2026; sahte `window.print` kurarken işlev bir sarmalayıcı içinde verilmeli.
- Sohbet kuralları geçerli. **Yeni sohbet kuralı (Kerem):** sohbet uzarsa 1) DEVIR_NOTU.md güncellenip GitHub'a yüklenir; 2) yeni sohbete yazılacak mesaj, bu kural da eklenerek, tek kutuda hazırlanır; 3) asistan yeni sohbeti kendisi açamıyorsa söyler, Kerem açar.

## Yeni sohbete devir (30.11.2026 akşam, sürüm 26 kontrolü sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli; sürüm 19 bölümündeki 7. madde eklenir.)
### Kerem'in bildirdiği (kendi cihazları)
- Sürüm 26 görünüyor. Telefonda kısayol çalışıyor, kayıtlar görünüyor.
- Plan özetindeki sayılar Teksen ile uyuştu, plan telefona geçti ("evet").
- Raporlarda "PDF (yazdır)" var, "PDF indir" yok. Telefonda PDF kaydetme sonucu ayrıca bildirilmedi. Hazırlık listesi ve karne çıktıları için ayrı sonuç bildirilmedi.
- Koton belgeleri hazır değil.
### Kerem'in yönlendirmesi
- Yapılacak işler eski uygulamadaki (ana adres) işlere benziyor; oradan örnek alınabilir. Bu, eski uygulamayı değiştirme onayı değildir.
### İnceleme (kod değiştirilmedi)
- `yeni/rapor.js`: PDF yalnız yazdırma ekranıyla (`window.print`). Excel ve Word doğrudan iner.
- Eski uygulama doğrudan PDF indiriyor: `PdfGen` (sayfa canvas'a çizilir, JPEG olarak PDF'e konur). Bu yöntemde yazı seçilip aranamaz.
- Eski uygulamada periyodik kontrol ve ölçüm adlarının, bazılarında sürenin yazılı olduğu listeler görüldü. Süreler güncel mevzuattan doğrulanmadı. Tarih takibi yapan bir kayıt yalnız anahtar sözcükle arandı; kesin sonuç yok.
### Bekleyen onaylar
- "PDF indir" düğmesi (raporlar; hazırlık listesi ve karne dahil mi sorulacak).
- A: periyodik kontrol ve ölçüm takvimi (plan anlatıldı/anlatılacak; kod için ayrıca onay).
- Diğer bekleyenler, onaylı sıra ve kararlar: yukarıdaki sürüm 26 devir bölümünde aynen geçerli.
- Sohbet kuralları geçerli. **Yeni sohbet kuralı (Kerem):** sohbet uzarsa 1) DEVIR_NOTU.md güncellenip GitHub'a yüklenir; 2) yeni sohbete yazılacak mesaj, bu kural da eklenerek, tek kutuda hazırlanır; 3) asistan yeni sohbeti kendisi açamıyorsa söyler, Kerem açar.

## Yeni sürüm 27: doğrudan "PDF indir" (30.11.2026, Kerem onayıyla)
- Kerem "hepsi tamamdır" dedi. Yorum (Kerem'e yazıldı): PDF indir raporlar + hazırlık listesi + karne; resim PDF uygun; testten geçerse yüklensin. A'nın kodu yazılsın, süreleri Kerem yazsın, A **yüklenmeden önce ayrıca onay** alınsın.
- Yapıldı: `yeni/pdfindir.js` (yeni). "PDF (yazdır)" düğmeleri duruyor. Sayfalar resimdir (yazı aranamaz). 150 sayfa sınırı. Raporda "her firmaya ayrı dosya" seçiliyken PDF kapalı (öncekiyle aynı). Eski uygulama değişmedi.
- Uydurma veriyle tarayıcı testi 32/32 geçti (1300 ve 375 px; kayıtlar değişmedi); örnek sayfalar gözle bakıldı. Uydurma veride 82 sayfalık rapor yaklaşık 15 MB. Gerçek veri ve gerçek telefon **denenmedi**. Betikler depoda değil.

## Yeni sürüm 28: periyodik kontrol ve ortam ölçümü takvimi (30.11.2026, kod Kerem onayıyla)
- Süreleri Kerem yazar; hazır yasal süre yok. Tür adları eski uygulamadaki listeler örnek alınarak yazıldı.
- Yapıldı: `yeni/kontrol.js` (sayfa `#kontrol`, kayıt `kigu-kontrol-v1`), `yeni/kontrol-esit.js` (aynı gizli depo ve parola, `kontrol.sifreli.json`; eşitleme kuruluysa kendiliğinden). Yedeğe girer, geri yüklemede birleştirilir. Ziyaret hazırlık listesinde görünür. Akkurtlar ve EK-2 yok. Karne ve raporlara eklenmedi. "Yaklaşıyor" sınırı 30 gün (uygulama kuralı).
- Kayıt tam o firma/şubeye bağlıdır: firma geneline girilen kayıt şubelerin hazırlık listesinde görünmez. Hazırlık listesinde yalnız Teksen kaydı olan yerler vardır.
- Uydurma veri + taklit GitHub: takvim 40/40, ziyaret ve Teksen eşitlemesi gerilemesi 9/9, PDF 32/32. Ayrı bağımsız kod incelemesi yapılmadı. Gerçek veri, gerçek GitHub ve gerçek cihaz **denenmedi**. Betikler depoda değil.
- KVKK listesine ek: 8. Kontrol takvimi notları yedeğe girer ve eşitlenir; kişi adı yazılmaması önerilir.

## Yeni sohbete devir (30.11.2026 gece, sürüm 28 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli; sürüm 19 (7. madde) ve sürüm 28 (8. madde) eklenir.)
- Durum: `/yeni/` sürüm 28, eski uygulama v235. Sürüm 27 ve 28 Kerem'in cihazında doğrulanmadı.
- Önce sorulacak: sürüm 28 görünüyor mu; "PDF indir" telefonda çalışıyor mu; kontrol takvimine deneme kaydı iki cihazda görünüyor mu.
- Sırada, önce ayrı plan ve onay: elle uygunsuzluk kapatma; personel/firma eşitlemesi (önce KVKK hatırlatması); dosya arşivi.
- Onaylı sırada daha sonra: eğitim, planlar, tutanaklar, iş kazası, DÖF; atama yazıları ve tahliyede refakat; Akkurtlar işleri; KVKK soruları.
- Dışarıdan bekleyen: Koton raporu (30.11'de belgeler hazır değil; bitiş Aralık sonu), D (gerçek Teksen alımı), dosya kütüphanesi okuma denemesi.
- Kararlar: TC rapor dışında; Akkurtlar rapor, karne, program, takvim ve kontrol takvimi dışında; EK-2 sonraya; KVKK en sonda.
- Testler depoda değil. Yöntem: Playwright, yerel http sunucusu, `service_workers='block'`, saat 30.11.2026; taklit GitHub `contents/` listesini ve `git/blobs/` adresini de yanıtlamalı.
- Sohbet kuralları geçerli. **Yeni sohbet kuralı (Kerem):** sohbet uzarsa 1) DEVIR_NOTU.md güncellenip GitHub'a yüklenir; 2) yeni sohbete yazılacak mesaj, bu kural da eklenerek, tek kutuda hazırlanır; 3) asistan yeni sohbeti kendisi açamıyorsa söyler, Kerem açar.

### Ek (30.11.2026, 23.22): yükleme onayı ve yeni çalışma kuralı — yukarıdaki son bölümle birlikte geçerli
- Kerem sürüm 28'in yüklenmesini onayladı. Sürüm 27'ye telefonda henüz bakmadı.
- **Yeni kural (Kerem):** Aksini söyleyene kadar yapılacak işlere asistan karar verir, Kerem onay verir. Yani asistan sıradaki işi seçip sade dille açıklar ve onay ister; onaysız başlamaz.
- Asistanın sıradaki iş kararı (**onay bekliyor**): sürüm 28'in eşitleme ve yedek kısmını, kodu yazandan bağımsız bir incelemeden geçirmek. Önce yalnız inceleme ve bulgu raporu; düzeltme ve yükleme için bulgular anlatılıp onay alınır.
- Kerem yeni sohbete geçmeyi onayladı.

## Sürüm 28 yedek ve eşitleme incelemesi (01.12.2026) — kod değiştirilmedi
- Kerem: sürüm 28 görünüyor; "PDF indir" telefonda çalışıyor; kontrol takvimine henüz kayıt girmemiş (cihazlar arası geçiş **denenmedi**); iki cihazda yedek aldığını bildirdi. Cihazlar telefon ve bilgisayar.
- Ayrı yardımcı kullanım sınırı yüzünden yarıda kaldı, bulgu vermedi. İnceleme, o oturumda (kodu yazmayan oturum) `yedek.js`, `kontrol.js`, `kontrol-esit.js`, `esitle.js`, `teksen-esit.js` okunarak yapıldı; `ziyaret.js` kısmen.
- Bulgu 1 ve 2, uygulamanın kendi işlevleri Node ile uydurma veride çalıştırılarak gösterildi. Tarayıcıda uçtan uca iki cihaz testi **yapılmadı**.
- **Bulgu 1 (kontrol takvimi):** `kontrol-esit.js` birKayit `son`, `ay`, `sonraki` alanlarını ayrı ayrı birleştiriyor. Örnek: taban son=2025-06-01; A sonraki=2026-06-01; B (daha yeni) son=2026-11-01, ay=12. Sonuç sonraki < son; kayıt 183 gün gecikmiş görünüyor. `kontrol.js` degistir açılış halini de denetlediği için not değiştirmek ve hatalı tarihi silmek reddediliyor.
  - Düzeltme önerisi: tarih kendiliğinden silinmesin; kayıt "tarihleri kontrol edin" diye işaretlensin ve düzenlenebilsin.
- **Bulgu 2 (Teksen eşitlemesi):** `teksen-esit.js` azMi plan kayıtlarını (meta) saymıyor; `planal.js` meta `son` tarihini değiştirmiyor. Son Teksen alımından sonra, plan alınmadan önce indirilmiş yedek yüklenirse karar "gonder", diğer cihazda "al" (sormadan). Plan iki cihazdan da gider. Alan cihazda "Önceki kopyayı geri al" olması gerekir (denenmedi).
  - Düzeltme önerisi: bir ayın planı tamamen kaybolacaksa sorulsun (ayın kendi sayfası yeniden alınınca gün değişmesi soru açmamalı). Hem gönderen hem alan yön.
- Küçük, yalnız kodda görüldü: (3) `kontrol.js` degistir: form açıkken diğer cihazdan not gelir, kullanıcı da notu değiştirirse gelen not ezilebilir. (4) Ziyareti elle firmaya bağlama (`ziyaret.js`, fid/sube) `esitle.js` imza'ya girmediği için başka değişiklik olmadan gönderilmiyor.
- Okumada uygun görülen: kontrol silmesi işaret olarak tutuluyor; yedek geri yüklemede ziyaret ve kontrol birleştiriliyor; parola saklanmıyor, anahtar yedeğe girmiyor; yazmadan önce depo gizliliği denetleniyor; açılamayan / başka kurulumlu eşitleme dosyasının üzerine yazılmıyor; kontrol takviminde Akkurtlar kapalı. Eski uygulamanın BK listesinde yeni uygulama anahtarları yok; aramada `localStorage.clear` bulunmadı.
- Denenmedi: gerçek veri, gerçek GitHub, gerçek cihaz, ağ kesilmesi, dolu depolama. Başka hata olmadığı söylenemez.

## Yeni sohbete devir (01.12.2026, sürüm 28 incelemesi sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin ve eklerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli; sürüm 19 (7. madde) ve sürüm 28 (8. madde) eklenir.)
- Durum: `/yeni/` sürüm 28, eski uygulama v235.
- **Onaylı iş (Kerem, 01.12.2026): sürüm 29.** Yukarıdaki bulgu 1, 2 ve 3 düzeltilecek; uydurma veriyle iki cihaz testi (taklit GitHub) geçerse ayrıca sorulmadan yüklenecek. Bulgu 4 sonraya. Eski uygulama değişmeyecek.
- Kerem'e verilen geçici öneri: eşitleme açıkken eski yedek yüklemesin; aynı kontrol kaydını iki cihazda değiştirmesin; deneme kaydını yalnız bir cihazda eklesin, "Şimdi eşitle"ye önce o cihazda sonra diğerinde bassın. Deneme sonucu bekleniyor.
- Sırada, önce ayrı plan ve onay: elle uygunsuzluk kapatma; personel/firma eşitlemesi (önce KVKK hatırlatması); dosya arşivi.
- Onaylı sırada daha sonra: eğitim, planlar, tutanaklar, iş kazası, DÖF; atama yazıları ve tahliyede refakat; Akkurtlar işleri; KVKK soruları.
- Dışarıdan bekleyen: Koton raporu (30.11'de belgeler hazır değildi; bitiş Aralık sonu), D (gerçek Teksen alımı), dosya kütüphanesi okuma denemesi.
- Kararlar: TC rapor dışında; Akkurtlar rapor, karne, program, takvim ve kontrol takvimi dışında; EK-2 sonraya; KVKK en sonda.
- Testler depoda değil. Yöntem: Playwright, yerel http sunucusu, `service_workers='block'`, saat 30.11.2026; taklit GitHub `contents/` listesini ve `git/blobs/` adresini de yanıtlamalı.
- Çalışma kuralları: sade Türkçe; önce açıkla, onay al, sonra yap, sonra rapor ver; Kerem aksini söyleyene kadar yapılacak işlere asistan karar verir, Kerem onay verir; onay soruları mesaj sonunda numaralı; cevabı boş soru varsa o işe başlamadan sor; kişisel bilgi içeren dosya depoya veya kütüphaneye konmaz.
- **Yeni sohbet kuralı (Kerem):** sohbet uzarsa 1) DEVIR_NOTU.md güncellenip GitHub'a yüklenir; 2) yeni sohbete yazılacak mesaj, bu kural da eklenerek, tek kutuda hazırlanır; 3) asistan yeni sohbeti kendisi açamıyorsa söyler, Kerem açar.

## Yeni sürüm 29: inceleme bulgusu 1, 2, 3 düzeltmeleri (01.12.2026, Kerem onayıyla yüklendi, 6fc35b9)
- Kerem (sürüm 29 öncesi, kendi cihazları): kontrol takvimine girilen deneme kaydı diğer cihazda **görünüyor**. İkinci cevabı "aynı çıkıyor"; asistan "iki cihazda aynı" diye anladı ve bunu Kerem'e yazdı. Sorulan iki soruya üç cevap geldi; 3. "evet" yeni iş onayı sayılmadı. İki cihazda yedek aldığını bildirdi.
- Bulgu 1: sonraki < son olan kontrol kaydı "Tarihleri kontrol edin" grubunda; hiçbir tarih silinmez. Not düzenlenebilir, hatalı tarih silinebilir veya düzeltilebilir. Yeni kayıtta ve formda tarih değiştirilirken sıra kuralı aynen. Hazırlık listesinde "tarihleri kontrol edilmeli".
- Bulgu 2: `teksen-esit.js` planAylari / planKayip. Bir ayın planı tamamen kayboluyorsa **veya tam plandan yarım plana iniyorsa** (ikincisi asistanın eki) gönderen ve alan cihazda sorulur (`sor-plan-giden`, `sor-plan-gelen`). Aynı ayın sayfası yeniden alınınca soru yok. Sürüm 28'in sakladığı ortak halde plan bilgisi olmadığı için dosya bir kez indirilir. İki cihaz da 29 olmalı: eski sürümdeki cihaz sormaz. `planal.js` yalnız ayAd'ı dışa açtı.
- Bulgu 3: not hem formda hem diğer cihazda değiştiyse ikisi de tutulur ("[Diğer cihazda yazılan]:"). Düzenleme formu kaydın güncel haliyle açılır; "Vazgeç" listeyi yeniler.
- Test (uydurma veri + taklit GitHub, iki tarayıcı, 1300 ve 375 px): 45/45. Bunun 5'i üç bulgunun sürüm 28'de canlandırılması (1 hazırlık dahil). 28'den 29'a geçişte gereksiz soru yok. Gerileme: ziyaret geçişi ve 12 sayfa hatasız. Betikler depoda değil.
- Denenmedi: gerçek veri, gerçek GitHub, gerçek cihaz, ağ kesilmesi, dolu depolama. Önceki sürümlerin test takımları yeniden çalıştırılmadı. Ayrı bağımsız kod incelemesi yapılmadı (kod farkı yazan oturumda gözden geçirildi). GitHub yayınlama işi başarılı; canlı sayfa asistan tarafından açılmadı.
- Eski uygulama değişmedi. **Bulgu 4 bekliyor** (ziyareti elle firmaya bağlama, başka değişiklik yoksa gönderilmiyor).

## Yeni sohbete devir (01.12.2026, sürüm 29 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin ve eklerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli; sürüm 19 (7. madde) ve sürüm 28 (8. madde) eklenir.)
- Durum: `/yeni/` sürüm 29, eski uygulama v235.
- Önce sorulacak: sürüm 29 iki cihazda görünüyor mu; güncellemeden sonra beklenmeyen eşitleme sorusu veya hata çıktı mı. Kerem gerçek cihazda hata canlandırmak için eski yedek **yüklememeli**.
- Sıradaki öneri (onay gerekir, başlanmadı): bulgu 4 (önce plan). Sonra, her biri ayrı plan ve onayla: elle uygunsuzluk kapatma; personel/firma eşitlemesi (önce KVKK hatırlatması); dosya arşivi.
- Onaylı sırada daha sonra: eğitim, planlar, tutanaklar, iş kazası, DÖF; atama yazıları ve tahliyede refakat; Akkurtlar işleri; KVKK soruları.
- Dışarıdan bekleyen: Koton raporu (30.11'de belgeler hazır değildi; bitiş Aralık sonu), D (gerçek Teksen alımı), dosya kütüphanesi okuma denemesi.
- Kararlar: TC rapor dışında; Akkurtlar rapor, karne, program, takvim ve kontrol takvimi dışında; EK-2 sonraya; KVKK en sonda.
- Testler depoda değil. Yöntem: Playwright, adres https://test.local (route ile dosyalar), `service_workers='block'`, taklit api.github.com (`contents/` listesi, `git/blobs/`, sha çakışmasında 409); ikinci cihazın Teksen verisi boş başlatılır, yoksa "ilk bağlantı" onayı çıkar.
- Çalışma kuralları: sade Türkçe; önce açıkla, onay al, sonra yap, sonra rapor ver; Kerem aksini söyleyene kadar yapılacak işlere asistan karar verir, Kerem onay verir; onay soruları mesaj sonunda numaralı; cevabı boş soru varsa o işe başlamadan sor; kişisel bilgi içeren dosya depoya veya kütüphaneye konmaz.
- **Yeni sohbet kuralı (Kerem):** sohbet uzarsa 1) DEVIR_NOTU.md güncellenip GitHub'a yüklenir; 2) yeni sohbete yazılacak mesaj, bu kural da eklenerek, tek kutuda hazırlanır; 3) asistan yeni sohbeti kendisi açamıyorsa söyler, Kerem açar.

## Yeni sürüm 30: bulgu 4 düzeltmesi (01.12.2026, Kerem onayıyla yüklendi, 14d13e9)
- Kerem: sürüm 29 görünüyor, hata görmedi (hangi cihazlarda göründüğü ayrıca yazılmadı); bulgu 4 planı onaylandı ("uygun devam et"). Plan metni önceki devir notunda yoktu; yalnız bulgu 4 düzeltildi.
- Yapıldı: elle bağlamada ziyarete `bag` (zaman) yazılır (`ziyaret.js` yerSec). `esitle.js`: yeni `bag` gönderme sebebidir (gonderilmeli); birleştirmede en yeni `bag` korunur; firma tarifi bağlaması yeni olan taraftan alınır. Firma kimliği/tarifi `imza`ya eklenmedi (iki cihaz sürekli birbirine gönderirdi).
- Ziyaret bir cihazda zaten bir firmaya bağlıysa o cihaz kendi bağını korur (değişmedi). İki cihaz farklı yere bağlarsa her biri kendi seçimini tutar.
- Sınır: 29 ve öncesinde yapılmış, gönderilmemiş bağlama kendiliğinden gitmez; o ziyarette bir not vb. değişince gider. Bağlamayı yapan cihaz 30 olmalı.
- Test (uydurma veri + taklit GitHub, iki tarayıcı, 375 ve 1300 px): hata sürüm 29'da canlandırıldı (12/14; iki beklenen kalma); sürüm 30 14/14; 29'dan 30'a geçiş, not eşitleme, farklı seçim, 14 sayfa 10/10. Bir cihaz 29, diğeri 30 iken iki yönde de 13/14: kalan kontrol, bağlamayı yapanın 29 olduğu adım; yapılan kontrollerde döngü görülmedi. Betikler depoda değil.
- Denenmedi: gerçek veri, gerçek GitHub, gerçek cihaz. Kontrol ve Teksen eşitleme testleri yeniden çalıştırılmadı (kodları değişmedi). Ayrı bağımsız inceleme yapılmadı. GitHub yayınlama işi başarılı; canlı sayfa asistan tarafından açılmadı.

## Yeni sohbete devir (01.12.2026, sürüm 30 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin ve eklerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli; sürüm 19 (7. madde) ve sürüm 28 (8. madde) eklenir.)
- Durum: `/yeni/` sürüm 30, eski uygulama v235.
- Önce sorulacak: sürüm 30 telefonda ve bilgisayarda görünüyor mu; beklenmeyen eşitleme sorusu veya hata çıktı mı; Koton belgeleri hazır mı (rapor bitişi Aralık sonu; hazırsa Koton raporu öne alınır).
- Asistanın sıradaki iş kararı (**onay bekliyor**, başlanmadı): elle uygunsuzluk kapatma için yalnız inceleme ve plan (kod yok). Netleşecek: elle işlemin kapsamı ve Teksen'le çelişirse ne olacağı (öneri: yalnız bu uygulamada "kapatıldı" işareti, Teksen'e bir şey gönderilmez).
- Sonra, her biri ayrı plan ve onayla: personel/firma eşitlemesi (önce KVKK hatırlatması); dosya arşivi.
- Onaylı sırada daha sonra: eğitim, planlar, tutanaklar, iş kazası, DÖF; atama yazıları ve tahliyede refakat; Akkurtlar işleri; KVKK soruları.
- Dışarıdan bekleyen: Koton raporu, D (gerçek Teksen alımı), dosya kütüphanesi okuma denemesi.
- Kararlar: TC rapor dışında; Akkurtlar rapor, karne, program, takvim ve kontrol takvimi dışında; EK-2 sonraya; KVKK en sonda.
- Testler depoda değil. Yöntem: Playwright, adres https://test.local (route ile dosyalar), `service_workers='block'`, taklit api.github.com (`contents/` listesi, `git/blobs/`, sha çakışmasında 409); ikinci cihazın Teksen verisi boş başlatılır, yoksa "ilk bağlantı" onayı çıkar.
- Çalışma kuralları: sade Türkçe; önce açıkla, onay al, sonra yap, sonra rapor ver; Kerem aksini söyleyene kadar yapılacak işlere asistan karar verir, Kerem onay verir; onay soruları mesaj sonunda numaralı; cevabı boş soru varsa o işe başlamadan sor; kişisel bilgi içeren dosya depoya veya kütüphaneye konmaz.
- **Yeni sohbet kuralı (Kerem):** sohbet uzarsa 1) DEVIR_NOTU.md güncellenip GitHub'a yüklenir; 2) yeni sohbete yazılacak mesaj, bu kural da eklenerek, tek kutuda hazırlanır; 3) asistan yeni sohbeti kendisi açamıyorsa söyler, Kerem açar.

## Elle uygunsuzluk kapatma: inceleme ve plan (01.12.2026) — PLAN ONAY BEKLİYOR, kod yazılmadı
- Kerem (01.12): sürüm 30 görünüyor (telefon ve bilgisayar sorusuna cevap). Güncelleme sonrası eşitlemeyi **denemedi**, sonra deneyecek. Koton belgeleri cumartesi (05.12) hazır olacak. Bu inceleme ve planı onayladı (kod yok).
### Bulgular (yalnız kod okuma; çalıştırılmadı)
- Teksen alımı gelen uygunsuzluk kaydını baştan kurar (`yeni/teksen.js` plan(); eskide de aynı). Kayda eklenecek elle alan sonraki alımda silinir. İşaret ayrı kayıtta tutulmalı.
- Açık/kapalı bilgisi kullanılan yerler: `hesap.js` summaryData (Bugün), `uygulama.js` pano, `hazirlik.js`, `karne.js`, `ziyaret.js` hatırlatma, `rapor.js` (liste ve zamanı gelen terminler).
- Kayıtta Teksen kimliği (`id`) ve güncelleme zamanı (`guncellemeZ`) alanı var. Gerçek veride `guncellemeZ` dolu mu, biçimi ne, değişiklikte güncelleniyor mu: **doğrulanmadı**.
### Plan (sürüm 31)
- Şube panosu → Açık uygunsuzluk → kayıt → "Kapatıldı olarak işaretle": kapatma tarihi (gelecek olamaz, tespitten önce olamaz), isteğe bağlı not ("ad yazmayın" uyarısı), "İşareti kaldır". Toplu işaretleme yok. Akkurtlar kapalı. Teksen'e bir şey gönderilmez; `teksen-takip` ve eski uygulama değişmez.
- Kayıt: `kigu-uygkapat-v1` (Teksen uygunsuzluk kimliği, tarih, not, o andaki güncelleme zamanı, işlem zamanı). Tanım ve sorumlu kopyalanmaz.
- Sayılar (öneri): yeni uygulamada işaretli kayıt "açık"tan düşer, "N tanesi sizin işaretiniz" diye ayrı gösterilir. `hesap.js` kuralı değişmez; ona süzülmüş kopya verilir. Eski uygulama Teksen durumunu göstermeye devam eder. Raporda durum "Kapalı (uygulamada işaretlendi; Teksen'de açık)", ayrı sayı.
- Çelişme (öneri): Teksen kapalıysa Teksen geçerli. Teksen yeni alımda hâlâ açıksa işaret kalır, "Teksen'de açık" yazar. Teksen kaydının güncelleme zamanı işarettekinden **yeniyse** işaret sayılmaz, kayıt açık sayılır ve "kontrol edin" denir (eski Teksen verisi olan cihazda uyarı çıkmaz). Teksen'de silinen gösterilmez. Güncelleme zamanı yoksa yeniden açılma fark edilemeyebilir.
- Yedek (`yedek.js`, geri yüklemede birleştirme) ve iki cihaz eşitlemesi (ayrı dosya `uygkapat.sifreli.json`): son işlem kazanır, farklı notların ikisi de tutulur. İki cihaz da 31 olmalı.
- Test: uydurma veri + taklit GitHub, iki tarayıcı; sayfaların sayıları birbiriyle tutarlı, Teksen alımı işareti silmiyor, `teksen-takip` değişmiyor.
- KVKK listesine eklenecek (kod yazılırsa): kapatma notu yedeğe girer ve eşitlenir.

## Sürüm 31 — elle uygunsuzluk kapatma (01.12.2026) — kodlandı ve yüklendi
- Kerem onayı (01.12): sayılar (işaretli kayıt yeni uygulamada açıktan düşer, ayrı gösterilir), Teksen çelişme kuralı, "yaz ve yükle". Yukarıdaki "PLAN ONAY BEKLİYOR" bölümü uygulanmıştır.
- Yeni dosyalar: `yeni/uygkapat.js` (kayıt `kigu-uygkapat-v1`, kural, form), `yeni/uygkapat-esit.js` (depoda `uygkapat.sifreli.json`). İşaret `veri.js` içinde okunan kopyaya uygulanır; `data.uTeksen` Teksen halidir. `teksen-takip` ve eski uygulama değişmedi.
- Kullanım: Şube panosu → Açık uygunsuzluk → kayda dokun. Bugün'de "Kapatma işaretleriniz" kutusu; takvim, karne, ziyaret hatırlatması ve raporda ayrı yazılır. Rapora işaret notu girmez. Yedeğe girer, geri yüklemede birleştirilir. Akkurtlar'da işaret konmaz ve uygulanmaz.
- Test (uydurma veri, taklit GitHub; depoda değil): 54/54 ve 20/20. 1300 ve 375 piksel, iki tarayıcı; işaret yokken sayfalar ve rapor sürüm 30 ile karşılaştırıldı; 30'dan 31'e geçiş. Ayrı incelemeci kullanılmadı (asistan farkı kendisi gözden geçirdi). Gerçek cihaz, gerçek GitHub ve gerçek Teksen verisiyle **denenmedi**. `guncellemeZ` gerçek veride doğrulanmadı.
- KVKK hatırlatma listesine ek (9. madde): uygunsuzluk kapatma notu yedeğe girer ve şifreli olarak eşitlenir.

## Yeni sohbete devir (01.12.2026, sürüm 31 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin ve eklerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli; sürüm 19 (7. madde), sürüm 28 (8. madde) ve sürüm 31 (9. madde) eklenir.)
- Durum: `/yeni/` sürüm 31, eski uygulama v235.
- Kerem deneyecek: iki cihazda sürüm 31; eşitleme (sürüm 30 sonrası da henüz denenmedi); bir kayıtta işaretle ve geri kaldır.
- Koton belgeleri 05.12 cumartesi bekleniyor; gelince Koton raporu öne alınır (rapor bitişi Aralık sonu). Raporda elle işaretlerin sayılıp sayılmayacağı o zaman sorulacak.
- Sonra, her biri ayrı plan ve onayla: personel/firma eşitlemesi (önce KVKK hatırlatması); dosya arşivi.
- Onaylı sırada daha sonra: eğitim, planlar, tutanaklar, iş kazası, DÖF; atama yazıları ve tahliyede refakat; Akkurtlar işleri; KVKK soruları.
- Dışarıdan bekleyen: D (gerçek Teksen alımı; sonrasında güncelleme zamanı alanı da kontrol edilecek), dosya kütüphanesi okuma denemesi.
- Kararlar: TC rapor dışında; Akkurtlar rapor, karne, program, takvim ve kontrol takvimi dışında; EK-2 sonraya; KVKK en sonda.
- Testler depoda değil. Yöntem: Playwright, adres https://test.local (route ile dosyalar), `service_workers='block'`, taklit api.github.com (`contents/` listesi, `git/blobs/`, sha çakışmasında 409); ikinci cihazın Teksen verisi boş başlatılır.
- Çalışma kuralları: sade Türkçe; önce açıkla, onay al, sonra yap, sonra rapor ver; Kerem aksini söyleyene kadar yapılacak işlere asistan karar verir, Kerem onay verir; onay soruları mesaj sonunda numaralı; cevabı boş soru varsa o işe başlamadan sor; kişisel bilgi içeren dosya depoya veya kütüphaneye konmaz.
- **Yeni sohbet kuralı (Kerem):** sohbet uzarsa 1) DEVIR_NOTU.md güncellenip GitHub'a yüklenir; 2) yeni sohbete yazılacak mesaj, bu kural da eklenerek, tek kutuda hazırlanır; 3) asistan yeni sohbeti kendisi açamıyorsa söyler, Kerem açar.

## Koton raporu: ilk inceleme ve plan (01.12.2026 gece) — kod değiştirilmedi
- Kerem (01.12): sürüm 31 telefonda ve bilgisayarda görünüyor; işaret koyma, diğer cihaza geçme ve geri kaldırma çalıştı; beklenmeyen eşitleme sorusu veya hata çıkmadı (Kerem'in kendi cihazlarında; asistan görmedi). Koton belgeleri henüz hazır değil. İnceleme ve plan kararını asistana bıraktı.
- Bulgular: `benim-sitem` güncel dosyalarında ve `yeni/` içinde Koton rapor şablonu görülmedi (eski sürüm geçmişine bakılmadı). `isg-kutuphane` boş. Şablonun başlıkları bilinmiyor.
- `yeni/rapor.js` (kod okuma, çalıştırılmadı): firma seçimi + iki tarih ile şube başına tespit, açık, termini geçmiş, kapalı, uygulamada kapalı işaretli, dönem dışı açık, tarihsiz sayıları veriyor. Adres ayrı "Firma ve şube bilgileri" tablosunda. Teksen kaydı olmayan yer girmez; pasif/arşiv yalnız kutuyla girer.
- Plan: boş şablon → başlık incelemesi (uygulama / belge / elle; "Sağlık" boş) → doldurma yöntemi (öneri: şablon uygunsa uygulama Kerem'in cihazında doldursun, şablonu Kerem cihazdan seçsin, herkese açık depoya konmasın; kod için ayrı onay) → mağaza başına eksik belge listesi → genel değerlendirme taslağı → Aralık'taki son ziyaretten sonra güncel Teksen verisiyle sayı kontrolü.
- Kerem'in kararı: Koton raporunda elle kapatma işaretlerinde **Teksen'deki durum esas alınır** (yalnız uygulamada işaretli kayıt açık sayılır, ayrıca kontrol listesinde gösterilir).
- Mağaza sayısı: şu an 14, değişebilir.
- Açık: Kerem "Koton şablonu nedir", "hangi uygunsuzluk kayıtları, Koton çalışması ile ne kastediliyor" diye sordu; açıklandı, cevap bekleniyor: (a) Koton'un istediği hazır rapor formu var mı; (b) mağazaların güncel Teksen uygunsuzluk kayıtları uygulamaya alındı mı.

## Yeni sohbete devir (01.12.2026 gece, Koton planı sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin ve eklerinin yerine geçer. KVKK hatırlatma listesi yukarıda aynen geçerli; sürüm 19 (7. madde), sürüm 28 (8. madde) ve sürüm 31 (9. madde) eklenir.)
- Durum: `/yeni/` sürüm 31, eski uygulama v235.
- Sıradaki: Koton raporu (yukarıdaki bölüm). Önce (a) ve (b) cevapları. Şablon görülmeden kod yazılmaz. Belgelerin 05.12'de hazır olacağı daha önce söylenmişti; rapor bitişi Aralık sonu.
- Sonra, her biri ayrı plan ve onayla: personel/firma eşitlemesi (önce KVKK hatırlatması); dosya arşivi.
- Onaylı sırada daha sonra: eğitim, planlar, tutanaklar, iş kazası, DÖF; atama yazıları ve tahliyede refakat; Akkurtlar işleri; KVKK soruları.
- Dışarıdan bekleyen: D (gerçek Teksen alımı; sonrasında güncelleme zamanı alanı da kontrol edilecek), dosya kütüphanesi okuma denemesi.
- Kararlar: TC rapor dışında; Akkurtlar rapor, karne, program, takvim ve kontrol takvimi dışında; Koton mağaza sayfalarına dokunulmaz; EK-2 sonraya; KVKK en sonda.
- Testler depoda değil. Yöntem: Playwright, adres https://test.local (route ile dosyalar), `service_workers='block'`, taklit api.github.com (`contents/` listesi, `git/blobs/`, sha çakışmasında 409); ikinci cihazın Teksen verisi boş başlatılır.
- Çalışma kuralları: sade Türkçe; önce açıkla, onay al, sonra yap, sonra rapor ver; Kerem aksini söyleyene kadar yapılacak işlere asistan karar verir, Kerem onay verir; onay soruları mesaj sonunda numaralı; cevabı boş soru varsa o işe başlamadan sor; kişisel bilgi içeren dosya depoya veya kütüphaneye konmaz.
- **Yeni sohbet kuralı (Kerem):** sohbet uzarsa 1) DEVIR_NOTU.md güncellenip GitHub'a yüklenir; 2) yeni sohbete yazılacak mesaj, bu kural da eklenerek, tek kutuda hazırlanır; 3) asistan yeni sohbeti kendisi açamıyorsa söyler, Kerem açar.

## Koton formu ve Evrak deposu: Kerem'in cevapları (01.12.2026 gece) — PLAN ONAY BEKLİYOR, kod yazılmadı
- Koton formu (Excel + PDF, "2026 İSG Yıl Sonu Değerlendirme Raporu"): Kerem: yıllık değerlendirme planı, **ayrıca düzenleme gerekmez**; Koton firması için hazırlanacak form, Koton sayfalarında / Koton evraklarında olsun. Dosyalar depoya konmadı. Belgeler (diğer şubeler) **cumartesi 05.12**'ye kadar gelmeyecek; Koton raporu cumartesi yapılacak, bugün başka işler.
- Teksen'deki güncel Koton uygunsuzlukları uygulamaya alındı (evet). Günlük ziyaretler Teksen'e girildikten sonra Kerem İGU'ya yapıştırılıyor; 01.12'de 4 ziyaret işlendi.
- Yeni istek: Kerem Sertifika (eski uygulama) "Evrak deposu"ndaki evrakları Kerem İGU'ya eklemek.
  - İnceleme (yalnız okuma): eski `index.html` ~13,7 MB; "Hazır formlar" = 29 Teksen OSGB formu (PDF/Word), `osgb-files` JSON'unda base64 gömülü (~5,8 MB). Kendi evrakları IndexedDB `teksen-osgb` (`files`) içinde, klasörlerle, cihazda; `readyList()`. "Form şablonları" sekmesi ayrı (doldurulabilir şablonlar, kodda gömülü).
  - Henüz sorulacak: yalnız 29 hazır form mu, Kerem'in kendi yüklediği evraklar da mı (bunlar cihazda; yedeğe/aktarıma ihtiyaç var, kişisel bilgi içerenler depoya konmaz); "Form şablonları" da alınsın mı.
- 4. madde (bu not güncellemesi) Kerem onayıyla yüklendi.

## Yeni sohbete devir (01.12.2026 gece, Koton formu cevapları sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin yerine geçer. KVKK hatırlatma listesi aynen geçerli; sürüm 19 (7), 28 (8), 31 (9) maddeleri eklenir.)
- Durum: `/yeni/` sürüm 31, eski uygulama v235. Bu oturumda uygulama kodu değişmedi.
- Sıradaki: Evrak deposunu Kerem İGU'ya taşıma (yukarıdaki bölüm; önce plan ve onay). Koton raporu: belgeler 05.12 cumartesi; şablon görüldü, düzenleme istenmedi; Koton sayfası/evrakı olarak eklenecek (ayrıca plan ve onay; "Koton mağaza sayfalarına dokunma" kuralı korunur).
- Diğer bekleyenler: personel/firma eşitlemesi (önce KVKK hatırlatması); eğitim, planlar, tutanaklar, iş kazası, DÖF; atama yazıları ve refakat; Akkurtlar işleri; KVKK soruları; D (gerçek Teksen alımı); dosya kütüphanesi okuma denemesi (onay sorulmadı/verilmedi).
- Kararlar: TC rapor dışında; Akkurtlar rapor, karne, program, takvim ve kontrol takvimi dışında; EK-2 sonraya; KVKK en sonda.
- Çalışma kuralları: sade Türkçe; önce açıkla, onay al, sonra yap, sonra rapor ver; Kerem aksini söyleyene kadar yapılacak işlere asistan karar verir, Kerem onay verir; onay soruları mesaj sonunda numaralı; cevabı boş soru varsa o işe başlamadan sor; kişisel bilgi içeren dosya depoya veya kütüphaneye konmaz.
- **Yeni sohbet kuralı (Kerem):** sohbet uzarsa 1) DEVIR_NOTU.md güncellenip GitHub'a yüklenir; 2) yeni sohbete yazılacak mesaj, bu kural da eklenerek, tek kutuda hazırlanır; 3) asistan yeni sohbeti kendisi açamıyorsa söyler, Kerem açar.

## Yeni sürüm 32: Evrak deposu ve Form şablonları (01.12.2026 gece, Kerem onayıyla)
(Yukarıdaki "Koton formu ve Evrak deposu: PLAN ONAY BEKLİYOR" bölümündeki Evrak deposu kısmı uygulanmıştır.)
- Kerem'in cevapları: 29 hazır form evet; kendi evrakları da taşınsın (planla ve yükle); Form şablonları da alınsın; Koton formu planı zamanına asistan karar versin (karar: cumartesi, belgeler gelince).
- Yapıldı: `yeni/depo.js` (`#depo`, yan menüde Kayıtlar altında "Evrak deposu", ana sayfada kutu), `yeni/formlar.json` (eski index.html'deki 29 hazır formun aynısı, ~5,8 MB), sw.js (formlar.json önbelleğe alınır, hata verirse kurulum bozulmaz).
- `depo.js` eski index.html'deki Evrak deposu / Form şablonları kodunu neredeyse aynen taşır (19 hazır şablon, PDF çıktısı eskiyle aynı yöntem: sayfa resmi, yazı aranamaz). Eskide değişirse burada da değişmeli. `depo.js` elle üretilmedi, betikle üretildi; betik depoda değil.
- Kendi evrakları: aynı tarayıcı veritabanı `teksen-osgb` (eski uygulamayla ortak), klasörler `osgb-folders`, kendi şablonları `osgb-forms` (localStorage). Yeni uygulama bunları eskiden okur; eski uygulamada eklenen evrak yenide görünür ve tersi. **İnternete veya depoya yüklenmez.** Başka cihaza taşıma: yedek (`yedek.js` bu dosyaları ve klasörleri zaten kapsıyor) veya dosyayı indirip diğer cihazda eklemek. İki cihaz eşitlemesine **dahil değil** (KVKK ve boyut nedeniyle ayrı karar).
- Test (uydurma veri, yerel sunucu, 1300 ve 375 px): 56 kontrol geçti; 29 hazır form listeleniyor ve indiriliyor, arama, kendi evrak listesi (kayıt sayısı değişmedi), 19 şablonun tamamı geçerli PDF üretiyor, diğer sayfalar hatasız. Test sonundaki "şablon sayısı 25" hatası testin yanlış eşiğiydi (eskide de 19). Gerçek cihazda ve gerçek evraklarla **denenmedi**. Betikler depoda değil.
- Not: dosya adları ve içerikleri depoda zaten eski index.html içindeydi (yeni kopya değil, aynı Teksen OSGB formları). Kişisel bilgi içeren dosya depoya konmadı.

## Yeni sohbete devir (01.12.2026 gece, sürüm 32 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin yerine geçer. KVKK hatırlatma listesi aynen geçerli; sürüm 19 (7), 28 (8), 31 (9) maddeleri eklenir.)
- Durum: `/yeni/` sürüm 32, eski uygulama v235.
- Önce sorulacak: sürüm 32 iki cihazda görünüyor mu; Evrak deposunda 29 hazır form ve kendi evrakları görünüyor mu; hazır bir formun ve bir şablonun PDF'i telefonda açılıyor mu.
- Kerem kalan işlerin listesini istedi; sıralamayı kendisi yapacak (liste sohbette verildi). Öncelik cevabına göre devam.
- Koton raporu: belgeler cumartesi 05.12; Koton formu (Excel+PDF, düzenleme yok) Koton sayfasına/evrakına eklenecek; cumartesi plan. Teksen'deki güncel Koton uygunsuzlukları uygulamada (Kerem: evet).
- Kararlar: TC rapor dışında; Akkurtlar rapor, karne, program, takvim ve kontrol takvimi dışında; Koton mağaza sayfalarına dokunulmaz; EK-2 sonraya; KVKK en sonda.
- Çalışma kuralları: sade Türkçe; önce açıkla, onay al, sonra yap, sonra rapor ver; Kerem aksini söyleyene kadar yapılacak işlere asistan karar verir, Kerem onay verir; onay soruları mesaj sonunda numaralı; cevabı boş soru varsa o işe başlamadan sor; kişisel bilgi içeren dosya depoya veya kütüphaneye konmaz.
- **Yeni sohbet kuralı (Kerem):** sohbet uzarsa 1) DEVIR_NOTU.md güncellenip GitHub'a yüklenir; 2) yeni sohbete yazılacak mesaj, bu kural da eklenerek, tek kutuda hazırlanır; 3) asistan yeni sohbeti kendisi açamıyorsa söyler, Kerem açar.

## Yeni sürüm 33: Eğitim katılım formu (01.12.2026 gece, Kerem "sen karar ver ve devam et" dedi)
- Kerem öncelik sırası vermedi, seçimi asistana bıraktı. Seçim: eğitim bölümü. İnceleme bulgusu: iş kazası tutanağı, kaza araştırma, kök neden analizi, İSG tespit tutanağı, atama yazıları (acil durum destek, çalışan temsilcisi, risk ekibi, ekip listesi), engelli/gebe refakatçi atama yazıları sürüm 32'deki Form şablonlarında **zaten var** (kalan işlerin 2. ve 3. maddeleri büyük ölçüde karşılandı). DÖF formu eski uygulamada da yok.
- Yapıldı: `yeni/katilim.js` (`#katilim`, yan menüde İşlemler altında "Eğitim katılım formu", ana sayfada kutu), `yeni/teksen-logo.png` (eski index.html'deki LOGO_TEKSEN'in aynısı; kutuyla kapatılır). 12 eğitim türü ve içerikleri ile PDF çizimi eski `p-katilim` kodundan aynen alındı (betikle; betik depoda değil). Eskide değişirse burada da değişmeli.
- Fark: sınav / sertifika aktarımı, resimden okuma, kaşe-imza resmi yok (imza alanları boş). Şube personeli bu uygulamadaki kayıtlardan "Şube personelini al" ile gelir. Akkurtlar seçimde çıkmaz. Kayıt yazmaz; PDF yalnız cihaza iner. Kişi adları PDF'e yazılır (KVKK listesi 7. madde ile aynı nitelik).
- Test (uydurma veri, yerel sunucu, 1300 ve 375 px): 20/20 (tür içeriği, firma/şube seçimi, Akkurtlar yok, 30 kişi 2 sayfa PDF, boş liste PDF, kayıtlar değişmedi, sayfa hatası yok); PDF sayfası gözle bakıldı. Gerçek veri ve gerçek telefon **denenmedi**.
- Sürüm 33 ile sürüm 32 telefonda/bilgisayarda henüz doğrulanmadı.

## Yeni sürüm 34: Hazır formlarda "Doldur" ve sistemden doldurma (02.12.2026 sabah, Kerem isteği)
- Kerem (sürüm 33 görünüyor dedi): Evrak deposunda "Aç / indir" otomatik indiriyor; formlar sistem üzerinden doldurulup çıktı alınabilsin. 2. madde bittikten sonra sıradaki iş seçimi asistana bırakıldı.
- Yapıldı: 29 hazır formdan 27'sinde "Doldur" düğmesi: ilgili Form şablonuna (19 şablon) veya Eğitim katılım formuna (`#katilim/<tür>`: isbasi, temel, acil) gider. Karşılığı olmayanlar: Temel İSG ve Acil Durum **sınav soruları** (2 dosya; "Doldurulabilir karşılığı yok" yazar). Eşleme tablosu `depo.js` içinde `ESLE` (dosya adındaki formmgz numarasına göre).
- Form şablonları sekmesinde "Sistemden doldur" paneli: firma/şube seçilince firma, mağaza, şehir, adres, sicil, çalışan sayısı; kişi seçilince ad ve görev alanları kayıttan gelir. **T.C. no, telefon, imza doldurulmaz.** Puantajdaki "Adı Soyadı" (İGU) kişiyle doldurulmaz. Akkurtlar listede yok. Kayıt yazılmaz. Etiketlere göre eşleme `K.deger` içinde; yeni şablon etiketi eklenirse oraya da bakılmalı.
- Not: `depo.js` artık elle de değiştirildi (yalnız betikle yeniden üretilemez). Şehir ve adres alanları Teksen kaydında varsa gelir; testte Teksen verisi olmadığı için denenmedi (firma, şube, çalışan sayısı, kişi adı/görev denendi).
- Test (uydurma veri, 1300 ve 375 px): yeni 30/30; eski testler (v32 ve v33) aynen geçiyor ("şablon sayısı 25" eşiği testin eski hatası). Gerçek cihaz ve gerçek Teksen verisi denenmedi.
- Sıradaki: sınav hazırla (iki "karşılığı yok" dosya bunun için), sonra yıllık plan, iş kazası takibi, DÖF. Koton raporu 05.12 cumartesi.

## Yeni sohbete devir (01.12.2026 gece, sürüm 34 sonrası) — buradan devam et
(Önceki "buradan devam et" bölümlerinin yerine geçer. KVKK hatırlatma listesi aynen geçerli; sürüm 19 (7), 28 (8), 31 (9) maddeleri eklenir.)
- Durum: `/yeni/` sürüm 34, eski uygulama v235.
- Önce sorulacak: sürüm 34 görünüyor mu; hazır formda Doldur ve Sistemden doldur çalışıyor mu; Evrak deposu (29 form, kendi evrakları) ve Eğitim katılım formu PDF'i telefonda çalışıyor mu.
- Sıradaki (Kerem "sen karar ver" dedi): sınav hazırla (eski `p-sinav`, soru bankası, firma/sertifika bağımlı), yıllık plan (eski `p-plan`, ~146 KB kod), sertifika; yeni iş kazası takibi ve DÖF (eski uygulamada DÖF yok). Her biri önce kısa plan. Koton raporu cumartesi 05.12 (belgeler gelince).
- Kararlar: TC rapor dışında; Akkurtlar rapor, karne, program, takvim, kontrol takvimi ve katılım formu seçimi dışında; Koton mağaza sayfalarına dokunulmaz; kaşe görselleri koda eklenmez; EK-2 sonraya; KVKK en sonda.
- Çalışma kuralları: sade Türkçe; önce açıkla, onay al, sonra yap, sonra rapor ver; Kerem aksini söyleyene kadar yapılacak işlere asistan karar verir, Kerem onay verir; onay soruları mesaj sonunda numaralı; cevabı boş soru varsa o işe başlamadan sor; kişisel bilgi içeren dosya depoya veya kütüphaneye konmaz.
- **Yeni sohbet kuralı (Kerem):** sohbet uzarsa 1) DEVIR_NOTU.md güncellenip GitHub'a yüklenir; 2) yeni sohbete yazılacak mesaj, bu kural da eklenerek, tek kutuda hazırlanır; 3) asistan yeni sohbeti kendisi açamıyorsa söyler, Kerem açar.

## Yeni sürüm 36 – Teksen biçimi (devam)
- Doldurulan çıktı artık Teksen'in orijinal PDF'i üzerine yazılıyor (pdf-lib + Liberation Sans). Dosyalar: `yeni/teksenpdf.js`, `yeni/yerlesim.json`, `yeni/vendor/`, `yeni/fontlar/`.
- Teksen biçimi hazır şablonlar: kaza tutanağı, refakatçi (engelli/gebe), temsilci atama + eğitim, tespit tutanağı, kök neden, işe dönüş eğitimi, teslim tutanağı (12 şablon: + talimat, puantaj, faaliyet listesi, destek elemanı). "Çıktı biçimi" seçicisinde Teksen formu ve "Genel düzen" seçilebilir.
- Yerleşim üretici betikleri (`yerlesim_uret.py`, `yerlesim_ek.py`) depoda YOK, sandbox'ta; yerlesim.json elle de düzenlenebilir.
- Sıra: kalan şablonlar (destek, talimat, puantaj, faaliyet, mağaza, saha, kaza araştırma, işbaşı + çok biçim), sonra eğitim katılım formu ve "Sınav hazırla" (004.3 / 006.3 formatı) Teksen formatında.
- Risk ekibi ve acil durum ekip listesi için Teksen kaynak PDF yok; genel düzen kalır.

## Yeni sürüm 39 – Teksen biçimi (hazır şablonlar tamam)
- Teksen biçimi artık şu şablonların hepsinde var: kaza tutanağı, refakatçi (engelli/gebe), temsilci atama + eğitim, tespit, kök neden, işe dönüş, teslim, talimat, puantaj, faaliyet listesi, destek elemanı, mağaza tanıtım (2 sayfa), saha kontrol (4 sayfa), kaza araştırma raporu (2 sayfa), işbaşı eğitimi (2 farklı Teksen biçimi seçilebilir).
- Genel düzende kalanlar (Teksen kaynak PDF yok): risk ekibi atama, acil durum ekip listesi.
- teksenpdf.js alan türleri: normal, `ml` (çok satır), `sec` (işaret X, değerin başına göre), `cv` (nokta örtüsü), `on` (ön ek), `bol` (| ile sütunlara böl), `tab` (satırlarda "Ad, telefon").
- SIRADAKİ: (1) Eğitim katılım formu (katilim.js) Teksen biçiminde (004.1/004.4 Word dosyalarını PDF'e çevirip kaynak olarak eklemek gerekir), (2) Sınav hazırla (004.3 / 006.3), (3) işe dönüş formunda "Eğitimi veren" işaretleri, (4) Koton raporu cumartesi 05.12.

## Yeni sürüm 40 – Eğitim katılım formu Teksen biçiminde
- Eğitim katılım formu artık Teksen'in formmgz004.1 ve formmgz004.4 formları üzerine yazıyor (`yeni/ekler/*.pdf`, Word'den PDF'e çevrildi). 12 kişiden fazlası için sayfa çoğaltılır, sıra numaraları düzeltilir. "Çıktı biçimi" kutusundan genel (eski) düzen de seçilebilir.
- SIRADAKİ: Sınav hazırla (004.3 / 006.3), işe dönüş "eğitimi veren" işaretleri, Koton raporu 05.12.

## Yeni sürüm 41 – Sınav hazırla (Teksen sınav kâğıdı)
- Yeni sayfa `#sinav` (`yeni/sinav.js`): Temel İSG (formmgz004.3) ve Acil Durum/Yangın (formmgz006.3) sınav kâğıtları, kişi başına bir sayfa; ad, soyad, görev, firma, yer, tarih forma yazılır. Sorular Teksen formundaki sorulardır (değişmez). PDF yalnız cihaza iner. Dosyalar `yeni/ekler/`.
- Eski uygulamadaki soru bankalı/sertifikalı "Sınav hazırla" taşınmadı (Teksen formatı istendiği için).
- SIRADAKİ: işe dönüş "eğitimi veren" işaretleri; Koton raporu cumartesi 05.12; kalan işler (yıllık plan, iş kazası takibi, DÖF, atama yazıları, personel eşitleme, Akkurtlar, KVKK en sonda).

## Yeni sürüm 44 – İş kazası takibi ve DÖF
- Kerem: uygulamayı yalnız iş güvenliği uzmanı kullanır (eğitimi veren = İGU varsayılan). Yıllık planı yeni uygulamaya TAŞI dedi (sıradaki iş). Teksen yıllık plan formunu sonra yükleyecek.
- Yeni sayfa `#kaza` (`yeni/kaza.js`, kayıt anahtarı `kigu-kaza-v1`, yedeğe dahil): kaza kaydı, açık/kapandı, DÖF (nedenler, düzeltici faaliyet, sorumlu, termin). Her kayıttan tutanak, kaza araştırma, kök neden, işe dönüş formu tek tuşla açılır ve alanlar dolar (`Depo.onDoldur(id,harita)` + `#depo/sablon/<id>`). Ana sayfada kutu. İki cihaz eşitlemesi YOK (yalnız bu cihaz + yedek).
- SIRADAKİ: yıllık planı (eski `p-plan`, index.html satır 3732–4138, anahtar `isg-plan-v2`, yedekte var) yeni uygulamaya taşımak; Koton raporu 05.12.

## Yeni sürüm 45 – Yıllık plan yeni uygulamada
- `#plan` sayfası (`yeni/plan.js`): eski uygulamadaki "Yıllık plan" sekmesinin kodu (index.html 3732–4138) aynen taşındı; ortak seçici (`__pick`) ve PDF yardımcıları (toJpeg/pdfBlob) kopyalandı; `setStatus` ve `offer` yeniden yazıldı (durum satırı + anchor indirme). Kayıt anahtarı eski uygulamayla ortak: `isg-plan-v2` (firma başına ayar), firmalar `isg-firms-v1`. Eski uygulamada plan kodu değişirse burada da değişmeli. Plan şablonu "Resmî form planı" = Teksen resmî eğitim planı formu (yalnız PDF).
- Test: egt/cal × PDF/Word/Excel + resmî form PDF indirildi, hata yok (betikler depoda değil).
- Yıllık plan Teksen formu: Kerem sonra yükleyecek (kontrol etmedi); resmî form planı seçeneği var, aynı mı kontrol edilecek.
- SIRADAKİ: Koton raporu cumartesi 05.12; personel/firma eşitlemesi (önce KVKK hatırlatması); Akkurtlar RD/sertifika; atama yazıları kontrolü; KVKK en sonda; kaza kayıtları için iki cihaz eşitlemesi (şimdilik yok).

## Yeni sürüm 46 – İş kazası kayıtları iki cihazda eşitlenir
- `yeni/kaza-esit.js`: uygunsuzluk işareti eşitlemesiyle aynı düzen (aynı gizli depo ve parola, ayrı dosya `kaza.sifreli.json`, IndexedDB durum anahtarı `kaza`). Kayıt bazında üç yönlü birleştirme: yalnız bir cihaz değiştirdiyse o alınır, ikisi de değiştirdiyse son düzenleme (`g`) kalır. Silme = `silindi:1`. `esitle.js`'e bağlandı (durum satırı, sıfırlama, tur, uyarı).
- Test (sahte depo, iki cihaz simülasyonu): yazma, alma, kapatma, silme, yeni kayıt: hepsi doğru. Gerçek GitHub deposunda henüz denenmedi: Kerem iki cihazda 'Eşitle' sayfasından kontrol etmeli.
- SIRADAKİ: personel/firma eşitlemesi (önce KVKK hatırlatması), Akkurtlar RD/sertifika, atama yazıları kontrolü, KVKK en sonda, Koton raporu 05.12.

## Yeni sürüm 47 – Risk (RD) ve sertifika eski uygulamada kalıyor
- Karar (Kerem "sen karar ver, formatı bozmadan devam et" dedi): Risk (RD) ve Sertifika (İSG) taşınmadı. Gerekçe: eski index.html'de ana betik (≈1400 satır) içine karışık, ortak durum kullanıyor ve 2,4 MB arka plan görseli (`__BG`) gerekiyor; aynen taşımak biçimi bozma riski taşır. Eski uygulama çalışıyor; yeni uygulamanın ana sayfasında "Risk değerlendirme ve sertifika (eski uygulama)" kutusu eski uygulamayı açar.
- SIRADAKİ: Koton raporu 05.12 (belgeler gelince); KVKK en sonda; personel/firma eşitlemesi KVKK kararından sonra. Kerem'in yapacakları: iki cihazda eşitleme denemesi, atama yazıları ve Teksen formlarını gerçek verilerle deneme, Teksen yıllık plan formu karşılaştırması.

## Yeni sürüm 48 – Risk (RD) ve Sertifika (İSG) yeni uygulamada
- Kerem "buraya da taşı" dedi. Yöntem: `yeni/eski.js` (`window.Eski.sayfa(UI,'risk'|'cert')`) eski uygulamayı aynı adreste (`../index.html`) bir çerçevede açar; üst başlık ve sekme çubuğunu gizler, ilgili sekmeyi açar. Böylece biçim birebir aynı kalır; firma, kaşe/imza, logo ve ayarlar aynı tarayıcı kaydını kullandığı için ortaktır. Kod kopyalanmadı (2,4 MB arka plan görseli tekrar yüklenmedi).
- Rotalar: `#risk`, `#sertifika`; menü ve ana sayfa kutuları eklendi. Test: test11.py (iki sayfa açılıyor, sekme çubuğu gizli, hata yok).
- Not: eski uygulama dosyası değişirse bu iki bölüm de değişir; eski `index.html` silinmemeli.
- SIRADAKİ: Koton raporu 05.12; KVKK en sonda.

## Yeni sürüm 49 – Acil durum rehberi ve Görsel afiş yeni uygulamada
- Aynı yöntemle (`Eski.sayfa`) `#acilrehber` ve `#afis` eklendi; menü ve ana sayfa kutuları var. Test: test11.py (4 sayfa açılıyor, hata yok).
- SIRADAKİ: Koton raporu 05.12; KVKK en sonda.

## Yeni sürüm 50 – Resimden yazıya yeni uygulamada
- `#ocr` eklendi (Eski.sayfa yöntemi). Eski uygulamadaki Risk, Sertifika, Acil rehber, Afiş, Resimden yazıya artık yeni uygulamadan açılıyor.
- SIRADAKİ: Koton raporu cumartesi 05.12 (Kerem onayladı); KVKK en sonda.

## Yeni sürüm 51 – Ana sayfa gruplandı, sürüm yazısı düzeldi
- Ana sayfa 5 gruba ayrıldı: Bugün · Ziyaret ve kontrol · Firma ve personel · Eğitim ve evrak hazırlama · Rapor ve sistem. "Hazırlanıyor" yer tutucu kutusu kaldırıldı.
- Sürüm yazısı `yeni/index.html` içindeki `#appver` metninde elle yazılıdır ("Yeni sürüm NN · tarih"); v35'te takılı kalmıştı. HER SÜRÜMDE `sed` ile `?v=` ve `kigu-v` yanında bu yazı da güncellenmeli.

## Yeni sürüm 52 – Evrak kutuları tek grupta
- Ana sayfa ve yan menü aynı 5 gruba ayrıldı: Günlük/Bugün · Ziyaret ve kontrol (kaza dahil) · Firma ve personel · **Evrak** (evrak durumu, deposu, katılım, sınav, sertifika, yıllık plan, risk, rehber, afiş, resimden yazıya) · Rapor ve sistem. "Evrak" kutusu "Evrak durumu" oldu. Telefonda (390 px) ana sayfa gözden geçirildi.

## Yeni sürüm 53 – "Kayıt işlemleri kapalı" kutusu sadeleşti
- Kutu kısaltıldı (tek cümle + "Önce yedek al" / "Kayıtları başlat") ve yalnız ana sayfa, firmalar, firma, pano, personel sayfalarında görünür; evrak, risk, plan, kaza vb. sayfalarda görünmez. Test: test13.py.

## Yeni sürüm 54 – Kullanım rahatlığı (geri oku, sabit alt çubuk, alan uyarısı)
- Kerem şablon verdi (geri oku, ilerleme çubuğu, tek görev, alan altı hata, sabit alt düğme) ve "sen karar ver" dedi. Uygulananlar: (1) ana sayfa dışındaki her sayfada "‹ Ana sayfa" geri bağlantısı (`UI.sayfa` içinde); (2) katılım formu, sınav ve kaza formunda ana düğmeler ekranın altında sabit (`.islemler.alt`, başparmak erişimi); (3) kaza formunda eksik alanın hemen altında turuncu uyarı (`.alan-uyari`) ve zorunlu alanlar (firma/şube, ad, tarih) tamamlanana kadar Kaydet pasif.
- Bilerek yapılmayanlar: yan menü kaldırılmadı, sayfalar tek göreve bölünmedi, ilerleme çubuğu eklenmedi (uygulama adımlı sihirbaz değil; ilk kurulumda gerekirse eklenir).
- Test: test14.py (telefon genişliğinde geri oku, alt çubuk, pasif Kaydet).

## Yeni sürüm 55 – Yeni sürüm bildirimi
- Sayfa açıldıktan 4 sn sonra `index.html` ağdan kontrol edilir; sürüm yazısı farklıysa altta "Yeni sürüm var (Yeni sürüm NN) · Yenile" düğmesi çıkar. Kendiliğinden yenilemez (açık form bozulmasın).

## Yeni sürüm 56 – Genel denetim
- 24 sayfa × 2 ekran boyutu (1300 ve 375 px) gezildi (test15.py): betik hatası ve yatay taşma yok. test2/3/4/7/10 geçti.
- Düzeltilenler: ayarlar sayfasındaki boş "Diğer ayarlar – Hazırlanıyor" kutusu kaldırıldı; sw.js önbellek listesindeki yinelenen teksenpdf kaydı temizlendi (eski yerleşim bozulmadan).
- Doğrulanamayanlar (gerçek veri gerekir): iki cihaz eşitlemesi, form çıktıları, İpekyol kayıtları.

## Yeni sürüm 57 – Teksen'de görünmeyenler
- Kerem: firma adları Teksen sayfalarındaki gibi görünsün (kartlarda Teksen ünvanı; kayıtlı ad notu kalır — kayıtlı adı başlık yapma denemesi geri alındı). Teksen'de görünmeyenler uyarı alsın; arşive öncelik, "sen karar ver".
- Karar: `gorunmeyen()` (uygulama.js): firma düzeyinde hiçbir birimine Teksen kaydı bağlı olmayan firmalar + Teksen'de bulunan firmaların bağlı kaydı olmayan şubeleri. Akkurtlar hariç (Teksen'de yoktur); Teksen verisi yoksa ya da son alım kısmiyse hesaplanmaz. Kartlar turuncu "Teksen'de görünmüyor"; ana sayfada "Teksen'de görünmeyen" kutusu; Firmalar sayfasında "Teksen'de görünmeyenleri arşive al" düğmesi (onaylı kayıt modunda, onay sorusuyla; firma → arşiv, şube → pasif). Hiçbir şey silinmez; "Pasif / arşiv olanları göster" ile geri açılır. Silme yapılmadı.
- Test: test16.py (1 firma + 2 şube bulundu, Akkurtlar etkilenmedi, kayıt silinmedi).
- İpekyol (5 kart): ayrı firma kayıtları, aynı Teksen ünvanını taşıdıkları için aynı başlığı gösteriyordu; çift kayıt değil.

## Yeni sürüm 58 – Firmalar sayfasında toplam döküm
- Firmalar sayfasının üstüne üç kutu: Toplam firma (aktif/pasif/arşiv), Aktif şube (pasif şube sayısı), Teksen'de görünmeyen (firma+şube). Eve Mağazacılık'taki iki kart Kerem'in kararıyla Teksen'deki gibi ayrı kalır. "deneme pc" kaydı Teksen'de yok; v57 kuralıyla "görünmeyen" sayılır ve arşive alınabilir.

## Ek (03.12.2026): Koton cevapları — yukarıdaki son "buradan devam et" bölümüyle birlikte geçerli
- Kerem: Koton belgeleri cumartesi (05.12) hazır olacak. Teksen'deki güncel Koton uygunsuzlukları uygulamaya **alındı** (Kerem'in beyanı; asistan sayıları görmedi).
- Hâlâ cevapsız: Koton'un istediği hazır rapor formu (şablon) var mı, elde mi, dosya türü ne. Cevap gelmeden Koton için kod yazılmaz.
- Belgeler ve form gelince: önce form başlıklarının incelenmesi ve plan, onay; sonra doldurma.

## Ek (03.12.2026, 12.55): Koton formu ve başlama kuralı — son "buradan devam et" bölümüyle birlikte geçerli
- Kerem: Koton formu mağazaya göre **değişiyor**; Word, Excel ve PDF türlerinin hepsi var. Henüz asistana verilmedi.
- **Koton işine Kerem "yap" demeden başlanmaz** (ne inceleme, ne plan, ne kod). Belgeler 05.12'de hazır olacak.
- Form mağazaya göre değiştiği için "tek şablon" varsayımı geçersiz; başlangıçta her form tipi ayrı incelenmeli.

## Yeni sürüm 59 – Ana sayfa sadeleşti (03.12.2026, Kerem onayıyla)
- Kerem: ana sayfada çok düğme var; sistemi kontrol et, eksik/fazla düğmeleri düzenle. Onayladı: "Sık kullanılanlar" 6 kutu (Ziyaret takvimi, Ziyaret, Firmalar, Teksen verisi al, Evrak deposu, Raporlar) + 4 kapalı başlık "Diğer işlemler" (Ziyaret ve kontrol; Firma ve personel; Evrak; Rapor ve sistem).
- Yapıldı: `uygulama.js` anaSayfa(), `index.html` CSS (`.ana-grup`, `.ana-oge`). Hiçbir sayfa silinmedi; yan menü aynı. Yedek 7 günü geçtiyse "Bugün" içinde "Yedek alın" uyarısı; KVKK ve eşitleme sorunu işaretleri "Rapor ve sistem" başlığında uyarı renginde. Kayıt ve eşitleme kodu değişmedi.
- Test (uydurma veri, yerel sunucu, 1300 ve 375 px): 108/108. 23 sayfa açılıyor, yatay taşma ve konsol hatası yok, ana sayfadaki her bağlantı bilinen bir sayfaya gidiyor, yan menüdeki her sayfaya ana sayfadan ulaşılıyor. Teksen verisi yüklü haliyle ana sayfa ve gerçek cihaz **denenmedi**. Betik depoda değil.
- Koton: Kerem "yap" demeden başlanmaz; form mağazaya göre değişiyor (Word, Excel, PDF); belgeler 05.12.

## Yeni sürüm 60 – "Teksen'de görünmeyen" listesi (03.12.2026, Kerem onayıyla)
- Ana sayfadaki ve Firmalar sayfasındaki "Teksen'de görünmeyen" kutusuna dokununca tek liste açılır: firmalar ("Firma · hiçbir birimi Teksen'de görünmüyor") ve şubeler ("Firma › Şube"); satıra dokununca firma sayfası veya şube panosu açılır. Hesap kuralı (`gorunmeyen()`) değişmedi: Akkurtlar, pasif, arşiv hariç; Teksen verisi yok/kısmi ise açıklama yazar. Kayıtlara dokunulmadı.
- Test (uydurma veri, yerel sunucu, 1300 ve 375 px): 20/20 yeni, 108/108 sürüm 59 gezintisi. Gerçek veri ve gerçek cihaz **denenmedi**. Betikler depoda değil.
- Koton: Kerem "yap" demeden başlanmaz; form mağazaya göre değişiyor; belgeler 05.12.

## Yeni sürüm 61 – Görünmeyen listesinde olası neden (03.12.2026, Kerem onayıyla)
- "Teksen'de görünmeyen" listesinde her satırda olası neden yazar (`gmNeden`, `uygulama.js`): SGK sicil no kayıtlı değil / kayıtlı SGK no Teksen verisinde yok / SGK no Teksen'de var ama başka yere bağlı; ayrıca ad benzerliği olan bağlanmamış Teksen kaydı varsa adı ve sicili. Yalnız okuma; tahmindir; kayıt değişmedi.
- Test (uydurma veri, 1300 ve 375 px): 22/22 (benzer adlı kayıt durumu dahil) ve 108/108 sayfa gezintisi. Gerçek veri denenmedi.
- Kerem sürüm 60 listesini gerçek veride denedi: beklenen firmalar çıktı. Sıradaki işi asistan seçecek, Kerem onaylayacak; Koton'a "yap" denmeden başlanmaz (belgeler 05.12, form mağazaya göre değişiyor).

## Yeni sürüm 62 – Sol menü kapanır gruplar (03.12.2026, Kerem onayıyla)
- Bilgisayardaki sol menüde "Ziyaret ve kontrol", "Firma ve personel", "Evrak", "Rapor ve sistem" kapanır gruplar (`<details>`); Ana sayfa ve Bugün üstte açık. Açılışta kapalı; içinde bulunulan sayfanın grubu kendiliğinden açılır. Eşitleme/onay uyarısı işareti grup kapalıyken başlığın yanında görünür. Sayfa/bağlantı silinmedi; telefon düzeni değişmedi. Kerem menüden çıkarılacak sayfa istemedi.
- Test (uydurma veri, 1000/1300/1920 px): 27/27 yeni, 108/108 sayfa gezintisi. Gerçek cihazda denenmedi.
- Koton: Kerem cumartesi (05.12) "yap" diyecek; o zamana kadar başlanmaz.

## Yeni sürüm 63 – Sınav soruları satırlarına "Sınav hazırla" (03.12.2026, Kerem onayıyla)
- Evrak deposu / Hazır formlar: "Sınav Soruları" iki dosyasında (004.3, 006.3) "Doldurulabilir karşılığı yok" yerine "Sınav hazırla" düğmesi `#sinav` sayfasına gider (`depo.js` ESLE 4. alan, `K.git` `h`). 27 satırda "Doldur", 2 satırda "Sınav hazırla".
- Test (uydurma veri, 1300 ve 375 px): 12/12; 108/108 sayfa gezintisi. Gerçek cihazda denenmedi.
- Kerem'in cevabı: "depodaki formların biçimi" sorusuna yönelikti; Teksen biçimi olmayan iki şablon (risk ekibi atama, acil durum ekip listesi) için örnek vereceğini söyledi. Acil durum ekip listesi örneği (fotoğraf, sohbette; **depoya konmadı**: imza, kaşe ve firma bilgisi içerir) geldi.

### Acil durum ekip listesi (EK-1) örneği: PLAN ONAY BEKLİYOR, kod yazılmadı
- Örnek düzen (yalnız yapı): üstte başlık kutusu (sol logo, ortada "İş Sağlığı ve Güvenliği Acil Durum Planı", sağda Hazırlanma Tarihi / Geçerlilik Tarihi / Revize Tarihi / Revize No); "EK-1"; "1. ACİL DURUM EKİPLERİ"; beş renkli tablo: A Genel Koordinasyon (mavi), B Yangın Güvenlik ve Söndürme (turuncu-kırmızı), C İlk Yardım (yeşil), D Tahliye ve Kurtarma (sarı), E Koruma (koyu mavi); sütunlar Adı Soyadı, Ekipteki Görevi, İşyerindeki Görevi, İrtibat No, İmza; her tabloda Başkan / Başkan Yrd. / Üye satırları; altta dört imza yeri (İş Güvenliği Uzmanı, İşyeri Hekimi, Çalışan Temsilcisi, İşveren Vekili); sayfa altı yazısı ve "Sayfa x / y". Örnekte A tablosunun ilk satırı "Mağaza Müdürü" ile önceden dolu.
- Öneri: mevcut `b-ekiplist` yerine/yanına bu düzende yeni şablon; tarih ve revize alanları elle (geçerlilik süresi otomatik hesaplanmaz); firma logosu seçmeli; imza/kaşe görseli eklenmez. Kişiler "Sistemden doldur" ile gelir (T.C. no, telefon, imza doldurulmaz).

## Yeni sürüm 64 – Risk ekibi atama ve acil durum ekipleri (EK-1) için hazır PDF biçimi (03.12.2026, Kerem onayıyla)
- Kerem iki örnek verdi: (1) acil durum ekip listesi fotoğrafı, (2) risk ekibi atama formu Word dosyası. İkisi de depoya **konmadı**.
- Risk ekibi örneğinin üst kısmında **başka bir firmanın logosu** vardı (Teksen'in değil, müşterinin formu). Logo, kişi adları, telefonlar ve dosya bilgisi çıkarılarak boş kaynak PDF üretildi (`ekler/formrisk-ekip-atama.pdf`, kontrol: görsel yok, ad/telefon yok). Logo kutusu boş.
- Acil durum ekipleri (EK-1): fotoğraftaki düzenden (5 renkli tablo, Başkan/Başkan Yrd./Üye, dört imza yeri) çizilmiş **yeni** şablon `b-acilekip` ve `ekler/formek1-acil-ekip.pdf`; tüm satırlar boş (Kerem: unvanlar değişiyor). Marka/logo/imza/kaşe yok. Satır sığması: her ekipte en fazla 3 kişi; fazlası için uyarı verir, "Genel düzen" seçilir.
- Kod: `yerlesim.json` (`b-acilekip`, `b-riskekip`, seçenek adı "Standart biçim (hazır PDF)"); `teksenpdf.js` tablo (`grid`) ve `son` desteği; `depo.js` kaynak `url`'den okunur, tablo alanlarının değerleri çıktıya geçer. Risk ekibinde TC varsa "Ad / TC" birlikte yazılır; TC otomatik doldurulmaz.
- Eski "Acil Durum Ekip Listesi" şablonu duruyor; yeni EK-1 ile yan yana (Kerem'e sorulacak: eskisi kalsın mı).
- Test (uydurma veri, 1300 px): iki PDF üretildi ve gözle kontrol edildi, fazla satır uyarısı çıktı; 108/108 sayfa gezintisi, 12/12 depo. Gerçek cihazda ve gerçek veride denenmedi.

## Yeni sürüm 65 – Ekip listesi şablonlarının adları (03.12.2026, Kerem onayıyla)
- Kerem: iki şablon da kalsın, adları farklı olsun. Adlar: "Acil Durum Ekip Listesi (genel düzen)" (eski, `b-ekiplist`) ve "Acil Durum Ekipleri EK-1 (renkli tablolar)" (yeni, `b-acilekip`). Kerem iki PDF'te şu an sorun görmedi.
- Test: adlar seçicide görünüyor; 108/108 sayfa gezintisi. Sıradaki iş seçimi asistanda; Koton'a Kerem cumartesi (05.12) "yap" deyince başlanır.

## Yeni sürüm 66 – Cihaz farkı sayfası, yalnız okuma (04.12.2026, Kerem onayıyla)
- Kerem'in cevapları: KVKK/kapsam onaylandı (firma/şube, personel adı-görevi-eğitim tarihi eşitlenecek; T.C., engel, gebelik cihazda kalacak), eşleşme isimle, değişiklik günlüğü + önizlemeli ilk eşitleme yöntemi onaylandı, personel/firma eşitlemesi Koton'dan **önce**. Teksen verisini hem eski hem yeni uygulamada yapıştırıyor. Telefonda ve bilgisayarda elle eklenen kayıtların ayrı durup durmadığına "sonra bakacak".
- Bulgu: firma/şube/personel numaraları (id) cihaza özgü rastgele; kayıtlarda değişiklik saati yok; firma kaydı (`isg-firms-v1`) ve personel (`isg-evrakp-v1`, anahtar `firmaId|şube`) eski uygulamayla ortak. Bu yüzden eşleşme ad üzerinden olacak ve kayıt bazında "son değişiklik" mümkün değil.
- Yapıldı (yalnız okuma): `yeni/fark-esit.js`, `#fark` "Cihaz farkı" (menü: Rapor ve sistem; ana sayfa: Diğer işlemler > Rapor ve sistem). "Karşılaştır" bu cihazın adlarını (firma, şube, kişi adı soyadı, görev) şifreli olarak gizli depoya `fark.sifreli.json` dosyasına yazar (her cihaz yalnız kendi girdisini), diğer cihazın son özetini okuyup farkı listeler. Hiçbir firma/şube/personel kaydı değişmez. T.C., engel, gebelik, eğitim, ziyaret özete girmez. Uygulamadaki KVKK metni güncellendi (madde: Eşitleme).
- Test (uydurma veri, taklit GitHub, tek tarayıcıda iki cihaz taklidi): 14/14 (fark listeleri, büyük/küçük harf, görev farkı, kayıtlar değişmedi, özette T.C./engel yok, 409 yeniden deneme, kurulu değilse uyarı); 112/112 sayfa gezintisi; 27/27 menü. Gerçek GitHub, gerçek veri ve iki gerçek cihazda denenmedi.
- Sıradaki: Kerem iki cihazda "Cihaz farkı"na basıp sonucu söyler (önce bir cihazda, sonra diğerinde, ilk cihazda tekrar). Sonuca göre eşitleme: değişiklik günlüğü (ekleme/düzenleme/silme, ad ile eşleşme, silme işaretli, ilk eşitleme önizlemeli, önce yedek, Akkurtlar hariç; eski uygulamadaki değişiklikler izlenmez). Sonra Koton ("yap" denince; belgeler 05.12).

## Sürüm 67 (04.12.2026) — sayfa sadeleştirme ve genel arama
- Karne: firma satırında 7 büyük kutu yerine 7 renkli nokta + "Dikkat: ..." yazısı; ilk 20 firma, "Daha fazla göster"; PDF/Yazdır/Excel tek "İndir / yazdır ▾" menüsünde (telefonda 16,6 → 4,7 ekran).
- Depo (hazır formlar): "Doldur" tek ana düğme; "Boş formu aç / indir" her satırda "Diğer" altında.
- Firmalar: ilk 24 kart, "Daha fazla göster".
- Plan: PDF/Word/Excel tek "Planı indir ▾" menüsünde. (Ölçümdeki 138 düğme kapalı "Konuları ve ayları düzenle" bölümündeydi; gerçekte kapalı.)
- Katılım formu: içerik ve katılımcı kutuları küçüldü.
- Ana sayfa: genel arama (firma, şube, kişi, hazır form adı, sayfa adı); yalnız okur. Kişi/form sonucu ilgili sayfayı açar (kişi ve form adı önceden doldurulmaz).
- Bekleyenler: Kerem'in "Cihaz farkı" sonucu → eşitleme tasarımı; Koton yalnız "yap" denince; Depo gerçek cihazda kontrol.

## Sürüm 68 (04.12.2026)
- Depo hazır formlar 4 açılır gruba ayrıldı: Eğitim/katılım/sınav (15), Atama yazıları (4), İş kazası (4), Mağaza/saha/diğer (6). Arama yapılınca gruplar açık gelir.
- Ana sayfa aramasında kişi veya form sonucuna dokununca Personel / Depo sayfasının arama kutusu o adla dolu açılır (window.AraOn ile tek seferlik aktarım).
- Kerem v67'yi kullandı, sorun görmedi. Bekleyenler: Cihaz farkı sonucu; Koton yalnız "yap" denince.

## Sürüm 69 (04.12.2026) — "Eksikleri bu cihaza ekle" (yalnız ekleyen birleştirme)
- Kerem'in Cihaz farkı sonucu (04.12 07:17–07:23): telefon 54 firma/152 şube/2 kişi; bilgisayar 36 firma/79 şube/8 kişi. Telefonda 19 firma bilgisayarda yok, bilgisayarda 1 deneme firması telefonda yok; kişiler çoğunlukla bilgisayarda.
- Cihaz farkı sayfasına "Eksikleri bu cihaza ekle" eklendi (fark-esit.js: eksikSay, ekle). Yalnız EKLER: diğer cihazda olup burada olmayan firma, şube, kişi (ada göre; i/ı farkı yok sayılır). Var olan kayıt değişmez, silme yok, üzerine yazma yok. Kayıtlar Kayit modülünden geçer.
- Şartlar: "Yedek aldım" onayı + bu cihazda son 24 saatte yedek (isg-lastbk); confirm penceresi; Akkurtlar özetten ve eklemeden dışarıda; T.C./engel/gebelik taşınmaz. SGK kabul edilmezse kayıt SGK'sız eklenir ve ekranda bildirilir.
- Özete artık SGK no, adres (firma/şube) ve kişinin işe giriş tarihi de giriyor (KVKK metni güncellendi). Her iki cihazda v69 açılıp "Karşılaştır"a yeniden basılmalı ki yeni özet gitsin.
- Henüz yapılmayan: silme işaretleri, değişiklik günlüğü (sürekli eşitleme). Önce bu tek seferlik birleştirme denenecek.

## Sürüm 70 (04.12.2026)
- "Eksikleri bu cihaza ekle": yedek yoksa Ayarlar'a yönlendirmek yerine aynı yerde "Yedeği şimdi indir" düğmesi çıkar (Yedek.indir, isg-lastbk güncellenir); sonra düğmeye yeniden basılır. Kerem'in isteği.

## Sürüm 71 (04.12.2026) — silme işaretleri
- Kerem'in sonucu: v69/v70 ile "Eksikleri ekle" yapıldı; iki cihazda "Fark yok" göründü (telefonda DENEME PC yok, bilgisayarda iki deneme firması var diye bildirdi; tutarsızlık, yeniden Karşılaştır ile doğrulanacak).
- Özete `silinen` listesi eklendi (Kayit çöp kutusu, 30 gün: kişi, şube, firma adları; Akkurtlar yok). Yeni: fark-esit.js silinenOzet, silinecekler, sil, engel.
- "Bu kayıtları burada da sil": diğer cihazda silinmiş ve burada duran kayıtlar listelenir; onay + yedek (son 24 saat, aynı sayfada indirme düğmesi) şartıyla Kayit.kisiSil/yerSil ile (geri alınabilir) silinir. Önce kişi, sonra şube, sonra firma. Teksen kaydı bağlı olan atlanır ve bildirilir.
- "Eksikleri ekle" bu cihazda silinmiş (30 gün) kayıtları diğer cihazdan geri EKLEMEZ (engel).
- Bilinen sınır: silme işareti 30 gün; diğer cihazda silinip burada yeniden kullanılan kayıt, silme onayında görülmeli (uyarı yazısı var). Firma silinince kişileri depoda kalır ama görünmez (uygulamanın mevcut davranışı).
- Sıradaki: değişiklik (görev/SGK/adres) için satır satır "diğerinin değerini al"; Koton yarın (Kerem "yap" derse).

## Sürüm 72 (04.12.2026)
- Kerem bilgisayarda v71'i denedi: telefonda silinen DENEME TELEFON, bilgisayarda "Diğer cihazda silinmiş, bu cihazda hâlâ duran 1 kayıt" olarak göründü (silme işareti çalışıyor; silmeyi henüz onaylamadı).
- Cihaz farkı alt yazısı düzeltildi (silme artık var); sayfa altı yazısı kısaldı.

## Cihaz eşitleme sonucu (04.12.2026 07:52) — buradan devam et
- Kerem silme işaretini denedi: "Bu kayıtları burada da sil" çalıştı, iki cihazda "Fark yok", silinen firma "Silinenler"de görünüyor. Ekleme + silme eşitlemesi (v69–v72) gerçek verilerle doğrulandı.
- Kararlar (Kerem "sen karar ver" dedi): "diğerinin değerini al" (görev/SGK/adres değişikliği) Koton'dan SONRA yapılacak. Koton yıl sonu raporuna Kerem "yap" deyince başlanacak (belgeler cumartesi 05.12 hazır; mağaza başına form farklı; Word/Excel/PDF; önce her form türüne ayrı bakılır).
- Kalan: DENEME PC firması bilgisayarda duruyor (telefonda yok; sorun değil, istenirse bilgisayarda silinir); sonraki iş kuyruğu: eğitim, planlar, tutanaklar, iş kazası, DÖF; atama yazıları ve tahliyede refakat; Akkurtlar işleri; KVKK soruları en son. Gerçek cihaz kontrolleri: Teksen gerçek alım, dosya kütüphanesi okuma testi.

## Kuyruk düzeltmesi (04.12.2026) — GERÇEK KALANLAR (önceki "Onaylı sırada daha sonra" satırları ESKİDİR)
- Zaten YAPILDI: eğitim katılım formu + sınav hazırla (v33–v40, v63), tutanak ve atama formları Teksen biçiminde (depo), iş kazası + DÖF (v44, `#kaza`), kaza kayıtlarının iki cihaz eşitlemesi (v46, kaza-esit.js, eşitleme sayfasında bağlı), yıllık plan (`#plan`), personel/firma/kişi eşitleme: ekleme + silme işaretleri (v69–v72, gerçek verilerle doğrulandı).
- GERÇEKTEN KALAN: (1) Koton yıl sonu raporu — Kerem "yap" deyince (belgeler Cumartesi 05.12); (2) "diğerinin değerini al" (görev/SGK/adres değişikliği) — Koton'dan sonra; (3) atama yazılarını gerçek verilerle deneme (Kerem); (4) Teksen yıllık plan formu (Kerem yükleyecek); (5) "tahliyede refakat" ve "Akkurtlar işleri (RD/sertifika)" — içerikleri belirsiz, Kerem'e soruldu, cevap bekleniyor; (6) KVKK soruları — en son; (7) Kerem'in gerçek cihaz kontrolleri: Teksen gerçek alım, dosya kütüphanesi okuma testi.

## Kararlar (04.12.2026 08:00, Kerem cevapladı)
- Tahliyede refakat = engelli/gebe personele tahliyede refakat. İşyerlerinde Acil Durumlar Yönetmeliği (tahliye maddesi, 2021 değişikliğiyle) bunun için tedbir istiyor; acil durum planında belirtilir. Mevcut iki atama yazısı (formmgz008.1 engelli, 008.2 gebe) yeterli; ayrı tahliye refakat LİSTESİ yapılmayacak (Kerem: "sen karar ver"). Kalan küçük iş: atama yazılarında personel ve refakatçiyi listeden seçtirip ad/görevi doldurma (Kerem'e soruldu, cevap bekliyor).
- "Akkurtlar işleri" = firmaya özel risk değerlendirmesi ve sertifika için kullanılıyor. Bu sayfalar yeni uygulamada eski biçimiyle zaten çalışıyor (eski.js). "Onaysız dokunma" kuralı gereği iş kuyruktan çıkarıldı; eksik görülürse Kerem bildirir.

## Sürüm 73 (04.12.2026)
- Depo > Form şablonları > "Sistemden doldur": üçüncü seçim "Refakatçi" eklendi. Engelli/gebe refakatçi atama yazılarında (008.1, 008.2) personel ve refakatçinin adı, görevi listeden gelir; personel ile refakatçi aynı kişi seçilirse uyarı çıkar. Engel durumu, gebelik süresi, T.C., telefon, imza doldurulmaz (KVKK). Hiçbir şey yazılmaz, yalnız okunur. Sahte veriyle test edildi.
- Kerem'in isteği: "her uygulama bağımsız olsun" (eski ve yeni uygulama). Aynı adreste ortak localStorage kullandıkları için teknik olarak bağımsız değiller; Kerem'e açıklanıp onay isteniyor, yapılmadı.

## Sürüm 74 (04.12.2026) — "Diğerini al" (değişiklik eşitleme)
- Cihaz farkı sayfasında, ada göre eşleşen kayıtlarda iki cihazdaki farklı değerler satır satır listelenir: kişinin görevi ve işe giriş tarihi, firma/şube SGK no ve adresi (fark-esit.js: degisenler, degerAl). Zaman bilgisi olmadığı için hangisinin yeni olduğu bilinmez; her satırda "Diğerini al" ile Kerem seçer, confirm penceresi gösterilir.
- Şartlar: yedek onayı + son 24 saatte yedek (aynı sayfada indirme düğmesi); Akkurtlar değişmez; diğer cihazda boş olan değer alınmaz (boşaltma yok); yalnız o alan değişir (T.C., eğitimler korunur); değişiklik Kayit.firmaDuzenle/subeDuzenle/kisiYaz'dan geçer. İlk 40 fark görünür.
- Sahte veriyle test edildi (3 alan alındı, T.C. korundu, Akkurtlar atlandı). Gerçek cihazda Kerem deneyecek.
- Koton hariç kalan iş bitti. Kalanlar: Koton (Kerem "yap" deyince, belgeler Cumartesi 05.12), KVKK soruları (en son), Kerem'in gerçek cihaz kontrolleri.

## Sürüm 75 (04.12.2026) — yıllık değerlendirme raporu ve eğitim planı sütunları
- Kerem yıllık çalışma/eğitim planı ve değerlendirme raporu örnekleri verdi (sohbette; **depoya konmadı**: firma ve kişi bilgisi içerir). "Yönetmeliğe uygun hazırla, yine örnek vereceğim." Onayladı: yeni sayfa (A); eğitim planı sütunları (asistan karar verdi: yapıldı); sağlık satırları boş kalsın, hekimden bilgi gelirse kullanıcı ayrıca girebilsin.
- Yeni: `yeni/degerlendirme.js`, `#degerlendirme` "Yıllık değerlendirme raporu" (Evrak grubu). EK-2 düzeni: 11 hazır satır + ek satırlar, üç imza yeri; PDF ve Word. Kayıtlardan öneri (Teksen risk/acil durum dosya tarihi, kontrol takvimi, kişi eğitim tarihleri, tatbikat, ziyaret, kaza sayısı; ad aktarılmaz). "Sonuç ve yorum" hiç doldurulmaz. 3–9 satırları yalnız "Hekimden gelen bilgiler" bölümünden girilir. T.C. biçiminde sayı varsa çıktı verilmez. Akkurtlar, pasif, arşiv yok.
- Kayıt: `kigu-deger-v1` (yalnız bu cihaz + yedek; geri yüklemede birleştirilir). İki cihaz eşitlemesi YOK.
- `pdfindir.js` ve `rapor.js word`: isteğe bağlı `imzalar`; Word hücrelerinde satır sonu. `plan.js`: yeni planlarda "Yer, Katılımcılar, Hedef" sütunları açık (daha önce kaydedilmiş planlar değişmez).
- Yönetmelik kontrolü: eğitim yönetmeliği (RG 02.04.2026, 33212) md.11 yıllık programda konu, tarih, yer, süre, katılımcı, hedef/amaç ister (resmî olmayan kopyadan). EK-2 sütun ve satırları 27.12.2024 öncesi bir kopyadan alındı; mevzuat.gov.tr açılamadı — güncel resmî EK-2 ile karşılaştırılmalı.
- KVKK hatırlatma listesine ek (10. madde): değerlendirme raporu bu cihazda ve yedekte durur; hekim bilgisi yalnız toplu yazılmalı.
- Test (uydurma veri, yerel sunucu, 1300 ve 375 px): 29/29 (öneri, kayıt, yedek gidiş-dönüş, PDF/Word, plan çıktıları, 25 sayfa gezintisi); PDF ve Word gözle bakıldı. Gerçek veri ve gerçek cihaz **denenmedi**. Betikler depoda değil.

## Buradan devam et (Sürüm 75, 04.12.2026 gece)
- Sıradaki: Koton yıl sonu raporu — Kerem "yap" deyince (belgeler cumartesi 05.12; mağaza başına form farklı, Word/Excel/PDF; önce her form türüne ayrı bak). Koton'dan sonra KVKK soruları.
- Kerem'in denemeleri (onayladı): "Diğerini al"; atama yazıları ve refakatçi; Teksen gerçek alım; dosya kütüphanesi (Kerem `isg-kutuphane`'ye `aaaa - Yıllık Çalışma Planı - 2026.pdf` koyacak; asistan yalnız okur); yeni değerlendirme raporu gerçek veride.
- Kerem değerlendirme raporu için yeni örnekler verecek. Eski ve yeni uygulama ortak kayıtla kalacak (asistan kararı).
- Çalışma ve yeni sohbet kuralları geçerli.

### Ek (04.12.2026, 23.27)
- Kerem "sen karar ver" dedi. Asistanın kararı: önce Koton (Kerem "yap" deyince; her form türünden birer örnek sohbete eklenecek; kişi bilgisi içeren dosya depoya/kütüphaneye konmaz). Değerlendirme raporunun yeni örnekleri Koton'dan sonra. Sohbet uzadığı için yeni sohbete geçilmesi önerildi.

### Ek (05.12.2026 sabah) — dosya kütüphanesi okuma testi
- Kerem `isg-kutuphane` (gizli) deposuna `aaaa - Yıllık Çalışma Planı - 2026.pdf` yükledi (05.12 00:15). Asistan yalnız okudu; o depoda değişiklik yapılmadı.
- Sonuç: **başarılı**. 1 sayfa yatay A4; başlık, üst bilgiler, sütunlar (Faaliyet, Sorumlu, Açıklama, Ocak–Aralık), 14 faaliyet satırı ve Türkçe harfler doğru okundu. Ay kutuları boş. Kişi adı, T.C. no, telefon, imza, kaşe görülmedi (SGK no uydurma varsayıldı).
- Denenmedi: taranmış PDF, fotoğraf, Word, Excel okuma. "Dosya kütüphanesi okuma testi" bekleyenlerden çıkarıldı.
- Koton: Kerem 05.12 00:25'te "evet. yarın" dedi. Henüz "yap" demedi ve örnek form eklemedi; başlanmadı.
- Kalan denemeler: değerlendirme raporu (gerçek veri), atama yazıları ve refakatçi, "Diğerini al", Teksen gerçek alım.

## Sürüm 76 planı (05.12.2026) — Koton yıl sonu raporu (Kerem onayı: "sadece Koton için hazırla ve başla")
- Kerem: veriler "Teksen verisi al" ile gelenden; periyodik kontrol sonuçları için yükleme alanı (Excel, PDF, Word). Biçim: 2026 Değerlendirme Planı Excel'i, "Yıl Sonu Özeti (2)" sekmesi. Diğer firmaların biçimi farklı olabilir; yalnız Koton yapılacak.
- Sonraki sıra (asistan kararı): yıllık değerlendirme raporu, yıllık plan, risk/acil durum ve diğer belgeler (Teksen'de belge kaydı var, içerik yok). E-posta taslağı istenmedi.
- Koton belgeleri depoya veya kütüphaneye konmaz (şablon, periyodik tablo, raporlar cihazdan seçilir). Uygunsuzluklarda Teksen durumu esas.

## Sürüm 76 yayında (05.12.2026) — Koton yıl sonu raporu
**Koton'un talimat mesajı (05.12 12:37, özet):** formun başlıkları değiştirilmez; Excel ya da elle doldurulur; "Sağlık" bölümünü hekim ayrıca doldurur (EK-2 sayıları dahil hiçbir şey eklenmez); uzman kaşe-imza atıp tarar, işveren vekili (bölge müdürü) imzası için mağazada bırakılabilir; sonra yazılım sistemindeki "Yıllık Değerlendirme Raporu" bölümüne eklenir; **Aralık sonuna kadar, her mağaza ayrı**.
**Yapılan:** `yeni/koton.js`, `#koton` (Evrak). Boş formu ve periyodik kontrol tablosunu cihazdan seçer; Koton mağazaları Teksen kayıtlarından (SGK eşleşmesi, 21+ hane); adres, çalışan, eğitim tarih/kişi, 2026 tespit/kapalı/devam (Teksen durumu) otomatik; elle seçimler yeni tabloyla ezilmez; kusur giderme tarihi/belge; mağazaya PDF/Word/Excel dosyası ekleme (içinden okunmaz); tek Excel veya tümü zip. "Yıl Sonu Özeti (2)" doldurulur, diğer sekme gizlenir; Sağlık hücrelerine yazılmaz. Kayıt `kigu-koton-v1` + IndexedDB `kigu-koton`; yedeğe girer, geri yüklemede birleştirilir; **cihaz eşitlemesi yok**.
**Test:** uydurma Teksen verisi + Kerem'in boş formu ve tablosu (yalnız oturumda); indirme, zip, kalıcılık, T.C. engeli, yedek→boş cihaz, 375 px. LibreOffice ile görüldü; **gerçek Excel'de ve gerçek Teksen verisiyle denenmedi.**
**Kerem'in yapacağı:** İstiklal'de dene. Tabloda İstiklal için termografik ve yangın koruma "Kapsam dışı" ama uygun raporları var (29712, 25517) — düzelt. Yorum metnindeki "iş emri açıldı" ifadesi doğrulanmadı (giderme belgesi yok). Eğitim konusu Teksen'den gelmiyor. Elektrik ve topraklama kusurları açık.
**Sıradaki:** yıllık değerlendirme raporu, yıllık plan, risk/acil durum belgeleri (Teksen önceliği).

## Sürüm 77 (05.12.2026) — Koton: otomatik taslak, son kontrol ve onay, seçili indirme
- Kerem onayladı: otomatik doldurma; forma ekstra açıklama yazılmaması; "Genel değerlendirme ve ilave açıklamalar" taslağı; son kontrol ve onay (boş alanla onay serbest, uyarıyla); onaylayan adı yalnız uygulamada; tek tek veya seçili mağazaları toplu indirme.
- `yeni/koton.js`: genel not taslağı kayıtlardan (eğitim tarihi, uygunsuzluk sayıları, uygun olmayan kontroller, 2027 öncelikleri; sağlık yok). Periyodik açıklamaya yalnız giderilme tarihi yazılmış kusur satırı eklenir. "Son kontrol" ekranı (boş alanlar işaretli). Onaysız Excel inmez; formdaki bilgi veya boş form değişirse onay düşer. "4. Onay ve indirme" listesi.
- Test (uydurma Teksen ve tablo verisi, gerçek boş form yalnız oturumda): onaysız indirme kapalı, onay düşmesi, tek ve seçili indirme, 375 px, konsol hatası yok; Excel LibreOffice ile gözle bakıldı. **Gerçek Teksen verisi, gerçek Excel ve gerçek cihaz denenmedi.**
- Sıradaki: Kerem Koton'u deneyecek, sorunlar düzeltilecek. Sonra Koton dışı yıllık değerlendirme raporunun otomatik doldurulması (onaylı), yıllık plan, risk ve acil durum belgeleri.

## Sürüm 78 (05.12.2026) — Şube ortak bilgileri (1. adım)
- Yeni `yeni/ortak.js`, `#ortak` ve `#ortak/fid/sube`: işveren vekili, uzman, hekim, çalışan temsilcisi, kadın, erkek, alan. İmza adları seçili şubelere toplu uygulanır (farklı değer varsa onay sorar); şubede tek tek değiştirilir. Şube sayfasında kutu; menü ve ana sayfa bağlantısı. Akkurtlar, pasif, arşiv yok. Kayıt `kigu-sube-v1`, yedeğe girer, cihaz eşitlemesi yok.
- Koton raporu ve yeni yıllık değerlendirme raporu boş alanları buradan alır; raporda elle yazılan önceliklidir. Bilgi değişirse Koton onayı düşer.
- Test (uydurma veri): toplu uygulama, şubede değiştirme, T.C. engeli, Koton'a aktarım, yedek, 375 px, konsol hatası yok. Gerçek veri ve gerçek cihaz **denenmedi**.

## Yeni sohbete devir (05.12.2026, 17.35) — buradan devam et
- Kerem'in yeni isteği: süreç hızlansın; ne yapılacağını kısaca göster, "yap" deyince yap.
- Onaylanan plan (bütün firmalar): (1) şube ortak bilgileri — YAPILDI. (2) Yeni **Firma → Şube → Personel → Evraklar** ekranı, Firmalar sayfasının yerine; ana sayfadan sonra kolay anlaşılır; bilgisayarda sütunlar, telefonda sırayla. Sıralı yol: firma bilgisi → şube → şube bilgisi → evraklar, "Tamam/Eksik"; eksiğe basınca ilgili sayfa, firma/şube mümkünse seçili. Belgeler penceresindeki satırlar da tıklanır (Risk → #risk; Acil durum → #acilrehber; Çalışma/Eğitim → #plan; Değerlendirme → Koton mağazasında #koton son kontrol, diğerlerinde #degerlendirme; Tatbikat → planlarla aynı yerde; İSG Katip → var/yok). Durumlar: Güncel, Yaklaşıyor, Dolmuş, Eksik. Teksen bilgisi değiştirilmez; düzenle/sil yalnız elle girilende; kişi fotoğrafı yok; sağlıkta yalnız muayene tarihi ve sonraki tarih. Akkurtlar'a dokunulmaz. (3) Hazırlanmayan belgeler için Var/Yok + tarih + not. (4) Tatbikat planı otomatik taslak (yangın, deprem, ilk yardım gerektiren iş kazası, su baskını), Yıllık plan sayfasında; Kerem senaryo örneği verecek (kişi bilgisi olmadan).
- Ekran örneği Kerem'in sohbette gönderdiği görsel (depoda yok): yalnız kullanım mantığı için.
- Bekleyen: Kerem'in Koton denemesi (gerçek veri); sonra yıllık değerlendirme raporunun otomatik doldurulması (onaylı), risk ve acil durum belgeleri.
- Risk ve acil durum rehberi eski uygulamadan açılıyor; firma/şube seçili açılabilirliği kontrol edilmedi.

## Sürüm 79 (05.12.2026) — Firma → Şube → Personel → Evraklar ekranı ve periyodik form alanı
- Kerem'in isteği (05.12): yıllık değerlendirme planları firmaya göre değişir; diğer yıllık planlar gibi otomatik dolsun. Firma periyodik kontrol formu paylaşırsa formdan doldurulsun; paylaşmazsa açıklama cümlesi yazılsın. Şimdilik periyodik formu yalnız Koton paylaşıyor.
- Onaylar (05.12 17.55): v79 "yap". Cümle onaylı: "Periyodik kontrol formu firma tarafından paylaşılmadığı için bu bölüm değerlendirilememiştir." Koton formunda yalnız periyodik kontrol açıklaması alanına yazılsın, son kontrolde silinebilsin. (Cümle v80'de uygulanacak.)
- Yeni: `yeni/akis.js` (`#firmalar`, `#firmalar/fid`, `#firmalar/fid/sube`): bilgisayarda sütunlar (1240 px üstü 4, 1000–1239 px 2x2), telefonda sırayla; Tamam/Eksik; belge durumları Güncel/Yaklaşıyor/Dolmuş/Eksik (ayrıca Kontrol edin, Bilgi alınmamış); İSG Katip Var/Eksik. Belge satırı ilgili sayfayı açar (plan: firma ve plan türü seçili; değerlendirme: firma/şube seçili; Koton mağazası: son kontrol). Risk ve acil durum rehberi firma seçili AÇILMAZ. Pano > Belgeler satırları da tıklanır. Eski firma ve pano sayfaları duruyor. Akkurtlar yalnız görüntüleme.
- Yeni: `yeni/periyodik.js`: şube başına periyodik kontrol formu yükleme (PDF, Word, Excel, fotoğraf; 25 MB). IndexedDB `kigu-form`, yedeğe `formfiles` olarak girer, geri yüklemede eklenir; cihaz eşitlemesi YOK. İçi okunmaz.
- Test (uydurma veri, yerel sunucu, 1366/1100/375 px): 64/64. Gerçek veri ve gerçek cihaz **denenmedi**. Betikler depoda değil.
- Görülen eski davranış (v78'de de aynı, değiştirilmedi): Risk veya Acil durum rehberi sayfası açılınca eski uygulama kodu tüm firma kayıtlarına varsayılan alanlar ekliyor (Akkurtlar dahil).

### v80 hazırlığı: örnek incelemesi (örnekler depoda YOK; kişi/firma bilgisi içerir, yeni sohbette Kerem yeniden eklemeli)
- Periyodik raporlar: tek mağaza, tek laboratuvar, 16 PDF, hepsi yazısı seçilebilir. 1 iş hijyeni ölçüm raporu (13 sayfa) + 15 kontrol raporu: elektrik iç tesisat, AG topraklama, yangın algılama, termografik, UPS, jeneratör, yangından korunma, havalandırma, yürüyen merdiven (6), portatif tüp. Ortak alanlar: SGK sicil no, rapor no, rapor/kontrol tarihi, sonraki kontrol tarihi (bazılarında "-"), sonuç cümlesi (uygundur / uygun değildir). Uygun değil çıkanlar: jeneratör, yangından korunma, portatif tüp, 1 yürüyen merdiven.
- Dikkat: UPS raporunda sicil 26 hane, diğerlerinde 23. Sonuç cümlesinin biçimi türe göre farklı; kalıp metindeki "uygun değildir" ifadeleri sonuç sanılmamalı. Kusur açıklamaları ayrıca ayrıştırılmalı. Okunanlar önce kullanıcıya gösterilecek, onaysız aktarılmayacak.
- PDF yazısı okumak için uygulamaya kütüphane eklenmeli (pdf.js; `yeni/vendor`da yalnız pdf-lib var).
- Yıllık değerlendirme örnekleri: çoğu EK-2 sütun düzeninde (üst bilgi ve ek sayfa farklarıyla; Word, Excel, PDF). Farklı olanlar: Koton "Yıl Sonu Özeti" (yapıldı), bir firmanın doküman kodlu Word formu, bir "madde eklenip çıkarılabilir" form, bir uzun metinli "Yıllık Değerlendirme Planı" Excel'i. Bir PDF taranmış (yazı yok). Ayrıca yıllık çalışma ve eğitim planı Excel örneği (2027) verildi.

## Sıradaki (05.12.2026, v79 sonrası)
- v80: periyodik formları okuma → kontrol ekranı → onayla yıllık değerlendirme raporu ve yıllık plana aktarma + "paylaşılmadı" cümlesi. Kerem onayı bekliyor.
- v81: firmaya özel değerlendirme formları. Sonra: hazırlanmayan belgeler için Var/Yok + tarih + not; tatbikat planı taslağı.
- Bekleyen: Kerem'in Koton ve v79 denemesi (gerçek veri). Çalışma ve yeni sohbet kuralları geçerli; sohbette en fazla 20 dosya eklenebiliyor.

## Sürüm 80 (06.12.2026) — Periyodik kontrol raporlarını okuma, onay ve aktarma
- Kerem onayladı ("evet, doğru anlamışsın, yap"). Örnekler (Ümraniye şubesi: 16 PDF + Koton planı) yalnız oturumda kullanıldı, **depoya konmadı**. Kerem başka şube/laboratuvar örneği henüz vermedi.
- Yeni `perioku.js`: yazılı PDF raporlardan tür, rapor no, tarih, sonraki tarih, SGK sicil, sonuç (U/UD), kusur satırları. Yalnız tanınan laboratuvar biçimi; tanınmazsa "Okunamadı", tahmin yok. İş hijyeni raporunda yalnız no, tarih, ölçüm türleri (sonuç/kişi tablosu alınmaz). `vendor/pdf.min.mjs` + worker eklendi (pdf.js 4.10, yalnız okuma sırasında yüklenir).
- `periyodik.js`: şube başına "Raporları oku" → her rapor için düzeltilebilir kart → tek tek veya "Sorunsuzların hepsini onayla" (sicil uyuşmazsa uyarı/onay). Onaysız hiçbir şey aktarılmaz; değiştirilen raporun onayı düşer. Okuma sonucu dosya kaydında (`oku`) durur, yedeğe girer, geri yüklemede bu cihazdaki daha yeni olan korunur. Cihaz eşitlemesi yok.
- Aktarma: Koton son kontrolü (sonuçlar, rapor no, kusur metni; elle seçilen önceliklidir; giderilme tarihi boş → uyarı); değerlendirme raporu "Kayıtlardan öneri" (sonuç sütunu da dolar); yıllık çalışma planı: "Sonraki kontrol aylarını işle" (onay penceresiyle, satır ayları değişir). Raporda sonraki tarih "-" ise ay işlenmez (jeneratör, tüp, yangın, termografik, 1 merdiven).
- "Paylaşılmadı" cümlesi: şubede hiç rapor/tablo/ek dosya yoksa Koton periyodik açıklamasına yazılır, son kontrolde uyarı çıkar, silinebilir.
- Test (uydurma firma/sicil, gerçek 16 PDF oturumda): 16/16 tür+tarih+sonuç doğru (4 uygun değil: jeneratör, yangından korunma, tüp, 1 merdiven), kusur metinleri doğru; onay, Koton Excel (kutular ✓), İstiklal'de cümle, değerlendirme önerisi, plan aylarının işlenmesi, 375 px taşma yok, konsol hatası yok. **Gerçek veri ve gerçek cihaz denenmedi.** Betikler depoda değil.
- Bilinen sınırlar: PDF okuyucu ilk kullanımda internet ister (sonra önbellekte). Elektrik/topraklama raporlarındaki "Not" satırları kusur sayılmaz (kusur alanı boş kalır). Taranmış/Word/Excel raporlar elle girilir. Koton'da sicil 26 haneli UPS raporu 23 haneliyle eşleşir.
- Sıradaki: v81 firmaya özel değerlendirme formları (örnek bekliyor); hazırlanmayan belgeler Var/Yok; tatbikat taslağı. Kerem'in denemesi: gerçek şubede raporları yükle-oku-onayla.

## Sürüm 81 (06.12.2026) — Yıllık değerlendirme raporunda "Rapor biçimi" seçimi
- Kerem onayladı: biçim seç; kullanıcı seçer (firmaya otomatik atama yok); örnekler yetersizse taranmış örneğe benzer biçim hazırlanır. 18 örnek (Word/Excel/PDF; firma ve kişi bilgisi içerir) yalnız oturumda incelendi, **depoya konmadı**. 2 PDF taranmış (yazı yok), görsel olarak bakıldı: EK-2 düzeni, eğitim/tatbikat için alt satırlı.
- Örneklerin gruplaması: A) EK-2 Excel (11–13 sabit satır); B) EK-2 Word (satırlar firmaya göre: acil durum planı, ekip, tatbikat, kurul…); C) "Çalışan temsilcisi ataması" ile başlayan Word; D) Gerçekleştirildi/Gerçekleştirilemedi onay kutulu form (PDF); E) yazılı PDF EK-2; F) taranmış.
- `degerlendirme.js`: kayıtta `bicim` ('ek2' | 'genis' | 'kontrol') ve `kl`. **ek2** = eski 11 satır (eski kayıtlar aynen çalışır). **genis** = risk, risk ekibi, acil durum planı, acil durum ekipleri, tatbikat, ortam ölçümü, sağlık satırları (yalnız hekim doldurur), eğitim, ilk yardım, çalışan temsilcisi, kurul, ziyaret + ek satırlar. Her biçimin satırları ayrı saklanır (biçim değişince veri silinmez). **kontrol** = A–G gruplarında faaliyetler, Gerçekleştirildi/Gerçekleştirilemedi (X), sorumlu, grup açıklaması; "Onaylı periyodik raporlardan işaretle" yalnız boş olanları "Gerçekleştirildi" yapar (yangın tesisatı, tüp, algılama, paratoner, elektrik/topraklama; uygunluk değerlendirilmez). Öneriler (Rapora ekle) satır kimliğiyle ilgili satıra gider, yoksa ek satır olur.
- PDF ve Word aynı yapıdan; sağlık satırlarına hiçbir şey yazılmaz; T.C. kontrolü kl alanlarını da kapsar.
- Test (uydurma firma, yerel sunucu, 1300 px): üç biçimde de PDF ve Word iniyor, kontrol formu PDF'i gözle bakıldı, konsol hatası yok. **Gerçek veri ve gerçek cihaz denenmedi; Excel (xlsx) çıktısı yok (Word/PDF).** Sürüm 81 (v=81, kigu-v81).
- Sıradaki: Kerem'in denemesi (v80 raporları + v81 biçimler); sonra hazırlanmayan belgeler için Var/Yok + tarih + not; tatbikat planı taslağı; istenirse EK-2 Excel çıktısı ve "çalışan temsilcisi ataması" gibi sabit satırlı Word biçimi (C).

## Sürüm 82 (06.12.2026) — Değerlendirme raporu Excel çıktısı ve belge Var/Yok notu
- Kerem: "excel türü de olsun"; belge Var/Yok + tarih + not onaylandı ("veriler Teksen'den çekilecek"). Yeni gönderilen 11 dosya çoğunlukla tekrar; Panoto İSG-F.26 (boş EK-2) ve Devpack 2019 (EK-2) mevcut biçimlerle karşılanır. "Olay Değerlendirme Formu" ve "İSG-L.11 yıllık eğitim değerlendirme soruları" yanlışlıkla gönderildi; Kerem "ayrı iş olarak hazırlarız, önce eldeki iş" dedi → **bekleyen işler** (olay formu → iş kazası/DÖF tarafı; L.11 → Sınav hazırla).
- `degerlendirme.js`: "Excel indir" (3 biçimde de; tek sayfa, gruplu formda grup başlık satırları, imzalar sona). `Rapor.excel` kullanır. xlsx openpyxl ile açıldı.
- Yeni `belge.js` (`kigu-belge-v1`): Firma→Şube→Evraklar ekranında Teksen durumu Eksik/Dolmuş/Bilgi alınmamış/Kontrol edin olan belge satırının altında "Var / Yok notu ekle" (Var/Yok, tarih, not; T.C. engeli). **Teksen durumu ve sayaçlar değişmez**; not yalnız yanında "Elle not: …" olarak görünür. Boş seçince not silinir. Yedeğe girer (`belge`), geri yüklemede son değiştirilen kalır; cihaz eşitlemesi yok. Akkurtlar'da yalnız görüntülenir.
- Test (uydurma): Excel iki biçimde indi/okundu; not ekleme, kalıcılık, yedekte `belge` anahtarı var; konsol hatası yok. **Gerçek veri ve cihaz denenmedi.** Sürüm 82.
- Sıradaki: tatbikat planı taslağı (Kerem senaryo örneği verecek); Olay Değerlendirme Formu ve L.11 işleri (ayrı); Kerem'in v80–v82 denemeleri.


## Sürüm 83 (06.12.2026)
- Koton planı artık Teksen hizmet kayıtlarından kendiliğinden alıyor: iş kazası sayısı, ramak kala, çalışan temsilcisi (en son hizmet kaydı), hekim adı. Elle yazılan değer her zaman öncelikli.
- Yer imi güncellendi: hekim adı `load_hekim` çağrısıyla alınır (telefon alınmaz). Eski yer imi çalışmaya devam eder, yalnız hekim gelmez. Yeni yer imi metni depoda tutulmaz; kullanıcıya sohbette verildi.
- Kullanıcı: yer imini yenileyip Teksen verisini yeniden almalı, Koton Ümraniye planında temsilci/hekim/kaza/ramak alanlarını kontrol etmeli.

## Sürüm 84 (06.12.2026)
- Koton planı: onaylı rapordan gelmeyen kontrol kalemleri ve ortam ölçüm türleri için açıklamaya "Rapor paylaşılmadı: ..." yazılır. Teksen'de karşılığı olmayan alanları kullanıcı kendisi doldurur.

## Sürüm 85 (06.12.2026)
- Koton planı: Teksen hizmet kaydında eğitim tarihi boş ama eğitim bilgisi (kişi sayısı, kişiler, dosya) varsa uyarı verir; forma alınmaz.

## Sürüm 86 (06.12.2026)
- Koton planı: aynı metinli uygunsuzluklar 1 kez sayılır (ilk tespit tarihi esas). “Daha önceki ziyarette tespit edilen…” notu sayıya girmez ve genel değerlendirme açıklamasında belirtilir.

## v87
- İş hijyeni raporundan sayısal ölçümler okunur (aydınlatma, termal, gürültü, toz); Koton ekranında ölçüm kutuları otomatik Uygun / Uygun Değil seçilir, açıklamaya "referans değerlerin içinde/dışında olduğu için uygundur/uygun değildir işaretlenmiştir" yazılır.
- Rapor yoksa "Rapor görülmedi" yazılır (tüm Koton mağazaları için geçerli).
- Eski okunmuş hijyen dosyalarında değer yok: "Raporları oku" yeniden çalıştırılmalı.
- Termal konfor: rapordaki referansa göre PMV ±2 içindeyse Uygun (ISO 7730 ±0,5 yalnız bilgi). "Formu görülmedi" cümlesi güncellendi (v88).

## v89–v91 (07.12.2026)
- v89: hijyen toz tablosunda sayısal sonuç (örn. 0,55 ± 0,08) okunur; yalnız <LOD olanlar "algılama sınırı altı" sayılır.
- v90: hijyen gürültü tablosu satır bölünmesine dayanıklı okunur (Beşiktaş örneği).
- v91: ana sayfa 6 alan: Bugün, Firmalar, Evrak, Eğitim, Teksen, Ayarlar (yan menü ve üst sekmeler de aynı). Yeni dosya merkez.js: Bugün sayfası (günün tarihi + Teksen aylık planına göre bugünün yerleri, "Ziyareti başlat", yapılması gerekenler listesi, Yeni ziyaret), Evrak, Eğitim (iki bölüm), Teksen sayfaları. Eski "Bugün" uyarı sayfası #uyarilar adresine taşındı. Aylık ziyaret planı "Teksen > Aylık ziyaret planını al" ile alınır; plan yoksa Bugün boş kalır.
- Koton 2026 planları: 14 mağaza teslim edildi (Alemdağ, Metropol, Capitol, Demirören, Odakule, Beşiktaş, Metrogarden, Harbiye, İstmarina, Kavacık, Canpark, Atlaspark, Meydan, Finans Merkezi). Betikler depo dışı (doldur_*.py). Finans Merkezi yeni açılış: periyodik/hijyen "Rapor görülmedi", eğitim boş, hekim ve adres boş. Aralık ziyaretleri yapılınca planlar yeniden üretilecek.
- Yol haritası (Kerem onayı 07.12): "İSG Saha Asistanı" mevcut uygulamanın üstüne eklenir. Aşama 1 (6 kutu, Bugün) yapıldı. Sıradaki Aşama 2: ziyaret sihirbazı (eksikler → personel güncelleme [fotoğraf/Excel/düz yazı] → gelmeyenler → kaza → iş başı/oryantasyon eğitimi → bitir). Aşama 3: evrak okuma+onay, katılım formları, kaza evrakları. Aşama 4: fotoğraf analizi, sınav, şablon doldurma. Ziyaret takvimi Teksen planından. Eğitim slaytları ve sınav soruları hazır değil; Claude oluşturacak. Kişisel veri (personel listesi/fotoğraf) depoya konmaz.
- Rehber dokümanı: "İSG Saha Asistanı – Program Hazırlama Rehberi" (Claude Docs).

## v92 (08.12.2026) — Aşama 2: ziyaret sihirbazı
- Yeni dosya sihirbaz.js; ziyaret formunun (zform) üstünde 5 adım: 1 Eksikler (Teksen hazırlık listesi, satıra dokununca ilgili sayfa), 2 Personel (fotoğraf/Excel .xlsx/CSV/düz yazı → karşılaştır → yeni ekle, ayrılanı çıkar; onaylı; fotoğraf okuma internet ister, Tesseract CDN), 3 Gelmeyenler (mesai dışı, hafta tatili, izinli, raporlu, diğer + not), 4 Kaza ve ramak kala (SGK 3 iş günü hatırlatması, #kaza bağlantısı), 5 Eğitim (eksik eğitimli kişiler seçilir → Katılım formu işbaşı/oryantasyon hazır gelir; window.KatilimOn ile aktarım).
- Adım durumları ziyaret kaydında z.sih alanında; ziyaret özeti (ozetMetni) gelmeyen/kaza/personel satırlarını ekler. Eski ziyaretlerde alan yok, sorun çıkmaz.
- merkez.js ve sihirbaz.js: Hazirlik.hazirlik() bir NESNE döner ({maddeler:[...]}), liste değil.
- Sıradaki: Aşama 3 (evrak okuma + onay, katılım formları için hazır PDF/slayt, kaza evrakları otomatik), Aşama 4 (fotoğraf analizi, sınav, şablon doldurma). Test: depo kökünde `python3 -m http.server 8766`; /index.html önce açılır, sonra /yeni/.
- GitHub Pages yayını bazen "Queued" takılır; boş commit ile yeniden tetiklenir.

## v93 (08.12.2026)
- Bugün sayfasında bugünün ziyaret yerleri kutu kutu (ana sayfadaki gibi): kutuda eksik sayısı; dokununca pencere açılır (Ziyareti başlat, Firma panosu, yapılması gerekenler).

## v94 (08.12.2026)
- Ana sayfadaki "Bugün" kutusu "Program" oldu (#prog): Bugün, Yeni ziyaret, Takvim, Geciken ziyaretler, Kontrol ve ölçüm, İş kazası, Uyarılar kutuları. Bugün (#bugun) yalnız bugünün yerlerini kutu kutu gösterir; kutuya basınca firmanın sayfası (#isler/<sicil>): Ziyareti başlat, Firma panosu, Personel + yapılması gerekenler (satıra basınca ilgili sayfa). Yan menü/sekme adı Program.

## v95 (08.12.2026) — Aşama 3a: Eğitim içerikleri
- Yeni `yeni/egitimicerik.js`: 7 konu (işbaşı, yangın/tahliye, işaretler, reyon-kasa-depo, elektrik, ilk yardım, ergonomi, alarm iğnesi), her biri slayt + kısa sınav; PDF/yazdır; "Katılım formu hazırla" → `#katilim/<tur>`.
- Rotalar: `#icerik`, `#icerik/<id>`. Eğitim ekranı "2. İşe özel" → "Eğitim içerikleri".
- Sıradaki: Evrak okuma+onay (periyodik.js yeniden kullanılacak), kaza evrakları sihirbazdan ön doldurma, iş koluna/ünvana göre konu seçimi.

## v96 (08.12.2026) — Aşama 3b: Evrak oku + kaza ön doldurma
- Yeni `yeni/evrakoku.js` (`#evrakoku`, Evrak ekranında): PDF/fotoğraf/xlsx/metin → düzenlenebilir yazı; "Personel listesi olarak kullan" (`window.KisiOn` → Toplu kişi ekle penceresi, onaylı), "Tespit önerisi çıkar" (anahtar sözcüklü satırlar, kopyalanır; kendiliğinden kayda girmez).
- `Sihirbaz.dosyaMetin` dışa açıldı. Sihirbaz kaza adımı: "Kaza kaydını aç" → `window.KazaOn` ile kaza.js formu firma/tarih/not önceden dolu açılır.
- Kalan: slayt metni kontrolü (kullanıcı okuma sonrası istedi), iş koluna/ünvana göre konu seçimi, Aşama 4. Fotoğraf/PDF okuma gerçek dosyayla denenmedi (yalnız metin dosyası test edildi).

## v97 (08.12.2026) — Evrak oku her sayfada (1/3: personel)
- `EvrakOku.pencere(UI,baslik,dugmeAd,fn)` ortak pencere eklendi. Personel sayfasında "Dosyadan oku" → okunan liste "Toplu ekle" önizlemesine gelir (onaylı).
- Sıra: v98 ziyaret tespit alanı, v99 katılım formu, sonra kaza kaydı.

## v98 — Evrak oku (2/3: ziyaret tespit)
- Ziyaret formunda tespit kutusunun altında "Dosyadan tespit oku": olası tespit satırları işaretlenir, tespit alanına eklenir (`EvrakOku.oneriler`). Test geçti.

## v99 — Evrak oku (3/3: katılım + kaza)
- Katılım formunda "Katılımcıları dosyadan oku" (ad;görev satırları), kaza kaydında "Tutanak veya notu dosyadan oku" (olay alanına eklenir). Tüm okuma düğmeleri ortak `EvrakOku.pencere` kullanır.
- Kalan: slayt metni kontrolü, iş koluna göre konu seçimi, Aşama 4 (fotoğraf analizi). PDF/fotoğraf gerçek dosyayla denenmedi.

## v100 — Eğitim içerikleri: "Kime verilecek" süzgeci (yeni başlayan, mağaza, kasa/ofis, acil durum ekibi). Slayt metinleri kullanıcı kontrolüne gönderildi (Egitim icerikleri kontrol.md).

## v101 — Fotoğraflı saha kontrolü (Aşama 4)
- Yeni `yeni/foto.js`: ziyaret formunda "Fotoğraflı saha kontrolü". Fotoğraf yalnız telefonda (IndexedDB `kigu-foto`), 1280 px'e küçültülür; depoya/Teksen'e/yedeğe/eşitlemeye GİTMEZ. Konu + uygun/uygun değil + not; "Uygun değil" olanlar hazır cümle olarak tespit alanına eklenir (onaylı). Yüz tanıma yok; otomatik yapay zekâ analizi yok (anahtar sızar). İstenirse fotoğraf sohbete gönderilip bakılır.
- Test: yükleme, konu/durum, tespite ekleme, yeniden açınca fotoğrafın durması geçti (Playwright). Gerçek telefon kamerası denenmedi.

## Kalıcı ilke (08.12.2026, kullanıcı): İzin ve bilgilendirme
Kullanıcı atanmış İSG uzmanıdır; izinsiz ve habersiz işlem/iş yapamaz. Bu yüzden: fotoğraf/veri her zaman yalnız telefonda kalır; cihazdan dışarı çıkacak hiçbir işlem (yapay zekâ analizi dahil) kullanıcının o anki açık onayı olmadan yapılmaz; kişilerden çekim izni ve işveren/çalışan bilgilendirmesi kullanıcıdadır, uygulama bunu hatırlatır; hiçbir şey kendiliğinden kayda girmez.

## v102 — Firma sayfasında "Atama yazıları"
- Depo'da 19 hazır form şablonu (yerlesim.json + depo.js b-*) zaten vardı; `Depo.onDoldur(id,map)` hiçbir yerde kullanılmıyordu. Firma sayfasına (`#isler/<sicil>`) 6 kutu eklendi: Çalışan temsilcisi, Destek elemanı, Acil durum ekipleri, Engelli/Gebe refakatçi, Risk ekibi. Tıklayınca `#depo/sablon/<id>` açılır; firma adı, mağaza adı ve bugünün tarihi dolu gelir; kişi/imza/yetkili boş (kullanıcı kararı). Test geçti.
- Kalan: kaza sonrası eğitim ve Yangın eğitim katılım formları için ayrı kısayol yok (katilim.js kapsıyor).

## v103 — Atama yazılarında kayıtlı personelden seçim
- `Depo.onDoldur(id,map,kisiler)`: "ad soyad" alanlarına personel listesi önerisi (datalist; elle yazmak da serbest); ad seçilince en yakın "görev" alanı boşsa dolar. Firma sayfasındaki Atama yazıları kutuları şubenin kayıtlı kişilerini gönderir. Kişiler depoya girmez. Test geçti (sahte kişiyle).

## v104 — Tatbikat planı (taslak)
- Depo şablonu `b-tatbikat` (yangın/tahliye/deprem, senaryo, toplanma yeri, ekipler, değerlendirme, akış maddeleri, imza: işveren + tatbikat sorumlusu). Evrak ekranında kutu + firma sayfasında "Tatbikat planı (taslak)" (firma/kişi önerisi dolu). PDF testi geçti.
- **HATIRLATMA (kullanıcı istedi): Kullanıcı kendi tatbikat planı/form örneklerini sonra verecek; geldiğinde şablonu ona göre uyarla. Tür olarak deprem de eklendi; diğer türler (ilk yardım, bomba ihbarı) sonra istenirse.**

## v105 — Evrak durumu: firma → şube → o şubenin belgeleri (düzen ilkesi)
- İLKE (kullanıcı): her evrak ilgili firma/şube alanında; ne için/kim için hazırlandıysa orada görünür. Sayfalar 3–6 kutu + tek iş. Kalan sayfalar bu mantıkla sadeleştirilecek.
- `evrak.js` yeniden yazıldı: `#evrak` (firmalar, rozet=eksik+yaklaşan) → `#evrak/<fid>` (şubeler; tek şubeliyse atlanır) → `#evrak/<fid>/<şube>` (7 belge kutusu, Şube panosu, Hazır formlar). Boş şube adı '~'. Veri/hesap değişmedi.
- Sıradaki: Program alt sayfaları (takvim, geciken, kontrol, kaza, uyarılar), Evrak deposu/Raporlar/Yıllık plan, Eğitim alt sayfaları, Firmalar/Personel/Ayarlar/Koton.

## v106 — Geciken ziyaretler (#program) kutulu
- `#program` → grup kutuları (Gecikenler, Zamanı gelmiş, 7 gün, Bu ay, Gelecek ay, ...) ve "Teksen aylık planı"; `#program/<grup>` o gruptaki firmalar; `#program/plan` plan karşılaştırması. Firma satırı artık `#isler/<sicil>` firma sayfasına gider (eskiden şube panosu). Hesap değişmedi.
- Sıradaki: Takvim (`#takvim`), Kontrol ve ölçüm, İş kazası, Uyarılar; sonra Evrak deposu/Raporlar/Yıllık plan, Eğitim alt sayfaları, Firmalar/Personel/Ayarlar/Koton.

## v107 — Ziyaret sıklığı kullanıcı ayarı
- Yeni `yeni/siklik.js` (`window.Siklik`, localStorage `kigu-siklik`, anahtar=sicil, değer=gün). Firma sayfasında "Ziyaret sıklığı" kutusu: Haftada/15 gün/Her ay/2-3-4-6 ay/Yılda bir/özel gün. `Hesap.visitStats` önce kullanıcı değerini kullanır, yoksa Teksen `periyotGun`. Teksen'e yazılmaz; Teksen verisi alınınca silinmez; cihazlar arası eşitlenmez (henüz).
- AÇIK (kullanıcıya soruldu): (1) gecikmeyi aylık plandan hesaplama, (2) "Ekstra ziyaret" (Bugün'de sistemden ekleme) ve "Yeni ziyaret" (yeni firma/şube kurulum listesi) ayrımı.

## v108 — Şube adı düzeltmesi, Ekstra ziyaret, Yeni ziyaret, toplu sıklık
- BULGU: Teksen listesindeki "Şube" sütunu İL'dir (İstanbul); gerçek şube ayrımı "Firma Adresi" (BUYAKA AVM, CAPITOL AVM...). `Hesap.yerSube(r)/yerAd(r)`: sube=il ise adres[0:40] kullanılır. recAd/evrak/merkez/akis/karne/ziyaret görünümleri buna geçti (veri/eşleştirme değişmedi; kayit.js zaten adresi kullanıyordu).
- Bugün: "Ekstra ziyaret ekle" kutusu (sistemden firma/şube ara; localStorage `kigu-ekstra`, günlük, plan değişmez). Program: "Yeni ziyaret" = `#yeni` (yeni firma/şube yapılacaklar listesi, `kigu-yeni`, 9 adım); eski "Geciken ziyaretler" kutusu "Ziyaret listesi" adını aldı. Plan-bazlı gecikme kullanıcı tarafından İPTAL edildi (yapılmayacak).
- Ziyaret sıklığı penceresine "Bu firmanın tüm şubelerine uygula".

## v109–v110
- v109: "Ziyaret ekle" (eski Ekstra): önce firma listesi, çok şubeliyse şubeler; Program'dan "Ziyaret listesi" kutusu kaldırıldı (`#program` rotası duruyor, kutu yok).
- v110: Takvim, Kontrol, İş kazası, Uyarılar sayfalarının geri bağlantısı Program'a; "Uyarılar" başlığı düzeltildi; metinlerde kaldırılan "Ziyaret programı sayfası" yerine Teksen alanı.
- Sıradaki: Evrak deposu, Raporlar, Yıllık plan, Eğitim alt sayfaları (Katılım, Sınav, Sertifika, Değerlendirme), Firmalar/Personel/Ayarlar/Koton.

## v111
- Bugün: "Eklenenleri kaldır" (yanlış eklenen ekstra ziyareti geri alma; yalnız `kigu-ekstra`, plan/kayıt değişmez).
- Evrak deposu (`#depo`): önce 2 kutu (Form şablonları `#depo/sablon`, Hazır ve kendi evraklarım `#depo/evrak`); eski iki sekme düğmesi gizlendi, işlev aynı.
- Sıradaki: Raporlar, Yıllık plan (yalnız giriş ekranı), Eğitim alt sayfaları, Firmalar/Personel/Ayarlar/Koton. Kullanıcı: "kullanım zorluğu olursa kalanları da yaparız".

## v112 — Ziyaret sıklıkları sayfası (`#siklik`, `#siklik/<fid>`): firma → şubeler → sıklık seçimi (toplu seçenek). Girişler: Firmalar sayfası düğmesi, Teksen alanı kutusu. 
- AÇIK: Firmalar listesinde aynı grup için birden çok firma kartı görünüyor (Adil Işık x2, İpekyol x2: biri "şubesiz"); kullanıcı "firma sayfasında 3 adil ışık düğmesi" dedi, hangi ekran olduğu netleştirilecek (ekran görüntüsü istendi); birleştirme aracı gerekebilir.

## v113 — Ziyaret sıklıkları: "Tüm şubeler" ortak giriş + şube bazlı değişiklik
- Firma sayfasında en üstte "Tüm şubeler" kutusu (özet: Hepsi X / Şubelerde farklı); seçince tüm şubelere yazılır; bir şubeye basınca yalnız o değişir.
- GERÇEK VERİ (kullanıcı ekran görüntüsü): 53 firma kartı, yinelenenler var — ADİL IŞIK (7 şube, Teksen'de görünmüyor) + ADİL IŞIK HAZIR GİYİM SAN.VE TİC. (5 şube) + ADİL IŞIK ... ANONİM (şubesiz); İPEKYOL ×5 (19 şube, 4 şube, 3 şubesiz) + Koton vb. Birleştirme/temizleme aracı gerekiyor; kullanıcı onayı bekleniyor (veri silme riski, önce yedek).

## v114–v115
- v114: Bugün sayfasında gün seçimi: "‹ Önceki gün / Sonraki gün ›", tarih seçici, "Bugün"e dönüş; rota `#bugun/YYYY-MM-DD` (geçmiş günlerde yapılan/kaçan da görünür; Ziyaret ekle seçili güne eklenir).
- v115: Firmalar sayfasında "Teksen'de görünmeyenleri sil" (toplu; K.yerSil → Silinenler, 30 gün geri alınır; onay + yedek uyarısı). Kullanıcı kararı: Teksen'de görünmeyen kartlar (firma arşivledi/başka uzmana geçti) silinecek; birleştirme İSTENMEDİ. Test kartıyla denendi; gerçek 18 firma/13 şube kullanıcı tarafından silinecek.
- AÇIK: Teksen'de farklı yazılmış aynı tüzel kişi (ADİL IŞIK ... SAN.VE TİC.A.Ş. / ... ANONİM ŞİRKETİ; İPEKYOL ×N) Teksen bağlı olduğu için silinemez; kullanıcı "aynı tüzel kişilik" dedi; çözüm (görünümde gruplama / ad eşleme) sorulacak.

## v116–v117 — Aynı firmayı tek satırda göster (yalnız GÖRÜNÜM)
- `Hesap.grupAnahtar(ad)`: ünvan eklerini (SAN., VE, TİC., A.Ş., SANAYİ, TİCARET, ANONİM, ŞİRKETİ, PAZ., LTD…) yok sayar. Firmalar sayfası (akis.js): onay kutusu "Aynı firmayı tek satırda göster" (varsayılan açık, `kigu-grup`); kardeş kartların şubeleri 2. sütuna eklenir (kendi fid'lerine bağlı); kayıtlar birleşmez. Ziyaret sıklıkları ve Ziyaret ekle de grup anahtarıyla gruplanır. Evrak durumu henüz fid bazlı (gruplanmadı).
- Farklı firma aynı ada çıkarsa: kutuyu kapat (kayıtlar ayrı olduğundan veri karışmaz).

## v118–v119 — Gruplama sağlamlaştırıldı
- v118: grupAnahtar Unicode NFD ile ayrışık İ/ç/ş vb. işaretlerini temizler (Teksen'den gelen "İ" = I + U+0307 olabilir).
- v119: `Hesap.grupHarita(adlar)`: bir anahtar başka anahtarın baş sözcükleriyse aynı grup (ipekyol / ipekyol giyim). Firmalar, Ziyaret sıklıkları, Ziyaret ekle bunu kullanır.
- Kullanıcı (telefon): Adil Işık düzeldi, İpekyol kartları ayrı kalmıştı (gerçek veriyle neden belirlenemedi; v118–v119 ile giderilmesi bekleniyor, sonuç sorulacak). Silme cihazlar arası EŞİTLENMİYOR (kullanıcı: sorun olacaksa yansımasın; öneri: elle, her cihazda bir kez).

## v120 — Geri düğmesi + eksik evrak "Hazırla"
- `sayfa()` (uygulama.js): yol verilen her sayfada belirgin "‹ Geri" düğmesi (history.back; geçmiş yoksa üst sayfaya) + "↑ Üst sayfa" bağlantısı. (Ana sayfa hariç.)
- Evrak durumu → belge → "Hazırla: …" (Akis.hedef: Risk, Acil durum rehberi, Yıllık plan çalışma/eğitim, Değerlendirme/Koton); firma/şube seçili açılır.
- KULLANICI ÖNCELİĞİ: eksik evrakların hazırlanması. Sıradaki: eksik evrak türlerine göre hazırlama araçlarını güçlendirmek (Teksen belge listesindeki türler ↔ araçlar eşlemesi; araçsız türler için taslak form).

## v121 — Eksik evrak "Hazırla" bağlantıları
- Evrak durumu: eksik/yaklaşan belgede "Hazırla: …" bağlantısı; tatbikat planı → `b-tatbikat` taslağı (firma, mağaza, tarih önceden dolu). İSG Katip sözleşmesi uygulamada hazırlanmaz (İSG-Katip'ten yüklenir).
- Firma sayfası "Yapılması gerekenler": tatbikat satırı taslak formu açar.
- Açık: Kerem'den örnek form beklenen: tatbikat planı, Olay Değerlendirme Formu, İSG-L.11 eğitim soruları (+ istenirse çalışma/eğitim/değerlendirme/acil durum planı örnekleri).

## v122 — Evrak durumu firma grubuna göre
- `#evrak` ilk sayfada aynı grubun firmaları tek kutu (İpekyol 2 firma · 15 şube); kutu `#evrak/g~<anahtar>` açar → firma → şube → belge. Gruplama anahtarı `kigu-grup` ile aynı.
- Sıradaki: Raporlar sayfası firma/şube kutuları düzeni. Kerem örnek formları 09.12 akşam 17:00 sonrası verecek.

## v123 — Raporlar firma/şube girişi
- `#raporlar` artık giriş sayfası: "Tüm firmalar" veya "Bir firma veya şube" → `#raporlar/firma` → `#raporlar/g/<grup>` (Tüm şubeler + tek şube kutuları) → seçim önceden yapılmış rapor formu (`Rapor.sayfa(UI,a,b)` → `form`). Seçim hiçbir kaydı değiştirmez.
- Sıradaki: Eğitim alt sayfaları (Katılım, Sınav, Sertifika, Değerlendirme). Örnek formlar 09.12 17:00 sonrası.

## v124 — Tatbikat formu örneklere göre
- Kerem 20 tatbikat örneği verdi (ÇYS-F.06/İSG-F.22 raporu, tutanaklar, senaryo, ekip şablonu). "Belli format yok, yönetmeliğe uygun olsun." Örnek dosyalar depoya KONMADI (firma/kişi bilgisi içerir).
- `b-tatbikat` → "Acil Durum Tatbikat Planı ve Raporu": amaç/hedef, süre, senaryo, katılanlar ve görevleri, tahliye süresi, haberli/habersiz, izlenim ve değerlendirme, sonuç ve öneriler; imza: hazırlayan + onaylayan.
- Açık: Olay Değerlendirme Formu ve İSG-L.11 eğitim soruları örnekleri hâlâ bekleniyor. Sıradaki: Eğitim alt sayfaları.

## v125 — Eğitim formları şubeden
- Evrak durumu şube sayfasında "Eğitim katılım formu" ve "Sınav hazırla" kutuları: firma/şube ve (varsa) personel önceden seçili açılır (`KatilimOn`, `SinavOn`). Sertifika ve Değerlendirme sayfaları sonra.

## v126 — Yıllık değerlendirme şubeden
- Evrak şube sayfasında "Yıllık değerlendirme raporu" kutusu: firma/şube önceden seçili (`DegerlendirmeOn`). Sertifika sayfası eski uygulama (iframe) olduğu için şubeye bağlanmadı.
- Kerem: Olay Değerlendirme Formu ve İSG-L.11 örneklerini ve risk analizi/acil durum planı şablonlarını kendisi verecek (bekleniyor). Bu iki ad eski notlarımdan geliyordu; içerikleri bilinmiyor.

## v127 — Personel giriş sayfası
- `#personel` artık firma (grup) kutuları → şube kutuları → kişi listesi; "Tüm kişiler" kutusu `#personel/tum` (arama). Kişi sayısı çok olan firma üstte. Firmalar sayfası zaten kutu düzeninde; Ayarlar sonra.

## v128 — Koton yıl sonu raporu şubeden
- Koton şubesinin Evrak sayfasında "Koton yıl sonu raporu" kutusu: mağaza önceden seçili (`KotonOn`). Koton mağaza adları Teksen "Şube" sütunundaki il yerine adresten (`Hesap.yerSube`) alınır.
- Ayarlar sayfası zaten 5 kutu; değiştirilmedi.

## v129 — Risk analizi taslağı (Fine-Kinney, mağaza)
- Yeni `yeni/risk.js` (`window.Risk`), rota `#risk/<fid>/<şube|~>`; şube Evrak sayfasında "Risk analizi taslağı" kutusu. Kayıt: localStorage `kigu-risk-v1` (yedeğe ve eşitlemeye dahil: yedek.js).
- Skala: olasılık 0,2–10, frekans 0,5–10, şiddet 1–100; >400 tolerans gösterilemez, 200–400 esaslı, 70–200 önemli, 20–70 olası, <20 önemsiz. Geçerlilik: az tehlikeli 6, tehlikeli 4, çok tehlikeli 2 yıl.
- 29 satırlık mağaza tehlike listesi (kendi cümlelerim; örneklerden kopya yok); kullanıcı işaretleyip ekler, puanlar öneridir. PDF A4 yatay (`@page risk`). Ekip imza alanı.
- Kerem'in verdiği örnek dosyalar (FLO mağaza, 2M, Servis, Yem fabrikası, Sahra vb.) depoya KONMADI. Sonraki: Ofis, fabrika, şantiye, yemekhane listeleri; acil durum planı örnekleri (COSMO, ACİL_DURUM_PLANI) henüz okunmadı.

## v130 — Fotoğraftan personel güncelle (şube ilk sayfası)
- Yeni `yeni/fotoper.js`, rota `#fotoper/<fid>/<şube|~>`, şube (pano) sayfasının en üstünde "Fotoğraftan personel güncelle" kutusu.
- Akış: fotoğraf (Tesseract, en iyi çaba) ya da yapıştırılan liste → "Ad ; Görev" satırları → kayıtlı personelle karşılaştırma: Yeni / Benzer isim (aynı kişi mi?) / Görevi farklı / Listede yok / Aynı. Her şey işaretlenerek uygulanır, kendiliğinden yazılmaz. Çıkarma `Kayit.kisiSil` ile (30 gün geri alınır).
- Sonrasında: yeni kişiler için eğitim katılım formu (KatilimOn), acil durum ekip listesi (#depo/sablon/b-ekiplist), personel listesi bağlantıları.
- ÖNEMLİ BULGU: Tesseract kullanıcının eğri / ekrandan çekilmiş fotoğraflarını okuyamadı (isimler bozuk). Güvenilir yol: fotoğrafı sohbette Claude'a gönderip "Ad ; Görev" listesi almak, uygulamaya yapıştırmak. Fotoğraflar ve isimler depoya konmadı.
- Test: /tmp/t81.py (Koton KAVACIK; ayrıştırma, karşılaştırma, ekleme, çıkarma, sonuç paneli çalıştı, JS hatası yok).
- Cihazda denenmedi: gerçek fotoğraf okuma, telefon ekranı.

## v131 — Acil durum planı taslağı (mağaza)
- Yeni `yeni/acildurum.js`, rota `#acildurum/<fid>/<şube|~>`, şube Evrak sayfasında "Acil durum planı taslağı" kutusu (Risk analizinin yanında). Kayıt `kigu-acil-v1` (yedek.js'e eklendi).
- Örnek planlar (COSMO, SUAT GEMİ) yapıyı gösterdi: amaç, kapsam/işyeri bilgileri, uygulama, acil durumlar (tanım / önleyici tedbir / acil eylem), ekipler (sorumlu, söndürme, kurtarma, ilk yardım), kroki, acil iletişim. Metinler kopyalanmadı, genel öneri olarak yeniden yazıldı; 12 acil durum türü (mağazaya göre, işaretle-çıkar).
- Ekranda: işyeri bilgileri (SGK/adres/sınıf Teksen kaydından önerilir), tür seçimi, 5 ekip (Personelden seç + boş satır), PDF (A4 dikey; kroki için boş çerçeve, imza alanı).
- Test: /tmp/t82.py çalıştı, JS hatası yok. Cihazda PDF sığması denenmedi. Ekip sayıları kullanıcıya bırakıldı; yönetmelik oranları taslakta yazılmadı (kontrol notu var).
- Sırada: ofis/yemekhane risk listeleri; Teksen formatı sorusu (Teksen formmgz formları depoda var; tatbikat, risk, acil durum, ekip listesi genel düzen).

## v132 — Eğitim katılım formunda birkaç konuyu bir arada ver
- `katilim.js`: "Birkaç konuyu bir arada ver" bölümü; işaretlenen konuların adı " / " ile, içeriği başlıklarıyla birleşir (Teksen formmgz009.2 boş form mantığı). Kullanıcı Teksen'den gelen 17+9 form PDF'inin hepsinin zaten uygulamada olduğunu doğruladı (formlar.json / depo / katilim / sinav).

## v133 — Risk analizinde ofis ve yemekhane/mutfak listeleri
- `risk.js`: "Hazır tehlike listelerinden ekle" içinde liste seçici (Mağaza / Ofis / Yemekhane-mutfak). Ortak bölümler (elektrik, yangın, acil durum, ilk yardım, eğitim, sağlık, genel) her listede; ofis +10, yemekhane +12 sektöre özel satır (kendi cümlelerimle, puanlar öneri). Test /tmp/t84.py geçti.
- Sırada: fabrika/şantiye listeleri (isteğe bağlı), acil durum planında sektöre göre tür seçimi (ofis/yemekhane), Sertifika sayfası taşıma (kullanıcıya soruldu, cevap yok).

## v134 — Acil durum planında işyeri türü (mağaza / ofis / yemekhane)
- `acildurum.js`: "İşyeri türü" seçici; seçince (onayla sorar) acil durum işaretleri ve faaliyet alanı önerilir. Yeni tür "Mutfakta yağ yangını ve haşlanma" (yalnız yemekhanede açık). Eski kayıtlarda eksik anahtarlar sektör ön ayarından gelir (`sec()`).
- Test /tmp/t85.py geçti (mağaza 12, yemekhane 11 işaretli).

## v135 — Eksik belge "Hazırla" bağlantıları yeni araçlara (denendi)
- `akis.js` hedef(): Risk Analizi → `#risk/<fid>/<şube|~>`, Acil Durum Planı → `#acildurum/<fid>/<şube|~>` (eskiden eski uygulamadaki #risk / #acilrehber'e gidiyordu). Doğrulandı: Akis.hedef risk ve acil durum için doğru adresi veriyor (/tmp/t89.py), şube ve firma geneli (~) için de.
- Sonraki oturumda: önce bunu dene, sonra Sertifika sayfası taşıma sorusu (cevap yok), fabrika/şantiye risk listeleri (isteğe bağlı), kullanıcı telefon denemeleri (v129–v134) ve Teksen'den örnek formlar bekleniyor. Fotoğraftan personel için güvenilir yol: fotoğrafı sohbette Claude'a göndermek.

## v136 — Fotoğraftan personel: sürükle-bırak ve Ctrl+V
- Kullanıcı fotoğrafı sayfaya sürükleyince tarayıcı file:// ile yeni sekmede açtı. `fotoper.js`: sayfaya bırakma ve panodan yapıştırma eklendi (dosya girişine aktarılır). Test /tmp/t90.py geçti. Telefon dosya seçici etkilenmedi.
- Sertifika taşıma (kullanıcı "taşı" dedi) BAŞLANDI, kod yok: eski üretici ../index.html içinde (makeList, store `cert-olusturucu-v1`, satır alanları ad, tarih, gorev, proje + nosign/nologo/noek/projeon). Plan: yeni `sertifika.js` ile firma→şube→kişi seç (personel listesinden) → seçilenleri bu store'a yazıp eski üreticiyi iframe'de aç (Eski.sayfa 'cert'); üretici bozulmayacak.

## v137–v138 — Fotoğraf bırakma ve okunan listeden yalnız ad+görev
- v137: `fotoper.js` sayfa genelinde sürükle-bırak: şube sayfasına (pano/evrak) bırakılan fotoğraf Fotoğraftan personel ekranına alınır (BEKLE), başka sayfada uyarı verir; tarayıcı yeni sekmede açmaz. Sayfa içi bırakma/Ctrl+V çalışır. (Kullanıcı v136'da hâlâ yeni sekmede açıldığını bildirdi; v137 genel pencere dinleyicisiyle düzeltildi, gerçek tarayıcıda DENENMEDİ.)
- Asıl sorun: Personel > "Dosyadan oku" (EvrakOku.pencere) ham OCR satırlarının hepsini kişi yapıyordu (ekranda çöp satırlar). v138: `FotoPer.temizle()` OCR metnini yalnız "AD ; GÖREV" satırlarına indirir (görevi bulunan satırlar; yapılandırılmış ';'/tab metinlere dokunmaz); personel.js ve evrakoku.js bu çıktıyı KisiOn'a verir. Ayrıştırıcıya bozuk belirteç atma, görev anahtar sözcükleri (ft, görsel sunum...) eklendi.
- Sınır: ekran fotoğrafında bazı isimler eksik/yanlış çıkar (örn. "Gil Görsel ; Sunum Uzman" gibi). Okuma motoru zayıf; kullanıcı önizlemede düzeltir. Güvenilir yol: fotoğrafı Claude'a göndermek.
- Test: /tmp/t92.py (OCR benzeri metin → 5 temiz satır).

## v139 — Bırakma uyarısı kalktı, çöp satırlar ayıklanıyor
- Kullanıcı her sayfada "Fotoğrafı bir şubenin sayfasına bırakın" uyarısı aldı: `fotoper.js` artık alert vermez; şube bağlamı yoksa `#fotoper` açılır, firma+şube seçtirir ("Devam"), bırakılan fotoğraf yeni ekrana otomatik alınır (BEKLE; durum alanı hazır olduktan sonra). Test /tmp/t93.py: #firmalar ve #evrak'a bırakma → seçici → fotoğraf yüklendi.
- Kullanıcının gerçek fotoğrafı (Koton Atlaspark): Fotoğraftan personel ekranı v138'de 10 satır verdi, 4'ü çöp ("ENT YAK ;" gibi). `temizle()` artık bu ekranda da kullanılıyor (görevi olmayan çöp satırlar düşer), ayrıca "bozuk ad + görev sözcüğü" satırı önceki görevsiz adın görevi olur (Görsel Sunum Uzmanı). Ad hataları (HİL SEVİM KUÜCE gibi) kalır; kullanıcı düzeltir.

## v140 — Atama yazıları şubenin kendi sayfasında (şube bağlamı)
- Kullanıcı: "Her firma ya da şube kendi işini kendi sayfasında yapmalı; sayfalar arası geçiş yalnız aynı şube için olmalı." Bugün (#isler) sayfasındaki Atama yazıları / tatbikat bağlantıları `Depo.onDoldur(..., bg)` ile bağlam (fid, sube, geri, ad) taşır. depo.js sayfası bağlamlıysa: başlık "Evrak hazırla", üst bağlantı o şubenin sayfası, firma/şube seçici ve şablon listesi gizli (şube otomatik seçili; yalnız kişi/refakatçi seçilir). Bağlamsız açılışta (menüden Evrak deposu) eski sayfa aynen çalışır. Akis.hedef tatbikat bağlantısı da bağlam taşır. Test /tmp/t94.py.
- İlke (sonraki işler için): yeni ekranlar şube bağlamında açılırsa geri/üst bağlantı aynı şubenin sayfasına gitmeli; genel menülere (Evrak deposu, Firmalar) atlatmamalı.
- Fotoğraftan personel ekranında kullanıcının ekran görüntüsü v139'dan önceki sürüme aitti (çöp satırlar). Sürüm numarası kontrol edilmeli (sayfa altı "Yeni sürüm NNN"; "Yenile" düğmesi).

## v141 — Fotoğraftan personel: önizleme ve çerçeve (YENİ SOHBETE GEÇİŞ NOTU)
- `fotoper.js`: seçilen/bırakılan fotoğraf önizlenir; kullanıcı fare/parmakla yalnız isim+görev sütununu çerçeveler (pointer olayları), "Çerçeveyi temizle"; okuma çerçevenin 3x büyütülmüş gri halinde yapılır (çerçevesiz tüm fotoğraf). Neden: kullanıcının Koton Atlaspark ekran fotoğrafında tüm sayfa okununca 4 satır çıktı; yalnız isim sütunu kırpılıp 3x büyütülünce yerel tesseract (tur, psm 4/6) Merve Nur Gök, Elanur Düzgüney, Ümmügülsüm Akhan, Sevim Küce+Görsel Sunum Uzmanı, Edanur Çekinmez, Sühedanurtuba Sakaoğlu'nu okudu. CLAHE kötüleştirdi, düz gri iyi.
- Test /tmp/t95.py: önizleme ve çerçeve çizimi çalıştı (gerçek Tesseract CDN'den iner, sandbox'ta denenemedi). Kullanıcı gerçek telefonda/bilgisayarda deneyecek.
- Açık işler: (1) v141'i kullanıcı denesin (çerçeve ile okuma, "Karşılaştır" akışı); (2) Sertifika sayfasını yeni düzene taşı (kullanıcı "taşı" dedi; plan: firma→şube→kişi seç, seçilenleri eski üretici store'una `cert-olusturucu-v1` (alanlar ad, tarih, gorev, proje) yazıp eski üreticiyi iframe'de aç; üretici bozulmayacak); (3) şube dışına çıkan başka bağlantılar için genel tarama (ilke: geçiş yalnız aynı şube; v140'ta atama yazıları düzeltildi); (4) telefonda PDF denemeleri (risk, acil durum, tatbikat) kullanıcıda; (5) Teksen'den risk/acil durum/tatbikat formu örneği gelirse uyarla; (6) 009.2 Teksen oryantasyon formunun gerçek hali gelirse.
- Yeni sohbette "devam et" denince önce DEVIR_NOTU.md'nin son bölümlerini oku; sunucu: `cd /home/claude/benim-sitem && nohup python3 -m http.server 8766 &`.

## v142 — Sertifika şubenin sayfasından; fotoğrafta çerçeve modunda görevsiz isimler de gelir
- Şube evrak sayfasında "Sertifika hazırla": şubenin personelinden kişi seç + eğitim tarihi → eski sertifika üreticisine satır olarak aktarılır (`yeni/sertifika.js`, `Eski.on` → `__certAddMany`). Üst/geri bağlantısı aynı şubeye döner (`#sertifikaeski/fid/şube`). Genel `#sertifika` eskisi gibi çalışır.
- Fotoğraftan personel: çerçeve seçilince görev yazmayan satırlar da (yalnız isim) tabloya gelir.
- Test: /tmp/t96.py (kişi aktarımı ok). Gerçek telefon denemesi kullanıcıda.

## v143 — Sertifikada proje alanı şubeden otomatik dolar
- "Sertifika hazırla" sayfasında "Çalıştığı proje" kutusu firma+şube adıyla gelir (değiştirilebilir); doluysa sertifikada proje satırı basılır (`projeon`).

## v144 — Şube dışı bağlantı taraması
- Tarama sonucu: şube sayfalarından genel sayfaya giden tek kalan bağlantı "Fotoğraftan sonra acil durum ekip listesi" idi; artık şube bağlamıyla (`Depo.onDoldur` 4. parametre) açılır ve geri şubeye döner. Diğer bağlantılar (katılım, sınav, atama, tatbikat, risk, acil durum, sertifika) zaten şubeye bağlı. Tek istisna: şubede kayıt (sicil) yoksa "Hazır formlar" genel Evrak deposuna gider (kayıtsız şubede açacak şube işi yok).

## v145 — Plan ve Hazır formlar şubede kalır; sertifika projesi = firmanın ilk adı
- Şube evrak sayfasında "Yıllık çalışma ve eğitim planı" kutusu; eksik Çalışma/Eğitim Planı "Hazırla" bağlantısı da aynı yola gider. Plan sayfası şubeden gelince firma seçici gizli, üst bağlantı "Şube evrakları" (`Plan.hedef.geri`).
- "Hazır formlar" kayıtsız şubede `Depo.bagla()` ile şubeye bağlı Evrak hazırla sayfasını açar.
- Sertifika "Çalıştığı proje" = firma adının ilk kelimesi, büyük harf (KOTON).
- Test: /tmp/t98.py, t99.py.

## v146 — Katılım formu ve Sınav sayfası: geri bağlantısı şubeye döner
- `KatilimOn`/`SinavOn` şubeden geldiyse üst bağlantı "Şube evrakları" (`#evrak/fid/şube`).
- AÇIK: kullanıcı "resim okuma hala olmadı" dedi (v145 sonrası); hangi sayfa/hata belirsiz, sorulacak.

## v147 — Fotoğraf okuma: iki geçiş (normal + uyarlamalı eşik)
- `okuKanvas`: önce gri/büyütülmüş görüntü (psm 6), sonra yerel uyarlamalı eşikli kopya (psm 4); ikinci geçişte yalnız ilkinde olmayan satırlar eklenir. Resim cihazdan çıkmaz.
- Yerel deneme (kullanıcının ekran fotoğrafı): eşikleme kabul edilen satırı 6→11-18'e çıkardı ama isimler hâlâ bozuk; sorun fotoğrafın kendisi (ekranın kameradan çekilmesi, moiré). En iyi sonuç: ekran görüntüsü (Win+Shift+S / telefon ekran görüntüsü) ya da kâğıt liste; ekran fotoğrafında listeyi yakından, düz ve çerçeveyle çek.
- Gerçek tarayıcıda Tesseract denenemedi (sandbox CDN'e ulaşamıyor); kullanıcı telefonda deneyecek. Sahte motorla birleştirme testi geçti (/tmp/t101.py).

## v148 — Fotoğraf okuma: ikinci geçişteki benzer (tekrar) satırlar elenir
- Kullanıcı v147 sonucu: "biraz daha iyi çıktı" (6 satır, 2 tekrar). Karşılaştırma ilk 14 karakterle, lev≤3. Başka fotoğraflarla deneme sonra yapılacak (kullanıcı kararı).

## v149 — Şube evrak sayfası: önce zorunlu evraklar
- Şube sayfası iki bölüm: "Zorunlu evraklar" (7 Teksen belgesi; eksik/yaklaşan/kontrol önce; eksik olana basınca doğrudan "hazırla" sayfası açılır — risk, acil durum, plan, değerlendirme, tatbikat; Katip sözleşmesi için ayrıntı penceresi) ve "Diğer araçlar" (pano, sertifika, katılım, sınav, hazır formlar…).
- Kararım (kullanıcı: "kalanlar için sıralamaya sen karar ver"): zorunlu = Teksen'deki 7 belge; formatlar mevcut Teksen/uygulama taslakları (risk/acil durum için Teksen formu yok).
- Test: /tmp/t102.py.

## v150 — Personel güncellemesinden sonra: yeni kişi evrakları, çıkan kişi ekip uyarısı
- Fotoğraftan personel uygulandıktan sonra özet panelinde: yeni kişiler için katılım formu, sertifika (yalnız yeni kişiler işaretli gelir, `Sertifika.on`), sınav; çıkarılan kişi varsa "Ekip listesi uyarısı": acil durum planı ekiplerinde (`kigu-acil-v1`) ve risk ekibinde (`kigu-risk-v1`) adı geçiyorsa listelenir + "Acil durum planındaki ekipleri düzelt" düğmesi; "Güncel acil durum ekip listesini hazırla" (b-ekiplist, güncel personelle dolu, şube bağlamlı).
- Hiçbir ekip kaydı kendiliğinden değişmez; yalnız okunur ve uyarılır.
- Test: /tmp/t103.py, t104.py (5 yeni kişi işaretli, uyarı görüldü).

## v151 — Çıkan kişi için atama yazısı düğmeleri
- Çıkan kişi uyarısına: çalışan temsilcisi, destek elemanı, acil durum ekipleri, risk ekibi atama yazıları (güncel personel listesiyle, şube bağlamlı). Atama yazılarında kayıtlı isim tutulmadığı için "uyarı" değil "yeniden hazırla" düğmesi.

## v152 — Eski (sertifika) programın evrakları şube sayfasından açılır
- Şube sayfası "Diğer araçlar": Firma evrak takımı, Personel evrakları, Acil durum eylem planı (eski biçim), Risk değerlendirme raporu (eski biçim), Acil durum rehberi, Görsel afiş. Rota `#eskievrak/<sekme>/<fid>/<şube|~>`; eski sayfa (iframe) açılınca firma seçili gelir (`isg-firms-v1.cur`), şube seçici varsa şube de seçilmeye çalışılır (yalnız evt/evp; edp/rdr'de şube serbest metin). Geri → o şubenin evrak sayfası.
- Henüz yerel (yeni uygulama içi) yazılmadı; biçim aynen eski programdan. Tam yerelleştirme istenirse sıradaki iş: edp/rdr/evt'yi yeni arayüze taşımak (büyük).
- Test: /tmp/t105.py. Şube önseçimi gerçek veriyle denenmedi.

## v153 — Yeni kişiler için personel evrakları düğmesi; yeniden yazma sırası kararı
- Personel güncellemesi özetinde yeni kişi varsa "işbaşı eğitimi ve talimat evrakları" (eski programın Personel evrakları sayfası, şubeli) düğmesi.
- Karar (kullanıcı: "sıralamaya sen karar ver"): Eski programın evrakları telefonda denendikten sonra, işe yarayanlar yeniden yazılacak. Sıra: 1) Personel evrakları (işbaşı/oryantasyon katılım formu + İSG talimat ve taahhütnamesi, kişi başına PDF/ZIP; yeni kişi akışına bağlı), 2) Firma evrak takımı (ekip listesi, destek elemanı, risk ekibi, çalışan temsilcisi atama/eğitim, tatbikat tutanağı), 3) Acil durum eylem planı + Risk değerlendirme raporu (eski biçim; yeni taslaklarla birleştirme), 4) rehber/afiş.
- Kaynak kod: kök index.html (evp satır ~5228 `isbasi`/`talimat`, evt ~4927-4946).

## v155 — Personel evrakları yeni uygulamanın içinde (yeniden yazıldı)
- `yeni/personelevrak.js` + rota `#personelevrak/fid/şube`: şubenin personelinden kişi seç; işbaşı/oryantasyon eğitim katılım formu + İSG talimat ve taahhütnamesi (işyeri türüne göre özel kurallar, Teksen formmgz004.2 metni) kişi başına PDF; birden fazlaysa ZIP. `Depo.motor()` form motorunu (`__OSGB`) Evrak deposu açılmadan kurar.
- Şube sayfasında "Diğer araçlar > Personel evrakları"; personel güncellemesi özetindeki yeni kişi düğmesi yalnız yeni kişileri işaretli açar (`PersonelEvrak.on`).
- Bilinçli fark: eski programdaki "Eğitim formlarına ve sertifikaya gönder" ve T.C. No yok (T.C. alanı boş basılır, elle yazılır). Ayarlar (yer/veren) saklanmaz, her seferinde girilir.
- Sıradaki: Firma evrak takımı (ekip listesi, destek elemanı, risk ekibi, çalışan temsilcisi atama/eğitim, tatbikat tutanağı). Test: /tmp/t106.py.

## v156 — Firma evrak takımı yeni uygulamada; T.C. kutucuğu (kaydedilmez)
- `yeni/evraktakim.js`, rota `#evraktakim/fid/şube`: atama yazıları/ekipler (temsilci, destek, acil ekipler EK-1, ekip listesi, risk ekibi, refakatçi x2), eğitim/tatbikat/tutanaklar (temsilci eğitimi, tatbikat, tespit, kaza, kök neden, araştırma, işe dönüş, teslim), ziyaret formları (mağaza tanıtım, saha, puantaj, faaliyet). Hepsi Depo şablonu; firma/şube/personel/tarih önceden dolu, geri → şube evrakları. Eski "Firma evrak takımı" kutusu kalktı.
- Personel evrakları: her kişinin yanında isteğe bağlı T.C. kutusu (kaydedilmez, yalnız PDF'e basılır). Kullanıcı kararı: T.C. personel listesinde tutulmayacak.
- Sıradaki: Acil durum eylem planı + Risk değerlendirme raporu (eski biçim) — yeni taslaklarla birleştirme; sonra rehber/afiş. Test: /tmp/t107.py.

## v157 — Risk ve Acil durum: tek giriş, iki yol
- Şube sayfası "Diğer araçlar"da dört ayrı kutu (iki taslak + iki eski biçim) yerine iki kutu: "Risk analizi hazırla", "Acil durum planı hazırla" → `#hazirla/risk|acil/fid/şube` (`yeni/hazirla.js`): "Yeni taslak (önerilen)" ya da "Eski biçim" (eski programın rapor/plan sayfası). İki biçim henüz içerik olarak birleştirilmedi; hangisinin tutulacağını kullanıcı telefonda deneyip söyleyecek. Zorunlu evraklardan "Hazırla" doğrudan yeni taslağa gider. Test: /tmp/t108.py.

## v158 — Şube özeti (yazdır) + firma adı düzeltmesi
- Şube evrak sayfası "Diğer araçlar > Şube özeti (yazdır)": tek sayfa — firma/şube/tarih, kayıtlı personel sayısı, zorunlu evrak durumu tablosu, sorumluluk notu. Hiçbir şey kaydedilmez (yalnız mevcut verilerden üretilir; "bugün yapılanlar" kaydı bilinçli olarak YAPILMADI: otomatik kayıt ilkesine aykırı).
- Hata düzeltildi: evrak.js şube bölümünde `UI.firmaAd(F)` özet nesnesiyle çağrılıyordu → "adsız firma" (Hazır formlar bağlamı dahil). Artık `UI.firma(fid)`.
- Test: /tmp/t109.py.

## v159 — Zorunlu evrak kutularında yenileme tarihi/açıklama
- Kutu altı artık `docEval` açıklamasını gösterir (ör. "Yenileme tarihi 19.12.2031", "Sözleşme dosyası aylık yenilenmeli", "45 gün sonra yenilenmeli (…)"); Şube özeti tablosuna "Açıklama" sütunu eklendi.

## v160 — Ana sayfa Evrak kutusunda eksik/yaklaşan sayısı
- `Evrak.ozet(UI)` → {eksik, yak}; Ana sayfadaki "Evrak" kutusu "N eksik · M yaklaşan belge" yazar (eksik varsa uyarı rengi). Tıklayınca eskisi gibi #evraklar. Test verisinde 326 eksik (çoğu "dosya yüklenmemiş"): gerçek veride sayı, Teksen'den gelen belge bilgisine göre değişir.

## v161 — Yıllık planlar üç ayrı alan; şubeye bağlı plan; risk ve acil düzeltmeleri
- Yeni sayfa `#yillik` (yeni/yillik.js): Yıllık eğitim planı, Yıllık çalışma planı, Yıllık değerlendirme raporu. Her alanda firma seçilir; "Seçili şubeleri toplu çıkar (ZIP)" ve şube satırından tek tek PDF/Word/Excel. Şube evrakları sayfasından `#yillik/<egt|cal|deg>/<fid>/<şube|~>` (yalnız o şube, toplu/şube geçişi yok). `~` = şubesiz firma.
- plan.js: plan kaydı artık `fid|şube` anahtarıyla (eski firma düzeyi kayıt "firma geneli şablon" olarak kalır; şube kaydı yoksa ondan türetilir, şube bilgileri (adres, SGK, tehlike, çalışan sayısı, ziyaret sıklığı) şubenin kendisinden gelir, başka şubeninki geçmez). `window.__planDosya(firma,tür,şube,biçim,yıl)` tek dosya üretir, kayıt yazmaz. `Plan.sessiz=true; Plan.sayfa(UI)` ekranı çizmeden üreticiyi hazırlar. Ziyaret sıklığı artık "Ziyaret sıklıkları" ayarından (Siklik) okunur; yıl varsayılanı Kasım-Aralıkta gelecek yıl. Resmî form yalnız PDF; Word/Excel'de kısa plan çıkar.
- Eski kaşe seçeneğindeki tanımsız `stamps` hatası düzeltildi.
- degerlendirme.js: `Degerlendirme.dosya(UI,yer,yıl,pdf|docx|xlsx)`, `hazirMi`, `yil`; Excel işlevi ortak (`excelYapi`).
- Risk (yeni taslak): renkli risk sınıfı, firma logosu, Excel indir; sınır puanları eski tabloyla aynı (20, 70, 200 ve üstü dahil). Hazır liste yazısı "A4 yatay". Acil durum planı ve Şube özeti dikey (`@page acil`).
- Hazır formlar kutusu hep şube bağlamlı Evrak hazırla sayfasına gider. Hazırla/periyodik bağlantıları şubeye bağlı plan sayfasına gider (Akkurtlar eski davranış).
- Test: jsdom ile Excel/Word çıktısı ve ZIP akışı denendi (şube bilgisi, yıl, kayıt yazılmadığı); PDF ve telefon görünümü denenmedi.

## ## v162 — Genel kontrol
- Rota/bağlantı taraması: bozuk bağlantı yok. Betik, önbellek (sw.js) ve sürüm numaraları tutarlı.
- plan.js: şube bağlamı (SB, YIL0) yanlış kapsamda atanıyordu; düzeltildi. Tanımsız `saveFirms` ve `LOGO_TEKSEN` tanımlandı (varsayılan kurum logosu teksen-logo.png).
- Plan editörü şubeden/yıllıktan açılınca artık kendiliğinden kayıt yazmıyor (tür seçimi bellekte tutulur, ilk gerçek değişiklikte kaydedilir).

## v163 — Çalışma planı PDF düzeni
- Yazı boyutu küçültülmeden yönetmelik sütunu genişletildi, sayfa kırma eşiği gevşetildi; örnek çalışma planı 3 yerine 2 sayfa.
- Kullanıcı için "Kerem İGU kontrol şeması" (Docs) hazırlandı; kullanıcı kontrol ettikçe sonuç bildirecek. Koton: kullanıcı hatırlatana kadar hatırlatma yapılmayacak.

## v164 — Ziyaret öncesi evrak hazırlığı (Takvim)
- hazirlik.js: hazırlık maddelerine belge anahtarı (`k`) eklendi. Takvimde dönem başında "Ziyaretten önce hazırlanacak evrak var" uyarı kutusu, yer kartında "Evrak: N eksik" rozeti, her maddede ilgili sayfaya "Hazırla ›" bağlantısı (Akis.hedef).
- Toplu: dönem için "Yıllık planları toplu hazırla (ZIP)", yer bazında "Bu yerin eksik planlarını hazırla". Yalnız yıllık eğitim, çalışma, değerlendirme otomatik; Koton mağazası değerlendirmesi hariç. Yıl = ziyaret yılı. Firma/şube klasörlü ZIP; biri hata verirse diğerleri sürer.
- yillik.js: dışa açık `tek`, `toplu`, `degHazirMi`, `guv`.
- Uyarı, belge Teksen'e yüklenip veri yeniden alınana kadar durur. Hiçbir "hazırlandı" kaydı tutulmaz (iki cihaz ve yedek yükü yok).
- Kullanıcı: Koton için hatırlatma yapma, kendisi hatırlatana kadar.

## v165 — Uyarılar'a evrak hazırlığı kutusu
- Program > Uyarılar: "Ziyaretten önce hazırlanacak evrak" kutusu (bu ay + gelecek ay, yer ve evrak sayısı). Basınca Takvim açılır, dönem otomatik seçilir (Hazirlik.evrakSayim, donemSec).
- Bekleyen: sayfa düzeni sadeleştirme (kullanıcı "çok karışık" dedi; öneri onay bekliyor).

## v166 — Sayfa düzeni sadeleştirme
- Ortak kutu görünümü: `.ana-kart` / `.ana-izgara` (merkez.js `liste`, egitimicerik listesi). Başlık üstte, açıklama altta, eşit boy; telefonda tek sütun. Eski `.ana-oge` yalnız egitimicerik içerik blokları için kaldı.
- Evrak merkezi: 6 sık kullanılan kutu + kapalı "Diğer araçlar (5)". Üç yıllık alan tek "Yıllık plan ve raporlar" kutusunda. Eğitim: 6 kutu, başlıksız. Teksen: başlıksız.
- "Kayıt işlemleri kapalı" uyarısı tek satırlık şerit (`.bilgi.serit`); sayfa düğmeleri (`islem`) şeritle karışmaz.
- Kullanıcı kuralı: "uygundur / onaylıyorum / devam et" dediğinde yüklemeye (push) izin var.
- Sıradaki fikir: Firmalar sayfasındaki tekrarlı "Teksen verisi alınmamış" satırı; Ayarlar, Takvim ve Uyarılar sayfalarının gözden geçirilmesi.

## v167 — Düzen turu 2
- Yan menü ve üst sekme vurgusu rota gruplarına göre (Uyarılar → Program, Yıllık/Risk/Koton → Evrak, Esitle/Fark/Siklik → Teksen). Önceden bilinmeyen rota "Ana sayfa" vurgulanıyordu.
- Uyarılar: kutulardaki tekrar eden "firma/şube" alt yazısı kalktı; sıfır sayılı kutular yeşil kenarlı.
- Takvim: iki uzun not "Bu sayfa nasıl çalışır" kapalı bölümüne alındı.
- Firmalar: tekrarlı "Teksen verisi alınmamış" satırı kaldırıldı; "görünmeyen" açıklaması kutu yerine küçük not.

BEKLEYENLER (v161 sonrası, yeni sohbet için)
Kullanıcı telefonda deneyip bildirecek:
1. Yıllık planlar (`#yillik`): üç alan, ZIP ve şube şube indirme, PDF görünümü; değerlendirme raporunda "hazırlanmamış şube boş taslak" davranışı.
2. Risk analizi (renk, logo, Excel) ve Acil durum planı yeni taslak ile eski biçim karşılaştırması; eski renkli Ek-1 tablosu hâlâ eski uygulamada.
3. Fotoğraftan personel (v148): başka fotoğraflarla deneme.
4. Personel evrakları ZIP'i, Firma evrak takımı, Şube özeti: telefonda görünüm/sığma.
5. Koton planları: kullanıcı Aralık ziyaretleri bitince bakılacak (şimdi iş yok).
6. Akkurtlar firmasında plan bağlantısı eski davranışta bırakıldı (kullanıcı kararı).
7. Rehber ve afiş (eski biçim) şimdilik kalıyor.
Kurallar: sade Türkçe; kısa plan, "yap" deyince yap, rapor; kişisel veri depoya konmaz; hiçbir şey kendiliğinden kaydedilmez/gönderilmez; mesaj sonunda numaralı onay soruları; commit sonuna Co-Authored-By ve Claude-Session satırları.

## v312 (24.12.2026) Temel İSG küçük konular
- `mikroveri.js`: 12 yeni 5-7 dk modül (tehlike-risk, haklar, düzen, kaza/ramak kala, meslek hastalığı, el hijyeni, psikososyal, kayma/merdiven, elle taşıma, kimyasal, KKD, deprem). Her biri: slayt, "birlikte yapalım" etkinliği, 3-4 soru, ilgili animasyon bağlantısı. 6 mevcut konu (isbasi, yangin, elektrik, isaret, ilkyardim, ergonomi) programa `dk/grup` ile eklendi. Toplam 18 modül.
- `temel.js` (`#temel`): gruplu liste, modül seçince süre toplamı, "Anlatıldı" (tarih, `kigu-temel-v1`, yedeğe dahil), "Seçilenler için katılım formu" (`KatilimTemel` ile katilim.js'e ad/içerik/süre aktarır), seçilenleri kopyala.
- `egitimicerik.js` konu sayfası: etkinlik ve animasyon düğmeleri. Merkez > Eğitim: "Temel İSG · küçük konular" kutusu.
- Süre toplamı mevzuat yeterliliği iddiası değildir; sayfadaki not bunu söyler.

## v313 (24.12.2026) Temel İSG: resmî konu başlıklarına göre
- Kullanıcı yönetmelik konu listesini gönderdi (1 Genel a-ç, 2 Sağlık a-d, 3 Teknik a-i, 4 İşe özgü, az tehlikeli). `temel.js` artık bu 22 başlığa göre dizili; her modülün `no` alanı (örn. 3a) var (`mikroveri.js` NO tablosu).
- 13 yeni modül eklendi (mevzuat, hukuki sonuçlar, biyolojik, bağımlılık, fiziksel, patlama, iş ekipmanı, ekranlı araç, kaza sebepleri, güvenlik kültürü, acil durum/tahliye/kurtarma, kapalı ortam, özel riskli ekipman). Toplam 31 modül, 22 başlığın hepsi kapsanıyor.
- Sayfada "kapsanan başlık x/22", başlık yanında ✓; katılım formu içeriği resmî başlıkları (1.a) ...) yazar.
- Liste yalnız az tehlikeli sınıf içindir; tehlikeli/çok tehlikeli 4. bölüm değerlendirmesi yapılmadı.

## v314 (24.12.2026) Modül slaytları
- 25 yeni Temel İSG modülü için `slayt/temel-*.pptx` (amaç, slaytlar, etkinlik, sınav; LibreOffice'te görsel kontrol edildi, gerçek PowerPoint'te açılmadı). `slaytliste.js` 78 kayıt. `temel.js` modül kartında "PowerPoint" düğmesi (`k.ppt`, `mikroveri.js` PPT tablosu).
- Üretici: isg-kutuphane/slayt-arac/mk4.py (+ modüllerden dışa aktarım komutu OKU.md'de). Metin değişirse pptx yeniden üretilmeli.

## v315 (24.12.2026) İşe özgü paketler
- `temel.js`: "İşe özgü paketler" (mağaza/kasa, depo, mutfak, ofis, temizlik, güvenlik/kapı). Paket = modül listesi (`PAKET`) + ilgili talimat bağlantıları; "Paketi ekle" seçime ekler, "Ortak çekirdek" (14 modül, 86 dk, `CEKIRDEK`) ve "Seçimi temizle" düğmeleri. Paket içeriği benim kararımdır; uzman değiştirebilir (temel.js PAKET/CEKIRDEK dizileri).

## v316 (24.12.2026) Sınav kâğıdı
- `temel.js`: "Seçilenlerden sınav kâğıdı" (modül başına 1/2/tüm soru). A4 yazdırma: ad-soyad/imza alanı, şıklar döndürülerek (hep A çıkmaması için), 2. sayfada cevap anahtarı (katılımcıya verilmeden ayrılmalı). Puan/kaydet yok; kâğıt işlemi uzmandadır.

## v317 (24.12.2026) 2 yeni animasyon
- `animasyon.js`: "El yıkama: 20 saniye, 4 adım" (dizin 10) ve "Forklift: yaya yolu, düşük yük, dur ve bak" (dizin 11). Toplam 12 hazır. İkisi masaüstü Chrome ekran görüntüleriyle adım adım kontrol edildi; ses ve gerçek Türkçe seslendirme telefonda denenmedi.
- `mikroveri.js`: hijyen ve biyolojik modüllere animasyon 10, özel riskli ekipman modülüne 4 ve 11 bağlandı.
- Forklift metni "yalnız eğitimli ve yetkili operatör" der; belge veya mevzuat numarası vermez.

## v318 (24.12.2026) 2 yeni animasyon
- `animasyon.js`: "Yangında duman: eğil, kapıyı kontrol et, çık" (dizin 12) ve "Zor müşteri: sakin kal, sınır koy, bildir" (dizin 13). Toplam 14 hazır. Adımlar masaüstü Chrome görüntüleriyle kontrol edildi; ses telefonda denenmedi.
- `mikroveri.js`: yangın konusuna 12, acil durum modülüne 12, psikososyal modüle 13 bağlandı.
- Duman metni: alçak git, ağız-burun ıslak bezle, sıcak kapıyı açma, asansör yok, geri dönme, 112.

## v319 (24.12.2026) Temel İSG sayfasında video kutusu
- Kullanıcının 45 MB'lık Temel İSG mp4 videosu var. Yeni depolama yok: mevcut "Hızlı yol: tek video" (IndexedDB `kigu-anim-medya`) kullanılır. `temel.js` üstüne "Eğitim videosu" kutusu: cihazdaki tek-video kayıtlarını ▶ düğmesiyle listeler; `Animasyon.medyaListe` dışa açıldı.
- Küçük webm ile denendi (ekle, listele, oynat, ses ve kontroller açık). 45 MB'lık gerçek dosya telefonda denenmedi. Video yedeğe girmez; orijinal dosya kullanıcıda kalmalı.

## v320 (24.12.2026) Video yükleme sağlamlaştırıldı
- Kullanıcı 45 MB mp4'ü telefonda "yüklenmedi" dedi (hata metni bilinmiyor). `animasyon.js`: hızlı video yolu artık dosyayı bellekte Blob'a çevirir (`mOku`), MIME boşsa uzantıdan video tipi verir, boyutu ve aşamayı yazar ("Okunuyor / Kaydediliyor"), düğmeyi kilitler; `mYaz` abort ve kota hatasını açık Türkçe mesajla bildirir.
- 45 MB rastgele mp4 ile masaüstü Chrome'da ekleme+listeleme çalıştı; telefonda gerçek dosya denenmedi. Hâlâ olmazsa yedek yol: videoyu depoya koyup bağlantı vermek.

## v321 (24.12.2026) Video yükleme Temel İSG sayfasında
- Kullanıcı "video yükle"ye basınca animasyon sayfasına geçmesinden şikâyet etti. `Animasyon.hizliVideo(UI,yenile)` dışa açıldı; `temel.js` "Eğitim videosu" kutusuna doğrudan başlık+dosya+"Videoyu ekle" formu gömüldü (sayfadan ayrılmaz, eklenince yenilenir). Tüm videolar için "Tüm videolar / animasyonlar" bağlantısı duruyor.

## v322 (25.12.2026) YouTube bağlantısı
- `temel.js`: Eğitim videosu kutusuna "YouTube bağlantısı ekle" (bağlantı, başlık, isteğe bağlı bölüm satırları "23:00 Yangın"). Kayıt `kigu-yt-v1` (yedeğe dahil, anahtar `ytlink`). Oynatma: youtube-nocookie gömme iframe'i, bölüm düğmesi `start=` ile o saniyeden açar; "YouTube'da aç" yedek bağlantısı.
- Bağlantı ayrıştırma, bölüm süresi hesabı (23:00 → 1380 sn) ve iframe adresi masaüstü Chrome'da denendi. Sandbox YouTube'a erişemediği için gerçek oynatma denenmedi. Yalnızca genel veya "liste dışı" ve gömmeye izinli videolar oynar; çevrimdışı çalışmaz.

## Herkese açık sertifika aracı (`sertifika/`) · 30.12.2026
- Bağımsız tek sayfa PWA: `.../benim-sitem/sertifika/`. Temel İSG Eğitimi Belgesi (2 sayfa) canvas ile sıfırdan çizilir; kişisel veri, Teksen/Akkurt logosu, imza örneği YOKTUR. Logo ve imzayı kullanıcı kendi cihazında yükler; veri localStorage `sertifika-v1`, sunucuya gitmez.
- Özellikler: tek kişi / toplu liste (TC sütunu alınmaz), tehlike sınıfı metni, PDF / toplu PDF / JPG.
- Eski uygulamanın (index.html) sertifika bölümüne dokunulmadı.
