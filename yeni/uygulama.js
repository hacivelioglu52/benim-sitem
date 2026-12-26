/* Kerem İGU: ekranlar. Her sayfa aynı şablonu kullanır: başlık + tek cümle + kutular; ayrıntı açılır pencerede. */
(function(){
  var H=window.Hesap, K=window.Kayit, V=null, OZ=null, UY={}, PASIF=false, ARA='';
  var ana=document.getElementById('ana'), pen=document.getElementById('pencere'), penB=document.getElementById('pencere-baslik'), penI=document.getElementById('pencere-icerik');


  function E(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e; }
  function kisiler(fid,sb){ return V.kisiler[fid+'|'+(sb||'')]||[]; }
  function recAd(r){ return window.Hesap.yerAd(r); }
  function firma(id){ return V.firmalar.filter(function(f){ return f.id===id; })[0]||null; }
  function uyariSay(recs){ return recs.reduce(function(t,r){ return t+(UY[r.sicil]?UY[r.sicil].why.length:0); },0); }

  /* Eski uygulamadaki firma başlığı ve şube listesi kuralları */
  function firmaAd(F){
    var recs=[]; Object.keys(V.lk.byUnit).forEach(function(k){ if(k.indexOf(F.id+'|')===0) recs=recs.concat(V.lk.byUnit[k]); });
    if(!recs.length) return F.name||'(adsız firma)';
    var ads=recs.map(function(r){ return String(r.ad||'').trim(); });
    if(ads.length>1){ var on=ads.map(function(x){ var i=x.lastIndexOf(' - '); return i>0?x.slice(0,i):x; }); if(on.every(function(x){ return x===on[0]; })&&on[0]) return on[0]; }
    return ads.slice().sort(function(a,b){ return a.length-b.length; })[0]||F.name||'(adsız firma)';
  }
  /* Teksen'de görünmeyen firma ve şubeler (Akkurtlar Teksen'de olmadığı için sayılmaz; kısmi alımda hesaplanmaz) */
  /* Son tam Teksen alımında artık bulunmayan kayıtlar sayılmaz (veri.js stale) */
  function gercekKayit(u){ var st=(V&&V.stale)||{}; return (u.recs||[]).filter(function(r){ return !st[r.sicil]; }); }
  function gorunmeyen(){
    var o={firmalar:[],subeler:[],yok:''};
    if(!V.data.f.length){ o.yok='Teksen verisi alınmamış.'; return o; }
    var son=V.data.meta.filter(function(m){ return m.k==='son'; })[0];
    if(son&&son.R&&son.R.kismi){ o.yok='Son Teksen alımı kısmi; eksik görünenler güvenilir değil.'; return o; }
    V.firmalar.forEach(function(F){
      if(F.pasif||F.arsiv||K.akkurt(F.name)) return;
      var b=birimler(F), tum=b.every(function(u){ return !gercekKayit(u).length; });
      if(tum){ o.firmalar.push(F); return; }
      (F.sb||[]).forEach(function(n){ if(!n||(F.sbp&&F.sbp[n])) return; var u=b.filter(function(x){ return x.sube===n; })[0]; if(u&&!gercekKayit(u).length) o.subeler.push({F:F,sube:n}); });
    });
    return o;
  }
  function birimler(F){
    var out=[], gor={};
    function ekle(sube,ad){ var key=F.id+'|'+sube; gor[key]=1; out.push({fid:F.id,sube:sube,ad:ad,recs:V.lk.byUnit[key]||[]}); }
    function acik(n){ return PASIF||!(F.sbp&&F.sbp[n]); }
    var sb=(F.sb||[]).filter(function(n){ return n&&acik(n); });
    if(!sb.length||V.lk.byUnit[F.id+'|']||kisiler(F.id,'').length) ekle('','Firma geneli');
    sb.forEach(function(n){ ekle(n,n); });
    Object.keys(V.lk.byUnit).forEach(function(k){ if(k.indexOf(F.id+'|')===0&&!gor[k]){ var n=k.slice(F.id.length+1); if(!n||acik(n)) ekle(n,n||'Firma geneli'); } });
    return out;
  }

  function geriGit(){ var ust=window.__geriUst; if(!ust) return; var st=window.__gecmis||[]; st.pop(); var onc=st.pop(); window.__gecmis=st; location.hash=onc||ust; }
  /* Klavye: Backspace ve sol ok = Geri (yazı alanında, pencerede ve slayt gösterisinde değil) */
  document.addEventListener('keydown',function(e){
    if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey) return;
    if(e.key!=='Backspace'&&e.key!=='ArrowLeft') return;
    var t=e.target, tg=(t&&t.tagName)||''; if(/INPUT|TEXTAREA|SELECT/.test(tg)||(t&&t.isContentEditable)) return;
    if(document.querySelector('dialog[open]')) return;
    if(e.key==='ArrowLeft'&&document.querySelector('.sl-sahne')) return;
    if(window.__geriUst){ e.preventDefault(); geriGit(); }
  });
  /* ---- ortak şablon ---- */
  function sayfa(baslik,aciklama,yol){
    ana.textContent=''; window.__geriUst=null;
    if((!yol||!yol.length)&&location.hash&&!/^#(ana)?(\/|$)/.test(location.hash)) yol=[['Ana sayfa','#ana']];
    if(yol&&yol.length){ var n=E('nav','yol'); var gb=E('button','dugme geri','‹ Geri'); gb.type='button'; gb.setAttribute('aria-label','Önceki sayfaya dön');
      window.__geriUst=yol[0][1]; gb.addEventListener('click',geriGit); n.appendChild(gb);
      yol.slice(0,1).forEach(function(y){ var a=E('a',null,'↑ '+y[0]); a.href=y[1]; a.title='Üst sayfa'; n.appendChild(a); }); ana.appendChild(n); }
    ana.appendChild(E('h1',null,baslik)); ana.appendChild(E('p','aciklama',aciklama));
    V.hata.forEach(function(h){ ana.appendChild(E('p','bilgi uyari',h)); });
    if(!K.onayli()&&/^#?(ana|firmalar|firma|pano|personel)?(\/|$)/.test(location.hash)) onayKutusu();
  }
  function onayKutusu(){
    var d=E('div','bilgi uyari serit'); d.setAttribute('role','status');
    var p=E('p',null,'Kayıt işlemleri kapalı'); p.title='Başlamak için önce yedek alın, sonra “Kayıtları başlat”a basın.'; d.appendChild(p);
    var b=E('button','dugme ana','Kayıtları başlat'); b.type='button'; b.addEventListener('click',function(){ try{ K.onayla(); yukle(); }catch(e){ alert(e.message||e); } });
    var y=E('button','dugme','Önce yedek al'); y.type='button'; y.addEventListener('click',yedekPenceresi);
    var s=E('div','islemler serit-islem'); s.appendChild(y); s.appendChild(b); d.appendChild(s);
    ana.appendChild(d);
  }
  function islem2(ad,fn){ var s=ana.querySelector('.islemler:not(.serit-islem)'); if(!s){ islem('',function(){}); s=ana.querySelector('.islemler:not(.serit-islem)'); s.textContent=''; } var d=s.parentNode.querySelector('details.islem-diger'); if(!d){ d=E('details','islem-diger'); d.appendChild(E('summary',null,'Diğer işlemler')); d.appendChild(E('div','islemler')); s.parentNode.insertBefore(d,s.nextSibling); } var b=E('button','dugme',ad); b.type='button'; b.addEventListener('click',fn); d.lastChild.appendChild(b); }
  function islem(ad,fn){ var b=E('button','dugme ana',ad); b.type='button'; b.addEventListener('click',fn); var s=ana.querySelector('.islemler:not(.serit-islem)'); if(!s){ s=E('div','islemler'); ana.insertBefore(s,ana.querySelector('.aciklama').nextSibling); } s.appendChild(b); }
  /* alanlar: [{k,ad,deger,tur,kilit,not}] ; kaydet(değerler) hata fırlatırsa pencerede gösterilir */
  function form(baslik,alanlar,kaydet){
    penB.textContent=baslik; penI.textContent='';
    var f=E('form','form'), G={}, hata=E('p','hata'); hata.setAttribute('role','alert');
    alanlar.forEach(function(a){ var l=E('label'); l.appendChild(E('span',null,a.ad)); var i=E('input'); i.type=a.tur||'text'; i.value=a.deger||''; i.autocomplete='off'; if(a.kilit) i.readOnly=true; G[a.k]=i; l.appendChild(i); if(a.not) l.appendChild(E('small',null,a.not)); f.appendChild(l); });
    var b=E('button','dugme ana','Kaydet'); b.type='submit'; f.appendChild(hata); f.appendChild(b);
    f.addEventListener('submit',function(ev){ ev.preventDefault(); var v={}; Object.keys(G).forEach(function(k){ v[k]=G[k].value; }); var git;
      try{ git=kaydet(v); }catch(e){ hata.textContent=e.message||String(e); return; }
      pen.close(); if(git) history.replaceState(null,'',git); yukle(); });
    penI.appendChild(f); if(!pen.open) pen.showModal();
  }
  var SGKNOT='İsteğe bağlı. Yazarsanız aynı numaralı Teksen kaydı bu yere bağlanır.', KILIT='Teksen kaydı bu numarayla bağlı olduğu için değiştirilemez.';
  function bilgiAlan(inf,kilit){ inf=inf||{}; return [{k:'sgk',ad:'SGK sicil no',deger:inf.sgk,kilit:kilit,not:kilit?KILIT:SGKNOT},{k:'adr',ad:'Adres',deger:inf.adr}]; }
  function yazilabilir(F){ return K.onayli()&&!K.akkurt(F.name); }

  function izgara(){ var g=E('div','kutular'); ana.appendChild(g); return g; }
  function kutu(g,o){
    var k=E(o.href?'a':(o.tik?'button':'div'),'kutu'+(o.ton?' '+o.ton:''));
    if(o.href) k.href=o.href; else if(o.tik){ k.type='button'; k.addEventListener('click',o.tik); }
    if(o.sayi!=null) k.appendChild(E('span','sayi',String(o.sayi)));
    k.appendChild(E('span','ad',o.ad)); if(o.alt) k.appendChild(E('span','alt',o.alt));
    g.appendChild(k); return k;
  }
  /* satirlar: [{b:başlık, a:açıklama, href}] */
  function ac(baslik,satirlar,bosYazi){
    penB.textContent=baslik; penI.textContent='';
    if(!satirlar.length) penI.appendChild(E('p','bilgi',bosYazi||'Kayıt yok.'));
    satirlar.forEach(satirEkle);
    if(!pen.open) pen.showModal(); penI.scrollTop=0;
  }
  function satirEkle(s){
    var d=E(s.href?'a':(s.tik?'button':'div'),'satir'); if(s.tik){ d.type='button'; d.addEventListener('click',s.tik); } if(s.href){ d.href=s.href; d.addEventListener('click',function(){ if(s.once) s.once(); pen.close(); }); }
    d.appendChild(E('b',null,s.b)); if(s.a) d.appendChild(E('span',null,s.a)); penI.appendChild(d);
  }
  document.getElementById('pencere-kapat').addEventListener('click',function(){ if(!yukleniyor) pen.close(); });
  pen.addEventListener('click',function(e){ if(e.target===pen&&!yukleniyor) pen.close(); });
  pen.addEventListener('cancel',function(e){ if(yukleniyor) e.preventDefault(); });

  function panoAdres(fid,sb){ return '#pano/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sb||''); }
  /* Görünmeyen yer için olası neden: yalnız kayıtlardan okunur, hiçbir şey değiştirilmez */
  function gmNeden(F,sube){
    var rakam=function(x){ return String(x==null?'':x).replace(/\D/g,''); };
    var sgk=sube?rakam(F.sbi&&F.sbi[sube]&&F.sbi[sube].sgk):rakam(F.info&&F.info.sgk);
    var tum=V.data.f, n=[];
    if(!sgk||sgk.length<5) n.push('SGK sicil no kayıtlı değil');
    else if(!tum.some(function(r){ return rakam(r.sicil)===sgk; })) n.push('kayıtlı SGK no ('+sgk+") Teksen verisinde yok");
    else n.push('SGK no Teksen verisinde var ama başka yere bağlı');
    var ad=sade(sube?F.name+' '+sube:F.name).replace(/[^a-z0-9]/g,'');
    var benzer=(V.lk.unmatched||[]).filter(function(r){ var x=sade((r.ad||'')+' '+(r.sube||'')).replace(/[^a-z0-9]/g,''); return ad.length>=5&&x.length>=5&&(x.indexOf(ad)>=0||ad.indexOf(x)>=0); }).slice(0,2);
    if(benzer.length) n.push('benzer adlı bağlanmamış Teksen kaydı: '+benzer.map(function(r){ return recAd(r)+' ('+r.sicil+')'; }).join('; '));
    return n.join(' · ');
  }
  function gmArsivle(GM){
    if(!confirm(GM.firmalar.length+' firma arşive, '+GM.subeler.length+' şube pasife alınsın mı? Kayıtlar silinmez, geri açılabilir.')) return;
    uygula(function(){ GM.firmalar.forEach(function(F){ K.firmaDurum(F.id,'arsiv'); }); GM.subeler.forEach(function(x){ K.subeDurum(x.F.id,x.sube,true); }); });
  }
  function gmSil(GM){
    var kisi=0; GM.firmalar.forEach(function(F){ Object.keys(V.kisiler).forEach(function(k){ if(k.indexOf(F.id+'|')===0) kisi+=(V.kisiler[k]||[]).length; }); }); GM.subeler.forEach(function(x){ kisi+=(V.kisiler[x.F.id+'|'+x.sube]||[]).length; });
    if(!confirm(GM.firmalar.length+' firma ve '+GM.subeler.length+' şube SİLİNSİN mi?'+(kisi?'\nDİKKAT: Bunlarda '+kisi+' kişi kayıtlı; silinen kayıt geri alınana kadar görünmez.':'')+'\nÖnce yedek aldığınızdan emin olun. 30 gün içinde “Silinenler” bölümünden geri alınabilir.')) return;
    var is=[]; GM.firmalar.forEach(function(F){ is.push(function(){ return K.yerSil(F.id,null); }); }); GM.subeler.forEach(function(x){ is.push(function(){ return K.yerSil(x.F.id,x.sube); }); });
    var hata=0; is.reduce(function(p,f){ return p.then(function(){ return f(); }).catch(function(){ hata++; }); },Promise.resolve()).then(function(){ if(hata) alert(hata+' kayıt silinemedi (Teksen kaydı bağlı olabilir).'); yukle(); });
  }
  function gmPencere(){
    var gm=gorunmeyen(), sat=[];
    if(gm.yok){ ac("Teksen'de görünmeyen",[{b:'Liste çıkarılamadı',a:gm.yok}]); return; }
    gm.firmalar.forEach(function(F){ sat.push({b:F.name,a:"Firma · hiçbir birimi Teksen'de görünmüyor · "+gmNeden(F,''),href:'#firma/'+encodeURIComponent(F.id)}); });
    gm.subeler.forEach(function(x){ sat.push({b:x.F.name+' › '+x.sube,a:"Şube · Teksen'de görünmüyor · "+gmNeden(x.F,x.sube),href:panoAdres(x.F.id,x.sube)}); });
    if(K.onayli()&&sat.length){
      sat.push({b:'Hepsini arşive al / pasife al',a:'önce onay sorulur; kayıtlar silinmez, geri açılabilir',tik:function(){ pen.close(); gmArsivle(gm); }});
      sat.push({b:'Hepsini sil',a:'önce onay sorulur; 30 gün içinde Silinenler bölümünden geri alınır',tik:function(){ pen.close(); gmSil(gm); }});
    }
    ac("Teksen'de görünmeyen",sat,"Teksen'de görünmeyen firma veya şube yok.");
    if(sat.length) penI.insertBefore(E('p','not','Nedenler yalnız kayıtlardan çıkarılan tahmindir. Siz onaylamadan hiçbir şey değişmez. Tek tek işlem için satıra dokunup firma sayfasını açın.'),penI.firstChild);
  }
  /* Genel kontrol satırı: kategoriye göre doğrudan ilgili sayfaya (ziyaret, evrak, ekip evrakları, personel) götürür */
  function hedefAdres(m,kat){
    var l=V.lk.byRec[m.f.sicil]; if(!l) return null; var e=encodeURIComponent, f=e(l.fid), sb=e(l.sube||'~');
    if(kat==='Ziyareti gecikmiş'||kat==='Hiç ziyareti yok') return '#ziyaret/'+f+'/'+e(l.sube||'');
    if(kat==='Belge uyarısı') return '#evrak/'+f+'/'+sb;
    if(kat==='Görevlendirme eksik') return '#evraktakim/'+f+'/'+sb;
    if(kat==='Eğitim kaydı yok'||kat==='Eğitim yenilenmeli'||kat==='Kişi eğitimi yenilenmeli') return '#personel/'+f+'/'+sb;
    return panoAdres(l.fid,l.sube);
  }
  function recSatirK(m,kat){ var o=recSatir(m); var h=hedefAdres(m,kat); if(h) o.href=h; return o; }
  function recSatir(m){ var l=V.lk.byRec[m.f.sicil]; return {b:recAd(m.f), a:(m.why.join(' · ')||'uyarı yok'), href:l?panoAdres(l.fid,l.sube):null}; }

  function veriYok(){
    if(V.data.f.length) return false;
    ana.appendChild(E('p','bilgi','Bu tarayıcıda kayıtlı Teksen verisi yok. Aşağıdaki “Teksen verisi al” düğmesini kullanın.'));
    ana.appendChild(dugme('Teksen verisi al',teksenPenceresi));
    return true;
  }

  function sirali(){ return OZ.rows.slice().sort(function(a,b){ return (b.pts-a.pts)||H.trd(a.f.ad||'').localeCompare(H.trd(b.f.ad||''),'tr'); }); }
  /* ---- Belge türüne göre listeler (yalnız görüntüleme; kural hesap.js docEval) ---- */
  var BELGE=[['risk_analizi_dosya','Risk Analizi'],['acil_durum_dosya','Acil Durum Planı'],['calisma_plani_dosya','Çalışma Planı'],['egitim_plani_dosya','Eğitim Planı']];
  function belgeDurum(key){
    var dM={}, bugun=H.today(), o={eksik:[],kontrol:[],verisiz:0};
    V.data.d.forEach(function(x){ dM[x.sicil]=x.docs; });
    sirali().sort(function(a,b){ return H.trd(recAd(a.f)).localeCompare(H.trd(recAd(b.f)),'tr'); }).forEach(function(m){
      var dd=dM[m.f.sicil]; if(!dd||!Object.keys(dd).length){ o.verisiz++; return; }
      var e=H.docEval(key,dd[key],m.f.tehlike,bugun), l=V.lk.byRec[m.f.sicil];
      var s={b:recAd(m.f),a:e.msg+(e.last?' · son dosya '+H.vTr(e.last):''),href:l?panoAdres(l.fid,l.sube):null};
      if(e.s==='yok'||e.s==='eski') o.eksik.push(s); else if(e.s==='bil') o.kontrol.push(s);
    });
    return o;
  }
  function belgePenceresi(tumu){
    var satirlar=BELGE.map(function(t){ var d=belgeDurum(t[0]); return {b:t[1]+' ›',a:d.eksik.length+' eksik veya yenilenecek · '+d.kontrol.length+' kontrol edilmeli',tik:function(){ belgeListesi(t[1],d,tumu); }}; });
    satirlar.push({b:'Tüm belge uyarıları ›',a:tumu.length+' firma/şube',tik:function(){ ac('Tüm belge uyarıları',tumu,'Bu başlıkta uyarı yok.'); geriEkle(tumu); }});
    ac('Belge uyarısı',satirlar);
    var n=belgeDurum(BELGE[0][0]).verisiz;
    if(n) penI.appendChild(E('p','not',n+' kaydın belge bilgisi alınmamış; bunlar dört listede sayılmadı.'));
  }
  function geriEkle(tumu){ var b=dugme('‹ Belge türleri',function(){ belgePenceresi(tumu); }); var s=E('div','islemler'); s.appendChild(b); penI.insertBefore(s,penI.firstChild); penI.scrollTop=0; }
  function belgeListesi(ad,d,tumu){
    ac(ad,[]); penI.textContent='';
    [['Eksik veya yenilenecek',d.eksik],['Kontrol edilmeli (tarih okunamadı)',d.kontrol]].forEach(function(g){
      penI.appendChild(E('h3',null,g[0]+' ('+g[1].length+')'));
      if(!g[1].length) penI.appendChild(E('p','not','Bu bölümde kayıt yok.'));
      g[1].forEach(function(s){ satirEkle(s); });
    });
    if(d.verisiz) penI.appendChild(E('p','not',d.verisiz+' kaydın belge bilgisi alınmamış; bu listede sayılmadı.'));
    geriEkle(tumu);
  }
  function kategoriler(){
    var c=OZ.c, uyarili=sirali().filter(function(m){ return m.why.length; });
    return [['Ziyareti gecikmiş',c.gec,function(m){ return m.v.state==='gec'; }],
     ['Hiç ziyareti yok',c.yok,function(m){ return m.v.state==='yok'; }],
     ['Süresi geçmiş uygunsuzluk',c.ug,function(m){ return m.ug>0; }],
     ['Belge uyarısı',c.doc,function(m){ return m.docBad>0; }],
     ['Görevlendirme eksik',c.pers,function(m){ return m.st&&m.st.pers.length; }],
     ['Eğitim kaydı yok',c.egy,function(m){ return m.eyok; }],
     ['Eğitim yenilenmeli',c.eyen,function(m){ return m.eyen; }],
     ['Kişi eğitimi yenilenmeli',c.kyen,function(m){ return m.kyen; }]
    ].map(function(x){ return {ad:x[0],sayi:x[1],tik:function(){ var l=uyarili.filter(x[2]).map(function(m){ return recSatirK(m,x[0]); }); if(x[0]==='Belge uyarısı') belgePenceresi(l); else ac(x[0],l,'Bu başlıkta uyarı yok.'); }}; });
  }

  /* ---- Ana sayfa ---- */
  function bolum(ad){ ana.appendChild(E('h2',null,ad)); return izgara(); }
  function sonTeksen(){ var s=V.data.meta.filter(function(m){ return m.k==='son'; })[0], t=s&&s.t?new Date(s.t):null; return t&&!isNaN(t)?'son alım '+t.toLocaleDateString('tr-TR')+(s.R&&s.R.kismi?' (kısmi)':''):'henüz veri alınmadı'; }
  function sonYedek(){ var t=0; try{ t=parseInt(localStorage.getItem('isg-lastbk')||'0',10)||0; }catch(e){} return t; }
  function yedekYazi(){ var t=sonYedek(); if(!t) return 'henüz yedek alınmadı'; var g=Math.floor((Date.now()-t)/864e5); return g<1?'son yedek bugün':'son yedek '+g+' gün önce'; }
  /* Ana sayfadaki genel arama: firma, şube, kişi, form ve sayfa adı. Yalnız okur. */
  function genelAra(){
    var q=E('input','ara'); q.type='search'; q.placeholder='Ara: firma, şube, kişi, form, sayfa'; q.setAttribute('aria-label','Genel arama'); ana.appendChild(q);
    var sn=E('div','ara-sonuc'); ana.appendChild(sn); var sira=0;
    var SAYFA=[['Ziyaret takvimi','#takvim'],['Ziyaret','#ziyaret'],['Firmalar','#firmalar'],['Personel','#personel'],['Firma karnesi','#karne'],['Evrak deposu','#depo'],['Form şablonları','#depo'],['Eğitim katılım formu','#katilim'],['Sınav hazırla','#sinav'],['Yıllık eğitim planı','#yillik/egt'],['Yıllık çalışma planı','#yillik/cal'],['Yıllık değerlendirme raporu','#yillik/deg'],['Koton yıl sonu raporu','#koton'],['Şube ortak bilgileri','#ortak'],['İş kazası','#kaza'],['Kontrol ve ölçümler','#kontrol'],['Raporlar','#raporlar'],['Eşitleme','#esitle'],['Cihaz farkı','#fark'],['Ayarlar ve yedek','#ayarlar']];
    function satir(t,alt,h,on){ var a=E('a','ara-satir'); a.href=h; if(on) a.addEventListener('click',function(){ window.AraOn={s:on,q:t}; }); a.appendChild(E('b',null,t)); if(alt) a.appendChild(E('small',null,alt)); sn.appendChild(a); }
    q.addEventListener('input',function(){
      var s=sade(q.value).trim(), my=++sira; sn.textContent=''; if(s.length<2) return;
      var n=0, MAX=8;
      V.firmalar.forEach(function(f){ if(n>=MAX) return; var ad=firmaAd(f); var hit=sade(ad+' '+(f.name||'')).indexOf(s)>=0; if(hit){ n++; satir(ad,'Firma'+(f.arsiv?' · arşiv':f.pasif?' · pasif':''),'#firma/'+encodeURIComponent(f.id)); }
        else (f.sb||[]).some(function(b){ if(b&&sade(b).indexOf(s)>=0&&n<MAX){ n++; satir(b,'Şube · '+ad,'#pano/'+encodeURIComponent(f.id)+'/'+encodeURIComponent(b)); return true; } return false; }); });
      var k=0; Object.keys(V.kisiler||{}).forEach(function(key){ (V.kisiler[key]||[]).forEach(function(p){ if(k<MAX&&p&&sade(p.ad||'').indexOf(s)>=0){ k++; var fid=key.split('|')[0], F=firma(fid); satir(p.ad,'Kişi · '+(F?firmaAd(F):'')+(p.gorev?' · '+p.gorev:''),'#personel','personel'); } }); });
      SAYFA.forEach(function(x){ if(sade(x[0]).indexOf(s)>=0) satir(x[0],'Sayfa',x[1]); });
      window.Depo.ara(q.value.trim().toLocaleLowerCase('tr')).then(function(l){ if(my!==sira) return; l.slice(0,8).forEach(function(nm){ satir(nm,'Hazır form · Evrak deposunda','#depo','depo'); }); if(!sn.firstChild) sn.appendChild(E('p','not','Sonuç yok.')); });
    });
  }
  /* Açılışta tek bakışta: geciken/yaklaşan kontrol, açık kaza ve DÖF, geciken kurul toplantısı; sorunlu yerlere bağlantı */
  function genelDurum(){
    try{
      var kc=window.Kontrol.say(V), kz=window.Kaza.say(), ku=[];
      Object.keys(V.lk.byUnit).forEach(function(a){ var i=a.indexOf('|'), fid=a.slice(0,i), sb=a.slice(i+1), F=firma(fid); if(!F||F.pasif) return; if(window.Kurul.gerekli(V.lk.byUnit[a])) ku.push({fid:fid,sube:sb}); });
      var kg=window.Kurul.say(ku).filter(function(x){ return x.k==='gec'; });
      var yer={}; function y(fid,sb){ var a=fid+'|'+sb; return yer[a]||(yer[a]={fid:fid,sube:sb,m:[]}); }
      Object.keys(kc.yerler).forEach(function(a){ var v=kc.yerler[a], o=y(v.fid,v.sube); if(v.gec) o.m.push(v.gec+' geciken kontrol'); if(v.yak) o.m.push(v.yak+' yaklaşan kontrol'); });
      Object.keys(kz.yerler).forEach(function(a){ var v=kz.yerler[a], o=y(v.fid,v.sube); o.m.push(v.acik+' açık kaza/DÖF'+(v.gec?' ('+v.gec+' süresi geçmiş)':'')); });
      kg.forEach(function(x){ y(x.fid,x.sube).m.push('kurul toplantısı gecikmiş'); });
      var L=Object.keys(yer).map(function(a){ return yer[a]; }).filter(function(o){ var F=firma(o.fid); return F&&!F.pasif; });
      var kap=E('div','panel'); kap.style.margin='0 0 12px'; kap.appendChild(E('h3',null,'Genel durum'));
      if(!L.length){ kap.appendChild(E('p','not','Geciken veya yaklaşan kontrol, açık kaza/DÖF ve geciken kurul toplantısı yok.')); ana.appendChild(kap); return; }
      var gt=izgara(); gt.classList.add('alti');
      kutu(gt,{sayi:kc.gec,ad:'Geciken kontrol',alt:'periyodik kontrol ve ölçüm',ton:kc.gec?'uyari':''});
      kutu(gt,{sayi:kc.yak,ad:'Yaklaşan kontrol',alt:'önümüzdeki 30 gün'});
      kutu(gt,{sayi:kz.acik,ad:'Açık kaza / DÖF',alt:kz.gec?kz.gec+' tanesinin süresi geçmiş':'süresi geçen yok',ton:kz.gec?'uyari':''});
      if(ku.length) kutu(gt,{sayi:kg.length,ad:'Geciken kurul',alt:ku.length+' şubede kurul gerekli',ton:kg.length?'uyari':''});
      kap.appendChild(gt);
      kap.appendChild(E('p','not','Dikkat isteyen yerler (dokununca şube sayfası açılır):'));
      L.sort(function(a,b){ return b.m.length-a.m.length; }).slice(0,8).forEach(function(o){ var F=firma(o.fid), a=E('a','haz-git',firmaAd(F)+(o.sube?' · '+o.sube:'')+' — '+o.m.join(', ')); a.href=panoAdres(o.fid,o.sube); a.style.display='block'; a.style.padding='6px 0'; kap.appendChild(a); });
      if(L.length>8) kap.appendChild(E('p','not','… ve '+(L.length-8)+' yer daha.'));
      ana.appendChild(kap);
    }catch(e){}
  }
  function anaSayfa(){
    sayfa('Ana sayfa','Bir alan seçin.');
    if(V.eklenen) ana.appendChild(E('p','bilgi',V.eklenen+' Teksen kaydı firma/şube olarak kaydedildi.'));
    genelAra();
    var yedekGec=!sonYedek()||Date.now()-sonYedek()>=7*864e5;
    if(window.Esitle.hataVar()) ana.appendChild(E('p','bilgi uyari','Eşitleme sorunu: bazı kayıtlar diğer cihaza geçmiyor. Ayarlar alanına bakın.'));
    if(window.TeksenEsit.soruVar()) ana.appendChild(E('p','bilgi uyari','Teksen eşitlemesi onayınızı bekliyor. Ayarlar alanına bakın.'));
    genelDurum();
    var g=izgara(); g.classList.add('alti');
    var nF=V.firmalar.filter(function(f){ return !f.pasif; }).length;
    var kat=V.data.f.length?kategoriler().filter(function(x){ return x.sayi; }).length:0;
    kutu(g,{ad:'Program',alt:window.Hazirlik.durumYazi(V),href:'#prog'});
    kutu(g,{ad:'Firmalar',alt:nF+' firma · şube, personel ve evraklar',href:'#firmalar'});
    var eo={eksik:0,yak:0}; try{ eo=window.Evrak.ozet(UI); }catch(x){}
    kutu(g,{ad:'Evrak',alt:(eo.eksik||eo.yak)?eo.eksik+' eksik · '+eo.yak+' yaklaşan belge':'firma evrakları, hazır formlar, raporlar',ton:eo.eksik?'uyari':'',href:'#evraklar'});
    kutu(g,{ad:'Eğitim',alt:window.Personel.say(UI)+' kişi · yönetmelik ve işe özel',href:'#egitim'});
    kutu(g,{ad:'Teksen',alt:sonTeksen(),href:'#tek'});
    kutu(g,{ad:'Ayarlar',alt:yedekGec?'yedek alın · '+yedekYazi():yedekYazi(),ton:yedekGec?'uyari':'',href:'#ayarlar'});
  }

  /* ---- KVKK hatırlatması (yalnız bilgi; kayıt tutmaz) ---- */
  function kvkkKutusu(g){ kutu(g,{ad:'KVKK hatırlatması',alt:'sorular sonuçlanmadı',ton:'uyari',tik:kvkkPenceresi}); }
  function kvkkPenceresi(){
    ac('KVKK hatırlatması',[
      {b:'Şube ortak bilgileri',a:'İmza sahiplerinin ad soyadı ve şube sayıları bu cihazda ve yedekte saklanır.'},
      {b:'Durum',a:'KVKK soruları uygulama tamamlandıktan sonra ele alınacak. Konu kapanmadı; erteleme yükümlülükleri ertelemez.'},
      {b:'İmzalı evrak ve onay',a:'Personelden veya imza yetkilisinden ayrıca istenecek. Metin henüz hazırlanmadı. İmza yetkilisinin imzası kişinin kendi onayının yerine sayılmamalı. İmzalı onayın yurt dışına aktarımı tek başına çözdüğü varsayılmamalı.'},
      {b:'Engel ve gebelik bilgisi',a:'Sağlık verisidir. Konu netleşmeden gerçek bilgi girmemeniz önerilir. Tanı ve sağlık raporu tutulmaz.'},
      {b:'TC kimlik no',a:'İsteğe bağlıdır; girilirse yedek dosyasında bulunur.'},
      {b:'Eşitleme',a:'Ziyaret kayıtları, kontrol takvimi, uygunsuzluk kapatma işaretleri ve açıldıysa Teksen verisi (irtibat ve hizmet kayıtlarındaki kişi bilgileri dahil) yurt dışındaki sunucuya şifreli gider. “Cihaz farkı” sayfasında Karşılaştır’a bastığınızda firma, şube, SGK no, adres, kişi adı soyadı, görevi ve işe giriş tarihi de şifreli özet olarak gider (T.C. no, engel, gebelik ve eğitim bilgisi gitmez).'},
      {b:'Ziyaret, kontrol ve uygunsuzluk kapatma notları',a:'Nota ad soyad veya sağlık bilgisi yazmamanız önerilir.'},
      {b:'Yıllık değerlendirme raporu',a:'Hekimden gelen bilgileri yalnız toplu olarak yazın; kişi adı, tanı veya tek kişiye ait sonuç yazmayın. Rapor bu cihazda durur ve yedeğe girer.'},
      {b:'Yedek dosyaları',a:'Kişisel bilgi içerir; güvenli yerde saklayın.'},
      {b:'Raporlar',a:'“Kişi adları” veya irtibat seçilirse rapor kişisel bilgi içerir. İndirilen veya yazdırılan raporu yalnız yetkili kişilerle paylaşın.'}
    ]);
  }

  /* ---- Ayarlar ve yedek ---- */
  function ayarSayfa(){
    sayfa('Ayarlar ve yedek','Teksen verisi alın, yedek alın veya bir yedekten geri yükleyin.');
    var g=izgara();
    kutu(g,{ad:'Teksen verisi al',alt:sonTeksen(),tik:teksenPenceresi});
    kutu(g,{ad:'Yedek al',alt:yedekYazi(),tik:yedekPenceresi});
    kutu(g,{ad:'Yedekten geri yükle',alt:'bu cihazdaki kayıtların üzerine yazar',tik:geriPenceresi});
    kutu(g,{ad:'İki cihaz eşitleme',alt:window.Esitle.durumYazi(),ton:window.Esitle.hataVar()?'uyari':'',href:'#esitle'});
    kutu(g,{ad:'Fotoğraf yedeği al',alt:'saha fotoğrafları genel yedeğe girmez · ayrı zip olarak iner',tik:function(){
      pencereAc('Fotoğraf yedeği'); var d=E('p','not','Hazırlanıyor…'); penI.appendChild(d);
      window.Foto.yedekle().then(function(r){ var u=URL.createObjectURL(r.blob), a=document.createElement('a'); a.href=u; a.download='Saha fotograflari yedek.zip'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); },4000); d.textContent=r.say+' fotoğraf zip olarak indirildi. Güvenli bir yerde saklayın; fotoğraflar kişisel veri içerebilir.'; }).catch(function(e){ d.textContent=e.message||String(e); });
    }});
    kutu(g,{ad:'Fotoğrafları geri yükle',alt:'fotoğraf yedeği zip dosyasını seçin · var olanlar atlanır',tik:function(){
      pencereAc('Fotoğrafları geri yükle'); var f=document.createElement('input'); f.type='file'; f.accept='.zip'; var d=E('p','not',''); penI.appendChild(f); penI.appendChild(d);
      f.addEventListener('change',function(){ if(!f.files[0]) return; d.textContent='Yükleniyor…'; window.Foto.geriYukle(f.files[0]).then(function(r){ d.textContent=r.say+' fotoğraf geri yüklendi'+(r.atla?' ('+r.atla+' tanesi zaten vardı)':'')+'.'; }).catch(function(e){ d.textContent=e.message||String(e); }); });
    }});
    kutu(g,{ad:'Hata kaydı',alt:window.HataKaydi.say()?window.HataKaydi.say()+' kayıt · bir şey çalışmazsa buraya bakın':'kayıt yok',tik:function(){
      pencereAc('Hata kaydı'); var L=window.HataKaydi.liste().slice().reverse();
      if(!L.length){ penI.appendChild(E('p',null,'Kayıtlı hata yok.')); return; }
      var m=L.map(function(x){ return x.z.slice(0,16).replace('T',' ')+' · '+x.s+' · '+x.m+(x.k?' ('+x.k+')':''); }).join('\n');
      var ta=document.createElement('textarea'); ta.readOnly=true; ta.rows=10; ta.style.width='100%'; ta.value=m; penI.appendChild(ta);
      var b1=dugme('Kopyala',function(){ ta.select(); try{ document.execCommand('copy'); }catch(e){} }); penI.appendChild(b1);
      var b2=dugme('Temizle',function(){ window.HataKaydi.temizle(); ta.value=''; }); penI.appendChild(b2);
    }});
    kvkkKutusu(g);
    ana.appendChild(E('p','not','Yedek dosyasında kişisel bilgiler bulunur. Güvenli bir yerde saklayın; GitHub gibi herkese açık yerlere yüklemeyin. Eski ve yeni uygulama aynı yedek dosyasını kullanır.'));
  }
  function pencereAc(baslik){ penB.textContent=baslik; penI.textContent=''; if(!pen.open) pen.showModal(); }
  function dugme(ad,fn){ var b=E('button','dugme ana',ad); b.type='button'; b.addEventListener('click',fn); return b; }
  /* Yedek indirme düğmesi; indirme başlayınca sonra() çağrılır */
  function indirDugmesi(yer,ad,sonra){
    var durum=E('p','durum'); durum.setAttribute('role','status');
    var b=dugme(ad,function(){ b.disabled=true; durum.className='durum'; durum.textContent='Yedek hazırlanıyor…';
      window.Yedek.indir().then(function(r){ durum.textContent='İndirme başlatıldı: '+r.ad+' ('+r.ozet+'). Dosyanın indirilenler klasörüne geldiğini kontrol edin.'; if(sonra) sonra(); },function(e){ durum.className='durum hata'; durum.textContent=e&&e.message||String(e); }).then(function(){ b.disabled=false; }); });
    yer.appendChild(b); yer.appendChild(durum);
  }
  function yedekPenceresi(){ pencereAc('Yedek al'); penI.appendChild(E('p',null,'Tüm kayıtlarınız tek bir dosya olarak bu cihaza indirilir.')); indirDugmesi(penI,'Yedeği indir',null); }
  var yukleniyor=false;
  function geriPenceresi(){
    pencereAc('Yedekten geri yükle');
    penI.appendChild(E('p',null,'Başlamadan eski uygulamanın açık sekmelerini kapatın. Yedek dosyasını seçin; siz onaylamadan hiçbir şey değişmez.'));
    var i=E('input'); i.type='file'; i.accept='.json,application/json'; i.setAttribute('aria-label','Yedek dosyası seç'); var alan=E('div'); penI.appendChild(i); penI.appendChild(alan);
    i.addEventListener('change',function(){
      var f=i.files&&i.files[0]; alan.textContent=''; if(!f) return;
      f.text().then(function(t){
        var o=window.Yedek.coz(t), t2=new Date(o.date);
        alan.appendChild(E('p','bilgi uyari','Seçilen yedek: '+(isNaN(t2)?'tarihi bilinmiyor':t2.toLocaleString('tr-TR'))+' · '+window.Yedek.ozet(o)+'. Yedekte bulunan bölümler bu cihazdakilerin yerine geçer; o tarihten sonra girdikleriniz kaybolur. Ziyaret ve kontrol takvimi kayıtları ise silinmez, birleştirilir (aynı ziyarette son değiştirilen kalır).'));
        var git=dugme('2) Geri yükle',function(){
          if(!confirm('Bu cihazdaki kayıtlar seçtiğiniz yedekle değiştirilsin mi?')) return;
          git.disabled=true; yukleniyor=true; sonuc.className='durum'; sonuc.textContent='Geri yükleniyor, sayfayı kapatmayın…';
          window.Yedek.geriYukle(o).then(function(){ sonuc.textContent='Geri yüklendi. Sayfa yenileniyor…'; setTimeout(function(){ location.reload(); },900); },function(e){ yukleniyor=false; git.disabled=false; sonuc.className='durum hata'; sonuc.textContent=e&&e.message||String(e); });
        });
        var sonuc=E('p','durum'); sonuc.setAttribute('role','status'); git.disabled=true;
        var bosMu=!localStorage.getItem('isg-firms-v1')&&!V.data.f.length;
        if(bosMu) git.disabled=false; else indirDugmesi(alan,'1) Önce şimdiki verilerin yedeğini indir',function(){ git.disabled=false; });
        alan.appendChild(git); alan.appendChild(sonuc);
      }).catch(function(e){ alan.appendChild(E('p','durum hata',e&&e.message||String(e))); });
    });
  }

  /* ---- Teksen verisi alma: önce özet, sonra yedek, en son kayıt ---- */
  function teksenPenceresi(){
    pencereAc('Teksen verisi al');
    if(!K.onayli()){ penI.appendChild(E('p','bilgi uyari','Kayıt işlemleri kapalı. Önce bu pencereyi kapatın ve sayfanın üstündeki “Yedek aldım, kayıtları başlat” adımını tamamlayın.')); return; }
    var T=window.Teksen;
    penI.appendChild(E('p',null,'Teksen’de “Teksen’den al” yer imini çalıştırın, kopyalanan metni buraya yapıştırın. Pano çalışmazsa inen teksenisg_veri.json dosyasını seçin. Teksen’de hiçbir şey değişmez.'));
    var f=E('div','form'), l=E('label'); l.appendChild(E('span',null,'Yer imi çıktısı')); var ta=E('textarea'); ta.rows=5; ta.placeholder='{"tsg":3, ...}'; l.appendChild(ta); f.appendChild(l); penI.appendChild(f);
    var fl=E('input'); fl.type='file'; fl.accept='.json,application/json,text/plain'; fl.setAttribute('aria-label','Teksen JSON dosyası seç'); penI.appendChild(fl);
    var dosya=null, no=0, alan=E('div');
    function temizle(){ no++; alan.textContent=''; }
    var goster=dugme('Özeti göster',function(){
      temizle(); var n=no, P;
      try{ P=T.parse(dosya!=null?dosya:ta.value); }catch(e){ alan.appendChild(E('p','durum hata',e.message||String(e))); return; }
      window.Veri.teksen().then(function(d){
        if(n!==no) return;
        secimEkrani(alan,P,d,goster,[ta,fl]);
      }).catch(function(e){ if(n===no) alan.appendChild(E('p','durum hata','Kayıtlı Teksen verisi okunamadı: '+(e&&e.message||e))); });
    });
    penI.appendChild(goster); penI.appendChild(alan);
    ta.addEventListener('input',function(){ dosya=null; fl.value=''; temizle(); });
    fl.addEventListener('change',function(){
      var d=fl.files&&fl.files[0]; temizle(); dosya=null; if(!d) return; var n=no; ta.value='';
      d.text().then(function(t){ if(n!==no) return; dosya=t; goster.click(); },function(){ alan.appendChild(E('p','durum hata','Dosya okunamadı.')); });
    });
  }
  function kutucuk(yer,yazi,isaretli,degisti){
    var l=E('label','secim kutucuk'), c=E('input'); c.type='checkbox'; c.checked=isaretli; l.appendChild(c); l.appendChild(document.createTextNode(' '+yazi)); yer.appendChild(l);
    if(degisti) c.addEventListener('change',degisti); return {l:l,c:c};
  }
  function ikili(yer,ad1,f1,ad2,f2){ var s=E('div','islemler'); [[ad1,f1],[ad2,f2]].forEach(function(x){ var b=E('button','dugme',x[0]); b.type='button'; b.addEventListener('click',x[1]); s.appendChild(b); }); yer.appendChild(s); }
  /* Neler, hangi firma/şubeler ve hangi dönem alınacak; özet her değişiklikte yeniden hesaplanır */
  function secimEkrani(alan,P,d,goster,girdiler){
    var T=window.Teksen, ex={firms:d.f,hizmet:d.h,uyg:d.u,docs:d.d,meta:d.meta}, yedekOk=true, kaydediliyor=false;
    var kutular=E('fieldset','secimler'), form_=E('div','form'); alan.appendChild(kutular);

    /* A: veri türleri */
    kutular.appendChild(E('h3',null,'A. Hangi veriler alınsın?'));
    var veri=E('div'), belgeK={};
    ikili(kutular,'Tümünü seç',function(){ topluVeri(true); },'Tümünü kaldır',function(){ topluVeri(false); });
    kutular.appendChild(veri);
    var kF=kutucuk(veri,'Firma/şube bilgileri',true,ciz), kH=kutucuk(veri,'Hizmet kayıtları (ziyaret, eğitim, görevlendirme, tatbikat)',true,ciz), kU=kutucuk(veri,'Uygunsuzluklar',true,ciz);
    veri.appendChild(E('p','not','Belge bilgileri (dosya adı ve tarihi; dosyanın kendisi indirilmez):'));
    T.BELGELER.forEach(function(b){ var k=kutucuk(veri,b[1],true,ciz); k.l.className+=' icerde'; belgeK[b[0]]=k; });
    var kI=kutucuk(veri,'İrtibat bilgilerini de al (yetkili adı, telefon, e-posta)',false,ciz);
    kutular.appendChild(E('p','not','“Tümünü seç” irtibat bilgisini açmaz. İrtibat, firma/şube bilgileriyle birlikte alınır.'));
    function topluVeri(a){ [kF,kH,kU].concat(T.BELGELER.map(function(b){ return belgeK[b[0]]; })).forEach(function(k){ k.c.checked=a; }); if(!a) kI.c.checked=false; ciz(); }

    /* B: firma/şubeler */
    var birimL=T.liste(P,ex,V.firmalar), secili={}, satirlar=[];
    birimL.forEach(function(x){ secili[x.sicil]=true; });
    var det=E('details'), ozetB=E('summary'); kutular.appendChild(E('h3',null,'B. Hangi firma ve şubeler?')); det.appendChild(ozetB); kutular.appendChild(det);
    var ara=E('input','ara'); ara.type='search'; ara.placeholder='Firma veya şube ara'; ara.setAttribute('aria-label','Seçim listesinde ara'); det.appendChild(ara);
    ikili(det,'Listedekileri seç',function(){ topluBirim(true); },'Listedekileri kaldır',function(){ topluBirim(false); });
    var liste=E('div','secim-liste'); det.appendChild(liste);
    birimL.forEach(function(x){
      var yazi=x.ad+(x.sube?' · '+x.sube:'')+(x.yeni?' (yeni)':'');
      var k=kutucuk(liste,yazi,true,function(){ secili[x.sicil]=k.c.checked; ciz(); });
      satirlar.push({x:x,k:k,ara:sade(yazi)});
    });
    ara.addEventListener('input',function(){ var s=sade(ara.value).trim(); satirlar.forEach(function(r){ r.k.l.hidden=!!s&&r.ara.indexOf(s)<0; }); });
    function topluBirim(a){ satirlar.forEach(function(r){ if(!r.k.l.hidden){ r.k.c.checked=a; secili[r.x.sicil]=a; } }); ciz(); }

    /* C: dönem */
    kutular.appendChild(E('h3',null,'C. Zaman dilimi'));
    function alanEkle(ad,e){ var l=E('label'); l.appendChild(E('span',null,ad)); l.appendChild(e); form_.appendChild(l); return l; }
    var sec=E('select'); [['tum','Tüm zamanlar'],['buyil','Bu yıl'],['gecenyil','Geçen yıl'],['son12','Son 12 ay'],['aralik','İki tarih arası']].forEach(function(o){ var op=E('option',null,o[1]); op.value=o[0]; sec.appendChild(op); });
    alanEkle('Dönem',sec);
    var t1=E('input'), t2=E('input'); t1.type=t2.type='date';
    var l1=alanEkle('Başlangıç',t1), l2=alanEkle('Bitiş',t2); l1.hidden=l2.hidden=true; kutular.appendChild(form_);
    kutular.appendChild(E('p','not','Dönem yalnız hizmet kayıtlarına ve uygunsuzluklara uygulanır. Açık uygunsuzluklar ve sonradan kapananlar her dönemde alınır. Belge ve firma bilgileri tarihe göre süzülmez.'));
    sec.addEventListener('change',function(){ l1.hidden=l2.hidden=sec.value!=='aralik'; ciz(); });
    t1.addEventListener('change',ciz); t2.addEventListener('change',ciz);

    function secimOku(){
      var belge={}, n=0; T.BELGELER.forEach(function(b){ if(belgeK[b[0]].c.checked){ belge[b[0]]=true; n++; } });
      var sic={}, adet=0; birimL.forEach(function(x){ if(secili[x.sicil]){ sic[x.sicil]=true; adet++; } });
      if(!kF.c.checked&&!kH.c.checked&&!kU.c.checked&&!n) throw new Error('En az bir veri türü seçin.');
      if(!adet) throw new Error('En az bir firma veya şube seçin.');
      return {irtibat:kF.c.checked&&kI.c.checked, secim:{firma:kF.c.checked,hizmet:kH.c.checked,uyg:kU.c.checked,belge:belge,siciller:sic,donem:T.donem(sec.value,T.today(),t1.value,t2.value)}};
    }

    var ozet=E('div'), alt=E('div'), yedek=E('div'), sonuc=E('p','durum'), git, opt=null; sonuc.setAttribute('role','status');
    alan.appendChild(ozet); alan.appendChild(alt);
    indirDugmesi(yedek,'İsterseniz önce yedeği indirin (zorunlu değil)',function(){ });
    git=dugme('Onaylıyorum, kaydet',function(){
      if(!opt) return; var o=opt; kaydediliyor=true;
      var kilit=girdiler.concat([goster,git,kutular]); kilit.forEach(function(e){ e.disabled=true; }); yukleniyor=true; sonuc.className='durum'; sonuc.textContent='Kaydediliyor, sayfayı kapatmayın…';
      /* Firma listesi kayıt anında yeniden okunur */
      window.Veri.oku().then(function(v){ if(v.hata.length) throw new Error(v.hata.join(' ')); return T.kaydet(P,o,v.firmalar); }).then(function(R2){
        yukleniyor=false; window.Esitle.degisti(); try{ if(navigator.storage&&navigator.storage.persist) navigator.storage.persist(); }catch(e){}
        return yukle().then(function(){
          pencereAc('Teksen verisi kaydedildi'); raporYaz(penI,R2);
          if(V.eklenen) penI.appendChild(E('p','bilgi',V.eklenen+' Teksen kaydı firma/şube olarak kaydedildi.'));
          V.hata.forEach(function(h){ penI.appendChild(E('p','bilgi uyari',h)); });
        });
      }).catch(function(e){ yukleniyor=false; kaydediliyor=false; kilit.forEach(function(e2){ e2.disabled=false; }); sonuc.className='durum hata'; sonuc.textContent='Kaydedilemedi, Teksen verisi değişmedi: '+(e&&e.message||e); });
    });
    alt.appendChild(yedek); alt.appendChild(git); alt.appendChild(sonuc);

    function ciz(){
      ozetB.textContent=birimL.filter(function(x){ return secili[x.sicil]; }).length+' / '+birimL.length+' firma/şube seçili (listeyi aç)';
      kI.c.disabled=!kF.c.checked;
      ozet.textContent=''; opt=null; git.disabled=true; sonuc.textContent='';
      ozet.appendChild(E('h3',null,'Özet (henüz hiçbir şey kaydedilmedi)'));
      var o, out;
      try{ o=birimL.length?secimOku():{irtibat:kI.c.checked}; out=T.hesapla(P,o,ex,V.firmalar,T.today()); }
      catch(e){ ozet.appendChild(E('p','durum hata',e.message||String(e))); return; }
      raporYaz(ozet,out.R);
      if(T.bos(out)){ ozet.appendChild(E('p','durum hata','Kaydedilecek Teksen kaydı yok.')); return; }
      ozet.appendChild(E('p','not','Bu işlem hiçbir kaydı silmez. Seçilen kayıtlar güncellenir veya eklenir; seçilmeyenler aynen kalır.'));
      opt=o; git.disabled=!yedekOk;
    }
    ciz();
  }
  function raporYaz(yer,R){
    function satir(x,c){ yer.appendChild(E('p',c||null,x)); }
    satir((R.mod===3?'Tüm firmalar':'Tek firma')+(R.ilk?' · ilk alma':'')+'. Firma/şube: '+R.firmaIslendi+' ('+R.firmaYeni+' yeni, '+R.firmaGuncel+' güncellenen).');
    satir('Hizmet: '+R.hizmetYeni+' yeni, '+R.hizmetDegisen+' değişen. Uygunsuzluk: '+R.uygYeni+' yeni, '+R.uygKapanan+' kapanan'+(R.uygYenidenAcilan?', '+R.uygYenidenAcilan+' yeniden açılan':'')+'.');
    satir('İşlemden sonra açık uygunsuzluk: '+R.acik+', termini geçmiş: '+R.gecikmis+'.');
    var isr=false; try{ isr=window.UygKapat.oku().list.some(function(k){ return !k.silindi; }); }catch(e){}
    if(isr) satir('Bu sayılar Teksen’e göredir; sizin kapatma işaretleriniz düşülmedi.','not');
    if(R.kismi) satir('Kısmi alma — '+R.kismi+'.','dikkat');
    if(R.zorunluTemel) satir(R.zorunluTemel+' yeni kayıtta temel firma/şube bilgisi zorunlu olarak yazılır.','dikkat');
    if(R.zorunluBelge) satir(R.zorunluBelge+' kayıtta daha önce belge bilgisi olmadığı için tüm belge bilgileri yazılır (yoksa seçilmeyenler yanlışlıkla “yüklenmemiş” görünür).','dikkat');
    if(R.yeniHizmetsiz) satir(R.yeniHizmetsiz+' yeni kayıtta hizmet geçmişi alınmıyor veya dönemle sınırlı. “Ziyaret kaydı yok” veya “eğitim kaydı yok” gibi uyarılar yanlış çıkabilir.','dikkat');
    if(R.tarihsizHizmet||R.tarihsizUyg) satir('Tarihi okunamadığı halde alınan: '+(R.tarihsizHizmet||0)+' hizmet, '+(R.tarihsizUyg||0)+' uygunsuzluk.','dikkat');
    if(R.akkurtAtlanan) satir('Akkurtlar: '+R.akkurtAtlanan+' kayıt atlandı, mevcut Akkurtlar verisi değişmez. Güncellemek için eski uygulamadan veri alın.','dikkat');
    if(R.uygGorunmeyen) satir(R.uygGorunmeyen+' açık uygunsuzluk bu alışta hiç gelmedi. Silinmez ve kapatılmaz, “görünmedi” diye işaretlenir.','dikkat');
    if(R.hatali) satir('Okunamayan firma: '+R.hatali+' (yer imi bunları alamadı, yeniden deneyin).','dikkat');
    if(R.sicilsiz) satir('SGK sicil numarası olmadığı için atlanan: '+R.sicilsiz+'.','dikkat');
    if(R.listeEslesmeyen) satir('Firma listesinde bulunamayan: '+R.listeEslesmeyen+'.','not');
    if(R.degisim&&R.degisim.length){
      var d=E('details'); d.appendChild(E('summary',null,'Değişiklikler ('+R.degisim.length+' firma/şube)'));
      R.degisim.forEach(function(x){ var s=E('div','satir'); s.appendChild(E('b',null,x.ad+(x.sb?' · '+x.sb:''))); s.appendChild(E('span',null,x.ne.join('; ')+(x.fazla?' (+'+x.fazla+' değişiklik daha)':''))); d.appendChild(s); });
      yer.appendChild(d);
    }
  }

  /* ---- Bugün ---- */
  function bugunSayfa(){
    sayfa('Genel kontrol','Evde de ofiste de: tüm firma ve şubelerde bakılacak işler, eksik evraklar ve gecikenler. Bir kutuya dokunun, listeden doğrudan ilgili forma geçin.',[['Program','#prog']]);
    if(veriYok()) return;
    islem('Teksen verisi al',teksenPenceresi);
    if(V.eklenen) ana.appendChild(E('p','bilgi',V.eklenen+' Teksen kaydı firma/şube olarak kaydedildi.'));
    if(K.onayli()&&V.lk.unmatched.length) ana.appendChild(E('p','bilgi uyari',V.lk.unmatched.length+' Teksen kaydı kaydedilemedi (firma adı eksik olabilir): '+V.lk.unmatched.slice(0,5).map(function(r){ return recAd(r)+' (sicil '+r.sicil+')'; }).join(', ')+(V.lk.unmatched.length>5?' …':'')));
    var g, rows=sirali(), K8=kategoriler();
    function sec(ad){ ana.appendChild(E('h2',null,ad)); g=izgara(); }
    function kat(ad){ var x=K8.filter(function(a){ return a.ad===ad; })[0]; if(x) kutu(g,{sayi:x.sayi,ad:x.ad,ton:x.sayi?'uyari':'iyi',tik:x.tik}); }
    sec('Ziyaretler');
    kutu(g,{sayi:rows.filter(function(m){ return m.pts>0; }).length,ad:'Öncelikli liste',alt:'en önemliden başlar',tik:function(){ ac('Öncelikli liste',rows.filter(function(m){ return m.pts>0; }).map(recSatir),'Uyarı yok.'); }});
kat('Ziyareti gecikmiş'); kat('Hiç ziyareti yok');
    try{ var kyl=window.Ziyaret.kalanYerler().filter(function(y){ var F4=firma(y.fid); return F4&&!F4.pasif&&!F4.arsiv; });
      kutu(g,{sayi:kyl.length,ad:'Ziyaretten kalan işler',alt:kyl.length?'son ziyaret formunda eksik kalan madde':'kalan iş yok',ton:kyl.length?'uyari':'iyi',tik:function(){ ac('Ziyaretten kalan işler',kyl.map(function(y){ return {b:firmaAd(firma(y.fid))+(y.sube?' · '+y.sube:''),a:y.say+' iş kaldı · son ziyaret '+(window.Hesap&&Hesap.vTr?Hesap.vTr(y.tarih):y.tarih),href:'#ziyaret/'+encodeURIComponent(y.fid)+'/'+encodeURIComponent(y.sube||'')}; }),'Ziyaret formlarında kalan iş yok.'); }}); }catch(e){}
    try{ var es=window.Hazirlik&&window.Hazirlik.evrakSayim(V); if(es){ kutu(g,{sayi:es.yer,ad:'Ziyaretten önce hazırlanacak evrak',alt:es.yer?es.evrak+' evrak · bu ay ve gelecek ay · Takvim’de açılır':'bu ay ve gelecek ay için eksik yok',ton:es.yer?'uyari':'iyi',tik:function(){ window.Hazirlik.donemSec(es.donem); location.hash='#takvim'; }}); } }catch(e){}
    sec('Evrak ve planlar'); kat('Belge uyarısı'); kat('Görevlendirme eksik');
    try{ var eo=window.Evrak.ozet(UI); kutu(g,{sayi:(eo.eksik||0)+(eo.yak||0),ad:'Evrak durumu',alt:(eo.eksik||0)+' eksik · '+(eo.yak||0)+' yaklaşan belge',ton:eo.eksik?'uyari':'iyi',href:'#evrak'}); }catch(e){}
    /* Yıl sonu hazırlığı: Aralık'ta yeni yılın eğitim/çalışma planı, Aralık-Ocak'ta biten yılın değerlendirme raporu */
    try{ var yy=window.Hazirlik&&window.Hazirlik.yeniYil(V,UI);
      [['egt','Yeni yıl planları','yıllık eğitim ve çalışma planı',['egt','cal']],['deg','Yıllık değerlendirme raporları','biten yılın raporu',['deg']]].forEach(function(t){
        var o=yy&&yy[t[0]]; if(!o||!o.ac) return;
        var L=o.liste, adet=L.length;
        kutu(g,{sayi:adet,ad:t[1]+' ('+o.yil+')',alt:adet?adet+' şube · '+t[2]+' eksik':'eksik yok',ton:adet?'uyari':'iyi',tik:function(){
          var satirlar=[];
          if(adet) satirlar.push({b:'Hepsini hazırla (ZIP, PDF)',a:'her şube için ayrı dosya; bu cihaza iner',tik:async function(){
            var req=[]; L.forEach(function(u){ t[3].forEach(function(tur){ if(tur==='deg'||u[tur]) req.push({fid:u.fid,sube:u.sube,tur:tur,yil:String(o.yil),ad:u.ad}); }); });
            if(t[0]==='deg'&&!confirm('Hazırlanmamış değerlendirme raporları boş taslak olarak çıkar. Devam edilsin mi?')) return;
            try{ var r=await window.Yillik.toplu(UI,req,['pdf'],function(m){ penB.textContent=m; }); penB.textContent=t[1]+' ('+o.yil+')';
              if(r.blob){ window.Rapor.indir(r.blob,window.Yillik.guv(t[1]+' '+o.yil)+'.zip'); alert(r.n+' dosya hazırlandı ve indirildi.'+(r.hata.length?' Hazırlanamayan: '+r.hata.length:'')); } else alert('Hazırlanamadı: '+r.hata.join(' | ')); }
            catch(e){ alert('Hazırlanamadı: '+(e&&e.message||e)); } }});
          L.forEach(function(u){ var eks=t[0]==='deg'?['rapor']:[u.egt?'eğitim':'',u.cal?'çalışma':''].filter(Boolean);
            satirlar.push({b:u.ad,a:eks.join(' + ')+' eksik · açıp hazırla',href:'#yillik/'+(t[0]==='deg'?'deg':(u.egt?'egt':'cal'))+'/'+encodeURIComponent(u.fid)+'/'+encodeURIComponent(u.sube||'~')}); });
          ac(t[1]+' ('+o.yil+')',satirlar,'Eksik yok.'); }}); });
    }catch(e){}
    sec('Personel ve eğitim'); kat('Eğitim kaydı yok'); kat('Eğitim yenilenmeli'); kat('Kişi eğitimi yenilenmeli');
    try{ var bp=[]; Object.keys(V.lk.byUnit).forEach(function(a2){ var i2=a2.indexOf('|'), f2=a2.slice(0,i2), s2=a2.slice(i2+1), F2=firma(f2); if(!F2||F2.pasif||F2.arsiv||(s2&&F2.sbp&&F2.sbp[s2])) return; if(!kisiler(f2,s2).length) bp.push({fid:f2,sube:s2}); });
      kutu(g,{sayi:bp.length,ad:'Personel listesi girilmemiş',alt:bp.length?'kişi listesi boş olan yer':'hepsinde liste var',ton:bp.length?'uyari':'iyi',tik:function(){ ac('Personel listesi girilmemiş',bp.map(function(y){ return {b:firmaAd(firma(y.fid))+(y.sube?' · '+y.sube:''),a:'personel listesini aç',href:'#personel/'+encodeURIComponent(y.fid)+'/'+encodeURIComponent(y.sube||'~')}; }),'Hepsinde personel listesi var.'); }}); }catch(e){}
    sec('Kontrol, kaza ve uygunsuzluk'); kat('Süresi geçmiş uygunsuzluk');
    var is=window.UygKapat.sayim(V.data.u);
    if(is.elle) ana.appendChild(E('p','bilgi',is.elle+' uygunsuzluk sizin işaretinizle kapalı sayılıyor (Teksen’de açık). Eski uygulamanın sayıları bu yüzden farklı olabilir.'));
    if(is.kontrol) ana.appendChild(E('p','bilgi uyari',is.kontrol+' kapatma işareti kontrol edilmeli: kayıt Teksen’de güncellenmiş ve açık sayılıyor.'));
    if(is.elle||is.kontrol){
      var yerler=V.data.u.filter(function(u){ return u.elle||u.elleKontrol; }).map(function(u){ var l=V.lk.byRec[u.sicil], r=V.data.f.filter(function(x){ return x.sicil===u.sicil; })[0]; return {b:(r?recAd(r):u.sicil)+' · '+(u.tanim||'(tanım yok)'),a:u.elle?'Kapalı işaretli · '+H.vTr(u.elle.tarih):'İşaret kontrol edilmeli',href:l?panoAdres(l.fid,l.sube):''}; });
      kutu(g,{sayi:is.elle+is.kontrol,ad:'Kapatma işaretleriniz',alt:is.kontrol?is.kontrol+' tanesi kontrol edilmeli':'uygulamada kapalı',ton:is.kontrol?'uyari':'',tik:function(){ ac('Kapatma işaretleriniz',yerler,'İşaret yok.'); }});
    }
    try{ var kc=window.Kontrol.say(V), e3=encodeURIComponent, aY=function(v){ var F3=firma(v.fid); return F3&&!F3.pasif&&!F3.arsiv; };
      var kl=Object.keys(kc.yerler).map(function(a3){ return kc.yerler[a3]; }).filter(function(v){ return (v.gec||v.yak)&&aY(v); });
      kutu(g,{sayi:kc.gec,ad:'Kontrol ve ölçüm',alt:kc.gec+' geciken · '+kc.yak+' yaklaşan (30 gün)',ton:kc.gec?'uyari':'iyi',tik:function(){ ac('Kontrol ve ölçüm',kl.map(function(v){ return {b:firmaAd(firma(v.fid))+(v.sube?' · '+v.sube:''),a:(v.gec?v.gec+' geciken ':'')+(v.yak?v.yak+' yaklaşan':''),href:'#kontrol/'+e3(v.fid)+'/'+e3(v.sube||'~')}; }),'Geciken veya yaklaşan kontrol yok.'); }});
      var kz=window.Kaza.say(), kzl=Object.keys(kz.yerler).map(function(a3){ return kz.yerler[a3]; }).filter(aY);
      kutu(g,{sayi:kz.acik,ad:'Açık kaza / DÖF',alt:kz.gec?kz.gec+' tanesinin süresi geçmiş':'süresi geçen yok',ton:kz.gec?'uyari':'iyi',tik:function(){ ac('Açık kaza / DÖF',kzl.map(function(v){ return {b:firmaAd(firma(v.fid))+(v.sube?' · '+v.sube:''),a:v.acik+' açık'+(v.gec?' · '+v.gec+' süresi geçmiş':''),href:'#kaza/'+e3(v.fid)+'/'+e3(v.sube||'~')}; }),'Açık kaza kaydı yok.'); }});
      var ku=[]; Object.keys(V.lk.byUnit).forEach(function(a3){ var i3=a3.indexOf('|'), f3=a3.slice(0,i3), s3=a3.slice(i3+1), F3=firma(f3); if(!F3||F3.pasif||F3.arsiv) return; if(window.Kurul.gerekli(V.lk.byUnit[a3])) ku.push({fid:f3,sube:s3}); });
      var kg=window.Kurul.say(ku);
      if(ku.length) kutu(g,{sayi:kg.length,ad:'İSG kurulu',alt:ku.length+' şubede kurul gerekli',ton:kg.length?'uyari':'iyi',tik:function(){ ac('İSG kurulu',kg.map(function(x){ return {b:firmaAd(firma(x.fid))+(x.sube?' · '+x.sube:''),a:x.k==='yok'?'toplantı kaydı yok':'toplantı gecikmiş',href:'#kurul/'+e3(x.fid)+'/'+e3(x.sube||'~')}; }),'Geciken kurul yok.'); }});
    }catch(e){}
    sec('Kayıt ve şube bilgisi');
    try{ var oy=window.Ortak.yerler(UI).filter(function(y){ return !y.F.pasif&&!y.F.arsiv&&window.Ortak.say(y.F.id,y.sube)<window.Ortak.ALAN.length; });
      kutu(g,{sayi:oy.length,ad:'Şube bilgisi eksik',alt:oy.length?'ortak bilgileri tamamlanmamış yer':'hepsi tamam',ton:oy.length?'uyari':'iyi',tik:function(){ ac('Şube bilgisi eksik',oy.map(function(y){ return {b:firmaAd(y.F)+(y.sube?' · '+y.sube:''),a:window.Ortak.durumYazi(y.F.id,y.sube),href:window.Ortak.adres(y.F.id,y.sube)}; }),'Hepsi tamam.'); }}); }catch(e){}
    try{ var gm0=gorunmeyen(), gmN0=gm0.firmalar.length+gm0.subeler.length; if(gmN0) kutu(g,{sayi:gmN0,ad:"Teksen'de görünmeyen",alt:gm0.firmalar.length+' firma · '+gm0.subeler.length+' şube · onayınızla arşive/pasife/silme',ton:'uyari',tik:gmPencere}); 
      else if(V.gorulenSay!=null) kutu(g,{sayi:0,ad:"Teksen'de görünmeyen",alt:'son tam alımda '+V.gorulenSay+' kayıt görüldü; cihazda fazla kayıt yok ('+V.kayitSay+' kayıtlı)',ton:'iyi'});
      else kutu(g,{sayi:'?',ad:"Teksen'de görünmeyen",alt:'henüz tam Teksen alımı yapılmadı; “Teksen verisi al” ile tüm firmaları alın',ton:'uyari',tik:teksenPenceresi});
    }catch(e){}
    var son=V.data.meta.filter(function(m){ return m.k==='son'; })[0];
    if(son&&son.t) ana.appendChild(E('p','not','Teksen verisi en son '+new Date(son.t).toLocaleString('tr-TR')+' tarihinde alındı.'+(son.R&&son.R.kismi?' Kısmi alma — '+son.R.kismi+'. Diğer bilgiler daha eski olabilir.':'')));
  }

  function duz(x){ return H.trd(x).replace(/ı/g,'i'); }
  /* Aramada Türkçe harfler sade karşılıklarıyla da eşleşir */
  function sade(x){ return H.trd(x).replace(/[çğıöşü]/g,function(c){ return 'cgiosu'['çğıöşü'.indexOf(c)]; }); }

  /* ---- Firmalar: Firma → Şube → Personel → Evraklar (akis.js) ---- */
  function firmalarSayfa(fid,sb){
    var F=fid?firma(fid):null;
    var yol=fid?[sb!=null&&F&&birimler(F).length>1?['Şubeler','#firmalar/'+encodeURIComponent(fid)]:['Firmalar','#firmalar']]:null;
    sayfa('Firmalar','Sırayla firma, şube, personel ve evraklar. “Eksik” yazan satıra dokunun.',yol);
    var GM=gorunmeyen();
    if(!fid){
    (function(){ /* toplam döküm */
      var T=V.firmalar.length, ark=V.firmalar.filter(function(f){ return f.arsiv; }).length, pas=V.firmalar.filter(function(f){ return f.pasif&&!f.arsiv; }).length, akt=T-ark-pas;
      var sbT=0, sbP=0; V.firmalar.forEach(function(f){ if(f.pasif) return; (f.sb||[]).forEach(function(n){ if(n){ if(f.sbp&&f.sbp[n]) sbP++; else sbT++; } }); });
      var gm=gorunmeyen(), gmN=gm.firmalar.length+gm.subeler.length;
      var d=izgara(); d.classList.add('dokum');
      kutu(d,{sayi:T,ad:'Toplam firma',alt:akt+' aktif · '+pas+' pasif · '+ark+' arşiv'});
      kutu(d,{sayi:sbT,ad:'Aktif şube',alt:(sbP?sbP+' pasif şube · ':'')+'şubesiz firmalar hariç'});
      kutu(d,{sayi:gm.yok?'—':gmN,ad:"Teksen'de görünmeyen",alt:gm.yok||(gm.firmalar.length+' firma · '+gm.subeler.length+' şube'),ton:gmN?'uyari':'',tik:gmPencere});
    })();
    var pasifN=V.firmalar.filter(function(f){ return f.pasif; }).length+V.firmalar.reduce(function(t,f){ return t+Object.keys(f.sbp||{}).length; },0);
    if(pasifN){ var l=E('label','secim'), cb=E('input'); cb.type='checkbox'; cb.checked=PASIF; cb.addEventListener('change',function(){ PASIF=cb.checked; yonlendir(); }); l.appendChild(cb); l.appendChild(document.createTextNode(' Pasif / arşiv olanları da göster ('+pasifN+')')); ana.appendChild(l); }
    islem('Ziyaret sıklıkları',function(){ location.hash='#siklik'; });
    if(K.onayli()){ var firmaEkleFn=function(){ form('Firma ekle',[{k:'ad',ad:'Firma adı'}].concat(bilgiAlan()),function(v){ return '#firma/'+encodeURIComponent(K.firmaEkle(v)); }); }; islem('+ Firma ekle',firmaEkleFn); if(window.__firmaEkleAc){ window.__firmaEkleAc=0; setTimeout(firmaEkleFn,50); } }
    if(K.onayli()) islem2('Silinenler',silinenYerlerPenceresi);
    if(GM.firmalar.length||GM.subeler.length){
      var gy=E('p','not',"Teksen'de görünmeyen "+GM.firmalar.length+' firma ve '+GM.subeler.length+' şube var (listede yazar). Silinmez; arşive alınınca listeden kalkar, istediğiniz zaman geri açılır.'); ana.appendChild(gy);
      if(K.onayli()) islem2("Teksen'de görünmeyenleri arşive al",function(){ gmArsivle(GM); });
      if(K.onayli()) islem2("Teksen'de görünmeyenleri sil",function(){ gmSil(GM); });
    }
    }
    window.Akis.ciz(UI,fid,sb,{pasif:PASIF,gorunmeyen:GM});
  }

  /* O yerdeki SGK numarasıyla eşleşen bir Teksen kaydı var mı? */
  function bagli(fid,sb){ var F=firma(fid), inf=(sb?(F.sbi||{})[sb]:F.info)||{}, k=String(inf.sgk||'').replace(/\D/g,''); return !!k&&(V.lk.byUnit[fid+'|'+sb]||[]).some(function(r){ return String(r.sicil).replace(/\D/g,'')===k; }); }

  /* ---- Pasife alma, arşivleme, silme ---- */
  function uygula(fn){ try{ fn(); }catch(e){ alert(e.message||e); } yukle(); }
  function silDugmesi(F,sb){
    var fid=F.id, ad=sb===null?F.name:F.name+' / '+sb;
    if(K.teksenBagi(F,sb,V)){ ana.insertBefore(E('p','not',(sb===null?'Bu firmaya':'Bu şubeye')+' Teksen kaydı bağlı olduğu için silinemez; pasife alabilirsiniz.'),ana.querySelector('.islemler').nextSibling); return; }
    islem(sb===null?'Firmayı sil':'Şubeyi sil',function(){
      var n=0; Object.keys(V.kisiler).forEach(function(k){ if(sb===null?k.indexOf(fid+'|')===0:k===fid+'|'+sb) n+=(V.kisiler[k]||[]).length; });
      if(!confirm(ad+' silinsin mi?'+(n?'\nDİKKAT: Burada '+n+' kişi kayıtlı. Kişiler, silinen kayıt geri alınana kadar görünmez.':'')+'\n30 gün içinde Firmalar sayfasındaki “Silinenler” bölümünden geri alabilirsiniz.')) return;
      K.yerSil(fid,sb).then(function(){ history.replaceState(null,'',sb===null?'#firmalar':'#firma/'+encodeURIComponent(fid)); yukle(); },function(e){ alert(e.message||e); yukle(); });
    });
  }
  function silinenYerlerPenceresi(){
    pencereAc('Silinen firma ve şubeler'); penI.appendChild(E('p','not','Silinenler 30 gün saklanır. Geri almak için dokunun. Bu liste yedek dosyasına girmez.'));
    var hata=E('p','hata'); hata.setAttribute('role','alert'); penI.appendChild(hata);
    K.silinenYerler().then(function(a){
      if(!a.length) penI.appendChild(E('p','bilgi','Silinen firma veya şube yok.'));
      a.forEach(function(it){ var b=E('button','satir'); b.type='button'; b.appendChild(E('b',null,it.title)); b.appendChild(E('span',null,new Date(it.t).toLocaleString('tr-TR')+' tarihinde silindi'));
        b.addEventListener('click',function(){ if(!confirm(it.title+' geri alınsın mı?')) return; b.disabled=true; K.yerGeriAl(it.id).then(function(){ pen.close(); yukle(); },function(e){ b.disabled=false; hata.textContent=e.message||String(e); }); }); penI.appendChild(b); });
    },function(){ hata.textContent='Silinenler okunamadı.'; });
  }

  /* ---- Şubeler ---- */
  function firmaSayfa(fid){
    var F=firma(fid); if(!F){ location.replace('#firmalar'); return; }
    sayfa(firmaAd(F),'Bir şubeye dokunarak panosunu açın.',[['Firmalar','#firmalar']]);
    if(yazilabilir(F)){
      islem('+ Şube ekle',function(){ form('Şube ekle',[{k:'ad',ad:'Şube adı',not:'Şube adı sonradan bu uygulamadan değiştirilemez.'}].concat(bilgiAlan()),function(v){ K.subeEkle(fid,v); }); });
      islem('Firmayı düzenle',function(){ var kilit=bagli(fid,''); form('Firmayı düzenle',[{k:'ad',ad:'Kayıtlı firma adı',deger:F.name,not:'Teksen kaydı bağlı firmalarda sayfa başlığı Teksen’deki addan gelir.'}].concat(bilgiAlan(F.info,kilit)),function(v){ K.firmaDuzenle(fid,v); }); });
      if(F.pasif||F.arsiv) islem(F.arsiv?'Arşivden çıkar (aktif yap)':'Aktif yap',function(){ uygula(function(){ K.firmaDurum(fid,'aktif'); }); });
      if(!F.pasif) islem('Pasife al',function(){ if(confirm(F.name+' pasife alınsın mı? Listede gizlenir, kayıtları silinmez.')) uygula(function(){ K.firmaDurum(fid,'pasif'); }); });
      if(!F.arsiv) islem('Arşive al',function(){ if(confirm(F.name+' arşive alınsın mı? Listede gizlenir, kayıtları silinmez.')) uygula(function(){ K.firmaDurum(fid,'arsiv'); }); });
      silDugmesi(F,null);
    }
    if(F.pasif||F.arsiv) ana.appendChild(E('p','bilgi',F.arsiv?'Bu firma arşivde.':'Bu firma pasif.'));
    try{ var sT=window.Sektor.tur(F,firmaAd(F)); var sKutu=E('div','form'); var sL=E('label'); sL.appendChild(E('span',null,'Firmanın sektörü (acil durum, RD ve kontrol listesi buna göre açılır)')); var sS=document.createElement('select'); var s0=E('option',null,'Seçilmedi'); s0.value=''; sS.appendChild(s0); window.Sektor.LISTE.forEach(function(t){ var op=E('option',null,t.ad); op.value=t.k; if(sT&&sT.k===t.k) op.selected=true; sS.appendChild(op); }); sL.appendChild(sS); sKutu.appendChild(sL); if(!(F.sektor&&window.Sektor.bul(F.sektor))&&sT) sKutu.appendChild(E('p','not','Firma adından tahmin edildi; doğru değilse değiştirin.')); if(!yazilabilir(F)) sS.disabled=true; sS.addEventListener('change',function(){ uygula(function(){ window.Sektor.yaz(fid,sS.value); }); }); ana.appendChild(sKutu); }catch(e){}
    if(K.akkurt(F.name)) ana.appendChild(E('p','not','Akkurtlar kaydı bu uygulamada yalnızca görüntülenir.'));
    var g=izgara(), liste=birimler(F);
    /* Pasif şubeler bu sayfada her zaman erişilebilir kalır, geri açılabilsin */
    (F.sb||[]).forEach(function(n){ if(F.sbp&&F.sbp[n]&&!liste.some(function(u){ return u.sube===n; })) liste.push({fid:F.id,sube:n,ad:n,recs:V.lk.byUnit[F.id+'|'+n]||[]}); });
    liste.forEach(function(u){
      var w=uyariSay(u.recs), n=kisiler(u.fid,u.sube).length, adres=u.recs[0]&&u.recs[0].adres;
      kutu(g,{ad:u.ad,alt:(u.sube&&F.sbp&&F.sbp[u.sube]?'pasif · ':'')+(!u.recs.length?(u.sube&&!K.akkurt(F.name)?'Teksen\'de görünmüyor':'Teksen kaydı yok'):(w?w+' uyarı':'uyarı yok'))+' · '+n+' kişi'+(adres?' · '+adres:''),ton:(w||(!u.recs.length&&u.sube&&!K.akkurt(F.name)&&!(F.sbp&&F.sbp[u.sube])))?'uyari':'',href:panoAdres(u.fid,u.sube)});
    });
  }

  /* ---- Pano ---- */
  function panoSayfa(fid,sb){
    var F=firma(fid); if(!F){ location.replace('#firmalar'); return; }
    var recs=V.lk.byUnit[fid+'|'+sb]||[], L=kisiler(fid,sb), bugun=H.today(), cok=recs.length>1;
    sayfa(sb||'Firma geneli',firmaAd(F)+' için güncel durum özeti.',[['Firmalar','#firmalar'],['Şubeler','#firma/'+encodeURIComponent(fid)]]);
    var kayitliSube=!sb||(F.sb||[]).indexOf(sb)>=0;
    if(yazilabilir(F)){
      if(kayitliSube) islem(sb?'Şube bilgisini düzenle':'Firma bilgisini düzenle',function(){ form(sb?'Şube bilgisi':'Firma bilgisi',bilgiAlan(sb?(F.sbi||{})[sb]:F.info,bagli(fid,sb)),function(v){ K.subeDuzenle(fid,sb,v); }); });
      if(sb&&kayitliSube){
        var pasif=!!(F.sbp&&F.sbp[sb]);
        islem(pasif?'Şubeyi aktif yap':'Şubeyi pasife al',function(){ if(pasif||confirm(sb+' pasife alınsın mı? Listede gizlenir, kayıtları silinmez.')) uygula(function(){ K.subeDurum(fid,sb,!pasif); }); });
        silDugmesi(F,sb);
        if(pasif) ana.appendChild(E('p','bilgi','Bu şube pasif.'));
      }
    }
    var enF=encodeURIComponent(fid), enS=encodeURIComponent(sb||'~'), enS2=encodeURIComponent(sb||'');
    ana.appendChild(E('h2',null,'Ziyarette yapılacaklar')); var gA=izgara();
    if(yazilabilir(F)) kutu(gA,{ad:'1. Personeli güncelle',alt:'önce liste: ziyarette çekilen fotoğraf veya liste · '+L.length+' kişi kayıtlı',href:'#fotoper/'+enF+'/'+enS});
    kutu(gA,{ad:'2. Ziyaret formu',alt:window.Ziyaret.durumYazi(fid,sb),href:'#ziyaret/'+enF+'/'+enS2});
    kutu(gA,{ad:'Evraklar',alt:'şube evrakları, atama yazıları, hazır formlar',href:'#evrak/'+enF+'/'+enS});
    kutu(gA,{ad:'Kontrol listesi',alt:(function(){ try{ var t=window.Sektor.tur(F,firmaAd(F)); return t?t.ad+' için işaretli liste':'firmanın sektörüne göre liste'; }catch(e){ return 'sektöre göre liste'; } })(),href:'#kontrolliste/'+enF+'/'+enS});
    kutu(gA,{ad:'Toolbox',alt:'iş başı konuşması seç',href:'#toolbox'});
    kutu(gA,{ad:'Talimatlar',alt:'personelin görevine göre · '+L.length+' kişi',tik:function(){ window.TalimatSube={fid:fid,sube:sb||''}; location.hash='#talimat'; }});
    kutu(gA,{ad:'Kontrol ve ölçüm',alt:window.Kontrol.durumYazi(V,fid,sb),href:'#kontrol/'+enF+'/'+enS});
    kutu(gA,{ad:'İş kazası',alt:window.Kaza.durumYazi(fid,sb),href:'#kaza/'+enF+'/'+enS});
    kutu(gA,{ad:'Rapor al',alt:'bu şubenin eksik evrak, uygunsuzluk, kalan iş… PDF/Excel/Word',href:'#raporlar/sube/'+enF+'/'+enS});
    ana.appendChild(E('h2',null,'Durum')); var g=izgara(); var hDurum=ana.lastChild.previousSibling;
    var ad=function(r,x){ return cok?recAd(r)+' · '+x:x; };
    ana.appendChild(E('h2',null,'Şube bilgisi')); var gC=izgara();
    if(window.Ortak.yerler(UI).some(function(y){ return y.F.id===fid&&y.sube===sb; })) kutu(gC,{ad:'Şube ortak bilgileri',alt:window.Ortak.durumYazi(fid,sb),ton:window.Ortak.say(fid,sb)===window.Ortak.ALAN.length?'iyi':'uyari',href:window.Ortak.adres(fid,sb)});
    if(recs.length){
      var uyar=[], ziy=[], ugAcik=[], ugGec=0, bel=[], belKotu=0, belVar=false, egt=[], gorev=[], gorevEksik=0, tum={f:recs,h:V.data.h,u:V.data.u,d:V.data.d};
      recs.forEach(function(r){ var m=UY[r.sicil]; if(m) m.why.forEach(function(w){ uyar.push({b:w,a:cok?recAd(r):''}); }); });
      H.visitStats(tum,bugun).forEach(function(v){
        ziy.push({b:ad(v.f,v.last?'Son ziyaret '+H.vTr(v.last):'Ziyaret kaydı yok'),a:[v.last?v.days+' gün önce':'',v.per?'periyot yaklaşık '+v.per+' gün':'periyot bilinmiyor',v.late?v.late+' gün gecikmiş':''].filter(Boolean).join(' · ')});
        v.past.slice(1,13).forEach(function(d){ ziy.push({b:ad(v.f,H.vTr(d)),a:'önceki ziyaret'}); });
      });
      var sicil={}; recs.forEach(function(r){ sicil[r.sicil]=r; });
      V.data.u.filter(function(u){ return u.state==='acik'&&sicil[u.sicil]; }).sort(function(a,b){ return String(a.termin||'9').localeCompare(String(b.termin||'9')); }).forEach(function(u){
        var gec=u.termin&&u.termin<bugun; if(gec) ugGec++;
        ugAcik.push({u:u,b:ad(sicil[u.sicil],u.tanim||'(tanım yok)'),a:[u.elleKontrol?'İşaretiniz kontrol edilmeli':'',u.onem,u.termin?'termin '+(/^\d{4}-\d{2}-\d{2}/.test(u.termin)?H.vTr(u.termin.slice(0,10)):u.termin):'termin yok',gec?'süresi geçmiş':'',u.gorunmuyor?'son Teksen alımında görünmedi':''].filter(Boolean).join(' · ')});
      });
      recs.forEach(function(r){
        var x=V.data.d.filter(function(d){ return d.sicil===r.sicil; })[0];
        if(!x||!x.docs||!Object.keys(x.docs).length){ bel.push({b:ad(r,'Belge bilgisi alınmamış'),a:''}); return; }
        belVar=true;
        H.DTYPES.forEach(function(t){ var s=H.docEval(t[0],x.docs[t[0]],r.tehlike,bugun); if(H.CORE.indexOf(t[0])>=0&&(s.s==='yok'||s.s==='eski')) belKotu++; var h=window.Akis.hedef(UI,F,sb,r,t[0]); bel.push({b:ad(r,t[1])+(h?' ›':''),a:s.msg+(s.last?' · son dosya '+H.vTr(s.last):''),href:h?h.href:null,once:h&&h.once}); });
      });
      var egtSorun=false;
      H.staffStats(tum,bugun).forEach(function(x){
        if(!x.egitim||x.egEski||x.egitim.eksik>0) egtSorun=true;
        egt.push({b:ad(x.f,x.egitim?'Son eğitim '+H.vTr(x.egitim.d):'Eğitim kaydı yok'),a:x.egitim?'eğitim alan '+x.egitim.tamam+', almayan '+x.egitim.eksik+(x.egEski?' · yenilenmeli':''):''});
        if(!x.persVar) gorev.push({b:ad(x.f,'Hizmet kaydı yok'),a:'karşılaştırma yapılamadı'});
        else if(!x.pers.length) gorev.push({b:ad(x.f,'Görevlendirmeler gerekli sayıda'),a:''});
        else x.pers.forEach(function(p){ gorevEksik++; gorev.push({b:ad(x.f,p.t),a:'görevli '+p.mev+', gereken '+p.gerekli}); });
      });
      var b=function(sayi,adi,alt,ton,satir,bos){ kutu(g,{sayi:sayi,ad:adi,alt:alt,ton:ton,tik:function(){ ac(adi,satir,bos); }}); };
      b(uyar.length,'Uyarılar','bakılacak konu',uyar.length?'uyari':'iyi',uyar,'Uyarı yok.');
      var son=H.visitStats(tum,bugun), gecZ=son.some(function(v){ return v.state==='gec'||v.state==='yok'; });
      b(null,'Ziyaretler',cok?recs.length+' kayıt':(son[0].last?'son: '+H.vTr(son[0].last):'kayıt yok'),gecZ?'uyari':'',ziy);
      var isaretli=V.data.u.filter(function(u){ return u.elle&&sicil[u.sicil]; }).map(function(u){ return {u:u,b:ad(sicil[u.sicil],u.tanim||'(tanım yok)'),a:'Kapatma: '+H.vTr(u.elle.tarih)+' · uygulamada işaretli, Teksen’de açık'}; });
      var isy=window.UygKapat.yazi(window.UygKapat.sayim(V.data.u.filter(function(u){ return sicil[u.sicil]; })));
      kutu(g,{sayi:ugAcik.length,ad:'Açık uygunsuzluk',alt:ugGec+' tanesinin süresi geçmiş'+(isy?' · '+isy:''),ton:ugGec||ugAcik.some(function(x){ return x.u.elleKontrol; })?'uyari':'',tik:function(){ uygPenceresi(F,ugAcik,isaretli); }});
      b(belVar?belKotu:'–','Belgeler',belVar?'temel belge eksik veya yenilenmeli':'bilgi alınmamış',belKotu?'uyari':'',bel);
      b(null,'Eğitim',egtSorun?'kontrol gerekli':'uyarı yok',egtSorun?'uyari':'iyi',egt);
      b(gorevEksik,'Görevlendirme','eksik görev türü',gorevEksik?'uyari':'',gorev);
    }
    if(window.Kurul&&window.Kurul.gerekli(recs)) kutu(gC,{ad:'İSG Kurulu',alt:window.Kurul.durumYazi(fid,sb),ton:window.Kurul.durum(fid,sb).k==='gec'?'uyari':'',href:'#kurul/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sb||'~')});
    kutu(gC,{sayi:L.length,ad:'Personel',alt:'kayıtlı kişi · eğitim durumları',href:'#personel/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sb||'')});
    if(!g.children.length){ g.remove(); ana.removeChild(hDurum); }
    if(!recs.length) ana.appendChild(E('p','bilgi','Bu şubeye bağlı Teksen kaydı yok; ziyaret, uygunsuzluk ve belge kutuları bu yüzden görünmüyor.'));
  }

  /* Açık uygunsuzluklar ve elle kapalı işaretlenenler. Akkurtlar'da ve kayıt işlemleri kapalıyken yalnız görüntülenir. */
  function uygPenceresi(F,acik,isaretli){
    var yazar=yazilabilir(F);
    function satir(x){
      var u=x.u, ham=(V.data.uTeksen||[]).filter(function(y){ return y.id===u.id; })[0]||u;
      var izin=yazar&&!K.akkurt(((V.lk.byRec[u.sicil]||{}).sube)||'');
      satirEkle({b:x.b,a:x.a,tik:izin?function(){
        window.UygKapat.formAc(UI,Object.assign({},ham,{elleKontrol:u.elleKontrol}),function(){ pen.close(); isaretYenile(); yonlendir(); },function(){ uygPenceresi(F,acik,isaretli); });
      }:null});
    }
    pencereAc('Açık uygunsuzluk');
    if(yazar&&(acik.length||isaretli.length)) penI.appendChild(E('p','not','Kapatma işareti koymak, değiştirmek veya kaldırmak için kayda dokunun.'));
    if(!acik.length) penI.appendChild(E('p','bilgi','Kayıtlı açık uygunsuzluk yok.'));
    acik.forEach(satir);
    if(isaretli.length){ penI.appendChild(E('h3',null,'Sizin işaretinizle kapalı ('+isaretli.length+')')); isaretli.forEach(satir); }
    penI.scrollTop=0;
  }
  /* İşaret değişince Teksen verisi yeniden okunmadan sayılar güncellenir */
  function isaretYenile(){
    if(!V) return;
    window.UygKapat.uygula(V);
    OZ=H.ozet(V.data,V.lk,H.today()); UY={}; OZ.rows.forEach(function(m){ UY[m.f.sicil]=m; });
  }

  /* Personel sayfasının kullandığı ortak ekran parçaları */
  var UI={E:E,sayfa:sayfa,izgara:izgara,kutu:kutu,islem:islem,firma:firma,firmaAd:firmaAd,birimler:birimler,panoAdres:panoAdres,
    teksenYok:function(){ var g=izgara(); kutu(g,{ad:'Teksen verisi al',alt:'ziyaret, uygunsuzluk ve belge bilgisi için',href:'#tek'}); kutu(g,{ad:'Firmalar',alt:'Teksen olmadan da personel, evrak ve talimat işleri yapılır',href:'#firmalar'}); },
    veri:function(){ return V; },pencere:function(b){ pencereAc(b); return penI; },kapat:function(){ pen.close(); },yenileSonra:function(){ pen.addEventListener('close',function(){ yukle(); },{once:true}); },yenile:function(){ yukle(); },ciz:function(){ yonlendir(); },isaretYenile:isaretYenile};

  function coz(x){ try{ return decodeURIComponent(x||''); }catch(e){ return ''; } }
  function yonlendir(){
    if(!V) return; if(pen.open) pen.close();
    (function(){ var g=window.__gecmis=window.__gecmis||[]; if(g[g.length-1]!==location.hash){ g.push(location.hash||'#ana'); if(g.length>60) g.shift(); } })();
    var p=location.hash.slice(1).split('/'), s=p[0]||'ana';
    if(s==='firmalar') firmalarSayfa(coz(p[1]),p.length>2?coz(p[2]):null); else if(s==='firma') firmaSayfa(coz(p[1])); else if(s==='pano') panoSayfa(coz(p[1]),coz(p[2])); else if(s==='personel') window.Personel.sayfa(UI,coz(p[1]),coz(p[2])); else if(s==='fark') window.FarkEsit.sayfa(UI); else if(s==='prog') window.Merkez.prog(UI); else if(s==='bugun') window.Merkez.bugun(UI,coz(p[1])); else if(s==='isler') window.Merkez.firma(UI,coz(p[1])); else if(s==='uyarilar') bugunSayfa(); else if(s==='evraklar') window.Merkez.evrak(UI); else if(s==='egitim') window.Merkez.egitim(UI); else if(s==='yeni') window.Merkez.yeni(UI); else if(s==='siklik') window.Siklik.sayfa(UI,coz(p[1])); else if(s==='evrakoku') window.EvrakOku.sayfa(UI); else if(s==='animasyon') window.Animasyon.sayfa(UI,p[1]!=null?coz(p[1]):''); else if(s==='slaytlar') window.EgitimIcerik.slaytlar(UI); else if(s==='okul') window.OkulSeti.sayfa(UI); else if(s==='kontrolliste') window.Sektor.sayfa(UI,coz(p[1]),(p[2]&&coz(p[2])!=='~'?coz(p[2]):'')); else if(s==='icerik') { if(p[1]) window.EgitimIcerik.konu(UI,coz(p[1])); else window.EgitimIcerik.liste(UI); } else if(s==='tek') window.Merkez.teksen(UI,teksenPenceresi,sonTeksen()); else if(s==='ayarlar') ayarSayfa(); else if(s==='depo') window.Depo.sayfa(UI); else if(s==='temel') window.TemelProgram.sayfa(UI); else if(s==='katilim') window.Katilim.sayfa(UI,coz(p[1])); else if(s==='sinav') window.Sinav.sayfa(UI); else if(s==='ontest') window.OnTest.sayfa(UI); else if(s==='talimat') { if(p[1]) window.Talimat.konu(UI,coz(p[1])); else window.Talimat.liste(UI); } else if(s==='toolbox') { if(p[1]) window.Toolbox.konu(UI,coz(p[1])); else window.Toolbox.liste(UI); } else if(s==='kaza') window.Kaza.sayfa(UI,p[1]?coz(p[1]):'',p[2]?coz(p[2]):''); else if(s==='kurul') window.Kurul.sayfa(UI,p[1]?coz(p[1]):'',p[2]?coz(p[2]):''); else if(s==='evrakliste') window.EvrakListesi.sayfa(UI,p[1]?coz(p[1]):'',p[2]?coz(p[2]):''); else if(s==='plan') window.Plan.sayfa(UI)
    else if(s==='yillik') window.Yillik.sayfa(UI,p[1]?coz(p[1]):'',p[2]?coz(p[2]):'',p.length>3?coz(p[3]):undefined); else if(s==='degerlendirme') window.Degerlendirme.sayfa(UI); else if(s==='koton') window.Koton.sayfa(UI); else if(s==='acildurum') window.AcilDurum.sayfa(UI,coz(p[1]),(coz(p[2])==='~'?'':coz(p[2]))); else if(s==='fotoper') window.FotoPer.sayfa(UI,coz(p[1]),coz(p[2])); else if(s==='risk') window.Risk.sayfa(UI,coz(p[1]),(coz(p[2])==='~'?'':coz(p[2]))); else if(s==='rdsoru') window.RdSoru.sayfa(UI,coz(p[1]),(coz(p[2])==='~'?'':coz(p[2]))); else if(s==='ortak') window.Ortak.sayfa(UI,coz(p[1]),coz(p[2])); else if(s==='risk') window.Eski.sayfa(UI,'risk'); else if(s==='sertifika') { if(p[1]) window.Sertifika.sayfa(UI,coz(p[1]),(coz(p[2])==='~'?'':coz(p[2]))); else window.Eski.sayfa(UI,'cert'); } else if(s==='hazirla') window.Hazirla.sayfa(UI,coz(p[1]),coz(p[2]),(coz(p[3])==='~'?'':coz(p[3]))); else if(s==='evraktakim') window.EvrakTakim.sayfa(UI,coz(p[1]),(coz(p[2])==='~'?'':coz(p[2]))); else if(s==='birlikte') window.Birlikte.sayfa(UI,coz(p[1]),(coz(p[2])==='~'?'':coz(p[2])),coz(p[3])); else if(s==='personelevrak') window.PersonelEvrak.sayfa(UI,coz(p[1]),(coz(p[2])==='~'?'':coz(p[2]))); else if(s==='eskievrak') { var ef=coz(p[2]),es=(coz(p[3])==='~'?'':coz(p[3])); window.Eski.sayfa(UI,coz(p[1]),['Şube evrakları','#evrak/'+encodeURIComponent(ef)+'/'+encodeURIComponent(es||'~')],{fid:ef,sube:es}); } else if(s==='sertifikaeski') { var gf=coz(p[1]),gs=(coz(p[2])==='~'?'':coz(p[2])); window.Eski.sayfa(UI,'cert',['Şube evrakları','#evrak/'+encodeURIComponent(gf)+'/'+encodeURIComponent(gs||'~')]); } else if(s==='acilrehber') window.Eski.sayfa(UI,'acilrehber'); else if(s==='afis') window.Eski.sayfa(UI,'afis'); else if(s==='ocr') window.Eski.sayfa(UI,'ocr'); else if(s==='evrak') window.Evrak.sayfa(UI,coz(p[1]),coz(p[2])); else if(s==='karne') window.Karne.sayfa(UI); else if(s==='kontrol') window.Kontrol.sayfa(UI,p[1]?coz(p[1]):'',p[2]?coz(p[2]):''); else if(s==='program') window.Program.sayfa(UI,coz(p[1])); else if(s==='takvim') window.Hazirlik.sayfa(UI); else if(s==='raporlar') window.Rapor.sayfa(UI,p[1]?coz(p[1]):null,p[2]?coz(p[2]):null,p[3]!=null?coz(p[3]):null); else if(s==='ziyaret') window.Ziyaret.sayfa(UI,coz(p[1]),coz(p[2])); else if(s==='esitle') window.Esitle.sayfa(UI); else if(s==='zform') window.Ziyaret.formSayfa(UI,coz(p[1])); else anaSayfa();
    var grup=(function(){
      if(/^(firma|pano|firmalar)$/.test(s)) return 'firmalar';
      /* Şubeye bağlı sayfalar (firma/şube adresiyle açılanlar) Firmalar sekmesinde kalır */
      if(p[1]&&/^(kaza|kontrol|ziyaret|personel|fotoper|kurul)$/.test(s)) return 'firmalar';
      if(/^(prog|yeni|bugun|isler|uyarilar|takvim|ziyaret|zform|kontrol|kaza|karne)$/.test(s)) return 'bugun';
      if(/^(evraklar|evrak|depo|yillik|degerlendirme|risk|rdsoru|acildurum|koton|afis|acilrehber|evrakoku|ocr|raporlar|ortak|fotoper|evraktakim|birlikte|kontrolliste)$/.test(s)) return 'evraklar';
      if(/^(egitim|icerik|slaytlar|okul|temel|animasyon|personel|katilim|sinav|sertifika|talimat)$/.test(s)) return 'egitim';
      if(/^(tek|esitle|fark|siklik)$/.test(s)) return 'tek';
      if(s==='ayarlar') return 'ayarlar';
      return 'ana';
    })();
    document.querySelectorAll('[data-sekme]').forEach(function(a){ var on=a.getAttribute('data-sekme')===grup; if(on) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
    var m=grup; if(!document.querySelector('[data-menu="'+m+'"]')) m='ana';
    document.querySelectorAll('[data-menu]').forEach(function(a){ if(a.getAttribute('data-menu')===m) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
    var cur=document.querySelector('#yanmenu details [aria-current]'); if(cur) cur.closest('details').open=true;
    if(!window.__izg){ window.__izg=1; var bek=0, yap=function(){ bek=0; var A=document.getElementById('ana'); if(!A) return; A.querySelectorAll('*').forEach(function(p){ if(p.classList.contains('satir-izgara')||p.tagName==='DETAILS'&&false) return; var n=0; for(var c=p.firstElementChild;c;c=c.nextElementSibling){ if(c.classList.contains('satir')) n++; } if(n>=2) p.classList.add('satir-izgara'); }); };
      new MutationObserver(function(){ if(!bek){ bek=1; setTimeout(yap,30); } }).observe(document.getElementById('ana'),{childList:true,subtree:true}); }
    gruplaSayfa(s);
    ana.setAttribute('data-sayfa',s);
    menuUyari();
    window.scrollTo(0,0);
  }
  /* Uzun sayfalarda H2 başlıklarına göre açılır bölümler: ilk ve son bölüm açık (son bölümde kaydet/indir düğmeleri olabilir) */
  function gruplaSayfa(s){
    try{
      var ana=document.getElementById('ana'), kap=null;
      if(/^(isler|evrak|evraktakim)$/.test(s)) kap=ana;
      else if(s==='ortak') kap=ana.querySelector('.form');
      else if(s==='katilim'){
        kap=ana.querySelector('#katilim'); if(!kap) return;
        var H=[['Eğitim türü','1. Eğitimin bilgileri'],['Katılımcılar','2. Katılımcılar'],['Çıktı biçimi','3. Çıktı']];
        H.forEach(function(h){ for(var c=kap.firstElementChild;c;c=c.nextElementSibling){ if(c.tagName==='H2') continue; var sp=c.querySelector&&c.querySelector('span'); var t=(c.tagName==='LABEL'&&sp)?sp.textContent:''; if(t.indexOf(h[0])===0){ var e=document.createElement('h2'); e.textContent=h[1]; kap.insertBefore(e,c); break; } } });
      }
      else if(s==='karne'){
        var B=ana.querySelectorAll('.karne-birim'); if(B.length>1) B.forEach(function(b,i){ var h=b.querySelector('h3'); if(!h||b.parentNode.tagName==='DETAILS') return; var d=document.createElement('details'); d.className='depo-grup'; d.open=i===0; var sm=document.createElement('summary'); sm.textContent=h.textContent; d.appendChild(sm); b.parentNode.insertBefore(d,b); h.remove(); d.appendChild(b); });
        return;
      }
      if(!kap) return;
      var hs=[].filter.call(kap.children,function(c){ return c.tagName==='H2'; });
      if(hs.length<2) return;
      hs.forEach(function(h,i){
        var d=document.createElement('details'); d.className='depo-grup'; d.open=(i===0||i===hs.length-1||(s==='katilim'&&i===1));
        var sm=document.createElement('summary'); sm.textContent=h.textContent; d.appendChild(sm);
        var n=h.nextSibling; kap.insertBefore(d,h); while(n&&!(n.nodeType===1&&n.tagName==='H2')){ var nx=n.nextSibling; d.appendChild(n); n=nx; }
        h.remove();
      });
    }catch(e){}
  }
  /* Sol menüde eşitleme sorunu veya onay bekleyen iş işareti */
  function menuUyari(){
    var x=document.getElementById('menu-uyari'), y=window.TeksenEsit.soruVar()?'onayınız bekliyor':(window.Esitle.hataVar()?'eşitleme sorunu':'');
    x.hidden=!y; if(y){ x.title=y; x.setAttribute('aria-label',y); }
    var gi=x.closest('details')&&x.closest('details').querySelector('.grup-isaret'); if(gi){ gi.hidden=!y||x.closest('details').open; if(y){ gi.title=y; gi.setAttribute('aria-label',y); gi.setAttribute('role','img'); } }
  }
  window.menuUyari=menuUyari;
  /* Veri okunmadan pencere açılmaz */
  document.querySelectorAll('#yanmenu details').forEach(function(d){ d.addEventListener('toggle',menuUyari); });
  var sira=0;
  function yukle(){
    var n=++sira;
    return window.Veri.oku().then(function(v){
      if(n!==sira) return;
      var ek=0; try{ ek=window.Kayit.otomatik(v.lk.unmatched); }catch(e){ v.hata.push('Otomatik kayıt yapılamadı: '+(e&&e.message||e)); }
      if(ek) return window.Veri.oku().then(function(y){ if(n!==sira) return; y.eklenen=ek; goster(y); });
      goster(v);
    }).catch(function(e){ ana.textContent=''; ana.appendChild(E('p','bilgi uyari','Veriler gösterilemedi: '+(e&&e.message||e))); });
  }
  function goster(v){
      V=v;
      var evp={get:function(fid,sb){ return kisiler(fid,sb); }};
      window.__evpApi=evp;
      OZ=H.ozet(V.data,V.lk,H.today()); UY={}; OZ.rows.forEach(function(m){ UY[m.f.sicil]=m; });
      yonlendir();
      window.Esitle.baslat(UI);
  }
  window.addEventListener('hashchange',yonlendir);
  /* Eski uygulamada yapılan değişiklikler, bu sayfaya dönünce görünsün */
  document.addEventListener('visibilitychange',function(){ if(!document.hidden&&!pen.open&&!/^#(ziyaret|zform)/.test(location.hash)&&!document.getElementById('kontrol-form')) yukle(); }); /* ziyaret formu yazarken yerinden oynamasın */
  yukle();
})();
