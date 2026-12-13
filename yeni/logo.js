/* Firma logoları toplu yükleme: dosya adına göre firma eşleştirir, kullanıcı onaylar, yalnız bu cihaza yazar. */
window.Logo=(function(){
  function sade(s){ return String(s||'').toLowerCase().replace(/İ/g,'i').replace(/ı/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[^a-z0-9]+/g,' ').trim(); }
  function belirtec(s){ return sade(s).split(' ').filter(function(t){ return t.length>=3&&!/^\d+$/.test(t); }); }
  var DUR={'a':1,'ve':1,'tic':1,'san':1,'ltd':1,'sti':1,'a s':1,'ith':1,'ihr':1,'tekstil':1,'giyim':1,'hazir':1,'magazacilik':1,'turizm':1,'gida':1,'ticaret':1,'sanayi':1,'anonim':1,'sirketi':1,'limited':1};
  function skor(dosya,firma){ var d=belirtec(dosya), f=belirtec(firma).filter(function(t){ return !DUR[t]; }); if(!d.length||!f.length) return 0; var n=0; d.forEach(function(t){ if(f.some(function(x){ return x===t||x.indexOf(t)===0||t.indexOf(x)===0&&x.length>=4; })) n++; }); return n/d.length; }
  function kucult(blob){ return new Promise(function(ok,no){ var u=URL.createObjectURL(blob), im=new Image(); im.onload=function(){ var s=Math.min(1,500/Math.max(im.width,im.height)), c=document.createElement('canvas'); c.width=Math.max(1,Math.round(im.width*s)); c.height=Math.max(1,Math.round(im.height*s)); c.getContext('2d').drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/png')); }; im.onerror=function(){ URL.revokeObjectURL(u); no(new Error('okunamadı')); }; im.src=u; }); }
  function panel(UI,V,host){
    var E=UI.E; host.textContent='';
    var fi=document.createElement('input'); fi.type='file'; fi.accept='image/*'; fi.multiple=true; fi.hidden=true; host.appendChild(fi);
    var b=E('button','dugme','Logo dosyalarını seç (birden fazla)'); b.type='button'; b.addEventListener('click',function(){ fi.click(); }); host.appendChild(b);
    var durum=E('p','durum'); durum.setAttribute('role','status'); host.appendChild(durum);
    var liste=E('div'); host.appendChild(liste);
    function st(m,h){ durum.textContent=m||''; durum.className='durum'+(h?' hata':''); }
    fi.addEventListener('change',async function(){
      var dl=[].slice.call(fi.files||[]); fi.value=''; liste.textContent=''; if(!dl.length) return;
      var FL=V.firmalar.filter(function(F){ return !window.Kayit.akkurt(F.name); }).sort(function(x,y){ return UI.firmaAd(x).localeCompare(UI.firmaAd(y),'tr'); }), satirlar=[];
      st('Eşleştiriliyor…');
      for(var i=0;i<dl.length;i++){ var d=dl[i], url=''; try{ url=await kucult(d); }catch(e){ continue; }
        var ad=d.name.replace(/\.[a-z0-9]+$/i,''), en=0, eId=''; FL.forEach(function(F){ var k=skor(ad,UI.firmaAd(F)); if(k>en){ en=k; eId=F.id; } });
        var r=E('div'); r.style.cssText='display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:8px 0;padding:8px;border:1px solid var(--cizgi);border-radius:8px';
        var im=document.createElement('img'); im.src=url; im.alt=ad; im.style.cssText='max-height:40px;max-width:120px;background:#fff'; r.appendChild(im);
        r.appendChild(E('span',null,d.name));
        var sl=document.createElement('select'); sl.style.maxWidth='100%'; var o0=E('option',null,'— yükleme —'); o0.value=''; sl.appendChild(o0);
        FL.forEach(function(F){ var o=E('option',null,UI.firmaAd(F)); o.value=F.id; sl.appendChild(o); }); sl.value=en>=0.5?eId:''; r.appendChild(sl);
        liste.appendChild(r); satirlar.push({sl:sl,url:url}); }
      var es=satirlar.filter(function(s){ return s.sl.value; }).length;
      st(satirlar.length+' logo okundu, '+es+' tanesi firmayla eşleşti. Eşleşmeyenleri listeden seçebilir ya da boş bırakabilirsiniz; kontrol edip kaydedin. (Akkurtlar kaydı bu uygulamadan değiştirilmediği için listede yoktur.)');
      var kb=E('button','dugme birincil','Seçilenleri kaydet'); kb.type='button'; liste.appendChild(kb);
      kb.addEventListener('click',function(){ var n=0, hata=''; satirlar.forEach(function(s){ if(!s.sl.value) return; try{ window.Kayit.firmaLogo(s.sl.value,s.url); var F=UI.firma(s.sl.value); if(F){ F.logos=F.logos||{}; F.logos.firma={mode:'img',data:s.url}; } n++; }catch(e){ hata=e.message; } });
        if(hata) st(hata,true); else { st(n+' firmaya logo kaydedildi (yalnız bu cihazda).'); liste.textContent=''; } });
    });
  }
  return {panel:panel};
})();
