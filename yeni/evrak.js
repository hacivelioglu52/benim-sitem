/* Evrak sayfası: kayıtlı Teksen belge bilgilerini listeler. Hiçbir kaydı YAZMAZ, DEĞİŞTİRMEZ, SİLMEZ.
   Durum kuralı hesap.js docEval ile aynıdır. */
window.Evrak=(function(){
  var H=window.Hesap;
  /* sıra: önce ilgilenilmesi gerekenler */
  var DURUM=[['eksik','Eksik veya yenilenecek'],['yak','Yaklaşıyor'],['kontrol','Kontrol edilmeli'],['verisiz','Bilgi alınmamış'],['uygun','Güncel']];
  var KOD={yok:'eksik',eski:'eksik',yak:'yak',bil:'kontrol',ok:'uygun'};
  var SEC={durum:'',tur:'',ara:''}, ADIM=100;

  function durumAdi(k){ return DURUM.filter(function(d){ return d[0]===k; })[0][1]; }
  function gizli(F,sube){ return !!F&&!!(F.pasif||F.arsiv||(sube&&F.sbp&&F.sbp[sube])); }

  function satirlar(UI){
    var V=UI.veri(), bugun=H.today(), dM={}, out=[], gizlenen=0;
    V.data.d.forEach(function(x){ dM[x.sicil]=x.docs; });
    V.data.f.forEach(function(r){
      var l=V.lk.byRec[r.sicil]||null, F=l?UI.firma(l.fid):null;
      if(gizli(F,l&&l.sube)){ gizlenen++; return; }
      var yer=H.yerAd(r), dd=dM[r.sicil];
      var ortak={sicil:r.sicil,yer:yer,fid:F?l.fid:'',sube:F?l.sube:'',firma:F?UI.firmaAd(F):''};
      if(!dd||!Object.keys(dd).length){ out.push(Object.assign({tur:'',ad:'Belge bilgisi',d:'verisiz',msg:'Bu kaydın belge bilgisi alınmamış',last:'',dosya:''},ortak)); return; }
      H.DTYPES.forEach(function(t){
        var e=H.docEval(t[0],dd[t[0]],r.tehlike,bugun);
        out.push(Object.assign({tur:t[0],ad:t[1],d:KOD[e.s],msg:e.msg,last:e.last,dosya:e.ad},ortak));
      });
    });
    var sira={}; DURUM.forEach(function(d,i){ sira[d[0]]=i; });
    out.sort(function(a,b){ return H.trd(a.yer).localeCompare(H.trd(b.yer),'tr')||sira[a.d]-sira[b.d]; });
    return {liste:out,gizlenen:gizlenen};
  }

  /* Tatbikat notu: tatbikat yapılamadığında açıklama ve AVM yönetimine başvuru kaydı. Yalnız cihazda durur, yedeğe girer. Belge durumunu (uyarıyı) değiştirmez. */
  var TNOT='kigu-tatnot-v1';
  function tatOku(){ var o=null; try{ o=JSON.parse(localStorage.getItem(TNOT)||'null'); }catch(e){} if(!o||typeof o.n!=='object'||!o.n) o={v:1,n:{}}; return o; }
  function tatbikatNot(UI,s,p){
    var E=UI.E, o=tatOku(), k=o.n[s.sicil]||{ac:'',bas:false,tarih:''};
    p.appendChild(E('h3',null,'Tatbikat notu'));
    p.appendChild(E('p','not','Tatbikat yapılamadıysa nedenini yazın. AVM yönetimine yazılı başvuru yaptıysanız işaretleyin. Bu not uyarıyı kaldırmaz; yalnız kayıt tutar.'));
    var ta=E('textarea'); ta.rows=3; ta.style.width='100%'; ta.value=k.ac||''; ta.placeholder='Açıklama (örn. AVM yönetiminden cevap bekleniyor)'; p.appendChild(ta);
    var l=E('label','satir'); var cb=E('input'); cb.type='checkbox'; cb.checked=!!k.bas; l.appendChild(cb); l.appendChild(E('span',null,' AVM yönetimine yazılı başvuru yapıldı')); p.appendChild(l);
    var dt=E('input'); dt.type='date'; dt.value=k.tarih||''; dt.style.margin='4px 0'; p.appendChild(dt);
    var ms=E('p','not',''); var bt=E('button','satir ana','Notu kaydet'); bt.type='button';
    bt.addEventListener('click',function(){ try{ var x=tatOku(); x.n[s.sicil]={ac:ta.value.trim(),bas:cb.checked,tarih:dt.value}; localStorage.setItem(TNOT,JSON.stringify(x)); if(window.Esitle&&window.Esitle.degisti) window.Esitle.degisti(); ms.textContent='Kaydedildi.'; }catch(e){ ms.textContent='Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'; } });
    p.appendChild(bt); p.appendChild(ms);
  }
  function tatbikatOzet(sicil){ var k=tatOku().n[sicil]; if(!k||(!k.ac&&!k.bas)) return ''; return (k.bas?'AVM başvurusu yapıldı'+(k.tarih?' ('+H.vTr(k.tarih)+')':''):'')+(k.bas&&k.ac?' · ':'')+(k.ac?'not: '+k.ac:''); }
  function ayrinti(UI,s){
    var E=UI.E, p=UI.pencere(s.ad);
    [['Firma / şube',s.yer],['Durum',durumAdi(s.d)],['Açıklama',s.msg],['Son dosya tarihi',s.last?H.vTr(s.last):'–'],['Dosya adı',s.dosya||'–']].forEach(function(x){
      var d=E('div','satir'); d.appendChild(E('b',null,x[0])); d.appendChild(E('span',null,x[1])); p.appendChild(d);
    });
    p.appendChild(E('p','not','Dosyanın kendisi bu uygulamada yoktur; Teksen’den alınan ad ve tarih gösterilir.'));
    if(s.fid&&(s.d==='eksik'||s.d==='yak'||s.d==='kontrol')&&window.Akis){ var Fh=UI.firma(s.fid), rh=null; UI.veri().data.f.forEach(function(x){ if(x.sicil===s.sicil) rh=x; }); var h=null; try{ h=Fh&&window.Akis.hedef(UI,Fh,s.sube,rh,s.tur); }catch(er){}
      if(h){ var ah=E('a','satir ana'); ah.href=h.href; ah.appendChild(E('b',null,'Hazırla: '+h.yazi+' ›')); ah.addEventListener('click',function(){ if(h.once) h.once(); UI.kapat(); }); p.appendChild(ah); }
      else p.appendChild(E('p','not',s.tur==='sozlesme_dosya'?'İSG Katip sözleşmesi İSG-Katip’ten alınıp yüklenir; bu uygulamada hazırlanmaz.':'Bu belge için uygulamada hazır bir araç yok; belgeyi Teksen’e yükleyin.')); }
    if(s.fid&&s.tur==='tatbikat_plani_dosya') tatbikatNot(UI,s,p);
    if(s.fid){ var a=E('a','satir'); a.href=UI.panoAdres(s.fid,s.sube); a.appendChild(E('b',null,'Şube panosuna git ›')); a.addEventListener('click',function(){ UI.kapat(); }); p.appendChild(a); }
  }

  /* Evrak: firma → şube → o şubenin belgeleri. Her belge ilgili şubesinin altında görünür. */
  function sayfa(UI,fid,sube){
    var E=UI.E, ana=document.getElementById('ana');
    var R=satirlar(UI), bk=[['Evrak','#evraklar']];
    if(!R.liste.length){ UI.sayfa('Evrak durumu','Firma belgelerinin bugünkü durumu.',bk); ana.appendChild(E('p','bilgi',R.gizlenen?'Yalnız pasif veya arşivdeki kayıtlar var; bunlar listelenmez.':'Bu tarayıcıda kayıtlı Teksen verisi yok.')); UI.teksenYok(); return; }
    var firmalar={}; R.liste.forEach(function(s){ if(s.fid){ var f=firmalar[s.fid]=firmalar[s.fid]||{ad:s.firma,sube:{},say:0}; var sb=f.sube[s.sube]=f.sube[s.sube]||{say:0,satir:[]}; sb.satir.push(s); if(s.d==='eksik'||s.d==='yak'){ f.say++; sb.say++; } } });
    function adr(f,sb){ return '#evrak/'+encodeURIComponent(f)+(sb==null?'':'/'+encodeURIComponent(sb===''?'~':sb)); }
    var acik=!!sube; if(sube==='~'){ sube=''; acik=true; }
    var F=firmalar[fid];
    var grupAcik=true; try{ grupAcik=localStorage.getItem('kigu-grup')!=='0'; }catch(e){}
    var gh=H.grupHarita(Object.keys(firmalar).map(function(k){ return firmalar[k].ad; })), GR={};
    if(grupAcik) Object.keys(firmalar).forEach(function(k){ var a=gh(firmalar[k].ad); (GR[a]=GR[a]||[]).push(k); });
    if(!F&&fid&&fid.indexOf('g~')===0){
      var gk=fid.slice(2), ids=GR[gk]||[];
      UI.sayfa(ids.length?firmalar[ids[0]].ad:'Firma grubu','Firmayı seçin.',[['Evrak durumu','#evrak']]);
      var gg=UI.izgara(); ids.forEach(function(k){ var x=firmalar[k], n=Object.keys(x.sube).length; UI.kutu(gg,{sayi:x.say||'',ad:x.ad,alt:n+' şube',ton:x.say?'uyari':'',href:adr(k)}); });
      return;
    }
    var tek=F&&Object.keys(F.sube).length===1?Object.keys(F.sube)[0]:null;

    if(!F){
      /* 1. basamak: firmalar */
      UI.sayfa('Evrak durumu','Önce firmayı seçin. Rozet, eksik veya yaklaşan belge sayısıdır.',bk);
      var top={}; R.liste.forEach(function(s){ top[s.d]=(top[s.d]||0)+1; });
      ana.appendChild(E('p','not',DURUM.filter(function(d){ return top[d[0]]; }).map(function(d){ return d[1]+': '+top[d[0]]; }).join(' · ')));
      var q=E('input','ara'); q.type='search'; q.placeholder='Firma ara'; q.setAttribute('aria-label','Firma ara'); ana.appendChild(q);
      var g=UI.izgara(), daha=E('button','dugme','Daha fazla göster'); daha.type='button'; ana.appendChild(daha); var sinir=40;
      var L=Object.keys(firmalar).map(function(k){ return {id:k,f:firmalar[k]}; }).sort(function(a,b){ return (b.f.say-a.f.say)||a.f.ad.localeCompare(b.f.ad,'tr'); });
      function ciz(){ g.textContent=''; var ara=H.trd(q.value.trim()); var on=L.filter(function(x){ return !ara||H.trd(x.f.ad).indexOf(ara)>=0; });
        var goster=[], gor={}; on.forEach(function(x){ var a=grupAcik?gh(x.f.ad):null, ids=a&&GR[a]; if(ids&&ids.length>1){ if(gor[a]) return; gor[a]=1; var top=0,sb=0; ids.forEach(function(k){ top+=firmalar[k].say; sb+=Object.keys(firmalar[k].sube).length; }); var en=ids.map(function(k){ return firmalar[k].ad; }).sort(function(p,q){ return p.length-q.length; })[0]; goster.push({say:top,ad:en,alt:ids.length+' firma · '+sb+' şube',href:'#evrak/'+encodeURIComponent('g~'+a)}); } else goster.push({say:x.f.say,ad:x.f.ad,alt:Object.keys(x.f.sube).length+' şube',href:adr(x.id)}); });
        goster.slice(0,sinir).forEach(function(x){ UI.kutu(g,{sayi:x.say||'',ad:x.ad,alt:x.alt,ton:x.say?'uyari':'',href:x.href}); });
        if(!on.length) g.appendChild(E('p','bilgi','Uyan firma yok.')); daha.hidden=goster.length<=sinir; }
      q.addEventListener('input',function(){ sinir=40; ciz(); }); daha.addEventListener('click',function(){ sinir+=40; ciz(); }); ciz(); return;
    }
    if(F&&!acik&&tek!=null){ sube=tek; acik=true; }
    if(!acik||!F.sube[sube]){
      /* 2. basamak: şubeler */
      UI.sayfa(F.ad,'Şubeyi seçin.',[['Evrak durumu','#evrak']]);
      var g2=UI.izgara(); Object.keys(F.sube).sort(function(a,b){ return a.localeCompare(b,'tr'); }).forEach(function(k){ var b=F.sube[k]; UI.kutu(g2,{sayi:b.say||'',ad:k||'Firma geneli',alt:b.satir.length+' belge',ton:b.say?'uyari':'',href:adr(fid,k)}); });
      return;
    }
    /* 3. basamak: şubenin belgeleri */
    var B=F.sube[sube];
    UI.sayfa(F.ad+(sube?' · '+sube:''),'Bu şubenin belgeleri. Bir belgeye basınca ayrıntısı açılır.',[[tek!=null?'Evrak durumu':F.ad,tek!=null?'#evrak':adr(fid)]]);
    ana.appendChild(E('h2',null,'Zorunlu evraklar'));
    var g3=UI.izgara(), sira={}; DURUM.forEach(function(d,i){ sira[d[0]]=i; });
    function hedefAl(s){ if(!(s.fid&&(s.d==='eksik'||s.d==='yak'||s.d==='kontrol')&&window.Akis)) return null; var Fh=UI.firma(s.fid), rh=null; UI.veri().data.f.forEach(function(x){ if(x.sicil===s.sicil) rh=x; }); try{ return Fh&&window.Akis.hedef(UI,Fh,s.sube,rh,s.tur); }catch(er){ return null; } }
    B.satir.slice().sort(function(a,b){ return sira[a.d]-sira[b.d]; }).forEach(function(s){
      var h=hedefAl(s), ek=(s.d==='eksik'||s.d==='yak'), alt=(s.msg&&s.msg!=='Güncel'?s.msg:durumAdi(s.d))+(s.last?' · son dosya '+H.vTr(s.last):'')+(s.tur==='tatbikat_plani_dosya'&&tatbikatOzet(s.sicil)?' · '+tatbikatOzet(s.sicil):'')+(h?' · hazırla ›':'');
      UI.kutu(g3,{ad:s.ad,alt:alt,ton:ek?'uyari':'',tik:function(){ if(h){ if(h.once) h.once(); location.hash=h.href; } else ayrinti(UI,s); }});
    });
    ana.appendChild(E('h2',null,'Sık kullanılanlar'));
    var g1=UI.izgara();
    ana.appendChild(E('h2',null,'Eğitim ve personel'));
    var g2=UI.izgara();
    var kap=E('details','ana-diger'); kap.appendChild(E('summary',null,'Diğer araçlar')); ana.appendChild(kap);
    var g3=UI.izgara(); kap.appendChild(g3);
    UI.kutu(g1,{ad:'Şube panosu',alt:'bilgiler ve kayıtlar',href:UI.panoAdres(fid,sube)});
    UI.kutu(g1,{ad:'Risk analizi hazırla',alt:'yeni taslak ya da eski rapor biçimi',href:'#hazirla/risk/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~')});
    UI.kutu(g2,{ad:'Sertifika hazırla',alt:'bu şubenin personelinden',href:'#sertifika/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~')});
    UI.kutu(g1,{ad:'Kontrol listesi',alt:(function(){ try{ var t=window.Sektor.tur(UI.firma(fid),UI.firmaAd(UI.firma(fid))); return t?t.ad+' için işaretli liste':'firmanın sektörüne göre liste'; }catch(e){ return 'sektöre göre liste'; } })(),href:'#kontrolliste/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~')});
    UI.kutu(g1,{ad:'Acil durum planı hazırla',alt:'yeni taslak ya da eski plan biçimi',href:'#hazirla/acil/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~')});
    UI.kutu(g3,{ad:'Şube özeti (yazdır)',alt:'evrak durumu ve personel sayısı, tek sayfa',tik:function(){
      var y=document.getElementById('yazdir'); if(!y){ y=document.createElement('div'); y.id='yazdir'; document.body.appendChild(y); } y.textContent=''; y.className='acil';
      function el(t,v,yer){ var x=document.createElement(t); if(v!=null) x.textContent=String(v); (yer||y).appendChild(x); return x; }
      var td=H.today(), trT=td.slice(8,10)+'.'+td.slice(5,7)+'.'+td.slice(0,4), kn=((UI.veri().kisiler||{})[fid+'|'+(sube||'')]||[]).filter(function(k){ return k&&k.ad; }).length;
      el('h1','ŞUBE ÖZETİ'); el('p',UI.firmaAd(UI.firma(fid))+(sube?' · '+sube:'')+' · '+trT); el('p','Kayıtlı personel: '+kn+' kişi');
      el('h3','Zorunlu evrak durumu'); var t=el('table'), hd=el('tr',null,el('thead',null,t)); ['Evrak','Durum','Son dosya','Açıklama'].forEach(function(b){ el('th',b,hd); }); var tb=el('tbody',null,t);
      B.satir.slice().sort(function(a,b){ return sira[a.d]-sira[b.d]; }).forEach(function(s){ var r=el('tr',null,tb); el('td',s.ad,r); el('td',durumAdi(s.d),r); el('td',s.last?H.vTr(s.last):'-',r); el('td',s.msg||'',r); });
      el('p','Bu özet uygulamadaki kayıtlara göre hazırlanmıştır; sorumluluk İSG uzmanındadır, işyerindeki fiili durum yerinde kontrol edilmelidir.');
      window.print(); }});
    UI.kutu(g1,{ad:'Evrak listesi',alt:(window.EvrakListesi?window.EvrakListesi.ozetYazi(fid,sube):'')+' · ziyarette işaretle',href:'#evrakliste/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~')});
    UI.kutu(g2,{ad:'Personel evrakları',alt:'işbaşı eğitimi ve talimat, kişi başına PDF',href:'#personelevrak/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~')});
    UI.kutu(g3,{ad:'Firma evrak takımı',alt:'atama yazıları, ekipler, tutanaklar',href:'#evraktakim/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~')});
    [['acilrehber','Acil durum rehberi','ne yapılır, nasıl yapılır'],['afis','Görsel afiş','personel bilgilendirme afişi']].forEach(function(x){ UI.kutu(g3,{ad:x[1],alt:x[2],href:'#eskievrak/'+x[0]+'/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~')}); });
    UI.kutu(g2,{ad:'Eğitim katılım formu',alt:'bu şube personeliyle',tik:function(){ var d=H.today(); window.KatilimOn={fid:fid,sube:sube,adlar:((UI.veri().kisiler||{})[fid+'|'+sube]||[]).filter(function(k){ return k&&k.ad; }).map(function(k){ return k.ad+' ; '+(k.gorev||''); }),tarih:d}; location.hash='#katilim'; }});
    if(/koton/i.test(F.ad)&&B.satir[0]&&B.satir[0].sicil&&window.Koton) UI.kutu(g3,{ad:'Koton yıl sonu raporu',alt:'bu mağaza için Koton Excel formu',tik:function(){ window.KotonOn=B.satir[0].sicil; location.hash='#koton'; }});

    UI.kutu(g2,{ad:'Sınav hazırla',alt:'bu şube personeliyle',tik:function(){ window.SinavOn={fid:fid,sube:sube}; location.hash='#sinav'; }});
    UI.kutu(g3,{ad:'Hazır formlar',alt:'bu şube için form doldur',tik:function(){ window.Depo.bagla({fid:fid,sube:sube||'',geri:location.hash,ad:UI.firmaAd(UI.firma(fid))+(sube?' '+sube:'')}); location.hash='#depo/sablon'; }});
    [['egt','Yıllık eğitim planı','bu şube; PDF, Word, Excel'],['cal','Yıllık çalışma planı','bu şube; PDF, Word, Excel'],['deg','Yıllık değerlendirme raporu','bu şube, EK-2; PDF, Word, Excel']].forEach(function(x){ UI.kutu(g1,{ad:x[1],alt:x[2],href:'#yillik/'+x[0]+'/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~')}); });
    ana.appendChild(E('p','not','Dosyanın kendisi bu uygulamada yoktur; Teksen’den alınan ad ve tarih gösterilir. Bu sayfa kayıt değiştirmez.'));
  }

  function ozet(UI){ var e=0,y=0; try{ satirlar(UI).liste.forEach(function(s){ if(!s.fid||s.tur==='') return; if(s.d==='eksik') e++; else if(s.d==='yak') y++; }); }catch(x){ } return {eksik:e,yak:y}; }
  return {sayfa:sayfa,ozet:ozet};
})();
