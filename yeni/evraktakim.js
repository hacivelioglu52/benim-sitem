/* Firma evrak takımı (şube): atama yazıları, ekip listeleri, tutanaklar. Her biri Teksen formudur; firma/şube/personel bilgisi gelir, geri kalanı sizin yazdığınız alanlardır.
   Hiçbir şey kendiliğinden kaydedilmez ya da gönderilmez. */
window.EvrakTakim=(function(){
  var GRUP=[
    ['Atama yazıları ve ekipler',[['b-temsatama','Çalışan temsilcisi atama formu'],['b-destek','Acil durum destek elemanı atama formu'],['b-acilekip','Acil durum ekipleri (EK-1, hepsi bir arada)'],['b-acilekip-a','Acil durum: genel koordinasyon ekibi'],['b-acilekip-b','Acil durum: yangın güvenlik ve söndürme ekibi'],['b-acilekip-c','Acil durum: ilk yardım ekibi'],['b-acilekip-d','Acil durum: tahliye ve kurtarma ekibi'],['b-acilekip-e','Acil durum: koruma ekibi'],['b-ekiplist','Acil durum ekip listesi'],['b-riskekip','Risk değerlendirmesi ekibi atama formu'],['b-refe','Engelli personel refakatçi atama yazısı'],['b-gebe','Gebe personel refakatçi atama yazısı']]],
    ['Eğitim, tatbikat ve tutanaklar',[['b-temseg','Çalışan temsilcisi eğitim katılım formu'],['b-tatbikat','Acil durum tatbikat planı ve raporu'],['b-tespit','İSG tespit tutanağı'],['b-kaza','İş kazası tutanağı'],['b-kok','Kök neden analiz formu'],['b-arast','Kaza araştırma raporu'],['b-donus','İşe dönüş eğitim formu'],['b-teslim','Teslim tutanağı']]],
    ['Güncel sürümler (Teksen formları aynen durur)',[['g-destek','Destek elemanı atama formu (Güncel)'],['g-ekiplist','Acil durum ekip listesi (Güncel)'],['g-isbasi','İşbaşı ve oryantasyon eğitim formu (Güncel)'],['g-talimat','Talimat ve taahhütname (Güncel)'],['g-kaza','İş kazası tutanağı (Güncel)'],['g-refe','Engelli personel refakatçi yazısı (Güncel)'],['g-gebe','Gebe personel refakatçi yazısı (Güncel)']]],
    ['Ziyaret formları',[['b-magaza','Mağaza tanıtım bilgi formu'],['b-saha','Saha kontrol formu'],['b-puantaj','İGU / İH puantaj'],['b-faaliyet','Faaliyet kontrol listesi']]]
  ];
  function sayfa(UI,fid,sube){
    var E=UI.E, ana=document.getElementById('ana'), F=fid?UI.firma(fid):null, V=UI.veri(), enc=encodeURIComponent;
    if(!F){ location.replace('#evrak'); return; }
    var fa=UI.firmaAd(F), mg=fa+(sube?' '+sube:''), t=(window.Hesap&&Hesap.today?Hesap.today():new Date().toISOString().slice(0,10)), tr=t.slice(8,10)+'.'+t.slice(5,7)+'.'+t.slice(0,4);
    UI.sayfa('Firma evrak takımı','Bu şube için: '+mg+'. Firma bilgisi ve personel listesi gelir; imza ve yetkili alanlarını siz yazarsınız. PDF yalnız telefona iner.',[['Şube evrakları','#evrak/'+enc(fid)+'/'+enc(sube||'~')]]);
    var kisiler=((V.kisiler||{})[fid+'|'+(sube||'')]||[]).filter(function(k){ return k&&k.ad; });
    ana.appendChild(E('h2',null,'Birlikte hazırlanacak formlar')); var ib=UI.izgara();
    ['yeni','temsilci','kaza','acil'].forEach(function(k){ UI.kutu(ib,{ad:(window.Birlikte.PAKET[k]||window.Birlikte.SERI[k]).ad,alt:((k==='acil'||k==='yeni')?'firma ve tarih her forma hazır gelir; sırayla açılır':'ortak bilgi bir kez yazılır, hepsi birlikte PDF olur'),href:'#birlikte/'+enc(fid)+'/'+enc(sube||'~')+'/'+k}); });
    GRUP.forEach(function(g){ ana.appendChild(E('h2',null,g[0])); var iz=UI.izgara();
      g[1].forEach(function(x){ UI.kutu(iz,{ad:x[1],alt:'hazır form',tik:function(){
        if(window.Depo&&window.Depo.onDoldur) window.Depo.onDoldur(x[0],{'Firma adı':fa,'Firma / işyeri adı':fa,'Mağaza adı':mg,'Mağaza / firma adı':mg,'Mağaza':mg,'Tarih':tr,'Hazırlanma tarihi':tr},kisiler,{fid:fid,sube:sube||'',geri:location.hash,ad:mg});
        location.hash='#depo/sablon/'+enc(x[0]); }}); });
    });
    ana.appendChild(E('p','not','Personel evrakları (işbaşı eğitimi, talimat) ve sertifika şube sayfasında ayrıca durur.'));
  }
  return {sayfa:sayfa};
})();
