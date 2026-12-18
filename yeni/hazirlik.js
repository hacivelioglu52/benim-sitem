/* Ziyaret takvimi: Teksen aylık planına göre bugün / hafta / ay ziyaretleri ve her yer için hazırlık listesi.
   Hiçbir kaydı YAZMAZ, DEĞİŞTİRMEZ, SİLMEZ. Plan satırları ve tahmini tarihler program.js'den gelir (Akkurtlar ve pasif/arşiv girmez).
   Belge, eğitim ve görevlendirme kuralları hesap.js, kişi eğitimi kuralı rapor.js kisiVade'dir. Kişi adı ve TC kimlik no listeye girmez. */
window.Hazirlik=(function(){
  var H=window.Hesap, T=window.Teksen;
  var DONEM=[['bugun','Bugün'],['hafta','Bu hafta'],['gelecekhafta','Gelecek hafta'],['ay','Bu ay'],['gelecekay','Gelecek ay']];
  var AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  var GUN=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
  /* [kod, başlık, rozet rengi] */
  var BOLUM=[['hazirla','Hazırlanacak veya tamamlanacak','e-eksik'],['yerinde','Yerinde kontrol edilecek','e-yak'],['yaklasan','Yaklaşanlar','e-kontrol'],['bilgi','Bilgisi eksik: Teksen’den veya yerinde bakın','']];
  var SEC={donem:'bugun',gun:'',ara:'',acik:{},fm:{pdf:true,docx:false,xlsx:false}};
  /* Otomatik hazırlanabilen yıllık planlar: belge anahtarı → Yıllık alan türü */
  var PLANTUR={calisma_plani_dosya:'cal',egitim_plani_dosya:'egt',degerlendirme_plani_dosya:'deg'};
  var FMT=[['pdf','PDF'],['docx','Word'],['xlsx','Excel']];

  function gunEkle(iso,n){ return new Date(Date.UTC(+iso.slice(0,4),+iso.slice(5,7)-1,+iso.slice(8,10)+n)).toISOString().slice(0,10); }
  function haftaGunu(iso){ return new Date(Date.UTC(+iso.slice(0,4),+iso.slice(5,7)-1,+iso.slice(8,10))).getUTCDay(); }
  function aySonu(ym){ return new Date(Date.UTC(+ym.slice(0,4),+ym.slice(5),0)).toISOString().slice(0,10); }
  function ayAd(ym){ return AY[+ym.slice(5)-1]+' '+ym.slice(0,4); }
  function gunYazi(iso){ return H.vTr(iso)+' '+GUN[haftaGunu(iso)]; }

  /* Hafta pazartesi başlar */
  function aralik(donem,bugun,gun){
    if(donem==='gun') return [gun,gun];
    if(donem==='bugun') return [bugun,bugun];
    var pzt=gunEkle(bugun,-((haftaGunu(bugun)+6)%7));
    if(donem==='hafta') return [pzt,gunEkle(pzt,6)];
    if(donem==='gelecekhafta') return [gunEkle(pzt,7),gunEkle(pzt,13)];
    var ym=bugun.slice(0,7);
    if(donem==='gelecekay') ym=gunEkle(aySonu(ym),1).slice(0,7);
    return [ym+'-01',aySonu(ym)];
  }

  /* Seçilen aralıktaki ziyaretler. Planı tam olan ayda yalnız plan; planı olmayan ayda tahmini hedef tarih;
     yarım ayda plan günlerinde plan, kalan günlerde tahmin (o ayın plan satırlarında adı geçen yer için tahmin eklenmez). */
  function liste(R,bas,son,bugun){
    var planli={}, gelecek=[], kacan=[], yapilan=[], plansizAy=[], yarimAy=[], yarimYer={}, gorulen={};
    for(var ym=bas.slice(0,7); ym<=son.slice(0,7); ym=gunEkle(aySonu(ym),1).slice(0,7)){
      if(R.planAylari.indexOf(ym)<0){ plansizAy.push(ym); continue; }
      var P=R.planAyi(ym);
      if(R.yarimAy[ym]){ yarimAy.push(ym); P.rows.forEach(function(r){ if(r.sicil) yarimYer[ym+'|'+r.sicil]=1; }); }
      else planli[ym]=1;
      P.rows.forEach(function(r){
        if(r.d<bas||r.d>son) return;
        var x={d:r.d,sicil:r.sicil,sic:r.sic,ad:r.ad,durum:r.durum,inM:r.inM,tahmin:false};
        if(r.d>=bugun){ gelecek.push(x); if(r.sicil) gorulen[r.sicil]=1; }
        else if(r.durum==='ok'||r.durum==='bsk') yapilan.push(x);
        else { kacan.push(x); if(r.sicil) gorulen[r.sicil]=1; }
      });
    }
    R.satirlar.forEach(function(s){
      if(!s.hedef||s.g==='gec'||s.hedef<bugun||s.hedef<bas||s.hedef>son||planli[s.hedef.slice(0,7)]) return;
      if(yarimAy.indexOf(s.hedef.slice(0,7))>=0&&(R.planGunu(s.hedef)||yarimYer[s.hedef.slice(0,7)+'|'+s.sicil])) return;
      gelecek.push({d:s.hedef,sicil:s.sicil,sic:s.sicil,ad:s.ad,durum:'tahmin',inM:[],tahmin:true}); gorulen[s.sicil]=1;
    });
    /* Programa göre gecikmiş olup bu listede görünmeyenler de unutulmasın */
    var gecikmis=R.satirlar.filter(function(s){ return !gorulen[s.sicil]&&(s.g==='gec'||s.g==='yok'||s.g==='pay'); })
      .map(function(s){ return {d:'',sicil:s.sicil,sic:s.sicil,ad:s.ad,durum:s.g,inM:[],gec:s.gec,hedef:s.hedef,tahmin:false}; });
    function sira(a,b){ return a.d<b.d?-1:a.d>b.d?1:H.trd(a.ad).localeCompare(H.trd(b.ad),'tr'); }
    gelecek.sort(sira); kacan.sort(sira); yapilan.sort(sira);
    return {gelecek:gelecek,kacan:kacan,yapilan:yapilan,gecikmis:gecikmis,plansizAy:plansizAy,yarimAy:yarimAy};
  }

  /* Bir Teksen kaydı için hazırlık maddeleri. gun: ziyaret günü (bilinmiyorsa boş).
     madde: {b:bölüm, tur:özet başlığı (boşsa özete girmez), m:metin, ek:[alt satırlar]} */
  function hazirlik(V,sicil,gun,bugun,ortak){
    var r=ortak.f[sicil]; if(!r) return null;
    var M=[], docs=ortak.d[sicil], link=V.lk.byRec[sicil], v=ortak.v[sicil], s=ortak.s[sicil];
    function ekle(b,tur,m,ek,k){ M.push({b:b,tur:tur||'',m:m,ek:ek||[],k:k||''}); }

    if(!docs||!Object.keys(docs).length) ekle('bilgi','Belge bilgisi alınmamış','Belge bilgisi alınmamış. Teksen’den belge bilgilerini alın.');
    else H.DTYPES.forEach(function(t){
      var e=H.docEval(t[0],docs[t[0]],r.tehlike,bugun), yazi=t[1]+': '+e.msg+(e.last?' (son dosya '+H.vTr(e.last)+')':'');
      if(e.s==='yok'||e.s==='eski') ekle('hazirla',t[1],yazi,[],t[0]);
      else if(e.s==='yak') ekle('yaklasan',t[1]+' (yaklaşıyor)',yazi);
      else if(e.s==='bil') ekle('bilgi',t[1]+' (tarih okunamadı)',yazi);
      /* Bugün güncel olup ziyaret gününe kadar süresi dolacaklar. Aylık sözleşme her ay döndüğü için bu kontrole girmez. */
      if(gun>bugun&&(e.s==='ok'||e.s==='yak')&&t[0]!=='sozlesme_dosya'){
        var z=H.docEval(t[0],docs[t[0]],r.tehlike,gun);
        if(z.s==='eski') ekle('hazirla',t[1],t[1]+': ziyaret gününde yenilenmesi gerekecek',[],t[0]);
      }
    });

    if(s){
      if(!s.egitim) ekle('hazirla','Eğitim',s.persVar?'Teksen’de eğitim kaydı yok':'Teksen’de eğitim kaydı yok (hizmet kaydı da yok)');
      else{
        var sonE='son eğitim '+H.vTr(s.egitim.d);
        if(s.egEski) ekle('hazirla','Eğitim','Eğitim yenilenmeli ('+sonE+')');
        else if(s.egDue&&s.egKalan<=60) ekle('yaklasan','Eğitim (yaklaşıyor)','Eğitim yenileme tarihi '+H.vTr(s.egDue)+' ('+sonE+')');
        else if(!s.egDue) ekle('bilgi','','Eğitim yenileme tarihi hesaplanamadı, tehlike sınıfı yok ('+sonE+')');
        if(s.egitim.eksik>0) ekle('hazirla','Eğitim',s.egitim.eksik+' kişi eğitim almadı ('+sonE+')');
      }
      if(!s.persVar) ekle('bilgi','','Görevlendirme karşılaştırılamadı (hizmet kaydı yok)');
      else if(s.pers.length) ekle('hazirla','Görevlendirme','Görevlendirme eksik',s.pers.map(function(p){ return p.t+': görevli '+p.mev+', gereken '+p.gerekli; }));
      if(s.persVar&&!(parseInt(r.calisan,10)>0)) ekle('bilgi','','Çalışan sayısı bilinmiyor; gerekli görevli sayısı hesaplanamaz');
    }

    if(link){
      var K=(V.kisiler||{})[link.fid+'|'+link.sube]||[], n={eski:0,yok:0,yakin:0,bil:0,ok:0};
      K.forEach(function(k){ n[window.Rapor.kisiVade(k,r.tehlike,bugun).k]++; });
      var bu=' (bu uygulamadaki kişi listesi, '+K.length+' kişi)';
      if(n.eski||n.yok) ekle('hazirla','Kişi eğitimleri',[n.eski?n.eski+' kişide eğitim yenilenmeli':'',n.yok?n.yok+' kişide eğitim kaydı yok':''].filter(Boolean).join(', ')+bu);
      if(n.yakin) ekle('yaklasan','',n.yakin+' kişide eğitim yenilemesi yaklaşıyor'+bu);
      if(n.bil) ekle('bilgi','',n.bil+' kişide tehlike sınıfı bilinmediği için eğitim süresi hesaplanamadı');
    }

    var acik=(ortak.u[sicil]||[]).slice().sort(function(a,b){ return String(T.gunOku(a.termin)||'9').localeCompare(String(T.gunOku(b.termin)||'9')); });
    if(acik.length){
      var gecen=0;
      var satir=acik.map(function(u){
        var t=T.gunOku(u.termin), gec=!!(t&&t<bugun); if(gec) gecen++;
        return [u.tanim||'(tanım yok)',u.onem?'önem: '+u.onem:'',t?'termin '+H.vTr(t)+(gec?', süresi geçmiş':''):'termin yok veya okunamadı',u.gorunmuyor?'son Teksen alımında görünmedi':''].filter(Boolean).join(' · ');
      });
      ekle('yerinde','Açık uygunsuzluk',acik.length+' açık uygunsuzluk'+(gecen?' ('+gecen+' tanesinin süresi geçmiş)':''),satir);
    }

    if(link&&ortak.z){
      var once=ortak.z.filter(function(z){ return !z.silindi&&z.fid===link.fid&&z.sube===link.sube; })
        .sort(function(a,b){ return a.tarih<b.tarih?1:a.tarih>b.tarih?-1:(b.olusma||0)-(a.olusma||0); })[0];
      var kalan=once?window.Ziyaret.kalanlar(once):[];
      if(kalan.length) ekle('yerinde','Önceki ziyaret formundan kalan iş','Önceki ziyaret formundan ('+H.vTr(once.tarih)+') kalan '+kalan.length+' iş',kalan.map(function(x){ return window.Ziyaret.adimAd(x.kod)+(x.not?': '+x.not:''); }));
    }

    if(link&&ortak.k) window.Kontrol.maddeler(ortak.k,link.fid,link.sube,gun,bugun).forEach(function(x){ ekle(x.b,x.tur,x.m); });

    var bilgi=[v&&v.last?'Son Teksen ziyareti '+H.vTr(v.last):'Teksen’de geçmiş ziyaret kaydı yok'];
    if(r.calisan) bilgi.push('çalışan: '+r.calisan);
    var isy=window.UygKapat.yazi(ortak.i[sicil]||{elle:0,kontrol:0});
    if(isy) bilgi.push('uygunsuzluk: '+isy);
    var say={}; BOLUM.forEach(function(b){ say[b[0]]=M.filter(function(x){ return x.b===b[0]; }).length; });
    return {r:r,link:link,maddeler:M,say:say,bilgi:bilgi.join(' · '),zVar:!!ortak.z};
  }

  function hazirVeri(V,bugun){
    var o={f:{},d:{},u:{},i:{},v:{},s:{},z:null}, tum={f:V.data.f,h:V.data.h,u:V.data.u,d:V.data.d};
    V.data.f.forEach(function(r){ o.f[r.sicil]=r; });
    V.data.d.forEach(function(x){ o.d[x.sicil]=x.docs; });
    V.data.u.forEach(function(u){ if(u.state==='acik') (o.u[u.sicil]||(o.u[u.sicil]=[])).push(u); if(u.elle||u.elleKontrol){ var a=o.i[u.sicil]||(o.i[u.sicil]={elle:0,kontrol:0}); if(u.elle) a.elle++; else a.kontrol++; } });
    H.visitStats(tum,bugun).forEach(function(v){ o.v[v.f.sicil]=v; });
    H.staffStats(tum,bugun).forEach(function(s){ o.s[s.f.sicil]=s; });
    try{ o.z=window.Ziyaret.oku().list; }catch(e){ o.z=null; }
    try{ o.k=window.Kontrol.oku().list; }catch(e){ o.k=null; }
    return o;
  }

  /* Listedeki yerlerin ortak hazırlığı: hangi konu kaç yerde */
  function ozet(satirlar,al){
    var m={}, sira=[], gor={};
    satirlar.forEach(function(x){
      if(!x.sicil||gor[x.sicil]) return; gor[x.sicil]=1;
      var h=al(x); if(!h) return;
      var bu={};
      h.maddeler.forEach(function(k){
        if(!k.tur||bu[k.tur]) return; bu[k.tur]=1;
        if(!m[k.tur]){ m[k.tur]={tur:k.tur,b:k.b,yerler:[]}; sira.push(k.tur); }
        m[k.tur].yerler.push(x.ad);
      });
    });
    var b={hazirla:0,yerinde:1,yaklasan:2,bilgi:3};
    return sira.map(function(t){ return m[t]; }).sort(function(a,c){ return (b[a.b]-b[c.b])||(c.yerler.length-a.yerler.length)||a.tur.localeCompare(c.tur,'tr'); });
  }

  /* Bu ay ve gelecek ay ziyaretlerinde eksik veya süresi geçmiş evrak (Uyarılar sayfası için). Kayıt yazmaz. */
  function evrakSayim(V){
    var sonuc={ay:{yer:0,evrak:0},gelecekay:{yer:0,evrak:0},yer:0,evrak:0,donem:'ay'};
    if(!V.data.f.length) return sonuc;
    var bugun=H.today(), R=window.Program.hesapla(V,bugun), ortak=hazirVeri(V,bugun), gor={};
    ['ay','gelecekay'].forEach(function(d){
      var a=aralik(d,bugun,''), L=liste(R,a[0],a[1],bugun), ge={};
      L.gelecek.concat(L.kacan).forEach(function(x){
        if(!x.sicil||ge[x.sicil]) return; ge[x.sicil]=1;
        var h=hazirlik(V,x.sicil,x.d,bugun,ortak); if(!h) return;
        var n=h.maddeler.filter(function(k){ return k.b==='hazirla'&&k.k; }).length; if(!n) return;
        sonuc[d].yer++; sonuc[d].evrak+=n;
        if(!gor[x.sicil]){ gor[x.sicil]=1; sonuc.yer++; sonuc.evrak+=n; }
      });
    });
    sonuc.donem=sonuc.ay.yer?'ay':'gelecekay';
    return sonuc;
  }
  /* Yıl sonu hazırlığı (kayıt yazmaz): 1-31 Aralık: gelecek yılın eğitim ve çalışma planı; 1 Aralık-31 Ocak: biten yılın değerlendirme raporu.
     Uyarı, Teksen verisinde yeni belge görünene kadar durur. Akkurtlar, pasif/arşiv ve Koton (değerlendirme) dışarıda. */
  function yeniYil(V,UI){
    var bugun=H.today(), ay=+bugun.slice(5,7), y=+bugun.slice(0,4);
    var s={egt:{ac:ay===12,yil:y+1,liste:[]},deg:{ac:ay===12||ay===1,yil:ay===12?y:y-1,liste:[]}};
    if(!V||!V.data||!V.data.f||(!s.egt.ac&&!s.deg.ac)) return s;
    var dis=window.Program.disari(V), dm={}, bos={}, birim={};
    V.data.d.forEach(function(x){ dm[x.sicil]=x.docs||null; });
    function yilVar(files,min){ return (files||[]).some(function(f){ var d=H.vDate(f&&f.tarih); return d&&d>=min; }); }
    function koton(sicil){ try{ return !!(window.Koton&&window.Koton.magazalar(V).some(function(m){ return m.sicil===sicil; })); }catch(e){ return false; } }
    V.data.f.forEach(function(r){
      var l=V.lk.byRec[r.sicil]; if(!l||!UI.firma(l.fid)||dis(r)) return;
      var d=dm[r.sicil]; if(!d||!Object.keys(d).length) return; /* belge verisi hiç alınmamış kayıt */
      var k=l.fid+'|'+l.sube, u=birim[k]||(birim[k]={fid:l.fid,sube:l.sube,ad:r.ad,egt:false,cal:false,deg:false,var:{egt:false,cal:false,deg:false}});
      if(s.egt.ac){ var m=(s.egt.yil-1)+'-12-01';
        if(yilVar(d.egitim_plani_dosya,m)) u.var.egt=true; if(yilVar(d.calisma_plani_dosya,m)) u.var.cal=true; }
      if(s.deg.ac&&!koton(r.sicil)){ if(yilVar(d.degerlendirme_plani_dosya,s.deg.yil+'-12-01')) u.var.deg=true; u.degUygun=true; }
      u.egtUygun=true;
    });
    Object.keys(birim).forEach(function(k){ var u=birim[k];
      if(s.egt.ac&&u.egtUygun){ u.egt=!u.var.egt; u.cal=!u.var.cal; if(u.egt||u.cal) s.egt.liste.push(u); }
      if(s.deg.ac&&u.degUygun&&!u.var.deg) s.deg.liste.push(u); });
    ['egt','deg'].forEach(function(t){ s[t].liste.sort(function(a,b){ return String(a.ad).localeCompare(String(b.ad),'tr'); }); });
    return s;
  }
  function donemSec(d){ SEC.donem=d; SEC.gun=''; }

  function durumYazi(V){
    if(!V.data.f.length) return 'Teksen verisi yok';
    var bugun=H.today(), R=window.Program.hesapla(V,bugun), L=liste(R,bugun,bugun,bugun);
    if(L.gelecek.length) return 'bugün '+L.gelecek.length+(L.gelecek.every(function(x){ return x.tahmin; })?' tahmini ziyaret':' planlı yer');
    return L.plansizAy.length?'bu ayın planı bu cihazda yok':L.yarimAy.length&&!R.planGunu(bugun)?'bu ayın planı yarım':'bugün planlı yer yok';
  }

  /* ---- Yazdırma / PDF ----
     gruplar: {gelecek, kacan, gecikmis}; al(satır) hazırlık listesini verir. Aynı yer bir kez yazılır, tarihleri birlikte gösterilir.
     Serbest metinde TC biçimli sayı, telefon ve e-posta gizlenir (rapor.js temiz); adlar ayıklanamaz. */
  function cikti(gruplar,al,bilgi){
    var yerler=[], bul={};
    gruplar.forEach(function(g){ g[1].forEach(function(x){
      var k=x.sicil||x.sic, y=bul[k]; if(!y){ y=bul[k]={x:x,tum:[],zaman:[]}; yerler.push(y); }
      y.tum.push(x);
      var z=(x.d?H.vTr(x.d):'Tarihsiz')+' · '+g[0](x); if(y.zaman.indexOf(z)<0) y.zaman.push(z);
    }); });
    var bad={}; BOLUM.forEach(function(b){ bad[b[0]]=b[1]; });
    function t(s){ return window.Rapor.temiz(s,false); }
    var ozetSatir=[], parcalar=yerler.map(function(y,i){
      /* Her ziyaret gününün listesi ayrıdır (ör. o güne kadar süresi dolacak belge): maddeler tekrarsız birleştirilir */
      var h=null, satir=[], gor={};
      y.tum.forEach(function(x){ var g=al(x); if(!g) return; if(!h) h={bilgi:g.bilgi,maddeler:[]};
        g.maddeler.forEach(function(k){ var a=k.b+'|'+k.m+'|'+k.ek.join('|'); if(!gor[a]){ gor[a]=1; h.maddeler.push(k); } }); });
      ozetSatir.push([String(i+1),y.x.ad,y.zaman.join('; ')]);
      if(h){
        satir.push(['Bilgi',t(h.bilgi)]);
        BOLUM.forEach(function(b){ h.maddeler.filter(function(k){ return k.b===b[0]; }).forEach(function(k){
          satir.push([bad[b[0]],t(k.m)]); k.ek.forEach(function(e){ satir.push(['','– '+t(e)]); });
        }); });
        if(!h.maddeler.length) satir.push(['','Kayıtlara göre eksik görünmüyor. Bu, yerinde kontrol gerekmediği anlamına gelmez.']);
      }
      return {ad:(i+1)+'. '+y.x.ad,bolumler:[{id:'is',ad:y.zaman.join('; '),kisa:'Özet',sutunlar:[{ad:'Bölüm',gen:24},{ad:'Yapılacak veya bakılacak',gen:100}],satirlar:satir,bos:'Hazırlık listesi çıkarılamadı (Teksen verisinde bulunamadı).'}]};
    });
    return {baslik:bilgi.baslik,dosyaAdi:bilgi.dosyaAdi,notlar:bilgi.notlar,yeniSayfa:false,parcalar:parcalar,
      bolumler:[{id:'liste',ad:'Gidilecek yerler',kisa:'Yerler',sutunlar:[{ad:'No',gen:6},{ad:'Firma / şube',gen:70},{ad:'Tarih ve durum',gen:48}],satirlar:ozetSatir,bos:'Yer yok.'}]};
  }

  /* ---- Ekran ---- */
  function sayfa(UI){
    var E=UI.E, V=UI.veri(), ana=document.getElementById('ana'), bugun=H.today();
    UI.sayfa('Ziyaret takvimi','Gideceğiniz yerler ve her biri için hazırlık listesi. Bu sayfa kayıt değiştirmez.',[['Program','#prog']]);
    var R=window.Program.hesapla(V,bugun), ortak=hazirVeri(V,bugun), bellek={}, R0pt=R.planT;
    var son=V.data.meta.filter(function(m){ return m.k==='son'; })[0], t=son&&son.t?new Date(son.t):null;
    ana.appendChild(E('p','bilgi'+(son&&son.R&&son.R.kismi?' uyari':''),!V.data.f.length?'Bu tarayıcıda kayıtlı Teksen verisi yok. Önce Teksen sayfasından veriyi alın (Teksen sekmesi).':
      (t&&!isNaN(t)?'Teksen verisi en son '+t.toLocaleString('tr-TR')+' tarihinde alındı; eksikler bu veriye göredir.':'Teksen verisinin alınma tarihi bilinmiyor.')+(R0pt?' Aylık plan: '+new Date(R0pt).toLocaleString('tr-TR')+'.':'')+(son&&son.R&&son.R.kismi?' Kısmi alma — '+son.R.kismi+'. Diğer bilgiler daha eski olabilir.':'')));
    if(!ortak.k) ana.appendChild(E('p','bilgi uyari','Kontrol takvimi kayıtları okunamadı; kontrol ve ölçüm tarihleri listede yok.'));
    if(!ortak.z) ana.appendChild(E('p','bilgi uyari','Ziyaret formu kayıtları okunamadı; önceki formdan kalan işler listede yok.'));
    function al(x){ var k=x.sicil+'|'+x.d; if(!(k in bellek)) bellek[k]=x.sicil?hazirlik(V,x.sicil,x.d,bugun,ortak):null; return bellek[k]; }
    /* ---- Evrak hazırlığı: eksik veya süresi geçmiş belgeler. Uyarı, belge Teksen'e yüklenip veri yeniden alınana kadar durur. ---- */
    function evrakVar(h){ return h?h.maddeler.filter(function(k){ return k.b==='hazirla'&&k.k; }):[]; }
    function kotonMu(sicil){ try{ return !!(window.Koton&&window.Koton.magazalar(V).some(function(m){ return m.sicil===sicil; })); }catch(e){ return false; } }
    function istekler(x,h){
      if(!h||!h.link||!window.Yillik||!UI.firma(h.link.fid)) return [];
      var yil=(x.d||bugun).slice(0,4), out=[], gor={};
      evrakVar(h).forEach(function(k){ var tur=PLANTUR[k.k]; if(!tur||gor[tur]) return; if(tur==='deg'&&kotonMu(x.sicil)) return; gor[tur]=1; out.push({fid:h.link.fid,sube:h.link.sube,tur:tur,yil:yil,ad:x.ad}); });
      return out;
    }
    function gitLink(k,h,x){
      if(!h||!h.link||!window.Akis) return null;
      var F=UI.firma(h.link.fid); if(!F) return null;
      var t; try{ t=window.Akis.hedef(UI,F,h.link.sube,h.r,k.k); }catch(e){ t=null; }
      if(!t||!t.href) return null;
      var a=E('a','haz-git',t.yazi+' ›'); a.href=t.href; if(t.once) a.addEventListener('click',function(){ try{ t.once(); }catch(e){} }); return a;
    }
    function fmSec(yer){
      var d=E('div','haz-fm'); 
      FMT.forEach(function(x){ var l=E('label','secim'), c=document.createElement('input'); c.type='checkbox'; c.checked=!!SEC.fm[x[0]]; c.addEventListener('change',function(){ SEC.fm[x[0]]=c.checked; }); l.appendChild(c); l.appendChild(E('span',null,' '+x[1]+' ')); d.appendChild(l); });
      yer.appendChild(d);
    }
    async function topluYap(req,btn,durum,ad){
      var fm=FMT.map(function(x){ return x[0]; }).filter(function(k){ return SEC.fm[k]; });
      function st(m,h){ durum.textContent=m||''; durum.className='durum'+(h?' hata':''); }
      if(!req.length){ st('Otomatik hazırlanabilen yıllık plan yok.',true); return; }
      if(!fm.length){ st('En az bir dosya biçimi seçin.',true); return; }
      var bos=req.filter(function(q){ return q.tur==='deg'&&!window.Yillik.degHazirMi(UI,q.fid,q.sube,q.yil); }).length;
      if(bos&&!confirm(bos+' yerin değerlendirme raporu henüz hazırlanmadı; bunlar boş taslak olarak çıkacak. Devam edilsin mi?')) return;
      btn.disabled=true;
      try{
        var r=await window.Yillik.toplu(UI,req,fm,st);
        if(r.blob){ window.Rapor.indir(r.blob,window.Yillik.guv(ad)+'.zip'); st(r.n+' dosya hazırlandı ve indirildi.'+(r.hata.length?' Hazırlanamayan '+r.hata.length+': '+r.hata.join(' | '):''),!!r.hata.length); }
        else st('Hazırlanamadı: '+r.hata.join(' | '),true);
      }catch(e){ st('Hazırlanamadı: '+(e&&e.message||e),true); }
      btn.disabled=false;
    }

    var uy=window.Program.sonHaftaUyarisi(R,bugun); if(uy&&V.data.f.length) ana.appendChild(E('p','bilgi uyari son-hafta',uy));
    var cipler=E('div','cipler'); cipler.setAttribute('role','group'); cipler.setAttribute('aria-label','Dönem'); ana.appendChild(cipler);
    var fm=E('div','bilgi form'), lb=E('label'); lb.appendChild(E('span',null,'Ara')); var q=E('input'); q.type='search'; q.value=SEC.ara; q.placeholder='Firma veya şube adı'; lb.appendChild(q); fm.appendChild(lb); ana.appendChild(fm);
    var yer=E('div'); ana.appendChild(yer);
    var nd=E('details','ana-diger'); nd.appendChild(E('summary',null,'Bu sayfa nasıl çalışır')); ana.appendChild(nd);
    nd.appendChild(E('p','not','Planı alınmış ayda günler Teksen aylık planındandır. Planı olmayan ayda (yarım ayda plan dışı günlerde) tarih tahminidir: son hizmet kaydı + ziyaret sıklığı; tarihi hesaplanamayan yerler bu listelerde görünmez, Teksen alanında durur.'));
    nd.appendChild(E('p','not','Hazırlık listesi uygulamadaki kayıtlardan çıkar; Teksen’e girilip henüz alınmamış bilgiler görünmez. Eğitim, risk değerlendirmesi, acil durum planı, tatbikat, destek elemanı, ilkyardımcı ve çalışan temsilcisi sayıları 19.12.2026’da mevzuattan doğrulandı; diğer süreler doğrulanmadı. Akkurtlar bu sayfada yoktur.'));

    function uyan(x){ var a=H.trd(SEC.ara.trim()); return !a||H.trd(x.ad).indexOf(a)>=0; }

    function rozet(x){
      if(x.durum==='tahmin') return ['Tahmini','e-kontrol'];
      if(x.durum==='ok') return ['Bu güne kayıt var','e-uygun'];
      if(x.durum==='bsk') return ['Bu ay başka günde kayıt var','e-kontrol'];
      if(x.durum==='bek') return ['Planlı','e-yak'];
      if(x.durum==='es') return ['Teksen verisinde yok',''];
      if(x.durum==='yok') return [x.d?'Planlandı, kaydı yok':'Hiç ziyaret kaydı yok','e-eksik'];
      if(x.durum==='gec') return [x.gec+' gün gecikmiş','e-eksik'];
      return ['Zamanı gelmiş','e-yak'];
    }
    function kart(x,onek){
      var anahtar=onek+'|'+x.d+'|'+x.sic, d=E('details','haz-yer'), s=E('summary'), rz=rozet(x), h=al(x);
      d.setAttribute('data-yer',x.sic);
      var ad=E('span','haz-ad'); ad.appendChild(E('b',null,x.ad));
      var sy=[];
      if(h) BOLUM.forEach(function(b){ if(h.say[b[0]]) sy.push({hazirla:'hazırlanacak',yerinde:'yerinde bakılacak',yaklasan:'yaklaşan',bilgi:'bilgisi eksik'}[b[0]]+': '+h.say[b[0]]); });
      var alt=[x.d&&onek==='kacan'?gunYazi(x.d):'',x.hedef&&!x.d?'Hedef tarih '+H.vTr(x.hedef):'',h?(sy.join(' · ')||'Kayıtlara göre eksik görünmüyor'):'Hazırlık listesi çıkarılamadı'];
      alt.filter(Boolean).forEach(function(y){ ad.appendChild(E('small',null,y)); });
      s.appendChild(ad); s.appendChild(E('span','rozet'+(rz[1]?' '+rz[1]:''),rz[0])); var ev=evrakVar(h); if(ev.length) s.appendChild(E('span','rozet e-eksik haz-evrak','Evrak: '+ev.length+' eksik')); d.appendChild(s);
      var ic=E('div','haz-ic'); d.appendChild(ic); var cizildi=false;
      function ciz(){
        if(cizildi) return; cizildi=true;
        if(x.inM&&x.inM.length&&x.durum==='bsk') ic.appendChild(E('p','not','Bu aydaki kayıt: '+x.inM.map(H.vTr).join(', ')));
        if(!h){ ic.appendChild(E('p','not','Bu plan satırının SGK sicil numarası alınan Teksen verisinde bulunamadı. Teksen verisini yeniden alın.')); return; }
        ic.appendChild(E('p','not',h.bilgi));
        BOLUM.forEach(function(b){
          var L=h.maddeler.filter(function(k){ return k.b===b[0]; }); if(!L.length) return;
          ic.appendChild(E('h4',null,b[1])); var ul=E('ul');
          L.forEach(function(k){ var li=E('li',null,k.m); if(k.k){ var gl=gitLink(k,h,x); if(gl){ li.appendChild(document.createTextNode(' ')); li.appendChild(gl); } } if(k.ek.length){ var a=E('ul'); k.ek.forEach(function(y){ a.appendChild(E('li',null,y)); }); li.appendChild(a); } ul.appendChild(li); });
          ic.appendChild(ul);
        });
        if(!h.maddeler.length) ic.appendChild(E('p',null,'Kayıtlara göre eksik görünmüyor. Bu, yerinde kontrol gerekmediği anlamına gelmez.'));
        if(h.link){
          var is_=E('div','haz-bag');
          var a1=E('a',null,'Şube panosu ›'); a1.href=UI.panoAdres(h.link.fid,h.link.sube); is_.appendChild(a1);
          var a2=E('a',null,'Ziyaret formu ›'); a2.href='#ziyaret/'+encodeURIComponent(h.link.fid)+'/'+encodeURIComponent(h.link.sube); is_.appendChild(a2);
          ic.appendChild(is_);
          var rq=istekler(x,h);
          if(rq.length){
            var yb=E('div','bilgi haz-toplu'); yb.appendChild(E('p','not','Bu yerin eksik yıllık planları ('+rq.map(function(q){ return window.Yillik.TUR[q.tur].ad.toLowerCase()+' '+q.yil; }).join(', ')+') bu cihazda hazırlanıp indirilir.'));
            fmSec(yb); var bt1=E('button','dugme ana','Bu yerin eksik planlarını hazırla'); bt1.type='button'; var du1=E('p','durum'); du1.setAttribute('role','status');
            bt1.addEventListener('click',function(){ topluYap(rq,bt1,du1,'Hazırlık '+x.ad+' '+(x.d||bugun)); });
            yb.appendChild(bt1); yb.appendChild(du1); ic.appendChild(yb);
          }
        }
      }
      d.open=!!SEC.acik[anahtar]; if(d.open) ciz();
      d.addEventListener('toggle',function(){ if(d.open){ SEC.acik[anahtar]=true; ciz(); } else delete SEC.acik[anahtar]; });
      return d;
    }
    function grup(baslik,L,onek,acik){
      if(!L.length) return;
      var d=E('details','prog-grup'); d.setAttribute('data-grup',onek); d.appendChild(E('summary',null,baslik+' ('+L.length+')'));
      var ic=E('div','haz-liste'); d.appendChild(ic); var cizildi=false;
      function ciz(){ if(cizildi) return; cizildi=true; L.forEach(function(x){ ic.appendChild(kart(x,onek)); }); }
      d.open=acik||!!SEC.ara.trim()||!!SEC.acik['grup|'+onek]; if(d.open) ciz();
      d.addEventListener('toggle',function(){ if(d.open){ ciz(); if(!acik&&!SEC.ara.trim()) SEC.acik['grup|'+onek]=true; } else delete SEC.acik['grup|'+onek]; });
      yer.appendChild(d);
    }

    function ciz(){
      cipler.textContent='';
      var secenek=DONEM.slice(); if(SEC.donem==='gun') secenek.push(['gun',H.vTr(SEC.gun)]);
      secenek.forEach(function(x){
        var b=E('button','cip',x[1]); b.type='button'; b.setAttribute('data-donem',x[0]); b.setAttribute('aria-pressed',SEC.donem===x[0]?'true':'false');
        b.addEventListener('click',function(){ SEC.donem=x[0]; ciz(); var y=cipler.querySelector('[aria-pressed=true]'); if(y) y.focus(); }); cipler.appendChild(b);
      });
      yer.textContent='';
      var a=aralik(SEC.donem,bugun,SEC.gun), L=liste(R,a[0],a[1],bugun);
      var gelecek=L.gelecek.filter(uyan), kacan=L.kacan.filter(uyan), yapilan=L.yapilan.filter(uyan), gecikmis=L.gecikmis.filter(uyan);
      yer.appendChild(E('h2',null,a[0]===a[1]?gunYazi(a[0]):H.vTr(a[0])+' – '+H.vTr(a[1])));
      if(L.plansizAy.length&&V.data.f.length) yer.appendChild(E('p','bilgi uyari',L.plansizAy.map(ayAd).join(' ve ')+' planı alınmamış; tarihler tahmini. Teksen sayfasından “Aylık ziyaret planını al”.'));
      if(L.yarimAy.length) yer.appendChild(E('p','bilgi uyari',L.yarimAy.map(ayAd).join(' ve ')+' planı yarım alınmış; plan dışı günler tahmini. Teksen sayfasından planı yeniden alın.'));
      var say=E('p','not'); say.setAttribute('role','status'); say.textContent=gelecek.length+' ziyaret'+(kacan.length?' · '+kacan.length+' planlanan ziyaretin kaydı yok':'')+(yapilan.length?' · '+yapilan.length+' tanesinin kaydı var':''); if(gelecek.length||kacan.length||yapilan.length) yer.appendChild(say);

      var hazirlanacak=gelecek.concat(kacan), O=ozet(hazirlanacak,al);
      (function yilSonuKutu(){
        var Y; try{ Y=yeniYil(V,UI); }catch(e){ return; }
        [['egt','Yeni yıl planları ('+(Y.egt.yil)+')','eğitim ve çalışma planı',['egt','cal']],['deg','Yıllık değerlendirme raporları ('+(Y.deg.yil)+')','biten yılın raporu',['deg']]].forEach(function(t){
          var o=Y[t[0]]; if(!o.ac||!o.liste.length) return;
          var kt=E('div','bilgi uyari haz-evrak-kutu'); kt.setAttribute('role','status');
          kt.appendChild(E('p',null,t[1]+': '+o.liste.length+' şubede '+t[2]+' eksik.'));
          kt.title='Teksen verisinde yeni tarihli belge görününce uyarı kalkar; belgeyi bu cihazda hazırlamak uyarıyı kaldırmaz.';
          var dd=E('details','haz-evrak-liste'); dd.appendChild(E('summary',null,'Hangi şubeler ('+o.liste.length+')'));
          var ul=E('ul'), reqs=[];
          o.liste.forEach(function(u){
            var eks=[]; t[3].forEach(function(tur){ if(tur==='deg'||u[tur]){ reqs.push({fid:u.fid,sube:u.sube,tur:tur,yil:String(o.yil),ad:u.ad}); eks.push(tur==='egt'?'eğitim':(tur==='cal'?'çalışma':'rapor')); } });
            var li=E('li',null,u.ad+' · '+eks.join(' + ')+' '); var g=E('a','haz-git','Hazırla ›'); g.href='#yillik/'+(t[0]==='deg'?'deg':(u.egt?'egt':'cal'))+'/'+encodeURIComponent(u.fid)+'/'+encodeURIComponent(u.sube||'~'); li.appendChild(g); ul.appendChild(li); });
          dd.appendChild(ul); kt.appendChild(dd);
          var hb=E('div','haz-toplu'); fmSec(hb); var tb=E('button','dugme ana','Toplu hazırla (ZIP)'); tb.type='button'; var td=E('p','durum'); td.setAttribute('role','status');
          tb.addEventListener('click',function(){ topluYap(reqs,tb,td,t[1]); });
          hb.appendChild(tb); hb.appendChild(td); kt.appendChild(hb); yer.appendChild(kt);
        });
      })();
      (function evrakKutu(){
        var yerlerE=[], gor={}, toplam=0, reqs=[];
        hazirlanacak.forEach(function(x){ if(!x.sicil||gor[x.sicil]) return; gor[x.sicil]=1; var h=al(x), ev=evrakVar(h); if(!ev.length) return; toplam+=ev.length; yerlerE.push({x:x,h:h,ev:ev}); istekler(x,h).forEach(function(q){ reqs.push(q); }); });
        if(!yerlerE.length) return;
        var kt=E('div','bilgi uyari haz-evrak-kutu'); kt.setAttribute('role','status');
        kt.appendChild(E('p',null,'Ziyaretten önce hazırlanacak evrak var: '+yerlerE.length+' yerde '+toplam+' evrak eksik veya süresi geçmiş.'));
        kt.title='Bu uyarı, evrak Teksen’e yüklenip Teksen verisi yeniden alınana kadar durur; evrağı bu cihazda hazırlamak uyarıyı kaldırmaz.';
        var dd=E('details','haz-evrak-liste'); dd.appendChild(E('summary',null,'Hangi yerde hangi evrak ('+yerlerE.length+' yer)'));
        yerlerE.forEach(function(y){
          dd.appendChild(E('h4',null,y.x.ad+(y.x.d?' · '+H.vTr(y.x.d):'')));
          var ul=E('ul'); y.ev.forEach(function(k){ var li=E('li',null,k.m+' '); var g=gitLink(k,y.h,y.x); if(g) li.appendChild(g); ul.appendChild(li); }); dd.appendChild(ul);
        });
        kt.appendChild(dd);
        if(reqs.length){
          var hb=E('div','haz-toplu'); hb.appendChild(E('p','not','Otomatik hazırlanabilenler: yıllık eğitim planı, yıllık çalışma planı ve yıllık değerlendirme raporu ('+reqs.length+' dosya türü, '+reqs.map(function(q){ return q.ad; }).filter(function(v,i,a){ return a.indexOf(v)===i; }).length+' yer). Diğer evraklar için yukarıdaki bağlantılar ilgili sayfayı açar.'));
          fmSec(hb); var tb=E('button','dugme ana','Yıllık planları toplu hazırla (ZIP)'); tb.type='button'; var td=E('p','durum'); td.setAttribute('role','status');
          tb.addEventListener('click',function(){ topluYap(reqs,tb,td,'Ziyaret öncesi hazırlık '+a[0]+(a[1]!==a[0]?' '+a[1]:'')); });
          hb.appendChild(tb); hb.appendChild(td); kt.appendChild(hb);
        }
        yer.appendChild(kt);
      })();
      if(hazirlanacak.length){
        var ck=E('div','bilgi cikti');
        var gl=E('label','secim kutucuk'), gc=E('input'); gc.type='checkbox'; gc.checked=!!SEC.gecikmisEkle; gl.appendChild(gc); gl.appendChild(document.createTextNode(' PDF’e gecikmiş yerleri de ekle ('+gecikmis.length+')'));
        if(gecikmis.length) ck.appendChild(gl);
        var pb=E('button','dugme ana','Hazırlık listesini yazdır / PDF'); pb.type='button'; pb.id='haz-pdf'; ck.appendChild(pb);
        var ib=E('button','dugme ana','Hazırlık listesini PDF indir'); ib.type='button'; ib.id='haz-pdfindir'; ck.appendChild(document.createTextNode(' ')); ck.appendChild(ib);
        var idurum=E('p','durum'); idurum.setAttribute('role','status'); ck.appendChild(idurum);
        var calisiyor=false;
        function pbDurum(){ pb.disabled=!(hazirlanacak.length+(gc.checked?gecikmis.length:0)); ib.disabled=pb.disabled||calisiyor; }
        gc.addEventListener('change',function(){ SEC.gecikmisEkle=gc.checked; pbDurum(); }); pbDurum();
        function belge(){
          var G=[[function(x){ return rozet(x)[0]; },gelecek],[function(x){ return rozet(x)[0]; },kacan]];
          if(gc.checked) G.push([function(x){ return rozet(x)[0]; },gecikmis]);
          var aralikYazi=a[0]===a[1]?H.vTr(a[0]):H.vTr(a[0])+' – '+H.vTr(a[1]);
          var notlar=['Dönem: '+aralikYazi+(SEC.ara.trim()?' · arama: '+window.Rapor.temiz(SEC.ara.trim(),false):'')+' · hazırlandığı gün: '+H.vTr(bugun),
            t&&!isNaN(t)?'Teksen verisi en son '+t.toLocaleString('tr-TR')+' tarihinde alındı.'+(son&&son.R&&son.R.kismi?' Kısmi alma — '+son.R.kismi+'.':''):'Teksen verisinin alınma tarihi bilinmiyor.'];
          if(L.plansizAy.length) notlar.push(L.plansizAy.map(ayAd).join(' ve ')+' planı bu cihazda yok; bu ayın tarihleri tahminidir.');
          if(L.yarimAy.length) notlar.push(L.yarimAy.map(ayAd).join(' ve ')+' planı yarım; plan dışı günler tahminidir.');
          if(!ortak.k) notlar.push('Kontrol takvimi kayıtları okunamadı; kontrol ve ölçüm tarihleri listede yok.');
          if(!ortak.z) notlar.push('Ziyaret formu kayıtları okunamadı; önceki formdan kalan işler listede yok.');
          notlar.push('Uygunsuzluk metinleri ve ziyaret notları yazıldığı gibidir; kişisel bilgi içerebilir. Eğitim, risk değerlendirmesi, acil durum planı, tatbikat ve görevlendirme sayıları mevzuattan doğrulandı (19.12.2026); diğer süreler doğrulanmadı. Akkurtlar listede yoktur.');
          return cikti(G,al,{baslik:'Ziyaret hazırlık listesi',dosyaAdi:'ziyaret-hazirlik-'+a[0]+(a[1]!==a[0]?'-'+a[1]:''),notlar:notlar});
        }
        function ihata(e){ idurum.className='durum hata'; idurum.textContent='Çıktı hazırlanamadı: '+(e&&e.message||e); }
        pb.addEventListener('click',function(){ idurum.className='durum'; idurum.textContent=''; try{ window.Rapor.yazdir(belge()); }catch(e){ ihata(e); } });
        ib.addEventListener('click',function(){
          calisiyor=true; pbDurum(); idurum.className='durum'; idurum.textContent='PDF hazırlanıyor…';
          function bitti(){ calisiyor=false; pbDurum(); }
          setTimeout(function(){
            var R; try{ R=belge(); }catch(e){ bitti(); ihata(e); return; }
            window.PdfIndir.pdf(R).then(function(blob){ bitti(); window.Rapor.indir(blob,R.dosyaAdi+'.pdf'); idurum.textContent='İndirme başlatıldı: '+R.dosyaAdi+'.pdf'; },function(e){ bitti(); ihata(e); });
          },30);
        });
        yer.appendChild(ck);
      }
      if(O.length){
        var od=E('details','prog-grup haz-ozet'); od.appendChild(E('summary',null,'Bu dönem için ortak hazırlık ('+O.length+' konu)'));
        od.open=!!SEC.acik.ozet; od.addEventListener('toggle',function(){ if(od.open) SEC.acik.ozet=true; else delete SEC.acik.ozet; });
        var oi=E('div','haz-liste');
        BOLUM.forEach(function(b){
          var K=O.filter(function(k){ return k.b===b[0]; }); if(!K.length) return;
          oi.appendChild(E('h4',null,b[1]));
          K.forEach(function(k){ var d=E('details','haz-konu'); d.setAttribute('data-konu',k.tur); d.appendChild(E('summary',null,k.tur+': '+k.yerler.length+' yer')); var ul=E('ul'); k.yerler.forEach(function(y){ ul.appendChild(E('li',null,y)); }); d.appendChild(ul); oi.appendChild(d); });
        });
        od.appendChild(oi); yer.appendChild(od);
      }

      if(!gelecek.length){
        var bos=E('div','bilgi'); bos.appendChild(E('p',null,SEC.ara.trim()?'Bu aramaya uyan ziyaret yok.':a[1]<bugun?'Bu dönem geçmişte kaldı.':(a[0]===a[1]&&[0,6].indexOf(new Date(a[0]+'T12:00:00').getDay())>=0?'Bu gün hafta sonu; ziyaret yok.':'Bu dönemde bugünden sonrası için ziyaret görünmüyor.')));
        if(!SEC.ara.trim()&&V.data.f.length){
          var sonraki=liste(R,gunEkle(a[1]>bugun?a[1]:bugun,1),gunEkle(bugun,62),bugun).gelecek[0];
          if(sonraki){ var b=E('button','dugme ana','Sıradaki ziyaret gününü göster: '+gunYazi(sonraki.d)); b.type='button'; b.addEventListener('click',function(){ SEC.donem='gun'; SEC.gun=sonraki.d; ciz(); }); bos.appendChild(b); }
        }
        yer.appendChild(bos);
      }
      var gunler=[]; gelecek.forEach(function(x){ if(gunler.indexOf(x.d)<0) gunler.push(x.d); });
      gunler.forEach(function(g,i){
        var X=gelecek.filter(function(x){ return x.d===g; });
        /* Uzun dönemde yalnız ilk iki gün açık başlar */
        grup((g===bugun?'Bugün · ':g===gunEkle(bugun,1)?'Yarın · ':'')+gunYazi(g),X,'gun-'+g,i<2);
      });
      grup('Planlanmış, günü geçmiş, kaydı yok',kacan,'kacan',false);
      grup('Gecikmiş veya zamanı gelmiş, yukarıda olmayanlar (bugünkü duruma göre)',gecikmis,'gecikmis',false);
      grup('Günü geçmiş, kaydı olanlar',yapilan,'yapilan',false);
      var P={akkurt:0,pasif:0}; R.planAylari.filter(function(m){ return m>=a[0].slice(0,7)&&m<=a[1].slice(0,7); }).forEach(function(m){ var at=R.planAyi(m).atlanan; P.akkurt+=at.akkurt; P.pasif+=at.pasif; });
      if(P.akkurt||P.pasif) yer.appendChild(E('p','not','Bu ay planında listeye alınmayan satırlar — '+[P.akkurt?'Akkurtlar: '+P.akkurt:'',P.pasif?'pasif veya arşiv: '+P.pasif:''].filter(Boolean).join(' · ')+'.'));
    }
    q.addEventListener('input',function(){ SEC.ara=q.value; ciz(); });
    ciz();
  }

  return {sayfa:sayfa,yeniYil:yeniYil,evrakSayim:evrakSayim,donemSec:donemSec,cikti:cikti,durumYazi:durumYazi,aralik:aralik,liste:liste,hazirlik:hazirlik,hazirVeri:hazirVeri};
})();
