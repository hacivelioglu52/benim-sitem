(function(){
  'use strict';
  var ANAHTAR='kigu-rdsoru-v1', RISK='kigu-risk-v1';
  var V=window.RDSORUVERI, CEV=['Evet','Hayır','Kısmen','Gerekmez'];
  function coz(h){ var o=null; try{ o=h?JSON.parse(h):null; }catch(e){} if(!o||typeof o.y!=='object'||!o.y) o={v:1,y:{}}; return o; }
  function oku(){ return coz(localStorage.getItem(ANAHTAR)); }
  function yaz(o){ try{ localStorage.setItem(ANAHTAR,JSON.stringify(o)); }catch(e){ throw new Error('Kaydedilemedi: tarayıcının veri alanı dolu olabilir.'); } if(window.Esitle&&window.Esitle.degisti) window.Esitle.degisti(); }
  function bos(){ return {tur:0,olcek:1,c:{},n:{}}; }
  // Bir şubeye uygun sorular: seçili işyeri türü + ölçek (Orta = Küçük+Orta, Büyük = hepsi)
  function uygun(k){ return V.Q.filter(function(q){ return q[3]<=k.olcek && (q[0].charAt(0)==='A' || q[4].indexOf(k.tur)>=0); }); }
  function sayim(liste,k){ var s={Evet:0,'Hayır':0,Kısmen:0,Gerekmez:0,bos:0}; liste.forEach(function(q){ var c=k.c[q[0]]; if(s[c]!=null) s[c]++; else s.bos++; }); return s; }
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
    function K(){ var o=oku(); if(!o.y[yer]) o.y[yer]=bos(); return o; }
    var durum=E('p','not'); durum.setAttribute('role','status');
    function kaydet(o){ try{ yaz(o); durum.textContent=''; }catch(e){ durum.textContent=e.message; } }
    ana.appendChild(E('p','bilgi','Evet = uygun, Hayır = uygunsuz, Kısmen, Gerekmez. Cevaplar yalnızca bu cihazda tutulur; Risk sayfasına satır, siz düğmeye basınca eklenir. Hukuki bir değerlendirme değildir.'));
    var ust=E('div','form'); ana.appendChild(ust);
    function alan(y,a,el){ var l=E('label','alt-alan'); l.appendChild(E('span',null,a)); l.appendChild(el); y.appendChild(l); return el; }
    var k0=K().y[yer];
    var sT=document.createElement('select'); V.TUR.forEach(function(t,i){ var op=E('option',null,t); op.value=String(i); if(i===+k0.tur) op.selected=true; sT.appendChild(op); }); alan(ust,'İşyeri türü',sT);
    var sO=document.createElement('select'); V.OLCEK.forEach(function(t,i){ var op=E('option',null,t+(i===0?' işyeri':i===1?' (Küçük + Orta sorular)':' (tüm sorular)')); op.value=String(i); if(i===+k0.olcek) op.selected=true; sO.appendChild(op); }); alan(ust,'İşyeri ölçeği',sO);
    function ustK(){ var o=K(); o.y[yer].tur=+sT.value; o.y[yer].olcek=+sO.value; kaydet(o); ciz(); }
    sT.addEventListener('change',ustK); sO.addEventListener('change',ustK);
    var ozet=E('p','not'); ana.appendChild(ozet);
    var bar=E('div','islemler'); ana.appendChild(bar); ana.appendChild(durum);
    function dugme(a,fn,sn){ var b=E('button',sn||'dugme',a); b.type='button'; b.addEventListener('click',fn); bar.appendChild(b); return b; }
    var kap=E('div'); ana.appendChild(kap);
    function ciz(){
      kap.textContent=''; var k=K().y[yer], L=uygun(k), S=sayim(L,k);
      ozet.textContent=L.length+' soru · cevaplanan '+(L.length-S.bos)+' · Evet '+S.Evet+' · Hayır '+S['Hayır']+' · Kısmen '+S.Kısmen+' · Gerekmez '+S.Gerekmez+' · cevapsız '+S.bos;
      var bl='', det=null;
      L.forEach(function(q){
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
    dugme('"Hayır" cevaplılar Risk listesine eklensin',function(){ var k=K().y[yer], L=uygun(k).filter(function(q){ return k.c[q[0]]==='Hayır'; }); if(!L.length){ durum.textContent='"Hayır" cevaplı soru yok.'; return; } var n=riskeEkle(yer,L); durum.textContent=n?n+' satır Risk listesine eklendi (puanları kontrol edin).':'Eklenecek yeni satır yok (zaten eklenmiş ya da denetim sorusu).'; },'dugme ana');
    dugme('Risk sayfasına git',function(){ location.hash='#risk/'+encodeURIComponent(fid)+'/'+encodeURIComponent(sube||'~'); });
    dugme('Cevapları PDF al',function(){ var k=K().y[yer], L=uygun(k); var w=window.open('','_blank'); if(!w){ durum.textContent='Pencere engellendi.'; return; } function h(t){ return String(t==null?'':t).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
      var t='<!doctype html><meta charset="utf-8"><title>RD soruları</title><style>body{font:12px Arial}table{border-collapse:collapse;width:100%}td,th{border:1px solid #888;padding:3px 5px;vertical-align:top}th{background:#ddd}.h{background:#ffe0e0}</style><h2>RD soruları — '+h(ad)+'</h2><p>İşyeri türü: '+h(V.TUR[k.tur])+' · Ölçek: '+h(V.OLCEK[k.olcek])+'</p><table><tr><th>Kod</th><th>Soru</th><th>Cevap</th><th>Not</th></tr>';
      L.forEach(function(q){ var c=k.c[q[0]]||'CEVAPLANMADI'; t+='<tr'+(c==='Hayır'?' class="h"':'')+'><td>'+h(q[0])+'</td><td>'+h(q[2])+'</td><td>'+h(c)+'</td><td>'+h(k.n[q[0]]||'')+'</td></tr>'; });
      w.document.write(t+'</table><script>setTimeout(function(){print()},300)<\/script>'); w.document.close(); });
    ciz();
  }
  window.RdSoru={sayfa:sayfa,uygun:uygun};
})();
