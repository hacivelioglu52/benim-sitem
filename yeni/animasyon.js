/* Kısa İSG animasyonları: SVG + CSS, internet ve ses gerektirmez. Her animasyon 4-5 adım; otomatik ilerler, durdurulur, geri/ileri alınır.
   Genel bilgi amaçlıdır; firmaya özel kural yerine geçmez. */
window.Animasyon=(function(){
  var NS='http://www.w3.org/2000/svg';
  function kisi(c,ek){ /* çöp adam: baş, gövde, kollar, bacaklar */
    return '<g class="'+c+'" '+(ek||'')+'><circle class="bas" cx="0" cy="-62" r="9" fill="#f2c9a0" stroke="#333" stroke-width="2"/>'+
      '<line class="govde" x1="0" y1="-53" x2="0" y2="-22" stroke="#1f4e79" stroke-width="6" stroke-linecap="round"/>'+
      '<line class="kolS" x1="0" y1="-48" x2="-14" y2="-30" stroke="#1f4e79" stroke-width="5" stroke-linecap="round"/>'+
      '<line class="kolG" x1="0" y1="-48" x2="14" y2="-30" stroke="#1f4e79" stroke-width="5" stroke-linecap="round"/>'+
      '<line class="bacS" x1="0" y1="-22" x2="-9" y2="0" stroke="#333" stroke-width="5" stroke-linecap="round"/>'+
      '<line class="bacG" x1="0" y1="-22" x2="9" y2="0" stroke="#333" stroke-width="5" stroke-linecap="round"/></g>';
  }
  var YER='<rect x="0" y="200" width="400" height="40" fill="#cfd8dc"/><line x1="0" y1="200" x2="400" y2="200" stroke="#78909c" stroke-width="2"/>';
  var A=[
  {ad:'Islak zeminde kayma',renk:'#0b4f8a',adim:[
    'Zemin ıslak ve uyarı yok. Fark edilmezse kayma olur.',
    'Kayan kişi düşer; kalça, bel ve el bileği yaralanabilir.',
    'Doğrusu: dökülen sıvıyı hemen silin.',
    'Hemen silemiyorsanız "kaygan zemin" levhası koyun ve amirinize haber verin.'],
   svg:YER+'<ellipse class="su" cx="200" cy="205" rx="60" ry="7" fill="#64b5f6" opacity=".8"/>'+
    '<g class="kisiA">'+kisi('k1')+'</g>'+
    '<g class="paspas"><line x1="0" y1="-30" x2="40" y2="2" stroke="#8d6e63" stroke-width="4"/><rect x="34" y="-4" width="26" height="8" fill="#9e9e9e"/></g>'+
    '<g class="levha"><polygon points="0,-58 26,-12 -26,-12" fill="#ffd600" stroke="#222" stroke-width="3"/><text x="0" y="-22" text-anchor="middle" font-size="22" font-weight="bold">!</text><line x1="0" y1="-12" x2="0" y2="0" stroke="#222" stroke-width="3"/></g>'+
    '<text class="isaret" x="200" y="60" text-anchor="middle" font-size="46">⚠️</text>',
   css:'.kisiA{transform:translate(40px,200px);transition:transform 1.8s linear}.s0 .kisiA{transform:translate(150px,200px)}.s1 .kisiA{transform:translate(215px,200px) rotate(-85deg)}.s2 .kisiA,.s3 .kisiA{transform:translate(90px,200px)}.paspas{transform:translate(110px,200px);opacity:0;transition:opacity .6s}.s2 .paspas{opacity:1;animation:sil 1s ease-in-out 3 alternate}@keyframes sil{from{transform:translate(110px,200px)}to{transform:translate(160px,200px)}}.su{transition:opacity 1s}.s2 .su,.s3 .su{opacity:0}.levha{transform:translate(300px,200px);opacity:0;transition:opacity .6s}.s3 .levha{opacity:1}.isaret{opacity:0;transition:opacity .4s}.s0 .isaret,.s1 .isaret{opacity:1}.s2 .isaret,.s3 .isaret{opacity:0}'},
  {ad:'Yangın söndürücü: çek, nişan al, sık, süpür',renk:'#b00020',adim:[
    'Önce alarm verin ve 112\'yi arayın. Yangın küçükse ve çıkışınız arkanızdaysa müdahale edebilirsiniz.',
    '1. Çekin: söndürücünün emniyet pimini çekin.',
    '2. Nişan alın: hortumu alevin üstüne değil köküne doğrultun.',
    '3-4. Sıkın ve süpürün: kolu sıkıp yandan yana süpürün. Yangın büyürse bırakıp tahliye olun.'],
   svg:YER+'<g class="alev"><path d="M0 0 C-30 -10 -25 -50 0 -80 C25 -50 30 -10 0 0Z" fill="#ff7043"/><path d="M0 0 C-14 -6 -12 -28 0 -44 C12 -28 14 -6 0 0Z" fill="#ffd54f"/></g>'+
    '<g class="kisiB">'+kisi('k1')+'</g>'+
    '<g class="sondurucu"><rect x="-9" y="-30" width="18" height="30" rx="5" fill="#d32f2f"/><rect x="-5" y="-38" width="10" height="9" fill="#555"/><circle class="pim" cx="9" cy="-36" r="4" fill="none" stroke="#fbc02d" stroke-width="2.5"/></g>'+
    '<g class="kopuk"><circle cx="0" cy="0" r="6" fill="#e3f2fd"/><circle cx="14" cy="-8" r="8" fill="#e3f2fd"/><circle cx="30" cy="-2" r="7" fill="#e3f2fd"/><circle cx="48" cy="-6" r="9" fill="#e3f2fd"/></g>',
   css:'.alev{transform:translate(330px,200px) scale(1);transform-origin:0 0;transition:transform 2s}.alev{animation:titre .5s infinite alternate}@keyframes titre{from{opacity:.85}to{opacity:1}}.s3 .alev{transform:translate(330px,200px) scale(.05)}.kisiB{transform:translate(120px,200px)}.s2 .kisiB,.s3 .kisiB{transform:translate(170px,200px);transition:transform 1.2s}.sondurucu{transform:translate(150px,200px);transition:transform 1s}.s2 .sondurucu,.s3 .sondurucu{transform:translate(206px,170px) rotate(-30deg)}.pim{transition:transform .8s,opacity .8s}.s1 .pim,.s2 .pim,.s3 .pim{transform:translate(18px,-14px);opacity:0}.kopuk{opacity:0;transform:translate(232px,150px)}.s3 .kopuk{opacity:1;animation:yay 1.6s ease-in-out infinite alternate}@keyframes yay{from{transform:translate(232px,150px)}to{transform:translate(232px,172px)}}'},
  {ad:'Deprem: çök, kapan, tutun',renk:'#b58100',adim:[
    'Çalışırken sarsıntı başlar.',
    'ÇÖK: hemen yere çömelin. Cam, raf ve vitrinden uzak durun.',
    'KAPAN ve TUTUN: başınızı ve boynunuzu koruyun, sağlam masanın altında tutunun.',
    'Sarsıntı bitince elektrik ve gazı kapatın, asansör kullanmadan acil çıkışa gidin.'],
   svg:YER+'<g class="bina"><rect x="20" y="40" width="360" height="160" fill="#eceff1" stroke="#90a4ae" stroke-width="3"/><rect x="40" y="60" width="50" height="60" fill="#bbdefb" stroke="#555"/><rect x="310" y="60" width="50" height="60" fill="#bbdefb" stroke="#555"/><rect x="150" y="150" width="100" height="10" fill="#8d6e63"/><rect x="156" y="160" width="8" height="40" fill="#8d6e63"/><rect x="236" y="160" width="8" height="40" fill="#8d6e63"/><rect x="330" y="150" width="40" height="50" fill="#a5d6a7" stroke="#2e7d32" stroke-width="2"/><text x="350" y="146" text-anchor="middle" font-size="11" fill="#2e7d32" font-weight="bold">ÇIKIŞ</text></g>'+
    '<g class="kisiC">'+kisi('k1')+'</g>',
   css:'.bina{transform-origin:200px 200px}.s0 .bina,.s1 .bina,.s2 .bina{animation:salla .25s infinite alternate}@keyframes salla{from{transform:translateX(-4px)}to{transform:translateX(4px)}}.kisiC{transform:translate(120px,200px);transition:transform 1.4s,opacity .4s}.s1 .kisiC{transform:translate(200px,200px) scale(1,.7)}.s2 .kisiC{transform:translate(200px,200px) scale(1,.55)}.s3 .kisiC{transform:translate(350px,200px)}'},
  {ad:'Doğru kaldırma: bel yerine bacak',renk:'#1b7a3d',adim:[
    'Yanlış: dizler dik, bel öne eğik. Bel ve omurga zorlanır.',
    'Doğru: yüke yaklaşın, dizlerinizden bükülün, sırtınız dik kalsın.',
    'Yükü vücuda yakın tutun ve bacaklarınızla kalkın.',
    'Çok ağır veya hacimliyse yardım isteyin ya da el arabası kullanın.'],
   svg:YER+'<rect class="kutu" x="-22" y="-34" width="44" height="34" fill="#c69c6d" stroke="#6d4c41" stroke-width="2"/>'+
    '<g class="kisiD">'+kisi('k1')+'</g><text class="ok" x="200" y="60" text-anchor="middle" font-size="56">❌</text><text class="tamam" x="200" y="60" text-anchor="middle" font-size="56">✅</text>',
   css:'.kutu{transform:translate(250px,200px);transition:transform 1.4s}.kisiD{transform:translate(200px,200px);transform-origin:0 0;transition:transform 1.2s}.kisiD .govde{transition:all 1s}.s0 .kisiD{transform:translate(205px,200px) rotate(0)}.s0 .kisiD .govde{transform:rotate(40deg);transform-origin:0 -22px}.s0 .kisiD .bas{transform:translate(22px,14px)}.s1 .kisiD{transform:translate(215px,200px) scale(1,.75)}.s2 .kisiD,.s3 .kisiD{transform:translate(215px,200px)}.s2 .kutu,.s3 .kutu{transform:translate(236px,170px)}.s3 .kutu{transform:translate(236px,170px)}.ok,.tamam{opacity:0;transition:opacity .4s}.s0 .ok{opacity:1}.s1 .tamam,.s2 .tamam,.s3 .tamam{opacity:1}'},
  {ad:'Acil çıkış yolu açık kalmalı',renk:'#0b4f8a',adim:[
    'Acil çıkış önüne koli ve palet konmuş. Alarmda çıkış kapanır.',
    'Alarm çalar; çıkış yolu kapalı olduğu için kişiler çıkamaz.',
    'Doğrusu: kolileri hemen kaldırın; çıkış yolu her zaman boş kalmalı.',
    'Yol açık: herkes toplanma alanına güvenle gider.'],
   svg:YER+'<g class="kapi"><rect x="330" y="120" width="50" height="80" fill="#a5d6a7" stroke="#2e7d32" stroke-width="3"/><text x="355" y="112" text-anchor="middle" font-size="12" font-weight="bold" fill="#2e7d32">ACİL ÇIKIŞ</text></g>'+
    '<g class="kolilerG"><rect x="300" y="166" width="34" height="34" fill="#c69c6d" stroke="#6d4c41" stroke-width="2"/><rect x="296" y="132" width="38" height="34" fill="#d7b384" stroke="#6d4c41" stroke-width="2"/><rect x="262" y="166" width="38" height="34" fill="#c69c6d" stroke="#6d4c41" stroke-width="2"/></g>'+
    '<g class="kisiE">'+kisi('k1')+'</g><text class="alarm" x="120" y="60" font-size="40">🔔</text>',
   css:'.kisiE{transform:translate(100px,200px);transition:transform 2s linear}.s1 .kisiE{transform:translate(240px,200px)}.s2 .kisiE{transform:translate(240px,200px)}.s3 .kisiE{transform:translate(360px,200px);transition:transform 1.6s linear}.kolilerG{transition:transform 1.2s,opacity 1.2s}.s2 .kolilerG,.s3 .kolilerG{transform:translate(-200px,0);opacity:0}.alarm{opacity:0}.s1 .alarm{opacity:1;animation:calar .3s infinite alternate}@keyframes calar{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}.s0 .kisiE{transform:translate(100px,200px)}'}
  ];
  function ciz(UI,A0){
    var ana=document.getElementById('ana'), E=UI.E; ana.textContent='';
    UI.sayfa(A0.ad,'Kısa animasyon · sesli değil, tekrar tekrar izlenebilir.',[['Animasyonlar','#animasyon']]);
    var kutu=E('div','kutu'); kutu.style.cssText='padding:10px';
    var st=document.createElement('style'); st.textContent=A0.css+'.ani svg{width:100%;height:auto;background:#f7fbff;border-radius:12px;border:1px solid #d0dde8}.ani .alt{font-size:1.15rem;line-height:1.45;min-height:4.5em;padding:10px 4px}.ani .dugme{display:flex;gap:8px;flex-wrap:wrap}.ani svg *{transition-timing-function:ease-in-out}'; kutu.appendChild(st);
    var w=E('div','ani'); kutu.appendChild(w);
    var sv=document.createElementNS(NS,'svg'); sv.setAttribute('viewBox','0 0 400 240'); sv.setAttribute('role','img'); sv.setAttribute('aria-label',A0.ad); sv.innerHTML=A0.svg; w.appendChild(sv);
    var alt=E('div','alt'); w.appendChild(alt); var d=E('div','dugme'); w.appendChild(d);
    var n=A0.adim.length, i=0, tm=null, oyna=true;
    function git(k){ i=(k+n)%n; sv.setAttribute('class','s'+i); alt.textContent=(i+1)+'/'+n+'  '+A0.adim[i]; }
    function dur(){ clearTimeout(tm); tm=null; }
    function sonraki(){ dur(); if(!oyna||!document.body.contains(sv)) return; tm=setTimeout(function(){ if(i<n-1){ git(i+1); sonraki(); } else { oyna=false; bP.textContent='Tekrar izle'; } },4200); }
    function B(t,f){ var b=E('button','dugme-kucuk',t); b.type='button'; b.addEventListener('click',f); d.appendChild(b); return b; }
    B('◀ Geri',function(){ oyna=false; dur(); bP.textContent='▶ Oynat'; git(i-1<0?0:i-1); });
    var bP=B('⏸ Durdur',function(){ if(oyna){ oyna=false; dur(); bP.textContent='▶ Oynat'; } else { oyna=true; bP.textContent='⏸ Durdur'; if(i===n-1) git(0); sonraki(); } });
    B('İleri ▶',function(){ oyna=false; dur(); bP.textContent='▶ Oynat'; git(i+1>=n?n-1:i+1); });
    ana.appendChild(kutu);
    ana.appendChild(E('p','not','Genel bilgidir. İşyerinize özel kural ve talimatlar önceliklidir.'));
    git(0); sonraki();
  }
  function sayfa(UI,id){
    var E=UI.E, ana=document.getElementById('ana');
    var a=id!=null&&id!==''?A[+id]:null; if(a){ ciz(UI,a); return; }
    UI.sayfa('Kısa animasyonlar','Çalışanlara hatırlatma için 20 saniyelik görsel anlatımlar.',[['Eğitim','#egitim']]);
    var g=E('div','ana-izgara'); ana.appendChild(g);
    A.forEach(function(x,k){ var l=E('a','ana-kart'); l.href='#animasyon/'+k; l.appendChild(E('b',null,x.ad)); l.appendChild(E('span',null,x.adim.length+' adım · otomatik oynar')); g.appendChild(l); });
    ana.appendChild(E('p','not','Telefonu ekran yansıtmayla ya da büyük ekranla işbaşı eğitiminde kullanabilirsiniz.'));
  }
  return {sayfa:sayfa,liste:A};
})();
