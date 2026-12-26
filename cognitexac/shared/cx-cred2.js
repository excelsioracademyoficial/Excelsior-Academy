/* =====================================================================
   CX-CRED2 (v48) — Credencial LPI firmada por el SERVIDOR
   Reemplaza la firma antigua "EAX" que se calculaba en el navegador con una
   clave visible. Ahora:
     · emitir  → Worker /eax/sign   (necesita sesión; los datos salen de la nube)
     · validar → Worker /eax/verify (cualquiera puede validar; nadie puede fabricar)
   Lo usan el sitio web (raíz) y la plataforma (/cognitexac/). No cambia ids,
   pantallas ni botones: solo sustituye quién firma y quién valida.
   Para deshacer: quitar la línea <script … cx-cred2.js> de los dos index.html
   y volver a subir los index.html anteriores.
   ===================================================================== */
(function(){
  "use strict";
  if(window.__cxCred2) return; window.__cxCred2=true;
  var EAX=window.EAX; if(!EAX) return;
  var W=String(window.AI_WORKER_URL||"https://cognitexac.excelsioracademyoficial.workers.dev/").replace(/\/?$/,"/");
  var HORA=3600000, firmadas={}, vistas={};
  function $(i){return document.getElementById(i);}
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function aviso(m,c){try{if(typeof window.notify==="function")window.notify(m,c||"#10B981");}catch(e){}}
  function limpio(code){code=String(code||"").trim();var m=code.match(/verificar=([^&\s]+)/);if(m){try{code=decodeURIComponent(m[1]);}catch(e){code=m[1];}}return code;}
  function token(){try{var u=window.firebase&&firebase.auth&&firebase.auth().currentUser;return u?u.getIdToken():Promise.reject(new Error("sin sesión"));}catch(e){return Promise.reject(e);}}

  var MSG={
    antigua:"Esta credencial es del sistema anterior y ya no se da por válida. Pide al alumno que abra «Credencial Verificable» en CognitExAc: se genera la nueva en unos segundos.",
    firma:"Firma inválida: la credencial fue alterada o no fue emitida por Excelsior Academy.",
    formato:"Formato de código inválido.",
    red:"No se pudo consultar el servidor. Revisa tu conexión e intenta de nuevo.",
    espera:"Verificando con el servidor… inténtalo de nuevo en un momento."
  };

  /* ---------- VALIDAR ---------- */
  function verificar(code){
    code=limpio(code);
    if(!code||code.split(".").length!==2) return Promise.resolve({ok:false,reason:MSG.formato});
    return fetch(W+"eax/verify?code="+encodeURIComponent(code),{cache:"no-store"}).then(function(r){return r.json();}).then(function(j){
      var res;
      if(j&&j.ok&&j.body) res={ok:true,body:j.body};
      else if(j&&j.expired&&j.body) res={ok:false,expired:true,body:j.body,reason:"Credencial vencida el "+new Date(j.body.ex).toLocaleDateString("es-MX")+"."};
      else if(j&&j.legacy) res={ok:false,legacy:true,reason:MSG.antigua};
      else res={ok:false,reason:(j&&j.reason==="formato")?MSG.formato:MSG.firma};
      vistas[code]={r:res,at:Date.now()}; return res;
    }).catch(function(){return {ok:false,reason:MSG.red};});
  }
  EAX.verifyCredentialAsync=verificar;
  /* La versión inmediata solo devuelve lo que el servidor ya contestó. */
  EAX.verifyCredential=function(code){var v=vistas[limpio(code)];return v&&Date.now()-v.at<5*60000?v.r:{ok:false,reason:MSG.espera};};

  /* ---------- EMITIR ---------- */
  function firmar(id){
    var tier={lbl:""};try{var U=window.USERS&&window.USERS[id];tier=EAX.lpiTier((U&&U.pts)||0);}catch(e){}
    return token().then(function(t){
      return fetch(W+"eax/sign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:t,u:id,rk:tier.lbl,ex:Date.now()+31536e6,ty:"LPI"})});
    }).then(function(r){return r.json();}).then(function(j){
      if(!j||!j.ok||!j.code) throw new Error((j&&j.message)||"No se pudo firmar");
      var S=String(j.sig).toUpperCase();
      var cred={body:j.body,payload:j.payload,sig:j.sig,folio:"EA-"+S.slice(0,4)+"-"+S.slice(4,8)+"-"+String(j.body.em).slice(-4),code:j.code,url:EAX.SITE+"/#verificar="+j.code};
      firmadas[id]={cred:cred,at:Date.now()}; return cred;
    });
  }
  EAX.buildCredentialAsync=firmar;
  /* La versión inmediata entrega la credencial ya firmada por el servidor (o nada). Nunca firma en el navegador. */
  EAX.buildCredential=function(d){var f=d&&firmadas[d.id];return f&&Date.now()-f.at<HORA?f.cred:null;};

  function miId(){try{return (window.CU&&window.CU.id)||"";}catch(e){return "";}}
  function envolver(nombre,despues){
    var o=window[nombre]; if(typeof o!=="function"||o.__cred2) return;
    var w=function(i){
      var self=this,args=arguments,id=i||miId(); if(!id) return o.apply(self,args);
      var f=firmadas[id]; if(f&&Date.now()-f.at<HORA){var r=o.apply(self,args);if(despues)despues();return r;}
      aviso("✍️ Firmando la credencial en el servidor…","#C9A84C");
      firmar(id).then(function(){o.apply(self,args);if(despues)despues();})
        .catch(function(e){aviso("❌ No se pudo firmar la credencial: "+((e&&e.message)||"sin conexión")+". Intenta de nuevo.","#EF4444");});
    };
    w.__cred2=true; window[nombre]=w;
  }
  function textoNuevo(){
    try{var sc=$("sc-credencial");if(!sc)return;var ps=sc.querySelectorAll("p.x11-sub");var p=ps[ps.length-1];
      if(p) p.textContent="La firma digital la pone el servidor de CognitExAc y solo él puede validarla: si alguien cambia una letra o intenta fabricar una credencial, la verificación falla.";}catch(e){}
  }
  envolver("showCredencial",textoNuevo);
  envolver("x11PrintCred");

  /* Padres: vincular con el código de la credencial (se valida primero en el servidor) */
  (function(){
    var o=window.v18LinkCred; if(typeof o!=="function"||o.__cred2) return;
    var w=function(){
      var self=this,args=arguments,inp=$("v18CredIn"),code=inp?(inp.value||"").trim():"";
      if(!code) return o.apply(self,args);
      aviso("🔎 Validando la credencial…","#C9A84C");
      verificar(code).then(function(res){vistas[code]={r:res,at:Date.now()};vistas[limpio(code)]={r:res,at:Date.now()};o.apply(self,args);});
    };
    w.__cred2=true; window.v18LinkCred=w;
  })();

  /* Sitio web: verificador público de la sección "Verificar credencial" */
  if($("x11-res")&&$("x11-code")){
    window.x11Verify=function(){
      var box=$("x11-res"),code=($("x11-code").value||"").trim();
      box.classList.add("on");
      if(!code){box.innerHTML='<div class="x11-bad">Escribe o pega un código de verificación.</div>';return;}
      box.innerHTML='<div class="x11-ok" style="opacity:.75">Verificando con el servidor de CognitExAc…</div>';
      verificar(code).then(function(r){
        if(!r.ok){
          box.innerHTML='<div class="x11-bad">'+(r.legacy?"⚠️ Credencial del sistema anterior.":"❌ Credencial no válida.")+'<br><span style="font-weight:500;opacity:.85">'+esc(r.reason)+'</span></div>';
          return;
        }
        var b=r.body,t=EAX.lpiTier(b.lpi);
        box.innerHTML='<div class="x11-ok">'
          +'<div style="font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:#34D399;font-weight:900">✔ Credencial auténtica y vigente · firmada por el servidor</div>'
          +'<div class="nm" style="margin-top:8px">'+esc(b.n)+'</div>'
          +'<div style="color:rgba(255,255,255,.6);font-size:.78rem">'+esc(b.lv||"Alumno")+' · '+esc(b.sc)+'</div>'
          +'<div class="dt">'
          +'<div><span>Índice LPI</span><b>'+esc(Number(b.lpi)||0)+'</b></div>'
          +'<div><span>Nivel</span><b>'+t.ico+' '+t.lbl+'</b></div>'
          +'<div><span>Emitida</span><b>'+new Date(b.em).toLocaleDateString("es-MX")+'</b></div>'
          +'<div><span>Vigente hasta</span><b>'+(b.ex?new Date(b.ex).toLocaleDateString("es-MX"):"Sin vencimiento")+'</b></div>'
          +'</div></div>';
      });
    };
  }
})();
