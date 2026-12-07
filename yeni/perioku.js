/* Periyodik kontrol raporu okuma kuralları (yazısı seçilebilen PDF). Yalnız tanınan laboratuvar biçimi okunur; emin olunmayan alan boş bırakılır.
   Kişi adı, T.C. no, imza ve ölçüm tabloları alınmaz; yalnız aşağıdaki alanlar döner. */
(function(kok){
  var TUR={elektrik:'Elektrik iç tesisat',toprak:'Topraklama tesisatı',korunma:'Yangından korunma (yangın söndürme tesisatı)',algilama:'Yangın algılama ve uyarı',tup:'Yangın söndürme tüpleri',hava:'Havalandırma tesisatı',merdiven:'Yürüyen merdiven / bant',paratoner:'Paratoner tesisatı',termo:'Termografik muayene',ups:'UPS ve akü',diger:'Jeneratör / başka ekipman',asansor:'Asansör',hijyen:'İş hijyeni ölçüm raporu'};
  /* sıra önemli: başlıkta ilk eşleşen alınır */
  var BASLIK=[['termo',/TERMOGRAFİK/],['ups',/\bUPS\b/],['diger',/JENERATÖR/],['merdiven',/YÜRÜYEN (MERDİVEN|BAND|BANT|YOL)/],['tup',/TÜPLERİ|PORTATİF YANGIN/],['algilama',/YANGIN ALGILAMA/],['korunma',/YANGINDAN KORUNMA/],['toprak',/TOPRAKLAMA TESİSATI/],['elektrik',/ELEKTRİK İÇ TESİSAT/],['hava',/HAVALANDIRMA/],['paratoner',/PARATONER|YILDIRIMDAN KORUNMA/],['asansor',/ASANSÖR/]];
  var OLCUM=[['Aydınlatma',/AYDINLATMA ÖLÇÜM/],['Termal konfor',/TERMAL KONFOR ÖLÇÜM/],['Gürültü',/GÜRÜLTÜ ÖLÇÜM/],['Toz',/TOZ (KONSANTRASYON|ÖLÇÜM|MARUZİYET)/]];
  function buyuk(s){ return String(s).replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase().replace(/\s+/g,' '); }
  /* PDF parçalarından satır kurar: aralık küçükse bitişik yazılır */
  function satirlar(items){
    var it=items.filter(function(i){ return i.str&&i.str.trim(); }).map(function(i){ return {x:i.transform[4],y:i.transform[5],w:i.width,h:Math.abs(i.transform[3])||i.height||8,s:i.str}; });
    it.sort(function(a,b){ return b.y-a.y||a.x-b.x; });
    var L=[]; it.forEach(function(i){ var l=L[L.length-1]; if(!l||Math.abs(l.y-i.y)>3) L.push(l={y:i.y,a:[]}); l.a.push(i); });
    return L.map(function(l){ var s='', son=null; l.a.sort(function(a,b){ return a.x-b.x; }).forEach(function(i){ if(son!==null&&i.x-son>i.h*0.18) s+=' '; s+=i.s; son=i.x+i.w; });
      return s.replace(/\u019F/g,'ti').replace(/[\u0000-\u001F]/g,'ti').replace(/\s+/g,' ').trim(); }).filter(Boolean);
  }
  function tarihDuzelt(s){ return s.replace(/(^|[^\d])(\d) ?(\d) ?\. ?(\d) ?(\d) ?\. ?(2 ?0 ?\d ?\d)/g,function(m,o,a,b,c,d,y){ return o+a+b+'.'+c+d+'.'+y.replace(/ /g,''); }); }
  function tarihler(s){ return (s.match(/\b\d\d\.\d\d\.20\d\d\b/g)||[]); }
  function iso(t){ return t?t.slice(6)+'-'+t.slice(3,5)+'-'+t.slice(0,2):''; }
  function sgkBul(t){ var m=/S[Gg][Kk] S[İi]C[İi]L(?: NO)?\D{0,40}?(\d{21,26})(?!\d)/i.exec(t); if(!m) m=/S[Gg][Kk] S[İi]C[İi]L[^\n]*?\n?\D{0,80}?(\d{21,26})(?!\d)/i.exec(t); return m?m[1]:''; }

  /* İş hijyeni raporu: yalnız sayısal sonuçlar alınır (kişi adı ve T.C. alınmaz) */
  function sy(s){ return parseFloat(String(s).replace(',','.')); }
  function hijyenDeger(tum){
    var t=String(tum).replace(/\s+/g,' '), d={}, m, l;
    var a=t.lastIndexOf('7.2. Aydınlatma Ölçümü Sonuçları'), b=t.lastIndexOf('7.3. Termal Konfor Ölçümü Sonuçları');
    if(a>=0&&b>a){ var re=/(\d{2,5}) ?± ?(\d{1,4}) (\d{2,4})(?= |$)/g; l=[]; var z=t.slice(a,b); while((m=re.exec(z))) l.push({v:+m[1],ref:+m[3]}); if(l.length) d.aydinlatma=l; }
    var c=t.lastIndexOf('Tablo 6. PMV-PPD Ölçüm Sonuçları');
    if(c>=0){ var e=t.indexOf('8. KİMYASAL',c); var z2=e>c?t.slice(c,e):t.slice(c,c+1500), re2=/Ölçüm \d+ [\d,]+ [\d,]+ [\d,]+ [\d,]+ (-?[\d,]+) ([\d,]+)/g; l=[]; while((m=re2.exec(z2))) l.push({pmv:sy(m[1]),ppd:sy(m[2])}); if(l.length) d.termal=l; }
    var g=t.lastIndexOf('Tablo 3.');
    if(g>=0){ var z3=t.slice(g,g+2500), re3=/(\d{2,3},\d) ?±/g, rp=/\d{2,3},\d (\d{2,3},\d) (\d{2,3},\d) (\d{2},\d) \d{2},\d/g; l=[]; var pk=[], q, yak; while((m=rp.exec(z3))) pk.push(sy(m[2])); while((m=re3.exec(z3))){ yak=z3.slice(m.index+m[0].length,m.index+m[0].length+300); q=/^ ?(\d{1,2},\d)/.exec(yak)||/(\d{1,2},\d) dB(?!\()/.exec(yak); l.push({seviye:sy(m[1]),bel:q?sy(q[1]):0,ppeak:pk[l.length]}); } if(l.length) d.gurultu=l; }
    var k=t.lastIndexOf('Tablo 7.');
    if(k>=0){ var z4=t.slice(k,k+2500), e4=z4.indexOf('SINIR DEĞER REFERANS'); if(e4>0) z4=z4.slice(0,e4); var re4=/<LOD|(\d+,\d+) ?± ?\d+,\d+/g; l=[]; while((m=re4.exec(z4))) l.push(m[1]?sy(m[1]):0); if(l.length) d.toz={deger:l,lod:/<LOD/.test(z4)}; }
    return d;
  }

  /* sayfalar: her sayfa için satır dizisi */
  function coz(sayfalar){
    var r={tur:'',no:'',tarih:'',sonraki:'',sicil:'',sonuc:'',kusur:'',olcum:[]};
    if(!sayfalar.length||sayfalar.join('').length<80) return r;
    var ilk=sayfalar[0].map(tarihDuzelt), tum=sayfalar.map(function(p){ return p.map(tarihDuzelt).join('\n'); }).join('\n');
    var ustu=buyuk(ilk.slice(0,8).join(' '));
    if(/İŞ HİJYENİ/.test(ustu)&&/ÖLÇÜM, TEST VE ANALİZ RAPORU|ÖLÇÜM TEST VE ANALİZ RAPORU/.test(buyuk(ilk.join(' ')))){
      /* yalnız kapak ve içindekiler okunur; sonuç tablolarında kişi bilgisi bulunduğu için alınmaz */
      r.tur='hijyen'; var kapak=ilk.join('\n');
      var no=/(20\d\d) ?- ?H[İI]J ?- ?(\d+)/i.exec(kapak); if(no) r.no=no[1]+'-HIJ-'+no[2];
      var t=/(?:Ölçüm\/Test\/Numune Alma Tarihi|Deney ?Tarihi)\s*:?\s*(\d\d\.\d\d\.20\d\d)/i.exec(kapak); if(t) r.tarih=iso(t[1]);
      var icindekiler=buyuk((sayfalar.slice(1,5).filter(function(p){ return /İÇİNDEKİLER/.test(buyuk(p.join(' '))); })[0]||[]).join(' '));
      r.olcum=OLCUM.filter(function(o){ return o[1].test(icindekiler); }).map(function(o){ return o[0]; });
      r.sicil=sgkBul(sayfalar.slice(0,5).map(function(p){ return p.join('\n'); }).join('\n'));
      r.deger=hijyenDeger(tum);
      return r;
    }
    /* başlık: firma bilgilerinden önceki satırlar */
    var son=ilk.findIndex(function(s){ return /FİRMA BİLGİLERİ|GENEL BİLGİLER/.test(buyuk(s)); });
    var baslik=buyuk(ilk.slice(0,son>0?son:6).join(' '));
    if(!/RAPOR/.test(baslik)) return r;
    for(var i=0;i<BASLIK.length;i++) if(BASLIK[i][1].test(baslik)){ r.tur=BASLIK[i][0]; break; }
    var n=/RP ?- ?(\d\d) ?- ?(\d{3,7})/.exec(tum); if(n) r.no='RP-'+n[1]+'-'+n[2];
    r.sicil=sgkBul(ilk.join('\n'));
    /* tarihler: "Rapor Numarası" ile ekipman/metot bilgisi arasındaki bölge */
    var a=ilk.findIndex(function(s){ return /Rapor Numarası/i.test(s); });
    if(a>=0){
      var b=a+1; while(b<ilk.length&&b<a+9&&!/Metodu|Bulunduğu Yer|EKİPMAN BİLGİLERİ|ÖLÇÜM ALETLERİ/i.test(ilk[b])) b++;
      var T=tarihler(ilk.slice(a,b).join('\n'));
      if(T.length){ r.tarih=iso(T[0]); var s=T.map(iso).filter(function(x){ return x>r.tarih&&(new Date(x)-new Date(r.tarih))>80*864e5; }).sort(); if(s.length) r.sonraki=s[s.length-1]; }
    }
    /* sonuç: yalnız son "Sonuç" bölümündeki hüküm cümlesi; kalıp açıklamalardaki "uygun değildir" sayılmaz */
    var U=buyuk(tum), k=U.lastIndexOf('SONUÇ VE KANAAT'); if(k<0) k=U.lastIndexOf('SONUÇ VE ÖNERİ');
    if(k>=0){
      var bol=U.slice(k), bulunan={}, m, re=/KULLAN(?:IMI|ILMASI)(?: 1 ?(?:\(BİR\) )?YIL(?: \(12 AY\))? SÜRE(?:YLE| İLE))? ?[;:]? ?[“"”]? ?(UYGUN DEĞİLDİR|UYGUNDUR|UYGUN DEĞİL|UYGUN DUR)/g;
      while((m=re.exec(bol))) bulunan[/DEĞİL/.test(m[1])?'UD':'U']=1;
      if(/KULLANILMASINDA TEKNİK YÖNDEN SAKINCA YOKTUR/.test(bol)) bulunan.U=1;
      if(/KULLANILMASINDA TEKNİK YÖNDEN SAKINCA VARDIR|KULLANILMASI (TEKNİK YÖNDEN )?SAKINCALIDIR/.test(bol)) bulunan.UD=1;
      var l=Object.keys(bulunan); if(l.length===1) r.sonuc=l[0];
    }
    /* kusurlar: yalnız uygun değil raporlarda, son kusur bölümündeki numaralı veya yıldızlı satırlar */
    if(r.sonuc==='UD'){
      var S=tum.split('\n'), bitis=-1, bas=-1;
      S.forEach(function(s,i){ if(/SONUÇ VE KANAAT/.test(buyuk(s))) bitis=i; });
      for(var j=bitis-1;j>=0;j--) if(/KUSUR AÇIKLAMA/.test(buyuk(S[j]))){ bas=j; break; }
      if(bas>=0){
        var K=[], acik=false;
        S.slice(bas+1,bitis).forEach(function(s){
          if(/^(\(?\*{1,2}\)?|\d+(\.[0-9A-ZÇĞİÖŞÜ]+)+\.? )/.test(s)){ K.push(s.replace(/^\(?\*{1,2}\)? ?/,'')); acik=true; }
          else if(acik&&s===buyuk(s)&&s.length<120&&!/RAPOR|BİLGELAB|SAYFA|REV|^A:|^T:/.test(s)) K[K.length-1]+=' '+s;
          else acik=false;
        });
        r.kusur=K.join('\n');
      }
    }
    return r;
  }
  var api={coz:coz,satirlar:satirlar,TUR:TUR};
  if(typeof module!=='undefined'&&module.exports) module.exports=api; else kok.PeriOku=api;
})(typeof window!=='undefined'?window:this);
