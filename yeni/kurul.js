/* İSG Kurulu toplantı kaydı: yalnız 50 ve üstü çalışanı olan şubelerde. Kurul en az 3 ayda bir toplanır. Kayıtlar bu cihazda durur ve yedeğe girer. */
window.Kurul=(function(){
  var ANAHTAR='kigu-kurul-v1', ARALIK=3;
  function coz(ham){ var o=null; try{ o=ham?JSON.parse(ham):null; }catch(e){} if(!o||!Array.isArray(o.list)) o={v:1,list:[]}; return o; }
  function oku(){ return coz(localStorage.getItem(ANAHTAR)); }
  function yaz(o){ try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); } if(window.Esitle) window.Esitle.degisti(); }
  function bugun(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function tr(v){ var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||''); return m?m[3]+'.'+m[2]+'.'+m[1]:(v||''); }
  function ayEkle(iso,n){ var y=+iso.slice(0,4), m=+iso.slice(5,7)-1+n, g=+iso.slice(8,10), son=new Date(Date.UTC(y,m+1,0)).getUTCDate(); return new Date(Date.UTC(y,m,Math.min(g,son))).toISOString().slice(0,10); }
  function gun(a,b){ return Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/864e5); }
  /* Şubede en az bir Teksen kaydında 50 ve üstü çalışan varsa kurul gerekir */
  function gerekli(recs){ return (recs||[]).some(function(r){ return parseInt(r.calisan,10)>=50; }); }
  function yerKayit(fid,sube){ return oku().list.filter(function(k){ return !k.silindi&&k.fid===fid&&(k.sube||'')===(sube||''); }).sort(function(a,b){ return String(b.tarih).localeCompare(String(a.tarih)); }); }
  /* {k: 'yok'|'gec'|'yak'|'iyi', sonraki, gun} */
  function durum(fid,sube){
    var L=yerKayit(fid,sube), b=bugun();
    if(!L.length) return {k:'yok'};
    var son=L[0].tarih, sonraki=L[0].sonraki||ayEkle(son,ARALIK), g=gun(b,sonraki);
    return {k:g<0?'gec':(g<=30?'yak':'iyi'),sonraki:sonraki,gun:g,son:son};
  }
  function durumYazi(fid,sube){
    var d=durum(fid,sube);
    if(d.k==='yok') return 'toplantı kaydı yok';
    if(d.k==='gec') return (-d.gun)+' gün gecikmiş · son: '+tr(d.son);
    if(d.k==='yak') return 'sonraki '+tr(d.sonraki)+' · '+d.gun+' gün kaldı';
    return 'sonraki '+tr(d.sonraki);
  }
  function sayfa(UI,fid,sube0){
    var E=UI.E, ana=document.getElementById('ana'), YF=UI.firma(fid), sube=(sube0==='~'?'':sube0)||'';
    UI.sayfa('İSG Kurulu: '+(YF?UI.firmaAd(YF):'')+(sube?' · '+sube:''),'Kurul en az 3 ayda bir toplanır. Toplantı tarihini, gündemi ve kararları yazın; sonraki toplantı tarihi otomatik hesaplanır.',[['Şube sayfası',UI.panoAdres(fid,sube)]]);
    if(!YF){ ana.appendChild(E('p','bilgi uyari','Firma bu cihazda bulunamadı.')); return; }
    if(!window.Kayit.onayli()) return;
    function dugme(metin,fn,sinif){ var b=E('button',sinif||'dugme',metin); b.type='button'; b.addEventListener('click',fn); return b; }
    var d0=durum(fid,sube); ana.appendChild(E('p',d0.k==='gec'?'bilgi uyari':'bilgi','Durum: '+durumYazi(fid,sube)+'.'));
    var ust=E('div','islemler'); ana.appendChild(ust); var formYeri=E('div'); ana.appendChild(formYeri); var liste=E('div'); ana.appendChild(liste);
    ust.appendChild(dugme('+ Toplantı kaydı ekle',function(){ form(null); },'dugme ana'));
    function form(k){
      formYeri.textContent=''; var P=E('div','panel'); formYeri.appendChild(P); P.appendChild(E('h3',null,k?'Toplantı kaydını düzenle':'Yeni toplantı kaydı'));
      function alan(ad,tip,deger,uzun){ var l=E('label'); l.appendChild(E('span',null,ad)); var i=document.createElement(tip==='area'?'textarea':'input'); if(tip==='area') i.rows=uzun||3; else i.type=tip; i.value=deger||''; i.style.width='100%'; l.appendChild(i); P.appendChild(l); return i; }
      var iT=alan('Toplantı tarihi','date',k&&k.tarih||''); iT.max=bugun();
      var iG=alan('Gündem','area',k&&k.gundem,3), iK=alan('Alınan kararlar','area',k&&k.karar,4);
      var iS=alan('Sonraki toplantı tarihi (boşsa 3 ay sonrası)','date',k&&k.sonraki||'');
      var iN=alan('Not (isteğe bağlı)','area',k&&k.not,2); P.appendChild(E('p','not','Kişi adı veya sağlık bilgisi yazmayın.'));
      var hata=E('p','bilgi uyari'); hata.hidden=true; P.appendChild(hata); var d=E('div','islemler'); P.appendChild(d);
      d.appendChild(dugme('Kaydet',function(){
        try{
          if(!iT.value) throw new Error('Toplantı tarihini seçin.');
          if(iT.value>bugun()) throw new Error('Toplantı tarihi bugünden sonra olamaz.');
          if(iS.value&&iS.value<iT.value) throw new Error('Sonraki toplantı tarihi toplantı tarihinden önce olamaz.');
          var o=oku(), r=k?o.list.filter(function(x){ return x.id===k.id; })[0]:null;
          if(!r){ r={id:'q'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),fid:fid,sube:sube,olusma:Date.now()}; o.list.push(r); }
          r.tarih=iT.value; r.gundem=iG.value; r.karar=iK.value; r.sonraki=iS.value; r.not=iN.value; r.t=Date.now(); yaz(o); UI.ciz();
        }catch(e){ hata.textContent=e.message||String(e); hata.hidden=false; }
      },'dugme ana'));
      d.appendChild(dugme('Vazgeç',function(){ formYeri.textContent=''; }));
      if(k) d.appendChild(dugme('Sil',function(){ if(!confirm('Bu toplantı kaydı silinsin mi?')) return; try{ var o=oku(), r=o.list.filter(function(x){ return x.id===k.id; })[0]; if(r){ r.silindi=Date.now(); yaz(o); } UI.ciz(); }catch(e){ hata.textContent=e.message||String(e); hata.hidden=false; } }));
    }
    var L=yerKayit(fid,sube);
    if(!L.length){ liste.appendChild(E('p','not','Henüz toplantı kaydı yok.')); return; }
    L.forEach(function(k){
      var kart=E('div','panel'); kart.style.margin='8px 0'; kart.appendChild(E('h3',null,tr(k.tarih)));
      if(k.gundem) kart.appendChild(E('p',null,'Gündem: '+(k.gundem.length>200?k.gundem.slice(0,200)+'…':k.gundem)));
      if(k.karar) kart.appendChild(E('p',null,'Kararlar: '+(k.karar.length>300?k.karar.slice(0,300)+'…':k.karar)));
      kart.appendChild(E('p','not','Sonraki toplantı: '+tr(k.sonraki||ayEkle(k.tarih,ARALIK))));
      kart.appendChild(dugme('Düzenle',function(){ form(k); })); liste.appendChild(kart);
    });
  }
  /* Genel durum için: gerekli yerlerde toplantısı gecikmiş olanlar */
  function say(yerler){ var r=[]; (yerler||[]).forEach(function(y){ var d=durum(y.fid,y.sube); if(d.k==='gec'||d.k==='yok') r.push({fid:y.fid,sube:y.sube,k:d.k}); }); return r; }
  return {ANAHTAR:ANAHTAR,oku:oku,gerekli:gerekli,durum:durum,durumYazi:durumYazi,sayfa:sayfa,say:say};
})();
