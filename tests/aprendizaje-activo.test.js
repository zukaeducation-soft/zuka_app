// Aprendizaje activo, fases 0 y 1 (spec 2026-12-04-aprendizaje-activo): el error enseña (segundo intento antes de mostrar
// la solución, con un mensaje propio para el error típico) y se mide qué pasa en cada ejercicio. Piloto en cuatro lecciones.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, enRepo } = require('./load');

const lee = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const html = lee('index.html');
const cursos = enRepo(html).filter(f => /content|exercises|^js\/medida|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio|alg-practica|curso-/.test(f));
const explora = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...new Set([...cursos, ...explora])]);
const GAMES = get(ctx, 'GAMES'), COURSES = get(ctx, 'COURSES');
const errorTipico = get(ctx, 'errorTipico'), activoEn = get(ctx, 'activoEn'), sinReintento = get(ctx, 'sinReintento'), PILOTO = [...get(ctx, 'ACTIVO_PILOTO')];
const lecciones = COURSES.flatMap(c => c.units.flatMap(u => u.lessons)).filter(l => PILOTO.includes(l.id));

test('el piloto son cuatro lecciones, una por curso, y las demás siguen como estaban', () => {
  assert.equal(PILOTO.sort().join(), 'alg-0a,icf-ma-lineal-1,pu-cm-1,trig-41a');
  assert.equal(new Set(lecciones.map(l => l.id)).size, 4);
  assert.ok(activoEn('pu-cm-1') && !activoEn('pu-cm-2') && !activoEn(undefined));
  assert.ok(activoEn('alg-14'), 'las lecciones con el molde único entran solas (tests/molde.test.js)');
});

test('errorTipico: primero los errores del ejercicio, luego los del juego, luego su aviso; nunca lanza', () => {
  GAMES['__p'] = { errores: [{ si: s => s.x === 2, dice: 'del juego' }, { si: () => { throw new Error('x'); }, dice: 'roto' }], aviso: s => `aviso ${s.x}` };
  const ex = { type: 'play', game: '__p', params: {}, errores: [{ si: s => s.x === 1, dice: (s, p) => `del ejercicio ${s.x}` }] };
  assert.equal(errorTipico(ex, { x: 1 }), 'del ejercicio 1');
  assert.equal(errorTipico(ex, { x: 2 }), 'del juego');
  assert.equal(errorTipico(ex, { x: 3 }), 'aviso 3');
  assert.equal(errorTipico(ex, null), '');
  assert.equal(errorTipico({ type: 'mc' }, { x: 1 }), '');
  assert.equal(errorTipico({ type: 'play', game: 'no-existe' }, { x: 1 }), '');
  delete GAMES['__p'];
});

test('cada ejercicio del piloto explica al menos un error típico, sin decir la respuesta', () => {
  let n = 0;
  for (const l of lecciones) for (const e of l.ex) {
    const g = GAMES[e.game], donde = `${l.id} · ${e.game}`;
    assert.ok(g, donde);
    if (sinReintento(e)) continue;                      // los de tiros ya traen sus intentos dentro
    if (!g.xp && !g.errores) continue;                  // lienzo p5 por rondas: se ajusta y se vuelve a comprobar
    const ejemplos = [...(e.errores || []), ...(g.errores || [])].filter(x => x.ej);
    const malos = ejemplos.length ? ejemplos.map(x => x.ej(e.params)) : [g.ini(e.params)];
    ejemplos.forEach((x, i) => assert.ok(x.si(malos[i], e.params), `${donde}: el ejemplo ${i} no cae en su error`));
    for (const s of malos) {
      const r = g.grade(s, e.params), dice = errorTipico(e, s);
      assert.equal(r.ok, false, `${donde}: el ejemplo de error está bien resuelto`);
      assert.ok(typeof dice === 'string' && dice.length >= 12, `${donde}: sin mensaje para ${JSON.stringify(s)}`);
      assert.ok(!dice.includes(r.solution), `${donde}: el mensaje trae la respuesta`);
      n++;
    }
  }
  assert.ok(n >= 24, `solo ${n} errores comprobados`);
});

test('los juegos con escena del piloto ensayan la respuesta antes de mostrar la buena', () => {
  for (const l of lecciones) for (const e of l.ex) {
    const g = GAMES[e.game];
    if (g.xp && !sinReintento(e)) assert.equal(g.ensaya, true, `${l.id} · ${e.game}`);
  }
  const kit = lee('js/games/explora-kit.js');
  assert.match(kit, /ensaya\(\)/); assert.match(kit, /sigue\(\)/);
  // Ningún cierre con «prueba» llega a la solución: después del aviso se detiene.
  for (const f of ['figura-kit', 'tacto-kit', 'logica-kit', 'explora-kit']) assert.match(lee(`js/games/${f}.js`), /if \(prueba\) return/, f);
});

test('los de tiros no se reintentan con el mismo estado: se empiezan de nuevo', () => {
  assert.ok(sinReintento({ type: 'play', game: 'cj-tiro-cardinal' }));
  assert.ok(sinReintento({ type: 'play', game: 'lanza-ficha' }));
  assert.ok(!sinReintento({ type: 'play', game: 'recta-muda' }));
  assert.ok(!sinReintento({ type: 'mc' }));
});

test('la lección: primer fallo sin solución ni vida perdida, y el acierto dice por qué funciona', () => {
  const app = lee('js/app.js');
  assert.match(app, /activoEn\(l\.id\)/);
  for (const t of ['Todavía no', 'Intentar otra vez', 'Empezar de nuevo', 'Por qué funciona']) assert.ok(app.includes(t), t);
  const casi = app.slice(app.indexOf('function casi('), app.indexOf('function finish('));
  assert.ok(casi.length > 200 && !/loseHeart|r\.solution/.test(casi.slice(0, casi.indexOf('function check('))), 'el primer fallo no quita vida ni muestra la solución');
  assert.ok(lee('css/styles.css').includes('.feedback.casi'));
  assert.ok(!lee('js/exam.js').includes('casi('), 'las evaluaciones no cambian');
});

// ── Fase 0: medir ────────────────────────────────────────────────────────────────────────────────────────────────────
const medidaSuma = get(ctx, 'medidaSuma'), medidaFilas = get(ctx, 'medidaFilas'), medidaFicha = get(ctx, 'medidaFicha');

test('medida: una ficha por ejercicio visto, sin nada del estudiante', () => {
  assert.equal(JSON.stringify(medidaFicha('pu-cm-1', 'recta-muda', { fallos: 0, ok: true })), JSON.stringify({ l: 'pu-cm-1', j: 'recta-muda', r: 'primera', pista: 0 }));
  assert.equal(medidaFicha('pu-cm-1', 'recta-muda', { fallos: 1, ok: true, pista: true }).r, 'segunda');
  assert.equal(medidaFicha('pu-cm-1', 'recta-muda', { fallos: 2, ok: false }).r, 'fallado');
  assert.equal(medidaFicha('pu-cm-1', 'recta-muda', { dejo: true, fallos: 1 }).r, 'dejado');
  assert.equal(medidaFicha('', 'x', { ok: true }), null);
  assert.equal(medidaFicha('pu-cm-1', 'Juego raro!', { ok: true }), null);
});

test('medida: las fichas se suman por lección y juego, y salen como filas con sus cuentas', () => {
  let t = {};
  const f = (r, pista = 0) => ({ l: 'a-1', j: 'g', r, pista });
  for (const x of [f('primera'), f('primera'), f('segunda', 1), f('fallado'), f('dejado')]) t = medidaSuma(t, x);
  t = medidaSuma(t, { l: 'a-1', j: 'h', r: 'primera', pista: 0 });
  t = medidaSuma(t, null);
  const filas = medidaFilas(t);
  assert.equal(filas.length, 2);
  assert.equal(JSON.stringify(filas.find(x => x.juego === 'g')), JSON.stringify({ leccion: 'a-1', juego: 'g', vistos: 5, primera: 2, segunda: 1, fallados: 1, pistas: 1, dejados: 1 }));
  assert.equal(filas.reduce((n, x) => n + x.vistos, 0), 6);
});

test('medida: la base la suma por día con una función que valida, y solo la lee el administrador', () => {
  const m = fs.readdirSync(path.join(ROOT, 'supabase/migrations')).find(f => /medida_ejercicios/.test(f));
  assert.ok(m, 'falta la migración');
  const sql = lee(`supabase/migrations/${m}`);
  assert.match(sql, /create table public\.medida_ejercicios/);
  assert.match(sql, /enable row level security/);
  assert.match(sql, /es_admin\(\)/);
  assert.match(sql, /create function public\.medida_guardar\(p jsonb\)/);
  assert.match(sql, /on conflict \(dia, leccion, juego\) do update/);
  assert.ok(!/usuario|auth\.uid\(\)\s*,/.test(sql.replace(/auth\.uid\(\) is null/g, '')), 'no guarda de quién es cada fila');
  assert.match(lee('js/medida.js'), /localhost/);
});

test('medida: el panel tiene la pantalla «Aprendizaje» y la app lleva el archivo', () => {
  assert.match(lee('admin/index.html'), /href="#aprendizaje"/);
  assert.match(lee('admin/panel.js'), /aprendizaje: vAprendizaje/);
  assert.ok(html.includes('src="js/medida.js"'));
  const app = lee('js/app.js');
  assert.match(app, /medidaAnota\(/);
});
