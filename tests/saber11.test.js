// Escala Saber 11, prueba diagnóstica y resultados en el panel (spec 2026-11-30-tamizaje-saber11).
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { loadScripts, get, ROOT } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');

const base = loadScripts(['js/saber11.js']);
const B = n => get(base, n);
const html = read('index.html');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const app = loadScripts(['js/art.js', 'js/saber11.js', ...all, 'js/simulacros-icf.js', ...[...html.matchAll(/src="(js\/simulacro-icf-\d+\.js)"/g)].map(m => m[1]), 'js/diagnostico-icf.js']);
const A = n => get(app, n);
const PR = ['lectura', 'matematicas', 'sociales', 'ciencias', 'ingles'];

test('niveles por prueba con los cortes de la escala vigente', () => {
  const n = B('saberNivel');
  const de = (c, xs) => xs.map(p => n(c, p).n).join();
  assert.equal(de('lectura', [0, 35, 36, 50, 51, 65, 66, 100]), '1,1,2,2,3,3,4,4');
  assert.equal(de('matematicas', [35, 36, 50, 51, 70, 71]), '1,2,2,3,3,4');
  assert.equal(de('ciencias', [40, 41, 55, 56, 70, 71]), '1,2,2,3,3,4');
  assert.equal(de('sociales', [40, 41, 55, 56, 70, 71]), '1,2,2,3,3,4');
  assert.equal([0, 47, 48, 57, 58, 67, 68, 100].map(p => n('ingles', p).t).join(), 'Pre A1,Pre A1,A1,A1,A2,A2,B1,B1');
  assert.equal(n('lectura', 70).t, 'Nivel 4');
  assert.equal(n('lectura', null), null);
});

test('global de 0 a 500: Inglés pesa 1 y las demás 3; sin las cinco no hay', () => {
  const g = B('saberGlobal');
  assert.equal(g({ lectura: 100, matematicas: 100, sociales: 100, ciencias: 100, ingles: 100 }), 500);
  assert.equal(g({ lectura: 50, matematicas: 50, sociales: 50, ciencias: 50, ingles: 100 }), Math.round(5 * 700 / 13));
  assert.equal(g({ lectura: 50 }), null);
});

test('promedio nacional: el de 2025 y se puede cambiar desde ajustes', () => {
  const f = B('saberNacional'), d = f(null);
  assert.deepEqual([d.global, d.lectura, d.matematicas, d.sociales, d.ciencias, d.ingles].join(), '261,55,53,49,52,53');
  const x = f('{"anio":2026,"global":265,"matematicas":55}');
  assert.equal(x.global, 265); assert.equal(x.matematicas, 55); assert.equal(x.lectura, 55); assert.equal(x.anio, 2026);
  assert.equal(f('no es json').global, 261);
  assert.equal(f('{"global":9000,"lectura":-3}').global, 261, 'cifras imposibles no entran');
});

test('radar: cinco ejes en el orden de la referencia, una línea por serie y nada sin escapar', () => {
  assert.equal(B('SABER_PRUEBAS').map(p => p[0]).join(), 'matematicas,lectura,ciencias,sociales,ingles');
  const v = { matematicas: 60, lectura: 55, ciencias: 50, sociales: 45, ingles: 70 };
  const h = B('saberRadar')(B('SABER_PRUEBAS').map(p => p[0]), [{ n: '<b>x</b>', v, tipo: 'yo' }, { n: 'Nacional', v: B('SABER_NACIONAL'), tipo: 'pais' }]);
  assert.match(h, /<svg/); assert.match(h, /Matemáticas/); assert.ok(!h.includes('<b>x</b>'));
  assert.equal((h.match(/<polygon class="sr-s /g) || []).length, 2);
  assert.match(h, /sr-s pais/);
  // con menos de tres áreas (un docente) salen barras, no un radar
  const b = B('saberRadar')(['matematicas'], [{ n: 'Ana', v, tipo: 'yo' }, { n: 'Nacional', v: B('SABER_NACIONAL'), tipo: 'pais' }]);
  assert.ok(!b.includes('<polygon')); assert.match(b, /sr-barras/); assert.match(b, /60/); assert.match(b, /53/);
});

const SOURCE = /icfes|saber 11|saber11|cuadernillo|simulacro|examen de (estado|admisi)|20(1\d|2\d)-[12]|\b20(19|21|22|24|25)\b/i;
test('diagnóstico: cinco áreas de 8 preguntas originales, 12 minutos cada una', () => {
  const D = A('PI_DIAG'), C = A('COURSES').find(c => c.id === 'preicfes');
  assert.equal(D.id, 'icf-diag'); assert.equal(D.minutos, 12); assert.equal(D.diag, true);
  assert.deepEqual(Object.keys(D.pruebas).sort(), [...PR].sort());
  const otras = new Set(A('PI_SIMULACROS').flatMap(s => PR.flatMap(p => s.pruebas[p].map(q => q.q))));
  for (const p of PR) {
    const L = D.pruebas[p], mundos = new Set(C.units.filter(u => u.block === p).map(u => u.world)), letras = [0, 0, 0, 0];
    assert.equal(L.length, 8, p);
    L.forEach((q, i) => {
      const id = `${p} ${i + 1}`;
      assert.ok(mundos.has(q.m), `${id}: mundo ${q.m}`);
      assert.equal(q.o.length, 4, id); assert.equal(new Set(q.o.map(o => o.toLowerCase())).size, 4, `${id}: opciones repetidas`);
      assert.ok(Number.isInteger(q.r) && q.r >= 0 && q.r < 4, id); letras[q.r]++;
      assert.ok(q.e.length > 30, `${id}: explicación`);
      assert.ok(!otras.has(q.q), `${id}: ya está en un simulacro`);
      if (q.d != null) assert.ok(D.textos[q.d], id);
      assert.doesNotMatch([q.q, ...q.o, q.e].join(' '), SOURCE, id);
      // Dos signos de pesos en una misma frase se dibujarían como una fórmula: entre $…$ solo va TeX.
      for (const t of [q.q, ...q.o, q.e]) for (const m of t.matchAll(/\$([^$]*)\$/g)) assert.match(m[1], /^\\/, `${id}: «${m[0]}»`);
    });
    assert.ok(letras.every(n => n >= 1 && n <= 3), `${p}: claves ${letras}`);
  }
  assert.equal(A('simIcfDe')('icf-diag'), D);
  assert.equal(A('simMin')(D, 'lectura'), 12);
});

test('diagnóstico: ni el puesto ni el largo delatan la respuesta', () => {
  const D = A('PI_DIAG'), L = PR.flatMap(p => D.pruebas[p]);
  assert.equal(new Set(PR.map(p => D.pruebas[p].map(q => q.r).join())).size, 5, 'cada área con su propio orden');
  assert.ok(new Set(PR.map(p => D.pruebas[p][0].r)).size > 1);
  const larga = L.filter(q => q.o.every((o, j) => j === q.r || o.length < q.o[q.r].length)).length;
  assert.ok(larga <= 14, `la correcta es la más larga en ${larga} de 40`);
});

test('se guarda el primer intento y el diagnóstico no se repite', () => {
  const S = {}; app.S = S; app.save = () => {};
  const D = A('PI_DIAG'), cal = A('simIcfCalifica'), s = A('PI_SIMULACROS')[0];
  cal(s, 'lectura', s.pruebas.lectura.map(() => -1)); cal(s, 'lectura', s.pruebas.lectura.map(q => q.r));
  const r = S.simIcf[s.id].lectura;
  assert.equal(r.first.pct, 0); assert.equal(r.last.pct, 100); assert.equal(r.best, 100);
  cal(D, 'lectura', D.pruebas.lectura.map(q => q.r)); cal(D, 'lectura', D.pruebas.lectura.map(() => -1));
  assert.equal(S.simIcf['icf-diag'].lectura.last.pct, 100, 'el segundo envío del diagnóstico no cuenta');
  assert.equal(A('simPrimero')(S.simIcf[s.id].lectura).pct, 0);
  assert.equal(A('simPrimero')({ best: 80, last: { pct: 70, at: 5 } }).pct, 70, 'lo guardado antes de este cambio');
});

test('los resultados suben a la nube, se juntan y sobreviven a «Reiniciar progreso»', () => {
  const e = loadScripts(['js/estado.js']), mez = get(e, 'estadoMezcla');
  assert.ok(get(e, 'ESTADO_CAMPOS').includes('simIcf'));
  const res = (pct, at, first = pct, fat = at) => ({ best: Math.max(pct, first), first: { pct: first, at: fat }, last: { pct, at, resp: [] } });
  const a = { simIcf: { 'icf-sim-1': { lectura: res(70, 20, 40, 10) } } }, b = { simIcf: { 'icf-sim-1': { lectura: res(90, 30, 55, 5), ingles: res(50, 7) } }, reinicio: 99 };
  const m = mez(a, b).simIcf['icf-sim-1'];
  assert.equal(m.lectura.first.pct, 55); assert.equal(m.lectura.last.pct, 90); assert.equal(m.lectura.best, 90); assert.equal(m.ingles.best, 50);
  assert.equal(mez({ simIcf: { 'icf-diag': { lectura: null } } }, { simIcf: { 'icf-diag': { lectura: res(50, 3) } } }).simIcf['icf-diag'].lectura.best, 50, 'un área vacía no rompe la mezcla');
  assert.match(read('js/app.js'), /const RESET_KEEP = \[[^\]]*'simIcf'/);
  assert.match(read('js/estado.js'), /delete S\.simIcfCurso/, 'otra cuenta no hereda una prueba en curso');
});

// ---------- panel ----------
const por = loadScripts(['js/saber11.js', 'instituciones/portal/saber.js']);
const P = n => get(por, n);
const R = [ // [estudiante, componente, prueba, puntaje, fecha]
  ...PR.map(c => [1, c, 'icf-diag', 40, '2026-10-01']), ...PR.map(c => [1, c, 'icf-sim-1', 60, '2026-11-01']),
  ...PR.map(c => [2, c, 'icf-diag', 70, '2026-10-02']), [2, 'matematicas', 'a7', 30, '2026-11-20'],
];
const GENTE = [{ id: 1, nombre: 'Ana Ruiz', grupo: '11A', avance: .2, entro: true, sin: 1 }, { id: 2, nombre: 'Beto Sol', grupo: '11B', avance: .6, entro: true, sin: 12 }, { id: 3, nombre: 'Caro Paz', grupo: '11B', avance: 0, entro: false, sin: null }];

test('puntaje actual: el resultado más reciente de cada área', () => {
  const u = P('sbUltimos')(R);
  assert.equal(u.get(1).matematicas.v, 60); assert.equal(u.get(2).matematicas.v, 30); assert.equal(u.get(2).lectura.v, 70); assert.equal(u.get(3), undefined);
  assert.equal(P('sbGlobal')(u.get(1)), 300);
});
test('evolución: global solo con las cinco; por componente, el promedio; en orden de fecha', () => {
  const ev = P('sbEvolucion'), ids = new Set([1, 2, 3]);
  assert.equal(ev(R, ids, null, {}).map(x => `${x.prueba}:${x.v}:${x.n}`).join(), 'icf-diag:275:2,icf-sim-1:300:1');
  assert.equal(ev(R, ids, 'matematicas', {}).map(x => `${x.prueba}:${x.v}`).join(), 'icf-diag:55,icf-sim-1:60,a7:30');
  assert.equal(ev(R, new Set([3]), null, {}).length, 0);
});
test('niveles, comparativo por curso y ranking', () => {
  const u = P('sbUltimos')(R);
  assert.equal(P('sbNiveles')(u, GENTE, 'matematicas').map(x => x.n).join(), '1,0,1,0');
  assert.equal(P('sbGrupos')(GENTE, u, null).map(x => `${x.grupo}:${x.v}:${x.n}`).join(), `11A:300:1,11B:${P('sbGlobal')(u.get(2))}:1`);
  assert.equal(P('sbGrupos')(GENTE, u, 'matematicas').map(x => x.v).join(), '60,30');
  const rk = P('sbRanking'), min = new Map([[1, 60], [2, 600]]);
  const porG = rk(GENTE, u, { comps: PR, orden: 'puntaje', min });
  assert.equal(porG[0].e.id, u.get(2) && P('sbGlobal')(u.get(2)) > 300 ? 2 : 1);
  assert.equal(porG[porG.length - 1].e.id, 3, 'sin puntaje, al final');
  assert.equal(rk(GENTE, u, { comps: PR, orden: 'horas', min })[0].e.id, 2);
  assert.equal(rk(GENTE, u, { comps: ['matematicas'], orden: 'puntaje', min })[0].puntaje, 60);
  assert.equal(rk(GENTE, u, { comps: PR, orden: 'avance', min, q: 'caro' }).map(x => x.e.id).join(), '3');
});
test('alertas: sin entrar, una semana sin estudiar o puntaje bajo', () => {
  const u = P('sbUltimos')(R), a = P('sbAlertas')(GENTE, u, null);
  assert.match(a.find(x => x.e.id === 3).por, /no ha entrado/i);
  assert.match(a.find(x => x.e.id === 2).por, /12 días/);
  assert.equal(a.find(x => x.e.id === 1), undefined);
  const m = P('sbAlertas')(GENTE.map(e => ({ ...e, sin: 0, entro: true })), u, 'matematicas');
  assert.equal(m.map(x => x.e.id).join(), '2'); assert.match(m[0].por, /nivel 3/i); assert.equal(m[0].v, 30);
});
test('horarios: matriz por día y hora, solo de los grupos pedidos', () => {
  const c = P('sbCalor')([['11A', 1, 15, 30], ['11B', 1, 15, 10], ['11B', 7, 9, 5], ['11C', 2, 8, 99]], new Set(['11A', '11B']));
  assert.equal(c.filas.length, 7); assert.equal(c.filas[0].c[c.horas.indexOf(15)].min, 40); assert.equal(c.max, 40);
  assert.equal(c.filas[1].c.reduce((t, x) => t + x.min, 0), 0);
  assert.match(c.pico, /lunes/i);
  assert.equal(P('sbCalor')([], new Set(['11A'])).max, 0);
});

test('todo va registrado en la app y en el portal', () => {
  for (const f of ['js/saber11.js', 'js/diagnostico-icf.js']) assert.ok(html.includes(`src="${f}"`), f);
  const p = read('instituciones/portal/index.html');
  for (const f of ['/js/saber11.js', '/instituciones/portal/saber.js', '/instituciones/portal/saber.css']) assert.ok(p.includes(f), f);
  const sql = read('supabase/migrations/20261130000003_saber11.sql');
  assert.match(sql, /create or replace function privado\.inst_saber/); assert.match(sql, /revoke all on public\.uso_horas/); assert.match(sql, /enable row level security/);
});
