// Interfaz con los colores de la marca (spec 2026-12-01-interfaz-marca): capa css/marca-ui.css sobre las demás hojas.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { ROOT } = require('./load');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const css = read('css/marca-ui.css'), index = read('index.html'), sw = require('./load').shell();
const block = sel => (css.match(new RegExp(sel.replace(/[.#[\]=":*()]/g, '\\$&') + '\\s*\\{([^}]*)\\}')) || [])[1] || '';
const v = (b, name) => (b.match(new RegExp(`${name}:\\s*([^;]+);`)) || [])[1];
const dark = block(':root'), light = block(':root[data-theme="light"]');

// Contraste WCAG entre dos colores #rrggbb.
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const stops = g => (g.match(/#[0-9a-f]{6}/gi) || []);

test('la hoja va de última, en la página y en la caché del service worker', () => {
  const links = [...index.matchAll(/<link rel="stylesheet" href="(css\/[^"]+)">/g)].map(m => m[1]);
  assert.equal(links[links.length - 1], 'css/marca-ui.css');
  assert.ok(sw.includes("'css/marca-ui.css'"));
});

test('los dos temas definen el degradado de la marca, del azul al verde', () => {
  for (const b of [dark, light]) {
    for (const k of ['--grad', '--grad-btn', '--brand', '--on-brand', '--card-sh']) assert.ok(v(b, k), k);
    const s = stops(v(b, '--grad'));
    assert.ok(s.length >= 3, 'tres colores o más');
    const [r0, g0, b0] = [1, 3, 5].map(i => parseInt(s[0].slice(i, i + 2), 16));
    const [r1, g1, b1] = [1, 3, 5].map(i => parseInt(s.at(-1).slice(i, i + 2), 16));
    assert.ok(b0 > r0 && b0 > g0, 'empieza azul');
    assert.ok(g1 > r1 && g1 > b1, 'termina verde');
  }
});

test('la tinta del botón se lee sobre todo su degradado', () => {
  for (const b of [dark, light]) {
    const ink = v(b, '--on-brand');
    for (const c of stops(v(b, '--grad-btn'))) assert.ok(ratio(ink, c) >= 4.2, `${ink} sobre ${c}: ${ratio(ink, c).toFixed(2)}`);
  }
  // El acento como letra (enlaces «Empezar») se lee sobre la tarjeta.
  assert.ok(ratio(v(dark, '--brand'), v(dark, '--card')) >= 4.5);
  assert.ok(ratio(v(light, '--brand'), v(light, '--card')) >= 4.5);
});

test('el botón lleva el degradado en toda la interfaz y pesa lo mismo que .btn', () => {
  assert.match(css, /\.btn:where\(:not\(:disabled\):not\(\.ghost\):not\(\.danger\)\) \{/);
  assert.match(css, /--top: transparent;/, 'el degradado en toda la interfaz');
  assert.match(css, /\.feedback \.btn:where\(:not\(:disabled\)\), \.dialog-card\.danger \.dialog-actions \[data-ok\] \{ --top: var\(--c\); \}/, 'acierto, error y peligro conservan su color');
});

test('ninguna sombra dura ni peso 800, y lo que se mueve calla con «reducir movimiento»', () => {
  assert.doesNotMatch(css, /box-shadow:[^;}]*(?:^|[\s,])0 [1-9]\d*px 0 (?:var|color-mix|#|rgb)/);
  assert.doesNotMatch(css, /font-weight:\s*800/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*\.hm-hero::before[^}]*animation: none/);
});

test('evaluaciones y superficies neutras llevan el degradado; acierto, error y avance de curso conservan su color', () => {
  assert.match(css, /\.lx \.btn\.main:where\(:not\(:disabled\):not\(\.feedback \*\)\) \{ --top: transparent; color: var\(--on-brand\); \}/);
  assert.match(css, /\.mini-bar i \{ background: var\(--c, var\(--grad\)\); \}/);
  assert.match(css, /\.btn\.ghost:where\(:not\(#landing \*\)\)/, 'la portada conserva sus píldoras');
});

test('el Inicio trae «Continúa aprendiendo» con la lección que sigue del último curso abierto', () => {
  const ini = read('js/inicio.js');
  assert.match(ini, /\$\{hmSigueHTML\(mine\)\}/);
  assert.match(ini, /Continúa aprendiendo/);
  assert.match(css, /\.hm-sigue \.home-continue > \.btn \{ --top: transparent; color: var\(--on-brand\); \}/);
});

test('identidad de Zuka: la interfaz, los cursos, los mundos y los tableros usan la gama oficial', () => {
  const ID = ['#0066ff', '#00c9ef', '#00c990', '#78e600'];
  for (const c of ID) assert.ok(v(dark, '--grad').includes(c), `el degradado lleva ${c}`);
  assert.equal(v(light, '--ink'), '#082344');
  // hue de un color #rrggbb
  const hue = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn || 1; return ((mx === r ? (g - b) / d : mx === g ? 2 + (b - r) / d : 4 + (r - g) / d) * 60 + 360) % 360; };
  const enGama = h => hue(h) >= 85 && hue(h) <= 230;   // de la lima al azul
  const art = read('js/art.js'), pal = art.slice(art.indexOf('const ART_PAL = {'), art.indexOf('const artTint'));
  const cols = pal.match(/#[0-9a-f]{6}/g);
  assert.ok(cols.length >= 66);
  for (const c of cols) assert.ok(enGama(c), `ilustración fuera de la gama: ${c}`);
  const tintas = read('js/app.js').match(/const MUNDO_TINTAS = \[([^\]]+)\]/)[1].match(/#[0-9a-f]{6}/g);
  for (const c of tintas) assert.ok(enGama(c), `mundo fuera de la gama: ${c}`);
  const asp = read('admin/aspecto.css');
  assert.match(asp, /--z1: #0066ff; --z2: #009dc4; --z3: #00a577; --z4: #58ad00;/);
  assert.match(asp, /--z1: #2b8cff; --z2: #00c9ef; --z3: #00c990; --z4: #78e600;/);
  assert.match(read('admin/bi.js'), /const BI_COL = \['var\(--z1\)', 'var\(--z3\)', 'var\(--z2\)'/);
});

test('reglas de ui-ux-pro-max: contraste, toque, cifras y movimiento con fichas comunes', () => {
  // la tinta oscura de las fichas (#0b0d1a) se lee sobre el color de cada curso y de cada mundo
  const { loadScripts } = require('./load');
  const tintas = read('js/app.js').match(/const MUNDO_TINTAS = \[([^\]]+)\]/)[1].match(/#[0-9a-f]{6}/g);
  const cursos = ['js/courses/algebra.js', 'js/courses/calculo.js', 'js/courses/euclidiana.js', 'js/courses/geometria.js', 'js/courses/preicfes.js', 'js/courses/preuda.js', 'js/courses/trig.js', 'js/curso-aritmetica.js', 'js/data.js', 'js/courses/integral-base.js', 'js/courses/lineal-base.js']
    .flatMap(f => [...read(f).matchAll(/id: '\w+', level: [^\n]*?color: '(#[0-9a-f]{6})'/g)].map(m => m[1]));
  assert.ok(cursos.length >= 11, `colores de curso: ${cursos.length}`);
  for (const c of [...tintas, ...cursos]) assert.ok(ratio('#0b0d1a', c) >= 4.5, `tinta oscura sobre ${c}: ${ratio('#0b0d1a', c).toFixed(2)}`);
  // el acento como letra también sobre --card2, y el gris de apoyo sobre la tarjeta
  for (const b of [dark, light]) {
    assert.ok(ratio(v(b, '--brand'), v(b, '--card2')) >= 4.5, 'acento sobre --card2');
    assert.ok(ratio(v(b, '--mute').match(/#[0-9a-f]{6}/)[0], v(b, '--card')) >= 4.5, 'gris de apoyo');
    assert.ok(ratio(v(b, '--line-ctl'), v(b, '--card')) >= 3, 'borde de los campos 3 : 1');
  }
  assert.match(css, /--mk-rapido: \.12s; --mk-medio: \.2s; --mk-lento: \.32s;/, 'duraciones comunes');
  assert.match(css, /animation-delay: calc\(min\(var\(--mk-i, 0\), 12\) \* 40ms\)/, 'entrada escalonada');
  assert.match(css, /@media \(max-width: 999px\) \{ \.hm-filtros button \{ min-height: 44px; \}/, 'toque de 44 px');
  assert.match(css, /font-variant-numeric: tabular-nums/);
  assert.ok(fs.existsSync(path.join(ROOT, 'tests/robot-contraste.js')));
});

test('platillos y láminas con la identidad: aro en degradado, pozo azul profundo y láminas sobre azul profundo', () => {
  const aro = (css.match(/--pl-aro: (linear-gradient\([^;]+\));/) || [])[1] || '';
  for (const c of ['#0066ff', '#00c9ef', '#00c990', '#78e600']) assert.ok(aro.includes(c), `el aro lleva ${c}`);
  assert.match(css, /:is\(\.node, \.hc-plato, \.comp-plato, \.fin-plato\) \.pl-cara \{[^}]*var\(--pl-aro\)/);
  assert.match(css, /\.node\.locked[^{]*\{ --pl-aro: linear-gradient\(var\(--pl\), var\(--pl\)\)/, 'el cerrado sigue gris');
  // el número se lee sobre el pozo en cada estado
  assert.ok(ratio('#f2f7ff', '#0c2344') >= 4.5 && ratio('#082344', '#ffffff') >= 4.5 && ratio('#082344', '#eaf8ff') >= 4.5 && ratio('#ffffff', '#082344') >= 4.5);
  assert.match(css, /\.world-art, \.wnode-art \{ --plate-bg0: #0c2a55; --plate-bg1: #030a14; --plate-ink: #eaf3ff;/);
  assert.match(css, /--plate-ink: #082344; --plate-g0: #0052cc; --plate-ac: #0061f2;/);
});

test('las demás vistas: personaje, adornos y juegos de la lección en la gama; mismas respuestas que el Inicio', () => {
  assert.match(css, /\.hm-aro \.aro \{ --c: #00c9ef; \}/, 'el anillo de la meta ya no es dorado');
  assert.match(css, /\.pm-l \{ background: var\(--grad\); \}/);
  assert.match(css, /\.td-ahorro \{ background: #78e600; color: #082344; \}/);
  assert.ok(ratio('#082344', '#78e600') >= 4.5 && ratio('#ffffff', '#0066ff') >= 4.5);
  assert.match(css, /\.lx \{ --lx2: #00c990; --lx3: #78e600; \}/);
  const kit = read('js/games/kit.js');
  assert.match(kit, /brand: '#00C9EF', bg: '#030A14'/);
  assert.match(kit, /brand: '#0061F2', bg: '#F5F8FC'/);
  for (const sel of ['.td-paq', '.td-curso', '.tu-mat', '.pf-c', '.lg-b', '.gym-item']) assert.ok(css.includes(`${sel}`), sel);
  assert.match(css, /:is\(\.td-paq, \.td-curso, \.td-banda, \.td-hora, \.gym-item\):hover \{ translate: 0 -4px;/);
  for (const f of ['tests/robot-gama.js', 'tests/robot-contraste.js']) assert.ok(fs.existsSync(path.join(ROOT, f)), f);
});

test('portada, entrada, hojas y evaluación: la portada usa la gama oficial y el rojo como letra usa su tinta', () => {
  const pz = read('css/presentacion.css').toLowerCase();
  for (const viejo of ['#a3e635', '#0b5ed7', '#7afb1f', '#0045fa', '#002454', '#07080f', '#6fd3ff']) assert.ok(!pz.includes(viejo), `la portada ya no usa ${viejo}`);
  for (const c of ['#78e600', '#0066ff', '#082344']) assert.ok(pz.includes(c), `la portada usa ${c}`);
  assert.ok(ratio('#78e600', '#001634') >= 4.5, 'rótulo de colegios sobre azul noche');
  assert.ok(ratio('#ffffff', '#0066ff') >= 4.5 && ratio('#082344', '#78e600') >= 4.5);
  assert.match(css, /\.set-row\.danger b, \.btn\.danger[^{]*\{ color: var\(--bad-ink\); \}/);
});

test('tarjetas de curso: los nombres se ven completos (no se parten a mitad de palabra) y la letra de títulos es Plus Jakarta Sans', () => {
  // Pedido del 2026-12-01: «Preuniversita-rio» y «Trigonometrí-a» salían partidos con cinco columnas angostas.
  assert.match(v(dark, '--display'), /^'Plus Jakarta Sans'/, 'títulos con la letra del texto, más compacta que Jost');
  assert.match(css, /\.hm \.hc-card \.hc-body b \{[^}]*overflow-wrap: normal[^}]*word-break: normal[^}]*hyphens: none/);
  assert.doesNotMatch(css, /:where\([^)]*\.hm \.hc-body b[^)]*\) \{[^}]*overflow-wrap: anywhere/, 'ya no se permite partir en cualquier letra');
  // computador: columnas de 330 px o más (cuatro, no cinco, en una pantalla grande) y figura más pequeña para darle sitio al nombre
  assert.match(css, /\.hm \.home-courses \{ grid-template-columns: repeat\(auto-fill, minmax\(330px, 1fr\)\)/);
  // celular: una fila por curso, con la figura a la izquierda y el nombre a todo lo ancho
  assert.match(css, /@media \(max-width: 599px\) \{[^@]*\.hm \.home-courses \{ grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(css, /@media \(max-width: 599px\) \{[^@]*\.hm \.hc-card, \.hm \.hc-card\.mio \{[^}]*grid-template-columns: 84px minmax\(0, 1fr\)/);
  assert.ok(fs.existsSync(path.join(ROOT, 'tests/robot-nombres.js')), 'robot que mide los nombres en la página');
});
