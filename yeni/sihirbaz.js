/* Ziyaret sihirbazı: ziyaret formunun üstünde 5 adım (eksikler, personel, gelmeyenler, kaza, eğitim).
   Adım durumları ve "gelmeyen" nedenleri ziyaret kaydının z.sih alanına yazılır (eski kayıtlarda alan yoktur, sorun olmaz).
   Personel eklemek/çıkarmak yalnız kullanıcı onayıyla ve mevcut Kayit işlevleriyle yapılır; silinenler 30 gün geri alınabilir.
   Fotoğraf okuma internet ister (okuma motoru ilk kullanımda indirilir); okunan yazı yalnız önizlemedir, kullanıcı düzeltip onaylar. */
window.Sihirbaz=(function(){
  var H=window.Hesap, K=window.Kayit;
  var NEDEN=[['','Sahada'],['mesai','Mesai dışı'],['hafta','Hafta tatili'],['izin','İzinli'],['rapor','Raporlu'],['diger','Diğer']];
  var NEDEN_AD={}; NEDEN.forEach(function(n){ NEDEN_AD[n[0]]=n[1]; });
  var ADIMLAR=[['personel','Personel'],['gel','Gelmeyenler'],['eksik','Eksikler'],['kaza','Kaza ve ramak kala'],['egitim','Eğitim']];

  function norm(s){ return String(s||'').toLocaleLowerCase('tr-TR').replace(/ı/g,'i').replace(/\s+/g,' ').trim(); }
  function sih(z){ return z.sih||{}; }

  /* Eksik satırından ilgili sayfaya: yazıdaki anahtar sözcüğe göre */
  function hedef(UI,m,fid,sube){
    var t=norm((m.tur||'')+' '+(m.m||''));
    if(/egitim|görevli|gorevli|ekip|temsilci|atama/.test(t)) return '#personel/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube);
    if(/kontrol|ölçüm|olcum|periyodik/.test(t)) return '#kontrol';
    if(/uygunsuzluk/.test(t)) return UI.panoAdres(fid,sube);
    return '#evrak/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube);
  }

  /* ---- Dosyadan metin: csv/txt, xlsx, resim ---- */
  function xlsxMetin(buf){
    return window.JSZip.loadAsync(buf).then(function(zip){
      var ss=[], f=zip.file('xl/sharedStrings.xml'), p=f?f.async('string'):Promise.resolve('');
      return p.then(function(x){
        if(x){ var d=new DOMParser().parseFromString(x,'application/xml'); Array.prototype.forEach.call(d.getElementsByTagName('si'),function(si){ ss.push(Array.prototype.map.call(si.getElementsByTagName('t'),function(t){ return t.textContent; }).join('')); }); }
        var sh=zip.file('xl/worksheets/sheet1.xml'); if(!sh) throw new Error('Excel sayfası okunamadı.');
        return sh.async('string');
      }).then(function(x){
        var d=new DOMParser().parseFromString(x,'application/xml'), out=[];
        Array.prototype.forEach.call(d.getElementsByTagName('row'),function(r){
          var cells=[];
          Array.prototype.forEach.call(r.getElementsByTagName('c'),function(c){
            var ref=c.getAttribute('r')||'', col=0; ref.replace(/[A-Z]+/,function(L){ for(var i=0;i<L.length;i++) col=col*26+(L.charCodeAt(i)-64); return ''; });
            var t=c.getAttribute('t'), v=c.getElementsByTagName('v')[0], val='';
            if(t==='s'&&v) val=ss[+v.textContent]||''; else if(t==='inlineStr') val=Array.prototype.map.call(c.getElementsByTagName('t'),function(q){ return q.textContent; }).join(''); else if(v) val=v.textContent;
            if(/^\d{5}$/.test(val)&&+val>=36000&&+val<=60000){ var dt=new Date(Date.UTC(1899,11,30)+(+val)*864e5); val=('0'+dt.getUTCDate()).slice(-2)+'.'+('0'+(dt.getUTCMonth()+1)).slice(-2)+'.'+dt.getUTCFullYear(); }
            cells[col-1]=val;
          });
          var s=[]; for(var i=0;i<cells.length;i++) s.push(cells[i]||''); out.push(s.join('\t'));
        });
        return out.join('\n');
      });
    });
  }
  function resimMetin(file,durum){
    function yukle(){
      if(window.Tesseract) return Promise.resolve();
      return new Promise(function(ok,hata){ var s=document.createElement('script'); s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js'; s.onload=ok; s.onerror=function(){ hata(new Error('Okuma motoru indirilemedi. İnternet bağlantısını kontrol edin.')); }; document.head.appendChild(s); });
    }
    durum('Okuma motoru hazırlanıyor… (ilk seferde bir dakika sürebilir)');
    return yukle().then(function(){
      return window.Tesseract.recognize(file,'tur+eng',{logger:function(m){ if(m&&m.status==='recognizing text') durum('Okunuyor… %'+Math.round((m.progress||0)*100)); }});
    }).then(function(r){ return (r&&r.data&&r.data.text)||''; });
  }
  function dosyaMetin(file,durum){
    var ad=(file.name||'').toLowerCase();
    if(/\.xlsx$/.test(ad)) return file.arrayBuffer().then(xlsxMetin);
    if(/\.(csv|txt)$/.test(ad)||/^text\//.test(file.type)) return file.text();
    if(/^image\//.test(file.type)||/\.(jpe?g|png|heic|webp)$/.test(ad)) return resimMetin(file,durum);
    return Promise.reject(new Error('Bu dosya türü okunamıyor. Excel (.xlsx), CSV, metin veya fotoğraf seçin. Word listesini kopyalayıp aşağıya yapıştırın.'));
  }

  /* ---- Ana çizim ---- */
  function ciz(UI,z,kaydet,yer,once){
    if(z.tamam) return;
    var E=UI.E, V=UI.veri(), bg=H.today(), key=z.fid+'|'+z.sube;
    var kisiler=(V.kisiler[key]||[]).filter(function(x){ return x&&x.ad; });
    var recs=V.lk.byUnit[key]||[], tehlike=recs[0]?recs[0].tehlike:'';
    var kap=E('div','bilgi'); kap.appendChild(E('b',null,'Ziyaret sihirbazı'));
    var ilerleme=E('p','not'); kap.appendChild(ilerleme);
    /* İlk ziyarette "önceki ziyaretten bu yana kaza" adımı anlamsız; sıra: önce personel güncellenir, sonra diğer işler. */
    var AD=ADIMLAR.filter(function(x){ return !(z.tur==='ilk'&&x[0]==='kaza'); });
    function bas(kod){ for(var i=0;i<AD.length;i++){ if(AD[i][0]===kod) return (i+1)+'. '+AD[i][1]; } return kod; }
    function acik(ad){ return sih(z).ac===ad; }
    function durumYaz(){ var a=sih(z).a||{}, n=AD.filter(function(x){ return a[x[0]]; }).length; ilerleme.textContent=n+' / '+AD.length+' adım tamam · önce personel listesini güncelleyin, sonra diğer adımlara geçin; sonra aşağıdaki listeyi ve defter taslağını tamamlayın.'; }
    /* Kayıt güncel nesneye yazılır; ekrandaki z de aynı değişiklikle eşlenir (yoksa sayaç ve ✔ işareti eski kalır). */
    function ayarla(fn){ var ok=kaydet(function(x){ x.sih=x.sih||{}; fn(x.sih); }); if(ok){ z.sih=z.sih||{}; fn(z.sih); } return ok; }
    function adimKutusu(kod,baslik,doldur){
      var d=E('details','z-is'); d.open=acik(kod);
      var s=E('summary'); s.appendChild(document.createTextNode(baslik)); var rozet=E('span','not',''); s.appendChild(rozet); d.appendChild(s);
      function boya(){ var t=(sih(z).a||{})[kod]; rozet.textContent=t?' ✔ tamam':''; }
      d.addEventListener('toggle',function(){ if(d.open) ayarla(function(S){ S.ac=kod; }); });
      doldur(d,function(tamam){ ayarla(function(S){ S.a=S.a||{}; S.a[kod]=tamam?1:0; if(tamam) S.ac=kod; }); boya(); durumYaz(); });
      boya(); kap.appendChild(d); return d;
    }
    function tamamDugme(d,isaret,yazi){
      var b=E('button','dugme ana',yazi||'Bu adımı tamamla'); b.type='button';
      function boya(){ b.textContent=(sih(z).a||{})[isaret.k]?'Tamam ✔ (geri al)':(yazi||'Bu adımı tamamla'); }
      b.addEventListener('click',function(){ isaret.f(!((sih(z).a||{})[isaret.k])); boya(); }); boya(); d.appendChild(b); return b;
    }

    /* Personel (1. adım) */
    adimKutusu('personel',bas('personel'),function(d,isaret){
      d.appendChild(E('p',null,'Kayıtlı personel: '+kisiler.length+' kişi. Yeni personel veya işten ayrılan var mı?'));
      var fb=E('button','dugme ana','Fotoğraftan / listeden güncelle (önerilen)'); fb.type='button';
      fb.addEventListener('click',function(){ window.ZiyaretOn={fid:z.fid,sube:z.sube,hash:location.hash}; location.hash='#fotoper/'+encodeURIComponent(z.fid)+'/'+encodeURIComponent(z.sube||'~'); });
      d.appendChild(fb); d.appendChild(E('p','not','Güncelleme bitince “Ziyarete dön”e basın; sonra bu adımı işaretleyin. Fotoğraf çerçevelenir, yeni gelenlerin evrakı ve ayrılanların ekip uyarısı orada çıkar.'));
      var sec=E('div','islemler'); d.appendChild(sec);
      var yok=E('button','dugme','Değişiklik yok'); yok.type='button'; var var_=E('button','dugme','Excel, CSV veya yazarak güncelle'); var_.type='button'; sec.appendChild(yok); sec.appendChild(var_);
      yok.addEventListener('click',function(){ isaret(true); });
      var panel=E('div'); panel.hidden=true; d.appendChild(panel);
      var_.addEventListener('click',function(){ panel.hidden=!panel.hidden; });
      var l=E('label'); l.appendChild(E('span',null,'Nöbet listesi: fotoğraf, Excel (.xlsx), CSV veya metin dosyası')); var fi=E('input'); fi.type='file'; fi.accept='image/*,.xlsx,.csv,.txt'; l.appendChild(fi); panel.appendChild(l);
      var l2=E('label'); l2.appendChild(E('span',null,'Ya da listeyi buraya yazın veya yapıştırın (her satıra bir kişi: Ad Soyad ; Görev ; İşe giriş)')); var ta=E('textarea'); ta.rows=6; l2.appendChild(ta); panel.appendChild(l2);
      var dr=E('p','not'); dr.setAttribute('role','status'); panel.appendChild(dr);
      var tam=E('label','secim'); var cb=E('input'); cb.type='checkbox'; tam.appendChild(cb); tam.appendChild(document.createTextNode(' Bu liste şubenin tüm personelini içeriyor (listede olmayanlar ayrılmış sayılabilir)')); panel.appendChild(tam);
      var kb=E('button','dugme ana','Listeyi karşılaştır'); kb.type='button'; panel.appendChild(kb);
      var sonuc=E('div'); panel.appendChild(sonuc);
      fi.addEventListener('change',function(){
        var f=fi.files&&fi.files[0]; if(!f) return; dr.textContent='Okunuyor…';
        dosyaMetin(f,function(m){ dr.textContent=m; }).then(function(m){ ta.value=m; dr.textContent='Okundu. Metni kontrol edip düzeltin; fotoğraf okuması hatalı olabilir. Sonra “Listeyi karşılaştır”a basın.'; },function(e){ dr.textContent=e.message||String(e); });
      });
      kb.addEventListener('click',function(){
        sonuc.textContent='';
        var S; try{ S=window.Personel.ayristir(ta.value); }catch(e){ S=[]; }
        if(!S.length){ sonuc.appendChild(E('p','hata','Okunabilen satır yok.')); return; }
        var mevcut={}; kisiler.forEach(function(x){ mevcut[norm(x.ad)]=x; });
        var listede={}; S.forEach(function(s){ listede[norm(s.ad)]=1; });
        var yeniler=S.filter(function(s){ return !mevcut[norm(s.ad)]; }), ayni=S.length-yeniler.length;
        var ayrilan=cb.checked?kisiler.filter(function(x){ return !listede[norm(x.ad)]; }):[];
        sonuc.appendChild(E('p','bilgi uyari','Henüz kaydedilmedi. '+ayni+' kişi zaten kayıtlı. Aşağıyı kontrol edin.'));
        var yG=yeniler.map(function(s){
          var r=E('div','onizle'), c=E('input'); c.type='checkbox'; c.checked=true; c.setAttribute('aria-label','Bu kişiyi ekle');
          var a=E('input'); a.value=s.ad; a.setAttribute('aria-label','Ad soyad'); var g=E('input'); g.value=s.gorev; g.placeholder='Görev'; g.setAttribute('aria-label','Görev'); var t=E('input'); t.type='date'; t.value=s.giris||bg; t.setAttribute('aria-label','İşe giriş tarihi');
          r.appendChild(c); r.appendChild(a); r.appendChild(g); r.appendChild(t); sonuc.appendChild(r); return {c:c,a:a,g:g,t:t};
        });
        if(yeniler.length) sonuc.insertBefore(E('h3',null,'Yeni personel ('+yeniler.length+')'),sonuc.children[1]);
        var aG=ayrilan.map(function(x){
          var r=E('label','secim'), c=E('input'); c.type='checkbox'; c.checked=false; r.appendChild(c); r.appendChild(document.createTextNode(' '+x.ad+(x.gorev?' · '+x.gorev:'')+' — ayrıldı, listeden çıkar')); sonuc.appendChild(r); return {c:c,x:x};
        });
        if(ayrilan.length){ var h3=E('h3',null,'Listede olmayanlar ('+ayrilan.length+')'); sonuc.insertBefore(h3,aG[0].c.parentNode); sonuc.appendChild(E('p','not','Yalnız gerçekten ayrılanları işaretleyin. Çıkarılanlar “Silinenler” bölümünden 30 gün içinde geri alınabilir. Ayrılan kişi Teksen’de ekip görevlisiyse ekibi Teksen’de güncelleyin.')); }
        if(!yeniler.length&&!ayrilan.length){ sonuc.appendChild(E('p','bilgi','Fark yok: liste kayıtlı personelle aynı.')); return; }
        var hata=E('p','hata'); hata.setAttribute('role','alert'); sonuc.appendChild(hata);
        var kayit=E('button','dugme ana','İşaretli değişiklikleri kaydet'); kayit.type='button'; sonuc.appendChild(kayit);
        kayit.addEventListener('click',function(){
          var ek=yG.filter(function(g){ return g.c.checked&&g.a.value.trim(); }).map(function(g){ return {ad:g.a.value,gorev:g.g.value,giris:g.t.value,tc:''}; });
          var cik=aG.filter(function(g){ return g.c.checked; }).map(function(g){ return g.x; });
          if(!ek.length&&!cik.length){ hata.textContent='İşaretli değişiklik yok.'; return; }
          if(!confirm(ek.length+' kişi eklenecek, '+cik.length+' kişi listeden çıkarılacak. Onaylıyor musunuz?')) return;
          try{ if(ek.length) K.topluEkle(z.fid,z.sube,ek); }catch(e){ hata.textContent=e.message||String(e); return; }
          var yerAd=''; try{ yerAd=UI.firmaAd(UI.firma(z.fid))+(z.sube?' / '+z.sube:''); }catch(e){}
          var p=Promise.resolve(); cik.forEach(function(x){ p=p.then(function(){ return K.kisiSil(z.fid,z.sube,x.id,yerAd); }); });
          p.then(function(){ ayarla(function(S){ S.a=S.a||{}; S.a.personel=1; S.ac='egitim'; S.pdeg={ek:ek.length,cik:cik.length}; }); UI.yenile(); },function(e){ hata.textContent=(e&&e.message)||String(e); });
        });
      });
      var pd=sih(z).pdeg; if(pd) d.appendChild(E('p','not','Bu ziyaretteki güncelleme: '+pd.ek+' kişi eklendi, '+pd.cik+' kişi çıkarıldı. Yeni gelenler eğitim adımında listelenir.'));
      tamamDugme(d,{k:'personel',f:isaret},'Personel adımı tamam');
    });

    /* Gelmeyenler (2. adım) */
    adimKutusu('gel',bas('gel'),function(d,isaret){
      if(!kisiler.length){ d.appendChild(E('p','bilgi','Kayıtlı personel yok. Önce personel adımını yapın.')); }
      d.appendChild(E('p','not','Ziyarette sahada olmayan kişi için neden seçin. Seçmedikleriniz sahada sayılır.'));
      var say=E('p','not'); function sayYaz(){ var g=sih(z).gel||{}, n=Object.keys(g).filter(function(k){ return g[k]&&g[k].c; }).length; say.textContent='Sahada: '+(kisiler.length-n)+' · Olmayan: '+n; }
      kisiler.forEach(function(x){
        var r=E('div','satir'); r.appendChild(E('b',null,x.ad));
        var s=E('select'); s.setAttribute('aria-label',x.ad+' durumu'); NEDEN.forEach(function(n){ var o=E('option',null,n[1]); o.value=n[0]; s.appendChild(o); });
        var cur=((sih(z).gel||{})[x.id])||{}; s.value=cur.c||'';
        var not_=E('input'); not_.placeholder='Not'; not_.value=cur.n||''; not_.setAttribute('aria-label',x.ad+' notu');
        function yaz(){ var c=s.value, n=not_.value; ayarla(function(S){ S.gel=S.gel||{}; if(!c&&!n) delete S.gel[x.id]; else S.gel[x.id]={c:c,n:n}; }); sayYaz(); }
        s.addEventListener('change',yaz); not_.addEventListener('input',yaz); r.appendChild(s); r.appendChild(not_); d.appendChild(r);
      });
      d.appendChild(say); sayYaz();
      tamamDugme(d,{k:'gel',f:isaret},'Gelmeyenler tamam');
    });

    /* Eksikler (3. adım) */
    adimKutusu('eksik',bas('eksik'),function(d,isaret){
      var ortak=null; try{ ortak=window.Hazirlik.hazirVeri(V,bg); }catch(e){}
      var satir=[];
      recs.forEach(function(r){ var M=null; try{ M=ortak?window.Hazirlik.hazirlik(V,r.sicil,bg,bg,ortak):null; }catch(e){} ((M&&M.maddeler)||[]).forEach(function(m){ if(m.b==='hazirla'||m.b==='yerinde'||m.b==='yaklasan') satir.push(m); }); });
      if(!recs.length) d.appendChild(E('p','bilgi','Bu yer için Teksen kaydı eşleşmedi; eksikler hesaplanamadı.'));
      else if(!satir.length) d.appendChild(E('p','bilgi','Teksen verisine göre eksik görünmüyor.'));
      var onceki=Object.keys(z.onceki||{}).length+z.devir.filter(function(x){ return !x.d||x.d==='eksik'; }).length;
      if(onceki) d.appendChild(E('p','dikkat','Önceki ziyaretten kalan '+onceki+' iş var; aşağıdaki listede işaretlidir.'));
      satir.forEach(function(m){
        var a=E('a','satir'); a.href=hedef(UI,m,z.fid,z.sube); a.appendChild(E('b',null,m.tur||'Eksik'));
        a.appendChild(E('span',null,(m.b==='hazirla'?'Hazırlanacak: ':m.b==='yerinde'?'Yerinde bakılacak: ':'Yaklaşıyor: ')+m.m)); d.appendChild(a);
      });
      d.appendChild(E('p','not','Bir satıra dokunursanız ilgili sayfa açılır; işiniz bitince bu ziyarete dönün (geri tuşu).'));
      tamamDugme(d,{k:'eksik',f:isaret},'Eksiklere baktım');
    });

    /* 4. Kaza ve ramak kala */
    if(z.tur!=='ilk') adimKutusu('kaza',bas('kaza'),function(d,isaret){
      d.appendChild(E('p',null,'Önceki ziyaretten bu yana iş kazası veya ramak kala olay oldu mu?'));
      var s=E('div','islemler'); d.appendChild(s);
      var yb=E('button','dugme','Yok'), vb=E('button','dugme ana','Var'); yb.type=vb.type='button'; s.appendChild(yb); s.appendChild(vb);
      var bilgi=E('div'); d.appendChild(bilgi);
      function goster(){
        var v=sih(z).kaza; bilgi.textContent=''; yb.setAttribute('aria-pressed',v==='yok'?'true':'false'); vb.setAttribute('aria-pressed',v==='var'?'true':'false');
        if(v==='var'){
          bilgi.appendChild(E('p','dikkat','İş kazası SGK’ya, kazanın öğrenildiği tarihten sonraki 3 iş günü içinde bildirilir (bildirimi işveren yapar). Kaza formları kayıttan otomatik dolar.'));
          var a=E('a','dugme ana','Kaza kaydını aç (firma ve not hazır gelir)'); a.href='#kaza'; a.addEventListener('click',function(){ window.KazaOn={fid:z.fid,sube:z.sube,tarih:z.tarih,not:sih(z).kazaNot||''}; }); bilgi.appendChild(a);
          var l=E('label'); l.appendChild(E('span',null,'Kısa not (kim, ne zaman; sağlık bilgisi yazmayın)')); var n=E('input'); n.value=sih(z).kazaNot||''; n.addEventListener('input',function(){ var t=n.value; ayarla(function(S){ S.kazaNot=t; }); }); l.appendChild(n); bilgi.appendChild(l);
        }
      }
      yb.addEventListener('click',function(){ ayarla(function(S){ S.kaza='yok'; }); goster(); isaret(true); });
      vb.addEventListener('click',function(){ ayarla(function(S){ S.kaza='var'; }); goster(); });
      goster();
      tamamDugme(d,{k:'kaza',f:isaret},'Kaza adımı tamam');
    });

    /* 5. Eğitim */
    adimKutusu('egitim',bas('egitim'),function(d,isaret){
      var eksik=kisiler.map(function(x){ return {x:x,d:window.Personel.durum(x,tehlike)}; }).filter(function(p){ return p.d.k!=='ok'; });
      if(!kisiler.length) d.appendChild(E('p','bilgi','Kayıtlı personel yok.'));
      else if(!eksik.length) d.appendChild(E('p','bilgi','Eğitimi eksik veya yenilenmesi gereken kişi görünmüyor.'));
      else d.appendChild(E('p','dikkat',eksik.length+' kişinin eğitimi eksik veya yenilenmeli. İşbaşı/oryantasyon eğitimi için kişileri seçin.'));
      var cs=eksik.map(function(p){ var r=E('label','secim'), c=E('input'); c.type='checkbox'; c.checked=true; r.appendChild(c); r.appendChild(document.createTextNode(' '+p.x.ad+' — '+p.d.yazi)); d.appendChild(r); return {c:c,x:p.x}; });
      var s=E('div','islemler'); d.appendChild(s);
      function ac(tur){
        var adlar=cs.filter(function(g){ return g.c.checked; }).map(function(g){ return g.x.ad+' ; '+(g.x.gorev||''); });
        window.KatilimOn={fid:z.fid,sube:z.sube,adlar:adlar,tarih:z.tarih}; location.hash='#katilim/'+tur;
      }
      var b1=E('button','dugme ana','İşbaşı / oryantasyon formu hazırla'); b1.type='button'; b1.addEventListener('click',function(){ ac('isbasi'); }); s.appendChild(b1);
      var b2=E('button','dugme','Başka eğitim formu'); b2.type='button'; b2.addEventListener('click',function(){ ac('temel'); }); s.appendChild(b2);
      var a=E('a','dugme','Sınav hazırla'); a.href='#sinav'; s.appendChild(a);
      d.appendChild(E('p','not','Form açılınca seçtiğiniz kişiler ve ziyaret tarihi hazır gelir. İzletilecek PDF veya slayt ile sınav soruları sonraki aşamada eklenecek.'));
      tamamDugme(d,{k:'egitim',f:isaret},'Eğitim adımı tamam');
    });

    kap.appendChild(E('p','not','Adımlar bitince aşağıdaki iş listesini, sahada tespitleri ve defter taslağını tamamlayıp ziyareti bitirin.'));
    durumYaz();
    yer.insertBefore(kap,once||null);
  }

  /* Ziyaret özetine eklenecek satırlar */
  function ozet(z){
    var s=z.sih; if(!s) return [];
    var o=[], g=s.gel||{}, k=Object.keys(g).filter(function(i){ return g[i]&&g[i].c; });
    if(k.length){ o.push('','Sahada olmayan: '+k.length+' kişi ('+Object.keys(NEDEN_AD).filter(function(n){ return n; }).map(function(n){ var c=k.filter(function(i){ return g[i].c===n; }).length; return c?NEDEN_AD[n]+' '+c:''; }).filter(Boolean).join(', ')+')'); }
    if(s.pdeg) o.push('Personel güncellemesi: '+s.pdeg.ek+' eklendi, '+s.pdeg.cik+' çıkarıldı.');
    if(s.kaza==='var') o.push('İş kazası/ramak kala bildirildi'+(s.kazaNot?': '+s.kazaNot:'')+'.'); else if(s.kaza==='yok') o.push('İş kazası/ramak kala yok.');
    return o;
  }

  return {ciz:ciz,ozet:ozet,hedef:hedef,dosyaMetin:dosyaMetin};
})();
