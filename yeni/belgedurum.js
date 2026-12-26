/* Belge durumu: şube başına belgenin (risk, acil durum planı…) hangi aşamada olduğunu tutar: taslak, işverene sunuldu, imzalandı. Belgenin kendisi değil, yalnız durum ve tarih. */
window.BelgeDurum=(function(){
  var A='kigu-bdurum-v1', D=[['','Durum seçilmedi'],['taslak','Taslak'],['sunuldu','İşverene sunuldu'],['imzali','İmzalandı (asıl sizde)']];
  function oku(){ try{ var o=JSON.parse(localStorage.getItem(A)||'{}'); return o&&typeof o==='object'?o:{}; }catch(e){ return {}; } }
  function yaz(o){ try{ localStorage.setItem(A,JSON.stringify(o)); if(window.Esitle&&window.Esitle.degisti) window.Esitle.degisti(); }catch(e){} }
  function bugun(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function ad(v){ for(var i=0;i<D.length;i++) if(D[i][0]===v) return D[i][1]; return ''; }
  function kutu(UI,yer,key,kap){
    var E=UI.E, o=oku(), k=(o[yer]&&o[yer][key])||{d:'',t:''};
    var w=E('div','form'), l=E('label'); l.appendChild(E('span',null,'Belge durumu')); var s=document.createElement('select');
    D.forEach(function(x){ var op=E('option',null,x[1]); op.value=x[0]; if(x[0]===k.d) op.selected=true; s.appendChild(op); }); l.appendChild(s); w.appendChild(l);
    var l2=E('label'); l2.appendChild(E('span',null,'Durum tarihi')); var t=document.createElement('input'); t.type='date'; t.value=k.t||''; l2.appendChild(t); w.appendChild(l2);
    function kaydet(){ var q=oku(); q[yer]=q[yer]||{}; q[yer][key]={d:s.value,t:t.value}; yaz(q); }
    s.addEventListener('change',function(){ if(s.value&&!t.value) t.value=bugun(); kaydet(); });
    t.addEventListener('change',kaydet);
    w.appendChild(E('small','not','Belgeyi siz hazırlarsınız; imzalı asıl nüsha sizde kalır. Burada yalnız aşamasını işaretlersiniz.'));
    kap.appendChild(w);
  }
  return {kutu:kutu,ad:ad,oku:oku};
})();
