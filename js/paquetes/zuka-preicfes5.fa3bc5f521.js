// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-det-icf-ma-frecuencias.js
// Lecciones muy detalladas del mundo «icf-ma-frecuencias» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Se
// supone que no se sabe nada de tablas ni de gráficas: cada palabra y cada signo se explica, antes de cada ejercicio hay un «Paso a
// paso» y los ejercicios van intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la
// explicación. Usa las piezas de dibujo FRX (js/explora-icf-ma-frecuencias.js).
{
  const { N, clip, fila, caja, chips, tabla, rayas, barras, histo, cien, torta, linea } = FRX, R = Math.round;
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([t, r]) => ({ tex: t, r })), fichas, pista }, idea);
  const T = t => `$\\text{${t.replace(/%/g, '\\%')}}$`;   // en TeX, el % suelto es un comentario
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 8, y, 158, 32, v[`m${i}`], 'ff') + K.l(26, y + 28, 148, y + 28, 'lf') + caja(K, 174, y, 158, 32, v[`b${i}`], 'fo'));
    }
    return h;
  };
  // Manija de la punta de una barra: i-ésima de las que empiezan en x0, separadas `paso`.
  const man = (k, x, base, u, max, paso = 1) => ({ k, min: 0, max, paso, r: 11, en: v => [x, base - v[k] * u], de: (px, y) => (base - y) / u });

  // ============================================================================================ 1 · variables y frecuencias
  const numeros = (v, K) => {
    let h = K.f(v.c, K.t(60, 24, 'se cuenta', 's ta') + [0, 1, 2].map(i => K.c(36 + i * 24, 48, 9, 'fa')).join('') + K.t(60, 80, '3 gatos', 's') + K.t(60, 100, '0, 1, 2, 3…', 's tm'));
    h += K.f(v.m, K.t(180, 24, 'se mide', 's tg') + K.r(140, 40, 80, 16, 'fg', 4) + [0, 1, 2, 3, 4].map(i => K.l(140 + i * 20, 40, 140 + i * 20, 50)).join('') + K.t(180, 80, '3.7 metros', 's') + K.t(180, 100, 'admite coma', 's tm'));
    h += K.f(v.n, K.t(288, 24, 'solo nombra', 's tf') + K.r(258, 32, 60, 40, 'ff', 8) + K.t(288, 58, '47', 'b') + K.t(288, 90, 'ruta 47', 's') + K.t(288, 108, 'cualitativa', 's tf'));
    h += K.f(v.r, K.l(14, 124, 232, 124, 'la gr') + K.t(122, 146, 'cuantitativas', 'ta'));
    return h + K.f(v.d, K.t(60, 172, 'discreta', 's ta') + K.t(180, 172, 'continua', 's tg'));
  };
  const VIAJES = ['metro', 'moto', 'metro', 'a pie', 'moto', 'metro', 'metro', 'moto', 'a pie', 'metro', 'moto', 'metro'];
  const columnas = (v, K) => {
    const cats = ['metro', 'moto', 'a pie'], usadas = R(v.k);
    let h = chips(K, VIAJES, 4, 6, 50, i => (i < usadas ? 'fc d' : 'fc')) + rayas(K, 50, 310, 172, 16, 6, 1);
    cats.forEach((c, j) => { const n = VIAJES.slice(0, usadas).filter(x => x === c).length; h += K.r(76 + j * 80, 172 - n * 16, 48, n * 16, ['fa', 'fg', 'ff'][j], 0) + K.t(100 + j * 80, 190, c, 's'); });
    return h + K.f(v.t, K.t(170, 70, '6 + 4 + 2 = 12', 'to'));
  };
  const partes = (v, K) => {
    let h = '';
    for (let i = 0; i < 20; i++) h += K.r(25 + i % 10 * 29, 34 + Math.floor(i / 10) * 32, 26, 28, i < v.k - 0.01 ? 'fg' : 'fc', 4);
    h += K.f(v.a, K.t(170, 22, '5 de 20 cuadros', 's tg'));
    h += K.f(v.f, K.t(60, 126, '5/20', 'b ta') + K.t(60, 148, 'fracción', 's tm'));
    h += K.f(v.d, K.t(170, 126, '0.25', 'b ta') + K.t(170, 148, '5 ÷ 20', 's tm'));
    h += K.f(v.p, K.t(280, 126, '25 %', 'b ta') + K.t(280, 148, '25 de cada 100', 's tm'));
    return h + K.f(v.t, K.t(170, 182, 'tres formas de decir la misma parte', 's'));
  };
  const tablaBebida = (v, K) => {
    const a = v.a > 0.5, b = v.b > 0.5, c = v.c > 0.5, d = v.d > 0.5;
    return tabla(K, [60, 170, 275], 22, [['bebida', 'cuántos', 'relativa'], ['agua', '11', a ? '44 %' : '?'], ['avena', b ? '5' : '?', '20 %'], ['leche', c ? '9' : '?', d ? '36 %' : '?'], ['total', '25', '100 %']], 30,
      (r, k) => (r === 1 && k === 2 && a ? 'fg' : r === 2 && k === 1 && b ? 'fg' : r === 3 && ((k === 1 && c) || (k === 2 && d)) ? 'fo' : '')) +
      K.t(170, 184, d ? '9 ÷ 25 = 0.36' : c ? '25 − 11 − 5 = 9' : b ? '0.20 · 25 = 5' : a ? '11 ÷ 25 = 0.44' : 'faltan datos', 'ta');
  };
  const barraMusica = (v, K) => {
    const pc = [16, 44, 40], nom = ['salsa', 'cumbia', 'rock'];
    let h = K.t(170, 18, '25 personas: salsa 4, cumbia 11, rock 10', 's');
    h += K.r(20, 54, 300, 36, 'fc', 5);
    for (let n = 0; n <= 100; n += 10) h += K.l(20 + 3 * n, 94, 20 + 3 * n, 100, 'lm');
    h += [0, 50, 100].map(n => K.t(20 + 3 * n, 118, `${n} %`, 's tm')).join('');
    let a = 0;
    pc.forEach((n, i) => { h += K.f(clip(v.k - i), K.r(20 + 3 * a, 54, 3 * n, 36, ['fa', 'fg', 'ff'][i], 3) + K.t(20 + 3 * a + 1.5 * n, 77, `${n} %`, 's') + K.t(20 + 3 * a + 1.5 * n, 44, nom[i], 's tm')); a += n; });
    h += K.f(v.u, K.l(68, 54, 68, 136, 'la gr') + K.t(68, 152, 'corte en 16', 's ta'));
    h += K.f(v.s, K.l(200, 54, 200, 136, 'lg gr') + K.t(200, 152, 'corte en 60', 's tg'));
    return h + K.f(v.t, K.t(170, 180, '16 + 44 = 60', 'b to'));
  };
  const todo = (v, K) => {
    let h = K.t(170, 18, '6 respuestas son el 30 %', 'ta') + K.r(20, 42, 300, 32, 'fc', 5);
    for (let i = 0; i < 10; i++) h += K.f(clip(v.k - i), K.r(20 + i * 30, 42, 30, 32, i < 3 && v.k <= 3.01 ? 'fg' : i < 3 ? 'fg' : 'fa', 2));
    for (let i = 0; i < 10; i++) h += K.f(clip(v.n - i), K.t(35 + i * 30, 63, 2, 's'));
    h += K.f(v.a, K.t(65, 96, '30 %: 6', 's tg')) + K.f(v.b, K.t(170, 120, 'cada 10 %: 6 ÷ 3 = 2', 's'));
    return h + K.f(v.t, K.t(170, 156, 'el 100 %: 10 · 2 = 20', 'b to') + K.t(170, 180, 'respondieron 20 personas', 's tm'));
  };
  const escalera = (v, K) => {
    const f = [6, 2, 7, 3], ac = [6, 8, 15, 18];
    let h = tabla(K, [60, 130, 190, 250, 308], 20, [['viajes', 1, 2, 3, 4], ['personas', ...f]], 24) + rayas(K, 50, 330, 176, 6, 18, 3);
    ac.forEach((n, i) => {
      const q = clip(v.k - i), viejo = i ? ac[i - 1] : 0;
      h += K.f(q, K.r(106 + i * 60, 176 - viejo * 6, 48, viejo * 6, 'fa', 0) + K.r(106 + i * 60, 176 - n * 6, 48, f[i] * 6, 'fg', 0) + K.t(130 + i * 60, 171 - n * 6, n, 's') + K.t(130 + i * 60, 192, `hasta ${i + 1}`, 's tm'));
    });
    return h + K.f(v.t, K.t(100, 78, 'azul: lo anterior', 's ta') + K.t(100, 96, 'oro: lo nuevo', 's tg'));
  };
  const motos = (v, K) => {
    const q = R(v.q), ac = [7, 15, 21, 25];
    const luz = i => (q === 1 ? (i <= 1 ? 'fg' : 'fc') : q === 2 ? (i > 1 ? 'ff' : 'fc') : q === 3 ? (i === 1 ? 'fa' : 'fc') : q === 4 ? (i >= 1 ? 'fo' : 'fc') : 'fc');
    let h = K.t(170, 18, 'motos por casa, en 25 casas', 's tm') + K.t(18, 54, 'casas con', 's tm', 'start');
    h += ['0', '1', '2', '3'].map((t, i) => K.t(122 + i * 58, 54, t, 'b') + K.r(98 + i * 58, 68, 48, 34, luz(i), 6) + K.t(122 + i * 58, 90, [7, 8, 6, 4][i], 's') + K.t(122 + i * 58, 126, ac[i], 'ta')).join('');
    h += K.t(18, 90, 'cuántas', 's tm', 'start') + K.t(18, 126, 'acumulada', 's tm', 'start');
    return h + K.t(170, 160, ['', 'como máximo 1: 15', 'más de 1: 25 − 15 = 10', 'exactamente 1: 15 − 7 = 8', 'al menos 1: 25 − 7 = 18'][q] || 'cuatro frases distintas', 'b') + K.t(170, 186, ['', 'incluye 0 y 1', 'no incluye el 1', 'solo la fila del 1', 'incluye 1, 2 y 3'][q] || '', 's tm');
  };
  const bus = (v, K) => {
    let h = K.f(v.a, K.t(170, 20, '30 estudiantes', 'b ta') + caja(K, 14, 34, 100, 32, 'bus: 9', 'fa') + caja(K, 120, 34, 100, 32, 'a pie: 15', 'fg') + caja(K, 226, 34, 100, 32, 'bici: ?', 'fc'));
    h += K.f(v.b, caja(K, 40, 78, 260, 30, 'bici: 30 − 9 − 15 = 6', 'fc', ''));
    h += K.f(v.c, caja(K, 40, 114, 260, 30, 'relativa: 6 ÷ 30 = 0.2', 'fc', ''));
    h += K.f(v.d, caja(K, 40, 150, 260, 30, 'porcentaje: 20 %', 'fo', ''));
    return h + K.f(v.e, K.t(170, 200, 'cada renglón usa el anterior', 's tm'));
  };

  xpDetalla('icf-ma-frecuencias-1', {
    previo: {
      'La parte del total: frecuencia relativa': [['Desde cero: partes de un total',
        mira('Antes de seguir: ¿cómo se nombra una **parte** de algo? Con una fracción, un decimal o un porcentaje.', partes, { k: 0, a: 0, f: 0, d: 0, p: 0, t: 0 }, 194, [
          ['Hay 20 cuadros iguales y pinto 5 de ellos.', { k: 5, a: 1 }],
          ['La fracción dice cuántos pinté, sobre cuántos hay: 5 de 20.', { f: 1 }, '$\\tfrac{5}{20}$'],
          ['Si hago la división 5 entre 20, obtengo el decimal 0.25.', { d: 1 }, '$5 \\div 20 = 0.25$'],
          ['El signo % se lee «por ciento»: de cada cien. 0.25 es 25 %.', { p: 1 }, '$0.25 = 25\\,\\%$'],
          ['Las tres formas dicen lo mismo: la cuarta parte.', { t: 1 }],
        ], 'Parte ÷ total da el decimal; multiplicado por 100 es el porcentaje.'),
        casillas('Escribe cada parte como **porcentaje**.', [[T('7 de 10'), '70 %'], [T('1 de 5'), '20 %'], [T('3 de 4'), '75 %']], ['70 %', '20 %', '75 %', '7 %', '15 %', '34 %'],
          'Divide la parte entre el total y piensa cuántos serían de cada cien.', '7 de 10 es 70 %; 1 de 5, 20 %; y 3 de 4, 75 %.')]],
    },
    luego: {
      'Qué es una variable': [['Paso a paso: contar, medir o nombrar',
        mira('Que haya un número **no basta**: pregunta si el número **cuenta**, **mide** o solo **nombra**.', numeros, { c: 0, m: 0, n: 0, r: 0, d: 0 }, 186, [
          ['La cantidad de gatos se cuenta: 0, 1, 2, 3.', { c: 1 }],
          ['El largo de un salón se mide y puede llevar decimales.', { m: 1 }, '$3.7 \\text{ m}$'],
          ['El 47 de una ruta de bus es su nombre: no cuenta nada.', { n: 1 }],
          ['Contar y medir dan cantidades: son variables cuantitativas.', { r: 1, n: 0.4 }],
          ['La que se cuenta se llama discreta; la que se mide, continua.', { d: 1 }],
        ], 'Prueba: si sumar o promediar las respuestas tiene sentido, es cuantitativa.'),
        casillas('¿Qué hace el número o la respuesta en cada caso?', [[T('goles de un partido'), 'se cuenta'], [T('lo que dura una canción'), 'se mide'], [T('número en la camiseta'), 'solo nombra']], ['solo nombra', 'se cuenta', 'se mide', 'se reparte'],
          'Pregúntate si tendría sentido sumar dos de esas respuestas.', 'Los goles se cuentan, la duración se mide y la camiseta solo identifica.')]],
      'Contar: frecuencia absoluta': [['Paso a paso: apilar respuestas',
        mira('Para contar sin perderte, **apila**: cada respuesta de la lista sube un cuadro a su columna.', columnas, { k: 0, t: 0 }, 196, [
          ['Doce personas dijeron cómo llegan al trabajo.', {}],
          ['Tomo las primeras cuatro y cada una sube su columna.', { k: 4 }],
          ['Marco las que ya usé para no contarlas dos veces.', { k: 8 }],
          ['Al acabar la lista, las columnas muestran las frecuencias.', { k: 12 }],
          ['Compruebo: las tres alturas suman las 12 respuestas.', { t: 1 }, '$6 + 4 + 2 = 12$'],
        ], 'Una respuesta, un cuadro. Al final las columnas deben sumar el total de datos.'),
        xpHaz('dibujo', 'Respuestas: rojo, verde, rojo, azul, verde, rojo, azul, rojo, rojo. Sube cada columna.', { dib: (v, K) => rayas(K, 50, 310, 150, 18, 6, 1) + barras(K, [v.a, v.b, v.c], { base: 150, u: 18, x0: 100, paso: 80, w: 48, nombres: ['rojo', 'verde', 'azul'], cls: i => ['fa', 'fg', 'ff'][i] }),
          v: { a: 0, b: 0, c: 0 }, metas: { a: 5, b: 2, c: 2 }, alto: 180, manijas: [man('a', 100, 150, 18, 6), man('b', 180, 150, 18, 6), man('c', 260, 150, 18, 6)], pista: 'Cuenta un color cada vez. Las tres columnas deben sumar nueve.' },
          'Rojo 5, verde 2 y azul 2: suman 9.')]],
      'La parte del total: frecuencia relativa': [['Paso a paso: la tabla completa',
        mira('Una **tabla de frecuencias** reúne cada respuesta, su cantidad y su parte. Completemos una.', tablaBebida, { a: 0, b: 0, c: 0, d: 0 }, 196, [
          ['A 25 personas se les preguntó su bebida; faltan datos.', {}],
          ['Para la relativa del agua divido su cantidad entre 25.', { a: 1 }, '$11 \\div 25 = 44\\,\\%$'],
          ['Para la cantidad de avena saco el 20 % de 25.', { b: 1 }, '$0.20 \\cdot 25 = 5$'],
          ['La leche es lo que falta para llegar al total.', { c: 1 }, '$25 - 11 - 5 = 9$'],
          ['Y su relativa se calcula igual que las otras.', { d: 1 }, '$9 \\div 25 = 36\\,\\%$'],
        ], 'Absoluta a relativa: dividir. Relativa a absoluta: multiplicar. La que falta: restar del total.'),
        casillas('En 50 respuestas, 27 dijeron «sí» y las demás «no». Completa la tabla.', [[T('relativa de sí'), '54 %'], [T('cantidad de no'), '23'], [T('relativa de no'), '46 %']], ['54 %', '23', '46 %', '27 %', '77', '23 %'],
          'Divide entre el total para la relativa y resta del total para la cantidad que falta.', '27 de 50 es 54 %; quedan 23, que son el 46 %.')],
      ['Paso a paso: la barra del cien',
        mira('La **barra del 100 %** es todo el grupo. Cada respuesta ocupa un pedazo igual a su porcentaje.', barraMusica, { k: 0, u: 0, s: 0, t: 0 }, 192, [
          ['La barra completa representa a las 25 personas.', {}],
          ['Salsa es 4 de 25: ocupa el 16 % del largo.', { k: 1 }, '$4 \\div 25 = 16\\,\\%$'],
          ['Cumbia y rock siguen, uno a continuación del otro.', { k: 3 }],
          ['El primer corte queda donde termina la salsa.', { u: 1 }],
          ['El segundo no es 44: se suma salsa más cumbia.', { s: 1, t: 1 }, '$16 + 44 = 60$'],
        ], 'Cada corte se pone en la suma de los porcentajes que quedan a su izquierda.'),
        xpHaz('dibujo', 'De 20 personas, 3 toman té, 12 café y 5 agua. Pon los dos cortes, en ese orden.', { dib: (v, K) => K.t(170, 26, 'té · café · agua', 's') + cien(K, 66, [v.a, Math.max(0, v.b - v.a), 100 - v.b], {}) + [0, 50, 100].map(n => K.t(20 + 3 * n, 118, `${n} %`, 's tm')).join(''),
          v: { a: 40, b: 50 }, metas: { a: 15, b: 75 }, alto: 232, manijas: [{ k: 'a', min: 0, max: 100, paso: 5, et: 'primer corte (%)' }, { k: 'b', min: 0, max: 100, paso: 5, et: 'segundo corte (%)' }], pista: 'Halla el porcentaje de té; para el segundo corte súmale el de café.' },
          'Té es 15 % y café 60 %: los cortes van en 15 y en 75.')],
      ['Paso a paso: hallar el total',
        mira('A veces se conoce una **parte y su porcentaje**, y falta saber **cuántos** son en total.', todo, { k: 0, n: 0, a: 0, b: 0, t: 0 }, 192, [
          ['Sé que 6 personas son el 30 % de las encuestadas.', {}],
          ['Parto la barra en diez pedazos de 10 % cada uno.', { k: 3, a: 1 }],
          ['Tres pedazos guardan 6 personas: cada uno guarda 2.', { n: 3, b: 1 }, '$6 \\div 3 = 2$'],
          ['Todos los pedazos guardan lo mismo, también los que faltan.', { k: 10, n: 10 }],
          ['El total son diez pedazos de 2: 20 personas.', { t: 1 }, '$10 \\cdot 2 = 20$'],
        ], 'Halla cuánto vale un pedazo pequeño del porcentaje y multiplícalo hasta llegar al 100 %.'),
        casillas('Halla el **total** en cada caso.', [[T('5 son el 10 %'), '50'], [T('7 son el 20 %'), '35'], [T('12 son el 40 %'), '30']], ['50', '35', '30', '70', '15', '48'],
          'Averigua cuánto es el 10 % o el 20 % y repítelo hasta completar cien.', 'Totales: 50, 35 y 30.')]],
      'Sumar hacia adelante: frecuencia acumulada': [['Paso a paso: la escalera',
        mira('Los acumulados forman una **escalera**: cada escalón es el anterior **más** su propia fila.', escalera, { k: 0, t: 0 }, 200, [
          ['La tabla cuenta cuántas veces por semana va la gente al mercado.', {}],
          ['El primer escalón es solo su fila: 6 personas.', { k: 1 }, '$6$'],
          ['El segundo guarda esas 6 y le pone 2 encima.', { k: 2, t: 1 }, '$6 + 2 = 8$'],
          ['El tercero arranca en 8 y sube 7.', { k: 3 }, '$8 + 7 = 15$'],
          ['El último llega a 18, que son todas las personas.', { k: 4 }, '$15 + 3 = 18$'],
        ], 'Un acumulado nunca baja. El último es el total.'),
        xpHaz('dibujo', 'Las filas tienen 2, 5 y 4 datos. Sube los tres escalones acumulados.', { dib: (v, K) => rayas(K, 50, 310, 160, 11, 12, 2) + barras(K, [v.a, v.b, v.c], { base: 160, u: 11, x0: 100, paso: 80, w: 48, nombres: ['fila 1', 'fila 2', 'fila 3'], num: i => [v.a, v.b, v.c][i] }),
          v: { a: 0, b: 0, c: 0 }, metas: { a: 2, b: 7, c: 11 }, alto: 190, manijas: [man('a', 100, 160, 11, 12), man('b', 180, 160, 11, 12), man('c', 260, 160, 11, 12)], pista: 'Cada escalón suma su fila a lo que ya tenía el de antes.' },
          'Escalones de 2, 7 y 11.')],
      ['Paso a paso: preguntar a la acumulada',
        mira('Las palabras importan: **como máximo**, **más de**, **exactamente** y **al menos** piden pedazos distintos.', motos, { q: 0 }, 196, [
          ['Abajo está la acumulada: cuenta desde 0 hasta cada columna.', {}],
          ['«Como máximo 1» es hasta 1: se lee directo.', { q: 1 }],
          ['«Más de 1» es lo que queda después: se resta del total.', { q: 2 }, '$25 - 15 = 10$'],
          ['«Exactamente 1» es una sola columna: se restan dos acumulados.', { q: 3 }, '$15 - 7 = 8$'],
          ['«Al menos 1» es 1 o más: se quita solo la de 0.', { q: 4 }, '$25 - 7 = 18$'],
        ], 'Como máximo: hasta ahí. Más de: lo que sobra. Exactamente: una resta. Al menos: incluye ese valor.'),
        casillas('Para los valores 0, 1 y 2 los acumulados son 5, 13 y 21. Completa.', [[T('más de 0'), '16'], [T('exactamente 2'), '8'], [T('menos de 2'), '13']], ['16', '8', '13', '5', '21', '18'],
          'Decide qué columnas entran en cada frase antes de restar.', 'Más de 0: $21 - 5 = 16$. Exactamente 2: $21 - 13 = 8$. Menos de 2: 13.')]],
      'Más difícil: completar lo que falta': [['Paso a paso: escribir la solución',
        mira('Una **solución** se escribe en renglones: cada uno halla un dato y lo usa el siguiente.', bus, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 210, [
          ['De 30 estudiantes, 9 van en bus, 15 a pie y el resto en bici.', { a: 1 }],
          ['Primero la frecuencia que falta, restando del total.', { b: 1 }, '$30 - 9 - 15 = 6$'],
          ['Luego su frecuencia relativa, dividiendo entre el total.', { c: 1 }, '$6 \\div 30 = 0.2$'],
          ['Por último se escribe como porcentaje.', { d: 1 }, '$0.2 = 20\\,\\%$'],
          ['Revisa que cada renglón use un número que ya conoces.', { e: 1 }],
        ], 'Cantidad que falta, luego dividir entre el total, luego pasar a porcentaje.'),
        casillas('De 20 frutas, 7 son peras, 8 son mangos y el resto, limas.', [[T('limas'), '5'], [T('relativa de las limas'), '0.25'], [T('en porcentaje'), '25 %']], ['5', '0.25', '25 %', '0.5', '5 %', '15'],
          'Resta del total, divide entre 20 y pasa a porcentaje.', 'Son 5 limas: $5 \\div 20 = 0.25 = 25\\,\\%$.')],
      ['Errores comunes con las frecuencias',
        mira('Cuatro **errores comunes**. Míralos despacio para no caer en ellos.', errores, { f1: 0, f2: 0, f3: 0, f4: 0, m1: '7 de 50 es 7 %', b1: '7 de 50 es 14 %', m2: 'relativa: 50 ÷ 10', b2: 'relativa: 10 ÷ 50', m3: 'acumular colores', b3: 'acumular con orden', m4: 'último: 12 de 9', b4: 'último: el total' }, 200, [
          ['La cantidad no es el porcentaje: primero se divide.', { f1: 1 }, '$7 \\div 50 = 14\\,\\%$'],
          ['Se divide la parte entre el total, no al revés.', { f2: 1 }],
          ['Los colores no tienen orden: acumularlos no dice nada.', { f3: 1 }],
          ['Ningún acumulado puede pasar del total de datos.', { f4: 1 }],
          ['Revisa siempre: sumas igual al total y partes que dan 100 %.', { f1: 0.4, f2: 0.4 }],
        ], 'Parte entre total, acumular solo con orden y el último acumulado igual al total.'),
        casillas('En 9 días llovió 3. Los otros no. Completa con cuidado.', [[T('días sin lluvia'), '6'], [T('acumulado al final'), '9'], [T('la parte con lluvia'), '3/9']], ['6', '9', '3/9', '12', '9/3', '3 %'],
          'La parte se escribe con lo que cuentas arriba y el total abajo.', 'Sin lluvia 6, en total 9 días, y la parte con lluvia es 3 de 9.')]],
    },
    practica: {
      'Paso a paso: contar, medir o nombrar': ['fr-cuantitativas'], 'Paso a paso: apilar respuestas': ['fr-apila'], 'Paso a paso: la tabla completa': ['fr-tabla'],
      'Paso a paso: la barra del cien': ['fr-corta'], 'Paso a paso: hallar el total': ['fr-muestra'], 'Paso a paso: escribir la solución': ['completa-solucion'], 'Errores comunes con las frecuencias': ['caza-error'],
    },
  });

  // ============================================================================================ 2 · histogramas y líneas
  const borde = (v, K) => {
    const X = n => 30 + (n - 55) * 14;
    let h = K.l(16, 92, 324, 92, 'lm');
    for (let n = 55; n <= 75; n += 5) h += K.l(X(n), 86, X(n), 98, 'lm') + K.t(X(n), 116, n, 's');
    h += K.f(v.t, K.r(X(60), 58, X(70) - X(60), 18, 'fa', 4) + K.t(X(65), 44, '[60, 70)', 'ta'));
    h += K.f(v.a, K.c(X(59), 92, 6, 'fF') + K.t(X(59), 140, '59 no', 's tf'));
    h += K.f(v.b, K.c(X(60), 92, 6, 'fo') + K.t(X(60) + 8, 160, '60 sí', 's to'));
    h += K.f(v.c, K.c(X(65), 92, 6, 'fo') + K.t(X(65), 140, '65 sí', 's to'));
    return h + K.f(v.d, K.c(X(70), 92, 6, 'fF') + K.t(X(70), 160, '70 no', 's tf'));
  };
  const EDAD = ['21', '34', '27', '40', '38', '22', '29', '31', '45', '26'];
  const armar = (v, K) => {
    const k = R(v.k), grupo = n => (n < 30 ? 0 : n < 40 ? 1 : 2);
    const alt = [0, 1, 2].map(g => EDAD.filter((d, i) => grupo(+d) === g && g < k).length);
    return chips(K, EDAD, 4, 10, 29, i => (grupo(+EDAD[i]) === k - 1 ? 'fg' : 'fc')) + rayas(K, 50, 310, 170, 20, 5, 1) + histo(K, alt, { x0: 62, w: 80, base: 170, u: 20, desde: 20, ancho: 10 }) + K.f(v.t, K.t(250, 66, '5 + 3 + 2 = 10', 'to'));
  };
  const PTS = [2, 3, 7, 9, 12, 13, 14, 18, 21, 26];
  const probar = (v, K) => {
    const w = [5, 10, 15][R(v.w)], n = 30 / w, c = Array.from({ length: n }, (_, i) => PTS.filter(d => d >= i * w && d < (i + 1) * w).length), X = d => 26 + d * 9.6;
    let h = K.t(170, 16, `ancho ${w}`, 'ta') + K.l(16, 160, 324, 160, 'lm');
    for (let d = 0; d <= 30; d += 5) h += K.t(X(d), 192, d, 's tm');
    h += PTS.map(d => K.c(X(d) + 2, 172, 3.2, 'fG')).join('');
    h += c.map((q, i) => K.r(X(i * w) + 1, 150 - q * 14, w * 9.6 - 2, q * 14, q === Math.max(...c) ? 'fg' : 'fa', 2) + K.t(X(i * w + w / 2), 145 - q * 14, q, 's')).join('');
    return h + K.f(v.m, K.t(170, 34, `el más lleno tiene ${Math.max(...c)}`, 's tg'));
  };
  const puntos = (v, K) => {
    const X = i => 70 + i * 60, Y = n => 160 - n * 3;
    let h = K.l(46, 160, 320, 160, 'lm') + K.l(46, 20, 46, 160, 'lm');
    for (let n = 10; n <= 40; n += 10) h += K.f(v.y, K.l(46, Y(n), 320, Y(n), 'ls') + K.t(38, Y(n) + 4, n, 's tm', 'end'));
    h += [1, 2, 3, 4, 5].map((d, i) => K.f(v.x, K.t(X(i), 180, d, 's'))).join('') + K.f(v.x, K.t(180, 198, 'día', 's tm')) + K.f(v.y, K.t(16, 14, 'clientes', 's tm', 'start'));
    h += K.f(v.g, K.l(X(2), 160, X(2), Y(30), 'lg d') + K.l(46, Y(30), X(2), Y(30), 'lg d'));
    return h + K.f(v.p, K.c(X(2), Y(30), 6, 'fG') + K.t(X(2) + 54, Y(30) - 10, 'día 3: 30', 's tg'));
  };
  const serie = (v, K) => {
    const vals = [40, 20, 30, 10], X = i => 110 + i * 62, Y = n => 176 - n * 2.5;
    let h = tabla(K, [60, 110, 172, 234, 296], 18, [['día', 1, 2, 3, 4], ['panes', ...vals]], 24, (r, c) => (c === R(v.k) && c ? 'fg' : ''));
    return h + rayas(K, 74, 320, 176, 2.5, 40, 10) + linea(K, vals, X, Y, { hasta: v.k, num: false }) + [1, 2, 3, 4].map((d, i) => K.t(X(i), 194, d, 's tm')).join('');
  };
  const subida = (v, K) => {
    const vals = [12, 9, 14, 18, 17, 20], X = i => 40 + i * 52, Y = n => 150 - (n - 5) * 7;
    let h = K.l(20, 160, 320, 160, 'lm') + linea(K, vals, X, Y, {}) + vals.map((_, i) => K.t(X(i), 178, i + 1, 's tm')).join('');
    h += K.f(v.a, K.pl([[X(1), Y(9)], [X(2), Y(14)]], 'lg gr') + K.t(X(1), Y(9) + 18, 'empieza', 's tg'));
    h += K.f(v.b, K.pl([[X(2), Y(14)], [X(3), Y(18)]], 'lg gr'));
    h += K.f(v.c, K.pl([[X(3), Y(18)], [X(4), Y(17)]], 'lf gr') + K.t(X(4), Y(17) + 22, 'cae', 's tf'));
    return h + K.f(v.d, K.l(X(1), 192, X(3), 192, 'lo gr') + K.t(X(2), 207, 'sin parar: 2 a 4', 's to'));
  };
  const formas = (v, K) => {
    const vals = [30, 26, 26, 31, 22], X = i => 50 + i * 60, Y = n => 150 - (n - 15) * 6, q = R(v.q);
    let h = K.l(20, 160, 320, 160, 'lm') + linea(K, vals, X, Y, {}) + vals.map((_, i) => K.t(X(i), 178, i + 1, 's tm')).join('');
    if (q) h += K.pl([[X(q - 1), Y(vals[q - 1])], [X(q), Y(vals[q])]], vals[q] < vals[q - 1] ? 'lf gr' : vals[q] > vals[q - 1] ? 'lo gr' : 'lg gr');
    return h + K.t(170, 200, ['mira un tramo a la vez', '1 a 2: baja', '2 a 3: igual', '3 a 4: sube', '4 a 5: baja'][q] || '', 'ta');
  };
  const vuelta = (v, K) => {
    let h = rayas(K, 40, 190, 164, 16, 8, 1) + histo(K, [5, 8, 2], { x0: 46, w: 46, base: 164, u: 16, desde: 0, ancho: 20, cls: i => (R(v.f) === i + 1 ? 'fg' : 'fa') });
    h += K.t(270, 24, 'tramo y datos', 's tm');
    ['[0, 20): 5', '[20, 40): 8', '[40, 60): 2'].forEach((t, i) => { h += K.f(clip(v.k - i), caja(K, 214, 36 + i * 34, 112, 28, t, R(v.f) === i + 1 ? 'fg' : 'fc')); });
    return h + K.f(v.t, caja(K, 214, 146, 112, 28, 'total: 15', 'fo')) + K.f(v.u, K.t(170, 206, '20 min o más: 8 + 2 = 10', 'ta'));
  };
  const escrito = (v, K) => {
    let h = K.f(v.a, K.t(170, 20, '40 personas y tres tramos', 'b ta') + caja(K, 14, 34, 100, 32, '[0, 5): 14', 'fa') + caja(K, 120, 34, 100, 32, '[5, 10): 16', 'fg') + caja(K, 226, 34, 100, 32, '[10, 15): ?', 'fc'));
    h += K.f(v.b, caja(K, 30, 78, 280, 30, 'último: 40 − 14 − 16 = 10', 'fc', ''));
    h += K.f(v.c, caja(K, 30, 114, 280, 30, 'menos de 10: 14 + 16 = 30', 'fc', ''));
    h += K.f(v.d, caja(K, 30, 150, 280, 30, 'su parte: 30 ÷ 40 = 75 %', 'fo', ''));
    return h + K.f(v.e, K.t(170, 200, 'cada tramo mide 5', 's tm'));
  };

  xpDetalla('icf-ma-frecuencias-2', {
    luego: {
      'Intervalos: agrupar medidas': [['Paso a paso: los bordes',
        mira('El error está en los **bordes**. Revisemos despacio quién entra en **[60, 70)**.', borde, { t: 0, a: 0, b: 0, c: 0, d: 0 }, 172, [
          ['El intervalo va desde 60 hasta antes de 70.', { t: 1 }, '$[60, 70)$'],
          ['59 es menor que 60: queda por fuera.', { a: 1 }],
          ['60 está en el borde del corchete: entra.', { b: 1 }],
          ['65 está entre los dos bordes: entra sin duda.', { c: 1 }],
          ['70 está junto al paréntesis: pasa al intervalo siguiente.', { d: 1 }, '$[70, 80)$'],
        ], 'Entra el número igual al borde del corchete y todos los mayores que sean menores que el otro borde.'),
        xpHaz('fichas', 'Para el intervalo [5, 15), reparte los cuatro números.', { slots: [{ x: 87, y: 52, w: 158, h: 60, n: 2, et: 'entra' }, { x: 253, y: 52, w: 158, h: 60, n: 2, et: 'no entra' }], fichas: ['5', '15', '14', '4'], meta: [['5', '14'], ['15', '4']], alto: 104, pista: 'El borde del corchete entra y el del paréntesis no.' },
          'Entran 5 y 14. Quedan fuera 4 y 15.')]],
      'El histograma': [['Paso a paso: armar el histograma',
        mira('Para armarlo, toma **un intervalo a la vez**, busca sus datos en la lista y sube su barra.', armar, { k: 0, t: 0 }, 196, [
          ['Estas son las edades de 10 personas de un coro.', {}],
          ['De 20 a menos de 30 hay cinco edades.', { k: 1 }, '$21, 27, 22, 29, 26$'],
          ['De 30 a menos de 40 aparecen tres.', { k: 2 }, '$34, 38, 31$'],
          ['De 40 a menos de 50 quedan dos.', { k: 3 }, '$40, 45$'],
          ['Las barras suman las 10 personas: no se perdió ningún dato.', { t: 1 }],
        ], 'Cada dato va a un solo tramo; al final las alturas suman la cantidad de datos.'),
        xpHaz('dibujo', 'Datos: 2, 7, 12, 4, 15, 10, 8 y 11. Sube la barra de cada tramo de 5.', { dib: (v, K) => rayas(K, 40, 310, 150, 22, 5, 1) + histo(K, [v.a, v.b, v.c, v.d], { x0: 48, w: 64, base: 150, u: 22, ancho: 5 }),
          v: { a: 0, b: 0, c: 0, d: 0 }, metas: { a: 2, b: 2, c: 3, d: 1 }, alto: 182, manijas: ['a', 'b', 'c', 'd'].map((k, i) => man(k, 80 + i * 64, 150, 22, 5)), pista: 'Busca en la lista los datos de cada tramo; el borde izquierdo entra.' },
          'Las barras miden 2, 2, 3 y 1.')]],
      'Cambiar el ancho': [['Paso a paso: escoger el ancho',
        mira('Probemos **tres anchos** con los mismos 10 datos y miremos el intervalo **más lleno**.', probar, { w: 0, m: 0 }, 200, [
          ['Cada punto de abajo es un dato entre 0 y 30.', {}],
          ['Con ancho 5, el tramo más lleno reúne 3 datos.', { m: 1 }],
          ['Con ancho 10 cada tramo abarca más: el más lleno tiene 4.', { w: 1 }],
          ['Con ancho 15 quedan dos tramos y uno junta 7.', { w: 2 }],
          ['Para lograr una cantidad exacta se prueba cada ancho y se cuenta.', { w: 1.01 }],
        ], 'Entre más ancho el tramo, más datos puede reunir. Se comprueba contando.'),
        xpHaz('dibujo', 'Datos: 1, 2, 4, 7, 8, 9, 10, 14, 17 y 22. Deja el tramo más lleno con 4.', { dib: (v, K) => { const w = [3, 6, 12][R(v.w)], X = d => 26 + d * 12; let h = K.t(170, 20, `ancho ${w}`, 'ta') + K.l(16, 90, 324, 90, 'lm'); for (let d = 0; d <= 24; d += w) h += K.l(X(d), 40, X(d), 98, 'lm d'); h += [0, 6, 12, 18, 24].map(d => K.t(X(d), 118, d, 's tm')).join(''); return h + [1, 2, 4, 7, 8, 9, 10, 14, 17, 22].map(d => K.c(X(d) + 2, 80, 3.5, 'fG')).join(''); },
          v: { w: 0 }, metas: { w: 1 }, alto: 180, manijas: [{ k: 'w', min: 0, max: 2, paso: 1, et: 'ancho: 3, 6 o 12' }], pista: 'Cuenta los puntos que quedan entre dos cortes vecinos.' },
          'Con ancho 6, el tramo de 6 a menos de 12 reúne 4 datos.')],
      ['Desde cero: puntos en el tiempo',
        mira('En una gráfica de líneas cada **punto** une dos cosas: **cuándo** (abajo) y **cuánto** (arriba).', puntos, { x: 0, y: 0, g: 0, p: 0 }, 206, [
          ['La línea acostada marca el tiempo: aquí, los días.', { x: 1 }],
          ['La línea parada marca la cantidad: aquí, los clientes.', { y: 1 }],
          ['Para el día 3 subo desde su marca.', { g: 1 }],
          ['Me detengo a la altura de 30: ahí va el punto.', { p: 1 }],
          ['Leer es el camino contrario: del punto a cada eje.', { g: 0.4 }],
        ], 'Un punto dice un momento y una cantidad: se ubica con los dos ejes.'),
        xpHaz('dibujo', 'El día 4 llegaron 15 clientes. Mueve el punto a su **día** y a su **altura**.', { dib: (v, K) => { const X = d => 70 + (d - 1) * 60, Y = n => 110 - n * 2.2; let h = K.l(46, 110, 320, 110, 'lm') + K.l(46, 14, 46, 110, 'lm'); for (let n = 10; n <= 40; n += 10) h += K.l(46, Y(n), 320, Y(n), 'ls') + K.t(38, Y(n) + 4, n, 's tm', 'end'); for (let d = 1; d <= 5; d++) h += K.t(X(d), 128, d, 's'); return h + K.c(X(v.d), Y(v.n), 6, 'fG') + K.l(X(v.d), 110, X(v.d), Y(v.n), 'lg d'); },
          v: { d: 1, n: 35 }, metas: { d: 4, n: 15 }, alto: 232, manijas: [{ k: 'd', min: 1, max: 5, paso: 1, et: 'día' }, { k: 'n', min: 0, max: 40, paso: 5, et: 'clientes' }], pista: 'Abajo se escoge cuándo ocurrió; a la izquierda se lee cuántos fueron.' },
          'El punto queda sobre el día 4, a la altura de 15.')]],
      'La gráfica de líneas': [['Paso a paso: dibujar la serie',
        mira('Para dibujar una serie se pone **un punto por cada dato** de la tabla, en orden, y se unen.', serie, { k: 0 }, 200, [
          ['La tabla anota los panes que sobraron en cuatro días.', {}],
          ['Día 1: subo hasta 40 y pongo el punto.', { k: 1 }],
          ['Día 2: ahora el punto queda en 20, más abajo.', { k: 2 }],
          ['Día 3: sube hasta 30 y lo uno con el anterior.', { k: 3 }],
          ['Día 4: baja a 10 y la serie queda completa.', { k: 4 }],
        ], 'Un dato, un punto; se unen en el orden del tiempo.'),
        xpHaz('dibujo', 'Dibuja la serie 25, 15 y 35: sube cada punto.', { dib: (v, K) => rayas(K, 60, 310, 160, 3, 40, 10) + linea(K, [v.a, v.b, v.c], i => 100 + i * 90, n => 160 - n * 3, { num: false }) + [1, 2, 3].map((d, i) => K.t(100 + i * 90, 180, d, 's tm')).join(''),
          v: { a: 0, b: 0, c: 0 }, metas: { a: 25, b: 15, c: 35 }, alto: 192, manijas: ['a', 'b', 'c'].map((k, i) => man(k, 100 + i * 90, 160, 3, 40, 5)), pista: 'Las rayas van de 10 en 10: el 5 queda a medio camino.' },
          'Los puntos quedan en 25, 15 y 35.')],
      ['Paso a paso: encerrar una subida',
        mira('**Subir sin parar** significa que cada punto queda **más alto** que el anterior. Busquemos ese tramo.', subida, { a: 0, b: 0, c: 0, d: 0 }, 214, [
          ['La línea sube y baja a lo largo de seis días.', {}],
          ['Después del día 2 empieza a subir.', { a: 1 }],
          ['Sigue subiendo hasta el día 4.', { b: 1 }],
          ['Del 4 al 5 cae: allí se acaba la racha.', { c: 1 }],
          ['La subida más larga sin parar va del día 2 al 4.', { d: 1 }],
        ], 'La racha llega hasta el último punto antes de que la línea deje de subir.'),
        xpHaz('dibujo', 'Encierra el tramo más largo en que la línea sube sin parar.', { dib: (v, K) => { const vals = [25, 28, 33, 30, 26, 29], X = i => 45 + i * 50, Y = n => 120 - (n - 20) * 6; return K.l(20, 130, 320, 130, 'lm') + linea(K, vals, X, Y, {}) + vals.map((_, i) => K.t(X(i), 148, i + 1, 's tm')).join('') + K.l(X(v.a), 165, X(v.b), 165, 'lg gr') + K.t(170, 13, `de ${R(v.a) + 1} a ${R(v.b) + 1}`, 's tg'); },
          v: { a: 3, b: 4 }, metas: { a: 0, b: 2 }, alto: 250, manijas: [{ k: 'a', min: 0, max: 5, paso: 1, et: 'desde el día', rot: v => `${R(v.a) + 1}` }, { k: 'b', min: 0, max: 5, paso: 1, et: 'hasta el día', rot: v => `${R(v.b) + 1}` }], pista: 'Cuenta cuántos pasos seguidos hacia arriba tiene cada racha.' },
          'Sube dos pasos seguidos: del día 1 al día 3.')],
      ['Paso a paso: subir, bajar o seguir',
        mira('Un **tramo** es el pedazo entre dos puntos vecinos. Puede subir, bajar o quedar **plano**.', formas, { q: 0 }, 210, [
          ['Cinco puntos forman cuatro tramos.', {}],
          ['El primero termina más abajo de donde empieza: baja.', { q: 1 }, '$30 \\to 26$'],
          ['El segundo va de 26 a 26: ni sube ni baja.', { q: 2 }, '$26 \\to 26$'],
          ['El tercero termina más arriba: sube.', { q: 3 }, '$26 \\to 31$'],
          ['El cuarto vuelve a bajar, y con más fuerza.', { q: 4 }, '$31 \\to 22$'],
        ], 'Compara el final del tramo con su comienzo; si son iguales, no cambió.'),
        casillas('Una serie vale 8, 8, 5 y 9. ¿Qué hace cada tramo?', [[T('de 8 a 8'), 'plano'], [T('de 8 a 5'), 'baja'], [T('de 5 a 9'), 'sube']], ['plano', 'baja', 'sube', 'salta'],
          'Mira si el segundo número es mayor, menor o igual.', 'Plano, baja y sube.')]],
      'Más difícil: lo que el histograma calla': [['Paso a paso: volver a la tabla',
        mira('De un histograma se puede **reconstruir la tabla**: cada barra es un renglón.', vuelta, { f: 0, k: 0, t: 0, u: 0 }, 214, [
          ['Los tramos miden 20 minutos y las barras tienen su altura.', {}],
          ['La primera barra llega a 5: primer renglón.', { f: 1, k: 1 }],
          ['La segunda llega a 8 y la tercera a 2.', { f: 2, k: 3 }],
          ['El total es la suma de las alturas.', { f: 0, t: 1 }, '$5 + 8 + 2 = 15$'],
          ['Una pregunta como «20 o más» suma las barras que sirven.', { u: 1 }, '$8 + 2 = 10$'],
        ], 'Altura es frecuencia; el total y las preguntas salen sumando barras completas.'),
        casillas('Un histograma tiene barras de 3, 9 y 6 en [0, 5), [5, 10) y [10, 15).', [[T('total'), '18'], [T('menos de 10'), '12'], [T('5 o más'), '15']], ['18', '12', '15', '9', '14', '30'],
          'Decide qué barras cumplen y suma solo esas.', 'Total 18; menos de 10 son 12; de 5 en adelante son 15.')],
      ['Paso a paso: escribir lo hallado',
        mira('Resolver es encadenar: lo que **falta**, lo que se **junta** y qué **parte** representa.', escrito, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 210, [
          ['De 40 personas se conocen dos barras.', { a: 1 }],
          ['La tercera es lo que falta para el total.', { b: 1 }, '$40 - 14 - 16 = 10$'],
          ['«Menos de 10» junta los dos primeros tramos.', { c: 1 }, '$14 + 16 = 30$'],
          ['Su parte se halla dividiendo entre las 40.', { d: 1 }, '$30 \\div 40 = 75\\,\\%$'],
          ['Y el ancho es la resta de dos bordes vecinos.', { e: 1 }, '$10 - 5 = 5$'],
        ], 'Restar para completar, sumar para juntar y dividir para hallar la parte.'),
        casillas('Son 20 datos: 6 en [0, 4), 9 en [4, 8) y el resto en [8, 12).', [[T('el resto'), '5'], [T('de 4 o más'), '14'], [T('ancho del tramo'), '4']], ['5', '14', '4', '15', '8', '12'],
          'Primero completa la tabla; luego suma lo que se pide.', 'El resto son 5; de 4 o más, $9 + 5 = 14$; y el ancho es 4.')],
      ['Errores comunes con intervalos',
        mira('Cuatro **errores comunes** al leer intervalos y gráficas.', errores, { f1: 0, f2: 0, f3: 0, f4: 0, m1: '30 en [20, 30)', b1: '30 en [30, 40)', m2: 'barras separadas', b2: 'barras pegadas', m3: 'sumar los bordes', b3: 'sumar alturas', m4: 'dato exacto: sí', b4: 'solo su tramo' }, 200, [
          ['El borde del paréntesis nunca entra en ese tramo.', { f1: 1 }],
          ['En un histograma no se dejan huecos entre tramos seguidos.', { f2: 1 }],
          ['Los números de abajo son bordes; los datos se cuentan arriba.', { f3: 1 }],
          ['Una barra no revela cuánto vale cada dato.', { f4: 1 }],
          ['Antes de responder, señala qué barras usa la pregunta.', { f1: 0.4, f2: 0.4 }],
        ], 'Cuida el borde, pega las barras, suma alturas y no inventes datos exactos.'),
        casillas('Completa sin caer en los errores.', [[T('tramo que recibe el 8'), '[8, 10)'], [T('alturas 4 y 3: total'), '7'], [T('hueco entre barras'), 'ninguno']], ['[8, 10)', '7', 'ninguno', '[6, 8)', '14', 'uno'],
          'El número del borde va con su corchete y el total sale de las alturas.', 'El 8 abre [8, 10); son 7 datos y no hay huecos.')]],
    },
    practica: {
      'Paso a paso: los bordes': ['fr-intervalo'], 'Paso a paso: armar el histograma': ['fr-histograma'], 'Paso a paso: escoger el ancho': ['fr-ancho'],
      'Paso a paso: dibujar la serie': ['fr-linea'], 'Paso a paso: encerrar una subida': ['fr-corchete'], 'Paso a paso: escribir lo hallado': ['completa-solucion'], 'Errores comunes con intervalos': ['caza-error'],
    },
  });

  // ============================================================================================ 3 · escoger y comparar gráficas
  const decidir = (v, K) => {
    const q = R(v.q), op = [['¿cambia con el tiempo?', 'líneas'], ['¿son partes de un todo?', 'circular'], ['¿son medidas en tramos?', 'histograma'], ['¿comparo categorías?', 'barras']];
    let h = K.t(170, 18, 'cuatro preguntas para decidir', 's tm');
    op.forEach(([p, g], i) => { const y = 30 + i * 40; h += caja(K, 14, y, 196, 32, p, q === i + 1 ? 'fg' : 'fc') + K.f(clip(v.k - i), K.ar(214, y + 16, 236, y + 16, 'lm') + caja(K, 240, y, 86, 32, g, 'fa')); });
    return h + K.f(v.t, K.t(170, 206, 'la pregunta escoge la figura', 's to'));
  };
  const pasar = (v, K) => {
    let h = K.t(90, 20, 'curso rojo', 's ta') + K.t(250, 20, 'curso azul', 's tg') + K.t(90, 42, '28 de 80', 'b') + K.t(250, 42, '18 de 25', 'b');
    h += K.f(v.a, K.t(90, 70, '28 ÷ 80 = 0.35', 's')) + K.f(v.b, K.t(250, 70, '18 ÷ 25 = 0.72', 's'));
    h += K.f(v.c, cien(K, 84, [35, 65], { x0: 20, w: 140, cls: ['fa', 'fc'], rot: i => (i ? '' : '35 %') }) + cien(K, 84, [72, 28], { x0: 180, w: 140, cls: ['fg', 'fc'], rot: i => (i ? '' : '72 %') }));
    h += K.f(v.d, K.t(170, 144, '28 es más que 18…', 's tm'));
    return h + K.f(v.e, K.t(170, 170, 'pero 72 % es más que 35 %', 'to'));
  };
  const puntosP = (v, K) => {
    const X = n => 30 + n * 2.8;
    let h = K.t(30, 20, 'antes: 35 %', 's ta', 'start') + K.r(X(0), 28, X(35) - X(0), 22, 'fa', 4) + K.t(30, 76, 'otro grupo: 72 %', 's tg', 'start') + K.r(X(0), 84, X(72) - X(0), 22, 'fg', 4);
    h += K.f(v.a, K.l(X(35), 28, X(35), 126, 'lm d') + K.l(X(72), 84, X(72), 126, 'lm d'));
    h += K.f(v.b, K.l(X(35), 122, X(35) + (X(72) - X(35)) * clip(v.b), 122, 'lf gr') + K.t(X(53.5), 144, '72 − 35 = 37', 'tf'));
    h += K.f(v.c, K.t(170, 170, '37 puntos porcentuales', 'b to'));
    return h + K.f(v.d, K.t(170, 194, 'no se dice «37 por ciento más»', 's tm'));
  };
  const ejeNuevo = (v, K) => {
    const Y = k => 164 - k * 32;
    let h = K.l(90, 20, 90, 164);
    for (let k = 0; k <= 4; k++) h += K.l(86, Y(k), 300, Y(k), k ? 'ls' : 'lm') + (k % 2 === 0 ? K.t(70, Y(k) + 4, k * 40, '') : K.f(v.h, K.t(70, Y(k) + 4, k * 40, 'to')) + K.f(1 - v.h, K.t(70, Y(k) + 4, '?', 'tg')));
    h += K.f(v.a, K.arc(112, (Y(0) + Y(2)) / 2, 32, 90, -90, 'lg gr') + K.t(176, Y(1) - 6, 'dos saltos: 80', 's tg'));
    h += K.f(v.s, K.t(240, Y(2) - 8, 'cada salto: 40', 's ta'));
    return h + K.f(v.f, K.t(190, 192, '0, 40, 80, 120, 160', 'b to'));
  };
  const apilar = (v, K) => {
    let h = K.t(170, 18, 'curso 1: lee 4, juega 10, dibuja 6', 's') + K.r(20, 34, 300, 34, 'fc', 5);
    h += K.f(v.a, cien(K, 34, [20], { h: 34, rot: () => '20 %' }));
    h += K.f(v.b, K.r(80, 34, 150, 34, 'fg', 3) + K.t(155, 56, '50 %', 's')) + K.f(v.c, K.r(230, 34, 90, 34, 'ff', 3) + K.t(275, 56, '30 %', 's'));
    h += K.f(v.d, K.l(80, 34, 80, 88, 'gr') + K.t(80, 104, 'corte 20', 's ta') + K.l(230, 34, 230, 88, 'gr') + K.t(230, 104, 'corte 70', 's tg'));
    h += K.f(v.e, K.t(170, 128, 'curso 2: 50 % lee, 20 % juega', 's') + cien(K, 140, [50, 20, 30], { h: 30, rot: i => `${[50, 20, 30][i]} %` }));
    return h + K.f(v.e, K.t(170, 194, 'se comparan pedazo a pedazo', 's tm'));
  };
  const pastel = (v, K) => {
    const q = R(v.q), pc = [25, 50, 25];
    let h = K.t(170, 16, 'mercado 20, aseo 10, bus 10', 's');
    for (let i = 0, a = 0; i < 3; a += pc[i], i++) h += K.f(clip(v.k - i), K.sec(96, 106, 66, 90 - (a + pc[i]) * 3.6, 90 - a * 3.6, ['fa', 'fg', 'ff'][[1, 0, 2][i]]));
    h += K.c(96, 106, 66, 'fn');
    const t = ['aseo: 10 de 40', 'mercado: 20 de 40', 'bus: 10 de 40'], g = ['360 ÷ 4 = 90°', '360 ÷ 2 = 180°', '360 ÷ 4 = 90°'];
    for (let i = 0; i < 3; i++) h += K.f(clip(v.k - i), K.t(184, 56 + i * 46, t[i], q === i + 1 ? 's tg' : 's', 'start') + K.t(184, 74 + i * 46, g[i], q === i + 1 ? 's tg' : 's ta', 'start'));
    return h + K.f(v.t, K.t(170, 198, '90 + 180 + 90 = 360', 'to'));
  };
  const mismas = (v, K) => {
    let h = K.t(170, 18, 'tabla: X 5, Y 15, Z 30', 'ta');
    h += K.f(v.a, K.l(16, 130, 116, 130, 'lm') + barras(K, [5, 15, 30], { base: 130, u: 2.6, x0: 36, paso: 30, w: 22, cls: i => ['fa', 'fg', 'ff'][i], nombres: ['X', 'Y', 'Z'], num: i => [5, 15, 30][i] }));
    h += K.f(v.b, K.t(232, 46, 'total 50', 's tm') + K.t(232, 68, 'X 10 %  Y 30 %  Z 60 %', 's'));
    h += K.f(v.c, cien(K, 82, [10, 30, 60], { x0: 140, w: 184, h: 28, rot: i => `${[10, 30, 60][i]}` }));
    h += K.f(v.d, torta(K, 232, 156, 34, [10, 30, 60], {}));
    return h + K.f(v.e, K.t(90, 180, 'mismos datos,', 's to') + K.t(90, 198, 'tres dibujos', 's to'));
  };
  const frases = (v, K) => {
    let h = K.t(20, 18, 'taller A: 40 personas', 's', 'start') + cien(K, 26, [25, 75], { cls: ['fa', 'fc'], rot: i => (i ? '' : '25 %') });
    h += K.t(20, 80, 'taller B: 120 personas', 's', 'start') + cien(K, 88, [15, 85], { cls: ['fg', 'fc'], rot: i => (i ? '' : '15 %') });
    h += K.f(v.a, caja(K, 20, 128, 148, 26, 'A: 10 personas', 'fa')) + K.f(v.b, caja(K, 174, 128, 148, 26, 'B: 18 personas', 'fg'));
    h += K.f(v.c, K.t(170, 176, 'parte mayor en A: cierto', 's to')) + K.f(v.d, K.t(170, 196, 'más personas en A: falso', 's tf'));
    return h;
  };
  const feria = (v, K) => {
    let h = K.f(v.a, caja(K, 20, 14, 144, 34, 'C: 14 de 40', 'fa', '') + caja(K, 176, 14, 144, 34, 'D: 15 de 25', 'fg', ''));
    h += K.f(v.b, caja(K, 40, 62, 260, 30, 'C: 14 ÷ 40 = 35 %', 'fc', ''));
    h += K.f(v.c, caja(K, 40, 98, 260, 30, 'D: 15 ÷ 25 = 60 %', 'fc', ''));
    h += K.f(v.d, caja(K, 40, 134, 260, 30, 'mayor parte: D', 'fc', ''));
    return h + K.f(v.e, caja(K, 40, 170, 260, 30, '60 − 35 = 25 puntos', 'fo', ''));
  };

  xpDetalla('icf-ma-frecuencias-3', {
    luego: {
      'Una pregunta, una gráfica': [['Paso a paso: escoger la gráfica',
        mira('Para escoger, hazle a la información **cuatro preguntas**. La que responda «sí» señala la figura.', decidir, { q: 0, k: 0, t: 0 }, 214, [
          ['Si interesa un cambio a lo largo del tiempo, líneas.', { q: 1, k: 1 }],
          ['Si son pedazos que juntos completan un total, circular.', { q: 2, k: 2 }],
          ['Si son medidas agrupadas en intervalos, histograma.', { q: 3, k: 3 }],
          ['Si se comparan cantidades de categorías, barras.', { q: 4, k: 4 }],
          ['Una misma tabla puede admitir otra figura, pero una se lee mejor.', { q: 0, t: 1 }],
        ], 'Tiempo: líneas. Partes: circular. Tramos de medida: histograma. Categorías: barras.'),
        casillas('Escoge la figura para cada caso.', [[T('peso de una cría cada semana'), 'líneas'], [T('masas en tramos de 10 g'), 'histograma'], [T('pasaje en siete ciudades'), 'barras']], ['barras', 'líneas', 'histograma', 'circular'],
          'Fíjate en si hay tiempo, tramos de medida o categorías.', 'Líneas para el tiempo, histograma para los tramos y barras para las ciudades.')]],
      'Grupos de distinto tamaño': [['Paso a paso: de cantidades a porcentajes',
        mira('Cambiar **cantidades por porcentajes** es medir a los dos grupos con la misma regla: de cada cien.', pasar, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 184, [
          ['Dos cursos dicen cuántos traen botella de agua.', {}],
          ['En el rojo divido 28 entre sus 80 estudiantes.', { a: 1 }, '$28 \\div 80 = 35\\,\\%$'],
          ['En el azul divido 18 entre sus 25.', { b: 1 }, '$18 \\div 25 = 72\\,\\%$'],
          ['Ahora las dos barras miden lo mismo: el 100 %.', { c: 1 }],
          ['El rojo tiene más botellas, pero el azul una parte mayor.', { d: 1, e: 1 }],
        ], 'Cada grupo se divide entre su propio total; luego se comparan los porcentajes.'),
        casillas('En el grupo M, 17 de 50 cantan; en el N, 21 de 25.', [[T('porcentaje de M'), '34 %'], [T('porcentaje de N'), '84 %'], [T('parte mayor'), 'N']], ['34 %', '84 %', 'N', 'M', '17 %', '21 %'],
          'No compares 17 con 21 todavía: primero divide cada uno entre su total.', 'M: $17 \\div 50 = 34\\,\\%$. N: $21 \\div 25 = 84\\,\\%$.')],
      ['Paso a paso: puntos porcentuales',
        mira('La resta de dos porcentajes se mide en **puntos porcentuales**.', puntosP, { a: 0, b: 0, c: 0, d: 0 }, 204, [
          ['Un grupo llega a 35 % y el otro a 72 %.', {}],
          ['Marco dónde termina cada porcentaje.', { a: 1 }],
          ['La distancia entre las marcas sale restando.', { b: 1 }, '$72 - 35 = 37$'],
          ['Se dice que hay 37 puntos porcentuales de diferencia.', { c: 1 }],
          ['«37 % más» sería otra cuenta: por eso se dice «puntos».', { d: 1 }],
        ], 'Puntos porcentuales: un porcentaje menos el otro. Primero calcula cada uno con su total.'),
        casillas('En P aprueban 9 de 10; en Q, 31 de 50.', [[T('porcentaje de P'), '90 %'], [T('porcentaje de Q'), '62 %'], [T('puntos de diferencia'), '28']], ['90 %', '62 %', '28', '22', '31 %', '9 %'],
          'Saca los dos porcentajes y solo entonces réstalos.', '$90 - 62 = 28$ puntos porcentuales.')]],
      'El eje debe ser justo': [['Paso a paso: completar el eje',
        mira('Si faltan números en un eje, se halla **cuánto vale cada salto** entre dos rayas.', ejeNuevo, { a: 0, s: 0, h: 0, f: 0 }, 200, [
          ['El eje muestra 0, un hueco, 80, otro hueco y 160.', {}],
          ['Del 0 al 80 hay dos saltos, no uno.', { a: 1 }],
          ['80 repartido en dos saltos da 40 en cada uno.', { s: 1 }, '$80 \\div 2 = 40$'],
          ['Los huecos se llenan sumando 40 a la raya de abajo.', { h: 1 }, '$0 + 40, \\; 80 + 40$'],
          ['Reviso: de una raya a otra siempre hay 40.', { f: 1 }],
        ], 'Salto = diferencia entre dos números escritos ÷ cantidad de saltos que los separan.'),
        casillas('Un eje dice 0, ?, ?, 36 y ?, con rayas igual de separadas.', [[T('segunda raya'), '12'], [T('tercera raya'), '24'], [T('quinta raya'), '48']], ['12', '24', '48', '18', '9', '46'],
          'Cuenta los saltos que hay desde el 0 hasta el 36.', 'Son tres saltos de 12: 0, 12, 24, 36 y 48.')]],
      'Barras apiladas': [['Paso a paso: apilar dos grupos',
        mira('Para apilar, convierte cada parte en **porcentaje** y pon los pedazos **uno tras otro**.', apilar, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 204, [
          ['El curso 1 tiene 20 estudiantes. Leen 4: el 20 %.', { a: 1 }, '$4 \\div 20 = 20\\,\\%$'],
          ['Juegan 10: ocupan la mitad de la barra.', { b: 1 }, '$10 \\div 20 = 50\\,\\%$'],
          ['Dibujan 6: llenan el 30 % que queda.', { c: 1 }, '$6 \\div 20 = 30\\,\\%$'],
          ['Los cortes van en las sumas: 20 y 70.', { d: 1 }, '$20 + 50 = 70$'],
          ['Con otra barra debajo, los grupos se comparan de un vistazo.', { e: 1 }],
        ], 'Cada barra usa el total de su grupo; el segundo corte suma los dos primeros porcentajes.'),
        xpHaz('dibujo', 'De 10 personas, 6 prefieren playa, 3 campo y 1 ciudad. Pon los dos cortes.', { dib: (v, K) => K.t(170, 26, 'playa · campo · ciudad', 's') + cien(K, 66, [v.a, Math.max(0, v.b - v.a), 100 - v.b], {}) + [0, 50, 100].map(n => K.t(20 + 3 * n, 118, `${n} %`, 's tm')).join(''),
          v: { a: 30, b: 70 }, metas: { a: 60, b: 90 }, alto: 232, manijas: [{ k: 'a', min: 0, max: 100, paso: 5, et: 'primer corte (%)' }, { k: 'b', min: 0, max: 100, paso: 5, et: 'segundo corte (%)' }], pista: 'Cada persona es una décima parte. El segundo corte junta playa y campo.' },
          'Playa es 60 % y con campo llega a 90 %.')],
      ['Paso a paso: la torta de tres partes',
        mira('En la circular, cada gasto toma de los **360°** la misma parte que toma del total.', pastel, { q: 0, k: 0, t: 0 }, 208, [
          ['El total es 40 mil y la vuelta completa mide 360°.', {}],
          ['Aseo es la cuarta parte: le tocan 90 grados.', { q: 1, k: 1 }],
          ['Mercado es la mitad: media vuelta.', { q: 2, k: 2 }],
          ['Bus es otra cuarta parte: 90 grados más.', { q: 3, k: 3 }],
          ['Los tres ángulos completan la vuelta.', { q: 0, t: 1 }, '$90 + 180 + 90 = 360$'],
        ], 'Parte ÷ total, y esa fracción de 360° es el ángulo del sector.'),
        casillas('El total es 40. Halla el ángulo de cada parte.', [[T('una parte de 5'), '45°'], [T('una parte de 25'), '225°'], [T('una parte de 8'), '72°']], ['45°', '225°', '72°', '25°', '200°', '8°'],
          'Divide la parte entre 40 y toma esa fracción de 360.', '$5/40$ de 360 son 45°; $25/40$, 225°; y $8/40$, 72°.')],
      ['Paso a paso: la misma tabla en otra figura',
        mira('Una tabla se puede dibujar de **varias maneras**. Para reconocerlas, calcula sus partes.', mismas, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 206, [
          ['La tabla tiene tres cantidades: 5, 15 y 30.', {}],
          ['En barras se escriben las cantidades tal cual.', { a: 1 }],
          ['El total es 50: saco el porcentaje de cada una.', { b: 1 }, '$5 \\div 50 = 10\\,\\%$'],
          ['La apilada y la circular usan esos porcentajes.', { c: 1, d: 1 }],
          ['Las tres figuras cuentan exactamente lo mismo.', { e: 1 }],
        ], 'Dos figuras muestran los mismos datos si mantienen las mismas partes en las mismas categorías.'),
        casillas('Una tabla dice X 6, Y 3 y Z 11. ¿Qué porcentaje es cada una?', [[T('X'), '30 %'], [T('Y'), '15 %'], [T('Z'), '55 %']], ['30 %', '15 %', '55 %', '6 %', '11 %', '60 %'],
          'Suma las tres cantidades para hallar el total.', 'El total es 20: 30 %, 15 % y 55 %.')]],
      'Más difícil: qué sostiene la figura': [['Paso a paso: partes o personas',
        mira('Revisa cada frase: si habla de **partes**, usa el porcentaje; si habla de **personas**, usa el total.', frases, { a: 0, b: 0, c: 0, d: 0 }, 204, [
          ['Dos talleres dicen qué parte llega en bicicleta.', {}],
          ['En A es el 25 % de 40 personas: son 10.', { a: 1 }, '$0.25 \\cdot 40 = 10$'],
          ['En B es el 15 % de 120: son 18.', { b: 1 }, '$0.15 \\cdot 120 = 18$'],
          ['«La parte es mayor en A» es cierto: 25 supera a 15.', { c: 1 }],
          ['«Hay más ciclistas en A» es falso: 10 es menos que 18.', { d: 1 }],
        ], 'Una figura en porcentajes sostiene frases sobre partes; con los totales, también sobre personas.'),
        casillas('En C, 50 % de 20 personas votan sí; en D, 30 % de 100. Responde.', [[T('sí en C'), '10'], [T('sí en D'), '30'], [T('juntos, sí de 120'), '40']], ['10', '30', '40', '80', '50', '15'],
          'Convierte cada porcentaje en personas y solo después suma.', 'Son 10 y 30: en total 40 de 120, que no es el promedio de 50 % y 30 %.')],
      ['Paso a paso: comparar y escribirlo',
        mira('Una comparación completa tiene **dos porcentajes**, quién gana y por cuántos **puntos**.', feria, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 210, [
          ['Dos jornadas cuentan cuántos puestos venden flores.', { a: 1 }],
          ['Primero el porcentaje de la jornada C.', { b: 1 }, '$14 \\div 40 = 35\\,\\%$'],
          ['Luego el de la jornada D.', { c: 1 }, '$15 \\div 25 = 60\\,\\%$'],
          ['Se compara: la parte mayor es la de D.', { d: 1 }],
          ['Y la distancia se da en puntos porcentuales.', { e: 1 }, '$60 - 35 = 25$'],
        ], 'Dos divisiones, una comparación y una resta de porcentajes.'),
        casillas('En E, 12 de 48 usan casco; en F, 18 de 40.', [[T('porcentaje de E'), '25 %'], [T('porcentaje de F'), '45 %'], [T('puntos que las separan'), '20']], ['25 %', '45 %', '20', '6', '12 %', '18 %'],
          'Cada porcentaje con su total; la diferencia es una resta.', '25 % y 45 %: los separan 20 puntos.')],
      ['Errores comunes al graficar',
        mira('Cuatro **errores comunes** que cambian lo que una gráfica parece decir.', errores, { f1: 0, f2: 0, f3: 0, f4: 0, m1: 'comparar 20 y 30', b1: 'comparar partes', m2: 'barras desde 50', b2: 'barras desde 0', m3: '0, 10, 20, 50', b3: '0, 10, 20, 30', m4: 'torta que da 120 %', b4: 'torta: 100 %' }, 200, [
          ['Con grupos distintos, las cantidades solas no deciden la parte.', { f1: 1 }],
          ['Cortar el eje de las barras exagera las diferencias.', { f2: 1 }],
          ['Rayas iguales con saltos distintos deforman las alturas.', { f3: 1 }],
          ['Los sectores de un círculo deben sumar el 100 %.', { f4: 1 }],
          ['Antes de creerle a una gráfica, lee el eje y los totales.', { f1: 0.4, f2: 0.4 }],
        ], 'Revisa totales, el cero del eje, los saltos y que las partes sumen 100 %.'),
        casillas('Revisa y completa.', [[T('45 + 35 + ? = 100'), '20 %'], [T('eje 0, ?, 18, 27'), '9'], [T('eje 0, 35, ?, 105'), '70']], ['20 %', '9', '70', '10', '30 %', '40'],
          'Las partes suman cien y el eje avanza de a lo mismo.', 'Falta el 20 %, y en los ejes van el 9 y el 70.')]],
    },
    practica: {
      'Paso a paso: escoger la gráfica': ['fr-elige'], 'Paso a paso: de cantidades a porcentajes': ['fr-porcientos'], 'Paso a paso: completar el eje': ['fr-eje'],
      'Paso a paso: apilar dos grupos': ['fr-apilada'], 'Paso a paso: partes o personas': ['fr-sostiene'], 'Paso a paso: comparar y escribirlo': ['completa-solucion'], 'Errores comunes al graficar': ['caza-error'],
    },
  });
}
;
//#archivo js/explora-sim-icf-cn.js
// Preicfes · Ciencias Naturales: simulaciones dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje).
// Cada idea que antes solo se leía ahora se prueba: se mueve una variable y se ve el efecto. Va después de las lecciones
// detalladas (explora-det-icf-cn-*.js): xpSuma añade la práctica al final del capítulo que explica esa idea.

// ---------------------------------------------------------------------------------------------- Electricidad: circuitos
xpSuma('icf-cn-electrico-1', {
  Ohm: [
    simHaz('circuito', 'La pila es de 6 V. Mueve la **resistencia** hasta que por el bombillo pasen exactamente **3 A**.',
      { v: { V: 6, R: 6 }, mueve: ['R'], hasta: c => simCasi(c.I, 3), sol: { R: 2 } },
      'Con el mismo voltaje, menos resistencia deja pasar más corriente.'),
    simHaz('circuito', 'La resistencia se queda en 4 Ω. Sube el **voltaje** de 4 V a 12 V y mira la corriente.',
      { v: { V: 4, R: 4 }, mueve: ['V'], hasta: (c, v) => v.V === 12, sol: { V: 12 },
        predice: { q: 'Si el voltaje se triplica, la corriente…', ops: ['se triplica', 'no cambia', 'baja a la tercera parte'], bien: 0,
          porque: 'Con la misma resistencia, la corriente crece en la misma proporción que el voltaje.' } },
      'Con la resistencia fija, corriente y voltaje son directamente proporcionales.'),
  ],
  Potencia: [
    simHaz('circuito', 'La resistencia es de 3 Ω. Busca el **voltaje** con que el bombillo gasta **12 W**.',
      { v: { V: 3, R: 3 }, mueve: ['V'], hasta: c => simCasi(c.P, 12), sol: { V: 6 } },
      'Potencia es voltaje por corriente: al doblar el voltaje, la potencia se multiplica por cuatro.'),
  ],
});

// ------------------------------------------------------------------------------------------------ Ondas: medir una onda
xpSuma('icf-cn-ondas-1', {
  'Medir una onda': [
    simHaz('onda', 'Arma una onda con **4 m** de longitud de onda y **3 cuadros** de amplitud.',
      { v: { f: 1, A: 1 }, hasta: (c, v) => simCasi(c.lam, 4) && v.A === 3, sol: { f: 2, A: 3 } },
      'La longitud de onda va de cresta a cresta; la amplitud, del centro a la cresta.'),
  ],
  'La rapidez': [
    simHaz('onda', 'La cuerda es la misma. Sube la **frecuencia** de 2 a 4 ondas por segundo y mira la longitud de onda.',
      { v: { f: 2, A: 2 }, mueve: ['f'], hasta: (c, v) => v.f === 4, sol: { f: 4 },
        predice: { q: 'En la misma cuerda, si la frecuencia se duplica, la longitud de onda…', ops: ['baja a la mitad', 'se duplica', 'queda igual'], bien: 0,
          porque: 'La rapidez la pone la cuerda: más ondas por segundo tienen que ser más cortas.' } },
      'En un mismo medio la rapidez no cambia: si sube la frecuencia, baja la longitud de onda.'),
  ],
});

// ---------------------------------------------------------------------------------- Materia: el tramo plano y la densidad
xpSuma('icf-cn-materia-1', {
  'El tramo plano': [
    simHaz('calienta', 'Sacas hielo a −20 °C y lo pones en la estufa. Avanza el **tiempo** hasta que todo el hielo se haya derretido.',
      { v: { t: 0 }, hasta: (c, v) => v.t >= 5, sol: { t: 5 },
        predice: { q: 'Mientras el hielo se derrite, la temperatura…', ops: ['se queda en 0 °C', 'sube poco a poco', 'baja'], bien: 0,
          porque: 'El calor que entra se gasta en soltar las partículas, no en subir la temperatura.' } },
      'Durante un cambio de estado la temperatura no cambia: la energía separa las partículas.'),
  ],
  Densidad: [
    simHaz('flota', 'El bloque pesa 100 g. Cambia su **volumen** hasta que flote con justo la **mitad** bajo el agua.',
      { v: { m: 100, vol: 50 }, mueve: ['vol'], hasta: c => simCasi(c.d, 0.5), sol: { vol: 200 } },
      'Lo que se hunde de un cuerpo que flota es su densidad comparada con la del agua.'),
    simHaz('flota', 'El volumen queda en 100 cm³. Sube la **masa** de 80 g a 160 g y mira qué hace el bloque.',
      { v: { m: 80, vol: 100 }, mueve: ['m'], hasta: (c, v) => v.m === 160, sol: { m: 160 },
        predice: { q: 'Mismo tamaño y el doble de masa. El bloque…', ops: ['se hunde', 'flota igual', 'flota más alto'], bien: 0,
          porque: 'El doble de masa en el mismo espacio es el doble de densidad: de 0.8 pasa a 1.6.' } },
      'No se hunde lo pesado sino lo denso: mucha masa en poco espacio.'),
  ],
});

// ------------------------------------------------------------------------------------------- Reacciones: ácidos, bases y pH
xpSuma('icf-cn-reacciones-3', {
  'Por diez': [
    simHaz('ph', 'El agua pura tiene pH 7. Busca el **pH** de una sustancia **1 000 veces más ácida**.',
      { v: { pH: 7 }, hasta: (c, v) => v.pH === 4, sol: { pH: 4 } },
      'Cada unidad de pH es un factor de 10: tres unidades son 10 · 10 · 10 = 1 000.'),
  ],
  'Neutralizar y diluir': [
    simHaz('neutraliza', 'En el vaso hay 6 gotas de ácido. Agrega **base** hasta que la mezcla quede **neutra**.',
      { v: { ac: 6, ba: 0 }, mueve: ['ba'], hasta: c => c.sobra === 0, sol: { ba: 6 } },
      'Neutralizar es emparejar: cada H⁺ con un OH⁻. Si sobra de alguno, ese manda.'),
  ],
});

// ------------------------------------------------------------------------------------------------ Herencia: genes y cruces
xpSuma('icf-cn-herencia-1', {
  'El cuadro': [
    simHaz('punnett', 'Cambia a los **dos progenitores** hasta que 1 de cada 4 hijos muestre el rasgo recesivo.',
      { v: { a: 0, b: 0 }, hasta: c => c.dom === 3, sol: { a: 1, b: 1 } },
      'Tres dominantes por cada recesivo solo sale de dos progenitores Aa.'),
  ],
  'Más difícil: el cruce de prueba': [
    simHaz('punnett', 'El progenitor 2 es **aa**. Mueve el **progenitor 1** hasta que salgan hijos de los dos rasgos.',
      { v: { a: 0, b: 2 }, mueve: ['a'], hasta: c => c.dom === 2, sol: { a: 1 },
        predice: { q: 'Si el progenitor 1 es Aa y el otro aa, los hijos con el rasgo recesivo serán…', ops: ['la mitad', 'ninguno', 'todos'], bien: 0,
          porque: 'El aa siempre da una a; el Aa da una A la mitad de las veces y una a la otra mitad.' } },
      'Cruzar con un aa delata al dominante: si aparece un recesivo, era Aa.'),
  ],
});

// ------------------------------------------------------------------------------------------ Ecosistemas: pirámide de energía
xpSuma('icf-cn-ecosistemas-1', {
  'La décima parte': [
    simHaz('piramide', 'Los productores captan 10 000 kJ. Busca el **nivel** al que solo llegan **10 kJ**.',
      { v: { E: 10000, n: 1 }, mueve: ['n'], hasta: c => simCasi(c.llega, 10), sol: { n: 4 } },
      'Tres pasos de la cadena dividen la energía entre 1 000: por eso hay pocos depredadores.'),
    simHaz('piramide', 'Una sequía deja a los productores con la mitad. Baja su **energía** de 10 000 a 5 000 kJ y mira a los carnívoros.',
      { v: { E: 10000, n: 3 }, mueve: ['E'], hasta: (c, v) => v.E === 5000, sol: { E: 5000 },
        predice: { q: 'Si los productores captan la mitad, a los carnívoros les llega…', ops: ['la mitad', 'lo mismo', 'la décima parte'], bien: 0,
          porque: 'Cada nivel recibe la décima parte del anterior: la mitad abajo es la mitad arriba.' } },
      'Lo que pasa en la base de la pirámide se siente, en la misma proporción, en todos los niveles.'),
  ],
});

// ------------------------------------------------------------------------------------------------------ Gases: las leyes
xpSuma('icf-cn-gases-1', {
  Boyle: [
    simHaz('gas', 'El gas está a 2 atm. Empuja el pistón: cambia el **volumen** hasta que la presión sea de **8 atm**.',
      { v: { V: 4, T: 300 }, mueve: ['V'], hasta: c => simCasi(c.P, 8), sol: { V: 1 },
        predice: { q: 'Si el volumen baja a la mitad (sin calentar), la presión…', ops: ['se duplica', 'baja a la mitad', 'no cambia'], bien: 0,
          porque: 'En la mitad del espacio, las partículas chocan el doble contra las paredes.' } },
      'A temperatura fija, presión por volumen no cambia: si uno se divide, la otra se multiplica.'),
  ],
  'Recipiente rígido': [
    simHaz('gas', 'El recipiente no cambia de tamaño. Sube la **temperatura** hasta que la presión sea el **doble**.',
      { v: { V: 4, T: 300 }, mueve: ['T'], hasta: c => simCasi(c.P, 4), sol: { T: 600 } },
      'A volumen fijo, la presión crece en la misma proporción que la temperatura en kelvin.'),
  ],
});

// ------------------------------------------------------------------------------------------- Movimiento: fuerzas y equilibrio
xpSuma('icf-cn-movimiento-2', {
  'Juntar las fuerzas': [
    simHaz('fuerzas', 'Alguien empuja a la derecha con 8 N. Ajusta el **empuje a la izquierda** hasta dejar el bloque en equilibrio.',
      { v: { F1: 8, F2: 2, m: 2 }, mueve: ['F2'], hasta: c => c.neta === 0, sol: { F2: 8 } },
      'Equilibrio no es que no haya fuerzas: es que se anulan y la neta vale cero.'),
  ],
  'Fuerza, masa y aceleración': [
    simHaz('fuerzas', 'La fuerza neta es de 8 N. Sube la **masa** de 2 kg a 4 kg y mira la aceleración.',
      { v: { F1: 8, F2: 0, m: 2 }, mueve: ['m'], hasta: (c, v) => v.m === 4, sol: { m: 4 },
        predice: { q: 'Con la misma fuerza neta, si la masa se duplica, la aceleración…', ops: ['baja a la mitad', 'se duplica', 'no cambia'], bien: 0,
          porque: 'La misma fuerza repartida en el doble de masa acelera la mitad.' } },
      'La aceleración es la fuerza neta entre la masa: más masa, más cuesta cambiar el movimiento.'),
  ],
});

// ------------------------------------------------------------------------------------------------- Energía mecánica
xpSuma('icf-cn-energia-1', {
  'Dos formas': [
    simHaz('energia', 'El carro está quieto a 10 m. Baja su **altura** hasta que la energía cinética iguale a la potencial.',
      { v: { h: 10 }, hasta: c => simCasi(c.Ep, c.Ec), sol: { h: 5 } },
      'Sin roce, lo que baja la energía potencial es exactamente lo que sube la cinética.'),
  ],
  'El cuadrado': [
    simHaz('energia', 'Abajo el carro va a 14.1 m/s. Súbelo de 0 m hasta la **altura** donde va a la mitad: 7.1 m/s.',
      { v: { h: 0 }, hasta: c => simCasi(c.Ec, 50), sol: { h: 7.5 },
        predice: { q: 'Para ir a la mitad de la rapidez máxima, el carro necesita…', ops: ['un cuarto de la energía cinética', 'la mitad de la energía cinética', 'la misma energía cinética'], bien: 0,
          porque: 'La energía cinética va con el cuadrado de la rapidez: la mitad de rapidez es un cuarto.' } },
      'La energía cinética depende del cuadrado de la rapidez: doble rapidez, cuatro veces la energía.'),
  ],
});
;
//#archivo js/explora-sim-icf-sc.js
// Preicfes · Sociales y Ciudadanas: modelos manipulables dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje).
// Tres clases de ilustración para el componente: el modelo que se mueve (mercado), la línea de tiempo que se arma por causas
// y la fuente que se desarma en su argumento. Va después de las lecciones detalladas (explora-det-icf-sc-*.js).

// ------------------------------------------------------------------------------------------ Economía: oferta y demanda
xpSuma('icf-sc-economia-1', {
  'Oferta y demanda': [
    simHaz('mercado', 'La libra de fresa está a 9 mil pesos y sobra en los puestos. Mueve el **precio** hasta que no sobre ni falte.',
      { v: { p: 9, dem: 0, ofe: 0 }, mueve: ['p'], hasta: c => c.dif === 0, sol: { p: 6 } },
      'El precio de equilibrio es aquel donde lo que se ofrece iguala lo que se pide.'),
    simHaz('mercado', 'Llega una cosecha enorme. Sube la **cosecha** al máximo y busca el **precio** donde otra vez no sobra ni falta.',
      { v: { p: 6, dem: 0, ofe: 0 }, mueve: ['ofe', 'p'], hasta: (c, v) => v.ofe === 2 && c.dif === 0, sol: { ofe: 2, p: 4 },
        predice: { q: 'Hay mucha más fresa y las mismas ganas de comprarla. El precio de equilibrio…', ops: ['baja', 'sube', 'queda igual'], bien: 0,
          porque: 'Con más producto y la misma demanda, sobra: solo se vende todo a menor precio.' } },
      'Cuando la oferta crece y la demanda no, el precio de equilibrio baja y se vende más.'),
  ],
  'Más difícil: dos cambios a la vez': [
    simHaz('mercado', 'Mejora la cosecha y la fresa se pone de moda. Sube al máximo la **cosecha** y las **ganas**, y busca el equilibrio.',
      { v: { p: 9, dem: 0, ofe: 0 }, hasta: (c, v) => v.ofe === 2 && v.dem === 2 && c.dif === 0, sol: { ofe: 2, dem: 2, p: 6 },
        predice: { q: 'Suben a la vez la oferta y la demanda. Lo único seguro es que sube…', ops: ['la cantidad que se vende', 'el precio', 'nada: todo queda igual'], bien: 0,
          porque: 'La cosecha empuja el precio abajo y la moda arriba; las dos hacen vender más.' } },
      'Con dos cambios a la vez, mira hacia dónde empuja cada uno: pueden sumarse o anularse.'),
  ],
});

// ------------------------------------------------------------------------------- Historia: la independencia en una línea
xpSuma('icf-sc-historia-1', {
  'Más difícil: razones de afuera y de adentro': [
    xpLinea('Arma la cadena en la línea: el malestar que venía **de fondo**, el **detonante**, la respuesta criolla y la batalla que la decidió.',
      { hitos: [[1781, 'Comuneros'], [1808, 'Rey preso'], [1810, 'Juntas'], [1819, 'Boyacá']],
        pista: 'Primero la protesta comunera por los impuestos; luego España queda sin rey; después, las juntas.' },
      'El malestar venía de lejos; el rey preso en 1808 fue el detonante de las juntas de 1810.'),
  ],
});

// ---------------------------------------------------------------------------------- Fuentes: qué sostiene un discurso
xpSuma('icf-sc-fuentes-3', {
  'Más difícil: qué sostiene un discurso': [
    xpHaz('mapa', 'Un concejal habla en la plaza. Arma el **esqueleto** de su discurso: qué pide y con qué lo sostiene.', { oraciones: [
      { t: 'Vecinos, hoy cumplimos cien años como municipio.', nota: 'Es el saludo y la ocasión: ambienta el discurso, pero no pide ni sostiene nada.' },
      { t: 'Este municipio debe arreglar la vía al río antes que la plaza.', rol: 'tesis' },
      { t: 'Por esa vía sale toda la cosecha.', rol: 'razon' },
      { t: 'Cada invierno deja incomunicadas a tres veredas.', rol: 'razon' },
      { t: 'Dirán que la plaza es la cara del pueblo.', rol: 'objecion' },
      { t: 'Pero una cara bonita no llena los camiones.', rol: 'respuesta' },
    ] }, 'En un discurso, separa lo que emociona de lo que sostiene: la petición, sus razones y a quién contesta.'),
  ],
});
;
//#archivo js/explora-sim-icf-lc.js
// Preicfes · Lectura Crítica: el mapa de argumento (spec 2026-12-01-preicfes-mejoras-aprendizaje). El texto sigue siendo la
// escena, y ahora se le arma el esqueleto: tesis, razones, contraargumento y respuesta. Las oraciones que no entran (el tema,
// un recuerdo, un adorno) son las trampas de siempre y dicen por qué no sostienen nada.
// Va después de las lecciones detalladas (explora-det-icf-lc-*.js).
xpSuma('icf-lc-argumento-1', {
  'El otro lado': [
    xpHaz('mapa', 'Arma el **mapa** de este texto: qué defiende, con qué razones, qué le objetan y qué responde.', { oraciones: [
      { t: 'Muchos colegios prohíben el celular en clase.', nota: 'Eso dice de qué se habla: es el tema. Todavía no defiende nada.' },
      { t: 'El celular debería poder usarse en algunas clases.', rol: 'tesis' },
      { t: 'Con él se consulta un dato en segundos.', rol: 'razon' },
      { t: 'Además, casi todos los trabajos de hoy lo exigen.', rol: 'razon' },
      { t: 'Es cierto que distrae.', rol: 'objecion' },
      { t: 'Pero el profesor puede fijar los momentos de uso.', rol: 'respuesta' },
    ] }, 'Un argumento completo: tesis, razones que responden «¿por qué?», lo que diría el otro y su respuesta.'),
  ],
  'Más difícil: la tesis que llega al final': [
    xpHaz('mapa', 'Aquí la tesis **no** va de primera. Arma el mapa: busca la oración que todas las demás sostienen.', { oraciones: [
      { t: 'Mi abuela recuerda el barrio lleno de guayabos.', nota: 'Es un recuerdo que ambienta: no responde por qué hace falta la sombra.' },
      { t: 'A mediodía el cemento del parque quema y nadie sale.', rol: 'razon' },
      { t: 'Los niños terminan jugando en la calle, entre los carros.', rol: 'razon' },
      { t: 'Algunos dirán que sembrar árboles cuesta mucho.', rol: 'objecion' },
      { t: 'Pero más cuesta un parque que nadie puede usar.', rol: 'respuesta' },
      { t: 'Por eso el parque nuevo debe tener sombra antes que otra cancha.', rol: 'tesis' },
    ] }, 'La tesis no se reconoce por su lugar sino por su papel: es lo que las demás oraciones sostienen.'),
  ],
});

xpSuma('icf-lc-argumento-2', {
  'Más firme o más débil': [
    xpHaz('mapa', 'Antes de pesar un argumento hay que verlo armado. Pon cada oración en su casilla.', { oraciones: [
      { t: 'La ciclovía de los domingos debería extenderse al sábado.', rol: 'tesis' },
      { t: 'El domingo pasado la usaron doce mil personas.', rol: 'razon' },
      { t: 'A mí me encanta montar en bicicleta.', nota: 'Es un gusto de quien escribe: no le da a nadie más un motivo para aceptar la tesis.' },
      { t: 'Quienes la usan visitan menos al médico, según el hospital.', rol: 'razon' },
      { t: 'Los comerciantes temen perder clientes.', rol: 'objecion' },
    ] }, 'Un gusto personal no es una razón: una razón tiene que servirle también a quien no piensa igual.'),
  ],
});
