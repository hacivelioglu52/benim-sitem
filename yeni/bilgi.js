/* Şube bilgileri tek merkez: formlar ve planlar aynı yerden okur, bir yerde yazılan değişiklik şubeye geri yazılır (onayla) veya uyarı çıkar.
   Öncelik: adres ve çalışan sayısında Teksen kaydı; işveren, uzman, hekim, alan için Şube ortak bilgileri (kigu-sube-v1).
   Teksen'e hiçbir şey yazılmaz: Teksen ile fark çıkarsa yalnız uyarı verilir. */
window.Bilgi=(function(){
  var T=function(s){ return String(s==null?'':s).replace(/\s+/g,' ').trim(); };
  var N=function(s){ return T(s).toLocaleLowerCase('tr'); };
  /* Ortak kayıtta tutulan ekstra anahtarlar (Teksen'de karşılığı yoksa) */
  var ETIKET={isveren:'İşveren / vekili',igu:'İş güvenliği uzmanı',hekim:'İşyeri hekimi',alan:'İşyeri alanı (m²)',adres:'Adres',calisan:'Çalışan sayısı'};
  function al(UI,fid,sube){
    var out={firma:'',sube:sube||'',adres:'',il:'',sicil:'',tehlike:'',calisan:'',alan:'',isveren:'',igu:'',hekim:'',temsilci:'',kaynak:{},teksen:{}};
    try{
      var F=UI.firma(fid); if(!F) return out; out.firma=UI.firmaAd(F);
      var V=UI.veri(), u=UI.birimler(F).filter(function(x){ return x.sube===(sube||''); })[0], rec=(u&&u.recs[0])||{};
      var inf=(sube?(F.sbi||{})[sube]:F.info)||{}, ob=window.Ortak?window.Ortak.al(fid,sube):{};
      var L=((V.kisiler||{})[fid+'|'+(sube||'')]||[]).filter(function(k){ return k&&k.ad; });
      out.il=rec.il||''; out.sicil=rec.sicil||inf.sgk||''; out.tehlike=rec.tehlike||'';
      out.teksen={adres:T(rec.adres),calisan:rec.calisan?String(rec.calisan):''};
      if(T(rec.adres)){ out.adres=T(rec.adres); out.kaynak.adres='Teksen'; }
      else if(T(ob.adres)){ out.adres=T(ob.adres); out.kaynak.adres='Şube bilgisi'; }
      else if(T(inf.adr)){ out.adres=T(inf.adr); out.kaynak.adres='Firma kaydı'; }
      if(rec.calisan){ out.calisan=String(rec.calisan); out.kaynak.calisan='Teksen'; }
      else if((+ob.kadin||0)+(+ob.erkek||0)>0){ out.calisan=String((+ob.kadin||0)+(+ob.erkek||0)); out.kaynak.calisan='Şube bilgisi'; }
      else if(T(ob.calisan)){ out.calisan=T(ob.calisan); out.kaynak.calisan='Şube bilgisi'; }
      else if(L.length){ out.calisan=String(L.length); out.kaynak.calisan='Personel listesi'; }
      ['isveren','igu','hekim','alan','temsilci'].forEach(function(k){ if(T(ob[k])){ out[k]=T(ob[k]); out.kaynak[k]='Şube bilgisi'; } });
    }catch(e){}
    return out;
  }
  /* Formdaki değerleri (anahtar: değer) şube kaydıyla karşılaştırır */
  function farklar(b,deg){
    var g=[];
    Object.keys(deg).forEach(function(k){
      var y=T(deg[k]); if(!y||y.indexOf('…')>=0) return;
      var e=T(b[k]); if(N(e)===N(y)) return;
      var tk=b.teksen&&b.teksen[k];
      g.push({k:k,ad:ETIKET[k]||k,eski:e,yeni:y,teksen:!!(tk&&b.kaynak[k]==='Teksen')});
    });
    return g;
  }
  /* Onay isteyip şube bilgisine yazar; Teksen'le çelişenler için yalnız uyarı verir. Mesaj metni döner. */
  function esitle(UI,fid,sube,deg,bildir){
    var b=al(UI,fid,sube), g=farklar(b,deg); if(!g.length) return '';
    var yaz=g.filter(function(x){ return !x.teksen; }), tk=g.filter(function(x){ return x.teksen; }), ms=[];
    if(yaz.length&&window.Ortak){
      var m='Formda yazdığınız bilgi şube kaydından farklı:\n\n'+yaz.map(function(x){ return '• '+x.ad+': '+(x.eski||'(boş)')+' → '+x.yeni; }).join('\n')+'\n\nŞube bilgisi güncellensin mi? (Bir daha yazmanız gerekmez.)';
      if(confirm(m)){ try{ var d={}; yaz.forEach(function(x){ d[x.k]=x.yeni; }); var t={}; t[fid+'|'+(sube||'')]=d; window.Ortak.yaz(t); ms.push('Şube bilgisi güncellendi: '+yaz.map(function(x){ return x.ad; }).join(', ')+'.'); }catch(e){ ms.push('Şube bilgisi yazılamadı: '+e.message); } }
      else ms.push('Şube bilgisi değişmedi; form ile kayıt farklı kaldı.');
    }
    if(tk.length) ms.push('Teksen kaydıyla fark var ('+tk.map(function(x){ return x.ad+': Teksen "'+x.eski+'", formda "'+x.yeni+'"'; }).join('; ')+'). Uygulama Teksen\'e yazmaz; doğru olan buysa Teksen\'de güncelleyip yeniden içe aktarın.');
    var s=ms.join(' '); if(bildir&&s) bildir(s); return s;
  }
  return {al:al,farklar:farklar,esitle:esitle,ETIKET:ETIKET};
})();
