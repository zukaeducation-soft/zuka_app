// Códigos del panel separados por institución y por clientes (spec 2026-11-30-codigos-separados; admin/codigos.js).
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { loadScripts, get } = require('./load');
const ctx = loadScripts(['admin/codigos.js']);
const F = n => get(ctx, n);
const plano = x => JSON.parse(JSON.stringify(x));
const k = (codigo, creado, extra = {}) => ({ codigo, creado_en: creado, concede: [], accesos: [], usado_por: null, nombre: '', celular: '', nota: '', bloqueado: false, ...extra });
const paga = curso => ({ curso, tipo: 'pago', dias: 180 });
const KS = [
  k('GESTOR', '2026-10-01T10:00:00Z'), k('DOCEN1', '2026-10-02T10:00:00Z'), k('ESTUD1', '2026-10-03T10:00:00Z'), k('ESTUD2', '2026-10-09T10:00:00Z', { usado_por: 'u2', accesos: [{ curso: 'preuda', tipo: 'pago', hasta: '2027-01-01T00:00:00Z' }] }),
  k('CLIVIE', '2026-09-01T10:00:00Z', { concede: [paga('preuda')], usado_por: 'a' }), k('CLINUE', '2026-11-20T10:00:00Z', { concede: [paga('preicfes')], nombre: 'Ana' }),
  k('CLIPAG', '2026-08-01T10:00:00Z', { usado_por: 'b' }), k('PRUEBA', '2026-11-25T10:00:00Z', { concede: [{ curso: 'preuda', tipo: 'prueba', dias: 7 }] }),
];
const INSTS = [{ id: 'i1', nombre: 'Colegio Uno', ciudad: 'Medellín', gestores: [{ nombre: 'Gloria', papel: 'gestor', codigo: 'GESTOR' }, { nombre: 'Diego', papel: 'docente', codigo: 'DOCEN1' }],
  estudiantes: [{ nombre: 'Sara', grupo: '11A', codigo: 'ESTUD1' }, { nombre: 'Tomás', grupo: '10B', codigo: 'ESTUD2' }, { nombre: 'Sin código', grupo: '', codigo: null }] }];
const PAGOS = [{ usuario: 'b', codigo: null, curso: 'algebra', creado_en: '2026-11-28T15:00:00Z', valor: 1 }, { usuario: 'a', codigo: 'CLIVIE', curso: 'preuda', creado_en: '2026-09-02T10:00:00Z', valor: 1 }];

test('cada código cae en un solo lugar: su institución (gestor, docentes, estudiantes), clientes u otros', () => {
  const r = plano(F('codSeparar')(KS, INSTS, PAGOS));
  const i = r.inst[0], c = xs => xs.map(x => x.k.codigo);
  assert.deepEqual([i.nombre, c(i.gestor), c(i.docente), c(i.estudiante)], ['Colegio Uno', ['GESTOR'], ['DOCEN1'], ['ESTUD2', 'ESTUD1']], 'el más reciente primero');
  assert.equal(i.estudiante[0].persona, 'Tomás'); assert.equal(i.estudiante[0].grupo, '10B');
  assert.deepEqual(c(r.clientes), ['CLIPAG', 'CLINUE', 'CLIVIE'], 'por fecha de compra, la más reciente primero');
  assert.deepEqual(c(r.otros), ['PRUEBA']);
  assert.deepEqual(r.clientes[0].cursos, ['algebra']);
  const todos = [...i.gestor, ...i.docente, ...i.estudiante, ...r.clientes, ...r.otros].map(x => x.k.codigo);
  assert.equal(todos.length, KS.length); assert.equal(new Set(todos).size, KS.length);
});
test('los clientes se filtran por curso y por fecha de compra, siempre del más reciente al más viejo', () => {
  const { clientes } = F('codSeparar')(KS, INSTS, PAGOS), f = F('codClientes'), c = o => plano(f(clientes, o)).map(x => x.k.codigo);
  assert.deepEqual(c({}), ['CLIPAG', 'CLINUE', 'CLIVIE']);
  assert.deepEqual(c({ curso: 'preuda' }), ['CLIVIE']);
  assert.deepEqual(c({ desde: '2026-11-01' }), ['CLIPAG', 'CLINUE']);
  assert.deepEqual(c({ hasta: '2026-11-20' }), ['CLINUE', 'CLIVIE']);
  assert.deepEqual(c({ desde: '2026-11-28', hasta: '2026-11-28' }), ['CLIPAG'], 'el día se mira en hora de Colombia');
  // quien compró dos cursos en días distintos: al elegir un curso manda la fecha de ESE curso
  const dos = F('codSeparar')([k('DOS', '2026-01-01T00:00:00Z', { usado_por: 'z' }), k('UNO', '2026-01-01T00:00:00Z', { usado_por: 'y' })], [],
    [{ usuario: 'z', curso: 'preuda', creado_en: '2026-03-01T12:00:00Z' }, { usuario: 'z', curso: 'preicfes', creado_en: '2026-11-01T12:00:00Z' }, { usuario: 'y', curso: 'preuda', creado_en: '2026-05-01T12:00:00Z' }]).clientes;
  assert.deepEqual(plano(f(dos, {})).map(x => x.k.codigo), ['DOS', 'UNO']);
  assert.deepEqual(plano(f(dos, { curso: 'preuda' })).map(x => [x.k.codigo, x.fecha.slice(0, 10)]), [['UNO', '2026-05-01'], ['DOS', '2026-03-01']]);
});
test('los atajos de fecha cuentan desde hoy', () => {
  const r = (a, hoy) => plano(F('codRango')(a, hoy));
  assert.deepEqual(r('7', '2026-11-30'), { desde: '2026-11-24', hasta: '2026-11-30' });
  assert.deepEqual(r('30', '2026-11-30'), { desde: '2026-11-01', hasta: '2026-11-30' });
  assert.deepEqual(r('mes', '2026-11-05'), { desde: '2026-11-01', hasta: '2026-11-05' });
  assert.deepEqual(r('todo', '2026-11-30'), { desde: '', hasta: '' });
});
test('la pantalla trae las tres pestañas, los filtros de clientes y va registrada antes del panel', () => {
  const leer = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), p = leer('admin/panel.js'), v = p.slice(p.indexOf('function vCodigos'), p.indexOf('function dlgMas')), h = leer('admin/index.html');
  for (const t of ["'Instituciones'", "'Clientes'", "'Otros'", 'name="curso"', 'name="desde"', 'name="hasta"', 'codSeparar(', 'codClientes(', "'Gestor'", "'Docentes'", "'Estudiantes'", "p_accion: 'panel'", "admin('pagos')"]) assert.ok(v.includes(t) || p.includes(t), t);
  assert.ok(h.indexOf('codigos.js') > 0 && h.indexOf('codigos.js') < h.indexOf('panel.js'));
});

// ---- revisión independiente ----
test('una compra no se repite en dos códigos de la misma persona', () => {
  const r = plano(F('codSeparar')([k('VIEJO', '2026-01-01T00:00:00Z', { usado_por: 'a', usado_en: '2026-01-02T00:00:00Z' }), k('NUEVO', '2026-06-01T00:00:00Z', { usado_por: 'a', usado_en: '2026-06-02T00:00:00Z', concede: [paga('preicfes')] })], [],
    [{ usuario: 'a', codigo: null, curso: 'preuda', creado_en: '2026-07-01T00:00:00Z' }, { usuario: 'a', codigo: 'NUEVO', curso: 'preicfes', creado_en: '2026-06-02T00:00:00Z' }]));
  const compras = [...r.clientes, ...r.otros].flatMap(x => x.compras.map(c => `${x.k.codigo}:${c.curso}`)).sort();
  assert.deepEqual(compras, ['NUEVO:preicfes', 'VIEJO:preuda'], 'el pago sin código va al primer código que usó');
});
test('con la consulta nueva, cada institución recibe también los códigos retirados o en pausa', () => {
  const arma = F('codInstituciones'), lista = [{ id: 'i1', nombre: 'A', ciudad: '', gestores: [] }, { id: 'i2', nombre: 'B', ciudad: '', gestores: [] }];
  const r = plano(arma(lista, [{ codigo: 'X', institucion: 'i1', papel: 'estudiante', nombre: 'Sara', grupo: '11A', activo: false }, { codigo: 'Y', institucion: 'i2', papel: 'docente', nombre: 'Diego', grupo: '10A' }]));
  assert.deepEqual(r.map(i => [i.id, i.estudiantes.map(e => e.codigo), i.gestores.map(g => g.codigo)]), [['i1', ['X'], []], ['i2', [], ['Y']]]);
});
test('la consulta nueva es solo para administradores y la app sigue funcionando sin ella', () => {
  const leer = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), sql = leer('supabase/migrations/20261130000002_codigos_de_institucion.sql'), p = leer('admin/panel.js');
  assert.match(sql, /if not privado\.es_admin\(\) then raise exception/); assert.match(sql, /revoke all on function [^;]+from public, anon, authenticated;/); assert.doesNotMatch(sql, /\b(insert|update|delete|drop|alter)\b/i);
  assert.match(p, /sb\.rpc\('codigos_de_institucion'\)/); assert.match(p, /p_accion: 'panel'/, 'respaldo mientras no esté en la base');
  assert.match(p, /los estudiantes de \$\{/, 'avisa qué institución no cargó');
  assert.match(p, /aria-pressed="\$\{filC\.ver === v\}"/); assert.doesNotMatch(p, /role="tab"/);
});
