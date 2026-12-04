// Diagnóstico de entrada del Preicfes (spec 2026-12-03-diagnostico-preicfes): prueba adaptativa en dos etapas por cada una de las
// cinco pruebas, calificada con un modelo de Rasch, con ruta y plan semanal; el docente y el gestor lo ven en el portal.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, enRepo } = require('./load');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const html = read('index.html');
const all = enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const sims = [...html.matchAll(/src="(js\/simulacro-icf-\d+\.js)"/g)].map(m => m[1]);
const bancos = [...html.matchAll(/src="(js\/diagnostico-icf-[a-z]+\.js)"/g)].map(m => m[1]);
const ctx = loadScripts(['js/art.js', ...all, 'js/saber11.js', 'js/simulacros-icf.js', ...sims, 'js/diagnostico-icf.js', ...bancos]);
const g = n => get(ctx, n);
const C = g('COURSES').find(c => c.id === 'preicfes'), PI_DIAG = g('PI_DIAG'), TEMARIO = g('PI_TEMARIO');
const PRUEBAS = ['lectura', 'matematicas', 'sociales', 'ciencias', 'ingles'];
const COMPS = { matematicas: ['interpretacion', 'formulacion', 'argumentacion'], lectura: ['local', 'global', 'evaluar'], sociales: ['pensamiento', 'perspectivas', 'sistemico'], ciencias: ['uso', 'explicacion', 'indagacion'], ingles: ['lexico', 'comunicacion', 'lectura'] };
const SOURCE = /icfes|saber 11|saber11|cuadernillo|simulacro|examen de (estado|admisi)|20(1\d|2\d)-[12]/i;
const norm = s => String(s).toLowerCase().replace(/[^a-záéíóúñü0-9.,\-−]/g, '');
const words = d => d.paras.join(' ').split(/\s+/).filter(Boolean).length;

test('se registra después de los simulacros, con sus cinco bancos y su hoja de estilos', () => {
  const i = html.indexOf('js/simulacros-icf.js'), j = html.indexOf('js/diagnostico-icf.js');
  assert.ok(i > 0 && j > i, 'diagnostico-icf.js va después de simulacros-icf.js');
  assert.deepEqual([...bancos].sort(), PRUEBAS.map(p => `js/diagnostico-icf-${p}.js`).sort());
  bancos.forEach(b => assert.ok(html.indexOf(b) > j, `${b} va después del motor`));
  assert.match(html, /href="css\/diagnostico\.css"/);
  assert.match(read('sw.js'), /'css\/diagnostico\.css'/);
});

test('etapa 2: con 0 a 3 aciertos en la enrutadora sigue el módulo básico; con 4 a 6, el avanzado', () => {
  const e2 = g('diagEtapa2');
  [0, 1, 2, 3].forEach(n => assert.equal(e2(n), 'b'));
  [4, 5, 6].forEach(n => assert.equal(e2(n), 'a'));
});

test('habilidad (EAP): crece con los aciertos, pesa la dificultad y trae su error', () => {
  const th = g('diagTheta'), R = (niv, oks) => niv.map((n, i) => ({ nivel: n, ok: !!oks[i] }));
  const enr = [2, 2, 2, 3, 3, 3], bas = [1, 1, 1, 2, 2, 2], ava = [3, 3, 3, 4, 4, 4];
  const nada = th(R([...enr, ...bas], Array(12).fill(0))), todo = th(R([...enr, ...ava], Array(12).fill(1)));
  assert.ok(nada.theta < -1.2 && todo.theta > 1.2, `${nada.theta} ${todo.theta}`);
  assert.ok(Math.abs(nada.theta + todo.theta) < 0.05, 'simétrico');
  assert.ok(nada.se > 0.2 && nada.se < 0.8);
  // 4 de 6 en el avanzado vale más que 4 de 6 en el básico (con la misma enrutadora).
  const e = [1, 1, 1, 1, 0, 0], d = [1, 1, 1, 1, 0, 0];
  assert.ok(th(R([...enr, ...ava], [...e, ...d])).theta > th(R([...enr, ...bas], [...e, ...d])).theta);
  // Más aciertos, más habilidad.
  let prev = -9;
  for (let k = 0; k <= 6; k++) { const t = th(R([...enr, ...ava], [1, 1, 1, 1, 1, 0, ...Array(6).fill(0).map((_, i) => (i < k ? 1 : 0))])).theta; assert.ok(t > prev); prev = t; }
});

test('puntaje de 0 a 100 con su intervalo, y nivel con los cortes del examen', () => {
  const pt = g('diagPuntaje'), nv = g('diagNivel');
  assert.equal(pt(0), 50); assert.equal(pt(1), 66); assert.equal(pt(-9), 0); assert.equal(pt(9), 100);
  assert.equal(nv('matematicas', 35).n, 1); assert.equal(nv('matematicas', 36).n, 2); assert.equal(nv('matematicas', 70).n, 3); assert.equal(nv('matematicas', 71).n, 4);
  assert.equal(nv('lectura', 65).n, 3); assert.equal(nv('lectura', 66).n, 4);
  assert.equal(nv('sociales', 40).n, 1); assert.equal(nv('ciencias', 56).n, 3);
  assert.equal(nv('ingles', 47).t, 'Pre A1'); assert.equal(nv('ingles', 48).t, 'A1'); assert.equal(nv('ingles', 67).t, 'A2'); assert.equal(nv('ingles', 68).t, 'B1'); assert.equal(nv('ingles', 95).t, 'B1');
  assert.equal(nv('ingles', 79).n, 4, 'la misma escala de Saber 11 que el portal (saber11.js)'); assert.equal(nv('ingles', 70).n, 4); assert.equal(nv('ingles', 60).n, 3); assert.equal(nv('ingles', 50).n, 2, 'A1 es el nivel 2 de la ruta'); assert.equal(nv('ingles', 30).n, 1);
  assert.equal(nv('matematicas', 50).t, 'Nivel 2');
});

test('global estimado de 0 a 500 con los pesos del examen', () => {
  const gl = g('diagGlobal');
  assert.equal(gl({ lectura: 60, matematicas: 60, sociales: 60, ciencias: 60, ingles: 60 }), 300);
  assert.equal(gl({ lectura: 60, matematicas: 60 }), null);
});

test('confiabilidad: muchas respuestas muy rápidas o la misma letra hacen el resultado poco confiable', () => {
  const cf = g('diagConfiable'), it = Array(12).fill({ d: null }), conT = Array(12).fill({ d: 'x' });
  assert.equal(cf(it, Array(12).fill(0).map((_, i) => i % 4), Array(12).fill(40)).ok, true);
  const r = cf(it, Array(12).fill(0).map((_, i) => i % 4), [3, 3, 3, 4, 40, 40, 40, 40, 40, 40, 40, 40]);
  assert.equal(r.ok, false); assert.equal(r.rapidas, 4);
  assert.equal(cf(conT, Array(12).fill(0).map((_, i) => i % 4), Array(12).fill(10)).ok, false, 'con texto, 10 s es muy rápido');
  assert.equal(cf(it, [2, 2, 2, 2, 2, 2, 2, 2, 0, 1, 3, 1], Array(12).fill(40)).ok, false, 'la misma letra 8 veces');
  assert.equal(cf(it, Array(12).fill(4), Array(12).fill(2)).rapidas, 0, '«No lo sé» rápido no cuenta como respuesta al azar');
});

test('ritmo: combina el tiempo mediano con la precisión', () => {
  const rt = g('diagRitmo'), it = Array(12).fill({ d: null });
  assert.equal(rt(it, Array(12).fill(40), 70).id, 'agil');
  assert.equal(rt(it, Array(12).fill(150), 70).id, 'pausado');
  assert.equal(rt(it, Array(12).fill(30), 30).id, 'impulsivo');
  assert.equal(rt(it, Array(12).fill(150), 30).id, 'bases');
  assert.equal(rt(it, Array(12).fill(80), 45).id, 'equilibrado');
});

test('ruta por nivel: bases primero en el nivel 1, lo fallado primero en el 3, profundización en el 4', () => {
  const ruta = g('diagRuta'), tipo = g('DIAG_TIPO');
  const units = C.units.filter(u => u.block === 'matematicas'), w = units.map(u => u.world);
  const r1 = ruta('matematicas', 1, {}, units, {});
  assert.equal(r1.tipo, 'bases');
  const iNuc = r1.mundos.findIndex(m => tipo(m) === 'nucleo'), iAva = r1.mundos.findIndex(m => tipo(m) === 'avanzado');
  assert.ok(iNuc >= 0 && iAva > iNuc, 'el nivel 1 deja lo avanzado al final');
  const r3 = ruta('matematicas', 3, { 'icf-ma-forma': 2, 'icf-ma-azar': 1 }, units, {});
  assert.equal(r3.tipo, 'mixta'); assert.deepEqual([...r3.mundos.slice(0, 2)], ['icf-ma-forma', 'icf-ma-azar']);
  const r4 = ruta('matematicas', 4, {}, units, {});
  assert.equal(r4.tipo, 'profundiza'); assert.equal(tipo(r4.mundos[0]), 'avanzado');
  // Solo mundos que existen en el curso, y sin las lecciones ya hechas.
  r1.mundos.forEach(m => assert.ok(w.includes(m)));
  const l0 = units[0].lessons[0].id, r2 = ruta('matematicas', 2, {}, units, { [l0]: true });
  assert.ok(!r2.lecciones.some(l => l.id === l0));
  assert.equal(ruta('matematicas', 2, {}, units, {}).tipo, 'nucleo');
});

test('los mundos de base y avanzados existen en el temario; los demás son el núcleo', () => {
  const tipo = g('DIAG_TIPO'), todos = new Set(PRUEBAS.flatMap(pr => TEMARIO[pr].map(t => t[0])));
  for (const w of [...tipo.base, ...tipo.ava]) assert.ok(todos.has(w), w);
  for (const pr of PRUEBAS) assert.ok(TEMARIO[pr].some(([w]) => tipo(w) === 'nucleo'), `${pr} sin núcleo`);
});

test('plan semanal: reparte por prioridad, respeta la capacidad y dice cuántas lecciones quedan fuera', () => {
  const plan = g('diagPlan'), L = (pr, n) => Array.from({ length: n }, (_, i) => ({ id: `${pr}-${i}`, title: `${pr} ${i}`, pr }));
  const rutas = { matematicas: { peso: 6, lecciones: L('matematicas', 30) }, ingles: { peso: 1, lecciones: L('ingles', 30) } };
  const p = plan(rutas, { horas: 4, semanas: 5 });
  assert.equal(p.porSemana, 8);
  assert.equal(p.semanas.length, 5); assert.ok(p.semanas.every(s => s.lecciones.length <= 8));
  const n = p.semanas.flatMap(s => s.lecciones), m = n.filter(l => l.pr === 'matematicas').length;
  assert.equal(n.length, 40); assert.equal(p.fuera, 20); assert.equal(m, 30, `matemáticas pesa más y se acaba: ${m}`);
  // El orden dentro de cada prueba se conserva.
  const im = n.filter(l => l.pr === 'matematicas').map(l => +l.id.split('-')[1]);
  assert.equal(im.join(), [...im].sort((a, b) => a - b).join());
  const sobra = plan(rutas, { horas: 8, semanas: 10 });
  assert.equal(sobra.fuera, 0); assert.ok(sobra.semanas.length < 10, 'si sobra tiempo, el plan termina antes');
});

test('semanas hasta el examen: cuenta desde hoy y deja dos semanas de repaso', () => {
  const sem = g('diagSemanas');
  assert.deepEqual({ ...sem('2027-08', new Date('2026-12-03T12:00:00Z')) }, { total: 35, estudio: 33, repaso: 2 });
  assert.equal(sem('', new Date('2026-12-03T12:00:00Z')).total, 24, 'sin fecha, 24 semanas');
  assert.equal(sem('2026-12', new Date('2026-12-03T12:00:00Z')).estudio, 2, 'mínimo dos semanas de estudio');
});

test('bancos: 18 preguntas por prueba, módulos de 6 con los niveles y las competencias pedidas', () => {
  for (const pr of PRUEBAS) {
    const B = PI_DIAG[pr], L = B.items, mundos = new Set(TEMARIO[pr].map(t => t[0]));
    assert.equal(L.length, 18, pr);
    const NIV = { e: [2, 2, 2, 3, 3, 3], b: [1, 1, 1, 2, 2, 2], a: [3, 3, 3, 4, 4, 4] };
    for (const mod of ['e', 'b', 'a']) {
      const M = L.filter(x => x.mod === mod);
      assert.equal(M.length, 6, `${pr} ${mod}`);
      assert.deepEqual(M.map(x => x.nivel).sort().join(), NIV[mod].join(), `${pr} ${mod} niveles`);
      for (const c of COMPS[pr]) assert.equal(M.filter(x => x.comp === c).length, 2, `${pr} ${mod} ${c}`);
    }
    assert.ok(new Set(L.map(x => x.m)).size >= 6, `${pr}: pocos mundos`);
    L.forEach((it, i) => {
      const id = `${pr} ${i + 1}`;
      assert.ok(mundos.has(it.m), `${id}: mundo ${it.m}`);
      assert.ok(it.q?.length >= 25, `${id}: enunciado`); assert.equal(it.o.length, 4, id);
      assert.equal(new Set(it.o.map(norm)).size, 4, `${id}: opciones repetidas`);
      assert.ok(it.e?.length > 40, `${id}: explicación`);
      assert.equal(it.t.length, 3, `${id}: una trampa por distractor`); it.t.forEach(t => assert.ok(t.length > 5, id));
      if (it.d != null) assert.ok(B.textos[it.d], `${id}: texto ${it.d}`);
      assert.ok(!SOURCE.test([it.q, ...it.o, it.e].join(' ')), `${id}: nombra su origen`);
    });
    Object.values(B.textos).forEach(t => assert.ok(!SOURCE.test(t.title + t.paras.join(' ')), `${pr}: texto nombra su origen`));
  }
  assert.ok(Object.values(PI_DIAG.lectura.textos).every(t => words(t) >= 150 && words(t) <= 330), 'textos de lectura de 150 a 330 palabras');
  assert.ok(PI_DIAG.lectura.items.every(x => x.d), 'toda pregunta de lectura lleva su texto');
});

test('la correcta no se delata por larga: es la opción más larga en 5 preguntas o menos por banco', () => {
  for (const pr of PRUEBAS) {
    const n = PI_DIAG[pr].items.filter(x => x.o.slice(1).every(d => d.length < x.o[0].length)).length;
    assert.ok(n <= 5, `${pr}: la correcta es la más larga en ${n} de 18`);
  }
});

test('al barajar, la correcta cae en distintas letras y cada trampa sigue a su opción', () => {
  const prep = g('diagPrep');
  for (const pr of PRUEBAS) {
    const P = prep(pr), letras = [0, 0, 0, 0];
    for (const mod of ['e', 'b', 'a']) {
      assert.equal(P[mod].length, 6);
      const ls = new Set(P[mod].map(x => x.r)); assert.ok(ls.size >= 3, `${pr} ${mod}: claves ${[...ls]}`);
      P[mod].forEach(x => { letras[x.r]++; assert.equal(x.tr[x.r], null); assert.equal(x.tr.filter(Boolean).length, 3); });
    }
    assert.ok(letras.every(n => n >= 2 && n <= 7), `${pr}: ${letras}`);
    const orig = PI_DIAG[pr].items.find(x => x.mod === 'e'), p0 = P.e[0];
    assert.equal(p0.o[p0.r], orig.o[0]);
    p0.o.forEach((o, j) => { if (j !== p0.r) assert.equal(p0.tr[j], orig.t[orig.o.indexOf(o) - 1]); });
  }
});

test('las preguntas del diagnóstico no salen en los simulacros ni en la práctica del curso', () => {
  const vistos = new Set([...g('PI_SIMULACROS').flatMap(s => Object.values(s.pruebas).flat()), ...Object.values(C.practica || {}).flat()].map(x => norm(x.q)));
  for (const pr of PRUEBAS) PI_DIAG[pr].items.forEach(it => assert.ok(!vistos.has(norm(it.q)), `${pr}: ${it.q.slice(0, 50)}`));
});

test('resumen para el docente: niveles, puntajes, ruta y confiabilidad, sin las respuestas', () => {
  const res = g('diagResumen');
  const r = res({ perfil: { grado: '11', examen: '2027-08', horas: 4 }, pruebas: { matematicas: { estado: 'hecha', res: { puntaje: 58, lo: 48, hi: 68, nivel: 3, etiqueta: 'Nivel 3', ritmo: 'agil', confiable: true, comp: { formulacion: [3, 4] }, fallos: ['icf-ma-forma'], ruta: 'mixta', mod: 'a' }, at: 1 } } });
  assert.equal(r.v, 1); assert.equal(r.pruebas.matematicas.nivel, 3); assert.equal(r.pruebas.matematicas.ruta, 'mixta');
  assert.equal(r.global, null); assert.ok(!JSON.stringify(r).includes('resp'));
});

test('en la pantalla del curso: tarjeta del diagnóstico arriba de los componentes y la invitación la primera vez', () => {
  const app = read('js/app.js'), src = read('js/diagnostico-icf.js');
  assert.match(app, /diagIcfHTML\(c\)[\s\S]*Elige un componente/);
  assert.match(app, /diagIcfBind\(view\)/);
  assert.match(src, /function diagIcfInvita\(/);
  assert.match(src, /'diagnostico_guardar'/, 'guarda el resumen para el portal');
});

test('la base guarda un diagnóstico por estudiante y solo lo ven su institución y él', () => {
  const sql = read('supabase/migrations/20261203000001_diagnostico.sql');
  assert.match(sql, /create table if not exists public\.inst_diagnosticos/);
  assert.match(sql, /enable row level security/);
  assert.match(sql, /function public\.diagnostico_guardar\(/);
  assert.match(sql, /function public\.diagnosticos_ver\(/);
  assert.match(sql, /security definer/);
  assert.match(sql, /auth\.uid\(\)/);
});

test('el portal muestra el diagnóstico en la ficha y los niveles en el componente', () => {
  const d = read('instituciones/portal/docente.js');
  assert.match(d, /Diagnóstico de entrada/);
  assert.match(d, /diagnosticos_ver/);
  assert.match(read('instituciones/portal/demo.js'), /diagnosticos/);
});

test('cada sección terminada llega a las gráficas del portal (S.simIcf["icf-diag"]): el primer intento queda como partida', () => {
  const S = {}; ctx.S = S;
  const al = g('diagAlPanel');
  al('lectura', 42); al('lectura', 61);
  const r = S.simIcf['icf-diag'].lectura;
  assert.equal(r.first.pct, 42); assert.equal(r.last.pct, 61); assert.equal(r.best, 61);
  S.simIcf['icf-diag'].ingles = { best: 70, last: { pct: 70, at: 5 } };   // lo que dejó el tamizaje viejo
  al('ingles', 50);
  assert.equal(S.simIcf['icf-diag'].ingles.first.pct, 70); assert.equal(S.simIcf['icf-diag'].ingles.best, 70);
});

test('el diagnóstico solo usa ayudantes que existen: cada nombre sim… que nombra está declarado en simulacros-icf.js', () => {
  const src = read('js/diagnostico-icf.js'), sim = read('js/simulacros-icf.js') + read('js/simulacros.js');
  const usa = new Set(src.match(/(?<![.\w$])sim[A-Z]\w*/g));
  assert.ok(usa.size >= 3, [...usa].join());
  for (const n of usa) assert.match(sim, new RegExp(`(const|function) ${n}\\b`), n);
});

test('el diagnóstico se junta entre dispositivos: un estado vacío no borra el de la nube y queda lo más nuevo', () => {
  const E = loadScripts(['js/estado.js']), mez = get(E, 'estadoMezcla');
  const hecha = (at, p) => ({ estado: 'hecha', at, res: { puntaje: p } });
  const nube = { diagIcf: { perfil: { grado: '11' }, pruebas: { lectura: hecha(10, 60), ingles: hecha(20, 50) }, entrada: { lectura: { puntaje: 60, at: 10 } } } };
  const r1 = mez({ diagIcf: { pruebas: {} } }, nube).diagIcf;
  assert.equal(Object.keys(r1.pruebas).length, 2); assert.equal(r1.perfil.grado, '11');
  const r2 = mez({ diagIcf: { pruebas: { lectura: hecha(30, 72) }, entrada: { lectura: { puntaje: 72, at: 30 } }, curso: { sociales: { resp: [1, 2] } } } }, nube).diagIcf;
  assert.equal(r2.pruebas.lectura.res.puntaje, 72, 'el intento más nuevo'); assert.equal(r2.pruebas.ingles.res.puntaje, 50);
  assert.equal(r2.entrada.lectura.puntaje, 60, 'la entrada es la primera'); assert.equal(r2.curso.sociales.resp.length, 2);
  assert.equal(mez({ reinicio: 5, diagIcf: { pruebas: {} } }, { reinicio: 1, ...nube }).diagIcf.pruebas.ingles.res.puntaje, 50, 'reiniciar el progreso no borra el diagnóstico');
});

test('el resumen se vuelve a enviar si aún no llegó a ninguna institución (n = 0)', () => {
  const src = read('js/diagnostico-icf.js');
  assert.match(src, /data\?\.n > 0\) \{ D\.subido = h/);
  assert.match(read('js/app.js'), /RESET_KEEP = \[[^\]]*'diagIcf'/);
});
