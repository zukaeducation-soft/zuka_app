// Preicfes · Matemáticas · mundo «Contar y Graficar» (spec 2026-12-01-preicfes-ma-frecuencias): explicación de cada lección, desde qué
// es una encuesta hasta comparar gráficas de dos grupos (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la
// escena (fichas, casillas y dibujos con perilla); solo la práctica del examen es A–D. Ejemplos propios, que no salen en los
// ejercicios (js/courses/preicfes-ma-frecuencias.js). Las ampliaciones muy detalladas están en js/explora-det-icf-ma-frecuencias.js,
// que usa las mismas piezas de dibujo (FRX).
const FRX = {
  ABCD: ['A', 'B', 'C', 'D'],
  N: x => String(Math.round(x * 100) / 100).replace('-', '−'),
  clip: x => Math.max(0, Math.min(1, x)),
  fila: (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 92, et: e })),
  caja: (K, x, y, w, h, s, tono = 'fc', cls = 's') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls),
  // Fichas de texto en filas centradas; luz(i): la clase de cada una.
  chips: (K, l, y0, por, w, luz = () => 'fc') => l.map((t, i) => {
    const f = Math.floor(i / por), n = Math.min(por, l.length - f * por), x = 170 + (i % por - (n - 1) / 2) * (w + 4), y = y0 + f * 26;
    return K.r(x - w / 2, y, w, 22, luz(i), 6) + K.t(x, y + 15, t, 's');
  }).join(''),
  // Tabla: filas de textos centrados en las columnas xs; la primera es el encabezado. luz(r, c): casilla encendida.
  tabla: (K, xs, y0, filas, h = 28, luz = () => '') => filas.map((q, r) => (r === 1 ? K.l(10, y0 + h - 19, 330, y0 + h - 19, 'lm') : '') + q.map((t, c) => {
    const cl = luz(r, c);
    return (cl ? K.r(xs[c] - 34, y0 + r * h - 17, 68, 24, cl, 6) : '') + K.t(xs[c], y0 + r * h, t, r ? 's' : 's tm');
  }).join('')).join(''),
  rayas(K, x0, x1, base, u, max, cada) { let h = ''; for (let n = 0; n <= max; n += cada) h += K.l(x0, base - n * u, x1, base - n * u, n ? 'ls' : 'lm') + K.t(x0 - 6, base - n * u + 4, n, 's tm', 'end'); return h; },
  // Barras separadas desde x0, una cada `paso`, con su nombre debajo y, si se quiere, su número arriba.
  barras: (K, vals, { base = 150, u = 4, x0 = 80, paso = 90, w = 50, nombres = [], cls = () => 'fa', num = () => null }) => vals.map((n, i) => {
    const x = x0 + i * paso, a = Math.max(0, n) * u, t = num(i);
    return K.r(x - w / 2, base - a, w, a, cls(i), 0) + (nombres[i] != null ? K.t(x, base + 17, nombres[i], 's') : '') + (t != null ? K.t(x, base - a - 6, t, 's') : '');
  }).join(''),
  // Barras pegadas de un histograma, con los bordes escritos debajo.
  histo: (K, h, { x0 = 48, w = 64, base = 150, u = 10, desde = 0, ancho = 10, cls = () => 'fa', num = () => null, bordes = true }) => h.map((n, i) => {
    const a = Math.max(0, n) * u, t = num(i);
    return K.r(x0 + i * w, base - a, w, a, cls(i), 0) + (t != null ? K.t(x0 + (i + 0.5) * w, base - a - 6, t, 's') : '');
  }).join('') + (bordes ? Array.from({ length: h.length + 1 }, (_, i) => K.l(x0 + i * w, base, x0 + i * w, base + 6, 'lm') + K.t(x0 + i * w, base + 21, desde + i * ancho, 's')).join('') : ''),
  // La barra del 100 %: pedazos seguidos con su color y su rótulo.
  cien(K, y, pc, { x0 = 20, w = 300, h = 30, cls = ['fa', 'fg', 'ff'], rot = () => '' } = {}) {
    let a = 0;
    return pc.map((n, i) => { const x = x0 + a * w / 100, an = n * w / 100; a += n; return K.r(x, y, an, h, cls[i % cls.length], 3) + (an >= 24 && rot(i) !== '' ? K.t(x + an / 2, y + h / 2 + 5, rot(i), 's') : ''); }).join('');
  },
  // Sectores seguidos, en porcentaje, desde arriba y como el reloj.
  torta(K, cx, cy, r, pc, { cls = ['fa', 'fg', 'ff'], rot = () => '' } = {}) {
    let a = 0, h = '';
    pc.forEach((n, i) => { const g = 90 - a * 3.6, m = K.at(cx, cy, r * 0.62, g - n * 1.8); a += n; h += K.sec(cx, cy, r, g - n * 3.6, g, cls[i % cls.length]); if (rot(i) !== '' && n >= 8) h += K.t(m[0], m[1] + 4, rot(i), 's'); });
    return h;
  },
  // Línea que une los datos: X(i), Y(valor).
  linea: (K, vals, X, Y, { cls = 'la gr', num = true, hasta = vals.length } = {}) => {
    const l = vals.slice(0, Math.max(0, Math.round(hasta)));
    return K.pl(l.map((n, i) => [X(i), Y(n)]), cls) + l.map((n, i) => K.c(X(i), Y(n), 3.5, 'fA') + (num ? K.t(X(i), Y(n) - 9, n, 's') : '')).join('');
  },
};
{
  const { ABCD, N, clip, fila, caja, chips, tabla, rayas, barras, histo, cien, torta, linea } = FRX, R = Math.round;

  // Figuras de «Así lo pregunta el examen»: los datos del enunciado dibujados (n: lo que resalta cada momento).
  const figCine = {
    alto: 150, alt: 'Cincuenta personas en dos filas; dieciséis están marcadas porque prefieren el cine.',
    dib: (K, n) => {
      let h = K.t(170, 18, '50 personas · marcadas: prefieren cine', 's tm');
      for (let i = 0; i < 50; i++) h += K.c(38 + (i % 25) * 11, 36 + Math.floor(i / 25) * 16, 4.2, i < 16 ? (n === 1 ? 'fg' : 'fa') : 'fc');
      if (n >= 1) h += K.t(170, 84, '16 marcadas: la cantidad, no la parte', n === 1 ? 's tg' : 's tm');
      if (n >= 2) h += K.r(20, 96, 300, 26, 'fc', 3) + cien(K, 96, [32], { h: 26, rot: () => '16 de 50' }) + K.t(20, 140, '0', 's tm', 'start') + K.t(320, 140, 'todo el grupo: 50', 's tm', 'end');
      return h;
    },
  };
  const figEdades = {
    alto: 146, alt: 'Barras de un equipo por edad: 6 jugadores de 15 años, 10 de 16 y 4 de 17.',
    dib: K => K.t(14, 16, 'jugadores por edad', 's tm', 'start') + K.l(60, 120, 280, 120, 'lm') + barras(K, [6, 10, 4], { base: 120, u: 9, x0: 100, paso: 70, w: 46, nombres: ['15 años', '16 años', '17 años'], num: i => [6, 10, 4][i] }),
  };
  // Histograma de edades: 1 marca el 20; 2, 3 y 4 encienden lo que suma cada trampa; 5, lo que pide la frase.
  const figHistoEdades = {
    alto: 148, alt: 'Histograma de edades: 9 personas de 10 a menos de 20 años, 15 de 20 a menos de 30 y 6 de 30 a menos de 40.',
    dib: (K, n) => {
      const enc = { 2: [1], 3: [0, 1], 4: [0], 5: [1, 2] }[n] || [];
      let h = K.t(14, 16, 'personas por edad', 's tm', 'start');
      h += histo(K, [9, 15, 6], { x0: 70, w: 66, base: 118, u: 6, desde: 10, ancho: 10, cls: i => (enc.includes(i) ? (n === 5 ? 'fg' : 'ff') : 'fa'), num: i => [9, 15, 6][i] });
      if (n >= 1) h += K.l(136, 30, 136, 124, 'lf d') + K.t(330, 16, 'desde el 20 →', n === 1 ? 's tf' : 's tm', 'end');
      return h;
    },
  };
  const figTiempos = {
    alto: 148, alt: 'Histograma de tiempos: 8 personas de 30 a menos de 40 minutos, 12 de 40 a menos de 50 y 5 de 50 a menos de 60.',
    dib: K => K.t(14, 16, 'tiempos, en minutos', 's tm', 'start') + histo(K, [8, 12, 5], { x0: 70, w: 66, base: 118, u: 6.5, desde: 30, ancho: 10, num: i => [8, 12, 5][i] }),
  };
  // Dos jornadas: 0 y 1, las cantidades (1 resalta la trampa de compararlas); 2, cada una contra su total.
  const figJornadas = {
    alto: 150, alt: 'Dos barras: en la jornada A van 45 de 90 estudiantes y en la B, 36 de 48.',
    dib: (K, n) => {
      if (n >= 2) return K.t(20, 24, 'A: 45 de 90', 's', 'start') + K.r(20, 32, 300, 22, 'fc', 3) + cien(K, 32, [50], { h: 22, rot: () => '50 %' }) +
        K.t(20, 80, 'B: 36 de 48', 's', 'start') + K.r(20, 88, 300, 22, 'fc', 3) + cien(K, 88, [75], { h: 22, cls: ['fg'], rot: () => '75 %' }) + K.t(170, 138, 'cada barra estirada a su propio total', 's tm');
      const fl = n === 1 ? 'ff' : 'fa';
      return K.t(20, 24, 'A: 45 de 90', 's', 'start') + K.r(20, 32, 270, 22, 'fc', 3) + K.r(20, 32, 135, 22, fl, 3) +
        K.t(20, 80, 'B: 36 de 48', 's', 'start') + K.r(20, 88, 144, 22, 'fc', 3) + K.r(20, 88, 108, 22, fl, 3) +
        (n === 1 ? K.t(320, 138, 'solo cantidades: 45 es más que 36', 's tf', 'end') : '');
    },
  };

  // =================================================================================================== 1 · variables y frecuencias
  const variable = (v, K) => {
    let h = K.f(v.a, K.c(60, 44, 18, 'fa') + K.t(60, 84, 'Lola', 's') + K.c(170, 44, 18, 'fg') + K.t(170, 84, 'Teo', 's') + K.c(280, 44, 18, 'ff') + K.t(280, 84, 'Nina', 's'));
    h += K.f(v.c, caja(K, 16, 98, 90, 26, 'cafés') + caja(K, 126, 98, 90, 26, 'negros') + caja(K, 234, 98, 90, 26, 'verdes') + K.t(170, 142, 'color de ojos: una cualidad', 's ta'));
    h += K.f(v.n, caja(K, 16, 152, 90, 26, '3 primos', 'fg') + caja(K, 126, 152, 90, 26, '8 primos', 'fg') + caja(K, 234, 152, 90, 26, '0 primos', 'fg') + K.t(170, 196, 'cantidad de primos: un número', 's tg'));
    return h;
  };
  const FRUTAS = ['banano', 'uva', 'banano', 'guayaba', 'banano', 'guayaba', 'uva', 'banano', 'guayaba', 'banano', 'guayaba', 'banano', 'uva', 'guayaba', 'banano', 'guayaba', 'banano'];
  const absoluta = (v, K) => {
    const cats = ['banano', 'uva', 'guayaba'], foco = Math.round(v.f);
    let h = chips(K, FRUTAS, 6, 5, 62, i => (foco && FRUTAS[i] === cats[foco - 1] ? 'fg' : 'fc'));
    cats.forEach((c, k) => { const n = FRUTAS.filter(x => x === c).length; h += K.t(70 + k * 100, 134, c, 's tm') + K.r(42 + k * 100, 142, 56, 34, 'fc', 8) + K.f(v[`n${k}`], K.t(70 + k * 100, 166, n, 'b ta')); });
    return h + K.f(v.t, K.t(170, 196, '8 + 3 + 6 = 17 loncheras', 'b to'));
  };
  const relativa = (v, K) => {
    const pc = [44, 26, 30], nom = ['perro', 'gato', 'ninguna'], abs = [22, 13, 15];
    let h = K.t(170, 18, 'mascota en 50 casas', 's tm') + nom.map((n, i) => K.t(72 + i * 98, 42, n, 's') + K.t(72 + i * 98, 64, abs[i], 'b')).join('');
    h += K.f(v.d, nom.map((n, i) => K.t(72 + i * 98, 88, `${abs[i]} ÷ 50`, 's tg') + K.t(72 + i * 98, 108, N(abs[i] / 50), 's tg')).join(''));
    h += K.f(v.b, cien(K, 124, pc, { rot: i => `${pc[i]} %` }));
    return h + K.f(v.s, K.t(170, 180, '44 % + 26 % + 30 % = 100 %', 'to'));
  };
  const goles = (v, K) => {
    const f = [2, 4, 3, 1], ac = [2, 6, 9, 10];
    let h = tabla(K, [60, 130, 190, 250, 308], 20, [['goles', 0, 1, 2, 3], ['partidos', ...f]], 26);
    h += K.l(36, 176, 330, 176, 'lm') + K.t(34, 66, 'acumulado', 's tm', 'start');
    ac.forEach((n, i) => { h += K.f(clip(v.k - i), K.r(106 + i * 60, 176 - n * 9, 48, n * 9, 'fa', 0) + K.t(130 + i * 60, 170 - n * 9, n, 'ta') + K.t(130 + i * 60, 192, `hasta ${i}`, 's tm')); });
    return h + K.f(v.s, K.t(60, 120, 'cada escalón', 's tg') + K.t(60, 138, 'suma el suyo', 's tg'));
  };

  xpLec('icf-ma-frecuencias-1', [
    ['Qué es una variable',
      xpMira('dibujo', 'Una **variable** es lo que se pregunta o se mide a cada persona y puede **cambiar** de una a otra.', { dib: variable, v: { a: 0, c: 0, n: 0 }, alto: 204 }, [
        ['Tenemos tres personas y a cada una le hacemos la misma pregunta.', { a: 1 }],
        ['El color de ojos cambia de una a otra: es una variable.', { c: 1 }],
        ['Su respuesta describe una cualidad: se llama variable cualitativa.', {}],
        ['La cantidad de primos también cambia, pero su respuesta es un número.', { n: 1 }],
        ['Cuando la respuesta es una cantidad, la variable es cuantitativa.', { c: 0.35 }],
      ], 'Cualitativa: la respuesta es una cualidad. Cuantitativa: la respuesta es una cantidad.'),
      xpHaz('fichas', 'Reparte cada variable según el tipo de respuesta que da.', { slots: [{ x: 87, y: 52, w: 158, h: 74, n: 2, et: 'cualitativa' }, { x: 253, y: 52, w: 158, h: 74, n: 2, et: 'cuantitativa' }],
        fichas: ['color de pelo', 'hermanos', 'masa', 'deporte'], meta: [['color de pelo', 'deporte'], ['hermanos', 'masa']], alto: 112, pista: 'Pregúntate si la respuesta es una palabra que describe o un número que dice cuánto.' },
        'El color y el deporte son cualidades; los hermanos y la masa son cantidades.')],
    ['Contar: frecuencia absoluta',
      xpMira('dibujo', 'La **frecuencia absoluta** de una respuesta es **cuántas veces** aparece. Contemos las frutas de 17 loncheras.', { dib: absoluta, v: { f: 0, n0: 0, n1: 0, n2: 0, t: 0 }, alto: 204 }, [
        ['Cada ficha es la respuesta de una lonchera. Así sueltas cuesta verlas.', {}],
        ['Primero cuento solo los bananos: son 8.', { f: 1, n0: 1 }],
        ['Después solo las uvas: aparecen 3 veces.', { f: 2, n1: 1 }],
        ['Por último las guayabas: son 6.', { f: 3, n2: 1 }],
        ['Las tres frecuencias suman 17, el total de loncheras.', { f: 0, t: 1 }, '$8 + 3 + 6 = 17$'],
      ], 'Frecuencia absoluta: cuántas veces sale cada respuesta. Todas juntas suman el total.'),
      xpHaz('fichas', 'El clima de 7 días: sol, nube, sol, lluvia, sol, lluvia, sol. Pon cada frecuencia.', { slots: fila('sol', 'lluvia', 'nube'), fichas: ['4', '2', '1', '3', '7'], meta: ['4', '2', '1'], alto: 96, pista: 'Cuenta una palabra a la vez. Las tres cantidades deben sumar 7.' },
        'Sol 4, lluvia 2 y nube 1: suman 7 días.')],
    ['La parte del total: frecuencia relativa',
      xpMira('dibujo', 'La **frecuencia relativa** dice qué **parte del total** es cada respuesta: su cantidad dividida entre el total.', { dib: relativa, v: { d: 0, b: 0, s: 0 }, alto: 192 }, [
        ['En 50 casas: 22 tienen perro, 13 gato y 15 ninguna mascota.', {}],
        ['Divido cada cantidad entre 50, que es el total de casas.', { d: 1 }, '$22 \\div 50 = 0.44$'],
        ['0.44 es 44 de cada 100: se escribe 44 %.', { b: 1 }, '$0.44 = 44\\,\\%$'],
        ['Los pedazos llenan toda la barra, sin sobrar ni faltar.', { s: 1 }, '$44 + 26 + 30 = 100$'],
        ['Así se comparan partes aunque cambie la cantidad de casas.', { d: 0.4 }],
      ], 'Relativa = absoluta ÷ total. Juntas, las relativas suman 1, o sea 100 %.'),
      xpHaz('fichas', 'De 20 sillas de un bus, 17 van ocupadas. Pon esa frecuencia relativa de dos formas.', { slots: fila('decimal', 'porcentaje'), fichas: ['0.85', '85 %', '0.17', '17 %', '8.5'], meta: ['0.85', '85 %'], alto: 96, pista: 'Divide las ocupadas entre el total de sillas; luego piensa cuántas serían de cada 100.' },
        '$17 \\div 20 = 0.85$, que es el 85 %.')],
    ['Sumar hacia adelante: frecuencia acumulada',
      xpMira('dibujo', 'Cuando las respuestas tienen **orden**, la **frecuencia acumulada** suma todo lo que va hasta un valor.', { dib: goles, v: { k: 0, s: 0 }, alto: 200 }, [
        ['En 10 partidos se anotó cuántos goles marcó un equipo.', {}],
        ['Hasta 0 goles hay 2 partidos: es el primer acumulado.', { k: 1 }, '$2$'],
        ['Hasta 1 gol: los 2 anteriores y 4 más. Van 6.', { k: 2 }, '$2 + 4 = 6$'],
        ['Hasta 2 goles se suman otros 3, y hasta 3 se suma el último.', { k: 4 }, '$6 + 3 = 9, \\; 9 + 1 = 10$'],
        ['El último acumulado siempre es el total de datos.', { s: 1 }],
      ], 'Acumulada: la frecuencia de un valor más las de todos los anteriores.'),
      xpHaz('casillas', 'Faltas a clase: 0 faltas, 5 personas; 1 falta, 3; 2 faltas, 4. Acumula.', { filas: [{ tex: '$\\text{hasta 0 faltas}$', r: '5' }, { tex: '$\\text{hasta 1 falta}$', r: '8' }, { tex: '$\\text{hasta 2 faltas}$', r: '12' }], fichas: ['5', '8', '12', '3', '4', '9'], pista: 'Cada fila suma la suya a todo lo que ya llevabas.' },
        '$5$, luego $5 + 3 = 8$ y $8 + 4 = 12$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En 40 casas hay: ninguna bicicleta en 18, una en 14 y dos en 8. Completa.', { filas: [{ tex: '$\\text{hasta una bicicleta}$', r: '32' }, { tex: '$\\text{relativa de «dos»}$', r: '20 %' }, { tex: '$\\text{más de ninguna}$', r: '22' }], fichas: ['32', '20 %', '22', '14', '8 %', '40'], pista: 'Para la primera suma dos filas; para la segunda divide entre 40.' },
        '$18 + 14 = 32$; $8 \\div 40 = 20\\,\\%$; y $40 - 18 = 22$.')],
  ], 'Cuenta para la absoluta, divide entre el total para la relativa y ve sumando para la acumulada.');

  const encuesta = (v, K) => {
    let h = K.f(v.p, caja(K, 70, 6, 200, 28, '¿a qué hora cenas?', 'fa'));
    const R = ['7', '8', '7', '6', '8', '7', '9', '7'];
    for (let i = 0; i < 8; i++) h += K.f(clip(v.g - i), K.c(30 + i * 40, 62, 13, 'fc') + K.t(30 + i * 40, 67, 'ABCDEFGH'[i], 's'));
    for (let i = 0; i < 8; i++) h += K.f(clip(v.r - i), K.r(15 + i * 40, 90, 30, 28, 'fg', 6) + K.t(30 + i * 40, 109, R[i], 's'));
    h += K.f(v.d, K.t(170, 142, 'cada respuesta es un dato', 'tg'));
    h += K.f(v.n, K.t(170, 164, '8 personas: 8 datos', 'ta'));
    return h + K.f(v.t, K.t(170, 188, 'la tabla los ordenará', 's tm'));
  };
  const falta = (v, K) => {
    let h = tabla(K, [60, 170, 275], 22, [['equipo', 'cuántos', 'relativa'], ['rojo', v.a > 0.5 ? '18' : '?', '0.3'], ['azul', '15', v.b > 0.5 ? '0.25' : '?'], ['verde', v.c > 0.5 ? '27' : '?', v.d > 0.5 ? '0.45' : '?'], ['total', '60', '1']], 28,
      (r, c) => (r === 1 && c === 1 && v.a > 0.5 ? 'fg' : r === 2 && c === 2 && v.b > 0.5 ? 'fg' : r === 3 && ((c === 1 && v.c > 0.5) || (c === 2 && v.d > 0.5)) ? 'fo' : ''));
    return h + K.t(170, 176, v.a > 0.5 && v.b < 0.5 ? '0.3 · 60 = 18' : v.b > 0.5 && v.c < 0.5 ? '15 ÷ 60 = 0.25' : v.c > 0.5 && v.d < 0.5 ? '60 − 18 − 15 = 27' : v.d > 0.5 ? '27 ÷ 60 = 0.45' : 'faltan cuatro casillas', 'ta');
  };

  xpAmplia('icf-ma-frecuencias-1', {
    conecta: 'icf-ma-datos-3',
    desde: [
      ['Desde cero: preguntar y anotar',
        xpMira('dibujo', 'Para saber algo de un grupo se hace una **encuesta**: la misma pregunta a varias personas.', { dib: encuesta, v: { p: 0, g: 0, r: 0, d: 0, n: 0, t: 0 }, alto: 200 }, [
          ['Antes viste muestras. Ahora aprenderás a ordenar lo que responden.', { p: 1 }],
          ['La pregunta se hace igual a cada persona del grupo.', { g: 8 }],
          ['Cada respuesta que se anota se llama dato.', { r: 8, d: 1 }],
          ['Aquí preguntamos a 8 personas, así que tenemos 8 datos.', { n: 1 }],
          ['Sueltos no dicen mucho: hay que contarlos y ordenarlos.', { t: 1 }],
        ], 'Encuesta: la misma pregunta a varias personas. Cada respuesta anotada es un dato.'),
        xpHaz('casillas', 'Respuestas anotadas: pizza, sopa, sopa, arroz, sopa, pizza, sopa. Completa.', { filas: [{ tex: '$\\text{datos anotados}$', r: '7' }, { tex: '$\\text{comidas distintas}$', r: '3' }, { tex: '$\\text{veces que sale sopa}$', r: '4' }], fichas: ['7', '3', '4', '2', '1', '8'], pista: 'Cada palabra de la lista es un dato; las que se repiten cuentan una sola vez como comida.' },
          'Hay 7 datos, 3 comidas distintas y la sopa aparece 4 veces.')],
    ],
    despues: [
      ['Más difícil: completar lo que falta',
        xpMira('dibujo', 'En una tabla, **absoluta, relativa y total** se ayudan: con dos de ellas se halla la tercera.', { dib: falta, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 190 }, [
          ['En un torneo hay 60 jugadores de tres equipos y faltan datos.', {}],
          ['Rojo es 0.3 del total: multiplico 0.3 por 60.', { a: 1 }, '$0.3 \\cdot 60 = 18$'],
          ['De azul sé la cantidad: la divido entre el total.', { b: 1 }, '$15 \\div 60 = 0.25$'],
          ['Verde es lo que falta para completar los 60.', { c: 1 }, '$60 - 18 - 15 = 27$'],
          ['Y su relativa sale dividiendo otra vez entre 60.', { d: 1 }, '$27 \\div 60 = 0.45$'],
        ], 'Cantidad = relativa · total. Relativa = cantidad ÷ total. Y las cantidades suman el total.'),
        xpHaz('casillas', 'Son 40 boletas de tres colores. Completa.', { filas: [{ tex: '$\\text{amarillas: relativa 0.35}$', r: '14' }, { tex: '$\\text{18 blancas: relativa}$', r: '0.45' }, { tex: '$\\text{las demás, grises}$', r: '8' }], fichas: ['14', '0.45', '8', '35', '0.18', '22'], pista: 'Multiplica la relativa por 40, divide la cantidad entre 40 y resta del total.' },
          '$0.35 \\cdot 40 = 14$, $18 \\div 40 = 0.45$ y $40 - 14 - 18 = 8$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En un grupo de 50 personas, 16 prefieren el cine. ¿Cuál es la frecuencia relativa de «cine»?', { letras: ABCD, paras: [['16'], ['0.32'], ['0.16'], ['32']], figura: figCine }, [
        ['Piden la parte del total: 16 de 50 personas.', {}, '$16 \\div 50$'],
        ['La A es la frecuencia absoluta: solo cuenta.', { luz: [0], nota: { 0: 'absoluta' }, fig: 1 }],
        ['La C trata el 16 como si fuera de cada cien.', { luz: [2], nota: { 2: 'sin dividir' } }],
        ['La D confunde 0.32 con 32: una parte no pasa de 1.', { luz: [3], nota: { 3: 'es 32 %' } }],
        ['16 entre 50 da 0.32. La correcta es la B.', { luz: [1], nota: { 1: 'correcta' }, fig: 2 }, '$16 \\div 50 = 0.32$'],
      ], 'Lee si piden cantidad, parte del total o suma hasta un valor.'),
      xpHaz('hoja', 'Edades de un equipo: 6 tienen 15 años, 10 tienen 16 y 4 tienen 17. ¿Qué porcentaje tiene 16 años o menos?', { modo: 'toca', letras: ABCD, meta: [1], paras: [['50 %'], ['80 %'], ['16 %'], ['20 %']], figura: figEdades, pista: '«16 o menos» junta dos edades. Después compara con todo el equipo.' }, '$6 + 10 = 16$ de $20$: el 80 %.')],
    cierre: 'Variable, dato, frecuencia absoluta, relativa y acumulada: con esas cinco palabras se arma cualquier tabla.',
  });

  // =================================================================================================== 2 · histogramas y líneas
  const intervalos = (v, K) => {
    const X = n => 30 + (n - 150) * 1.4, y = 96;
    let h = K.l(20, y, 320, y, 'lm');
    for (let i = 0; i <= 4; i++) h += K.l(X(150 + i * 50), y - 6, X(150 + i * 50), y + 6, 'lm') + K.t(X(150 + i * 50), y + 24, 150 + i * 50, 's');
    h += [182, 215, 247, 228, 306, 262].map(n => K.f(v.d, K.c(X(n), y - 12, 4, 'fG'))).join('');
    for (let i = 0; i < 4; i++) h += K.f(clip(v.t - i), K.r(X(150 + i * 50) + 2, 56, 66, 16, i === 1 ? 'fg' : 'fa', 4));
    h += K.f(v.u, K.t(X(225), 42, '[200, 250)', 'tg'));
    h += K.f(v.a, K.c(X(200), y, 6, 'fo') + K.t(X(200), 150, '200 entra', 's to'));
    h += K.f(v.b, K.c(X(250), y, 6, 'fF') + K.t(X(250), 172, '250 no entra', 's tf'));
    return h + K.t(170, 20, 'masa de aguacates, en gramos', 's tm');
  };
  const aguacates = (v, K) => {
    const alt = [4, 9, 5, 2];
    let h = rayas(K, 40, 310, 160, 12, 10, 2) + histo(K, alt.map((n, i) => n * clip(v.k - i)), { x0: 48, w: 62, base: 160, u: 12, desde: 150, ancho: 50, cls: i => (Math.round(v.f) === i + 1 ? 'fg' : 'fa') });
    h += K.t(179, 198, 'gramos', 's tm') + K.f(v.n, K.t(200, 20, 'altura: cuántos aguacates', 's ta'));
    return h + K.f(v.p, K.t(200, 40, 'barras pegadas', 's tg'));
  };
  const EDADES = [9, 11, 12, 14, 15, 15, 16, 18, 21, 23, 24, 29];
  const anchos = (v, K) => {
    const diez = v.w > 0.5, w = diez ? 10 : 5, desde = diez ? 0 : 5, n = diez ? 3 : 5;
    const alt = Array.from({ length: n }, (_, i) => EDADES.filter(d => d >= desde + i * w && d < desde + (i + 1) * w).length);
    return chips(K, EDADES.map(String), 4, 12, 22) + K.f(v.b, rayas(K, 40, 312, 164, 14, 7, 1) + histo(K, alt, { x0: 46, w: 260 / n, base: 164, u: 14, desde, ancho: w, num: i => alt[i] })) +
      K.t(170, 205, diez ? 'ancho 10: pocas barras, altas' : v.b > 0.5 ? 'ancho 5: más barras, bajas' : 'edades de una clase de danza', 's ta');
  };
  const salon = (v, K) => {
    const T = [18, 21, 24, 27, 25, 22], X = i => 52 + i * 52, Y = n => 168 - (n - 15) * 10;
    let h = K.t(170, 14, 'temperatura del salón (°C)', 's tm') + K.l(30, 168, 330, 168, 'lm') + T.map((_, i) => K.t(X(i), 186, `${8 + 2 * i} h`, 's tm')).join('');
    h += linea(K, T, X, Y, { hasta: v.k, num: true });
    h += K.f(v.s, K.l(X(0), 192, X(3), 192, 'lo gr') + K.t(130, 207, 'sube', 's to'));
    return h + K.f(v.b, K.l(X(3), 192, X(5), 192, 'lf gr') + K.t(260, 207, 'baja', 's tf'));
  };

  xpLec('icf-ma-frecuencias-2', [
    ['Intervalos: agrupar medidas',
      xpMira('dibujo', 'Un **intervalo** es un tramo de números. Sirve para agrupar medidas que casi nunca se repiten.', { dib: intervalos, v: { d: 0, t: 0, u: 0, a: 0, b: 0 }, alto: 184 }, [
        ['Se midió la masa de varios aguacates y casi todas salen distintas.', { d: 1 }],
        ['Partimos la recta en tramos iguales, de 50 gramos cada uno.', { t: 4 }],
        ['El tramo de 200 a menos de 250 se escribe con dos signos distintos.', { u: 1 }, '$[200, 250)$'],
        ['El corchete dice que el 200 sí pertenece a ese tramo.', { a: 1 }],
        ['El paréntesis dice que el 250 no: ese abre el tramo siguiente.', { b: 1 }],
      ], '[200, 250) incluye el 200 y llega hasta antes del 250. Así cada dato cae en un solo tramo.'),
      xpHaz('casillas', '¿En cuál intervalo se anota cada masa?', { filas: [{ tex: '$275$', r: '[250, 300)' }, { tex: '$199$', r: '[150, 200)' }, { tex: '$300$', r: '[300, 350)' }], fichas: ['[150, 200)', '[250, 300)', '[300, 350)', '[200, 250)'], pista: 'Si el número es un borde, pertenece al intervalo donde aparece junto al corchete.' },
        '275 va en [250, 300), 199 cabe en [150, 200) y 300 abre [300, 350).')],
    ['El histograma',
      xpMira('dibujo', 'Un **histograma** dibuja una barra por intervalo. Con tramos iguales, la **altura** dice cuántos datos cayeron ahí.', { dib: aguacates, v: { k: 0, f: 0, n: 0, p: 0 }, alto: 206 }, [
        ['Contamos 20 aguacates por intervalo. El primero reúne 4.', { k: 1 }, '$4$'],
        ['El segundo intervalo es el más lleno, con 9.', { k: 2, f: 2 }, '$9$'],
        ['Los otros dos tienen 5 y 2 aguacates.', { k: 4, f: 0 }, '$5, \\; 2$'],
        ['La altura de cada barra se lee en el eje de la izquierda.', { n: 1 }, '$4 + 9 + 5 + 2 = 20$'],
        ['Van pegadas porque donde termina un tramo empieza el otro.', { p: 1 }],
      ], 'Histograma: intervalos seguidos, barras pegadas y la altura dice la frecuencia.'),
      xpHaz('dibujo', 'En [0, 3) hay 5 datos, en [3, 6) hay 8 y en [6, 9) hay 3. Sube las barras.', { dib: (v, K) => rayas(K, 40, 310, 160, 14, 9, 1) + histo(K, [v.a, v.b, v.c], { x0: 48, w: 86, base: 160, u: 14, ancho: 3 }), v: { a: 1, b: 1, c: 1 }, metas: { a: 5, b: 8, c: 3 }, alto: 200,
        manijas: ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 9, paso: 1, r: 11, en: v => [91 + i * 86, 160 - v[k] * 14], de: (x, y) => (160 - y) / 14 })), pista: 'Cada barra sube hasta la raya con el número de datos de su intervalo.' },
        'Las tres barras miden 5, 8 y 3.')],
    ['Cambiar el ancho',
      xpMira('dibujo', 'El **ancho** de un intervalo es su final menos su comienzo. Al cambiarlo cambia la **forma**.', { dib: anchos, v: { b: 0, w: 0 }, alto: 212 }, [
        ['Estas son las edades de 12 personas de una clase de danza.', {}],
        ['Con intervalos de 5 años salen cinco barras.', { b: 1 }, '$10 - 5 = 5$'],
        ['La barra más alta es la de 15 a menos de 20.', {}],
        ['Con ancho 10 quedan tres barras, y la del centro crece.', { w: 1 }],
        ['Son las mismas 12 personas: solo cambió cómo se agruparon.', { b: 0.99 }],
      ], 'Más ancho: menos barras y, por lo general, más llenas. Los datos y su total no cambian.'),
      xpHaz('casillas', 'Con los datos 2, 4, 11, 13, 14, 19, 27 y 28, cuenta cuántos caen en cada tramo.', { filas: [{ tex: '$[0, 10)$', r: '2' }, { tex: '$[10, 20)$', r: '4' }, { tex: '$[0, 20)$', r: '6' }], fichas: ['2', '4', '6', '3', '8', '5'], pista: 'El último tramo junta los dos primeros.' },
        'Hay 2 datos, luego 4, y juntos son 6.')],
    ['La gráfica de líneas',
      xpMira('dibujo', 'Una **gráfica de líneas** muestra cómo **cambia** una cantidad con el paso del tiempo.', { dib: salon, v: { k: 0, s: 0, b: 0 }, alto: 214 }, [
        ['Cada punto es una medida: a las 8 el salón marca 18 grados.', { k: 1 }],
        ['Cada dos horas se anota otra y se unen en orden.', { k: 4 }],
        ['Mientras la línea va hacia arriba, la temperatura sube.', { s: 1 }],
        ['Después de las 14 horas la línea desciende.', { k: 6, b: 1 }],
        ['La raya entre dos puntos orienta: ahí no se midió.', { s: 0.35, b: 0.35 }],
      ], 'Hacia la derecha pasa el tiempo; si la línea sube, la cantidad crece; si baja, disminuye.'),
      xpHaz('casillas', 'Una cantidad vale 12, 15, 15 y 11 en cuatro días. Di qué hace en cada paso.', { filas: [{ tex: '$\\text{del día 1 al 2}$', r: 'sube' }, { tex: '$\\text{del día 2 al 3}$', r: 'igual' }, { tex: '$\\text{del día 3 al 4}$', r: 'baja' }], fichas: ['sube', 'igual', 'baja', 'salta'], pista: 'Compara el número del comienzo de cada paso con el del final.' },
        'De 12 a 15 sube, de 15 a 15 se mantiene y de 15 a 11 baja.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un histograma muestra 7 encomiendas en [0, 4) kg, 11 en [4, 8) y 2 en [8, 12). Completa.', { filas: [{ tex: '$\\text{encomiendas en total}$', r: '20' }, { tex: '$\\text{de menos de 8 kg}$', r: '18' }, { tex: '$\\text{ancho de cada tramo}$', r: '4' }], fichas: ['20', '18', '4', '12', '8', '13'], pista: 'Suma alturas para contar. El ancho es la resta de dos bordes vecinos.' },
        '$7 + 11 + 2 = 20$, $7 + 11 = 18$ y $4 - 0 = 4$.')],
  ], 'Intervalos sin huecos ni repeticiones, barras pegadas para contar y líneas para seguir un cambio.');

  const medir = (v, K) => {
    let h = chips(K, ['182', '215', '247', '228', '306', '262'], 8, 6, 48);
    h += K.f(v.r, K.t(170, 54, 'seis medidas, ninguna repetida', 'ta'));
    const ord = ['182', '215', '228', '247', '262', '306'];
    h += K.f(v.o, chips(K, ord, 68, 6, 48, () => 'fa') + K.t(170, 108, 'ordenadas de menor a mayor', 's tm'));
    h += K.f(v.g, K.r(18, 124, 100, 34, 'fg', 8) + K.t(68, 146, '1 liviano', 's') + K.r(122, 124, 112, 34, 'fa', 8) + K.t(178, 146, '3 medianos', 's') + K.r(238, 124, 84, 34, 'ff', 8) + K.t(280, 146, '2 grandes', 's'));
    return h + K.f(v.t, K.t(170, 184, 'agrupar: contar por tramos', 'tg'));
  };
  const calla = (v, K) => {
    let h = rayas(K, 40, 300, 140, 14, 8, 2) + histo(K, [4, 6], { x0: 70, w: 100, base: 140, u: 14, num: i => [4, 6][i], cls: i => (v.s > 0.5 ? 'fo' : i === 1 && v.q > 0.5 ? 'ff' : 'fa') });
    h += K.f(v.s, K.t(170, 22, 'menos de 20: 4 + 6 = 10', 'to'));
    h += K.f(v.q, K.t(170, 186, '¿cuántos valen 15? no se sabe', 's tf'));
    return h + K.f(v.m, K.l(120, 140, 220, 140, 'lg gr') + K.t(170, 205, '¿de 5 a 15? tampoco', 's tg'));
  };

  xpAmplia('icf-ma-frecuencias-2', {
    conecta: 'icf-ma-frecuencias-1',
    desde: [
      ['Desde cero: medir y agrupar',
        xpMira('dibujo', 'Contaste respuestas repetidas. Al **medir**, casi todos los datos salen distintos.', { dib: medir, v: { r: 0, o: 0, g: 0, t: 0 }, alto: 196 }, [
          ['Pesamos seis aguacates en una balanza, en gramos.', {}],
          ['Ninguna medida se repite: contar cada una no ayuda.', { r: 1 }],
          ['Primero conviene ordenarlas de la menor a la mayor.', { o: 1 }],
          ['Luego se forman grupos de medidas parecidas.', { g: 1 }],
          ['Contar cuántas quedan en cada grupo sí muestra algo.', { t: 1 }],
        ], 'Cuando los datos son medidas variadas, se ordenan y se cuentan por grupos.'),
        xpHaz('casillas', 'Ordena en tu cabeza 41, 18, 33, 27 y 12, y completa.', { filas: [{ tex: '$\\text{el menor}$', r: '12' }, { tex: '$\\text{el mayor}$', r: '41' }, { tex: '$\\text{cuántos pasan de 20}$', r: '3' }], fichas: ['12', '41', '3', '18', '2', '33'], pista: 'Recorre la lista buscando primero el número más pequeño.' },
          'El menor es 12, el mayor 41, y pasan de 20 tres datos: 27, 33 y 41.')],
    ],
    despues: [
      ['Más difícil: lo que el histograma calla',
        xpMira('dibujo', 'Un histograma dice **cuántos** datos hay en cada tramo, pero no **cuánto vale** cada uno.', { dib: calla, v: { s: 0, q: 0, m: 0 }, alto: 214 }, [
          ['Hay 4 datos de 0 a menos de 10, y 6 de 10 a menos de 20.', {}],
          ['Sí se puede saber cuántos son menores que 20.', { s: 1 }, '$4 + 6 = 10$'],
          ['No se sabe cuántos valen exactamente 15.', { s: 0, q: 1 }],
          ['Tampoco cuántos hay de 5 a 15: esos números parten las barras.', { q: 0.4, m: 1 }],
          ['Solo se responde con certeza cuando se cortan en los bordes.', { s: 1 }],
        ], 'Con un histograma se suman tramos completos. Lo que pasa dentro de un tramo no se ve.'),
        xpHaz('fichas', 'Un histograma usa los tramos [0, 5) y [5, 10). Reparte las preguntas.', { slots: [{ x: 87, y: 52, w: 158, h: 74, n: 2, et: 'se puede saber' }, { x: 253, y: 52, w: 158, h: 74, n: 2, et: 'no se sabe' }],
          fichas: ['menos de 5', 'justo 7', 'en total', 'más de 8'], meta: [['menos de 5', 'en total'], ['justo 7', 'más de 8']], alto: 112, pista: 'Mira si la pregunta usa un borde de los tramos o un número de la mitad.' },
          'Se sabe lo que usa tramos completos; el 7 y el 8 quedan dentro de un tramo.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un histograma de edades muestra 9 personas en [10, 20), 15 en [20, 30) y 6 en [30, 40). ¿Cuántas tienen 20 o más?', { letras: ABCD, paras: [['15'], ['24'], ['21'], ['9']], figura: figHistoEdades }, [
        ['«20 o más» toma los tramos que empiezan en 20 o después.', { fig: 1 }],
        ['La A mira solo un tramo y olvida el último.', { luz: [0], nota: { 0: 'a medias' }, fig: 2 }],
        ['La B suma los dos primeros tramos.', { luz: [1], nota: { 1: '9 + 15' }, fig: 3 }],
        ['La D cuenta a quienes tienen menos de 20.', { luz: [3], nota: { 3: 'al revés' }, fig: 4 }],
        ['15 más 6 son 21. La correcta es la C.', { luz: [2], nota: { 2: 'correcta' }, fig: 5 }, '$15 + 6 = 21$'],
      ], 'Decide qué tramos cumplen la frase antes de sumar.'),
      xpHaz('hoja', 'Tiempos de carrera: 8 personas en [30, 40) min, 12 en [40, 50) y 5 en [50, 60). Toca cuántas tardan menos de 50.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['12'], ['17'], ['20'], ['25']], figura: figTiempos, pista: 'Junta todos los tramos que terminan en 50 o antes.' }, '$8 + 12 = 20$ personas.')],
    cierre: 'Corchete incluye, paréntesis no; el histograma cuenta por tramos y la línea muestra el cambio.',
  });

  // =================================================================================================== 3 · escoger y comparar gráficas
  const preguntas = (v, K) => {
    const q = Math.round(v.q);
    let h = '';
    if (q === 1) h = K.t(170, 20, '¿cómo creció la planta?', 'ta') + K.l(60, 160, 290, 160, 'lm') + linea(K, [4, 7, 12, 18, 21], i => 80 + i * 48, n => 160 - n * 5.4, {}) + K.t(170, 190, 'líneas: sigue un cambio', 'tg');
    if (q === 2) h = K.t(170, 20, '¿qué ruta lleva más gente?', 'ta') + K.l(50, 160, 300, 160, 'lm') + barras(K, [40, 65, 30], { base: 160, u: 1.8, nombres: ['ruta 1', 'ruta 2', 'ruta 3'], num: i => [40, 65, 30][i] }) + K.t(170, 197, 'barras: compara cantidades', 'tg');
    if (q === 3) h = K.t(170, 20, '¿qué parte del gasto va al aseo?', 'ta') + torta(K, 170, 96, 64, [20, 55, 25], { cls: ['fg', 'fa', 'ff'], rot: i => ['aseo', 'comida', 'otros'][i] }) + K.t(170, 190, 'circular: partes de un total', 'tg');
    if (q === 4) h = K.t(170, 20, '¿cómo se reparten los tiempos?', 'ta') + histo(K, [3, 8, 6, 2], { x0: 60, w: 55, base: 150, u: 13, desde: 20, ancho: 5 }) + K.t(170, 197, 'histograma: medidas por tramos', 'tg');
    return h || K.t(170, 100, 'primero, la pregunta', 'b ta') + K.r(70, 120, 200, 4, 'fa', 2);
  };
  const veredas = (v, K) => {
    let h = K.t(90, 20, 'vereda Alta', 's ta') + K.t(250, 20, 'vereda Baja', 's tg') + K.t(90, 40, '12 de 40 con huerta', 's') + K.t(250, 40, '9 de 15 con huerta', 's');
    h += K.l(30, 164, 310, 164, 'lm');
    const pc = v.p > 0.5;
    h += barras(K, [12 + 18 * clip(v.p), 9 + 51 * clip(v.p)], { base: 164, u: 1.6, x0: 90, paso: 160, w: 60, cls: i => (i ? 'fg' : 'fa'), num: i => (v.b > 0.5 ? (pc ? [`${12 + R(18 * v.p)} %`, `${9 + R(51 * v.p)} %`][i] : [12, 9][i]) : null) });
    return h + K.t(170, 186, pc ? 'en porcentaje: gana la Baja' : v.b > 0.5 ? 'en familias: gana la Alta' : 'dos veredas, distinto tamaño', 's ta');
  };
  const justo = (v, K) => {
    const mal = v.m > 0.5, et = mal ? [0, 50, 100, 200, 250] : [0, 50, 100, 150, 200];
    let h = K.l(80, 20, 80, 160);
    for (let k = 0; k < 5; k++) { const y = 160 - k * 34; h += K.l(76, y, 300, y, k ? 'ls' : 'lm') + K.f(v.e, K.t(60, y + 4, et[k], mal && k === 3 ? 'tf' : '')); }
    h += K.f(v.b, K.r(130, 160 - 68, 46, 68, 'fa', 0) + K.r(220, 160 - (mal ? 102 : 136), 46, mal ? 102 : 136, 'fg', 0) + K.t(153, 178, '100', 's') + K.t(243, 178, '200', 's'));
    return h + K.t(180, 198, mal ? 'un salto es más grande: engaña' : v.b > 0.5 ? 'doble dato, doble altura' : 'de raya a raya, siempre igual', mal ? 's tf' : 's ta');
  };
  const tiendas = (v, K) => {
    let h = K.t(20, 20, 'tienda 1: 40 ventas', 's', 'start') + K.f(v.a, cien(K, 28, [50, 30, 20], { rot: i => `${[50, 30, 20][i]} %` }));
    h += K.t(20, 90, 'tienda 2: 80 ventas', 's', 'start') + K.f(v.b, cien(K, 98, [20, 30, 50], { rot: i => `${[20, 30, 50][i]} %` }));
    h += K.f(v.l, ['efectivo', 'tarjeta', 'celular'].map((t, i) => K.r(30 + i * 104, 142, 12, 12, ['fa', 'fg', 'ff'][i], 3) + K.t(48 + i * 104, 152, t, 's', 'start')).join(''));
    return h + K.f(v.r, K.t(170, 182, 'celular: la mitad en la tienda 2', 's tf'));
  };

  xpLec('icf-ma-frecuencias-3', [
    ['Una pregunta, una gráfica',
      xpMira('dibujo', 'Antes de dibujar, mira **qué pregunta** se quiere responder. Cada gráfica sirve para algo.', { dib: preguntas, v: { q: 0 }, alto: 204 }, [
        ['No hay una gráfica mejor para todo: depende de la pregunta.', {}],
        ['Para ver cómo cambia algo en el tiempo, van las líneas.', { q: 1 }],
        ['Para comparar cantidades de varias categorías, las barras.', { q: 2 }],
        ['Para ver las partes de un total, la gráfica circular.', { q: 3 }],
        ['Para ver cómo se reparten medidas en tramos, el histograma.', { q: 4 }],
      ], 'Cambio: líneas. Comparación: barras. Partes de un todo: circular. Medidas por tramos: histograma.'),
      xpHaz('fichas', 'Pon la gráfica que responde mejor a cada pregunta.', { slots: [{ x: 90, y: 46, w: 120, et: 'bebé, mes a mes' }, { x: 250, y: 46, w: 120, et: 'estatura de 6 jugadores' }],
        fichas: ['líneas', 'barras', 'circular'], meta: ['líneas', 'barras'], alto: 96, pista: 'Una pregunta sigue un cambio y la otra compara cantidades.' },
        'El crecimiento va en líneas y la comparación de jugadores en barras.')],
    ['Grupos de distinto tamaño',
      xpMira('dibujo', 'Si dos grupos **no miden lo mismo**, las cantidades solas pueden confundir.', { dib: veredas, v: { b: 0, p: 0 }, alto: 194 }, [
        ['Comparamos cuántas familias tienen huerta en dos veredas.', {}],
        ['Contando familias, la Alta tiene más: 12 contra 9.', { b: 1 }],
        ['Pero en la Alta viven 40 familias y en la Baja solo 15.', {}],
        ['En porcentaje, la Alta llega a 30 % y la Baja a 60 %.', { p: 1 }, '$12 \\div 40 = 30\\,\\%, \\; 9 \\div 15 = 60\\,\\%$'],
        ['La parte con huerta es el doble en la vereda pequeña.', { b: 0.99 }],
      ], 'Para comparar la parte de cada grupo, divide cada cantidad entre su propio total.'),
      xpHaz('fichas', 'El equipo rojo ganó 7 de 10 juegos y el azul, 12 de 30. Pon cada porcentaje.', { slots: fila('rojo', 'azul'), fichas: ['70 %', '40 %', '7 %', '12 %', '58 %'], meta: ['70 %', '40 %'], alto: 96, pista: 'Cada equipo se divide entre los juegos que él mismo jugó.' },
        '$7 \\div 10 = 70\\,\\%$ y $12 \\div 30 = 40\\,\\%$.')],
    ['El eje debe ser justo',
      xpMira('dibujo', 'En el **eje**, de una raya a la siguiente se debe avanzar **siempre lo mismo**.', { dib: justo, v: { e: 0, b: 0, m: 0 }, alto: 206 }, [
        ['Las rayas están separadas por la misma distancia.', {}],
        ['Entonces sus números deben crecer con saltos iguales.', { e: 1 }, '$0, 50, 100, 150, 200$'],
        ['Así, un dato el doble de grande tiene una barra el doble de alta.', { b: 1 }],
        ['Si un salto vale más que los otros, las alturas engañan.', { m: 1 }, '$100 \\to 200$'],
        ['Con barras, además, el eje arranca en cero.', { m: 0 }],
      ], 'Rayas igual de separadas, saltos iguales; y en barras, el cero en la base.'),
      xpHaz('casillas', 'El eje dice 0, ?, 40, ? y 80, con rayas igual de separadas.', { filas: [{ tex: '$\\text{primer hueco}$', r: '20' }, { tex: '$\\text{segundo hueco}$', r: '60' }], fichas: ['20', '60', '10', '50', '30'], pista: 'De 0 a 40 hay dos saltos iguales.' },
        'Cada salto vale 20: 0, 20, 40, 60, 80.')],
    ['Barras apiladas',
      xpMira('dibujo', 'Una **barra del 100 %** por grupo apila sus partes y deja **comparar** grupos distintos.', { dib: tiendas, v: { a: 0, b: 0, l: 0, r: 0 }, alto: 192 }, [
        ['Dos tiendas anotaron cómo les pagan sus clientes.', {}],
        ['La primera barra reparte sus 40 ventas en tres pedazos.', { a: 1, l: 1 }],
        ['La segunda hace lo mismo con sus 80 ventas.', { b: 1 }],
        ['Las barras miden igual porque cada una es el 100 %.', {}],
        ['Se ve enseguida dónde pesa más el pago con celular.', { r: 1 }],
      ], 'En barras apiladas al 100 % se comparan partes; las cantidades se hallan con el total de cada grupo.'),
      xpHaz('dibujo', 'En una tienda, 30 % paga en efectivo y el resto con tarjeta. Mueve el corte.', { dib: (v, K) => K.t(170, 28, 'corte de la barra', 's tm') + cien(K, 60, [v.c, 100 - v.c], { rot: () => '' }) + K.t(20, 112, '0 %', 's tm', 'start') + K.t(170, 112, '50 %', 's tm') + K.t(320, 112, '100 %', 's tm', 'end'), v: { c: 70 }, metas: { c: 30 }, alto: 180,
        manijas: [{ k: 'c', min: 5, max: 95, paso: 5, et: 'efectivo (%)' }], pista: 'El primer pedazo de la barra es el de efectivo.' },
        'El corte queda en el 30 % y a la derecha queda el 70 % de tarjeta.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En el club A, 18 de 60 socios nadan; en el B, 12 de 25. Completa.', { filas: [{ tex: '$\\text{nadan en A}$', r: '30 %' }, { tex: '$\\text{nadan en B}$', r: '48 %' }, { tex: '$\\text{mayor parte}$', r: 'club B' }], fichas: ['30 %', '48 %', 'club B', 'club A', '18 %', '12 %'], pista: 'Divide cada cantidad entre los socios de su club.' },
        'A: $18 \\div 60 = 30\\,\\%$. B: $12 \\div 25 = 48\\,\\%$.')],
  ], 'Escoge según la pregunta, compara con porcentajes y no aceptes un eje con saltos desiguales.');

  const trio = (v, K) => {
    const d = [12, 6, 6], nom = ['arepa', 'jugo', 'café'], C = ['fa', 'fg', 'ff'];
    let h = K.t(170, 16, 'pedidos: arepa 12, jugo 6, café 6', 's');
    h += K.f(v.b, K.l(18, 150, 118, 150, 'lm') + barras(K, d, { base: 150, u: 7, x0: 36, paso: 32, w: 24, cls: i => C[i], num: i => d[i] }) + K.t(68, 172, 'barras', 's tm'));
    h += K.f(v.c, torta(K, 176, 104, 44, [50, 25, 25], {}) + K.t(176, 172, 'circular', 's tm'));
    h += K.f(v.l, K.l(236, 150, 326, 150, 'lm') + linea(K, [8, 11, 14], i => 248 + i * 33, n => 150 - n * 6, { num: false }) + K.t(281, 172, 'líneas: clientes', 's tm'));
    return h + K.f(v.n, nom.map((t, i) => K.r(60 + i * 86, 188, 12, 12, C[i], 3) + K.t(78 + i * 86, 198, t, 's', 'start')).join(''));
  };
  const sostiene = (v, K) => {
    let h = K.t(20, 18, 'colegio A: 30 personas', 's', 'start') + cien(K, 26, [50, 50], { cls: ['fa', 'fc'], rot: i => (i ? '' : '50 % usa bus') });
    h += K.t(20, 84, 'colegio B: 200 personas', 's', 'start') + cien(K, 92, [20, 80], { cls: ['fg', 'fc'], rot: i => (i ? '' : '20 %') });
    h += K.f(v.p, K.t(170, 144, 'la parte es mayor en A', 'ta'));
    h += K.f(v.n, K.t(94, 168, 'A: 15 personas', 's ta') + K.t(250, 168, 'B: 40 personas', 's tg'));
    return h + K.f(v.m, K.t(170, 192, 'pero las personas son más en B', 'tf'));
  };

  xpAmplia('icf-ma-frecuencias-3', {
    conecta: 'icf-ma-frecuencias-2',
    desde: [
      ['Desde cero: tres figuras',
        xpMira('dibujo', 'Hay **varias formas** de dibujar datos. Recordemos tres figuras.', { dib: trio, v: { b: 0, c: 0, l: 0, n: 0 }, alto: 206 }, [
          ['En una cafetería se anotaron los pedidos de una mañana.', {}],
          ['Las barras muestran cada cantidad con una altura.', { b: 1, n: 1 }],
          ['La circular reparte un círculo: la mitad es arepa.', { c: 1 }, '$12 \\div 24 = 50\\,\\%$'],
          ['Las líneas siguen otro dato: clientes a las 7, 8 y 9.', { l: 1 }],
          ['Cada figura deja ver con facilidad una cosa distinta.', { n: 0.99, l: 0.5 }],
        ], 'Barras: alturas. Circular: partes de un total. Líneas: medidas seguidas en el tiempo.'),
        xpHaz('casillas', '¿Qué figura es?', { filas: [{ tex: '$\\text{un círculo en sectores}$', r: 'circular' }, { tex: '$\\text{rectángulos separados}$', r: 'barras' }, { tex: '$\\text{puntos unidos en orden}$', r: 'líneas' }], fichas: ['circular', 'barras', 'líneas', 'tabla'], pista: 'Piensa en la forma que tiene cada dibujo.' },
          'Sectores: circular. Rectángulos: barras. Puntos unidos: líneas.')],
    ],
    despues: [
      ['Más difícil: qué sostiene la figura',
        xpMira('dibujo', 'Una figura en porcentajes habla de **partes**. Para hablar de **personas** hace falta cada total.', { dib: sostiene, v: { p: 0, n: 0, m: 0 }, alto: 202 }, [
          ['Dos colegios de distinto tamaño dicen qué parte usa bus.', {}],
          ['Con los porcentajes se ve que la parte es mayor en A.', { p: 1 }],
          ['Para contar personas se aplica el porcentaje a cada total.', { n: 1 }, '$0.5 \\cdot 30 = 15, \\; 0.2 \\cdot 200 = 40$'],
          ['En B hay más personas en bus, aunque su parte sea menor.', { m: 1 }],
          ['Antes de afirmar algo, pregúntate si habla de partes o de personas.', { p: 0.4 }],
        ], 'Un porcentaje mayor no significa más personas: depende del tamaño de cada grupo.'),
        xpHaz('casillas', 'En A, 40 % de 50 personas leen; en B, 10 % de 300.', { filas: [{ tex: '$\\text{leen en A}$', r: '20' }, { tex: '$\\text{leen en B}$', r: '30' }, { tex: '$\\text{mayor parte}$', r: 'A' }], fichas: ['20', '30', 'A', 'B', '40', '10'], pista: 'Saca cada porcentaje del total de su grupo.' },
          'A tiene 20 lectores y B tiene 30, pero la parte es mayor en A.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En la jornada A, 45 de 90 estudiantes van a un taller; en la B, 36 de 48. ¿Qué es cierto?', { letras: ABCD, paras: [['La parte es mayor en A'], ['La parte es mayor en B'], ['Las dos partes son iguales'], ['No se puede comparar']], figura: figJornadas }, [
        ['Antes de mirar las opciones, calculo las dos partes.', {}, '$45 \\div 90 = 50\\,\\%, \\; 36 \\div 48 = 75\\,\\%$'],
        ['La A se deja llevar porque 45 es más que 36.', { luz: [0], nota: { 0: 'miró cantidades' }, fig: 1 }],
        ['La C no hizo las divisiones.', { luz: [2], nota: { 2: '50 ≠ 75' }, fig: 2 }],
        ['La D olvida que con porcentajes sí se compara.', { luz: [3], nota: { 3: 'sí se puede' } }],
        ['75 % es mayor que 50 %: la correcta es la B.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Calcula cada parte con su total y solo entonces compara.'),
      xpHaz('hoja', 'Se quiere mostrar qué parte del presupuesto de una fiesta va a cada gasto. Toca la figura más adecuada.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['Líneas'], ['Histograma'], ['Circular'], ['Un solo número']], pista: 'Los gastos son pedazos que juntos forman todo el presupuesto.' }, 'La circular muestra las partes de un total.')],
    cierre: 'La pregunta escoge la figura, el porcentaje permite comparar y el total convierte partes en personas.',
  });
}
