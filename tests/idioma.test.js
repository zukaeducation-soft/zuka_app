// Kit de ejercicios de idioma (spec 2026-12-05-ingles-idiomas): js/games/idioma-kit.js y sus dibujos.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT } = require('./load');

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ctx = loadScripts(['js/games/kit.js', 'js/games/idioma-dibujos.js', 'js/games/idioma-kit.js', 'js/guia.js']);
const GAMES = get(ctx, 'GAMES'), EN = get(ctx, 'EN'), GUIDES = get(ctx, 'GUIDES');
const TIPOS = ['en-arma', 'en-parejas', 'en-imagen', 'en-hueco', 'en-dialogo', 'en-lee', 'en-habla'];
const J = x => JSON.stringify(x);

test('los siete ejercicios están registrados, con guía, y su solución gana', () => {
  const muestras = {
    'en-arma': { modo: 'es-en', dice: 'Yo soy estudiante.', frase: 'I am a student.', otras: ["I'm a student."], extra: ['is', 'the'] },
    'en-parejas': { pares: [['dog', 'perro'], ['cat', 'dib:cat'], ['bird', 'pájaro']] },
    'en-imagen': { palabra: 'the apple', opciones: ['apple', 'bread', 'milk'], answer: 0 },
    'en-hueco': { lines: ['She [[is]] my sister.'], extra: ['am', 'are'] },
    'en-dialogo': { turnos: [['Ana', 'How are you?']], opciones: ['Fine, thanks.', 'Yes, I do.', 'At six.'], answer: 0 },
    'en-lee': { texto: { tipo: 'aviso', t: 'NO PHONES' }, q: '¿Qué pide el aviso?', opciones: ['No usar el celular', 'Llamar', 'Cargar'], answer: 0 },
    'en-habla': { frase: 'Nice to meet you.', es: 'Mucho gusto.' },
  };
  for (const g of TIPOS) {
    assert.ok(GAMES[g], g);
    assert.ok(GUIDES[g], `guía de ${g}`);
    const p = muestras[g];
    assert.equal(GAMES[g].grade(GAMES[g].solve(p), p).ok, true, `${g}: la solución gana`);
    assert.equal(GAMES[g].grade({}, p).ok, false, `${g}: vacío no gana`);
    for (const e of GAMES[g].errores) { const s = e.ej(p); assert.equal(GAMES[g].grade(s, p).ok, false, `${g}: el ejemplo del error pierde`); assert.ok(e.si(s, p), `${g}: el error se reconoce`); }
  }
});

test('en-arma: compara sin signos ni mayúsculas, acepta otras respuestas y explica el orden sin dar la frase', () => {
  const p = { modo: 'es-en', dice: 'Ella no come carne.', frase: "She doesn't eat meat.", otras: ['She does not eat meat.'], extra: ['eats', 'don\'t'] };
  const A = GAMES['en-arma'];
  assert.equal(A.grade({ palabras: ['she', "doesn't", 'eat', 'meat'] }, p).ok, true);
  assert.equal(A.grade({ palabras: ['She', 'does', 'not', 'eat', 'meat'] }, p).ok, true);
  assert.equal(A.grade({ palabras: ['she', 'eat', "doesn't", 'meat'] }, p).ok, false);
  const s = { palabras: ['meat', 'eat', "doesn't", 'she'] }, e = A.errores.find(x => x.si(s, p));
  assert.ok(e && !/doesn't eat meat/i.test(e.dice(s, p)));
  assert.equal(J(EN.fichas("She doesn’t eat meat!")), J(['she', "doesn't", 'eat', 'meat']));
});

test('en-hueco con varios huecos y en-habla con lo que se dijo', () => {
  const H = GAMES['en-hueco'], p = { lines: ['A: Where [[is]] the bank?', 'B: It is [[next]] to the park.'], extra: ['are', 'near'] };
  assert.equal(H.grade({ fill: ['is', 'next'] }, p).ok, true);
  assert.equal(H.grade({ fill: ['are', 'next'] }, p).ok, false);
  assert.equal(H.grade({ fill: ['is', 'next'] }, p).solution, 'A: Where is the bank? B: It is next to the park.');
  const V = GAMES['en-habla'], q = { frase: 'I would like a coffee, please.' };
  assert.equal(V.grade({ dicho: 'I would like a coffee please' }, q).ok, true);
  assert.equal(V.grade({ dicho: 'I like coffee' }, q).ok, false);
  assert.equal(V.grade({ salto: true }, q).ok, true, 'saltar no hace perder');
  assert.ok(Math.abs(EN.parecido('I like a coffee please', q.frase) - 5 / 6) < 1e-9);
});

test('cada nombre de dibujo tiene su dibujo, plano y sin colores escritos', () => {
  const ENI = get(ctx, 'ENI'), N = get(ctx, 'ENI_NOMBRES');
  assert.ok(N.length >= 120 && new Set(N).size === N.length);
  for (const n of N) {
    assert.ok(typeof ENI[n] === 'string' && ENI[n].length > 40, `falta el dibujo de ${n}`);
    assert.ok(!/#[0-9a-f]{3,6}\b|rgb|hsl|fill="(?!none)|stroke="(?!none)|<text/i.test(ENI[n]), `${n}: colores por clase y sin letras`);
  }
  assert.deepEqual(Object.keys(ENI).filter(k => !N.includes(k)), [], 'dibujos sin nombre en la lista');
});

test('el kit y sus estilos vienen con la app, sin colores fijos', () => {
  const html = read('index.html');
  assert.ok(html.includes('href="css/idioma.css"') && html.indexOf('css/idioma.css') < html.indexOf('css/marca-ui.css'));
  assert.ok(read('sw.js').includes("'css/idioma.css'"));
  for (const f of ['js/games/idioma-kit.js', 'js/games/idioma-dibujos.js', 'css/idioma.css']) {
    const s = read(f).replace(/\/\*[\s\S]*?\*\//g, '');
    assert.ok(!/#[0-9a-fA-F]{3,6}\b/.test(s) && !/'use strict'/.test(s.slice(0, 20)), f);
  }
});
