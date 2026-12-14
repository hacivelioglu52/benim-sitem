/* Hazır firma logoları (firma bilgisidir, kişisel veri değil): firmada yüklü logo yoksa firma adına göre buradan gelir. */
window.FirmaLogo=(function(){
  var L=[["İskan","logolar/manolya.png"],["RS CTA","logolar/nocturne.png"],["Tavuk Dünyası","logolar/tavuk-dunyasi.png"],["ADL", "logolar/adl.png"], ["Akkurtlar", "logolar/akkurtlar.png"], ["Dagi", "logolar/dagi.png"], ["Dürümle", "logolar/durumle.png"], ["English Home", "logolar/english-home.png"], ["Eve", "logolar/eve.png"], ["Intra", "logolar/intra.png"], ["ITA", "logolar/ita.png"], ["Kartal Referans Loca", "logolar/kartal-referans-loca.png"], ["Konsan", "logolar/konsan.png"], ["Koton", "logolar/koton.png"], ["L'Occitane", "logolar/loccitane.png"], ["Love my body", "logolar/love-my-body.png"], ["Machka", "logolar/machka.png"], ["Manolya", "logolar/manolya.png"], ["Nocturne", "logolar/nocturne.png"], ["Save the Duck", "logolar/save-the-duck.png"], ["Twist", "logolar/twist.png"], ["Wind", "logolar/wind.png"], ["İpekyol", "logolar/ipekyol.png"]];
  function sade(s){ return String(s||'').toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[^a-z0-9]+/g,' ').trim(); }
  function bel(s){ return sade(s).split(' ').filter(function(t){ return t.length>=3&&!/^\d+$/.test(t); }); }
  var DUR={'ve':1,'tic':1,'san':1,'ltd':1,'sti':1,'ith':1,'ihr':1,'tekstil':1,'giyim':1,'hazir':1,'magazacilik':1,'turizm':1,'gida':1,'ticaret':1,'sanayi':1,'anonim':1,'sirketi':1,'limited':1};
  function bul(firma){ var f=bel(firma).filter(function(t){ return !DUR[t]; }); if(!f.length) return ''; var en=0,yol=''; L.forEach(function(x){ var d=bel(x[0]); if(!d.length) return; var n=0; d.forEach(function(t){ if(f.some(function(q){ return q===t||q.indexOf(t)===0; })) n++; }); var k=n/d.length; if(k===1&&d.length>en){ en=d.length; yol=x[1]; } }); return yol; }
  /* Firma örneklerindeki eğitim verme şekli: t='u' uzaktan (platform p), t='o' örgün */
  var TA='Teksen Akademi (İş Güvenliği Uzmanı ve İşyeri Hekimi)';
  var E=[['Nocturne','u',TA],['RS CTA','u',TA],['İpekyol','u',TA],['Poz Tera','u',TA],['Koton','u','KotonEdge (Koton Kurum İçi Eğitim Platformu)'],["L'Occitane",'o',''],['Adil Işık','o',''],['Save the Duck','o',''],['Dagi','o',''],['So Chic','o',''],['Dürümle','o','']];
  function egt(firma){ var f=bel(firma).filter(function(t){ return !DUR[t]; }); if(!f.length) return null; var en=0,r=null; E.forEach(function(x){ var d=bel(x[0]); if(!d.length) return; var n=0; d.forEach(function(t){ if(f.some(function(q){ return q===t||q.indexOf(t)===0; })) n++; }); if(n===d.length&&d.length>en){ en=d.length; r={t:x[1],p:x[2]}; } }); return r; }
  /* Yemek / fast food firmaları: Firma sektörü ayarı elle seçilmediyse bunlar için "yemek" sayılır */
  var YEM=['Dürümle','Tavuk Dünyası','MOS Mutfak'];
  function sektor(firma){ var f=bel(firma).filter(function(t){ return !DUR[t]; }); if(!f.length) return ''; return YEM.some(function(a){ var d=bel(a); return d.length&&d.every(function(t){ return f.some(function(q){ return q===t||q.indexOf(t)===0; }); }); })?'yem':''; }
  return {liste:L,bul:bul,egt:egt,sektor:sektor};
})();
