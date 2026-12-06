// Preicfes · Inglés · mundo «Advice, Rules and If» (spec 2026-12-01-preicfes-en-modales): consejo y obligación, condición y
// resultado, y voz pasiva, entre «El Verbo Paso a Paso» y «Avisos y Vocabulario». Instrucciones en español; textos en inglés.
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
const XP = get(ctx, 'XP'), XPK = get(ctx, 'XPK'), MD = get(ctx, 'MD'), xpRuta = get(ctx, 'xpRuta'), xpTramo = get(ctx, 'xpTramo');
const U = C.units.find(u => u.world === 'icf-en-modales');
const IDS = [1, 2, 3].map(n => `icf-en-modales-${n}`);
const todo = l => [...l.ex, ...(l.gym || []), ...(l.simu || [])];
const retos = () => get(ctx, 'GYM_RETOS').filter(r => /^gym-i-modales/.test(r.id));
const usos = () => [...U.lessons.flatMap(todo), ...retos().flatMap(r => r.steps.map(s => s.ex))];
const propios = () => usos().filter(e => e.game.startsWith('md-'));
const ESPAÑOL = /[áéíóúñ¿¡]|\b(el|la|los|las|que|de|una?|con|por|para|no|se|es|su|qué|mira|busca|y|del|al|puedes|toca|arrastra|queda|cada|esta|frase|traduce|escucha|completa|lee|responde|dilo|voz|parejas)\b/i;

test('el mundo va entre los verbos y los avisos, con sus tres lecciones, lámina y evaluación', () => {
  assert.ok(U, 'falta el mundo');
  const en = C.units.filter(u => u.block === 'ingles').map(u => u.world);
  assert.equal(en.indexOf('icf-en-modales'), en.indexOf('icf-en-verbos') + 1);
  assert.equal(en.indexOf('icf-en-avisos'), en.indexOf('icf-en-modales') + 1);
  assert.equal(U.title, 'Advice, Rules and If');
  assert.equal(U.lessons.map(l => l.id).join(), IDS.join());
  assert.equal(U.lessons.map(l => l.title).join('|'), 'Should and have to|If and will|It is made');
  assert.ok(get(ctx, 'WORLDS')['icf-en-modales'].art.includes('data-style="neon"'));
  assert.ok(U.exam.items.length >= 9, 'evaluación');
});

test('la ruta: cada lección recuerda la anterior y los avisos recuerdan este mundo', () => {
  assert.equal(EXPLORA[IDS[0]].amplia.conecta, 'icf-en-verbos-3');
  IDS.slice(1).forEach((id, i) => assert.equal(EXPLORA[id].amplia.conecta, IDS[i], id));
  assert.equal(EXPLORA['icf-en-avisos-1'].amplia.conecta, IDS[2]);
});

// Desde la spec 2026-12-05-ingles-idiomas las lecciones son de ejercicios cortos de idioma (el reparto lo revisa
// tests/en-idioma.test.js); los juegos propios md- siguen en el gimnasio.
test('las lecciones son de ejercicios de idioma, cada una con su estructura y su texto; desde el 2026-12-05 el gimnasio también es de idioma', () => {
  const forma = { 'icf-en-modales-1': /\b(have to|has to|don't have to|mustn't|should|shouldn't)\b/i, 'icf-en-modales-2': /\b(if|will|won't|might)\b/i,
    'icf-en-modales-3': /\b(is|are|was|were|be) (made|wrapped|roasted|served|opened|allowed|sold|grown)\b/i };
  for (const l of U.lessons) {
    assert.ok(l.ex.every(e => e.game.startsWith('en-')), l.id);
    const frases = l.ex.filter(e => e.game === 'en-arma').map(e => e.params.frase);
    assert.ok(frases.filter(f => forma[l.id].test(f)).length >= 3, `${l.id}: pocas frases con su estructura`);
  }
  assert.equal(new Set(U.lessons.map(l => l.ex.find(e => e.game === 'en-lee').params.texto.t)).size, 3);
});

test('instrucciones, pistas, explicaciones y avisos de los ejercicios van en español', () => {
  for (const e of usos()) for (const t of [e.q, e.hint, e.explain, e.params.bien, e.params.falta, ...(e.params.mira ? Object.values(e.params.mira) : [])].filter(Boolean)) assert.ok(ESPAÑOL.test(t), `${e.game}: «${t}»`);
});

// Todas las respuestas posibles de los juegos propios de estado cerrado.
const combos = (n, vals) => Array.from({ length: n }).reduce(out => out.flatMap(o => vals.map(v => [...o, v])), [[]]);
const ESTADOS = {
  'md-medidor': p => combos(p.oraciones.length, [0, 1, 2, 3, 4]).map(v => ({ v })),
  'md-seguridad': p => combos(p.oraciones.length, [0, 1, 2, 3]).map(v => ({ v })),
  'md-puertas': p => combos(p.casos.length, [-1, 0, 1]).map(a => ({ a })),
  'md-interruptor': p => combos(p.interruptores.length, [0, 1]).map(on => ({ on })),
  'md-camino': p => combos(p.cruces.length, [-1, 0, 1]).map(c => ({ c })),
};

test('juegos propios: puros, con guía, una sola respuesta, sin nacer resueltos y con un aviso por pieza', () => {
  for (const e of propios()) {
    const g = GAMES[e.game], p = e.params, s = g.solve(p);
    assert.ok(g.xp && GUIDES[e.game], `${e.game} sin guía`);
    assert.equal(g.grade(s, p).ok, true, e.game);
    assert.equal(g.grade(g.ini(p), p).ok, false, e.game);
    assert.equal(g.listo(g.ini(p), p), false, `${e.game} nace listo`);
    assert.equal(g.listo(s, p), true, e.game);
    assert.ok(!/undefined|NaN|\[object/.test(g.grade(s, p).solution), `${e.game}: ${g.grade(s, p).solution}`);
    if (ESTADOS[e.game]) assert.equal(ESTADOS[e.game](p).filter(x => g.grade(x, p).ok).length, 1, `${e.game}: varias respuestas`);
    for (const l of p.letreros || []) assert.ok(MD.DIB[l.dib], `sin dibujo ${l.dib}`);
    if (p.oraciones) { assert.equal(p.meta.length, p.oraciones.length); assert.equal(p.mira.length, p.oraciones.length); assert.notEqual(p.meta.join(), [...p.meta].sort().join(), `${e.game}: en orden`); }
    if (p.casos) { assert.equal(p.va.length, p.casos.length); assert.equal(p.mira.length, p.casos.length); assert.ok(new Set(p.va).size === 2); }
    if (p.cruces) { assert.equal(p.mira.length, p.cruces.length); assert.ok(new Set(p.cruces.map(x => x.va)).size === 2, 'siempre la misma rama'); }
    if (e.game === 'md-interruptor') {
      assert.equal(p.mira.length, p.interruptores.length);
      for (const q of p.quiero) assert.equal(p.interruptores.filter(x => x.efecto === q).length, 1, q);
    }
    if (e.game === 'md-tapa') assert.equal(p.va.length, p.n);
    if (e.game === 'md-fabrica') assert.equal(p.va.filter(v => v != null).length, p.estaciones);
    if (e.game === 'md-frente') assert.equal(p.va.filter(v => v != null).length, p.activas.length * 3);
    if (e.game === 'md-consejo') assert.equal(p.va.filter(v => v != null).length, p.personas.length);
  }
});

// Lo que condiciona un interruptor y lo que se une en las mitades está en el texto.
test('las condiciones de las causas salen del texto', () => {
  for (const e of [...U.lessons[1].ex, ...propios()].filter(x => x.params.doc)) {
    const t = e.params.doc.paras.join(' ').toLowerCase();
    if (e.game === 'md-interruptor') for (const x of e.params.interruptores) assert.ok(t.includes(`if ${x.si}, ${x.efecto}`), `${x.si} → ${x.efecto}`);
    if (e.game === 'md-mitades') e.params.tarjetas.forEach((c, i) => assert.ok(t.includes(`${c} ${e.params.destinos[e.params.va[i]]}`.toLowerCase()), c));
  }
});

// El inglés que un juego pide leer o armar.
const pide = e => {
  const p = e.params;
  if (e.game.startsWith('en-')) return [];
  const out = [...(p.casos || []), ...(p.cruces || []).flatMap(x => [x.antes, ...x.ramas]), ...(p.tiras || []), ...(p.destinos || [])];
  if (p.oraciones) out.push(...p.oraciones);
  for (const l of p.letreros || []) out.push(l.antes, l.despues);
  for (const [, t] of p.personas || []) out.push(t);
  for (const x of p.interruptores || []) out.push(x.si, x.efecto);
  for (const a of p.activas || []) out.push(a.quien, a.hace, a.que);
  if (p.lineas) out.push(...p.lineas.flat());
  if (p.texto) out.push(p.texto.replace(/\|/g, ''));
  if (e.game !== 'dice-deduce' && e.game !== 'sella-parrafo' && p.fichas) out.push(...p.fichas);
  if (e.game === 'dice-deduce' || e.game === 'sella-parrafo') out.push(...(p.fichas || p.tarjetas));
  if (e.game === 'md-mitades') out.push(...p.tarjetas);
  return out;
};
// Palabras en inglés (sin nombres propios ni los rótulos en español entre « »).
const NOMBRES = new Set('valentina nelson julian sofia diego ana mateo laura nico sara tomas lina pablo rocio mariana ortiz diaz mr mrs monday friday blue luis julia'.split(' '));
const palabras = s => String(s).replace(/«|»/g, ' ').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/’/g, "'").split(/[^a-z']+/).map(w => w.replace(/^'+|'+$/g, '').replace(/'s$/, '')).filter(w => w && !NOMBRES.has(w));
const textoDe = (def, hasta) => def.pasos.slice(0, hasta + 1).flatMap(p => [p.texto, p.idea, JSON.stringify(p.paras || p.en?.paras || ''), ...(p.fichas || []), ...(p.rotulos || []),
  ...(p.momentos || []).flatMap(m => [m.dice, m.v?.r, m.v?.c, m.v?.e, m.v?.q, m.v?.h, m.v?.o]), JSON.stringify(p.en?.v || '')]).join(' ');
const ANTERIORES = ['icf-en-base-1', 'icf-en-base-2', 'icf-en-base-3', 'icf-en-base-4', 'icf-en-palabras-1', 'icf-en-palabras-2', 'icf-en-palabras-3', 'icf-en-palabras-4', 'icf-en-verbos-1', 'icf-en-verbos-2', 'icf-en-verbos-3'];
const conocida = (set, w) => [w, `${w}s`, w.replace(/s$/, ''), w.replace(/es$/, ''), `${w}es`].some(x => set.has(x));

test('ningún ejercicio llega antes de enseñar sus palabras, y los textos quedan enseñados', () => {
  const vistas = new Set(ANTERIORES.flatMap(id => palabras(textoDe(EXPLORA[id], EXPLORA[id].pasos.length - 1))));
  const faltan = [];
  for (const l of U.lessons) {
    const def = EXPLORA[l.id], r = xpRuta(l), partes = [r.clip, ...r.more].map(c => xpTramo(def, c.xp));
    const antes = r.ex.map((_, i) => r.more.filter(m => m.after <= i).length);
    r.ex.forEach((e, i) => {
      const hasta = partes[Math.min(antes[i], partes.length - 1)][1];
      const set = new Set([...vistas, ...palabras(textoDe(def, hasta))]);
      for (const w of palabras(pide(e).join(' '))) if (!conocida(set, w)) faltan.push(`${l.id} ${e.game}: ${w}`);
    });
    for (const w of palabras(textoDe(def, def.pasos.length - 1))) vistas.add(w);
    for (const w of palabras(l.ex.filter(e => e.params.doc).flatMap(e => e.params.doc.paras).join(' '))) if (!conocida(vistas, w)) faltan.push(`${l.id} texto: ${w}`);
  }
  for (const w of palabras(U.exam.items.find(it => it.ex.params.doc).ex.params.doc.paras.join(' '))) if (!conocida(vistas, w)) faltan.push(`evaluación: ${w}`);
  for (const r of retos()) for (const { ex } of r.steps) for (const w of palabras([...(ex.params.doc?.paras || []), ...pide(ex)].join(' '))) if (!conocida(vistas, w)) faltan.push(`${r.id}: ${w}`);
  assert.equal([...new Set(faltan)].join('\n'), '');
});

// Ni la explicación, ni el gimnasio, ni la evaluación calcan las oraciones de un ejercicio.
test('la explicación no regala las respuestas y nada se calca', () => {
  const limpio = s => ` ${palabras(s).join(' ')} `;
  const expl = IDS.map(id => limpio(textoDe(EXPLORA[id], EXPLORA[id].pasos.length - 1))).join(' | ');
  const frases = e => {
    const p = e.params;
    const l = [...(p.oraciones || []), ...(p.casos || []), ...(p.tiras || []), ...(p.destinos || [])];
    for (const x of p.letreros || []) l.push(`${x.antes} ${(p.fichas || [])[p.letreros.indexOf(x)]} ${x.despues}`);
    for (const x of p.activas || []) l.push(`${x.quien} ${x.hace} ${x.que}`);
    for (const x of p.lineas || []) l.push([].concat(x).join(' '));
    for (const x of p.interruptores || []) l.push(`if ${x.si} ${x.efecto}`);
    if (['md-consejo', 'md-fabrica', 'genero-o-cita', 'dice-deduce'].includes(e.game)) l.push(...p.fichas);
    return l.filter(t => palabras(t).length >= 3);
  };
  const malas = [];
  for (const e of usos()) for (const f of frases(e)) if (expl.includes(limpio(f))) malas.push(`${e.game}: ${f}`);
  for (const c of ['she studies', 'she will pass', "don't hurry", 'will be late.', 'my aunt makes', 'the boxes are carried', 'we are mixing', 'show a card', 'run near the pool', 'drink water often', 'a new boy', 'your parents have to stay', 'if the sun shines', 'practise every day']) {
    if (expl.includes(limpio(c))) malas.push(c);
  }
  const gym = limpio(JSON.stringify(retos().map(r => r.steps.map(s => [s.ex.params.oraciones, s.ex.params.casos, s.ex.params.fichas, s.ex.params.cruces]))));
  const ev = limpio(U.exam.items.map(it => [it.ex.params.q, ...(it.ex.params.options || it.ex.params.opciones || [])].join(' . ')).join(' . '));
  for (const e of U.lessons.flatMap(todo)) for (const f of frases(e)) for (const [donde, t] of [['gimnasio', gym], ['evaluación', ev]]) if (t.includes(limpio(f))) malas.push(`${donde}: ${f}`);
  assert.equal(malas.join('\n'), '');
});

test('los «Tu turno» dibujados o con fichas no nacen cumplidos y la práctica del examen es la única A–D', () => {
  const claves = [];
  for (const id of IDS) {
    const L = EXPLORA[id], ex = L.caps.length - 2;
    for (const p of L.pasos) {
      if (p.tipo !== 'muestra' && p.cap !== ex) assert.ok(!(p.letras || []).length, `${id}: «${p.texto}» trae opciones con letras`);
      if (p.modo === 'margen') { assert.equal(new Set(p.meta).size, p.meta.length, p.texto); assert.ok(p.meta.some((m, i) => m !== i), `${id}: «${p.texto}» se resuelve en orden`); }
      if (p.tipo !== 'cierre') { assert.equal(XP[p.tipo].ok(XP[p.tipo].ini(p), p), false, p.texto); if (p.tipo !== 'muestra') assert.ok(p.pista && p.pista.split(' ').length >= 3, `${id}: «${p.texto}» sin pista`); }
    }
    claves.push(String(L.pasos.find(p => p.cap === ex && p.tipo !== 'muestra').meta));
  }
  assert.equal(new Set(claves).size, 3, claves.join());
});

test('los dibujos de la explicación no se salen del lienzo ni traen letra de párrafo', () => {
  for (const id of IDS) for (const p of EXPLORA[id].pasos.filter(p => p.escena === 'dibujo')) {
    let v = { ...p.en.v };
    for (const m of p.momentos) {
      v = { ...v, ...m.v };
      const s = p.en.dib(v, XPK);
      assert.ok(!/NaN|undefined/.test(s), p.texto);
      for (const [, t] of s.matchAll(/<text[^>]*>([^<]*)/g)) assert.ok(t.length <= 40, t);
      for (const [, x, w] of s.matchAll(/<rect[^>]* x="([\d.-]+)"[^>]* width="([\d.]+)"/g)) assert.ok(+x >= 0 && +x + +w <= 340, `${id}: caja fuera`);
    }
  }
});

// Desde el 2026-12-05 la evaluación mezcla, por lección, una pregunta A–D sobre otro texto con ejercicios de idioma nuevos
// (los revisa tests/en-idioma.test.js).
test('la evaluación usa otro texto: una pregunta A–D por lección con letras distintas, y lo demás de idioma', () => {
  const textos = U.lessons.flatMap(todo).map(e => e.params.doc?.id).filter(Boolean), ev = U.exam.items;
  const ad = ev.filter(it => it.ex.game === 'pregunta-examen');
  assert.ok(ad.every(it => !textos.includes(it.ex.params.doc.id)));
  assert.ok(ev.every(it => it.ex.game === 'pregunta-examen' || /^en-/.test(it.ex.game)));
  for (const id of IDS) assert.equal(ad.filter(it => it.lesson === id).length, 1, id);
  assert.equal(new Set(ad.map(it => it.ex.params.answer)).size, 3, 'letras');
});

test('el gimnasio tiene un reto de Fuerza y uno de Élite', () => {
  assert.equal(retos().map(r => r.level).sort().join(), '2,3');
});
