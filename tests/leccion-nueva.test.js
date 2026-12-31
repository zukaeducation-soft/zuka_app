// Interfaz nueva, etapa 3: lección, evaluación y pantalla final (spec 2026-12-30-interfaz-nueva, «Etapa 3»).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const app = read('js/app.js'), css = read('css/leccion.css'), html = read('index.html');
const L = loadScripts(['js/leccion.js']);
const plano = x => JSON.parse(JSON.stringify(x));
const fn = (src, name) => { const a = src.indexOf(`function ${name}(`); assert.ok(a >= 0, name); return src.slice(a, a + src.slice(a).search(/\n {0,2}\}\n/)); };

const def = { caps: ['Uno', 'Dos', 'Final'], pasos: [{ cap: 0 }, { cap: 0 }, { cap: 1 }, { cap: 2 }] };
const clip = n => ({ k: 'clip', n }), ex = i => ({ k: 'ex', i });

test('avance con explicación intercalada: un segmento por capítulo, con los ejercicios que lo practican', () => {
  const T = get(L, 'lecTramos');
  // parte 0: capítulo 0; parte 1: capítulos 1 y 2
  const t = plano(T([clip(0), ex(0), ex(1), clip(1), ex(2)], { ...def, cortes: [1] }));
  assert.equal(JSON.stringify(t.map(x => [x.t, x.pasos, x.ex])), JSON.stringify([['Uno', [0, 1], [0, 1]], ['Dos', [2], []], ['Final', [3], [2]]]));
});

test('avance con los ejercicios al final: los capítulos y un segmento «Práctica» más ancho', () => {
  const t = plano(get(L, 'lecTramos')([clip(0), ex(0), ex(1), ex(2)], def));
  assert.equal(t.map(x => x.t).join(), 'Uno,Dos,Final,Práctica');
  assert.ok(t[3].ancho > 1 && t[0].ancho === 1);
  assert.equal(t[3].ex.join(), '0,1,2');
});

test('avance con video: un segmento por video y por ejercicio; un laboratorio, uno solo', () => {
  const T = get(L, 'lecTramos');
  assert.equal(T([clip(0), ex(0), ex(1), clip(1), ex(2)], null).length, 5);
  assert.equal(T([ex(0)], null).length, 1);
});

test('cuánto lleva cada segmento: el ejercicio fallado que vuelve a salir cuenta en su sitio', () => {
  const T = get(L, 'lecTramos'), A = get(L, 'lecAvance');
  const q = [clip(0), ex(0), ex(1), clip(1), ex(2)], t = T(q, { ...def, cortes: [1] });
  const p = (hecho, ahora, paso) => plano(A(t, { hechos: [true, true], ex: new Set(hecho), clips: new Set(), ahora, paso })).map(x => [x.p, x.now]);
  assert.deepEqual(p([0], ex(1), 1), [[0.75, true], [0, false], [0, false]]);
  assert.deepEqual(p([1], ex(0), 1), [[0.75, true], [0, false], [0, false]], 'el 0 repetido sigue en el primer capítulo');
  assert.deepEqual(p([0, 1], clip(1), 3), [[1, false], [0, false], [0, true]], 'en la explicación, el capítulo del paso que se ve');
});

test('la pantalla final dice qué se sabe ahora', () => {
  const F = get(L, 'lecLogro');
  const di = t => plano(F(t));
  assert.equal(di('Sumar y restar').h, 'Ya sabes sumar y restar');
  assert.equal(di('Dividir: cociente y residuo').h, 'Ya sabes dividir');
  assert.equal(di('Dividir: cociente y residuo').p, 'Dividir: cociente y residuo');
  for (const t of ['El sistema decimal y el redondeo', 'Paráfrasis', 'Interés simple', '¿Cuál es mayor?', 'César', 'Lugares geométricos', 'Azar']) {
    assert.equal(di(t).h, 'Lección completada', t); assert.equal(di(t).p, t);
  }
});

test('qué repasar: los capítulos con más fallos, dos como mucho; sin explicación, la práctica', () => {
  const R = get(L, 'lecRepaso'), T = get(L, 'lecTramos');
  const t = T([clip(0), ex(0), ex(1), clip(1), ex(2)], { ...def, cortes: [1] });
  assert.equal(R(t, new Set()).length, 0);
  assert.equal(R(t, new Set([2, 0, 1])).map(x => x.t).join(), 'Uno,Final');
  assert.equal(R(t, new Set([2]))[0].cap, 2);
  const v = T([clip(0), ex(0), ex(1)], null);
  assert.equal(R(v, new Set([1])).length, 1); assert.equal(R(v, new Set([1]))[0].cap, null);
});

test('una sola carcasa: cabecera con segmentos y sonido, y la ayuda en el pie', () => {
  const s = app.slice(app.indexOf('function startLesson('), app.indexOf('function renderProfile('));
  assert.match(s, /lecTop\(/); assert.match(read('js/exam.js'), /lecTop\(/); assert.match(read('js/gimnasio.js'), /lecTop\(/);
  assert.match(s, /lecPie\(root\)/); assert.match(read('js/gimnasio.js'), /lecPie\(root\)/);
  assert.doesNotMatch(app, /class="pbar"/);
  const x = read('js/explora.js');
  assert.doesNotMatch(x, /xp-segs|class="xp-top"/, 'la explicación no lleva otra cabecera ni otra barra');
  assert.match(x, /opts\.onPaso\?\.\(\)/, 'la explicación avisa por dónde va');
  assert.match(x, /class="xp-lienzo"/);
  const top = get(L, 'lecTop');
  assert.ok(top);
});

test('la pista se abre y se cierra con el mismo botón, que no desaparece', () => {
  const r = fn(read('js/exercises.js'), 'renderExercise');
  assert.match(r, /setAttribute\('aria-expanded'/);
  assert.doesNotMatch(r, /hb\.hidden = true/);
});

test('sale la nave: la lección abre de inmediato', () => {
  assert.ok(!fs.existsSync(path.join(ROOT, 'js/viaje.js')));
  assert.doesNotMatch(html, /js\/viaje\.js/);
  for (const f of ['css/styles.css', 'css/marca-ui.css']) assert.doesNotMatch(read(f), /\.viaje|\.vj-/, f);
});

test('la hoja de estilos viene con la app y el lienzo tiene su superficie en los dos temas', () => {
  assert.ok(html.indexOf('css/leccion.css') > html.indexOf('css/celula.css') && html.indexOf('css/leccion.css') < html.indexOf('css/marca-ui.css'));
  assert.match(read('sw.js'), /'css\/leccion\.css'/);
  assert.ok(html.indexOf('js/leccion.js') < html.indexOf('src="js/app.js"'));
  assert.equal((css.match(/--lz: #/g) || []).length, 2);
  assert.match(css, /prefers-reduced-motion/);
  assert.doesNotMatch(css, /font-weight: 800|box-shadow: 0 \d+px 0 /);
});

test('evaluación con el azul de acción, no con el color del mundo', () => {
  const e = read('js/exam.js');
  assert.doesNotMatch(fn(e, 'startExam'), /examColor\(/);
  assert.match(e, /class="exam-report er-cols /);
});

test('pantalla final: qué sigue y volver al curso, sin tres fichas ni platos', () => {
  const s = app.slice(app.indexOf('  function finish() {'), app.indexOf('  function outOfHearts() {'));
  assert.doesNotMatch(s, /fin-stats|fin-plato|class="fs /);
  assert.match(s, /Siguiente: /); assert.match(s, /Volver al curso/); assert.match(s, /Meta de hoy/); assert.match(s, /Para repasar/);
  assert.match(s, /a la primera/);
  assert.match(s, /startLesson\(c, l, \{ desde: /, 'repasar abre la lección en ese capítulo');
});

test('un doble toque no se salta el aviso ni borra el resultado', () => {
  const src = read('js/leccion.js').match(/const lecCalma = .*;/)[0];
  const realNow = Date.now; let t = 1000, n = 0;
  try {
    Date.now = () => t;
    const f = new Function(`${src} return lecCalma;`)()(() => { n++; }, 600);
    t = 1040; f(); assert.equal(n, 0, 'el segundo toque, no');
    t = 1700; f(); assert.equal(n, 1);
  } finally { Date.now = realNow; }
  assert.match(read('js/exam.js'), /skip\.onclick = lecCalma\(\(\) => \{ close\(\); startExam/);
  assert.match(app, /\$\('\.btn', fb\)\.onclick = lecCalma\(/);
});

test('Enter sobre otro botón hace lo de ese botón; repasar un capítulo no pregunta al salir ni da la experiencia de la lección entera', () => {
  const s = app.slice(app.indexOf('function startLesson('), app.indexOf('function renderProfile('));
  assert.match(s, /otro !== target && !fb\.contains\(otro\) && \(finished \|\| !body\.contains\(otro\)\)\) return/);
  assert.match(s, /!finished && pos > inicio/);
  assert.match(s, /desde != null \? 2 :/);
  assert.match(css, /\.ex-head, \.ex-hint\) \{[^}]*padding-bottom: 14px; margin-bottom: -14px/);
});
