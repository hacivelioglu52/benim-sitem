/* Şube evrak takip listesi (ziyaret listesi): her şubenin personel evraklarının durumu tek listede işaretlenir.
   Kayıtlar yalnız bu cihazda durur ve yedeğe girer; kendiliğinden dışarı gönderilmez. Kaynak: Kartal Referans ziyaret listesi. */
window.EvrakListesi=(function(){
  var ANAHTAR='kigu-evrakliste-v1';
  var DURUM=[['','Belirsiz'],['hazirlanacak','Hazırlanacak'],['gozden','Gözden geçirilecek'],['var','Var · kontrol et'],['tamam','Tamam'],['yok','Gerekmiyor']];
  var GRUP=[
    ['Atamalar ve temsilciler',[['isvatama','İşveren / işveren vekili ataması'],['isvegt','İşveren / işveren vekili eğitimi'],['temsatama','Çalışan temsilcisi atama formu'],['temsegt','Çalışan temsilcisi eğitime katılım formu'],['destatama','Destek elemanı ataması'],['destegt','Destek elemanı eğitimi'],['ilkyardim','İlkyardımcı sertifikaları']]],
    ['İşe giriş ve temel eğitim',[['isbasi','İşbaşı ve oryantasyon eğitimi katılım formu'],['talimat','İSG talimatı'],['isltalimat','Yaptığı iş ile ilgili talimat'],['temelegt','Temel İSG eğitimi'],['temelkat','Temel İSG eğitimine katılım formu'],['temelsinav','Temel İSG sınavı']]],
    ['Acil durum',[['acilekip','Acil durum ekip listesi'],['acilegt','Acil durum eğitimi'],['acilkat','Acil durum eğitimine katılım formu'],['acilsinav','Acil durum sınavı']]],
    ['KKD ve yetki belgeleri',[['kkdteb','KKD tebliği'],['kkdteslim','KKD teslim tutanağı'],['myk','MYK, mesleki eğitim, diploma, sertifika'],['arac','Araç ve sürücü belgeleri']]],
    ['Yüksekte çalışma',[['yukkat','Yüksekte çalışma eğitimi katılım formu'],['yuksert','Yüksekte çalışma eğitimi sertifikası']]]
  ];
  function coz(ham){ var o=null; try{ o=ham?JSON.parse(ham):null; }catch(e){} if(!o||typeof o.d!=='object'||!o.d) o={v:1,d:{}}; if(!o.p||typeof o.p!=='object') o.p={}; if(!o.a||typeof o.a!=='object') o.a={}; return o; }
  function oku(){ return coz(localStorage.getItem(ANAHTAR)); }
  function yaz(o){ try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); } if(window.Esitle&&window.Esitle.degisti) window.Esitle.degisti(); }
  var EK=[['myk','MYK, mesleki eğitim, diploma, sertifika'],['arac','Araç ve sürücü belgeleri'],['yukkat','Yüksekte çalışma eğitimi katılım formu'],['yuksert','Yüksekte çalışma eğitimi sertifikası']];
  function ekmi(id){ return EK.some(function(x){ return x[0]===id; }); }
  function acik(o,fid,sube,id,m){ if(!ekmi(id)) return true; return !!(((o.a[fid+'|'+(sube||'')])||{})[id])||!!(m&&(m.d||m.t||m.n)); }
  function anah(fid,sube){ return fid+'|'+(sube||''); }
  function yer(o,fid,sube){ return o.d[anah(fid,sube)]||{}; }
  function say(fid,sube){ var o0=oku(), y=yer(o0,fid,sube), top=0, bit=0, bek=0; GRUP.forEach(function(g){ g[1].forEach(function(x){ if(!acik(o0,fid,sube,x[0],y[x[0]])) return; var d=(y[x[0]]||{}).d||''; if(d==='yok') return; top++; if(d==='tamam') bit++; else if(d==='hazirlanacak'||d==='gozden'||d==='var'||d==='') bek++; }); }); return {top:top,bit:bit,bek:bek}; }
  function ozetYazi(fid,sube){ var s=say(fid,sube); return s.bit+' / '+s.top+' tamam'; }
  var KISI=[['ilkyardim','İlkyardımcı sertifikası'],['myk','MYK / mesleki eğitim / diploma / sertifika'],['arac','Araç ve sürücü belgeleri'],['yukkat','Yüksekte çalışma eğitimi katılım formu'],['yuksert','Yüksekte çalışma eğitimi sertifikası'],['kkdteslim','KKD teslim tutanağı']];
  function tr(v){ var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||''); return m?m[3]+'.'+m[2]+'.'+m[1]:(v||''); }
  function sayfa(UI,fid,sube0){
    var E=UI.E, ana=document.getElementById('ana'), YF=UI.firma(fid), sube=(sube0==='~'?'':sube0)||'';
    UI.sayfa('Evrak listesi: '+(YF?UI.firmaAd(YF):'')+(sube?' · '+sube:''),'Ziyarette her evrakın durumunu işaretleyin; not ve tarih yazabilirsiniz. Değişiklik bu cihaza kaydedilir.',[['Şube evrakları','#evrak/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~')]]);
    if(!YF){ ana.appendChild(E('p','bilgi uyari','Firma bu cihazda bulunamadı.')); return; }
    if(window.Kayit&&window.Kayit.onayli&&!window.Kayit.onayli()) return;
    var ozet=E('p','bilgi',''), gizle=false, yer0=E('div');
    var lk=E('label','alt-alan'), ck=document.createElement('input'); ck.type='checkbox'; lk.appendChild(ck); lk.appendChild(E('span',null,' Yalnız bitmeyenleri göster')); ck.addEventListener('change',function(){ gizle=ck.checked; ciz(); });
    ana.appendChild(ozet); ana.appendChild(lk); ana.appendChild(yer0);
    function kaydet(id,alan,deg){ var o=oku(), k=anah(fid,sube); o.d[k]=o.d[k]||{}; var m=o.d[k][id]=o.d[k][id]||{}; m[alan]=deg; if(!m.d&&!m.n&&!m.t) delete o.d[k][id]; try{ yaz(o); }catch(e){ alert(e.message); } ozet.textContent='Durum: '+ozetYazi(fid,sube)+'.'; }
    function ciz(){
      yer0.textContent=''; var o1=oku(), y=yer(o1,fid,sube); ozet.textContent='Durum: '+ozetYazi(fid,sube)+'.';
      GRUP.forEach(function(g){
        var liste=g[1].filter(function(x){ if(!acik(o1,fid,sube,x[0],y[x[0]])) return false; var d=(y[x[0]]||{}).d||''; return !gizle||(d!=='tamam'&&d!=='yok'); });
        if(!liste.length) return; yer0.appendChild(E('h2',null,g[0]));
        liste.forEach(function(x){
          var m=y[x[0]]||{}, kart=E('div','panel'); kart.style.marginBottom='8px'; kart.appendChild(E('b',null,x[1]));
          var sat=E('div'); sat.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin-top:6px';
          var s=document.createElement('select'); DURUM.forEach(function(d){ var o=document.createElement('option'); o.value=d[0]; o.textContent=d[1]; s.appendChild(o); }); s.value=m.d||''; s.setAttribute('aria-label',x[1]+' durumu');
          var t=document.createElement('input'); t.type='date'; t.value=m.t||''; t.setAttribute('aria-label',x[1]+' tarihi');
          sat.appendChild(s); sat.appendChild(t); kart.appendChild(sat);
          var n=document.createElement('input'); n.type='text'; n.placeholder='Not (kim, kaç kişi, eksik ne…)'; n.value=m.n||''; n.style.cssText='width:100%;margin-top:6px'; kart.appendChild(n);
          s.addEventListener('change',function(){ kaydet(x[0],'d',s.value); if(gizle) ciz(); });
          t.addEventListener('change',function(){ kaydet(x[0],'t',t.value); });
          n.addEventListener('change',function(){ kaydet(x[0],'n',n.value.trim()); });
          yer0.appendChild(kart);
        });
      });
      if(!yer0.firstChild) yer0.appendChild(E('p','bilgi','Bitmeyen evrak yok.'));
    }
    ciz();
    /* Kişi bazlı evraklar: şubenin personel listesinden, kişi başına var/yok ve tarih */
    var PL=((UI.veri().kisiler||{})[fid+'|'+sube]||[]).filter(function(k){ return k&&k.ad; }).map(function(k){ return String(k.ad); }).sort(function(a,b){ return a.localeCompare(b,'tr'); });
    ana.appendChild(E('h2',null,'Kişi bazlı evraklar'));
    var KYOK=!KISI.some(function(x){ return acik(oku(),fid,sube,x[0],null); }); if(!PL.length) ana.appendChild(E('p','not','Bu şubede kayıtlı personel yok; kişi bazlı işaretleme için önce personel listesini güncelleyin.'));
    else if(KYOK) ana.appendChild(E('p','not','Bu şubede kişi bazlı evrak yok. Aşağıdan ilgili evrakı açabilirsiniz.'));
    else {
      ana.appendChild(E('p','not','Evrakı seçin; kimde var ise işaretleyin. Bu işaretler yukarıdaki genel durumu değiştirmez.'));
      var ks=document.createElement('select'); KISI.filter(function(x){ return acik(oku(),fid,sube,x[0],null); }).forEach(function(x){ var o=document.createElement('option'); o.value=x[0]; o.textContent=x[1]; ks.appendChild(o); }); ana.appendChild(ks);
      var kyer=E('div'), ksay=E('p','bilgi',''); ana.appendChild(ksay); ana.appendChild(kyer);
      function kciz(){ kyer.textContent=''; var o=oku(), M=((o.p[anah(fid,sube)]||{})[ks.value])||{}, n=0; PL.forEach(function(ad){ if((M[ad]||{}).v) n++; });
        ksay.textContent=n+' / '+PL.length+' kişide var.';
        PL.forEach(function(ad){ var m=M[ad]||{}, sat=E('div','panel'); sat.style.cssText='margin-bottom:6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap';
          var l=E('label'); l.style.flex='1 1 140px'; var c=document.createElement('input'); c.type='checkbox'; c.checked=!!m.v; l.appendChild(c); l.appendChild(E('span',null,' '+ad)); sat.appendChild(l);
          var t=document.createElement('input'); t.type='date'; t.value=m.t||''; t.setAttribute('aria-label',ad+' tarihi'); sat.appendChild(t);
          function kk(){ var o2=oku(), k=anah(fid,sube); o2.p[k]=o2.p[k]||{}; var E2=o2.p[k][ks.value]=o2.p[k][ks.value]||{}; if(c.checked||t.value) E2[ad]={v:c.checked,t:t.value}; else delete E2[ad]; try{ yaz(o2); }catch(e){ alert(e.message); } var nn=0; PL.forEach(function(a){ if((E2[a]||{}).v) nn++; }); ksay.textContent=nn+' / '+PL.length+' kişide var.'; }
          c.addEventListener('change',kk); t.addEventListener('change',kk); kyer.appendChild(sat); }); }
      ks.addEventListener('change',kciz); kciz();
    }
    ana.appendChild(E('h2',null,'Bu şubede yüksekte çalışma, MYK, araç-sürücü var mı?'));
    ana.appendChild(E('p','not','Mağaza, genel müdürlük ve ulaşım şubelerinde genelde yoktur; varsayılan kapalıdır. Gerekiyorsa açın, listeye eklenir.'));
    EK.forEach(function(x){ var l=E('label','alt-alan'), c=document.createElement('input'); c.type='checkbox'; c.checked=!!((oku().a[anah(fid,sube)]||{})[x[0]]); l.appendChild(c); l.appendChild(E('span',null,' '+x[1]));
      c.addEventListener('change',function(){ var o=oku(), k=anah(fid,sube); o.a[k]=o.a[k]||{}; if(c.checked) o.a[k][x[0]]=true; else delete o.a[k][x[0]]; try{ yaz(o); }catch(e){ alert(e.message); } sayfa(UI,fid,sube0); }); ana.appendChild(l); });
    var pb=E('button','dugme','Bitmeyenleri yazdır / PDF'); pb.type='button'; pb.addEventListener('click',function(){
      var y=yer(oku(),fid,sube), w=window.open('','_blank'); if(!w){ alert('Açılır pencere engellendi.'); return; }
      function h(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
      var sat=''; GRUP.forEach(function(g){ g[1].forEach(function(x){ var m=y[x[0]]||{}; if(!acik(oku(),fid,sube,x[0],m)||m.d==='tamam'||m.d==='yok') return; sat+='<tr><td>'+h(g[0])+'</td><td>'+h(x[1])+'</td><td>'+h((DURUM.filter(function(d){ return d[0]===(m.d||''); })[0]||[0,''])[1])+'</td><td>'+h(tr(m.t))+'</td><td>'+h(m.n)+'</td></tr>'; }); });
      w.document.write('<!doctype html><meta charset="utf-8"><title>Evrak listesi</title><style>body{font:12px Arial;margin:14mm}table{border-collapse:collapse;width:100%}td,th{border:1px solid #444;padding:4px;text-align:left}th{background:#eee}</style><h2>Evrak listesi (bitmeyenler)</h2><p>'+h(UI.firmaAd(YF)+(sube?' · '+sube:''))+' · '+h(tr(new Date().toISOString().slice(0,10)))+' · '+h(ozetYazi(fid,sube))+'</p><table><tr><th>Grup</th><th>Evrak</th><th>Durum</th><th>Tarih</th><th>Not</th></tr>'+sat+'</table>');
      w.document.close(); w.focus(); setTimeout(function(){ w.print(); },300); });
    ana.appendChild(pb);
  }
  return {sayfa:sayfa,ozetYazi:ozetYazi,GRUP:GRUP};
})();
