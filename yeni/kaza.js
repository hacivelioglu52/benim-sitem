/* İş kazası takibi ve DÖF: kaza kaydı bir kez girilir; tutanak, araştırma, kök neden ve işe dönüş formları bu kayıttan dolar. Kayıtlar bu cihazda durur. */
window.Kaza=(function(){
  var ANAHTAR='kigu-kaza-v1', SONUC=['Ramak kala','Maddi hasar','Hafif yaralanma','Geçici iş göremezlik','Sürekli iş göremezlik','Meslek hastalığı','Ölüm'];
  function coz(ham){ var o=null; try{ o=ham?JSON.parse(ham):null; }catch(e){} if(!o||!Array.isArray(o.list)) o={v:1,list:[]}; return o; }
  function oku(){ return coz(localStorage.getItem(ANAHTAR)); }
  function yaz(o){ try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); } if(window.Esitle) window.Esitle.degisti(); }
  function bugun(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function tr(v){ var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||''); return m?m[3]+'.'+m[2]+'.'+m[1]:(v||''); }
  /* Kazadan sonraki 3 iş günü (cumartesi-pazar sayılmaz; resmî tatil hesaba katılmaz). */
  function sgkSon(t){ var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(t||''); if(!m) return ''; var d=new Date(+m[1],+m[2]-1,+m[3]), n=0; while(n<3){ d.setDate(d.getDate()+1); var g=d.getDay(); if(g!==0&&g!==6) n++; } return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function sgkDurum(k){ if(k.sonuc==='Ramak kala'||!k.tarih) return null; var son=sgkSon(k.tarih); if(k.sgkTarih) return {ok:true,m:'SGK bildirimi: '+tr(k.sgkTarih)+(son&&k.sgkTarih>son?' (süre sonrası: son gün '+tr(son)+')':''),gec:!!(son&&k.sgkTarih>son)}; return {ok:false,m:'SGK bildirimi yapılmadı · son gün '+tr(son)+(son<bugun()?' (SÜRE GEÇMİŞ)':''),gec:son<bugun()}; }
  function acik(k){ return !k.silindi&&k.durum!=='kapali'; }
  function gecmis(k){ return acik(k)&&k.termin&&k.termin<bugun(); }
  function durumYazi(fid,sube){ var L=oku().list.filter(function(k){ return !k.silindi&&(!fid||(k.fid===fid&&(k.sube||'')===(sube||''))); }), a=L.filter(acik).length, g=L.filter(gecmis).length; if(!L.length) return 'kayıt yok'; return a+' açık'+(g?' · '+g+' süresi geçmiş':'')+' · toplam '+L.length; }
  function say(){ var r={acik:0,gec:0,yerler:{}}; try{ oku().list.forEach(function(k){ if(!acik(k)) return; r.acik++; var g=gecmis(k); if(g) r.gec++; var a=k.fid+'|'+(k.sube||''); var y=r.yerler[a]||(r.yerler[a]={fid:k.fid,sube:k.sube||'',acik:0,gec:0}); y.acik++; if(g) y.gec++; }); }catch(e){} return r; }
  var AYAD=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
  /* Seçili yıl için aylık sayı ve özet (kayıtlar: silinmemiş) */
  function istatistik(L,yil){
    var ay=[0,0,0,0,0,0,0,0,0,0,0,0], ram=0, yar=0, gun=0, top=0;
    L.forEach(function(k){ var m=/^(\d{4})-(\d\d)/.exec(k.tarih||''); if(!m||+m[1]!==yil) return; top++; ay[+m[2]-1]++; if(k.sonuc==='Ramak kala') ram++; else if(k.sonuc&&k.sonuc!=='Maddi hasar') yar++; gun+=parseInt(k.gun,10)||0; });
    return {ay:ay,top:top,ram:ram,yar:yar,gun:gun};
  }
  function istatistikKarti(E,L,yil){
    var s=istatistik(L,yil), kart=E('div','panel'); kart.style.margin='8px 0';
    kart.appendChild(E('h3',null,yil+' kaza istatistiği'));
    kart.appendChild(E('p',null,'Toplam kayıt: '+s.top+' · Ramak kala: '+s.ram+' · Yaralanmalı/hastalık: '+s.yar+' · Kayıp iş günü: '+s.gun));
    var mx=Math.max.apply(null,s.ay.concat([1])), cubuk=E('div'); cubuk.style.cssText='display:flex;align-items:flex-end;gap:4px;height:70px;margin-top:6px';
    s.ay.forEach(function(n,i){ var c=E('div'); c.style.cssText='flex:1;text-align:center;font-size:11px;color:var(--soluk,#666)'; var b=E('div'); b.style.cssText='background:'+(n?'#1d4ed8':'#e5e7eb')+';height:'+(n?Math.max(6,Math.round(n/mx*48)):3)+'px;border-radius:3px;margin-bottom:2px'; b.title=AYAD[i]+': '+n; c.appendChild(E('div',null,n?String(n):'')); c.appendChild(b); c.appendChild(E('div',null,AYAD[i])); cubuk.appendChild(c); });
    kart.appendChild(cubuk); return kart;
  }
  function haritalar(k,fa,sube){ var o=haritalar0(k,fa,sube); o['g-kaza']=o['b-kaza']; return o; }
  function haritalar0(k,fa,sube){
    var firma=fa+(sube?' - '+sube:''), t=tr(k.tarih), zt=(t+' '+(k.saat||'')).trim(), nd=k.nedenler||[], ad=k.ad||'', gun=parseInt(k.gun,10)||0;
    return {
      'b-kaza':{'Mağaza / firma adı':firma,'Kaza Geçiren İşçinin Adı Soyadı - TC':ad,'Çalıştığı Firma Adı':fa,'Görev Yaptığı Birim':k.bolum,'Görevi':k.gorev,'Kaza Tarihi ve Saati':zt,'Kazanın Nasıl Olduğu':k.olay},
      'b-arast':{'İşyerinin Adı / Unvanı':firma,'Kazanın meydana geldiği bölüm':k.bolum,'Kaza tarihi ve saati':zt,'Kazazedenin Adı Soyadı':ad,'İşyerindeki Görevi':k.gorev,'Kaza ve olayın tanımlanması':k.olay,'Kaza / Olay sonucu iş göremez gün sayısı':k.gun,'Kazanın sonucu (ramak kala, maddi hasar, hafif yaralanma, geçici / sürekli iş göremezlik, meslek hastalığı, ölüm)':k.sonuc,'Kazanın tekrarını engellemek için planlanan düzeltici-önleyici faaliyetler':k.dof,'Raporun düzenlenme tarihi':tr(bugun())},
      'b-kok':{'İş Kazası Geçiren Personel İsim / Soyisim':ad,'Olayın Gerçekleştiği Şube':sube||fa,'Olayın Konusu':k.konu,'1. Neden':nd[0],'2. Neden':nd[1],'3. Neden':nd[2],'4. Neden':nd[3],'5. Neden':nd[4],'Olayın Gerçek Neden / Nedenleri':k.gercek,'Çözüm Önerileri':k.dof,'Gerçekleştirilen Faaliyetler':k.yapilan},
      'b-donus':{'Mağaza / firma adı':firma,'Adı Soyadı':ad,'Görevi / Unvanı':k.gorev,'Kaza Yeri / Bölümü':k.bolum,'Kaza Tarihi':t,'Kaza Saati':k.saat,'İş Göremezlik Durumu (Var / Yok)':gun>0?'Var':'Yok','Kazanın Oluş Şekli':k.olay,'Eğitimi Veren/Verenler (İş Güvenliği Uzmanı / İş Yeri Hekimi / İşveren Vekili)':'İş Güvenliği Uzmanı'}
    };
  }
  function sayfa(UI,fid0,sube0){
    var E=UI.E, ana=document.getElementById('ana'), V=UI.veri();
    var YER=fid0?{fid:fid0,sube:(sube0==='~'?'':sube0)||''}:null, YF=YER?UI.firma(YER.fid):null; if(!YF) YER=null;
    UI.sayfa(YER?'İş kazası: '+UI.firmaAd(YF)+(YER.sube?' · '+YER.sube:''):'İş kazası takibi','Kazayı bir kez girin; tutanak, araştırma raporu, kök neden ve işe dönüş formları bu kayıttan dolar. Düzeltici faaliyetin (DÖF) durumu burada izlenir. Kayıtlar yalnız bu cihazda durur.',YER?[['Şube sayfası',UI.panoAdres(YER.fid,YER.sube)]]:[['Program','#prog']]);
    var kap=E('div'); kap.id='kaza'; ana.appendChild(kap);
    var durum=E('p','not'); durum.setAttribute('role','status'); function st(m,k){ durum.textContent=m||''; durum.className='not'+(k==='bad'?' hata':''); }
    var birimler=[]; V.firmalar.filter(function(f){ return !f.pasif&&!f.arsiv; }).forEach(function(F){ UI.birimler(F).forEach(function(u){ birimler.push({F:F,u:u,ad:UI.firmaAd(F)+(u.sube?' · '+u.sube:'')}); }); }); birimler.sort(function(a,b){ return a.ad.localeCompare(b.ad,'tr'); });
    var bar=E('div','islemler'), bYeni=E('button','dugme ana','Yeni kaza kaydı'); bYeni.type='button'; bar.appendChild(bYeni); kap.appendChild(bar); kap.appendChild(durum);
    var form=E('div'); form.hidden=true; kap.appendChild(form); var liste=E('div'); kap.appendChild(liste);
    function firmaBilgi(k){ var F=V.firmalar.filter(function(f){ return f.id===k.fid; })[0]; return {fa:F?UI.firmaAd(F):(k.firmaAd||'Firma'),sube:k.sube||''}; }
    function ciz(){ liste.textContent=''; var O=oku(), L=O.list.filter(function(k){ return !k.silindi&&(!YER||(k.fid===YER.fid&&(k.sube||'')===YER.sube)); }).sort(function(a,b){ return (acik(b)-acik(a))||String(b.tarih).localeCompare(String(a.tarih)); });
      if(!L.length){ liste.appendChild(E('p','not','Henüz kaza kaydı yok.')); return; }
      liste.appendChild(istatistikKarti(E,L,new Date().getFullYear()));
      L.forEach(function(k){ var b=firmaBilgi(k), kart=E('div','panel'); kart.style.margin='8px 0';
        var bas=E('h3',null,tr(k.tarih)+' · '+(k.ad||'Kazazede')+' · '+b.fa+(b.sube?' · '+b.sube:'')); kart.appendChild(bas);
        kart.appendChild(E('p','not',(acik(k)?(gecmis(k)?'AÇIK, süresi geçmiş':'AÇIK'):'KAPANDI'+(k.kapanis?' ('+tr(k.kapanis)+')':''))+(k.sonuc?' · '+k.sonuc:'')+(k.termin&&acik(k)?' · DÖF termini '+tr(k.termin):'')+(k.sorumlu?' · Sorumlu: '+k.sorumlu:'')));
        var sd=sgkDurum(k); if(sd) kart.appendChild(E('p',sd.gec?'dikkat':'not',sd.m));
        if(k.olay) kart.appendChild(E('p',null,k.olay.length>220?k.olay.slice(0,220)+'…':k.olay));
        var is=E('div','islemler'); function dg(ad,fn,ana){ var x=E('button','dugme'+(ana?' ana':''),ad); x.type='button'; x.addEventListener('click',fn); is.appendChild(x); }
        [['İş kazası tutanağı (Güncel)','g-kaza'],['Kaza araştırma raporu','b-arast'],['Kök neden / DÖF formu','b-kok'],['İşe dönüş eğitimi','b-donus']].forEach(function(f){ dg(f[0],function(){ var m=haritalar(k,b.fa,b.sube)[f[1]], t={}; Object.keys(m).forEach(function(a){ if(m[a]) t[a]=String(m[a]); }); if(window.Depo&&window.Depo.onDoldur) window.Depo.onDoldur(f[1],t); location.hash='#depo/sablon/'+encodeURIComponent(f[1]); }); });
        dg('Düzenle',function(){ ac(k); });
        dg(acik(k)?'Kapat (DÖF tamamlandı)':'Yeniden aç',function(){ var O2=oku(); O2.list.forEach(function(x){ if(x.id===k.id){ if(acik(x)){ x.durum='kapali'; x.kapanis=bugun(); } else { x.durum='acik'; x.kapanis=''; } x.g=Date.now(); } }); try{ yaz(O2); }catch(e){ st(e.message,'bad'); return; } ciz(); });
        dg('Sil',function(){ if(!confirm('Bu kaza kaydı silinsin mi?')) return; var O2=oku(); O2.list.forEach(function(x){ if(x.id===k.id){ x.silindi=1; x.g=Date.now(); } }); try{ yaz(O2); }catch(e){ st(e.message,'bad'); return; } ciz(); });
        kart.appendChild(is); liste.appendChild(kart); }); }
    function ac(k){ k=k||{}; form.textContent=''; form.hidden=false; var P=E('div','panel'); form.appendChild(P); P.appendChild(E('h3',null,k.id?'Kaza kaydını düzenle':'Yeni kaza kaydı'));
      var A={}; function alan(ad,anahtar,tip,deger,uzun){ var l=E('label'); l.appendChild(E('span',null,ad)); var i=document.createElement(tip==='area'?'textarea':'input'); if(tip==='area') i.rows=uzun||3; else i.type=tip||'text'; i.value=deger==null?'':deger; i.style.width='100%'; l.appendChild(i); P.appendChild(l); A[anahtar]=i; return i; }
      var lB=E('label'); lB.appendChild(E('span',null,'Firma / şube')); var sB=document.createElement('select'); birimler.forEach(function(b,i){ var op=E('option',null,b.ad); op.value=String(i); sB.appendChild(op); if(k.fid===b.F.id&&(k.sube||'')===(b.u.sube||'')) sB.value=String(i); if(!k.id&&YER&&YER.fid===b.F.id&&YER.sube===(b.u.sube||'')) sB.value=String(i); }); lB.appendChild(sB); P.appendChild(lB);
      var lK=E('label'); lK.appendChild(E('span',null,'Kayıtlı personelden seç (isteğe bağlı)')); var sK=document.createElement('select'); lK.appendChild(sK); P.appendChild(lK);
      function kisiDoldur(){ sK.textContent=''; var o0=E('option',null,'Elle yazacağım'); o0.value=''; sK.appendChild(o0); var b=birimler[+sB.value]; var L=b?(V.kisiler[b.u.fid+'|'+b.u.sube]||[]).filter(function(x){ return x.ad; }).sort(function(x,y){ return String(x.ad).localeCompare(String(y.ad),'tr'); }):[]; L.forEach(function(x,i){ var op=E('option',null,x.ad+(x.gorev?' — '+x.gorev:'')); op.value=String(i); sK.appendChild(op); }); sK._L=L; }
      kisiDoldur(); sB.addEventListener('change',kisiDoldur);
      var fAd=alan('Kazazedenin adı soyadı','ad','text',k.ad), fGo=alan('Görevi','gorev','text',k.gorev); sK.addEventListener('change',function(){ var x=sK._L&&sK._L[+sK.value]; if(x){ fAd.value=x.ad; fGo.value=x.gorev||''; } });
      alan('Kaza tarihi','tarih','date',k.tarih||bugun()); alan('Kaza saati','saat','time',k.saat); alan('Kazanın olduğu yer / bölüm','bolum','text',k.bolum); alan('Olayın konusu (kısa)','konu','text',k.konu);
      alan('Kaza nasıl oldu?','olay','area',k.olay,5);
      if(window.EvrakOku){ var bO=E('button','dugme','Tutanak veya notu dosyadan oku'); bO.type='button'; bO.addEventListener('click',function(){ window.EvrakOku.pencere(UI,'Kaza evrakını oku','Yazıyı olay alanına aktar',function(m){ var o=A.olay; o.value=(o.value?o.value.replace(/\s+$/,'')+'\n':'')+m.trim(); var kb=document.getElementById('pencere-kapat'); if(kb) kb.click(); st('Yazı olay alanına eklendi. Sağlık bilgisi varsa silin.','ok'); }); }); P.appendChild(bO); }
      var lS=E('label'); lS.appendChild(E('span',null,'Kazanın sonucu')); var sS=document.createElement('select'); var s0=E('option',null,'Seçilmedi'); s0.value=''; sS.appendChild(s0); SONUC.forEach(function(s){ var op=E('option',null,s); op.value=s; sS.appendChild(op); }); sS.value=k.sonuc||''; lS.appendChild(sS); P.appendChild(lS);
      alan('İş göremez gün sayısı','gun','text',k.gun);
      alan('İşverenin SGK\'ya bildirim tarihi','sgkTarih','date',k.sgkTarih); P.appendChild(E('small','not','İş kazasında işveren, kazadan sonraki 3 iş günü içinde SGK\'ya bildirir (6331 md. 14). Bildirim işverenin sorumluluğundadır; burada yalnız takibi tutulur. Süre hafta sonları sayılmadan hesaplanır, resmî tatil ayrıca düşünülmelidir. Kolluğa bildirim derhal yapılır.'));
      P.appendChild(E('h3',null,'Kök neden ve düzeltici faaliyet (DÖF)'));
      var nd=k.nedenler||[]; for(var n=0;n<5;n++) alan((n+1)+'. neden (neden-sonuç)','n'+n,'text',nd[n]);
      alan('Olayın gerçek nedeni / nedenleri','gercek','area',k.gercek,3); alan('Düzeltici-önleyici faaliyetler (planlanan)','dof','area',k.dof,3); alan('Gerçekleştirilen faaliyetler','yapilan','area',k.yapilan,3);
      alan('DÖF sorumlusu','sorumlu','text',k.sorumlu); alan('DÖF termin tarihi','termin','date',k.termin);
      var is=E('div','islemler alt'), bK=E('button','dugme ana','Kaydet'), bV=E('button','dugme','Vazgeç'); bK.type=bV.type='button'; is.appendChild(bK); is.appendChild(bV); P.appendChild(is);
      bV.addEventListener('click',function(){ form.hidden=true; });
      /* anlık uyarı: eksik alanın hemen altında; zorunlu alanlar tamamlanana kadar Kaydet pasif */
      function altUyari(i,m){ var l=i.parentNode, u=l.querySelector('.alan-uyari'); if(!u){ u=E('small','alan-uyari'); l.appendChild(u); } u.textContent=m; }
      function dogrula(){ var tam=true;
        if(!birimler[+sB.value]){ tam=false; altUyari(sB,'Firma / şube seçin.'); } else altUyari(sB,'');
        if(!A.ad.value.trim()){ tam=false; altUyari(A.ad,'Kazazedenin adını yazın.'); } else altUyari(A.ad,'');
        if(!A.tarih.value){ tam=false; altUyari(A.tarih,'Kaza tarihini seçin.'); } else altUyari(A.tarih,'');
        bK.disabled=!tam; return tam; }
      [sB,A.ad,A.tarih].forEach(function(i){ i.addEventListener('input',dogrula); i.addEventListener('change',dogrula); }); sK.addEventListener('change',dogrula); dogrula();
      bK.addEventListener('click',function(){ var b=birimler[+sB.value]; if(!b){ st('Önce firma / şube seçin.','bad'); return; } if(!A.ad.value.trim()){ st('Kazazedenin adını yazın.','bad'); return; } if(!A.tarih.value){ st('Kaza tarihini seçin.','bad'); return; }
        var O=oku(), r=O.list.filter(function(x){ return x.id===k.id; })[0]; if(!r){ r={id:'k'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),durum:'acik',olusturma:Date.now()}; O.list.push(r); }
        r.fid=b.F.id; r.firmaAd=UI.firmaAd(b.F); r.sube=b.u.sube||''; ['ad','gorev','tarih','saat','bolum','konu','olay','gun','gercek','dof','yapilan','sorumlu','termin','sgkTarih'].forEach(function(a){ r[a]=A[a].value.trim(); }); r.sonuc=sS.value; r.nedenler=[0,1,2,3,4].map(function(i){ return A['n'+i].value.trim(); }); r.g=Date.now();
        try{ yaz(O); }catch(e){ st(e.message,'bad'); return; } form.hidden=true; st('Kaza kaydı kaydedildi.','ok'); ciz(); });
      try{ P.scrollIntoView(); }catch(e){} }
    bYeni.addEventListener('click',function(){ ac(null); }); ciz();
    if(window.KazaOn){ var on=window.KazaOn; window.KazaOn=null; ac({fid:on.fid,sube:on.sube||'',tarih:on.tarih||'',olay:on.not||''}); }
  }
  return {sayfa:sayfa,ANAHTAR:ANAHTAR,coz:coz,oku:oku,durumYazi:durumYazi,say:say};
})();
