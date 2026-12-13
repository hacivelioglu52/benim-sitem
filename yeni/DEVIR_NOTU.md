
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
