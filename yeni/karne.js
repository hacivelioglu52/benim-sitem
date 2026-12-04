/* Firma karnesi: her firmanın altı konudaki durumunu yan yana gösterir. Hiçbir kaydı YAZMAZ, DEĞİŞTİRMEZ, SİLMEZ.
   Kurallar hesap.js (Bugün) ile aynıdır; kişi eğitimi kuralı rapor.js kisiVade'dir. Bilinmeyen durum "sorun yok" sayılmaz.
   Akkurtlar, TC kimlik no, kişi adı ve uygunsuzluk metni karneye girmez. */
window.Karne=(function(){
  var H=window.Hesap, T=window.Teksen;
  var KONU=[['ziyaret','Ziyaret'],['belge','Belgeler'],['uyg','Uygunsuzluk'],['egitim','Eğitim (Teksen)'],['kisi','Kişi eğitimleri'],['gorev','Görevlendirme']];
  /* sıra: kötüden iyiye */
  var DURUM=[['sorun','Sorun var','e-eksik'],['yak','Yaklaşıyor','e-yak'],['bil','Bilinmiyor / kontrol','e-kontrol'],['ok','Sorun görünmüyor','e-uygun']];
  var SIRA={sorun:0,yak:1,bil:2,ok:3};
  var TEKSEN_YOK='Teksen kaydı yok';
  var SEC={ara:'',konu:'',durum:'',acik:{}}, ADIM=20;

  function akkurt(ad){ return /AKKURT/i.test(ad||''); }
  function durumBilgi(k){ return DURUM[SIRA[k]]; }
  function kotu(a,b){ return SIRA[a]<=SIRA[b]?a:b; }
  function hucre(d,yazi,ek){ return {d:d,yazi:yazi,ek:ek||[]}; }

  /* ---- Tek Teksen kaydı için beş konu ---- */
  function kayitKonulari(r,v,s,acik,docs,bugun){
    var o={};
    var zy=v.last?'Son ziyaret '+H.vTr(v.last):'';
    if(v.state==='yok') o.ziyaret=hucre('sorun','Ziyaret kaydı yok');
    else if(v.state==='gec') o.ziyaret=hucre('sorun',v.late+' gün gecikmiş',[zy]);
    else if(v.state==='yak') o.ziyaret=hucre('yak','Ziyaret zamanı yaklaşıyor veya geldi',[zy]);
    else if(v.state==='bil') o.ziyaret=hucre('bil','Ziyaret sıklığı bilinmiyor',[zy]);
    else o.ziyaret=hucre('ok',zy);

    if(!docs||!Object.keys(docs).length) o.belge=hucre('bil','Belge bilgisi alınmamış');
    else{
      var say={sorun:0,yak:0,bil:0,ok:0}, ek=[];
      H.DTYPES.forEach(function(t){
        var e=H.docEval(t[0],docs[t[0]],r.tehlike,bugun), k={yok:'sorun',eski:'sorun',yak:'yak',bil:'bil',ok:'ok'}[e.s], temel=H.CORE.indexOf(t[0])>=0;
        if(temel) say[k]++;
        if(k!=='ok') ek.push(t[1]+': '+e.msg+(temel?'':' (karne durumunu etkilemez)'));
      });
      var p=[]; if(say.sorun) p.push(say.sorun+' eksik veya yenilenecek'); if(say.yak) p.push(say.yak+' yaklaşıyor'); if(say.bil) p.push(say.bil+' kontrol edilmeli');
      o.belge=hucre(say.sorun?'sorun':say.yak?'yak':say.bil?'bil':'ok',p.join(' · ')||'Temel belgeler güncel',ek);
    }

    var gec=0, belirsiz=0, sureli=0;
    acik.l.forEach(function(u){ var g=T.gunOku(u.termin); if(!g) belirsiz++; else if(g<bugun) gec++; else sureli++; });
    var up=[]; if(gec) up.push(gec+' açığın süresi geçmiş'); if(belirsiz) up.push(belirsiz+' açıkta termin yok veya okunamadı'); if(sureli) up.push(sureli+' açık, süresi geçmemiş');
    if(gec) o.uyg=hucre('sorun',up.join(' · '));
    else if(belirsiz) o.uyg=hucre('bil',up.join(' · '));
    else if(sureli) o.uyg=hucre('ok',up.join(' · '));
    else if(!acik.varMi&&!s.persVar) o.uyg=hucre('bil','Hizmet ve uygunsuzluk kaydı yok');
    else o.uyg=hucre('ok','Açık uygunsuzluk yok');
    var isy=window.UygKapat.yazi(window.UygKapat.sayim(acik.isaretli||[]));
    /* Durum rengi değişmez; işaretler hücre yazısında ayrıca belirtilir */
    if(isy) o.uyg.yazi+=' · '+isy;

    var eg=s.egitim;
    if(!eg) o.egitim=hucre('sorun','Eğitim kaydı yok',s.persVar?[]:['Hizmet kaydı da yok']);
    else{
      var ep=[]; if(s.egEski) ep.push('Yenilenmeli'); if(eg.eksik>0) ep.push(eg.eksik+' kişi eğitim almadı');
      var son='Son eğitim '+H.vTr(eg.d);
      if(ep.length) o.egitim=hucre('sorun',ep.join(' · '),[son]);
      else if(!s.egDue) o.egitim=hucre('bil','Yenileme tarihi hesaplanamadı (tehlike sınıfı yok)',[son]);
      else o.egitim=hucre('ok',son);
    }

    if(!s.persVar) o.gorev=hucre('bil','Hizmet kaydı yok, karşılaştırılamadı');
    else if(s.pers.length) o.gorev=hucre('sorun',s.pers.length+' görev türünde eksik',s.pers.map(function(p){ return p.t+': görevli '+p.mev+', gereken '+p.gerekli; }));
    else if(!(parseInt(r.calisan,10)>0)) o.gorev=hucre('bil','Çalışan sayısı bilinmiyor');
    else if(!H.EGY[r.tehlike]) o.gorev=hucre('bil','Tehlike sınıfı bilinmiyor');
    else o.gorev=hucre('ok','Gerekli sayıda');
    return o;
  }

  /* ---- Kişi eğitimleri: yalnız sayı ---- */
  function kisiKonusu(L,tehlike,bugun){
    if(!L.length) return hucre('bil','Kişi listesi boş');
    var n={eski:0,yok:0,yakin:0,ok:0,bil:0};
    L.forEach(function(k){ n[window.Rapor.kisiVade(k,tehlike,bugun).k]++; });
    var p=[]; if(n.eski) p.push(n.eski+' kişide yenilenmeli'); if(n.yok) p.push(n.yok+' kişide kayıt yok'); if(n.yakin) p.push(n.yakin+' kişide yaklaşıyor'); if(n.bil) p.push(n.bil+' kişide tehlike sınıfı bilinmiyor');
    return hucre(n.eski||n.yok?'sorun':n.yakin?'yak':n.bil?'bil':'ok',p.join(' · ')||L.length+' kişi güncel',p.length?[L.length+' kişi kayıtlı']:[]);
  }

  function birlestir(parcalar){
    if(parcalar.length===1) return parcalar[0].h;
    var d='ok', ek=[];
    parcalar.forEach(function(p){ d=kotu(d,p.h.d); });
    parcalar.forEach(function(p){ ek.push(p.ad+' — '+durumBilgi(p.h.d)[1]+': '+[p.h.yazi].concat(p.h.ek).filter(Boolean).join(' · ')); });
    return hucre(d,parcalar.length+' Teksen kaydı',ek);
  }

  /* ---- Firma ve şubeler ---- */
  function hesapla(V,firmaAd,bugun){
    var bizim=T.akkurtSiciller(V.firmalar,{firms:V.data.f,meta:V.data.meta});
    var tum={f:V.data.f,h:V.data.h,u:V.data.u,d:V.data.d}, vM={}, sM={}, uM={}, dM={}, firmalar=[], pasifAtlanan=0;
    H.visitStats(tum,bugun).forEach(function(v){ vM[v.f.sicil]=v; });
    H.staffStats(tum,bugun).forEach(function(s){ sM[s.f.sicil]=s; });
    V.data.u.forEach(function(u){ var g=uM[u.sicil]||(uM[u.sicil]={varMi:false,l:[],isaretli:[]}); g.varMi=true; if(u.state==='acik') g.l.push(u); if(u.elle||u.elleKontrol) g.isaretli.push(u); });
    V.data.d.forEach(function(x){ dM[x.sicil]=x.docs; });
    function recAd(r){ return (r.ad||'(adsız)')+(r.sube?' · '+r.sube:''); }
    function akkurtKayit(r){ return akkurt(r.ad)||akkurt(r.sube)||bizim(r.sicil); }
    function birim(ad,recs,kisiler,adres){
      var o={ad:ad,adres:adres,konu:{},teksenYok:!recs.length};
      var K=recs.map(function(r){ return {ad:recAd(r),o:kayitKonulari(r,vM[r.sicil],sM[r.sicil],uM[r.sicil]||{varMi:false,l:[]},dM[r.sicil],bugun)}; });
      KONU.forEach(function(k){
        if(k[0]==='kisi') o.konu.kisi=kisiKonusu(kisiler,(recs[0]||{}).tehlike,bugun);
        else o.konu[k[0]]=recs.length?birlestir(K.map(function(x){ return {ad:x.ad,h:x.o[k[0]]}; })):hucre('bil',TEKSEN_YOK);
      });
      return o;
    }
    V.firmalar.forEach(function(F){
      if(akkurt(F.name)) return;
      var on=F.id+'|', subeler=[], gor={};
      function ekle(s){ if(!gor['='+s]){ gor['='+s]=1; subeler.push(s); } }
      var sb=(F.sb||[]).filter(Boolean);
      if(!sb.length||(V.lk.byUnit[on]||[]).length||((V.kisiler||{})[on]||[]).length) ekle('');
      sb.forEach(ekle);
      Object.keys(V.lk.byUnit).concat(Object.keys(V.kisiler||{}).filter(function(k){ return (V.kisiler[k]||[]).length; })).forEach(function(k){ if(k.indexOf(on)===0) ekle(k.slice(on.length)); });
      var birimler=[];
      subeler.forEach(function(s){
        var recs=V.lk.byUnit[on+s]||[], L=(V.kisiler||{})[on+s]||[];
        if(akkurt(s)||recs.some(akkurtKayit)) return;
        if(F.pasif||F.arsiv||(s&&F.sbp&&F.sbp[s])){ pasifAtlanan++; return; }
        birimler.push(birim(s||'Firma geneli',recs,L,{fid:F.id,sube:s}));
      });
      if(birimler.length) firmalar.push({id:F.id,ad:firmaAd(F),birimler:birimler});
    });
    /* Firmaya bağlanamayan Teksen kayıtları da kaybolmasın */
    V.data.f.forEach(function(r){
      if(V.lk.byRec[r.sicil]||akkurtKayit(r)) return;
      firmalar.push({id:'sicil:'+r.sicil,ad:recAd(r)+' (firmaya bağlı değil)',birimler:[birim('Teksen kaydı',[r],[],null)]});
    });
    firmalar.forEach(function(F){
      F.konu={}; F.say={sorun:0,yak:0,bil:0,ok:0};
      KONU.forEach(function(k){
        var n={sorun:0,yak:0,bil:0,ok:0}, d='ok';
        F.birimler.forEach(function(b){ var h=b.konu[k[0]]; n[h.d]++; d=kotu(d,h.d); });
        var yazi;
        if(F.birimler.length===1) yazi=F.birimler[0].konu[k[0]].yazi;
        else yazi=DURUM.filter(function(x){ return n[x[0]]; }).map(function(x){ return (x[0]==='ok'?'Sorunsuz':x[0]==='bil'?'Bilinmiyor':x[0]==='yak'?'Yaklaşıyor':'Sorun')+' '+n[x[0]]; }).join(' · ')+' ('+F.birimler.length+' şube/birim)';
        F.konu[k[0]]={d:d,n:n,yazi:yazi}; F.say[d]++;
      });
    });
    firmalar.sort(function(a,b){ return (b.say.sorun-a.say.sorun)||(b.say.yak-a.say.yak)||(b.say.bil-a.say.bil)||H.trd(a.ad).localeCompare(H.trd(b.ad),'tr'); });
    return {firmalar:firmalar,pasifAtlanan:pasifAtlanan};
  }

  /* Süzgeç: "Sorun görünmüyor" seçilirse bütün şubeler sorunsuz olmalı; diğerlerinde bir şube yeter */
  function uyar(F,konu,durum){
    if(!durum) return true;
    var konular=konu?[konu]:KONU.map(function(k){ return k[0]; });
    if(durum==='ok') return konular.every(function(k){ return F.konu[k].d==='ok'; });
    return konular.some(function(k){ return F.konu[k].n[durum]>0; });
  }

  /* ---- PDF / Excel ---- Ekranda süzülmüş firmalar; kişi adı ve uygunsuzluk metni karnede zaten yoktur */
  function cikti(liste,ayrintili,bilgi){
    var ozet=[], ayr=[];
    liste.forEach(function(F){ F.birimler.forEach(function(b){
      ozet.push([F.ad,b.ad].concat(KONU.map(function(k){ var h=b.konu[k[0]]; return durumBilgi(h.d)[1]+(h.yazi?': '+h.yazi:''); })));
      KONU.forEach(function(k){ var h=b.konu[k[0]], ek=h.ek.filter(Boolean); if(h.d!=='ok') ayr.push([F.ad,b.ad,k[1],durumBilgi(h.d)[1],[h.yazi].concat(ek).filter(Boolean).join(' · ')]); });
    }); });
    var B=[{id:'karne',ad:'Firma karnesi',kisa:'Karne',sutunlar:[{ad:'Firma',gen:26},{ad:'Şube / birim',gen:18}].concat(KONU.map(function(k){ return {ad:k[1],gen:20}; })),satirlar:ozet,bos:'Firma yok.'}];
    if(ayrintili) B.push({id:'ayrinti',ad:'Ayrıntı (sorunsuz görünmeyen konular)',kisa:'Ayrıntı',sutunlar:[{ad:'Firma',gen:26},{ad:'Şube / birim',gen:20},{ad:'Konu',gen:18},{ad:'Durum',gen:18},{ad:'Açıklama',gen:70}],satirlar:ayr,bos:'Ayrıntı yok.'});
    return {baslik:bilgi.baslik,dosyaAdi:bilgi.dosyaAdi,notlar:bilgi.notlar,bolumler:B};
  }

  /* ---- Ekran ---- */
  function sayfa(UI){
    var E=UI.E, V=UI.veri(), ana=document.getElementById('ana');
    UI.sayfa('Firma karnesi','Her firmanın bugünkü durumu yan yana. Bir firmaya dokununca şubeleri açılır. Bu sayfa kayıt değiştirmez.');
    var R=hesapla(V,UI.firmaAd,H.today());

    var son=V.data.meta.filter(function(m){ return m.k==='son'; })[0], t=son&&son.t?new Date(son.t):null;
    ana.appendChild(E('p','bilgi'+(son&&son.R&&son.R.kismi?' uyari':''),!V.data.f.length?'Bu tarayıcıda kayıtlı Teksen verisi yok.':
      (t&&!isNaN(t)?'Teksen verisi en son '+t.toLocaleString('tr-TR')+' tarihinde alındı.':'Teksen verisinin alınma tarihi bilinmiyor.')+(son&&son.R&&son.R.kismi?' Kısmi alma — '+son.R.kismi+'. Diğer bilgiler daha eski olabilir.':'')));
    if(!R.firmalar.length){ ana.appendChild(E('p','bilgi','Karnede gösterilecek firma yok.')); return; }

    var kart=E('div','bilgi form karne-sec'); ana.appendChild(kart);
    function alan(ad,x){ var l=E('label'); l.appendChild(E('span',null,ad)); l.appendChild(x); kart.appendChild(l); return x; }
    function secenek(s,v,y){ var o=E('option',null,y); o.value=v; s.appendChild(o); }
    var q=E('input'); q.type='search'; q.value=SEC.ara; q.placeholder='Firma veya şube adı'; alan('Ara',q);
    var sK=alan('Konu',E('select')); secenek(sK,'','Tüm konular'); KONU.forEach(function(k){ secenek(sK,k[0],k[1]); }); sK.value=SEC.konu;

    var cipler=E('div','cipler'); cipler.setAttribute('role','group'); cipler.setAttribute('aria-label','Duruma göre süz'); ana.appendChild(cipler);
    var ck=E('div','bilgi cikti'); ana.appendChild(ck);
    var al_=E('label','secim kutucuk'), ac_=E('input'); ac_.type='checkbox'; ac_.checked=!!SEC.ayrinti; al_.appendChild(ac_); al_.appendChild(document.createTextNode(' Ayrıntı tablosunu da ekle')); ck.appendChild(al_);
    ac_.addEventListener('change',function(){ SEC.ayrinti=ac_.checked; });
    var mn=E('details','indir-menu'); mn.appendChild(E('summary','dugme ana','İndir / yazdır ▾')); ck.appendChild(mn);
    var cd=E('div','indir-liste'); mn.appendChild(cd);
    function dugme(ad,id){ var b=E('button','dugme',ad); b.type='button'; b.id=id; b.addEventListener('click',function(){ mn.open=false; }); cd.appendChild(b); return b; }
    var bI=dugme('PDF indir','karne-pdfindir'), bP=dugme('Yazdır / PDF','karne-pdf'), bE=dugme('Excel indir','karne-excel');
    var cdurum=E('p','durum'); cdurum.setAttribute('role','status'); ck.appendChild(cdurum);
    ck.appendChild(E('p','not','Ekranda süzülen firmaların tamamı alınır.'));
    var secili=[];
    function ciktiHazirla(){
      var bugun=H.today(), notlar=['Hazırlandığı gün: '+H.vTr(bugun)+' · '+secili.length+' firma',
        t&&!isNaN(t)?'Teksen verisi en son '+t.toLocaleString('tr-TR')+' tarihinde alındı.'+(son&&son.R&&son.R.kismi?' Kısmi alma — '+son.R.kismi+'.':''):'Teksen verisinin alınma tarihi bilinmiyor.'];
      var s=[]; if(SEC.ara.trim()) s.push('arama: '+window.Rapor.temiz(SEC.ara.trim(),false)); if(SEC.konu) s.push('konu: '+KONU.filter(function(k){ return k[0]===SEC.konu; })[0][1]); if(SEC.durum) s.push('durum: '+durumBilgi(SEC.durum)[1]);
      if(s.length) notlar.push('Süzgeç — '+s.join(' · ')+'. Seçilen firmaların bütün konuları gösterilir.');
      notlar.push('Karne yasal uygunluk belgesi değildir. Tarihler uygulama kuralıdır, mevzuattan doğrulanmadı. Akkurtlar karnede yoktur.'+(R.pasifAtlanan?' Pasif veya arşivdeki '+R.pasifAtlanan+' firma/şube listelenmedi.':''));
      return cikti(secili,!!SEC.ayrinti,{baslik:'Firma karnesi',dosyaAdi:'firma-karnesi-'+bugun,notlar:notlar});
    }
    function chata(e){ cdurum.className='durum hata'; cdurum.textContent='Çıktı hazırlanamadı: '+(e&&e.message||e); }
    bP.addEventListener('click',function(){ cdurum.className='durum'; cdurum.textContent=''; try{ window.Rapor.yazdir(ciktiHazirla()); }catch(e){ chata(e); } });
    bI.addEventListener('click',function(){ var c; cdurum.className='durum'; cdurum.textContent='PDF hazırlanıyor…'; bI.disabled=true;
      function bitti(){ bI.disabled=!secili.length; }
      try{ c=ciktiHazirla(); window.PdfIndir.pdf(c).then(function(blob){ bitti(); window.Rapor.indir(blob,c.dosyaAdi+'.pdf'); cdurum.textContent='İndirme başlatıldı: '+c.dosyaAdi+'.pdf'; },function(e){ bitti(); chata(e); }); }catch(e){ bitti(); chata(e); }
    });
    bE.addEventListener('click',function(){ var c; cdurum.className='durum'; cdurum.textContent='Excel hazırlanıyor…'; bE.disabled=true;
      try{ c=ciktiHazirla(); window.Rapor.excel(c).then(function(blob){ bE.disabled=!secili.length; window.Rapor.indir(blob,c.dosyaAdi+'.xlsx'); cdurum.textContent='İndirme başlatıldı: '+c.dosyaAdi+'.xlsx'; },function(e){ bE.disabled=false; chata(e); }); }catch(e){ bE.disabled=false; chata(e); } });
    var sayac=E('p','not'); sayac.setAttribute('role','status'); ana.appendChild(sayac);
    var liste=E('div','karne-liste'); ana.appendChild(liste);
    var daha=E('button','dugme','Daha fazla göster'); daha.type='button'; ana.appendChild(daha);
    ana.appendChild(E('p','not','Bir firmada birkaç şube varsa kutunun rengi en çok dikkat isteyen şubeye göredir (sıra: sorun, yaklaşıyor, bilinmiyor). “Belgeler” durumunu Risk Analizi, Acil Durum Planı, Çalışma Planı, Eğitim Planı ve İSG Katip sözleşmesi belirler. Uygulamanın kuralına göre sözleşme dosyasının tarihi içinde bulunulan aya ait olmalıdır.'));
    ana.appendChild(E('p','not','Karne yasal uygunluk belgesi değildir. Tarihler uygulamanın kurallarıdır; güncel mevzuattan doğrulanmadı. Akkurtlar karnede yoktur; bu yüzden sayılar “Bugün” sayfasından farklı olabilir.'+(R.pasifAtlanan?' Pasif veya arşivdeki '+R.pasifAtlanan+' firma/şube listelenmedi.':'')));

    var sinir=ADIM;
    function konuKutusu(k,h){
      var d=durumBilgi(h.d), x=E('span','karne-konu '+d[2]); x.setAttribute('data-konu',k[0]); x.setAttribute('data-durum',h.d);
      x.appendChild(E('small',null,k[1])); x.appendChild(E('b',null,d[1])); x.appendChild(E('span',null,h.yazi)); return x;
    }
    function ayrinti(F,yer){
      F.birimler.forEach(function(b){
        var d=E('div','karne-birim'); d.appendChild(E('h3',null,b.ad));
        if(b.teksenYok) d.appendChild(E('p','not',TEKSEN_YOK+'; yalnız kişi eğitimleri değerlendirilir.'));
        var g=E('div','karne-alanlar');
        KONU.forEach(function(k){ var h=b.konu[k[0]], x=konuKutusu(k,h); h.ek.filter(Boolean).forEach(function(s){ x.appendChild(E('span','karne-ek',s)); }); g.appendChild(x); });
        d.appendChild(g);
        if(b.adres){ var a=E('a','karne-pano','Şube panosuna git ›'); a.href=UI.panoAdres(b.adres.fid,b.adres.sube); d.appendChild(a); }
        yer.appendChild(d);
      });
    }
    function satir(F){
      var s=E('section','karne-firma'), b=E('button','karne-bas'), ic=E('div','karne-ayrinti'); b.type='button';
      var ad=E('span','karne-ad'); ad.appendChild(E('b',null,F.ad));
      ad.appendChild(E('small',null,DURUM.filter(function(d){ return F.say[d[0]]; }).map(function(d){ return d[1]+': '+F.say[d[0]]+' konu'; }).join(' · ')+(F.birimler.length>1?' · '+F.birimler.length+' şube/birim':'')));
      b.appendChild(ad);
      var g=E('span','karne-noktalar'); g.setAttribute('aria-hidden','true'); KONU.forEach(function(k){ var n=E('i','karne-nokta '+durumBilgi(F.konu[k[0]].d)[2]); n.title=k[1]; g.appendChild(n); }); b.appendChild(g);
      var dik=KONU.filter(function(k){ return F.konu[k[0]].d!=='ok'; }).map(function(k){ return k[1]; });
      if(dik.length) ad.appendChild(E('small',null,'Dikkat: '+dik.join(', ')));
      function boya(){ var a=!!SEC.acik[F.id]; b.setAttribute('aria-expanded',a?'true':'false'); ic.hidden=!a; ic.textContent=''; if(a) ayrinti(F,ic); }
      b.addEventListener('click',function(){ if(SEC.acik[F.id]) delete SEC.acik[F.id]; else SEC.acik[F.id]=true; boya(); });
      s.appendChild(b); s.appendChild(ic); boya(); return s;
    }
    function ciz(){
      var ara=H.trd(SEC.ara.trim());
      var on=R.firmalar.filter(function(F){ return !ara||H.trd(F.ad+' '+F.birimler.map(function(b){ return b.ad; }).join(' ')).indexOf(ara)>=0; });
      cipler.textContent='';
      [['','Hepsi']].concat(DURUM).forEach(function(d){
        var n=on.filter(function(F){ return uyar(F,SEC.konu,d[0]); }).length;
        var b=E('button','cip',d[1]+' ('+n+')'); b.type='button'; b.setAttribute('aria-pressed',SEC.durum===d[0]?'true':'false');
        b.addEventListener('click',function(){ SEC.durum=d[0]; sinir=ADIM; ciz(); var y=cipler.querySelector('[aria-pressed=true]'); if(y) y.focus(); }); cipler.appendChild(b);
      });
      var gos=on.filter(function(F){ return uyar(F,SEC.konu,SEC.durum); });
      secili=gos; bP.disabled=bE.disabled=bI.disabled=!gos.length; cdurum.textContent='';
      sayac.textContent=gos.length+' firma'+(gos.length>sinir?' · ilk '+sinir+' tanesi gösteriliyor':'')+' · en çok sorunlu olan üstte';
      liste.textContent='';
      if(!gos.length) liste.appendChild(E('p','bilgi','Bu seçime uyan firma yok.'));
      gos.slice(0,sinir).forEach(function(F){ liste.appendChild(satir(F)); });
      daha.hidden=gos.length<=sinir;
    }
    q.addEventListener('input',function(){ SEC.ara=q.value; sinir=ADIM; ciz(); });
    sK.addEventListener('change',function(){ SEC.konu=sK.value; sinir=ADIM; ciz(); });
    daha.addEventListener('click',function(){ sinir+=ADIM; ciz(); });
    ciz();
  }

  return {sayfa:sayfa,hesapla:hesapla,uyar:uyar,cikti:cikti};
})();
