(function(){
  'use strict';
  var ANAHTAR='kigu-rdsoru-v1', RISK='kigu-risk-v1';
  var V=window.RDSORUVERI, CEV=['Evet','Hayır','Kısmen','Gerekmez'];
  function coz(h){ var o=null; try{ o=h?JSON.parse(h):null; }catch(e){} if(!o||typeof o.y!=='object'||!o.y) o={v:1,y:{}}; return o; }
  function oku(){ return coz(localStorage.getItem(ANAHTAR)); }
  function yaz(o){ try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); } if(window.Esitle&&window.Esitle.degisti) window.Esitle.degisti(); }
  var KOL=['Mağaza','Ofis','Depo / Lojistik','Üretim / Atölye','Okul / eğitim kurumu'], YER=['AVM içi','Cadde','Diğer'], SINIF=['Az tehlikeli','Tehlikeli','Çok tehlikeli'];
  function bos(){ return {tur:0,olcek:0,c:{},n:{},g:{},sinif:0,kol:0,yer:0,mod:'sihirbaz'}; }
  function turHesap(k){ if(+k.kol===0) return +k.yer===0?0:1; return +k.kol+1; }
  function kapiBul(kod){ return V.KAPI.filter(function(g){ return g[2].indexOf(kod)>=0; }); }
  /* kapı sorusuyla elenen soru: bağlı kapıların hepsi "Yok" ise gizli */
  function gizli(k,q){ var ks=kapiBul(q[0]); if(!ks.length) return false; return ks.every(function(g){ return (k.g||{})[g[0]]==='H'; }); }
  function ipucu(k,q){ var si=+k.sinif||0; if(q[0]==='A-03') return 'Yönetmelikte azami yenileme süresi: '+[6,4,2][si]+' yıl ('+SINIF[si]+').'; if(q[0]==='12.2') return 'Her '+[20,15,10][si]+' çalışana en az 1 sertifikalı ilkyardımcı gerekir ('+SINIF[si]+'); her vardiyada bulunmalı.'; return ''; }
  /* adım listesi: kapı soruları, ilgili sorulardan hemen önce gelir */
  function adimlar(k){ var L=uygun(k), out=[], eklenen={};
    L.forEach(function(q){ if(gizli(k,q)) return; kapiBul(q[0]).forEach(function(g){ if(!eklenen[g[0]]){ eklenen[g[0]]=1; out.push({t:'g',id:g[0],g:g}); } }); out.push({t:'q',id:q[0],q:q}); });
    return out; }
  // Bir şubeye uygun sorular: seçili işyeri türü + ölçek (Orta = Küçük+Orta, Büyük = hepsi)
  function uygun(k){ return V.Q.filter(function(q){ return q[3]<=k.olcek && (q[0].charAt(0)==='A' || q[4].indexOf(k.tur)>=0); }); }
  function sayim(liste,k){ var s={Evet:0,'Hayır':0,Kısmen:0,Gerekmez:0,bos:0}; liste.forEach(function(q){ var c=k.c[q[0]]; if(gizli(k,q)) s.Gerekmez++; else if(s[c]!=null) s[c]++; else s.bos++; }); return s; }
  function riskeEkle(yer,liste){
    var o=null; try{ o=JSON.parse(localStorage.getItem(RISK)||'null'); }catch(e){} if(!o||typeof o.y!=='object'||!o.y) o={v:1,y:{}};
    if(!o.y[yer]) o.y[yer]={tarih:'',sinif:'Az tehlikeli',sgk:'',ekip:{},rows:[],sorular:{},soruGrup:'0'};
    var k=o.y[yer], var_={}, n=0; k.rows.forEach(function(r){ if(r.rdkod) var_[r.rdkod]=1; });
    liste.forEach(function(q){ if(var_[q[0]]||!q[6]) return; var_[q[0]]=1; n++;
      k.rows.push({id:'r'+Date.now().toString(36)+Math.floor(Math.random()*1e5).toString(36),rdkod:q[0],bolum:q[1],faaliyet:'',tehlike:q[6],risk:q[7],sonuc:'',etk:'Çalışanlar, müşteriler',mevcut:'RD sorusunda "Hayır" cevaplandı (kod '+q[0]+').',onlem:q[8]||'',sorumlu:'İşveren / işveren vekili',termin:'',o:'3',f:'3',s:'7',o2:'1',f2:'3',s2:'7'}); });
    if(n){ localStorage.setItem(RISK,JSON.stringify(o)); if(window.Esitle&&window.Esitle.degisti) window.Esitle.degisti(); }
    return n;
  }
  function sayfa(UI,fid,sube){
    var E=UI.E, ana=document.getElementById('ana'), F=fid?UI.firma(fid):null;
    if(!F){ location.replace('#evrak'); return; }
    var yer=fid+'|'+(sube||''), ad=UI.firmaAd(F)+(sube?' · '+sube:'');
    UI.sayfa('RD soruları','Risk değerlendirmesinden önce şubede cevaplanacak sorular: '+ad+'.',[['Risk analizi','#risk/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~')]]);
    try{ window.Sektor.uyari(UI,fid,sube,ana); }catch(e){}
    function K(){ var o=oku(); if(!o.y[yer]){ o.y[yer]=bos(); try{ var T=window.Sektor&&window.Sektor.tur(F,UI.firmaAd(F)); if(T&&T.kol!=null){ var kk=o.y[yer]; kk.kol=T.kol; kk.tur=T.kol===0?0:T.kol+1; kk.yer=T.kol===0?0:2; } }catch(e){} } return o; }
    var durum=E('p','not'); durum.setAttribute('role','status');
    function kaydet(o){ try{ yaz(o); durum.textContent=''; }catch(e){ durum.textContent=e.message; } }
    ana.appendChild(E('p','bilgi','Evet = uygun, Hayır = uygunsuz, Kısmen, Gerekmez. Cevaplar yalnızca bu cihazda tutulur; Risk sayfasına satır, siz düğmeye basınca eklenir. Hukuki bir değerlendirme değildir.'));
    var modBar=E('div','islemler'); ana.appendChild(modBar); ana.appendChild(durum);
    var listeKap=E('div'), sihKap=E('div'); ana.appendChild(sihKap); ana.appendChild(listeKap);
    var ust=E('div','form'); listeKap.appendChild(ust);
    function alan(y,a,el){ var l=E('label','alt-alan'); l.appendChild(E('span',null,a)); l.appendChild(el); y.appendChild(l); return el; }
    var k0=K().y[yer];
    var sT=document.createElement('select'); V.TUR.forEach(function(t,i){ var op=E('option',null,t); op.value=String(i); if(i===+k0.tur) op.selected=true; sT.appendChild(op); }); alan(ust,'İşyeri türü',sT);
    var sO=document.createElement('select'); V.OLCEK.forEach(function(t,i){ var op=E('option',null,t+(i===0?' işyeri':i===1?' (Küçük + Orta sorular)':' (tüm sorular)')); op.value=String(i); if(i===+k0.olcek) op.selected=true; sO.appendChild(op); }); alan(ust,'İşyeri ölçeği',sO);
    function ustK(){ var o=K(); var kk=o.y[yer]; kk.tur=+sT.value; kk.olcek=+sO.value; if(kk.tur<=1){ kk.kol=0; kk.yer=kk.tur; } else { kk.kol=kk.tur-1; kk.yer=2; } kaydet(o); ciz(); }
    sT.addEventListener('change',ustK); sO.addEventListener('change',ustK);
    var ozet=E('p','not'); listeKap.appendChild(ozet);
    var bar=E('div','islemler'); listeKap.appendChild(bar);
    function dugme(a,fn,sn){ var b=E('button',sn||'dugme',a); b.type='button'; b.addEventListener('click',fn); bar.appendChild(b); return b; }
    var kap=E('div'); listeKap.appendChild(kap);
    function ciz(){
      kap.textContent=''; var k=K().y[yer], L=uygun(k), S=sayim(L,k);
      ozet.textContent=L.length+' soru · cevaplanan '+(L.length-S.bos)+' · Evet '+S.Evet+' · Hayır '+S['Hayır']+' · Kısmen '+S.Kısmen+' · Gerekmez '+S.Gerekmez+' · cevapsız '+S.bos;
      var bl='', det=null;
      L.forEach(function(q){
        if(gizli(k,q)) return;
        if(q[1]!==bl){ bl=q[1]; det=E('details','depo-grup'); det.appendChild(E('summary',null,bl)); kap.appendChild(det); }
        var f=E('div','form'); det.appendChild(f);
        var s=document.createElement('select'); var o0=E('option',null,'— cevaplanmadı —'); o0.value=''; s.appendChild(o0);
        CEV.forEach(function(c){ var op=E('option',null,c); op.value=c; if(k.c[q[0]]===c) op.selected=true; s.appendChild(op); });
        alan(f,q[0]+' · '+q[2]+(q[5]?' (fotoğrafla da doğrulanır)':''),s);
        s.addEventListener('change',function(){ var o=K(); var kk=o.y[yer]; if(s.value) kk.c[q[0]]=s.value; else delete kk.c[q[0]]; kaydet(o); var L2=uygun(kk), S2=sayim(L2,kk); ozet.textContent=L2.length+' soru · cevaplanan '+(L2.length-S2.bos)+' · Evet '+S2.Evet+' · Hayır '+S2['Hayır']+' · Kısmen '+S2.Kısmen+' · Gerekmez '+S2.Gerekmez+' · cevapsız '+S2.bos; });
        var n=document.createElement('input'); n.value=k.n[q[0]]||''; n.placeholder='Not (isteğe bağlı)'; alan(f,'Not',n);
        n.addEventListener('change',function(){ var o=K(); var kk=o.y[yer]; if(n.value.trim()) kk.n[q[0]]=n.value.trim(); else delete kk.n[q[0]]; kaydet(o); });
      });
    }
    dugme('"Hayır" cevaplılar Risk listesine eklensin',function(){ var k=K().y[yer], L=uygun(k).filter(function(q){ return k.c[q[0]]==='Hayır'&&!gizli(k,q); }); if(!L.length){ durum.textContent='"Hayır" cevaplı soru yok.'; return; } var n=riskeEkle(yer,L); durum.textContent=n?n+' satır Risk listesine eklendi (puanları kontrol edin).':'Eklenecek yeni satır yok (zaten eklenmiş ya da denetim sorusu).'; },'dugme ana');
    dugme('Risk sayfasına git',function(){ location.hash='#risk/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~'); });
    dugme('Cevapları PDF al',function(){ var k=K().y[yer], L=uygun(k); var w=window.open('','_blank'); if(!w){ durum.textContent='Pencere engellendi.'; return; } function h(t){ return String(t==null?'':t).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
      var t='<!doctype html><meta charset="utf-8"><title>RD soruları</title><style>body{font:12px Arial}table{border-collapse:collapse;width:100%}td,th{border:1px solid #888;padding:3px 5px;vertical-align:top}th{background:#ddd}.h{background:#ffe0e0}</style><h2>RD soruları — '+h(ad)+'</h2><p>İşyeri türü: '+h(V.TUR[k.tur])+' · Ölçek: '+h(V.OLCEK[k.olcek])+'</p><table><tr><th>Kod</th><th>Soru</th><th>Cevap</th><th>Not</th></tr>';
      L.forEach(function(q){ var c=gizli(k,q)?'Gerekmez (yok)':(k.c[q[0]]||'CEVAPLANMADI'); t+='<tr'+(c==='Hayır'?' class="h"':'')+'><td>'+h(q[0])+'</td><td>'+h(q[2])+'</td><td>'+h(c)+'</td><td>'+h(k.n[q[0]]||'')+'</td></tr>'; });
      w.document.write(t+'</table><script>setTimeout(function(){print()},300)<\/script>'); w.document.close(); });
    ciz();

    /* ---------- Adım adım sihirbaz ---------- */
    var konum=null; // 'profil' | 'g:id' | 'q:kod' | 'son'
    function modYaz(m){ var o=K(); o.y[yer].mod=m; kaydet(o); modCiz(); }
    function modCiz(){
      var k=K().y[yer]; modBar.textContent='';
      var b1=E('button',k.mod==='liste'?'dugme':'dugme ana','Adım adım'); b1.type='button'; b1.addEventListener('click',function(){ modYaz('sihirbaz'); });
      var b2=E('button',k.mod==='liste'?'dugme ana':'dugme','Liste'); b2.type='button'; b2.addEventListener('click',function(){ modYaz('liste'); });
      modBar.appendChild(b1); modBar.appendChild(b2);
      var sh=k.mod!=='liste'; sihKap.style.display=sh?'':'none'; listeKap.style.display=sh?'none':'';
      if(sh) sihCiz(); else ciz();
    }
    function sec(ad,liste,deger,fn){ var s=document.createElement('select'); liste.forEach(function(t,i){ var op=E('option',null,t); op.value=String(i); if(i===+deger) op.selected=true; s.appendChild(op); }); s.addEventListener('change',function(){ fn(+s.value); }); return s; }
    function sihCiz(){
      sihKap.textContent=''; var k=K().y[yer], A=adimlar(k);
      if(!konum){ konum=(k.c&&Object.keys(k.c).length)||(k.g&&Object.keys(k.g).length)?'devam':'profil'; }
      if(konum==='devam'){ var ilk=A.filter(function(a){ return a.t==='g'?!(k.g||{})[a.id]:!k.c[a.id]; })[0]; konum=ilk?(ilk.t+':'+ilk.id):'son'; }
      var kart=E('div','form'); sihKap.appendChild(kart);
      if(konum==='profil'){
        kart.appendChild(E('h3',null,'1. İşyeri bilgileri'));
        kart.appendChild(E('p','not','Sorular bu bilgilere göre seçilir. Önce tehlike sınıfı, sonra iş kolu ve yer; ardından “var mı?” soruları ve ayrıntılı sorular gelir.'));
        function guncelle(f){ var o=K(); var kk=o.y[yer]; f(kk); kk.tur=turHesap(kk); kaydet(o); sihCiz(); }
        alan(kart,'Tehlike sınıfı',sec('',SINIF,k.sinif,function(v){ guncelle(function(kk){ kk.sinif=v; }); }));
        alan(kart,'İşyeri ölçeği',sec('',V.OLCEK.map(function(t,i){ return t+(i===0?' işyeri':i===1?' (Küçük + Orta sorular)':' (tüm sorular)'); }),k.olcek,function(v){ guncelle(function(kk){ kk.olcek=v; }); }));
        alan(kart,'İş kolu / faaliyet',sec('',KOL,k.kol,function(v){ guncelle(function(kk){ kk.kol=v; if(v!==0) kk.yer=2; }); }));
        if(+k.kol===0) alan(kart,'Yer',sec('',YER,k.yer,function(v){ guncelle(function(kk){ kk.yer=v; }); }));
        kart.appendChild(E('p','not','Bu şubede '+A.length+' adım var (kapı soruları dahil). Cevaplar yanıtladıkça kısalır.'));
        var bas=E('button','dugme ana','Başla'); bas.type='button'; bas.addEventListener('click',function(){ var o=K(); o.y[yer].tur=turHesap(o.y[yer]); kaydet(o); var A2=adimlar(o.y[yer]); konum=A2.length?(A2[0].t+':'+A2[0].id):'son'; sihCiz(); }); kart.appendChild(bas); return;
      }
      var i=A.findIndex(function(a){ return (a.t+':'+a.id)===konum; });
      if(konum!=='son' && i<0){ /* adım elendi: sonrakine geç */ konum='son'; }
      if(konum==='son'){ ozetEkran(kart,k,A); return; }
      var a=A[i], bilgi=E('p','not','Adım '+(i+1)+' / '+A.length); kart.appendChild(bilgi);
      var bar2=E('div'); bar2.style.cssText='height:6px;background:#ddd;border-radius:3px;margin:4px 0 12px'; var dol=E('div'); dol.style.cssText='height:6px;background:#1f6feb;border-radius:3px;width:'+Math.round((i+1)*100/A.length)+'%'; bar2.appendChild(dol); kart.appendChild(bar2);
      function sonraki(){ var A3=adimlar(K().y[yer]); var j=A3.findIndex(function(z){ return (z.t+':'+z.id)===konum; }); var nx;
        if(j>=0) nx=A3[j+1]; else { /* mevcut adım elendi: eski listedeki sıradaki, hâlâ görünür olan ilk adım */ nx=A3.filter(function(z){ var ix=A.findIndex(function(y2){ return y2.t+':'+y2.id===z.t+':'+z.id; }); return ix>i; })[0]; }
        konum=nx?(nx.t+':'+nx.id):'son'; sihCiz(); }
      function geri(){ if(i>0){ konum=A[i-1].t+':'+A[i-1].id; sihCiz(); } else { konum='profil'; sihCiz(); } }
      var secenekler=E('div','islemler');
      if(a.t==='g'){
        kart.appendChild(E('h3',null,a.g[1]));
        kart.appendChild(E('p','not','“Yok” derseniz buna bağlı sorular sorulmaz.'));
        [['E','Var'],['H','Yok']].forEach(function(x){ var b=E('button',(k.g||{})[a.id]===x[0]?'dugme ana':'dugme',x[1]); b.type='button'; b.addEventListener('click',function(){ var o=K(); var kk=o.y[yer]; if(!kk.g) kk.g={}; kk.g[a.id]=x[0]; kaydet(o); sonraki(); }); secenekler.appendChild(b); });
      } else {
        var q=a.q; kart.appendChild(E('p','not',q[1]+' · '+q[0]+(q[5]?' · fotoğrafla da doğrulanır':'')));
        kart.appendChild(E('h3',null,q[2]));
        var ip=ipucu(k,q); if(ip) kart.appendChild(E('p','bilgi',ip));
        CEV.forEach(function(c){ var b=E('button',k.c[q[0]]===c?'dugme ana':'dugme',c); b.type='button'; b.addEventListener('click',function(){ var o=K(); var kk=o.y[yer]; kk.c[q[0]]=c; if(n.value.trim()) kk.n[q[0]]=n.value.trim(); else delete kk.n[q[0]]; kaydet(o); sonraki(); }); secenekler.appendChild(b); });
      }
      var n=document.createElement('input'); n.placeholder='Not (isteğe bağlı)'; if(a.t==='q'){ n.value=k.n[a.id]||''; alan(kart,'Not',n); n.addEventListener('change',function(){ var o=K(); var kk=o.y[yer]; if(n.value.trim()) kk.n[a.id]=n.value.trim(); else delete kk.n[a.id]; kaydet(o); }); }
      kart.appendChild(secenekler);
      var nav=E('div','islemler'); kart.appendChild(nav);
      var bg=E('button','dugme','← Geri'); bg.type='button'; bg.addEventListener('click',geri); nav.appendChild(bg);
      var ba=E('button','dugme','Atla →'); ba.type='button'; ba.addEventListener('click',function(){ var nx=A[i+1]; konum=nx?(nx.t+':'+nx.id):'son'; sihCiz(); }); nav.appendChild(ba);
      var bp=E('button','dugme','İşyeri bilgileri'); bp.type='button'; bp.addEventListener('click',function(){ konum='profil'; sihCiz(); }); nav.appendChild(bp);
    }
    function ozetEkran(kart,k,A){
      kart.appendChild(E('h3',null,'Sorular bitti'));
      var L=uygun(k), S=sayim(L,k), elenen=L.filter(function(q){ return gizli(k,q); }).length;
      kart.appendChild(E('p','not',L.length+' soru · Evet '+S.Evet+' · Hayır '+S['Hayır']+' · Kısmen '+S.Kısmen+' · Gerekmez '+S.Gerekmez+' (kapı sorusuyla elenen '+elenen+') · cevapsız '+S.bos));
      var yap=E('div','islemler'); kart.appendChild(yap);
      function d2(a,fn,sn){ var b=E('button',sn||'dugme',a); b.type='button'; b.addEventListener('click',fn); yap.appendChild(b); }
      d2('"Hayır" cevaplılar Risk listesine eklensin',function(){ var kk=K().y[yer], H=uygun(kk).filter(function(q){ return kk.c[q[0]]==='Hayır'&&!gizli(kk,q); }); if(!H.length){ durum.textContent='"Hayır" cevaplı soru yok.'; return; } var n2=riskeEkle(yer,H); durum.textContent=n2?n2+' satır Risk listesine eklendi (puanları kontrol edin).':'Eklenecek yeni satır yok (zaten eklenmiş ya da denetim sorusu).'; },'dugme ana');
      d2('Cevapsızlara dön',function(){ var kk=K().y[yer], AA=adimlar(kk); var ilk=AA.filter(function(a){ return a.t==='g'?!(kk.g||{})[a.id]:!kk.c[a.id]; })[0]; if(!ilk){ durum.textContent='Cevapsız adım yok.'; return; } konum=ilk.t+':'+ilk.id; sihCiz(); });
      d2('Liste görünümü',function(){ modYaz('liste'); });
      d2('Risk sayfasına git',function(){ location.hash='#risk/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~'); });
    }
    modCiz();
  }
  window.RdSoru={sayfa:sayfa,uygun:uygun,adimlar:adimlar,gizli:gizli};
})();
