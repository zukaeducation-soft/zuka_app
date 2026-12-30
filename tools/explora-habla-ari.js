// Lo que se dice en voz alta en Aritmética: prepara la frase (fracciones, números mixtos, logaritmos, unidades, conjuntos) y la
// pasa a la regla común (js/habla.js). Va aparte para no cambiar la clave de los audios ya narrados de los demás cursos.
// Pruebas: tests/explora-habla-ari.test.js.
const { hablar, DICHO } = require('./explora-habla');

const LECCIONES = /^(ari-.+|alg-(0[abc]|11[bc]?|12[b-f]?|13[cd]?|2[12][ab]))$/;
const NUM = ['cero', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
  'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte'];
const PARTE = { 2: 'medio', 3: 'tercio', 4: 'cuarto', 5: 'quinto', 6: 'sexto', 7: 'séptimo', 8: 'octavo', 9: 'noveno', 10: 'décimo', 11: 'onceavo',
  12: 'doceavo', 14: 'catorceavo', 15: 'quinceavo', 16: 'dieciseisavo', 18: 'dieciochoavo', 20: 'veinteavo', 21: 'veintiunavo', 24: 'veinticuatroavo',
  25: 'veinticincoavo', 30: 'treintavo', 32: 'treintaidosavo', 36: 'treintaiseisavo', 60: 'sesentavo', 64: 'sesentaicuatroavo', 100: 'centésimo', 1000: 'milésimo' };
const UNIDAD = { 'km/h': ['kilómetro por hora', 'kilómetros por hora'], 'm/s': ['metro por segundo', 'metros por segundo'],
  km: ['kilómetro', 'kilómetros'], dm: ['decímetro', 'decímetros'], cm: ['centímetro', 'centímetros'], mm: ['milímetro', 'milímetros'], m: ['metro', 'metros'],
  kg: ['kilogramo', 'kilogramos'], mg: ['miligramo', 'miligramos'], g: ['gramo', 'gramos'], mL: ['mililitro', 'mililitros'], L: ['litro', 'litros'],
  min: ['minuto', 'minutos'], h: ['hora', 'horas'], s: ['segundo', 'segundos'] };
const CAJA = { 'ℕ': 'ene', 'ℤ': 'zeta', 'ℚ': 'cu', 'ℝ': 'erre', '𝕀': 'i' };

// Frases con cifras borradas o códigos: la regla general no las dice bien. Clave: un trozo que solo sale en esa frase.
const A_MANO = [
  [/^Un pedido de \*\*8_\*\*/, 'Un pedido de ochenta y tantos libros debe repartirse entre 2 y también entre 5. Cambia la última cifra.'],
  [/\*\*7_5\*\*/, 'De un código se borró la cifra del medio: empieza en siete y termina en cinco. Muévela hasta que el número sea divisible entre 9.'],
  [/\*\*4_73\*\*/, 'A este código le falta la segunda cifra. Muévela hasta que sea divisible entre 11.'],
  [/^Error común: «termina en 3, entonces es de 3»/, 'Error común: «termina en 3, entonces es de 3». El 13 lo desmiente: deja 1. Mueve la decena hasta que el número sí sea divisible entre 3.'],
  [/^Un libro real: /, 'El código de un libro real, con una cifra borrada. Cada cifra se multiplica por su puesto. Pon el vigilante para que la suma sea múltiplo de 11.'],
  [/^Al tren suben los de/, 'Al tren suben los que tienen 4 años o más, pero menos de 9. Mueve la edad hasta la mayor edad entera que puede subir.'],
];

const fraccion = (a, b) => {
  if (a === '?') return PARTE[b] ? `cuántos ${PARTE[b]}s` : `cuánto sobre ${b}`;
  if (!/^\d+$/.test(a) || !PARTE[b]) return `${a} sobre ${b}`;
  return `${NUM[+a] ?? a} ${PARTE[b]}${a === '1' ? '' : 's'}`;
};

function hablarAri(txt) {
  if (DICHO[txt]) return DICHO[txt];
  const mano = A_MANO.find(([re]) => re.test(txt));
  if (mano) return mano[1];
  let s = String(txt).replace(/\*\*/g, '').replace(/[\u00a0\u202f\u2009]/g, ' ');
  s = s.replace(/(?<![\d.] ?)\b\d{1,3}(?: \d{3})+\b(?![.]\d)/g, n => n.replace(/ /g, ''));                       // 4 000 → 4000
  // Conjuntos y signos sueltos.
  s = s.replace(/\\triangle/g, '\\text{ diferencia simétrica }').replace(/\b([A-Z])'/g, '\\text{ complemento de $1}');
  s = s.replace(/∅ o \{ \}/g, 'con un cero tachado, o con dos llaves sin nada adentro').replace(/[ℕℤℚℝ𝕀]/gu, c => CAJA[c]);
  s = s.replace(/≤/g, ' menor o igual que ').replace(/≥/g, ' mayor o igual que ');
  s = s.replace(/\[(\d+), ?(\d+)\)/g, 'desde $1 cumplidos hasta antes de $2');
  s = s.replace(/▢/g, 'un número que falta').replace(/\b(\d*)_(\d*)/g, (m, a, b) => [...a, 'una cifra que falta', ...b].join(', '));
  // Fracciones: con TeX, mixtas y escritas con barra. f/8 es la abertura de una cámara.
  s = s.replace(/\bf\/(\d)/g, 'efe $1');
  s = s.replace(/\^\{(\d+)\/(\d+)\}/g, (m, a, b) => `\\text{ a la ${fraccion(a, b)}}`);
  s = s.replace(/(\d)\s*(?:\\,|\\ )\s*\\[td]?frac\{(\d+)\}\{(\d+)\}/g, (m, n, a, b) => `${n}\\text{ y ${fraccion(a, b)}}`);
  s = s.replace(/\\[td]?frac\{([^{}]*)\}\{([^{}]*)\}/g, (m, a, b) => `\\text{ ${fraccion(a, b)}}`);
  s = s.replace(/(?<![\d.\/])(\d+)\/(\d+)(?!\d|\.\d|\/)/g, (m, a, b) => fraccion(a, b));
  // Logaritmos y potencias de un paréntesis entero.
  s = s.replace(/\\log_\{?(\d+)\}?/g, '\\text{ logaritmo en base $1 de }').replace(/log([₀-₉]+)/g, (m, b) => `logaritmo en base ${[...b].map(c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('')} de`);
  s = s.replace(/\)(?=\s*(?:\^|[⁰¹²³⁴-⁹⁻]))/g, '), todo');
  s = s.replace(/ⁿ/g, ' a la ene').replace(/√\s*[−-]\s*(\d)/g, 'raíz de menos $1').replace(/(\d)([xyn])\b/g, (m, n, v) => `${n} ${{ x: 'equis', y: 'ye', n: 'ene' }[v]}`);
  // Unidades, también tras un decimal (la regla común pasa antes el decimal a letras y ya no ve la unidad).
  s = s.replace(/(?<![\d.])(\d+(?:\.\d+)?) ?(km\/h|m\/s|km|dm|cm|mm|kg|mg|mL|min|m|g|L|h|s)(?![\p{L}²³\/])/gu,
    (m, n, u) => `${n === '1' ? (u === 'h' ? 'una' : 'un') : n} ${UNIDAD[u][n === '1' ? 0 : 1]}`);
  s = s.replace(/\bkm (\d)/g, 'kilómetro $1').replace(/\bpor km\b/g, 'por kilómetro').replace(/\bCuántos km\b/g, 'Cuántos kilómetros');
  s = s.replace(/Čavić/g, 'Chávich').replace(/\b10000000\b/g, 'diez millones de').replace(/(\d)\.0(?= centímetros)/g, '$1');
  return hablar(s).replace(/un medio hora/g, 'media hora').replace(/\s+»/g, '»');
}

module.exports = { hablarAri, LECCIONES };
