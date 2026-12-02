/* İki cihaz eşitleme, iş kazası kayıtları. Ziyaretlerle aynı gizli depo ve parola, ayrı dosya (kaza.sifreli.json). Kayıt silinmez, 'silindi' işaretlenir. Kayıt bazında birleştirilir: yalnız bir cihaz değiştirdiyse o alınır, ikisi de değiştirdiyse son düzenleme (g) kalır. */
window.KazaEsit=(function(){
  var DOSYA='kaza.sifreli.json';
  var ORT=null, hata='', son=0;

  function sabit(x){ if(Array.isArray(x)) return '['+x.map(sabit).join(',')+']'; if(x&&typeof x==='object') return '{'+Object.keys(x).sort().filter(function(k){ return x[k]!==undefined; }).map(function(k){ return JSON.stringify(k)+':'+sabit(x[k]); }).join(',')+'}'; return JSON.stringify(x===undefined?null:x); }
  function imza(k){ var c=Object.assign({},k); delete c.g; return sabit(c); }
  function birKayit(taban,yerel,uzak){
    if(!yerel) return Object.assign({},uzak);
    if(!uzak) return Object.assign({},yerel);
    var ys=imza(yerel), us=imza(uzak); if(ys===us) return Object.assign({},(yerel.g||0)>=(uzak.g||0)?yerel:uzak);
    if(taban){ var ti=imza(taban); if(ys===ti) return Object.assign({},uzak); if(us===ti) return Object.assign({},yerel); }
    return Object.assign({},(yerel.g||0)>=(uzak.g||0)?yerel:uzak);
  }
  function harita(L){ var o={}; (L||[]).forEach(function(k){ o[k.id]=k; }); return o; }
  function hepsi(taban,yerel,uzak){
    var l=harita(yerel), u=harita(uzak), sira=yerel.map(function(k){ return k.id; });
    uzak.forEach(function(k){ if(!l[k.id]) sira.push(k.id); });
    return sira.map(function(id){ return birKayit(taban[id],l[id],u[id]); });
  }

  async function dosyaAl(a){
    var r=await ORT.istek(a,'/contents/'+DOSYA); if(r.status===404) return null; if(!r.ok) throw ORT.ghHata(r);
    var d=await r.json(), icerik=d.content;
    if(!icerik){ var rb=await ORT.istek(a,'/git/blobs/'+d.sha); if(!rb.ok) throw ORT.ghHata(rb); icerik=(await rb.json()).content; }
    return {sha:d.sha,zarf:ORT.zarf(new TextDecoder().decode(ORT.ub64(icerik)))};
  }
  async function coz(a,z){
    if(z.tuz!==a.tuz) throw new Error('Depodaki iş kazası kayıt dosyası başka bir kurulumla oluşturulmuş. Üzerine yazılmadı.');
    var acik; try{ acik=await crypto.subtle.decrypt({name:'AES-GCM',iv:ORT.ub64(z.iv)},a.anahtar,ORT.ub64(z.veri)); }catch(e){ throw new Error('Depodaki iş kazası kayıt dosyası açılamadı. Üzerine yazılmadı.'); }
    return window.Kaza.coz(new TextDecoder().decode(acik)).list;
  }
  async function sifrele(a,list){
    var iv=crypto.getRandomValues(new Uint8Array(12)), veri=await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},a.anahtar,new TextEncoder().encode(JSON.stringify({v:1,list:list})));
    return JSON.stringify({app:'kigu-esit',v:1,tuz:a.tuz,iv:ORT.b64(iv),veri:ORT.b64(new Uint8Array(veri))});
  }
  function durumOku(){ return ORT.depo('readonly',function(s){ return s.get('kaza'); }); }

  /* Okuma, birleştirme ve yazma arada beklemeden yapılır */
  function uygula(taban,uzak){
    var ham=localStorage.getItem(window.Kaza.ANAHTAR), yerel=window.Kaza.coz(ham).list;
    var yeni=hepsi(taban,yerel,uzak), eski=harita(yerel);
    var degisti=yeni.some(function(k){ var o=eski[k.id]; return !o||imza(o)!==imza(k); });
    var metin=JSON.stringify({v:1,list:yeni});
    if(yeni.length&&metin!==ham){ try{ localStorage.setItem(window.Kaza.ANAHTAR,metin); }catch(e){ throw new Error('Gelen iş kazası kayıtları kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); } }
    return {list:yeni,degisti:degisti};
  }
  /* Sayılar hemen güncellenir. Açık pencere veya yazı kutusu varken sayfa yeniden çizilmez. */
  function ekranYenile(){
    var UI=ORT.UI(); UI.isaretYenile();
    if(document.getElementById('pencere').open||ORT.yaziyor()) return;
    if(/^#(ana|bugun|pano\/.*|takvim|karne|kaza)?$/.test(location.hash||'#')){ var y=window.scrollY; UI.ciz(); window.scrollTo(0,y); }
  }
  async function calis(a){
    for(var i=0;i<4;i++){
      var d=await dosyaAl(a), uzak=d?await coz(a,d.zarf):[];
      var st=await durumOku(), gecerli=st&&st.depo===a.depo&&st.tuz===a.tuz, taban=gecerli?st.taban:{};
      if(!d&&!window.Kaza.oku().list.length) return;
      var s=uygula(taban,uzak);
      if(s.degisti) ekranYenile();
      var u=harita(uzak), gonder=!d||s.list.some(function(k){ return !u[k.id]||imza(u[k.id])!==imza(k); });
      var ortak=uzak;
      if(gonder){
        await ORT.depoDenetle(a);
        var g={message:'esitleme',content:ORT.b64(new TextEncoder().encode(await sifrele(a,s.list)))}; if(d) g.sha=d.sha;
        var r=await ORT.istek(a,'/contents/'+DOSYA,{method:'PUT',body:JSON.stringify(g)});
        if(r.status===409||r.status===422) continue; if(!r.ok) throw ORT.ghHata(r);
        ortak=s.list;
      }
      /* bu arada eşitleme kapatıldıysa durum yazılmaz */
      if(!(await ORT.ayarVar())) return;
      await ORT.depo('readwrite',function(x){ return x.put({k:'kaza',depo:a.depo,tuz:a.tuz,taban:harita(ortak),son:Date.now()}); });
      son=Date.now(); return;
    }
    throw new Error('Diğer cihaz aynı anda yazıyor; biraz sonra yeniden denenecek.');
  }
  return {
    bagla:function(o){ ORT=o; },
    tur:function(a){ return calis(a).then(function(){ hata=''; },function(e){ hata=e&&e.message||String(e); }); },
    atla:function(){ hata='Eşitleme kurulumu geçersiz olduğu için iş kazası kayıtları gönderilmedi.'; },
    sifirla:function(){ hata=''; son=0; return ORT.depo('readwrite',function(s){ return s.delete('kaza'); }); },
    hataVar:function(){ return !!hata; },
    durumYazi:function(){ var s=son?'son eşitleme '+ORT.saat(son):'bu açılışta henüz eşitlenmedi'; return hata?'EŞİTLENEMEDİ · '+hata:s; },
    _test:{birKayit:birKayit,imza:imza}
  };
})();
