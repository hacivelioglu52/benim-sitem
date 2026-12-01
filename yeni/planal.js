/* Teksen aylık planını alma. YALNIZ teksen-takip "meta" tablosuna plan kayıtlarını yazar: 'plan:<gün>', 'plannames', 'planay:<ay>'.
   Firma, personel, hizmet, uygunsuzluk ve belge kayıtlarına yazmaz. Eski uygulama 'planay:' kaydını okumaz.
   Akkurtlar satırları eski uygulamadaki gibi listeyle birlikte saklanır; yeni uygulama göstermez (program.js).
   "KOPYA" arasındaki okuma kuralı eski index.html'den (plJson, plParse) harfi harfine alınmıştır; eskide değişirse burada da değişmeli. */
window.PlanAl=(function(){
  var AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  var ADLAR=['firms','hizmet','uyg','docs','meta'], ANAHTAR={firms:'sicil',hizmet:'id',uyg:'id',docs:'sicil',meta:'k'};
  function ayAd(ym){ return (AY[+ym.slice(5)-1]||ym.slice(5))+' '+ym.slice(0,4); }
  function nSic(s){ return String(s==null?'':s).replace(/\s+/g,''); }
    /* ---- KOPYA başı ---- */
    function plJson(text,re){ var m=re.exec(text); if(!m) return null; var i=m.index+m[0].length, o=text.charAt(i), c=o==='{'?'}':(o==='['?']':''); if(!c) return null; var d=0, ins=false, esc=false; for(var j=i;j<text.length;j++){ var ch=text.charAt(j); if(ins){ if(esc) esc=false; else if(ch==='\\') esc=true; else if(ch==='"') ins=false; continue; } if(ch==='"') ins=true; else if(ch===o) d++; else if(ch===c){ d--; if(!d){ try{ return JSON.parse(text.slice(i,j+1)); }catch(e){ return null; } } } } return null; }
    function plParse(text){
      text=String(text||''); if(!text.trim()) throw new Error('Metin boş. Aylık Plan Formu sayfasının kaynağını yapıştırın.');
      var cd=plJson(text,/\bcalendarData\s*:\s*/);
      if(!cd||Array.isArray(cd)) throw new Error('Bu, Aylık Plan Formu sayfasının kaynağına benzemiyor (calendarData bulunamadı). Sayfada Ctrl+U ile kaynağı açıp tümünü kopyalayın.');
      var ad=plJson(text,/\ballDays\s*:\s*/), cc=plJson(text,/\bcalendarCompany\s*:\s*/)||{}, co=plJson(text,/\bcompanies\s*:\s*/)||[];
      var dates=(Array.isArray(ad)&&ad.length)?ad.map(function(x){ return x.date; }):Object.keys(cd);
      dates=dates.filter(function(d){ return /^\d{4}-\d{2}-\d{2}$/.test(d); });
      var days={}, names={}, nrow=0;
      dates.forEach(function(d){ var v=cd[d], l=[]; if(Array.isArray(v)) l=v.slice(); else if(v&&typeof v==='object') l=Object.keys(v).sort(function(a,b){ return a-b; }).map(function(k){ return v[k]; });
        l=l.map(nSic).filter(Boolean); days[d]=l; nrow+=l.length; });
      Object.keys(cc).forEach(function(k){ names[nSic(k)]={ad:String(cc[k]||'').trim(),adres:''}; });
      co.forEach(function(c){ if(c&&c.sgksicil) names[nSic(c.sgksicil)]={ad:String(c.firmaadi||'').trim(),adres:String(c.adres||'').trim()}; });
      var mm=/\bselectedMonth\s*:\s*(\d+)/.exec(text), yy=/\bselectedYear\s*:\s*(\d+)/.exec(text);
      return {days:days,names:names,nrow:nrow,ay:mm?+mm[1]:0,yil:yy?+yy[1]:0};
    }
    /* ---- KOPYA sonu ---- */

  /* ---- Ay durumu ----
     'tam': o ayın kendi sayfası alınmış; ya da (ay bilgisi olmayan eski planda) ilk 6 ve son 6 gün dışında da planlı gün var.
     'yarim': yalnız komşu ayın sayfasından gelmiş gibi duran birkaç gün. '': planlı yer yok.
     gunler: {gün:[sicil]}, aylar: {ay:true} (kendi sayfası alınanlar) */
  function ayDurum(gunler,aylar,ym){
    var son=new Date(Date.UTC(+ym.slice(0,4),+ym.slice(5),0)).getUTCDate();
    var dolu=Object.keys(gunler).filter(function(d){ return d.indexOf(ym+'-')===0&&(gunler[d]||[]).length; }).map(function(d){ return +d.slice(8); });
    if(!dolu.length) return '';
    if(aylar[ym]) return 'tam';
    /* iki komşu sayfa ayın hem başını hem sonunu doldurabilir: her gün bu iki uçtan birindeyse yine yarımdır */
    return dolu.every(function(g){ return g<=6||g>son-6; })?'yarim':'tam';
  }

  function meta(metas){
    var o={gunler:{},adlar:{},aylar:{}};
    (metas||[]).forEach(function(m){ if(!m||!m.k) return; var k=String(m.k);
      if(k.indexOf('plan:')===0) o.gunler[m.date]=m.sicil||[]; else if(k==='plannames') o.adlar=m.n||{}; else if(k.indexOf('planay:')===0) o.aylar[m.ay]=true; });
    return o;
  }

  /* Metni okur ve sayfanın hangi aya ait olduğunu denetler. Emin olunamazsa hata verir. */
  function coz(text){
    var P=plParse(text);
    if(!(P.ay>=1&&P.ay<=12&&P.yil>=2000&&P.yil<=2100)) throw new Error('Sayfada planın hangi aya ait olduğu bilgisi bulunamadı. Hiçbir şey kaydedilmedi.');
    P.ym=P.yil+'-'+('0'+P.ay).slice(-2);
    var say={}; Object.keys(P.days).forEach(function(d){ var m=d.slice(0,7); say[m]=(say[m]||0)+1; });
    if(!say[P.ym]||Object.keys(say).some(function(m){ return m!==P.ym&&say[m]>=say[P.ym]; })) throw new Error('Sayfadaki günler, sayfada yazan ayla ('+ayAd(P.ym)+') uyuşmuyor. Hiçbir şey kaydedilmedi.');
    if(!Object.keys(P.days).some(function(d){ return d.indexOf(P.ym+'-')===0&&P.days[d].length; })) throw new Error('Bu sayfada '+ayAd(P.ym)+' için planlı yer yok. Plan Teksen’de henüz hazırlanmamış olabilir. Hiçbir şey kaydedilmedi.');
    return P;
  }

  /* Saf hesap: yazılacak kayıtlar ve özet */
  function hesapla(P,metas,t){
    var E=meta(metas), yaz=[], yeni={}, ozet={ym:P.ym,gun:0,satir:0,degisen:0,komsu:{}};
    Object.keys(E.gunler).forEach(function(d){ yeni[d]=E.gunler[d]; });
    function koy(d,l){ yeni[d]=l; yaz.push({k:'plan:'+d,date:d,sicil:l,t:t}); }
    function fark(d,l){ return d in E.gunler&&E.gunler[d].length&&E.gunler[d].slice().sort().join('|')!==l.slice().sort().join('|'); }
    /* Sayfanın kendi ayı bütünüyle yenilenir: sayfada olmayan eski günler boşaltılır */
    var kendi={};
    Object.keys(E.gunler).forEach(function(d){ if(d.indexOf(P.ym+'-')===0) kendi[d]=[]; });
    Object.keys(P.days).forEach(function(d){ if(d.indexOf(P.ym+'-')===0) kendi[d]=P.days[d]; });
    Object.keys(kendi).sort().forEach(function(d){ var l=kendi[d]; if(fark(d,l)) ozet.degisen++; if(l.length){ ozet.gun++; ozet.satir+=l.length; } koy(d,l); });
    /* Komşu ayın günleri: o ayın planı tam ise dokunulmaz */
    Object.keys(P.days).sort().forEach(function(d){
      var m=d.slice(0,7); if(m===P.ym) return;
      var l=P.days[d]; if(!l.length&&!(d in E.gunler)) return;
      var k=ozet.komsu[m]||(ozet.komsu[m]={korunan:ayDurum(E.gunler,E.aylar,m)==='tam',gun:0,satir:0});
      if(l.length){ k.gun++; k.satir+=l.length; }
      if(!k.korunan) koy(d,l);
    });
    var adlar={}; Object.keys(E.adlar).forEach(function(k){ adlar[k]=E.adlar[k]; }); Object.keys(P.names).forEach(function(k){ adlar[k]=P.names[k]; });
    yaz.push({k:'plannames',n:adlar,t:t});
    yaz.push({k:'planay:'+P.ym,ay:P.ym,t:t});
    var aylar={}; Object.keys(E.aylar).forEach(function(m){ aylar[m]=true; }); aylar[P.ym]=true;
    ozet.onceden=ayDurum(E.gunler,E.aylar,P.ym);
    Object.keys(ozet.komsu).forEach(function(m){ ozet.komsu[m].sonuc=ayDurum(yeni,aylar,m); });
    return {yaz:yaz,ozet:ozet};
  }

  /* Okuma ve yazma aynı işlemde: ya tamamı yazılır ya hiçbiri. Veri deposu yoksa Teksen alımındaki yapıyla kurulur. */
  function kaydet(P){
    return new Promise(function(ok,no){
      var r=indexedDB.open('teksen-takip',1);
      r.onupgradeneeded=function(){ ADLAR.forEach(function(n){ if(!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n,{keyPath:ANAHTAR[n]}); }); };
      r.onerror=function(){ no(r.error); };
      r.onsuccess=function(){
        var db=r.result, tx, hata=null, sonuc=null; db.onversionchange=function(){ db.close(); };
        try{
          tx=db.transaction(ADLAR,'readwrite');
          /* istekler sırayla sonuçlanır: sayım, meta okunmadan önce hazır olur */
          var say=tx.objectStore('firms').count(), s=tx.objectStore('meta'), q=s.getAll();
          q.onsuccess=function(){ try{ if(!say.result) throw new Error(TEKSEN_ONCE); var H=hesapla(P,q.result||[],Date.now()); H.yaz.forEach(function(x){ s.put(x); }); sonuc=H.ozet; }catch(e){ hata=e; tx.abort(); } };
          tx.oncomplete=function(){ db.close(); ok(sonuc); };
          tx.onabort=function(){ db.close(); no(hata||tx.error||new Error('Kayıt iptal edildi')); };
        }catch(e){ try{ tx.abort(); }catch(x){} db.close(); no(e); }
      };
    });
  }

  /* Teksen kaydı olmayan cihazda yedek planı içermez; bu yüzden plan o durumda kaydedilmez */
  var TEKSEN_ONCE='Önce Teksen verisini alın (veya eşitlemeyle gelmesini bekleyin), sonra planı alın.';

  /* ---- Pencere ---- */
  function pencere(UI){
    var E=UI.E, V=UI.veri(), kutu=UI.pencere('Teksen aylık planını al');
    if(!V.data.f.length){ kutu.appendChild(E('p','bilgi uyari',TEKSEN_ONCE)); return; }
    kutu.appendChild(E('p',null,'Bilgisayarda Teksen’de “Aylık Plan Formu” sayfasını açın, Ctrl+U ile sayfa kaynağını açıp tümünü kopyalayın ve aşağıya yapıştırın. Siz onaylamadan hiçbir şey kaydedilmez.'));
    var ta=E('textarea','plan-metin'); ta.rows=6; ta.setAttribute('aria-label','Aylık Plan Formu sayfa kaynağı'); ta.placeholder='Aylık Plan Formu sayfa kaynağı'; kutu.appendChild(ta);
    var b=E('button','dugme ana','Özeti göster'); b.type='button'; kutu.appendChild(b);
    var alan=E('div'); alan.setAttribute('aria-live','polite'); kutu.appendChild(alan);
    ta.addEventListener('input',function(){ alan.textContent=''; });
    b.addEventListener('click',function(){
      alan.textContent='';
      var P, O; try{ P=coz(ta.value); O=hesapla(P,V.data.meta,0).ozet; }catch(e){ alan.appendChild(E('p','durum hata',e&&e.message||String(e))); return; }
      alan.appendChild(E('h3',null,ayAd(O.ym)+' sayfası'));
      alan.appendChild(E('p',null,ayAd(O.ym)+': '+O.gun+' günde '+O.satir+' plan satırı.'));
      if(O.onceden) alan.appendChild(E('p',O.degisen?'dikkat':'not',O.degisen?'Bu ayın kayıtlı planında '+O.degisen+' gün değişecek. Ayın tamamı bu sayfadakiyle yenilenecek.':'Bu ayın kayıtlı günlerinde değişiklik yok.'));
      Object.keys(O.komsu).sort().forEach(function(m){ var k=O.komsu[m]; if(!k.gun&&k.korunan) return;
        alan.appendChild(E('p','not','Sayfadaki '+ayAd(m)+' günleri ('+k.gun+' gün, '+k.satir+' satır): '+(k.korunan?'kaydedilmeyecek; o ayın kayıtlı planı korunacak.':k.sonuc==='tam'?'kaydedilecek.':k.sonuc==='yarim'?'kaydedilecek; '+ayAd(m)+' “yarım” sayılacak.':'güncellenecek.'))); });
      var rec={}; V.data.f.forEach(function(r){ rec[nSic(r.sicil)]=1; });
      var yok=0; Object.keys(P.days).forEach(function(d){ if(d.indexOf(O.ym+'-')===0) P.days[d].forEach(function(s){ if(!rec[s]) yok++; }); });
      if(yok) alan.appendChild(E('p','not',yok+' plan satırının SGK sicil numarası kayıtlı Teksen verisinde yok.'));
      alan.appendChild(E('p','not','Satır sayısı Teksen’deki bütün plan satırlarıdır; Akkurtlar satırları saklanır ama bu uygulamada gösterilmez. Sayılar Teksen’dekiyle uyuşmuyorsa kaydetmeyin.'));
      var durum=E('p','durum'); durum.setAttribute('role','status');
      var kay=E('button','dugme ana','2) Planı kaydet'); kay.type='button';
      kay.disabled=true;
      var yd=E('button','dugme ana','1) Önce yedeği indir'); yd.type='button'; alan.appendChild(yd);
      yd.addEventListener('click',function(){ yd.disabled=true; durum.className='durum'; durum.textContent='Yedek hazırlanıyor…';
        window.Yedek.indir().then(function(r){ durum.textContent='İndirme başlatıldı: '+r.ad+'. Dosyanın indiğini kontrol edin.'; kay.disabled=false; },function(e){ durum.className='durum hata'; durum.textContent=e&&e.message||String(e); }).then(function(){ yd.disabled=false; }); });
      alan.appendChild(kay); alan.appendChild(durum);
      kay.addEventListener('click',function(){
        kay.disabled=true; ta.disabled=true; b.disabled=true; durum.className='durum'; durum.textContent='Kaydediliyor…';
        kaydet(P).then(function(S){
          ta.value=''; window.Esitle.degisti();
          alan.textContent=''; alan.appendChild(E('p','durum',ayAd(S.ym)+' planı kaydedildi: '+S.gun+' gün, '+S.satir+' satır.'));
          var t=E('button','dugme ana','Tamam'); t.type='button'; t.addEventListener('click',function(){ UI.kapat(); UI.yenile(); }); alan.appendChild(t);
          UI.yenileSonra();
        },function(e){ kay.disabled=false; ta.disabled=false; b.disabled=false; durum.className='durum hata'; durum.textContent='Kaydedilemedi: '+(e&&e.message||e); });
      });
    });
  }
  return {ayAd:ayAd,coz:coz,hesapla:hesapla,kaydet:kaydet,ayDurum:ayDurum,meta:meta,pencere:pencere,parse:plParse};
})();
