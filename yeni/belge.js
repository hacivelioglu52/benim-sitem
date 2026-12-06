/* Belge notları: Teksen'de görünmeyen/eksik belge için "Var / Yok + tarih + not". Yalnız kendi kaydını (kigu-belge-v1) yazar.
   Teksen'den gelen belge durumu DEĞİŞMEZ; bu not yalnız yanında gösterilir. Bu cihazda ve yedekte durur; cihazlar arası eşitlenmez. */
window.Belge=(function(){
  var ANAHTAR='kigu-belge-v1';
  function nesne(x){ return !!x&&typeof x==='object'&&!Array.isArray(x); }
  function coz(ham){
    if(!ham) return {v:1,yer:{}};
    var o; try{ o=JSON.parse(ham); }catch(e){ o=null; }
    if(!nesne(o)||!nesne(o.yer)||!Object.keys(o.yer).every(function(k){ return nesne(o.yer[k]); })) throw new Error('Belge notları okunamadı. Üzerine yazılmadı.');
    return o;
  }
  function oku(){ return coz(localStorage.getItem(ANAHTAR)); }
  function k(fid,sube,belge){ return fid+'|'+(sube||'')+'|'+belge; }
  function al(fid,sube,belge){ try{ return oku().yer[k(fid,sube,belge)]||null; }catch(e){ return null; } }
  /* Yedek geri yüklenirken silinmez: her kayıtta son değiştirilen kalır (silinenler işaretli kalır) */
  function birlestir(mevcutRaw,gelenRaw){
    var a=coz(mevcutRaw), b=coz(gelenRaw);
    Object.keys(b.yer).forEach(function(x){ if(!a.yer[x]||(b.yer[x].t||0)>(a.yer[x].t||0)) a.yer[x]=b.yer[x]; });
    return JSON.stringify(a);
  }
  function tcVar(s){ return /(^|\D)[1-9]\d{10}(?!\d)/.test(String(s||'')); }
  function yaz(fid,sube,belge,v){
    if(tcVar(v.not)) throw new Error('T.C. kimlik no gibi görünen bir sayı var. Silip yeniden deneyin.');
    if(v.d&&v.d!=='V'&&v.d!=='Y') throw new Error('Var veya Yok seçin.');
    var o=oku(); o.yer[k(fid,sube,belge)]={d:v.d||'',tarih:v.tarih||'',not:String(v.not||'').trim().slice(0,500),t:Date.now(),sil:v.d?0:1};
    try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); }
  }
  function trT(i){ return i&&/^\d{4}-\d\d-\d\d$/.test(i)?i.slice(8)+'.'+i.slice(5,7)+'.'+i.slice(0,4):''; }
  function yazi(n){ if(!n||n.sil||!n.d) return ''; return 'Elle not: '+(n.d==='V'?'Var':'Yok')+(n.tarih?' · '+trT(n.tarih):'')+(n.not?' · '+n.not:''); }
  /* Ekranda belge satırının altına küçük düğme ve not satırı koyar */
  function ekle(UI,yer,fid,sube,b,yazilir,yenile){
    var E=UI.E, n=al(fid,sube,b.k), t=yazi(n);
    var gerek=['eksik','dolmus','yok','kontrol'].indexOf(b.d)>=0;
    if(!t&&!(gerek&&yazilir)) return;
    var kap=E('div','akis-notsatir'); yer.appendChild(kap);
    if(t) kap.appendChild(E('small',null,t));
    if(!yazilir) return;
    var bt=E('button','dugme',t?'Notu değiştir':'Var / Yok notu ekle'); bt.type='button'; kap.appendChild(bt);
    bt.addEventListener('click',function(){
      var p=UI.pencere(b.ad+': Var / Yok notu');
      p.appendChild(E('p','not','Teksen’deki durum değişmez ('+b.msg+'). Bu not yalnız bu cihazda yanında gösterilir; kişi adı ve T.C. no yazmayın.'));
      var f=E('form','form'); p.appendChild(f);
      function et(ad,el){ var l=E('label'); l.appendChild(E('span',null,ad)); l.appendChild(el); f.appendChild(l); return el; }
      var s=document.createElement('select'); [['','— boş (notu sil) —'],['V','Var'],['Y','Yok']].forEach(function(x){ var o=E('option',null,x[1]); o.value=x[0]; s.appendChild(o); }); s.value=(n&&!n.sil&&n.d)||''; et('Belge',s);
      var d=document.createElement('input'); d.type='date'; d.value=(n&&n.tarih)||''; et('Tarih (belgenin tarihi veya hazırlanacağı tarih)',d);
      var m=document.createElement('textarea'); m.rows=3; m.value=(n&&n.not)||''; et('Not',m);
      var h=E('p','hata'); h.setAttribute('role','alert'); f.appendChild(h);
      var kb=E('button','dugme ana','Kaydet'); kb.type='submit'; f.appendChild(kb);
      f.addEventListener('submit',function(ev){ ev.preventDefault(); try{ yaz(fid,sube,b.k,{d:s.value,tarih:d.value,not:m.value}); }catch(e){ h.textContent=e.message; return; } UI.kapat(); yenile(); });
    });
  }
  return {ANAHTAR:ANAHTAR,coz:coz,oku:oku,al:al,yaz:yaz,birlestir:birlestir,yazi:yazi,ekle:ekle};
})();
