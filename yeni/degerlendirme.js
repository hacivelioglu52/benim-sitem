/* Yıllık değerlendirme raporu (İş Güvenliği Uzmanları Yönetmeliği EK-2 düzeni).
   Yalnız kendi kaydını (kigu-deger-v1) yazar; firma, personel, Teksen, ziyaret, kontrol ve kaza kayıtlarını yalnız okur.
   "Sonuç ve yorum" hiçbir zaman kendiliğinden doldurulmaz. Sağlık satırları (3–9) boş gelir; hekimden bilgi gelirse ayrı bölümden girilir.
   Akkurtlar için rapor hazırlanmaz. */
window.Degerlendirme=(function(){
  var H=window.Hesap, ANAHTAR='kigu-deger-v1';
  var STANDART=['Risk değerlendirmesi','Ortam ölçümleri','İşe giriş muayeneleri','Periyodik muayeneler','Radyolojik analizler','Biyolojik analizler','Toksikolojik analizler','Fizyolojik testler','Psikolojik testler','Eğitim çalışmaları','Diğer çalışmalar'];
  var SAGLIK=[3,4,5,6,7,8,9];
  var SUTUN=[['tarih','Tarih'],['yapan','Yapan kişi ve unvanı'],['tekrar','Tekrar sayısı'],['yontem','Kullanılan yöntem'],['sonuc','Sonuç ve yorum']];
  var BILGI=[['unvan','Unvanı'],['sgk','SGK sicil no'],['adres','Adresi'],['tel','Tel ve faks no'],['eposta','E-posta'],['iskolu','İşkolu'],['tehlike','Tehlike sınıfı'],['erkek','Erkek çalışan'],['kadin','Kadın çalışan'],['genc','Genç çalışan'],['cocuk','Çocuk çalışan'],['toplam','Toplam çalışan'],['tarih','Rapor tarihi','date'],['uzman','İş güvenliği uzmanı (adı soyadı)'],['isveren','İşveren / vekili (adı soyadı)'],['hekim','İşyeri hekimi (adı soyadı)']];
  var TEHLIKE={aztehlikeli:'Az tehlikeli',tehlikeli:'Tehlikeli',coktehlikeli:'Çok tehlikeli'};
  var SEC={yer:'',yil:''};

  /* ---- Kayıt ---- */
  function nesne(x){ return !!x&&typeof x==='object'&&!Array.isArray(x); }
  function coz(ham){
    if(!ham) return {v:1,list:[]};
    var o; try{ o=JSON.parse(ham); }catch(e){ o=null; }
    if(!o||!Array.isArray(o.list)||!o.list.every(function(r){ return nesne(r)&&r.id&&nesne(r.bilgi)&&nesne(r.satir)&&nesne(r.hekim)&&Array.isArray(r.ek); })) throw new Error('Değerlendirme raporu kayıtları okunamadı. Üzerine yazılmadı.');
    return o;
  }
  function oku(){ return coz(localStorage.getItem(ANAHTAR)); }
  /* Yedek geri yüklenirken raporlar silinmez: iki liste birleştirilir, aynı raporda son değiştirilen kalır */
  function birlestir(mevcutRaw,gelenRaw){
    var m={}, sira=[];
    coz(mevcutRaw).list.concat(coz(gelenRaw).list).forEach(function(r){ if(!m[r.id]){ m[r.id]=r; sira.push(r.id); } else if((r.t||0)>(m[r.id].t||0)) m[r.id]=r; });
    return JSON.stringify({v:1,list:sira.map(function(i){ return m[i]; })});
  }
  function kaydet(r){
    var o=oku(), i=-1; o.list.forEach(function(x,n){ if(x.id===r.id) i=n; });
    r.t=Date.now(); if(i<0) o.list.push(r); else o.list[i]=r;
    try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); }
  }

  /* ---- Firma / şube listesi (Akkurtlar, pasif ve arşiv hariç) ---- */
  function akkurt(a){ return /AKKURT/i.test(a||''); }
  function yerler(UI){
    var V=UI.veri(), bizim=window.Teksen.akkurtSiciller(V.firmalar,{firms:V.data.f,meta:V.data.meta}), out=[];
    V.firmalar.filter(function(f){ return !f.pasif&&!f.arsiv&&!akkurt(f.name); }).forEach(function(F){
      var B=UI.birimler(F).filter(function(u){ return !(u.sube&&F.sbp&&F.sbp[u.sube])&&!akkurt(u.sube)&&!u.recs.some(function(r){ return akkurt(r.ad)||akkurt(r.sube)||bizim(r.sicil); }); });
      if(B.length>1) out.push({id:F.id+'|*',F:F,sube:'*',birim:B,ad:UI.firmaAd(F)+' · tüm şubeler birlikte'});
      B.forEach(function(u){ out.push({id:F.id+'|'+u.sube,F:F,sube:u.sube,birim:[u],ad:UI.firmaAd(F)+(u.sube?' · '+u.sube:B.length>1?' · Firma geneli':'')}); });
    });
    return out.sort(function(a,b){ return a.ad.localeCompare(b.ad,'tr'); });
  }
  function kayitlar(yer){ var l=[]; yer.birim.forEach(function(u){ l=l.concat(u.recs); }); return l; }
  function yeniRapor(UI,yer,yil){
    var V=UI.veri(), F=yer.F, tek=yer.sube!=='*', recs=kayitlar(yer), rec=recs[0]||{}, inf=(tek&&yer.sube&&F.sbi&&F.sbi[yer.sube])||F.info||{};
    var thl=recs.map(function(r){ return r.tehlike; }).filter(Boolean), ayni=thl.length&&thl.every(function(t){ return t===thl[0]; });
    var kisi=0; yer.birim.forEach(function(u){ kisi+=((V.kisiler||{})[u.fid+'|'+u.sube]||[]).length; });
    var teksenSay=0; recs.forEach(function(r){ teksenSay+=parseInt(r.calisan,10)||0; });
    var bilgi={unvan:UI.firmaAd(F)+(tek&&yer.sube?' - '+yer.sube:''),sgk:tek?String(rec.sicil||inf.sgk||''):'',adres:tek?String(rec.adres||inf.adres||''):'',tehlike:ayni?(TEHLIKE[thl[0]]||thl[0]):'',toplam:String(teksenSay||kisi||''),tarih:yil+'-12-31'};
    if(tek&&window.Ortak){ var ob=window.Ortak.al(F.id,yer.sube); [['uzman','igu'],['isveren','isveren'],['hekim','hekim'],['erkek','erkek'],['kadin','kadin']].forEach(function(x){ if(ob[x[1]]) bilgi[x[0]]=ob[x[1]]; }); }
    return {id:yer.id+'|'+yil,fid:F.id,sube:yer.sube,yil:yil,bilgi:bilgi,satir:{},hekim:{},ek:[]};
  }

  /* ---- Kayıtlardan öneri (yalnız okur; sonuç ve yorum önerilmez) ---- */
  function trT(iso){ return H.vTr(iso); }
  function tarihler(l){ var g={}; l.forEach(function(t){ if(t) g[t]=1; }); return Object.keys(g).sort(); }
  var PR=null; /* periyodik kontrol dosyaları; okunana kadar null */
  /* Yalnız kullanıcının onayladığı periyodik raporlardan öneri */
  function raporOnerileri(yer,yil){
    var out=[]; if(!PR) return out;
    yer.birim.forEach(function(u){
      var R=window.Periyodik.ozet(PR,u.fid,u.sube||'',yil), ek=yer.birim.length>1&&u.sube?' ('+u.sube+')':'';
      Object.keys(R.kalem).sort().forEach(function(k){ var x=R.kalem[k];
        out.push({hedef:0,ad:'Periyodik kontrol raporu: '+window.PeriOku.TUR[k]+ek,tarih:x.tarih,tekrar:String(x.adet),yontem:x.no?'Rapor no: '+x.no:'',sonuc:x.durum==='U'?'Uygun':'Uygun değil'+(x.adet>1?' ('+x.uygunDegil+'/'+x.adet+')':'')+x.kusur.map(function(q){ return q.metin?': '+q.metin:''; }).join(''),kaynak:'Onayladığınız periyodik kontrol raporu'}); });
      if(R.hijyen.length) out.push({hedef:2,ad:STANDART[1],tarih:tekil(R.hijyen.map(function(h){ return trT(h.tarih); })).join(', '),tekrar:String(R.hijyen.length),yontem:R.hijyen.map(function(h){ return (h.olcum||[]).join(', ')+(h.no?' (rapor no: '+h.no+')':''); }).join('; '),kaynak:'Onayladığınız iş hijyeni ölçüm raporu'});
    });
    var dosyaVar=PR.some(function(x){ return yer.birim.some(function(u){ return x.fid===u.fid&&x.sube===(u.sube||''); }); });
    if(!dosyaVar) out.push({hedef:0,ad:'Periyodik kontroller',tarih:'',tekrar:'',yontem:window.Periyodik.PAYLASILMADI,cumle:true,kaynak:'Bu yer için periyodik kontrol formu yüklenmemiş'});
    return out;
  }
  function oneriler(UI,yer,yil){
    var V=UI.veri(), out=[], G=window.Teksen.gunOku, recs=kayitlar(yer), sic={}, anahtar={};
    recs.forEach(function(r){ sic[r.sicil]=1; });
    yer.birim.forEach(function(u){ anahtar[u.fid+'|'+u.sube]=1; });
    function bizim(k){ return k.fid===yer.F.id&&(yer.sube==='*'?(!k.sube||!!anahtar[k.fid+'|'+k.sube]):(k.sube||'')===yer.sube); }
    function yilda(t){ return !!t&&String(t).slice(0,4)===yil; }
    function ekle(hedef,ad,L,tekrar,kaynak){ if(!L.length) return; out.push({hedef:hedef,ad:ad,tarih:L.map(trT).join(', '),tekrar:String(tekrar==null?L.length:tekrar),kaynak:kaynak}); }
    /* Teksen belge tarihleri */
    function belge(anahtarAd){ var l=[]; V.data.d.forEach(function(x){ if(!sic[x.sicil]||!x.docs) return; (x.docs[anahtarAd]||[]).forEach(function(f){ var t=G(f&&f.tarih); if(yilda(t)) l.push(t); }); }); return tarihler(l); }
    ekle(1,STANDART[0],belge('risk_analizi_dosya'),null,'Teksen’deki Risk Analizi dosya tarihi (raporun tarihini kontrol edin)');
    var kon=window.Kontrol.oku().list.filter(function(k){ return !k.silindi&&bizim(k)&&yilda(k.son); });
    function olcum(k){ return /ölçüm/i.test(window.Kontrol.ad(k)); }
    var olc=kon.filter(olcum);
    ekle(2,STANDART[1],tarihler(olc.map(function(k){ return k.son; })),olc.length,'Kontrol ve ölçüm takvimi: '+tekil(olc.map(window.Kontrol.ad)).join(', '));
    var egt=[]; yer.birim.forEach(function(u){ ((V.kisiler||{})[u.fid+'|'+u.sube]||[]).forEach(function(p){ (p.egt||[]).forEach(function(y){ if(y&&yilda(y.t)) egt.push(y.t); }); }); });
    var hiz=V.data.h.filter(function(h){ return sic[h.sicil]; }), tat=[];
    hiz.forEach(function(h){ var v=h.veri||{}, e=G(v.egitim_tarih); if(yilda(e)) egt.push(e); if(String(v.tatbikat_yapildi)==='1'){ var t=G(v.tatbikat_yapilma_tarih)||G(h.tarih||v.hizmet_tarihi); if(yilda(t)) tat.push(t); } });
    ekle(10,STANDART[9],tarihler(egt),null,'Personel eğitim tarihleri ve Teksen hizmet kayıtları (tekrar sayısı = farklı gün sayısı)');
    ekle(0,'Acil durum planı',belge('acil_durum_dosya'),null,'Teksen’deki Acil Durum Planı dosya tarihi');
    ekle(0,'Acil durum tatbikatı',tarihler(tat),null,'Teksen hizmet kayıtları');
    var grup={}; kon.filter(function(k){ return !olcum(k); }).forEach(function(k){ var a=window.Kontrol.ad(k); (grup[a]||(grup[a]=[])).push(k.son); });
    Object.keys(grup).sort(function(a,b){ return a.localeCompare(b,'tr'); }).forEach(function(a){ ekle(0,'Periyodik kontrol: '+a,tarihler(grup[a]),grup[a].length,'Kontrol ve ölçüm takvimi'); });
    var ziy=window.Ziyaret.oku().list.filter(function(z){ return !z.silindi&&bizim(z)&&yilda(z.tarih); });
    ekle(0,'İşyeri ziyaretleri',tarihler(ziy.map(function(z){ return z.tarih; })),ziy.length,'Ziyaret kayıtları');
    var kaza=window.Kaza.oku().list.filter(function(k){ return !k.silindi&&bizim(k)&&yilda(k.tarih); });
    ekle(0,'İş kazası / ramak kala kayıtları ve incelemesi',tarihler(kaza.map(function(k){ return k.tarih; })),kaza.length,'İş kazası takibi (ad aktarılmaz)');
    return raporOnerileri(yer,yil).concat(out);
  }
  function tekil(l){ var g={}; return l.filter(function(x){ if(g[x]) return false; g[x]=1; return true; }); }

  /* ---- Rapor yapısı (PDF ve Word aynı yapıdan üretilir) ---- */
  function satirDegeri(r,no){ return (SAGLIK.indexOf(no)>=0?r.hekim[no]:r.satir[no])||{}; }
  function yapi(r){
    var b=r.bilgi, v=function(k){ return String(b[k]||'').trim(); }, tarih=v('tarih')?trT(v('tarih')):'';
    var notlar=['İşyerinin','Unvanı: '+v('unvan'),'SGK sicil no: '+v('sgk'),'Adresi: '+v('adres'),'Tel ve faks no: '+v('tel')+' · E-posta: '+v('eposta'),'İşkolu: '+v('iskolu')+(v('tehlike')?' · Tehlike sınıfı: '+v('tehlike'):''),'Çalışan sayısı · Erkek: '+v('erkek')+' · Kadın: '+v('kadin')+' · Genç: '+v('genc')+' · Çocuk: '+v('cocuk')+' · Toplam: '+v('toplam'),'Değerlendirme yılı: '+r.yil+' · Tarih: '+tarih];
    var satirlar=STANDART.map(function(ad,i){ var d=satirDegeri(r,i+1); return [String(i+1),ad].concat(SUTUN.map(function(s){ return d[s[0]]||''; })); });
    r.ek.filter(function(e){ return SUTUN.some(function(s){ return String(e[s[0]]||'').trim(); })||String(e.ad||'').trim(); }).forEach(function(e){ satirlar.push([String(satirlar.length+1),e.ad||''].concat(SUTUN.map(function(s){ return e[s[0]]||''; }))); });
    return {baslik:'YILLIK DEĞERLENDİRME RAPORU',notlar:notlar,
      bolumler:[{id:'deg',ad:'Yapılan çalışmalar',kisa:'Özet',bos:'',sutunlar:[{ad:'Sıra No.',gen:6},{ad:'Yapılan çalışmalar',gen:21},{ad:'Tarih',gen:15},{ad:'Yapan kişi ve unvanı',gen:15},{ad:'Tekrar sayısı',gen:8},{ad:'Kullanılan yöntem',gen:13},{ad:'Sonuç ve yorum',gen:22}],satirlar:satirlar}],
      imzalar:[['İş Güvenliği Uzmanı',v('uzman')],['İşveren / Vekili',v('isveren')],['İşyeri Hekimi',v('hekim')]]};
  }
  /* T.C. kimlik no biçimindeki sayı rapora yazılmaz (SGK sicil no daha uzundur, telefon 0 ile başlar) */
  function tcVar(r){
    var l=[]; Object.keys(r.bilgi).forEach(function(k){ l.push(r.bilgi[k]); }); [r.satir,r.hekim].forEach(function(o){ Object.keys(o).forEach(function(n){ SUTUN.forEach(function(s){ l.push(o[n][s[0]]); }); }); }); r.ek.forEach(function(e){ l.push(e.ad); SUTUN.forEach(function(s){ l.push(e[s[0]]); }); });
    return l.some(function(s){ return /(^|\D)[1-9]\d{10}(?!\d)/.test(String(s||'')); });
  }
  function dosyaAdi(r,uz){ return 'Yillik-degerlendirme-'+r.yil+'-'+String(r.bilgi.unvan||'firma').replace(/[^0-9A-Za-zÇĞİÖŞÜçğıöşü]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60)+'.'+uz; }

  /* ---- Ekran ---- */
  function sec(id){ SEC.yer=id; }
  function sayfa(UI){
    var E=UI.E, ana=document.getElementById('ana');
    UI.sayfa('Yıllık değerlendirme raporu','EK-2 düzeninde rapor. Yazdıklarınız bu cihazda saklanır ve yedeğe girer; iki cihaz arasında eşitlenmez.');
    var kap=E('div'); kap.id='degerlendirme'; ana.appendChild(kap);
    var Y=yerler(UI);
    if(!Y.length){ kap.appendChild(E('p','not','Rapor hazırlanabilecek kayıtlı firma yok.')); return; }
    var f=E('div','form'); kap.appendChild(f);
    function etiket(ad,i,yer){ var l=E('label'); l.appendChild(E('span',null,ad)); l.appendChild(i); (yer||f).appendChild(l); return i; }
    var sY=etiket('Firma / şube',document.createElement('select'));
    var s0=E('option',null,'Seçin'); s0.value=''; sY.appendChild(s0); Y.forEach(function(y){ var o=E('option',null,y.ad); o.value=y.id; sY.appendChild(o); });
    var sYil=etiket('Yıl',document.createElement('select')), bu=new Date().getFullYear();
    for(var q=bu+1;q>=bu-4;q--){ var o=E('option',null,String(q)); o.value=String(q); sYil.appendChild(o); }
    if(!SEC.yil) SEC.yil=String(new Date().getMonth()<2?bu-1:bu);
    sY.value=Y.some(function(y){ return y.id===SEC.yer; })?SEC.yer:''; sYil.value=SEC.yil;
    var govde=E('div'); kap.appendChild(govde);
    sY.addEventListener('change',function(){ SEC.yer=sY.value; ciz(); }); sYil.addEventListener('change',function(){ SEC.yil=sYil.value; ciz(); });

    function ciz(){
      govde.textContent='';
      var yer=Y.filter(function(y){ return y.id===SEC.yer; })[0]; if(!yer){ govde.appendChild(E('p','not','Firma / şube seçin.')); return; }
      var r; try{ r=oku().list.filter(function(x){ return x.id===yer.id+'|'+SEC.yil; })[0]||yeniRapor(UI,yer,SEC.yil); }catch(e){ govde.appendChild(E('p','bilgi uyari',e.message)); return; }
      var durum=E('p','durum'); durum.setAttribute('role','status');
      function st(m,hata){ durum.textContent=m||''; durum.className='durum'+(hata?' hata':''); }
      function yaz(){ try{ kaydet(r); st('Kaydedildi.'); }catch(e){ st(e.message,true); } }
      function alan(yer2,ad,deger,tur,fn){ var i=document.createElement(tur==='area'?'textarea':'input'); if(tur==='area') i.rows=2; else i.type=tur||'text'; i.value=deger||''; i.autocomplete='off'; i.addEventListener('input',function(){ fn(i.value); yaz(); }); return etiket(ad,i,yer2); }
      function katlanir(baslik,acik){ var d=E('details','depo-grup'); d.open=!!acik; var s=E('summary',null,baslik); d.appendChild(s); var ic=E('div','form'); d.appendChild(ic); d.baslik=s; govde.appendChild(d); return {d:d,ic:ic}; }
      function dolu(d){ return !!d&&SUTUN.some(function(s){ return String(d[s[0]]||'').trim(); }); }
      function satirKutu(yer2,baslik,veri,fn,ekAlan){
        var d=E('details','depo-grup'), s=E('summary'); d.appendChild(s); var ic=E('div','form'); d.appendChild(ic); yer2.appendChild(d);
        function bas(){ s.textContent=baslik()+(dolu(veri())?' ✓':''); }
        if(ekAlan) ekAlan(ic,bas);
        SUTUN.forEach(function(c){ alan(ic,c[1],veri()[c[0]],c[0]==='sonuc'||c[0]==='tarih'?'area':'text',function(v){ fn(c[0],v); bas(); }); });
        bas(); return {d:d,ic:ic};
      }

      var ib=katlanir('1. İşyeri bilgileri ve imza adları',false);
      BILGI.forEach(function(b){ alan(ib.ic,b[1],r.bilgi[b[0]],b[2]||'text',function(v){ r.bilgi[b[0]]=v; }); });

      /* öneriler */
      var on=katlanir('2. Kayıtlardan öneri',false);
      on.ic.appendChild(E('p','not','Sistemde bu yıl için kayıtlı olan işler. “Rapora ekle” yalnız boş alanları doldurur. “Sonuç ve yorum” yalnız onayladığınız periyodik kontrol raporlarından önerilir. Kayıtlar eksik olabilir; eklemeden önce kontrol edin.'));
      var onL=E('div'); on.ic.appendChild(onL);
      function onCiz(){
        onL.textContent=''; var L; try{ L=oneriler(UI,yer,SEC.yil); }catch(e){ onL.appendChild(E('p','bilgi uyari','Öneriler hazırlanamadı: '+e.message)); return; }
        if(!L.length){ onL.appendChild(E('p','not',SEC.yil+' yılı için kayıt bulunamadı.')); return; }
        L.forEach(function(o){
          var s=E('div','satir-fark'); s.appendChild(E('div',null,(o.hedef?o.hedef+'. ':'Ek satır: ')+o.ad)); s.appendChild(E('div','not',o.cumle?o.yontem:'Tarih: '+o.tarih+' · Tekrar: '+o.tekrar+(o.sonuc?' · Sonuç: '+o.sonuc:''))); s.appendChild(E('div','not','Kaynak: '+o.kaynak));
          var b=E('button','dugme','Rapora ekle'); b.type='button'; s.appendChild(b); onL.appendChild(s);
          var hedef=o.hedef?r.satir[o.hedef]:r.ek.filter(function(e){ return e.ad===o.ad; })[0];
          if(o.cumle&&hedef){ b.disabled=true; b.textContent='Raporda var'; }
          else if(hedef&&String(hedef.tarih||'').trim()){ b.disabled=true; b.textContent=hedef.tarih===o.tarih?'Raporda var':'Bu satırda tarih yazılı'; }
          b.addEventListener('click',function(){
            var h;
            if(o.hedef) h=r.satir[o.hedef]||(r.satir[o.hedef]={}); else{ h=r.ek.filter(function(e){ return e.ad===o.ad; })[0]; if(!h){ h={ad:o.ad}; r.ek.push(h); } }
            if(!String(h.tarih||'').trim()) h.tarih=o.tarih; if(!String(h.tekrar||'').trim()) h.tekrar=o.tekrar;
            ['yontem','sonuc'].forEach(function(k){ if(o[k]&&!String(h[k]||'').trim()) h[k]=o[k]; });
            yaz(); onCiz(); satirCiz();
          });
        });
      }

      /* uzman satırları */
      var sb=katlanir('3. Yapılan çalışmalar (1, 2, 10, 11 ve ek satırlar)',true);
      var sL=E('div'); sb.ic.appendChild(sL);
      function satirCiz(){
        var acik={}; Array.prototype.forEach.call(sL.children,function(d,i){ if(d.open) acik[i]=1; });
        sL.textContent='';
        STANDART.forEach(function(ad,i){ var no=i+1; if(SAGLIK.indexOf(no)>=0) return;
          satirKutu(sL,function(){ return no+'. '+ad; },function(){ return r.satir[no]||{}; },function(k,v){ (r.satir[no]||(r.satir[no]={}))[k]=v; }); });
        r.ek.forEach(function(e,i){
          var x=satirKutu(sL,function(){ return (12+i)+'. '+(e.ad||'(adsız ek satır)'); },function(){ return e; },function(k,v){ e[k]=v; },function(ic,bas){ alan(ic,'Yapılan çalışma',e.ad,'text',function(v){ e.ad=v; bas(); }); });
          var sil=E('button','dugme','Bu satırı sil'); sil.type='button'; sil.addEventListener('click',function(){ if(!confirm('“'+(e.ad||'Adsız satır')+'” satırı silinsin mi?')) return; r.ek.splice(r.ek.indexOf(e),1); yaz(); satirCiz(); onCiz(); }); x.ic.appendChild(sil);
        });
        Array.prototype.forEach.call(sL.children,function(d,i){ if(acik[i]) d.open=true; });
      }
      var yeni=E('button','dugme','Satır ekle'); yeni.type='button'; yeni.addEventListener('click',function(){ r.ek.push({ad:''}); yaz(); satirCiz(); sL.lastChild.open=true; }); sb.ic.appendChild(yeni);

      /* hekimden gelen bilgiler */
      var hb=katlanir('4. Hekimden gelen bilgiler (3–9, isteğe bağlı destek girişi)',false);
      hb.ic.appendChild(E('p','bilgi','Bu satırlar boş kalır; işyeri hekimi doldurur. Hekim size bilgi verirse buraya aynen aktarabilirsiniz. Yalnız toplu bilgi yazın: kişi adı, T.C. no, tanı veya tek kişiye ait sonuç yazmayın.'));
      SAGLIK.forEach(function(no){ satirKutu(hb.ic,function(){ return no+'. '+STANDART[no-1]; },function(){ return r.hekim[no]||{}; },function(k,v){ (r.hekim[no]||(r.hekim[no]={}))[k]=v; }); });

      onCiz(); satirCiz();
      window.Periyodik.hepsi().then(function(a){ PR=a; if(onL.isConnected) onCiz(); }).catch(function(){});
      govde.appendChild(durum);
      var is=E('div','islemler alt');
      function cikti(ad,uz,uret){
        var b=E('button','dugme'+(uz==='pdf'?' ana':''),ad); b.type='button'; is.appendChild(b);
        b.addEventListener('click',function(){
          if(tcVar(r)){ st('Raporda T.C. kimlik no gibi görünen bir sayı var. Silip yeniden deneyin.',true); return; }
          b.disabled=true; st('Hazırlanıyor…');
          Promise.resolve().then(function(){ return uret(yapi(r)); }).then(function(blob){ window.Rapor.indir(blob,dosyaAdi(r,uz)); st('İndirildi.'); }).catch(function(e){ st('Hazırlanamadı: '+(e&&e.message||e),true); }).then(function(){ b.disabled=false; });
        });
      }
      cikti('PDF indir','pdf',function(R){ return window.PdfIndir.pdf(R); });
      cikti('Word indir','docx',function(R){ return window.Rapor.word(R); });
      govde.appendChild(is);
    }
    ciz();
  }
  return {sec:sec,sayfa:sayfa,ANAHTAR:ANAHTAR,coz:coz,oku:oku,birlestir:birlestir,yapi:yapi,oneriler:oneriler,yerler:yerler};
})();
