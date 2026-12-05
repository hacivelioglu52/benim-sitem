/* Periyodik kontrol formları: firma / şube başına dosya saklama. Dosyaların içi bu sürümde okunmaz.
   Yalnız kendi deposunu (IndexedDB kigu-form) yazar. Dosyalar bu cihazda ve yedekte durur; cihazlar arası eşitlenmez; koda ya da depoya konmaz.
   Akkurtlar için dosya eklenmez. */
window.Periyodik=(function(){
  var DB='kigu-form', EN_BUYUK=25*1024*1024, UZANTI=/\.(pdf|docx?|xlsx?|jpe?g|png)$/i;
  function dbAc(){ return new Promise(function(ok,no){ var r=indexedDB.open(DB,1); r.onupgradeneeded=function(){ if(!r.result.objectStoreNames.contains('dosya')) r.result.createObjectStore('dosya',{keyPath:'id'}); }; r.onsuccess=function(){ r.result.onversionchange=function(){ r.result.close(); }; ok(r.result); }; r.onerror=function(){ no(r.error); }; }); }
  function dbIs(mod,fn){ return dbAc().then(function(d){ return new Promise(function(ok,no){ var tx=d.transaction('dosya',mod), q=fn(tx.objectStore('dosya')); tx.oncomplete=function(){ d.close(); ok(q&&q.result); }; tx.onabort=tx.onerror=function(){ d.close(); no(tx.error||new Error('Dosya işlemi yapılamadı: tarayıcının veri alanı dolu olabilir.')); }; }); }); }
  function hepsi(){ return dbIs('readonly',function(s){ return s.getAll(); }); }
  function sil(id){ return dbIs('readwrite',function(s){ s.delete(id); }); }
  /* Aynı yerde aynı adlı ve aynı boyutlu dosya ikinci kez eklenmez */
  function ekle(fid,sube,files){
    return hepsi().then(function(var_){
      var eklenecek=[], atlanan=[];
      files.forEach(function(f,i){
        if(!UZANTI.test(f.name)){ atlanan.push(f.name+' (tür desteklenmiyor)'); return; }
        if(f.size>EN_BUYUK){ atlanan.push(f.name+' (25 MB’tan büyük)'); return; }
        if(var_.concat(eklenecek).some(function(x){ return x.fid===fid&&x.sube===sube&&x.name===f.name&&x.size===f.size; })){ atlanan.push(f.name+' (zaten yüklü)'); return; }
        eklenecek.push({id:'p'+Date.now().toString(36)+i+Math.random().toString(36).slice(2,8),fid:fid,sube:sube,name:f.name,type:f.type,size:f.size,date:Date.now(),blob:f});
      });
      if(!eklenecek.length) return {n:0,atlanan:atlanan};
      return dbIs('readwrite',function(s){ eklenecek.forEach(function(x){ s.put(x); }); }).then(function(){ return {n:eklenecek.length,atlanan:atlanan}; });
    });
  }
  function boyut(n){ return n<1048576?Math.max(1,Math.round(n/1024))+' KB':(n/1048576).toFixed(1).replace('.',',')+' MB'; }
  var SON=''; /* son işlemin sonucu: sayfa yeniden çizilse de görünsün */

  function ciz(UI,kap,fid,sube,yazilir){
    var E=UI.E, anahtar=fid+'|'+sube;
    var kutu=E('div','akis-form'); kap.appendChild(kutu);
    kutu.appendChild(E('h3',null,'Periyodik kontrol formları'));
    var liste=E('div'); kutu.appendChild(liste);
    var durum=E('p','not'); durum.setAttribute('role','status'); kutu.appendChild(durum);
    if(SON&&SON.k===anahtar){ durum.textContent=SON.t; if(SON.hata) durum.className='bilgi uyari'; SON=''; }
    function yaz(t,hata){ durum.textContent=t; durum.className=hata?'bilgi uyari':'not'; }
    if(yazilir){
      var l=E('label','alt-alan'); l.appendChild(E('span',null,'Form yükle (PDF, Word, Excel, fotoğraf; birden çok seçilebilir)'));
      var i=document.createElement('input'); i.type='file'; i.multiple=true; i.accept='.pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png'; l.appendChild(i); kutu.appendChild(l);
      i.addEventListener('change',function(){
        var f=Array.prototype.slice.call(i.files||[]); if(!f.length) return; yaz('Yükleniyor…');
        ekle(fid,sube,f).then(function(r){ SON={k:anahtar,t:(r.n?r.n+' dosya eklendi.':'Dosya eklenmedi.')+(r.atlanan.length?' Eklenmeyen: '+r.atlanan.join(', '):''),hata:!!r.atlanan.length}; UI.ciz(); })
          .catch(function(e){ yaz(e&&e.message||String(e),true); });
      });
      kutu.appendChild(E('p','not','Dosyalar bu cihazda ve yedekte durur, diğer cihaza kendiliğinden geçmez. İçleri henüz okunmaz; otomatik doldurma sonraki sürümde.'));
    }
    hepsi().then(function(a){
      var L=a.filter(function(x){ return x.fid===fid&&x.sube===sube; }).sort(function(p,q){ return p.name.localeCompare(q.name,'tr'); });
      if(!L.length){ liste.appendChild(E('p','not','Bu yer için form yüklenmedi.')); return; }
      liste.appendChild(E('p','not',L.length+' dosya yüklü.'));
      L.forEach(function(x){
        var s=E('div','akis-dosya'); s.appendChild(E('b',null,x.name)); s.appendChild(E('small',null,boyut(x.size)+' · '+new Date(x.date).toLocaleDateString('tr-TR')));
        var d=E('div','akis-dosya-is');
        var b=E('button','dugme','İndir'); b.type='button'; b.addEventListener('click',function(){ window.Rapor.indir(x.blob,x.name); }); d.appendChild(b);
        if(yazilir){ var c=E('button','dugme','Sil'); c.type='button'; c.addEventListener('click',function(){ if(!confirm(x.name+' silinsin mi? Geri alınamaz.')) return; sil(x.id).then(function(){ SON={k:anahtar,t:'Silindi: '+x.name}; UI.ciz(); }).catch(function(e){ yaz(e&&e.message||String(e),true); }); }); d.appendChild(c); }
        s.appendChild(d); liste.appendChild(s);
      });
    }).catch(function(){ liste.appendChild(E('p','bilgi uyari','Yüklü formlar okunamadı.')); });
  }
  return {ciz:ciz,hepsi:hepsi,ekle:ekle,sil:sil,DB:DB};
})();
