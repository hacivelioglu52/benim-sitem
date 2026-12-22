/* Talimattan otomatik eğitim slaytı. Talimat verisinden (amaç, kapsam, kurallar, yasaklar, KKD, sorumlu) üretilir; hiçbir şey kaydedilmez.
   Gösteri: tam ekran (ok tuşları, kaydırma, düğmeler). PDF: yatay A4, her slayt bir sayfa (yazdırma penceresi).
   Renkler Sağlık ve Güvenlik İşaretleri anlayışına yakındır: mavi zorunlu/yapılacak, kırmızı yasak, sarı uyarı, yeşil güvenli. */
window.TalimatSlayt=(function(){
  function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function bugun(){ var d=new Date(); return ('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+d.getFullYear(); }
  /* Maddeleri okunur bir slayt boyuna böler: en çok 4 madde, yaklaşık 420 karakter */
  function bol(L,en,top){ var out=[], cur=[], n=0; (L||[]).forEach(function(m){ if(cur.length&&(cur.length>=(en||4)||n+m.length>(top||420))){ out.push(cur); cur=[]; n=0; } cur.push(m); n+=m.length; }); if(cur.length) out.push(cur); return out; }
  /* Slayt listesi: {t:tür, ba:başlık, ...}. Saf işlev (ekrana dokunmaz), denenebilir. */
  function kur(k,isim,kisiler){
    var S=[], kat=k.kat||'Talimat';
    S.push({t:'kapak',ba:k.ad,alt:kat,isim:isim||'',tarih:bugun()});
    if(k.amac||k.kapsam) S.push({t:'amac',ba:'Bu talimat neden var?',amac:k.amac||'',kapsam:k.kapsam||''});
    var md=bol(k.md,3,380), no=0;
    md.forEach(function(g,i){ S.push({t:'yap',ba:'Yapılacaklar'+(md.length>1?' ('+(i+1)+'/'+md.length+')':''),satir:g,baslangic:no+1}); no+=g.length; });
    var ya=bol(k.yasak,4,420);
    ya.forEach(function(g,i){ S.push({t:'yasak',ba:'Yasaklar'+(ya.length>1?' ('+(i+1)+'/'+ya.length+')':''),satir:g}); });
    if(k.kkd||k.sorumlu) S.push({t:'kkd',ba:'Koruyucu donanım ve sorumluluk',kkd:k.kkd||'',sorumlu:k.sorumlu||''});
    S.push({t:'soru',ba:'Hatırlayalım',satir:['Bu talimatta işinize en çok dokunan kural hangisi?','Bu kurala uymanın zor olduğu bir an oldu mu? Neden?','Eksik ya da tehlikeli bir durum görürseniz kime, nasıl haber verirsiniz?','Talimattaki yasaklardan birini kendi sözlerinizle anlatır mısınız?']});
    var kl=(kisiler||[]).filter(function(p){ return p&&p.ad; });
    S.push({t:'katilim',ba:'Katılım',isim:isim||'',kisiler:kl});
    return S;
  }
  var RENK={kapak:'#0b4f8a',amac:'#0b4f8a',yap:'#0b4f8a',yasak:'#b00020',kkd:'#b58100',soru:'#1b7a3d',katilim:'#455a64'};
  var SIM={yap:'✔',yasak:'✕',kkd:'⚠',soru:'?',katilim:'✍',amac:'ℹ',kapak:''};
  /* Bir slaytın gövdesi (HTML dizgisi). boy: 'ekran' ya da 'yazi' sınıfı CSS'ten gelir. */
  function govde(s,toplam,i){
    var h='<div class="sl-bas" style="background:'+RENK[s.t]+'"><span class="sl-sim">'+SIM[s.t]+'</span><span class="sl-ba">'+esc(s.ba)+'</span></div><div class="sl-ic">';
    if(s.t==='kapak') h+='<div class="sl-kapak"><div class="sl-kat">'+esc(s.alt)+'</div><div class="sl-baslik">'+esc(s.ba)+'</div><div class="sl-alt">'+(s.isim?esc(s.isim)+' · ':'')+'Eğitim ve hatırlatma · '+esc(s.tarih)+'</div></div>';
    else if(s.t==='amac') h+=(s.amac?'<h3>Amaç</h3><p>'+esc(s.amac)+'</p>':'')+(s.kapsam?'<h3>Kimler için?</h3><p>'+esc(s.kapsam)+'</p>':'');
    else if(s.t==='yap') h+='<ol start="'+s.baslangic+'" class="sl-yap">'+s.satir.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('')+'</ol>';
    else if(s.t==='yasak') h+='<ul class="sl-yasak">'+s.satir.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('')+'</ul>';
    else if(s.t==='kkd') h+=(s.kkd?'<h3>Koruyucu donanım</h3><p>'+esc(s.kkd)+'</p>':'')+(s.sorumlu?'<h3>Sorumluluk</h3><p>'+esc(s.sorumlu)+'</p>':'');
    else if(s.t==='soru') h+='<ul class="sl-soru">'+s.satir.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('')+'</ul>';
    else if(s.t==='katilim') h+='<p>Eğitime katılanlar katılım listesini imzalar.</p>'+(s.kisiler.length?'<h3>Katılması beklenenler ('+s.kisiler.length+')</h3><p class="sl-kisi">'+s.kisiler.map(function(p){ return esc(p.ad)+(p.gorev?' <span>('+esc(p.gorev)+')</span>':''); }).join(' · ')+'</p>':'<p>Katılımcı adları imza listesine elle yazılır.</p>');
    return h+'</div><div class="sl-alt2">'+(i+1)+' / '+toplam+(s.t==='kapak'||!s.isim?'':' · '+esc(s.isim))+'</div>';
  }
  var CSS='.sl{box-sizing:border-box;display:flex;flex-direction:column;background:#fff;color:#111;font-family:Arial,Helvetica,sans-serif}'
   +'.sl-bas{display:flex;align-items:center;gap:.5em;color:#fff;padding:.5em .9em;font-weight:bold}'
   +'.sl-sim{font-size:1.5em;min-width:1.2em;text-align:center}.sl-ba{font-size:1.5em}'
   +'.sl-ic{flex:1;padding:.9em 1.2em;font-size:1.25em;line-height:1.4;overflow:hidden}'
   +'.sl-ic h3{margin:.4em 0 .15em;color:#0b4f8a;font-size:1em}.sl-ic p{margin:.15em 0 .5em}'
   +'.sl-yap li,.sl-yasak li,.sl-soru li{margin:.55em 0;padding-left:.2em}.sl-yap{padding-left:1.4em;font-size:1.1em}'
   +'.sl-yasak{list-style:none;padding:0;font-size:1.1em}.sl-yasak li{border-left:.3em solid #b00020;padding:.3em .6em;background:#fdecee}'
   +'.sl-soru{font-size:1.05em}.sl-kisi{font-size:.85em}.sl-kisi span{color:#555}'
   +'.sl-kapak{text-align:center;padding-top:6%}.sl-kat{font-size:1em;color:#555;text-transform:uppercase;letter-spacing:.1em}.sl-baslik{font-size:2.2em;font-weight:bold;color:#0b4f8a;margin:.35em 0;line-height:1.2}.sl-alt{color:#444}'
   +'.sl-alt2{padding:.3em .9em;font-size:.75em;color:#666;text-align:right}';
  function ac(k,isim,kisiler){
    var S=kur(k,isim,kisiler), i=0, kap=document.createElement('div');
    kap.style.cssText='position:fixed;inset:0;z-index:99999;background:#10202f;display:flex;flex-direction:column';
    kap.innerHTML='<style>'+CSS+'.sl-ek{flex:1;margin:2vh 2vw;font-size:4.2vmin;min-height:0}@media(min-aspect-ratio:1/1){.sl-ek{font-size:3.4vmin}}.sl-tb{display:flex;align-items:center;gap:8px;padding:0 2vw 1.5vh;color:#fff}.sl-tb button{border:0;border-radius:8px;padding:10px 16px;font-size:16px;background:#2c4a66;color:#fff}.sl-tb .bos{flex:1}</style><div class="sl sl-ek"></div><div class="sl-tb"><button type="button" data-a="on">◀ Geri</button><button type="button" data-a="ileri">İleri ▶</button><span class="bos"></span><button type="button" data-a="tam">Tam ekran</button><button type="button" data-a="kapat">Kapat ✕</button></div>';
    document.body.appendChild(kap);
    var ek=kap.querySelector('.sl-ek');
    function goster(){ ek.innerHTML=govde(S[i],S.length,i); }
    function git(d){ i=Math.max(0,Math.min(S.length-1,i+d)); goster(); }
    function kapat(){ document.removeEventListener('keydown',tus); if(document.fullscreenElement&&document.exitFullscreen){ try{ document.exitFullscreen(); }catch(e){} } if(kap.parentNode) kap.parentNode.removeChild(kap); }
    function tus(e){ if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown') { e.preventDefault(); git(1); } else if(e.key==='ArrowLeft'||e.key==='PageUp') git(-1); else if(e.key==='Escape') kapat(); }
    document.addEventListener('keydown',tus);
    kap.addEventListener('click',function(e){ var a=e.target&&e.target.getAttribute&&e.target.getAttribute('data-a'); if(a==='on') git(-1); else if(a==='ileri') git(1); else if(a==='kapat') kapat(); else if(a==='tam'){ try{ if(kap.requestFullscreen) kap.requestFullscreen(); }catch(x){} } });
    var x0=null; ek.addEventListener('touchstart',function(e){ x0=e.touches[0].clientX; },{passive:true}); ek.addEventListener('touchend',function(e){ if(x0==null) return; var d=e.changedTouches[0].clientX-x0; if(Math.abs(d)>50) git(d<0?1:-1); x0=null; },{passive:true});
    goster();
  }
  function pdf(k,isim,kisiler){
    var S=kur(k,isim,kisiler), w=window.open('','_blank'); if(!w){ alert('Açılır pencereye izin ver.'); return; }
    var h='<meta charset="utf-8"><title>'+esc(k.ad)+' - slayt</title><style>@page{size:A4 landscape;margin:0}html,body{margin:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}'+CSS+'.sl{width:297mm;height:209mm;font-size:7mm;page-break-after:always;break-after:page;overflow:hidden}.sl:last-child{page-break-after:auto;break-after:auto}</style>';
    h+=S.map(function(s,i){ return '<div class="sl">'+govde(s,S.length,i)+'</div>'; }).join('');
    w.document.write(h); w.document.close(); setTimeout(function(){ w.print(); },600);
  }
  return {kur:kur,ac:ac,pdf:pdf,govde:govde,CSS:CSS};
})();
