/* Teksen formatında çıktı: orijinal Teksen PDF'inin (formlar.json) üzerine, yerlesim.json'daki konumlara yazı yazar.
   Kütüphane: pdf-lib ve fontkit (MIT, vendor/); yazı tipi Liberation Sans (SIL OFL, fontlar/; Arial ile aynı ölçüler, Türkçe harfleri var).
   Hiçbir şey saklanmaz veya gönderilmez; çıktı yalnız cihaza iner. Konumlar (pt, sayfanın üstünden): y = yazı taban çizgisi. */
window.TeksenPdf=(function(){
  var yuk={};
  function js(src){ return new Promise(function(ok,no){ var s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=function(){ no(new Error('PDF kütüphanesi açılamadı. İnternet bağlantısını kontrol edip yeniden deneyin.')); }; document.head.appendChild(s); }); }
  async function hazir(){
    if(!yuk.p) yuk.p=(async function(){
      if(!window.PDFLib) await js('vendor/pdf-lib.min.js?v=58');
      if(!window.fontkit) await js('vendor/fontkit.umd.min.js?v=58');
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
  async function doldur(bytes,sp,deg,lst){
    await hazir(); var L=window.PDFLib, doc=await L.PDFDocument.load(bytes); doc.registerFontkit(window.fontkit);
    var f=await doc.embedFont(yuk.reg,{subset:true}), fb=await doc.embedFont(yuk.bold,{subset:true}), pg=doc.getPages(), siyah=L.rgb(0,0,0);
    (sp.kapat||[]).forEach(function(r){ var P=pg[r.p||0]; P.drawRectangle({x:r.x,y:P.getHeight()-r.y-r.h,width:r.w,height:r.h,color:L.rgb(1,1,1)}); });
    (sp.alanlar||[]).forEach(function(a){
      if(a.grid){ var gR=deg[a.k]||[], gP=pg[a.p||0], gH=gP.getHeight(), gg=a.grid;
        gR.forEach(function(rw,i){ gg.cols.forEach(function(col){ if(i<(col.ilk||0)) return; var pr=col.c.map(function(ci){ return String(rw[ci]||'').trim(); }).filter(Boolean); if(!pr.length) return;
          if(i>=gg.ys.length) throw new Error('Bu biçimde en fazla '+gg.ys.length+' satır var. Fazla satırı silin veya "Genel düzen"i seçin.');
          var tx=pr.join(col.sep||' '), z=gg.s||10; while(f.widthOfTextAtSize(tx,z)>col.w&&z>6) z-=0.5; gP.drawText(tx,{x:col.x,y:gH-gg.ys[i],size:z,font:f,color:siyah}); }); });
        return; }
      var v=String(deg[a.k]==null?'':deg[a.k]).trim(); if(a.hep&&!v) v='*'; if(!v) return; if(a.on) v=a.on+v; if(a.son) v+=a.son; var P=pg[a.p||0], H=P.getHeight(), fn=a.b?fb:f;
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
    if(sp.liste&&lst){ var q=sp.liste, P0=pg[q.p||0], H0=P0.getHeight(), zs=q.s||10;
      lst.kis.forEach(function(k,i){ var top=q.top+q.adim*i, base=H0-(top+q.adim*0.68), no=lst.ofs+i+1;
        if(lst.ofs>0){ P0.drawRectangle({x:q.no[0]+1,y:H0-top-q.adim+2,width:q.no[1]-q.no[0]-2,height:q.adim-3,color:L.rgb(1,1,1)}); var ns=String(no), nw=f.widthOfTextAtSize(ns,zs); P0.drawText(ns,{x:q.no[0]+(q.no[1]-q.no[0]-nw)/2,y:base,size:zs,font:f,color:siyah}); }
        [[k[0],q.ad],[k[1],q.gorev]].forEach(function(c){ var t=String(c[0]||'').trim(); if(!t) return; var z=zs; while(f.widthOfTextAtSize(t,z)>c[1][1]-6&&z>6) z-=0.5; P0.drawText(t,{x:c[1][0],y:base,size:z,font:f,color:siyah}); }); });
    }
    return await doc.save();
  }
  async function listeli(bytes,sp,deg,kisiler){
    await hazir(); var L=window.PDFLib, n=sp.liste.n, parca=Math.max(1,Math.ceil(kisiler.length/n)), son=await L.PDFDocument.create();
    for(var i=0;i<parca;i++){ var b=await doldur(bytes,sp,deg,{kis:kisiler.slice(i*n,(i+1)*n),ofs:i*n}), d=await L.PDFDocument.load(b), cp=await son.copyPages(d,d.getPageIndices()); cp.forEach(function(x){ son.addPage(x); }); }
    return await son.save();
  }
  return {doldur:doldur,listeli:listeli,hazir:hazir};
})();
