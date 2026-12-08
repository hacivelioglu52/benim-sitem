/* Ziyaret sıklığı: kullanıcının yazdığı değer Teksen'deki yazının yerine geçer.
   Yalnız bu telefonda saklanır (kigu-siklik); Teksen verisi alınınca silinmez, Teksen'e geri yazılmaz. */
window.Siklik=(function(){
  var K='kigu-siklik';
  var HAZIR=[['Haftada bir',7],['15 günde bir',15],['Her ay',30],['2 ayda bir',60],['3 ayda bir',90],['4 ayda bir',120],['6 ayda bir',180],['Yılda bir',365]];
  function oku(){ try{ return JSON.parse(localStorage.getItem(K)||'{}')||{}; }catch(e){ return {}; } }
  function gun(sicil){ var v=oku()[sicil]; return v&&v>0?+v:0; }
  function yaz(sicil,g){ var o=oku(); if(g>0) o[sicil]=Math.round(g); else delete o[sicil]; try{ localStorage.setItem(K,JSON.stringify(o)); }catch(e){} }
  function etiket(g){ for(var i=0;i<HAZIR.length;i++) if(HAZIR[i][1]===g) return HAZIR[i][0]; return g+' günde bir'; }
  function pencere(UI,sicil,teksenYazi,bitti,tum){
    var E=UI.E, p=UI.pencere('Ziyaret sıklığı');
    p.appendChild(E('p','not','Teksen’de yazan: '+(teksenYazi||'yok')+'. Aşağıya yazdığın değer kullanılır; Teksen’e yazılmaz, yalnız bu telefonda durur.'));
    var l=E('label'); l.appendChild(E('span',null,'Ne sıklıkla ziyaret edilir?')); var s=document.createElement('select');
    var o0=E('option',null,'Teksen’deki gibi kalsın'); o0.value='0'; s.appendChild(o0);
    HAZIR.forEach(function(h){ var o=E('option',null,h[0]); o.value=String(h[1]); s.appendChild(o); });
    var oz=E('option',null,'Başka (gün yazacağım)'); oz.value='ozel'; s.appendChild(oz);
    var cur=gun(sicil); s.value=!cur?'0':(HAZIR.some(function(h){ return h[1]===cur; })?String(cur):'ozel'); l.appendChild(s); p.appendChild(l);
    var l2=E('label'); l2.appendChild(E('span',null,'Kaç günde bir?')); var n=document.createElement('input'); n.type='number'; n.min='1'; n.max='730'; n.value=cur||''; l2.appendChild(n); p.appendChild(l2);
    function g(){ l2.hidden=s.value!=='ozel'; } s.addEventListener('change',g); g();
    var tc=null; if(tum&&tum.length>1){ var tl=E('label','secim'); tc=document.createElement('input'); tc.type='checkbox'; tl.appendChild(tc); tl.appendChild(document.createTextNode(' Bu firmanın tüm şubelerine uygula ('+tum.length+' kayıt)')); p.appendChild(tl); }
    var b=E('button','dugme ana','Kaydet'); b.type='button'; p.appendChild(b);
    b.addEventListener('click',function(){ var v=s.value==='ozel'?+n.value:+s.value; if(s.value==='ozel'&&!(v>=1&&v<=730)) return; (tc&&tc.checked?tum:[sicil]).forEach(function(x){ yaz(x,v); }); var kb=document.getElementById('pencere-kapat'); if(kb) kb.click(); if(bitti) bitti(); });
  }
  return {gun:gun,yaz:yaz,etiket:etiket,pencere:pencere,HAZIR:HAZIR};
})();
