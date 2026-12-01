/* Elle uygunsuzluk kapatma işareti. Teksen'e bir şey gönderilmez; kayıtlı Teksen verisi (teksen-takip) DEĞİŞTİRİLMEZ.
   Yalnız kendi kaydını (kigu-uygkapat-v1) yazar. İşaret, veri okunurken (veri.js) kopyanın üzerine uygulanır; böylece bütün sayfalar aynı kuralı kullanır.
   Uygunsuzluk tanımı ve sorumlu bilgisi bu kayda kopyalanmaz. Akkurtlar için işaret konmaz ve uygulanmaz. */
window.UygKapat=(function(){
  var ANAHTAR='kigu-uygkapat-v1';

  /* ---- Kayıt ---- */
  function nesne(x){ return !!x&&typeof x==='object'&&!Array.isArray(x); }
  function coz(raw){
    if(!raw) return {v:1,list:[]};
    var o; try{ o=JSON.parse(raw); }catch(e){ o=null; }
    if(!o||!Array.isArray(o.list)||!o.list.every(function(k){ return nesne(k)&&typeof k.id==='string'&&k.id&&typeof k.tarih==='string'&&['gz','not'].every(function(a){ return k[a]===undefined||typeof k[a]==='string'; }); })) throw new Error('Uygunsuzluk işaretleri okunamadı. Üzerine yazılmadı.');
    return o;
  }
  function oku(){ return coz(localStorage.getItem(ANAHTAR)); }
  function yaz(o){ try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); } if(window.Esitle) window.Esitle.degisti(); }
  function bul(L,id){ return L.filter(function(k){ return k.id===id; })[0]||null; }

  /* İki not farklıysa ikisi de tutulur */
  function notBirlestir(a,b){ a=a||''; b=b||''; return !a?b:!b?a:a.indexOf(b)>=0?a:b.indexOf(a)>=0?b:a+'\n[Diğer cihazda yazılan]: '+b; }
  /* Yedek geri yüklenirken işaretler silinmez: iki liste birleştirilir, aynı kayıtta son işlem kalır */
  function birlestir(mevcutRaw,gelenRaw){
    var a=coz(mevcutRaw), b=coz(gelenRaw), m={}, sira=[];
    a.list.concat(b.list).forEach(function(k){
      var o=m[k.id]; if(!o){ m[k.id]=k; sira.push(k.id); return; }
      var yeni=(k.it||0)>(o.it||0)||((k.it||0)===(o.it||0)&&(k.t||0)>(o.t||0))?k:o, eski=yeni===k?o:k;
      m[k.id]=Object.assign({},yeni,{not:notBirlestir(yeni.not,eski.not),t:Math.max(o.t||0,k.t||0)});
    });
    return JSON.stringify({v:1,list:sira.map(function(i){ return m[i]; })});
  }

  /* ---- Teksen kaydı işaretten sonra güncellenmiş mi ---- */
  /* "2026-12-01 10:20:30", "2026-12-01T10:20" ya da "01.12.2026 10:20" -> sıralanabilir 14 rakam; tanınmazsa '' */
  function zaman(s){
    s=String(s==null?'':s).trim(); var y,a,g,r, m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(.*)$/);
    if(m){ y=m[1]; a=m[2]; g=m[3]; r=m[4]; }
    else { m=s.match(/^(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})(.*)$/); if(!m) return ''; y=m[3]; a=m[2]; g=m[1]; r=m[4]; }
    var h=r.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?/), iki=function(x){ return ('0'+(x||0)).slice(-2); };
    return y+iki(a)+iki(g)+(h?iki(h[1])+h[2]+iki(h[3]):'000000');
  }
  /* Yalnız Teksen'deki güncelleme işaretteki halden YENİYSE doğru: eski Teksen verisi olan cihazda uyarı çıkmaz.
     Zaman biçimi tanınmazsa ve yazı farklıysa emin olunamaz, kontrol istenir. Zaman bilgisi yoksa anlaşılamaz. */
  function guncellenmis(simdi,isaretteki){
    var s=String(simdi||''), i=String(isaretteki||''); if(!s||!i||s===i) return false;
    var a=zaman(s), b=zaman(i); return a&&b?a>b:true;
  }

  /* Saf hesap: Teksen uygunsuzluk listesinin işaretler uygulanmış KOPYASI. Girdi değişmez.
     elle: açık sayılmaz. elleKontrol: açık sayılır, işaretin kontrol edilmesi istenir. Teksen'de kapalı/silinmiş kayıtta işaret etkisizdir. */
  function isle(uyg,list,haric){
    var m={}; list.forEach(function(k){ if(!k.silindi) m[k.id]=k; });
    return uyg.map(function(u){
      var k=m[String(u.id)]; if(!k||u.state!=='acik'||(haric&&haric(u.sicil))) return u;
      if(guncellenmis(u.guncellemeZ,k.gz)) return Object.assign({},u,{elleKontrol:true});
      return Object.assign({},u,{state:'kapali',kapatma:k.tarih,elle:{tarih:k.tarih}});
    });
  }
  function akkurtMu(firmalar,data){
    var T=window.Teksen, ak=function(a){ return /AKKURT/i.test(a||''); }, bizim=T.akkurtSiciller(firmalar,{firms:data.f,meta:data.meta}), r={};
    data.f.forEach(function(x){ if(ak(x.ad)||ak(x.sube)||bizim(x.sicil)) r[x.sicil]=1; });
    return function(sicil){ return !!r[sicil]||bizim(sicil); };
  }
  /* veri.js çağırır. data.uTeksen: Teksen'deki hal; data.u: işaretler uygulanmış hal.
     Bir kaydın bağlı olduğu firma ya da şube Akkurtlar ise o kayda işaret uygulanmaz. */
  function uygula(v){
    var data=v.data; if(!data.uTeksen) data.uTeksen=data.u;
    var L; try{ L=oku().list; }catch(e){ if(v.hata.indexOf(e.message)<0) v.hata.push(e.message); data.u=data.uTeksen; return; }
    if(!L.length){ data.u=data.uTeksen; return; }
    var temel=akkurtMu(v.firmalar,data), byId={}; v.firmalar.forEach(function(F){ byId[F.id]=F; });
    data.u=isle(data.uTeksen,L,function(sicil){
      var l=v.lk.byRec[sicil], F=l&&byId[l.fid];
      return temel(sicil)||!!(F&&/AKKURT/i.test(F.name||''))||!!(l&&/AKKURT/i.test(l.sube||''));
    });
  }

  /* ---- İşlemler ---- */
  function gecerliGun(s){ if(!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false; var d=new Date(s+'T00:00:00Z'); return !isNaN(d)&&d.toISOString().slice(0,10)===s; }
  function denetle(u,tarih,bugun){
    var H=window.Hesap;
    if(!gecerliGun(tarih)) throw new Error('Kapatma tarihini seçin.');
    if(tarih>bugun) throw new Error('Kapatma tarihi gelecekte olamaz.');
    var t=window.Teksen.gunOku(u.tespit); if(t&&tarih<t) throw new Error('Kapatma tarihi tespit tarihinden ('+H.vTr(t)+') önce olamaz.');
  }
  /* acilis: form açıldığında kayıtlı olan not. Form açıkken diğer cihazdan not geldiyse ezilmez. */
  function isaretle(u,tarih,not,acilis,bugun){
    denetle(u,tarih,bugun);
    var o=oku(), id=String(u.id), k=bul(o.list,id), simdi=Date.now(), yazilan=String(not||'').trim(), son=yazilan;
    if(k){
      var kayitli=k.not||'', ac=acilis||'';
      if(kayitli!==ac) son=yazilan===ac?kayitli:notBirlestir(yazilan,kayitli);
    } else { k={id:id}; o.list.push(k); }
    k.tarih=tarih; k.gz=String(u.guncellemeZ||''); k.not=son; k.it=Math.max(simdi,(k.it||0)+1); k.t=k.it; delete k.silindi;
    yaz(o);
  }
  /* Kaldırma bir işarettir: kayıt silinmez, böylece diğer cihaza da geçer */
  function kaldir(id){
    var o=oku(), k=bul(o.list,String(id)); if(!k) return;
    k.silindi=Date.now(); k.it=Math.max(k.silindi,(k.it||0)+1); k.t=k.it; yaz(o);
  }
  function kayit(id){ return bul(oku().list,String(id)); }
  /* Sayfalardaki ortak açıklama; işaret yoksa boş */
  function sayim(L){ var a={elle:0,kontrol:0}; L.forEach(function(u){ if(u.elle) a.elle++; if(u.elleKontrol) a.kontrol++; }); return a; }
  function yazi(a){ return [a.elle?a.elle+' sizin işaretinizle kapalı (Teksen’de açık)':'',a.kontrol?a.kontrol+' işaret kontrol edilmeli':''].filter(Boolean).join(' · '); }

  /* ---- İşaretleme formu (şube panosundaki pencerede) ---- */
  function formAc(UI,u,bitti,geri){
    var E=UI.E, H=window.Hesap, bugun=H.today(), ic=UI.pencere('Uygunsuzluk'), k;
    try{ k=kayit(u.id); }catch(e){ ic.appendChild(E('p','hata',e.message)); return; }
    var canli=k&&!k.silindi, T=window.Teksen;
    function gun(x){ var g=T.gunOku(x); return g?H.vTr(g):(String(x||'').trim()||'yok'); }
    ic.appendChild(E('p',null,u.tanim||'(tanım yok)'));
    ic.appendChild(E('p','not','Tespit: '+gun(u.tespit)+' · Termin: '+gun(u.termin)+(u.onem?' · Önem: '+u.onem:'')+' · Teksen’de açık'));
    if(u.elleKontrol) ic.appendChild(E('p','dikkat','Bu kayıt Teksen’de işaretinizden sonra güncellenmiş. Şu an açık sayılıyor. Yerinde kontrol edin; hâlâ kapalıysa yeniden işaretleyin, değilse işareti kaldırın.'));
    ic.appendChild(E('p','not','İşaret yalnız bu uygulamada geçerlidir. Teksen’e bir şey gönderilmez; eski uygulama kaydı açık gösterir.'));
    var f=E('form','form');
    function alan(ad,el){ var l=E('label'); l.appendChild(E('span',null,ad)); l.appendChild(el); f.appendChild(l); return el; }
    var t=E('input'); t.type='date'; t.max=bugun; t.value=canli&&!u.elleKontrol?k.tarih:bugun; var ilkTespit=T.gunOku(u.tespit); if(ilkTespit) t.min=ilkTespit; alan('Kapatma tarihi',t);
    var n=E('textarea'); n.rows=4; n.value=k?k.not||'':''; alan('Not (isteğe bağlı; ad soyad veya sağlık bilgisi yazmayın)',n);
    var acilis=k?k.not||'':'', hata=E('p','hata'); hata.setAttribute('role','alert'); f.appendChild(hata);
    var b=E('button','dugme ana',u.elleKontrol?'Yeniden kapalı işaretle':(canli?'Değişikliği kaydet':'Kapatıldı olarak işaretle')); b.type='submit'; f.appendChild(b);
    f.addEventListener('submit',function(ev){ ev.preventDefault(); try{ isaretle(u,t.value,n.value,acilis,H.today()); }catch(e){ hata.textContent=e.message||String(e); return; } bitti(); });
    ic.appendChild(f);
    var alt=E('div','islemler');
    if(canli){ var s=E('button','dugme','İşareti kaldır'); s.type='button'; s.addEventListener('click',function(){ if(!confirm('İşaret kaldırılsın mı? Kayıt yeniden açık sayılır.')) return; try{ kaldir(u.id); }catch(e){ hata.textContent=e.message||String(e); return; } bitti(); }); alt.appendChild(s); }
    var g=E('button','dugme','Geri'); g.type='button'; g.addEventListener('click',geri); alt.appendChild(g);
    ic.appendChild(alt);
  }

  return {ANAHTAR:ANAHTAR,coz:coz,oku:oku,birlestir:birlestir,notBirlestir:notBirlestir,zaman:zaman,guncellenmis:guncellenmis,isle:isle,uygula:uygula,isaretle:isaretle,kaldir:kaldir,kayit:kayit,sayim:sayim,yazi:yazi,formAc:formAc};
})();
