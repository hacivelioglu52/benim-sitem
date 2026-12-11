/* Risk (RD) ve Sertifika (İSG): eski uygulamadaki bölüm, formatı aynen korunarak yeni uygulamanın içinde açılır.
   Eski uygulama aynı adreste durduğu için firma, kaşe/imza ve ayarlar ortaktır; ayrıca kopyalanmaz. */
window.Eski=(function(){
  function sayfa(UI,sekme,geri,yer){
    var ON=window.Eski.on; window.Eski.on=null;
    var E=UI.E, ana=document.getElementById('ana');
    var ad={cert:'Sertifika (İSG)',risk:'Risk değerlendirme (RD)',acilrehber:'Acil durum rehberi',afis:'Görsel afiş',ocr:'Resimden yazıya',evt:'Firma evrak takımı',evp:'Personel evrakları',edp:'Acil durum eylem planı (eski biçim)',rdr:'Risk değerlendirme raporu (eski biçim)'}[sekme]||sekme;
    UI.sayfa(ad,'Bu bölüm eski uygulamadaki biçimiyle çalışır; firma ve kaşe/imza ortaktır. Belgeler Teksen/Akkurtlar örneklerinden üretilir.', geri?[geri]:undefined);
    if(yer&&yer.fid){ try{ var fm=JSON.parse(localStorage.getItem('isg-firms-v1')||'null'); if(fm&&Array.isArray(fm.list)&&fm.list.some(function(x){ return x.id===yer.fid; })){ fm.cur=yer.fid; localStorage.setItem('isg-firms-v1',JSON.stringify(fm)); } }catch(e){} }
    var durum=E('p','not'); durum.textContent='Yükleniyor…'; ana.appendChild(durum);
    var f=document.createElement('iframe'); f.title=ad; f.src='../index.html?gom='+sekme+'&t='+Date.now();
    f.style.cssText='width:100%;border:0;min-height:80vh;background:transparent;display:block';
    ana.appendChild(f);
    var tm=null;
    function hazirla(){
      try{
        var d=f.contentDocument, w=f.contentWindow; if(!d||!d.body) return false;
        var t=d.getElementById('tab-'+sekme); if(!t||!d.getElementById('p-'+sekme)) return false;
        if(!d.getElementById('gom-css')){
          var s=d.createElement('style'); s.id='gom-css';
          s.textContent='header,.tabs,#navwrap,#home-btn,#p-home{display:none!important}body{padding-top:0!important}.wrap{margin-top:0!important;padding-top:6px!important}';
          d.head.appendChild(s);
        }
        if(t.getAttribute('aria-selected')!=='true') t.click();
        if(yer&&yer.sube&&!yer.yapildi){ try{ var se=[].slice.call(d.querySelectorAll('#p-'+sekme+' select')).filter(function(x){ var l=x.closest('label'); return l&&/^\s*Şube/i.test(l.innerText); })[0]; if(se){ var op=[].slice.call(se.options).filter(function(o){ return o.text.trim()===yer.sube||o.value===yer.sube; })[0]; if(op){ yer.yapildi=true; if(se.value!==op.value){ se.value=op.value; se.dispatchEvent(new w.Event('change',{bubbles:true})); } } } }catch(e){} }
        if(ON&&ON.length&&typeof w.__certAddMany==='function'){ var vs=ON; ON=null; try{ w.__certAddMany(vs); }catch(e){} }
        var h=Math.max(d.documentElement.scrollHeight,d.body.scrollHeight); f.style.height=Math.max(h+20,window.innerHeight*0.8)+'px';
        durum.textContent=''; durum.style.display='none';
        return true;
      }catch(e){ durum.textContent='Bölüm açılamadı: '+e.message; return false; }
    }
    f.addEventListener('load',function(){ var n=0; clearInterval(tm); tm=setInterval(function(){ n++; if(!document.body.contains(f)){ clearInterval(tm); return; } hazirla(); if(n>7200) clearInterval(tm); },500); });
  }
  return {sayfa:sayfa,on:null};
})();
