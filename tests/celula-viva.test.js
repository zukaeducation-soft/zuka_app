// La célula viva (spec 2026-12-30-celula-viva): la explicación de «Las partes de la célula» en 3D y en 2D, que se usa con las manos.
// Aquí va lo que se decide sin pantalla: las reglas del paso `celula`, los dibujos en 2D y el recorrido de la lección.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, enRepo } = require('./load');

const leer = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const html = leer('index.html');
const cursos = enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...cursos, ...exp]);
ctx.esc = s => String(s);   // de js/ui.js
const CEL = get(ctx, 'CEL'), XP = get(ctx, 'XP'), XPK = get(ctx, 'XPK'), EXPLORA = get(ctx, 'EXPLORA'), INM = get(ctx, 'INM');
const ID = 'icf-cn-organelos-1', L = EXPLORA[ID];
const pasos = L.pasos.filter(p => p.tipo === 'celula'), miras = L.pasos.filter(p => p.tipo === 'muestra' && p.escena === 'celula');
const MALO = /NaN|undefined|Infinity|\[object|(width|height|r|rx|ry)="-/;
const lección = get(ctx, 'COURSES').find(c => c.id === 'preicfes').units.flatMap(u => u.lessons).find(l => l.id === ID);

test('la lección sigue el molde de Aritmética: historia, cinco ideas, dónde aparece, error común y problema', () => {
  assert.ok(L.molde && L.narra);
  assert.equal(L.caps.join('|'), 'La historia|Por dentro|Los organelos|La célula vegetal|La bacteria|Qué tan pequeñas son|Dónde aparece|El error común|Un problema real');
  L.pasos.forEach((p, k) => { if (k && p.tipo === 'muestra' && p.cap === L.pasos[k - 1].cap) assert.notEqual(L.pasos[k - 1].tipo, 'muestra', `dos explicaciones seguidas: ${p.texto}`); });
  assert.equal(L.pasos.filter(p => p.conecta).map(p => p.conecta).join(), 'icf-cn-celula-1,icf-cn-celula-3');
  assert.equal(L.pasos.find(p => p.prepara).prepara, 'icf-cn-herencia-2');
  assert.equal(Object.values(L.practica).flat().slice().sort().join(), lección.ex.map(e => e.game).sort().join(), 'cada ejercicio va en un capítulo');
});

test('hay 3D y 2D: cuatro explicaciones en la célula y ocho prácticas en ella, más el laboratorio del microscopio', () => {
  assert.equal(miras.length, 4);
  assert.equal(pasos.length, 8);
  assert.equal(INM.lecciones[ID].length, 1);
  assert.ok(html.indexOf('js/explora-celula-3d.js') > html.indexOf('js/explora-inmersa.js') && html.indexOf('js/explora-celula.js') > html.indexOf('js/explora-celula-3d.js'));
  assert.ok(html.includes('css/celula.css') && leer('sw.js').includes("'css/celula.css'"));
  for (const f of ['js/explora-celula-3d.js', 'js/explora-celula.js', 'js/explora-icf-cn-organelos-viva.js', 'css/celula.css']) assert.ok(!/#[0-9a-fA-F]{3,6}\b|rgba?\(/.test(leer(f)), `${f}: colores por nombre`);
});

test('el dibujo en 2D sale sin huecos en cada momento y cambia con la frase; los rótulos son cortos', () => {
  for (const p of miras) {
    let v = { ...p.en.v }, antes = p.en.dib(v, XPK), cambios = 0;
    for (const m of p.momentos) { v = { ...v, ...m.v }; const h = p.en.dib(v, XPK); assert.ok(!MALO.test(h), m.dice); if (h !== antes) cambios++; antes = h; for (const t of h.matchAll(/<text[^>]*>([^<]*)/g)) assert.ok(t[1].length <= 26, t[1]); }
    assert.ok(cambios >= 4, `${p.texto}: ${cambios} cambios`);
  }
  for (const p of pasos) for (const v of [p.v, { ...p.v, ...p.sol }]) assert.ok(!MALO.test(CEL.dib(v, XPK, p.esc)), p.texto);
  for (const p of pasos.filter(p => p.mandos)) for (const m of p.mandos) for (let x = m.min; x <= m.max; x += m.paso) { const v = { ...p.v, [m.k]: x }; assert.ok(!MALO.test(CEL.dib(v, XPK, p.esc) + (p.graf ? p.graf(v) : '') + (p.mini ? p.mini(v, XPK) : '')), `${m.k} = ${x}`); }
});

test('nada se califica solo: mover o responder no cumple el paso; solo «Comprobar» lo hace', () => {
  for (const p of pasos) {
    const s = { ...XP.celula.ini(p), tocado: true, v: { ...p.v, ...p.sol }, pred: p.q ? p.q.bien : null };
    assert.equal(XP.celula.ok(s, p), false, p.texto);
    if (!p.misiones) assert.equal(CEL.mira(s, p).ok, true, p.texto);
    assert.equal(!!CEL.mira(XP.celula.ini(p), p).ok, false, p.texto);
  }
});

test('misiones: la parte pedida sirve, las demás explican por qué no, sin nombrar la buena', () => {
  const TOCABLES = { animal: ['mem', 'cit', 'nuc', 're', 'gol', 'mit', 'lis', 'rib'], bac: ['mem', 'cit', 'par', 'adn', 'rib', 'fla'] };
  const con = pasos.filter(p => p.misiones);
  assert.equal(con.length, 3);
  for (const p of con) {
    let s = XP.celula.ini(p);
    p.misiones.forEach((M, k) => {
      assert.match(CEL.mira(s, p).dice, /Toca primero/);
      const bien = [].concat(M.es), nombre = CEL.PARTES[bien[0]][0].replace(/^aparato de /, '').replace(/s$/, '');
      for (const q of TOCABLES[p.v.bac ? 'bac' : 'animal']) {
        const r = CEL.mira(CEL.toca(s, p, q), p);
        if (bien.includes(q)) { assert.ok(r.avanza && r.dice.length > 15); assert.equal(!!r.ok, k === p.misiones.length - 1); continue; }
        assert.ok(!r.avanza && !r.ok && r.dice.length > 25 && r.dice.length <= 190, `${M.pide} → ${q}: ${r.dice}`);
        assert.ok(!new RegExp(`\\b${nombre}`, 'i').test(r.dice), `${M.pide} → ${q} dice la respuesta: ${r.dice}`);
      }
      s = { ...CEL.toca(s, p, bien[0]), m: k + 1 }; s.v = { ...s.v, sel: '' };
    });
  }
});

test('preguntas: tres opciones, la buena no siempre en el mismo lugar y un aviso propio para cada error', () => {
  const con = pasos.filter(p => p.q);
  assert.ok(new Set(con.map(p => p.q.bien)).size >= 2);
  for (const p of con) {
    assert.equal(p.q.ops.length, 3);
    p.q.ops.forEach((o, k) => { if (k === p.q.bien) return assert.equal(p.q.no[k], null); assert.ok(p.q.no[k].length > 25, o); assert.ok(!p.q.no[k].includes(p.q.ops[p.q.bien]), o); });
    assert.equal(new Set(p.q.no.filter(Boolean)).size, 2);
    const s = { ...XP.celula.ini(p), v: { ...p.v, ...p.sol } };
    assert.match(CEL.mira(s, p).dice, /elige tu respuesta/);
  }
});

test('la membrana: el oxígeno y la glucosa terminan adentro, la proteína grande no, y la glucosa pasa por la puerta', () => {
  for (const k of ['oxi', 'glu']) { assert.ok(CEL.ruta(k, 0)[1] > 1 && CEL.ruta(k, 1)[1] < -1, k); }
  let min = 9; for (let t = 0; t <= 1; t += 0.01) min = Math.min(min, CEL.ruta('pro', t)[1]);
  assert.ok(min > 1, 'la proteína nunca cruza');
  for (let t = 0; t <= 1; t += 0.005) { const [x, y] = CEL.ruta('glu', t); if (Math.abs(y) < 0.7) assert.ok(Math.abs(x - CEL.PUERTA) < 0.12, `cruza en x = ${x}`); }
});

test('el viaje de la proteína: siempre suma 100, empieza en el retículo y la mitad está en el Golgi hacia los 10 a 30 minutos', () => {
  for (let t = 0; t <= 120; t++) { const r = CEL.reparto(t); assert.ok(Math.abs(r[0] + r[1] + r[2] - 100) < 1e-9 && r.every(x => x >= -1e-9), String(t)); }
  assert.equal(CEL.reparto(0)[0], 100);
  const mitad = [...Array(25)].map((_, i) => i * 5).filter(t => CEL.reparto(t)[1] >= 50);
  assert.ok(mitad[0] >= 7 && mitad.at(-1) <= 37 && mitad.length >= 2, mitad.join());
  assert.ok(CEL.reparto(120)[2] > 70);
});

test('el taller: solo la levadura completa pasa, y cada falta tiene su aviso', () => {
  const p = pasos.find(p => p.arma), avisos = new Set();
  let ganan = 0;
  for (let m = 0; m < 32; m++) {
    const v = { ...p.v }; CEL.BANDEJA.forEach((k, i) => { v[k] = m >> i & 1; });
    const r = CEL.mira({ v, pred: null, m: 0 }, p); if (r.ok) { ganan++; assert.equal([v.par, v.nuc, v.mit, v.rib, v.clo].join(), '1,1,1,1,0'); } else avisos.add(r.dice);
  }
  assert.equal(ganan, 1); assert.equal(avisos.size, 4);
  const s = CEL.toca(XP.celula.ini(p), p, 'nuc'); assert.equal(s.v.nuc, 1); assert.equal(CEL.toca(s, p, 'nuc').v.nuc, 0);
});
