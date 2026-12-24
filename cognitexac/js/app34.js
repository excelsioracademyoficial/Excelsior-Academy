/* ===== CognitExAc v45 · CognIdiomas 2.0 =====
   3 niveles (Básico A1–A2 · Intermedio B1–B2 · Avanzado C1) × 200 sesiones cada uno.
   1 sesión nueva por día. Cada sesión mezcla vocabulario, frases y diálogos reales del día a día
   con ejercicios progresivos: reconocer → escuchar → armar → completar → responder → escribir → dictado → hablar.
   Repaso espaciado de unidades anteriores, examen al final de cada unidad y reto acumulado cada 25 sesiones.
   Los datos de cada idioma viven en app35.js … app41.js (CI45.LANG).
*/
(function(){
"use strict";
if(window.__cxV45ci)return;window.__cxV45ci=true;

var CI45=window.CI45=window.CI45||{};
CI45.LANG=CI45.LANG||{};
var SESS=200;
var LEVELS=[
 {n:"Básico",cefr:"A1–A2",e:"🌱",col:"#22c55e",desc:"Sobrevive y conversa en situaciones cotidianas."},
 {n:"Intermedio",cefr:"B1–B2",e:"🚀",col:"#38bdf8",desc:"Viaja, trabaja y resuelve problemas reales."},
 {n:"Avanzado",cefr:"C1",e:"🏆",col:"#facc15",desc:"Negocia, argumenta y domina matices del idioma."}
];
CI45.LEVELS=LEVELS;

/* ---------- Base en español: 3 niveles × 12 unidades (5 palabras, 5 frases, 4 líneas de diálogo) ---------- */
CI45.ES=[
 [
  {t:"Saludos y presentaciones",e:"👋",ctx:"Conoces a alguien nuevo en la escuela.",w:["Hola","Buenos días","Gracias","Por favor","Mucho gusto"],s:["Me llamo Ana.","¿Cómo te llamas?","Soy de México.","¿Cómo estás?","Estoy bien, gracias."],d:["¡Hola! ¿Cómo te llamas?","Me llamo Luis. ¿Y tú?","Soy Ana. Mucho gusto.","Mucho gusto, Ana."]},
  {t:"Números, edad y teléfono",e:"🔢",ctx:"Te piden tus datos para registrarte.",w:["uno","dos","tres","diez","veinte"],s:["Tengo quince años.","¿Cuántos años tienes?","Mi número es cinco, cinco, dos.","Son tres pesos.","Tengo dos hermanos."],d:["¿Cuántos años tienes?","Tengo dieciséis años.","¿Cuál es tu número de teléfono?","Es cinco, cinco, uno, dos."]},
  {t:"Familia y personas",e:"👨‍👩‍👧",ctx:"Le enseñas una foto familiar a un amigo.",w:["madre","padre","hermano","hermana","amigo"],s:["Ella es mi madre.","Mi padre trabaja mucho.","Tengo una hermana menor.","Mi amigo es muy amable.","Vivo con mi familia."],d:["¿Quién es él?","Es mi hermano mayor.","¿Cómo se llama?","Se llama Pedro."]},
  {t:"En la cafetería",e:"☕",ctx:"Pides el desayuno en una cafetería.",w:["café","agua","pan","la cuenta","leche"],s:["Quiero un café, por favor.","¿Tiene agua sin gas?","La cuenta, por favor.","Un pan dulce, por favor.","¿Cuánto cuesta el café?"],d:["Buenos días, ¿qué desea?","Un café con leche, por favor.","¿Algo más?","No, gracias. La cuenta, por favor."]},
  {t:"De compras",e:"🛍️",ctx:"Buscas zapatos en una tienda.",w:["tienda","precio","barato","caro","dinero"],s:["¿Cuánto cuesta esto?","Es muy caro.","¿Aceptan tarjeta?","Busco una camisa azul.","Me lo llevo."],d:["¿Puedo ayudarle?","Sí, busco unos zapatos.","¿De qué color los quiere?","Negros, por favor."]},
  {t:"La hora y la rutina",e:"⏰",ctx:"Un compañero pregunta por tu día.",w:["hoy","ayer","temprano","siempre","nunca"],s:["¿Qué hora es?","Son las siete.","Me levanto a las seis.","Desayuno a las siete y media.","Voy a la escuela en la mañana."],d:["¿A qué hora te levantas?","Me levanto a las seis.","¿Y a qué hora comes?","Como a las dos."]},
  {t:"Direcciones en la ciudad",e:"🗺️",ctx:"Estás perdido y preguntas cómo llegar.",w:["izquierda","derecha","todo recto","cerca","lejos"],s:["¿Dónde está el baño?","Gire a la derecha.","Siga todo recto.","Está cerca de aquí.","El banco está al lado del parque."],d:["Disculpe, ¿dónde está la estación?","Siga todo recto y gire a la izquierda.","¿Está lejos?","No, está a cinco minutos."]},
  {t:"Transporte",e:"🚌",ctx:"Subes a un autobús en otra ciudad.",w:["autobús","tren","boleto","estación","taxi"],s:["¿Dónde tomo el autobús?","Un boleto, por favor.","El tren sale a las ocho.","Voy en metro al trabajo.","Necesito un taxi."],d:["¿Este autobús va al centro?","Sí, suba.","¿Cuánto es?","Son diez pesos."]},
  {t:"La casa",e:"🏠",ctx:"Describes dónde vives.",w:["cocina","baño","recámara","sala","puerta"],s:["Mi casa es pequeña.","La cocina está limpia.","Mi recámara está arriba.","Cierra la puerta, por favor.","Vivo en un departamento."],d:["¿Dónde vives?","Vivo en un departamento en el centro.","¿Es grande?","No, pero es cómodo."]},
  {t:"Clima y ropa",e:"🌦️",ctx:"Decides qué ropa llevar hoy.",w:["calor","frío","lluvia","chamarra","sol"],s:["Hace mucho calor hoy.","Hace frío en la noche.","Está lloviendo.","Lleva tu chamarra.","Mañana va a hacer sol."],d:["¿Qué tiempo hace?","Hace frío y está nublado.","¿Necesito suéter?","Sí, y un paraguas también."]},
  {t:"Salud básica",e:"🩺",ctx:"No te sientes bien y lo explicas.",w:["dolor","cabeza","estómago","médico","medicina"],s:["Me duele la cabeza.","Tengo fiebre.","Necesito un médico.","Me siento mal.","Tome esta medicina dos veces al día."],d:["¿Qué te pasa?","Me duele el estómago.","¿Desde cuándo?","Desde ayer en la noche."]},
  {t:"Gustos y fin de semana",e:"🎉",ctx:"Haces planes con un amigo.",w:["me gusta","película","fútbol","música","fin de semana"],s:["Me gusta la música.","No me gusta el café.","¿Qué haces el fin de semana?","Juego fútbol los sábados.","Vamos al cine el domingo."],d:["¿Qué te gusta hacer?","Me gusta leer y nadar.","¿Vamos al cine el sábado?","¡Claro! ¿A qué hora?"]}
 ],
 [
  {t:"En el restaurante",e:"🍽️",ctx:"Llegas a cenar a un restaurante con reservación.",w:["reservación","mesero","menú","propina","plato principal"],s:["Quisiera reservar una mesa para cuatro.","¿Qué me recomienda?","Soy alérgico a los mariscos.","Esto no es lo que pedí.","¿Está incluida la propina?"],d:["¿Tienen reservación?","Sí, a nombre de García, para las ocho.","Perfecto, síganme por favor.","¿Nos puede traer el menú?"]},
  {t:"En el hotel",e:"🏨",ctx:"Llegas a la recepción de tu hotel.",w:["habitación","llave","recepción","desayuno","salida"],s:["Tengo una reservación por tres noches.","¿A qué hora es la salida?","El aire acondicionado no funciona.","¿El desayuno está incluido?","¿Me puede despertar a las seis?"],d:["Buenas noches, ¿en qué le puedo ayudar?","Tengo una reservación a nombre de Torres.","Aquí está su llave, habitación 305.","Gracias, ¿dónde está el elevador?"]},
  {t:"En el aeropuerto",e:"✈️",ctx:"Pasas por migración y documentas tu equipaje.",w:["pasaporte","equipaje","vuelo","puerta de embarque","retraso"],s:["Mi vuelo tiene un retraso de dos horas.","¿Dónde recojo mi equipaje?","Perdí mi maleta.","¿Cuál es la puerta de embarque?","Solo llevo equipaje de mano."],d:["Su pasaporte, por favor.","Aquí tiene.","¿Cuál es el motivo de su viaje?","Vengo de vacaciones por una semana."]},
  {t:"Médico y farmacia",e:"💊",ctx:"Vas a consulta porque te sientes enfermo.",w:["receta","síntoma","cita","farmacia","alergia"],s:["Quisiera hacer una cita con el doctor.","He tenido tos por tres días.","¿Necesito receta para este medicamento?","No puedo dormir bien.","Tengo alergia a la penicilina."],d:["¿Cuáles son sus síntomas?","Tengo fiebre y me duele la garganta.","¿Toma algún medicamento?","No, ninguno."]},
  {t:"Entrevista de trabajo",e:"💼",ctx:"Estás en una entrevista de trabajo.",w:["experiencia","currículum","sueldo","horario","empresa"],s:["Tengo tres años de experiencia en ventas.","Me considero una persona responsable.","¿Cuál es el horario de trabajo?","Me gustaría crecer en esta empresa.","Hablo dos idiomas."],d:["Hábleme de usted.","Soy ingeniera y me encanta resolver problemas.","¿Por qué quiere trabajar aquí?","Porque admiro los valores de la empresa."]},
  {t:"Llamadas y mensajes",e:"📱",ctx:"Llamas a una oficina y la persona no está.",w:["llamar","mensaje","contestar","batería","señal"],s:["Te llamo más tarde.","No tengo señal aquí.","¿Puedo dejar un mensaje?","Se me acabó la batería.","¿Me mandas la ubicación?"],d:["Hola, ¿se encuentra la señora López?","No está en este momento.","¿Puedo dejarle un mensaje?","Claro, dígame."]},
  {t:"Banco y trámites",e:"🏦",ctx:"Perdiste tu tarjeta y vas al banco.",w:["cuenta","tarjeta","cajero automático","transferencia","formulario"],s:["Quiero abrir una cuenta.","El cajero se quedó con mi tarjeta.","Necesito hacer una transferencia.","¿Qué documentos necesito?","Llene este formulario, por favor."],d:["¿En qué le puedo servir?","Perdí mi tarjeta y quiero bloquearla.","¿Me muestra una identificación?","Sí, aquí está."]},
  {t:"Contar lo que pasó",e:"📖",ctx:"Le cuentas a un amigo tu fin de semana.",w:["ayer","la semana pasada","de repente","después","al final"],s:["Ayer fui a la playa con mis amigos.","La semana pasada visité a mis abuelos.","De repente empezó a llover.","Después comimos en un restaurante.","Al final todo salió bien."],d:["¿Qué hiciste el fin de semana?","Fui a un concierto increíble.","¿Con quién fuiste?","Con mi hermana y unos amigos."]},
  {t:"Planes y metas",e:"🗓️",ctx:"Hablas de tus planes para las vacaciones.",w:["el próximo año","planear","meta","ahorrar","viajar"],s:["El próximo año voy a estudiar en el extranjero.","Estoy ahorrando para un coche.","Mi meta es hablar con fluidez.","Pienso viajar en diciembre.","Si tengo tiempo, te visitaré."],d:["¿Qué planes tienes para las vacaciones?","Voy a viajar a la costa.","¿Vas solo?","No, voy con mi familia."]},
  {t:"Dar tu opinión",e:"💬",ctx:"Comentas una noticia con un compañero.",w:["creo que","estoy de acuerdo","en mi opinión","sin embargo","depende"],s:["Creo que es una buena idea.","No estoy de acuerdo contigo.","En mi opinión, deberíamos esperar.","Tienes razón, pero hay otro problema.","Depende del precio."],d:["¿Qué opinas de la nueva ley?","Creo que es necesaria.","Yo no estoy tan seguro.","¿Por qué no?"]},
  {t:"Problemas en casa",e:"🔧",ctx:"Reportas una falla del internet.",w:["fuga","descompuesto","plomero","luz","arreglar"],s:["Hay una fuga de agua en la cocina.","El refrigerador está descompuesto.","Se fue la luz.","¿Cuándo puede venir el técnico?","El internet no funciona desde ayer."],d:["Buenas tardes, tengo un problema con el internet.","¿Desde cuándo no funciona?","Desde ayer en la mañana.","Mandaremos un técnico mañana."]},
  {t:"Emociones y relaciones",e:"❤️",ctx:"Un amigo te ve triste y te pregunta.",w:["preocupado","orgulloso","extrañar","confiar","pedir perdón"],s:["Estoy preocupado por el examen.","Estoy muy orgulloso de ti.","Te extraño mucho.","Puedes confiar en mí.","Perdón, no fue mi intención."],d:["Te ves triste, ¿qué pasó?","Discutí con mi mejor amigo.","¿Ya hablaste con él?","Todavía no, pero lo haré hoy."]}
 ],
 [
  {t:"Reuniones de trabajo",e:"📊",ctx:"Tu jefe pide adelantar una entrega.",w:["agenda","plazo","propuesta","seguimiento","resultados"],s:["Empecemos con el primer punto de la agenda.","Necesitamos cumplir el plazo del viernes.","Me gustaría presentar una propuesta.","Daremos seguimiento la próxima semana.","Los resultados superaron nuestras expectativas."],d:["¿Podemos adelantar la entrega?","Sería difícil sin más personal.","¿Qué necesitarían para lograrlo?","Por lo menos dos personas más y una semana extra."]},
  {t:"Correos formales",e:"✉️",ctx:"Respondes a un cliente importante.",w:["estimado","adjunto","quedo atento","a la brevedad","atentamente"],s:["Le escribo para solicitar información.","Adjunto encontrará el documento solicitado.","Le agradecería una respuesta a la brevedad.","Quedo atento a sus comentarios.","Lamento informarle que no podremos asistir."],d:["¿Ya respondiste el correo del cliente?","Sí, le envié la cotización adjunta.","¿Mencionaste la fecha de entrega?","Sí, y le pedí que confirmara antes del lunes."]},
  {t:"Negociación",e:"🤝",ctx:"Negocias el precio de un contrato.",w:["descuento","condiciones","contrato","propuesta final","plazo de pago"],s:["¿Hay margen para negociar el precio?","Podríamos ofrecer un descuento por volumen.","Esas condiciones no nos convienen.","Necesitamos revisar el contrato con nuestro abogado.","Esta es nuestra propuesta final."],d:["El precio nos parece algo elevado.","Si firman por dos años, podemos bajarlo un diez por ciento.","¿Y el plazo de pago?","Sesenta días a partir de la factura."]},
  {t:"Presentaciones en público",e:"🎤",ctx:"Respondes preguntas después de tu presentación.",w:["diapositiva","audiencia","en resumen","por un lado","para concluir"],s:["Gracias a todos por estar aquí.","Como pueden ver en esta gráfica, las ventas crecieron.","Por un lado reduce costos; por otro, requiere capacitación.","En resumen, el proyecto es viable.","¿Alguien tiene alguna pregunta?"],d:["¿Puede repetir la última cifra?","Claro, el crecimiento fue del quince por ciento.","¿Con respecto a qué periodo?","Con respecto al mismo trimestre del año pasado."]},
  {t:"Debate y argumentación",e:"⚖️",ctx:"Debates sobre las redes sociales.",w:["argumento","evidencia","por lo tanto","no obstante","a largo plazo"],s:["Los datos no respaldan esa conclusión.","No obstante, hay que considerar el costo.","Por lo tanto, propongo una solución intermedia.","A largo plazo, los beneficios son evidentes.","Entiendo tu punto, pero no lo comparto."],d:["Las redes sociales hacen más daño que bien.","Depende de cómo se usen, ¿no crees?","Hay estudios que relacionan su uso con la ansiedad.","Cierto, pero también conectan a personas aisladas."]},
  {t:"Noticias y actualidad",e:"📰",ctx:"Comentas las noticias económicas del día.",w:["gobierno","economía","medio ambiente","encuesta","crisis"],s:["Según la encuesta, la mayoría apoya la medida.","La inflación ha afectado a muchas familias.","El gobierno anunció nuevas reformas.","El cambio climático es una prioridad global.","La noticia se difundió rápidamente en redes."],d:["¿Viste las noticias de hoy?","Sí, subieron otra vez las tasas de interés.","Eso va a encarecer los créditos.","Exacto, sobre todo los hipotecarios."]},
  {t:"Expresiones idiomáticas",e:"🗝️",ctx:"Platicas con un amigo después de una entrevista.",w:["estar en las nubes","costar un ojo de la cara","meter la pata","echar una mano","no tener pelos en la lengua"],s:["Perdón, estaba en las nubes.","Ese coche cuesta un ojo de la cara.","Metí la pata en la reunión.","¿Me echas una mano con esto?","Ella no tiene pelos en la lengua."],d:["¿Cómo te fue en la entrevista?","Creo que metí la pata con una pregunta.","No te preocupes, a todos nos pasa.","Gracias, eso me tranquiliza."]},
  {t:"Hipótesis y condicionales",e:"🔮",ctx:"Imaginan qué harían con mucho dinero.",w:["si hubiera","ojalá","suponiendo que","en caso de que","de lo contrario"],s:["Si hubiera estudiado más, habría aprobado.","Ojalá pudiera viajar más seguido.","En caso de que llueva, cancelaremos el evento.","Si yo fuera tú, aceptaría la oferta.","Avísame; de lo contrario, no podré reservar."],d:["¿Qué harías si ganaras la lotería?","Viajaría por el mundo y ayudaría a mi familia.","¿Dejarías de trabajar?","No, me aburriría muchísimo."]},
  {t:"Reclamaciones formales",e:"📝",ctx:"Llamas a servicio al cliente por un pedido atrasado.",w:["reembolso","queja","garantía","responsable","inaceptable"],s:["Quisiera presentar una queja formal.","El producto llegó dañado.","Exijo un reembolso completo.","Está dentro del periodo de garantía.","Este servicio me parece inaceptable."],d:["Llevo tres semanas esperando mi pedido.","Lamentamos mucho el inconveniente.","¿Qué solución me ofrecen?","Le enviaremos uno nuevo hoy, sin costo."]},
  {t:"Bienestar y salud mental",e:"🧘",ctx:"Un colega nota que estás cansado.",w:["estrés","agotado","equilibrio","descansar","apoyo"],s:["Últimamente me he sentido muy agotado.","Necesito encontrar un equilibrio entre trabajo y vida personal.","Hacer ejercicio me ayuda a manejar el estrés.","Es importante pedir apoyo cuando lo necesitas.","Me tomaré el fin de semana para descansar."],d:["Te noto cansado estos días.","Sí, he tenido mucha presión en el trabajo.","¿Has pensado en tomarte unos días?","Lo estoy considerando seriamente."]},
  {t:"Tecnología y futuro",e:"🤖",ctx:"Discuten el impacto de la inteligencia artificial.",w:["inteligencia artificial","datos","privacidad","herramienta","actualizar"],s:["La inteligencia artificial está transformando muchas profesiones.","Debemos proteger nuestros datos personales.","Esta herramienta nos ahorra horas de trabajo.","Hay que actualizar el sistema cuanto antes.","La privacidad en línea es un tema delicado."],d:["¿Crees que la inteligencia artificial reemplazará empleos?","Algunos sí, pero también creará nuevos.","¿Cuáles, por ejemplo?","Los relacionados con el análisis de datos."]},
  {t:"Cultura, cine y libros",e:"🎬",ctx:"Salen del cine y comentan la película.",w:["trama","personaje","reseña","recomendar","conmovedor"],s:["La trama es compleja pero fascinante.","El personaje principal evoluciona mucho.","Leí una reseña muy positiva.","Te recomiendo esta novela.","El final me pareció muy conmovedor."],d:["¿Qué te pareció la película?","Me encantó, aunque el final fue inesperado.","A mí me pareció un poco lenta.","Es cierto, la primera parte es lenta."]}
 ]
];

/* ---------- utilidades ---------- */
function $(i){return document.getElementById(i);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function uid(){return (window.CU&&CU.id)||"";}
function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function note(m,c){try{if(window.notify)notify(m,c||"#10B981");else if(window.toast)toast(m,c);}catch(e){}}
function rng(seed){var s=seed>>>0||1;return function(){s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return (s%100000)/100000;};}
function hash(str){var h=2166136261;for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function shuf(a,r){a=a.slice();r=r||Math.random;for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function master(){try{return typeof window.isAldoMaster==="function"&&isAldoMaster();}catch(e){return false;}}
function norm(s,lang){
  s=String(s||"").toLowerCase();
  if(lang==="de")s=s.replace(/ß/g,"ss");
  s=s.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  s=s.replace(/[¿?¡!.,;:"«»“”()…\-–—']/g," ").replace(/\s+/g," ").trim();
  return s;
}
function lev(a,b){var m=a.length,n=b.length;if(!m)return n;if(!n)return m;var p=[],i,j;for(j=0;j<=n;j++)p[j]=j;for(i=1;i<=m;i++){var prev=p[0];p[0]=i;for(j=1;j<=n;j++){var tmp=p[j];p[j]=Math.min(p[j]+1,p[j-1]+1,prev+(a.charAt(i-1)===b.charAt(j-1)?0:1));prev=tmp;}}return p[n];}
function sim(a,b){var L=Math.max(a.length,b.length)||1;return 1-lev(a,b)/L;}

/* Texto del idioma: "japonés|romaji" en japonés; en los demás, el texto tal cual */
function shown(t){return String(t).split("|")[0];}
function roman(t){var p=String(t).split("|");return p[1]||p[0];}
function spoken(t){return String(t).split("|")[0];}

/* ---------- idiomas y datos ---------- */
function langs(){return (window.CI_AVAILABLE_LANGS||[]).filter(function(l){return CI45.LANG[l.code];});}
function langObj(code){return (window.CI_AVAILABLE_LANGS||[]).filter(function(l){return l.code===code;})[0]||{code:code,name:code,flag:"🌐"};}
function hasLevel(code,lv){var L=CI45.LANG[code];return !!(L&&L.L&&L.L[lv]&&L.L[lv].length);}
function unitData(code,lv,u){
  var L=CI45.LANG[code],raw=L&&L.L&&L.L[lv]&&L.L[lv][u],es=CI45.ES[lv][u];
  if(!raw||!es)return null;
  var o={t:es.t,e:es.e,ctx:es.ctx,tip:raw[14]||"",w:[],s:[],d:[],lv:lv,u:u},ov=raw[15]||{};
  function E(i,b){return ov[i]!=null?ov[i]:b;}
  for(var i=0;i<5;i++)o.w.push({tg:raw[i],es:E(i,es.w[i])});
  for(i=0;i<5;i++)o.s.push({tg:raw[5+i],es:E(5+i,es.s[i])});
  for(i=0;i<4;i++)o.d.push({tg:raw[10+i],es:E(10+i,es.d[i])});
  return o;
}
function unitOf(n){return Math.min(11,Math.floor((n-1)*12/SESS));}
function unitStart(u){return Math.floor(u*SESS/12)+1;}

/* ---------- progreso ---------- */
function pkey(code,lv){return "ci45_p_"+uid()+"_"+code+"_"+lv;}
function getDone(code,lv){
  var v=parseInt(localStorage.getItem(pkey(code,lv))||"0",10)||0;
  try{var c=window.USERS&&USERS[uid()]&&USERS[uid()].ci45&&USERS[uid()].ci45[code];if(c&&c["l"+lv]>v)v=c["l"+lv];}catch(e){}
  if(lv===0&&!v){var old=parseInt(localStorage.getItem("ci_prog_"+uid()+"_"+code)||"0",10)||0;if(old>0)v=Math.min(SESS,old);}
  return Math.min(SESS,v);
}
function lastDay(code){
  var v=localStorage.getItem("ci45_day_"+uid()+"_"+code)||"";
  try{var c=window.USERS&&USERS[uid()]&&USERS[uid()].ci45&&USERS[uid()].ci45[code];if(c&&c.day&&!v)v=c.day;}catch(e){}
  return v;
}
function saveDone(code,lv,n){
  localStorage.setItem(pkey(code,lv),String(n));
  localStorage.setItem("ci45_day_"+uid()+"_"+code,today());
  if(lv===0)localStorage.setItem("ci_prog_"+uid()+"_"+code,String(Math.min(150,n)));
  try{
    if(window.USERS&&USERS[uid()]){
      var u=USERS[uid()];u.ci45=u.ci45||{};u.ci45[code]=u.ci45[code]||{};u.ci45[code]["l"+lv]=n;u.ci45[code].day=today();
      if(typeof window.saveUsers==="function")saveUsers(USERS,uid());
    }
  }catch(e){}
}
function curLevel(code){var v=parseInt(localStorage.getItem("ci45_lv_"+uid()+"_"+code)||"",10);if(isNaN(v)){v=0;for(var i=0;i<3;i++){if(getDone(code,i)>0)v=i;}}return Math.max(0,Math.min(2,v));}
function setLevel(code,lv){localStorage.setItem("ci45_lv_"+uid()+"_"+code,String(lv));}
function playedToday(code){return lastDay(code)===today();}

/* Compatibilidad con el resto de la app */
window.getUserCiProgress=function(code){
  if(!window.CU)return {completed:0,percent:0};
  if(master())return {completed:SESS*3,percent:100,level:2};
  code=code||(window.getUserCiLang&&getUserCiLang())||"en";
  var t=0;for(var i=0;i<3;i++)t+=getDone(code,i);
  var lv=curLevel(code);
  return {completed:t,percent:Math.min(100,Math.round(t/(SESS*3)*100)),level:lv,levelDone:getDone(code,lv),levelPercent:Math.round(getDone(code,lv)/SESS*100)};
};
window.ciCanSwitchLang=function(){
  if(master())return true;
  var c=window.getUserCiLang&&getUserCiLang();if(!c)return true;
  var p=window.getUserCiProgress(c);
  return p.levelPercent>=60||p.completed>=SESS;
};

/* ---------- audio ---------- */
var VOICES=[];
function loadVoices(){try{VOICES=speechSynthesis.getVoices()||[];}catch(e){}}
try{loadVoices();speechSynthesis.onvoiceschanged=loadVoices;}catch(e){}
function say(text,code,rate){
  try{
    var L=CI45.LANG[code]||{},tag=L.tts||"en-US";
    speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(spoken(text));
    u.lang=tag;u.rate=rate||(L.rate||0.92);
    var v=VOICES.filter(function(x){return x.lang&&x.lang.replace("_","-").toLowerCase().indexOf(tag.toLowerCase().slice(0,2))===0;});
    var best=v.filter(function(x){return x.lang.replace("_","-").toLowerCase()===tag.toLowerCase();})[0]||v[0];
    if(best)u.voice=best;
    speechSynthesis.speak(u);
  }catch(e){}
}
CI45.say=say;
window.ci45Say=function(i,r){var s=window.__ci45S;if(!s)return;var it=s.items[i];if(it)say(it,s.code,r);};

/* ---------- construcción de sesiones ---------- */
function poolUnit(U){return U.w.concat(U.s);}
function buildSession(code,lv,n,practice){
  var r=rng(hash(code+"|"+lv+"|"+n+(practice?"|p"+Date.now():""))),u=unitOf(n),U=unitData(code,lv,u);
  var start=unitStart(u),end=unitStart(u+1)-1,pos=n-start,len=end-start+1;
  var exam=(n===end),challenge=(n%25===0&&!exam),final=(n===SESS);
  var prev=[];for(var k=0;k<u;k++){var P=unitData(code,lv,k);if(P)prev.push(P);}
  if(lv>0&&!prev.length){for(var q=0;q<12;q++){var B=unitData(code,lv-1,q);if(B)prev.push(B);}}
  var stage=pos/(len-1||1); /* 0 → 1 dentro de la unidad */
  var lvBoost=lv*0.25+(n/SESS)*0.25; /* sube la exigencia con el nivel y la sesión */
  var diff=Math.min(1,stage*0.75+lvBoost);
  var ex=[],intro=(pos===0);
  function addMany(arr){arr.forEach(function(x){if(x)ex.push(x);});}
  var allU=[U].concat(prev);
  function anyUnit(){return (challenge||final)?allU[Math.floor(r()*allU.length)]:U;}
  function reviewUnit(){if(!prev.length)return U;var w=[prev.length-1,prev.length-1,Math.max(0,prev.length-3),Math.floor(r()*prev.length)];return prev[w[Math.floor(r()*w.length)]];}
  function word(Ux){return Ux.w[Math.floor(r()*Ux.w.length)];}
  function sent(Ux){return Ux.s[Math.floor(r()*Ux.s.length)];}
  function distract(item,field,Ux,count){
    var pool=[];allU.forEach(function(X){poolUnit(X).forEach(function(p){if(p!==item&&p[field]!==item[field])pool.push(p[field]);});});
    var same=poolUnit(Ux).filter(function(p){return p!==item;}).map(function(p){return p[field];});
    var out=[],seen={};seen[item[field]]=1;
    shuf(same,r).concat(shuf(pool,r)).forEach(function(x){if(out.length<count&&!seen[x]){seen[x]=1;out.push(x);}});
    return out;
  }
  var types=[];
  var total=(exam||final)?14:(challenge?13:(lv===0?10:(lv===1?11:12)));
  if(intro)ex.push({k:"learn",U:U});
  /* mezcla según la etapa */
  var early=["mc","mcr","listen","mc","fill","build"];
  var mid=["listen","build","fill","respond","type","mcr","dict"];
  var late=["type","dict","respond","build","speak","fill","type"];
  var adv=["type","dict","respond","speak","dict","type","build"];
  var bag=diff<0.3?early:diff<0.6?mid:diff<0.85?late:adv;
  var hasSpeak=!!(window.SpeechRecognition||window.webkitSpeechRecognition)&&!(CI45.LANG[code]||{}).noSpeak;
  var reviewCount=prev.length?Math.round(total*(exam?0.15:challenge?0.5:0.3)):0;
  for(var i=0;i<total;i++){
    var t=bag[(i+n)%bag.length];
    if(t==="speak"&&!hasSpeak)t="dict";
    if(lv===0&&n<6&&(t==="type"||t==="dict"))t=(i%2?"listen":"build");
    var isRev=i>=total-reviewCount;
    var Ux=isRev?reviewUnit():anyUnit();
    var it;
    switch(t){
      case "mc":it=word(Ux);ex.push({k:"mc",q:it,opts:shuf([it.es].concat(distract(it,"es",Ux,3)),r),ans:it.es,rev:isRev});break;
      case "mcr":it=r()<.5?word(Ux):sent(Ux);ex.push({k:"mcr",q:it,opts:shuf([it.tg].concat(distract(it,"tg",Ux,3)),r),ans:it.tg,rev:isRev});break;
      case "listen":it=r()<.4?word(Ux):sent(Ux);ex.push({k:"listen",q:it,opts:shuf([it.tg].concat(distract(it,"tg",Ux,3)),r),ans:it.tg,rev:isRev});break;
      case "build":it=sent(Ux);ex.push({k:"build",q:it,rev:isRev,extra:diff>0.5?distractTokens(it,Ux,r):[]});break;
      case "fill":it=sent(Ux);var f=makeFill(it,Ux,allU,r);if(f){f.rev=isRev;ex.push(f);}else ex.push({k:"build",q:it,rev:isRev,extra:[]});break;
      case "respond":var D=Ux.d,li=r()<.5?0:2;ex.push({k:"respond",ctx:Ux.ctx,q:D[li],ans:D[li+1].tg,opts:shuf([D[li+1].tg].concat(otherReplies(Ux,allU,li+1,r)),r),rev:isRev});break;
      case "type":it=r()<.3?word(Ux):sent(Ux);ex.push({k:"type",q:it,rev:isRev});break;
      case "dict":it=sent(Ux);ex.push({k:"dict",q:it,rev:isRev});break;
      case "speak":it=sent(Ux);ex.push({k:"speak",q:it,rev:isRev});break;
    }
  }
  /* reto del día a día al final: diálogo completo */
  if(!exam)ex.push({k:"dialog",U:U});
  return {code:code,lv:lv,n:n,u:u,U:U,exam:exam,challenge:challenge,final:final,practice:!!practice,ex:ex,items:[]};
}
function tokens(t){return roman(t).split(/\s+/).filter(Boolean);}
function distractTokens(it,Ux,r){
  var mine={};tokens(it.tg).forEach(function(w){mine[norm(w)]=1;});
  var pool=[];Ux.s.forEach(function(s){if(s!==it)tokens(s.tg).forEach(function(w){if(!mine[norm(w)])pool.push(w);});});
  return shuf(pool,r).slice(0,2);
}
function makeFill(it,Ux,allU,r){
  var tk=tokens(it.tg);if(tk.length<3)return null;
  var cand=tk.map(function(w,i){return {w:w,i:i};}).filter(function(o){return norm(o.w).length>2;});
  if(!cand.length)return null;
  var c=cand[Math.floor(r()*cand.length)];
  var pool=[];allU.forEach(function(X){X.s.concat(X.w).forEach(function(s){tokens(s.tg).forEach(function(w){if(norm(w)!==norm(c.w)&&norm(w).length>2)pool.push(w.replace(/[.,!?¿¡;:。、？！]/g,""));});});});
  var seen={},opts=[c.w.replace(/[.,!?¿¡;:。、？！]/g,"")];seen[norm(opts[0])]=1;
  shuf(pool,r).forEach(function(w){if(opts.length<4&&!seen[norm(w)]){seen[norm(w)]=1;opts.push(w);}});
  var shownTk=tk.slice();var punct=(c.w.match(/[.,!?;:。、？！]+$/)||[""])[0];shownTk[c.i]="____"+punct;
  return {k:"fill",q:it,text:shownTk.join(" "),ans:opts[0],opts:shuf(opts,r)};
}
function otherReplies(Ux,allU,idx,r){
  var pool=[];allU.forEach(function(X){X.d.forEach(function(d,i){if(i%2===1&&d.tg!==Ux.d[idx].tg)pool.push(d.tg);});});
  var seen={},out=[];shuf(pool,r).forEach(function(x){if(out.length<2&&!seen[x]){seen[x]=1;out.push(x);}});
  return out;
}

/* ---------- interfaz ---------- */
function css(){
  if($("ci45css"))return;
  var s=document.createElement("style");s.id="ci45css";
  s.textContent=
  ".ci45{max-width:760px;margin:0 auto;padding:16px 12px 70px;color:#e2e8f0;font-family:inherit}"+
  ".ci45-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}"+
  ".ci45-b{border:none;border-radius:12px;padding:9px 14px;font-weight:800;font-size:.86rem;cursor:pointer;font-family:inherit}"+
  ".ci45-b.g{background:linear-gradient(135deg,#16a34a,#22c55e);color:#fff}.ci45-b.d{background:#1e293b;color:#e2e8f0;border:1px solid #334155}.ci45-b.y{background:linear-gradient(135deg,#ca8a04,#facc15);color:#1a1405}.ci45-b.bl{background:#0284c7;color:#fff}"+
  ".ci45-b:disabled{opacity:.45;cursor:not-allowed}"+
  ".ci45-hero{background:radial-gradient(circle at 85% 0%,rgba(56,189,248,.25),transparent 55%),linear-gradient(135deg,#1e1b4b,#0f172a);border:1.5px solid #6366f1;border-radius:20px;padding:18px;margin-bottom:14px}"+
  ".ci45-pill{display:inline-block;background:#312e81;color:#c7d2fe;font-size:.68rem;font-weight:800;padding:4px 10px;border-radius:999px;letter-spacing:.04em}"+
  ".ci45-bar{height:10px;background:#1e293b;border-radius:99px;overflow:hidden;margin-top:8px}.ci45-bar i{display:block;height:100%;background:linear-gradient(90deg,#22c55e,#38bdf8);border-radius:99px;transition:width .4s}"+
  ".ci45-lvls{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}"+
  ".ci45-lv{background:#0f172a;border:1.5px solid #1e293b;border-radius:14px;padding:10px 6px;text-align:center;cursor:pointer}.ci45-lv.on{border-color:var(--c);box-shadow:0 0 0 2px color-mix(in srgb,var(--c) 35%,transparent)}.ci45-lv.lock{opacity:.45}"+
  ".ci45-today{background:#0b1324;border:1.5px solid #22c55e;border-radius:18px;padding:16px;margin-bottom:14px}"+
  ".ci45-units{display:grid;gap:8px}.ci45-unit{display:flex;align-items:center;gap:10px;background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:10px}"+
  ".ci45-unit .ico{font-size:1.5rem;width:44px;height:44px;border-radius:12px;background:#1e293b;display:flex;align-items:center;justify-content:center;flex-shrink:0}"+
  ".ci45-ov{position:fixed;inset:0;z-index:10000;background:rgba(2,6,23,.92);display:flex;align-items:stretch;justify-content:center;overflow-y:auto}"+
  ".ci45-shell{width:100%;max-width:620px;padding:14px 14px 40px;color:#e2e8f0}"+
  ".ci45-q{background:#111c33;border:1px solid #23314f;border-radius:18px;padding:18px;text-align:center;margin:12px 0}"+
  ".ci45-big{font-size:1.35rem;font-weight:800;color:#f8fafc;line-height:1.35}.ci45-sub{font-size:.85rem;color:#94a3b8;margin-top:6px}.ci45-rom{font-size:.8rem;color:#facc15;margin-top:4px}"+
  ".ci45-opt{display:block;width:100%;text-align:left;background:#0f172a;border:1.5px solid #334155;color:#f1f5f9;border-radius:14px;padding:13px 14px;margin:7px 0;font-size:.98rem;font-weight:600;cursor:pointer;font-family:inherit}"+
  ".ci45-opt.ok{border-color:#22c55e;background:rgba(34,197,94,.18)}.ci45-opt.bad{border-color:#ef4444;background:rgba(239,68,68,.15)}"+
  ".ci45-tiles{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;min-height:46px;padding:8px;border-radius:14px}"+
  ".ci45-ans{border:1.5px dashed #475569;background:#0b1324;margin-bottom:10px}"+
  ".ci45-tile{background:#1e293b;border:1.5px solid #475569;color:#f8fafc;border-radius:10px;padding:8px 11px;font-weight:700;cursor:pointer;font-size:.95rem;font-family:inherit}"+
  ".ci45-in{width:100%;box-sizing:border-box;background:#0b1324;border:1.5px solid #475569;border-radius:12px;color:#f8fafc;padding:12px;font-size:1rem;font-family:inherit}"+
  ".ci45-fb{border-radius:14px;padding:12px;margin-top:10px;font-size:.9rem;line-height:1.45}.ci45-fb.ok{background:rgba(34,197,94,.15);border:1px solid #22c55e}.ci45-fb.bad{background:rgba(239,68,68,.12);border:1px solid #ef4444}"+
  ".ci45-au{background:#0369a1;border:none;color:#fff;border-radius:12px;padding:9px 14px;font-weight:800;cursor:pointer;margin:4px;font-family:inherit}"+
  ".ci45-prog{display:flex;gap:3px;margin:8px 0}.ci45-prog i{flex:1;height:6px;border-radius:9px;background:#1e293b}.ci45-prog i.d{background:#22c55e}.ci45-prog i.x{background:#ef4444}.ci45-prog i.c{background:#38bdf8}"+
  ".ci45-card{background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;margin:6px 0;text-align:left}"+
  ".ci45-bub{max-width:82%;padding:10px 12px;border-radius:14px;margin:6px 0;text-align:left;font-size:.95rem}.ci45-bub.a{background:#1e293b;border-top-left-radius:4px}.ci45-bub.b{background:#14532d;margin-left:auto;border-top-right-radius:4px}";
  document.head.appendChild(s);
}

/* ---------- panel principal ---------- */
window.renderEnhancedCiDashboard=function(){
  var sc=$("sc-cogningles");if(!sc)return;css();
  var code=(window.getUserCiLang&&getUserCiLang())||null;
  if(!code&&!master()){window.ciOpenLangPicker(true);return;}
  code=code||"en";
  if(!CI45.LANG[code]){sc.innerHTML='<div class="ci45"><button class="ci45-b d" onclick="window.show(\'sc-dash\')">← Volver</button><p style="margin-top:16px">Este idioma se está actualizando. Elige otro por ahora.</p><button class="ci45-b bl" onclick="window.ciOpenLangPicker(true)">Elegir idioma</button></div>';return;}
  var L=langObj(code),lv=curLevel(code);
  if(!hasLevel(code,lv)){lv=0;setLevel(code,0);}
  var done=getDone(code,lv),next=Math.min(SESS,done+1),allDone=done>=SESS,isM=master();
  var lock=playedToday(code)&&!isM;
  var prog=window.getUserCiProgress(code);
  var u=unitOf(next),U=unitData(code,lv,u);
  var lvHtml=LEVELS.map(function(x,i){
    var av=hasLevel(code,i),d=getDone(code,i);
    return '<div class="ci45-lv'+(i===lv?" on":"")+(av?"":" lock")+'" style="--c:'+x.col+'" onclick="window.ci45SetLevel('+i+')"><div style="font-size:1.3rem">'+x.e+'</div><div style="font-weight:800;font-size:.82rem">'+x.n+'</div><div style="font-size:.64rem;color:#94a3b8">'+x.cefr+'</div><div style="font-size:.68rem;color:'+x.col+';font-weight:800;margin-top:3px">'+(av?d+"/"+SESS:"Próximamente")+'</div></div>';
  }).join("");
  var unitsHtml="";
  for(var k=0;k<12;k++){
    var Uk=unitData(code,lv,k);if(!Uk)continue;
    var s0=unitStart(k),s1=unitStart(k+1)-1,ud=Math.max(0,Math.min(s1,done)-s0+1),pct=Math.round(ud/(s1-s0+1)*100);
    var st=done>=s1?"✅":(next>=s0&&next<=s1?"▶️":"🔒");
    unitsHtml+='<div class="ci45-unit"><div class="ico">'+Uk.e+'</div><div style="flex:1;min-width:0"><div style="font-size:.66rem;color:#facc15;font-weight:800">UNIDAD '+(k+1)+' · SESIONES '+s0+'–'+s1+'</div><div style="font-weight:800;font-size:.92rem">'+esc(Uk.t)+'</div><div class="ci45-bar" style="height:6px"><i style="width:'+pct+'%"></i></div></div><div style="font-size:1.1rem">'+st+'</div>'+
      (done>=s0||isM?'<button class="ci45-b d" style="padding:6px 10px;font-size:.72rem" onclick="window.ci45Practice('+k+')">Repasar</button>':"")+'</div>';
  }
  var kind=(next%25===0&&next!==unitStart(u+1)-1)?"🏁 Reto acumulado":(next===unitStart(u+1)-1?"📝 Examen de unidad":(next===unitStart(u)?"✨ Unidad nueva":"🎯 Práctica guiada"));
  sc.innerHTML='<div class="ci45">'+
   '<div class="ci45-top"><button class="ci45-b d" onclick="window.show(\'sc-dash\')">← Volver</button><button class="ci45-b bl" onclick="window.ciOpenLangPicker()">'+L.flag+" "+esc(L.name)+' ⇄</button></div>'+
   '<div class="ci45-hero"><span class="ci45-pill">COGNIDIOMAS 2.0 · 3 NIVELES × 200 SESIONES</span><h2 style="margin:8px 0 2px;font-size:1.45rem;color:#f8fafc">'+L.flag+' Ruta de '+esc(L.name)+'</h2><div style="font-size:.84rem;color:#cbd5e1">'+LEVELS[lv].e+' Nivel '+LEVELS[lv].n+' ('+LEVELS[lv].cefr+') · '+LEVELS[lv].desc+'</div>'+
   '<div style="display:flex;justify-content:space-between;font-size:.74rem;color:#94a3b8;margin-top:10px"><span>Nivel: '+done+'/'+SESS+' sesiones</span><span>Ruta completa: '+prog.percent+'%</span></div><div class="ci45-bar"><i style="width:'+Math.round(done/SESS*100)+'%"></i></div>'+
   ((CI45.LANG[code]||{}).note?'<div style="font-size:.72rem;color:#fde68a;margin-top:8px">ℹ️ '+esc(CI45.LANG[code].note)+'</div>':"")+'</div>'+
   '<div class="ci45-lvls">'+lvHtml+'</div>'+
   (allDone?'<div class="ci45-today" style="border-color:#facc15"><div style="font-size:1.6rem">🏆</div><div style="font-weight:900;font-size:1.05rem">¡Completaste el nivel '+LEVELS[lv].n+'!</div><div style="font-size:.84rem;color:#cbd5e1;margin:6px 0 10px">'+(lv<2&&hasLevel(code,lv+1)?"Ya puedes empezar el siguiente nivel.":"Sigue repasando las unidades para no perder fluidez.")+'</div>'+(lv<2&&hasLevel(code,lv+1)?'<button class="ci45-b y" onclick="window.ci45SetLevel('+(lv+1)+')">Ir a '+LEVELS[lv+1].n+' →</button>':"")+'</div>':
   '<div class="ci45-today"><div style="font-size:.7rem;font-weight:800;color:#22c55e;letter-spacing:.05em">SESIÓN DE HOY</div><div style="font-size:1.15rem;font-weight:900;margin-top:4px">'+(U?U.e:"")+' Sesión '+next+' de '+SESS+' · '+esc(U?U.t:"")+'</div><div style="font-size:.8rem;color:#94a3b8;margin-top:3px">'+kind+' · Situación: '+esc(U?U.ctx:"")+'</div>'+
   (lock?'<div style="margin-top:10px;font-size:.86rem;color:#fde68a">✅ Ya hiciste tu sesión de hoy. La siguiente se desbloquea mañana. Mientras, puedes repasar unidades.</div>':'<button class="ci45-b g" style="margin-top:12px;width:100%;padding:13px;font-size:1rem" onclick="window.ci45Start()">▶ Empezar sesión '+next+'</button>')+
   '</div>')+
   '<div style="font-size:.8rem;font-weight:800;color:#94a3b8;margin:4px 0 8px">UNIDADES DEL NIVEL</div><div class="ci45-units">'+unitsHtml+'</div>'+
   '<div style="font-size:.7rem;color:#64748b;margin-top:14px;line-height:1.5">Cada sesión dura ~10 minutos: aprendes, escuchas, armas frases, completas, respondes situaciones reales, escribes y haces dictado. Con el avance hay menos ayudas y más producción propia. Cada 25 sesiones hay un reto acumulado y al final de cada unidad, un examen.</div>'+
  '</div>';
};
window.ci45SetLevel=function(i){
  var code=(window.getUserCiLang&&getUserCiLang())||"en";
  if(!hasLevel(code,i))return note("Ese nivel estará disponible pronto para este idioma","#F59E0B");
  if(i>0&&!master()&&getDone(code,i)===0&&getDone(code,i-1)<SESS){
    if(!confirm("Vas a empezar el nivel "+LEVELS[i].n+" sin terminar "+LEVELS[i-1].n+". Hazlo solo si ya dominas lo anterior. ¿Continuar?"))return;
  }
  setLevel(code,i);window.renderEnhancedCiDashboard();
};

/* ---------- selector de idioma ---------- */
window.ciOpenLangPicker=function(force){
  css();
  var cur=window.getUserCiLang&&getUserCiLang(),isM=master();
  if(!force&&cur&&!window.ciCanSwitchLang()&&!isM){
    var p=window.getUserCiProgress(cur);
    alert("Para cambiar de idioma necesitas al menos 60% del nivel actual (llevas "+(p.levelPercent||0)+"%). ¡Sigue practicando!");
    return;
  }
  var old=$("ci38LangModal");if(old)old.remove();
  var m=document.createElement("div");m.id="ci38LangModal";m.className="ci45-ov";m.style.alignItems="center";
  var cards=langs().map(function(l){
    var p=window.getUserCiProgress(l.code);
    return '<div onclick="window.ciSelectLang(\''+l.code+'\')" style="cursor:pointer;background:#0f172a;border:1.5px solid '+(l.code===cur?"#22c55e":"#334155")+';border-radius:14px;padding:12px;text-align:center"><div style="font-size:1.8rem">'+l.flag+'</div><div style="font-weight:800">'+esc(l.name)+'</div><div style="font-size:.68rem;color:#94a3b8">'+esc(l.desc||"")+'</div><div style="font-size:.7rem;color:#38bdf8;font-weight:800;margin-top:4px">'+p.completed+'/'+(SESS*3)+'</div></div>';
  }).join("");
  m.innerHTML='<div class="ci45-shell" style="max-width:560px"><div style="background:#0b1324;border:1.5px solid #6366f1;border-radius:20px;padding:18px;text-align:center"><div style="font-size:2.2rem">🌐</div><h3 style="margin:4px 0 6px;color:#facc15">Elige tu idioma</h3><p style="font-size:.84rem;color:#cbd5e1;margin:0 0 12px">3 niveles × 200 sesiones. Una sesión nueva cada día, con situaciones reales.</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px">'+cards+'</div>'+((cur||isM)?'<button class="ci45-b d" style="margin-top:12px" onclick="document.getElementById(\'ci38LangModal\').remove()">Cancelar</button>':"")+'</div></div>';
  document.body.appendChild(m);
};
window.ciSelectLang=function(code){
  if(!window.CU)return;
  localStorage.setItem("ci_lang_"+CU.id,code);CU.ci_selected_lang=code;
  try{if(window.USERS&&USERS[CU.id]){USERS[CU.id].ci_selected_lang=code;if(typeof saveUsers==="function")saveUsers(USERS,CU.id);}}catch(e){}
  var m=$("ci38LangModal");if(m)m.remove();
  note("Idioma activo: "+langObj(code).name,"#10B981");
  window.renderEnhancedCiDashboard();
};

/* ---------- sesión ---------- */
var S=null;
window.ci45Start=function(){
  var code=(window.getUserCiLang&&getUserCiLang())||"en",lv=curLevel(code),done=getDone(code,lv);
  if(playedToday(code)&&!master())return note("Tu siguiente sesión se desbloquea mañana 🌙","#F59E0B");
  if(done>=SESS)return;
  openSession(buildSession(code,lv,done+1,false));
};
window.ci45Practice=function(u){
  var code=(window.getUserCiLang&&getUserCiLang())||"en",lv=curLevel(code);
  var n=unitStart(u)+Math.floor(Math.random()*Math.max(1,unitStart(u+1)-unitStart(u)-1));
  openSession(buildSession(code,lv,n,true));
};
window.cxStartInteractiveSession=function(){window.ci45Start();};
function openSession(s){
  css();S=s;window.__ci45S=S;S.i=0;S.ok=0;S.tot=0;S.res=[];
  var old=$("ci45Session");if(old)old.remove();
  var ov=document.createElement("div");ov.id="ci45Session";ov.className="ci45-ov";
  ov.innerHTML='<div class="ci45-shell"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div><div style="font-size:.68rem;font-weight:800;color:#facc15">'+(S.practice?"REPASO LIBRE":(S.final?"EXAMEN FINAL DEL NIVEL":S.exam?"EXAMEN DE UNIDAD":S.challenge?"RETO ACUMULADO":"SESIÓN "+S.n+" DE "+SESS))+' · '+LEVELS[S.lv].n+'</div><div style="font-weight:900;font-size:1.05rem">'+S.U.e+' '+esc(S.U.t)+'</div></div><button class="ci45-b d" onclick="window.ci45Close()">✕</button></div><div class="ci45-prog" id="ci45Prog"></div><div id="ci45Body"></div></div>';
  document.body.appendChild(ov);
  try{if(window.cx45FxTick)cx45FxTick();}catch(e){}
  step();
}
window.ci45Close=function(){
  if(S&&!S.finished&&S.i>0&&!confirm("¿Salir de la sesión? Perderás el avance de hoy."))return;
  try{speechSynthesis.cancel();}catch(e){}
  var o=$("ci45Session");if(o)o.remove();S=null;
  try{if(window.cx45FxTick)cx45FxTick();}catch(e){}
  window.renderEnhancedCiDashboard();
};
function progBar(){
  var p=$("ci45Prog");if(!p||!S)return;
  var h="";for(var i=0;i<S.ex.length;i++){var r=S.res[i];h+='<i class="'+(r===true?"d":r===false?"x":i===S.i?"c":"")+'"></i>';}
  p.innerHTML=h;
}
function audioBtns(t){S.items.push(t);var i=S.items.length-1;return '<button class="ci45-au" onclick="window.ci45Say('+i+')">🔊 Escuchar</button><button class="ci45-au" style="background:#334155" onclick="window.ci45Say('+i+',0.6)">🐢 Lento</button>';}
function tgHtml(t,big){var r=roman(t),s=shown(t);return '<div class="'+(big?"ci45-big":"")+'">'+esc(s)+'</div>'+(r!==s?'<div class="ci45-rom">'+esc(r)+'</div>':"");}
function step(){
  progBar();
  var b=$("ci45Body");if(!b||!S)return;
  if(S.i>=S.ex.length)return finish();
  var e=S.ex[S.i],code=S.code,h="";
  var tag=e.rev?'<span class="ci45-pill" style="background:#3f2d0a;color:#fde68a">🔁 Repaso</span> ':"";
  S.items=[];
  switch(e.k){
    case "learn":
      h='<div class="ci45-q" style="text-align:left"><div style="font-weight:900;color:#38bdf8">✨ Aprende antes de practicar</div>'+(e.U.tip?'<div style="font-size:.84rem;color:#e0f2fe;background:#0c4a6e;border-radius:10px;padding:10px;margin:8px 0">💡 '+e.U.tip+'</div>':"")+
        e.U.w.concat(e.U.s).map(function(x){return '<div class="ci45-card"><div>'+tgHtml(x.tg)+'<div style="font-size:.8rem;color:#94a3b8">'+esc(x.es)+'</div></div><div>'+audioBtns(x.tg).replace("🔊 Escuchar","🔊").replace("🐢 Lento","🐢")+'</div></div>';}).join("")+'</div><button class="ci45-b g" style="width:100%;padding:13px" onclick="window.ci45Next(null)">Ya lo practiqué →</button>';
      break;
    case "mc":
      h=tag+'<div class="ci45-sub">¿Qué significa?</div><div class="ci45-q">'+tgHtml(e.q.tg,true)+'<div style="margin-top:8px">'+audioBtns(e.q.tg)+'</div></div>'+opts(e.opts,false);
      setTimeout(function(){say(e.q.tg,code);},250);break;
    case "mcr":
      h=tag+'<div class="ci45-sub">¿Cómo se dice?</div><div class="ci45-q"><div class="ci45-big">'+esc(e.q.es)+'</div></div>'+opts(e.opts,true);break;
    case "listen":
      h=tag+'<div class="ci45-sub">🎧 Escucha y elige lo que oíste</div><div class="ci45-q"><div style="font-size:2.4rem">🔊</div>'+audioBtns(e.q.tg)+'</div>'+opts(e.opts,true);
      setTimeout(function(){say(e.q.tg,code);},250);break;
    case "build":
      var tk=tokens(e.q.tg).concat(e.extra||[]);
      S.tiles=shuf(tk.map(function(w,i){return {w:w,i:i};}));S.picked=[];
      h=tag+'<div class="ci45-sub">🧩 Arma la frase</div><div class="ci45-q"><div class="ci45-big">'+esc(e.q.es)+'</div>'+((e.extra||[]).length?'<div class="ci45-sub">Ojo: sobran '+e.extra.length+' palabras</div>':"")+'</div><div class="ci45-tiles ci45-ans" id="ci45Ans"></div><div class="ci45-tiles" id="ci45Pool"></div><button class="ci45-b g" style="width:100%;padding:12px;margin-top:8px" onclick="window.ci45CheckBuild()">Comprobar</button>';
      break;
    case "fill":
      h=tag+'<div class="ci45-sub">✏️ Completa la frase</div><div class="ci45-q"><div class="ci45-big">'+esc(e.text)+'</div><div class="ci45-sub">'+esc(e.q.es)+'</div></div>'+opts(e.opts,true);break;
    case "respond":
      h=tag+'<div class="ci45-sub">💬 Situación real: '+esc(e.ctx)+'</div><div class="ci45-q" style="text-align:left"><div class="ci45-bub a">'+tgHtml(e.q.tg)+'<div style="font-size:.78rem;color:#94a3b8">'+esc(e.q.es)+'</div></div><div style="text-align:center">'+audioBtns(e.q.tg)+'</div><div class="ci45-sub" style="text-align:center">¿Qué respondes?</div></div>'+opts(e.opts,true);
      setTimeout(function(){say(e.q.tg,code);},250);break;
    case "type":
      h=tag+'<div class="ci45-sub">⌨️ Escríbelo en '+esc(langObj(code).name)+(CI45.LANG[code]&&CI45.LANG[code].romanHint?" ("+CI45.LANG[code].romanHint+")":"")+'</div><div class="ci45-q"><div class="ci45-big">'+esc(e.q.es)+'</div></div><input class="ci45-in" id="ci45In" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe tu respuesta"><button class="ci45-b g" style="width:100%;padding:12px;margin-top:8px" onclick="window.ci45CheckType()">Comprobar</button>';
      break;
    case "dict":
      h=tag+'<div class="ci45-sub">📝 Dictado: escribe exactamente lo que escuchas</div><div class="ci45-q"><div style="font-size:2.2rem">🎧</div>'+audioBtns(e.q.tg)+'</div><input class="ci45-in" id="ci45In" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe lo que oíste"><button class="ci45-b g" style="width:100%;padding:12px;margin-top:8px" onclick="window.ci45CheckType()">Comprobar</button>';
      setTimeout(function(){say(e.q.tg,code);},300);break;
    case "speak":
      h=tag+'<div class="ci45-sub">🎙️ Léelo en voz alta</div><div class="ci45-q">'+tgHtml(e.q.tg,true)+'<div class="ci45-sub">'+esc(e.q.es)+'</div><div style="margin-top:8px">'+audioBtns(e.q.tg)+'</div></div><button class="ci45-b y" style="width:100%;padding:13px" id="ci45Mic" onclick="window.ci45Listen()">🎙️ Toca y habla</button><button class="ci45-b d" style="width:100%;margin-top:8px" onclick="window.ci45Next(null)">No puedo hablar ahora (saltar)</button><div id="ci45Heard"></div>';
      break;
    case "dialog":
      var D=e.U.d;
      h='<div class="ci45-sub">🎬 Reto del día a día · '+esc(e.U.ctx)+'</div><div class="ci45-q" style="text-align:left">'+D.map(function(x,i){return '<div class="ci45-bub '+(i%2?"b":"a")+'">'+tgHtml(x.tg)+'<div style="font-size:.78rem;color:#cbd5e1;opacity:.8">'+esc(x.es)+'</div><div>'+audioBtns(x.tg).replace("🔊 Escuchar","🔊").replace("🐢 Lento","🐢")+'</div></div>';}).join("")+'</div><div class="ci45-sub" style="text-align:center">Escucha el diálogo y repítelo en voz alta haciendo los dos papeles.</div><button class="ci45-b g" style="width:100%;padding:13px;margin-top:8px" onclick="window.ci45Next(null)">Listo, lo practiqué →</button>';
      break;
  }
  b.innerHTML=h;
  if(e.k==="build")renderTiles();
  var inp=$("ci45In");if(inp){inp.focus();inp.onkeydown=function(ev){if(ev.key==="Enter")window.ci45CheckType();};}
}
function opts(list,isTg){
  return list.map(function(o,i){return '<button class="ci45-opt" data-i="'+i+'" onclick="window.ci45Pick('+i+')">'+(isTg?tgHtml(o):esc(o))+'</button>';}).join("");
}
window.ci45Pick=function(i){
  var e=S.ex[S.i],ok=e.opts[i]===e.ans;
  Array.prototype.forEach.call(document.querySelectorAll("#ci45Body .ci45-opt"),function(b,k){b.disabled=true;if(e.opts[k]===e.ans)b.classList.add("ok");else if(k===i)b.classList.add("bad");});
  feedback(ok,e);
};
function renderTiles(){
  var a=$("ci45Ans"),p=$("ci45Pool");if(!a||!p)return;
  a.innerHTML=S.picked.map(function(t,k){return '<button class="ci45-tile" onclick="window.ci45Unpick('+k+')">'+esc(t.w)+'</button>';}).join("");
  p.innerHTML=S.tiles.map(function(t,k){return S.picked.indexOf(t)>=0?"":'<button class="ci45-tile" onclick="window.ci45Tile('+k+')">'+esc(t.w)+'</button>';}).join("");
}
window.ci45Tile=function(k){S.picked.push(S.tiles[k]);renderTiles();};
window.ci45Unpick=function(k){S.picked.splice(k,1);renderTiles();};
window.ci45CheckBuild=function(){
  var e=S.ex[S.i];if(!S.picked.length)return;
  var got=norm(S.picked.map(function(t){return t.w;}).join(" "),S.code),want=norm(roman(e.q.tg),S.code);
  feedback(got===want,e);
};
window.ci45CheckType=function(){
  var e=S.ex[S.i],inp=$("ci45In");if(!inp||!inp.value.trim())return;
  var v=norm(inp.value,S.code),targets=[norm(roman(e.q.tg),S.code),norm(shown(e.q.tg),S.code)];
  if(S.code==="ja")targets=targets.map(function(t){return t.replace(/\s+/g,"");}),v=v.replace(/\s+/g,"");
  var best=Math.max.apply(null,targets.map(function(t){return sim(v,t);}));
  var thr=S.lv===0?0.8:0.86;
  inp.disabled=true;
  feedback(best>=thr,e,best<1&&best>=thr?"Casi perfecto: revisa acentos u ortografía.":"");
};
window.ci45Listen=function(){
  var e=S.ex[S.i],R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return window.ci45Next(null);
  var rec=new R();rec.lang=(CI45.LANG[S.code]||{}).tts||"en-US";rec.interimResults=false;rec.maxAlternatives=3;
  var bt=$("ci45Mic");if(bt){bt.disabled=true;bt.textContent="🎙️ Escuchando…";}
  rec.onresult=function(ev){
    var alts=[];for(var i=0;i<ev.results[0].length;i++)alts.push(ev.results[0][i].transcript);
    var want=norm(S.code==="ja"?shown(e.q.tg):roman(e.q.tg),S.code),best=0,heard=alts[0]||"";
    alts.forEach(function(a){var s=sim(norm(a,S.code).replace(S.code==="ja"?/\s+/g:/$^/,""),S.code==="ja"?want.replace(/\s+/g,""):want);if(s>best){best=s;heard=a;}});
    var h=$("ci45Heard");if(h)h.innerHTML='<div class="ci45-sub">Escuché: «'+esc(heard)+'»</div>';
    feedback(best>=0.7,e,best>=0.7?"¡Buena pronunciación!":"Intenta de nuevo despacio, imitando el audio.");
  };
  rec.onerror=function(){if(bt){bt.disabled=false;bt.textContent="🎙️ Toca y habla";}note("No pude escucharte. Revisa el permiso del micrófono o salta este ejercicio.","#F59E0B");};
  rec.onend=function(){if(bt&&bt.textContent.indexOf("Escuchando")>=0){bt.disabled=false;bt.textContent="🎙️ Toca y habla";}};
  try{rec.start();}catch(err){window.ci45Next(null);}
};
function feedback(ok,e,extra){
  if(S.res[S.i]!==undefined)return;
  S.res[S.i]=ok;S.tot++;if(ok)S.ok++;
  try{if(window.cxFeedback)cxFeedback(ok);}catch(x){}
  var b=$("ci45Body");
  var right=e.q?e.q.tg:e.ans;if(e.k==="fill"||e.k==="respond")right=e.k==="fill"?e.q.tg:e.ans;
  var sayIt=right;if(e.k==="mc"){right=e.ans;sayIt=e.q.tg;}
  var div=document.createElement("div");div.className="ci45-fb "+(ok?"ok":"bad");
  div.innerHTML=(ok?"✅ <b>¡Correcto!</b>":"❌ <b>Respuesta correcta:</b>")+'<div style="margin-top:4px">'+tgHtml(right)+'</div>'+(e.q&&e.q.es&&e.k!=="mc"?'<div style="font-size:.8rem;color:#94a3b8">'+esc(e.q.es)+'</div>':"")+(extra?'<div style="font-size:.8rem;margin-top:4px">'+esc(extra)+'</div>':"")+
    '<button class="ci45-b g" style="width:100%;margin-top:10px;padding:12px" onclick="window.ci45Next()">Continuar →</button>';
  b.appendChild(div);
  try{say(sayIt,S.code);}catch(x){}
  progBar();
  div.scrollIntoView({behavior:"smooth",block:"end"});
}
window.ci45Next=function(v){
  if(!S)return;
  if(v===null&&S.res[S.i]===undefined)S.res[S.i]=null;
  /* ejercicio fallado: vuelve al final de la sesión una vez (repaso inmediato) */
  var e=S.ex[S.i];
  if(S.res[S.i]===false&&!e.retry&&e.k!=="learn"&&e.k!=="dialog"){var c=JSON.parse(JSON.stringify(e));c.retry=true;c.rev=true;var at=S.ex.length;if(S.ex[at-1]&&S.ex[at-1].k==="dialog")at--;S.ex.splice(at,0,c);}
  S.i++;step();
};
function finish(){
  var b=$("ci45Body");if(!b||!S)return;
  S.finished=true;
  var graded=S.res.filter(function(x){return x===true||x===false;}).length||1;
  var firstTry=0,firstTot=0;S.ex.forEach(function(e,i){if(!e.retry&&(S.res[i]===true||S.res[i]===false)){firstTot++;if(S.res[i])firstTry++;}});
  var pct=Math.round(firstTry/(firstTot||1)*100),need=(S.exam||S.final)?80:70,pass=pct>=need;
  var msg="",coins=0;
  if(!S.practice&&pass){
    saveDone(S.code,S.lv,S.n);
    coins=S.final?300:S.exam?50:(S.challenge?30:15);
    try{if(window.cxAddCoins33)cxAddCoins33(coins);}catch(e){}
    if(S.final){try{if(window.cxOnAchievement)cxOnAchievement("idioma_nivel",S.code+"_"+S.lv,"CognIdiomas · "+langObj(S.code).name+" "+LEVELS[S.lv].n,"Completó las 200 sesiones del nivel "+LEVELS[S.lv].n+" ("+LEVELS[S.lv].cefr+").");}catch(e){}}
    msg=S.final?"🏆 ¡Terminaste el nivel completo!":S.exam?"📝 ¡Examen de unidad aprobado!":"✅ Sesión "+S.n+" completada. La siguiente se desbloquea mañana.";
  }else if(!S.practice){
    msg="Necesitas "+need+"% para avanzar (sacaste "+pct+"%). Puedes intentarlo de nuevo hoy.";
  }else msg="Repaso terminado. ¡Así se fija lo aprendido!";
  b.innerHTML='<div class="ci45-q"><div style="font-size:3rem">'+(pass?"🎉":"💪")+'</div><div class="ci45-big">'+pct+'% de aciertos</div><div class="ci45-sub">'+esc(msg)+'</div>'+(coins?'<div style="margin-top:8px;font-weight:800;color:#facc15">+'+coins+' CogniCoins</div>':"")+'</div>'+
    (!pass&&!S.practice?'<button class="ci45-b y" style="width:100%;padding:13px" onclick="window.ci45Retry()">Intentar de nuevo</button>':"")+
    '<button class="ci45-b g" style="width:100%;padding:13px;margin-top:8px" onclick="window.ci45Close()">Volver a CognIdiomas</button>';
  progBar();
}
window.ci45Retry=function(){if(!S)return;var s=buildSession(S.code,S.lv,S.n,true);s.practice=false;openSession(s);};


/* Tarjeta del inicio: mostrar el avance real del motor 2.0 */
function tile(){
  var els=document.querySelectorAll(".ci-dash-tile .ci-dt-txt");if(!els.length||!window.CU)return;
  var code=(window.getUserCiLang&&getUserCiLang())||null,L=code?langObj(code):null,lv=code?curLevel(code):0,d=code?getDone(code,lv):0;
  var lock=code&&playedToday(code)&&!master();
  var h='<div class="ci-dt-t">CognIdiomas <span style="font-size:.58rem;background:rgba(15,23,42,.35);padding:2px 6px;border-radius:6px">3 NIVELES × 200</span></div><div class="ci-dt-s">'+(L?L.flag+" "+esc(L.name)+" · "+LEVELS[lv].n+" "+d+"/"+SESS+(lock?" · ✅ hoy listo":" · sesión de hoy pendiente"):"Elige tu idioma y empieza hoy")+'</div>';
  Array.prototype.forEach.call(els,function(e){if(e.getAttribute("data-ci45")!==h){e.innerHTML=h;e.setAttribute("data-ci45",h);}});
}
setInterval(function(){try{tile();}catch(e){}},1500);

/* Para pruebas automáticas */
CI45.buildSession=buildSession;CI45.unitData=unitData;CI45.unitOf=unitOf;CI45.SESS=SESS;
})();
