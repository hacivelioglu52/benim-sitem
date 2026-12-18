/* Personel evrakları: şubenin personelinden kişi seçilir; işbaşı eğitim katılım formu ve İSG talimat/taahhütnamesi kişi başına PDF olarak hazırlanır.
   Hiçbir şey kendiliğinden kaydedilmez ve dışarı gönderilmez; indirme sizin işaretinizle olur. Biçim: Teksen formmgz004.2 ve işbaşı eğitim formu. */
window.PersonelEvrak=(function(){
  var TAL={"TUR": [["genel", "Genel / diğer"], ["magaza", "Mağaza / perakende"], ["ofis", "Ofis / genel müdürlük"], ["depo", "Depo / lojistik"], ["tasima", "Taşımacılık (personel / okul servisi, şoför)"], ["insaat", "İnşaat / şantiye"]], "OZEL": {"genel": "", "magaza": "#İŞYERİNE ÖZEL KURALLAR (MAĞAZA / PERAKENDE)\n• Ağır ürünler daima alt raflara yerleştirilmelidir.\n• Ürün yerleştirirken merdiven veya platform gibi uygun ekipmanlar kullanılmalı, raflara tırmanılmamalıdır.\n• Kesici/delici aletler (maket bıçağı vb.) dikkatli kullanılmalı, işlem bittiğinde kapalı konuma getirilmelidir.\n• Müşteri ile yaşanabilecek tartışmalardan kaçınılmalı, olay tırmandırılmamalıdır.\n• Şüpheli davranışlar fark edildiğinde doğrudan müdahale yerine sorumlu kişilere bilgi verilmelidir.\n• Sürekli ayakta durulan pozisyonlarda doğru duruş, düzenli mola ve esneme önerilir.", "ofis": "#İŞYERİNE ÖZEL KURALLAR (OFİS)\n• Ekran göz hizasında, klavye ve fare dirsek hizasında olacak şekilde çalışma düzeni kurulmalı; belirli aralıklarla mola verilmelidir.\n• Priz, uzatma kablosu ve çoklu prizlere aşırı yükleme yapılmamalı, kablolar yürüme yollarından uzak tutulmalıdır.\n• Çekmece ve dolap kapakları kullanım sonrasında kapatılmalıdır.\n• Kağıt kesici, zımba ve benzeri el aletleri dikkatli kullanılmalıdır.\n• Koridorlarda, merdiven başlarında ve acil çıkış önlerinde eşya, kutu veya arşiv malzemesi bırakılmamalıdır.\n• Isıtıcı, çay makinesi gibi cihazlar kullanım sonrası fişten çekilmelidir.", "depo": "#İŞYERİNE ÖZEL KURALLAR (DEPO / LOJİSTİK)\n• İstifler devrilmeyecek şekilde, belirlenen yükseklik ve raf yük sınırlarına uygun yapılmalıdır.\n• Forklift, transpalet ve benzeri araçları yalnızca yetkili ve eğitimli personel kullanabilir.\n• Yaya yolları ile araç yolları ayrı tutulmalı, araç hareket halindeyken yaklaşılmamalıdır.\n• Güvenlik ayakkabısı, eldiven gibi işe uygun KKD kullanılmalıdır.\n• Raflara tırmanılmamalı, yüksekteki yüklere ulaşmak için uygun merdiven veya platform kullanılmalıdır.\n• Askıdaki veya kaldırılan yükün altında durulmamalıdır.", "tasima": "#İŞYERİNE ÖZEL KURALLAR (TAŞIMACILIK / SERVİS)\n• Sürücü belgesi ve araca ait belgeler (muayene, sigorta vb.) geçerli ve araçta bulunmalıdır.\n• Sefere çıkmadan önce lastik, fren, far, silecek, ayna ve kapı gibi kontroller yapılmalı; yangın söndürücü ve ilk yardım çantasının yerinde olduğu görülmelidir.\n• Emniyet kemeri takılmalı, hız sınırlarına ve trafik kurallarına uyulmalıdır.\n• Araç kullanırken telefon kullanılmamalı; yorgunluk ve uykusuzlukta direksiyona geçilmemelidir.\n• Yolcu bindirme ve indirme güvenli yerlerde yapılmalı, kapılar hareket halindeyken açılmamalıdır.\n• Sefer sonunda araç içi kontrol edilmeli, unutulan kişi veya eşya olup olmadığına bakılmalıdır.\n• Kaza veya arıza halinde araç güvenli bir yere çekilmeli, 112 aranmalı ve yetkililere bilgi verilmelidir.", "insaat": "#İŞYERİNE ÖZEL KURALLAR (İNŞAAT / ŞANTİYE)\n• Baret, güvenlik ayakkabısı ve reflektörlü yelek gibi KKD alana girerken kullanılmalıdır.\n• Yüksekte çalışmalarda uygun düşme önleme ekipmanı kullanılmalı; iskele ve merdivenler kontrol edilmeden kullanılmamalıdır.\n• Kazı, çukur ve açıklık kenarlarına yaklaşılmamalı; uyarı bantları ve korkuluklar kaldırılmamalıdır.\n• İş makineleri ve araçların çalışma alanına yetkisiz girilmemeli, operatörle göz teması kurulmadan yaklaşılmamalıdır.\n• Askıdaki veya kaldırılan yükün altında durulmamalıdır.\n• Elektrik panolarına ve kablolarına yetkisiz müdahale edilmemelidir.\n• Sıcak çalışma (kaynak, kesme vb.) yangın önlemleri alınmadan yapılmamalıdır."}};
  function bul(id){ var b=(window.__OSGB&&window.__OSGB.BUILT)||[]; for(var i=0;i<b.length;i++) if(b[i].id===id) return b[i]; return null; }
  function trD(iso){ var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(iso||''); return m?m[3]+'.'+m[2]+'.'+m[1]:(iso||''); }
  function guv(s){ return String(s||'').replace(/[\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ').trim(); }
  function indir(ad,blob){ var u=URL.createObjectURL(blob), a=document.createElement('a'); a.href=u; a.download=ad; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); },4000); }
  function sayfa(UI,fid,sube){
    var E=UI.E, ana=document.getElementById('ana'), F=fid?UI.firma(fid):null, V=UI.veri(), enc=encodeURIComponent;
    if(!F){ location.replace('#evrak'); return; }
    var ON=window.PersonelEvrak.on; window.PersonelEvrak.on=null;
    var geri=['Şube evrakları','#evrak/'+enc(fid)+'/'+enc(sube||'~')], fa=UI.firmaAd(F), isim=fa+(sube?' '+sube:'');
    UI.sayfa('Personel evrakları','Bu şube için: '+isim+'. Kişi başına işbaşı eğitim formu ve İSG talimat ve taahhütnamesi.',[geri]);
    var L=((V.kisiler||{})[fid+'|'+(sube||'')]||[]).filter(function(k){ return k&&k.ad; }).slice().sort(function(a,b){ return String(a.ad).localeCompare(String(b.ad),'tr'); });
    if(!L.length){ ana.appendChild(E('p','not','Bu şubede kayıtlı personel yok. Önce personel listesini güncelleyin.')); var g0=UI.izgara(); UI.kutu(g0,{ad:'Personel listesi',alt:'bu şube',href:'#personel/'+enc(fid)+'/'+enc(sube||'~')}); return; }
    function alan(et,deg,tip){ var l=E('label','alt-alan'); l.appendChild(E('span',null,et)); var i=document.createElement(tip==='sel'?'select':'input'); if(tip!=='sel'){ i.type=tip||'text'; i.value=deg||''; } l.appendChild(i); ana.appendChild(l); return i; }
    var bugun=(window.Hesap&&Hesap.today?Hesap.today():new Date().toISOString().slice(0,10));
    var eT=alan('Eğitim / evrak tarihi',bugun,'date'), eY=alan('Eğitim yeri',isim), eV=alan('Eğitimi veren (ad soyad / kurum)',''), eS=alan('Eğitim süresi (işbaşı / oryantasyon)','2 SAAT'), eK=alan('Eğitim şekli',null,'sel'), eTur=alan('İşyeri türü (talimat metni için)',null,'sel');
    [['yuz','Yüz yüze, uygulamalı (işe başlama eğitimi için zorunlu)']].forEach(function(o){ var x=document.createElement('option'); x.value=o[0]; x.textContent=o[1]; eK.appendChild(x); });
    TAL.TUR.forEach(function(o){ var x=document.createElement('option'); x.value=o[0]; x.textContent=o[1]; eTur.appendChild(x); }); eTur.value='magaza';
    ana.appendChild(E('h2',null,'Evraklar'));
    var D=[['isbasi','İşbaşı ve Oryantasyon Eğitim Katılım Formu','her kişi için ayrı PDF'],['talimat','İSG Talimat ve Taahhütnamesi','her kişi için ayrı PDF · metin işyeri türüne göre']], dsec={};
    D.forEach(function(d){ var l=E('label','alt-alan'); var c=document.createElement('input'); c.type='checkbox'; c.checked=true; dsec[d[0]]=c; l.appendChild(c); l.appendChild(E('span',null,' '+d[1]+' · '+d[2])); ana.appendChild(l); });
    ana.appendChild(E('h2',null,'Kişiler'));
    var onK=ON&&ON.adlar?ON.adlar.map(function(a){ return String(a).toLocaleUpperCase('tr'); }):null, kut=[];
    var hep=E('button','btn quiet','Hepsini seç / kaldır'); hep.type='button'; hep.addEventListener('click',function(){ var h=kut.every(function(x){ return x.c.checked; }); kut.forEach(function(x){ x.c.checked=!h; }); }); ana.appendChild(hep);
    L.forEach(function(k){ var l=E('label','alt-alan'); var c=document.createElement('input'); c.type='checkbox'; c.checked=onK?onK.indexOf(String(k.ad).toLocaleUpperCase('tr'))>=0:true; l.appendChild(c); l.appendChild(E('span',null,' '+k.ad+(k.gorev?' · '+k.gorev:''))); var tc=document.createElement('input'); tc.type='text'; tc.inputMode='numeric'; tc.maxLength=11; tc.placeholder='T.C. No (isteğe bağlı, kaydedilmez)'; tc.style.cssText='display:block;margin-top:4px;width:100%'; l.appendChild(tc); ana.appendChild(l); kut.push({c:c,k:k,tc:tc}); });
    var ms=E('p','not',''), bt=E('button','btn primary','Seçili kişiler için indir'); bt.type='button';
    async function uret(k,id){
      var O=window.__OSGB, t, v, ad;
      if(id==='isbasi'){ t=bul('g-isbasi'); v={'Firma adı':isim,'Eğitim tarihi':trD(eT.value),'Eğitim süresi':eS.value,'Eğitim yeri':eY.value,'Eğitimi veren (ad soyad / kurum)':eV.value,'Eğitim alan personelin adı soyadı':k.ad,'T.C. No':k.tc||'','Görevi':k.gorev||'','Eğitim şekli (yüz yüze, uygulamalı)':'Yüz yüze, uygulamalı'}; ad='İşbaşı Eğitim Katılım Formu - '+guv(k.ad)+'.pdf'; }
      else { var b=bul('g-talimat'), oz=TAL.OZEL[eTur.value]||'', af=b.after||''; if(oz) af=af.replace('#GÜNCELLEME VE GERİ BİLDİRİM',oz+'\n#GÜNCELLEME VE GERİ BİLDİRİM'); t=Object.assign({},b,{after:af}); v={'Firma / işyeri adı':isim,'Çalışanın adı soyadı':k.ad,'Görevi':k.gorev||'','Tarih':trD(k.giris||eT.value)}; ad='İSG Talimatı ve Taahhütname - '+guv(k.ad)+'.pdf'; }
      var r=await O.formPdf(t,O.virt(t,v)); return {name:ad,blob:r.blob};
    }
    bt.addEventListener('click',async function(){
      var ks=kut.filter(function(x){ return x.c.checked; }).map(function(x){ return Object.assign({},x.k,{tc:(x.tc.value||'').replace(/\D/g,'')}); }), ds=D.filter(function(d){ return dsec[d[0]].checked; }).map(function(d){ return d[0]; });
      if(!ks.length||!ds.length){ alert('En az bir kişi ve bir evrak seçin.'); return; }
      try{ await window.Depo.motor(); }catch(e){}
      if(!window.__OSGB||!bul('g-isbasi')||!bul('g-talimat')){ ms.textContent='Form motoru hazır değil; sayfayı yenileyip tekrar deneyin.'; return; }
      bt.disabled=true; var n=0, top=ks.length*ds.length, dosyalar=[];
      try{ for(var i=0;i<ks.length;i++) for(var j=0;j<ds.length;j++){ ms.textContent='Hazırlanıyor… '+(++n)+'/'+top; dosyalar.push(await uret(ks[i],ds[j])); }
        if(dosyalar.length===1) indir(dosyalar[0].name,dosyalar[0].blob);
        else { var z=new JSZip(); dosyalar.forEach(function(f){ z.file(f.name,f.blob); }); indir('Personel evrakları - '+guv(isim)+'.zip',await z.generateAsync({type:'blob'})); }
        ms.textContent=dosyalar.length+' PDF hazırlandı ve indirildi.';
      }catch(e){ ms.textContent='Hazırlanamadı: '+(e&&e.message||e); }
      bt.disabled=false;
    });
    ana.appendChild(bt); ana.appendChild(ms);
  }
  return {sayfa:sayfa,on:null};
})();
