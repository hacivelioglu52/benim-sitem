/* Yıllık değerlendirme raporu (İş Güvenliği Uzmanları Yönetmeliği EK-2 düzeni).
   Yalnız kendi kaydını (kigu-deger-v1) yazar; firma, personel, Teksen, ziyaret, kontrol ve kaza kayıtlarını yalnız okur.
   "Sonuç ve yorum" hiçbir zaman kendiliğinden doldurulmaz. Sağlık satırları (3–9) boş gelir; hekimden bilgi gelirse ayrı bölümden girilir.
   Akkurtlar için rapor hazırlanmaz. */
window.Degerlendirme=(function(){
  var H=window.Hesap, ANAHTAR='kigu-deger-v1';
  var STANDART=['Risk değerlendirmesi','Ortam ölçümleri','İşe giriş muayeneleri','Periyodik muayeneler','Radyolojik analizler','Biyolojik analizler','Toksikolojik analizler','Fizyolojik testler','Psikolojik testler','Eğitim çalışmaları','Diğer çalışmalar'];
  var SAGLIK=[3,4,5,6,7,8,9];
  /* Biçimler: kullanıcı seçer. k = kayıtta saklanan anahtar (EK-2 standartta eski sayılar korunur), id = önerilerin hedef satırı */
  var BICIM=[['ek2','EK-2 standart (11 satır)'],['genis','EK-2 genişletilmiş (acil durum, eğitim, kurul, ziyaret satırları de var)'],['kontrol','Gerçekleştirildi / Gerçekleştirilemedi formu (onay kutulu liste)']];
  var IDLER=['risk','olcum','ise','per','rad','bio','tok','fiz','psi','egitim','diger'];
  function satirTanim(l){ return l.map(function(x){ return {k:x[0],id:x[1],ad:x[2],saglik:!!x[3]}; }); }
  var SATIRLAR={
    ek2:STANDART.map(function(ad,i){ return {k:String(i+1),id:IDLER[i],ad:ad,saglik:SAGLIK.indexOf(i+1)>=0}; }),
    genis:satirTanim([['g:risk','risk','Risk değerlendirmesi'],['g:riskekip','riskekip','Risk değerlendirme ekibi ataması ve eğitimi'],['g:adp','adp','Acil durum planı (tahliye planı dahil)'],['g:adekip','adekip','Acil durum ekipleri ataması ve eğitimi'],['g:tatbikat','tatbikat','Acil durum tatbikatı'],['g:olcum','olcum','Ortam ölçümleri'],
      ['g:ise','ise','İşe giriş muayeneleri',1],['g:per','per','Periyodik sağlık muayeneleri',1],['g:rad','rad','Radyolojik analizler',1],['g:bio','bio','Biyolojik analizler',1],['g:fiz','fiz','Fizyolojik testler',1],
      ['g:egitim','egitim','İSG eğitim çalışmaları'],['g:ilkyardim','ilkyardim','İlk yardım eğitimi'],['g:temsilci','temsilci','Çalışan temsilcisi ataması'],['g:kurul','kurul','İSG kurul toplantıları'],['g:ziyaret','ziyaret','İSG kontrolleri (işyeri ziyaretleri)']])
  };
  function satirlar(r){ return SATIRLAR[r.bicim]||SATIRLAR.ek2; }
  /* Gerçekleştirildi / Gerçekleştirilemedi formu */
  var KONTROL=[
    ['A','İş sağlığı ve güvenliği kurulları ve planlar',[['yonerge','İSG iç yönergesinin hazırlanması'],['kurul','İSG kurul toplantılarının gerçekleştirilmesi'],['cplan','İSG yıllık çalışma planının yapılması'],['eplan','İSG yıllık eğitim planının yapılması']]],
    ['B','Risk değerlendirmesi',[['rekip','Risk değerlendirme ekiplerinin güncellenmesi'],['reg','Risk değerlendirme ekiplerine eğitim verilip kayıt altına alınması'],['reksik','Risk değerlendirme raporunda belirlenen eksikliklerin termin süresi sonuna kadar tamamlanması'],['rtakip','Risk değerlendirme raporunun uygulanmasına ait takibin yapılması'],['rrev','Risk değerlendirme raporunun revizyon çalışmalarının yapılması'],['rbilgi','Risk değerlendirme sonuçlarına göre çalışanların bilgilendirilmesi'],['rgozet','Çalışma ortamı gözetimi ve aylık rapor hazırlanması']]],
    ['C','Eğitim ve bilgilendirme',[['kkd','Kişisel koruyucu donanımların kullanımı ve bakımı eğitimlerinin verilmesi ve belgelendirilmesi'],['ozel','Özel politika gerektiren personelin eğitimlerinin verilmesi ve belgelendirilmesi'],['isbasi','İşbaşı (oryantasyon) eğitimlerinin verilmesi']]],
    ['D','Acil durum planları',[['adp','Acil durum planının hazırlanması'],['adyen','Acil durum planının yenilenmesi'],['adbilgi','Acil durumlar hakkında çalışanların bilgilendirilmesi ve eğitimlerin planlanıp uygulanması'],['adekip','Acil durum ekiplerinin eğitimlerinin tamamlanması ve belgelendirilmesi'],['tahliye','Tahliye planlarının hazırlanarak uygun yerlere asılması'],['tatbikat','Tatbikatların planlanması ve yapılması']]],
    ['E','Kayıt altına alınması ve bildirilmesi',[['ramak','Ramak kala kayıtlarının tutulması ve bildirimi'],['kaza','İş kazalarının bildirimi ve kayıt altına alınması'],['meslek','Meslek hastalıklarının bildirimi ve kayıt altına alınması'],['dosya','İSG basılı evrak ve dokümantasyonun sağlanması, dosyalama sisteminin oluşturulması']]],
    ['F','Alınacak tedbirler, ölçümler ve periyodik kontroller',[['bina','İşyeri bina ve eklentilerinde alınacak sağlık ve güvenlik önlemlerinin alınması'],['plan','İşletme işlerinde İSG çalışmalarının planlanması'],['isaret','İşletme içinde Sağlık ve Güvenlik İşaretleri Yönetmeliğine uygun hale getirilmesi'],['yangintes','Yangın tesisatı, hortumlar, sprinkler, boru tesisatı kontrolleri'],['yangincihaz','Yangın söndürme cihazlarının kontrolleri'],['yangilgi','Yangın algılama ekipmanları kontrolleri'],['basincli','Basınçlı kap ve tesisatların kontrolü'],['paratoner','Yıldırımdan korunma (paratoner) sisteminin kontrolü'],['kazan','Buhar kazanı ve kompresör sisteminin kontrolü'],['makine','Makine ve tezgahların kontrolleri'],['tesisat','Tesisatların kontrolleri']]],
    ['G','Talimatlar',[['ptalimat','Personel talimatları'],['mtalimat','Makine, cihaz kullanımı ile diğer talimatlar']]]];
  /* onaylı periyodik raporu olan kalemler "gerçekleştirildi" önerilir (sonucun uygun olup olmadığı burada değerlendirilmez) */
  var KONTROL_OTO={yangintes:['korunma'],yangincihaz:['tup'],yangilgi:['algilama'],paratoner:['paratoner'],tesisat:['elektrik','toprak']};
  var SUTUN=[['tarih','Tarih'],['yapan','Yapan kişi ve unvanı'],['tekrar','Tekrar sayısı'],['yontem','Kullanılan yöntem'],['sonuc','Sonuç ve yorum']];
  var BILGI=[['unvan','Unvanı'],['sgk','SGK sicil no'],['adres','Adresi'],['tel','Tel ve faks no'],['eposta','E-posta'],['iskolu','İşkolu'],['tehlike','Tehlike sınıfı'],['erkek','Erkek çalışan'],['kadin','Kadın çalışan'],['genc','Genç çalışan'],['cocuk','Çocuk çalışan'],['toplam','Toplam çalışan'],['tarih','Rapor tarihi','date'],['uzman','İş güvenliği uzmanı (adı soyadı)'],['isveren','İşveren / vekili (adı soyadı)'],['hekim','İşyeri hekimi (adı soyadı)']];
  var TEHLIKE={aztehlikeli:'Az tehlikeli',tehlikeli:'Tehlikeli',coktehlikeli:'Çok tehlikeli'};
  var SEC={yer:'',yil:''};

  /* ---- Kayıt ---- */
  function nesne(x){ return !!x&&typeof x==='object'&&!Array.isArray(x); }
  function coz(ham){
    if(!ham) return {v:1,list:[]};
    var o; try{ o=JSON.parse(ham); }catch(e){ o=null; }
    if(!o||!Array.isArray(o.list)||!o.list.every(function(r){ return nesne(r)&&r.id&&nesne(r.bilgi)&&nesne(r.satir)&&nesne(r.hekim)&&Array.isArray(r.ek); })) throw new Error('Değerlendirme raporu kayıtları okunamadı. Üzerine yazılmadı.');
    return o;
  }
  function oku(){ return coz(localStorage.getItem(ANAHTAR)); }
  /* Yedek geri yüklenirken raporlar silinmez: iki liste birleştirilir, aynı raporda son değiştirilen kalır */
  function birlestir(mevcutRaw,gelenRaw){
    var m={}, sira=[];
    coz(mevcutRaw).list.concat(coz(gelenRaw).list).forEach(function(r){ if(!m[r.id]){ m[r.id]=r; sira.push(r.id); } else if((r.t||0)>(m[r.id].t||0)) m[r.id]=r; });
    return JSON.stringify({v:1,list:sira.map(function(i){ return m[i]; })});
  }
  function kaydet(r){
    var o=oku(), i=-1; o.list.forEach(function(x,n){ if(x.id===r.id) i=n; });
    r.t=Date.now(); if(i<0) o.list.push(r); else o.list[i]=r;
    try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); }
  }

  /* ---- Firma / şube listesi (Akkurtlar, pasif ve arşiv hariç) ---- */
  function akkurt(a){ return /AKKURT/i.test(a||''); }
  function yerler(UI){
    var V=UI.veri(), bizim=window.Teksen.akkurtSiciller(V.firmalar,{firms:V.data.f,meta:V.data.meta}), out=[];
    V.firmalar.filter(function(f){ return !f.pasif&&!f.arsiv&&!akkurt(f.name); }).forEach(function(F){
      var B=UI.birimler(F).filter(function(u){ return !(u.sube&&F.sbp&&F.sbp[u.sube])&&!akkurt(u.sube)&&!u.recs.some(function(r){ return akkurt(r.ad)||akkurt(r.sube)||bizim(r.sicil); }); });
      if(B.length>1) out.push({id:F.id+'|*',F:F,sube:'*',birim:B,ad:UI.firmaAd(F)+' · tüm şubeler birlikte'});
      B.forEach(function(u){ out.push({id:F.id+'|'+u.sube,F:F,sube:u.sube,birim:[u],ad:UI.firmaAd(F)+(u.sube?' · '+u.sube:B.length>1?' · Firma geneli':'')}); });
    });
    return out.sort(function(a,b){ return a.ad.localeCompare(b.ad,'tr'); });
  }
  function kayitlar(yer){ var l=[]; yer.birim.forEach(function(u){ l=l.concat(u.recs); }); return l; }
  function yeniRapor(UI,yer,yil){
    var V=UI.veri(), F=yer.F, tek=yer.sube!=='*', recs=kayitlar(yer), rec=recs[0]||{}, inf=(tek&&yer.sube&&F.sbi&&F.sbi[yer.sube])||F.info||{};
    var thl=recs.map(function(r){ return r.tehlike; }).filter(Boolean), ayni=thl.length&&thl.every(function(t){ return t===thl[0]; });
    var kisi=0; yer.birim.forEach(function(u){ kisi+=((V.kisiler||{})[u.fid+'|'+u.sube]||[]).length; });
    var teksenSay=0; recs.forEach(function(r){ teksenSay+=parseInt(r.calisan,10)||0; });
    var bilgi={unvan:UI.firmaAd(F)+(tek&&yer.sube?' - '+yer.sube:''),sgk:tek?String(rec.sicil||inf.sgk||''):'',adres:tek?String(rec.adres||inf.adres||''):'',tehlike:ayni?(TEHLIKE[thl[0]]||thl[0]):'',toplam:String(teksenSay||kisi||''),tarih:yil+'-12-31'};
    if(tek&&window.Ortak){ var ob=window.Ortak.al(F.id,yer.sube); [['uzman','igu'],['isveren','isveren'],['hekim','hekim'],['erkek','erkek'],['kadin','kadin']].forEach(function(x){ if(ob[x[1]]) bilgi[x[0]]=ob[x[1]]; }); }
    return {id:yer.id+'|'+yil,fid:F.id,sube:yer.sube,yil:yil,bicim:(/KOTON/i.test(F.name||'')?'kontrol':'ek2'),kl:{},bilgi:bilgi,satir:{},hekim:{},ek:[]};
  }

  /* ---- Kayıtlardan öneri (yalnız okur; sonuç ve yorum önerilmez) ---- */
  function trT(iso){ return H.vTr(iso); }
  function tarihler(l){ var g={}; l.forEach(function(t){ if(t) g[t]=1; }); return Object.keys(g).sort(); }
  var PR=null; /* periyodik kontrol dosyaları; okunana kadar null */
  /* Yalnız kullanıcının onayladığı periyodik raporlardan öneri */
  function raporOnerileri(yer,yil){
    var out=[]; if(!PR) return out;
    yer.birim.forEach(function(u){
      var R=window.Periyodik.ozet(PR,u.fid,u.sube||'',yil), ek=yer.birim.length>1&&u.sube?' ('+u.sube+')':'';
      Object.keys(R.kalem).sort().forEach(function(k){ var x=R.kalem[k];
        out.push({hedef:0,ad:'Periyodik kontrol raporu: '+window.PeriOku.TUR[k]+ek,tarih:x.tarih,tekrar:String(x.adet),yontem:x.no?'Rapor no: '+x.no:'',sonuc:x.durum==='U'?'Uygun':'Uygun değil'+(x.adet>1?' ('+x.uygunDegil+'/'+x.adet+')':'')+x.kusur.map(function(q){ return q.metin?': '+q.metin:''; }).join(''),kaynak:'Onayladığınız periyodik kontrol raporu'}); });
      if(R.hijyen.length) out.push({hedef:'olcum',ad:STANDART[1],tarih:tekil(R.hijyen.map(function(h){ return trT(h.tarih); })).join(', '),tekrar:String(R.hijyen.length),yontem:R.hijyen.map(function(h){ return (h.olcum||[]).join(', ')+(h.no?' (rapor no: '+h.no+')':''); }).join('; '),kaynak:'Onayladığınız iş hijyeni ölçüm raporu'});
    });
    var dosyaVar=PR.some(function(x){ return yer.birim.some(function(u){ return x.fid===u.fid&&x.sube===(u.sube||''); }); });
    if(!dosyaVar) out.push({hedef:0,ad:'Periyodik kontroller',tarih:'',tekrar:'',yontem:window.Periyodik.PAYLASILMADI,cumle:true,kaynak:'Bu yer için periyodik kontrol formu yüklenmemiş'});
    return out;
  }
  function oneriler(UI,yer,yil){
    var V=UI.veri(), out=[], G=window.Teksen.gunOku, recs=kayitlar(yer), sic={}, anahtar={};
    recs.forEach(function(r){ sic[r.sicil]=1; });
    yer.birim.forEach(function(u){ anahtar[u.fid+'|'+u.sube]=1; });
    function bizim(k){ return k.fid===yer.F.id&&(yer.sube==='*'?(!k.sube||!!anahtar[k.fid+'|'+k.sube]):(k.sube||'')===yer.sube); }
    function yilda(t){ return !!t&&String(t).slice(0,4)===yil; }
    function ekle(hedef,ad,L,tekrar,kaynak){ if(!L.length) return; out.push({hedef:hedef,ad:ad,tarih:L.map(trT).join(', '),tekrar:String(tekrar==null?L.length:tekrar),kaynak:kaynak}); }
    /* Teksen belge tarihleri */
    function belge(anahtarAd){ var l=[]; V.data.d.forEach(function(x){ if(!sic[x.sicil]||!x.docs) return; (x.docs[anahtarAd]||[]).forEach(function(f){ var t=G(f&&f.tarih); if(yilda(t)) l.push(t); }); }); return tarihler(l); }
    ekle('risk',STANDART[0],belge('risk_analizi_dosya'),null,'Teksen’deki Risk Analizi dosya tarihi (raporun tarihini kontrol edin)');
    var kon=window.Kontrol.oku().list.filter(function(k){ return !k.silindi&&bizim(k)&&yilda(k.son); });
    function olcum(k){ return /ölçüm/i.test(window.Kontrol.ad(k)); }
    var olc=kon.filter(olcum);
    ekle('olcum',STANDART[1],tarihler(olc.map(function(k){ return k.son; })),olc.length,'Kontrol ve ölçüm takvimi: '+tekil(olc.map(window.Kontrol.ad)).join(', '));
    var egt=[]; yer.birim.forEach(function(u){ ((V.kisiler||{})[u.fid+'|'+u.sube]||[]).forEach(function(p){ (p.egt||[]).forEach(function(y){ if(y&&yilda(y.t)) egt.push(y.t); }); }); });
    var hiz=V.data.h.filter(function(h){ return sic[h.sicil]; }), tat=[];
    hiz.forEach(function(h){ var v=h.veri||{}, e=G(v.egitim_tarih); if(yilda(e)) egt.push(e); if(String(v.tatbikat_yapildi)==='1'){ var t=G(v.tatbikat_yapilma_tarih)||G(h.tarih||v.hizmet_tarihi); if(yilda(t)) tat.push(t); } });
    ekle('egitim',STANDART[9],tarihler(egt),null,'Personel eğitim tarihleri ve Teksen hizmet kayıtları (tekrar sayısı = farklı gün sayısı)');
    ekle('adp','Acil durum planı',belge('acil_durum_dosya'),null,'Teksen’deki Acil Durum Planı dosya tarihi');
    ekle('tatbikat','Acil durum tatbikatı',tarihler(tat),null,'Teksen hizmet kayıtları');
    var grup={}; kon.filter(function(k){ return !olcum(k); }).forEach(function(k){ var a=window.Kontrol.ad(k); (grup[a]||(grup[a]=[])).push(k.son); });
    Object.keys(grup).sort(function(a,b){ return a.localeCompare(b,'tr'); }).forEach(function(a){ ekle(0,'Periyodik kontrol: '+a,tarihler(grup[a]),grup[a].length,'Kontrol ve ölçüm takvimi'); });
    var ziy=window.Ziyaret.oku().list.filter(function(z){ return !z.silindi&&bizim(z)&&yilda(z.tarih); });
    ekle('ziyaret','İşyeri ziyaretleri',tarihler(ziy.map(function(z){ return z.tarih; })),ziy.length,'Ziyaret kayıtları');
    var kaza=window.Kaza.oku().list.filter(function(k){ return !k.silindi&&bizim(k)&&yilda(k.tarih); });
    ekle(0,'İş kazası / ramak kala kayıtları ve incelemesi',tarihler(kaza.map(function(k){ return k.tarih; })),kaza.length,'İş kazası takibi (ad aktarılmaz)');
    return raporOnerileri(yer,yil).concat(out);
  }
  function tekil(l){ var g={}; return l.filter(function(x){ if(g[x]) return false; g[x]=1; return true; }); }

  /* ---- Rapor yapısı (PDF ve Word aynı yapıdan üretilir) ---- */
  function satirDegeri(r,x){ return (x.saglik?r.hekim[x.k]:r.satir[x.k])||{}; }
  function sat(r){ return satirlar(r); }
  function yapi(r){
    var b=r.bilgi, v=function(k){ return String(b[k]||'').trim(); }, tarih=v('tarih')?trT(v('tarih')):'';
    var notlar=['İşyerinin','Unvanı: '+v('unvan'),'SGK sicil no: '+v('sgk'),'Adresi: '+v('adres'),'Tel ve faks no: '+v('tel')+' · E-posta: '+v('eposta'),'İşkolu: '+v('iskolu')+(v('tehlike')?' · Tehlike sınıfı: '+v('tehlike'):''),'Çalışan sayısı · Erkek: '+v('erkek')+' · Kadın: '+v('kadin')+' · Genç: '+v('genc')+' · Çocuk: '+v('cocuk')+' · Toplam: '+v('toplam'),'Değerlendirme yılı: '+r.yil+' · Tarih: '+tarih];
    var satirlar=sat(r).map(function(x,i){ var d=satirDegeri(r,x); return [String(i+1),x.ad].concat(SUTUN.map(function(s){ return d[s[0]]||''; })); });
    r.ek.filter(function(e){ return SUTUN.some(function(s){ return String(e[s[0]]||'').trim(); })||String(e.ad||'').trim(); }).forEach(function(e){ satirlar.push([String(satirlar.length+1),e.ad||''].concat(SUTUN.map(function(s){ return e[s[0]]||''; }))); });
    if(r.bicim==='kontrol'){ var kl=r.kl||{};
      return {baslik:'YILLIK DEĞERLENDİRME RAPORU',notlar:notlar,
        bolumler:KONTROL.map(function(g){ var rows=g[2].map(function(it,i){ var d=kl[it[0]]||{}; return [String(i+1),it[1],d.d==='G'?'X':'',d.d==='N'?'X':'',d.s||'']; });
          var ac=String(kl['a_'+g[0]]||'').trim(); rows.push(['','AÇIKLAMA (gerçekleştirilemeyen faaliyetlerin gerekçeleri): '+ac,'','','']);
          return {id:'k'+g[0],ad:g[0]+'. '+g[1],kisa:'Özet',bos:'',sutunlar:[{ad:'Sıra No.',gen:7},{ad:'Faaliyet',gen:46},{ad:'Gerçekleştirildi',gen:14},{ad:'Gerçekleştirilemedi',gen:15},{ad:'Sorumlular',gen:18}],satirlar:rows}; }),
        imzalar:[['Hazırlayan: İş Güvenliği Uzmanı',v('uzman')],['Onay: İşveren / Vekili',v('isveren')],['İşyeri Hekimi',v('hekim')]]}; }
    return {baslik:'YILLIK DEĞERLENDİRME RAPORU',notlar:notlar,
      bolumler:[{id:'deg',ad:'Yapılan çalışmalar',kisa:'Özet',bos:'',sutunlar:[{ad:'Sıra No.',gen:6},{ad:'Yapılan çalışmalar',gen:21},{ad:'Tarih',gen:15},{ad:'Yapan kişi ve unvanı',gen:15},{ad:'Tekrar sayısı',gen:8},{ad:'Kullanılan yöntem',gen:13},{ad:'Sonuç ve yorum',gen:22}],satirlar:satirlar}],
      imzalar:[['İş Güvenliği Uzmanı',v('uzman')],['İşveren / Vekili',v('isveren')],['İşyeri Hekimi',v('hekim')]]};
  }
  /* T.C. kimlik no biçimindeki sayı rapora yazılmaz (SGK sicil no daha uzundur, telefon 0 ile başlar) */
  function tcVar(r){
    var l=[]; Object.keys(r.bilgi).forEach(function(k){ l.push(r.bilgi[k]); }); [r.satir,r.hekim].forEach(function(o){ Object.keys(o).forEach(function(n){ SUTUN.forEach(function(s){ l.push(o[n][s[0]]); }); }); }); Object.keys(r.kl||{}).forEach(function(k){ var d=r.kl[k]; l.push(typeof d==='object'?d.s:d); }); r.ek.forEach(function(e){ l.push(e.ad); SUTUN.forEach(function(s){ l.push(e[s[0]]); }); });
    return l.some(function(s){ return /(^|\D)[1-9]\d{10}(?!\d)/.test(String(s||'')); });
  }
  function dosyaAdi(r,uz){ return 'Yillik-degerlendirme-'+r.yil+'-'+String(r.bilgi.unvan||'firma').replace(/[^0-9A-Za-zÇĞİÖŞÜçğıöşü]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60)+'.'+uz; }

  /* Excel: tek sayfa; gruplu formda grup başlıkları satır olarak yazılır, imzalar sona eklenir */
  function excelYapi(R){
        var b0=R.bolumler[0], satirlar=[], bos=b0.sutunlar.map(function(){ return ''; });
      R.bolumler.forEach(function(b,i){ if(R.bolumler.length>1){ var h=bos.slice(); h[1]=b.ad; if(i) satirlar.push(bos.slice()); satirlar.push(h); } b.satirlar.forEach(function(x){ satirlar.push(x); }); });
      satirlar.push(bos.slice()); (R.imzalar||[]).forEach(function(im){ var h=bos.slice(); h[1]=im[0]+(im[1]?': '+im[1]:' (imza)'); satirlar.push(h); });
      return window.Rapor.excel({baslik:R.baslik,notlar:R.notlar,bolumler:[{id:'deg',ad:'Rapor',kisa:'Rapor',bos:'',sutunlar:b0.sutunlar,satirlar:satirlar}]});
  }
  /* Tek rapor dosyası: kayıtlı rapor varsa o, yoksa kayıtlardan boş taslak. Kaydı değiştirmez. */
  function raporOf(UI,yer,yil){ var r=oku().list.filter(function(x){ return x.id===yer.id+'|'+yil; })[0]; return r||yeniRapor(UI,yer,yil); }
  function hazirMi(yer,yil){ return oku().list.some(function(x){ return x.id===yer.id+'|'+yil; }); }
  async function dosya(UI,yer,yil,uz){
    var r=raporOf(UI,yer,yil);
    if(tcVar(r)) throw new Error('Raporda T.C. kimlik no gibi görünen bir sayı var: '+r.bilgi.unvan);
    var R=yapi(r), blob=uz==='pdf'?await window.PdfIndir.pdf(R):(uz==='docx'?await window.Rapor.word(R):await excelYapi(R));
    return {name:dosyaAdi(r,uz),blob:blob,hazir:hazirMi(yer,yil)};
  }
  /* ---- Ekran ---- */
  function sec(id){ SEC.yer=id; }
  function sayfa(UI){
    var E=UI.E, ana=document.getElementById('ana');
    UI.sayfa('Yıllık değerlendirme raporu','EK-2 düzeninde rapor. Yazdıklarınız bu cihazda saklanır ve yedeğe girer; iki cihaz arasında eşitlenmez.');
    var kap=E('div'); kap.id='degerlendirme'; ana.appendChild(kap);
    var Y=yerler(UI);
    if(window.DegerlendirmeOn){ SEC.yer=window.DegerlendirmeOn; window.DegerlendirmeOn=null; }
    if(!Y.length){ kap.appendChild(E('p','not','Rapor hazırlanabilecek kayıtlı firma yok.')); return; }
    var f=E('div','form'); kap.appendChild(f);
    function etiket(ad,i,yer){ var l=E('label'); l.appendChild(E('span',null,ad)); l.appendChild(i); (yer||f).appendChild(l); return i; }
    var sY=etiket('Firma / şube',document.createElement('select'));
    var s0=E('option',null,'Seçin'); s0.value=''; sY.appendChild(s0); Y.forEach(function(y){ var o=E('option',null,y.ad); o.value=y.id; sY.appendChild(o); });
    var sYil=etiket('Yıl',document.createElement('select')), bu=new Date().getFullYear();
    for(var q=bu+1;q>=bu-4;q--){ var o=E('option',null,String(q)); o.value=String(q); sYil.appendChild(o); }
    if(!SEC.yil) SEC.yil=String(new Date().getMonth()<2?bu-1:bu);
    sY.value=Y.some(function(y){ return y.id===SEC.yer; })?SEC.yer:''; sYil.value=SEC.yil;
    var govde=E('div'); kap.appendChild(govde);
    sY.addEventListener('change',function(){ SEC.yer=sY.value; ciz(); }); sYil.addEventListener('change',function(){ SEC.yil=sYil.value; ciz(); });

    function ciz(){
      govde.textContent='';
      var yer=Y.filter(function(y){ return y.id===SEC.yer; })[0]; if(!yer){ govde.appendChild(E('p','not','Firma / şube seçin.')); return; }
      var r; try{ r=oku().list.filter(function(x){ return x.id===yer.id+'|'+SEC.yil; })[0]||yeniRapor(UI,yer,SEC.yil); }catch(e){ govde.appendChild(E('p','bilgi uyari',e.message)); return; }
      var durum=E('p','durum'); durum.setAttribute('role','status');
      function st(m,hata){ durum.textContent=m||''; durum.className='durum'+(hata?' hata':''); }
      function yaz(){ try{ kaydet(r); st('Kaydedildi.'); }catch(e){ st(e.message,true); } }
      function alan(yer2,ad,deger,tur,fn){ var i=document.createElement(tur==='area'?'textarea':'input'); if(tur==='area') i.rows=2; else i.type=tur||'text'; i.value=deger||''; i.autocomplete='off'; i.addEventListener('input',function(){ fn(i.value); yaz(); }); return etiket(ad,i,yer2); }
      function katlanir(baslik,acik){ var d=E('details','depo-grup'); d.open=!!acik; var s=E('summary',null,baslik); d.appendChild(s); var ic=E('div','form'); d.appendChild(ic); d.baslik=s; govde.appendChild(d); return {d:d,ic:ic}; }
      function dolu(d){ return !!d&&SUTUN.some(function(s){ return String(d[s[0]]||'').trim(); }); }
      function satirKutu(yer2,baslik,veri,fn,ekAlan){
        var d=E('details','depo-grup'), s=E('summary'); d.appendChild(s); var ic=E('div','form'); d.appendChild(ic); yer2.appendChild(d);
        function bas(){ s.textContent=baslik()+(dolu(veri())?' ✓':''); }
        if(ekAlan) ekAlan(ic,bas);
        SUTUN.forEach(function(c){ alan(ic,c[1],veri()[c[0]],c[0]==='sonuc'||c[0]==='tarih'?'area':'text',function(v){ fn(c[0],v); bas(); }); });
        bas(); return {d:d,ic:ic};
      }

      var bz=katlanir('Rapor biçimi: '+(BICIM.filter(function(x){ return x[0]===(r.bicim||'ek2'); })[0]||BICIM[0])[1],true);
      var bs=document.createElement('select'); BICIM.forEach(function(x){ var o=E('option',null,x[1]); o.value=x[0]; bs.appendChild(o); }); bs.value=r.bicim||'ek2'; bs.setAttribute('data-bicim','1');
      etiket('Bu firmanın istediği biçimi seçin',bs,bz.ic); bz.ic.appendChild(E('p','not','Biçimi değiştirince yazdığınız bilgiler silinmez; her biçimin satırları ayrı saklanır. Hazır satırlar dışında ek satır eklenebilir.'));
      bs.addEventListener('change',function(){ r.bicim=bs.value; yaz(); ciz(); });
      function kontrolUI(){
        r.kl=r.kl||{};
        var ust=katlanir('2. Faaliyetler (Gerçekleştirildi / Gerçekleştirilemedi)',true);
        ust.ic.appendChild(E('p','not','Her faaliyet için seçim yapın. Boş bırakılan satır formda boş çıkar. Gerçekleştirilemeyenlerin gerekçesini grubun açıklama alanına yazın.'));
        var ob=E('button','dugme','Onaylı periyodik raporlardan işaretle'); ob.type='button'; ust.ic.appendChild(ob);
        ob.addEventListener('click',function(){
          window.Periyodik.hepsi().then(function(a){ var n=0;
            yer.birim.forEach(function(u){ var R=window.Periyodik.ozet(a,u.fid,u.sube||'',SEC.yil); Object.keys(KONTROL_OTO).forEach(function(id){ if(KONTROL_OTO[id].some(function(k){ return R.kalem[k]; })&&!(r.kl[id]&&r.kl[id].d)){ r.kl[id]=Object.assign({},r.kl[id],{d:'G'}); n++; } }); });
            yaz(); st(n?n+' faaliyet “Gerçekleştirildi” işaretlendi (periyodik kontrol yapılmış; sonucun uygunluğu burada değerlendirilmez).':'İşaretlenecek onaylı periyodik rapor bulunamadı.',!n); if(n) ciz();
          }).catch(function(e){ st(e.message,true); });
        });
        KONTROL.forEach(function(g){
          var d=E('details','depo-grup'), sm=E('summary'); d.appendChild(sm); var ic=E('div','form'); d.appendChild(ic); ust.ic.appendChild(d);
          function say(){ var n=g[2].filter(function(it){ return (r.kl[it[0]]||{}).d; }).length; sm.textContent=g[0]+'. '+g[1]+' ('+n+'/'+g[2].length+')'+(n===g[2].length?' ✓':''); } say();
          g[2].forEach(function(it){
            var c=E('div','alt-iki'); ic.appendChild(c);
            var sl=document.createElement('select'); [['','— boş —'],['G','Gerçekleştirildi'],['N','Gerçekleştirilemedi']].forEach(function(x){ var o=E('option',null,x[1]); o.value=x[0]; sl.appendChild(o); }); sl.value=(r.kl[it[0]]||{}).d||'';
            sl.addEventListener('change',function(){ r.kl[it[0]]=Object.assign({},r.kl[it[0]],{d:sl.value}); yaz(); say(); }); etiket(it[1],sl,c);
            var so=document.createElement('input'); so.type='text'; so.autocomplete='off'; so.value=(r.kl[it[0]]||{}).s||''; so.addEventListener('input',function(){ r.kl[it[0]]=Object.assign({},r.kl[it[0]],{s:so.value}); yaz(); }); etiket('Sorumlular',so,c);
          });
          var ta=document.createElement('textarea'); ta.rows=2; ta.value=r.kl['a_'+g[0]]||''; ta.addEventListener('input',function(){ r.kl['a_'+g[0]]=ta.value; yaz(); }); etiket('Açıklama (gerçekleştirilemeyen faaliyetlerin gerekçeleri)',ta,ic);
        });
      }
      var ib=katlanir('1. İşyeri bilgileri ve imza adları',false);
      BILGI.forEach(function(b){ alan(ib.ic,b[1],r.bilgi[b[0]],b[2]||'text',function(v){ r.bilgi[b[0]]=v; }); });

      if(r.bicim==='kontrol'){ kontrolUI(); } else {
      /* öneriler */
      var on=katlanir('2. Kayıtlardan öneri',false);
      on.ic.appendChild(E('p','not','Sistemde bu yıl için kayıtlı olan işler. “Rapora ekle” yalnız boş alanları doldurur. “Sonuç ve yorum” yalnız onayladığınız periyodik kontrol raporlarından önerilir. Kayıtlar eksik olabilir; eklemeden önce kontrol edin.'));
      var onL=E('div'); on.ic.appendChild(onL);
      function onCiz(){
        onL.textContent=''; var L; try{ L=oneriler(UI,yer,SEC.yil); }catch(e){ onL.appendChild(E('p','bilgi uyari','Öneriler hazırlanamadı: '+e.message)); return; }
        if(!L.length){ onL.appendChild(E('p','not',SEC.yil+' yılı için kayıt bulunamadı.')); return; }
        L.forEach(function(o){
          var s=E('div','satir-fark'); var hs=o.hedef?sat(r).filter(function(x){ return x.id===o.hedef&&!x.saglik; })[0]:null; o.__s=hs; s.appendChild(E('div',null,(hs?(sat(r).indexOf(hs)+1)+'. ':'Ek satır: ')+o.ad)); s.appendChild(E('div','not',o.cumle?o.yontem:'Tarih: '+o.tarih+' · Tekrar: '+o.tekrar+(o.sonuc?' · Sonuç: '+o.sonuc:''))); s.appendChild(E('div','not','Kaynak: '+o.kaynak));
          var b=E('button','dugme','Rapora ekle'); b.type='button'; s.appendChild(b); onL.appendChild(s);
          var hedef=hs?r.satir[hs.k]:r.ek.filter(function(e){ return e.ad===o.ad; })[0];
          if(o.cumle&&hedef){ b.disabled=true; b.textContent='Raporda var'; }
          else if(hedef&&String(hedef.tarih||'').trim()){ b.disabled=true; b.textContent=hedef.tarih===o.tarih?'Raporda var':'Bu satırda tarih yazılı'; }
          b.addEventListener('click',function(){
            var h;
            if(hs) h=r.satir[hs.k]||(r.satir[hs.k]={}); else{ h=r.ek.filter(function(e){ return e.ad===o.ad; })[0]; if(!h){ h={ad:o.ad}; r.ek.push(h); } }
            if(!String(h.tarih||'').trim()) h.tarih=o.tarih; if(!String(h.tekrar||'').trim()) h.tekrar=o.tekrar;
            ['yontem','sonuc'].forEach(function(k){ if(o[k]&&!String(h[k]||'').trim()) h[k]=o[k]; });
            yaz(); onCiz(); satirCiz();
          });
        });
      }

      /* uzman satırları */
      var sb=katlanir('3. Yapılan çalışmalar ve ek satırlar',true);
      var sL=E('div'); sb.ic.appendChild(sL);
      function satirCiz(){
        var acik={}; Array.prototype.forEach.call(sL.children,function(d,i){ if(d.open) acik[i]=1; });
        sL.textContent='';
        sat(r).forEach(function(x,i){ if(x.saglik) return;
          satirKutu(sL,function(){ return (i+1)+'. '+x.ad; },function(){ return r.satir[x.k]||{}; },function(k,v){ (r.satir[x.k]||(r.satir[x.k]={}))[k]=v; }); });
        r.ek.forEach(function(e,i){
          var x=satirKutu(sL,function(){ return (sat(r).length+1+i)+'. '+(e.ad||'(adsız ek satır)'); },function(){ return e; },function(k,v){ e[k]=v; },function(ic,bas){ alan(ic,'Yapılan çalışma',e.ad,'text',function(v){ e.ad=v; bas(); }); });
          var sil=E('button','dugme','Bu satırı sil'); sil.type='button'; sil.addEventListener('click',function(){ if(!confirm('“'+(e.ad||'Adsız satır')+'” satırı silinsin mi?')) return; r.ek.splice(r.ek.indexOf(e),1); yaz(); satirCiz(); onCiz(); }); x.ic.appendChild(sil);
        });
        Array.prototype.forEach.call(sL.children,function(d,i){ if(acik[i]) d.open=true; });
      }
      var yeni=E('button','dugme','Satır ekle'); yeni.type='button'; yeni.addEventListener('click',function(){ r.ek.push({ad:''}); yaz(); satirCiz(); sL.lastChild.open=true; }); sb.ic.appendChild(yeni);

      /* hekimden gelen bilgiler */
      var hb=katlanir('4. Hekimden gelen bilgiler (sağlık satırları, isteğe bağlı destek girişi)',false);
      hb.ic.appendChild(E('p','bilgi','Bu satırlar boş kalır; işyeri hekimi doldurur. Hekim size bilgi verirse buraya aynen aktarabilirsiniz. Yalnız toplu bilgi yazın: kişi adı, T.C. no, tanı veya tek kişiye ait sonuç yazmayın.'));
      sat(r).forEach(function(x,i){ if(!x.saglik) return; satirKutu(hb.ic,function(){ return (i+1)+'. '+x.ad; },function(){ return r.hekim[x.k]||{}; },function(k,v){ (r.hekim[x.k]||(r.hekim[x.k]={}))[k]=v; }); });

      onCiz(); satirCiz();
      window.Periyodik.hepsi().then(function(a){ PR=a; if(onL.isConnected) onCiz(); }).catch(function(){});
      }
      govde.appendChild(durum);
      var is=E('div','islemler alt');
      function cikti(ad,uz,uret){
        var b=E('button','dugme'+(uz==='pdf'?' ana':''),ad); b.type='button'; is.appendChild(b);
        b.addEventListener('click',function(){
          if(tcVar(r)){ st('Raporda T.C. kimlik no gibi görünen bir sayı var. Silip yeniden deneyin.',true); return; }
          b.disabled=true; st('Hazırlanıyor…');
          Promise.resolve().then(function(){ return uret(yapi(r)); }).then(function(blob){ window.Rapor.indir(blob,dosyaAdi(r,uz)); st('İndirildi.'); }).catch(function(e){ st('Hazırlanamadı: '+(e&&e.message||e),true); }).then(function(){ b.disabled=false; });
        });
      }
      cikti('PDF indir','pdf',function(R){ return window.PdfIndir.pdf(R); });
      cikti('Word indir','docx',function(R){ return window.Rapor.word(R); });
      /* Excel: tek sayfa; gruplu formda grup başlıkları satır olarak yazılır, imzalar sona eklenir */
      cikti('Excel indir','xlsx',excelYapi);
      govde.appendChild(is);
    }
    ciz();
  }
  return {sec:sec,yil:function(y){ SEC.yil=String(y); },sayfa:sayfa,dosya:dosya,hazirMi:hazirMi,ANAHTAR:ANAHTAR,coz:coz,oku:oku,birlestir:birlestir,yapi:yapi,oneriler:oneriler,yerler:yerler};
})();
