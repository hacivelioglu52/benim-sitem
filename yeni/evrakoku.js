/* Evrak oku: PDF, fotoğraf, Excel veya metin dosyasından yazı çıkarır; sen düzeltirsin; sonra kullanırsın.
   Hiçbir kaydı kendiliğinden YAZMAZ. Dosya cihazdan çıkmaz (fotoğraf okuma motoru ilk seferde internetten iner). */
window.EvrakOku=(function(){
  var PDF=null;
  function pdfAl(){ if(!PDF) PDF=import(new URL('vendor/pdf.min.mjs?v=90',document.baseURI).href).then(function(p){ p.GlobalWorkerOptions.workerSrc=new URL('vendor/pdf.worker.min.mjs?v=90',document.baseURI).href; return p; }).catch(function(e){ PDF=null; throw new Error('PDF okuyucu yüklenemedi. İnternete bağlanıp tekrar deneyin.'); }); return PDF; }
  async function pdfMetin(file){
    var p=await pdfAl(), is=p.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,verbosity:0}), out=[];
    try{
      var d=await is.promise;
      for(var i=1;i<=Math.min(d.numPages,40);i++){
        var c=await (await d.getPage(i)).getTextContent(), sat={};
        c.items.forEach(function(t){ if(!t.str||!t.str.trim()) return; var y=Math.round(t.transform[5]/3); (sat[y]=sat[y]||[]).push({x:t.transform[4],s:t.str}); });
        Object.keys(sat).map(Number).sort(function(a,b){ return b-a; }).forEach(function(y){ out.push(sat[y].sort(function(a,b){ return a.x-b.x; }).map(function(t){ return t.s; }).join(' ')); });
        out.push('');
      }
    }finally{ try{ await is.destroy(); }catch(e){} }
    var m=out.join('\n').trim();
    if(m.length<20) throw new Error('Bu PDF taranmış görüntü gibi; içinde yazı yok. Sayfanın fotoğrafını seçin.');
    return m;
  }
  function dosyaMetin(file,durum){
    if(/\.pdf$/i.test(file.name||'')||file.type==='application/pdf') return pdfMetin(file);
    return window.Sihirbaz.dosyaMetin(file,durum);
  }
  var ANAHTAR=/(uygun de[gğ]il|uygunsuz|eksik|yok\b|bulunma|yetersiz|süresi (dol|geç)|geçersiz|yapılmam|tehlike|risk|önlem|tedbir)/i;

  /* Her sayfadan açılan ortak pencere: dosya seç → yazı çıkar → düzelt → o sayfanın işi (fn) */
  function pencere(UI,baslik,dugmeAd,fn){
    var E=UI.E, g=UI.pencere(baslik), durum=E('p','not'); durum.setAttribute('role','status');
    var l=E('label'); l.appendChild(E('span',null,'Dosya (PDF, fotoğraf, Excel, metin)')); var f=document.createElement('input'); f.type='file'; f.accept='.pdf,image/*,.xlsx,.csv,.txt'; l.appendChild(f); g.appendChild(l); g.appendChild(durum);
    var ta=document.createElement('textarea'); ta.rows=10; ta.style.width='100%'; ta.placeholder='Okunan yazı burada çıkar; düzeltebilirsin. Yapıştırabilirsin de.'; g.appendChild(ta);
    var b=E('button','dugme ana',dugmeAd); b.type='button'; g.appendChild(b);
    f.addEventListener('change',function(){ var d=f.files&&f.files[0]; if(!d) return; durum.textContent='Okunuyor…'; durum.className='not';
      dosyaMetin(d,function(m){ durum.textContent=m; }).then(function(m){ ta.value=m; durum.textContent='Okundu. Yazıyı kontrol edip düzelt.'; }).catch(function(e){ durum.textContent=e.message; durum.className='not hata'; }); });
    b.addEventListener('click',function(){ if(!ta.value.trim()){ durum.textContent='Önce yazı olmalı.'; durum.className='not hata'; return; } fn(ta.value,g); });
  }

  /* Okunan yazıdan olası tespit satırları: işaretle, ekle. Kendiliğinden kayda girmez. */
  function oneriler(UI,g,metin,ekle){
    var E=UI.E; if(g._on) g._on.remove(); var kap=E('div'); g._on=kap; g.appendChild(kap);
    var S=metin.split(/\n+/).map(function(x){ return x.trim(); }).filter(function(x){ return x.length>6&&ANAHTAR.test(x); });
    if(!S.length){ kap.appendChild(E('p','not','Öneri çıkaracak satır bulunamadı.')); return; }
    kap.appendChild(E('h3',null,'Olası tespitler ('+S.length+')')); kap.appendChild(E('p','not','Yalnız öneri. İşaretlediklerin eklenir; sonra tespit alanında düzeltebilirsin.'));
    var cb=S.map(function(x){ var r=E('label','secim'), c=document.createElement('input'); c.type='checkbox'; c.checked=true; r.appendChild(c); r.appendChild(document.createTextNode(' '+x)); kap.appendChild(r); return {c:c,x:x}; });
    var b=E('button','dugme ana','İşaretlileri tespit alanına ekle'); b.type='button'; b.addEventListener('click',function(){ ekle(cb.filter(function(o){ return o.c.checked; }).map(function(o){ return o.x; })); }); kap.appendChild(b);
  }

  function sayfa(UI){
    var E=UI.E, ana=document.getElementById('ana');
    UI.sayfa('Evrak oku','Evrak veya fotoğraf seç; yazıyı okur, sen düzeltirsin, sonra kullanırsın.',[['Evrak','#evraklar']]);
    var durum=E('p','not'); durum.setAttribute('role','status');
    var l=E('label'); l.appendChild(E('span',null,'Dosya (PDF, fotoğraf, Excel, metin)')); var f=document.createElement('input'); f.type='file'; f.accept='.pdf,image/*,.xlsx,.csv,.txt'; l.appendChild(f); ana.appendChild(l);
    ana.appendChild(durum);
    var ta=document.createElement('textarea'); ta.rows=14; ta.style.width='100%'; ta.placeholder='Okunan yazı burada çıkar. Hatalı yerleri düzeltebilirsin. İstersen doğrudan yapıştırabilirsin.'; ana.appendChild(ta);
    var bar=E('div','islemler'); ana.appendChild(bar);
    function dg(ad,fn,an){ var b=E('button','dugme'+(an?' ana':''),ad); b.type='button'; b.addEventListener('click',fn); bar.appendChild(b); }
    var sonuc=E('div'); ana.appendChild(sonuc);
    f.addEventListener('change',function(){
      var d=f.files&&f.files[0]; if(!d) return; durum.textContent='Okunuyor…'; durum.className='not';
      dosyaMetin(d,function(m){ durum.textContent=m; }).then(function(m){ ta.value=m; durum.textContent='Okundu. Yazıyı kontrol edip düzelt.'; }).catch(function(e){ durum.textContent=e.message; durum.className='not hata'; });
    });
    dg('Personel listesi olarak kullan',function(){
      if(!ta.value.trim()){ durum.textContent='Önce yazı olmalı.'; return; }
      var t=window.FotoPer?window.FotoPer.temizle(ta.value):{metin:ta.value,temiz:false}; if(t.temiz&&!t.adet){ durum.textContent='Ad ve görev okunamadı.'; return; } window.KisiOn=t.metin; location.hash='#personel';
    },true);
    dg('Tespit önerisi çıkar',function(){
      sonuc.textContent=''; var S=ta.value.split(/\n+/).map(function(x){ return x.trim(); }).filter(function(x){ return x.length>6&&ANAHTAR.test(x); });
      if(!S.length){ sonuc.appendChild(E('p','not','Öneri çıkaracak satır bulunamadı.')); return; }
      sonuc.appendChild(E('h3',null,'Olası tespitler ('+S.length+')'));
      sonuc.appendChild(E('p','not','Bunlar yalnız öneridir; kendiliğinden kayda girmez. İşaretlediklerini kopyala, ziyaret tespit alanına yapıştır.'));
      var cb=[]; S.forEach(function(x){ var r=E('label','secim'), c=document.createElement('input'); c.type='checkbox'; c.checked=true; r.appendChild(c); r.appendChild(document.createTextNode(' '+x)); sonuc.appendChild(r); cb.push({c:c,x:x}); });
      var k=E('button','dugme ana','İşaretlileri kopyala'); k.type='button'; k.addEventListener('click',function(){ var t=cb.filter(function(o){ return o.c.checked; }).map(function(o){ return '- '+o.x; }).join('\n'); try{ navigator.clipboard.writeText(t).then(function(){ durum.textContent='Kopyalandı.'; }); }catch(e){ durum.textContent='Kopyalanamadı.'; } }); sonuc.appendChild(k);
    });
    dg('Yazıyı kopyala',function(){ try{ navigator.clipboard.writeText(ta.value).then(function(){ durum.textContent='Kopyalandı.'; }); }catch(e){} });
  }
  return {sayfa:sayfa,pencere:pencere,oneriler:oneriler,ANAHTAR:ANAHTAR};
})();
