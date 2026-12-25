/* Kısa İSG animasyonları: SVG + CSS, internet ve ses gerektirmez. Her animasyon 4-5 adım; otomatik ilerler, durdurulur, geri/ileri alınır.
   Genel bilgi amaçlıdır; firmaya özel kural yerine geçmez. */
window.Animasyon=(function(){
  var NS='http://www.w3.org/2000/svg';
  var YURU='.y .bacS{animation:bs .5s infinite alternate ease-in-out}.y .bacG{animation:bg .5s infinite alternate ease-in-out}.y .kolS{animation:bg .5s infinite alternate ease-in-out}.y .kolG{animation:bs .5s infinite alternate ease-in-out}@keyframes bs{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}@keyframes bg{from{transform:rotate(24deg)}to{transform:rotate(-24deg)}}.ani .sahne{position:relative}.ani .medya{position:absolute;inset:0;background:#0e1a24;border-radius:12px;overflow:hidden}.ani .medya>*{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .6s}.ani .medya>.on{opacity:1}.ani .medya>img.on{animation:kb 9s ease-out forwards}@keyframes kb{from{transform:scale(1)}to{transform:scale(1.07)}}.ani .afis{position:absolute;left:8px;right:8px;top:8px;text-align:center;font-weight:800;font-size:1.25rem;letter-spacing:.3px;color:#fff;border-radius:10px;padding:7px 10px;animation:pop .5s ease-out;box-shadow:0 3px 10px rgba(0,0,0,.2)}.ani .afis.u{background:#c62828}.ani .afis.d{background:#2e7d32}.ani .afis.b{background:#0b4f8a}@keyframes pop{0%{transform:scale(.6) translateY(-12px);opacity:0}70%{transform:scale(1.06)}100%{transform:scale(1);opacity:1}}.ani .ozet{position:absolute;inset:0;background:rgba(11,79,138,.94);color:#fff;border-radius:12px;display:flex;flex-direction:column;justify-content:center;padding:18px 22px;gap:10px;animation:pop .5s ease-out}.ani .ozet b{font-size:1.3rem}.ani .ozet div{font-size:1.15rem}.ani svg .not text{font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round}.ani svg .not{animation:fade .6s ease-out}@keyframes fade{from{opacity:0}to{opacity:1}}.ani .ilerleme{height:6px;background:#dfe9f2;border-radius:3px;margin:8px 0}.ani .ilerleme i{display:block;height:100%;background:#0b4f8a;border-radius:3px;transition:width .5s}';
  /* Ses: konuşma (cihazın Türkçe sesi) + WebAudio ile üretilen efektler; dosya gerekmez */
  var AC=null;
  function ac(){ try{ if(!AC) AC=new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume(); }catch(e){} return AC; }
  function ton(f,t0,d,tip,v,f2){ var a=ac(); if(!a) return; var o=a.createOscillator(), g=a.createGain(); o.type=tip||'sine'; o.frequency.setValueAtTime(f,a.currentTime+t0); if(f2) o.frequency.exponentialRampToValueAtTime(f2,a.currentTime+t0+d); g.gain.setValueAtTime(0.0001,a.currentTime+t0); g.gain.exponentialRampToValueAtTime(v||.15,a.currentTime+t0+.02); g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+t0+d); o.connect(g); g.connect(a.destination); o.start(a.currentTime+t0); o.stop(a.currentTime+t0+d+.05); }
  function gurultu(t0,d,f,q,v){ var a=ac(); if(!a) return; var n=a.sampleRate*d, b=a.createBuffer(1,n,a.sampleRate), x=b.getChannelData(0); for(var i=0;i<n;i++) x[i]=Math.random()*2-1; var s=a.createBufferSource(); s.buffer=b; var fl=a.createBiquadFilter(); fl.type=q||'lowpass'; fl.frequency.value=f; var g=a.createGain(); g.gain.setValueAtTime(v||.3,a.currentTime+t0); g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+t0+d); s.connect(fl); fl.connect(g); g.connect(a.destination); s.start(a.currentTime+t0); }
  var FX={
    kay:function(){ ton(700,0,.5,'sine',.12,150); gurultu(.55,.25,300,'lowpass',.5); },
    alarm:function(){ for(var i=0;i<6;i++) ton(i%2?660:880,i*.28,.25,'square',.08); },
    pim:function(){ ton(1800,0,.05,'square',.1); ton(1200,.07,.06,'square',.08); },
    fis:function(){ gurultu(0,1.8,2500,'bandpass',.25); },
    sars:function(){ gurultu(0,2.2,110,'lowpass',.9); },
    tamam:function(){ ton(660,0,.2,'sine',.15); ton(880,.18,.3,'sine',.15); },
    hata:function(){ ton(220,0,.35,'sawtooth',.1,150); },
    sur:function(){ gurultu(0,.7,900,'highpass',.15); },
    tik:function(){ ton(900,0,.05,'square',.08); }
  };
  var SES=true;
  function soyle(metin,bitti){
    try{ var y=window.speechSynthesis; if(!y||!window.SpeechSynthesisUtterance){ bitti(false); return; } y.cancel();
      var u=new SpeechSynthesisUtterance(metin); u.lang='tr-TR'; u.rate=.95; var v=y.getVoices().filter(function(x){ return /^tr/i.test(x.lang); })[0]; if(v) u.voice=v; else if(y.getVoices().length){ bitti(false); return; }
      var son=false; function k(o){ if(son) return; son=true; bitti(o); } u.onend=function(){ k(true); }; u.onerror=function(){ k(false); }; setTimeout(function(){ k(false); },18000); y.speak(u); }catch(e){ bitti(false); } }
  function sustur(){ try{ window.speechSynthesis&&window.speechSynthesis.cancel(); }catch(e){} }

  function kisi(c,renk,kkd){ kkd=kkd||''; var op=function(h){ return kkd.indexOf(h)>=0?1:0; }; /* karakter: saç, yüz, gövde, kol ve bacaklar ayrı gruplar (yürüme animasyonu için) */
    renk=renk||'#1f6fb2';
    return '<g class="'+c+'"><ellipse cx="0" cy="2" rx="16" ry="3.5" fill="#000" opacity=".12"/>'+
      '<g transform="translate(0,-22)"><g class="bacS"><line x1="0" y1="0" x2="-5" y2="22" stroke="#37474f" stroke-width="6" stroke-linecap="round"/><ellipse cx="-8" cy="22" rx="7" ry="3.5" fill="#263238"/></g>'+
      '<g class="bacG"><line x1="0" y1="0" x2="5" y2="22" stroke="#37474f" stroke-width="6" stroke-linecap="round"/><ellipse cx="8" cy="22" rx="7" ry="3.5" fill="#263238"/></g></g>'+
      '<g class="govde"><rect x="-9" y="-54" width="18" height="34" rx="7" fill="'+renk+'"/><g class="p-yelek" style="opacity:'+op('y')+';transition:opacity .5s"><rect x="-9" y="-54" width="18" height="34" rx="7" fill="#cddc39"/><rect x="-9" y="-42" width="18" height="3" fill="#fff" opacity=".85"/><rect x="-9" y="-32" width="18" height="3" fill="#fff" opacity=".85"/></g></g>'+
      '<g transform="translate(0,-48)"><g class="kolS"><line x1="0" y1="0" x2="-4" y2="20" stroke="'+renk+'" stroke-width="5.5" stroke-linecap="round"/><circle cx="-4" cy="21" r="3.2" fill="#f2c9a0"/><circle class="p-eldiven" style="opacity:'+op('e')+';transition:opacity .5s" cx="-4" cy="21" r="4.4" fill="#455a64"/></g>'+
      '<g class="kolG"><line x1="0" y1="0" x2="4" y2="20" stroke="'+renk+'" stroke-width="5.5" stroke-linecap="round"/><circle cx="4" cy="21" r="3.2" fill="#f2c9a0"/><circle class="p-eldiven" style="opacity:'+op('e')+';transition:opacity .5s" cx="4" cy="21" r="4.4" fill="#455a64"/></g></g>'+
      '<g class="basG" transform="translate(0,-62)"><circle cx="0" cy="0" r="10" fill="#f2c9a0"/><path d="M-10 -1 Q-10 -12 0 -12 Q10 -12 10 -1 Q4 -6 -10 -1Z" fill="#4e342e"/><circle cx="-3.5" cy="1" r="1.3" fill="#222"/><circle cx="3.5" cy="1" r="1.3" fill="#222"/><path d="M-3 5 Q0 7 3 5" stroke="#8d4b3b" stroke-width="1.2" fill="none"/><g class="p-gozluk" style="opacity:'+op('g')+';transition:opacity .5s"><rect x="-8" y="-2" width="16" height="6" rx="3" fill="#b3e5fc" opacity=".7" stroke="#37474f" stroke-width="1.2"/></g><g class="p-baret" style="opacity:'+op('b')+';transition:opacity .5s"><path d="M-12 -3 Q-12 -17 0 -17 Q12 -17 12 -3Z" fill="#fdd835" stroke="#f9a825" stroke-width="1.5"/><rect x="-14" y="-4" width="28" height="3.5" rx="1.7" fill="#f9a825"/></g></g></g>';
  }
  var RAF='<g opacity=".55"><rect x="8" y="96" width="70" height="104" fill="#b0bec5"/><rect x="8" y="126" width="70" height="4" fill="#78909c"/><rect x="8" y="160" width="70" height="4" fill="#78909c"/><rect x="16" y="104" width="14" height="22" fill="#ef9a9a"/><rect x="36" y="108" width="14" height="18" fill="#90caf9"/><rect x="18" y="138" width="18" height="22" fill="#fff59d"/><rect x="48" y="140" width="20" height="20" fill="#a5d6a7"/></g>';
  var YER='<rect x="0" y="200" width="400" height="40" fill="#cfd8dc"/><line x1="0" y1="200" x2="400" y2="200" stroke="#78909c" stroke-width="2"/>';
  var A=[
    {ad:'Temel İSG: KKD takmadan çalışılmaz',fx:[null,'tik','tik','tik','tamam'],yuru:[false,false,false,false,true],
   etiket:['KKD YOK = RİSK','1. BARET','2. GÖZLÜK','3. YELEK + ELDİVEN','HAZIRSIN!'],tip:['u','d','d','d','d'],
   adim:['Koruyucu donanım olmadan çalışmak başa, göze ve ellere zarar verebilir.','Önce baret: düşen cisim ve çarpma riskine karşı başı korur.','Sonra gözlük: toz, kıymık ve sıçramaya karşı gözleri korur.','Yelek sizi görünür kılar, eldiven elleri keser ve sıyrıktan korur.','Donanım tam: şimdi güvenle çalışmaya başlayabilirsiniz. Hasarlı donanımı kullanmayın, yenisini isteyin.'],
   notlar:[[[200,100,'baş, göz ve eller açıkta','#b00020']],[[200,100,'baret','#1b7a3d']],[[200,100,'koruyucu gözlük','#1b7a3d']],[[200,100,'yelek ve eldiven','#1b7a3d']],[[200,100,'KKD tam','#1b7a3d']]],
   ozet:['Çalışmadan önce KKD\'nizi takın','Hasarlı KKD\'yi kullanmayın','KKD son çaredir, diğer önlemlerin yerini tutmaz'],
   svg:RAF+YER+'<rect x="300" y="110" width="70" height="90" rx="4" fill="#e3f2fd" stroke="#1565c0" stroke-width="3"/><circle cx="335" cy="140" r="14" fill="#1565c0"/><text x="335" y="147" text-anchor="middle" font-size="22" fill="#fff" font-weight="bold">!</text><rect x="308" y="165" width="54" height="24" rx="3" fill="#1565c0"/><text x="335" y="181" text-anchor="middle" font-size="8" fill="#fff" font-weight="bold">KURALLAR</text><g class="ak"><g transform="scale(1.7)">'+kisi('k1','#1f6fb2','')+'</g></g>',
   css:'.ak{transform:translate(170px,200px);transition:transform 1.6s linear}.s1 .p-baret,.s2 .p-baret,.s3 .p-baret,.s4 .p-baret{opacity:1!important}.s2 .p-gozluk,.s3 .p-gozluk,.s4 .p-gozluk{opacity:1!important}.s3 .p-yelek,.s4 .p-yelek,.s3 .p-eldiven,.s4 .p-eldiven{opacity:1!important}.s4 .ak{transform:translate(250px,200px)}'},
  {ad:'Yüksekte çalışma: sandalye değil merdiven',fx:[null,'kay','tik','tamam'],yuru:[false,false,false,false],
   etiket:['SANDALYEYE ÇIKMA!','DÜŞTÜ!','DOĞRU MERDİVEN','ÜÇ NOKTADAN TUTUN'],tip:['u','u','d','d'],
   adim:['Yüksek rafa uzanmak için sandalyeye çıkmak dengeyi bozar.','Sandalye kayar, kişi düşer. Düşmeler ağır yaralanmaya yol açar.','Doğrusu: işe uygun, sağlam bir merdiven kullanın.','Yüzünüz merdivene dönük, iki el ve bir ayakla tutunarak çıkın; ikinci kişi merdiveni tutsun.'],
   notlar:[[[200,100,'dengesiz','#b00020']],[[190,140,'ağır yaralanma riski','#b00020']],[[280,60,'sağlam merdiven','#1b7a3d']],[[230,60,'yardımcı tutsun','#1b7a3d']]],
   ozet:['Sandalye, koli ve palete çıkmayın','Sağlam merdiven kullanın','Üç noktadan tutunun, ikinci kişi tutsun'],
   svg:RAF+YER+'<rect x="305" y="40" width="85" height="160" fill="#b0bec5" stroke="#78909c" stroke-width="2"/><rect x="305" y="95" width="85" height="4" fill="#78909c"/><rect x="305" y="150" width="85" height="4" fill="#78909c"/><rect x="318" y="14" width="40" height="26" fill="#c69c6d" stroke="#6d4c41" stroke-width="2"/><g class="sand"><rect x="-18" y="-30" width="36" height="6" fill="#8d6e63"/><rect x="-16" y="-24" width="4" height="24" fill="#6d4c41"/><rect x="12" y="-24" width="4" height="24" fill="#6d4c41"/></g><g class="merd"><line x1="0" y1="0" x2="26" y2="-150" stroke="#ef6c00" stroke-width="5"/><line x1="26" y1="0" x2="52" y2="-150" stroke="#ef6c00" stroke-width="5"/><line x1="4" y1="-30" x2="30" y2="-30" stroke="#ffb74d" stroke-width="4"/><line x1="8" y1="-60" x2="34" y2="-60" stroke="#ffb74d" stroke-width="4"/><line x1="12" y1="-90" x2="38" y2="-90" stroke="#ffb74d" stroke-width="4"/><line x1="16" y1="-120" x2="42" y2="-120" stroke="#ffb74d" stroke-width="4"/></g><g class="ak">'+kisi('k1','#1f6fb2','bgye')+'</g><g class="ak2">'+kisi('k2','#6a1b9a','bgye')+'</g>',
   css:'.sand{transform:translate(200px,200px);transition:transform 1s}.merd{transform:translate(250px,200px);opacity:0;transition:opacity .6s}.ak{transform:translate(200px,170px);transition:transform 1.4s}.ak2{transform:translate(380px,200px);opacity:0;transition:transform 1s,opacity .5s}.s0 .ak{animation:sal .6s infinite alternate}@keyframes sal{from{transform:translate(196px,170px) rotate(-3deg)}to{transform:translate(204px,170px) rotate(3deg)}}.s1 .ak{transform:translate(170px,200px) rotate(-85deg)}.s1 .sand{transform:translate(215px,200px) rotate(60deg)}.s2 .sand,.s3 .sand{opacity:0}.s2 .merd,.s3 .merd{opacity:1}.s2 .ak{transform:translate(200px,200px)}.s3 .ak{transform:translate(274px,92px) scale(.8)}.s3 .ak2{opacity:1;transform:translate(240px,200px)}'},
  {ad:'Kimyasalları asla karıştırmayın',fx:['tik','alarm','hata','tamam'],yuru:[false,false,true,false],
   etiket:['İKİ TEMİZLİK ÜRÜNÜ','KARIŞTIRMA!','ZEHİRLİ GAZ','DOĞRUSU'],tip:['b','u','u','d'],
   adim:['İki ayrı temizlik ürünü var: bir tanesi çamaşır suyu, diğeri asitli.','Daha güçlü olsun diye ikisini aynı kovada karıştırmak çok tehlikelidir.','Karışım zehirli gaz çıkarabilir. Fark ederseniz hemen temiz havaya çıkın ve amirinize haber verin.','Doğrusu: tek ürün, etiketine göre, eldivenle ve havalandırarak kullanın.'],
   notlar:[[[150,95,'çamaşır suyu','#0b4f8a'],[210,95,'asitli ürün','#b00020']],[[235,110,'karıştırma','#b00020']],[[260,70,'zehirli gaz','#b00020']],[[240,110,'tek ürün, etiketi oku','#1b7a3d']]],
   ozet:['Temizlik ürünlerini karıştırmayın','Etiketi okuyun, eldiven takın','Havalandırın; gaz kokusunda dışarı çıkın'],
   svg:RAF+YER+'<rect x="110" y="130" width="140" height="8" fill="#8d6e63"/><rect x="118" y="138" width="6" height="62" fill="#6d4c41"/><rect x="236" y="138" width="6" height="62" fill="#6d4c41"/><g class="sise1"><rect x="-10" y="-34" width="20" height="34" rx="4" fill="#42a5f5"/><rect x="-5" y="-42" width="10" height="9" fill="#1565c0"/></g><g class="sise2"><rect x="-10" y="-34" width="20" height="34" rx="4" fill="#ef5350"/><rect x="-5" y="-42" width="10" height="9" fill="#b71c1c"/></g><g class="kova"><path d="M-22 -30 L22 -30 L16 0 L-16 0Z" fill="#78909c"/><ellipse cx="0" cy="-30" rx="22" ry="5" fill="#90a4ae"/></g><g class="gaz"><circle cx="0" cy="0" r="18" fill="#9ccc65" opacity=".7"/><circle cx="22" cy="-14" r="22" fill="#aed581" opacity=".7"/><circle cx="-18" cy="-22" r="16" fill="#8bc34a" opacity=".7"/><circle cx="6" cy="-38" r="20" fill="#9ccc65" opacity=".6"/></g><g class="pencere"><rect x="300" y="60" width="70" height="70" fill="#bbdefb" stroke="#555" stroke-width="3"/><line x1="335" y1="60" x2="335" y2="130" stroke="#555" stroke-width="2"/></g><g class="ak">'+kisi('k1','#2e7d32','')+'</g>',
   css:'.sise1{transform:translate(150px,130px);transition:transform 1s}.sise2{transform:translate(210px,130px);transition:transform 1s}.kova{transform:translate(290px,200px)}.gaz{transform:translate(280px,150px) scale(.1);opacity:0;transition:transform 1.8s,opacity .8s}.pencere{opacity:.25;transition:opacity .6s}.ak{transform:translate(70px,200px);transition:transform 1.8s linear}.s1 .sise1{transform:translate(260px,115px) rotate(60deg)}.s1 .sise2{transform:translate(310px,115px) rotate(-60deg)}.s1 .gaz,.s2 .gaz{opacity:1;transform:translate(285px,145px) scale(1.4)}.s2 .ak{transform:translate(10px,200px)}.s3 .gaz{opacity:0;transform:translate(285px,100px) scale(.2)}.s3 .sise2{opacity:0}.s3 .pencere{opacity:1}.s3 .p-eldiven{opacity:1!important}.s3 .sise1{transform:translate(150px,130px)}.s3 .ak{transform:translate(100px,200px)}'},
  {ad:'Elektrik: hasarlı kabloya dokunma',fx:['hata','alarm','tik','tamam'],yuru:[false,false,false,false],
   etiket:['HASARLI KABLO','ISLAK ELLE DOKUNMA!','DOKUNMA, KULLANMA','ARIZALI: BİLDİR'],tip:['u','u','d','d'],
   adim:['Kablonun kılıfı yırtılmış, tel görünüyor. Kıvılcım çıkabilir.','Islak elle ya da ıslak zeminde hasarlı kabloya dokunmak elektrik çarpmasına yol açar.','Doğrusu: dokunmayın, cihazı kullanmayın ve kendiniz onarmaya kalkmayın.','Cihazı "arızalı" diye işaretleyin ve amirinize ya da yetkili kişiye bildirin.'],
   notlar:[[[190,120,'yırtık kılıf','#b00020']],[[210,100,'ıslak zemin','#0b4f8a']],[[190,100,'dokunma','#1b7a3d']],[[290,100,'arızalı etiketi','#b58100']]],
   ozet:['Hasarlı kablo ve prizi kullanmayın','Islak elle elektriğe dokunmayın','Arızayı hemen bildirin; kendiniz onarmayın'],
   svg:RAF+YER+'<ellipse class="su" cx="200" cy="205" rx="70" ry="6" fill="#64b5f6" opacity="0"/><rect x="330" y="150" width="30" height="40" rx="4" fill="#eceff1" stroke="#607d8b" stroke-width="2"/><circle cx="341" cy="165" r="2" fill="#333"/><circle cx="349" cy="165" r="2" fill="#333"/><path d="M330 175 Q250 200 200 195 Q170 192 120 198" stroke="#37474f" stroke-width="5" fill="none"/><path class="yirtik" d="M190 194 L210 196" stroke="#ff7043" stroke-width="7"/><g class="kivilcim"><text x="200" y="185" font-size="24" text-anchor="middle">⚡</text></g><g class="cihaz"><rect x="85" y="165" width="40" height="35" rx="4" fill="#90a4ae" stroke="#455a64" stroke-width="2"/></g><g class="etiketA"><rect x="-26" y="-14" width="52" height="22" rx="3" fill="#ffd600" stroke="#222" stroke-width="2"/><text x="0" y="1" text-anchor="middle" font-size="9" font-weight="bold">ARIZALI</text></g><g class="ak">'+kisi('k1','#1f6fb2','')+'</g>',
   css:'.ak{transform:translate(260px,200px);transition:transform 1.2s}.kivilcim{opacity:0}.s0 .kivilcim{opacity:1;animation:kv .3s infinite alternate}@keyframes kv{from{opacity:1}to{opacity:.2}}.s1 .su{opacity:.85}.s1 .ak{transform:translate(215px,200px);animation:cark .15s infinite alternate}@keyframes cark{from{transform:translate(213px,200px) rotate(-6deg)}to{transform:translate(217px,200px) rotate(6deg)}}.s1 .kivilcim{opacity:1}.s2 .ak,.s3 .ak{transform:translate(290px,200px)}.s3 .kivilcim{opacity:0}.etiketA{transform:translate(180px,170px);opacity:0;transition:opacity .6s}.s3 .etiketA{opacity:1}.etiketA{transform:translate(150px,172px)}'},
  {ad:'Transpalet: binme, bak, park et',fx:['hata','tik','alarm','tamam'],yuru:[false,true,false,false],
   etiket:['ÜSTÜNE BİNME!','ÇEK, İTME','ETRAFA BAK','GEÇİŞ YOLUNU KAPATMA'],tip:['u','d','d','d'],
   adim:['Transpalete binmek ya da üstünde ayakta gitmek yasaktır; düşme ve devrilme riski vardır.','Doğrusu: yanında yürüyerek, kontrol edebileceğiniz hızda çekin.','Kör noktada ve geçişlerde durun, etrafa bakın, yaya gelirse yol verin.','İşiniz bitince transpaleti geçiş yolunu ve acil çıkışı kapatmadan, belirlenen yere park edin.'],
   notlar:[[[190,110,'binme','#b00020']],[[230,110,'yanında yürü','#1b7a3d']],[[150,110,'yaya geçiyor','#b58100']],[[330,110,'park yeri','#1b7a3d']]],
   ozet:['Transpalete binmeyin','Etrafa bakın, yayaya yol verin','Geçiş yolunu kapatmadan park edin'],
   svg:RAF+YER+'<rect x="318" y="170" width="70" height="30" fill="none" stroke="#fbc02d" stroke-width="3" stroke-dasharray="8 5"/><g class="palet"><rect x="-34" y="-12" width="68" height="12" fill="#a1887f" stroke="#5d4037" stroke-width="2"/><rect x="-28" y="-44" width="56" height="32" fill="#c69c6d" stroke="#6d4c41" stroke-width="2"/><circle cx="-24" cy="2" r="3" fill="#333"/><circle cx="24" cy="2" r="3" fill="#333"/></g><g class="ak">'+kisi('k1','#1f6fb2','bgye')+'</g><g class="yaya">'+kisi('k2','#e65100','')+'</g>',
   css:'.palet{transform:translate(160px,200px);transition:transform 1.8s linear}.ak{transform:translate(160px,156px);transition:transform 1.8s linear}.yaya{transform:translate(20px,200px);opacity:0;transition:transform 2.2s linear,opacity .4s}.s1 .palet{transform:translate(290px,200px)}.s1 .ak{transform:translate(240px,200px)}.s2 .palet{transform:translate(290px,200px)}.s2 .ak{transform:translate(240px,200px)}.s2 .yaya{opacity:1;transform:translate(150px,200px)}.s3 .palet{transform:translate(353px,200px)}.s3 .ak{transform:translate(300px,200px)}.s3 .yaya{opacity:0}'},
  {ad:'Islak zeminde kayma',etiket:['DİKKAT: ISLAK ZEMİN','KAYDI!','HEMEN SİL','LEVHA KOY'],tip:['u','u','d','d'],notlar:[[[200,172,'ıslak zemin','#0b4f8a']],[[215,150,'yaralanma riski','#b00020']],[[190,150,'silin','#1b7a3d']],[[300,140,'kaygan zemin levhası','#b58100']]],ozet:['Islak zemini hemen silin','Silemiyorsanız levha koyun','Amirinize bildirin'],fx:[null,'kay','sur','tamam'],yuru:[true,false,true,false],renk:'#0b4f8a',adim:[
    'Zemin ıslak ve uyarı yok. Fark edilmezse kayma olur.',
    'Kayan kişi düşer; kalça, bel ve el bileği yaralanabilir.',
    'Doğrusu: dökülen sıvıyı hemen silin.',
    'Hemen silemiyorsanız "kaygan zemin" levhası koyun ve amirinize haber verin.'],
   svg:RAF+YER+'<ellipse class="su" cx="200" cy="205" rx="60" ry="7" fill="#64b5f6" opacity=".8"/>'+
    '<g class="kisiA">'+kisi('k1')+'</g>'+
    '<g class="paspas"><line x1="0" y1="-30" x2="40" y2="2" stroke="#8d6e63" stroke-width="4"/><rect x="34" y="-4" width="26" height="8" fill="#9e9e9e"/></g>'+
    '<g class="levha"><polygon points="0,-58 26,-12 -26,-12" fill="#ffd600" stroke="#222" stroke-width="3"/><text x="0" y="-22" text-anchor="middle" font-size="22" font-weight="bold">!</text><line x1="0" y1="-12" x2="0" y2="0" stroke="#222" stroke-width="3"/></g>'+
    '<text class="isaret" x="200" y="60" text-anchor="middle" font-size="46">⚠️</text>',
   css:'.kisiA{transform:translate(40px,200px);transition:transform 1.8s linear}.s0 .kisiA{transform:translate(150px,200px)}.s1 .kisiA{transform:translate(215px,200px) rotate(-85deg)}.s2 .kisiA,.s3 .kisiA{transform:translate(90px,200px)}.paspas{transform:translate(110px,200px);opacity:0;transition:opacity .6s}.s2 .paspas{opacity:1;animation:sil 1s ease-in-out 3 alternate}@keyframes sil{from{transform:translate(110px,200px)}to{transform:translate(160px,200px)}}.su{transition:opacity 1s}.s2 .su,.s3 .su{opacity:0}.levha{transform:translate(300px,200px);opacity:0;transition:opacity .6s}.s3 .levha{opacity:1}.isaret{opacity:0;transition:opacity .4s}.s0 .isaret,.s1 .isaret{opacity:1}.s2 .isaret,.s3 .isaret{opacity:0}'},
  {ad:'Yangın söndürücü: çek, nişan al, sık, süpür',etiket:['112 + ALARM','1. ÇEK','2. NİŞAN AL','3-4. SIK + SÜPÜR'],tip:['u','d','d','d'],notlar:[[[330,100,'küçük yangın','#b00020'],[75,105,'çıkış arkanda','#0b4f8a']],[[215,150,'emniyet pimi','#b58100']],[[330,100,'alevin KÖKÜNE','#b00020']],[[300,140,'yandan yana','#1b7a3d']]],ozet:['Önce alarm ve 112','Çek, nişan al, sık, süpür','Yangın büyürse tahliye olun'],fx:['alarm','pim','tik','fis'],yuru:[false,false,true,false],renk:'#b00020',adim:[
    'Önce alarm verin ve 112\'yi arayın. Yangın küçükse ve çıkışınız arkanızdaysa müdahale edebilirsiniz.',
    '1. Çekin: söndürücünün emniyet pimini çekin.',
    '2. Nişan alın: hortumu alevin üstüne değil köküne doğrultun.',
    '3-4. Sıkın ve süpürün: kolu sıkıp yandan yana süpürün. Yangın büyürse bırakıp tahliye olun.'],
   svg:RAF+YER+'<g class="alev"><path d="M0 0 C-30 -10 -25 -50 0 -80 C25 -50 30 -10 0 0Z" fill="#ff7043"/><path d="M0 0 C-14 -6 -12 -28 0 -44 C12 -28 14 -6 0 0Z" fill="#ffd54f"/></g>'+
    '<g class="kisiB">'+kisi('k1')+'</g>'+
    '<g class="sondurucu"><rect x="-9" y="-30" width="18" height="30" rx="5" fill="#d32f2f"/><rect x="-5" y="-38" width="10" height="9" fill="#555"/><circle class="pim" cx="9" cy="-36" r="4" fill="none" stroke="#fbc02d" stroke-width="2.5"/></g>'+
    '<g class="kopuk"><circle cx="0" cy="0" r="6" fill="#e3f2fd"/><circle cx="14" cy="-8" r="8" fill="#e3f2fd"/><circle cx="30" cy="-2" r="7" fill="#e3f2fd"/><circle cx="48" cy="-6" r="9" fill="#e3f2fd"/></g>',
   css:'.alev{transform:translate(330px,200px) scale(1);transform-origin:0 0;transition:transform 2s}.alev{animation:titre .5s infinite alternate}@keyframes titre{from{opacity:.85}to{opacity:1}}.s3 .alev{transform:translate(330px,200px) scale(.05)}.kisiB{transform:translate(120px,200px)}.s2 .kisiB,.s3 .kisiB{transform:translate(170px,200px);transition:transform 1.2s}.sondurucu{transform:translate(150px,200px);transition:transform 1s}.s2 .sondurucu,.s3 .sondurucu{transform:translate(206px,170px) rotate(-30deg)}.pim{transition:transform .8s,opacity .8s}.s1 .pim,.s2 .pim,.s3 .pim{transform:translate(18px,-14px);opacity:0}.kopuk{opacity:0;transform:translate(232px,150px)}.s3 .kopuk{opacity:1;animation:yay 1.6s ease-in-out infinite alternate}@keyframes yay{from{transform:translate(232px,150px)}to{transform:translate(232px,172px)}}'},
  {ad:'Deprem: çök, kapan, tutun',etiket:['SARSINTI!','ÇÖK','KAPAN + TUTUN','TAHLİYE'],tip:['u','d','d','d'],notlar:[[[90,140,'camdan uzak dur','#b00020']],[[200,120,'çök','#b58100']],[[200,120,'baş ve boynu koru','#1b7a3d']],[[290,120,'asansör YOK','#b00020']]],ozet:['Çök, kapan, tutun','Asansör kullanmayın','Toplanma alanında yoklama'],fx:['sars','sars','sars','tamam'],yuru:[false,false,false,true],renk:'#b58100',adim:[
    'Çalışırken sarsıntı başlar.',
    'ÇÖK: hemen yere çömelin. Cam, raf ve vitrinden uzak durun.',
    'KAPAN ve TUTUN: başınızı ve boynunuzu koruyun, sağlam masanın altında tutunun.',
    'Sarsıntı bitince elektrik ve gazı kapatın, asansör kullanmadan acil çıkışa gidin.'],
   svg:YER+'<g class="bina"><rect x="20" y="40" width="360" height="160" fill="#eceff1" stroke="#90a4ae" stroke-width="3"/><rect x="40" y="60" width="50" height="60" fill="#bbdefb" stroke="#555"/><rect x="310" y="60" width="50" height="60" fill="#bbdefb" stroke="#555"/><rect x="150" y="150" width="100" height="10" fill="#8d6e63"/><rect x="156" y="160" width="8" height="40" fill="#8d6e63"/><rect x="236" y="160" width="8" height="40" fill="#8d6e63"/><rect x="330" y="150" width="40" height="50" fill="#a5d6a7" stroke="#2e7d32" stroke-width="2"/><text x="350" y="146" text-anchor="middle" font-size="11" fill="#2e7d32" font-weight="bold">ÇIKIŞ</text></g>'+
    '<g class="kisiC">'+kisi('k1')+'</g>',
   css:'.bina{transform-origin:200px 200px}.s0 .bina,.s1 .bina,.s2 .bina{animation:salla .25s infinite alternate}@keyframes salla{from{transform:translateX(-4px)}to{transform:translateX(4px)}}.kisiC{transform:translate(120px,200px);transition:transform 1.4s,opacity .4s}.s1 .kisiC{transform:translate(200px,200px) scale(1,.7)}.s2 .kisiC{transform:translate(200px,200px) scale(1,.55)}.s3 .kisiC{transform:translate(350px,200px)}'},
  {ad:'Doğru kaldırma: bel yerine bacak',etiket:['YANLIŞ: BEL','DOĞRU: DİZ','YÜKÜ YAKIN TUT','YARDIM İSTE'],tip:['u','d','d','b'],notlar:[[[205,125,'bel zorlanır','#b00020']],[[215,115,'sırt dik','#1b7a3d']],[[260,135,'vücuda yakın','#1b7a3d']],[[200,125,'ağırsa yardım / el arabası','#0b4f8a']]],ozet:['Dizden bükülün, sırt dik','Yükü vücuda yakın tutun','Ağırsa yardım isteyin'],fx:['hata','tamam','tik','tamam'],yuru:[false,false,false,false],renk:'#1b7a3d',adim:[
    'Yanlış: dizler dik, bel öne eğik. Bel ve omurga zorlanır.',
    'Doğru: yüke yaklaşın, dizlerinizden bükülün, sırtınız dik kalsın.',
    'Yükü vücuda yakın tutun ve bacaklarınızla kalkın.',
    'Çok ağır veya hacimliyse yardım isteyin ya da el arabası kullanın.'],
   svg:YER+'<rect class="kutu" x="-22" y="-34" width="44" height="34" fill="#c69c6d" stroke="#6d4c41" stroke-width="2"/>'+
    '<g class="kisiD">'+kisi('k1')+'</g><text class="ok" x="200" y="60" text-anchor="middle" font-size="56">❌</text><text class="tamam" x="200" y="60" text-anchor="middle" font-size="56">✅</text>',
   css:'.kutu{transform:translate(250px,200px);transition:transform 1.4s}.kisiD{transform:translate(200px,200px);transform-origin:0 0;transition:transform 1.2s}.kisiD .govde{transition:all 1s}.s0 .kisiD{transform:translate(205px,200px) rotate(0)}.s0 .kisiD .govde{transform:rotate(40deg);transform-origin:0px -22px}.s0 .kisiD .basG{transform:translate(24px,-50px)}.s1 .kisiD{transform:translate(215px,200px) scale(1,.75)}.s2 .kisiD,.s3 .kisiD{transform:translate(215px,200px)}.s2 .kutu,.s3 .kutu{transform:translate(236px,170px)}.s3 .kutu{transform:translate(236px,170px)}.ok,.tamam{opacity:0;transition:opacity .4s}.s0 .ok{opacity:1}.s1 .tamam,.s2 .tamam,.s3 .tamam{opacity:1}'},
  {ad:'Acil çıkış yolu açık kalmalı',etiket:['ÇIKIŞ KAPALI!','ALARM!','YOLU AÇ','ÇIKIŞ AÇIK'],tip:['u','u','d','d'],notlar:[[[285,100,'koli engeli','#b00020']],[[180,100,'çıkamıyor','#b00020']],[[200,125,'her zaman boş','#1b7a3d']],[[200,125,'toplanma alanına','#1b7a3d']]],ozet:['Çıkış yolu her zaman boş','Koli ve palet koymayın','Alarmda sakin ve hızlı çıkın'],fx:[null,'alarm','sur','tamam'],yuru:[false,true,false,true],renk:'#0b4f8a',adim:[
    'Acil çıkış önüne koli ve palet konmuş. Alarmda çıkış kapanır.',
    'Alarm çalar; çıkış yolu kapalı olduğu için kişiler çıkamaz.',
    'Doğrusu: kolileri hemen kaldırın; çıkış yolu her zaman boş kalmalı.',
    'Yol açık: herkes toplanma alanına güvenle gider.'],
   svg:YER+'<g class="kapi"><rect x="330" y="120" width="50" height="80" fill="#a5d6a7" stroke="#2e7d32" stroke-width="3"/><text x="355" y="112" text-anchor="middle" font-size="12" font-weight="bold" fill="#2e7d32">ACİL ÇIKIŞ</text></g>'+
    '<g class="kolilerG"><rect x="300" y="166" width="34" height="34" fill="#c69c6d" stroke="#6d4c41" stroke-width="2"/><rect x="296" y="132" width="38" height="34" fill="#d7b384" stroke="#6d4c41" stroke-width="2"/><rect x="262" y="166" width="38" height="34" fill="#c69c6d" stroke="#6d4c41" stroke-width="2"/></g>'+
    '<g class="kisiE">'+kisi('k1')+'</g><text class="alarm" x="120" y="60" font-size="40">🔔</text>',
   css:'.kisiE{transform:translate(100px,200px);transition:transform 2s linear}.s1 .kisiE{transform:translate(240px,200px)}.s2 .kisiE{transform:translate(240px,200px)}.s3 .kisiE{transform:translate(360px,200px);transition:transform 1.6s linear}.kolilerG{transition:transform 1.2s,opacity 1.2s}.s2 .kolilerG,.s3 .kolilerG{transform:translate(-200px,0);opacity:0}.alarm{opacity:0}.s1 .alarm{opacity:1;animation:calar .3s infinite alternate}@keyframes calar{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}.s0 .kisiE{transform:translate(100px,200px)}'},
  {ad:'El yıkama: 20 saniye, 4 adım',etiket:['ISLAT + SABUNLA','AVUÇ + EL SIRTI','PARMAK ARASI + TIRNAK','DURULA + KURULA'],tip:['d','d','d','d'],notlar:[[[200,120,'sabun','#0b4f8a']],[[200,120,'avuç ve el sırtı','#1b7a3d']],[[200,118,'en az 20 saniye','#b58100']],[[330,120,'kâğıt havlu','#1b7a3d']]],ozet:['Sabunla en az 20 saniye ovun','Parmak arası ve tırnak uçlarını unutmayın','Kâğıt havluyla kurulayın'],fx:['fis','tik','tik','tamam'],yuru:[false,false,false,false],renk:'#0b4f8a',adim:[
    'Elleri ıslatın ve sabun alın. Sıcak ya da ılık su yeter; önemli olan sabundur.',
    'Avuç içlerini ve el sırtlarını sabunla birlikte ovun.',
    'Parmak aralarını, başparmakları ve tırnak uçlarını ovun. Toplam süre en az 20 saniye olsun.',
    'İyice durulayın, kâğıt havluyla kurulayın. Musluğu kapatırken havluyu kullanın.'],
   svg:'<rect x="0" y="200" width="400" height="40" fill="#cfd8dc"/><rect x="120" y="170" width="160" height="40" rx="12" fill="#eceff1" stroke="#90a4ae" stroke-width="3"/><path d="M200 70 L200 96 Q200 108 212 108 L226 108" fill="none" stroke="#78909c" stroke-width="8" stroke-linecap="round"/><rect x="188" y="56" width="24" height="14" rx="3" fill="#78909c"/>'+
    '<g class="su"><circle cx="226" cy="122" r="3" fill="#64b5f6"/><circle cx="226" cy="136" r="3" fill="#64b5f6"/><circle cx="226" cy="150" r="3" fill="#64b5f6"/></g>'+
    '<g class="sabun"><rect x="296" y="150" width="30" height="40" rx="6" fill="#80cbc4" stroke="#00796b" stroke-width="2"/><rect x="306" y="140" width="10" height="12" fill="#00796b"/></g>'+
    '<g class="havlu"><rect x="326" y="96" width="46" height="62" rx="4" fill="#fff" stroke="#90a4ae" stroke-width="2"/><line x1="334" y1="112" x2="364" y2="112" stroke="#cfd8dc" stroke-width="2"/><line x1="334" y1="124" x2="364" y2="124" stroke="#cfd8dc" stroke-width="2"/></g>'+
    '<g class="el1"><rect x="-26" y="-13" width="52" height="26" rx="12" fill="#f2c9a0" stroke="#a1743c" stroke-width="2"/><line x1="8" y1="-13" x2="8" y2="13" stroke="#a1743c" stroke-width="1.5"/><line x1="16" y1="-13" x2="16" y2="13" stroke="#a1743c" stroke-width="1.5"/></g>'+
    '<g class="el2"><rect x="-26" y="-13" width="52" height="26" rx="12" fill="#f2c9a0" stroke="#a1743c" stroke-width="2"/><line x1="-8" y1="-13" x2="-8" y2="13" stroke="#a1743c" stroke-width="1.5"/><line x1="-16" y1="-13" x2="-16" y2="13" stroke="#a1743c" stroke-width="1.5"/></g>'+
    '<g class="kopukE"><circle cx="186" cy="150" r="7" fill="#fff" stroke="#b3e5fc"/><circle cx="204" cy="144" r="9" fill="#fff" stroke="#b3e5fc"/><circle cx="222" cy="152" r="7" fill="#fff" stroke="#b3e5fc"/><circle cx="196" cy="162" r="6" fill="#fff" stroke="#b3e5fc"/></g>'+
    '<text class="sn" x="200" y="40" text-anchor="middle" font-size="26" font-weight="bold" fill="#b58100">20 sn</text>',
   css:'.el1{transform:translate(180px,160px);transition:transform .8s}.el2{transform:translate(222px,160px);transition:transform .8s}.su{opacity:0}.s0 .su,.s3 .su{opacity:1;animation:damla .5s linear infinite}@keyframes damla{from{transform:translateY(-6px)}to{transform:translateY(10px)}}.kopukE{opacity:0;transition:opacity .6s}.s1 .kopukE,.s2 .kopukE{opacity:1}.s1 .el1{animation:ov1 .5s ease-in-out infinite alternate}@keyframes ov1{from{transform:translate(188px,162px)}to{transform:translate(208px,162px)}}.s1 .el2{transform:translate(206px,160px)}.s2 .el1{transform:translate(196px,150px) rotate(-30deg);animation:ov2 .5s ease-in-out infinite alternate}@keyframes ov2{from{transform:translate(196px,150px) rotate(-34deg)}to{transform:translate(196px,150px) rotate(-22deg)}}.s2 .el2{transform:translate(206px,150px) rotate(30deg)}.s3 .el1{transform:translate(188px,146px)}.s3 .el2{transform:translate(214px,146px)}.sn{opacity:0}.s2 .sn{opacity:1}.havlu{opacity:.35;transition:opacity .6s}.s3 .havlu{opacity:1}.sabun{opacity:1}'},
  {ad:'Forklift: yaya yolu, düşük yük, dur ve bak',etiket:['YAYA YOLU AYRI','YÜK ALÇAKTA','YAYA VARSA DUR','ÇATALLAR YERE'],tip:['d','d','u','d'],notlar:[[[70,112,'yaya yolu','#1b7a3d']],[[235,100,'görüşü kapatma','#b58100']],[[150,110,'yaya geçiyor','#b00020']],[[330,95,'park yeri','#1b7a3d']]],ozet:['Yalnız eğitimli ve yetkili kişi kullanır','Yük yere yakın, görüş açık','Yaya varsa durun, çatalları indirerek park edin'],fx:['tik','tik','alarm','tamam'],yuru:[false,false,true,false],renk:'#b58100',adim:[
    'Forklifti yalnızca eğitimli ve yetkili operatör kullanır. Yaya yolu ile araç yolu ayrıdır.',
    'Yükü yere yakın taşıyın, çatalları yükseğe kaldırarak sürmeyin. Yük görüşünüzü kapatıyorsa geri geri gidin.',
    'Yaya görürseniz durun, korna çalın, göz temasıyla geçmesini bekleyin.',
    'İşiniz bitince çatalları yere indirin, kontağı kapatın ve belirlenen yere park edin.'],
   svg:YER+'<rect x="10" y="200" width="150" height="6" fill="#43a047"/><rect x="290" y="198" width="100" height="4" fill="#fbc02d"/>'+
    '<g class="fk"><circle cx="-18" cy="-8" r="9" fill="#333"/><circle cx="14" cy="-8" r="9" fill="#333"/><rect x="-32" y="-36" width="60" height="24" rx="5" fill="#f9a825" stroke="#a66f00" stroke-width="2"/><rect x="-26" y="-68" width="36" height="32" fill="none" stroke="#555" stroke-width="3"/><g transform="translate(-8,-30) scale(.6)">'+kisi('k1','#1f6fb2','bgy')+'</g><rect x="30" y="-76" width="6" height="76" fill="#555"/><g class="catal"><rect x="36" y="-6" width="40" height="5" fill="#555"/><rect x="40" y="-38" width="32" height="32" fill="#c69c6d" stroke="#6d4c41" stroke-width="2"/></g></g>'+
    '<g class="yaya">'+kisi('k2','#e65100','y')+'</g>',
   css:'.fk{transform:translate(305px,200px);transition:transform 1.8s linear}.s1 .fk{transform:translate(235px,200px)}.s2 .fk{transform:translate(235px,200px)}.s3 .fk{transform:translate(315px,200px)}.catal{transform:translateY(-10px);transition:transform 1s}.s3 .catal{transform:translateY(0)}.yaya{transform:translate(60px,200px);transition:transform 2.2s linear}.s2 .yaya{transform:translate(170px,200px)}.s3 .yaya{transform:translate(60px,200px);transition:transform .1s}'},
  {ad:'Yangında duman: eğil, kapıyı kontrol et, çık',etiket:['DUMAN YUKARI BİRİKİR','ALÇAK GİT','SICAK KAPIYI AÇMA','ÇIK, GERİ DÖNME'],tip:['u','d','u','d'],notlar:[[[200,40,'duman tavanda','#b00020']],[[150,120,'ağız ve burnu kapat','#1b7a3d']],[[290,110,'kapı sıcak','#b00020']],[[300,150,'toplanma alanı','#1b7a3d']]],ozet:['Dumanda alçalın, ağız ve burnu kapatın','Sıcak kapıyı açmayın','Asansör yok, geri dönmeyin, 112'],fx:['alarm','tik','hata','tamam'],yuru:[false,true,false,true],renk:'#b00020',adim:[
    'Yangında duman yukarıda toplanır. Alarm çalınca dumana karşı durmayın.',
    'Duman varsa eğilin ve alçak gidin; mümkünse ağız ve burnunuzu ıslak bezle kapatın.',
    'Kapıya elinizin tersiyle dokunun. Sıcaksa açmayın; başka çıkış arayın ve yardım isteyin.',
    'Çıkışa gidin, asansör kullanmayın, binaya geri dönmeyin. Güvenli yerden 112\'yi arayın.'],
   svg:YER+'<rect class="dum" x="0" y="0" width="400" height="90" fill="#455a64"/><g class="kapiS"><rect x="310" y="120" width="56" height="80" fill="#a1887f" stroke="#5d4037" stroke-width="3"/><circle cx="322" cy="162" r="4" fill="#fbc02d"/><ellipse class="isi" cx="338" cy="160" rx="24" ry="40" fill="#ff7043" opacity="0"/></g>'+
    '<g class="cikisA"><rect x="352" y="122" width="40" height="78" fill="#a5d6a7" stroke="#2e7d32" stroke-width="3"/><text x="372" y="114" text-anchor="middle" font-size="11" font-weight="bold" fill="#2e7d32">ÇIKIŞ</text></g>'+
    '<g class="kisiD"><g class="eg">'+kisi('k1','#1f6fb2','y')+'</g></g>',
   css:'.dum{opacity:.15;transition:opacity 1.2s,height 1.2s}.s0 .dum,.s1 .dum,.s2 .dum{opacity:.8}.s1 .dum,.s2 .dum{height:110px}.kapiS{transform:translate(0,0)}.cikisA{opacity:0}.s3 .cikisA{opacity:1}.s3 .kapiS{opacity:0}.s2 .isi{opacity:.7;animation:isit .5s infinite alternate}@keyframes isit{from{opacity:.4}to{opacity:.8}}.kisiD{transform:translate(70px,200px);transition:transform 2.2s linear}.s1 .kisiD{transform:translate(180px,200px)}.s2 .kisiD{transform:translate(250px,200px)}.s3 .kisiD{transform:translate(350px,200px)}.eg{transform-origin:0 0;transition:transform .8s}.s1 .eg,.s2 .eg{transform:translateY(14px) scaleY(.7)}'},
  {ad:'Zor müşteri: sakin kal, sınır koy, bildir',etiket:['MÜŞTERİ SİNİRLİ','SAKİN KAL','TEHDİT VARSA UZAKLAŞ','AMİRE VE GÜVENLİĞE BİLDİR'],tip:['u','d','u','d'],notlar:[[],[],[],[]],ozet:['Sakin kalın, tartışmayın','Tehdit varsa uzaklaşın','Amirinize ve güvenliğe bildirin'],fx:['hata','tik','alarm','tamam'],yuru:[false,false,true,true],renk:'#b58100',adim:[
    'Müşteri sinirlenir ve sesini yükseltir.',
    'Sakin kalın, sesinizi yükseltmeyin, dinleyin ve "Sizi anlıyorum, yardımcı olayım" deyin.',
    'Tehdit veya hakaret başlarsa tartışmayın, güvenli mesafeye uzaklaşın.',
    'Amirinize ve güvenliğe haber verin. Olayı kısaca yazılı bildirin.'],
   svg:YER+'<g><rect x="175" y="168" width="70" height="32" fill="#8d6e63" stroke="#5d4037" stroke-width="2"/><rect x="170" y="162" width="80" height="8" fill="#a1887f" stroke="#5d4037" stroke-width="2"/></g>'+
    '<g class="mus">'+kisi('k2','#8e24aa','')+'</g><g class="kas">'+kisi('k1','#1f6fb2','y')+'</g><g class="guv">'+kisi('k3','#00796b','bgy')+'</g>'+
    '<text class="kiz" x="108" y="112" font-size="26">💢</text>'+
    '<g class="b0"><rect x="20" y="78" width="130" height="26" rx="8" fill="#ffebee" stroke="#b00020"/><text x="85" y="95" text-anchor="middle" font-size="12" fill="#b00020">Bu kabul edilemez!</text></g>'+
    '<g class="b1"><rect x="205" y="78" width="185" height="26" rx="8" fill="#e8f5e9" stroke="#2e7d32"/><text x="297" y="95" text-anchor="middle" font-size="11" fill="#2e7d32">Sizi anlıyorum, yardımcı olayım</text></g>'+
    '<g class="b2"><rect x="20" y="78" width="130" height="26" rx="8" fill="#ffebee" stroke="#b00020"/><text x="85" y="95" text-anchor="middle" font-size="12" fill="#b00020">Sana göstereceğim!</text></g>'+
    '<g class="b3"><rect x="195" y="78" width="195" height="26" rx="8" fill="#e8f5e9" stroke="#2e7d32"/><text x="292" y="95" text-anchor="middle" font-size="11" fill="#2e7d32">Amirimi ve güvenliği çağırıyorum</text></g>',
   css:'.mus{transform:translate(120px,200px);transition:transform 1.4s linear}.kas{transform:translate(310px,200px);transition:transform 1.4s linear}.guv{transform:translate(20px,200px);opacity:0;transition:opacity .5s,transform 1.8s linear}.b0,.b1,.b2,.b3,.kiz{opacity:0;transition:opacity .4s}.s0 .b0,.s0 .kiz,.s1 .b1,.s2 .b2,.s2 .kiz,.s3 .b3{opacity:1}.s2 .mus{transform:translate(150px,200px)}.s2 .kas{transform:translate(350px,200px)}.s3 .mus{transform:translate(110px,200px)}.s3 .kas{transform:translate(330px,200px)}.s3 .guv{opacity:1;transform:translate(70px,200px)}'},
  {ad:'Teneffüste merdiven: yürü, sağdan, itme yok',etiket:['KOŞMA VE İTME YOK','YÜRÜ, SAĞDAN, TEK SIRA','ISLAK ZEMİN: DİKKAT','BOZUĞU BİLDİR'],tip:['u','d','u','d'],notlar:[[],[],[],[]],ozet:['Merdivende koşmayın, itmeyin','Sağdan ve tek sıra yürüyün','Islak zemin veya bozuk basamağı bildirin'],fx:['hata','tik','alarm','tamam'],yuru:[false,true,false,true],renk:'#1f6fb2',adim:[
    'Teneffüste merdivende koşmak ve itişmek düşmeye ve çarpışmaya yol açar.',
    'Doğrusu: yavaş yürüyün, sağdan ve tek sıra ilerleyin, korkuluğu kullanın.',
    'Islak zemin kaygandır. Uyarı levhası konur ve temizlenir.',
    'Bozuk basamak veya gevşek korkuluk görürseniz nöbetçi öğretmene ve idareye bildirin.'],
   svg:YER+'<polygon points="100,200 340,200 340,90 300,90 300,110 260,110 260,130 220,130 220,150 180,150 180,170 140,170 140,190 100,190" fill="#cfd8dc" stroke="#78909c" stroke-width="2"/><line x1="100" y1="170" x2="300" y2="70" stroke="#8d6e63" stroke-width="4"/>'+
    '<g class="o1">'+kisi('k1','#1f6fb2','')+'</g><g class="o2">'+kisi('k2','#e65100','')+'</g><g class="ogr">'+kisi('k3','#00796b','y')+'</g>'+
    '<text class="car" x="215" y="100" font-size="30">💥</text><text class="isl" x="105" y="168" font-size="26">🚧</text>'+
    '<g class="b0"><rect x="20" y="62" width="140" height="26" rx="8" fill="#ffebee" stroke="#b00020"/><text x="90" y="79" text-anchor="middle" font-size="12" fill="#b00020">Koşma, itme!</text></g>'+
    '<g class="b1"><rect x="20" y="62" width="190" height="26" rx="8" fill="#e8f5e9" stroke="#2e7d32"/><text x="115" y="79" text-anchor="middle" font-size="12" fill="#2e7d32">Yavaş, sağdan, tek sıra</text></g>'+
    '<g class="b2"><rect x="20" y="62" width="150" height="26" rx="8" fill="#fff8e1" stroke="#b58100"/><text x="95" y="79" text-anchor="middle" font-size="12" fill="#b58100">Islak zemin!</text></g>'+
    '<g class="b3"><rect x="20" y="62" width="250" height="26" rx="8" fill="#e8f5e9" stroke="#2e7d32"/><text x="145" y="79" text-anchor="middle" font-size="12" fill="#2e7d32">Bozuk basamağı idareye bildiriyorum</text></g>',
   css:'.o1{transform:translate(200px,150px);transition:transform 1.4s linear}.o2{transform:translate(240px,130px);transition:transform 1.4s linear}.ogr{transform:translate(60px,200px);transition:transform 1.4s linear}.b0,.b1,.b2,.b3,.car,.isl{opacity:0;transition:opacity .4s}.s0 .b0,.s0 .car,.s1 .b1,.s2 .b2,.s2 .isl,.s3 .b3{opacity:1}.s1 .o1{transform:translate(160px,170px)}.s1 .o2{transform:translate(200px,150px)}.s2 .o1{transform:translate(120px,190px)}.s2 .o2{transform:translate(120px,190px);opacity:0}.s3 .o1{transform:translate(220px,130px)}.s3 .o2{transform:translate(260px,110px)}.s3 .ogr{transform:translate(90px,200px)}'},
  {ad:'Okul servisi: kemer, dur, araç gidince geç',etiket:['ARAÇ ÖNÜNDEN GEÇME','OTUR VE KEMERİ TAK','ARAÇ DURUNCA İN','ARAÇ GİDİNCE GEÇ'],tip:['u','d','d','d'],notlar:[[],[],[],[]],ozet:['Servisin önünden veya arkasından geçmeyin','Kemerinizi takın, oturun','Araç gidince, rehberle karşıya geçin'],fx:['hata','tik','tik','tamam'],yuru:[true,false,true,true],renk:'#e6a100',adim:[
    'Servisin önünden veya arkasından yola atlamak çok tehlikelidir; sürücü sizi göremez.',
    'Doğrusu: servise binince oturun ve emniyet kemerinizi takın.',
    'Araç tamamen durunca inin, rehber personelin yanında kaldırımda bekleyin.',
    'Servis uzaklaşınca rehberle birlikte, yaya geçidinden karşıya geçin.'],
   svg:YER+'<rect x="20" y="206" width="360" height="4" fill="#b0bec5"/><g class="bus"><rect x="20" y="118" width="190" height="72" rx="10" fill="#fdd835" stroke="#8d6e00" stroke-width="3"/><rect x="34" y="128" width="30" height="26" fill="#e3f2fd" stroke="#8d6e00"/><rect x="74" y="128" width="30" height="26" fill="#e3f2fd" stroke="#8d6e00"/><rect x="114" y="128" width="30" height="26" fill="#e3f2fd" stroke="#8d6e00"/><rect x="154" y="128" width="40" height="40" fill="#e3f2fd" stroke="#8d6e00"/><circle cx="60" cy="192" r="14" fill="#37474f"/><circle cx="165" cy="192" r="14" fill="#37474f"/><text x="115" y="176" text-anchor="middle" font-size="11" fill="#5d4037">OKUL SERVİSİ</text></g>'+
    '<g class="c1">'+kisi('k1','#1f6fb2','')+'</g><g class="rh">'+kisi('k3','#00796b','y')+'</g><text class="kem" x="40" y="118" font-size="22">✅</text>'+
    '<g class="b0"><rect x="215" y="62" width="170" height="26" rx="8" fill="#ffebee" stroke="#b00020"/><text x="300" y="79" text-anchor="middle" font-size="12" fill="#b00020">Servisin önünden geçme!</text></g>'+
    '<g class="b1"><rect x="215" y="62" width="170" height="26" rx="8" fill="#e8f5e9" stroke="#2e7d32"/><text x="300" y="79" text-anchor="middle" font-size="12" fill="#2e7d32">Otur, kemerini tak</text></g>'+
    '<g class="b2"><rect x="215" y="62" width="170" height="26" rx="8" fill="#e8f5e9" stroke="#2e7d32"/><text x="300" y="79" text-anchor="middle" font-size="12" fill="#2e7d32">Dur, sonra in</text></g>'+
    '<g class="b3"><rect x="195" y="62" width="195" height="26" rx="8" fill="#e8f5e9" stroke="#2e7d32"/><text x="292" y="79" text-anchor="middle" font-size="12" fill="#2e7d32">Araç gidince rehberle geç</text></g>',
   css:'.bus{transition:transform 1.8s ease-in}.c1{transform:translate(240px,200px);transition:transform 1.4s linear}.rh{transform:translate(300px,200px)}.b0,.b1,.b2,.b3,.kem{opacity:0;transition:opacity .4s}.s0 .b0,.s1 .b1,.s2 .b2,.s3 .b3,.s1 .kem{opacity:1}.s0 .c1{transform:translate(215px,200px)}.s1 .c1{transform:translate(70px,172px)}.s2 .c1{transform:translate(260px,200px)}.s3 .bus{transform:translate(-260px,0)}.s3 .c1{transform:translate(330px,200px)}.s3 .rh{transform:translate(350px,200px)}'}
  ];
  function ciz(UI,A0){
    var ana=document.getElementById('ana'), E=UI.E; ana.textContent='';
    UI.sayfa(A0.ad,'Kısa animasyon · sesli anlatım ve efektli; sesi kapatabilirsiniz.',[['Animasyonlar','#animasyon']]);
    var kutu=E('div','kutu'); kutu.style.cssText='padding:10px';
    var st=document.createElement('style'); st.textContent=YURU+A0.css+'.ani svg{width:100%;height:auto;background:linear-gradient(#eaf4fb,#f7fbff);border-radius:12px;border:1px solid #d0dde8}.ani .alt{font-size:1.15rem;line-height:1.45;min-height:4.5em;padding:6px 4px}.ani .dugme{display:flex;gap:8px;flex-wrap:wrap}.ani svg *{transition-timing-function:ease-in-out}'; kutu.appendChild(st);
    var w=E('div','ani'); kutu.appendChild(w);
    var sv=document.createElementNS(NS,'svg'); sv.setAttribute('viewBox','0 0 400 240'); sv.setAttribute('role','img'); sv.setAttribute('aria-label',A0.ad); sv.innerHTML=A0.svg+'<g class="not"></g>'; var sh=E('div','sahne'); var med=null; if(A0.medya){ med=E('div','medya'); A0.medya.forEach(function(m){ var e=m.tur==='v'?document.createElement('video'):document.createElement('img'); e.src=m.u; if(m.tur==='v'){ e.muted=!A0.tek; e.loop=!A0.tek; if(A0.tek) e.controls=true; e.setAttribute('playsinline',''); } else e.alt=''; med.appendChild(e); }); sh.appendChild(med); sv.style.cssText='position:relative;background:transparent;border:0'; } sh.appendChild(sv); var afis=E('div','afis'); sh.appendChild(afis); w.appendChild(sh);
    var ozetK=null; var ip=E('div','ilerleme'); var ib=E('i'); ip.appendChild(ib); w.appendChild(ip);
    var alt=E('div','alt'); w.appendChild(alt); var d=E('div','dugme'); w.appendChild(d);
    var n=A0.adim.length, i=0, tm=null, oyna=false, sira=0;
    function canli(){ return document.body.contains(sv); }
    function git(k){ i=Math.max(0,Math.min(n-1,k)); sv.setAttribute('class','s'+i+(A0.yuru&&A0.yuru[i]?' y':'')); if(med){ Array.prototype.forEach.call(med.children,function(e,j){ e.classList.toggle('on',j===i); if(e.tagName==='VIDEO'){ if(j===i){ try{ e.currentTime=0; e.play(); }catch(x){} } else e.pause(); } }); } alt.textContent=(i+1)+'/'+n+'  '+A0.adim[i]; ib.style.width=((i+1)/n*100)+'%'; if(ozetK){ ozetK.remove(); ozetK=null; afis.style.display=''; } if(A0.etiket){ afis.className='afis '+(A0.tip[i]||'b'); afis.textContent=''; void afis.offsetWidth; afis.textContent=A0.etiket[i]; } var ng=sv.querySelector('.not'); if(ng){ ng.textContent=''; (A0.notlar&&A0.notlar[i]||[]).forEach(function(q){ var t=document.createElementNS(NS,'text'); t.setAttribute('x',q[0]); t.setAttribute('y',q[1]); t.setAttribute('text-anchor','middle'); t.setAttribute('font-size','13'); t.setAttribute('fill',q[3]||'#222'); t.textContent=q[2]; ng.appendChild(t); }); }
      var f=A0.fx&&A0.fx[i]; if(SES&&f&&FX[f]) setTimeout(function(){ if(canli()) FX[f](); },300); }
    function ozetGoster(){ if(!A0.ozet||ozetK) return; ozetK=E('div','ozet'); ozetK.appendChild(E('b',null,'Hatırlayalım')); A0.ozet.forEach(function(x,k){ ozetK.appendChild(E('div',null,(k+1)+'. '+x)); }); afis.style.display='none'; sh.appendChild(ozetK); if(SES) FX.tamam(); }
    function dur(){ clearTimeout(tm); tm=null; sira++; sustur(); }
    function bekle(ms,fn){ clearTimeout(tm); tm=setTimeout(fn,ms); }
    function oynat(){ /* adımı göster, anlat, bitince sonrakine geç */
      if(!oyna||!canli()) return; var s=++sira; git(i);
      var devam=function(){ if(s!==sira||!oyna||!canli()) return; if(i<n-1){ i++; oynat(); } else { oyna=false; bP.textContent='↻ Tekrar izle'; ozetGoster(); } };
      if(SES){ setTimeout(function(){ if(s!==sira) return; soyle(A0.adim[i],function(ok){ if(s!==sira) return; bekle(ok?900:4200,devam); }); },900); }
      else bekle(4200,devam);
    }
    function B(t,f){ var b=E('button','dugme-kucuk',t); b.type='button'; b.addEventListener('click',f); d.appendChild(b); return b; }
    B('◀ Geri',function(){ oyna=false; dur(); bP.textContent='▶ Oynat'; git(i-1); });
    var bP=B('▶ Oynat',function(){ ac(); if(oyna){ oyna=false; dur(); bP.textContent='▶ Oynat'; } else { oyna=true; bP.textContent='⏸ Durdur'; if(i>=n-1&&bP.dataset.son!=='0'){ i=0; } oynat(); } });
    B('İleri ▶',function(){ oyna=false; dur(); bP.textContent='▶ Oynat'; git(i+1); });
    var bS=B(SES?'🔊 Ses açık':'🔇 Ses kapalı',function(){ SES=!SES; bS.textContent=SES?'🔊 Ses açık':'🔇 Ses kapalı'; if(!SES) sustur(); else ac(); });
    if(A0.tek){ d.style.display='none'; ip.style.display='none'; var vv=sh.querySelector('video'); if(vv){ vv.style.pointerEvents='auto'; sv.style.pointerEvents='none'; } }
    ana.appendChild(kutu);
    var sesVar=!!(window.speechSynthesis&&window.SpeechSynthesisUtterance);
    ana.appendChild(E('p','not',sesVar?'Konuşma cihazınızın Türkçe sesiyle yapılır; Türkçe ses yoksa yalnız efekt ve yazı çalışır. Telefon sessizdeyse sesi açın.':'Bu tarayıcıda konuşma yok; yalnız efekt ve yazı çalışır.'));
    ana.appendChild(E('p','not','Genel bilgidir. İşyerinize özel kural ve talimatlar önceliklidir.'));
    git(0);
    window.addEventListener('hashchange',function h(){ dur(); oyna=false; window.removeEventListener('hashchange',h); });
  }
  /* ---- Dışarıdan yüklenen animasyonlar (başka yapay zekada hazırlanıp JSON olarak eklenir) ---- */
  var EKK='kigu-anim-ek';
  function ekOku(){ try{ var v=JSON.parse(localStorage.getItem(EKK)||'[]'); return Array.isArray(v)?v:[]; }catch(e){ return []; } }
  function ekYaz(L){ localStorage.setItem(EKK,JSON.stringify(L)); }
  function temizSvg(src){ /* script, foreignObject, olay işleyicileri ve dış bağlantılar atılır */
    var d=new DOMParser().parseFromString('<svg xmlns="'+NS+'">'+src+'</svg>','image/svg+xml');
    if(d.getElementsByTagName('parsererror').length) throw new Error('SVG okunamadı (geçersiz XML).');
    var kok=d.documentElement, yasak=/^(script|foreignobject|iframe|object|embed|audio|video|image|a|animate|set|use)$/i;
    (function gez(n){ Array.prototype.slice.call(n.childNodes).forEach(function(c){ if(c.nodeType!==1) return; if(yasak.test(c.localName)){ n.removeChild(c); return; } Array.prototype.slice.call(c.attributes).forEach(function(a){ if(/^on/i.test(a.name)||/javascript:|data:|url\(\s*['"]?https?:/i.test(a.value)||/^(xlink:)?href$/i.test(a.name)) c.removeAttribute(a.name); }); gez(c); }); })(kok);
    return new XMLSerializer().serializeToString(kok).replace(/^<svg[^>]*>|<\/svg>$/g,'');
  }
  function temizCss(c){ if(/@import|expression\s*\(|javascript:|<\/?style|url\(/i.test(c)) throw new Error('CSS içinde izin verilmeyen ifade var (@import, url(...) vb.).'); return c; }
  function dogrula(o,k){
    var ad=String(o.ad||'').slice(0,80); if(!ad) throw new Error((k+1)+'. animasyonda "ad" yok.');
    if(!Array.isArray(o.adim)||o.adim.length<2||o.adim.length>10) throw new Error(ad+': "adim" 2-10 metinlik liste olmalı.');
    var n=o.adim.length, ST=function(x){ return String(x==null?'':x).slice(0,300); };
    var svg=String(o.svg||'').replace(/\{\{kisi:([a-zA-Z0-9_-]{1,20})(?::(#[0-9a-fA-F]{6}))?(?::([bgye]{0,4}))?\}\}/g,function(m,c,r,kk){ return kisi(c,r,kk); });
    if(!svg) throw new Error(ad+': "svg" boş.');
    var r={ad:ST(ad),adim:o.adim.map(ST),svg:temizSvg(svg),css:temizCss(String(o.css||'')),ek:true};
    if(Array.isArray(o.etiket)) r.etiket=o.etiket.slice(0,n).map(function(x){ return ST(x).slice(0,40); });
    if(Array.isArray(o.tip)) r.tip=o.tip.slice(0,n).map(function(x){ return /^[udb]$/.test(x)?x:'b'; });
    if(Array.isArray(o.yuru)) r.yuru=o.yuru.slice(0,n).map(Boolean);
    if(Array.isArray(o.fx)) r.fx=o.fx.slice(0,n).map(function(x){ return FX[x]?x:null; });
    if(Array.isArray(o.ozet)) r.ozet=o.ozet.slice(0,5).map(ST);
    if(Array.isArray(o.notlar)) r.notlar=o.notlar.slice(0,n).map(function(a){ return (Array.isArray(a)?a:[]).slice(0,4).map(function(q){ return [+q[0]||0,+q[1]||0,ST(q[2]).slice(0,30),/^#[0-9a-fA-F]{6}$/.test(q[3])?q[3]:'#222']; }); });
    return r;
  }
  function jsonCoz(metin){ /* cevabın içinden JSON bloğunu ayıklar; akıllı tırnakları düzeltmeyi dener */
    var t=String(metin||'').trim(), a=t.indexOf('{'), b=t.lastIndexOf('}');
    if(a<0||b<=a) throw new Error('Metinde JSON bulunamadı. Cevabın tamamını ({ ile başlayıp } ile biten kısmı) yapıştırın.');
    t=t.slice(a,b+1);
    function onar(x){ return x.replace(/\\(?![\"\\\/bfnrtu])/g,'').replace(/\\u(?![0-9a-fA-F]{4})/g,'u').replace(/,\s*([}\]])/g,'$1').replace(/[\u0000-\u001f]+/g,' '); }
    try{ return JSON.parse(t); }catch(e1){ try{ return JSON.parse(onar(t)); }catch(e0){ try{ return JSON.parse(onar(t.replace(/[\u201C\u201D]/g,'"').replace(/[\u2018\u2019]/g,"'"))); }catch(e2){ throw new Error('JSON okunamadı ('+e1.message.slice(0,80)+'). Cevap yarım kalmış olabilir; yapay zekadan "aynı JSON\'u baştan, eksiksiz yaz" diye isteyin.'); } } }
  }
  function ekle(metin){
    var o=jsonCoz(metin), L=Array.isArray(o)?o:(o.animasyonlar||[o]); if(!L.length) throw new Error('Dosyada animasyon yok.');
    var yeni=L.map(dogrula), mev=ekOku().filter(function(x){ return !yeni.some(function(y){ return y.ad===x.ad; }); });
    ekYaz(mev.concat(yeni)); return yeni.length;
  }
  var ISTEM="Sen bir iş sağlığı ve güvenliği (İSG) eğitim animasyonu tasarımcısısın. Aşağıdaki kurallara uyarak, istediğim konuda kısa bir animasyonu TEK BİR JSON olarak üret. Cevabın yalnız geçerli JSON olsun (açıklama, başlık veya ``` işareti yazma).\n\nKONU: {KONU}\n\nFORMAT: {\"animasyonlar\":[ {animasyon} ]}. Animasyon alanları:\n- ad (zorunlu): kısa başlık.\n- adim (zorunlu): 4-6 kısa Türkçe cümle. Her biri hem alt yazı hem seslendirme olur. Önce yanlış/tehlikeli durumu, sonra doğrusunu anlat.\n- svg (zorunlu): sahne çizimi, dış <svg> etiketi OLMADAN. Çizim alanı 400x240, zemin çizgisi y=200. Tırnak olarak tek tırnak (') kullan ve önüne ters bölü (\\) KOYMA.\n- css: adıma göre hareketler. Sahne her adımda s0, s1, s2... sınıfı alır (adım numarası 0'dan başlar). Başlangıç durumunu sınıfsız yaz, değişiklikleri \".s1 .kutu{transform:...}\" gibi yaz; transition kullan.\n- etiket: her adım için üstte çıkan en çok 3 kelimelik büyük harfli afiş.\n- tip: her adım için \"u\" (uyarı/yanlış), \"d\" (doğru) veya \"b\" (bilgi).\n- notlar: her adım için [[x,y,\"kısa metin\",\"#renk\"]] listesi (x 0-400, y 0-240).\n- yuru: her adım için true/false (karakter o adımda yürüyor mu).\n- fx: her adım için ses efekti: kay, alarm, pim, fis, sars, tamam, hata, sur, tik veya null.\n- ozet: bitişte gösterilecek en çok 3 madde.\n\nKARAKTER: svg içine {{kisi:sinifAdi:#gömlekRengi:koruyucular}} yaz (örn. <g class='a1'>{{kisi:k1:#1f6fb2}}</g>). Son kısım isteğe bağlıdır: b=baret, g=gözlük, y=yelek, e=eldiven harflerinden başlangıçta takılı olacaklar ({{kisi:k1:#1f6fb2:bgye}} hepsi takılı). Takılı olmayan parçalar adımda CSS ile gösterilir: .s2 .a1 .p-baret{opacity:1}, .p-gozluk, .p-yelek, .p-eldiven. Hazır karakter çizer; ayakları grubun (0,0) noktasındadır. Konumunu CSS'te \"transform:translate(150px,200px)\" ile ver. Kutu, makine, yangın gibi diğer nesneleri basit SVG şekilleriyle (rect, circle, polygon, path, line, text) kendin çiz; emoji kullanabilirsin.\n\nYASAK: <script>, <image>, <a>, <use>, <animate>, onclick gibi olay kodları, href, internet adresi, url(...), @import.\n\nİÇERİK KURALLARI: Acil numara 112 (110 veya 155 yazma). Sayı, süre ve mevzuat maddesi yazma. Cümleler kısa ve doğru olsun.\n\nÖRNEK (biçimi bunun gibi yap, konusunu değiştir):\n{ORNEK}";
  var ORNEK="{\"animasyonlar\":[{\"ad\":\"Örnek: Kutuyu taşırken yardım iste\",\"adim\":[\"Ağır koli var. Tek başına kaldırmak bel için tehlikelidir.\",\"Yardım istenir.\",\"İki kişi birlikte, dizlerinden bükülerek kaldırır.\",\"Koli güvenle taşınır.\"],\"etiket\":[\"AĞIR YÜK\",\"YARDIM İSTE\",\"BİRLİKTE KALDIR\",\"GÜVENLİ TAŞI\"],\"tip\":[\"u\",\"d\",\"d\",\"d\"],\"yuru\":[false,false,false,true],\"fx\":[\"hata\",\"tik\",\"tik\",\"tamam\"],\"notlar\":[[[200,110,\"çok ağır\",\"#b00020\"]],[[130,110,\"yardım edebilir misin?\",\"#0b4f8a\"]],[[220,110,\"birlikte\",\"#1b7a3d\"]],[[260,110,\"el arabası da olur\",\"#1b7a3d\"]]],\"ozet\":[\"Ağır yükü tek başına kaldırmayın\",\"Dizden bükülün, sırt dik\",\"Gerekirse el arabası kullanın\"],\"svg\":\"<rect x='0' y='200' width='400' height='40' fill='#cfd8dc'/><line x1='0' y1='200' x2='400' y2='200' stroke='#78909c' stroke-width='2'/><g class='a1'>{{kisi:k1:#1f6fb2}}</g><g class='a2'>{{kisi:k2:#c62828}}</g><g class='kutu'><rect x='-22' y='-34' width='44' height='34' fill='#c69c6d' stroke='#6d4c41' stroke-width='2'/></g>\",\"css\":\".a1{transform:translate(150px,200px);transition:transform 1.5s linear}.a2{transform:translate(380px,200px);opacity:0;transition:transform 1.5s linear,opacity .5s}.kutu{transform:translate(220px,200px);transition:transform 1.5s linear}.s1 .a2,.s2 .a2{opacity:1;transform:translate(260px,200px)}.s2 .a1{transform:translate(170px,200px)}.s2 .kutu{transform:translate(215px,168px)}.s3 .a1{transform:translate(300px,200px)}.s3 .a2{opacity:1;transform:translate(350px,200px)}.s3 .kutu{transform:translate(325px,168px)}\"}]}";
  /* ---- Resimli / videolu animasyon: görseller başka yapay zekada hazırlanır, burada adım adım gösterilir ---- */
  var MDB='kigu-anim-medya';
  function mdb(f){ var r=indexedDB.open(MDB,1); r.onupgradeneeded=function(){ r.result.createObjectStore('a',{keyPath:'id'}); }; r.onsuccess=function(){ f(null,r.result); }; r.onerror=function(){ f(new Error('Depolama açılamadı.')); }; }
  function mListe(f){ mdb(function(e,d){ if(e) return f([]); var q=d.transaction('a').objectStore('a').getAll(); q.onsuccess=function(){ d.close(); f(q.result||[]); }; q.onerror=function(){ d.close(); f([]); }; }); }
  function mYaz(kayit,f){ mdb(function(e,d){ if(e) return f(e); var bitti=false; function son(x){ if(bitti) return; bitti=true; try{ d.close(); }catch(z){} f(x); }
      try{ var t=d.transaction('a','readwrite'); t.objectStore('a').put(kayit); t.oncomplete=function(){ son(null); };
        function hata(){ var n=(t.error&&t.error.name)||''; son(new Error(/Quota/i.test(n)?'Telefonda yeterli boş yer yok. Depolama alanı açıp yeniden deneyin.':'Kaydedilemedi ('+(n||'bilinmeyen hata')+').')); }
        t.onerror=hata; t.onabort=hata; }catch(z){ son(new Error('Kaydedilemedi ('+(z&&z.name||'hata')+').')); } }); }
  function mTip(f){ var t=f.type||''; if(/^video\//.test(t)) return t; return /\.mov$/i.test(f.name||'')?'video/quicktime':(/\.(mp4|m4v)$/i.test(f.name||'')?'video/mp4':t); }
  function mOku(f,tamam,hata){ /* dosyayı bellekte gerçek bir Blob'a çevirir: telefondaki dosya yolu/bulut bağlantısı sorunlarını önler */
    var tip=mTip(f); if(!f.arrayBuffer){ tamam(f); return; }
    f.arrayBuffer().then(function(b){ tamam(new Blob([b],{type:tip})); },function(){ hata(new Error('Dosya okunamadı. Videoyu telefona (Bu cihazda / İndirilenler) kopyalayıp oradan seçin; bulut sürücüden doğrudan seçmeyin.')); }); }
  function mSil(id,f){ mdb(function(e,d){ if(e) return f(); var t=d.transaction('a','readwrite'); t.objectStore('a').delete(id); t.oncomplete=function(){ d.close(); f(); }; }); }
  function mAnim(k){ return {ad:k.ad,adim:k.adimlar.map(function(a){ return a.metin; }),etiket:k.adimlar.map(function(a){ return a.etiket||''; }),tip:k.adimlar.map(function(a){ return a.tip||'b'; }),ozet:k.ozet||null,svg:'',css:'',medya:k.adimlar.map(function(a){ return {u:URL.createObjectURL(a.blob),tur:/^video/.test(a.blob.type)?'v':'r'}; }),fx:null,yuru:null,notlar:null,mid:k.id,tek:k.adimlar.length===1}; }
  function kucult(file,f){ /* büyük resimler 1280 px'e indirilir; video olduğu gibi */
    if(/^video/.test(file.type)||!/^image\//.test(file.type)) return f(file);
    var u=URL.createObjectURL(file), im=new Image(); im.onload=function(){ var k=Math.min(1,1280/Math.max(im.width,im.height)), c=document.createElement('canvas'); c.width=Math.round(im.width*k); c.height=Math.round(im.height*k); c.getContext('2d').drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); c.toBlob(function(b){ f(b||file); },'image/jpeg',.82); }; im.onerror=function(){ f(file); }; im.src=u; }
  function hizliVideo(UI,yenile){
    var E=UI.E;
    var hz=E('div','kutu'); hz.style.cssText='padding:8px;margin:8px 0;background:#f1f7fc'; hz.appendChild(E('b',null,'Hızlı yol: tek video (başlık + dosya, bitti)'));
    var hb=document.createElement('input'); hb.type='text'; hb.placeholder='Başlık'; hb.style.cssText='width:100%;padding:8px;margin:6px 0;box-sizing:border-box'; hz.appendChild(hb);
    var hf=document.createElement('input'); hf.type='file'; hf.accept='video/*'; hz.appendChild(hf);
    var hk=E('button','dugme-kucuk','Videoyu ekle'); hk.type='button'; hk.style.marginTop='6px'; hz.appendChild(hk); var hm=E('div','not',''); hz.appendChild(hm);
    hk.addEventListener('click',function(){ var ad=hb.value.trim(), f=hf.files&&hf.files[0]; if(!ad&&!f){ hm.textContent='Başlık yazın ve video seçin.'; return; } if(!ad){ hm.textContent='Başlık yazın.'; return; } if(!f){ hm.textContent='Video seçilmedi. "Dosya seç"e basıp videoyu seçin.'; return; }
      var mb=Math.round(f.size/1048576); hk.disabled=true; hm.textContent='Okunuyor ('+mb+' MB), bekleyin...';
      function ac(){ hk.disabled=false; }
      mOku(f,function(blob){ hm.textContent='Kaydediliyor ('+mb+' MB)...';
        mYaz({id:'m'+Date.now(),ad:ad.slice(0,80),adimlar:[{metin:ad,etiket:'',tip:'b',blob:blob}],ozet:[]},function(e){ ac(); if(e){ hm.textContent=e.message; return; } hm.textContent='Eklendi.'; setTimeout(yenile,500); }); },function(e){ ac(); hm.textContent=e.message; }); });
    return hz;
  }
  function editor(UI,ana,yenile){
    var E=UI.E, d=E('details','kutu'); d.appendChild(E('summary',null,'Resimli / videolu animasyon oluştur'));
    d.appendChild(E('p','not','Görselleri başka bir yapay zekada hazırlayın (adım başına bir resim ya da kısa video). Buraya adım metni ve görseli ekleyin; uygulama sırayla, alt yazı, afiş ve sesle oynatır. Görseller bu cihazda saklanır, yedeğe girmez.'));
    var hz=hizliVideo(UI,yenile);
    d.appendChild(hz); d.appendChild(E('p','not','Ya da adım adım resimli animasyon:'));
    var bas=document.createElement('input'); bas.type='text'; bas.placeholder='Animasyon başlığı'; bas.style.cssText='width:100%;padding:10px;margin:6px 0;box-sizing:border-box'; d.appendChild(bas);
    var kap=E('div'); d.appendChild(kap); var satirlar=[];
    function satir(){ var r=E('div','kutu'); r.style.cssText='padding:8px;margin:8px 0'; var no=E('b',null,(satirlar.length+1)+'. adım'); r.appendChild(no);
      var tx=document.createElement('textarea'); tx.rows=2; tx.placeholder='Adım metni (alt yazı + seslendirme)'; tx.style.cssText='width:100%;box-sizing:border-box;margin:4px 0'; r.appendChild(tx);
      var et=document.createElement('input'); et.type='text'; et.placeholder='Kısa afiş (isteğe bağlı), örn: ÖNCE KONTROL ET'; et.maxLength=40; et.style.cssText='width:100%;box-sizing:border-box;margin:4px 0;padding:6px'; r.appendChild(et);
      var tp=document.createElement('select'); [['b','Bilgi (mavi)'],['d','Doğru (yeşil)'],['u','Uyarı / yanlış (kırmızı)']].forEach(function(x){ var o=E('option',null,x[0]===x[0]?x[1]:''); o.value=x[0]; tp.appendChild(o); }); r.appendChild(tp);
      var fi=document.createElement('input'); fi.type='file'; fi.accept='image/*,video/*'; fi.style.display='block'; fi.style.marginTop='4px'; r.appendChild(fi);
      kap.appendChild(r); satirlar.push({tx:tx,et:et,tp:tp,fi:fi}); }
    satir(); satir();
    var b1=E('button','dugme-kucuk','+ Adım ekle'); b1.type='button'; b1.addEventListener('click',function(){ if(satirlar.length<8) satir(); }); d.appendChild(b1);
    var oz=document.createElement('textarea'); oz.rows=3; oz.placeholder='Bitişte "Hatırlayalım" kartı: her satıra bir madde (en çok 3)'; oz.style.cssText='width:100%;box-sizing:border-box;margin-top:8px'; d.appendChild(oz);
    var bi=E('button','dugme-kucuk','Görsel istemini kopyala'); bi.type='button'; bi.style.marginRight='8px'; d.appendChild(bi);
    var bk=E('button','dugme-kucuk','Kaydet'); bk.type='button'; d.appendChild(bk); var ms=E('div','not',''); d.appendChild(ms);
    bi.addEventListener('click',function(){ var L=satirlar.map(function(s,i){ return (i+1)+'. '+(s.tx.value.trim()||'(adım metni)'); }).join('\n');
      var m='Aşağıdaki iş sağlığı ve güvenliği eğitim animasyonu için her adıma ayrı bir görsel üret ('+satirlar.length+' görsel). Hepsinde aynı karakter ve aynı çizgi film (düz vektör) stili olsun; karakter baret, gözlük, yelek ve eldiven giysin. Kare (1:1) olsun, resim üzerine YAZI koyma. Güvenli olmayan adımı net göster, doğru adımı pozitif göster.\n\nBaşlık: '+(bas.value.trim()||'(başlık)')+'\n'+L;
      if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(m).then(function(){ ms.textContent='İstem kopyalandı. Görsel üreten yapay zekaya yapıştırın.'; },function(){ ms.textContent='Kopyalanamadı.'; }); else ms.textContent='Bu tarayıcıda kopyalama yok.'; });
    bk.addEventListener('click',function(){ var ad=bas.value.trim(); var L=satirlar.filter(function(s){ return s.tx.value.trim()&&s.fi.files&&s.fi.files[0]; });
      if(!ad){ ms.textContent='Başlık yazın.'; return; } if(L.length<2){ ms.textContent='En az 2 adım için hem metin hem görsel gerekir.'; return; }
      ms.textContent='Kaydediliyor...'; var out=[], k=0;
      (function sonraki(){ if(k>=L.length){ var kayit={id:'m'+Date.now(),ad:ad.slice(0,80),adimlar:out,ozet:oz.value.split('\n').map(function(x){ return x.trim().slice(0,120); }).filter(Boolean).slice(0,3)}; mYaz(kayit,function(e){ if(e){ ms.textContent=e.message; return; } ms.textContent='Eklendi.'; setTimeout(yenile,500); }); return; }
        var s=L[k++]; kucult(s.fi.files[0],function(b){ out.push({metin:s.tx.value.trim().slice(0,300),etiket:s.et.value.trim().slice(0,40),tip:s.tp.value,blob:b}); sonraki(); }); })();
    });
    ana.appendChild(d);
  }
  function hepsi(){ return A.concat(ekOku()); }

  function sayfa(UI,id){
    var E=UI.E, ana=document.getElementById('ana'), H=hepsi();
    if(/^m/.test(id||'')){ mListe(function(L){ var k=L.filter(function(x){ return x.id===id; })[0]; if(k) ciz(UI,mAnim(k)); else sayfa(UI,''); }); return; }
    var a=id!=null&&id!==''?H[+id]:null; if(a){ ciz(UI,a); return; }
    UI.sayfa('Kısa animasyonlar','Çalışanlara hatırlatma için 20 saniyelik görsel anlatımlar.',[['Eğitim','#egitim']]);
    var ar=document.createElement('input'); ar.type='search'; ar.placeholder='Animasyon ara…'; ar.style.cssText='width:100%;box-sizing:border-box;padding:12px;font-size:16px;margin:8px 0;border:1px solid #bcc7d3;border-radius:9px'; ana.appendChild(ar);
    ar.addEventListener('input',function(){ var q=ar.value.trim().toLocaleLowerCase('tr'); Array.prototype.forEach.call(g.children,function(c){ c.style.display=!q||c.textContent.toLocaleLowerCase('tr').indexOf(q)>=0?'':'none'; }); });
    var g=E('div','ana-izgara'); ana.appendChild(g);
    H.forEach(function(x,k){ var l=E('a','ana-kart'); l.href='#animasyon/'+k; l.appendChild(E('b',null,x.ad)); l.appendChild(E('span',null,x.adim.length+' adım'+(x.ek?' · yüklenen':''))); g.appendChild(l); });
    mListe(function(L){ L.forEach(function(k){ var l=E('a','ana-kart'); l.href='#animasyon/'+k.id; l.appendChild(E('b',null,k.ad)); l.appendChild(E('span',null,k.adimlar.length+' adım · resimli')); g.appendChild(l); }); });
    ana.appendChild(E('p','not','Telefonu ekran yansıtmayla ya da büyük ekranla işbaşı eğitiminde kullanabilirsiniz.'));
    editor(UI,ana,function(){ sayfa(UI,''); });
    var ky=E('details','kutu'); ky.appendChild(E('summary',null,'Başka yapay zekaya animasyon hazırlat'));
    ky.appendChild(E('p','not','1) Konuyu yazın  2) "Metni kopyala"ya basın  3) Başka bir yapay zekaya yapıştırın  4) Verdiği cevabı "Cevabı yapıştır" kutusuna yapıştırıp "Ekle"ye basın.'));
    var ik=document.createElement('input'); ik.type='text'; ik.placeholder='Konu, örn: Kimyasal karıştırma tehlikesi'; ik.style.cssText='width:100%;padding:10px;margin:6px 0;box-sizing:border-box'; ky.appendChild(ik);
    var kd=E('div','dugme'); kd.style.cssText='display:flex;gap:8px;flex-wrap:wrap'; ky.appendChild(kd); var ko=E('div','not',''); ky.appendChild(ko);
    var bk=E('button','dugme-kucuk','Metni kopyala'); bk.type='button'; kd.appendChild(bk);
    bk.addEventListener('click',function(){ var m=ISTEM.replace('{KONU}',function(){ return ik.value.trim()||'(konuyu buraya yazın)'; }).replace('{ORNEK}',function(){ return ORNEK; });
      var ok=function(){ ko.textContent='Kopyalandı. Şimdi başka yapay zekaya yapıştırın.'; }, no=function(){ ta0.style.display='block'; ta0.value=m; ta0.select(); ko.textContent='Otomatik kopyalanamadı: aşağıdaki metni seçip kopyalayın.'; };
      if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(m).then(ok,no); else no(); });
    var ta0=document.createElement('textarea'); ta0.rows=6; ta0.style.cssText='display:none;width:100%;box-sizing:border-box;margin-top:6px'; ky.appendChild(ta0);
    var yt=document.createElement('textarea'); yt.rows=5; yt.placeholder='Yapay zekanın verdiği cevabı (JSON) buraya yapıştırın'; yt.style.cssText='width:100%;box-sizing:border-box;margin-top:10px'; ky.appendChild(yt);
    var be=E('button','dugme-kucuk','Cevabı ekle'); be.type='button'; ky.appendChild(be); var ky2=E('div','not',''); ky.appendChild(ky2);
    be.addEventListener('click',function(){ try{ var t=yt.value.trim().replace(/^```(json)?/i,'').replace(/```$/,'').trim(); var n=ekle(t); ky2.textContent=n+' animasyon eklendi.'; setTimeout(function(){ sayfa(UI,''); },700); }catch(e){ ky2.textContent='Eklenemedi: '+e.message+' (Yapay zekadan düzeltmesini isteyin.)'; } });
    ana.appendChild(ky);
    var kt=E('details','kutu'); kt.appendChild(E('summary',null,'Animasyon dosyası yükle / sil'));
    kt.appendChild(E('p','not','Başka bir yapay zekada hazırlanan animasyon (JSON) buradan eklenir. Hazırlama kuralları: isg-kutuphane/animasyon-rehber.md. Dosya güvenlik için süzülür: script, dış bağlantı ve olay kodu atılır.'));
    var fi=document.createElement('input'); fi.type='file'; fi.accept='.json,application/json,text/plain'; var dm=E('div','not',''); 
    fi.addEventListener('change',function(){ var f=fi.files&&fi.files[0]; if(!f) return; var r=new FileReader(); r.onload=function(){ try{ var n=ekle(String(r.result)); dm.textContent=n+' animasyon eklendi.'; setTimeout(function(){ sayfa(UI,''); },700); }catch(e){ dm.textContent='Eklenemedi: '+e.message; } }; r.readAsText(f); });
    kt.appendChild(fi); kt.appendChild(dm);
    var ek=ekOku(); if(ek.length){ var b=E('button','dugme-kucuk','Yüklenen animasyonların hepsini sil ('+ek.length+')'); b.type='button'; b.addEventListener('click',function(){ if(confirm('Yüklenen animasyonlar silinsin mi? Hazır olanlar kalır.')){ ekYaz([]); sayfa(UI,''); } }); kt.appendChild(b); }
    var bm=E('button','dugme-kucuk','Resimli animasyonları sil'); bm.type='button'; bm.style.marginLeft='8px'; bm.addEventListener('click',function(){ mListe(function(L){ if(!L.length){ alert('Resimli animasyon yok.'); return; } if(!confirm(L.length+' resimli animasyon silinsin mi?')) return; var n=0; L.forEach(function(k){ mSil(k.id,function(){ if(++n===L.length) sayfa(UI,''); }); }); }); }); kt.appendChild(bm);
    ana.appendChild(kt);
  }
  return {sayfa:sayfa,liste:A,ekle:ekle,hepsi:hepsi,medyaListe:mListe,hizliVideo:hizliVideo};
})();
