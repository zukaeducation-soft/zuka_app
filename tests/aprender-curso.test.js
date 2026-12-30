// Interfaz nueva, etapa 2: Aprender y la página del curso (spec 2026-12-30-interfaz-nueva, «Etapa 2»).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const app = read('js/app.js'), ini = read('js/inicio.js'), css = read('css/aprender.css'), html = read('index.html');
const fn = (src, name) => { const a = src.indexOf(`function ${name}(`); assert.ok(a >= 0, name); return src.slice(a, a + src.slice(a).search(/\n\}\n/)); };

test('el curso es una sola pantalla: temario y mundo elegido', () => {
  const r = fn(app, 'renderLearn');
  assert.match(r, /class="cu\$\{openWorld \? ' en-mundo' : ''\}"/);
  assert.match(r, /<nav class="cu-tem" aria-label="Mundos">/);
  assert.match(r, /<section class="cu-mundo"/);
  assert.ok(r.indexOf('cu-tem') < r.indexOf('cu-mundo'), 'el temario va primero, también para quien navega con teclado');
  assert.doesNotMatch(app, /worldTrail|wnode-wrap|node-wrap|world-map|OFFSETS/, 'sin caminos en zigzag');
  // celular: una parte a la vez; computador: las dos, lado a lado
  assert.match(css, /@media \(max-width: 999px\) \{[^@]*\.cu:not\(\.en-mundo\) \.cu-mundo, \.cu\.en-mundo :is\([^)]*\.cu-tem[^)]*\)[^{]*\{ display: none; \}/);
  assert.match(css, /@media \(min-width: 1000px\) \{[^@]*\.cu-cols \{ grid-template-columns: \d+px minmax\(0, 1fr\)/);
});

test('atrás: del mundo al temario solo en celular; en computador el temario siempre está a la vista', () => {
  assert.match(read('js/back.js'), /world: \(tab === 'learn' && \(\(!!openWorld && !esEscritorio\(\)\) \|\| !!openBlock\)\)/);
  assert.match(fn(app, 'renderLearn'), /openWorld && !esEscritorio\(\)/);
});

test('cada lección dice su estado con palabras, cuánto dura, y solo una lleva «Aquí vas»', () => {
  const m = fn(app, 'mundoHTML');
  assert.match(m, /cur = currentLesson\(c, u\.block\)/);
  assert.match(m, /lessonPlan\(l\)\.mins/);
  assert.match(m, /Aquí vas/);
  assert.match(m, /data-continue/);
  assert.match(app, /const CU_DICE = \{ done: 'Hecha', locked: 'Cerrada' \}/, 'el estado no depende solo del color');
  assert.match(m, /\(Cerrada\)/, 'la evaluación y el jefe también dicen que están cerrados');
  assert.match(m, /all && toca >= 0 \? toca/, 'con el mundo hecho, el botón lleva al que toca');
  assert.match(css, /\.cu-sig:not\(\.ya\) \{ display: none; \}/, 'en computador también sale al terminar un mundo');
  assert.match(m, /toLowerCase\(\) !== w\.name\.toLowerCase\(\)/, 'no repite el nombre del mundo');
  for (const k of ['data-exam', 'data-gym', 'data-lab', 'data-boss', 'world-summary']) assert.ok(m.includes(k), k);
});

test('la duración no cambia al bajar el curso: los pasos vienen en la lista de paquetes', () => {
  const src = app.slice(app.indexOf('function lessonPlan(l) {'), app.indexOf('function openLessonSheet'));
  const plan = (EXPLORA, P) => new Function('EXPLORA', 'ZUKA_PAQUETES', 'clipSecs', `${src}; return lessonPlan;`)(EXPLORA, P, () => 20);
  const l = { id: 'a', ex: Array(8) };
  const antes = plan(undefined, { explora: ['z', 'a'], pasos: [9, 20] })(l), despues = plan({ a: { pasos: Array(20) } }, undefined)(l);
  assert.equal(JSON.stringify(antes), JSON.stringify(despues));
  assert.doesNotMatch(src.replace(/\/\/.*/g, ''), /CARGA/, 'el Inicio se pinta antes de que exista CARGA');
  assert.match(antes.entiende, /Explicación interactiva de 20 pasos/);
  const sb = { self: {} }; new Function('self', read('js/paquetes/lista.js'))(sb.self);
  const P = sb.self.ZUKA_PAQUETES;
  assert.equal(P.pasos.length, P.explora.length);
  assert.ok(P.pasos.every(n => Number.isInteger(n) && n > 0));
});

test('Aprender: lo que sigue, tus cursos en filas, la semana y lo demás debajo', () => {
  const r = fn(ini, 'renderHome');
  const en = s => { const i = r.indexOf(s); assert.ok(i > 0, s); return i; };
  assert.ok(en('<h1>') < en('hmSigueHTML(') && en('hmSigueHTML(') < en('metasHTML()') && en('metasHTML()') < en('ap-sem') && en('ap-sem') < en('ap-tus'));
  assert.ok(en('ap-tus') < en('hm-cursos') && en('hm-cursos') < en('${rutasHTML()}'));
  assert.match(r, /cursosVisibles\(\)\.filter\(c => !mine\.includes\(c\)\)/, '«Más cursos» no repite los suyos');
  assert.doesNotMatch(ini, /mcRuta|mcTrazo|mc-lienzo/, 'sin sendero');
  assert.match(fn(ini, 'renderMyCourses'), /cursoFilaHTML/);
});

test('la meta de hoy se dice en lecciones', () => {
  const m = get(loadScripts(['js/inicio.js']), 'hmMeta');
  assert.match(m(0, 30), /30 XP.*3 lecciones/);
  assert.match(m(20, 30), /<b>20 de 30 XP<\/b>.*una lección/);
  assert.match(m(10, 30), /<b>10 de 30 XP<\/b>.*2 lecciones/);
  assert.match(m(30, 30), /Cumpliste la meta/);
  assert.match(m(0, 10), /una lección/);
});

test('Practicar y Aprender proponen el mismo entrenamiento', () => {
  assert.match(fn(read('js/practicar.js'), 'renderPracticar'), /prPlan\(c\)/);
  assert.match(ini, /prPlan\(/);
});

test('la hoja nueva está registrada, usa la escala de letra y respeta «reducir movimiento»', () => {
  assert.ok(html.indexOf('css/inicio.css') < html.indexOf('css/aprender.css') && html.indexOf('css/aprender.css') < html.indexOf('css/marca-ui.css'));
  assert.match(read('sw.js'), /'css\/aprender\.css'/);
  const sin = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, v] of sin.matchAll(/font-size: ([^;}]+)/g)) assert.match(v, /^var\(--t[1-6]\)$/, `letra fuera de la escala: ${v}`);
  assert.doesNotMatch(sin, /#[0-9a-f]{3,6}\b/i, 'los colores salen de las fichas');
  assert.match(css, /prefers-reduced-motion: reduce/);
});
