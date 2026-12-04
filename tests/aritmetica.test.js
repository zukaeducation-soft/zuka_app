// Curso de Aritmética separado de Álgebra (spec 2026-12-01-curso-aritmetica): cuatro mundos se mudan enteros, sin cambiar
// ids; Álgebra incluye Aritmética, así que nadie pierde lo que ya tenía.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const html = require('./load').htmlRepo();
const lista = require('./load').enRepo(html);
// Como la app: los cursos, quien los modifica después y, al final, el reparto.
const files = lista.filter(f => /content|games\/|courses\/|data\.js|worlds|guia|alg-practica|curso-aritmetica/.test(f));
const ctx = loadScripts(['js/art.js', ...files, 'js/acceso.js', 'js/estado.js']);
const COURSES = get(ctx, 'COURSES');
const A = COURSES.find(c => c.id === 'aritmetica'), L = COURSES.find(c => c.id === 'algebra');
const plan = c => Array.from(c.units, u => `${u.world}: ${u.lessons.map(l => l.id).join(' ')}`);
const ids = c => Array.from(c.units).flatMap(u => Array.from(u.lessons, l => l.id));
const J = x => JSON.parse(JSON.stringify(x));
// Los mundos propios (spec 2026-12-01-aritmetica-mundos) tienen su prueba; aquí se mira lo que se mudó desde Álgebra.
const MUDADOS = () => ({ units: A.units.filter(u => !/^ari-/.test(u.world)) });

const ARIT = [
  'conjuntos: alg-0a alg-0b alg-0c',
  'numeros: alg-11 alg-11b alg-11c alg-12b alg-12c alg-12d',
  'razones: alg-12 alg-12e alg-12f alg-13 alg-13c alg-13d',
  'potencias: alg-21a alg-21b alg-22a alg-22b',
];
const ALG = [
  'progresiones: alg-14 alg-14b alg-14c alg-14d alg-15',
  'polinomios: alg-23a alg-3 alg-24c alg-24b',
  'cuadraticas: alg-23c alg-1 alg-4a alg-4',
  'grado-superior: alg-23b alg-92 alg-93',
  'racionales: alg-25a alg-25b alg-101 alg-102',
  'exp-log: alg-71 alg-13b alg-72 alg-73',
];

test('Aritmética va antes de Álgebra y cada uno tiene sus mundos', () => {
  assert.ok(A, 'no está el curso');
  assert.equal(A.name, 'Aritmética');
  assert.equal(COURSES.indexOf(A) + 1, COURSES.indexOf(L));
  assert.deepEqual([...plan(MUDADOS())], ARIT);
  assert.deepEqual([...plan(L)], ALG);
  assert.equal(COURSES.filter(c => c.id === 'aritmetica').length, 1);
});

test('no se pierde ninguna lección, ninguna se repite y cada mundo conserva su evaluación', () => {
  assert.equal(ids(MUDADOS()).length, 19);
  assert.equal(ids(A).length, 19 + 32);
  assert.equal(ids(L).length, 24);
  const todas = Array.from(COURSES).flatMap(ids);
  assert.equal(new Set(todas).size, todas.length);
  for (const u of [...A.units, ...L.units]) {
    assert.ok(u.exam && u.exam.items.length >= 6, `${u.world}: sin evaluación`);
    for (const l of u.lessons) assert.ok(l.ex.length >= 7, `${l.id}: sin ejercicios`);
  }
});

test('el reparto va después del último archivo que modifica Álgebra y antes del gimnasio', () => {
  const i = f => lista.indexOf(f);
  assert.ok(i('js/curso-aritmetica.js') > i('js/alg-practica-3.js'));
  for (const f of ['js/data.js', 'js/courses/algebra-revision.js', 'js/courses/sin-escribir.js']) assert.ok(i('js/curso-aritmetica.js') > i(f), f);
  assert.ok(i('js/curso-aritmetica.js') < i('js/gimnasio.js'));
  assert.ok(require('./load').shell().includes("'js/curso-aritmetica.js'"), 'falta empaquetar');
});

test('tiene color propio, figura, paleta de juegos y sale en los filtros y en la portada', () => {
  const colores = Array.from(COURSES, c => c.color);
  assert.equal(new Set(colores).size, colores.length);
  const ART = get(ctx, 'COURSE_ART'), PAL = get(ctx, 'ART_PAL');
  assert.match(ART.aritmetica || '', /^<svg viewBox="0 0 64 64"/);
  assert.notEqual(ART.aritmetica, ART.algebra);
  for (const col of ART.aritmetica.match(/#[0-9a-fA-F]{6}/g)) assert.ok(Object.values(PAL.aritmetica).includes(col), col);
  assert.ok(get(ctx, 'COURSE_PALETTES').aritmetica);
  assert.match(read('js/inicio.js'), /'carrera', 'Para la carrera', \['aritmetica', 'algebra'/);
  const pz = read('js/presentacion.js');
  for (const n of ['PZ_FUND', 'PZ_ORDEN']) assert.match(pz, new RegExp(`const ${n} = \\[[^\\]]*'aritmetica'`), n);
  assert.match(pz, /aritmetica: 'Aritmética'/);
});

test('el catálogo: las lecciones mudadas cambian de curso y la prueba abre el primer mundo de cada uno', () => {
  const rows = J(get(ctx, 'catalogo(COURSES, [], () => null)'));
  const de = c => rows.filter(r => r.curso === c);
  assert.equal(de('aritmetica').filter(r => r.tipo === 'leccion').length, 19 + 32);
  assert.equal(de('algebra').filter(r => r.tipo === 'leccion').length, 24);
  const prueba = c => de(c).filter(r => r.prueba && r.tipo === 'leccion').map(r => r.id).join(' ');
  assert.equal(prueba('aritmetica'), 'alg-0a alg-0b alg-0c');
  assert.equal(prueba('algebra'), 'alg-14 alg-14b alg-14c alg-14d alg-15');
  assert.ok(read('tools/sync-lecciones.js').includes('curso-aritmetica'), 'la tabla de la base no vería el curso');
});

// ---------- Álgebra incluye Aritmética ----------
const con = get(ctx, 'conIncluidos'), motivo = get(ctx, 'motivoBloqueo');
const NOW = Date.parse('2026-12-01T12:00:00Z'), FUT = '2027-03-01T00:00:00Z', MAS = '2027-09-01T00:00:00Z', PAS = '2026-10-01T00:00:00Z';
const fila = a => a.find(x => x.curso === 'aritmetica');
const rec = { curso: 'aritmetica', prueba: false, tipo: 'leccion' }, uno = { curso: 'aritmetica', prueba: true, tipo: 'leccion' };
const abre = (accesos, r = rec) => motivo({ perfil: { rol: 'estudiante' }, accesos: con(accesos, NOW) }, r, NOW);

test('quien tiene Álgebra (pago, prueba o vencido) tiene lo mismo en Aritmética', () => {
  assert.equal(abre([{ curso: 'algebra', tipo: 'pago', hasta: FUT }]), null);
  assert.equal(abre([{ curso: 'algebra', tipo: 'prueba', hasta: FUT }]), 'prueba');
  assert.equal(abre([{ curso: 'algebra', tipo: 'prueba', hasta: FUT }], uno), null);
  assert.equal(abre([{ curso: 'algebra', tipo: 'pago', hasta: PAS }]), 'vencido');
  assert.equal(abre([{ curso: 'algebra', tipo: 'pago', hasta: PAS }], uno), null);
  const x = fila(con([{ curso: 'algebra', tipo: 'pago', hasta: FUT, institucion: 'Colegio' }], NOW));
  assert.equal(x.incluido, 'algebra'); assert.equal(x.institucion, 'Colegio'); assert.equal(x.hasta, FUT);
});

test('sin Álgebra no se regala nada, y de dos accesos gana el mejor', () => {
  assert.equal(abre([{ curso: 'trig', tipo: 'pago', hasta: FUT }]), 'ninguno');
  assert.equal(J(con([], NOW)).length, 0);
  assert.equal(J(con(null, NOW)).length, 0);
  assert.equal(abre([{ curso: 'aritmetica', tipo: 'prueba', hasta: FUT }, { curso: 'algebra', tipo: 'pago', hasta: FUT }]), null);
  const propio = con([{ curso: 'aritmetica', tipo: 'pago', hasta: MAS }, { curso: 'algebra', tipo: 'pago', hasta: FUT }], NOW);
  assert.equal(fila(propio).hasta, MAS); assert.equal(fila(propio).incluido, undefined);
  const mayor = con([{ curso: 'aritmetica', tipo: 'pago', hasta: FUT }, { curso: 'algebra', tipo: 'pago', hasta: MAS }], NOW);
  assert.equal(fila(mayor).hasta, MAS);
  // Aritmética sola no abre Álgebra.
  assert.equal(J(con([{ curso: 'aritmetica', tipo: 'pago', hasta: FUT }], NOW)).map(a => a.curso).join(), 'aritmetica');
});

test('repetirlo no cambia nada, y al quitarse Álgebra se va lo que venía con ella', () => {
  const a = con([{ curso: 'algebra', tipo: 'pago', hasta: FUT }], NOW);
  assert.deepEqual(J(con(a, NOW)), J(a));
  assert.equal(J(con(a.filter(x => x.curso !== 'algebra'), NOW)).length, 0);
});

test('se compra donde está el precio: sin producto propio, Álgebra', () => {
  const compra = get(ctx, 'cursoQueSeCompra');
  assert.equal(compra('aritmetica', null), 'algebra');
  assert.equal(compra('aritmetica', [{ curso: 'algebra', activo: true }, { curso: 'aritmetica', activo: false }]), 'algebra');
  assert.equal(compra('aritmetica', [{ curso: 'aritmetica', activo: true }]), 'aritmetica');
  assert.equal(compra('trig', []), 'trig');
  assert.equal(get(ctx, 'cursosIncluidosEn')('algebra').join(), 'aritmetica');
  assert.equal(get(ctx, 'cursosIncluidosEn')('trig').join(), '');
});

test('sin fila propia en la base, Aritmética se publica como Álgebra', () => {
  const pub = get(ctx, 'cursoPublicado');
  assert.equal(pub({ algebra: true }, 'aritmetica'), true);
  assert.equal(pub({ algebra: false }, 'aritmetica'), false);
  assert.equal(pub({ algebra: true, aritmetica: false }, 'aritmetica'), false);
  assert.equal(pub({ algebra: true }, 'calc'), false);
});

test('la cuenta, la tienda y las instituciones usan la inclusión', () => {
  const c = read('js/cuenta.js'), t = read('js/tienda.js');
  assert.match(c, /Cuenta\.accesos = conIncluidos\(instJunta\(/);
  assert.match(c, /Cuenta\.accesos = conIncluidos\(S\.cuenta\.accesos/);
  assert.match(c, /CURSOS_LISTOS = \['aritmetica', 'algebra', 'trig'\]/);
  assert.ok(c.includes('cursoPublicado(Cuenta.cursos'));
  assert.ok(c.includes('cursoQueSeCompra('));
  assert.ok(c.includes('Incluido con '));
  assert.ok(t.includes('tiendaCursos()'));
  assert.ok(t.includes('cursosIncluidosEn('));
});

test('quien iba por una lección mudada sigue en Aritmética, una sola vez', () => {
  const partido = get(ctx, 'cursoPartido'), arit = ids(A);
  const s = { course: 'algebra', lastLesson: 'alg-12', misCursos: ['algebra'] };
  assert.equal(partido(s, arit), true);
  assert.equal(s.course, 'aritmetica'); assert.equal(s.misCursos.join(), 'algebra,aritmetica');
  s.course = 'algebra';   // vuelve a Álgebra a propósito: no se le mueve más
  assert.equal(partido(s, arit), false); assert.equal(s.course, 'algebra');
  for (const o of [{ course: 'algebra', lastLesson: 'alg-14' }, { course: 'trig', lastLesson: 'alg-12' }, { course: 'algebra' }]) {
    assert.equal(partido(o, arit), false); assert.notEqual(o.course, 'aritmetica');
  }
  assert.ok(read('js/app.js').includes('if (cursoMudado()) save();'));
  assert.equal((read('js/estado.js').match(/cursoMudado\(\)/g) || []).length >= 3, true, 'también al bajar el avance de la nube');
});

test('los paquetes: Aritmética y Álgebra comparten los datos', () => {
  const E = require('../tools/empaquetar'), p = E.plan();
  assert.equal(p.cursoDatos.aritmetica, 'algebra');
  assert.equal(p.cursoDatos.algebra, 'algebra');
  assert.equal(E.grupoDeDato('js/curso-aritmetica.js'), 'algebra');
  const lista2 = JSON.parse(read('js/paquetes/lista.js').match(/ZUKA_PAQUETES = (\{.*\});/)[1]);
  assert.ok(lista2.datos.aritmetica);
  assert.equal(lista2.datos.aritmetica, lista2.datos.algebra);
});

test('la migración de la base: curso, lecciones, primer mundo, permisos e instituciones', () => {
  const sql = read('supabase/migrations/20261201000001_curso_aritmetica.sql');
  const bloque = n => (sql.match(new RegExp(`-- ${n}\\n([\\s\\S]*?)-- fin ${n}`)) || [])[1] || '';
  const de = t => [...t.matchAll(/'((?:alg|exam-alg|resumen|jefe-alg)-[\w-]+)'/g)].map(m => m[1]).sort().join(' ');
  const rows = J(get(ctx, 'catalogo(COURSES, [], u => u.world)'));
  assert.equal(de(bloque('mudadas')), rows.filter(r => r.curso === 'aritmetica' && !/ari-/.test(r.id)).map(r => r.id).sort().join(' '));
  const nuevas = [...bloque('nuevas').matchAll(/'((?:exam-)?ari-[\w-]+)'/g)].map(m => m[1])
  nuevas.push(...[...read('supabase/migrations/20261203000001_aritmetica_problemas.sql').matchAll(/'((?:exam-)?ari-[\w-]+)'/g)].map(m => m[1]));   // el mundo de problemas llegó después (revisión del 2026-12-03)
  for (const r of rows.filter(r => /ari-/.test(r.id) && r.tipo !== 'resumen')) assert.ok(nuevas.includes(r.id), `${r.id} sin fila en la migración`);
  assert.equal(de(bloque('primer mundo')), rows.filter(r => r.curso === 'algebra' && r.prueba).map(r => r.id).sort().join(' '));
  assert.match(sql, /insert into public\.cursos/);
  assert.match(sql, /create or replace function privado\.puede/);
  assert.match(sql, /on public\.instituciones/);
  assert.match(sql, /on public\.inst_estudiantes/);
});

// ---------- revisión independiente ----------
test('quien compró Álgebra separa asesorías de Aritmética: la solicitud sale con el curso que pagó', () => {
  assert.ok(read('js/tutorias.js').includes('curso: accesoCursoFila(req.course)?.incluido || req.course'));
});

test('quien ya terminó Aritmética no se devuelve a ella', () => {
  const partido = get(ctx, 'cursoPartido'), arit = ids(A);
  const s = { course: 'algebra', lastLesson: 'alg-22b', misCursos: ['algebra'], done: Object.fromEntries(arit.map(id => [id, { score: 1 }])) };
  assert.equal(partido(s, arit), false); assert.equal(s.course, 'algebra');
  delete s.done['alg-21a'];
  assert.equal(partido(s, arit), true); assert.equal(s.course, 'aritmetica');
});

test('el SQL de las lecciones no se puede correr antes de la migración', () => {
  const sql = require('child_process').execFileSync(process.execPath, [path.join(ROOT, 'tools/sync-lecciones.js')], { encoding: 'utf8', maxBuffer: 1e7 });
  const guarda = sql.indexOf("raise exception 'Primero aplica"), filas = sql.indexOf('insert into public.lecciones');
  assert.ok(guarda >= 0 && guarda < filas, 'sin aviso antes de cambiar las filas');
});

test('lo que viene incluido no sale «por cotizar» a las instituciones', () => {
  const c = loadScripts(['js/acceso.js', 'js/instituciones.js']), precio = get(c, 'instPrecio');
  const p = [{ curso: 'algebra', meses: 6, precio: 99000, activo: true }];
  const r = J(precio({ n: 10, meses: 6, cursos: ['aritmetica', 'algebra'] }, p));
  assert.equal(r.total, 990000); assert.deepEqual(r.sinPrecio, []);
  assert.deepEqual(J(precio({ n: 10, meses: 6, cursos: ['aritmetica'] }, p)).sinPrecio, ['aritmetica'], 'sola sí se cotiza');
  const con = J(precio({ n: 10, meses: 6, cursos: ['aritmetica', 'algebra'] }, [...p, { curso: 'aritmetica', meses: 6, precio: 1000, activo: true }]));
  assert.equal(con.total, 1000000, 'con precio propio, se cobra');
  assert.match(read('supabase/migrations/20261201000001_curso_aritmetica.sql'), /create or replace function privado\.inst_estimado/);
  assert.doesNotMatch(read('instituciones/publico.js'), /de Álgebra para 11A/);
});
