/* Sertifika: şubenin personelinden kişi seçilir, eski sertifika sayfasına satır olarak aktarılır.
   Hiçbir şey kendiliğinden kaydedilmez; sertifika üretimi ve indirme eski sayfada, sizin işaretinizle olur. */
window.Sertifika=(function(){
  function sayfa(UI,fid,sube){
    var E=UI.E, ana=document.getElementById('ana'), F=fid?UI.firma(fid):null, V=UI.veri();
    if(!F){ location.replace('#evrak'); return; }
    var enc=encodeURIComponent, yer=fid+'|'+(sube||''), geri=['Şube evrakları','#evrak/'+enc(fid)+'/'+enc(sube||'~')];
    UI.sayfa('Sertifika hazırla','Bu şube için: '+UI.firmaAd(F)+(sube?' · '+sube:'')+'. Sertifika verilecek kişileri seçin.',[geri]);
    var L=((V.kisiler||{})[yer]||[]).filter(function(k){ return k&&k.ad; }).slice().sort(function(a,b){ return String(a.ad).localeCompare(String(b.ad),'tr'); });
    var bilgi=E('p','bilgi','Seçtiğiniz kişiler, sertifika sayfasına satır olarak eklenir. Tarih, proje adı ve indirme orada yapılır. Kişi bilgileri bu cihazdan dışarı çıkmaz.');
    ana.appendChild(bilgi);
    if(!L.length){ ana.appendChild(E('p','not','Bu şubede kayıtlı personel yok. Önce Personel listesini güncelleyin.')); var g=UI.izgara(); UI.kutu(g,{ad:'Personel listesi',alt:'bu şube',href:'#personel/'+enc(fid)+'/'+enc(sube||'~')}); return; }
    var tl=document.createElement('input'); tl.type='date'; tl.value=(window.Hesap&&Hesap.today?Hesap.today():new Date().toISOString().slice(0,10));
    var tk=E('label','alt-alan'); tk.appendChild(E('span',null,'Eğitim tarihi')); tk.appendChild(tl); ana.appendChild(tk);
    var pr=document.createElement('input'); pr.type='text'; pr.value=String(UI.firmaAd(F)||'').trim().split(/\s+/)[0].toLocaleUpperCase('tr'); var pl=E('label','alt-alan'); pl.appendChild(E('span',null,'Çalıştığı proje (firmanın ilk adı; sertifikaya basılır; boş bırakırsanız basılmaz)')); pl.appendChild(pr); ana.appendChild(pl);
    var kap=E('div','form'), kut=[];
    var ON=window.Sertifika.on; window.Sertifika.on=null; var onK=ON&&ON.adlar?ON.adlar.map(function(a){ return String(a).toLocaleUpperCase('tr'); }):null;
    L.forEach(function(k){ var l=E('label','alt-alan'); var c=document.createElement('input'); c.type='checkbox'; c.checked=onK?onK.indexOf(String(k.ad).toLocaleUpperCase('tr'))>=0:true; l.appendChild(c); l.appendChild(E('span',null,' '+k.ad+(k.gorev?' · '+k.gorev:''))); kap.appendChild(l); kut.push({c:c,k:k}); });
    var hep=E('button','btn quiet','Hepsini kaldır / seç'); hep.type='button'; hep.addEventListener('click',function(){ var h=kut.every(function(x){ return x.c.checked; }); kut.forEach(function(x){ x.c.checked=!h; }); });
    ana.appendChild(hep); ana.appendChild(kap);
    var git=E('button','btn primary','Sertifika sayfasına aktar'); git.type='button';
    git.addEventListener('click',function(){
      var vs=kut.filter(function(x){ return x.c.checked; }).map(function(x){ return {ad:x.k.ad,gorev:x.k.gorev||'',tarih:tl.value,proje:pr.value.trim(),projeon:!!pr.value.trim()}; });
      if(!vs.length){ alert('En az bir kişi seçin.'); return; }
      window.Eski.on=vs; location.hash='#sertifikaeski/'+enc(fid)+'/'+enc(sube||'~');
    });
    ana.appendChild(git);
  }
  return {sayfa:sayfa,on:null};
})();
