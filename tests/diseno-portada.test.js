// La app habla como su portada (spec 2026-12-28-diseno-como-la-portada): un color, un significado.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { ROOT } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const css = read('css/marca-ui.css'), ini = read('js/inicio.js');
const root = css.match(/^:root \{([^}]*)\}/m)[1], claro = css.match(/^:root\[data-theme="light"\] \{([^}]*)\}/m)[1];
const v = (b, k) => (b.match(new RegExp(`${k}:\\s*([^;]+);`)) || [])[1];
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

test('un color, un significado: acción azul, siguiente paso lima, hecho turquesa', () => {
  assert.equal(v(root, '--btn'), '#0066ff'); assert.equal(v(root, '--btn-ink'), '#ffffff');
  assert.equal(v(root, '--paso'), '#78e600'); assert.equal(v(root, '--paso-ink'), '#082344');
  assert.equal(v(root, '--hecho'), '#00c990'); assert.ok(v(claro, '--hecho'));
  assert.ok(ratio('#ffffff', '#0066ff') >= 4.5 && ratio('#082344', '#78e600') >= 4.5);
});

test('el tema oscuro es azul profundo y se lee; los juegos usan las mismas superficies', () => {
  const [bg, card, card2, ink, mute, ctl] = ['--bg', '--card', '--card2', '--ink', '--mute', '--line-ctl'].map(k => v(root, k));
  assert.equal(bg, '#0d1d33');   // azul noche (spec 2026-12-30-interfaz-nueva)
  for (const f of [bg, card, card2]) { assert.ok(ratio(ink, f) >= 7, `tinta sobre ${f}`); assert.ok(ratio(mute.slice(0, 7), f) >= 4.5, `apoyo sobre ${f}`); }
  assert.ok(ratio(ctl.slice(0, 7), card) >= 3);
  const kit = read('js/games/kit.js').toLowerCase();
  // Los juegos se dibujan sobre el lienzo (--lz y --lz2, css/leccion.css), un paso más claro que el fondo.
  const lec = read('css/leccion.css'), lz = v(lec.slice(lec.indexOf(':root {')), '--lz'), lz2 = v(lec.slice(lec.indexOf(':root {')), '--lz2');
  assert.ok(kit.includes(`bg: '${lz}', card: '${lz2}'`), 'los juegos usan la superficie del lienzo');
  for (const f of [lz, lz2]) { assert.ok(ratio(ink, f) >= 7, `tinta sobre ${f}`); assert.ok(ratio(mute.slice(0, 7), f) >= 4.5, `apoyo sobre ${f}`); }
  for (const viejo of ['#030a14', '#081830', '#143258']) assert.ok(!kit.includes(viejo), viejo);
  assert.ok(read('js/app.js').includes(`'${bg}'`), 'color de la barra del navegador');
  assert.ok(read('admin/aspecto.css').includes(`--bg: ${bg}`));
});

test('el degradado queda para lo especial: ni botones, ni barras, ni pestañas, ni bordes', () => {
  const sin = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of sin.matchAll(/([^{}]+)\{([^{}]*var\(--grad\)[^{}]*)\}/g)) assert.fail(`degradado en ${m[1].trim()}`);
  assert.match(css, /\.mini-bar i \{ background: var\(--hecho\); \}/);
  assert.match(css, /\.node\.done[^{]*\{[^}]*--pl-aro: linear-gradient\(var\(--hecho\), var\(--hecho\)\)/);
  assert.match(css, /\.node\.current[^{]*\{[^}]*--pl-aro: linear-gradient\(#78e600, #78e600\)/);
  assert.doesNotMatch(css, /\.node\.exam[^{]*\{[^}]*#00c9ef/, 'la evaluación tampoco: el degradado es del logo');
});

test('el Inicio empieza por la lección que sigue, no por la fecha', () => {
  const r = ini.slice(ini.indexOf('function renderHome()'), ini.indexOf('function inclina('));
  assert.match(r, /<h1>\$\{hmSaludo\(now\.getHours\(\)\)\}/);
  const en = s => { const i = r.indexOf(s); assert.ok(i > 0, s); return i; };
  assert.ok(en('<h1>') < en('${hmSigueHTML(mine') && en('${hmSigueHTML(mine') < en('ap-sem'));
  assert.ok(en('ap-sem') < en('hm-cursos') && en('hm-cursos') < en('${rutasHTML()}') && en('${rutasHTML()}') < en('install-banner'));
  assert.match(ini, /Elige tu primer curso/);
  assert.doesNotMatch(css, /--btn: var\(--paso\)/, '«Continuar» es azul: la lima solo dice «Aquí vas»');
});

test('página del curso: la lección que sigue va antes de los mundos', () => {
  const r = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8'), l = r.slice(r.indexOf('function renderLearn()'));
  assert.ok(l.indexOf('continueCardHTML(') > 0 && l.indexOf('continueCardHTML(') < l.indexOf('class="cu-tem"'));
  assert.doesNotMatch(css, /mk-flota/);
});

test('la letra mínima (--lm) y las tintas del botón existen donde se usan: la app, el panel y el portal', () => {
  assert.match(read('css/styles.css'), /:root \{ --z: 1;[^}]*--lm: calc\(12px \/ var\(--z\)\);/, 'en la hoja que cargan las cuatro páginas');
  for (const h of ['admin/index.html', 'instituciones/index.html', 'instituciones/portal/index.html']) {
    const hojas = [...read(h).matchAll(/href="([^"]+\.css)[^"]*"/g)].map(m => m[1]).filter(x => !/^https?:/.test(x)).map(x => (x.startsWith('/') ? x.slice(1) : path.posix.join(path.posix.dirname(h), x)));
    const css = hojas.map(read).join('\n');
    for (const v of ['--lm', '--btn-ink', '--btn', '--paso', '--hecho', '--campo'])
      if (new RegExp(`var\\(${v}\\)`).test(css)) assert.match(css, new RegExp(`${v}:`), `${h}: ${v} se usa sin definir`);
  }
});

test('ningún botón azul lleva la tinta oscura de --on-brand (3.9 : 1 en el tema oscuro)', () => {
  for (const f of fs.readdirSync(path.join(ROOT, 'css')).filter(x => x.endsWith('.css')))
    for (const [, sel, b] of read(`css/${f}`).matchAll(/([^{}]*)\{([^{}]*)\}/g))
      if (/\.btn|guide-next/.test(sel) && !/\.feedback/.test(sel)) assert.doesNotMatch(b, /color: var\(--on-brand\)/, `${f}: ${sel.trim()}`);
});

test('terminado el último curso, el Inicio sigue con otro de los suyos', () => {
  const { loadScripts, get } = require('./load');
  const f = loadScripts(['js/inicio.js']), a = { id: 'a' }, b = { id: 'b' };
  f.S = { course: 'a' }; f.courseById = id => (id === 'a' ? a : b);
  f.currentLesson = c => (c === b ? 'l1' : null);
  assert.equal(get(f, 'hmSigue')([a, b]).c, b);
  assert.equal(get(f, 'hmSigue')([a]), null);
  f.currentLesson = () => 'l1'; f.S.course = 'b';
  assert.equal(get(f, 'hmSigue')([a, b]).c, b, 'primero el último abierto');
});
