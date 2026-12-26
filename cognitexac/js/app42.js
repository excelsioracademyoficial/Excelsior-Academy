/* ===== CognitExAc v48 · Control de acceso (entradas y salidas escolares) =====
   · Viene APAGADO. Lo enciende el administrador de cada escuela cuando ya publicó el aviso
     de privacidad y tiene los consentimientos firmados.
   · Solo registra: alumno, escuela, entrada/salida, hora del servidor y quién lo registró.
     No guarda ubicación, fotos del momento ni datos del dispositivo.
   · Todo pasa por el Worker (/cxid/acceso…): el navegador no puede leer ni escribir los registros.
   · Archivo NUEVO: no modifica ninguna pantalla existente. Para quitarlo: borrar su <script> en index.html. */
(function(){
  "use strict";
  if(window.__cxV48acc) return; window.__cxV48acc=true;
  function $(i){return document.getElementById(i);}
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function N(m,c){try{window.notify?notify(m,c||"#10B981"):alert(m);}catch(e){}}
  function me(){return window.CU||null;}
  function U(){try{return window.USERS||{};}catch(e){return {};}}
  var WORKER=(window.AI_WORKER_URL||"https://cognitexac.excelsioracademyoficial.workers.dev/").replace(/\/?$/,"/");
  var TZ="America/Mexico_City", AVISO="../aviso-de-privacidad.html";
  function token(){try{var u=firebase.auth().currentUser;return u?u.getIdToken():Promise.reject(new Error("Sesión no verificada"));}catch(e){return Promise.reject(e);}}
  function api(ruta,datos){
    return token().then(function(t){var b=datos||{};b.idToken=t;return fetch(WORKER+"cxid/acceso"+ruta,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});})
      .then(function(r){return r.json().catch(function(){return {ok:false,message:"Respuesta no válida"};});});
  }
  function hora(t){try{return new Date(Number(t)).toLocaleTimeString("es-MX",{timeZone:TZ,hour:"2-digit",minute:"2-digit"});}catch(e){return "";}}
  function diaTxt(d){try{return new Date(d+"T12:00:00").toLocaleDateString("es-MX",{weekday:"short",day:"2-digit",month:"short",year:"numeric"});}catch(e){return d;}}
  function hoyMX(){try{return new Intl.DateTimeFormat("en-CA",{timeZone:TZ,year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());}catch(e){return new Date().toISOString().slice(0,10);}}
  function nombre(u){var x=U()[u];return (x&&x.name)||u;}
  function grupoDe(u){var x=U()[u]||{};return ((x.grado||"")+(x.grupo?" "+x.grupo:"")).trim();}

  /* ---------- estilos (solo de esta pantalla) ---------- */
  var css=document.createElement("style");
  css.textContent=
    ".cxa-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}.cxa-tabs button{border:1px solid var(--border,rgba(255,255,255,.12));background:transparent;color:var(--text2,#94a3b8);border-radius:999px;padding:8px 14px;font:700 .8rem system-ui;cursor:pointer}"+
    ".cxa-tabs button.on{background:linear-gradient(135deg,#8B6914,#C9A84C);color:#0B0F1A;border-color:transparent}"+
    ".cxa-box{background:var(--card,rgba(255,255,255,.045));border:1px solid var(--border,rgba(255,255,255,.1));border-radius:16px;padding:14px;margin:0 0 12px}"+
    ".cxa-box h3{margin:0 0 8px;font-size:.95rem;color:var(--text,#E8ECF4)}.cxa-box p{font-size:.8rem;color:var(--text2,#94a3b8);line-height:1.5;margin:0 0 8px}"+
    ".cxa-btn{border:0;border-radius:12px;padding:10px 14px;font:800 .82rem system-ui;cursor:pointer;background:linear-gradient(135deg,#8B6914,#C9A84C);color:#0B0F1A;margin:4px 6px 4px 0}"+
    ".cxa-btn.sec{background:rgba(255,255,255,.08);color:var(--text,#E8ECF4);border:1px solid var(--border,rgba(255,255,255,.14))}.cxa-btn.rojo{background:#B91C1C;color:#fff}.cxa-btn:disabled{opacity:.5;cursor:default}"+
    ".cxa-in{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid var(--border,rgba(255,255,255,.14));background:var(--inp,rgba(255,255,255,.055));color:var(--text,#E8ECF4);font:600 .9rem system-ui;margin:4px 0}"+
    ".cxa-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}"+
    ".cxa-cam{position:relative;max-width:420px;margin:0 auto 10px;border-radius:18px;overflow:hidden;background:#000;aspect-ratio:1;border:2px solid rgba(201,168,76,.5)}.cxa-cam video{width:100%;height:100%;object-fit:cover;display:block}"+
    ".cxa-cam .mira{position:absolute;inset:16%;border:3px solid rgba(245,230,178,.85);border-radius:18px;box-shadow:0 0 0 999px rgba(0,0,0,.35);pointer-events:none}.cxa-cam .off{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#94a3b8;font:700 .85rem system-ui;text-align:center;padding:20px}"+
    ".cxa-res{max-width:420px;margin:0 auto 12px;border-radius:18px;padding:14px;text-align:center;border:2px solid}.cxa-res.ok{border-color:#22C55E;background:rgba(34,197,94,.12)}.cxa-res.no{border-color:#EF4444;background:rgba(239,68,68,.14)}.cxa-res.av{border-color:#F59E0B;background:rgba(245,158,11,.12)}"+
    ".cxa-res img,.cxa-res .ini{width:112px;height:112px;border-radius:20px;object-fit:cover;margin:0 auto 8px;display:flex;align-items:center;justify-content:center;background:#C9A84C;color:#0B0F1A;font:900 2.2rem system-ui}"+
    ".cxa-res b.n{display:block;font-size:1.15rem;color:var(--text,#fff)}.cxa-res .g{font-size:.8rem;color:var(--text2,#94a3b8)}.cxa-res .t{font-size:1.9rem;font-weight:900;letter-spacing:.04em;margin:8px 0 2px}.cxa-res.ok .t{color:#4ADE80}.cxa-res.no .t{color:#F87171;font-size:1.15rem}.cxa-res.av .t{color:#FBBF24;font-size:1.15rem}"+
    ".cxa-t{width:100%;border-collapse:collapse;font-size:.8rem}.cxa-t th,.cxa-t td{padding:7px 6px;border-bottom:1px solid var(--border,rgba(255,255,255,.08));text-align:left;color:var(--text,#E8ECF4)}.cxa-t th{font-size:.68rem;letter-spacing:.08em;text-transform:uppercase;color:var(--text2,#94a3b8)}"+
    ".cxa-pill{display:inline-block;border-radius:999px;padding:3px 9px;font-size:.7rem;font-weight:800}.cxa-pill.e{background:rgba(34,197,94,.18);color:#4ADE80}.cxa-pill.s{background:rgba(56,189,248,.18);color:#7DD3FC}.cxa-pill.f{background:rgba(239,68,68,.16);color:#FCA5A5}"+
    ".cxa-scroll{max-height:440px;overflow:auto}.cxa-kpi{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}.cxa-kpi div{background:rgba(255,255,255,.05);border-radius:12px;padding:10px 6px;text-align:center;font-size:.66rem;letter-spacing:.06em;text-transform:uppercase;color:var(--text2,#94a3b8)}.cxa-kpi b{display:block;font-size:1.4rem;color:#F5E6B2}"+
    "@media(max-width:520px){.cxa-kpi{grid-template-columns:repeat(2,1fr)}.cxa-row{grid-template-columns:1fr}}";
  document.head.appendChild(css);

  /* ---------- estado ---------- */
  var CFG=null, cfgDe="", tab="escanear", stream=null, loop=null, ultimo={c:"",t:0}, ocupado=false, listaCache=null;

  function pantalla(){var e=$("sc-acceso");if(!e){e=document.createElement("div");e.id="sc-acceso";e.className="sc";document.body.appendChild(e);}try{setNewNav(!0);show("sc-acceso");}catch(x){}window.scrollTo(0,0);return e;}
  function volver(){pararCamara();try{if(typeof showDash==="function")return showDash();}catch(e){}try{history.back();}catch(e){}}
  window.cxAccesoVolver=volver;
  function cabecera(t,s){return '<div class="v18-wrap"><div class="v18-head"><div><h2>'+t+'</h2><p>'+s+'</p></div><button class="v18-back" onclick="cxAccesoVolver()">← Volver</button></div><div id="cxaBody"></div></div>';}

  function cargarCfg(){
    var u=me(); if(!u||!u.escuela) return Promise.resolve(null);
    return api("/cfg").then(function(j){CFG=j&&j.ok?j:null;cfgDe=u.id;menu();return CFG;}).catch(function(){CFG=null;return null;});
  }

  /* ---------- menú: una sola opción, visible solo a quien le corresponde ----------
     Se agrega al cargar (igual que "Mi ID") para que el menú la conserve, y se oculta al abrirlo
     cuando la función está apagada o la cuenta no pertenece a una escuela. */
  var ITEM={ico:"🚪",name:"Entradas y salidas",desc:"Control de acceso con el QR del alumno",fn:"cxAccesoAbrir()"};
  try{var ms0=window._cogMenuSections||window.gMenuSections;if(ms0&&ms0.forEach)ms0.forEach(function(s){if(s.label==="Rumbo Académico"&&!s.items.some(function(i){return i.fn===ITEM.fn;}))s.items.push(ITEM);});}catch(e){}
  window.cxAccesoAbrir=function(){var u=me();if(u&&CFG&&cfgDe===u.id&&CFG.staff)return window.cxShowAcceso();return window.cxShowMisAccesos();};
  function aplica(){var u=me();return !!(u&&CFG&&cfgDe===u.id&&(CFG.staff||CFG.on));}
  function menu(){
    try{var v=aplica();document.querySelectorAll("#cogMenuPanel .cmp-item").forEach(function(el){if(String(el.getAttribute("onclick")||"").indexOf("cxAccesoAbrir")>=0)el.style.display=v?"":"none";});}catch(e){}
  }
  (function engancha(n){
    var o=window._openCogMenu;
    if(typeof o!=="function"||!o.__v91){ if((n||0)<60) setTimeout(function(){engancha((n||0)+1);},500); return; }
    if(o.__cx48) return;
    var w=function(){var r=o.apply(this,arguments);menu();setTimeout(menu,60);return r;};
    w.__v91=true; w.__cx48=true; window._openCogMenu=w;
  })();
  (function vigila(){
    var visto="";
    setInterval(function(){var u=me(),id=u?u.id:""; if(id===visto) return; visto=id; if(id&&id!==cfgDe) CFG=null; menu(); if(id&&!CFG) setTimeout(cargarCfg,2500);},2000);
  })();
  /* Botón dentro del panel "Mi escuela" del administrador */
  new MutationObserver(function(){
    var o=$("cx41o"),u=me(); if(!o||!u||u.role!=="schooladmin"||$("cx48accBtn")) return;
    var h=o.querySelector("h2"); if(!h) return;
    var b=document.createElement("button"); b.id="cx48accBtn"; b.textContent="🚪 Control de acceso"; b.style.margin="8px 6px 0 0";
    b.onclick=function(){try{o.remove();}catch(e){} window.cxShowAcceso();};
    h.parentNode.insertBefore(b,h.nextSibling);
  }).observe(document.body,{childList:true,subtree:false});

  /* Enlace al aviso de privacidad al pie de la tarjeta de inicio de sesión (solo agrega una línea; no toca campos ni botones) */
  (function avisoLogin(n){
    var card=document.querySelector("#sc-login .lg9-card");
    if(!card){ if((n||0)<20) setTimeout(function(){avisoLogin((n||0)+1);},500); return; }
    if($("cx48Aviso")) return;
    var d=document.createElement("div"); d.id="cx48Aviso"; d.style.cssText="text-align:center;font-size:.68rem;margin-top:10px";
    d.innerHTML='<a href="'+AVISO+'" target="_blank" rel="noopener" style="color:var(--text2,#94a3b8);text-decoration:underline;text-underline-offset:3px">Aviso de privacidad</a>';
    card.appendChild(d);
  })();

  /* ================= PERSONAL ================= */
  window.cxShowAcceso=function(){
    var u=me(); if(!u) return N("Inicia sesión","#EF4444");
    var e=pantalla();
    e.innerHTML=cabecera("🚪 Control de acceso","Entradas y salidas con el QR en vivo del alumno · "+esc(u.escuela||""));
    $("cxaBody").innerHTML='<div class="cxa-box"><p>Cargando…</p></div>';
    cargarCfg().then(function(c){
      if(!$("cxaBody")) return;
      if(!c) return $("cxaBody").innerHTML='<div class="cxa-box"><h3>No disponible por ahora</h3><p>No se pudo consultar el servidor. Revisa tu conexión. Si acabas de actualizar la plataforma, confirma que el Worker nuevo ya está publicado en Cloudflare.</p></div>';
      if(!c.staff) return $("cxaBody").innerHTML='<div class="cxa-box"><h3>Sin permiso</h3><p>Solo el administrador de la escuela y las cuentas que él autorice pueden registrar entradas y salidas.</p></div>';
      if(!c.on) return apagado(c);
      dibuja();
    });
  };
  function apagado(c){
    var h='<div class="cxa-box"><h3>🔒 Esta función está apagada en tu escuela</h3><p>Registra con el QR del alumno a qué hora entra y a qué hora sale. Se guarda lo mínimo (alumno, escuela, entrada o salida, hora y quién lo registró) y se borra sola a los 12 meses.</p>';
    if(c.admin) h+='<p><b>Antes de encenderla</b> la escuela debe tener publicado el <a href="'+AVISO+'" target="_blank" rel="noopener" style="color:#C9A84C">aviso de privacidad</a> y el consentimiento firmado por la madre, el padre o el tutor de cada alumno que se vaya a registrar.</p>'+
      '<label style="display:flex;gap:8px;align-items:flex-start;font-size:.8rem;color:var(--text,#E8ECF4);margin:8px 0"><input type="checkbox" id="cxaOk1" style="margin-top:3px"> <span>Confirmo que el aviso de privacidad está publicado y que la escuela tiene los consentimientos firmados.</span></label>'+
      '<button class="cxa-btn" id="cxaOn">Encender control de acceso</button>';
    else h+='<p>Pide al administrador de tu escuela que la encienda.</p>';
    $("cxaBody").innerHTML=h+'</div>';
    if($("cxaOn")) $("cxaOn").onclick=function(){
      if(!$("cxaOk1").checked) return N("Marca la casilla de confirmación","#F59E0B");
      var b=this;b.disabled=true;
      api("/cfg",{on:true}).then(function(j){if(j&&j.ok){N("✅ Control de acceso encendido");cargarCfg().then(function(){tab="consent";dibuja();});}else{N("❌ "+((j&&j.message)||"No se pudo"),"#EF4444");b.disabled=false;}}).catch(function(){N("❌ Sin conexión","#EF4444");b.disabled=false;});
    };
  }
  function dibuja(){
    pararCamara();
    var tabs=[["escanear","📷 Escanear"],["hoy","📋 Hoy"],["consulta","🔎 Consultar y descargar"]];
    if(CFG&&CFG.admin){tabs.push(["consent","✍️ Consentimientos"]);tabs.push(["ajustes","⚙️ Ajustes"]);}
    var h='<div class="cxa-tabs">'+tabs.map(function(t){return '<button data-t="'+t[0]+'"'+(tab===t[0]?' class="on"':'')+'>'+t[1]+'</button>';}).join("")+'</div><div id="cxaTab"></div>';
    $("cxaBody").innerHTML=h;
    $("cxaBody").querySelectorAll("[data-t]").forEach(function(b){b.onclick=function(){tab=b.getAttribute("data-t");dibuja();};});
    ({escanear:tEscanear,hoy:tHoy,consulta:tConsulta,consent:tConsent,ajustes:tAjustes}[tab]||tEscanear)();
  }

  /* ---------- Escanear ---------- */
  function tEscanear(){
    $("cxaTab").innerHTML='<div id="cxaRes"></div>'+
      '<div class="cxa-cam"><video id="cxaVid" playsinline muted></video><div class="mira"></div><div class="off" id="cxaOff">Toca «Iniciar cámara» y apunta al QR que el alumno muestra en su pantalla (Mi ID CognitExAc).</div></div>'+
      '<div style="text-align:center"><button class="cxa-btn" id="cxaCam">📷 Iniciar cámara</button></div>'+
      '<div class="cxa-box" style="margin-top:12px"><h3>Sin cámara: escribir el ID</h3><p>Escribe el ID que aparece debajo del QR (CX-…). Queda marcado como captura manual.</p>'+
      '<input class="cxa-in" id="cxaId" placeholder="CX-AB2612-XXXXXX-X" autocomplete="off" autocapitalize="characters"><div><button class="cxa-btn sec" id="cxaM">Registrar (automático)</button><button class="cxa-btn sec" id="cxaME">Entrada</button><button class="cxa-btn sec" id="cxaMS">Salida</button></div></div>';
    $("cxaCam").onclick=function(){stream?pararCamara():iniciarCamara();};
    function manual(tipo){var v=($("cxaId").value||"").trim().toUpperCase(); if(!v) return N("Escribe el ID","#F59E0B"); registrar({id:v,manual:true,tipo:tipo||undefined});}
    $("cxaM").onclick=function(){manual();}; $("cxaME").onclick=function(){manual("E");}; $("cxaMS").onclick=function(){manual("S");};
  }
  function bip(ok){
    try{ if(localStorage.getItem("cx_sound")==="off") return;
      var C=window.AudioContext||window.webkitAudioContext; if(!C) return; var c=bip.c||(bip.c=new C()); if(c.state==="suspended")c.resume();
      var o=c.createOscillator(),g=c.createGain(); o.type="sine"; o.frequency.value=ok?880:220; g.gain.value=.12; o.connect(g); g.connect(c.destination);
      o.start(); g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+(ok?.18:.4)); o.stop(c.currentTime+(ok?.2:.42));
    }catch(e){}
  }
  function resultado(j){
    var box=$("cxaRes"); if(!box) return;
    if(!j||!j.ok){
      bip(false);
      box.innerHTML='<div class="cxa-res no"><div class="t">✕ No se registró</div><div class="g" style="color:#FECACA;font-size:.9rem">'+esc((j&&j.message)||"Código no válido")+'</div></div>';
      return;
    }
    var ini=String(j.name||"?").split(/\s+/).map(function(w){return w[0]||"";}).slice(0,2).join("").toUpperCase();
    var foto=j.photo&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(j.photo)?'<img src="'+esc(j.photo)+'" alt="">':'<div class="ini">'+esc(ini)+'</div>';
    var quien='<b class="n">'+esc(j.name)+'</b><div class="g">'+esc([j.grade,j.grupo].filter(Boolean).join(" · ")||"")+'</div>';
    if(j.dup){
      bip(false);
      box.innerHTML='<div class="cxa-res av">'+foto+quien+'<div class="t">Ya registrado hace un momento</div><div class="g">'+(j.tipo==="S"?"SALIDA":"ENTRADA")+' a las '+esc(hora(j.ts))+' · no se duplicó</div></div>';
      return;
    }
    bip(true); listaCache=null;
    box.innerHTML='<div class="cxa-res ok">'+foto+quien+'<div class="t">'+(j.tipo==="S"?"SALIDA":"ENTRADA")+' '+esc(hora(j.ts))+'</div>'+(j.manual?'<div class="g">Captura manual</div>':'')+
      '<div style="margin-top:8px"><button class="cxa-btn sec" id="cxaFix">Cambiar a '+(j.tipo==="S"?"ENTRADA":"SALIDA")+'</button><button class="cxa-btn sec" id="cxaDel">Borrar registro</button></div></div>';
    $("cxaFix").onclick=function(){api("/fix",{alumno:j.alumno,dia:j.dia,ts:String(j.ts),tipo:j.tipo==="S"?"E":"S"}).then(function(r){if(r&&r.ok){j.tipo=r.tipo;j.dup=false;resultado(j);}else N("❌ No se pudo corregir","#EF4444");});};
    $("cxaDel").onclick=function(){if(!confirm("¿Borrar este registro?"))return;api("/fix",{alumno:j.alumno,dia:j.dia,ts:String(j.ts),borrar:true}).then(function(r){if(r&&r.ok){listaCache=null;box.innerHTML='<div class="cxa-res av"><div class="t">Registro borrado</div></div>';}else N("❌ No se pudo borrar","#EF4444");});};
  }
  function registrar(datos){
    if(ocupado) return; ocupado=true;
    api("",datos).then(resultado).catch(function(){resultado({ok:false,message:"Sin conexión. No se guardó."});}).then(function(){ocupado=false;});
  }
  function leido(texto){
    var ahora=Date.now(); texto=String(texto||"");
    if(!texto||(texto===ultimo.c&&ahora-ultimo.t<6000)||ahora-ultimo.t<1500) return;
    ultimo={c:texto,t:ahora};
    if(!/CX-[A-Z]{2}\d{4}-/i.test(texto)) return resultado({ok:false,message:"Ese QR no es un ID CognitExAc."});
    registrar({code:texto});
  }
  function cargarLector(){
    return new Promise(function(res){
      if("BarcodeDetector" in window){try{var d=new BarcodeDetector({formats:["qr_code"]});return res(function(v){return d.detect(v).then(function(r){return r&&r[0]?r[0].rawValue:"";});});}catch(e){}}
      function conJsQR(){var cv=document.createElement("canvas"),cx=cv.getContext("2d",{willReadFrequently:true});
        res(function(v){var w=v.videoWidth,h=v.videoHeight; if(!w||!h) return Promise.resolve("");var k=Math.min(1,640/Math.max(w,h));cv.width=Math.round(w*k);cv.height=Math.round(h*k);cx.drawImage(v,0,0,cv.width,cv.height);
          var im=cx.getImageData(0,0,cv.width,cv.height),r=window.jsQR(im.data,cv.width,cv.height,{inversionAttempts:"dontInvert"});return Promise.resolve(r?r.data:"");});}
      if(typeof window.jsQR==="function") return conJsQR();
      var s=document.createElement("script"); s.src="js/vendor-jsqr.js?v=48"; s.onload=function(){typeof window.jsQR==="function"?conJsQR():res(null);}; s.onerror=function(){res(null);}; document.head.appendChild(s);
    });
  }
  window.cxAccesoLector=cargarLector; window.cxAccesoEstado=function(){return {cfg:CFG,de:cfgDe};}; /* para pruebas */
  function iniciarCamara(){
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia) return N("Este navegador no permite usar la cámara. Escribe el ID.","#F59E0B");
    navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false}).then(function(st){
      var v=$("cxaVid"); if(!v){st.getTracks().forEach(function(t){t.stop();});return;}
      stream=st; v.srcObject=st; v.play().catch(function(){}); if($("cxaOff"))$("cxaOff").style.display="none"; if($("cxaCam"))$("cxaCam").textContent="⏹ Detener cámara";
      cargarLector().then(function(leer){
        if(!leer){pararCamara();return N("No se pudo cargar el lector de QR. Escribe el ID.","#F59E0B");}
        var enCurso=false;
        loop=setInterval(function(){
          var vv=$("cxaVid"); if(!vv||vv.offsetParent===null||document.hidden) return pararCamara();   /* salió de la pantalla: se apaga la cámara */
          if(enCurso||ocupado||vv.readyState<2) return; enCurso=true;
          leer(vv).then(function(t){if(t)leido(t);}).catch(function(){}).then(function(){enCurso=false;});
        },250);
      });
    }).catch(function(){N("No se pudo abrir la cámara. Da permiso en el navegador o escribe el ID.","#F59E0B");});
  }
  function pararCamara(){
    if(loop){clearInterval(loop);loop=null;}
    if(stream){try{stream.getTracks().forEach(function(t){t.stop();});}catch(e){}stream=null;}
    var v=$("cxaVid"); if(v){try{v.srcObject=null;}catch(e){}} if($("cxaOff"))$("cxaOff").style.display=""; if($("cxaCam"))$("cxaCam").textContent="📷 Iniciar cámara";
  }

  /* ---------- datos ---------- */
  function eventos(regDia,u){var r=(regDia&&regDia[u])||{};return Object.keys(r).sort().map(function(k){return {ts:Number(k),t:r[k].t,by:r[k].by,m:r[k].m};});}
  function grupos(us){var g={};us.forEach(function(u){var x=grupoDe(u); if(x) g[x]=1;});return Object.keys(g).sort();}

  /* ---------- Hoy ---------- */
  function tHoy(){
    $("cxaTab").innerHTML='<div class="cxa-box"><p>Cargando…</p></div>';
    api("/lista",{}).then(function(j){
      if(!$("cxaTab")||tab!=="hoy") return;
      if(!j||!j.ok) return $("cxaTab").innerHTML='<div class="cxa-box"><p>'+esc((j&&j.message)||"No se pudo consultar")+'</p></div>';
      var reg=(j.dias||{})[j.hoy]||{}, con=Object.keys(j.consent||{}).filter(function(u){return j.consent[u]&&j.consent[u].ok;});
      var todos={}; con.forEach(function(u){todos[u]=1;}); Object.keys(reg).forEach(function(u){todos[u]=1;});
      var us=Object.keys(todos).sort(function(a,b){return nombre(a).localeCompare(nombre(b),"es");}), gs=grupos(us);
      function pinta(){
        var f=$("cxaG")?$("cxaG").value:"", dentro=0,fuera=0,falta=0;
        var filas=us.filter(function(u){return !f||grupoDe(u)===f;}).map(function(u){
          var ev=eventos(reg,u), ent=ev.filter(function(x){return x.t==="E";})[0], ult=ev[ev.length-1], st;
          if(!ev.length){falta++;st='<span class="cxa-pill f">Falta</span>';}
          else if(ult.t==="E"){dentro++;st='<span class="cxa-pill e">Dentro</span>';}
          else{fuera++;st='<span class="cxa-pill s">Ya salió</span>';}
          var sal=ev.filter(function(x){return x.t==="S";}).pop();
          return '<tr><td>'+esc(nombre(u))+'</td><td>'+esc(grupoDe(u))+'</td><td>'+(ent?esc(hora(ent.ts)):"—")+'</td><td>'+(sal?esc(hora(sal.ts)):"—")+'</td><td>'+st+'</td></tr>';
        });
        $("cxaHoy").innerHTML='<div class="cxa-kpi"><div><b>'+filas.length+'</b>Con consentimiento</div><div><b>'+dentro+'</b>Dentro</div><div><b>'+fuera+'</b>Ya salieron</div><div><b>'+falta+'</b>Faltan</div></div>'+
          '<div class="cxa-scroll"><table class="cxa-t"><tr><th>Alumno</th><th>Grupo</th><th>Entrada</th><th>Salida</th><th>Estado</th></tr>'+(filas.join("")||'<tr><td colspan="5">Aún no hay alumnos con consentimiento registrado.</td></tr>')+'</table></div>';
      }
      $("cxaTab").innerHTML='<div class="cxa-box"><h3>'+esc(diaTxt(j.hoy))+'</h3><select class="cxa-in" id="cxaG" style="max-width:240px"><option value="">Todos los grupos</option>'+gs.map(function(g){return '<option>'+esc(g)+'</option>';}).join("")+'</select><div id="cxaHoy"></div><button class="cxa-btn sec" id="cxaRf">↻ Actualizar</button></div>';
      $("cxaG").onchange=pinta; $("cxaRf").onclick=tHoy; pinta();
    }).catch(function(){if($("cxaTab"))$("cxaTab").innerHTML='<div class="cxa-box"><p>Sin conexión.</p></div>';});
  }

  /* ---------- Consultar y descargar ---------- */
  function filasDe(j,fa){
    var out=[]; Object.keys(j.dias||{}).sort().forEach(function(d){Object.keys(j.dias[d]).forEach(function(u){
      if(fa&&nombre(u).toLowerCase().indexOf(fa)<0&&u.toLowerCase().indexOf(fa)<0) return;
      eventos(j.dias[d],u).forEach(function(e){out.push({d:d,u:u,n:nombre(u),g:grupoDe(u),t:e.t==="S"?"Salida":"Entrada",h:hora(e.ts),by:nombre(e.by||""),m:e.m?"Manual":"QR en vivo"});});
    });});
    return out.sort(function(a,b){return a.d===b.d?a.n.localeCompare(b.n,"es"):(a.d<b.d?-1:1);});
  }
  function csv(rows){
    function c(v){v=String(v==null?"":v); if(/^[=+\-@]/.test(v)) v="'"+v; return '"'+v.replace(/"/g,'""')+'"';}   /* evita fórmulas al abrir en Excel */
    var t="\uFEFF"+["Fecha","Alumno","Usuario","Grupo","Tipo","Hora","Registró","Medio"].map(c).join(",")+"\r\n"+rows.map(function(r){return [r.d,r.n,r.u,r.g,r.t,r.h,r.by,r.m].map(c).join(",");}).join("\r\n");
    return new Blob([t],{type:"text/csv;charset=utf-8"});
  }
  window.cxAccesoCSV=csv; /* para pruebas */
  function tConsulta(){
    var h=hoyMX();
    $("cxaTab").innerHTML='<div class="cxa-box"><h3>Consultar por fechas</h3><div class="cxa-row"><label style="font-size:.72rem;color:var(--text2)">Desde<input type="date" class="cxa-in" id="cxaD1" value="'+h+'"></label><label style="font-size:.72rem;color:var(--text2)">Hasta<input type="date" class="cxa-in" id="cxaD2" value="'+h+'"></label></div>'+
      '<input class="cxa-in" id="cxaFa" placeholder="Filtrar por alumno (opcional)"><button class="cxa-btn" id="cxaBus">Consultar</button><button class="cxa-btn sec" id="cxaCsv" disabled>⬇️ Descargar Excel / CSV</button><p style="margin-top:6px">Máximo 62 días por consulta.</p><div id="cxaOut"></div></div>';
    var filas=[];
    $("cxaBus").onclick=function(){
      var d1=$("cxaD1").value,d2=$("cxaD2").value; if(!d1||!d2||d2<d1) return N("Revisa las fechas","#F59E0B");
      $("cxaOut").innerHTML="<p>Consultando…</p>";
      api("/lista",{desde:d1,hasta:d2}).then(function(j){
        if(!$("cxaOut")) return;
        if(!j||!j.ok) return $("cxaOut").innerHTML="<p>"+esc((j&&j.message)||"No se pudo consultar")+"</p>";
        filas=filasDe(j,($("cxaFa").value||"").trim().toLowerCase()); $("cxaCsv").disabled=!filas.length;
        $("cxaOut").innerHTML='<p><b>'+filas.length+'</b> registros.</p><div class="cxa-scroll"><table class="cxa-t"><tr><th>Fecha</th><th>Alumno</th><th>Grupo</th><th>Tipo</th><th>Hora</th><th>Registró</th></tr>'+
          filas.map(function(r){return '<tr><td>'+esc(r.d)+'</td><td>'+esc(r.n)+'</td><td>'+esc(r.g)+'</td><td><span class="cxa-pill '+(r.t==="Salida"?"s":"e")+'">'+r.t+'</span></td><td>'+esc(r.h)+'</td><td>'+esc(r.by)+'</td></tr>';}).join("")+'</table></div>';
      }).catch(function(){if($("cxaOut"))$("cxaOut").innerHTML="<p>Sin conexión.</p>";});
    };
    $("cxaCsv").onclick=function(){
      if(!filas.length) return; var a=document.createElement("a"); a.href=URL.createObjectURL(csv(filas)); a.download="entradas-salidas_"+$("cxaD1").value+"_a_"+$("cxaD2").value+".csv";
      document.body.appendChild(a); a.click(); setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1500);
    };
  }

  /* ---------- Consentimientos (solo administrador) ---------- */
  function alumnosEscuela(){var u=me(),us=U();return Object.keys(us).filter(function(k){var x=us[k];return x&&x.escuela===u.escuela&&x.role!=="schooladmin"&&x.isAdmin!==true;}).sort(function(a,b){return nombre(a).localeCompare(nombre(b),"es");});}
  function tConsent(){
    $("cxaTab").innerHTML='<div class="cxa-box"><p>Cargando…</p></div>';
    api("/consent",{}).then(function(j){
      if(!$("cxaTab")||tab!=="consent") return;
      if(!j||!j.ok) return $("cxaTab").innerHTML='<div class="cxa-box"><p>'+esc((j&&j.message)||"No se pudo consultar")+'</p></div>';
      var con=j.consent||{}, al=alumnosEscuela();
      $("cxaTab").innerHTML='<div class="cxa-box"><h3>Consentimiento por alumno</h3><p>Marca solo a los alumnos cuya madre, padre o tutor <b>ya firmó</b> el consentimiento (aviso versión '+esc(j.aviso||"")+'). Sin la marca, el escaneo se rechaza y no se guarda nada. Si la familia lo retira, desmárcalo: el alumno deja de registrarse y sigue usando la plataforma con normalidad. <a href="'+AVISO+'" target="_blank" rel="noopener" style="color:#C9A84C">Ver aviso de privacidad</a></p>'+
        '<input class="cxa-in" id="cxaCf" placeholder="Buscar alumno o grupo"><div class="cxa-scroll" id="cxaCl"></div></div>';
      function pinta(){
        var f=($("cxaCf").value||"").trim().toLowerCase();
        var filas=al.filter(function(u){return !f||(nombre(u)+" "+u+" "+grupoDe(u)).toLowerCase().indexOf(f)>=0;}).map(function(u){var c=con[u]&&con[u].ok;
          return '<tr><td><label style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="checkbox" data-u="'+esc(u)+'"'+(c?" checked":"")+'> '+esc(nombre(u))+'</label></td><td>'+esc(grupoDe(u))+'</td><td>'+(c?'<span class="cxa-pill e">Firmado</span>':'<span class="cxa-pill f">Sin consentimiento</span>')+'</td></tr>';});
        $("cxaCl").innerHTML='<table class="cxa-t"><tr><th>Alumno</th><th>Grupo</th><th>Estado</th></tr>'+(filas.join("")||'<tr><td colspan="3">No hay alumnos.</td></tr>')+'</table>';
        $("cxaCl").querySelectorAll("input[data-u]").forEach(function(ch){ch.onchange=function(){
          var u=ch.getAttribute("data-u"),v=ch.checked; ch.disabled=true;
          api("/consent",{alumno:u,ok:v}).then(function(r){ if(r&&r.ok){ if(v) con[u]={ok:true}; else delete con[u]; listaCache=null; } else { N("❌ "+((r&&r.message)||"No se guardó"),"#EF4444"); } pinta(); }).catch(function(){N("❌ Sin conexión","#EF4444");pinta();});
        };});
      }
      $("cxaCf").oninput=pinta; pinta();
    }).catch(function(){if($("cxaTab"))$("cxaTab").innerHTML='<div class="cxa-box"><p>Sin conexión.</p></div>';});
  }

  /* ---------- Ajustes (solo administrador): personal autorizado y apagar ---------- */
  function tAjustes(){
    $("cxaTab").innerHTML='<div class="cxa-box"><p>Cargando…</p></div>';
    api("/staff",{}).then(function(j){
      if(!$("cxaTab")||tab!=="ajustes") return;
      var st=(j&&j.staff)||{};
      function lista(){return Object.keys(st).filter(function(k){return st[k];}).map(function(k){return '<tr><td>'+esc(nombre(k))+'</td><td>'+esc(k)+'</td><td><button class="cxa-btn sec" data-q="'+esc(k)+'" style="padding:5px 10px;margin:0">Quitar</button></td></tr>';}).join("")||'<tr><td colspan="3">Solo tú (administrador) puedes escanear por ahora.</td></tr>';}
      function pinta(){
        $("cxaTab").innerHTML='<div class="cxa-box"><h3>Personal que puede escanear</h3><p>Además de ti, autoriza las cuentas de tu escuela (docentes o portería) que registrarán entradas y salidas. Escribe el <b>usuario</b> de la cuenta.</p>'+
          '<div class="cxa-row"><input class="cxa-in" id="cxaSu" placeholder="usuario de la cuenta" autocomplete="off"><button class="cxa-btn" id="cxaSa" style="margin:4px 0">Autorizar</button></div><table class="cxa-t"><tr><th>Nombre</th><th>Usuario</th><th></th></tr>'+lista()+'</table></div>'+
          '<div class="cxa-box"><h3>Apagar el control de acceso</h3><p>Al apagarlo nadie puede registrar entradas ni salidas. Los registros ya guardados se conservan hasta cumplir 12 meses y luego se borran solos.</p><button class="cxa-btn rojo" id="cxaOff2">Apagar en mi escuela</button></div>';
        function cambia(c,ok){api("/staff",{cuenta:c,ok:ok}).then(function(r){if(r&&r.ok){st=r.staff||{};pinta();N(ok?"✅ Cuenta autorizada":"Autorización retirada");}else N("❌ "+((r&&r.message)||"No se pudo"),"#EF4444");}).catch(function(){N("❌ Sin conexión","#EF4444");});}
        $("cxaSa").onclick=function(){var c=(window.cxNormUser?cxNormUser($("cxaSu").value):($("cxaSu").value||"").trim().toLowerCase()); if(!c) return N("Escribe el usuario","#F59E0B"); cambia(c,true);};
        $("cxaTab").querySelectorAll("[data-q]").forEach(function(b){b.onclick=function(){cambia(b.getAttribute("data-q"),false);};});
        $("cxaOff2").onclick=function(){if(!confirm("¿Apagar el control de acceso en tu escuela?"))return;api("/cfg",{on:false}).then(function(r){if(r&&r.ok){N("Control de acceso apagado");window.cxShowAcceso();}else N("❌ No se pudo","#EF4444");});};
      }
      pinta();
    }).catch(function(){if($("cxaTab"))$("cxaTab").innerHTML='<div class="cxa-box"><p>Sin conexión.</p></div>';});
  }

  /* ================= ALUMNO / FAMILIA ================= */
  window.cxShowMisAccesos=function(){
    var u=me(); if(!u) return N("Inicia sesión","#EF4444");
    var e=pantalla();
    e.innerHTML=cabecera("🕘 Mis entradas y salidas","Lo que tu escuela ha registrado con tu QR en los últimos 31 días");
    $("cxaBody").innerHTML='<div class="cxa-box"><p>Cargando…</p></div>';
    api("/mio",{dias:31}).then(function(j){
      if(!$("cxaBody")) return;
      if(!j||!j.ok) return $("cxaBody").innerHTML='<div class="cxa-box"><p>'+esc((j&&j.message)||"No disponible por ahora")+'</p></div>';
      var ds=Object.keys(j.dias||{}).sort().reverse();
      var filas=ds.map(function(d){var r=j.dias[d],ks=Object.keys(r).sort();
        return '<tr><td>'+esc(diaTxt(d))+'</td><td>'+ks.map(function(k){return '<span class="cxa-pill '+(r[k].t==="S"?"s":"e")+'">'+(r[k].t==="S"?"Salida":"Entrada")+" "+esc(hora(k))+'</span>';}).join(" ")+'</td></tr>';}).join("");
      $("cxaBody").innerHTML='<div class="cxa-box"><p>'+(j.consent?"Tu familia dio su consentimiento para este registro.":"Tu escuela no tiene registrado un consentimiento para ti, así que tus entradas y salidas <b>no se registran</b>.")+' Solo se guarda la fecha, la hora y si fue entrada o salida. <a href="'+AVISO+'" target="_blank" rel="noopener" style="color:#C9A84C">Aviso de privacidad</a></p>'+
        '<table class="cxa-t"><tr><th>Día</th><th>Registros</th></tr>'+(filas||'<tr><td colspan="2">Sin registros en este periodo.</td></tr>')+'</table></div>';
    }).catch(function(){if($("cxaBody"))$("cxaBody").innerHTML='<div class="cxa-box"><p>Sin conexión.</p></div>';});
  };
})();
