/* Seçmeli rapor: PDF (doğrudan: pdfindir.js; ya da yazdırma ekranı), Excel ve Word. Yalnız okur; hiçbir kaydı YAZMAZ, DEĞİŞTİRMEZ, SİLMEZ.
   Kurallar: Akkurtlar rapora girmez. TC kimlik no alanı alınmaz. Kayıtlardan yalnız aşağıda tek tek adı yazılan alanlar rapora girer.
   Kişi adları (personel listesi, eğitime katılanlar, ekipte adı geçenler) yalnız "kişi adları" seçilirse girer. İrtibat bilgisi ve uygunsuzluk "sorumlu" alanı yalnız irtibat seçilirse girer.
   Zamanı gelenlerin tarihleri hesap.js kurallarından hesaplanır; o kurallar değişirse buradaki sonrakiTarih ve kisiVade de değişmeli.
   Dosyaları üretmek için jszip.min.js gerekir (eski uygulamadaki JSZip 3.10.1'in aynen kopyası). */
window.Rapor=(function(){
  var H=window.Hesap, T=window.Teksen;
  var TEHLIKE={aztehlikeli:'Az tehlikeli',tehlikeli:'Tehlikeli',coktehlikeli:'Çok tehlikeli'};
  var GOREV=[['ilkyardimci','İlk yardımcı'],['destek_elemani','Destek elemanı'],['calisan_temsilcisi','Çalışan temsilcisi'],['yanginci','Yangıncı'],['arama_kurtarma','Arama kurtarma']];

  function akkurt(ad){ return /AKKURT/i.test(ad||''); }
  function tarih(s){ var g=T.gunOku(s); return g?H.vTr(g):String(s==null?'':s).trim(); }
  function sayi(s){ var n=parseInt(s,10); return isNaN(n)?'':n; }
  /* Serbest metinler: TC kimlik no biçimindeki sayılar (0 ile başlamayan 11 hane; bitişik ya da 3-3-3-2) her zaman gizlenir.
     İrtibat seçilmediyse e-posta adresleri ve telefon biçimindeki numaralar da gizlenir. */
  function temiz(s,irtibat){
    s=String(s==null?'':s).replace(/[\u0000-\u001F\u007F]+/g,' ').replace(/\s+/g,' ').trim();
    s=s.replace(/(^|\D)([1-9]\d{10}|[1-9]\d{2}[ \-]\d{3}[ \-]\d{3}[ \-]\d{2})(?!\d)/g,'$1[gizlendi]');
    if(!irtibat) s=s.replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g,'[gizlendi]').replace(/(^|[^\d])((?:\+?90[ .\-]?|0)?\(?0?5\d{2}\)?[ .\-]?\d{3}[ .\-]?\d{2}[ .\-]?\d{2}|(?:\+?90[ .\-]?|0)\(?\d{3}\)?[ .\-]?\d{3}[ .\-]?\d{2}[ .\-]?\d{2})(?!\d)/g,'$1[gizlendi]');
    return s;
  }

  /* ---- Kişi adları (yalnız seçilirse). Ad ayırma ve rol anahtarları eski uygulamadaki nameList / ROLES ile aynıdır ---- */
  var ROL=[[/ilk.?yard/i,'İlk yardımcı'],[/destek/i,'Destek elemanı'],[/temsilci/i,'Çalışan temsilcisi'],[/yangin|yangın|söndür|sondur/i,'Yangın söndürme'],[/arama|kurtar|tahliye/i,'Arama kurtarma']];
  function adListesi(t){
    return String(t==null?'':t).split(/[,;\n\/|]+/).map(function(a){ return a.replace(/\s+/g,' ').trim(); }).filter(function(n){ return n.length>=3&&!/^[\d\s.:\-]+$/.test(n)&&/[A-Za-zÇĞİÖŞÜçğıöşü]{2}/.test(n); });
  }
  function katilanlar(v,irt){ return temiz(adListesi(v.egitim_alan_kisiler).join(', '),irt); }
  function ekipAdlari(o,irt){
    var out=[];
    Object.keys(o||{}).forEach(function(k){
      if(typeof o[k]!=='string'||/^gerekli_/.test(k)||/tarih|durum|state|id$/i.test(k)||/kazazede|yetkili|irtibat|telefon|mail|hekim|saglik|sağlık/i.test(k)) return;
      var rol=ROL.filter(function(r){ return r[0].test(k); })[0]; if(!rol) return;
      var a=adListesi(o[k]); if(a.length) out.push(rol[1]+': '+a.join(', '));
    });
    return temiz(out.join(' · '),irt);
  }

  /* ---- Tarih yardımcıları ---- */
  function gunEkle(iso,n){ return new Date(H.dayNum(iso)*864e5+n*864e5).toISOString().slice(0,10); }
  /* 29 Şubat gibi taşan tarihler takvimdeki karşılığına çevrilir */
  function duzgun(iso){ return gunEkle(iso,0); }
  /* Şu an güncel görünen bir belgenin, hesap.js kuralına göre "yenilenmeli" olacağı ilk gün */
  function sonrakiTarih(key,e){
    if(e.due) return e.due;
    var y=+e.last.slice(0,4), m=+e.last.slice(5,7);
    if(key==='sozlesme_dosya') return (m===12?(y+1)+'-01':y+'-'+('0'+(m+1)).slice(-2))+'-01';
    return (y+1)+'-01-01';
  }
  /* Kişi eğitimi: personel.js durum() ile aynı kural */
  var KDURUM=[['eski','Eğitim yenilenmeli'],['yok','Eğitim kaydı yok'],['yakin','Yenileme yaklaşıyor'],['ok','Güncel'],['bil','Tehlike sınıfı bilinmiyor']];
  function kisiVade(k,tehlike,bugun){
    var g=(k.egt||[]).filter(function(y){ return y&&y.t; }), t=H.trd(String(tehlike||'')).replace(/ı/g,'i').replace(/ç/g,'c').replace(/[^a-z]/g,''), yy=H.EGY[t];
    if(!g.length) return {k:'yok',son:'',vade:''};
    var son=g.map(function(y){ return y.t; }).sort().pop();
    if(!yy) return {k:'bil',son:son,vade:''};
    var vade=(+son.slice(0,4)+yy)+son.slice(4,10), kalan=H.dayNum(vade)-H.dayNum(bugun);
    return {k:kalan<=0?'eski':(kalan<=60?'yakin':'ok'),son:son,vade:vade};
  }
  var KONU=[['belge','Belge yenileme / eksik belge'],['ziyaret','Ziyaret'],['egitim','Eğitim yenileme (Teksen kaydı)'],['kisiEgitim','Kişi eğitimleri (personel listesi)'],['termin','Uygunsuzluk termini'],['gorev','Görevlendirme eksiği']];
  var BDURUM=[['eksik','Eksik veya yenilenecek'],['yak','Yenileme yaklaşıyor'],['kontrol','Kontrol edilmeli'],['uygun','Güncel'],['verisiz','Belge bilgisi alınmamış']];
  var BVARSAYILAN={eksik:true,yak:true,kontrol:true};
  function donemBul(tur,bugun,bas,son){
    if(tur==='buay'||tur==='gecenay'){
      var y=+bugun.slice(0,4), m=+bugun.slice(5,7)-(tur==='gecenay'?1:0);
      return {bas:new Date(Date.UTC(y,m-1,1)).toISOString().slice(0,10),son:new Date(Date.UTC(y,m,0)).toISOString().slice(0,10)};
    }
    return T.donem(tur,bugun,bas,son);
  }
  /* tur: gec (yalnız gecikenler) | 7 | 30 | 60 | 90 | tarih */
  function ufukBul(tur,bugun,tarihe,gecikmisDe){
    if(tur==='gec') return {son:bugun,ileri:false,gecikmis:true};
    if(tur==='tarih'){ if(!T.gunOku(tarihe)) throw new Error('Zamanı gelenler için son tarihi seçin.'); if(tarihe<bugun) throw new Error('Zamanı gelenler için seçilen tarih bugünden önce olamaz.'); return {son:tarihe,ileri:true,gecikmis:!!gecikmisDe}; }
    return {son:gunEkle(bugun,+tur),ileri:true,gecikmis:!!gecikmisDe};
  }

  /* Rapora girebilecek firma/şube kayıtları. Akkurtlar hiçbir koşulda listeye girmez. */
  function birimler(V,pasifDahil){
    var bizim=T.akkurtSiciller(V.firmalar,{firms:V.data.f,meta:V.data.meta}), fm={}, out=[], pasifAtlanan=0;
    V.firmalar.forEach(function(F){ fm[F.id]=F; });
    V.data.f.forEach(function(r){
      var l=V.lk.byRec[r.sicil], F=l?fm[l.fid]:null;
      if(akkurt(r.ad)||akkurt(r.sube)||bizim(r.sicil)||(F&&akkurt(F.name))) return;
      var p=!!(F&&(F.pasif||F.arsiv||(l.sube&&F.sbp&&F.sbp[l.sube])));
      if(p&&!pasifDahil){ pasifAtlanan++; return; }
      out.push({sicil:r.sicil,r:r,ad:r.ad||'(adsız)',sube:H.yerSube(r)||(l&&l.sube)||'',pasif:p});
    });
    out.sort(function(a,b){ return H.trd(a.ad+' '+a.sube).localeCompare(H.trd(b.ad+' '+b.sube),'tr'); });
    return {liste:out,pasifAtlanan:pasifAtlanan};
  }

  /* secim = {firma,hizmet,uyg,belge,irtibat,pasif, siciller:{sicil:true}, donem:{bas,son}|null,
     adlar, il, tehlike, uygSuz:{durum:'tum'|'acik'|'kapali'|'gec', onemDisi:{ad:true}}, belgeSuz:{durum:{kod:true}, turDisi:{anahtar:true}},
     kisi, kisiDisi:{kod:true}, zaman, zamanKonu:{kod:true}, ufuk:{son,ileri,gecikmis}} */
  function hazirla(V,secim,bugun,simdi){
    if(V.hata&&V.hata.length) throw new Error('Veriler tam okunamadığı için rapor hazırlanmadı. '+V.hata.join(' '));
    if(!secim.firma&&!secim.hizmet&&!secim.uyg&&!secim.belge&&!secim.zaman&&!secim.kisi&&!secim.kalan&&!secim.kontrol&&!secim.kaza) throw new Error('En az bir bölüm seçin.');
    var B=birimler(V,secim.pasif), L=B.liste.filter(function(x){ return secim.siciller[x.sicil]; });
    if(!L.length) throw new Error('En az bir firma veya şube seçin.');
    var secilen=L.length;
    L=L.filter(function(x){ return suzgecUyar(x,secim.il,secim.tehlike); });
    if(!L.length) throw new Error('Seçilen il ve tehlike sınıfına uyan firma veya şube yok.');
    var adVar=!!secim.adlar, zk=secim.zamanKonu||{}, uf=secim.ufuk;
    if(secim.zaman){
      if(!KONU.some(function(k){ return zk[k[0]]; })) throw new Error('Zamanı gelenlerde en az bir konu seçin.');
      if(!uf) throw new Error('Zamanı gelenler için süre seçin.');
    }
    var US=secim.uygSuz||{}, uDurum=US.durum||'tum', onemDisi=US.onemDisi||{};
    var BS=secim.belgeSuz||{}, bDurum=BS.durum||BVARSAYILAN, turDisi=BS.turDisi||{};
    var turler=H.DTYPES.filter(function(t){ return !turDisi[t[0]]; });
    if(secim.belge&&!BDURUM.some(function(k){ return bDurum[k[0]]; })) throw new Error('Belge durumunda en az bir durum seçin.');
    if((secim.belge||(secim.zaman&&zk.belge))&&!turler.length) throw new Error('En az bir belge türü seçin.');
    var d=secim.donem, irt=!!secim.irtibat, bil={}, say={};
    L.forEach(function(x){ bil[x.sicil]=x; say[x.sicil]={h:0,hTarihsiz:0,u:0,uAcik:0,uKapali:0,uElle:0,disElle:0,uGec:0,dis:0,disGec:0,ts:0,tsAcik:0,silinen:0,belge:0,belgeBil:0,belgeYok:false,zGec:0,zYak:0,kisi:null}; });
    function icinde(g){ return !d||(g>=d.bas&&g<=d.son); }
    function adlar(s){ var x=bil[s]; return [x.ad,x.sube+(x.pasif?(x.sube?' ':'')+'(pasif/arşiv)':'')]; }
    function sirala(a,b){ return H.trd(a.k[0]+' '+a.k[1]).localeCompare(H.trd(b.k[0]+' '+b.k[1]),'tr')||String(b.t).localeCompare(String(a.t)); }
    var bolumler=[], genel=[], notlar0=[];
    function bolum(id,ad,kisa,sutunlar,satirlar,bos){ bolumler.push({id:id,ad:ad,kisa:kisa,sutunlar:sutunlar,satirlar:satirlar,bos:bos||'Kayıt yok.'}); }
    function sut(ad,gen){ return {ad:ad,gen:gen}; }

    /* Firma / şube bilgisi */
    var firmaB=null;
    if(secim.firma){
      var s=[sut('Firma',32),sut('Şube',20),sut('SGK sicil no',28),sut('İl',12),sut('Adres',36),sut('Tehlike sınıfı',14),sut('Çalışan',9),sut('Ziyaret periyodu',14)];
      if(irt) s.push(sut('İrtibat',22),sut('Yetkili',20),sut('Telefon',16),sut('E-posta',24));
      if(adVar) s.push(sut('Ekipte adı geçenler',36));
      firmaB={ad:'Firma ve şube bilgileri',kisa:'Firmalar',s:s,r:L.map(function(x){
        var r=x.r, sat=adlar(x.sicil).concat([String(r.sicil),r.il||'',temiz(r.adres,irt),TEHLIKE[r.tehlike]||r.tehlike||'',sayi(r.calisan),r.periyot||'']);
        if(irt) sat.push(temiz(r.irtibat,true),r.yetkili||'',r.yetkiliTel||'',r.yetkiliMail||'');
        if(adVar) sat.push(ekipAdlari(r,irt));
        return sat;
      })};
    }

    /* Hizmet kayıtları */
    var hizmetSatir=[];
    if(secim.hizmet){
      V.data.h.forEach(function(h){
        if(!bil[h.sicil]) return; var v=h.veri||{}, g=T.gunOku(h.tarih||v.hizmet_tarihi), n=say[h.sicil];
        if(g&&!icinde(g)) return;
        if(g) n.h++; else n.hTarihsiz++;
        var tat=String(v.tatbikat_yapildi)==='1';
        var sira=hizmetSatir.push({k:adlar(h.sicil),t:g,s:adlar(h.sicil).concat([g?H.vTr(g):(tarih(h.tarih||v.hizmet_tarihi)||'tarih yok')+' (tarih okunamadı)',tarih(v.egitim_tarih),sayi(v.egitimi_tamam_personel),sayi(v.egitimi_eksik_personel)]).concat(GOREV.map(function(p){ return sayi(v['gerekli_'+p[0]]); })).concat([tat?'Yapıldı'+(v.tatbikat_yapilma_tarih?' · '+tarih(v.tatbikat_yapilma_tarih):''):''])});
        if(adVar) hizmetSatir[sira-1].s.push(katilanlar(v,irt),ekipAdlari(v,irt));
      });
      hizmetSatir.sort(sirala);
    }

    /* Uygunsuzluklar: dönem tespit tarihine göre. Dönem dışı açıklar ve tarihi okunamayanlar ayrı tutulur. */
    var ic=[], dis=[], tsz=[];
    if(secim.uyg){
      V.data.u.forEach(function(u){
        if(!bil[u.sicil]) return; var n=say[u.sicil];
        if(u.state==='silindi'){ n.silinen++; return; }
        var g=T.gunOku(u.tespit), acik=u.state==='acik', gec=!!(acik&&u.termin&&u.termin<bugun);
        if((uDurum==='acik'&&!acik)||(uDurum==='kapali'&&acik)||(uDurum==='gec'&&!gec)||onemDisi[onemAdi(u.onem)]) return;
        var sat=adlar(u.sicil).concat([g?H.vTr(g):(String(u.tespit||'').trim()||'yok'),temiz(u.tanim,irt),temiz(u.oneri,irt),u.onem||'',tarih(u.termin),acik?(gec?'Açık, termini geçmiş':'Açık')+(u.elleKontrol?' (uygulamadaki işaret kontrol edilmeli)':''):(u.elle?'Uygulamada kapalı işaretlendi, Teksen’de açık':'Kapalı'),acik?'':tarih(u.kapatma)+(u.elle?' (uygulama işareti)':''),temiz(u.aciklama,irt)]);
        if(irt) sat.push(temiz(u.sorumlu,true));
        if(u.gorunmuyor&&acik) sat[7]+=' (son alımda görünmedi)';
        var o={k:adlar(u.sicil),t:g,s:sat};
        if(d&&!g){ tsz.push(o); n.ts++; if(acik) n.tsAcik++; }
        else if(d&&!icinde(g)){ if(acik){ dis.push(o); n.dis++; if(gec) n.disGec++; } else if(u.elle) n.disElle++; }
        else { ic.push(o); n.u++; if(acik){ n.uAcik++; if(gec) n.uGec++; } else if(u.elle) n.uElle++; else n.uKapali++; }
      });
      ic.sort(sirala); dis.sort(sirala); tsz.sort(sirala);
    }

    /* Belge durumu: bugünkü durum; döneme bağlı değildir */
    var belgeSatir=[], belgePiv={}, belgePivS=[], pivTum={};
    function pivEkle(sic,tad,metin){ if(!belgePiv[sic]){ belgePiv[sic]={}; belgePivS.push(sic); } belgePiv[sic][tad]=metin; }
    if(secim.belge){
      var dM={}; V.data.d.forEach(function(x){ dM[x.sicil]=x.docs; });
      L.forEach(function(x){
        var dd=dM[x.sicil]; if(!dd||!Object.keys(dd).length){ say[x.sicil].belgeYok=true; if(bDurum.verisiz) { belgeSatir.push(adlar(x.sicil).concat(['Tümü','Belge bilgisi alınmamış','Bu kaydın belge bilgisi alınmamış',''])); turler.forEach(function(t){ pivEkle(x.sicil,t[1],'Bilgi alınmamış'); }); } return; }
        turler.forEach(function(t){
          var e=H.docEval(t[0],dd[t[0]],x.r.tehlike,bugun), kod=e.s==='yok'||e.s==='eski'?'eksik':e.s==='yak'?'yak':e.s==='bil'?'kontrol':'uygun';
          var dtxt=BDURUM.filter(function(k){ return k[0]===kod; })[0][1]+(e.last?' · son '+H.vTr(e.last):''); pivTum[x.sicil]=pivTum[x.sicil]||{}; pivTum[x.sicil][t[1]]=dtxt;
          if(!bDurum[kod]) return;
          if(kod==='kontrol') say[x.sicil].belgeBil++; else if(kod==='eksik') say[x.sicil].belge++;
          belgeSatir.push(adlar(x.sicil).concat([t[1],BDURUM.filter(function(k){ return k[0]===kod; })[0][1],e.msg,e.last?H.vTr(e.last):'']));
          pivEkle(x.sicil,t[1],BDURUM.filter(function(k){ return k[0]===kod; })[0][1]+(e.last?' · son '+H.vTr(e.last):''));
        });
      });
    }

    /* ---- Kişiler: firma|şube anahtarında tutulur; her yer yalnız bir kez, seçili ilk kaydın adıyla yazılır ---- */
    var yerler=[], kisiDis=0, bizim=T.akkurtSiciller(V.firmalar,{firms:V.data.f,meta:V.data.meta});
    if(secim.kisi||(secim.zaman&&zk.kisiEgitim)){
      var fAd={}; V.firmalar.forEach(function(F){ fAd[F.id]=F; });
      function akkurtYer(key){ var F=fAd[key.slice(0,key.indexOf('|'))]; return !F||akkurt(F.name)||akkurt(key.slice(key.indexOf('|')+1))||(V.lk.byUnit[key]||[]).some(function(r){ return akkurt(r.ad)||akkurt(r.sube)||bizim(r.sicil); }); }
      var gorulen={};
      L.forEach(function(x){
        var l=V.lk.byRec[x.sicil]; if(!l) return; var key=l.fid+'|'+(l.sube||''); if(gorulen[key]||akkurtYer(key)) return; gorulen[key]=1;
        var liste=((V.kisiler||{})[key]||[]); if(!liste.length) return;
        var tehlike=(V.lk.byUnit[key][0]||{}).tehlike;
        yerler.push({x:x,kisiler:liste.map(function(k){ return {k:k,d:kisiVade(k,tehlike,bugun)}; }).sort(function(a,b){ return String(a.k.ad||'').localeCompare(String(b.k.ad||''),'tr'); })});
      });
      Object.keys(V.kisiler||{}).forEach(function(key){ if(!(V.lk.byUnit[key]||[]).length&&!akkurtYer(key)) kisiDis+=(V.kisiler[key]||[]).length; });
    }
    var kisiSatir=[], kisiSay={eski:0,yok:0,yakin:0,ok:0,bil:0}, kisiDisi=secim.kisiDisi||{};
    if(secim.kisi){
      if(!KDURUM.some(function(k){ return !kisiDisi[k[0]]; })) throw new Error('Kişi listesinde en az bir durum seçin.');
      yerler.forEach(function(y){
        var secili=y.kisiler.filter(function(p){ return !kisiDisi[p.d.k]; }); if(!secili.length) return;
        say[y.x.sicil].kisi=(say[y.x.sicil].kisi||0)+secili.length;
        var c={eski:0,yok:0,yakin:0,ok:0,bil:0};
        secili.forEach(function(p){
          c[p.d.k]++; kisiSay[p.d.k]++;
          if(adVar) kisiSatir.push(adlar(y.x.sicil).concat([temiz(p.k.ad,irt),temiz(p.k.gorev,irt),tarih(p.k.giris),tarih(p.d.son),p.d.vade?H.vTr(duzgun(p.d.vade)):'',KDURUM.filter(function(k){ return k[0]===p.d.k; })[0][1]]));
        });
        if(!adVar) kisiSatir.push(adlar(y.x.sicil).concat([secili.length],KDURUM.map(function(k){ return c[k[0]]; })));
      });
    }

    /* ---- Zamanı gelenler: bugünkü kayda göre; dönem seçimine bağlı değildir ---- */
    var zaman=[], zSay={}, zAtla={belgeBil:0,belgeYok:0,periyot:0,egSinif:0,terminYok:0,kisiSinif:0,hizmetYok:0};
    KONU.forEach(function(k){ zSay[k[0]]={gec:0,yak:0}; });
    if(secim.zaman){
      /* gecikmis: uygulamanın kuralına göre zamanı geçmiş veya eksik. gun: planlanan tarih (yoksa boş) */
      var zEkle=function(x,konu,ne,gun,gecikmis,aciklama,adet){
        if(gecikmis){ if(!uf.gecikmis) return; } else if(!uf.ileri||!gun||gun>uf.son) return;
        adet=adet||1; var kalan=gun?H.dayNum(gun)-H.dayNum(bugun):null;
        var durum=gecikmis?'Gecikmiş / eksik':kalan<0?'Zamanı geldi (gecikme payı içinde)':kalan===0?'Bugün':kalan+' gün kaldı';
        zSay[konu][gecikmis?'gec':'yak']+=adet; say[x.sicil][gecikmis?'zGec':'zYak']+=adet;
        zaman.push({k:adlar(x.sicil),g:gun||'',gec:gecikmis,s:adlar(x.sicil).concat([KONU.filter(function(k){ return k[0]===konu; })[0][1],ne,gun?H.vTr(gun):'',durum,aciklama||''])});
      };
      var dZ={}; V.data.d.forEach(function(x){ dZ[x.sicil]=x.docs; });
      var secRec={f:L.map(function(x){ return x.r; }),h:V.data.h,u:V.data.u,d:V.data.d};
      if(zk.belge) L.forEach(function(x){
        var dd=dZ[x.sicil]; if(!dd||!Object.keys(dd).length){ zAtla.belgeYok++; return; }
        turler.forEach(function(t){
          var e=H.docEval(t[0],dd[t[0]],x.r.tehlike,bugun);
          if(e.s==='bil'){ zAtla.belgeBil++; return; }
          if(e.s==='yok') zEkle(x,'belge',t[1],'',true,e.msg);
          else if(e.s==='eski') zEkle(x,'belge',t[1],duzgun(sonrakiTarih(t[0],e)),true,e.msg+' · son dosya '+H.vTr(e.last));
          else zEkle(x,'belge',t[1],duzgun(sonrakiTarih(t[0],e)),false,'Son dosya '+H.vTr(e.last));
        });
      });
      if(zk.ziyaret) H.visitStats(secRec,bugun).forEach(function(v){
        var x=bil[v.f.sicil], ileri=v.fut.length?'Kayıtlı ileri tarihli hizmet: '+H.vTr(v.fut[0]):'';
        if(v.state==='yok'){ zEkle(x,'ziyaret','Ziyaret kaydı yok','',true,ileri); return; }
        if(!v.per){ zAtla.periyot++; return; }
        zEkle(x,'ziyaret','Sonraki ziyaret',gunEkle(v.last,v.per),v.state==='gec',['Son ziyaret '+H.vTr(v.last),'periyot yaklaşık '+v.per+' gün',v.late?v.late+' gün gecikmiş':'',ileri].filter(Boolean).join(' · '));
      });
      if(zk.egitim||zk.gorev) H.staffStats(secRec,bugun).forEach(function(s){
        var x=bil[s.f.sicil];
        if(zk.egitim){
          if(!s.egitim) zEkle(x,'egitim','Eğitim kaydı yok','',true,'');
          else if(!s.egDue) zAtla.egSinif++;
          else zEkle(x,'egitim','Eğitim yenileme',duzgun(s.egDue),!!s.egEski,'Son eğitim '+H.vTr(s.egitim.d)+' · '+s.egYil+' yılda bir');
        }
        if(zk.gorev){
          if(!s.persVar) zAtla.hizmetYok++;
          else s.pers.forEach(function(p){ zEkle(x,'gorev',p.t,'',true,'Görevli '+p.mev+', gereken '+p.gerekli); });
        }
      });
      if(zk.kisiEgitim) yerler.forEach(function(y){
        var grup={}, sira=[];
        y.kisiler.forEach(function(p){
          if(p.d.k==='bil'){ zAtla.kisiSinif++; return; }
          var gec=p.d.k==='yok'||p.d.k==='eski', gun=p.d.vade?duzgun(p.d.vade):'', ne=p.d.k==='yok'?'Kişi eğitim kaydı yok':'Kişi eğitimi yenileme';
          if(adVar){ zEkle(y.x,'kisiEgitim',ne+': '+temiz(p.k.ad,irt),gun,gec,p.d.son?'Son eğitim '+tarih(p.d.son):''); return; }
          /* Ad istenmediyse sayı: gecikenler tek satır (en eski tarih), yaklaşanlar tarih tarih */
          var a=ne+'|'+(gec?'gec':gun);
          if(!grup[a]){ grup[a]={ne:ne,gec:gec,gun:gun,n:0}; sira.push(a); }
          grup[a].n++; if(gun&&gun<grup[a].gun) grup[a].gun=gun;
        });
        sira.forEach(function(a){ var g=grup[a]; zEkle(y.x,'kisiEgitim',g.ne+': '+g.n+' kişi',g.gun,g.gec,g.gec&&g.gun&&g.n>1?'Tarih, en eski olanındır':'',g.n); });
      });
      if(zk.termin) V.data.u.forEach(function(u){
        if(!bil[u.sicil]||u.state!=='acik') return;
        var gun=T.gunOku(u.termin); if(!gun){ zAtla.terminYok++; return; }
        zEkle(bil[u.sicil],'termin',temiz(u.tanim,irt)||'(tanım yok)',gun,gun<bugun,u.onem?'Önem: '+u.onem:'');
      });
      /* Her firma/şubede: önce gecikenler, sonra tarihe göre */
      zaman.sort(function(a,b){ return H.trd(a.k[0]+' '+a.k[1]).localeCompare(H.trd(b.k[0]+' '+b.k[1]),'tr')||(b.gec-a.gec)||(a.g||'0').localeCompare(b.g||'0'); });
    }

    function top(k){ return L.reduce(function(a,x){ return a+say[x.sicil][k]; },0); }
    genel.push(['Rapordaki firma/şube kaydı',L.length]);
    if(secim.hizmet){
      genel.push([d?'Dönemdeki hizmet kaydı':'Hizmet kaydı',top('h')]);
      if(top('hTarihsiz')) genel.push(['Tarihi okunamayan hizmet kaydı (ayrıca sayıldı)',top('hTarihsiz')]);
    }
    if(secim.uyg){
      genel.push([d?'Dönemde tespit edilen uygunsuzluk':'Uygunsuzluk (tümü)',top('u')],['— bunlardan açık',top('uAcik')],['— açıklardan termini geçmiş',top('uGec')],['— bunlardan kapalı',top('uKapali')]);
      if(top('uElle')) genel.push(['— uygulamada kapalı işaretlenen (Teksen’de açık)',top('uElle')]);
      if(top('disElle')) genel.push(['Dönem dışında tespit edilip uygulamada kapalı işaretlenen (listede yok; Teksen’de açık)',top('disElle')]);
      if(d){
        genel.push(['Dönem dışında tespit edilip hâlâ açık (ayrı)',top('dis')],['— bunlardan termini geçmiş',top('disGec')],['Tespit tarihi okunamayan (ayrı)',top('ts')],['— bunlardan açık',top('tsAcik')]);
        genel.push(['Rapordaki tüm açık uygunsuzluk (dönem içi + dönem dışı + tarihsiz)',top('uAcik')+top('dis')+top('tsAcik')]);
      }
      if(top('silinen')) genel.push(['Teksen’de silinmiş görünen, rapora alınmayan',top('silinen')]);
    }
    if(secim.belge){
      genel.push(['Eksik veya yenilenecek belge',top('belge')],['Kontrol edilmeli (tarih okunamadı)',top('belgeBil')]);
      var by=L.filter(function(x){ return say[x.sicil].belgeYok; }).length; if(by) genel.push(['Belge bilgisi alınmamış kayıt (sayılmadı)',by]);
    }
    if(secim.kisi){
      genel.push(['Kişi listesindeki kişi',KDURUM.reduce(function(a,k){ return a+kisiSay[k[0]]; },0)]);
      KDURUM.forEach(function(k){ if(kisiSay[k[0]]) genel.push(['— '+k[1],kisiSay[k[0]]]); });
    }
    if(secim.zaman){
      var zt=function(a){ return KONU.reduce(function(t,k){ return t+zSay[k[0]][a]; },0); };
      if(uf.gecikmis) genel.push(['Zamanı gelenler: gecikmiş veya eksik',zt('gec')]);
      if(uf.ileri) genel.push(['Zamanı gelenler: '+H.vTr(uf.son)+' tarihine kadar yaklaşan',zt('yak')]);
      KONU.forEach(function(k){ if(zk[k[0]]) genel.push(['— '+k[1]+(k[0]==='kisiEgitim'?' (kişi sayısı)':''),zSay[k[0]].gec+zSay[k[0]].yak]); });
    }
    bolum('ozet','Genel özet','Özet',[sut('Başlık',62),sut('Sayı',10)],genel);

    if(secim.hizmet||secim.uyg||secim.zaman||secim.kisi||(secim.belge&&false)){
      var os=[sut('Firma',32),sut('Şube',20)], al=[];
      function ek(ad,fn){ os.push(sut(ad,13)); al.push(fn); }
      if(secim.hizmet){ ek('Hizmet',function(n){ return n.h; }); if(top('hTarihsiz')) ek('Tarihsiz hizmet',function(n){ return n.hTarihsiz; }); }
      if(secim.uyg){
        ek(d?'Dönemde tespit':'Uygunsuzluk',function(n){ return n.u; }); ek('Açık',function(n){ return n.uAcik; }); ek('Termini geçmiş',function(n){ return n.uGec; }); ek('Kapalı',function(n){ return n.uKapali; }); if(top('uElle')) ek('Uygulamada kapalı işaretli',function(n){ return n.uElle; });
        if(d){ ek('Dönem dışı açık',function(n){ return n.dis; }); ek('Tarihsiz',function(n){ return n.ts; }); }
      }
      if(secim.belge) ek('Eksik belge',function(n){ return n.belgeYok?'bilgi yok':n.belge; });
      if(secim.zaman){ if(uf.gecikmis) ek('Gecikmiş / eksik',function(n){ return n.zGec; }); if(uf.ileri) ek('Yaklaşan',function(n){ return n.zYak; }); }
      if(secim.kisi) ek('Kişi',function(n){ return n.kisi==null?'':n.kisi; });
      bolum('sayilar','Firma ve şube bazında sayılar','Sayılar',os,L.map(function(x){ return adlar(x.sicil).concat(al.map(function(f){ return f(say[x.sicil]); })); }));
    }
    if(secim.zaman) bolum('zaman','Zamanı gelenler (bugünkü kayda göre)','Zamanı gelenler',[sut('Firma',28),sut('Şube',18),sut('Konu',22),sut('Ne',40),sut('Tarih',13),sut('Durum',18),sut('Açıklama',40)],zaman.map(function(o){ return o.s; }),'Seçilen süre ve konularda zamanı gelen iş görünmüyor.');
    if(firmaB) bolum('firma',firmaB.ad,firmaB.kisa,firmaB.s,firmaB.r);
    if(secim.kisi){
      if(adVar) bolum('kisi','Kişiler ve eğitim durumu','Kişiler',[sut('Firma',28),sut('Şube',18),sut('Ad soyad',28),sut('Görev',20),sut('İşe giriş',13),sut('Son eğitim',13),sut('Yenileme',13),sut('Durum',22)],kisiSatir,'Seçime uyan kişi yok.');
      else bolum('kisi','Kişi sayıları ve eğitim durumu','Kişiler',[sut('Firma',32),sut('Şube',20),sut('Kişi',9)].concat(KDURUM.map(function(k){ return sut(k[1],14); })),kisiSatir,'Seçime uyan kişi yok.');
    }
    if(secim.hizmet) bolum('hizmet','Hizmet kayıtları','Hizmet',[sut('Firma',32),sut('Şube',20),sut('Hizmet tarihi',14),sut('Eğitim tarihi',13),sut('Eğitim alan',9),sut('Eğitim almayan',10)].concat(GOREV.map(function(p){ return sut('Görevli: '+p[1],12); })).concat([sut('Tatbikat',20)]).concat(adVar?[sut('Eğitime katılanlar',40),sut('Ekipte adı geçenler',32)]:[]),hizmetSatir.map(function(o){ return o.s; }),d?'Bu dönemde hizmet kaydı yok.':'Hizmet kaydı yok.');
    if(secim.uyg){
      var us=[sut('Firma',28),sut('Şube',18),sut('Tespit',15),sut('Uygunsuzluk',45),sut('Öneri',40),sut('Önem',10),sut('Termin',15),sut('Durum',18),sut('Kapatma',15),sut('Açıklama',30)];
      if(irt) us.push(sut('Sorumlu',18));
      function al2(a){ return a.map(function(o){ return o.s; }); }
      bolum('uyg',d?'Dönemde tespit edilen uygunsuzluklar':'Uygunsuzluklar',d?'Dönem uygunsuzluk':'Uygunsuzluk',us,al2(ic),d?'Bu dönemde tespit edilen uygunsuzluk yok.':'Uygunsuzluk yok.');
      if(d){
        bolum('uyg','Dönem dışında tespit edilmiş, hâlâ açık uygunsuzluklar','Dönem dışı açık',us,al2(dis),'Dönem dışında açık uygunsuzluk yok.');
        if(tsz.length) bolum('uyg','Tespit tarihi okunamayan uygunsuzluklar','Tarihsiz',us,al2(tsz));
      }
    }
    if(secim.belge){
      if(turler.length<=4){
        var ps=[sut('Firma',34),sut('Şube',24)].concat(turler.map(function(t){ return sut(t[1],24); }));
        var prow=belgePivS.map(function(sic){ return adlar(sic).concat(turler.map(function(t){ return (pivTum[sic]&&pivTum[sic][t[1]])||belgePiv[sic][t[1]]||'—'; })); });
        prow.sort(function(a,b){ return H.trd(a[0]+' '+a[1]).localeCompare(H.trd(b[0]+' '+b[1]),'tr'); });
        bolum('belge','Belge durumu: her şube tek satır (bugün itibarıyla)','Belge durumu',ps,prow,'Eksik, yaklaşan veya kontrol edilecek belge görünmüyor.');
      } else if(secim.belge) bolum('belge','Belge durumu (bugün itibarıyla; döneme bağlı değil)','Belge durumu',[sut('Firma',32),sut('Şube',20),sut('Belge',24),sut('Durum',22),sut('Açıklama',45),sut('Son dosya tarihi',14)],belgeSatir,'Eksik, yaklaşan veya kontrol edilecek belge görünmüyor.');
    }
    /* Uygulamada tutulan kayıtlar (bu cihaz): ziyaret formundan kalan işler, kontrol ve ölçüm, kaza/DÖF. Şube eşleşmesi firma|şube anahtarıyladır. */
    if(secim.kalan||secim.kontrol||secim.kaza){
      var uyeler={}; L.forEach(function(x){ var l=V.lk.byRec[x.sicil]; if(!l) return; var key=l.fid+'|'+(l.sube||''); if(!uyeler[key]) uyeler[key]=x; });
      var bugunT=T.today();
      function yerSat(key){ var x=uyeler[key]; return x?adlar(x.sicil):null; }
      if(secim.kalan&&window.Ziyaret){
        var zg={}; Ziyaret.oku().list.forEach(function(z){ if(z.silindi) return; var k=z.fid+'|'+(z.sube||''); if(uyeler[k]&&(!zg[k]||String(z.tarih)>String(zg[k].tarih))) zg[k]=z; });
        var ks=[]; Object.keys(zg).forEach(function(k){ var z=zg[k]; Ziyaret.kalanlar(z).forEach(function(m){ ks.push({k:yerSat(k),t:z.tarih,r:yerSat(k).concat([H.vTr(z.tarih),Ziyaret.adimAd(m.kod),m.not||'',m.tarih?H.vTr(m.tarih):''])}); }); });
        ks.sort(sirala);
        bolum('kalan','Ziyaret formundan kalan işler (son ziyaret kaydına göre)','Kalan işler',[sut('Firma',32),sut('Şube',20),sut('Son ziyaret',13),sut('Kalan iş',36),sut('Not',36),sut('İlk yazıldığı tarih',14)],ks.map(function(o){ return o.r; }),'Son ziyaret formunda kalan iş yok.');
      }
      if(secim.kontrol&&window.Kontrol){
        var kr=[]; Kontrol.oku().list.forEach(function(c){ if(c.silindi) return; var k=c.fid+'|'+(c.sube||''); var y=yerSat(k); if(!y) return; var st=Kontrol.durum(c,bugunT);
          var dm=st.k==='gec'?'Süresi geçmiş':st.k==='yak'?'Yaklaşıyor':st.k==='ileri'?'Süresi var':st.k==='kon'?'Tarihleri kontrol edin':'Sonraki tarih bilinmiyor';
          kr.push({k:y,t:st.d||'9999',r:y.concat([Kontrol.ad(c),c.son?H.vTr(c.son):'',st.d?H.vTr(st.d):'',dm])}); });
        kr.sort(function(a,b){ return String(a.t).localeCompare(String(b.t))||sirala(a,b); });
        bolum('kontrol','Kontrol ve ölçüm takibi (bugünkü durum)','Kontrol ve ölçüm',[sut('Firma',32),sut('Şube',20),sut('Kontrol',30),sut('Son kontrol',14),sut('Sonraki tarih',14),sut('Durum',22)],kr.map(function(o){ return o.r; }),'Bu firma/şubeler için kontrol ve ölçüm kaydı yok.');
      }
      if(secim.kaza&&window.Kaza){
        var zr=[]; Kaza.oku().list.forEach(function(c){ if(c.silindi) return; var k=c.fid+'|'+(c.sube||''); var y=yerSat(k); if(!y) return; if(c.durum==='kapali'&&!icinde(c.tarih||'')) return;
          var ac=c.durum!=='kapali', ge=ac&&c.termin&&c.termin<bugunT;
          zr.push({k:y,t:c.tarih||'',r:y.concat([c.tarih?H.vTr(c.tarih):'',c.sonuc||'',(c.olay||'').slice(0,160),ge?'Açık, süresi geçmiş':ac?'Açık':'Kapandı',c.termin?H.vTr(c.termin):'',c.sorumlu||''].concat(adVar?[c.ad||'']:[]))}); });
        zr.sort(sirala);
        bolum('kaza','İş kazası ve ramak kala / DÖF kayıtları','Kaza ve DÖF',[sut('Firma',32),sut('Şube',20),sut('Tarih',13),sut('Sonuç',18),sut('Olay',50),sut('Durum',20),sut('DÖF termini',14),sut('Sorumlu',20)].concat(adVar?[sut('Kazazede',24)]:[]),zr.map(function(o){ return o.r; }),'Kaza veya ramak kala kaydı yok.');
      }
      notlar0.push('Ziyaret kalan işleri, kontrol ve ölçüm ile kaza kayıtları bu cihazdaki uygulama kayıtlarından alınır; Teksen verisi değildir.');
    }

    var an=simdi||new Date(), notlar=[]; notlar0.forEach(function(n){ notlar.push(n); });
    notlar.push('Rapor tarihi: '+an.toLocaleString('tr-TR'));
    notlar.push('Dönem: '+(d?H.vTr(d.bas)+' – '+H.vTr(d.son):'Tüm zamanlar')+(secim.hizmet||secim.uyg?(d?' (hizmette hizmet tarihine, uygunsuzlukta tespit tarihine göre; açık/kapalı durumu bugünkü kayda göredir)':''):''));
    var son=V.data.meta.filter(function(m){ return m.k==='son'; })[0], t=son&&son.t?new Date(son.t):null;
    notlar.push('Teksen verisinin son alınma tarihi: '+(t&&!isNaN(t)?t.toLocaleString('tr-TR'):'bilinmiyor'));
    if(son&&son.R&&son.R.kismi) notlar.push(secim.paylasim?'DİKKAT: Son veri alımı kısmiydi. Bazı bilgiler daha eski olabilir.':'DİKKAT: Son alım kısmiydi ('+son.R.kismi+'). Diğer bilgiler daha eski olabilir.');
    notlar.push('Sayılar bu cihazda kayıtlı Teksen verisinden hesaplanır.'+(secim.kisi||(secim.zaman&&zk.kisiEgitim)?' Kişi bilgileri bu cihazdaki personel listesinden alınır.':''));
    if(adVar&&(secim.firma||secim.hizmet||secim.kisi||(secim.zaman&&zk.kisiEgitim))) notlar.push('DİKKAT: Bu raporda kişi adları olabilir. Yalnız yetkili kişilerle paylaşın.');
    if(kisiDis&&!secim.paylasim) notlar.push('Teksen kaydı olmayan firma/şubelerdeki '+kisiDis+' kişi rapora alınmadı.');
    if(secim.uyg){
      var uz=[]; if(uDurum!=='tum') uz.push({acik:'yalnız açık',kapali:'yalnız kapalı',gec:'yalnız termini geçmiş açık'}[uDurum]);
      var cik=Object.keys(onemDisi).filter(function(k){ return onemDisi[k]; }); if(cik.length) uz.push('şu önem dereceleri hariç: '+cik.join(', '));
      if(top('uElle')||top('disElle')) notlar.push('“Uygulamada kapalı işaretlendi” kayıtları Teksen’de açık görünür; kapatma tarihi uygulamada elle yazılmıştır. Açık sayılarına girmez, Teksen’de kapanmış kayıtlardan ayrı sayılır.');
      if(uz.length) notlar.push('Uygunsuzluk süzgeci: '+uz.join('; ')+'. Uygunsuzluk sayıları bu süzgece göredir.');
    }
    if(secim.belge){
      var bs=BDURUM.filter(function(k){ return bDurum[k[0]]; }).map(function(k){ return k[1]; });
      notlar.push('Belge durumu listesi: '+bs.join(', ')+(turler.length<H.DTYPES.length?'. Belge türleri: '+turler.map(function(t){ return t[1]; }).join(', '):'')+'.');
      if(!bDurum.eksik||!bDurum.kontrol) notlar.push('Belge özetinde seçilmeyen durumlar sayılmaz.');
    }
    if(secim.zaman){
      notlar.push('Zamanı gelenler döneme bağlı değildir; '+[uf.gecikmis?'gecikmiş/eksik olanlar':'',uf.ileri?H.vTr(uf.son)+' tarihine kadar yaklaşanlar':''].filter(Boolean).join(' ve ')+' listelenir. Tarihler uygulamanın uyarı kurallarıyla hesaplanır; güncel mevzuattan ayrıca doğrulanmalıdır.'+(zk.belge&&turler.length<H.DTYPES.length?' Belge türleri: '+turler.map(function(t){ return t[1]; }).join(', ')+'.':''));
      var a=[];
      if(zAtla.belgeYok) a.push(zAtla.belgeYok+' kaydın belge bilgisi yok'); if(zAtla.belgeBil) a.push(zAtla.belgeBil+' belgenin tarihi okunamadı');
      if(zAtla.periyot) a.push(zAtla.periyot+' kaydın ziyaret periyodu bilinmiyor'); if(zAtla.egSinif) a.push(zAtla.egSinif+' kaydın eğitim yenileme süresi hesaplanamadı');
      if(zAtla.hizmetYok) a.push(zAtla.hizmetYok+' kayıtta görevlendirme karşılaştırılacak hizmet kaydı yok'); if(zAtla.kisiSinif) a.push(zAtla.kisiSinif+' kişide tehlike sınıfı bilinmiyor');
      if(zAtla.terminYok) a.push(zAtla.terminYok+' açık uygunsuzluğun termini yok veya okunamadı');
      if(a.length) notlar.push('DİKKAT: Zamanı gelenler listesine giremeyenler: '+a.join('; ')+'.');
    }
    if(secim.il||secim.tehlike) notlar.push('Süzgeç: '+[secim.il?'il '+secim.il:'',secim.tehlike?TEHLIKE[secim.tehlike]||secim.tehlike:''].filter(Boolean).join(', ')+' (seçilen '+secilen+' kaydın '+L.length+' tanesi uyuyor).');
    if(!secim.pasif&&B.pasifAtlanan&&!secim.paylasim) notlar.push('Pasif veya arşivdeki '+B.pasifAtlanan+' kayıt rapora alınmadı.');
    if(secilen<B.liste.length&&!secim.paylasim) notlar.push((B.liste.length-secilen)+' firma/şube kaydı seçilmedi.');
    return {baslik:'İSG Raporu',notlar:notlar,bolumler:bolumler,genel:genel,dosyaAdi:'isg-raporu-'+bugun};
  }

  /* ---- Diziliş, sütun seçimi ve firmaya ayrı dosya ----
     secim ek alanları: dizi: 'karisik'|'firma'|'sube', yeniSayfa, gizli:{'Firma':true,'Şube':true,'bölümKimliği|Sütun adı':true}
     'Firma' ve 'Şube' bütün tablolarda geçerlidir. Gizlenen sütunun verisi dosyaya hiç yazılmaz. */
  function sutunAnahtari(b,ad){ return ad==='Firma'||ad==='Şube'?ad:b.id+'|'+ad; }

  /* Seçili ve süzgece uyan kayıtları firmaya ya da şubeye göre toplar. Firma: uygulamadaki firma bağı; bağ yoksa Teksen adı. */
  function firmaGruplari(V,secim,tur){
    var L=birimler(V,secim.pasif).liste.filter(function(x){ return secim.siciller[x.sicil]&&suzgecUyar(x,secim.il,secim.tehlike); }), G={}, sira=[];
    L.forEach(function(x){
      var l=V.lk.byRec[x.sicil], a=tur==='sube'?(l?'y:'+l.fid+'|'+l.sube:'s:'+x.sicil):(l?'f:'+l.fid:'a:'+x.ad);
      if(!G[a]){ G[a]={uyeler:[]}; sira.push(a); }
      G[a].uyeler.push(x);
    });
    return sira.map(function(a){
      var u=G[a].uyeler, ads=u.map(function(x){ return String(x.ad).trim(); }), on=ads.map(function(n){ var i=n.lastIndexOf(' - '); return i>0?n.slice(0,i):n; });
      var firma=ads.length>1&&on.every(function(n){ return n===on[0]; })?on[0]:ads.slice().sort(function(p,q){ return p.length-q.length; })[0];
      var subeler=u.map(function(x){ return x.sube; }).filter(function(n,i,t){ return n&&t.indexOf(n)===i; }), sic={};
      u.forEach(function(x){ sic[x.sicil]=true; });
      return {firma:firma,sube:subeler.join(', '),siciller:sic};
    });
  }

  /* Bölüm başlıkları. Gizlenen firma ya da şube adı başlıkta da yazılmaz. */
  function basliklar(G,tur,gizli){
    var gor={};
    return G.map(function(g,i){
      var p=[]; if(!gizli.Firma) p.push(g.firma); if(tur==='sube'&&!gizli['Şube']&&g.sube&&!(p.length&&H.trd(p[0]).slice(-(g.sube.length+3))===' - '+H.trd(g.sube))) p.push(g.sube);
      var ad=p.join(' · ')||(tur==='sube'?'Şube / kayıt ':'Firma ')+(i+1);
      gor[ad]=(gor[ad]||0)+1;
      return gor[ad]>1?ad+' ('+gor[ad]+')':ad;
    });
  }

  function sutunAyikla(bolumler,gizli,atilan){
    var out=[];
    bolumler.forEach(function(b){
      if(b.id==='ozet'){ out.push(b); return; }
      var kalan=[]; b.sutunlar.forEach(function(c,j){ if(!gizli[sutunAnahtari(b,c.ad)]) kalan.push(j); });
      if(kalan.length===b.sutunlar.length){ out.push(b); return; }
      atilan.var=true;
      /* Yalnız firma/şube sütunu kalan tablo anlamlı değildir ama kullanıcının seçimidir; hiç sütun kalmazsa tablo yazılmaz */
      if(!kalan.length){ atilan.bolum[b.ad]=1; return; }
      out.push({id:b.id,ad:b.ad,kisa:b.kisa,bos:b.bos,sutunlar:kalan.map(function(j){ return b.sutunlar[j]; }),satirlar:b.satirlar.map(function(r){ return kalan.map(function(j){ return r[j]; }); })});
    });
    return out;
  }

  function kopya(o,ek){ var y={}; Object.keys(o).forEach(function(k){ y[k]=o[k]; }); Object.keys(ek).forEach(function(k){ y[k]=ek[k]; }); return y; }

  /* Tek dosyanın içeriği. Karışık dizilişte ve sütun gizlenmemişse hazirla() sonucu aynen döner. */
  function duzenle(V,secim,bugun,simdi){
    var R=hazirla(V,secim,bugun,simdi), gizli=secim.gizli||{}, tur=secim.dizi||'karisik', atilan={var:false,bolum:{}};
    if(tur==='firma'||tur==='sube'){
      var G=firmaGruplari(V,secim,tur), ad=basliklar(G,tur,gizli);
      R.parcalar=G.map(function(g,i){
        var P=hazirla(V,kopya(secim,{siciller:g.siciller,paylasim:true}),bugun,simdi);
        return {ad:ad[i],bolumler:sutunAyikla(P.bolumler.filter(function(b){ return b.id!=='sayilar'; }),gizli,atilan)};
      });
      R.bolumler=R.bolumler.filter(function(b){ return b.id==='ozet'||b.id==='sayilar'; });
      R.yeniSayfa=!!secim.yeniSayfa;
      R.notlar.push('Diziliş: '+(tur==='firma'?'firma firma':'şube şube')+' ('+G.length+' bölüm).');
    }
    R.bolumler=sutunAyikla(R.bolumler,gizli,atilan);
    if(atilan.var) R.notlar.push('Seçime göre bazı sütunlar rapora yazılmadı.'+(Object.keys(atilan.bolum).length?' Sütunu kalmayan tablolar: '+Object.keys(atilan.bolum).join(', ')+'.':''));
    return R;
  }

  function dosyaParcasi(s){
    return H.trd(String(s||'')).replace(/[çğıöşüâîû]/g,function(c){ return 'cgiosuaiu'['çğıöşüâîû'.indexOf(c)]; }).replace(/̇/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,50).replace(/-+$/,'');
  }

  /* Her firmaya ayrı rapor. Her rapor yalnız o firmanın kayıtlarıyla baştan hazırlanır. */
  function firmayaAyri(V,secim,bugun,simdi){
    hazirla(V,secim,bugun,simdi); /* seçim hatalıysa burada durur */
    var gizli=secim.gizli||{}, G=firmaGruplari(V,secim,'firma'), ad=basliklar(G,'firma',gizli), kullanilan={};
    return G.map(function(g,i){
      var R=duzenle(V,kopya(secim,{siciller:g.siciller,paylasim:true}),bugun,simdi);
      var kok=(gizli.Firma?'':dosyaParcasi(g.firma))||'firma-'+(i+1), a=kok, n=1;
      while(kullanilan[a]){ n++; a=kok+'-'+n; }
      kullanilan[a]=1;
      if(!gizli.Firma) R.baslik+=' — '+ad[i];
      R.dosyaAdi='isg-raporu-'+a+'-'+bugun;
      return R;
    });
  }

  /* Ayrı dosyaları tek zip içinde verir. uret: excel ya da word */
  function paket(raporlar,uzanti,uret,tur){
    var zip=new window.JSZip();
    return raporlar.reduce(function(p,R){ return p.then(function(){ return uret(R,'uint8array').then(function(veri){ zip.file(R.dosyaAdi+uzanti,veri); }); }); },Promise.resolve())
      .then(function(){ return zip.generateAsync({type:tur||'blob',compression:'STORE',mimeType:'application/zip'}); });
  }

  function onemAdi(s){ return String(s==null?'':s).trim()||'Belirtilmemiş'; }
  function suzgecUyar(x,il,tehlike){ return (!il||String(x.r.il||'').trim()===il)&&(!tehlike||String(x.r.tehlike||'')===tehlike); }

  /* ---- Dosya üretimi ---- */
  function x(s){ return String(s==null?'':s).replace(/[^\u0009\u000A\u000D -퟿-�\uD800-\uDFFF]/g,'').replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])/g,'').replace(/(^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/g,'$1').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  var BAS='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  var PR='http://schemas.openxmlformats.org/package/2006/relationships', OR='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  function iliskiler(l){ return BAS+'<Relationships xmlns="'+PR+'">'+l.map(function(r,i){ return '<Relationship Id="rId'+(i+1)+'" Type="'+OR+'/'+r[0]+'" Target="'+r[1]+'"/>'; }).join('')+'</Relationships>'; }
  function turler(l){ return BAS+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+l.map(function(o){ return '<Override PartName="'+o[0]+'" ContentType="application/vnd.openxmlformats-officedocument.'+o[1]+'+xml"/>'; }).join('')+'</Types>'; }
  function harf(i){ var s=''; i++; while(i){ i--; s=String.fromCharCode(65+i%26)+s; i=Math.floor(i/26); } return s; }

  function excel(R,tur){
    var zip=new window.JSZip(), S='http://schemas.openxmlformats.org/spreadsheetml/2006/main', sayfalar=[];
    function hucre(ref,v,st){
      if(typeof v==='number') return '<c r="'+ref+'" s="'+st+'"><v>'+v+'</v></c>';
      return '<c r="'+ref+'" s="'+st+'" t="inlineStr"><is><t xml:space="preserve">'+x(String(v==null?'':v).slice(0,32000))+'</t></is></c>';
    }
    function yaz(adi,genislik,satirlar,dondur,suzgec,kirilim){
      var i=sayfalar.length;
      var xml=BAS+'<worksheet xmlns="'+S+'"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0">'+(dondur?'<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>':'')+'</sheetView></sheetViews><cols>'+genislik.map(function(g,j){ return '<col min="'+(j+1)+'" max="'+(j+1)+'" width="'+g+'" customWidth="1"/>'; }).join('')+'</cols><sheetData>'+satirlar.join('')+'</sheetData>'
        +(suzgec?'<autoFilter ref="'+suzgec+'"/>':'')+'<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToHeight="0"/></worksheet>';
      zip.file('xl/worksheets/sheet'+(i+1)+'.xml',xml); sayfalar.push(adi.replace(/[\\\/?*\[\]:]/g,' ').slice(0,31).replace(/^'+|'+$/g,' '));
    }
    function yazici(){
      var o={satirlar:[],no:0,gen:[]};
      o.sat=function(h,st){ o.no++; o.satirlar.push('<row r="'+o.no+'">'+h.map(function(v,j){ return hucre(harf(j)+o.no,v,st); }).join('')+'</row>'); };
      o.genislet=function(b){ b.sutunlar.forEach(function(c,j){ o.gen[j]=Math.max(o.gen[j]||0,c.gen); }); };
      o.bas=function(){ o.sat([R.baslik],3); R.notlar.forEach(function(n){ o.sat([n],0); }); o.sat([''],0); };
      /* Aynı sayfada alt alta tablo: her tablonun üstüne adı yazılır */
      o.tablo=function(b){ o.sat([b.ad],4); o.genislet(b); o.sat(b.sutunlar.map(function(c){ return c.ad; }),1); b.satirlar.forEach(function(r){ o.sat(r,2); }); if(!b.satirlar.length) o.sat([b.bos],0); o.sat([''],0); };
      return o;
    }
    R.bolumler.forEach(function(b,i){
      var o=yazici();
      if(i===0) o.bas();
      o.genislet(b); o.sat(b.sutunlar.map(function(c){ return c.ad; }),1); var baslikNo=o.no;
      b.satirlar.forEach(function(r){ o.sat(r,2); });
      if(!b.satirlar.length) o.sat([b.bos],0);
      yaz(b.kisa,o.gen,o.satirlar,!!i,i&&b.satirlar.length?'A'+baslikNo+':'+harf(b.sutunlar.length-1)+o.no:'');
    });
    if(R.parcalar){
      var ortak=null;
      R.parcalar.forEach(function(p,i){
        var o=R.yeniSayfa?yazici():(ortak||(ortak=yazici()));
        o.sat([p.ad],3); p.bolumler.forEach(o.tablo);
        if(R.yeniSayfa) yaz((i+1)+'. '+p.ad,o.gen,o.satirlar);
      });
      if(ortak) yaz('Rapor',ortak.gen,ortak.satirlar);
    }
    zip.file('[Content_Types].xml',turler([['/xl/workbook.xml','spreadsheetml.sheet.main'],['/xl/styles.xml','spreadsheetml.styles']].concat(sayfalar.map(function(_,i){ return ['/xl/worksheets/sheet'+(i+1)+'.xml','spreadsheetml.worksheet']; }))));
    zip.file('_rels/.rels',iliskiler([['officeDocument','xl/workbook.xml']]));
    zip.file('xl/_rels/workbook.xml.rels',iliskiler(sayfalar.map(function(_,i){ return ['worksheet','worksheets/sheet'+(i+1)+'.xml']; }).concat([['styles','styles.xml']])));
    zip.file('xl/workbook.xml',BAS+'<workbook xmlns="'+S+'" xmlns:r="'+OR+'"><sheets>'+sayfalar.map(function(a,i){ return '<sheet name="'+x(a)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>'; }).join('')+'</sheets></workbook>');
    zip.file('xl/styles.xml',BAS+'<styleSheet xmlns="'+S+'"><fonts count="4"><font><sz val="10"/><name val="Calibri"/></font><font><b/><sz val="10"/><name val="Calibri"/></font><font><b/><sz val="14"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFDCE6F8"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"/><right style="thin"/><top style="thin"/><bottom style="thin"/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>');
    return zip.generateAsync({type:tur||'blob',compression:'DEFLATE',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  }

  function word(R,tur){
    var zip=new window.JSZip(), GEN=15700; /* yatay A4, yazı alanı (twip) */
    function p(metin,o){
      o=o||{}; var rp=(o.kalin?'<w:b/>':'')+(o.boy?'<w:sz w:val="'+o.boy+'"/><w:szCs w:val="'+o.boy+'"/>':'');
      return '<w:p><w:pPr>'+(o.stil?'<w:pStyle w:val="'+o.stil+'"/>':'')+(o.yeniSayfa?'<w:pageBreakBefore/>':'')+'<w:spacing w:before="0" w:after="'+(o.ara!=null?o.ara:60)+'"/></w:pPr><w:r>'+(rp?'<w:rPr>'+rp+'</w:rPr>':'')+'<w:t xml:space="preserve">'+x(metin)+'</w:t></w:r></w:p>';
    }
    function tablo(b){
      var top=b.sutunlar.reduce(function(a,c){ return a+c.gen; },0), gen=b.sutunlar.map(function(c){ return Math.floor(GEN*c.gen/Math.max(top,100)); });
      var boy=b.sutunlar.length>8?14:17;
      function satir(h,bas){ return '<w:tr>'+(bas?'<w:trPr><w:tblHeader/></w:trPr>':'')+h.map(function(v,j){ return '<w:tc><w:tcPr><w:tcW w:w="'+gen[j]+'" w:type="dxa"/>'+(bas?'<w:shd w:val="clear" w:color="auto" w:fill="DCE6F8"/>':'')+'</w:tcPr>'+String(v==null?'':v).split(/\r?\n/).map(function(m){ return p(m,{boy:boy,kalin:bas,ara:0}); }).join('')+'</w:tc>'; }).join('')+'</w:tr>'; }
      var kenar=['top','left','bottom','right','insideH','insideV'].map(function(k){ return '<w:'+k+' w:val="single" w:sz="4" w:space="0" w:color="9AA4B5"/>'; }).join('');
      return '<w:tbl><w:tblPr><w:tblW w:w="'+gen.reduce(function(a,c){ return a+c; },0)+'" w:type="dxa"/><w:tblBorders>'+kenar+'</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="60" w:type="dxa"/><w:right w:w="60" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>'+gen.map(function(g){ return '<w:gridCol w:w="'+g+'"/>'; }).join('')+'</w:tblGrid>'+satir(b.sutunlar.map(function(c){ return c.ad; }),true)+b.satirlar.map(function(r){ return satir(r,false); }).join('')+'</w:tbl>';
    }
    function bolumYaz(b,stil){ return p(b.ad+(b.kisa==='Özet'?'':' ('+b.satirlar.length+' satır)'),{stil:stil})+(b.satirlar.length?tablo(b):p(b.bos,{boy:18})); }
    var govde=p(R.baslik,{stil:'Title'})+R.notlar.map(function(n){ return p(n,{boy:18,ara:20}); }).join('')+R.bolumler.map(function(b){ return bolumYaz(b,'Heading1'); }).join('')
      +(R.parcalar||[]).map(function(pr){ return p(pr.ad,{stil:'Heading1',yeniSayfa:R.yeniSayfa})+pr.bolumler.map(function(b){ return bolumYaz(b,'Heading2'); }).join(''); }).join('');
    if(R.imzalar&&R.imzalar.length){
      var ig=Math.floor(GEN/R.imzalar.length);
      govde+=p('',{ara:120})+'<w:tbl><w:tblPr><w:tblW w:w="'+ig*R.imzalar.length+'" w:type="dxa"/><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>'+R.imzalar.map(function(){ return '<w:gridCol w:w="'+ig+'"/>'; }).join('')+'</w:tblGrid><w:tr><w:trPr><w:cantSplit/></w:trPr>'+R.imzalar.map(function(i){ return '<w:tc><w:tcPr><w:tcW w:w="'+ig+'" w:type="dxa"/></w:tcPr>'+p(i[0],{kalin:true,boy:20,ara:20})+p(i[1]||'',{boy:18,ara:20})+p('İmza',{boy:18,ara:600})+'</w:tc>'; }).join('')+'</w:tr></w:tbl>'+p('',{ara:0});
    }
    var W='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
    zip.file('[Content_Types].xml',turler([['/word/document.xml','wordprocessingml.document.main'],['/word/styles.xml','wordprocessingml.styles']]));
    zip.file('_rels/.rels',iliskiler([['officeDocument','word/document.xml']]));
    zip.file('word/_rels/document.xml.rels',iliskiler([['styles','styles.xml']]));
    zip.file('word/document.xml',BAS+'<w:document xmlns:w="'+W+'"><w:body>'+govde+'<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="567" w:right="567" w:bottom="567" w:left="567" w:header="284" w:footer="284" w:gutter="0"/></w:sectPr></w:body></w:document>');
    function stil(id,ad,boy,once){ return '<w:style w:type="paragraph" w:styleId="'+id+'"><w:name w:val="'+ad+'"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="'+once+'" w:after="100"/>'+(id==='Heading1'?'<w:outlineLvl w:val="0"/>':id==='Heading2'?'<w:outlineLvl w:val="1"/>':'')+'</w:pPr><w:rPr><w:b/><w:sz w:val="'+boy+'"/><w:szCs w:val="'+boy+'"/></w:rPr></w:style>'; }
    zip.file('word/styles.xml',BAS+'<w:styles xmlns:w="'+W+'"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri" w:eastAsia="Calibri"/><w:sz w:val="20"/><w:szCs w:val="20"/><w:lang w:val="tr-TR"/></w:rPr></w:rPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>'+stil('Title','Title',32,0)+stil('Heading1','heading 1',24,220)+stil('Heading2','heading 2',21,160)+'</w:styles>');
    return zip.generateAsync({type:tur||'blob',compression:'DEFLATE',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
  }

  /* PDF: rapor yazdırma alanına çizilir, tarayıcının yazdırma ekranından "PDF olarak kaydet" seçilir */
  function yazdirAlani(R){
    var y=document.getElementById('yazdir');
    if(!y){ y=document.createElement('div'); y.id='yazdir'; document.body.appendChild(y); }
    y.textContent='';
    function el(t,v,yer){ var e=document.createElement(t); if(v!=null) e.textContent=String(v); (yer||y).appendChild(e); return e; }
    el('h1',R.baslik); R.notlar.forEach(function(n){ el('p',n); });
    function bolumYaz(b,baslik){
      el(baslik,b.ad+(b.kisa==='Özet'?'':' ('+b.satirlar.length+' satır)'));
      if(!b.satirlar.length){ el('p',b.bos); return; }
      var t=el('table'); if(b.sutunlar.length>8) t.className='sik';
      var top=b.sutunlar.reduce(function(a,c){ return a+c.gen; },0), cg=el('colgroup',null,t);
      b.sutunlar.forEach(function(c){ el('col',null,cg).style.width=(100*c.gen/Math.max(top,100))+'%'; });
      var th=el('tr',null,el('thead',null,t)); b.sutunlar.forEach(function(c){ el('th',c.ad,th); });
      var tb=el('tbody',null,t); b.satirlar.forEach(function(r){ var tr=el('tr',null,tb); r.forEach(function(v){ var td=el('td',v,tr); if(/^\d{2}\.\d{2}\.\d{4}$/.test(v)) td.className='gun'; }); });
    }
    R.bolumler.forEach(function(b){ bolumYaz(b,'h2'); });
    (R.parcalar||[]).forEach(function(p){ var h=el('h2',p.ad); h.className=R.yeniSayfa?'parca yeni-sayfa':'parca'; p.bolumler.forEach(function(b){ bolumYaz(b,'h3'); }); });
    return y;
  }
  var eskiBaslik=null;
  function yazdir(R){
    yazdirAlani(R);
    if(eskiBaslik===null) eskiBaslik=document.title;
    document.title=R.dosyaAdi; /* PDF dosyasının önerilen adı */
    window.print();
  }
  window.addEventListener('afterprint',function(){ if(eskiBaslik!==null){ document.title=eskiBaslik; eskiBaslik=null; } });

  function indir(blob,ad){
    var a=document.createElement('a'), u=URL.createObjectURL(blob); a.href=u; a.download=ad; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); },60000);
  }

  function alanSil(){ var y=document.getElementById('yazdir'); if(y) y.remove(); }
  /* Başka sayfaya geçilince eski rapor yazdırılmasın */
  window.addEventListener('hashchange',alanSil);

  /* ---- Ekran ---- */
  /* Seçimler, sayfa yenilenince (ör. yazdırma ekranından dönünce) kaybolmasın */
  var S={firma:false,hizmet:false,uyg:false,belge:false,kalan:false,kontrol:false,kaza:false,irtibat:false,pasif:false,cikarilan:{},tur:'tum',bas:'',son:'',acik:false,ara:'',
    adlar:false,il:'',tehlike:'',uDurum:'tum',onemDisi:{},bDurum:{eksik:true,yak:true,kontrol:true},turDisi:{},kisi:false,kisiDisi:{},
    zaman:false,zk:{belge:true,ziyaret:true,egitim:true,kisiEgitim:true,termin:true,gorev:true},ufuk:'30',ufukTarih:'',gecikmis:true,
    dizi:'karisik',yeniSayfa:true,ayri:false,gizli:{},sutunAcik:false,hazirAd:''};

  /* Tek dokunuşla hazır raporlar. Firma/şube seçimi, il ve tehlike süzgeci değişmez. Kişi adı ve irtibat her seferinde kapanır. */
  var HAZIR=[
    ['Zamanı gelenler (30 gün)',{zaman:true,ufuk:'30',gecikmis:true}],
    ['Eksik evrak',{belge:true,bDurum:{eksik:true,kontrol:true,verisiz:true}}],
    ['Açık uygunsuzluklar',{uyg:true,uDurum:'acik'}],
    ['Firma dosyası (bu yıl)',{firma:true,hizmet:true,uyg:true,belge:true,tur:'buyil',dizi:'firma'}],
    ['Ziyaretten kalan işler',{kalan:true}],
    ['Kontrol ve ölçüm',{kontrol:true}],
    ['Kaza ve DÖF',{kaza:true,tur:'tum'}],
    ['Geçen ayın çalışması',{hizmet:true,uyg:true,tur:'gecenay',dizi:'firma'}]
  ];
  function hazirUygula(ad){
    var h=HAZIR.filter(function(x){ return x[0]===ad; })[0]; if(!h) return;
    var temel={firma:false,hizmet:false,uyg:false,belge:false,kalan:false,kontrol:false,kaza:false,kisi:false,zaman:false,irtibat:false,adlar:false,tur:'tum',uDurum:'tum',onemDisi:{},
      bDurum:{eksik:true,yak:true,kontrol:true},turDisi:{},kisiDisi:{},zk:{belge:true,ziyaret:true,egitim:true,kisiEgitim:true,termin:true,gorev:true},
      ufuk:'30',gecikmis:true,dizi:'karisik',yeniSayfa:true,ayri:false,gizli:{},hazirAd:ad};
    Object.keys(temel).forEach(function(k){ S[k]=temel[k]; });
    Object.keys(h[1]).forEach(function(k){ var v=h[1][k]; S[k]=v&&typeof v==='object'?JSON.parse(JSON.stringify(v)):v; });
  }

  /* Raporlar girişi: önce firma/şube, sonra rapor seçenekleri. Seçim hiçbir kaydı değiştirmez. */
  function sayfa(UI,a,b,c){
    var E=UI.E, V=UI.veri(), ana=document.getElementById('ana');
    var L=birimler(V,false).liste;
    function sec(f){ S.cikarilan={}; L.forEach(function(o){ if(!f(o)) S.cikarilan[o.sicil]=true; }); S.hazirAd=''; }
    if(!V.data.f.length||!L.length){ form(UI); return; }
    var gh=H.grupHarita(L.map(function(o){ return o.ad; })), GR={}, ks=[];
    L.forEach(function(o){ var k=gh(o.ad); if(!GR[k]){ GR[k]=[]; ks.push(k); } GR[k].push(o); });
    function ad(k){ return GR[k].map(function(o){ return o.ad; }).sort(function(p,q){ return p.length-q.length; })[0]; }
    if(!a){
      UI.sayfa('Raporlar','Raporun hangi firma için olacağını seçin.');
      var g=UI.izgara();
      UI.kutu(g,{ad:'Tüm firmalar',alt:L.length+' şube · seçenekleri sonra daralt',tik:function(){ sec(function(){ return true; }); form(UI,[['Raporlar','#raporlar']]); }});
      UI.kutu(g,{ad:'Bir firma veya şube',alt:'önce firmayı seçin',href:'#raporlar/firma'});
      return;
    }
    if(a==='firma'){
      UI.sayfa('Rapor: firma seçin','Firmayı seçin.',[['Raporlar','#raporlar']]);
      var q=E('input','ara'); q.type='search'; q.placeholder='Firma ara'; ana.appendChild(q);
      var g2=UI.izgara(); function ciz(){ g2.textContent=''; var t=H.trd(q.value.trim()); ks.filter(function(k){ return !t||H.trd(ad(k)).indexOf(t)>=0; }).forEach(function(k){ UI.kutu(g2,{ad:ad(k),alt:GR[k].length+' şube',href:'#raporlar/g/'+encodeURIComponent(k)}); }); }
      q.addEventListener('input',ciz); ciz(); return;
    }
    if(a==='sube'){
      var sb=(c==='~'?'':c)||'', hit=L.filter(function(o){ var l=V.lk.byRec[o.sicil]; return l&&l.fid===b&&(l.sube||'')===sb; });
      if(hit.length){ sec(function(o){ return hit.some(function(h){ return h.sicil===o.sicil; }); }); form(UI,[['Raporlar','#raporlar']]); return; }
      UI.sayfa('Rapor','Bu şube için Teksen kaydı bulunamadı.',[['Raporlar','#raporlar']]);
      ana.appendChild(E('p','bilgi','Bu şubenin Teksen kaydı yok; bu yüzden rapor listesinde değil. Tüm firmalar listesinden seçebilirsiniz.')); return;
    }
    if(a==='g'&&GR[b]){
      var back=[['Firma seçimi','#raporlar/firma']];
      UI.sayfa(ad(b),'Tüm şubeler için ya da tek şube için rapor alın.',back);
      var g3=UI.izgara();
      UI.kutu(g3,{ad:'Tüm şubeler',alt:GR[b].length+' şube',tik:function(){ sec(function(o){ return gh(o.ad)===b; }); form(UI,[[ad(b),'#raporlar/g/'+encodeURIComponent(b)]]); }});
      GR[b].forEach(function(o){ var l=V.lk.byRec[o.sicil], Hs=H.yerSube?H.yerSube(o.r):o.sube; UI.kutu(g3,{ad:Hs||o.sube||'Firma geneli',alt:o.ad,tik:function(){ sec(function(x){ return x.sicil===o.sicil; }); form(UI,[[ad(b),'#raporlar/g/'+encodeURIComponent(b)]]); }}); });
      return;
    }
    UI.sayfa('Raporlar','',[]); ana.appendChild(E('p','bilgi','Firma bulunamadı.'));
  }

  function form(UI,geri){
    var E=UI.E, V=UI.veri(), ana=document.getElementById('ana');
    UI.sayfa('Raporlar','Kayıtlı Teksen verisinden seçtiğiniz bölümlerle PDF, Excel veya Word raporu alın.',geri||[]);
    if(!V.data.f.length){ ana.appendChild(E('p','bilgi','Bu tarayıcıda kayıtlı Teksen verisi yok. Önce Ana sayfadan “Teksen verisi al” işlemini yapın.')); UI.teksenYok(); return; }
    ana.appendChild(E('p','not','1) Rapordaki konuları, 2) firma/şubeleri seçin; sonra en alttan PDF, Excel veya Word alın. Rapor hiçbir kaydı değiştirmez.'));
    var kap=E('div','bilgi secimler'); ana.appendChild(kap);
    function kutucuk(yer,yazi,deger,degisti){ var l=E('label','secim kutucuk'), c=E('input'); c.type='checkbox'; c.checked=deger; l.appendChild(c); l.appendChild(document.createTextNode(' '+yazi)); yer.appendChild(l); c.addEventListener('change',function(){ degisti(c.checked); ciz(); }); return {l:l,c:c}; }
    function dugme(ad,fn,sinif){ var b=E('button',sinif||'dugme',ad); b.type='button'; b.addEventListener('click',fn); return b; }

    kap.appendChild(E('h3',null,'Hazır raporlar'));
    var hz=E('div','cipler'); kap.appendChild(hz);
    HAZIR.forEach(function(h){ var b=dugme(h[0],function(){ alanSil(); var y=window.scrollY; hazirUygula(h[0]); form(UI,geri); window.scrollTo(0,y); },'cip'); b.setAttribute('aria-pressed',S.hazirAd===h[0]?'true':'false'); hz.appendChild(b); });
    kap.appendChild(E('p','not','Hazır rapor, aşağıdaki seçimleri sizin yerinize doldurur.'));

    kap.appendChild(E('h3',null,'1. Raporda neler olsun?'));
    var altlar=[];
    function altKutu(goster){ var d=E('div','alt-secim'); kap.appendChild(d); altlar.push({d:d,goster:goster}); return d; }
    function altGuncelle(){ altlar.forEach(function(a){ a.d.hidden=!a.goster(); }); }
    function grup(yer,baslik){ var f=E('fieldset','alt-grup'); f.appendChild(E('legend',null,baslik)); yer.appendChild(f); return f; }
    function secimKutusu(yer,ad,secenekler,deger,degisti){ var l=E('label','alt-alan'); l.appendChild(E('span',null,ad)); var s=E('select'); secenekler.forEach(function(o){ var op=E('option',null,o[1]); op.value=o[0]; s.appendChild(op); }); s.value=deger; if(s.selectedIndex<0) s.selectedIndex=0; l.appendChild(s); yer.appendChild(l); s.addEventListener('change',function(){ degisti(s.value); altGuncelle(); ciz(); }); return s; }
    function tarihKutusu(yer,ad,deger,degisti){ var l=E('label','alt-alan'); l.appendChild(E('span',null,ad)); var i=E('input'); i.type='date'; i.value=deger; l.appendChild(i); yer.appendChild(l); i.addEventListener('change',function(){ degisti(i.value); ciz(); }); return l; }
    function bolumKutusu(yazi,anahtar){ kutucuk(kap,yazi,S[anahtar],function(v){ S[anahtar]=v; altGuncelle(); }); }

    bolumKutusu('Zamanı gelenler (gecikmiş / yaklaşan işler)','zaman');
    var za=altKutu(function(){ return S.zaman; });
    secimKutusu(za,'Ne kadar ileriye bakılsın?',[['gec','Yalnız gecikmiş / eksik olanlar'],['7','7 gün içinde'],['30','30 gün içinde'],['60','60 gün içinde'],['90','90 gün içinde'],['tarih','Seçeceğim tarihe kadar']],S.ufuk,function(v){ S.ufuk=v; });
    var ut=tarihKutusu(za,'Son tarih',S.ufukTarih,function(v){ S.ufukTarih=v; }); altlar.push({d:ut,goster:function(){ return S.ufuk==='tarih'; }});
    var gd=kutucuk(za,'Gecikmiş / eksik olanlar da girsin',S.gecikmis,function(v){ S.gecikmis=v; }); altlar.push({d:gd.l,goster:function(){ return S.ufuk!=='gec'; }});
    var zg=grup(za,'Konular'); KONU.forEach(function(k){ kutucuk(zg,k[1],!!S.zk[k[0]],function(v){ S.zk[k[0]]=v; altGuncelle(); }); });

    bolumKutusu('Eksik evrak / belge durumu','belge');
    var ba=altKutu(function(){ return S.belge; });
    var bg=grup(ba,'Hangi durumlar?'); BDURUM.forEach(function(k){ kutucuk(bg,k[1],!!S.bDurum[k[0]],function(v){ S.bDurum[k[0]]=v; }); });
    var ta=altKutu(function(){ return S.belge||(S.zaman&&S.zk.belge); });
    var tg=grup(ta,'Belge türleri (belge durumu ve zamanı gelenler için)'); H.DTYPES.forEach(function(t){ kutucuk(tg,t[1],!S.turDisi[t[0]],function(v){ if(v) delete S.turDisi[t[0]]; else S.turDisi[t[0]]=true; }); });

    bolumKutusu('Uygunsuzluklar','uyg');
    var ua=altKutu(function(){ return S.uyg; });
    secimKutusu(ua,'Durum',[['tum','Tümü'],['acik','Yalnız açık'],['gec','Yalnız termini geçmiş'],['kapali','Yalnız kapalı']],S.uDurum,function(v){ S.uDurum=v; });
    var onemler={}; V.data.u.forEach(function(u){ if(u.state!=='silindi') onemler[onemAdi(u.onem)]=1; });
    if(Object.keys(onemler).length>1){ var og=grup(ua,'Önem derecesi'); Object.keys(onemler).sort(function(a,b){ return a.localeCompare(b,'tr'); }).forEach(function(o){ kutucuk(og,o,!S.onemDisi[o],function(v){ if(v) delete S.onemDisi[o]; else S.onemDisi[o]=true; }); }); }

    bolumKutusu('Hizmet kayıtları (ziyaret, eğitim, tatbikat…)','hizmet');
    bolumKutusu('Ziyaretten kalan işler','kalan');
    bolumKutusu('Kontrol ve ölçüm','kontrol');
    bolumKutusu('Kaza ve DÖF','kaza');
    bolumKutusu('Personel ve eğitim durumu','kisi');
    var ka=altKutu(function(){ return S.kisi; });
    var kg=grup(ka,'Hangi kişiler?'); KDURUM.forEach(function(k){ kutucuk(kg,k[1],!S.kisiDisi[k[0]],function(v){ if(v) delete S.kisiDisi[k[0]]; else S.kisiDisi[k[0]]=true; }); });
    bolumKutusu('Firma/şube bilgileri','firma');

    kap.appendChild(E('h3',null,'2. Hangi firma ve şubeler?'));
    var pasifVar=birimler(V,false).pasifAtlanan;
    if(pasifVar) kutucuk(kap,'Pasif / arşiv olanları da ekle ('+pasifVar+')',S.pasif,function(v){ S.pasif=v; listeCiz(); });
    var tumKayit=birimler(V,true).liste, iller={}, siniflar={};
    tumKayit.forEach(function(o){ var i=String(o.r.il||'').trim(); if(i) iller[i]=1; if(o.r.tehlike) siniflar[o.r.tehlike]=1; });
    if(S.il&&!iller[S.il]) S.il=''; if(S.tehlike&&!siniflar[S.tehlike]) S.tehlike='';
    var suzSatir=E('div','alt-iki'); kap.appendChild(suzSatir);
    if(Object.keys(iller).length) secimKutusu(suzSatir,'İl',[['','Tüm iller']].concat(Object.keys(iller).sort(function(a,b){ return a.localeCompare(b,'tr'); }).map(function(i){ return [i,i]; })),S.il,function(v){ S.il=v; suz(); });
    if(Object.keys(siniflar).length) secimKutusu(suzSatir,'Tehlike sınıfı',[['','Tüm sınıflar']].concat(Object.keys(siniflar).map(function(i){ return [i,TEHLIKE[i]||i]; })),S.tehlike,function(v){ S.tehlike=v; suz(); });
    var det=E('details'), ozet=E('summary'); det.open=S.acik; det.addEventListener('toggle',function(){ S.acik=det.open; }); det.appendChild(ozet); kap.appendChild(det);
    var ara=E('input','ara'); ara.type='search'; ara.placeholder='Firma veya şube ara'; ara.setAttribute('aria-label','Rapor listesinde ara'); ara.value=S.ara; det.appendChild(ara);
    var iki=E('div','islemler'); det.appendChild(iki);
    iki.appendChild(dugme('Listedekileri seç',function(){ toplu(true); })); iki.appendChild(dugme('Listedekileri kaldır',function(){ toplu(false); }));
    var liste=E('div','secim-liste'); det.appendChild(liste);
    var satirlar=[], L=[];
    function sade(s){ return H.trd(s).replace(/[çğıöşü]/g,function(c){ return 'cgiosu'['çğıöşü'.indexOf(c)]; }); }
    var gruplar=[];
    function suz(){
      S.ara=ara.value; var s=sade(ara.value).trim();
      satirlar.forEach(function(r){ r.k.l.hidden=!suzgecUyar(r.x,S.il,S.tehlike)||(!!s&&r.ara.indexOf(s)<0); });
      gruplar.forEach(function(g){ g.k.l.hidden=g.uyeler.every(function(r){ return r.k.l.hidden; }); });
      grupDurum();
    }
    /* Firma kutusu: görünen (süzgece uyan) şubelerinin durumunu gösterir */
    function grupDurum(){ gruplar.forEach(function(g){ var a=g.uyeler.filter(function(r){ return !r.k.l.hidden; }), n=a.filter(function(r){ return !S.cikarilan[r.x.sicil]; }).length; g.k.c.checked=!!a.length&&n===a.length; g.k.c.indeterminate=n>0&&n<a.length; }); }
    function isaretle(r,a){ r.k.c.checked=a; if(a) delete S.cikarilan[r.x.sicil]; else S.cikarilan[r.x.sicil]=true; }
    function toplu(a){ alanSil(); satirlar.forEach(function(r){ if(!r.k.l.hidden) isaretle(r,a); }); grupDurum(); ciz(); }
    function listeCiz(){
      liste.textContent=''; satirlar=[]; gruplar=[]; L=birimler(V,S.pasif).liste;
      var anahtarlar=[], G={};
      L.forEach(function(o){ var l=V.lk.byRec[o.sicil], a=l?'f:'+l.fid:'a:'+o.ad; if(!G[a]){ G[a]={fid:l?l.fid:'',uyeler:[]}; anahtarlar.push(a); } G[a].uyeler.push(o); });
      anahtarlar.forEach(function(a){
        var g=G[a], cok=g.uyeler.length>1, grupKaydi=null;
        if(cok){
          var F=g.fid?UI.firma(g.fid):null, baslik=(F?UI.firmaAd(F):g.uyeler[0].ad);
          grupKaydi={uyeler:[]}; grupKaydi.k=kutucuk(liste,baslik+' — tüm şubeleri ('+g.uyeler.length+')',false,function(v){ grupKaydi.uyeler.forEach(function(r){ if(!r.k.l.hidden) isaretle(r,v); }); grupDurum(); });
          grupKaydi.k.l.classList.add('grup'); gruplar.push(grupKaydi);
        }
        g.uyeler.forEach(function(o){
          var yazi=o.ad+(o.sube?' · '+o.sube:'')+(o.pasif?' (pasif/arşiv)':'');
          var k=kutucuk(liste,yazi,!S.cikarilan[o.sicil],function(v){ if(v) delete S.cikarilan[o.sicil]; else S.cikarilan[o.sicil]=true; grupDurum(); });
          var r={x:o,k:k,ara:sade(yazi+(cok?' '+(g.fid&&UI.firma(g.fid)?UI.firmaAd(UI.firma(g.fid)):''):''))}; satirlar.push(r);
          if(cok){ k.l.classList.add('icerde'); grupKaydi.uyeler.push(r); }
        });
      });
      suz();
    }
    var hepsiBir=E('div','islemler'); det.insertBefore(hepsiBir,iki);
    hepsiBir.appendChild(dugme('Yalnız aradığımı seç',function(){ alanSil(); satirlar.forEach(function(r){ isaretle(r,!r.k.l.hidden); }); grupDurum(); ciz(); }));
    hepsiBir.appendChild(dugme('Hepsinin seçimini kaldır',function(){ alanSil(); satirlar.forEach(function(r){ isaretle(r,false); }); grupDurum(); ciz(); }));
    ara.addEventListener('input',suz);

    var ek=E('details','ek-ayar'); ek.open=!!S.ekAcik; ek.addEventListener('toggle',function(){ S.ekAcik=ek.open; });
    ek.appendChild(E('summary',null,'Daha fazla ayar: kişi bilgileri, dönem, diziliş, sütunlar (gerekmedikçe açmayın)')); kap.appendChild(ek); kap=ek;
    kap.appendChild(E('h3',null,'Kişisel bilgiler (seçmezseniz girmez)'));
    kutucuk(kap,'Kişi adları da girsin (kişi listesi, kişi eğitimleri, eğitime katılanlar, ekipte adı geçenler)',S.adlar,function(v){ S.adlar=v; });
    kap.appendChild(E('p','not','Ad seçilmezse kişi bilgileri yalnız sayı olarak yazılır. Uygunsuzluk metnine elle yazılmış adlar ayıklanamaz. TC kimlik numarası rapora girmez.'));
    kutucuk(kap,'İrtibat bilgileri de girsin (yetkili, telefon, e-posta, uygunsuzluk sorumlusu)',S.irtibat,function(v){ S.irtibat=v; });

    kap.appendChild(E('h3',null,'Geçmiş dönem (hizmet kayıtları ve uygunsuzluklar)'));
    var f=E('div','form'); kap.appendChild(f);
    function alanEkle(ad,e){ var l=E('label'); l.appendChild(E('span',null,ad)); l.appendChild(e); f.appendChild(l); return l; }
    var sec=E('select'); [['tum','Tüm zamanlar'],['buay','Bu ay'],['gecenay','Geçen ay'],['buyil','Bu yıl'],['gecenyil','Geçen yıl'],['son12','Son 12 ay'],['aralik','İki tarih arası']].forEach(function(o){ var op=E('option',null,o[1]); op.value=o[0]; sec.appendChild(op); }); sec.value=S.tur; alanEkle('Dönem',sec);
    var t1=E('input'), t2=E('input'); t1.type=t2.type='date'; t1.value=S.bas; t2.value=S.son;
    var l1=alanEkle('Başlangıç',t1), l2=alanEkle('Bitiş',t2); l1.hidden=l2.hidden=S.tur!=='aralik';
    kap.appendChild(E('p','not','Dönem hizmet kayıtlarına ve uygunsuzluklara uygulanır. Dönem dışında tespit edilip hâlâ açık olan uygunsuzluklar ayrı bölümde ve ayrı sayıyla gösterilir.'));
    sec.addEventListener('change',function(){ S.tur=sec.value; l1.hidden=l2.hidden=S.tur!=='aralik'; ciz(); });
    t1.addEventListener('change',function(){ S.bas=t1.value; ciz(); }); t2.addEventListener('change',function(){ S.son=t2.value; ciz(); });

    kap.appendChild(E('h3',null,'Diziliş ve dosya'));
    var dz=E('div'); kap.appendChild(dz);
    secimKutusu(dz,'Diziliş',[['karisik','Karışık (konu konu, tüm firmalar bir arada)'],['firma','Firma firma'],['sube','Şube şube']],S.dizi,function(v){ S.dizi=v; });
    var ys=kutucuk(dz,'Her biri yeni sayfada başlasın (Excel’de ayrı sekme)',S.yeniSayfa,function(v){ S.yeniSayfa=v; }); altlar.push({d:ys.l,goster:function(){ return S.dizi!=='karisik'; }});
    secimKutusu(dz,'Dosya',[['tek','Tek dosya'],['ayri','Her firmaya ayrı dosya (zip içinde)']],S.ayri?'ayri':'tek',function(v){ S.ayri=v==='ayri'; });
    var an2=E('p','not','Ayrı dosyalar yalnız Excel ve Word için hazırlanır. PDF için tek dosya seçin ya da listeden tek firma seçip PDF alın. Bir dosyayı firmaya göndermeden önce açıp kontrol edin; elle yazılmış uygunsuzluk metinlerinde başka adlar olabilir.'); dz.appendChild(an2); altlar.push({d:an2,goster:function(){ return S.ayri; }});

    kap.appendChild(E('h3',null,'Sütunlar'));
    var st=E('div'); kap.appendChild(st);
    kutucuk(st,'Firma adı (tüm tablolarda)',!S.gizli.Firma,function(v){ if(v) delete S.gizli.Firma; else S.gizli.Firma=true; });
    kutucuk(st,'Şube adı (tüm tablolarda)',!S.gizli['Şube'],function(v){ if(v) delete S.gizli['Şube']; else S.gizli['Şube']=true; });
    var gn=E('p','dikkat','Firma adı çıkarılsa da şube adı, adres, SGK sicil no ve uygunsuzluk metni firmayı belli edebilir.'); st.appendChild(gn); altlar.push({d:gn,goster:function(){ return !!S.gizli.Firma; }});
    var sd=E('details'), so=E('summary',null,'Diğer sütunlar (listeyi aç)'); sd.open=S.sutunAcik; sd.addEventListener('toggle',function(){ S.sutunAcik=sd.open; }); sd.appendChild(so); st.appendChild(sd);
    var sl=E('div'), sutunImza=null; sd.appendChild(E('p','not','Kişi adlarını yukarıdaki “Kişi adları da girsin” kutusu belirler.')); sd.appendChild(sl);
    sd.appendChild(dugme('Tüm sütunları geri aç',function(){ alanSil(); S.gizli={}; S.hazirAd=''; form(UI,geri); }));
    /* Sütun listesi, seçilen bölümlerde gerçekten bulunan sütunlardan oluşur; yalnız liste değişince yeniden çizilir */
    function sutunCiz(R){
      var G={}, sira=[];
      (R?R.bolumler:[]).forEach(function(b){
        if(b.id==='ozet') return;
        if(!G[b.id]){ G[b.id]={ad:b.id==='uyg'?'Uygunsuzluklar':b.id==='belge'?'Belge durumu':b.id==='zaman'?'Zamanı gelenler':b.ad,b:b,sutun:[]}; sira.push(b.id); }
        b.sutunlar.forEach(function(c){ if(c.ad!=='Firma'&&c.ad!=='Şube'&&c.ad!=='Ad soyad'&&G[b.id].sutun.indexOf(c.ad)<0) G[b.id].sutun.push(c.ad); });
      });
      var imza=JSON.stringify(sira.map(function(i){ return [i,G[i].sutun]; })); if(imza===sutunImza) return; sutunImza=imza; sl.textContent='';
      sira.forEach(function(i){ var f=grup(sl,G[i].ad); G[i].sutun.forEach(function(ad){ var a=sutunAnahtari(G[i].b,ad); kutucuk(f,ad,!S.gizli[a],function(v){ if(v) delete S.gizli[a]; else S.gizli[a]=true; }); }); });
    }

    var onizleme=E('div'); ana.appendChild(onizleme);
    var dugmeler=E('div','islemler'); ana.appendChild(dugmeler);
    var durum=E('p','durum'); durum.setAttribute('role','status'); ana.appendChild(durum);
    ana.appendChild(E('p','not','“PDF indir” dosyayı doğrudan indirir; sayfalar resim olduğu için içinde yazı aranamaz. “PDF (yazdır)” için açılan yazdırma ekranında yazıcı olarak “PDF olarak kaydet” seçin; sayfa yönünü yatay yapın. Excel ve Word dosyaları indirilenler klasörüne iner. Raporlar firma bilgisi içerir; paylaşırken dikkat edin.'));
    var son=null;
    function secimAl(){
      var sic={}; L.forEach(function(o){ if(!S.cikarilan[o.sicil]) sic[o.sicil]=true; });
      var bugun=T.today();
      return {dizi:S.dizi,yeniSayfa:S.yeniSayfa,gizli:S.gizli,firma:S.firma,hizmet:S.hizmet,uyg:S.uyg,belge:S.belge,kalan:S.kalan,kontrol:S.kontrol,kaza:S.kaza,irtibat:S.irtibat,pasif:S.pasif,siciller:sic,
        donem:S.hizmet||S.uyg||S.kaza?donemBul(S.tur,bugun,S.bas,S.son):null,
        adlar:S.adlar,il:S.il,tehlike:S.tehlike,uygSuz:{durum:S.uDurum,onemDisi:S.onemDisi},belgeSuz:{durum:S.bDurum,turDisi:S.turDisi},
        kisi:S.kisi,kisiDisi:S.kisiDisi,zaman:S.zaman,zamanKonu:S.zk,ufuk:S.zaman?ufukBul(S.ufuk,bugun,S.ufukTarih,S.gecikmis):null};
    }
    /* Dosyaya yazılacak içerik: diziliş ve sütun seçimi uygulanmış */
    function uret(){ return duzenle(V,secimAl(),T.today()); }
    function dosya(ad,uz,fn){
      var b=dugme(ad,function(){
        if(!son) return; durum.className='durum'; durum.textContent=ad+' hazırlanıyor…';
        /* Önce “hazırlanıyor” yazısı görünsün; çok firmalı raporlar birkaç saniye sürebilir */
        b.disabled=true;
        setTimeout(function(){
          var dosyaAdi, is;
          try{
            if(S.ayri){ var rl=firmayaAyri(V,secimAl(),T.today()); dosyaAdi='isg-raporlari-firma-firma-'+uz.slice(1)+'-'+T.today()+'.zip'; is=paket(rl,uz,fn); }
            else { var R=uret(); dosyaAdi=R.dosyaAdi+uz; is=fn(R); }
          }catch(e){ b.disabled=false; hata(e); return; }
          is.then(function(blob){ b.disabled=false; indir(blob,dosyaAdi); durum.textContent='İndirme başlatıldı: '+dosyaAdi; },function(e){ b.disabled=false; hata(e); });
        },30);
      },'dugme ana'); dugmeler.appendChild(b); return b;
    }
    function hata(e){ durum.className='durum hata'; durum.textContent='Rapor hazırlanamadı: '+(e&&e.message||e); }
    var bI=dugme('PDF indir',function(){
      if(!son) return; var R; durum.className='durum'; durum.textContent='PDF hazırlanıyor…'; bI.disabled=true;
      function bitti(){ bI.disabled=!son||S.ayri; }
      setTimeout(function(){
        try{ R=uret(); }catch(e){ bitti(); hata(e); return; }
        window.PdfIndir.pdf(R).then(function(blob){ bitti(); indir(blob,R.dosyaAdi+'.pdf'); durum.textContent='İndirme başlatıldı: '+R.dosyaAdi+'.pdf'; },function(e){ bitti(); hata(e); });
      },30);
    },'dugme ana'); dugmeler.appendChild(bI);
    var bP=dugme('PDF (yazdır)',function(){ if(!son) return; durum.className='durum'; durum.textContent=''; try{ yazdir(uret()); }catch(e){ hata(e); } },'dugme ana'); dugmeler.appendChild(bP);
    var bE=dosya('Excel indir','.xlsx',excel), bW=dosya('Word indir','.docx',word);
    function ciz(){
      var uyan=L.filter(function(o){ return suzgecUyar(o,S.il,S.tehlike); });
      ozet.textContent=uyan.filter(function(o){ return !S.cikarilan[o.sicil]; }).length+' / '+uyan.length+' firma/şube seçili'+(S.il||S.tehlike?' (süzgece uyanlar)':'')+' (listeyi aç)';
      onizleme.textContent=''; durum.textContent=''; son=null;
      onizleme.appendChild(E('h2',null,'Rapor özeti'));
      try{ son=hazirla(V,secimAl(),T.today()); }catch(e){ onizleme.appendChild(E('p','durum hata',e.message||String(e))); }
      if(son){
        var k=E('div','bilgi'); son.genel.forEach(function(r){ k.appendChild(E('p','ozet-satir',r[0]+': '+r[1])); }); onizleme.appendChild(k);
        son.notlar.slice(1).forEach(function(n){ onizleme.appendChild(E('p',n.indexOf('DİKKAT')===0?'dikkat':'not',n)); });
      }
      sutunCiz(son);
      if(son&&(S.ayri||S.dizi!=='karisik')){
        var sa=secimAl();
        onizleme.appendChild(E('p','not',S.ayri?firmaGruplari(V,sa,'firma').length+' ayrı firma dosyası hazırlanacak (tek zip içinde).':'Diziliş: '+firmaGruplari(V,sa,S.dizi).length+' bölüm.'));
      }
      bE.disabled=bW.disabled=!son; bP.disabled=bI.disabled=!son||S.ayri;
    }
    /* Seçim değişince hazırlanmış yazdırma alanı silinir. Sayfa kendiliğinden yenilenirse silinmez:
       telefonda yazdırma ekranı açıkken silinirse PDF boş çıkabilir. */
    kap.addEventListener('change',function(){ alanSil(); S.hazirAd=''; Array.prototype.forEach.call(hz.children,function(b){ b.setAttribute('aria-pressed','false'); }); });
    altGuncelle(); listeCiz(); ciz();
  }

  return {sayfa:sayfa,sonrakiTarih:sonrakiTarih,kisiVade:kisiVade,donemBul:donemBul,ufukBul:ufukBul,birimler:birimler,hazirla:hazirla,duzenle:duzenle,gruplar:firmaGruplari,firmayaAyri:firmayaAyri,paket:paket,excel:excel,word:word,yazdirAlani:yazdirAlani,yazdir:yazdir,indir:indir,temiz:temiz};
})();
