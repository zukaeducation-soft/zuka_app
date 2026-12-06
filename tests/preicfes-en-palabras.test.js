// Preicfes · Inglés · mundo base «Everyday Words» (spec 2026-12-01-preicfes-en-palabras): vocabulario de todos los días para quien
// no sabe inglés, entre «Primeros Pasos» y «El Verbo Paso a Paso». Instrucciones en español; textos en inglés muy sencillo.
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
const XP = get(ctx, 'XP'), XPK = get(ctx, 'XPK'), EW = get(ctx, 'EW'), xpRuta = get(ctx, 'xpRuta'), xpTramo = get(ctx, 'xpTramo');
const U = C.units.find(u => u.world === 'icf-en-palabras');
const IDS = [1, 2, 3, 4].map(n => `icf-en-palabras-${n}`);
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const retos = () => get(ctx, 'GYM_RETOS').filter(r => /^gym-i-palabras/.test(r.id));
const usos = () => [...U.lessons.flatMap(todo), ...retos().flatMap(r => r.steps.map(s => s.ex))];
const propios = () => usos().filter(e => e.game.startsWith('ew-'));
const ESPAÑOL = /[áéíóúñ¿¡]|\b(el|la|los|las|que|de|una?|con|por|para|no|se|es|su|qué|mira|busca|y|del|al|puedes|toca|arrastra|queda|cada|traduce|esta|frase|dilo|en)\b/i;

test('el mundo va entre «Primeros Pasos» y los verbos, con sus cuatro lecciones, lámina y evaluación', () => {
  assert.ok(U, 'falta el mundo');
  const en = C.units.filter(u => u.block === 'ingles').map(u => u.world);
  assert.equal(en.slice(0, 5).join(), 'icf-en-base,icf-en-palabras,icf-en-verbos,icf-en-modales,icf-en-avisos');
  assert.equal(U.title, 'Everyday Words');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.equal(U.lessons.map(l => l.title).join('|'), 'Food and shopping|My body and health|Clothes and weather|Town, travel and free time');
  assert.ok(get(ctx, 'WORLDS')['icf-en-palabras'].art.includes('data-style="neon"'));
  assert.equal(U.exam.items.length, 12);
});

test('la ruta: cada lección recuerda la anterior', () => {
  assert.equal(EXPLORA[IDS[0]].amplia.conecta, 'icf-en-base-4');
  IDS.slice(1).forEach((id, i) => assert.equal(EXPLORA[id].amplia.conecta, IDS[i], id));
});

// Desde el 2026-12-05 (spec 2026-12-05-ingles-idiomas) las lecciones son ejercicios cortos de idioma (los revisa
// tests/en-idioma.test.js); los juegos propios «ew-» que quedan son los del gimnasio.
test('cada lección: doce ejercicios de idioma, dos en el gimnasio y la A–D; las palabras con dibujos', () => {
  for (const l of U.lessons) {
    assert.equal(l.ex.length, 12, l.id);
    assert.equal(l.gym.length, 2, l.id);
    assert.ok(todo(l).every(e => /^en-/.test(e.game) || e.game === 'opcion-examen'), `${l.id}: quedan juegos de lectura`);
    assert.ok(l.ex.some(e => e.game === 'en-imagen' || (e.game === 'en-parejas' && e.params.pares.some(p => String(p[1]).startsWith('dib:')))), `${l.id}: sin dibujos`);
  }
});

test('instrucciones, pistas, explicaciones y avisos de los ejercicios van en español', () => {
  for (const e of usos()) for (const t of [e.q, e.hint, e.explain, e.params.bien, ...(e.params.mira ? Object.values(e.params.mira) : [])].filter(Boolean)) assert.ok(ESPAÑOL.test(t), `${e.game}: «${t}»`);
  for (const id of IDS) for (const p of EXPLORA[id].pasos) for (const t of [p.pista].filter(Boolean)) assert.ok(t.split(' ').length >= 3, `${id}: «${t}»`);
});

// Todas las posiciones de las manijas.
const posiciones = (g, p) => g.manijas(p).reduce((out, m) => {
  for (const [i, k] of [].concat(m.k).entries()) {
    const mn = [].concat(m.min)[i] ?? m.min, mx = [].concat(m.max)[i] ?? m.max, paso = [].concat(m.paso)[i] ?? m.paso;
    out = out.flatMap(o => Array.from({ length: Math.round((mx - mn) / paso) + 1 }, (_, n) => ({ ...o, [k]: mn + n * paso })));
  }
  return out;
}, [g.ini(p)]);

test('juegos propios: puros, con guía, sin huecos y con avisos', () => {
  for (const e of propios()) {
    const g = GAMES[e.game], p = e.params, s = g.solve(p);
    assert.ok(g.xp && GUIDES[e.game], `${e.game} sin guía`);
    assert.equal(g.grade(s, p).ok, true, e.game);
    assert.equal(g.grade(g.ini(p), p).ok, false, e.game);
    assert.ok(!/undefined|NaN/.test(g.grade(s, p).solution), `${e.game}: ${g.grade(s, p).solution}`);
    for (const [k] of p.pics || []) assert.ok(EW.DIB[k], `${e.game}: sin dibujo ${k}`);
    for (const l of [p.items, p.productos, p.lugares, p.prendas, p.destinos].filter(l => Array.isArray(l?.[0]))) for (const [k] of l) assert.ok(EW.DIB[k], `${e.game}: sin dibujo ${k}`);
    for (const k of p.puntos || []) assert.ok(EW.PUNTO[k], `${e.game}: sin punto ${k}`);
    if (p.pics) assert.equal(p.pics.length, p.fichas.length, e.game);
    if (e.game === 'ew-canasta') { assert.equal(p.meta.length, p.items.length); assert.equal(p.mira.length, p.items.length); assert.ok(p.meta.every(n => n >= 0 && n <= 6)); }
    if (e.game === 'ew-pinta') { assert.equal(p.meta.length, p.prendas.length); assert.ok(p.meta.every(m => EW.TINTAS.includes(m))); }
    if (!g.figura) continue;
    const buenas = posiciones(g, p).filter(v => g.grade(v, p).ok).length;
    assert.equal(buenas, e.game === 'ew-pastillas' ? 2 : 1, `${e.game}: ${buenas} respuestas`);
    for (const v of [g.ini(p), s]) for (const f of [0, 0.5, 1]) assert.ok(!/NaN|undefined|Infinity|(width|height|r)="-/.test(g.dib(v, XPK, p, f)), `${e.game} ${f}`);
    for (const v of posiciones(g, p).filter(v => !g.grade(v, p).ok).slice(0, 80)) assert.ok(!/undefined|NaN/.test(g.aviso(v, p)), `${e.game}: aviso`);
    assert.ok(!/undefined|NaN/.test(g.bien(s, p)), `${e.game}: bien`);
  }
});

test('las escenas no dicen la respuesta mientras se responde', () => {
  for (const e of propios()) {
    const g = GAMES[e.game], p = e.params;
    if (!g.figura) continue;
    assert.ok(!/ahí es|así es|obedeció|ahí no|así no/.test(g.dib(g.solve(p), XPK, p, 0)), e.game);
    if (e.game === 'ew-mapa') assert.ok(!/museum|museo/.test(g.dib(g.ini(p), XPK, p, 0)), 'el museo no está marcado');
  }
});

test('las cuentas: horas de las tomas y la ruta del mapa', () => {
  for (const e of usos().filter(e => e.game === 'ew-pastillas')) {
    const p = e.params;
    assert.equal(p.meta.join(), [p.inicio + p.cada, p.inicio + 2 * p.cada].join());
  }
  // Desde el terminal (1, 0) mirando arriba: dos cuadras, izquierda y una cuadra.
  assert.equal(JSON.stringify(GAMES['ew-mapa'].solve({ meta: { x: 0, y: 2 }, lugar: 'el museo' })), '{"x":0,"y":2}');
});

// Los ejemplos de la explicación no calcan lo que piden los ejercicios.
test('la explicación no regala las respuestas', () => {
  const calcos = {
    'icf-en-palabras-1': ['I need an apple', 'some bananas', 'bag of potatoes', 'How much are the eggs', 'Can I have a coffee', 'three apples', 'four eggs'],
    'icf-en-palabras-2': ['My feet hurt.', 'His head hurts', 'She has a fever', 'every eight hours', 'Raise your right arm', 'Bend your left knee', 'left hand on your head'],
    'icf-en-palabras-3': ['cold and rainy', 'green sweater', 'black trousers', 'brown jacket', 'red umbrella', 'yellow T-shirt', 'pink cap', 'blue shorts', 'white sandals'],
    'icf-en-palabras-4': ['plays the guitar', 'half past five', 'twelve thousand', 'number fourteen', 'between the library', 'carries a tray', 'drives a tractor', 'next to the bakery'],
  };
  // Lo que piden los ejercicios de idioma (2026-12-05).
  const idioma = {
    'icf-en-palabras-1': ['a bottle of milk and some rice', 'an apple and some eggs', 'bread and an apple', 'the rice is cheap today', 'chicken with salad', 'a glass of juice', 'how much is the milk'],
    'icf-en-palabras-2': ['i am sick and i have a fever', 'my tooth hurts', 'my ears hurt', 'my head hurts today', 'every six hours', 'raise your right hand', 'right eye with your left hand', 'my left knee hurts'],
    'icf-en-palabras-3': ['red t-shirt', 'my jacket is black', 'hot and sunny', 'cold and rainy today', 'put on my socks', 'put on your jacket', 'so i put on my jacket'],
    'icf-en-palabras-4': ['the bank is next to the museum', 'the library is next to the bank', 'go straight on and turn left', "leaves at seven o'clock", 'play football in the park', 'the church is on the square', 'where is the library'],
  };
  for (const id of IDS) calcos[id].push(...idioma[id]);
  for (const id of IDS) {
    const t = JSON.stringify(EXPLORA[id].pasos).toLowerCase();
    for (const c of calcos[id]) assert.ok(!t.includes(c.toLowerCase()), `${id}: «${c}»`);
  }
});

// Cada palabra inglesa que se pide en un ejercicio ya salió en la explicación (de esta lección o de una anterior del mundo).
test('ningún ejercicio llega antes de enseñar sus palabras', () => {
  const norm = s => String(s).toLowerCase().replace(/[^a-z' ]+/g, ' ');
  const inglesas = e => {
    const p = e.params;
    if (['genero-o-cita', 'ew-silueta', 'ew-letreros'].includes(e.game)) return p.fichas;
    if (e.game === 'llena-hueco' || e.game === 'ew-frase') return p.fichas.filter((_, i) => p.va[i] != null);
    if (e.game === 'ew-atiende') return p.fichas;
    if (e.game === 'ew-oficios') return p.tarjetas.map(t => t.replace(/^The /, ''));
    if (e.game === 'pasos-del-proceso') return p.tiras;
    if (e.game === 'ew-clima') return [p.frase];
    // Ejercicios de idioma: las palabras de las parejas y la del dibujo.
    if (e.game === 'en-parejas') return p.pares.map(x => x[0]);
    if (e.game === 'en-imagen') return [p.palabra];
    return [];
  };
  let sabidas = '';
  for (const l of U.lessons) {
    const def = EXPLORA[l.id], r = xpRuta(l), partes = [r.clip, ...r.more].map(c => xpTramo(def, c.xp));
    let k = 0, texto = sabidas;
    const hasta = n => norm(JSON.stringify(def.pasos.slice(0, n + 1).filter(p => p.tipo === 'muestra').map(p => [p.paras, p.momentos.map(m => [m.dice, m.v?.r, m.v?.t])])));
    // Las partes terminan donde empiezan sus ejercicios: `after` dice cuántos van antes de cada una.
    const antes = r.ex.map((_, i) => r.more.filter(m => m.after <= i).length);
    r.ex.forEach((e, i) => {
      k = Math.min(antes[i], partes.length - 1);
      texto = `${sabidas} ${hasta(partes[k][1])}`;
      const palabras = new Set(texto.split(/\s+/));
      for (const frase of inglesas(e)) for (const w of norm(frase).split(/\s+/).filter(Boolean)) {
        assert.ok(palabras.has(w) || palabras.has(`${w}s`) || palabras.has(w.replace(/s$/, '')), `${l.id} ${e.game}: «${w}» sin enseñar`);
      }
    });
    sabidas += ` ${hasta(def.pasos.length - 1)}`;
  }
});

test('los «Tu turno» dibujados o con fichas no nacen cumplidos y la práctica del examen es la única A–D', () => {
  for (const id of IDS) {
    const L = EXPLORA[id], ex = L.caps.length - 2;
    for (const p of L.pasos) {
      if (p.tipo !== 'muestra' && p.cap !== ex) assert.ok(!(p.letras || []).length, `${id}: «${p.texto}» trae opciones con letras`);
      if (p.modo === 'margen') { assert.equal(new Set(p.meta).size, p.meta.length, p.texto); assert.ok(p.meta.some((m, i) => m !== i), `${id}: «${p.texto}» se resuelve en orden`); }
      if (p.tipo !== 'cierre') assert.equal(XP[p.tipo].ok(XP[p.tipo].ini(p), p), false, p.texto);
    }
  }
});

// Desde el 2026-12-05 la evaluación mezcla, por lección, una pregunta A–D sobre otro texto con ejercicios de idioma nuevos
// (los revisa tests/en-idioma.test.js).
test('la evaluación usa otro texto: una pregunta A–D por lección, las letras repartidas, y lo demás de idioma', () => {
  const textos = U.lessons.flatMap(todo).filter(e => e.params.doc).map(e => e.params.doc.id), ev = U.exam.items;
  const ad = ev.filter(it => it.ex.game === 'pregunta-examen');
  assert.ok(ad.every(it => !textos.includes(it.ex.params.doc.id)));
  assert.ok(ev.every(it => it.ex.game === 'pregunta-examen' || /^en-/.test(it.ex.game)));
  for (const id of IDS) assert.equal(ad.filter(it => it.lesson === id).length, 1, id);
  assert.equal(new Set(ad.map(it => it.ex.params.answer)).size, 4, 'ABCD');
});

test('el gimnasio tiene un reto de Fuerza y uno de Élite', () => {
  assert.equal(retos().map(r => r.level).sort().join(), '2,3');
});
