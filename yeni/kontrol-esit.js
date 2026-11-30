/* İki cihaz eşitleme, kontrol ve ölçüm takvimi. Ziyaretlerle aynı gizli depo ve parola, ayrı dosya (kontrol.sifreli.json).
   Hiçbir kayıt kaldırılmaz: silme bir işarettir. Firma, personel ve Teksen kayıtlarını yalnız okur (kaydı doğru firmaya bağlamak için). */
window.KontrolEsit=(function(){
  var DOSYA='kontrol.sifreli.json', ALAN=['tur','ad','son','ay','sonraki','not','silindi'];
  var ORT=null, hata='', son=0, kurulu=false;

  function sabit(x){ if(Array.isArray(x)) return '['+x.map(sabit).join(',')+']'; if(x&&typeof x==='object') return '{'+Object.keys(x).sort().filter(function(k){ return x[k]!==undefined; }).map(function(k){ return JSON.stringify(k)+':'+sabit(x[k]); }).join(',')+'}'; return JSON.stringify(x===undefined?null:x); }
  /* Cihaza özgü firma kimliği karşılaştırmaya girmez */
  function imza(k){ return sabit(ALAN.map(function(a){ return k[a]||''; }).concat([k.yer||null])); }
  /* taban: iki cihazın en son ortak gördüğü hal. Alan alan: yalnız bir taraf değiştirdiyse o alınır, ikisi de değiştirdiyse yeni olan kalır. */
  function birKayit(taban,yerel,uzak){
    if(!yerel) return Object.assign({},uzak);
    if(!uzak) return Object.assign({},yerel);
    var yy=(yerel.t||0)>=(uzak.t||0), y=yy?yerel:uzak, e=yy?uzak:yerel, s=Object.assign({},e,y);
    ALAN.concat(['yer']).forEach(function(a){
      var al=y;
      if(taban&&sabit(y[a]||'')===sabit(taban[a]||'')) al=e;
      if(al[a]===undefined) delete s[a]; else s[a]=al[a];
    });
    /* İki cihaz notu farklı yazdıysa ikisi de tutulur */
    var yn=yerel.not||'', un=uzak.not||'', tn=taban?taban.not||'':null;
    if(yn!==un&&(tn===null||(yn!==tn&&un!==tn))){
      var a=y.not||'', b=e.not||'';
      s.not=!a?b:!b?a:a.indexOf(b)>=0?a:b.indexOf(a)>=0?b:a+'\n[Diğer cihazda yazılan]: '+b;
    }
    s.t=Math.max(yerel.t||0,uzak.t||0);
    return s;
  }
  function harita(L){ var o={}; (L||[]).forEach(function(k){ o[k.id]=k; }); return o; }
  /* Bu cihazdaki doğru firma: önce aynı kimlik, sonra SGK sicil no / ad. Emin olunamazsa kullanıcıya sorulur. */
  function yerlestir(Y,s,yerel,uzak){
    function bul(k){ return k?Y.anahtar[k.fid+'|'+k.sube]||null:null; }
    var tarif=s.yer, u=null;
    /* Kayıt diğer cihazda başka bir yere bağlandıysa eski yerde bırakılmaz */
    if(yerel&&yerel.yer&&tarif&&sabit(tarif)!==sabit(yerel.yer)){
      u=bul(uzak)||ORT.esle(Y,tarif);
      if(u){ s.fid=u.fid; s.sube=u.sube; } else { s.fid=''; s.sube=''; }
      return s;
    }
    u=bul(yerel)||bul(uzak)||ORT.esle(Y,tarif);
    if(u){ s.fid=u.fid; s.sube=u.sube; }
    else { var k=yerel||uzak; s.fid=k.fid; s.sube=k.sube; }
    return s;
  }
  function hepsi(Y,taban,yerel,uzak){
    var l=harita(yerel), u=harita(uzak), sira=yerel.map(function(k){ return k.id; });
    uzak.forEach(function(k){ if(!l[k.id]) sira.push(k.id); });
    return sira.map(function(id){ return yerlestir(Y,birKayit(taban[id],l[id],u[id]),l[id],u[id]); });
  }

  async function dosyaAl(a){
    var r=await ORT.istek(a,'/contents/'+DOSYA); if(r.status===404) return null; if(!r.ok) throw ORT.ghHata(r);
    var d=await r.json(), icerik=d.content;
    if(!icerik){ var rb=await ORT.istek(a,'/git/blobs/'+d.sha); if(!rb.ok) throw ORT.ghHata(rb); icerik=(await rb.json()).content; }
    return {sha:d.sha,zarf:ORT.zarf(new TextDecoder().decode(ORT.ub64(icerik)))};
  }
  async function coz(a,z){
    if(z.tuz!==a.tuz) throw new Error('Depodaki kontrol takvimi dosyası başka bir kurulumla oluşturulmuş. Üzerine yazılmadı.');
    var acik; try{ acik=await crypto.subtle.decrypt({name:'AES-GCM',iv:ORT.ub64(z.iv)},a.anahtar,ORT.ub64(z.veri)); }catch(e){ throw new Error('Depodaki kontrol takvimi dosyası açılamadı. Üzerine yazılmadı.'); }
    return window.Kontrol.coz(new TextDecoder().decode(acik)).list;
  }
  async function sifrele(a,list){
    var iv=crypto.getRandomValues(new Uint8Array(12)), veri=await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},a.anahtar,new TextEncoder().encode(JSON.stringify({v:1,list:list})));
    return JSON.stringify({app:'kigu-esit',v:1,tuz:a.tuz,iv:ORT.b64(iv),veri:ORT.b64(new Uint8Array(veri))});
  }
  function durumOku(){ return ORT.depo('readonly',function(s){ return s.get('kontrol'); }); }

  /* Okuma, birleştirme ve yazma arada beklemeden yapılır */
  function uygula(taban,uzak){
    var Y=ORT.yerler(ORT.UI().veri()), ham=localStorage.getItem(window.Kontrol.ANAHTAR), yerel=window.Kontrol.coz(ham).list;
    var yeni=hepsi(Y,taban,yerel,uzak), eski=harita(yerel);
    var degisti=yeni.some(function(k){ var o=eski[k.id]; return !o||imza(o)!==imza(k)||o.fid!==k.fid||o.sube!==k.sube; });
    var metin=JSON.stringify({v:1,list:yeni});
    if(yeni.length&&metin!==ham){ try{ localStorage.setItem(window.Kontrol.ANAHTAR,metin); }catch(e){ throw new Error('Gelen kontrol kayıtları kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); } }
    return {list:yeni,degisti:degisti};
  }
  /* Açık bir kayıt formu varken sayfa yeniden çizilmez; yazılanlar kaybolmaz */
  function ekranYenile(){
    if(document.getElementById('pencere').open||document.getElementById('kontrol-form')||ORT.yaziyor()) return;
    if(/^#(kontrol|ana)?$/.test(location.hash||'#')){ var y=window.scrollY; ORT.UI().ciz(); window.scrollTo(0,y); }
  }
  async function calis(a){
    for(var i=0;i<4;i++){
      var d=await dosyaAl(a), uzak=d?await coz(a,d.zarf):[];
      var st=await durumOku(), gecerli=st&&st.depo===a.depo&&st.tuz===a.tuz, taban=gecerli?st.taban:{};
      if(!d&&!window.Kontrol.oku().list.length) return;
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
      await ORT.depo('readwrite',function(x){ return x.put({k:'kontrol',depo:a.depo,tuz:a.tuz,taban:harita(ortak),son:Date.now()}); });
      son=Date.now(); return;
    }
    throw new Error('Diğer cihaz aynı anda yazıyor; biraz sonra yeniden denenecek.');
  }
  return {
    bagla:function(o){ ORT=o; },
    tur:function(a){ kurulu=true; return calis(a).then(function(){ hata=''; },function(e){ hata=e&&e.message||String(e); }); },
    atla:function(){ hata='Eşitleme kurulumu geçersiz olduğu için kontrol takvimi gönderilmedi.'; },
    sifirla:function(){ kurulu=false; hata=''; son=0; return ORT.depo('readwrite',function(s){ return s.delete('kontrol'); }); },
    kur:function(v){ kurulu=!!v; },
    hataVar:function(){ return !!hata; },
    durumYazi:function(){ var s=son?'son eşitleme '+ORT.saat(son):'bu açılışta henüz eşitlenmedi'; return hata?'EŞİTLENEMEDİ · '+hata:s; },
    not_:function(){ return !kurulu?'Bu kayıtlar yalnız bu cihazda durur. İki cihazda aynı olması için Ayarlar’dan eşitlemeyi kurun.':'Bu kayıtlar iki cihaz arasında şifreli olarak eşitlenir ('+this.durumYazi()+'). Elle eklenen firma/şubeler eşitlenmez.'; },
    _test:{birKayit:birKayit,imza:imza}
  };
})();
