/* Talimatlar alanı: liste + arama, ayrıntı, A4 yazdırma (işyeri adı, tarih ve tebliğ/imza listesiyle). Hiçbir şey kaydedilmez. */
window.Talimat=(function(){
  function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function veri(){ return (window.TalimatVeri&&window.TalimatVeri.konular)||[]; }
  function liste(UI){
    var E=UI.E, ana=document.getElementById('ana');
    UI.sayfa('Talimatlar','Ziyarette tebliğ edilecek iş ve ekipman talimatları. Seçin, işyeri adını yazın, A4 yazdırın; imza listesi sayfada gelir.',[['Eğitim','#egitim']]);
    var K=veri();
    if(!K.length){ ana.appendChild(E('p','not','Henüz talimat eklenmedi. Talimat belgeleri geldikçe buraya eklenir. Eğitim notu ya da toolbox niteliğindekiler Toolbox bölümünde durur.')); var g0=UI.izgara(); UI.kutu(g0,{ad:'İSG talimatı ve taahhütname',alt:'kişi başına; Personel evrakları',href:'#evrak'}); UI.kutu(g0,{ad:'Toolbox',alt:'iş başı konuşmaları',href:'#toolbox'}); return; }
    var la=E('label','form-alan'); la.appendChild(E('span',null,'Talimat ara')); var ara=document.createElement('input'); ara.type='search'; ara.placeholder='Örn. forklift, merdiven'; la.appendChild(ara); ana.appendChild(la);
    var g=E('div'); ana.appendChild(g);
    function ciz(){ g.textContent=''; var a=ara.value.trim().toLocaleLowerCase('tr'), kat={}; K.forEach(function(k){ if(a&&(k.ad+' '+(k.amac||'')).toLocaleLowerCase('tr').indexOf(a)<0) return; (kat[k.kat||'Genel']=kat[k.kat||'Genel']||[]).push(k); });
      Object.keys(kat).sort().forEach(function(c){ var d=document.createElement('details'); d.className='depo-grup'; d.open=!!a; var s=E('summary',null,c+' ('+kat[c].length+')'); d.appendChild(s); var iz=UI.izgara(); d.appendChild(iz); g.appendChild(d); kat[c].forEach(function(k){ UI.kutu(iz,{ad:k.ad,alt:(k.md||[]).length+' madde',href:'#talimat/'+k.id}); }); }); }
    ara.addEventListener('input',ciz); ciz();
  }
  function konu(UI,id){
    var E=UI.E, ana=document.getElementById('ana'), k=veri().filter(function(x){ return x.id===id; })[0];
    if(!k){ location.replace('#talimat'); return; }
    UI.sayfa(k.ad,'Talimat',[['Talimatlar','#talimat']]);
    if(k.amac) { ana.appendChild(E('h2',null,'Amaç')); ana.appendChild(E('p',null,k.amac)); }
    if(k.kapsam) { ana.appendChild(E('h2',null,'Kapsam')); ana.appendChild(E('p',null,k.kapsam)); }
    ana.appendChild(E('h2',null,'Kurallar')); var ol=document.createElement('ol'); (k.md||[]).forEach(function(m){ ol.appendChild(E('li',null,m)); }); ana.appendChild(ol);
    if((k.yasak||[]).length){ ana.appendChild(E('h2',null,'Yasaklar')); var ul=document.createElement('ul'); k.yasak.forEach(function(m){ ul.appendChild(E('li',null,m)); }); ana.appendChild(ul); }
    if(k.kkd){ ana.appendChild(E('h2',null,'Kişisel koruyucu donanım')); ana.appendChild(E('p',null,k.kkd)); }
    if(k.sorumlu){ ana.appendChild(E('h2',null,'Sorumluluk')); ana.appendChild(E('p',null,k.sorumlu)); }
    var li=E('label','form-alan'); li.appendChild(E('span',null,'İşyeri / mağaza adı (yazdırmada başlığa gelir)')); var iy=document.createElement('input'); iy.type='text'; li.appendChild(iy); ana.appendChild(li);
    var b=E('button','btn primary','A4 yazdır (imza listesiyle)'); b.type='button'; b.addEventListener('click',function(){ yazdir(k,iy.value.trim()); }); ana.appendChild(b);
  }
  function yazdir(k,iy){
    var w=window.open('','_blank'); if(!w){ alert('Açılır pencereye izin ver.'); return; }
    function bol(b,L,tag){ return L&&L.length?'<h2>'+b+'</h2><'+tag+'>'+L.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('')+'</'+tag+'>':''; }
    var h='<meta charset="utf-8"><title>'+esc(k.ad)+'</title><style>@page{size:A4;margin:14mm}body{font-family:Arial,sans-serif;font-size:13.5px;color:#111}h1{font-size:22px;border-bottom:3px solid #0b4f8a;padding-bottom:6px}h2{font-size:15px;color:#0b4f8a;margin:12px 0 4px}li{margin:3px 0}table{width:100%;border-collapse:collapse;margin-top:8px}td,th{border:1px solid #444;padding:6px;height:22px;text-align:left}.gr{page-break-before:always}</style>';
    h+='<h1>'+esc(k.ad)+'</h1><p>İşyeri: <b>'+(iy?esc(iy):'________________________________')+'</b> &nbsp; Tarih: ____/____/______</p>';
    if(k.amac) h+='<h2>Amaç</h2><p>'+esc(k.amac)+'</p>'; if(k.kapsam) h+='<h2>Kapsam</h2><p>'+esc(k.kapsam)+'</p>';
    h+=bol('Kurallar',k.md,'ol')+bol('Yasaklar',k.yasak,'ul'); if(k.kkd) h+='<h2>Kişisel koruyucu donanım</h2><p>'+esc(k.kkd)+'</p>'; if(k.sorumlu) h+='<h2>Sorumluluk</h2><p>'+esc(k.sorumlu)+'</p>';
    h+='<h2>Tebliğ / okudum, anladım</h2><table><tr><th style="width:6%">No</th><th>Ad soyad</th><th style="width:22%">Görevi</th><th style="width:22%">İmza</th></tr>';
    for(var i=1;i<=14;i++) h+='<tr><td>'+i+'</td><td></td><td></td><td></td></tr>'; h+='</table><p>Talimatı veren: ______________________ &nbsp; İmza: ____________</p>';
    w.document.write(h); w.document.close(); setTimeout(function(){ w.print(); },500);
  }
  return {liste:liste,konu:konu};
})();
