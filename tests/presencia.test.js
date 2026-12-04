// Presencia (spec 2026-12-04-presencia-en-linea): el administrador ve quién usa la app ahora mismo, como en Teams:
// en línea, en pausa o no conectado. La app manda un latido; el panel lo lee y decide el estado con la hora del servidor.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, shell } = require('./load');

const lee = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ctx = loadScripts(['js/presencia.js']);
const latido = get(ctx, 'presenciaLatido'), estado = get(ctx, 'presenciaEstado'), cuenta = get(ctx, 'presenciaCuenta'),
  toca = get(ctx, 'presenciaToca'), dondeTexto = get(ctx, 'presenciaDondeTexto'), limpia = get(ctx, 'presenciaDondeLimpia');
const T = Date.parse('2026-12-04T15:00:00Z'), hace = s => new Date(T - s * 1000).toISOString();

test('latido: activo solo con la app a la vista y alguien presente; si no, pausa', () => {
  assert.equal(latido({ visible: true, presente: true }), 'activo');
  assert.equal(latido({ visible: true, presente: false }), 'pausa');
  assert.equal(latido({ visible: false, presente: true }), 'pausa');
});

test('estado: en línea con un latido activo fresco, pausa si es de pausa o se enfrió, fuera si es viejo o no hay', () => {
  assert.equal(estado({ estado: 'activo', visto: hace(20) }, T), 'linea');
  assert.equal(estado({ estado: 'activo', visto: hace(100) }, T), 'linea');
  assert.equal(estado({ estado: 'activo', visto: hace(101) }, T), 'pausa');
  assert.equal(estado({ estado: 'pausa', visto: hace(5) }, T), 'pausa');
  assert.equal(estado({ estado: 'pausa', visto: hace(180) }, T), 'pausa');
  assert.equal(estado({ estado: 'pausa', visto: hace(181) }, T), 'fuera');
  assert.equal(estado({ estado: 'activo', visto: hace(3600) }, T), 'fuera');
  assert.equal(estado({ estado: 'fuera', visto: hace(2) }, T), 'fuera', 'cerró sesión: sale de una vez');
  assert.equal(estado({ estado: 'activo', visto: null }, T), 'fuera');
  assert.equal(estado(null, T), 'fuera');
  assert.equal(estado({ estado: 'activo', visto: 'no es fecha' }, T), 'fuera');
  assert.equal(estado({ estado: 'activo', visto: new Date(T + 30000).toISOString() }, T), 'linea', 'un reloj algo adelantado no lo saca');
});

test('cuenta: cuántos hay en cada estado', () => {
  const c = cuenta([{ estado: 'activo', visto: hace(3) }, { estado: 'activo', visto: hace(8) }, { estado: 'pausa', visto: hace(30) }, { visto: null }, {}], T);
  assert.equal(JSON.stringify(c), JSON.stringify({ linea: 2, pausa: 1, fuera: 2 }));
});

test('toca latir: al cambiar de estado o de lugar, o cada 45 s; nunca más seguido que cada 5 s', () => {
  const u = { estado: 'activo', donde: 'home', t: T };
  assert.equal(toca(null, { estado: 'activo', donde: 'home' }, T), true);
  assert.equal(toca(u, { estado: 'activo', donde: 'home' }, T + 20000), false);
  assert.equal(toca(u, { estado: 'activo', donde: 'home' }, T + 45000), true);
  assert.equal(toca(u, { estado: 'pausa', donde: 'home' }, T + 1000), true, 'el cambio de estado sale ya');
  assert.equal(toca(u, { estado: 'activo', donde: 'leccion:pu-cm-1' }, T + 2000), false, 'cambiar de pantalla muy seguido no inunda');
  assert.equal(toca(u, { estado: 'activo', donde: 'leccion:pu-cm-1' }, T + 6000), true);
});

test('dónde está: texto para el panel, con el título de la lección si se conoce', () => {
  const titulo = id => ({ 'pu-cm-1': 'Enteros' })[id];
  assert.equal(dondeTexto('leccion:pu-cm-1', titulo), 'En la lección «Enteros»');
  assert.equal(dondeTexto('leccion:otra-9', titulo), 'En una lección');
  assert.equal(dondeTexto('home'), 'En el inicio');
  assert.equal(dondeTexto('gym'), 'En el gimnasio');
  assert.equal(dondeTexto(''), '');
  assert.equal(dondeTexto('algo-raro'), '');
  assert.equal(limpia('leccion:pu-cm-1'), 'leccion:pu-cm-1');
  assert.equal(limpia('Lección <b>'), '');
  assert.equal(limpia('x'.repeat(90)), '');
});

test('la app carga presencia.js después de cuenta.js y avisa al cerrar sesión', () => {
  const html = lee('index.html'), a = html.indexOf('"js/cuenta.js"'), b = html.indexOf('"js/presencia.js"');
  assert.ok(a > 0 && b > a);
  assert.ok(shell().includes("'js/presencia.js'"));
  const src = lee('js/presencia.js');
  assert.match(src, /rpc\('presencia_marca'/);
  assert.match(src, /localhost/, 'en el computador de desarrollo no manda nada');
  assert.match(lee('js/cuenta.js'), /presenciaFuera\(\)/);
  assert.ok(!/^\s*['"]use strict['"]/.test(src));
});

test('migración: tabla con RLS, se escribe solo por la función y la lista es solo del administrador', () => {
  const f = fs.readdirSync(path.join(ROOT, 'supabase/migrations')).find(x => /presencia/.test(x));
  assert.ok(f, 'falta la migración');
  const sql = lee(`supabase/migrations/${f}`);
  assert.match(sql, /create table public\.presencia/);
  assert.match(sql, /alter table public\.presencia enable row level security/);
  assert.match(sql, /revoke all on public\.presencia from anon, authenticated/);
  assert.match(sql, /create function privado\.presencia_marca\(p_estado text, p_donde text/);
  assert.match(sql, /create function privado\.admin_presencia\(\)[\s\S]*?es_admin\(\)[\s\S]*?42501/);
  assert.match(sql, /'ahora', now\(\)/, 'el panel usa la hora del servidor');
  assert.ok(!/to anon/.test(sql.replace(/from public, anon, authenticated/g, '')), 'nada para quien no ha entrado');
  // Los umbrales de la base y los de la app son los mismos.
  const src = lee('js/presencia.js');
  assert.match(src, /PRES_LINEA = 100000/); assert.match(src, /PRES_PAUSA = 180000/);
});

test('panel: «En línea» en el menú, con su vista, sus tres estados con texto y refresco solo', () => {
  const html = lee('admin/index.html'), js = lee('admin/panel.js'), css = lee('admin/panel.css');
  assert.match(html, /href="#enlinea"/);
  assert.match(html, /\.\.\/js\/presencia\.js/);
  assert.match(js, /enlinea: vEnLinea/);
  assert.match(js, /rpc\('admin_presencia'\)/);
  for (const t of ['En línea', 'En pausa', 'No conectado']) assert.ok(js.includes(t), t);
  assert.match(js, /clearInterval\(lineaT\)/, 'al salir de la vista deja de consultar');
  for (const c of ['.ln-punto', '.ln-punto.linea', '.ln-punto.pausa', '.ln-punto.fuera']) assert.ok(css.includes(c), c);
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(css.slice(css.indexOf('/* ── en línea'))), 'los colores salen de las variables del panel');
});

test('panel: la lista de estudiantes lleva el punto de estado sobre las iniciales, con su texto para lectores de pantalla', () => {
  const js = lee('admin/panel.js'), v = js.slice(js.indexOf('function vEstudiantes()'), js.indexOf('async function cargaLecciones()'));
  assert.match(v, /lineaLee\(\)\.catch\(/, 'si la presencia falla, la lista sale igual');
  assert.match(v, /lineaPunto\(/);
  const p = js.slice(js.indexOf('const lineaPunto'), js.indexOf('const lineaPunto') + 400);
  assert.match(p, /ln-av/); assert.match(p, /ln-punto \$\{/); assert.match(p, /pn-oculto/);
});
