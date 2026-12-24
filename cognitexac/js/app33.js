/* ===== CognitExAc v45 · Fase A =====
   1) Artículos de temporada (y mascotas nuevas de la tienda) ya se pueden poner en el lobby,
      aparecen en el inventario y se pueden vestir / usar.
   2) Motor nuevo de juegos revisado: cada juego usa SU banco de preguntas (antes 19 juegos
      caían en "sinónimos"), sin preguntas repetidas seguidas, nombres coherentes y Premium
      siempre juega en el motor nuevo.
   3) Temas de fechas especiales animados (cosas cayendo, guirnaldas y adornos), nunca dentro de juegos.
*/
(function(){
"use strict";
if(window.__cxV45a)return;window.__cxV45a=true;
function $(i){return document.getElementById(i);}
function uid(){return (window.CU&&CU.id)||"";}
function owned(){try{return JSON.parse(localStorage.getItem("shop_"+uid())||"[]");}catch(e){return [];}}
function note(m,c){try{if(window.notify)notify(m,c||"#10B981");}catch(e){}}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* =========================================================
   1) ARTÍCULOS DE TEMPORADA USABLES
   Código por artículo (mismo orden que la tienda de temporada):
   P mascota · Rs/Rb/Rg/Rc/Rd ropa (sombrero, bufanda, gafas, capa, adorno)
   J juguete · D decoración · H casa · Va/Vt vehículo (aire / tierra)
   ========================================================= */
var CODES={
 reyes:"Rs P P D D J P P J",
 bandera:"D D P D Rb P D J P",
 primavera:"Rs P P D P D D P P",
 aniversario:"D J P Rb D D D D Rs",
 nino:"J J P J J J D Va P",
 madres:"D D D D D D D D P",
 estudiante:"Rc J D J Rs D D J P",
 padres:"Rs D Rb Rb D J D Rd P",
 independencia:"Rs D D D J D D J Rb",
 sismos:"Rc J Rc J D Rs D P Rc",
 muertos:"D P Rs Rd D D P P D",
 navidad:"D J P J Rd P P J P",
 anonuevo:"D D D D D D D D P",
 sanvalentin:"D D P Rd D Rb P J D",
 maestro:"D P J D J D Rg P D",
 halloween:"D P P D J P Va H P",
 revolucion:"Rs P J Rb P Vt D D P"
};
var TYPES={s:"sombrero",b:"bufanda",g:"gafas",c:"capa",d:"deco"};
function parseCode(c){
  c=c||"D";
  switch(c.charAt(0)){
    case "P":return {slot:"pet",cat:"mascotas",label:"mascota"};
    case "R":return {slot:"petAcc",cat:"ropa",type:TYPES[c.charAt(1)]||"deco",label:"ropa"};
    case "J":return {slot:"toy",cat:"juegos",label:"juguete"};
    case "H":return {slot:"house",cat:"casas",label:"casa"};
    case "V":return {slot:"car",cat:"vehículos",vtype:c.charAt(1)==="a"?"aire":"tierra",label:"vehículo"};
    default:return {slot:"deco",cat:"especial",label:"decoración"};
  }
}
function infoOf(it){
  if(!it||!it.fiesta)return null;
  var codes=(CODES[it.fiesta]||"").split(" ");
  var idx=parseInt(String(it.id).split("_").pop(),10);
  return parseCode(codes[idx]);
}
window.cx45SeasonInfo=infoOf;
function slotMap(s){try{return window.EQ_SLOTS&&EQ_SLOTS[s]&&EQ_SLOTS[s].map;}catch(e){return null;}}
function register(){
  if(!window.SHOP_ALL||!SHOP_ALL.forEach)return;
  var pet=slotMap("pet"),house=slotMap("house"),car=slotMap("car"),pacc=slotMap("petAcc"),aacc=slotMap("avAcc"),toy=slotMap("toy"),deco=slotMap("deco");
  var carType=null;try{carType=window.CAR_TYPE||null;}catch(e){}
  SHOP_ALL.forEach(function(it){
    if(!it||!it.id)return;
    var inf=infoOf(it),cat=inf?inf.cat:it.cat;
    if(inf){it._eqcat=cat;it._slot=inf.slot;}
    try{
      if(cat==="mascotas"){if(pet&&!pet[it.id])pet[it.id]=it.ico;}
      else if(cat==="casas"){if(house&&!house[it.id])house[it.id]=it.ico;}
      else if(cat==="vehículos"){if(car&&!car[it.id])car[it.id]=it.ico;if(carType&&!carType[it.id])carType[it.id]=(inf&&inf.vtype)||it.vtype||"tierra";}
      else if(cat==="ropa"){
        if(pacc&&!pacc[it.id])pacc[it.id]={em:it.ico,type:(inf&&inf.type)||it.atype||"deco"};
        if(inf&&aacc&&!aacc[it.id])aacc[it.id]={em:it.ico,type:inf.type};
      }
      else if(cat==="avatar_acc"){if(aacc&&!aacc[it.id])aacc[it.id]={em:it.ico,type:it.atype||"deco"};}
      else if(cat==="juegos"){if(toy&&!toy[it.id])toy[it.id]=it.ico;}
      else if(cat==="especial"){if(deco&&!deco[it.id]&&it.id!=="esp_nombre"&&!(pacc&&pacc[it.id]))deco[it.id]=it.ico;}
    }catch(e){}
  });
}
window.cx45RegisterItems=register;

/* Mientras se dibuja el inventario / selector / lobby, los artículos de temporada
   se muestran en su sección real (mascotas, ropa, juguetes, decoración...). */
function withEqCats(fn){
  var w=function(){
    register();
    var ch=[];
    (window.SHOP_ALL||[]).forEach(function(it){if(it&&it._eqcat&&it.cat==="temporada"){it.cat=it._eqcat;ch.push(it);}});
    try{return fn.apply(this,arguments);}
    finally{ch.forEach(function(it){it.cat="temporada";});}
  };
  w.__v45=1;w.__orig=fn;return w;
}
function equip(id){
  register();
  var it=(window.SHOP_ALL||[]).filter(function(x){return x&&x.id===id;})[0];
  if(!it)return note("Artículo no disponible","#EF4444");
  if(owned().indexOf(id)<0&&!(window.CU&&CU.isAdmin))return note("Primero consíguelo en la tienda","#F59E0B");
  var inf=infoOf(it)||parseCode({mascotas:"P",casas:"H",juegos:"J",ropa:"Rd","vehículos":"Vt"}[it.cat]||"D");
  try{window.setEquipped(inf.slot,id);}catch(e){}
  try{if(typeof window.renderMyLobby==="function")renderMyLobby();}catch(e){}
  note("✅ "+it.ico+" "+it.name+" ya está en tu lobby ("+inf.label+")","#10B981");
  enhanceSeasonShop();
}
window.cx45Equip=equip;

function hookFns(){
  ["showInventoryModal","openEquipPicker","renderMyLobby","_eqPick"].forEach(function(n){
    var f=window[n];
    if(typeof f==="function"&&!f.__v45)window[n]=withEqCats(f);
  });
  var b=window.buyItem2;
  if(typeof b==="function"&&!b.__v45){
    var nb=function(id){
      register();
      var it=(window.SHOP_ALL||[]).filter(function(x){return x&&x.id===id;})[0];
      if(it&&it.fiesta&&owned().indexOf(id)>=0)return equip(id);
      var r=b.apply(this,arguments);
      try{if(it&&it.fiesta&&owned().indexOf(id)>=0){register();note("🎒 Ya está en tu inventario. Tócalo para ponerlo en tu lobby.","#10B981");}}catch(e){}
      setTimeout(enhanceSeasonShop,150);
      return r;
    };
    nb.__v45=1;window.buyItem2=nb;
  }
}
/* En la tienda de temporada, los artículos que ya tienes muestran "Usar". */
function enhanceSeasonShop(){
  var box=$("cxShopTemp");if(!box||!window.SHOP_ALL)return;
  var byName={};SHOP_ALL.forEach(function(it){if(it&&it.fiesta)byName[it.name]=it;});
  var mine=owned(),eq={};try{eq=window.getEquipped?getEquipped():{};}catch(e){}
  Array.prototype.forEach.call(box.querySelectorAll("div"),function(card){
    if(card.getAttribute("data-cx45"))return;
    var kids=card.children;if(!kids||kids.length<3)return;
    var nm=kids[1]&&kids[1].textContent;var it=byName[nm];if(!it||mine.indexOf(it.id)<0)return;
    var ob=null;Array.prototype.forEach.call(kids,function(k){if(/Obtenido/.test(k.textContent))ob=k;});
    if(!ob)return;
    card.setAttribute("data-cx45","1");
    var inf=infoOf(it)||{slot:"deco",label:"decoración"},on=eq[inf.slot]===it.id;
    ob.innerHTML=on?'<span style="color:#10B981">✓ Puesto en tu lobby</span>':'<button class="cx45-use" data-iid="'+it.id+'">✨ Usar ('+inf.label+')</button>';
    var bt=ob.querySelector("button");if(bt)bt.onclick=function(){equip(this.getAttribute("data-iid"));};
  });
}
var shopObs=null;
function watchShop(){
  var box=$("cxShopTemp");
  if(box&&!box.__cx45){box.__cx45=1;try{shopObs=new MutationObserver(function(){setTimeout(enhanceSeasonShop,30);});shopObs.observe(box,{childList:true});}catch(e){}enhanceSeasonShop();}
}

/* =========================================================
   2) MOTOR NUEVO DE JUEGOS (CXA / CXV20) — revisión
   ========================================================= */
function gameById(id){var g=null;try{(window.CATS||[]).forEach(function(c){(c.games||[]).forEach(function(x){if(x&&x.id===id)g=x;});});}catch(e){}return g;}
function catOf(id){var r=null;try{(window.CATS||[]).forEach(function(c){(c.games||[]).forEach(function(x){if(x&&x.id===id)r=c;});});}catch(e){}return r;}
function isPremium(){return !!(window.CU&&(CU.isPremium||CU.isAdmin));}
function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1));}
function pick(a){return a[Math.floor(Math.random()*a.length)];}

/* Bancos que faltaban (antes estos juegos caían en "sinónimos") */
var EXTRA_BANKS={
 f_idioma:(function(){
   var P=[["perro","dog"],["gato","cat"],["casa","house"],["libro","book"],["agua","water"],["escuela","school"],["manzana","apple"],["rojo","red"],["azul","blue"],["verde","green"],["sol","sun"],["luna","moon"],["árbol","tree"],["coche","car"],["mesa","table"],["silla","chair"],["ventana","window"],["puerta","door"],["leche","milk"],["pan","bread"],["mano","hand"],["ojo","eye"],["cabeza","head"],["amigo","friend"],["familia","family"],["ciudad","city"],["calle","street"],["dinero","money"],["tiempo","time"],["trabajo","work"],["feliz","happy"],["triste","sad"],["grande","big"],["pequeño","small"],["rápido","fast"],["lento","slow"],["caliente","hot"],["frío","cold"],["nuevo","new"],["viejo","old"],["comer","eat"],["beber","drink"],["correr","run"],["leer","read"],["escribir","write"],["dormir","sleep"],["hablar","speak"],["escuchar","listen"],["abrir","open"],["cerrar","close"]];
   var out=[];
   P.forEach(function(p,i){
     var dis=shuffle(P.filter(function(x){return x!==p;})).slice(0,3);
     if(i%2===0)out.push({q:"🇬🇧 → 🇲🇽 ¿Qué significa «"+p[1]+"»?",ans:p[0],opts:shuffle([p[0]].concat(dis.map(function(d){return d[0];})))});
     else out.push({q:"🇲🇽 → 🇬🇧 ¿Cómo se dice «"+p[0]+"» en inglés?",ans:p[1],opts:shuffle([p[1]].concat(dis.map(function(d){return d[1];})))});
     out.push(i%2===0?{q:"🇲🇽 → 🇬🇧 ¿Cómo se dice «"+p[0]+"» en inglés?",ans:p[1],opts:shuffle([p[1]].concat(dis.map(function(d){return d[1];})))}:{q:"🇬🇧 → 🇲🇽 ¿Qué significa «"+p[1]+"»?",ans:p[0],opts:shuffle([p[0]].concat(dis.map(function(d){return d[0];})))});
   });
   return out;
 })(),
 l_familia:(function(){
   var F=[["pan","panadero"],["flor","florería"],["libro","librería"],["zapato","zapatero"],["leche","lechero"],["mar","marinero"],["jardín","jardinero"],["carta","cartero"],["fruta","frutería"],["papel","papelería"],["reloj","relojero"],["sol","soleado"],["luz","luminoso"],["tierra","terreno"],["agua","acuático"],["niño","niñez"],["mano","manual"],["casa","casero"],["hierro","herrero"],["vaca","vaquero"],["piedra","pedregoso"],["nube","nublado"],["sal","salado"],["dulce","dulcería"],["cocina","cocinero"],["pelo","peluquero"],["carne","carnicero"],["pez","pescador"],["juego","juguete"],["mesa","mesero"],["camión","camionero"],["arte","artista"],["piano","pianista"],["diente","dentista"],["fuego","fogata"],["hielo","helado"],["noche","nocturno"],["ciudad","ciudadano"],["campo","campesino"],["escuela","escolar"]];
   var all=F.map(function(f){return f[1];});
   return F.map(function(f){
     var dis=shuffle(all.filter(function(x){return x!==f[1];})).slice(0,3);
     return {q:"🌳 ¿Qué palabra es de la FAMILIA de «"+f[0]+"»?",ans:f[1],opts:shuffle([f[1]].concat(dis))};
   });
 })()
};
function installBanks(){
  window.QB=window.QB||{};
  Object.keys(EXTRA_BANKS).forEach(function(k){
    var cur=window.QB[k]||[];
    if(cur.length<40)window.QB[k]=cur.concat(EXTRA_BANKS[k]);
  });
}

/* Subtítulos coherentes con lo que realmente hace cada juego */
var SUBT={
 a_lognum:"Logaritmos",v_ant:"Número anterior",l_familia:"Familias de palabras",
 r_prob:"Problemas razonados",v_lectura:"Lectura y comprensión rápida",m_historia:"Detalle de la historia",
 f_idioma:"Salto entre idiomas",l_sinonim:"Sinónimos en escalera",a_suma:"Sumas en escalera",
 a_tablas:"Tablas de multiplicar",a_division:"Divisiones exactas",a_porcent:"Porcentajes",
 r_clasif:"Clasifica por conjunto",v_reflejo:"Atrapa los impares",f_prec:"Gana el menor",
 t_numero2:"Múltiplos escondidos",m_numero2:"Números y su posición",f_ultima:"La última palabra",
 r_catfalta:"Letra que falta",f_planif:"Progresiones",l_ingles:"Vocabulario en inglés",
 v_nombra:"Clasifica al instante",t_conteo:"Cuenta rápido"
};
var HOW={
 a_lognum:"¿A qué exponente hay que elevar la base para obtener el número? Ej.: log₂ 8 = 3.",
 v_ant:"Toca el número que va justo ANTES. Con el nivel, los números crecen y el salto cambia.",
 l_familia:"Elige la palabra que pertenece a la misma familia (misma raíz)."
};
var SKILL={
 a_lognum:"Pensamiento exponencial y operación inversa de la potencia.",
 v_ant:"Velocidad de procesamiento numérico y recta numérica mental.",
 l_familia:"Conciencia morfológica: raíces y derivación de palabras."
};
function fixOpts(opts,ans){
  var out=[],seen={};
  (opts||[]).forEach(function(o){var k=String(o);if(!seen[k]){seen[k]=1;out.push(k);}});
  var a=String(ans);if(!seen[a]){out[out.length?Math.floor(Math.random()*out.length):0]=a;}
  var want=Math.min(4,(opts||[]).length);
  var n=Number(a),g=0;
  while(out.length<want&&!isNaN(n)&&g++<30){var c=String(n+rnd(-6,6));if(!seen[c]&&c!==a){seen[c]=1;out.push(c);}}
  return out.length>=2?shuffle(out):opts;
}
function installGens(){
  var X=window.CXV20;if(!X||!X.GEN||!X.E)return false;
  var G=X.GEN;
  G.logn=function(n){
    var lv=(n&&n.level?n.level():1),b=pick(lv<3?[2,10]:[2,3,5,10]),k=rnd(lv<3?1:0,Math.min(6,2+lv));
    if(b===10)k=Math.min(k,4);if(b===5||b===3)k=Math.min(k,4);
    var v=Math.pow(b,k),sub={2:"₂",3:"₃",5:"₅",10:"₁₀"}[b];
    return {prompt:"¿Cuánto vale el logaritmo?",stim:"log"+sub+" "+v,opts:[String(k),String(k+1),String(Math.max(0,k-1)===k?k+2:Math.max(0,k-1)),String(k+2)],ans:String(k)};
  };
  G.antnum=function(n){
    var lv=(n&&n.level?n.level():1),top=lv<2?20:lv<4?120:lv<6?1000:10000,x=rnd(lv<2?2:10,top),step=lv>=5&&Math.random()<.4?10:1;
    var ans=x-step;
    return {prompt:step===1?"¿Qué número va justo ANTES?":"¿Qué número está 10 lugares ANTES?",stim:String(x),opts:[String(ans),String(x+step),String(ans-1),String(x-step*2===ans?ans+2:x-step*2)],ans:String(ans)};
  };
  var r0=G.root;if(r0&&!r0.__v45x){G.root=function(n){var lv=(n&&n.level?n.level():1),e=rnd(2,12+lv*2),t=e*e;return {prompt:"¿Cuál es la raíz cuadrada?",stim:"√"+t,opts:[String(e),String(e+1),String(e-1),String(e+2)],ans:String(e)};};G.root.__v45x=1;}
  Object.keys(G).forEach(function(k){
    var f=G[k];if(typeof f!=="function"||f.__v45)return;
    var g=function(n,e){
      var mem=(window.__cx45Seen=window.__cx45Seen||{}),gid=window.__cx45Game||"_",list=mem[gid]=mem[gid]||[];
      var r,key,t=0;
      do{r=f.apply(this,arguments);key=(r&&((r.prompt||"")+"|"+(r.stim||"")+"|"+r.ans))||"";t++;}while(list.indexOf(key)>=0&&t<14);
      list.push(key);if(list.length>40)list.shift();
      if(r&&r.opts)r.opts=fixOpts(r.opts,r.ans);
      return r;
    };
    g.__v45=1;G[k]=g;
  });
  /* rush: usar el banco del juego que se está jugando */
  var rush=X.E.rush;
  if(rush&&!rush.__v45){
    X.E.rush=function(n,e){
      if(e&&!e.bankId&&!e.id&&window.__cx45Game)e.bankId=window.__cx45Game;
      return rush.apply(this,arguments);
    };
    X.E.rush.__v45=1;
  }
  return true;
}
function installMechs(){
  var A=window.CXA;if(!A||!A.M||!A.MECH_NAME||!window.CXV20)return false;
  var E=window.CXV20.E;
  function setRun(gid,fn){var k="v20_"+gid;if(A.M[k]){A.M[k].run=fn;if(HOW[gid])A.M[k].how=HOW[gid];if(SKILL[gid])A.M[k].skill=SKILL[gid];}}
  setRun("a_lognum",function(o){try{window.CXV20.E.pick2(o,{gen:"logn"});}catch(e){try{o.finish();}catch(x){}}});
  setRun("v_ant",function(o){try{window.CXV20.E.pick2(o,{gen:"antnum"});}catch(e){try{o.finish();}catch(x){}}});
  var famCfg={skin:"cards",tip:"Busca la misma raíz",bankId:"l_familia"};
  setRun("l_familia",function(o){try{window.CXV20.E.rush(o,famCfg);}catch(e){try{o.finish();}catch(x){}}});
  /* Nombres: "Nombre del juego · lo que realmente haces" */
  (window.CATS||[]).forEach(function(c){(c.games||[]).forEach(function(g){
    var mk=A.MAP[g.id]||("v20_"+g.id);if(!A.M[mk])return;
    var cur=String(A.MECH_NAME[mk]||""),parts=cur.split(" · ");
    var sub=SUBT[g.id]||(parts.length>1?parts.slice(1).join(" · "):(parts[0]&&parts[0]!==g.name?parts[0]:""));
    A.MECH_NAME[mk]=sub?g.name+" · "+sub:g.name;
  });});
  return true;
}
function durOf(id){var w=0;id=id||"x";for(var t=0;t<id.length;t++)w=31*w+id.charCodeAt(t)>>>0;return [60,75,90][(w>>>12)%3]||75;}
function hookPlay(){
  var A=window.CXA;if(!A||!A.play||A.play.__v45)return !!(A&&A.play&&A.play.__v45);
  var p=A.play;
  A.play=function(g){
    if(g&&g.id){window.__cx45Game=g.id;if(window.__cx45Seen)window.__cx45Seen[g.id]=[];}
    var r=p.apply(this,arguments);
    try{
      if(r&&g){
        var mk=A.MAP[g.id],h=document.querySelector("#cxaStage .cxa-brief h3");
        if(h&&mk&&A.MECH_NAME[mk])h.textContent=A.MECH_NAME[mk];
        var nt=document.querySelector("#cxaStage .cxa-brief-note");
        if(nt)nt.textContent=durOf(g.id)+" segundos · 3 vidas · la dificultad sube sola cuando aciertas";
      }
    }catch(e){}
    return r;
  };
  A.play.__v45=1;
  return true;
}
/* Premium: solo juegos del motor nuevo */
function hookStart(){
  var f=window._doStartGame;
  if(typeof f!=="function"||f.__v45)return typeof f==="function";
  if(!f.__cxa&&gTries<12)return false; /* esperar a que los motores se enganchen primero */
  var nf=function(g){
    try{
      if(g&&typeof g==="object"&&!g.isExperiment&&isPremium()&&window.CXA){
        window._cxaForceClassic=false;
        if(!CXA.has(g.id)){
          var c=catOf(g.id),alt=c?(c.games||[]).filter(function(x){return x&&CXA.has(x.id);}):[];
          if(alt.length){var sub=pick(alt);note("✨ Premium: jugarás "+(sub.ico||"🎮")+" "+sub.name+" en el motor nuevo","#C9A84C");g=sub;arguments[0]=sub;}
        }
      }
    }catch(e){}
    return f.apply(this,arguments);
  };
  nf.__v45=1;nf.__cxa=1;window._doStartGame=nf;
  return true;
}
var gTries=0,gDone={};
var gIv=setInterval(function(){
  gTries++;
  try{installBanks();}catch(e){}
  if(!gDone.gen)try{gDone.gen=installGens();}catch(e){console.warn("cx45 gen",e);}
  if(!gDone.mech&&window.__cxv20Ready)try{gDone.mech=installMechs();}catch(e){console.warn("cx45 mech",e);}
  if(!gDone.play)try{gDone.play=hookPlay();}catch(e){}
  if(!gDone.start)try{gDone.start=hookStart();}catch(e){}
  if((gDone.gen&&gDone.mech&&gDone.play&&gDone.start)||gTries>80)clearInterval(gIv);
},300);

/* =========================================================
   3) TEMAS FESTIVOS ANIMADOS
   ========================================================= */
var FX={
 reyes:{fall:["👑","⭐","🎁","✨","🌟"],garland:"⭐ 👑 ⭐ 🎁 ⭐ 👑 ⭐ 🎁 ⭐",ground:["🐫","🎁","🥯","🐫"],glow:"#F59E0B"},
 bandera:{fall:["🇲🇽"],confetti:["#0E7C3A","#FFFFFF","#C8102E"],garland:"🟩 ⬜ 🟥 🦅 🟩 ⬜ 🟥 🦅 🟩",ground:["🦅","🇲🇽"],glow:"#0E7C3A"},
 primavera:{fall:["🌸","🌸","🌷","🦋","🍃"],garland:"🌼 🌸 🌷 🌸 🌼 🌸 🌷 🌸 🌼",ground:["🌷","🌻","🌱","🌷"],glow:"#EC4899"},
 aniversario:{fall:["🎉","✨","🎊"],confetti:["#C9A84C","#7C3AED","#F8FAFC","#22D3EE"],garland:"🎈 🎉 🎈 ✨ 🎈 🎉 🎈 ✨ 🎈",ground:["🎂","🏆","🎁"],glow:"#C9A84C"},
 nino:{fall:["🎈","🎈","🍭","🪁"],rise:true,garland:"🎈 🎈 🎈 🎈 🎈 🎈 🎈 🎈 🎈",ground:["🧸","🪀","🎠"],glow:"#38BDF8"},
 madres:{fall:["🌹","💐","💖","🌸"],garland:"💖 🌹 💖 🌹 💖 🌹 💖 🌹 💖",ground:["💐","🌹","💐"],glow:"#F472B6"},
 estudiante:{fall:["🎓","📚","✏️","⭐"],garland:"🎓 ⭐ 📚 ⭐ 🎓 ⭐ 📚 ⭐ 🎓",ground:["📚","🎒","🏅"],glow:"#6366F1"},
 padres:{fall:["👔","⚽","⭐","🛠️"],garland:"👔 ⭐ 👔 ⭐ 👔 ⭐ 👔 ⭐ 👔",ground:["⚽","🧰","🎣"],glow:"#0EA5E9"},
 independencia:{fall:["🇲🇽","🌶️","🎉"],confetti:["#0E7C3A","#FFFFFF","#C8102E"],garland:"🟩 ⬜ 🟥 🟩 ⬜ 🟥 🟩 ⬜ 🟥",papel:["#0E7C3A","#F8FAFC","#C8102E"],ground:["🪅","🌵","🎺","🪅"],glow:"#C8102E"},
 sismos:{sober:true,ground:["🕯️","🕯️"],glow:"#94A3B8"},
 muertos:{fall:["🌼","🌼","💀","🦋","🌼"],papel:["#F97316","#A855F7","#EC4899","#FACC15","#22C55E"],ground:["🕯️","💀","🌼","🍞","🕯️"],glow:"#F97316"},
 navidad:{fall:["🎁","🎄","⭐","🔔"],snow:true,lights:true,ground:["🎄","🎁","⛄","🎁","🎄"],glow:"#16A34A"},
 anonuevo:{fall:["✨","🎆","🥂","🎇"],confetti:["#FACC15","#38BDF8","#F8FAFC","#F472B6"],garland:"✨ 🎆 ✨ 🎇 ✨ 🎆 ✨ 🎇 ✨",ground:["🍇","🥂","🕛"],glow:"#FACC15"},
 sanvalentin:{fall:["💖","💕","💌","🌹"],rise:true,garland:"💖 💕 💖 💕 💖 💕 💖 💕 💖",ground:["🧸","🌹","🍫"],glow:"#E11D48"},
 maestro:{fall:["🍎","📚","✏️","⭐"],garland:"🍎 📚 🍎 📚 🍎 📚 🍎 📚 🍎",ground:["🍎","📚","🌻"],glow:"#16A34A"},
 halloween:{fall:["🎃","💀","👻","🍬","🎃","🦇"],fly:["🦇","🦇","👻","🧹"],webs:true,ground:["🎃","🕯️","🎃","🍬","🎃"],glow:"#F97316"},
 revolucion:{fall:["🌵","🎖️","⭐"],garland:"🟩 ⬜ 🟥 🌵 🟩 ⬜ 🟥 🌵 🟩",ground:["🐎","🌵","🚂"],glow:"#B45309"}
};
var GAME_SCREENS=["sc-game","sc-arcade","sc-pp-play","sc-battle","sc-battle-v2","sc-examen","sc-kids","sc-caja"];
function fxEnabled(){try{return localStorage.getItem("cx45_fx")!=="off";}catch(e){return true;}}
function reduced(){try{return window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){return false;}}
function inGame(){
  var a=document.querySelector(".sc.act,.scf.act"),id=a?a.id:"";
  if(GAME_SCREENS.indexOf(id)>=0)return true;
  if($("ci45Session"))return true;
  var ar=$("sc-arcade");if(ar&&/\bact\b/.test(ar.className))return true;
  return false;
}
function currentFiesta(){
  var id=document.body&&document.body.getAttribute("data-fiesta");
  if(!id&&window.cxFiestaHoy){try{var f=cxFiestaHoy();id=f&&f.id;}catch(e){}}
  return id||"";
}
function injectCss(){
  if($("cx45css"))return;
  var s=document.createElement("style");s.id="cx45css";
  s.textContent=
  "#cx45fx{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden;transition:opacity .5s}"+
  "#cx45fx.off{opacity:0}"+
  "#cx45fx .p{position:absolute;top:-8vh;will-change:transform;animation:cx45fall linear infinite;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))}"+
  "#cx45fx .p.up{top:auto;bottom:-8vh;animation-name:cx45rise}"+
  "#cx45fx .p i{display:block;animation:cx45sway ease-in-out infinite alternate;font-style:normal}"+
  "#cx45fx .sn{position:absolute;top:-2vh;border-radius:50%;background:rgba(255,255,255,.9);box-shadow:0 0 6px rgba(255,255,255,.8);animation:cx45fall linear infinite}"+
  "#cx45fx .cf{position:absolute;top:-3vh;width:7px;height:12px;border-radius:2px;animation:cx45fall linear infinite,cx45spin 1.4s linear infinite}"+
  "#cx45fx .fly{position:absolute;left:-12vw;animation:cx45fly linear infinite;font-size:1.8rem}"+
  "#cx45fx .gar{position:absolute;top:0;left:0;right:0;text-align:center;font-size:1rem;letter-spacing:6px;white-space:nowrap;overflow:hidden;opacity:.9;animation:cx45swing 3.5s ease-in-out infinite alternate;transform-origin:top center}"+
  "#cx45fx .pp{position:absolute;top:0;left:0;right:0;height:34px;display:flex;justify-content:space-around;opacity:.88}"+
  "#cx45fx .pp b{width:9%;height:30px;clip-path:polygon(0 0,100% 0,100% 70%,85% 100%,70% 72%,50% 100%,30% 72%,15% 100%,0 70%);animation:cx45swing 2.6s ease-in-out infinite alternate;transform-origin:top center}"+
  "#cx45fx .lt{position:absolute;top:0;left:0;right:0;height:26px;display:flex;justify-content:space-around;border-top:2px solid rgba(20,83,45,.9)}"+
  "#cx45fx .lt b{width:9px;height:14px;border-radius:50% 50% 45% 45%;margin-top:3px;animation:cx45blink 1.2s ease-in-out infinite alternate}"+
  "#cx45fx .gr{position:absolute;bottom:0;left:0;right:0;display:flex;justify-content:space-between;align-items:flex-end;padding:0 4px;font-size:1.9rem;opacity:.95}"+
  "#cx45fx .gr span{filter:drop-shadow(0 0 10px var(--cx45glow,#fff));animation:cx45bob 2.8s ease-in-out infinite}"+
  "#cx45fx .gr span:nth-child(2n){animation-delay:.7s;font-size:1.45rem}"+
  "#cx45fx .web{position:absolute;top:0;font-size:2.6rem;opacity:.55}"+
  "#cx45fx .glow{position:absolute;inset:auto 0 0 0;height:90px;background:linear-gradient(0deg,var(--cx45glow,#fff) 0%,transparent 100%);opacity:.12}"+
  "@keyframes cx45fall{to{transform:translateY(118vh) rotate(var(--r,180deg))}}"+
  "@keyframes cx45rise{to{transform:translateY(-118vh) rotate(var(--r,20deg))}}"+
  "@keyframes cx45sway{from{transform:translateX(-18px)}to{transform:translateX(18px)}}"+
  "@keyframes cx45spin{to{rotate:360deg}}"+
  "@keyframes cx45fly{0%{transform:translate(0,0) scaleX(-1)}25%{transform:translate(30vw,-6vh) scaleX(-1)}50%{transform:translate(60vw,4vh) scaleX(-1)}100%{transform:translate(125vw,-4vh) scaleX(-1)}}"+
  "@keyframes cx45swing{from{transform:rotate(-1.2deg)}to{transform:rotate(1.2deg)}}"+
  "@keyframes cx45blink{from{opacity:.35;filter:none}to{opacity:1;filter:drop-shadow(0 0 6px currentColor)}}"+
  "@keyframes cx45bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}"+
  "#cx45tog{position:fixed;left:10px;bottom:10px;z-index:61;border:1px solid rgba(255,255,255,.18);background:rgba(10,14,26,.72);color:#fff;border-radius:999px;padding:6px 10px;font-size:.72rem;font-weight:700;cursor:pointer;backdrop-filter:blur(6px);font-family:inherit}"+
  ".cx45-use{background:linear-gradient(135deg,#10B981,#34D399);border:none;border-radius:6px;padding:4px 8px;color:#06281c;font-size:.64rem;font-weight:800;cursor:pointer;font-family:inherit;width:100%}"+
  "@media (prefers-reduced-motion:reduce){#cx45fx .p,#cx45fx .sn,#cx45fx .cf,#cx45fx .fly{display:none}}";
  document.head.appendChild(s);
}
var built="",layer=null;
function el(tag,cls,css,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e;}
function build(fid){
  injectCss();
  if(layer){layer.remove();layer=null;}
  var tg=$("cx45tog");if(tg)tg.remove();
  built=fid;
  var cfg=FX[fid];if(!cfg)return;
  layer=el("div","",null);layer.id="cx45fx";
  layer.style.setProperty("--cx45glow",cfg.glow||"#fff");
  var small=window.innerWidth<520,many=reduced()?0:(small?14:22);
  if(!cfg.sober){
    if(cfg.fall){
      for(var i=0;i<many;i++){
        var p=el("div","p"+(cfg.rise?" up":""),"left:"+rnd(0,96)+"vw;font-size:"+(1+Math.random()*1.1).toFixed(2)+"rem;animation-duration:"+rnd(9,19)+"s;animation-delay:-"+rnd(0,18)+"s;--r:"+(cfg.rise?rnd(-25,25):rnd(-260,260))+"deg;opacity:"+(0.65+Math.random()*.35).toFixed(2));
        var ic=el("i","","animation-duration:"+(2+Math.random()*2.5).toFixed(1)+"s",pick(cfg.fall));
        p.appendChild(ic);layer.appendChild(p);
      }
    }
    if(cfg.snow&&!reduced()){for(var s=0;s<(small?36:60);s++){var sz=rnd(3,7);layer.appendChild(el("div","sn","left:"+rnd(0,99)+"vw;width:"+sz+"px;height:"+sz+"px;opacity:"+(0.5+Math.random()*.5).toFixed(2)+";animation-duration:"+rnd(7,16)+"s;animation-delay:-"+rnd(0,16)+"s"));}}
    if(cfg.confetti&&!reduced()){for(var c=0;c<(small?22:36);c++){layer.appendChild(el("div","cf","left:"+rnd(0,99)+"vw;background:"+pick(cfg.confetti)+";animation-duration:"+rnd(6,13)+"s,"+(1+Math.random()).toFixed(1)+"s;animation-delay:-"+rnd(0,12)+"s"));}}
    if(cfg.fly&&!reduced()){cfg.fly.forEach(function(f,k){layer.appendChild(el("div","fly","top:"+rnd(10,55)+"vh;animation-duration:"+rnd(11,18)+"s;animation-delay:-"+(k*4+rnd(0,3))+"s",f));});}
  }
  if(cfg.papel){var pp=el("div","pp");for(var q=0;q<10;q++){pp.appendChild(el("b","","background:"+cfg.papel[q%cfg.papel.length]+";animation-delay:"+(q*.17).toFixed(2)+"s"));}layer.appendChild(pp);}
  else if(cfg.lights){var lt=el("div","lt");var LC=["#ef4444","#facc15","#22c55e","#38bdf8","#f472b6"];for(var l=0;l<16;l++){lt.appendChild(el("b","","background:"+LC[l%5]+";color:"+LC[l%5]+";animation-delay:"+(l%4*.3).toFixed(1)+"s"));}layer.appendChild(lt);}
  else if(cfg.garland){layer.appendChild(el("div","gar","",cfg.garland));}
  if(cfg.webs){layer.appendChild(el("div","web","left:-6px;top:-4px","🕸️"));layer.appendChild(el("div","web","right:-6px;top:-4px;transform:scaleX(-1)","🕸️"));}
  layer.appendChild(el("div","glow"));
  if(cfg.ground){var gr=el("div","gr");cfg.ground.forEach(function(g,k){var sp=el("span","",null,g);sp.style.animationDelay=(k*.4)+"s";gr.appendChild(sp);});layer.appendChild(gr);}
  document.body.appendChild(layer);
  var t=el("button","",null,fxEnabled()?"✨ Efectos: sí":"✨ Efectos: no");t.id="cx45tog";
  t.onclick=function(){var on=!fxEnabled();try{localStorage.setItem("cx45_fx",on?"on":"off");}catch(e){}t.textContent=on?"✨ Efectos: sí":"✨ Efectos: no";tick();};
  document.body.appendChild(t);
}
function tick(){
  var fid=currentFiesta();
  if(fid!==built)build(fid);
  if(!layer)return;
  var hide=!window.CU||inGame()||!fxEnabled();
  layer.classList.toggle("off",hide);
  layer.style.display=(inGame()||!window.CU)?"none":"";
  var t=$("cx45tog");if(t)t.style.display=(!window.CU||inGame())?"none":"";
}
window.cx45FxTick=tick;
window.cx45FxPreview=function(fid){try{document.body.setAttribute("data-fiesta",fid);}catch(e){}tick();};

/* ---------- arranque ---------- */
function boot(){
  try{register();}catch(e){}
  try{hookFns();}catch(e){}
  try{watchShop();}catch(e){}
  try{tick();}catch(e){}
}
setInterval(boot,1500);
setTimeout(boot,600);
document.addEventListener("click",function(){setTimeout(function(){try{tick();watchShop();}catch(e){}},80);},true);
var sh=window.show;
if(typeof sh==="function"&&!sh.__v45){var ns=function(){var r=sh.apply(this,arguments);setTimeout(function(){try{tick();watchShop();enhanceSeasonShop();}catch(e){}},60);return r;};ns.__v45=1;window.show=ns;}
})();
