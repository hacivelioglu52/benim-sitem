/* Acil durum planı taslağı (mağaza): işyeri bilgileri, acil durum türleri, ekipler, acil iletişim, PDF. Kayıtlar bu cihazda durur.
   Metinler bu uygulama için yazılmış genel önerilerdir; işyerinin gerçek durumuna göre uzman kontrol eder ve onaylar. Hukuki bir belge değildir. */
window.AcilDurum=(function(){
  var ANAHTAR='kigu-acil-v1';
  var SINIF={'Az tehlikeli':6,'Tehlikeli':4,'Çok tehlikeli':2};
  var EKIPLER=[
    ['koor','Acil durum sorumlusu ve yardımcısı',['Acil durumu yönetir; ekiplere yön verir, gerektiğinde 112\'yi arar ve dış ekiplerle iletişimi sürdürür.','Mevcut tedbirlerin ve acil durum malzemelerinin yeterliliğini kontrol eder, eksikleri işverene bildirir.','Eğitim ve tatbikatların yapılmasını, planın güncel tutulmasını sağlar.']],
    ['sondurme','Söndürme ekibi',['Alarm verildiğinde en yakın söndürücüyü alıp olay yerine gider, yangına ilk müdahaleyi yapar.','Müdahalenin güvenli olmadığı durumda kendini tehlikeye atmaz; itfaiyeyi karşılar ve yönlendirir.','Kullanılan ya da boşalan söndürücüleri ekip sorumlusuna bildirir.']],
    ['kurtarma','Kurtarma ekibi',['Tahliyenin düzenli yapılmasını sağlar, kaçış yollarını açık tutar.','Mahsur kalan ya da hareket edemeyen kişileri kendi güvenliğini koruyarak çıkarır.','Yaralıları ilk yardım ekibine ulaştırır.']],
    ['koruma','Koruma ekibi',['Tahliye sırasında girişleri ve çıkışları kontrol eder, kalabalığı yönlendirir.','Toplanma yerinde sayım yapar, eksik kişi varsa acil durum sorumlusuna bildirir.','Dış ekiplerin girişini kolaylaştırır; değerli eşya ve kasanın güvenliğini, mümkünse sağlar.']],
    ['ilkyardim','İlk yardım ekibi',['Haber alır almaz ilk yardım malzemesiyle olay yerine gider, yaralıya ilk müdahaleyi yapar.','Gerekirse 112\'yi arar, ambulansı karşılar ve yaralıyı sağlık ekiplerine teslim eder.','İlk yardım dolabının eksiklerini ve tarihi geçen malzemeleri işverene bildirir.']]
  ];
  /* Acil durum türleri: [kod, ad, tanım, önleyici tedbirler, acil eylemler] */
  var TURLER=[
    ['yangin','Yangın','Kontrolsüz yanmanın can ve mal kaybı ya da hasar oluşturması.',
      ['Acil çıkış yollarını ve söndürücü önlerini boş tutun; depo malzemesi yola konmasın.','Elektrik tesisatı ve panolar yetkili kişilerce kontrol edilsin; çoklu priz ve zincirleme uzatma kullanılmasın.','Söndürücüler periyodik kontrol edilsin, çalışanlar kullanımı konusunda eğitilsin.','Yanıcı malzeme ısı ve elektrik kaynaklarından uzak saklansın.'],
      ['Yangın alarmını çalıştırın ve 112\'yi arayın; acil durum sorumlusuna haber verin.','Güvenliyse ve eğitimliyseniz en yakın söndürücüyle ilk müdahaleyi yapın; aksi halde müdahale etmeyin.','Müşteri ve çalışanları acil çıkışlardan toplanma yerine yönlendirin; asansörü kullanmayın.','Duman varsa eğilerek ya da sürünerek çıkın; kapıları kapatarak çıkın, kilitlemeyin.','Toplanma yerinde sayım yapın; itfaiye gelince bilgi verin, binaya izinsiz girmeyin.']],
    ['deprem','Deprem','Zeminin sarsılması sonucu yapıda hasar, eşya devrilmesi ve yaralanma oluşması.',
      ['Raf, dolap, ekran ve ağır dekoru duvara ya da zemine sabitleyin; ağır ürünleri alt raflara koyun.','Kaçış yollarını ve toplanma yerini önceden belirleyin; çalışanlar yerini bilsin.','Bina dayanımı konusunda yönetim ya da bina sahibinden bilgi alın.','Doğal gaz ve elektrik ana kesme yerlerini herkes bilsin.'],
      ['Sarsıntı sırasında çök-kapan-tutun yapın; vitrin, ayna, raf ve ağır eşyadan uzaklaşın.','Sarsıntı bitince gaz ve elektriği kapatın, çıkışları kontrol edip düzenli biçimde dışarı çıkın.','Asansör kullanmayın; binaya hasar varsa tekrar girmeyin.','Toplanma yerinde sayım yapın; yaralılara ilk yardım uygulayın, artçılara hazırlıklı olun.','Resmî duyuruları (AFAD) takip edin.']],
    ['sel','Sel ve su baskını','Yağış, boru ya da gider taşması sonucu işyerine su dolması.',
      ['Bodrum ve depoda değerli ürünleri zeminden yüksekte tutun.','Gider ve süzgeçler temiz olsun; tesisat arızaları gecikmeden giderilsin.','Elektrik panosu ve prizler su baskınına karşı yüksek ve korunaklı olsun.'],
      ['Su seviyesi yükseliyorsa elektriği, mümkünse ana şalterden, güvenli biçimde kesin; ıslak zeminde elektrikli cihaza dokunmayın.','Müşteri ve çalışanları yüksek ve güvenli bölgeye yönlendirin.','Gerekirse 112 ve belediye su idaresini arayın; olayı yönetime bildirin.','Su çekildikten sonra tesisatı kontrol ettirmeden elektriği açmayın.']],
    ['firtina','Fırtına ve şiddetli hava','Rüzgâr, dolu ya da yoğun yağışın cephe, tabela ve vitrinlere zarar vermesi.',
      ['Tabela, dış dekor ve cephe elemanlarının bağlantılarını düzenli kontrol edin.','Hava uyarılarını (meteoroloji) takip edin; dışarıdaki ürün ve eşyayı güvenceye alın.'],
      ['Camlardan ve dış cepheden uzaklaşın; müşterileri iç bölgeye alın.','Hasarlı ya da düşme riski olan alanı bantlayın, kimseyi yaklaştırmayın.','Elektrik kesintisi ya da hasar varsa yönetime ve gerekirse 112\'ye bildirin.']],
    ['patlama','Patlama / gaz kaçağı','Gaz sızıntısı, basınçlı kap ya da elektrik arızası sonucu ani patlama ve yangın.',
      ['Doğal gaz ve tesisat bakımını yetkili kişilere yaptırın; kokuyu hissedince bildirin.','Basınçlı kap ve tüpleri (varsa) sabitleyin, ısı kaynağından uzak tutun.'],
      ['Gaz kokusu varsa elektrik düğmesine dokunmayın, ateş yakmayın; kapı ve pencereleri açın, gazı ana vanadan kapatın.','Herkesi binadan uzaklaştırın; güvenli yerden 112 ve gaz dağıtım şirketini arayın.','Patlama olduysa tekrar patlama ve yangın riskine karşı binaya girmeyin.']],
    ['kaza','İş kazası ve ani rahatsızlık','Çalışan ya da müşterinin yaralanması veya birden fenalaşması.',
      ['İlk yardım dolabı eksiksiz ve kolay ulaşılır olsun; ilk yardımcı sayısı yeterli olsun.','Islak ve engelli zeminler, düşme riski olan alanlar giderilsin.','Çalışanlar acil numaraları ve ilk yardımcıların kim olduğunu bilsin.'],
      ['Ortamı güvenli hale getirin, yaralıyı gereksiz yere hareket ettirmeyin.','İlk yardım ekibine haber verin; durum ciddiyse 112\'yi arayın.','Ambulans gelene dek ilk yardım uygulayın; aileyi ve yönetimi bilgilendirin.','Olayı tutanağa bağlayın; iş kazasıysa İSG uzmanına bildirin, yasal bildirim sürelerini işveren takip eder.']],
    ['elektrik','Elektrik çarpması ve elektrik kesintisi','Elektrikle temas ya da kesinti nedeniyle yaralanma ve panik riski.',
      ['Pano kapakları kapalı ve kilitli olsun; hasarlı kablo ve prizler hemen değiştirilsin.','Acil aydınlatma ve çıkış levhalarının çalışması düzenli denensin.','Islak elle elektrikli cihaza dokunulmasın.'],
      ['Çarpılan kişiye elektrik kesilmeden dokunmayın; önce şalteri kapatın ya da yalıtkan bir cisimle ayırın.','112\'yi arayın, kişi bilinçsizse ilk yardımı uygulayın.','Kesintide acil aydınlatmayı kullanın, müşterileri sakin biçimde çıkışa yönlendirin; kasa ve değerli ürünleri güvenceye alın.']],
    ['bomba','Bomba ihbarı ve şüpheli paket','Telefonla, yazıyla ya da bulunan şüpheli bir paketle tehdit edilmesi.',
      ['Sahipsiz paket ve çantalar için çalışanlar bilgilendirilsin; mağaza girişleri ve depo düzenli kontrol edilsin.','İhbar alan kişi için ihbar kayıt formu hazır olsun.'],
      ['İhbarı alan kişi sakin kalır, mümkün olduğunca ayrıntı sorar (yer, saat, neden) ve acil durum sorumlusuna haber verir.','155\'i ya da 112\'yi arayın; şüpheli paketi elleyip açmayın, telsiz ya da cep telefonuyla yakınında konuşmayın.','Yetkililerin talimatıyla binayı tahliye edin; toplanma yerinde bekleyin.']],
    ['soygun','Soygun, hırsızlık ve gasp','Silahlı ya da silahsız kişilerin mal, kasa veya çalışanı hedef alması.',
      ['Kasada günlük nakit düşük tutulsun; para taşıma ve bankaya götürme düzeni belirlensin.','Güvenlik kamerası ve alarm sistemi çalışır olsun; açılış ve kapanış prosedürü uygulansın.','Çalışanlar soygun anında nasıl davranacağı konusunda bilgilendirilsin.'],
      ['Direnmeyin, sakin kalın ve istenenleri verin; hayatınız hiçbir mal için riske atılmaz.','Ani hareketten kaçının; saldırganı mümkünse ayrıntılarıyla (boy, kıyafet, yön) aklınızda tutun.','Saldırgan gidince güvenli yerden 155\'i arayın, olay yerini ve delilleri bozmayın.','Yaralı varsa 112\'yi arayın; müşteri ve çalışanlara destek sağlayın, yönetimi bilgilendirin.']],
    ['siddet','İşyerinde şiddet ve saldırgan müşteri','Sözlü ya da fiziksel saldırı, tehdit ve taciz.',
      ['Saldırgan müşteriyle iletişim konusunda çalışanlara bilgilendirme yapılsın.','Kasa ve giriş bölgesinde yardım çağırma yolu (güvenlik, yönetici, alarm) belirlensin.','Olayların kayda geçirileceği bir bildirim yolu olsun.'],
      ['Sakin kalın, ses tonunu yükseltmeyin, kişiyi kışkırtmayın; mesafenizi koruyun.','Yönetici ya da güvenliğe haber verin; durum ağırlaşırsa 155\'i arayın.','Yaralanma varsa ilk yardım uygulayın, gerekirse 112\'yi arayın.','Olayı tutanağa bağlayın; çalışanın psikolojik desteğe ihtiyacı olup olmadığını sorun.']],
    ['kimyasal','Kimyasal madde dökülmesi','Temizlik maddelerinin dökülmesi, birbirine karışması ya da solunması.',
      ['Kimyasallar orijinal ambalajında, kapalı ve çocuk/müşteri erişimi dışında saklansın; güvenlik bilgi formu (SDS) bulunsun.','Çamaşır suyu ve asit gibi maddeler birbirine karıştırılmasın.','Uygun eldiven ve gerekli koruyucular bulundurulsun.'],
      ['Alanı havalandırın, çevredekileri uzaklaştırın, dökülen yere basılmasını engelleyin.','Eldiven takarak emici malzemeyle toplayın; atığı uygun şekilde atın.','Cilt ya da göze temas ederse bol suyla yıkayın; zehirlenme şüphesinde 114 (Ulusal Zehir Danışma) ya da 112\'yi arayın.']],
    ['mutfak','Mutfakta yağ yangını ve haşlanma','Pişirme sırasında yağın tutuşması, sıcak sıvı ve buharla yanma-haşlanma.',
      ['Davlumbaz ve yağ süzgeçleri düzenli temizlensin; kızgın yağ başında görevli bulunsun.','Mutfak tipi yangın battaniyesi ve uygun söndürücü kolay ulaşılır yerde olsun.','Gaz tesisatı ve tüpler yetkili kişilerce kontrol edilsin, ocak kapatma ve gaz kesme düzeni uygulansın.'],
      ['Yağ yangınında suyla müdahale etmeyin; ocağı ve gazı kapatın, kapağı ya da yangın battaniyesini üzerine örtün.','Yangın büyürse alarmı çalıştırın, 112\'yi arayın ve herkesi tahliye edin.','Yanık ve haşlanmada bölgeyi uzun süre akan temiz suyla soğutun, yapışan giysiyi çıkarmayın, gerekirse 112\'yi arayın.']],
    ['asansor','Asansörde veya yürüyen merdivende mahsur kalma','Asansörün durması ya da merdivende yaralanma.',
      ['Asansör ve yürüyen merdivenlerin periyodik kontrolünün yapıldığından emin olun (bina yönetimi).','Mahsur kalma ve acil durdurma konusunda çalışanlara bilgi verin.'],
      ['Asansörde kalan kişiyi sakinleştirin, zorla açmaya çalışmayın; bina yönetimi ya da asansör firmasını arayın.','Sağlık sorunu varsa 112\'yi arayın.','Yürüyen merdivende yaralanma olursa acil durdurma düğmesine basın ve ilk yardım uygulayın.']]
  ];
  var SEKTOR={
    'Mağaza':{faaliyet:'Perakende mağazacılık',kapali:['mutfak']},
    'Ofis':{faaliyet:'Ofis / büro faaliyetleri',kapali:['mutfak','soygun','kimyasal']},
    'Yemekhane / mutfak':{faaliyet:'Yemek ve mutfak hizmetleri',kapali:['soygun','asansor']},
    'Toplu yemek üretimi (merkezi mutfak)':{faaliyet:'Toplu yemek üretimi ve dağıtımı',kapali:['soygun','asansor']},
    'Servis ve araç garajı':{faaliyet:'Servis taşımacılığı ve araç park/bakım alanı',kapali:['soygun','mutfak','asansor']},
    'Okul / eğitim kurumu':{faaliyet:'Eğitim faaliyeti (okul, kurs, kreş)',kapali:['soygun']}
  };
  var SABIT=[['112','Acil çağrı merkezi (itfaiye, ambulans, polis, jandarma, AFAD)'],['114','Ulusal zehir danışma'],['186','Elektrik arıza'],['187','Doğal gaz acil'],['185','Su arıza']];

  function coz(ham){ var o=null; try{ o=ham?JSON.parse(ham):null; }catch(e){} if(!o||typeof o.y!=='object'||!o.y) o={v:1,y:{}}; return o; }
  function oku(){ return coz(localStorage.getItem(ANAHTAR)); }
  function yaz(o){ try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); } if(window.Esitle&&window.Esitle.degisti) window.Esitle.degisti(); }
  function bugun(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function tr(v){ var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||''); return m?m[3]+'.'+m[2]+'.'+m[1]:(v||''); }
  function gecerlilik(t,sinif){ var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(t||''), y=SINIF[sinif]; if(!m||!y) return ''; return tr((+m[1]+y)+'-'+m[2]+'-'+m[3]); }
  function sec(k,kod){ var v=(k.secili||{})[kod]; if(v===undefined) return SEKTOR[k.sektor||'Mağaza'].kapali.indexOf(kod)<0; return !!v; }
  function bos(info){ var s={}; TURLER.forEach(function(t){ s[t[0]]=SEKTOR['Mağaza'].kapali.indexOf(t[0])<0; }); var e={}; EKIPLER.forEach(function(x){ e[x[0]]=[]; });
    return {tarih:bugun(),sinif:(info&&info.sinif)||'Az tehlikeli',sgk:(info&&info.sgk)||'',faaliyet:'Perakende mağazacılık',sektor:'Mağaza',adres:(info&&info.adres)||'',isveren:'',igu:'',toplanma:'',hastane:'',yonetim:'',ek:'',secili:s,ekip:e}; }

  function sayfa(UI,fid,sube){
    var E=UI.E, ana=document.getElementById('ana'), F=fid?UI.firma(fid):null, V=UI.veri();
    if(!F){ location.replace('#evrak'); return; }
    var yer=fid+'|'+(sube||''), ad=UI.firmaAd(F)+(sube?' · '+sube:''), enc=encodeURIComponent;
    UI.sayfa('Acil durum planı taslağı','Mağaza için: '+ad+'. Bilgileri şubede kontrol edip düzeltin; onay sizdedir.',[['Şube evrakları','#evrak/'+enc(fid)+'/'+enc(sube||'~')]]);
    try{ window.Sektor.uyari(UI,fid,sube,ana); }catch(e){}
    try{ window.BelgeDurum.kutu(UI,yer,'acil',ana); }catch(e){}
    var recs=(V.lk&&V.lk.byUnit[yer])||[], kisiler=((V.kisiler||{})[yer]||[]).filter(function(x){ return x&&x.ad; });
    var info=(sube?(F.sbi||{})[sube]:F.info)||{};
    function ilkSektor(k){ try{ var T=window.Sektor&&window.Sektor.tur(F,UI.firmaAd(F)); if(T&&SEKTOR[T.acil]){ var P=SEKTOR[T.acil]; k.sektor=T.acil; k.faaliyet=P.faaliyet; TURLER.forEach(function(t){ k.secili[t[0]]=P.kapali.indexOf(t[0])<0; }); } }catch(e){} }
    function K(){ var o=oku(); if(!o.y[yer]){ o.y[yer]=bos({sgk:info.sgk,adres:recs[0]&&recs[0].adres,sinif:recs[0]&&/çok/i.test(recs[0].tehlike||'')?'Çok tehlikeli':(recs[0]&&/az/i.test(recs[0].tehlike||'')?'Az tehlikeli':(recs[0]?'Tehlikeli':null))}); ilkSektor(o.y[yer]); } var kk=o.y[yer]; if(window.Bilgi&&!(kk.isveren&&kk.igu&&kk.adres)){ var bb=window.Bilgi.al(UI,fid,sube||''); if(!kk.adres&&bb.adres) kk.adres=bb.adres; if(!kk.isveren&&bb.isveren) kk.isveren=bb.isveren; if(!kk.igu&&bb.igu) kk.igu=bb.igu; } return o; }
    function kaydet(o){ try{ yaz(o); durum.textContent=''; }catch(e){ durum.textContent=e.message; } }
    var durum=E('p','not'); durum.setAttribute('role','status');
    ana.appendChild(E('p','bilgi','Bu bir taslaktır. Metinler genel öneridir; işyerinin durumuna göre siz kontrol edip düzeltirsiniz. Kayıtlar yalnızca bu cihazda tutulur. Hukuki bir belge değildir; plan, İşyerlerinde Acil Durumlar Hakkında Yönetmelik\'e göre işyerinin durumuna uygun hazırlanmalıdır.'));
    var k0=K().y[yer];

    function bolum(baslik,ac){ var d=E('details','depo-grup'); d.open=!!ac; d.appendChild(E('summary',null,baslik)); ana.appendChild(d); return d; }
    function alan(kap,etiket,el){ var l=E('label','alt-alan'); l.appendChild(E('span',null,etiket)); l.appendChild(el); kap.appendChild(l); return el; }
    function girdi(tur,deger,ph){ var i=document.createElement('input'); i.type=tur||'text'; i.value=deger||''; if(ph) i.placeholder=ph; return i; }

    var b1=bolum('1. İşyeri bilgileri',true), f1=E('div','form'); b1.appendChild(f1);
    var sK=document.createElement('select'); Object.keys(SEKTOR).forEach(function(n){ var op=E('option',null,n); op.value=n; if(n===(k0.sektor||'Mağaza')) op.selected=true; sK.appendChild(op); }); alan(f1,'İşyeri türü (acil durum seçimini ve faaliyet alanını önerir)',sK);
    sK.addEventListener('change',function(){ var P=SEKTOR[sK.value], o=K(), k=o.y[yer]; if(!confirm('Acil durum seçimleri ve faaliyet alanı '+sK.value+' için yeniden önerilsin mi? Elle yaptığınız işaretler değişir.')){ sK.value=k.sektor||'Mağaza'; return; } k.sektor=sK.value; k.faaliyet=P.faaliyet; TURLER.forEach(function(t){ k.secili[t[0]]=P.kapali.indexOf(t[0])<0; }); kaydet(o); UI.ciz(); });
    var iT=alan(f1,'Hazırlanma tarihi',girdi('date',k0.tarih));
    var sS=document.createElement('select'); Object.keys(SINIF).forEach(function(s){ var op=E('option',null,s); op.value=s; if(s===k0.sinif) op.selected=true; sS.appendChild(op); }); alan(f1,'Tehlike sınıfı',sS);
    var iG=alan(f1,'SGK sicil no',girdi('text',k0.sgk));
    var iF=alan(f1,'Faaliyet alanı',girdi('text',k0.faaliyet));
    var iA=alan(f1,'Adres',girdi('text',k0.adres));
    var iI=alan(f1,'İşveren / vekili adı',girdi('text',k0.isveren));
    var iU=alan(f1,'İş güvenliği uzmanı',girdi('text',k0.igu));
    var iTo=alan(f1,'Toplanma yeri (tarif)',girdi('text',k0.toplanma,'Örn. AVM dış cephe önü, yan sokaktaki otopark'));
    var iH=alan(f1,'En yakın hastane / telefon',girdi('text',k0.hastane));
    var iY=alan(f1,'Yönetim / AVM güvenlik telefonu',girdi('text',k0.yonetim));
    var iE=alan(f1,'Ek acil numaralar',girdi('text',k0.ek));
    var gec=E('p','not'); f1.appendChild(gec);
    function gecYaz(){ var g=gecerlilik(iT.value,sS.value); gec.textContent=g?'Azami yenileme tarihi: '+g+' (yönetmelikte '+SINIF[sS.value]+' yıl). Çalışan sayısı kayıtlı: '+kisiler.length+'.':''; }
    function ust(){ var o=K(), k=o.y[yer]; k.tarih=iT.value; k.sinif=sS.value; k.sgk=iG.value.trim(); k.faaliyet=iF.value.trim(); k.adres=iA.value.trim(); k.isveren=iI.value.trim(); k.igu=iU.value.trim(); k.toplanma=iTo.value.trim(); k.hastane=iH.value.trim(); k.yonetim=iY.value.trim(); k.ek=iE.value.trim(); kaydet(o); gecYaz(); }
    [iT,sS,iG,iF,iA,iI,iU,iTo,iH,iY,iE].forEach(function(e){ e.addEventListener('change',ust); }); gecYaz();
    [iA,iI,iU].forEach(function(e){ e.addEventListener('change',function(){ if(window.Bilgi){ var ms=window.Bilgi.esitle(UI,fid,sube||'',{adres:iA.value,isveren:iI.value,igu:iU.value},null); if(ms) durum.textContent=ms; } }); });

    var b2=bolum('2. Planda yer alacak acil durumlar',false); b2.appendChild(E('p','not','Şubede geçerli olmayanların işaretini kaldırın. Her birinin tanım, önlem ve eylem metni PDF\'e girer.'));
    TURLER.forEach(function(t){ var l=E('label','alt-alan'), c=document.createElement('input'); c.type='checkbox'; c.checked=sec(k0,t[0]); c.addEventListener('change',function(){ var o=K(); o.y[yer].secili[t[0]]=c.checked; kaydet(o); }); l.appendChild(c); l.appendChild(E('span',null,' '+t[1])); b2.appendChild(l); });

    var b3=bolum('3. Acil durum ekipleri',true);
    b3.appendChild(E('p','not','Ekip sayısını ve görevlendirmeyi yönetmeliğe ve çalışan sayısına göre siz belirlersiniz. İlk yardımcı sayısı için İlk Yardım Yönetmeliği\'ndeki oranı kontrol edin (az tehlikeli, tehlikeli, çok tehlikeli sınıfa göre değişir). Kişiyi önce Personel listesinden seçebilirsiniz.'));
    EKIPLER.forEach(function(ek){
      var kap=E('div','depo-grup'); kap.appendChild(E('h3',null,ek[1])); b3.appendChild(kap);
      var tab=E('div'); kap.appendChild(tab);
      function ciz(){
        tab.textContent=''; var L=K().y[yer].ekip[ek[0]]||[];
        L.forEach(function(r,i){ var d=E('div','onizle'); [['ad','Ad soyad'],['alan','Sorumluluk alanı'],['gorev','Ekipteki görevi (ekip başı / personel)'],['tel','Telefon']].forEach(function(a){ var x=girdi('text',r[a[0]],a[1]); x.setAttribute('aria-label',a[1]); x.addEventListener('change',function(){ var o=K(); o.y[yer].ekip[ek[0]][i][a[0]]=x.value; kaydet(o); }); d.appendChild(x); }); var s=E('button','dugme','Sil'); s.type='button'; s.addEventListener('click',function(){ var o=K(); o.y[yer].ekip[ek[0]].splice(i,1); kaydet(o); ciz(); }); d.appendChild(s); tab.appendChild(d); });
        if(!L.length) tab.appendChild(E('p','not','Henüz kimse eklenmedi.'));
      }
      var isl=E('div','islemler alt'), sel=document.createElement('select'), op0=E('option',null,'Personelden seç'); op0.value=''; sel.appendChild(op0); kisiler.forEach(function(p){ var op=E('option',null,p.ad+(p.gorev?' · '+p.gorev:'')); op.value=p.id; sel.appendChild(op); });
      function ekle(r){ var o=K(); o.y[yer].ekip[ek[0]].push(r); kaydet(o); ciz(); }
      var bA=E('button','dugme','Seçileni ekle'), bB=E('button','dugme','Boş satır'); bA.type=bB.type='button';
      bA.addEventListener('click',function(){ var p=kisiler.filter(function(x){ return x.id===sel.value; })[0]; if(!p){ durum.textContent='Önce listeden kişi seçin.'; return; } var o=K(); if((o.y[yer].ekip[ek[0]]||[]).some(function(r){ return r.ad===p.ad; })){ durum.textContent=p.ad+' bu ekipte zaten var.'; return; } ekle({ad:p.ad,alan:'',gorev:'Ekip personeli',tel:''}); sel.value=''; });
      bB.addEventListener('click',function(){ ekle({ad:'',alan:'',gorev:'',tel:''}); });
      if(kisiler.length){ isl.appendChild(sel); isl.appendChild(bA); } isl.appendChild(bB); kap.appendChild(isl); ciz();
    });

    var bar=E('div','islemler'); ana.appendChild(bar); ana.appendChild(durum);
    var bp=E('button','dugme ana','PDF al'); bp.type='button'; bp.addEventListener('click',function(){ yazdir(ad,K().y[yer]); }); bar.appendChild(bp);
  }

  function yazdir(ad,k){ if(!window.Sektor.sinifOnay(k.sinif)) return;
    var y=document.getElementById('yazdir'); if(!y){ y=document.createElement('div'); y.id='yazdir'; document.body.appendChild(y); }
    y.textContent=''; y.className='acil';
    function el(t,v,yer){ var e=document.createElement(t); if(v!=null) e.textContent=String(v); (yer||y).appendChild(e); return e; }
    function liste(L,yer){ var u=el('ul',null,yer); L.forEach(function(x){ el('li',x,u); }); }
    function tablo(satirlar,basliklar,yer){ var t=el('table',null,yer), h=el('tr',null,el('thead',null,t)); basliklar.forEach(function(b){ el('th',b,h); }); var tb=el('tbody',null,t); satirlar.forEach(function(r){ var tr1=el('tr',null,tb); r.forEach(function(c){ el('td',c,tr1); }); }); return t; }
    el('h1','ACİL DURUM PLANI (TASLAK)');
    el('p',ad);
    tablo([['Hazırlanma tarihi',tr(k.tarih)],['Azami yenileme tarihi',gecerlilik(k.tarih,k.sinif)],['Tehlike sınıfı',k.sinif],['SGK sicil no',k.sgk],['Faaliyet alanı',k.faaliyet],['Adres',k.adres],['İşveren / vekili',k.isveren],['İş güvenliği uzmanı',k.igu]],['Bilgi','Değer']);
    el('h2','1. Amaç');
    el('p','Bu plan; yangın, deprem ve benzeri acil durumlarda çalışanların, müşterilerin ve ziyaretçilerin güvenliğini sağlamak, kayıpları azaltmak ve acil durumda kimin ne yapacağını önceden belirlemek için hazırlanmıştır. İşyerinde taşınma, yapısal değişiklik, iş kazası ya da risk değerlendirmesinin yenilenmesi gibi durumlarda gözden geçirilir ve gerekirse güncellenir.');
    el('h2','2. Kapsam');
    el('p','Plan, işyerinde çalışan tüm personeli, müşterileri, ziyaretçileri, stajyerleri ve alt işverenleri ile işyerine ait tesis, mal ve malzemeleri kapsar.');
    el('h2','3. Uygulama');
    liste(['Acil durum koordinasyonu işveren ya da görevlendirdiği kişi tarafından yürütülür.','Acil durum ekipleri belirlenir, görev ve iletişim bilgileri herkesin görebileceği yerde asılır.','Çalışanlara acil durum bilgilendirmesi ve ilgili ekiplere özel eğitim verilir; kayıtlar saklanır.','Tatbikat, yönetmelikte belirtilen sıklıkta yapılır; sonuçlar raporlanır, aksayan yönler giderilir.','Söndürücü, alarm, acil aydınlatma, elektrik ve topraklama gibi ekipmanların periyodik kontrolleri yaptırılır.','Acil çıkışlar ve kaçış yolları her zaman açık, aydınlık ve boş tutulur; ilk yardım dolabı eksiksiz bulundurulur.']);
    el('h2','4. Acil durumlar');
    TURLER.forEach(function(t,i){ if(!sec(k,t[0])) return; el('h3',t[1]); el('p',t[2]); el('h4','Önleyici tedbirler'); liste(t[3]); el('h4','Acil eylemler'); liste(t[4]); });
    var h5=el('h2','5. Acil durum ekipleri'); h5.style.breakBefore='page';
    el('p','Toplanma yeri: '+(k.toplanma||'……………………………………………'));
    EKIPLER.forEach(function(ek){ el('h3',ek[1]); liste(ek[2]); var L=(k.ekip[ek[0]]||[]).slice(); while(L.length<3) L.push({ad:'',alan:'',gorev:'',tel:''}); tablo(L.map(function(r,i){ return [i+1,r.ad,r.alan,r.gorev,r.tel,'']; }),['S','Ad soyad','Sorumluluk alanı','Ekipteki görevi','Telefon','İmza']); });
    var h6=el('h2','6. Acil durum krokisi'); h6.style.breakBefore='page';
    el('p','Kaçış yolları, acil çıkışlar, toplanma yeri, söndürücü ve ilk yardım dolabı yerleri işaretlenmiş şube krokisi bu sayfaya eklenir.');
    var kr=el('div'); kr.style.cssText='border:1px solid #999;height:420px;margin:6px 0';
    el('h2','7. Acil iletişim bilgileri');
    var ic=SABIT.slice(); if(k.hastane) ic.push([k.hastane,'En yakın hastane']); if(k.yonetim) ic.push([k.yonetim,'Yönetim / AVM güvenlik']); if(k.ek) ic.push([k.ek,'Diğer']);
    tablo(ic.map(function(r){ return [r[1],r[0]]; }),['Kurum','Telefon']);
    el('p','Not: İlgili numaralar ülke genelinde geçerlidir; hat bilgilerini bölgenize göre yönetimden doğrulayın.');
    el('h2','Onay');
    var im=tablo([['İş güvenliği uzmanı',k.igu,''],['İşveren / vekili',k.isveren,'']],['Görev','Ad soyad','İmza']); Array.prototype.forEach.call(im.querySelectorAll('tbody td:last-child'),function(td){ td.style.height='36px'; });
    var onceki=document.title; document.title='Acil durum plani - '+ad; window.print(); document.title=onceki;
  }
  window.addEventListener('hashchange',function(){ var y=document.getElementById('yazdir'); if(y&&y.className==='acil') y.remove(); });
  return {sayfa:sayfa,coz:coz,TURLER:TURLER,EKIPLER:EKIPLER};
})();
