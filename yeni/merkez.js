/* Merkez: ana sayfadaki 6 alanın sayfaları (Bugün, Evrak, Eğitim, Teksen).
   Bugünün ziyaret yerleri Teksen aylık planından gelir (program.js + hazirlik.js). Hiçbir kaydı YAZMAZ, DEĞİŞTİRMEZ, SİLMEZ.
   Bu sayfalar yalnız mevcut sayfalara yönlendirir; yeni veri tutmaz. */
window.Merkez=(function(){
  var H=window.Hesap;
  var AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  var GUN=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];

  function tarihYazi(iso){
    var d=new Date(Date.UTC(+iso.slice(0,4),+iso.slice(5,7)-1,+iso.slice(8,10)));
    return (+iso.slice(8,10))+' '+AY[+iso.slice(5,7)-1]+' '+iso.slice(0,4)+' '+GUN[d.getUTCDay()];
  }
  function oge(UI,yer,o){
    var x=UI.E(o.href?'a':'button','ana-oge'+(o.ton?' '+o.ton:'')); if(o.href) x.href=o.href; else{ x.type='button'; x.addEventListener('click',o.tik); }
    x.appendChild(UI.E('b',null,o.ad)); if(o.alt) x.appendChild(UI.E('span',null,o.alt)); yer.appendChild(x); return x;
  }
  function liste(UI,baslik,ogeler,not){
    var E=UI.E, ana=document.getElementById('ana');
    ana.appendChild(E('h2',null,baslik));
    if(not) ana.appendChild(E('p','not',not));
    var l=E('div','ana-liste'); ana.appendChild(l);
    ogeler.forEach(function(o){ oge(UI,l,o); });
  }

  /* ---- Program (ziyaret işlerinin merkezi) ---- */
  function prog(UI){
    var V=UI.veri();
    UI.sayfa('Program','Ziyaret ve takip işleri.');
    var g=UI.izgara();
    UI.kutu(g,{ad:'Bugün',alt:window.Hazirlik.durumYazi(V),href:'#bugun'});
    UI.kutu(g,{ad:'Yeni ziyaret',alt:'plan dışı veya yeni şube/firma',href:'#ziyaret'});
    UI.kutu(g,{ad:'Takvim',alt:'hafta ve ay görünümü',href:'#takvim'});
    UI.kutu(g,{ad:'Geciken ziyaretler',alt:'gecikenler ve sıradakiler',href:'#program'});
    UI.kutu(g,{ad:'Kontrol ve ölçüm',alt:window.Kontrol.durumYazi(V),href:'#kontrol'});
    UI.kutu(g,{ad:'İş kazası',alt:window.Kaza.durumYazi(),href:'#kaza'});
    UI.kutu(g,{ad:'Uyarılar',alt:'hangi firmada ne bekliyor',href:'#uyarilar'});
  }

  /* ---- Bugün: yalnız bugünün ziyaret yerleri ---- */
  function bugunYerleri(V,bg){
    var R=window.Program.hesapla(V,bg), L=window.Hazirlik.liste(R,bg,bg,bg);
    return {L:L,yerler:L.gelecek.filter(function(x){ return x.d===bg; })};
  }
  function bugun(UI){
    var E=UI.E, V=UI.veri(), ana=document.getElementById('ana'), bg=H.today();
    UI.sayfa('Bugün',tarihYazi(bg),[['Program','#prog']]);
    if(!V.data.f.length){ ana.appendChild(E('p','bilgi','Bu tarayıcıda kayıtlı Teksen verisi yok. Önce Teksen alanından veri alın.')); return; }
    var B=bugunYerleri(V,bg), yerler=B.yerler, ortak=window.Hazirlik.hazirVeri(V,bg);
    if(!yerler.length){
      ana.appendChild(E('p','bilgi',B.L.plansizAy.length?'Bu ayın Teksen ziyaret planı bu cihazda yok. Teksen alanından “Aylık ziyaret planını al”a basın.':'Teksen planına göre bugün ziyaret edilecek yer yok.'));
      return;
    }
    if(yerler.every(function(x){ return x.tahmin; })) ana.appendChild(E('p','not','Bu ayın planı bu cihazda yok; yerler son hizmet kaydına göre tahmin edildi.'));
    var gz=UI.izgara();
    yerler.forEach(function(x){
      var M=null; try{ var hz=window.Hazirlik.hazirlik(V,x.sicil,bg,bg,ortak); M=hz?hz.maddeler:null; }catch(e){}
      var eksik=M?M.filter(function(m){ return m.b==='hazirla'||m.b==='yerinde'; }).length:0;
      UI.kutu(gz,{sayi:M?eksik:'',ad:x.ad||x.sicil,alt:eksik?'yapılacak iş':'',ton:eksik?'uyari':'',href:'#isler/'+encodeURIComponent(x.sicil)});
    });
  }

  /* ---- Bir firmanın bugünkü işleri ---- */
  function firma_yenile(){ window.dispatchEvent(new HashChangeEvent('hashchange')); }
  function firma(UI,sicil){
    var E=UI.E, V=UI.veri(), ana=document.getElementById('ana'), bg=H.today(), l=V.lk.byRec[sicil];
    var rec=null; V.data.f.forEach(function(r){ if(r.sicil===sicil) rec=r; });
    UI.sayfa(rec?(rec.ad+(rec.sube?' · '+rec.sube:'')):'Firma',tarihYazi(bg),[['Bugün','#bugun']]);
    var g=UI.izgara();
    if(l){
      UI.kutu(g,{ad:'Ziyareti başlat',alt:'adım adım sihirbaz',href:'#ziyaret/'+encodeURIComponent(l.fid)+'/'+encodeURIComponent(l.sube||'')});
      UI.kutu(g,{ad:'Firma panosu',alt:'şube bilgileri ve kayıtlar',href:UI.panoAdres(l.fid,l.sube)});
      UI.kutu(g,{ad:'Personel',alt:'liste ve eğitim durumu',href:'#personel/'+encodeURIComponent(l.fid)+'/'+encodeURIComponent(l.sube||'')});
      if(window.Siklik&&rec){ var sg=window.Siklik.gun(sicil); UI.kutu(g,{ad:'Ziyaret sıklığı',alt:sg?window.Siklik.etiket(sg)+' (senin ayarın)':'Teksen: '+(rec.periyot||'bilinmiyor'),tik:function(){ window.Siklik.pencere(UI,sicil,rec.periyot,function(){ firma_yenile(); }); }}); }
    } else ana.appendChild(E('p','bilgi','Bu yer firma kartıyla eşleşmedi; Firmalar alanından eşleştirin.'));
    if(l&&window.Depo&&window.Depo.onDoldur){
      var FF=UI.firma(l.fid), fa=FF?UI.firmaAd(FF):(rec?rec.ad:''), mg=fa+(l.sube?' '+l.sube:''), tr=bg.slice(8,10)+'.'+bg.slice(5,7)+'.'+bg.slice(0,4);
      ana.appendChild(E('h2',null,'Atama yazıları')); ana.appendChild(E('p','not','Firma bilgisi gelir; kişi, imza ve yetkili alanları boş kalır, sen yazarsın. PDF yalnız telefona iner.'));
      var ga=UI.izgara();
      [['Çalışan temsilcisi','b-temsatama'],['Destek elemanı (acil durum)','b-destek'],['Acil durum ekipleri','b-acilekip'],['Engelli refakatçi','b-refe'],['Gebe refakatçi','b-gebe'],['Risk değerlendirme ekibi','b-riskekip'],['Tatbikat planı (taslak)','b-tatbikat']].forEach(function(x){
        UI.kutu(ga,{ad:x[0],alt:'hazır form',tik:function(){ window.Depo.onDoldur(x[1],{'Firma adı':fa,'Firma / işyeri adı':fa,'Mağaza adı':mg,'Tarih':tr,'Hazırlanma tarihi':tr},(V.kisiler[l.fid+'|'+(l.sube||'')]||[]).filter(function(k){ return k&&k.ad; })); location.hash='#depo/sablon/'+encodeURIComponent(x[1]); }});
      });
    }
    var M=null; try{ var ortak=window.Hazirlik.hazirVeri(V,bg), hz=window.Hazirlik.hazirlik(V,sicil,bg,bg,ortak); M=hz?hz.maddeler:null; }catch(e){}
    ana.appendChild(E('h2',null,'Yapılması gerekenler'));
    var L=(M||[]).filter(function(m){ return m.b==='hazirla'||m.b==='yerinde'||m.b==='yaklasan'; });
    if(!L.length){ ana.appendChild(E('p','bilgi',M?'Teksen verisine göre eksik görünmüyor.':'Hazırlık bilgisi çıkarılamadı.')); return; }
    var d=E('div','bilgi'); ana.appendChild(d);
    L.forEach(function(m){
      var a=E('a','satir'); a.href=l?window.Sihirbaz.hedef(UI,m,l.fid,l.sube||''):'#evrak'; a.appendChild(E('b',null,m.tur||'Eksik'));
      var mm=m.tur&&m.m.indexOf(m.tur+': ')===0?m.m.slice(m.tur.length+2):m.m; a.appendChild(E('span',null,(m.b==='yerinde'?'Yerinde bakılacak: ':m.b==='yaklasan'?'Yaklaşıyor: ':'')+mm)); d.appendChild(a);
    });
  }

  /* ---- Evrak ---- */
  function evrak(UI){
    UI.sayfa('Evrak','Firma evrakları, hazır formlar ve raporlar.');
    liste(UI,'Firma evrakları',[
      {ad:'Evrak durumu',alt:'firma belgelerinin durumu',href:'#evrak'},
      {ad:'Evrak deposu',alt:'hazır formlar, kendi evraklarınız, form şablonları',href:'#depo'},
      {ad:'Tatbikat planı (taslak)',alt:'yangın, tahliye veya deprem; firma sayfasından firma bilgisi dolu açılır',href:'#depo/sablon/b-tatbikat'},
      {ad:'Evrak oku',alt:'PDF, fotoğraf veya Excel oku; düzelt; personel listesi veya tespit olarak kullan',href:'#evrakoku'},
      {ad:'Resimden yazıya',alt:'fotoğraftan metin çıkarma (rapor, liste)',href:'#ocr'}]);
    liste(UI,'Hazırlanacak evraklar',[
      {ad:'Risk değerlendirme (RD)',alt:'araç ve iş yeri risk belgeleri',href:'#risk'},
      {ad:'Acil durum rehberi',alt:'ne yapılır, nasıl yapılır',href:'#acilrehber'},
      {ad:'Yıllık plan',alt:'yıllık eğitim ve çalışma planı (PDF, Word, Excel)',href:'#plan'},
      {ad:'Yıllık değerlendirme raporu',alt:'EK-2 düzeninde; PDF veya Word',href:'#degerlendirme'},
      {ad:'Koton yıl sonu raporu',alt:'Koton formu; Teksen verisi ve periyodik kontroller',href:'#koton'},
      {ad:'Görsel afiş',alt:'resimli bilgilendirme afişi',href:'#afis'}]);
    liste(UI,'Raporlar',[{ad:'Raporlar',alt:'PDF, Excel veya Word raporu al',href:'#raporlar'}]);
  }

  /* ---- Eğitim ---- */
  function egitim(UI){
    UI.sayfa('Eğitim','İki bölüm: yönetmeliğin gerektirdiği eğitimler ve işe özel eğitimler.');
    liste(UI,'1. Yönetmeliğin gerektirdiği',[
      {ad:'Personel ve eğitim durumu',alt:window.Personel.say(UI)+' kişi · kimin eğitimi eksik',href:'#personel'},
      {ad:'Eğitim katılım formu',alt:'PDF; şube personelinden isim alınabilir',href:'#katilim'},
      {ad:'Sınav hazırla',alt:'Teksen sınav kâğıdı; kişi başına bir sayfa',href:'#sinav'},
      {ad:'Sertifika (İSG)',alt:'Temel İSG eğitim belgesi',href:'#sertifika'},
      {ad:'Yıllık eğitim planı',alt:'yıllık eğitim ve çalışma planı',href:'#plan'}],
      'Temel İSG, işe giriş ve oryantasyon, acil durum ekipleri, çalışan temsilcisi, işveren vekili.');
    liste(UI,'2. İşe özel',[
      {ad:'Eğitim içerikleri',alt:'hazır slayt, kısa sınav ve katılım formu · '+window.EgitimIcerik.konular.length+' konu',href:'#icerik'}]);
  }

  /* ---- Teksen ---- */
  function teksen(UI,tik,son){
    UI.sayfa('Teksen','Teksen’den veri alma, yapıştırma ve yükleme.');
    liste(UI,'Veri',[
      {ad:'Teksen verisi al',alt:son,tik:tik},
      {ad:'Aylık ziyaret planını al',alt:'Bugün alanındaki ziyaret listesi bu plandan gelir',tik:function(){ window.PlanAl.pencere(UI); }},
      {ad:'Teksen eşitlemesi ve iki cihaz',alt:window.Esitle.durumYazi(),ton:window.Esitle.hataVar()?'uyari':'',href:'#esitle'},
      {ad:'Cihaz farkı',alt:'iki cihazı karşılaştır, eksikleri ekle',href:'#fark'}]);
  }

  return {prog:prog,bugun:bugun,firma:firma,evrak:evrak,egitim:egitim,teksen:teksen};
})();
