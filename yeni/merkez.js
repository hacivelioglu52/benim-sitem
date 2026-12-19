/* Merkez: ana sayfadaki 6 alanın sayfaları (Bugün, Evrak, Eğitim, Teksen).
   Bugünün ziyaret yerleri Teksen aylık planından gelir (program.js + hazirlik.js). Hiçbir kaydı YAZMAZ, DEĞİŞTİRMEZ, SİLMEZ.
   Bu sayfalar yalnız mevcut sayfalara yönlendirir; yeni veri tutmaz. */
window.Merkez=(function(){
  var H=window.Hesap;
  var AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  var GUN=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];

  function tarihYazi(iso){
    var d=new Date(Date.UTC(+iso.slice(0,4),+iso.slice(5,7)-1,+iso.slice(8,10)));
    return (+iso.slice(8,10))+' '+AY[+iso.slice(5,7)-1]+' '+iso.slice(0,4)+' '+GUN[d.getUTCDay()];
  }
  function oge(UI,yer,o){
    var x=UI.E(o.href?'a':'button','ana-kart'+(o.ton?' '+o.ton:'')); if(o.href) x.href=o.href; else{ x.type='button'; x.addEventListener('click',o.tik); }
    x.appendChild(UI.E('b',null,o.ad)); if(o.alt) x.appendChild(UI.E('span',null,o.alt)); yer.appendChild(x); return x;
  }
  /* baslik boşsa başlıksız; kapali=true ise "Diğer araçlar" gibi açılır grup */
  function liste(UI,baslik,ogeler,not,kapali){
    var E=UI.E, ana=document.getElementById('ana'), kap=ana;
    if(kapali){ kap=E('details','ana-diger'); kap.appendChild(E('summary',null,baslik+' ('+ogeler.length+')')); ana.appendChild(kap); }
    else if(baslik) kap.appendChild(E('h2','ana-baslik',baslik));
    if(not) kap.appendChild(E('p','not',not));
    var l=E('div','ana-izgara'); kap.appendChild(l);
    ogeler.forEach(function(o){ oge(UI,l,o); });
  }

  /* ---- Program (ziyaret işlerinin merkezi) ---- */
  function prog(UI){
    var V=UI.veri();
    UI.sayfa('Program','Ziyaret ve takip işleri.');
    var g=UI.izgara();
    UI.kutu(g,{ad:'Bugün',alt:window.Hazirlik.durumYazi(V),href:'#bugun'});
    UI.kutu(g,{ad:'Takvim',alt:'hafta ve ay görünümü',href:'#takvim'});
    UI.kutu(g,{ad:'Genel kontrol',alt:'evde veya ofiste: tüm eksik ve gecikenler',href:'#uyarilar'});
    UI.kutu(g,{ad:'Yeni ziyaret',alt:'yeni firma veya şube için sırayla',href:'#yeni'});
    UI.kutu(g,{ad:'Rapor al',alt:'şubenin eksik evrak, uygunsuzluk, kalan işleri; PDF/Excel/Word',href:'#raporlar'});
  }

  /* ---- Bugün: yalnız bugünün ziyaret yerleri ---- */
  function bugunYerleri(V,gun){
    var t=H.today(), R=window.Program.hesapla(V,t), L=window.Hazirlik.liste(R,gun,gun,t);
    return {L:L,yerler:L.gelecek.concat(L.kacan||[],L.yapilan||[]).filter(function(x){ return x.d===gun; })};
  }
  function gunKay(iso,n){ var d=new Date(Date.UTC(+iso.slice(0,4),+iso.slice(5,7)-1,+iso.slice(8,10)+n)); return d.toISOString().slice(0,10); }
  function bugun(UI,gun){
    var E=UI.E, V=UI.veri(), ana=document.getElementById('ana'), bg=/^\d{4}-\d{2}-\d{2}$/.test(gun||'')?gun:H.today(), bugunIso=H.today();
    UI.sayfa(bg===bugunIso?'Bugün':'Program günü',tarihYazi(bg),[['Program','#prog']]);
    var nav=E('div','islemler'); nav.setAttribute('role','group'); nav.setAttribute('aria-label','Gün seç');
    function ok(ad,yazi,hedef){ var b=E('button','dugme',yazi); b.type='button'; b.setAttribute('aria-label',ad); b.addEventListener('click',function(){ location.hash='#bugun'+(hedef===bugunIso?'':'/'+hedef); }); nav.appendChild(b); }
    ok('Önceki gün','‹ Önceki gün',gunKay(bg,-1)); if(bg!==bugunIso) ok('Bugüne dön','Bugün',bugunIso); ok('Sonraki gün','Sonraki gün ›',gunKay(bg,1));
    var dp=document.createElement('input'); dp.type='date'; dp.className='bg-tarih'; dp.value=bg; dp.setAttribute('aria-label','Tarih seç'); dp.addEventListener('change',function(){ if(dp.value) location.hash='#bugun'+(dp.value===bugunIso?'':'/'+dp.value); }); nav.appendChild(dp);
    ana.appendChild(nav);
    if(!V.data.f.length){ ana.appendChild(E('p','bilgi','Bu tarayıcıda kayıtlı Teksen verisi yok. Önce Teksen alanından veri alın.')); return; }
    var B=bugunYerleri(V,bg), yerler=B.yerler.slice(), ortak=window.Hazirlik.hazirVeri(V,bugunIso);
    var ek=ekstraOku(bg), var_={}; yerler.forEach(function(x){ var_[x.sicil]=1; });
    ek.forEach(function(s){ if(var_[s]) return; V.data.f.forEach(function(r){ if(r.sicil===s) yerler.push({sicil:s,ad:H.yerAd(r),ekstra:true}); }); });
    if(!yerler.length){
      ana.appendChild(E('p','bilgi',B.L.plansizAy.length?'Bu ayın Teksen ziyaret planı bu cihazda yok. Teksen alanından “Aylık ziyaret planını al”a basın.':'Teksen planına göre bugün ziyaret edilecek yer yok.'));
    } else if(yerler.every(function(x){ return x.tahmin; })) ana.appendChild(E('p','not','Bu ayın planı bu cihazda yok; yerler son hizmet kaydına göre tahmin edildi.'));
    var gz=UI.izgara();
    yerler.forEach(function(x){
      var M=null; try{ var hz=window.Hazirlik.hazirlik(V,x.sicil,bg,bugunIso,ortak); M=hz?hz.maddeler:null; }catch(e){}
      var eksik=M?M.filter(function(m){ return m.b==='hazirla'||m.b==='yerinde'; }).length:0;
      UI.kutu(gz,{sayi:M?eksik:'',ad:x.ad||x.sicil,alt:(x.ekstra?'ekstra ziyaret':(eksik?'yapılacak iş':'')),ton:eksik?'uyari':'',href:'#isler/'+encodeURIComponent(x.sicil)});
    });
    UI.kutu(gz,{ad:'Ziyaret ekle',alt:'sistemden firma ve şube seç',tik:function(){ ekstraPencere(UI,V,bg); }});
    if(ek.length) UI.kutu(gz,{ad:'Eklenenleri kaldır',alt:ek.length+' ekstra ziyaret',tik:function(){ ekstraKaldir(UI,V,bg); }});
  }
  var EK='kigu-ekstra';
  function ekstraOku(bg){ try{ var o=JSON.parse(localStorage.getItem(EK)||'{}'); return (o[bg]||[]).slice(); }catch(e){ return []; } }
  function ekstraYaz(bg,L){ try{ var o=JSON.parse(localStorage.getItem(EK)||'{}'); Object.keys(o).forEach(function(k){ if(k<H.today()) delete o[k]; }); o[bg]=L; localStorage.setItem(EK,JSON.stringify(o)); }catch(e){} }
  function ekstraPencere(UI,V,bg){
    var E=UI.E, p=UI.pencere('Ziyaret ekle');
    p.appendChild(E('p','not','Bugünün listesine eklenir; Teksen planı değişmez. Yalnız bu telefonda durur.'));
    var G={}, sira=[], gh=H.grupHarita(V.firmalar.map(function(f){ return UI.firmaAd(f); }));
    V.data.f.forEach(function(r){ var l=V.lk.byRec[r.sicil], F=l?UI.firma(l.fid):null, ad=F?UI.firmaAd(F):(r.ad||'(adsız)'), k=gh(ad);
      if(!G[k]){ G[k]={ad:ad,L:[]}; sira.push(k); } G[k].L.push(r); });
    sira.sort(function(x,y){ return G[x].ad.localeCompare(G[y].ad,'tr'); });
    var ust=E('div'); p.appendChild(ust); var li=E('div'); p.appendChild(li);
    function ekle(r){ var L=ekstraOku(bg); if(L.indexOf(r.sicil)<0) L.push(r.sicil); ekstraYaz(bg,L); var kb=document.getElementById('pencere-kapat'); if(kb) kb.click(); window.dispatchEvent(new HashChangeEvent('hashchange')); }
    function satir(ad,fn,alt){ var b=E('button','dugme',ad); b.type='button'; b.style.display='block'; b.style.margin='4px 0'; b.style.width='100%'; b.style.textAlign='left'; if(alt){ b.appendChild(E('small',null,'  '+alt)); } b.addEventListener('click',fn); li.appendChild(b); }
    function firmalar(){
      ust.textContent=''; li.textContent=''; var q=E('input','ara'); q.type='search'; q.placeholder='Firma ara'; q.setAttribute('aria-label','Firma ara'); ust.appendChild(q);
      function ciz(){ li.textContent=''; var a=H.trd(q.value.trim()), n=0;
        sira.forEach(function(k){ var g=G[k]; if(n>=40||(a&&H.trd(g.ad).indexOf(a)<0)) return; n++; satir(g.ad,function(){ if(g.L.length===1) ekle(g.L[0]); else subeler(g); },g.L.length>1?g.L.length+' şube':''); });
        if(!n) li.appendChild(E('p','not','Uyan firma yok.')); }
      q.addEventListener('input',ciz); ciz();
    }
    function subeler(g){
      ust.textContent=''; li.textContent=''; var geri=E('button','dugme','‹ Firmalar'); geri.type='button'; geri.addEventListener('click',firmalar); ust.appendChild(geri); ust.appendChild(E('h3',null,g.ad));
      g.L.slice().sort(function(x,y){ return H.yerSube(x).localeCompare(H.yerSube(y),'tr'); }).forEach(function(r){ satir(H.yerSube(r)||'Merkez',function(){ ekle(r); }); });
    }
    firmalar();
  }

  function ekstraKaldir(UI,V,bg){
    var E=UI.E, p=UI.pencere('Eklenen ziyaretleri kaldır');
    p.appendChild(E('p','not','Yalnız “Ziyaret ekle” ile eklenenler kaldırılır. Teksen planı ve kayıtlar değişmez.'));
    var li=E('div'); p.appendChild(li);
    function ciz(){ li.textContent=''; var L=ekstraOku(bg);
      if(!L.length){ li.appendChild(E('p','not','Eklenen ziyaret kalmadı.')); window.dispatchEvent(new HashChangeEvent('hashchange')); return; }
      L.forEach(function(s){ var r=null; V.data.f.forEach(function(x){ if(x.sicil===s) r=x; });
        var b=E('button','dugme','Kaldır: '+(r?H.yerAd(r):s)); b.type='button'; b.style.display='block'; b.style.margin='4px 0'; b.style.width='100%'; b.style.textAlign='left';
        b.addEventListener('click',function(){ ekstraYaz(bg,ekstraOku(bg).filter(function(x){ return x!==s; })); ciz(); }); li.appendChild(b); }); }
    ciz();
  }

  /* ---- Yeni ziyaret: yeni firma / şube için yapılacaklar ---- */
  var YK='kigu-yeni';
  var ADIM=[['Firma kartını aç ve Teksen’le eşleştir','#firmalar'],['Adres, çalışan sayısı ve tehlike sınıfını yaz',''],['İşyeri hekimi bilgisini al',''],['Çalışan temsilcisini belirle','#depo'],['Acil durum ekiplerini belirle','#depo'],['Personel listesini al','#personel'],['İşbaşı eğitimini ver','#icerik/isbasi'],['Hazır evrakları kontrol et (risk analizi, acil durum, çalışma ve eğitim planı)','#evraklar'],['İlk ziyaret tarihini yaz','']];
  function yeniOku(){ try{ return JSON.parse(localStorage.getItem(YK)||'[]')||[]; }catch(e){ return []; } }
  function yeniYaz(L){ try{ localStorage.setItem(YK,JSON.stringify(L)); }catch(e){} }
  function yeni(UI){
    var E=UI.E, ana=document.getElementById('ana'), V=UI.veri(), L=yeniOku(), enc=encodeURIComponent;
    UI.sayfa('Yeni ziyaret','Yeni firma veya şube için sırayla: önce kaydı aç, sonra yerini seçip adımlara geç.',[['Program','#prog']]);
    ana.appendChild(E('h2',null,'1. Firma veya şube kaydı'));
    var g1=UI.izgara();
    UI.kutu(g1,{ad:'Yeni firma ekle',alt:'adı yazın; bilgiler sonra tamamlanır',tik:function(){ window.__firmaEkleAc=1; location.hash='#firmalar'; }});
    UI.kutu(g1,{ad:'Teksen verisi al',alt:'firma Teksen\'de açıldıysa eşleşir',href:'#tek'});
    ana.appendChild(E('h2',null,'2. Yeri seçin'));
    var sel=E('select'); sel.style.cssText='width:100%;padding:10px;margin:0 0 10px;font-size:1em';
    var o0=document.createElement('option'); o0.value=''; o0.textContent='Firma / şube seçin'; sel.appendChild(o0);
    (V.firmalar||[]).filter(function(F){ return !F.pasif&&!F.arsiv; }).sort(function(a,b){ return UI.firmaAd(a).localeCompare(UI.firmaAd(b),'tr'); }).forEach(function(F){
      var bl=[]; try{ bl=UI.birimler(F); }catch(e){}
      if(!bl.length) bl=[{sube:''}];
      bl.forEach(function(u){ var o=document.createElement('option'); o.value=F.id+'|'+(u.sube||''); o.textContent=UI.firmaAd(F)+(u.sube?' › '+u.sube:''); sel.appendChild(o); }); });
    ana.appendChild(sel);
    var kap=E('div'); ana.appendChild(kap);
    function ciz(){ kap.innerHTML=''; var v=sel.value; if(!v){ kap.appendChild(E('p','not','Yeri seçince adımlar burada açılır.')); return; }
      var i=v.indexOf('|'), fid=v.slice(0,i), sb=v.slice(i+1), f=enc(fid), s1=enc(sb||'~'), s2=enc(sb||'');
      kap.appendChild(E('h2',null,'3. Adımlar'));
      var g=UI.izgara();
      UI.kutu(g,{ad:'1. Şube bilgileri',alt:'adres, çalışan sayısı, tehlike sınıfı, hekim, uzman',href:window.Ortak?window.Ortak.adres(fid,sb):'#ortak'});
      UI.kutu(g,{ad:'2. Personel listesi',alt:'listeyi al veya fotoğraftan oku',href:'#personel/'+f+'/'+s1});
      UI.kutu(g,{ad:'3. Yeni işyeri evrak paketi',alt:'atama, ekip, risk ekibi, işbaşı eğitimi, talimat',href:'#birlikte/'+f+'/'+s1+'/yeni'});
      UI.kutu(g,{ad:'4. Çalışan temsilcisi',alt:'atama ve eğitim birlikte',href:'#birlikte/'+f+'/'+s1+'/temsilci'});
      UI.kutu(g,{ad:'5. İlk ziyaret formu',alt:'yasal atama, saha gezisi, temel dokümanlar, defter',href:'#ziyaret/'+f+'/'+s2});
      UI.kutu(g,{ad:'6. Evrak durumu',alt:'risk, acil durum, çalışma ve eğitim planı',href:'#evrak/'+f+'/'+s1});
    }
    sel.addEventListener('change',ciz); ciz();
    if(L.length){
      var d=E('details','prog-grup'); d.appendChild(E('summary',null,'Eski kayıtlı liste ('+L.length+' yer) — silmeden duruyor'));
      L.forEach(function(y,yi){ var n=Object.keys(y.a).filter(function(k){ return y.a[k]; }).length; d.appendChild(E('p','not',y.ad+' · '+n+'/'+ADIM.length+' adım işaretli'));
        var s2=E('button','dugme','Bu satırı listeden kaldır'); s2.type='button'; s2.addEventListener('click',function(){ if(!confirm('Bu satır listeden kaldırılsın mı?')) return; L.splice(yi,1); yeniYaz(L); window.dispatchEvent(new HashChangeEvent('hashchange')); }); d.appendChild(s2); });
      ana.appendChild(d); }
  }

  /* ---- Bir firmanın bugünkü işleri ---- */
  function firma_yenile(){ window.dispatchEvent(new HashChangeEvent('hashchange')); }
  function firma(UI,sicil){
    var E=UI.E, V=UI.veri(), ana=document.getElementById('ana'), bg=H.today(), l=V.lk.byRec[sicil];
    var rec=null; V.data.f.forEach(function(r){ if(r.sicil===sicil) rec=r; });
    UI.sayfa(rec?H.yerAd(rec):'Firma',tarihYazi(bg),[['Bugün','#bugun']]);
    var g=UI.izgara();
    if(l){
      UI.kutu(g,{ad:'Ziyareti başlat',alt:'adım adım sihirbaz',href:'#ziyaret/'+encodeURIComponent(l.fid)+'/'+encodeURIComponent(l.sube||'')});
      UI.kutu(g,{ad:'Firma panosu',alt:'şube bilgileri ve kayıtlar',href:UI.panoAdres(l.fid,l.sube)});
      UI.kutu(g,{ad:'Personel',alt:'liste ve eğitim durumu',href:'#personel/'+encodeURIComponent(l.fid)+'/'+encodeURIComponent(l.sube||'')});
      if(window.Siklik&&rec){ var sg=window.Siklik.gun(sicil); UI.kutu(g,{ad:'Ziyaret sıklığı',alt:sg?window.Siklik.etiket(sg)+' (senin ayarın)':'Teksen: '+(rec.periyot||'bilinmiyor'),tik:function(){ var tum=[]; V.data.f.forEach(function(r){ var lr=V.lk.byRec[r.sicil]; if(lr&&lr.fid===l.fid) tum.push(r.sicil); }); window.Siklik.pencere(UI,sicil,rec.periyot,function(){ firma_yenile(); },tum); }}); }
    } else ana.appendChild(E('p','bilgi','Bu yer firma kartıyla eşleşmedi; Firmalar alanından eşleştirin.'));
    (function(){
    var M=null; try{ var ortak=window.Hazirlik.hazirVeri(V,bg), hz=window.Hazirlik.hazirlik(V,sicil,bg,bg,ortak); M=hz?hz.maddeler:null; }catch(e){}
    ana.appendChild(E('h2',null,'Yapılması gerekenler'));
    var L=(M||[]).filter(function(m){ return m.b==='hazirla'||m.b==='yerinde'||m.b==='yaklasan'; });
    if(!L.length){ ana.appendChild(E('p','bilgi',M?'Teksen verisine göre eksik görünmüyor.':'Hazırlık bilgisi çıkarılamadı.')); return; }
    var d=E('div','bilgi'); ana.appendChild(d);
    L.forEach(function(m){
      var a=E('a','satir'); a.href=l?window.Sihirbaz.hedef(UI,m,l.fid,l.sube||''):'#evrak'; a.appendChild(E('b',null,m.tur||'Eksik'));
      if(l&&/tatbikat/i.test((m.tur||'')+' '+(m.m||''))){ a.href='#depo/sablon/b-tatbikat'; a.addEventListener('click',function(){ var F=UI.firma&&UI.firma(l.fid), fa=F?UI.firmaAd(F):'', bg=H.today(); if(window.Depo&&window.Depo.onDoldur) window.Depo.onDoldur('b-tatbikat',window.Depo.tatbikatHazir(fa,fa+(l.sube?' '+l.sube:''),bg.slice(8,10)+'.'+bg.slice(5,7)+'.'+bg.slice(0,4),((UI.veri().kisiler||{})[l.fid+'|'+(l.sube||'')]||[])),((UI.veri().kisiler||{})[l.fid+'|'+(l.sube||'')]||[]).filter(function(k){return k&&k.ad;}),{fid:l.fid,sube:l.sube||'',geri:location.hash,ad:fa+(l.sube?' · '+l.sube:'')}); }); }
      var mm=m.tur&&m.m.indexOf(m.tur+': ')===0?m.m.slice(m.tur.length+2):m.m; a.appendChild(E('span',null,(m.b==='yerinde'?'Yerinde bakılacak: ':m.b==='yaklasan'?'Yaklaşıyor: ':'')+mm)); d.appendChild(a);
    });
    })();
    if(l&&window.Depo&&window.Depo.onDoldur){
      var FF=UI.firma(l.fid), fa=FF?UI.firmaAd(FF):(rec?rec.ad:''), mg=fa+(l.sube?' '+l.sube:''), tr=bg.slice(8,10)+'.'+bg.slice(5,7)+'.'+bg.slice(0,4);
      ana.appendChild(E('h2',null,'Atama yazıları')); ana.appendChild(E('p','not','Firma bilgisi gelir; kişi, imza ve yetkili alanları boş kalır, sen yazarsın. PDF yalnız telefona iner.'));
      var ga=UI.izgara(); ga.style.gridTemplateColumns='1fr 1fr';
      ana.appendChild(E('h2',null,'Tatbikat formları'));
      if(window.Tatbikat){ var yk=l.fid+'|'+(l.sube||''), ys=E('select'); ys.style.cssText='width:100%;margin-bottom:8px;padding:8px'; [['','Tatbikat yer türü: şube adından anla (otomatik)'],['avm','Tatbikat yer türü: AVM içi mağaza'],['cadde','Tatbikat yer türü: cadde / sokak mağazası'],['bina','Tatbikat yer türü: iş hanı / plaza / ofis katı'],['mustakil','Tatbikat yer türü: müstakil işyeri / depo / atölye'],['genel','Tatbikat yer türü: genel']].forEach(function(o){ var op=E('option',null,o[1]); op.value=o[0]; ys.appendChild(op); }); ys.value=window.Tatbikat.yerGet(yk); ys.addEventListener('change',function(){ window.Tatbikat.yerSet(yk,ys.value); }); ana.appendChild(ys); }
      var gt=UI.izgara(); gt.style.gridTemplateColumns='1fr 1fr';
      [['Çalışan temsilcisi','b-temsatama'],['Destek elemanı (acil durum)','g-destek'],['Acil durum ekipleri','b-acilekip'],['Engelli refakatçi','g-refe'],['Gebe refakatçi','g-gebe'],['Risk değerlendirme ekibi','b-riskekip'],['Yangın','b-tatbikat','yangin'],['Deprem','b-tatbikat','deprem'],['İşe özgü','b-tatbikat','ozgu'],['İlkyardım','b-tatbikat','ilkyardim']].forEach(function(x){
        UI.kutu(x[1]==='b-tatbikat'?gt:ga,{ad:x[0],tik:function(){ window.Depo.onDoldur(x[1],x[1]==='b-tatbikat'?window.Depo.tatbikatHazir(fa,mg,tr,V.kisiler[l.fid+'|'+(l.sube||'')]||[],x[2],window.Tatbikat?window.Tatbikat.yerGet(l.fid+'|'+(l.sube||'')):''):{'Firma adı':fa,'Firma / işyeri adı':fa,'Mağaza adı':mg,'Tarih':tr,'Hazırlanma tarihi':tr},(V.kisiler[l.fid+'|'+(l.sube||'')]||[]).filter(function(k){ return k&&k.ad; }),{fid:l.fid,sube:l.sube||'',geri:location.hash,ad:fa+(l.sube?' · '+l.sube:'')}); location.hash='#depo/sablon/'+encodeURIComponent(x[1]); }});
      });
    }
  }

  /* ---- Evrak ---- */
  function evrak(UI){
    UI.sayfa('Evrak','Firma evrakları, hazırlanacak evraklar ve raporlar.');
    liste(UI,'Sık kullanılanlar',[
      {ad:'Raporlar',alt:'eksik evrak, uygunsuzluk, kalan işler; PDF, Excel, Word',href:'#raporlar'},
      {ad:'Evrak durumu',alt:'firma belgelerinin bugünkü durumu',href:'#evrak'},
      {ad:'Yıllık plan ve raporlar',alt:'eğitim, çalışma, değerlendirme; PDF, Word, Excel',href:'#yillik'},
      {ad:'Risk değerlendirme (RD)',alt:'risk analizi taslağı',href:'#risk'},
      {ad:'Evrak deposu',alt:'hazır formlar ve kendi evraklarınız',href:'#depo'},
      {ad:'Tatbikat planı ve raporu',alt:'yangın, tahliye veya deprem',href:'#depo/sablon/b-tatbikat'},
      {ad:'Koton yıl sonu raporu',alt:'Koton formu, mağaza başına',href:'#koton'}]);
    liste(UI,'Diğer araçlar',[
      {ad:'Evrak oku',alt:'PDF, fotoğraf veya Excel oku ve düzelt',href:'#evrakoku'},
      {ad:'Resimden yazıya',alt:'fotoğraftan metin çıkar',href:'#ocr'}],null,true);
  }

  /* ---- Eğitim ---- */
  function egitim(UI){
    UI.sayfa('Eğitim','Personel, eğitim belgeleri ve işe özel eğitimler.');
    liste(UI,'',[
      {ad:'Personel ve eğitim durumu',alt:window.Personel.say(UI)+' kişi · kimin eğitimi eksik',href:'#personel'},
      {ad:'Eğitim katılım formu',alt:'PDF; şube personelinden isim alınabilir',href:'#katilim'},
      {ad:'Sınav hazırla',alt:'kişi başına bir sayfa',href:'#sinav'},
      {ad:'Toolbox (iş başı konuşması)',alt:'resimli kısa konular, telefonda ve A4 · '+window.ToolboxVeri.konular.length+' konu',href:'#toolbox'},
      {ad:'Talimatlar',alt:window.TalimatVeri.konular.length?window.TalimatVeri.konular.length+' talimat · A4, imza listesiyle':'iş ve ekipman talimatları (alan hazır)',href:'#talimat'},
      {ad:'Ön test / Son test',alt:'10 soru: temel İSG + sektöre özel, cevap anahtarlı',href:'#ontest'},
      {ad:'Yıllık eğitim planı',alt:'firma toplu ya da şube şube',href:'#yillik/egt'},
      {ad:'Eğitim içerikleri',alt:'işe özel slayt, sınav, form · '+window.EgitimIcerik.konular.length+' konu',href:'#icerik'}]);
  }

  /* ---- Teksen ---- */
  function teksen(UI,tik,son){
    UI.sayfa('Teksen','Teksen’den veri alma, yapıştırma ve yükleme.');
    liste(UI,'',[
      {ad:'Teksen verisi al',alt:son,tik:tik},
      {ad:'Aylık ziyaret planını al',alt:'Bugün alanındaki ziyaret listesi bu plandan gelir',tik:function(){ window.PlanAl.pencere(UI); }},
      {ad:'Teksen eşitlemesi ve iki cihaz',alt:window.Esitle.durumYazi(),ton:window.Esitle.hataVar()?'uyari':'',href:'#esitle'},
      {ad:'Cihaz farkı',alt:'iki cihazı karşılaştır, eksikleri ekle',href:'#fark'},
      {ad:'Ziyaret sıklıkları',alt:'firma ve şubeye göre kendin yaz',href:'#siklik'}]);
  }

  return {yeni:yeni,prog:prog,bugun:bugun,firma:firma,evrak:evrak,egitim:egitim,teksen:teksen};
})();
