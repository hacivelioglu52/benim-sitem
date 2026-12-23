/* Şube ortak bilgileri (bütün firmalar; Akkurtlar, pasif ve arşiv hariç).
   Yalnız kendi kaydını (kigu-sube-v1) yazar; firma, personel ve Teksen kayıtlarını değiştirmez.
   Koton ve yıllık değerlendirme raporları boş alanlarını buradan alır. Bu cihazda ve yedekte durur; cihazlar arası eşitlenmez. */
window.Ortak=(function(){
  var ANAHTAR='kigu-sube-v1';
  var ALAN=[['isveren','İşveren / işveren vekili (adı soyadı)',1],['igu','İş güvenliği uzmanı (adı soyadı)',1],['hekim','İşyeri hekimi (adı soyadı)',1],['temsilci','Çalışan temsilcisi (adı soyadı)',0],['kadin','Kadın çalışan sayısı',0],['erkek','Erkek çalışan sayısı',0],['alan','Toplam alan (m²)',0]];
  var SEC={firma:'',secili:{}};
  function nesne(x){ return !!x&&typeof x==='object'&&!Array.isArray(x); }
  function coz(ham){
    if(!ham) return {v:1,yer:{}};
    var o; try{ o=JSON.parse(ham); }catch(e){ o=null; }
    if(!nesne(o)||!nesne(o.yer)||!Object.keys(o.yer).every(function(k){ return nesne(o.yer[k]); })) throw new Error('Şube ortak bilgileri okunamadı. Üzerine yazılmadı.');
    return o;
  }
  function oku(){ return coz(localStorage.getItem(ANAHTAR)); }
  function al(fid,sube){ try{ return oku().yer[fid+'|'+(sube||'')]||{}; }catch(e){ return {}; } }
  /* Yedek geri yüklenirken silinmez: her şubede son değiştirilen kalır */
  function birlestir(mevcutRaw,gelenRaw){
    var a=coz(mevcutRaw), b=coz(gelenRaw);
    Object.keys(b.yer).forEach(function(k){ if(!a.yer[k]||(b.yer[k].t||0)>(a.yer[k].t||0)) a.yer[k]=b.yer[k]; });
    return JSON.stringify(a);
  }
  function tcVar(v){ return Object.keys(v).some(function(k){ return /(^|\D)[1-9]\d{10}(?!\d)/.test(String(v[k])); }); }
  /* degerler: {anahtar: yazılacak alanlar} */
  function yaz(degerler){
    var o=oku();
    Object.keys(degerler).forEach(function(k){
      if(tcVar(degerler[k])) throw new Error('T.C. kimlik no gibi görünen bir sayı var. Silip yeniden deneyin.');
      var y=o.yer[k]||(o.yer[k]={}); Object.keys(degerler[k]).forEach(function(a){ y[a]=String(degerler[k][a]).trim(); }); y.t=Date.now();
    });
    try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); }
  }
  function yerler(UI){ return window.Degerlendirme.yerler(UI).filter(function(y){ return y.sube!=='*'; }); }
  function anahtar(y){ return y.F.id+'|'+y.sube; }
  function say(fid,sube){ var v=al(fid,sube); return ALAN.filter(function(a){ return String(v[a[0]]||'').trim(); }).length; }
  function durumYazi(fid,sube){ var n=say(fid,sube); return n===ALAN.length?'tamam':n+' / '+ALAN.length+' dolu · eksik'; }
  function adres(fid,sube){ return '#ortak/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||''); }

  function sayfa(UI,fid,sube){
    var E=UI.E, ana=document.getElementById('ana');
    var Y=yerler(UI), tek=fid?Y.filter(function(y){ return y.F.id===fid&&y.sube===(sube||''); })[0]:null;
    UI.sayfa('Şube ortak bilgileri',tek?tek.ad:'İmza adlarını bir kez yazıp seçtiğiniz şubelere uygulayın.',tek?[['Şube sayfası',UI.panoAdres(fid,sube||'')]]:null);
    var kap=E('div','form'); kap.id='ortak'; ana.appendChild(kap);
    var durum=E('p','not'); durum.setAttribute('role','status');
    function st(m,hata){ durum.textContent=m||''; durum.className=hata?'bilgi uyari':'not'; }
    var o; try{ o=oku(); }catch(e){ kap.appendChild(E('p','bilgi uyari',e.message)); return; }
    if(fid&&!tek){ kap.appendChild(E('p','bilgi','Bu şube için ortak bilgi girilemiyor (pasif, arşiv veya yalnız görüntülenen kayıt).')); return; }
    if(!Y.length){ kap.appendChild(E('p','not','Kayıtlı şube yok.')); return; }
    function giris(ad,deger,k){ var l=E('label','alt-alan'), i=document.createElement('input'); i.type='text'; i.autocomplete='off'; i.value=deger||''; i.setAttribute('data-ortak',k); if(k==='kadin'||k==='erkek'||k==='alan') i.inputMode='numeric'; l.appendChild(E('span',null,ad)); l.appendChild(i); kap.appendChild(l); return i; }
    function dugme(yer,ad,fn,sinif){ var b=E('button',sinif||'dugme',ad); b.type='button'; b.addEventListener('click',fn); yer.appendChild(b); return b; }
    kap.appendChild(E('p','not','Yalnız ad soyad ve sayı yazın; T.C. no, telefon veya sağlık bilgisi yazmayın. Bu cihazda ve yedekte saklanır, diğer cihaza kendiliğinden geçmez.'));
    var G={};
    if(tek){
      var v=o.yer[anahtar(tek)]||{};
      ALAN.forEach(function(a){ G[a[0]]=giris(a[1],v[a[0]],a[0]); });
      kap.appendChild(durum);
      var is=E('div','islemler alt'); kap.appendChild(is);
      dugme(is,'Kaydet',function(){ var d={}; Object.keys(G).forEach(function(k){ d[k]=G[k].value; }); var t={}; t[anahtar(tek)]=d; try{ yaz(t); st('Kaydedildi.'); }catch(e){ st(e.message,true); } },'dugme ana');
      dugme(is,'Şube sayfasına dön',function(){ location.hash=UI.panoAdres(fid,sube||''); });
      dugme(is,'Birden çok şubeye uygula',function(){ SEC.firma=fid; location.hash='#ortak'; });
      return;
    }
    kap.appendChild(E('h2',null,'1. Bilgiyi yazın'));
    ALAN.filter(function(a){ return a[2]; }).forEach(function(a){ G[a[0]]=giris(a[1],'',a[0]); });
    kap.appendChild(E('p','not','Boş bıraktığınız alan değiştirilmez.'));
    kap.appendChild(E('h2',null,'2. Şubeleri seçin'));
    var firmalar={}; Y.forEach(function(y){ firmalar[y.F.id]=UI.firmaAd(y.F); });
    var sF=document.createElement('select'), l=E('label','alt-alan'); l.appendChild(E('span',null,'Firma')); l.appendChild(sF); kap.appendChild(l);
    [['','Tüm firmalar']].concat(Object.keys(firmalar).sort(function(a,b){ return firmalar[a].localeCompare(firmalar[b],'tr'); }).map(function(k){ return [k,firmalar[k]]; })).forEach(function(x){ var op=E('option',null,x[1]); op.value=x[0]; sF.appendChild(op); });
    sF.value=firmalar[SEC.firma]?SEC.firma:'';
    var ust=E('div','islemler'); kap.appendChild(ust);
    var liste=E('div'); kap.appendChild(liste);
    function gorunen(){ return Y.filter(function(y){ return !sF.value||y.F.id===sF.value; }); }
    function ciz(){
      liste.textContent='';
      gorunen().forEach(function(y){
        var v=al(y.F.id,y.sube), d=E('div','satir-fark'), lb=E('label'), c=document.createElement('input'); c.type='checkbox'; c.value=anahtar(y); c.checked=!!SEC.secili[c.value]; c.style.width='auto'; c.style.marginRight='8px';
        c.addEventListener('change',function(){ SEC.secili[c.value]=c.checked; sayac(); });
        lb.appendChild(c); lb.appendChild(document.createTextNode(y.ad)); d.appendChild(lb);
        d.appendChild(E('div','not',durumYazi(y.F.id,y.sube)+(v.hekim?' · hekim: '+v.hekim:'')));
        var a=E('a',null,'Bu şubeyi aç ›'); a.href=adres(y.F.id,y.sube); d.appendChild(a); liste.appendChild(d);
      });
    }
    function secililer(){ return gorunen().filter(function(y){ return SEC.secili[anahtar(y)]; }); }
    var uy;
    function sayac(){ if(uy) uy.textContent='Seçili '+secililer().length+' şubeye uygula'; }
    dugme(ust,'Listedekilerin hepsini seç',function(){ gorunen().forEach(function(y){ SEC.secili[anahtar(y)]=true; }); ciz(); sayac(); });
    dugme(ust,'Seçimi kaldır',function(){ SEC.secili={}; ciz(); sayac(); });
    sF.addEventListener('change',function(){ SEC.firma=sF.value; ciz(); sayac(); });
    kap.appendChild(durum);
    var alt=E('div','islemler alt'); kap.appendChild(alt);
    uy=dugme(alt,'',function(){
      var d={}; Object.keys(G).forEach(function(k){ if(G[k].value.trim()) d[k]=G[k].value.trim(); });
      if(!Object.keys(d).length){ st('Önce en az bir bilgi yazın.',true); return; }
      var S=secililer(); if(!S.length){ st('Önce şube seçin.',true); return; }
      var degisen=S.filter(function(y){ var v=al(y.F.id,y.sube); return Object.keys(d).some(function(k){ return v[k]&&v[k]!==d[k]; }); });
      if(!confirm(S.length+' şubeye uygulanacak.'+(degisen.length?' '+degisen.length+' şubede farklı bir ad yazılı, değişecek: '+degisen.slice(0,8).map(function(y){ return y.ad; }).join(', ')+(degisen.length>8?'…':''):'')+' Onaylıyor musunuz?')) return;
      var t={}; S.forEach(function(y){ t[anahtar(y)]=d; });
      try{ yaz(t); ciz(); st(S.length+' şubeye uygulandı.'); }catch(e){ st(e.message,true); }
    },'dugme ana');
    ciz(); sayac();
  }
  return {sayfa:sayfa,yaz:yaz,ANAHTAR:ANAHTAR,coz:coz,oku:oku,al:al,birlestir:birlestir,durumYazi:durumYazi,say:say,adres:adres,yerler:yerler,ALAN:ALAN};
})();
