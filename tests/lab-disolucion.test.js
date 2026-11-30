// Laboratorio de disoluciones (spec 2026-11-30-laboratorios-virtuales-design, plan 2026-11-30-laboratorio-disoluciones):
// química, prueba justa, las cuatro misiones, el kit común y cómo entra a la app.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const html = read('index.html'), sw = require('./load').shell();
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const GAMES = get(ctx, 'GAMES'), D = get(ctx, 'DISOL'), LAB = get(ctx, 'LAB'), GUIDES = get(ctx, 'GUIDES');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const U = C.units.find(u => u.world === 'icf-cn-gases');
const G = () => GAMES['lab-disolucion'];
const labDe = () => U.labs.find(l => l.id === 'icf-lab-disolucion');
const mision = meta => labDe().ex.find(x => x.params.meta === meta).params;
const sal = (m, w = 100, T = 20) => ({ s: 'sal', m, w, T });
const nit = (m, w = 100, T = 20) => ({ s: 'nitrato', m, w, T });

test('cabe hasta la solubilidad por cada 100 g de agua; lo demás queda en el fondo', () => {
  assert.equal([20, 40, 60].map(T => D.SOL.sal[T]).join(), '36,36.5,37', 'los mismos valores que enseña el curso');
  assert.equal([20, 40, 60].map(T => D.SOL.nitrato[T]).join(), '32,64,110');
  assert.equal(D.disuelto(sal(10)), 10); assert.equal(D.fondo(sal(10)), 0);
  assert.equal(D.disuelto(sal(80)), 36); assert.equal(D.fondo(sal(80)), 44);
  assert.equal(D.disuelto(sal(80, 200)), 72, 'el doble de agua, el doble de cabida');
  assert.equal(D.disuelto(nit(90, 150, 40)), 90); assert.equal(D.fondo(nit(90, 100, 40)), 26);
  assert.equal(D.disuelto(sal(80, 50, 40)), 18.3, 'a un decimal');
  // La concentración, como la enseña la lección: porcentaje en masa, el soluto sobre toda la disolución.
  assert.equal(D.porcentaje(sal(15, 100)), 13); assert.equal(D.porcentaje(sal(30, 200)), 13);
  assert.equal(D.porcentaje(sal(80)), 26.5, 'solo cuenta lo disuelto: 36 de 136');
});

test('prueba justa del tope: tres cantidades, todo lo demás igual y al menos dos con fondo', () => {
  const p = { meta: 'm' };
  assert.equal(D.justa([sal(20), sal(60), sal(90)], p), true);
  assert.equal(D.justa([sal(10), sal(20), sal(60)], p), false, 'una sola con fondo no muestra el tope');
  assert.equal(D.justa([sal(20), sal(60), sal(90, 200)], p), false, 'cambia el agua');
  assert.equal(D.justa([sal(60), sal(60), sal(90)], p), false, 'faltan cantidades distintas');
});

test('prueba justa del calor: las tres temperaturas y en todas queda fondo', () => {
  const p = { meta: 'T' };
  assert.equal(D.justa([nit(120, 100, 20), nit(120, 100, 40), nit(120, 100, 60)], p), true);
  assert.equal(D.justa([nit(90, 100, 20), nit(90, 100, 40), nit(90, 100, 60)], p), false, 'a 60 °C se disuelve todo: no se ve el tope');
  assert.equal(D.justa([nit(120, 100, 20), nit(130, 100, 40), nit(120, 100, 60)], p), false, 'cambia la cantidad');
  assert.equal(D.justa([nit(120, 100, 20), nit(120, 100, 40)], p), false);
});

test('el laboratorio cuelga de Gases y Disoluciones, con cuatro misiones completas', () => {
  assert.equal(U.labs.filter(l => l.id === 'icf-lab-disolucion').length, 1);
  const l = labDe();
  assert.equal(l.id, 'icf-lab-disolucion'); assert.equal(l.lab, true); assert.equal(l.llave, U.lessons[1].id, 'se abre con la lección de concentración');
  assert.ok(l.title && l.resumen.length > 15);
  assert.equal(l.ex.map(x => x.params.meta).join(), 'conc,m,T,agua');
  for (const x of l.ex) {
    assert.equal(x.game, 'lab-disolucion');
    assert.ok(x.q.length > 30 && x.hint.length > 40 && x.explain.length > 40, x.params.meta);
  }
  assert.match(mision('m') && l.ex[1].q, /3 cantidades distintas/); assert.match(l.ex[1].q, /al menos 2/);
  assert.match(l.ex[2].q, /3 temperaturas/); assert.match(l.ex[2].q, /en las tres/);
  assert.match(l.ex[0].q, /último ensayo/); assert.match(l.ex[3].q, /último ensayo/);
  for (const les of U.lessons) assert.equal(les.ex.length, 7, les.id);
});

test('cada misión nace sin resolver y su solución usa solo lo que el aparato deja poner', () => {
  for (const x of labDe().ex) {
    const p = x.params, g = G(), s = g.solve(p), id = p.meta;
    assert.equal(g.xp, true);
    assert.equal(g.listo(g.ini(p), p), false, id); assert.equal(g.grade(g.ini(p), p).ok, false, id);
    assert.equal(g.listo(s, p), true, id); assert.equal(g.grade(s, p).ok, true, id);
    assert.ok(!/undefined|NaN|\[object/.test(g.grade(s, p).solution), g.grade(s, p).solution);
    for (const e of s.ensayos) {
      assert.ok(D.MASAS.includes(e.m) && D.AGUAS.includes(e.w) && D.TEMPS.includes(e.T) && D.SOL[e.s], `${id}: ${JSON.stringify(e)}`);
      assert.equal(e.s, p.ini.s, id);
      for (const k of ['m', 'w', 'T']) if (!p.usa.includes(k)) assert.equal(e[k], p.ini[k], `${id}: usa un control escondido`);
    }
  }
});

test('para concluir hacen falta la conclusión y los ensayos', () => {
  for (const meta of ['m', 'T']) {
    const p = mision(meta), g = G(), s = g.solve(p);
    assert.equal(g.grade({ ...s, concluye: (p.va + 1) % p.ops.length }, p).ok, false, meta);
    const flojos = { concluye: p.va, ensayos: [{ ...p.ini, m: 10 }, { ...p.ini, m: 20 }, { ...p.ini, m: 30 }] };
    assert.equal(g.listo(flojos, p), true, meta); assert.equal(g.grade(flojos, p).ok, false, meta);
  }
});

test('misma concentración: solo vale 30 g en 200 g de agua, en el último ensayo', () => {
  const p = mision('conc'), g = G(), bueno = g.solve(p).ensayos.at(-1);
  assert.equal(`${bueno.m},${bueno.w}`, '30,200');
  assert.equal(g.grade({ ensayos: [bueno, sal(20, 200)], concluye: null }, p).ok, false, 'cuenta el último');
  assert.equal(g.grade({ ensayos: [sal(15, 100)], concluye: null }, p).ok, false, 'la concentración sí, pero no en 200 g');
  assert.equal(g.grade({ ensayos: [sal(20, 200), bueno], concluye: null }, p).ok, true);
});

test('menor agua: disolver del todo 90 g a 40 °C pide 150 g, ni más ni menos', () => {
  const p = mision('agua'), g = G(), uno = e => g.grade({ ensayos: [e], concluye: null }, p).ok;
  assert.equal(uno(nit(90, 150, 40)), true);
  assert.equal(uno(nit(90, 200, 40)), false, 'sobra agua');
  assert.equal(uno(nit(90, 100, 40)), false, 'queda fondo');
  assert.equal(uno(nit(90, 100, 60)), false, 'otra temperatura');
  assert.equal(uno(nit(80, 150, 40)), false, 'otra cantidad');
});

test('al fallar una misión de armar, el aviso dice qué le faltó al último ensayo', () => {
  const a = mision('agua'), dice = e => D.fallo([e], a);
  assert.match(dice(nit(30, 100, 20)), /pedían 90 g a 40 °C/);
  assert.match(dice(nit(90, 100, 40)), /26 g en el fondo/);
  assert.match(dice(nit(90, 200, 40)), /más agua de la necesaria/);
  const c = mision('conc');
  assert.match(D.fallo([sal(15, 100)], c), /pedían 200 g de agua/);
  assert.match(D.fallo([sal(20, 200)], c), /9\.1 % en masa/);
  assert.match(D.fallo([sal(150, 200)], c), /fondo/);
});

test('la concentración se escribe como en la lección y la menor agua es la de las marcas del vaso', () => {
  const [a, , , d] = labDe().ex;
  assert.equal(D.columnas(a.params).at(-1), '% masa');
  assert.match(a.explain, /toda la disolución/); assert.ok(!/por cada 100 g de agua/.test(a.explain), a.explain);
  assert.match(d.q, /marca el vaso/);
});

test('echar: vale donde se ve el montón, y un toque tembloroso también es un toque', () => {
  assert.equal(D.cae([175, 150], [175, 62]), true, 'soltado dentro del vaso');
  assert.equal(D.cae([300, 150], [175, 62]), true, 'el montón se dibuja sobre el vaso aunque el dedo se salga por un lado');
  assert.equal(D.cae([175, 70], [175, 62]), true, 'un toque que se mueve un poco');
  assert.equal(D.cae([230, 40], [175, 62]), false, 'llevado arriba y al lado: no se echa');
});

test('el cuaderno y la gráfica de cada misión se arman sin huecos', () => {
  for (const x of labDe().ex) {
    const p = x.params, s = G().solve(p), cols = D.columnas(p);
    assert.ok(cols.length >= 4 && cols.length <= 5, `${p.meta}: ${cols.length} columnas`);
    s.ensayos.forEach((_, i) => { const c = D.celdas(s.ensayos, i, p); assert.equal(c.length, cols.length, p.meta); assert.ok(!/undefined|NaN/.test(c.join())); });
    const o = D.grafica(s.ensayos, p), svg = LAB.graficaSVG(o);
    assert.ok(!/undefined|NaN/.test(svg), `${p.meta}: ${svg.slice(0, 200)}`);
    for (const q of o.puntos) assert.ok(q.y >= 0 && q.y <= o.ymax, `${p.meta}: punto fuera (${q.y} de ${o.ymax})`);
    assert.ok((svg.match(/class="lab-reja"/g) || []).length <= 6, `${p.meta}: demasiadas rayas`);
  }
  // Con mucha agua cabe más: el eje crece con los datos.
  const o = D.grafica([sal(150, 300)], mision('m'));
  assert.ok(o.ymax >= 108);
});

test('los dos laboratorios comparten el kit', () => {
  for (const f of ['js/games/lab-pendulo.js', 'js/games/lab-disolucion.js']) {
    const t = read(f);
    assert.match(t, /LAB\.juego\('lab-/, f); assert.match(t, /LAB\.asas\(/, f);
    assert.ok(!/lab-concluye|lab-cuaderno/.test(t), `${f}: el cuaderno y la conclusión los pone el kit`);
  }
});

test('entra a la app: archivo en orden y guía', () => {
  const at = f => html.indexOf(`src="${f}"`);
  assert.ok(at('js/games/lab-disolucion.js') > at('js/games/lab-kit.js'));
  assert.ok(sw.includes("'js/games/lab-disolucion.js'"));
  assert.ok(GUIDES['lab-disolucion']?.length, 'sin guía');
});
