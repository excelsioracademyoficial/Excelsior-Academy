/* ===== CognitExAc v48 · Retos nuevos (3 juegos en archivo NUEVO) =====
   · Cálculo Relámpago (Matemáticas) · Serie Lógica (Razonamiento) · Memoria de Secuencia (Memoria)
   · Cada juego tiene 3 niveles por grado escolar y un banco de MÁS de 300 reactivos por nivel,
     generado con reglas fijas: sin reactivos repetidos y con una sola respuesta correcta.
   · No toca ningún juego existente. Las monedas se dan con la función de siempre (addCoins),
     así que respetan los mismos topes diarios (80 por juego y 600 por día).
   · Para quitarlo: borrar su <script> en index.html. */
(function(){
  "use strict";
  if(window.__cxV48retos) return; window.__cxV48retos=true;

  /* ---------- utilidades deterministas (mismo banco siempre) ---------- */
  function rng(seed){var s=seed>>>0;return function(){s=(s+0x6D2B79F5)>>>0;var t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296;};}
  function mezcla(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}return a;}
  /* 4 opciones distintas: la correcta + 3 distractores cercanos y creíbles */
  function opciones(ok,cands,r){
    var o=[ok],vistos={};vistos[ok]=1;
    cands.forEach(function(c){if(o.length<4&&c!==ok&&c>=0&&!vistos[c]&&Number.isFinite(c)){o.push(c);vistos[c]=1;}});
    var d=1;while(o.length<4){var c=ok+d;if(c>=0&&!vistos[c]){o.push(c);vistos[c]=1;}d=d>0?-d:(-d+1);}
    return mezcla(o,r);
  }

  /* ---------- BANCOS ---------- */
  function bancoMat(n){
    var r=rng(1000+n),B=[],k={};
    function add(q,a,c){if(k[q])return;k[q]=1;B.push({q:q,a:a,o:opciones(a,c,r)});}
    var a,b,c;
    if(n===1){
      for(a=1;a<=15;a++)for(b=1;b<=15;b++)add(a+" + "+b,a+b,[a+b+1,a+b-1,a+b+2,a+b+10]);
      for(a=2;a<=20;a++)for(b=1;b<a&&b<=9;b++)add(a+" − "+b,a-b,[a-b+1,a-b-1,a+b,a-b+2]);
    }else if(n===2){
      for(a=2;a<=12;a++)for(b=2;b<=12;b++)add(a+" × "+b,a*b,[a*b+a,a*b-b,a*(b+1)+1,a*b+10]);
      for(a=2;a<=12;a++)for(b=2;b<=10;b++)add((a*b)+" ÷ "+a,b,[b+1,b-1,b+2,a]);
      for(var i=0;i<140;i++){a=11+Math.floor(r()*79);b=11+Math.floor(r()*79);add(a+" + "+b,a+b,[a+b+10,a+b-10,a+b+1,a+b-1]);}
      for(i=0;i<80;i++){a=30+Math.floor(r()*69);b=11+Math.floor(r()*(a-12));add(a+" − "+b,a-b,[a-b+10,a-b-10,a-b+1,a-b-1]);}
    }else{
      [10,20,25,50,75].forEach(function(p){for(var m=1;m<=25;m++){var base=m*(p===25||p===75?4:10);add(p+"% de "+base,base*p/100,[base*p/100+m,base*p/100+5,base-(base*p/100),base*p/100+10]);}});
      for(a=2;a<=25;a++)add(a+"²",a*a,[a*a+a,a*a-a,a*2,(a+1)*(a+1)]);
      for(a=2;a<=6;a++)add(a+"³",a*a*a,[a*a,a*3,a*a*a+a,a*a*(a+1)]);
      for(a=2;a<=12;a++)for(b=2;b<=9;b++)for(c=1;c<=2;c++){var cc=c*(a%5+2);add(a+" × "+b+" + "+cc,a*b+cc,[a*(b+cc),a*b-cc,a*b+cc+a,a*b+cc-1]);}
      for(i=0;i<70;i++){a=2+Math.floor(r()*8);b=2+Math.floor(r()*9);c=2+Math.floor(r()*8);add(a+" × ("+b+" + "+c+")",a*(b+c),[a*b+c,a*(b+c)+a,a*(b+c)-a,a+b+c]);}
    }
    return B;
  }
  function bancoRaz(n){
    var r=rng(2000+n),B=[],k={};
    function add(t,sig,c){var q=t.join(", ")+", ?";if(k[q])return;k[q]=1;B.push({q:q,a:sig,o:opciones(sig,c,r)});}
    function arit(i,p,l){var t=[];for(var j=0;j<l;j++)t.push(i+p*j);return t;}
    var i,p,t,x;
    if(n===1){
      for(i=1;i<=20;i++)for(p=1;p<=10;p++){t=arit(i,p,5);x=i+p*5;add(t,x,[x+p,x-1,x+1,x+2]);}
      for(p=1;p<=6;p++)for(i=p*5+1;i<=p*5+20;i++){t=arit(i,-p,5);x=i-p*5;add(t,x,[x+p,x+1,x-1,x+2]);}
    }else if(n===2){
      for(i=3;i<=30;i+=3)for(p=11;p<=25;p++){t=arit(i,p,5);x=i+p*5;add(t,x,[x+10,x-10,x+p,x+1]);}
      for(i=1;i<=12;i++)[2,3].forEach(function(m){var t=[],v=i;for(var j=0;j<5;j++){t.push(v);v*=m;}add(t,v,[v+i,v-t[4],t[4]+t[3],v*m]);});
      for(var a=2;a<=9;a++)for(var b=1;b<a;b++)for(i=1;i<=10;i+=3){t=[i];for(var j=1;j<6;j++)t.push(t[j-1]+(j%2?a:-b));x=t[5]+(-b);add(t,x,[t[5]+a,x+1,x-1,x+a+b]);}
      for(p=2;p<=9;p++)for(i=60;i<=100;i+=5){t=arit(i,-p,5);x=i-p*5;add(t,x,[x+p,x-p,x+1,x-1]);}
    }else{
      for(var c=0;c<=12;c++)for(i=1;i<=7;i++){t=[];for(var j2=0;j2<5;j2++)t.push((i+j2)*(i+j2)+c);x=(i+5)*(i+5)+c;add(t,x,[x+2,x-2,t[4]+(t[4]-t[3]),x+(i+5)]);}
      for(var s1=1;s1<=10;s1++)for(var s2=s1;s2<=s1+8;s2++){t=[s1,s2];for(var j3=2;j3<6;j3++)t.push(t[j3-1]+t[j3-2]);x=t[5]+t[4];add(t,x,[x+s1,x-s1,t[5]*2,x+1]);}
      for(i=1;i<=12;i++)for(p=1;p<=8;p++){t=[i];var inc=p;for(var j4=1;j4<5;j4++){t.push(t[j4-1]+inc);inc+=p;}x=t[4]+inc;add(t,x,[x+p,x-p,t[4]+(inc-p),x+1]);}
      for(i=2;i<=6;i++)for(p=1;p<=8;p++){t=[i];for(var j5=1;j5<5;j5++)t.push(t[j5-1]*2+p);x=t[4]*2+p;add(t,x,[x+p,x-p,t[4]*2,x+2]);}
    }
    return B;
  }
  var SIMB=["🍎","🚀","🐶","⭐","🎈","🌙","🚗","🎵","🌵","🧩","⚽","🦋","🍩","🔑","🎲","🐢"];
  function bancoMem(n){
    var r=rng(3000+n),B=[],k={},largos=n===1?[3,4]:n===2?[5,6]:[7,8],guard=0;
    while(B.length<320&&guard++<5000){
      var L=largos[B.length%2],seq=mezcla(SIMB,r).slice(0,L),pos=Math.floor(r()*L);
      var tipo=B.length%4===3?"no":"pos",q,a,o;
      if(tipo==="pos"){q="¿Cuál apareció en el lugar "+(pos+1)+"?";a=seq[pos];o=mezcla([a].concat(mezcla(seq.filter(function(s){return s!==a;}),r).slice(0,3)),r);if(o.length<4){var ex=SIMB.filter(function(s){return seq.indexOf(s)<0;});while(o.length<4)o.push(ex.pop());o=mezcla(o,r);}}
      else{var fuera=SIMB.filter(function(s){return seq.indexOf(s)<0;});a=fuera[Math.floor(r()*fuera.length)];q="¿Cuál NO apareció?";o=mezcla([a].concat(mezcla(seq,r).slice(0,3)),r);}
      var key=seq.join("")+"|"+q+"|"+o.join("");if(k[key])continue;k[key]=1;B.push({seq:seq,q:q,a:a,o:o});
    }
    return B;
  }
  var JUEGOS=[
    {id:"reto_mat",ico:"⚡",nombre:"Cálculo Relámpago",area:"Matemáticas",desc:"Resuelve la operación antes de que se acabe el tiempo.",banco:bancoMat},
    {id:"reto_raz",ico:"🧩",nombre:"Serie Lógica",area:"Razonamiento",desc:"Descubre la regla y elige el número que sigue.",banco:bancoRaz},
    {id:"reto_mem",ico:"🎴",nombre:"Memoria de Secuencia",area:"Memoria",desc:"Mira la secuencia, recuérdala y contesta.",banco:bancoMem}
  ];
  var cache={};
  function banco(j,n){var k=j.id+n;return cache[k]||(cache[k]=j.banco(n));}
  window.CX48_RETOS={juegos:JUEGOS,banco:banco};   /* para la prueba automática */
  if(typeof document==="undefined") return;

  /* ---------- interfaz ---------- */
  function $(i){return document.getElementById(i);}
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function me(){return window.CU||null;}
  function uid(){var u=me();return (u&&u.id)||"invitado";}
  function nivel(){var L=String((me()&&(me().level||me().nivel))||"");if(/Kinder|Preescolar|Primaria\s*[123]\b/i.test(L))return 1;if(/Primaria/i.test(L))return 2;return 3;}
  var NIV={1:"Primaria baja",2:"Primaria alta",3:"Secundaria en adelante"};
  var css=document.createElement("style");
  css.textContent=".cxr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}.cxr-card{background:var(--card,rgba(255,255,255,.045));border:1px solid var(--border,rgba(255,255,255,.1));border-radius:18px;padding:18px;cursor:pointer;transition:transform .18s,border-color .18s,box-shadow .18s;text-align:left;color:var(--text,#E8ECF4);font:inherit}"+
    ".cxr-card:hover{transform:translateY(-2px);border-color:rgba(201,168,76,.55);box-shadow:0 22px 44px -26px rgba(201,168,76,.5)}.cxr-card .i{font-size:2rem;line-height:1}.cxr-card b{display:block;font-size:1.05rem;margin:8px 0 2px}.cxr-card small{display:block;color:var(--text2,#94a3b8);font-size:.78rem;line-height:1.4}.cxr-card .a{display:inline-block;margin-top:10px;font-size:.64rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#C9A84C}"+
    ".cxr-play{max-width:560px;margin:0 auto;text-align:center}.cxr-top{display:flex;justify-content:space-between;align-items:center;font:700 .8rem ui-monospace,Menlo,monospace;color:var(--text2,#94a3b8);margin-bottom:8px}.cxr-bar{height:6px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden;margin-bottom:18px}.cxr-bar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#C9A84C,#22C55E);transform-origin:left}"+
    ".cxr-q{font-size:clamp(1.6rem,7vw,2.6rem);font-weight:900;color:var(--text,#fff);margin:10px 0 22px;min-height:1.4em;letter-spacing:.01em}.cxr-q.s{font-size:clamp(1.1rem,4.6vw,1.6rem)}.cxr-seq{font-size:clamp(3rem,16vw,5rem);min-height:1.3em;margin:18px 0}"+
    ".cxr-ops{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cxr-ops button{border:1px solid var(--border,rgba(255,255,255,.14));background:var(--card,rgba(255,255,255,.05));color:var(--text,#fff);border-radius:16px;padding:16px 8px;font:800 1.35rem system-ui;cursor:pointer;transition:transform .12s,border-color .12s}.cxr-ops button:hover{border-color:rgba(201,168,76,.6)}.cxr-ops button:active{transform:scale(.97)}"+
    ".cxr-ops button.ok{background:rgba(34,197,94,.22);border-color:#22C55E}.cxr-ops button.no{background:rgba(239,68,68,.2);border-color:#EF4444}.cxr-ops button:disabled{cursor:default}"+
    ".cxr-fin b.p{display:block;font-size:3rem;color:#F5E6B2;font-family:ui-monospace,Menlo,monospace}.cxr-btn{border:0;border-radius:12px;padding:11px 16px;font:800 .85rem system-ui;cursor:pointer;background:linear-gradient(135deg,#8B6914,#C9A84C);color:#0B0F1A;margin:6px}.cxr-btn.sec{background:rgba(255,255,255,.08);color:var(--text,#E8ECF4);border:1px solid var(--border,rgba(255,255,255,.14))}"+
    "@media (prefers-reduced-motion:reduce){.cxr-card,.cxr-ops button{transition:none}}";
  document.head.appendChild(css);

  var est=null,tick=null;
  function limpiar(){if(tick){clearInterval(tick);tick=null;}if(est&&est.to){clearTimeout(est.to);}est=null;}
  function pantalla(){var e=$("sc-retos");if(!e){e=document.createElement("div");e.id="sc-retos";e.className="sc";document.body.appendChild(e);}try{setNewNav(!0);show("sc-retos");}catch(x){}window.scrollTo(0,0);return e;}
  window.cxRetosVolver=function(){limpiar();try{if(typeof showDash==="function")return showDash();}catch(e){}};
  function cab(t,s,volver){return '<div class="v18-wrap"><div class="v18-head"><div><h2>'+t+'</h2><p>'+s+'</p></div><button class="v18-back" onclick="'+volver+'">← Volver</button></div><div id="cxrBody"></div></div>';}
  function mejor(j,n){try{return parseInt(localStorage.getItem("cx48_best_"+j.id+"_"+n+"_"+uid())||"0",10)||0;}catch(e){return 0;}}

  window.cxShowRetos=function(){
    limpiar(); var e=pantalla(),n=nivel();
    e.innerHTML=cab("🧩 Retos nuevos","Tres juegos nuevos · nivel: "+NIV[n]+" · 10 preguntas por ronda","cxRetosVolver()");
    $("cxrBody").innerHTML='<div class="cxr-grid">'+JUEGOS.map(function(j,i){return '<button class="cxr-card" data-j="'+i+'"><div class="i">'+j.ico+'</div><b>'+esc(j.nombre)+'</b><small>'+esc(j.desc)+'</small><span class="a">'+esc(j.area)+' · mejor: '+mejor(j,n)+'</span></button>';}).join("")+'</div>';
    $("cxrBody").querySelectorAll("[data-j]").forEach(function(b){b.onclick=function(){jugar(JUEGOS[+b.getAttribute("data-j")]);};});
  };

  /* Recorre TODO el banco antes de repetir un reactivo (se recuerda por alumno, juego y nivel) */
  function siguientes(j,n,cuantos){
    var B=banco(j,n),k="cx48_pos_"+j.id+"_"+n+"_"+uid(),p=0;try{p=parseInt(localStorage.getItem(k)||"0",10)||0;}catch(e){}
    var orden=mezcla(B.map(function(_,i){return i;}),rng(77+n+j.id.length*13+uid().length)),out=[];
    for(var i=0;i<cuantos;i++)out.push(B[orden[(p+i)%orden.length]]);
    try{localStorage.setItem(k,String((p+cuantos)%orden.length));}catch(e){}
    return out;
  }
  function jugar(j){
    limpiar(); var n=nivel(),e=pantalla();
    e.innerHTML=cab(j.ico+" "+esc(j.nombre),esc(j.area)+" · "+NIV[n],"cxShowRetos()");
    est={j:j,n:n,qs:siguientes(j,n,10),i:0,ok:0,pts:0,seg:n===1?20:15};
    pregunta();
  }
  function pregunta(){
    if(!est||!$("cxrBody")) return limpiar();
    if(est.i>=est.qs.length) return fin();
    var q=est.qs[est.i],b=$("cxrBody");
    b.innerHTML='<div class="cxr-play"><div class="cxr-top"><span>Pregunta '+(est.i+1)+' / '+est.qs.length+'</span><span>Aciertos: '+est.ok+'</span></div><div class="cxr-bar"><i id="cxrT"></i></div><div id="cxrQ"></div><div class="cxr-ops" id="cxrO"></div></div>';
    if(q.seq){   /* memoria: primero se muestra la secuencia, un símbolo a la vez */
      var k=0; $("cxrQ").innerHTML='<div class="cxr-q s">Memoriza la secuencia</div><div class="cxr-seq" id="cxrS"></div>';
      (function paso(){ if(!est||!$("cxrS")) return; if(k<q.seq.length){$("cxrS").textContent=q.seq[k];k++;est.to=setTimeout(function(){if($("cxrS"))$("cxrS").textContent="";est.to=setTimeout(paso,180);},est.n===1?950:750);} else responder(q); })();
    } else responder(q);
  }
  function responder(q){
    if(!est||!$("cxrQ")) return;
    $("cxrQ").innerHTML='<div class="cxr-q'+(String(q.q).length>14?" s":"")+'">'+esc(q.q)+'</div>';
    $("cxrO").innerHTML=q.o.map(function(o,i){return '<button data-i="'+i+'">'+esc(o)+'</button>';}).join("");
    var t0=Date.now(),lim=est.seg*1000,hecho=false;
    function cerrar(sel){
      if(hecho||!est) return; hecho=true; clearInterval(tick); tick=null;
      var bien=sel===q.a; if(bien){est.ok++;est.pts+=10+Math.max(0,Math.round(5*(1-(Date.now()-t0)/lim)));}
      $("cxrO").querySelectorAll("button").forEach(function(b){b.disabled=true;var v=q.o[+b.getAttribute("data-i")];if(v===q.a)b.className="ok";else if(v===sel)b.className="no";});
      est.i++; est.to=setTimeout(pregunta,bien?650:1300);
    }
    $("cxrO").querySelectorAll("button").forEach(function(b){b.onclick=function(){cerrar(q.o[+b.getAttribute("data-i")]);};});
    tick=setInterval(function(){
      var el=$("cxrT"); if(!el||!est||el.offsetParent===null){return limpiar();}   /* salió de la pantalla: se detiene */
      var f=1-(Date.now()-t0)/lim; el.style.transform="scaleX("+Math.max(0,f)+")"; if(f<=0) cerrar(null);
    },100);
  }
  function fin(){
    var j=est.j,n=est.n,ok=est.ok,pts=est.pts,tot=est.qs.length; limpiar();
    var prev=mejor(j,n),rec=pts>prev; if(rec){try{localStorage.setItem("cx48_best_"+j.id+"_"+n+"_"+uid(),String(pts));}catch(e){}}
    /* Monedas: 1 por acierto, con la función de siempre y marcando el juego para que aplique el tope por juego */
    var antes=window.currentGame; try{ if(me()&&ok>0&&typeof window.addCoins==="function"){ window.currentGame={id:j.id,name:j.nombre}; window.addCoins(ok); } }catch(e){} try{window.currentGame=antes;}catch(e){}
    $("cxrBody").innerHTML='<div class="cxr-play cxr-fin"><div style="font-size:3rem">'+(ok>=8?"🏆":ok>=5?"👏":"💪")+'</div><b class="p">'+pts+'</b><div style="color:var(--text2,#94a3b8)">puntos · '+ok+' de '+tot+' aciertos'+(rec?' · <b style="color:#4ADE80">¡nuevo récord!</b>':' · mejor: '+prev)+'</div>'+
      '<div style="margin-top:16px"><button class="cxr-btn" id="cxrOtra">Jugar otra ronda</button><button class="cxr-btn sec" id="cxrMenu">Elegir otro reto</button></div></div>';
    $("cxrOtra").onclick=function(){jugar(j);}; $("cxrMenu").onclick=window.cxShowRetos;
  }
  window.cxRetosJugar=function(i){jugar(JUEGOS[i]);};   /* para pruebas */

  /* Menú (se agrega al cargar, igual que las demás opciones nuevas) */
  try{var ms=window._cogMenuSections||window.gMenuSections;if(ms&&ms.forEach)ms.forEach(function(s){if(s.label==="Principal"&&!s.items.some(function(i){return i.fn==="cxShowRetos()";}))s.items.push({ico:"🧩",name:"Retos nuevos",desc:"Cálculo Relámpago, Serie Lógica y Memoria de Secuencia",fn:"cxShowRetos()"});});}catch(e){}
})();
