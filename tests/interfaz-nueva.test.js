// Interfaz nueva, etapa 1 (spec 2026-12-30-interfaz-nueva): claro de entrada, un color por papel, menú por intención y Practicar.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { ROOT, loadScripts, get } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const css = read('css/marca-ui.css'), html = read('index.html'), app = read('js/app.js');
const root = css.match(/^:root \{([^}]*)\}/m)[1], claro = css.match(/^:root\[data-theme="light"\] \{([^}]*)\}/m)[1];
const v = (b, k) => (b.match(new RegExp(`${k}:\\s*([^;]+);`)) || [])[1];
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

test('las dos paletas se leen: tinta, apoyo, enlaces y bordes de campo sobre cada superficie', () => {
  for (const [n, b] of [['oscuro', root], ['claro', claro]]) {
    for (const f of ['--bg', '--card', '--card2'].map(k => v(b, k))) {
      assert.ok(ratio(v(b, '--ink'), f) >= 7, `${n}: tinta sobre ${f}`);
      for (const k of ['--mute', '--brand']) assert.ok(ratio(v(b, k), f) >= 4.5, `${n}: ${k} sobre ${f}`);
    }
    assert.ok(ratio(v(b, '--line-ctl'), v(b, '--card')) >= 3, `${n}: borde de campo`);
    assert.ok(ratio(v(b, '--on-brand'), v(b, '--brand')) >= 4.5, `${n}: tinta sobre el acento`);
  }
  assert.ok(lum(v(root, '--bg')) > 0.01, 'el oscuro es azul noche, no negro');
});

test('la app abre en claro; «Según el sistema» de fábrica pasa a claro una vez y quien eligió oscuro se queda', () => {
  assert.match(app, /theme: 'light'/);
  const f = new Function('s', app.match(/const temaClaro = s => \{([\s\S]*?)\n\};/)[1]);
  assert.equal(f({ theme: 'system' }).theme, 'light');
  assert.equal(f({ theme: 'dark' }).theme, 'dark');
  assert.equal(f({ theme: 'system', temaClaro: true }).theme, 'system', 'si lo vuelve a elegir, se respeta');
  for (const h of ['index.html', 'admin/index.html']) assert.match(read(h), /t === 'system' && !s\.temaClaro\) t = 'light'/, h);
});

test('letra: seis tamaños reales y la escala de computador deja de encoger tanto', () => {
  const st = read('css/styles.css');
  for (const [k, n] of [['t1', 12], ['t2', 14], ['t3', 16], ['t4', 20]]) assert.match(st, new RegExp(`--${k}: calc\\(${n}px / var\\(--z\\)\\)`), k);
  assert.match(st, /--t5:/); assert.match(st, /--t6:/);
  assert.match(st, /min-width: 1200px\) \{ :root\[data-compacta\] \{ --z: \.9; \} \}/);
});

test('menú por intención: Aprender, Practicar, Tutorías, Explorar y Tú', () => {
  const nav = html.match(/<nav id="tabbar"[\s\S]*?<\/nav>/)[0];
  const vis = [...nav.matchAll(/<button data-tab="(\w+)"( hidden)?>([^<]*)/g)].map(m => [m[1], !!m[2], m[3]]);
  assert.deepEqual(vis.filter(x => !x[1]).map(x => x[0]), ['home', 'practicar', 'tutorias', 'tienda', 'profile']);
  assert.deepEqual(vis.filter(x => !x[1]).slice(0, 4).map(x => x[2]), ['Aprender', 'Practicar', 'Tutorías', 'Explorar']);
  assert.ok(vis.some(x => x[0] === 'cursos' && x[1]), 'el gestor tiene su botón de cursos, escondido para los demás');
  const act = (t, g) => new Function('t', 'gestor', 'cole', `return ${app.match(/const menuActivo = \(t, gestor, cole\) => (.*);/)[1]}`)(t, g, false);
  assert.equal(act('learn', false), 'home'); assert.equal(act('cursos', false), 'home'); assert.equal(act('gym', false), 'practicar');
  assert.equal(act('learn', true), 'cursos'); assert.equal(act('tienda', false), 'tienda');
  assert.equal(get(loadScripts(['js/pwa.js']), 'tabFromURL')('?tab=practicar'), 'practicar');
});

test('nadie ve todavía «Mis cursos» ni la pesa flotante', () => {
  for (const f of ['js/inicio.js', 'js/app.js', 'js/tour.js', 'instituciones/portal/vivo.js'])
    assert.doesNotMatch(read(f).replace(/\/\/.*$/gm, ''), /['>][^'<]*Mis cursos|gym-fab|gymFabHTML/, f);
  assert.doesNotMatch(css + read('css/styles.css') + read('css/escritorio.css'), /gym-fab/);
});

test('Practicar: lo de hoy, y solo las formas de practicar que tiene el curso', () => {
  const f = loadScripts(['js/practicar.js']), filas = get(f, 'prFilas');
  const ids = o => filas({ retos: 0, hechos: 0, examen: null, diag: false, sims: 0, ...o }).map(x => x.id).join();
  assert.equal(ids({ retos: 9 }), 'gimnasio');
  assert.equal(ids({ retos: 9, examen: { nombre: 'Fracciones', best: null } }), 'gimnasio,examen');
  assert.equal(ids({ retos: 9, diag: true, sims: 3 }), 'gimnasio,diagnostico,simulacros');
  assert.equal(ids({}), '');
  assert.match(filas({ retos: 9, hechos: 2, examen: { nombre: 'Fracciones', best: 80 }, sims: 0 })[1].t, /Fracciones/);
});

test('Practicar no manda a un entrenamiento cerrado: sin lecciones hechas lleva a la primera lección', () => {
  const hoy = get(loadScripts(['js/practicar.js']), 'prHoy');
  assert.equal(hoy({ level: 1, item: { warm: true, open: false } }, true).tipo, 'leccion');
  assert.equal(hoy({ level: 1, item: { warm: true, open: true } }, true).tipo, 'reto');
  assert.equal(hoy({ level: 2, item: { id: 'x' } }, true).tipo, 'reto');
  assert.equal(hoy({ level: 1, item: { warm: true, open: false } }, false).tipo, 'nada');
});

test('los platos de los niveles son lisos y «Continuar» es azul sobre blanco', () => {
  assert.match(css, /\.pl-lado \{ display: none; \}/);
  assert.doesNotMatch(css, /\.hm-hero, \.learn\.cv \.home-continue \{[^}]*--btn: var\(--paso\)/);
  assert.match(read('js/inicio.js'), /class="ap-lam wnode-art"/);
});

test('revisión de la etapa 1: el docente también tiene Practicar en el portal y ningún texto manda a sitios con otro nombre', () => {
  const vivo = read('instituciones/portal/vivo.js');
  assert.match(vivo, /app\('practicar', 'Practicar'\)/); assert.match(vivo, /APP_ICO = \{ practicar:/);
  assert.match(read('js/portal.js'), /\['home', 'cursos', 'practicar', 'profile'\]\.includes\(t\)/);
  for (const f of ['js/inicio.js', 'js/simulacros.js', 'instituciones/portal/docente.js', 'instituciones/portal/portal.js'])
    assert.doesNotMatch(read(f), /(ve|lee|resultados|desde|está) en (el )?Inicio|desde Inicio|Ver la tienda/, f);
});

test('Practicar muestra el curso elegido aunque haya muchos, y adelanta la descarga de ese curso', () => {
  assert.match(read('js/practicar.js'), /aria-pressed="true"\]', view\)\?\.scrollIntoView/);
  assert.match(read('js/carga.js'), /\['renderPracticar', \(\) => prCurso\(\)\?\.id\]/);
});
