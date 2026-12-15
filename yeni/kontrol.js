/* Periyodik kontrol ve ortam ölçümü takvimi. Tarihleri ve süreleri kullanıcı yazar: uygulamada hazır yasal süre YOKTUR.
   Yalnız kendi kaydını (kigu-kontrol-v1) yazar; firma, personel ve Teksen kayıtlarını yalnız okur.
   Akkurtlar için kayıt tutulmaz. Sağlık muayenesi (EK-2) bu takvime girmez. */
window.Kontrol=(function(){
  var H=window.Hesap, ANAHTAR='kigu-kontrol-v1', YAKIN_GUN=30;
  /* Kodlar kayıtlarda saklanır; değiştirilmemeli. Adlar eski uygulamadaki listeler örnek alınarak yazıldı. */
  var TURLER=[
    ['Periyodik kontrol',[['elektrik','Elektrik tesisatı'],['topraklama','Topraklama tesisatı'],['paratoner','Paratoner'],['yangin_tesisat','Yangın tesisatı'],['sondurucu','Yangın söndürme cihazları'],['havalandirma','Havalandırma ve klima'],['jenerator','Jeneratör'],['basincli','Basınçlı kap (kompresör vb.)'],['kaldirma','Kaldırma aracı (vinç vb.)'],['istif','İstif makinesi (forklift, transpalet)'],['asansor','Asansör'],['yuruyen','Yürüyen merdiven veya yol'],['raf','Endüstriyel raf'],['diger_kontrol','Diğer kontrol']]],
    ['Ortam ölçümü',[['gurultu','Gürültü ölçümü'],['aydinlatma','Aydınlatma ölçümü'],['toz','Toz ölçümü'],['titresim','Titreşim ölçümü'],['kimyasal','Kimyasal maruziyet ölçümü'],['termal','Termal konfor ölçümü'],['elektromanyetik','Elektromanyetik alan ölçümü'],['diger_olcum','Diğer ölçüm']]]
  ];
  var TURAD={}; TURLER.forEach(function(g){ g[1].forEach(function(t){ TURAD[t[0]]=t[1]; }); });
  /* [kod, grup başlığı, rozet yazısı, rozet rengi] */
  var DURUM=[['kon','Tarihleri kontrol edin','Tarihleri kontrol edin','e-kontrol'],['gec','Gecikenler','Gecikti','e-eksik'],['yak','Önümüzdeki '+YAKIN_GUN+' gün','Yaklaşıyor','e-yak'],['bil','Sonraki tarihi bilinmeyenler','Tarih bilinmiyor','e-kontrol'],['ileri','Daha sonra','İleri tarihli','e-uygun']];
  var ALAN=['fid','sube','tur','ad','son','ay','sonraki','not'];

  /* ---- Tarih kuralı ---- */
  function gecerli(s){ if(!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false; var d=new Date(s+'T00:00:00Z'); return !isNaN(d)&&d.toISOString().slice(0,10)===s&&s>='1990-01-01'&&s<='2100-12-31'; }
  /* Ay ekleme: hedef ayda o gün yoksa ayın son günü (31 Ocak + 1 ay = 28 veya 29 Şubat) */
  function ayEkle(iso,n){
    var y=+iso.slice(0,4), m=+iso.slice(5,7)-1+n, g=+iso.slice(8,10), son=new Date(Date.UTC(y,m+1,0)).getUTCDate();
    return new Date(Date.UTC(y,m,Math.min(g,son))).toISOString().slice(0,10);
  }
  /* İki cihazda ayrı ayrı yapılan değişiklikler birleşince sonraki tarih son kontrolden önceye düşebilir.
     Hiçbir tarih kendiliğinden silinmez: kayıt işaretlenir, hangi tarihin doğru olduğuna kullanıcı karar verir. */
  function celiski(k){ return !!(k.son&&k.sonraki&&gecerli(k.son)&&gecerli(k.sonraki)&&k.sonraki<k.son); }
  /* Raporda yazan sonraki tarih varsa o geçerlidir; yoksa son kontrol + yazılan süre; ikisi de yoksa bilinmiyor */
  function vade(k){
    if(celiski(k)) return {d:'',kaynak:'',celiski:true};
    if(k.sonraki&&gecerli(k.sonraki)) return {d:k.sonraki,kaynak:'rapor'};
    if(k.son&&gecerli(k.son)&&k.ay>0) return {d:ayEkle(k.son,+k.ay),kaynak:'sure'};
    return {d:'',kaynak:''};
  }
  function durum(k,bugun){
    var v=vade(k); if(v.celiski) return {k:'kon',d:'',gun:null,kaynak:'',son:k.son,sonraki:k.sonraki};
    if(!v.d) return {k:'bil',d:'',gun:null,kaynak:''};
    var g=H.dayNum(v.d)-H.dayNum(bugun);
    return {k:g<0?'gec':g<=YAKIN_GUN?'yak':'ileri',d:v.d,gun:g,kaynak:v.kaynak};
  }
  function ad(k){ var t=TURAD[k.tur]||'Kontrol'; return k.ad?(/^diger_/.test(k.tur)?k.ad:t+' · '+k.ad):t; }
  function durumMetni(s){
    if(s.k==='kon') return 'tarihleri kontrol edin: sonraki tarih ('+H.vTr(s.sonraki)+') son kontrol tarihinden ('+H.vTr(s.son)+') önce';
    if(s.k==='bil') return 'sonraki tarih bilinmiyor';
    var t=H.vTr(s.d)+(s.kaynak==='rapor'?' (yazılan tarih)':' (son kontrol + süre)');
    return 'sonraki: '+t+(s.gun<0?' · '+(-s.gun)+' gün gecikmiş':s.gun===0?' · bugün':' · '+s.gun+' gün kaldı');
  }

  /* ---- Kayıt ---- */
  function nesne(x){ return !!x&&typeof x==='object'&&!Array.isArray(x); }
  function coz(raw){
    if(!raw) return {v:1,list:[]};
    var o; try{ o=JSON.parse(raw); }catch(e){ o=null; }
    if(!o||!Array.isArray(o.list)||!o.list.every(function(k){ return nesne(k)&&typeof k.id==='string'&&k.id&&typeof k.tur==='string'&&['ad','son','sonraki','not'].every(function(a){ return k[a]===undefined||typeof k[a]==='string'; }); })) throw new Error('Kontrol takvimi kayıtları okunamadı. Üzerine yazılmadı.');
    return o;
  }
  function oku(){ return coz(localStorage.getItem(ANAHTAR)); }
  function yaz(o){ try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); } if(window.Esitle) window.Esitle.degisti(); }
  /* Yedek geri yüklenirken kayıtlar silinmez: iki liste birleştirilir, aynı kayıtta son değiştirilen kalır */
  function birlestir(mevcutRaw,gelenRaw){
    var a=coz(mevcutRaw), b=coz(gelenRaw), m={}, sira=[];
    a.list.concat(b.list).forEach(function(k){ if(!m[k.id]){ m[k.id]=k; sira.push(k.id); } else if((k.t||0)>(m[k.id].t||0)) m[k.id]=k; });
    return JSON.stringify({v:1,list:sira.map(function(i){ return m[i]; })});
  }
  function canli(L){ return L.filter(function(k){ return !k.silindi; }); }
  function duzenle(g){ return {fid:g.fid||'',sube:g.sube||'',tur:g.tur||'',ad:String(g.ad||'').trim(),son:g.son||'',ay:String(g.ay==null?'':g.ay).trim(),sonraki:g.sonraki||'',not:String(g.not||'').trim()}; }
  var SIRA_HATASI='Sonraki tarih son kontrol tarihinden önce olamaz. Yeni kontrol yapıldıysa eski “sonraki tarih” alanını güncelleyin veya silin.';
  /* siraSerbest: tarihleri zaten çelişen bir kaydın diğer alanları da düzenlenebilsin */
  function denetle(g,bugun,siraSerbest){
    var k=duzenle(g);
    if(!k.fid) throw new Error('Firma seçin.');
    if(!TURAD[k.tur]) throw new Error('Kontrol veya ölçüm türünü seçin.');
    if(/^diger_/.test(k.tur)&&!k.ad) throw new Error('“Diğer” seçtiğinizde ad yazın.');
    if(k.son&&!gecerli(k.son)) throw new Error('Son kontrol tarihi geçersiz.');
    if(k.son&&k.son>bugun) throw new Error('Son kontrol tarihi bugünden sonra olamaz.');
    if(k.sonraki&&!gecerli(k.sonraki)) throw new Error('Sonraki kontrol tarihi geçersiz.');
    if(!siraSerbest&&celiski(k)) throw new Error(SIRA_HATASI);
    if(k.ay!==''){ if(!/^\d{1,3}$/.test(k.ay)||+k.ay<1||+k.ay>240) throw new Error('Süreyi ay olarak 1 ile 240 arasında bir sayıyla yazın.'); k.ay=+k.ay; }
    return k;
  }
  function yerBilgisi(V,fid,sube){ var u=window.Esitle.yerler(V).anahtar[fid+'|'+sube]; return u?{firma:u.firma,sube:u.sube,sgk:u.sgk}:null; }
  function ekle(V,g,bugun){
    var k=denetle(g,bugun), o=oku(), F=V.firmalar.filter(function(f){ return f.id===k.fid; })[0];
    if(!F) throw new Error('Firma bulunamadı.');
    if(akkurtYer(F.name,k.sube)) throw new Error('Akkurtlar için bu takvimde kayıt tutulmaz.');
    k.id='k'+Date.now().toString(36)+Math.random().toString(36).slice(2,8); k.olusma=k.t=Date.now();
    var y=yerBilgisi(V,k.fid,k.sube); if(y) k.yer=y;
    o.list.push(k); yaz(o); return k.id;
  }
  function guncelle(id,fn){ var o=oku(), k=o.list.filter(function(x){ return x.id===id; })[0]; if(!k) throw new Error('Kayıt bulunamadı.'); fn(k); k.t=Date.now(); yaz(o); return k; }
  /* İki taraf notu farklı yazdıysa ikisi de tutulur */
  function notBirlestir(a,b){ return !a?b:!b?a:a.indexOf(b)>=0?a:b.indexOf(a)>=0?b:a+'\n[Diğer cihazda yazılan]: '+b; }
  /* Yalnız formda değiştirilen alanlar yazılır: form açıkken diğer cihazdan gelen başka alan ezilmez.
     Not hem formda hem diğer cihazda değiştiyse ikisi de tutulur.
     Tarih sırası yalnız bu formda bir tarih değiştirildiyse zorunludur. */
  function degistir(id,acilis,g,bugun){
    var yeni=denetle(g,bugun,true), eski=duzenle(acilis); if(/^\d+$/.test(eski.ay)) eski.ay=+eski.ay;
    var tarihDegisti=yeni.son!==eski.son||yeni.sonraki!==eski.sonraki;
    return guncelle(id,function(k){
      var s=Object.assign({},k); ALAN.forEach(function(a){ if(yeni[a]!==eski[a]) s[a]=yeni[a]; });
      var simdiki=String(k.not||'').trim();
      if(yeni.not!==eski.not&&simdiki!==eski.not) s.not=notBirlestir(yeni.not,simdiki);
      var son=denetle(s,bugun,!tarihDegisti); ALAN.forEach(function(a){ k[a]=son[a]; });
    });
  }

  /* ---- Firma ile bağ ---- */
  function akkurtYer(firma,sube){ return window.Kayit.akkurt(firma||'')||window.Kayit.akkurt(sube||''); }
  /* Listede görünecek kayıtlar. Akkurtlar ve pasif/arşiv yerler dışarıda; firması bu cihazda bulunamayanlar ayrı. */
  function ayir(V,L){
    var fm={}, o={yerli:[],yersiz:[],pasif:0}; V.firmalar.forEach(function(F){ fm[F.id]=F; });
    var Y=window.Esitle.yerler(V);
    canli(L).forEach(function(k){
      var F=fm[k.fid];
      if((F&&akkurtYer(F.name,k.sube))||(k.yer&&akkurtYer(k.yer.firma,k.yer.sube))) return;
      if(!F||!Y.anahtar[k.fid+'|'+k.sube]){ o.yersiz.push(k); return; }
      if(F.pasif||F.arsiv||(k.sube&&F.sbp&&F.sbp[k.sube])){ o.pasif++; return; }
      o.yerli.push(k);
    });
    return o;
  }

  /* Ziyaret hazırlık listesine eklenecek maddeler. gun: ziyaret günü (bilinmiyorsa bugün sayılır). */
  function maddeler(L,fid,sube,gun,bugun){
    var d=gun&&gun>bugun?gun:bugun, out=[];
    canli(L).filter(function(k){ return k.fid===fid&&k.sube===sube; }).forEach(function(k){
      var v=vade(k), a=ad(k);
      if(v.celiski){ out.push({b:'bilgi',tur:'Kontrol veya ölçüm tarihleri kontrol edilmeli',m:a+': '+durumMetni(durum(k,bugun))+' (kontrol takvimi)'}); return; }
      if(!v.d){ out.push({b:'bilgi',tur:'Kontrol veya ölçüm tarihi bilinmiyor',m:a+': sonraki tarih bilinmiyor (kontrol takvimi)'}); return; }
      if(v.d<bugun) out.push({b:'hazirla',tur:'Periyodik kontrol / ölçüm',m:a+': tarihi geçmiş ('+H.vTr(v.d)+') (kontrol takvimi)'});
      else if(v.d<=d) out.push({b:'hazirla',tur:'Periyodik kontrol / ölçüm',m:a+': ziyaret gününe kadar zamanı geliyor ('+H.vTr(v.d)+') (kontrol takvimi)'});
      else if(H.dayNum(v.d)-H.dayNum(bugun)<=YAKIN_GUN) out.push({b:'yaklasan',tur:'Periyodik kontrol / ölçüm (yaklaşıyor)',m:a+': '+H.vTr(v.d)+' (kontrol takvimi)'});
    });
    return out;
  }
  function durumYazi(V,fid,sube){
    try{
      var bugun=H.today(), n={kon:0,gec:0,yak:0}, A=ayir(V,oku().list);
      if(fid){ A.yerli=A.yerli.filter(function(k){ return k.fid===fid&&(k.sube||'')===(sube||''); }); A.yersiz=[]; }
      A.yerli.forEach(function(k){ var s=durum(k,bugun).k; if(n[s]!==undefined) n[s]++; });
      if(!A.yerli.length&&!A.yersiz.length) return 'henüz kayıt yok';
      return n.kon||n.gec||n.yak?[n.kon?n.kon+' kayıtta tarihleri kontrol edin':'',n.gec?n.gec+' gecikmiş':'',n.yak?n.yak+' yaklaşan':''].filter(Boolean).join(' · '):'geciken veya yaklaşan yok';
    }catch(e){ return 'kayıtlar okunamadı'; }
  }

  /* Genel durum: yer bazında geciken/yaklaşan sayısı */
  function say(V){
    var r={gec:0,yak:0,yerler:{}};
    try{ var bugun=H.today(); ayir(V,oku().list).yerli.forEach(function(k){ var s=durum(k,bugun).k; if(s!=='gec'&&s!=='yak') return; r[s]++; var a=k.fid+'|'+(k.sube||''); var y=r.yerler[a]||(r.yerler[a]={fid:k.fid,sube:k.sube||'',gec:0,yak:0}); y[s]++; }); }catch(e){}
    return r;
  }
  /* ---- Ekran ---- */
  var SEC={ara:'',durum:''};
  function sayfa(UI,fid0,sube0){
    var E=UI.E, V=UI.veri(), ana=document.getElementById('ana'), bugun=H.today();
    var YER=fid0?{fid:fid0,sube:(sube0==='~'?'':sube0)||''}:null, YF=YER?UI.firma(YER.fid):null; if(!YF) YER=null;
    UI.sayfa(YER?'Kontrol ve ölçüm: '+UI.firmaAd(YF)+(YER.sube?' · '+YER.sube:''):'Kontrol ve ölçüm takvimi',YER?'Bu yerin periyodik kontrol ve ölçüm tarihleri; gecikenler ve yaklaşanlar burada görünür.':'Periyodik kontrol ve ortam ölçümü tarihlerini siz yazın; gecikenler ve yaklaşanlar burada görünür.',YER?[['Şube sayfası',UI.panoAdres(YER.fid,YER.sube)]]:[['Program','#prog']]);
    var o; try{ o=oku(); }catch(e){ ana.appendChild(E('p','bilgi uyari',e.message)); return; }
    ana.appendChild(E('p','not','Uygulamada hazır yasal süre yoktur. Süreyi veya sonraki tarihi raporunuza ve güncel mevzuata göre siz yazın. Akkurtlar ve sağlık muayeneleri bu takvimde yoktur.'));
    ana.appendChild(E('p','not',window.KontrolEsit.not_()+' Yeni uygulamadan alınan yedeğe girer; eski uygulamanın yedeğine girmez.'));
    if(!window.Kayit.onayli()) return;
    function dugme(metin,fn,sinif){ var b=E('button',sinif||'dugme',metin); b.type='button'; b.addEventListener('click',fn); return b; }
    var ust=E('div','islemler'); ana.appendChild(ust);
    var formYeri=E('div'); ana.appendChild(formYeri);
    ust.appendChild(dugme('+ Kontrol veya ölçüm ekle',function(){ form(null); },'dugme ana'));
    if(YER){
      var SET_M=[['elektrik'],['topraklama'],['yangin_tesisat'],['sondurucu'],['havalandirma'],['aydinlatma'],['termal']];
      var SET_Y=[['elektrik'],['topraklama'],['yangin_tesisat'],['sondurucu'],['havalandirma'],['aydinlatma'],['termal'],['diger_kontrol','Doğalgaz / LPG tesisatı'],['diger_kontrol','Davlumbaz ve yağ filtresi bakımı']];
      var yemMi=false; try{ yemMi=window.FirmaLogo&&window.FirmaLogo.sektor(UI.firmaAd(YF))==='yem'; }catch(e){}
      ust.appendChild(dugme('Standart seti ekle',function(){
        try{
          var mevcut=oku().list.filter(function(k){ return !k.silindi&&k.fid===YER.fid&&(k.sube||'')===YER.sube; }), n=0, set=yemMi?SET_Y:SET_M;
          set.forEach(function(x){ var var_=mevcut.some(function(k){ return k.tur===x[0]&&(k.ad||'')===(x[1]||''); }); if(var_) return; ekle(V,{fid:YER.fid,sube:YER.sube,tur:x[0],ad:x[1]||'',son:'',ay:'',sonraki:'',not:''},bugun); n++; });
          if(!n){ alert('Standart set zaten ekli.'); return; }
          UI.ciz();
        }catch(e){ alert(e.message||String(e)); }
      }));
      ust.appendChild(dugme('Toplu tarih gir',function(){ topluForm(); }));
    }
    function topluForm(){
      formYeri.textContent='';
      var L=oku().list.filter(function(k){ return !k.silindi&&k.fid===YER.fid&&(k.sube||'')===YER.sube; });
      var P=E('div','panel'); formYeri.appendChild(P); P.appendChild(E('h3',null,'Toplu tarih girişi'));
      if(!L.length){ P.appendChild(E('p','not','Bu yerde kayıt yok. Önce “Standart seti ekle” veya “+ Kontrol veya ölçüm ekle” kullanın.')); var kp=dugme('Kapat',function(){ formYeri.textContent=''; }); P.appendChild(kp); return; }
      P.appendChild(E('p','not','Her satıra son kontrol tarihini ve süreyi (ay) yazın; boş bıraktığınız satır değişmez. Sonraki tarih son kontrol + süreden hesaplanır.'));
      var S=[];
      L.forEach(function(k){
        var r=E('div','toplu-satir'); r.appendChild(E('strong',null,ad(k)));
        var iS=document.createElement('input'); iS.type='date'; iS.max=bugun; iS.value=k.son||''; iS.setAttribute('aria-label',ad(k)+' son kontrol tarihi');
        var iA=document.createElement('input'); iA.type='number'; iA.min=1; iA.max=240; iA.inputMode='numeric'; iA.placeholder='süre (ay)'; iA.value=k.ay===''||k.ay==null?'':k.ay; iA.setAttribute('aria-label',ad(k)+' süre ay');
        r.appendChild(iS); r.appendChild(iA); P.appendChild(r); S.push([k,iS,iA]);
      });
      var hata=E('p','bilgi uyari'); hata.hidden=true; P.appendChild(hata);
      var d=E('div','islemler'); P.appendChild(d);
      d.appendChild(dugme('Kaydet',function(){
        try{
          var n=0;
          S.forEach(function(x){ var k=x[0], s1=x[1].value, a1=x[2].value; if(s1===(k.son||'')&&String(a1)===String(k.ay===''||k.ay==null?'':k.ay)) return;
            denetle({fid:k.fid,sube:k.sube,tur:k.tur,ad:k.ad,son:s1,ay:a1,sonraki:'',not:k.not||''},bugun,true); });
          S.forEach(function(x){ var k=x[0], s1=x[1].value, a1=x[2].value; if(s1===(k.son||'')&&String(a1)===String(k.ay===''||k.ay==null?'':k.ay)) return;
            guncelle(k.id,function(y){ y.son=s1; y.ay=a1===''?'':+a1; if(s1!==(k.son||'')||a1!=='') y.sonraki=''; }); n++; });
          UI.ciz();
        }catch(e){ hata.textContent=e.message||String(e); hata.hidden=false; }
      },'dugme ana'));
      d.appendChild(dugme('Vazgeç',function(){ formYeri.textContent=''; }));
    }

    function form(kayit){
      formYeri.textContent='';
      /* Liste eski kalmış olabilir (form açıkken eşitleme geldiyse): form kaydın şimdiki haliyle açılır */
      if(kayit){ try{ kayit=oku().list.filter(function(x){ return x.id===kayit.id; })[0]||kayit; }catch(e){} }
      var acilis=kayit?Object.assign({},kayit):null;
      var f=E('form','bilgi form'); f.id='kontrol-form'; f.noValidate=true; formYeri.appendChild(f);
      f.appendChild(E('b',null,kayit?'Kaydı düzenle':'Yeni kayıt'));
      function alan(baslik,x,not){ var l=E('label'); l.appendChild(E('span',null,baslik)); l.appendChild(x); if(not) l.appendChild(E('small',null,not)); f.appendChild(l); return x; }
      function giris(tip,deger,id){ var i=E('input'); i.type=tip; i.value=deger==null?'':deger; i.id=id; return i; }
      function secenek(s,v,y){ var op=E('option',null,y); op.value=v; s.appendChild(op); return op; }
      var sF=E('select'), sS=E('select'), sT=E('select'); sF.id='k-firma'; sS.id='k-sube'; sT.id='k-tur';
      if(!kayit){
        secenek(sF,'','Firma seçin');
        V.firmalar.filter(function(F){ return !F.pasif&&!F.arsiv&&!window.Kayit.akkurt(F.name); }).map(function(F){ return [F.id,UI.firmaAd(F)]; })
          .sort(function(a,b){ return a[1].localeCompare(b[1],'tr'); }).forEach(function(x){ secenek(sF,x[0],x[1]); });
        alan('Firma',sF); alan('Şube',sS);
        var subeDoldur=function(){ sS.textContent=''; var F=UI.firma(sF.value); if(!F){ secenek(sS,'','Önce firma seçin'); return; }
          UI.birimler(F).filter(function(u){ return !window.Kayit.akkurt(u.sube||'')&&!(u.sube&&F.sbp&&F.sbp[u.sube]); }).forEach(function(u){ secenek(sS,u.sube,u.ad); }); };
        sF.addEventListener('change',subeDoldur); subeDoldur();
        if(YER){ sF.value=YER.fid; subeDoldur(); sS.value=YER.sube; if(sF.value===YER.fid){ sF.disabled=true; sS.disabled=true; } }
      } else { var F0=UI.firma(kayit.fid); f.appendChild(E('p',null,F0?UI.firmaAd(F0)+(kayit.sube?' · '+kayit.sube:''):'Firması bu cihazda bulunamadı')); }
      secenek(sT,'','Tür seçin');
      TURLER.forEach(function(g){ var og=E('optgroup'); og.label=g[0]; sT.appendChild(og); g[1].forEach(function(t){ secenek(og,t[0],t[1]); }); });
      sT.value=kayit?kayit.tur:''; alan('Tür',sT);
      var iAd=alan('Ad veya yer (isteğe bağlı)',giris('text',kayit&&kayit.ad,'k-ad'),'Örnek: depo kompresörü. “Diğer” seçerseniz zorunlu. Kişi adı yazmayın.');
      var iSon=alan('Son kontrol tarihi',giris('date',kayit&&kayit.son,'k-son')); iSon.max=bugun;
      var iAy=alan('Süre (ay)',giris('number',kayit&&kayit.ay,'k-ay'),'Örnek: 12. Bilmiyorsanız boş bırakın.'); iAy.min=1; iAy.max=240; iAy.inputMode='numeric';
      var iSonraki=alan('Raporda yazan sonraki tarih (isteğe bağlı)',giris('date',kayit&&kayit.sonraki,'k-sonraki'),'Yazarsanız süre yerine bu tarih geçerli olur.');
      if(kayit){ var bd=E('button','dugme','Bugün yapıldı'); bd.type='button'; bd.title='Son kontrol tarihine bugünü yazar; kaydetmek için Kaydet’e basın.'; bd.addEventListener('click',function(){ iSon.value=bugun; if(iAy.value||(iSonraki.value&&iSonraki.value<=bugun)) iSonraki.value=''; }); iSon.parentNode.insertBefore(bd,iSon.nextSibling); }
      var iNot=E('textarea'); iNot.rows=2; iNot.id='k-not'; iNot.value=(kayit&&kayit.not)||''; alan('Not (isteğe bağlı)',iNot,'Kişi adı veya sağlık bilgisi yazmayın.');
      var onizle=E('p','not'); onizle.id='k-onizle'; onizle.setAttribute('role','status'); f.appendChild(onizle);
      function hesapla(){ var v=vade({son:iSon.value,ay:+iAy.value,sonraki:iSonraki.value}); onizle.textContent=v.d?durumMetni(durum({son:iSon.value,ay:+iAy.value,sonraki:iSonraki.value},bugun)):'Bu bilgilerle sonraki tarih hesaplanamıyor.'; }
      [iSon,iAy,iSonraki].forEach(function(x){ x.addEventListener('input',hesapla); }); hesapla();
      var hata=E('p','hata'); hata.setAttribute('role','alert'); f.appendChild(hata);
      var d=E('div','islemler'); f.appendChild(d);
      var kaydet=E('button','dugme ana','Kaydet'); kaydet.type='submit'; d.appendChild(kaydet);
      d.appendChild(dugme('Vazgeç',function(){ UI.ciz(); }));
      if(kayit) d.appendChild(dugme('Kaydı sil',function(){
        if(!confirm('“'+ad(kayit)+'” kaydı silinsin mi? Sayfanın altındaki “Silinenler” bölümünden geri alabilirsiniz.')) return;
        try{ guncelle(kayit.id,function(x){ x.silindi=Date.now(); }); UI.ciz(); }catch(e){ hata.textContent=e.message||String(e); }
      }));
      f.addEventListener('submit',function(ev){
        ev.preventDefault(); hata.textContent='';
        try{
          if(iAy.validity&&iAy.validity.badInput) throw new Error('Süreyi sayı olarak yazın.');
          if((iSon.validity&&iSon.validity.badInput)||(iSonraki.validity&&iSonraki.validity.badInput)) throw new Error('Tarih eksik veya geçersiz.');
          var g={fid:kayit?kayit.fid:sF.value,sube:kayit?kayit.sube:sS.value,tur:sT.value,ad:iAd.value,son:iSon.value,ay:iAy.value,sonraki:iSonraki.value,not:iNot.value};
          if(kayit) degistir(kayit.id,acilis,g,bugun); else ekle(V,g,bugun);
          UI.ciz();
        }catch(e){ hata.textContent=e.message||String(e); }
      });
      f.scrollIntoView({block:'start'});
    }

    var A=ayir(V,o.list);
    var ara=E('input','ara'); ara.type='search'; ara.placeholder='Firma, şube veya kontrol ara'; ara.setAttribute('aria-label','Ara'); ara.value=SEC.ara; ana.appendChild(ara);
    var cipler=E('div','cipler'); cipler.setAttribute('role','group'); cipler.setAttribute('aria-label','Duruma göre süz'); ana.appendChild(cipler);
    var yer=E('div'); ana.appendChild(yer);
    var satirlar=A.yerli.filter(function(k){ return !YER||(k.fid===YER.fid&&(k.sube||'')===YER.sube); }).map(function(k){
      var F=UI.firma(k.fid), yerAd=UI.firmaAd(F)+(k.sube?' · '+k.sube:'');
      return {k:k,s:durum(k,bugun),yer:yerAd};
    }).sort(function(a,b){ return (a.s.d||'9999')<(b.s.d||'9999')?-1:(a.s.d||'9999')>(b.s.d||'9999')?1:a.yer.localeCompare(b.yer,'tr'); });
    function satirDugme(k,baslik,alt,rozet){
      var b=E('button','evrak-satir'); b.type='button'; b.setAttribute('data-kayit',k.id);
      var a=E('span','evrak-ad'); a.appendChild(E('b',null,baslik)); alt.filter(Boolean).forEach(function(y){ a.appendChild(E('small',null,y)); }); b.appendChild(a);
      if(rozet) b.appendChild(E('span','rozet '+rozet[1],rozet[0]));
      b.addEventListener('click',function(){ form(k); }); return b;
    }
    function ciz(){
      cipler.textContent=''; yer.textContent='';
      var q=H.trd(SEC.ara.trim()), uyan=satirlar.filter(function(x){ return !q||H.trd(x.yer+' '+ad(x.k)).indexOf(q)>=0; });
      [['','Hepsi']].concat(DURUM.map(function(d){ return [d[0],d[2]]; })).forEach(function(d){
        var n=uyan.filter(function(x){ return !d[0]||x.s.k===d[0]; }).length;
        var b=E('button','cip',d[1]+' ('+n+')'); b.type='button'; b.setAttribute('data-suz',d[0]); b.setAttribute('aria-pressed',SEC.durum===d[0]?'true':'false');
        b.addEventListener('click',function(){ SEC.durum=d[0]; ciz(); }); cipler.appendChild(b);
      });
      var bos=true;
      DURUM.forEach(function(d){
        if(SEC.durum&&SEC.durum!==d[0]) return;
        var L=uyan.filter(function(x){ return x.s.k===d[0]; }); if(!L.length) return; bos=false;
        yer.appendChild(E('h2',null,d[1]+' ('+L.length+')'));
        var kutu=E('div','evrak-liste'); kutu.setAttribute('data-grup',d[0]); yer.appendChild(kutu);
        L.forEach(function(x){ kutu.appendChild(satirDugme(x.k,ad(x.k),[x.yer,durumMetni(x.s),x.k.son?'son kontrol: '+H.vTr(x.k.son):'',x.k.not?'not: '+x.k.not:''],[d[2],d[3]])); });
      });
      if(bos) yer.appendChild(E('p','bilgi',satirlar.length?'Bu seçime uyan kayıt yok.':'Henüz kayıt yok. “+ Kontrol veya ölçüm ekle” ile başlayın.'));
    }
    ara.addEventListener('input',function(){ SEC.ara=ara.value; ciz(); });
    ciz();
    if(!YER&&A.pasif) ana.appendChild(E('p','not','Pasif veya arşivdeki yerlere ait '+A.pasif+' kayıt listelenmiyor; silinmedi.'));

    if(!YER&&A.yersiz.length){
      ana.appendChild(E('h2',null,'Firması bu cihazda bulunamayanlar ('+A.yersiz.length+')'));
      ana.appendChild(E('p','not','Elle eklenen firmalar diğer cihaza geçmez. Doğru yeri biliyorsanız seçip bağlayın.'));
      A.yersiz.forEach(function(k){
        var kart=E('div','bilgi form'); kart.setAttribute('data-yersiz',k.id); ana.appendChild(kart);
        kart.appendChild(E('b',null,ad(k))); kart.appendChild(E('p','not',(k.yer?k.yer.firma+(k.yer.sube?' · '+k.yer.sube:'')+' · ':'')+durumMetni(durum(k,bugun))));
        var l=E('label'), s=E('select'); l.appendChild(E('span',null,'Firma / şube')); l.appendChild(s); kart.appendChild(l);
        var L=[]; V.firmalar.forEach(function(F){ if(window.Kayit.akkurt(F.name)) return; UI.birimler(F).forEach(function(u){ if(!window.Kayit.akkurt(u.sube||'')) L.push({fid:u.fid,sube:u.sube,ad:UI.firmaAd(F)+(u.sube?' · '+u.sube:'')}); }); });
        L.sort(function(a,b){ return a.ad.localeCompare(b.ad,'tr'); });
        [{ad:'Seçin'}].concat(L).forEach(function(u,i){ var op=E('option',null,u.ad); op.value=i?String(i-1):''; s.appendChild(op); });
        kart.appendChild(dugme('Bu yere bağla',function(){
          var u=L[s.value]; if(s.value===''||!u||!confirm('Kayıt “'+u.ad+'” yerine bağlansın mı?')) return;
          try{ guncelle(k.id,function(x){ x.fid=u.fid; x.sube=u.sube; var y=yerBilgisi(V,u.fid,u.sube); if(y) x.yer=y; }); UI.ciz(); }catch(e){ alert(e.message||e); }
        },'dugme ana'));
      });
    }

    var sil=o.list.filter(function(k){ return k.silindi; }).sort(function(a,b){ return b.silindi-a.silindi; });
    if(sil.length){
      var det=E('details'); det.appendChild(E('summary',null,'Silinenler ('+sil.length+')')); ana.appendChild(det);
      sil.forEach(function(k){
        var b=E('button','satir'); b.type='button'; b.appendChild(E('b',null,ad(k))); b.appendChild(E('span',null,(k.yer?k.yer.firma+(k.yer.sube?' · '+k.yer.sube:'')+' · ':'')+'geri almak için dokunun'));
        b.addEventListener('click',function(){ if(!confirm('“'+ad(k)+'” geri alınsın mı?')) return; try{ guncelle(k.id,function(x){ delete x.silindi; }); UI.ciz(); }catch(e){ alert(e.message||e); } });
        det.appendChild(b);
      });
    }
  }

  return {ANAHTAR:ANAHTAR,TURLER:TURLER,coz:coz,oku:oku,birlestir:birlestir,vade:vade,durum:durum,ayEkle:ayEkle,ad:ad,ekle:ekle,degistir:degistir,guncelle:guncelle,ayir:ayir,maddeler:maddeler,durumYazi:durumYazi,say:say,sayfa:sayfa};
})();
