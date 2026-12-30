// Aprender (Inicio), la lista de cursos y la portada de un curso (spec 2026-11-19-inicio-mis-cursos; menú y Practicar: 2026-12-30-interfaz-nueva).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const html = read('index.html'), sw = require('./load').shell(), app = read('js/app.js'), css = read('css/styles.css');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|gimnasio|inicio/.test(f));
const ctx = loadScripts(all);
const COURSES = get(ctx, 'COURSES'), enrolledIds = get(ctx, 'enrolledIds'), gymRetos = get(ctx, 'gymRetos');
const PU = COURSES.find(c => c.id === 'preuda'), ALG = COURSES.find(c => c.id === 'algebra');
const ui = id => PU.units.findIndex(u => u.lessons.some(l => l.id === id));

test('inscrito: los de S.misCursos y los que ya tienen alguna lección hecha, sin repetir y en el orden del catálogo', () => {
  assert.equal(enrolledIds({ misCursos: [], done: {} }, COURSES).length, 0);
  assert.equal(enrolledIds({ misCursos: ['preuda'], done: { 'alg-0a': true } }, COURSES).join(), COURSES.filter(c => ['preuda', 'algebra'].includes(c.id)).map(c => c.id).join());
  assert.equal(enrolledIds({ misCursos: ['algebra', 'algebra'], done: { 'alg-0a': true } }, COURSES).join(), 'algebra');
  assert.equal(enrolledIds({ misCursos: ['no-existe'] }, COURSES).length, 0, 'un id viejo o de un curso oculto no aparece');
});

test('el nivel que lleva el estudiante: el mundo abierto, o el de la lección que toca, o el último', () => {
  const courseLevelUi = get(ctx, 'courseLevelUi');
  const s = (done, openWorld = null) => ({ done, open: openWorld });
  assert.equal(courseLevelUi(PU, null, s({})), 0);
  assert.equal(courseLevelUi(PU, null, s({ 'pu-ct-1': true, 'pu-ct-2': true, 'pu-ct-3': true, 'pu-ct-4': true })), 1, 'mundo 1 terminado: el mundo 2');
  assert.equal(courseLevelUi(PU, null, s({}, 5)), 5, 'dentro de un mundo, ese mundo');
  const lec = PU.units.findIndex(u => u.block === 'lectura');
  assert.equal(courseLevelUi(PU, PU.blocks.find(b => b.id === 'lectura'), s({})), lec, 'con un componente abierto, su primer mundo pendiente');
  const all = Object.fromEntries(ALG.units.flatMap(u => u.lessons.map(l => [l.id, true])));
  assert.equal(courseLevelUi(ALG, null, s(all)), ALG.units.length - 1, 'terminado: el último mundo');
});

test('todos los cursos tienen con qué practicar: cada mundo de Álgebra trae sus retos', () => {
  assert.ok(gymRetos(ALG).find(g => g.ui === 0).retos.length >= 2);
});

test('menú: Aprender, Practicar, Tutorías, Explorar y Tú (el gimnasio está en Practicar); la app abre en Aprender', () => {
  assert.match(html, /<button data-tab="home">Aprender<\/button>\s*<button data-tab="cursos" hidden>Cursos<\/button>\s*<button data-tab="portal" hidden>Portal<\/button>\s*<button data-tab="practicar">Practicar<\/button>\s*<button data-tab="tutorias">Tutorías<\/button>\s*<button data-tab="tienda">Explorar<\/button>\s*<a class="tab-admin"[^>]*>[^]*?<button data-tab="profile">/);
  assert.doesNotMatch(html, /<button data-tab="gym">/);
  assert.match(css, /#tabbar button \.i \{[^}]*width: 26px/, 'iconos más grandes');
  assert.match(html, /<body data-tab="home">/);
  assert.match(html, /<script defer src="js\/inicio.js"><\/script>/);
  assert.match(sw, /'js\/inicio.js'/);
  assert.match(app, /home: renderHome/);
  assert.match(app, /cursos: renderMyCourses/);
  const pwa = loadScripts(['js/pwa.js']);
  assert.equal(get(pwa, 'tabFromURL')(''), 'home');
  assert.equal(get(pwa, 'tabFromURL')('?tab=cursos'), 'cursos');
});

test('la barra de arriba ya no trae el selector de curso; el recorrido señala la portada del curso', () => {
  const top = app.slice(app.indexOf('function renderTop'), app.indexOf('// ---- hojas inferiores'));
  assert.doesNotMatch(top, /tb-course/);
  assert.doesNotMatch(top, /tb-brand|hearts/, 'sin marca ni vidas arriba (spec 2026-11-19-pantalla-completa)');
  const tour = loadScripts(['js/tour.js']);
  assert.match(get(tour, 'TOUR_STEPS').find(s => s.id === 'curso').target.join(), /\.course-head/);
});

test('atrás: en un curso vuelve a Aprender, en el gimnasio a Practicar, en otra pestaña a Aprender y ahí pregunta si salir', () => {
  const back = loadScripts(['js/back.js']), backStep = get(back, 'backStep');
  assert.equal(backStep({ tab: 'home' }), 'ask-exit');
  assert.equal(backStep({ tab: 'learn' }), 'tab');
  assert.equal(backStep({ tab: 'cursos' }), 'tab');
  assert.match(read('js/back.js'), /go\(tab === 'learn' \? menuActivo\('learn', panelGestor\(\)\) : tab === 'gym' \? 'practicar' : 'home'\)/);
});

test('estilos: portada del curso y tarjetas del inicio', () => {
  for (const sel of ['.course-head', '.hc-card', '.mc-row']) assert.ok(css.includes(`${sel} {`) || css.includes(`${sel}{`), sel);
});

test('el curso que se ve queda inscrito', () => {
  assert.match(app, /function renderLearn\(\) \{\s*const c = courseById\(S\.course\);\s*enroll\(c\.id\);/);
  const ini = loadScripts(['js/inicio.js']);
  ini.S = { misCursos: ['algebra'] }; ini.save = () => {};
  get(ini, 'enroll')('preuda'); get(ini, 'enroll')('preuda');
  assert.equal(ini.S.misCursos.join(), 'algebra,preuda');
});

test('a 300 px: el menú no parte sus nombres y la marca de arriba se recorta o se esconde', () => {
  assert.match(css, /#tabbar button \{ white-space: nowrap;/);
});

test('con componentes, el nivel sigue al componente que se estudia; la hoja nunca queda vacía en un curso con retos', () => {
  const courseLevelUi = get(ctx, 'courseLevelUi');
  const lec = PU.units.findIndex(u => u.block === 'lectura');
  assert.equal(courseLevelUi(PU, null, { done: {}, last: PU.units[lec].lessons[0].id }), lec, 'quien va por Lectura recibe un mundo de Lectura');
  assert.equal(courseLevelUi(PU, null, { done: {}, last: null }), 0, 'sin historia: el primer componente');
  // Razonamiento terminado y estudiando Razonamiento: su último mundo, con repaso de lo anterior
  const raz = Object.fromEntries(PU.units.filter(u => u.block === 'razonamiento').flatMap(u => u.lessons.map(l => [l.id, true])));
  const lastRaz = PU.units.map((u, i) => (u.block === 'razonamiento' ? i : -1)).filter(i => i >= 0).pop();
  assert.equal(courseLevelUi(PU, null, { done: raz, last: 'pu-cm-1' }), lastRaz);
  const ini = read('js/inicio.js');
  assert.match(read('js/gimnasio.js'), /Pronto llegan retos de este nivel/, 'un nivel sin retos lleva al calentamiento');
  assert.match(read('js/gimnasio.js'), /data-back-pr/, 'la vista completa del gimnasio vuelve a Practicar');
});

test('la mancuerna del gimnasio', () => {
  const ini = read('js/inicio.js');
  assert.match(ini, /const GYM_3D = /);
  assert.match(read('js/gimnasio.js'), /\$\{GYM_3D\}/);
});

test('la pesa toma los colores del curso y la base los del tema; «Sigue aprendiendo» no va en el Inicio ni en Mis cursos', () => {
  const ini = read('js/inicio.js');
  assert.doesNotMatch(ini, /#b9a4ff|#ff93c9|#ffb35a/, 'sin el degradado fijo');
  assert.match(ini, /stop-color:var\(--g1\)/);
  const art = loadScripts(['js/art.js']);
  const f = loadScripts(['js/inicio.js']); f.ART_PAL = get(art, 'ART_PAL');
  const st = get(f, 'gymFabColors')({ id: 'trig', color: '#22d3ee' });
  assert.match(st, new RegExp(`--g2:${get(art, 'ART_PAL').trig.blue}`));
  assert.match(get(f, 'gymFabColors')({ id: 'nuevo', color: '#123456' }), /--g1:#123456/, 'curso sin paleta: su color');
  const home = ini.slice(ini.indexOf('function renderHome'), ini.indexOf('function renderMyCourses'));
  assert.doesNotMatch(home, /continueHTML|home-continue/);
  const mis = ini.slice(ini.indexOf('function renderMyCourses'), ini.indexOf('function courseHeadHTML'));
  assert.doesNotMatch(mis, /continue|home-continue/, 'ni en Mis cursos: va dentro de cada curso');
});

// ---- Inicio y Mis cursos vivos (spec 2026-11-25-inicio-y-mis-cursos) ----
test('saludo y filtros; sin juguete (pedido del 2026-11-25)', () => {
  const s = get(ctx, 'hmSaludo'), p = get(ctx, 'hmPasa');
  assert.equal([3, 8, 15, 21].map(s).join('|'), 'Buenas noches|Buenos días|Buenas tardes|Buenas noches');
  assert.equal(p({ id: 'preuda' }, 'entrar'), true); assert.equal(p({ id: 'preuda' }, 'carrera'), false); assert.equal(p({ id: 'x' }, 'todos'), true);
  assert.doesNotMatch(read('js/inicio.js'), /Calienta la mente|hm-jug|pzAreaViva/);
});
test('el sendero: un trazo que pasa por todos los mundos y se enciende hasta donde va', () => {
  const t = get(ctx, 'mcTrazo'), h = get(ctx, 'mcHasta');
  assert.equal((t(4).match(/[ML]/g) || []).length, 31); assert.match(t(1), /^M70/);
  assert.equal(h([0, 0, 0]), 0); assert.ok(Math.abs(h([1, .5, 0]) - 1.5) < .01); assert.equal(h([1, 1, 1]), 2); assert.ok(h([0, 1, 1]) < 1, 'se detiene en el primero sin terminar');
});
test('las páginas nuevas están registradas y respetan «reducir movimiento»', () => {
  assert.ok(html.includes('css/inicio.css'));
  assert.match(read('css/inicio.css'), /prefers-reduced-motion: reduce/);
});

// ---- rediseño del Inicio (2026-11-30): cursos en platos, compactos en celular, y la semana con sus XP ----
test('el Inicio: tarjetas con la figura sobre un plato, primero lo que se estudia y la semana con sus XP', () => {
  const ini = read('js/inicio.js'), css = read('css/inicio.css'), eq = read('js/equipo.js');
  const home = ini.slice(ini.indexOf('function renderHome'), ini.indexOf('function renderMyCourses'));
  assert.match(ini, /const cursoEscena = c => [^\n]*class="hc-plato"[^\n]*pl-lado[^\n]*pl-cara/);
  assert.match(home, /\$\{cursoEscena\(c\)\}/);
  assert.match(eq, /\$\{cursoEscena\(c\)\}/, 'docentes y gestores usan la misma tarjeta');
  assert.match(home, /inscrito \? ' mio' : ''/);
  assert.match(home, /\.sort\(\(x, y\) => mine\.includes\(y\) - mine\.includes\(x\)\)/, 'primero los que estudia');
  assert.match(home, /hmDia\(x, x\.today \? hoy : \(S\.days \|\| \{\}\)\[x\.k\]\)/);
  assert.match(css, /\.hm \.home-courses \{ display: grid; grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/, 'dos por fila en celular');
  assert.match(css, /\.hm \.hc-card\.mio \{ grid-column: 1 \/ -1;/);
  assert.doesNotMatch(ini + eq + css, /hc-laminas/);
  const f = loadScripts(['js/inicio.js']); f.ICON = { flame: '<i>llama</i>', book: '' };
  const dia = get(f, 'hmDia');
  assert.match(dia({ l: 'L', lit: true, today: true }, 20), /class="lit today"[\s\S]*<b aria-hidden="true">\+20<\/b>[\s\S]*con actividad, 20 XP/);
  assert.match(dia({ l: 'M', lit: false, today: false }, 0), /<b aria-hidden="true"><\/b><span class="hm-sr">sin actividad/);
});

// ---- rediseño de Mis cursos (2026-11-30): cursos y mundos sobre platos, cada mundo en su color ----
test('Mis cursos: cada curso sobre su plato, los mundos como platos en su color y la lista de lecciones numerada', () => {
  const ini = read('js/inicio.js'), css = read('css/inicio.css');
  const mis = ini.slice(ini.indexOf('function renderMyCourses'), ini.indexOf('function courseHeadHTML'));
  assert.match(mis, /class="mc-row"[^\n]*\$\{cursoEscena\(c\)\}[^\n]*class="mini-bar"/, 'la fila: figura y avance');
  assert.match(mis, /<span class="mc-arte" data-inclina>\$\{cursoEscena\(c\)\}<\/span>/);
  assert.match(mis, /class="mc-mundo[^\n]*--c:\$\{mundoColor\(c, ui\)\}[^\n]*pl-lado[^\n]*pl-cara[^\n]*mm-art world-art[^\n]*Mundo \$\{worldNo\(c, ui\)\}/);
  assert.match(mis, /det\.style\.setProperty\('--c', mundoColor\(c, ui\)\)/, 'el detalle en el color del mundo');
  assert.match(mis, /<ol class="md-lecs">/);
  assert.match(mis, /aria-label="Comprar más cursos"/);
  assert.match(css, /\.mc \.hc-art \{ position: absolute; left: 50%;/, 'la figura centrada sobre su plato');
  assert.match(css, /\.mc-mundo \.pl-cara \{[^}]*conic-gradient\(var\(--pl\) calc\(var\(--p\) \* 360deg\)/, 'el borde se llena con el avance');
  assert.match(css, /prefers-reduced-motion: reduce\) \{ \.mc-mundo\.aqui,/);
  // la ola deja sitio para «Aquí vas» (arriba) y «Mundo N» (abajo) en los 210 px del lienzo, también con el plato elegido y flotando
  const y = get(ctx, 'mcY'), ys = Array.from({ length: 60 }, (_, i) => y(i));
  assert.ok(Math.min(...ys) >= 66 && Math.max(...ys) <= 132, `${Math.min(...ys)} ${Math.max(...ys)}`);
  assert.match(css, /\.mc-lienzo \{ position: relative; height: 210px;/);
  assert.match(css, /\.hm \.hc-esc \{ height: auto; min-height: 118px; \}/, 'lo angosto del Inicio no toca Mis cursos');
});
