/* Evrak sayfası: kayıtlı Teksen belge bilgilerini listeler. Hiçbir kaydı YAZMAZ, DEĞİŞTİRMEZ, SİLMEZ.
   Durum kuralı hesap.js docEval ile aynıdır. */
window.Evrak=(function(){
  var H=window.Hesap;
  /* sıra: önce ilgilenilmesi gerekenler */
  var DURUM=[['eksik','Eksik veya yenilenecek'],['yak','Yaklaşıyor'],['kontrol','Kontrol edilmeli'],['verisiz','Bilgi alınmamış'],['uygun','Güncel']];
  var KOD={yok:'eksik',eski:'eksik',yak:'yak',bil:'kontrol',ok:'uygun'};
  var SEC={durum:'',tur:'',ara:''}, ADIM=100;

  function durumAdi(k){ return DURUM.filter(function(d){ return d[0]===k; })[0][1]; }
  function gizli(F,sube){ return !!F&&!!(F.pasif||F.arsiv||(sube&&F.sbp&&F.sbp[sube])); }

  function satirlar(UI){
    var V=UI.veri(), bugun=H.today(), dM={}, out=[], gizlenen=0;
    V.data.d.forEach(function(x){ dM[x.sicil]=x.docs; });
    V.data.f.forEach(function(r){
      var l=V.lk.byRec[r.sicil]||null, F=l?UI.firma(l.fid):null;
      if(gizli(F,l&&l.sube)){ gizlenen++; return; }
      var yer=(r.ad||'(adsız)')+(r.sube?' · '+r.sube:''), dd=dM[r.sicil];
      var ortak={sicil:r.sicil,yer:yer,fid:F?l.fid:'',sube:F?l.sube:'',firma:F?UI.firmaAd(F):''};
      if(!dd||!Object.keys(dd).length){ out.push(Object.assign({tur:'',ad:'Belge bilgisi',d:'verisiz',msg:'Bu kaydın belge bilgisi alınmamış',last:'',dosya:''},ortak)); return; }
      H.DTYPES.forEach(function(t){
        var e=H.docEval(t[0],dd[t[0]],r.tehlike,bugun);
        out.push(Object.assign({tur:t[0],ad:t[1],d:KOD[e.s],msg:e.msg,last:e.last,dosya:e.ad},ortak));
      });
    });
    var sira={}; DURUM.forEach(function(d,i){ sira[d[0]]=i; });
    out.sort(function(a,b){ return H.trd(a.yer).localeCompare(H.trd(b.yer),'tr')||sira[a.d]-sira[b.d]; });
    return {liste:out,gizlenen:gizlenen};
  }

  function ayrinti(UI,s){
    var E=UI.E, p=UI.pencere(s.ad);
    [['Firma / şube',s.yer],['Durum',durumAdi(s.d)],['Açıklama',s.msg],['Son dosya tarihi',s.last?H.vTr(s.last):'–'],['Dosya adı',s.dosya||'–']].forEach(function(x){
      var d=E('div','satir'); d.appendChild(E('b',null,x[0])); d.appendChild(E('span',null,x[1])); p.appendChild(d);
    });
    p.appendChild(E('p','not','Dosyanın kendisi bu uygulamada yoktur; Teksen’den alınan ad ve tarih gösterilir.'));
    if(s.fid){ var a=E('a','satir'); a.href=UI.panoAdres(s.fid,s.sube); a.appendChild(E('b',null,'Şube panosuna git ›')); a.addEventListener('click',function(){ UI.kapat(); }); p.appendChild(a); }
  }

  function sayfa(UI,fid,sube){
    var E=UI.E, ana=document.getElementById('ana');
    UI.sayfa('Evrak','Firma belgelerinin bugünkü durumu. Bu sayfa kayıt değiştirmez.');
    var R=satirlar(UI);
    if(!R.liste.length){ ana.appendChild(E('p','bilgi',R.gizlenen?'Yalnız pasif veya arşivdeki kayıtlar var; bunlar listelenmez.':'Bu tarayıcıda kayıtlı Teksen verisi yok.')); return; }

    var kart=E('div','bilgi form evrak-sec'); ana.appendChild(kart);
    function alan(ad){ var l=E('label'), s=E('select'); l.appendChild(E('span',null,ad)); l.appendChild(s); kart.appendChild(l); return s; }
    function secenek(s,v,y){ var o=E('option',null,y); o.value=v; s.appendChild(o); }
    var sF=alan('Firma'), sS=alan('Şube'), sT=alan('Belge türü');
    var firmalar={}; R.liste.forEach(function(s){ if(s.fid) firmalar[s.fid]=s.firma; });
    secenek(sF,'','Tüm firmalar');
    Object.keys(firmalar).sort(function(a,b){ return firmalar[a].localeCompare(firmalar[b],'tr'); }).forEach(function(k){ secenek(sF,k,firmalar[k]); });
    secenek(sT,'','Tüm belgeler'); H.DTYPES.forEach(function(t){ secenek(sT,t[0],t[1]); });
    sT.value=SEC.tur;
    /* Seçim adrese yazılır: geri dönünce aynı firma/şube açılır */
    sF.value=firmalar[fid]?fid:'';
    function subeDoldur(){
      sS.textContent=''; secenek(sS,'*','Tüm şubeler'); sS.disabled=!sF.value;
      var g={}; R.liste.forEach(function(s){ if(s.fid===sF.value&&sF.value&&g[s.sube]===undefined){ g[s.sube]=1; secenek(sS,'='+s.sube,s.sube||'Firma geneli'); } });
    }
    subeDoldur();
    if(sF.value&&sube){ sS.value=sube; if(sS.value!==sube) sS.value='*'; }
    if(sS.selectedIndex<0) sS.value='*';

    var cipler=E('div','cipler'); cipler.setAttribute('role','group'); cipler.setAttribute('aria-label','Duruma göre süz'); ana.appendChild(cipler);
    var q=E('input','ara'); q.type='search'; q.placeholder='Firma, şube veya belge ara'; q.setAttribute('aria-label','Firma, şube veya belge ara'); q.value=SEC.ara; ana.appendChild(q);
    var sayac=E('p','not'); sayac.setAttribute('role','status'); ana.appendChild(sayac);
    var liste=E('div','evrak-liste'); ana.appendChild(liste);
    var daha=E('button','dugme','Daha fazla göster'); daha.type='button'; ana.appendChild(daha);
    ana.appendChild(E('p','not','7 belge türünün hepsi listelenir. Ana sayfadaki “Belge uyarısı” yalnız temel belgeleri ve firma/şube sayısını gösterdiği için sayılar farklı olabilir.'+(R.gizlenen?' Pasif veya arşivdeki '+R.gizlenen+' kayıt listelenmedi.':'')));

    var sinir=ADIM;
    function ciz(){
      var ara=H.trd(SEC.ara.trim());
      var on=R.liste.filter(function(s){
        if(sF.value&&s.fid!==sF.value) return false;
        if(sF.value&&sS.value!=='*'&&'='+s.sube!==sS.value) return false;
        /* belge bilgisi olmayan kayıt, tür seçilse de görünür kalır */
        if(SEC.tur&&s.tur&&s.tur!==SEC.tur) return false;
        return !ara||H.trd(s.yer+' '+s.firma+' '+s.ad).indexOf(ara)>=0;
      });
      var say={}; on.forEach(function(s){ say[s.d]=(say[s.d]||0)+1; });
      cipler.textContent='';
      [['','Hepsi']].concat(DURUM).forEach(function(d){
        var b=E('button','cip'+(d[0]?' e-'+d[0]:''),d[1]+' ('+(d[0]?say[d[0]]||0:on.length)+')'); b.type='button'; b.setAttribute('aria-pressed',SEC.durum===d[0]?'true':'false');
        b.addEventListener('click',function(){ SEC.durum=d[0]; sinir=ADIM; ciz(); var y=cipler.querySelector('[aria-pressed=true]'); if(y) y.focus(); }); cipler.appendChild(b);
      });
      var son=SEC.durum?on.filter(function(s){ return s.d===SEC.durum; }):on;
      sayac.textContent=son.length+' satır'+(son.length>sinir?' · ilk '+sinir+' tanesi gösteriliyor':'');
      liste.textContent='';
      if(!son.length) liste.appendChild(E('p','bilgi','Bu seçime uyan kayıt yok.'));
      son.slice(0,sinir).forEach(function(s){
        var b=E('button','evrak-satir'); b.type='button';
        var sol=E('span','evrak-ad'); sol.appendChild(E('b',null,s.ad)); sol.appendChild(E('small',null,s.yer)); b.appendChild(sol);
        b.appendChild(E('span','rozet e-'+s.d,durumAdi(s.d)));
        b.appendChild(E('span','evrak-tarih',s.last?'Son dosya '+H.vTr(s.last):'Tarih yok'));
        b.addEventListener('click',function(){ ayrinti(UI,s); }); liste.appendChild(b);
      });
      daha.hidden=son.length<=sinir;
    }
    function adres(){ history.replaceState(null,'','#evrak'+(sF.value?'/'+encodeURIComponent(sF.value)+(sS.value!=='*'?'/'+encodeURIComponent(sS.value):''):'')); }
    sF.addEventListener('change',function(){ subeDoldur(); sinir=ADIM; adres(); ciz(); });
    sS.addEventListener('change',function(){ sinir=ADIM; adres(); ciz(); });
    sT.addEventListener('change',function(){ SEC.tur=sT.value; sinir=ADIM; ciz(); });
    q.addEventListener('input',function(){ SEC.ara=q.value; sinir=ADIM; ciz(); });
    daha.addEventListener('click',function(){ sinir+=ADIM; ciz(); });
    ciz();
  }

  return {sayfa:sayfa};
})();
