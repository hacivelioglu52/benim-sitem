/* Koton yıl sonu değerlendirme raporu. Yalnız Koton'un kendi Excel formu doldurulur.
   Kaynaklar: "Teksen verisi al" ile gelen kayıtlar (yalnız okunur), cihazdan yüklenen periyodik kontrol tablosu ve dosyaları, ekranda elle girilenler.
   Yazılan kayıtlar: localStorage kigu-koton-v1 ve IndexedDB kigu-koton (boş şablon, eklenen dosyalar). Başka hiçbir kaydı yazmaz.
   Şablon ve dosyalar koda ya da depoya konmaz; kullanıcı cihazından seçer.
   Uygunsuzluk sayılarında Teksen'deki durum esas alınır (uygulamadaki elle kapatma işareti açık sayılır). */
window.Koton=(function(){
  var ANAHTAR='kigu-koton-v1', DB='kigu-koton', SEKME='Yıl Sonu Özeti';
  /* kimlik, ekrandaki ad, periyodik tablodaki sütun başlığında aranan söz */
  var KALEM=[['elektrik','Elektrik tesisatı (pano fonksiyon kontrolü)','PANOSU FONKSİYON'],['toprak','Topraklama tesisatı','TOPRAKLAMA'],['korunma','Yangın söndürme tesisatı (yangından korunma)','KORUNMA'],
    ['algilama','Yangın algılama ve uyarı sistemi','ALGILAMA'],['tup','Yangın söndürme cihazları (tüpler)','TÜPLER'],['hava','Havalandırma ve klima tesisatı','HAVALANDIRMA'],['merdiven','Yürüyen merdiven','MERDİVEN'],
    ['paratoner','Paratoner tesisatı','PARATONER'],['termo','Termografik muayene (formda “Diğer”)','TERMOGRAF'],['ups','UPS ve akü (formda “Diğer”)','UPS'],['diger','Başka ekipman (formda “Diğer”)',null],['asansor','Asansör','ASANSÖR']];
  var DURUM={U:'Uygun',UD:'Uygun değil',KD:'Kapsam dışı'};
  var OLCUM=['Aydınlatma ölçümü','Termal konfor ölçümü','Gürültü ölçümü','Toz ölçümü','İç ortam hava kalitesi ölçümü','Diğer ortam ölçümleri'];
  var BELGE=[['risk','Risk değerlendirmesi',['risk_analizi_dosya']],['adp','Acil durum eylem planı',['acil_durum_dosya']],['plan','Yıllık eğitim ve çalışma planları',['egitim_plani_dosya','calisma_plani_dosya']],['kroki','Acil durum tahliye krokisi',[]]];
  var SEC={sicil:'',yil:'2026',mod:'',secili:{}};
  /* periyodik kontrol raporları ve mağazaya eklenen dosyalar; sayfa açılırken okunur. null ise bilinmiyor demektir */
  var PR=null, EKLI=null;
  function raporOzeti(V,m){ var l=V.lk.byRec[m.sicil]; return PR&&l?window.Periyodik.ozet(PR,l.fid,l.sube||'',SEC.yil):null; }
  function raporMetni(R){ if(!R) return ''; var s=[]; KALEM.forEach(function(x){ var k=R.kalem[x[0]]; if(k) k.kusur.forEach(function(q){ if(q.metin) s.push(kisaAd(x)+(q.no?' ('+q.no+')':'')+': '+q.metin+'.'); }); }); if(R.onayli){ var yok=KALEM.filter(function(x){ return !R.kalem[x[0]]&&x[0]!=='diger'; }); if(yok.length) s.push('Rapor görülmedi: '+yok.map(kisaAd).join(', ')+'.'); } return s.join('\n'); }
  /* Ortam ölçümü: raporu olmayan türler için "rapor paylaşılmadı" */
  var OLCUM_ANAHTAR=['aydınlatma','termal','gürültü','toz','hava kalitesi'];
  function fm(x){ return String(x).replace('.',','); }
  function olcumKarar(R){
    var k=['','','',''], m=[]; if(!R||!R.onayli) return {k:k,metin:''};
    var d={}; (R.hijyen||[]).forEach(function(h){ if(h.deger) Object.keys(h.deger).forEach(function(x){ d[x]=(d[x]||[]).concat(x==='toz'?h.deger.toz.deger:h.deger[x]); }); });
    function ekle(i,ok,ad,ic,dis){ k[i]=ok?'U':'UD'; m.push(ad+' '+(ok?ic+' referans değerlerin içinde olduğu için uygundur işaretlenmiştir.':dis+' referans değerlerin dışında olduğu için uygun değildir işaretlenmiştir.')); }
    if(d.aydinlatma&&d.aydinlatma.length){ var alt=d.aydinlatma.filter(function(x){ return x.v<x.ref; }); ekle(0,!alt.length,'Aydınlatma:','('+d.aydinlatma.map(function(x){return x.v+'/'+x.ref;}).join(', ')+' lux, ölçülen/referans)','('+alt.map(function(x){return x.v+'/'+x.ref;}).join(', ')+' lux, ölçülen/referans)'); }
    if(d.termal&&d.termal.length){ var kt=d.termal.filter(function(x){ return Math.abs(x.pmv)>2; }); var tx='(PMV '+d.termal.map(function(x){return fm(x.pmv);}).join(' / ')+', PPD %'+d.termal.map(function(x){return fm(x.ppd);}).join(' / ')+'; rapordaki referansa göre PMV ±2 aralığında WBGT ölçümü gerekmez; TS EN ISO 7730 konfor aralığı ±0,5 bilgi olarak anılmıştır)'; ekle(1,!kt.length,'Termal konfor:',tx,tx); }
    if(d.gurultu&&d.gurultu.length){ var kg=d.gurultu.filter(function(x){ return x.seviye+(x.bel||0)>=80||(x.ppeak&&x.ppeak>=135); }); var gx='('+d.gurultu.map(function(x){return fm(x.seviye)+' ± '+fm(x.bel||0)+' dB(A)'+(x.ppeak?', Ppeak '+fm(x.ppeak)+' dB(C)':'');}).join('; ')+'; referans 80 dB(A), Ppeak 135 dB(C))'; ekle(2,!kg.length,'Gürültü:',gx,gx); }
    if(d.toz&&d.toz.length){ var kz=d.toz.filter(function(x){ return x>=5; }); var zx='('+d.toz.map(function(x){return x?fm(x)+' mg/m³':'<LOD';}).join(', ')+'; sınır değer 5 mg/m³)'; ekle(3,!kz.length,'Toz:',zx,zx); }
    return {k:k,metin:m.join(' ')};
  }
  function olcumMetni(R){
    if(!R||!R.onayli) return '';
    var ol=[]; (R.hijyen||[]).forEach(function(h){ (h.olcum||[]).forEach(function(x){ ol.push(String(x).toLocaleLowerCase('tr')); }); });
    var yok=[]; OLCUM_ANAHTAR.forEach(function(k,i){ if(!ol.some(function(x){ return x.indexOf(k)>=0; })) yok.push(OLCUM[i]); });
    var kr=olcumKarar(R).metin, y=yok.length?'Rapor görülmedi: '+yok.join(', ')+'.':'';
    return (kr+(kr&&y?' ':'')+y).trim();
  }

  /* ---- kayıt ---- */
  function nesne(x){ return !!x&&typeof x==='object'&&!Array.isArray(x); }
  function coz(ham){
    if(!ham) return {v:1,tablo:{},tabloT:0,tabloAd:'',yer:{}};
    var o; try{ o=JSON.parse(ham); }catch(e){ o=null; }
    if(!nesne(o)||!nesne(o.tablo)||!nesne(o.yer)||!Object.keys(o.yer).every(function(k){ return nesne(o.yer[k]); })) throw new Error('Koton raporu kayıtları okunamadı. Üzerine yazılmadı.');
    return o;
  }
  function oku(){ return coz(localStorage.getItem(ANAHTAR)); }
  function yazHepsi(o){ try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); } }
  /* Yedek geri yüklenirken silinmez: mağaza kaydında ve tabloda son değiştirilen kalır */
  function birlestir(mevcutRaw,gelenRaw){
    var a=coz(mevcutRaw), b=coz(gelenRaw);
    if((b.tabloT||0)>(a.tabloT||0)){ a.tablo=b.tablo; a.tabloT=b.tabloT; a.tabloAd=b.tabloAd; }
    Object.keys(b.yer).forEach(function(k){ if(!a.yer[k]||(b.yer[k].t||0)>(a.yer[k].t||0)) a.yer[k]=b.yer[k]; });
    return JSON.stringify(a);
  }

  /* ---- dosya deposu ---- */
  function dbAc(){ return new Promise(function(ok,no){ var r=indexedDB.open(DB,1); r.onupgradeneeded=function(){ if(!r.result.objectStoreNames.contains('dosya')) r.result.createObjectStore('dosya',{keyPath:'id'}); }; r.onsuccess=function(){ r.result.onversionchange=function(){ r.result.close(); }; ok(r.result); }; r.onerror=function(){ no(r.error); }; }); }
  function dbIs(mod,fn){ return dbAc().then(function(d){ return new Promise(function(ok,no){ var tx=d.transaction('dosya',mod), q=fn(tx.objectStore('dosya')); tx.oncomplete=function(){ d.close(); ok(q&&q.result); }; tx.onabort=tx.onerror=function(){ d.close(); no(tx.error||new Error('Dosya işlemi yapılamadı.')); }; }); }); }
  function dosyalar(){ return dbIs('readonly',function(s){ return s.getAll(); }); }
  function dosyaYaz(l){ return dbIs('readwrite',function(s){ l.forEach(function(x){ s.put(x); }); }); }
  function dosyaSil(id){ return dbIs('readwrite',function(s){ s.delete(id); }); }

  /* ---- yardımcılar ---- */
  function rakam(s){ return String(s==null?'':s).replace(/\D/g,''); }
  /* Raporlarda sicil no 26, tabloda 23 hane olabiliyor: en az 21 hanelik baş kısım aynıysa aynı yer sayılır */
  function ayniSicil(a,b){ a=rakam(a); b=rakam(b); if(!a||!b) return false; if(a===b) return true; var k=a.length<b.length?a:b, u=k===a?b:a; return k.length>=21&&u.indexOf(k)===0; }
  function tabloBul(o,sicil){ var k=Object.keys(o.tablo).filter(function(s){ return ayniSicil(s,sicil); }); return k.length===1?o.tablo[k[0]]:(k.indexOf(rakam(sicil))>=0?o.tablo[rakam(sicil)]:null); }
  function buyuk(s){ return String(s==null?'':s).replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase().replace(/\s+/g,' ').trim(); }
  function durumOku(s){ var t=buyuk(s); if(!t) return ''; if(/UYGUN DEĞİL|UYGUN DEGIL|UYGUNSUZ/.test(t)) return 'UD'; if(/KAPSAM/.test(t)) return 'KD'; if(t==='UYGUN') return 'U'; return '?'; }
  function trTarih(iso){ return iso?iso.slice(8,10)+'.'+iso.slice(5,7)+'.'+iso.slice(0,4):''; }

  /* ---- Excel okuma ---- */
  var NS='http://schemas.openxmlformats.org/spreadsheetml/2006/main', RNS='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  function xml(s){ var d=new DOMParser().parseFromString(s,'application/xml'); if(d.getElementsByTagName('parsererror').length) throw new Error('Excel dosyasının içi okunamadı.'); return d; }
  function liste(d,ad){ return Array.prototype.slice.call(d.getElementsByTagNameNS(NS,ad)); }
  function metin(el){ return liste(el,'t').filter(function(t){ return t.parentNode.localName!=='rPh'; }).map(function(t){ return t.textContent; }).join(''); }
  async function kitap(veri){
    var z; try{ z=await window.JSZip.loadAsync(veri); }catch(e){ throw new Error('Dosya açılamadı. .xlsx biçiminde bir Excel dosyası seçin.'); }
    async function ic(yol){ var f=z.file(yol); return f?f.async('string'):null; }
    var wbS=await ic('xl/workbook.xml'); if(!wbS) throw new Error('Bu bir .xlsx Excel dosyası değil.');
    var wb=xml(wbS), rel=xml(await ic('xl/_rels/workbook.xml.rels')), hedef={};
    Array.prototype.forEach.call(rel.getElementsByTagName('Relationship'),function(r){ var t=r.getAttribute('Target'); hedef[r.getAttribute('Id')]=t.charAt(0)==='/'?t.slice(1):'xl/'+t; });
    var ssS=await ic('xl/sharedStrings.xml'), sst=ssS?liste(xml(ssS),'si'):[];
    var sayfalar=liste(wb,'sheet').map(function(s,i){ return {ad:s.getAttribute('name'),sira:i,el:s,yol:hedef[s.getAttributeNS(RNS,'id')]}; });
    function deger(c){ var t=c.getAttribute('t'), v=liste(c,'v')[0]; if(t==='inlineStr') return metin(c); if(!v) return ''; if(t==='s') return sst[+v.textContent]?metin(sst[+v.textContent]):''; return v.textContent; }
    return {z:z,wb:wb,sst:sst,sayfalar:sayfalar,ic:ic,deger:deger};
  }
  /* Periyodik kontrol tablosu: "Sgk Sicil" başlığı bulunan her sayfa okunur */
  async function tabloOku(veri){
    var K=await kitap(veri), out={}, bulundu=false, uyari=[];
    for(var i=0;i<K.sayfalar.length;i++){
      var S=K.sayfalar[i], s=await K.ic(S.yol); if(!s) continue;
      var sutun=null;
      liste(xml(s),'row').forEach(function(row){
        var h={}; liste(row,'c').forEach(function(c){ var v=String(K.deger(c)).trim(); if(v) h[c.getAttribute('r').replace(/\d/g,'')]=v; });
        if(!sutun){
          var sk=Object.keys(h).filter(function(k){ return /SGK S[İI]C[İI]L/.test(buyuk(h[k])); })[0]; if(!sk) return;
          sutun={sgk:sk,kalem:{}};
          Object.keys(h).forEach(function(k){ var b=buyuk(h[k]);
            if(/YORUM/.test(b)){ sutun.yorum=k; return; }
            if(/UZMANI/.test(b)){ sutun.igu=k; return; }
            if(/MASRAF/.test(b)){ sutun.ad=k; return; }
            KALEM.forEach(function(x){ if(x[2]&&b.indexOf(x[2])>=0&&!sutun.kalem[x[0]]) sutun.kalem[x[0]]=k; });
          });
          bulundu=true; return;
        }
        var sic=rakam(h[sutun.sgk]); if(sic.length<15) return;
        var r={ad:h[sutun.ad]||'',igu:h[sutun.igu]||'',yorum:h[sutun.yorum]||'',d:{}};
        Object.keys(sutun.kalem).forEach(function(k){ var v=durumOku(h[sutun.kalem[k]]); if(v==='?') uyari.push((r.ad||sic)+': “'+h[sutun.kalem[k]]+'” anlaşılamadı, boş bırakıldı.'); else if(v) r.d[k]=v; });
        var dolu=r.yorum||Object.keys(r.d).length, e=out[sic];
        if(!e){ out[sic]=r; return; }
        if(!dolu) return;
        Object.keys(r.d).forEach(function(k){ if(e.d[k]&&e.d[k]!==r.d[k]){ uyari.push((r.ad||sic)+': tabloda iki farklı sonuç var ('+k+'), boş bırakıldı.'); e.d[k]=''; } else if(e.d[k]!=='') e.d[k]=r.d[k]; });
        if(r.yorum) e.yorum=r.yorum; if(r.igu) e.igu=r.igu;
      });
    }
    if(!bulundu) throw new Error('Bu dosyada “Sgk Sicil” başlıklı bir tablo bulunamadı.');
    var n=Object.keys(out).filter(function(k){ return Object.keys(out[k].d).length; }).length;
    if(!n) throw new Error('Tabloda sonucu yazılmış mağaza bulunamadı.');
    return {tablo:out,dolu:n,uyari:uyari};
  }

  /* ---- mağaza listesi ve Teksen'den gelenler (yalnız okur) ---- */
  function magazalar(V){
    var ad={}; V.firmalar.forEach(function(F){ ad[F.id]=F.name||''; });
    return V.data.f.filter(function(r){ var l=V.lk.byRec[r.sicil]; return /KOTON/i.test((r.ad||'')+' '+(l?ad[l.fid]:'')); })
      .map(function(r){ var l=V.lk.byRec[r.sicil]; return {r:r,sicil:r.sicil,ad:(window.Hesap.yerSube?window.Hesap.yerSube(r):'')||r.sube||(l&&l.sube)||r.ad||r.sicil}; })
      .sort(function(a,b){ return a.ad.localeCompare(b.ad,'tr'); });
  }
  function teksenden(V,m,yil){
    var G=window.Teksen.gunOku, r=m.r, out={egitim:[],uyg:{tespit:0,kapali:0,devam:0,onceAcik:0,tarihsiz:0,isaretli:0},belge:{}};
    var eg={};
    V.data.h.forEach(function(h){ if(h.sicil!==r.sicil) return; var v=h.veri||{}, d=G(v.egitim_tarih); if(!d||d.slice(0,4)!==yil) return; var n=parseInt(v.egitimi_tamam_personel,10)||0; if(eg[d]===undefined||n>eg[d]) eg[d]=n; });
    /* iş kazası, ramak kala, çalışan temsilcisi (en son hizmet kaydından), hekim (yer imi ile gelirse) */
    var hs=V.data.h.filter(function(h){ return h.sicil===r.sicil; }).sort(function(x,y){ return String(y.tarih||'').localeCompare(String(x.tarih||'')); }), hy=hs.filter(function(h){ return String(h.tarih||'').slice(0,4)===yil; });
    out.egitimTarihsiz=hy.filter(function(h){ var v=h.veri||{}; return !String(v.egitim_tarih||'').trim()&&((parseInt(v.egitimi_tamam_personel,10)||0)>0||String(v.egitim_alan_kisiler||'').trim()||String(v.egitim_dosya||'').trim()); }).map(function(h){ return trTarih(G(h.tarih)); });
    out.hizmetSay=hy.length; out.kaza=hy.filter(function(h){ return String((h.veri||{}).is_kazasi_var)==='1'; }).length;
    out.ramakList=hy.filter(function(h){ return String((h.veri||{}).ramak_kala_var)==='1'; }).map(function(h){ return trTarih(G(h.tarih))+': '+String((h.veri||{}).ramak_kala_aciklama||'').trim(); });
    out.temsilci=hs.length?String((hs[0].veri||{}).calisan_temsilcileri||'').trim():''; out.hekim=((r.hekim&&(r.hekim.ad||r.hekim.soyad))?[r.hekim.ad,r.hekim.soyad].join(' ').replace(/\s+/g,' ').trim():'');
    out.egitim=Object.keys(eg).sort().map(function(d){ return {tarih:trTarih(d),konu:'',kisi:eg[d]?String(eg[d]):''}; });
    var isaret={}; (V.data.u||[]).forEach(function(u){ if(u.elle) isaret[u.id]=1; });
    /* Aynı metinli uygunsuzluklar 1 kez sayılır; ilk tespit tarihi esas alınır. “Daha önceki ziyarette…” notu uygunsuzluk sayılmaz. */
    var grp={}, toplamKayit=0, U=out.uyg;
    function nrm(t){ var k=String(t||'').toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9]+/g,' ').trim(); return k.indexOf('daha önceki ziyarette')===0?'#genelnot':k; }
    (V.data.uTeksen||V.data.u).forEach(function(u){
      if(u.sicil!==r.sicil||u.state==='silindi') return; var d=G(u.tespit);
      if(!d){ U.tarihsiz++; return; }
      toplamKayit++; var k=nrm(u.tanim), g=grp[k]||(grp[k]={d:d,acik:false,isaret:false,n:0}); if(d<g.d) g.d=d; g.n++;
      if(u.state==='acik'){ g.acik=true; if(isaret[u.id]) g.isaret=true; }
    });
    var gruplar=0; U.genelNot=0;
    Object.keys(grp).forEach(function(k){ var g=grp[k];
      if(k==='#genelnot'){ U.genelNot=g.n; return; } gruplar++;
      if(g.d.slice(0,4)>yil) return;
      if(g.d.slice(0,4)<yil){ if(g.acik) U.onceAcik++; return; }
      U.tespit++; if(g.acik){ U.devam++; if(g.isaret) U.isaretli++; } else U.kapali++; });
    U.tekrar=Math.max(0,toplamKayit-U.genelNot-gruplar);
    var docs=(V.data.d.filter(function(x){ return x.sicil===r.sicil; })[0]||{}).docs||{};
    BELGE.forEach(function(b){ out.belge[b[0]]=b[2].map(function(k){ var son=''; (docs[k]||[]).forEach(function(f){ var d=G(f&&f.tarih); if(d>son) son=d; }); return (docs[k]&&docs[k].length)?(son?'dosya var, son tarih '+trTarih(son):'dosya var'):'dosya görünmüyor'; }).join(' / '); });
    return out;
  }

  /* ---- etkin değerler: elle yazılan varsa o, yoksa Teksen / tablo ---- */
  function kayit(o,sicil){ var k=rakam(sicil); return o.yer[k]||{a:{},kontrol:{}}; }
  function etkin(V,m,o,yil){
    var T=teksenden(V,m,yil), y=kayit(o,m.sicil), tb=tabloBul(o,m.sicil), a={};
    var lk=V.lk.byRec[m.sicil], ob=lk?window.Ortak.al(lk.fid,lk.sube):{};
    var R=raporOzeti(V,m), paylasilmadi=PR!==null&&EKLI!==null&&!tb&&!(R&&R.dosya)&&!EKLI[rakam(m.sicil)];
    var oto={magaza:m.ad,sgk:String(m.sicil),adres:m.r.adres||'',toplam:m.r.calisan?String(m.r.calisan):'',uNot:uygNotu(T.uyg),uTespit:String(T.uyg.tespit),uKapali:String(T.uyg.kapali),uDevam:String(T.uyg.devam),
      kadin:ob.kadin||'',erkek:ob.erkek||'',alan:ob.alan||'',temsilci:ob.temsilci||T.temsilci||'',isveren:ob.isveren||'',hekim:ob.hekim||T.hekim||'',kazaSayi:T.hizmetSay?String(T.kaza):'',ramak:T.ramakList.length?T.ramakList.join(' | '):(T.hizmetSay?'Hizmet kayıtlarına göre yıl içinde ramak kala bildirilmemiştir.':''),
      igu:ob.igu||(tb&&tb.igu)||'',olcumMetin:olcumMetni(R),olcum0:olcumKarar(R).k[0],olcum1:olcumKarar(R).k[1],olcum2:olcumKarar(R).k[2],olcum3:olcumKarar(R).k[3],kontrolMetin:raporMetni(R)||(tb&&tb.yorum)||(paylasilmadi?window.Periyodik.PAYLASILMADI:'')};
    for(var i=0;i<6;i++){ var e=T.egitim[i]||{}; oto['eTarih'+i]=e.tarih||''; oto['eKonu'+i]=e.konu||''; oto['eKisi'+i]=e.kisi||''; }
    Object.keys(oto).forEach(function(k){ a[k]=oto[k]; }); Object.keys(y.a||{}).forEach(function(k){ a[k]=y.a[k]; });
    var kontrol={};
    KALEM.forEach(function(x){ var e=(y.kontrol||{})[x[0]]||{}, t=tb&&tb.d[x[0]]||''; var p=R&&R.kalem[x[0]];
      kontrol[x[0]]={durum:e.durum!==undefined?e.durum:(p?p.durum:t),tablo:t,rapor:p?p.durum:'',elle:e.durum!==undefined,tarih:e.tarih||(p?p.tarih:''),no:e.no||(p?p.no:''),gider:e.gider||'',belge:e.belge||''}; });
    oto.genel=genelTaslak(a,kontrol); if(!y.a||y.a.genel===undefined) a.genel=oto.genel;
    return {a:a,oto:oto,kontrol:kontrol,T:T,tablo:tb,R:R,paylasilmadi:paylasilmadi,onay:y.onay||null};
  }
  /* Genel değerlendirme taslağı: yalnız formdaki kayıtlı bilgilerden; sağlık bilgisi yazılmaz, kullanıcı değiştirebilir */
  function kisaAd(x){ return x[1].replace(/\s*\(.*\)$/,''); }
  function uygNotu(U){
    if(!U||!(U.tespit||U.kapali||U.devam)) return '';
    var m=U.tekrar?'Uygunsuzluk sayılarında aynı metinli uygunsuzluklar 1 kez sayılmıştır ('+U.tekrar+' tekrar kaydı birleştirildi).':'';
    if(U.genelNot) m+=(m?' ':'')+'“Daha önceki ziyarette tespit edilen uygunsuzlukların, eksikliklerin ve önerilerin devam ettiği gözlenmiştir” ifadesi uygunsuzluk sayısına dahil edilmemiştir.';
    if(U.onceAcik) m+=(m?' ':'')+'İlk tespiti önceki yıllarda olup hâlâ açık olan '+U.onceAcik+' uygunsuzluk sayıya dahil edilmemiştir.';
    return m;
  }
  function genelTaslak(a,kontrol){
    var s=[], y=SEC.yil, t=[], acik=[], giderilen=[], oncelik=[];
    for(var i=0;i<6;i++){ var d=String(a['eTarih'+i]||'').trim(); if(d&&t.indexOf(d)<0) t.push(d); }
    if(t.length) s.push(y+' yılında '+t.join(', ')+(t.length>1?' tarihlerinde':' tarihinde')+' İSG eğitimi verilmiştir.');
    var n=parseInt(a.uTespit,10), k=parseInt(a.uKapali,10), dv=parseInt(a.uDevam,10);
    if(n>0&&k>=0&&dv>=0) s.push(y+' yılında tespit edilen '+n+' uygunsuzluğun '+(k===n&&!dv?'tamamı kapatılmıştır.':k+' tanesi kapatılmış, '+dv+' tanesi devam etmektedir.'));
    if(a.uNot) s.push(a.uNot);
    KALEM.forEach(function(x){ var c=kontrol[x[0]]; if(c.durum==='UD') (c.gider?giderilen:acik).push(kisaAd(x)); });
    if(giderilen.length) s.push('Periyodik kontrollerde tespit edilen kusurları giderilenler: '+giderilen.join(', ')+'.');
    if(acik.length) s.push('Periyodik kontrollerde uygun bulunmayanlar: '+acik.join(', ')+'.');
    if(dv>0) oncelik.push('devam eden uygunsuzlukların kapatılması');
    if(acik.length) oncelik.push('uygun bulunmayan tesisat ve ekipmanlardaki kusurların giderilip kontrolün yenilenmesi');
    if(oncelik.length) s.push((+y+1)+' yılı öncelikleri: '+oncelik.join('; ')+'.');
    return s.join('\n');
  }
  function digerDurum(k){ var l=['termo','ups','diger'].map(function(x){ return k[x].durum; }).filter(Boolean); if(l.indexOf('UD')>=0) return 'UD'; if(l.indexOf('U')>=0) return 'U'; return l.length?'KD':''; }
  /* Forma yazılan metin: yorum ve yalnız giderilme tarihi yazılmış kusurlar. Uyarılar forma yazılmaz, ekranda gösterilir. */
  function kontrolMetni(E){
    var s=[E.a.kontrolMetin||''];
    KALEM.forEach(function(x){ var k=E.kontrol[x[0]]; if(k.durum==='UD'&&k.gider) s.push(kisaAd(x)+(k.no?' ('+k.no+')':'')+': giderilme tarihi '+k.gider+(k.belge?', '+k.belge:'')+'.'); });
    return s.filter(Boolean).join('\n');
  }
  function tcVar(o){ return /(^|[^\d])[1-9]\d{10}($|[^\d])/.test(Object.keys(o).map(function(k){ return String(o[k]); }).join(' \n ')); }

  function tcDenetle(X){ var t=Object.assign({},X.a,{_k:kontrolMetni(X)}); delete t.sgk; return tcVar(t); }

  /* ---- son kontrol ve onay ---- */
  /* Formda boş kalacak alanlar (Sağlık bölümü hariç) */
  function eksikler(X){
    var a=X.a, l=[];
    function bak(k,ad){ if(!String(a[k]||'').trim()) l.push({k:k,ad:ad}); }
    [['magaza','Mağaza'],['sgk','SGK sicil no'],['adres','İşletme adresi'],['kadin','Kadın çalışan sayısı'],['erkek','Erkek çalışan sayısı'],['toplam','Toplam çalışan sayısı'],['alan','Toplam alan'],['temsilci','Çalışan temsilcisi'],['isveren','İşveren vekili'],['igu','İş güvenliği uzmanı'],['hekim','İşyeri hekimi'],['iguGorus','Uzman görüşmesi'],['ihGorus','Hekim görüşmesi']].forEach(function(x){ bak(x[0],x[1]); });
    BELGE.forEach(function(b){ bak('var_'+b[0],b[1]+': fiziki nüsha'); bak('imza_'+b[0],b[1]+': imzalar'); });
    var egitim=false;
    for(var i=0;i<6;i++) if(['eTarih','eKonu','eKisi'].some(function(p){ return String(a[p+i]||'').trim(); })){ egitim=true; bak('eTarih'+i,(i+1)+'. eğitim tarihi'); bak('eKonu'+i,(i+1)+'. eğitim konusu'); bak('eKisi'+i,(i+1)+'. eğitim kişi sayısı'); }
    if(!egitim) l.push({k:'eTarih0',ad:'Eğitim bilgisi'});
    bak('uTespit','Tespit edilen uygunsuzluk'); bak('uKapali','Kapatılan uygunsuzluk'); bak('uDevam','Devam eden uygunsuzluk');
    bak('kazaSayi','İş kazası sayısı'); if(parseInt(a.kazaSayi,10)>0) bak('kazaAksiyon','Kaza sonrası aksiyonlar'); bak('ramak','Ramak kala');
    bak('hij1','Su sebili'); bak('hij2','WC, mutfak ve yaşam alanları'); bak('hij3','Müşteri alanı');
    var as=X.kontrol.asansor; if(as.durum!=='KD'){ if(!String(a.asTarih||as.tarih||'').trim()) l.push({k:'asTarih',ad:'Asansör kontrol tarihi'}); bak('asRenk','Asansör etiket rengi'); }
    KALEM.slice(0,8).forEach(function(x){ if(!X.kontrol[x[0]].durum) l.push({k:'k_'+x[0],ad:kisaAd(x)}); });
    if(!digerDurum(X.kontrol)) l.push({k:'k_diger',ad:'Diğer ekipman ve tesisatlar'});
    if(!kontrolMetni(X).trim()) l.push({k:'kontrolMetin',ad:'Periyodik kontrol açıklaması'});
    OLCUM.forEach(function(ad,i){ bak('olcum'+i,ad); }); bak('olcumMetin','Ortam ölçümü açıklaması'); bak('genel','Genel değerlendirme');
    return l;
  }
  function uyarilar(X){
    var l=[], U=X.T.uyg, acik=KALEM.filter(function(x){ var k=X.kontrol[x[0]]; return k.durum==='UD'&&!k.gider; });
    if(acik.length) l.push('Giderilme tarihi yazılmamış uygun olmayan kontrol: '+acik.map(kisaAd).join(', ')+'.');
    if(acik.length&&/iş emri|aksiyon al/i.test(kontrolMetni(X))) l.push('Açıklamada iş emri veya aksiyondan söz ediliyor. Belgesi yoksa metni düzeltin.');
    var R=X.R;
    if(X.paylasilmadi&&kontrolMetni(X).indexOf(window.Periyodik.PAYLASILMADI)>=0) l.push('Bu mağaza için periyodik kontrol formu yüklenmemiş; açıklamaya “paylaşılmadı” cümlesi yazıldı. Form varsa önce yükleyin, istemiyorsanız cümleyi silin.');
    if(R&&R.bekleyen) l.push(R.bekleyen+' periyodik kontrol dosyası onaylanmadı; forma aktarılmadı.');
    if(R&&R.baskaYil) l.push(R.baskaYil+' onaylı raporun tarihi '+SEC.yil+' yılında değil; forma aktarılmadı.');
    if(R){ var fark=KALEM.filter(function(x){ var k=X.kontrol[x[0]]; return k.rapor&&((k.tablo&&k.tablo!==k.rapor)||k.durum!==k.rapor); }); if(fark.length) l.push('Onaylı rapor ile formdaki veya tablodaki sonuç farklı: '+fark.map(kisaAd).join(', ')+'.');
      if(R.onayli&&X.a.kontrolMetin!==X.oto.kontrolMetin&&raporMetni(R)) l.push('Periyodik açıklamayı elle yazmışsınız; rapor kusurlarının metinde olduğunu kontrol edin.');
      R.hijyen.forEach(function(h){ l.push('İş hijyeni raporu '+(h.no||'')+' ('+trTarih(h.tarih)+'): '+((h.olcum||[]).join(', ')||'ölçüm türü okunamadı')+'. Ölçümler rapordaki sayılara göre seçildi; kontrol edin.'); }); }
    if(U.onceAcik) l.push('Önceki yıllardan hâlâ açık '+U.onceAcik+' uygunsuzluk var; sayılara girmedi.');
    if(U.tarihsiz) l.push('Tespit tarihi okunamayan '+U.tarihsiz+' uygunsuzluk sayılara girmedi.');
    if(U.isaretli) l.push('Uygulamada kapatıldı işaretli ama Teksen’de açık: '+U.isaretli+'.');
    if(X.T.egitimTarihsiz&&X.T.egitimTarihsiz.length) l.push('Teksen’de eğitim tarihi boş olduğu için forma alınmayan eğitim bilgisi var. Hizmet tarihleri: '+X.T.egitimTarihsiz.join(', ')+'. Teksen’de eğitim tarihini doldurup veriyi yeniden alın.');
    if(X.T.egitim.length>6) l.push(X.T.egitim.length+' eğitim tarihi var; formda 6 satır bulunduğu için ilk 6 tarih alındı.');
    if(kontrolMetni(X).length>900||String(X.a.genel||'').length>1500) l.push('Metin uzun; Excel’de kutuya sığdığını kontrol edin.');
    return l;
  }
  /* Onay, onaylanan içeriğin izine bağlıdır: formdaki herhangi bir bilgi (elle, Teksen veya tablo) değişirse onay düşer */
  function formIzi(X,sablon){
    var p=[SEC.yil,sablon?sablon.name+':'+sablon.size:''];
    Object.keys(X.a).sort().forEach(function(k){ var v=String(X.a[k]||'').trim(); if(v) p.push(k+'='+v); });
    KALEM.forEach(function(x){ var k=X.kontrol[x[0]]; p.push([x[0],k.durum,k.tarih,k.no,k.gider,k.belge].join('|')); });
    var s=p.join('\n'), h=2166136261; for(var i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); }
    return (h>>>0).toString(16)+'-'+s.length;
  }
  function onayDurumu(X,sablon){ return !X.onay?'bekliyor':X.onay.iz===formIzi(X,sablon)?'onayli':'dustu'; }
  function onayYazisi(X,sablon){ var d=onayDurumu(X,sablon); return d==='onayli'?'Onaylı: '+X.onay.ad+', '+new Date(X.onay.t).toLocaleDateString('tr-TR'):d==='dustu'?'Bilgiler değişti, yeniden onay gerekli':'Onay bekliyor'; }

  /* ---- Koton formunu doldurma ---- */
  var KONTROL_HUCRE=[['A4','Mağaza'],['A6','SGK'],['B18','Risk'],['B31','Tespit'],['C67','Elektrik'],['C75','Diğer'],['C84','Aydınlatma'],['A97','GENEL']];
  async function sablonDenetle(veri){
    var K=await kitap(veri), S=K.sayfalar.filter(function(s){ return s.ad.indexOf(SEKME)===0; })[0];
    if(!S) throw new Error('Bu dosyada “'+SEKME+'” adlı sekme yok. Koton değerlendirme planı Excel’ini seçin.');
    var d=xml(await K.ic(S.yol)), H={}; liste(d,'c').forEach(function(c){ H[c.getAttribute('r')]=c; });
    var eksik=KONTROL_HUCRE.filter(function(x){ return !H[x[0]]||String(K.deger(H[x[0]])).indexOf(x[1])<0; });
    if(eksik.length) throw new Error('Formun yerleşimi beklenenden farklı ('+eksik.map(function(x){ return x[0]; }).join(', ')+'). Form değişmiş olabilir; dosya doldurulmadı.');
    return {K:K,S:S,d:d,H:H};
  }
  async function doldur(sablon,E,tur){
    var A=await sablonDenetle(sablon), K=A.K, d=A.d, H=A.H, a=E.a;
    var stil=xml(await K.ic('xl/styles.xml')), xfs=liste(stil,'cellXfs')[0], stilOnbellek={};
    function hucre(ref){ var c=H[ref]; if(!c) throw new Error('Formda '+ref+' hücresi yok.'); return c; }
    function bosalt(c){ while(c.firstChild) c.removeChild(c.firstChild); c.setAttribute('t','inlineStr'); var is=d.createElementNS(NS,'is'); c.appendChild(is); return is; }
    function hizala(ref,yatay,dikey){
      var c=hucre(ref), s=+(c.getAttribute('s')||0), anahtar=s+yatay+(dikey||'top');
      if(stilOnbellek[anahtar]===undefined){
        var x=liste(xfs,'xf')[s].cloneNode(true), al=liste(x,'alignment')[0]; if(!al){ al=stil.createElementNS(NS,'alignment'); x.insertBefore(al,x.firstChild); }
        al.setAttribute('horizontal',yatay); al.setAttribute('vertical',dikey||'top'); al.setAttribute('wrapText','1'); al.removeAttribute('textRotation'); x.setAttribute('applyAlignment','1');
        xfs.appendChild(x); var n=liste(xfs,'xf').length; xfs.setAttribute('count',String(n)); stilOnbellek[anahtar]=n-1;
      }
      c.setAttribute('s',String(stilOnbellek[anahtar]));
    }
    function yaz(ref,s,yatay){ var is=bosalt(hucre(ref)), t=d.createElementNS(NS,'t'); t.setAttributeNS('http://www.w3.org/XML/1998/namespace','xml:space','preserve'); t.textContent=String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,''); is.appendChild(t); if(yatay) hizala(ref,yatay); }
    function dolu(ref,s,yatay){ if(String(s||'').trim()) yaz(ref,s,yatay); }
    function sayi(ref,s){ if(!String(s||'').trim()) return; yaz(ref,s); hizala(ref,'center','center'); }
    /* Uzun metin kutudan taşmasın diye kutunun son satırı yükseltilir (başlık ve yazılar değişmez) */
    function sigdir(metin,ilk,son){
      var satirlar={}; liste(d,'row').forEach(function(r){ satirlar[r.getAttribute('r')]=r; });
      var var_=0; for(var i=ilk;i<=son;i++) var_+=+((satirlar[i]&&satirlar[i].getAttribute('ht'))||15);
      var n=String(metin||'').split('\n').reduce(function(t,x){ return t+Math.max(1,Math.ceil(x.length/150)); },0), gerek=n*14+8;
      if(gerek>var_&&satirlar[son]){ var h=+(satirlar[son].getAttribute('ht')||15)+gerek-var_; satirlar[son].setAttribute('ht',String(Math.min(409,Math.round(h)))); satirlar[son].setAttribute('customHeight','1'); }
    }
    function baslikli(ref,s){ if(!String(s||'').trim()) return; yaz(ref,String(K.deger(hucre(ref))).trim()+'\n'+s,'center'); }
    /* seçim kutusu: şablondaki yazı biçimi korunur, yalnız ilgili ☐ işaretlenir */
    function isaretle(ref,etiket){
      if(!etiket) return;
      var c=hucre(ref), kaynak=c.getAttribute('t')==='s'?K.sst[+liste(c,'v')[0].textContent]:liste(c,'is')[0];
      var kopya=Array.prototype.map.call(kaynak.childNodes,function(n){ return d.importNode(n,true); });
      var is=bosalt(c); kopya.forEach(function(n){ is.appendChild(n); });
      var ts=liste(is,'t'), tum=ts.map(function(t){ return t.textContent; }).join('');
      var m=new RegExp('☐\\s*'+etiket+(etiket==='Uygun'?'(?!\\s*Değil)':'')).exec(tum); if(!m) throw new Error('Formda '+ref+' içinde “'+etiket+'” kutusu bulunamadı.');
      var p=m.index, top=0;
      for(var i=0;i<ts.length;i++){ var u=ts[i].textContent.length; if(p<top+u){ var j=p-top; ts[i].textContent=ts[i].textContent.slice(0,j)+'☒'+ts[i].textContent.slice(j+1); ts[i].setAttributeNS('http://www.w3.org/XML/1998/namespace','xml:space','preserve'); break; } top+=u; }
    }
    yaz('E4',a.magaza||''); yaz('E6',a.sgk||''); yaz('E7',a.adres||''); yaz('E5','01.01.'+SEC.yil+' – 31.12.'+SEC.yil);
    sayi('D9',a.kadin); sayi('F9',a.erkek); sayi('I9',a.toplam);
    dolu('E10',a.alan?'Toplam Alan: '+a.alan+' m²':'');
    baslikli('F11',a.temsilci);
    var EH={E:'Evet',H:'Hayır'}; isaretle('E12',EH[a.iguGorus]); isaretle('E13',EH[a.ihGorus]);
    baslikli('C15',a.isveren); baslikli('E15',a.igu); baslikli('F15',a.hekim);
    BELGE.forEach(function(b,i){ isaretle('E'+(18+i),{V:'Var',Y:'Yok'}[a['var_'+b[0]]]); isaretle('F'+(18+i),{T:'Tamamlandı',N:'Tamamlanmadı'}[a['imza_'+b[0]]]); });
    for(var i=0;i<6;i++){ dolu('C'+(24+i),a['eTarih'+i]); dolu('D'+(24+i),a['eKonu'+i]); sayi('G'+(24+i),a['eKisi'+i]); }
    sayi('B32',a.uTespit); sayi('E32',a.uKapali); sayi('G32',a.uDevam);
    dolu('E38',a.kazaSayi?'İş Kazası Sayısı: '+a.kazaSayi+' adet':''); dolu('B43',a.kazaAksiyon,'left'); dolu('B48',a.ramak,'left');
    /* Sağlık bölümüne hiçbir şey yazılmaz: Koton’un talimatı gereği hekim ayrıca doldurur */
    var UY={U:'Uygun',UD:'Uygun Değil'}, UYK={U:'Uygun',UD:'Uygun Değil',KD:'Kapsam Dışı'};
    isaretle('E59',UY[a.hij1]); isaretle('E60',UY[a.hij2]); isaretle('E61',UY[a.hij3]); dolu('F60',a.hijAciklama,'left');
    dolu('B64',a.asTarih||E.kontrol.asansor.tarih);
    var renk=a.asRenk||(E.kontrol.asansor.durum==='KD'?'Kapsam Dışı':''); isaretle('D64',renk);
    var sira=['elektrik','toprak','korunma','algilama','tup','hava','merdiven','paratoner'];
    sira.forEach(function(k,i){ isaretle('D'+(67+i),UYK[E.kontrol[k].durum]); });
    isaretle('D75',UYK[digerDurum(E.kontrol)]);
    dolu('A77',kontrolMetni(E),'left'); sigdir(kontrolMetni(E),77,81);
    OLCUM.forEach(function(_,i){ isaretle('D'+(84+i),UY[a['olcum'+i]]); });
    dolu('A91',a.olcumMetin,'left'); sigdir(a.olcumMetin,91,95); dolu('A100',a.genel,'left'); sigdir(a.genel,100,112);
    var ser=new XMLSerializer(), BAS='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    function dizi(x){ return BAS+ser.serializeToString(x).replace(/^<\?xml[^>]*\?>\s*/,''); }
    K.z.file(A.S.yol,dizi(d)); K.z.file('xl/styles.xml',dizi(stil));
    /* Diğer sekmeler silinmez, gizlenir */
    K.sayfalar.forEach(function(s){ if(s===A.S||(s.ad===A.S.ad)) s.el.removeAttribute('state'); else s.el.setAttribute('state','hidden'); });
    var gorunum=liste(K.wb,'workbookView')[0]; if(gorunum){ gorunum.setAttribute('activeTab',String(A.S.sira)); gorunum.setAttribute('firstSheet',String(A.S.sira)); }
    K.z.file('xl/workbook.xml',dizi(K.wb));
    return K.z.generateAsync({type:tur||'blob',compression:'DEFLATE',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  }
  function dosyaAdi(a){ return 'KOTON '+String(a.magaza||a.sgk).replace(/[^0-9A-Za-zÇĞİÖŞÜçğıöşü _-]+/g,' ').replace(/\s+/g,' ').trim()+' '+SEC.yil+' Yil Sonu Raporu'; }

  function sec(sicil){ SEC.sicil=sicil; SEC.mod='kontrol'; }

  /* ---- ekran ---- */
  function sayfa(UI){
    var E=UI.E, V=UI.veri(), ana=document.getElementById('ana');
    if(window.KotonOn){ SEC.sicil=window.KotonOn; window.KotonOn=null; SEC.mod=''; }
    UI.sayfa('Koton yıl sonu raporu','Teksen verisi ve yüklediğiniz periyodik kontrol sonuçlarıyla Koton’un Excel formunu doldurur.');
    var kok=E('div','form'); ana.appendChild(kok);
    kok.appendChild(E('p','bilgi','Koton’un talimatı: Formun başlıkları değiştirilmez. Sağlık bölümünü hekim ayrıca doldurur; uygulama oraya yazmaz. Her mağaza için ayrı rapor, Aralık sonuna kadar: uygulamada son kontrolü yapıp onaylayın, Excel’i indirin, kaşe ve imza atıp tarayın, bölge müdürünün imzası için mağazada bırakın, sonra Koton’un yazılım sistemindeki “Yıllık Değerlendirme Raporu” bölümüne ekleyin.'));
    var o; try{ o=oku(); }catch(e){ kok.appendChild(E('p','bilgi uyari',e.message)); return; }
    var durum=E('p','not'); durum.setAttribute('role','status');
    function st(t,hata){ durum.textContent=t||''; durum.className=hata?'bilgi uyari':'not'; }
    function dugme(yer,ad,fn,sinif){ var b=E('button',sinif||'dugme',ad); b.type='button'; b.addEventListener('click',fn); yer.appendChild(b); return b; }
    function katlanir(baslik,acik){ var d=E('details','depo-grup'); d.open=!!acik; d.appendChild(E('summary',null,baslik)); var ic=E('div','form'); d.appendChild(ic); return {d:d,ic:ic}; }
    function etiketli(yer,ad,el){ var l=E('label','alt-alan'); l.appendChild(E('span',null,ad)); l.appendChild(el); yer.appendChild(l); return el; }
    function dosyaSec(yer,ad,accept,cok,fn){ var i=document.createElement('input'); i.type='file'; i.accept=accept; i.multiple=!!cok; etiketli(yer,ad,i); i.addEventListener('change',function(){ var l=Array.prototype.slice.call(i.files||[]); if(!l.length) return; st('Okunuyor…'); Promise.resolve().then(function(){ return fn(l); }).catch(function(e){ st(e&&e.message||String(e),true); }).then(function(){ i.value=''; }); }); return i; }
    function indir(blob,ad){ window.Rapor.indir(blob,ad); }

    Promise.all([dosyalar(),window.Periyodik.hepsi().catch(function(){ return null; })]).then(function(sonuc){
      var DL=sonuc[0];
      if(location.hash.indexOf('#koton')!==0||!kok.isConnected) return;
      PR=sonuc[1]; EKLI={}; DL.forEach(function(x){ if(x.tur==='ek') EKLI[x.sicil]=1; });
      var sablon=DL.filter(function(x){ return x.tur==='sablon'; })[0], M=magazalar(V);

      var s1=katlanir('1. Koton’un boş formu (Excel)'+(sablon?' ✓':''),!sablon); kok.appendChild(s1.d);
      s1.ic.appendChild(E('p','not',sablon?'Yüklü: '+sablon.name:'Koton “2026 Değerlendirme Planı” Excel dosyasını bir kez seçin. Bu cihazda saklanır.'));
      dosyaSec(s1.ic,sablon?'Formu değiştir':'Formu seç','.xlsx',false,async function(l){ var f=l[0]; await sablonDenetle(await f.arrayBuffer()); await dosyaYaz([{id:'sablon',tur:'sablon',sicil:'',name:f.name,type:f.type,size:f.size,date:Date.now(),blob:f}]); UI.ciz(); });

      var n=Object.keys(o.tablo).length;
      var s2=katlanir('2. Periyodik kontrol sonuçları (Excel tablosu)'+(n?' ✓':''),!n); kok.appendChild(s2.d);
      if(n){ var es=M.filter(function(m){ return tabloBul(o,m.sicil); }).length, yok=M.filter(function(m){ return !tabloBul(o,m.sicil); });
        s2.ic.appendChild(E('p','not','Yüklü: '+o.tabloAd+' · Teksen’deki '+M.length+' Koton mağazasının '+es+' tanesi tabloda bulundu.'));
        if(yok.length) s2.ic.appendChild(E('p','bilgi uyari','Tabloda bulunamayan: '+yok.map(function(m){ return m.ad; }).join(', ')));
      }
      s2.ic.appendChild(E('p','not','Yeni tablo yüklemek, mağaza ekranında elle seçtiğiniz sonuçları değiştirmez.'));
      dosyaSec(s2.ic,n?'Yeni tablo yükle':'Tabloyu seç','.xlsx',false,async function(l){ var f=l[0], R=await tabloOku(await f.arrayBuffer()), g=oku(); g.tablo=R.tablo; g.tabloT=Date.now(); g.tabloAd=f.name; yazHepsi(g); if(R.uyari.length) alert('Tablo okundu. Kontrol edin:\n'+R.uyari.slice(0,10).join('\n')); UI.ciz(); });

      kok.appendChild(E('h2',null,'3. Mağaza'));
      if(!M.length){ kok.appendChild(E('p','bilgi uyari','Bu tarayıcıda Koton’a ait Teksen kaydı yok. Önce “Teksen verisi al” işlemini yapın.')); kok.appendChild(durum); return; }
      var sec=document.createElement('select'); var bos=E('option',null,'Mağaza seçin ('+M.length+')'); bos.value=''; sec.appendChild(bos); M.forEach(function(m){ var op=E('option',null,m.ad); op.value=m.sicil; sec.appendChild(op); }); sec.value=SEC.sicil; if(sec.selectedIndex<0){ sec.selectedIndex=0; SEC.sicil=''; }
      etiketli(kok,'Mağaza',sec); sec.addEventListener('change',function(){ SEC.sicil=sec.value; SEC.mod=''; UI.ciz(); });
      var m=M.filter(function(x){ return x.sicil===SEC.sicil; })[0];

      /* tek mağaza indirme: yalnız onaylı içerik */
      async function uret(m,tur){
        var X=etkin(V,m,oku(),SEC.yil);
        if(!sablon) throw new Error('Önce Koton’un boş formunu seçin (1. adım).');
        if(onayDurumu(X,sablon)!=='onayli') throw new Error(m.ad+': onay yok veya bilgiler onaydan sonra değişti.');
        if(tcDenetle(X)) throw new Error(m.ad+': T.C. kimlik no gibi görünen bir sayı var.');
        return {ad:dosyaAdi(X.a),veri:await doldur(await sablon.blob.arrayBuffer(),X,tur)};
      }
      function tekIndir(m,b){ b.disabled=true; st('Hazırlanıyor…'); uret(m).then(function(r){ indir(r.veri,r.ad+'.xlsx'); st('İndirildi.'); }).catch(function(e){ st(e&&e.message||String(e),true); }).then(function(){ b.disabled=false; }); }

      if(m&&SEC.mod==='kontrol'){ sec.parentNode.hidden=true; Array.prototype.forEach.call(kok.children,function(c){ c.hidden=true; }); sonKontrol(m); return; }

      var ol_=E('div','islemler'); kok.appendChild(ol_); dugme(ol_,'Ortak bilgiler: uzman, hekim, işveren vekili',function(){ var l=m&&V.lk.byRec[m.sicil]; location.hash=l?window.Ortak.adres(l.fid,l.sube):'#ortak'; });

      var liste_=katlanir('4. Onay ve indirme',!m); liste_.d.setAttribute('data-bolum','indirme'); kok.appendChild(liste_.d);
      (function(yer){
        var g=oku(), kutular=[], satirlar=E('div'), say=0;
        var ust=E('div','islemler'); yer.appendChild(ust); yer.appendChild(satirlar);
        M.forEach(function(x){
          var X=etkin(V,x,g,SEC.yil), onayli=!!sablon&&onayDurumu(X,sablon)==='onayli';
          var d=E('div','satir-fark'), l=E('label'), c=document.createElement('input'); c.type='checkbox'; c.disabled=!onayli; c.checked=onayli&&!!SEC.secili[x.sicil]; c.value=x.sicil; c.style.width='auto'; c.style.marginRight='8px';
          l.appendChild(c); l.appendChild(document.createTextNode(x.ad)); d.appendChild(l); d.appendChild(E('div','not',onayYazisi(X,sablon)));
          c.addEventListener('change',function(){ SEC.secili[x.sicil]=c.checked; });
          dugme(d,'Son kontrol',function(){ SEC.sicil=x.sicil; SEC.mod='kontrol'; UI.ciz(); window.scrollTo(0,0); });
          if(onayli){ say++; var ib=dugme(d,'İndir',function(){ tekIndir(x,ib); }); kutular.push(c); }
          satirlar.appendChild(d);
        });
        yer.insertBefore(E('p','not',M.length+' mağazanın '+say+' tanesi onaylı. Yalnız onaylı mağazalar indirilebilir.'),ust);
        function isaretHepsi(v){ kutular.forEach(function(c){ c.checked=v; SEC.secili[c.value]=v; }); }
        dugme(ust,'Onaylıların hepsini seç',function(){ isaretHepsi(true); });
        dugme(ust,'Seçimi kaldır',function(){ isaretHepsi(false); });
        var zb=dugme(ust,'Seçili mağazaları indir (zip)',function(){
          var l=M.filter(function(x){ return kutular.some(function(c){ return c.checked&&c.value===x.sicil; }); });
          if(!l.length){ st('Önce listeden onaylı mağaza seçin.',true); return; }
          zb.disabled=true; st('Hazırlanıyor…');
          (async function(){ var z=new window.JSZip(), adlar={}; for(var i=0;i<l.length;i++){ var r=await uret(l[i],'uint8array'), ad=r.ad; if(adlar[ad]) ad+=' '+(++adlar[ad]); else adlar[ad]=1; z.file(ad+'.xlsx',r.veri); }
            indir(await z.generateAsync({type:'blob'}),'KOTON '+SEC.yil+' Yil Sonu Raporlari.zip'); st(l.length+' mağazanın raporu indirildi.'); })().catch(function(e){ st('Hazırlanamadı: '+(e&&e.message||e),true); }).then(function(){ zb.disabled=false; });
        },'dugme ana');
      })(liste_.ic);
      if(!m){ kok.appendChild(durum); return; }
      magazaCiz(m);

      function sonKontrol(m){
        var g0=oku(), X=etkin(V,m,g0,SEC.yil), alanlar={}, kap=E('div','form'); kap.id='sonkontrol'; kok.appendChild(kap);
        function degistir(fn){ try{ var g=oku(), k=rakam(m.sicil), y=g.yer[k]||(g.yer[k]={a:{},kontrol:{}}); y.a=y.a||{}; y.kontrol=y.kontrol||{}; fn(y); y.t=Date.now(); yazHepsi(g); X=etkin(V,m,g,SEC.yil); st('Kaydedildi.'); tazele(); }catch(e){ st(e.message,true); } }
        function koy(yer,k,ad,el){ etiketli(yer,ad,el); alanlar[k]={el:el,ad:ad,yazi:el.parentNode.firstChild}; return el; }
        function alan(yer,k,ad,cok){ var i=document.createElement(cok?'textarea':'input'); if(cok) i.rows=cok; else i.type='text'; i.value=X.a[k]||''; i.autocomplete='off'; i.setAttribute('data-alan',k); i.addEventListener('input',function(){ degistir(function(y){ if(X.oto[k]!==undefined&&i.value===X.oto[k]) delete y.a[k]; else y.a[k]=i.value; }); }); return koy(yer,k,ad,i); }
        function liste2(sec,deger){ var s=document.createElement('select'); [['','— boş —']].concat(sec).forEach(function(x){ var op=E('option',null,x[1]); op.value=x[0]; s.appendChild(op); }); s.value=deger||''; return s; }
        function secim(yer,k,ad,sec){ var s=liste2(sec,X.a[k]); s.setAttribute('data-alan',k); s.addEventListener('change',function(){ degistir(function(y){ y.a[k]=s.value; }); }); koy(yer,k,ad,s); }
        function kontrolSec(yer,x){
          var k=X.kontrol[x[0]], s=liste2([['U','Uygun'],['UD','Uygun değil'],['KD','Kapsam dışı']],k.durum); s.setAttribute('data-k',x[0]); koy(yer,'k_'+x[0],kisaAd(x),s);
          var ek=E('div','alt-iki'); yer.appendChild(ek); ek.hidden=k.durum!=='UD';
          [['gider','Giderilme tarihi'],['belge','Giderme belgesi']].forEach(function(f){ var i=document.createElement('input'); i.type='text'; i.value=k[f[0]]; i.autocomplete='off'; i.setAttribute('data-'+f[0],x[0]); etiketli(ek,kisaAd(x)+': '+f[1],i); i.addEventListener('input',function(){ degistir(function(y){ (y.kontrol[x[0]]||(y.kontrol[x[0]]={}))[f[0]]=i.value; }); }); });
          s.addEventListener('change',function(){ ek.hidden=s.value!=='UD'; degistir(function(y){ (y.kontrol[x[0]]||(y.kontrol[x[0]]={})).durum=s.value; }); });
        }
        function bas(t){ kap.appendChild(E('h3',null,t)); }
        var EH=[['E','Evet'],['H','Hayır']], UYS=[['U','Uygun'],['UD','Uygun değil']];
        dugme(kap,'← Mağaza sayfasına dön',function(){ SEC.mod=''; UI.ciz(); });
        kap.appendChild(E('h2',null,'Son kontrol: '+m.ad));
        var ozet=E('div'); kap.appendChild(ozet);
        bas('Mağaza bilgileri');
        [['magaza','Mağaza'],['sgk','SGK sicil numarası'],['adres','İşletme adresi'],['kadin','Kadın çalışan sayısı'],['erkek','Erkek çalışan sayısı'],['toplam','Toplam çalışan sayısı'],['alan','Toplam alan (m²)'],['temsilci','Çalışan temsilcisi']].forEach(function(x){ alan(kap,x[0],x[1]); });
        secim(kap,'iguGorus','Uzman işveren vekiliyle yüz yüze görüştü mü?',EH); secim(kap,'ihGorus','Hekim işveren vekiliyle yüz yüze görüştü mü?',EH);
        alan(kap,'isveren','Hazırlayan: işveren vekili'); alan(kap,'igu','Hazırlayan: iş güvenliği uzmanı'); alan(kap,'hekim','Hazırlayan: işyeri hekimi');
        bas('İSG dokümanları');
        BELGE.forEach(function(b){ secim(kap,'var_'+b[0],b[1]+': fiziki nüsha',[['V','Var'],['Y','Yok']]); secim(kap,'imza_'+b[0],b[1]+': imzalar',[['T','Tamamlandı'],['N','Tamamlanmadı']]); });
        bas('Eğitim');
        for(var i=0;i<6;i++){ var d=E('div','alt-iki'); kap.appendChild(d); alan(d,'eTarih'+i,(i+1)+'. tarih'); alan(d,'eKonu'+i,(i+1)+'. konu'); alan(d,'eKisi'+i,(i+1)+'. kişi sayısı'); }
        bas('Uygunsuzluk, iş kazası, ramak kala');
        alan(kap,'uTespit','Tespit edilen uygunsuzluk'); alan(kap,'uKapali','Kapatılan'); alan(kap,'uDevam','Devam eden');
        alan(kap,'kazaSayi','İş kazası sayısı'); alan(kap,'kazaAksiyon','Kaza sonrası alınan aksiyonlar (ad yazmayın)',3); alan(kap,'ramak','Ramak kala olayları ve iyileştirmeler',3);
        bas('Hijyen ve asansör');
        secim(kap,'hij1','Su sebili',UYS); secim(kap,'hij2','WC, mutfak ve yaşam alanları',UYS); secim(kap,'hij3','Müşteri alanı',UYS); alan(kap,'hijAciklama','Hijyen açıklaması',2);
        alan(kap,'asTarih','Asansör periyodik kontrol tarihi'); if(!X.a.asTarih) alanlar.asTarih.el.value=X.kontrol.asansor.tarih;
        secim(kap,'asRenk','Asansör etiket rengi',[['Yeşil','Yeşil (kusursuz)'],['Mavi','Mavi (hafif kusurlu)'],['Sarı','Sarı (kusurlu)'],['Kırmızı','Kırmızı (güvensiz)'],['Kapsam Dışı','Kapsam dışı']]);
        kontrolSec(kap,KALEM[11]);
        bas('Periyodik kontroller');
        KALEM.slice(0,8).forEach(function(x){ kontrolSec(kap,x); });
        var diger=E('p','not'); alanlar.k_diger={el:diger,ad:'',yazi:diger}; kap.appendChild(diger);
        KALEM.slice(8,11).forEach(function(x){ kontrolSec(kap,x); delete alanlar['k_'+x[0]]; });
        alan(kap,'kontrolMetin','Periyodik kontrol uygunsuzlukları ve iyileştirmeler',6);
        bas('Ortam ölçümleri');
        OLCUM.forEach(function(ad,i){ secim(kap,'olcum'+i,ad,UYS); });
        alan(kap,'olcumMetin','Ölçüm uygunsuzlukları ve iyileştirmeler',4);
        bas('Genel değerlendirme ve ilave açıklamalar');
        var gn=alan(kap,'genel','Forma yazılacak not (taslak kayıtlardan gelir; düzeltebilirsiniz)',8);
        dugme(kap,'Otomatik taslağa dön',function(){ degistir(function(y){ delete y.a.genel; }); gn.value=X.a.genel||''; });
        kap.appendChild(E('p','not','Sağlık bölümü boş bırakılır; hekim doldurur.'));

        bas('Onay');
        var eksikYazi=E('p'), onayYazi=E('p','not'); kap.appendChild(eksikYazi);
        var ad=document.createElement('input'); ad.type='text'; ad.value=g0.onaylayan||(X.onay&&X.onay.ad)||''; ad.autocomplete='off'; ad.setAttribute('data-onaylayan','1'); etiketli(kap,'Onaylayan (adınız soyadınız; forma yazılmaz)',ad);
        kap.appendChild(onayYazi);
        var is=E('div','islemler alt'); kap.appendChild(is); kap.appendChild(durum); durum.hidden=false;
        dugme(is,'Kontrol ettim, onaylıyorum',function(){
          if(!sablon){ st('Önce Koton’un boş formunu seçin (mağaza sayfasında 1. adım).',true); return; }
          if(!ad.value.trim()){ st('Onaylayan adını yazın.',true); ad.focus(); return; }
          if(tcDenetle(X)||tcVar({a:ad.value})){ st('T.C. kimlik no gibi görünen bir sayı var. Silip yeniden deneyin.',true); return; }
          var n=eksikler(X).length; if(n&&!confirm(n+' alan boş kalacak. Yine de onaylıyor musunuz?')) return;
          try{ var g=oku(), k=rakam(m.sicil), y=g.yer[k]||(g.yer[k]={a:{},kontrol:{}}); y.onay={ad:ad.value.trim(),t:Date.now(),iz:formIzi(X,sablon)}; y.t=Date.now(); g.onaylayan=y.onay.ad; yazHepsi(g); X=etkin(V,m,g,SEC.yil); tazele(); st('Onaylandı. Excel’i indirebilirsiniz.'); }catch(e){ st(e.message,true); }
        });
        var ib=dugme(is,'Excel indir',function(){ tekIndir(m,ib); },'dugme ana');
        function tazele(){
          var l=eksikler(X), bos={}; l.forEach(function(x){ bos[x.k]=1; });
          Object.keys(alanlar).forEach(function(k){ var f=alanlar[k]; if(k==='k_diger') return; f.yazi.textContent=f.ad+(bos[k]?' — BOŞ':''); f.el.style.borderColor=bos[k]?'#c77700':''; f.el.style.borderWidth=bos[k]?'2px':''; });
          diger.textContent='Diğer ekipman ve tesisatlar (aşağıdaki üç satırdan): '+(DURUM[digerDurum(X.kontrol)]||'BOŞ');
          if(document.activeElement!==gn) gn.value=X.a.genel||'';
          ozet.textContent=''; ozet.appendChild(E('p',l.length?'bilgi uyari':'bilgi',l.length?l.length+' alan boş: '+l.map(function(x){ return x.ad; }).join(', '):'Boş alan yok.'));
          uyarilar(X).forEach(function(t){ ozet.appendChild(E('p','bilgi uyari',t)); });
          eksikYazi.textContent=l.length?l.length+' alan boş (liste sayfanın başında).':'Boş alan yok.';
          onayYazi.textContent=onayYazisi(X,sablon); ib.disabled=!sablon||onayDurumu(X,sablon)!=='onayli';
        }
        tazele();
      }

      function magazaCiz(m){
        var X=etkin(V,m,oku(),SEC.yil);
        function degistir(fn){ try{ var g=oku(), k=rakam(m.sicil), y=g.yer[k]||(g.yer[k]={a:{},kontrol:{}}); y.a=y.a||{}; y.kontrol=y.kontrol||{}; fn(y); y.t=Date.now(); yazHepsi(g); X=etkin(V,m,g,SEC.yil); st('Kaydedildi.'); }catch(e){ st(e.message,true); } }
        function alan(yer,k,ad,cok){ var i=document.createElement(cok?'textarea':'input'); if(cok) i.rows=cok; else i.type='text'; i.value=X.a[k]||''; i.autocomplete='off'; i.setAttribute('data-alan',k); etiketli(yer,ad,i); i.addEventListener('input',function(){ degistir(function(y){ if(X.oto[k]!==undefined&&i.value===X.oto[k]) delete y.a[k]; else y.a[k]=i.value; }); }); return i; }
        function secim(yer,k,ad,sec){ var s=document.createElement('select'); [['','— boş —']].concat(sec).forEach(function(x){ var op=E('option',null,x[1]); op.value=x[0]; s.appendChild(op); }); s.value=X.a[k]||''; s.setAttribute('data-alan',k); etiketli(yer,ad,s); s.addEventListener('change',function(){ degistir(function(y){ y.a[k]=s.value; }); }); }
        var UYS=[['U','Uygun'],['UD','Uygun değil']];
        function bolum(ad,acik){ var b=katlanir(ad,acik); kok.appendChild(b.d); return b.ic; }

        var lk=V.lk.byRec[m.sicil];
        if(lk){ var rb=bolum('Periyodik kontrol raporları (yükle, oku, onayla)'+(X.R&&X.R.onayli?' ✓':''),!X.R||!X.R.onayli||!!X.R.bekleyen); window.Periyodik.ciz(UI,rb,lk.fid,lk.sube||'',true); }
        var p=bolum('Periyodik kontroller',true);
        if(!X.tablo&&!(X.R&&X.R.onayli)) p.appendChild(E('p','bilgi uyari','Bu mağaza için onaylı rapor yok ve yüklü tabloda bulunmuyor. Raporları onaylayın veya sonuçları elle seçin.'));
        uyarilar(X).filter(function(t){ return /rapor|paylaşılmadı/i.test(t); }).forEach(function(t){ p.appendChild(E('p','not',t)); });
        KALEM.forEach(function(x){
          var k=X.kontrol[x[0]], kutu=katlanir('',k.durum==='UD'); p.appendChild(kutu.d); kutu.d.setAttribute('data-kalem',x[0]);
          var bas=kutu.d.firstChild, not=E('p','not'), ek=E('div');
          function ciz2(){ var k=X.kontrol[x[0]]; bas.textContent=x[1]+': '+(DURUM[k.durum]||'boş')+(k.durum==='UD'?(k.gider?' (giderilme yazıldı)':' ⚠'):''); not.textContent=k.elle?'Elle seçildi.'+(k.tablo&&k.tablo!==k.durum?' Tabloda: '+DURUM[k.tablo]+'.':''):k.tablo?'Tablodan geldi.':'Tabloda bilgi yok.'; ek.hidden=k.durum!=='UD'; }
          var s=document.createElement('select'); [['','— boş —'],['U','Uygun'],['UD','Uygun değil'],['KD','Kapsam dışı']].forEach(function(v){ var op=E('option',null,v[1]); op.value=v[0]; s.appendChild(op); }); s.value=k.durum; etiketli(kutu.ic,'Sonuç',s); kutu.ic.appendChild(not);
          s.addEventListener('change',function(){ degistir(function(y){ (y.kontrol[x[0]]||(y.kontrol[x[0]]={})).durum=s.value; }); ciz2(); metinCiz(); });
          function kalemAlan(yer,alanAd,ad){ var i=document.createElement('input'); i.type='text'; i.value=k[alanAd]; i.autocomplete='off'; i.setAttribute('data-kontrol',alanAd); etiketli(yer,ad,i); i.addEventListener('input',function(){ degistir(function(y){ (y.kontrol[x[0]]||(y.kontrol[x[0]]={}))[alanAd]=i.value; }); ciz2(); metinCiz(); }); }
          kalemAlan(kutu.ic,'tarih','Rapor tarihi'); kalemAlan(kutu.ic,'no','Rapor numarası'); kutu.ic.appendChild(ek);
          kalemAlan(ek,'gider','Kusurun giderilme tarihi (giderilmediyse boş)'); kalemAlan(ek,'belge','Giderildiğini gösteren belge');
          ciz2();
        });
        alan(p,'kontrolMetin','Periyodik kontrol yorumu (tablodan gelir; doğrulayıp düzeltin)',6);
        var onizle=E('p','not'); onizle.style.whiteSpace='pre-wrap'; p.appendChild(onizle);
        function metinCiz(){ var t=kontrolMetni(X); onizle.textContent=t?'Forma yazılacak metin:\n'+t:''; if(t.length>900) onizle.textContent+='\n\n⚠ Metin uzun; Excel’de kutuyu ve sayfa görünümünü kontrol edin.';
          if(/iş emri|aksiyon al/i.test(t)&&KALEM.some(function(x){ var k=X.kontrol[x[0]]; return k.durum==='UD'&&!k.gider; })) onizle.textContent+='\n\n⚠ Metinde iş emri veya alınan aksiyondan söz ediliyor, ama giderilme kaydı olmayan kusur var. Belgesi yoksa metni düzeltin.'; }
        var ta=p.querySelector('[data-alan="kontrolMetin"]'); ta.addEventListener('input',metinCiz); metinCiz();

        var f=bolum('Mağazanın dosyaları (PDF, Word, Excel raporlar)',false);
        f.appendChild(E('p','not','Dosyalar yalnız bu cihazda saklanır ve yedeğe girer. İçlerinden bilgi otomatik okunmaz; sonucu yukarıda siz seçin.'));
        var fl=E('div'); f.appendChild(fl);
        function dosyaCiz(){ dosyalar().then(function(L){ fl.textContent=''; L.filter(function(x){ return x.tur==='ek'&&x.sicil===rakam(m.sicil); }).sort(function(a,b){ return a.name.localeCompare(b.name,'tr'); }).forEach(function(x){ var d=E('div','satir-fark'); d.appendChild(E('div',null,x.name)); dugme(d,'İndir',function(){ indir(x.blob,x.name); }); dugme(d,'Sil',function(){ if(!confirm('“'+x.name+'” silinsin mi?')) return; dosyaSil(x.id).then(dosyaCiz).catch(function(e){ st(e.message,true); }); }); fl.appendChild(d); }); if(!fl.children.length) fl.appendChild(E('p','not','Henüz dosya eklenmedi.')); }).catch(function(e){ st(e.message,true); }); }
        dosyaSec(f,'Dosya ekle','.pdf,.doc,.docx,.xls,.xlsx',true,async function(l){ var kotu=l.filter(function(x){ return !/\.(pdf|docx?|xlsx?)$/i.test(x.name); }); if(kotu.length) throw new Error('Yalnız PDF, Word ve Excel dosyası eklenebilir.'); if(l.some(function(x){ return x.size>15*1048576; })) throw new Error('15 MB’tan büyük dosya eklenemez.'); await dosyaYaz(l.map(function(x,i){ return {id:'ek-'+Date.now()+'-'+i+'-'+Math.random().toString(36).slice(2,7),tur:'ek',sicil:rakam(m.sicil),name:x.name,type:x.type,size:x.size,date:Date.now(),blob:x}; })); st(l.length+' dosya eklendi.'); dosyaCiz(); });
        dosyaCiz();

        var g=bolum('Mağaza bilgileri ve imza adları',false);
        g.appendChild(E('p','not','Mağaza, sicil, adres ve toplam çalışan Teksen’den; imza adları, kadın ve erkek sayısı ve alan “Şube ortak bilgileri”nden gelir. Burada elle yazdığınız değer önceliklidir.'));
        [['magaza','Mağaza'],['sgk','SGK sicil numarası'],['adres','İşletme adresi'],['kadin','Kadın çalışan sayısı'],['erkek','Erkek çalışan sayısı'],['toplam','Toplam çalışan sayısı'],['alan','Toplam alan (m²)'],['temsilci','Çalışan temsilcisi'],['isveren','Hazırlayan: işveren vekili (bölge müdürü)'],['igu','Hazırlayan: iş güvenliği uzmanı'],['hekim','Hazırlayan: işyeri hekimi']].forEach(function(x){ alan(g,x[0],x[1]); });
        secim(g,'iguGorus','İş güvenliği uzmanı işveren vekiliyle yüz yüze görüştü mü?',[['E','Evet'],['H','Hayır']]); secim(g,'ihGorus','İşyeri hekimi işveren vekiliyle yüz yüze görüştü mü?',[['E','Evet'],['H','Hayır']]);

        var bd=bolum('İSG dokümanları',false);
        bd.appendChild(E('p','bilgi','Teksen’deki dosya kaydı yalnız bilgi içindir. Mağazada fiziki nüsha ve imza durumu sizin seçiminizdir.'));
        BELGE.forEach(function(b){ bd.appendChild(E('h3',null,b[1])); if(b[2].length) bd.appendChild(E('p','not','Teksen: '+X.T.belge[b[0]])); secim(bd,'var_'+b[0],'Fiziki nüsha mağazada',[['V','Var'],['Y','Yok']]); secim(bd,'imza_'+b[0],'İmzalar',[['T','Tamamlandı'],['N','Tamamlanmadı']]); });

        var eg=bolum('Eğitimler',false);
        eg.appendChild(E('p','not','Tarih ve kişi sayısı Teksen hizmet kayıtlarından gelir ('+SEC.yil+'). Konu Teksen verisinden alınmıyor; siz yazın.'+(X.T.egitim.length>6?' Dikkat: '+X.T.egitim.length+' eğitim tarihi var, formda 6 satır bulunuyor; ilk 6 tarih alındı.':'')));
        for(var i=0;i<6;i++){ var d=E('div','alt-iki'); eg.appendChild(d); alan(d,'eTarih'+i,(i+1)+'. tarih'); alan(d,'eKonu'+i,'Konu'); alan(d,'eKisi'+i,'Kişi sayısı'); }

        var u=bolum('Uygunsuzluk, iş kazası, ramak kala',false), U=X.T.uyg;
        u.appendChild(E('p','not','Sayılar '+SEC.yil+' yılında tespit edilen uygunsuzluklardır; Teksen’deki durum esas alınır.'));
        if(U.onceAcik||U.tarihsiz||U.isaretli) u.appendChild(E('p','bilgi uyari','Kontrol edin: önceki yıllardan hâlâ açık '+U.onceAcik+', tespit tarihi okunamayan '+U.tarihsiz+', uygulamada kapatıldı işaretli ama Teksen’de açık '+U.isaretli+'. İlk ikisi sayılara girmedi.'));
        alan(u,'uTespit','Tespit edilen uygunsuzluk'); alan(u,'uKapali','Kapatılan'); alan(u,'uDevam','Devam eden');
        alan(u,'kazaSayi','İş kazası sayısı'); alan(u,'kazaAksiyon','Kaza sonrası alınan aksiyonlar (ad yazmayın)',3); alan(u,'ramak','Ramak kala olayları ve iyileştirmeler',3);

        var h=bolum('Hijyen ve asansör',false);
        secim(h,'hij1','Su sebili',UYS); secim(h,'hij2','WC, mutfak ve yaşam alanları',UYS); secim(h,'hij3','Müşteri alanı',UYS); alan(h,'hijAciklama','Hijyen açıklaması',2);
        alan(h,'asTarih','Asansör periyodik kontrol tarihi'); secim(h,'asRenk','Asansör etiket rengi (boşsa ve asansör “Kapsam dışı” ise o işaretlenir)',[['Yeşil','Yeşil (kusursuz)'],['Mavi','Mavi (hafif kusurlu)'],['Sarı','Sarı (kusurlu)'],['Kırmızı','Kırmızı (güvensiz)'],['Kapsam Dışı','Kapsam dışı']]);

        var ol=bolum('Ortam ölçümleri ve genel değerlendirme',false);
        OLCUM.forEach(function(ad,i){ secim(ol,'olcum'+i,ad,UYS); });
        alan(ol,'olcumMetin','Ölçüm uygunsuzlukları ve iyileştirmeler (ad ve T.C. yazmayın)',5); alan(ol,'genel','Genel değerlendirme ve ilave açıklamalar (taslak kayıtlardan gelir)',6);

        kok.appendChild(durum);
        var is=E('div','islemler alt');
        dugme(is,'Son kontrol ve onaya geç',function(){ SEC.mod='kontrol'; UI.ciz(); window.scrollTo(0,0); },'dugme ana');
        kok.appendChild(is);
      }
    }).catch(function(e){ kok.appendChild(E('p','bilgi uyari','Sayfa açılamadı: '+(e&&e.message||e))); });
  }
  return {sec:sec,sayfa:sayfa,ANAHTAR:ANAHTAR,coz:coz,oku:oku,birlestir:birlestir,tabloOku:tabloOku,doldur:doldur,etkin:etkin,olcumKarar:olcumKarar,magazalar:magazalar,dosyalar:dosyalar,dosyaYaz:dosyaYaz};
})();
