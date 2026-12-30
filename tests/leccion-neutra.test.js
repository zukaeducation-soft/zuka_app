// Paleta de lección (pedido del 2026-11-30): el color del curso solo sirve para reconocerlo fuera de la lección; dentro (lección,
// evaluación, gimnasio) manda el acento de la app con tintas de apoyo. La nave que viajaba al mundo se quitó el 2026-12-30
// (spec 2026-12-30-interfaz-nueva, «Etapa 3»; pruebas de la lección en tests/leccion-nueva.test.js).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { loadScripts, get } = require('./load');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

test('todos los cursos tienen paleta de lección: la lección, la evaluación y el gimnasio no llevan el color del curso', () => {
  const app = read('js/app.js');
  assert.match(app, /const lecNeutra = c => !!c\?\.id;/);
  assert.match(app, /class="lesson\$\{conExplora \? ' xp-lesson' : ''\}\$\{lecCls\(c\)\}" style="\$\{lecVars\(c\)\}"/);
  assert.match(read('js/exam.js'), /lecNeutra\(c\)/);
  const gym = read('js/gimnasio.js');
  assert.match(gym, /class="gym\$\{gymLx\(c\)/);
  assert.match(gym, /class="lesson gym-run\$\{gymLx\(c\)/);
  const css = read('css/explora.css');
  assert.match(css, /\.lx \{ --c-on: var\(--on-brand\);/);
  assert.match(css, /\.lx \.xp-stage::before \{ display: none; \}/, 'sin lavado de color detrás de la escena');
  assert.match(read('js/player.js'), /function clipTinta\(course, opts = \{\}\)/, 'el video de la lección tampoco lleva el color del curso');
  assert.match(read('js/games/kit.js'), /FLAT_COURSES = new Set\(Object\.keys\(COURSE_PALETTES\)\)/, 'sin brillo de color detrás de los juegos');
});

test('las palabras clave de una explicación se turnan tres tintas (k1, k2)', () => {
  const ctx = loadScripts(['js/explora.js']);
  ctx.tex = x => x;
  const html = get(ctx, 'xpPalabras')('Comparar **restando** o **dividiendo** y **contar** o **medir**');
  const ks = [...html.matchAll(/class="xp-w( k\d)?"[^>]*>\*\*/g)].map(m => (m[1] || '').trim());
  assert.deepStrictEqual(ks, ['', 'k1', 'k2', '']);
});

test('cada mundo tiene su color (vecinos distintos) y sus niveles son platos', () => {
  const app = read('js/app.js');
  const tintas = JSON.parse(app.match(/const MUNDO_TINTAS = (\[[^\]]+\])/)[1].replace(/'/g, '"'));
  assert.ok(tintas.length >= 8 && new Set(tintas).size === tintas.length);
  assert.equal((app.match(/\$\{plato\(/g) || []).length, 1, 'la hoja de inicio');
  assert.match(read('css/styles.css'), /@keyframes plFlota/);
});

test('la hoja de inicio de una lección: lámina y plato del mundo, qué se va a hacer y cuánto tarda', () => {
  const app0 = read('js/app.js'), src = app0.slice(app0.indexOf('function lessonPlan(l) {'), app0.indexOf('function openLessonSheet'));
  const EXPLORA = { a: { pasos: new Array(14).fill({}) } }, clipSecs = () => 20;
  const plan = eval(`(${src})`);
  const x = plan({ id: 'a', ex: new Array(7), clip: { scenes: [{ d: 20 }] } });
  assert.match(x.entiende, /Explicación interactiva de 14 pasos/);
  assert.equal(x.mins, 10);
  const app = read('js/app.js');
  assert.match(app, /class="ls ls-leccion" style="--c:\$\{u \? mundoColor\(c, ui\) : c\.color\}"/, 'el color del mundo, no el del curso');
  assert.match(app, /<span class="node ls-plato \$\{st\}" aria-hidden="true">\$\{plato\(cara\)\}<\/span>/);
  assert.match(app, /Primero entiendes[\s\S]*Luego practicas[\s\S]*Cerca de \$\{mins\} min/);
  assert.match(read('css/styles.css'), /\.ls-banda \{ position: relative; aspect-ratio: 5 \/ 2;/);
});

