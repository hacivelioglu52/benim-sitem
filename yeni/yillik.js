/* Yıllık evraklar: üç ayrı alan (Yıllık eğitim planı, Yıllık çalışma planı, Yıllık değerlendirme raporu).
   Her alanda firma seçilir; tüm şubeler birlikte (ZIP) ya da şube şube PDF, Word, Excel çıkarılır.
   Hiçbir kayıt kendiliğinden yazılmaz; dosyalar yalnız bu cihaza iner. Plan ayarları ve raporlar kendi sayfalarında düzenlenir. */
window.Yillik=(function(){
  var TUR={
    egt:{ad:'Yıllık eğitim planı',alt:'konu, süre ve aylar; firma toplu ya da şube şube',duz:'Planı düzenle'},
    cal:{ad:'Yıllık çalışma planı',alt:'çalışmalar, periyotlar ve aylar; firma toplu ya da şube şube',duz:'Planı düzenle'},
    deg:{ad:'Yıllık değerlendirme raporu',alt:'EK-2 düzeninde; firma toplu ya da şube şube',duz:'Raporu düzenle'}
  };
  var FMT=[['pdf','PDF'],['docx','Word'],['xlsx','Excel']];
  var enc=encodeURIComponent;
  var SEC={yil:{},tpl:{},fm:{pdf:true,docx:false,xlsx:false}};
  function ziyaretli(ad){ try{ return !!window.FirmaLogo.ziyaret(ad); }catch(e){ return true; } }
  function bugunYil(tur){ var d=new Date(), y=d.getFullYear(), a=d.getMonth(); if(tur==='deg') return String(a<2?y-1:y); return String(a>=10?y+1:y); }
  function guv(s){ return String(s||'').replace(/[\\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ').trim(); }
  function planKayitli(fid,sube){ try{ var o=JSON.parse(localStorage.getItem('isg-plan-v2')||'{}')||{}; return !!o[fid+(sube?'|'+sube:'')]; }catch(e){ return false; } }

  /* 1. Üç alan */
  function ana(UI){
    UI.sayfa('Yıllık planlar ve rapor','Üç ayrı alan var. Her birinde firmayı seçin; tüm şubeleri birlikte ya da şube şube PDF, Word veya Excel olarak çıkarın.');
    var g=UI.izgara();
    ['egt','cal','deg'].forEach(function(k){ UI.kutu(g,{ad:TUR[k].ad,alt:TUR[k].alt,href:'#yillik/'+k}); });
  }

  /* 2. Firma listesi */
  function firmalar(UI,tur){
    var E=UI.E, V=UI.veri(), a=document.getElementById('ana'), t=TUR[tur];
    UI.sayfa(t.ad,'Firmayı seçin.',[['Yıllık planlar ve rapor','#yillik']]);
    var q=E('input','ara'); q.type='search'; q.placeholder='Firma ara'; q.setAttribute('aria-label','Firma ara'); a.appendChild(q);
    var g=UI.izgara(), daha=E('button','dugme','Daha fazla göster'); daha.type='button'; a.appendChild(daha); var sinir=40;
    var L=V.firmalar.filter(function(f){ return !f.pasif&&!f.arsiv&&!(tur==='deg'&&/AKKURT/i.test(f.name||''))&&ziyaretli(UI.firmaAd(f)); }).map(function(f){ return {f:f,ad:UI.firmaAd(f),n:UI.birimler(f).length}; }).sort(function(x,y){ return x.ad.localeCompare(y.ad,'tr'); });
    function ciz(){ g.textContent=''; var ara=window.Hesap.trd(q.value.trim()); var on=L.filter(function(x){ return !ara||window.Hesap.trd(x.ad).indexOf(ara)>=0; });
      on.slice(0,sinir).forEach(function(x){ UI.kutu(g,{ad:x.ad,alt:x.n>1?x.n+' şube':'tek yer',href:'#yillik/'+tur+'/'+enc(x.f.id)}); });
      if(!on.length) g.appendChild(E('p','bilgi','Uyan firma yok.')); daha.hidden=on.length<=sinir; }
    q.addEventListener('input',function(){ sinir=40; ciz(); }); daha.addEventListener('click',function(){ sinir+=40; ciz(); }); ciz();
    { var det=E('details'); det.style.cssText='margin:14px 0'; det.appendChild(E('summary',null,tur==='deg'?'Tüm firmaların değerlendirme planlarını bir arada çıkar (ZIP)':'Tüm firmaların planlarını bir arada çıkar (ZIP)')); a.appendChild(det); var kt=E('div','form'); det.appendChild(kt);
      var bu=new Date().getFullYear(), lY=E('label'); lY.appendChild(E('span',null,'Yıl')); var sY=document.createElement('select'); for(var yy=bu+1;yy>=bu-3;yy--){ var oo=E('option',null,String(yy)); oo.value=String(yy); sY.appendChild(oo); } sY.value=bugunYil(tur); lY.appendChild(sY); kt.appendChild(lY);
      var lT=E('label'); lT.appendChild(E('span',null,'Plan şablonu')); var sT=document.createElement('select'); [['frm','Teksen formu'],['kisa','Kısa plan'],['ayr','Ayrıntılı plan'],['ref','Resmî form planı'],['','Her şubenin kayıtlı şablonu']].forEach(function(q2){ var op=E('option',null,q2[1]); op.value=q2[0]; sT.appendChild(op); }); lT.appendChild(sT); if(tur!=='deg') kt.appendChild(lT);
      var fb={pdf:true,docx:false,xlsx:false}; [['pdf','PDF'],['docx','Word'],['xlsx','Excel']].forEach(function(x){ var l=E('label','secim'), c=document.createElement('input'); c.type='checkbox'; c.checked=fb[x[0]]; c.addEventListener('change',function(){ fb[x[0]]=c.checked; }); l.appendChild(c); l.appendChild(document.createTextNode(' '+x[1])); kt.appendChild(l); });
      var lgL=L.filter(function(x){ if(x.f.logos&&x.f.logos.firma&&x.f.logos.firma.mode==='img'&&x.f.logos.firma.data) return false; try{ return !window.FirmaLogo.bul(x.ad); }catch(e){ return true; } }), lg=lgL.length;
      kt.appendChild(E('p','not',L.length+' firma, '+UI.veri().firmalar.length+' kayıt içinden aktif olanlar; her firma kendi klasöründe. '+(tur==='deg'?'':(lg?lg+' firmanın logosu yok, planı logosuz çıkar: '+lgL.map(function(x){ return x.ad; }).join(', ')+'. (Firmalar sayfasından logo yükleyin.)':'Hepsinin logosu yüklü.'))));
      var dr=E('p','durum'); dr.setAttribute('role','status'); var bt=E('button','dugme ana','Tüm firmaların planlarını ZIP olarak indir'); bt.type='button'; kt.appendChild(bt); kt.appendChild(dr);
      bt.addEventListener('click',async function(){ var fm=['pdf','docx','xlsx'].filter(function(k){ return fb[k]; }); if(!fm.length){ dr.textContent='En az bir dosya biçimi seçin.'; dr.className='durum hata'; return; }
        var ist=[]; L.forEach(function(x){ UI.birimler(x.f).forEach(function(u){ ist.push({ad:x.ad,tur:tur,fid:x.f.id,sube:u.sube,yil:sY.value,tpl:(tur==='deg'?'':sT.value)}); }); });
        if(tur==='deg'){ var kayit=ist.length, bosD=ist.filter(function(q){ return !degHazirMi(UI,q.fid,q.sube,q.yil); }).length; if(bosD&&!confirm(bosD+' / '+kayit+' şubenin raporu henüz hazırlanmadı; bunlar boş taslak olarak çıkacak. Devam edilsin mi?')) return; }
        bt.disabled=true; dr.className='durum'; try{ var r=await topluZip(UI,ist,fm,function(m){ dr.textContent=m; }); if(!r.blob){ dr.textContent='Hazırlanamadı: '+(r.hata[0]||''); dr.className='durum hata'; } else { var ad=t.ad+' '+sY.value+' - tüm firmalar.zip', u=URL.createObjectURL(r.blob), aa=document.createElement('a'); aa.href=u; aa.download=ad; document.body.appendChild(aa); aa.click(); aa.remove(); setTimeout(function(){ URL.revokeObjectURL(u); },4000); dr.textContent=r.n+' dosya hazırlandı.'+(r.hata.length?' Hazırlanamayan '+r.hata.length+': '+r.hata.slice(0,3).join('; '):''); if(r.hata.length) dr.className='durum hata'; } }catch(e){ dr.textContent='Hazırlanamadı: '+(e&&e.message||e); dr.className='durum hata'; } bt.disabled=false; }); }
  }

  /* 3. Firma sayfası: şubeler, biçim, toplu ve tek çıktı */
  function firma(UI,tur,fid,sb){
    var E=UI.E, a=document.getElementById('ana'), t=TUR[tur], F=UI.firma(fid);
    if(!F){ location.replace('#yillik/'+tur); return; }
    var fa=UI.firmaAd(F), TEK=(sb!==undefined&&sb!==null), sbAd=TEK&&sb!=='~'?sb:'';
    if(TEK) UI.sayfa(t.ad+': '+fa+(sbAd?' · '+sbAd:''),'Bu şube için PDF, Word veya Excel alın ya da planı düzenleyin. Dosyalar yalnız bu cihaza iner.',[['Şube evrakları','#evrak/'+enc(fid)+'/'+enc(sb)]]);
    else UI.sayfa(t.ad+': '+fa,'Şubeleri işaretleyip toplu çıkarın ya da bir şubenin satırından tek tek alın. Dosyalar yalnız bu cihaza iner.',[[t.ad,'#yillik/'+tur],['Yıllık planlar ve rapor','#yillik']]);
    var satirlar=[]; /* {ad, sube, yer?} */
    if(tur==='deg'){
      window.Degerlendirme.yerler(UI).filter(function(y){ return y.F.id===fid; }).forEach(function(y){ satirlar.push({ad:y.sube==='*'?'Tüm şubeler birlikte (tek rapor)':(y.sube||'Firma geneli'),sube:y.sube,yer:y,topluDisi:y.sube==='*'}); });
    } else {
      UI.birimler(F).forEach(function(u){ satirlar.push({ad:u.sube||'Firma geneli',sube:u.sube}); });
    }
    satirlar.sort(function(x,y){ var r=function(s){ return s.sube==='*'?2:(s.sube?1:0); }; return r(x)-r(y); }); /* Firma geneli hep başta, 'tüm şubeler' sonda (kararlı sıra) */
    if(TEK) satirlar=satirlar.filter(function(s){ return s.sube===sbAd; });
    if(!satirlar.length){ a.appendChild(E('p','bilgi','Bu firmada hazırlanabilecek yer yok.')); return; }
    var durum=E('p','durum'); durum.setAttribute('role','status');
    function st(m,h){ durum.textContent=m||''; durum.className='durum'+(h?' hata':''); }

    var f=E('div','form'); a.appendChild(f);
    var lY=E('label'); lY.appendChild(E('span',null,'Yıl')); var sY=document.createElement('select'); var bu=new Date().getFullYear();
    for(var y=bu+1;y>=bu-3;y--){ var o=E('option',null,String(y)); o.value=String(y); sY.appendChild(o); }
    sY.value=SEC.yil[tur]||bugunYil(tur); lY.appendChild(sY); f.appendChild(lY); sY.addEventListener('change',function(){ SEC.yil[tur]=sY.value; ciz(); });
    if(tur!=='deg'){ var lb=E('div'); lb.style.cssText='margin:10px 0'; f.appendChild(lb);
      var logoCiz=function(){ lb.textContent=''; var lg=(F.logos&&F.logos.firma&&F.logos.firma.mode==='img'&&F.logos.firma.data)||''; var lgSabit=''; if(!lg){ try{ lgSabit=window.FirmaLogo.bul(UI.firmaAd(F)); }catch(e){} lg=lgSabit; } var bs=E('strong',null,'Firma logosu (planın başlığında görünür)'); lb.appendChild(bs);
        var sr=E('div'); sr.style.cssText='display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:6px'; lb.appendChild(sr);
        if(lg){ var im=document.createElement('img'); im.src=lg; im.alt='Firma logosu'; im.style.cssText='max-height:46px;max-width:180px;background:#fff;border:1px solid var(--cizgi);border-radius:6px;padding:3px'; sr.appendChild(im); } else sr.appendChild(E('span','not','Logo yok; plan logosuz çıkar.'));
        var fi=document.createElement('input'); fi.type='file'; fi.accept='image/*,.xlsx'; fi.hidden=true; lb.appendChild(fi);
        var b1=E('button','dugme',lg?'Logoyu değiştir':'Logo yükle (resim ya da Excel)'); b1.type='button'; b1.addEventListener('click',function(){ fi.click(); }); sr.appendChild(b1);
        if(lg&&!lgSabit){ var b2=E('button','dugme','Kaldır'); b2.type='button'; b2.addEventListener('click',function(){ try{ window.Kayit.firmaLogo(fid,null); F.logos=F.logos||{}; delete F.logos.firma; UI.veriYenile&&UI.veriYenile(); }catch(e){ st(e.message,true); return; } logoCiz(); }); sr.appendChild(b2); }
        var kk=E('div'); lb.appendChild(kk);
        function kaydetLogo(url){ try{ window.Kayit.firmaLogo(fid,url); F.logos=F.logos||{}; F.logos.firma={mode:'img',data:url}; UI.veriYenile&&UI.veriYenile(); st('Logo kaydedildi (yalnız bu cihazda).'); }catch(e){ st(e.message,true); return; } logoCiz(); }
        function kucult(blob){ return new Promise(function(ok,no){ var u=URL.createObjectURL(blob), im=new Image(); im.onload=function(){ var s=Math.min(1,500/Math.max(im.width,im.height)), c=document.createElement('canvas'); c.width=Math.max(1,Math.round(im.width*s)); c.height=Math.max(1,Math.round(im.height*s)); var x=c.getContext('2d'); x.drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/png')); }; im.onerror=function(){ URL.revokeObjectURL(u); no(new Error('Bu resim okunamadı (PNG ya da JPG olmalı).')); }; im.src=u; }); }
        fi.addEventListener('change',async function(){ var d=fi.files&&fi.files[0]; fi.value=''; if(!d) return; kk.textContent='';
          try{
            if(/\.xlsx$/i.test(d.name)){ var z=await JSZip.loadAsync(d), ad=Object.keys(z.files).filter(function(n){ return /^xl\/media\/.+\.(png|jpe?g)$/i.test(n); }); if(!ad.length) throw new Error('Bu Excel dosyasında PNG ya da JPG logo bulunamadı.');
              kk.appendChild(E('p','not','Excel içinde '+ad.length+' resim bulundu. Firma logosunu seçin:')); var gr=E('div'); gr.style.cssText='display:flex;gap:8px;flex-wrap:wrap'; kk.appendChild(gr);
              for(var q=0;q<ad.length;q++){ (function(nm){ z.file(nm).async('blob').then(function(bl){ return kucult(bl); }).then(function(url){ var bt=E('button','dugme'); bt.type='button'; var im=document.createElement('img'); im.src=url; im.alt='Logo adayı'; im.style.cssText='max-height:46px;max-width:150px;background:#fff'; bt.appendChild(im); bt.addEventListener('click',function(){ kaydetLogo(url); }); gr.appendChild(bt); }).catch(function(){}); })(ad[q]); }
            } else { kaydetLogo(await kucult(d)); }
          }catch(e){ st(e.message,true); } });
      }; logoCiz(); }
    var sT=null;
    if(tur!=='deg'){ var lS=E('label'); lS.appendChild(E('span',null,'Firma sektörü (plana özgü maddeleri belirler)')); var sS=document.createElement('select'); [['g','Genel (mağaza, ofis vb.)'],['yem','Yemek / fast food / hazır yemek (gıda işletmesi)']].forEach(function(q){ var op=E('option',null,q[1]); op.value=q[0]; sS.appendChild(op); }); sS.value=F.sektor||(window.FirmaLogo&&window.FirmaLogo.sektor(UI.firmaAd(F)))||'g'; lS.appendChild(sS); f.appendChild(lS); sS.addEventListener('change',function(){ try{ window.Kayit.firmaSektor(fid,sS.value); F.sektor=sS.value||undefined; }catch(e){ st(e.message,true); } }); f.appendChild(E('p','not','Yemek seçilirse Teksen formu ve Ayrıntılı planda mutfak/gıda kontrolleri ile gıda eğitimleri yer alır, toz ölçümü çıkar. Bu firmanın tüm şubeleri için geçerlidir.')); }
    if(tur!=='deg'){ var lT=E('label'); lT.appendChild(E('span',null,'Plan şablonu (bu sayfadaki tüm çıktılar için)')); sT=document.createElement('select'); [['','Her şubenin kayıtlı şablonu'],['kisa','Kısa plan'],['ayr','Ayrıntılı plan (yönetmelik konularının tamamı)'],['ref','Resmî form planı'],['frm','Teksen formu (müşteri firmaların kullandığı form)']].forEach(function(q){ var op=E('option',null,q[1]); op.value=q[0]; sT.appendChild(op); }); sT.value=SEC.tpl[tur]===undefined?'frm':SEC.tpl[tur]; lT.appendChild(sT); f.appendChild(lT); sT.addEventListener('change',function(){ SEC.tpl[tur]=sT.value; }); }
    var bf=E('div'); bf.appendChild(E('p','not','Dosya biçimi (birden fazla seçilebilir):'));
    FMT.forEach(function(x){ var l=E('label','secim'), c=document.createElement('input'); c.type='checkbox'; c.checked=!!SEC.fm[x[0]]; c.addEventListener('change',function(){ SEC.fm[x[0]]=c.checked; }); l.appendChild(c); l.appendChild(E('span',null,' '+x[1])); bf.appendChild(l); });
    a.appendChild(bf);
    if(tur!=='deg') a.appendChild(E('p','not','Şablonu yukarıdan seçersiniz (seçim yalnız bu çıktılar için geçerlidir, kaydedilmez); seçmezseniz her şubenin kayıtlı şablonu kullanılır. Kayıtlı şablonu değiştirmek için “Planı düzenle”. Word ve Excel her şablonda çıkar.'));
    if(tur==='deg') a.appendChild(E('p','not','Henüz hazırlanmamış şubelerde rapor boş taslak olarak çıkar; sonuç ve yorum kendiliğinden yazılmaz.'));

    var liste=E('div'); a.appendChild(liste);
    var sec={}; satirlar.forEach(function(s){ sec[s.sube]=!s.topluDisi; });
    var bt=E('button','dugme ana','Seçili şubeleri toplu çıkar (ZIP)'); bt.type='button';
    var hep=E('button','dugme','Hepsini seç / kaldır'); hep.type='button';
    var isl=E('div','islemler yl-toplu'); if(!TEK){ isl.appendChild(bt); isl.appendChild(hep); a.appendChild(isl); } a.appendChild(durum);
    hep.addEventListener('click',function(){ var h=satirlar.filter(function(s){ return !s.topluDisi; }).every(function(s){ return sec[s.sube]; }); satirlar.forEach(function(s){ if(!s.topluDisi) sec[s.sube]=!h; }); ciz(); });

    function secFm(){ return FMT.filter(function(x){ return SEC.fm[x[0]]; }).map(function(x){ return x[0]; }); }
    function yil(){ return sY.value; }
    var hazir=null;
    async function planHazir(){ if(hazir) return; window.Plan.sessiz=true; window.Plan.sayfa(UI); if(typeof window.__planDosya!=='function') throw new Error('Plan hazırlanamadı: kayıtlı firma bulunamadı.'); hazir=true; }
    async function uret(s,fm){
      if(tur==='deg') return window.Degerlendirme.dosya(UI,s.yer,yil(),fm);
      await planHazir();
      return window.__planDosya(F,tur,s.sube,fm,yil(),sT?sT.value:'');
    }
    function ad2(ad,say){ if(!say[ad]){ say[ad]=1; return ad; } say[ad]++; return ad.replace(/(\.\w+)$/,' ('+say[ad]+')$1'); }

    bt.addEventListener('click',async function(){
      var L=satirlar.filter(function(s){ return sec[s.sube]; }), fm=secFm();
      if(!L.length){ st('En az bir şube işaretleyin.',true); return; } if(!fm.length){ st('En az bir dosya biçimi seçin.',true); return; }
      if(tur==='deg'){ var bos=L.filter(function(s){ return !window.Degerlendirme.hazirMi(s.yer,yil()); }).length; if(bos&&!confirm(bos+' şubenin raporu henüz hazırlanmadı; bunlar boş taslak olarak çıkacak. Devam edilsin mi?')) return; }
      bt.disabled=true; var z=new JSZip(), say={}, n=0, top=L.length*fm.length;
      try{
        for(var i=0;i<L.length;i++) for(var j=0;j<fm.length;j++){ st('Hazırlanıyor '+(++n)+' / '+top+': '+L[i].ad); var r=await uret(L[i],fm[j]); z.file(ad2(r.name,say),r.blob); }
        var zb=await z.generateAsync({type:'blob',mimeType:'application/zip'});
        window.Rapor.indir(zb,guv(t.ad+' '+fa+' '+yil())+'.zip'); st(top+' dosya hazırlandı ve indirildi.');
      }catch(e){ st('Hazırlanamadı: '+(e&&e.message||e),true); }
      bt.disabled=false;
    });

    function ciz(){
      liste.textContent='';
      satirlar.forEach(function(s){
        var d=E('div','yl-satir'), l=E('label','yl-ad'), c=document.createElement('input'); c.type='checkbox'; c.checked=!!sec[s.sube]; c.addEventListener('change',function(){ sec[s.sube]=c.checked; });
        if(!TEK) l.appendChild(c); l.appendChild(E('span',null,(TEK?'':' ')+s.ad)); d.appendChild(l);
        var dr=tur==='deg'?(window.Degerlendirme.hazirMi(s.yer,yil())?'Rapor hazırlandı ✓':'Henüz hazırlanmadı'):(planKayitli(fid,s.sube)?'Bu şubeye özel plan kaydı var':'Firma ayarından türetilir; şube bilgileri şubeden gelir');
        d.appendChild(E('p','not',dr));
        var ib=E('div','yl-dugmeler'); d.appendChild(ib);
        FMT.forEach(function(x){ var b=E('button','dugme',x[1]); b.type='button'; b.addEventListener('click',async function(){ b.disabled=true; st('Hazırlanıyor: '+s.ad+' ('+x[1]+')'); try{ var r=await uret(s,x[0]); window.Rapor.indir(r.blob,r.name); st('İndirildi: '+r.name); }catch(e){ st('Hazırlanamadı: '+(e&&e.message||e),true); } b.disabled=false; }); ib.appendChild(b); });
        var du=E('button','dugme',t.duz); du.type='button'; du.addEventListener('click',function(){
          if(tur==='deg'){ window.DegerlendirmeOn=s.yer.id; var Dg=window.Degerlendirme; if(Dg&&Dg.yil) Dg.yil(yil()); location.hash='#degerlendirme'; return; }
          window.Plan.hedef={fid:fid,sube:s.sube||'',tur:tur,kilit:1,yil:yil(),geri:[t.ad,'#yillik/'+tur+'/'+enc(fid)+(TEK?'/'+enc(sb):'')]}; location.hash='#plan'; });
        ib.appendChild(du);
        liste.appendChild(d);
      });
    }
    ciz();
  }


  /* Dışarıdan kullanım (Ziyaret takvimi): hiçbir kayıt yazmaz. İstek: {fid,sube,tur,yil,ad}.
     Dosyalar ZIP içinde firma/şube klasörlerine konur; bir istek hata verirse diğerleri sürer. */
  async function tekDosya(UI,tur,fid,sube,fm,yil,tpl){
    if(tur==='deg'){
      var y=window.Degerlendirme.yerler(UI).filter(function(q){ return q.F.id===fid&&q.sube===sube; })[0];
      if(!y) throw new Error('Rapor yeri bulunamadı.');
      return window.Degerlendirme.dosya(UI,y,String(yil),fm);
    }
    window.Plan.sessiz=true; window.Plan.sayfa(UI);
    if(typeof window.__planDosya!=='function') throw new Error('Plan hazırlanamadı: kayıtlı firma bulunamadı.');
    return window.__planDosya(UI.firma(fid),tur,sube,fm,String(yil),tpl||'');
  }
  function degHazirMi(UI,fid,sube,yil){
    var y=window.Degerlendirme.yerler(UI).filter(function(q){ return q.F.id===fid&&q.sube===sube; })[0];
    return !!(y&&window.Degerlendirme.hazirMi(y,String(yil)));
  }
  async function topluZip(UI,istekler,fmler,durum){
    var z=new JSZip(), say={}, n=0, hata=[], top=istekler.length*fmler.length;
    for(var i=0;i<istekler.length;i++){ var q=istekler[i];
      for(var j=0;j<fmler.length;j++){
        if(durum) durum('Hazırlanıyor '+(++n)+' / '+top+': '+q.ad+' · '+TUR[q.tur].ad);
        try{ var r=await tekDosya(UI,q.tur,q.fid,q.sube,fmler[j],q.yil,q.tpl); var yol=guv(q.ad)+'/'+r.name; z.file(ad2k(yol,say),r.blob); }
        catch(e){ hata.push(q.ad+' · '+TUR[q.tur].ad+' ('+fmler[j]+'): '+(e&&e.message||e)); }
      }
    }
    var ok=top-hata.length; if(!ok) return {blob:null,n:0,hata:hata};
    return {blob:await z.generateAsync({type:'blob',mimeType:'application/zip'}),n:ok,hata:hata};
  }
  function ad2k(ad,say){ if(!say[ad]){ say[ad]=1; return ad; } say[ad]++; return ad.replace(/(\.\w+)$/,' ('+say[ad]+')$1'); }

  function sayfa(UI,tur,fid,sb){
    if(!tur||!TUR[tur]) return ana(UI);
    if(!fid) return firmalar(UI,tur);
    return firma(UI,tur,fid,sb);
  }
  return {sayfa:sayfa,TUR:TUR,tek:tekDosya,toplu:topluZip,degHazirMi:degHazirMi,guv:guv};
})();
