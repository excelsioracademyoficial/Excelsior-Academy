/* ===== v43: ID único CognitExAc (tipo CURP) con QR + estado activo/no activo + protección de la plataforma ===== */
(function(){
  if(window.__cxV43) return; window.__cxV43=true;
  function $(i){return document.getElementById(i);}
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function N(m,c){try{window.notify?notify(m,c||"#10B981"):alert(m);}catch(e){}}
  function me(){return window.CU||null;}
  var WORKER=(window.AI_WORKER_URL||"https://cognitexac.excelsioracademyoficial.workers.dev/").replace(/\/?$/,"/");
  function vURL(id){return location.origin+location.pathname.replace(/[^\/]*$/,"")+"verificar.html?id="+encodeURIComponent(id);}
  function qr(url,s){return "https://api.qrserver.com/v1/create-qr-code/?size="+s+"x"+s+"&margin=8&ecc=M&data="+encodeURIComponent(url);}
  /* v48: QR dibujado en el propio dispositivo (sin servicio externo) si la librería está cargada */
  function qrLocal(url,s){try{if(typeof qrcode==="function"){var q=qrcode(0,"M");q.addData(url);q.make();var n=q.getModuleCount(),c=Math.max(2,Math.floor(s/(n+4)));return q.createDataURL(c,c*2);}}catch(e){}return qr(url,s);}
  /* v48: QR en vivo. Cada 45 s pide al servidor un código firmado que caduca en 60 s y redibuja el QR.
     Sin internet (o con el Worker anterior) queda el QR fijo con la leyenda de validez limitada. */
  var liveTimer=null;
  function liveStop(){if(liveTimer){clearInterval(liveTimer);liveTimer=null;}}
  function liveStart(urlFijo){
    liveStop();
    var VIDA=45000, hasta=0, vivo=false, pidiendo=false;
    function pinta(){
      var st=$("cx48st"), arc=$("cx48arc"); if(!st||!arc) return;
      var rest=Math.max(0,hasta-Date.now()), seg=Math.ceil(rest/1000);
      if(vivo){st.textContent="🟢 En vivo · cambia en "+seg+" s";st.style.color="#6ee7b7";arc.setAttribute("stroke","#22C55E");arc.setAttribute("stroke-dashoffset",String(94.25*(1-rest/VIDA)));}
      else{st.textContent=pidiendo?"Actualizando código…":"⚠️ Sin conexión · validez limitada";st.style.color=pidiendo?"#94a3b8":"#fbbf24";arc.setAttribute("stroke","#F59E0B");arc.setAttribute("stroke-dashoffset","0");}
    }
    function pedir(){
      if(pidiendo) return; pidiendo=true; pinta();
      token().then(function(t){return fetch(WORKER+"cxid/token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:t})});})
        .then(function(r){return r.json();}).then(function(j){
          var im=$("cx48qr"); if(!im) return;
          if(!j||!j.ok||!j.t) throw new Error("sin código");
          im.src=qrLocal(urlFijo+"&t="+encodeURIComponent(j.t),220); vivo=true; hasta=Date.now()+VIDA;
        }).catch(function(){var im=$("cx48qr"); if(im&&vivo) im.src=qrLocal(urlFijo,220); vivo=false; hasta=Date.now()+12000;})
        .then(function(){pidiendo=false;pinta();});
    }
    liveTimer=setInterval(function(){
      var im=$("cx48qr"); if(!im||!document.body.contains(im)) return liveStop();
      if(document.hidden||im.offsetParent===null) return;      /* pantalla oculta: no pide códigos */
      if(Date.now()>=hasta) pedir(); else pinta();
    },500);
    pedir();
  }
  window.cxLiveQRStop=liveStop;
  function token(){try{var u=firebase.auth().currentUser;return u?u.getIdToken():Promise.reject(new Error("Sesión no verificada"));}catch(e){return Promise.reject(e);}}
  function dt(t){try{return new Date(t).toLocaleDateString("es-MX",{day:"2-digit",month:"short",year:"numeric"});}catch(e){return "";}}

  /* ---------- 1) ID único ---------- */
  function getId(){
    return token().then(function(t){return fetch(WORKER+"cxid/issue",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:t})});})
      .then(function(r){return r.json();}).then(function(j){if(!j||!j.ok) throw new Error((j&&j.message)||"No se pudo obtener tu ID");
        try{var u=me(); if(u){u.cxid=j.id; if(window.USERS&&USERS[u.id]) USERS[u.id].cxid=j.id;}}catch(e){} return j;});
  }
  window.cxGetUniqueId=getId;

  /* v44: foto de perfil → nube (reducida a 256px JPEG) para que la vea quien escanea el QR */
  function localPic(id){try{return localStorage.getItem("avatar_photo_"+id)||localStorage.getItem("pic_"+id)||"";}catch(e){return "";}}
  function shrink(src){return new Promise(function(res){if(!src||src.indexOf("data:image")!==0)return res(null);var i=new Image();i.onload=function(){try{var S=256,c=document.createElement("canvas"),k=Math.min(i.width,i.height),sx=(i.width-k)/2,sy=(i.height-k)/2;c.width=S;c.height=S;var x=c.getContext("2d");x.drawImage(i,sx,sy,k,k,0,0,S,S);var q=.82,d=c.toDataURL("image/jpeg",q);while(d.length>85000&&q>.3){q-=.12;d=c.toDataURL("image/jpeg",q);}res(d.length<=88000?d:null);}catch(e){res(null);}};i.onerror=function(){res(null);};i.src=src;});}
  function hash(s){var h=0;for(var i=0;i<s.length;i+=7)h=(h*31+s.charCodeAt(i))|0;return h+":"+s.length;}
  function syncPhoto(force){
    var u=me(); if(!u) return Promise.resolve(); var src=localPic(u.id), key="cx44_picsync_"+u.id, h=src?hash(src):"none";
    try{if(!force&&localStorage.getItem(key)===h)return Promise.resolve();}catch(e){}
    return (src?shrink(src):Promise.resolve(null)).then(function(p){if(src&&!p)return;
      return token().then(function(t){return fetch(WORKER+"cxid/photo",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:t,photo:p})});})
        .then(function(r){return r.json();}).then(function(j){if(j&&j.ok){try{localStorage.setItem(key,h);}catch(e){}}});
    }).catch(function(e){console.warn("cx photo",e);});
  }
  window.cxSyncProfilePhoto=syncPhoto;
  (function hook(){ if(typeof window.uploadPic==="function"&&!window.uploadPic.__cx44){var _u=window.uploadPic;window.uploadPic=function(){var r=_u.apply(this,arguments);setTimeout(function(){syncPhoto(true);},900);return r;};window.uploadPic.__cx44=true;}
    var n=0,t=setInterval(function(){n++;if(me()){clearInterval(t);setTimeout(syncPhoto,1500);}else if(n>60)clearInterval(t);},2000);})();

  function screen(){var e=$("sc-carreras");if(!e){e=document.createElement("div");e.id="sc-carreras";e.className="sc";document.body.appendChild(e);}try{setNewNav(!0);show("sc-carreras");}catch(x){}window.scrollTo(0,0);return e;}
  function back(){try{return typeof showCarreras==="function"?"showCarreras()":"history.back()";}catch(e){return "history.back()";}}

  window.cxShowMiID=function(){
    var u=me(),e=screen(); if(!u) return;
    e.innerHTML='<div class="v18-wrap"><div class="v18-head"><div><h2>🪪 Mi ID CognitExAc</h2><p>Generando tu identificador único…</p></div><button class="v18-back" onclick="'+back()+'">← Volver</button></div></div>';
    getId().then(function(j){
      var s=j.status||{}, ok=!!s.active, url=vURL(j.id), ini=String(u.name||u.id).split(/\s+/).map(function(w){return w[0]||"";}).slice(0,2).join("").toUpperCase();
      var pic=localPic(u.id); syncPhoto();
      var col=ok?"#059669":"#B91C1C", bg=ok?"linear-gradient(135deg,#065f46,#059669)":"linear-gradient(135deg,#7f1d1d,#b91c1c)";
      var h='<div class="v18-wrap"><div class="v18-head"><div><h2>🪪 Mi ID CognitExAc</h2><p>Tu identificador único y permanente, como una CURP académica.</p></div><button class="v18-back" onclick="'+back()+'">← Volver</button></div>';
      h+='<div style="max-width:420px;margin:0 auto;border-radius:20px;overflow:hidden;background:#0B1020;border:1px solid rgba(201,168,76,.5);box-shadow:0 14px 40px rgba(0,0,0,.45)">'+
        '<div style="display:flex;align-items:center;gap:10px;padding:14px 16px;background:#111827"><img src="img/cognitexac-logo.jpg" style="width:36px;height:36px;border-radius:9px"><div style="flex:1"><b style="color:#C9A84C;letter-spacing:.05em">COGNITEXAC</b><div style="font-size:.66rem;color:#94a3b8">Identificación académica verificable</div></div><img src="img/excelsior-academy-logo.jpg" style="width:36px;height:36px;border-radius:9px"></div>'+
        '<div style="background:'+bg+';color:#fff;text-align:center;padding:8px;font-weight:800;letter-spacing:.08em;font-size:.82rem">'+(ok?"✓ USUARIO ACTIVO":"✕ USUARIO NO ACTIVO")+'</div>'+
        '<div style="display:flex;gap:14px;padding:16px;align-items:center"><div style="width:74px;height:74px;border-radius:50%;flex:none;overflow:hidden;background:#C9A84C;color:#0B1020;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.5rem;border:3px solid '+col+'">'+(pic?'<img src="'+esc(pic)+'" style="width:100%;height:100%;object-fit:cover">':esc(ini))+'</div>'+
        '<div style="min-width:0"><div style="color:#fff;font-weight:800;font-size:1.1rem">'+esc(u.name||u.id)+'</div><div style="color:#94a3b8;font-size:.75rem">'+esc(u.escuela||"Excelsior Academy")+'</div>'+
        '<div style="color:'+(ok?"#6ee7b7":"#fca5a5")+';font-size:.75rem;margin-top:3px">'+(ok?"Suscripción vigente"+(s.until?" hasta "+dt(s.until):""):(s.reason==="vencida"?"Suscripción vencida":"Sin suscripción vigente"))+'</div></div></div>'+
        '<div style="text-align:center;padding:4px 16px 16px"><div style="background:#fff;display:inline-block;padding:8px;border-radius:12px"><img id="cx48qr" src="'+qrLocal(url,220)+'" width="200" height="200" alt="QR"></div>'+
        '<div id="cx48live" style="display:flex;align-items:center;justify-content:center;gap:8px;margin-top:10px;min-height:30px"><svg id="cx48ring" width="28" height="28" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="4"/><circle id="cx48arc" cx="18" cy="18" r="15" fill="none" stroke="#22C55E" stroke-width="4" stroke-linecap="round" stroke-dasharray="94.25" stroke-dashoffset="0" transform="rotate(-90 18 18)"/></svg><span id="cx48st" style="font-size:.74rem;font-weight:700;color:#94a3b8">Preparando código en vivo…</span></div>'+
        '<div style="font-family:ui-monospace,Menlo,monospace;color:#fff;letter-spacing:.12em;font-size:1.05rem;margin-top:10px">'+esc(j.id)+'</div><div style="color:#64748b;font-size:.68rem;margin-top:4px">Escanea para verificar en tiempo real · el código cambia solo para que una captura no sirva</div></div></div>';
      h+='<div class="v18-card" style="max-width:420px;margin:14px auto 0;display:flex;gap:6px;flex-wrap:wrap"><button id="cx43dl">🖼️ Descargar / compartir</button><button class="sec" id="cx43cp">🔗 Copiar enlace</button><button class="sec" id="cx43id">📋 Copiar ID</button></div>';
      h+='<div class="v18-card" style="max-width:420px;margin:10px auto 0;font-size:.74rem;color:var(--text2)"><b style="color:var(--text)">🔐 Verificación de cuenta por QR</b><br>La verificación por QR está <b>siempre activa</b>. El código de pantalla es <b>en vivo</b>: se renueva cada 45 segundos, así que una captura deja de servir en un minuto. La imagen que descargas lleva el QR fijo y al escanearla se indica que <b>no es en vivo</b>. Al escanearlo se muestra en <b style="color:#10B981">verde</b> si tu suscripción está vigente o en <b style="color:#EF4444">rojo</b> si no lo está, junto con tu <b>foto de perfil</b> y la <b>fecha y hora de la última vez que este QR fue verificado</b>. Solo se muestra tu foto, nombre, institución y estado; nunca tu usuario, correo ni contraseña.'+(pic?'':'<br><span style="color:#F59E0B">Aún no tienes foto de perfil: súbela en tu Perfil para que aparezca al verificarte.</span>')+'</div>';
      e.innerHTML=h+"</div>";
      liveStart(url);
      function cp(t,m){try{navigator.clipboard.writeText(t);N(m);}catch(x){prompt("Copia:",t);}}
      $("cx43cp").onclick=function(){cp(url,"🔗 Enlace copiado");};
      $("cx43id").onclick=function(){cp(j.id,"📋 ID copiado");};
      $("cx43dl").onclick=function(){cardImage(u,j,url,ok,s,pic,ini);};
    }).catch(function(er){e.querySelector("p").textContent="❌ "+er.message+". Revisa tu conexión e intenta de nuevo.";});
  };

  function img(src){return new Promise(function(r){if(!src)return r(null);var i=new Image();i.crossOrigin="anonymous";i.onload=function(){r(i);};i.onerror=function(){r(null);};i.src=src;});}
  function cardImage(u,j,url,ok,s,pic,ini){
    var W=1012,H=638,cv=document.createElement("canvas");cv.width=W;cv.height=H;var x=cv.getContext("2d");
    x.fillStyle="#0B1020";x.fillRect(0,0,W,H);x.strokeStyle="#C9A84C";x.lineWidth=4;x.strokeRect(14,14,W-28,H-28);
    x.fillStyle="#111827";x.fillRect(16,16,W-32,96);
    x.fillStyle=ok?"#059669":"#B91C1C";x.fillRect(16,112,W-32,44);
    x.fillStyle="#fff";x.font="800 24px sans-serif";x.textAlign="center";x.fillText(ok?"✓ USUARIO ACTIVO":"✕ USUARIO NO ACTIVO",W/2,142);x.textAlign="left";
    Promise.all([img("img/cognitexac-logo.jpg"),img("img/excelsior-academy-logo.jpg"),img(qr(url,300)),img(pic&&pic.indexOf("data:")===0?pic:"")]).then(function(r){
      if(r[0])x.drawImage(r[0],36,30,68,68); if(r[1])x.drawImage(r[1],W-104,30,68,68);
      x.fillStyle="#C9A84C";x.font="800 30px Georgia, serif";x.fillText("COGNITEXAC",120,62);x.fillStyle="#94a3b8";x.font="17px sans-serif";x.fillText("Identificación académica verificable",120,90);
      x.save();x.beginPath();x.arc(120,280,74,0,Math.PI*2);x.closePath();x.fillStyle="#C9A84C";x.fill();x.clip();
      if(r[3])x.drawImage(r[3],46,206,148,148);else{x.fillStyle="#0B1020";x.font="800 54px sans-serif";x.textAlign="center";x.fillText(ini,120,298);x.textAlign="left";}x.restore();
      x.fillStyle="#fff";x.font="800 36px sans-serif";x.fillText(String(u.name||u.id).slice(0,26),220,250);
      x.fillStyle="#94a3b8";x.font="20px sans-serif";x.fillText(String(u.escuela||"Excelsior Academy").slice(0,40),220,284);
      x.fillStyle=ok?"#6ee7b7":"#fca5a5";x.fillText(ok?"Suscripción vigente"+(s.until?" hasta "+dt(s.until):""):"Sin suscripción vigente",220,318);
      x.fillStyle="#64748b";x.font="16px sans-serif";x.fillText("ID CognitExAc",46,430);
      x.fillStyle="#fff";x.font="700 38px monospace";x.fillText(j.id,46,476);
      x.fillStyle="#64748b";x.font="15px sans-serif";x.fillText("El estado se confirma al escanear el QR. Emitida "+dt(Date.now())+".",46,H-50);
      if(r[2]){x.fillStyle="#fff";x.fillRect(W-300,H-330,264,264);x.drawImage(r[2],W-288,H-318,240,240);x.fillStyle="#94a3b8";x.font="15px sans-serif";x.fillText("Escanea para verificar",W-246,H-44);}
      cv.toBlob(function(b){var f;try{f=new File([b],"ID-"+j.id+".png",{type:"image/png"});}catch(e){}
        if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:"Mi ID CognitExAc",text:"Verifica mi ID CognitExAc: "+url}).catch(function(){});return;}
        var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="ID-"+j.id+".png";document.body.appendChild(a);a.click();a.remove();},"image/png");
    });
  }

  /* Menú */
  try{var ms=window._cogMenuSections||window.gMenuSections;if(ms&&ms.forEach)ms.forEach(function(s){if(s.label==="Rumbo Académico"&&!s.items.some(function(i){return i.fn==="cxShowMiID()";}))s.items.unshift({ico:"🪪",name:"Mi ID CognitExAc",desc:"Tu credencial única con QR: verde si estás activo, rojo si no",fn:"cxShowMiID()"});});}catch(e){}

  /* Admin: al poner Premium, pedir vigencia (fecha de vencimiento) */
  if(typeof window.setUserPlan==="function"){
    var _sp=window.setUserPlan;
    window.setUserPlan=function(id,plan){
      var r=_sp.apply(this,arguments);
      try{if(window.USERS&&USERS[id]){
        if(plan==="premium"){var v=prompt("Vigencia de la suscripción de "+(USERS[id].name||id)+"\nFecha de vencimiento (AAAA-MM-DD). Déjalo vacío para sin vencimiento:","");
          var t=v&&/^\d{4}-\d{2}-\d{2}$/.test(v.trim())?new Date(v.trim()+"T23:59:59").getTime():null;
          window.DB&&DB.ref("cog_users/"+id+"/premiumUntil").set(t).then(function(){USERS[id].premiumUntil=t;N(t?"📅 Vigente hasta "+v:"♾️ Sin vencimiento");}).catch(function(er){N("❌ "+er.message,"#EF4444");});
        }else if(window.DB) DB.ref("cog_users/"+id+"/premiumUntil").set(null).catch(function(){});
      }}catch(e){}
      return r;
    };
  }

  /* ---------- 2) Protección de la plataforma (disuasión + rastreo) ---------- */
  var css=document.createElement("style");
  css.textContent='body.cx-prot{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}body.cx-prot input,body.cx-prot textarea,body.cx-prot [contenteditable="true"]{-webkit-user-select:text;user-select:text}'+
    '#cxWm{position:fixed;inset:0;pointer-events:none;z-index:2147483646;opacity:.06;background-repeat:repeat}'+
    'body.cx-hide>*:not(#cxShield){filter:blur(18px)}#cxShield{position:fixed;inset:0;z-index:2147483647;display:none;align-items:center;justify-content:center;background:rgba(11,16,32,.92);color:#C9A84C;font:700 1rem system-ui;text-align:center;padding:20px}body.cx-hide #cxShield{display:flex}'+
    '@media print{body *{display:none!important}body:after{content:"Contenido protegido · CognitExAc";display:block;padding:40px;font:700 20px sans-serif}}';
  document.head.appendChild(css);
  var shield=document.createElement("div");shield.id="cxShield";shield.textContent="🔒 Contenido protegido de CognitExAc";
  function wm(){
    var u=me(); var old=$("cxWm"); if(!u){if(old)old.remove();return;}
    var label=(u.name||u.id)+" · "+(u.cxid||u.id)+" · "+new Date().toLocaleDateString("es-MX");
    var c=document.createElement("canvas");c.width=360;c.height=200;var x=c.getContext("2d");x.translate(180,100);x.rotate(-0.4);x.fillStyle="#888";x.font="600 15px sans-serif";x.textAlign="center";x.fillText(label,0,0);
    if(!old){old=document.createElement("div");old.id="cxWm";document.body.appendChild(old);}
    if(old.dataset.l!==label){old.style.backgroundImage="url("+c.toDataURL()+")";old.dataset.l=label;}
  }
  function hide(on){document.body.classList.toggle("cx-hide",!!on);}
  function init(){
    document.body.classList.add("cx-prot"); document.body.appendChild(shield);
    document.addEventListener("contextmenu",function(e){var t=e.target;if(!t.closest||!t.closest("input,textarea,[contenteditable=true]"))e.preventDefault();});
    ["copy","cut","dragstart"].forEach(function(ev){document.addEventListener(ev,function(e){var t=e.target;if(t&&t.closest&&t.closest("input,textarea,[contenteditable=true]"))return;e.preventDefault();});});
    document.addEventListener("keydown",function(e){var k=(e.key||"").toLowerCase();
      if(k==="printscreen"){hide(true);try{navigator.clipboard.writeText("");}catch(x){}setTimeout(function(){hide(false);},1500);}
      if(e.key==="F12"||((e.ctrlKey||e.metaKey)&&(k==="u"||k==="s"||k==="p"))||((e.ctrlKey||e.metaKey)&&e.shiftKey&&(k==="i"||k==="j"||k==="c"))){e.preventDefault();}
    });
    document.addEventListener("visibilitychange",function(){hide(document.hidden);});

    wm(); setInterval(wm,4000);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
