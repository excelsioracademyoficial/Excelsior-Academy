/* ===== v42 FASE 3: Credenciales verificables (HMAC en worker) + logros libres + imagen para compartir ===== */
(function(){
  if(window.__cxV42f3) return; window.__cxV42f3=true;
  function $(i){return document.getElementById(i);}
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function N(m,c){try{window.notify?notify(m,c||"#10B981"):alert(m);}catch(e){}}
  function db(){return window.DB||(window.firebase&&firebase.apps&&firebase.apps.length?firebase.database():null);}
  function me(){return window.CU||null;}
  var WORKER=(window.AI_WORKER_URL||"https://cognitexac.excelsioracademyoficial.workers.dev/").replace(/\/?$/,"/");
  function verifyURL(id){return location.origin+location.pathname.replace(/[^\/]*$/,"")+"verificar.html?c="+encodeURIComponent(id);}
  function token(){try{var u=firebase.auth().currentUser;return u?u.getIdToken():Promise.reject(new Error("Sesión no verificada"));}catch(e){return Promise.reject(e);}}

  function load(u){return db().ref("cog_creds/"+u).once("value").then(function(s){return s.val()||{};});}

  /* Emite una credencial de cualquier logro. Se firma en el worker (la clave nunca toca el cliente). */
  window.cxIssueCredential=function(o){
    var u=me(); if(!u||!db()) return Promise.resolve(null);
    o=o||{}; var kind=String(o.kind||"logro").slice(0,30), ref=String(o.ref||"").slice(0,120);
    return load(u.id).then(function(all){
      var dup=Object.keys(all).filter(function(k){return k[0]!=="_"&&all[k]&&all[k].kind===kind&&all[k].ref===ref;})[0];
      if(dup && kind!=="logro") return all[dup];
      return token().then(function(t){
        return fetch(WORKER+"cred/sign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:t,cred:{kind:kind,ref:ref,title:String(o.title||"").slice(0,140),desc:String(o.desc||"").slice(0,400)}})});
      }).then(function(r){return r.json();}).then(function(j){
        if(!j||!j.ok||!j.record) throw new Error((j&&j.message)||"No se pudo firmar");
        var rec=j.record, up={}; up["cog_creds/"+u.id+"/"+rec.id]=rec;
        up["cred_public/"+rec.id]=rec; /* v44: siempre verificable */
        return db().ref().update(up).then(function(){N("🏅 Nueva credencial: "+rec.title,"#C9A84C");return rec;});
      });
    }).catch(function(e){console.warn("cred",e);return null;});
  };

  /* Logros automáticos: examen perfecto */
  if(typeof window.finishExamen==="function"){
    var _fe=window.finishExamen;
    window.finishExamen=function(){
      try{var s=window._examState;if(s&&s.answers&&s.answers.length>=5&&s.answers.every(function(a){return a.correct;})){
        var d=new Date().toISOString().slice(0,10);
        cxIssueCredential({kind:"examen_perfecto",ref:d,title:"Examen perfecto",desc:"Obtuvo 100% ("+s.answers.length+" de "+s.answers.length+") en el Examen CognitExAc."});}}catch(e){}
      return _fe.apply(this,arguments);
    };
  }
  /* Hook abierto para otros logros (primer lugar semanal, nivel completo, etc.) */
  window.cxOnAchievement=function(kind,ref,title,desc){return cxIssueCredential({kind:kind,ref:ref,title:title,desc:desc});};

  function screen(){var e=$("sc-carreras");if(!e){e=document.createElement("div");e.id="sc-carreras";e.className="sc";document.body.appendChild(e);}try{setNewNav(!0);show("sc-carreras");}catch(x){}window.scrollTo(0,0);return e;}

  window.cxShowCredenciales=function(){
    var u=me(),e=screen(); if(!u) return;
    e.innerHTML='<div class="v18-wrap"><div class="v18-head"><div><h2>🏅 Mis credenciales</h2><p>Cargando…</p></div><button class="v18-back" onclick="showCarreras()">← Volver</button></div></div>';
    load(u.id).then(function(all){
      var ks=Object.keys(all).filter(function(k){return k[0]!=="_";}).sort(function(a,b){return (all[b].ts||0)-(all[a].ts||0);});
      var h='<div class="v18-wrap"><div class="v18-head"><div><h2>🏅 Mis credenciales</h2><p>Cada logro se firma digitalmente y no puede falsificarse.</p></div><button class="v18-back" onclick="showCarreras()">← Volver</button></div>';
      h+='<div class="v18-card"><b>🔐 Verificación de cuenta por QR</b><div style="font-size:.74rem;color:var(--text2);margin-top:4px">La verificación está <b>siempre activa</b> para todas tus credenciales y tu ID. Quien escanee tu QR verá tu foto de perfil, tu nombre, tu estado y la fecha y hora de la última vez que ese QR fue verificado. Nunca se muestra tu usuario, correo ni contraseña.</div>'+(typeof window.cxShowMiID==="function"?'<button class="sec" style="margin-top:8px" onclick="cxShowMiID()">🪪 Ver mi QR de cuenta</button>':'')+'</div>';
      h+='<div class="v18-card"><button id="cx43imp" class="sec">⬆️ Convertir mis certificados anteriores en verificables</button></div>';
      h+=ks.length?ks.map(function(k){var c=all[k];return '<div class="v18-card"><b>🏅 '+esc(c.title)+'</b><div style="font-size:.72rem;color:var(--text2)">'+esc(c.inst)+' · '+esc(c.date)+'</div><p style="font-size:.8rem">'+esc(c.desc)+'</p><div style="display:flex;gap:6px;flex-wrap:wrap"><button data-img="'+k+'">🖼️ Descargar / compartir imagen</button>'+'<button class="sec" data-ln="'+k+'">🔗 Copiar enlace</button>'+'</div></div>';}).join(""):'<div class="v18-card">Aún no tienes credenciales. Termina una materia de tu temario, saca examen perfecto o gana un primer lugar.</div>';
      e.innerHTML=h+"</div>";
      /* v44: publica automáticamente cualquier credencial que aún no esté en cred_public (antes dependía del interruptor) */
      (function(){var up={};if(!all._pub)up["cog_creds/"+u.id+"/_pub"]=true;ks.forEach(function(k){up["cred_public/"+k]=all[k];});
        if(ks.length||!all._pub) db().ref().update(up).catch(function(er){console.warn("cred pub",er);});})();
      $("cx43imp").onclick=function(){var b=this;b.disabled=!0;var L=[];try{L=(window.getCertIssued?getCertIssued():[]).filter(function(c){var w=c.user||c.u||c.userId||c.username||c.alumno;return w===u.id;});}catch(x){}
        if(!L.length){b.disabled=!1;return N("No encontramos certificados anteriores a tu nombre","#F59E0B");}
        L.reduce(function(p,c){return p.then(function(){return cxIssueCredential({kind:"certificado",ref:String(c.id||c.title||"").slice(0,100),title:c.title||c.titulo||"Certificado",desc:c.reason||c.motivo||""});});},Promise.resolve()).then(cxShowCredenciales);};
      e.querySelectorAll("[data-img]").forEach(function(b){b.onclick=function(){credImage(all[b.getAttribute("data-img")],!!all._pub);};});
      e.querySelectorAll("[data-ln]").forEach(function(b){b.onclick=function(){var url=verifyURL(b.getAttribute("data-ln"));try{navigator.clipboard.writeText(url);N("🔗 Enlace copiado");}catch(x){prompt("Copia el enlace:",url);}};});
    });
  };

  function wrap(ctx,t,x,y,w,lh,max){var ws=String(t||"").split(" "),l="",n=0;for(var i=0;i<ws.length;i++){var tt=l+ws[i]+" ";if(ctx.measureText(tt).width>w&&l){ctx.fillText(l,x,y);y+=lh;l=ws[i]+" ";if(++n>=max-1){l=ws.slice(i).join(" ");if(ctx.measureText(l).width>w){while(ctx.measureText(l+"…").width>w)l=l.slice(0,-1);l+="…";}break;}}else l=tt;}ctx.fillText(l,x,y);}
  function img(src){return new Promise(function(r){var i=new Image();i.crossOrigin="anonymous";i.onload=function(){r(i);};i.onerror=function(){r(null);};i.src=src;});}
  function credImage(c,pub){
    var W=1200,H=675,cv=document.createElement("canvas");cv.width=W;cv.height=H;var x=cv.getContext("2d");
    var g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"#0B1020");g.addColorStop(1,"#1a1530");x.fillStyle=g;x.fillRect(0,0,W,H);
    x.strokeStyle="#C9A84C";x.lineWidth=6;x.strokeRect(24,24,W-48,H-48);x.lineWidth=1.5;x.strokeRect(40,40,W-80,H-80);
    var url=verifyURL(c.id);
    Promise.all([img("img/cognitexac-logo.jpg"),img("img/excelsior-academy-logo.jpg"),pub?img("https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=6&data="+encodeURIComponent(url)):Promise.resolve(null)]).then(function(r){
      if(r[0])x.drawImage(r[0],70,66,90,90); if(r[1])x.drawImage(r[1],176,66,90,90);
      x.fillStyle="#C9A84C";x.font="700 22px Georgia, serif";x.fillText("CREDENCIAL VERIFICABLE · CognitExAc",290,100);
      x.fillStyle="#9aa3b8";x.font="18px sans-serif";x.fillText(c.inst||"Excelsior Academy",290,132);
      x.fillStyle="#cbd5e1";x.font="24px sans-serif";x.fillText("Se otorga a",70,230);
      x.fillStyle="#ffffff";x.font="700 58px Georgia, serif";wrap(x,c.name,70,296,pub?820:1060,62,1);
      x.fillStyle="#C9A84C";x.font="700 34px sans-serif";wrap(x,c.title,70,370,pub?820:1060,42,2);
      x.fillStyle="#cbd5e1";x.font="22px sans-serif";wrap(x,c.desc,70,460,pub?820:1060,30,3);
      x.fillStyle="#9aa3b8";x.font="18px monospace";x.fillText("Fecha: "+c.date+"   ·   ID: "+c.id,70,H-80);
      if(r[2]){x.fillStyle="#fff";x.fillRect(W-310,H-330,240,240);x.drawImage(r[2],W-300,H-320,220,220);x.fillStyle="#cbd5e1";x.font="16px sans-serif";x.fillText("Escanea para verificar",W-282,H-70);}
      cv.toBlob(function(b){var f;try{f=new File([b],"credencial-"+c.id+".png",{type:"image/png"});}catch(e){}
        if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:c.title,text:c.title+(pub?" · Verifica: "+url:"")}).catch(function(){});return;}
        var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="credencial-"+c.id+".png";document.body.appendChild(a);a.click();a.remove();},"image/png");
    });
  }
  window.cxCredImage=credImage;

  try{var ms=window._cogMenuSections||window.gMenuSections;if(ms&&ms.forEach)ms.forEach(function(s){if(s.label==="Rumbo Académico"&&!s.items.some(function(i){return i.fn==="cxShowCredenciales()";}))s.items.push({ico:"🏅",name:"Mis credenciales",desc:"Logros verificables con QR, descargables como imagen",fn:"cxShowCredenciales()"});});}catch(e){}
})();
