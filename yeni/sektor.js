/* Firma sektörü: firma kaydında f.sektor olarak durur. Acil durum planı, RD ve tatbikat bu sektöre göre açılır; kontrol listesi sayfası da buradadır.
   Eski anahtarlar: "g" = genel, "yem" = yemek / gıda işletmesi (eski uygulama da bunu kullanır). */
(function(){
  var ANAHTAR='kigu-kl-v1';
  /* k: anahtar, ad, acil: acil durum işyeri türü, kol: RD iş kolu sırası (rdsoru KOL), kl: kontrol listesi anahtarı */
  var LISTE=[
    {k:'mag',ad:'Mağaza',acil:'Mağaza',kol:0,kl:'mag'},
    {k:'ofis',ad:'Ofis',acil:'Ofis',kol:1,kl:'ofis'},
    {k:'depo',ad:'Depo ve lojistik',acil:'Mağaza',kol:2,kl:'depo'},
    {k:'yem',ad:'Yemekhane / toplu yemek',acil:'Yemekhane / mutfak',kol:null,kl:'yem'},
    {k:'okul',ad:'Okul / eğitim kurumu',acil:'Okul / eğitim kurumu',kol:4,kl:'okul'},
    {k:'uretim',ad:'Üretim ve atölye (az tehlikeli)',acil:'Mağaza',kol:3,kl:'uretim'},
    {k:'servis',ad:'Servis ve araç garajı',acil:'Servis ve araç garajı',kol:null,kl:'servis'}
  ];
  var OKUL=/okul|kolej|kreş|kres|anaokul|dershane|kurs\b|kursu|lise|akademi|eğitim kurum|egitim kurum|üniversite|universite/i;
  function bul(k){ for(var i=0;i<LISTE.length;i++) if(LISTE[i].k===k) return LISTE[i]; return null; }
  /* Firmanın sektörü: elle seçilmişse o; seçilmediyse addan tahmin; bulunamazsa boş */
  function anahtar(F,ad){
    if(!F) return '';
    if(F.sektor&&bul(F.sektor)) return F.sektor;
    if(F.sektor==='g') return '';
    var a=ad||F.name||''; if(OKUL.test(a)) return 'okul';
    try{ if(window.FirmaLogo&&window.FirmaLogo.sektor(a)==='yem') return 'yem'; }catch(e){}
    return '';
  }
  function tur(F,ad){ return bul(anahtar(F,ad)); }
  /* Firma adından (tatbikat gibi yerlerde yalnız ad var) sektörü bul */
  function adaGore(ad){
    try{ var V=window.UI&&window.UI.veri&&window.UI.veri(); if(V&&V.firmalar){ var s=String(ad||'').trim().toLocaleLowerCase('tr'); for(var i=0;i<V.firmalar.length;i++){ var F=V.firmalar[i]; if(F.sektor&&bul(F.sektor)&&(String(window.UI.firmaAd(F)).toLocaleLowerCase('tr')===s||String(F.name||'').toLocaleLowerCase('tr')===s)) return F.sektor; } } }catch(e){}
    return '';
  }
  function yaz(fid,k){ window.Kayit.firmaSektor(fid,k||''); }

  function oku(){ try{ var o=JSON.parse(localStorage.getItem(ANAHTAR)||'{}'); return o&&typeof o==='object'?o:{}; }catch(e){ return {}; } }
  function kaydet(o){ try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); if(window.Esitle&&window.Esitle.degisti) window.Esitle.degisti(); }catch(e){} }

  /* Tehlike sınıfı uyarısı: belge sınıfı C ise yalnız az tehlikeli işyerleri değerlendirilir */
  function sinifUyari(UI,fid,sube,kap,sinif){
    try{
      var t=sinif||''; if(!t){ var V=UI.veri(), r=(V.lk&&V.lk.byUnit[fid+'|'+(sube||'')])||[]; t=(r[0]&&r[0].tehlike)||''; }
      if(!/tehlikeli/i.test(t)||/^\s*az/i.test(t)) return;
      var d=document.createElement('p'); d.className='bilgi'; d.setAttribute('role','alert');
      d.textContent='Uyarı: bu işyerinin tehlike sınıfı "'+t+'". C sınıfı belge yalnız az tehlikeli işyerleri için yeterlidir; risk değerlendirmesi, eğitim ve evrak kararlarını ilgili belgeye sahip uzmana bırakın.';
      kap.appendChild(d);
    }catch(e){}
  }
  function sinifOnay(s){ if(!/tehlikeli/i.test(s||'')||/^\s*az/i.test(s||'')) return true; return confirm('Bu işyerinin tehlike sınıfı "'+s+'". C sınıfı belge yalnız az tehlikeli işyerleri için yeterlidir. Belgeyi yine de çıkarmak istiyor musunuz? Çıkan belgeyi ilgili belgeye sahip uzmanın değerlendirip imzalaması gerekir.'); }
  function sayfa(UI,fid,sube){
    var E=UI.E, ana=document.getElementById('ana'), F=fid?UI.firma(fid):null, V=window.KONTROLLISTE||{};
    if(!F){ location.replace('#evrak'); return; }
    var enc=encodeURIComponent, yer=fid+'|'+(sube||''), ad=UI.firmaAd(F)+(sube?' · '+sube:'');
    UI.sayfa('Kontrol listesi','İşyerinde gezerken işaretleyin. Liste firmanın sektörüne göre gelir: '+ad+'.',[['Şube evrakları','#evrak/'+enc(fid)+'/'+enc(sube||'~')]]);
    var T=tur(F), yazilabilir=false; try{ yazilabilir=window.Kayit.onayli(); }catch(e){}
    sinifUyari(UI,fid,sube,ana);
    var secKap=E('div','form'); ana.appendChild(secKap);
    var l=E('label'); l.appendChild(E('span',null,'Firmanın sektörü')); var s=document.createElement('select');
    var o0=E('option',null,'Seçilmedi (yalnız ortak liste)'); o0.value=''; s.appendChild(o0);
    LISTE.forEach(function(t){ var op=E('option',null,t.ad); op.value=t.k; if(T&&T.k===t.k) op.selected=true; s.appendChild(op); });
    l.appendChild(s); secKap.appendChild(l);
    if(!(F.sektor&&bul(F.sektor))&&T) secKap.appendChild(E('p','not','Sektör firma adından tahmin edildi. Doğru değilse değiştirin.'));
    s.addEventListener('change',function(){ try{ yaz(fid,s.value); F.sektor=s.value||undefined; UI.ciz(); }catch(e){ alert(e.message||e); s.value=T?T.k:''; } });
    if(!yazilabilir) secKap.appendChild(E('p','not','Sektör değiştirmek için önce kayıt onayı gerekir.'));

    var gruplar=[]; (V.ortak||[]).forEach(function(g){ gruplar.push(['ortak',g]); }); if(T&&V[T.kl]) V[T.kl].forEach(function(g){ gruplar.push([T.kl,g]); });
    var st=oku(); st[yer]=st[yer]||{};
    var top=E('p','not',''); ana.appendChild(top);
    function say(){ var n=0,t=0; gruplar.forEach(function(g,gi){ g[1][1].forEach(function(m,i){ t++; if(st[yer][g[0]+'|'+gi+'|'+i]) n++; }); }); top.textContent='İşaretlenen: '+n+' / '+t; }
    var ilk={'ortak':true}; ana.appendChild(E('h2',null,'Ortak liste'));
    var ustSektor=false;
    gruplar.forEach(function(g,gi){
      if(g[0]!=='ortak'&&!ustSektor){ ustSektor=true; ana.appendChild(E('h2',null,T.ad)); }
      var d=E('details','depo-grup'); d.open=(gi===0||g[0]!=='ortak'&&gruplar[gi-1][0]==='ortak'); d.appendChild(E('summary',null,g[1][0]));
      g[1][1].forEach(function(m,i){
        var k=g[0]+'|'+gi+'|'+i, lb=E('label','secim'), c=document.createElement('input'); c.type='checkbox'; c.checked=!!st[yer][k];
        c.addEventListener('change',function(){ if(c.checked) st[yer][k]=1; else delete st[yer][k]; kaydet(st); say(); });
        lb.appendChild(c); lb.appendChild(E('span',null,' '+m)); d.appendChild(lb);
      });
      ana.appendChild(d);
    });
    if(!T) ana.appendChild(E('p','bilgi','Sektör seçildiğinde o iş koluna özel maddeler de gelir.'));
    say();
    var isl=E('div','islemler alt'); ana.appendChild(isl);
    var b=E('button','dugme ana','Yazdır (boş form)'); b.type='button'; isl.appendChild(b);
    var b2=E('button','dugme','İşaretleri temizle'); b2.type='button'; isl.appendChild(b2);
    var b3=E('button','dugme','İşaretlenmeyenleri ziyaret formuna ekle'); b3.type='button'; isl.appendChild(b3);
    var dur=E('p','not',''); dur.setAttribute('role','status'); ana.appendChild(dur);
    b3.addEventListener('click',function(){
      var bos=[]; gruplar.forEach(function(g,gi){ g[1][1].forEach(function(m,i){ if(!st[yer][g[0]+'|'+gi+'|'+i]) bos.push(m); }); });
      if(!bos.length){ dur.textContent='İşaretlenmeyen madde yok.'; return; }
      try{ var r=window.Ziyaret.eksikEkle(fid,sube||'',bos); if(r.yok){ dur.textContent='Bu şube için açık ziyaret yok. Önce Ziyaret formundan yeni ziyaret başlatın.'; return; } dur.textContent=r.say+' madde ziyaret formuna eksik olarak eklendi.'+(r.say<bos.length?' ('+(bos.length-r.say)+' tanesi zaten ekliydi.)':''); }catch(e){ dur.textContent=e.message||String(e); }
    });
    b2.addEventListener('click',function(){ if(!confirm('Bu işyeri için tüm işaretler temizlensin mi?')) return; st[yer]={}; kaydet(st); UI.ciz(); });
    b.addEventListener('click',function(){
      var w=window.open('','_blank'); if(!w){ alert('Açılır pencere engellendi.'); return; }
      function h(x){ return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
      var s2='<!doctype html><meta charset=utf-8><title>Kontrol listesi</title><style>body{font-family:Arial;font-size:12px;margin:14mm}h1{font-size:18px}h2{font-size:14px;margin:14px 0 4px}h3{font-size:12px;margin:10px 0 3px}table{border-collapse:collapse;width:100%}td{border:1px solid #444;padding:4px;vertical-align:top}.k{width:24px;text-align:center}.n{width:30%}@page{size:A4}</style><h1>İSG kontrol listesi'+(T?' — '+h(T.ad):'')+'</h1><p>Firma / işyeri: <b>'+h(ad)+'</b> &nbsp; Tarih: ............... &nbsp; Kontrol eden: ...............................</p>';
      var son='';
      gruplar.forEach(function(g,gi){
        var bas=g[0]==='ortak'?'Ortak liste':T.ad; if(bas!==son){ son=bas; s2+='<h2>'+h(bas)+'</h2>'; }
        s2+='<h3>'+h(g[1][0])+'</h3><table>'; g[1][1].forEach(function(m){ s2+='<tr><td class=k>☐</td><td>'+h(m)+'</td><td class=n></td></tr>'; }); s2+='</table>';
      });
      s2+='<h2>Eksikler ve sorumlular</h2><table>'; for(var i=0;i<6;i++) s2+='<tr><td style="height:26px"></td><td style="width:22%"></td><td style="width:16%"></td></tr>'; s2+='</table><p>Sütunlar: eksik madde · sorumlu · tamamlama tarihi. Kontrol eden imza: ................... İşveren vekili imza: ...................</p><script>setTimeout(function(){print()},300)<\/script>';
      w.document.write(s2); w.document.close();
    });
  }
  window.Sektor={LISTE:LISTE,bul:bul,anahtar:anahtar,tur:tur,adaGore:adaGore,uyari:sinifUyari,sinifOnay:sinifOnay,yaz:yaz,sayfa:sayfa};
})();
