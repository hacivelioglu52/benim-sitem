/* Teksen formatında çıktı: orijinal Teksen PDF'inin (formlar.json) üzerine, yerlesim.json'daki konumlara yazı yazar.
   Kütüphane: pdf-lib ve fontkit (MIT, vendor/); yazı tipi Liberation Sans (SIL OFL, fontlar/; Arial ile aynı ölçüler, Türkçe harfleri var).
   Hiçbir şey saklanmaz veya gönderilmez; çıktı yalnız cihaza iner. Konumlar (pt, sayfanın üstünden): y = yazı taban çizgisi. */
window.TeksenPdf=(function(){
  var yuk={};
  function js(src){ return new Promise(function(ok,no){ var s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=function(){ no(new Error('PDF kütüphanesi açılamadı. İnternet bağlantısını kontrol edip yeniden deneyin.')); }; document.head.appendChild(s); }); }
  async function hazir(){
    if(!yuk.p) yuk.p=(async function(){
      if(!window.PDFLib) await js('vendor/pdf-lib.min.js?v=38');
      if(!window.fontkit) await js('vendor/fontkit.umd.min.js?v=38');
      var a=await fetch('fontlar/LiberationSans-Regular.ttf'), b=await fetch('fontlar/LiberationSans-Bold.ttf');
      if(!a.ok||!b.ok) throw new Error('Yazı tipi açılamadı.'); yuk.reg=await a.arrayBuffer(); yuk.bold=await b.arrayBuffer();
    })();
    try{ await yuk.p; }catch(e){ yuk.p=null; throw e; }
  }
  function sar(font,size,text,w){
    var out=[]; String(text).split(/\r?\n/).forEach(function(par){
      var line=''; par.split(/\s+/).filter(Boolean).forEach(function(k){
        var t=line?line+' '+k:k;
        if(font.widthOfTextAtSize(t,size)>w&&line){ out.push(line); line=k; } else line=t;
      }); out.push(line);
    }); while(out.length&&out[out.length-1]==='') out.pop(); return out;
  }
  async function doldur(bytes,sp,deg){
    await hazir(); var L=window.PDFLib, doc=await L.PDFDocument.load(bytes); doc.registerFontkit(window.fontkit);
    var f=await doc.embedFont(yuk.reg,{subset:true}), fb=await doc.embedFont(yuk.bold,{subset:true}), pg=doc.getPages(), siyah=L.rgb(0,0,0);
    (sp.kapat||[]).forEach(function(r){ var P=pg[r.p||0]; P.drawRectangle({x:r.x,y:P.getHeight()-r.y-r.h,width:r.w,height:r.h,color:L.rgb(1,1,1)}); });
    (sp.alanlar||[]).forEach(function(a){
      var v=String(deg[a.k]==null?'':deg[a.k]).trim(); if(!v) return; if(a.on) v=a.on+v; var P=pg[a.p||0], H=P.getHeight(), fn=a.b?fb:f;
      if(a.cv){ P.drawRectangle({x:a.cv[0],y:H-a.cv[1]-a.cv[3],width:a.cv[2],height:a.cv[3],color:L.rgb(1,1,1)}); }
      if(a.sec){ var vv=v.toLocaleLowerCase('tr'); Object.keys(a.sec).forEach(function(key){ if(vv.indexOf(key)===0){ var q=a.sec[key]; P.drawText('X',{x:q[0],y:H-q[1],size:a.s||10,font:fb,color:siyah}); } }); return; }
      if(a.tab){ var ln=v.split(/\r?\n/).filter(function(t){return t.trim();}); ln.slice(0,a.tab.ys.length).forEach(function(t,i){ var k=t.indexOf(','), ad=(k<0?t:t.slice(0,k)).trim(), tel=k<0?'':t.slice(k+1).trim(); var z=a.s||9.5; while(fn.widthOfTextAtSize(ad,z)>a.tab.w1&&z>6) z-=0.5; P.drawText(ad,{x:a.tab.x1,y:H-a.tab.ys[i],size:z,font:fn,color:siyah}); if(tel) P.drawText(tel,{x:a.tab.x2,y:H-a.tab.ys[i],size:a.s||9.5,font:fn,color:siyah}); }); return; }
      if(a.bol){ var pr=v.split('|'); pr.forEach(function(t,i){ t=t.trim(); if(!t||i>=a.bol.length) return; var z=a.s||8; while(fn.widthOfTextAtSize(t,z)>a.w&&z>5.5) z-=0.5; P.drawText(t,{x:a.bol[i],y:H-a.y,size:z,font:fn,color:siyah}); }); return; }
      var s=a.s||10, min=a.min||6.5, lines;
      if(a.ml){
        lines=sar(fn,s,v,a.w); while(lines.length>a.ml.length&&s>min){ s-=0.5; lines=sar(fn,s,v,a.w); }
        lines.slice(0,a.ml.length).forEach(function(t,i){ P.drawText(t,{x:a.x,y:H-a.ml[i],size:s,font:fn,color:siyah}); });
      } else {
        v=v.replace(/\s*\r?\n\s*/g,' '); while(fn.widthOfTextAtSize(v,s)>a.w&&s>min) s-=0.5;
        var wd=fn.widthOfTextAtSize(v,s), x=a.al==='c'?a.x+Math.max(0,(a.w-wd)/2):a.x;
        P.drawText(v,{x:x,y:H-a.y,size:s,font:fn,color:siyah,maxWidth:undefined});
      }
    });
    return await doc.save();
  }
  return {doldur:doldur,hazir:hazir};
})();
