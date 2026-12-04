/* Doğrudan PDF indirme. Sayfalar canvas'a çizilip resim (JPEG) olarak PDF'e konur; bu yüzden PDF içinde yazı aranamaz.
   Rapor yapısı yazdırma alanındakiyle aynıdır (rapor.js yazdirAlani). Yalnız okur, kayıt değiştirmez.
   "PDF yazıcı" bölümü eski uygulamadaki PdfGen.pdfBlob yönteminden alındı. */
window.PdfIndir=(function(){
  var GEN=842, YUK=595, KENAR=26, EN=GEN-2*KENAR, ALT=YUK-KENAR-12, OLCEK=2.3, EN_COK=150;
  var YAZI='Arial, Helvetica, sans-serif';
  function font(b,k){ return (k?'bold ':'')+b+'px '+YAZI; }

  /* ---- Yerleşim: hangi yazı hangi sayfada. Çizim yapmaz. ---- */
  function yerlesim(R){
    var olc=document.createElement('canvas').getContext('2d');
    function genislik(s,b,k){ olc.font=font(b,k); return olc.measureText(s).width; }
    /* Sözcük sözcük satıra böler; sığmayan uzun sözcük harf harf bölünür. Hiçbir yazı atılmaz. */
    function bol(metin,w,b,k){
      var out=[];
      String(metin==null?'':metin).split(/\r?\n/).forEach(function(parca){
        var satir='';
        parca.split(/\s+/).filter(Boolean).forEach(function(soz){
          var aday=satir?satir+' '+soz:soz;
          if(genislik(aday,b,k)<=w){ satir=aday; return; }
          if(satir){ out.push(satir); satir=''; }
          if(genislik(soz,b,k)<=w){ satir=soz; return; }
          Array.from(soz).forEach(function(h){
            if(satir&&genislik(satir+h,b,k)>w){ out.push(satir); satir=h; } else satir+=h;
          });
        });
        out.push(satir);
      });
      return out;
    }
    var sayfalar=[[]], y=KENAR;
    function ekle(o){ sayfalar[sayfalar.length-1].push(o); }
    function yeni(){
      if(sayfalar.length>=EN_COK) throw new Error('Rapor '+EN_COK+' sayfayı geçiyor. Daha az firma veya bölüm seçin ya da “PDF (yazdır)” veya Excel kullanın.');
      sayfalar.push([]); y=KENAR;
    }
    function paragraf(metin,b,k,once,sonra,sakla){
      var L=bol(metin,EN,b,k), h=b*1.3;
      if(y>KENAR) y+=once;
      if(y+Math.min(L.length,3)*h+(sakla||0)>ALT&&y>KENAR) yeni();
      L.forEach(function(s){ if(y+h>ALT) yeni(); ekle({t:'yazi',x:KENAR,y:y,s:s,b:b,k:k}); y+=h; });
      y+=sonra;
    }
    function tablo(bolum){
      var S=bolum.sutunlar, b=S.length>8?7:9, h=b*1.25, ic=2.5;
      var top=S.reduce(function(a,c){ return a+c.gen; },0), payda=Math.max(top,100);
      var W=S.map(function(c){ return EN*c.gen/payda; });
      function hucreler(degerler,kalin){
        return degerler.map(function(v,i){
          var w=W[i]-2*ic, s=String(v==null?'':v);
          if(!kalin&&/^\d{2}\.\d{2}\.\d{4}$/.test(s)){ var g=genislik(s,b,false); return {L:[s],b:g>w?b*w/g:b}; } /* tarih bölünmez */
          return {L:bol(s,w,b,kalin),b:b};
        });
      }
      function boy(C){ return Math.max.apply(null,C.map(function(c){ return c.L.length; })); }
      function satirYaz(C,bas,adet,kalin){
        var yuk=adet*h+2*ic, x=KENAR;
        C.forEach(function(c,i){
          ekle({t:'kutu',x:x,y:y,w:W[i],h:yuk,dolgu:kalin?'#dce6f8':null});
          c.L.slice(bas,bas+adet).forEach(function(s,j){ ekle({t:'yazi',x:x+ic,y:y+ic+j*h,s:s,b:c.b,k:kalin}); });
          x+=W[i];
        });
        y+=yuk;
      }
      var bas=hucreler(S.map(function(c){ return c.ad; }),true), basBoy=boy(bas), basYuk=basBoy*h+2*ic;
      var sayfaYer=Math.floor((ALT-KENAR-basYuk-2*ic)/h); /* boş sayfada bir satıra düşen en çok yazı satırı */
      if(sayfaYer<1) throw new Error('Tablo başlığı sayfaya sığmıyor. “PDF (yazdır)” veya Excel kullanın.');
      var basYazildi=false;
      function basYaz(){ satirYaz(bas,0,basBoy,true); basYazildi=true; }
      bolum.satirlar.forEach(function(r){
        var C=hucreler(r,false), n=boy(C), i=0;
        while(i<n){
          var kalan=n-i, gerek=(basYazildi?0:basYuk);
          var sigan=Math.floor((ALT-y-gerek-2*ic)/h);
          /* Satır bölünmez; yalnız boş sayfaya da sığmayacak kadar uzunsa bölünür */
          if(sigan<kalan&&(kalan<=sayfaYer||sigan<1)){ yeni(); basYazildi=false; continue; }
          if(!basYazildi) basYaz();
          var adet=Math.min(kalan,sigan); satirYaz(C,i,adet,false); i+=adet;
          if(i<n){ yeni(); basYazildi=false; }
        }
      });
    }
    function bolumYaz(b,boyut){
      var baslik=b.ad+(b.kisa==='Özet'?'':' ('+b.satirlar.length+' satır)');
      paragraf(baslik,boyut,true,10,3,b.satirlar.length?45:14);
      if(!b.satirlar.length){ paragraf(b.bos,9,false,0,2); return; }
      tablo(b);
    }
    paragraf(R.baslik,15,true,0,4);
    (R.notlar||[]).forEach(function(n){ paragraf(n,9,false,0,2); });
    (R.bolumler||[]).forEach(function(b){ bolumYaz(b,11); });
    (R.parcalar||[]).forEach(function(p){
      if(R.yeniSayfa&&sayfalar[sayfalar.length-1].length) yeni();
      paragraf(p.ad,13,true,12,2,60);
      ekle({t:'cizgi',x:KENAR,y:y,w:EN}); y+=2;
      p.bolumler.forEach(function(b){ bolumYaz(b,10); });
    });
    /* İmza yerleri (isteğe bağlı): yan yana, bölünmeden */
    if(R.imzalar&&R.imzalar.length){
      var w=EN/R.imzalar.length, L=R.imzalar.map(function(i){ return [bol(i[0],w-12,10,true),bol(i[1]||'',w-12,9,false),bol('İmza',w-12,9,false)]; });
      var yuk=Math.max.apply(null,L.map(function(c){ return c[0].length*13+c[1].length*12+12; }))+40;
      y+=14; if(y+yuk>ALT) yeni();
      L.forEach(function(c,i){ var yy=y, x=KENAR+i*w+6; c.forEach(function(g,j){ g.forEach(function(s){ ekle({t:'yazi',x:x,y:yy,s:s,b:j?9:10,k:!j}); yy+=j?12:13; }); }); });
      y+=yuk;
    }
    return sayfalar;
  }

  /* ---- Çizim ---- */
  function ciz(ctx,parcalar,no,toplam){
    ctx.setTransform(OLCEK,0,0,OLCEK,0,0);
    ctx.fillStyle='#fff'; ctx.fillRect(0,0,GEN,YUK);
    ctx.textBaseline='top'; ctx.textAlign='left'; ctx.strokeStyle='#999'; ctx.lineWidth=0.5;
    parcalar.forEach(function(o){
      if(o.t==='kutu'){ if(o.dolgu){ ctx.fillStyle=o.dolgu; ctx.fillRect(o.x,o.y,o.w,o.h); } ctx.strokeRect(o.x,o.y,o.w,o.h); }
      else if(o.t==='cizgi'){ ctx.fillStyle='#000'; ctx.fillRect(o.x,o.y,o.w,1.2); }
      else { ctx.fillStyle='#000'; ctx.font=font(o.b,o.k); ctx.fillText(o.s,o.x,o.y+o.b*0.1); }
    });
    ctx.fillStyle='#555'; ctx.font=font(8,false); ctx.textAlign='right';
    ctx.fillText('Sayfa '+no+' / '+toplam,GEN-KENAR,YUK-KENAR-6);
  }
  function jpeg(cv){
    return new Promise(function(res,rej){
      cv.toBlob(function(b){ if(!b) return rej(new Error('PDF sayfası oluşturulamadı.')); b.arrayBuffer().then(function(a){ res(new Uint8Array(a)); },rej); },'image/jpeg',0.85);
    });
  }

  /* ---- PDF yazıcı ---- */
  function pdfBlob(pages){
    var enc=new TextEncoder(), chunks=[], offs=[], pos=0;
    function put(x){ var b=typeof x==='string'?enc.encode(x):x; chunks.push(b); pos+=b.length; }
    function obj(n,body){ offs[n]=pos; put(n+' 0 obj\n'); put(body); put('\nendobj\n'); }
    put('%PDF-1.4\n'); put(new Uint8Array([37,226,227,207,211,10]));
    var n=pages.length, kids=[];
    for(var i=0;i<n;i++) kids.push((3+i*3)+' 0 R');
    obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
    obj(2,'<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+n+' >>');
    for(var k=0;k<n;k++){
      var p=pages[k], pid=3+k*3, cid=pid+1, iid=pid+2;
      obj(pid,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+GEN+' '+YUK+'] /Resources << /XObject << /Im0 '+iid+' 0 R >> >> /Contents '+cid+' 0 R >>');
      var cs='q '+GEN+' 0 0 '+YUK+' 0 0 cm /Im0 Do Q';
      obj(cid,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');
      offs[iid]=pos; put(iid+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+p.jw+' /Height '+p.jh+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+p.jpeg.length+' >>\nstream\n');
      put(p.jpeg); put('\nendstream\nendobj\n');
    }
    var total=3+n*3, xref=pos, x='xref\n0 '+total+'\n0000000000 65535 f \n';
    for(var j=1;j<total;j++) x+=('0000000000'+offs[j]).slice(-10)+' 00000 n \n';
    put(x); put('trailer\n<< /Size '+total+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF');
    return new Blob(chunks,{type:'application/pdf'});
  }

  function pdf(R){
    return new Promise(function(res,rej){
      var S, cv, ctx, cikan=[];
      try{
        S=yerlesim(R);
        cv=document.createElement('canvas'); cv.width=Math.round(GEN*OLCEK); cv.height=Math.round(YUK*OLCEK);
        ctx=cv.getContext('2d'); if(!ctx) throw new Error('Bu tarayıcı PDF sayfası çizemiyor.');
      }catch(e){ rej(e); return; }
      /* Sayfalar sırayla çizilir; tek canvas kullanılır (telefon belleği için) */
      (function sira(i){
        if(i>=S.length){ var b=pdfBlob(cikan); cv.width=cv.height=1; res(b); return; }
        try{ ciz(ctx,S[i],i+1,S.length); }catch(e){ rej(e); return; }
        jpeg(cv).then(function(j){ cikan.push({jw:cv.width,jh:cv.height,jpeg:j}); setTimeout(function(){ sira(i+1); },0); },rej);
      })(0);
    });
  }

  return {pdf:pdf,yerlesim:yerlesim};
})();
