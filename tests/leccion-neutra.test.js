// Paleta de lección y viaje al mundo (pedido del 2026-11-30): el color del curso solo sirve para reconocerlo fuera de la
// lección; dentro (lección, evaluación, gimnasio) manda el acento de la app con tintas de apoyo, y al entrar a una lección
// una nave viaja al planeta del mundo. Se empezó por el Preicfes y luego se extendió a todos los cursos.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, shell } = require('./load');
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

test('el viaje: solo con una lección real del curso, y nunca con candado, sin vidas o con «reducir movimiento»', () => {
  const ctx = loadScripts(['js/viaje.js']);
  const toca = get(ctx, 'viajeToca');
  const l = { id: 'a' }, c = { units: [{ lessons: [l] }] };
  assert.equal(toca(c, l, { neutra: true }), true);
  assert.equal(toca(c, { ...l }, { neutra: true }), false, 'una copia suelta (robots, ejercicio suelto) no viaja');
  for (const k of ['off', 'reduce', 'bloqueo', 'sinVidas']) assert.equal(toca(c, l, { neutra: true, [k]: true }), false, k);
  assert.equal(toca(c, l, { neutra: false }), false, 'sin paleta de lección no viaja');
  const a = get(ctx, 'viajeEstrella')(0, 1, 100, 50, 100);
  assert.ok(a.x > 100 && Math.abs(a.y - 50) < 1e-9, 'la estrella sale del punto de fuga hacia afuera');
  assert.ok(get(ctx, 'VIAJE').dura < 2000, 'dura menos de dos segundos');
});

test('el viaje viene con la app, después de app.js, y se salta con un toque', () => {
  const sh = shell();
  assert.ok(sh.includes("'js/viaje.js'"));
  const html = read('index.html');
  const at = f => html.indexOf(`src="js/${f}"`);
  assert.ok(at('app.js') > 0 && at('app.js') < at('viaje.js') && at('viaje.js') < at('carga.js'));
  const js = read('js/viaje.js');
  assert.match(js, /addEventListener\('pointerdown'/);
  assert.match(read('css/styles.css'), /@media \(prefers-reduced-motion: reduce\) \{ \.viaje \{ display: none; \} \}/);
});

test('cada mundo tiene su color (vecinos distintos) y sus niveles son platos', () => {
  const app = read('js/app.js');
  const tintas = JSON.parse(app.match(/const MUNDO_TINTAS = (\[[^\]]+\])/)[1].replace(/'/g, '"'));
  assert.ok(tintas.length >= 8 && new Set(tintas).size === tintas.length);
  assert.match(app, /role="listitem" style="--x:[^"]*;--c:\$\{mundoColor\(c, ui\)\}"/, 'la tarjeta del mapa');
  assert.match(app, /class="learn cv-world" style="--c:\$\{mundoColor\(c, ui\)\}"/, 'la pantalla del mundo');
  assert.equal((app.match(/\$\{plato\(/g) || []).length, 5, 'nivel, jefe, evaluación, hoja de inicio y resultados');
  assert.match(read('js/viaje.js'), /mundoColor\(c, c\.units\.indexOf\(u\)\)/, 'el planeta del viaje');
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

test('resultados de una lección: color del mundo, lo ganado y el avance del mundo en platos', () => {
  const app = read('js/app.js');
  assert.match(app, /acc = exN \? Math\.round\(\(100 \* exN\) \/ \(exN \+ mistakes\)\) : 100/, 'sin ejercicios no sale NaN %');
  assert.match(app, /class="done-screen fin" style="--c:\$\{u \? mundoColor\(c, ui\) : 'var\(--brand\)'\}"/);
  assert.match(app, /class="node fin-plato \$\{st\}"/);
  assert.match(app, /\[data-siguiente\][\s\S]{0,80}openLessonSheet\(c, next\)/, 'ver la siguiente abre su hoja');
  assert.match(read('css/styles.css'), /\.fin-plato\.nueva \{ animation: finCae/);
});
