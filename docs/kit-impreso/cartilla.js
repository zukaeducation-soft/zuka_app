// Cartilla del estudiante (todos los componentes) y guías del docente (una por componente) de un bloque del Preicfes.
// Lee docs/kit-impreso/cartilla/bloque-N/<componente>.js (formato en cartilla/FORMATO.md) y escribe out/cartilla-N/*.html.
// Uso: node docs/kit-impreso/cartilla.js [N=1]
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const N = process.argv[2] || '1';
const RAIZ = path.join(__dirname, '..', '..');
const SRC = path.join(__dirname, 'cartilla', `bloque-${N}`);
const OUT = path.join(__dirname, 'out', `cartilla-${N}`);
const URL = 'https://zukaapp-mu.vercel.app';
const TEMARIO = vm.runInNewContext(fs.readFileSync(path.join(RAIZ, 'js/courses/preicfes-temario.js'), 'utf8') + ';PI_TEMARIO', {});

// ── componentes ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const ICONO = {
  matematicas: '<path d="M5 19L19 5M7.5 9.5a2 2 0 100-4 2 2 0 000 4zM16.5 18.5a2 2 0 100-4 2 2 0 000 4z"/>',
  lectura: '<path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5v13"/>',
  sociales: '<path d="M3 20h18M5 20V10M9.5 20V10M14.5 20V10M19 20V10M3 10l9-6 9 6z"/>',
  ciencias: '<path d="M9.5 3h5M10.5 3v6L5 19a1.3 1.3 0 001.2 2h11.6A1.3 1.3 0 0019 19l-5.5-10V3M7.5 15h9"/>',
  ingles: '<path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5"/>',
};
const COMP = {
  matematicas: { nombre: 'Matemáticas', k: '#2563eb', kt: '#e8effe', kd: '#1e3a8a',
    mide: ['Interpretar y representar información en tablas, gráficas y fórmulas.', 'Formular un plan y ejecutarlo: plantear la operación correcta y resolverla.', 'Argumentar: decidir si un procedimiento o una afirmación es válida.'],
    claves: ['**El contexto primero.** Casi ninguna pregunta pide una cuenta suelta: pide decidir qué cuenta sirve. En clase, plantear vale más que calcular.', '**El error es el material.** La actividad típica es corregir un procedimiento ajeno: obliga a argumentar, que es lo que menos se practica.', '**Estimar antes de operar.** Pide siempre una predicción («¿más o menos de la mitad?»). Descarta dos opciones sin hacer cuentas.'],
    falla: 'Operar bien la cuenta equivocada: sumar porcentajes de bases distintas, usar regla de tres directa donde es inversa o leer mal la escala de una gráfica.',
    bloque: [['2 y 3', 'Operar sin Miedo'], ['4 y 5', 'Proporciones y Porcentajes'], ['6 y 7', 'Datos y Gráficas']] },
  lectura: { nombre: 'Lectura crítica', k: '#7c3aed', kt: '#f1ebfe', kd: '#4c1d95',
    mide: ['Identificar y entender lo que el texto dice de forma explícita.', 'Comprender cómo se articulan las partes del texto para darle un sentido global.', 'Reflexionar sobre el texto y evaluar su contenido: intención, argumentos y supuestos.'],
    claves: ['**Leer con lápiz.** Una palabra al margen por párrafo. Quien anota no tiene que releer el texto en cada pregunta.', '**La respuesta está en el texto.** Cada opción marcada se justifica señalando la línea que la sostiene, no «porque me suena».', '**Primero la pregunta.** Enseña a leer el enunciado antes que el texto: cambia qué se busca al leer.'],
    falla: 'Responder con lo que se sabe del tema y no con lo que dice el texto, y elegir la opción que es verdad pero no responde lo que se pregunta.',
    bloque: [['2 y 3', 'Lo que Dice el Texto'], ['4 y 5', 'Cómo se Arma un Texto'], ['6 y 7', 'Leer entre Líneas']] },
  sociales: { nombre: 'Sociales y ciudadanas', k: '#c2410c', kt: '#fdeee4', kd: '#7c2d12',
    mide: ['Pensamiento social: usar conceptos básicos de las ciencias sociales y de la Constitución.', 'Interpretar y analizar perspectivas: quién habla, qué interés tiene y qué fuente lo respalda.', 'Pensamiento reflexivo y sistémico: ver las dimensiones de un problema y los efectos de una decisión.'],
    claves: ['**Casos, no definiciones.** La prueba no pregunta qué es una tutela: describe una situación y pregunta qué sirve. La clase trabaja casos.', '**Siempre hay más de un actor.** Cada grupo defiende a uno. Entender por qué el otro piensa distinto es la competencia que más pesa.', '**La Constitución como herramienta.** Derechos, mecanismos y organismos se aprenden usándolos para resolver un caso.'],
    falla: 'Elegir la opción que suena más justa en vez de la que corresponde a la norma, y confundir qué organismo o mecanismo sirve para cada situación.',
    bloque: [['2 y 3', 'Constitución y Estado'], ['4 y 5', 'Derechos, Deberes y Diversidad'], ['6 y 7', 'Participación y Control']] },
  ciencias: { nombre: 'Ciencias naturales', k: '#0f766e', kt: '#e1f4f1', kd: '#134e4a',
    mide: ['Uso comprensivo del conocimiento científico: reconocer conceptos en una situación.', 'Explicación de fenómenos: construir y evaluar explicaciones con modelos.', 'Indagación: preguntas, variables, datos y conclusiones que sí se pueden sacar.'],
    claves: ['**Los datos mandan.** Una conclusión solo vale si la tabla o la gráfica la sostiene. Pregunta siempre: «¿qué dato lo muestra?».', '**Tres preguntas a todo experimento.** ¿Qué cambio?, ¿qué mido?, ¿qué dejo igual? Con eso se resuelve la tercera parte de la prueba.', '**Del fenómeno al concepto.** Empieza por algo que se pueda ver en el salón y llega después al nombre y a la fórmula.'],
    falla: 'Concluir más de lo que los datos permiten, confundir la variable que se cambia con la que se mide y leer mal los ejes de una gráfica.',
    bloque: [['2 y 3', 'Medir y Leer Datos'], ['4 y 5', 'Indagación Científica'], ['6 y 7', 'Materia y Mezclas']] },
  ingles: { nombre: 'Inglés', k: '#be185d', kt: '#fde8f1', kd: '#831843',
    mide: ['Siete partes que suben de nivel: avisos, vocabulario, conversaciones, gramática en contexto y lectura.', 'Comprensión de textos cortos y largos: lo literal y lo que se infiere.', 'Niveles del Marco Común Europeo, desde antes de A1 hasta B1 y más.'],
    claves: ['**Asegurar las primeras partes.** Avisos, vocabulario y conversaciones dan puntos rápidos a todo el grupo. Van primero.', '**La palabra clave.** En cada aviso o diálogo hay una o dos palabras que deciden la respuesta. Se subrayan antes de mirar las opciones.', '**Hablar aunque la prueba no lo pida.** Decir el aviso o el diálogo en voz alta fija el vocabulario mejor que una lista.'],
    falla: 'Traducir palabra por palabra, caer en falsos amigos y dejar en blanco las partes de lectura por falta de tiempo.',
    bloque: [['2 y 3', 'Avisos y Vocabulario'], ['4 a 7', 'El Verbo Paso a Paso']] },
};
const ORDEN = Object.keys(COMP);

// ── utilidades ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const tx = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/_{3,}/g, '<span class="hueco"></span>');
const rg = (n) => '<i class="rg"></i>'.repeat(n);
const L = 'ABCD';
const ico = (c, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24">${ICONO[c]}</svg>`;
const tema = (c) => `style="--k:${COMP[c].k};--kt:${COMP[c].kt};--kd:${COMP[c].kd}"`;

const marca = fs.readFileSync(path.join(RAIZ, 'js/marca.js'), 'utf8');
const BRAIN = marca.match(/const BRAIN_HTML = '([^']+)'/)[1];
const WORD = marca.match(/const WORDMARK = '([^']+)'/)[1];
let nb = 0;
const logo = (h = 9) => `<span class="logo">${BRAIN.replace(/__ID__/g, 'zg' + (++nb)).replace('<svg ', `<svg style="height:${h}mm" `)}${WORD.replace('<svg ', `<svg style="height:${h * 0.42}mm" `)}</span>`;

let QR = null;
try { QR = require('qrcode'); } catch (e) { /* sin la librería se dibuja un marco vacío */ }
const qr = (texto) => {
  if (!QR) return '<svg class="qr" viewBox="0 0 10 10"><rect x=".5" y=".5" width="9" height="9" fill="none" stroke="#10223f"/></svg>';
  const m = QR.create(texto, { errorCorrectionLevel: 'M' }).modules;
  let d = '';
  for (let y = 0; y < m.size; y++) for (let x = 0; x < m.size; x++) if (m.get(x, y)) d += `M${x} ${y}h1v1h-1z`;
  return `<svg class="qr" viewBox="-1 -1 ${m.size + 2} ${m.size + 2}"><path d="${d}" fill="#10223f"/></svg>`;
};

const mundoDe = (c, id) => {
  const i = TEMARIO[c].findIndex((m) => m[0] === id);
  if (i < 0) throw new Error(`mundo desconocido: ${id}`);
  return { n: i + 1, titulo: TEMARIO[c][i][1], lecciones: TEMARIO[c][i][2] };
};

// ── cartilla del estudiante ──────────────────────────────────────────────────────────────────────────────────────────────
const cabMundo = (c, m, extra = '') => `<header class="mh">
  <div class="mh-i">${ico(c)}</div>
  <div class="mh-t"><p class="mh-k">${COMP[c].nombre} · Mundo ${m.n}</p><h2>${esc(m.titulo)}</h2>
    <p class="mh-l">${m.lecciones.map((l, i) => `<span><b>${i + 1}</b>${esc(l)}</span>`).join('')}</p></div>${extra}</header>`;

const paso = (n, t, meta) => `<h3 class="paso"><b>${n}</b>${t}<span>${meta}</span></h3>`;

function mundoEstudiante(c, w) {
  const m = mundoDe(c, w.id);
  const e = w.estudiante;
  const pasos = e.actividad.pasos.map((p, i) => `<div class="ap"><p><b>${String.fromCharCode(97 + i)}</b><span>${tx(p.t)}</span></p>${rg(p.renglones)}</div>`).join('');
  const largo = e.examen.some((p) => (p.q + p.o.join('')).length > 430 || p.fig);
  const nj = largo ? 1 : 2;
  const preg = (p, i) => `<div class="ex"><p class="ex-q"><b>${i + 1}</b>${tx(p.q)}</p>${p.fig ? `<div class="fig">${p.fig}</div>` : ''}
    <ol class="ex-o">${p.o.map((o, j) => `<li><span class="bb">${L[j]}</span>${tx(o)}</li>`).join('')}</ol>
    <div class="ex-j"><p><b>Marco la <span class="cj"></span> porque</b></p>${rg(nj)}<p><b>Descarto las otras porque</b></p>${rg(nj)}</div></div>`;
  return `<section class="mundo" ${tema(c)}>
<div class="pag">
  ${cabMundo(c, m, `<div class="mh-q">${qr(URL)}<p>Antes de clase<br><b>haz las lecciones</b></p></div>`)}
  <div class="hero"><div class="hero-i">${e.ilustracion}</div>
    <div class="hero-t"><p class="gancho">${tx(e.gancho)}</p>
      <p class="mini">Lo que ya viste en la plataforma</p><ul class="rec">${e.recuerda.map((r) => `<li>${tx(r)}</li>`).join('')}</ul></div></div>
  ${paso(1, 'Reto de arranque', 'Solo · 5 min')}
  <div class="reto"><p>${tx(e.reto.q)}</p>${e.reto.fig ? `<div class="fig">${e.reto.fig}</div>` : ''}${rg(e.reto.renglones)}</div>
  ${paso(2, `Actividad · ${esc(e.actividad.titulo)}`, `${esc(e.actividad.organizacion)} · ${esc(e.actividad.tiempo)}`)}
  <p class="intro">${tx(e.actividad.intro)}</p>
  ${e.actividad.fig ? `<div class="fig act">${e.actividad.fig}</div>` : ''}
</div>
<div class="pag${largo ? ' denso' : ''}">
  <p class="sigue">${ico(c)}${COMP[c].nombre} · ${esc(m.titulo)} <span>sigue la actividad</span></p>
  <div class="pasos">${pasos}</div>
  ${paso(3, 'Como en el examen', 'Solo, luego compara · 15 min')}
  <div class="exs">${e.examen.map(preg).join('')}</div>
  <div class="boleto"><p class="tras"><b>Después de clase</b><span><i class="ck"></i>Anoté mis errores en «Mi avance»</span><span><i class="ck"></i>Hice un reto del gimnasio</span><span><i class="ck"></i>Repasé lo que me asignaron</span></p><p class="tij">Recorta y entrega al salir</p>
    <div class="bo"><div class="bo-c"><b>4</b><span>Boleto<br>de salida</span></div>
      <div class="bo-q"><p>${tx(e.boleto)}</p>${rg(2)}</div>
      <div class="bo-n"><p>Nombre</p><i class="rg"></i><p>Grupo</p><i class="rg"></i></div></div></div>
</div></section>`;
}

const ARTE_PORTADA = `<svg class="arte" viewBox="0 0 520 420" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="#10223f" stroke-width="1.6" opacity=".55"><path d="M118 300L210 150L330 232L420 96M210 150L300 64M330 232L262 352L118 300M330 232L452 300"/></g>
  <circle cx="330" cy="232" r="74" fill="#10223f"/>
  <g transform="translate(330 232) scale(3.4) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18V7l8-3 8 3v11M4 18l8 3 8-3M12 10v11M8 9.5v6M16 9.5v6"/></g>
  ${[['matematicas', 210, 150, 54], ['lectura', 420, 96, 44], ['sociales', 118, 300, 48], ['ciencias', 262, 352, 42], ['ingles', 452, 300, 40]].map(([c, x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 9}" fill="${COMP[c].kt}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${COMP[c].k}"/>
    <g transform="translate(${x} ${y}) scale(${r / 13}) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONO[c]}</g>`).join('')}
  <circle cx="300" cy="64" r="13" fill="#f5b83d"/><circle cx="60" cy="196" r="8" fill="#f5b83d"/><circle cx="486" cy="196" r="6" fill="#10223f"/><circle cx="170" cy="386" r="6" fill="#10223f"/>
  <g fill="none" stroke="#10223f" stroke-width="1.6"><circle cx="60" cy="196" r="15"/><circle cx="300" cy="64" r="22"/></g>
</svg>`;

function portada(kicker, titulo, lead, pie, datos) {
  return `<section class="portada"><div class="pt-top">${logo(11)}<span class="pt-tag">${kicker}</span></div>
  ${ARTE_PORTADA}
  <h1>${titulo}</h1><p class="lead">${lead}</p>
  ${datos ? `<div class="pt-datos">${datos.map((d) => `<p><span>${d}</span><i></i></p>`).join('')}</div>` : ''}
  <p class="pt-pie">${pie}</p></section>`;
}

function comoSeUsa(mundos) {
  const pasos = [
    ['Aprende', 'Antes de clase', 'Haz en la plataforma las lecciones de la semana: una al día, unos 25 minutos. Escanea el código del mundo o entra con tu tarjeta de acceso.', 'M4 5h16v11H4zM9 20h6M12 16v4'],
    ['Trabaja', 'En clase', 'Abre la cartilla en el mundo de la semana. Reto de arranque, actividad con tus compañeros y dos preguntas como en el examen.', 'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3'],
    ['Entrega', 'Al salir', 'Recorta el boleto de salida y entrégalo. Con él tu docente sabe cómo quedó el grupo y qué reforzar.', 'M4 8h16v8H4zM8 8v8M16 12h.01'],
    ['Afianza', 'Después de clase', 'Anota tus errores en «Mi avance» y haz un reto del gimnasio. Si tu docente te asignó refuerzo, lo verás al entrar.', 'M5 12l4 4L19 6'],
  ];
  const partes = [
    ['1', 'Reto de arranque', '5 min', 'Una pregunta para responder solo y a mano. Muestra si la lección quedó clara.'],
    ['2', 'Actividad', '20 min', 'Un caso para trabajar en parejas o en grupos de tres: discutir, corregir, anotar, diseñar.'],
    ['3', 'Como en el examen', '15 min', 'Dos preguntas A–D. Marcas, escribes por qué y por qué descartas las otras.'],
    ['4', 'Boleto de salida', '5 min', 'Una pregunta corta que recortas y entregas antes de salir.'],
  ];
  const semanas = ['2 y 3', '4 y 5', '6 y 7'];
  const hecho = new Set(mundos.map((x) => x.titulo));
  const celda = (c, s) => {
    const b = COMP[c].bloque.find((x) => x[0] === s) || COMP[c].bloque.find((x) => x[0][0] === s[0]);
    if (!b) return `<td class="mp-v" style="--k:${COMP[c].k};--kt:${COMP[c].kt}"><span class="cont">continúa</span></td>`;
    return `<td style="--k:${COMP[c].k};--kt:${COMP[c].kt}"><span class="mp-m${hecho.has(b[1]) ? ' on' : ''}">${esc(b[1])}</span></td>`;
  };
  return `<section class="pag uso">
  <p class="kicker">Cómo se usa</p><h2 class="h-sec">Tu semana Zuka</h2>
  <p class="p-lead">La plataforma te explica el tema. Esta cartilla es para lo que se hace en clase: con lápiz, con tus compañeros y con tu docente. Por eso aquí no hay teoría: hay retos, casos y preguntas para justificar.</p>
  <div class="sem">${pasos.map((p, i) => `<div class="sem-p"><div class="sem-i"><svg viewBox="0 0 24 24"><path d="${p[3]}"/></svg></div><p class="sem-n">${i + 1}. ${p[0]}</p><p class="sem-c">${p[1]}</p><p>${p[2]}</p></div>`).join('')}</div>
  <h3 class="h-sub">Cada mundo, dos páginas y cuatro partes</h3>
  <div class="partes">${partes.map((p) => `<div class="parte"><b>${p[0]}</b><div><p class="pa-t">${p[1]} <span>${p[2]}</span></p><p>${p[3]}</p></div></div>`).join('')}</div>
  <h3 class="h-sub">El mapa de la Cartilla ${N} · semanas 2 a 7</h3>
  <table class="mapa"><thead><tr><th>Semanas</th>${ORDEN.map((c) => `<th style="--k:${COMP[c].k}">${ico(c)}${COMP[c].nombre}</th>`).join('')}</tr></thead>
  <tbody>${semanas.map((s) => `<tr><td class="mp-s">${s}</td>${ORDEN.map((c) => celda(c, s)).join('')}</tr>`).join('')}
  <tr class="mp-c"><td class="mp-s">8</td><td colspan="5">Semana de corte · Simulacro 2 en papel · clase de errores · meta para el siguiente bloque</td></tr></tbody></table>
  <h3 class="h-sub">Los simulacros en papel</h3>
  <div class="sims">${[['Semana 1', 'Simulacro diagnóstico', 'Tu punto de partida'], ['Semana 8', 'Simulacro 2', 'Corte 1'], ['Semana 15', 'Simulacro 3', 'Corte 2'], ['Semana 22', 'Simulacro 4', 'Corte final']].map((x, i) => `<div${i ? '' : ' class="on"'}><span>${x[0]}</span><b>${x[1]}</b><p>${x[2]}</p></div>`).join('')}</div>
  <p class="nota">Cada simulacro tiene dos sesiones, 120 preguntas y su hoja de respuestas. Después de cada uno llenas tu cuaderno de errores, al final de esta cartilla.</p>
  <p class="nota">Semana 1: simulacro diagnóstico y entrega de tarjetas de acceso. Los mundos resaltados son los que trae completos esta muestra.</p>
</section>`;
}

function miAvance() {
  const filas = ORDEN.map((c) => `<tr style="--k:${COMP[c].k};--kt:${COMP[c].kt}"><td class="av-c">${ico(c)}${COMP[c].nombre}</td><td></td><td></td><td></td><td></td></tr>`).join('');
  const sem = [2, 3, 4, 5, 6, 7].map((s) => `<tr><td class="av-s">Semana ${s}</td>${'<td><i class="ck"></i></td>'.repeat(4)}<td></td></tr>`).join('');
  const causas = ['No entendí la pregunta', 'Me faltaba el concepto', 'Hice mal una cuenta', 'Caí en la opción trampa', 'No me alcanzó el tiempo'];
  const err = [1, 2, 3, 4, 5, 6, 7, 8].map(() => `<tr><td></td><td></td><td>${causas.map((_, i) => `<span class="bb s">${i + 1}</span>`).join('')}</td><td></td></tr>`).join('');
  return `<section class="pag avance">
  <p class="kicker">Mi avance</p><h2 class="h-sec">De dónde salgo y a dónde voy</h2>
  <h3 class="h-sub">Mi punto de partida · simulacro diagnóstico</h3>
  <table class="av"><thead><tr><th>Componente</th><th>Aciertos de 24</th><th>Mi mundo más flojo</th><th>Meta para el corte 1</th><th>Resultado en el corte 1</th></tr></thead><tbody>${filas}
  <tr class="av-g"><td class="av-c">Puntaje global (0 a 500)</td><td></td><td class="na"></td><td></td><td></td></tr></tbody></table>
  <h3 class="h-sub">Mi semana · marca lo que hiciste</h3>
  <table class="av sm"><thead><tr><th></th><th>Lecciones en la plataforma</th><th>Clases con la cartilla</th><th>Boletos entregados</th><th>Reto del gimnasio</th><th>Lo que más me costó</th></tr></thead><tbody>${sem}</tbody></table>
  <h3 class="h-sub">Cuaderno de errores · una fila por cada pregunta que fallé</h3>
  <table class="av er"><thead><tr><th>Prueba y pregunta</th><th>Marqué · era</th><th>Por qué fallé</th><th>Qué voy a repasar (mundo y lección)</th></tr></thead><tbody>${err}</tbody></table>
  <p class="nota causas">${causas.map((x, i) => `<span><b>${i + 1}</b> ${x}</span>`).join('')}</p>
</section>`;
}

// ── guía del docente ─────────────────────────────────────────────────────────────────────────────────────────────────────
function orientacion(c) {
  const C = COMP[c];
  return `<section class="pag ori" ${tema(c)}>
  <p class="kicker">Cómo orientar el componente</p><h2 class="h-sec">${C.nombre}</h2>
  <div class="ori-2"><div><h3 class="h-sub">Qué mide la prueba</h3><ul class="pt">${C.mide.map((x) => `<li>${tx(x)}</li>`).join('')}</ul>
    <div class="aviso"><p class="mini">Donde más se pierde puntaje</p><p>${tx(C.falla)}</p></div></div>
  <div><h3 class="h-sub">Tres claves para tu clase</h3><ol class="cl">${C.claves.map((x) => `<li>${tx(x)}</li>`).join('')}</ol></div></div>
  <h3 class="h-sub">Tu semana, en tres momentos</h3>
  <div class="tres"><div><b>Antes de clase · 5 min</b><p>Abre tu tablero. Mira cuántos terminaron la lección, el porcentaje de aciertos y el error más repetido. Elige la clase.</p></div>
    <div><b>En clase · una hora</b><p>Reto de arranque, actividad, «Como en el examen» y boleto de salida. La página de cada mundo te dice cómo.</p></div>
    <div><b>Después · 5 min</b><p>Cuenta los boletos. Asigna refuerzo desde el portal a quien falló y el reto de Élite a quien va sobrado.</p></div></div>
  <h3 class="h-sub">El tablero decide la clase</h3>
  <div class="deci"><div class="d-base"><b>Menos del 40 %</b><span>o menos de la mitad hizo la lección</span><p>Clase de base</p></div>
    <div class="d-norm"><b>Entre 40 % y 70 %</b><span>el grupo va con lo esperado</span><p>Clase normal</p></div>
    <div class="d-reto"><b>Más del 70 %</b><span>el grupo ya domina la lección</span><p>Clase de reto</p></div></div>
  <h3 class="h-sub">Calendario del bloque ${N}</h3>
  <table class="t"><thead><tr><th>Semanas</th><th>Mundo</th><th>Lecciones que el estudiante hace en la plataforma</th></tr></thead><tbody>
  ${C.bloque.map(([s, t]) => { const m = TEMARIO[c].find((x) => x[1] === t); return `<tr><td>${s}</td><td><b>${esc(t)}</b></td><td>${m[2].map(esc).join(' · ')}</td></tr>`; }).join('')}
  <tr><td>8</td><td><b>Semana de corte</b></td><td>Simulacro 2 en papel, registro de hojas y clase de errores con las cinco preguntas que más falló el grupo.</td></tr></tbody></table>
</section>`;
}

function mundoDocente(c, w) {
  const m = mundoDe(c, w.id);
  const d = w.docente;
  const e = w.estudiante;
  return `<section class="pag gd" ${tema(c)}>
  ${cabMundo(c, m, `<div class="mh-p"><p>Cartilla del estudiante</p><b>2 páginas</b></div>`)}
  <p class="prop"><b>Al terminar, el estudiante puede</b> ${tx(d.proposito.charAt(0).toLowerCase() + d.proposito.slice(1))}</p>
  <div class="gd-2">
   <div class="gd-a">
    <h3 class="h-sub">Antes de clase</h3>
    <p class="mini">La plataforma ya dio</p><ul class="pt">${d.plataforma.map((x) => `<li>${tx(x)}</li>`).join('')}</ul>
    <p class="mini">Mira en tu tablero</p><ul class="pt">${d.tablero.map((x) => `<li>${tx(x)}</li>`).join('')}</ul>
    <h3 class="h-sub">La clase, minuto a minuto</h3>
    <div class="tl"><span style="flex:5"><b>5</b>Reto</span><span style="flex:20"><b>20</b>${esc(e.actividad.titulo)}</span><span style="flex:15"><b>15</b>Examen</span><span style="flex:5"><b>5</b>Boleto</span></div>
    <h3 class="h-sub">Las tres clases</h3>
    <div class="cls c-base"><b>Base</b><p>${tx(d.clases.base)}</p></div>
    <div class="cls c-norm"><b>Normal</b><p>${tx(d.clases.normal)}</p></div>
    <div class="cls c-reto"><b>Reto</b><p>${tx(d.clases.reto)}</p></div>
   </div>
   <div class="gd-b">
    <h3 class="h-sub">Respuestas</h3>
    <p class="rs"><b class="rn">1</b><span><b>Reto.</b> ${tx(d.respuestas.reto)}</span></p>
    ${d.respuestas.actividad.map((x, i) => `<p class="rs"><b class="rn l">${String.fromCharCode(97 + i)}</b><span>${tx(x)}</span></p>`).join('')}
    ${d.respuestas.examen.map((x, i) => `<p class="rs"><b class="rn k">${L[x.r]}</b><span><b>Examen ${i + 1}.</b> ${tx(x.porque)} <i>${tx(x.trampas)}</i></span></p>`).join('')}
    <p class="rs"><b class="rn">4</b><span><b>Boleto.</b> ${tx(d.respuestas.boleto)}</span></p>
   </div>
  </div>
  <h3 class="h-sub">Si el grupo… entonces</h3>
  <table class="si"><tbody>${d.errores.map(([a, b]) => `<tr><td>${tx(a)}</td><td>${tx(b)}</td></tr>`).join('')}</tbody></table>
  <p class="ref"><b>Después de clase.</b> ${tx(d.refuerzo)}</p>
</section>`;
}

// ── salida ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const doc = (titulo, cuerpo, pie) => `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${titulo}</title>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&family=Caveat:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../cartilla.css"><style>@page { @bottom-left { content: '${pie}'; } }</style></head><body>${cuerpo}</body></html>`;

fs.mkdirSync(OUT, { recursive: true });
const datos = {};
for (const c of ORDEN) {
  const f = path.join(SRC, `${c}.js`);
  datos[c] = fs.existsSync(f) ? require(f) : [];
}
const todos = ORDEN.flatMap((c) => datos[c].map((w) => mundoDe(c, w.id)));

const est = portada(`Cartilla ${N} · Estudiante`, 'Cartilla<br>de clase', 'Preicfes Saber 11. Los cinco componentes en un solo cuaderno: lo que se trabaja en clase, con lápiz y con tus compañeros.',
  `Bloque ${N} · semanas 2 a 7 · Matemáticas · Lectura crítica · Sociales y ciudadanas · Ciencias naturales · Inglés`, ['Nombre', 'Colegio y grupo'])
  + comoSeUsa(todos) + ORDEN.map((c) => datos[c].map((w) => mundoEstudiante(c, w)).join('')).join('') + miAvance();
fs.writeFileSync(path.join(OUT, 'estudiante.html'), doc(`Cartilla ${N} · Estudiante`, est, `Zuka · Preicfes Saber 11 · Cartilla ${N}`));

for (const c of ORDEN) {
  if (!datos[c].length) continue;
  const g = `<div ${tema(c)}>` + portada(`Guía del docente · ${COMP[c].nombre}`, `Guía del<br>docente`, `${COMP[c].nombre} · Preicfes Saber 11. Una página por mundo: qué mirar en el tablero, cómo dar la clase y todas las respuestas.`,
    `Bloque ${N} · acompaña la Cartilla ${N} del estudiante · No entregar a estudiantes`).replace('class="portada"', 'class="portada doc"') + '</div>'
    + orientacion(c) + datos[c].map((w) => mundoDocente(c, w)).join('');
  fs.writeFileSync(path.join(OUT, `docente-${c}.html`), doc(`Guía del docente · ${COMP[c].nombre}`, g, `Zuka · Guía del docente · ${COMP[c].nombre} · Bloque ${N}`));
}
console.log(OUT, ORDEN.map((c) => `${c}: ${datos[c].length}`).join(' · '), QR ? '' : '(sin QR)');
