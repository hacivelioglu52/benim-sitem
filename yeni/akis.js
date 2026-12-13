/* Firma → Şube → Personel → Evraklar ekranı. Hiçbir firma, personel veya Teksen kaydını YAZMAZ, DEĞİŞTİRMEZ, SİLMEZ.
   Düzenleme ilgili sayfalarda yapılır. Belge durumu hesap.js docEval kuralıyla aynıdır. */
window.Akis=(function(){
  var H=window.Hesap, K=window.Kayit;
  var ARA='', KAY=0;
  var DAD={uygun:'Güncel',yak:'Yaklaşıyor',dolmus:'Dolmuş',eksik:'Eksik',kontrol:'Kontrol edin',yok:'Bilgi alınmamış',var_:'Var'};
  var KOD={ok:'uygun',yak:'yak',eski:'dolmus',yok:'eksik',bil:'kontrol'};
  var SINIF={uygun:'e-uygun',var_:'e-uygun',yak:'e-yak',dolmus:'e-eksik',eksik:'e-eksik',kontrol:'e-kontrol',yok:''};
  var SIRA=['risk_analizi_dosya','acil_durum_dosya','calisma_plani_dosya','egitim_plani_dosya','degerlendirme_plani_dosya','tatbikat_plani_dosya','sozlesme_dosya'];
  function duz(x){ return H.trd(x).replace(/ı/g,'i').replace(/[çğöşü]/g,function(c){ return 'cgosu'['çğöşü'.indexOf(c)]; }); }
  /* Aynı firma Teksen'de farklı yazılmış olabilir (SAN.VE TİC.A.Ş. / SANAYİ VE TİCARET ANONİM ŞİRKETİ). Yalnız GÖRÜNÜMDE birleştirilir; kayıtlar ayrı kalır. */
  var ATLA={san:1,sanayi:1,ve:1,tic:1,ticaret:1,as:1,a:1,s:1,anonim:1,sirketi:1,ltd:1,sti:1,limited:1,paz:1,pazarlama:1,sirket:1};
  function grupAnahtar(ad){ return H.grupAnahtar(ad); }
  function grupAcik(){ try{ return localStorage.getItem('kigu-grup')!=='0'; }catch(e){ return true; } }
  function adres(fid,sb){ return '#firmalar/'+encodeURIComponent(fid)+(sb==null?'':'/'+encodeURIComponent(sb)); }

  /* Bir Teksen kaydının belge satırları */
  function belgeler(V,r){
    var x=V.data.d.filter(function(d){ return d.sicil===r.sicil; })[0], dd=x&&x.docs, bos=!dd||!Object.keys(dd).length, bugun=H.today();
    return SIRA.map(function(k){
      var ad=k==='sozlesme_dosya'?'İSG Katip sözleşmesi':H.DTYPES.filter(function(t){ return t[0]===k; })[0][1];
      if(k==='sozlesme_dosya'){ var f=(dd&&dd[k])||[], e0=H.docEval(k,f,r.tehlike,bugun); return {k:k,ad:ad,d:'var_',msg:'Var sayılır; atama İSG-Katip’ten takip edilir',last:e0.last}; }
      if(bos) return {k:k,ad:ad,d:'yok',msg:'Teksen’den belge bilgisi alınmamış',last:''};
      var e=H.docEval(k,dd[k],r.tehlike,bugun);
      return {k:k,ad:ad,d:KOD[e.s],msg:e.msg,last:e.last};
    });
  }

  /* Belge satırından gidilecek sayfa; firma/şube mümkünse seçili açılır */
  function hedef(UI,F,sube,r,key){
    var V=UI.veri(), ak=K.akkurt(F.name);
    function plan(tur){ if(ak) return {href:'#plan',yazi:'Yıllık plan'}; return {href:'#yillik/'+tur+'/'+encodeURIComponent(F.id)+'/'+encodeURIComponent(sube||'~'),yazi:tur==='egt'?'Yıllık eğitim planı':'Yıllık çalışma planı'}; }
    var yolu=encodeURIComponent(F.id)+'/'+encodeURIComponent(sube||'~');
    if(key==='risk_analizi_dosya') return {href:'#risk/'+yolu,yazi:'Risk analizi taslağı'};
    if(key==='acil_durum_dosya') return {href:'#acildurum/'+yolu,yazi:'Acil durum planı taslağı'};
    if(key==='calisma_plani_dosya') return plan('cal');
    if(key==='egitim_plani_dosya') return plan('egt');
    if(key==='tatbikat_plani_dosya'){
      var bg=H.today(), tr=bg.slice(8,10)+'.'+bg.slice(5,7)+'.'+bg.slice(0,4), fa=UI.firmaAd(F), mg=fa+(sube?' '+sube:'');
      return {href:'#depo/sablon/b-tatbikat',yazi:'Tatbikat planı ve raporu',once:function(){ if(window.Depo&&window.Depo.onDoldur) window.Depo.onDoldur('b-tatbikat',window.Depo.tatbikatHazir(fa,mg,tr,V.kisiler[F.id+'|'+(sube||'')]||[]),(V.kisiler[F.id+'|'+(sube||'')]||[]).filter(function(k){ return k&&k.ad; }),{fid:F.id,sube:sube||'',geri:location.hash,ad:mg}); }};
    }
    if(key==='sozlesme_dosya') return null;
    if(key==='degerlendirme_plani_dosya'){
      if(ak) return {href:'#degerlendirme',yazi:'Yıllık değerlendirme raporu'};
      return {href:'#yillik/deg/'+encodeURIComponent(F.id)+'/'+encodeURIComponent(sube||'~'),yazi:'Yıllık değerlendirme raporu'};
    }
    return null;
  }

  /* Bir şubenin (birimin) adım durumları */
  function incele(UI,F,u,ortakYerler){
    var V=UI.veri(), inf=(u.sube?(F.sbi||{})[u.sube]:F.info)||{}, r=u.recs[0]||{};
    var bilgi=[];
    if(!String(inf.sgk||'').trim()&&!u.recs.length) bilgi.push('SGK sicil no');
    if(!String(inf.adr||'').trim()&&!r.adres) bilgi.push('adres');
    var ortakVar=ortakYerler.some(function(y){ return y.F.id===F.id&&y.sube===u.sube; });
    var ortakTam=!ortakVar||window.Ortak.say(F.id,u.sube)===window.Ortak.ALAN.length;
    var kisi=(V.kisiler[F.id+'|'+u.sube]||[]).length;
    var say={eksik:0,dolmus:0,yak:0,kontrol:0}, veriYok=!u.recs.length;
    u.recs.forEach(function(x){ belgeler(V,x).forEach(function(b){ if(say[b.d]!==undefined) say[b.d]++; if(b.d==='yok') veriYok=true; }); });
    var evrakTam=!veriYok&&!say.eksik&&!say.dolmus&&!say.kontrol;
    var eksik=[];
    if(bilgi.length||!ortakTam) eksik.push('şube bilgisi');
    if(!kisi) eksik.push('personel');
    if(!evrakTam) eksik.push('evrak');
    return {bilgi:bilgi,ortakVar:ortakVar,ortakTam:ortakTam,kisi:kisi,say:say,veriYok:veriYok,evrakTam:evrakTam,eksik:eksik};
  }
  function evrakYazi(s){
    var p=[]; if(s.say.eksik) p.push(s.say.eksik+' eksik'); if(s.say.dolmus) p.push(s.say.dolmus+' dolmuş'); if(s.say.yak) p.push(s.say.yak+' yaklaşıyor'); if(s.say.kontrol) p.push(s.say.kontrol+' kontrol edilmeli');
    if(s.veriYok) p.push('belge bilgisi alınmamış');
    return p.join(' · ')||'güncel';
  }

  function ciz(UI,fid,sube,secenek){
    var E=UI.E, V=UI.veri(), ana=document.getElementById('ana');
    var eski=ana.getAttribute('data-sayfa')==='firmalar'?KAY:0;
    var F=fid?UI.firma(fid):null; if(fid&&!F){ location.replace('#firmalar'); return; }
    var OY=window.Ortak.yerler(UI);
    function acikBirimler(f){ return UI.birimler(f); }
    var B=F?acikBirimler(F):[];
    if(F&&sube!=null&&!B.some(function(u){ return u.sube===sube; })){
      if(F.sbp&&F.sbp[sube]) B.push({fid:F.id,sube:sube,ad:sube,recs:V.lk.byUnit[F.id+'|'+sube]||[]});
      else { location.replace(adres(F.id,null)); return; }
    }
    /* Tek birimli firmada şube adımı kendiliğinden seçilir */
    var secili=F&&sube==null&&B.length===1?B[0].sube:sube;
    var U=F&&secili!=null?B.filter(function(u){ return u.sube===secili; })[0]:null;

    var kok=E('div','akis akis-'+(U?'3':F?'2':'1')); ana.appendChild(kok);
    function sutun(no,ad){ var s=E('section','akis-sutun s'+no); s.appendChild(E('h2',null,ad)); kok.appendChild(s); return s; }
    function satir(yer,o){
      var x=E(o.href?'a':(o.tik?'button':'div'),'akis-satir'+(o.secili?' secili':''));
      if(o.href) x.href=o.href; if(o.tik){ x.type='button'; x.addEventListener('click',o.tik); } if(o.once) x.addEventListener('click',o.once);
      if(o.secili) x.setAttribute('aria-current','true');
      var m=E('span','akis-ad'); m.appendChild(E('b',null,o.ad)); if(o.alt) m.appendChild(E('small',null,o.alt)); if(o.chip&&o.chip.length){ var cs=E('span','akis-chipler'); o.chip.forEach(function(c){ cs.appendChild(E('span','akis-chip '+c[1],c[0])); }); m.appendChild(cs); } x.appendChild(m);
      if(o.rozet) x.appendChild(E('span','rozet '+(o.sinif||''),o.rozet));
      yer.appendChild(x); return x;
    }
    function evChip(say,veriYok,c){ if(say.eksik) c.push([say.eksik+' evrak eksik','c-kot']); if(say.dolmus) c.push([say.dolmus+' evrak süresi dolmuş','c-kot']); if(say.yak) c.push([say.yak+' evrak yaklaşıyor','c-uy']); if(say.kontrol) c.push([say.kontrol+' evrak kontrol edilmeli','c-uy']); if(veriYok) c.push(['belge bilgisi alınmamış','c-uy']); }
    function tamEksik(yer,tam,o){ o.rozet=tam?'Tamam':'Eksik'; o.sinif=tam?'e-uygun':'e-eksik'; return satir(yer,o); }

    /* 1. Firma */
    var s1=sutun(1,'Firmalar');
    var q=E('input','ara'); q.type='search'; q.placeholder='Firma veya şube ara'; q.setAttribute('aria-label','Firma veya şube ara'); q.value=ARA; s1.appendChild(q);
    var gl=E('label','secim'), gc=document.createElement('input'); gc.type='checkbox'; gc.checked=grupAcik(); gl.appendChild(gc); gl.appendChild(document.createTextNode(' Aynı firmayı tek satırda göster'));
    gc.addEventListener('change',function(){ try{ localStorage.setItem('kigu-grup',gc.checked?'1':'0'); }catch(e){} window.dispatchEvent(new HashChangeEvent('hashchange')); }); s1.appendChild(gl);
    var lgB=E('button','dugme','Firma logolarını yükle'); lgB.type='button'; lgB.style.margin='8px 0'; var lgH=E('div'); lgH.hidden=true; lgH.style.margin='4px 0 12px';
    lgB.addEventListener('click',function(){ lgH.hidden=!lgH.hidden; if(!lgH.hidden) window.Logo.panel(UI,V,lgH); }); s1.appendChild(lgB); s1.appendChild(lgH);
    var fl=E('div','akis-liste'); s1.appendChild(fl);
    fl.addEventListener('scroll',function(){ KAY=fl.scrollTop; });
    var hepsi=V.firmalar.filter(function(f){ return secenek.pasif||!f.pasif||(F&&f.id===F.id); }).map(function(f){
      var b=acikBirimler(f), ak=K.akkurt(f.name), n=0, oz={say:{eksik:0,dolmus:0,yak:0,kontrol:0},veriYok:0,kisiYok:0,bilgiEk:0};
      if(!ak) b.forEach(function(u){ var d=incele(UI,f,u,OY); if(d.eksik.length) n++; ['eksik','dolmus','yak','kontrol'].forEach(function(k){ oz.say[k]+=d.say[k]; }); if(d.veriYok) oz.veriYok++; if(!d.kisi) oz.kisiYok++; if(d.bilgi.length||!d.ortakTam) oz.bilgiEk++; });
      return {f:f,ad:UI.firmaAd(f),b:b,ak:ak,n:n,oz:oz,gm:secenek.gorunmeyen.firmalar.indexOf(f)>=0};
    }).sort(function(a,b){ return a.ad.localeCompare(b.ad,'tr'); });
    var gh=H.grupHarita(hepsi.map(function(x){ return x.f.name||x.ad; })), GR={}; hepsi.forEach(function(x){ x.k=gh(x.f.name||x.ad); (GR[x.k]=GR[x.k]||[]).push(x); });
    function kardes(f){ var k=gh(f.name||''); return grupAcik()?(GR[k]||[]).filter(function(x){ return x.f.id!==f.id; }):[]; }
    function firmaCiz(){
      fl.textContent=''; var s=duz(ARA).trim(), ac=grupAcik();
      var l=hepsi.filter(function(x){ var m=!s||duz(x.ad+' '+(x.f.name||'')+' '+x.b.map(function(u){ return u.ad; }).join(' ')).indexOf(s)>=0; if(!ac) return m;
        var G=GR[x.k]; var asil=G.slice().sort(function(a,b){ return b.b.filter(function(u){ return u.sube; }).length-a.b.filter(function(u){ return u.sube; }).length; })[0];
        if(asil!==x) return false; return m||G.some(function(y){ return duz(y.ad+' '+y.b.map(function(u){ return u.ad; }).join(' ')).indexOf(s)>=0; }); });
      l.forEach(function(x){
        var G=ac?GR[x.k]:[x], sb=0, n=0, gm=false, T={say:{eksik:0,dolmus:0,yak:0,kontrol:0},veriYok:0,kisiYok:0,bilgiEk:0}; G.forEach(function(y){ sb+=y.b.filter(function(u){ return u.sube; }).length; n+=y.n; gm=gm||y.gm; ['eksik','dolmus','yak','kontrol'].forEach(function(k){ T.say[k]+=y.oz.say[k]; }); T.veriYok+=y.oz.veriYok; T.kisiYok+=y.oz.kisiYok; T.bilgiEk+=y.oz.bilgiEk; });
        x=Object.assign({},x,{n:n,gm:gm,sec:F&&G.some(function(y){ return y.f.id===F.id; })});
        var ch=[]; if(x.gm) ch.push(['Teksen’de görünmüyor','c-uy']); if(x.f.arsiv) ch.push(['arşiv','']); else if(x.f.pasif) ch.push(['pasif','']);
        if(x.ak) ch.push(['yalnız görüntüleme','']); else { evChip(T.say,T.veriYok,ch); if(T.kisiYok) ch.push([T.kisiYok+' birimde personel yok','c-uy']); if(T.bilgiEk) ch.push([T.bilgiEk+' birimde bilgi eksik','c-uy']); if(!x.n&&!x.gm) ch.push(['her şey güncel','c-iyi']); }
        var o={ad:x.ad,alt:(sb?sb+' şube':'şubesiz'),chip:ch,href:adres(x.f.id,null),secili:!!x.sec};
        if(x.ak){ o.rozet='Yalnız görüntüleme'; satir(fl,o); } else tamEksik(fl,!x.n,o);
      });
      if(!l.length) fl.appendChild(E('p','not',V.firmalar.length?'Aramaya uyan firma yok.':'Bu tarayıcıda kayıtlı firma yok.'));
    }
    q.addEventListener('input',function(){ ARA=q.value; KAY=0; firmaCiz(); }); firmaCiz();

    /* 2. Şube */
    var s2=sutun(2,'Şubeler');
    if(!F) s2.appendChild(E('p','not','Soldan (telefonda yukarıdan) bir firma seçin.'));
    else{
      var ak=K.akkurt(F.name), inf=F.info||{}, gercek=B.filter(function(u){ return u.sube; }).length;
      s2.appendChild(E('p','akis-baslik',UI.firmaAd(F)));
      var fb=!!(String(inf.sgk||'').trim()||String(inf.adr||'').trim()||B.some(function(u){ return !u.sube&&u.recs.length; }));
      var fo={ad:'Firma bilgisi',alt:[inf.sgk?'SGK '+inf.sgk:'',inf.adr||''].filter(Boolean).join(' · ')||(gercek?'bilgiler şubelerde':'SGK no ve adres girilmemiş'),href:'#firma/'+encodeURIComponent(F.id)};
      var sl=E('div','akis-liste'); s2.appendChild(sl);
      if(ak) satir(sl,fo); else tamEksik(sl,fb||gercek>0,fo);
      B.forEach(function(u){
        var d=incele(UI,F,u,OY);
        var ch=[]; if(u.sube&&F.sbp&&F.sbp[u.sube]) ch.push(['pasif','']); if(!ak){ evChip(d.say,d.veriYok,ch); if(!d.kisi) ch.push(['personel girilmemiş','c-uy']); if(d.bilgi.length||!d.ortakTam) ch.push(['şube bilgisi eksik','c-uy']); if(!d.eksik.length) ch.push(['her şey güncel','c-iyi']); }
        var o={ad:u.ad,alt:d.kisi+' kişi',chip:ch,href:adres(F.id,u.sube),secili:U&&U.sube===u.sube};
        if(ak) satir(sl,o); else tamEksik(sl,!d.eksik.length,o);
      });
      kardes(F).forEach(function(y){ y.b.forEach(function(u){ var d=incele(UI,y.f,u,OY); var ch2=[]; if(!ak){ evChip(d.say,d.veriYok,ch2); if(!d.kisi) ch2.push(['personel girilmemiş','c-uy']); if(d.bilgi.length||!d.ortakTam) ch2.push(['şube bilgisi eksik','c-uy']); if(!d.eksik.length) ch2.push(['her şey güncel','c-iyi']); } var o={ad:u.sube?u.ad:'Firma geneli',alt:y.ad+(u.sube?'':' · şubesiz')+' · '+d.kisi+' kişi',chip:ch2,href:adres(y.f.id,u.sube)}; if(ak) satir(sl,o); else tamEksik(sl,!d.eksik.length,o); }); });
      satir(sl,{ad:'Firma sayfası ›',alt:'şube ekle, düzenle, pasife al, arşivle',href:'#firma/'+encodeURIComponent(F.id)});
    }

    /* 3. Personel (ve şube bilgisi)  4. Evraklar */
    var s3=sutun(3,'Personel'), s4=sutun(4,'Evraklar');
    if(!U){ s3.appendChild(E('p','not',F?'Bir şube seçin.':'Önce firma, sonra şube seçin.')); s4.appendChild(E('p','not','Şube seçilince evraklar burada görünür.')); }
    else{
      var ak2=K.akkurt(F.name)||K.akkurt(U.sube), D=incele(UI,F,U,OY);
      s3.appendChild(E('p','akis-baslik',U.ad)); var g3=E('div','akis-izgara'); s3.appendChild(g3);
      var bo={ad:'Şube bilgisi',alt:D.bilgi.length?'girilmemiş: '+D.bilgi.join(', '):'SGK no ve adres var',href:UI.panoAdres(F.id,U.sube)};
      if(ak2) satir(g3,bo); else tamEksik(g3,!D.bilgi.length,bo);
      if(D.ortakVar) tamEksik(g3,D.ortakTam,{ad:'Şube ortak bilgileri',alt:window.Ortak.durumYazi(F.id,U.sube),href:window.Ortak.adres(F.id,U.sube)});
      var L=(V.kisiler[F.id+'|'+U.sube]||[]).slice().sort(function(a,b){ return String(a.ad||'').localeCompare(String(b.ad||''),'tr'); });
      var po={ad:'Personel ('+L.length+')',alt:'ekle, düzenle, eğitim tarihleri',href:'#personel/'+encodeURIComponent(F.id)+'/'+encodeURIComponent(U.sube)};
      if(ak2) satir(g3,po); else tamEksik(g3,!!L.length,po);
      if(L.length){
        var th=(U.recs[0]||{}).tehlike, det=E('details','akis-kisiler'); det.open=window.matchMedia('(min-width:1000px)').matches; det.appendChild(E('summary',null,'Kişi listesi'));
        var kl=E('div','akis-izgara'); det.appendChild(kl);
        L.forEach(function(x){ var d=window.Personel.durum(x,th); satir(kl,{ad:x.ad||'(adsız)',alt:[x.gorev,d.yazi].filter(Boolean).join(' · ')}); });
        s3.appendChild(det);
      }

      s4.appendChild(E('p','akis-baslik',U.ad+' · '+evrakYazi(D)));
      if(!U.recs.length) s4.appendChild(E('p','not','Bu şubeye bağlı Teksen kaydı yok; belge durumu gösterilemiyor.'));
      var g4=E('div','akis-izgara');
      U.recs.forEach(function(r){
        if(U.recs.length>1){ if(g4.childNodes.length){ s4.appendChild(g4); g4=E('div','akis-izgara'); } s4.appendChild(E('h3',null,window.Hesap.yerAd(r))); }
        belgeler(V,r).forEach(function(b){
          var h=hedef(UI,F,U.sube,r,b.k);
          var o={ad:b.ad,alt:b.msg+(b.last?' · son dosya '+H.vTr(b.last):'')+(h?' · '+h.yazi+' ›':''),rozet:DAD[b.d],sinif:SINIF[b.d]};
          if(h){ o.href=h.href; o.once=h.once; } else o.tik=function(){ var p=UI.pencere(b.ad); p.appendChild(E('p','bilgi',DAD[b.d]+' · '+b.msg+(b.last?' · son dosya '+H.vTr(b.last):''))); p.appendChild(E('p','not','Bu bilgi Teksen’den gelir; bu uygulamada değiştirilmez.')); };
          var ev=E('div','akis-evrak'); g4.appendChild(ev); satir(ev,o);
          window.Belge.ekle(UI,ev,F.id,U.sube,b,!ak2&&K.onayli(),function(){ UI.ciz(); });
        });
        if(U.recs.length>1){ s4.appendChild(g4); g4=E('div','akis-izgara'); }
      });
      satir(g4,{ad:'Şube panosu ›',alt:'ziyaret, uygunsuzluk, eğitim, görevlendirme',href:UI.panoAdres(F.id,U.sube)}); s4.appendChild(g4);
      window.Periyodik.ciz(UI,s4,F.id,U.sube,!ak2&&K.onayli());
    }
    ana.setAttribute('data-sayfa','firmalar');
    if(eski) fl.scrollTop=eski;
  }
  return {ciz:ciz,hedef:hedef,belgeler:belgeler,incele:incele,adres:adres};
})();
