// Revisión completa de Aritmética (spec 2026-12-03-aritmetica-revision): los cuatro mundos que vinieron de Álgebra se
// rehacen sin perder ids, títulos, videos ni el id de su evaluación; el curso suma el mundo «Problemas del Día a Día»;
// Sistemas numéricos no repite los juegos de Signos, Fracciones y Decimales.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const all = require('./load').enRepo(require('./load').htmlRepo()).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|alg-practica|curso-aritmetica|explora/.test(f));
const ctx = loadScripts(['js/art.js', ...all]);
const C = get(ctx, 'COURSES').find(c => c.id === 'aritmetica');
const ALG = get(ctx, 'COURSES').find(c => c.id === 'algebra');
const REHECHOS = get(ctx, 'ARI_REHECHOS').map(r => r.world);

// Lo que había antes de la revisión: id de la evaluación y, por lección, id, título y video.
const ANTES = {"conjuntos":{"exam":"exam-alg-0","lessons":[["alg-0a","¿Qué es un conjunto? Notación y pertenencia","70757aa9-4d65-4414-963e-12045eb3675f"],["alg-0b","Tipos de conjuntos y relaciones entre ellos","e4d2c680-ddbc-4d0e-b472-6103a2b5f155"],["alg-0c","Operaciones entre conjuntos","fa037ef4-0e95-493e-898b-ed0456c26714"]]},"numeros":{"exam":"exam-alg-1","lessons":[["alg-11","Los números naturales y los enteros","a05c46b4-a0b6-4ee8-8103-b775378e43c4"],["alg-11b","Los números racionales: fracciones y decimales","154c9a1f-bfd0-4034-9efa-33c8b146512a"],["alg-11c","Los irracionales y los números reales","c4c0e903-a41b-40ab-b66a-89f82a504728"],["alg-12b","Axiomas de campo: las reglas de la suma y el producto","73a333b3-2302-4d39-b3f2-b25ae6460d14"],["alg-12c","Consecuencias de los axiomas: restar, dividir y los signos","12b7467f-eb22-4107-80f9-73b90497a18c"],["alg-12d","Axiomas de orden y valor absoluto","c3c304fc-66d9-4eef-9693-b91e816d3fc1"]]},"razones":{"exam":"exam-alg-2","lessons":[["alg-12","Razones: comparar dividiendo","0ef9a94d-cd4c-400e-9e07-672775506036"],["alg-12e","Proporciones y magnitudes proporcionales","3ef56e47-d0c4-45da-b464-5b59d09b840b"],["alg-12f","Regla de tres simple y compuesta","d7dcc920-e7a7-4a4e-8120-18afe4820519"],["alg-13","Porcentajes: qué son y cómo se calculan","a0e8be95-b8d7-4d9b-99ed-dc2af4c1f630"],["alg-13c","Aumentos y descuentos","280b42b6-7fdb-4fe0-a6c4-e1b0f3de9158"],["alg-13d","Cambios sucesivos","8be7aaf7-3780-49a9-a74c-7b088c31682a"]]},"potencias":{"exam":"exam-alg-3","lessons":[["alg-21a","Potencias y exponentes","38d0baa7-e9ef-4ce7-9328-b4d3b98a7abd"],["alg-21b","Leyes de los exponentes","d6177a51-0618-4cd2-ad35-1a06d3167926"],["alg-22a","Raíces y exponentes racionales","11dc3023-ff97-453a-bb4b-3ce39a20d647"],["alg-22b","Simplificar y racionalizar","9774d070-4f10-49dc-8074-b9ff5b369601"]]}};

test('el curso tiene doce mundos, con Problemas del Día a Día al final', () => {
  assert.equal(C.units.length, 12);
  assert.equal(C.units.at(-1).world, 'ari-problemas');
  assert.equal(C.units.at(-1).lessons.map(l => l.id).join(), 'ari-problemas-1,ari-problemas-2,ari-problemas-3,ari-problemas-4');
  assert.equal(C.units.flatMap(u => u.lessons).length, 51);
  assert.ok(!ALG.units.some(u => u.world === 'ari-problemas'));
});

test('los mundos rehechos conservan ids, títulos, videos y el id de su evaluación', () => {
  for (const [world, a] of Object.entries(ANTES)) {
    const u = C.units.find(x => x.world === world);
    assert.ok(u, world);
    assert.ok(REHECHOS.includes(world), `${world} sin rehacer`);
    assert.equal(u.exam.id, a.exam);
    assert.equal(JSON.stringify(u.lessons.map(l => [l.id, l.title, l.clip.bunny || null])), JSON.stringify(a.lessons));
    for (const l of u.lessons) {
      assert.equal(l.ex.length, 8, `${l.id}: ${l.ex.length} ejercicios`);
      assert.ok(!l.ex.some(e => e.game.startsWith(l.id + '-')), `${l.id}: aún usa los ejercicios de alg-practica`);
      assert.ok(l.clip.duration > 0, `${l.id}: perdió la duración del video`);
    }
  }
});

test('Sistemas numéricos no repite juegos de Signos, Fracciones ni Decimales', () => {
  const otros = new Set(C.units.filter(u => ['ari-signos', 'ari-fracciones', 'ari-decimales'].includes(u.world)).flatMap(u => u.lessons.flatMap(l => l.ex.map(e => e.game))));
  for (const l of C.units.find(u => u.world === 'numeros').lessons)
    for (const e of l.ex) assert.ok(!otros.has(e.game), `${l.id}: ${e.game} ya está en otro mundo`);
});

test('ningún juego se repite entre lecciones de los mundos rehechos y el nuevo', () => {
  const visto = new Map();
  for (const u of C.units.filter(u => REHECHOS.includes(u.world) || u.world === 'ari-problemas'))
    for (const l of u.lessons) for (const e of l.ex) {
      assert.ok(!visto.has(e.game) || visto.get(e.game) === l.id, `${e.game} en ${visto.get(e.game)} y ${l.id}`);
      visto.set(e.game, l.id);
    }
});

test('la migración añade las lecciones del mundo nuevo', () => {
  const sql = fs.readFileSync(path.join(ROOT, 'supabase/migrations/20261204000001_aritmetica_problemas.sql'), 'utf8');
  for (const l of C.units.at(-1).lessons) assert.match(sql, new RegExp(`'${l.id}', 'leccion', 'aritmetica', '${l.title}'`));
  assert.match(sql, /'exam-ari-problemas', 'evaluacion', 'aritmetica'/);
  assert.match(sql, /on conflict \(id\) do/);
});

test('las lecciones rehechas intercalan los ejercicios entre los capítulos de la explicación', () => {
  const xpRuta = get(ctx, 'xpRuta');
  for (const w of REHECHOS) for (const l of C.units.find(u => u.world === w).lessons) {
    const r = xpRuta(l);
    assert.ok((r.more || []).length > 0, `${l.id}: la explicación entera y luego los ejercicios`);
    assert.equal(r.ex.length, l.ex.length, `${l.id}: no se pierde ningún ejercicio`);
  }
});

test('lo que leen los juegos de tiros es TeX entre $…$, nunca con barras a la vista', () => {
  const G = get(ctx, 'GAMES'), malas = [];
  for (const u of C.units) for (const e of [...u.lessons.flatMap(l => l.ex), ...u.exam.items.map(i => i.ex)]) {
    if (!e.params || !e.params.tiros || !G[e.game]) continue;
    const s = String(G[e.game].grade(G[e.game].solve(e.params), e.params).solution);
    if (/\\[a-z,]/.test(s.replace(/\$[^$]*\$/g, ''))) malas.push(`${e.game}: ${s.slice(0, 60)}`);
  }
  assert.deepEqual(malas, []);
});
