/* Toolbox (iş başı konuşması): kısa, resimli konu kartları.
   Telefonda kaydırmalı gösterim + A4 yazdırma (resimli sorularla). Hiçbir kaydı YAZMAZ.
   Resimler bu dosyadaki sade çizimlerdir (hazır fotoğraf/telifli görsel yok). Konu verisi: toolboxveri.js */
window.Toolbox=(function(){
  var R='#d0342c',Y='#f2b600',B='#1f5fbf',G='#1e8a4c',D='#222',GR='#4a5560';
  var IK={
    uyari:'<path d="M50 10 L92 85 H8 Z" fill="'+Y+'" stroke="'+D+'" stroke-width="5" stroke-linejoin="round"/><rect x="46" y="38" width="8" height="26" rx="3" fill="'+D+'"/><circle cx="50" cy="73" r="5" fill="'+D+'"/>',
    yasak:'<circle cx="50" cy="50" r="38" fill="#fff" stroke="'+R+'" stroke-width="10"/><path d="M23 77 L77 23" stroke="'+R+'" stroke-width="10"/>',
    zorunlu:'<circle cx="50" cy="50" r="40" fill="'+B+'"/><path d="M30 52 L45 66 L72 36" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>',
    cikis:'<rect x="8" y="22" width="84" height="56" rx="8" fill="'+G+'"/><circle cx="44" cy="38" r="6" fill="#fff"/><path d="M40 46 L32 66 M40 46 L50 58 L58 52 M44 54 L50 70 M40 46 L52 42" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M66 50 H84 M78 43 L85 50 L78 57" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    ilkyardim:'<rect x="10" y="10" width="80" height="80" rx="10" fill="'+G+'"/><path d="M42 24 H58 V42 H76 V58 H58 V76 H42 V58 H24 V42 H42Z" fill="#fff"/>',
    yangin:'<path d="M50 8 C58 28 78 38 74 62 C72 80 60 90 50 90 C38 90 26 80 26 62 C26 48 36 42 40 30 C44 36 46 40 48 44 C52 32 50 20 50 8Z" fill="#e8532b"/><path d="M50 52 C56 62 64 66 60 78 C58 84 54 86 50 86 C44 86 40 82 40 76 C40 66 48 62 50 52Z" fill="'+Y+'"/>',
    elektrik:'<path d="M50 10 L92 85 H8 Z" fill="'+Y+'" stroke="'+D+'" stroke-width="5" stroke-linejoin="round"/><path d="M54 30 L40 56 H50 L44 74 L62 48 H52Z" fill="'+D+'"/>',
    goz:'<path d="M6 50 C24 24 76 24 94 50 C76 76 24 76 6 50Z" fill="#fff" stroke="'+D+'" stroke-width="5"/><circle cx="50" cy="50" r="16" fill="'+B+'"/><circle cx="50" cy="50" r="7" fill="'+D+'"/><rect x="8" y="28" width="84" height="44" rx="20" fill="none" stroke="'+B+'" stroke-width="4" opacity=".55"/>',
    kask:'<path d="M12 62 C12 32 30 18 50 18 C70 18 88 32 88 62Z" fill="'+Y+'" stroke="'+D+'" stroke-width="4"/><rect x="6" y="62" width="88" height="12" rx="5" fill="'+Y+'" stroke="'+D+'" stroke-width="4"/><rect x="44" y="18" width="12" height="44" fill="#d99a00"/>',
    eldiven:'<path d="M28 90 V54 L22 38 C20 31 29 29 32 35 L37 45 V20 C37 13 46 13 46 20 V42 V15 C46 8 55 8 55 15 V42 V20 C55 13 64 13 64 20 V48 L68 38 C70 31 78 34 76 41 L72 64 C70 80 66 90 62 90Z" fill="'+B+'" stroke="'+D+'" stroke-width="3" stroke-linejoin="round"/>',
    merdiven:'<path d="M30 92 L40 8 M70 92 L60 8" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M32 75 H68 M34.4 55 H65.6 M36.8 35 H63.2 M39.2 15 H60.8" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>',
    kayma:'<path d="M26 10 H58 L72 70 H14 Z" fill="'+Y+'" stroke="'+D+'" stroke-width="4" stroke-linejoin="round"/><rect x="36" y="26" width="6" height="18" rx="3" fill="'+D+'"/><circle cx="39" cy="52" r="4" fill="'+D+'"/><circle cx="76" cy="30" r="7" fill="'+GR+'"/><path d="M74 38 L66 56 L84 64 M70 48 L88 46" stroke="'+GR+'" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M8 88 C20 80 30 96 44 88 C58 80 70 96 92 86 V94 H8Z" fill="#4aa3e8"/>',
    makine:'<g transform="translate(50 50)"><g fill="'+GR+'"><rect x="-7" y="-46" width="14" height="16"/><rect x="-7" y="-46" width="14" height="16" transform="rotate(45)"/><rect x="-7" y="-46" width="14" height="16" transform="rotate(90)"/><rect x="-7" y="-46" width="14" height="16" transform="rotate(135)"/><rect x="-7" y="-46" width="14" height="16" transform="rotate(180)"/><rect x="-7" y="-46" width="14" height="16" transform="rotate(225)"/><rect x="-7" y="-46" width="14" height="16" transform="rotate(270)"/><rect x="-7" y="-46" width="14" height="16" transform="rotate(315)"/><circle r="34"/></g><circle r="12" fill="#fff"/></g>',
    elaleti:'<g transform="rotate(-40 50 50)"><rect x="43" y="34" width="14" height="60" rx="6" fill="'+GR+'"/><path d="M30 6 H70 V26 L58 38 H42 L30 26Z" fill="'+GR+'"/><rect x="44" y="4" width="12" height="20" fill="#fff"/></g>',
    soguk:'<g stroke="'+B+'" stroke-width="6" stroke-linecap="round"><path d="M50 8 V92 M14 29 L86 71 M14 71 L86 29"/><path d="M42 16 L50 24 L58 16 M42 84 L50 76 L58 84 M18 38 L28 36 L26 26 M82 62 L72 64 L74 74 M18 62 L28 64 L26 74 M82 38 L72 36 L74 26" fill="none" stroke-width="4"/></g>',
    ilac:'<g transform="rotate(-40 50 50)"><rect x="12" y="34" width="76" height="32" rx="16" fill="#fff"/><path d="M50 34 H72 A16 16 0 0 1 72 66 H50Z" fill="'+R+'"/><rect x="12" y="34" width="76" height="32" rx="16" fill="none" stroke="'+D+'" stroke-width="4"/></g>',
    alkol:'<rect x="42" y="10" width="16" height="24" rx="3" fill="'+G+'"/><path d="M42 32 C28 44 30 52 30 62 V88 H70 V62 C70 52 72 44 58 32Z" fill="'+G+'"/><rect x="34" y="56" width="32" height="20" fill="#fff" opacity=".85"/><circle cx="50" cy="50" r="40" fill="none" stroke="'+R+'" stroke-width="8"/><path d="M22 78 L78 22" stroke="'+R+'" stroke-width="8"/>',
    gozyikama:'<path d="M50 4 C60 18 64 24 64 30 A14 14 0 0 1 36 30 C36 24 40 18 50 4Z" fill="#2b8fe0"/><path d="M24 40 C28 50 24 56 22 62 A8 8 0 0 1 8 62 C8 56 14 50 24 40Z" fill="#2b8fe0" transform="translate(6 -6) scale(.8)"/><path d="M6 76 C24 54 76 54 94 76 C76 98 24 98 6 76Z" fill="#fff" stroke="'+D+'" stroke-width="5"/><circle cx="50" cy="76" r="12" fill="'+B+'"/><circle cx="50" cy="76" r="5" fill="'+D+'"/>',
    toplanma:'<rect x="8" y="8" width="84" height="84" rx="10" fill="'+G+'"/><g fill="#fff"><circle cx="28" cy="34" r="7"/><circle cx="50" cy="34" r="7"/><circle cx="72" cy="34" r="7"/><rect x="21" y="44" width="14" height="22" rx="6"/><rect x="43" y="44" width="14" height="22" rx="6"/><rect x="65" y="44" width="14" height="22" rx="6"/></g><path d="M24 80 H76" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
    rapor:'<rect x="18" y="14" width="64" height="78" rx="6" fill="#fff" stroke="'+D+'" stroke-width="5"/><rect x="36" y="6" width="28" height="16" rx="5" fill="'+GR+'"/><path d="M30 44 H70 M30 58 H70 M30 72 H52" stroke="'+GR+'" stroke-width="5" stroke-linecap="round"/>',
    saniye:'<circle cx="50" cy="56" r="34" fill="#fff" stroke="'+D+'" stroke-width="6"/><rect x="44" y="8" width="12" height="10" rx="2" fill="'+D+'"/><path d="M50 56 V32" stroke="'+R+'" stroke-width="6" stroke-linecap="round"/><path d="M50 56 L64 64" stroke="'+D+'" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="56" r="5" fill="'+D+'"/>',
    sifir:'<circle cx="50" cy="50" r="42" fill="'+G+'"/><text x="50" y="68" font-size="56" text-anchor="middle" fill="#fff" font-weight="700" font-family="Arial,sans-serif">0</text>',
    kutu:'<path d="M14 40 L50 26 L86 40 V80 L50 92 L14 80Z" fill="#c8924d" stroke="'+D+'" stroke-width="4" stroke-linejoin="round"/><path d="M14 40 L50 54 L86 40 M50 54 V92" stroke="'+D+'" stroke-width="4" fill="none"/><path d="M50 4 V22 M42 12 L50 4 L58 12" stroke="'+G+'" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    bariyer:'<rect x="10" y="30" width="8" height="62" fill="'+GR+'"/><rect x="82" y="30" width="8" height="62" fill="'+GR+'"/><rect x="18" y="38" width="64" height="18" fill="#fff"/><path d="M22 38 H34 L26 56 H14Z M44 38 H56 L48 56 H36Z M66 38 H78 L70 56 H58Z" fill="'+R+'"/><rect x="18" y="38" width="64" height="18" fill="none" stroke="'+R+'" stroke-width="3"/>',
    kazi:'<rect x="4" y="38" width="92" height="56" fill="#b98550"/><path d="M26 38 H74 L66 82 H34Z" fill="#4b3320"/><path d="M4 38 H96" stroke="'+D+'" stroke-width="4"/><path d="M14 16 L26 38 M50 12 L50 38 M86 16 L74 38" stroke="'+R+'" stroke-width="5"/><rect x="8" y="12" width="84" height="8" fill="'+Y+'" stroke="'+D+'" stroke-width="3"/>',
    forklift:'<rect x="30" y="34" width="44" height="34" rx="4" fill="'+Y+'" stroke="'+D+'" stroke-width="4"/><path d="M36 34 V18 H68 V34" fill="none" stroke="'+D+'" stroke-width="5"/><rect x="10" y="12" width="8" height="66" fill="'+GR+'"/><path d="M10 74 H4 M18 66 H32" stroke="'+GR+'" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="76" r="10" fill="'+D+'"/><circle cx="68" cy="76" r="10" fill="'+D+'"/><circle cx="40" cy="76" r="4" fill="#ccc"/><circle cx="68" cy="76" r="4" fill="#ccc"/>',
    el:'<path d="M30 90 V52 L24 38 C22 32 30 30 33 36 L38 46 V20 C38 14 46 14 46 20 V42 V16 C46 10 54 10 54 16 V42 V20 C54 14 62 14 62 20 V46 L66 38 C68 32 76 35 74 41 L70 62 C68 78 64 90 60 90Z" fill="#f1c9a5" stroke="'+D+'" stroke-width="3" stroke-linejoin="round"/>',
    kisi:'<circle cx="50" cy="26" r="14" fill="#f1c9a5" stroke="'+D+'" stroke-width="3"/><path d="M24 90 V62 C24 46 36 42 50 42 C64 42 76 46 76 62 V90Z" fill="'+B+'" stroke="'+D+'" stroke-width="3"/>',
    onay:'<circle cx="50" cy="50" r="44" fill="'+G+'"/><path d="M26 52 L43 68 L75 34" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
    hata:'<circle cx="50" cy="50" r="44" fill="'+R+'"/><path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" stroke-width="10" stroke-linecap="round"/>',
    termo:'<rect x="40" y="8" width="20" height="56" rx="10" fill="#fff" stroke="'+D+'" stroke-width="5"/><circle cx="50" cy="74" r="17" fill="'+B+'" stroke="'+D+'" stroke-width="5"/><rect x="46" y="30" width="8" height="44" fill="'+B+'"/><path d="M68 20 H80 M68 34 H76 M68 48 H80" stroke="'+GR+'" stroke-width="4" stroke-linecap="round"/>',
    soru:'<circle cx="50" cy="50" r="42" fill="'+B+'"/><text x="50" y="68" font-size="56" text-anchor="middle" fill="#fff" font-weight="700" font-family="Arial,sans-serif">?</text>',
    sarkis:'<path d="M20 20 H80 M30 20 V70 M70 20 V70" stroke="'+GR+'" stroke-width="6" stroke-linecap="round"/><path d="M30 70 H70" stroke="'+GR+'" stroke-width="6"/>'
  };
  function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function ik(k,w){ w=w||64; return '<svg viewBox="0 0 100 100" width="'+w+'" height="'+w+'" role="img" aria-label="'+esc(k)+'" xmlns="http://www.w3.org/2000/svg">'+(IK[k]||IK.uyari)+'</svg>'; }

  var HARF=['A','B','C','D'];
  var SK=[['Tümü',''],['Mağaza / giyim','magaza'],['Yemek / mutfak','yemek'],['Sanayi / şantiye','sanayi']];
  function veri(){ return (window.ToolboxVeri&&window.ToolboxVeri.konular)||[]; }
  function bul(id){ var K=veri(); for(var i=0;i<K.length;i++) if(K[i].id===id) return K[i]; return null; }

  /* ---------- liste ---------- */
  function liste(UI){
    var E=UI.E, ana=document.getElementById('ana');
    UI.sayfa('Toolbox (iş başı konuşması)','Konuyu seç: telefonda kaydır, ya da A4 yazdır. Her konuda resim, kısa anlatım ve resimli sorular var.',[['Eğitim','#egitim']]);
    var lf=E('label','form-alan'); lf.appendChild(E('span',null,'Kime / nerede')); var sf=document.createElement('select');
    SK.forEach(function(x,i){ var o=E('option',null,x[0]); o.value=String(i); sf.appendChild(o); }); lf.appendChild(sf); ana.appendChild(lf);
    var g=E('div','ana-izgara'); ana.appendChild(g);
    function ciz(){ g.textContent=''; var f=SK[+sf.value][1];
      veri().filter(function(k){ return !f||k.s.indexOf('hepsi')>=0||k.s.indexOf(f)>=0; }).forEach(function(k){
        var a=E('a','ana-kart'); a.href='#toolbox/'+k.id; a.style.cssText+=';display:flex;flex-direction:row;align-items:center;gap:12px;text-align:left';
        var im=E('span'); im.innerHTML=ik(k.i,48); im.style.flex='0 0 48px'; a.appendChild(im);
        var tx=E('span'); tx.appendChild(E('b',null,k.ad)); tx.appendChild(E('br')); tx.appendChild(E('span',null,k.md.length+' madde · '+k.q.length+' resimli soru')); a.appendChild(tx); g.appendChild(a); }); }
    sf.addEventListener('change',ciz); ciz();
    ana.appendChild(E('p','not','Metinler kısa özetlerdir; firmaya özel durum için eğitimi veren uzman kontrol eder. Hiçbir şey kaydedilmez.'));
  }

  /* ---------- telefon gösterimi ---------- */
  function slaytlar(k){
    var S=[{t:'kapak'}];
    k.md.forEach(function(m,i){ S.push({t:'madde',n:i+1,ik:m[0],x:m[1]}); });
    S.push({t:'dy'});
    k.q.forEach(function(q,i){ S.push({t:'soru',n:i+1,q:q,qi:i}); });
    S.push({t:'son'});
    return S;
  }
  function kart(UI,k,s,durum){
    var E=UI.E, c=E('div','ana-oge'); c.style.display='block'; c.style.textAlign='center'; c.style.minHeight='340px';
    function buyuk(i){ var d=E('div'); d.innerHTML=ik(i,150); d.style.margin='6px auto'; return d; }
    if(s.t==='kapak'){ c.appendChild(buyuk(k.i)); var b=E('b',null,k.ad); b.style.fontSize='1.4em'; c.appendChild(b); c.appendChild(E('p',null,k.oz)); }
    else if(s.t==='madde'){ c.appendChild(E('span','not','Madde '+s.n+' / '+k.md.length)); c.appendChild(buyuk(s.ik)); var p=E('p',null,s.x); p.style.fontSize='1.25em'; p.style.lineHeight='1.4'; c.appendChild(p); }
    else if(s.t==='dy'){ var h=E('b',null,'Doğru mu, yanlış mı?'); c.appendChild(h); var g=E('div'); g.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px';
      k.dy.forEach(function(x){ var d=E('div'); d.style.cssText='border:3px solid '+(x[0]?G:R)+';border-radius:10px;padding:8px;position:relative'; d.innerHTML=ik(x[1],60); var bd=E('span'); bd.innerHTML=ik(x[0]?'onay':'hata',24); bd.style.cssText='position:absolute;top:4px;right:4px'; d.appendChild(bd); var t=E('div',null,x[2]); t.style.fontSize='.92em'; d.appendChild(t); g.appendChild(d); }); c.appendChild(g); }
    else if(s.t==='soru'){ c.appendChild(E('span','not','Soru '+s.n+' / '+k.q.length)); if(s.q.i){ var im=E('div'); im.innerHTML=ik(s.q.i,110); c.appendChild(im); } var q=E('p',null,s.q.s); q.style.cssText='font-weight:700;font-size:1.15em'; c.appendChild(q);
      var gr=E('div'); gr.style.cssText='display:grid;gap:8px;margin-top:8px'; var gorsel=s.q.o.some(function(o){ return o[1]; }); if(gorsel) gr.style.gridTemplateColumns='repeat('+s.q.o.length+',1fr)';
      var fb=E('p','not',''); var cevap=durum.cevap;
      s.q.o.forEach(function(o,oi){ var bt=E('button','dugme'); bt.type='button'; bt.style.cssText='display:block;width:100%;text-align:center;padding:8px'; if(o[1]){ var d=E('div'); d.innerHTML=ik(o[1],64); bt.appendChild(d); } bt.appendChild(E('span',null,(o[1]?'':HARF[oi]+') ')+o[0]));
        function boya(){ if(cevap[s.qi]==null) return; if(oi===s.q.d) bt.style.cssText+=';border:3px solid '+G+';background:#e6f4ec'; else if(cevap[s.qi]===oi) bt.style.cssText+=';border:3px solid '+R+';background:#fbeaea'; }
        bt.addEventListener('click',function(){ if(cevap[s.qi]!=null) return; cevap[s.qi]=oi; Array.prototype.forEach.call(gr.children,function(x,xi){ if(xi===s.q.d) x.style.cssText+=';border:3px solid '+G+';background:#e6f4ec'; else if(xi===oi) x.style.cssText+=';border:3px solid '+R+';background:#fbeaea'; }); fb.textContent=oi===s.q.d?'Doğru.':'Yanlış. Doğru cevap işaretli.'; });
        gr.appendChild(bt); boya(); });
      c.appendChild(gr); c.appendChild(fb); if(cevap[s.qi]!=null) fb.textContent=cevap[s.qi]===s.q.d?'Doğru.':'Yanlış. Doğru cevap işaretli.'; }
    else if(s.t==='son'){ var d=0; k.q.forEach(function(q,i){ if(durum.cevap[i]===q.d) d++; }); c.appendChild(buyuk('onay')); var b2=E('b',null,'Konu bitti'); b2.style.fontSize='1.3em'; c.appendChild(b2); c.appendChild(E('p',null,'Sorulardan doğru: '+d+' / '+k.q.length)); var a=E('a','dugme ana','Katılım formu hazırla'); a.href='#katilim'; c.appendChild(a); }
    return c;
  }

  function yazdir(k,cevapli){
    var w=window.open('','_blank'); if(!w){ alert('Açılır pencereye izin ver.'); return; }
    var h='<meta charset="utf-8"><title>'+esc(k.ad)+'</title><style>@page{size:A4;margin:12mm}body{font-family:Arial,sans-serif;font-size:14px;color:#111}section{page-break-after:always}h1{font-size:26px;color:#0b4f8a;margin:0}.ust{display:flex;align-items:center;gap:16px;border-bottom:3px solid #0b4f8a;padding-bottom:8px;margin-bottom:10px}.oz{font-size:16px;margin:6px 0 12px}.md{display:flex;align-items:center;gap:12px;margin:8px 0;font-size:16px}.md svg{flex:0 0 52px}.dy{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}.dy div{border:3px solid;border-radius:8px;padding:6px;text-align:center;font-size:12px;position:relative}.dy .d{border-color:#1e8a4c}.dy .y{border-color:#d0342c}.dy .b{position:absolute;top:2px;right:2px}.imza{margin-top:14px;font-size:12px;color:#444}.so{margin:12px 0;page-break-inside:avoid}.so b{font-size:15px}.sec{display:flex;gap:10px;margin-top:6px}.sec div{flex:1;border:1px solid #888;border-radius:8px;padding:6px;text-align:center;font-size:13px}.sec div.dg{border:3px solid #1e8a4c;background:#e6f4ec}.cv{font-size:12px;color:#444;margin-top:8px}</style>';
    h+='<section><div class="ust">'+ik(k.i,90)+'<div><h1>'+esc(k.ad)+'</h1><div>Tarih: ____/____/______ &nbsp; Yer: ______________ &nbsp; Anlatan: ______________</div></div></div><p class="oz"><b>'+esc(k.oz)+'</b></p>';
    k.md.forEach(function(m){ h+='<div class="md">'+ik(m[0],52)+'<span>'+esc(m[1])+'</span></div>'; });
    h+='<div class="dy">'+k.dy.map(function(x){ return '<div class="'+(x[0]?'d':'y')+'"><span class="b">'+ik(x[0]?'onay':'hata',22)+'</span>'+ik(x[1],52)+'<br>'+esc(x[2])+'</div>'; }).join('')+'</div>';
    h+='<p class="imza">Katılanların adı soyadı ve imzası için “Toolbox eğitim katılım tutanağı” kullanılır.</p></section>';
    h+='<section><div class="ust">'+ik('soru',60)+'<div><h1>'+esc(k.ad)+' — Sorular</h1><div>Ad Soyad: ________________________ &nbsp; Tarih: ____/____/______</div></div></div>';
    k.q.forEach(function(q,i){ h+='<div class="so"><b>'+(i+1)+'. '+esc(q.s)+'</b>'+(q.i?'<div>'+ik(q.i,70)+'</div>':'')+'<div class="sec">'+q.o.map(function(o,oi){ return '<div'+(cevapli&&oi===q.d?' class="dg"':'')+'>'+(o[1]?ik(o[1],56)+'<br>':'')+HARF[oi]+') '+esc(o[0])+'</div>'; }).join('')+'</div></div>'; });
    if(cevapli) h+='<p class="cv">Doğru cevaplar: '+k.q.map(function(q,i){ return (i+1)+'-'+HARF[q.d]; }).join(' &nbsp; ')+'</p>';
    h+='</section>';
    w.document.write(h); w.document.close(); setTimeout(function(){ w.print(); },500);
  }

  function konu(UI,id){
    var E=UI.E, ana=document.getElementById('ana'), k=bul(id);
    if(!k){ liste(UI); return; }
    UI.sayfa(k.ad,'',[['Toolbox konuları','#toolbox']]);
    var S=slaytlar(k), no=0, durum={cevap:[]}, kap=E('div'); ana.appendChild(kap);
    var say=E('p','not',''), bar=E('div','satir'), geri=E('button','dugme','‹ Önceki'), ileri=E('button','dugme ana','Sonraki ›'); geri.type=ileri.type='button';
    bar.appendChild(geri); bar.appendChild(ileri);
    function goster(){ kap.textContent=''; kap.appendChild(kart(UI,k,S[no],durum)); say.textContent=(no+1)+' / '+S.length; geri.disabled=no===0; ileri.disabled=no===S.length-1; }
    geri.addEventListener('click',function(){ if(no>0){ no--; goster(); } });
    ileri.addEventListener('click',function(){ if(no<S.length-1){ no++; goster(); } });
    var x0=null; kap.addEventListener('touchstart',function(e){ x0=e.touches[0].clientX; },{passive:true});
    kap.addEventListener('touchend',function(e){ if(x0==null) return; var dx=e.changedTouches[0].clientX-x0; x0=null; if(Math.abs(dx)<60) return; if(dx<0&&no<S.length-1){ no++; goster(); } else if(dx>0&&no>0){ no--; goster(); } },{passive:true});
    ana.appendChild(say); ana.appendChild(bar); goster();
    var b2=E('div','satir'); b2.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin-top:8px'; ana.appendChild(b2);
    var lc=E('label'); var cc=document.createElement('input'); cc.type='checkbox'; cc.checked=true; lc.appendChild(cc); lc.appendChild(document.createTextNode(' Yazdırmada doğru cevaplar işaretli olsun')); ana.appendChild(lc);
    var pr=E('button','dugme','A4 yazdır (konu + resimli sorular)'); pr.type='button'; pr.addEventListener('click',function(){ yazdir(k,cc.checked); });
    var kt=E('a','dugme','Katılım formu hazırla'); kt.href='#katilim'; b2.appendChild(pr); b2.appendChild(kt);
  }
  return {liste:liste,konu:konu,ik:ik,IK:IK};
})();
