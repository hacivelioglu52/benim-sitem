/* Temel İSG eğitimi: resmî konu başlıklarına göre (1 Genel, 2 Sağlık, 3 Teknik, 4 İşe özgü) küçük modüller.
   İçerik: mikroveri.js + egitimicerik.js. Anlatıldı kaydı yalnız bu cihazda (kigu-temel-v1); Teksen'e yazmaz. */
window.TemelProgram=(function(){
  var KEY='kigu-temel-v1';
  function oku(){ try{ return JSON.parse(localStorage.getItem(KEY)||'{}')||{}; }catch(e){ return {}; } }
  function yaz(o){ try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} }
  function tr(iso){ var m=/^(\d{4})-(\d\d)-(\d\d)/.exec(iso||''); return m?m[3]+'.'+m[2]+'.'+m[1]:''; }
  function bugun(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  var RES=[
    ['1','Genel konular',[['a','Çalışma mevzuat bilgileri'],['b','Çalışanların yasal hak ve sorumlulukları'],['c','İşyeri temizliği ve düzeni'],['ç','İş kazası ve meslek hastalığından doğan hukuki sonuçlar']]],
    ['2','Sağlık konuları',[['a','Meslek hastalıklarının sebepleri'],['b','Hastalıktan korunma prensipleri ve korunma tekniklerinin uygulanması'],['c','Biyolojik ve psikososyal risk etmenleri'],['ç','İlk yardım'],['d','Bağımlılık yapıcı maddelerin zararları ve teknolojik bağımlılık']]],
    ['3','Teknik konular',[['a','Kimyasal, fiziksel ve ergonomik risk etmenleri'],['b','Elle kaldırma ve taşıma'],['c','Parlama, patlama'],['ç','Yangın ve yangından korunma'],['d','İş ekipmanlarının güvenli kullanımı'],['e','Ekranlı araçlarla çalışma'],['f','Elektrik tehlikeleri, riskleri ve önlemleri'],['g','İş kazalarının sebepleri ve koruma prensipleri ile tekniklerinin uygulanması'],['ğ','Sağlık ve güvenlik işaretleri'],['h','Kişisel koruyucu donanım kullanımı'],['ı','İş sağlığı ve güvenliği genel kuralları ve kültürü'],['i','Acil durumlar, tahliye ve kurtarma']]],
    ['4','İşe ve işyerine özgü riskler ve risk değerlendirmesine dayalı konular',[['a','(Az tehlikeli sınıf) faaliyetin genel tehlike ve riskleri (yüksekte çalışma, yüksekten düşme, kapalı ortamda çalışma, yangın, özel risk taşıyan ekipmanla çalışma gibi)']]]
  ];
  var CEKIRDEK=['m-mevzuat','m-haklar','m-duzen','m-hukuk','m-hastalik','m-hijyen','ilkyardim','m-kkd','m-kazasebep','m-kultur','m-acil','yangin','isaret','elektrik'];
  var PAKET=[
    {ad:'Mağaza, reyon ve kasa',m:['m-kayma','m-elle','ergonomi','m-ekranli','m-psiko','m-ozelekip'],t:['kasiyer','satisgorevli','maketbicagi','rafistif','portatifmerdiven','alarmsokum','mankenvitrin']},
    {ad:'Depo ve lojistik',m:['m-kayma','m-elle','m-ekipman','m-ozelekip','m-kapali','m-patlama','m-fiziksel'],t:['depogorevli','manueltranspalet','istifmakinesi','elletasima','maketbicagi','rafistif','portatifmerdiven']},
    {ad:'Mutfak ve yemek hizmeti',m:['m-biyolojik','m-kimyasal','m-patlama','m-kapali','m-ozelekip','m-kayma','m-fiziksel'],t:['mutfakgorevli','mutfakbicak','ocakizgara','sicakyag','gazkokusu','kimyasaltemizlik']},
    {ad:'Ofis ve ekran başı',m:['m-ekranli','ergonomi','m-psiko','m-bagimlilik','m-fiziksel'],t:['ofispersonel','ekranliarac','elektrikgenel']},
    {ad:'Temizlik görevlisi',m:['m-kimyasal','m-biyolojik','m-kayma','m-elle','m-ekipman'],t:['temizlikgorevli','kimyasaltemizlik','portatifmerdiven','kayma']},
    {ad:'Güvenlik ve kapı görevlisi',m:['m-psiko','m-bagimlilik','m-kapali'],t:['guvenlikgorevli','kapici','avmacil','yangintupu']}
  ];
  var BASLIK={}; RES.forEach(function(g){ g[2].forEach(function(m){ BASLIK[g[0]+m[0]]=g[0]+'.'+m[0]+') '+m[1]; }); });

  var YK='kigu-yt-v1';
  function ytOku(){ try{ var a=JSON.parse(localStorage.getItem(YK)||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; } }
  function ytYaz(a){ try{ localStorage.setItem(YK,JSON.stringify(a)); }catch(e){} }
  function ytId(u){ u=String(u||'').trim(); var m=/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([A-Za-z0-9_-]{11})/.exec(u); if(m) return m[1]; return /^[A-Za-z0-9_-]{11}$/.test(u)?u:''; }
  function sn(t){ var p=String(t).split(':').map(Number); if(p.some(isNaN)||p.length<2||p.length>3) return -1; return p.length===3?p[0]*3600+p[1]*60+p[2]:p[0]*60+p[1]; }
  function bolum(m){ var o=[]; String(m||'').split('\n').forEach(function(l){ var r=/^\s*(\d{1,2}(?::\d{1,2}){1,2})\s+(.+?)\s*$/.exec(l); if(r){ var x=sn(r[1]); if(x>=0) o.push({s:x,ad:r[2].slice(0,80),t:r[1]}); } }); return o; }
  function ytKutu(UI,yenile){
    var E=UI.E, k=E('div','kutu'); k.style.cssText='padding:8px;margin:8px 0;background:#fff4f0';
    k.appendChild(E('b',null,'YouTube bağlantısı ekle (internet gerekir)'));
    var li=document.createElement('input'); li.type='text'; li.placeholder='YouTube bağlantısı (https://youtu.be/...)'; li.style.cssText='width:100%;padding:8px;margin:6px 0;box-sizing:border-box'; k.appendChild(li);
    var ba=document.createElement('input'); ba.type='text'; ba.placeholder='Başlık'; ba.style.cssText='width:100%;padding:8px;margin:6px 0;box-sizing:border-box'; k.appendChild(ba);
    var bo=document.createElement('textarea'); bo.rows=4; bo.placeholder='Bölümler (isteğe bağlı), her satır: süre ve ad\n01:00 Yasal mevzuat\n23:00 Yangın'; bo.style.cssText='width:100%;padding:8px;margin:6px 0;box-sizing:border-box'; k.appendChild(bo);
    var b=E('button','dugme-kucuk','Bağlantıyı ekle'); b.type='button'; var m=E('div','not',''); k.appendChild(b); k.appendChild(m);
    b.addEventListener('click',function(){ var id=ytId(li.value), ad=ba.value.trim(); if(!id){ m.textContent='Geçerli bir YouTube bağlantısı yapıştırın.'; return; } if(!ad){ m.textContent='Başlık yazın.'; return; }
      var a=ytOku(); a.push({id:'y'+Date.now(),ad:ad.slice(0,80),v:id,b:bolum(bo.value)}); ytYaz(a); m.textContent='Eklendi.'; setTimeout(yenile,300); });
    return k;
  }
  function ytListe(UI,kap){
    var E=UI.E, a=ytOku(); if(!a.length) return;
    a.forEach(function(v){
      var kt=E('div','ana-oge'); kt.appendChild(E('b',null,'▶ '+v.ad+' (YouTube)'));
      var cer=E('div'); var bs=E('div','satir'); bs.style.cssText='flex-wrap:wrap;gap:6px;margin-top:6px';
      function ac(sn_){ cer.innerHTML=''; var f=document.createElement('iframe'); f.src='https://www.youtube-nocookie.com/embed/'+v.v+'?rel=0&playsinline=1&autoplay=1'+(sn_?'&start='+sn_:''); f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'; f.setAttribute('allowfullscreen',''); f.referrerPolicy='strict-origin-when-cross-origin'; f.style.cssText='width:100%;aspect-ratio:16/9;border:0;margin-top:8px;background:#000'; cer.appendChild(f);
        var d=E('p','not',''); var yl=E('a',null,'YouTube\'da aç'); yl.href='https://www.youtube.com/watch?v='+v.v+(sn_?'&t='+sn_+'s':''); yl.target='_blank'; yl.rel='noopener'; d.appendChild(document.createTextNode('Oynamazsa internetinizi ya da videonun gömmeye izinli olduğunu kontrol edin. ')); d.appendChild(yl); cer.appendChild(d); }
      var oy=E('button','dugme','Oynat'); oy.type='button'; oy.addEventListener('click',function(){ ac(0); }); bs.appendChild(oy);
      (v.b||[]).forEach(function(x){ var bb=E('button','dugme',x.t+' '+x.ad); bb.type='button'; bb.addEventListener('click',function(){ ac(x.s); }); bs.appendChild(bb); });
      var sl=E('button','dugme','Sil'); sl.type='button'; sl.addEventListener('click',function(){ if(!confirm('Bu bağlantı listeden silinsin mi? (Video YouTube\'da kalır.)')) return; ytYaz(ytOku().filter(function(x){ return x.id!==v.id; })); sayfa(UI); }); bs.appendChild(sl);
      kt.appendChild(bs); kt.appendChild(cer); kap.appendChild(kt); });
  }
  function sayfa(UI){
    var E=UI.E, ana=document.getElementById('ana'), L=window.EgitimIcerik.mikro(), kay=oku(), sec={};
    var an=window.Animasyon?window.Animasyon.liste:[];
    var TOP=0; RES.forEach(function(g){ TOP+=g[2].length; });
    UI.sayfa('Temel İSG · küçük konular','Resmî konu başlıklarına göre 5-8 dakikalık modüller. İstediklerinizi seçin, anlatın, işaretleyin.',[['Eğitim','#egitim']]);
    var ust=E('div','ana-oge'), ob=E('b',null,''), os=E('span',null,''), os2=E('span',null,''); ust.appendChild(ob); ust.appendChild(os); ust.appendChild(os2); ana.appendChild(ust);
    var vk=E('div','ana-oge'); vk.appendChild(E('b',null,'Eğitim videosu')); var vm=E('span',null,'Yüklediğiniz videolar burada görünür.'); vk.appendChild(vm); var vb=E('div','satir'); vb.style.cssText='flex-wrap:wrap;gap:8px'; vk.appendChild(vb);
    var vy=E('a','dugme','Tüm videolar / animasyonlar'); vy.href='#animasyon'; vb.appendChild(vy);
    if(window.Animasyon&&window.Animasyon.hizliVideo){ var hv=window.Animasyon.hizliVideo(UI,function(){ sayfa(UI); }); hv.firstChild.textContent='Video ekle (başlık yaz, dosyayı seç)'; vk.appendChild(hv); }
    vk.appendChild(ytKutu(UI,function(){ sayfa(UI); })); ana.appendChild(vk); ytListe(UI,ana);
    if(window.Animasyon&&window.Animasyon.medyaListe) window.Animasyon.medyaListe(function(M){ var V=M.filter(function(m){ return m.adimlar&&m.adimlar.length===1&&m.adimlar[0].blob&&/^video/.test(m.adimlar[0].blob.type||''); });
      if(!V.length){ vm.textContent='Henüz video yok. Aşağıdaki "Video ekle" bölümünden telefondan yükleyin. Video yalnız bu cihazda saklanır; yedeğe girmez.'; return; }
      vm.textContent='Bu cihazdaki videolar:'; V.forEach(function(m){ var a=E('a','dugme','▶ '+m.ad); a.href='#animasyon/'+m.id; vb.insertBefore(a,vy); }); });
    var isl=E('div','satir'); isl.style.cssText='flex-wrap:wrap;gap:8px';
    var bF=E('button','dugme ana','Seçilenler için katılım formu'); bF.type='button';
    var bK=E('button','dugme','Seçilen konuları kopyala'); bK.type='button';
    var bS=E('button','dugme','Seçilenlerden sınav kâğıdı'); bS.type='button';
    var sS=document.createElement('select'); [['1','Modül başına 1 soru'],['2','Modül başına 2 soru'],['9','Modül başına tüm sorular']].forEach(function(o){ var op=E('option',null,o[1]); op.value=o[0]; sS.appendChild(op); }); sS.value='2'; sS.style.cssText='padding:8px;margin-left:4px';
    isl.appendChild(bF); isl.appendChild(bK); isl.appendChild(bS); isl.appendChild(sS); ana.appendChild(isl);
    var dur=E('p','not',''); ana.appendChild(dur);
    function secili(){ return L.filter(function(k){ return sec[k.id]; }); }
    function yapildi(k){ return (kay[k.id]||[]).length>0; }
    var rozet={}, cks={};
    function ozet(){
      var s=secili(), t=s.reduce(function(a,k){ return a+k.dk; },0), yap=L.filter(yapildi).length, kap=0;
      Object.keys(BASLIK).forEach(function(b){ var v=L.some(function(k){ return k.no===b&&yapildi(k); }); if(v) kap++; if(rozet[b]) rozet[b].textContent=v?' ✓ anlatıldı':''; });
      ob.textContent='Seçili: '+s.length+' modül · '+t+' dakika';
      os.textContent='Anlatılan: '+yap+' / '+L.length+' modül';
      os2.textContent='Resmî başlıklardan kapsanan: '+kap+' / '+TOP+(s.length?'':' · Önce aşağıdan modül işaretleyin');
    }
    function kart(k,kap){
      var kt=E('div','ana-oge'), r=E('label','satir'), c=document.createElement('input'); c.type='checkbox'; c.style.cssText='width:auto;margin-right:8px';
      cks[k.id]=c; c.addEventListener('change',function(){ sec[k.id]=c.checked; ozet(); });
      r.appendChild(c); r.appendChild(E('b',null,k.ad+' · '+k.dk+' dk')); kt.appendChild(r);
      var son=(kay[k.id]||[]).slice(-1)[0];
      var d=E('span',null,k.sl.length+' slayt · '+(k.uyg?'etkinlik · ':'')+k.q.length+' soru'+(son?' · son anlatılış: '+tr(son):'')); kt.appendChild(d);
      var b=E('div','satir'); b.style.cssText='flex-wrap:wrap;gap:8px';
      var a1=E('a','dugme','Aç'); a1.href='#icerik/'+k.id; b.appendChild(a1);
      (k.anim||[]).forEach(function(i){ if(an[i]){ var a2=E('a','dugme','▶ '+an[i].ad.split(':')[0]); a2.href='#animasyon/'+i; b.appendChild(a2); } });
      if(k.ppt){ var pp=E('a','dugme','PowerPoint'); pp.href='slayt/'+k.ppt; pp.setAttribute('download',''); b.appendChild(pp); }
      var y=E('button','dugme','Anlatıldı'); y.type='button';
      y.addEventListener('click',function(){ var t=bugun(); kay[k.id]=(kay[k.id]||[]).filter(function(x){ return x!==t; }).concat([t]); yaz(kay); d.textContent=d.textContent.replace(/ · son anlatılış:.*$/,'')+' · son anlatılış: '+tr(t); ozet(); });
      b.appendChild(y);
      if(yapildi(k)){ var gz=E('button','dugme','Geri al'); gz.type='button'; gz.addEventListener('click',function(){ kay[k.id]=[]; yaz(kay); sayfa(UI); }); b.appendChild(gz); }
      kt.appendChild(b); kap.appendChild(kt);
    }
    RES.forEach(function(g){
      var gt=g[2].reduce(function(a,m){ return a+L.filter(function(k){ return k.no===g[0]+m[0]; }).reduce(function(x,k){ return x+k.dk; },0); },0);
      ana.appendChild(E('h2',null,g[0]+'. '+g[1]+' ('+gt+' dk)'));
      g[2].forEach(function(m){
        var b=g[0]+m[0], M=L.filter(function(k){ return k.no===b; });
        var h=E('p','not',''), t=E('b',null,g[0]+'.'+m[0]+') '+m[1]); h.appendChild(t); var z=E('span',null,''); z.style.color='#1a7f37'; rozet[b]=z; h.appendChild(z); ana.appendChild(h);
        if(!M.length){ ana.appendChild(E('p','not','Bu başlık için hazır modül yok; konuyu eğitimi veren uzman anlatır.')); return; }
        M.forEach(function(k){ kart(k,ana); });
      });
    });
    function isaretle(idler,ekle){ if(!ekle) Object.keys(cks).forEach(function(i){ cks[i].checked=false; sec[i]=false; }); idler.forEach(function(i){ if(cks[i]){ cks[i].checked=true; sec[i]=true; } }); ozet(); window.scrollTo(0,0); dur.textContent=ekle?'Seçime eklendi.':'Seçildi. Üstteki toplam süreye bakın.'; }
    ana.appendChild(E('h2',null,'İşe özgü paketler'));
    ana.appendChild(E('p','not','Paket, o işe uygun modülleri ve talimatları bir araya getirir. "Paketi ekle" seçiminize ekler; önce ortak çekirdeği seçmek isterseniz aşağıdaki düğmeyi kullanın.'));
    var cd=E('div','satir'); cd.style.cssText='flex-wrap:wrap;gap:8px';
    var bc=E('button','dugme','Ortak çekirdek ('+CEKIRDEK.filter(function(i){ return cks[i]; }).reduce(function(a,i){ return a+L.filter(function(k){ return k.id===i; })[0].dk; },0)+' dk) seç'); bc.type='button'; bc.addEventListener('click',function(){ isaretle(CEKIRDEK,false); });
    var bt=E('button','dugme','Seçimi temizle'); bt.type='button'; bt.addEventListener('click',function(){ isaretle([],false); dur.textContent='Seçim temizlendi.'; });
    cd.appendChild(bc); cd.appendChild(bt); ana.appendChild(cd);
    var TV=(window.TalimatVeri&&window.TalimatVeri.konular)||[];
    PAKET.forEach(function(pk){
      var kt=E('div','ana-oge'), dk=pk.m.reduce(function(a,i){ var k=L.filter(function(x){ return x.id===i; })[0]; return a+(k?k.dk:0); },0);
      kt.appendChild(E('b',null,pk.ad+' · '+pk.m.length+' modül · '+dk+' dk'));
      kt.appendChild(E('span',null,'Modüller: '+pk.m.map(function(i){ var k=L.filter(function(x){ return x.id===i; })[0]; return k?k.ad:i; }).join('; ')));
      var tb=E('div','satir'); tb.style.cssText='flex-wrap:wrap;gap:8px';
      var be=E('button','dugme ana','Paketi ekle'); be.type='button'; be.addEventListener('click',function(){ isaretle(pk.m,true); }); tb.appendChild(be);
      kt.appendChild(tb);
      var tu=E('ul'); tu.style.cssText='margin:8px 0 0;padding-left:18px';
      pk.t.forEach(function(i){ var tk=TV.filter(function(x){ return x.id===i; })[0]; if(tk){ var li=E('li'), a=E('a',null,tk.ad.replace(/ talimatı$/,'')); a.href='#talimat/'+i; li.appendChild(a); tu.appendChild(li); } });
      if(tu.childNodes.length){ kt.appendChild(E('p','not','Talimatlar (ziyarette tebliğ edilir):')); kt.appendChild(tu); }
      ana.appendChild(kt);
    });
    var oz=E('div','ana-oge'); oz.appendChild(E('b',null,'İşyerine özel risklere devam')); oz.appendChild(E('span',null,'4. bölümü işyerinin kendi risk değerlendirmesine göre uzman tamamlar. Hazır talimatlar, slaytlar ve animasyonlar:'));
    var ob2=E('div','satir'); ob2.style.cssText='flex-wrap:wrap;gap:8px'; [['Talimatlar','#talimat'],['Eğitim içerikleri','#icerik'],['Animasyonlar','#animasyon'],['Ön test / son test','#ontest']].forEach(function(x){ var a=E('a','dugme',x[0]); a.href=x[1]; ob2.appendChild(a); }); oz.appendChild(ob2); ana.appendChild(oz);
    ana.appendChild(E('p','not','Liste az tehlikeli sınıf içindir. Başlıklar yönetmelik konu listesine göre düzenlenmiştir. Modüller genel bilgidir; toplam süre, konu dağılımı ve kayıt yükümlülüğü için mevzuata uygunluğu eğitimi veren uzman belirler. Bu sayfa süreyi sizin yerinize yeterli saymaz. Anlatıldı işaretleri yalnız bu cihazda tutulur.'));
    function basliklar(s){ var gor={}, o=[]; s.forEach(function(k){ if(!gor[k.no]){ gor[k.no]=1; o.push(k.no); } }); var sira=Object.keys(BASLIK); o.sort(function(a,b){ return sira.indexOf(a)-sira.indexOf(b); }); return o; }
    function sinav(s,n){
      var w=window.open('','_blank'); if(!w){ dur.textContent='Açılır pencereye izin verin.'; return; }
      function esc(x){ return String(x).replace(/[&<>]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]; }); }
      var Q=[]; s.forEach(function(k){ k.q.slice(0,n).forEach(function(q){ Q.push(q); }); });
      Q=Q.map(function(q,i){ var o=q[1].slice(), r=(i*2+1)%o.length, d=q[1][q[2]], y=o.slice(r).concat(o.slice(0,r)); return [q[0],y,y.indexOf(d)]; });
      var H='<meta charset="utf-8"><title>Temel İSG sınavı</title><style>body{font-family:Arial,sans-serif;font-size:14px;margin:0}.s{page-break-after:always}h1{font-size:20px;margin:0 0 6px}table{width:100%;border-collapse:collapse;margin:8px 0 14px}td{border:1px solid #444;padding:7px;font-size:13px}.q{margin:0 0 12px;break-inside:avoid}.q b{display:block;margin-bottom:3px}.q span{display:block;margin-left:18px}@page{size:A4;margin:14mm}</style>';
      H+='<div class="s"><h1>TEMEL İŞ SAĞLIĞI VE GÜVENLİĞİ EĞİTİMİ · KISA SINAV</h1><table><tr><td>İşyeri:</td><td>&nbsp;</td><td>Tarih:</td><td>&nbsp;</td></tr><tr><td>Adı soyadı:</td><td>&nbsp;</td><td>İmza:</td><td>&nbsp;</td></tr></table><p>Her soruda tek doğru cevabı işaretleyin. Süre: '+Math.max(5,Q.length)+' dakika.</p>';
      Q.forEach(function(q,i){ H+='<div class="q"><b>'+(i+1)+'. '+esc(q[0])+'</b>'+q[1].map(function(o,j){ return '<span>☐ '+'ABC'.charAt(j)+') '+esc(o)+'</span>'; }).join('')+'</div>'; });
      H+='<p>Doğru sayısı: ____ / '+Q.length+'</p></div>';
      H+='<h1>CEVAP ANAHTARI</h1>'; var no=0; H+='<p>'+Q.map(function(q,i){ return (i+1)+'-'+'ABC'.charAt(q[2]); }).join('&nbsp;&nbsp; ')+'</p><p style="font-size:12px">Eğitimi veren uzmana: anahtarı katılımcılara vermeden önce ayırın.</p>';
      w.document.write(H); w.document.close(); setTimeout(function(){ w.print(); },400);
    }
    bS.addEventListener('click',function(){ var s=secili(); if(!s.length){ dur.textContent='Önce en az bir modül işaretleyin.'; return; } sinav(s,+sS.value); });
    bF.addEventListener('click',function(){
      var s=secili(); if(!s.length){ dur.textContent='Önce en az bir modül işaretleyin.'; return; }
      var t=s.reduce(function(a,k){ return a+k.dk; },0);
      window.KatilimTemel={ad:'TEMEL İSG EĞİTİMİ',ic:basliklar(s).map(function(b){ return '*'+BASLIK[b]+','; }).join('\n'),sure:t+' dakika'};
      location.hash='#katilim/temel';
    });
    bK.addEventListener('click',function(){
      var s=secili(); if(!s.length){ dur.textContent='Önce en az bir modül işaretleyin.'; return; }
      var t=s.reduce(function(a,k){ return a+k.dk; },0), m=basliklar(s).map(function(b){ return '- '+BASLIK[b]; }).join('\n')+'\nToplam: '+t+' dakika';
      function ok(){ dur.textContent='Kopyalandı.'; }
      if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(m).then(ok,function(){ dur.textContent=m; }); else dur.textContent=m;
    });
    ozet();
  }
  return {sayfa:sayfa};
})();
