/* Hata kaydı: yakalanmayan hatalar ve reddedilen işlemler bu cihazda tutulur (son 30). Veri içermez; yedeğe girmez. Ayarlar > Hata kaydı. */
window.HataKaydi=(function(){
  var A='kigu-hata-v1';
  function oku(){ try{ var o=JSON.parse(localStorage.getItem(A)||'[]'); return Array.isArray(o)?o:[]; }catch(e){ return []; } }
  function ekle(m,k){
    try{ var L=oku(); var d=new Date(); L.push({z:d.toISOString(),m:String(m||'').slice(0,300),k:String(k||'').slice(0,200),s:location.hash.slice(0,80)}); while(L.length>30) L.shift(); localStorage.setItem(A,JSON.stringify(L)); }catch(e){}
  }
  window.addEventListener('error',function(e){
    if(e&&e.target&&e.target!==window&&e.target.tagName){ ekle('Dosya yüklenemedi: '+(e.target.src||e.target.href||e.target.tagName),'yukleme'); return; }
    ekle((e&&e.message)||'hata',(e&&e.filename?String(e.filename).split('/').pop():'')+':'+(e&&e.lineno||''));
  },true);
  window.addEventListener('unhandledrejection',function(e){ var r=e&&e.reason; ekle((r&&r.message)||r||'reddedilen işlem','promise'); });
  return {liste:oku,temizle:function(){ try{ localStorage.removeItem(A); }catch(e){} },say:function(){ return oku().length; }};
})();
