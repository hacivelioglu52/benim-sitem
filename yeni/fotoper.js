/* Fotoğraftan personel güncelleme: ziyarette çekilen liste fotoğrafı (ya da yapıştırılan liste) şubenin kayıtlı personeliyle karşılaştırılır.
   Hiçbir şey kendiliğinden yazılmaz: yeni kişiler, görev değişiklikleri ve listeden çıkarmalar kullanıcının işaretlemesiyle uygulanır.
   Fotoğraf cihazdan çıkmaz ve kaydedilmez; yalnız okuma motoru internetten indirilir. */
window.FotoPer=(function(){
  var H=window.Hesap, K=window.Kayit;
  var SON=null; /* uygulama sonrası gösterilecek özet */
  var alFn=null, BEKLE=null;
  /* Fotoğraf sayfaya bırakılınca tarayıcı yeni sekmede açmasın: şube sayfasındaysa Fotoğraftan personel ekranına alınır */
  function dosyaMi(e){ var d=e.dataTransfer; if(!d) return false; var t=d.types?Array.prototype.slice.call(d.types):[]; return t.indexOf('Files')>=0; }
  window.addEventListener('dragover',function(e){ if(dosyaMi(e)) e.preventDefault(); });
  window.addEventListener('drop',function(e){
    if(e.defaultPrevented||!dosyaMi(e)) return; e.preventDefault();
    var fl=e.dataTransfer.files, f=fl&&fl[0]; if(!f||!/^image\//.test(f.type||'')) return;
    if(alFn){ alFn(fl); return; }
    var m=/^#(?:pano|evrak|personel|risk|acildurum)\/([^/]+)\/([^/]*)/.exec(location.hash||'');
    BEKLE=f; location.hash=m&&m[1]!=='tum'&&m[1].indexOf('g~')!==0&&m[1].indexOf('g%7E')!==0?'#fotoper/'+m[1]+'/'+(m[2]||'~'):'#fotoper';
  });

  function sade(x){ return H.trd(String(x==null?'':x)).replace(/ı/g,'i').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim(); }
  function buyuk(x){ return String(x||'').replace(/\s+/g,' ').trim().toLocaleUpperCase('tr'); }
  function sirali(x){ return sade(x).split(' ').sort().join(' '); }
  function lev(a,b){
    if(Math.abs(a.length-b.length)>2) return 9; var p=[],i,j; for(j=0;j<=b.length;j++) p[j]=j;
    for(i=1;i<=a.length;i++){ var c=[i]; for(j=1;j<=b.length;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); p=c; }
    return p[b.length];
  }

  /* ---- metni satırlara ayırma: "AD SOYAD ; GÖREV" ---- */
  var BASLIK=/^(yonetim|kasa|reyon|depo|satis ekibi|satis|toplam|gunluk|haftalik|giris|cikis|mola|calisan|adi|soyadi|adi soyadi|ad soyad|adi soyadi|gorevi|gorev|acilis|kapanis|calisan sayisi|plan yok|calisma yok|toplu islem|pazartesi|sali|carsamba|persembe|cuma|cumartesi|pazar|toplam calisan|vardiya|personel|ekip|ekibi|yonetim ekibi)$/;
  var GOREV=/^(mudur|muduru|magaza|satis|danisman|danismani|kasiyer|uzman|yonetici|asistan|kidemli|yardimci|yardimcisi|sorumlu|sorumlusu|temizlik|guvenlik|sef|usta|stajyer|reyon|operator|gorevli|personel|vm|mm|mmy|mmy|sd|ekip|lideri|depo|depocu|vitrinci|muhasebe|insan|kaynaklari|isci|tekniker|muhendis|doktor|hemsire|garson|asci|kurye|sofor|temsilcisi|temsilci|elemani|eleman|pt|ft|gorsel|sunum|yoneticisi|uzmani|sorumlusu)$/;
  var ATLA=/^(hi|hizni|izni|izin|gn|full|part|time|h)$/;
  function ayristir(metin){
    var out=[];
    String(metin||'').split(/\r?\n/).forEach(function(l){
      var t=l.replace(/[\t;|,]+/g,' ').replace(/\d{1,2}\s*[:.]\s*\d{2}/g,' ').replace(/\b\d+([.,]\d+)?\b/g,' ').replace(/[^A-Za-zÇĞİıÖŞÜçğöşü.\s'-]/g,' ').replace(/\s+/g,' ').trim();
      if(!t) return;
      var tk=t.split(' ').map(function(x){ return x.replace(/^[.'-]+|[-']+$/g,''); }).filter(function(x){ return x&&sade(x.replace(/\./g,'')).length>0; });
      tk=tk.filter(function(x){ return !ATLA.test(sade(x.replace(/\./g,''))); });
      if(!tk.length) return;
      if(BASLIK.test(sade(tk.join(' ')))) return;
      if(tk.every(function(x){ return BASLIK.test(sade(x.replace(/\./g,''))); })) return;
      var gor=function(x){ return GOREV.test(sade(x.replace(/\./g,''))); };
      /* yalnız görev yazan satır: öncekinin görevi boşsa ona eklenir */
      var gecerli=function(x){ var z=x.replace(/\./g,''); return /^[A-Za-zÇĞİıÖŞÜçğöşü'-]{3,}$/.test(z)&&/[aeıioöuüAEIİOÖUÜ]/.test(z); };
      while(tk.length&&!gor(tk[0])&&!gecerli(tk[0])) tk.shift();
      if(!tk.length) return;
      if(!gor(tk[0])&&tk.length>=2&&tk.length<=5&&gor(tk[1])){ var s2=out[out.length-1]; if(s2&&!s2.gorev){ var g2=[]; for(var z2=1;z2<tk.length&&gor(tk[z2]);z2++) g2.push(tk[z2]); s2.gorev=buyuk(g2.join(' ')); return; } }
      if(gor(tk[0])&&tk.length<=5){ var s=out[out.length-1]; var gg=[]; for(var z=0;z<tk.length&&gor(tk[z]);z++) gg.push(tk[z]); if(s&&!s.gorev) s.gorev=buyuk(gg.join(' ')); return; }
      if(tk.length<2) return;
      var j=-1; for(var i=2;i<tk.length;i++){ if(gor(tk[i])){ j=i; break; } }
      var ad, gorev='';
      if(j>0){ ad=tk.slice(0,j); var gt=[]; for(var q=j;q<tk.length&&gt.length<4;q++){ if(gor(tk[q])||gt.length===0) gt.push(tk[q]); else break; } gorev=gt.join(' '); }
      else { ad=[]; for(var w=0;w<tk.length&&ad.length<4;w++){ if(gecerli(tk[w])) ad.push(tk[w]); else break; } }
      if(ad.length<2||!ad.every(gecerli)) return;
      out.push({ad:buyuk(ad.join(' ')),gorev:buyuk(gorev)});
    });
    return out;
  }

  /* OCR çıktısını yalnız "AD ; GÖREV" satırlarına indirger (yapılandırılmış Excel/metinlere dokunmaz). Görevi bulunan satırlar tutulur. */
  function temizle(metin,hepsi){
    var L=String(metin||'').split(/\r?\n/).filter(function(x){ return x.trim(); }), yap=L.filter(function(x){ return /[;\t]/.test(x); }).length;
    if(yap>=L.length/2) return {metin:metin,temiz:false,adet:L.length};
    var r=ayristir(metin), g=r.filter(function(x){ return x.gorev; }); if(g.length&&!hepsi) r=g;
    return {metin:r.map(function(x){ return x.ad+' ; '+x.gorev; }).join('\n'),temiz:true,adet:r.length};
  }
  /* ---- karşılaştırma ---- */
  function karsilastir(satirlar,L){
    var tam={}, sir={}, kullanilan={}; L.forEach(function(p){ tam[sade(p.ad)]=p; sir[sirali(p.ad)]=p; });
    var gorulen={}, yeni=[], ayni=[], benzer=[];
    satirlar.forEach(function(s){
      var k=sade(s.ad); if(!k||gorulen[sirali(s.ad)]) return; gorulen[sirali(s.ad)]=1;
      var p=tam[k]||sir[sirali(s.ad)];
      if(p){ kullanilan[p.id]=1; ayni.push({s:s,p:p}); return; }
      var en=null, ek=k.replace(/ /g,'');
      L.forEach(function(q){ if(kullanilan[q.id]) return; var d=lev(ek,sade(q.ad).replace(/ /g,'')); if(ek.length>=6&&d<=2&&(!en||d<en.d)) en={q:q,d:d}; });
      if(en){ kullanilan[en.q.id]=1; benzer.push({s:s,p:en.q}); } else yeni.push({s:s});
    });
    return {yeni:yeni,ayni:ayni,benzer:benzer,yok:L.filter(function(p){ return !kullanilan[p.id]; })};
  }

  /* ---- fotoğraf okuma (en iyi çaba) ---- */
  function motor(){
    if(window.Tesseract) return Promise.resolve();
    return new Promise(function(ok,hata){ var s=document.createElement('script'); s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js'; s.onload=ok; s.onerror=function(){ hata(new Error('Okuma motoru indirilemedi. İnternet bağlantısını kontrol edin ya da listeyi yazın/yapıştırın.')); }; document.head.appendChild(s); });
  }
  function resimYukle(file){
    return new Promise(function(ok,hata){ var u=URL.createObjectURL(file), i=new Image(); i.onload=function(){ ok({i:i,u:u}); }; i.onerror=function(){ URL.revokeObjectURL(u); hata(new Error('Fotoğraf açılamadı. JPG veya PNG deneyin.')); }; i.src=u; });
  }
  /* Yerel uyarlamalı eşik: ekran/gölge/bulanık fotoğraflarda yazıyı belirginleştirir (resim dışarı gitmez) */
  function esikle(c){
    var w=c.width, h=c.height, o=document.createElement('canvas'); o.width=w; o.height=h;
    var x=c.getContext('2d'), d=x.getImageData(0,0,w,h).data, W=w+1, I=new Float64Array(W*(h+1)), y, k;
    for(y=0;y<h;y++){ var sat=0; for(k=0;k<w;k++){ var p=(y*w+k)*4; sat+=d[p]*0.299+d[p+1]*0.587+d[p+2]*0.114; I[(y+1)*W+k+1]=I[y*W+k+1]+sat; } }
    var r=Math.max(15,Math.round(Math.min(w,h)/40)), out=o.getContext('2d'), im=out.createImageData(w,h), q=im.data;
    for(y=0;y<h;y++){ var y0=Math.max(0,y-r), y1=Math.min(h,y+r+1);
      for(k=0;k<w;k++){ var x0=Math.max(0,k-r), x1=Math.min(w,k+r+1), n=(x1-x0)*(y1-y0), m=(I[y1*W+x1]-I[y0*W+x1]-I[y1*W+x0]+I[y0*W+x0])/n, p2=(y*w+k)*4, g=d[p2]*0.299+d[p2+1]*0.587+d[p2+2]*0.114, v=g<m-12?0:255; q[p2]=q[p2+1]=q[p2+2]=v; q[p2+3]=255; } }
    out.putImageData(im,0,0); return o;
  }
  function okuKanvas(c,durum){
    durum('Okuma motoru hazırlanıyor… (ilk seferde bir dakika sürebilir)');
    var etiket='Okunuyor…';
    return motor().then(function(){
      return window.Tesseract.createWorker('tur+eng',1,{logger:function(m){ if(m&&m.status==='recognizing text') durum(etiket+' %'+Math.round((m.progress||0)*100)); }}).then(function(w){
        var A='';
        function bitir(t){ return w.terminate().then(function(){ return t; },function(){ return t; }); }
        return w.setParameters({tessedit_pageseg_mode:'6',preserve_interword_spaces:'1'}).then(function(){ etiket='1/2 okunuyor…'; return w.recognize(c); }).then(function(r){
          A=(r&&r.data&&r.data.text)||'';
          var e; try{ e=esikle(c); }catch(er){ return bitir(A); }
          return w.setParameters({tessedit_pageseg_mode:'4'}).then(function(){ etiket='2/2 okunuyor…'; return w.recognize(e); }).then(function(r2){
            var B=(r2&&r2.data&&r2.data.text)||'', LA=A.split(/\n/).map(sade).filter(Boolean), ek=[];
            B.split(/\n/).forEach(function(l){ var s2=sade(l); if(s2.length<5) return; var k2=s2.slice(0,14), var_=LA.some(function(a){ return lev(a.slice(0,14),k2)<=3; }); if(!var_){ LA.push(s2); ek.push(l); } });
            return bitir(A+'\n'+ek.join('\n'));
          },function(){ return bitir(A); });
        },function(er){ return w.terminate().then(function(){ throw er; },function(){ throw er; }); });
      });
    });
  }

  /* Çıkan kişi acil durum ekibinde / risk ekibinde yazılı mı? (yalnız okur, hiçbir şeyi değiştirmez) */
  function ekiplerde(fid,sb,adlar){
    var yer=fid+'|'+(sb||''), hit={}, hn=adlar.map(function(a){ return {a:a,k:sade(a)}; });
    function bak(kim,yerAd){ var k=sade(kim); if(!k) return; hn.forEach(function(h){ if(h.k===k||lev(h.k,k)<=1){ (hit[h.a]=hit[h.a]||[]).push(yerAd); } }); }
    try{ var a=JSON.parse(localStorage.getItem('kigu-acil-v1')||'null'), k=a&&a.y&&a.y[yer]; if(k&&k.ekip){ ((window.AcilDurum&&window.AcilDurum.EKIPLER)||[]).forEach(function(e){ (k.ekip[e[0]]||[]).forEach(function(r){ bak(r&&r.ad,'Acil durum planı · '+e[1]); }); }); } }catch(e){}
    try{ var r=JSON.parse(localStorage.getItem('kigu-risk-v1')||'null'), q=r&&r.y&&r.y[yer]; if(q&&q.ekip){ Object.keys(q.ekip).forEach(function(g){ bak(q.ekip[g],'Risk ekibi · '+g); }); } }catch(e){}
    return hit;
  }

  /* ---- sayfa ---- */
  function sayfa(UI,fid,sb){
    var E=UI.E, ana=document.getElementById('ana'), F=fid?UI.firma(fid):null;
    if(!F){
      UI.sayfa('Fotoğraftan personel','Önce hangi şubenin personeli olduğunu seçin.',[['Firmalar','#firmalar']]);
      var fk=E('div','form'), fS=document.createElement('select'), sS=document.createElement('select'), V0=UI.veri();
      function op(se,v,t){ var o=E('option',null,t); o.value=v; se.appendChild(o); }
      op(fS,'','Firma seçin'); V0.firmalar.filter(function(x){ return !x.pasif&&!window.Kayit.akkurt(x.name); }).map(function(x){ return {F:x,ad:UI.firmaAd(x)}; }).sort(function(a,b){ return a.ad.localeCompare(b.ad,'tr'); }).forEach(function(x){ op(fS,x.F.id,x.ad); });
      function sube(){ sS.textContent=''; var Fx=UI.firma(fS.value); if(!Fx) return; UI.birimler(Fx).forEach(function(u){ op(sS,u.sube,u.ad); }); }
      fS.addEventListener('change',sube);
      var l1=E('label'); l1.appendChild(E('span',null,'Firma')); l1.appendChild(fS); fk.appendChild(l1);
      var l2=E('label'); l2.appendChild(E('span',null,'Şube')); l2.appendChild(sS); fk.appendChild(l2);
      var bd=E('button','dugme ana','Devam'); bd.type='button'; bd.addEventListener('click',function(){ if(!fS.value){ return; } location.hash='#fotoper/'+encodeURIComponent(fS.value)+'/'+encodeURIComponent(sS.value||'~'); }); fk.appendChild(bd);
      if(BEKLE) fk.insertBefore(E('p','bilgi','Bıraktığınız fotoğraf alındı. Şubeyi seçip “Devam”a basın.'),fk.firstChild);
      ana.appendChild(fk); return;
    }
    sb=sb==='~'?'':(sb||'');
    var key=fid+'|'+sb, yerAd=UI.firmaAd(F)+(sb?' · '+sb:''), enc=encodeURIComponent;
    var zo=window.ZiyaretOn, zg=(zo&&zo.fid===fid&&(zo.sube||'')===sb&&zo.hash)?[['Ziyarete dön',zo.hash]]:[];
    UI.sayfa('Fotoğraftan personel',yerAd+' · ziyarette çektiğiniz listeyi kayıtlı personelle karşılaştırın.',zg.concat([[sb||'Firma geneli',UI.panoAdres(fid,sb)]]));
    function liste(){ return ((UI.veri().kisiler||{})[key]||[]).filter(function(x){ return x&&x.ad; }); }

    if(SON){
      var o=SON; SON=null; var kutuS=E('div','bilgi'); kutuS.appendChild(E('b',null,'Güncelleme yapıldı')); kutuS.appendChild(E('p',null,o.yazi));
      var gr=E('div','islemler alt'); kutuS.appendChild(gr);
      function bag(ad,fn,ana2){ var b=E('button','dugme'+(ana2?' ana':''),ad); b.type='button'; b.addEventListener('click',fn); gr.appendChild(b); }
      if(o.yeni.length) bag('Yeni '+o.yeni.length+' kişi için eğitim katılım formu hazırla',function(){ window.KatilimOn={fid:fid,sube:sb,adlar:o.yeni.map(function(k){ return k.ad+' ; '+(k.gorev||''); }),tarih:H.today()}; location.hash='#katilim'; },true);
      if(o.yeni.length) bag('Yeni kişiler için sertifika hazırla',function(){ window.Sertifika.on={adlar:o.yeni.map(function(k){ return k.ad; })}; location.hash='#sertifika/'+enc(fid)+'/'+enc(sb||'~'); });
      if(o.yeni.length) bag('Yeni kişiler için işbaşı eğitimi ve talimat evrakları',function(){ window.PersonelEvrak.on={adlar:o.yeni.map(function(k){ return k.ad; })}; location.hash='#personelevrak/'+enc(fid)+'/'+enc(sb||'~'); });
      if(o.yeni.length) bag('Yeni kişiler için sınav hazırla',function(){ window.SinavOn={fid:fid,sube:sb}; location.hash='#sinav'; });
      var ch=(o.cikanlar&&o.cikanlar.length)?ekiplerde(fid,sb,o.cikanlar):{}, chA=Object.keys(ch);
      if(o.cikan){ var uy=E('div','bilgi'); uy.appendChild(E('b',null,'Ekip listesi uyarısı')); if(chA.length){ uy.appendChild(E('p',null,'Çıkarılan kişiler ekiplerde yazılı görünüyor; yerlerine başkası atanmalı:')); chA.forEach(function(a){ uy.appendChild(E('div','not',a+' → '+ch[a].join(', '))); }); } else uy.appendChild(E('p',null,'Çıkarılan kişiler bu cihazdaki acil durum/risk ekiplerinde görünmüyor. Yine de asılı ekip listesinde ve ekip kararlarında kontrol edin.')); kutuS.appendChild(uy); [['Çalışan temsilcisi atama yazısı','b-temsatama'],['Destek elemanı atama yazısı','b-destek'],['Acil durum ekipleri atama yazısı','b-acilekip'],['Risk değerlendirme ekibi atama yazısı','b-riskekip']].forEach(function(x){ bag(x[0]+' (güncel kişilerle)',function(){ var fa=UI.firmaAd(F), mg=fa+(sb?' '+sb:''), t=H.today(), tr=t.slice(8,10)+'.'+t.slice(5,7)+'.'+t.slice(0,4); if(window.Depo&&window.Depo.onDoldur) window.Depo.onDoldur(x[1],{'Firma adı':fa,'Firma / işyeri adı':fa,'Mağaza adı':mg,'Tarih':tr,'Hazırlanma tarihi':tr},liste(),{fid:fid,sube:sb||'',geri:location.hash,ad:mg}); location.hash='#depo/sablon/'+encodeURIComponent(x[1]); }); }); if(chA.length) bag('Acil durum planındaki ekipleri düzelt',function(){ location.hash='#acildurum/'+enc(fid)+'/'+enc(sb||'~'); },true); }
      if(o.yeni.length||o.cikan) bag('Güncel acil durum ekip listesini hazırla',function(){ var fa=UI.firmaAd(UI.firma(fid)), mg=fa+(sb?' '+sb:''); if(window.Depo&&window.Depo.onDoldur) window.Depo.onDoldur('g-ekiplist',{'Firma adı':fa,'Mağaza adı':mg,'Tarih':H.today().slice(8,10)+'.'+H.today().slice(5,7)+'.'+H.today().slice(0,4)},liste(),{fid:fid,sube:sb||'',geri:location.hash,ad:mg}); location.hash='#depo/sablon/b-ekiplist'; });
      bag('Personel listesini aç',function(){ location.hash='#personel/'+enc(fid)+'/'+enc(sb||'~'); });
      if(o.cikan) kutuS.appendChild(E('p','not','Listeden çıkarılanlar “Silinenler” alanında 30 gün durur, Personel sayfasından geri alınabilir. Ekip listelerinde (acil durum, risk ekibi) bu kişi varsa elle güncelleyin.'));
      ana.appendChild(kutuS);
    }

    ana.appendChild(E('p','bilgi','Hiçbir şey kendiliğinden kaydedilmez. Fotoğraf cihazdan çıkmaz ve saklanmaz. Okuma motoru basit olduğu için eğri, bulanık ya da ekrandan çekilmiş fotoğrafları iyi okuyamaz; o zaman listeyi aşağıya yazın ya da yapıştırın. Her satır: Ad soyad ; Görev'));
    var form=E('div','form'); ana.appendChild(form);
    function alan(ad,el,not){ var l=E('label'); l.appendChild(E('span',null,ad)); l.appendChild(el); if(not) l.appendChild(E('small',null,not)); form.appendChild(l); return el; }
    var dosya=document.createElement('input'); dosya.type='file'; dosya.accept='image/*'; alan('Liste fotoğrafı (isteğe bağlı)',dosya,'Kağıt çıktıyı düz ve yakından çekin; sadece isim sütunları görünsün.');
    /* Sürükle-bırak ve yapıştır: bırakılan fotoğraf tarayıcıda yeni sekmede açılmasın, bu ekrana alınsın */
    var bolge=E('div','not','Fotoğrafı buraya sürükleyip bırakabilir, ya da panodaki görüntüyü Ctrl+V ile yapıştırabilirsiniz.'); bolge.style.cssText='border:2px dashed #888;border-radius:8px;padding:14px;text-align:center;margin:6px 0';
    form.insertBefore(bolge,form.firstChild);
    function dosyaAl(fl){ if(!fl||!fl.length) return; var f=fl[0]; if(!/^image\//.test(f.type||'image/')){ durum.textContent='Bu bir fotoğraf değil. JPG veya PNG seçin.'; return; } try{ var dt=new DataTransfer(); dt.items.add(f); dosya.files=dt.files; durum.textContent='Fotoğraf alındı: '+(f.name||'yapıştırılan görüntü')+'. Okunacak alanı çerçeveleyip “Fotoğraftan oku”ya basın.'; yukle(f); }catch(e){ durum.textContent='Fotoğraf alınamadı, “Dosya seç” düğmesiyle seçin.'; } }
    alFn=dosyaAl;
    function yapistir(e){ var it=(e.clipboardData&&e.clipboardData.files)||[]; if(it.length&&/^image\//.test(it[0].type)){ e.preventDefault(); dosyaAl(it); } }
    document.addEventListener('paste',yapistir);
    window.addEventListener('hashchange',function h(){ document.removeEventListener('paste',yapistir); window.removeEventListener('hashchange',h); alFn=null; });
    var aci=document.createElement('select'); [['0','Düz'],['90','90° sağa'],['180','Ters'],['270','90° sola']].forEach(function(a){ var op=E('option',null,a[1]); op.value=a[0]; aci.appendChild(op); }); alan('Fotoğraf yönü',aci);
    var durum=E('p','not'); durum.setAttribute('role','status');
    var bOku=E('button','dugme','Fotoğraftan oku'); bOku.type='button'; form.appendChild(bOku); form.appendChild(durum);
    /* Önizleme ve çerçeve: yalnız isim/görev sütunu okunursa sonuç çok daha temiz olur */
    var IMG=null, calis=null, kes=null, bas=null;
    var kv=document.createElement('canvas'); kv.style.cssText='display:none;max-width:100%;touch-action:none;cursor:crosshair;border:1px solid #888;border-radius:6px;margin:6px 0';
    var ipucu=E('p','not','Fotoğrafta yalnız isim ve görev yazan alanı (sütun) fareyle ya da parmakla çerçeveleyin. Çerçeve seçmezseniz tüm fotoğraf okunur.'); ipucu.style.display='none';
    var bTemiz=E('button','dugme','Çerçeveyi temizle'); bTemiz.type='button'; bTemiz.style.display='none';
    form.insertBefore(ipucu,bOku); form.insertBefore(kv,bOku); form.insertBefore(bTemiz,bOku);
    function ciz(){
      if(!calis){ kv.style.display=ipucu.style.display=bTemiz.style.display='none'; return; }
      var r=Math.min(1,700/calis.width); kv.style.display='block'; ipucu.style.display='block'; bTemiz.style.display=kes?'inline-block':'none';
      kv.width=Math.round(calis.width*r); kv.height=Math.round(calis.height*r); kv._r=r; var x=kv.getContext('2d'); x.drawImage(calis,0,0,kv.width,kv.height);
      if(kes){ x.fillStyle='rgba(0,0,0,.5)'; x.fillRect(0,0,kv.width,kv.height); x.drawImage(calis,kes.x,kes.y,kes.w,kes.h,kes.x*r,kes.y*r,kes.w*r,kes.h*r); x.strokeStyle='#e60'; x.lineWidth=2; x.strokeRect(kes.x*r,kes.y*r,kes.w*r,kes.h*r); }
    }
    function kur(){
      if(!IMG) return; var w=IMG.naturalWidth, h=IMG.naturalHeight, m=Math.max(w,h), o=m>3200?3200/m:1, W=Math.round(w*o), Hh=Math.round(h*o), a=+aci.value;
      var c=document.createElement('canvas'), q=a%180?[Hh,W]:[W,Hh]; c.width=q[0]; c.height=q[1]; var x=c.getContext('2d'); x.translate(c.width/2,c.height/2); x.rotate(a*Math.PI/180); x.drawImage(IMG,-W/2,-Hh/2,W,Hh);
      calis=c; kes=null; ciz();
    }
    function yukle(f){ resimYukle(f).then(function(r){ IMG=r.i; kur(); }).catch(function(e){ durum.textContent=e.message||String(e); }); }
    function nokta(e){ var b=kv.getBoundingClientRect(), r=kv._r||1; return {x:Math.max(0,Math.min(calis.width,(e.clientX-b.left)*(kv.width/b.width)/r)),y:Math.max(0,Math.min(calis.height,(e.clientY-b.top)*(kv.height/b.height)/r))}; }
    kv.addEventListener('pointerdown',function(e){ if(!calis) return; try{ kv.setPointerCapture(e.pointerId); }catch(x){} e.preventDefault(); bas=nokta(e); kes=null; });
    kv.addEventListener('pointermove',function(e){ if(!bas) return; var p=nokta(e); kes={x:Math.min(bas.x,p.x),y:Math.min(bas.y,p.y),w:Math.abs(bas.x-p.x),h:Math.abs(bas.y-p.y)}; ciz(); });
    kv.addEventListener('pointerup',function(){ bas=null; if(kes&&(kes.w<40||kes.h<40)) kes=null; ciz(); });
    bTemiz.addEventListener('click',function(){ kes=null; ciz(); });
    aci.addEventListener('change',kur);
    dosya.addEventListener('change',function(){ if(dosya.files&&dosya.files[0]) yukle(dosya.files[0]); });
    function okunacak(){
      var sx=kes?kes.x:0, sy=kes?kes.y:0, sw=kes?kes.w:calis.width, sh=kes?kes.h:calis.height, k=sw<500?3:(sw<1000?2:(sw<1800?1.2:1));
      var c=document.createElement('canvas'); c.width=Math.round(sw*k); c.height=Math.round(sh*k); var x=c.getContext('2d'); x.imageSmoothingQuality='high'; try{ x.filter='grayscale(1)'; }catch(e){} x.drawImage(calis,sx,sy,sw,sh,0,0,c.width,c.height); return c;
    }
    var ta=document.createElement('textarea'); ta.rows=8; ta.placeholder='AYŞE YILMAZ ; SATIŞ DANIŞMANI\nMEHMET KAYA ; MAĞAZA MÜDÜRÜ'; alan('Liste (okunan ya da yazdığınız)',ta,'Okunan satırları buradan düzeltebilirsiniz. Saat, sayı ve başlık satırları karşılaştırmada yok sayılır.');
    var bKars=E('button','dugme ana','Karşılaştır'); bKars.type='button'; form.appendChild(bKars);
    var alt=E('div'); ana.appendChild(alt);
    if(BEKLE){ var bf=BEKLE; BEKLE=null; dosyaAl([bf]); }

    bOku.addEventListener('click',function(){
      if(!calis){ durum.textContent='Önce bir fotoğraf seçin ya da bırakın.'; return; }
      bOku.disabled=true; okuKanvas(okunacak(),function(m){ durum.textContent=m; }).then(function(t){
        var tz=temizle(t,!!kes), s={length:tz.adet}; ta.value=tz.metin;
        durum.textContent=s.length>=2?s.length+' satır okundu. Hatalı isimleri düzeltin, sonra “Karşılaştır”a basın.':'Fotoğraf güvenilir okunamadı ('+s.length+' satır). Daha düz ve yakın çekin, yönü değiştirin ya da listeyi yazın.';
      }).catch(function(e){ durum.textContent=e.message||String(e); }).then(function(){ bOku.disabled=false; });
    });

    bKars.addEventListener('click',function(){
      alt.textContent=''; var S=ayristir(ta.value);
      if(!S.length){ alt.appendChild(E('p','hata','Okunabilir satır yok. En az “Ad Soyad” yazan satırlar gerekir.')); return; }
      var L=liste(), R=karsilastir(S,L), sec={yeni:[],benzer:[],gorev:[],cikar:[]};
      function bolum(bas,ac){ var d=E('details','depo-grup'); d.open=!!ac; d.appendChild(E('summary',null,bas)); alt.appendChild(d); return d; }
      function satir(kap,cb,metin,not){ var d=E('div','onizle'); if(cb) d.appendChild(cb); kap.appendChild(d); return d; }
      function kutucuk(on){ var c=document.createElement('input'); c.type='checkbox'; c.checked=!!on; return c; }
      function yaziKutusu(v,ph,etiket){ var x=document.createElement('input'); x.value=v||''; x.placeholder=ph; x.setAttribute('aria-label',etiket); return x; }
      alt.appendChild(E('p','bilgi uyari','Henüz kaydedilmedi. Okunan '+S.length+' satır: '+R.yeni.length+' yeni, '+R.benzer.length+' benzer isim, '+R.ayni.length+' aynı, '+R.yok.length+' kayıtlı kişi listede yok.'));

      var d1=bolum('Listede yeni görünenler ('+R.yeni.length+')',R.yeni.length>0);
      if(!R.yeni.length) d1.appendChild(E('p','not','Yeni kişi yok.'));
      R.yeni.forEach(function(r){ var c=kutucuk(true), a=yaziKutusu(r.s.ad,'Ad soyad','Ad soyad'), g=yaziKutusu(r.s.gorev,'Görev','Görev'); var d=satir(d1,c); d.appendChild(a); d.appendChild(g); sec.yeni.push({c:c,a:a,g:g}); });

      var d2=bolum('Kayıtlı bir kişiye benziyor ('+R.benzer.length+')',R.benzer.length>0);
      if(!R.benzer.length) d2.appendChild(E('p','not','Benzer isim yok.'));
      R.benzer.forEach(function(r){ var s=document.createElement('select'); [['ayni','Aynı kişi (ekleme)'],['yeni','Yeni kişi olarak ekle']].forEach(function(o){ var op=E('option',null,o[1]); op.value=o[0]; s.appendChild(op); }); s.setAttribute('aria-label','Aynı kişi mi'); var d=satir(d2); d.appendChild(E('span',null,'Fotoğrafta: '+r.s.ad+' → kayıtta: '+r.p.ad)); d.appendChild(s); sec.benzer.push({s:s,r:r}); });

      var gf=R.ayni.filter(function(r){ return r.s.gorev&&sade(r.s.gorev)!==sade(r.p.gorev||''); });
      var d3=bolum('Görevi farklı görünenler ('+gf.length+')',gf.length>0);
      if(!gf.length) d3.appendChild(E('p','not','Görev farkı yok.'));
      gf.forEach(function(r){ var c=kutucuk(false), g=yaziKutusu(r.s.gorev,'Yeni görev','Yeni görev'); var d=satir(d3,c); d.appendChild(E('span',null,r.p.ad+' · kayıtta: '+(r.p.gorev||'(boş)')+' → ')); d.appendChild(g); sec.gorev.push({c:c,g:g,p:r.p}); });

      var d4=bolum('Kayıtlı ama listede olmayanlar ('+R.yok.length+')',R.yok.length>0);
      if(!R.yok.length) d4.appendChild(E('p','not','Hepsi listede var.'));
      else d4.appendChild(E('p','not','İzinli, raporlu ya da o gün vardiyada olmayan kişi de burada çıkar. İşten ayrıldığını biliyorsanız işaretleyin; hiçbiri kendiliğinden çıkarılmaz.'));
      R.yok.forEach(function(p){ var c=kutucuk(false); var d=satir(d4,c); d.appendChild(E('span',null,p.ad+(p.gorev?' · '+p.gorev:'')+' → listeden çıkar')); sec.cikar.push({c:c,p:p}); });

      var d5=bolum('Aynı olanlar ('+R.ayni.length+')',false); R.ayni.forEach(function(r){ d5.appendChild(E('div','not',r.p.ad+(r.p.gorev?' · '+r.p.gorev:''))); });

      var hata=E('p','hata'); hata.setAttribute('role','alert'); var bU=E('button','dugme ana','İşaretlenenleri uygula'); bU.type='button'; alt.appendChild(hata); alt.appendChild(bU);
      bU.addEventListener('click',async function(){
        hata.textContent=''; bU.disabled=true;
        var eklenecek=sec.yeni.filter(function(x){ return x.c.checked&&x.a.value.trim(); }).map(function(x){ return {ad:x.a.value,gorev:x.g.value}; });
        sec.benzer.forEach(function(x){ if(x.s.value==='yeni') eklenecek.push({ad:x.r.s.ad,gorev:x.r.s.gorev}); });
        var gorevler=sec.gorev.filter(function(x){ return x.c.checked&&x.g.value.trim(); }), cikar=sec.cikar.filter(function(x){ return x.c.checked; });
        if(!eklenecek.length&&!gorevler.length&&!cikar.length){ hata.textContent='İşaretli değişiklik yok.'; bU.disabled=false; return; }
        if(cikar.length&&!confirm(cikar.length+' kişi listeden çıkarılsın mı? 30 gün içinde Personel sayfasından geri alabilirsiniz.')){ bU.disabled=false; return; }
        var eklenen=0, atlanan=0, gor=0, cik=0, yeniler=[], cikanlar=[];
        try{
          if(eklenecek.length){ var r=K.topluEkle(fid,sb,eklenecek); eklenen=r.eklenen; atlanan=r.atlanan; var ad0={}; liste().forEach(function(p){ ad0[buyuk(p.ad)]=1; }); eklenecek.forEach(function(e){ if(!ad0[buyuk(e.ad)]) yeniler.push({ad:buyuk(e.ad),gorev:buyuk(e.gorev)}); }); }
          gorevler.forEach(function(x){ K.kisiYaz(fid,sb,x.p.id,{ad:x.p.ad,gorev:x.g.value,giris:x.p.giris||''}); gor++; });
          for(var i=0;i<cikar.length;i++){ await K.kisiSil(fid,sb,cikar[i].p.id,yerAd+' · fotoğraf güncellemesi'); cik++; cikanlar.push(cikar[i].p.ad); }
        }catch(e){ hata.textContent=(e&&e.message)||String(e); bU.disabled=false; if(eklenen||gor||cik){ SON={yazi:'Hata olmadan önce yapılanlar: '+eklenen+' eklendi, '+gor+' görev, '+cik+' çıkarıldı.',yeni:yeniler,cikan:cik,cikanlar:cikanlar}; UI.yenile(); } return; }
        SON={yazi:[eklenen?eklenen+' kişi eklendi':'',atlanan?atlanan+' satır atlandı (aynı ad)':'',gor?gor+' kişinin görevi güncellendi':'',cik?cik+' kişi listeden çıkarıldı':''].filter(Boolean).join(' · ')+'.',yeni:yeniler,cikan:cik,cikanlar:cikanlar};
        UI.yenile();
      });
    });
  }
  return {sayfa:sayfa,ayristir:ayristir,temizle:temizle,karsilastir:karsilastir,okuKanvas:okuKanvas,esikle:esikle};
})();
