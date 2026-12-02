// El gestor del colegio tiene un solo panel (pedido del 2026-12-01, spec 2026-12-01-gestor-panel-unico): su Inicio es el panel
// de gestión, con los servicios que adquirió la institución arriba, y un solo menú (antes: Inicio, Mis cursos, Portal > Resumen).
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { loadScripts, get, ROOT } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const ctx = loadScripts(['js/instituciones.js']), servicios = get(ctx, 'instServicios');
const vivo = read('instituciones/portal/vivo.js'), gest = read('instituciones/portal/gestor.js'), app = read('js/app.js'), eq = read('js/equipo.js'), por = read('js/portal.js');
const fn = (src, nombre) => { const i = src.indexOf(`function ${nombre}(`); assert.ok(i >= 0, nombre); return src.slice(i, src.indexOf('\nfunction ', i + 10)); };

const D = {
  hoy: '2026-12-01',
  institucion: { nombre: 'Colegio A', cupos: 40, usados: 10, desde: '2026-06-01', hasta: '2027-05-31', vigente: true },
  cursos: [{ id: 'preicfes', nombre: 'Preicfes Saber 11' }, { id: 'algebra', nombre: 'Álgebra' }],
  estudiantes: [{ id: 1, activo: true, cursos: ['preicfes'] }, { id: 2, activo: true, cursos: ['preicfes', 'algebra'] }, { id: 3, activo: false, cursos: ['algebra'] }],
  lecciones: [{ id: 'a', curso: 'preicfes' }, { id: 'b', curso: 'preicfes' }, { id: 'c', curso: 'algebra' }],
  equipo: [{ papel: 'gestor', activo: true }, { papel: 'docente', activo: true }, { papel: 'docente', activo: false, entro: false }],
};

test('instServicios: cupos, vigencia, cursos contratados y equipo, listos para pintar', () => {
  const s = servicios(D);
  assert.equal(s.nombre, 'Colegio A');
  assert.equal(JSON.stringify(s.cupos), JSON.stringify({ usados: 10, total: 40, libres: 30, p: 0.25 }));
  assert.equal(s.vigencia.vigente, true); assert.equal(s.vigencia.hasta, '2027-05-31');
  assert.equal(s.vigencia.quedan, 181); assert.equal(s.vigencia.total, 364);
  assert.ok(Math.abs(s.vigencia.p - 183 / 364) < 1e-9, 'parte del contrato que ya pasó');
  assert.equal(s.vigencia.porVencer, false);
  assert.equal(JSON.stringify(s.cursos), JSON.stringify([{ id: 'preicfes', nombre: 'Preicfes Saber 11', estudiantes: 2, lecciones: 2 }, { id: 'algebra', nombre: 'Álgebra', estudiantes: 1, lecciones: 1 }]), 'solo cuentan los estudiantes activos');
  assert.equal(s.equipo, 2, 'gestores y docentes activos');
});

test('instServicios: avisa cuando quedan 30 días o menos, y no se rompe sin cupos ni fechas', () => {
  assert.equal(servicios({ ...D, hoy: '2027-05-10' }).vigencia.porVencer, true);
  assert.equal(servicios({ ...D, hoy: '2027-07-01' }).vigencia.quedan, 0, 'vencido: cero, no negativo');
  assert.equal(servicios({ ...D, institucion: { ...D.institucion, vigente: false }, hoy: '2027-05-10' }).vigencia.porVencer, false, 'si ya no está vigente no es «por vencer»');
  const v = servicios({ hoy: '2026-12-01', institucion: { nombre: 'X', cupos: 0, usados: 0 }, cursos: [], estudiantes: [], lecciones: [], equipo: [] });
  assert.equal(v.cupos.p, 0); assert.equal(v.cupos.libres, 0); assert.equal(v.cursos.length, 0); assert.equal(v.equipo, 0);
});

test('en la app, el Inicio del gestor es su panel: no hay una pantalla de inicio aparte', () => {
  assert.match(eq, /const panelGestor = \(\) => rolEquipo\(\) === 'gestor' && portalPuede\(\);/);
  assert.match(fn(app, 'go'), /if \(t === 'home' && typeof panelGestor === 'function' && panelGestor\(\)\) t = 'portal';/);
  const m = fn(por, 'portalMarca');
  assert.match(m, /data-tab="home"\]'\)[^\n]*hidden = /, 'el botón «Inicio» de la app se esconde para el gestor');
  assert.match(m, /'Inicio' : 'Portal'/, 'y el del panel pasa a llamarse Inicio');
  // un docente no cambia: conserva su Inicio de la app
  assert.match(eq, /function renderHomeEquipo\(\)/);
});

test('en el portal, el gestor ve un solo menú: Inicio (el panel), sus secciones y los cursos', () => {
  const m = fn(vivo, 'menu');
  assert.match(m, /gestor\(\)\s*\?/, 'el menú del gestor es distinto al del docente');
  assert.match(m, /<a class="pv-inicio" href="#resumen"/); assert.match(m, /<span>Inicio<\/span>/);
  assert.match(m, /data-app="cursos"[^`]*Ver los cursos/);
  assert.match(m, /filter\(\(\[k\]\) => k !== 'resumen'\)/, '«Resumen» ya no sale aparte: es el Inicio');
  // en el celular, la primera pestaña del gestor es el panel, no la app
  assert.match(m, /gestor\(\) \? `<a href="#resumen"/);
  // el logo lleva al panel
  assert.match(vivo, /a\.matches\('\.pn-brand'\) \? \(esGestor\(\) \? irA\('resumen'\) : irApp\('home'\)\)/);
  // «Más»: sin el Inicio de la app para el gestor
  assert.match(fn(vivo, 'hojaMas'), /esGestor\(\) \? \[\['cursos', 'Ver los cursos'\], \['profile', 'Tú'\]\]/);
});

test('el panel abre con los servicios adquiridos por la institución', () => {
  const s = fn(gest, 'serviciosH');
  assert.match(s, /instServicios\(D\)/);
  for (const t of ['Servicios de tu institución', 'Cupos', 'Vigencia', 'Cursos contratados', 'Equipo']) assert.ok(s.includes(t), t);
  for (const h of ['#estudiantes', '#contrato', '#contenido', '#equipo']) assert.ok(s.includes(`'${h}'`), `la ficha lleva a ${h}`);
  assert.match(s, /<a class="gs-sv" href="\$\{ir\}"/, 'cada ficha es un enlace a su sección');
  assert.match(s, /po-aviso mal/, 'aviso cuando el contrato está por vencer');
  const p = fn(gest, 'vPanorama');
  assert.match(p, /\$\{gestor\(\) \? serviciosH\(\) : ''\}/);
  assert.ok(p.indexOf('serviciosH()') < p.indexOf('bi-kpis'), 'los servicios van antes de las cifras de seguimiento');
  assert.match(p, /gestor\(\) \? 'Panel de <span class="bi-grad">gestión<\/span>'/);
  assert.match(read('instituciones/portal/gestor.css'), /\.gs-serv \{/);
});

test('en la app el gestor ve un solo «Inicio»: el de la app se esconde de verdad y el del panel va de primero', () => {
  const fs = require('fs'), path = require('path'), raiz = path.join(__dirname, '..');
  const css = fs.readFileSync(path.join(raiz, 'css/acceso.css'), 'utf8'), js = fs.readFileSync(path.join(raiz, 'js/portal.js'), 'utf8');
  assert.match(css, /#tabbar \[data-tab\]\[hidden\] \{ display: none/, 'hidden vale para cualquier botón del menú, no solo para el del portal');
  assert.match(js, /classList\.toggle\('gestor-unico', !!unico\)/);
  assert.match(css, /body\.gestor-unico #tabbar \[data-tab="portal"\] \{ order: -1; \}/);
});

test('vigencia del contrato: «Hoy» va arriba de la barra y no pisa la fecha de inicio', () => {
  const css = require('fs').readFileSync(require('path').join(__dirname, '..', 'instituciones/portal/gestor.css'), 'utf8');
  assert.match(css, /\.gs-tl \.h \{ top: 0;/);
  assert.match(css, /\.gs-tl i::after \{/, 'el punto va en la barra, no en el rótulo');
  assert.match(css, /\.gs-tl span \{ position: absolute; top: 64px;/);
});
