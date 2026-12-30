// La voz de Aritmética: lo que se dice de fracciones, logaritmos, unidades, conjuntos y miles.
const test = require('node:test');
const assert = require('node:assert/strict');
const { hablarAri, LECCIONES } = require('../tools/explora-habla-ari');
const { frases } = require('../tools/explora-frases');
const { loadScripts, get, enRepo } = require('./load');
const fs = require('fs'), path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const ctx = loadScripts(['js/art.js', ...new Set(enRepo(html).filter(f => /content|exercises|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio|alg-practica|curso-/.test(f)))]);
const ids = get(ctx, 'COURSES').find(c => c.id === 'aritmetica').units.flatMap(u => u.lessons.map(l => l.id));

test('las fracciones, los logaritmos y las unidades se dicen con palabras', () => {
  const casos = {
    '$1\\,\\tfrac{3}{4}$ horas': '1 y tres cuartos horas',
    'da $\\tfrac{4}{10} = \\tfrac{?}{100}$': 'da cuatro décimos igual a cuántos centésimos',
    'es **7/10**.': 'es siete décimos.',
    '$\\log_9 81$ y log₂ 32': 'logaritmo en base 9 de 81 y logaritmo en base 2 de 32',
    'mide 0.08 mm': 'mide cero punto cero ocho milímetros',
    'va a **18 km/h**.': 'va a 18 kilómetros por hora.',
    '$(-2)^4$': 'menos 2, todo a la 4',
    'son 4\u00a0000': 'son 4000',
    '√−9': 'raíz de menos 9',
    'un color de $R \\triangle V$': 'un color de R diferencia simétrica V',
  };
  for (const [t, h] of Object.entries(casos)) assert.equal(hablarAri(t), h);
});

test('ninguna frase de Aritmética deja símbolos sin decir', () => {
  for (const id of ids) {
    assert.match(id, LECCIONES);
    for (const f of frases(id)) {
      assert.doesNotMatch(f.h, /[^\p{L}0-9 .,;:¿?¡!«»\-'"…—{}]|undefined|\b(mm|dm|cm|km|kg|mL)\b/u, `${id}: ${f.h}`);
      assert.ok(f.h.length > 3, `${id}: ${f.t}`);
    }
  }
});

test('los demás cursos siguen con la regla común', () => {
  for (const id of ['icf-ma-base-1', 'pu-cm-1', 'alg-13b', 'alg-14', 'trig-41a']) assert.doesNotMatch(id, LECCIONES);
});
