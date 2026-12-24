/* Temel İSG mikro eğitim programı: küçük modüller, oturum süresi, "anlatıldı" takibi.
   Konu içerikleri mikroveri.js + egitimicerik.js. Kaydı yalnız bu cihazda (kigu-temel-v1) tutar; Teksen'e yazmaz. */
window.TemelProgram=(function(){
  var KEY='kigu-temel-v1';
  function oku(){ try{ return JSON.parse(localStorage.getItem(KEY)||'{}')||{}; }catch(e){ return {}; } }
  function yaz(o){ try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} }
  function tr(iso){ var m=/^(\d{4})-(\d\d)-(\d\d)/.exec(iso||''); return m?m[3]+'.'+m[2]+'.'+m[1]:''; }
  function bugun(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  var GR=[['Genel','Genel konular'],['Sağlık','Sağlık konuları'],['Teknik','Teknik konular']];

  function sayfa(UI){
    var E=UI.E, ana=document.getElementById('ana'), L=window.EgitimIcerik.mikro(), kay=oku(), sec={};
    var an=window.Animasyon?window.Animasyon.liste:[];
    UI.sayfa('Temel İSG · küçük konular','Sekiz saatlik tek ders yerine 5-10 dakikalık modüller. İstediğiniz modülleri seçin, anlatın, işaretleyin.',[['Eğitim','#egitim']]);
    var ust=E('div','ana-oge'), ob=E('b',null,''), os=E('span',null,''); ust.appendChild(ob); ust.appendChild(os); ana.appendChild(ust);
    var isl=E('div','satir');
    var bF=E('button','dugme ana','Seçilenler için katılım formu'); bF.type='button';
    var bK=E('button','dugme','Seçilen konuları kopyala'); bK.type='button';
    isl.appendChild(bF); isl.appendChild(bK); ana.appendChild(isl);
    var dur=E('p','not',''); ana.appendChild(dur);
    function secili(){ return L.filter(function(k){ return sec[k.id]; }); }
    function ozet(){
      var s=secili(), t=s.reduce(function(a,k){ return a+k.dk; },0), yap=L.filter(function(k){ return (kay[k.id]||[]).length; }).length;
      ob.textContent='Seçili: '+s.length+' modül · '+t+' dakika';
      os.textContent='Anlatılan: '+yap+' / '+L.length+' modül'+(s.length?'':' · Önce aşağıdan modül işaretleyin');
    }
    GR.forEach(function(g){
      var M=L.filter(function(k){ return k.grup===g[0]; }); if(!M.length) return;
      ana.appendChild(E('h2',null,g[1]+' ('+M.reduce(function(a,k){ return a+k.dk; },0)+' dk)'));
      M.forEach(function(k){
        var kart=E('div','ana-oge'), r=E('label','satir'), c=document.createElement('input'); c.type='checkbox'; c.style.cssText='width:auto;margin-right:8px';
        c.addEventListener('change',function(){ sec[k.id]=c.checked; ozet(); });
        r.appendChild(c); r.appendChild(E('b',null,k.ad+' · '+k.dk+' dk')); kart.appendChild(r);
        var son=(kay[k.id]||[]).slice(-1)[0];
        var d=E('span',null,k.sl.length+' slayt · '+(k.uyg?'etkinlik · ':'')++k.q.length+' soru'+(son?' · son anlatılış: '+tr(son):'')); kart.appendChild(d);
        var b=E('div','satir'); b.style.cssText='flex-wrap:wrap;gap:8px';
        var a1=E('a','dugme','Aç'); a1.href='#icerik/'+k.id; b.appendChild(a1);
        (k.anim||[]).forEach(function(i){ if(an[i]){ var a2=E('a','dugme','▶ '+an[i].ad.split(':')[0]); a2.href='#animasyon/'+i; b.appendChild(a2); } });
        var y=E('button','dugme','Anlatıldı'); y.type='button';
        y.addEventListener('click',function(){ var t=bugun(); kay[k.id]=(kay[k.id]||[]).filter(function(x){ return x!==t; }).concat([t]); yaz(kay); d.textContent=d.textContent.replace(/ · son anlatılış:.*$/,'')+' · son anlatılış: '+tr(t); ozet(); });
        b.appendChild(y);
        if((kay[k.id]||[]).length){ var gz=E('button','dugme','Geri al'); gz.type='button'; gz.addEventListener('click',function(){ kay[k.id]=[]; yaz(kay); sayfa(UI); }); b.appendChild(gz); }
        kart.appendChild(b); ana.appendChild(kart);
      });
    });
    ana.appendChild(E('h2',null,'İşe özgü konular'));
    var oz=E('div','ana-oge'); oz.appendChild(E('b',null,'İşyerine özel kısım')); oz.appendChild(E('span',null,'Makine, depo, mutfak veya kasa gibi işe özel riskleri eğitimi veren uzman ekler. Hazır talimatlar ve slaytlar aşağıda.'));
    var ob2=E('div','satir'); [['Talimatlar','#talimat'],['Eğitim içerikleri','#icerik'],['Animasyonlar','#animasyon'],['Ön test / son test','#ontest']].forEach(function(x){ var a=E('a','dugme',x[0]); a.href=x[1]; ob2.appendChild(a); }); oz.appendChild(ob2); ana.appendChild(oz);
    ana.appendChild(E('p','not','Modüller genel bilgidir; toplam süre, konu dağılımı ve kayıt yükümlülüğü için mevzuata uygunluğu eğitimi veren uzman belirler. Bu sayfa süreyi sizin yerinize yeterli saymaz. Anlatıldı işaretleri yalnız bu cihazda tutulur.'));
    bF.addEventListener('click',function(){
      var s=secili(); if(!s.length){ dur.textContent='Önce en az bir modül işaretleyin.'; return; }
      var t=s.reduce(function(a,k){ return a+k.dk; },0);
      window.KatilimTemel={ad:'TEMEL İSG EĞİTİMİ',ic:s.map(function(k){ return '*'+k.ad+','; }).join('\n'),sure:t+' dakika'};
      location.hash='#katilim/temel';
    });
    bK.addEventListener('click',function(){
      var s=secili(); if(!s.length){ dur.textContent='Önce en az bir modül işaretleyin.'; return; }
      var t=s.reduce(function(a,k){ return a+k.dk; },0), m=s.map(function(k){ return '- '+k.ad+' ('+k.dk+' dk)'; }).join('\n')+'\nToplam: '+t+' dakika';
      function ok(){ dur.textContent='Kopyalandı.'; }
      if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(m).then(ok,function(){ dur.textContent=m; }); else dur.textContent=m;
    });
    ozet();
  }
  return {sayfa:sayfa};
})();
