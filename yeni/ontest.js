/* Ön test / Son test: 10 soru = 5 temel İSG + 5 sektöre özel. Cevap anahtarı ayrı sayfa.
   Hiçbir kaydı YAZMAZ; çıktı yazdırma penceresinde açılır (PDF olarak kaydedilebilir). */
window.OnTest=(function(){
  /* soru: [metin,[A,B,C],doğruIndex] */
  var TEMEL=[
    ['Tehlike ile risk arasındaki fark hangisidir?',['İkisi de aynı şeydir','Tehlike zarar verme potansiyeli, risk bu zararın olma ihtimali ve şiddetidir','Risk her zaman tehlikeden büyüktür'],1],
    ['İş kazası, işveren tarafından SGK\'ya en geç ne zaman bildirilir?',['Kazadan sonraki 3 iş günü içinde','Ay sonunda','Yalnız yaralanma ağırsa bildirilir'],0],
    ['Acil çıkış kapıları ve yürüme yolları için hangisi doğrudur?',['Gerekirse eşya konabilir','Her zaman boş ve açık olmalıdır','Yalnız gece kapalı tutulur'],1],
    ['Acil sağlık yardımı için hangi numara aranır?',['155','110','112'],2],
    ['Size verilen koruyucu donanımı (KKD) nasıl kullanmalısınız?',['İşe uygun ve eğitimde anlatıldığı gibi, gerektiği her zaman','Yalnız amir görürken','Rahatsız ediyorsa çıkarırım'],0]
  ];
  var SEKTOR={
    magaza:{ad:'Mağaza / giyim',s:[
      ['Reyonda ağır koliler hangi rafa konmalıdır?',['En üst rafa','Alt raflara','Fark etmez'],1],
      ['Seyyar merdivenle çalışırken hangisi doğrudur?',['Tepe basamağına çıkılır','Merdiven sağlam ve kaymaz ayaklı olmalıdır','Merdiveni tek başına, eğik koymak yeterlidir'],1],
      ['Zemine sıvı döküldüğünde ilk yapılacak iş nedir?',['Üzerine basmamaya çalışıp devam etmek','Hemen silmek ve uyarı levhası koymak','Mesai bitimini beklemek'],1],
      ['Alarm iğnesi (ürün güvenlik etiketi) nasıl çıkarılır?',['Elle çekerek','Makasla keserek','Kasadaki özel cihazla'],2],
      ['Ağır bir kutuyu taşırken sırt nasıl tutulmalıdır?',['Düz, dizler bükülerek','Öne eğik','Fark etmez'],0]
    ]},
    yemek:{ad:'Yemek / mutfak',s:[
      ['Mutfakta kızgın yağ yangınında hangisi doğrudur?',['Üzerine su dökülür','Gaz kesilir, kapak veya yangın battaniyesi ile örtülür','Yelpazeyle söndürülmeye çalışılır'],1],
      ['Mutfakta LPG / doğalgaz kokusu duyulursa ilk ne yapılır?',['Ocağı yakıp kontrol edilir','Vana kapatılır, kıvılcım çıkarılmaz, ortam havalandırılır','Elektrik düğmesine basılır'],1],
      ['Düşen bir bıçağa karşı doğru davranış hangisidir?',['Yakalamaya çalışmak','Geri çekilip düşmesine izin vermek','Ayakla durdurmak'],1],
      ['Sıcak tencerenin kapağı nasıl açılır?',['Yüze doğru, hızlıca','Buhar kendinizden uzağa gidecek şekilde','Eldivensiz, çabucak'],1],
      ['Islak elle elektrikli cihaza dokunmak neden tehlikelidir?',['Elektrik çarpması riski vardır','Cihaz kirlenir','Tehlikeli değildir'],0]
    ]},
    ofis:{ad:'Ofis / genel',s:[
      ['Bilgisayar ekranı nasıl konumlandırılmalıdır?',['Göz hizasında','Çok aşağıda','Başın üstünde'],0],
      ['Uzun süre bilgisayar başında çalışırken ne önerilir?',['Hiç ara vermemek','Saatte bir kısa mola vermek','Ekrana yaklaşmak'],1],
      ['Çoklu prizler için hangisi doğrudur?',['Zincirleme bağlanabilir','Zincirleme bağlanmaz, aşırı yüklenmez','Üstü örtülmelidir'],1],
      ['Yürüme yolundaki kablo için ne yapılmalıdır?',['Olduğu gibi bırakılır','Yoldan kaldırılır veya koruma altına alınır','Halı altına itilir'],1],
      ['Ofiste yangın söndürücünün önü için doğru olan hangisidir?',['Eşya konabilir','Açık ve ulaşılabilir olmalıdır','Dolabın arkasında saklanır'],1]
    ]}
  };
  var HRF=['A','B','C'];

  function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function sorular(sk){ var S=SEKTOR[sk]||SEKTOR.magaza; return TEMEL.map(function(q){ return {q:q,tur:'Temel İSG'}; }).concat(S.s.map(function(q){ return {q:q,tur:S.ad}; })); }
  function fmt(v){ var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||''); return m?m[3]+'.'+m[2]+'.'+m[1]:''; }

  function sayfaHtml(baslik,L,kisi,o){
    var h='<section class="sf"><h1>'+esc(baslik)+'</h1><table class="ust"><tr><td>Firma: <b>'+esc(o.firma)+'</b></td><td>Tarih: <b>'+esc(fmt(o.tarih))+'</b></td></tr>'+
      '<tr><td>Ad Soyad: <b>'+esc(kisi.ad||'')+'</b>'+(kisi.ad?'':'<span class="cz"></span>')+'</td><td>Görev: <b>'+esc(kisi.gorev||'')+'</b>'+(kisi.gorev?'':'<span class="cz"></span>')+'</td></tr></table>';
    h+='<p class="yon">Her soruda yalnız bir doğru cevap vardır. Doğru şıkkı daire içine alın.</p>';
    L.forEach(function(x,i){
      h+='<div class="so"><b>'+(i+1)+'. '+esc(x.q[0])+'</b><br>'+x.q[1].map(function(s,j){ return '<span class="sk">'+HRF[j]+') '+esc(s)+'</span>'; }).join('')+'</div>';
    });
    h+='<p class="alt">Doğru: ____ / 10 &nbsp;&nbsp; Puan: ____ &nbsp;&nbsp; İmza: ____________</p></section>';
    return h;
  }
  function anahtarHtml(L,baslik){
    var h='<section class="sf"><h1>Cevap anahtarı — '+esc(baslik)+'</h1><table class="ak">';
    L.forEach(function(x,i){ h+='<tr><td>'+(i+1)+'</td><td><b>'+HRF[x.q[2]]+'</b></td><td>'+esc(x.q[1][x.q[2]])+'</td><td class="tr">'+esc(x.tur)+'</td></tr>'; });
    return h+'</table><p class="alt">Her doğru cevap 10 puan. Geçme puanı: 70.</p></section>';
  }
  function ac(o){
    var w=window.open('','_blank'); if(!w){ alert('Açılır pencereye izin ver.'); return false; }
    var L=sorular(o.sektor), baslik=(o.tur==='son'?'SON TEST':'ÖN TEST')+' — İş Sağlığı ve Güvenliği Eğitimi';
    var K=o.kisiler.length?o.kisiler:[{}];
    var h='<meta charset="utf-8"><title>'+esc(baslik)+'</title><style>@page{size:A4;margin:14mm}body{font-family:Arial,sans-serif;font-size:13px;color:#111}section.sf{page-break-after:always}h1{font-size:18px;color:#0b4f8a;margin:0 0 10px}.ust{width:100%;border-collapse:collapse;margin-bottom:8px}.ust td{border:1px solid #999;padding:7px;width:50%}.cz{display:inline-block;min-width:150px;border-bottom:1px solid #333}.yon{font-size:12px;color:#444;margin:6px 0 10px}.so{margin:0 0 9px;line-height:1.45}.sk{display:block;margin-left:18px}.alt{margin-top:14px;font-size:13px}.ak{border-collapse:collapse;width:100%}.ak td{border:1px solid #999;padding:6px}.tr{color:#555;font-size:11px}</style>';
    K.forEach(function(k){ h+=sayfaHtml(baslik,L,k,o); });
    if(o.anahtar) h+=anahtarHtml(L,baslik);
    w.document.write(h); w.document.close(); setTimeout(function(){ w.print(); },400); return true;
  }

  function sayfa(UI){
    var E=UI.E, ana=document.getElementById('ana');
    UI.sayfa('Ön test / Son test','10 soru: 5 temel İSG + 5 sektöre özel. Kişi başına bir sayfa; cevap anahtarı en sonda ayrı sayfa. Hiçbir şey kaydedilmez.',[['Eğitim','#egitim']]);
    var kap=E('div','form'); ana.appendChild(kap);
    function alan(ad,tip,deger){ var l=E('label'); l.appendChild(E('span',null,ad)); var i=document.createElement(tip==='area'?'textarea':tip==='select'?'select':'input'); if(tip!=='area'&&tip!=='select') i.type=tip||'text'; if(deger!=null&&tip!=='select') i.value=deger; l.appendChild(i); kap.appendChild(l); return i; }
    var sT=alan('Test','select'); [['on','Ön test (eğitimden önce)'],['son','Son test (eğitimden sonra)']].forEach(function(x){ var op=E('option',null,x[1]); op.value=x[0]; sT.appendChild(op); });
    var sS=alan('Sektör (5 soru buna göre)','select'); Object.keys(SEKTOR).forEach(function(k){ var op=E('option',null,SEKTOR[k].ad); op.value=k; sS.appendChild(op); });
    var fF=alan('Firma','text',''), fT=alan('Tarih','date','');
    var fK=alan('Kişiler (her satır: Ad Soyad ; Görev). Boş bırakırsanız boş form çıkar.','area',''); fK.rows=6;
    var lA=E('label'); var cA=document.createElement('input'); cA.type='checkbox'; cA.checked=true; lA.appendChild(cA); lA.appendChild(document.createTextNode(' Cevap anahtarı sayfası da olsun')); kap.appendChild(lA);
    var isl=E('div','islemler alt'), b=E('button','dugme ana','Testi aç / yazdır'); b.type='button'; isl.appendChild(b); kap.appendChild(isl);
    b.addEventListener('click',function(){
      var K=fK.value.split(/\n+/).map(function(l){ return l.trim(); }).filter(Boolean).map(function(l){ var a=l.split(/[;\t]/); return {ad:(a[0]||'').trim().replace(/\s+/g,' '),gorev:(a[1]||'').trim()}; });
      ac({tur:sT.value,sektor:sS.value,firma:fF.value.trim(),tarih:fT.value,kisiler:K,anahtar:cA.checked});
    });
    ana.appendChild(E('p','not','Sorular genel bilgidir. Firmaya özel konular için eğitimi veren uzman soruları kontrol eder.'));
  }
  return {sayfa:sayfa,sorular:sorular,SEKTOR:SEKTOR,TEMEL:TEMEL};
})();
