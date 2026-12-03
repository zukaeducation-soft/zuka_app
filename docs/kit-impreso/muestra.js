// Muestra del kit impreso del Preicfes para colegios: una página de cada pieza (estudiante, docente, gestor).
// Uso: NODE_PATH=<carpeta con qrcode> node docs/kit-impreso/muestra.js  → docs/kit-impreso/out/muestra.html
// Luego se imprime a PDF con Edge sin encabezados (ver docs/kit-impreso/README.md).
const fs = require('fs');
const path = require('path');
const QR = require('qrcode');

const APP = 'https://zukaapp-mu.vercel.app';
const marca = fs.readFileSync(path.join(__dirname, '../../js/marca.js'), 'utf8');
const BRAIN = marca.match(/const BRAIN_HTML = '([^']+)'/)[1];
const WORD = marca.match(/const WORDMARK = '([^']+)'/)[1];
let nb = 0;
const brain = (h) => BRAIN.replace(/__ID__/g, 'zg' + (++nb)).replace('<svg ', `<svg style="height:${h}" `);
const logo = (h) => `<span class="logo">${brain(h)}${WORD.replace('<svg ', `<svg style="height:${(parseFloat(h) * 0.42).toFixed(1)}mm" `)}</span>`;

async function qr(dato, mm) {
  const svg = await QR.toString(dato, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#10223f', light: '#ffffff00' } });
  return svg.replace('<svg ', `<svg style="width:${mm}mm;height:${mm}mm;display:block" `);
}

const ROL = { est: ['Estudiante', 'r-est'], doc: ['Docente', 'r-doc'], ges: ['Gestor', 'r-ges'], col: ['Colegio', 'r-col'] };
let pag = 1;
function page(rol, pieza, cuerpo, extra = '') {
  pag++;
  const [n, c] = ROL[rol];
  return `<section class="page ${extra}">
  <header class="ph"><span class="rol ${c}">${n}</span><span class="pieza">${pieza}</span><span class="ph-logo">${logo('6.5mm')}</span></header>
  <div class="body">${cuerpo}</div>
  <footer class="pf"><span>Muestra del kit impreso · Zuka Preicfes Saber 11</span><span>${pag}</span></footer>
</section>`;
}

const opts = (arr, extra = '') => `<ol class="opc ${extra}">${arr.map((o, i) => `<li><b>${'ABCD'[i]}.</b> ${o}</li>`).join('')}</ol>`;
const burbujas = (n, desde = 1) => {
  let s = '';
  for (let i = desde; i < desde + n; i++) s += `<div class="fila"><span class="nq">${i}</span>${'ABCD'.split('').map((l) => `<span class="bb">${l}</span>`).join('')}</div>`;
  return s;
};

// ---------- gráficas ----------
function barrasViajes() {
  const d = [['Lun', 120], ['Mar', 90], ['Mié', 150], ['Jue', 90], ['Vie', 150]];
  const W = 300, H = 150, x0 = 34, y0 = 125, k = 0.6;
  let s = `<svg viewBox="0 0 ${W} ${H}" class="graf" style="width:78mm">`;
  for (let v = 0; v <= 160; v += 40) s += `<line x1="${x0}" x2="${W - 8}" y1="${y0 - v * k}" y2="${y0 - v * k}" class="gl"/><text x="${x0 - 5}" y="${y0 - v * k + 3}" class="gt" text-anchor="end">${v}</text>`;
  d.forEach(([dia, v], i) => {
    const x = x0 + 14 + i * 50;
    s += `<rect x="${x}" y="${y0 - v * k}" width="30" height="${v * k}" class="gb"/><text x="${x + 15}" y="${y0 + 13}" class="gt" text-anchor="middle">${dia}</text>`;
  });
  s += `<line x1="${x0}" x2="${W - 8}" y1="${y0}" y2="${y0}" class="ga"/><text x="6" y="12" class="gt">viajes</text></svg>`;
  return s;
}
function rectaPlan() {
  const W = 300, H = 160, x0 = 40, y0 = 135, kx = 22, ky = 0.0022;
  let s = `<svg viewBox="0 0 ${W} ${H}" class="graf" style="width:78mm">`;
  for (let g = 0; g <= 10; g += 2) s += `<line x1="${x0 + g * kx}" x2="${x0 + g * kx}" y1="${y0}" y2="20" class="gl"/><text x="${x0 + g * kx}" y="${y0 + 13}" class="gt" text-anchor="middle">${g}</text>`;
  for (let v = 0; v <= 50000; v += 10000) s += `<line x1="${x0}" x2="${x0 + 10 * kx}" y1="${y0 - v * ky}" y2="${y0 - v * ky}" class="gl"/><text x="${x0 - 5}" y="${y0 - v * ky + 3}" class="gt" text-anchor="end">${v / 1000}k</text>`;
  s += `<line x1="${x0}" y1="${y0 - 18000 * ky}" x2="${x0 + 10 * kx}" y2="${y0 - 43000 * ky}" class="gline"/>`;
  s += `<circle cx="${x0}" cy="${y0 - 18000 * ky}" r="3" class="gdot"/><line x1="${x0}" x2="${x0 + 10 * kx}" y1="${y0}" y2="${y0}" class="ga"/>`;
  s += `<text x="${x0 + 10 * kx + 4}" y="${y0 + 3}" class="gt">GB</text><text x="4" y="14" class="gt">pago ($)</text></svg>`;
  return s;
}
function barrasInforme() {
  const d = [['Lectura crítica', 52, 58], ['Matemáticas', 47, 55], ['Sociales y ciud.', 49, 53], ['Ciencias nat.', 50, 54], ['Inglés', 55, 57]];
  const W = 520, H = 190, x0 = 30, y0 = 160, k = 1.9;
  let s = `<svg viewBox="0 0 ${W} ${H}" class="graf" style="width:100%">`;
  for (let v = 0; v <= 70; v += 10) s += `<line x1="${x0}" x2="${W - 6}" y1="${y0 - v * k}" y2="${y0 - v * k}" class="gl"/><text x="${x0 - 5}" y="${y0 - v * k + 3}" class="gt" text-anchor="end">${v}</text>`;
  d.forEach(([n, a, b], i) => {
    const x = x0 + 18 + i * 98;
    s += `<rect x="${x}" y="${y0 - a * k}" width="28" height="${a * k}" class="gb2"/><rect x="${x + 32}" y="${y0 - b * k}" width="28" height="${b * k}" class="gb"/>`;
    s += `<text x="${x + 14}" y="${y0 - a * k - 4}" class="gt" text-anchor="middle">${a}</text><text x="${x + 46}" y="${y0 - b * k - 4}" class="gv" text-anchor="middle">${b}</text>`;
    s += `<text x="${x + 30}" y="${y0 + 14}" class="gt" text-anchor="middle">${n}</text>`;
  });
  s += `<line x1="${x0}" x2="${W - 6}" y1="${y0}" y2="${y0}" class="ga"/></svg>`;
  return s;
}
function rejilla() {
  let s = '<svg viewBox="0 0 300 150" class="graf" style="width:100%;height:52mm">';
  for (let x = 30; x <= 290; x += 13) s += `<line x1="${x}" x2="${x}" y1="10" y2="130" class="gl"/>`;
  for (let y = 10; y <= 130; y += 12) s += `<line x1="30" x2="290" y1="${y}" y2="${y}" class="gl"/>`;
  s += '<line x1="30" x2="290" y1="130" y2="130" class="ga"/><line x1="30" x2="30" y1="10" y2="130" class="ga"/>';
  s += '<text x="290" y="144" class="gt" text-anchor="end">tiempo (min)</text><text x="34" y="8" class="gt">temperatura (°C)</text></svg>';
  return s;
}

async function main() {
  const q = {
    app: await qr(APP, 30), leccion: await qr(APP + '/#icf-ma-azar', 14), sube: await qr(APP + '/instituciones/portal/', 22),
    l1: await qr(APP + '/#icf-ma-proporcion', 12), l2: await qr(APP + '/#icf-lc-argumento', 12), l3: await qr(APP + '/#icf-cn-indaga', 12),
    tarjeta: await qr(APP + '/?codigo=ZK-4F7Q-92KD', 19), ficha: await qr(APP + '/#icf-cn-indaga', 18), afiche: await qr(APP, 90),
  };
  const P = [];

  // 0. Portada
  P.push(`<section class="page portada">
  <div class="pt-top">${logo('16mm')}</div>
  <div class="pt-mid">
    <p class="kicker">Preicfes Saber 11 · Servicio para colegios</p>
    <h1>Kit impreso</h1>
    <p class="lead">Muestra de las piezas. Lo impreso no repite la app: trae solo lo que el papel hace mejor. Una página de cada pieza.</p>
    <div class="reglas">
      <p class="mini-t">Solo se imprime lo que cumple al menos una condición</p>
      <ol><li><b>Se usa con lápiz</b> en el momento: simulacro, hoja de respuestas, texto para anotar.</li>
      <li><b>Sirve sin pantalla</b>: salón sin equipos, clase sin señal.</li>
      <li><b>Queda a la vista</b>: pared, escritorio, bolsillo.</li>
      <li><b>Es un documento institucional</b>: se entrega, se firma o se archiva.</li></ol>
    </div>
  </div>
  <table class="indice">
    <tr><th>Para</th><th>Pieza</th><th>Extensión</th><th>Pág.</th></tr>
    <tr><td><span class="rol r-est">Estudiante</span></td><td>Cuadernillo de simulacro por corte</td><td>40–60 pp. · 3 o 4 al año</td><td>2</td></tr>
    <tr><td><span class="rol r-est">Estudiante</span></td><td>Hoja de respuestas conectada al portal</td><td>1 hoja por sesión</td><td>5</td></tr>
    <tr><td><span class="rol r-est">Estudiante</span></td><td>Agenda: plan semanal y cuaderno de errores</td><td>24–32 pp. · 1 al año</td><td>6</td></tr>
    <tr><td><span class="rol r-est">Estudiante</span></td><td>Tarjeta de acceso y cartilla de estrategia</td><td>1 tarjeta + 5 plegables</td><td>8</td></tr>
    <tr><td><span class="rol r-doc">Docente</span></td><td>Guía del componente</td><td>30–40 pp. · 1 al año</td><td>9</td></tr>
    <tr><td><span class="rol r-doc">Docente</span></td><td>Fichas fotocopiables</td><td>1 hoja por mundo · juego maestro</td><td>10</td></tr>
    <tr><td><span class="rol r-ges">Gestor</span></td><td>Manual de implementación</td><td>12–16 pp. · 1 al año</td><td>11</td></tr>
    <tr><td><span class="rol r-ges">Gestor</span></td><td>Informe de resultados por corte</td><td>Se genera e imprime cuando se necesita</td><td>12</td></tr>
    <tr><td><span class="rol r-col">Colegio</span></td><td>Afiche de aula y carta a padres</td><td>1 vez</td><td>13</td></tr>
    <tr><td></td><td>Resumen: cuánto se imprime</td><td></td><td>14</td></tr>
  </table>
  <p class="pt-pie">Las preguntas, los textos y los datos de esta muestra son originales y de ejemplo. El colegio y sus resultados son ficticios.</p>
</section>`);

  // 1. Cuadernillo: portada
  P.push(page('est', 'Cuadernillo de simulacro', `
  <div class="cu-port">
    <p class="kicker">Simulacro 2 de 4 · Corte de abril</p>
    <h2 class="big">Sesión 1</h2>
    <p class="lead">Matemáticas · Lectura crítica · Sociales y ciudadanas · Ciencias naturales</p>
  </div>
  <div class="dos">
    <div class="caja">
      <p class="mini-t">Antes de empezar</p>
      <ol class="lista">
        <li>Escribe tu nombre y rellena tu código en la <b>hoja de respuestas</b>. Responde solo ahí: lo que marques en este cuadernillo no se cuenta.</li>
        <li>Cada pregunta tiene <b>una sola respuesta correcta</b>. Rellena por completo el círculo con lápiz.</li>
        <li>Puedes rayar, subrayar y hacer cuentas en este cuadernillo. <b>Hazlo</b>: anotar te ayuda a no caer en las trampas.</li>
        <li>Si una pregunta se te complica, márcala con un asterisco, sigue y vuelve al final.</li>
      </ol>
    </div>
    <div class="caja">
      <p class="mini-t">Cómo está organizado</p>
      <table class="t">
        <tr><th>Prueba</th><th>Preguntas</th></tr>
        <tr><td>Matemáticas</td><td>1 – 25</td></tr>
        <tr><td>Lectura crítica</td><td>26 – 50</td></tr>
        <tr><td>Sociales y ciudadanas</td><td>51 – 75</td></tr>
        <tr><td>Ciencias naturales</td><td>76 – 100</td></tr>
      </table>
      <p class="nota">Tiempo: 4 horas y 30 minutos. Calcula unos <b>2 minutos y medio por pregunta</b> y mira el reloj al terminar cada prueba.</p>
    </div>
  </div>
  <div class="caja suave">
    <p class="mini-t">Después del simulacro</p>
    <p>Tu docente pasa las hojas de respuestas al portal y en unos minutos ves tu informe en la app: puntaje global de 0 a 500, qué dominas, qué repasar y la lección exacta para cada pregunta. Las preguntas explicadas paso a paso están en la app, no en papel.</p>
  </div>
  <div class="por-que"><b>Por qué se imprime.</b> El Saber 11 se presenta con lápiz y hoja de respuestas. Ensayar en papel entrena el tiempo, el cansancio y la hoja de respuestas, cosas que la pantalla no entrena, y le da al colegio una medición igual para todos.</div>
  `));

  // 2. Matemáticas
  P.push(page('est', 'Cuadernillo de simulacro · Matemáticas', `
  <div class="preg"><span class="n">1</span><div>
    <p>Una tienda rebaja el precio de una chaqueta un 20 %. Una semana después, sube el precio rebajado un 20 %. Comparado con el precio original, el precio final es</p>
    ${opts(['4 % menor.', 'igual.', '4 % mayor.', '20 % menor.'])}
    <div class="borrador">espacio para tus cuentas</div></div></div>
  <div class="preg"><span class="n">2</span><div>
    <p>La gráfica muestra cuántos viajes se hicieron cada día en las bicicletas públicas de un municipio durante una semana.</p>
    <div class="fig">${barrasViajes()}</div>
    <p>¿Cuál de las siguientes afirmaciones es correcta?</p>
    ${opts(['La moda de los viajes diarios es 150.', 'El promedio diario fue de 120 viajes.', 'La mediana de los viajes diarios es 150.', 'El jueves hubo el doble de viajes que el martes.'])}</div></div>
  <div class="preg"><span class="n">3</span><div>
    <p>En una bolsa hay 3 balotas rojas, 5 azules y 2 verdes. Se saca una balota, <u>no se devuelve</u>, y se saca otra. La probabilidad de que las dos sean azules es</p>
    ${opts(['1/4', '2/9', '1/2', '4/9'], 'fila4')}</div></div>
  <div class="preg"><span class="n">4</span><div class="con-fig">
    <div><p>Un plan de datos cobra un cargo fijo de $18 000 al mes más $2 500 por cada gigabyte (GB) usado, como muestra la gráfica. Si un mes alguien pagó $38 000, ¿cuántos GB usó?</p>
    ${opts(['8', '15,2', '7', '10'], 'fila4')}</div>
    <div class="fig">${rectaPlan()}</div></div></div>
  `));

  // 3. Lectura crítica
  P.push(page('est', 'Cuadernillo de simulacro · Lectura crítica', `
  <p class="instr">Responde las preguntas 26 a 29 de acuerdo con el siguiente texto. <b>Usa el margen</b>: escribe en una palabra de qué trata cada párrafo.</p>
  <div class="texto-anota">
    <div class="texto">
      <h3>La biblioteca que presta taladros</h3>
      <p><sup>1</sup> En algunas ciudades, las bibliotecas públicas ya no prestan solo libros: también prestan taladros, máquinas de coser, telescopios y hasta instrumentos musicales. A primera vista parece una extravagancia; sin embargo, la idea tiene más sentido del que aparenta.</p>
      <p><sup>2</sup> Un taladro doméstico, según cálculos que circulan en los debates sobre consumo, se usa apenas unos minutos en toda su vida útil. Comprarlo significa pagar por un objeto que pasará años guardado en un cajón. Prestarlo, en cambio, permite que el mismo aparato sirva a decenas de familias.</p>
      <p><sup>3</sup> Hay quienes objetan que las herramientas se dañarán o se perderán. Es un riesgo real, pero las bibliotecas ya lo conocen: también los libros se rompen y se extravían, y nadie propone por eso cerrar las salas de lectura. El problema no es si habrá pérdidas, sino si el beneficio común las compensa.</p>
      <p><sup>4</sup> Quizá lo más interesante no sea el ahorro, sino lo que la iniciativa revela sobre la biblioteca misma. Durante siglos fue el lugar donde se compartía el conocimiento escrito; hoy puede ser el lugar donde se comparte, también, la posibilidad de hacer cosas.</p>
    </div>
    <div class="margen"><span>¶1</span><span>¶2</span><span>¶3</span><span>¶4</span></div>
  </div>
  <div class="dos apretado">
    <div class="preg"><span class="n">26</span><div><p>La idea principal del texto es que</p>
      ${opts(['prestar herramientas amplía con sentido la función de compartir de las bibliotecas.', 'las herramientas domésticas son productos de mala calidad.', 'las bibliotecas deberían dejar de prestar libros.', 'prestar herramientas evita por completo las pérdidas.'])}</div></div>
    <div class="preg"><span class="n">27</span><div><p>En el párrafo 3, el autor</p>
      ${opts(['presenta una objeción y la responde con una comparación.', 'da datos que prueban que no habrá pérdidas.', 'cambia de opinión sobre la propuesta.', 'describe cómo se reparan las herramientas.'])}</div></div>
    <div class="preg"><span class="n">28</span><div><p>Del párrafo 2 se puede inferir que el autor considera que</p>
      ${opts(['comprar objetos de uso ocasional es poco eficiente.', 'nadie debería tener herramientas en casa.', 'los taladros se dañan con facilidad.', 'las familias prefieren comprar a pedir prestado.'])}</div></div>
    <div class="preg"><span class="n">29</span><div><p>¿Cuál enunciado, de ser cierto, <b>debilita más</b> el argumento del párrafo 3?</p>
      ${opts(['Las herramientas prestadas se dañan mucho más que los libros y repararlas cuesta más de lo que ahorran los usuarios.', 'Muchas familias ya tienen un taladro.', 'Las bibliotecas existen desde hace siglos.', 'Algunos libros son muy costosos.'])}</div></div>
  </div>
  `));

  // 4. Hoja de respuestas
  P.push(page('est', 'Hoja de respuestas · Sesión 1', `
  <div class="hoja">
    <span class="reg r1"></span><span class="reg r2"></span><span class="reg r3"></span><span class="reg r4"></span>
    <div class="hj-top">
      <div class="hj-datos">
        <p><span class="lbl">Nombre</span><span class="lin"></span></p>
        <p><span class="lbl">Colegio</span><span class="lin"></span></p>
        <p><span class="lbl">Grupo</span><span class="lin corta"></span><span class="lbl">Fecha</span><span class="lin corta"></span></p>
        <p class="nota bloque-n">Usa lápiz n.º 2. Rellena el círculo completo: <span class="bb lleno">B</span> sí &nbsp; <span class="bb">✓</span> no. Si te equivocas, borra bien.</p>
      </div>
      <div class="hj-codigo">
        <p class="mini-t">Código del estudiante</p>
        <div class="cod">${Array.from({ length: 6 }, () => `<div class="col"><span class="caj"></span>${'0123456789'.split('').map((d) => `<span class="bb s">${d}</span>`).join('')}</div>`).join('')}</div>
      </div>
    </div>
    <div class="hj-resp">
      <div class="bloque"><p class="mini-t">Matemáticas</p>${burbujas(25, 1)}</div>
      <div class="bloque"><p class="mini-t">Lectura crítica</p>${burbujas(25, 26)}</div>
      <div class="bloque"><p class="mini-t">Sociales y ciud.</p>${burbujas(25, 51)}</div>
      <div class="bloque"><p class="mini-t">Ciencias naturales</p>${burbujas(25, 76)}</div>
    </div>
    <div class="hj-pie">
      <div>${q.sube}</div>
      <div><p class="mini-t">Para el docente</p><p>En el portal, entra a <b>Simulacros → Registrar hojas</b> y toma una foto de cada hoja (o digita las respuestas). Los resultados llegan a tu tablero y al informe de cada estudiante.</p></div>
    </div>
  </div>
  `));

  // 5. Agenda: plan semanal
  const dias = [
    ['Lunes', 'App · Proporciones y Porcentajes', 'Lección «Porcentajes y cambios»', '25 min', q.l1],
    ['Martes', 'Clase de Matemáticas', 'Actividad «El supermercado de los descuentos»', 'En clase', ''],
    ['Miércoles', 'App · Tesis y Argumentos', 'Lección «Cómo se sostiene una tesis»', '25 min', q.l2],
    ['Jueves', 'Cuaderno de errores', 'Revisar las preguntas falladas del Simulacro 1 de Lectura', '20 min', ''],
    ['Viernes', 'App · Indagación Científica', 'Lección «Variables y control»', '25 min', q.l3],
    ['Sábado', 'Repaso libre', 'Gimnasio de la app: un reto de Fuerza', '15 min', ''],
  ];
  P.push(page('est', 'Agenda del estudiante · Plan semanal', `
  <div class="ag-top">
    <div><p class="kicker">Semana 9 de 24</p><h2>Faltan 15 semanas para el examen</h2></div>
    <div class="meta"><p class="mini-t">Mi puntaje</p><p>Simulacro 1: <span class="lin corta"></span></p><p>Meta, Simulacro 2: <span class="lin corta"></span></p></div>
  </div>
  <table class="plan">
    <tr><th>Día</th><th>Qué hago</th><th>Tiempo</th><th>Hecho</th></tr>
    ${dias.map(([d, a, b, t, z]) => `<tr><td class="dia">${d}</td><td><b>${a}</b><br><span class="mute">${b}</span></td><td>${t}${z ? `<div class="qmini">${z}</div>` : ''}</td><td><span class="check"></span></td></tr>`).join('')}
  </table>
  <div class="dos">
    <div class="caja"><p class="mini-t">Lo que más me costó esta semana</p><div class="renglones"><span></span><span></span><span></span></div></div>
    <div class="caja"><p class="mini-t">Una pregunta para llevarle a mi docente</p><div class="renglones"><span></span><span></span><span></span></div></div>
  </div>
  <div class="por-que"><b>Por qué se imprime.</b> Escribir el plan y marcarlo a mano compromete más que una notificación. Los códigos QR llevan directo a la lección de la app.</div>
  `));

  // 6. Agenda: cuaderno de errores
  const causas = ['No entendí la pregunta', 'Me faltó un concepto', 'Error de cuenta', 'Caí en la trampa', 'Me faltó tiempo'];
  const filaErr = (ej) => `<tr class="${ej ? 'ej' : ''}">
    <td>${ej ? '<span class="mano">3 · Mat.</span>' : ''}</td>
    <td>${ej ? '<span class="mano">Marqué A (1/4). Era B (2/9).</span>' : ''}</td>
    <td class="causas">${causas.map((c, i) => `<span><i class="check ${ej && i === 3 ? 'x' : ''}"></i>${c}</span>`).join('')}</td>
    <td>${ej ? '<span class="mano">La balota no se devuelve: la segunda vez quedan 4 azules de 9.</span>' : ''}</td>
    <td>${ej ? `<span class="mano">Tablas y eventos dependientes</span><div class="qmini">${q.leccion}</div>` : ''}</td></tr>`;
  P.push(page('est', 'Agenda del estudiante · Cuaderno de errores', `
  <p class="kicker">Simulacro 1 · Lo que fallé y por qué</p>
  <p class="lead small">Una pregunta fallada que entiendes vale más que diez acertadas por suerte. Después de cada simulacro, anota aquí las que fallaste. La primera fila es un ejemplo.</p>
  <table class="errores">
    <tr><th>Pregunta</th><th>Qué marqué y qué era</th><th>Por qué me equivoqué</th><th>Lo que aprendí</th><th>Repaso en la app</th></tr>
    ${filaErr(true)}${filaErr()}${filaErr()}${filaErr()}${filaErr()}
  </table>
  <div class="caja suave"><p class="mini-t">Cuenta tus trampas</p><p>Al final del cuadernillo, suma cuántas veces marcaste cada causa. Si «Caí en la trampa» es la más alta, no te falta estudiar más: te falta leer las opciones con calma. Esa es la pista para el siguiente simulacro.</p></div>
  `));

  // 7. Tarjeta y cartilla
  P.push(page('est', 'Tarjeta de acceso y cartilla de estrategia', `
  <p class="instr">Recorta por la línea punteada. La tarjeta va en el carné o en la funda del celular.</p>
  <div class="tarjetas">
    <div class="tarjeta">
      <div class="tj-top">${logo('7mm')}<span class="tj-k">Preicfes Saber 11</span></div>
      <div class="tj-mid"><div><p class="tj-nom">Valentina Ríos M.</p><p class="tj-sub">Colegio de ejemplo · 11B</p><p class="tj-cod">ZK-4F7Q-92KD</p></div>${q.tarjeta}</div>
    </div>
    <div class="tarjeta reverso">
      <p class="mini-t">Cómo entrar</p>
      <ol class="lista"><li>Escanea el código o abre la app.</li><li>Toca «Tengo un código» y escribe el tuyo.</li><li>Crea tu clave. Tu docente ya te espera en tu grupo.</li></ol>
      <p class="tj-sub">Si pierdes la tarjeta, pide otra a tu docente. El código es personal.</p>
    </div>
  </div>
  <div class="cartilla">
    <div class="panel"><p class="mini-t">Matemáticas · Qué te preguntan</p><ul class="lista"><li><b>Interpretar</b> tablas y gráficas.</li><li><b>Formular</b>: plantear la operación de una situación.</li><li><b>Argumentar</b>: decidir si un procedimiento es válido.</li></ul></div>
    <div class="panel"><p class="mini-t">Trampas frecuentes</p><ul class="lista"><li>Sumar porcentajes sucesivos: 20 % menos y 20 % más no es igual.</li><li>Olvidar si se devuelve o no en probabilidad.</li><li>Leer el eje equivocado de una gráfica.</li><li>Responder con la unidad que no te pidieron.</li></ul></div>
    <div class="panel"><p class="mini-t">Lo que conviene saber de memoria</p><ul class="lista f"><li>Aumento del p %: × (1 + p/100)</li><li>Promedio = suma ÷ cantidad</li><li>P(A y B) = P(A) · P(B | A)</li><li>Recta: y = m·x + b</li><li>Área del círculo: π·r²</li></ul></div>
    <div class="panel"><p class="mini-t">El tiempo</p><ul class="lista"><li>Unos 2 minutos y medio por pregunta.</li><li>Primera vuelta: responde las seguras.</li><li>Segunda vuelta: las marcadas con *.</li><li>Nunca dejes una en blanco.</li></ul></div>
  </div>
  <p class="nota centro">Hay una cartilla por componente. Se dobla en cuatro y cabe en el cuaderno.</p>
  `));

  // 8. Guía docente
  P.push(page('doc', 'Guía del componente · Matemáticas', `
  <div class="gd-top">
    <div><p class="kicker">Mundo 2 · Semanas 3 y 4</p><h2>Proporciones y Porcentajes</h2></div>
    <table class="t compacta"><tr><th>En la app</th><th>Duración</th></tr>
      <tr><td>Razones y escalas</td><td>25 min</td></tr><tr><td>Porcentajes y cambios</td><td>25 min</td></tr>
      <tr><td>Regla de tres directa e inversa</td><td>25 min</td></tr><tr><td>Tasas: velocidad, precio y moneda</td><td>25 min</td></tr></table>
  </div>
  <div class="caja">
    <p class="mini-t">Actividad de clase · 25 minutos · sin dispositivos</p>
    <h3>El supermercado de los descuentos</h3>
    <ol class="lista">
      <li><b>(5 min)</b> En grupos de tres, cada grupo recibe dos volantes de ofertas (reales o los de la ficha 2.3): «30 % de descuento» y «lleve 3 y pague 2».</li>
      <li><b>(10 min)</b> Deciden cuál conviene para comprar 3 unidades y para comprar 4. Deben escribir la operación, no solo el resultado.</li>
      <li><b>(5 min)</b> Dos grupos que eligieron distinto defienden su respuesta ante el curso.</li>
      <li><b>(5 min)</b> Cierre: el docente escribe en el tablero la idea del mundo: <i>un porcentaje es un factor que multiplica</i>.</li>
    </ol>
  </div>
  <div class="dos">
    <div class="caja"><p class="mini-t">Qué mirar en tu tablero</p>
      <table class="t compacta"><tr><th>Indicador</th><th>Alerta si…</th></tr>
      <tr><td>Lecciones terminadas</td><td>menos del 70 % del grupo</td></tr>
      <tr><td>Aciertos en «Como en el examen»</td><td>menos del 60 %</td></tr>
      <tr><td>Error más repetido</td><td>«sumó porcentajes sucesivos»</td></tr></table></div>
    <div class="caja"><p class="mini-t">Si el grupo… entonces</p>
      <ul class="lista">
        <li><b>Suma porcentajes sucesivos:</b> repite el paso 2 con 50 % menos y 50 % más.</li>
        <li><b>Confunde directa e inversa:</b> ficha 2.3, parte B (obreros y días).</li>
        <li><b>Va bien:</b> asigna desde el portal el quiz «Mundo 2» y pasa al mundo 3.</li>
      </ul></div>
  </div>
  <div class="caja suave"><p class="mini-t">Para cerrar el mundo · boleto de salida (5 min, en papel)</p>
    <ol class="lista"><li>Un celular cuesta $800 000 y baja 10 % cada año. ¿Cuánto vale a los dos años? Escribe la operación.</li>
    <li>¿Por qué «15 % de descuento y luego 10 % más» no es un 25 % de descuento?</li>
    <li>Inventa una situación de proporción inversa con tu familia o tu barrio.</li></ol>
    <p class="nota">Recoge los boletos: en 5 minutos sabes quién necesita repasar antes de abrir el tablero.</p></div>
  <div class="por-que"><b>Por qué se imprime.</b> El docente prepara la clase sin abrir la plataforma y sabe qué hacer con cada resultado del tablero. Sin esto, la plataforma se vuelve una tarea extra y deja de usarse.</div>
  `));

  // 9. Ficha fotocopiable
  P.push(page('doc', 'Ficha fotocopiable · Ciencias naturales', `
  <div class="gd-top">
    <div><p class="kicker">Ficha 2.1 · Indagación Científica</p><h2>¿Qué tan rápido se enfría el agua?</h2></div>
    <div class="qbox">${q.ficha}<span>La lección en la app</span></div>
  </div>
  <p>Ana sirvió agua caliente en dos vasos iguales. Al vaso A le puso tapa y al vaso B no. Midió la temperatura cada 2 minutos.</p>
  <table class="t datos"><tr><th>Tiempo (min)</th><th>0</th><th>2</th><th>4</th><th>6</th><th>8</th><th>10</th></tr>
    <tr><td>Vaso A (con tapa) °C</td><td>80</td><td>74</td><td>69</td><td>65</td><td>61</td><td>58</td></tr>
    <tr><td>Vaso B (sin tapa) °C</td><td>80</td><td>71</td><td>64</td><td>58</td><td>53</td><td>49</td></tr></table>
  <div class="dos">
    <div>
      <p class="pq"><b>1.</b> Dibuja las dos curvas en la cuadrícula. Usa un color para cada vaso.</p>
      <div class="fig">${rejilla()}</div>
    </div>
    <div>
      <p class="pq"><b>2.</b> ¿Qué cambió Ana a propósito? ¿Qué midió? Nombra dos cosas que dejó iguales.</p><div class="renglones"><span></span><span></span><span></span></div>
      <p class="pq"><b>3.</b> ¿En cuál vaso bajó más la temperatura en los primeros 4 minutos? ¿Cuántos grados más?</p><div class="renglones"><span></span><span></span></div>
      <p class="pq"><b>4.</b> Ana concluye: «La tapa hace que el agua no se enfríe». ¿Estás de acuerdo? Explica.</p><div class="renglones"><span></span><span></span><span></span></div>
    </div>
  </div>
  <p class="pq"><b>5.</b> Diseña tú: si quisieras saber si el material del vaso importa, ¿qué harías y qué dejarías igual?</p><div class="renglones"><span></span><span></span></div>
  <p class="nota">Se permite fotocopiar esta ficha para uso del colegio que tiene el servicio Zuka. Respuestas y variantes en la guía del docente.</p>
  `));

  // 10. Manual gestor
  const hitos = [['Ene', 'Alta de estudiantes y docentes', 'Gestor'], ['Feb', 'Simulacro 1 · diagnóstico', 'Todos'], ['Mar', 'Informe 1 al consejo académico', 'Gestor'],
    ['Abr', 'Simulacro 2 · corte', 'Todos'], ['May', 'Reunión con padres e informe 2', 'Gestor'], ['Jun', 'Simulacro 3 · corte', 'Todos'],
    ['Jul', 'Simulacro final y repaso dirigido', 'Docentes'], ['Ago', 'Examen Saber 11', 'Estudiantes']];
  P.push(page('ges', 'Manual de implementación', `
  <p class="kicker">Capítulo 2</p><h2>El año en ocho pasos</h2>
  <div class="linea-t">${hitos.map(([m, t, r], i) => `<div class="hito"><span class="mes">${m}</span><span class="pt ${i === 7 ? 'fin' : ''}"></span><p>${t}</p><span class="quien">${r}</span></div>`).join('')}</div>
  <div class="dos">
    <div class="caja"><p class="mini-t">Quién hace qué</p>
      <table class="t compacta">
        <tr><th>Rol</th><th>Responsabilidad</th></tr>
        <tr><td><b>Gestor</b></td><td>Da de alta grupos y docentes, entrega las tarjetas, organiza los simulacros y presenta los informes.</td></tr>
        <tr><td><b>Docente</b></td><td>Lleva su componente: asigna mundos, revisa su tablero cada semana y usa la guía y las fichas en clase.</td></tr>
        <tr><td><b>Estudiante</b></td><td>Avanza en la app según su agenda, presenta los simulacros y lleva su cuaderno de errores.</td></tr>
      </table></div>
    <div class="caja"><p class="mini-t">Lista de arranque</p>
      <ul class="checks">
        <li><i class="check"></i>Lista de estudiantes por grupo cargada en el portal</li>
        <li><i class="check"></i>Un docente asignado a cada componente</li>
        <li><i class="check"></i>Tarjetas de acceso entregadas</li>
        <li><i class="check"></i>Fechas de los cuatro simulacros en el calendario escolar</li>
        <li><i class="check"></i>Carta a padres enviada</li>
        <li><i class="check"></i>Meta de puntaje global del colegio acordada</li>
      </ul></div>
  </div>
  <div class="por-que"><b>Por qué se imprime.</b> Es el documento que se presenta y se aprueba en el consejo académico. Deja por escrito el compromiso del colegio con el proceso.</div>
  `));

  // 11. Informe por corte
  P.push(page('ges', 'Informe de resultados por corte', `
  <div class="gd-top"><div><p class="kicker">Colegio de ejemplo · Grado 11 · Corte 2 (abril)</p><h2>Informe de resultados</h2></div><span class="sello">Datos ficticios</span></div>
  <div class="kpis">
    <div class="kpi"><span class="v">268</span><span class="l">Puntaje global promedio</span><span class="d up">+19 frente al corte 1</span></div>
    <div class="kpi"><span class="v">91 %</span><span class="l">Estudiantes activos</span><span class="d">142 de 156</span></div>
    <div class="kpi"><span class="v">2 340</span><span class="l">Lecciones terminadas</span><span class="d up">+860 en el corte</span></div>
    <div class="kpi"><span class="v">38 %</span><span class="l">Estudiantes sobre 300</span><span class="d up">antes 24 %</span></div>
  </div>
  <div class="caja"><p class="mini-t">Promedio por componente (0 a 100) · <span class="ley l1"></span> Corte 1 &nbsp; <span class="ley l2"></span> Corte 2</p>${barrasInforme()}</div>
  <div class="dos">
    <div class="caja"><p class="mini-t">Por grupo</p>
      <table class="t compacta"><tr><th>Grupo</th><th>Global</th><th>Cambio</th><th>Activos</th></tr>
      <tr><td>11A</td><td>281</td><td class="up">+22</td><td>96 %</td></tr><tr><td>11B</td><td>262</td><td class="up">+18</td><td>92 %</td></tr><tr><td>11C</td><td>259</td><td class="up">+15</td><td>84 %</td></tr></table></div>
    <div class="caja"><p class="mini-t">Tres acciones para el próximo corte</p>
      <ol class="lista"><li><b>Sociales</b> es la que menos subió (+4): priorizar el mundo «Fuentes y Argumentos».</li>
      <li><b>11C</b> tiene menos estudiantes activos: revisar quiénes no han entrado (lista en el portal).</li>
      <li><b>Matemáticas</b> subió 8 puntos: mantener la actividad semanal de clase.</li></ol></div>
  </div>
  <p class="nota">Este informe se genera desde el portal del gestor con un botón y se imprime solo cuando hace falta: consejo académico, rectoría, reunión de padres. Hay una versión de una página por estudiante para los padres.</p>
  `));

  // 12. Afiche + carta
  P.push(page('col', 'Afiche de aula y carta a padres', `
  <div class="afiche">
    <div class="af-izq">${logo('12mm')}<h2 class="big">Prepara el Saber 11 desde tu celular</h2>
      <ol class="pasos"><li><span>1</span>Escanea el código</li><li><span>2</span>Escribe el código de tu tarjeta</li><li><span>3</span>Sigue tu ruta: 25 minutos al día</li></ol>
      <p class="mute">Lecciones con explicación interactiva, ejercicios y simulacros. Tu docente ve tu avance.</p></div>
    <div class="af-der">${q.afiche}<span>Afiche en tamaño A3 para cada salón de grado 11</span></div>
  </div>
  <div class="carta">
    <p class="mini-t">Carta a padres de familia · media hoja</p>
    <p>Apreciada familia:</p>
    <p>Este año, el grado 11 de nuestro colegio se prepara para el examen Saber 11 con Zuka, una plataforma de lecciones y simulacros que su hijo o hija usa desde el celular unos 25 minutos al día. Los docentes de cada área siguen su avance y lo acompañan en clase.</p>
    <p>Durante el año habrá cuatro simulacros en papel. Después de cada uno recibirán un informe con los resultados y las áreas para reforzar. Les pedimos ayudar a que su hijo o hija cumpla su plan semanal, que encontrarán en su agenda.</p>
    <div class="firma"><span class="lin"></span><p>Rector(a)</p></div>
  </div>
  `));

  // 13. Resumen
  P.push(page('col', 'Resumen: cuánto se imprime', `
  <h2>Por estudiante, unas 230 páginas al año</h2>
  <p class="lead small">Hoy los cinco libros suman 1 018 páginas que repiten el contenido de la app. El kit imprime menos de una cuarta parte, y casi todo se responde a lápiz.</p>
  <table class="t resumen">
    <tr><th>Pieza</th><th>Para</th><th>Páginas</th><th>Cuándo</th><th>Condición que cumple</th></tr>
    <tr><td>Cuadernillos de simulacro (4)</td><td>Estudiante</td><td>4 × 48</td><td>Feb, abr, jun, jul</td><td>Con lápiz</td></tr>
    <tr><td>Hojas de respuestas (8)</td><td>Estudiante</td><td>8</td><td>Con cada simulacro</td><td>Con lápiz · alimenta el portal</td></tr>
    <tr><td>Agenda</td><td>Estudiante</td><td>28</td><td>Enero</td><td>Con lápiz · a la vista</td></tr>
    <tr><td>Tarjeta y 5 cartillas</td><td>Estudiante</td><td>3</td><td>Enero</td><td>A la vista</td></tr>
    <tr class="sub"><td colspan="2"><b>Total por estudiante</b></td><td><b>≈ 231</b></td><td colspan="2"></td></tr>
    <tr><td>Guía del componente</td><td>Docente</td><td>36</td><td>Enero</td><td>Sin pantalla</td></tr>
    <tr><td>Fichas fotocopiables</td><td>Docente</td><td>1 por mundo</td><td>Juego maestro</td><td>Sin pantalla</td></tr>
    <tr><td>Manual de implementación</td><td>Gestor</td><td>14</td><td>Enero</td><td>Institucional</td></tr>
    <tr><td>Informes por corte</td><td>Gestor</td><td>Variable</td><td>Cuando se necesite</td><td>Institucional</td></tr>
    <tr><td>Afiches y carta a padres</td><td>Colegio</td><td>Pocas</td><td>Una vez</td><td>A la vista · institucional</td></tr>
  </table>
  <div class="dos">
    <div class="caja"><p class="mini-t">Paquete base</p><p>Simulacros, hojas de respuestas, agenda, tarjeta, cartillas y manual del gestor. Es lo que se mide y lo que pone a funcionar el servicio.</p></div>
    <div class="caja"><p class="mini-t">Paquete docente</p><p>Guía del componente y fichas fotocopiables, una guía por cada uno de los cinco componentes.</p></div>
  </div>
  <p class="nota">Los informes van incluidos en el contrato: son la prueba de que el servicio funciona y la base para renovarlo.</p>
  `));

  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Kit impreso Zuka Preicfes · Muestra</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&family=Caveat:wght@500&display=swap" rel="stylesheet">
<style>${fs.readFileSync(path.join(__dirname, 'muestra.css'), 'utf8')}</style></head><body>${P.join('\n')}</body></html>`;
  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'out/muestra.html'), html);
  console.log('ok', P.length, 'páginas');
}
main();
