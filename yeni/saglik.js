/* Kişi bazında sağlık muayenesi takibi. Uygulamada hazır yasal süre YOKTUR: son muayene ve hekimin belirlediği sonraki tarih elle yazılır.
   Yalnız kendi kaydını (kigu-saglik-v1) yazar; kişi kayıtlarına dokunmaz. Muayene sonucu / sağlık bilgisi tutulmaz. */
window.Saglik=(function(){
  var A='kigu-saglik-v1', YAKIN=30;
  function oku(){ try{ var o=JSON.parse(localStorage.getItem(A)||'{}'); return o&&typeof o==='object'?o:{}; }catch(e){ return {}; } }
  function yaz(o){ try{ localStorage.setItem(A,JSON.stringify(o)); if(window.Esitle&&window.Esitle.degisti) window.Esitle.degisti(); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); } }
  function bugun(){ var d=new Date(); return new Date(d.getFullYear(),d.getMonth(),d.getDate()); }
  function gun(t){ var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(t||''); if(!m) return null; return Math.round((new Date(+m[1],+m[2]-1,+m[3])-bugun())/86400000); }
  function tr(v){ var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||''); return m?m[3]+'.'+m[2]+'.'+m[1]:(v||''); }
  /* d: {son,sonraki} -> {k:'yok'|'gec'|'yakin'|'ok', yazi} */
  function durum(d){
    if(!d||!d.sonraki) return {k:'yok',yazi:d&&d.son?'Son muayene '+tr(d.son)+' · sonraki tarih yazılmamış':'Muayene tarihi girilmemiş'};
    var g=gun(d.sonraki); if(g===null) return {k:'yok',yazi:'Tarih okunamadı'};
    if(g<0) return {k:'gec',yazi:'Sonraki muayene '+tr(d.sonraki)+' · '+(-g)+' gün geçti'};
    if(g<=YAKIN) return {k:'yakin',yazi:'Sonraki muayene '+tr(d.sonraki)+' · '+g+' gün kaldı'};
    return {k:'ok',yazi:'Sonraki muayene '+tr(d.sonraki)};
  }
  /* Kişi penceresi: iki tarih alanı */
  function kisiBolum(U,kap,kisi,yazilabilir){
    var E=U.E, o=oku(), d=o[kisi.id]||{};
    kap.appendChild(E('h3',null,'Sağlık muayenesi takibi'));
    var s=durum(d), p=E('p',s.k==='gec'||s.k==='yakin'?'dikkat':'not',s.yazi); kap.appendChild(p);
    if(!yazilabilir) return;
    function alan(ad,v){ var l=E('label'); l.appendChild(E('span',null,ad)); var i=document.createElement('input'); i.type='date'; i.value=v||''; l.appendChild(i); kap.appendChild(l); return i; }
    var a=alan('Son muayene tarihi',d.son), b=alan('Sonraki muayene (hekimin belirlediği)',d.sonraki);
    function kaydet(){ try{ var q=oku(); q[kisi.id]={son:a.value,sonraki:b.value}; if(!a.value&&!b.value) delete q[kisi.id]; yaz(q); var n=durum(q[kisi.id]); p.textContent=n.yazi; p.className=n.k==='gec'||n.k==='yakin'?'dikkat':'not'; }catch(e){ alert(e.message); } }
    a.addEventListener('change',kaydet); b.addEventListener('change',kaydet);
    kap.appendChild(E('small','not','Süreyi işyeri hekimi belirler; uygulama yalnız yazdığınız tarihi izler. Muayene sonucu veya sağlık bilgisi tutulmaz.'));
  }
  /* Şube personel sayfası özeti */
  function ozet(U,kisiler,kap){
    var E=U.E, o=oku(), gec=0, yakin=0, yok=0;
    (kisiler||[]).forEach(function(x){ var s=durum(o[x.id]); if(s.k==='gec') gec++; else if(s.k==='yakin') yakin++; else if(s.k==='yok') yok++; });
    if(!(kisiler||[]).length) return;
    var m=[]; if(gec) m.push(gec+' kişinin muayene tarihi geçti'); if(yakin) m.push(yakin+' kişinin muayenesi '+YAKIN+' gün içinde'); if(yok) m.push(yok+' kişide tarih girilmemiş');
    var p=E('p',gec||yakin?'bilgi uyari':'not','Sağlık muayenesi: '+(m.join(' · ')||'tüm tarihler güncel')+'. Kişiye dokunup tarihleri girin.'); kap.appendChild(p);
  }
  return {durum:durum,kisiBolum:kisiBolum,ozet:ozet,oku:oku};
})();
