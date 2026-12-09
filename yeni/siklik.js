/* Ziyaret sıklığı: kullanıcının yazdığı değer Teksen'deki yazının yerine geçer.
   Yalnız bu telefonda saklanır (kigu-siklik); Teksen verisi alınınca silinmez, Teksen'e geri yazılmaz. */
window.Siklik=(function(){
  var K='kigu-siklik';
  var HAZIR=[['Haftada bir',7],['15 günde bir',15],['Her ay',30],['2 ayda bir',60],['3 ayda bir',90],['4 ayda bir',120],['6 ayda bir',180],['Yılda bir',365]];
  function oku(){ try{ return JSON.parse(localStorage.getItem(K)||'{}')||{}; }catch(e){ return {}; } }
  function gun(sicil){ var v=oku()[sicil]; return v&&v>0?+v:0; }
  function yaz(sicil,g){ var o=oku(); if(g>0) o[sicil]=Math.round(g); else delete o[sicil]; try{ localStorage.setItem(K,JSON.stringify(o)); }catch(e){} }
  function etiket(g){ for(var i=0;i<HAZIR.length;i++) if(HAZIR[i][1]===g) return HAZIR[i][0]; return g+' günde bir'; }
  function pencere(UI,sicil,teksenYazi,bitti,tum,hepsi){
    var E=UI.E, p=UI.pencere('Ziyaret sıklığı');
    p.appendChild(E('p','not','Teksen’de yazan: '+(teksenYazi||'yok')+'. Aşağıya yazdığın değer kullanılır; Teksen’e yazılmaz, yalnız bu telefonda durur.'));
    var l=E('label'); l.appendChild(E('span',null,'Ne sıklıkla ziyaret edilir?')); var s=document.createElement('select');
    var o0=E('option',null,'Teksen’deki gibi kalsın'); o0.value='0'; s.appendChild(o0);
    HAZIR.forEach(function(h){ var o=E('option',null,h[0]); o.value=String(h[1]); s.appendChild(o); });
    var oz=E('option',null,'Başka (gün yazacağım)'); oz.value='ozel'; s.appendChild(oz);
    var cur=gun(sicil); s.value=!cur?'0':(HAZIR.some(function(h){ return h[1]===cur; })?String(cur):'ozel'); l.appendChild(s); p.appendChild(l);
    var l2=E('label'); l2.appendChild(E('span',null,'Kaç günde bir?')); var n=document.createElement('input'); n.type='number'; n.min='1'; n.max='730'; n.value=cur||''; l2.appendChild(n); p.appendChild(l2);
    function g(){ l2.hidden=s.value!=='ozel'; } s.addEventListener('change',g); g();
    var tc=null; if(hepsi&&tum){ tc={checked:true}; p.appendChild(E('p','not','Seçtiğin sıklık bu firmanın tüm şubelerine ('+tum.length+' kayıt) yazılır. Sonra istediğin şubeyi ayrıca değiştirebilirsin.')); } else if(tum&&tum.length>1){ var tl=E('label','secim'); tc=document.createElement('input'); tc.type='checkbox'; tl.appendChild(tc); tl.appendChild(document.createTextNode(' Bu firmanın tüm şubelerine uygula ('+tum.length+' kayıt)')); p.appendChild(tl); }
    var b=E('button','dugme ana','Kaydet'); b.type='button'; p.appendChild(b);
    b.addEventListener('click',function(){ var v=s.value==='ozel'?+n.value:+s.value; if(s.value==='ozel'&&!(v>=1&&v<=730)) return; (tc&&tc.checked?tum:[sicil]).forEach(function(x){ yaz(x,v); }); var kb=document.getElementById('pencere-kapat'); if(kb) kb.click(); if(bitti) bitti(); });
  }
  /* Sayfa: firma → şubeler → sıklık ayarı */
  function sayfa(UI,fid){
    var E=UI.E, V=UI.veri(), H=window.Hesap, ana=document.getElementById('ana'), G={}, sira=[];
    var gh=H.grupHarita(V.firmalar.map(function(f){ return UI.firmaAd(f); }));
    V.data.f.forEach(function(r){ var l=V.lk.byRec[r.sicil]; if(!l) return; var F=UI.firma(l.fid); if(!F) return; var gk=gh(UI.firmaAd(F)); if(!G[gk]){ G[gk]={ad:UI.firmaAd(F),L:[]}; sira.push(gk); } G[gk].L.push(r); });
    sira.sort(function(a,b){ return G[a].ad.localeCompare(G[b].ad,'tr'); });
    function alt(r){ var g=gun(r.sicil); return g?etiket(g)+' (senin ayarın)':'Teksen: '+(r.periyot||'bilinmiyor'); }
    if(!fid||!G[fid]){
      UI.sayfa('Ziyaret sıklıkları','Firmayı seçin; şubelerin ziyaret sıklığını kendiniz yazın.',[['Firmalar','#firmalar']]);
      var g=UI.izgara(); sira.forEach(function(k){ var n=G[k].L.filter(function(r){ return gun(r.sicil); }).length; UI.kutu(g,{sayi:n||'',ad:G[k].ad,alt:G[k].L.length+' şube',href:'#siklik/'+encodeURIComponent(k)}); });
      if(!sira.length) ana.appendChild(E('p','bilgi','Firma kartıyla eşleşmiş Teksen kaydı yok.'));
      return;
    }
    var F=G[fid]; UI.sayfa(F.ad,'“Tüm şubeler”e basınca hepsi aynı olur; bir şubeye basınca yalnız o değişir.',[['Ziyaret sıklıkları','#siklik']]);
    var gs=UI.izgara(), tum=F.L.map(function(r){ return r.sicil; });
    var say={}; F.L.forEach(function(r){ var k=gun(r.sicil)||('t:'+(r.periyot||'')); say[k]=(say[k]||0)+1; }); var ks=Object.keys(say);
    var ozet=ks.length===1?(gun(F.L[0].sicil)?'Hepsi '+etiket(gun(F.L[0].sicil)):'Hepsi Teksen’deki gibi'):'Şubelerde farklı ayarlar var';
    UI.kutu(gs,{ad:'Tüm şubeler',alt:ozet+' · değiştirmek için bas',ton:'',tik:function(){ pencere(UI,tum[0],'',function(){ window.dispatchEvent(new HashChangeEvent('hashchange')); },tum,true); }});
    F.L.slice().sort(function(a,b){ return H.yerSube(a).localeCompare(H.yerSube(b),'tr'); }).forEach(function(r){
      UI.kutu(gs,{ad:H.yerSube(r)||'Merkez',alt:alt(r),tik:function(){ pencere(UI,r.sicil,r.periyot,function(){ window.dispatchEvent(new HashChangeEvent('hashchange')); },tum); }});
    });
  }
  return {sayfa:sayfa,gun:gun,yaz:yaz,etiket:etiket,pencere:pencere,HAZIR:HAZIR};
})();
