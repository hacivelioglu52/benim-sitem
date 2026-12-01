/* İki cihaz eşitleme, elle uygunsuzluk kapatma işaretleri. Ziyaretlerle aynı gizli depo ve parola, ayrı dosya (uygkapat.sifreli.json).
   Hiçbir kayıt kaldırılmaz: işareti kaldırmak da bir işlemdir. Kayıtlar Teksen uygunsuzluk kimliğiyle eşlenir. Teksen, firma ve personel kayıtlarına yazmaz. */
window.UygKapatEsit=(function(){
  var DOSYA='uygkapat.sifreli.json', DURUM=['tarih','gz','silindi','it'];
  var ORT=null, hata='', son=0;

  function sabit(x){ if(Array.isArray(x)) return '['+x.map(sabit).join(',')+']'; if(x&&typeof x==='object') return '{'+Object.keys(x).sort().filter(function(k){ return x[k]!==undefined; }).map(function(k){ return JSON.stringify(k)+':'+sabit(x[k]); }).join(',')+'}'; return JSON.stringify(x===undefined?null:x); }
  function durumu(k){ return sabit(DURUM.map(function(a){ return k[a]||''; })); }
  function imza(k){ return sabit([durumu(k),k.not||'']); }
  /* taban: iki cihazın en son ortak gördüğü hal. İşaretin durumu (tarih, kaldırma) bir bütündür: yalnız bir taraf değiştirdiyse o alınır,
     ikisi de değiştirdiyse son işlem kalır. İki cihaz notu farklı yazdıysa ikisi de tutulur. */
  function birKayit(taban,yerel,uzak){
    if(!yerel) return Object.assign({},uzak);
    if(!uzak) return Object.assign({},yerel);
    var yy=(yerel.it||0)>=(uzak.it||0), y=yy?yerel:uzak, e=yy?uzak:yerel;
    var al=taban&&durumu(y)===durumu(taban)?e:y;
    var s=Object.assign({},al);
    var yn=yerel.not||'', un=uzak.not||'', tn=taban?taban.not||'':null;
    if(yn===un) s.not=yn;
    else if(tn!==null&&yn===tn) s.not=un;
    else if(tn!==null&&un===tn) s.not=yn;
    else s.not=window.UygKapat.notBirlestir(y.not,e.not);
    s.t=Math.max(yerel.t||0,uzak.t||0);
    return s;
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
    if(z.tuz!==a.tuz) throw new Error('Depodaki uygunsuzluk işareti dosyası başka bir kurulumla oluşturulmuş. Üzerine yazılmadı.');
    var acik; try{ acik=await crypto.subtle.decrypt({name:'AES-GCM',iv:ORT.ub64(z.iv)},a.anahtar,ORT.ub64(z.veri)); }catch(e){ throw new Error('Depodaki uygunsuzluk işareti dosyası açılamadı. Üzerine yazılmadı.'); }
    return window.UygKapat.coz(new TextDecoder().decode(acik)).list;
  }
  async function sifrele(a,list){
    var iv=crypto.getRandomValues(new Uint8Array(12)), veri=await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},a.anahtar,new TextEncoder().encode(JSON.stringify({v:1,list:list})));
    return JSON.stringify({app:'kigu-esit',v:1,tuz:a.tuz,iv:ORT.b64(iv),veri:ORT.b64(new Uint8Array(veri))});
  }
  function durumOku(){ return ORT.depo('readonly',function(s){ return s.get('uygkapat'); }); }

  /* Okuma, birleştirme ve yazma arada beklemeden yapılır */
  function uygula(taban,uzak){
    var ham=localStorage.getItem(window.UygKapat.ANAHTAR), yerel=window.UygKapat.coz(ham).list;
    var yeni=hepsi(taban,yerel,uzak), eski=harita(yerel);
    var degisti=yeni.some(function(k){ var o=eski[k.id]; return !o||imza(o)!==imza(k); });
    var metin=JSON.stringify({v:1,list:yeni});
    if(yeni.length&&metin!==ham){ try{ localStorage.setItem(window.UygKapat.ANAHTAR,metin); }catch(e){ throw new Error('Gelen uygunsuzluk işaretleri kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); } }
    return {list:yeni,degisti:degisti};
  }
  /* Sayılar hemen güncellenir. Açık pencere veya yazı kutusu varken sayfa yeniden çizilmez. */
  function ekranYenile(){
    var UI=ORT.UI(); UI.isaretYenile();
    if(document.getElementById('pencere').open||ORT.yaziyor()) return;
    if(/^#(ana|bugun|pano\/.*|takvim|karne)?$/.test(location.hash||'#')){ var y=window.scrollY; UI.ciz(); window.scrollTo(0,y); }
  }
  async function calis(a){
    for(var i=0;i<4;i++){
      var d=await dosyaAl(a), uzak=d?await coz(a,d.zarf):[];
      var st=await durumOku(), gecerli=st&&st.depo===a.depo&&st.tuz===a.tuz, taban=gecerli?st.taban:{};
      if(!d&&!window.UygKapat.oku().list.length) return;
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
      await ORT.depo('readwrite',function(x){ return x.put({k:'uygkapat',depo:a.depo,tuz:a.tuz,taban:harita(ortak),son:Date.now()}); });
      son=Date.now(); return;
    }
    throw new Error('Diğer cihaz aynı anda yazıyor; biraz sonra yeniden denenecek.');
  }
  return {
    bagla:function(o){ ORT=o; },
    tur:function(a){ return calis(a).then(function(){ hata=''; },function(e){ hata=e&&e.message||String(e); }); },
    atla:function(){ hata='Eşitleme kurulumu geçersiz olduğu için uygunsuzluk işaretleri gönderilmedi.'; },
    sifirla:function(){ hata=''; son=0; return ORT.depo('readwrite',function(s){ return s.delete('uygkapat'); }); },
    hataVar:function(){ return !!hata; },
    durumYazi:function(){ var s=son?'son eşitleme '+ORT.saat(son):'bu açılışta henüz eşitlenmedi'; return hata?'EŞİTLENEMEDİ · '+hata:s; },
    _test:{birKayit:birKayit,imza:imza}
  };
})();
