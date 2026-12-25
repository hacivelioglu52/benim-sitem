/* Talimatlar alanı: liste + arama, ayrıntı, A4 yazdırma (işyeri adı, tarih ve tebliğ/imza listesiyle). Hiçbir şey kaydedilmez. */
window.Talimat=(function(){
  function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  var GRUP=[['okul','Okul / eğitim kurumu',/okul|ogretmen|sinif|kres|anaokul|kurs|dershane|egitim kurum|nobet|laborant|ogrenci/],['satis','Mağaza / satış / reyon',/satis|danisman|reyon|magaza|vitrin|tezgah|kozmetik|butik|vm /],['kasa','Kasa',/kasa|kasiyer/],['depo','Depo / lojistik',/depo|lojistik|stok|mal kabul|toplay|yukle|sevkiyat/],['istif','Forklift / istif / operatör',/forklift|istif|transpalet|operator/],['temizlik','Temizlik',/temizlik|hizmetli|temizlikci/],['ofis','Ofis / yönetim',/ofis|muhasebe|mudur|yonetici|asistan|sekreter|uzman|insan kaynak|bilgi islem|^ik /],['guvenlik','Güvenlik',/guvenlik/],['teknik','Teknik / bakım',/teknik|bakim|usta|tamir|elektrik|tesisat|montaj|kaynak/],['bahce','Bahçıvan / peyzaj',/bahci|bahce|peyzaj|ziraat|park/],['site','Site / apartman görevlisi',/kapici|site gorevlisi|site personeli|apartman|blok gorevlisi|kat gorevlisi|site sorumlusu/],['mutfak','Mutfak / yemek',/mutfak|asci|yemek|fritoz|ocak|izgara|bulasik|komi|garson|pasta|pizza|kebap|durumcu|lokanta|restoran/],['sofor','Şoför / sevkiyat',/sofor|surucu|kurye|servis|sevkiyat/]];
  function sade(s){ return ' '+String(s||'').toLocaleLowerCase('tr').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()+' '; }
  function gruplar(gorev){ var t=sade(gorev).trim(); return GRUP.filter(function(g){ return g[2].test(t); }).map(function(g){ return g[0]; }); }
  function grupAd(id){ var g=GRUP.filter(function(x){ return x[0]===id; })[0]; return g?g[1]:id; }
  function uygun(k,gl){ var kg=k.gorev||[]; if(!kg.length||kg.indexOf('hepsi')>=0) return true; return gl.some(function(g){ return kg.indexOf(g)>=0; }); }
  function veri(){ return (window.TalimatVeri&&window.TalimatVeri.konular)||[]; }
  function liste(UI){
    var E=UI.E, ana=document.getElementById('ana');
    UI.sayfa('Talimatlar','Ziyarette tebliğ edilecek iş ve ekipman talimatları. Seçin, işyeri adını yazın, A4 yazdırın; imza listesi sayfada gelir.',[['Eğitim','#egitim']]);
    var K=veri();
    if(!K.length){ ana.appendChild(E('p','not','Henüz talimat eklenmedi. Talimat belgeleri geldikçe buraya eklenir. Eğitim notu ya da toolbox niteliğindekiler Toolbox bölümünde durur.')); var g0=UI.izgara(); UI.kutu(g0,{ad:'İSG talimatı ve taahhütname',alt:'kişi başına; Personel evrakları',href:'#evrak'}); UI.kutu(g0,{ad:'Toolbox',alt:'iş başı konuşmaları',href:'#toolbox'}); return; }
    var gd=UI.izgara(); UI.kutu(gd,{ad:'İlaçlama duyuru yazısı',alt:'sakinlere/çalışanlara asılacak A4',href:'#talimat/duyuru'});
    var la=E('label','form-alan'); la.appendChild(E('span',null,'Talimat ara')); var ara=document.createElement('input'); ara.type='text'; ara.placeholder='Örn. forklift, merdiven'; la.appendChild(ara); ana.appendChild(la);
    /* Göreve göre süzme: tek görev ya da bir şubenin personeli (hiçbir şey kaydedilmez) */
    var lg=E('label','form-alan'); lg.appendChild(E('span',null,'Göreve göre')); var sg=document.createElement('select'); sg.appendChild(new Option('Tüm görevler','')); GRUP.forEach(function(x){ sg.appendChild(new Option(x[1],x[0])); }); lg.appendChild(sg); ana.appendChild(lg);
    var V=UI.veri(), Fs=(V&&V.firmalar||[]).filter(function(f){ return !f.pasif&&!f.arsiv; });
    var ls=E('label','form-alan'); ls.appendChild(E('span',null,'Şube personeline göre (isteğe bağlı)')); var ss=document.createElement('select'); ss.appendChild(new Option('Seçilmedi','')); var BR=[]; Fs.forEach(function(f){ UI.birimler(f).forEach(function(u){ var L=((V.kisiler||{})[u.fid+'|'+(u.sube||'')]||[]).filter(function(p){ return p&&p.ad; }); if(L.length){ BR.push({u:u,F:f,L:L}); ss.appendChild(new Option(UI.firmaAd(f)+(u.sube?' - '+u.sube:'')+' ('+L.length+' kişi)',String(BR.length-1))); } }); }); if(BR.length){ ls.appendChild(ss); ana.appendChild(ls); }
    var TS=window.TalimatSube||null; window.TalimatSube=null; if(TS&&BR.length){ BR.forEach(function(x,i){ if(x.u.fid===TS.fid&&(x.u.sube||'')===(TS.sube||'')) ss.value=String(i); }); }
    var bil=E('div'); ana.appendChild(bil);
    var g=E('div'); ana.appendChild(g);
    function ciz(){ g.textContent=''; var a=ara.value.trim().toLocaleLowerCase('tr'), kat={}; var b=ss.value!==''?BR[+ss.value]:null, gl=b?null:(sg.value?[sg.value]:null), kul={}; if(b) b.L.forEach(function(p){ gruplar(p.gorev).forEach(function(x){ kul[x]=1; }); }); if(b) gl=Object.keys(kul); bil.textContent=''; if(b){ bil.appendChild(E('p','not','Bu şubede '+b.L.length+' kişi var. Görevlerine uyan talimatlar aşağıda; yazdırırken adları listeye gelir. Görevi tanınmayan kişilere yalnız genel talimatlar önerilir.')); var tn=b.L.filter(function(p){ return !gruplar(p.gorev).length; }); if(tn.length) bil.appendChild(E('p','not','Görevi tanınmayan: '+tn.map(function(p){ return p.ad+(p.gorev?' ('+p.gorev+')':''); }).join(', ')+'. Görev alanını düzeltirseniz talimatları daha doğru eşleşir.')); }
      K.forEach(function(k){ if(gl&&!uygun(k,gl)) return; if(a&&(k.ad+' '+(k.amac||'')).toLocaleLowerCase('tr').indexOf(a)<0) return; (kat[k.kat||'Genel']=kat[k.kat||'Genel']||[]).push(k); });
      Object.keys(kat).sort().forEach(function(c){ var d=document.createElement('details'); d.className='depo-grup'; d.open=!!a; var s=E('summary',null,c+' ('+kat[c].length+')'); d.appendChild(s); var iz=UI.izgara(); d.appendChild(iz); g.appendChild(d); kat[c].forEach(function(k){ var kisi=b?b.L.filter(function(p){ return uygun(k,gruplar(p.gorev)); }):null; UI.kutu(iz,{ad:k.ad,alt:(k.md||[]).length+' madde'+(kisi?' · '+kisi.length+' kişi':''),href:b?null:'#talimat/'+k.id,tik:b?function(){ window.TalimatOn={isim:UI.firmaAd(b.F)+(b.u.sube?' '+b.u.sube:''),kisiler:kisi.map(function(p){ return {ad:p.ad,gorev:p.gorev||''}; })}; location.hash='#talimat/'+k.id; }:null}); }); }); }
    ara.addEventListener('input',ciz); sg.addEventListener('change',function(){ ss.value=''; ciz(); }); ss.addEventListener('change',function(){ if(ss.value!=='') sg.value=''; ciz(); }); ciz();
  }

  function duyuru(UI){
    var E=UI.E, ana=document.getElementById('ana'), f={};
    UI.sayfa('İlaçlama duyuru yazısı','İlaç uygulamadan önce sakinlere, çalışanlara ve ziyaretçilere asılacak A4 duyuru. Boş bıraktığınız alan çizgi olarak çıkar. Hiçbir şey kaydedilmez.',[['Talimatlar','#talimat']]);
    function al(k,et,tip,deg){ var l=E('label','form-alan'); l.appendChild(E('span',null,et)); var i=document.createElement('input'); i.type=tip||'text'; if(deg) i.value=deg; l.appendChild(i); ana.appendChild(l); f[k]=i; }
    al('yer','Site / işyeri adı'); al('alan','İlaçlanacak alan (örn. bahçe, oyun alanı, otopark)'); al('tarih','İlaçlama tarihi','date'); al('bas','Başlangıç saati','time'); al('bit','Bitiş saati','time'); al('uyg','Uygulayan firma / yetkili kişi'); al('urun','Ürünün adı (etikete göre)'); al('bekle','Alana yeniden giriş için bekleme süresi (etikete göre)'); al('tel','İletişim telefonu (yönetim)');
    var b=E('button','btn primary','A4 yazdır'); b.type='button'; b.addEventListener('click',function(){ duyuruYazdir(function(k){ return (f[k].value||'').trim(); }); }); ana.appendChild(b);
  }
  function duyuruYazdir(v){
    var w=window.open('','_blank'); if(!w){ alert('Açılır pencereye izin ver.'); return; }
    function d(k,gen){ var x=v(k); return x?'<b>'+esc(x)+'</b>':'<span class="c" style="min-width:'+(gen||220)+'px"></span>'; }
    function tr(iso){ var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(iso||''); return m?m[3]+'.'+m[2]+'.'+m[1]:''; }
    var t=tr(v('tarih'));
    var h='<meta charset="utf-8"><title>İlaçlama duyurusu</title><style>@page{size:A4;margin:16mm}body{font-family:Arial,sans-serif;font-size:16px;color:#111;line-height:1.5}h1{font-size:34px;text-align:center;border:4px solid #b00020;color:#b00020;padding:10px;margin:0 0 14px}.c{display:inline-block;border-bottom:1px solid #000;height:18px}table{width:100%;border-collapse:collapse;margin:10px 0}td{border:1px solid #444;padding:8px;vertical-align:middle}td.e{width:34%;background:#f2f2f2;font-weight:bold}h2{font-size:18px;margin:14px 0 4px}li{margin:4px 0}.u{border:3px solid #b00020;padding:8px;text-align:center;font-weight:bold;font-size:20px;margin-top:12px}</style>';
    h+='<h1>İLAÇLAMA DUYURUSU</h1><p>Sayın sakinler, çalışanlar ve ziyaretçiler,<br>'+d('yer',260)+' içinde aşağıda belirtilen alanda ilaçlama yapılacaktır. Lütfen aşağıdaki bilgi ve uyarılara uyunuz.</p>';
    h+='<table><tr><td class="e">İlaçlanacak alan</td><td>'+d('alan',300)+'</td></tr><tr><td class="e">Tarih</td><td>'+(t?'<b>'+t+'</b>':'<span class="c" style="min-width:160px"></span>')+'</td></tr><tr><td class="e">Saat</td><td>'+(v('bas')||v('bit')?'<b>'+esc(v('bas'))+' - '+esc(v('bit'))+'</b>':'<span class="c" style="min-width:90px"></span> - <span class="c" style="min-width:90px"></span>')+'</td></tr><tr><td class="e">Uygulayan</td><td>'+d('uyg',300)+'</td></tr><tr><td class="e">Kullanılacak ürün</td><td>'+d('urun',300)+'</td></tr><tr><td class="e">Yeniden giriş için bekleme süresi</td><td>'+d('bekle',200)+'</td></tr></table>';
    h+='<h2>Dikkat edilecekler</h2><ol><li>İlaçlama sırasında ve bekleme süresi dolana kadar alana girmeyiniz; uyarı levhaları ve şeritler kaldırılmadan geçmeyiniz.</li><li>Çocukları, yaşlıları ve evcil hayvanları alandan uzak tutunuz.</li><li>Alana bakan pencere ve balkon kapılarını kapatınız; balkondaki oyuncak, yiyecek ve çamaşırları içeri alınız.</li><li>Bahçedeki yiyecek, içecek ve oyuncakları önceden alanın dışına çıkarınız.</li><li>Yağmur ya da kuvvetli rüzgâr olursa ilaçlama ertelenebilir; yeni tarih ayrıca duyurulur.</li><li>İlaçlanan yere temas ettiyseniz ellerinizi bol su ve sabunla yıkayınız. Baş ağrısı, bulantı, göz ya da cilt tahrişi olursa sağlık kuruluşuna başvurunuz. Ulusal Zehir Danışma Merkezi: 114, acil durum: 112.</li></ol>';
    h+='<div class="u">Bekleme süresi bitmeden ilaçlı alana girmeyiniz.</div><p style="margin-top:14px">Bilgi için: '+d('tel',200)+'<br>Duyuruyu asan: ______________________ &nbsp; Asılma tarihi/saati: ____/____/______ ____:____</p>';
    w.document.write(h); w.document.close(); setTimeout(function(){ w.print(); },500);
  }
  function konu(UI,id){
    if(id==='duyuru') return duyuru(UI);
    var E=UI.E, ana=document.getElementById('ana'), k=veri().filter(function(x){ return x.id===id; })[0];
    if(!k){ location.replace('#talimat'); return; }
    var on=window.TalimatOn||null; window.TalimatOn=null;
    UI.sayfa(k.ad,'Talimat',[['Talimatlar','#talimat']]);
    var kg=(k.gorev||[]).filter(function(x){ return x!=='hepsi'; }); ana.appendChild(E('p','not','Kimler için: '+((k.gorev||[]).indexOf('hepsi')>=0||!kg.length?'tüm görevler':kg.map(grupAd).join(', '))+'.'+(on?' Şube: '+on.isim+' · '+on.kisiler.length+' kişi (adlar yazdırmada listeye gelir).':'')));
    if(k.amac) { ana.appendChild(E('h2',null,'Amaç')); ana.appendChild(E('p',null,k.amac)); }
    if(k.kapsam) { ana.appendChild(E('h2',null,'Kapsam')); ana.appendChild(E('p',null,k.kapsam)); }
    ana.appendChild(E('h2',null,'Kurallar')); var ol=document.createElement('ol'); (k.md||[]).forEach(function(m){ ol.appendChild(E('li',null,m)); }); ana.appendChild(ol);
    if((k.yasak||[]).length){ ana.appendChild(E('h2',null,'Yasaklar')); var ul=document.createElement('ul'); k.yasak.forEach(function(m){ ul.appendChild(E('li',null,m)); }); ana.appendChild(ul); }
    if(k.kkd){ ana.appendChild(E('h2',null,'Kişisel koruyucu donanım')); ana.appendChild(E('p',null,k.kkd)); }
    if(k.sorumlu){ ana.appendChild(E('h2',null,'Sorumluluk')); ana.appendChild(E('p',null,k.sorumlu)); }
    var li=E('label','form-alan'); li.appendChild(E('span',null,'İşyeri / mağaza adı (yazdırmada başlığa gelir)')); var iy=document.createElement('input'); iy.type='text'; if(on) iy.value=on.isim; li.appendChild(iy); ana.appendChild(li);
    var b=E('button','btn primary','A4 yazdır (imza listesiyle)'); b.type='button'; b.addEventListener('click',function(){ yazdir(k,iy.value.trim(),on?on.kisiler:[]); }); ana.appendChild(b);
    if(window.TalimatSlayt){
      ana.appendChild(E('p','not','Aynı talimatı eğitim slaytı olarak da kullanabilirsiniz: personele hatırlatma ve kısa eğitim. Slayt, talimat metninden otomatik çıkar; metni değiştirirseniz slayt da değişir.'));
      var fx=document.createElement('details'); fx.className='depo-grup'; fx.appendChild(E('summary',null,'Slayt fotoğrafları (bu cihazda)')); ana.appendChild(fx);
      fx.appendChild(E('p','not','Kendi işyerinizden çektiğiniz fotoğrafları ekleyebilirsiniz; bir kurala bağlarsanız o kuralın slaytında yanında görünür, bağlamazsanız ayrı "Sahadan görüntüler" slaydı olur. Fotoğraflar yalnız bu cihazda durur, yedeğe girmez, tarayıcı verisi silinirse gider. Kişilerin yüzü görünmesin; müşteri ve çalışan görüntüsü kişisel veridir.'));
      var sm=document.createElement('select'); sm.appendChild(new Option('Genel (ayrı slayt)','0')); (k.md||[]).forEach(function(m,j){ sm.appendChild(new Option((j+1)+'. '+m.slice(0,48)+(m.length>48?'…':''),String(j+1))); });
      var lm=E('label','form-alan'); lm.appendChild(E('span',null,'Hangi kurala ait?')); lm.appendChild(sm); fx.appendChild(lm);
      var kp=document.createElement('input'); kp.type='text'; kp.placeholder='Alt yazı (isteğe bağlı)'; var lk=E('label','form-alan'); lk.appendChild(E('span',null,'Alt yazı')); lk.appendChild(kp); fx.appendChild(lk);
      var fi=document.createElement('input'); fi.type='file'; fi.accept='image/*'; fi.multiple=true; var lf=E('label','form-alan'); lf.appendChild(E('span',null,'Fotoğraf seç ya da çek')); lf.appendChild(fi); fx.appendChild(lf);
      var fd=E('p','not',''), fl=E('div'); fx.appendChild(fd); fx.appendChild(fl);
      function fciz(){ window.TalimatSlayt.liste(k.id).then(function(L){ fl.textContent=''; L.forEach(function(f){ var r=E('div','satir'); var im=document.createElement('img'); im.src=f.b; im.alt=''; im.style.cssText='width:72px;height:54px;object-fit:cover;border-radius:6px;margin-right:8px'; r.appendChild(im); r.appendChild(E('span',null,(f.madde?f.madde+'. kural':'Genel')+(f.kap?' · '+f.kap:''))); var sb=E('button','btn','Sil'); sb.type='button'; sb.style.marginLeft='auto'; sb.addEventListener('click',function(){ window.TalimatSlayt.sil(f.id).then(fciz); }); r.appendChild(sb); fl.appendChild(r); }); fd.textContent=L.length?L.length+' fotoğraf kayıtlı.':''; }).catch(function(e){ fd.textContent=String(e&&e.message||e); }); }
      fi.addEventListener('change',function(){ var fs=Array.prototype.slice.call(fi.files||[]); if(!fs.length) return; fd.textContent='Ekleniyor…'; fs.reduce(function(pr,f){ return pr.then(function(){ return window.TalimatSlayt.ekle(k.id,sm.value,kp.value,f); }); },Promise.resolve()).then(function(){ fi.value=''; kp.value=''; fciz(); }).catch(function(e){ fd.textContent='Eklenemedi: '+String(e&&e.message||e); }); });
      fciz();
      var bs=E('button','btn primary','Slayt olarak göster (eğitim)'); bs.type='button'; bs.addEventListener('click',function(){ window.TalimatSlayt.ac(k,iy.value.trim(),on?on.kisiler:[]); }); ana.appendChild(bs);
      var bp=E('button','btn','Slayt PDF (yatay A4)'); bp.type='button'; bp.addEventListener('click',function(){ window.TalimatSlayt.pdf(k,iy.value.trim(),on?on.kisiler:[]); }); ana.appendChild(bp);
    }
  }
  function yazdir(k,iy,kisiler){ kisiler=kisiler||[];
    var w=window.open('','_blank'); if(!w){ alert('Açılır pencereye izin ver.'); return; }
    function bol(b,L,tag){ return L&&L.length?'<h2>'+b+'</h2><'+tag+'>'+L.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('')+'</'+tag+'>':''; }
    var h='<meta charset="utf-8"><title>'+esc(k.ad)+'</title><style>@page{size:A4;margin:14mm}body{font-family:Arial,sans-serif;font-size:13.5px;color:#111}h1{font-size:22px;border-bottom:3px solid #0b4f8a;padding-bottom:6px}h2{font-size:15px;color:#0b4f8a;margin:12px 0 4px}li{margin:3px 0}table{width:100%;border-collapse:collapse;margin-top:8px}td,th{border:1px solid #444;padding:6px;height:22px;text-align:left}table,tr{page-break-inside:avoid}h2{page-break-after:avoid}.gr{page-break-before:always}</style>';
    h+='<h1>'+esc(k.ad)+'</h1><p>İşyeri: <b>'+(iy?esc(iy):'________________________________')+'</b> &nbsp; Tarih: ____/____/______</p>';
    if(k.amac) h+='<h2>Amaç</h2><p>'+esc(k.amac)+'</p>'; if(k.kapsam) h+='<h2>Kapsam</h2><p>'+esc(k.kapsam)+'</p>';
    h+=bol('Kurallar',k.md,'ol')+bol('Yasaklar',k.yasak,'ul'); if(k.kkd) h+='<h2>Kişisel koruyucu donanım</h2><p>'+esc(k.kkd)+'</p>'; if(k.sorumlu) h+='<h2>Sorumluluk</h2><p>'+esc(k.sorumlu)+'</p>';
    h+='<h2>Tebliğ / okudum, anladım</h2><table><tr><th style="width:6%">No</th><th>Ad soyad</th><th style="width:22%">Görevi</th><th style="width:22%">İmza</th></tr>';
    for(var i=1;i<=Math.max(14,kisiler.length);i++){ var p=kisiler[i-1]||{}; h+='<tr><td>'+i+'</td><td>'+esc(p.ad||'')+'</td><td>'+esc(p.gorev||'')+'</td><td></td></tr>'; } h+='</table><p>Talimatı veren: ______________________ &nbsp; İmza: ____________</p>';
    w.document.write(h); w.document.close(); setTimeout(function(){ w.print(); },500);
  }
  return {liste:liste,konu:konu};
})();
