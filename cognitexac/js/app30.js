/* ===== v42 FASE 2: Temarios por escuela + Carreras y Planes + Orientación vocacional ===== */
(function(){
  if(window.__cxV42f2) return; window.__cxV42f2=true;
  function $(i){return document.getElementById(i);}
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function N(m,c){try{window.notify?notify(m,c||"#10B981"):alert(m);}catch(e){}}
  function db(){return window.DB||(window.firebase&&firebase.apps&&firebase.apps.length?firebase.database():null);}
  function me(){return window.CU||null;}
  function lvl(u){return String((u&&(u.nivel||u.level))||"").trim();}
  function isSchoolAdmin(u){return !!(u&&u.role==="schooladmin"&&u.escuela);}
  function isSuper(u){return !!(u&&u.isAdmin===true&&u.role!=="schooladmin");}
  function norm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();}
  function rd(p){var d=db();if(!d)return Promise.reject(new Error("Sin conexión"));return d.ref(p).once("value").then(function(s){return s.val();});}
  function wr(p,v){var d=db();if(!d)return Promise.reject(new Error("Sin conexión"));return d.ref(p).set(v);}
  function keyOk(s){return !!s&&!/[.#$\[\]\/]/.test(s);}
  function easyLevel(u){return /kinder|preescolar|primaria/i.test(lvl(u));}
  window.cxIsEasyLevel=easyLevel;
  function parseJSON(t){if(!t)return null;try{var a=t.indexOf("{"),b=t.lastIndexOf("}");return JSON.parse(t.slice(a,b+1));}catch(e){return null;}}
  function ai(system,prompt,max){return new Promise(function(res){try{callWorkerIA(system,prompt,function(t){res(t||null);},max||1400);}catch(e){res(null);}});}
  window.cxAI=ai; window.cxParseJSON=parseJSON;

  /* ---------- modal genérico (reusa estilos cx41) ---------- */
  function modal(html,id){
    id=id||"cx42o"; var old=$(id); if(old) old.remove();
    var o=document.createElement("div"); o.id=id; o.className="cx41o";
    o.innerHTML='<div class="cx41m">'+html+'<div style="text-align:right;margin-top:12px"><button class="sec" data-x>Cerrar</button></div></div>';
    o.addEventListener("click",function(ev){if(ev.target===o||ev.target.hasAttribute("data-x"))o.remove();});
    document.body.appendChild(o); return o;
  }
  window.cxModal=modal;

  /* ================= LADO ESCUELA: 📚 Temarios ================= */
  new MutationObserver(function(){
    var o=$("cx41o"), u=me(); if(!o||!u||!isSchoolAdmin(u)||$("cx42temBtn")) return;
    var h=o.querySelector("h2"); if(!h) return;
    var b=document.createElement("button"); b.id="cx42temBtn"; b.textContent="📚 Temarios"; b.style.margin="8px 6px 0 0";
    b.onclick=function(){abrirTemarios(u.escuela);};
    h.parentNode.insertBefore(b,h.nextSibling);
  }).observe(document.body,{childList:true,subtree:false});

  function abrirTemarios(escuela){
    if(!keyOk(escuela)) return N("Escuela inválida","#EF4444");
    var o=modal('<h2 style="margin:0">📚 Temarios · '+esc(escuela)+'</h2>'+
      '<h3>➕ Nuevo plan de estudio</h3><input id="cx42pn" placeholder="Nombre del plan (ej. Secundaria 2° grado 2026)">'+
      '<div class="cx41r"><select id="cx42pl">'+["Kinder","Primaria","Secundaria","Preparatoria","Universidad"].map(function(n){return "<option>"+n+"</option>";}).join("")+'</select><input id="cx42pc" placeholder="Carrera (solo si aplica)"></div>'+
      '<button id="cx42pc1">Crear plan</button><h3>📂 Planes</h3><div id="cx42pls">Cargando…</div>',"cx42t");
    $("cx42pc1").onclick=function(){
      var n=$("cx42pn").value.trim(); if(!n) return N("Escribe el nombre del plan","#F59E0B");
      var id=db().ref("study_plans/"+escuela).push().key;
      wr("study_plans/"+escuela+"/"+id,{nombre:n.slice(0,120),nivel:$("cx42pl").value,carrera:$("cx42pc").value.trim().slice(0,120),creado:Date.now(),materias:{}})
        .then(function(){N("✅ Plan creado");$("cx42pn").value="";listar();}).catch(function(e){N("❌ "+e.message,"#EF4444");});
    };
    function listar(){
      rd("study_plans/"+escuela).then(function(pl){
        pl=pl||{}; var ks=Object.keys(pl);
        $("cx42pls").innerHTML=ks.length?ks.map(function(k){var p=pl[k],nm=Object.keys(p.materias||{}).length;
          return '<div style="background:#1e293b;border-radius:12px;padding:10px;margin:6px 0"><b>'+esc(p.nombre)+'</b><div style="font-size:12px;opacity:.8">'+esc(p.nivel)+(p.carrera?" · "+esc(p.carrera):"")+" · "+nm+' materias</div>'+
          '<button data-ed="'+k+'" style="margin-top:6px">✏️ Editar materias y temas</button> <button class="sec" data-as="'+k+'">👥 Asignar alumnos</button> <button class="sec" data-del="'+k+'">🗑️</button></div>';}).join(""):"Aún no hay planes.";
        $("cx42pls").querySelectorAll("[data-ed]").forEach(function(b){b.onclick=function(){editarPlan(escuela,b.getAttribute("data-ed"));};});
        $("cx42pls").querySelectorAll("[data-as]").forEach(function(b){b.onclick=function(){asignar(escuela,b.getAttribute("data-as"),pl[b.getAttribute("data-as")]);};});
        $("cx42pls").querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){if(confirm("¿Borrar este plan completo?"))db().ref("study_plans/"+escuela+"/"+b.getAttribute("data-del")).remove().then(listar);};});
      }).catch(function(e){$("cx42pls").textContent="⚠️ "+e.message;});
    }
    listar();
  }
  window.cxAbrirTemarios=abrirTemarios;

  function editarPlan(escuela,pid){
    var base="study_plans/"+escuela+"/"+pid;
    rd(base).then(function(p){
      if(!p) return;
      modal('<h2 style="margin:0">✏️ '+esc(p.nombre)+'</h2><div style="font-size:12px;opacity:.8">'+esc(p.nivel)+(p.carrera?" · "+esc(p.carrera):"")+'</div>'+
        '<h3>➕ Materia</h3><div class="cx41r"><input id="cx42mn" placeholder="Nombre de la materia"><button id="cx42ma">Agregar</button></div>'+
        '<details style="margin:8px 0"><summary style="cursor:pointer">📋 Pegar temario completo (de PDF/Word)</summary><div style="font-size:12px;opacity:.8">Una materia por línea: <b>Materia: tema 1; tema 2; tema 3</b></div><textarea id="cx42bulk" rows="6" placeholder="Matemáticas: Fracciones; Ecuaciones lineales; Área y perímetro"></textarea><button id="cx42bk">Cargar</button></details>'+
        '<div id="cx42ms"></div>',"cx42e");
      function pintar(){
        var ms=p.materias||{};
        $("cx42ms").innerHTML=Object.keys(ms).map(function(mk){var m=ms[mk],t=m.temas||[];
          return '<div style="background:#1e293b;border-radius:12px;padding:10px;margin:8px 0"><b>📘 '+esc(m.nombre)+'</b> <button class="sec" data-dm="'+mk+'">🗑️</button><ol style="margin:6px 0 6px 18px;padding:0;font-size:13px">'+
          t.map(function(x,i){return '<li>'+esc(x)+' <a href="#" data-dt="'+mk+'|'+i+'" style="color:#F87171">✕</a></li>';}).join("")+'</ol>'+
          '<div class="cx41r"><input id="cx42t_'+mk+'" placeholder="Nuevo tema"><button data-at="'+mk+'">+ Tema</button></div></div>';}).join("")||"Agrega la primera materia.";
        $("cx42ms").querySelectorAll("[data-at]").forEach(function(b){b.onclick=function(){var mk=b.getAttribute("data-at"),v=$("cx42t_"+mk).value.trim();if(!v)return;
          var t=(p.materias[mk].temas||[]).concat([v.slice(0,160)]);wr(base+"/materias/"+mk+"/temas",t).then(function(){p.materias[mk].temas=t;pintar();$("cx42t_"+mk)&&$("cx42t_"+mk).focus();});};});
        $("cx42ms").querySelectorAll("[data-dt]").forEach(function(a){a.onclick=function(ev){ev.preventDefault();var s=a.getAttribute("data-dt").split("|"),mk=s[0],i=+s[1];
          var t=(p.materias[mk].temas||[]).slice();t.splice(i,1);wr(base+"/materias/"+mk+"/temas",t).then(function(){p.materias[mk].temas=t;pintar();});};});
        $("cx42ms").querySelectorAll("[data-dm]").forEach(function(b){b.onclick=function(){var mk=b.getAttribute("data-dm");if(!confirm("¿Borrar la materia?"))return;
          db().ref(base+"/materias/"+mk).remove().then(function(){delete p.materias[mk];pintar();});};});
      }
      p.materias=p.materias||{}; pintar();
      $("cx42ma").onclick=function(){var n=$("cx42mn").value.trim();if(!n)return;var mk=db().ref(base+"/materias").push().key;
        wr(base+"/materias/"+mk,{nombre:n.slice(0,120),temas:[]}).then(function(){p.materias[mk]={nombre:n,temas:[]};$("cx42mn").value="";pintar();});};
      $("cx42bk").onclick=function(){
        var upd={},cnt=0;
        $("cx42bulk").value.split(/\n/).forEach(function(l){var i=l.indexOf(":");if(i<1)return;var n=l.slice(0,i).trim(),t=l.slice(i+1).split(/;|\|/).map(function(x){return x.trim().slice(0,160);}).filter(Boolean);
          if(!n)return;var mk=db().ref(base+"/materias").push().key;upd[mk]={nombre:n.slice(0,120),temas:t};cnt++;});
        if(!cnt) return N("Formato: Materia: tema; tema","#F59E0B");
        db().ref(base+"/materias").update(upd).then(function(){Object.assign(p.materias,upd);pintar();N("✅ "+cnt+" materias cargadas");$("cx42bulk").value="";});
      };
    });
  }

  function asignar(escuela,pid,plan){
    var U=window.USERS||{};
    var al=Object.keys(U).filter(function(k){var x=U[k];return x&&x.escuela===escuela&&x.role!=="schooladmin"&&norm(x.nivel||x.level)===norm(plan.nivel);}).sort();
    rd("study_assign/"+escuela).then(function(as){
      as=as||{};
      modal('<h2 style="margin:0">👥 Asignar: '+esc(plan.nombre)+'</h2><div style="font-size:12px;opacity:.8">Solo necesitas asignar si tu escuela tiene más de un plan para '+esc(plan.nivel)+'. Si no, los alumnos lo ven automáticamente.</div>'+
        '<div style="max-height:320px;overflow:auto;margin-top:8px">'+(al.map(function(k){var x=U[k];return '<label style="display:flex;gap:8px;padding:4px 0"><input type="checkbox" value="'+esc(k)+'"'+(as[k]===pid?" checked":"")+'> '+esc(x.name||k)+' <span style="opacity:.6">'+esc((x.grado||"")+(x.grupo?" "+x.grupo:""))+(x.carrera?" · "+esc(x.carrera):"")+'</span></label>';}).join("")||"No hay alumnos de este nivel.")+'</div><button id="cx42asg">Guardar asignación</button>',"cx42a");
      $("cx42asg").onclick=function(){var upd={};document.querySelectorAll("#cx42a input[type=checkbox]").forEach(function(c){if(c.checked)upd[c.value]=pid;else if(as[c.value]===pid)upd[c.value]=null;});
        db().ref("study_assign/"+escuela).update(upd).then(function(){N("✅ Asignación guardada");$("cx42a").remove();}).catch(function(e){N("❌ "+e.message,"#EF4444");});};
    });
  }

  /* ================= LADO ALUMNO ================= */
  function screen(){
    var e=$("sc-carreras"); if(!e){e=document.createElement("div");e.id="sc-carreras";e.className="sc";document.body.appendChild(e);}
    try{setNewNav(!0);}catch(x){} try{show("sc-carreras");}catch(x){e.classList.add("act");} window.scrollTo(0,0); return e;
  }
  function head(t,sub,back){return '<div class="v18-wrap"><div class="v18-head"><div style="min-width:0"><h2>'+t+'</h2><p>'+(sub||"")+'</p></div><button class="v18-back" onclick="'+(back||"x11Back&&x11Back()")+'">← Volver</button></div>';}
  function card(inner,extra){return '<div class="v18-card" style="'+(extra||"")+'">'+inner+'</div>';}
  function isSecOrMore(u){return /secundaria|prepa|bachiller|universidad|licenciatura/i.test(lvl(u));}

  function resolvePlan(u){
    if(!u||!u.escuela) return Promise.resolve(null);
    return Promise.all([rd("study_plans/"+u.escuela),rd("study_assign/"+u.escuela+"/"+u.id).catch(function(){return null;})]).then(function(r){
      var pl=r[0]||{},asg=r[1];
      if(asg&&pl[asg]) return {id:asg,plan:pl[asg]};
      var c=Object.keys(pl).filter(function(k){return norm(pl[k].nivel)===norm(lvl(u));});
      if(u.carrera){var cc=c.filter(function(k){return norm(pl[k].carrera)===norm(u.carrera);});if(cc.length)c=cc;}
      else{var sc=c.filter(function(k){return !pl[k].carrera;});if(sc.length)c=sc;}
      if(c.length===1) return {id:c[0],plan:pl[c[0]]};
      if(c.length>1) return {multi:true};
      return null;
    });
  }

  window.showCarreras=function(){
    var u=me(), e=screen();
    var h=head("🎓 Carreras y Planes de Estudio","Tu temario oficial, repaso con IA y orientación vocacional.");
    h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px">'+
      '<button class="v18-card" style="cursor:pointer;text-align:left" onclick="cxShowTemario()"><div style="font-size:1.6rem">📘</div><b>Mi temario</b><div style="font-size:.72rem;color:var(--text2)">Materias y temas de tu plan</div></button>'+
      '<button class="v18-card" style="cursor:pointer;text-align:left" onclick="cxShowVocacional()"><div style="font-size:1.6rem">🧭</div><b>Orientación vocacional</b><div style="font-size:.72rem;color:var(--text2)">'+(isSecOrMore(u)?"Descubre tus carreras ideales":"Disponible desde secundaria")+'</div></button>'+
      '<button class="v18-card" style="cursor:pointer;text-align:left" onclick="cxShowCredenciales&&cxShowCredenciales()"><div style="font-size:1.6rem">🏅</div><b>Mis credenciales</b><div style="font-size:.72rem;color:var(--text2)">Verificables y descargables</div></button>'+
      '<button class="v18-card" style="cursor:pointer;text-align:left" onclick="cxShowUniversidades()"><div style="font-size:1.6rem">🏛️</div><b>Universidades aliadas</b><div style="font-size:.72rem;color:var(--text2)">Carreras que ofrecen</div></button></div>';
    e.innerHTML=h+'</div>';
  };

  window.cxShowTemario=function(){
    var u=me(), e=screen(); e.innerHTML=head("📘 Mi temario","Cargando tu plan…","showCarreras()")+"</div>";
    if(!u) return;
    Promise.all([resolvePlan(u),rd("study_progress/"+u.id).catch(function(){return null;})]).then(function(r){
      var rp=r[0],prog=r[1]||{};
      if(!rp){e.innerHTML=head("📘 Mi temario","","showCarreras()")+card("Tu escuela aún no ha cargado un temario para <b>"+esc(lvl(u)||"tu nivel")+"</b>"+(u.carrera?" / "+esc(u.carrera):"")+". Pídele a tu administrador que lo agregue en 🏫 Mi escuela → 📚 Temarios.")+"</div>";return;}
      if(rp.multi){e.innerHTML=head("📘 Mi temario","","showCarreras()")+card("Tu escuela tiene varios planes para tu nivel. Tu administrador debe asignarte uno.")+"</div>";return;}
      var p=rp.plan,ms=p.materias||{},pp=prog[rp.id]||{};
      var h=head("📘 "+esc(p.nombre),esc(p.nivel)+(p.carrera?" · "+esc(p.carrera):""),"showCarreras()");
      Object.keys(ms).forEach(function(mk){var m=ms[mk],t=m.temas||[],done=t.filter(function(_,i){return pp[mk]&&pp[mk][i];}).length,pc=t.length?Math.round(done/t.length*100):0;
        h+=card('<div style="display:flex;justify-content:space-between;align-items:center"><b>📘 '+esc(m.nombre)+'</b><span style="font-size:.75rem;color:var(--gold)">'+done+'/'+t.length+'</span></div>'+
          '<div style="height:6px;background:rgba(255,255,255,.08);border-radius:9px;margin:6px 0 8px"><div style="height:6px;width:'+pc+'%;background:linear-gradient(90deg,#10B981,#C9A84C);border-radius:9px"></div></div>'+
          t.map(function(x,i){var ok=pp[mk]&&pp[mk][i];return '<button onclick="cxRepasar(\''+rp.id+'\',\''+mk+'\','+i+')" style="display:flex;width:100%;gap:8px;align-items:center;text-align:left;background:transparent;border:1px solid var(--border);border-radius:10px;padding:9px;margin:4px 0;color:var(--text);cursor:pointer"><span>'+(ok?"✅":"⭕")+'</span><span style="flex:1">'+esc(x)+'</span><span style="font-size:.7rem;color:var(--text2)">'+(ok?"Repasar otra vez":"Repasar")+' →</span></button>';}).join(""));});
      if(!Object.keys(ms).length) h+=card("Este plan todavía no tiene materias.");
      e.innerHTML=h+"</div>";
      window._cx42plan={id:rp.id,plan:p,prog:pp};
    });
  };

  window.cxRepasar=function(pid,mk,i){
    var u=me(),ctx=window._cx42plan; if(!ctx||!u) return;
    var m=ctx.plan.materias[mk],tema=(m.temas||[])[i],easy=easyLevel(u);
    var e=screen(); e.innerHTML=head("🔁 "+esc(tema),esc(m.nombre)+" · generando tu repaso con ExcelencIA…","cxShowTemario()")+card('<div style="text-align:center;padding:20px">⏳ Preparando explicación y preguntas…</div>')+"</div>";
    var sys="Eres ExcelencIA, tutora de Excelsior Academy (México). Responde SOLO con JSON válido, sin texto extra.";
    var pr='Alumno de nivel "'+lvl(u)+'"'+(u.grado?" grado "+u.grado:"")+'. Materia: "'+m.nombre+'". Tema: "'+tema+'". Genera un repaso corto con este JSON exacto:\n{"facil":"explicación breve y muy sencilla (máx 90 palabras) con analogía cotidiana mexicana","fondo":"explicación más completa y detallada (máx 180 palabras)","preguntas":[{"q":"pregunta","opts":["a","b","c","d"],"ans":0,"why":"por qué es correcta en 1 frase"}]}\nIncluye entre 3 y 5 preguntas de opción múltiple adecuadas al nivel; "ans" es el índice de la correcta.';
    ai(sys,pr,1600).then(function(t){
      var j=parseJSON(t);
      if(!j||!j.preguntas||!j.preguntas.length){e.innerHTML=head("🔁 "+esc(tema),"","cxShowTemario()")+card("⚠️ ExcelencIA no respondió bien. <button onclick=\"cxRepasar('"+pid+"','"+mk+"',"+i+")\">Intentar de nuevo</button>")+"</div>";return;}
      var qs=j.preguntas.slice(0,5),k=0,ok=0,mode=easy?"facil":"fondo";
      function expl(){return '<div style="display:flex;gap:6px;margin-bottom:8px"><button class="v30-tool" data-m="facil"'+(mode==="facil"?' style="border-color:var(--gold)"':'')+'>📘 Fácil</button><button class="v30-tool" data-m="fondo"'+(mode==="fondo"?' style="border-color:var(--gold)"':'')+'>🔍 Más a fondo</button></div><div style="font-size:.85rem;line-height:1.6;white-space:pre-wrap">'+esc(j[mode]||j.facil||"")+'</div>';}
      function render(){
        var q=qs[k],h=head("🔁 "+esc(tema),esc(m.nombre),"cxShowTemario()")+card(expl(),"").replace('class="v18-card"','class="v18-card" id="cx42ex"');
        if(k<qs.length){h+=card('<div class="v18-eyebrow">Pregunta '+(k+1)+' de '+qs.length+'</div><b>'+esc(q.q)+'</b><div id="cx42op">'+(q.opts||[]).map(function(o,oi){return '<button data-o="'+oi+'" style="display:block;width:100%;text-align:left;margin:6px 0;padding:10px;border-radius:10px;border:1px solid var(--border);background:transparent;color:var(--text);cursor:pointer">'+esc(o)+'</button>';}).join("")+'</div><div id="cx42fb"></div>');}
        else{h+=card('<div style="text-align:center"><div style="font-size:2.4rem">'+(ok===qs.length?"🏆":ok>=qs.length/2?"👏":"💪")+'</div><b>'+ok+' de '+qs.length+' correctas</b><p style="font-size:.8rem;color:var(--text2)">Tema marcado como practicado.</p><button onclick="cxShowTemario()">Volver al temario</button></div>');}
        e.innerHTML=h+"</div>";
        e.querySelectorAll("[data-m]").forEach(function(b){b.onclick=function(){mode=b.getAttribute("data-m");render();};});
        e.querySelectorAll("[data-o]").forEach(function(b){b.onclick=function(){
          var sel=+b.getAttribute("data-o"),good=sel===+q.ans; if(good) ok++;
          try{window.cxFeedback&&cxFeedback(good);}catch(x){}
          e.querySelectorAll("[data-o]").forEach(function(x){x.disabled=true;if(+x.getAttribute("data-o")===+q.ans)x.style.borderColor="#10B981";else if(x===b)x.style.borderColor="#EF4444";});
          $("cx42fb").innerHTML='<p style="font-size:.8rem;margin:8px 0">'+(good?"✅ ¡Correcto! ":"❌ ")+esc(q.why||"")+'</p><button id="cx42nx">'+(k+1<qs.length?"Siguiente →":"Ver resultado")+'</button>';
          $("cx42nx").onclick=function(){k++; if(k>=qs.length) guardar(); render();};
        };});
      }
      function guardar(){
        ctx.prog[mk]=ctx.prog[mk]||{}; ctx.prog[mk][i]={t:Date.now(),s:ok,n:qs.length};
        wr("study_progress/"+u.id+"/"+pid+"/"+mk+"/"+i,{t:Date.now(),s:ok,n:qs.length}).catch(function(){});
        var tot=(m.temas||[]).length,done=Object.keys(ctx.prog[mk]).length;
        if(tot&&done>=tot&&window.cxIssueCredential){cxIssueCredential({kind:"materia",ref:pid+"/"+mk,title:"Materia completada: "+m.nombre,desc:"Repasó y practicó los "+tot+" temas de "+m.nombre+" ("+ctx.plan.nombre+")."});}
        var all=Object.keys(ctx.plan.materias).every(function(x){var tt=(ctx.plan.materias[x].temas||[]).length;return !tt||Object.keys(ctx.prog[x]||{}).length>=tt;});
        if(all&&window.cxIssueCredential){cxIssueCredential({kind:"plan",ref:pid,title:"Plan de estudio completado: "+ctx.plan.nombre,desc:"Completó todas las materias del plan "+ctx.plan.nombre+"."});}
      }
      render();
    });
  };

  /* ================= ORIENTACIÓN VOCACIONAL ================= */
  var RIASEC={R:"Realista (práctico, manual, técnico)",I:"Investigador (analítico, científico)",A:"Artístico (creativo, expresivo)",S:"Social (ayudar, enseñar, cuidar)",E:"Emprendedor (liderar, persuadir, negociar)",C:"Convencional (organizar, datos, orden)"};
  var ITEMS=[["R","Armar, reparar o construir cosas con mis manos"],["R","Trabajar al aire libre, con máquinas, herramientas o animales"],["R","Entender cómo funcionan los motores, circuitos o estructuras"],
    ["I","Resolver problemas difíciles de matemáticas o lógica"],["I","Investigar por qué suceden los fenómenos de la naturaleza"],["I","Hacer experimentos y analizar resultados"],
    ["A","Dibujar, diseñar, escribir, actuar o hacer música"],["A","Inventar ideas originales y expresarme a mi manera"],["A","Trabajar sin reglas rígidas, con libertad creativa"],
    ["S","Ayudar a otros con sus problemas o enseñarles algo"],["S","Trabajar en equipo y escuchar a las personas"],["S","Cuidar la salud o el bienestar de otros"],
    ["E","Organizar un proyecto y convencer a otros de seguirlo"],["E","Vender, negociar o iniciar mi propio negocio"],["E","Hablar en público y tomar decisiones importantes"],
    ["C","Organizar información, archivos o números con precisión"],["C","Seguir procedimientos claros y hacer las cosas con orden"],["C","Llevar cuentas, presupuestos o inventarios"]];
  var EXTRA=[["mat","¿Qué materias disfrutas más?","Matemáticas|Ciencias (biología, química, física)|Español / lectura|Historia / ciencias sociales|Inglés / idiomas|Artes|Educación física|Tecnología / computación"],
    ["val","¿Qué valoras más en un trabajo futuro?","Ganar bien|Ayudar a la sociedad|Crear cosas nuevas|Estabilidad|Viajar|Reconocimiento|Libertad de horario"],
    ["amb","¿Dónde te imaginas trabajando?","Oficina|Hospital / clínica|Laboratorio|Al aire libre / campo|Estudio creativo|Escuela|Mi propia empresa|Desde casa / remoto"],
    ["dur","¿Cuánto tiempo estarías dispuesto(a) a estudiar después de la prepa?","2-3 años (técnico superior)|4-5 años (licenciatura)|6+ años (medicina, posgrado)|Aún no lo sé"]];

  window.cxShowVocacional=function(){
    var u=me(),e=screen(); if(!u) return;
    if(!isSecOrMore(u)){e.innerHTML=head("🧭 Orientación vocacional","","showCarreras()")+card("Esta sección se abre cuando estés en <b>secundaria</b>. ¡Mientras tanto sigue entrenando tu mente con CognitExAc!")+"</div>";return;}
    var prev=null;try{prev=JSON.parse(localStorage.getItem("cx42voc_"+u.id)||"null");}catch(x){}
    rd("vocational/"+u.id).catch(function(){return null;}).then(function(r){
      prev=r||prev;
      var h=head("🧭 Orientación vocacional","Encuesta + tu LPI + tus PsicoAnálisis = carreras hechas para ti.","showCarreras()");
      if(prev&&prev.result){h+=card('<b>Tienes un resultado guardado</b> ('+new Date(prev.t).toLocaleDateString("es-MX")+')<div style="margin-top:8px;display:flex;gap:8px"><button onclick="cxVocResult()">Ver resultado</button><button class="sec" onclick="cxVocEncuesta()">Hacer de nuevo</button></div>');window._cx42voc=prev;e.innerHTML=h+"</div>";return;}
      e.innerHTML=h+"</div>"; cxVocEncuesta();
    });
  };
  window.cxVocEncuesta=function(){
    var u=me(),e=screen(),ps=psicoInfo(u);
    var h=head("🧭 Encuesta vocacional","Responde con sinceridad. No hay respuestas buenas o malas.","cxShowVocacional()");
    if(!ps.count) h+=card('💡 <b>Tip:</b> aún no has hecho PsicoAnálisis. Para un resultado más certero, haz al menos uno en <a href="#" onclick="showPsicoScreen&&showPsicoScreen();return false" style="color:var(--gold)">🧠 PsicoAnálisis</a> y juega varios juegos para subir tu LPI. Puedes continuar de todas formas.',"border-color:rgba(245,158,11,.4)");
    h+=card('<div class="v18-eyebrow">Parte 1 · ¿Cuánto te gusta…? (1 = nada, 5 = muchísimo)</div>'+ITEMS.map(function(it,i){return '<div style="margin:10px 0"><div style="font-size:.82rem">'+(i+1)+'. '+esc(it[1])+'</div><div style="display:flex;gap:6px;margin-top:4px">'+[1,2,3,4,5].map(function(v){return '<label style="flex:1;text-align:center;border:1px solid var(--border);border-radius:8px;padding:6px 0;cursor:pointer"><input type="radio" name="cx42q'+i+'" value="'+v+'" style="display:block;margin:0 auto">'+v+'</label>';}).join("")+'</div></div>';}).join(""));
    h+=card('<div class="v18-eyebrow">Parte 2 · Tus preferencias (elige las que apliquen)</div>'+EXTRA.map(function(x){return '<div style="margin:10px 0"><b style="font-size:.82rem">'+esc(x[1])+'</b><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">'+x[2].split("|").map(function(o){return '<label style="border:1px solid var(--border);border-radius:999px;padding:5px 10px;font-size:.75rem;cursor:pointer"><input type="checkbox" name="cx42'+x[0]+'" value="'+esc(o)+'"> '+esc(o)+'</label>';}).join("")+'</div></div>';}).join("")+
      '<div style="margin:10px 0"><b style="font-size:.82rem">¿Hay alguna carrera que ya te llame la atención? (opcional)</b><input id="cx42int" class="inp" maxlength="200" placeholder="Ej. Arquitectura, Psicología…"></div><button id="cx42go" style="width:100%">🔮 Obtener mi resultado</button>');
    e.innerHTML=h+"</div>";
    $("cx42go").onclick=function(){
      var sc={R:0,I:0,A:0,S:0,E:0,C:0},miss=0;
      ITEMS.forEach(function(it,i){var c=document.querySelector('input[name="cx42q'+i+'"]:checked');if(!c)miss++;else sc[it[0]]+=+c.value;});
      if(miss) return N("Te faltan "+miss+" preguntas de la parte 1","#F59E0B");
      var pref={};EXTRA.forEach(function(x){pref[x[0]]=[].map.call(document.querySelectorAll('input[name="cx42'+x[0]+'"]:checked'),function(c){return c.value;});});
      pref.interes=$("cx42int").value.trim().slice(0,200);
      cxVocAnalizar(sc,pref);
    };
  };
  function psicoInfo(u){
    var h=[],p=null;try{h=JSON.parse(localStorage.getItem("psico_hist_"+u.id)||"[]");p=JSON.parse(localStorage.getItem("psico_profile_"+u.id)||"null");}catch(x){}
    var txt=h.slice(0,6).map(function(x){return String(x.summary||x.resumen||x.result||x.text||x.r||(typeof x==="string"?x:JSON.stringify(x))).slice(0,400);}).join("\n---\n");
    return {count:h.length,text:txt,profile:p};
  }
  function lpiInfo(u){
    var o={LPI_total:u.pts||0,juegos:u.games||0,racha_mejor:u.best||0};
    ["areas","cats","lpiAreas","catPts","stats"].forEach(function(k){if(u[k]&&typeof u[k]==="object")o[k]=u[k];});
    try{var ex=JSON.parse(localStorage.getItem("exam_hist_"+u.id)||"[]");if(ex[0])o.ultimo_examen={pct:ex[0].pct,por_area:ex[0].cats};}catch(x){}
    return JSON.stringify(o).slice(0,1500);
  }
  window.cxVocAnalizar=function(sc,pref){
    var u=me(),e=screen(),ps=psicoInfo(u);
    e.innerHTML=head("🧭 Analizando tu perfil…","","cxShowVocacional()")+card('<div style="text-align:center;padding:24px">⏳ ExcelencIA está cruzando tu encuesta, tu LPI y tus PsicoAnálisis…</div>')+"</div>";
    var top=Object.keys(sc).sort(function(a,b){return sc[b]-sc[a];});
    var sys="Eres orientadora vocacional experta de Excelsior Academy en México. Usa el modelo RIASEC de Holland, el perfil cognitivo y la información psicológica. Sé realista, cálida y específica para México. Responde SOLO JSON válido.";
    var pr="Alumno: nivel "+lvl(u)+(u.edad?", "+u.edad+" años":"")+".\nPuntajes RIASEC (máx 15 c/u): "+JSON.stringify(sc)+" (orden: "+top.join(">")+").\nPreferencias: "+JSON.stringify(pref)+"\nPerfil cognitivo CognitExAc (LPI): "+lpiInfo(u)+"\nPsicoAnálisis previos ("+ps.count+"): "+(ps.text||"ninguno")+
      '\n\nDevuelve: {"perfil":"resumen de 2-3 frases de quién es este alumno y su código RIASEC","carreras":[{"nombre":"","area":"","compatibilidad":0-100,"porque":"por qué encaja con SU perfil (cita datos concretos)","que_es":"en qué consiste la carrera","campo_laboral":["..."],"duracion":"ej. 4-5 años (8-10 semestres)","perfil_ingreso":"habilidades/conocimientos para entrar","perfil_egreso":"qué sabe hacer al terminar"}],"recomendaciones":["consejos concretos para prepararse"],"confianza":"alta|media|baja y por qué"}\nDa exactamente 5 carreras ordenadas por compatibilidad.';
    ai(sys,pr,3000).then(function(t){
      var j=parseJSON(t);
      if(!j||!j.carreras){e.innerHTML=head("🧭 Orientación vocacional","","cxShowVocacional()")+card("⚠️ No se pudo generar el resultado. Intenta de nuevo en unos segundos.")+"</div>";return;}
      var rec={t:Date.now(),riasec:sc,pref:pref,result:j,psico:ps.count};
      window._cx42voc=rec; try{localStorage.setItem("cx42voc_"+u.id,JSON.stringify(rec));}catch(x){}
      wr("vocational/"+u.id,rec).catch(function(){});
      cxVocResult();
    });
  };
  window.cxVocResult=function(){
    var r=window._cx42voc,e=screen(); if(!r||!r.result) return cxShowVocacional();
    var j=r.result,mx=15;
    var h=head("🧭 Tu resultado vocacional",esc(j.confianza||""),"cxShowVocacional()");
    h+=card('<div class="v18-eyebrow">Tu perfil</div><p style="font-size:.85rem;line-height:1.6">'+esc(j.perfil)+'</p>'+Object.keys(RIASEC).map(function(k){var v=r.riasec[k]||0;return '<div style="font-size:.72rem;margin:4px 0">'+esc(RIASEC[k])+'<div style="height:6px;background:rgba(255,255,255,.08);border-radius:9px"><div style="height:6px;width:'+Math.round(v/mx*100)+'%;background:var(--gold);border-radius:9px"></div></div></div>';}).join("")+
      (r.psico?"":'<p style="font-size:.75rem;color:#F59E0B;margin-top:8px">💡 Haz PsicoAnálisis y vuelve a intentarlo para un resultado más certero.</p>'));
    (j.carreras||[]).forEach(function(c,i){
      h+=card('<div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:1rem">'+(i+1)+'. '+esc(c.nombre)+'</b><span style="color:var(--gold);font-weight:900">'+esc(c.compatibilidad)+'%</span></div><div style="font-size:.72rem;color:var(--text2)">'+esc(c.area)+' · ⏱️ '+esc(c.duracion)+'</div>'+
        '<p style="font-size:.8rem;margin:8px 0"><b>¿Por qué tú?</b> '+esc(c.porque)+'</p><p style="font-size:.8rem;margin:8px 0"><b>¿En qué consiste?</b> '+esc(c.que_es)+'</p>'+
        '<p style="font-size:.8rem;margin:8px 0"><b>¿Dónde trabajarías?</b> '+esc((c.campo_laboral||[]).join(", "))+'</p>'+
        '<p style="font-size:.8rem;margin:8px 0"><b>Perfil de ingreso:</b> '+esc(c.perfil_ingreso)+'</p><p style="font-size:.8rem;margin:8px 0"><b>Perfil de egreso:</b> '+esc(c.perfil_egreso)+'</p><div data-uni="'+esc(c.nombre)+'" data-area="'+esc(c.area)+'"></div>');
    });
    if(j.recomendaciones) h+=card('<div class="v18-eyebrow">Siguientes pasos</div><ul style="font-size:.8rem;margin:0 0 0 18px;padding:0">'+j.recomendaciones.map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+"</ul>");
    e.innerHTML=h+"</div>";
    rd("partner_careers").then(function(pc){pc=pc||{};
      e.querySelectorAll("[data-uni]").forEach(function(d){var n=norm(d.getAttribute("data-uni")),a=norm(d.getAttribute("data-area"));
        var m=Object.keys(pc).map(function(k){return pc[k];}).filter(function(x){var c=norm(x.carrera),xa=norm(x.area);return c&&(n.indexOf(c)>=0||c.indexOf(n)>=0||(xa&&a&&(a.indexOf(xa)>=0||xa.indexOf(a)>=0)));});
        if(m.length) d.innerHTML='<div style="margin-top:8px;padding:10px;border-radius:10px;background:rgba(201,168,76,.1);border:1px solid rgba(201,168,76,.35)"><b style="font-size:.78rem">🏛️ Universidades aliadas que la ofrecen</b>'+m.map(uniRow).join("")+'</div>';});
    }).catch(function(){});
  };
  function uniRow(x){return '<div style="font-size:.75rem;margin-top:6px">• <b>'+esc(x.universidad)+'</b> — '+esc(x.carrera)+(x.modalidad?" ("+esc(x.modalidad)+")":"")+(x.promo?'<br><span style="color:var(--gold)">🎁 '+esc(x.promo)+'</span>':'')+(x.url&&/^https:\/\//.test(x.url)?' <a href="'+esc(x.url)+'" target="_blank" rel="noopener" style="color:var(--gold)">Más info →</a>':'')+'</div>';}

  window.cxShowUniversidades=function(){
    var u=me(),e=screen();
    rd("partner_careers").catch(function(){return null;}).then(function(pc){pc=pc||{};
      var h=head("🏛️ Universidades aliadas","Carreras y promociones de nuestras universidades aliadas.","showCarreras()");
      var ks=Object.keys(pc);
      h+=ks.length?ks.map(function(k){var x=pc[k];return card('<b>'+esc(x.carrera)+'</b><div style="font-size:.72rem;color:var(--text2)">'+esc(x.area||"")+'</div>'+uniRow(x)+(isSuper(u)?'<button class="sec" data-dl="'+k+'" style="margin-top:6px">🗑️ Quitar</button>':''));}).join(""):card("Pronto verás aquí las carreras de nuestras universidades aliadas.");
      if(isSuper(u)) h+=card('<div class="v18-eyebrow">Admin · agregar carrera de universidad aliada</div><input id="cx42u1" class="inp" placeholder="Universidad"><input id="cx42u2" class="inp" placeholder="Carrera"><input id="cx42u3" class="inp" placeholder="Área (ej. Salud, Ingeniería)"><input id="cx42u4" class="inp" placeholder="Modalidad (presencial/en línea)"><input id="cx42u5" class="inp" placeholder="Promoción (ej. 30% beca alumnos Excelsior)"><input id="cx42u6" class="inp" placeholder="https://enlace…"><button id="cx42us">Agregar</button>');
      e.innerHTML=h+"</div>";
      if(isSuper(u)){
        $("cx42us").onclick=function(){var v=[1,2,3,4,5,6].map(function(i){return $("cx42u"+i).value.trim().slice(0,200);});if(!v[0]||!v[1])return N("Universidad y carrera son obligatorias","#F59E0B");
          db().ref("partner_careers").push({universidad:v[0],carrera:v[1],area:v[2],modalidad:v[3],promo:v[4],url:/^https:\/\//.test(v[5])?v[5]:""}).then(cxShowUniversidades).catch(function(er){N("❌ "+er.message,"#EF4444");});};
        e.querySelectorAll("[data-dl]").forEach(function(b){b.onclick=function(){db().ref("partner_careers/"+b.getAttribute("data-dl")).remove().then(cxShowUniversidades);};});
      }
    });
  };

  /* menú: añade acceso directo a Orientación vocacional */
  try{var ms=window._cogMenuSections||window.gMenuSections;if(ms&&ms.forEach)ms.forEach(function(s){if(s.label==="Rumbo Académico"&&!s.items.some(function(i){return i.fn==="cxShowVocacional()";}))s.items.splice(1,0,{ico:"🧭",name:"Orientación vocacional",desc:"Carreras ideales según tu perfil (desde secundaria)",fn:"cxShowVocacional()"});});}catch(e){}
})();
