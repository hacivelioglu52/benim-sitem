/* Periyodik kontrol formları: firma / şube başına dosya saklama, yazılı PDF raporlarını okuma ve kontrol ekranı.
   Okunan veya elle girilen bilgi, kullanıcı onaylamadan hiçbir rapora ya da plana aktarılmaz.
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
  var PAYLASILMADI='Periyodik kontrol formu görülmediği için bu bölüm değerlendirilememiştir.';

  /* ---- PDF okuma (kütüphane yalnız gerektiğinde yüklenir; dosya cihazdan çıkmaz) ---- */
  var PDF=null;
  function pdfAl(){ if(!PDF) PDF=import(new URL('vendor/pdf.min.mjs?v=90',document.baseURI).href).then(function(p){ p.GlobalWorkerOptions.workerSrc=new URL('vendor/pdf.worker.min.mjs?v=90',document.baseURI).href; return p; }).catch(function(e){ PDF=null; throw new Error('PDF okuyucu yüklenemedi. İnternete bağlanıp yeniden deneyin.'); }); return PDF; }
  async function pdfOku(blob){
    var p=await pdfAl(), is=p.getDocument({data:new Uint8Array(await blob.arrayBuffer()),isEvalSupported:false,verbosity:0});
    try{
      var d=await is.promise, s=[];
      for(var i=1;i<=Math.min(d.numPages,30);i++){ var c=await (await d.getPage(i)).getTextContent(); s.push(window.PeriOku.satirlar(c.items)); }
      return window.PeriOku.coz(s);
    }finally{ try{ await is.destroy(); }catch(e){} }
  }
  function tcVar(s){ return /(^|\D)[1-9]\d{10}(?!\d)/.test(String(s||'')); }
  async function dosyaOku(x){
    var r=null; if(/\.pdf$/i.test(x.name)){ try{ r=await pdfOku(x.blob); }catch(e){ if(/okuyucu yüklenemedi/.test(e.message||'')) throw e; r=null; } }
    var tamam=!!(r&&r.tur);
    if(!r) r={tur:'',no:'',tarih:'',sonraki:'',sicil:'',sonuc:'',kusur:'',olcum:[]};
    if(tcVar(r.kusur)) r.kusur='';
    r.okundu=tamam; r.onay=0; r.t=Date.now(); return r;
  }
  function guncelle(id,oku){ return hepsi().then(function(a){ var x=a.filter(function(y){ return y.id===id; })[0]; if(!x) throw new Error('Dosya bulunamadı.'); x.oku=oku; return dbIs('readwrite',function(s){ s.put(x); }); }); }

  /* ---- onaylı raporların özeti (başka sayfalar yalnız bunu kullanır) ---- */
  function trT(iso){ return iso?iso.slice(8,10)+'.'+iso.slice(5,7)+'.'+iso.slice(0,4):''; }
  function ozet(dosyalar,fid,sube,yil){
    var L=(dosyalar||[]).filter(function(x){ return x.fid===fid&&x.sube===sube; }), out={dosya:L.length,bekleyen:0,onayli:0,baskaYil:0,kalem:{},hijyen:[],sonraki:{}};
    var g={};
    L.forEach(function(x){ var o=x.oku; if(!o||!o.onay){ out.bekleyen++; return; } if(String(o.tarih).slice(0,4)!==String(yil)){ out.baskaYil++; return; } out.onayli++;
      if(o.tur==='hijyen') out.hijyen.push(o); else (g[o.tur]||(g[o.tur]=[])).push(o); });
    Object.keys(g).forEach(function(k){
      /* aynı türde farklı günlerde rapor varsa en son günün raporları geçerlidir (yeniden kontrol) */
      var son=g[k].map(function(o){ return o.tarih; }).sort().pop(), l=g[k].filter(function(o){ return o.tarih===son; }).sort(function(a,b){ return String(a.no).localeCompare(String(b.no)); });
      var kotu=l.filter(function(o){ return o.sonuc==='UD'; });
      out.kalem[k]={durum:kotu.length?'UD':'U',tarih:trT(son),iso:son,adet:l.length,uygunDegil:kotu.length,no:l.map(function(o){ return o.no; }).filter(Boolean).join(', '),
        kusur:kotu.map(function(o){ return {no:o.no,metin:String(o.kusur||'').split('\n').map(function(s){ return s.replace(/^\d+(\.[0-9A-ZÇĞİÖŞÜ]+)+\.?\s*/,'').replace(/[.;\s]+$/,''); }).filter(Boolean).join('; ')}; })};
      var s=l.map(function(o){ return o.sonraki; }).filter(Boolean).sort(); if(s.length) out.sonraki[k]=s;
    });
    return out;
  }
  /* Sonraki kontrol tarihlerinden yıllık plan ayları: en yakın yıl alınır */
  function planAylari(dosyalar,fid,sube){
    var L=(dosyalar||[]).filter(function(x){ return x.fid===fid&&x.sube===sube&&x.oku&&x.oku.onay&&x.oku.sonraki&&x.oku.tur&&x.oku.tur!=='hijyen'; });
    if(!L.length) return null;
    var yil=L.map(function(x){ return x.oku.sonraki.slice(0,4); }).sort().pop(), aylar={};
    L.forEach(function(x){ var o=x.oku; if(o.sonraki.slice(0,4)!==yil) return; var a=+o.sonraki.slice(5,7), l=aylar[o.tur]||(aylar[o.tur]=[]); if(l.indexOf(a)<0) l.push(a); });
    return {sube:sube,yil:yil,aylar:aylar};
  }

  /* ---- kontrol ekranı ---- */
  function siciller(UI,fid,sube){ var V=UI.veri(); return V.data.f.filter(function(r){ var l=V.lk.byRec[r.sicil]; return l&&l.fid===fid&&(l.sube||'')===sube; }).map(function(r){ return String(r.sicil).replace(/\D/g,''); }); }
  function sicilUyar(o,S){ var a=String(o.sicil||'').replace(/\D/g,''); if(!a) return 'Raporda SGK sicil no okunamadı; raporun bu şubeye ait olduğunu kontrol edin.'; if(!S.length) return 'Bu şubenin Teksen sicil kaydı yok; sicil karşılaştırılamadı.'; return S.some(function(b){ var k=a.length<b.length?a:b, u=k===a?b:a; return k===u||(k.length>=21&&u.indexOf(k)===0); })?'':'Rapordaki SGK sicil no bu şubeyle UYUŞMUYOR: '+a; }
  function eksik(o){ if(!o.tur) return 'Rapor türünü seçin.'; if(!o.tarih) return 'Kontrol tarihini yazın.'; if(o.tur!=='hijyen'&&!o.sonuc) return 'Sonucu seçin.'; return ''; }
  function kart(UI,yer,x,S,yaz){
    var E=UI.E, o=x.oku, d=E('details','depo-grup'); d.setAttribute('data-rapor',x.name); yer.appendChild(d);
    var bas=E('summary'), ic=E('div','form'); d.appendChild(bas); d.appendChild(ic);
    function basYaz(){ bas.textContent=(o.onay?'✓ Onaylı':o.okundu?(eksik(o)||sicilUyar(o,S).indexOf('UYUŞMUYOR')>=0?'⚠ Kontrol edin':'Onay bekliyor'):'⚠ Okunamadı')+' · '+(window.PeriOku.TUR[o.tur]||x.name)+(o.tur&&o.tur!=='hijyen'?': '+(o.sonuc==='U'?'Uygun':o.sonuc==='UD'?'UYGUN DEĞİL':'sonuç boş'):'')+(o.tarih?' · '+trT(o.tarih):''); }
    basYaz();
    ic.appendChild(E('p','not','Dosya: '+x.name));
    if(!o.okundu) ic.appendChild(E('p','bilgi uyari','Bu dosya tanınmadı (farklı biçim, taranmış, fotoğraf, Word veya Excel). Tahmin yapılmadı; bilgileri elle girin.'));
    var su=sicilUyar(o,S); if(su&&o.okundu) ic.appendChild(E('p','bilgi uyari',su));
    var not=E('p','not'); not.setAttribute('role','status');
    var onayB=E('button','dugme ana');
    function degisti(){ var vardi=o.onay; o.onay=0; o.t=Date.now(); basYaz(); onayB.textContent='Onayla'; guncelle(x.id,o).then(function(){ not.textContent=vardi?'Değiştirildi; yeniden onaylayın.':'Kaydedildi.'; if(vardi) yaz(); }).catch(function(e){ not.textContent=e.message; }); }
    function alan(ad,k,el){ var l=E('label','alt-alan'); l.appendChild(E('span',null,ad)); el.value=o[k]||''; el.setAttribute('data-oku',k); l.appendChild(el); ic.appendChild(l); el.addEventListener(el.tagName==='SELECT'?'change':'input',function(){ o[k]=el.value; degisti(); if(k==='tur') yaz(); }); return el; }
    function secim(l){ var s=document.createElement('select'); [['','— boş —']].concat(l).forEach(function(v){ var p=E('option',null,v[1]); p.value=v[0]; s.appendChild(p); }); return s; }
    function giris(t){ var i=document.createElement('input'); i.type=t||'text'; i.autocomplete='off'; return i; }
    alan('Rapor türü','tur',secim(Object.keys(window.PeriOku.TUR).map(function(k){ return [k,window.PeriOku.TUR[k]]; })));
    alan('Rapor numarası','no',giris());
    alan('Kontrol tarihi','tarih',giris('date'));
    if(o.tur==='hijyen') ic.appendChild(E('p','not','Yapılan ölçümler: '+((o.olcum||[]).join(', ')||'okunamadı')+'. Ölçüm sonuçları ve kişi tabloları alınmaz; uygunluk değerlendirilmez.'));
    else{
      alan('Sonraki kontrol tarihi (raporda yoksa boş)','sonraki',giris('date'));
      alan('Sonuç','sonuc',secim([['U','Uygun'],['UD','Uygun değil']]));
      var ta=document.createElement('textarea'); ta.rows=3; alan('Kusurlar (kişi adı ve T.C. yazmayın)','kusur',ta);
    }
    var is=E('div','islemler'); ic.appendChild(is);
    onayB.type='button'; onayB.textContent=o.onay?'Onayı kaldır':'Onayla'; is.appendChild(onayB);
    onayB.addEventListener('click',function(){
      if(o.onay){ o.onay=0; }
      else{
        var e=eksik(o); if(e){ not.textContent=e; return; }
        if(tcVar(o.kusur)||tcVar(o.no)){ not.textContent='T.C. kimlik no gibi görünen bir sayı var. Silin.'; return; }
        var u=sicilUyar(o,S); if(u.indexOf('UYUŞMUYOR')>=0&&!confirm(u+'\nYine de bu şube için onaylansın mı?')) return;
        o.onay=Date.now();
      }
      o.t=Date.now(); guncelle(x.id,o).then(yaz).catch(function(e){ not.textContent=e.message; });
    });
    ic.appendChild(not);
    return d;
  }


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
      kutu.appendChild(E('p','not','Dosyalar bu cihazda ve yedekte durur, diğer cihaza kendiliğinden geçmez. Yazılı PDF raporlar okunabilir; onaylamadığınız bilgi hiçbir yere aktarılmaz.'));
    }
    hepsi().then(function(a){
      var L=a.filter(function(x){ return x.fid===fid&&x.sube===sube; }).sort(function(p,q){ return p.name.localeCompare(q.name,'tr'); });
      if(!L.length){ liste.appendChild(E('p','not','Bu yer için form yüklenmedi.')); return; }
      liste.appendChild(E('p','not',L.length+' dosya yüklü, '+L.filter(function(x){ return x.oku&&x.oku.onay; }).length+' tanesi onaylı.'));
      if(yazilir){
        var S=siciller(UI,fid,sube), yeni=L.filter(function(x){ return !x.oku; }), okunan=L.filter(function(x){ return x.oku; });
        function yenile(t){ SON={k:anahtar,t:t||'Kaydedildi.'}; UI.ciz(); }
        var ust=E('div','islemler'); liste.appendChild(ust);
        function dugme(ad,fn,sinif){ var b=E('button',sinif||'dugme',ad); b.type='button'; b.addEventListener('click',function(){ fn(b); }); ust.appendChild(b); return b; }
        if(yeni.length) dugme('Raporları oku ('+yeni.length+')',function(b){ b.disabled=true; (async function(){ var n=0; for(var i=0;i<yeni.length;i++){ yaz('Okunuyor '+(i+1)+'/'+yeni.length+'…'); var o=await dosyaOku(yeni[i]); if(o.okundu) n++; await guncelle(yeni[i].id,o); } yenile(n+' rapor okundu'+(yeni.length-n?', '+(yeni.length-n)+' dosya okunamadı':'')+'. Kontrol edip onaylayın.'); })().catch(function(e){ b.disabled=false; yaz(e&&e.message||String(e),true); }); },'dugme ana');
        var hazir=okunan.filter(function(x){ var o=x.oku, u=sicilUyar(o,S); return !o.onay&&o.okundu&&!eksik(o)&&!tcVar(o.kusur)&&u.indexOf('UYUŞMUYOR')<0; });
        if(hazir.length) dugme('Sorunsuzların hepsini onayla ('+hazir.length+')',function(b){
          var nosuz=hazir.filter(function(x){ return !x.oku.sicil; }).length;
          if(!confirm(hazir.length+' raporu aşağıdaki listeden kontrol ettiniz mi?\nUygun değil olan: '+hazir.filter(function(x){ return x.oku.sonuc==='UD'; }).length+(nosuz?'\nSGK sicil no içermeyen: '+nosuz:''))) return;
          b.disabled=true; (async function(){ for(var i=0;i<hazir.length;i++){ var o=hazir[i].oku; o.onay=o.t=Date.now(); await guncelle(hazir[i].id,o); } yenile(hazir.length+' rapor onaylandı.'); })().catch(function(e){ yaz(e.message,true); });
        });
        var P=planAylari(L,fid,sube);
        if(P) dugme('Sonraki kontrol aylarını '+P.yil+' yıllık planına işle',function(){ window.Plan.hedef={fid:fid,sube:P.sube||'',tur:'cal',kilit:1,periyodik:P,geri:['Periyodik kontrol',location.hash]}; location.hash='#plan'; });
        if(okunan.length){
          var rl=E('details','depo-grup'); rl.open=okunan.some(function(x){ return !x.oku.onay; }); rl.appendChild(E('summary',null,'Okunan raporlar ('+okunan.length+')')); liste.appendChild(rl);
          okunan.sort(function(a,b){ return (a.oku.onay?1:0)-(b.oku.onay?1:0)||String(a.oku.no||a.name).localeCompare(String(b.oku.no||b.name)); }).forEach(function(x){ kart(UI,rl,x,S,yenile); });
        }
      }
      var dl=E('details','depo-grup'); dl.appendChild(E('summary',null,'Yüklü dosyalar ('+L.length+')')); liste.appendChild(dl); dl.open=!L.some(function(x){ return x.oku; });
      L.forEach(function(x){
        var s=E('div','akis-dosya'); s.appendChild(E('b',null,x.name)); s.appendChild(E('small',null,boyut(x.size)+' · '+new Date(x.date).toLocaleDateString('tr-TR')));
        var d=E('div','akis-dosya-is');
        var b=E('button','dugme','İndir'); b.type='button'; b.addEventListener('click',function(){ window.Rapor.indir(x.blob,x.name); }); d.appendChild(b);
        if(yazilir){ var c=E('button','dugme','Sil'); c.type='button'; c.addEventListener('click',function(){ if(!confirm(x.name+' silinsin mi? Geri alınamaz.')) return; sil(x.id).then(function(){ SON={k:anahtar,t:'Silindi: '+x.name}; UI.ciz(); }).catch(function(e){ yaz(e&&e.message||String(e),true); }); }); d.appendChild(c); }
        s.appendChild(d); dl.appendChild(s);
      });
    }).catch(function(){ liste.appendChild(E('p','bilgi uyari','Yüklü formlar okunamadı.')); });
  }
  return {ciz:ciz,hepsi:hepsi,ekle:ekle,sil:sil,DB:DB,ozet:ozet,planAylari:planAylari,PAYLASILMADI:PAYLASILMADI};
})();
