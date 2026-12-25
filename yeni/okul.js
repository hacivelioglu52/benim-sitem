/* Okul / eğitim kurumu seti: kontrol listesi, bağlantılar, saha kontrol formu */
window.OkulSeti=(function(){
  var KEY='kigu-okul-v1';
  function oku(){ try{ return JSON.parse(localStorage.getItem(KEY)||'{}'); }catch(e){ return {}; } }
  function yaz(o){ try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} }
  var ADIM=[
    ['1 · Önce işyerini tanıyın',[
      ['ok1','Okul türünü ve tehlike sınıfını belirleyin (kayıtlı faaliyete bakın). Atölyeli meslek liselerinde makineli işler tehlikeli sınıfa girebilir; bu bölüm için uygun belgeli uzmana yönlendirin.',null],
      ['ok2','Saha gezisi yapın: aşağıdaki saha kontrol formunu yazdırıp doldurun.','#okulform'],
      ['ok3','Çalışan sayısını, öğrenci sayısını, katlar ve çıkışları not edin.',null]]],
    ['2 · Belgeleri hazırlayın',[
      ['ok4','Risk değerlendirmesi: Firmalar > firma > Risk analizi: hazır tehlike listesinden "Okul / eğitim kurumu" seçin; RD soruları için iş kolunu "Okul / eğitim kurumu" yapın.','#firmalar'],
      ['ok5','Acil durum planı: firma sayfasından açın, işyeri türü "Okul / eğitim kurumu".','#acildurum'],
      ['ok6','Acil durum ekipleri ve çalışan temsilcisi.','#birlikte/'],
      ['ok7','Yıllık eğitim planı, çalışma planı ve değerlendirme raporu.','#yillik'],
      ['ok8','Kurul toplantısı gerekiyorsa gündem ve tutanak.','#kurul'],
      ['ok9','Tatbikat planı ve raporu (okul adında "okul, lise, kolej, kreş" geçince senaryo öğrenciye göre yazılır).','#depo/sablon/b-tatbikat']]],
    ['3 · Talimatları dağıtın',[
      ['ok10','Okul talimatları: öğretmen ve sınıf, nöbet, laboratuvar, spor salonu, kantin, servis, kreş, tahliye.','#talimat'],
      ['ok11','Talimatı tebliğ edin ve imza listesini saklayın.',null]]],
    ['4 · Eğitimi verin',[
      ['ok12','Temel İSG paketi "Okul: öğretmen ve idari personel".','#temel'],
      ['ok13','Kantin, yemekhane ve temizlik personeli paketi.','#temel'],
      ['ok14','Güvenlik, servis ve kreş personeli paketi.','#temel'],
      ['ok15','Ön test / son test.','#ontest'],
      ['ok16','Katılım formunu imzalatın.','#katilim']]],
    ['5 · Takip ve kayıt',[
      ['ok17','Deprem ve yangın tatbikatı yapıldı, rapor imzalandı.',null],
      ['ok18','İlk yardım dolabı, söndürücü, elektrik ve ısıtma sisteminin kontrolleri kayıtlı (süreler mevzuata ve firma kaydına göre doğrulanır).',null],
      ['ok19','Eksikler için düzeltici faaliyet ve termin yazıldı.',null]]]
  ];
  function formYazdir(){
    var Q=(window.RDSORUVERI&&window.RDSORUVERI.Q||[]).filter(function(q){ return /^18\./.test(q[0]); });
    var w=window.open('','_blank'); if(!w){ alert('Açılır pencere engellendi.'); return; }
    var h='<!doctype html><meta charset=utf-8><title>Okul saha kontrol formu</title><style>body{font-family:Arial;font-size:12px;margin:14mm}h1{font-size:18px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #444;padding:5px;vertical-align:top}th{background:#eee}.k{width:26px;text-align:center}@page{size:A4}</style><h1>Okul / eğitim kurumu saha kontrol formu</h1><p>Okul: ......................................... Tarih: ............... Kontrol eden: .........................</p><table><tr><th>No</th><th>Kontrol sorusu</th><th class=k>Evet</th><th class=k>Hayır</th><th class=k>U.D.</th><th>Not / yapılacak</th></tr>';
    Q.forEach(function(q,i){ h+='<tr><td>'+(i+1)+'</td><td>'+q[2]+'</td><td class=k>☐</td><td class=k>☐</td><td class=k>☐</td><td style="width:28%"></td></tr>'; });
    h+='</table><p>U.D.: uygulanamaz. "Hayır" işaretlenen maddeler risk değerlendirmesine ve düzeltici faaliyet listesine yazılır.</p><script>setTimeout(function(){print()},300)<\/script>';
    w.document.write(h); w.document.close();
  }
  function sayfa(UI){
    var E=UI.E, ana=document.getElementById('ana'), st=oku();
    UI.sayfa('Okul / eğitim kurumu seti','Okul, kreş ve kurs işyerleri için adım adım iş listesi.',[['Eğitim','#egitim']]);
    var top=E('p','not',''); ana.appendChild(top);
    function say(){ var n=0,t=0; ADIM.forEach(function(g){ g[1].forEach(function(x){ t++; if(st[x[0]]) n++; }); }); top.textContent='Tamamlanan: '+n+' / '+t; }
    ADIM.forEach(function(g){
      var d=document.createElement('details'); d.className='depo-grup'; d.open=true; d.appendChild(E('summary',null,g[0]));
      g[1].forEach(function(x){
        var r=E('div','okl'); r.style.cssText='display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-top:1px solid #e3e8ee';
        var c=document.createElement('input'); c.type='checkbox'; c.checked=!!st[x[0]]; c.style.cssText='width:auto;margin-top:4px;transform:scale(1.3)';
        c.addEventListener('change',function(){ st[x[0]]=c.checked; yaz(st); say(); });
        var m=E('div'); m.style.flex='1'; m.appendChild(E('span',null,x[1]));
        if(x[2]){ var a=E('a','dugme','Git ›'); a.style.cssText='display:inline-block;margin-left:8px;font-size:13px;padding:5px 10px;text-decoration:none'; if(x[2]==='#okulform'){ a.href='#okul'; a.textContent='Formu yazdır'; a.addEventListener('click',function(e){ e.preventDefault(); formYazdir(); }); } else a.href=x[2]; m.appendChild(a); }
        r.appendChild(c); r.appendChild(m); d.appendChild(r); });
      ana.appendChild(d); });
    say();
    ana.appendChild(E('p','not','Not: Talimat, soru ve senaryo metinleri genel iyi uygulamalara göre yazıldı; kurumun durumuna göre gözden geçirin. Atölye ve makineli işler için uygun belgeli uzmana danışın.'));
  }
  return {sayfa:sayfa};
})();
