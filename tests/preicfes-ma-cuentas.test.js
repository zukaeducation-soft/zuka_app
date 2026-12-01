// Preicfes · Matemáticas · mundo «Cuentas desde Cero» (spec 2026-12-01-preicfes-ma-cuentas): primero de la ruta, antes de
// «Operar sin Miedo». Tres lecciones muy detalladas, veinte juegos propios (prefijo mc-) que no dicen la respuesta antes de
// comprobar, y las cuentas de todo lo que se pregunta revisadas por el computador.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const all = require('./load').enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes'), EXPLORA = get(ctx, 'EXPLORA'), GAMES = get(ctx, 'GAMES'), GUIDES = get(ctx, 'GUIDES');
const XPK = get(ctx, 'XPK');
const U = C.units.find(u => u.world === 'icf-ma-cuentas');
const IDS = ['icf-ma-cuentas-1', 'icf-ma-cuentas-2', 'icf-ma-cuentas-3'];
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const usos = () => [...U.lessons.flatMap(todo), ...U.exam.items.map(i => i.ex),
  ...get(ctx, 'GYM_RETOS').filter(r => /^gym-i-mc-/.test(r.id)).flatMap(r => r.steps.map(s => s.ex))].filter(e => e.game.startsWith('mc-'));

test('el mundo abre Matemáticas, con las tres lecciones del temario, su lámina y su evaluación', () => {
  assert.ok(U, 'falta el mundo');
  assert.equal(C.units.find(u => u.block === 'matematicas'), U, 'va primero en Matemáticas');
  assert.equal(U.title, 'Cuentas desde Cero');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.equal(U.lessons.map(l => l.title).join('|'), 'Valor posicional|Operar por partes|Múltiplos, divisores y primos');
  assert.ok(!C.soon.some(s => s.world === 'icf-ma-cuentas'), 'ya no sale «En preparación»');
  assert.ok(get(ctx, 'WORLDS')['icf-ma-cuentas'].art.includes('data-style="neon"'));
  assert.equal(U.exam.items.length, 9);
});

test('cada lección: cinco juegos y la zona de examen; dos más y uno en movimiento en el gimnasio', () => {
  for (const l of U.lessons) {
    assert.equal(l.ex.length, 7, l.id);
    assert.equal(l.gym.length, 3, l.id);
    assert.equal(l.gym.filter(e => e.params.tiros).length, 1, `${l.id}: uno en movimiento`);
    assert.equal(l.simu.length, 1, l.id);
  }
});

test('la ruta: empieza desde cero, cada lección recuerda la anterior y «Operar sin Miedo» recuerda las cuentas', () => {
  assert.equal(EXPLORA['icf-ma-cuentas-1'].amplia.conecta, null);
  IDS.slice(1).forEach((id, i) => assert.equal(EXPLORA[id].amplia.conecta, IDS[i], id));
  assert.equal(EXPLORA['icf-ma-base-1'].amplia.conecta, 'icf-ma-cuentas-2');
  for (const id of IDS) {
    const L = EXPLORA[id], ex = L.caps.length - 2;
    assert.ok(L.detalle && L.caps.length >= 14, `${id}: ${L.caps.length} capítulos`);
    for (const p of L.pasos) if (p.tipo === 'hoja' && p.cap !== ex) assert.fail(`${id}: «${p.texto}» es una A–D fuera del examen`);
  }
});

// Todas las posiciones de las manijas.
const posiciones = (g, p) => g.manijas(p).reduce((out, m) => {
  for (const [i, k] of [].concat(m.k).entries()) {
    const mn = [].concat(m.min)[i] ?? m.min, mx = [].concat(m.max)[i] ?? m.max, paso = [].concat(m.paso)[i] ?? m.paso;
    out = out.flatMap(o => Array.from({ length: Math.round((mx - mn) / paso) + 1 }, (_, n) => ({ ...o, [k]: mn + n * paso })));
  }
  return out;
}, [g.ini(p)]);

test('juegos propios: veinte, puros, con guía y sin números rotos', () => {
  const l = usos();
  assert.equal(new Set(l.map(e => e.game)).size, 20);
  for (const e of l) {
    const g = GAMES[e.game], p = e.params, s = g.solve(p);
    assert.ok(g.xp && GUIDES[e.game], `${e.game} sin guía`);
    assert.equal(g.grade(s, p).ok, true, e.game);
    assert.equal(g.grade(g.ini(p), p).ok, false, e.game);
    assert.ok(!/undefined|NaN/.test(g.grade(s, p).solution), e.game);
    if (g.figura) {
      assert.equal(posiciones(g, p).filter(v => g.grade(v, p).ok).length, 1, `${e.game}: una sola respuesta`);
      for (const v of [g.ini(p), s]) for (const f of [0, 0.5, 1]) assert.ok(!/NaN|undefined|Infinity|(width|height|r)="-/.test(g.dib(v, XPK, p, f)), `${e.game} ${f}`);
      for (const v of posiciones(g, p).filter(v => !g.grade(v, p).ok).slice(0, 60)) assert.ok(!/undefined|NaN/.test(g.aviso(v, p)), `${e.game}: aviso`);
    }
    if (g.rotula) for (const v of [g.ini(p), s]) assert.ok(!/NaN|undefined/.test(g.fondo(XPK, p, 0)), e.game);
    if (g.tiros) for (const t of p.tiros) {
      const o = g.perilla(t, p), m = g.meta(t, p);
      assert.ok(Number.isInteger(m) && m > o.min && m <= o.max, `${e.game}: ${t.q}`);
      for (let v = o.min; v <= o.max; v++) assert.ok(!/NaN|undefined/.test(g.dib(t, v, XPK, p, 1) + g.falla(t, v, p)), `${e.game} ${v}`);
    }
  }
});

test('ningún juego dice la respuesta mientras se responde', () => {
  for (const e of usos()) {
    const g = GAMES[e.game], p = e.params;
    if (e.game === 'mc-ubica') assert.ok(!g.dib(g.ini(p), XPK, p, 0).includes(`>${p.meta}<`), 'el sitio no está rotulado');
    if (e.game === 'mc-billetes') assert.ok(!/cada uno/.test(g.dib(g.ini(p), XPK, p, 0)));
    if (e.game === 'mc-ruedas') assert.ok(!/se formó/.test(g.dib(g.ini(p), XPK, p, 0)));
    if (e.game === 'mc-empaca') assert.ok(!/paquetes:/.test(g.dib(g.ini(p), XPK, p, 0)));
    if (e.game === 'mc-cintas') assert.ok(!/trozos:|resto/.test(g.dib(g.solve(p), XPK, p, 0)));
  }
});

// Cada respuesta escrita en los datos se vuelve a calcular aquí.
const num = s => Number(String(s).replace(/\s/g, ''));
const primo = n => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every(d => n % d);
test('las cuentas: lo que dicen los datos es lo que da la matemática', () => {
  for (const e of usos()) {
    const p = e.params, g = e.game;
    if (g === 'mc-bloques') assert.equal(p.metas.join(), [p.c, p.d, p.u, 100 * p.c + 10 * p.d + p.u].join());
    if (g === 'mc-vale') {
      const cifras = String(num(p.n));
      p.et.forEach((t, i) => { const c = t.match(/\d/)[0], k = cifras.indexOf(c); assert.equal(num(p.metas[i]), Number(c) * 10 ** (cifras.length - 1 - k), t); });
    }
    if (g === 'mc-areas') assert.equal(p.metas.map(num).join(), [p.a * (p.b - p.b % 10), p.a * (p.b % 10), p.a * p.b].join());
    if (g === 'mc-resta') {
      const d = Math.floor(p.a / 10), u = p.a % 10, bd = Math.floor(p.b / 10), bu = p.b % 10;
      assert.ok(u < bu, 'tiene que prestar');
      assert.equal(p.metas.map(num).join(), [d - 1, u + 10, d - 1 - bd, u + 10 - bu].join());
    }
    if (g === 'mc-suma') {
      const A = [...String(p.a)].map(Number), B = [...String(p.b)].map(Number);
      const u = A[2] + B[2], d = A[1] + B[1] + (u > 9), c = A[0] + B[0] + (d > 9);
      assert.equal(p.metas.map(num).join(), [+(u > 9), +(d > 9), c, d % 10, u % 10].join());
    }
    if (g === 'mc-billetes') assert.equal(p.total % p.n, 0);
    if (g === 'mc-area-pedida') assert.ok(p.meta % p.a === 0 && p.meta / p.a <= p.max);
    if (g === 'mc-empaca') assert.ok(Math.floor(p.n / p.k) <= p.max);
    if (g === 'mc-primas') { assert.equal(p.metas.reduce((a, x) => a * x, 1), p.n); assert.ok(p.metas.every(x => primo(+x))); }
    if (g === 'mc-criba') assert.equal(p.nums.filter(n => !primo(n)).join(), '1,25,35,49');
    if (g === 'mc-ubica') assert.equal((p.meta - p.min) % p.paso, 0);
  }
  const por = g => U.lessons.flatMap(todo).find(e => e.game === g).params;
  assert.equal(por('mc-redondea').n, 4372);
  assert.equal(GAMES['mc-redondea'].solve(por('mc-redondea')).r, 4400);
  assert.equal(JSON.stringify(GAMES['mc-canjea'].solve(por('mc-canjea'))), '{"a":2,"b":1}');
  assert.equal(JSON.stringify(GAMES['mc-billetes'].solve(por('mc-billetes'))), '{"d":2,"u":3}');
  assert.equal(GAMES['mc-cintas'].solve(por('mc-cintas')).s, 14);
  const tiros = por('mc-lanza-redondeo').tiros;
  assert.equal(tiros.map(t => Math.round(t.n / t.a) * t.a).join(), '70,400,300');
});

test('la fichas primas valen en cualquier orden', () => {
  const g = GAMES['mc-primas'], p = U.lessons[2].ex.find(e => e.game === 'mc-primas').params;
  const q = l => ({ q: l.map(x => [x]) });
  assert.equal(g.grade(q(['7', '2', '3', '2']), p).ok, true);
  assert.equal(g.grade(q(['4', '3', '7', '2']), p).ok, false);
  assert.equal(g.grade(q(['2', '2', '2', '7']), p).ok, false);
});

test('claves de las preguntas A–D', () => {
  const de = (l, i) => l[i];
  const ad = [...U.lessons.flatMap(l => l.simu), ...U.exam.items.map(i => i.ex).filter(e => e.game === 'opcion-examen')];
  assert.equal(ad.map(e => de(e.params.options, e.params.answer)).join('|'), 'cuatrocientos ocho mil sesenta|5|12|27 000|12|53');
});
