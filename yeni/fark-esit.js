/* Cihaz farkı (yalnız okuma): bu cihazdaki firma, şube ve personel adlarının özeti ile diğer cihazınkini karşılaştırır.
   Hiçbir firma, şube veya personel kaydı DEĞİŞTİRİLMEZ. Özete yalnız adlar girer: firma, şube, kişi adı soyadı ve görevi.
   T.C. kimlik no, engel, gebelik, eğitim ve ziyaret bilgisi özete girmez. Özet ziyaretlerle aynı gizli depoya, aynı parolayla şifreli yazılır (fark.sifreli.json).
   Her cihaz yalnız kendi özetini yazar; kayıt bazında birleştirme yapılmaz. */
window.FarkEsit=(function(){
  var DOSYA='fark.sifreli.json', CIHAZ='kigu-fark-cihaz', ORT=null;

  function norm(s){ return String(s==null?'':s).replace(/\s+/g,' ').trim().toLocaleLowerCase('tr-TR'); }
  function bos(s){ return String(s==null?'':s).replace(/\s+/g,' ').trim(); }
  function cihazKodu(){ try{ var k=localStorage.getItem(CIHAZ); if(!k){ k='c'+Date.now().toString(36)+Math.random().toString(36).slice(2,8); localStorage.setItem(CIHAZ,k); } return k; }catch(e){ return 'c-gecici'; } }

  /* Yalnız okur: firma listesi ve personel kayıtları */
  function ozet(){
    var FM=null, P={};
    try{ FM=JSON.parse(localStorage.getItem('isg-firms-v1')||'null'); }catch(e){ throw new Error('Firma listesi okunamadı.'); }
    try{ P=JSON.parse(localStorage.getItem('isg-evrakp-v1')||'{}')||{}; }catch(e){ throw new Error('Personel listesi okunamadı.'); }
    var liste=(FM&&Array.isArray(FM.list)?FM.list:[]).filter(function(f){ return f&&f.name&&!f.draft; });
    return liste.map(function(f){
      var kisiler=[];
      Object.keys(P).forEach(function(key){
        var i=key.indexOf('|'); if(key.slice(0,i)!==f.id) return;
        var sube=key.slice(i+1); (P[key]||[]).forEach(function(k){ if(k&&k.ad) kisiler.push({sube:bos(sube),ad:bos(k.ad),gorev:bos(k.gorev)}); });
      });
      return {ad:bos(f.name),subeler:(f.sb||[]).map(bos),kisiler:kisiler};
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
  async function gonderAl(a,benim){
    for(var i=0;i<4;i++){
      var d=await dosyaAl(a), hepsi=d?await coz(a,d.zarf):{};
      hepsi[cihazKodu()]={t:Date.now(),firmalar:benim};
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
  function say(L){ var s=0,p=0; (L||[]).forEach(function(f){ s+=(f.subeler||[]).length; p+=(f.kisiler||[]).length; }); return (L||[]).length+' firma · '+s+' şube · '+p+' kişi'; }

  function sayfa(U){
    var E=U.E, ana=document.getElementById('ana');
    U.sayfa('Cihaz farkı','İki cihazdaki firma, şube ve personel adlarını karşılaştırır. Hiçbir kaydı değiştirmez.',[['İki cihaz eşitleme','#esitle']]);
    ana.appendChild(E('p','not','Karşılaştırmaya yalnız adlar girer: firma, şube, kişi adı soyadı ve görevi. T.C. no, engel, gebelik ve eğitim bilgisi girmez. Önce bir cihazda, sonra diğerinde “Karşılaştır”a basın; ilk cihazda bir kez daha basın.'));
    var durum=E('p','durum'); durum.setAttribute('role','status'); var sonuc=E('div');
    var b=E('button','dugme ana','Karşılaştır'); b.type='button';
    b.addEventListener('click',function(){
      b.disabled=true; durum.className='durum'; durum.textContent='Okunuyor ve gönderiliyor…'; sonuc.textContent='';
      Promise.resolve().then(function(){ return ORT.ayar(); }).then(function(a){
        if(!a) throw new Error('Önce “İki cihaz eşitleme” sayfasında eşitlemeyi kurun.');
        var benim=ozet(); return gonderAl(a,benim).then(function(diger){ return {benim:benim,diger:diger}; });
      }).then(function(s){
        b.disabled=false; durum.className='durum'; durum.textContent='Bu cihaz: '+say(s.benim)+' ('+new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})+').';
        if(!s.diger){ sonuc.appendChild(E('p','bilgi','Diğer cihaz henüz özetini göndermedi. Diğer cihazda bu sayfayı açıp “Karşılaştır”a basın; sonra buraya dönüp yeniden basın.')); return; }
        var r=karsilastir(s.benim,s.diger.firmalar), fark=r.firmaBurada.length+r.firmaDiger.length+r.subeBurada.length+r.subeDiger.length+r.kisiBurada.length+r.kisiDiger.length+r.gorev.length;
        sonuc.appendChild(E('p','bilgi','Diğer cihaz: '+say(s.diger.firmalar)+' (özet saati: '+new Date(s.diger.t).toLocaleString('tr-TR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+'). Özet o saatteki halidir; diğer cihazda sonradan yapılan değişiklikler görünmez.'));
        if(!fark){ sonuc.appendChild(E('p','bilgi','Fark yok: iki cihazdaki adlar aynı.')); return; }
        [['Yalnız bu cihazdaki firmalar',r.firmaBurada],['Yalnız diğer cihazdaki firmalar',r.firmaDiger],['Ortak firmada yalnız bu cihazdaki şubeler',r.subeBurada],['Ortak firmada yalnız diğer cihazdaki şubeler',r.subeDiger],
         ['Yalnız bu cihazdaki kişiler',r.kisiBurada],['Yalnız diğer cihazdaki kişiler',r.kisiDiger],['Görevi farklı olan kişiler',r.gorev]].forEach(function(x){
          if(!x[1].length) return; var h=E('h2',null,x[0]+' ('+x[1].length+')'); sonuc.appendChild(h); var ul=E('ul');
          x[1].slice(0,100).forEach(function(t){ ul.appendChild(E('li',null,t)); }); if(x[1].length>100) ul.appendChild(E('li',null,'… ve '+(x[1].length-100)+' tane daha')); sonuc.appendChild(ul); });
      }).catch(function(e){ b.disabled=false; durum.className='durum hata'; durum.textContent=e&&e.message||String(e); });
    });
    ana.appendChild(b); ana.appendChild(durum); ana.appendChild(sonuc);
  }
  return {bagla:function(o){ ORT=o; },sayfa:sayfa,_test:{karsilastir:karsilastir,ozet:ozet,norm:norm}};
})();
