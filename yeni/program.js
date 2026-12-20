/* Ziyaret programı: sıradaki ziyaretler ve Teksen aylık planı karşılaştırması. Hiçbir kaydı YAZMAZ, DEĞİŞTİRMEZ, SİLMEZ.
   "Gecikmiş" ve "hiç ziyaret yok" kuralı hesap.js (Bugün) ile aynıdır. Plan karşılaştırması eski uygulamadaki plCalc ile aynı kuraldır.
   Akkurtlar programa girmez. */
window.Program=(function(){
  var H=window.Hesap, T=window.Teksen;
  var AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  /* [kod, başlık, rozet rengi, açık başlasın mı] */
  var GRUP=[['gec','Gecikenler','e-eksik',true],['pay','Zamanı gelmiş (7 günlük pay içinde)','e-yak',true],['yedi','Önümüzdeki 7 gün (bugün dahil)','e-yak',true],
    ['buay','Bu ayın kalanı','e-kontrol',false],['gelecek','Gelecek ay','e-kontrol',false],['sonra','Daha sonra','e-uygun',false],
    ['yok','Hiç ziyaret kaydı yok','e-eksik',false],['bil','Hesaplanamayanlar (ziyaret sıklığı bilinmiyor)','',false]];
  /* Eski uygulamadaki plan durumları */
  var PLAN_DURUM=[['yok','Kaydı yok (tarihi geçmiş)','e-eksik',true],['bek','Bekleyen (bugün ve sonrası)','e-yak',true],['bsk','Planlanan günde değil, ay içinde başka günde kaydı var','e-kontrol',false],['es','Teksen verisinde bulunamayan sicil','',false],['ok','Planlanan günde kaydı olanlar','e-uygun',false]];
  var SEC={ara:'',ay:'',acik:{}}, ADIM=50;

  function akkurt(ad){ return /AKKURT/i.test(ad||''); }
  function nSic(s){ return String(s==null?'':s).replace(/\s+/g,''); }
  /* Eski uygulamadaki (ve hesap.js'deki) tarih okuma kuralının kopyası */
  function vDate(s){ s=String(s==null?'':s).trim(); var m=s.match(/^(\d{4})-(\d{2})-(\d{2})/); if(m) return m[1]+'-'+m[2]+'-'+m[3]; m=s.match(/^(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})/); if(m) return m[3]+'-'+('0'+m[2]).slice(-2)+'-'+('0'+m[1]).slice(-2); return ''; }
  function gunEkle(iso,n){ return new Date(Date.UTC(+iso.slice(0,4),+iso.slice(5,7)-1,+iso.slice(8,10)+n)).toISOString().slice(0,10); }
  function sonrakiAy(ym){ var y=+ym.slice(0,4), m=+ym.slice(5,7)+1; if(m>12){ m=1; y++; } return y+'-'+('0'+m).slice(-2); }
  function ayAd(ym){ return (AY[+ym.slice(5)-1]||ym.slice(5))+' '+ym.slice(0,4); }
  function recAd(r){ return H.yerAd(r); }

  function planOku(metas){
    var gunler={}, adlar={}, t=0;
    (metas||[]).forEach(function(m){ if(!m||!m.k) return; if(String(m.k).indexOf('plan:')===0){ gunler[m.date]=m.sicil||[]; if(m.t>t) t=m.t; } else if(m.k==='plannames') adlar=m.n||{}; });
    return {gunler:gunler,adlar:adlar,t:t};
  }

  /* Hangi Teksen kaydı programa girmez: 'akkurt', 'pasif' veya '' (karne.js ile aynı kural) */
  function disarida(V){
    var bizim=T.akkurtSiciller(V.firmalar,{firms:V.data.f,meta:V.data.meta}), fM={};
    V.firmalar.forEach(function(F){ fM[F.id]=F; });
    function kayit(r){
      var l=V.lk.byRec[r.sicil], F=l?fM[l.fid]:null;
      if(akkurt(r.ad)||akkurt(r.sube)||bizim(r.sicil)||(F&&akkurt(F.name))||(l&&akkurt(l.sube))) return 'akkurt';
      /* Aynı şubedeki başka bir kayıt Akkurtlar'a aitse şubenin tamamı dışarıda kalır */
      if(l&&(V.lk.byUnit[l.fid+'|'+l.sube]||[]).some(function(x){ return akkurt(x.ad)||akkurt(x.sube)||bizim(x.sicil); })) return 'akkurt';
      if(F&&(F.pasif||F.arsiv||(l.sube&&F.sbp&&F.sbp[l.sube]))) return 'pasif';
      return '';
    }
    /* Teksen'de kaydı olmayan plan satırı: SGK no hangi firma/şubede yazılıysa ona göre */
    function kayitsiz(sic){
      var k=String(sic).replace(/\D/g,''), sonuc='';
      if(k.length<5) return '';
      function ayni(x){ return String((x&&x.sgk)||'').replace(/\D/g,'')===k; }
      V.firmalar.forEach(function(F){
        var yerler=[]; if(ayni(F.info)) yerler.push('');
        Object.keys(F.sbi||{}).forEach(function(n){ if(ayni(F.sbi[n])) yerler.push(n); });
        yerler.forEach(function(s){
          if(akkurt(F.name)||akkurt(s)) sonuc='akkurt';
          else if(!sonuc&&(F.pasif||F.arsiv||(s&&F.sbp&&F.sbp[s]))) sonuc='pasif';
        });
      });
      return sonuc;
    }
    return {kayit:kayit,bizim:bizim,kayitsiz:kayitsiz};
  }

  function hesapla(V,bugun){
    var D=disarida(V), P=planOku(V.data.meta), ayrilan={}, fM={}, hM={};
    V.data.f.forEach(function(r){ fM[nSic(r.sicil)]=r; });
    V.data.h.forEach(function(h){ var d=vDate(h.tarih||(h.veri&&h.veri.hizmet_tarihi)); if(!d) return; var k=nSic(h.sicil); (hM[k]||(hM[k]=[])).push(d); });

    /* ---- Sıradaki ziyaretler ---- */
    var planli={};
    Object.keys(P.gunler).sort().forEach(function(d){ if(d>=bugun) P.gunler[d].forEach(function(s){ if(!planli[nSic(s)]) planli[nSic(s)]=d; }); });
    var yedi=gunEkle(bugun,6), buAy=bugun.slice(0,7), gelecek=sonrakiAy(buAy), pasif=0, satirlar=[];
    H.visitStats({f:V.data.f,h:V.data.h},bugun).forEach(function(v){
      var neden=D.kayit(v.f);
      if(neden){ if(neden==='pasif') pasif++; return; }
      var hedef=v.last&&v.per?gunEkle(v.last,v.per):'', g;
      if(v.state==='gec') g='gec';
      else if(v.state==='yok') g='yok';
      else if(v.state==='bil') g='bil';
      else if(hedef<bugun) g='pay';
      else if(hedef<=yedi) g='yedi';
      else if(hedef.slice(0,7)===buAy) g='buay';
      else if(hedef.slice(0,7)===gelecek) g='gelecek';
      else g='sonra';
      satirlar.push({g:g,sicil:v.f.sicil,ad:recAd(v.f),son:v.last,hedef:hedef,gec:v.late,periyot:(window.Siklik&&window.Siklik.gun(v.f.sicil)?window.Siklik.etiket(window.Siklik.gun(v.f.sicil)):(v.f.periyot||'')),ileri:v.fut[0]||'',plan:planli[nSic(v.f.sicil)]||''});
    });
    function ad(a,b){ return H.trd(a.ad).localeCompare(H.trd(b.ad),'tr'); }
    satirlar.sort(function(a,b){
      if(a.g==='gec'&&b.g==='gec') return (b.gec-a.gec)||ad(a,b);
      if(a.hedef&&b.hedef&&a.hedef!==b.hedef) return a.hedef<b.hedef?-1:1;
      return ad(a,b);
    });

    /* ---- Teksen aylık planı ---- */
    var aylar={}, yarim={}, kendi=window.PlanAl.meta(V.data.meta).aylar;
    Object.keys(P.gunler).forEach(function(d){ if(P.gunler[d].length) aylar[d.slice(0,7)]=1; });
    Object.keys(aylar).forEach(function(m){ if(window.PlanAl.ayDurum(P.gunler,kendi,m)==='yarim') yarim[m]=true; });
    function planAyi(ym){
      var rows=[], atlanan={akkurt:0,pasif:0};
      Object.keys(P.gunler).filter(function(d){ return d.indexOf(ym+'-')===0; }).sort().forEach(function(d){
        P.gunler[d].forEach(function(sic){
          var rec=fM[sic], ds=hM[sic]||[], inM=ds.filter(function(x){ return x.indexOf(ym+'-')===0; }).sort(), n=P.adlar[sic]||{};
          var neden=rec?D.kayit(rec):(akkurt(n.ad)||akkurt(n.adres)||D.bizim(sic)?'akkurt':D.kayitsiz(sic));
          if(neden){ atlanan[neden]++; return; }
          var durum;
          if(!rec) durum='es'; else if(ds.indexOf(d)>=0) durum='ok'; else if(inM.length) durum='bsk'; else durum=d<bugun?'yok':'bek';
          rows.push({d:d,sic:sic,sicil:rec?rec.sicil:'',ad:rec?recAd(rec):((n.ad||sic)+(n.adres?' · '+n.adres:'')),durum:durum,inM:inM});
        });
      });
      return {rows:rows,atlanan:atlanan};
    }
    /* Planlı yeri olan günler (yarım ayda tahminle karışmasın diye) */
    function planGunu(d){ return !!(P.gunler[d]&&P.gunler[d].length); }
    return {satirlar:satirlar,pasif:pasif,planAylari:Object.keys(aylar).sort(),yarimAy:yarim,planGunu:planGunu,tamAy:function(m){ return !!aylar[m]&&!yarim[m]; },planT:P.t,planAyi:planAyi,buAy:buAy,gelecekAy:gelecek};
  }

  /* Ayın son haftasında (22'sinden itibaren) gelecek ayın planı tam değilse */
  function sonHaftaUyarisi(R,bugun){
    if(+bugun.slice(8)<22||R.tamAy(R.gelecekAy)) return '';
    return 'Ayın son haftasındasınız ve '+ayAd(R.gelecekAy)+(R.yarimAy[R.gelecekAy]?' planı yarım: kendi sayfası henüz alınmadı.':' planı henüz alınmadı.');
  }

  /* ---- Ekran ---- */
  function sayfa(UI,mod){
    var E=UI.E, V=UI.veri(), ana=document.getElementById('ana'), bugun=H.today(); mod=mod||'';
    var R=hesapla(V,bugun);
    var GADI=null; GRUP.forEach(function(g){ if(g[0]===mod) GADI=g; });
    if(mod&&mod!=='plan'&&!GADI) mod='';
    if(!mod){
      UI.sayfa('Geciken ziyaretler','Hangi firmaya ne zaman gidilmesi gerektiği. Bir kutuya basınca o firmalar açılır.',[['Program','#prog']]);
      if(!V.data.f.length){ ana.appendChild(E('p','bilgi','Bu tarayıcıda kayıtlı Teksen verisi yok. Teksen alanından veri alın.')); UI.teksenYok(); return; }
      var gh=UI.izgara();
      GRUP.forEach(function(g){ var n=R.satirlar.filter(function(x){ return x.g===g[0]; }).length; if(!n) return; UI.kutu(gh,{sayi:n,ad:g[1],ton:g[0]==='gec'?'uyari':'',href:'#program/'+g[0]}); });
      UI.kutu(gh,{sayi:R.planAylari.length||'',ad:'Teksen aylık planı',alt:'plan ve karşılaştırma',href:'#program/plan'});
      ana.appendChild(E('p','not','Hedef tarih = Teksen’deki son hizmet kaydı + ziyaret sıklığı. Bu sayfa kayıt değiştirmez.'));
      return;
    }
    UI.sayfa(mod==='plan'?'Teksen aylık planı':GADI[1],'Bir firmaya basınca firma sayfası açılır. Bu sayfa kayıt değiştirmez.',[['Geciken ziyaretler','#program']]);
    if(mod!=='plan') SEC.acik[mod]=true;
    var son=V.data.meta.filter(function(m){ return m.k==='son'; })[0], t=son&&son.t?new Date(son.t):null;
    ana.appendChild(E('p','bilgi'+(son&&son.R&&son.R.kismi?' uyari':''),!V.data.f.length?'Bu tarayıcıda kayıtlı Teksen verisi yok.':
      (t&&!isNaN(t)?'Teksen verisi en son '+t.toLocaleString('tr-TR')+' tarihinde alındı.':'Teksen verisinin alınma tarihi bilinmiyor.')+(son&&son.R&&son.R.kismi?' Kısmi alma — '+son.R.kismi+'. Diğer bilgiler daha eski olabilir.':'')));

    function adres(sicil){ return sicil&&V.lk.byRec[sicil]?'#isler/'+encodeURIComponent(sicil):''; }
    function satir(ad,yazi,rozet,renk,sicil){
      var h=adres(sicil), a=E(h?'a':'div','prog-satir'); if(h) a.href=h;
      var s=E('span','prog-ad'); s.appendChild(E('b',null,ad)); yazi.filter(Boolean).forEach(function(y){ s.appendChild(E('small',null,y)); }); a.appendChild(s);
      if(rozet) a.appendChild(E('span','rozet'+(renk?' '+renk:''),rozet));
      return a;
    }
    /* Açılır grup; uzun listeler parça parça çizilir */
    function grup(yer,anahtar,baslik,liste,acikBaslar,ciz){
      var d=E('details','prog-grup'); d.setAttribute('data-grup',anahtar); d.appendChild(E('summary',null,baslik+' ('+liste.length+')'));
      var ic=E('div','evrak-liste'), daha=E('button','dugme','Daha fazla göster'), n=0; daha.type='button';
      function ekle(){ liste.slice(n,n+ADIM).forEach(function(x){ ic.appendChild(ciz(x)); }); n+=ADIM; daha.hidden=n>=liste.length; }
      daha.addEventListener('click',ekle); d.appendChild(ic); d.appendChild(daha); ekle();
      d.open=SEC.ara.trim()?true:(anahtar in SEC.acik?SEC.acik[anahtar]:acikBaslar);
      d.addEventListener('toggle',function(){ if(!SEC.ara.trim()) SEC.acik[anahtar]=d.open; });
      yer.appendChild(d);
    }

    var f=E('div','bilgi form'); ana.appendChild(f);
    var l=E('label'); l.appendChild(E('span',null,'Ara')); var q=E('input'); q.type='search'; q.value=SEC.ara; q.placeholder='Firma veya şube adı'; l.appendChild(q); f.appendChild(l);
    function uyan(x){ var a=H.trd(SEC.ara.trim()); return !a||H.trd(x.ad).indexOf(a)>=0; }

    var sayac=E('p','not'); sayac.setAttribute('role','status'); ana.appendChild(sayac);
    var liste=E('div'); ana.appendChild(liste);
    ana.appendChild(E('p','not','Hedef tarih = Teksen’deki son hizmet kaydı + ziyaret sıklığı (“AYDA 1” yaklaşık 30 gün sayılır). Gecikmiş sayılma kuralı “Bugün” sayfasıyla aynıdır. Bu uygulamadaki ziyaret formları hesaba katılmaz. Tarihler uygulamanın kuralıdır, mevzuattan doğrulanmadı. Akkurtlar programda yoktur.'+(R.pasif?' Pasif veya arşivdeki '+R.pasif+' Teksen kaydı listelenmedi.':'')));

    var planYer=E('div'); ana.appendChild(planYer);

    function cizListe(){
      var gos=R.satirlar.filter(uyan); liste.textContent='';
      sayac.textContent=gos.filter(function(x){ return x.g===mod; }).length+' firma';
      if(!gos.length){ liste.appendChild(E('p','bilgi',R.satirlar.length?'Bu aramaya uyan kayıt yok.':'Programda gösterilecek Teksen kaydı yok.')); return; }
      GRUP.forEach(function(g){
        if(g[0]!==mod) return;
        var L=gos.filter(function(x){ return x.g===g[0]; }); if(!L.length) return;
        grup(liste,g[0],g[1],L,g[3],function(x){
          var y=[x.son?'Son ziyaret '+H.vTr(x.son)+(x.periyot?' · sıklık '+x.periyot:''):(x.periyot?'Sıklık '+x.periyot:''),
            x.plan?'Teksen planında: '+H.vTr(x.plan):'', x.ileri?'Teksen’de ileri tarihli hizmet kaydı: '+H.vTr(x.ileri):''];
          var r=x.g==='gec'?x.gec+' gün gecikmiş':x.g==='yok'?'Kayıt yok':x.g==='bil'?'Hesaplanamadı':'Hedef '+H.vTr(x.hedef);
          return satir(x.ad,y,r,g[2],x.sicil);
        });
      });
    }
    function cizPlan(){
      planYer.textContent='';
      var al=E('div','islemler'), ab=E('button','dugme ana','Planı al'); ab.type='button'; ab.id='plan-al'; ab.addEventListener('click',function(){ window.PlanAl.pencere(UI); }); al.appendChild(ab); planYer.appendChild(al);
      var uy=sonHaftaUyarisi(R,bugun); if(uy) planYer.appendChild(E('p','bilgi uyari',uy));
      if(!R.planAylari.length){ planYer.appendChild(E('p','bilgi','Bu cihazda Teksen aylık planı yok. Yukarıdaki program plan olmadan da çalışır.')); return; }
      var ym=R.planAylari.indexOf(SEC.ay)>=0?SEC.ay:(R.planAylari.indexOf(R.buAy)>=0?R.buAy:R.planAylari[R.planAylari.length-1]);
      var fm=E('div','form'), lb=E('label'); lb.appendChild(E('span',null,'Plan ayı')); var s=E('select');
      R.planAylari.forEach(function(m){ var o=E('option',null,ayAd(m)+(R.yarimAy[m]?' (yarım)':'')); o.value=m; s.appendChild(o); }); s.value=ym; lb.appendChild(s); fm.appendChild(lb); planYer.appendChild(fm);
      s.addEventListener('change',function(){ SEC.ay=s.value; cizPlan(); var y=planYer.querySelector('select'); if(y) y.focus(); });
      if(R.planT) planYer.appendChild(E('p','not','Plan son güncelleme: '+new Date(R.planT).toLocaleString('tr-TR')+'.'));
      if(R.yarimAy[ym]) planYer.appendChild(E('p','bilgi uyari',ayAd(ym)+' planı yarım: yalnız komşu ayın sayfasından gelen günler var. Bu ayın kendi sayfasını “Planı al” ile alın.'));
      if(!V.data.f.length){ planYer.appendChild(E('p','bilgi','Karşılaştırma için önce Teksen verisini alın.')); return; }
      var P=R.planAyi(ym), g=E('div','kutular prog-sayilar');
      [['','Planlı satır'],['ok','Planlanan günde'],['bsk','Başka günde'],['yok','Kaydı yok'],['bek','Bekleyen'],['es','Teksen’de yok']].forEach(function(x){
        var k=E('div','kutu'); k.setAttribute('data-plan',x[0]||'hepsi'); k.appendChild(E('span','sayi',String(P.rows.filter(function(r){ return !x[0]||r.durum===x[0]; }).length))); k.appendChild(E('span','ad',x[1])); g.appendChild(k);
      });
      planYer.appendChild(g);
      var gos=P.rows.filter(uyan);
      if(!gos.length) planYer.appendChild(E('p','bilgi',P.rows.length?'Bu aramaya uyan plan satırı yok.':'Bu ayda gösterilecek plan satırı yok.'));
      PLAN_DURUM.forEach(function(d){
        var L=gos.filter(function(x){ return x.durum===d[0]; }); if(!L.length) return;
        grup(planYer,'plan-'+d[0],d[1],L,d[3],function(x){ return satir(x.ad,[x.durum==='bsk'?'Kayıt: '+x.inM.map(H.vTr).join(', '):''],H.vTr(x.d),d[2],x.sicil); });
      });
      var a=[]; if(P.atlanan.akkurt) a.push('Akkurtlar: '+P.atlanan.akkurt+' plan satırı'); if(P.atlanan.pasif) a.push('pasif veya arşiv: '+P.atlanan.pasif+' plan satırı');
      if(a.length) planYer.appendChild(E('p','not','Listeye alınmayanlar — '+a.join(' · ')+'. Bu yüzden sayılar eski uygulamadakinden az olabilir.'));
    }
    q.addEventListener('input',function(){ SEC.ara=q.value; cizListe(); cizPlan(); });
    if(mod==='plan'){ liste.hidden=true; sayac.hidden=true; cizPlan(); } else { planYer.hidden=true; cizListe(); }
  }

  return {sayfa:sayfa,hesapla:hesapla,sonHaftaUyarisi:sonHaftaUyarisi,disari:function(V){ var D=disarida(V); return function(r){ return D.kayit(r); }; }};
})();
