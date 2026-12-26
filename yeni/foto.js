/* Fotoğraflı saha kontrolü: fotoğraf YALNIZ bu telefonda (tarayıcı veritabanı) durur.
   GitHub'a, Teksen'e, yedeğe veya eşitlemeye GİTMEZ. Yüz/kişi tanıma yok. Hiçbir şey kendiliğinden kayda girmez. */
window.Foto=(function(){
  var DB='kigu-foto', ST='f';
  var KONULAR=['Acil çıkış yolu','Yangın söndürücü','Elektrik panosu','İstif ve raf','Kaygan zemin','İlk yardım dolabı','Güvenlik işareti','Kasa alanı','Depo','Asansör / yürüyen merdiven','Diğer'];
  var CUMLE={
    'Acil çıkış yolu':'Acil çıkış yolunun kapalı veya engelli olduğu görüldü.',
    'Yangın söndürücü':'Yangın söndürücünün eksik, erişilemez veya kontrolü geçmiş olduğu görüldü.',
    'Elektrik panosu':'Elektrik panosunun önünün kapalı veya panonun açık olduğu görüldü.',
    'İstif ve raf':'İstif veya rafın güvensiz düzende olduğu görüldü.',
    'Kaygan zemin':'Zeminde kayma riski olduğu görüldü.',
    'İlk yardım dolabı':'İlk yardım dolabının eksik veya erişilemez olduğu görüldü.',
    'Güvenlik işareti':'Güvenlik işaretinin eksik veya görünmez olduğu görüldü.',
    'Kasa alanı':'Kasa alanında uygunsuzluk görüldü.','Depo':'Depoda uygunsuzluk görüldü.',
    'Asansör / yürüyen merdiven':'Asansör veya yürüyen merdiven alanında uygunsuzluk görüldü.','Diğer':'Uygunsuzluk görüldü.'};
  function db(){ return new Promise(function(ok,hata){ var r=indexedDB.open(DB,1); r.onupgradeneeded=function(){ r.result.createObjectStore(ST,{keyPath:'id'}); }; r.onsuccess=function(){ ok(r.result); }; r.onerror=function(){ hata(r.error); }; }); }
  function islem(mod,fn){ return db().then(function(d){ return new Promise(function(ok,hata){ var t=d.transaction(ST,mod), s=t.objectStore(ST), r=fn(s); t.oncomplete=function(){ ok(r&&r.result); }; t.onerror=function(){ hata(t.error); }; }); }); }
  function hepsi(zid){ return islem('readonly',function(s){ return s.getAll(); }).then(function(L){ return (L||[]).filter(function(x){ return x.zid===zid; }).sort(function(a,b){ return a.t-b.t; }); }); }
  function kucult(file){ return new Promise(function(ok,hata){ var img=new Image(), u=URL.createObjectURL(file); img.onload=function(){ var m=1280, o=Math.min(1,m/Math.max(img.width,img.height)), c=document.createElement('canvas'); c.width=Math.round(img.width*o); c.height=Math.round(img.height*o); c.getContext('2d').drawImage(img,0,0,c.width,c.height); URL.revokeObjectURL(u); c.toBlob(function(b){ b?ok(b):hata(new Error('Fotoğraf işlenemedi.')); },'image/jpeg',0.8); }; img.onerror=function(){ URL.revokeObjectURL(u); hata(new Error('Fotoğraf açılamadı.')); }; img.src=u; }); }

  function ciz(UI,z,tespit,kaydet,yer){
    var E=UI.E, kap=E('div'); yer.appendChild(kap);
    kap.appendChild(E('h2',null,'Fotoğraflı saha kontrolü'));
    kap.appendChild(E('p','not','Fotoğraflar yalnız bu telefonda saklanır; internete, depoya veya yedeğe gitmez. Çekimden önce ilgili kişiden izin alın; kişilerin yüzü kadraja girmesin.'));
    var f=document.createElement('input'); f.type='file'; f.accept='image/*'; f.setAttribute('capture','environment'); f.multiple=true; f.setAttribute('aria-label','Fotoğraf çek veya seç');
    var l=E('label'); l.appendChild(E('span',null,'Fotoğraf çek veya seç')); l.appendChild(f); kap.appendChild(l);
    var durum=E('p','not'); durum.setAttribute('role','status'); kap.appendChild(durum);
    var liste=E('div'); kap.appendChild(liste); var ekle=E('button','dugme ana','Uygun değil işaretlenenleri tespit alanına ekle'); ekle.type='button'; kap.appendChild(ekle);
    var urls=[];
    function goster(){
      urls.forEach(function(u){ URL.revokeObjectURL(u); }); urls=[]; liste.textContent='';
      hepsi(z.id).then(function(L){
        if(!L.length){ liste.appendChild(E('p','not','Bu ziyarette fotoğraf yok.')); return; }
        L.forEach(function(x){
          var k=E('div','panel'); k.style.margin='8px 0';
          var im=document.createElement('img'); var u=URL.createObjectURL(x.blob); urls.push(u); im.src=u; im.alt='Saha fotoğrafı'; im.style.maxWidth='100%'; im.style.maxHeight='240px'; k.appendChild(im);
          var s=document.createElement('select'); KONULAR.forEach(function(n){ var o=E('option',null,n); o.value=n; s.appendChild(o); }); s.value=x.konu||'Diğer'; s.setAttribute('aria-label','Konu');
          var d=document.createElement('select'); [['','Durum seçin'],['uygun','Uygun'],['degil','Uygun değil']].forEach(function(a){ var o=E('option',null,a[1]); o.value=a[0]; d.appendChild(o); }); d.value=x.durum||''; d.setAttribute('aria-label','Durum');
          var n=document.createElement('input'); n.placeholder='Not (isteğe bağlı)'; n.value=x.not||''; n.setAttribute('aria-label','Not');
          function sakla(){ x.konu=s.value; x.durum=d.value; x.not=n.value; islem('readwrite',function(st){ st.put(x); }); }
          s.addEventListener('change',sakla); d.addEventListener('change',sakla); n.addEventListener('change',sakla);
          k.appendChild(s); k.appendChild(d); k.appendChild(n);
          var sil=E('button','dugme','Fotoğrafı sil'); sil.type='button'; sil.addEventListener('click',function(){ if(!confirm('Bu fotoğraf telefondan silinsin mi?')) return; islem('readwrite',function(st){ st.delete(x.id); }).then(goster); }); k.appendChild(sil);
          liste.appendChild(k);
        });
      }).catch(function(e){ durum.textContent='Fotoğraflar okunamadı: '+e.message; });
    }
    f.addEventListener('change',function(){
      var A=Array.prototype.slice.call(f.files||[]); if(!A.length) return; durum.textContent='Kaydediliyor…'; var n=0;
      A.reduce(function(p,file){ return p.then(function(){ return kucult(file).then(function(b){ return islem('readwrite',function(s){ s.put({id:'f'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),zid:z.id,t:Date.now(),blob:b,konu:'Diğer',durum:'',not:''}); }); }).then(function(){ n++; }); }); },Promise.resolve())
      .then(function(){ durum.textContent=n+' fotoğraf bu telefona kaydedildi.'; f.value=''; goster(); }).catch(function(e){ durum.textContent='Kaydedilemedi: '+e.message; });
    });
    ekle.addEventListener('click',function(){
      hepsi(z.id).then(function(L){
        var S=L.filter(function(x){ return x.durum==='degil'; }).map(function(x){ return (CUMLE[x.konu]||CUMLE['Diğer'])+(x.not?' '+x.not.trim():''); });
        if(!S.length){ durum.textContent='“Uygun değil” işaretli fotoğraf yok.'; return; }
        var t=tespit.value.replace(/\s+$/,''); tespit.value=(t?t+'\n':'')+S.join('\n'); kaydet(function(q){ q.tespit=tespit.value; }); durum.textContent=S.length+' satır tespit alanına eklendi. Kontrol edip düzeltin.';
      });
    });
    goster();
  }
  /* Ayrı fotoğraf yedeği: yalnız siz isterseniz zip olarak iner; genel yedeğe, eşitlemeye ya da internete gitmez. */
  function yedekle(){
    return islem('readonly',function(st){ return st.getAll(); }).then(function(L){
      L=L||[]; if(!L.length) throw new Error('Yedeklenecek fotoğraf yok.');
      var z=new window.JSZip(), meta=[];
      L.forEach(function(x){ var ad='f_'+x.id+'.jpg'; z.file(ad,x.blob); meta.push({id:x.id,zid:x.zid,t:x.t,konu:x.konu||'',durum:x.durum||'',not:x.not||'',dosya:ad}); });
      z.file('liste.json',JSON.stringify({v:1,foto:meta}));
      return z.generateAsync({type:'blob'}).then(function(b){ return {blob:b,say:L.length}; });
    });
  }
  function geriYukle(file){
    return window.JSZip.loadAsync(file).then(function(z){
      var m=z.file('liste.json'); if(!m) throw new Error('Bu dosya bir fotoğraf yedeği değil.');
      return m.async('string').then(function(t){
        var o=JSON.parse(t); if(!o||!Array.isArray(o.foto)) throw new Error('Yedek listesi okunamadı.');
        return islem('readonly',function(st){ return st.getAllKeys(); }).then(function(keys){
          var var_={}; (keys||[]).forEach(function(k){ var_[k]=1; }); var say=0, atla=0;
          return o.foto.reduce(function(zinc,f){ return zinc.then(function(){
            if(var_[f.id]||!z.file(f.dosya)){ atla++; return; }
            return z.file(f.dosya).async('blob').then(function(b){ return islem('readwrite',function(st){ st.put({id:f.id,zid:f.zid,t:f.t,konu:f.konu,durum:f.durum,not:f.not,blob:new Blob([b],{type:'image/jpeg'})}); }).then(function(){ say++; }); });
          }); },Promise.resolve()).then(function(){ return {say:say,atla:atla}; });
        });
      });
    });
  }
  return {ciz:ciz,KONULAR:KONULAR,yedekle:yedekle,geriYukle:geriYukle};
})();
