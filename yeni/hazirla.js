/* Risk analizi / Acil durum planı: tek giriş, iki yol (yeni taslak ya da eski biçim). Şube bağlamı korunur. */
window.Hazirla=(function(){
  var T={
    risk:{baslik:'Risk analizi hazırla',a:['Yeni taslak (önerilen)','Fine-Kinney tablosu; hazır tehlike listeleri (ortak, ofis, yemekhane, okul); A4 yatay PDF, renkli risk sınıfı, Excel; kayıt bu cihazda.','#risk/'],b:['Eski biçim: Risk değerlendirme raporu','Eski programdaki rapor (amaç, kapsam, yöntem, Ek-1 tablo).','#eskievrak/rdr/']},
    acil:{baslik:'Acil durum planı hazırla',a:['Yeni taslak (önerilen)','13 acil durum türü, 5 ekip, sektöre göre hazır seçimler; A4 PDF; kayıt bu cihazda.','#acildurum/'],b:['Eski biçim: Acil durum eylem planı','Eski programdaki plan (tahliye, ekip listeleri Ek-1, yetkililer Ek-2, kroki Ek-3).','#eskievrak/edp/']}
  };
  function sayfa(UI,tur,fid,sube){
    var E=UI.E, ana=document.getElementById('ana'), F=fid?UI.firma(fid):null, t=T[tur], enc=encodeURIComponent;
    if(!F||!t){ location.replace('#evrak'); return; }
    var son='/'+enc(fid)+'/'+enc(sube||'~');
    UI.sayfa(t.baslik,'Bu şube için: '+UI.firmaAd(F)+(sube?' · '+sube:'')+'. İki yol var; hangisiyle hazırlayacağınızı siz seçersiniz.',[['Şube evrakları','#evrak'+son]]);
    var g=UI.izgara();
    [t.a,t.b].forEach(function(x){ UI.kutu(g,{ad:x[0],alt:x[1],href:x[2]+enc(fid)+'/'+enc(sube||'~')}); });
  }
  return {sayfa:sayfa};
})();
