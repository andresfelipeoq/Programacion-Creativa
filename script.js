const L = (n, q, f) => [n, q, f];
const C = {
1:{n:"Programación Creativa I",yt:"https://youtube.com/playlist?list=PLD3g4mEiBuuU&si=PuqLs4fiIAEVweCF",code:'function saludar(nombre) {\n  return "Hola, " + nombre;\n}\nconsole.log(saludar("mundo"));',u:[
{id:"a1",m:"Unidad 1 · Introducción",t:"Unidad 1. Introducción a la Programación",i:"El primer paso: entender qué es programar y preparar tu entorno de trabajo.",s:[
L("Conceptos básicos de programación","Programar es dar instrucciones precisas a una máquina: algoritmos, datos, entrada, proceso y salida, y la diferencia entre código fuente y programa en ejecución.","Programar será una competencia básica como leer y escribir, incluso cuando la IA ayude a generar código."),
L("Lenguajes de programación y su importancia","Python, JavaScript, Java o C# traducen ideas a instrucciones. Se eligen según el problema: web, datos, juegos, arte o móviles.","Saber varios lenguajes y entender sus paradigmas permite adaptarse rápido a nuevas tecnologías."),
L("IDE y herramientas básicas","Un entorno de desarrollo integrado reúne editor, ejecución y depuración. Visual Studio Code, la terminal y el control de versiones son la base.","Los editores con asistentes de IA aceleran el trabajo, pero entender el código sigue siendo tu responsabilidad.")]},
{id:"a2",m:"Unidad 2 · Fundamentos",t:"Unidad 2. Fundamentos de Programación",i:"Los ladrillos con los que se construye cualquier programa.",s:[
L("Variables y tipos de datos","Una variable es un espacio con nombre que guarda un dato: números, texto, booleanos. El tipo define qué operaciones son posibles.","Elegir bien los tipos evita errores y es la base de los lenguajes con tipado fuerte, cada vez más usados."),
L("Operadores aritméticos y lógicos","Aritméticos (+, -, *, /, %) calculan; lógicos (AND, OR, NOT) y de comparación combinan condiciones verdadero o falso.","La lógica booleana es el fundamento de las bases de datos, los filtros y los sistemas de decisión."),
L("Condicionales y bucles","if-else decide qué camino seguir; for y while repiten acciones mientras se cumpla una condición.","Automatizar tareas repetitivas con bucles y decisiones es la esencia de cualquier flujo de automatización moderno.")]},
{id:"a3",m:"Unidad 3 · Funciones",t:"Unidad 3. Funciones y Modularidad",i:"Dividir un problema grande en piezas pequeñas y reutilizables.",s:[
L("Creación y uso de funciones","Una función es un bloque con nombre que realiza una tarea y se puede invocar muchas veces, evitando repetir código.","Las funciones son la base de las APIs, los microservicios y las herramientas que usan los agentes de IA."),
L("Pasaje de parámetros y retorno de valores","Los parámetros entregan datos a la función y el retorno devuelve el resultado. Permiten funciones generales y combinables.","Diseñar funciones con entradas y salidas claras facilita probarlas y automatizarlas."),
L("Organización en módulos reutilizables","Agrupar funciones relacionadas en archivos o módulos que se importan donde se necesiten.","El código modular permite trabajar en equipo, mantener proyectos grandes y reutilizar librerías de la comunidad.")]},
{id:"a4",m:"Unidad 4 · Estructuras de datos",t:"Unidad 4. Arreglos y Estructuras de Datos Simples",i:"Guardar y organizar muchos datos a la vez.",s:[
L("Arreglos unidimensionales y multidimensionales","Un arreglo guarda una colección ordenada por posición (índice). Los multidimensionales forman tablas o matrices, como una imagen o un tablero.","Las matrices y tensores son la base de imágenes, gráficos y modelos de inteligencia artificial."),
L("Listas y diccionarios","Las listas guardan elementos ordenados y modificables; los diccionarios guardan pares clave-valor para acceder por nombre.","Los diccionarios se parecen al formato JSON, el lenguaje común de las APIs y las bases de datos modernas."),
L("Búsqueda y manipulación de datos","Recorrer, buscar, filtrar, ordenar, agregar y eliminar elementos de un arreglo.","Filtrar y transformar datos es la tarea diaria del análisis de datos y de la programación creativa con datos.")]},
{id:"a5",m:"Unidad 5 · Resolución de problemas",t:"Unidad 5. Introducción a la Resolución de Problemas con Programación",i:"Pensar antes de programar: del problema al algoritmo y al programa que funciona.",s:[
L("Análisis de problemas y diseño de algoritmos","Entender el problema, identificar entradas y salidas, y describir los pasos con pseudocódigo o diagramas de flujo.","Describir bien un problema también es la habilidad clave para trabajar con asistentes de IA."),
L("Estrategias para resolver problemas","Dividir y conquistar, resolver un caso más simple, buscar patrones, probar con ejemplos y mejorar paso a paso.","El pensamiento computacional es útil en cualquier profesión, no solo en la programación."),
L("Implementación y prueba de algoritmos","Convertir el algoritmo en código, probar con casos normales y extremos, depurar y mejorar.","Las pruebas automáticas son parte esencial del desarrollo profesional."),
L("Proyecto de la asignatura","Un proyecto propio que integre variables, decisiones, bucles, funciones y estructuras de datos, con código ordenado y documentado.","Un proyecto publicado es tu mejor carta de presentación y el comienzo de tu portafolio.")]}
]},
2:{n:"Programación Creativa II",yt:"https://youtube.com/playlist?list=PLSizDxvUuuqc&si=OAQ7TsUNLMkRoJiH",code:'class Particula {\n  constructor(x, y) { this.x = x; this.y = y; }\n  mover() { this.x += 1; }\n}\nconst p = new Particula(10, 20);',u:[
{id:"b1",m:"Unidad 1 · Repaso y objetos",t:"Unidad 1. Repaso de Programación Creativa I y Conceptos Básicos de Objetos",i:"Se repasa lo aprendido y se da el salto a pensar en objetos.",s:[
L("Repaso de conceptos fundamentales y aplicaciones","Variables, condicionales, bucles, funciones y estructuras de datos aplicados a proyectos creativos.","Una base sólida acelera el aprendizaje de cualquier paradigma o lenguaje nuevo."),
L("Introducción a la programación orientada a objetos (POO)","Paradigma que modela el programa como objetos que combinan datos y comportamiento, como en el mundo real.","La POO sigue dominando el software empresarial, los videojuegos y los frameworks modernos."),
L("Clases, objetos, atributos y métodos","La clase es el molde; el objeto, una instancia; los atributos son sus datos; los métodos, sus acciones.","Modelar bien con clases hace el código más claro, reutilizable y fácil de ampliar.")]},
{id:"b2",m:"Unidad 2 · Herencia y polimorfismo",t:"Unidad 2. Herencia y Polimorfismo",i:"Reutilizar y extender comportamientos entre objetos relacionados.",s:[
L("Herencia: subclases y superclases","Una subclase hereda atributos y métodos de una superclase y puede añadir o cambiar los suyos.","Reutilizar sin copiar reduce errores, aunque hoy se combina con composición para mayor flexibilidad."),
L("Polimorfismo: interfaces y clases abstractas","Objetos distintos responden al mismo mensaje de maneras diferentes. Las interfaces y clases abstractas definen contratos.","Es la base de los sistemas extensibles, como los complementos y las arquitecturas modulares."),
L("Herencia y polimorfismo en proyectos creativos","Familias de formas, personajes o partículas que comparten comportamiento pero se ven y se mueven distinto.","Los motores de videojuegos y de arte generativo se construyen con estas jerarquías.")]},
{id:"b3",m:"Unidad 3 · Encapsulamiento",t:"Unidad 3. Encapsulamiento y Modificación de Comportamiento",i:"Proteger el estado de los objetos y adaptarlos mientras el programa corre.",s:[
L("Encapsulamiento: ocultar datos y métodos","Esconder los detalles internos y exponer solo lo necesario para garantizar la integridad del objeto.","El encapsulamiento reduce errores y es clave para la seguridad y el mantenimiento a largo plazo."),
L("Modificación de comportamiento en tiempo de ejecución","Cambiar lo que hace un objeto mientras el programa corre: estados, estrategias, funciones como parámetros.","Los sistemas adaptables y las experiencias personalizadas dependen de esta flexibilidad."),
L("Atributos privados, getters y setters","Los atributos privados no se tocan desde fuera; los getters leen y los setters modifican con validación.","Validar al asignar datos evita estados inválidos y fallas difíciles de rastrear.")]},
{id:"b4",m:"Unidad 4 · POO creativa",t:"Unidad 4. Programación Creativa Orientada a Objetos",i:"Poner la POO al servicio de proyectos artísticos e interactivos.",s:[
L("Integración de conceptos POO en proyectos creativos","Combinar clases, herencia y encapsulamiento para organizar un proyecto con muchos elementos.","Estructurar bien un proyecto creativo es la misma habilidad que se usa en software profesional."),
L("Aplicaciones interactivas con objetos y eventos","Objetos que reaccionan a clics, teclas, movimiento del mouse o del tiempo.","La programación basada en eventos es la base de la web, los móviles y los videojuegos."),
L("Clases y objetos personalizados para proyectos artísticos","Crear tus propios pinceles, partículas, personajes o instrumentos como clases reutilizables.","Las herramientas creativas propias te dan una identidad y un portafolio distintivos.")]},
{id:"b5",m:"Unidad 5 · Animación y gráficos",t:"Unidad 5. Animaciones y Gráficos Avanzados",i:"Dar vida a los objetos con movimiento, color y datos.",s:[
L("Animaciones complejas con objetos y eventos","Un ciclo de dibujo actualiza posición, velocidad y estado de muchos objetos cuadro a cuadro.","La animación fluida y eficiente es clave en juegos, interfaces y experiencias inmersivas."),
L("Gráficos avanzados y bibliotecas","Bibliotecas como p5.js, Three.js o Processing facilitan formas, color, 3D y efectos.","Los gráficos aceleran por GPU y llegan al navegador con WebGL y WebGPU."),
L("Arte generativo y visualización de datos","Arte creado con reglas, azar y datos: patrones, ruido, fractales y gráficos que cambian con la información.","El arte generativo y la visualización de datos se cruzan con la IA y abren nuevas profesiones.")]},
{id:"b6",m:"Unidad 6 · Interacción",t:"Unidad 6. Interacción con el Usuario",i:"Diseñar programas que las personas disfruten usar.",s:[
L("Interacción mediante objetos y eventos","Botones, controles y elementos que responden a las acciones del usuario con retroalimentación inmediata.","Las interfaces se amplían a voz, gestos y realidad aumentada."),
L("Interfaces de usuario amigables","Claridad, consistencia, buen contraste, tamaños legibles y accesibilidad para todas las personas.","La accesibilidad y el diseño inclusivo son requisitos y también ventaja competitiva."),
L("Pruebas de usabilidad y retroalimentación","Observar a personas reales usando tu proyecto, medir dónde se confunden y mejorar.","Escuchar al usuario con datos reales es la práctica que distingue a los buenos productos.")]},
{id:"b7",m:"Unidad 7 · Equipo",t:"Unidad 7. Colaboración y Proyectos en Equipo",i:"Programar con otras personas: organización, comunicación y control de cambios.",s:[
L("Trabajo en equipo en proyectos de POO","Definir clases y responsabilidades comunes, estilos de código y acuerdos de trabajo.","Casi todo el software profesional se construye en equipo, a menudo a distancia."),
L("Colaboración efectiva y división de tareas","Dividir el proyecto en partes, asignar responsables, usar tableros, reuniones breves y revisión de código.","La comunicación clara y la colaboración con asistentes de IA serán habilidades diferenciadoras."),
L("Gestión de versiones y control de cambios","Git y GitHub registran cada cambio, permiten ramas, fusiones, revisión y volver atrás si algo falla.","Git es el estándar mundial y la base del trabajo colaborativo y de la automatización del despliegue.")]},
{id:"b8",m:"Unidad 8 · Multimedia y sonido",t:"Unidad 8. Integración de Multimedia y Sonido",i:"Imágenes, audio y video como objetos dentro de tus proyectos.",s:[
L("Objetos con imágenes, sonidos y otros medios","Cargar y controlar imágenes, audio y video como objetos con sus propios atributos y métodos.","Las experiencias multimedia son el centro del entretenimiento, la educación y el comercio digital."),
L("Efectos visuales y sonoros","Filtros, transparencias, mezclas, síntesis y análisis de sonido que reaccionan a la interacción.","El audio espacial y los efectos en tiempo real aumentan la inmersión."),
L("Experiencias multimedia interactivas","Combinar gráficos, sonido y eventos en obras que el público pueda tocar y escuchar.","Las instalaciones interactivas y los mundos virtuales se apoyan en estas habilidades.")]}
]}
};
const $ = id => document.getElementById(id), menu = $("menu"), cont = $("contenido"), q = $("buscar");
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const card = t => `<div class="item" data-t="${esc((t[0]+" "+t[1]+" "+t[2]).toLowerCase())}"><b>${esc(t[0])}</b>${esc(t[1])}<span class="fut"><i>Hacia el futuro</i>${esc(t[2])}</span></div>`;
let cur = 1;
function set(id, open, scroll){
  document.getElementById("p-"+id).classList.toggle("abierto", open);
  menu.querySelector(`[data-id="${id}"]`).setAttribute("aria-expanded", open);
  if(open && scroll) document.getElementById("p-"+id).scrollIntoView({block:"start"});
}
const todas = f => C[cur].u.forEach(u => f(u.id));
function toggle(id){const open=!$("p-"+id).classList.contains("abierto");todas(i=>set(i,false));set(id,open,true)}
function mostrar(c){
  cur = c; const D = C[c]; document.body.dataset.c = c; q.value = "";
  document.querySelectorAll(".curso").forEach(b => b.setAttribute("aria-pressed", b.dataset.c == c));
  $("yt").href = D.yt; $("yt").textContent = "Ver " + D.n + " en YouTube"; $("code").textContent = D.code;
  menu.innerHTML = D.u.map(u => `<button class="tab" type="button" data-id="${u.id}" aria-expanded="false" aria-controls="p-${u.id}">${u.m}</button>`).join("");
  cont.innerHTML = D.u.map(u => `<article class="panel" id="p-${u.id}"><header data-id="${u.id}"><h2>${u.t}</h2><span class="mas" aria-hidden="true">+</span></header><div class="cuerpo"><div><div class="inner"><p class="intro">${u.i}</p><div class="grid">${u.s.map(card).join("")}</div></div></div></div></article>`).join("");
  set(D.u[0].id, true); fxColor();
}
menu.addEventListener("click", e => {const b=e.target.closest(".tab");if(b)toggle(b.dataset.id)});
cont.addEventListener("click", e => {const h=e.target.closest("header[data-id]");if(h)toggle(h.dataset.id)});
document.querySelectorAll(".curso").forEach(b => b.onclick = () => mostrar(+b.dataset.c));
$("abrirTodo").onclick = () => todas(i => set(i, true));
$("cerrarTodo").onclick = () => todas(i => set(i, false));
q.addEventListener("input", () => {
  const v = q.value.trim().toLowerCase();
  document.querySelectorAll(".item").forEach(i => i.classList.toggle("hide", !!v && !i.dataset.t.includes(v)));
  if(v) todas(i => set(i, document.querySelectorAll(`#p-${i} .item:not(.hide)`).length > 0));
});
// Fondo generativo: nodos que se conectan y huyen del cursor
const cv = $("fx"), cx = cv.getContext("2d"); let W, H, P = [], mx = -999, my = -999, color = "#1766e0";
function fxColor(){color = getComputedStyle(document.body).getPropertyValue("--a").trim()}
function ajustar(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(70,W/16|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:Math.random()-.5,vy:Math.random()-.5}))}
function dibujar(){
  cx.clearRect(0,0,W,H); cx.fillStyle = cx.strokeStyle = color;
  P.forEach(p => {p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<90){p.x+=dx/d*2;p.y+=dy/d*2}
    cx.beginPath();cx.arc(p.x,p.y,2.2,0,6.3);cx.fill()});
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);
    if(d<110){cx.globalAlpha=1-d/110;cx.beginPath();cx.moveTo(P[i].x,P[i].y);cx.lineTo(P[j].x,P[j].y);cx.stroke();cx.globalAlpha=1}}
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches) requestAnimationFrame(dibujar);
}
cv.parentElement.addEventListener("mousemove", e => {const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
addEventListener("resize", ajustar);
ajustar(); mostrar(1); dibujar();
