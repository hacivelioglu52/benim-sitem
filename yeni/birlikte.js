/* Birlikte hazırlanacak bağlı formlar: ortak bilgiyi bir kez yazarsınız, bağlı formların hepsi aynı bilgiyle PDF olur.
   Hiçbir şey kendiliğinden kaydedilmez ya da gönderilmez; indirme sizin tuşa basmanızla olur. */
window.Birlikte=(function(){
  /* alan: [ortak etiket, {form id: formdaki etiket}, tür(text|date|long)] */
  var PAKET={
    temsilci:{ad:'Çalışan temsilcisi: atama + eğitim',not:'Atama formu ile eğitim katılım formu aynı kişi ve tarihle birlikte hazırlanır.',
      formlar:[['b-temsatama','Çalışan Temsilcisi Atama Formu'],['b-temseg','Çalışan Temsilcisi Eğitim Katılım Formu']],
      alanlar:[['Firma',{'b-temsatama':'Firma adı','b-temseg':'Firma'},'text','firma'],
        ['Çalışan temsilcisinin adı soyadı',{'b-temsatama':'Çalışan adı soyadı','b-temseg':'Eğitime katılanın adı soyadı'},'text','kisi'],
        ['Görevi',{'b-temsatama':'Görevi','b-temseg':'Görevi'},'text','gorev'],
        ['Atama tarihi',{'b-temsatama':'Atama tarihi'},'date','bugun'],
        ['Atama yazısı tarihi',{'b-temsatama':'Tarih'},'date','bugun'],
        ['Atama yazısı sayısı',{'b-temsatama':'Sayı'},'text',''],
        ['Eğitim tarihi (atamadan sonra)',{'b-temseg':'Tarih'},'date','bugun'],
        ['Eğitim süresi',{'b-temseg':'Eğitim süresi'},'text','60 dakika'],
        ['Eğitimi verenin adı soyadı',{'b-temseg':'Eğitim verenin adı soyadı'},'text',''],
        ['Eğitimi verenin ünvanı',{'b-temseg':'Eğitim verenin ünvanı'},'text','İş Güvenliği Uzmanı']]},
    kaza:{ad:'İş kazası: tutanak + kök neden + araştırma raporu',not:'Kazazede, tarih ve işyeri bilgisi üç forma birden yazılır. Her formun kendine özgü alanları PDF\'te boş kalır; elle ya da formu ayrı açarak doldurulur.',
      formlar:[['g-kaza','İş Kazası Tutanağı (Güncel)'],['b-kok','Kök Neden Analiz Formu'],['b-arast','Kaza Araştırma Raporu']],
      alanlar:[['İşyeri / mağaza',{'g-kaza':'Mağaza / firma adı','b-kaza':'Mağaza / firma adı','b-arast':'İşyerinin Adı / Unvanı','b-kok':'Olayın Gerçekleştiği Şube'},'text','firma'],
        ['İşyeri adresi',{'g-kaza':'Kazanın Olduğu Yer Adresi','b-kaza':'Kazanın Olduğu Yer Adresi','b-arast':'Adres'},'text','adres'],
        ['Kazazedenin adı soyadı',{'g-kaza':'Kaza Geçiren İşçinin Adı Soyadı - TC','b-kaza':'Kaza Geçiren İşçinin Adı Soyadı - TC','b-kok':'İş Kazası Geçiren Personel İsim / Soyisim','b-arast':'Kazazedenin Adı Soyadı'},'text','kisi'],
        ['Kazazedenin görevi',{'g-kaza':'Görevi','b-kaza':'Görevi','b-arast':'İşyerindeki Görevi'},'text','gorev'],
        ['Kaza tarihi ve saati',{'g-kaza':'Kaza Tarihi ve Saati','b-kaza':'Kaza Tarihi ve Saati','b-arast':'Kaza tarihi ve saati'},'text',''],
        ['Kazanın nasıl olduğu (kısaca)',{'g-kaza':'Kazanın Nasıl Olduğu','b-kaza':'Kazanın Nasıl Olduğu','b-kok':'Olayın Konusu'},'long','']]}
  };
  /* Sırayla hazırlananlar: ortak bilgi (firma, tarih) her forma önceden yazılır; formlar tek tek açılır, geri dönünce sıradaki seçilir. Tablolu formlar için. */
  var SERI={
    acil:{ad:'Acil durum ekipleri: hepsi sırayla',not:'Firma ve tarih her forma otomatik gelir. Formu açıp ekip tablolarını doldurur, PDF alır, buraya dönersiniz. Ekipleri tek tek ya da toplu form olarak seçebilirsiniz.',
      formlar:[['b-acilekip','Acil durum ekipleri EK-1 (hepsi bir arada)'],['b-acilekip-a','Genel koordinasyon ekibi'],['b-acilekip-b','Yangın güvenlik ve söndürme ekibi'],['b-acilekip-c','İlk yardım ekibi'],['b-acilekip-d','Tahliye ve kurtarma ekibi'],['b-acilekip-e','Koruma ekibi'],['g-ekiplist','Acil durum ekip listesi (Güncel)'],['g-destek','Destek elemanı atama formu (Güncel)'],['b-riskekip','Risk değerlendirmesi ekibi atama formu']]}
  };
  SERI.yeni={ad:'Yeni işyeri evrak paketi',not:'Yeni açılan işyerinde ilk gün gereken evraklar. Firma ve tarih her forma gelir; sırayla açıp doldurur, PDF alır, buraya dönersiniz. Acil durum ekip tabloları için "Acil durum ekipleri", işbaşı eğitimi ve talimat için "Personel evrakları", temsilci için "Çalışan temsilcisi" adımlarını kullanın.',
    formlar:[['g-destek','Destek elemanı atama formu (Güncel)'],['g-ekiplist','Acil durum ekip listesi (Güncel)'],['b-riskekip','Risk değerlendirmesi ekibi atama formu'],['g-refe','Engelli personel refakatçi (Güncel, varsa)'],['g-gebe','Gebe personel refakatçi (Güncel, varsa)']]};

  /* Acil durum ekipleri (EK-1): beş ekibin tablosu tek sayfada doldurulur; kişiler şubenin personelinden seçilir.
     Hiçbir şey kaydedilmez; PDF yalnız indirme tuşuyla iner. */
  var EKIP={ad:'Acil durum ekipleri: tabloları birlikte doldur',
    ekipler:[['A - ACİL DURUM GENEL KOORDİNASYON EKİBİ','b-acilekip-a'],['B - YANGIN GÜVENLİK VE SÖNDÜRME EKİBİ','b-acilekip-b'],['C - İLK YARDIM EKİBİ','b-acilekip-c'],['D - TAHLİYE VE KURTARMA EKİBİ','b-acilekip-d'],['E - KORUMA EKİBİ','b-acilekip-e']],
    ilk:['Başkan','Başkan Yrd.','Üye']};
  function ekip(UI,fid,sube){
    var E=UI.E, ana=document.getElementById('ana'), F=UI.firma(fid), V=UI.veri(), enc=encodeURIComponent;
    var geri=['Firma evrak takımı','#evraktakim/'+enc(fid)+'/'+enc(sube||'~')], fa=UI.firmaAd(F), isim=fa+(sube?' '+sube:'');
    UI.sayfa('Birlikte hazırla',EKIP.ad+' · '+isim,[geri]);
    ana.appendChild(E('p','not','Beş ekibin tablosunu bir kez doldurun; EK-1 formu (ve isterseniz her ekip ayrı) birlikte PDF olur. Ekipteki görev sütunu formda sabittir. Ad soyadı şubenin personelinden seçebilir ya da yazabilirsiniz. Hiçbir şey kaydedilmez; PDF telefona iner.'));
    var L=((V.kisiler||{})[fid+'|'+(sube||'')]||[]).filter(function(k){ return k&&k.ad; }).slice().sort(function(a,b){ return String(a.ad).localeCompare(String(b.ad),'tr'); });
    var gorevDe={}, dl=document.createElement('datalist'); dl.id='ekip-kisi'; L.forEach(function(k){ gorevDe[k.ad]=k.gorev||''; var o=document.createElement('option'); o.value=k.ad; dl.appendChild(o); }); ana.appendChild(dl);
    if(!L.length) ana.appendChild(E('p','bilgi uyari','Bu şubede kayıtlı personel yok; adları elle yazabilirsiniz. Önce personel listesini güncellemeniz daha doğru olur.'));
    var bugun=(window.Hesap&&Hesap.today?Hesap.today():new Date().toISOString().slice(0,10));
    var H={};
    [['Firma / işyeri adı','text',isim],['Hazırlanma tarihi','date',bugun],['Geçerlilik tarihi','date',''],['Revize tarihi','date',''],['Revize no','text','']].forEach(function(a){
      var l=E('label','alt-alan'); l.appendChild(E('span',null,a[0])); var i=document.createElement('input'); i.type=a[1]; i.value=a[2]; l.appendChild(i); ana.appendChild(l); H[a[0]]={i:i,t:a[1]}; });
    var T={};
    EKIP.ekipler.forEach(function(e){
      ana.appendChild(E('h2',null,e[0])); var kap=E('div'); ana.appendChild(kap); var S=[]; T[e[0]]=S;
      function satir(gorev){
        var r=E('div','onizle'), a=document.createElement('input'), g=document.createElement('input'), t=document.createElement('input');
        a.setAttribute('list','ekip-kisi'); a.placeholder='Ad soyad'; a.setAttribute('aria-label',e[0]+' ad soyad');
        g.placeholder='İşyerindeki görevi'; g.setAttribute('aria-label',e[0]+' işyerindeki görevi');
        t.placeholder='İrtibat no'; t.type='tel'; t.setAttribute('aria-label',e[0]+' irtibat no');
        a.addEventListener('change',function(){ if(!g.value&&gorevDe[a.value]) g.value=gorevDe[a.value]; });
        var b=E('b',null,gorev+' '); r.appendChild(b); r.appendChild(a); r.appendChild(g); r.appendChild(t); kap.appendChild(r); S.push({a:a,g:g,t:t}); }
      EKIP.ilk.forEach(satir);
      var ek=E('button','btn quiet','Üye satırı ekle'); ek.type='button'; ek.addEventListener('click',function(){ satir('Üye'); }); ana.appendChild(ek);
    });
    ana.appendChild(E('h2',null,'Hazırlanacak formlar'));
    var FORM=[['b-acilekip','Acil durum ekipleri EK-1 (beş ekip bir arada)',true]].concat(EKIP.ekipler.map(function(e){ return [e[1],'Yalnız '+e[0].replace(/^[A-E] - /,'').toLocaleLowerCase('tr')+' formu',false]; })), sec=[];
    FORM.forEach(function(f){ var l=E('label','alt-alan'), c=document.createElement('input'); c.type='checkbox'; c.checked=f[2]; l.appendChild(c); l.appendChild(E('span',null,' '+f[1])); ana.appendChild(l); sec.push({f:f,c:c}); });
    var ms=E('p','not',''), bt=E('button','btn primary','Seçili formları indir'); bt.type='button';
    bt.addEventListener('click',async function(){
      var S=sec.filter(function(x){ return x.c.checked; }); if(!S.length){ alert('En az bir form seçin.'); return; }
      try{ await window.Depo.motor(); }catch(e){}
      if(!window.__OSGB){ ms.textContent='Form motoru hazır değil; sayfayı yenileyip tekrar deneyin.'; return; }
      bt.disabled=true; var dosyalar=[], O=window.__OSGB;
      try{ for(var n=0;n<S.length;n++){ var id=S[n].f[0], t0=bul(id); if(!t0) throw new Error(S[n].f[1]+' formu bulunamadı.'); ms.textContent='Hazırlanıyor… '+(n+1)+'/'+S.length;
          var t=JSON.parse(JSON.stringify(t0)), v={};
          t.fields.forEach(function(f){
            if(!f.g){ var h=H[f.l]; if(h){ var x=(h.i.value||'').trim(); v[f.l]=h.t==='date'?trD(x):x; } return; }
            var rows=T[f.l]; if(!rows) return;
            while(f.g.r.length<rows.length) f.g.r.push(['','Üye','','']);
            v[f.l]=rows.map(function(r){ return [r.a.value.trim(),null,r.g.value.trim(),r.t.value.trim()]; });
          });
          var r=await O.formPdf(t,O.virt(t,v)); dosyalar.push({name:r.name,blob:r.blob}); }
        if(dosyalar.length===1) indir(dosyalar[0].name,dosyalar[0].blob);
        else { var z=new JSZip(); dosyalar.forEach(function(f){ z.file(f.name,f.blob); }); indir(guv(EKIP.ad)+' - '+guv(isim)+'.zip',await z.generateAsync({type:'blob'})); }
        ms.textContent=dosyalar.length+' form hazırlandı ve indirildi. Kontrol edip imzalatın.';
      }catch(e){ ms.textContent='Hazırlanamadı: '+(e&&e.message||e); }
      bt.disabled=false; });
    ana.appendChild(bt); ana.appendChild(ms);
  }
  function seri(UI,fid,sube,pk){
    var E=UI.E, ana=document.getElementById('ana'), F=UI.firma(fid), V=UI.veri(), enc=encodeURIComponent, P=SERI[pk];
    var geri=['Firma evrak takımı','#evraktakim/'+enc(fid)+'/'+enc(sube||'~')], fa=UI.firmaAd(F), isim=fa+(sube?' '+sube:'');
    UI.sayfa('Sırayla hazırla',P.ad+' · '+isim,[geri]);
    ana.appendChild(E('p','not',P.not));
    var t=(window.Hesap&&Hesap.today?Hesap.today():new Date().toISOString().slice(0,10)), tr=t.slice(8,10)+'.'+t.slice(5,7)+'.'+t.slice(0,4);
    var kisiler=((V.kisiler||{})[fid+'|'+(sube||'')]||[]).filter(function(k){ return k&&k.ad; });
    var iz=UI.izgara(), kendi=location.hash;
    P.formlar.forEach(function(x,i){ UI.kutu(iz,{ad:(i+1)+'. '+x[1],alt:'firma ve tarih hazır gelir',tik:function(){
      if(window.Depo&&window.Depo.onDoldur) window.Depo.onDoldur(x[0],{'Firma adı':fa,'Firma / işyeri adı':fa,'Tarih':tr,'Hazırlanma tarihi':tr},kisiler,{fid:fid,sube:sube||'',geri:kendi,ad:isim});
      location.hash='#depo/sablon/'+enc(x[0]); }}); });
  }
  function bul(id){ var b=(window.__OSGB&&window.__OSGB.BUILT)||[]; for(var i=0;i<b.length;i++) if(b[i].id===id) return b[i]; return null; }
  function trD(iso){ var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(iso||''); return m?m[3]+'.'+m[2]+'.'+m[1]:(iso||''); }
  function guv(s){ return String(s||'').replace(/[\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ').trim(); }
  function indir(ad,blob){ var u=URL.createObjectURL(blob), a=document.createElement('a'); a.href=u; a.download=ad; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); },4000); }
  function sayfa(UI,fid,sube,pk){
    var E=UI.E, ana=document.getElementById('ana'), F=fid?UI.firma(fid):null, V=UI.veri(), enc=encodeURIComponent, P=PAKET[pk];
    if(F&&pk==='ekip') return ekip(UI,fid,sube);
    if(F&&SERI[pk]) return seri(UI,fid,sube,pk);
    if(!F||!P){ location.replace('#evrak'); return; }
    var geri=['Firma evrak takımı','#evraktakim/'+enc(fid)+'/'+enc(sube||'~')], fa=UI.firmaAd(F), isim=fa+(sube?' '+sube:'');
    UI.sayfa('Birlikte hazırla',P.ad+' · '+isim,[geri]);
    ana.appendChild(E('p','not',P.not+' Hiçbir şey kaydedilmez; PDF telefona iner.'));
    var L=((V.kisiler||{})[fid+'|'+(sube||'')]||[]).filter(function(k){ return k&&k.ad; }).slice().sort(function(a,b){ return String(a.ad).localeCompare(String(b.ad),'tr'); });
    var rec=null; try{ var u=UI.birimler(F).filter(function(x){ return (x.sube||'')===(sube||''); })[0]; rec=u&&u.recs&&u.recs[0]; }catch(e){}
    var bugun=(window.Hesap&&Hesap.today?Hesap.today():new Date().toISOString().slice(0,10));
    var G=[], dl=document.createElement('datalist'); dl.id='birlikte-kisi'; L.forEach(function(k){ var o=document.createElement('option'); o.value=k.ad; dl.appendChild(o); }); ana.appendChild(dl);
    var gorevI=null;
    P.alanlar.forEach(function(a){
      var l=E('label','alt-alan'); l.appendChild(E('span',null,a[0])); var i=document.createElement(a[2]==='long'?'textarea':'input'); if(a[2]==='long') i.rows=3; else i.type=a[2]==='date'?'date':'text';
      var d=a[3], v='';
      if(d==='firma') v=isim; else if(d==='bugun') v=bugun; else if(d==='adres') v=(rec&&rec.adres)||''; else if(d&&d!=='kisi'&&d!=='gorev') v=d;
      i.value=v; if(d==='kisi') i.setAttribute('list','birlikte-kisi'); if(d==='gorev') gorevI=i;
      if(d==='kisi') i.addEventListener('change',function(){ var k=L.filter(function(x){ return x.ad===i.value; })[0]; if(k&&k.gorev&&gorevI&&!gorevI.value) gorevI.value=k.gorev; });
      l.appendChild(i); ana.appendChild(l); G.push({a:a,i:i}); });
    ana.appendChild(E('h2',null,'Hazırlanacak formlar'));
    var sec=[]; P.formlar.forEach(function(f){ var l=E('label','alt-alan'); var c=document.createElement('input'); c.type='checkbox'; c.checked=true; l.appendChild(c); l.appendChild(E('span',null,' '+f[1])); ana.appendChild(l); sec.push({f:f,c:c}); });
    var ms=E('p','not',''), bt=E('button','btn primary','Seçili formları birlikte indir'); bt.type='button';
    bt.addEventListener('click',async function(){
      var S=sec.filter(function(x){ return x.c.checked; }); if(!S.length){ alert('En az bir form seçin.'); return; }
      try{ await window.Depo.motor(); }catch(e){}
      if(!window.__OSGB){ ms.textContent='Form motoru hazır değil; sayfayı yenileyip tekrar deneyin.'; return; }
      bt.disabled=true; var dosyalar=[], O=window.__OSGB;
      try{ for(var n=0;n<S.length;n++){ var id=S[n].f[0], t=bul(id); if(!t) throw new Error(S[n].f[1]+' formu bulunamadı.'); ms.textContent='Hazırlanıyor… '+(n+1)+'/'+S.length;
          var v={}; G.forEach(function(g){ var et=g.a[1][id]; if(et){ var x=(g.i.value||'').trim(); v[et]=g.a[2]==='date'?trD(x):x; } });
          var r=await O.formPdf(t,O.virt(t,v)); dosyalar.push({name:r.name,blob:r.blob}); }
        if(dosyalar.length===1) indir(dosyalar[0].name,dosyalar[0].blob);
        else { var z=new JSZip(); dosyalar.forEach(function(f){ z.file(f.name,f.blob); }); indir(guv(P.ad)+' - '+guv(isim)+'.zip',await z.generateAsync({type:'blob'})); }
        ms.textContent=dosyalar.length+' form hazırlandı ve indirildi. Kontrol edip imzalatın.';
      }catch(e){ ms.textContent='Hazırlanamadı: '+(e&&e.message||e); }
      bt.disabled=false; });
    ana.appendChild(bt); ana.appendChild(ms);
  }
  return {sayfa:sayfa,PAKET:PAKET,SERI:SERI,EKIP:EKIP};
})();
