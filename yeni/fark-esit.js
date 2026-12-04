/* Cihaz farkı: bu cihazdaki firma, şube ve personelin özeti ile diğer cihazınkini karşılaştırır.
   Karşılaştırma hiçbir kaydı değiştirmez. "Eksikleri bu cihaza ekle" (v69) yalnız EKLER: diğer cihazda olup burada olmayan firma, şube ve kişi (ada göre eşleşme).
   Var olan hiçbir kayıt değiştirilmez veya silinmez; bu cihazda son 24 saatte yedek alınmış olmalıdır; Akkurtlar dışarıda tutulur.
   Özete girenler: firma adı, SGK no ve adres (firma/şube), şube adı, kişi adı soyadı, görevi ve işe giriş tarihi.
   T.C. kimlik no, engel, gebelik, eğitim ve ziyaret bilgisi özete girmez. Özet ziyaretlerle aynı gizli depoya, aynı parolayla şifreli yazılır (fark.sifreli.json).
   Her cihaz yalnız kendi özetini yazar; kayıt bazında birleştirme yapılmaz. */
window.FarkEsit=(function(){
  var DOSYA='fark.sifreli.json', CIHAZ='kigu-fark-cihaz', ORT=null;

  function norm(s){ return String(s==null?'':s).replace(/\s+/g,' ').trim().toLocaleLowerCase('tr-TR').replace(/ı/g,'i').replace(/i̇/g,'i'); }
  function bos(s){ return String(s==null?'':s).replace(/\s+/g,' ').trim(); }
  function cihazKodu(){ try{ var k=localStorage.getItem(CIHAZ); if(!k){ k='c'+Date.now().toString(36)+Math.random().toString(36).slice(2,8); localStorage.setItem(CIHAZ,k); } return k; }catch(e){ return 'c-gecici'; } }

  /* Yalnız okur: firma listesi ve personel kayıtları */
  function ozet(){
    var FM=null, P={};
    try{ FM=JSON.parse(localStorage.getItem('isg-firms-v1')||'null'); }catch(e){ throw new Error('Firma listesi okunamadı.'); }
    try{ P=JSON.parse(localStorage.getItem('isg-evrakp-v1')||'{}')||{}; }catch(e){ throw new Error('Personel listesi okunamadı.'); }
    var liste=(FM&&Array.isArray(FM.list)?FM.list:[]).filter(function(f){ return f&&f.name&&!f.draft; });
    liste=liste.filter(function(f){ return !/AKKURT/i.test(f.name); });
    return liste.map(function(f){
      var kisiler=[];
      Object.keys(P).forEach(function(key){
        var i=key.indexOf('|'); if(key.slice(0,i)!==f.id) return;
        var sube=key.slice(i+1); (P[key]||[]).forEach(function(k){ if(k&&k.ad) kisiler.push({sube:bos(sube),ad:bos(k.ad),gorev:bos(k.gorev),giris:bos(k.giris)}); });
      });
      var sbi={}; (f.sb||[]).forEach(function(b){ var x=(f.sbi||{})[b]||{}; sbi[bos(b)]={sgk:bos(x.sgk),adr:bos(x.adr)}; });
      return {ad:bos(f.name),subeler:(f.sb||[]).map(bos),kisiler:kisiler,info:{sgk:bos((f.info||{}).sgk),adr:bos((f.info||{}).adr)},sbi:sbi};
    });
  }

  async function dosyaAl(a){
    var r=await ORT.istek(a,'/contents/'+DOSYA); if(r.status===404) return null; if(!r.ok) throw ORT.ghHata(r);
    var d=await r.json(), icerik=d.content;
    if(!icerik){ var rb=await ORT.istek(a,'/git/blobs/'+d.sha); if(!rb.ok) throw ORT.ghHata(rb); icerik=(await rb.json()).content; }
    return {sha:d.sha,zarf:ORT.zarf(new TextDecoder().decode(ORT.ub64(icerik)))};
  }
  async function coz(a,z){
    if(z.tuz!==a.tuz) throw new Error('Depodaki cihaz özeti başka bir kurulumla oluşturulmuş. Üzerine yazılmadı.');
    var acik; try{ acik=await crypto.subtle.decrypt({name:'AES-GCM',iv:ORT.ub64(z.iv)},a.anahtar,ORT.ub64(z.veri)); }catch(e){ throw new Error('Depodaki cihaz özeti açılamadı. Üzerine yazılmadı.'); }
    var o=JSON.parse(new TextDecoder().decode(acik)); return (o&&o.cihazlar)||{};
  }
  async function sifrele(a,cihazlar){
    var iv=crypto.getRandomValues(new Uint8Array(12)), veri=await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},a.anahtar,new TextEncoder().encode(JSON.stringify({v:1,cihazlar:cihazlar})));
    return JSON.stringify({app:'kigu-esit',v:1,tuz:a.tuz,iv:ORT.b64(iv),veri:ORT.b64(new Uint8Array(veri))});
  }

  /* Kendi özetimizi yazar, diğer cihazların özetini döndürür. Yalnız kendi girdimiz değişir. */
  async function gonderAl(a,benim,silinen){
    for(var i=0;i<4;i++){
      var d=await dosyaAl(a), hepsi=d?await coz(a,d.zarf):{};
      hepsi[cihazKodu()]={t:Date.now(),firmalar:benim,silinen:silinen||[]};
      await ORT.depoDenetle(a);
      var g={message:'cihaz ozeti',content:ORT.b64(new TextEncoder().encode(await sifrele(a,hepsi)))}; if(d) g.sha=d.sha;
      var r=await ORT.istek(a,'/contents/'+DOSYA,{method:'PUT',body:JSON.stringify(g)});
      if(r.status===409||r.status===422) continue; if(!r.ok) throw ORT.ghHata(r);
      var digerler=Object.keys(hepsi).filter(function(k){ return k!==cihazKodu(); }).map(function(k){ return hepsi[k]; }).sort(function(x,y){ return (y.t||0)-(x.t||0); });
      return digerler[0]||null;
    }
    throw new Error('Diğer cihaz aynı anda yazıyor; biraz sonra yeniden deneyin.');
  }

  function harita(L){
    var m={}; (L||[]).forEach(function(f){
      var k=norm(f.ad); if(!k) return; var o=m[k]||(m[k]={ad:f.ad,s:{},p:{}});
      (f.subeler||[]).forEach(function(s){ if(norm(s)) o.s[norm(s)]=s; });
      (f.kisiler||[]).forEach(function(p){ var pk=norm(p.sube)+'|'+norm(p.ad); o.p[pk]={ad:p.ad,sube:p.sube,gorev:p.gorev}; if(norm(p.sube)) o.s[norm(p.sube)]=o.s[norm(p.sube)]||p.sube; });
    }); return m;
  }
  /* Karşılaştırma: yalnız burada / yalnız diğerinde / görevi farklı */
  function karsilastir(yerel,uzak){
    var A=harita(yerel), B=harita(uzak), r={firmaBurada:[],firmaDiger:[],subeBurada:[],subeDiger:[],kisiBurada:[],kisiDiger:[],gorev:[],ortakFirma:0};
    Object.keys(A).forEach(function(k){ if(!B[k]) r.firmaBurada.push(A[k].ad+' ('+Object.keys(A[k].s).length+' şube, '+Object.keys(A[k].p).length+' kişi)'); });
    Object.keys(B).forEach(function(k){ if(!A[k]) r.firmaDiger.push(B[k].ad+' ('+Object.keys(B[k].s).length+' şube, '+Object.keys(B[k].p).length+' kişi)'); });
    Object.keys(A).forEach(function(k){ var b=B[k]; if(!b) return; var a=A[k]; r.ortakFirma++;
      Object.keys(a.s).forEach(function(s){ if(!b.s[s]) r.subeBurada.push(a.ad+' › '+a.s[s]); });
      Object.keys(b.s).forEach(function(s){ if(!a.s[s]) r.subeDiger.push(b.ad+' › '+b.s[s]); });
      Object.keys(a.p).forEach(function(p){ var x=a.p[p], y=b.p[p]; var yer=a.ad+(x.sube?' › '+x.sube:'');
        if(!y) r.kisiBurada.push(x.ad+' · '+yer); else if(norm(x.gorev)!==norm(y.gorev)) r.gorev.push(x.ad+' · '+yer+': burada "'+(x.gorev||'boş')+'", diğerinde "'+(y.gorev||'boş')+'"'); });
      Object.keys(b.p).forEach(function(p){ if(!a.p[p]){ var y=b.p[p]; r.kisiDiger.push(y.ad+' · '+b.ad+(y.sube?' › '+y.sube:'')); } });
    });
    return r;
  }

  function yedekDenetle(){
    var t=0; try{ t=parseInt(localStorage.getItem('isg-lastbk')||'0',10)||0; }catch(e){}
    if(!t||Date.now()-t>864e5){ var ye=new Error('Bu cihazda son 24 saatte yedek alınmamış. Aşağıdaki düğmeyle yedeği şimdi indirin, sonra düğmeye yeniden basın.'); ye.yedek=true; throw ye; }
  }
  /* Diğer cihazdaki eksikleri bu cihaza EKLER. Var olan kayıt değişmez, hiçbir şey silinmez. Kayıtlar Kayit modülünden geçer. */

  /* Bu cihazda silinmiş (30 gün içinde) kayıtlar: diğer cihazdan geri eklenmesin diye bakılır */
  function engel(sil){
    var f={}, b={}, k={}; (sil||[]).forEach(function(x){ if(x.tur==='firma') f[norm(x.ad)]=1; else if(x.tur==='sube') b[norm(x.firma)+'|'+norm(x.ad)]=1; else if(x.tur==='kisi') k[norm(x.firma)+'|'+norm(x.sube)+'|'+norm(x.ad)]=1; });
    return {firma:function(fa){ return !!f[norm(fa)]; },sube:function(fa,sb){ return !!f[norm(fa)]||!!b[norm(fa)+'|'+norm(sb)]; },kisi:function(fa,sb,ad){ return !!f[norm(fa)]||(sb&&!!b[norm(fa)+'|'+norm(sb)])||!!k[norm(fa)+'|'+norm(sb)+'|'+norm(ad)]; }};
  }
  function eksikSay(yerel,uzak,yerelSil){ var N=engel(yerelSil);
    var A=harita(yerel), B=harita(uzak), r={firma:0,sube:0,kisi:0};
    Object.keys(B).forEach(function(k){ if(/akkurt/i.test(B[k].ad)||N.firma(B[k].ad)) return; var a=A[k]; if(!a) r.firma++;
      Object.keys(B[k].s).forEach(function(x){ if(N.sube(B[k].ad,B[k].s[x])) return; if(!a||!a.s[x]) r.sube++; });
      Object.keys(B[k].p).forEach(function(x){ var p=B[k].p[x]; if(N.kisi(B[k].ad,p.sube,p.ad)) return; if(p.sube&&(!a||!a.s[norm(p.sube)])&&N.sube(B[k].ad,p.sube)) return; if(!a||!a.p[x]) r.kisi++; }); });
    return r;
  }
  function ekle(yerel,uzak,yerelSil){ var N=engel(yerelSil);
    var K=window.Kayit; if(!K||!K.onayli()) throw new Error('Önce sayfanın üstündeki “Yedek aldım, kayıtları başlat” adımını tamamlayın.');
    yedekDenetle();
    var A=harita(yerel), say={firma:0,sube:0,kisi:0}, atlanan=[];
    /* SGK no bu cihazda kabul edilmezse (çok kısa, başka yerde kullanılıyor) kayıt SGK'sız eklenir ve bildirilir */
    function sgkIle(fn,sgk,ad){ try{ return fn(sgk||''); }catch(e){ if(sgk&&/sgk|sicil/i.test(e&&e.message||'')){ var r=fn(''); atlanan.push(ad+': SGK no eklenmedi ('+(e.message||e)+')'); return r; } throw e; } }
    var yerelFirma={}; try{ (JSON.parse(localStorage.getItem('isg-firms-v1')||'{}').list||[]).forEach(function(f){ if(f&&f.name) yerelFirma[norm(f.name)]=f.id; }); }catch(e){ throw new Error('Firma listesi okunamadı.'); }
    (uzak||[]).forEach(function(F){
      var k=norm(F.ad); if(!k||/AKKURT/i.test(F.ad)||N.firma(F.ad)) return; var fid=yerelFirma[k];
      try{
        if(!fid){ fid=sgkIle(function(g){ return K.firmaEkle({ad:F.ad,sgk:g,adr:(F.info||{}).adr||''}); },(F.info||{}).sgk,F.ad); yerelFirma[k]=fid; say.firma++; }
      }catch(e){ atlanan.push(F.ad+': '+(e&&e.message||e)); return; }
      var var_=A[k]||{s:{},p:{}};
      var subeler={}; (F.subeler||[]).forEach(function(b){ if(norm(b)) subeler[norm(b)]=b; }); (F.kisiler||[]).forEach(function(p){ if(norm(p.sube)) subeler[norm(p.sube)]=p.sube; });
      var yerelSube={}; try{ var cur=JSON.parse(localStorage.getItem('isg-firms-v1')||'{}').list.filter(function(f){ return f.id===fid; })[0]; ((cur&&cur.sb)||[]).forEach(function(b){ yerelSube[norm(b)]=b; }); }catch(e){}
      Object.keys(subeler).forEach(function(sk){
        if(yerelSube[sk]||N.sube(F.ad,subeler[sk])) return;
        var x=((F.sbi||{})[subeler[sk]])||{};
        try{ sgkIle(function(g){ return K.subeEkle(fid,{ad:subeler[sk],sgk:g,adr:x.adr||''}); },x.sgk,F.ad+' › '+subeler[sk]); yerelSube[sk]=subeler[sk].toLocaleUpperCase('tr-TR'); say.sube++; }catch(e){ atlanan.push(F.ad+' › '+subeler[sk]+': '+(e&&e.message||e)); }
      });
      var gruplar={}; (F.kisiler||[]).forEach(function(p){ if(var_.p[norm(p.sube)+'|'+norm(p.ad)]||N.kisi(F.ad,p.sube,p.ad)) return; var sk=norm(p.sube); if(sk&&!yerelSube[sk]) return; var key=sk?yerelSube[sk]:''; (gruplar[key]=gruplar[key]||[]).push({ad:p.ad,gorev:p.gorev,giris:p.giris}); });
      Object.keys(gruplar).forEach(function(sb){
        try{ var o=K.topluEkle(fid,sb,gruplar[sb]); say.kisi+=o.eklenen; }catch(e){ atlanan.push(F.ad+(sb?' › '+sb:'')+' kişileri: '+(e&&e.message||e)); }
      });
    });
    return {say:say,atlanan:atlanan};
  }

  /* ---- Silme işaretleri: bu cihazda silinenler (Kayit çöp kutusu, 30 gün) ve diğer cihazda silinenleri burada silme ---- */
  async function silinenOzet(){
    var K=window.Kayit, r=[]; if(!K||!K.silinenler) return r;
    var fa={}; try{ (JSON.parse(localStorage.getItem('isg-firms-v1')||'{}').list||[]).forEach(function(f){ if(f&&f.id) fa[f.id]=f.name; }); }catch(e){}
    (await K.silinenler()).forEach(function(x){ var d=x.data||{}, ad=d.list&&d.list[0]&&d.list[0].ad, fn=fa[d.fid]; if(ad&&fn&&!/AKKURT/i.test(fn)) r.push({tur:'kisi',firma:bos(fn),sube:bos(d.sb),ad:bos(ad),t:x.t}); });
    (await K.silinenYerler()).forEach(function(x){ var d=x.data||{};
      if(x.type==='firm'){ if(d.f&&d.f.name&&!/AKKURT/i.test(d.f.name)) r.push({tur:'firma',ad:bos(d.f.name),t:x.t}); }
      else { var fn=fa[d.fid]; if(fn&&d.name&&!/AKKURT/i.test(fn)) r.push({tur:'sube',firma:bos(fn),ad:bos(d.name),t:x.t}); } });
    return r;
  }
  /* Diğer cihazda silinmiş olup burada hâlâ duran kayıtlar */
  function silinecekler(yerel,uzakSil){
    var A=harita(yerel), fm={}, out=[], gor={};
    (uzakSil||[]).forEach(function(x){ if(x.tur==='firma') fm[norm(x.ad)]=1; });
    (uzakSil||[]).forEach(function(x){
      var a, id;
      if(x.tur==='firma'){ a=A[norm(x.ad)]; id='f|'+norm(x.ad); if(a&&!gor[id]){ gor[id]=1; out.push({tur:'firma',ad:a.ad}); } }
      else { if(fm[norm(x.firma)]) return; a=A[norm(x.firma)]; if(!a) return;
        if(x.tur==='sube'){ id='s|'+norm(x.firma)+'|'+norm(x.ad); if(a.s[norm(x.ad)]&&!gor[id]){ gor[id]=1; out.push({tur:'sube',firma:a.ad,ad:a.s[norm(x.ad)]}); } }
        else if(x.tur==='kisi'){ id='k|'+norm(x.firma)+'|'+norm(x.sube)+'|'+norm(x.ad); var p=a.p[norm(x.sube)+'|'+norm(x.ad)]; if(p&&!gor[id]){ gor[id]=1; out.push({tur:'kisi',firma:a.ad,sube:p.sube,ad:p.ad}); } } }
    });
    return out;
  }
  function silYazi(x){ return x.tur==='firma'?'Firma: '+x.ad:x.tur==='sube'?'Şube: '+x.firma+' › '+x.ad:'Kişi: '+x.ad+' · '+x.firma+(x.sube?' › '+x.sube:''); }
  /* Önce kişiler, sonra şubeler, sonra firmalar. Her biri geri alınabilir kopyayla silinir (Silinenler, 30 gün). Teksen kaydı bağlı olan firma/şube silinmez. */
  async function sil(liste){
    var K=window.Kayit; if(!K||!K.onayli()) throw new Error('Önce sayfanın üstündeki “Yedek aldım, kayıtları başlat” adımını tamamlayın.');
    yedekDenetle();
    var say={firma:0,sube:0,kisi:0}, atlanan=[], sira={kisi:0,sube:1,firma:2};
    var L=liste.slice().sort(function(a,b){ return sira[a.tur]-sira[b.tur]; });
    for(var i=0;i<L.length;i++){ var x=L[i];
      try{
        var lf=(JSON.parse(localStorage.getItem('isg-firms-v1')||'{}').list||[]).filter(function(f){ return f&&norm(f.name)===norm(x.tur==='firma'?x.ad:x.firma); })[0];
        if(!lf) continue; if(/AKKURT/i.test(lf.name)) continue;
        if(x.tur==='firma'){ await K.yerSil(lf.id,null); say.firma++; }
        else{
          var sb=(lf.sb||[]).filter(function(b){ return norm(b)===norm(x.tur==='sube'?x.ad:x.sube); })[0];
          if(x.tur==='sube'){ if(!sb) continue; await K.yerSil(lf.id,sb); say.sube++; }
          else{ if(x.sube&&!sb) continue; var P=JSON.parse(localStorage.getItem('isg-evrakp-v1')||'{}'), kk=(P[lf.id+'|'+(sb||'')]||[]).filter(function(p){ return norm(p.ad)===norm(x.ad); })[0]; if(!kk) continue; await K.kisiSil(lf.id,sb||'',kk.id,'diğer cihazda silindi'); say.kisi++; }
        }
      }catch(e){ atlanan.push(silYazi(x)+': '+(e&&e.message||e)); }
    }
    return {say:say,atlanan:atlanan};
  }

  /* ---- Değerleri farklı olanlar: ada göre eşleşen kayıtlarda iki cihazdaki görev, işe giriş, SGK no ve adres farkı.
     Zaman bilgisi olmadığı için hangisinin yeni olduğu bilinmez; her satırda siz seçersiniz. Diğer cihazda boş olan değer alınmaz (boşaltma yok). ---- */
  function degisenler(yerel,uzak){
    var A={}, out=[]; (yerel||[]).forEach(function(f){ A[norm(f.ad)]=f; });
    (uzak||[]).forEach(function(G){
      var k=norm(G.ad); if(!k||/AKKURT/i.test(G.ad)) return; var F=A[k]; if(!F) return;
      [['sgk','SGK no'],['adr','Adres']].forEach(function(a){ var d=bos((G.info||{})[a[0]]), b=bos((F.info||{})[a[0]]); if(d&&norm(d)!==norm(b)) out.push({tur:'firma',alan:a[0],ad:a[1],firma:F.ad,sube:'',kisi:'',burada:b,diger:d}); });
      var sb={}; (F.subeler||[]).forEach(function(x){ sb[norm(x)]=x; });
      Object.keys(G.sbi||{}).forEach(function(x){ var yn=sb[norm(x)]; if(!yn) return; var fg=(F.sbi||{})[yn]||{}, dg=G.sbi[x]||{};
        [['sgk','SGK no'],['adr','Adres']].forEach(function(a){ var d=bos(dg[a[0]]), b=bos(fg[a[0]]); if(d&&norm(d)!==norm(b)) out.push({tur:'sube',alan:a[0],ad:a[1],firma:F.ad,sube:yn,kisi:'',burada:b,diger:d}); }); });
      var kp={}; (F.kisiler||[]).forEach(function(p){ kp[norm(p.sube)+'|'+norm(p.ad)]=p; });
      (G.kisiler||[]).forEach(function(q){ var p=kp[norm(q.sube)+'|'+norm(q.ad)]; if(!p) return;
        [['gorev','Görev'],['giris','İşe giriş']].forEach(function(a){ var d=bos(q[a[0]]), b=bos(p[a[0]]); if(d&&norm(d)!==norm(b)) out.push({tur:'kisi',alan:a[0],ad:a[1],firma:F.ad,sube:p.sube||'',kisi:p.ad,burada:b,diger:d}); }); });
    });
    return out;
  }
  function degerYazi(x){ return (x.tur==='kisi'?x.kisi+' · ':x.tur==='sube'?x.sube+' · ':'')+x.firma+' — '+x.ad; }
  /* Tek satırı bu cihaza uygular. Yalnız o alan değişir, öteki bilgiler (T.C., eğitimler vb.) korunur. */
  function degerAl(x){
    var K=window.Kayit; if(!K||!K.onayli()) throw new Error('Önce sayfanın üstündeki “Yedek aldım, kayıtları başlat” adımını tamamlayın.');
    yedekDenetle();
    var lf=(JSON.parse(localStorage.getItem('isg-firms-v1')||'{}').list||[]).filter(function(f){ return f&&norm(f.name)===norm(x.firma); })[0];
    if(!lf) throw new Error('Firma bu cihazda bulunamadı.'); if(/AKKURT/i.test(lf.name)) throw new Error('Akkurtlar değiştirilmez.');
    if(x.tur==='firma'){ var i=lf.info||{}; K.firmaDuzenle(lf.id,{ad:lf.name,sgk:x.alan==='sgk'?x.diger:(i.sgk||''),adr:x.alan==='adr'?x.diger:(i.adr||'')}); return; }
    var sb=(lf.sb||[]).filter(function(b){ return norm(b)===norm(x.sube); })[0];
    if(x.tur==='sube'){ if(!sb) throw new Error('Şube bulunamadı.'); var j=(lf.sbi||{})[sb]||{}; K.subeDuzenle(lf.id,sb,{sgk:x.alan==='sgk'?x.diger:(j.sgk||''),adr:x.alan==='adr'?x.diger:(j.adr||'')}); return; }
    var P=JSON.parse(localStorage.getItem('isg-evrakp-v1')||'{}'), k=(P[lf.id+'|'+(sb||'')]||[]).filter(function(p){ return norm(p.ad)===norm(x.kisi); })[0];
    if(!k) throw new Error('Kişi bulunamadı.');
    K.kisiYaz(lf.id,sb||'',k.id,{ad:k.ad,gorev:x.alan==='gorev'?x.diger:(k.gorev||''),giris:x.alan==='giris'?x.diger:(k.giris||'')});
  }
  function say(L){ var s=0,p=0; (L||[]).forEach(function(f){ s+=(f.subeler||[]).length; p+=(f.kisiler||[]).length; }); return (L||[]).length+' firma · '+s+' şube · '+p+' kişi'; }

  function yedekDugmesi(sd,e){
    if(!(e&&e.yedek&&window.Yedek)) return; var E=function(t,c,x){ var n=document.createElement(t); if(c) n.className=c; if(x!=null) n.textContent=x; return n; };
    var by=E('button','dugme','Yedeği şimdi indir'); by.type='button'; sd.appendChild(document.createElement('br')); sd.appendChild(by);
    by.addEventListener('click',function(){ by.disabled=true; window.Yedek.indir().then(function(r){ sd.className='durum'; sd.textContent='Yedek indirildi: '+r.ad+' ('+r.ozet+'). İndirilenler klasöründe olduğunu kontrol edin, sonra düğmeye yeniden basın.'; },function(x){ by.disabled=false; sd.className='durum hata'; sd.textContent=x&&x.message||String(x); }); });
  }
  function sayfa(U){
    var E=U.E, ana=document.getElementById('ana');
    U.sayfa('Cihaz farkı','İki cihazdaki firma, şube ve personeli karşılaştırır. Karşılaştırma kayıt değiştirmez. İsterseniz diğer cihazdaki eksikleri ekleyebilir veya diğer cihazda silinenleri burada da silebilirsiniz; her ikisi için önce liste gösterilir. Var olan bilgi üzerine yazılmaz.',[['İki cihaz eşitleme','#esitle']]);
    ana.appendChild(E('p','not','Karşılaştırmaya girenler: firma, şube, SGK no ve adres, kişi adı soyadı, görevi ve işe giriş tarihi. T.C. no, engel, gebelik ve eğitim bilgisi girmez. Önce bir cihazda, sonra diğerinde “Karşılaştır”a basın; ilk cihazda bir kez daha basın.'));
    var durum=E('p','durum'); durum.setAttribute('role','status'); var sonuc=E('div');
    var b=E('button','dugme ana','Karşılaştır'); b.type='button';
    b.addEventListener('click',function(){
      b.disabled=true; durum.className='durum'; durum.textContent='Okunuyor ve gönderiliyor…'; sonuc.textContent='';
      Promise.resolve().then(function(){ return ORT.ayar(); }).then(function(a){
        if(!a) throw new Error('Önce “İki cihaz eşitleme” sayfasında eşitlemeyi kurun.');
        var benim=ozet(); return silinenOzet().catch(function(){ return []; }).then(function(sl){ return gonderAl(a,benim,sl).then(function(diger){ return {benim:benim,diger:diger,sil:sl}; }); });
      }).then(function(s){
        b.disabled=false; durum.className='durum'; durum.textContent='Bu cihaz: '+say(s.benim)+' ('+new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})+').';
        if(!s.diger){ sonuc.appendChild(E('p','bilgi','Diğer cihaz henüz özetini göndermedi. Diğer cihazda bu sayfayı açıp “Karşılaştır”a basın; sonra buraya dönüp yeniden basın.')); return; }
        var r=karsilastir(s.benim,s.diger.firmalar), fark=r.firmaBurada.length+r.firmaDiger.length+r.subeBurada.length+r.subeDiger.length+r.kisiBurada.length+r.kisiDiger.length+r.gorev.length;
        sonuc.appendChild(E('p','bilgi','Diğer cihaz: '+say(s.diger.firmalar)+' (özet saati: '+new Date(s.diger.t).toLocaleString('tr-TR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+'). Özet o saatteki halidir; diğer cihazda sonradan yapılan değişiklikler görünmez.'));
        var es=eksikSay(s.benim,s.diger.firmalar,s.sil);
        if(es.firma+es.sube+es.kisi){
          var ek=E('div','bilgi'); ek.appendChild(E('p',null,'Diğer cihazda olup bu cihazda olmayan: '+es.firma+' firma, '+es.sube+' şube, '+es.kisi+' kişi. Bunları bu cihaza ekleyebilirsiniz. Var olan hiçbir kayıt değişmez, hiçbir şey silinmez; T.C. no, engel ve gebelik bilgisi taşınmaz.'));
          var be=E('button','dugme ana','Eksikleri bu cihaza ekle'); be.type='button'; ek.appendChild(be); var sd=E('p','durum'); sd.setAttribute('role','status'); ek.appendChild(sd); sonuc.appendChild(ek);
          be.addEventListener('click',function(){
            if(!confirm(es.firma+' firma, '+es.sube+' şube ve '+es.kisi+' kişi bu cihaza eklenecek.\nVar olan kayıtlar değişmez. Bu cihazın yedeğini aldınız mı?')) return;
            try{ var o=ekle(s.benim,s.diger.firmalar,s.sil); be.disabled=true; sd.className='durum'; sd.textContent='Eklendi: '+o.say.firma+' firma, '+o.say.sube+' şube, '+o.say.kisi+' kişi.'+(o.atlanan.length?' Atlanan '+o.atlanan.length+': '+o.atlanan.slice(0,5).join(' | ')+(o.atlanan.length>5?' …':''):'')+' Sonucu görmek için “Karşılaştır”a yeniden basın.'; }
            catch(e){ sd.className='durum hata'; sd.textContent=e&&e.message||String(e);
              yedekDugmesi(sd,e); }
          });
        }
        var sl=silinecekler(s.benim,(s.diger.silinen||[]));
        if(sl.length){
          var sk=E('div','bilgi uyari'); sk.appendChild(E('p',null,'Diğer cihazda silinmiş, bu cihazda hâlâ duran '+sl.length+' kayıt var:')); var ul2=E('ul'); sl.slice(0,60).forEach(function(x){ ul2.appendChild(E('li',null,silYazi(x))); }); if(sl.length>60) ul2.appendChild(E('li',null,'… ve '+(sl.length-60)+' tane daha')); sk.appendChild(ul2);
          sk.appendChild(E('p','not','Bunlar burada da silinir. Silinenler 30 gün saklanır, Firmalar sayfasındaki “Silinenler”den geri alınabilir. Teksen kaydı bağlı olan firma veya şube silinmez. Dikkat: bu kayıtları diğer cihazda sildikten sonra burada yeniden kullandıysanız silmeyin.'));
          var bs=E('button','dugme','Bu kayıtları burada da sil'); bs.type='button'; sk.appendChild(bs); var ss=E('p','durum'); ss.setAttribute('role','status'); sk.appendChild(ss); sonuc.appendChild(sk);
          bs.addEventListener('click',function(){
            if(!confirm(sl.length+' kayıt bu cihazdan silinecek (30 gün içinde geri alınabilir).\nBu cihazın yedeğini aldınız mı?')) return;
            bs.disabled=true; sil(sl).then(function(o){ ss.className='durum'; ss.textContent='Silindi: '+o.say.firma+' firma, '+o.say.sube+' şube, '+o.say.kisi+' kişi.'+(o.atlanan.length?' Silinemeyen '+o.atlanan.length+': '+o.atlanan.slice(0,4).join(' | ')+(o.atlanan.length>4?' …':''):'')+' Sonucu görmek için “Karşılaştır”a yeniden basın.'; },function(e){ bs.disabled=false; ss.className='durum hata'; ss.textContent=e&&e.message||String(e); yedekDugmesi(ss,e); });
          });
        }
        var dg=degisenler(s.benim,s.diger.firmalar);
        if(dg.length){
          var dk=E('div','bilgi'); dk.appendChild(E('p',null,'İki cihazda değeri farklı olan '+dg.length+' bilgi var (ada göre eşleşen kayıtlar). Hangisinin yeni olduğu bilinmediği için her satırda siz seçersiniz; “Diğerini al” bu cihazdaki değeri diğer cihazdakiyle değiştirir.'));
          dg.slice(0,40).forEach(function(x){ var sat=E('div','satir-fark'); sat.appendChild(E('b',null,degerYazi(x))); sat.appendChild(E('div',null,'Bu cihaz: '+(x.burada||'(boş)'))); sat.appendChild(E('div',null,'Diğer cihaz: '+x.diger));
            var bd=E('button','dugme','Diğerini al'); bd.type='button'; var sd2=E('span','durum'); sd2.setAttribute('role','status'); sat.appendChild(bd); sat.appendChild(sd2);
            bd.addEventListener('click',function(){ if(!confirm(degerYazi(x)+'\nBu cihazdaki değer: '+(x.burada||'(boş)')+'\nYeni değer: '+x.diger+'\nDeğiştirilsin mi? (Yedek aldınız mı?)')) return; try{ degerAl(x); bd.disabled=true; sd2.className='durum'; sd2.textContent=' Alındı.'; }catch(e){ sd2.className='durum hata'; sd2.textContent=' '+(e&&e.message||String(e)); yedekDugmesi(sd2,e); } });
            dk.appendChild(sat); });
          if(dg.length>40) dk.appendChild(E('p','not','… ve '+(dg.length-40)+' tane daha; ilk 40 görünüyor. Birkaçını alıp “Karşılaştır”a yeniden basın.'));
          sonuc.appendChild(dk);
        }
        if(!fark){ sonuc.appendChild(E('p','bilgi','Fark yok: iki cihazdaki adlar aynı.')); return; }
        [['Yalnız bu cihazdaki firmalar',r.firmaBurada],['Yalnız diğer cihazdaki firmalar',r.firmaDiger],['Ortak firmada yalnız bu cihazdaki şubeler',r.subeBurada],['Ortak firmada yalnız diğer cihazdaki şubeler',r.subeDiger],
         ['Yalnız bu cihazdaki kişiler',r.kisiBurada],['Yalnız diğer cihazdaki kişiler',r.kisiDiger],['Görevi farklı olan kişiler',r.gorev]].forEach(function(x){
          if(!x[1].length) return; var h=E('h2',null,x[0]+' ('+x[1].length+')'); sonuc.appendChild(h); var ul=E('ul');
          x[1].slice(0,100).forEach(function(t){ ul.appendChild(E('li',null,t)); }); if(x[1].length>100) ul.appendChild(E('li',null,'… ve '+(x[1].length-100)+' tane daha')); sonuc.appendChild(ul); });
      }).catch(function(e){ b.disabled=false; durum.className='durum hata'; durum.textContent=e&&e.message||String(e); });
    });
    ana.appendChild(b); ana.appendChild(durum); ana.appendChild(sonuc);
  }
  return {bagla:function(o){ ORT=o; },sayfa:sayfa,_test:{karsilastir:karsilastir,ozet:ozet,norm:norm,ekle:ekle,silinenOzet:silinenOzet,degisenler:degisenler,degerAl:degerAl,silinecekler:silinecekler,sil:sil}};
})();
