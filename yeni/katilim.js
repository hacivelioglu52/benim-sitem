/* Eğitim katılım formu. Eski uygulamadaki "Katılım formu" (index.html, p-katilim) PDF çizimi aynen alınmıştır; eskide değişirse burada da değişmeli.
   Fark: sınav / sertifika aktarımı ve resimden okuma yok; kaşe/imza resmi yok (imza alanları boş); şube personeli bu uygulamadaki kayıtlardan alınabilir.
   Hiçbir kayıt yazmaz, değiştirmez. Çıktı yalnız bu cihaza iner. Akkurtlar şube/personel seçiminde çıkmaz. */
window.Katilim=(function(){
  function toJpeg(canvas) {
    return new Promise(function (res, rej) {
      canvas.toBlob(function (b) { if (!b) return rej(new Error('PDF sayfası oluşturulamadı.')); b.arrayBuffer().then(function (ab) { res(new Uint8Array(ab)); }); }, 'image/jpeg', 0.85);
    });
  }
  function pdfBlob(pages) {
    var enc = new TextEncoder(), chunks = [], offs = [], pos = 0;
    function put(x) { var b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); pos += b.length; }
    function obj(n, body) { offs[n] = pos; put(n + ' 0 obj\n'); put(body); put('\nendobj\n'); }
    put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    var n = pages.length, kids = [];
    for (var i = 0; i < n; i++) kids.push((3 + i * 3) + ' 0 R');
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + n + ' >>');
    for (var k = 0; k < n; k++) {
      var p = pages[k], pid = 3 + k * 3, cid = pid + 1, iid = pid + 2;
      var W = p.wPt.toFixed(2), H = p.hPt.toFixed(2);
      obj(pid, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W + ' ' + H + '] /Resources << /XObject << /Im0 ' + iid + ' 0 R >> >> /Contents ' + cid + ' 0 R >>');
      var cs = 'q ' + W + ' 0 0 ' + H + ' 0 0 cm /Im0 Do Q';
      obj(cid, '<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream');
      offs[iid] = pos; put(iid + ' 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + p.jw + ' /Height ' + p.jh + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + p.jpeg.length + ' >>\nstream\n');
      put(p.jpeg); put('\nendstream\nendobj\n');
    }
    var total = 3 + n * 3, xref = pos;
    var x = 'xref\n0 ' + total + '\n0000000000 65535 f \n';
    for (var j = 1; j < total; j++) x += ('0000000000' + offs[j]).slice(-10) + ' 00000 n \n';
    put(x); put('trailer\n<< /Size ' + total + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF');
    return new Blob(chunks, { type: 'application/pdf' });
  }

  var PdfGen={toJpeg:toJpeg,pdfBlob:pdfBlob};
  var FS_LOGO='teksen-logo.png';
    var TYPES={
      isbasi:{n:'İŞBAŞI ORYANTASYON EĞİTİMİ',c:'*Tehlikeli hareket ve tehlikeli durum kavramlarının bilinmesi,\n*Mağaza içerisinde karşılaşılabilecek iş kazaları ve riskler hk.,\n*Tehlike ve risk arasındaki kavramların bilinmesi hk.,\n*Acil çıkış güzergâhları, kaçış yolları, geçiş yollarının bilinmesi,\n*Düzenli ve güvenli çalışma ortamlarının korunması hk.,\n*Yüksekte çalışmalarda seyyar merdivenlerin kullanımı hk.,\n*Ütü makinelerinin güvenli kullanımı hk.,\n*İSG kurallarının bilinerek ve uyarak çalışılması hk.,\n*Alarm iğnelerinin sökülmesi sırasında yaşanan iş kazaları hk.,\n*Koli açmada kullanılan emniyetli maket bıçaklarının kullanılması hk.,\n*Koli açmada makas ve güvenlik özelliği olmayan bıçakların kullanılmaması hk.,\n*Yüksekte çalışırken EN 131 standartlarına uymayan seyyar merdivenler dışında başka malzeme kullanılmaması hk.'},
      temel:{n:'TEMEL İSG EĞİTİMİ',c:'1. Genel konular a) Çalışma mevzuatı ile ilgili bilgiler, b) Çalışanların yasal hak ve sorumlulukları, c) İşyeri temizliği ve düzeni, ç) İş kazası ve meslek hastalığından doğan hukuki sonuçlar,\n2. Sağlık konuları a) Meslek hastalıklarının sebepleri, b) Hastalıktan korunma prensipleri ve korunma tekniklerinin uygulanması, c) Biyolojik ve psikososyal risk etmenleri ç) İlkyardım, d) Tütün ürünlerinin zararları ve pasif etkilenim,\n3. Teknik konular a) Kimyasal, fiziksel ve ergonomik risk etmenleri, b) Elle kaldırma ve taşıma, c) Parlama, patlama, yangın ve yangından korunma, ç) İş ekipmanlarının güvenli kullanımı, d) Ekranlı araçlarla çalışma, e) Elektrik, tehlikeleri, riskleri ve önlemleri, f) İş kazalarının sebepleri ve korunma prensipleri ile tekniklerinin uygulanması, g) Güvenlik ve sağlık işaretleri ğ) Kişisel koruyucu donanım kullanımı, h) İş sağlığı ve güvenliği genel kuralları ve güvenlik kültürü, ı) Tahliye ve kurtarma,'},
      acil:{n:'ACİL DURUM EKİBİ VE YANGIN EĞİTİMİ',c:'Acil Durum Ekibi Eğitimi\nAcil durum ekiplerinin görev ve sorumlulukları, kullanılması gereken ekipmanlar ve özellikleri, kişisel koruyucu donanımlar ve özellikleri, acil durumlarda ihbar ve iletişim, acil çıkış yolları, toplanma noktaları ve özellikleri.\nYangın Eğitimi\nYangın, çıkış nedenleri, yanma çeşitleri, yangın sınıfları, yangın anında insan davranışları, alınması gereken önleyici tedbirler, yangın söndürme yöntemleri ve cihazlarının kullanımı, acil durum ekipleri ve görev yetki ve sorumlulukları. Tesiste oluşması muhtemel acil durumların tanımlanması'},
      alarm:{n:'ALARM İĞNESİ VE ÜRÜN GÜVENLİK ALARMLARI EĞİTİMİ',c:'*Alarm türleri (sert alarm, örümcek alarm, golf alarm, yumuşak etiket) ve teknik özellikleri,\n*Ürünlere doğru alarm takma yöntemleri (dikiş payı, bağcık deliği, kemer köprüsü vb.),\n*Kasada alarm sökme teknikleri ve sökücü mıknatıs (detacher) güvenliği,\n*Alarm iğnelerinin takılması ve sökülmesi sırasında yaşanan iş kazaları (batma, kesik, parmak sıkışması) ve korunma yöntemleri,\n*İğne batması durumunda ilk yardım ve bildirim,\n*Tekrarlayan hareketlere bağlı rahatsızlıklardan korunma (iş rotasyonu, mola),\n*EAS kapı antenlerinin kontrolü ve deneme kabini kontrolü hk.'},
      tahliye:{n:'MAĞAZA ACİL DURUM VE TAHLİYE PLANI EĞİTİMİ',c:'*Acil durum türleri (yangın, deprem, panik, tehdit) ve mağaza acil durum planı,\n*Tahliye adımları ve sırası,\n*Görev dağılımı: kasa, reyon, deneme kabini, depo, görsel düzen, tahliye amiri,\n*Müşterilerin sakin ve net şekilde en yakın acil çıkışa yönlendirilmesi,\n*Çocuk, yaşlı ve engelli müşterilere öncelikli yardım,\n*Toplanma alanı, sayım ve eksik kişi bildirimi,\n*Asansör kullanılmaması, çıkış yollarının açık tutulması,\n*Acil çağrı (112) ve bilgi verme,\n*Tahliye sonrası izin gelmeden mağazaya geri dönülmemesi.'},
      isaret:{n:'GÜVENLİK İŞARETLERİ VE LEVHALAR EĞİTİMİ',c:'*Güvenlik ve sağlık işaretlerinin renk ve şekilleri (yasak, uyarı, zorunluluk, acil çıkış/ilk yardım, yangın ekipmanı),\n*Acil çıkış, toplanma alanı ve ilk yardım levhaları,\n*Yangın söndürücü, yangın hortumu ve alarm butonu işaretleri,\n*Kaygan zemin, elektrik ve yanıcı madde uyarıları,\n*Zemin çizgileri ve engel işaretleri,\n*Levha ve çıkış önlerinin açık tutulması,\n*Hasarlı veya eksik levhaların bildirilmesi.'},
      bolge:{n:'REYON, KASA VE DEPO GÜVENLİĞİ EĞİTİMİ',c:'*Reyon düzeni, yürüme yolları ve kaygan zemin,\n*Kasada ergonomi, kablo düzeni ve güvenli çalışma,\n*Depoda istifleme, raf kapasitesi ve elle taşıma,\n*Emniyetli maket bıçağı ve alarm iğnesi kullanımı,\n*Ayna, cam kapı, asansör ve yürüyen merdiven güvenliği,\n*Acil çıkış ve söndürücü önlerinin açık tutulması.'},
      elektrik:{n:'ELEKTRİK GÜVENLİĞİ EĞİTİMİ',c:'*Elektrik panosunun önünün açık tutulması ve yetkisiz müdahale yasağı,\n*Priz, fiş, uzatma kablosu ve çoklu priz kullanımı,\n*Islak elle elektrikli cihaza dokunmama,\n*Topraklama ve kaçak akım rölesi,\n*Arızalı cihaz ve kabloların bildirilmesi,\n*Elektrik çarpmasında ilk yardım ve 112.'},
      ilkyardim:{n:'İLK YARDIM EĞİTİMİ',c:'*İlk yardım dolabının yeri ve kontrolü,\n*Kesik, kanama ve yanıkta ilk yardım,\n*Bilinci kapalı kişiye yaklaşım,\n*Yüksekten düşmelerde hareket ettirmeme,\n*112 aranırken verilecek bilgiler,\n*İlk yardım ekibine haber verme.'},
      merdiven:{n:'SEYYAR MERDİVEN VE YÜKSEKTE ÇALIŞMA EĞİTİMİ',c:'*Standartlara uygun seyyar merdiven kullanımı,\n*Üç nokta temas kuralı,\n*Merdivenin kurulumu ve zemin kontrolü,\n*Merdivende güvenli çalışma ve yan uzanma yasağı,\n*Arızalı merdivenin kullanımdan çekilmesi,\n*Müşteri geçiş alanının ayrılması.'},
      ergonomi:{n:'ERGONOMİ, ELLE TAŞIMA VE AYAKTA ÇALIŞMA EĞİTİMİ',c:'*Doğru kaldırma tekniği ve yardım isteme,\n*Kasa ve reyonda ergonomik duruş,\n*Uzun süre ayakta çalışmanın etkileri ve önlemleri,\n*Uygun iş ayakkabısı,\n*Tekrarlayan işlerde mola ve görev rotasyonu,\n*Tekerlekli askılık ve araçların güvenli itilmesi.'},
      bos:{n:'',c:''}
    };
  var TUR=[['isbasi','İşbaşı oryantasyon eğitimi'],['alarm','Alarm iğnesi ve ürün güvenlik alarmı eğitimi'],['tahliye','Mağaza acil durum ve tahliye planı eğitimi'],['isaret','Güvenlik işaretleri ve levhalar eğitimi'],['bolge','Reyon, kasa ve depo güvenliği eğitimi'],['elektrik','Elektrik güvenliği eğitimi'],['ilkyardim','İlk yardım eğitimi'],['merdiven','Seyyar merdiven ve yüksekte çalışma eğitimi'],['ergonomi','Ergonomi ve ayakta çalışma eğitimi'],['temel','Temel İSG eğitimi'],['acil','Acil durum ekibi ve yangın eğitimi'],['bos','Boş form']];
  function akkurt(ad){ return /AKKURT/i.test(ad||''); }
  function sayfa(UI,tur){
    var E=UI.E, ana=document.getElementById('ana'), V=UI.veri();
    var g0=window.KatilimOn, gy=(g0&&g0.fid&&UI.firma(g0.fid))?[['Şube evrakları','#evrak/'+encodeURIComponent(g0.fid)+'/'+encodeURIComponent(g0.sube||'~')]]:undefined;
    UI.sayfa('Eğitim katılım formu','Eğitim türünü seçin; adı ve içeriği hazır gelir, isterseniz değiştirin. Katılımcıları her satıra bir kişi (Ad Soyad ; Görev) yazın ya da şube personelinden alın. Çıktı PDF olarak bu cihaza iner; kayıt değişmez.',gy);
    var kap=E('div','form'); kap.id='katilim'; ana.appendChild(kap);
    var durum=E('p','not'); durum.setAttribute('role','status'); function st(m,k){ durum.textContent=m||''; durum.className='not'+(k==='bad'?' hata':''); }
    function alan(ad,tip,deger){ var l=E('label'); l.appendChild(E('span',null,ad)); var i=document.createElement(tip==='area'?'textarea':'input'); if(tip!=='area') i.type=tip||'text'; i.value=deger||''; l.appendChild(i); kap.appendChild(l); return i; }
    var lT=E('label'); lT.appendChild(E('span',null,'Eğitim türü')); var sT=document.createElement('select'); TUR.forEach(function(o){ var op=E('option',null,o[1]); op.value=o[0]; sT.appendChild(op); }); lT.appendChild(sT); kap.appendChild(lT);
    /* şube seçimi (isteğe bağlı) */
    var bizim=window.Teksen.akkurtSiciller(V.firmalar,{firms:V.data.f,meta:V.data.meta}), birimler=[];
    V.firmalar.filter(function(f){ return !f.pasif&&!f.arsiv&&!akkurt(f.name); }).forEach(function(F){ UI.birimler(F).forEach(function(u){ if(u.recs.some(function(r){ return akkurt(r.ad)||akkurt(r.sube)||bizim(r.sicil); })) return; birimler.push({F:F,u:u,ad:UI.firmaAd(F)+(u.sube?' · '+u.sube:'')}); }); });
    birimler.sort(function(a,b){ return a.ad.localeCompare(b.ad,'tr'); });
    var lB=E('label'); lB.appendChild(E('span',null,'Firma / şube (isteğe bağlı: işyeri ünvanı ve personel için)')); var sB=document.createElement('select'); var o0=E('option',null,'Seçilmedi'); o0.value=''; sB.appendChild(o0); birimler.forEach(function(b,i){ var op=E('option',null,b.ad); op.value=String(i); sB.appendChild(op); }); lB.appendChild(sB); kap.appendChild(lB);
    var fAd=alan('Eğitimin adı','text',TYPES.isbasi.n), fIsy=alan('İşyeri ünvanı','text',''), fYer=alan('Eğitim yeri','text',''), fTar=alan('Eğitim tarihi','date',''), fSaat=alan('Eğitim saati','text',''), fSure=alan('Eğitim süresi','text',''), fSay=alan('Katılımcı sayısı (boşsa listeden hesaplanır)','text','');
    var fIc=alan('Eğitim içeriği','area',TYPES.isbasi.c); fIc.rows=4;
    /* Birkaç konu bir arada verilen eğitimde: işaretlenen konuların adı ve içeriği birleştirilir */
    var dK=E('details'); dK.appendChild(E('summary',null,'Birkaç konuyu bir arada ver (adı ve içeriği birleştirir)'));
    var kK=TUR.filter(function(o){ return TYPES[o[0]]&&TYPES[o[0]].n; }).map(function(o){ var l=E('label'); var c=document.createElement('input'); c.type='checkbox'; c.style.cssText='width:auto;margin-right:8px'; c.addEventListener('change',birlestir); l.appendChild(c); l.appendChild(document.createTextNode(TYPES[o[0]].n)); dK.appendChild(l); return {c:c,t:TYPES[o[0]]}; });
    function birlestir(){ var s=kK.filter(function(x){ return x.c.checked; }); if(!s.length) return; fAd.value=s.map(function(x){ return x.t.n; }).join(' / '); fIc.value=s.map(function(x){ return x.t.n+'\n'+x.t.c; }).join('\n\n'); fIc.rows=8; }
    kap.appendChild(dK);
    var fKat=alan('Katılımcılar (her satır: Ad Soyad ; Görev)','area',''); fKat.rows=5; fKat.placeholder='Örn: AYŞE YILMAZ ; Satış Danışmanı';
    var lL=E('label'); var cL=document.createElement('input'); cL.type='checkbox'; cL.checked=true; cL.style.cssText='width:auto;margin-right:8px'; lL.appendChild(cL); lL.appendChild(document.createTextNode('Teksen OSGB logosunu kullan')); kap.appendChild(lL);
    var det=E('details'); det.appendChild(E('summary',null,'Form bilgileri (isteğe bağlı: belge no, revizyon)')); var di=['Döküman no','Revizyon no','Revizyon tarihi','Yayın tarihi'].map(function(a){ var l=E('label'); l.appendChild(E('span',null,a)); var i=document.createElement('input'); i.type='text'; l.appendChild(i); det.appendChild(l); return i; }); kap.appendChild(det);
    var lF=E('label'); lF.appendChild(E('span',null,'Çıktı biçimi')); var sF=document.createElement('select'); [['0','Teksen formu (formmgz004.1: saat, süre, katılımcı sayısı)'],['1','Teksen formu (formmgz004.4)'],['g','Genel düzen (Teksen formu değil)']].forEach(function(o){ var op=E('option',null,o[1]); op.value=o[0]; sF.appendChild(op); }); lF.appendChild(sF); kap.appendChild(lF);
    var isl=E('div','islemler alt'); var bP=E('button','dugme','Şube personelini al'), bPdf=E('button','dugme ana','Katılım formu (PDF)'); bP.type=bPdf.type='button'; isl.appendChild(bP); isl.appendChild(bPdf); kap.appendChild(isl); kap.appendChild(durum);
    sT.addEventListener('change',function(){ var t=TYPES[sT.value]; fAd.value=t.n; fIc.value=t.c; });
    if(tur&&TYPES[tur]){ sT.value=tur; fAd.value=TYPES[tur].n; fIc.value=TYPES[tur].c; }
    if(tur==='temel'&&window.KatilimTemel){ var kt=window.KatilimTemel; window.KatilimTemel=null; fAd.value=kt.ad; fIc.value=kt.ic; fSure.value=kt.sure; }
    if(window.KatilimOn){ var on=window.KatilimOn; window.KatilimOn=null; birimler.forEach(function(b,i){ if(b.u.fid===on.fid&&b.u.sube===on.sube){ sB.value=String(i); if(!fIsy.value.trim()) fIsy.value=UI.firmaAd(b.F); } }); fKat.value=(on.adlar||[]).join('\n'); if(/^\d{4}-\d\d-\d\d$/.test(on.tarih||'')) fTar.value=on.tarih; }
    sB.addEventListener('change',function(){ var b=birimler[+sB.value]; if(b&&!fIsy.value.trim()) fIsy.value=UI.firmaAd(b.F); });
    bP.addEventListener('click',function(){ var b=birimler[+sB.value]; if(!b){ st('Önce firma / şube seçin.','bad'); return; }
      var L=(V.kisiler[b.u.fid+'|'+b.u.sube]||[]).slice().sort(function(x,y){ return String(x.ad).localeCompare(String(y.ad),'tr'); }).filter(function(x){ return x.ad; });
      if(!L.length){ st('Bu yerde kayıtlı personel yok.','bad'); return; }
      fKat.value=L.map(function(x){ return x.ad+' ; '+(x.gorev||''); }).join('\n'); if(!fIsy.value.trim()) fIsy.value=UI.firmaAd(b.F); st(L.length+' kişi alındı. Kişi adları PDF\'e yazılır; PDF yalnız bu cihaza iner.','ok'); });
    function fmtDate(v){ var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||''); return m?m[3]+'.'+m[2]+'.'+m[1]:''; }
    if(window.EvrakOku){ var bO=E('button','dugme','Katılımcıları dosyadan oku'); bO.type='button'; fKat.parentNode.parentNode.insertBefore(bO,fKat.parentNode.nextSibling);
      bO.addEventListener('click',function(){ window.EvrakOku.pencere(UI,'Katılımcı listesini oku','Katılımcı kutusuna aktar',function(m){ var S=[]; try{ S=window.Personel.ayristir(m); }catch(e){} var L=S.length?S.map(function(s){ return s.ad+' ; '+(s.gorev||''); }):m.split(/\n+/).map(function(x){ return x.trim(); }).filter(Boolean);
        fKat.value=L.join('\n'); var kb=document.getElementById('pencere-kapat'); if(kb) kb.click(); st(L.length+' satır alındı. Kontrol edip düzeltin.','ok'); }); }); }
    function people(){ return fKat.value.split(/\n+/).map(function(l){ return l.trim(); }).filter(Boolean).map(function(l){ var a=l.split(/[;\t]/); return [(a[0]||'').trim(),(a.slice(1).join(' ')||'').trim()]; }); }
    function logoSrc(){ return cL.checked?FS_LOGO:''; }
    function loadImg(src){ return new Promise(function(ok){ var im=new Image(); im.onload=function(){ ok(im); }; im.onerror=function(){ ok(null); }; im.src=src; }); }
    async function build(o){
      o=o||{}; var W=1240,H=1754,S=W/595.32,FS='Arial, Helvetica, sans-serif', cvs=[], cv, ctx, LM=18*S, RM=W-18*S, TW=RM-LM;
      function newPage(){ cv=document.createElement('canvas'); cv.width=W; cv.height=H; ctx=cv.getContext('2d'); ctx.fillStyle='#fff'; ctx.fillRect(0,0,W,H); ctx.fillStyle='#000'; ctx.strokeStyle='#000'; ctx.textBaseline='middle'; cvs.push(cv); }
      function wrapW(t,font,maxW){ ctx.font=font; var out=[], line=''; String(t).split(/\s+/).forEach(function(w){ var tt=line?line+' '+w:w; if(ctx.measureText(tt).width>maxW && line){ out.push(line); line=w; } else line=tt; }); if(line) out.push(line); return out; }
      function line(x1,y1,x2,y2,w){ ctx.lineWidth=w||2; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke(); }
      function cell(t,x,y,w,h,font,al){ ctx.font=font; var ls=wrapW(t,font,w-12), px=parseInt(font.replace(/^\D*(\d+)px.*$/,'$1'),10), lh=px*1.2, top=y+h/2-(ls.length-1)*lh/2; ctx.textAlign=al==='c'?'center':'left'; ls.forEach(function(l,i){ ctx.fillText(l,al==='c'?x+w/2:x+7,top+i*lh); }); ctx.textAlign='left'; }
      function head(){
        var hy=21*S, hh=98*S, c1=(190-18)/1.2483*0+ 140*S, c3=118*S, c2=TW-c1-c3, lw2=70*S;
        ctx.lineWidth=4; ctx.strokeRect(LM,hy,TW,hh); line(LM+c1,hy,LM+c1,hy+hh); line(LM+c1+c2,hy,LM+c1+c2,hy+hh);
        return {hy:hy,hh:hh,c1:c1,c2:c2,c3:c3,lw2:lw2};
      }
      newPage();
      var h=head(), ls0=logoSrc(); 
      if(ls0){ var li=await loadImg(ls0); if(li){ var r=Math.min((h.c1-36)/li.naturalWidth,(h.hh-30)/li.naturalHeight); ctx.drawImage(li,LM+(h.c1-li.naturalWidth*r)/2,h.hy+(h.hh-li.naturalHeight*r)/2,li.naturalWidth*r,li.naturalHeight*r); } }
      ctx.font='bold 32px '+FS; ctx.textAlign='center'; ctx.fillText(o.title||'EĞİTİM KATILIM FORMU',LM+h.c1+h.c2/2,h.hy+h.hh/2); ctx.textAlign='left';
      var dv=o.di||di.map(function(x){ return x.value; }); var inf=[['Döküman No:',dv[0]],['Revizyon No:',dv[1]],['Revizyon Tarihi:',dv[2]],['Yayın Tarihi:',dv[3]]], rh=h.hh/4;
      inf.forEach(function(r,i){ var ry=h.hy+i*rh; if(i) line(LM+h.c1+h.c2,ry,RM,ry,1.5); cell(r[0],LM+h.c1+h.c2,ry,h.lw2,rh,'20px '+FS); cell(r[1],LM+h.c1+h.c2+h.lw2,ry,h.c3-h.lw2,rh,'19px '+FS); });
      line(LM+h.c1+h.c2+h.lw2,h.hy,LM+h.c1+h.c2+h.lw2,h.hy+h.hh,1.5);
      /* bilgi tablosu */
      var y=h.hy+h.hh+16*S, ps=o.people||people(), n=ps.length;
      var xA=LM, wA=140*S, wB=125*S, wC=135*S, wD=TW-wA-wB-wC, rows=o.sinav?[[22,'SINAVIN ADI',o.ad,'',''],[22,'İŞYERİ ÜNVANI',o.isy,'SINAV SÜRESİ',o.sure],[28,'SINAV YERİ',o.yer,'KATILIMCI SAYISI',n?String(n):'']]:[[22,'EĞİTİMİN ADI',fAd.value,'EĞİTİM SAATİ',fSaat.value],[22,'İŞYERİ ÜNVANI',fIsy.value,'EĞİTİM SÜRESİ',fSure.value],[28,'EĞİTİM YERİ',fYer.value,'KATILIMCI SAYISI',fSay.value||(n?String(n):'')]];
      var yy=y; ctx.lineWidth=3; 
      rows.forEach(function(r){ var rhh=r[0]*S, nl=wrapW(r[2],'22px '+FS,(o.sinav&&r[1]==='SINAVIN ADI'?TW-wA:wB)-12).length; if(nl>1) rhh=Math.max(rhh,nl*28+12); r.push(rhh); yy+=rhh; });
      var rowsH=yy-y, r4=22*S; ctx.lineWidth=3; ctx.strokeRect(LM,y,TW,rowsH+r4);
      var cy=y; rows.forEach(function(r,i){ if(i) line(LM,cy,RM,cy,1.5); cell(r[1],xA,cy,wA,r[5],'bold 25px '+FS); if(o.sinav&&i===0){ cell(r[2],xA+wA,cy,TW-wA,r[5],'bold 22px '+FS); } else { cell(r[2],xA+wA,cy,wB,r[5],'22px '+FS); cell(r[3],xA+wA+wB,cy,wC,r[5],'bold 25px '+FS); cell(r[4],xA+wA+wB+wC,cy,wD,r[5],'22px '+FS); } cy+=r[5]; });
      line(LM,cy,RM,cy,1.5); cell(o.sinav?'SINAV TARİHİ':'EĞİTİM TARİHİ',xA,cy,wA,r4,'bold 25px '+FS); cell(o.sinav?o.tarih:fmtDate(fTar.value),xA+wA,cy,TW-wA,r4,'22px '+FS);
      [xA+wA,xA+wA+wB,xA+wA+wB+wC].forEach(function(x,ix){ var y0=y; if(o.sinav&&ix>=1) y0=y+rows[0][5]; line(x,y0,x,cy,1.5); }); cy+=r4;
      /* içerik */
      var ty=cy+18*S, by, barH, cH; if(!o.sinav){ by=cy; ctx.font='bold 25px '+FS; barH=24*S; ctx.lineWidth=3; ctx.strokeRect(LM,by,TW,barH); ctx.textAlign='center'; ctx.fillText('EĞİTİM İÇERİĞİ',LM+TW/2,by+barH/2); ctx.textAlign='left';
      var cLines=[]; fIc.value.split(/\n/).forEach(function(par){ if(!par.trim()){ return; } wrapW(par.trim(),'21px '+FS,TW-20).forEach(function(l){ cLines.push(l); }); });
      cH=Math.max(cLines.length*27+18, 40*S); ctx.strokeRect(LM,by+barH,TW,cH); ctx.font='21px '+FS; cLines.forEach(function(l,i){ ctx.fillText(l,LM+10,by+barH+16+i*27+10); });
      ty=by+barH+cH+18*S; }
      /* katılımcı tablosu */
      var rowH=21.6*S, hdrH=30*S, footH=55*S, wN=40/1.2483*S, wI=145/1.2483*S, wD2=95/1.2483*S, wG=191/1.2483*S, wAd=TW-wN-wI-wD2-wG;
      var idx=0, total=Math.max(n,13);
      function table(top,isLast){
        var avail=H-40*S-top-hdrH-(isLast?footH:0), cap=Math.floor(avail/rowH), cnt=Math.min(cap,total-idx);
        if(!isLast && idx+cnt<total){} 
        var tb=top, th=hdrH+cnt*rowH; ctx.lineWidth=3; ctx.strokeRect(LM,tb,TW,th);
        var xs=[LM+wN,LM+wN+wAd,LM+wN+wAd+wG,LM+wN+wAd+wG+wI]; xs.forEach(function(x){ line(x,tb,x,tb+th,1.5); });
        line(LM,tb+hdrH,RM,tb+hdrH,2.5);
        cell('S.N',LM,tb,wN,hdrH,'bold 25px '+FS,'c'); cell('ADI SOYADI',LM+wN,tb,wAd,hdrH,'bold 25px '+FS,'c'); cell('GÖREVİ',xs[1],tb,wG,hdrH,'bold 25px '+FS,'c'); cell('İMZA',xs[2],tb,wI,hdrH,'bold 25px '+FS,'c'); if(o.sinav) cell('PUAN',xs[3],tb,wD2,hdrH,'bold 22px '+FS,'c'); else cell('DEĞERLENDİRME',xs[3],tb,wD2,hdrH,'bold 14px '+FS,'c');
        for(var i=0;i<cnt;i++){ var ry=tb+hdrH+i*rowH; if(i) line(LM,ry,RM,ry,1.2); var no=idx+i+1; cell(String(no),LM,ry,wN,rowH,'22px '+FS,'c'); var pp=ps[idx+i]; if(pp){ cell(pp[0],LM+wN,ry,wAd,rowH,'21px '+FS); cell(pp[1],xs[1],ry,wG,rowH,'19px '+FS); } }
        idx+=cnt; return tb+th;
      }
      var endY;
      for(;;){ var willFitAll=(function(){ var avail=H-40*S-ty-hdrH-footH; return Math.floor(avail/rowH)>=total-idx; })(); endY=table(ty,willFitAll); if(idx>=total && willFitAll) break; if(idx>=total){ break; } if(willFitAll) break; newPage(); ty=30*S; }
      /* alt imza alanı */
      var fy=endY; ctx.fillStyle='#d9d9d9'; ctx.fillRect(LM,fy,TW,footH); ctx.fillStyle='#000'; ctx.lineWidth=3; ctx.strokeRect(LM,fy,TW,footH); line(LM+TW*0.62,fy,LM+TW*0.62,fy+footH,1.5);
      ctx.textAlign='center'; ctx.font='22px '+FS; ctx.fillText(o.sinav?'SINAVI YAPAN':'EĞİTMEN',LM+TW*0.31,fy+16*S*0.9+8); ctx.fillText('İş Güvenliği Uzmanı',LM+TW*0.31,fy+16*S*0.9+34); ctx.fillText('İŞVEREN / İŞVEREN VEKİLİ',LM+TW*0.81,fy+16*S*0.9+8); ctx.textAlign='left';
      var pages=[]; for(var i=0;i<cvs.length;i++) pages.push({wPt:595.32,hPt:841.92,jw:W,jh:H,jpeg:await PdfGen.toJpeg(cvs[i])});
      return PdfGen.pdfBlob(pages);
    }
    var TK=[{dosya:'ekler/formmgz004.1.pdf',liste:{p:0,top:421.7,adim:20.3,n:12,no:[16,46],ad:[50,186],gorev:[244,144],s:10},
        alanlar:[['ad',158,142.8,118],['isy',158,164,118],['yer',158,186,118],['tarih',158,207.4,118],['saat',418,142.8,160],['sure',418,164,160],['say',418,186,160]],ic:{top:234.8,bot:368.1}},
      {dosya:'ekler/formmgz004.4.pdf',liste:{p:0,top:451.7,adim:20.3,n:12,no:[16,46],ad:[50,186],gorev:[244,144],s:10},
        alanlar:[['ad',158,142.5,118],['isy',158,163.3,118],['yer',158,184.2,118],['tarih',418,142.5,160],['sure',418,163.3,160],['say',418,184.2,160]],ic:{top:211.7,bot:398}}];
    async function teksen(ix){
      var t=TK[ix], ps=people(), v={ad:fAd.value,isy:fIsy.value,yer:fYer.value,tarih:fmtDate(fTar.value),saat:fSaat.value,sure:fSure.value,say:fSay.value.trim()||(ps.length?String(ps.length):'')};
      var al=t.alanlar.map(function(a){ var o={k:a[0],p:0,x:a[1],y:a[2],w:a[3],s:10,min:6}; if(a[0]==='ad'||a[0]==='isy'){ o.s=8.5; o.ml=[a[2]-5.8,a[2]+3.4]; } return o; });
      var nl=Math.floor((t.ic.bot-t.ic.top-3)/11.5); al.push({k:'ic',p:0,x:22,w:553,s:9,min:6,ml:Array.from({length:nl},function(_,i){ return Math.round((t.ic.top+10.5+11.5*i)*10)/10; })});
      var r=await fetch(t.dosya+'?v=58'); if(!r.ok) throw new Error('Teksen formu dosyası açılamadı.'); var bytes=new Uint8Array(await r.arrayBuffer());
      var deg=Object.assign({},v,{ic:fIc.value.replace(/^[•\-\s]+/gm,'• ')});
      var out=await window.TeksenPdf.listeli(bytes,{liste:t.liste,alanlar:al},deg,ps); return new Blob([out],{type:'application/pdf'});
    }
    bPdf.addEventListener('click',async function(){ try{ st('PDF hazırlanıyor…'); var blob=sF.value==='g'?await build():await teksen(+sF.value); var ad=(fAd.value||'Egitim').replace(/[\\\/:*?"<>|]/g,' ').replace(/\s+/g,' ').trim().slice(0,70)+' - Katılım Formu.pdf'; var u=URL.createObjectURL(blob), a=document.createElement('a'); a.href=u; a.download=ad; document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); URL.revokeObjectURL(u); },4000); st(ad+' indiriliyor.','ok'); }catch(e){ st(e.message||'PDF hazırlanamadı.','bad'); } });
  }
  return {sayfa:sayfa};
})();
