/* =====================================================================
   CX-TEMAS v1 (2027) — Motor ÚNICO de temáticas de fechas especiales
   Compartido por el sitio web (raíz) y la plataforma (/cognitexac/).
   Archivos: cognitexac/shared/cx-temas.js + cognitexac/shared/cx-temas.css
   - UNA sola lista de fechas (abajo, en TEMAS). Zona: America/Mexico_City.
   - Escena por fecha: partículas en un <canvas> + adornos arriba + escena abajo.
   - Nunca tapa clics (pointer-events:none). Respeta "reducir movimiento".
   - Botón para apagar efectos (se recuerda en el dispositivo).
   - Se pausa con la pestaña oculta. Límite de partículas (celular/escritorio).
   Probar otra fecha (consola):  CXTemas.probar('navidad')   ·   CXTemas.probar(null)
   o agregando a la dirección:   ?tema=navidad
   ===================================================================== */
(function(){
"use strict";
if(window.CXTemas)return;
var TZ="America/Mexico_City";
/* ---------- LISTA ÚNICA DE FECHAS (mes, día) ---------- */
var TEMAS=[
 {id:"reyes",        ico:"👑", nombre:"Año Nuevo y Día de Reyes", saludo:"¡Feliz Año Nuevo y Día de Reyes!", ini:[1,1],  fin:[1,10], glow:"#F5C542"},
 {id:"sanvalentin",  ico:"💖", nombre:"Amor y Amistad",           saludo:"¡Feliz Día del Amor y la Amistad!", ini:[2,7],  fin:[2,16], glow:"#F43F5E"},
 {id:"bandera",      ico:"🇲🇽", nombre:"Día de la Bandera",        saludo:"Día de la Bandera · 24 de febrero", ini:[2,18], fin:[2,29], glow:"#16A34A"},
 {id:"primavera",    ico:"🌸", nombre:"Inicio de la Primavera",   saludo:"¡Bienvenida, primavera!",           ini:[3,15], fin:[3,31], glow:"#F472B6"},
 {id:"aniversario",  ico:"🎂", nombre:"Aniversario de CognitExAc", saludo:"¡Mes de aniversario de CognitExAc!", ini:[4,1], fin:[4,30], esp:[4,14], saludoEsp:"🎉 ¡Hoy es el aniversario de CognitExAc!", glow:"#C9A84C"},
 {id:"nino",         ico:"🎈", nombre:"Día del Niño",             saludo:"¡Feliz Día del Niño y de la Niña!", ini:[4,20], fin:[5,5],  glow:"#38BDF8"},
 {id:"madres",       ico:"💐", nombre:"Día de las Madres",        saludo:"¡Feliz Día de las Madres!",         ini:[5,5],  fin:[5,15], glow:"#F472B6"},
 {id:"maestro",      ico:"🍎", nombre:"Día del Maestro",          saludo:"¡Gracias, maestras y maestros!",    ini:[5,11], fin:[5,19], glow:"#22C55E"},
 {id:"estudiante",   ico:"🎓", nombre:"Día del Estudiante",       saludo:"¡Feliz Día del Estudiante!",        ini:[5,18], fin:[5,30], glow:"#818CF8"},
 {id:"padres",       ico:"👔", nombre:"Día del Padre",            saludo:"¡Feliz Día del Padre!",             ini:[6,10], fin:[6,25], glow:"#38BDF8"},
 {id:"independencia",ico:"🔔", nombre:"Mes de la Patria",         saludo:"¡Viva México! Mes de la Patria",    ini:[9,1],  fin:[9,20], glow:"#16A34A"},
 {id:"sismos",       ico:"🕯️", nombre:"Memoria y Prevención",     saludo:"19 de septiembre · Memoria y Prevención", ini:[9,17], fin:[9,21], glow:"#94A3B8", sobrio:true},
 {id:"halloween",    ico:"🎃", nombre:"Halloween",                saludo:"¡Feliz Halloween!",                 ini:[10,20],fin:[10,31],glow:"#F97316"},
 {id:"muertos",      ico:"🌼", nombre:"Día de Muertos",           saludo:"Día de Muertos · recordamos con cariño", ini:[11,1], fin:[11,30],glow:"#F59E0B"},
 {id:"revolucion",   ico:"🌵", nombre:"Revolución Mexicana",      saludo:"20 de noviembre · Revolución Mexicana", ini:[11,14],fin:[11,23],glow:"#B45309"},
 {id:"navidad",      ico:"🎄", nombre:"Nochebuena y Navidad",     saludo:"¡Feliz Navidad!",                   ini:[12,1], fin:[12,31],glow:"#22C55E"},
 {id:"anonuevo",     ico:"🎆", nombre:"Año Nuevo",                saludo:"¡Feliz Año Nuevo!",                 ini:[12,26],fin:[12,31],glow:"#FACC15"}
];
/* ---------- fecha en México ---------- */
function hoyMX(d){
  d=d||new Date();
  try{
    var p=new Intl.DateTimeFormat("en-CA",{timeZone:TZ,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).formatToParts(d),o={};
    p.forEach(function(x){o[x.type]=parseInt(x.value,10);});
    return {y:o.year,m:o.month,d:o.day,h:o.hour%24,mi:o.minute,s:o.second};
  }catch(e){return {y:d.getFullYear(),m:d.getMonth()+1,d:d.getDate(),h:d.getHours(),mi:d.getMinutes(),s:d.getSeconds()};}
}
function num(a){return a[0]*100+a[1];}
/* Si dos fechas se enciman, gana la que EMPEZÓ más tarde (la más específica). */
function temaDe(f){
  var k=f.m*100+f.d,best=null;
  TEMAS.forEach(function(t){if(k>=num(t.ini)&&k<=num(t.fin)){if(!best||num(t.ini)>=num(best.ini))best=t;}});
  return best;
}
function porId(id){for(var i=0;i<TEMAS.length;i++)if(TEMAS[i].id===id)return TEMAS[i];return null;}

/* ---------- utilidades ---------- */
var KEY="cx45_fx"; /* misma llave que usaba la plataforma: se respeta lo que el usuario ya eligió */
function encendido(){try{return localStorage.getItem(KEY)!=="off";}catch(e){return true;}}
function reducido(){try{return window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){return false;}}
function R(a,b){return a+Math.random()*(b-a);}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function svg(w,h,inner,cls){return '<svg class="cxt-p '+(cls||"")+'" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+inner+'</svg>';}

/* ---------- PIEZAS (SVG propios, sin recursos externos) ---------- */
var P={
 arbol:function(){
   var luces="",cols=["#ef4444","#facc15","#38bdf8","#f472b6","#ffffff","#fb923c"],pts=[[60,44],[48,62],[72,66],[40,84],[60,88],[82,86],[32,108],[52,112],[72,110],[92,108],[44,130],[66,134],[86,130],[24,132]];
   pts.forEach(function(p,i){luces+='<circle class="cxt-luz" style="animation-delay:'+(i%5*.28).toFixed(2)+'s" cx="'+p[0]+'" cy="'+p[1]+'" r="3.4" fill="'+cols[i%cols.length]+'"/>';});
   return svg(120,172,'<defs><linearGradient id="cxtA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22a35a"/><stop offset="1" stop-color="#0b5a32"/></linearGradient></defs>'+
   '<rect x="53" y="140" width="14" height="24" rx="2" fill="#6b3f1d"/>'+
   '<path d="M60 22 88 62H72l24 34H78l28 44H14l28-44H24l24-34H32z" fill="url(#cxtA)" stroke="#06371f" stroke-width="1.5" stroke-linejoin="round"/>'+
   '<path d="M34 61q26 12 52 0M26 95q34 14 68 0M16 139q44 14 88 0" fill="none" stroke="#f5e6b2" stroke-width="1.6" opacity=".75"/>'+
   '<path d="M32 62q6-5 12 0t12 0 12 0 12 0M24 96q8-6 16 0t16 0 16 0 16 0 8-2" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>'+luces+
   '<path class="cxt-estrella" d="M60 4l5 11 12 1.5-9 8 2.6 12L60 30l-10.6 6.5L52 24.5l-9-8L55 15z" fill="#fde047" stroke="#f59e0b" stroke-width="1"/>',"cxt-arbol");
 },
 muneco:function(){return svg(74,104,'<circle cx="37" cy="76" r="24" fill="#fff" stroke="#cbd5e1"/><circle cx="37" cy="40" r="17" fill="#fff" stroke="#cbd5e1"/><rect x="24" y="12" width="26" height="14" rx="2" fill="#111827"/><rect x="18" y="24" width="38" height="4" rx="2" fill="#111827"/><rect x="24" y="20" width="26" height="4" fill="#ef4444"/><circle cx="31" cy="37" r="2" fill="#111"/><circle cx="43" cy="37" r="2" fill="#111"/><path d="M37 41l14 3-14 3z" fill="#fb923c"/><path d="M22 54q15 8 30 0" stroke="#dc2626" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M48 56l6 16" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/><circle cx="37" cy="68" r="2" fill="#111"/><circle cx="37" cy="80" r="2" fill="#111"/><path d="M14 66 2 52M60 66l12-14" stroke="#6b3f1d" stroke-width="2.5" stroke-linecap="round"/>');},
 regalo:function(c,l){c=c||"#dc2626";l=l||"#fde047";return svg(46,46,'<rect x="4" y="16" width="38" height="28" rx="3" fill="'+c+'"/><rect x="2" y="10" width="42" height="9" rx="2" fill="'+c+'" stroke="rgba(0,0,0,.25)"/><rect x="20" y="10" width="6" height="34" fill="'+l+'"/><path d="M23 10c-10-12-18 0-0 0c18 0 10-12 0 0z" fill="none" stroke="'+l+'" stroke-width="3"/>');},
 vela:function(alto,col){alto=alto||46;col=col||"#f8fafc";var h=alto+26;return svg(22,h,'<ellipse class="cxt-halo" cx="11" cy="14" rx="10" ry="12" fill="#fde68a" opacity=".28"/><path class="cxt-llama" d="M11 2c5 7 5 12 0 18c-5-6-5-11 0-18z" fill="#fbbf24"/><path class="cxt-llama" d="M11 9c2 3 2 6 0 9c-2-3-2-6 0-9z" fill="#fff7ed"/><rect x="10.3" y="18" width="1.4" height="6" fill="#1f2937"/><rect x="4" y="24" width="14" height="'+alto+'" rx="2" fill="'+col+'" stroke="rgba(0,0,0,.2)"/><path d="M4 30q4 6 7 0t7 2" stroke="rgba(0,0,0,.12)" fill="none"/>');},
 calabaza:function(){return svg(74,64,'<ellipse class="cxt-halo" cx="37" cy="40" rx="36" ry="24" fill="#fb923c" opacity=".25"/><path d="M35 12q0-8 8-10l2 4q-5 2-4 8z" fill="#3f6212"/><ellipse cx="37" cy="38" rx="33" ry="24" fill="#ea580c"/><ellipse cx="37" cy="38" rx="20" ry="24" fill="#f97316"/><ellipse cx="37" cy="38" rx="8" ry="24" fill="#fb923c"/><g class="cxt-brillo" fill="#fde047"><path d="M20 30l9-6 2 9zM54 30l-9-6-2 9zM37 34l4 7h-8z"/><path d="M18 44q19 16 38 0l-5 1-3 5-4-4-4 5-3-5-4 5-4-5-3 4-3-5z"/></g>');},
 tumba:function(){return svg(54,66,'<path d="M6 64V26a21 21 0 0 1 42 0v38z" fill="#475569" stroke="#1e293b" stroke-width="2"/><path d="M27 18v24M18 27h18" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/><path d="M0 64h54" stroke="#14532d" stroke-width="4"/>');},
 fantasma:function(){return svg(50,60,'<path d="M5 56V26a20 20 0 0 1 40 0v30l-7-6-6 6-7-6-7 6-6-6z" fill="#f8fafc" opacity=".92"/><circle cx="18" cy="26" r="3.5" fill="#0f172a"/><circle cx="32" cy="26" r="3.5" fill="#0f172a"/><ellipse cx="25" cy="37" rx="4" ry="5" fill="#0f172a"/>',"cxt-flota");},
 flor:function(c,c2,tallo){c=c||"#f97316";c2=c2||"#fbbf24";var pet="";for(var i=0;i<12;i++)pet+='<ellipse cx="22" cy="8" rx="5" ry="9" fill="'+c+'" transform="rotate('+(i*30)+' 22 22)"/>';for(i=0;i<8;i++)pet+='<ellipse cx="22" cy="13" rx="3.6" ry="6.5" fill="'+c2+'" transform="rotate('+(i*45+20)+' 22 22)"/>';return svg(44,44+(tallo||0),(tallo?'<path d="M22 30v'+(tallo+12)+'" stroke="#15803d" stroke-width="3"/><path d="M22 '+(tallo+26)+'q-12-4-14-14q12 0 14 14zM22 '+(tallo+18)+'q12-4 14-14q-12 0-14 14z" fill="#16a34a"/>':"")+pet+'<circle cx="22" cy="22" r="5" fill="#b45309"/>',"cxt-mece");},
 tulipan:function(c){c=c||"#ec4899";return svg(30,70,'<path d="M15 26v42" stroke="#15803d" stroke-width="3"/><path d="M15 56q-12-6-12-20q11 4 12 20zM15 48q12-6 12-20q-11 4-12 20z" fill="#22c55e"/><path d="M4 8q4 6 5 0q3-8 6 0q3-8 6 0q1 6 5 0v10a11 11 0 0 1-22 0z" fill="'+c+'"/>',"cxt-mece");},
 calavera:function(){return svg(50,56,'<path d="M25 3C11 3 4 13 4 25c0 8 4 12 8 15v9h26v-9c4-3 8-7 8-15C46 13 39 3 25 3z" fill="#fff" stroke="#1f2937" stroke-width="2"/><circle cx="16" cy="25" r="7" fill="#1f2937"/><circle cx="34" cy="25" r="7" fill="#1f2937"/><circle cx="16" cy="25" r="3" fill="#f97316"/><circle cx="34" cy="25" r="3" fill="#ec4899"/><path d="M25 31l-3 6h6z" fill="#1f2937"/><path d="M15 43h20M19 40v8M25 40v8M31 40v8" stroke="#1f2937" stroke-width="1.6"/><path d="M25 8q-4 5 0 9q4-4 0-9z" fill="#a855f7"/><circle cx="12" cy="13" r="2" fill="#22c55e"/><circle cx="38" cy="13" r="2" fill="#22c55e"/>');},
 pan:function(){return svg(56,34,'<ellipse cx="28" cy="22" rx="26" ry="11" fill="#b45309"/><ellipse cx="28" cy="18" rx="22" ry="12" fill="#d97706"/><path d="M8 20q20-16 40 0M28 6v24" stroke="#fde68a" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="28" cy="10" r="5" fill="#fde68a"/>');},
 corona:function(c){c=c||"#fbbf24";return svg(56,44,'<path d="M4 38 2 12l13 12L28 4l13 20 13-12-2 26z" fill="'+c+'" stroke="#92400e" stroke-width="1.5" stroke-linejoin="round"/><rect x="4" y="34" width="48" height="7" rx="2" fill="#b45309"/><circle cx="28" cy="6" r="3.5" fill="#ef4444"/><circle cx="3" cy="12" r="3" fill="#38bdf8"/><circle cx="53" cy="12" r="3" fill="#22c55e"/><circle cx="16" cy="37" r="2" fill="#ef4444"/><circle cx="28" cy="37" r="2" fill="#38bdf8"/><circle cx="40" cy="37" r="2" fill="#22c55e"/>',"cxt-brilla");},
 corazon:function(c,s){c=c||"#f43f5e";s=s||40;return '<svg class="cxt-p cxt-late" width="'+s+'" height="'+s+'" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 36C4 24 2 14 8 8c5-5 11-2 12 3c1-5 7-8 12-3c6 6 4 16-12 28z" fill="'+c+'"/><path d="M11 11q-4 4-1 10" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".6"/></svg>';},
 carta:function(){return svg(54,40,'<rect x="2" y="4" width="50" height="34" rx="4" fill="#fff1f2" stroke="#fda4af"/><path d="M2 8l25 17L52 8" fill="none" stroke="#fda4af" stroke-width="2"/><path d="M27 30c-7-5-8-9-5-12c2-2 4-1 5 1c1-2 3-3 5-1c3 3 2 7-5 12z" fill="#e11d48"/>');},
 bandera:function(){return svg(110,150,'<rect x="8" y="6" width="5" height="144" rx="2" fill="#d4af37"/><circle cx="10.5" cy="6" r="5" fill="#fde047"/><g class="cxt-ondea"><path d="M13 14h30v52H13z" fill="#006847"/><path d="M43 14h30v52H43z" fill="#fff"/><path d="M73 14h30v52H73z" fill="#ce1126"/><circle cx="58" cy="40" r="8" fill="#8b5a2b"/><path d="M52 44q6 5 12 0" stroke="#15803d" stroke-width="2.4" fill="none"/></g>');},
 globos:function(cols){cols=cols||["#ef4444","#38bdf8","#facc15","#a855f7","#22c55e"];var g="",pos=[[26,26],[52,16],[78,28],[40,48],[66,50]];pos.forEach(function(p,i){g+='<path d="M'+p[0]+' '+(p[1]+18)+'Q'+(50+(i-2)*3)+' 100 52 140" stroke="rgba(255,255,255,.6)" fill="none"/><ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="15" ry="18" fill="'+cols[i%cols.length]+'"/><ellipse cx="'+(p[0]-5)+'" cy="'+(p[1]-6)+'" rx="3" ry="5" fill="#fff" opacity=".5"/>';});return svg(104,144,g,"cxt-flota");},
 pastel:function(){return svg(96,96,'<g class="cxt-llamas"><path class="cxt-llama" d="M28 6c4 5 4 8 0 12c-4-4-4-7 0-12z" fill="#fbbf24"/><path class="cxt-llama" d="M48 2c4 5 4 8 0 12c-4-4-4-7 0-12z" fill="#fbbf24"/><path class="cxt-llama" d="M68 6c4 5 4 8 0 12c-4-4-4-7 0-12z" fill="#fbbf24"/></g><rect x="26" y="18" width="4" height="16" fill="#38bdf8"/><rect x="46" y="14" width="4" height="20" fill="#f472b6"/><rect x="66" y="18" width="4" height="16" fill="#22c55e"/><rect x="16" y="34" width="64" height="24" rx="5" fill="#fef3c7"/><path d="M16 42q8 10 16 0t16 0 16 0 16 0v-4H16z" fill="#C9A84C"/><rect x="6" y="58" width="84" height="30" rx="6" fill="#1e293b" stroke="#C9A84C" stroke-width="2"/><path d="M6 68q10 10 21 0t21 0 21 0 21 0" stroke="#C9A84C" stroke-width="3" fill="none"/><rect x="2" y="88" width="92" height="6" rx="3" fill="#C9A84C"/>');},
 trofeo:function(){return svg(56,70,'<path d="M14 6h28v20a14 14 0 0 1-28 0z" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/><path d="M14 10H4q0 16 12 18M42 10h10q0 16-12 18" fill="none" stroke="#fbbf24" stroke-width="4"/><rect x="24" y="38" width="8" height="14" fill="#d97706"/><rect x="14" y="52" width="28" height="8" rx="2" fill="#92400e"/><rect x="10" y="60" width="36" height="7" rx="2" fill="#1f2937"/><path d="M28 12l2.5 5 5.5.6-4 3.8 1 5.4-5-2.8-5 2.8 1-5.4-4-3.8 5.5-.6z" fill="#fff7ed"/>',"cxt-brilla");},
 cubos:function(){return svg(84,62,'<rect x="2" y="30" width="30" height="30" rx="4" fill="#ef4444"/><rect x="34" y="30" width="30" height="30" rx="4" fill="#38bdf8"/><rect x="18" y="0" width="30" height="30" rx="4" fill="#facc15"/><text x="17" y="52" font-size="20" font-weight="900" fill="#fff" text-anchor="middle" font-family="system-ui">A</text><text x="49" y="52" font-size="20" font-weight="900" fill="#fff" text-anchor="middle" font-family="system-ui">B</text><text x="33" y="22" font-size="20" font-weight="900" fill="#7c2d12" text-anchor="middle" font-family="system-ui">C</text><circle cx="74" cy="50" r="10" fill="#22c55e"/><path d="M64 50q10-8 20 0" stroke="#fff" stroke-width="2" fill="none"/>');},
 ramo:function(){return svg(84,104,'<path d="M30 56l12 46 12-46z" fill="#fbcfe8" stroke="#f472b6"/><path d="M34 74h16" stroke="#e11d48" stroke-width="5" stroke-linecap="round"/><g><circle cx="22" cy="34" r="14" fill="#e11d48"/><path d="M22 26q8 4 0 14q-8-8 0-14z" fill="#9f1239"/><circle cx="60" cy="34" r="14" fill="#f43f5e"/><path d="M60 26q8 4 0 14q-8-8 0-14z" fill="#be123c"/><circle cx="41" cy="20" r="16" fill="#fb7185"/><path d="M41 10q10 6 0 18q-10-10 0-18z" fill="#e11d48"/><path d="M8 50q10-2 16 8M76 50q-10-2-16 8" stroke="#16a34a" stroke-width="5" stroke-linecap="round" fill="none"/></g>',"cxt-mece");},
 manzana:function(){return svg(44,50,'<path d="M22 14q2-10 10-12" stroke="#78350f" stroke-width="3" fill="none"/><path d="M24 10q8-8 14-2q-6 8-14 2z" fill="#22c55e"/><path d="M22 14c-12-8-20 2-20 14c0 12 8 20 14 20c3 0 4-2 6-2s3 2 6 2c6 0 14-8 14-20c0-12-8-22-20-14z" fill="#dc2626"/><path d="M9 22q-3 6 0 12" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/>');},
 libros:function(){return svg(80,60,'<rect x="4" y="44" width="72" height="14" rx="3" fill="#2563eb"/><rect x="10" y="47" width="60" height="8" fill="#eff6ff"/><rect x="10" y="29" width="62" height="14" rx="3" fill="#dc2626"/><rect x="16" y="32" width="52" height="8" fill="#fef2f2"/><rect x="6" y="14" width="66" height="14" rx="3" fill="#16a34a"/><rect x="12" y="17" width="56" height="8" fill="#f0fdf4"/><rect x="14" y="0" width="54" height="13" rx="3" fill="#C9A84C"/><rect x="20" y="3" width="44" height="7" fill="#fffbeb"/>');},
 pizarra:function(txt){return svg(150,96,'<rect x="3" y="3" width="144" height="78" rx="6" fill="#14532d" stroke="#92400e" stroke-width="6"/><text x="75" y="38" font-size="17" font-weight="800" fill="#f8fafc" text-anchor="middle" font-family="system-ui,sans-serif">'+(txt||"¡Gracias,")+'</text><text x="75" y="62" font-size="17" font-weight="800" fill="#fde047" text-anchor="middle" font-family="system-ui,sans-serif">maestros!</text><rect x="40" y="84" width="70" height="6" rx="3" fill="#92400e"/><rect x="96" y="80" width="18" height="5" rx="2" fill="#fff"/>');},
 birrete:function(){return svg(84,64,'<path d="M42 4 2 22l40 18 40-18z" fill="#1e293b" stroke="#C9A84C" stroke-width="2" stroke-linejoin="round"/><path d="M18 30v16q24 14 48 0V30L42 41z" fill="#0f172a" stroke="#C9A84C" stroke-width="1.5"/><path d="M70 26v24" stroke="#C9A84C" stroke-width="2.5"/><circle cx="70" cy="54" r="5" fill="#C9A84C"/>',"cxt-flota");},
 lapiz:function(){return svg(20,84,'<rect x="4" y="4" width="12" height="10" rx="3" fill="#f472b6"/><rect x="4" y="13" width="12" height="5" fill="#94a3b8"/><rect x="4" y="18" width="12" height="48" fill="#facc15"/><path d="M4 66h12l-6 16z" fill="#fde68a"/><path d="M8 76h4l-2 6z" fill="#1f2937"/>');},
 corbata:function(){return svg(40,92,'<path d="M12 2h16l3 12-11 8L9 14z" fill="#1d4ed8"/><path d="M20 20l11 46-11 24L9 66z" fill="#2563eb"/><path d="M14 36l12 8M12 50l15 10M12 64l12 8" stroke="#93c5fd" stroke-width="3"/>',"cxt-mece");},
 balon:function(){return svg(44,44,'<circle cx="22" cy="22" r="20" fill="#fff" stroke="#111827" stroke-width="2"/><path d="M22 12l9 7-3.5 10h-11L13 19z" fill="#111827"/><path d="M22 12V3M31 19l9-3M27.500 29l6 8M16.500 29l-6 8M13 19l-9-3" stroke="#111827" stroke-width="2"/>');},
 campana:function(){return svg(70,84,'<rect x="6" y="2" width="58" height="8" rx="3" fill="#78350f"/><path d="M32 10h6v8h-6z" fill="#78350f"/><g class="cxt-campana"><path d="M35 16c-16 0-20 16-20 30c0 8-4 12-8 16h56c-4-4-8-8-8-16c0-14-4-30-20-30z" fill="#d4af37" stroke="#92400e" stroke-width="2"/><path d="M19 52h32" stroke="#92400e" stroke-width="2"/><circle cx="35" cy="68" r="6" fill="#92400e"/></g>');},
 cactus:function(){return svg(60,92,'<path d="M24 90V22a8 8 0 0 1 16 0v68z" fill="#15803d"/><path d="M24 62H14a8 8 0 0 1-8-8V40a5 5 0 0 1 10 0v12h8zM40 50h8V34a5 5 0 0 1 10 0v18a8 8 0 0 1-8 8H40z" fill="#16a34a"/><path d="M32 20v66" stroke="#14532d" stroke-width="1.5" stroke-dasharray="2 6"/><circle cx="32" cy="14" r="5" fill="#f472b6"/>');},
 sombrero:function(){return svg(104,56,'<ellipse cx="52" cy="42" rx="50" ry="12" fill="#b45309"/><ellipse cx="52" cy="40" rx="50" ry="10" fill="#d97706"/><path d="M30 40q2-36 22-36t22 36z" fill="#b45309"/><path d="M30 36q22 8 44 0" stroke="#ce1126" stroke-width="5" fill="none"/><path d="M8 42q44 14 88 0" stroke="#fde68a" stroke-width="2" stroke-dasharray="5 5" fill="none"/>');},
 tren:function(){return svg(150,74,'<g class="cxt-humo" fill="#e2e8f0" opacity=".7"><circle cx="118" cy="8" r="7"/><circle cx="106" cy="4" r="5"/></g><rect x="112" y="16" width="12" height="18" fill="#1f2937"/><rect x="62" y="30" width="76" height="26" rx="4" fill="#292524"/><rect x="62" y="14" width="34" height="42" rx="3" fill="#44403c"/><rect x="68" y="20" width="22" height="14" rx="2" fill="#fde68a"/><rect x="4" y="26" width="52" height="30" rx="3" fill="#7c2d12"/><rect x="10" y="32" width="14" height="10" fill="#fde68a"/><rect x="34" y="32" width="14" height="10" fill="#fde68a"/><path d="M138 48l10 8h-10z" fill="#dc2626"/><g fill="#0c0a09" stroke="#a8a29e" stroke-width="2"><circle cx="18" cy="60" r="9"/><circle cx="44" cy="60" r="9"/><circle cx="78" cy="60" r="11"/><circle cx="104" cy="60" r="11"/><circle cx="128" cy="62" r="8"/></g><path d="M0 71h150" stroke="#78716c" stroke-width="3"/>');},
 mariposa:function(c){c=c||"#a855f7";return svg(40,32,'<g class="cxt-alas"><path d="M20 16C12 0 0 2 2 12c1 8 10 8 18 4z" fill="'+c+'"/><path d="M20 16c-6 12-16 12-15 5c1-5 8-6 15-5z" fill="'+c+'" opacity=".8"/></g><g class="cxt-alas cxt-alas-d"><path d="M20 16C28 0 40 2 38 12c-1 8-10 8-18 4z" fill="'+c+'"/><path d="M20 16c6 12 16 12 15 5c-1-5-8-6-15-5z" fill="'+c+'" opacity=".8"/></g><rect x="19" y="8" width="2" height="18" rx="1" fill="#1f2937"/>',"cxt-flota");},
 reloj:function(){return '<div class="cxt-p cxt-anio"><b class="cxt-anio-n"></b><span class="cxt-anio-c"></span></div>';},
 luna:function(){return svg(84,84,'<circle class="cxt-halo" cx="42" cy="42" r="40" fill="#fde68a" opacity=".18"/><circle cx="42" cy="42" r="26" fill="#fef3c7"/><circle cx="34" cy="34" r="5" fill="#fde68a"/><circle cx="50" cy="48" r="7" fill="#fde68a"/><path d="M22 40q6-8 12-2q6-6 12 0q-8 0-12 6q-4-6-12-4z" fill="#0f172a"/>');},
 liston:function(txt){return '<div class="cxt-p cxt-liston">'+txt+'</div>';}
};

/* ---------- ADORNOS SUPERIORES ---------- */
function luces(){var h='<svg class="cxt-cable" viewBox="0 0 1000 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4Q125 30 250 6T500 6T750 6T1000 4" fill="none" stroke="#14532d" stroke-width="2.2"/></svg><div class="cxt-focos">',c=["#ef4444","#facc15","#22c55e","#38bdf8","#f472b6","#fb923c"];for(var i=0;i<22;i++)h+='<i style="--c:'+c[i%c.length]+';--y:'+(6+Math.round(13*Math.abs(Math.sin(i/22*Math.PI*4))))+'px;animation-delay:'+(i%4*.32).toFixed(2)+'s"></i>';return '<div class="cxt-luces">'+h+'</div></div>';}
function papel(cols){var h="";for(var i=0;i<14;i++)h+='<b style="--c:'+cols[i%cols.length]+';animation-delay:'+(i*.16).toFixed(2)+'s"><svg viewBox="0 0 60 44" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--c)" fill-rule="evenodd" d="M0 0h60v34l-6 10-6-10-6 10-6-10-6 10-6-10-6 10-6-10-6 10-6-10zM30 6l6 8-6 8-6-8zM12 10a4 4 0 1 0 .1 0zM48 10a4 4 0 1 0 .1 0zM14 24h8v5h-8zM38 24h8v5h-8zM27 27h6v5h-6z"/></svg></b>';return '<div class="cxt-papel">'+h+'</div>';}
function banderines(cols){var h="";for(var i=0;i<18;i++)h+='<b style="--c:'+cols[i%cols.length]+';animation-delay:'+(i*.13).toFixed(2)+'s"></b>';return '<div class="cxt-banderines">'+h+'</div>';}
function telaranas(){var w='<svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="rgba(226,232,240,.55)" stroke-width="1.4"><path d="M0 0L120 30M0 0L96 78M0 0L52 110M0 0L14 120"/><path d="M40 10q-2 14-14 24M72 18q-6 26-34 44M104 26q-10 40-60 66"/></g></svg>';return '<div class="cxt-tela cxt-tela-i">'+w+'</div><div class="cxt-tela cxt-tela-d">'+w+'</div>';}

/* ---------- SUELOS ---------- */
function suelo(tipo){
  var paths={
    nieve:'<path d="M0 60V26q60-22 130-6t150-4 140 8 160-12 150 10 130-8 140 6V60z" fill="#e2e8f0"/><path d="M0 60V34q70-18 150-4t160-6 150 8 170-10 140 8 110-6 120 4V60z" fill="#fff"/>',
    pasto:'<path d="M0 60V30q100-14 250-4t250-2 250 2 250-4V60z" fill="#15803d"/><path d="M0 60V40q120-10 250-2t250-4 250 4 250-2V60z" fill="#22c55e"/>',
    tierra:'<path d="M0 60V32q160-12 330-2t340-6 330 6V60z" fill="#431407"/><path d="M0 60V42q200-8 400 0t600-4V60z" fill="#7c2d12"/>',
    noche:'<path d="M0 60V34q120-16 260-4t260-8 240 6 240-4V60z" fill="#1a0f2e"/><path d="M0 60V44q200-10 500 0t500-4V60z" fill="#0f0a1c"/>',
    ciudad:'<path fill="#0b1020" d="M0 60V30h40v-12h30v20h30V14h44v24h26V26h36v14h30V8h40v30h34V22h44v18h30V30h36V12h40v28h30V20h44v20h34V28h40V10h36v30h40V24h44v16h30V32h38V16h40v44z"/><g fill="#fde68a" opacity=".8"><rect x="112" y="22" width="4" height="4"/><rect x="124" y="30" width="4" height="4"/><rect x="258" y="16" width="4" height="4"/><rect x="270" y="26" width="4" height="4"/><rect x="474" y="20" width="4" height="4"/><rect x="560" y="28" width="4" height="4"/><rect x="696" y="18" width="4" height="4"/><rect x="760" y="34" width="4" height="4"/><rect x="842" y="24" width="4" height="4"/><rect x="930" y="30" width="4" height="4"/></g>',
    sobrio:'<path d="M0 60V46h1000v14z" fill="rgba(148,163,184,.28)"/>',
    rosa:'<path d="M0 60V36q125-18 250 0t250 0 250 0 250 0V60z" fill="#9f1239" opacity=".85"/>',
    fiesta:'<path d="M0 60V40q250-14 500 0t500 0V60z" fill="#1e293b"/><path d="M0 44q250-14 500 0t500 0" fill="none" stroke="#C9A84C" stroke-width="3"/>'
  };
  return '<svg class="cxt-suelo" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">'+(paths[tipo]||"")+'</svg>';
}

/* ---------- ESCENAS (una por fecha) ----------
   cielo: partículas del canvas · arriba: adorno superior · suelo · izq/der: piezas en las esquinas */
var MX=["#006847","#ffffff","#ce1126"];
var ESC={
 navidad:{cielo:[{t:"nieve",n:1}],arriba:luces,suelo:"nieve",izq:function(){return P.arbol()+P.regalo("#dc2626","#fde047")+P.regalo("#2563eb","#f8fafc");},der:function(){return P.regalo("#16a34a","#fca5a5")+P.muneco();}},
 anonuevo:{cielo:[{t:"fuegos",cols:["#facc15","#38bdf8","#f472b6","#ffffff","#a3e635"]},{t:"glifo",n:.25,g:["✨","⭐"]}],arriba:function(){return banderines(["#facc15","#f8fafc","#C9A84C","#38bdf8"]);},suelo:"ciudad",izq:function(){return P.reloj();},der:function(){return P.globos(["#facc15","#f8fafc","#C9A84C","#38bdf8","#f472b6"]);}},
 reyes:{cielo:[{t:"glifo",n:.45,g:["⭐","✨","🌟"]},{t:"fuegos",cols:["#facc15","#f8fafc","#C9A84C"],lento:1}],arriba:function(){return '<div class="cxt-belen">'+svg(90,90,'<path class="cxt-estrella" d="M45 4l7 30 34 11-34 11-7 30-7-30L4 45l34-11z" fill="#fde047"/><circle cx="45" cy="45" r="9" fill="#fff"/>')+'</div>';},suelo:"noche",izq:function(){return P.corona("#fbbf24")+P.corona("#e5e7eb")+P.corona("#f59e0b");},der:function(){return P.regalo("#7c3aed","#fde047")+P.regalo("#dc2626","#f8fafc")+P.reloj();}},
 sanvalentin:{cielo:[{t:"sube",n:.7,g:["💖","💕","💗","💌"]}],arriba:function(){return banderines(["#f43f5e","#fda4af","#fff1f2","#e11d48"]);},suelo:"rosa",izq:function(){return P.corazon("#e11d48",62)+P.corazon("#fb7185",40)+P.carta();},der:function(){return P.ramo()+P.corazon("#f43f5e",46);}},
 bandera:{cielo:[{t:"confeti",n:.8,cols:MX}],arriba:function(){return banderines(MX);},suelo:"pasto",izq:function(){return P.bandera();},der:function(){return P.liston("24 de febrero")+P.cactus();}},
 primavera:{cielo:[{t:"petalo",n:.8,cols:["#f9a8d4","#fbcfe8","#fde68a","#ffffff"]},{t:"glifo",n:.12,g:["🦋","🐝"]}],arriba:null,suelo:"pasto",izq:function(){return P.tulipan("#ec4899")+P.flor("#facc15","#fde68a",34)+P.tulipan("#f97316")+P.mariposa("#a855f7");},der:function(){return P.mariposa("#38bdf8")+P.tulipan("#a855f7")+P.flor("#f472b6","#fbcfe8",28)+P.tulipan("#ef4444");}},
 aniversario:{cielo:[{t:"confeti",n:.9,cols:["#C9A84C","#22c55e","#f8fafc","#facc15"]}],arriba:function(){return banderines(["#C9A84C","#22c55e","#f8fafc","#facc15"]);},suelo:"fiesta",izq:function(){return P.pastel()+P.trofeo();},der:function(){return P.regalo("#C9A84C","#14532d")+P.globos(["#C9A84C","#22c55e","#facc15","#f8fafc","#16a34a"]);},esp:{cielo:[{t:"confeti",n:.9,cols:["#C9A84C","#22c55e","#f8fafc","#facc15"]},{t:"fuegos",cols:["#C9A84C","#22c55e","#facc15","#ffffff"]}]}},
 nino:{cielo:[{t:"sube",n:.6,g:["🎈","🎈","🪁","🫧"]},{t:"confeti",n:.4,cols:["#ef4444","#38bdf8","#facc15","#22c55e","#a855f7"]}],arriba:function(){return banderines(["#ef4444","#38bdf8","#facc15","#22c55e","#a855f7"]);},suelo:"pasto",izq:function(){return P.globos()+P.cubos();},der:function(){return P.cubos()+P.globos(["#f472b6","#22c55e","#fb923c","#38bdf8","#facc15"]);}},
 madres:{cielo:[{t:"petalo",n:.8,cols:["#fb7185","#fda4af","#fecdd3","#f43f5e"]}],arriba:null,suelo:"rosa",izq:function(){return P.ramo()+P.corazon("#f43f5e",44);},der:function(){return P.liston("10 de mayo")+P.flor("#f472b6","#fbcfe8",30)+P.flor("#e11d48","#fda4af",22);}},
 maestro:{cielo:[{t:"glifo",n:.4,g:["⭐","✏️","📐","🍎"]}],arriba:null,suelo:"fiesta",izq:function(){return P.pizarra()+P.manzana();},der:function(){return P.lapiz()+P.libros()+P.manzana();}},
 estudiante:{cielo:[{t:"glifo",n:.35,g:["🎓","⭐","📚"]},{t:"confeti",n:.4,cols:["#818cf8","#C9A84C","#f8fafc"]}],arriba:function(){return banderines(["#818cf8","#C9A84C","#f8fafc","#22c55e"]);},suelo:"fiesta",izq:function(){return P.libros()+P.birrete();},der:function(){return P.lapiz()+P.trofeo();}},
 padres:{cielo:[{t:"glifo",n:.35,g:["⭐","⚽","🏆"]}],arriba:function(){return banderines(["#1d4ed8","#38bdf8","#f8fafc","#C9A84C"]);},suelo:"pasto",izq:function(){return P.corbata()+P.trofeo();},der:function(){return P.balon()+P.regalo("#1d4ed8","#facc15");}},
 independencia:{cielo:[{t:"fuegos",cols:["#22c55e","#ffffff","#ef4444"]},{t:"confeti",n:.6,cols:MX}],arriba:function(){return papel(MX);},suelo:"tierra",izq:function(){return P.campana()+P.cactus();},der:function(){return P.sombrero()+P.bandera();}},
 sismos:{cielo:[],arriba:null,suelo:"sobrio",izq:function(){return P.vela(40)+P.vela(54)+P.vela(34);},der:function(){return P.liston("19 de septiembre · Memoria y Prevención")+P.vela(48)+P.vela(36);}},
 halloween:{cielo:[{t:"vuela",n:.25,g:["🦇"]},{t:"glifo",n:.3,g:["🍂","🍬","🕷️"]},{t:"niebla"}],arriba:telaranas,suelo:"noche",izq:function(){return P.tumba()+P.calabaza()+P.fantasma();},der:function(){return P.luna()+P.calabaza()+P.tumba();}},
 muertos:{cielo:[{t:"petalo",n:.9,cols:["#f97316","#fb923c","#fbbf24","#f59e0b"]},{t:"luciernaga",n:.2}],arriba:function(){return papel(["#f97316","#a855f7","#ec4899","#facc15","#22c55e","#38bdf8"]);},suelo:"tierra",izq:function(){return P.vela(52,"#fde68a")+P.calavera()+P.flor()+P.flor("#fb923c","#fde047")+P.vela(34,"#fbcfe8");},der:function(){return P.flor()+P.pan()+P.vela(44,"#ddd6fe")+P.flor("#f59e0b","#fde047")+P.calavera();}},
 revolucion:{cielo:[{t:"confeti",n:.45,cols:MX}],arriba:function(){return banderines(MX);},suelo:"tierra",izq:function(){return P.cactus()+P.sombrero();},der:function(){return P.liston("20 de noviembre")+P.tren();}}
};

/* ---------- CANVAS DE PARTÍCULAS ---------- */
var cv=null,cx=null,parts=[],bursts=[],raf=0,W=0,H=0,DPR=1,lastT=0,nextBurst=0,cfgCielo=[],tope=0;
function tam(){if(!cv)return;DPR=Math.min(window.devicePixelRatio||1,1.5);W=window.innerWidth;H=window.innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);cx.setTransform(DPR,0,0,DPR,0,0);}
function nueva(c,ini){
  var p={t:c.t,x:R(0,W),y:ini?R(0,H):-20,vx:0,vy:0,s:1,r:R(0,6.28),vr:R(-.02,.02),a:R(.55,1),ph:R(0,6.28)};
  if(c.t==="nieve"){p.s=R(1.4,4.2);p.vy=R(.5,1.5)*(.6+p.s/4);p.vx=R(-.3,.3);}
  else if(c.t==="glifo"){p.g=pick(c.g);p.s=R(14,24);p.vy=R(.5,1.2);p.vx=R(-.25,.25);}
  else if(c.t==="sube"){p.g=pick(c.g);p.s=R(16,28);p.vy=-R(.5,1.2);p.y=ini?R(0,H):H+24;p.vr=R(-.006,.006);p.r=R(-.2,.2);}
  else if(c.t==="confeti"){p.c=pick(c.cols);p.s=R(5,9);p.vy=R(.9,2);p.vx=R(-.5,.5);p.vr=R(-.12,.12);}
  else if(c.t==="petalo"){p.c=pick(c.cols);p.s=R(5,10);p.vy=R(.5,1.3);p.vx=R(-.4,.4);p.vr=R(-.04,.04);}
  else if(c.t==="luciernaga"){p.s=R(1.5,3);p.y=R(H*.3,H*.9);p.vx=R(-.25,.25);p.vy=R(-.2,.2);}
  else if(c.t==="vuela"){p.g=pick(c.g);p.s=R(20,30);p.dir=Math.random()<.5?1:-1;p.x=p.dir>0?-30:W+30;if(ini)p.x=R(0,W);p.y=R(H*.06,H*.5);p.vx=p.dir*R(1,2.2);p.vy=0;}
  return p;
}
function sembrar(){
  parts=[];bursts=[];
  var movil=W<640;tope=movil?34:70;
  cfgCielo.forEach(function(c){
    if(c.t==="fuegos"||c.t==="niebla")return;
    var n=Math.round(tope*(c.n||.5));for(var i=0;i<n;i++)parts.push(nueva(c,true));
    c._n=n;
  });
  if(parts.length>tope)parts.length=tope; /* límite estricto de partículas */
}
function estallar(c){
  var x=R(W*.1,W*.9),y=R(H*.1,H*.45),col=pick(c.cols),n=W<640?18:28,b=[];
  for(var i=0;i<n;i++){var a=i/n*6.283+R(-.1,.1),v=R(1.6,3.4);b.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:col});}
  bursts.push(b);
}
function cuadro(t){
  raf=requestAnimationFrame(cuadro);
  if(t-lastT<33)return; /* ~30 cuadros por segundo: fluido y ligero */
  var dt=Math.min((t-lastT)/16.7,3);lastT=t;
  cx.clearRect(0,0,W,H);
  var i,p;
  for(i=0;i<parts.length;i++){
    p=parts[i];p.ph+=.02*dt;p.r+=p.vr*dt;
    p.x+=(p.vx+(p.t==="vuela"?0:Math.sin(p.ph)*.35))*dt;p.y+=(p.vy+(p.t==="vuela"?Math.sin(p.ph*2)*.8:0))*dt;
    if(p.t==="luciernaga"){p.a=.35+.65*Math.abs(Math.sin(p.ph*1.6));if(p.x<0||p.x>W)p.vx*=-1;if(p.y<H*.2||p.y>H*.95)p.vy*=-1;}
    else if(p.y>H+30||p.y<-40||p.x<-50||p.x>W+50){var c=null;for(var k=0;k<cfgCielo.length;k++)if(cfgCielo[k].t===p.t){c=cfgCielo[k];if(!c.g||c.g.indexOf(p.g)>=0)break;}if(c)parts[i]=p=nueva(c,false);}
    cx.globalAlpha=p.a;
    if(p.t==="nieve"){cx.fillStyle="#fff";cx.beginPath();cx.arc(p.x,p.y,p.s,0,6.283);cx.fill();}
    else if(p.t==="luciernaga"){cx.fillStyle="#fde68a";cx.shadowColor="#fbbf24";cx.shadowBlur=10;cx.beginPath();cx.arc(p.x,p.y,p.s,0,6.283);cx.fill();cx.shadowBlur=0;}
    else if(p.t==="confeti"){cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2*Math.abs(Math.cos(p.ph*3))+1);cx.restore();}
    else if(p.t==="petalo"){cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.beginPath();cx.ellipse(0,0,p.s,p.s*.55,0,0,6.283);cx.fill();cx.restore();}
    else{cx.save();cx.translate(p.x,p.y);if(p.t==="vuela"){if(p.dir<0)cx.scale(-1,1);}else cx.rotate(p.t==="sube"?Math.sin(p.ph)*.15:p.r);cx.font=p.s+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';cx.textAlign="center";cx.textBaseline="middle";cx.fillText(p.g,0,0);cx.restore();}
  }
  /* fuegos artificiales */
  var fc=null;for(i=0;i<cfgCielo.length;i++)if(cfgCielo[i].t==="fuegos")fc=cfgCielo[i];
  if(fc){
    if(t>nextBurst&&bursts.length<3){estallar(fc);nextBurst=t+R(700,1700)*(fc.lento?2.6:1);}
    for(i=bursts.length-1;i>=0;i--){
      var b=bursts[i],viva=false;
      for(var j=0;j<b.length;j++){var s=b[j];s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=.035*dt;s.vx*=.985;s.l-=.014*dt;if(s.l>0){viva=true;cx.globalAlpha=Math.max(s.l,0);cx.fillStyle=s.c;cx.beginPath();cx.arc(s.x,s.y,2.1,0,6.283);cx.fill();cx.globalAlpha=Math.max(s.l*.35,0);cx.beginPath();cx.arc(s.x-s.vx*2.5,s.y-s.vy*2.5,1.5,0,6.283);cx.fill();}}
      if(!viva)bursts.splice(i,1);
    }
  }
  cx.globalAlpha=1;
}
function arrancar(){if(raf||!cv||document.hidden)return;lastT=performance.now();raf=requestAnimationFrame(cuadro);}
function parar(){if(raf){cancelAnimationFrame(raf);raf=0;}}

/* ---------- MONTAJE ---------- */
var raiz=null,chip=null,actual=null,forzado,excluir=null,relojIv=0,oculto=false;
function quitar(){parar();if(relojIv){clearInterval(relojIv);relojIv=0;}if(raiz){raiz.remove();raiz=null;}if(chip){chip.remove();chip=null;}cv=cx=null;parts=[];bursts=[];document.documentElement.removeAttribute("data-cx-tema");}
function pintarChip(t){
  if(chip)chip.remove();
  chip=document.createElement("div");chip.id="cxtChip";chip.className="cxt-chip";
  var on=encendido();
  chip.innerHTML='<span class="cxt-chip-s"><i>'+t.ico+'</i> '+t._saludo+'</span><button type="button" class="cxt-chip-b" aria-pressed="'+on+'" title="Encender o apagar los efectos de temporada">✨ Efectos: '+(on?"sí":"no")+'</button><button type="button" class="cxt-chip-x" aria-label="Ocultar este aviso">✕</button>';
  chip.querySelector(".cxt-chip-b").onclick=function(){try{localStorage.setItem(KEY,encendido()?"off":"on");}catch(e){}actual=null;revisar();};
  chip.querySelector(".cxt-chip-x").onclick=function(){chip.classList.add("cxt-chip-min");};
  document.body.appendChild(chip);
  setTimeout(function(){if(chip)chip.classList.add("cxt-chip-min");},6000);
}
function actualizarReloj(){
  if(!raiz)return;var f=hoyMX(),n=raiz.querySelectorAll(".cxt-anio-n"),c=raiz.querySelectorAll(".cxt-anio-c");if(!n.length)return;
  var txtN,txtC;
  if(f.m===12){var seg=((31-f.d)*86400)+((23-f.h)*3600)+((59-f.mi)*60)+(60-f.s),d=Math.floor(seg/86400),h=Math.floor(seg%86400/3600),m=Math.floor(seg%3600/60),s=seg%60;txtN=String(f.y+1);txtC=d>0?("Faltan "+d+" d "+h+" h "+m+" min"):("Faltan "+(h<10?"0":"")+h+":"+(m<10?"0":"")+m+":"+(s<10?"0":"")+s);}
  else{txtN=String(f.y);txtC="¡Feliz Año Nuevo!";}
  for(var i=0;i<n.length;i++){n[i].textContent=txtN;c[i].textContent=txtC;}
}
function montar(t){
  quitar();
  if(!t)return;
  var f=hoyMX(),esEsp=t.esp&&f.m===t.esp[0]&&f.d===t.esp[1]&&forzado===undefined;
  t._saludo=esEsp&&t.saludoEsp?t.saludoEsp:t.saludo;
  var e=ESC[t.id];if(!e)return;
  pintarChip(t);
  if(!encendido())return;
  document.documentElement.setAttribute("data-cx-tema",t.id);
  raiz=document.createElement("div");raiz.id="cxtRaiz";raiz.className="cxt-raiz cxt-"+t.id+(t.sobrio?" cxt-sobrio":"");raiz.setAttribute("aria-hidden","true");
  raiz.style.setProperty("--cxt-glow",t.glow||"#C9A84C");
  var html='<div class="cxt-velo"></div>';
  if(e.arriba)html+='<div class="cxt-arriba">'+e.arriba()+'</div>';
  var tieneNiebla=false;(e.cielo||[]).forEach(function(c){if(c.t==="niebla")tieneNiebla=true;});
  if(tieneNiebla)html+='<div class="cxt-niebla"></div>';
  html+='<div class="cxt-abajo">'+suelo(e.suelo)+'<div class="cxt-izq">'+(e.izq?e.izq():"")+'</div><div class="cxt-der">'+(e.der?e.der():"")+'</div></div>';
  raiz.innerHTML=html;
  cfgCielo=(esEsp&&e.esp&&e.esp.cielo)?e.esp.cielo:(e.cielo||[]);
  if(cfgCielo.length&&!reducido()&&!t.sobrio){
    cv=document.createElement("canvas");cv.className="cxt-cielo";raiz.insertBefore(cv,raiz.firstChild.nextSibling);cx=cv.getContext("2d");
  }
  document.body.appendChild(raiz);
  if(cv){tam();sembrar();arrancar();}
  if(raiz.querySelector(".cxt-anio")){actualizarReloj();relojIv=setInterval(actualizarReloj,1000);}
  aplicarOculto();
}
/* Los adornos de arriba se cuelgan DEBAJO de la barra de navegación (si está a la vista) */
function ajustarArriba(){
  if(!raiz)return;var ar=raiz.querySelector(".cxt-arriba");if(!ar)return;
  var top=0;try{var n=document.querySelector("nav");if(n){var r=n.getBoundingClientRect(),st=getComputedStyle(n);if(st.display!=="none"&&st.visibility!=="hidden"&&r.height>0&&r.top<120&&r.bottom>0&&r.bottom<200)top=Math.round(r.bottom);}}catch(e){}
  ar.style.top=top+"px";
}
var scT=0;window.addEventListener("scroll",function(){if(scT)return;scT=setTimeout(function(){scT=0;ajustarArriba();},120);},{passive:true});
function aplicarOculto(){
  ajustarArriba();
  var o=false;try{o=!!(excluir&&excluir());}catch(e){}
  oculto=o;
  if(raiz)raiz.style.display=o?"none":"";
  if(chip)chip.style.display=o?"none":"";
  if(o)parar();else arrancar();
}
function revisar(){
  var t;
  if(forzado!==undefined)t=forzado?porId(forzado):null;
  else t=temaDe(hoyMX());
  var id=t?t.id+"|"+hoyMX().d+"|"+encendido():"";
  if(id!==actual){actual=id;montar(t);}
  else aplicarOculto();
}
window.addEventListener("resize",function(){if(cv){tam();sembrar();}});
document.addEventListener("visibilitychange",function(){if(document.hidden)parar();else if(!oculto)arrancar();});

window.CXTemas={
  version:"1.0-2027",
  lista:TEMAS,
  hoy:function(){return temaDe(hoyMX());},
  probar:function(id){forzado=(id===undefined)?undefined:id;actual=null;revisar();return id?porId(id):null;},
  auto:function(){forzado=undefined;actual=null;revisar();},
  /* excluir: función que devuelve true cuando NO deben verse efectos (juegos, exámenes, batallas, idiomas…) */
  configurar:function(o){if(o&&typeof o.excluir==="function")excluir=o.excluir;revisar();},
  revisar:revisar
};
function inicio(){
  try{var q=new URLSearchParams(location.search).get("tema");if(q)forzado=(q==="no"?null:q);}catch(e){}
  revisar();
  setInterval(revisar,1500);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",inicio);else inicio();
})();
