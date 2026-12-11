/* Sınav hazırla: Teksen sınav kâğıtları (formmgz004.3 ve 006.3), kişi başına bir sayfa */
window.Sinav=(function(){
  var SN=[['ekler/formmgz004.3.pdf','Temel İş Sağlığı ve Güvenliği Eğitimi Değerlendirme Sınavı (formmgz004.3)',[['adi',79,175.4],['soyadi',79,196],['gorev',79,216.8],['firma',79,237.5],['yer',356,175.4],['tarih',356,196.2]]],
          ['ekler/formmgz006.3.pdf','Acil Durum Ekibi ve Yangın Eğitimi Değerlendirme Sınavı (formmgz006.3)',[['adi',79,176.3],['soyadi',79,196.9],['gorev',79,217.7],['firma',79,238.4],['yer',356,176.3],['tarih',356,197.1]]]];
  function akkurt(ad){ return /AKKURT/i.test(ad||''); }
  function sayfa(UI){
    var E=UI.E, ana=document.getElementById('ana'), V=UI.veri();
    var g0=window.SinavOn, gy=(g0&&g0.fid&&UI.firma(g0.fid))?[['Şube evrakları','#evrak/'+encodeURIComponent(g0.fid)+'/'+encodeURIComponent(g0.sube||'~')]]:undefined;
    UI.sayfa('Sınav hazırla','Teksen sınav kâğıdı hazır gelir (sorular Teksen formundaki gibidir). Kişi başına bir sayfa üretilir; ad, görev, firma, yer ve tarih forma yazılır. Çıktı PDF olarak bu cihaza iner.',gy);
    var kap=E('div','form'); kap.id='sinav'; ana.appendChild(kap);
    var durum=E('p','not'); durum.setAttribute('role','status'); function st(m,k){ durum.textContent=m||''; durum.className='not'+(k==='bad'?' hata':''); }
    function alan(ad,tip,deger){ var l=E('label'); l.appendChild(E('span',null,ad)); var i=document.createElement(tip==='area'?'textarea':'input'); if(tip!=='area') i.type=tip||'text'; i.value=deger||''; l.appendChild(i); kap.appendChild(l); return i; }
    var lT=E('label'); lT.appendChild(E('span',null,'Sınav')); var sT=document.createElement('select'); SN.forEach(function(o,i){ var op=E('option',null,o[1]); op.value=String(i); sT.appendChild(op); }); lT.appendChild(sT); kap.appendChild(lT);
    var bizim=window.Teksen.akkurtSiciller(V.firmalar,{firms:V.data.f,meta:V.data.meta}), birimler=[];
    V.firmalar.filter(function(f){ return !f.pasif&&!f.arsiv&&!akkurt(f.name); }).forEach(function(F){ UI.birimler(F).forEach(function(u){ if(u.recs.some(function(r){ return akkurt(r.ad)||akkurt(r.sube)||bizim(r.sicil); })) return; birimler.push({F:F,u:u,ad:UI.firmaAd(F)+(u.sube?' · '+u.sube:'')}); }); });
    birimler.sort(function(a,b){ return a.ad.localeCompare(b.ad,'tr'); });
    var lB=E('label'); lB.appendChild(E('span',null,'Firma / şube (isteğe bağlı)')); var sB=document.createElement('select'); var o0=E('option',null,'Seçilmedi'); o0.value=''; sB.appendChild(o0); birimler.forEach(function(b,i){ var op=E('option',null,b.ad); op.value=String(i); sB.appendChild(op); }); lB.appendChild(sB); kap.appendChild(lB);
    var fFirma=alan('Firması','text',''), fYer=alan('Sınav yeri','text',''), fTar=alan('Tarih','date','');
    var fKat=alan('Sınava girecekler (her satır: Ad Soyad ; Görev). Boş bırakırsanız boş sınav kâğıdı çıkar.','area',''); fKat.rows=8;
    var isl=E('div','islemler alt'), bP=E('button','dugme','Şube personelini al'), bPdf=E('button','dugme ana','Sınav kâğıtları (PDF)'); bP.type=bPdf.type='button'; isl.appendChild(bP); isl.appendChild(bPdf); kap.appendChild(isl); kap.appendChild(durum);
    sB.addEventListener('change',function(){ var b=birimler[+sB.value]; if(b&&!fFirma.value.trim()) fFirma.value=UI.firmaAd(b.F); });
    if(window.SinavOn){ var on=window.SinavOn; window.SinavOn=null; birimler.forEach(function(b,i){ if(b.u.fid===on.fid&&b.u.sube===on.sube){ sB.value=String(i); if(!fFirma.value.trim()) fFirma.value=UI.firmaAd(b.F); } }); }
    bP.addEventListener('click',function(){ var b=birimler[+sB.value]; if(!b){ st('Önce firma / şube seçin.','bad'); return; }
      var L=(V.kisiler[b.u.fid+'|'+b.u.sube]||[]).slice().sort(function(x,y){ return String(x.ad).localeCompare(String(y.ad),'tr'); }).filter(function(x){ return x.ad; });
      if(!L.length){ st('Bu yerde kayıtlı personel yok.','bad'); return; }
      fKat.value=L.map(function(x){ return x.ad+' ; '+(x.gorev||''); }).join('\n'); if(!fFirma.value.trim()) fFirma.value=UI.firmaAd(b.F); st(L.length+' kişi alındı. Kişi adları PDF\'e yazılır; PDF yalnız bu cihaza iner.','ok'); });
    function fmtDate(v){ var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||''); return m?m[3]+'.'+m[2]+'.'+m[1]:''; }
    function kisiler(){ return fKat.value.split(/\n+/).map(function(l){ return l.trim(); }).filter(Boolean).map(function(l){ var a=l.split(/[;\t]/), ad=(a[0]||'').trim().replace(/\s+/g,' '), p=ad.split(' '), so=p.length>1?p.pop():''; return {adi:p.join(' '),soyadi:so,gorev:(a.slice(1).join(' ')||'').trim()}; }); }
    bPdf.addEventListener('click',async function(){ try{ st('PDF hazırlanıyor…'); var t=SN[+sT.value], r=await fetch(t[0]+'?v=58'); if(!r.ok) throw new Error('Sınav kâğıdı açılamadı.'); var bytes=new Uint8Array(await r.arrayBuffer());
      var al=t[2].map(function(a){ return {k:a[0],p:0,x:a[1],y:a[2],w:a[0]==='yer'||a[0]==='tarih'?205:215,s:10,min:6}; });
      var K=kisiler(); if(!K.length) K=[{}]; await window.TeksenPdf.hazir(); var L=window.PDFLib, son=await L.PDFDocument.create();
      for(var i=0;i<K.length;i++){ var b=await window.TeksenPdf.doldur(bytes,{alanlar:al},{adi:K[i].adi||'',soyadi:K[i].soyadi||'',gorev:K[i].gorev||'',firma:fFirma.value,yer:fYer.value,tarih:fmtDate(fTar.value)}); var d=await L.PDFDocument.load(b), cp=await son.copyPages(d,d.getPageIndices()); cp.forEach(function(x){ son.addPage(x); }); }
      var out=await son.save(), blob=new Blob([out],{type:'application/pdf'}), ad=(sT.value==='0'?'Temel ISG Sinavi':'Acil Durum ve Yangin Sinavi')+' ('+K.length+' kisi).pdf', u=URL.createObjectURL(blob), a=document.createElement('a'); a.href=u; a.download=ad; document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); URL.revokeObjectURL(u); },4000); st(ad+' indiriliyor.','ok'); }catch(e){ st(e.message||'PDF hazırlanamadı.','bad'); } });
  }
  return {sayfa:sayfa};
})();
