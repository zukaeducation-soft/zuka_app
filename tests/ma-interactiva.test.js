// Preicfes · Matemáticas con manipulación directa (spec 2026-12-03-ma-interactiva): tres lecciones de muestra, cada una con sus
// juegos propios de arrastrar la escena misma (armazones XG.tacto y XG.suelta de js/games/tacto-kit.js) y su propio ambiente.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const html = read('index.html');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const GAMES = get(ctx, 'GAMES'), GUIDES = get(ctx, 'GUIDES'), XPK = get(ctx, 'XPK'), EXPLORA = get(ctx, 'EXPLORA');
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const leccion = id => C.units.flatMap(u => u.lessons).find(l => l.id === id);

const MUESTRA = {
  'icf-ma-lineal-1': ['escalera-unidad', 'historia-quebrada', 'derrite-vela', 'prolonga-recta', 'llave-caudal', 'misma-pendiente', 'lanza-recta'],
  'icf-ma-forma-2': ['cuadrados-vivos', 'llena-cuadrado', 'apoya-escalera', 'cierra-escuadra', 'sube-cumbrera', 'cuerda-diez', 'encaja-viga'],
  'icf-ma-curvas-1': ['arco-vertice', 'pelota-en-t', 'espejo-parabola', 'pies-chorro', 'corral-cuerda', 'abre-curva', 'atrapa-balde'],
};
const ZONA = ['completa-solucion', 'caza-error', 'opcion-examen'];
const MALO = /undefined|NaN|Infinity|\[object/;
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const casos = () => Object.entries(MUESTRA).flatMap(([id, js]) => todo(leccion(id)).filter(e => js.includes(e.game)).map(e => [id, e]));

test('cada lección de muestra: cinco juegos de arrastre y la zona de examen; el sexto y el de movimiento, al gimnasio', () => {
  for (const [id, js] of Object.entries(MUESTRA)) {
    const l = leccion(id);
    assert.equal(l.ex.map(e => e.game).join(), [...js.slice(0, 5), 'completa-solucion', 'caza-error'].join(), id);
    assert.equal(l.gym.map(e => e.game).join(), js.slice(5).join(), id);
    assert.equal(l.simu.map(e => e.game).join(), 'opcion-examen', id);
  }
});

test('ningún juego de la muestra se repite en otra lección del curso', () => {
  const usos = {};
  C.units.forEach(u => u.lessons.forEach(l => [...l.ex, ...(l.gym || []), ...(l.simu || [])].forEach(e => { (usos[e.game] = usos[e.game] || new Set()).add(l.id); })));
  Object.values(MUESTRA).flat().forEach(g => assert.equal(usos[g].size, 1, g));
});

test('son de manipulación directa: armazón tacto o suelta, sin fichas ni botones', () => {
  for (const js of Object.values(MUESTRA)) {
    js.slice(0, 6).forEach(g => assert.equal(GAMES[g].tacto, true, g));
    assert.equal(GAMES[js[6]].suelta, true, js[6]);
    js.forEach(g => { assert.equal(GAMES[g].xp, true, g); assert.ok(GUIDES[g], `guía de ${g}`); });
  }
  const kit = read('js/games/tacto-kit.js');
  assert.ok(!/<button|xg-btn|xp-chip/.test(kit), 'el armazón no dibuja botones ni fichas');
});

test('la respuesta buena gana, el estado inicial no, y la solución es alcanzable con las asas', () => {
  for (const [id, e] of casos()) {
    const g = GAMES[e.game], p = e.params, ini = g.ini(p), sol = g.solve(p);
    assert.equal(g.listo(ini, p), false, `${e.game}: de entrada no se puede comprobar`);
    assert.equal(g.grade(ini, p).ok, false, `${e.game}: el inicio no gana`);
    assert.equal(g.grade(sol, p).ok, true, `${e.game}: la solución gana`);
    assert.ok(!MALO.test(g.grade(ini, p).solution), `${e.game}: texto de la solución`);
    if (!g.tacto) continue;
    for (const m of ctx.xpManijas({ alto: g.alto(p), manijas: g.manijas(p) })) m.ks.forEach((k, i) => {
      assert.ok(sol[k] >= m.mn[i] && sol[k] <= m.mx[i], `${e.game}: ${k} = ${sol[k]} cabe entre ${m.mn[i]} y ${m.mx[i]}`);
      assert.ok(Math.abs((sol[k] - m.mn[i]) / m.ps[i] - Math.round((sol[k] - m.mn[i]) / m.ps[i])) < 1e-9, `${e.game}: ${k} cae en un paso`);
      if (m.limita) assert.ok(m.limita(sol, p), `${e.game}: la solución pasa el límite`);
    });
  }
});

test('la respuesta es única (o las que valen son las que el enunciado acepta)', () => {
  const VARIAS = { 'cuadrados-vivos': 2, 'cuerda-diez': 2 };   // los dos catetos pueden ir en cualquier orden
  for (const [id, e] of casos()) {
    const g = GAMES[e.game], p = e.params;
    if (!g.tacto) continue;
    const ms = ctx.xpManijas({ alto: g.alto(p), manijas: g.manijas(p) }), ejes = ms.flatMap(m => m.ks.map((k, i) => [k, m.mn[i], m.mx[i], m.ps[i]]));
    let n = 0;
    const prueba = (i, v) => {
      if (i === ejes.length) { if (ms.every(m => !m.limita || m.limita(v, p)) && g.grade(v, p).ok) n++; return; }
      const [k, mn, mx, ps] = ejes[i];
      for (let x = mn; x <= mx + 1e-9; x += ps) prueba(i + 1, { ...v, [k]: Math.round(x * 1000) / 1000 });
    };
    prueba(0, g.ini(p));
    assert.equal(n, VARIAS[e.game] || 1, `${e.game}: ${n} respuestas ganan`);
  }
});

test('las escenas se dibujan sin números rotos al empezar, a medio comprobar y al final', () => {
  for (const [id, e] of casos()) {
    const g = GAMES[e.game], p = e.params;
    if (g.tacto) {
      const sol = g.solve(p), ini = g.ini(p), medio = Object.fromEntries(Object.keys(sol).map(k => [k, (ini[k] + sol[k]) / 2]));
      for (const v of [ini, sol, medio]) for (const f of [0, 0.5, 1]) {
        const s = g.dib(v, XPK, p, f, {});
        assert.ok(s.length > 200 && !MALO.test(s), `${e.game} f=${f}: ${(s.match(MALO) || [''])[0]}`);
      }
      for (const m of ctx.xpManijas({ alto: g.alto(p), manijas: g.manijas(p) })) for (const v of [ini, sol]) {
        const [x, y] = m.en(v, p);
        assert.ok(x >= 8 && x <= 332 && y >= 8 && y <= g.alto(p) - 4, `${e.game}: el asa queda dentro del lienzo (${x}, ${y})`);
        assert.ok(!MALO.test((m.cara || (() => ''))(x, y, v, p)), `${e.game}: cara del asa`);
      }
      assert.ok(!MALO.test(g.aviso(ini, p) + g.bien(sol, p) + g.lee(sol, p) + g.vivo(ini, p)), `${e.game}: avisos`);
      assert.ok(g.aviso(ini, p).length > 20 && g.bien(sol, p).length > 20, `${e.game}: el aviso explica`);
    } else {
      assert.ok(p.tiros.length === 3, `${e.game}: tres tiros`);
      for (const t of p.tiros) {
        const a = g.asa(t, p), meta = g.meta(t, p);
        assert.ok(meta >= a.min && meta <= a.max && meta !== a.ini, `${e.game}: la meta ${meta} se alcanza`);
        assert.ok(Math.abs((meta - a.min) / (a.paso || 1) - Math.round((meta - a.min) / (a.paso || 1))) < 1e-9, `${e.game}: la meta cae en un paso`);
        for (const x of [a.ini, meta, a.min, a.max]) for (const f of [0, 0.5, 1]) assert.ok(!MALO.test(g.dib(t, x, XPK, p, f)), `${e.game} x=${x} f=${f}`);
        const [px, py] = a.en(meta, t, p);
        assert.ok(px >= 8 && px <= 332 && py >= 8 && py <= g.alto - 4, `${e.game}: el asa queda dentro (${px}, ${py})`);
        assert.ok(!MALO.test(g.falla(t, a.min === meta ? a.max : a.min, p)) && t.q.length > 20, `${e.game}: aviso del tiro`);
      }
      let s = g.ini(p);
      p.tiros.forEach(t => { s = g.tira(s, g.meta(t, p), p); });
      assert.equal(g.grade(s, p).ok, true, `${e.game}: con los tres tiros justos se gana`);
    }
  }
});

test('lo que se arrastra y lo que se lee coinciden: en() y de() son inversas', () => {
  for (const [id, e] of casos()) {
    const g = GAMES[e.game], p = e.params;
    if (!g.tacto) continue;
    const sol = g.solve(p);
    for (const m of ctx.xpManijas({ alto: g.alto(p), manijas: g.manijas(p) })) {
      const [x, y] = m.en(sol, p), r = [].concat(m.de(x, y, sol, p));
      m.ks.forEach((k, i) => assert.ok(Math.abs(r[i] - sol[k]) < 1e-6, `${e.game}: ${k} vuelve ${r[i]} y era ${sol[k]}`));
    }
  }
});

test('los avisos no regalan la respuesta antes de comprobar', () => {
  for (const [id, e] of casos()) {
    const g = GAMES[e.game], p = e.params;
    if (!g.tacto) continue;
    const sol = g.solve(p), vivo = g.vivo(g.ini(p), p);
    assert.ok(e.hint.length > 40 && e.explain.length > 40, `${e.game}: pista y explicación`);
    Object.values(sol).forEach(x => assert.ok(!new RegExp(`(^|[^\\d.])${String(x).replace('.', '\\.')}([^\\d.]|$)`).test(e.hint.replace(/\$[^$]*\$/g, m => m)) || String(x).length < 2 || e.q.includes(`**${x}**`), `${e.game}: la pista dice ${x}`));
    assert.ok(typeof vivo === 'string');
  }
});

test('cada lección de muestra tiene su ambiente propio en la hoja de estilos, en los dos temas', () => {
  const css = read('css/explora.css');
  for (const id of Object.keys(MUESTRA)) {
    assert.ok(css.includes(`[data-leccion="${id}"]`), `ambiente de ${id}`);
    assert.ok(new RegExp(`\\[data-theme="light"\\][^{]*\\[data-leccion="${id}"\\]`).test(css), `ambiente claro de ${id}`);
  }
  assert.ok(/prefers-reduced-motion[^}]*\{[^}]*xt-/.test(css.replace(/\n/g, ' ')) || !/xt-[a-z]+ *\{[^}]*animation/.test(css), 'con «reducir movimiento» nada late');
});

test('la explicación de cada lección de muestra se toca sobre el dibujo: «Tu turno» con asas en la figura', () => {
  for (const id of Object.keys(MUESTRA)) {
    const pasos = EXPLORA[id].pasos.filter(s => s.tipo !== 'muestra' && s.tipo !== 'cierre' && s.tipo !== 'juego');
    const enFigura = pasos.filter(s => s.tipo === 'dibujo' && (s.manijas || []).some(m => m.en));
    assert.ok(enFigura.length >= 3, `${id}: ${enFigura.length} pasos con asas sobre la figura`);
    assert.ok(pasos.filter(s => s.tipo === 'fichas').length <= 2, `${id}: casi sin fichas`);
  }
});

test('los archivos nuevos vienen con la app y van después de su armazón', () => {
  const pos = f => html.indexOf(`src="js/games/${f}"`);
  assert.ok(pos('tacto-kit.js') > pos('figura-kit.js'));
  ['pendiente-tacto.js', 'pitagoras-tacto.js', 'trayectoria-tacto.js'].forEach(f => { assert.ok(pos(f) > pos('tacto-kit.js'), f); assert.ok(!read(`js/games/${f}`).startsWith("'use strict'")); });
  ['tacto-kit.js', 'pendiente-tacto.js', 'pitagoras-tacto.js', 'trayectoria-tacto.js'].forEach(f => assert.ok(!/#[0-9a-fA-F]{3,6}\b/.test(read(`js/games/${f}`)), `${f}: sin colores fijos`));
});
