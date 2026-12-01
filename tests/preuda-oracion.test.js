// Mundo «La Oración y sus Signos» (spec 2026-12-01-vacios-preuda): el primero de Comprensión lectora del Preuniversitario.
// Los armazones, la explicación y el gimnasio ya los revisan sus pruebas generales; aquí va lo propio del mundo.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, shell, enRepo } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const all = enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts([...all, ...exp]);
const GAMES = get(ctx, 'GAMES'), EXPLORA = get(ctx, 'EXPLORA'), WORLDS = get(ctx, 'WORLDS'), xpRuta = get(ctx, 'xpRuta'), gymRetos = get(ctx, 'gymRetos');
const C = get(ctx, 'COURSES').find(c => c.id === 'preuda');
const U = C.units.find(u => u.world === 'pu-oracion');
const ex = (id, g) => U.lessons.find(l => l.id === id).ex.find(e => e.game === g);

test('es el primer mundo de Comprensión lectora, con tres lecciones, lámina y evaluación', () => {
  assert.equal(C.units.filter(u => u.block === 'lectura')[0].world, 'pu-oracion');
  assert.equal(U.lessons.map(l => l.id).join(), 'pu-os-1,pu-os-2,pu-os-3');
  assert.equal(WORLDS['pu-oracion'].name, 'La Oración y sus Signos');
  assert.equal(U.exam.items.length, 9);
  for (const l of U.lessons) assert.equal(U.exam.items.filter(it => it.lesson === l.id).length, 3, l.id);
  for (const f of ['js/games/lectura-oracion-escena.js', 'js/courses/preuda-l-oracion.js', 'js/explora-det-pu-os.js']) assert.ok(html.includes(`src="${f}"`), f);
});

test('los 24 ejercicios son distintos entre sí (menos las perillas de alcance) y cada lección trabaja un solo texto', () => {
  const juegos = U.lessons.flatMap(l => l.ex.map(e => e.game));
  assert.equal(juegos.length, 24);
  assert.equal(new Set(juegos).size, 24);
  const textos = new Set(U.lessons.map(l => {
    const d = new Set(l.ex.map(e => e.params.doc?.id).filter(Boolean));
    assert.equal(d.size, 1, l.id);
    return [...d][0];
  }));
  assert.equal(textos.size, 3);
  assert.ok(!textos.has(U.exam.items[0].ex.params.doc.id), 'la evaluación usa otro texto');
});

test('la explicación va primero en cada tramo: ningún ejercicio sale antes de un capítulo', () => {
  for (const l of U.lessons) {
    const L = EXPLORA[l.id], r = xpRuta(l);
    assert.ok(L.detalle && r.more.length >= 6, `${l.id}: ${r.more.length} tramos`);
    assert.ok(L.caps.length >= 12, l.id);
  }
});

test('escenas propias: cada fila tiene su aviso, no nace resuelta y un solo cambio la daña', () => {
  for (const [id, g] of [['pu-os-2', 'mueve-coma'], ['pu-os-3', 'mueve-solo'], ['pu-os-3', 'interruptor-no']]) {
    const e = ex(id, g), p = e.params, G = GAMES[g], s = G.solve(p);
    assert.equal(p.mira.length, p.filas.length, g);
    assert.equal(G.grade(s, p).ok, true, g);
    assert.equal(G.listo(G.ini(p), p), false, g);
    for (let i = 0; i < p.filas.length; i++) {
      const mal = JSON.parse(JSON.stringify(s)), k = mal.v ? 'v' : 'c';
      mal[k][i] = k === 'v' ? 1 - mal[k][i] : (mal[k][i] + 1) % 2;
      assert.equal(G.grade(mal, p).ok, false, `${g} fila ${i}`);
    }
  }
  const coma = ex('pu-os-2', 'mueve-coma');
  assert.equal(GAMES['mueve-coma'].grade(GAMES['mueve-coma'].solve(coma.params), coma.params).solution, 'Espere, no cruce. Vamos a pintar, niños.');
  const solo = ex('pu-os-3', 'mueve-solo');
  assert.match(GAMES['mueve-solo'].texto(solo.params), /^Solo los entrenadores abren la reja\. Los vecinos pintan solo la reja\. Los adultos juegan solo de noche\.$/);
  // Cada hueco dibuja algo distinto de los demás.
  for (const f of coma.params.filas) assert.equal(new Set(Object.values(f.vistas).map(v => JSON.stringify(v))).size, f.palabras.length);
});

test('lupa-verbo y corta-ideas: las claves apuntan a las palabras que dicen', () => {
  const l = ex('pu-os-1', 'lupa-verbo').params;
  assert.equal(l.va.map(k => { const [i, n] = k.split('.').map(Number); return l.renglones[i].split(' ')[n]; }).join(), 'chirría,llegan,frena');
  const c = ex('pu-os-2', 'corta-ideas').params;
  assert.equal(c.va.map(i => c.chorro.split(' ')[+i]).join(), 'sube,pasar,orilla');
});

test('apaga-negaciones: lo que queda al tachar las dos negaciones es la afirmación', () => {
  const p = ex('pu-os-3', 'apaga-negaciones').params;
  assert.equal(p.afirma.length, p.cortadas.length);
  p.cortadas.forEach((f, i) => {
    const quitadas = p.va.filter(k => k.startsWith(`${i}.`)).map(k => f[+k.split('.')[1]]);
    assert.equal(quitadas.length, 2);
    assert.ok(quitadas.every(t => /\bno\b/i.test(t)), `${quitadas}`);
    assert.ok(!/\bno\b/i.test(p.afirma[i]));
  });
});

test('un reto de Fuerza y uno de Élite, con textos nuevos', () => {
  const ids = new Set(U.lessons.map(l => l.id));
  const retos = gymRetos(C).flatMap(g => g.retos).filter(r => r.after.some(a => ids.has(a)));
  assert.equal(retos.map(r => r.level).sort().join(), '2,3');
  for (const r of retos) assert.ok(r.steps.length >= 2, r.id);
});

test('la explicación no repite los textos ni los casos de los ejercicios, la evaluación o el gimnasio', () => {
  const t = JSON.stringify(U.lessons.map(l => EXPLORA[l.id].pasos.map(p => [p.texto, p.idea, p.momentos, p.paras, p.fichas]))).toLowerCase();
  for (const x of ['amparo', 'ramiro', 'salomé', 'guayaba', 'quebrada', 'guadua', 'evelio', 'cancha', 'mirador', 'cedros', 'mercedes', 'cilantro', 'paradero', 'danza']) assert.ok(!t.includes(x), x);
});

test('viene con la app', () => {
  assert.ok(shell().includes("'js/games/lectura-oracion-escena.js'") && shell().includes("'js/explora-det-pu-os.js'"));
});
