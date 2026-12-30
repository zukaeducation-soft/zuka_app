// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-icf-ma-3-pasos.js
// Preicfes · Matemáticas, mundo 3 «Conteo y Probabilidad», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde contar
// parejas en una tabla, ordenar en fila, qué es la probabilidad y cómo se lee una tabla con totales, hasta las trampas que más
// salen (sumar en vez de multiplicar, contar con orden lo que no lo tiene, casos que no son igual de probables, el total equivocado).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Bolsa: k rojas (de color) entre n bolas.
  const bolsa = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => K.c(58 + (i % 8) * 32, 50 + Math.floor(i / 8) * 36, 12, i < Math.round(v.k) ? 'fA' : 'fc')).join('') + K.t(170, 150, v.t || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  const camisa = (x, y, tono, e = 1) => `<path class="xf ${tono}" d="M${[[-14, -9], [-6, -13], [0, -8], [6, -13], [14, -9], [10, -2], [7, -3], [7, 13], [-7, 13], [-7, -3], [-10, -2]].map(([a, b]) => `${XPK.n(x + a * e)} ${XPK.n(y + b * e)}`).join(' L')} Z"/>`;
  const gorra = (x, y, tono, e = 1) => `<path class="xf ${tono}" d="M${XPK.n(x - 12 * e)} ${XPK.n(y + 5 * e)} Q${XPK.n(x - 12 * e)} ${XPK.n(y - 11 * e)} ${XPK.n(x)} ${XPK.n(y - 11 * e)} Q${XPK.n(x + 12 * e)} ${XPK.n(y - 11 * e)} ${XPK.n(x + 12 * e)} ${XPK.n(y + 5 * e)} L${XPK.n(x + 19 * e)} ${XPK.n(y + 8 * e)} L${XPK.n(x - 12 * e)} ${XPK.n(y + 5 * e)} Z"/>`;
  // Camisas en las filas y gorras en las columnas: cada casilla es una pinta.
  const combos = (v, K) => {
    const CX = c => 180 + 84 * c, FY = f => 96 + 44 * f, ropa = ['ff', 'fa', 'fg'], cubre = ['fk', 'fM'];
    let h = '';
    h += K.f(v.h, K.r(10, FY(0) - 21, 306, 42, 'fg', 10) + K.r(CX(0) - 40, 16, 80, 204, 'fa', 10));
    for (let f = 0; f < 3; f++) for (let c = 0; c < 2; c++) {
      const k = f * 2 + c;
      h += K.f(v.g, K.r(CX(c) - 37, FY(f) - 19, 74, 38, 'fc', 8)) + K.f(clip(v.n - k), camisa(CX(c) - 15, FY(f), ropa[f]) + gorra(CX(c) + 14, FY(f), cubre[c], 0.9));
    }
    h += K.f(v.i, ['gorra 1', 'gorra 2'].map((n, c) => gorra(CX(c) - 3, 40, cubre[c]) + K.t(CX(c), 66, n, 's')).join('') +
      ['naranja', 'azul', 'dorada'].map((n, f) => K.t(18, FY(f) + 4, n, 's', 'start') + camisa(96, FY(f), ropa[f])).join(''));
    h += K.f(v.g * (1 - 2 * v.i), K.t(170, 40, 'filas por columnas', 'tm'));
    h += K.f(v.n, K.t(60, 44, `pintas: ${Math.round(v.n)}`, 'b ta'));
    return h + K.f(v.x, K.t(170, 238, '3 · 2 = 6', 'b to'));
  };
  // Una clave de tres dígitos: al quitar el 7 de cada rueda quedan las que no tienen ninguno.
  const clave7 = (v, K) => {
    const sin = v.x > 0.5;
    let h = '';
    [66, 170, 274].forEach(cx => {
      let s = K.r(cx - 46, 14, 92, 62, 'fc', 10);
      s += K.f(1 - 2 * v.t, K.t(cx, 55, '?', 'B tm'));
      let d = '';
      for (let k = 0; k < 10; k++) { const x = cx - 32 + 16 * (k % 5), y = 40 + 24 * Math.floor(k / 5); d += (k === 7 ? K.f(v.x, K.r(x - 8, y - 14, 16, 19, 'ff', 4)) : '') + K.t(x, y, k, 's') + (k === 7 ? K.f(v.x, K.l(x - 8, y + 5, x + 8, y - 14, 'lf gr')) : ''); }
      h += K.f(v.s, s + K.f(2 * v.t - 1, d + K.t(cx, 94, `${sin ? 9 : 10} opciones`, `s ${sin ? 'tf' : 'ta'}`)));
    });
    h += K.f(v.e * (1 - 2 * v.t), VV.chip(70, 118, '7 2 5', 'fa') + VV.chip(170, 118, '4 7 7', 'fg') + VV.chip(270, 118, '7 7 7', 'ff') + K.t(170, 154, 'un 7, dos o tres: muchos casos', 's tm'));
    h += K.f(2 * v.t - 1, K.t(170, 122, sin ? 'sin 7: 9 · 9 · 9 = 729' : 'todas: 10 · 10 · 10 = 1 000', `b ${sin ? 'tf' : 'ta'}`));
    h += K.f(v.d, K.r(30, 146, 280, 24, 'fc', 6) + K.r(234, 146, 76, 24, 'fF', 6) + K.t(132, 188, '729 sin ningún 7', 's tm') + K.t(272, 188, '271 con 7', 's tf'));
    return h + K.f(v.a, `<rect class="xl lg gr" x="231" y="142" width="82" height="32" rx="8"/>` + K.t(170, 216, '1 000 − 729 = 271', 'b to'));
  };
  // Tres libros pasan a tres puestos: cada vez queda una opción menos.
  const estante = (v, K) => {
    const X = i => 90 + 80 * i, sube = [v.a, v.b, v.c], puestos = sube.filter(x => x > 0.5).length;
    let h = K.f(v.s, [0, 1, 2].map(i => `<rect class="xl lm d" x="${X(i) - 18}" y="38" width="36" height="66" rx="5"/>`).join('') + K.l(52, 108, 288, 108, 'gr'));
    h += K.f(v.a, K.t(X(0), 28, '3', 'b ta')) + K.f(v.b, K.t(X(1), 28, '2', 'b tg')) + K.f(v.c, K.t(X(2), 28, '1', 'b tf'));
    h += K.f(v.l * (1 - 2 * v.g), K.l(52, 200, 288, 200, 'lm'));
    [0, 1, 2].forEach(i => { const y = mez(142, 42, sube[i]); h += K.f(v.l, K.r(X(i) - 14, y, 28, 56, ['fa', 'fg', 'ff'][i], 5) + K.t(X(i), y + 34, 'ABC'[i], 'b')); });
    h += K.f(v.l * (1 - 2 * v.c), K.t(34, 130, `quedan ${3 - puestos}`, 's tm', 'start'));
    h += K.f(2 * v.c - 1, K.t(170, 134, v.g > 0.5 ? '3! = 3 · 2 · 1 = 6' : '3 · 2 · 1 = 6', 'b to'));
    let o = '';
    ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'].forEach((s, k) => {
      const x = 70 + 100 * (k % 3), y = 148 + 28 * Math.floor(k / 3);
      let m = '';
      [...s].forEach((n, i) => { m += K.r(x - 33 + 23 * i, y, 20, 22, ['fa', 'fg', 'ff']['ABC'.indexOf(n)], 4) + K.t(x - 23 + 23 * i, y + 16, n, 's'); });
      o += K.f(clip(v.g * 6 - k), m);
    });
    return h + o;
  };
  // Cinco amigos en fila: primero uno fijo; después dos amarrados como un bloque.
  const amarrados = (v, K) => {
    const X = s => 50 + 60 * s, t = clip(v.sw), arco = 17 * Math.sin(Math.PI * t), Y = 84;
    let h = K.f(v.l, `<rect class="xl lg gr" x="${X(0) - 22}" y="${Y - 24}" width="44" height="48" rx="8"/>` + K.t(X(0), 132, 'fija', 's tg') + K.l(92, 116, 308, 116, 'la') + K.t(200, 136, '4! = 24', 'b ta'));
    h += K.f(v.j, `<rect class="xf fg" x="22" y="${Y - 34}" width="116" height="68" rx="30"/>` + K.t(80, 40, 'bloque', 's tg'));
    h += K.f(v.n, VV.bola(X(1) - 60 * t, Y - arco, 16, 'fa', 'A') + VV.bola(X(0) + 60 * t, Y + arco, 16, 'ff', 'B') + ['C', 'D', 'E'].map((n, i) => VV.bola(X(i + 2), Y, 16, 'fc', n)).join(''));
    h += K.f(v.k, [80, 170, 230, 290].map((x, i) => K.t(x, 140, `pieza ${i + 1}`, 's tm')).join('') + K.t(170, 164, '4 piezas: 4! = 24', 'b ta'));
    h += K.f(v.j * (1 - v.sw), K.t(80, 20, 'dentro: 2 maneras', 's tg'));
    return h + K.f(v.t, K.t(170, 202, '24 · 2 = 48', 'B to'));
  };
  // Dos monedas distintas: cuatro casos igual de fáciles.
  const monedas = (v, K) => {
    const moneda = (x, y, r, cara, tono) => K.c(x, y, r, tono) + K.c(x, y, r * 0.72, 'fn') + K.t(x, y + (r > 18 ? 6 : 4), cara, r > 18 ? 'b' : 's');
    let h = K.f(v.c, `<g class="xv-flota">${moneda(130, 42, 24, 'C', v.d > 0.5 ? 'fa' : 'fc')}</g><g class="xv-flota" style="--xd:-1.4s">${moneda(210, 42, 24, 'S', v.d > 0.5 ? 'fg' : 'fc')}</g>`);
    h += K.f(v.d, K.t(130, 86, '1.ª', 's ta') + K.t(210, 86, '2.ª', 's tg'));
    h += K.f(v.t, VV.chip(64, 122, '2 caras', 'fc') + VV.chip(170, 122, 'una y una', 'fc') + VV.chip(276, 122, '2 sellos', 'fc') + K.t(170, 168, '¿1/3 cada uno? es trampa', 'tf'));
    ['CC', 'CS', 'SC', 'SS'].forEach((s, i) => { const x = 50 + 80 * i; h += K.f(clip(v.f * 4 - i), K.r(x - 33, 108, 66, 40, 'fc', 9) + moneda(x - 15, 128, 12, s[0], 'fa') + moneda(x + 15, 128, 12, s[1], 'fg')); });
    h += K.f(v.m, `<rect class="xl lf gr" x="93" y="100" width="154" height="56" rx="14"/>` + K.t(170, 176, 'una y una: 2 casos', 'tf'));
    return h + K.f(v.r, K.t(170, 206, '2 de 4 = 1/2', 'b to'));
  };
  // Tablas de doble entrada: tres filas por tres columnas.
  const TX = c => 130 + 74 * c, TY = f => 62 + 40 * f;
  const tabla = (K, filas, cols, celdas, ver) => {
    let h = cols.map((n, c) => K.t(TX(c), 30, n, c === 2 ? 's tg' : 's')).join('');
    filas.forEach((n, f) => { h += K.t(10, TY(f) + 5, n, f === 2 ? 's tg' : 's', 'start'); cols.forEach((_, c) => { h += K.r(TX(c) - 34, TY(f) - 17, 68, 34, 'fc', 7); }); });
    return { fondo: h, cifras: () => celdas.map((d, i) => K.f(ver(i), K.t(TX(i % 3), TY(Math.floor(i / 3)) + 6, d, 'b'))).join('') };
  };
  const celda = (K, f, c, tono) => K.r(TX(c) - 34, TY(f) - 17, 68, 34, tono, 7);
  const jornadas = (v, K) => {
    const T = tabla(K, ['usa bus', 'no usa', 'total'], ['mañana', 'tarde', 'total'], T4, () => v.n);
    let h = T.fondo + K.f(v.a, celda(K, 0, 0, 'fa'));
    h += K.f(v.s, celda(K, 0, 0, 'fa') + celda(K, 0, 1, 'fa') + celda(K, 0, 2, 'fg'));
    h += K.f(v.c, celda(K, 0, 0, 'fa') + celda(K, 1, 0, 'fa') + celda(K, 2, 0, 'fg'));
    h += K.f(v.u, celda(K, 2, 2, 'fg') + `<rect class="xl lo gr xv-late" x="${TX(2) - 28}" y="${TY(2) - 13}" width="56" height="26" rx="6"/>`);
    h += T.cifras();
    const dice = v.u > 0.5 ? ['en total: 60 estudiantes', 'ta'] : v.c > 0.5 ? ['columna: 12 + 18 = 30', 'tg'] : v.s > 0.5 ? ['fila: 12 + 8 = 20', 'tg'] : v.a > 0.5 ? ['mañana y usa bus: 12', 'ta'] : ['bus según la jornada', 'tm'];
    return K.f(v.t, h + K.t(170, 190, dice[0], `b ${dice[1]}`));
  };
  const huecos = (v, K) => {
    const val = ['9', '6', '15', '11', '14', '25', '20', '20', '40'], llave = { 1: v.k1, 3: v.k3, 4: v.k4, 5: v.k5 };
    const T = tabla(K, ['con gafas', 'sin gafas', 'total'], ['niñas', 'niños', 'total'], val, i => (i in llave ? 2 * llave[i] - 1 : 1));
    let h = T.fondo + K.f(v.hh, `<rect class="xf fg" x="${K.n(TX(v.hx) - 34)}" y="${K.n(TY(v.hy) - 17)}" width="68" height="34" rx="7"/>`);
    h += K.f(v.p, celda(K, 0, 1, 'fa') + celda(K, 0, 2, 'fg'));
    for (const i of [1, 3, 4, 5]) h += K.f(1 - 2 * llave[i], K.t(TX(i % 3), TY(Math.floor(i / 3)) + 6, '?', 'b tm'));
    h += T.cifras();
    const dice = v.p > 0.5 ? ['niño, entre los de gafas: 6/15', 'to'] : v.k5 > 0.5 ? ['11 + 14 = 25', 'tg'] : v.k4 > 0.5 ? ['20 − 6 = 14', 'tg'] : v.k3 > 0.5 ? ['20 − 9 = 11', 'tg'] : v.k1 > 0.5 ? ['15 − 9 = 6', 'tg'] : ['faltan datos: usa los totales', 'tm'];
    return K.f(v.n, h + K.t(170, 190, dice[0], `b ${dice[1]}`));
  };

  xpAmplia('icf-ma-azar-1', {
    conecta: 'icf-ma-proporcion-3',
    desde: [
      ['Desde cero: contar parejas en una tabla',
        xpMira('dibujo', 'Contar combinaciones es contar **casillas**: cada fila es una opción de una cosa y cada columna, una opción de la otra.', { dib: combos, v: { g: 0, i: 0, h: 0, n: 0, x: 0 }, alto: 244 }, [
          ['En «Regla de tres directa e inversa» viste que un rectángulo de 4 por 6 tiene 24 cuadros.', { g: 1 }],
          ['Contar combinaciones es lo mismo. Tienes 3 camisas y 2 gorras.', { i: 1 }],
          ['Cada fila es una camisa y cada columna, una gorra.', { h: 1 }],
          ['Cada casilla es una pinta: camisa naranja con la gorra 1, por ejemplo.', { n: 1 }],
          ['Se cuentan las casillas: 3 filas por 2 columnas, 6 pintas.', { n: 6, h: 0 }, '$3 \\cdot 2 = 6$'],
          ['Contar una por una sirve con pocas; multiplicar sirve siempre.', { x: 1 }],
        ], 'Cada pareja posible es una casilla: filas por columnas.'),
        xpHaz('rejilla', 'Hay 4 jugos y 3 empanadas. Marca **todas** las combinaciones de un jugo con una empanada.', { f: 4, c: 3, filas: ['mora', 'lulo', 'mango', 'piña'], cols: ['carne', 'pollo', 'queso'], meta: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
          lee: c => `$${c.filter(x => x === 1).length} \\text{ de } 4 \\cdot 3$`, dice: c => `${c.filter(x => x === 1).length} combinaciones marcadas.` }, '$4 \\cdot 3 = 12$ combinaciones.')],
    ],
    despues: [
      ['Más difícil: al menos uno',
        xpMira('dibujo', 'Cuando piden «**al menos uno**», casi siempre es más fácil contar **todo** y quitar lo que **no** sirve.', { dib: clave7, v: { s: 0, e: 0, t: 0, x: 0, d: 0, a: 0 }, alto: 224 }, [
          ['Una clave tiene 3 dígitos del 0 al 9. ¿Cuántas tienen al menos un 7?', { s: 1 }],
          ['Contarlas directo es enredado: un 7, dos 7 o tres 7, en distintos puestos.', { e: 1 }],
          ['Mejor contar todas: 10 opciones en cada puesto, 1 000 claves.', { t: 1 }, '$10 \\cdot 10 \\cdot 10 = 1\\,000$'],
          ['Ahora las que no tienen ningún 7: quedan 9 opciones en cada puesto.', { x: 1 }, '$9 \\cdot 9 \\cdot 9 = 729$'],
          ['Las que tienen algún 7 son el resto.', { d: 1 }, '$1\\,000 - 729 = 271$'],
          ['Al menos uno: todas menos las que no tienen ninguno.', { a: 1 }],
        ], 'Al menos uno = todos los casos − los que no tienen ninguno.'),
        xpHaz('fichas', 'Una placa lleva 2 letras de entre A, B, C, D y E, que se pueden repetir. Pon cuántas hay en total y cuántas tienen **al menos una A**.', { slots: fila('total', 'con alguna A'), fichas: ['25', '9', '16', '10', '5'], meta: ['25', '9'], alto: 96, pista: 'Cuenta todas y quita las que no tienen ninguna A: sin A quedan 4 letras por puesto.' }, '$5 \\cdot 5 = 25$, sin A $4 \\cdot 4 = 16$, y $25 - 16 = 9$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un restaurante ofrece 3 sopas, 5 platos fuertes y 2 postres. Un almuerzo lleva sopa, plato y postre. ¿Cuántos almuerzos distintos hay?', { letras: ['A', 'B', 'C', 'D'], paras: [['3 + 5 + 2 = 10'], ['3 · 5 · 2 = 30'], ['3 · 5 = 15, porque el postre no cambia el almuerzo.'], ['5 · 2 = 10, porque la sopa siempre se sirve.']] }, [
        ['Un almuerzo lleva tres decisiones: una sopa, y un plato, y un postre.', {}],
        ['A suma: eso contaría escoger una sola cosa de todo el menú.', { luz: [0], nota: { 0: 'suma' } }],
        ['C y D dejan por fuera una decisión, y cada una cambia el almuerzo.', { luz: [2, 3], nota: { 2: 'falta una', 3: 'falta una' } }],
        ['Cada sopa va con cada plato, y cada pareja con cada postre: se multiplica.', {}],
        ['B: 3 por 5 por 2 son 30 almuerzos. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$3 \\cdot 5 \\cdot 2 = 30$'],
      ], 'Cuenta las decisiones: si son varias seguidas, multiplica todas.'),
      xpHaz('hoja', 'Para ir al colegio, Ana puede ir a pie por 3 caminos o en bus por 2 rutas. Subraya de cuántas maneras puede ir.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['6, porque 3 · 2 = 6.'], ['5, porque escoge una sola manera: a pie o en bus.'], ['3, porque a pie es lo más común.'], ['2, porque son dos medios de transporte.']], pista: 'Pregúntate si Ana toma una decisión o dos para hacer el viaje.' }, 'Una sola elección entre los dos grupos: $3 + 2 = 5$.')],
    cierre: 'Varias decisiones se multiplican, una sola elección suma, y al menos uno es todo menos ninguno.',
  });

  xpAmplia('icf-ma-azar-2', {
    conecta: 'icf-ma-azar-1',
    desde: [
      ['Desde cero: ordenar en fila',
        xpMira('dibujo', 'Ordenar cosas en fila es tomar **decisiones seguidas**, y en cada puesto queda **una opción menos**.', { dib: estante, v: { l: 0, s: 0, a: 0, b: 0, c: 0, g: 0 }, alto: 204 }, [
          ['En la lección anterior viste que una decisión y otra se multiplican.', { l: 1 }],
          ['Ordenar tres libros en un estante son tres decisiones seguidas.', { s: 1 }],
          ['Para el primer puesto hay 3 libros.', { a: 1 }],
          ['Para el segundo quedan 2, porque uno ya se usó.', { b: 1 }],
          ['Para el último queda 1. En total hay 6 órdenes.', { c: 1 }, '$3 \\cdot 2 \\cdot 1 = 6$'],
          ['A 3 · 2 · 1 se le llama 3 factorial, y se escribe 3!.', { g: 1 }, '$3! = 6$'],
        ], 'n cosas en fila: n · (n − 1) · … · 1, que se escribe n!.'),
        xpHaz('fichas', 'Cinco fotos van en una fila de 5 marcos. Pon las opciones del **primer** marco y el **total** de órdenes.', { slots: fila('primer marco', 'total'), fichas: ['5', '120', '25', '60', '15'], meta: ['5', '120'], alto: 96, pista: 'En cada marco queda una foto menos. Multiplica hasta llegar a 1.' }, '$5! = 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$.')],
    ],
    despues: [
      ['Más difícil: filas con condiciones',
        xpMira('dibujo', 'Si alguien tiene un puesto **obligado**, se fija primero. Si dos deben ir **juntos**, se amarran como un bloque.', { dib: amarrados, v: { n: 0, sw: 0, l: 0, j: 0, k: 0, t: 0 }, alto: 214 }, [
          ['Cinco amigos se toman una foto en fila. ¿Y si Ana debe ir primera?', { n: 1 }],
          ['Su puesto ya está decidido: los otros 4 se ordenan libres.', { sw: 1, l: 1 }, '$4! = 24$'],
          ['Ahora Ana y Beto deben quedar juntos. Se amarran como un solo bloque.', { l: 0, j: 1 }],
          ['Quedan 4 piezas, el bloque y 3 amigos, que se ordenan de 24 maneras.', { k: 1 }],
          ['Dentro del bloque puede ir Ana y Beto, o Beto y Ana: 2 maneras.', { sw: 0 }],
          ['En total, 24 por 2: 48 fotos con los dos juntos.', { t: 1 }, '$24 \\cdot 2 = 48$'],
        ], 'Fija lo obligado, amarra lo que va junto y cuenta lo demás.'),
        xpHaz('fichas', 'Cuatro libros van en un estante. Pon cuántos órdenes hay si el de arte va **al final**, y cuántos si en cambio dos libros deben ir **juntos**.', { slots: fila('arte al final', 'dos juntos'), fichas: ['6', '12', '24', '4', '8'], meta: ['6', '12'], alto: 96, pista: 'Con el de arte fijo se ordenan 3. Con el bloque hay 3 piezas, y el bloque se voltea.' }, '$3! = 6$ y $3! \\cdot 2 = 12$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'De 8 estudiantes se escogen 2 para representar al curso, con los mismos deberes. Camilo dice que hay 56 maneras. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque hay 8 para el primero y 7 para el segundo.'], ['No, porque cada pareja se contó dos veces: son 28.'], ['No, porque son 8 + 7 = 15.'], ['Sí, porque 8 · 7 = 56 siempre da las parejas.']] }, [
        ['Pregunta primero si importa el orden. Los dos tienen los mismos deberes.', {}],
        ['No importa: Ana y Beto es la misma pareja que Beto y Ana.', {}],
        ['A da una razón cierta, 8 por 7, pero concluye mal: contó con orden.', { luz: [0], nota: { 0: 'contó con orden' } }],
        ['D generaliza: 8 · 7 cuenta parejas con orden, no grupos.', { luz: [3], nota: { 3: 'siempre' } }],
        ['C suma, y con dos decisiones seguidas nunca se suma.', { luz: [2], nota: { 2: 'suma' } }],
        ['B divide entre los 2 órdenes de cada pareja. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$56 \\div 2 = 28$'],
      ], 'Decide si importa el orden antes de leer las razones de cada opción.'),
      xpHaz('hoja', 'De 6 canciones, una emisora escoge 3 para un concurso, sin orden. Rita dice que hay 120 maneras. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Sí, porque 6 · 5 · 4 = 120.'], ['No: son 120 entre 2, o sea 60.'], ['No: cada grupo de 3 se contó 6 veces, así que son 20.'], ['Sí, porque el orden de las canciones siempre importa.']], pista: 'Si el orden no importa, ¿de cuántas maneras se puede ordenar un mismo grupo de 3?' }, 'Un grupo de 3 se ordena de $3! = 6$ maneras: $120 \\div 6 = 20$.')],
    cierre: 'En fila, n factorial; con condiciones, fija y amarra; sin orden, divide entre los órdenes del grupo.',
  });

  xpAmplia('icf-ma-azar-3', {
    conecta: 'icf-ma-azar-2',
    desde: [
      ['Desde cero: qué es la probabilidad',
        xpMira('dibujo', 'La **probabilidad** mide qué tan fácil es que algo pase cuando no sabes qué va a salir. Se calcula **contando**.', { dib: bolsa, v: { n: 10, k: 0, t: '' }, alto: 170 }, [
          ['En la lección de permutaciones aprendiste a contar todos los casos posibles.', {}],
          ['Algo es aleatorio cuando no sabes qué va a salir, como sacar una bola sin mirar.', {}],
          ['Los casos posibles son todo lo que puede salir: aquí, 10 bolas.', { t: '10 posibles' }],
          ['Los favorables son los que te sirven. Si quieres roja, hay 3 rojas.', { k: 3, t: '3 favorables' }],
          ['La probabilidad es favorables entre posibles: 3 de 10.', { t: '3 de 10' }, '$\\tfrac{3}{10} = 0.3 = 30\\,\\%$'],
          ['Fracción, decimal o porcentaje: es el mismo número dicho de tres formas.', {}],
        ], 'Probabilidad = casos favorables ÷ casos posibles.'),
        xpHaz('fichas', 'Se lanza un dado normal. Pon los casos posibles, los favorables a «sale un número mayor que 4» y la probabilidad.', { slots: fila('posibles', 'favorables', 'probabilidad'), fichas: ['6', '2', '1/3', '4', '1/2'], meta: ['6', '2', '1/3'], alto: 96, pista: 'Mayores que 4 son los que pasan del 4: el 4 no cuenta.' }, 'Sirven el 5 y el 6: $\\tfrac26 = \\tfrac13$.')],
    ],
    despues: [
      ['Más difícil: casos igual de probables',
        xpMira('dibujo', 'Para dividir favorables entre posibles, los casos tienen que ser **igual de probables**. Si no, la cuenta engaña.', { dib: monedas, v: { c: 0, t: 0, d: 0, f: 0, m: 0, r: 0 }, alto: 216 }, [
          ['Se lanzan dos monedas. ¿Qué tan probable es que salga una cara y un sello?', { c: 1 }],
          ['Tentación: hay tres resultados, dos caras, mixto y dos sellos. Entonces 1/3. Trampa.', { t: 1 }],
          ['Piensa las monedas como distintas: la primera y la segunda.', { t: 0, d: 1 }],
          ['Salen cuatro casos, todos igual de fáciles.', { f: 1 }],
          ['El mixto sale de dos maneras: cara y sello, o sello y cara.', { m: 1 }],
          ['Entonces es 2 de 4, la mitad, no un tercio.', { r: 1 }, '$\\tfrac24 = \\tfrac12$'],
        ], 'Los casos deben ser igual de probables: separa la primera de la segunda.'),
        xpHaz('fichas', 'Se lanzan tres monedas. Pon cuántos casos hay en total y la probabilidad de que salgan **exactamente dos caras**.', { slots: fila('casos', 'dos caras'), fichas: ['8', '3/8', '6', '1/3', '3/6'], meta: ['8', '3/8'], alto: 96, pista: 'Cada moneda tiene 2 caras. El sello puede quedar en la primera, la segunda o la tercera.' }, '$2 \\cdot 2 \\cdot 2 = 8$ casos, y 3 tienen dos caras.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una ruleta tiene 8 casillas iguales: 3 azules, 4 rojas y 1 verde. ¿Cuál afirmación es **correcta**?', { letras: ['A', 'B', 'C', 'D'], paras: [['Rojo es más probable que azul: 4 de 8 frente a 3 de 8.'], ['La probabilidad de verde es 1/3, porque hay tres colores.'], ['La de azul es 3/5, porque hay 3 azules y 5 que no.'], ['Si salió rojo tres veces, ahora es más probable azul.']] }, [
        ['Primero los casos posibles: 8 casillas iguales. Ese es el total.', {}],
        ['B cuenta colores, no casillas, y los colores no son igual de probables.', { luz: [1], nota: { 1: 'cuenta colores' } }],
        ['C divide entre las que no sirven. Siempre se divide entre el total.', { luz: [2], nota: { 2: 'mal total' } }],
        ['D cree que la ruleta recuerda. Cada giro empieza igual que el primero.', { luz: [3], nota: { 3: 'sin memoria' } }],
        ['A compara 4 de 8 con 3 de 8, sobre el mismo total. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Divide siempre entre el total de casos igual de probables.'),
      xpHaz('hoja', 'Una caja tiene 5 lápices negros, 3 rojos y 2 azules. Se saca uno sin mirar. Subraya la afirmación **correcta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['La de rojo es 3/7, porque hay 3 rojos y 7 que no.'], ['La de azul es 1/3, porque hay tres colores.'], ['La de negro es 1/2, porque son 5 de 10.'], ['Si salen dos negros y se devuelven, el siguiente será rojo seguro.']], pista: 'Cuenta todos los lápices de la caja: ese es el total de casos posibles.' }, 'Hay 10 lápices y 5 son negros: $\\tfrac{5}{10} = \\tfrac12$.')],
    cierre: 'Favorables entre posibles, con casos igual de probables; y el azar no tiene memoria.',
  });

  const T4 = ['12', '8', '20', '18', '22', '40', '30', '30', '60'];
  xpAmplia('icf-ma-azar-4', {
    conecta: 'icf-ma-azar-3',
    desde: [
      ['Desde cero: una tabla con totales',
        xpMira('dibujo', 'Las preguntas de este tema casi siempre traen una **tabla de doble entrada con totales**. Antes de calcular, hay que saber leerla.', { dib: jornadas, v: { t: 0, n: 0, a: 0, s: 0, c: 0, u: 0 }, alto: 200 }, [
          ['En la lección anterior viste que la probabilidad es favorables entre posibles.', { t: 1 }],
          ['Esta tabla cuenta 60 estudiantes según su jornada y si usan bus.', { n: 1 }],
          ['Cada casilla de adentro cruza dos cosas: 12 son de la mañana y usan bus.', { a: 1 }],
          ['La última columna suma cada fila: 20 usan bus en total.', { a: 0, s: 1 }, '$12 + 8 = 20$'],
          ['La última fila suma cada columna: 30 son de la mañana.', { s: 0, c: 1 }, '$12 + 18 = 30$'],
          ['Y la esquina es el total de todos: 60 estudiantes.', { c: 0, u: 1 }],
        ], 'Adentro, los cruces; en los bordes, los totales; en la esquina, todos.'),
        xpHaz('rejilla', 'Toca la casilla que dice cuántos estudiantes de la **tarde** **no** usan bus.', { f: 3, c: 3, filas: ['usa bus', 'no usa', 'total'], cols: ['mañana', 'tarde', 'total'], izq: 70, celda: i => T4[i], unoAUno: true, meta: [4] }, 'Fila «no usa», columna «tarde»: son 22.')],
    ],
    despues: [
      ['Más difícil: completar la tabla',
        xpMira('dibujo', 'A veces la tabla llega **incompleta**. Con los totales se llenan los huecos restando, y después se calcula.', { dib: huecos, v: { n: 0, k1: 0, k3: 0, k4: 0, k5: 0, p: 0, hx: 1, hy: 0, hh: 0 }, alto: 200 }, [
          ['A veces la tabla llega incompleta. Los totales ayudan a llenarla.', { n: 1 }],
          ['Con gafas hay 15 y 9 son niñas: los niños con gafas son 6.', { k1: 1, hh: 1 }, '$15 - 9 = 6$'],
          ['Las niñas son 20 y 9 tienen gafas: 11 niñas sin gafas.', { k3: 1, hx: 0, hy: 1 }, '$20 - 9 = 11$'],
          ['Los niños son 20 y 6 tienen gafas: 14 niños sin gafas.', { k4: 1, hx: 1 }, '$20 - 6 = 14$'],
          ['Sin gafas en total hay 11 más 14: 25. Y cuadra, porque 15 + 25 = 40.', { k5: 1, hx: 2 }],
          ['Entre los de gafas, la probabilidad de niño es 6 de 15.', { p: 1, hh: 0 }, '$\\tfrac{6}{15} = \\tfrac25$'],
        ], 'Llena los huecos restando de los totales y revisa que todo cuadre.'),
        xpHaz('fichas', 'De 50 clientes, 30 pagan con tarjeta. Compraron ropa 25, y 18 de ellos con tarjeta. Pon los de ropa en efectivo y la de tarjeta **entre** los de ropa.', { slots: fila('ropa, efectivo', 'tarjeta | ropa'), fichas: ['7', '18/25', '18/30', '12', '25/50'], meta: ['7', '18/25'], alto: 96, pista: 'Los de ropa son 25: ese es el total de la segunda pregunta.' }, '$25 - 18 = 7$ y $\\tfrac{18}{25}$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se encuestó a 80 personas: 30 viven en el campo, y de ellas 12 tienen moto. Si se escoge al azar una persona **del campo**, ¿qué probabilidad hay de que tenga moto?', { letras: ['A', 'B', 'C', 'D'], paras: [['12/80'], ['12/30'], ['30/80'], ['12/50, porque 50 no viven en el campo.']] }, [
        ['La frase clave es «una persona del campo»: el total ya no son las 80.', {}],
        ['A divide entre todos: sería la de campo y moto entre los 80.', { luz: [0], nota: { 0: 'total de todos' } }],
        ['C es la probabilidad de vivir en el campo: responde otra pregunta.', { luz: [2], nota: { 2: 'otra pregunta' } }],
        ['D divide entre los que no son del campo: el grupo equivocado.', { luz: [3], nota: { 3: 'otro grupo' } }],
        ['B toma las 12 con moto entre las 30 del campo. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$\\tfrac{12}{30} = \\tfrac25$'],
      ], 'Busca la frase que dice entre quiénes se escoge: ese es el total.'),
      xpHaz('hoja', 'En una caja hay 4 jugos de mora y 2 de lulo. Se sacan dos **sin devolver**. Subraya la probabilidad de que los dos sean de mora.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['4/6 · 4/6 = 4/9'], ['4/6 · 3/5 = 2/5'], ['4/6 + 3/5'], ['2/6 · 1/5']], pista: 'Después de sacar el primero, ¿cuántos jugos quedan en la caja y cuántos son de mora?' }, 'Quedan 5 jugos y 3 de mora: $\\tfrac46 \\cdot \\tfrac35 = \\tfrac25$.')],
    cierre: 'Lee entre quiénes se escoge, llena la tabla con los totales y, sin devolver, cambia el total.',
  });
}
;
//#archivo js/explora-icf-ma-4.js
// Preicfes · Matemáticas, mundo 4 «Áreas y Volúmenes» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Rectángulo de b × h en cuadros de 20, con su triángulo (f) y la punta en x.
  const rect = (v, K) => { const u = 18, x0 = 60, y0 = 160, b = v.b * u, h = v.h * u; let s = K.r(x0, y0 - h, b, h, 'fn', 2);
    for (let i = 1; i < v.b - 0.01; i++) s += K.l(x0 + i * u, y0 - h, x0 + i * u, y0, 'ls'); for (let j = 1; j < v.h - 0.01; j++) s += K.l(x0, y0 - j * u, x0 + b, y0 - j * u, 'ls');
    return s + K.f(v.f, K.p([[x0, y0], [x0 + b, y0], [x0 + v.x * u, y0 - h]], 'fa')) + K.t(x0 + b / 2, 182, Math.round(v.b), 's tm') + K.t(x0 - 14, y0 - h / 2, Math.round(v.h), 's tm') + K.t(190, 16, v.t || '', 'ta'); };
  // Trapecio de bases B y b y el rectángulo del promedio (f).
  const trap = (v, K) => { const u = 16, c = 170, B = v.B * u / 2, b = v.k * u / 2, m = (v.B + v.k) * u / 4; return K.p([[c - B, 150], [c + B, 150], [c + b, 70], [c - b, 70]], 'fa') + K.f(v.f, K.r(c - m, 70, 2 * m, 80, 'fg', 0)) + K.t(c, 168, Math.round(v.B), 's tm') + K.t(c, 60, Math.round(v.k), 's tm') + K.t(c, 24, v.t || '', 'ta'); };
  // Círculo de radio r (u = 12) con sector a grados.
  const circ = (v, K) => K.c(170, 92, v.r * 12, 'fn') + K.sec(170, 92, v.r * 12, 0, v.a, 'fa') + K.c(170, 92, v.q * 12, 'fF') + K.l(170, 92, 170 + v.r * 12, 92, 'lg') + K.t(170 + v.r * 6, 84, `r = ${Math.round(v.r)}`, 's') + K.t(170, 186, v.t || '', 'ta');
  // Figura compuesta: casa.
  const casa = (v, K) => K.r(110, 90, 120, 70, 'fa', 0) + K.p([[110, 90], [230, 90], [170, 90 - v.t0]], 'fg') + K.f(v.f, K.r(110, 30, 120, 130, '', 0) + K.p([[110, 30], [170, 30], [110, 90]], 'fF') + K.p([[230, 30], [170, 30], [230, 90]], 'fF')) + K.t(170, 182, v.t || '', 'ta');
  const pila = (v, K) => K.caja([170, 170], 20, 4, 3, v.c, 'fa') + K.t(60, 40, v.t || '', 'ta', 'start');
  // Cilindro y cono de igual base; n: tercios llenos.
  const cono = (v, K) => K.p([[60, 40], [140, 40], [100, 160]], 'fg') + K.r(200, 40, 80, 120, 'fn', 4) + K.r(200, 160 - v.n * 40, 80, v.n * 40, 'fa', 2) + K.t(100, 180, 'cono', 's tm') + K.t(240, 180, 'cilindro', 's tm') + K.t(170, 20, v.t || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Un cubo de 2 m: sus seis caras desarmadas suman la piel y por dentro caben ocho metros cúbicos de mil litros.
  const piel = (v, K) => {
    const u = 24, I = (x, y, z) => K.iso([80, 108], u, x, y, z);
    let h = K.caja([80, 108], u, 2, 2, 2, 'fa') + K.f(v.f * (1 - v.v), K.p([I(0, 0, 0), I(2, 0, 0), I(2, 0, 2), I(0, 0, 2)], 'fG')) + K.t(80, 128, 'lado: 2 m', 's tm');
    h += K.f(v.f * (1 - 5 * v.n), K.t(244, 64, 'una cara', 's tm') + K.t(244, 94, '2 · 2 = 4', 'b tg'));
    const caras = [[190, 52], [222, 52], [254, 52], [286, 52], [222, 20], [222, 84]];
    caras.forEach(([x, y], i) => { h += K.f(clip(v.n * 6 - i), K.r(x, y, 30, 30, 'fg', 3) + K.t(x + 15, y + 20, '4', 's')); });
    h += K.f(clip(v.n * 6 - 5), K.t(254, 140, 'piel: 6 · 4 = 24 m²', 'tg'));
    h += K.f(v.v, K.t(80, 148, 'dentro: 8 m³', 'ta'));
    let l = '';
    for (let i = 0; i < 8; i++) l += K.f(clip(v.l * 8 - i), K.r(46 + 32 * i, 158, 24, 22, 'fa', 3) + K.t(58 + 32 * i, 193, '1 m³', 's tm'));
    h += l + K.f(v.l, K.t(170, 214, '8 · 1 000 = 8 000 litros', 'b ta'));
    return h + K.f(v.c, K.t(170, 234, '1 litro = 1 000 cm³', 's tm'));
  };

  xpLec('icf-ma-medida-1', [
    ['Borde y superficie',
      xpMira('dibujo', 'Empecemos por la idea: **rodear** no es lo mismo que **cubrir**.', { dib: rect, v: { b: 8, h: 5, f: 0, x: 4, t: '' }, alto: 196 }, [
        ['Cubrir: ocho cuadros por fila, cinco filas.', { t: 'área: 40' }, '$8 \\cdot 5 = 40$'],
        ['Rodear: se suman los cuatro lados.', { t: 'perímetro: 26' }, '$2 \\cdot (8 + 5) = 26$'],
        ['Con el mismo borde, otro rectángulo: 10 por 3.', { b: 10, h: 3, t: 'perímetro: 26' }],
        ['Y su área es otra, aunque el borde no cambió.', { t: 'área: 30' }, '$10 \\cdot 3 = 30$'],
        ['El borde no decide la superficie.', {}],
      ], 'Perímetro: se rodea, en metros. Área: se cubre, en metros cuadrados.'),
      xpHaz('fichas', 'Una cancha mide 12 m por 7 m. Pon su borde y su superficie.', { slots: fila('borde (m)', 'superficie (m²)'), fichas: ['38', '84', '19', '48', '24'], meta: ['38', '84'], alto: 96, pista: 'El borde suma los cuatro lados; la superficie multiplica.' }, '$2 \\cdot 19 = 38$ y $12 \\cdot 7 = 84$.')],
    ['Medio rectángulo',
      xpMira('dibujo', 'Segunda idea: el triángulo es **la mitad** de su rectángulo.', { dib: rect, v: { b: 8, h: 6, f: 0, x: 3, t: '' }, alto: 196 }, [
        ['El rectángulo tiene 48 cuadros.', { t: '48' }],
        ['El triángulo ocupa la mitad: 24.', { f: 1, t: '24' }, '$\\tfrac{8 \\cdot 6}{2} = 24$'],
        ['Si la punta se corre a un lado, sigue valiendo 24.', { x: 7 }],
        ['Solo importan la base y la altura.', { x: 1 }],
        ['La altura va derecha, nunca por el lado inclinado.', {}],
      ], 'Triángulo: base por altura entre 2.'),
      xpHaz('dibujo', 'La base mide 10. Mueve la altura hasta que el triángulo tenga área **25**.', { dib: (v, K) => rect({ b: 10, h: v.h, f: 1, x: 4 }, K), v: { h: 2 }, metas: { h: 5 }, alto: 250, manijas: [{ k: 'h', min: 1, max: 7, paso: 1, et: 'altura' }], lee: v => `$10 \\cdot ${v.h} \\div 2 = ${5 * v.h}$`, dice: () => 'Es la mitad del rectángulo.' }, '$10 \\cdot 5 \\div 2 = 25$.')],
    ['El promedio de las bases',
      xpMira('dibujo', 'Tercera idea: un trapecio vale lo mismo que un rectángulo con el **promedio** de sus bases.', { dib: trap, v: { B: 14, k: 6, f: 0, t: '' }, alto: 180 }, [
        ['Una base mide 14 y la otra, 6.', {}],
        ['A mitad de camino está el 10.', { t: 'promedio: 10' }, '$(14 + 6) \\div 2 = 10$'],
        ['Las puntas que sobran llenan los huecos.', { f: 1 }],
        ['Con altura 5, el área es 50.', { t: 'área: 50' }, '$10 \\cdot 5 = 50$'],
        ['Y un rombo: la mitad del rectángulo de sus diagonales.', {}],
      ], 'Trapecio: promedio de bases por altura. Rombo: diagonales entre 2.'),
      xpHaz('fichas', 'Un trapecio tiene bases 11 y 5 y altura 4. Pon el promedio de las bases y el área.', { slots: fila('promedio', 'área'), fichas: ['8', '32', '16', '64', '220'], meta: ['8', '32'], alto: 96, pista: 'Suma las bases, parte en dos y multiplica por la altura.' }, '$(11 + 5) \\div 2 = 8$ y $8 \\cdot 4 = 32$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A un cuadrado de lado 3 se le triplican los lados. Pon por cuánto se multiplican su borde y su área.', { slots: fila('borde', 'área'), fichas: ['3', '9', '6', '27', '12'], meta: ['3', '9'], alto: 96, pista: 'Calcula el borde y el área antes y después.' }, 'Borde: 12 a 36, por 3. Área: 9 a 81, por 9.')],
  ], 'Rodear suma lados; cubrir cuenta cuadros; y si los lados crecen, el área crece más.');

  xpLec('icf-ma-medida-2', [
    ['El círculo',
      xpMira('dibujo', 'Empecemos por la idea: el borde mide $2\\pi r$ y la superficie, $\\pi r^2$.', { dib: circ, v: { r: 3, a: 0, q: 0, t: '' }, alto: 200 }, [
        ['Radio 3: el borde mide seis veces π.', { t: 'borde: 6π' }, '$2 \\cdot 3 = 6$'],
        ['La superficie mide nueve veces π.', { a: 360, t: 'área: 9π' }, '$3 \\cdot 3 = 9$'],
        ['Con radio 6, el borde se duplica.', { r: 6, t: 'borde: 12π' }, '$2 \\cdot 6 = 12$'],
        ['Pero la superficie se hace cuatro veces mayor.', { t: 'área: 36π' }, '$6 \\cdot 6 = 36$'],
        ['Una rueda que da una vuelta avanza su borde.', { t: '1 vuelta = 12π' }],
      ], 'Borde 2πr, superficie πr². Una vuelta avanza el borde.'),
      xpHaz('fichas', 'Un disco tiene **diámetro** 10. Pon su borde y su superficie, contados en π.', { slots: fila('borde', 'superficie'), fichas: ['10', '25', '20', '100', '5'], meta: ['10', '25'], alto: 96, pista: 'El radio es la mitad del diámetro.' }, 'Radio 5: borde $10\\pi$ y superficie $25\\pi$.')],
    ['Partes y anillos',
      xpMira('dibujo', 'Segunda idea: un sector es **una fracción**; un anillo, **una resta**.', { dib: circ, v: { r: 6, a: 90, q: 0, t: '' }, alto: 200 }, [
        ['Noventa grados son un cuarto de la vuelta.', { t: '90 de 360 = un cuarto' }, '$90 \\div 360 = \\tfrac14$'],
        ['Un cuarto de 36π son 9π.', { t: '9π' }, '$36 \\div 4 = 9$'],
        ['Con 180 grados es la mitad: 18π.', { a: 180, t: '18π' }],
        ['Ahora un anillo: se quita un círculo de radio 3.', { a: 360, q: 3, t: '36π − 9π' }, '$36 - 9 = 27$'],
        ['Se restan las superficies, nunca los radios.', { t: '27π' }],
      ], 'Sector: fracción del círculo. Anillo: afuera menos adentro.'),
      xpHaz('dibujo', 'El círculo mide $36\\pi$. Abre el sector hasta que mida **15π**.', { dib: (v, K) => circ({ r: 6, a: v.a, q: 0 }, K), v: { a: 60 }, metas: { a: 150 }, alto: 260, manijas: [{ k: 'a', min: 30, max: 330, paso: 30, et: 'grados' }], lee: v => `$36 \\cdot ${v.a} \\div 360 = ${v.a / 10}$`, dice: () => '¿Qué fracción del círculo es?' }, '15 de 36 son cinco de cada doce partes: 150°.')],
    ['Sumar piezas o quitar sobras',
      xpMira('dibujo', 'Tercera idea: una figura rara se **corta** en piezas o se **completa**.', { dib: casa, v: { t0: 60, f: 0, t: '' }, alto: 200 }, [
        ['La pared mide 12 por 7: son 84.', { t: 'pared: 84' }, '$12 \\cdot 7 = 84$'],
        ['El techo es un triángulo de base 12 y altura 6.', { t: 'techo: 36' }, '$\\tfrac{12 \\cdot 6}{2} = 36$'],
        ['Sumando las dos piezas: 120.', { t: '84 + 36 = 120' }],
        ['También: la caja completa mide 12 por 13.', { f: 1, t: 'caja: 156' }, '$12 \\cdot 13 = 156$'],
        ['Y sobran dos esquinas de 18: quedan 120.', { t: '156 − 36 = 120' }],
      ], 'Suma las piezas o quita lo que sobra: da igual.'),
      xpHaz('fichas', 'A una placa de 9 por 6 se le quita un cuadrado de lado 3 en una esquina. Pon lo que se quita y lo que queda.', { slots: fila('se quita', 'queda'), fichas: ['9', '45', '12', '42', '54'], meta: ['9', '45'], alto: 96, pista: 'El cuadrado mide lado por lado.' }, '$3 \\cdot 3 = 9$ y $54 - 9 = 45$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un jardín redondo de radio 4 m lleva alrededor un camino de 1 m de ancho. Pon, en π, el área del jardín y la del camino.', { slots: fila('jardín', 'camino'), fichas: ['16', '9', '25', '1', '8'], meta: ['16', '9'], alto: 96, pista: 'El borde de afuera del camino tiene radio 5.' }, '$16\\pi$ y $25\\pi - 16\\pi = 9\\pi$.')],
  ], 'Borde, superficie, fracción de la vuelta y afuera menos adentro.');

  xpLec('icf-ma-medida-3', [
    ['Por capas',
      xpMira('dibujo', 'Empecemos por la idea: el volumen es **una capa repetida**.', { dib: pila, v: { c: 1, t: '' }, alto: 190 }, [
        ['Una capa de 4 por 3 tiene doce cubos.', { t: '12' }, '$4 \\cdot 3 = 12$'],
        ['Con tres capas ya hay treinta y seis.', { c: 3, t: '36' }, '$12 \\cdot 3 = 36$'],
        ['Con cinco capas hay sesenta cubos.', { c: 5, t: '60' }, '$12 \\cdot 5 = 60$'],
        ['Con un cilindro es igual: base redonda por altura.', {}, '$\\pi r^2 \\cdot h$'],
        ['Radio 2 y altura 5: veinte veces π.', {}, '$4 \\cdot 5 = 20$'],
      ], 'Prisma o cilindro: área de la base por altura.'),
      xpHaz('dibujo', 'Cada capa es de 4 por 3. Apila hasta tener **48** cubos.', { dib: pila, v: { c: 1 }, metas: { c: 4 }, alto: 250, manijas: [{ k: 'c', min: 1, max: 6, paso: 1, et: 'capas' }], lee: v => `$12 \\cdot ${v.c} = ${12 * v.c}$`, dice: () => 'Cada capa tiene doce.' }, '$48 \\div 12 = 4$.')],
    ['La tercera parte',
      xpMira('dibujo', 'Segunda idea: un cono llena **un tercio** del cilindro de igual base y altura.', { dib: cono, v: { n: 0, t: '' }, alto: 192 }, [
        ['Tienen la misma base y la misma altura.', {}],
        ['Se vacía un cono: un tercio del cilindro.', { n: 1, t: 'un tercio' }],
        ['Se vacía otro cono: ya van dos tercios.', { n: 2, t: 'dos tercios' }],
        ['Con el tercero el cilindro queda lleno.', { n: 3, t: 'lleno' }],
        ['Igual pasa con la pirámide y su prisma.', {}, '$\\tfrac13 \\cdot base \\cdot h$'],
        ['Y una esfera justa llena dos tercios de su cilindro.', { n: 2, t: 'esfera: dos tercios' }],
      ], 'Cono y pirámide: un tercio. Esfera: dos tercios de su cilindro.'),
      xpHaz('fichas', 'Un cilindro mide $30\\pi$. Pon, en π, el cono y la esfera justa de igual base y altura.', { slots: fila('cono', 'esfera'), fichas: ['10', '20', '15', '30', '60'], meta: ['10', '20'], alto: 96, pista: 'Un tercio y dos tercios.' }, '$30 \\div 3 = 10$ y el doble, 20.')],
    ['Piel y litros',
      xpMira('dibujo', 'Tercera idea: la **piel** suma caras y la **capacidad** se pasa a litros.', { dib: piel, v: { f: 0, n: 0, v: 0, l: 0, c: 0 }, alto: 244 }, [
        ['Un cubo de 2 metros: cada cara mide 4.', { f: 1 }, '$2 \\cdot 2 = 4$'],
        ['Tiene seis caras: su piel mide 24.', { n: 1 }, '$6 \\cdot 4 = 24$'],
        ['Su volumen es de ocho metros cúbicos.', { v: 1 }, '$2 \\cdot 2 \\cdot 2 = 8$'],
        ['Cada metro cúbico tiene mil litros.', { l: 1 }, '$8 \\cdot 1\\,000 = 8\\,000$'],
        ['Y un litro son mil centímetros cúbicos.', { c: 1 }],
      ], 'Piel: suma de caras. 1 m³ = 1 000 L; 1 L = 1 000 cm³.'),
      xpHaz('fichas', 'Una caja mide 3 por 2 de base y 4 de alto, en metros. Pon su piel y los litros que caben.', { slots: fila('piel (m²)', 'litros'), fichas: ['52', '24000', '26', '2400', '24'], meta: ['52', '24000'], alto: 96, pista: 'Las caras son 6, 12 y 8, cada una dos veces.' }, '$2 \\cdot 26 = 52$ y $24 \\cdot 1\\,000 = 24\\,000$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A una caja de 2 por 3 por 5 se le duplican las tres medidas. Pon el volumen de antes y por cuánto se multiplica.', { slots: fila('antes', 'se multiplica por'), fichas: ['30', '8', '2', '6', '4'], meta: ['30', '8'], alto: 96, pista: 'Se duplica tres veces: largo, ancho y alto.' }, '$2 \\cdot 3 \\cdot 5 = 30$ y $2 \\cdot 2 \\cdot 2 = 8$.')],
  ], 'Capas, tercios, caras y litros: con eso se mide cualquier recipiente.');
}
;
//#archivo js/explora-icf-ma-4-pasos.js
// Preicfes · Matemáticas, mundo 4 «Áreas y Volúmenes», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es medir
// (palito y cuadrito), radio, diámetro y π, y qué es el volumen, hasta las trampas que más salen (perímetro frente a área, m² a
// cm², radio frente a diámetro, m³ a litros) y el formato del examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Rectángulo de 5 por 3 en cuadros de 28: `lado` resalta el borde de abajo; k cuadros pintados.
  const malla = (v, K) => {
    const u = 28, x0 = 100, y0 = 140; let h = '';
    for (let i = 0; i < 15; i++) h += K.r(x0 + (i % 5) * u, y0 - (Math.floor(i / 5) + 1) * u, u, u, i < Math.round(v.k) ? 'fa' : 'fc', 0);
    if (v.lado) { h += K.l(x0, y0, x0 + 5 * u, y0, 'lg gr'); for (let i = 0; i <= 5; i++) h += K.l(x0 + i * u, y0 - 5, x0 + i * u, y0 + 5, 'lg'); }
    if (v.uno) h += K.r(x0, y0 - u, u, u, 'fA', 0);
    return h + K.t(x0 + 2.5 * u, y0 + 22, '5 m', 's tm') + K.t(x0 - 10, y0 - 1.5 * u + 4, '3 m', 's tm', 'end') + K.t(170, 22, v.t || '', 'ta');
  };
  // Un metro cuadrado partido en 10 × 10; las primeras f filas pintadas.
  const metro = (v, K) => {
    let h = '';
    for (let i = 0; i < 100; i++) h += K.r(110 + (i % 10) * 12, 24 + Math.floor(i / 10) * 12, 12, 12, Math.floor(i / 10) < Math.round(v.f) ? 'fa' : 'fc', 0);
    return h + K.t(170, 162, '100 cm', 's tm') + K.t(102, 88, '100 cm', 's tm', 'end') + K.t(240, 80, v.t || '', 'ta', 'start');
  };
  // Círculo de radio 3 (u = 12): radio, diámetro y el borde estirado, medido en diámetros.
  const circulo = (v, K) => {
    const c = [170, 66], r = 36; let h = K.c(c[0], c[1], r, 'fc') + K.c(c[0], c[1], 3, 'fk');
    if (v.r) h += K.l(c[0], c[1], c[0] + r, c[1], 'lg gr') + K.t(c[0] + r / 2, c[1] - 6, v.rr || 'r = 3', 's tg');
    if (v.d) h += K.l(c[0] - r, c[1] + 0.1, c[0] + r, c[1] + 0.1, 'lf gr') + K.t(c[0], c[1] + 18, v.dd || 'd = 6', 's tf');
    if (v.e) {
      const L = Math.PI * 2 * r, x0 = 170 - L / 2;
      h += K.l(x0, 140, x0 + L, 140, 'la gr');
      for (let k = 0; k <= 3; k++) h += K.l(x0 + k * 2 * r, 134, x0 + k * 2 * r, 146, 'lf') + (k < 3 ? K.t(x0 + (k + 0.5) * 2 * r, 160, 'd', 's tf') : '');
      h += K.t(x0 + L + 5, 145, '+0.14', 's tm', 'start');
    }
    return h + K.t(170, 186, v.t || '', 'ta');
  };
  // Caja de a × b × c cubitos.
  const caja = (v, K) => K.caja([150, 150], 22, v.a, v.b, v.c, 'fa') + K.t(270, 40, v.t || '', 'ta', 'middle');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Un metro cúbico: cien centímetros en cada dirección, así que el cambio de unidad va al cubo.
  const alcubo = (v, K) => {
    let h = K.f(v.q, K.caja([90, 128], 40, 1, 1, 1, 'fa', false) + K.t(90, 38, '1 m³', 'b ta'));
    h += K.f(v.a, K.t(46, 142, '100 cm', 's tg') + K.t(136, 142, '100 cm', 's tg') + K.t(132, 90, '100 cm', 's tg', 'start') + K.t(252, 46, '100 · 100 · 100', 'b tg'));
    h += K.f(v.b, K.t(252, 80, '1 000 000 cm³', 'b ta')) + K.f(v.l, K.t(252, 116, '= 1 000 litros', 'b to'));
    let r = K.l(24, 196, 84, 196, 'la gr') + K.t(54, 230, 'largo: 100', 's') + K.r(140, 164, 44, 44, 'fa', 3) + K.t(162, 230, 'área: 100²', 's') +
      K.caja([268, 210], 26, 1, 1, 1, 'fa', false) + K.t(268, 230, 'volumen: 100³', 's');
    return h + K.f(v.r, r);
  };

  // ---------------------------------------------- figuras de «Así lo pregunta el examen» (escena hoja: dib(K, n), 340 de ancho)
  // Rectángulo de w por h metros a escala u, con sus medidas. n: 1 cubre (área), 2 resalta dos lados, 3 rodea los cuatro.
  const lote = (w, h, u, cuenta) => (K, n) => {
    const W = w * u, H = h * u, x = 170 - W / 2, y = 22;
    let s = K.r(x, y, W, H, n === 1 ? 'fa' : 'fc', 0) + K.pl([[x, y], [x + W, y], [x + W, y + H], [x, y + H], [x, y]], 'lm');
    if (n === 2) s += K.pl([[x, y + H], [x + W, y + H], [x + W, y]], 'lf gr');
    if (n === 3) s += K.pl([[x, y], [x + W, y], [x + W, y + H], [x, y + H], [x, y]], 'lg gr');
    if (n && cuenta) s += K.t(170, y + H / 2 + 5, cuenta[n - 1], 's ta');
    return s + K.t(170, y + H + 18, `${w} m`, 's tg') + K.t(x - 8, y + H / 2 + 4, `${h} m`, 's tg', 'end');
  };
  // Cuadrado de lado `lado` con un círculo de diámetro d en el centro. n: 1 radio y diámetro, 2 lo que sobra.
  const placa = (lado, d, u, unidad, cl = ['fc', 'fn']) => (K, n) => {
    const S = lado * u, x = 170 - S / 2, y = 10, R = d * u / 2, cy = y + S / 2;
    let s = K.r(x, y, S, S, n === 2 ? 'fa' : cl[0], 0) + K.c(170, cy, R, n === 2 ? 'fc' : cl[1]) + K.c(170, cy, R, 'fn lm') + K.pl([[x, y], [x + S, y], [x + S, y + S], [x, y + S], [x, y]], 'lm');
    if (n === 1) s += K.l(170 - R, cy, 170 + R, cy, 'lf gr') + K.l(170, cy, 170, cy - R, 'lg gr') + K.t(174, cy - R / 2 + 4, `r = ${d / 2}`, 's tg', 'start') + K.t(170, cy + 18, `d = ${d}`, 's tf');
    else if (n === 2) s += K.t(x - 8, y + 16, 'sobra', 's ta', 'end');
    else s += K.l(170 - R, cy, 170 + R, cy, 'lm d') + K.t(170, R < 30 ? cy - R - 6 : cy - 6, `${d} ${unidad}`, 's tg');
    return s + K.t(170, y + S + 18, `${lado} ${unidad}`, 's tg');
  };
  // Tanque cilíndrico de radio 1 m y alto 2 m. n: 1 el 2 es la altura, 2 un cono adentro, 3 la base por la altura.
  const tanque = (K, n) => {
    const cx = 170, yb = 132, rx = 44, ry = 12, H = 92, yt = yb - H;
    const el = (y, cls) => `<ellipse class="xf ${cls}" cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
    let s = el(yb, n === 3 ? 'fa' : 'fc') + K.r(cx - rx, yt, 2 * rx, H, 'fc', 0) + el(yt, 'fc') + K.l(cx - rx, yt, cx - rx, yb, 'lm') + K.l(cx + rx, yt, cx + rx, yb, 'lm');
    s += `<ellipse class="xl lm" cx="${cx}" cy="${yb}" rx="${rx}" ry="${ry}"/>`;
    if (n === 2) s += K.pl([[cx - rx, yt], [cx, yb], [cx + rx, yt]], 'lf d') + K.t(cx, yt + 34, 'cono', 's tf');
    s += K.l(cx, yb, cx + rx, yb, 'lg gr') + K.t(cx + rx / 2, yb + ry + 16, '1 m', 's tg');
    s += K.l(cx + rx + 16, yt, cx + rx + 16, yb, n === 1 ? 'lf gr' : 'lm') + K.t(cx + rx + 22, (yt + yb) / 2 + 4, n === 1 ? '2 m de alto' : '2 m', n === 1 ? 's tf' : 's tg', 'start');
    if (n === 3) s += K.t(cx - rx - 10, yb + 4, 'base', 's ta', 'end');
    return s;
  };
  // Piscina de 5 por 3 por 1.2 m en isométrica.
  const piscina = K => {
    const o = [168, 132], u = 22, I = (x, y, z) => K.iso(o, u, x, y, z);
    const mid = (P, Q, dx, dy) => [(P[0] + Q[0]) / 2 + dx, (P[1] + Q[1]) / 2 + dy];
    const a = mid(I(0, 0, 0), I(5, 0, 0), 8, 16), b = mid(I(0, 0, 0), I(0, 3, 0), -10, 16), c = mid(I(0, 3, 0), I(0, 3, 1.2), -8, 4);
    return K.caja(o, u, 5, 3, 1.2, 'ag2', false) + K.t(a[0], a[1], '5 m', 's tg') + K.t(b[0], b[1], '3 m', 's tg') + K.t(c[0], c[1], '1.2 m', 's tg', 'end');
  };

  xpAmplia('icf-ma-medida-1', {
    conecta: 'icf-ma-potencias-1',
    desde: [
      ['Desde cero: medir con palitos y cuadritos',
        xpMira('dibujo', '**Medir** es contar cuántas veces cabe una unidad. Para un borde la unidad es un palito; para una superficie, un cuadrito.', { dib: malla, v: { k: 0, lado: 0, uno: 0, t: '' }, alto: 180 }, [
          ['En la lección de cuadrados viste que filas por columnas cuentan los cuadritos.', {}],
          ['Medir es contar cuántas veces cabe una unidad. Para un borde, un palito de 1 m.', { lado: 1 }],
          ['El lado de abajo mide 5 palitos: 5 metros.', { lado: 1, t: 'borde: metros' }],
          ['Para una superficie, la unidad es un cuadrito de 1 m por 1 m: un metro cuadrado.', { uno: 1, lado: 0, t: '1 m²' }],
          ['Aquí caben 5 por 3 cuadritos: 15 metros cuadrados.', { k: 15, uno: 0, t: '15 m²' }, '$5 \\cdot 3 = 15$'],
          ['Metros para bordes, metros cuadrados para superficies: nunca se mezclan.', { k: 15, lado: 1 }],
        ], 'Borde en metros (m), superficie en metros cuadrados (m²).'),
        xpHaz('hoja', 'Se va a comprar **guardaescoba**, la tira que va pegada a lo largo del borde del piso. Subraya qué hay que medir.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El área del piso, en m².'], ['El perímetro del piso, en m.'], ['El volumen del cuarto, en m³.']], pista: 'La tira no cubre el piso: va pegada al borde, alrededor.' }, 'La tira rodea el cuarto: se mide el perímetro, en metros.')],
    ],
    despues: [
      ['Más difícil: pasar unidades de área',
        xpMira('dibujo', 'Un metro tiene 100 cm, pero un **metro cuadrado** no tiene 100 cm². Mira por qué.', { dib: metro, v: { f: 0, t: '' }, alto: 176 }, [
          ['Un metro tiene 100 centímetros. ¿Cuántos centímetros cuadrados tiene un metro cuadrado?', {}],
          ['Tentación: decir 100. Pero un metro cuadrado es un cuadrado de 100 por 100.', {}],
          ['Cada fila del dibujo son 100 cuadritos de 1 cm², y hay 100 filas.', { f: 1, t: '100' }],
          ['En total, 100 por 100: 10 000 centímetros cuadrados.', { f: 10, t: '10 000' }, '$100 \\cdot 100 = 10\\,000$'],
          ['Al pasar áreas, el cambio de unidad se eleva al cuadrado.', {}, '$1 \\text{ m}^2 = 10\\,000 \\text{ cm}^2$'],
        ], '1 m² = 100 · 100 = 10 000 cm²: en área el cambio va al cuadrado.'),
        xpHaz('fichas', 'Una baldosa mide 50 cm por 50 cm. Pon su área en cm² y cuántas baldosas cubren **1 m²**.', { slots: fila('área (cm²)', 'en 1 m²'), fichas: ['2 500', '4', '100', '2', '250'], meta: ['2 500', '4'], alto: 96, pista: 'Un metro cuadrado tiene 10 000 cm². ¿Cuántas veces cabe la baldosa?' }, '$50 \\cdot 50 = 2\\,500$ y $10\\,000 \\div 2\\,500 = 4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un lote rectangular mide 20 m por 10 m. Para cercarlo con una vuelta de alambre, Lucía compra 200 m. ¿Hizo bien la cuenta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 20 · 10 = 200.'], ['No, porque la cerca rodea el lote: 2 · (20 + 10) = 60 m.'], ['No, porque bastan 30 m: 20 + 10.'], ['Sí, porque un lote grande necesita mucho alambre.']], figura: { alto: 140, alt: 'Un lote rectangular de 20 m por 10 m.', dib: lote(20, 10, 9, ['20 · 10: cubre', '20 + 10: dos lados', '20 + 10 + 20 + 10']) } }, [
        ['Antes de leer las opciones: cercar es rodear, así que se pide el perímetro.', {}],
        ['Se suman los cuatro lados: 60 m. Entonces la respuesta es No.', {}, '$20 + 10 + 20 + 10 = 60$'],
        ['A multiplica: eso es el área, la superficie, en metros cuadrados.', { luz: [0], nota: { 0: 'es el área' }, fig: 1 }],
        ['C suma solo dos lados: le falta la otra mitad del borde.', { luz: [2], nota: { 2: 'dos lados' }, fig: 2 }],
        ['D da una razón que suena bien, pero no sale de ninguna cuenta.', { luz: [3], nota: { 3: 'sin cuenta' }, fig: 0 }],
        ['B rodea los cuatro lados. Es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 3 }],
      ], 'Decide primero si la situación pide rodear o cubrir.'),
      xpHaz('hoja', 'Un salón de 8 m por 5 m se cubrirá con baldosas de 1 m². Diego dice que necesita 26 baldosas. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 2 · (8 + 5) = 26.'], ['No, necesita 40, porque cubrir es contar cuadros: 8 · 5.'], ['No, necesita 13: 8 + 5.'], ['Sí, porque las baldosas se ponen por el borde.']], figura: { alto: 140, alt: 'Un salón rectangular de 8 m por 5 m.', dib: lote(8, 5, 18) }, pista: 'Las baldosas cubren todo el piso. ¿Eso es rodear o cubrir?' }, 'Cubrir es área: $8 \\cdot 5 = 40$ baldosas.')],
    cierre: 'Rodear suma lados en metros; cubrir cuenta cuadros en m²; y 1 m² son 10 000 cm².',
  });

  xpAmplia('icf-ma-medida-2', {
    conecta: 'icf-ma-medida-1',
    desde: [
      ['Desde cero: radio, diámetro y π',
        xpMira('dibujo', 'El círculo no tiene lados. Para medirlo se usan su **radio**, su **diámetro** y un número especial: **π**.', { dib: circulo, v: { r: 0, d: 0, e: 0, t: '' }, alto: 196 }, [
          ['En la lección de perímetro y área viste que rodear suma lados y cubrir cuenta cuadros.', {}],
          ['El círculo no tiene lados. Su centro es el punto del medio.', { t: 'centro' }],
          ['El radio va del centro hasta el borde. Aquí mide 3.', { r: 1, t: 'radio' }],
          ['El diámetro cruza de borde a borde por el centro: son dos radios, 6.', { r: 1, d: 1, t: 'diámetro = 2 radios' }],
          ['Si estiras el borde, mide un poco más de 3 diámetros: unas 3.14 veces.', { d: 1, e: 1, t: 'borde ≈ 3.14 diámetros' }],
          ['Ese número, 3.14…, se llama π. Por eso el borde es π por el diámetro.', { d: 1, e: 1, t: 'borde = π · d' }, '$\\pi \\cdot 6 = 2\\pi \\cdot 3$'],
        ], 'Diámetro = 2 radios; el borde del círculo mide π por el diámetro.'),
        xpHaz('fichas', 'Una rueda tiene **radio** 20 cm. Pon su diámetro y lo que avanza en una vuelta, con $\\pi \\approx 3.14$.', { slots: fila('diámetro', 'una vuelta (cm)'), fichas: ['40', '125.6', '62.8', '10', '1256'], meta: ['40', '125.6'], alto: 96, pista: 'El diámetro son dos radios. En una vuelta, la rueda avanza su borde.' }, '$d = 40$ y $3.14 \\cdot 40 = 125.6$ cm.')],
    ],
    despues: [
      ['Más difícil: radio frente a diámetro',
        xpMira('dibujo', 'La trampa más común con círculos: el problema da el **diámetro** y la fórmula del área pide el **radio**.', { dib: circulo, v: { r: 0, d: 1, e: 0, dd: 'd = 30 cm', t: '' }, alto: 196 }, [
          ['Una pizza mide 30 cm de diámetro. ¿Cuál es su área?', {}],
          ['La fórmula del área usa el radio, no el diámetro: primero se parte en dos.', { r: 1, rr: 'r = 15', t: 'radio 15' }],
          ['El área es π por 15 al cuadrado: 225π cm².', { r: 1, rr: 'r = 15', t: '225π' }, '$\\pi \\cdot 15^2 = 225\\pi$'],
          ['Quien usa el 30 obtiene 900π: cuatro veces más. Trampa.', { t: '900π: trampa' }, '$30^2 = 900$'],
          ['Dos pizzas de 20 cm de diámetro, con radio 10, dan 200π entre las dos.', { t: '2 · 100π' }, '$2 \\cdot \\pi \\cdot 10^2 = 200\\pi$'],
          ['Una sola de 30 cm, con 225π, trae más que las dos de 20.', { t: '225π > 200π' }],
        ], 'Si te dan el diámetro, pártelo en dos antes de usar πr².'),
        xpHaz('fichas', 'Un tapete redondo mide **4 m de diámetro**. Pon su radio y su área, contada en π.', { slots: fila('radio (m)', 'área (en π)'), fichas: ['2', '4', '16', '8', '1'], meta: ['2', '4'], alto: 96, pista: 'Parte el diámetro en dos y eleva ese número al cuadrado.' }, 'Radio 2: $\\pi \\cdot 2^2 = 4\\pi$ m².')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'A una lámina cuadrada de 10 cm de lado se le recorta el círculo más grande posible. ¿Cuál expresión da el área que **sobra**, en cm²?', { letras: ['A', 'B', 'C', 'D'], paras: [['100 − 25π'], ['100 − 100π'], ['40 − 10π'], ['100 − 10π']], figura: { alto: 158, alt: 'Una lámina cuadrada de 10 cm de lado con el círculo más grande que cabe adentro.', dib: placa(10, 10, 12, 'cm') } }, [
        ['Sobra el cuadrado menos el círculo: hay que hallar las dos áreas.', {}],
        ['El cuadrado de lado 10 tiene 100 cm².', {}, '$10 \\cdot 10 = 100$'],
        ['El círculo más grande toca los cuatro lados: su diámetro es 10 y su radio, 5.', { fig: 1 }],
        ['B usa 10 como radio: confunde el radio con el diámetro.', { luz: [1], nota: { 1: 'diámetro' } }],
        ['C resta bordes y D usa π por el diámetro, la fórmula del borde. No son áreas.', { luz: [2, 3], nota: { 2: 'bordes', 3: 'borde' } }],
        ['A resta π por 5 al cuadrado. Es la correcta.', { luz: [0], nota: { 0: 'correcta' }, fig: 2 }, '$100 - 25\\pi \\approx 21.5$'],
      ], 'En una figura compuesta, halla cada pieza con su fórmula y luego suma o resta.'),
      xpHaz('hoja', 'Un parque cuadrado de 20 m de lado tiene en el centro una fuente redonda de **6 m de diámetro**. Subraya el área de prado que queda, en m².', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['400 − 36π'], ['400 − 9π'], ['80 − 6π'], ['400 − 6π']], figura: { alto: 158, alt: 'Un parque cuadrado de 20 m de lado con una fuente redonda de 6 m de diámetro en el centro.', dib: placa(20, 6, 6, 'm', ['su', 'ag']) }, pista: 'La fuente da el diámetro. ¿Qué número va al cuadrado en el área del círculo?' }, 'Radio 3: $400 - 9\\pi$ m² de prado.')],
    cierre: 'El radio es la mitad del diámetro; el área usa el radio al cuadrado, y lo compuesto se suma o se resta.',
  });

  xpAmplia('icf-ma-medida-3', {
    conecta: 'icf-ma-medida-2',
    desde: [
      ['Desde cero: qué es el volumen',
        xpMira('dibujo', 'El **volumen** es cuánto espacio ocupa algo. Se mide con **cubitos**, como el área se medía con cuadritos.', { dib: caja, v: { a: 1, b: 1, c: 1, t: '' }, alto: 176 }, [
          ['En la lección de círculos viste que el área del círculo es π por el radio al cuadrado.', {}],
          ['El volumen es cuánto espacio ocupa algo. Se mide con cubitos.', {}],
          ['Un cubito de 1 cm de largo, ancho y alto es un centímetro cúbico: 1 cm³.', { t: '1 cm³' }],
          ['Una caja de 3 por 2 por 2 se llena con 12 cubitos: 12 cm³.', { a: 3, b: 2, c: 2, t: '12 cm³' }, '$3 \\cdot 2 \\cdot 2 = 12$'],
          ['La capacidad es cuánto líquido cabe adentro de un recipiente.', { t: 'capacidad' }],
          ['Un cubo de 10 cm de lado guarda justo 1 litro: 1 000 cm³.', { t: '1 L = 1 000 cm³' }, '$10 \\cdot 10 \\cdot 10 = 1\\,000$'],
        ], 'Volumen en cubitos (cm³, m³); capacidad en litros: 1 L = 1 000 cm³.'),
        xpHaz('fichas', 'Un cartón de leche mide 10 cm por 10 cm de base y 20 cm de alto. Pon su volumen en cm³ y en litros.', { slots: fila('cm³', 'litros'), fichas: ['2 000', '2', '200', '20', '0.2'], meta: ['2 000', '2'], alto: 96, pista: 'Multiplica las tres medidas. Cada 1 000 cm³ es un litro.' }, '$10 \\cdot 10 \\cdot 20 = 2\\,000$ cm³: 2 litros.')],
    ],
    despues: [
      ['Más difícil: pasar unidades de volumen',
        xpMira('dibujo', 'Así como 1 m² son 10 000 cm², un **metro cúbico** guarda muchísimos centímetros cúbicos: el cambio va **al cubo**.', { dib: alcubo, v: { q: 0, a: 0, b: 0, l: 0, r: 0 }, alto: 238 }, [
          ['Un metro tiene 100 cm. ¿Cuántos cm³ tiene un metro cúbico?', { q: 1 }],
          ['Un metro cúbico es un cubo de 100 por 100 por 100 centímetros.', { a: 1 }],
          ['Son 100 por 100 por 100: un millón de centímetros cúbicos.', { b: 1 }, '$100^3 = 1\\,000\\,000$'],
          ['Cada litro son 1 000 cm³, así que en 1 m³ caben 1 000 litros.', { l: 1 }, '$1\\,000\\,000 \\div 1\\,000 = 1\\,000$'],
          ['Largo: por 100. Área: por 100 al cuadrado. Volumen: por 100 al cubo.', { r: 1 }],
        ], '1 m³ = 1 000 000 cm³ = 1 000 litros.'),
        xpHaz('fichas', 'Un tanque de **2 m³** se llena con baldes de 10 litros. Pon los litros del tanque y cuántos baldes hacen falta.', { slots: fila('litros', 'baldes'), fichas: ['2 000', '200', '20', '2 000 000', '20 000'], meta: ['2 000', '200'], alto: 96, pista: 'Cada metro cúbico son 1 000 litros. Después reparte en baldes de 10.' }, '$2 \\cdot 1\\,000 = 2\\,000$ L y $2\\,000 \\div 10 = 200$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un tanque cilíndrico tiene 1 m de radio y 2 m de alto. ¿Cuántos litros le caben? Usa $\\pi \\approx 3.14$.', { letras: ['A', 'B', 'C', 'D'], paras: [['6.28 litros'], ['6 280 litros'], ['25 120 litros'], ['2 093 litros']], figura: { alto: 166, alt: 'Un tanque cilíndrico de 1 m de radio y 2 m de alto.', dib: tanque } }, [
        ['Cilindro: área de la base por la altura. La base es un círculo de radio 1.', {}],
        ['Base: π por 1 al cuadrado, 3.14 m². Por 2 de alto: 6.28 m³.', {}, '$3.14 \\cdot 1^2 \\cdot 2 = 6.28$'],
        ['A deja metros cúbicos y los llama litros: unidades mezcladas.', { luz: [0], nota: { 0: 'unidades' } }],
        ['C usa 2 como radio: confunde el radio con el diámetro.', { luz: [2], nota: { 2: 'diámetro' }, fig: 1 }],
        ['D toma un tercio, como si fuera un cono. Pero es un cilindro.', { luz: [3], nota: { 3: 'es un cono' }, fig: 2 }],
        ['Cada metro cúbico son 1 000 litros: 6 280 litros. B es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 3 }],
      ], 'Calcula el volumen en m³ y conviértelo a litros al final.'),
      xpHaz('hoja', 'Una piscina mide 5 m de largo, 3 m de ancho y 1.2 m de hondo. Subraya cuántos litros le caben.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['18 litros'], ['18 000 litros'], ['9.2 litros'], ['1 800 litros']], figura: { alto: 150, alt: 'Una piscina de 5 m de largo, 3 m de ancho y 1.2 m de hondo.', dib: piscina }, pista: 'Multiplica las tres medidas en metros y fíjate en la unidad del resultado.' }, '$5 \\cdot 3 \\cdot 1.2 = 18$ m³, que son 18 000 litros.')],
    cierre: 'Volumen es base por altura en cubitos; 1 L = 1 000 cm³ y 1 m³ = 1 000 L.',
  });
}
;
//#archivo js/explora-icf-ma-5.js
// Preicfes · Matemáticas, mundo 5 «Funciones Lineales» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Plano de 0 a 8 y de 0 a 24 (o v.h): recta y = b + m x, con el escalón entre p y q.
  const X = x => 52 + x * 32, Y = (y, h) => 176 - y / h * 144;
  const ejes = (K, h) => { let s = ''; for (let i = 0; i <= 8; i += 2) s += K.l(X(i), 32, X(i), 176, i ? 'ls' : 'lm') + K.t(X(i), 192, i, 's tm'); for (let k = 0; k <= 4; k++) s += K.l(52, Y(k * h / 4, h), 308, Y(k * h / 4, h), k ? 'ls' : 'lm') + (k ? K.t(46, Y(k * h / 4, h) + 4, Math.round(k * h / 4), 's tm', 'end') : ''); return s; };
  const plano = (v, K) => { const h = 24, f = x => v.b + v.m * x, seg = (b, m, cls) => K.pl([[X(0), Y(b, h)], [X(8), Y(b + m * 8, h)]], cls); return ejes(K, h) + seg(v.b, v.m, 'la gr') + K.f(v.e, K.pl([[X(v.p), Y(f(v.p), h)], [X(v.q), Y(f(v.p), h)], [X(v.q), Y(f(v.q), h)]], 'lg gr') + K.c(X(v.p), Y(f(v.p), h), 5, 'fG') + K.c(X(v.q), Y(f(v.q), h), 5, 'fG')) + K.f(v.s, seg(v.b2, v.m2, 'lf gr')) + K.t(180, 20, v.t || '', 'ta'); };
  const D = { b: 4, m: 2, p: 1, q: 3, e: 0, s: 0, b2: 12, m2: 1, t: '' };
  // Barra de fijo más n pedazos.
  const barra = (v, K) => { const u = 7; return K.r(30, 60, v.b * u, 34, 'fg', 0) + Array.from({ length: Math.round(v.n) }, (_, i) => K.r(30 + (v.b + i * v.m) * u, 60, v.m * u, 34, 'fa', 0)).join('') + K.t(30, 48, 'fijo', 's tm', 'start') + K.t(170, 128, v.t || '', 'ta'); };

  const lim = x => Math.max(0, Math.min(1, x));
  // Tres tasas: la carretera partida en horas, el precio partido en kilos y el hongo que crece cada día.
  const unidades = (v, K) => {
    const uni = (y, num, que, cada, cls, on) => K.f(on, K.t(294, y, num, `b ${cls}`)) + K.f(v.n, K.t(294, y + 18, que, `s ${cls}`)) + K.f(v.p, K.t(294, y + 34, cada, 's'));
    let h = K.t(20, 18, '180 km en 3 h', 's tm', 'start') + K.l(20, 54, 236, 54, 'lm');
    for (let i = 0; i < 4; i++) h += K.l(20 + 72 * i, 49, 20 + 72 * i, 59, 'lm');
    for (let i = 0; i < 3; i++) h += K.f(lim(v.a * 3 - i), K.l(20 + 72 * i, 54, 20 + 72 * (i + lim(v.a * 3 - i)), 54, 'la gr') + K.t(56 + 72 * i, 74, '60 km', 's ta'));
    h += VV.carro(20 + 216 * v.a, 51, { w: 30, rueda: v.a * 720 }) + uni(40, '60', 'km', 'por hora', 'ta', lim(v.a * 4 - 3));
    let kg = K.t(20, 98, 'de 2 a 6 kg: sube $12', 's tm', 'start');
    for (let i = 0; i < 4; i++) kg += K.r(20 + 55 * i, 106, 50, 26, 'fc', 5) + K.f(lim(v.b * 4 - i), K.r(20 + 55 * i, 106, 50, 26, 'fg', 5) + K.t(45 + 55 * i, 123, '$3', 's'));
    h += K.f(lim(v.b * 5), kg) + uni(112, '3', '$', 'por kilo', 'tg', lim(v.b * 4 - 3));
    let mm = K.t(20, 158, '20 mm en 5 días', 's tm', 'start') + K.l(14, 212, 240, 212, 'lm');
    for (let i = 0; i < 5; i++) mm += K.r(26 + 44 * i, 212 - 8 * (i + 1) * lim(v.c * 5 - i), 28, 8 * (i + 1) * lim(v.c * 5 - i), 'ff', 4) + K.t(40 + 44 * i, 228, i + 1, 's tm');
    return h + K.f(lim(v.c * 5), mm) + uni(180, '4', 'mm', 'por día', 'tf', lim(v.c * 5 - 4));
  };
  // El total de 50: el fijo se aparta, el resto se parte en horas de 7 y al final se vuelve a armar.
  const quitaFijo = (v, K) => {
    const dy = 58 * v.q * (1 - v.c);
    let h = K.t(170, 28, 'total: 50', 'b') + K.r(30, 46, 280, 34, 'fn d', 4);
    let b = '';
    if (v.r < 0.5) b = K.r(114, 46, 196, 34, 'fa', 4) + K.t(212, 68, v.q > 0.5 ? '50 − 15 = 35' : '7 por cada hora', 's');
    else for (let i = 0; i < 5; i++) b += K.r(114 + 39.2 * i + 2 * v.r, 46, 39.2 - 4 * v.r, 34, 'fa', 4) + K.t(133.6 + 39.2 * i, 68, '7', 's');
    h += K.f(v.a, b + K.r(30, 46 + dy, 82, 34, 'fg', 4) + K.t(71, 68 + dy, 'fijo 15', 's'));
    h += K.f(v.r, K.cota(116, 94, 308, 94, '5 horas', 'ta')) + K.f(v.c, K.t(212, 136, '15 + 35 = 50 ✓', 'to'));
    let mal = '';
    for (let i = 0; i < 7; i++) mal += K.r(30 + 40 * i, 160, 37, 24, 'ff d', 3);
    return h + K.f(v.e, mal + K.l(152, 154, 188, 190, 'lf gr') + K.l(188, 154, 152, 190, 'lf gr') + K.t(170, 208, '50 ÷ 7 reparte también el fijo', 's tf'));
  };
  // Cuánto cuesta cada plan: el fijo (color lleno) y lo que crece con los viajes.
  const planes = (v, K) => {
    const fila2 = (y, letra, fijo, por, n, tono, lleno, cls) => K.t(30, y - 8, n > 0.5 ? `${letra}: ${fijo} + ${por === 1 ? '' : `${por} · `}${Math.round(n)}` : `${letra}: ${fijo} fijos + ${por} por viaje`, 's tm', 'start') +
      K.r(30, y, fijo * 6, 28, lleno, 4) + K.r(30 + fijo * 6, y, por * n * 6, 28, tono, 4) + K.f(lim(n), K.t(38 + (fijo + por * n) * 6, y + 20, Math.round(fijo + por * n), `b ${cls}`, 'start'));
    return K.f(v.f, fila2(40, 'A', 4, 3, v.na, 'fa', 'fA', 'ta') + fila2(110, 'B', 16, 1, v.nb, 'fg', 'fG', 'tg')) + (v.q ? VV.chip(170, 176, v.q, 'fo') : '');
  };

  // Pasos que se tocan sobre la figura (spec 2026-12-03-ma-interactiva): la escalera de escalones iguales, los puntos que faltan
  // de una recta y el camión que avanza por la carretera.
  const escalera = (v, K) => {
    const st = [[2, 3]];
    for (let i = 1; i <= 6; i++) st.push([2 + i, 3 + (i - 1) * v.h], [2 + i, 3 + i * v.h]);
    return ejes(K, 24) + K.pl(st.map(([x, y]) => [X(x), Y(y, 24)]), 'la gr') + K.c(X(2), Y(3, 24), 5, 'fG') + K.c(X(8), Y(21, 24), 5, 'fG')
      + K.t(X(2), Y(3, 24) + 17, '(2, 3)', 's tg') + K.t(X(8) - 8, Y(21, 24) - 9, '(8, 21)', 's tg', 'end') + K.t(180, 20, v.h === 3 ? '3 cm por semana' : '', 'ta');
  };
  const faltan = (v, K) => ejes(K, 24) + (v.a === 22 && v.e === 6 ? K.pl([[X(0), Y(22, 24)], [X(8), Y(6, 24)]], 'la gr') : '') + [[1, 20], [4, 14]].map(([x, y]) => K.c(X(x), Y(y, 24), 5, 'fG') + K.t(X(x) + 9, Y(y, 24) - 7, y, 's tg', 'start')).join('')
    + K.t(X(0) + 20, Y(v.a, 24) + 4, v.a, 'ta', 'start') + K.t(X(8) - 20, Y(v.e, 24) + 4, v.e, 'ta', 'end');
  const ruta = (v, K) => {
    const C = k => 30 + k * 280 / 120; let s = K.l(30, 112, 310, 112, 'gr') + K.t(30, 34, 'con 45 galones: 360 km', 's tm', 'start') + K.t(310, 34, 'ahora: 10 galones', 's tg', 'end');
    for (let k = 0; k <= 120; k += 10) s += K.l(C(k), 112, C(k), k % 20 ? 117 : 121, 'lm') + (k % 20 ? '' : K.t(C(k), 136, k, 's tm'));
    return s + K.l(30, 112, C(v.k), 112, 'la gr') + VV.carro(C(v.k) - 15, 96, { w: 30, rueda: v.k * 9 }) + K.t(310, 152, 'km', 's tm', 'end');
  };

  xpLec('icf-ma-lineal-1', [
    ['Por cada uno',
      xpMira('dibujo', 'Empecemos por la idea: la **pendiente** es lo que sube entre lo que avanza.', { dib: plano, v: { ...D }, alto: 204 }, [
        ['Un tanque empieza con cuatro litros y se va llenando.', {}],
        ['Del minuto 1 al 3 avanza dos minutos.', { e: 1 }, '$3 - 1 = 2$'],
        ['Y sube de 6 a 10: cuatro litros.', {}, '$10 - 6 = 4$'],
        ['Cuatro litros en dos minutos: dos por minuto.', { t: '2 litros por minuto' }, '$4 \\div 2 = 2$'],
        ['En otro tramo, del 2 al 7, también da dos.', { p: 2, q: 7 }, '$10 \\div 5 = 2$'],
      ], 'Pendiente: lo que sube entre lo que avanza, igual en toda la recta.'),
      xpHaz('dibujo', 'De la semana **2** a la **8** una planta pasa de **3** a **21** cm. Arrastra el primer escalón: los demás lo copian. Haz que la escalera llegue al segundo punto.', { dib: escalera, v: { h: 0 }, metas: { h: 3 }, alto: 204,
        manijas: [{ k: 'h', min: 0, max: 3.5, paso: 0.5, cara: 'v', en: v => [X(3), Y(3 + v.h, 24)], de: (x, y) => (176 - y) / 144 * 24 - 3 }],
        lee: v => `$6$ escalones de $${v.h}$ suben $${6 * v.h}$`, dice: () => 'Entre los seis escalones tienen que subir de 3 a 21.' }, '$18 \\div 6 = 3$ cm por semana: eso sube cada escalón.')],
    ['Sube, baja o nada',
      xpMira('dibujo', 'Segunda idea: el **signo** dice si crece o baja.', { dib: plano, v: { ...D, b: 4, m: 2 }, alto: 204 }, [
        ['Si sube hacia la derecha, es positiva.', { t: 'pendiente 2' }],
        ['Más empinada: cambia más rápido.', { b: 0, m: 3, t: 'pendiente 3' }],
        ['Horizontal: no cambia, la pendiente es cero.', { b: 12, m: 0, t: 'pendiente 0' }],
        ['Si baja hacia la derecha, es negativa.', { b: 20, m: -2, t: 'pendiente −2' }],
        ['Una batería que se gasta baja; un ahorro sube.', {}],
      ], 'Positiva sube, negativa baja, cero no cambia.'),
      xpHaz('dibujo', 'La recta empieza en **20** y baja **2 por cada 1**. Arrastra su final hasta donde llega en **8**.', { dib: (v, K) => plano({ ...D, b: 20, m: (v.e - 20) / 8 }, K), v: { e: 20 }, metas: { e: 4 }, alto: 204,
        manijas: [{ k: 'e', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(8), Y(v.e, 24)], de: (x, y) => (176 - y) / 144 * 24 }],
        lee: v => `$(${v.e} - 20) \\div 8 = ${Math.round((v.e - 20) / 8 * 100) / 100}$`, dice: () => 'Son ocho pasos y en cada uno baja 2.' }, 'Baja 16 en 8 pasos: pendiente −2.')],
    ['Con unidades',
      xpMira('dibujo', 'Tercera idea: la pendiente lleva **dos unidades**.', { dib: unidades, v: { a: 0, b: 0, c: 0, n: 0, p: 0 }, alto: 236 }, [
        ['180 kilómetros en 3 horas: se reparten.', { a: 1 }, '$180 \\div 3 = 60$'],
        ['De 2 a 6 kilos el precio sube 12.', { b: 1 }, '$12 \\div 4 = 3$'],
        ['Un hongo crece 20 milímetros en 5 días.', { c: 1 }, '$20 \\div 5 = 4$'],
        ['Primero se nombra lo que cambia.', { n: 1 }],
        ['Después, por cada cuánto: kilómetros por hora.', { p: 1 }],
      ], 'Lo que cambia por cada unidad de lo que avanza.'),
      xpHaz('dibujo', 'Un camión recorre **360 km** con **45 galones**. Arrastra el camión hasta donde llega con **10 galones**.', { dib: ruta, v: { k: 0 }, metas: { k: 80 }, alto: 160,
        manijas: [{ k: 'k', min: 0, max: 120, paso: 10, cara: 'h', en: v => [30 + v.k * 280 / 120, 112], de: x => (x - 30) * 120 / 280 }],
        lee: v => (v.k ? `$${v.k} \\div 10 = ${v.k / 10}$ km por galón` : ''), dice: () => 'Halla primero cuántos kilómetros hace con un solo galón.' }, '$360 \\div 45 = 8$ km por galón: con 10 galones, 80 km.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una vela mide **20 cm** a la hora 1 y **14 cm** a la hora 4, y baja parejo. Arrastra los puntos de la hora **0** y de la hora **8**.', { dib: faltan, v: { a: 12, e: 12 }, metas: { a: 22, e: 6 }, alto: 204,
        manijas: [{ k: 'a', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(0), Y(v.a, 24)], de: (x, y) => (176 - y) / 144 * 24 }, { k: 'e', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(8), Y(v.e, 24)], de: (x, y) => (176 - y) / 144 * 24 }],
        dice: () => 'Baja 6 en 3 horas: mira cuánto es en una sola.' }, '$6 \\div 3 = 2$ por hora: empezó en 22 y a la hora 8 le quedan 6.')],
  ], 'Sube entre avanza, con su signo y sus dos unidades.');

  xpLec('icf-ma-lineal-2', [
    ['Fijo más por cada uno',
      xpMira('dibujo', 'Empecemos por la idea: muchos cobros son **un fijo más algo por cada unidad**.', { dib: barra, v: { b: 10, m: 4, n: 0, t: '' }, alto: 148 }, [
        ['Entrar vale diez mil: se paga una sola vez.', { t: '10' }],
        ['Cada juego vale cuatro mil: uno.', { n: 1, t: '10 + 4 = 14' }],
        ['Con tres juegos se suman tres veces cuatro.', { n: 3, t: '10 + 4 · 3 = 22' }, '$10 + 4 \\cdot 3 = 22$'],
        ['Con x juegos: diez más cuatro equis.', { t: '10 + 4x' }, '$y = 10 + 4x$'],
        ['El fijo no se multiplica: se paga una vez.', {}],
      ], 'Total = fijo + cambio · cantidad.'),
      xpHaz('fichas', 'Una pizzería cobra 18 por la base y 3 por ingrediente. Pon lo fijo, el cambio y el precio con 4 ingredientes.', { slots: fila('fijo', 'cambio', 'con 4'), fichas: ['18', '3', '30', '21', '84', '12'], meta: ['18', '3', '30'], alto: 96, pista: 'La base se paga una vez; cada ingrediente suma.' }, '$18 + 3 \\cdot 4 = 30$.')],
    ['En el plano',
      xpMira('dibujo', 'Segunda idea: lo fijo es **donde empieza** la recta; el cambio, **su inclinación**.', { dib: plano, v: { ...D, b: 0, m: 2 }, alto: 204 }, [
        ['Sin fijo, la recta empieza en cero.', { t: 'y = 2x' }],
        ['Con un fijo de seis, empieza más arriba.', { b: 6, t: 'y = 6 + 2x' }],
        ['Si cada unidad vale menos, se inclina menos.', { m: 1, t: 'y = 6 + x' }],
        ['Si se gasta, baja: se resta.', { b: 20, m: -2, t: 'y = 20 − 2x' }],
        ['Leerla al revés: empieza en 20 y pierde 2 cada vez.', {}],
      ], 'Corta el eje en lo fijo y se inclina según el cambio.'),
      xpHaz('dibujo', 'Arma la recta de **8 fijos y 1.5 por cada uno**.', { dib: (v, K) => plano({ ...D, b: v.b, m: v.m }, K), v: { b: 0, m: 0 }, metas: { b: 8, m: 1.5 }, alto: 290, manijas: [{ k: 'b', min: 0, max: 12, paso: 2, et: 'fijo' }, { k: 'm', min: 0, max: 1.5, paso: 0.5, et: 'por cada uno' }], lee: v => `$y = ${v.b} + ${v.m}x$`, dice: () => 'Mira dónde empieza y cuánto sube por paso.' }, 'Empieza en 8 y sube 1.5 por paso.')],
    ['Devolverse',
      xpMira('dibujo', 'Tercera idea: si se conoce el total, **se quita lo fijo y se reparte**.', { dib: quitaFijo, v: { a: 0, q: 0, r: 0, c: 0, e: 0 }, alto: 218 }, [
        ['Pagué 50: quince fijos y siete por hora.', { a: 1 }, '$15 + 7x = 50$'],
        ['Lo fijo se quita de los dos lados.', { q: 1 }, '$50 - 15 = 35$'],
        ['Lo que queda se reparte entre siete.', { r: 1 }, '$35 \\div 7 = 5$'],
        ['Se comprueba: quince más siete por cinco.', { c: 1 }, '$15 + 35 = 50$'],
        ['Dividir antes de quitar el fijo es el error típico.', { e: 1 }],
      ], 'Quita lo fijo, reparte y comprueba.'),
      xpHaz('fichas', 'Un celular tiene 96 fotos y toma 12 por día. Pon cuántas faltan para 180 y en cuántos días se llega.', { slots: fila('faltan', 'días'), fichas: ['84', '7', '15', '276', '8'], meta: ['84', '7'], alto: 96, pista: 'Quita las que ya tiene.' }, '$180 - 96 = 84$ y $84 \\div 12 = 7$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Por 3 clases se pagan 44 y por 8 clases, 84, con matrícula incluida. Pon lo de cada clase, la matrícula y lo de 10 clases.', { slots: fila('por clase', 'matrícula', '10 clases'), fichas: ['8', '20', '100', '10', '24', '80'], meta: ['8', '20', '100'], alto: 96, pista: 'De 3 a 8 clases sube 40 en cinco clases.' }, '$40 \\div 5 = 8$; $44 - 24 = 20$; $20 + 80 = 100$.')],
  ], 'Fijo más cambio por cantidad; y para devolverse, quita y reparte.');

  xpLec('icf-ma-lineal-3', [
    ['El cruce',
      xpMira('dibujo', 'Empecemos por la idea: dos planes empatan **en el cruce**.', { dib: plano, v: { ...D, b: 4, m: 2, s: 0, b2: 12, m2: 1 }, alto: 204 }, [
        ['El plan A empieza en 4 y sube 2 por cada uno.', { t: 'A: 4 + 2x' }],
        ['El plan B empieza en 12 y sube solo 1.', { s: 1, t: 'B: 12 + x' }],
        ['Al comienzo se llevan ocho.', {}, '$12 - 4 = 8$'],
        ['Con cada unidad A se acerca uno.', {}, '$2 - 1 = 1$'],
        ['Se alcanzan en ocho: los dos valen veinte.', { t: 'x = 8, los dos 20' }, '$8 \\div 1 = 8$'],
      ], 'Empate: lo que se llevan entre lo que se acercan.'),
      xpHaz('fichas', 'A: 3 fijos y 5 por día. B: 15 fijos y 2 por día. Pon cuánto se llevan al comienzo, cuánto se acercan por día y el día del empate.', { slots: fila('se llevan', 'se acercan', 'empate'), fichas: ['12', '3', '4', '18', '7', '6'], meta: ['12', '3', '4'], alto: 96, pista: 'Resta los fijos, resta los cambios y reparte.' }, '$12 \\div 3 = 4$ días: los dos valen 23.')],
    ['De cada lado',
      xpMira('dibujo', 'Segunda idea: **antes** del cruce gana el de menor fijo; **después**, el que sube menos.', { dib: plano, v: { ...D, b: 2, m: 2, s: 1, b2: 10, m2: 0 }, alto: 204 }, [
        ['B cobra diez fijos y ya no sube.', { t: 'empatan en 4' }],
        ['A empieza en dos y sube dos por cada uno.', {}],
        ['Con dos unidades A va en seis: gana A.', { t: 'antes: gana A' }, '$2 + 2 \\cdot 2 = 6$'],
        ['Con siete, A va en dieciséis: gana B.', { t: 'después: gana B' }, '$2 + 2 \\cdot 7 = 16$'],
        ['Prueba siempre un número de cada lado.', {}],
      ], 'Antes del cruce, menor fijo; después, menor pendiente.'),
      xpHaz('fichas', 'A: 6 por clase. B: 30 fijos y 1 por clase. Empatan en 6. Pon lo que cuesta cada uno con 10 clases.', { slots: fila('A', 'B'), fichas: ['60', '40', '36', '310', '31'], meta: ['60', '40'], alto: 96, pista: 'Usa diez clases en cada plan.' }, 'A 60 y B 40: después del empate gana B.')],
    ['Decidir',
      xpMira('dibujo', 'Tercera idea: se decide con **lo que vas a usar**.', { dib: planes, v: { f: 0, na: 0, nb: 0, q: '' }, alto: 196 }, [
        ['A: cuatro fijos y tres por viaje. B: dieciséis y uno.', { f: 1 }],
        ['Con tres viajes, A cuesta trece.', { na: 3 }, '$4 + 9 = 13$'],
        ['Y B cuesta diecinueve: conviene A.', { nb: 3, q: '3 viajes: conviene A' }, '$16 + 3 = 19$'],
        ['Con doce viajes, A cuesta cuarenta.', { na: 12, q: '' }, '$4 + 36 = 40$'],
        ['Y B, veintiocho: ahora conviene B.', { nb: 12, q: '12 viajes: conviene B' }, '$16 + 12 = 28$'],
      ], 'No hay plan mejor: hay plan mejor para tu cantidad.'),
      xpHaz('fichas', 'A: 25 fijos y 2 por GB. B: 5 por GB. Usas 10 GB. Pon lo que cuesta cada uno.', { slots: fila('A', 'B'), fichas: ['45', '50', '27', '70', '15'], meta: ['45', '50'], alto: 96, pista: 'Calcula los dos con diez.' }, 'A 45 y B 50: para 10 GB conviene A.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Comprar una impresora cuesta 240 y cada hoja sale a 1. En la tienda cada hoja vale 4 y no hay fijo. Pon cuánto se ahorra por hoja y con cuántas hojas se recupera.', { slots: fila('ahorro', 'hojas'), fichas: ['3', '80', '60', '5', '240'], meta: ['3', '80'], alto: 96, pista: 'Resta lo de cada hoja y reparte lo fijo.' }, '$4 - 1 = 3$ y $240 \\div 3 = 80$.')],
  ], 'Halla el cruce, prueba cada lado y decide con tu cantidad.');
}
;
//#archivo js/explora-icf-ma-5-pasos.js
// Preicfes · Matemáticas, mundo 5 «Funciones Lineales», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde el plano
// cartesiano, la letra que guarda un número y la tabla para comparar, hasta las trampas que más salen (lo empinado que depende de la
// escala, el fijo cambiado por la pendiente, el empate que no es entero, el «siempre» que no se cumple).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Plano de 0 a 8 y de 0 a h. Punto (px, py) con sus guías; recta de (0, b) con pendiente m si `lin`.
  const X = x => 52 + x * 32, Y = (y, h) => 176 - y / h * 144;
  const plano = (v, K) => {
    const h = v.h || 24; let s = '';
    for (let i = 0; i <= 8; i += 2) s += K.l(X(i), 32, X(i), 176, i ? 'ls' : 'lm') + K.t(X(i), 192, i, 's tm');
    for (let k = 0; k <= 4; k++) s += K.l(52, Y(k * h / 4, h), 308, Y(k * h / 4, h), k ? 'ls' : 'lm') + (k ? K.t(46, Y(k * h / 4, h) + 4, Math.round(k * h / 4), 's tm', 'end') : '');
    if (v.ex) s += K.t(308, 170, v.ex, 's tg', 'end');
    if (v.ey) s += K.t(58, 26, v.ey, 's ta', 'start');
    if (v.lin) s += K.pl([[X(0), Y(v.b, h)], [X(8), Y(v.b + v.m * 8, h)]], 'la gr');
    if (v.pt) s += K.l(X(v.px), 176, X(v.px), Y(v.py, h), 'lg d') + K.l(52, Y(v.py, h), X(v.px), Y(v.py, h), 'lg d') + K.c(X(v.px), Y(v.py, h), 6, 'fG');
    return s + K.t(190, 20, v.t || '', 'ta');
  };
  const P0 = { h: 24, b: 0, m: 0, lin: 0, pt: 0, px: 0, py: 0, ex: '', ey: '', t: '' };

  const lim = x => Math.max(0, Math.min(1, x));
  // La letra como caja: arriba la caja x, abajo lo que cada frase le hace; al final todas se llenan con 4.
  const cajaLetra = (v, K) => {
    const llena = v.f > 0.5, caja = (x, y) => K.r(x, y, 32, 32, 'fa', 6) + K.t(x + 16, y + 22, llena ? '4' : 'x', llena ? 'b tg' : 'b');
    const fila2 = (y, on, expr, dice, cuerpo, res) => K.f(on, K.t(16, y + 14, expr, 'b ta', 'start') + K.t(16, y + 31, dice, 's tm', 'start') + cuerpo + K.f(v.f, K.t(304, y + 22, `= ${res}`, 'b tg')));
    let h = K.f(v.s, K.pl([[20, 56], [40, 56], [40, 44], [60, 44], [60, 32], [80, 32], [80, 20]], 'lm gr') + VV.punto(80, 20, 'fG', 4) + K.t(54, 72, 'por unidad', 's tm'));
    h += K.f(v.k, `<g class="xv-flota">${caja(150, 20)}</g>` + K.t(196, 41, llena ? 'x vale 4' : '¿qué número?', llena ? 'tg' : 's tm', 'start'));
    let unos = '';
    for (let i = 0; i < 5; i++) unos += K.r(172 + 17 * i, 143, 14, 14, 'fg', 3);
    h += fila2(84, v.a, '2x', 'el doble', caja(130, 84) + caja(168, 84), 8);
    h += fila2(134, v.b, 'x + 5', 'aumentado en 5', caja(130, 134) + unos, 9);
    return h + fila2(184, v.c, '3x − 1', 'triple menos 1', caja(130, 184) + caja(168, 184) + caja(206, 184) + K.t(248, 206, '−', 'b tf') + K.r(258, 193, 14, 14, 'ff d', 3), 11);
  };
  // C = 50 + 20m en columnas mes a mes; con signo negativo, cada mes resta.
  const mensual = (v, K) => {
    const baja = v.d > 0.5;
    let h = K.f(v.e, K.t(114, 26, 'C =', 'b', 'end') + K.t(140, 26, baja ? '150' : '50', 'b tg') + K.t(172, 26, baja ? '−' : '+', 'b') + K.t(206, 26, '20m', 'b ta') +
      K.l(24, 196, 328, 196, 'lm') + [0, 1, 2, 3, 4, 5].map(i => K.t(55 + 50 * i, 212, i, 's tm')).join('') + K.t(180, 228, 'meses (m)', 's tm'));
    h += K.f(v.f, K.t(138, 46, 'fijo', 's tg')) + K.f(v.g, K.t(216, 46, baja ? 'resta cada mes' : 'por cada mes', 's ta'));
    for (let i = 0; i < 6; i++) {
      const x = 40 + 50 * i, sube = 50 + 20 * i, total = sube + (150 - 20 * i - sube) * v.d, alto = total * 0.85;
      const col = baja ? K.r(x, 68.5, 30, 127.5, 'fn d', 3) + K.r(x, 196 - alto, 30, alto, 'fa', 3)
        : K.r(x, 196 - Math.min(50, total) * 0.85, 30, Math.min(50, total) * 0.85, 'fg', 3) + (total > 50.5 ? K.r(x, 196 - alto, 30, alto - 42.5, 'fa', 3) : '');
      h += K.f(i ? lim(v.n - i + 1) : v.f, col + K.t(x + 15, 190 - alto, Math.round(total), 's'));
    }
    return h + K.f(v.h, K.pl([[284, 48], [326, 48], [326, 199], [284, 199], [284, 48]], 'lf gr'));
  };
  // La tabla de los dos planes, con sus columnas dibujadas debajo.
  const comparaTabla = (v, K) => {
    const X = i => 62 + 45 * i, C = i => X(i) + 20.5;
    let g = K.t(30, 18, 'usos', 's tm') + K.t(30, 43, 'A', 'ta') + K.t(30, 69, 'B', 'tg') + K.l(50, 212, 330, 212, 'lm');
    for (let i = 0; i < 6; i++) g += K.t(C(i), 18, i + 1, 's tm') + K.r(X(i), 27, 41, 22, 'fc', 5) + K.r(X(i), 53, 41, 22, 'fc', 5);
    let ejemplo = K.r(78, 104, 76, 34, 'fg', 6) + K.t(116, 126, 'fijo', 's');
    for (let i = 0; i < 3; i++) ejemplo += K.r(158 + 38 * i, 104, 34, 34, 'fa', 6) + K.t(175 + 38 * i, 126, 'uso', 's');
    let h = K.f(v.e * (1 - lim(v.t * 3)), ejemplo) + K.f(v.t, g) + K.f(lim(v.h), K.r(X(Math.max(1, v.h) - 1) - 2, 25, 45, 52, Math.round(v.h) === 5 ? 'fo' : 'fa', 7));
    for (let i = 0; i < 6; i++) {
      const on = lim(v.n - i), a = 12 + 2 * i, b = 4 * (i + 1);
      h += K.f(on, K.t(C(i), 43, a, 's ta') + K.t(C(i), 69, b, 's tg') + K.r(C(i) - 16, 212 - 4 * a * on, 15, 4 * a * on, 'fa', 2) + K.r(C(i) + 1, 212 - 4 * b * on, 15, 4 * b * on, 'fg', 2));
    }
    h += K.f(lim((v.h - 4.5) * 2), v.h > 5.5 ? VV.chip(284, 101, 'B más caro', 'fg') : VV.chip(C(4), 101, 'empate', 'fo'));
    return h + (v.f > 0.5 ? K.f(lim(2 * v.f - 1), K.t(112, 234, 'A: 10 + 2x', 'ta') + K.t(244, 234, 'B: 4x', 'tg')) : K.f(v.e, K.t(170, 234, 'cobro = fijo + por uso · usos', 's tm')));
  };
  // Las rectas de las copias: la distancia se acorta, el cruce cae en 3.5 y se prueban 3 y 4.
  const copias = (v, K) => {
    const E = VV.ejes(46, 186, 260, 150, { xmax: 5, ymax: 16, xp: 1, yp: 4, xl: 'copias', yl: 'miles' }), P = (x, y) => [E.px(x), E.py(y)];
    let h = E.h + K.f(lim(v.a * 3), K.pl([P(0, 0), P(5 * v.a, 15 * v.a)], 'la gr') + K.pl([P(0, 7), P(5 * v.a, 7 + 5 * v.a)], 'lg gr')) +
      K.f(v.a, K.t(318, E.py(15) + 4, 'A', 'ta') + K.t(318, E.py(12) + 4, 'B', 'tg'));
    h += K.f(v.g, K.l(...P(0, 0), ...P(0, 7), 'lf gr') + K.t(52, E.py(7) - 10, '7 mil', 's tf', 'start'));
    for (let x = 1; x <= 3; x++) h += K.f(lim(v.k * 3 - x + 1), K.l(...P(x, 3 * x), ...P(x, 7 + x), 'lf gr') + K.t(E.px(x), E.py(7 + x) - 10, 7 - 2 * x, 's tf'));
    h += K.f(v.c, K.l(...P(3.5, 0), ...P(3.5, 10.5), 'lf d') + K.c(...P(3.5, 10.5), 5, 'fF') + K.t(E.px(3.5), 204, '3.5', 's tf'));
    h += K.f(v.d, VV.punto(...P(4, 12), 'fA', 5) + VV.punto(...P(4, 11), 'fG', 5) + K.t(E.px(4) - 8, E.py(12) - 7, '12', 's ta', 'end') + K.t(E.px(4) + 10, E.py(11) + 19, '11', 's tg', 'start'));
    h += K.f(v.e, K.l(...P(3, 0), ...P(3, 9), 'lm d') + K.l(...P(4, 0), ...P(4, 11), 'lm d') + K.c(...P(3, 9), 5, 'fA') + K.c(...P(3, 10), 5, 'fG'));
    return h + (v.q ? VV.chip(142, 48, v.q, v.c > 0.5 && v.d < 0.5 ? 'ff' : 'fc') : '');
  };

  xpAmplia('icf-ma-lineal-1', {
    conecta: 'icf-ma-proporcion-4',
    desde: [
      ['Desde cero: el plano cartesiano',
        xpMira('dibujo', 'Una gráfica se dibuja en un **plano**: dos reglas que se cruzan. Cada punto guarda **dos** números a la vez.', { dib: plano, v: { ...P0 }, alto: 200 }, [
          ['En la lección de tasas viste que una tasa dice cuánto cambia algo por cada unidad.', {}],
          ['Un plano tiene dos reglas. La horizontal es para lo que avanza, como el tiempo.', { ex: 'minutos →' }],
          ['La vertical es para lo que se mide, como los litros de un tanque.', { ey: '↑ litros' }],
          ['Un punto junta las dos: (2, 10) es «a los 2 minutos hay 10 litros».', { pt: 1, px: 2, py: 10, t: '(2, 10)' }],
          ['Primero se camina a la derecha y después se sube: el orden importa.', { pt: 1, px: 2, py: 10, t: '(x, y)' }],
          ['Si unes los puntos de una misma situación, sale su gráfica.', { lin: 1, b: 6, m: 2, t: 'la gráfica' }],
        ], 'Un punto (x, y): primero lo que avanza, después lo que se mide.'),
        xpHaz('dibujo', 'Ubica el punto **(5, 16)**: a los 5 minutos hay 16 litros.', { dib: plano, v: { ...P0, ex: 'minutos →', ey: '↑ litros', pt: 1, px: 1, py: 4 }, metas: { px: 5, py: 16 }, alto: 200,
          manijas: [{ k: ['px', 'py'], min: [0, 0], max: [8, 24], paso: [1, 2], r: 10, en: v => [X(v.px), Y(v.py, 24)], de: (x, y) => [(x - 52) / 32, (176 - y) / 144 * 24] }],
          lee: v => `$(${v.px}, ${v.py})$`, dice: () => 'Primero a la derecha, después hacia arriba.' }, 'Cinco a la derecha y dieciséis hacia arriba.')],
    ],
    despues: [
      ['Más difícil: lo empinado engaña',
        xpMira('dibujo', 'Dos gráficas pueden **verse** igual de empinadas y tener pendientes muy distintas. Manda la **escala** del eje.', { dib: plano, v: { ...P0, lin: 1, b: 0, m: 3, h: 24 }, alto: 200 }, [
          ['Dos gráficas pueden verse igual de empinadas y tener pendientes distintas.', {}],
          ['En esta, el eje vertical llega a 24: de 0 a 8 sube 24. La pendiente es 3.', { t: '24 ÷ 8 = 3' }, '$24 \\div 8 = 3$'],
          ['Ahora el eje llega a 240, y la recta se ve idéntica.', { h: 240, m: 30, t: '' }],
          ['Pero sube 240 en 8: la pendiente es 30, diez veces más.', { t: '240 ÷ 8 = 30' }, '$240 \\div 8 = 30$'],
          ['Lo empinado depende de la escala; la pendiente sale de los números.', {}],
        ], 'No compares pendientes a ojo: lee los números de los ejes.'),
        xpHaz('dibujo', 'Una gráfica pasa por **(2, 150)** y sube **50 por cada 1**. Arrastra el punto hasta donde está la gráfica en **x = 6**.', { dib: (v, K) => plano({ ...P0, h: 400, pt: 1, px: 2, py: 150 }, K) + K.pl([[X(2), Y(150, 400)], [X(6), Y(v.e, 400)]], 'la gr'), v: { e: 150 }, metas: { e: 350 }, alto: 200,
          manijas: [{ k: 'e', min: 0, max: 400, paso: 50, cara: 'v', en: v => [X(6), Y(v.e, 400)], de: (x, y) => (176 - y) / 144 * 400 }],
          lee: v => `$(${v.e} - 150) \\div 4 = ${(v.e - 150) / 4}$`, dice: () => 'De 2 a 6 hay cuatro pasos, y cada uno sube 50.' }, 'Cuatro pasos de 50 suben 200: $150 + 200 = 350$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un tanque tiene 50 litros y pierde 5 litros por minuto. ¿Cuál tabla representa la situación en los minutos 0, 1 y 2?', { letras: ['A', 'B', 'C', 'D'], paras: [['50, 45, 40'], ['50, 55, 60'], ['45, 40, 35'], ['50, 45, 35']] }, [
        ['Revisa tres cosas: dónde empieza, si sube o baja y cuánto cambia cada vez.', {}],
        ['B sube 5 cada minuto, pero el tanque pierde agua: signo equivocado.', { luz: [1], nota: { 1: 'signo' } }],
        ['C baja bien, pero empieza en 45: el punto de partida es 50.', { luz: [2], nota: { 2: 'partida' } }],
        ['D empieza bien, pero baja 5 y luego 10: el cambio no es parejo.', { luz: [3], nota: { 3: 'no es parejo' } }],
        ['A empieza en 50 y baja 5 cada minuto. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Revisa punto de partida, signo del cambio y que el cambio sea parejo.'),
      xpHaz('hoja', 'Un celular tiene 90 % de batería y pierde 4 % por hora. Subraya la tabla que lo representa en las horas 0, 1 y 2.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['90, 94, 98'], ['86, 82, 78'], ['90, 86, 82'], ['90, 86, 78']], pista: 'Mira el primer número, si sube o baja y si cambia siempre lo mismo.' }, 'Empieza en 90 y baja 4 cada hora.')],
    cierre: 'Lee los ejes, calcula sube entre avanza con números y revisa partida, signo y cambio parejo.',
  });

  xpAmplia('icf-ma-lineal-2', {
    conecta: 'icf-ma-lineal-1',
    desde: [
      ['Desde cero: la letra que guarda un número',
        xpMira('dibujo', 'En álgebra, una **letra** es una caja donde va un número que todavía no sabemos. Las palabras dicen qué se le hace.', { dib: cajaLetra, v: { s: 0, k: 0, a: 0, b: 0, c: 0, f: 0 }, alto: 226 }, [
          ['En la lección de pendiente viste lo que cambia por cada unidad.', { s: 1 }],
          ['Una letra, como x, es una caja con un número que todavía no conocemos.', { k: 1 }],
          ['«El doble de un número» se escribe 2x: dos veces lo que haya en la caja.', { a: 1 }],
          ['«Un número aumentado en 5» es x + 5.', { b: 1 }],
          ['«El triple de un número, menos 1» es 3x − 1: primero el triple, luego se resta.', { c: 1 }],
          ['Si x vale 4, la caja se llena: 2x es 8, x + 5 es 9 y 3x − 1 es 11.', { f: 1 }],
        ], 'Una letra guarda un número; las palabras dicen qué operaciones se le hacen.'),
        xpHaz('fichas', 'Traduce: «la **mitad** de un número» y «un número **disminuido en 7**».', { slots: fila('la mitad', 'disminuido en 7'), fichas: ['x/2', 'x − 7', '2x', '7 − x', 'x + 7'], meta: ['x/2', 'x − 7'], alto: 96, pista: 'Disminuir es quitarle al número, así que él va primero.' }, 'La mitad es $\\tfrac{x}{2}$ y disminuido en 7 es $x - 7$.')],
    ],
    despues: [
      ['Más difícil: leer la expresión',
        xpMira('dibujo', 'El examen también va al revés: te da la expresión y pregunta qué **significa** cada número.', { dib: mensual, v: { e: 0, f: 0, g: 0, n: 0, h: 0, d: 0 }, alto: 232 }, [
          ['Un gimnasio cobra C = 50 + 20m, en miles, donde m son los meses.', { e: 1 }, '$C = 50 + 20m$'],
          ['El número solo, 50, no depende de m: se paga una vez. Es el fijo.', { f: 1 }],
          ['El 20 va pegado a m: se paga 20 por cada mes. Es la pendiente.', { g: 1, n: 5 }],
          ['Con 5 meses: 50 más 20 por 5, son 150 mil.', { h: 1 }, '$50 + 20 \\cdot 5 = 150$'],
          ['Si el número pegado a la letra es negativo, cada unidad resta en vez de sumar.', { h: 0, d: 1 }],
        ], 'Número solo: fijo. Número pegado a la letra: lo que cambia por cada unidad.'),
        xpHaz('hoja', 'Una tarjeta de bus tiene un saldo S = 40 000 − 2 500v, con v los viajes. Subraya qué significa el **2 500**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Lo que había en la tarjeta al comienzo.'], ['Lo que se descuenta en cada viaje.'], ['Los viajes que se pueden hacer.']], pista: 'Mira a qué está pegado ese número y si suma o resta.' }, 'Va pegado a v con signo menos: se resta en cada viaje.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una lavandería cobra 6 000 por el servicio y 2 500 por cada kilo de ropa. ¿Cuál expresión da el cobro C por k kilos?', { letras: ['A', 'B', 'C', 'D'], paras: [['C = 6 000k + 2 500'], ['C = 6 000 + 2 500k'], ['C = 8 500k'], ['C = 6 000 + 2 500']] }, [
        ['Separa lo que se paga una vez de lo que se paga por cada kilo.', {}],
        ['El 6 000 se paga una vez: va solo. El 2 500 va pegado a k.', {}],
        ['A los cambia: cobraría 6 000 por cada kilo.', { luz: [0], nota: { 0: 'cambiados' } }],
        ['C multiplica todo por k: el fijo terminaría cobrándose por kilo.', { luz: [2], nota: { 2: 'fijo por kilo' } }],
        ['D no tiene letra: daría lo mismo con 1 kilo que con 10.', { luz: [3], nota: { 3: 'sin letra' } }],
        ['B es fijo más 2 500 por kilo. Con 2 kilos da 11 000.', { luz: [1], nota: { 1: 'correcta' } }, '$6\\,000 + 2\\,500 \\cdot 2 = 11\\,000$'],
      ], 'Lo fijo va solo y lo que se cobra por cada uno va pegado a la letra.'),
      xpHaz('hoja', 'Un tanque tiene 800 litros y se le sacan 25 por día. Subraya la expresión de los litros L que quedan después de d días.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['L = 800d − 25'], ['L = 25d − 800'], ['L = 800 − 25d'], ['L = 800 + 25d']], pista: 'Pruébala con d = 0 y con d = 1: ¿cuánta agua debería haber?' }, 'Empieza en 800 y cada día resta 25.')],
    cierre: 'Lo fijo va solo, lo que cambia va pegado a la letra, y la expresión se prueba con un número.',
  });

  const TA = i => String(i < 5 ? 10 + 2 * (i + 1) : 4 * (i - 4));
  const TB = i => String(i < 5 ? 6 + 3 * (i + 1) : 5 * (i - 4));
  xpAmplia('icf-ma-lineal-3', {
    conecta: 'icf-ma-lineal-2',
    desde: [
      ['Desde cero: comparar con una tabla',
        xpMira('dibujo', 'Para comparar dos planes no hace falta nada raro: una **tabla** con los dos, lado a lado, uso por uso.', { dib: comparaTabla, v: { e: 0, t: 0, n: 0, h: 0, f: 0 }, alto: 242 }, [
          ['En la lección anterior escribiste cobros como fijo más algo por cada unidad.', { e: 1 }],
          ['Para comparar dos planes, lo más sencillo es hacer una tabla.', { t: 1 }],
          ['A cobra 10 fijos y 2 por cada uso. B no tiene fijo y cobra 4 por uso.', { n: 1, f: 1 }],
          ['Con pocos usos, B es más barato: con 2 usos, 8 contra 14.', { n: 2, h: 2 }],
          ['Con 5 usos cuestan lo mismo: 20 cada uno. Ahí empatan.', { n: 5, h: 5 }],
          ['Después del empate, el que sube más rápido, B, se vuelve el más caro.', { n: 6, h: 6 }],
        ], 'Con los dos planes lado a lado se ve cuál conviene y dónde empatan.'),
        xpHaz('rejilla', 'Plan A: 6 fijos y 3 por uso. Plan B: 5 por uso. Toca las **dos** casillas donde cuestan **lo mismo**.', { f: 2, c: 5, filas: ['plan A', 'plan B'], cols: ['1', '2', '3', '4', '5'], izq: 64, celda: TB, unoAUno: true, meta: [2, 7] }, 'Con 3 usos los dos cobran 15.')],
    ],
    despues: [
      ['Más difícil: el empate que no es entero',
        xpMira('dibujo', 'A veces el empate cae en un número que **no existe** en la vida real, como 3.5 copias. Entonces se prueban los enteros.', { dib: copias, v: { a: 0, g: 0, k: 0, c: 0, d: 0, e: 0, q: '' }, alto: 226 }, [
          ['A cobra 3 000 por copia. B cobra 7 000 fijos y 1 000 por copia.', { a: 1 }],
          ['Al comienzo, B va 7 000 más caro.', { g: 1 }],
          ['Pero en cada copia B se acerca 2 000.', { k: 1 }, '$3\\,000 - 1\\,000 = 2\\,000$'],
          ['Empatarían en 3.5 copias, que no existen.', { c: 1, q: '3.5 copias no existen' }, '$7\\,000 \\div 2\\,000 = 3.5$'],
          ['Con 4 copias, A cobra 12 000 y B, 11 000: conviene B desde 4.', { d: 1, q: 'desde 4: conviene B' }, '$4 \\cdot 3\\,000 = 12\\,000 \\quad 7\\,000 + 4\\,000 = 11\\,000$'],
          ['Si el empate no es entero, prueba los enteros de cada lado.', { e: 1, q: 'prueba 3 y 4 copias' }],
        ], 'Si el empate no es entero, prueba el entero de antes y el de después.'),
        xpHaz('fichas', 'Un plan cobra 2 500 por hora. Otro cobra 7 000 fijos más 1 000 por hora. Pon el empate, redondeado, y desde qué hora entera conviene el de fijo.', { slots: fila('empate (≈ h)', 'conviene desde'), fichas: ['4.7', '5', '4', '2.8', '7'], meta: ['4.7', '5'], alto: 96, pista: 'Divide la diferencia de fijos entre lo que se acerca por hora, y prueba los enteros vecinos.' }, '$7\\,000 \\div 1\\,500 \\approx 4.7$: desde la hora 5.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Plan A: 20 000 fijos y 500 por minuto. Plan B: 1 000 por minuto, sin fijo. Ana habla 30 minutos y dice que le conviene B. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['No, porque A cobra menos por minuto.'], ['Sí, porque con 30 minutos B cuesta 30 000 y A, 35 000.'], ['Sí, porque B no tiene fijo y siempre es más barato.'], ['No, porque los planes empatan en 40 minutos.']] }, [
        ['Haz tu cuenta con los 30 minutos de Ana antes de leer los porqués.', {}],
        ['A cuesta 20 000 más 500 por 30: 35 000. B cuesta 30 000.', {}, '$20\\,000 + 15\\,000 = 35\\,000$'],
        ['B sale más barato: la respuesta es Sí, y las del No caen.', { luz: [0, 3], nota: { 0: 'es Sí', 3: 'es Sí' } }],
        ['A y D dicen datos ciertos, pero no deciden para 30 minutos.', { luz: [0, 3] }],
        ['C dice «siempre», y después de 40 minutos B sale más caro.', { luz: [2], nota: { 2: 'siempre' } }],
        ['B da la cuenta para la cantidad de Ana. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Calcula con la cantidad que se usa y desconfía del «siempre».'),
      xpHaz('hoja', 'Taller X: 30 000 fijos y 10 000 por hora. Taller Y: 18 000 por hora. Luis necesita 5 horas y dice que le conviene Y. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque Y no cobra fijo.'], ['No: con 5 horas X cobra 80 000 y Y, 90 000.'], ['Sí, porque Y siempre es más barato.'], ['No, porque X cobra más por hora.']], pista: 'Calcula lo que cobra cada taller por 5 horas antes de leer los porqués.' }, 'X: $30\\,000 + 50\\,000 = 80\\,000$; Y: $90\\,000$.')],
    cierre: 'Tabla o cruce para ver el empate; a cada lado gana uno distinto; decide con tu cantidad.',
  });
}
;
//#archivo js/explora-icf-ma-6.js
// Preicfes · Matemáticas, mundo 6 «Triángulos y Semejanza» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Recta con un rayo a g grados.
  const rayo = (v, K) => { const [x, y] = K.at(170, 150, 120, v.g); return K.l(30, 150, 310, 150, 'lm gr') + K.sec(170, 150, 50, 0, v.g, 'fa') + K.f(v.f, K.sec(170, 150, 40, v.g, 180, 'fg')) + K.l(170, 150, x, y, 'la gr') + K.t(170, 182, v.t || '', 'ta'); };
  // Triángulo con ángulos a y b en la base.
  const tri = (v, K) => { const L = 220, ta = Math.tan(v.a * Math.PI / 180), tb = Math.tan(v.b * Math.PI / 180), h = L / (1 / ta + 1 / tb), x = h / ta, A = [60, 160], B = [280, 160], C = [60 + x, 160 - h]; return K.p([A, B, C], 'fn') + K.ang(A, B, C, 26, `${Math.round(v.a)}°`, 'fa') + K.ang(B, A, C, 26, `${Math.round(v.b)}°`, 'fg') + K.f(v.f, K.ang(C, A, B, 22, `${Math.round(180 - v.a - v.b)}°`, 'ff')) + K.t(170, 192, v.t || '', 'ta'); };
  // Tres varillas.
  const vara = (v, K) => [[v.a, 'fa'], [v.b, 'fg'], [v.c, 'ff']].map(([n, c], i) => K.r(50, 30 + i * 40, n * 18, 24, c, 2) + K.t(42, 47 + i * 40, Math.round(n), 's tm', 'end')).join('') + K.t(170, 170, v.t || '', 'ta');
  // Cuadrados sobre los lados: 3, 4 y 5.
  const pit = (v, K) => { const u = v.u, x = 130, y = 130; return K.p([[x, y], [x + 4 * u, y], [x, y - 3 * u]], 'fn') + K.f(v.p, K.r(x - 3 * u, y - 3 * u, 3 * u, 3 * u, 'fa', 0) + K.t(x - 1.5 * u, y - 1.5 * u + 5, '9')) + K.f(v.q, K.r(x, y, 4 * u, 4 * u, 'fg', 0) + K.t(x + 2 * u, y + 2 * u + 5, '16')) + K.f(v.r, K.p([[x, y - 3 * u], [x + 4 * u, y], [x + 7 * u, y - 4 * u], [x + 3 * u, y - 7 * u]], 'ff') + K.t(x + 3.5 * u, y - 3.5 * u + 5, '25')) + K.t(170, 216, v.t || '', 'ta'); };
  // Dos triángulos semejantes: palo y árbol.
  const som = (v, K) => K.l(20, 160, 320, 160, 'lm') + K.p([[50, 160], [50 + 2 * 9, 160], [50, 160 - 9 * 5]], 'fa') + K.t(40, 144, '5', 's tm', 'end') + K.t(60, 178, '2', 's tm') + K.p([[150, 160], [150 + 2 * 9 * v.k, 160], [150, 160 - 9 * 5 * v.k]], 'fg') + K.t(150 + 9 * v.k, 178, Math.round(2 * v.k), 's tm') + K.f(v.f, K.t(144, 160 - 22 * v.k, Math.round(5 * v.k), 's tg', 'end')) + K.t(250, 24, v.t || '', 'ta');
  // Cuadrado k × k.
  const cuad = (v, K) => { const n = Math.round(v.k), u = 24; let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += K.r(170 + (i - n / 2) * u, 24 + j * u, u - 1, u - 1, 'fa', 1); return s + K.t(170, 186, v.t || '', 'ta'); };
  // Triángulo rectángulo con θ a la izquierda.
  const rec = (v, K) => { const x = 70, y = 150, b = 40 * v.e, h = 30 * v.e; return K.p([[x, y], [x + b, y], [x + b, y - h]], 'fn') + K.l(x, y, x + b, y, 'lg gr') + K.l(x + b, y, x + b, y - h, 'lf gr') + K.l(x, y, x + b, y - h, 'la gr') + K.t(x + 24, y - 6, 'θ', 's') + K.f(v.f, K.t(x + b / 2, y + 18, `ady ${4 * Math.round(v.e)}`, 's tg') + K.t(x + b + 8, y - h / 2, `op ${3 * Math.round(v.e)}`, 's tf', 'start') + K.t(x + b / 2 - 14, y - h / 2 - 8, `hip ${5 * Math.round(v.e)}`, 's ta', 'end')) + K.t(170, 190, v.t || '', 'ta'); };

  const lim = x => Math.max(0, Math.min(1, x));
  // El cuadrado de 20 menos el de 12: lo que queda se acomoda en un cuadrado de 16 por 16.
  const restaCuadrados = (v, K) => {
    let h = K.p([[30, 150], [78, 150], [30, 86]], 'fn') + K.r(30, 141, 9, 9, 'fn', 0) +
      K.f(v.e, K.l(30, 86, 78, 150, 'la gr') + K.l(30, 150, 78, 150, 'lg gr') + K.t(54, 169, '12', 's tg') + K.t(60, 112, '20', 's ta', 'start')) +
      K.f(v.d, K.l(30, 86, 30, 150, 'lf gr')) + K.t(22, 123, v.d > 0.5 ? '16' : '?', v.d > 0.5 ? 'b tf' : 'b', 'end');
    h += K.f(v.a * (1 - lim(v.d * 2)), K.r(170, 30, 140, 140, 'fa', 3));
    const L = [[170, 30], [310, 30], [310, 86], [226, 86], [226, 170], [170, 170]], S = [[184, 44], [296, 44], [296, 156], [240, 156], [240, 156], [184, 156]];
    h += K.f(v.c, K.p(L.map((q, i) => [K.lerp(q[0], S[i][0], v.d), K.lerp(q[1], S[i][1], v.d)]), 'ff'));
    h += K.f(v.b * (1 - lim(v.d * 2)), K.r(226, 86, 84, 84, 'fg', 0) + K.t(268, 134, '144', 'b'));
    let rejilla = '';
    for (let k = 1; k < 16; k++) rejilla += K.l(184 + 7 * k, 44, 184 + 7 * k, 156, 'lr') + K.l(184, 44 + 7 * k, 296, 44 + 7 * k, 'lr');
    h += K.f(lim(v.d * 5 - 4), rejilla) + (v.d > 0.8 ? K.r(216, K.lerp(64, 106, v.d) - 18, 48, 25, 'fc', 6) : '') + K.f(v.c, K.t(240, K.lerp(64, 106, v.d), '256', 'b'));
    return h + K.t(240, 20, v.t, 'ta') + K.f(lim(v.d * 2 - 1), K.t(240, 188, 'lado 16', 'tf'));
  };
  // El triángulo 3, 4, 5 que crece diez veces: primero un lado (se deforma) y luego los otros.
  const familia = (v, K) => {
    const u = 3.4, x = 40, y = 160, alto = 3 * v.a * u, ancho = 4 * v.b * u, igual = Math.abs(v.a - v.b) < 0.01;
    let h = K.p([[x, y], [x + ancho, y], [x, y - alto]], igual ? 'fa' : 'fn d') + K.l(x, y, x, y - alto, 'la gr') + K.l(x, y, x + ancho, y, 'lg gr');
    h += K.f(v.e, K.t(x - 8, y - alto / 2 + 3, Math.round(3 * v.a), 'ta', 'end') + K.t(x + ancho / 2, y + 19, Math.round(4 * v.b), 'tg') +
      (igual ? K.t(x + ancho / 2 + 10, y - alto / 2 - 5, Math.round(5 * v.a), '', 'start') : ''));
    h += K.f(v.q, K.r(x, y - 9, 9, 9, 'fn', 0) + K.t(262, 34, '900 + 1 600', 'ta') + K.t(262, 56, '= 2 500 ✓', 'to'));
    return h + K.f(v.f, VV.chip(262, 104, '5, 12, 13', 'fg') + K.p([[244, 142], [280, 142], [280, 127]], 'fg') + VV.chip(262, 164, '8, 15, 17', 'ff') + K.p([[240, 204], [285, 204], [285, 180]], 'ff'));
  };
  // Tales: tres paralelas parten dos rectas; los trozos están a escala (4 y 6, 10 y 15).
  const tales = (v, K) => {
    let h = '';
    for (const y of [44, 76, 124]) h += K.l(16, y, 322, y, v.f > 0.5 ? 'la gr' : 'lm') + K.f(v.f, K.pl([[300, y - 5], [308, y], [300, y + 5]], 'la gr'));
    h += K.l(48.3, 34.4, 65.7, 133.6, 'lm') + K.l(87, 38.4, 300, 129.6, 'lm');
    h += K.f(v.a, K.l(50, 44, 55.6, 76, 'la gr') + K.l(55.6, 76, 64, 124, 'lg gr') + K.t(42, 65, '4', 'ta', 'end') + K.t(48, 105, '6', 'tg', 'end'));
    h += K.f(v.b, VV.chip(70, 162, '6 = 4 × 1.5', 'fc'));
    h += K.f(v.c, K.l(100, 44, 174.8, 76, 'la gr') + K.t(147, 57, '10', 'ta', 'start') + K.t(242, 96, v.d > 0.5 ? '15' : '?', 'tg', 'start'));
    h += K.f(v.d, K.l(174.8, 76, 287, 124, 'lg gr') + VV.chip(250, 162, '15 = 10 × 1.5', 'fc'));
    return h + K.f(v.f, VV.chip(220, 20, 'teorema de Tales', 'fa'));
  };
  // Mirar la punta de un cerro desde 60 m: con la tangente sale la altura, sin subir.
  const cerro = (v, K) => {
    let h = VV.suelo(170, 14, 328) + K.p([[150, 170], [256, 19], [322, 170]], 'fc') + K.c(32, 150, 6, 'fa') + K.l(32, 156, 32, 164, 'la') + K.l(32, 164, 27, 170, 'la') + K.l(32, 164, 37, 170, 'la');
    h += K.f(v.a, K.l(40, 170, 40 + 216 * v.a, 170 - 151 * v.a, v.e > 0.5 ? 'lf gr' : 'la gr') + K.cota(40, 186, 256, 186, '60 m', 'tg'));
    h += K.f(v.b, K.sec(40, 170, 34, 0, 35, 'fa') + K.t(86, 160, 'θ', 's') + VV.chip(88, 50, 'tan θ = 0.7', 'fa'));
    h += K.f(v.c, K.l(256, 170, 256, 19, 'lm d') + K.r(246, 160, 10, 10, 'fn', 0) + K.f(v.d, K.l(256, 170, 256, 170 - 151 * v.d, 'lg gr')) +
      K.t(248, 138, v.d > 0.02 ? `h = ${Math.round(42 * v.d)} m` : 'h = ?', 'tg', 'end'));
    return h + (v.q ? VV.chip(88, 84, v.q, 'fg') : '') + K.f(v.e, K.t(124, 22, 'con la hipotenusa: seno', 'tf'));
  };

  xpLec('icf-ma-forma-1', [
    ['Media vuelta',
      xpMira('dibujo', 'Empecemos por la idea: dos ángulos vecinos sobre una recta completan **180°**.', { dib: rayo, v: { g: 60, f: 0, t: '' }, alto: 194 }, [
        ['Un rayo sobre la recta abre sesenta grados.', { t: '60°' }],
        ['El que falta completa la media vuelta.', { f: 1, t: '60° + 120°' }, '$180 - 60 = 120$'],
        ['Si el rayo se abre, el vecino se cierra.', { g: 110, t: '110° + 70°' }, '$180 - 110 = 70$'],
        ['En la mitad, los dos miden noventa.', { g: 90, t: '90° + 90°' }],
        ['Al cruzarse dos rectas, los de enfrente son iguales.', {}],
      ], 'Vecinos: suman 180°. Opuestos: iguales.'),
      xpHaz('dibujo', 'Gira el rayo hasta que el vecino mida **45°**.', { dib: (v, K) => rayo({ g: v.g, f: 1 }, K), v: { g: 60 }, metas: { g: 135 }, alto: 250, manijas: [{ k: 'g', min: 15, max: 165, paso: 15, et: 'ángulo' }], lee: v => `$180 - ${v.g} = ${180 - v.g}$`, dice: () => 'Los dos llenan media vuelta.' }, '$180 - 45 = 135$.')],
    ['Tres ángulos',
      xpMira('dibujo', 'Segunda idea: los tres ángulos de un triángulo suman **180°**.', { dib: tri, v: { a: 60, b: 50, f: 0, t: '' }, alto: 200 }, [
        ['Uno mide sesenta y otro, cincuenta.', {}],
        ['El tercero completa media vuelta.', { f: 1, t: '60 + 50 + 70' }, '$180 - 110 = 70$'],
        ['Si cambia uno, los otros se acomodan.', { a: 40, t: '40 + 50 + 90' }, '$180 - 90 = 90$'],
        ['Nunca se pasa ni falta.', { a: 50, b: 50, t: '50 + 50 + 80' }],
        ['El exterior de una punta suma los otros dos.', {}],
      ], 'Interiores: 180°. Exterior: la suma de los dos lejanos.'),
      xpHaz('fichas', 'En un triángulo, dos ángulos miden 35° y 85°. Pon el tercero y el exterior que está junto a él.', { slots: fila('tercero', 'su exterior'), fichas: ['60', '120', '50', '95', '145'], meta: ['60', '120'], alto: 96, pista: 'El exterior es vecino del tercero, o la suma de los otros dos.' }, '$180 - 120 = 60$ y $35 + 85 = 120$.')],
    ['¿Cierra?',
      xpMira('dibujo', 'Tercera idea: un lado no puede ser tan largo como **los otros dos juntos**.', { dib: vara, v: { a: 5, b: 4, c: 6, t: '' }, alto: 182 }, [
        ['Cinco y cuatro juntas hacen nueve.', { t: '5 + 4 = 9' }],
        ['La de seis es menor que nueve: cierra.', { t: '6 < 9: cierra' }],
        ['Con diez, las otras no la alcanzan.', { c: 10, t: '10 > 9: no cierra' }],
        ['Con nueve queda una línea, sin triángulo.', { c: 9, t: '9 = 9: no cierra' }],
        ['Y con una muy corta la de cinco y la de cuatro no se juntan.', { c: 1, t: '4 + 1 = 5: no cierra' }],
      ], 'El tercer lado va entre la resta y la suma de los otros.'),
      xpHaz('fichas', 'Dos lados miden 8 y 3. Pon el entero más corto y el más largo que sirven.', { slots: fila('más corto', 'más largo'), fichas: ['6', '10', '5', '11', '3'], meta: ['6', '10'], alto: 96, pista: 'Más que la resta y menos que la suma.' }, 'Entre 5 y 11, sin tocarlos: de 6 a 10.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un triángulo isósceles tiene dos lados de 4 y 9. Pon el lado que se repite y el perímetro.', { slots: fila('se repite', 'perímetro'), fichas: ['9', '22', '4', '17', '13'], meta: ['9', '22'], alto: 96, pista: 'Prueba si 4, 4 y 9 cierra.' }, '4, 4 y 9 no cierra: es 9, 9 y 4, que suma 22.')],
  ], 'Media vuelta, tres ángulos y el largo que cierra.');

  // Pitágoras sobre la figura (spec 2026-12-03-ma-interactiva): el plano de un constructor. Se estira un cuadrado, se sube un
  // poste, se tiende una cinta y se busca dónde cae la punta de un árbol.
  const cuadr = (K, x, y, n, u, cls) => { let s = K.r(x, y - n * u, n * u, n * u, cls, 0); for (let i = 1; i < n; i++) s += K.l(x + i * u, y - n * u, x + i * u, y, 'lr') + K.l(x, y - i * u, x + n * u, y - i * u, 'lr'); return s; };
  const esc = (K, x, y, sx = 1) => K.pl([[x + sx * 9, y], [x + sx * 9, y - 9], [x, y - 9]], 'lm');
  const junta = (v, K) => cuadr(K, 14, 176, 6, 10, 'fg') + K.t(44, 150, '36', 'b') + cuadr(K, 84, 176, 8, 10, 'fg') + K.t(124, 142, '64', 'b') + K.t(79, 192, '+', 'b tm')
    + cuadr(K, 186, 176, v.x, 10, v.x === 10 ? 'fo' : 'fa') + K.t(186 + v.x * 5, 192, `${v.x} × ${v.x} = ${v.x * v.x}`, 's ta') + K.t(175, 192, '=', 'b tm');
  const poste = (v, K) => {
    const x = 70, y = 178, u = 13, T = [x, y - v.h * u], E = [x + 9 * u, y], c = Math.hypot(9, v.h), da = v.h === 12;
    return K.l(20, y, 320, y, 'gr') + `<line class="xl la" x1="${x}" y1="${y}" x2="${x}" y2="${K.n(T[1])}" style="stroke-width:6"/>` + K.l(T[0], T[1], E[0], E[1], da ? 'lo gr' : 'lg d') + esc(K, x, y)
      + K.p([[E[0] - 5, y], [E[0] + 5, y], [E[0], y - 10]], 'fz') + K.cota(x, y + 9, E[0], y + 9, '9 m') + K.t((T[0] + E[0]) / 2 + 12, (T[1] + E[1]) / 2 - 6, `${c.toFixed(1)} m`, da ? 'to' : 'tg', 'start') + K.t(300, 26, 'cable: 15 m', 's tm', 'end');
  };
  const parque = (v, K) => {
    const x = 44, y = 178, u = 17, d = [12 / 15, 9 / 15], P = [x + v.l * u * d[0], y - v.l * u * d[1]];
    let s = K.r(x, y - 9 * u, 12 * u, 9 * u, 'fo', 4);
    for (let i = 1; i < 12; i++) s += K.l(x + i * u, y - 9 * u, x + i * u, y, 'lr');
    for (let j = 1; j < 9; j++) s += K.l(x, y - j * u, x + 12 * u, y - j * u, 'lr');
    return s + K.t(x + 6 * u, y + 17, '12 m', 's tm') + K.t(x - 8, y - 4.5 * u, '9 m', 's tm', 'end') + K.l(x, y, P[0], P[1], 'la gr') + K.c(x, y, 5, 'fG') + K.c(x + 12 * u, y - 9 * u, 5, 'fG');
  };
  const arbol = (v, K) => {
    const x = 60, y = 150, u = 14, Q = [x, y - 5 * u], h = Math.hypot(5, v.x), T = [x + v.x * 13 / h * u, y - 5 * u + 5 * 13 / h * u], da = v.x === 12;
    return K.l(20, y, 320, y, 'gr') + `<line class="xl lg" x1="${x}" y1="${y}" x2="${x}" y2="${Q[1]}" style="stroke-width:7"/>` + `<line class="xl ${da ? 'lo' : 'lg'}" x1="${x}" y1="${Q[1]}" x2="${K.n(T[0])}" y2="${K.n(T[1])}" style="stroke-width:5"/>`
      + K.c(T[0], T[1], 9, 'fo') + esc(K, x, y) + K.t(x - 10, y - 2.5 * u + 4, '5 m', 's tm', 'end') + K.t((x + T[0]) / 2 + 10, (Q[1] + T[1]) / 2 - 8, '13 m', 's tg', 'start') + K.l(x, y + 12, x + v.x * u, y + 12, 'la') + K.t(x + v.x * u / 2, y + 28, `${v.x} m`, 's ta');
  };

  xpLec('icf-ma-forma-2', [
    ['Cuadrados sobre los lados',
      xpMira('dibujo', 'Empecemos por la idea: en un triángulo **rectángulo**, dos cuadrados llenan el tercero.', { dib: pit, v: { u: 15, p: 0, q: 0, r: 0, t: '' }, alto: 224 }, [
        ['Los catetos miden tres y cuatro.', {}],
        ['El cuadrado sobre el de tres tiene nueve.', { p: 1 }, '$3^2 = 9$'],
        ['El cuadrado sobre el de cuatro, dieciséis.', { q: 1 }, '$4^2 = 16$'],
        ['Juntos llenan el de la hipotenusa: veinticinco.', { r: 1 }, '$9 + 16 = 25$'],
        ['Entonces la hipotenusa mide cinco.', { t: '3, 4 y 5' }, '$5^2 = 25$'],
      ], 'Hipotenusa al cuadrado = suma de los catetos al cuadrado.'),
      xpHaz('dibujo', 'Los catetos miden **6** y **8**: sus cuadrados tienen 36 y 64 casillas. Estira el cuadrado de la **hipotenusa** hasta que tenga tantas como los dos juntos.', { dib: junta, v: { x: 3 }, metas: { x: 10 }, alto: 200,
        manijas: [{ k: 'x', min: 2, max: 14, paso: 1, cara: 'xy', en: v => [186 + v.x * 10, 176 - v.x * 10], de: (x, y) => ((x - 186) + (176 - y)) / 20 }],
        lee: v => `$36 + 64 = 100$ y tu cuadrado tiene $${v.x * v.x}$`, dice: () => 'Busca el número que multiplicado por sí mismo da 100.' }, '$36 + 64 = 100 = 10^2$: la hipotenusa mide 10.')],
    ['Falta un cateto',
      xpMira('dibujo', 'Segunda idea: para un **cateto** se resta.', { dib: restaCuadrados, v: { e: 0, a: 0, b: 0, c: 0, d: 0, t: '' }, alto: 196 }, [
        ['La hipotenusa mide veinte y un cateto, doce.', { e: 1 }],
        ['El cuadrado grande tiene cuatrocientos.', { a: 1, t: '400' }, '$20^2 = 400$'],
        ['El del cateto, ciento cuarenta y cuatro.', { b: 1, t: '400 y 144' }, '$12^2 = 144$'],
        ['Lo que falta para llenar el grande.', { c: 1, t: '400 − 144 = 256' }, '$400 - 144 = 256$'],
        ['Y el cateto mide dieciséis.', { d: 1, t: '256 = 16 · 16' }, '$16^2 = 256$'],
      ], 'Hipotenusa: suma. Cateto: resta.'),
      xpHaz('dibujo', 'Un cable de **15 m** baja de la punta de un poste hasta una estaca que está a **9 m** del pie. Sube la punta del poste hasta que el cable quede justo.', { dib: poste, v: { h: 4 }, metas: { h: 12 }, alto: 204,
        manijas: [{ k: 'h', min: 2, max: 12.5, paso: 0.5, cara: 'v', en: v => [70, 178 - v.h * 13], de: (x, y) => (178 - y) / 13 }],
        lee: v => `$9^2 + ${v.h}^2 = ${Math.round((81 + v.h * v.h) * 100) / 100}$ y $15^2 = 225$`, dice: () => 'Al cuadrado del cable quítale el del cateto que conoces.' }, '$225 - 81 = 144 = 12^2$: el poste mide 12 m.')],
    ['Familias y atajos',
      xpMira('dibujo', 'Tercera idea: los múltiplos de una **familia** también sirven.', { dib: familia, v: { a: 1, b: 1, e: 0, q: 0, f: 0 }, alto: 210 }, [
        ['Toma tres, cuatro y cinco.', { e: 1 }],
        ['Multiplica por diez el primero.', { a: 10 }],
        ['Y los otros dos también.', { b: 10 }],
        ['Sigue siendo rectángulo: se agrandó parejo.', { q: 1 }, '$900 + 1\\,600 = 2\\,500$'],
        ['Otras familias: 5, 12, 13 y 8, 15, 17.', { f: 1 }],
      ], 'Reconoce 3-4-5, 5-12-13, 8-15-17 y sus múltiplos.'),
      xpHaz('dibujo', 'Un parque mide **12 m** por **9 m**. Tiende la cinta desde una esquina hasta la opuesta y mira cuánto mide.', { dib: parque, v: { l: 2 }, metas: { l: 15 }, alto: 204,
        manijas: [{ k: 'l', min: 1, max: 15, paso: 1, cara: 'xy', en: v => [44 + v.l * 17 * 0.8, 178 - v.l * 17 * 0.6], de: (x, y) => ((x - 44) * 0.8 + (178 - y) * 0.6) / 17 }],
        lee: v => `cinta: $${v.l}$ m · por las orillas: $12 + 9 = 21$ m`, dice: () => 'Llévala hasta la esquina de enfrente.' }, 'Es la familia 3-4-5 por tres: la diagonal mide 15 y ahorra $21 - 15 = 6$ m.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un árbol se quiebra a **5 m** del suelo y la parte caída mide **13 m**. Arrastra por el suelo hasta que la punta toque justo ahí.', { dib: arbol, v: { x: 4 }, metas: { x: 12 }, alto: 190,
        manijas: [{ k: 'x', min: 2, max: 16, paso: 1, cara: 'h', en: v => [60 + v.x * 14, 162], de: x => (x - 60) / 14 }],
        lee: v => `$5^2 + ${v.x}^2 = ${25 + v.x * v.x}$ y $13^2 = 169$`, dice: () => 'La parte caída es la hipotenusa: aquí se resta.' }, '$169 - 25 = 144 = 12^2$: la punta cae a 12 m del pie. El árbol medía $5 + 13 = 18$ m.')],
  ], 'Dos cuadrados llenan el tercero: suma o resta.');

  xpLec('icf-ma-forma-3', [
    ['Misma forma',
      xpMira('dibujo', 'Empecemos por la idea: en figuras **semejantes** todo crece por el mismo número.', { dib: som, v: { k: 1, f: 0, t: '' }, alto: 190 }, [
        ['Un palo de 5 da una sombra de 2.', {}],
        ['Un poste da una sombra de 6: el triple.', { k: 3, t: 'sombra × 3' }, '$6 \\div 2 = 3$'],
        ['El Sol llega igual: los ángulos no cambian.', {}],
        ['Entonces la altura también es el triple.', { f: 1, t: 'altura × 3' }, '$5 \\cdot 3 = 15$'],
        ['No se suma: se multiplica.', {}],
      ], 'Halla por cuánto creció un lado y úsalo en los demás.'),
      xpHaz('fichas', 'Dos triángulos son semejantes: 5, 7 y 9; y 20, ?, ?. Pon los otros dos.', { slots: fila('el de 7', 'el de 9'), fichas: ['28', '36', '22', '24', '35'], meta: ['28', '36'], alto: 96, pista: 'Mira por cuánto se multiplicó el 5.' }, 'Por 4: $7 \\cdot 4 = 28$ y $9 \\cdot 4 = 36$.')],
    ['Paralelas',
      xpMira('dibujo', 'Segunda idea: las **paralelas** parten dos rectas en la misma razón.', { dib: tales, v: { a: 0, b: 0, c: 0, d: 0, f: 0 }, alto: 184 }, [
        ['En una recta los trozos miden 4 y 6.', { a: 1 }],
        ['El segundo es uno y medio veces el primero.', { b: 1 }, '$6 \\div 4 = 1.5$'],
        ['En la otra recta, el primero mide 10.', { c: 1 }],
        ['El segundo guarda la razón.', { d: 1 }, '$10 \\cdot 1.5 = 15$'],
        ['A eso se le llama teorema de Tales.', { f: 1 }],
      ], 'Tales: la razón entre los trozos es la misma.'),
      xpHaz('fichas', 'Los trozos de una recta miden 3 y 12; en la otra, el primero mide 5. Pon la razón y el segundo trozo.', { slots: fila('razón', 'segundo'), fichas: ['4', '20', '14', '9', '15'], meta: ['4', '20'], alto: 96, pista: 'Divide el segundo entre el primero.' }, '$12 \\div 3 = 4$ y $5 \\cdot 4 = 20$.')],
    ['Al escalar',
      xpMira('dibujo', 'Tercera idea: si los lados crecen por k, el **área** crece por k².', { dib: cuad, v: { k: 1, t: '' }, alto: 196 }, [
        ['Un cuadrado de lado uno: una baldosa.', { t: 'lado 1: 1' }],
        ['Con el lado doble, cuatro baldosas.', { k: 2, t: 'lado 2: 4' }, '$2^2 = 4$'],
        ['Con el triple, nueve.', { k: 3, t: 'lado 3: 9' }, '$3^2 = 9$'],
        ['Un cubo crece con el factor al cubo.', {}, '$3^3 = 27$'],
        ['El perímetro crece igual que el lado.', {}],
      ], 'Largo: k. Área: k². Volumen: k³.'),
      xpHaz('fichas', 'Una maqueta crece por 5. Pon por cuánto se multiplican su pintura y su volumen.', { slots: fila('pintura', 'volumen'), fichas: ['25', '125', '5', '10', '15'], meta: ['25', '125'], alto: 96, pista: 'La pintura cubre superficie.' }, '$5^2 = 25$ y $5^3 = 125$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En un plano 1 : 50 una sala mide 8 cm por 6 cm. Pon su largo real en metros y su área real en m².', { slots: fila('largo (m)', 'área (m²)'), fichas: ['4', '12', '24', '3', '48'], meta: ['4', '12'], alto: 96, pista: 'Cada centímetro son 50 cm: medio metro.' }, '8 cm son 4 m y 6 cm son 3 m: $4 \\cdot 3 = 12$.')],
  ], 'Un mismo factor para los lados; su cuadrado para el área.');

  xpLec('icf-ma-forma-4', [
    ['Tres nombres',
      xpMira('dibujo', 'Empecemos por la idea: los lados se nombran **desde θ**.', { dib: rec, v: { e: 3, f: 0, t: '' }, alto: 198 }, [
        ['Este es el ángulo desde el que miramos.', {}],
        ['El cateto de enfrente es el opuesto; el que lo toca, el adyacente.', { f: 1 }],
        ['La hipotenusa está frente al ángulo recto.', {}],
        ['Seno: opuesto sobre hipotenusa.', { t: 'sen θ = 9/15' }, '$\\tfrac{9}{15} = 0.6$'],
        ['Coseno: adyacente sobre hipotenusa.', { t: 'cos θ = 12/15' }, '$\\tfrac{12}{15} = 0.8$'],
        ['Tangente: opuesto sobre adyacente.', { t: 'tan θ = 9/12' }, '$\\tfrac{9}{12} = 0.75$'],
      ], 'Seno op/hip, coseno ady/hip, tangente op/ady.'),
      xpHaz('fichas', 'Opuesto 8, adyacente 6, hipotenusa 10. Pon el seno y la tangente.', { slots: fila('sen', 'tan'), fichas: ['8/10', '8/6', '6/10', '6/8', '10/8'], meta: ['8/10', '8/6'], alto: 96, pista: 'El seno lleva abajo la hipotenusa; la tangente, el adyacente.' }, 'sen = 8/10 y tan = 8/6.')],
    ['Solo importa el ángulo',
      xpMira('dibujo', 'Segunda idea: al agrandar el triángulo la **razón** no cambia.', { dib: rec, v: { e: 1, f: 0, t: '' }, alto: 198 }, [
        ['Uno pequeño: opuesto 3 e hipotenusa 5.', { f: 1, t: '3/5 = 0.6' }],
        ['Al doble: seis y diez.', { e: 2, t: '6/10 = 0.6' }],
        ['Al triple: nueve y quince.', { e: 3, t: '9/15 = 0.6' }],
        ['Los lados cambian; el seno, no.', {}],
        ['Por eso basta saber el ángulo para saber la razón.', {}],
      ], 'Cada ángulo tiene su seno, su coseno y su tangente.'),
      xpHaz('fichas', 'La tangente de un ángulo es 3/4. Si el adyacente mide 20, pon el opuesto y la hipotenusa.', { slots: fila('opuesto', 'hipotenusa'), fichas: ['15', '25', '19', '35', '12'], meta: ['15', '25'], alto: 96, pista: 'Todo creció por cinco.' }, 'Por 5: 15, 20 y 25.')],
    ['Medir sin llegar',
      xpMira('dibujo', 'Tercera idea: con un **ángulo** y un lado se halla otro.', { dib: cerro, v: { a: 0, b: 0, c: 0, d: 0, e: 0, q: '' }, alto: 208 }, [
        ['Desde sesenta metros se mira la punta de un cerro.', { a: 1 }],
        ['La tangente de ese ángulo es 0.7.', { b: 1 }],
        ['Altura sobre distancia es la tangente.', { c: 1, q: 'h ÷ 60 = 0.7' }, '$\\tfrac{h}{60} = 0.7$'],
        ['Entonces la altura es distancia por tangente.', { d: 1, q: 'h = 60 · 0.7' }, '$60 \\cdot 0.7 = 42$'],
        ['Si tienes la hipotenusa, usa el seno.', { e: 1 }],
      ], 'Escoge la razón que une lo que tienes con lo que buscas.'),
      xpHaz('fichas', 'Una rampa de 12 m forma 30° con el piso (seno 0.5). Pon la altura que sube y la de una de 20 m igual de inclinada.', { slots: fila('de 12 m', 'de 20 m'), fichas: ['6', '10', '24', '12', '15'], meta: ['6', '10'], alto: 96, pista: 'La rampa es la hipotenusa.' }, '$12 \\cdot 0.5 = 6$ y $20 \\cdot 0.5 = 10$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A 40 m de un edificio se ve el techo a 45° (tangente 1), con los ojos a 1.5 m del piso. Pon lo que sube desde los ojos y la altura total.', { slots: fila('desde los ojos', 'total'), fichas: ['40', '41.5', '38.5', '45', '60'], meta: ['40', '41.5'], alto: 96, pista: 'Falta sumar la altura de los ojos.' }, '$40 \\cdot 1 = 40$ y $40 + 1.5 = 41.5$.')],
  ], 'Nombra los lados desde θ y escoge la razón.');
}
;
//#archivo js/explora-icf-ma-6-pasos.js
// Preicfes · Matemáticas, mundo 6 «Triángulos y Semejanza», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es un
// ángulo, el cuadrado y la raíz, los nombres del triángulo rectángulo, la misma forma con otro tamaño y dividir dos lados, hasta las
// trampas que más salen (paralelas, Pitágoras escondido, el trozo en lugar del lado, k frente a k², la razón mal escogida).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const nombre = g => (g < 89.5 ? 'agudo' : g < 90.5 ? 'recto' : g < 179.5 ? 'obtuso' : 'llano');
  // Ángulo de g grados con vértice en (170, 150).
  const angulo = (v, K) => {
    const [x, y] = K.at(170, 150, 120, v.g);
    return K.l(170, 150, 300, 150, 'lm gr') + K.sec(170, 150, 40, 0, v.g, 'fa') + K.l(170, 150, x, y, 'la gr') + K.c(170, 150, 4, 'fk') +
      K.t(310, 40, `${Math.round(v.g)}°`, 'b', 'end') + K.t(310, 62, v.n ? nombre(v.g) : '', 'ta', 'end') + K.t(170, 182, v.t || '', 's tm');
  };
  // Dos paralelas cortadas por una recta a 65°: k = 1 un ángulo, 2 su copia abajo, 3 los opuestos, 4 los vecinos.
  const PA = [150, 60], PB = [150 - 70 / Math.tan(65 * Math.PI / 180), 130];
  const paralelas = (v, K) => {
    const [x1, y1] = K.at(PA[0], PA[1], 50, 65), [x2, y2] = K.at(PB[0], PB[1], 50, 245);
    let h = K.l(30, 60, 310, 60, 'lm gr') + K.l(30, 130, 310, 130, 'lm gr') + K.l(x1, y1, x2, y2, 'la gr');
    for (const [P, on] of [[PA, v.k >= 1], [PB, v.k >= 2]]) {
      if (on) h += K.sec(P[0], P[1], 20, 0, 65, 'fg');
      if (v.k >= 3 && P === PA) h += K.sec(P[0], P[1], 20, 180, 245, 'fg');
      if (v.k >= 3 && P === PB) h += K.sec(P[0], P[1], 20, 180, 245, 'fg');
      if (v.k >= 4) h += K.sec(P[0], P[1], 20, 65, 180, 'ff') + K.sec(P[0], P[1], 20, 245, 360, 'ff');
    }
    return h + K.t(170, 178, v.t || '', 'ta') + (v.k >= 1 ? K.t(310, 24, '65°', 's tg', 'end') : '') + (v.k >= 4 ? K.t(310, 44, '115°', 's tf', 'end') : '');
  };
  // Cuadrado de k × k baldosas.
  const cuadro = (v, K) => {
    const n = Math.round(v.k), u = 22; let s = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += K.r(120 - n * u / 2 + i * u, 20 + j * u, u - 2, u - 2, 'fa', 2);
    return s + K.t(250, 80, v.t || '', 'ta', 'start');
  };
  // Triángulo rectángulo: catetos 160 × 90, ángulo recto abajo a la derecha.
  const rectangulo = (v, K) => {
    const A = [70, 150], B = [230, 150], C = [230, 60];
    return K.p([A, B, C], 'fn') + K.r(218, 138, 12, 12, 'fn', 0) +
      (v.c ? K.l(A[0], A[1], B[0], B[1], 'lg gr') + K.l(B[0], B[1], C[0], C[1], 'lg gr') + K.t(150, 170, 'cateto', 's tg') + K.t(240, 110, 'cateto', 's tg', 'start') : '') +
      (v.h ? K.l(A[0], A[1], C[0], C[1], 'lf gr') + K.t(134, 92, 'hipotenusa', 's tf', 'end') : '') + K.t(170, 28, v.t || '', 'ta');
  };
  // Techo isósceles de lados 10 y base 12 (u = 12), con la altura.
  const techo = (v, K) => {
    const u = 12, A = [170 - 6 * u, 160], B = [170 + 6 * u, 160], C = [170, 160 - 8 * u];
    return K.p([A, B, C], 'fa') + K.t(130, 104, '10', 's', 'end') + K.t(210, 104, '10', 's', 'start') +
      (v.a ? K.l(170, 160, 170, C[1], 'lg gr') + K.r(170, 148, 12, 12, 'fn', 0) + K.t(134, 178, '6', 's tm') + K.t(206, 178, '6', 's tm') : K.t(170, 178, '12', 's tm')) +
      (v.hh ? K.t(178, 120, v.hh, 's tg', 'start') : '') + K.t(296, 40, v.t || '', 'ta', 'end');
  };
  // Dos fotos: la de 2 × 3 y otra de w × h (u = 20), con una cara adentro.
  const foto = (v, K) => {
    const u = 20, cara = (x, y, w, h) => `<ellipse class="xf fg" cx="${K.n(x + w / 2)}" cy="${K.n(y + h * 0.45)}" rx="${K.n(w * 0.28)}" ry="${K.n(h * 0.28)}"/>`;
    const fw = v.w * u, fh = v.h * u;
    return K.r(30, 190 - 3 * u, 2 * u, 3 * u, 'fc', 2) + cara(30, 190 - 3 * u, 2 * u, 3 * u) + K.t(50, 204, '2 × 3', 's tm') +
      K.r(120, 190 - fh, fw, fh, 'fc', 2) + cara(120, 190 - fh, fw, fh) + K.t(120 + fw / 2, 204, `${String(Math.round(v.w * 10) / 10)} × ${String(Math.round(v.h * 10) / 10)}`, 's tm') + K.t(320, 24, v.t || '', 'ta', 'end');
  };
  // Triángulo con una paralela a la base que corta un tercio desde la punta.
  const encaje = (v, K) => {
    const A = [170, 20], B = [50, 170], C = [290, 170], D = [A[0] + (B[0] - A[0]) / 3, A[1] + 50], E = [A[0] + (C[0] - A[0]) / 3, A[1] + 50];
    return K.p([A, B, C], 'fn') + K.f(v.p, K.p([A, D, E], 'fa')) + K.l(D[0], D[1], E[0], E[1], 'lg gr') +
      (v.l ? K.t(D[0] - 10, (A[1] + D[1]) / 2 + 6, '4', 's tg', 'end') + K.t((D[0] + B[0]) / 2 - 10, (D[1] + B[1]) / 2, v.l > 1 ? '8' : '', 's tf', 'end') + K.t(72, 110, v.l > 1 ? '' : '12', 's tm', 'end') : '') +
      K.t(170, 188, '15', 's tm') + (v.b ? K.t(170, D[1] - 6, v.b, 's tg') : '') + K.t(330, 30, v.t || '', 'ta', 'end');
  };
  // Rampa: sube e y avanza 4e (u = 28).
  const rampa = (v, K) => {
    const u = 28, x0 = 50, y0 = 160, b = 4 * v.e * u, h = v.e * u;
    return K.p([[x0, y0], [x0 + b, y0], [x0 + b, y0 - h]], 'fa') + K.r(x0 + b - 10, y0 - 10, 10, 10, 'fn', 0) + K.ang([x0, y0], [x0 + b, y0], [x0 + b, y0 - h], 34, '', 'fg') +
      K.t(x0 + b / 2, y0 + 18, `avanza ${Math.round(4 * v.e)}`, 's tm') + K.t(x0 + b + 6, y0 - h / 2 + 4, `sube ${Math.round(v.e)}`, 's tm', 'start') + K.t(170, 30, v.t || '', 'ta');
  };
  // Notables: m = 0 equilátero de lado 2, 1 partido en dos (30°-60°-90°), 2 cuadrado con su diagonal (45°).
  const notables = (v, K) => {
    const m = Math.round(v.m);
    if (m === 2) return K.r(120, 50, 100, 100, 'fn', 0) + K.l(120, 150, 220, 50, 'la gr') + K.ang([120, 150], [220, 150], [220, 50], 30, '45°', 'fg') + K.t(170, 168, '1', 's tm') + K.t(230, 104, '1', 's tm', 'start') + K.t(170, 30, v.t || '', 'ta');
    const A = [110, 170], B = [230, 170], C = [170, 170 - 103.92];
    let h = K.p([A, B, C], m ? "fn" : "fa") + K.t(132, 112, '2', 's', 'end') + K.t(208, 112, '2', 's', 'start');
    if (m === 1) h += K.p([C, [170, 170], B], 'fa') + K.l(170, 170, C[0], C[1], 'lg gr') + K.t(200, 186, '1', 's tg') + K.t(164, 128, '√3', 's tg', 'end') + K.ang(C, [170, 170], B, 22, '30°', 'fg');
    else h += K.t(170, 186, '2', 's tm');
    return h + K.t(170, 30, v.t || '', 'ta');
  };

  // ── Figuras de «Así lo pregunta el examen» (escena hoja): los datos del enunciado, no la respuesta. n la cambia por momentos.
  const vara = (K, x1, y1, x2, y2, cls, w = 6) => `<line class="xl ${cls}" x1="${K.n(x1)}" y1="${K.n(y1)}" x2="${K.n(x2)}" y2="${K.n(y2)}" style="stroke-width:${w}"/>`;
  // Palitos de 4, 6 y 11 cm (24 px por cm). n = 1: el 4 y el 6 en fila bajo el 11; n = 2: el 6 al final del 11 y el 4 frente a lo que queda.
  const palitos = (K, n) => {
    const x0 = 40, u = 24, X = c => x0 + c * u;
    let s = vara(K, X(0), 30, X(11), 30, 'la') + K.t(X(5.5), 20, '11 cm', 's ta');
    if (n === 1) {
      return s + vara(K, X(0), 74, X(4), 74, 'lm') + vara(K, X(4), 74, X(10), 74, 'lg') + K.t(X(2), 64, '4', 's tm') + K.t(X(7), 64, '6', 's tg')
        + K.l(X(10), 74, X(11), 74, 'lf d') + K.t(X(10.5), 96, 'falta 1', 's tf') + K.t(X(5), 96, '4 + 6 = 10', 's tm');
    }
    if (n === 2) {
      return s + vara(K, X(5), 66, X(11), 66, 'lg') + K.t(X(8), 56, '6', 's tg') + K.l(X(0), 66, X(5), 66, 'lm d') + K.t(X(2.5), 56, 'quedan 5', 's tm')
        + vara(K, X(0), 102, X(4), 102, 'lm') + K.t(X(2), 92, '4', 's tm') + K.t(X(7), 106, '4 es menor que 5', 's tf');
    }
    return s + vara(K, X(0), 66, X(6), 66, 'lg') + K.t(X(3), 56, '6 cm', 's tg') + vara(K, X(0), 102, X(4), 102, 'lm') + K.t(X(2), 92, '4 cm', 's tm');
  };
  // Triángulo con 50° y 75° en la base: los lados se dibujan solo un trecho; el tercer ángulo queda arriba, sin dibujar.
  const dosAngulos = K => {
    const A = [60, 124], B = [280, 124], P = K.at(A[0], A[1], 74, 50), Q = K.at(B[0], B[1], 74, 105), P2 = K.at(A[0], A[1], 104, 50), Q2 = K.at(B[0], B[1], 104, 105);
    return K.l(30, A[1], 310, A[1], 'lm') + vara(K, A[0], A[1], B[0], B[1], 'la', 4) + vara(K, A[0], A[1], P[0], P[1], 'la', 4) + vara(K, B[0], B[1], Q[0], Q[1], 'la', 4)
      + K.l(P[0], P[1], P2[0], P2[1], 'lm d') + K.l(Q[0], Q[1], Q2[0], Q2[1], 'lm d') + K.ang(A, B, P, 22, '50°', 'fg', 's tg') + K.ang(B, A, Q, 22, '75°', 'fg', 's tg')
      + K.c(A[0], A[1], 3.5, 'fk') + K.c(B[0], B[1], 3.5, 'fk') + K.t(170, 148, 'el tercer ángulo queda arriba: ?', 's tm');
  };
  // Tabla de 25 dm contra un muro, con el pie a 7 dm (5 px por dm). n = 1: la altura de 26 que no cabe; n = 2: el ángulo recto y la altura de 24.
  const tabla = (K, n) => {
    const y = 140, mx = 250, u = 5, pie = mx - 7 * u, top = y - 24 * u;
    let s = K.r(mx, 10, 12, y - 10, 'fz', 0) + K.l(20, y, 310, y, 'la gr') + vara(K, pie, y, mx, top, 'la', 5) + K.c(mx, top, 3.5, 'fk');
    s += K.t(226, 78, '25 dm', 's ta', 'end') + K.cota(pie, y + 8, mx, y + 8, '7 dm');
    if (n === 1) s += K.l(mx - 6, y, mx - 6, y - 26 * u, 'lf d') + K.t(mx - 12, y - 26 * u + 4, '¿26?', 's tf', 'end');
    if (n === 2) s += K.pl([[mx - 9, y], [mx - 9, y - 9], [mx, y - 9]], 'lm');
    return s + K.t(mx + 18, 80, n === 2 ? 'altura 24' : 'altura ?', n === 2 ? 's tg' : 's tm', 'start');
  };
  // Pantalla de 24 por 10 (10 px por unidad) con su diagonal por medir.
  const pantalla = K => K.r(50, 20, 240, 100, 'fn', 4) + K.l(50, 120, 290, 20, 'la d') + K.t(160, 58, '?', 'ta')
    + K.cota(50, 130, 290, 130, '24') + K.cota(300, 20, 300, 120, '10');
  // Dos terrenos de la misma forma, el grande con el lado triple. n = 1: el grande hecho de 9 pequeños; n = 2: solo 3 de ellos, en fila.
  const terrenos = (K, n) => {
    const w = 48, h = 30, gx = 160, gy = 30;
    let s = K.r(40, 90, w, h, 'fg', 2) + K.t(64, 109, '40 m²', 's') + K.cota(40, 128, 88, 128, 'lado');
    s += K.r(gx, gy, 3 * w, 3 * h, 'fa', 2) + K.cota(gx, 128, gx + 3 * w, 128, 'el triple');
    if (!n) return s + K.t(gx + 1.5 * w, gy + 1.5 * h + 6, '?', 'b');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      if (n === 2 && j !== 2) continue;
      s += K.r(gx + i * w + 2, gy + j * h + 2, w - 4, h - 4, 'fg', 2) + K.t(gx + i * w + w / 2, gy + j * h + h / 2 + 5, '40', 's');
    }
    return s + (n === 2 ? K.t(gx + 1.5 * w, 20, 'tres copias: solo una fila', 's tf') : '');
  };
  // Dos tanques de la misma forma: el grande, del doble de alto.
  const tanques = K => K.l(20, 140, 320, 140, 'lm') + K.caja([70, 140], 24, 1, 1, 1, 'fg', false) + K.caja([200, 140], 48, 1, 1, 1, 'fa', false)
    + K.t(70, 160, '50 litros', 's tg') + K.t(200, 160, '¿cuántos litros?', 's ta') + K.t(98, 124, 'alto', 's tm', 'start') + K.t(248, 104, 'doble de alto', 's tm', 'start');
  // El árbol visto a 30 m con 35° (5 px por m). n = 1: el adyacente; n = 2: también el opuesto; n = 3: la hipotenusa, que no se conoce.
  const arbol = (K, n) => {
    const y = 136, O = [40, y], T = [190, y], top = [190, 31];
    let s = K.l(14, y, 326, y, 'la gr') + K.r(186, 64, 8, y - 64, 'fz', 1) + K.c(190, 51, 20, 'fg') + K.l(O[0], O[1], top[0], top[1], n === 3 ? 'lf' : 'lm d');
    s += K.ang(O, T, top, 28, '35°', 'fg', 's tg') + K.c(O[0], O[1], 4, 'fk') + K.cota(O[0], y + 8, T[0], y + 8, '30 m');
    if (n >= 1) s += vara(K, O[0], y, T[0], y, 'lg', 4) + K.t(130, y - 6, 'adyacente', 's tg');
    if (n >= 2) s += vara(K, 218, y, 218, top[1], 'la', 3);
    if (n === 3) s += K.t(86, 60, 'hipotenusa: ?', 's tf');
    return s + K.t(226, 96, n >= 2 ? 'h, opuesto' : 'h', n >= 2 ? 's ta' : 'ta', 'start');
  };
  // La antena con su cuerda de 50 m a 60° del suelo.
  const antena = K => {
    const y = 140, B = [230, y], top = [230, 19], P = [160, y];
    return K.l(14, y, 326, y, 'la gr') + vara(K, B[0], B[1], top[0], top[1], 'la', 4) + K.c(top[0], top[1], 4, 'fk') + K.l(P[0], P[1], top[0], top[1], 'lg')
      + K.pl([[B[0] - 9, y], [B[0] - 9, y - 9], [B[0], y - 9]], 'lm') + K.ang(P, B, top, 26, '60°', 'fg', 's tg') + K.c(P[0], P[1], 3.5, 'fk')
      + K.t(186, 76, '50 m', 's tg', 'end') + K.t(240, 84, 'h', 'ta', 'start');
  };

  xpAmplia('icf-ma-forma-1', {
    conecta: 'icf-ma-medida-2',
    desde: [
      ['Desde cero: qué es un ángulo',
        xpMira('dibujo', 'Un **ángulo** es cuánto se abre un rayo respecto a otro. Se mide en **grados**, y la vuelta completa tiene 360.', { dib: angulo, v: { g: 0, n: 0, t: '' }, alto: 196 }, [
          ['En la lección de círculos viste que un sector es una fracción de la vuelta de 360°.', {}],
          ['Un ángulo es la abertura entre dos rayos que salen del mismo punto: el vértice.', { g: 50, t: 'vértice' }],
          ['Media vuelta forma una recta y mide 180°.', { g: 180, n: 1, t: '' }],
          ['Un cuarto de vuelta mide 90°: el ángulo recto, como la esquina de un cuaderno.', { g: 90, n: 1 }],
          ['Un ángulo de menos de 90° se llama agudo.', { g: 40, n: 1 }],
          ['Uno de más de 90° y menos de 180° se llama obtuso.', { g: 130, n: 1 }],
        ], 'Vuelta 360°, recta 180°, recto 90°; menos de 90° agudo, más, obtuso.'),
        xpHaz('dibujo', 'Abre el ángulo hasta **135°**: un recto y medio recto más.', { dib: angulo, v: { g: 30, n: 1 }, metas: { g: 135 }, alto: 240, manijas: [{ k: 'g', min: 0, max: 180, paso: 15, et: 'grados' }],
          lee: v => `$${v.g}^\\circ$`, dice: () => 'Medio recto son 45°.' }, '$90^\\circ + 45^\\circ = 135^\\circ$: un ángulo obtuso.')],
    ],
    despues: [
      ['Más difícil: ángulos entre paralelas',
        xpMira('dibujo', 'Cuando una recta corta dos **paralelas** aparecen ocho ángulos. Parecen muchos, pero solo hay **dos** medidas.', { dib: paralelas, v: { k: 0, t: '' }, alto: 190 }, [
          ['Dos rectas paralelas nunca se cruzan, como los rieles de un tren.', {}],
          ['Una tercera recta las corta y forma cuatro ángulos en cada cruce: ocho en total.', { t: 'ocho ángulos' }],
          ['Este ángulo mide 65°.', { k: 1, t: '65°' }],
          ['Los dos cruces son copias: abajo, en la misma posición, también mide 65°.', { k: 2, t: 'copia' }],
          ['El de enfrente, opuesto por el vértice, es igual: otro 65° en cada cruce.', { k: 3, t: 'opuestos' }],
          ['Los vecinos sobre una recta suman 180°: los que faltan miden 115°.', { k: 4, t: '65° y 115°' }, '$180 - 65 = 115$'],
        ], 'Entre paralelas solo hay dos medidas, y entre las dos suman 180°.'),
        xpHaz('fichas', 'Una recta corta dos paralelas y uno de los ángulos mide 70°. Pon las dos medidas que aparecen en los ocho ángulos.', { slots: fila('iguales a él', 'los otros'), fichas: ['70°', '110°', '20°', '90°', '140°'], meta: ['70°', '110°'], alto: 96, pista: 'Los vecinos sobre una recta completan media vuelta.' }, 'Cuatro miden 70° y cuatro, $180 - 70 = 110^\\circ$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pablo tiene palitos de 4 cm, 6 cm y 11 cm y dice que con ellos arma un triángulo. ¿Tiene razón?', { figura: { alto: 120, alt: 'Tres palitos de 11, 6 y 4 cm', dib: palitos }, letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 4 + 6 + 11 = 21, que es un número grande.'], ['Sí, porque 11 − 6 = 5 y 4 es menor que 5.'], ['No, porque 4 + 6 = 10, que no alcanza a 11.'], ['No, porque los tres lados deben ser iguales.']] }, [
        ['Prueba clave: los dos lados cortos juntos deben pasar al largo.', {}],
        ['4 + 6 = 10, menos que 11: los cortos no alcanzan. Es No.', { fig: 1 }, '$4 + 6 = 10 < 11$'],
        ['A suma los tres: ese número no decide nada.', { luz: [0], nota: { 0: 'no decide' }, fig: 0 }],
        ['B hace una resta cierta, pero que 4 sea menor que 5 dice justo que no cierra.', { luz: [1], nota: { 1: 'concluye mal' }, fig: 2 }],
        ['D exige lados iguales: eso es solo el triángulo equilátero.', { luz: [3], nota: { 3: 'falso' }, fig: 0 }],
        ['C compara los cortos con el largo. Es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 1 }],
      ], 'Haz la prueba con los dos lados cortos antes de leer los porqués.'),
      xpHaz('hoja', 'Un triángulo tiene ángulos de 50° y 75°. Marta dice que el tercero es obtuso. ¿Tiene razón? Subraya.', { figura: { alto: 156, alt: 'Un triángulo con 50° y 75° en la base; el tercer ángulo queda arriba', dib: dosAngulos }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 50 + 75 = 125, que pasa de 90.'], ['No, porque el tercero mide 55°, menos de 90.'], ['Sí, porque todo triángulo tiene un ángulo obtuso.'], ['No, porque el tercero mide 125°.']], pista: 'Halla primero el tercer ángulo: los tres suman 180°.' }, '$180 - 125 = 55^\\circ$: es agudo.')],
    cierre: 'Vuelta 360°, recta 180°; entre paralelas, dos medidas; y los lados cortos deben pasar al largo.',
  });

  xpAmplia('icf-ma-forma-2', {
    conecta: 'icf-ma-forma-1',
    desde: [
      ['Desde cero: el cuadrado y la raíz',
        xpMira('dibujo', 'Para Pitágoras hacen falta dos operaciones: **elevar al cuadrado** y su contraria, **sacar la raíz cuadrada**.', { dib: cuadro, v: { k: 1, t: '' }, alto: 170 }, [
          ['En la lección de ángulos viste que un ángulo recto mide 90°, como una esquina.', {}],
          ['Elevar al cuadrado es multiplicar un número por sí mismo: 3² es 3 por 3.', { k: 3, t: '3² = 3 · 3' }],
          ['Se llama así porque es el área de un cuadrado de ese lado: 9 baldosas.', { t: '3² = 9' }],
          ['Un cuadrado de lado 5 tiene 25 baldosas: 5² = 25.', { k: 5, t: '5² = 25' }],
          ['La raíz cuadrada va al revés: un cuadrado de 25 baldosas tiene lado 5.', { t: '√25 = 5' }],
          ['Con números grandes es igual: la raíz de 144 es 12, porque 12 por 12 da 144.', {}, '$\\sqrt{144} = 12$'],
        ], 'Cuadrado: el número por sí mismo. Raíz: el lado del cuadrado que da ese número.'),
        xpHaz('fichas', 'Pon el valor de $7^2$ y de $\\sqrt{81}$.', { slots: fila('7²', '√81'), fichas: ['49', '9', '14', '40.5', '3'], meta: ['49', '9'], alto: 96, pista: 'Al cuadrado no es por 2. La raíz busca el número que, por sí mismo, da 81.' }, '$7 \\cdot 7 = 49$ y $9 \\cdot 9 = 81$.')],
      ['Desde cero: los nombres del triángulo rectángulo',
        xpMira('dibujo', 'Pitágoras solo vale en el **triángulo rectángulo**, y usa los nombres de sus lados.', { dib: rectangulo, v: { c: 0, h: 0, t: '' }, alto: 186 }, [
          ['Un triángulo rectángulo tiene un ángulo recto, marcado con un cuadradito.', { t: 'ángulo recto' }],
          ['Los dos lados que forman el ángulo recto se llaman catetos.', { c: 1, t: 'catetos' }],
          ['El lado de enfrente del ángulo recto se llama hipotenusa.', { h: 1, t: 'hipotenusa' }],
          ['La hipotenusa es siempre el lado más largo.', { t: 'la más larga' }],
          ['Si el triángulo no tiene ángulo recto, Pitágoras no sirve.', { t: '' }],
        ], 'Catetos: los del ángulo recto. Hipotenusa: la de enfrente, la más larga.'),
        xpHaz('hoja', 'Un triángulo rectángulo tiene lados de 9, 12 y 15. Subraya la **hipotenusa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['9'], ['12'], ['15']], pista: 'La hipotenusa está enfrente del ángulo recto. ¿Cómo es comparada con los otros?' }, 'La hipotenusa es la más larga: 15.')],
    ],
    despues: [
      ['Más difícil: Pitágoras escondido',
        xpMira('dibujo', 'Muchas veces el triángulo rectángulo **no está a la vista**: hay que trazarlo, por ejemplo con una altura.', { dib: techo, v: { a: 0, hh: '', t: '' }, alto: 196 }, [
          ['Un techo es un triángulo con dos lados de 10 m y una base de 12 m. ¿Qué tan alto es?', {}],
          ['La altura baja derecho desde la punta y parte la base en dos: 6 y 6.', { a: 1 }],
          ['Aparecen dos triángulos rectángulos, cada uno con hipotenusa 10 y cateto 6.', { a: 1, t: '10 y 6' }],
          ['La altura es el otro cateto: 100 menos 36 da 64, y la raíz es 8.', { a: 1, hh: '8', t: 'altura 8' }, '$\\sqrt{100 - 36} = 8$'],
          ['Con la altura sale el área del techo: 12 por 8 entre 2, son 48 m².', { a: 1, hh: '8', t: 'área 48' }, '$\\tfrac{12 \\cdot 8}{2} = 48$'],
        ], 'Traza la altura o la diagonal: ahí aparece el triángulo rectángulo.'),
        xpHaz('dibujo', 'Un techo tiene **16 m** de base y dos lados iguales de **17 m**. Sube la punta hasta que los lados midan justo eso.', { dib: (v, K) => { const y = 186, u = 10, P = [170, y - v.h * u], l = Math.hypot(8, v.h), da = v.h === 15; return K.p([[90, y], [250, y], P], da ? 'fo' : 'fa') + K.l(170, y, 170, P[1], 'lg d') + K.pl([[179, y], [179, y - 9], [170, y - 9]], 'lm') + K.cota(90, y + 8, 170, y + 8, '8') + K.cota(170, y + 8, 250, y + 8, '8') + K.t(116, y - v.h * u / 2 - 2, `${l.toFixed(1)}`, da ? 'to' : 'tg', 'end') + K.t(178, y - v.h * u / 2 + 4, v.h, 'ta', 'start'); }, v: { h: 6 }, metas: { h: 15 }, alto: 214,
          manijas: [{ k: 'h', min: 3, max: 16, paso: 1, cara: 'v', en: v => [170, 186 - v.h * 10], de: (x, y) => (186 - y) / 10 }],
          lee: v => `$8^2 + ${v.h}^2 = ${64 + v.h * v.h}$ y $17^2 = 289$`, dice: () => 'La altura parte la base en dos de 8: mira uno solo de los dos triángulos.' }, '$\\sqrt{289 - 64} = \\sqrt{225} = 15$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tabla de 25 dm se apoya en un muro, con el pie a 7 dm. Juan halla la altura: 1) 25² + 7² = 674; 2) √674 ≈ 26; 3) llega a 26 dm. ¿Dónde está el error?', { figura: { alto: 172, alt: 'Una tabla de 25 dm apoyada en un muro, con el pie a 7 dm', dib: tabla }, letras: ['A', 'B', 'C', 'D'], paras: [['En el paso 1: la tabla es la hipotenusa, así que se resta: 625 − 49 = 576.'], ['En el paso 2: la raíz de 674 no se acerca a 26.'], ['En el paso 3: debió dar la respuesta en metros.'], ['No hay error.']] }, [
        ['Antes de los pasos: ¿puede la altura ser mayor que la tabla misma?', {}],
        ['No: la tabla es la hipotenusa, el lado más largo. 26 dm no puede ser.', { luz: [3], nota: { 3: 'no cuadra' }, fig: 1 }],
        ['B revisa la raíz, pero la de 674 sí es casi 26: esa cuenta está bien.', { luz: [1], nota: { 1: 'cuenta bien' }, fig: 0 }],
        ['C cambia la unidad, y eso no arregla el error.', { luz: [2], nota: { 2: 'no arregla' } }],
        ['El error está en el paso 1: para un cateto se resta. Da 24 dm.', { luz: [0], nota: { 0: 'correcta' }, fig: 2 }, '$\\sqrt{625 - 49} = \\sqrt{576} = 24$'],
      ], 'Antes de seguir los pasos, revisa que la hipotenusa quede como el lado más largo.'),
      xpHaz('hoja', 'Una pantalla mide 24 de ancho y 10 de alto. Ana halla la diagonal: 1) 24 + 10 = 34; 2) 34² = 1 156; 3) la diagonal es 34. ¿Dónde está el error?', { figura: { alto: 156, alt: 'Una pantalla de 24 de ancho y 10 de alto con su diagonal', dib: pantalla }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['En el paso 1: se suman los cuadrados, 576 + 100 = 676, y la diagonal es 26.'], ['En el paso 2: 34² no es 1 156.'], ['En el paso 3: la diagonal es 1 156.'], ['No hay error.']], pista: 'Recuerda qué se suma en Pitágoras: ¿los lados o sus cuadrados?' }, '$\\sqrt{576 + 100} = \\sqrt{676} = 26$.')],
    cierre: 'Busca el ángulo recto: hipotenusa al cuadrado es la suma; un cateto, la resta.',
  });

  xpAmplia('icf-ma-forma-3', {
    conecta: 'icf-ma-proporcion-1',
    desde: [
      ['Desde cero: misma forma, otro tamaño',
        xpMira('dibujo', 'Dos figuras son **semejantes** si tienen la misma forma, aunque una sea más grande. Piensa en ampliar una foto.', { dib: foto, v: { w: 2, h: 3, t: '' }, alto: 214 }, [
          ['En la lección de escalas viste que una escala multiplica todas las medidas por el mismo número.', {}],
          ['Dos figuras son semejantes si tienen la misma forma, aunque cambie el tamaño.', { t: 'copia igual' }],
          ['Esta foto mide 2 por 3. Ampliada al doble mide 4 por 6: misma forma.', { w: 4, h: 6, t: 'por 2' }],
          ['Si solo estiras el ancho, 4 por 3, la cara se deforma: no es semejante.', { w: 4, h: 3, t: 'deformada' }],
          ['El número por el que se multiplica se llama factor, o razón de semejanza.', { w: 4, h: 6, t: 'factor 2' }],
          ['En las semejantes los ángulos no cambian, y todos los lados crecen por el mismo factor.', {}],
        ], 'Semejantes: misma forma, mismos ángulos, todos los lados por el mismo factor.'),
        xpHaz('dibujo', 'Amplía la foto de 2 por 3 sin deformarla: el ancho ya es **5**. Lleva el alto hasta donde le toca.', { dib: foto, v: { w: 5, h: 4 }, metas: { h: 7.5 }, alto: 250, manijas: [{ k: 'h', min: 1, max: 9, paso: 0.5, et: 'alto' }],
          lee: v => `$5 \\div 2 = 2.5 \\quad ${v.h} \\div 3 = ${Math.round(v.h / 3 * 100) / 100}$`, dice: () => 'Los dos lados deben crecer por el mismo factor.' }, 'Factor 2.5: el alto es $3 \\cdot 2.5 = 7.5$.')],
    ],
    despues: [
      ['Más difícil: el triángulo dentro del triángulo',
        xpMira('dibujo', 'Una paralela a la base corta un triángulo y deja otro pequeño arriba. Son semejantes, pero hay una **trampa**.', { dib: encaje, v: { p: 0, l: 0, b: '', t: '' }, alto: 200 }, [
          ['Una recta paralela a la base corta el triángulo y deja otro pequeño arriba.', {}],
          ['El pequeño y el grande son semejantes: tienen los mismos ángulos.', { p: 1 }],
          ['El lado del grande mide 12 y el del pequeño, 4: el factor es un tercio.', { p: 1, l: 1, t: '4 de 12' }],
          ['La base grande mide 15, así que la pequeña mide 15 entre 3: 5.', { p: 1, l: 1, b: '5', t: 'base 5' }, '$15 \\cdot \\tfrac{4}{12} = 5$'],
          ['Trampa: comparar con el trozo de abajo, que mide 8. Eso da 7.5 y está mal.', { p: 1, l: 2, b: '¿7.5?', t: 'trampa' }],
          ['Se compara lado completo con lado completo, siempre desde el vértice.', { p: 1, l: 1, b: '5', t: '' }],
        ], 'Compara el lado completo del pequeño con el lado completo del grande.'),
        xpHaz('fichas', 'Un lado de un triángulo mide 20 y una paralela a la base lo corta a 5 de la punta. La base mide 16. Pon el factor y la base del triángulo pequeño.', { slots: fila('factor', 'base pequeña'), fichas: ['1/4', '4', '1/3', '5.3', '12'], meta: ['1/4', '4'], alto: 96, pista: 'Compara 5 con el lado completo, no con el trozo que queda abajo.' }, '$\\tfrac{5}{20} = \\tfrac14$ y $16 \\cdot \\tfrac14 = 4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos terrenos tienen la misma forma y el lado del grande es el triple. El pequeño mide 40 m². ¿Cuánto mide el grande?', { figura: { alto: 152, alt: 'Un terreno de 40 m² y otro de la misma forma con el lado triple', dib: terrenos }, letras: ['A', 'B', 'C', 'D'], paras: [['120 m², porque el lado es el triple.'], ['360 m², porque el área crece por 3².'], ['43 m², porque 40 + 3.'], ['1 080 m², porque 40 · 27.']] }, [
        ['Piden un área: el factor de los lados no sirve tal cual.', {}],
        ['Si los lados se triplican, el área crece por 3 por 3: nueve veces.', { fig: 1 }, '$3^2 = 9$'],
        ['A usa el factor de los lados: multiplica solo una vez.', { luz: [0], nota: { 0: 'k, no k²' }, fig: 2 }],
        ['C suma el factor, y en semejanza se multiplica.', { luz: [2], nota: { 2: 'suma' }, fig: 0 }],
        ['D usa 3 al cubo: eso sería un volumen, no un área.', { luz: [3], nota: { 3: 'volumen' } }],
        ['B: 40 por 9, 360 m². Es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 1 }, '$40 \\cdot 9 = 360$'],
      ], 'Largo por k, área por k², volumen por k³.'),
      xpHaz('hoja', 'Dos tanques tienen la misma forma y el grande mide el doble de alto. El pequeño guarda 50 litros. Subraya lo que guarda el grande.', { figura: { alto: 170, alt: 'Dos tanques de la misma forma; el grande, del doble de alto', dib: tanques }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['100 litros'], ['200 litros'], ['400 litros'], ['52 litros']], pista: 'Litros son volumen. ¿Cuántas veces se multiplica el factor 2 en un volumen?' }, 'El volumen crece por $2^3 = 8$: $50 \\cdot 8 = 400$.')],
    cierre: 'Misma forma, mismo factor: lados por k, área por k², volumen por k³, lado completo con lado completo.',
  });

  xpAmplia('icf-ma-forma-4', {
    conecta: 'icf-ma-forma-3',
    desde: [
      ['Desde cero: dividir dos lados',
        xpMira('dibujo', 'La trigonometría empieza con algo sencillo: **dividir** dos lados de un triángulo rectángulo. Piensa en una **rampa**.', { dib: rampa, v: { e: 1, t: '' }, alto: 186 }, [
          ['En la lección de semejanza viste que al agrandar un triángulo, todos sus lados crecen igual.', {}],
          ['Piensa en una rampa que sube 1 metro por cada 4 que avanza.', { t: '1 de 4' }],
          ['Una rampa más larga pero igual de inclinada sube 2 por cada 8.', { e: 2, t: '2 de 8' }],
          ['Al dividir lo que sube entre lo que avanza, da lo mismo en las dos: 0.25.', { t: '0.25' }, '$\\tfrac14 = \\tfrac28 = 0.25$'],
          ['Esa división no depende del tamaño: depende solo de la inclinación, del ángulo.', {}],
          ['Dividir lados de un triángulo rectángulo es justo lo que hace la trigonometría.', {}],
        ], 'Si el ángulo no cambia, la división entre dos lados tampoco cambia.'),
        xpHaz('fichas', 'Una rampa sube 3 m mientras avanza 12 m. Otra, igual de inclinada, avanza 20 m. Pon la división de la primera y lo que sube la segunda.', { slots: fila('sube ÷ avanza', 'sube la otra'), fichas: ['0.25', '5', '4', '0.15', '8'], meta: ['0.25', '5'], alto: 96, pista: 'Igual de inclinada quiere decir la misma división.' }, '$3 \\div 12 = 0.25$ y $20 \\cdot 0.25 = 5$.')],
    ],
    despues: [
      ['Más difícil: los ángulos notables',
        xpMira('dibujo', 'Los ángulos de **30°**, **45°** y **60°** salen tanto que conviene saber sus razones. Se sacan de figuras conocidas.', { dib: notables, v: { m: 0, t: '' }, alto: 196 }, [
          ['Hay ángulos que salen tanto que conviene saber sus razones de memoria.', { t: 'equilátero de lado 2' }],
          ['Parte el triángulo equilátero por la mitad: queda uno de 30°, 60° y 90°.', { m: 1, t: '30°, 60° y 90°' }],
          ['El lado frente a 30° mide 1, la mitad de la hipotenusa: sen 30° = 1/2.', { m: 1, t: 'sen 30° = 1/2' }],
          ['La altura mide raíz de 3, por Pitágoras: 4 menos 1 es 3.', { m: 1, t: 'altura √3' }, '$\\sqrt{2^2 - 1^2} = \\sqrt3$'],
          ['Ahora parte un cuadrado por su diagonal: quedan dos ángulos de 45°.', { m: 2, t: 'medio cuadrado' }],
          ['Los dos catetos son iguales, así que tan 45° = 1.', { m: 2, t: 'tan 45° = 1' }],
        ], 'Medio equilátero: sen 30° = 1/2. Medio cuadrado: tan 45° = 1.'),
        xpHaz('fichas', 'Un triángulo de 30°, 60° y 90° tiene hipotenusa 10. Pon el cateto opuesto a 30° y el seno de 30° en decimal.', { slots: fila('opuesto a 30°', 'sen 30°'), fichas: ['5', '0.5', '10', '0.3', '8.66'], meta: ['5', '0.5'], alto: 96, pista: 'Frente a 30° está la mitad de la hipotenusa.' }, 'La mitad de 10 es 5, y $\\tfrac{5}{10} = 0.5$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'A 30 m de un árbol, su punta se ve con un ángulo de 35° sobre el suelo. ¿Cuál expresión da la altura h del árbol?', { figura: { alto: 168, alt: 'Un árbol de altura h visto a 30 m con un ángulo de 35°', dib: arbol }, letras: ['A', 'B', 'C', 'D'], paras: [['h = 30 · tan 35°'], ['h = 30 · sen 35°'], ['h = 30 ÷ tan 35°'], ['h = tan 35° ÷ 30']] }, [
        ['Ubica lo que tienes desde el ángulo: los 30 m son el cateto adyacente.', { fig: 1 }],
        ['Lo que buscas, la altura, está enfrente del ángulo: es el opuesto.', { fig: 2 }],
        ['La razón que une opuesto y adyacente es la tangente.', {}, '$\\tan 35^\\circ = \\tfrac{h}{30}$'],
        ['B usa el seno, que necesita la hipotenusa, y no la tienes.', { luz: [1], nota: { 1: 'sin hipotenusa' }, fig: 3 }],
        ['C y D despejan mal: si h entre 30 da la tangente, h queda multiplicando.', { luz: [2, 3], nota: { 2: 'despeje', 3: 'despeje' }, fig: 2 }],
        ['A multiplica 30 por la tangente. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Nombra los lados desde el ángulo y escoge la razón que une lo que tienes con lo que buscas.'),
      xpHaz('hoja', 'Una cuerda de 50 m va de la punta de una antena al suelo y forma 60° con el suelo. Subraya la expresión de la altura h de la antena.', { figura: { alto: 156, alt: 'Una antena de altura h con una cuerda de 50 m a 60° del suelo', dib: antena }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['h = 50 · tan 60°'], ['h = 50 · cos 60°'], ['h = 50 · sen 60°'], ['h = 50 ÷ sen 60°']], pista: 'La cuerda es la hipotenusa. ¿La altura está enfrente del ángulo o junto a él?' }, 'Opuesto entre hipotenusa es el seno: $h = 50 \\cdot \\operatorname{sen} 60^\\circ$.')],
    cierre: 'Dividir lados da razones que solo dependen del ángulo; nombra desde θ y escoge la que une lo que tienes.',
  });
}
;
//#archivo js/explora-icf-ma-7.js
// Preicfes · Matemáticas, mundo 7 «Ecuaciones en Contexto» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Balanza: a y c cajas x, b y d pesas a cada lado.
  const bal = (v, K) => { const cajas = (x, n, m) => Array.from({ length: Math.round(n) }, (_, i) => K.r(x + (i % 4) * 26, 92 - Math.floor(i / 4) * 26, 24, 24, 'fa', 3) + K.t(x + 12 + (i % 4) * 26, 108 - Math.floor(i / 4) * 26, 'x', 's')).join('') + (m > 0.5 ? K.t(x + 50, 136, `+ ${Math.round(m)}`, 'b tg') : ''); return K.l(30, 118, 310, 118, 'gr') + K.l(170, 118, 170, 160, 'lm') + K.l(140, 162, 200, 162, 'lm') + cajas(36, v.a, v.b) + cajas(196, v.c, v.d) + K.t(170, 30, v.t || '', 'ta'); };
  // Rectángulo (x + a)(x + b).
  const rec = (v, K) => { const x = 90, y = 30, u = 80; return K.r(x, y, u, u, 'fa', 0) + K.f(v.p, K.r(x + u, y, 60, u, 'fg', 0) + K.r(x, y + u, u, 40, 'fg', 0)) + K.f(v.q, K.r(x + u, y + u, 60, 40, 'ff', 0)) + K.t(x + u / 2, y - 8, 'x', 's tm') + K.t(x + u + 30, y - 8, '5', 's tm') + K.t(x - 8, y + u / 2, 'x', 's tm', 'end') + K.t(x - 8, y + u + 24, '2', 's tm', 'end') + K.t(x + u / 2, y + u / 2 + 5, 'x²', 'b') + K.f(v.p, K.t(x + u + 30, y + u / 2 + 5, '5x') + K.t(x + u / 2, y + u + 25, '2x')) + K.f(v.q, K.t(x + u + 30, y + u + 25, '10')) + K.t(170, 178, v.t || '', 'ta'); };
  // Recta numérica con un rayo desde b hacia d; lleno si e.
  const ray = (v, K) => { const X = n => 170 + n * 24; let s = K.l(20, 70, 320, 70, 'lm'); for (let i = -6; i <= 6; i++) s += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 94, i, 's tm'); return s + (v.d > 0 ? K.r(X(v.b), 62, 320 - X(v.b), 16, 'fa', 0) : K.r(20, 62, X(v.b) - 20, 16, 'fa', 0)) + K.c(X(v.b), 70, 8, v.e > 0.5 ? 'fG' : 'fn') + K.t(170, 34, v.t || '', 'ta'); };
  // Recibos: filas de cuadros y círculos con total.
  const rbo = (v, K) => [[3, v.p, v.s], [3, v.q, v.r]].map(([a, b, t], k) => { const y = 34 + k * 56; return Array.from({ length: a }, (_, i) => K.r(30 + i * 32, y, 26, 26, 'fa', 3)).join('') + Array.from({ length: Math.round(b) }, (_, i) => K.c(142 + i * 30, y + 13, 12, 'fg')).join('') + K.t(316, y + 18, Math.round(t), 'b', 'end'); }).join('') + K.t(170, 168, v.t || '', 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Tres edades como barras a escala (x = 10): al juntarlas sale 4x + 12 = 52.
  const tresEdades = (v, K) => {
    const x = v.r > 0.5 ? '10' : 'x';
    const caja = (px, y) => K.r(px, y, 42, 28, 'fa', 4) + K.t(px + 21, y + 20, x, 'b'), cuatro = (px, y) => K.r(px, y, 16, 28, 'fg', 3) + K.t(px + 8, y + 19, '4', 's');
    let h = K.f(v.a, K.t(60, 37, 'Ana', 's tm', 'end') + caja(70, 18) + K.t(214, 38, 'x', 'ta', 'start'));
    h += K.f(v.b, K.t(60, 75, 'Beto', 's tm', 'end') + caja(70, 56) + cuatro(114, 56) + K.t(214, 76, 'x + 4', 'ta', 'start'));
    h += K.f(v.c, K.t(60, 113, 'Caro', 's tm', 'end') + caja(70, 94) + cuatro(114, 94) + caja(132, 94) + cuatro(176, 94) + K.t(214, 114, '2(x + 4)', 'ta', 'start'));
    let junto = K.t(185, 150, '4x + 12 = 52', 'b');
    for (let i = 0; i < 4; i++) junto += caja(70 + 44 * i, 160);
    for (let i = 0; i < 3; i++) junto += cuatro(247 + 18 * i, 160);
    return h + K.f(v.g, junto) + K.f(v.r, K.cota(70, 196, 244, 196, '40 ÷ 4 = 10', 'ta') + K.cota(247, 196, 299, 196, '12', 'tg'));
  };
  // El menor y el mayor como barras: se aparta el 9, se reparte, se devuelve y se comprueba.
  const comprueba = (v, K) => {
    const aparte = 60 * v.q * (1 - v.r), menor = v.q > 0.5 ? '14' : 'x';
    let h = K.t(170, 22, 'x + x + 9 = 37', v.t > 0.5 ? 'b tf' : 'b');
    h += K.f(v.a, K.t(52, 59, 'menor', 's tm', 'end') + K.t(52, 95, 'mayor', 's tm', 'end') + K.r(60, 40, 84, 28, 'fa', 4) + K.t(102, 59, menor) +
      K.r(60, 76, 84, 28, 'fa', 4) + K.t(102, 95, menor) + K.r(144 + aparte, 76, 54, 28, 'fg', 4) + K.t(171 + aparte, 95, '9'));
    h += K.f(v.q * (1 - v.r), K.t(264, 59, '28 ÷ 2 = 14', 's ta')) + K.f(v.r, K.cota(60, 112, 198, 112, '23', 'tg'));
    h += K.f(v.s, K.r(60, 146, 84, 28, 'fa', 4) + K.t(102, 165, '14') + K.r(144, 146, 138, 28, 'fg', 4) + K.t(213, 165, '23') + K.t(290, 165, '37 ✓', 'to', 'start'));
    return h + K.f(v.t, VV.flecha(308, 142, 244, 22, 'lf', { fluye: true }) + K.t(170, 200, 'si no cuadra, revisa la ecuación', 's tf'));
  };
  // Juntar lo semejante con fichas de álgebra: lo que se resta se empareja con una ficha igual y se apaga.
  const semejantes = (v, K) => {
    const anillo = (x, y, w, h) => K.f(v.c, K.r(x, y, w, h, 'fn d', 8)), apaga = (on, s) => K.f(1 - 0.8 * on, s);
    let h = K.t(170, 22, '3x² + 5x + 7 − 3x − 3', 'b'), f = '';
    for (let i = 0; i < 3; i++) f += K.r(20 + 36 * i, 42, 30, 30, 'fa', 3) + K.t(35 + 36 * i, 62, 'x²', 's');
    for (let i = 0; i < 5; i++) f += i < 3 ? apaga(v.c, K.r(148 + 16 * i, 42, 9, 30, 'fg', 2) + K.r(148 + 16 * i, 84, 9, 30, 'ff', 2)) : K.r(148 + 16 * i, 42, 9, 30, 'fg', 2);
    for (let i = 0; i < 4; i++) f += K.r(256 + 17 * i, 42, 12, 12, 'fg', 2);
    for (let j = 0; j < 3; j++) f += apaga(v.d, K.r(256 + 17 * j, 60, 12, 12, 'fg', 2) + K.r(256 + 17 * j, 92, 12, 12, 'ff', 2));
    h = K.f(v.a, h + f + K.t(172, 134, '−3x', 's tf') + K.t(279, 134, '−3', 's tf'));
    for (let i = 0; i < 3; i++) h += anillo(144.5 + 16 * i, 38, 16, 80);
    for (let j = 0; j < 3; j++) h += K.f(v.d, K.r(253.5 + 17 * j, 56, 17, 52, 'fn d', 8));
    h += K.f(v.b * (1 - v.c), K.pl([[14, 36], [128, 36], [128, 78], [14, 78], [14, 36]], 'la gr'));
    h += K.f(v.b, K.t(71, 164, '3x²', 'b ta')) + K.f(v.c, K.t(180, 164, '2x', 'b tg')) + K.f(v.d, K.t(279, 164, '4', 'b tf'));
    return h + K.f(v.e, K.t(135, 62, '≠', 'b tf') + K.t(170, 196, '3x² + 2x + 4', 'b'));
  };
  // Factor común: 10 barras y 15 unidades se acomodan en 5 filas iguales.
  const factorComun = (v, K) => {
    let f = '';
    for (let r = 0; r < 5; r++) {
      const y = 48 + 20 * r;
      for (let j = 0; j < 2; j++) f += K.r(20 + 54 * j + 50 * v.k, y, 50, 16, 'fa', 3) + K.t(45 + 54 * j + 50 * v.k, y + 12, 'x', 's');
      for (let j = 0; j < 3; j++) f += K.r(232 + 18 * j - 50 * v.k, y, 14, 16, 'fg', 2) + K.t(239 + 18 * j - 50 * v.k, y + 12, '1', 's');
    }
    let h = K.f(v.a, f + K.t(72 + 50 * v.k, 168, '10x', 'ta') + K.t(257 - 50 * v.k, 168, '15', 'tg'));
    h += K.f(lim(v.k * 5 - 4), K.l(62, 48, 62, 144, 'lf gr') + K.t(52, 102, '5', 'b tf', 'end'));
    h += K.f(v.c, K.l(72, 39, 172, 39, 'la gr') + K.t(122, 29, '2x', 'b ta')) + K.f(v.d, K.l(183, 39, 231, 39, 'lg gr') + K.t(207, 29, '3', 'b tg'));
    return h + K.f(v.f, K.pl([[66, 44], [236, 44], [236, 148], [66, 148], [66, 44]], 'lf') + K.t(170, 198, '= 5(2x + 3)', 'b'));
  };
  // Doce animales: primero todos gallinas; cada cambio por una vaca suma dos patas.
  const granja = (v, K) => {
    const vacas = Math.round(v.c), patas = Math.round(24 * v.g + 2 * v.c);
    let h = '';
    for (let i = 0; i < 12; i++) {
      const x = 45 + 50 * (i % 6), y = 38 + 62 * Math.floor(i / 6), vaca = v.c > i + 0.5;
      let a = vaca ? `<ellipse class="xf fg" cx="${x}" cy="${y}" rx="18" ry="12"/>` + K.l(x + 10, y - 10, x + 7, y - 18, 'lg') + K.l(x + 16, y - 7, x + 20, y - 15, 'lg')
        : v.g > 0.5 ? K.c(x - 2, y, 11, 'fa') + K.c(x + 9, y - 10, 5, 'fa') + K.l(x + 14, y - 10, x + 19, y - 8, 'la')
          : K.c(x, y, 12, 'fc') + K.t(x, y + 5, '?', 'tm');
      a += K.f(v.g, (vaca ? [-12, -5, 5, 12] : [-6, 3]).map(o => K.l(x + o, y + 12, x + o, y + 23, vaca ? 'lg' : 'la')).join(''));
      h += K.f(v.a, a);
    }
    h += K.f(v.a, VV.barra(34, 158, 272, 14, patas / 34, 'fa', `patas contadas: ${patas}`, 'meta: 34'));
    return h + K.f(v.f, patas < 34 ? K.t(266, 193, `faltan ${34 - patas}`, 'tf') : K.t(170, 193, `${vacas} vacas y ${12 - vacas} gallinas ✓`, 'to'));
  };
  // Suma 36 y diferencia 6: se quita la ventaja, se reparte, se devuelve; en el plano es un cruce.
  const sumaDif = (v, K) => {
    const aparte = 40 * v.q * (1 - v.m), t = v.r > 0.5 ? '15' : '?';
    let h = K.f(v.a, K.t(62, 40, 'menor', 's tm', 'end') + K.t(62, 74, 'mayor', 's tm', 'end') + K.r(70, 22, 120, 26, 'fa', 4) + K.t(130, 40, t) +
      K.r(70, 56, 120, 26, 'fa', 4) + K.t(130, 74, t) + K.f(1 - 0.55 * v.q * (1 - v.m), K.r(190 + aparte, 56, 48, 26, 'fg', 4) + K.t(214 + aparte, 74, '6')) +
      K.t(298, 40, v.m > 0.5 ? 'suman 36' : v.q > 0.5 ? 'quedan 30' : 'suman 36', 's'));
    h += K.f(v.m, K.cota(70, 92, 238, 92, '21', 'tg'));
    const E = VV.ejes(70, 232, 200, 100, { xmax: 36, ymax: 36, xp: 12, yp: 12 }), P = (x, y) => [E.px(x), E.py(y)];
    return h + K.f(v.p, E.h + K.l(...P(0, 36), ...P(36, 0), 'lg gr') + K.l(...P(0, 6), ...P(30, 36), 'lf gr') + K.t(212, 195, 'suman 36', 's tg', 'start') +
      K.t(244, 143, 'se llevan 6', 's tf', 'start') + VV.punto(...P(15, 21), 'fA', 5) + K.t(136, 178, '(15, 21)', 's ta', 'end') + K.t(278, 236, 'menor', 's tm', 'start') + K.t(76, 128, 'mayor', 's tm', 'start'));
  };
  // Los puntos 3 y 5 en la recta: sumar y doblar conservan el orden; por −1 lo voltean.
  const volteo = (v, K) => {
    const X = n => 170 + 15 * n, num = n => String(Math.round(n)).replace('-', '−');
    let h = K.l(14, 92, 326, 92, 'lm');
    for (let i = -10; i <= 10; i++) h += K.l(X(i), i % 2 ? 89 : 86, X(i), i % 2 ? 95 : 98, 'lm') + (i % 2 ? '' : K.t(X(i), 116, num(i), 's tm'));
    h += K.f(v.q ? 1 : v.g, K.c(X(3), 92, 5, 'fc') + K.c(X(5), 92, 5, 'fc'));   // de dónde parte cada operación: 3 y 5
    h += K.c(X(v.a), 92, 7, 'fa') + K.c(X(v.b), 92, 7, 'fg') + K.t(X(v.b), 54, num(v.b), 'b tg') + K.t(X(v.a), 76, num(v.a), 'b ta');
    return h + (v.q ? VV.chip(170, 20, v.q, 'fc') : '') + K.t(170, 152, v.t.replace('<', '&lt;').replace('>', '&gt;'), 'B') + K.f(v.e, VV.punto(X(v.b), 92, 'fG', 6) + K.t(170, 180, 'el mayor quedó como el menor', 's tf'));
  };
  // La frase, el signo y la recta: hacia dónde se pinta y si el 10 entra.
  const palabras = (v, K) => {
    const X = n => 170 + 34 * (n - 10), fin = X(10 + 4 * v.d * v.r);
    let h = K.t(170, 28, v.t, 'b') + K.t(170, 62, v.s.replace('<', '&lt;').replace('>', '&gt;'), 'B ta') + K.l(18, 94, 322, 94, 'lm');
    for (let i = 6; i <= 14; i++) h += K.l(X(i), 89, X(i), 99, 'lm') + K.t(X(i), 120, i, 's tm');
    h += K.f(1 - 0.75 * v.n, K.r(Math.min(170, fin), 88, Math.abs(fin - 170), 12, 'fa', 2) + VV.flecha(170, 94, fin, 94, 'la gr', { fluye: true }));
    h += K.f(v.r, (v.e > 0.5 ? K.c(170, 94, 9, 'fG') : K.c(170, 94, 9, 'fc') + K.arc(170, 94, 9, 0, 360, 'lg gr')) + K.t(170, 148, v.e > 0.5 ? 'el 10 entra' : 'el 10 no entra', 'tg'));
    return h + K.f(v.n, [11, 12, 13, 14].map(i => K.c(X(i), 94, 7, 'fF')).join('') + K.t(170, 178, 'personas: 11, 12, 13, 14, …', 's tf'));
  };

  xpLec('icf-ma-ecuaciones-1', [
    ['La balanza',
      xpMira('dibujo', 'Empecemos por la idea: una ecuación es una **balanza derecha**.', { dib: bal, v: { a: 4, b: 3, c: 2, d: 13, t: '4x + 3 = 2x + 13' }, alto: 176 }, [
        ['Cuatro cajas y 3 pesan lo mismo que dos cajas y 13.', {}],
        ['Se quitan dos cajas de cada lado.', { a: 2, c: 0, t: '2x + 3 = 13' }],
        ['Se quitan tres de cada lado.', { b: 0, d: 10, t: '2x = 10' }],
        ['Y se reparte en dos: cada caja pesa cinco.', { a: 1, d: 5, t: 'x = 5' }],
        ['Siempre lo mismo en los dos lados.', {}],
      ], 'Lo que haces en un lado lo haces en el otro.'),
      xpHaz('fichas', '$6x + 2 = 4x + 14$. Pon lo que queda al quitar $4x$ y 2, y el valor de x.', { slots: fila('2x =', 'x ='), fichas: ['12', '6', '16', '8', '10'], meta: ['12', '6'], alto: 96, pista: 'Quita lo mismo de los dos lados.' }, '$2x = 12$ y $x = 6$.')],
    ['De la frase a la letra',
      xpMira('dibujo', 'Segunda idea: se le pone **x** a lo que no se sabe y lo demás se escribe con ella.', { dib: tresEdades, v: { a: 0, b: 0, c: 0, g: 0, r: 0 }, alto: 218 }, [
        ['No sabemos cuánto tiene Ana: le decimos equis.', { a: 1 }],
        ['Beto tiene cuatro más que Ana.', { b: 1 }],
        ['Caro tiene el doble de Beto, con los cuatro incluidos.', { c: 1 }],
        ['Si juntos tienen 52, se suman las tres.', { g: 1 }, '$4x + 12 = 52$'],
        ['Cuarenta en cuatro partes: Ana tiene diez.', { r: 1 }, '$x = 10$'],
      ], 'Una sola letra, y todo escrito con ella.'),
      xpHaz('fichas', 'Iris tiene x años; su tío, el triple menos 5. Pon la edad del tío y la suma de las dos.', { slots: fila('tío', 'suma'), fichas: ['3x − 5', '4x − 5', '5 − 3x', '3x − 4', '4x + 5'], meta: ['3x − 5', '4x − 5'], alto: 96, pista: 'Al triple se le quitan 5; después suma x.' }, '$x + 3x - 5 = 4x - 5$.')],
    ['Comprobar',
      xpMira('dibujo', 'Tercera idea: el valor se **lleva al enunciado**.', { dib: comprueba, v: { a: 0, q: 0, r: 0, s: 0, t: 0 }, alto: 210 }, [
        ['Dos números suman 37 y uno tiene 9 más.', { a: 1 }, '$x + x + 9 = 37$'],
        ['Sin los nueve quedan 28: el menor es catorce.', { q: 1 }, '$28 \\div 2 = 14$'],
        ['El mayor tiene nueve más.', { r: 1 }],
        ['Se comprueba: suman lo que dice el enunciado.', { s: 1 }, '$14 + 23 = 37$'],
        ['Si no cuadra, se revisa la ecuación, no el enunciado.', { t: 1 }],
      ], 'Responde lo que preguntan y comprueba.'),
      xpHaz('fichas', 'Tres números seguidos suman 63. Pon el menor y el mayor.', { slots: fila('menor', 'mayor'), fichas: ['20', '22', '21', '19', '23'], meta: ['20', '22'], alto: 96, pista: 'El del medio es el promedio.' }, '$63 \\div 3 = 21$: 20, 21 y 22.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un terreno es 8 m más largo que ancho y su cerca mide 76 m. Pon el ancho y el largo.', { slots: fila('ancho', 'largo'), fichas: ['15', '23', '30', '38', '19'], meta: ['15', '23'], alto: 96, pista: 'Medio borde es un ancho y un largo: 38.' }, '$2a + 8 = 38$: 15 y 23.')],
  ], 'Nombra, plantea, equilibra y comprueba.');

  xpLec('icf-ma-ecuaciones-2', [
    ['Lo semejante se junta',
      xpMira('dibujo', 'Empecemos por la idea: se juntan los de la **misma clase**.', { dib: semejantes, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
        ['Tenemos $3x^2 + 5x + 7 - 3x - 3$.', { a: 1 }],
        ['De equis cuadrado solo hay uno.', { b: 1 }],
        ['Cinco equis menos tres equis.', { c: 1 }, '$5x - 3x = 2x$'],
        ['Y de números, siete menos tres.', { d: 1 }, '$7 - 3 = 4$'],
        ['Equis y equis cuadrado no se juntan.', { e: 1 }],
      ], 'x con x, x² con x², números con números.'),
      xpHaz('fichas', 'Junta $9x + 4 - 6x + 2$.', { slots: fila('de x', 'números'), fichas: ['3x', '6', '15x', '2', '9x'], meta: ['3x', '6'], alto: 96, pista: 'El signo va con su término.' }, '$3x + 6$.')],
    ['Un producto es un rectángulo',
      xpMira('dibujo', 'Segunda idea: $(x + 5)(x + 2)$ es un **rectángulo** con cuatro pedazos.', { dib: rec, v: { p: 0, q: 0, t: '' }, alto: 186 }, [
        ['El cuadrado grande mide equis por equis.', {}],
        ['Una franja mide cinco por equis y otra, dos por equis.', { p: 1 }],
        ['La esquina mide cinco por dos.', { q: 1 }, '$5 \\cdot 2 = 10$'],
        ['Las franjas se juntan: siete equis.', { t: 'x² + 7x + 10' }, '$5x + 2x = 7x$'],
        ['Al revés: de la suma se vuelve al rectángulo.', {}],
      ], 'Cuatro pedazos; las dos franjas se juntan.'),
      xpHaz('fichas', '$(x + 3)(x + 8)$: pon las franjas juntas y la esquina.', { slots: fila('franjas', 'esquina'), fichas: ['11x', '24', '24x', '11', '5x'], meta: ['11x', '24'], alto: 96, pista: 'Las franjas se suman; la esquina se multiplica.' }, '$x^2 + 11x + 24$.')],
    ['Sacar lo común',
      xpMira('dibujo', 'Tercera idea: el **factor común** es el alto que comparten.', { dib: factorComun, v: { a: 0, k: 0, c: 0, d: 0, f: 0 }, alto: 210 }, [
        ['Tenemos diez equis más quince.', { a: 1 }, '$10x + 15$'],
        ['Cinco divide a los dos: es el alto.', { k: 1 }],
        ['Diez equis entre cinco.', { c: 1 }, '$10x \\div 5 = 2x$'],
        ['Y quince repartido entre cinco.', { d: 1 }, '$15 \\div 5 = 3$'],
        ['Queda cinco por todo el paréntesis.', { f: 1 }, '$5(2x + 3)$'],
      ], 'Saca lo que divide a todos y déjalo afuera.'),
      xpHaz('fichas', '$14x + 35$. Pon el factor común y lo que queda adentro.', { slots: fila('factor', 'adentro'), fichas: ['7', '2x + 5', '14', '2x + 35', '5x + 2'], meta: ['7', '2x + 5'], alto: 96, pista: 'Busca el número más grande que divide a los dos.' }, '$7(2x + 5)$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Si $a + b = 12$, pon el valor de $5a + 5b$ y el de $5a + 5b - 8$.', { slots: fila('5a + 5b', 'menos 8'), fichas: ['60', '52', '17', '9', '68'], meta: ['60', '52'], alto: 96, pista: 'Saca el 5 y usa la suma.' }, '$5 \\cdot 12 = 60$ y $60 - 8 = 52$.')],
  ], 'Junta, arma el rectángulo y saca lo común.');

  xpLec('icf-ma-ecuaciones-3', [
    ['Comparar recibos',
      xpMira('dibujo', 'Empecemos por la idea: al **restar**, lo igual desaparece.', { dib: rbo, v: { p: 2, q: 5, s: 19, r: 25, t: '' }, alto: 178 }, [
        ['Tres cuadros y dos círculos valen 19.', {}],
        ['Tres cuadros y cinco círculos, 25.', {}],
        ['Los cuadros son iguales: no cuentan en la diferencia.', { t: '5 − 2 = 3 círculos más' }],
        ['Tres círculos más valen seis más: dos cada uno.', { t: '25 − 19 = 6' }, '$6 \\div 3 = 2$'],
        ['Sin los círculos, tres cuadros valen quince.', { t: '19 − 4 = 15' }, '$15 \\div 3 = 5$'],
      ], 'Resta los recibos: solo queda lo distinto.'),
      xpHaz('fichas', 'Dos tintos y un pan valen 11; dos tintos y cuatro panes, 20. Pon un pan y un tinto.', { slots: fila('pan', 'tinto'), fichas: ['3', '4', '9', '5', '8'], meta: ['3', '4'], alto: 96, pista: 'Tres panes más valen 9 más.' }, '$9 \\div 3 = 3$ y $(11 - 3) \\div 2 = 4$.')],
    ['Suponer que todos son iguales',
      xpMira('dibujo', 'Segunda idea: **supón** que todos son de una clase y corrige.', { dib: granja, v: { a: 0, g: 0, f: 0, c: 0 }, alto: 202 }, [
        ['Doce animales, entre gallinas y vacas, con 34 patas.', { a: 1 }],
        ['Si todas fueran gallinas habría 24 patas.', { g: 1 }, '$12 \\cdot 2 = 24$'],
        ['Faltan diez patas para completar.', { f: 1 }, '$34 - 24 = 10$'],
        ['Cambiar una gallina por una vaca suma dos.', { c: 1 }, '$4 - 2 = 2$'],
        ['Hay cinco vacas y siete gallinas.', { c: 5 }, '$10 \\div 2 = 5$'],
      ], 'Supón, mira lo que falta y reparte entre lo que sube cada cambio.'),
      xpHaz('fichas', 'Hay 16 boletas de 3 y de 8 que suman 78. Pon lo que sumarían todas de 3 y cuántas son de 8.', { slots: fila('todas de 3', 'de 8'), fichas: ['48', '6', '10', '30', '128'], meta: ['48', '6'], alto: 96, pista: 'Faltan 30 y cada cambio sube 5.' }, '$16 \\cdot 3 = 48$; $30 \\div 5 = 6$.')],
    ['Suma y diferencia',
      xpMira('dibujo', 'Tercera idea: con la **suma** y la **diferencia** se hallan los dos.', { dib: sumaDif, v: { a: 0, q: 0, r: 0, m: 0, p: 0 }, alto: 256 }, [
        ['Dos números suman 36 y se llevan 6.', { a: 1 }],
        ['Se quita la ventaja.', { q: 1 }, '$36 - 6 = 30$'],
        ['Quedan dos iguales: el menor.', { r: 1 }, '$30 \\div 2 = 15$'],
        ['El mayor tiene seis más.', { m: 1 }, '$15 + 6 = 21$'],
        ['En el plano es el punto donde se cruzan dos rectas.', { p: 1 }],
      ], 'Quita la ventaja, reparte y devuélvela.'),
      xpHaz('fichas', 'Dos hermanos tienen juntos 52 años y se llevan 8. Pon la edad de cada uno.', { slots: fila('menor', 'mayor'), fichas: ['22', '30', '44', '26', '34'], meta: ['22', '30'], alto: 96, pista: 'Quita los 8 y parte en dos.' }, '$44 \\div 2 = 22$ y $22 + 8 = 30$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Se mezclan 4 L de jugo puro con agua hasta que el jugo sea el 20 % de todo. Pon el total de litros y el agua agregada.', { slots: fila('total', 'agua'), fichas: ['20', '16', '8', '24', '5'], meta: ['20', '16'], alto: 96, pista: '4 L son la quinta parte del total.' }, '$4 \\cdot 5 = 20$ y $20 - 4 = 16$.')],
  ], 'Compara, supón o usa suma y diferencia.');

  xpLec('icf-ma-ecuaciones-4', [
    ['Muchas respuestas',
      xpMira('dibujo', 'Empecemos por la idea: una desigualdad la cumplen **muchos** números.', { dib: ray, v: { b: 2, d: 1, e: 0, t: 'x > 2' }, alto: 110 }, [
        ['Los mayores que dos se pintan hacia la derecha.', {}],
        ['El dos no entra: el círculo queda vacío.', {}],
        ['Con mayor o igual, sí entra: se llena.', { e: 1, t: 'x ≥ 2' }],
        ['Menores que tres: hacia la izquierda.', { b: 3, d: -1, e: 0, t: 'x < 3' }],
        ['Prueba un número pintado para comprobar.', { t: '1 < 3' }],
      ], 'Pinta hacia donde se cumple y decide si el borde entra.'),
      xpHaz('dibujo', 'Pinta $x \\le -1$: mueve el borde, el lado y si entra.', { dib: ray, v: { b: 0, d: 1, e: 0 }, metas: { b: -1, d: -1, e: 1 }, alto: 270, manijas: [{ k: 'b', min: -5, max: 5, paso: 1, et: 'borde' }, { k: 'd', min: -1, max: 1, paso: 2, et: 'lado' }, { k: 'e', min: 0, max: 1, paso: 1, et: 'entra' }], lee: v => `$x ${v.d > 0 ? (v.e ? '\\ge' : '>') : (v.e ? '\\le' : '<')} ${v.b}$`, dice: () => 'Menor o igual: hacia la izquierda y con el borde.' }, 'El borde −1 entra y se pinta a la izquierda.')],
    ['El signo que se voltea',
      xpMira('dibujo', 'Segunda idea: multiplicar o dividir por un **negativo** voltea el signo.', { dib: volteo, v: { a: 3, b: 5, g: 0, e: 0, q: '', t: '' }, alto: 190 }, [
        ['Tres es menor que cinco.', { t: '3 < 5' }],
        ['Si a los dos se les suma cuatro, sigue igual.', { a: 7, b: 9, q: '3 y 5, + 4', t: '7 < 9' }],
        ['Si los dos se doblan, también.', { a: 6, b: 10, q: '3 y 5, · 2', t: '6 < 10' }],
        ['Con menos uno quedan al otro lado del cero.', { a: -3, b: -5, g: 1, q: '3 y 5, · (−1)', t: '−3 > −5' }],
        ['El más grande pasó a ser el más pequeño.', { e: 1 }],
      ], 'Solo un negativo que multiplica o divide lo voltea.'),
      xpHaz('fichas', 'Resuelve $-3x < 12$ y $2x - 1 \\ge 9$.', { slots: fila('primera', 'segunda'), fichas: ['x > −4', 'x ≥ 5', 'x < −4', 'x ≥ 4', 'x ≤ 5'], meta: ['x > −4', 'x ≥ 5'], alto: 96, pista: 'En la primera se divide entre un negativo.' }, '$x > -4$ y $2x \\ge 10$.')],
    ['Como máximo, al menos',
      xpMira('dibujo', 'Tercera idea: las palabras dicen **qué signo** va.', { dib: palabras, v: { r: 0, d: -1, e: 1, n: 0, t: '', s: '' }, alto: 190 }, [
        ['«Como máximo 10» permite diez o menos.', { r: 1, t: '«como máximo 10»', s: 'x ≤ 10' }],
        ['«Al menos 10» permite diez o más.', { d: 1, t: '«al menos 10»', s: 'x ≥ 10' }],
        ['«Menos de 10» no deja entrar al diez.', { d: -1, e: 0, t: '«menos de 10»', s: 'x < 10' }],
        ['Y «más de 10» tampoco.', { d: 1, t: '«más de 10»', s: 'x > 10' }],
        ['Si son personas o cajas, la respuesta es entera.', { n: 1 }],
      ], 'Máximo ≤, al menos ≥; con «de» el borde no entra.'),
      xpHaz('fichas', 'Con 100 mil se pagan 28 de entrada y 9 por juego. Pon lo que queda para juegos y cuántos como máximo.', { slots: fila('queda', 'máximo'), fichas: ['72', '8', '11', '128', '9'], meta: ['72', '8'], alto: 96, pista: 'Quita la entrada y reparte.' }, '$100 - 28 = 72$ y $72 \\div 9 = 8$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un ascensor aguanta 500 kg. Suben 2 personas de 70 y cajas de 25. Pon los kilos libres y las cajas como máximo.', { slots: fila('libres', 'cajas'), fichas: ['360', '14', '15', '430', '20'], meta: ['360', '14'], alto: 96, pista: 'Las cajas no se parten.' }, '$500 - 140 = 360$; $360 \\div 25 = 14.4$: 14.')],
  ], 'Pinta, cuida el signo y lee bien las palabras.');
}
;
//#archivo js/explora-icf-ma-7-pasos.js
// Preicfes · Matemáticas, mundo 7 «Ecuaciones en Contexto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación
// empieza desde cero (qué es una letra, despejar, el plano), sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Balanza de dulces: una caja (x o su valor) con n dulces sueltos a la izquierda y r dulces a la derecha.
  const caja = (v, K) => {
    let h = K.l(20, 118, 320, 118, 'lm') + K.r(24, 62, 52, 52, 'fa', 6) + K.t(50, 96, v.k ? String(Math.round(v.k)) : 'x', 'b') + K.t(170, 98, '=', 'b');
    for (let i = 0; i < Math.round(v.n); i++) h += K.c(96 + i * 22, 102, 9, 'fg');
    for (let i = 0; i < Math.round(v.r); i++) h += K.c(196 + (i % 6) * 22, 102 - Math.floor(i / 6) * 22, 9, 'fg');
    return h + K.t(170, 150, v.t || '', 'ta');
  };
  // Piezas de álgebra: a cuadrados grandes (x²), b barras (x) y c cuadraditos (1).
  const piezas = (v, K) => {
    let h = '', x = 20;
    for (let i = 0; i < Math.round(v.a); i++) { h += K.r(x, 30, 48, 48, 'fa', 3); x += 54; }
    for (let i = 0; i < Math.round(v.b); i++) { h += K.r(x, 30, 14, 48, 'fg', 2); x += 20; }
    for (let i = 0; i < Math.round(v.c); i++) h += K.r(x + (i % 2) * 18, 30 + Math.floor(i / 2) * 18, 14, 14, 'ff', 2);
    return h + K.t(170, 118, v.t || '', 'ta');
  };
  // Plano de 0 a 10: la recta x + y = 10 (a), la recta y = x − 4 (b) y su cruce (p).
  const cruce = (v, K) => {
    const X = x => 40 + x * 24, Y = y => 170 - y * 15;
    let h = K.l(X(0), Y(0), X(10.5), Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(10.5), 'lm');
    for (let i = 2; i <= 10; i += 2) h += K.t(X(i), Y(0) + 15, i, 's tm') + K.t(X(0) - 6, Y(i) + 4, i, 's tm', 'end');
    h += K.f(v.a, K.l(X(0), Y(10), X(10), Y(0), 'la gr') + K.t(X(1.2), Y(9.6), 'suman 10', 's ta', 'start'));
    h += K.f(v.b, K.l(X(4), Y(0), X(10), Y(6), 'lg gr') + K.t(X(9.6), Y(6.4), 'uno 4 más', 's tg', 'end'));
    return h + K.f(v.p, K.l(X(7), Y(3), X(7), Y(0), 'lg d') + K.l(X(0), Y(3), X(7), Y(3), 'lg d') + K.c(X(7), Y(3), 7, 'fF') + K.t(318, 40, v.t || '', 'b', 'end'));
  };
  // Recta de −6 a 6 con dos puntos a y b y el letrero s arriba.
  const recta = (v, K) => {
    const X = n => 170 + n * 24;
    let h = K.l(20, 70, 320, 70, 'lm');
    for (let i = -6; i <= 6; i++) h += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 94, String(i).replace('-', '−'), 's tm');
    return h + K.c(X(v.a), 70, 7, 'fa') + K.c(X(v.b), 70, 7, 'fg') + K.t(170, 34, v.s || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // El paseo: el bus se paga una vez y cada persona suma 45; la barra de 525 está a escala.
  const paseo = (v, K) => {
    let bus = K.r(20, 18, 92, 38, 'fg', 8) + K.c(38, 58, 7, 'fk') + K.c(94, 58, 7, 'fk') + K.t(66, 51, '120 mil', 's');
    for (let i = 0; i < 4; i++) bus += K.r(28 + 20 * i, 23, 16, 13, 'fc', 3);
    let h = K.f(v.a, bus + K.t(228, 80, '45 mil por persona', 's ta')) + K.f(v.b, K.t(66, 82, 'una sola vez', 's tg'));
    for (let i = 0; i < 9; i++) {
      const x = 142 + 20 * i;
      h += K.f(lim(v.k - i), `<g class="xv-flota" style="--xd:${-i * 0.35}s">` + K.c(x, 26, 6, 'fa') + K.l(x, 32, x, 48, 'la') + K.l(x - 6, 39, x + 6, 39, 'la') + K.l(x, 48, x - 5, 59, 'la') + K.l(x, 48, x + 5, 59, 'la') + '</g>');
    }
    if (v.e > 0.5 && v.k < 5 && v.n < 0.5) h += K.t(280, 46, '…', 'b ta');
    h += K.f(v.e, K.t(170, 104, '45x + 120 = 525', 'b')) + K.f(v.g, K.t(298, 104, 'x = 9', 'b ta'));
    h += K.f(v.b, K.r(20, 116, 68.6, 28, 'fg', 3) + K.t(54, 135, '120', 's'));
    h += K.f(v.e * (1 - lim(v.n * 4)), K.r(88.6, 116, 231.4, 28, 'fa d', 3) + K.t(204, 135, '45x', 's'));
    for (let i = 0; i < 9; i++) h += K.f(lim(v.n - i), K.r(88.6 + 25.7 * i, 116, 24.7, 28, 'fa', 2) + K.t(101 + 25.7 * i, 135, '45', 's'));
    h += K.f(v.g, K.cota(20, 154, 320, 154, '525 mil'));
    let mal = '';
    for (let i = 0; i < 11; i++) mal += K.r(20 + 25.7 * i, 184, 24.7, 22, 'ff d', 2);
    return h + K.f(v.w, mal + K.r(302.7, 184, 17.2, 22, 'ff', 2) + K.t(170, 226, '525 ÷ 45 ≈ 11.7 personas: mal', 's tf'));
  };
  // Reemplazar x = −2: el paréntesis entra a la fórmula y los cuadritos cuentan cada resultado.
  const reemplaza = (v, K) => {
    let h = K.t(136, 34, '3 ·', 'B', 'end') + K.t(156, 34, '(', v.p > 0.5 ? 'B tf' : 'B') + K.t(224, 34, ')²', v.p > 0.5 ? 'B tf' : 'B') + (v.a < 0.35 ? K.t(188, 34, 'x', 'B ta') : '');
    h += VV.chip(188, 78 - 53 * v.a, v.a > 0.35 ? '−2' : 'x = −2', 'fg');
    for (let g = 0; g < 3; g++) {
      let q = '';
      for (let c = 0; c < 4; c++) q += K.r(92 + 52 * g + 15 * (c % 2), 58 + 15 * Math.floor(c / 2), 14, 14, 'fa', 2);
      h += K.f(lim(v.n * 3 - g), q + K.t(106.5 + 52 * g, 104, '4', 's ta'));
    }
    h += K.f(v.n, K.t(262, 80, '= 12', 'b ta', 'start'));
    let r = '';
    for (let c = 0; c < Math.round(36 * v.m); c++) r += K.r(40 + 12 * (c % 6), 118 + 12 * Math.floor(c / 6), 11, 11, 'fg', 2);
    h += r + K.f(v.m, K.t(220, 144, '(3 · (−2))²', 'tg') + K.t(220, 172, '= (−6)² = 36', 'b tg'));
    return h + K.f(v.e, K.t(170, 214, 'sin paréntesis: 3 · −2² = −12', 'tf') + K.t(170, 236, 'es el error típico', 's tf'));
  };
  // Cien boletas y 2 600 mil: se suponen todas generales y cada VIP completa 30 más.
  const concierto = (v, K) => {
    const vip = Math.round(v.n), plata = Math.round(2000 * v.d + 30 * v.n), mil = x => (x >= 1000 ? `${Math.floor(x / 1000)} ${String(x % 1000).padStart(3, '0')}` : x);
    let g = '';
    for (let j = 0; j < 5; j++) for (let i = 0; i < 20; i++) g += K.r(50 + 12 * i, 28 + 12 * j, 10, 10, j === 4 && i < vip ? 'fg' : v.d > 0.5 ? 'fa' : 'fc', 2);
    let h = K.f(v.a, K.t(170, 18, '100 boletas · 2 600 mil')) + K.f(v.b, g + K.t(90, 110, 'g + v = 100', 'ta')) + K.f(v.c, K.t(250, 110, '20g + 50v = 2 600', 'tg'));
    h += K.f(v.a, VV.barra(30, 142, 280, 14, plata / 2600, 'fg', `dinero: ${mil(plata)} mil`, 'meta: 2 600'));
    h += v.d > 0.02 ? (vip >= 20 ? K.t(170, 180, '20 VIP y 80 generales ✓', 'to') : K.t(170, 180, `faltan ${mil(2600 - plata)} mil`, 'tf')) : K.f(v.c, K.t(170, 180, 'general: 20 mil · VIP: 50 mil', 's tm'));
    return h + K.f(v.e, K.pl([[44, 95], [136, 95], [136, 117], [44, 117], [44, 95]], 'la') + K.pl([[182, 95], [318, 95], [318, 117], [182, 117], [182, 95]], 'lg') +
      K.t(159, 112, '≠', 'b tf') + VV.chip(170, 214, 'una cuenta boletas, la otra pesos', 'ff'));
  };
  // Meta de 150 mil con ventas de 12 mil: 12.5 no existe, 12 no alcanza, 13 sí.
  const ventas = (v, K) => {
    let h = K.f(v.a, K.t(30, 26, `${Math.round(v.n * 10) / 10} ventas → ${Math.round(12 * v.n)} mil`, 'b', 'start') + K.l(30, 112, 318, 112, 'lm') +
      K.l(300, 60, 300, 120, 'lf gr') + K.t(300, 52, 'meta 150', 's tf'));
    for (let i = 0; i < 13; i++) {
      const f = lim(v.n - i);
      if (f > 0.02) h += K.r(30 + 21.6 * i, 76, 21.6 * f - 1, 32, f < 0.99 ? 'ff d' : i === 12 ? 'fo' : 'fa', 3) + (f > 0.99 && i < 12 ? K.t(40.3 + 21.6 * i, 97, '12', 's') : '');
    }
    h += K.f(v.g, K.r(289.2, 76, 10.8, 32, 'ff d', 1));
    return h + K.t(170, 144, v.q, v.q.includes('✓') ? 'to' : 'ta') + K.t(170, 174, v.w, 'tf');
  };

  xpAmplia('icf-ma-ecuaciones-1', {
    conecta: 'icf-ma-lineal-2',
    desde: [
      ['Desde cero: la letra y despejar',
        xpMira('dibujo', 'Antes de plantear: una **letra** es una caja cerrada que guarda un número que todavía no sabemos.', { dib: caja, v: { n: 0, r: 0, k: 0, t: '' }, alto: 160 }, [
          ['En matemáticas, una letra representa lo que todavía no se sabe.', {}],
          ['Aquí la letra es una caja cerrada: adentro hay dulces que no vemos.', { t: 'x = ¿cuántos hay?' }],
          ['La caja y tres dulces sueltos pesan como once dulces.', { n: 3, r: 11, t: 'x + 3 = 11' }],
          ['Despejar es dejar sola la caja: se quitan tres dulces de cada lado.', { n: 0, r: 8, t: 'x = 11 − 3' }],
          ['En la caja hay ocho. Se comprueba: ocho más tres da once.', { k: 8, t: 'x = 8' }, '$8 + 3 = 11$'],
        ], 'Despejar es dejar la letra sola haciendo lo mismo en los dos lados.'),
        xpHaz('fichas', 'Una caja y 5 dulces pesan como 12 dulces. Pon lo que se quita de cada lado y lo que hay en la caja.', { slots: fila('se quita', 'en la caja'), fichas: ['5', '7', '12', '17', '6'], meta: ['5', '7'], alto: 96, pista: 'Para dejar la caja sola, quita lo que la acompaña, en los dos lados.' }, '$x + 5 = 12$, así que $x = 7$.')],
    ],
    despues: [
      ['Más difícil: una vez o por persona',
        xpMira('dibujo', 'El dato que más despista: lo que se paga **una vez** y lo que se paga **por persona**.', { dib: paseo, v: { a: 0, b: 0, e: 0, k: 0, n: 0, g: 0, w: 0 }, alto: 232 }, [
          ['Un paseo cobra un bus de 120 mil para todos y 45 mil por persona.', { a: 1, k: 1 }],
          ['El bus se paga una sola vez: va suelto.', { b: 1 }],
          ['Lo de cada persona se repite: va con la letra.', { e: 1, k: 4 }, '$45x + 120 = 525$'],
          ['Pagaron 525 mil: se quita el bus y se reparte. Fueron nueve.', { k: 9, n: 9, g: 1 }, '$405 \\div 45 = 9$'],
          ['Error típico: repartir 525 entre 45 sin quitar el bus.', { w: 1 }, '$525 \\div 45 \\approx 11.7$'],
        ], 'Lo que se repite va con la letra; lo que se paga una vez va suelto.'),
        xpHaz('fichas', 'Una cancha cobra 60 mil de alquiler y 8 mil por jugador. Pagaron 172 mil. Pon lo que pagaron los jugadores y cuántos eran.', { slots: fila('jugadores', 'cuántos'), fichas: ['112', '14', '21', '172', '8'], meta: ['112', '14'], alto: 96, pista: 'Primero quita lo que se paga una sola vez.' }, '$172 - 60 = 112$ y $112 \\div 8 = 14$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Lina pagó 30 mil por **un** estuche de 6 mil y varios cuadernos de 4 mil. ¿Qué ecuación da los cuadernos c?', { letras: ['A', 'B', 'C', 'D'], paras: [['4c + 6 = 30'], ['6c + 4 = 30'], ['10c = 30'], ['4c = 30 + 6']] }, [
        ['Antes de mirar opciones: qué se repite y qué se paga una vez.', {}],
        ['Esta pone el precio del estuche con la c: cambia los papeles.', { luz: [1], nota: { 1: 'papeles cambiados' } }],
        ['Esta cobra el estuche con cada cuaderno: confunde total y unidad.', { luz: [2], nota: { 2: 'estuche repetido' } }],
        ['Esta suma el estuche al total en vez de quitarlo.', { luz: [3], nota: { 3: 'signo al revés' } }],
        ['Cuatro por cada cuaderno y un estuche suelto: esta sí.', { luz: [0], nota: { 0: 'sirve' } }],
        ['Comprueba: con seis cuadernos, 24 más 6 da 30.', { luz: [0] }, '$4 \\cdot 6 + 6 = 30$'],
      ], 'Busca la ecuación que respeta qué se repite y qué va una vez, y compruébala.'),
      xpHaz('hoja', 'Un taller cobra 15 mil por revisar la moto y 9 mil por cada repuesto. La cuenta fue de 51 mil. Subraya la ecuación de los repuestos r.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['15r + 9 = 51'], ['9r = 51 + 15'], ['9r + 15 = 51'], ['24r = 51']], pista: 'La revisión se cobra una sola vez; ¿cuál número va con la r?' }, '$9r + 15 = 51$: fueron cuatro repuestos.')],
    cierre: 'Letra para lo que no sabes, lo repetido con la letra, lo de una vez suelto, y siempre comprobar.',
  });

  xpAmplia('icf-ma-ecuaciones-2', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: piezas, potencias y coeficientes',
        xpMira('dibujo', 'Una **expresión** es una cuenta con letras. Se puede armar con piezas, como un rompecabezas.', { dib: piezas, v: { a: 0, b: 0, c: 0, t: '' }, alto: 130 }, [
          ['En la lección anterior viste que la letra guarda un número que no sabemos.', {}],
          ['Una barra de largo x y ancho 1 vale x.', { b: 1, t: 'x' }],
          ['Un cuadrado de lado x vale x por x: se escribe x².', { a: 1, b: 0, t: 'x² = x · x' }],
          ['Cada cuadradito suelto vale uno: son los números.', { b: 1, c: 3, t: 'x² + x + 3' }],
          ['El número delante de la letra cuenta piezas iguales: es el coeficiente.', { b: 4, t: 'x² + 4x + 3' }],
        ], 'x² es x por x; el coeficiente cuenta cuántas piezas iguales hay.'),
        xpHaz('fichas', 'Hay 2 cuadrados grandes, 5 barras y 1 cuadradito. Pon el coeficiente de x² y el de x.', { slots: fila('de x²', 'de x'), fichas: ['2', '5', '1', '7', '10'], meta: ['2', '5'], alto: 96, pista: 'El coeficiente cuenta las piezas de una misma clase.' }, 'Se escribe $2x^2 + 5x + 1$.')],
    ],
    despues: [
      ['Más difícil: reemplazar con negativos',
        xpMira('dibujo', 'Al **reemplazar** un negativo, el paréntesis decide el resultado. Mira $3x^2$ con $x = -2$.', { dib: reemplaza, v: { a: 0, p: 0, n: 0, m: 0, e: 0 }, alto: 244 }, [
          ['Reemplazar es poner el número donde está la letra, entre paréntesis.', { a: 1 }],
          ['El paréntesis protege el signo: menos dos al cuadrado.', { p: 1 }],
          ['Primero la potencia y después el producto: da doce.', { n: 1 }, '$(-2)^2 = 4$'],
          ['Si el tres también está adentro del paréntesis, todo se eleva: treinta y seis.', { m: 1 }],
          ['Sin paréntesis saldría menos doce: es el error típico.', { e: 1 }],
        ], 'Reemplaza con paréntesis y haz primero la potencia.'),
        xpHaz('fichas', 'Con $x = -3$, pon el valor de $2x^2$ y el de $5 - x$.', { slots: fila('2x²', '5 − x'), fichas: ['18', '8', '−18', '2', '36'], meta: ['18', '8'], alto: 96, pista: 'Pon −3 entre paréntesis; menos por menos da más.' }, '$2 \\cdot 9 = 18$ y $5 - (-3) = 8$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un rectángulo mide x de ancho; el largo es el doble del ancho más 4. ¿Qué expresión da su **perímetro**?', { letras: ['A', 'B', 'C', 'D'], paras: [['6x + 8'], ['3x + 4'], ['2x² + 4x'], ['4x + 8']] }, [
        ['Primero se escribe el largo con la letra: dos x más cuatro.', {}, '$2x + 4$'],
        ['Esta suma un ancho y un largo: es medio perímetro.', { luz: [1], nota: { 1: 'medio borde' } }],
        ['Esta multiplica ancho por largo: es el área, no el borde.', { luz: [2], nota: { 2: 'es el área' } }],
        ['Esta cuenta solo los dos largos y olvida los anchos.', { luz: [3], nota: { 3: 'faltan anchos' } }],
        ['Dos anchos y dos largos dan seis x más ocho: sirve.', { luz: [0], nota: { 0: 'sirve' } }, '$2x + 2(2x + 4)$'],
        ['Prueba con x = 1: lados 1 y 6, borde 14.', { luz: [0] }, '$6 + 8 = 14$'],
      ], 'Escribe cada parte con la letra y prueba con un número pequeño.'),
      xpHaz('hoja', 'Una huerta mide x de ancho y su largo es el triple del ancho menos 2. Subraya la expresión de su **área**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['8x − 4'], ['3x² − 2x'], ['4x − 2'], ['3x − 2x²']], pista: 'El área multiplica ancho por largo; el perímetro los suma.' }, '$x(3x - 2) = 3x^2 - 2x$.')],
    cierre: 'Las piezas iguales se cuentan, el paréntesis cuida el signo y cada expresión dice qué mide.',
  });

  xpAmplia('icf-ma-ecuaciones-3', {
    conecta: 'icf-ma-lineal-3',
    desde: [
      ['Desde cero: dos pistas a la vez',
        xpMira('dibujo', 'Un **sistema** son dos pistas que deben cumplirse al mismo tiempo. Cada pista es una recta.', { dib: cruce, v: { a: 0, b: 0, p: 0, t: '' }, alto: 190 }, [
          ['Cada pista se puede dibujar como una recta en el plano.', {}],
          ['Pista uno: dos números suman diez. Hay muchas parejas.', { a: 1 }],
          ['Pista dos: el primero tiene cuatro más. También hay muchas.', { b: 1 }],
          ['Solo una pareja cumple las dos: donde se cruzan.', { p: 1, t: '(7, 3)' }],
          ['Siete más tres da diez y siete menos tres da cuatro.', {}, '$7 + 3 = 10, \\; 7 - 3 = 4$'],
        ], 'La solución de un sistema cumple todas las pistas a la vez.'),
        xpHaz('fichas', 'Dos números suman 12 y el primero es el doble del segundo. Pon la pareja que cumple las dos pistas.', { slots: fila('primero', 'segundo'), fichas: ['8', '4', '6', '10', '2'], meta: ['8', '4'], alto: 96, pista: 'Prueba parejas que sumen 12 y mira en cuál uno es el doble del otro.' }, '$8 + 4 = 12$ y 8 es el doble de 4.')],
    ],
    despues: [
      ['Más difícil: cuántas y cuánto dinero',
        xpMira('dibujo', 'En un concierto se vendieron 100 boletas, generales de 20 mil y VIP de 50 mil, por 2 600 mil. ¿Cuántas de cada una?', { dib: concierto, v: { a: 0, b: 0, c: 0, d: 0, n: 0, e: 0 }, alto: 236 }, [
          ['El examen da dos totales: cuántas cosas y cuánto dinero.', { a: 1 }],
          ['Las boletas, sin importar el precio, suman cien.', { b: 1 }],
          ['El dinero usa el precio de cada clase.', { c: 1 }],
          ['Si todas fueran generales serían dos mil: faltan seiscientos.', { d: 1 }, '$2\\,600 - 2\\,000 = 600$'],
          ['Cada VIP suma treinta más: veinte VIP y ochenta generales.', { n: 20 }, '$20 \\cdot 50 + 80 \\cdot 20 = 2\\,600$'],
          ['Trampa: mezclar boletas con pesos en la misma ecuación.', { e: 1 }],
        ], 'Una ecuación cuenta las cosas y la otra cuenta el dinero.'),
        xpHaz('fichas', 'Una papelería vendió 40 cuadernos, unos de 8 mil y otros de 4 mil, por 248 mil. Pon cuántos de cada precio vendió.', { slots: fila('de 8 mil', 'de 4 mil'), fichas: ['22', '18', '20', '31', '9'], meta: ['22', '18'], alto: 96, pista: 'Supón que todos son de 4 mil y mira cuánto falta; cada uno de 8 suma 4 más.' }, '$40 \\cdot 4 = 160$; faltan 88 y $88 \\div 4 = 22$ de 8 mil.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos arepas y tres gaseosas valen 13 mil; una arepa y dos gaseosas, 8 mil. Con a el precio de la arepa y g el de la gaseosa, ¿qué sistema sirve?', { letras: ['A', 'B', 'C', 'D'], paras: [['2a + 3g = 13 y a + 2g = 8'], ['2a + 3a = 13 y g + 2g = 8'], ['5(a + g) = 13 y 3(a + g) = 8'], ['2a + 3g = 8 y a + 2g = 13']] }, [
        ['Cada compra da una ecuación: cantidad por precio, igual a su total.', {}],
        ['Esta cruza los totales: cada compra quedó con el de la otra.', { luz: [3], nota: { 3: 'totales cruzados' } }],
        ['Esta junta arepas con arepas y gaseosas con gaseosas: mezcla.', { luz: [1], nota: { 1: 'mezcla' } }],
        ['Esta suma las cantidades como si todo costara lo mismo.', { luz: [2], nota: { 2: 'un solo precio' } }],
        ['Esta respeta cada compra con su total: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
        ['Comprueba con a = 2 y g = 3: dan 13 y 8.', { luz: [0] }, '$4 + 9 = 13, \\; 2 + 6 = 8$'],
      ], 'Una ecuación por compra, cada una con su propio total.'),
      xpHaz('hoja', 'Se compraron 9 cosas entre manillas (m) de 2 mil y llaveros (l) de 1 mil, por 14 mil. Subraya el sistema que sirve.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['m + l = 14 y 2m + l = 9'], ['m + l = 9 y 2m + l = 14'], ['m + 2l = 14 y m + l = 9'], ['3(m + l) = 14 y m + l = 9']], pista: 'Una ecuación cuenta las cosas y la otra el dinero, cada una con su precio.' }, 'Con 5 manillas y 4 llaveros: $10 + 4 = 14$.')],
    cierre: 'Dos pistas a la vez: una ecuación por cada total y la pareja que cumple las dos.',
  });

  xpAmplia('icf-ma-ecuaciones-4', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: mayor y menor',
        xpMira('dibujo', 'Una **desigualdad** no iguala: compara. Dice cuál número es mayor, y eso se ve en la recta.', { dib: recta, v: { a: 3, b: 5, s: '' }, alto: 112 }, [
          ['En «Plantear ecuaciones» un solo valor equilibraba la balanza.', {}],
          ['En la recta, el número mayor siempre queda a la derecha.', { s: 'el 5 está a la derecha del 3' }],
          ['Tres es menor que cinco: el pico del signo apunta al menor.', { s: '3 < 5' }],
          ['Con negativos, menos cinco queda a la izquierda de menos tres.', { a: -5, b: -3, s: '−5 < −3' }],
          ['Por eso menos cinco es menor, aunque el cinco parezca grande.', {}],
        ], 'El mayor queda a la derecha; el pico del signo apunta al menor.'),
        xpHaz('fichas', 'Pon el signo que va entre cada pareja de números.', { slots: fila('−2 ? 1', '0.5 ? 0.25', '−7 ? −9'), fichas: ['<', '>', '>', '='], meta: ['<', '>', '>'], alto: 96, pista: 'Imagina la recta: el que queda más a la derecha es el mayor.' }, '$-2 < 1$, $0.5 > 0.25$ y $-7 > -9$.')],
    ],
    despues: [
      ['Más difícil: redondear hacia arriba',
        xpMira('dibujo', 'Con «como máximo» se redondea hacia abajo. Con «**al menos**», hacia **arriba**.', { dib: ventas, v: { a: 0, n: 0, g: 0, q: '', w: '' }, alto: 190 }, [
          ['Un vendedor gana 12 mil por venta y quiere al menos 150 mil.', { a: 1 }, '$12v \\ge 150$'],
          ['Se divide: da doce y medio.', { n: 12.5, q: '150 ÷ 12 = 12.5' }, '$150 \\div 12 = 12.5$'],
          ['Doce ventas dan 144 mil: no alcanzan.', { n: 12, g: 1, q: 'faltan 6 mil' }, '$12 \\cdot 12 = 144$'],
          ['Necesita trece ventas como mínimo.', { n: 13, g: 0, q: 'pasa de la meta ✓' }, '$12 \\cdot 13 = 156$'],
          ['Redondear a doce es la trampa más común.', { w: '12 no sirve: redondea hacia arriba' }],
        ], '«Al menos» redondea hacia arriba: con menos no alcanza.'),
        xpHaz('fichas', 'Un bus lleva 45 personas. Van 200 al paseo. Pon el resultado de la división y los buses que hacen falta como mínimo.', { slots: fila('división', 'buses'), fichas: ['4.44', '5', '4', '45', '6'], meta: ['4.44', '5'], alto: 96, pista: 'Con cuatro buses, ¿caben todos?' }, '$200 \\div 45 \\approx 4.44$: con 4 quedan 20 por fuera, hacen falta 5.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Para subir a un juego hay que medir **al menos** 120 cm y **menos de** 190 cm. ¿Qué intervalo muestra quién puede subir?', { letras: ['A', 'B', 'C', 'D'], paras: [['120 ≤ h < 190'], ['120 < h ≤ 190'], ['120 ≤ h ≤ 190'], ['h < 120 o h ≥ 190']] }, [
        ['Se traduce cada frase a un signo, borde por borde.', {}],
        ['«Al menos 120» deja entrar al 120. «Menos de 190» no deja entrar al 190.', {}],
        ['Esta cambia los dos bordes: deja fuera a quien mide 120 justos.', { luz: [1], nota: { 1: 'bordes cambiados' } }],
        ['Esta deja subir a quien mide 190 justos.', { luz: [2], nota: { 2: 'sobra el 190' } }],
        ['Esta muestra a los que no pueden subir.', { luz: [3], nota: { 3: 'lo contrario' } }],
        ['Esta respeta los dos bordes: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
      ], 'Decide cada borde por separado: ¿entra o no entra?'),
      xpHaz('hoja', 'Una tarifa es para quienes tienen **más de** 12 años y **como máximo** 17. Subraya el intervalo de la edad e.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['12 ≤ e ≤ 17'], ['12 < e ≤ 17'], ['12 < e < 17'], ['e > 17']], pista: 'Lee cada borde aparte: ¿entra el 12? ¿entra el 17?' }, 'El 12 no entra y el 17 sí.')],
    cierre: 'El mayor va a la derecha, un negativo voltea el signo y cada palabra decide si el borde entra.',
  });
}
;
//#archivo js/explora-icf-ma-8.js
// Preicfes · Matemáticas, mundo 8 «Validar Procedimientos» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Dos conjuntos, uno dentro del otro; p es un punto que se mueve.
  const dentro = (v, K) => K.c(170, 96, 76, 'fa') + K.c(150, 104, 36, 'fg') + K.t(150, 108, v.a, 's') + K.t(206, 50, v.b, 's') + K.f(v.f, K.c(v.x, v.y, 7, 'fF')) + K.t(170, 194, v.t || '', 'ta');
  // Rectángulo de base b y altura h.
  const rec = (v, K) => K.r(170 - v.b * 8, 150 - v.h * 14, v.b * 16, v.h * 14, 'fa', 0) + K.t(170, 168, Math.round(v.b), 's tm') + K.t(162 - v.b * 8, 154 - v.h * 7, Math.round(v.h), 's tm', 'end') + K.t(170, 24, v.t || '', 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Dos conjuntos: los de 10 dentro de los pares (y, después, los cuadrados dentro de los de lados iguales).
  const bastaFalta = (v, K) => {
    const rombo = v.d > 0.5;
    let h = K.c(170, 112, 96, 'fa') + K.c(140, 128, 44, 'fg') + K.t(170, 42, rombo ? '4 lados iguales' : 'pares', 'ta') + K.t(140, 112, rombo ? 'cuadrados' : 'de 10', 's tg');
    h += K.f(v.a, (rombo ? K.r(130, 132, 20, 20, 'fG', 1) : K.c(130, 142, 6, 'fG') + K.t(130, 164, '20', 's')) + VV.flecha(62, 188, 108, 160, 'la gr', { fluye: true }) + VV.chip(36, 197, 'basta', 'fa'));
    h += K.f(v.b, (rombo ? K.p([[308, 42], [299, 57], [317, 57]], 'fk') : K.c(308, 50, 6, 'fk') + K.t(308, 72, '7', 's')) + K.t(308, 32, '✗', 'b tf') + VV.chip(290, 197, 'hace falta', 'fc'));
    h += K.f(v.c, rombo ? K.p([[216, 82], [227, 96], [216, 110], [205, 96]], 'fF') : K.c(216, 96, 6, 'fF') + K.t(229, 101, '6', 's tf', 'start'));
    return h + K.f(v.e, K.arc(216, 96, 20, 0, 360, 'lf d') + K.t(212, 68, 'contraejemplo', 's tf'));
  };
  // El 12 % de 500 en una cuadrícula de 100: cada casilla vale 5.
  const dosCaminos = (v, K) => {
    let g = K.t(90, 22, '500 en 100 casillas', 's tm');
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) g += K.r(20 + 14 * i, 36 + 14 * j, 13, 13, i === 0 && j < Math.round(v.n) ? 'fa' : i === 1 && j < Math.round(v.m) ? 'fg' : 'fc', 2);
    let h = K.f(v.g, g) + K.f(lim(v.n / 10), K.t(252, 60, '10 % = 50', 'b ta')) + K.f(lim(v.m / 2), K.t(252, 92, '2 % = 10', 'b tg'));
    h += K.f(v.s, K.pl([[19, 35], [48, 35], [48, 64], [34, 64], [34, 176], [19, 176], [19, 35]], 'la gr') + K.t(252, 128, '50 + 10 = 60', 'b to'));
    return h + K.f(v.o, VV.flecha(252, 150, 252, 136, 'lf', { fluye: true }) + K.t(252, 170, '500 · 0.12 = 60', 'b tf') + K.t(252, 194, 'dos caminos, mismo 60', 's'));
  };
  // Un «todos» que cae con el 9: los primos solo forman una fila; el 9 se arma en cuadrado.
  const nueve = (v, K) => {
    let h = K.f(v.a, K.r(46, 10, 248, 30, 'fc', 8) + K.t(170, 30, '«todos los impares son primos»')) + K.f(v.x, K.l(60, 25, 280, 25, 'lf'));
    h += K.f(v.a, K.t(30, 71, '3', 'b ta') + K.t(30, 101, '5', 'b ta') + K.t(30, v.s > 0.5 ? 145 : 135, '9', 'b ta'));
    const fila2 = (n, y) => Array.from({ length: n }, (_, i) => `<g class="xv-flota" style="--xd:${-i * 0.25}s">` + K.c(60 + 16 * i, y, 5.5, 'fa') + '</g>').join('') + K.t(300, y + 6, '✓', 'b to');
    h += K.f(v.b, fila2(3, 66)) + K.f(v.c, fila2(5, 96));
    let q = '';
    for (let i = 0; i < 9; i++) q += K.c(60 + 16 * i + (16 * (i % 3) - 16 * i) * v.s, 130 + (16 * Math.floor(i / 3) - 6) * v.s, 5.5, v.s > 0.5 ? 'ff' : 'fa');
    h += K.f(lim(v.s * 4), q) + K.f(lim(2 * v.s - 1), K.t(120, 145, '3 · 3', 'b tf', 'start') + K.t(300, 146, '✗', 'b tf'));
    return h + K.f(v.x, K.t(170, 192, 'falsa: bastó el 9', 'b tf'));
  };
  // El número pasa por dos pruebas: la condición (arriba) y la conclusión sobre su cuadrado (abajo).
  const dosPruebas = (v, K) => {
    const X = x => 40 + 65 * x, S = s => 40 + 26 * s, x = v.x, s = x * x, izq = S(s) < X(x);
    let h = K.f(v.z, K.r(170, 62, 142, 16, 'fa', 3) + K.r(170, 142, 142, 16, 'fg', 3) + K.t(170, 34, 'número: mayor que 2', 'ta') + K.t(170, 192, 'cuadrado: mayor que 5', 'tg'));
    h += K.l(30, 70, 316, 70, 'lm') + K.l(30, 150, 316, 150, 'lm');
    for (let i = 0; i <= 4; i++) h += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 96, i, 's tm');
    for (const i of [0, 5, 10]) h += K.l(S(i), 145, S(i), 155, 'lm') + K.t(S(i), 172, i, 's tm');
    h += K.f(v.e, K.r(170, 62, 15.3, 16, 'fF', 2)) + K.f(v.p, VV.flecha(X(x), 104, S(s), 139, 'la', { fluye: true }) + VV.punto(X(x), 70, 'fA', 6) + VV.punto(S(s), 150, 'fG', 6) +
      K.t(X(x), 56, Math.round(x * 10) / 10, 'b ta') + K.t(S(s) + (izq ? -11 : 11), 136, Math.round(s * 100) / 100, 'b tg', izq ? 'end' : 'start'));
    const dice = v.q.includes('contra') && !(x > 2) ? '' : v.q;   // aún no pasa de 2
    return h + K.t(170, 218, dice, v.q.includes('contra') ? 'b tf' : '') + K.f(v.e, K.t(170, 240, 'mira decimales, cero y negativos', 's tf'));
  };
  // Pares dibujados por parejas: con letras se juntan en 2(a + b); abajo, grupos de 3 y de 4.
  const siempre = (v, K) => {
    let h = '';
    const par = (x, tono) => K.c(x, 38, 6, tono) + K.c(x, 54, 6, tono);
    h += K.f(v.n, K.t(112, 20, '4 + 6 = 10') + par(60, 'fa') + par(76, 'fa') + [134, 150, 166].map(x => par(x - 40 * v.j, 'fg')).join(''));
    h += K.f(v.l, v.j < 0.5 ? K.t(68, 80, '2a', 'b ta') + K.t(150 - 40 * v.j, 80, '2b', 'b tg') : K.t(93, 80, '2(a + b)', 'b'));
    h += K.f(v.j, VV.chip(252, 46, 'siempre par', 'fo')) + K.l(16, 92, 324, 92, 'ls');
    let tres = K.t(42, 126, '5 · 3', 'b');
    for (let c = 0; c < 5; c++) tres += K.r(76 + 20 * c - 8, 100, 16, 47, 'fn d', 8) + [0, 1, 2].map(r => K.c(76 + 20 * c, 108 + 15.5 * r, 5, 'fa')).join('');
    h += K.f(v.t, tres + VV.chip(250, 123, 'siempre de 3', 'fo'));
    const cuatro = (y, n, rot) => {
      let s = K.t(80, y + 5, rot, '', 'end');
      for (let i = 0; i < n; i++) s += K.c(100 + 14 * i + 10 * Math.floor(i / 4), y, 5.5, i >= 8 ? 'fF' : 'fg');
      return s + K.r(92, y - 10, 58, 20, 'fn d', 10) + K.r(158, y - 10, 58, 20, 'fn d', 10);
    };
    return h + K.f(v.w, K.t(170, 161, 'impar + 3: ¿múltiplo de 4?', 's tf') + cuatro(180, 8, '5 + 3') + K.t(296, 186, '✓', 'b to') + cuatro(208, 10, '7 + 3') + K.t(296, 214, '✗', 'b tf') + VV.chip(170, 235, 'a veces', 'ff'));
  };
  // La información alcanza o no: litros de un tanque de 6 cubos; el color y el precio no cambian nada.
  const tanque = (v, K) => {
    const rojo = v.r > 0.5, caro = v.p > 0.5;
    let h = K.caja([140, 180], 40, 3, 2, 1, rojo ? 'ff' : 'fo') + K.f(v.q, K.t(170, 20, '¿cuántos litros le caben?', 'b ta'));
    h += VV.chip(282, 50, rojo ? 'color: rojo' : 'color: verde', 'fc') + VV.chip(72, 50, caro ? 'costó 1.8 millones' : 'costó 900 mil', 'fc');
    h += K.f(v.r, K.l(232, 50, 332, 50, 'lf')) + K.f(v.p, K.l(14, 50, 130, 50, 'lf'));
    h += K.f(v.m, K.t(200, 180, '3 m', 's ta', 'start') + K.t(94, 183, '2 m', 's ta', 'end') + K.t(252, 117, '1 m', 's ta', 'start') + K.t(170, 212, '6 cubos de 1 m³ = 6 000 L', 'ta'));
    return h + K.f(v.e, K.pl([[71, 148], [140, 180], [244, 132], [244, 92]], 'la gr') + VV.punto(244, 132, 'fA', 4));
  };
  // Cada dato deja candidatos; juntos queda uno solo.
  const candidatos = (v, K) => {
    const X = i => 38 + 18 * i;
    const fila2 = (y, rot, sirve, tono, on, nota, cls) => {
      let s = K.t(38, y - 8, rot, 's tm', 'start') + K.t(306, y - 8, nota, `s ${cls}`, 'end');
      for (let i = 0; i < 15; i++) s += K.r(X(i), y, 16, 20, sirve(i + 1) ? tono : 'fc', 3) + K.t(X(i) + 8, y + 14, i + 1, 's');
      return K.f(on, s);
    };
    const nota = 'no alcanza';   // cada dato, por separado
    let h = K.t(170, 20, '¿cuánto vale n?', 'b');
    h += fila2(52, 'dato 1: n menor que 8', n => n < 8, 'fa', v.a, nota, 'tf') + fila2(104, 'dato 2: n múltiplo de 5', n => n % 5 === 0, 'fg', v.b, nota, 'tf');
    h += fila2(152, 'los dos a la vez', n => n === 5, 'fo', v.c, '', 'to');
    for (const y of [52, 104, 152]) h += K.f(v.c, K.pl([[X(4) - 2, y - 2], [X(4) + 18, y - 2], [X(4) + 18, y + 22], [X(4) - 2, y + 22], [X(4) - 2, y - 2]], 'lo gr'));
    h += K.f(v.e, K.l(16, 82, 324, 82, 'lf d'));
    return h + (v.e > 0.5 ? K.t(170, 194, 'el 2 se prueba sin mirar el 1', 'tf') : K.f(v.d, K.t(170, 194, 'juntos alcanzan: n = 5 ✓', 'to')));
  };

  xpLec('icf-ma-argumenta-1', [
    ['Si… entonces',
      xpMira('dibujo', 'Empecemos por la idea: «si es de 6, es par» pone un conjunto **dentro** de otro.', { dib: dentro, v: { a: 'de 6', b: 'pares', f: 0, x: 150, y: 120, t: '' }, alto: 202 }, [
        ['Todos los múltiplos de 6 están entre los pares.', {}],
        ['El 18 está adentro: es de 6 y es par.', { f: 1, t: '18' }],
        ['El 8 es par y no es de 6: la frase no va al revés.', { x: 214, y: 110, t: '8' }],
        ['El 7 no es par: tampoco puede ser de 6.', { x: 290, y: 60, t: '7' }],
        ['Si no es par, no es de 6: eso sí vale.', {}],
      ], 'Vale de ida; y de vuelta solo si se niegan las dos.'),
      xpHaz('hoja', '«Si llueve, el piso se moja». El piso está seco. Subraya lo que se concluye.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Llovió.'], ['No llovió.'], ['No se sabe.']], pista: 'Si hubiera llovido, ¿cómo estaría el piso?' }, 'Al negar lo segundo se niega lo primero.')],
    ['Basta o hace falta',
      xpMira('dibujo', 'Segunda idea: una condición puede **bastar** o solo **hacer falta**.', { dib: bastaFalta, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
        ['Todo el que es de 10 es par: basta.', { a: 1 }],
        ['Sin ser par no se puede ser de 10.', { b: 1 }],
        ['Pero el 6 es par y no es de 10: solo hace falta.', { c: 1 }],
        ['El rombo tiene 4 lados iguales y no es cuadrado.', { d: 1 }],
        ['Busca un caso que cumpla lo primero y falle lo segundo.', { e: 1 }],
      ], 'Basta: con eso alcanza. Hace falta: sin eso no se puede.'),
      xpHaz('hoja', 'Pon al margen qué es, para que un triángulo sea **equilátero**.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['basta', 'hace falta'], meta: [1, 0], paras: [['Tener dos ángulos iguales'], ['Tener tres ángulos de 60°']], pista: 'Alguna no va ahí: ¿un isósceles siempre es equilátero?' }, 'Dos iguales no alcanzan; tres de 60°, sí.')],
    ['Paso a paso',
      xpMira('dibujo', 'Tercera idea: un procedimiento vale si **cada paso** se justifica.', { dib: dosCaminos, v: { g: 0, n: 0, m: 0, s: 0, o: 0 }, alto: 206 }, [
        ['Se quiere el 12 % de 500.', { g: 1 }],
        ['El 10 % es la décima parte: cincuenta.', { n: 10 }, '$500 \\div 10 = 50$'],
        ['El 2 % son dos veces el 1 %: diez.', { m: 2 }, '$2 \\cdot 5 = 10$'],
        ['Al juntarlos se obtiene sesenta.', { s: 1 }, '$50 + 10 = 60$'],
        ['Otro camino también vale: 500 por 0.12.', { o: 1 }, '$500 \\cdot 0.12 = 60$'],
      ], 'Dos caminos distintos valen si cada paso es cierto.'),
      xpHaz('hoja', 'Para hallar el 15 % de 80, subraya el procedimiento **equivocado**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['80 por 0.15'], ['10 % más la mitad de ese 10 %'], ['80 entre 15']], pista: 'Calcula los tres: dos dan lo mismo.' }, 'Los dos primeros dan 12; el otro, 5.33.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Si un número es de 9, es de 3». Luis dice: «21 es de 3; entonces es de 9». Subraya el error.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['21 no es de 3.'], ['Usó la frase al revés.'], ['La frase es falsa.']], pista: 'Mira en qué dirección la usó.' }, 'Ser de 3 no basta para ser de 9.')],
  ], 'Dirección, condición y cada paso con su razón.');

  xpLec('icf-ma-argumenta-2', [
    ['Uno basta',
      xpMira('dibujo', 'Empecemos por la idea: un «todos» cae con **un solo** caso.', { dib: nueve, v: { a: 0, b: 0, c: 0, s: 0, x: 0 }, alto: 206 }, [
        ['La frase habla de todos los impares.', { a: 1 }],
        ['El tres la cumple.', { b: 1 }],
        ['El cinco también la cumple.', { c: 1 }],
        ['El nueve es 3 por 3: no es primo.', { s: 1 }],
        ['Con uno solo, la frase ya es falsa.', { x: 1 }],
      ], 'Mil a favor no la prueban; uno en contra la tumba.'),
      xpHaz('hoja', '«Todo múltiplo de 4 es múltiplo de 8». Subraya el que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['16'], ['20'], ['10']], pista: 'Debe ser de 4 y no ser de 8.' }, '20 es de 4 y no de 8; 10 ni siquiera es de 4.')],
    ['Cumplir y fallar',
      xpMira('dibujo', 'Segunda idea: el contraejemplo **cumple** la condición y **falla** la conclusión.', { dib: dosPruebas, v: { z: 0, p: 0, x: 3, e: 0, q: '' }, alto: 248 }, [
        ['Condición: mayor que 2. Conclusión: cuadrado mayor que 5.', { z: 1 }],
        ['El tres cumple las dos: no la tumba.', { p: 1, q: 'cumple las dos: no la tumba' }],
        ['El uno no cumple la condición: no cuenta.', { x: 1, q: 'no cumple la condición: no cuenta' }],
        ['El 2.1 cumple la condición y falla la conclusión.', { x: 2.1, q: '¡contraejemplo!' }],
        ['Los decimales, el cero y los negativos suelen tumbar.', { e: 1 }],
      ], 'Cumple la primera parte y falla la segunda.'),
      xpHaz('hoja', '«Si sumo dos números, el resultado es mayor que el primero». Subraya la pareja que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['2 y 9'], ['10 y 1'], ['4 y 0']], pista: 'Busca una suma que no pase del primero.' }, '$4 + 0 = 4$, que no es mayor que 4.')],
    ['Siempre o a veces',
      xpMira('dibujo', 'Tercera idea: para decir **siempre** hace falta una razón general.', { dib: siempre, v: { n: 0, l: 0, j: 0, t: 0, w: 0 }, alto: 250 }, [
        ['Probar con dos pares no basta.', { n: 1 }],
        ['Se escriben con letras: valen por todos.', { l: 1 }],
        ['Es dos veces algo: siempre es par.', { j: 1 }],
        ['Multiplicar por 3 siempre da de 3.', { t: 1 }],
        ['Cinco más tres es ocho; siete más tres es diez, que no es múltiplo de 4.', { w: 1 }],
      ], 'Razón general: siempre. Un caso que falla: a veces.'),
      xpHaz('hoja', 'Pon al margen si ocurre siempre o a veces, con n entero.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['a veces', 'siempre'], meta: [1, 0], paras: [['n + n es par'], ['n · n es par']], pista: 'Alguna no va ahí: prueba con 3.' }, '$2n$ siempre es par; $3 \\cdot 3 = 9$ no.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Cuando el perímetro aumenta, el área aumenta». Subraya el cambio que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['De 4 por 4 a 5 por 5'], ['De 4 por 4 a 9 por 1'], ['De 2 por 3 a 2 por 6']], pista: 'Calcula perímetro y área antes y después.' }, 'El perímetro pasa de 16 a 20 y el área, de 16 a 9.')],
  ], 'Uno tumba, cumple y falla, y «siempre» pide razón.');

  xpLec('icf-ma-argumenta-3', [
    ['¿Una sola respuesta?',
      xpMira('dibujo', 'Empecemos por la idea: la información **alcanza** si solo hay una respuesta.', { dib: rec, v: { b: 6, h: 4, t: '' }, alto: 180 }, [
        ['Se sabe que el perímetro es 20. ¿Cuál es el área?', { t: 'perímetro 20' }],
        ['Puede ser 6 por 4: área 24.', { t: 'área 24' }, '$6 \\cdot 4 = 24$'],
        ['También 8 por 2: área 16.', { b: 8, h: 2, t: 'área 16' }, '$8 \\cdot 2 = 16$'],
        ['Dos respuestas: no alcanza.', { t: 'no alcanza' }],
        ['Si además es cuadrado, solo queda 5 por 5.', { b: 5, h: 5, t: 'área 25' }, '$20 \\div 4 = 5$'],
      ], 'Dos respuestas posibles: no alcanza.'),
      xpHaz('hoja', '¿Alcanza para saber el precio de un lápiz? Subraya el dato que **sí**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Dos lápices y un borrador valen 7'], ['Un lápiz vale menos que un borrador'], ['Cinco lápices valen 10']], pista: 'Busca el que deja un solo precio.' }, '$10 \\div 5 = 2$.')],
    ['Lo que sobra',
      xpMira('dibujo', 'Segunda idea: un dato **sobra** si la respuesta no cambia al cambiarlo.', { dib: tanque, v: { q: 0, m: 0, r: 0, p: 0, e: 0 }, alto: 222 }, [
        ['Lo que se pide son los litros.', { q: 1 }],
        ['Las medidas hacen falta.', { m: 1 }],
        ['Si fuera rojo le cabría lo mismo.', { r: 1 }],
        ['Y si costara el doble, también.', { p: 1 }],
        ['Primero la pregunta, después los datos.', { e: 1 }],
      ], 'Cambia el dato: si la respuesta no cambia, sobra.'),
      xpHaz('hoja', 'Se pide la edad promedio de 3 hermanos. **Tacha** lo que sobra.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [1], paras: [['Sus edades suman 45'], ['Viven en Pasto'], ['Son tres']], pista: 'Cambia cada dato y mira si cambia el promedio.' }, '$45 \\div 3 = 15$, vivan donde vivan.')],
    ['Solos o juntos',
      xpMira('dibujo', 'Tercera idea: prueba cada dato **por separado** y luego **juntos**.', { dib: candidatos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 202 }, [
        ['Con el primero puede ser 1, 2, 3…', { a: 1 }],
        ['Con el segundo, 5, 10, 15…', { b: 1 }],
        ['Con los dos, solo el 5.', { c: 1 }],
        ['Juntos, los dos datos alcanzan.', { d: 1 }],
        ['No uses el dato 1 cuando pruebas el 2.', { e: 1 }],
      ], 'Uno, el otro y los dos: en ese orden.'),
      xpHaz('hoja', '¿Es x mayor que y? Dato 1: x + 2 = y. Dato 2: x es par. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Basta el dato 1.'], ['Basta el dato 2.'], ['Hacen falta los dos.']], pista: 'Con el primero, ¿quién es mayor?' }, 'Si $y = x + 2$, y es mayor: se responde que no.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Entre Ana y Beto recogieron 30 tapas; Ana recogió más». Subraya lo que se puede afirmar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Ana recogió 20.'], ['Ana recogió más de 15.'], ['Beto recogió 14.']], pista: 'Busca lo que vale en todos los casos posibles.' }, 'Con 16 y 14 o con 29 y 1, Ana siempre pasa de 15.')],
  ], 'Una respuesta, lo que sobra y cada dato por separado.');
}
;
//#archivo js/explora-icf-ma-8-pasos.js
// Preicfes · Matemáticas, mundo 8 «Validar Procedimientos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es una
// afirmación y una razón hasta los «Sí, porque…» del examen, los contraejemplos y el dato que falta.
{
  // Ocho personas; las primeras g llevan gafas; x marca a la que rompe el «todos».
  const salon = (v, K) => {
    let h = '';
    for (let i = 0; i < 8; i++) {
      const x = 40 + i * 37;
      h += K.c(x, 80, 14, 'fc');
      if (i < Math.round(v.g)) h += K.c(x - 6, 78, 5, 'fa') + K.c(x + 6, 78, 5, 'fa') + K.l(x - 1, 78, x + 1, 78, 'lm');
      if (v.x && i === 7) h += K.arc(x, 80, 20, 0, 360, 'lo gr');
    }
    return h + K.t(170, 134, v.t || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // Afirmaciones que se revisan: una se apoya con una razón y la otra cae con un caso.
  const revisa = (v, K) => {
    const bien = v.p > 0.5, mal = v.x > 0.5;
    const tarjeta2 = (y, frase, si, cls, marca, tcls) => K.r(16, y, 240, 28, 'fc', 8) + K.t(136, y + 19, frase) + K.c(292, y + 14, 14, si ? cls : 'fc') + K.t(292, y + 19, si ? marca : '¿?', si ? tcls : 'tm');
    let h = K.f(v.e, VV.chip(170, 18, 'x = 8 → 8 + 3 = 11 ✓', 'fc'));
    h += K.f(v.a, tarjeta2(38, '«15 es múltiplo de 5»', bien, 'fo', 'V', 'b to'));
    let p = K.t(170, 108, '3 grupos de 5: 15 = 5 · 3', 's ta');
    for (let g = 0; g < 3; g++) p += K.r(31 + 100 * g, 73, 78, 20, 'fn d', 10);
    for (let i = 0; i < 15; i++) p += K.f(lim(v.r * 15 - i), K.c(40 + 100 * Math.floor(i / 5) + 15 * (i % 5), 83, 5.5, 'fa'));
    h += K.f(v.r, p) + K.f(v.b, tarjeta2(118, '«todo par termina en 2»', mal, 'ff', 'F', 'b tf')) + K.f(v.x, K.l(46, 133, 226, 133, 'lf'));
    let pares = K.t(170, 205, '14 es par y termina en 4', 's tf');
    for (let i = 0; i < 7; i++) pares += K.c(41 + 43 * i, 170, 14, i === 6 ? 'ff' : 'fc') + K.t(41 + 43 * i, 175, 2 * i + 2, 's');
    h += K.f(v.x, pares + K.arc(299, 170, 19, 0, 360, 'lf gr'));
    return h + K.f(v.f, VV.chip(90, 232, 'afirmación', 'fa') + VV.flecha(144, 232, 222, 232, 'la gr', { fluye: true }) + VV.chip(256, 232, 'razón', 'fg'));
  };
  // «Subió 20 % y bajó 20 %»: las barras muestran que el segundo 20 % es más grande.
  const subeBaja = (v, K) => {
    const alto = 100 + 20 * v.c, queda = 120 - 24 * v.d;
    let h = K.f(v.a, K.t(170, 20, '«+20 % y −20 %: queda igual»')) + K.f(v.x, K.l(62, 15, 278, 15, 'lf')) + K.f(v.b, K.t(170, 44, '¿ +20 − 20 = 0 ?', 's tg'));
    h += K.l(46, 200, 300, 200, 'lm');
    h += K.f(lim(v.c * 3), K.r(60, 90, 50, 110, 'fa', 4) + K.t(85, 190, '100', 's') + K.t(85, 217, 'antes', 's tm') +
      K.r(150, 90, 50, 110, 'fa', 4) + K.r(150, 200 - 1.1 * alto, 50, 1.1 * (alto - 100), 'fg', 2) + K.t(175, 190, Math.round(alto), 's') + K.t(175, 217, 'sube 20 %', 's tm') +
      K.t(206, 83, `+${Math.round(alto - 100)}`, 's tg', 'start'));
    h += K.f(lim(v.d * 3), K.r(240, 200 - 1.1 * queda, 50, 1.1 * queda, 'fa', 4) + K.r(240, 68, 50, 1.1 * (120 - queda), 'ff d', 2) + K.t(265, 190, Math.round(queda), 's') +
      K.t(265, 217, 'baja 20 %', 's tm') + K.t(296, 80, `−${Math.round(120 - queda)}`, 's tf', 'start'));
    h += K.f(v.e, K.l(52, 90, 296, 90, 'lo d') + K.t(46, 94, '100', 's to', 'end'));
    return h + K.t(170, 240, v.q, 'tf');
  };
  // Si a > b, ¿a² > b²? Los cuadrados de lado |a| y |b| muestran quién tiene más área.
  const areas = (v, K) => {
    const X = n => 140 + 28 * n, la = Math.abs(v.a) * 18, lb = Math.abs(v.b) * 18, mayor = v.a * v.a > v.b * v.b, num = x => String(Math.round(x)).replace('-', '−');
    let h = K.f(v.c, K.t(170, 18, '«si a > b, entonces a² > b²»'.replace(/>/g, '&gt;'))) + K.f(v.k, K.l(66, 13, 274, 13, 'lf'));
    let r = K.l(22, 64, 318, 64, 'lm');
    for (let i = -4; i <= 6; i++) r += K.l(X(i), 60, X(i), 68, 'lm') + K.t(X(i), 85, num(i), 's tm');
    r += VV.punto(X(v.a), 64, 'fA', 6) + K.c(X(v.b), 64, 6, 'fG') + K.t(X(v.a), 49, 'a', 's ta') + K.t(X(v.b), 49, 'b', 's tg');
    r += K.r(50, 200 - la, la, la, 'fa', 3) + K.r(210, 200 - lb, lb, lb, 'fg', 3) + K.t(90, 219, `a² = ${Math.round(v.a * v.a)}`, 'ta') + K.t(240, 219, `b² = ${Math.round(v.b * v.b)}`, 'tg') +
      K.t(175, 165, mayor ? '&gt;' : '&lt;', mayor ? 'B to' : 'B tf');
    h += K.f(v.s, r) + K.f(v.f, K.t(170, 35, 'con a y b positivos: sí ✓', 's to'));
    return h + K.t(170, 240, v.q.replace(/>/g, '&gt;').replace(/</g, '&lt;'), v.q.includes('<') || v.q.includes('falsa') ? 'tf' : 'to');
  };
  // Una pregunta y sus datos: sin el precio no hay respuesta.
  const cuadernos = (v, K) => {
    const c = v.c > 0.5, p = v.p > 0.5;
    let h = K.f(v.e, VV.chip(86, 18, c ? 'dato: 4 cuadernos' : 'pista 1', 'fa') + VV.chip(252, 18, p ? 'dato: 3 mil cada uno' : 'pista 2', 'fg'));
    h += K.f(v.a, K.t(170, 56, '¿cuánto pagó Sara?', 'b'));
    for (let i = 0; i < 4; i++) {
      const x = 48 + 68 * i;
      h += K.f(lim(v.c * 4 - i), `<g class="xv-flota" style="--xd:${-i * 0.5}s">` + K.r(x, 74, 40, 50, 'fa', 5) + K.l(x + 8, 74, x + 8, 124, 'la') + K.l(x + 16, 88, x + 32, 88, 'lm') + K.l(x + 16, 98, x + 32, 98, 'lm') + '</g>');
      h += K.f(v.t, VV.chip(x + 20, 144, p ? '3 mil' : '?', p ? 'fg' : 'ff'));
    }
    const texto = p ? '4 · 3 = 12 mil' : v.t > 0.5 ? 'falta el precio' : '?';
    return h + K.f(v.a, K.r(70, 172, 200, 32, p ? 'fo' : 'fc', 10) + K.t(170, 193, texto, p ? 'to' : v.t > 0.5 ? 'tf' : 'tm')) + K.f(v.p, VV.flecha(170, 158, 170, 171, 'lg', { fluye: true }));
  };
  // La cuarta nota: el promedio por cuatro da el total y de ahí sale la que falta.
  const notas = (v, K) => {
    let h = K.l(24, 26, 50, 26, 'lo d') + K.t(56, 30, 'promedio 3.5', 's to', 'start'), c = '';
    [3, 4, 3].forEach((n, i) => { c += K.r(30 + 52 * i, 180 - 24 * n, 34, 24 * n, 'fa', 4) + K.t(47 + 52 * i, 171, n, 'b') + K.t(47 + 52 * i, 198, `${i + 1}ª`, 's tm'); });
    const f = v.f;
    // El hueco no va a escala: no delata la cuarta nota.
    c += K.r(186, 124 - 40 * f, 34, 56 + 40 * f, 'fn d', 4) + K.t(203, 198, '4ª', 's tm') + (f > 0.02 ? K.r(186, 180 - 96 * f, 34, 96 * f, 'fg', 4) : '') +
      (f > 0.5 ? K.t(203, 171, Math.round(4 * f), 'b tg') : K.t(203, 157, '?', 'b'));
    h = K.f(v.a, h + c + K.l(22, 96, 232, 96, 'lo d'));
    h += K.f(v.t, K.r(266, 54, 34, 126, 'fn d', 3) + K.t(283, 44, '14 puntos', 's') + K.t(283, 198, 'total', 's tm'));
    h += K.f(v.k, K.r(266, 153, 34, 27, 'fa', 2) + K.r(266, 117, 34, 36, 'fa', 2) + K.r(266, 90, 34, 27, 'fa', 2) + K.t(283, 141, '10', 'b'));
    h += K.f(v.f, K.r(266, 54, 34, 36, 'fg', 2) + K.t(283, 78, '4', 'b tg') + K.t(170, 224, '14 − 10 = 4', 'b tg'));
    return h + K.f(v.e, VV.chip(170, 240, 'antes de pedirlo, calcúlalo', 'fo'));
  };

  // ── Figuras de «Así lo pregunta el examen» (escena hoja): los datos del enunciado; n resalta el dato de cada momento.
  // Lección 1, muestra: tres camisetas de 20 mil y la oferta de 50 mil; luego lo ahorrado sobre la base buena o la mala.
  const camiseta = (K, x, y, cls) => K.p([[x - 18, y], [x - 7, y - 6], [x + 7, y - 6], [x + 18, y], [x + 13, y + 10], [x + 10, y + 8], [x + 10, y + 34], [x - 10, y + 34], [x - 10, y + 8], [x - 13, y + 10]], cls);
  const camisetasExamen = (K, n) => {
    let h = '';
    [44, 104, 164].forEach(x => { h += camiseta(K, x, 20, 'fa') + K.t(x, 72, '20 mil', 's tm'); });
    h += K.r(206, 14, 122, 50, 'fc', 8) + K.t(267, 34, 'las 3 por', 's tm') + K.t(267, 54, '50 mil', 'b ta');
    const U = 3.4, bar = (y, q, cls, et) => K.r(20, y, q * U, 16, cls, 3) + K.t(28 + 60 * U, y + 12, et, 's', 'start');
    if (n >= 1) h += bar(88, 60, 'fn', 'sin oferta: 60') + bar(112, 50, 'fg', 'con oferta: 50') + K.r(20 + 50 * U, 112, 10 * U, 16, 'fo', 3) + K.t(20, 148, 'ahorro: 10', 's to', 'start');
    if (n === 2) h += K.t(330, 146, '10 ÷ 50: base mala', 's tf', 'end');
    if (n === 3) h += K.t(330, 146, '10 ÷ 60 ≈ 16.7 %', 'b to', 'end');
    return h;
  };
  // Lección 1, «Tu turno»: cinco partidos, dos ganados.
  const partidosExamen = K => {
    let h = K.t(170, 22, 'de cada 5 partidos', 's tm');
    for (let i = 0; i < 5; i++) { const x = 70 + i * 50, g = i < 2; h += K.c(x, 62, 18, g ? 'fa' : 'fn') + K.t(x, 67, g ? 'G' : '', 'b'); }
    return h + K.t(170, 106, 'G: ganado', 's tm');
  };
  // Lección 2, muestra: los números del 1 al 14 con los primos en color; la suma de la pareja en filas de dos (par si no sobra).
  const PRI = [2, 3, 5, 7, 11, 13];
  const primosExamen = (K, n) => {
    const X = k => 20 + (k - 1) * 23, par = { 1: [3, 5], 2: [4, 9], 3: [2, 7] }[n] || [];
    let h = '';
    for (let k = 1; k <= 14; k++) {
      const en = par.includes(k), cls = en ? (n === 2 ? 'ff' : 'fo') : PRI.includes(k) ? 'fa' : 'fn';
      h += K.r(X(k) - 11, 16, 22, 24, cls, 4) + K.t(X(k), 33, k, PRI.includes(k) || en ? 's' : 's tm');
    }
    h += K.r(X(1) - 11, 50, 14, 10, 'fa', 3) + K.t(X(1) + 8, 59, 'primo', 's tm', 'start');
    if (n === 2) return h + K.t(170, 96, '4 y 9 no son primos', 's tf');
    if (n === 1 || n === 3) {
      const s = par[0] + par[1];
      for (let i = 0; i < s; i++) { const sobra = s % 2 && i === s - 1; h += K.c(60 + Math.floor(i / 2) * 22, 84 + (i % 2) * 22, 7, sobra ? 'ff' : 'fg'); }
      h += K.t(180, 92, `${par[0]} + ${par[1]} = ${s}`, 'b', 'start') + K.t(180, 112, s % 2 ? 'sobra uno: impar' : 'en parejas: par', s % 2 ? 's tf' : 's to', 'start');
    }
    return h;
  };
  // Lección 3, muestra: los grados del colegio; el 11 tiene 120 y el 30 % es de todo el colegio.
  const colegioExamen = (K, n) => {
    const G = ['6°', '7°', '8°', '9°', '10°', '11°'], bus = [0.5, 0.2, 0.4, 0.15, 0.35], X = i => 26 + i * 50;
    let h = K.r(20, 8, 300, 26, 'fc', 8) + K.t(170, 26, 'el 30 % de todo el colegio usa bus', 's');
    G.forEach((g, i) => {
      const once = i === 5;
      h += K.r(X(i), 50, 40, 80, once ? (n === 3 ? 'fo' : 'fa') : 'fn', 4) + K.t(X(i) + 20, 148, g, once ? 'b' : 's tm');
      if (n >= 1 && !once) h += K.r(X(i), 130 - 80 * bus[i], 40, 80 * bus[i], 'fg', 3);
    });
    h += K.t(X(5) + 20, 94, '120', 'b');
    if (n >= 1) h += K.t(X(5) + 20, 116, '¿bus?', 's');
    h += K.t(20, 168, 'total del colegio: ?', 's tm', 'start');
    if (n === 2) h += K.t(320, 168, '¿30 % de 120? no se sabe', 's tf', 'end');
    if (n === 3) h += K.t(320, 168, 'falta el % propio de 11°', 's to', 'end');
    return h;
  };
  // Lección 3, «Tu turno»: el terreno triangular con su base de 40 m.
  const terrenoExamen = K => K.p([[60, 120], [280, 120], [200, 30]], 'fa') + K.l(60, 120, 280, 120, 'lm gr') + K.t(170, 140, '40 m', 'b');

  xpAmplia('icf-ma-argumenta-1', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: afirmación y razón',
        xpMira('dibujo', 'Antes de validar: una **afirmación** es una frase que puede ser verdadera o falsa, y una **razón** dice por qué.', { dib: revisa, v: { e: 0, a: 0, p: 0, r: 0, b: 0, x: 0, f: 0 }, alto: 248 }, [
          ['En «Plantear ecuaciones» comprobaste un valor llevándolo al enunciado.', { e: 1 }],
          ['Una afirmación se puede revisar: es verdadera o es falsa.', { a: 1 }],
          ['La razón dice por qué: cinco por tres da quince.', { r: 1, p: 1 }],
          ['Esta otra suena bien, pero hay que revisarla.', { b: 1 }],
          ['El 14 es par y termina en cuatro: la afirmación es falsa.', { x: 1 }],
          ['Razonar es mostrar la razón, no solo decir la respuesta.', { f: 1 }],
        ], 'Una afirmación se revisa con una razón o con un caso.'),
        xpHaz('hoja', 'Subraya la afirmación **verdadera**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Todo número que termina en 0 es par.'], ['Todo número de dos cifras es mayor que 50.'], ['Todo múltiplo de 3 es impar.']], pista: 'Prueba cada frase con dos o tres números.' }, 'Terminar en 0 es ser múltiplo de 10, y 10 es par.')],
    ],
    despues: [
      ['Más difícil: la razón que suena bien',
        xpMira('dibujo', 'Un razonamiento puede **sonar** lógico y tener la conclusión falsa. Camila dice:', { dib: subeBaja, v: { a: 0, b: 0, c: 0, d: 0, e: 0, x: 0, q: '' }, alto: 248 }, [
          ['La conclusión: el precio quedó igual.', { a: 1 }],
          ['La razón parece cierta: más veinte y menos veinte se anulan.', { b: 1 }],
          ['Se prueba con un precio: cien sube a ciento veinte.', { c: 1 }, '$100 \\cdot 1.2 = 120$'],
          ['El 20 % que baja se saca de 120, no de 100.', { d: 1 }, '$120 \\cdot 0.8 = 96$'],
          ['Quedó en 96: la conclusión es falsa.', { e: 1, x: 1, q: 'falso: quedó en 96' }],
          ['Prueba con un número antes de creerle a la razón.', { q: 'primero, prueba con un número' }],
        ], 'Antes de aceptar una razón, pruébala con un número.'),
        xpHaz('hoja', 'Dani: «Si duplico el lado de un cuadrado, su área se duplica». Subraya lo que sirve para revisarlo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Lado 3: área 9. Lado 6: área 36.'], ['Un cuadrado tiene 4 lados iguales.'], ['El doble de 3 es 6.']], pista: 'Busca la que calcula el área antes y después.' }, 'De 9 pasa a 36: se multiplica por 4, no por 2.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tienda: «3 camisetas de 20 mil por solo 50 mil: ahorras más del 15 %». ¿Es cierto?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque se ahorran 10 de 60, más del 15 %.'], ['Sí, porque 50 es menos que 60.'], ['No, porque el descuento es de 10 mil, no de 15.'], ['Sí, porque 10 es el 20 % de 50.']],
        figura: { alto: 156, alt: 'Tres camisetas de 20 mil cada una y el letrero de la oferta: las tres por 50 mil.', dib: camisetasExamen } }, [
        ['Primero tu cuenta: sin oferta son 60 y se ahorran 10.', { fig: 1 }, '$10 \\div 60 \\approx 16.7\\,\\%$'],
        ['Pasa del 15 %: se descartan las que dicen «No».', { tacha: [2], nota: { 2: 'dice No' } }],
        ['Esta es cierta, pero no prueba que pase del 15 %.', { luz: [1], nota: { 1: 'no lo prueba' } }],
        ['Esta saca el porcentaje sobre 50: la base es el precio de antes.', { luz: [3], nota: { 3: 'base mala' }, fig: 2 }],
        ['Esta compara lo ahorrado con lo que costaba: sirve.', { luz: [0], nota: { 0: 'sirve' }, fig: 3 }],
      ], 'Decide Sí o No con tu cuenta y luego elige el «porque» que lo demuestra.'),
      xpHaz('hoja', 'Andrés: «Si gano 2 de cada 5 partidos, gano más de la mitad». Subraya la respuesta correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 2 de 5 es el 40 %.'], ['No, porque 2 de 5 es el 40 %, menos de la mitad.'], ['No, porque 5 es impar.'], ['Sí, porque gana dos partidos.']],
        figura: { alto: 116, alt: 'Cinco partidos en fila; los dos primeros están marcados como ganados.', dib: partidosExamen }, pista: 'Decide primero Sí o No con tu cuenta; después mira si el «porque» lo demuestra.' }, '$2 \\div 5 = 0.4$, que es menos que 0.5.')],
    cierre: 'Haz tu propia cuenta, decide Sí o No y elige la razón que de verdad lo demuestra.',
  });

  xpAmplia('icf-ma-argumenta-2', {
    conecta: 'icf-ma-argumenta-1',
    desde: [
      ['Desde cero: todos, algunos y ninguno',
        xpMira('dibujo', 'Tres palabras mandan en una afirmación: **todos**, **algunos** y **ninguno**. Mira este salón de ocho.', { dib: salon, v: { g: 0, x: 0, t: '' }, alto: 150 }, [
          ['En la lección anterior viste que una afirmación puede ser verdadera o falsa.', {}],
          ['Si los ocho usan gafas, «todos usan gafas» es verdad.', { g: 8, t: 'todos' }],
          ['Si uno no usa, ya no son todos: esa persona es el contraejemplo.', { g: 7, x: 1, t: 'uno no: ya no son todos' }],
          ['«Algunos usan gafas» se cumple con que haya uno solo.', { g: 1, x: 0, t: 'algunos' }],
          ['«Ninguno usa gafas» cae si aparece uno con gafas.', { t: 'ninguno: falso' }],
        ], 'Un «todos» cae con un solo caso en contra: el contraejemplo.'),
        xpHaz('hoja', '«Todos los meses tienen 30 días o más». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Enero'], ['Febrero'], ['Abril']], pista: 'Busca un mes que no cumpla la frase.' }, 'Febrero tiene 28 o 29 días.')],
    ],
    despues: [
      ['Más difícil: negativos, ceros y decimales',
        xpMira('dibujo', 'Los contraejemplos difíciles se esconden en los **negativos**, el **cero** y los **decimales**.', { dib: areas, v: { c: 0, s: 0, a: 5, b: 2, k: 0, f: 0, q: '' }, alto: 248 }, [
          ['La frase compara dos números y sus cuadrados.', { c: 1 }],
          ['Con cinco y dos, la frase funciona.', { s: 1, q: '5 > 2 y 25 > 4: se cumple' }],
          ['Con uno y menos tres: uno es mayor, pero su cuadrado es menor.', { a: 1, b: -3, q: '1 > −3, pero 1 < 9' }],
          ['Un solo caso así basta para decir que es falsa.', { k: 1, q: 'la frase es falsa' }],
          ['Con positivos sí es cierta: así se arregla.', { a: 4, b: 3, f: 1, q: '4 > 3 y 16 > 9' }],
        ], 'Si los positivos no la tumban, prueba con negativos, cero o decimales.'),
        xpHaz('hoja', '«Al dividir un número entre 2, el resultado es menor que el número». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['10'], ['−4'], ['3']], pista: 'Prueba con un número negativo.' }, '$-4 \\div 2 = -2$, y $-2$ es mayor que $-4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Afirmación: «La suma de dos números primos siempre es par». ¿Qué pareja muestra que es **falsa**?', { letras: ['A', 'B', 'C', 'D'], paras: [['3 y 5: suman 8'], ['2 y 7: suman 9'], ['4 y 9: suman 13'], ['7 y 7: suman 14']],
        figura: { alto: 128, alt: 'Los números del 1 al 14 en casillas, con los primos 2, 3, 5, 7, 11 y 13 en color.', dib: primosExamen } }, [
        ['Un contraejemplo cumple la condición y falla la conclusión.', {}],
        ['Estos son primos y suman par: apoyan la frase, no la tumban.', { luz: [0], nota: { 0: 'cumple' }, fig: 1 }],
        ['Esta tampoco: catorce es par.', { luz: [3], nota: { 3: 'cumple' } }],
        ['Suma impar, pero cuatro y nueve no son primos: no cuenta.', { luz: [2], nota: { 2: 'no son primos' }, fig: 2 }],
        ['Dos y siete son primos y suman nueve: la tumba.', { luz: [1], nota: { 1: 'contraejemplo' }, fig: 3 }],
        ['El dos, el único primo par, suele ser la clave.', { luz: [1] }],
      ], 'El contraejemplo debe cumplir la condición: si no, no cuenta.'),
      xpHaz('hoja', 'Afirmación: «Todo número que termina en 4 es múltiplo de 4». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['24'], ['44'], ['14'], ['40']], pista: 'Debe terminar en 4 y no dividirse exacto entre 4.' }, '14 termina en 4 y $14 \\div 4 = 3.5$.')],
    cierre: 'Un contraejemplo cumple la condición y falla la conclusión; búscalo en negativos, el cero y el 2.',
  });

  xpAmplia('icf-ma-argumenta-3', {
    conecta: 'icf-ma-ecuaciones-3',
    desde: [
      ['Desde cero: pregunta y datos',
        xpMira('dibujo', 'Todo problema tiene una **pregunta** (lo que se quiere saber) y unos **datos** (lo que ya se sabe).', { dib: cuadernos, v: { e: 0, a: 0, c: 0, t: 0, p: 0 }, alto: 212 }, [
          ['En «Sistemas» viste que con dos cosas desconocidas hacen falta dos pistas.', { e: 1 }],
          ['La pregunta es lo que se quiere saber.', { a: 1 }],
          ['Los datos son lo que ya se sabe.', { c: 1 }],
          ['Con cuántos cuadernos no basta: falta el precio.', { t: 1 }],
          ['Con los dos datos sale una sola respuesta: doce mil.', { p: 1 }],
        ], 'La información alcanza cuando deja una sola respuesta.'),
        xpHaz('hoja', 'Se quiere el alto de una caja cuyo volumen es 60. Subraya el dato que **falta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El color de la caja'], ['El área de la base'], ['El peso de la caja']], pista: 'El volumen es el área de la base por el alto.' }, 'Con el área de la base: alto = 60 ÷ base.')],
    ],
    despues: [
      ['Más difícil: el dato escondido',
        xpMira('dibujo', 'A veces el dato no aparece escrito, pero **se puede sacar** de otros. ¿Cuál fue la cuarta nota de Ana?', { dib: notas, v: { a: 0, t: 0, k: 0, f: 0, e: 0 }, alto: 256 }, [
          ['Parece que falta la cuarta nota.', { a: 1 }],
          ['Pero el promedio esconde el total de puntos.', { t: 1 }, '$3.5 \\cdot 4 = 14$'],
          ['Las tres notas conocidas suman diez.', { k: 1 }, '$3 + 4 + 3 = 10$'],
          ['La que falta es cuatro: la información sí alcanza.', { f: 1 }],
          ['Antes de decir «falta un dato», mira si se puede calcular.', { e: 1 }],
        ], 'Un promedio por la cantidad de datos da el total.'),
        xpHaz('hoja', 'Un bus salió a las 7:10 y llegó a las 9:40, siempre a 60 km/h. Subraya lo que **sí** se puede saber.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['La distancia recorrida'], ['El número de pasajeros'], ['El precio del pasaje']], pista: 'Del reloj sale el tiempo; con la velocidad, ¿qué más sale?' }, 'Viajó 2.5 h: $2.5 \\cdot 60 = 150$ km.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En grado 11 hay 120 estudiantes y el 30 % de **todo** el colegio usa bus. ¿Qué dato falta para saber cuántos de 11 usan bus?', { letras: ['A', 'B', 'C', 'D'], paras: [['El total de estudiantes del colegio.'], ['El porcentaje de los de 11 que usa bus.'], ['Cuántos buses tiene el colegio.'], ['Ninguno: son 36.']],
        figura: { alto: 178, alt: 'Los grados del colegio de sexto a once; once tiene 120 estudiantes. Arriba: el 30 % de todo el colegio usa bus. El total del colegio no se sabe.', dib: colegioExamen } }, [
        ['Primero, qué se pregunta: los de once que usan bus.', {}],
        ['El 30 % es de todo el colegio, no de once.', { fig: 1 }],
        ['Esta aplica ese 30 % a once: supone lo que no se sabe.', { luz: [3], nota: { 3: 'supone' }, fig: 2 }],
        ['Con el total del colegio solo se sabe cuántos usan bus en todo.', { luz: [0], nota: { 0: 'no basta' }, fig: 1 }],
        ['Los buses no dicen quién los usa.', { luz: [2], nota: { 2: 'sobra' } }],
        ['El porcentaje propio de once sí da una sola respuesta.', { luz: [1], nota: { 1: 'falta este' }, fig: 3 }],
      ], 'El dato que falta es el que deja una sola respuesta a lo que se pregunta.'),
      xpHaz('hoja', 'Se quiere el área de un terreno triangular y se sabe que su base mide 40 m. Subraya el dato que **falta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['El perímetro del terreno.'], ['La altura sobre esa base.'], ['El precio del metro cuadrado.'], ['Ninguno: el área es 20 m².']],
        figura: { alto: 150, alt: 'Un terreno triangular con la base marcada: 40 m.', dib: terrenoExamen }, pista: 'El área de un triángulo es base por altura entre dos.' }, 'Con la altura h: área $= 40 \\cdot h \\div 2$.')],
    cierre: 'Lee la pregunta, saca lo que se puede calcular y pide solo el dato que deja una respuesta.',
  });
}
;
//#archivo js/explora-icf-ma-9.js
// Preicfes · Matemáticas, mundo 9 «Dinero y Créditos» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Columnas de saldo: s es simple, c compuesto (años mostrados n).
  const cols = (v, K) => { let h = K.l(20, 150, 320, 150, 'lm'); for (let i = 0; i <= 4; i++) { const a = 200 * (1 + 0.5 * i) / 12, b = 200 * 1.5 ** i / 12, x = 34 + i * 60; h += K.f(v.n - i + 1, K.r(x, 150 - a, 20, a, 'fa', 2) + K.f(v.c, K.r(x + 23, 150 - b, 20, b, 'fg', 2)) + K.t(x + 20, 166, i, 's tm')); } return h + K.t(170, 20, v.t, 'ta'); };
  // Barra de precio: q es el porcentaje que queda.
  const barra = (v, K) => K.r(50, 60, 240, 46, 'fc', 3) + K.r(50, 60, v.q * 2.4, 46, 'fa', 3) + K.t(50 + v.q * 1.2, 89, `${Math.round(v.q)} %`, 'b') + K.t(170, 30, v.t, 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Interés simple: sobre el capital (la columna va cortada) se apila cada mes el mismo bloque de 6.
  const bloques = (v, K) => {
    let h = K.f(v.a, K.t(170, 20, '200 mil al 3 % mensual') + K.l(20, 190, 322, 190, 'lm'));
    for (let m = 0; m <= 3; m++) {
      const x = 36 + 76 * m;
      let c = K.r(x, 130, 46, 60, 'fa', 3) + K.pl([[x - 3, 165], [x + 12, 157], [x + 30, 165], [x + 49, 157]], 'lm gr') + K.t(x + 23, 182, '200', 's') +
        K.t(x + 23, 207, m ? `mes ${m}` : 'hoy', 's tm') + K.t(x + 23, 123 - 22 * m, 200 + 6 * m, 'b');
      for (let k = 0; k < m; k++) c += K.r(x, 108 - 22 * k, 46, 21, 'fg', 3) + K.t(x + 23, 123 - 22 * k, '+6', 's');
      h += K.f(m ? lim(v.n - m + 1) : v.a, c);
    }
    return h + K.f(v.i, `<g class="xv-flota">${VV.chip(148, 42, 'interés de un mes: 6 mil', 'fg')}</g>`);
  };
  // La tasa y el tiempo en el mismo periodo: se cuentan casillas de un mes.
  const meses = (v, K) => {
    const X = i => 16 + 22 * i;
    const fila2 = (y, rot, n, tono, cifra, total, cls) => {
      let s = K.t(16, y - 8, rot, 's tm', 'start');
      for (let i = 0; i < 12; i++) s += K.r(X(i), y, 20, 22, 'fc', 3) + K.f(lim(n - i), K.r(X(i), y, 20, 22, tono, 3) + K.t(X(i) + 10, y + 15, cifra, 's'));
      return s + K.f(lim(n), K.t(309, y + 17, total, `b ${cls}`));
    };
    let h = K.f(lim(v.n1), fila2(28, '2 % mensual, por 6 meses', v.n1, 'fa', '2', `${2 * Math.round(v.n1)} %`, 'ta'));
    h += K.f(lim(v.n2), fila2(82, '2 % mensual, por 1 año', v.n2, 'fg', '2', `${2 * Math.round(v.n2)} %`, 'tg'));
    h += K.f(v.n3, fila2(142, '12 % anual, por 1 mes', v.n3, 'ff', '1', '1 %', 'tf') + K.r(15, 141, 264, 24, 'fn d', 4));
    for (let i = 0; i < 12; i++) h += K.f(lim(v.c - i), K.t(X(i) + 10, 118, i + 1, 's tg'));
    return h + K.f(v.x, K.pl([[13, 79], [39, 79], [39, 107], [13, 107], [13, 79]], 'lf gr') + K.t(170, 188, '2 % · 1 para un año: ¡mal!', 'tf'));
  };
  // IVA: ir es multiplicar por 1.19; volver, dividir. Quitar el 19 % del total no regresa.
  const iva = (v, K) => {
    let h = K.f(v.a, K.r(30, 46, 240, 30, 'fa', 3) + K.t(150, 66, '300 sin IVA', 's'));
    h += K.f(v.b, K.r(270, 46, 45.6, 30, 'fg', 3) + K.t(293, 66, '57', 's'));
    h += K.f(v.c, K.l(30, 36, 315.6, 36, 'lm') + K.l(30, 31, 30, 41, 'lm') + K.l(315.6, 31, 315.6, 41, 'lm') + K.t(172, 26, 'con IVA: 357', 'b'));
    h += K.f(v.d, VV.flecha(70, 108, 270, 108, 'lg gr', { fluye: true }) + K.t(170, 100, '· 1.19', 'tg') + VV.flecha(270, 136, 70, 136, 'la gr', { fluye: true }) + K.t(170, 128, '÷ 1.19', 'ta'));
    const queda = 357 - 67.83 * v.e;
    return h + K.f(lim(v.e * 3), K.l(270, 158, 270, 194, 'lm d') + K.t(284, 156, '300', 's tm', 'start') + K.r(30, 162, 0.8 * queda, 28, 'ff', 3) +
      K.t(145, 181, '357 − 19 % = 289.17', 's') + K.t(170, 214, 'no vuelve a 300: faltan 10.83', 's tf'));
  };
  // Una deuda de 300: la cuota se parte en interés y abono; solo el abono la achica. Todo a la misma escala.
  const cuota = (v, K) => {
    const deuda = 300 - 50 * v.q;
    let h = K.t(30, 20, 'deuda', 's tm', 'start') + K.f(v.a, K.r(30, 28, 0.9 * deuda, 30, 'fa', 3) + K.t(30 + 0.45 * deuda, 48, `${Math.round(deuda)} mil`, 's'));
    h += K.f(v.q, K.r(30 + 0.9 * deuda, 28, 0.9 * (300 - deuda), 30, 'fg d', 2));
    h += K.f(v.b, K.t(30, 82, 'cuota', 's tm', 'start') + K.r(30, 90, 8.1 * v.b, 24, 'ff', 1) + K.t(30, 133, 'interés 9', 's tf', 'start'));
    h += K.f(v.c, K.r(39, 90, 45 * v.c, 24, 'fg', 2) + K.t(116, 133, 'abono 50', 's tg', 'start') + K.t(180, 108, 'cuota: 9 + 50 = 59', '', 'start'));
    h += K.f(v.q, VV.flecha(88, 88, 270, 62, 'lg', { fluye: true }));
    return h + K.f(v.e, K.t(30, 156, 'solo los intereses, ampliados', 's tm', 'start') + K.t(78, 181, 'mes 1', 's', 'end') + K.r(88, 168, 126, 18, 'ff', 3) + K.t(222, 182, '9 mil', 's tf', 'start') +
      K.t(78, 207, 'mes 2', 's', 'end') + K.r(88, 194, 105, 18, 'ff', 3) + K.t(201, 208, '7.5 mil', 's tf', 'start'));
  };

  xpLec('icf-ma-finanzas-1', [
    ['Simple: suma lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: con interés **simple** cada periodo **suma lo mismo**.', { dib: bloques, v: { a: 0, i: 0, n: 0 }, alto: 212 }, [
        ['Se prestan 200 mil al 3 % mensual simple.', { a: 1 }],
        ['El interés de un mes son seis mil.', { i: 1 }, '$0.03 \\cdot 200 = 6$'],
        ['Al primer mes se deben 206 mil.', { n: 1 }],
        ['Al segundo se suman otros seis.', { n: 2 }],
        ['Y al tercero, los mismos seis.', { n: 3 }, '$200 + 3 \\cdot 6 = 218$'],
      ], 'Capital por tasa por tiempo: siempre lo mismo.'),
      xpHaz('fichas', 'Se prestan 150 mil al 6 % mensual simple. Pon el interés de un mes y el de cinco.', { slots: fila('un mes', 'cinco meses'), fichas: ['9', '45', '6', '30', '180'], meta: ['9', '45'], alto: 96, pista: 'Saca el 6 % de 150 y repítelo.' }, '$0.06 \\cdot 150 = 9$ y $5 \\cdot 9 = 45$.')],
    ['Compuesto: multiplica',
      xpMira('dibujo', 'Segunda idea: con interés **compuesto** cada periodo **multiplica** lo que hay.', { dib: cols, v: { n: 0, c: 0, t: '200 mil al 50 %' }, alto: 176 }, [
        ['Hoy hay 200 mil en los dos ahorros.', { n: 0, c: 1 }],
        ['Al año 1 dan lo mismo: 300 mil.', { n: 1 }, '$200 \\cdot 1.5 = 300$'],
        ['Al año 2 el compuesto ya va adelante.', { n: 2 }, '$300 \\cdot 1.5 = 450$'],
        ['El simple suma cien; el otro gana sobre lo ganado.', { n: 3 }],
        ['Cada año la distancia es mayor.', { n: 4, t: 'simple y compuesto' }],
      ], 'El interés también gana interés.'),
      xpHaz('fichas', 'Se ponen 1 000 al 10 % anual compuesto. Pon el saldo de los años 1 y 2.', { slots: fila('año 1', 'año 2'), fichas: ['1 100', '1 210', '1 200', '1 010', '1 300'], meta: ['1 100', '1 210'], alto: 96, pista: 'El segundo año se saca el 10 % de lo que ya había.' }, '$1\\,000 \\cdot 1.1 \\cdot 1.1 = 1\\,210$.')],
    ['El mismo periodo',
      xpMira('dibujo', 'Tercera idea: la **tasa** y el **tiempo** deben hablar del mismo periodo.', { dib: meses, v: { n1: 0, n2: 0, n3: 0, x: 0, c: 0 }, alto: 198 }, [
        ['Mes con mes: son seis veces.', { n1: 6 }],
        ['Un año son doce meses: doce veces.', { n2: 12 }],
        ['Con interés simple, un mes es la doceava parte.', { n3: 1 }],
        ['Usar un uno cuando son meses es el error típico.', { x: 1 }],
        ['Primero se cuentan los periodos.', { c: 12 }],
      ], 'Cuenta cuántos periodos de la tasa caben en el tiempo.'),
      xpHaz('hoja', '5 % trimestral simple durante un año. Subraya el total.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['5 %'], ['60 %'], ['20 %']], pista: '¿Cuántos trimestres tiene un año?' }, '$4 \\cdot 5 = 20$ %.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'A: 100 mil al 12 % anual simple. B: 100 mil al 11 % anual compuesto. Subraya quién tiene más a los **2 años**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['A'], ['B'], ['Igual']], pista: 'Calcula los dos saldos del año 2.' }, 'A tiene 124; B, $100 \\cdot 1.11^2 = 123.21$.')],
  ], 'Sumar lo mismo, multiplicar por lo mismo y cuidar el periodo.');

  xpLec('icf-ma-finanzas-2', [
    ['El IVA',
      xpMira('dibujo', 'Empecemos por la idea: con IVA del 19 % se multiplica por 1.19; para **volver** se **divide**.', { dib: iva, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
        ['Sin IVA cuesta 300 mil.', { a: 1 }],
        ['El IVA son 57 mil.', { b: 1 }, '$0.19 \\cdot 300 = 57$'],
        ['Con IVA se pagan 357 mil.', { c: 1 }, '$300 \\cdot 1.19 = 357$'],
        ['Para volver, se divide entre 1.19.', { d: 1 }, '$357 \\div 1.19 = 300$'],
        ['Quitar el 19 % de 357 no devuelve a 300.', { e: 1 }],
      ], 'Ir: por 1.19. Volver: entre 1.19.'),
      xpHaz('fichas', 'Con un impuesto del 10 % se pagan 550 mil. Pon el precio sin impuesto y el impuesto.', { slots: fila('sin impuesto', 'impuesto'), fichas: ['500', '50', '495', '55', '540'], meta: ['500', '50'], alto: 96, pista: 'Divide entre 1.1.' }, '$550 \\div 1.1 = 500$: el impuesto son 50.')],
    ['Descuento sobre descuento',
      xpMira('dibujo', 'Segunda idea: el segundo descuento se hace sobre **lo que quedó**.', { dib: barra, v: { q: 100, t: 'precio completo' }, alto: 130 }, [
        ['El precio completo es el 100 %.', {}],
        ['Con 50 % queda la mitad.', { q: 50, t: '50 % menos' }],
        ['Otro 20 % se saca de esa mitad.', { q: 40, t: 'y 20 % de lo que quedó' }, '$0.5 \\cdot 0.8 = 0.4$'],
        ['Queda el 40 %: un descuento del 60 %.', { t: 'descuento total: 60 %' }],
        ['No es el 70 %: los porcentajes no se suman.', {}],
      ], 'Se multiplican las partes que quedan.'),
      xpHaz('fichas', '10 % de descuento y después otro 10 %. Pon el porcentaje que queda y el descuento total.', { slots: fila('queda', 'descuento'), fichas: ['81', '19', '80', '20', '90'], meta: ['81', '19'], alto: 96, pista: 'Multiplica 0.9 por 0.9.' }, '$0.9 \\cdot 0.9 = 0.81$: descuento del 19 %.')],
    ['La cuota',
      xpMira('dibujo', 'Tercera idea: cada cuota paga **interés** y **abona** a la deuda.', { dib: cuota, v: { a: 0, b: 0, c: 0, q: 0, e: 0 }, alto: 220 }, [
        ['Se deben 300 mil al 3 % mensual.', { a: 1 }],
        ['El interés del mes son nueve mil.', { b: 1 }, '$0.03 \\cdot 300 = 9$'],
        ['Además se abonan cincuenta a la deuda.', { c: 1 }, '$9 + 50 = 59$'],
        ['Solo el abono baja la deuda.', { q: 1 }, '$300 - 50 = 250$'],
        ['El mes siguiente el interés será menor.', { e: 1 }, '$0.03 \\cdot 250 = 7.5$'],
      ], 'Interés de lo que se debe, más lo que se abona.'),
      xpHaz('hoja', 'Se deben 400 mil y se paga una cuota de 60, de los cuales 12 son interés. Subraya lo que queda debiendo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['340 mil'], ['352 mil'], ['388 mil']], pista: 'Separa el interés del abono.' }, 'Se abonan 48: $400 - 48 = 352$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una moto vale 4 000 mil. Subraya la forma de pago en que se **paga menos**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['12 cuotas de 350'], ['5 % de descuento de contado'], ['1 000 ya y 10 cuotas de 290']], pista: 'Halla el total de cada una.' }, '4 200, 3 800 y 3 900: gana la de contado.')],
  ], 'Dividir para volver, multiplicar lo que queda y separar el interés.');
}
;
//#archivo js/explora-icf-ma-9-pasos.js
// Preicfes · Matemáticas, mundo 9 «Dinero y Créditos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es el capital,
// la tasa y un multiplicador hasta las tablas de saldo y los pasos con error que pide el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Capital (barra larga), interés i (pedazo que se suma) y el total s.
  const plata = (v, K) => K.r(40, 60, 240, 40, 'fa', 3) + K.t(160, 86, 'capital', 'b') +
    K.f(v.i, K.r(284, 60, 24, 40, 'fg', 3) + K.t(296, 50, 'interés', 's tg')) +
    K.f(v.s, K.cota(40, 118, 308, 118, 'capital + interés')) + K.t(170, 30, v.t || '', 'ta');
  // Precio: el 100 % es la barra punteada; q es el porcentaje que se paga (más de 100 si hay impuesto).
  const precio = (v, K) => {
    const q = v.q, w = Math.min(q, 100) * 2.2;
    return K.r(30, 60, 220, 40, 'fn', 3) + K.r(30, 60, w, 40, 'fa', 3) + K.f(q > 100.5 ? 1 : 0, K.r(252, 60, (q - 100) * 2.2, 40, 'fg', 3)) +
      K.t(30 + w / 2, 86, `${Math.round(q)} %`, 'b') + K.t(170, 132, v.t || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // Descuento e IVA en los dos órdenes: las barras recorren cada paso y terminan en el mismo sitio.
  const orden = (v, K) => {
    const valor = (t, medio) => (t <= 1 ? 1000 + (medio - 1000) * t : medio + (1071 - medio) * (t - 1));
    const num = x => (x >= 1000 ? `1 ${String(x - 1000).padStart(3, '0')}` : String(x));
    const fila2 = (y, rot, t, medio, tono) => {
      const x = valor(t, medio);
      return K.f(lim(t * 4), K.t(40, y - 7, rot, 's tm', 'start') + K.r(40, y, 0.2 * x, 22, tono, 3) + K.t(46 + 0.2 * x, y + 17, num(Math.round(x)), 'b', 'start'));
    };
    let h = fila2(28, v.a > 1.2 ? 'con IVA: 1 190; después, − 10 %' : 'primero IVA, después descuento', v.a, 1190, 'fa') +
      fila2(78, v.b > 1.2 ? 'con descuento: 900; después, + 19 %' : 'primero descuento, después IVA', v.b, 900, 'fg');
    h += K.f(v.k, K.l(254.2, 24, 254.2, 108, 'lo d') + K.t(254, 123, 'iguales', 's to'));
    h += K.f(v.w, K.t(40, 135, '− 10 % + 19 % = + 9 %: ¡mal!', 's tf', 'start') + K.r(40, 142, 200 + 18 * v.w, 22, 'ff', 3) + K.t(46 + 200 + 18 * v.w, 159, num(Math.round(1000 + 90 * v.w)), 'b tf', 'start'));
    return h + K.f(v.r, K.t(170, 192, 'sube 19 % y baja 10 %', 'b ta') + K.t(170, 213, 'en total, un 7.1 % más que el precio', 's'));
  };
  // Cuánto tarda en duplicarse: recta (simple) contra curva (compuesto), a escala desde ×1.
  const duplica = (v, K) => {
    const E = VV.ejes(46, 190, 262, 150, { xmax: 10, ymin: 1, ymax: 2.4, xp: 2, xl: 'años' }), P = (t, y) => [E.px(t), E.py(y)];
    const s = v.s, c = v.c, comp = t => Math.pow(1.1, t), pts = [];
    for (let t = 0; t < c; t += 0.25) pts.push(P(t, comp(t)));
    pts.push(P(c, comp(c)));
    let h = E.h + K.t(40, E.py(1) + 4, '×1', 's tm', 'end') + K.t(40, E.py(2) + 4, '×2', 's tm', 'end') + K.l(...P(0, 2), ...P(10, 2), 'lm d') + K.t(52, E.py(2) - 7, 'el doble', 's tm', 'start');
    h += K.f(lim(s * 3), K.l(...P(0, 1), ...P(s, 1 + 0.1 * s), 'la gr') + K.t(E.px(5) + 10, E.py(1.5) + 17, 'simple', 's ta', 'start'));
    h += K.f(lim(s) * (1 - lim(s - 1)), K.l(...P(1, 1), ...P(1, 1.1), 'lg gr') + K.t(E.px(1) - 2, E.py(1.1) - 9, '+0.1', 's tg', 'end'));
    h += K.f(lim(s - 9), VV.punto(...P(10, 2), 'fA', 5) + K.t(332, E.py(2) - 15, '10 años', 's ta', 'end'));
    h += K.f(lim(c), VV.curva(pts, 'lg gr') + K.t(60, 40, 'compuesto: × 1.1 cada año', 's tg', 'start'));
    if (c > 6.5) {
      const dos = c >= 7.5;
      h += VV.punto(...P(c, comp(c)), 'fG', 5) + K.t(E.px(c) - 8, E.py(comp(c)) - 12, dos ? '8 años' : `×${comp(c).toFixed(2)}`, 's tg', 'end');
    }
    return h + K.f(v.e, K.l(...P(8, 1.8), ...P(8, comp(8)), 'lf gr') + K.t(252, 173, 'interés sobre interés', 's tf', 'end'));
  };

  xpAmplia('icf-ma-finanzas-1', {
    conecta: 'icf-ma-proporcion-2',
    desde: [
      ['Desde cero: capital, interés y tasa',
        xpMira('dibujo', 'Antes de las fórmulas: el **interés** es lo que se paga por usar plata ajena, y es un **porcentaje** de esa plata.', { dib: plata, v: { i: 0, s: 0, t: '' }, alto: 150 }, [
          ['En «Porcentajes y cambios» viste que el 10 % es la décima parte.', {}],
          ['El capital es la plata que se presta o se ahorra.', { t: 'capital: 200 mil' }],
          ['El interés es lo que se paga por usar esa plata.', { i: 1, t: 'interés' }],
          ['La tasa dice qué porcentaje del capital es el interés.', { t: 'tasa: 10 % al año' }],
          ['El 10 % de 200 mil son 20 mil en un año.', { t: '10 % de 200 = 20' }, '$0.10 \\cdot 200 = 20$'],
          ['Al final se devuelve el capital más el interés.', { s: 1, t: '200 + 20 = 220 mil' }],
        ], 'Interés = tasa por capital; al final se paga capital más interés.'),
        xpHaz('fichas', 'Se ahorran 300 mil al 5 % anual. Pon el interés de un año y lo que hay al final de ese año.', { slots: fila('interés', 'al final'), fichas: ['15', '315', '5', '305', '350'], meta: ['15', '315'], alto: 96, pista: 'El 1 % de 300 es 3; el 5 % son cinco veces eso.' }, '$0.05 \\cdot 300 = 15$ y $300 + 15 = 315$.')],
    ],
    despues: [
      ['Más difícil: ¿cuándo se duplica?',
        xpMira('dibujo', 'Una pregunta típica: cuánto tarda la plata en **duplicarse**, con simple y con compuesto, al 10 % anual.', { dib: duplica, v: { s: 0, c: 0, e: 0 }, alto: 228 }, [
        ['Al 10 % simple, cada año suma la décima parte del inicio.', { s: 1 }],
        ['Para sumar otro capital completo hacen falta diez años.', { s: 10 }, '$10 \\cdot 10\\,\\% = 100\\,\\%$'],
        ['En compuesto, se multiplica por 1.1 año tras año.', { c: 7 }, '$1.1^7 \\approx 1.95$'],
        ['En el año ocho ya pasa del doble.', { c: 8 }, '$1.1^8 \\approx 2.14$'],
        ['El compuesto llega antes porque el interés también gana interés.', { e: 1 }],
      ], 'El compuesto se duplica antes: el interés gana interés.'),
        xpHaz('fichas', 'Al 15 % anual, pon el primer año en que el capital se duplica con interés simple y con compuesto.', { slots: fila('simple', 'compuesto'), fichas: ['7', '5', '6', '4', '15'], meta: ['7', '5'], alto: 96, pista: 'En simple cuenta cuántos 15 % hacen 100 %; en compuesto multiplica por 1.15 hasta pasar de 2.' }, 'Simple: 7 años (105 %). Compuesto: $1.15^5 \\approx 2.01$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se ahorran 100 mil al 10 % anual **compuesto**. ¿Qué tabla muestra el saldo, en miles, en los años 0, 1, 2 y 3?', { letras: ['A', 'B', 'C', 'D'], paras: [['100, 110, 121, 133.1'], ['100, 110, 120, 130'], ['110, 121, 133.1, 146.41'], ['0, 10, 21, 33.1']] }, [
        ['Mira primero el punto de partida: en el año cero hay cien.', {}],
        ['Esta empieza en 110: tiene la forma buena y el arranque malo.', { luz: [2], nota: { 2: 'arranque malo' } }],
        ['Esta muestra solo el interés ganado, no el saldo.', { luz: [3], nota: { 3: 'solo interés' } }],
        ['Esta sube siempre diez: es interés simple.', { luz: [1], nota: { 1: 'simple' } }],
        ['Esta multiplica por 1.1 desde cien: sirve.', { luz: [0], nota: { 0: 'sirve' } }, '$121 \\cdot 1.1 = 133.1$'],
      ], 'Revisa el punto de partida y si cada paso suma o multiplica.'),
      xpHaz('hoja', 'Una deuda de 50 mil crece al 20 % mensual compuesto. Subraya la tabla de los meses 0, 1, 2 y 3, en miles.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['50, 60, 70, 80'], ['60, 72, 86.4, 103.68'], ['50, 60, 72, 86.4'], ['0, 10, 22, 36.4']], pista: 'Revisa el mes 0 y si cada paso suma lo mismo o multiplica por lo mismo.' }, '$50 \\cdot 1.2 = 60$, $60 \\cdot 1.2 = 72$ y $72 \\cdot 1.2 = 86.4$.')],
    cierre: 'El interés es un porcentaje del dinero: simple suma lo mismo, compuesto multiplica; revisa siempre el arranque.',
  });

  xpAmplia('icf-ma-finanzas-2', {
    conecta: 'icf-ma-finanzas-1',
    desde: [
      ['Desde cero: el multiplicador',
        xpMira('dibujo', 'Un descuento quita un pedazo del precio y un impuesto lo agrega. Todo se resume en un **multiplicador**.', { dib: precio, v: { q: 100, t: '' }, alto: 145 }, [
          ['En la lección anterior viste que el interés es un porcentaje que se suma.', {}],
          ['El precio completo es el cien por ciento.', { t: 'precio completo' }],
          ['Un descuento del 30 % quita un pedazo: queda el 70 %.', { q: 70, t: 'descuento del 30 %' }, '$1 - 0.30 = 0.70$'],
          ['Por eso lo que se paga es el precio por 0.7.', { t: 'se multiplica por 0.7' }],
          ['Un impuesto del 19 % agrega un pedazo: queda el 119 %.', { q: 119, t: 'impuesto del 19 %' }],
          ['Ese precio es el de antes por 1.19.', { t: 'se multiplica por 1.19' }, '$1 + 0.19 = 1.19$'],
        ], 'Descuento: 1 menos el porcentaje. Aumento: 1 más el porcentaje.'),
        xpHaz('fichas', 'Pon el multiplicador de un descuento del 15 % y el de un aumento del 8 %.', { slots: fila('descuento', 'aumento'), fichas: ['0.85', '1.08', '0.15', '1.8', '0.92'], meta: ['0.85', '1.08'], alto: 96, pista: 'Al 1 réstale o súmale el porcentaje escrito como decimal.' }, '$1 - 0.15 = 0.85$ y $1 + 0.08 = 1.08$.')],
    ],
    despues: [
      ['Más difícil: descuento e IVA juntos',
        xpMira('dibujo', 'Un televisor de 1 000 mil tiene 10 % de descuento y paga IVA del 19 %. ¿Importa el orden?', { dib: orden, v: { a: 0, b: 0, k: 0, w: 0, r: 0 }, alto: 220 }, [
          ['Con el IVA primero son 1 190; con el descuento después, 1 071.', { a: 2 }, '$1\\,000 \\cdot 1.19 \\cdot 0.9$'],
          ['Con el descuento primero son 900; con el IVA después, 1 071.', { b: 2 }, '$1\\,000 \\cdot 0.9 \\cdot 1.19$'],
          ['Da lo mismo: son multiplicaciones y el orden no importa.', { k: 1 }],
          ['Trampa: restar 10 y sumar 19 como si fuera un 9 % más.', { w: 1 }, '$1\\,000 \\cdot 1.09 = 1\\,090$'],
          ['El cambio real es por 1.071: un 7.1 % más.', { r: 1 }, '$1.19 \\cdot 0.9 = 1.071$'],
        ], 'Los porcentajes seguidos se multiplican, no se suman.'),
        xpHaz('fichas', 'Unos tenis de 200 mil tienen 25 % de descuento y luego IVA del 19 %. Pon el precio con descuento y el precio final.', { slots: fila('con descuento', 'final'), fichas: ['150', '178.5', '188', '169', '238'], meta: ['150', '178.5'], alto: 96, pista: 'Multiplica por 0.75 y después por 1.19.' }, '$200 \\cdot 0.75 = 150$ y $150 \\cdot 1.19 = 178.5$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un celular cuesta 595 mil **con** IVA del 19 %. Para hallar el precio sin IVA, Laura hizo estos pasos. ¿En cuál está el error?', { letras: ['A', 'B', 'C', 'D'], paras: [['Paso 1: el IVA es del 19 %.'], ['Paso 2: el 19 % de 595 es 113.05.'], ['Paso 3: 595 − 113.05 = 481.95.'], ['Paso 4: sin IVA cuesta 481.95.']] }, [
        ['Haz tu cuenta primero: sin IVA es 595 entre 1.19.', {}, '$595 \\div 1.19 = 500$'],
        ['El primer paso es cierto: el IVA es del 19 %.', { luz: [0], nota: { 0: 'bien' } }],
        ['Aquí saca el 19 % de 595, que ya trae IVA: la base está mal.', { luz: [1], nota: { 1: 'error' } }],
        ['Los pasos tres y cuatro hacen bien su cuenta, pero arrastran el error.', { luz: [2, 3], nota: { 2: 'arrastra', 3: 'arrastra' } }],
        ['El error está donde nace, no donde se nota.', { luz: [1] }],
      ], 'Busca el primer paso que falla: los siguientes solo lo arrastran.'),
      xpHaz('hoja', 'Se deben 500 mil al 2 % mensual y se paga una cuota de 80 mil. Subraya el paso **equivocado**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Interés del mes: 2 % de 500 = 10.'], ['Abono a la deuda: 80 − 10 = 70.'], ['Deuda nueva: 500 − 80 = 420.'], ['El mes siguiente el interés será menor.']], pista: 'Solo el abono baja la deuda; el interés no.' }, 'La deuda nueva es $500 - 70 = 430$.')],
    cierre: 'Cada porcentaje es un multiplicador; para quitar el IVA se divide, y solo el abono baja la deuda.',
  });
}
;
//#archivo js/explora-icf-ma-10.js
// Preicfes · Matemáticas, mundo 10 «Funciones que Curvan» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const curva = (K, f, X, Y, a, b, cls = 'la gr') => K.pl(Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return [X(x), Y(f(x))]; }), cls);
  // Parábola y = −(x − 2)(x − 10)/4 con eje e y vértice v; c enciende los ceros.
  const para = (v, K) => { const X = x => 30 + x * 23, Y = y => 140 - y * 26; return K.l(24, 140, 320, 140, 'lm') + curva(K, x => -(x - 2) * (x - 10) / 4, X, Y, 2, 10) + K.f(v.c, K.c(X(2), 140, 5, 'fF') + K.c(X(10), 140, 5, 'fF') + K.t(X(2), 158, 2, 's') + K.t(X(10), 158, 10, 's')) + K.f(v.e, K.l(X(6), 20, X(6), 140, 'lg d') + K.t(X(6), 158, 6, 's')) + K.f(v.v, K.c(X(6), Y(4), 6, 'fg') + K.t(X(6) + 14, Y(4) - 6, '4', 's', 'start')); };
  // Barras que multiplican por k.
  const expo = (v, K) => { let h = K.l(20, 150, 320, 150, 'lm'); for (let i = 0; i <= 5; i++) { const q = v.k > 1 ? 4 * v.k ** i : 128 * v.k ** i; h += K.f(v.n - i + 1, K.r(34 + i * 48, 150 - Math.min(132, q), 34, Math.min(132, q), 'fa', 2) + K.t(51 + i * 48, 166, i, 's tm')); } return h + K.t(170, 16, v.t, 'ta'); };
  // Onda con media m y amplitud a; q enciende el periodo.
  const onda = (v, K) => { const X = x => 24 + x * 24, Y = y => 140 - y * 10; return K.l(24, 140, 320, 140, 'lm') + curva(K, x => 6 + 4 * Math.sin(x * Math.PI / 3), X, Y, 0, 12) + K.f(v.m, K.l(24, Y(6), 320, Y(6), 'lg d') + K.t(330, Y(6) + 4, 6, 's tg')) + K.f(v.a, K.l(X(1.5), Y(6), X(1.5), Y(10), 'lo gr') + K.t(X(1.5) + 8, Y(8) + 4, 4, 's', 'start')) + K.f(v.q, K.l(X(1.5), 24, X(7.5), 24, 'la') + K.t(X(4.5), 18, 'periodo 6', 's ta')) + K.t(170, 162, v.t, 's tm'); };
  // Máquina: entra x, sale y.
  const maq = (v, K) => K.r(120, 40, 100, 60, 'fa', 8) + K.t(170, 76, v.r, 'b') + K.l(40, 70, 112, 70, 'gr') + K.l(228, 70, 300, 70, 'gr') + K.t(70, 60, Math.round(v.x), 'b') + K.f(v.s, K.t(268, 60, Math.round(v.y), 'b')) + K.t(170, 130, v.t, 'ta');
  const c01 = x => Math.max(0, Math.min(1, x));
  // y = x² − 7x + 12: un punto baja por la curva hasta donde la altura es cero.
  const ceros = (v, K) => {
    const X = x => 40 + (x - 1) * 54, Y = y => 134 - y * 14, f = x => x * x - 7 * x + 12, x = v.x;
    let h = K.t(170, 20, 'y = x² − 7x + 12', 'b') + K.f(v.f, K.t(170, 44, '= (x − 3)(x − 4)', 'b tg'));
    h += K.l(24, 134, 316, 134, 'lm') + K.f(v.a, K.l(24, 134, 316, 134, 'lg gr') + K.t(318, 154, 'altura 0', 's tg', 'end'));
    [1, 2, 3, 4, 5].forEach(i => { h += K.t(X(i), 154, i, (i === 3 && v.p > 0.5) || (i === 4 && v.c > 0.5) ? 'b tg' : 's tm'); });
    h += curva(K, f, X, Y, 1.2, 5.8) + K.f(v.p, K.c(X(3), 134, 6, 'fF')) + K.f(v.c, K.c(X(4), 134, 6, 'fF'));
    h += K.l(X(x), 134, X(x), Y(f(x)), 'la gr') + VV.punto(X(x), Y(f(x)), 'fA', 5);
    h += K.f(c01(v.f * (1 - 2 * v.p)), K.t(170, 188, '3 · 4 = 12   y   3 + 4 = 7', 'ta'));
    const cero = q => (Math.abs(q) < 0.005 ? 'fg' : 'fc');
    h += K.f(c01(2 * v.p - 1), VV.chip(62, 182, `x − 3 = ${K.sig(x - 3)}`, cero(x - 3)) + VV.chip(174, 182, `x − 4 = ${K.sig(x - 4)}`, cero(x - 4)) + VV.chip(284, 182, `y = ${K.sig(f(x))}`, cero(f(x))));
    return h + K.f(v.s, K.t(170, 216, 'x − 3 = 0 cuando x = 3, no −3', 's tf'));
  };
  // El signo de x²: la parábola se voltea; después, el ingreso p(40 − p) con sus ceros y su máximo.
  const abre = (v, K) => {
    const a = v.a, antes = c01(1 - 2 * v.i), luego = c01(2 * v.i - 1);
    let h = '';
    h += K.f(antes, K.t(170, 22, `y = ${K.sig(Math.round(a * 10) / 10)}x²`, 'b') + K.l(34, 118, 306, 118, 'lm') +
      curva(K, x => a * x * x, x => 170 + x * 40, y => 118 - y * 9, -2, 2, a < 0 ? 'lg gr' : 'la gr') + K.c(170, 118, 6, 'fF') +
      VV.flecha(58, 118, 58, 118 - a * 30, a < 0 ? 'lg gr' : 'la gr', { fluye: true }) +
      K.f(Math.abs(a) / 1.5, VV.chip(170, a > 0 ? 144 : 92, a > 0 ? 'mínimo' : 'máximo', a > 0 ? 'fa' : 'fg')));
    const X = p => 40 + p * 6.5, Y = y => 180 - y * 0.31, I = p => p * (40 - p);
    let g = K.t(170, 22, 'p(40 − p) = 40p − p²', 'b') + K.l(28, 180, 316, 180, 'lm') + K.t(318, 198, 'p', 's tm', 'end');
    if (v.q > 0.02) g += curva(K, I, X, Y, 0, 40 * v.q, 'lg gr');
    g += K.t(X(0), 198, '0', 's tm') + K.f(v.c, K.c(X(0), 180, 6, 'fF') + K.c(X(40), 180, 6, 'fF') + K.t(X(40), 198, '40', 's') +
      K.l(X(20), Y(400), X(20), 180, 'la d') + K.t(X(20), 198, '20', 's ta') + K.t(170, 216, 'mitad de 0 y 40', 's tm'));
    g += K.f(v.m, K.l(X(v.p), 180, X(v.p), Y(I(v.p)), 'la gr') + VV.punto(X(v.p), Y(I(v.p)), 'fA', 5) + K.f(c01((v.p - 17) / 3), K.t(170, 41, 'máximo: 400', 's tg')));
    return h + K.f(luego, g);
  };
  // Escalera de potencias: el logaritmo cuenta los saltos.
  const escalones = (v, K) => {
    const B = { dos: ['1', '2', '4', '8', '16', '32'], diez: ['1', '10', '…', '1 000', '10 000'], gran: ['1', '10', '…', '…', '…', '10⁵', '10⁶'] }[v.b];
    const gap = B.length > 6 ? 46 : 56, X = i => 170 + (i - (B.length - 1) / 2) * gap, por = v.b === 'dos' ? '×2' : '×10', fin = Math.round(v.n + v.m);
    let h = K.t(170, 24, v.r, 'tm');
    B.forEach((s, i) => { h += K.r(X(i) - 21, 92, 42, 36, i === fin ? 'fg' : i < fin ? 'fa' : 'fc', 8) + K.t(X(i), 115, s, 's'); });
    for (let k = 0; k < B.length - 1; k++) {
      const f = c01(v.n + v.m - k), oro = k >= Math.round(v.n);
      h += K.f(f, `<path class="xl ${oro ? 'lg' : 'la'} gr" d="M${K.n(X(k))} 84 Q${K.n(X(k) + gap / 2)} 52 ${K.n(X(k + 1))} 84"/>` + K.t(X(k) + gap / 2, 56, por, oro ? 's tg' : 's ta'));
    }
    return h + K.f(c01(fin), K.t(170, 154, fin === 1 ? '1 salto' : `${fin} saltos`, 's tm')) + K.t(170, 188, v.t, 'b ta');
  };
  // Un punto que gira: su altura es el seno.
  const giro = (v, K) => {
    const cx = 96, cy = 112, R = 72, q = K.at(cx, cy, R, v.g), s = Math.sin(v.g * Math.PI / 180), y = cy - R * s;
    let h = K.arc(cx, cy, R, 0, 360, 'lm') + K.l(14, cy, 182, cy, 'lm') + K.l(cx, cy, q[0], q[1], 'la gr') + K.arc(cx, cy, 18, 0, v.g % 360, 'la');
    h += K.f(v.h, K.l(q[0], cy, q[0], q[1], 'lg gr') + K.l(q[0], q[1], 232, y, 'lg d')) + VV.punto(q[0], q[1], 'fA', 6) + K.t(cx, 210, `${Math.round(v.g)}°`, 'b ta');
    h += K.l(240, cy - R, 240, cy + R, 'lm') + K.t(256, cy - R + 4, '1', 's tm', 'start') + K.t(256, cy + 4, '0', 's tm', 'start') + K.t(256, cy + R + 4, '−1', 's tm', 'start');
    h += K.f(v.h, K.r(233, Math.min(cy, y), 14, Math.abs(cy - y), 'fg', 3) + K.t(292, 102, 'seno', 's tm') + K.t(292, 128, K.sig(Math.round(s * 100) / 100 || 0), 'b tg'));
    return h + K.f(v.r, K.l(190, cy - R, 250, cy - R, 'lf d') + K.l(190, cy + R, 250, cy + R, 'lf d') + K.t(292, 30, 'tope: 1', 's tf') + K.t(292, 206, 'fondo: −1', 's tf'));
  };
  // Máquina con límites: lo que puede entrar y lo que puede salir, sobre la recta.
  const entra = (v, K) => {
    const X = x => 40 + (x + 3) * 26;
    let h = K.t(170, 20, v.h, 'ta') + K.r(112, 38, 116, 56, 'fa', 10) + K.t(170, 72, v.r, 'b') + VV.chip(46, 66, v.e, v.m > 0.5 ? 'ff' : 'fc') +
      VV.flecha(88, 66, 108, 66, 'lm', { fluye: true });
    h += K.f(v.m, K.l(90, 40, 104, 54, 'lf gr') + K.l(104, 40, 90, 54, 'lf gr'));
    if (v.s) h += VV.flecha(232, 66, 262, 66, 'la', { fluye: true }) + VV.chip(290, 66, v.s, 'fg');
    h += K.l(26, 142, 332, 142, 'lm');
    for (let i = -3; i <= 8; i++) h += K.l(X(i), 138, X(i), 146, 'lm') + K.t(X(i), 166, K.sig(i), 's tm');
    h += K.f(v.l, K.l(X(v.lo), 142, 332, 142, 'la gr'));
    h += K.f(v.o, K.c(X(7), 142, 7, 'fop') + `<circle class="xl lf gr" cx="${X(7)}" cy="142" r="7"/>`) + K.f(v.c, K.c(X(v.lo), 142, 7, 'fA'));
    for (let i = 0; i <= 8; i++) h += K.f(c01(v.d * 9 - i), K.c(X(i), 142, 6, 'fA'));
    h += K.f(v.z, [0.5, -2].map(x => K.l(X(x) - 6, 120, X(x) + 6, 132, 'lf gr') + K.l(X(x) + 6, 120, X(x) - 6, 132, 'lf gr')).join(''));
    return h + K.t(170, 198, v.t, 'tg');
  };
  // y = 2x − 10 y sus dos cortes.
  const cortes = (v, K) => {
    const X = x => 70 + x * 30, Y = y => 70 - y * 10, p = v.p;
    let h = K.l(30, 70, 316, 70, 'lm') + K.l(70, 10, 70, 194, 'lm') + K.t(320, 62, 'x', 's tm') + K.t(58, 18, 'y', 's tm') + K.t(240, 150, 'y = 2x − 10', 'b ta');
    h += K.f(v.a, K.l(70, 10, 70, 194, 'lg gr') + K.c(X(0), Y(-10), 6, 'fg') + K.t(82, 178, '(0, −10)', 's tg', 'start'));
    h += K.f(v.b, K.l(30, 70, 316, 70, 'lf gr'));
    if (v.l > 0.02) h += K.l(X(0), Y(-10), X(8 * v.l), Y(16 * v.l - 10), 'la gr');
    h += K.f(v.b, VV.punto(X(p), Y(2 * p - 10), 'fF', 5)) + K.f(c01(p - 4), K.t(212, 58, '(5, 0)', 's tf', 'end'));
    return h + K.t(170, 216, v.t, 'ta');
  };

  // Trayectorias sobre la figura (spec 2026-12-03-ma-interactiva): un campo con suelo. Se arrastra el punto más alto del salto,
  // los pies de la curva y los instantes de una pelota.
  const arcoT = (K, f, X, Y, a, b, cls) => (b - a < 0.01 ? '' : K.pl(Array.from({ length: 41 }, (_, i) => { const x = a + (b - a) * i / 40; return [X(x), Y(f(x))]; }), cls));
  const suelo = (K, X, y, a, b, paso = 1) => { let s = K.l(16, y, 324, y, 'gr'); for (let x = a; x <= b; x += paso) s += K.l(X(x), y, X(x), y + 6, 'lm') + K.t(X(x), y + 20, String(x).replace('-', '−'), 's tm'); return s; };
  const salto = (v, K) => {
    const X = x => 30 + x * 30, Y = y => 150 - y * 24, f = x => 4 * (1 - ((x - v.x) / (v.x - 1)) ** 2), cae = 2 * v.x - 1;
    return suelo(K, X, 150, 0, 9) + K.l(X(7), 150, X(7), 124, 'lm') + K.p([[X(7), 124], [X(7) + 13, 129], [X(7), 134]], cae === 7 ? 'fo' : 'fG') + K.c(X(1), 150, 5, 'fA')
      + arcoT(K, f, X, Y, 1, v.x, 'la gr') + arcoT(K, f, X, Y, v.x, Math.min(cae, 9.6), 'la d') + K.l(X(v.x), 150, X(v.x), Y(4), 'lg d');
  };
  const pies = (v, K) => {
    const X = x => 185 + x * 22, Y = y => 56 - y * 3.4, f = x => (x - v.a) * (x - v.b);
    return suelo(K, X, 56, -7, 5) + arcoT(K, f, X, Y, v.a, v.b, 'la gr') + arcoT(K, f, X, Y, v.a - 0.8, v.a, 'la d') + arcoT(K, f, X, Y, v.b, v.b + 0.8, 'la d') + K.t(170, 22, 'y = (x − 2)(x + 5)', 'ta');
  };
  const tiempos = (v, K) => {
    const X = t => 40 + t * 34, Y = h => 156 - Math.max(0, h) * 2.4, h = t => -5 * t * t + 30 * t;
    const bola = (t, cls, et) => K.l(X(t), 156, X(t), Y(h(t)), `${cls === 'fG' ? 'lg' : 'la'} d`) + K.c(X(t), Y(h(t)), 8, cls) + K.t(X(t), Y(h(t)) - 14, et, `s ${cls === 'fG' ? 'tg' : 'ta'}`);
    return suelo(K, X, 156, 0, 8) + K.t(312, 192, 'segundos', 's tm', 'end') + bola(v.m, 'fG', 'más alto') + bola(v.c, 'fA', 'cae');
  };

  xpLec('icf-ma-curvas-1', [
    ['Simetría',
      xpMira('dibujo', 'Empecemos por la idea: la parábola es **simétrica** y su vértice está en el medio.', { dib: para, v: { c: 0, e: 0, v: 0 }, alto: 168 }, [
        ['Un chorro sube y baja dibujando esta curva.', {}],
        ['Sale en dos y cae en diez.', { c: 1 }],
        ['El eje está a mitad de camino.', { e: 1 }, '$\\tfrac{2 + 10}{2} = 6$'],
        ['Ahí está el punto más alto.', { v: 1 }],
        ['En el eje está dónde; en la altura, cuánto.', {}],
      ], 'El eje está entre dos puntos de igual altura.'),
      xpHaz('dibujo', 'Un salto empieza en **1 m** y debe caer en la bandera, en **7 m**. Arrastra el **punto más alto** de lado: la bajada es el espejo de la subida.', { dib: salto, v: { x: 2 }, metas: { x: 4 }, alto: 180,
        manijas: [{ k: 'x', min: 2, max: 8, paso: 1, cara: 'h', en: v => [30 + v.x * 30, 54], de: x => (x - 30) / 30 }],
        lee: v => `sube en $${v.x - 1}$ m, baja en otros $${v.x - 1}$: cae en $${2 * v.x - 1}$`, dice: () => 'Busca la mitad entre 1 y 7.' }, '$\\tfrac{1 + 7}{2} = 4$: el eje está en la mitad, a 3 de la salida y a 3 de la caída.')],
    ['Los ceros',
      xpMira('dibujo', 'Segunda idea: los **ceros** salen de escribirla como **producto**.', { dib: ceros, v: { x: 1.3, a: 0, f: 0, p: 0, c: 0, s: 0 }, alto: 228 }, [
        ['Se busca dónde la altura es cero.', { a: 1, x: 2 }],
        ['Multiplicados dan doce; sumados, siete.', { f: 1, x: 2.5 }],
        ['Un producto es cero si un factor es cero.', { p: 1, x: 3 }],
        ['Por eso hay dos cortes.', { c: 1, x: 4 }],
        ['Cuidado con el signo: x − 3 es cero cuando x vale 3.', { s: 1, x: 3 }],
      ], 'Producto igual a 0: alguno de los dos es 0.'),
      xpHaz('dibujo', 'La curva es $y = (x - 2)(x + 5)$. Arrastra sus dos pies a los **ceros**: los lugares donde vale 0.', { dib: pies, v: { a: -1, b: 1 }, metas: { a: -5, b: 2 }, alto: 190,
        manijas: [{ k: 'a', min: -7, max: 5, paso: 1, cara: 'h', en: v => [185 + v.a * 22, 56], de: x => (x - 185) / 22, limita: v => v.a < v.b }, { k: 'b', min: -7, max: 5, paso: 1, cara: 'h', en: v => [185 + v.b * 22, 56], de: x => (x - 185) / 22, limita: v => v.a < v.b }],
        lee: v => `en $${v.a}$ vale $${(v.a - 2) * (v.a + 5)}$ · en $${v.b}$ vale $${(v.b - 2) * (v.b + 5)}$`, dice: () => 'Mira qué x hace 0 cada paréntesis.' }, '$x + 5 = 0$ da $-5$; $x - 2 = 0$ da 2.')],
    ['Máximo o mínimo',
      xpMira('dibujo', 'Tercera idea: el **signo** de x² dice hacia dónde **abre**.', { dib: abre, v: { a: 0.2, i: 0, q: 0, c: 0, m: 0, p: 0 }, alto: 224 }, [
        ['Positivo: abre hacia arriba, hay mínimo.', { a: 2 }],
        ['Negativo: abre hacia abajo, hay máximo.', { a: -2 }],
        ['Aquí, al multiplicar, queda menos p al cuadrado.', { i: 1, q: 1 }],
        ['Sus ceros son cero y cuarenta.', { c: 1 }, '$\\tfrac{0 + 40}{2} = 20$'],
        ['El máximo se halla reemplazando.', { m: 1, p: 20 }, '$20 \\cdot 20 = 400$'],
      ], 'Ceros, mitad y reemplazo.'),
      xpHaz('hoja', 'Subraya la que tiene **máximo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['y = x² − 9'], ['y = 9 − x²'], ['y = (x + 9)²']], pista: 'Busca el x² negativo.' }, 'Con $-x^2$ abre hacia abajo.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'La altura de una pelota es $h = -5t^2 + 30t$. Arrastra un punto al instante en que está **más alto** y el otro al instante en que **cae** al suelo.', { dib: tiempos, v: { m: 1, c: 4 }, metas: { m: 3, c: 6 }, alto: 200,
        manijas: [{ k: 'm', min: 0, max: 6, paso: 1, cara: 'h', en: v => [40 + v.m * 34, 156 - Math.max(0, -5 * v.m * v.m + 30 * v.m) * 2.4], de: x => (x - 40) / 34 }, { k: 'c', min: 1, max: 6, paso: 1, cara: 'h', en: v => [40 + v.c * 34, 156 - Math.max(0, -5 * v.c * v.c + 30 * v.c) * 2.4], de: x => (x - 40) / 34 }],
        lee: v => `$h(${v.m}) = ${-5 * v.m * v.m + 30 * v.m}$ · $h(${v.c}) = ${-5 * v.c * v.c + 30 * v.c}$`, dice: () => 'Vale 0 al salir y al caer; lo más alto está en medio.' }, '$-5t(t - 6) = 0$: cae en 6 y el eje es 3, donde llega a 45 m.')],
  ], 'Simetría, ceros y signo.');

  xpLec('icf-ma-curvas-2', [
    ['Por lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: en una exponencial cada paso **multiplica** por lo mismo.', { dib: expo, v: { n: 0, k: 2, t: 'por 2' }, alto: 176 }, [
        ['Se empieza con cuatro.', {}],
        ['Cada paso duplica lo que hay.', { n: 2 }],
        ['Al principio parece poco.', { n: 3 }],
        ['Después se dispara hacia arriba.', { n: 5 }, '$4 \\cdot 2^5 = 128$'],
        ['Eso no lo hace una recta.', {}],
      ], 'Inicio por base a la x.'),
      xpHaz('fichas', 'y = 5 · 3ˣ. Pon el valor en x = 0 y en x = 2.', { slots: fila('x = 0', 'x = 2'), fichas: ['5', '45', '0', '30', '15'], meta: ['5', '45'], alto: 96, pista: 'Todo número no cero a la cero es 1.' }, '$5 \\cdot 1 = 5$ y $5 \\cdot 9 = 45$.')],
    ['También baja',
      xpMira('dibujo', 'Segunda idea: con base entre **0 y 1** baja, sin llegar a **0**.', { dib: expo, v: { n: 0, k: 0.5, t: 'por 0.5' }, alto: 176 }, [
        ['Hay ciento veintiocho gramos.', {}],
        ['Cada hora queda la mitad.', { n: 1 }],
        ['Y la mitad de la mitad.', { n: 2 }, '$128 \\cdot 0.5^2 = 32$'],
        ['Cada vez baja menos.', { n: 4 }],
        ['Se acerca a cero y no llega.', { n: 5 }],
      ], 'Perder 20 % es quedar con 0.8.'),
      xpHaz('fichas', 'Cada año se pierde el 25 %. Pon por cuánto se multiplica y lo que queda de 80 en un año.', { slots: fila('por', 'queda'), fichas: ['0.75', '60', '0.25', '20', '55'], meta: ['0.75', '60'], alto: 96, pista: 'Piensa en la parte que queda.' }, '$80 \\cdot 0.75 = 60$.')],
    ['El logaritmo',
      xpMira('dibujo', 'Tercera idea: el **logaritmo** pregunta por el **exponente**.', { dib: escalones, v: { n: 0, m: 0, b: 'dos', r: 'base 2: cada salto multiplica', t: '' }, alto: 204 }, [
        ['A qué exponente se eleva dos para dar ocho.', { n: 3, t: 'log₂ 8 = 3' }],
        ['En base diez cuenta los ceros.', { n: 4, b: 'diez', r: 'base 10: cada salto multiplica', t: 'log₁₀ 10 000 = 4' }],
        ['Al multiplicar, los exponentes se suman.', { n: 3, m: 2, b: 'dos', r: 'base 2: cada salto multiplica', t: '3 + 2 = 5' }],
        ['Es la misma cuenta, vista de otro modo.', { t: '8 · 4 = 32 = 2⁵' }],
        ['Por eso sirve para números enormes.', { n: 6, m: 0, b: 'gran', r: 'base 10: cada salto multiplica', t: 'log₁₀ 1 000 000 = 6' }],
      ], 'El logaritmo es el exponente que falta.'),
      xpHaz('fichas', 'Pon log₂ 64 y log₁₀ 100.', { slots: fila('log₂ 64', 'log₁₀ 100'), fichas: ['6', '2', '32', '10', '8'], meta: ['6', '2'], alto: 96, pista: 'Pregunta por el exponente.' }, '$2^6 = 64$ y $10^2 = 100$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un video tiene 100 vistas y se triplica cada día. Subraya el día en que pasa de 2 500.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Día 2'], ['Día 3'], ['Día 8']], pista: 'Multiplica por 3 día tras día.' }, '300, 900, 2 700.')],
  ], 'Multiplicar, bajar sin llegar y buscar el exponente.');

  xpLec('icf-ma-curvas-3', [
    ['Se repite',
      xpMira('dibujo', 'Empecemos por la idea: el **periodo** es lo que tarda en **repetirse**.', { dib: onda, v: { m: 0, a: 0, q: 0, t: '' }, alto: 170 }, [
        ['Este nivel sube y baja.', {}],
        ['De una cresta a la siguiente hay un periodo.', { q: 1 }],
        ['Pasado ese tiempo hace lo mismo.', { t: 'se repite cada 6' }],
        ['De cresta a valle hay medio periodo.', {}],
        ['Con el periodo se sabe lo que pasará.', {}],
      ], 'De cresta a cresta: un periodo.'),
      xpHaz('fichas', 'Un péndulo hace 10 idas y vueltas en 40 s. Pon el periodo y el tiempo de cresta a valle.', { slots: fila('periodo', 'medio'), fichas: ['4', '2', '10', '40', '8'], meta: ['4', '2'], alto: 96, pista: 'Divide el tiempo entre las repeticiones.' }, '$40 \\div 10 = 4$ y la mitad, 2.')],
    ['Centro y amplitud',
      xpMira('dibujo', 'Segunda idea: la **amplitud** se mide desde la **línea media**.', { dib: onda, v: { m: 0, a: 0, q: 0, t: 'de 2 a 10' }, alto: 170 }, [
        ['Va de dos a diez.', {}],
        ['La línea media está en seis.', { m: 1 }, '$\\tfrac{2 + 10}{2} = 6$'],
        ['De ahí al máximo hay cuatro.', { a: 1 }, '$10 - 6 = 4$'],
        ['De mínimo a máximo hay dos amplitudes.', {}],
        ['Se escribe seis más cuatro por el seno.', { t: 'y = 6 + 4 sen(…)' }],
      ], 'Centro más y menos amplitud.'),
      xpHaz('fichas', 'Una onda va de 5 a 25. Pon la línea media y la amplitud.', { slots: fila('media', 'amplitud'), fichas: ['15', '10', '20', '30', '5'], meta: ['15', '10'], alto: 96, pista: 'Busca el centro primero.' }, '$\\tfrac{5 + 25}{2} = 15$ y $25 - 15 = 10$.')],
    ['El seno',
      xpMira('dibujo', 'Tercera idea: el **seno** es la **altura** de un punto que gira: de **−1 a 1**.', { dib: giro, v: { g: 0, h: 0, r: 0 }, alto: 220 }, [
        ['Empieza a la derecha, sin altura.', { h: 1 }],
        ['A los treinta grados sube la mitad.', { g: 30 }],
        ['En lo más alto vale uno.', { g: 90 }],
        ['Abajo vale menos uno.', { g: 270 }],
        ['Nunca pasa de ahí.', { g: 450, r: 1 }],
      ], 'El seno va de −1 a 1.'),
      xpHaz('hoja', 'Subraya el valor que el seno **no** puede tener.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['0.3'], ['−1'], ['1.2']], pista: 'Va de −1 a 1.' }, '1.2 se sale.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un resorte: y = 8 + 3 sen(…). Pon el máximo y el mínimo.', { slots: fila('máximo', 'mínimo'), fichas: ['11', '5', '8', '3', '24'], meta: ['11', '5'], alto: 96, pista: 'El seno llega a 1 y a −1.' }, '$8 + 3$ y $8 - 3$.')],
  ], 'Periodo, centro con amplitud y seno.');

  xpLec('icf-ma-curvas-4', [
    ['Una sola salida',
      xpMira('dibujo', 'Empecemos por la idea: en una **función** cada entrada tiene **una sola** salida.', { dib: maq, v: { r: '2x + 1', x: 3, y: 7, s: 0, t: '' }, alto: 146 }, [
        ['A la máquina entra un tres.', {}],
        ['Sale un siete, siempre.', { s: 1 }, '$2 \\cdot 3 + 1 = 7$'],
        ['Dos entradas pueden dar la misma salida.', { r: 'x²', x: -3, y: 9, t: '3 y −3 dan 9' }],
        ['Pero una entrada no puede dar dos.', { t: 'una entrada, una salida' }],
        ['Si da dos, no es función.', {}],
      ], 'Una entrada, una salida.'),
      xpHaz('hoja', 'Subraya la que **no** es función.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['(1, 5), (2, 5)'], ['(3, 1), (3, 2)'], ['(0, 0), (4, 8)']], pista: 'Busca una entrada repetida.' }, 'El 3 tiene dos salidas.')],
    ['Dominio y rango',
      xpMira('dibujo', 'Segunda idea: **dominio**, lo que puede entrar; **rango**, lo que puede salir.', { dib: entra, v: { h: 'dominio: lo que puede entrar', r: '1 ÷ (x − 7)', e: 'x = 5', s: '', m: 0, lo: -3, l: 0, o: 0, c: 0, d: 0, z: 0, t: '' }, alto: 208 }, [
        ['No se puede dividir entre cero.', { e: 'x = 7', m: 1, l: 1, o: 1, t: 'x = 7 no entra' }],
        ['Ni sacar raíz cuadrada de un negativo.', { r: '√(x − 1)', e: 'x = 0', lo: 1, o: 0, c: 1, t: 'entran desde 1' }],
        ['Un cuadrado nunca es negativo.', { h: 'rango: lo que puede salir', r: 'x²', e: 'x = −1', s: '1', m: 0, lo: 0, t: 'salen desde 0' }],
        ['El contexto también pone límites.', { h: 'el contexto pone límites', r: 'boletas', e: '0, 1, 2…', s: '', l: 0, c: 0, d: 1, t: 'solo 0, 1, 2, 3…' }],
        ['No hay media boleta ni menos dos.', { z: 1, t: 'ni media boleta ni −2' }],
      ], 'Entra: dominio. Sale: rango.'),
      xpHaz('hoja', 'Subraya el valor que **no** puede entrar en 8 ÷ (x + 2).', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['−2'], ['0'], ['2']], pista: 'Busca cuál hace 0 el denominador.' }, '$-2 + 2 = 0$.')],
    ['Cortes',
      xpMira('dibujo', 'Tercera idea: sobre un eje, la **otra** coordenada es **0**.', { dib: cortes, v: { l: 0, a: 0, b: 0, p: 0, t: '' }, alto: 226 }, [
        ['Tomemos y igual a dos x menos diez.', { l: 1 }],
        ['En el eje y, la x es cero.', { a: 1, t: 'eje y: x = 0' }, '$2 \\cdot 0 - 10 = -10$'],
        ['En el eje x, la y es cero.', { b: 1, p: 2.5, t: 'eje x: y = 0' }, '$0 = 2x - 10$'],
        ['Se despeja: x es cinco.', { p: 5 }],
        ['Son dos cuentas distintas, una por eje.', { t: 'x = 0 da un corte; y = 0, el otro' }],
      ], 'Eje y: x = 0. Eje x: y = 0.'),
      xpHaz('fichas', 'y = 3x + 12. Pon el corte con el eje y y con el eje x.', { slots: fila('eje y', 'eje x'), fichas: ['12', '−4', '4', '3', '−12'], meta: ['12', '−4'], alto: 96, pista: 'Cambia por 0 la x y después la y.' }, 'Con $x = 0$, 12; con $y = 0$, $-4$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un taxi cobra 5 + 2k (miles) por k kilómetros, hasta 30 km. Subraya el **rango**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['De 0 a 30'], ['De 0 a 65'], ['De 5 a 65']], pista: 'Halla el menor y el mayor cobro.' }, 'Con 0 km, 5; con 30, 65.')],
  ], 'Una salida, lo que entra y sale, y los cortes.');
}
;
//#archivo js/explora-icf-ma-10-pasos.js
// Preicfes · Matemáticas, mundo 10 «Funciones que Curvan», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde el plano, las
// potencias y lo que se repite hasta las gráficas, tablas y expresiones que el examen pide reconocer.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const curva = (K, f, X, Y, a, b, cls = 'la gr') => K.pl(Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return [X(x), Y(f(x))]; }), cls);
  // Puntos de y = x²: aparecen n de la lista; c une la curva.
  const PX = [0, 1, 2, 3, -1, -2, -3];
  const cuadrado = (v, K) => {
    const X = x => 170 + x * 40, Y = y => 170 - y * 16;
    let h = K.l(40, Y(0), 300, Y(0), 'lm') + K.l(170, 16, 170, Y(0), 'lm');
    for (let i = -3; i <= 3; i++) if (i) h += K.t(X(i), Y(0) + 16, String(i).replace('-', '−'), 's tm');
    h += K.f(v.c, curva(K, x => x * x, X, Y, -3, 3));
    PX.slice(0, Math.round(v.n)).forEach(x => { h += K.c(X(x), Y(x * x), 5, 'fF') + K.t(X(x) + (x < 0 ? -9 : 9), Y(x * x) - 6, x * x, 's', x < 0 ? 'end' : 'start'); });
    return h;
  };
  // Balón h = −t² + 8t: c los ceros, e el eje, v el vértice.
  const balon = (v, K) => {
    const X = t => 40 + t * 30, Y = h => 160 - h * 8;
    return K.l(30, 160, 300, 160, 'lm') + curva(K, t => -t * t + 8 * t, X, Y, 0, 8) +
      K.f(v.c, K.c(X(0), 160, 5, 'fF') + K.c(X(8), 160, 5, 'fF') + K.t(X(0), 178, '0 s', 's') + K.t(X(8), 178, '8 s', 's')) +
      K.f(v.e, K.l(X(4), 26, X(4), 160, 'lg d') + K.t(X(4), 178, '4 s', 's tg')) +
      K.f(v.v, K.c(X(4), Y(16), 6, 'fg') + K.t(X(4) + 12, Y(16) + 4, '16 m', 'b', 'start'));
  };
  // Cuatro gráficas pequeñas (altura contra tiempo, en 0..1); n: rótulo de cada una.
  const GR = [t => 3.6 * t * (1 - t), t => 0.3 + 2.1 * t - 2.4 * t * t, t => 0.3 - t + 1.2 * t * t, t => 0.3 - 0.3 * t];
  const graficas = (v, K) => GR.map((f, i) => {
    const ox = 14 + (i % 2) * 166, oy = 10 + Math.floor(i / 2) * 92, X = t => ox + 20 + t * 126, Y = h => oy + 72 - h * 60;
    return K.r(ox, oy, 156, 84, (v.n || [])[i] === 'sirve' ? 'fg' : 'fn', 6) + K.l(ox + 20, oy + 72, ox + 150, oy + 72, 'lm') + K.l(ox + 20, oy + 8, ox + 20, oy + 72, 'lm') +
      curva(K, f, X, Y, 0, 1) + K.t(ox + 14, oy + 24, 'ABCD'[i], 'b') + K.t(ox + 148, oy + 20, (v.n || [])[i] || '', 's tm', 'end');
  }).join('') + K.t(170, 206, v.t || '', 'ta');
  // Rueda de radio 10 m (70 px): cabina en el ángulo g; h dibuja su altura sobre el centro.
  const rueda = (v, K) => {
    const q = K.at(110, 100, 70, v.g);
    return K.arc(110, 100, 70, 0, 360, 'lm') + K.l(30, 100, 290, 100, 'lr') + K.l(110, 100, q[0], q[1], 'la gr') + K.c(q[0], q[1], 8, 'fa') +
      K.f(v.h, K.l(q[0], q[1], q[0], 100, 'lg d')) + K.l(250, 100, 250, q[1], 'lo gr') + K.c(250, q[1], 5, 'fF') + K.t(262, q[1] + 4, v.r || '', 's', 'start') +
      K.t(110, 190, v.t || '', 'ta');
  };
  // Marea y = 3 + 2 sen(2πt/12), de 0 a 12 h: m línea media, a amplitud, h medio periodo, q periodo.
  const marea = (v, K) => {
    const X = t => 30 + t * 22, Y = y => 150 - y * 22;
    return K.l(30, 150, 300, 150, 'lm') + [0, 3, 6, 9, 12].map(t => K.t(X(t), 166, `${t} h`, 's tm')).join('') + curva(K, t => 3 + 2 * Math.sin(t * Math.PI / 6), X, Y, 0, 12) +
      K.f(v.m, K.l(30, Y(3), 300, Y(3), 'lg d') + K.t(306, Y(3) + 4, '3', 's tg', 'start')) +
      K.f(v.a, K.l(X(3), Y(3), X(3), Y(5), 'lo gr') + K.t(X(3) + 8, Y(4) + 4, '2', 's', 'start')) +
      K.f(v.h, K.l(X(3), 22, X(9), 22, 'lg') + K.t(X(6), 16, 'medio periodo: 6 h', 's tg')) +
      K.f(v.q, K.l(X(0), 34, X(12), 34, 'la') + K.t(X(6), 46, 'periodo: 12 h', 's ta'));
  };
  // Máquina: entra x, sale y con la regla r.
  const maq = (v, K) => K.r(120, 40, 100, 60, 'fa', 8) + K.t(170, 76, v.r || '', 'b') + K.ar(40, 70, 112, 70, 'gr') + K.ar(228, 70, 300, 70, 'gr') +
    K.t(70, 60, String(Math.round(v.x)), 'b') + K.f(v.s, K.t(268, 60, String(Math.round(v.y)), 'b')) + K.t(170, 132, v.t || '', 'ta');
  // Tanque V = 500 − 25t: e el inicio, c el final, d el dominio y el rango.
  const tanque = (v, K) => {
    const X = t => 50 + t * 12, Y = q => 160 - q * 0.26;
    return K.l(50, 160, 300, 160, 'lm') + K.l(50, 20, 50, 160, 'lm') + K.l(X(0), Y(500), X(20), Y(0), 'la gr') +
      K.f(v.e, K.c(X(0), Y(500), 6, 'fF') + K.t(34, Y(500) + 4, '500 L', 's tm', 'end')) +
      K.f(v.c, K.c(X(20), Y(0), 6, 'fF') + K.t(X(20), 178, '20 min', 's tm')) +
      K.f(v.d, K.l(X(0), 188, X(20), 188, 'lo gr') + K.t(X(10), 204, 'dominio: 0 a 20 min', 's') + K.l(42, Y(0), 42, Y(500), 'lg gr') + K.t(150, 40, 'rango: 0 a 500 L', 's tg'));
  };
  // Una bacteria que se parte en dos cada hora: cada hija sale del lugar de su madre.
  const bacterias = (v, K) => {
    const X = (L, i) => 76 + (i + 0.5) * 232 / 2 ** L, Y = L => 28 + L * 48;
    let h = '';
    for (let L = 0; L <= 3; L++) {
      const f = L ? Math.max(0, Math.min(1, v.h - L + 1)) : 1;
      if (f <= 0.01) continue;
      let g = K.t(14, Y(L) + 4, `hora ${L}`, 's tm', 'start') + K.t(326, Y(L) + 5, 2 ** L, 'b ta', 'end');
      for (let i = 0; i < 2 ** L; i++) {
        const mx = L ? X(L - 1, Math.floor(i / 2)) : X(0, 0), my = L ? Y(L - 1) : Y(0), x = K.lerp(mx, X(L, i), f), y = K.lerp(my, Y(L), f);
        if (L) g += K.l(mx, my + 12, x, y - 12, 'lm');
        g += `<g class="xv-flota" style="--xd:${K.n(-((i * 7 + L) % 9) / 3)}s">${K.c(x, y, 11, L % 2 ? 'fg' : 'fa')}${K.c(x - 3, y - 2, 2.5, 'fk')}</g>`;
      }
      h += K.f(f, g);
    }
    return h + K.f(v.f, K.t(176, 218, 'y = 2', 'b ta', 'end') + K.t(179, 208, 't', 'tg', 'start'));
  };
  // Dos tablas en barras: sumar lo mismo frente a multiplicar por lo mismo; z aleja la vista hasta el paso 10.
  const crecen = (v, K) => {
    const esc = K.lerp(3.4, 0.066, v.z), base = 150;
    let h = K.t(86, 18, v.a > 0.5 ? 'A: lineal' : 'tabla A', 'ta') + K.t(244, 18, v.b > 0.5 ? 'B: exponencial' : 'tabla B', 'tg');
    [[[3, 6, 9, 12, 30], 12, 'fa', v.a, '+3', 's ta'], [[3, 6, 12, 24, 1536], 182, 'fg', v.b, '×2', 's tg']].forEach(([d, x0, tono, ver, op, cls]) => {
      h += K.l(x0 - 4, base, x0 + 142, base, 'lm');
      d.forEach((q, i) => {
        const f = i < 4 ? Math.max(0, Math.min(1, v.n - i)) : v.z, x = x0 + i * 29, alto = Math.min(q * esc * f, 102);
        h += K.f(f, K.r(x, base - alto, 22, alto, tono, Math.min(3, alto / 2)) + K.t(x + 11, base - alto - 6, q > 999 ? '1 536' : q, 's'));
        if (i < 3) h += K.f(ver * Math.max(0, Math.min(1, v.n - i - 1)), K.t(x + 25.5, 170, op, cls));
      });
      h += K.f(v.z, K.t(x0 + 127, 188, 'paso 10', 's tm'));
    });
    return h + K.t(170, 210, v.t, 'ta');
  };
  // Figuras de «Así lo pregunta el examen» (escena hoja): los datos del enunciado; n avanza con los momentos de la muestra.
  // El dron en la terraza de 10 m.
  const figDron = K => {
    let h = K.r(0, 128, 340, 22, 'su sn', 0) + K.l(0, 128, 340, 128, 'lm') + K.r(40, 48, 70, 80, 'fz', 2);
    for (let i = 0; i < 3; i++) h += K.r(52 + i * 18, 62, 10, 12, 'fc', 1) + K.r(52 + i * 18, 92, 10, 12, 'fc', 1);
    h += K.l(64, 30, 86, 30, 'lm') + K.l(60, 27, 68, 27, 'lm') + K.l(82, 27, 90, 27, 'lm') + K.r(66, 32, 18, 9, 'fA', 3) + K.l(70, 41, 68, 47, 'lm') + K.l(80, 41, 82, 47, 'lm');
    return h + K.cota(126, 48, 126, 128, '10 m', 'ta') + K.t(170, 44, 'despega de la terraza', 's tm', 'start') + K.t(250, 118, 'suelo: 0 m', 's tm');
  };
  // Los peces del lago: 400 en cuatro cuartos; n = 1 se va un cuarto; n = 2 los años 1 y 2.
  const figPeces = (K, n) => {
    const B = 140, Y = q => B - q * 0.25, bar = (x, q, cls) => K.r(x, Y(q), 44, B - Y(q), cls, 3);
    let h = K.l(16, B, 324, B, 'lm') + K.t(330, 18, 'cada año se va el 25 % de los que hay', 's tm', 'end');
    for (let i = 0; i < 4; i++) h += K.r(30, Y(100 * (i + 1)), 44, 25, n >= 1 && i === 3 ? 'fn d' : 'fa', 2);
    h += K.t(52, Y(400) - 6, '400', 's ta') + K.t(52, B + 16, 'año 0', 's tm');
    if (n === 1) h += K.t(82, Y(350) + 4, '−25 %: 100', 's tf', 'start') + K.t(82, Y(150) + 4, 'quedan 300: el 75 %', 's ta', 'start');
    if (n >= 2) {
      h += bar(150, 300, 'fa') + K.t(172, Y(300) - 6, '300', 's ta') + K.t(172, B + 16, 'año 1', 's tm');
      h += bar(260, 225, 'fa') + K.t(282, Y(225) - 6, '225', 's ta') + K.t(282, B + 16, 'año 2', 's tm');
      h += K.t(112, Y(300) + 22, '× 0.75', 's to') + K.t(227, Y(225) + 22, '× 0.75', 's to');
    }
    return h;
  };
  // El carro de 60 millones.
  const figCarro = K => K.r(0, 112, 340, 18, 'su sn', 0) + K.l(0, 112, 340, 112, 'lm') + K.p([[66, 74], [84, 52], [126, 52], [144, 74]], 'fa') + K.r(36, 72, 136, 28, 'fa', 8) +
    K.r(90, 57, 16, 14, 'fc', 2) + K.r(110, 57, 16, 14, 'fc', 2) + K.c(70, 102, 11, 'fk') + K.c(140, 102, 11, 'fk') + K.c(70, 102, 4, 'fz') + K.c(140, 102, 4, 'fz') +
    K.r(196, 26, 122, 46, 'fc', 8) + K.t(257, 46, '60 millones', 'b ta') + K.t(257, 64, 'hoy', 's tm') + K.t(257, 96, 'cada año: −15 %', 's tm');
  // El cuarto frío: entre −4 y 6 °C, ciclo de 8 h. n = 1 el centro, 2 la amplitud, 3 el periodo.
  const figFrio = (K, n) => {
    const X = t => 50 + t * 15, Y = T => 90 - T * 11;
    let h = K.l(X(0), 18, X(0), Y(-4) + 4, 'lm') + K.l(X(0), Y(0), X(16), Y(0), 'lm');
    [[6, '6 °C'], [-4, '−4 °C']].forEach(([T, et]) => { h += K.l(X(0), Y(T), X(16), Y(T), 'lg d') + K.t(X(0) - 6, Y(T) + 4, et, 's tg', 'end'); });
    h += K.t(X(0) - 6, Y(0) + 4, '0', 's tm', 'end');
    [0, 8, 16].forEach(t => { h += K.l(X(t), Y(-4) - 3, X(t), Y(-4) + 3, 'lm') + K.t(X(t), Y(-4) + 18, `${t} h`, 's tm'); });
    h += K.l(X(0), Y(-4), X(16), Y(-4), 'lr') + curva(K, t => 1 + 5 * Math.sin(t * Math.PI / 4), X, Y, 0, 16);
    if (n >= 1) h += K.l(X(0), Y(1), X(16), Y(1), 'lo d') + K.t(330, Y(1) - 5, 'centro 1', 's to', 'end');
    if (n >= 2) h += K.cota(X(2), Y(6), X(2), Y(1), '5', 'to');
    if (n >= 3) h += K.l(X(0), 11, X(8), 11, 'lm') + K.l(X(0), 7, X(0), 15, 'lm') + K.l(X(8), 7, X(8), 15, 'lm') + K.t(X(8) + 6, 15, '8 h: un ciclo', 's ta', 'start');
    return h;
  };
  // El brillo de la luz: de 20 a 80, se repite cada 2 s.
  const figLuz = K => {
    const X = t => 60 + t * 60, Y = b => 130 - b * 1.2;
    let h = K.l(X(0), 18, X(0), Y(0), 'lm') + K.l(X(0), Y(0), X(4) + 10, Y(0), 'lm') + K.t(X(0) + 6, 18, 'brillo', 's tm', 'start');
    [[80, '80'], [20, '20']].forEach(([b, et]) => { h += K.l(X(0), Y(b), X(4), Y(b), 'lg d') + K.t(X(0) - 6, Y(b) + 4, et, 's tg', 'end'); });
    for (let t = 0; t <= 4; t++) h += K.l(X(t), Y(0) - 3, X(t), Y(0) + 3, 'lm') + K.t(X(t), Y(0) + 17, t ? `${t} s` : '0', 's tm');
    return h + curva(K, t => 50 + 30 * Math.sin(Math.PI * t), X, Y, 0, 4);
  };
  // f(x) = (x − 1)(x − 5): n = 1 los ceros, 2 el corte con el eje y, 3 la curva y su punto más bajo.
  const figF = (K, n) => {
    const X = x => 110 + x * 34, Y = y => 110 - y * 12;
    let h = K.l(X(-1), Y(0), X(6.4), Y(0), 'lm') + K.l(X(0), Y(-4.6), X(0), Y(6.2), 'lm');
    for (let x = 1; x <= 6; x++) h += K.l(X(x), Y(0) - 3, X(x), Y(0) + 3, 'lm') + (x === 1 || x === 5 ? '' : K.t(X(x), Y(0) + 17, x, 's tm'));
    for (let y = -4; y <= 6; y += 2) if (y) h += K.l(X(0) - 3, Y(y), X(0) + 3, Y(y), 'lm');
    h += K.t(330, 24, 'f(x) = (x − 1)(x − 5)', 'ta', 'end');
    if (n >= 3) h += curva(K, x => (x - 1) * (x - 5), X, Y, -0.15, 6) + K.c(X(3), Y(-4), 5, 'fG') + K.t(X(3) + 10, Y(-4) + 4, 'mínimo −4', 's tg', 'start');
    h += n >= 1 ? K.c(X(1), Y(0), 5, 'fF') + K.c(X(5), Y(0), 5, 'fF') + K.t(X(1) + 7, Y(0) - 8, '1', 's ta', 'start') + K.t(X(5) - 7, Y(0) - 8, '5', 's ta', 'end')
      : K.t(X(1) + 7, Y(0) - 8, '1', 's tm', 'start') + K.t(X(5) - 7, Y(0) - 8, '5', 's tm', 'end');
    if (n >= 2) h += K.c(X(0), Y(5), 5, 'fA') + K.t(X(0) - 8, Y(5) + 4, '5', 's ta', 'end');
    return h;
  };
  // g(x) = 2x − 8 con x entre 0 y 10: solo el dominio, en la recta.
  const figG = K => {
    const X = x => 40 + x * 26;
    let h = K.t(170, 24, 'g(x) = 2x − 8', 'b') + K.t(170, 50, 'entra x de 0 a 10', 's tm') + K.l(26, 76, 318, 76, 'lm') + K.r(X(0), 72, X(10) - X(0), 8, 'fa', 3);
    for (let x = 0; x <= 10; x++) h += K.l(X(x), 72, X(x), 80, 'lm') + (x % 2 ? '' : K.t(X(x), 98, x, 's tm'));
    return h + K.c(X(0), 76, 5, 'fA') + K.c(X(10), 76, 5, 'fA');
  };

  xpAmplia('icf-ma-curvas-1', {
    conecta: 'icf-ma-lineal-1',
    desde: [
      ['Desde cero: el plano y el cuadrado',
        xpMira('dibujo', 'Antes de la parábola: cada punto del plano es una pareja (x, y), y **x²** es x por x.', { dib: cuadrado, v: { n: 0, c: 0 }, alto: 192 }, [
          ['En «Pendiente como razón de cambio» viste que en una recta y sube siempre lo mismo.', {}],
          ['Cada punto es una pareja: cuánto a la derecha y cuánto arriba.', { n: 1 }],
          ['Si y es x por x, con uno da uno y con dos da cuatro.', { n: 3 }, '$1^2 = 1, \\; 2^2 = 4$'],
          ['Los saltos crecen: uno, tres, cinco. No es una recta.', { n: 4 }, '$3^2 = 9$'],
          ['Con negativos da lo mismo: menos dos al cuadrado es cuatro.', { n: 7 }, '$(-2)^2 = 4$'],
          ['Al unir los puntos sale una parábola, simétrica, con su punto más bajo en el centro.', { n: 7, c: 1 }],
        ], 'En y = x² los saltos crecen y la curva es simétrica.'),
        xpHaz('dibujo', 'Para $y = x^2$, sube cada punto a su altura: el de $x = 4$ y el de $x = -5$.', { dib: (v, K) => { const X = x => 170 + x * 28, Y = y => 184 - y * 6; let s = K.l(16, 184, 324, 184, 'gr'); for (let x = -5; x <= 5; x++) s += K.l(X(x), 184, X(x), 190, 'lm') + K.t(X(x), 204, String(x).replace('-', '−'), 's tm'); for (let y = 5; y <= 25; y += 5) s += K.l(X(-5) - 4, Y(y), X(5) + 4, Y(y), 'lr') + K.t(X(5) + 10, Y(y) + 4, y, 's tm', 'start'); if (v.a === 16 && v.b === 25) s += K.pl(Array.from({ length: 41 }, (_, i) => { const x = -5 + i / 4; return [X(x), Y(x * x)]; }), 'lg gr'); return s + K.l(X(4), 184, X(4), Y(v.a), 'la d') + K.l(X(-5), 184, X(-5), Y(v.b), 'la d'); }, v: { a: 0, b: 0 }, metas: { a: 16, b: 25 }, alto: 214,
          manijas: [{ k: 'a', min: 0, max: 25, paso: 1, cara: 'v', en: v => [170 + 4 * 28, 184 - v.a * 6], de: (x, y) => (184 - y) / 6 }, { k: 'b', min: 0, max: 25, paso: 1, cara: 'v', en: v => [170 - 5 * 28, 184 - v.b * 6], de: (x, y) => (184 - y) / 6 }],
          lee: v => `$(4, ${v.a})$ y $(-5, ${v.b})$`, dice: () => 'Multiplica el número por sí mismo; menos por menos da más.' }, '$4 \\cdot 4 = 16$ y $(-5)(-5) = 25$.')],
    ],
    despues: [
      ['Más difícil: tiempo o altura',
        xpMira('dibujo', 'De la misma curva se preguntan **tres** cosas distintas. Un balón: $h = -t^2 + 8t$, en metros y segundos.', { dib: balon, v: { c: 0, e: 0, v: 0 }, alto: 186 }, [
          ['El balón sale del suelo y vuelve a él a los ocho segundos.', { c: 1 }, '$-t(t - 8) = 0$'],
          ['Sube durante la mitad del tiempo: cuatro segundos.', { e: 1 }],
          ['La altura máxima se halla reemplazando ese tiempo.', { v: 1 }, '$-16 + 32 = 16$'],
          ['Trampa: dar el 4 cuando piden la altura, o el 16 cuando piden el tiempo.', {}],
          ['Mira siempre qué pide y en qué unidad: metros o segundos.', {}],
        ], 'Ceros: cuándo sale y cae. Mitad: cuándo está arriba. Reemplazo: qué tan alto.'),
        xpHaz('dibujo', 'Una pelota: $h = -2t^2 + 12t$, en metros y segundos. Arrastra el **punto más alto**: su instante y su altura.', { dib: (v, K) => { const X = t => 40 + t * 40, Y = h => 170 - h * 7, f = t => v.y * (1 - ((t - v.x) / v.x) ** 2), arco = (a, b, cls) => K.pl(Array.from({ length: 31 }, (_, i) => { const t = a + (b - a) * i / 30; return [X(t), Y(f(t))]; }), cls); let s = K.l(16, 170, 324, 170, 'gr'); for (let t = 0; t <= 7; t++) s += K.l(X(t), 170, X(t), 176, 'lm') + K.t(X(t), 190, t, 's tm'); for (let h = 4; h <= 20; h += 4) s += K.l(X(0) - 4, Y(h), X(7), Y(h), 'lr') + K.t(X(0) - 8, Y(h) + 4, h, 's tm', 'end'); return s + arco(0, v.x, 'la gr') + arco(v.x, Math.min(2 * v.x, 7), 'la d') + K.c(X(0), 170, 5, 'fA'); }, v: { x: 1, y: 4 }, metas: { x: 3, y: 18 }, alto: 200,
          manijas: [{ k: ['x', 'y'], min: [1, 2], max: [6, 20], paso: [1, 2], cara: 'xy', en: v => [40 + v.x * 40, 170 - v.y * 7], de: (x, y) => [(x - 40) / 40, (170 - y) / 7] }],
          lee: v => `en $t = ${v.x}$ la fórmula da $${-2 * v.x * v.x + 12 * v.x}$ m`, dice: () => 'Busca los ceros, toma la mitad y reemplaza.' }, 'Ceros 0 y 6; en $t = 3$: $-18 + 36 = 18$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('dibujo', 'Una piedra se lanza hacia arriba desde un puente de 15 m y cae al río. ¿Qué gráfica de altura contra tiempo la representa?', { dib: graficas, v: { n: ['', '', '', ''], t: '' }, alto: 214 }, [
        ['La piedra sale de 15 m: la gráfica debe empezar arriba del suelo.', { t: 'empieza en 15 m' }],
        ['Esta sube y baja, pero empieza en cero: punto de partida malo.', { n: ['partida mala', '', '', ''] }],
        ['Esta abre hacia arriba: la piedra no baja primero.', { n: ['partida mala', '', 'forma mala', ''] }],
        ['Esta es una recta: la piedra no baja siempre igual.', { n: ['partida mala', '', 'forma mala', 'es recta'] }],
        ['Esta empieza en 15, sube, frena y cae: sirve.', { n: ['partida mala', 'sirve', 'forma mala', 'es recta'] }],
      ], 'En una gráfica mira el punto de partida, la forma y el final.'),
      xpHaz('hoja', 'Un dron despega de una terraza de 10 m, sube un rato y luego baja hasta el suelo. Subraya la descripción de su gráfica.', { figura: { alto: 150, alt: 'Una terraza a 10 m del suelo con un dron encima, listo para despegar.', dib: figDron }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Empieza en 0, sube y vuelve a 0.'], ['Empieza en 10, sube y termina en 0.'], ['Empieza en 10 y baja siempre.'], ['Empieza en 10, baja y luego sube.']], pista: 'Revisa dónde empieza, qué hace primero y dónde termina.' }, 'Parte de 10, sube primero y termina en el suelo.')],
    cierre: 'x² da saltos que crecen y una curva simétrica; mira partida, forma y si piden tiempo o altura.',
  });

  xpAmplia('icf-ma-curvas-2', {
    conecta: 'icf-ma-finanzas-1',
    desde: [
      ['Desde cero: qué es una potencia',
        xpMira('dibujo', 'Una **potencia** es una multiplicación repetida: la **base** se multiplica tantas veces como dice el **exponente**.', { dib: bacterias, v: { h: 0, f: 0 }, alto: 228 }, [
          ['En «Interés simple y compuesto» viste que el compuesto multiplica cada año.', {}],
          ['Una bacteria se parte en dos cada hora: a la hora uno hay dos.', { h: 1 }],
          ['A la hora dos, cada una se parte otra vez: cuatro.', { h: 2 }, '$2 \\cdot 2 = 4$'],
          ['A la hora tres hay ocho: dos multiplicado tres veces.', { h: 3 }, '$2^3 = 2 \\cdot 2 \\cdot 2 = 8$'],
          ['La base es el dos; el exponente, las horas. Se escribe y = 2 a la t.', { f: 1 }, '$y = 2^t$'],
        ], 'Base: lo que se multiplica. Exponente: cuántas veces.'),
        xpHaz('fichas', 'Pon el valor de $5^3$ y el de $2^6$.', { slots: fila('5³', '2⁶'), fichas: ['125', '64', '15', '12', '32'], meta: ['125', '64'], alto: 96, pista: 'Multiplica la base por sí misma tantas veces como diga el exponente.' }, '$5 \\cdot 5 \\cdot 5 = 125$ y $2^6 = 64$.')],
    ],
    despues: [
      ['Más difícil: ¿lineal o exponencial?',
        xpMira('dibujo', 'Al comienzo una tabla lineal y una exponencial se parecen. Para distinguirlas, **resta** o **divide** datos seguidos.', { dib: crecen, v: { n: 0, a: 0, b: 0, z: 0, t: '' }, alto: 218 }, [
          ['Las dos empiezan en tres y siguen en seis.', { n: 2 }],
          ['En A las diferencias son siempre tres: es lineal.', { n: 4, a: 1 }],
          ['En B cada dato entre el anterior da siempre dos: es exponencial.', { b: 1 }],
          ['En el paso diez, A va en 30 y B ya pasa de 1 500.', { z: 1 }, '$3 \\cdot 2^9 = 1\\,536$'],
          ['Diferencia constante: lineal. Cociente constante: exponencial.', { t: 'resta o divide datos seguidos' }],
        ], 'Resta: si da igual, es lineal. Divide: si da igual, es exponencial.'),
        xpHaz('hoja', 'Subraya la tabla que crece de forma **exponencial**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['5, 10, 15, 20'], ['5, 15, 45, 135'], ['5, 8, 11, 14']], pista: 'Divide cada número entre el anterior.' }, 'Cada dato es el anterior por 3.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un lago tiene 400 peces y cada año pierde el 25 % de los que hay. ¿Qué expresión da los peces después de t años?', { figura: { alto: 164, alt: 'Una barra de 400 peces partida en cuatro cuartos; cada año se va uno de los cuartos de lo que hay.', dib: figPeces }, letras: ['A', 'B', 'C', 'D'], paras: [['400 · 0.25ᵗ'], ['400 − 0.25t'], ['400 · 0.75ᵗ'], ['0.75 · 400t']] }, [
        ['Pierde un cuarto cada año: queda el 75 % de lo que había.', { fig: 1 }, '$1 - 0.25 = 0.75$'],
        ['Esta multiplica por lo que se pierde, no por lo que queda.', { luz: [0], nota: { 0: 'tasa, no lo que queda' } }],
        ['Esta resta siempre lo mismo: sería una recta.', { luz: [1], nota: { 1: 'lineal' } }],
        ['Esta pone la t multiplicando: crecería en vez de bajar.', { luz: [3], nota: { 3: 'crece' } }],
        ['Esta multiplica cada año por 0.75: sirve.', { luz: [2], nota: { 2: 'sirve' }, fig: 2 }, '$400 \\cdot 0.75 = 300$'],
      ], 'En la base va lo que queda: 1 menos la pérdida.'),
      xpHaz('hoja', 'Un carro de 60 millones pierde el 15 % de su valor cada año. Subraya su valor, en millones, después de t años.', { figura: { alto: 130, alt: 'Un carro con su etiqueta: 60 millones hoy y pierde el 15 % cada año.', dib: figCarro }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['60 · 0.15ᵗ'], ['60 − 0.15t'], ['60 · 1.15ᵗ'], ['60 · 0.85ᵗ']], pista: 'Piensa en el porcentaje que queda, no en el que se pierde.' }, 'Queda el 85 % cada año: $60 \\cdot 0.85^t$.')],
    cierre: 'Exponencial multiplica por lo mismo: divide datos seguidos y pon en la base lo que queda.',
  });

  xpAmplia('icf-ma-curvas-3', {
    conecta: 'icf-ma-forma-4',
    desde: [
      ['Desde cero: lo que se repite',
        xpMira('dibujo', 'Algo es **periódico** si se repite igual cada cierto tiempo, como un semáforo o una rueda de chicago.', { dib: rueda, v: { g: 0, h: 0, r: '', t: '' }, alto: 200 }, [
          ['En «Razones trigonométricas» viste que el seno es el cateto opuesto sobre la hipotenusa.', {}],
          ['Una cabina da vueltas en una rueda de 10 m de radio.', { g: 90, r: '10 m', t: 'arriba: 10 m sobre el centro' }],
          ['Su altura sobre el centro es el radio por el seno del ángulo.', { g: 30, h: 1, r: '5 m', t: 'a 30°: 10 · sen 30°' }, '$10 \\cdot 0.5 = 5$'],
          ['Abajo del centro, la altura es negativa.', { g: 270, h: 0, r: '−10 m', t: 'abajo: −10 m' }],
          ['Al completar la vuelta todo se repite: eso es un periodo.', { g: 360, r: '0 m', t: 'una vuelta: un periodo' }],
        ], 'Lo periódico se repite; la altura en una rueda es radio por seno.'),
        xpHaz('fichas', 'Una rueda tiene radio 8 m. Pon la altura de la cabina sobre el centro a 90° y a 30°.', { slots: fila('a 90°', 'a 30°'), fichas: ['8', '4', '−8', '0', '16'], meta: ['8', '4'], alto: 96, pista: 'A 90° está en lo más alto; el seno de 30° es la mitad.' }, '$8 \\cdot 1 = 8$ y $8 \\cdot 0.5 = 4$.')],
    ],
    despues: [
      ['Más difícil: leer una marea',
        xpMira('dibujo', 'Una tabla de mareas da la altura del agua cada tres horas: 3, 5, 3, 1 y 3 m. De ahí salen centro, amplitud y periodo.', { dib: marea, v: { m: 0, a: 0, h: 0, q: 0 }, alto: 176 }, [
          ['Va de uno a cinco metros: la línea media es tres.', { m: 1 }, '$\\tfrac{1 + 5}{2} = 3$'],
          ['La amplitud es dos, no cuatro: se mide desde el medio.', { a: 1 }, '$5 - 3 = 2$'],
          ['De la marea alta a la baja pasan seis horas: es medio periodo.', { h: 1 }],
          ['El periodo completo es de doce horas.', { q: 1 }],
          ['Trampa: dar el seis como periodo o el cuatro como amplitud.', {}],
        ], 'Amplitud desde el centro; de alto a bajo es medio periodo.'),
        xpHaz('fichas', 'Una boya sube y baja entre 2 m y 8 m y tarda 5 s de lo más alto a lo más bajo. Pon la amplitud y el periodo.', { slots: fila('amplitud', 'periodo (s)'), fichas: ['3', '10', '6', '5', '2.5'], meta: ['3', '10'], alto: 96, pista: 'El centro es 5; de arriba a abajo es medio periodo.' }, '$8 - 5 = 3$ y $2 \\cdot 5 = 10$ s.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un cuarto frío oscila entre −4 °C y 6 °C y repite su ciclo cada 8 horas. ¿Qué expresión lo describe?', { figura: { alto: 170, alt: 'La temperatura del cuarto sube y baja entre −4 °C y 6 °C y se repite cada 8 horas.', dib: figFrio }, letras: ['A', 'B', 'C', 'D'], paras: [['T = 1 + 5 · sen(…), periodo 8 h'], ['T = 1 + 10 · sen(…), periodo 8 h'], ['T = 2 + 4 · sen(…), periodo 8 h'], ['T = 1 + 5 · sen(…), periodo 4 h']] }, [
        ['Primero el centro: la mitad entre menos cuatro y seis es uno.', { fig: 1 }, '$\\tfrac{-4 + 6}{2} = 1$'],
        ['La amplitud va del centro al máximo: cinco.', { fig: 2 }, '$6 - 1 = 5$'],
        ['Esta usa todo el rango como amplitud: llegaría a once.', { luz: [1], nota: { 1: 'rango, no amplitud' } }],
        ['Esta tiene el centro mal: no baja hasta menos cuatro.', { luz: [2], nota: { 2: 'centro malo' } }, '$2 - 4 = -2$'],
        ['Esta tiene centro y amplitud bien, pero el periodo a la mitad.', { luz: [3], nota: { 3: 'medio periodo' }, fig: 3 }],
        ['Esta cumple las tres cosas: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
      ], 'Revisa centro, amplitud y periodo, una cosa a la vez.'),
      xpHaz('hoja', 'El brillo de una luz va de 20 a 80 y se repite cada 2 s. Subraya la expresión que lo describe.', { figura: { alto: 156, alt: 'El brillo de la luz sube y baja entre 20 y 80 y se repite cada 2 segundos.', dib: figLuz }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['B = 50 + 60 · sen(…), periodo 2 s'], ['B = 50 + 30 · sen(…), periodo 1 s'], ['B = 50 + 30 · sen(…), periodo 2 s'], ['B = 30 + 50 · sen(…), periodo 2 s']], pista: 'Halla el centro y luego la distancia del centro al máximo.' }, 'Centro 50, amplitud 30 y periodo 2 s.')],
    cierre: 'Lo periódico se repite: centro a la mitad, amplitud desde el centro y periodo de cresta a cresta.',
  });

  xpAmplia('icf-ma-curvas-4', {
    conecta: 'icf-ma-curvas-1',
    desde: [
      ['Desde cero: entrada y salida',
        xpMira('dibujo', 'Una **función** es una regla, como una máquina: le entra un número y le sale otro.', { dib: maq, v: { r: 'x + 3', x: 2, y: 5, s: 0, t: '' }, alto: 146 }, [
          ['En «Cuadráticas» hallaste alturas reemplazando el tiempo en una fórmula.', {}],
          ['La regla de esta máquina es sumar tres.', { t: 'regla: sumar 3' }],
          ['Si entra dos, sale cinco.', { s: 1, t: 'entra 2, sale 5' }, '$2 + 3 = 5$'],
          ['La entrada se llama x y la salida, y.', { t: 'x entra, y sale' }],
          ['Cada pareja es un punto del plano: aquí, el (2, 5).', { t: 'punto (2, 5)' }],
        ], 'Una función toma una entrada x y da una salida y.'),
        xpHaz('fichas', 'La regla es «el doble menos uno». Pon la salida cuando entra 4 y cuando entra 0.', { slots: fila('entra 4', 'entra 0'), fichas: ['7', '−1', '8', '1', '3'], meta: ['7', '−1'], alto: 96, pista: 'Primero el doble y después quita uno.' }, '$2 \\cdot 4 - 1 = 7$ y $2 \\cdot 0 - 1 = -1$.')],
    ],
    despues: [
      ['Más difícil: el contexto pone límites',
        xpMira('dibujo', 'En un problema real, la fórmula vale **solo mientras tenga sentido**. Un tanque: $V = 500 - 25t$.', { dib: tanque, v: { e: 0, c: 0, d: 0 }, alto: 212 }, [
          ['Un tanque de 500 litros pierde 25 litros por minuto.', {}],
          ['El tiempo no puede ser negativo: empieza en cero, con 500 litros.', { e: 1 }],
          ['Se vacía cuando V es cero: a los veinte minutos.', { c: 1 }, '$500 \\div 25 = 20$'],
          ['Dominio: de 0 a 20 minutos. Rango: de 0 a 500 litros.', { d: 1 }],
          ['Trampa: dar minutos cuando piden el rango, que va en litros.', {}],
        ], 'Dominio en la unidad de lo que entra; rango en la de lo que sale.'),
        xpHaz('fichas', 'Un celular tiene 80 % de batería y gasta 4 % por hora. Pon cuántas horas dura y el mayor valor del rango.', { slots: fila('horas', 'mayor %'), fichas: ['20', '80', '100', '4', '16'], meta: ['20', '80'], alto: 96, pista: 'Divide la batería entre lo que gasta en una hora.' }, '$80 \\div 4 = 20$ h; la batería va de 0 a 80 %.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Para $f(x) = (x - 1)(x - 5)$, ¿qué afirmación es correcta?', { figura: { alto: 180, alt: 'El plano cartesiano con la fórmula de f; los cortes y la curva aparecen con la explicación.', dib: figF }, letras: ['A', 'B', 'C', 'D'], paras: [['Corta el eje x en −1 y en −5.'], ['Corta el eje y en 5.'], ['Su valor mínimo es 5.'], ['Corta el eje x en 1 y en 5, y el eje y en −5.']] }, [
        ['Con y igual a cero salen los cortes con el eje x: uno y cinco.', { fig: 1 }, '$x - 1 = 0 \\; o \\; x - 5 = 0$'],
        ['Con x igual a cero sale el corte con el eje y.', { fig: 2 }, '$(-1)(-5) = 5$'],
        ['Esta cambia los signos de los ceros.', { luz: [0], nota: { 0: 'signos' } }],
        ['Esta confunde el corte con el eje y con el punto más bajo.', { luz: [2], nota: { 2: 'mínimo −4' }, fig: 3 }, '$f(3) = 2 \\cdot (-2) = -4$'],
        ['Esta tiene los ceros bien y el corte con y mal: media verdad.', { luz: [3], nota: { 3: 'media verdad' } }],
        ['Corta el eje y en cinco: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Eje x: y = 0. Eje y: x = 0. Una opción a medias es falsa.'),
      xpHaz('hoja', '$g(x) = 2x - 8$, con x entre 0 y 10. Subraya la afirmación correcta.', { figura: { alto: 110, alt: 'La recta numérica con el dominio de g marcado, de 0 a 10.', dib: figG }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Corta el eje x en 8.'], ['Su rango va de −8 a 12.'], ['Su dominio va de −8 a 12.'], ['Corta el eje y en 4.']], pista: 'Calcula g en los bordes del dominio y donde vale cero.' }, '$g(0) = -8$ y $g(10) = 12$.')],
    cierre: 'Una salida por entrada; dominio lo que entra, rango lo que sale, y cada corte con su cero.',
  });
}
;
//#archivo js/explora-icf-ma-11.js
// Preicfes · Matemáticas, mundo 11 «Movimientos y Vistas» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const U = 20, X = x => 170 + x * U, Y = y => 100 - y * U, red = K => { let h = ''; for (let i = -4; i <= 4; i++) h += K.l(X(i), Y(-4), X(i), Y(4), i ? 'lr' : 'lm') + K.l(X(-4), Y(i), X(4), Y(i), i ? 'lr' : 'lm'); return h; };
  const L = [[1, 1], [3, 1], [1, 3]], poli = (K, ps, c) => K.p(ps.map(([a, b]) => [X(a), Y(b)]), c);
  // Triángulo y su imagen: t traslada, e refleja en y, g gira, k amplía.
  const mov = (v, K) => { const q = v.g * Math.PI / 180, f = ([a, b]) => { let m = a * v.k + v.dx, n = b * v.k + v.dy; m *= v.e; return [m * Math.cos(q) - n * Math.sin(q), m * Math.sin(q) + n * Math.cos(q)]; }; return red(K) + poli(K, L, 'fa') + poli(K, L.map(f), 'fg') + K.t(170, 204, v.t, 'ta'); };
  // Torres vistas.
  const H = [[1, 2], [3, 1]];
  const torres = (v, K) => { let s = ''; for (let r = 1; r >= 0; r--) for (let c = 1; c >= 0; c--) for (let z = 0; z < H[r][c]; z++) s += K.caja(K.iso([96, 150], 26, c, r, z), 26, 1, 1, 1, z % 2 ? 'cu b' : 'cu', false); return s + K.f(v.f, [3, 2].map((n, c) => Array.from({ length: n }, (_, z) => K.r(232 + c * 32, 130 - z * 32, 30, 30, 'fa', 2)).join('')).join('') + K.t(263, 182, 'de frente', 's ta')) + K.t(170, 202, v.t, 'ta'); };
  // Tira de cuatro y dos tapas; d enciende las opuestas.
  const CE = [['1', 1, 1], ['2', 2, 1], ['3', 3, 1], ['4', 4, 1], ['5', 2, 0], ['6', 2, 2]], molde = (v, K) => CE.map(([t, c, f], i) => { const par = [0, 2].includes(i) ? v.a : [1, 3].includes(i) ? v.b : v.c; return K.r(40 + c * 46, 14 + f * 46, 44, 44, par > 0.5 ? (i < 2 || i === 4 || i > 0 ? ['fa', 'fg', 'fa', 'fg', 'ff', 'ff'][i] : 'fc') : 'fc', 3) + K.t(62 + c * 46, 42 + f * 46, t, 'b'); }).join('') + K.t(170, 176, v.t, 'ta');
  // Plano polar: giro g y pasos r.
  const polar = (v, K) => { const q = K.at(150, 100, v.r * 24, v.g); return [1, 2, 3].map(i => K.arc(150, 100, i * 24, 0, 360, 'lr')).join('') + K.l(70, 100, 260, 100, 'lm') + K.l(150, 20, 150, 180, 'lm') + K.arc(150, 100, 18, 0, Math.max(0.3, v.g), 'lo gr') + K.l(150, 100, ...q, 'la gr') + K.c(...q, 6, 'fF') + K.t(170, 202, v.t, 'ta'); };
  // Cuatro cuerpos y sus moldes: las piezas se abren desde la base.
  const desarrollos = (v, K) => {
    const fin = v.ok > 0.5, rot = (x, y, s, f) => K.t(x, y, s, f > 0.5 ? (fin ? 's tg' : 's ta') : 's tm');
    let h = rot(85, 112, fin ? 'prisma: 5 caras' : v.a > 0.5 ? 'prisma: 3 rectángulos' : 'prisma', v.a) +
      rot(255, 112, fin ? 'pirámide: 5 caras' : v.b > 0.5 ? 'pirámide: 4 triángulos' : 'pirámide', v.b) +
      rot(85, 232, fin ? 'cilindro: 3 piezas' : v.c > 0.5 ? 'cilindro: 2 círculos' : 'cilindro', v.c) +
      rot(255, 232, fin ? 'cono: 2 piezas' : v.d > 0.5 ? 'cono: 1 sector' : 'cono', v.d);
    const a = v.a, w = 30 * a;
    h += K.f(a, K.r(70 - w, 34, 30, 36, 'fa', 2) + K.r(70 + w, 34, 30, 36, 'fa', 2) + K.r(70, 34, 30, 36, 'fa', 2) +
      K.p([[70, 34], [100, 34], [85, 34 - 26 * a]], 'fg') + K.p([[70, 70], [100, 70], [85, 70 + 26 * a]], 'fg'));
    const b = 26 * v.b;
    h += K.f(v.b, K.p([[237, 36], [273, 36], [255, 36 - b]], 'fa') + K.p([[237, 72], [273, 72], [255, 72 + b]], 'fa') +
      K.p([[237, 36], [237, 72], [237 - b, 54]], 'fa') + K.p([[273, 36], [273, 72], [273 + b, 54]], 'fa') + K.r(237, 36, 36, 36, 'fg', 0));
    const c = v.c;
    h += K.f(c, K.c(85, 163 - 26 * c, 13, 'fg') + K.c(85, 171 + 26 * c, 13, 'fg') + K.r(44, 150, 82, 34, 'fa', 2));
    const d = v.d;
    h += K.f(d, K.sec(255, 130, 54, 270 - 60 * d, 270 + 60 * d, 'fa') + K.c(255, 166 + 36 * d, 18, 'fg'));
    return h;
  };
  // Dos puntos: se resta para hallar los lados y se promedia para el medio.
  const restas = (v, K) => {
    const X = x => 36 + x * 18, Y = y => 220 - y * 18;   // la misma escala en los dos ejes
    let h = '';
    for (let i = 1; i <= 9; i++) h += K.l(X(i), Y(0), X(i), Y(11), 'ls');
    for (let j = 1; j <= 11; j++) h += K.l(X(0), Y(j), X(9), Y(j), 'ls');
    h += K.l(X(0), Y(0), X(9) + 6, Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(11) - 6, 'lm');
    const c = v.c;
    h += K.f(c, K.l(X(1), Y(2), X(1 + 6 * c), Y(2), 'la gr') + K.l(X(7), Y(2), X(7), Y(2 + 8 * c), 'lg gr') + K.t(X(4), Y(2) + 17, '6', 'b ta') + K.t(X(7) + 8, Y(5), '8', 'b tg', 'start'));
    h += K.f(v.h, K.l(X(1), Y(2), X(1 + 6 * v.h), Y(2 + 8 * v.h), 'lf gr') + K.t(X(4) - 12, Y(6) - 8, '10', 'b tf', 'end'));
    h += K.f(v.p, VV.punto(X(1), Y(2), 'fA', 5) + VV.punto(X(7), Y(10), 'fA', 5) + K.t(X(1) - 4, Y(2) + 17, '(1, 2)', 's', 'start') + K.t(X(7), Y(10) - 12, '(7, 10)', 's'));
    h += K.f(v.m, K.c(X(1 + 3 * v.m), Y(2 + 4 * v.m), 7, 'fG') + K.t(X(4) + 11, Y(6) + 15, '(4, 6)', 's tg', 'start'));
    return h + K.f(v.r, K.t(292, 70, 'restar', 's tm') + K.t(292, 92, '6 y 8', 'b ta') + K.t(292, 140, 'promediar', 's tm') + K.t(292, 162, '(4, 6)', 'b tg'));
  };
  // Una sala en perspectiva: derecha, fondo y altura hasta el bombillo.
  const sala = (v, K) => {
    const I = (x, y, z) => K.iso([146, 200], 20, x, y, z), L = (a, b, cls) => K.l(a[0], a[1], b[0], b[1], cls), p = I(v.x, v.y, v.z);
    let h = K.p([I(0, 0, 0), I(5, 0, 0), I(5, 4, 0), I(0, 4, 0)], 'fc');
    [[5, 0], [5, 4], [0, 4]].forEach(([x, y]) => { h += L(I(x, y, 0), I(x, y, 6), 'ls'); });
    h += L(I(0, 0, 6), I(5, 0, 6), 'ls') + L(I(5, 0, 6), I(5, 4, 6), 'ls') + L(I(5, 4, 6), I(0, 4, 6), 'ls') + L(I(0, 4, 6), I(0, 0, 6), 'ls');
    h += L(I(0, 0, 0), I(5.5, 0, 0), 'lm') + L(I(0, 0, 0), I(0, 4.6, 0), 'lm') + L(I(0, 0, 0), I(0, 0, 6), 'lm') +
      K.t(I(5.5, 0, 0)[0] + 8, I(5.5, 0, 0)[1] + 4, 'x', 's tm') + K.t(I(0, 4.6, 0)[0] - 8, I(0, 4.6, 0)[1] + 4, 'y', 's tm') + K.t(I(0, 0, 6)[0] - 10, I(0, 0, 6)[1] + 4, 'z', 's tm');
    if (v.x > 0.05) h += L(I(0, 0, 0), I(v.x, 0, 0), 'la gr') + K.f(v.x / 4, K.t(I(2, 0, 0)[0] + 10, I(2, 0, 0)[1] + 18, Math.round(v.x), 'b ta'));
    if (v.y > 0.05) h += L(I(v.x, 0, 0), I(v.x, v.y, 0), 'lg gr') + K.f(v.y / 2, K.t(I(4, 1, 0)[0] + 14, I(4, 1, 0)[1] - 3, Math.round(v.y), 'b tg'));
    if (v.z > 0.05) h += L(I(v.x, v.y, 0), p, 'lf gr') + K.f(v.z / 5, K.t(I(4, 2, 2.5)[0] + 10, I(4, 2, 2.5)[1] + 4, Math.round(v.z), 'b tf', 'start'));
    h += K.f(v.d, L(I(0, 0, 0), I(4 * v.d, 2 * v.d, 5 * v.d), 'd') + K.t(I(2, 1, 2.5)[0] - 8, I(2, 1, 2.5)[1] - 2, '≈ 6.7', 's', 'end'));
    h += K.f(v.b, `<g class="xv-flota">${VV.punto(p[0], p[1], 'fG', 7)}</g>`);
    return h + K.t(292, 100, '(x, y, z)', 's tm') + K.t(292, 124, `(${Math.round(v.x)}, ${Math.round(v.y)}, ${Math.round(v.z)})`, 'b ta');
  };

  xpLec('icf-ma-espacio-1', [
    ['Trasladar y reflejar',
      xpMira('dibujo', 'Empecemos por la idea: **trasladar** mueve todo igual; **reflejar** pasa al otro lado.', { dib: mov, v: { dx: 0, dy: 0, e: 1, g: 0, k: 1, t: '' }, alto: 212 }, [
        ['Este triángulo está arriba a la derecha.', {}],
        ['Se traslada: cada punto se mueve lo mismo.', { dx: -4, dy: -3, t: '4 a la izquierda, 3 abajo' }],
        ['A cada coordenada se le suma lo suyo.', {}, '$(1, 1) \\to (-3, -2)$'],
        ['Ahora se refleja en el eje vertical.', { dx: 0, dy: 0, e: -1, t: 'reflejo en el eje y' }],
        ['Queda igual de lejos: la x cambia de signo.', {}, '$(3, 1) \\to (-3, 1)$'],
      ], 'Trasladar suma; reflejar cambia un signo.'),
      xpHaz('fichas', 'Pon la imagen de (2, −1) al trasladarlo 3 arriba, y al reflejarlo en el eje x.', { slots: fila('trasladado', 'reflejado'), fichas: ['(2, 2)', '(2, 1)', '(5, −1)', '(−2, −1)'], meta: ['(2, 2)', '(2, 1)'], alto: 96, pista: 'Arriba cambia la y; el eje x cambia su signo.' }, '$-1 + 3 = 2$ y $-1$ pasa a 1.')],
    ['Rotar',
      xpMira('dibujo', 'Segunda idea: al **rotar**, cada punto gira sin cambiar su **distancia** al centro.', { dib: mov, v: { dx: 0, dy: 0, e: 1, g: 0, k: 1, t: '' }, alto: 212 }, [
        ['El centro está en el origen.', {}],
        ['Un cuarto de vuelta contra el reloj.', { g: 90, t: '90°' }, '$(3, 1) \\to (-1, 3)$'],
        ['Media vuelta: cambian los dos signos.', { g: 180, t: '180°' }, '$(3, 1) \\to (-3, -1)$'],
        ['Tres cuartos de vuelta.', { g: 270, t: '270°' }],
        ['Los lados y los ángulos no cambiaron.', {}],
      ], 'Gira sin cambiar de tamaño ni de forma.'),
      xpHaz('fichas', 'Pon la imagen de (0, 5) con 90° contra el reloj y con 180°.', { slots: fila('90°', '180°'), fichas: ['(−5, 0)', '(0, −5)', '(5, 0)', '(0, 5)'], meta: ['(−5, 0)', '(0, −5)'], alto: 96, pista: 'Lo de arriba pasa a la izquierda.' }, 'Un cuarto: a la izquierda; media vuelta: abajo.')],
    ['Homotecia',
      xpMira('dibujo', 'Tercera idea: la **homotecia** multiplica las distancias al **centro**.', { dib: mov, v: { dx: 0, dy: 0, e: 1, g: 0, k: 1, t: '' }, alto: 212 }, [
        ['Factor uno: queda igual.', { t: 'factor 1' }],
        ['Con la mitad, todo se encoge.', { k: 0.5, t: 'factor 0.5' }, '$(3, 1) \\to (1.5, 0.5)$'],
        ['Con 1.3, se agranda.', { k: 1.3, t: 'factor 1.3' }],
        ['Con factor negativo, pasa al otro lado.', { k: -1, t: 'factor −1' }],
        ['Los lados van por el factor; el área, por su cuadrado.', {}],
      ], 'Lados por k; área por k al cuadrado.'),
      xpHaz('fichas', 'Un cuadrado de lado 3 se amplía con factor 2. Pon el lado y el área nuevos.', { slots: fila('lado', 'área'), fichas: ['6', '36', '18', '9', '5'], meta: ['6', '36'], alto: 96, pista: 'Halla el lado y después el área.' }, '$3 \\cdot 2 = 6$ y $6 \\cdot 6 = 36$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un punto (4, 0) gira 90° contra el reloj y luego se traslada 2 a la derecha. Subraya dónde queda.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['(6, 4)'], ['(2, 4)'], ['(−2, 4)']], pista: 'Haz un movimiento a la vez.' }, '$(4, 0) \\to (0, 4) \\to (2, 4)$.')],
  ], 'Sumar, cambiar signos, girar y multiplicar.');

  xpLec('icf-ma-espacio-2', [
    ['Vistas',
      xpMira('dibujo', 'Empecemos por la idea: de cada lado solo se ve la torre **más alta**.', { dib: torres, v: { f: 0, t: '' }, alto: 210 }, [
        ['Hay cuatro torres: dos adelante y dos atrás.', {}],
        ['Adelante miden uno y dos.', { t: 'adelante: 1 y 2' }],
        ['Atrás miden tres y uno.', { t: 'atrás: 3 y 1' }],
        ['De frente se ven tres y dos.', { f: 1, t: 'la más alta de cada columna' }],
        ['En total hay siete cubos.', {}, '$1 + 2 + 3 + 1 = 7$'],
      ], 'La vista muestra la más alta; el total suma todas.'),
      xpHaz('fichas', 'Una columna tiene torres de 4, 2 y 1. Pon lo que se ve de frente y los cubos que tiene.', { slots: fila('se ve', 'tiene'), fichas: ['4', '7', '2', '1', '8'], meta: ['4', '7'], alto: 96, pista: 'La más alta y la suma.' }, 'Se ve la de 4; hay $4 + 2 + 1 = 7$.')],
    ['Desarrollos',
      xpMira('dibujo', 'Segunda idea: en un molde, **salta una** cara para hallar la **opuesta**.', { dib: molde, v: { a: 0, b: 0, c: 0, t: '' }, alto: 186 }, [
        ['Cuatro caras en fila dan la vuelta.', {}],
        ['La primera y la tercera quedan opuestas.', { a: 1, t: '1 frente a 3' }],
        ['La segunda y la cuarta también.', { b: 1, t: '2 frente a 4' }],
        ['Las tapas, una frente a la otra.', { c: 1, t: '5 frente a 6' }],
        ['Dos caras opuestas nunca se tocan.', {}],
      ], 'En fila, salta una.'),
      xpHaz('hoja', 'En una tira M-N-O-P de un cubo, subraya la opuesta de **N**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['M'], ['O'], ['P']], pista: 'Salta una cara.' }, 'N, se salta O, y sigue P.')],
    ['Otros cuerpos',
      xpMira('dibujo', 'Tercera idea: cada cuerpo tiene su **molde**.', { dib: desarrollos, v: { a: 0, b: 0, c: 0, d: 0, ok: 0 }, alto: 240 }, [
        ['Un rectángulo por cada lado de la base.', { a: 1 }],
        ['Un triángulo por cada lado de la base.', { b: 1 }],
        ['El rectángulo da la vuelta al círculo.', { c: 1 }],
        ['El sector se cierra en punta.', { d: 1 }],
        ['Al doblarlo no debe sobrar ni faltar cara.', { ok: 1 }],
      ], 'Cuenta bases y caras.'),
      xpHaz('fichas', 'Prisma de base hexagonal. Pon cuántos hexágonos y cuántos rectángulos lleva su molde.', { slots: fila('hexágonos', 'rectángulos'), fichas: ['2', '6', '1', '8', '4'], meta: ['2', '6'], alto: 96, pista: 'Dos bases y una cara por lado.' }, 'Dos bases y seis caras.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'De frente se ve un rectángulo y desde arriba un círculo. Subraya el cuerpo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Cilindro'], ['Cono'], ['Esfera']], pista: 'Descarta por la vista de frente.' }, 'El cono se vería como triángulo y la esfera, como círculo.')],
  ], 'La más alta, salta una y cada cuerpo con su molde.');

  xpLec('icf-ma-espacio-3', [
    ['Cartesianas',
      xpMira('dibujo', 'Empecemos por la idea: con **restas** se hallan lados y con **promedios**, el medio.', { dib: restas, v: { p: 0, c: 0, h: 0, m: 0, r: 0 }, alto: 238 }, [
        ['Dos puntos en el plano.', { p: 1 }],
        ['Se restan las x y se restan las y.', { c: 1 }, '$7 - 1 = 6, \\; 10 - 2 = 8$'],
        ['Con Pitágoras sale la distancia.', { h: 1 }, '$\\sqrt{36 + 64} = 10$'],
        ['Con promedios, el punto medio.', { m: 1 }, '$\\tfrac{1 + 7}{2} = 4$'],
        ['Restar para medir, promediar para el medio.', { r: 1 }],
      ], 'Restar para medir; promediar para el medio.'),
      xpHaz('fichas', 'De (2, 1) a (5, 5). Pon la distancia y la x del punto medio.', { slots: fila('distancia', 'x del medio'), fichas: ['5', '3.5', '7', '3', '4'], meta: ['5', '3.5'], alto: 96, pista: 'Los lados miden 3 y 4.' }, '$\\sqrt{9 + 16} = 5$ y $\\tfrac{2 + 5}{2} = 3.5$.')],
    ['Polares',
      xpMira('dibujo', 'Segunda idea: en **polares** se **gira** y se **camina**.', { dib: polar, v: { g: 0, r: 2, t: '' }, alto: 210 }, [
        ['Se empieza mirando a la derecha.', { t: '2 pasos a 0°' }],
        ['Un cuarto de vuelta: arriba.', { g: 90, t: '2 pasos a 90°' }],
        ['Media vuelta: a la izquierda.', { g: 180, r: 3, t: '3 pasos a 180°' }],
        ['Se gira contra el reloj.', { g: 225, t: '3 pasos a 225°' }],
        ['Una vuelta más no cambia nada.', {}, '$225 + 360 = 585$'],
      ], 'Giro desde la derecha y pasos.'),
      xpHaz('hoja', 'Subraya el punto polar de (0, 7).', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['7 pasos a 0°'], ['7 pasos a 90°'], ['90 pasos a 7°']], pista: '¿Hacia dónde está?' }, 'Está arriba: un cuarto de vuelta.')],
    ['En el espacio',
      xpMira('dibujo', 'Tercera idea: en **3D** se agrega la **altura**, z.', { dib: sala, v: { b: 0, x: 0, y: 0, z: 0, d: 0 }, alto: 218 }, [
        ['Un bombillo está en una sala.', { b: 1 }],
        ['Cuatro metros hacia la derecha.', { x: 4 }],
        ['Dos metros hacia el fondo.', { y: 2 }],
        ['Y cinco de altura.', { z: 5 }, '$(4, 2, 5)$'],
        ['La distancia suma tres cuadrados.', { d: 1 }, '$\\sqrt{16 + 4 + 25}$'],
      ], 'Derecha, fondo y altura.'),
      xpHaz('fichas', 'De (0, 0, 0) a (2, 6, 9). Pon la suma de los cuadrados y la distancia.', { slots: fila('suma', 'distancia'), fichas: ['121', '11', '17', '81', '9'], meta: ['121', '11'], alto: 96, pista: 'Suma 4, 36 y 81.' }, '$\\sqrt{121} = 11$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un barco está a 8 pasos, a 270° del faro. Subraya dónde está.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Al norte (arriba)'], ['Al oeste (izquierda)'], ['Al sur (abajo)']], pista: 'Tres cuartos de vuelta desde la derecha.' }, 'Derecha, arriba, izquierda, abajo.')],
  ], 'Restar, girar y agregar la altura.');
}
;
//#archivo js/explora-icf-ma-11-pasos.js
// Preicfes · Matemáticas, mundo 11 «Movimientos y Vistas», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde ubicar un
// punto, contar caras y medir con restas hasta los movimientos, vistas y distancias que pide el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const sg = n => String(n).replace('-', '−');
  // Cuadrícula de −4 a 4 con un punto (px, py) y sus guías.
  const U = 20, X = x => 170 + x * U, Y = y => 100 - y * U;
  const red = K => { let h = ''; for (let i = -4; i <= 4; i++) h += K.l(X(i), Y(-4), X(i), Y(4), i ? 'lr' : 'lm') + K.l(X(-4), Y(i), X(4), Y(i), i ? 'lr' : 'lm'); return h; };
  const punto = (v, K) => red(K) + K.l(X(v.px), Y(0), X(v.px), Y(v.py), 'lg d') + K.l(X(0), Y(v.py), X(v.px), Y(v.py), 'lg d') +
    K.c(X(v.px), Y(v.py), 6, 'fF') + K.t(170, 198, v.t || '', 'ta');
  // Cubo grande con una cara (c), una arista (a) y un vértice (p) resaltados.
  const cubo = (v, K) => {
    const o = [150, 160], u = 64, I = (x, y, z) => K.iso(o, u, x, y, z);
    return K.caja(o, u, 1, 1, 1, 'fa', false) + K.f(v.c, K.p([I(0, 0, 1), I(1, 0, 1), I(1, 1, 1), I(0, 1, 1)], 'fg')) +
      K.f(v.a, K.l(...I(0, 0, 0), ...I(0, 0, 1), 'lo gr')) + K.f(v.p, K.c(...I(0, 0, 1), 7, 'fF')) + K.t(170, 196, v.t || '', 'ta');
  };
  // Dos moldes de seis cuadrados: la cruz (a) y la fila (b); x tacha la fila.
  const moldes = (v, K) => {
    const q = (x, y, cls) => K.r(x, y, 22, 22, cls, 2);
    let h = [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]].map(([c, f]) => q(30 + c * 24, 30 + f * 24, v.a ? 'fg' : 'fc')).join('');
    h += Array.from({ length: 6 }, (_, i) => q(182 + i * 24, 54, v.b ? 'fa' : 'fc')).join('');
    return h + K.f(v.a, K.t(78, 122, 'cierra', 's tg')) + K.f(v.b, K.t(254, 122, 'no cierra', 's ta')) +
      K.f(v.x, K.l(178, 50, 330, 80, 'lo gr') + K.l(178, 80, 330, 50, 'lo gr')) + K.t(170, 150, v.t || '', 'ta');
  };
  // Torre de cubos (columnas de 3, 1 y 1) y cuatro vistas posibles; n: rótulo de cada vista.
  const VI = [[3, 1, 1], [1, 1, 1], [1, 1, 3], [5]];
  const vistas = (v, K) => {
    let h = '';
    [[2, 0], [1, 0], [0, 0], [0, 1], [0, 2]].forEach(([c, z]) => { h += K.caja(K.iso([40, 140], 22, c, 0, z), 22, 1, 1, 1, z % 2 ? 'cu b' : 'cu', false); });
    VI.forEach((cols, i) => {
      const ox = 146 + (i % 2) * 98, oy = 8 + Math.floor(i / 2) * 92;
      h += K.r(ox, oy, 92, 86, (v.n || [])[i] === 'sirve' ? 'fg' : 'fn', 6) + K.t(ox + 14, oy + 22, 'ABCD'[i], 'b') + K.t(ox + 86, oy + 18, (v.n || [])[i] || '', 's tm', 'end');
      cols.forEach((n, c) => { for (let z = 0; z < n; z++) h += K.r(ox + 26 + c * 14, oy + 70 - z * 11, 13, 10, 'fa', 1); });
    });
    return h + K.t(70, 178, v.t || '', 's ta');
  };
  // Cuadrícula de 0 a 8: de (1, 1) a (3, 5) en escalera (h, vv) y en línea recta (d).
  const G = x => 90 + x * 20, H = y => 180 - y * 20;
  const escalera = (v, K) => {
    let h = '';
    for (let i = 0; i <= 8; i++) h += K.l(G(i), H(0), G(i), H(8), i ? 'lr' : 'lm') + K.l(G(0), H(i), G(8), H(i), i ? 'lr' : 'lm');
    return h + K.c(G(1), H(1), 6, 'fa') + K.c(G(3), H(5), 6, 'fa') + K.t(G(1) - 8, H(1) + 16, '(1, 1)', 's', 'end') + K.t(G(3) + 10, H(5) - 6, '(3, 5)', 's', 'start') +
      K.f(v.h, K.l(G(1), H(1), G(3), H(1), 'lo gr') + K.t(G(2), H(1) + 16, '2', 'b')) +
      K.f(v.vv, K.l(G(3), H(1), G(3), H(5), 'lg gr') + K.t(G(3) + 10, H(3), '4', 'b', 'start')) +
      K.f(v.d, K.l(G(1), H(1), G(3), H(5), 'la gr') + K.t(G(1) - 6, H(3), '√20', 'b ta', 'end'));
  };
  // Polar: 10 m a g grados desde (50, 170), 12 px por metro; x e y encienden las proyecciones.
  const dron = (v, K) => {
    const q = K.at(50, 170, 120, v.g);
    return K.l(30, 170, 320, 170, 'lm') + K.l(50, 20, 50, 186, 'lm') + K.arc(50, 170, 28, 0, Math.max(0.3, v.g), 'lo gr') + K.t(88, 160, `${Math.round(v.g)}°`, 's') +
      K.l(50, 170, q[0], q[1], 'la gr') + K.c(q[0], q[1], 7, 'fF') + K.t(q[0] + 10, q[1] - 6, '10 m', 's', 'start') +
      K.f(v.y, K.l(q[0], q[1], q[0], 170, 'lg d') + K.t(q[0] + 8, (q[1] + 170) / 2, 'altura 5', 's tg', 'start')) +
      K.f(v.x, K.l(50, 178, q[0], 178, 'lo gr') + K.t((50 + q[0]) / 2, 196, 'a la derecha 8.7', 's'));
  };
  // El punto (2, 1) con dos órdenes de los mismos movimientos: una recta para cada orden.
  const ordenes = (v, K) => {
    const Q = x => 170 + x * 25;
    const recta = y => {
      let s = K.l(14, y, 326, y, 'lm') + K.l(170, y - 30, 170, y + 8, 'lm d');
      for (let i = -5; i <= 5; i++) s += K.l(Q(i), y - 3, Q(i), y + 3, 'lm') + K.t(Q(i), y + 18, K.sig(i), 's tm');
      return s + `<circle class="xl lm" cx="${Q(2)}" cy="${y - 8}" r="6"/>`;
    };
    const arco = (a, b, y, alto) => `<path class="xl lf d" d="M${Q(a)} ${y} Q${(Q(a) + Q(b)) / 2} ${y - alto} ${Q(b)} ${y}"/>` + K.l(Q(b), y, Q(b) + 9, y - 2, 'lf') + K.l(Q(b), y, Q(b) + 4, y - 9, 'lf');
    let h = K.t(14, 22, '1: reflejar, luego correr', 's ta', 'start') + recta(78) + K.t(Q(2) + 9, 64, '(2, 1)', 's tm', 'start');
    h += K.f(v.h, arco(2, -2, 66, 46) + K.c(Q(-2), 70, 6, 'fa') + VV.flecha(Q(-2) + 8, 70, Q(1) - 8, 70, 'la gr', { fluye: true }) + K.t(Q(-2) - 10, 66, '(−2, 1)', 's tm', 'end') + K.t(Q(1), 119, '(1, 1)', 'b ta'));
    h += VV.punto(Q(v.a), 70, 'fA', 6);
    h += K.t(14, 138, '2: correr, luego reflejar', 's tg', 'start') + recta(178) + K.t(Q(2) - 9, 168, '(2, 1)', 's tm', 'end');
    h += K.f(v.c, VV.flecha(Q(2) + 8, 170, Q(5) - 8, 170, 'lg gr', { fluye: true }) + K.t(Q(5), 158, '(5, 1)', 's tm'));
    h += K.f(v.r, arco(5, -5, 166, 40) + K.t(Q(-5) + 6, 222, '(−5, 1)', 'b tg')) + VV.punto(Q(v.b), 170, 'fG', 6);
    return h + K.f(v.f, K.t(214, 222, 'dos lugares distintos', 'tf'));
  };

  // Figuras de «Así lo pregunta el examen» (escena hoja): los datos del problema, sin la respuesta.
  // Lección 1, muestra: el triángulo y su imagen en la cuadrícula de −4 a 4; n enciende la prueba de cada opción.
  const TRI = [[1, 1], [4, 1], [1, 3]], TRI2 = [[-1, 1], [-4, 1], [-1, 3]];
  const enR = P => P.map(([x, y]) => [X(x), Y(y)]);
  const triExamen = (K, n) => {
    let h = red(K) + K.t(X(4) + 6, Y(0) + 4, 'x', 's tm', 'start') + K.t(X(0), Y(4) - 6, 'y', 's tm');
    h += K.p(enR(TRI2), 'fa') + K.p(enR(TRI), 'fg') + K.t(X(2.2), Y(-0.6), 'antes', 's tg') + K.t(X(-2.2), Y(-0.6), 'después', 's ta');
    if (n === 1) h += K.p(enR(TRI.map(([x, y]) => [x - 2, y])), 'fn d') + K.ar(X(4), Y(3.4), X(2), Y(3.4), 'lf gr') + K.t(X(3), Y(3.65), '−2', 's tf');
    if (n === 2) h += K.p(enR(TRI.map(([x, y]) => [-x, -y])), 'fn d') + K.t(X(-2.5), Y(-3.6), 'media vuelta', 's tf');
    if (n === 3) h += K.p(enR(TRI.map(([x, y]) => [x, -y])), 'fn d') + K.t(X(2.5), Y(-3.6), 'reflejo en x', 's tf');
    if (n === 4) h += K.l(X(0), Y(-4), X(0), Y(4), 'la gr') + TRI.map(([x, y]) => K.l(X(x), Y(y), X(-x), Y(y), 'lo d')).join('');
    return h;
  };
  // Lección 1, «Tu turno»: el cuadrado de lado 2 y el de lado 6, en una cuadrícula de 0 a 9.
  const QX = x => 92 + x * 17, QY = y => 176 - y * 17;
  const cuadExamen = K => {
    let h = '';
    for (let i = 0; i <= 9; i++) h += K.l(QX(i), QY(0), QX(i), QY(9), i ? 'lr' : 'lm') + K.l(QX(0), QY(i), QX(9), QY(i), i ? 'lr' : 'lm');
    [3, 6, 9].forEach(i => { h += K.t(QX(i), QY(0) + 15, i, 's tm') + K.t(QX(0) - 6, QY(i) + 4, i, 's tm', 'end'); });
    h += K.r(QX(3), QY(9), 6 * 17, 6 * 17, 'fa', 0) + K.r(QX(1), QY(3), 2 * 17, 2 * 17, 'fg', 0);
    h += K.c(QX(1), QY(1), 5, 'fk') + K.c(QX(3), QY(3), 5, 'fk');
    return h + K.t(QX(1) + 8, QY(1) + 16, '(1, 1)', 's tg', 'start') + K.t(QX(3) + 8, QY(3) + 16, '(3, 3)', 's ta', 'start') + K.t(QX(0) - 6, QY(0) + 15, '0', 's tm', 'end');
  };
  // Lección 2, «Tu turno»: la fila de 4 cubos con uno encima del segundo, y el ojo que mira de frente.
  const filaExamen = K => {
    const o = [112, 150], u = 26;
    let h = '';
    [[3, 0], [2, 0], [1, 0], [1, 1], [0, 0]].forEach(([c, z]) => { h += K.caja(K.iso(o, u, c, 0, z), u, 1, 1, 1, z ? 'cu b' : 'cu', false); });
    const E = K.iso(o, u, 2, -2.6, 0.3), A = K.iso(o, u, 2, -0.3, 0.5);
    return h + K.l(E[0], E[1], A[0], A[1], 'lm d') + K.c(E[0], E[1], 8, 'fc') + K.c(E[0], E[1], 3.5, 'fk') + K.t(E[0] + 14, E[1] + 4, 'de frente', 's tm', 'start');
  };
  // Lección 3: la esquina del cuarto en perspectiva (x a la derecha, y al fondo, z arriba).
  const esquina = (K, P, L, gancho) => {
    const O = P(0, 0, 0), F = P(gancho[0], gancho[1], 0), B = P(...gancho), Xe = P(gancho[0], 0, 0);
    let h = K.p([O, P(L[0], 0, 0), P(L[0], L[1], 0), P(0, L[1], 0)], 'fc');
    h += K.l(...O, ...P(L[0], 0, 0), 'lm') + K.l(...O, ...P(0, L[1], 0), 'lm') + K.l(...O, ...P(0, 0, L[2]), 'lm');
    h += K.t(P(L[0], 0, 0)[0] + 6, P(L[0], 0, 0)[1] + 4, 'x', 's tm', 'start') +K.t(P(0, L[1], 0)[0] + 6, P(0, L[1], 0)[1] - 4, 'y', 's tm', 'start') + K.t(P(0, 0, L[2])[0] - 8, P(0, 0, L[2])[1] + 4, 'z', 's tm', 'end');
    h += K.l(...O, ...Xe, 'lm d') + K.l(...Xe, ...F, 'lm d') + K.l(...F, ...B, 'lm d') + `<ellipse class="xf fM" cx="${K.n(F[0])}" cy="${K.n(F[1])}" rx="7" ry="3"/>`;
    h += K.t((O[0] + Xe[0]) / 2, O[1] + 16, gancho[0], 's tm') + K.t((Xe[0] + F[0]) / 2 - 6, (Xe[1] + F[1]) / 2 - 2, gancho[1], 's tm', 'end') + K.t(F[0] + 8, (F[1] + B[1]) / 2 + 4, gancho[2], 's tm', 'start');
    return { h: h + K.c(...O, 4, 'fk') + K.t(O[0] - 8, O[1] + 4, '(0, 0, 0)', 's tm', 'end'), O, F, B, Xe };
  };
  const PB = (x, y, z) => [96 + x * 22 + y * 14, 186 - y * 9 - z * 11];
  const bodegaExamen = (K, n) => {
    const e = esquina(K, PB, [5, 5, 13], [3, 4, 12]);
    let h = e.h;
    if (n === 1) h += K.pl([e.O, e.Xe, e.F, e.B], 'lo gr') + K.t(330, 64, '3 + 4 + 12,', 's tf', 'end') + K.t(330, 80, 'por las aristas', 's tf', 'end');
    if (n === 2) h += K.l(...e.O, ...e.F, 'lg gr') + K.t((e.O[0] + e.F[0]) / 2 - 4, (e.O[1] + e.F[1]) / 2 - 6, '5', 'b tg', 'end');
    if (n >= 3) h += K.l(...e.O, ...e.B, 'la gr');
    if (n === 4) h += K.t((e.O[0] + e.B[0]) / 2 - 8, (e.O[1] + e.B[1]) / 2, '13', 'b ta', 'end');
    return h + K.r(e.B[0] - 9, e.B[1] - 9, 18, 18, 'fg', 3) + K.t(e.B[0] + 14, e.B[1] + 4, '(3, 4, 12)', 's ta', 'start');
  };
  const PC = (x, y, z) => [86 + x * 22 + y * 14, 172 - y * 9 - z * 14];
  const cableExamen = K => {
    const e = esquina(K, PC, [7, 3, 6], [6, 2, 3]);
    return e.h + K.l(...e.O, ...e.B, 'la') + K.c(e.B[0], e.B[1], 5, 'fg') + K.t(e.B[0] + 4, e.B[1] - 12, '(6, 2, 3)', 's ta');
  };

  xpAmplia('icf-ma-espacio-1', {
    conecta: 'icf-ma-forma-3',
    desde: [
      ['Desde cero: ubicar un punto',
        xpMira('dibujo', 'Para mover figuras hay que saber **ubicar** puntos: cada uno tiene dos números, primero x y después y.', { dib: punto, v: { px: 0, py: 0, t: '(0, 0): el centro' }, alto: 206 }, [
          ['En «Tales y semejanza» viste figuras con la misma forma y distinto tamaño.', {}],
          ['El punto (2, 3) está dos a la derecha y tres arriba del centro.', { px: 2, py: 3, t: '(2, 3)' }],
          ['Los negativos van a la izquierda o hacia abajo.', { px: -3, py: -1, t: '(−3, −1)' }],
          ['El primer número siempre es el de los lados; el segundo, el de altura.', { px: 1, py: -2, t: '(1, −2)' }],
          ['Mover una figura es cambiar los números de sus puntos.', { px: 3, py: -2, t: '(1, −2) → (3, −2)' }],
        ], 'Primero x (lados) y después y (altura); los negativos van a la izquierda o abajo.'),
        xpHaz('dibujo', 'Arrastra el punto hasta $(-2, 3)$.', { dib: punto, v: { px: 1, py: -1, t: '' }, alto: 206, metas: { px: -2, py: 3 },
          manijas: [{ k: ['px', 'py'], min: -4, max: 4, paso: 1, en: v => [X(v.px), Y(v.py)], de: (x, y) => [(x - 170) / U, (100 - y) / U] }],
          dice: v => `Está en (${sg(v.px)}, ${sg(v.py)}).`, pista: 'Dos a la izquierda y tres arriba.' }, '$(-2, 3)$: dos a la izquierda, tres arriba.')],
    ],
    despues: [
      ['Más difícil: el orden de los movimientos',
        xpMira('dibujo', 'Con **dos** movimientos seguidos, el **orden** puede cambiar el resultado. Punto (2, 1).', { dib: ordenes, v: { a: 2, h: 0, c: 0, b: 2, r: 0, f: 0 }, alto: 232 }, [
          ['Orden 1: reflejar en el eje y y luego correr 3 a la derecha.', { a: -2 }],
          ['Reflejar da (−2, 1); correr tres da (1, 1).', { a: 1, h: 1 }, '$-2 + 3 = 1$'],
          ['Orden 2: primero correr 3 a la derecha da (5, 1).', { b: 5, c: 1 }],
          ['Y reflejar (5, 1) da (−5, 1): otro lugar.', { b: -5, r: 1 }],
          ['Haz los movimientos uno a la vez y en el orden que dicen.', { f: 1 }],
        ], 'Un movimiento a la vez y en el orden del enunciado.'),
        xpHaz('fichas', 'El punto (3, 2) gira 180° con centro en el origen y luego baja 4. Pon el punto tras el giro y el final.', { slots: fila('tras el giro', 'final'), fichas: ['(−3, −2)', '(−3, −6)', '(3, −2)', '(−3, 2)', '(−7, −2)'], meta: ['(−3, −2)', '(−3, −6)'], alto: 96, pista: 'Media vuelta cambia los dos signos; bajar cambia la y.' }, '$(3, 2) \\to (-3, -2) \\to (-3, -6)$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un triángulo con vértices (1, 1), (4, 1) y (1, 3) pasa a (−1, 1), (−4, 1) y (−1, 3). ¿Qué movimiento se hizo?', { letras: ['A', 'B', 'C', 'D'], paras: [['Traslación de 2 a la izquierda.'], ['Reflexión en el eje y.'], ['Rotación de 180°.'], ['Reflexión en el eje x.']],
        figura: { alto: 196, alt: 'El triángulo de vértices (1, 1), (4, 1) y (1, 3) y su imagen en (−1, 1), (−4, 1) y (−1, 3), en una cuadrícula.', dib: triExamen } }, [
        ['Compara punto por punto: la x cambia de signo y la y se queda.', { fig: 0 }],
        ['Correr dos a la izquierda sirve para el primer punto, pero no para (4, 1).', { luz: [0], nota: { 0: 'un solo punto' }, fig: 1 }, '$4 - 2 = 2$'],
        ['La media vuelta también cambiaría el signo de la y.', { luz: [2], nota: { 2: 'cambia y' }, fig: 2 }],
        ['El reflejo en el eje x cambiaría la y, no la x.', { luz: [3], nota: { 3: 'cambia y' }, fig: 3 }],
        ['Cambia solo el signo de x: es el reflejo en el eje y.', { luz: [1], nota: { 1: 'sirve' }, fig: 4 }],
      ], 'Revisa todos los vértices, no solo uno.'),
      xpHaz('hoja', 'Un cuadrado de lado 2 con un vértice en (1, 1) pasa a tener lado 6 y ese vértice en (3, 3). Subraya el movimiento.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Traslación de 2 a la derecha y 2 arriba.'], ['Homotecia de factor 3 con centro en el origen.'], ['Rotación de 90°.'], ['Homotecia de factor 2 con centro en el origen.']],
        figura: { alto: 196, alt: 'Un cuadrado de lado 2 con un vértice en (1, 1) y el cuadrado de lado 6 con ese vértice en (3, 3).', dib: cuadExamen }, pista: 'Mira qué pasó con el tamaño, no solo con un vértice.' }, 'El lado pasa de 2 a 6 y $(1, 1) \\to (3, 3)$: factor 3.')],
    cierre: 'Cada movimiento cambia los números de los puntos; hazlos en orden y revisa todos los vértices.',
  });

  xpAmplia('icf-ma-espacio-2', {
    conecta: 'icf-ma-medida-3',
    desde: [
      ['Desde cero: caras, aristas y vértices',
        xpMira('dibujo', 'Un cuerpo sólido tiene **caras** (las partes planas), **aristas** (los bordes) y **vértices** (las esquinas).', { dib: cubo, v: { c: 0, a: 0, p: 0, t: '' }, alto: 204 }, [
          ['En «Volumen y capacidad» contaste cubitos para medir lo que cabe en una caja.', {}],
          ['Las caras son los cuadrados planos: un cubo tiene seis.', { c: 1, t: '6 caras' }],
          ['Donde se juntan dos caras hay una arista: tiene doce.', { a: 1, t: '12 aristas' }],
          ['Donde se juntan tres aristas hay un vértice: tiene ocho.', { p: 1, t: '8 vértices' }],
          ['Desde un solo lado se ven, como máximo, tres caras.', { t: 'se ven 3 de 6' }],
        ], 'Caras planas, aristas en los bordes y vértices en las esquinas.'),
        xpHaz('fichas', 'Una caja de zapatos es un prisma rectangular. Pon cuántas caras y cuántas aristas tiene.', { slots: fila('caras', 'aristas'), fichas: ['6', '12', '8', '4', '24'], meta: ['6', '12'], alto: 96, pista: 'Tiene la misma forma que un cubo, aunque sus lados sean distintos.' }, 'Como el cubo: 6 caras y 12 aristas.')],
    ],
    despues: [
      ['Más difícil: el molde que no cierra',
        xpMira('dibujo', 'No toda figura de seis cuadrados se dobla en un cubo. Compara una **cruz** con una **fila**.', { dib: moldes, v: { a: 0, b: 0, x: 0, t: '' }, alto: 160 }, [
          ['La cruz sí cierra: cuatro dan la vuelta y dos tapan.', { a: 1 }],
          ['Seis en fila no: al dar la vuelta, la quinta cae sobre la primera.', { b: 1, x: 1 }],
          ['Regla útil: más de cuatro en una fila nunca cierra.', { t: 'más de 4 en fila: no' }],
          ['Y las dos tapas deben quedar a lados distintos de la tira.', { t: 'una tapa arriba, otra abajo' }],
        ], 'Cuatro en fila como máximo y una tapa a cada lado.'),
        xpHaz('hoja', 'Subraya el molde que **sí** se dobla en un cubo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Fila de 4, con una tapa arriba y otra abajo del segundo cuadrado.'], ['Fila de 5, con una tapa arriba.'], ['Fila de 4, con dos tapas arriba, una junto a la otra.']], pista: 'Más de cuatro en fila no cierra, y dos tapas del mismo lado chocan.' }, 'Es la cruz: cuatro dan la vuelta y las tapas quedan opuestas.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('dibujo', 'Una fila de 3 cubos tiene 2 cubos más encima del de la izquierda. ¿Qué se ve **de frente**?', { dib: vistas, v: { n: ['', '', '', ''], t: '' }, alto: 196 }, [
        ['De frente se ve, en cada columna, la torre más alta.', { t: 'columnas: 3, 1 y 1' }],
        ['Esta es la vista desde arriba: tres cuadrados en fila.', { n: ['', 'arriba', '', ''] }],
        ['Esta está al revés: así se vería desde atrás.', { n: ['', 'arriba', 'atrás', ''] }],
        ['Esta apila todos los cubos: suma en vez de mirar.', { n: ['', 'arriba', 'atrás', 'suma'] }],
        ['Columna de tres a la izquierda y dos sueltos: sirve.', { n: ['sirve', 'arriba', 'atrás', 'suma'] }],
      ], 'Cada vista muestra la torre más alta de cada columna, desde su lado.'),
      xpHaz('hoja', 'Una fila de 4 cubos tiene 1 cubo más encima del **segundo** desde la izquierda. Subraya las alturas que se ven de frente, de izquierda a derecha.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['1, 2, 1, 1'], ['1, 1, 2, 1'], ['2, 1, 1, 1'], ['5']],
        figura: { alto: 170, alt: 'Una fila de 4 cubos con un cubo más encima del segundo desde la izquierda, y un ojo que la mira de frente.', dib: filaExamen }, pista: 'Cuenta columna por columna, de izquierda a derecha.' }, 'Solo la segunda columna tiene dos cubos.')],
    cierre: 'Caras, aristas y vértices; cada vista muestra la torre más alta, y no todo molde se dobla en cubo.',
  });

  xpAmplia('icf-ma-espacio-3', {
    conecta: 'icf-ma-espacio-1',
    desde: [
      ['Desde cero: medir con restas',
        xpMira('dibujo', 'Para medir entre dos puntos se camina en **escalera** y después se usa **Pitágoras**.', { dib: escalera, v: { h: 0, vv: 0, d: 0 }, alto: 196 }, [
          ['En la lección de movimientos ubicaste puntos con dos números en el plano.', {}],
          ['A la derecha se camina dos: tres menos uno.', { h: 1 }, '$3 - 1 = 2$'],
          ['Hacia arriba se camina cuatro: cinco menos uno.', { vv: 1 }, '$5 - 1 = 4$'],
          ['La línea recta es la hipotenusa de ese triángulo.', { d: 1 }, '$\\sqrt{2^2 + 4^2} = \\sqrt{20}$'],
          ['Mide un poco menos de cinco: la raíz no siempre es exacta.', {}, '$\\sqrt{20} \\approx 4.47$'],
        ], 'Restas para los lados y Pitágoras para la recta.'),
        xpHaz('fichas', 'De (1, 2) a (6, 14). Pon cuánto se camina hacia arriba y la distancia en línea recta.', { slots: fila('arriba', 'distancia'), fichas: ['12', '13', '5', '17', '169'], meta: ['12', '13'], alto: 96, pista: 'Resta las y; después usa Pitágoras con 5 y 12.' }, '$\\sqrt{25 + 144} = \\sqrt{169} = 13$.')],
    ],
    despues: [
      ['Más difícil: de polar a cartesiano',
        xpMira('dibujo', 'La cuerda de una cometa mide **10 m** y forma **30°** con el piso. ¿Qué tan alta está y cuánto se alejó?', { dib: dron, v: { g: 0, x: 0, y: 0 }, alto: 200 }, [
          ['El ángulo se mide desde la derecha, contra el reloj.', { g: 30 }],
          ['Su altura es la distancia por el seno: cinco metros.', { y: 1 }, '$10 \\cdot \\tfrac{1}{2} = 5$'],
          ['Lo que avanza a la derecha es la distancia por el coseno.', { x: 1 }, '$10 \\cdot 0.87 \\approx 8.7$'],
          ['Trampa: un rumbo de brújula se mide desde el norte, no desde la derecha.', {}],
          ['Lee siempre desde dónde y hacia dónde se mide el ángulo.', {}],
        ], 'Altura: distancia por seno. Avance: distancia por coseno.'),
        xpHaz('fichas', 'Un punto está a 6 pasos a 150°. Pon su altura y hacia qué lado queda.', { slots: [{ x: 110, y: 46, w: 84, et: 'altura' }, { x: 230, y: 46, w: 104, et: 'lado' }], fichas: ['3', 'izquierda', 'derecha', '5.2', '6'], meta: ['3', 'izquierda'], alto: 96, pista: 'El seno de 150° es igual al de 30°; pasado 90° se está a la izquierda.' }, '$6 \\cdot 0.5 = 3$, a la izquierda del centro.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En una bodega la esquina es (0, 0, 0). Una caja está en (3, 4, 12), en metros. ¿A qué distancia está de la esquina?', { letras: ['A', 'B', 'C', 'D'], paras: [['19 m'], ['5 m'], ['13 m'], ['169 m']],
        figura: { alto: 204, alt: 'La esquina de la bodega en perspectiva y la caja en (3, 4, 12): 3 por x, 4 por y y 12 hacia arriba.', dib: bodegaExamen } }, [
        ['En el espacio se suman tres cuadrados, uno por cada dirección.', { fig: 0 }, '$9 + 16 + 144 = 169$'],
        ['Esta suma las coordenadas: camina por las aristas, no en línea recta.', { luz: [0], nota: { 0: 'por las aristas' }, fig: 1 }],
        ['Esta solo mira el piso: olvida la altura.', { luz: [1], nota: { 1: 'sin altura' }, fig: 2 }, '$\\sqrt{9 + 16} = 5$'],
        ['Esta se quedó sin sacar la raíz.', { luz: [3], nota: { 3: 'sin raíz' }, fig: 3 }],
        ['La raíz de 169 es trece: sirve.', { luz: [2], nota: { 2: 'sirve' }, fig: 4 }],
      ], 'Tres cuadrados, se suman y se saca la raíz.'),
      xpHaz('hoja', 'Un cable va de la esquina (0, 0, 0) de un cuarto a un gancho en (6, 2, 3), en metros. Subraya el largo del cable tenso.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['11 m'], ['7 m'], ['49 m'], ['√40 m']],
        figura: { alto: 196, alt: 'La esquina del cuarto en perspectiva y el cable tenso hasta el gancho en (6, 2, 3).', dib: cableExamen }, pista: 'Eleva al cuadrado las tres coordenadas, suma y saca la raíz.' }, '$\\sqrt{36 + 4 + 9} = \\sqrt{49} = 7$.')],
    cierre: 'Restas para los lados y Pitágoras para la distancia; en polares, desde la derecha; en 3D, tres cuadrados.',
  });
}
;
//#archivo js/explora-icf-ma-12.js
// Preicfes · Matemáticas, mundos 12 «Dispersión y Comparación» y 13 «Números y Sucesiones» (Explora). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const eje = (K, y) => { const X = x => 30 + x * 28; let h = K.l(30, y, 310, y, 'lm'); for (let i = 0; i <= 10; i++) h += K.t(X(i), y + 18, i, 's tm'); return [X, h]; };
  // Tres datos alrededor del 5, a distancia s; m enciende el promedio y c los cuadrados.
  const datos = (v, K) => { const [X, h] = eje(K, 110); return h + K.f(v.c, K.r(X(5), 110 - v.s * 28, v.s * 28, v.s * 28, 'fg', 0)) + [5 - v.s, 5, 5 + v.s].map(x => K.c(X(x), 98, 7, 'fa')).join('') + K.f(v.m, K.l(X(5), 40, X(5), 110, 'lo d') + K.t(X(5) - 8, 44, 'promedio', 's tm', 'end')) + K.t(170, 152, v.t, 'ta'); };
  // Caja 1-3-5-8-10: k tramos encendidos.
  const caja = (v, K) => { const [X, h] = eje(K, 110), Q = [1, 3, 5, 8, 10]; return h + K.l(X(1), 70, X(10), 70, 'gr') + K.r(X(3), 54, X(8) - X(3), 32, 'fa', 2) + K.l(X(5), 54, X(5), 86, 'lg gr') + [0, 1, 2, 3].map(i => K.f(v.k - i, K.l(X(Q[i]), 34, X(Q[i + 1]), 34, i % 2 ? 'lo gr' : 'la gr') + K.t((X(Q[i]) + X(Q[i + 1])) / 2, 26, '25 %', 's'))).join('') + K.t(170, 152, v.t, 'ta'); };
  // Nube con pendiente s (1, −1 o 0) y línea l.
  const R = [0.4, -0.5, 0.2, -0.3, 0.5, -0.2, 0.3, -0.4], nube = (v, K) => { const X = x => 50 + x * 27, Y = y => 130 - y * 13; return K.l(40, 130, 310, 130, 'lm') + K.l(40, 10, 40, 130, 'lm') + R.map((r, i) => K.c(X(i + 1), Y(4.5 + v.s * (i - 3.5) + r * (2 + 5 * v.d)), 5, 'fa')).join('') + K.f(v.l, K.l(X(0.5), Y(4.5 - v.s * 4), X(8.5), Y(4.5 + v.s * 4), 'lg d')) + K.t(170, 156, v.t, 'ta'); };
  // Dos círculos con zonas: n solo A, centro, solo B, fuera.
  const venn = (v, K) => K.r(16, 8, 308, 130, 'fn', 6) + K.c(134, 73, 52, 'fa') + K.c(206, 73, 52, 'fg') + K.t(84, 28, 'A', 'b ta') + K.t(256, 28, 'B', 'b tg') + K.f(v.b, K.t(170, 78, '4', 'b')) + K.f(v.a, K.t(112, 78, '6', 'b') + K.t(228, 78, '3', 'b')) + K.f(v.u, K.t(300, 128, '7', 'b')) + K.t(170, 162, v.t, 'ta');
  // Camino que recorre la mitad de lo que falta.
  const mitad = (v, K) => { const q = 1 - 0.5 ** v.n; return K.l(30, 80, 310, 80, 'lm') + K.r(30, 70, 280 * q, 20, 'fa', 2) + K.t(30, 108, '0', 's') + K.t(310, 108, '1', 's') + K.t(170, 140, v.t, 'ta'); };
  const c01 = x => Math.max(0, Math.min(1, x));
  // Dos datos y su desviación: off corre todos, k los multiplica y c trae un grupo más parejo.
  const desviacion = (v, K) => {
    const X = x => 26 + x * 6, k = v.k, sd = Math.round(5 * k), dos = v.c > 0.5;
    let h = K.t(20, 22, dos ? 'A: desviación 5' : `varianza: ${Math.round(25 * k * k)}`, dos ? 'ta' : 'tm', 'start') +
      K.t(20, 44, dos ? 'B: desviación 2' : `desviación: ${sd}`, dos ? 'tg' : 'b ta', 'start');
    h += K.f(v.off / 100, K.t(320, 22, '+100 a cada dato', 's tg', 'end')) + K.f((k - 1) / 2, K.t(320, 44, '×3 a cada dato', 's tg', 'end'));
    h += K.l(18, 150, 322, 150, 'lm');
    for (let t = 0; t <= 40; t += 10) h += K.l(X(t), 146, X(t), 154, 'lm') + K.t(X(t), 172, t + Math.round(v.off), 's tm');
    h += K.f(v.q, K.r(X(10 * k), 150 - 30 * k, 30 * k, 30 * k, 'fg', 0)) + K.l(X(10 * k), 52, X(10 * k), 156, 'lm d');
    h += VV.punto(X(5 * k), 142, 'fA', 6) + VV.punto(X(15 * k), 142, 'fA', 6);
    h += K.l(X(10 * k), 188, X(15 * k), 188, 'la gr') + K.t(X(12.5 * k), 206, sd, 'b ta');
    h += K.f(v.c, K.l(X(30), 80, X(30), 118, 'lm d') + VV.punto(X(28), 102, 'fG', 6) + VV.punto(X(32), 102, 'fG', 6) + K.l(X(30), 124, X(32), 124, 'lg gr') + K.t(X(30), 70, 'B', 'b tg') + K.t(X(5), 118, 'A', 'b ta'));
    return h + K.f(v.f, K.t(226, 206, 'B es más parejo, no «mejor»', 's tf'));
  };
  // 200 personas en fila (cada punto, 5): las de menor puntaje que Ana.
  const percentil = (v, K) => {
    let h = K.t(170, 18, '200 personas, de menor a mayor puntaje', 's tm');
    for (let i = 0; i < Math.round(v.n); i++) {
      const x = 58 + (i % 10) * 25, y = 40 + Math.floor(i / 10) * 24;
      h += i === 30 && v.b > 29 ? VV.punto(x, y, 'fG', 8) : K.c(x, y, 8, i < Math.round(v.b) ? 'fa' : 'fc');
    }
    h += K.f(v.b - 29, K.t(44, 116, 'Ana', 's tg', 'end'));
    h += K.t(170, 135, 'cada punto: 5 personas', 's tm');
    h += K.f(v.d, VV.barra(40, 160, 260, 16, 0.75 * v.d, 'fA', '150 por debajo', v.p > 0.5 ? '75 %' : '') + K.t(170, 196, '150 ÷ 200 = 0.75', 'ta'));
    h += K.f(v.p, K.t(170, 220, 'percentil 75', 'b tg'));
    return h + K.f(v.l, K.t(170, 238, 'es su lugar, no su nota', 's tf'));
  };
  // Siete datos en orden: mediana, medio de cada mitad y la caja.
  const cuartiles = (v, K) => {
    const D = [2, 3, 5, 6, 9, 11, 14], C = i => 37 + 44 * i, X = x => 30 + x * 20;
    let h = '';
    D.forEach((d, i) => {
      const t = i === 3 && v.m > 0.5 ? 'fg' : (i === 1 && v.a > 0.5) || (i === 5 && v.b > 0.5) ? 'fa' : 'fc';
      h += K.f(v.n - i, K.r(C(i) - 19, 30, 38, 34, t, 8) + K.t(C(i), 52, d, 'b'));
    });
    h += K.f(v.m, K.t(C(3), 20, 'mediana', 's tg'));
    h += K.f(v.a, K.l(18, 75, 144, 75, 'la gr') + K.t(C(1), 20, 'Q1', 's ta'));
    h += K.f(v.b, K.l(194, 75, 322, 75, 'la gr') + K.t(C(5), 20, 'Q3', 's ta'));
    h += K.f(v.c, K.l(24, 160, 320, 160, 'lm') + K.l(X(2), 130, X(14), 130, 'gr') + K.r(X(3), 116, (X(11) - X(3)) * v.c, 28, 'fa', 3) + K.l(X(6), 116, X(6), 144, 'lg gr') +
      [2, 3, 6, 11, 14].map(x => K.l(X(x), 156, X(x), 164, 'lm') + K.t(X(x), 178, x, 's tm')).join('') + K.t(X(8.5), 104, 'caja: 11 − 3 = 8', 'tg'));
    return h;
  };
  // Paraguas y choques suben juntos: la lluvia mueve a los dos.
  const causa = (v, K) => {
    let h = VV.chip(62, 116, 'paraguas', 'fa') + VV.chip(278, 116, 'choques', 'fg');
    [0, 1, 2].forEach(i => {
      const alto = [20, 36, 52][i] * v.a, choque = K.lerp(alto, 12 * v.a, v.e);
      h += K.f(v.a, K.r(36 + i * 20, 204 - alto, 14, alto, 'fa', 3) + K.r(250 + i * 20, 204 - choque, 14, choque, 'fg', 3));
    });
    h += K.l(26, 204, 100, 204, 'lm') + K.l(240, 204, 314, 204, 'lm');
    h += K.f(v.x, VV.flecha(108, 116, 232, 116, 'lm') + K.l(160, 106, 180, 126, 'lf gr') + K.l(180, 106, 160, 126, 'lf gr'));
    h += K.f(v.l * (1 - 0.8 * v.e), K.c(146, 44, 17, 'fc') + K.c(170, 34, 22, 'fc') + K.c(196, 45, 16, 'fc') + K.r(134, 44, 74, 18, 'fc', 9) + K.t(171, 48, 'lluvia', 's ta') +
      VV.particulas(142, 66, 58, 26, 9, { tono: 'fA', r: 2.5, t: 0.5, a: 9 }) + VV.flecha(132, 62, 82, 98, 'la gr', { fluye: true }) + VV.flecha(210, 62, 260, 98, 'la gr', { fluye: true }));
    h += K.f(v.e, K.t(170, 160, 'día seco', 's tm') + K.t(170, 180, 'se reparten', 's') + K.t(170, 196, 'paraguas', 's'));
    h += K.f(v.e, K.t(170, 226, 'los choques no suben', 'tg'));
    return h + K.f(v.z, VV.chip(170, 30, 'o casualidad', 'ff'));
  };
  // Una misma cantidad escrita de varias formas, y uno que no termina ni se repite.
  const mismo = (v, K) => {
    let h = K.t(170, 22, v.t, 'b ta') + K.r(30, 34, 280, 30, 'fc', 4) + K.r(30, 34, 112, 30, 'fa', 4);
    for (let i = 1; i < 5; i++) h += K.l(30 + i * 56, 34, 30 + i * 56, 64, 'gr');
    h += K.f(v.d, [0, 1, 2, 3, 4].map(i => K.l(58 + i * 56, 34, 58 + i * 56, 64, 'lm')).join(''));
    h += K.f(v.c, Array.from({ length: 99 }, (_, i) => ((i + 1) % 10 ? K.l(32.8 + i * 2.8, 34, 32.8 + i * 2.8, 40, 'ls') : '')).join(''));
    h += K.f(v.m, K.l(30, 80, 310, 80, 'lm') + K.t(30, 98, '0', 's tm') + K.t(310, 98, '1', 's tm') + VV.punto(30 + 280 * 0.4 * v.m, 80, 'fA', 5) + K.t(142, 98, '0.4', 's ta'));
    h += K.f(v.u, K.r(30, 112, 280, 22, 'fc', 4) + K.r(30, 112, 280 / 3, 22, 'fg', 4) + K.l(30 + 280 / 3, 112, 30 + 280 / 3, 134, 'gr') + K.l(30 + 560 / 3, 112, 30 + 560 / 3, 134, 'gr') +
      K.t(170, 154, '1/3 = 0.33… racional', 's tg'));
    const X = x => 30 + (x - 1) * 280;
    return h + K.f(v.r, K.t(170, 182, '√3 = 1.<tspan>7320508…</tspan> irracional', 's tf') + K.l(30, 200, 310, 200, 'lm') +
      [1, 1.7, 1.8, 2].map(x => K.l(X(x), 196, X(x), 204, 'lm') + K.t(X(x), 220, x, 's tm')).join('') + VV.punto(X(K.lerp(1, 1.732, v.r)), 200, 'fF', 5));
  };
  // Sumar exige décimos iguales; «de» es el cruce de dos franjas.
  const partes = (v, K) => {
    let h = K.r(30, 20, 280, 28, 'fc', 3) + K.f(1 - v.s, K.r(30, 60, 280, 28, 'fc', 3)) + K.r(30, 20, 140 * v.p, 28, 'fa', 3) +
      K.r(K.lerp(30, 170, v.s), K.lerp(60, 20, v.s), 56 * v.p, 28, 'fg', 3);
    h += K.f(v.t, Array.from({ length: 9 }, (_, i) => K.l(58 + i * 28, 20, 58 + i * 28, 48, 'lm') + K.f(1 - v.s, K.l(58 + i * 28, 60, 58 + i * 28, 88, 'lm'))).join(''));
    h += K.t(170, 112, v.s > 0.5 ? '5/10 + 2/10 = 7/10' : v.t > 0.5 ? '5/10 + 2/10' : '1/2 + 1/5', 'b ta');
    let g = K.r(100, 132, 140, 90, 'fc', 0) + K.r(100, 132, 84 * v.a, 90, 'fa', 0) + K.r(100, 132, 140, 60 * v.a, 'fg', 0);
    for (let i = 1; i < 5; i++) g += K.l(100 + i * 28, 132, 100 + i * 28, 222, 'lm');
    g += K.l(100, 162, 240, 162, 'lm') + K.l(100, 192, 240, 192, 'lm') + K.t(92, 167, '2/3', 'tg', 'end') + K.t(142, 242, '3/5', 'ta');
    h += K.f(v.a, g);
    return h + K.f(v.r, K.r(100, 132, 84, 60, 'fn', 0) + K.l(100, 192, 184, 192, 'lf gr') + K.l(184, 132, 184, 192, 'lf gr') +
      K.t(252, 156, '6 de 15', 'tf', 'start') + K.t(252, 180, '= 2/5', 'b tf', 'start'));
  };
  // La coma salta lugar por lugar y el exponente lleva la cuenta.
  const cientifica = (v, K) => {
    const sup = n => '⁰¹²³⁴⁵⁶⁷⁸⁹'[n], n = Math.round(7 - v.c), m = Math.round(v.d - 1);
    let h = K.t(170, 18, '7 200 000', 'ta');
    '7200000'.split('').forEach((d, i) => { h += K.f(v.h * 7 - i, K.r(46 + i * 36, 42, 32, 34, i ? 'fc' : 'fa', 6) + K.t(62 + i * 36, 65, d, 'b')); });
    for (let j = 0; j < 6; j++) { const x = 296 - j * 36; h += K.f(7 - v.c - j, `<path class="xl lg" d="M${x} 38 Q${x - 18} 22 ${x - 36} 38"/>`); }
    h += K.c(44 + v.c * 36, 80, 5, 'fF');
    const mant = String(7200000 / 10 ** n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    h += K.t(170, 108, `${n > 3 ? Number((7.2 * 10 ** (6 - n)).toFixed(1)) : mant} · 10${sup(n)}`, 'b ta');
    h += K.f(v.q, `<circle class="xl lf d" cx="80" cy="80" r="11"/>` + VV.chip(170, 132, 'adelante: entre 1 y 10', 'fg'));
    let g = '';
    '0003'.split('').forEach((d, i) => { g += K.r(100 + i * 36, 152, 32, 34, i === 3 ? 'fa' : 'fc', 6) + K.t(116 + i * 36, 175, d, 'b'); });
    g += K.c(98 + v.d * 36, 190, 5, 'fF') + K.t(170, 214, `${Number((0.003 * 10 ** m).toFixed(3))} · 10${m ? '⁻' + sup(m) : sup(0)}`, 'b tg');
    h += K.f(v.s, g);
    return h + K.f(v.m, K.t(170, 240, '10⁶ · 10² = 10⁸, porque 6 + 2 = 8', 'tf'));
  };
  // Dos conjuntos en un universo: se enciende la región de cada operación.
  const operaciones = (v, K) => {
    const T = 42.55, B = 157.45, zona = (f, cls, d) => K.f(f, `<path class="xf ${cls} sn" d="${d}"/>`);
    let h = K.r(14, 14, 312, 168, 'fn', 8) + K.t(28, 34, 'U', 'tm');
    h += zona(v.k, 'ff', 'M14 14 H326 V182 H14 Z M60 100 a70 70 0 1 0 140 0 a70 70 0 1 0 -140 0 Z').replace('class=', 'fill-rule="evenodd" class=');
    h += zona(v.a, 'fa', `M170 ${T} A70 70 0 1 0 170 ${B} A70 70 0 0 1 170 ${T} Z`) + zona(v.i, 'fg', `M170 ${T} A70 70 0 0 1 170 ${B} A70 70 0 0 1 170 ${T} Z`) +
      zona(v.b, 'fa', `M170 ${T} A70 70 0 1 1 170 ${B} A70 70 0 0 0 170 ${T} Z`);
    h += K.arc(130, 100, 70, 0, 360, 'la gr') + K.arc(210, 100, 70, 0, 360, 'lg gr') + K.t(66, 42, 'A', 'b ta') + K.t(272, 42, 'B', 'b tg');
    h += K.f(v.n, [[1, 104, 86], [2, 104, 126], [3, 170, 86], [4, 170, 126], [5, 240, 106], [6, 38, 164], [7, 304, 164]].map(([t, x, y]) => K.t(x, y, t, 'b')).join(''));
    return h + K.t(170, 206, v.t, 'ta');
  };
  // Cantan y bailan: la barra suma de más y se corre para contar una sola vez lo repetido.
  const union = (v, K) => {
    let h = K.f(v.l, `<path class="xf ff sn" d="M170 30.8 A56 56 0 0 1 170 109.2 A56 56 0 0 1 170 30.8 Z"/>`) + K.arc(130, 70, 56, 0, 360, 'la gr') + K.arc(210, 70, 56, 0, 360, 'lg gr');
    const p = (x, y, cls) => K.c(x, y, 5, cls);
    h += K.f(v.a, [[96, 52], [118, 52], [88, 74], [110, 74], [132, 74], [96, 96], [118, 96]].map(([x, y]) => p(x, y, 'fA')).join('') +
      [46, 58, 70, 82, 94].map(y => p(170, y, 'fF')).join('') + [[226, 52], [248, 64], [228, 88], [250, 90]].map(([x, y]) => p(x, y, 'fG')).join('') +
      K.t(46, 20, 'cantan: 12', 's ta') + K.t(296, 20, 'bailan: 9', 's tg'));
    h += K.f(v.l, K.t(170, 144, 'las dos: 5', 's tf'));
    const x = 190 - v.q * 65;
    h += K.f(v.d, K.r(34, 156, 156, 20, 'fa', 3) + K.r(x, 156, 117, 20, 'fg', 3) + K.r(125, 156, 65, 20, 'ff', 3) + K.r(x, 156, 65, 20, 'ff', 3) +
      K.t(170, 196, v.q > 0.5 ? `21 − 5 = 16 en alguno` : '12 + 9 = 21: sobran 5', 'ta'));
    return h + K.f(v.c, K.t(170, 220, '12 + 9 − 16 = 5 en las dos', 'tf'));
  };
  // Sucesión aritmética sobre la recta: saltos iguales de 6.
  const saltos = (v, K) => {
    const X = q => 20 + q * 5, n = Math.round(v.n);
    let h = K.t(170, 28, `saltos: ${n}`, 'b ta') + K.l(24, 100, 326, 100, 'lm');
    for (let i = 0; i <= 9; i++) {
      const x = X(4 + 6 * i), f = i ? c01(v.n - i + 1) : v.s;
      if (i) h += K.f(f, `<path class="xl lg" d="M${x - 30} 94 Q${x - 15} 62 ${x} 94"/>` + K.t(x - 15, 70, '+6', 's tg'));
      h += K.f(f, VV.punto(x, 100, 'fA', 5) + K.t(x, 122, 4 + 6 * i, 's')) + K.f(v.l * f, K.t(x, 142, i + 1, 's tm'));
    }
    h += K.f(v.l, K.t(170, 160, 'arriba el valor; abajo el lugar', 's tm'));
    return h + K.f(v.f, K.l(40, 172, 310, 172, 'lf gr') + K.l(40, 166, 40, 178, 'lf') + K.l(310, 166, 310, 178, 'lf') + K.t(170, 196, '4 + 9 · 6 = 4 + 54 = 58', 'b tf'));
  };
  // Barras de una sucesión: multiplicar por lo mismo, o ninguna de las dos.
  const razon = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.l(24, 170, 320, 170, 'lm');
    [v.a, v.b, v.c, v.d, v.e].forEach((q, i) => {
      const x = 34 + i * 60;
      const alto = Math.min(q * v.k, 126);
      if (q > 0.5) h += K.r(x, 170 - alto, 40, alto, i === 4 ? 'fg' : 'fa', Math.min(4, alto / 2)) + K.t(x + 20, 164 - alto, Math.round(q), 's');
    });
    (v.g || []).forEach((s, i) => { h += K.t(84 + i * 60, 190, s, 's tg'); });
    (v.r || []).forEach((s, i) => { h += K.t(84 + i * 60, 210, s, 's tf'); });
    return h;
  };

  xpLec('icf-ma-dispersion-1', [
    ['Regados o juntos',
      xpMira('dibujo', 'Empecemos por la idea: con el **mismo promedio**, los datos pueden estar juntos o **regados**.', { dib: datos, v: { s: 1, m: 0, c: 0, t: '' }, alto: 162 }, [
        ['Tres datos: cuatro, cinco y seis.', { m: 1 }],
        ['Ahora tres, cinco y siete: igual promedio.', { s: 2 }],
        ['Y uno, cinco y nueve: más regados.', { s: 4, t: 'mismo promedio, más dispersión' }],
        ['El rango mira solo los extremos.', {}, '$9 - 1 = 8$'],
        ['Hace falta mirar a todos los datos.', {}],
      ], 'Rango: el mayor menos el menor.'),
      xpHaz('fichas', 'Datos 2, 6, 7 y 13. Pon el promedio y el rango.', { slots: fila('promedio', 'rango'), fichas: ['7', '11', '6.5', '13', '28'], meta: ['7', '11'], alto: 96, pista: 'Suma y reparte; resta los extremos.' }, '$28 \\div 4 = 7$ y $13 - 2 = 11$.')],
    ['Varianza',
      xpMira('dibujo', 'Segunda idea: la **varianza** promedia los **cuadrados** de las desviaciones.', { dib: datos, v: { s: 2, m: 1, c: 0, t: '' }, alto: 162 }, [
        ['Las desviaciones son menos dos, cero y dos.', {}],
        ['Suman cero: por eso no sirven solas.', {}, '$-2 + 0 + 2 = 0$'],
        ['Se elevan al cuadrado.', { c: 1 }, '$4 + 0 + 4 = 8$'],
        ['Y esos cuadrados se promedian.', { t: 'varianza: 8 entre 3' }, '$8 \\div 3 \\approx 2.67$'],
        ['Más lejos, cuadrados más grandes.', { s: 3, t: 'varianza: 18 entre 3' }],
      ], 'Restar, elevar, promediar.'),
      xpHaz('fichas', 'Datos 4 y 10. Pon la suma de los cuadrados de las desviaciones y la varianza.', { slots: fila('suma', 'varianza'), fichas: ['18', '9', '6', '3', '36'], meta: ['18', '9'], alto: 96, pista: 'El promedio es 7: se apartan 3.' }, '$9 + 9 = 18$ y $18 \\div 2 = 9$.')],
    ['Desviación estándar',
      xpMira('dibujo', 'Tercera idea: la **desviación estándar** es la **raíz** de la varianza.', { dib: desviacion, v: { q: 0, off: 0, k: 1, c: 0, f: 0 }, alto: 214 }, [
        ['Vuelve a la unidad de los datos.', { q: 1 }],
        ['Correr los datos no los separa.', { off: 100 }],
        ['Multiplicar sí los separa.', { off: 0, k: 3 }],
        ['Sirve para saber quién es más regular.', { k: 1, q: 0, c: 1 }],
        ['No dice quién es mejor, sino más parejo.', { f: 1 }],
      ], 'Raíz de la varianza.'),
      xpHaz('hoja', 'Dos máquinas llenan botellas de 500 mL en promedio. Subraya la **más confiable**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Desviación de 1 mL'], ['Desviación de 12 mL'], ['Da igual: mismo promedio']], pista: 'Busca la que varía menos.' }, 'Varía menos: casi todas quedan cerca de 500.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'La varianza de unos tiempos (en s) es 36. Pon la desviación, y la desviación si todos tardan 4 s más.', { slots: fila('desviación', 'con 4 s más'), fichas: ['6', '6', '10', '18', '40'], meta: ['6', '6'], alto: 96, pista: 'Correr los datos no los separa.' }, '$\\sqrt{36} = 6$, y no cambia.')],
  ], 'Rango, cuadrados y raíz.');

  xpLec('icf-ma-dispersion-2', [
    ['Percentil',
      xpMira('dibujo', 'Empecemos por la idea: el **percentil** dice qué porcentaje queda **por debajo**.', { dib: percentil, v: { n: 0, b: 0, d: 0, p: 0, l: 0 }, alto: 246 }, [
        ['Doscientas personas hicieron una prueba.', { n: 40 }],
        ['Ciento cincuenta sacaron menos que Ana.', { b: 30 }],
        ['Se divide entre el total.', { d: 1 }],
        ['Ana está en el percentil 75.', { p: 1 }],
        ['No es su nota: es su lugar entre los demás.', { l: 1 }],
      ], 'Los de abajo entre el total.'),
      xpHaz('fichas', 'De 80 personas, 56 están por debajo. Pon el percentil y cuántas no están por debajo.', { slots: fila('percentil', 'no están'), fichas: ['70', '24', '56', '80', '30'], meta: ['70', '24'], alto: 96, pista: 'Divide 56 entre 80.' }, '$56 \\div 80 = 70\\%$ y $80 - 56 = 24$.')],
    ['La caja',
      xpMira('dibujo', 'Segunda idea: la caja parte los datos en **cuatro** grupos **iguales**.', { dib: caja, v: { k: 0, t: '' }, alto: 162 }, [
        ['Bigotes en uno y diez; caja de tres a ocho.', {}],
        ['La cuarta parte está hasta el primer corte.', { k: 1 }],
        ['La línea de adentro es la mediana.', { k: 2, t: 'mediana 5' }],
        ['La caja guarda la mitad central.', { k: 3, t: 'de 3 a 8: la mitad' }],
        ['Cada tramo tiene igual cantidad de datos.', { k: 4, t: 'tramo largo: más regados' }],
      ], 'Cuatro tramos, un cuarto en cada uno.'),
      xpHaz('fichas', 'Cuartiles 8, 11 y 20. Pon el largo de la caja y el porcentaje de datos hasta 11.', { slots: fila('caja', '%'), fichas: ['12', '50', '9', '25', '75'], meta: ['12', '50'], alto: 96, pista: '11 es la mediana.' }, '$20 - 8 = 12$ y la mitad queda hasta 11.')],
    ['Hallar los cortes',
      xpMira('dibujo', 'Tercera idea: se **ordena** y se busca el **medio** de cada mitad.', { dib: cuartiles, v: { n: 0, m: 0, a: 0, b: 0, c: 0 }, alto: 186 }, [
        ['Datos en orden: 2, 3, 5, 6, 9, 11 y 14.', { n: 7 }],
        ['El del medio es seis.', { m: 1 }],
        ['A la izquierda: 2, 3 y 5. Su medio es tres.', { a: 1 }],
        ['A la derecha: 9, 11 y 14. Su medio es once.', { b: 1 }],
        ['La caja mide ocho.', { c: 1 }, '$11 - 3 = 8$'],
      ], 'Ordenar, el medio y el medio de cada mitad.'),
      xpHaz('fichas', 'Datos: 1, 4, 4, 7, 8, 10 y 13. Pon el primer cuartil y la mediana.', { slots: fila('Q1', 'mediana'), fichas: ['4', '7', '8', '10', '1'], meta: ['4', '7'], alto: 96, pista: 'El del medio y el medio de los tres primeros.' }, 'El cuarto es 7; el medio de 1, 4 y 4 es 4.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'La caja de M va de 30 a 34; la de N, de 20 a 45. Subraya lo que se puede asegurar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['N tiene más datos'], ['La mitad central de M es más pareja'], ['M tiene mayor promedio']], pista: 'Compara el largo de las cajas.' }, 'La caja de M es más corta; lo demás no se sabe.')],
  ], 'Por debajo, cuatro tramos y el medio de cada mitad.');

  xpLec('icf-ma-dispersion-3', [
    ['La nube',
      xpMira('dibujo', 'Empecemos por la idea: en la **nube**, cada punto es un caso con **dos** datos.', { dib: nube, v: { s: 0.9, d: 0, l: 0, t: '' }, alto: 166 }, [
        ['Estos puntos suben de izquierda a derecha.', { t: 'correlación positiva' }],
        ['La línea de tendencia pasa por la mitad.', { l: 1 }],
        ['Si bajan, la correlación es negativa.', { s: -0.9, t: 'correlación negativa' }],
        ['Si no hay rumbo, casi no hay relación.', { s: 0, d: 1, l: 0, t: 'casi ninguna' }],
        ['Con la línea se puede predecir.', { s: 0.9, d: 0, l: 1, t: 'predecir' }],
      ], 'Sube, baja o no tiene rumbo.'),
      xpHaz('hoja', 'Subraya el par con correlación **negativa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Estudio y nota'], ['Velocidad y tiempo de viaje'], ['Estatura y talla de zapato']], pista: 'Una sube y la otra baja.' }, 'Más rápido, menos tiempo.')],
    ['Qué tan fuerte',
      xpMira('dibujo', 'Segunda idea: el **coeficiente** va de **−1 a 1**; cerca de los extremos es **fuerte**.', { dib: nube, v: { s: 1, d: -0.4, l: 1, t: 'r = 1' }, alto: 166 }, [
        ['Todos en línea y subiendo: uno.', {}],
        ['Algo regados: cerca de 0.9.', { d: 0.2, t: 'r ≈ 0.9' }],
        ['Muy regados: mucho más débil.', { s: 0.4, d: 0.6, t: 'r ≈ 0.3' }],
        ['En línea y bajando: menos uno.', { s: -1, d: -0.4, t: 'r = −1' }],
        ['El signo da el sentido, no la fuerza.', {}],
      ], 'Signo: sentido. Cercanía a 1 o −1: fuerza.'),
      xpHaz('hoja', 'Subraya la correlación **más fuerte**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['0.6'], ['0.1'], ['−0.92']], pista: 'No mires el signo: mira qué tan lejos está de 0.' }, '−0.92 está más cerca de −1.')],
    ['No es causa',
      xpMira('dibujo', 'Tercera idea: **ir juntas no es causar**.', { dib: causa, v: { a: 0, x: 0, l: 0, e: 0, z: 0 }, alto: 236 }, [
        ['Los días con más paraguas hay más choques.', { a: 1 }],
        ['Pero los paraguas no tienen la culpa.', { x: 1 }],
        ['Una tercera cosa mueve a las dos.', { l: 1 }],
        ['Un experimento cambia una sola cosa: paraguas en un día seco.', { e: 1 }],
        ['También puede ser pura casualidad.', { z: 1, e: 0, l: 0 }],
      ], 'Busca la tercera cosa.'),
      xpHaz('hoja', 'Los pueblos con más cigüeñas tienen más bebés. Subraya la mejor explicación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Los pueblos grandes tienen más techos y más familias'], ['Las cigüeñas traen bebés'], ['Los bebés atraen cigüeñas']], pista: '¿Qué hace aumentar las dos cosas?' }, 'El tamaño del pueblo explica las dos.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'La tendencia es y = 2x + 15. Pon lo que predice para x = 10 y el x en que predice 25.', { slots: fila('x = 10', 'y = 25'), fichas: ['35', '5', '25', '10', '65'], meta: ['35', '5'], alto: 96, pista: 'Reemplaza y después despeja.' }, '$20 + 15 = 35$ y $(25 - 15) \\div 2 = 5$.')],
  ], 'Rumbo, fuerza y cuidado con la causa.');

  xpLec('icf-ma-numeros-1', [
    ['El mismo número',
      xpMira('dibujo', 'Empecemos por la idea: una fracción, un decimal y un porcentaje pueden ser el **mismo** número.', { dib: mismo, v: { d: 0, m: 0, c: 0, u: 0, r: 0, t: '2/5' }, alto: 228 }, [
        ['Dos quintos son cuatro décimos.', { d: 1, t: '2/5 = 4/10' }],
        ['Es decir, cero punto cuatro.', { m: 1, t: '2/5 = 4/10 = 0.4' }],
        ['O cuarenta de cada cien.', { c: 1, t: '2/5 = 0.4 = 40 %' }],
        ['Un tercio se repite: es racional.', { u: 1 }],
        ['Este ni termina ni se repite.', { r: 1 }],
      ], 'La raya de la fracción es una división.'),
      xpHaz('fichas', 'Pon 9/20 como decimal y 0.08 como porcentaje.', { slots: fila('9/20', '0.08'), fichas: ['0.45', '8 %', '0.92', '80 %', '9.20'], meta: ['0.45', '8 %'], alto: 96, pista: 'Lleva 9/20 a denominador 100.' }, '$\\tfrac{45}{100}$ y $\\tfrac{8}{100}$.')],
    ['Sumar y multiplicar',
      xpMira('dibujo', 'Segunda idea: para **sumar** hacen falta partes **iguales**; para **multiplicar**, no.', { dib: partes, v: { p: 0, t: 0, s: 0, a: 0, r: 0 }, alto: 250 }, [
        ['Medios y quintos son de distinto tamaño.', { p: 1 }],
        ['Se pasan todos a décimos.', { t: 1 }],
        ['Y se suman: siete décimos.', { s: 1 }],
        ['«De» se vuelve multiplicación.', { a: 1 }],
        ['Se multiplica arriba y abajo.', { r: 1 }],
      ], 'Sumar: igualar partes. De: multiplicar.'),
      xpHaz('fichas', 'Pon 1/4 + 1/6, y 3/4 de 2/3.', { slots: fila('suma', 'de'), fichas: ['5/12', '1/2', '2/10', '5/7', '1/12'], meta: ['5/12', '1/2'], alto: 96, pista: 'Usa doceavos en la suma.' }, '$\\tfrac{3 + 2}{12}$ y $\\tfrac{6}{12}$.')],
    ['Notación científica',
      xpMira('dibujo', 'Tercera idea: un número **entre 1 y 10** por una **potencia de 10**.', { dib: cientifica, v: { h: 0, c: 7, q: 0, d: 1, s: 0, m: 0 }, alto: 250 }, [
        ['Siete millones doscientos mil.', { h: 1 }, '$7\\,200\\,000$'],
        ['El número queda entre uno y diez.', { q: 1 }],
        ['La coma corrió seis lugares.', { c: 1 }, '$7.2 \\cdot 10^6$'],
        ['Los pequeños llevan exponente negativo.', { s: 1, d: 4 }, '$0.003 = 3 \\cdot 10^{-3}$'],
        ['Al multiplicar, los exponentes se suman.', { m: 1 }, '$10^6 \\cdot 10^2 = 10^8$'],
      ], 'Grandes: positivo. Pequeños: negativo.'),
      xpHaz('fichas', 'Pon el exponente de 950 000 y el de 0.00095, con 9.5 adelante.', { slots: fila('950 000', '0.00095'), fichas: ['5', '−4', '4', '−5', '6'], meta: ['5', '−4'], alto: 96, pista: 'Cuenta los lugares que corre la coma.' }, '$9.5 \\cdot 10^5$ y $9.5 \\cdot 10^{-4}$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un libro de 2 · 10² hojas mide 2 · 10⁻² m de grueso. Subraya el grueso de cada hoja.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['10⁴ m'], ['10⁻⁴ m'], ['4 · 10⁰ m']], pista: 'Divide y resta los exponentes.' }, '$\\tfrac{2}{2} = 1$ y $-2 - 2 = -4$.')],
  ], 'El mismo número, partes iguales y potencias.');

  xpLec('icf-ma-numeros-2', [
    ['Cuatro zonas',
      xpMira('dibujo', 'Empecemos por la idea: con **dos** grupos hay **cuatro** zonas.', { dib: venn, v: { a: 0, b: 0, u: 0, t: '' }, alto: 172 }, [
        ['Veinte personas; diez en A y siete en B.', { t: '20 en total' }],
        ['Cuatro están en los dos: al centro.', { b: 1 }],
        ['Quedan seis solo en A y tres solo en B.', { a: 1 }, '$10 - 4 \\; y \\; 7 - 4$'],
        ['Los demás quedan afuera.', { u: 1 }, '$20 - 13 = 7$'],
        ['Se llena del centro hacia afuera.', { t: 'del centro hacia afuera' }],
      ], 'Centro, lunas y afuera.'),
      xpHaz('fichas', 'De 30: 18 en A, 14 en B y 8 en los dos. Pon solo A y los de afuera.', { slots: fila('solo A', 'afuera'), fichas: ['10', '6', '18', '8', '2'], meta: ['10', '6'], alto: 96, pista: 'Empieza por el centro.' }, '$18 - 8 = 10$; $30 - 24 = 6$.')],
    ['Operaciones',
      xpMira('dibujo', 'Segunda idea: **unión**, **intersección**, **diferencia** y **complemento**.', { dib: operaciones, v: { n: 0, a: 0, i: 0, b: 0, k: 0, t: '' }, alto: 214 }, [
        ['Dos conjuntos con elementos comunes.', { n: 1, t: 'A y B comparten el 3 y el 4' }],
        ['En alguno de los dos, sin repetir.', { a: 1, i: 1, b: 1, t: 'unión: {1, 2, 3, 4, 5}' }],
        ['En los dos a la vez.', { a: 0, b: 0, t: 'intersección: {3, 4}' }],
        ['En A, pero no en B.', { a: 1, i: 0, t: 'A − B: {1, 2}' }],
        ['Todo lo demás del universo.', { a: 0, k: 1, t: 'complemento de A: {5, 6, 7}' }],
      ], 'Alguno, los dos, uno y no el otro, lo demás.'),
      xpHaz('hoja', 'P = {a, e, o} y Q = {e, i}. Subraya **P − Q**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['{e}'], ['{i}'], ['{a, o}']], pista: 'Quita de P lo que también está en Q.' }, 'La e está en los dos: quedan a y o.')],
    ['Contar la unión',
      xpMira('dibujo', 'Tercera idea: al sumar, los **repetidos** se cuentan **dos** veces.', { dib: union, v: { a: 0, l: 0, d: 0, q: 0, c: 0 }, alto: 228 }, [
        ['Doce cantan y nueve bailan.', { a: 1 }],
        ['Cinco hacen las dos cosas.', { l: 1 }],
        ['Al sumar se contaron dos veces.', { d: 1 }, '$12 + 9 = 21$'],
        ['Se quitan una vez.', { q: 1 }, '$21 - 5 = 16$'],
        ['Con esa cuenta también se halla el cruce.', { c: 1 }, '$12 + 9 - 16 = 5$'],
      ], 'Sumar y quitar una vez lo repetido.'),
      xpHaz('fichas', 'En alguno hay 40; A tiene 25 y B, 23. Pon los de los dos y los de solo B.', { slots: fila('los dos', 'solo B'), fichas: ['8', '15', '48', '17', '23'], meta: ['8', '15'], alto: 96, pista: 'Suma y resta lo que pasa de 40.' }, '$48 - 40 = 8$ y $23 - 8 = 15$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'De 100 hogares, 70 tienen internet y 50 televisión por cable; 15 no tienen nada. Subraya cuántos tienen las dos.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['20'], ['35'], ['85']], pista: 'Quita primero los 15.' }, '$70 + 50 - 85 = 35$.')],
  ], 'Zonas, operaciones y repetidos.');

  xpLec('icf-ma-numeros-3', [
    ['Sumar lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: en la **aritmética** siempre se **suma** lo mismo.', { dib: saltos, v: { s: 0, n: 0, f: 0, l: 0 }, alto: 206 }, [
        ['Empieza en cuatro y suma seis.', { s: 1 }],
        ['El segundo es diez.', { n: 1 }],
        ['Al lugar diez se llega con nueve saltos.', { n: 9 }, '$9 \\cdot 6 = 54$'],
        ['Cuatro más 54 son 58.', { f: 1 }],
        ['Siempre un salto menos que el lugar.', { l: 1 }],
      ], 'Primero más (lugar − 1) saltos.'),
      xpHaz('fichas', '9, 13, 17… Pon el salto y el término del lugar 6.', { slots: fila('salto', 'lugar 6'), fichas: ['4', '29', '33', '24', '6'], meta: ['4', '29'], alto: 96, pista: 'Son cinco saltos.' }, '$9 + 5 \\cdot 4 = 29$.')],
    ['Multiplicar por lo mismo',
      xpMira('dibujo', 'Segunda idea: en la **geométrica** siempre se **multiplica** por lo mismo.', { dib: razon, v: { a: 0, b: 0, c: 0, d: 0, e: 0, k: 1.5, g: [], r: [], t: '' }, alto: 218 }, [
        ['Se divide uno entre el anterior: dos.', { a: 5, b: 10, c: 20, d: 40, g: ['× 2', '× 2', '× 2'], t: '5, 10, 20, 40' }],
        ['También puede ir bajando.', { a: 81, b: 27, c: 9, d: 3, g: ['× 1/3', '× 1/3', '× 1/3'], t: '81, 27, 9, 3' }],
        ['Cuatro pasos para el lugar cinco.', { a: 5, b: 10, c: 20, d: 40, e: 80, g: ['× 2', '× 2', '× 2', '× 2'], t: 'lugar 5: 5 · 2⁴ = 80' }],
        ['Los saltos crecen: no es ni una ni otra.', { a: 1, b: 3, c: 6, d: 10, e: 0, k: 10, g: ['+ 2', '+ 3', '+ 4'], t: '1, 3, 6, 10' }],
        ['Resta y divide para saber.', { r: ['× 3', '× 2', '× 1.67'] }],
      ], 'Primero por razón a la (lugar − 1).'),
      xpHaz('fichas', '2, 10, 50… Pon la razón y el lugar 5.', { slots: fila('razón', 'lugar 5'), fichas: ['5', '1250', '250', '8', '6250'], meta: ['5', '1250'], alto: 96, pista: 'Multiplica por 5 cuatro veces.' }, '$2 \\cdot 5^4 = 1\\,250$.')],
    ['El límite',
      xpMira('dibujo', 'Tercera idea: algunas sucesiones se **acercan** a un número sin pasarlo.', { dib: mitad, v: { n: 0, t: '' }, alto: 150 }, [
        ['Cada paso recorre la mitad de lo que falta.', {}],
        ['Primero se recorre la mitad.', { n: 1, t: '1/2' }, '$\\tfrac12$'],
        ['Luego van tres cuartos del camino.', { n: 2, t: '3/4' }],
        ['Luego van siete octavos del camino.', { n: 3, t: '7/8' }],
        ['Se acerca a uno todo lo que se quiera.', { n: 8, t: 'se acerca a 1' }],
      ], 'El límite es a donde se acerca.'),
      xpHaz('hoja', 'Subraya a qué se acerca 7 − 1/n.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['7'], ['6'], ['0']], pista: 'Piensa en un n enorme.' }, 'La fracción casi desaparece.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un remedio: 20 mg hoy y cada día la mitad. Subraya a cuánto se acerca el total.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['30 mg'], ['40 mg'], ['Crece sin parar']], pista: 'Siempre falta lo último que se tomó.' }, '$20 + 10 + 5 + \\ldots$ se acerca a 40.')],
  ], 'Sumar, multiplicar y acercarse.');
}
;
//#archivo js/explora-icf-ma-12-pasos.js
// Preicfes · Matemáticas, mundos 12 «Dispersión y Comparación» y 13 «Números y Sucesiones», paso a paso (spec
// 2026-11-28-preicfes-paso-a-paso): desde el promedio, la mediana, la fracción y el conjunto hasta lo que pregunta el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Ahorros de cuatro amigos (a, b, c, e, en miles); m enciende el promedio 5 y d las desviaciones.
  const ahorros = (v, K) => {
    const Y = q => 150 - q * 14;
    return [v.a, v.b, v.c, v.e].map((q, i) => {
      const x = 60 + i * 64;
      return K.r(x, Y(q), 36, q * 14, 'fa', 3) + K.t(x + 18, 168, String(Math.round(q)), 's tm') + K.f(v.d, K.l(x + 18, Y(q), x + 18, Y(5), 'lo gr'));
    }).join('') + K.l(40, 150, 320, 150, 'lm') + K.f(v.m, K.l(40, Y(5), 320, Y(5), 'lg d') + K.t(322, Y(5) + 4, '5', 's tg', 'start')) + K.t(170, 22, v.t || '', 'ta');
  };
  // Siete tiempos que se ordenan (o de 0 a 1); m resalta la mediana.
  const DES = [9, 3, 7, 1, 12, 5, 8], ORD = [...DES].sort((a, b) => a - b);
  const ordena = (v, K) => DES.map((n, i) => {
    const x = K.lerp(40 + i * 43, 40 + ORD.indexOf(n) * 43, v.o);
    return K.r(x - 16, 50, 32, 32, v.m && n === 7 ? 'fg' : 'fc', 4) + K.t(x, 72, n, 'b');
  }).join('') + K.f(v.m, K.t(169, 110, 'mediana: 7', 's tg')) + K.t(170, 128, v.t || '', 'ta');
  // Dos cajas sobre una recta de 0 a 12: A (2, 4, 6, 7, 10) y B (3, 5, 8, 11, 12).
  const cajas = (v, K) => {
    const X = x => 30 + x * 23, una = (q, y, cls) => K.l(X(q[0]), y + 12, X(q[4]), y + 12, 'gr') + K.r(X(q[1]), y, X(q[3]) - X(q[1]), 24, cls, 2) +
      K.f(v.m, K.l(X(q[2]), y, X(q[2]), y + 24, 'lo gr'));
    let h = K.l(30, 140, 310, 140, 'lm');
    for (let i = 0; i <= 12; i += 2) h += K.t(X(i), 158, i, 's tm');
    return h + una([2, 4, 6, 7, 10], 40, 'fa') + una([3, 5, 8, 11, 12], 90, 'fg') + K.t(16, 57, 'A', 'b ta') + K.t(16, 107, 'B', 'b tg') +
      K.f(v.q, K.l(X(8), 82, X(12), 82, 'lg gr') + K.t(X(10), 78, 'la mitad de B', 's tg')) + K.f(v.l, K.t(170, 22, 'caja más larga: más regados', 's')) + K.t(170, 176, v.t || '', 'ta');
  };
  // Horas de estudio y puntaje: aparecen n puntos; l guía de Ana; r tendencia; o un punto raro; e predicción lejana.
  const PT = [[1, 30], [2, 40], [3, 42], [4, 55], [5, 58], [6, 70]];
  const nube = (v, K) => {
    const X = x => 50 + x * 36, Y = y => 160 - y * 1.8;
    let h = K.l(40, 160, 320, 160, 'lm') + K.l(40, 20, 40, 160, 'lm') + K.t(318, 176, 'horas', 's tm', 'end') + K.t(46, 18, 'puntaje', 's tm', 'start');
    for (let i = 1; i <= 6; i++) h += K.t(X(i), 176, i, 's tm');
    h += K.f(v.r, K.l(X(0.6), Y(26.8), X(6.4), Y(73.2), 'lg d'));
    h += K.f(v.e, K.l(X(6.4), Y(73.2), X(7.4), Y(81.2), 'lo d') + K.t(X(7.4), Y(81.2) + 24, '¿?', 'b', 'end'));
    h += PT.slice(0, Math.round(v.n)).map(([x, y]) => K.c(X(x), Y(y), 5, 'fa')).join('');
    h += K.f(v.l, K.l(X(2), Y(40), X(2), 160, 'lg d') + K.l(40, Y(40), X(2), Y(40), 'lg d') + K.t(X(2) + 8, Y(40) - 6, 'Ana (2, 40)', 's', 'start'));
    return h + K.f(v.o, K.c(X(5.5), Y(22), 6, 'fF') + K.t(X(5.5) - 10, Y(22) + 4, 'raro', 's', 'end'));
  };
  // Barra partida en d pedazos iguales, con n pintados.
  const barra = (v, K) => {
    const d = Math.round(v.d), w = 260 / d;
    let h = '';
    for (let i = 0; i < d; i++) h += K.r(40 + i * w, 50, w - 3, 40, i < Math.round(v.n) ? 'fa' : 'fc', 3);
    return h + K.t(170, 124, v.t || '', 'ta');
  };
  // Un conjunto: e pone a martes y miércoles adentro; f pone el lunes afuera.
  const conjunto = (v, K) => K.r(16, 8, 308, 140, 'fn', 6) + K.c(130, 80, 62, 'fa') + K.t(312, 28, 'días de la semana', 's tm', 'end') + K.t(130, 32, 'empiezan por m', 's ta') +
    K.f(v.e, K.t(130, 76, 'martes', 'b') + K.t(130, 100, 'miércoles', 'b')) + K.f(v.f, K.t(260, 90, 'lunes', 'b')) + K.t(170, 170, v.t || '', 'ta');
  // Venn de fútbol (F) y baloncesto (B) en un grupo de 40.
  const venn = (v, K) => K.r(16, 8, 308, 130, 'fn', 6) + K.c(134, 73, 52, 'fa') + K.c(206, 73, 52, 'fg') + K.t(80, 28, 'F', 'b ta') + K.t(262, 28, 'B', 'b tg') +
    K.f(v.b, K.t(170, 78, '7', 'b')) + K.f(v.a, K.t(112, 78, '11', 'b')) + K.f(v.c, K.t(228, 78, '8', 'b')) + K.f(v.u, K.t(300, 128, '14', 'b')) + K.t(170, 160, v.t || '', 'ta');
  // Cuatro diagramas de teatro (T) y canto (C); n: rótulo de cada uno.
  const DG = [[[45, 40, 22], [115, 40, 22]], [[80, 44, 16], [80, 40, 34]], [[80, 40, 34], [80, 44, 16]], [[64, 40, 26], [100, 40, 26]]];
  const diagramas = (v, K) => DG.map((cs, i) => {
    const ox = 14 + (i % 2) * 166, oy = 8 + Math.floor(i / 2) * 92;
    const [t, c] = cs, nt = i === 2 ? 'C' : 'T';
    return K.r(ox, oy, 156, 84, (v.n || [])[i] === 'sirve' ? 'fg' : 'fn', 6) + K.t(ox + 14, oy + 22, 'ABCD'[i], 'b') + K.t(ox + 150, oy + 18, (v.n || [])[i] || '', 's tm', 'end') +
      (i === 1 ? K.c(ox + c[0], oy + c[1] + 4, c[2], 'fg') + K.c(ox + t[0], oy + t[1] + 4, t[2], 'fa') : i === 2 ? K.c(ox + t[0], oy + t[1] + 4, t[2], 'fa') + K.c(ox + c[0], oy + c[1] + 4, c[2], 'fg')
        : K.c(ox + t[0], oy + t[1] + 4, t[2], 'fa') + K.c(ox + c[0], oy + c[1] + 4, c[2], 'fg')) +
      (i === 1 ? K.t(ox + 80, oy + 52, 'T', 's') + K.t(ox + 80, oy + 24, 'C', 's') : i === 2 ? K.t(ox + 80, oy + 52, 'C', 's') + K.t(ox + 80, oy + 24, 'T', 's')
        : K.t(ox + t[0] - (i === 3 ? 10 : 0), oy + 48, nt, 's') + K.t(ox + c[0] + (i === 3 ? 10 : 0), oy + 48, 'C', 's'));
  }).join('') + K.t(170, 196, v.t || '', 'ta');
  // n cuadrados hechos con palillos.
  const palillos = (v, K) => {
    const n = Math.round(v.n), x0 = 40, y0 = 40, s = 44;
    let h = '';
    for (let k = 0; k <= n; k++) h += K.l(x0 + k * s, y0, x0 + k * s, y0 + s, 'la gr');
    for (let k = 0; k < n; k++) h += K.l(x0 + k * s, y0, x0 + (k + 1) * s, y0, 'la gr') + K.l(x0 + k * s, y0 + s, x0 + (k + 1) * s, y0 + s, 'la gr');
    return h + K.t(170, 124, v.t || '', 'ta');
  };
  // Dos grupos con el mismo rango: puntos apilados sobre dos rectas.
  const engano = (v, K) => {
    const X = x => 20 + x * 32, L = [[76, [[2, 0], [5, 0], [5, 1], [5, 2], [8, 0]], 'fA'], [176, [[2, 0], [2, 1], [5, 0], [8, 0], [8, 1]], 'fG']];
    let h = K.f(v.p, K.l(X(5), 24, X(5), 80, 'lm d') + K.l(X(5), 124, X(5), 180, 'lm d') + K.t(X(5), 16, 'promedio 5', 's tm'));
    L.forEach(([y, d, tono], g) => {
      h += K.l(X(1), y, X(9), y, 'lm') + K.t(20, y - 8, 'AB'[g], g ? 'b tg' : 'b ta');
      d.forEach(([x, k], i) => { h += K.f(v.d * 5 - i, K.c(X(x), y - 11 - k * 15, 6.5, tono)); });
      h += K.f(v.r, K.l(X(2), y + 12, X(8), y + 12, 'lf gr') + K.l(X(2), y + 6, X(2), y + 18, 'lf') + K.l(X(8), y + 6, X(8), y + 18, 'lf') + K.t(X(3.5), y + 30, 'rango 6', 's tf'));
    });
    h += K.f(v.a, `<ellipse class="xl la d" cx="${X(5)}" cy="50" rx="16" ry="28"/>` + K.t(322, 46, 'apretado', 's ta', 'end'));
    h += K.f(v.b, VV.flecha(X(5) - 6, 136, X(2) + 6, 136, 'lg gr', { fluye: true }) + VV.flecha(X(5) + 6, 136, X(8) - 6, 136, 'lg gr', { fluye: true }) +
      K.t(X(3.5), 129, '3', 's tg') + K.t(X(6.5), 129, '3', 's tg') + K.t(322, 130, 'regado', 's tg', 'end'));
    h += K.f(v.e, K.t(322, 106, 'desviación ≈ 1.9', 's ta', 'end') + K.t(322, 206, 'desviación ≈ 2.7', 's tg', 'end'));
    return h + K.f(v.m, K.t(170, 228, 'B está más disperso', 'tg'));
  };
  // 3/8, 0.4 y 35 %: cada uno como barra y todos sobre la misma recta.
  const comparar = (v, K) => {
    let h = K.f(v.a, VV.barra(20, 28, 300, 14, 0.375 * v.a, 'fA', '3/8 = 3 ÷ 8', '0.<tspan>375</tspan>')) +
      K.f(v.b, VV.barra(20, 70, 300, 14, 0.4 * v.b, 'fG', '0.4', '0.<tspan>400</tspan>')) + K.f(v.c, VV.barra(20, 112, 300, 14, 0.35 * v.c, 'fF', '35 % = 35 ÷ 100', '0.<tspan>350</tspan>'));
    const X = x => 40 + (x - 0.3) * 1733;
    h += K.f(v.o, K.l(24, 176, 320, 176, 'lm') + [0.3, 0.35, 0.4, 0.45].map(x => K.l(X(x), 171, X(x), 181, 'lm') + K.t(X(x), 198, x.toFixed(2), 's tm')).join('') +
      [[0.35, '35 %', 'fF', 'tf'], [0.375, '3/8', 'fA', 'ta'], [0.4, '0.4', 'fG', 'tg']].map(([x, s, f, c]) => VV.punto(X(K.lerp(0.3, x, v.o)), 176, f, 6) + K.t(X(x), 156, s, 's ' + c)).join(''));
    return h + K.f(v.t, VV.flecha(X(0.375), 226, X(0.375), 206, 'la') + VV.chip(X(0.375), 240, 'queda en medio', 'fa'));
  };
  // Diez términos en barras: el décimo solo, o todos emparejados en cinco columnas de 24.
  const parejas = (v, K) => {
    const X = i => 22 + i * 30, A = i => (3 + 2 * i) * 5, p = v.p;
    let h = K.t(170, 20, p > 0.5 ? 'cinco parejas de 24' : '3, 5, 7… cada vez 2 más', 'tm') + K.l(14, 170, 326, 170, 'lm');
    for (let i = 0; i < 10; i++) {
      const arriba = i > 4, j = arriba ? 9 - i : i, x = K.lerp(X(i), X(j), p), pie = arriba ? 170 - p * A(j) : 170;
      const tono = i === 9 && v.t > 0.5 ? 'ff' : arriba && p > 0.5 ? 'fg' : i === 9 && v.k > 0.5 ? 'fg' : v.s > 0.5 ? 'fa' : 'fc';
      h += K.f(v.n - i, K.r(x, pie - A(i), 22, A(i), tono, 3) + K.f(1 - 20 * p, K.t(x + 11, pie - A(i) - 6, 3 + 2 * i, i === 9 && v.k > 0.5 ? 'b tg' : 's')));
    }
    for (let j = 0; j < 5; j++) h += K.f(4 * p - 3, K.t(X(j) + 11, 44, '24', 's tg'));
    h += K.f(4 * p - 3, K.t(248, 108, '5 · 24', 'b ta') + K.t(248, 134, '= 120', 'b ta'));
    h += K.f(v.k * (1 - v.t), K.t(170, 196, 'término 10: 3 + 9 · 2 = 21', 'tg'));
    return h + K.f(2 * v.t - 1, K.t(170, 196, 'término 10: 21, pero la suma: 120', 'tf'));
  };

  xpAmplia('icf-ma-dispersion-1', {
    conecta: 'icf-ma-datos-2',
    desde: [
      ['Desde cero: qué tan lejos del promedio',
        xpMira('dibujo', 'Antes de la varianza: la **desviación** de un dato es cuánto se aleja del **promedio**.', { dib: ahorros, v: { a: 2, b: 4, c: 6, e: 8, m: 0, d: 0, t: '' }, alto: 180 }, [
          ['En «Promedio, mediana y moda» viste que el promedio reparte todo en partes iguales.', {}],
          ['Cuatro amigos ahorraron 2, 4, 6 y 8 mil.', { t: 'ahorros en miles' }],
          ['Si lo juntan y lo reparten igual, cada uno tendría cinco.', { m: 1, t: 'promedio: 5' }, '$20 \\div 4 = 5$'],
          ['La desviación de cada dato es lo que le falta o le sobra para llegar al promedio.', { d: 1 }],
          ['El de 2 queda a tres por debajo; el de 8, a tres por encima.', { t: 'se alejan 3, 1, 1 y 3' }],
          ['La dispersión dice qué tan lejos quedan, en general, del promedio.', {}],
        ], 'Desviación: distancia de un dato al promedio.'),
        xpHaz('fichas', 'Datos: 10, 12, 14 y 16. Pon el promedio y cuánto se aleja de él el 10.', { slots: fila('promedio', 'se aleja'), fichas: ['13', '3', '6', '12', '52'], meta: ['13', '3'], alto: 96, pista: 'Suma, reparte entre 4 y luego resta.' }, '$52 \\div 4 = 13$ y $13 - 10 = 3$.')],
    ],
    despues: [
      ['Más difícil: el rango engaña',
        xpMira('dibujo', 'El **rango** solo mira los dos extremos. Dos grupos pueden tener el mismo rango y estar regados de forma muy distinta.', { dib: engano, v: { d: 0, p: 0, r: 0, a: 0, b: 0, m: 0, e: 0 }, alto: 236 }, [
          ['Los dos grupos van de dos a ocho y su promedio es cinco.', { d: 1, p: 1, r: 1 }, '$25 \\div 5 = 5$'],
          ['En A, tres datos están justo en el promedio.', { a: 1 }],
          ['En B, cuatro datos están a tres de distancia.', { b: 1 }],
          ['B está más disperso aunque el rango sea igual.', { m: 1 }],
          ['Por eso la desviación estándar mira a todos los datos.', { e: 1 }],
        ], 'El rango mira dos datos; la desviación mira a todos.'),
        xpHaz('hoja', 'Los tres grupos tienen promedio 7. Subraya el de **mayor** desviación estándar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['7, 7, 7, 7'], ['4, 6, 8, 10'], ['1, 7, 7, 13']], pista: 'Mira qué tan lejos del 7 quedan los datos, y cuánto pesan los lejanos.' }, 'Se alejan 6, 0, 0 y 6: sus cuadrados suman 72.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos atletas tienen el mismo promedio, 12.0 s, en 100 m. La desviación de Juan es 0.2 s y la de Pedro, 0.9 s. ¿Qué conclusión es válida?', { letras: ['A', 'B', 'C', 'D'], paras: [['Juan es más rápido.'], ['Los tiempos de Juan son más parejos.'], ['Pedro corrió más carreras.'], ['Pedro siempre corre más lento.']] }, [
        ['La desviación dice qué tan parejos son, no quién gana.', {}],
        ['Con el mismo promedio, ninguno es más rápido en general.', { luz: [0], nota: { 0: 'no lo dice' } }],
        ['La desviación no cuenta cuántas carreras hubo.', { luz: [2], nota: { 2: 'no lo dice' } }],
        ['«Siempre» es un absoluto que los datos no permiten.', { luz: [3], nota: { 3: 'absoluto' } }],
        ['Menor desviación: tiempos más parecidos entre sí. Sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Menor desviación es más parejo, no mejor ni más rápido.'),
      xpHaz('hoja', 'Dos panaderías venden en promedio 50 panes al día; la desviación de A es 4 y la de B, 15. Subraya la conclusión válida.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['A vende más panes.'], ['B nunca vende 50 panes.'], ['Las ventas de A cambian menos de un día a otro.'], ['B tiene más clientes.']], pista: 'La desviación mide cuánto cambian los datos, no cuánto se vende.' }, 'Desviación 4 frente a 15: A es más estable.')],
    cierre: 'La dispersión mide qué tan lejos del promedio quedan los datos; menor desviación es más parejo, no mejor.',
  });

  xpAmplia('icf-ma-dispersion-2', {
    conecta: 'icf-ma-datos-2',
    desde: [
      ['Desde cero: ordenar y el del medio',
        xpMira('dibujo', 'Percentiles y cajas se construyen con una sola idea: **ordenar** los datos y buscar el **del medio**.', { dib: ordena, v: { o: 0, m: 0, t: '' }, alto: 140 }, [
          ['En «Promedio, mediana y moda» viste que la mediana es el dato del medio.', {}],
          ['Siete tiempos de llegada, en minutos, en desorden.', { t: 'en desorden' }],
          ['Primero se ordenan de menor a mayor.', { o: 1, t: 'en orden' }],
          ['El del medio deja tres a cada lado: es siete.', { m: 1, t: 'tres a cada lado' }],
          ['Con un número par de datos, se promedian los dos del centro.', { t: 'par: promedio de los dos centrales' }],
        ], 'Ordena; la mediana deja la misma cantidad de datos a cada lado.'),
        xpHaz('fichas', 'Datos: 6, 2, 9, 4, 11, 7. Pon los dos del centro y la mediana.', { slots: fila('centro 1', 'centro 2', 'mediana'), fichas: ['6', '7', '6.5', '4', '9'], meta: ['6', '7', '6.5'], alto: 96, pista: 'Ordena primero; con seis datos, el medio queda entre el tercero y el cuarto.' }, '2, 4, 6, 7, 9, 11: la mediana es $\\tfrac{6 + 7}{2} = 6.5$.')],
    ],
    despues: [
      ['Más difícil: comparar dos cajas',
        xpMira('dibujo', 'El examen pone **dos cajas** juntas y pide comparar. Cada caja tiene un cuarto de los datos en cada tramo.', { dib: cajas, v: { m: 0, q: 0, l: 0, t: '' }, alto: 184 }, [
          ['La línea de adentro es la mediana: seis en A y ocho en B.', { m: 1 }],
          ['La mediana no es el promedio: el promedio puede ser otro.', { t: 'mediana no es promedio' }],
          ['En B, la mitad de los datos pasa de ocho; en A, menos de la cuarta parte.', { q: 1 }],
          ['Una caja más larga indica datos más regados, no más datos.', { l: 1 }],
          ['Las dos pueden tener la misma cantidad de datos.', { t: 'mismo número de datos' }],
        ], 'La caja muestra dónde está cada cuarto, no cuántos datos hay.'),
        xpHaz('hoja', 'Una caja tiene mínimo 10, cuartiles 20, 25 y 30, y máximo 50. Subraya qué parte de los datos está entre 20 y 30.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['25 %'], ['50 %'], ['75 %']], pista: 'Entre el primer y el tercer cuartil está la caja.' }, 'La caja guarda la mitad central: dos cuartos.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En una prueba de 400 estudiantes, Sara quedó en el percentil 90. ¿Qué afirmación es correcta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sara sacó 90 puntos.'], ['Sara respondió bien el 90 % de las preguntas.'], ['Unos 360 estudiantes sacaron menos que Sara.'], ['Solo 10 estudiantes sacaron más que Sara.']] }, [
        ['El percentil es un lugar en la fila, no una nota.', {}],
        ['Esta toma el 90 como puntaje.', { luz: [0], nota: { 0: 'no es nota' } }],
        ['Esta lo toma como el porcentaje de preguntas buenas.', { luz: [1], nota: { 1: 'no es aciertos' } }],
        ['Esta confunde el 10 % con 10 personas: serían cuarenta.', { luz: [3], nota: { 3: '10 % no es 10' } }, '$0.10 \\cdot 400 = 40$'],
        ['El 90 % de 400 son 360 por debajo: sirve.', { luz: [2], nota: { 2: 'sirve' } }, '$0.9 \\cdot 400 = 360$'],
      ], 'Percentil p: el p % de los datos queda por debajo.'),
      xpHaz('hoja', 'De 250 aspirantes, Tomás quedó en el percentil 60. Subraya la afirmación correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Tomás sacó 60 puntos.'], ['Unos 150 aspirantes sacaron menos que Tomás.'], ['60 aspirantes sacaron más que él.'], ['Tomás acertó el 60 % de la prueba.']], pista: 'El percentil dice qué parte de los aspirantes quedó por debajo.' }, '$0.6 \\cdot 250 = 150$ por debajo.')],
    cierre: 'Ordena y busca el medio; la caja parte en cuartos y el percentil es un lugar en la fila, no una nota.',
  });

  xpAmplia('icf-ma-dispersion-3', {
    conecta: 'icf-ma-lineal-1',
    desde: [
      ['Desde cero: un punto por persona',
        xpMira('dibujo', 'Un **diagrama de dispersión** pone un punto por cada caso, con **dos** datos: uno en cada eje.', { dib: nube, v: { n: 0, l: 0, r: 0, o: 0, e: 0 }, alto: 184 }, [
          ['En «Pendiente como razón de cambio» viste que una recta que sube tiene pendiente positiva.', {}],
          ['Aquí cada punto es una persona: horas de estudio y puntaje.', { n: 1 }],
          ['Ana estudió dos horas y sacó 40: su punto va en (2, 40).', { n: 2, l: 1 }],
          ['Con más personas aparece una nube de puntos.', { n: 6, l: 0 }],
          ['Si la nube sube, a más horas suele haber más puntaje.', { r: 1 }],
        ], 'Cada punto es un caso con dos datos; la nube muestra cómo van juntos.'),
        xpHaz('hoja', 'Cada punto es un día: temperatura y helados vendidos. La nube sube. Subraya lo que se puede leer.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Los días más calientes suelen venderse más helados.'], ['Cada grado más vende exactamente 10 helados más.'], ['El calor no tiene relación con los helados.']], pista: 'Una nube que sube dice «suele», no «exactamente».' }, 'Una nube que sube: correlación positiva.')],
    ],
    despues: [
      ['Más difícil: el punto raro y predecir lejos',
        xpMira('dibujo', 'Dos trampas: un **punto raro** que cambia la lectura y **predecir** muy lejos de los datos medidos.', { dib: nube, v: { n: 6, l: 0, r: 1, o: 0, e: 0 }, alto: 184 }, [
          ['Esta nube sube con claridad.', {}],
          ['Aparece un punto raro: mucho estudio y poco puntaje.', { o: 1 }],
          ['Debilita la correlación, pero no la vuelve negativa.', {}],
          ['Otra trampa: alargar la línea muy lejos de los datos.', { e: 1 }],
          ['Con datos de 1 a 6 horas, predecir para 20 horas no es confiable.', {}],
        ], 'Un punto raro debilita; predecir fuera de los datos no es confiable.'),
        xpHaz('hoja', 'Con niños de 2 a 10 años, la línea es estatura = 6 · edad + 80, en cm. Subraya la predicción **menos** confiable.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['A los 5 años: 110 cm'], ['A los 8 años: 128 cm'], ['A los 40 años: 320 cm']], pista: 'Busca la edad que queda fuera de los datos medidos.' }, 'Los 40 años están lejos de los datos: nadie mide 3.2 m.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En 30 ciudades, donde hay más bibliotecas hay menos delitos (r = −0.7). ¿Qué conclusión se apoya en los datos?', { letras: ['A', 'B', 'C', 'D'], paras: [['Construir bibliotecas baja los delitos.'], ['Hay una relación negativa y bastante fuerte entre las dos.'], ['No hay relación porque r es negativo.'], ['Toda ciudad con muchas bibliotecas tiene pocos delitos.']] }, [
        ['Los datos muestran que van juntas, no que una cause la otra.', {}],
        ['Esta afirma una causa: haría falta un experimento.', { luz: [0], nota: { 0: 'causa' } }],
        ['Esta lee el signo como si no hubiera relación.', { luz: [2], nota: { 2: 'signo' } }],
        ['Esta generaliza a todas: una correlación admite excepciones.', { luz: [3], nota: { 3: 'absoluto' } }],
        ['Negativa y bastante fuerte, sin hablar de causa: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Correlación dice sentido y fuerza; nunca causa ni «todos».'),
      xpHaz('hoja', 'En 50 familias, las que tienen más carros gastan más en comida (r = 0.6). Subraya la conclusión que se apoya en los datos.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Comprar un carro hace gastar más en comida.'], ['Las familias con más carros suelen gastar más en comida.'], ['No hay relación: 0.6 está lejos de 1.'], ['Toda familia con dos carros gasta más que una con uno.']], pista: 'Descarta las que hablan de causa, de siempre o de ninguna relación.' }, 'Positiva y moderada: «suelen», sin causa.')],
    cierre: 'Cada punto es un caso; la nube dice si van juntas y qué tan fuerte, pero ir juntas no es causar.',
  });

  xpAmplia('icf-ma-numeros-1', {
    conecta: 'icf-ma-proporcion-2',
    desde: [
      ['Desde cero: qué es una fracción',
        xpMira('dibujo', 'Una **fracción** parte un entero en pedazos iguales y toma algunos.', { dib: barra, v: { d: 5, n: 0, t: '' }, alto: 136 }, [
          ['En «Porcentajes y cambios» viste que el 25 % es la cuarta parte.', {}],
          ['El de abajo, el denominador, dice en cuántos pedazos iguales se parte.', { t: 'denominador: 5 pedazos' }],
          ['El de arriba, el numerador, dice cuántos pedazos se toman.', { n: 3, t: '3/5' }],
          ['La raya es una división: tres entre cinco da 0.6.', { t: '3/5 = 0.6' }, '$3 \\div 5 = 0.6$'],
          ['Y 0.6 es lo mismo que 60 de cada 100: el 60 %.', { t: '3/5 = 0.6 = 60 %' }],
        ], 'Abajo, en cuántas partes; arriba, cuántas se toman.'),
        xpHaz('fichas', 'Una barra está partida en 8 pedazos iguales y se pintan 2. Pon la fracción simplificada y su decimal.', { slots: fila('fracción', 'decimal'), fichas: ['1/4', '0.25', '1/8', '0.28', '4/2'], meta: ['1/4', '0.25'], alto: 96, pista: 'Dos de ocho es lo mismo que una de cuatro.' }, '$\\tfrac{2}{8} = \\tfrac{1}{4} = 0.25$.')],
    ],
    despues: [
      ['Más difícil: comparar formas distintas',
        xpMira('dibujo', 'Para comparar números escritos de distinta forma, se pasan **todos a decimal**. ¿Cuál es mayor: 3/8, 0.4 o 35 %?', { dib: comparar, v: { a: 0, b: 0, c: 0, o: 0, t: 0 }, alto: 254 }, [
          ['Tres octavos es tres entre ocho.', { a: 1 }, '$3 \\div 8 = 0.375$'],
          ['Al decimal se le agregan ceros para comparar cifra por cifra.', { b: 1 }],
          ['El porcentaje se divide entre cien.', { c: 1 }],
          ['Ya en decimales, se ordenan sin problema.', { o: 1 }],
          ['Trampa: creer que 3/8 es grande porque el ocho es grande.', { t: 1 }],
        ], 'Todo a decimal, con las mismas cifras, y después se compara.'),
        xpHaz('fichas', 'Pon el **mayor** y el **menor** de: 2/3, 0.6 y 65 %.', { slots: fila('mayor', 'menor'), fichas: ['2/3', '0.6', '65 %'], meta: ['2/3', '0.6'], alto: 96, pista: 'Pasa todos a decimal: 2 entre 3 da 0.666…' }, '0.666…, 0.6 y 0.65.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una célula mide $2 \\cdot 10^{-5}$ m y un grano de arena, $5 \\cdot 10^{-4}$ m. ¿Cuántas veces más grande es el grano?', { letras: ['A', 'B', 'C', 'D'], paras: [['2.5 veces'], ['25 veces'], ['250 veces'], ['0.04 veces']] }, [
        ['Cuántas veces más grande: se divide el grande entre el pequeño.', {}, '$\\tfrac{5 \\cdot 10^{-4}}{2 \\cdot 10^{-5}}$'],
        ['Los números de adelante: cinco entre dos es 2.5.', {}],
        ['Las potencias se restan: menos cuatro menos menos cinco es uno.', {}, '$10^{-4 - (-5)} = 10^1$'],
        ['Esta olvidó la potencia de diez.', { luz: [0], nota: { 0: 'sin la potencia' } }],
        ['Esta dividió al revés: daría menos de uno.', { luz: [3], nota: { 3: 'al revés' } }],
        ['2.5 por 10 da 25: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Divide los números de adelante y resta los exponentes.'),
      xpHaz('hoja', 'Un glóbulo rojo mide $8 \\cdot 10^{-6}$ m y una hormiga, $4 \\cdot 10^{-3}$ m. Subraya cuántas veces más larga es la hormiga.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['50 veces'], ['500 veces'], ['5 000 veces'], ['0.002 veces']], pista: 'Divide los números de adelante y resta los exponentes; 4 entre 8 da 0.5.' }, '$0.5 \\cdot 10^{3} = 500$.')],
    cierre: 'Fracción, decimal y porcentaje son el mismo número; para comparar, a decimal; en potencias, resta exponentes.',
  });

  xpAmplia('icf-ma-numeros-2', {
    conecta: 'icf-ma-azar-4',
    desde: [
      ['Desde cero: qué es un conjunto',
        xpMira('dibujo', 'Un **conjunto** es una colección bien definida: se sabe con seguridad quién está y quién no.', { dib: conjunto, v: { e: 0, f: 0, t: '' }, alto: 180 }, [
          ['En «Tablas y eventos dependientes» contaste casos en una tabla de dos entradas.', {}],
          ['Ejemplo: los días de la semana que empiezan por m.', { t: 'el rectángulo es el universo' }],
          ['Martes y miércoles cumplen: son sus elementos y van adentro.', { e: 1, t: 'elementos: adentro' }],
          ['El lunes no empieza por m: queda afuera, pero en el universo.', { f: 1, t: 'el resto: afuera' }],
          ['«Los días bonitos» no sería un conjunto: depende del gusto.', { t: 'bien definido: sin gustos' }],
        ], 'Conjunto: se sabe quién está; el rectángulo es el universo.'),
        xpHaz('hoja', 'Subraya la colección que **sí** es un conjunto bien definido.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Las canciones bonitas'], ['Los números pares menores que 10'], ['Las personas altas del barrio']], pista: 'Busca la que no depende del gusto de cada quien.' }, '{2, 4, 6, 8}: no hay duda de quién está.')],
    ],
    despues: [
      ['Más difícil: «juega fútbol» no es «solo fútbol»',
        xpMira('dibujo', 'De 40 estudiantes, 18 juegan fútbol, 15 baloncesto y 7 los dos. Las palabras **solo** y **ninguno** mandan.', { dib: venn, v: { a: 0, b: 0, c: 0, u: 0, t: '' }, alto: 172 }, [
          ['«Juegan fútbol» incluye a los que también juegan baloncesto.', { t: '18 incluye a los 7' }],
          ['Siete juegan los dos: van al centro.', { b: 1, t: 'centro: 7' }],
          ['Solo fútbol: dieciocho menos siete, once.', { a: 1, t: 'solo F: 11' }, '$18 - 7 = 11$'],
          ['Solo baloncesto: quince menos siete, ocho.', { c: 1, t: 'solo B: 8' }, '$15 - 7 = 8$'],
          ['Ninguno: cuarenta menos los que están adentro.', { u: 1, t: 'ninguno: 14' }, '$40 - 26 = 14$'],
          ['Trampa: restar 18 y 15 de 40 sin quitar el cruce.', {}, '$40 - 33 = 7$'],
        ], 'Llena el centro primero; «solo» resta el cruce.'),
        xpHaz('fichas', 'De 50 personas, 30 leen noticias en el celular, 25 en papel y 12 de las dos formas. Pon solo papel y ninguna.', { slots: fila('solo papel', 'ninguna'), fichas: ['13', '7', '25', '12', '5'], meta: ['13', '7'], alto: 96, pista: 'Empieza por el centro, 12, y después cuenta los de adentro.' }, '$25 - 12 = 13$; adentro hay 43 y $50 - 43 = 7$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('dibujo', 'Todos los que hacen teatro (T) también cantan (C), pero algunos que cantan no hacen teatro. ¿Qué diagrama lo representa?', { dib: diagramas, v: { n: ['', '', '', ''], t: '' }, alto: 200 }, [
        ['«Todos los de teatro cantan»: nadie de teatro queda fuera de canto.', { t: 'T no se sale de C' }],
        ['Separados diría que nadie hace las dos cosas.', { n: ['nadie ambas', '', '', ''] }],
        ['Aquí canto está dentro de teatro: está invertido.', { n: ['nadie ambas', '', 'invertido', ''] }],
        ['Al cruzarse, queda gente de teatro que no canta.', { n: ['nadie ambas', '', 'invertido', 'T sobra'] }],
        ['Teatro dentro de canto, y canto con gente de sobra: sirve.', { n: ['nadie ambas', 'sirve', 'invertido', 'T sobra'] }],
      ], '«Todos los A son B»: el círculo de A va dentro del de B.'),
      xpHaz('hoja', 'Todas las aves tienen plumas y ningún reptil tiene plumas. Subraya cómo quedan los conjuntos de reptiles (R) y aves (A).', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['R y A se cruzan.'], ['R queda dentro de A.'], ['R y A quedan separados.'], ['A queda dentro de R.']], pista: 'Si un reptil no tiene plumas, ¿puede ser ave?' }, 'Ningún reptil es ave: no se tocan.')],
    cierre: 'Un conjunto deja claro quién está; llena el diagrama del centro hacia afuera y lee bien «todos» y «solo».',
  });

  xpAmplia('icf-ma-numeros-3', {
    conecta: 'icf-ma-curvas-2',
    desde: [
      ['Desde cero: una lista con lugares',
        xpMira('dibujo', 'Una **sucesión** es una lista en orden: primero, segundo, tercero… Cada lugar tiene su número.', { dib: palillos, v: { n: 0, t: '' }, alto: 136 }, [
          ['En «Exponenciales y logarítmicas» viste cantidades que se multiplican paso a paso.', {}],
          ['Con palillos, un cuadrado usa cuatro.', { n: 1, t: 'lugar 1: 4 palillos' }],
          ['Dos cuadrados pegados usan siete: el lado del medio se comparte.', { n: 2, t: '4, 7' }],
          ['Tres usan diez: cada cuadrado nuevo suma tres.', { n: 3, t: '4, 7, 10' }],
          ['Para el lugar n: uno más tres por n.', { n: 4, t: 'lugar n: 1 + 3n' }, '$1 + 3 \\cdot 4 = 13$'],
        ], 'La regla del lugar n permite saltar a cualquier término.'),
        xpHaz('fichas', 'Con la regla 1 + 3n, pon cuántos palillos usan 10 cuadrados y cuántos cuadrados se hacen con 61 palillos.', { slots: fila('10 cuadrados', 'con 61'), fichas: ['31', '20', '30', '21', '40'], meta: ['31', '20'], alto: 96, pista: 'Reemplaza n = 10; para 61, quita uno y divide entre tres.' }, '$1 + 30 = 31$ y $(61 - 1) \\div 3 = 20$.')],
    ],
    despues: [
      ['Más difícil: término o suma',
        xpMira('dibujo', 'El examen distingue **el término** de un lugar y **la suma** de varios. Sucesión 3, 5, 7…', { dib: parejas, v: { n: 0, k: 0, s: 0, p: 0, t: 0 }, alto: 206 }, [
          ['La sucesión 3, 5, 7… suma dos cada vez.', { n: 10 }],
          ['El término diez está a nueve saltos del tres.', { k: 1 }, '$3 + 9 \\cdot 2 = 21$'],
          ['La suma de los diez primeros junta todos los términos.', { k: 0, s: 1 }],
          ['Se emparejan primero y último: cinco parejas de 24.', { p: 1 }, '$5 \\cdot 24 = 120$'],
          ['Trampa: responder 21 cuando piden la suma.', { k: 1, t: 1 }],
        ], 'Término: un lugar. Suma: todos hasta ese lugar.'),
        xpHaz('fichas', '2, 6, 10, 14… Pon el término 8 y la suma de los 8 primeros.', { slots: fila('término 8', 'suma de 8'), fichas: ['30', '128', '32', '34', '256'], meta: ['30', '128'], alto: 96, pista: 'Siete saltos de 4; luego empareja el primero con el último.' }, '$2 + 7 \\cdot 4 = 30$ y $4 \\cdot 32 = 128$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tira de papel de 2 m se dobla por la mitad una y otra vez. ¿Qué afirmación sobre su largo es correcta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Tras el tercer doblez mide 0.5 m.'], ['Su largo se acerca a 0.'], ['Pierde 0.5 m en cada doblez.'], ['Tras 4 dobleces mide 0.']] }, [
        ['Cada doblez multiplica el largo por un medio: 1, 0.5, 0.25…', {}, '$2 \\cdot \\tfrac{1}{2} = 1$'],
        ['Esta cuenta un doblez de menos: 0.5 m es tras el segundo.', { luz: [0], nota: { 0: 'un paso menos' } }],
        ['Esta resta siempre lo mismo: sería aritmética.', { luz: [2], nota: { 2: 'resta' } }],
        ['Esta dice que llega a cero: solo se acerca.', { luz: [3], nota: { 3: 'no llega' } }],
        ['El largo se achica sin fin hacia cero: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Multiplicar por menos de 1 acerca a cero sin llegar.'),
      xpHaz('hoja', 'Un tanque pierde la mitad de su agua cada semana; hoy tiene 80 litros. Subraya la afirmación correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['En 2 semanas tiene 40 litros.'], ['Cada semana pierde 40 litros.'], ['El agua se acerca a 0 sin llegar a 0.'], ['En 4 semanas queda vacío.']], pista: 'Escribe 80, 40, 20, 10… y mira qué hace la lista.' }, '80, 40, 20, 10, 5… cada vez la mitad.')],
    cierre: 'Una sucesión es una lista con lugares: halla la regla, separa término de suma y mira a qué se acerca.',
  });
}
;
//#archivo js/explora-det-icf-lc-argumento.js
// Lecciones muy detalladas del mundo «icf-lc-argumento» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-lc-comparar.js
// Lecciones muy detalladas del mundo «icf-lc-comparar» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-lc-discontinuo.js
// Lecciones muy detalladas del mundo «icf-lc-discontinuo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-lc-evalua.js
// Lecciones muy detalladas del mundo «icf-lc-evalua» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-lc-filosofico.js
// Lecciones muy detalladas del mundo «icf-lc-filosofico» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-lc-inferir.js
// Lecciones muy detalladas del mundo «icf-lc-inferir» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-lc-literario.js
// Lecciones muy detalladas del mundo «icf-lc-literario» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-argumenta.js
// Lecciones muy detalladas del mundo «icf-ma-argumenta» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-azar.js
// Lecciones muy detalladas del mundo «icf-ma-azar» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mez = (a, b, t) => a + (b - a) * clip(t);
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  // El rótulo de una casilla en TeX: el «por», el «entre», el «menos» y el tanto por ciento salen del texto.
  const tx = t => `$\\text{${t.replace(/%/g, '\\%').replace(/·/g, '}\\cdot\\text{').replace(/÷/g, '}\\div\\text{').replace(/−/g, '}-\\text{')}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([t, r]) => ({ tex: tx(t), r })), fichas, pista }, idea);
  const toca = (texto, opciones, bien, pista, idea) =>
    xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, opciones.length), meta: bien, paras: opciones.map(o => [o]), pista }, idea);
  // Fichas con los casilleros en una sola fila.
  const enFila = (texto, rotulos, fichas, meta, pista, idea) => {
    const n = rotulos.length, w = Math.min(92, Math.floor(340 / n) - 8);
    return xpHaz('fichas', texto, { slots: rotulos.map((et, i) => ({ x: 340 * (i + 0.5) / n, y: 36, w, et })), fichas, meta, alto: 80, pista }, idea);
  };
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Renglones de una solución: [rótulo, cuenta, color]; aparecen de a uno (f = cuántos se ven).
  const tablero = filas => (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.r(10, 32, 320, filas.length * 40 + 4, 'fn d', 10);
    filas.forEach(([rot, cuenta, tono], i) => {
      const y = 38 + i * 40;
      h += K.f(clip(v.f - i), caja(K, 16, y, 96, 32, rot, 'fc', 's') + caja(K, 118, y, 206, 32, cuenta, tono || 'fa'));
    });
    return h + K.t(170, filas.length * 40 + 60, v.r, 'tg');
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h;
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), {});
  // Puestos en fila: rótulo arriba y, al llegar su turno (k), cuántas opciones tiene cada uno.
  const puestos = (rotulos, nums) => (v, K) => {
    const n = rotulos.length, w = Math.min(64, (324 - (n - 1) * 5) / n), x0 = 170 - (n * w + (n - 1) * 5) / 2;
    let h = '';
    rotulos.forEach((r, i) => {
      const x = x0 + i * (w + 5);
      h += K.t(x + w / 2, 26, r, 's tm') + K.r(x, 36, w, 48, 'fc', 8) + K.f(clip(v.k - i), K.r(x, 36, w, 48, 'fa', 8) + K.t(x + w / 2, 67, nums[i], 'b'));
      if (i) h += K.f(clip(v.k - i), K.t(x - 2.5, 104, '·', 'b tg'));
    });
    return h + K.t(170, 132, v.r, 'b') + K.t(170, 160, v.s, 's tg');
  };
  // Tres casillas de una clave: rótulo, lo que cabe y cuántas opciones son.
  const clave = (rotulos, dentro, nums, ri = -1) => (v, K) => {
    let h = '';
    [20, 128, 236].forEach((x, i) => {
      const f = [v.a, v.b, v.c][i], n = i === ri && v.rep > 0.5 ? nums[0] : nums[i];
      h += K.t(x + 42, 22, rotulos[i], 's tm') + K.r(x, 32, 84, 40, 'fc', 8) + K.f(v.ej, K.t(x + 42, 57, dentro[i], ''));
      h += K.f(f, K.r(x + 20, 80, 44, 32, i === 2 ? 'fg' : 'fa', 8) + K.t(x + 42, 102, n, 'b'));
    });
    h += K.f(v.b, K.t(116, 102, '·', 'b tg')) + K.f(v.c, K.t(224, 102, '·', 'b tg'));
    let d = '';
    for (let i = 0; i < 10; i++) d += K.r(22 + i * 30, 124, 26, 28, 'fa', 6) + K.t(35 + i * 30, 143, i, 's');
    return h + K.f(v.d, d) + K.t(170, 180, v.r, 'tg') + K.t(170, 206, v.s, 's tm');
  };

  // ============================================================================================ 1 · sumar o multiplicar
  const signos1 = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    ['banano', 'pera', 'uva', 'galleta', 'galleta'].forEach((n, i) => {
      const x = [12, 76, 140, 214, 278][i];
      h += K.f(i < 3 ? v.a : v.b, caja(K, x, 36, 56, 34, n, i < 3 ? 'fa' : 'fg', 's'));
    });
    h += K.f(v.q, K.l(282, 72, 330, 34, 'lf gr'));
    for (let g = 0; g < 3; g++) h += K.f(v.g, K.r(44 + g * 90, 86, 72, 34, 'fc', 12) + K.c(66 + g * 90, 103, 9, 'fA') + K.c(94 + g * 90, 103, 9, 'fA'));
    return h + K.t(170, 154, v.r, 'b') + K.t(170, 182, v.n, 's tg');
  };
  const helado = (v, K) => {
    let h = caja(K, 10, 14, 78, 36, '4 sabores', 'fa', 's') + caja(K, 104, 14, 78, 36, '2 tamaños', 'fa', 's') + caja(K, 198, 14, 78, 36, v.s > 0.5 ? '5 salsas' : '? salsas', 'fg', 's');
    h += K.t(96, 38, '·', 'b') + K.t(190, 38, '·', 'b') + K.f(v.tot, K.t(308, 38, '= 40', 'b'));
    for (let f = 0; f < 5; f++) for (let c = 0; c < 8; c++) {
      h += K.f(f ? clip(v.k - f) : v.a, K.r(66 + c * 26, 64 + f * 24, 22, 18, f ? 'fg' : 'fa', 4));
    }
    return h + K.t(170, 208, v.r, 'tg');
  };
  const cosas = (v, K) => {
    let h = K.t(87, 20, 'las dos cosas: ·', 's to') + K.t(253, 20, 'una sola: +', 's tg');
    h += K.l(170, 30, 170, 156, 'lm d');
    h += K.f(v.a, caja(K, 6, 32, 156, 34, 'buñuelo y café', 'fo', 's'));
    h += K.f(v.b, caja(K, 178, 32, 156, 34, 'buñuelo o café: uno', 'fg', 's'));
    h += K.f(v.c, caja(K, 6, 74, 156, 34, 'cine hoy y río mañana', 'fo', 's'));
    h += K.f(v.d, caja(K, 6, 116, 156, 34, 'libro, lápiz y regla', 'fo', 's'));
    return h + K.t(170, 186, v.r, 'tg');
  };
  const caminos = (v, K) => {
    let h = '';
    [-16, 0, 16].forEach(d => { h += K.f(v.a, K.pl([[40, 108], [105, 82 + d], [170, 62]], 'la')); });
    [-26, -13, 0, 13, 26].forEach(d => { h += K.f(v.b, K.pl([[170, 62], [235, 86 + d], [300, 108]], 'lg')); });
    [150, 170].forEach(y => { h += K.f(v.d, K.pl([[40, 108], [95, y], [245, y], [300, 108]], 'lf')); });
    h += K.c(40, 108, 9, 'fA') + K.c(170, 62, 9, 'fG') + K.c(300, 108, 9, 'fF');
    h += K.t(26, 88, 'casa', 's') + K.t(170, 24, 'parque', 's') + K.t(308, 136, 'estadio', 's');
    h += K.f(v.a, K.t(82, 46, '3 calles', 's ta')) + K.f(v.b, K.t(272, 46, '5 calles', 's tg')) + K.f(v.d, K.t(170, 190, '2 avenidas directas', 's tf'));
    return h + K.t(170, 216, v.r, 'tg');
  };
  const claveRST = clave(['letra', 'otra letra', 'número'], ['R a V', 'R a V', '1 a 3'], ['5', '4', '3'], 1);
  const clavePar = clave(['rueda 1', 'rueda 2', 'rueda 3'], ['1 a 8', '1 a 8', 'solo pares'], ['8', '8', '4']);
  const luces = (v, K) => {
    const n = Math.max(1, ent(v.n)), m = 2 ** n;
    let h = '';
    for (let j = 0; j < n; j++) h += K.c(170 - (n - 1) * 17 + j * 34, 36, 12, 'fG');
    h += K.t(16, 20, `luces: ${n}`, 's tm', 'start');
    for (let i = 0; i < m; i++) {
      const x = 40 + (i % 4) * 68, y = 60 + Math.floor(i / 4) * 24;
      h += K.r(x, y, 58, 20, 'fc', 6);
      for (let j = 0; j < n; j++) h += K.c(x + 9 + j * 13, y + 10, 5, (i >> j) & 1 ? 'fG' : 'fn');
    }
    return h + K.t(170, 180, v.r, 'b') + K.t(170, 210, v.s, 's tg');
  };
  const soloLuces = (v, K) => {
    const n = ent(v.n);
    let h = K.t(170, 24, 'meta: 128 maneras', 'tg');
    for (let j = 0; j < n; j++) h += K.c(170 - (n - 1) * 17 + j * 34, 62, 13, 'fG') + K.r(163 - (n - 1) * 17 + j * 34, 76, 14, 10, 'fc', 2);
    return h;
  };
  const siNo = (v, K) => {
    let h = K.t(170, 22, 'dos preguntas de sí o no', 'ta');
    ['sí, sí', 'sí, no', 'no, sí', 'no, no'].forEach((s, i) => {
      const x = 10 + i * 82;
      h += caja(K, x, 44, 74, 42, s, 'fc') + (i < 3 ? K.f(v.al, caja(K, x, 44, 74, 42, s, 'fo')) : K.f(v.nin, caja(K, x, 44, 74, 42, s, 'ff')));
    });
    h += K.f(v.al, K.t(133, 112, 'al menos un sí: 3', 's to')) + K.f(v.nin, K.t(293, 112, 'ningún sí: 1', 's tf'));
    return h + K.t(170, 146, v.r, 'b') + K.t(170, 176, v.s, 's tg');
  };

  xpDetalla('icf-ma-azar-1', {
    antes: [
      ['Desde cero: casos y signos',
        mira('Empecemos desde cero. **Contar casos** es averiguar de cuántas **maneras distintas** puede pasar algo. Para eso hay unos **signos**.',
          signos1, { a: 0, b: 0, g: 0, q: 0, t: 'cada manera distinta es un caso', r: '', n: '' }, 196, [
            ['Un caso es una de las maneras distintas en que puede pasar algo.', {}],
            ['Con 3 frutas, escoger una puede pasar de 3 maneras: son 3 casos.', { a: 1, t: '3 frutas: 3 casos' }],
            ['El signo + se lee «más» y junta: 3 frutas más 2 galletas son 5 cosas.', { b: 1, t: 'juntar', r: '3 + 2 = 5', n: '+ se lee «más»' }, '$3 + 2 = 5$'],
            ['El punto · se lee «por». Quiere decir grupos iguales: 3 grupos de 2.', { g: 1, t: '3 grupos de 2', r: '3 · 2 = 6', n: '· se lee «por»' }, '$3 \\cdot 2 = 6$'],
            ['El signo − se lee «menos» y quita: de 5 cosas, si quitas 1, quedan 4.', { g: 0, q: 1, t: 'quitar 1', r: '5 − 1 = 4', n: '− se lee «menos»' }, '$5 - 1 = 4$'],
            ['El signo ÷ se lee «entre» y deshace el «por»: 6 entre 3 grupos da 2.', { q: 0, g: 1, t: 'repartir', r: '6 ÷ 3 = 2', n: '÷ se lee «entre»' }, '$6 \\div 3 = 2$'],
            ['El signo = se lee «es igual a»: los dos lados valen lo mismo.', { t: 'los dos lados valen igual', r: '3 · 2 = 6', n: '= se lee «es igual a»' }],
          ], 'Más junta, por repite grupos, menos quita, entre reparte e igual dice que dos cosas valen lo mismo.'),
        casillas('Calcula cada cuenta.', [['5 + 8', '13'], ['5 · 8', '40'], ['40 ÷ 5', '8']], ['40', '3', '13', '45', '8'],
          'Más junta los dos números, por repite grupos y entre reparte en partes iguales.', '5 + 8 = 13, 5 · 8 = 40 y 40 ÷ 5 = 8.')],
    ],
    luego: {
      'Y multiplica': [['Paso a paso: el número que falta',
        mira('Un helado lleva **sabor, tamaño y salsa**. Con 4 sabores y 2 tamaños salen **40** helados. ¿Cuántas **salsas** hay?',
          helado, { a: 0, k: 1, s: 0, tot: 0, r: 'tres decisiones seguidas' }, 224, [
            ['Armar el helado son tres decisiones, y todas se hacen: se multiplica.', {}],
            ['Primero lo que ya se sabe: 4 sabores por 2 tamaños son 8 parejas.', { a: 1, r: '4 · 2 = 8' }, '$4 \\cdot 2 = 8$'],
            ['El problema dice que en total salen 40 helados distintos.', { tot: 1, r: 'en total: 40 helados' }],
            ['Cada salsa repite las 8 parejas una vez más: aquí van dos tandas.', { k: 2, r: 'una tanda de 8 por cada salsa' }],
            ['Falta el número que por 8 da 40. Se halla dividiendo: 40 entre 8.', { r: '8 · ? = 40' }, '$40 \\div 8 = 5$'],
            ['Caben justo 5 tandas: hay 5 salsas.', { k: 5, s: 1, r: '40 ÷ 8 = 5 salsas' }],
            ['Comprueba multiplicando las tres decisiones: 4 por 2 por 5 son 40.', { r: '4 · 2 · 5 = 40' }, '$4 \\cdot 2 \\cdot 5 = 40$'],
          ], 'Multiplica lo que conoces y divide el total entre ese resultado: sale la decisión que falta.'),
        enFila('Una bicicleta lleva **5** colores, **3** sillas y varios tipos de llanta: hay **45** modelos. Pon colores por sillas y las llantas.',
          ['color · silla', 'llantas'], ['8', '3', '40', '15', '5'], ['15', '3'],
          'Primero multiplica lo que conoces. Luego busca el número que por ese resultado da el total.', '$5 \\cdot 3 = 15$ y $45 \\div 15 = 3$.')],
      ],
      'O suma': [
        ['Paso a paso: ¿una cosa o varias?',
          mira('Antes de hacer la cuenta, lee la situación y pregunta: ¿al final hago **las dos cosas** o escojo **una sola**?',
            cosas, { a: 0, b: 0, c: 0, d: 0, r: '¿las dos o una sola?' }, 196, [
              ['La clave no está en los números, sino en lo que se hace con ellos.', {}],
              ['Llevarse un buñuelo y un café son dos elecciones: se multiplica.', { a: 1, r: 'dos elecciones: ·' }],
              ['Pedir un solo producto, buñuelo o café, es una elección: se suma.', { b: 1, r: 'una elección: +' }],
              ['Si pasan en días distintos, igual son dos elecciones: se multiplica.', { c: 1, r: 'dos días, dos elecciones' }],
              ['Tres elecciones seguidas también se multiplican, una tras otra.', { d: 1, r: 'tres elecciones: · y ·' }],
              ['No cuentes cuántas cosas se nombran: cuenta con cuántas te quedas.', { r: '¿con cuántas me quedo?' }],
            ], 'Si se hacen todas las elecciones, se multiplica; si se toma una sola entre varios grupos, se suma.'),
          toca('Toca las **dos** situaciones en que los números se **multiplican**.',
            ['Donar un solo juguete: un balón o un trompo', 'Elegir una camiseta y unos tenis', 'Pedir una sola bebida: un jugo o una gaseosa', 'Ir al museo temprano y al parque en la tarde'],
            [1, 3], 'En dos de ellas al final se tienen dos cosas o se hacen dos planes.', 'Camiseta y tenis, museo y parque: dos elecciones en cada una.')],
        ['Paso a paso: caminos con paradas',
          mira('Un viaje puede tener **tramos**: pedazos de camino que se recorren uno después del otro. ¿Cuántas maneras hay de llegar?',
            caminos, { a: 0, b: 0, d: 0, r: 'de la casa al estadio' }, 224, [
              ['Hay que ir de la casa al estadio. En la mitad queda un parque.', {}],
              ['De la casa al parque hay 3 calles. Del parque al estadio, 5.', { a: 1, b: 1, r: 'dos tramos seguidos' }],
              ['Pasando por el parque se hacen los dos tramos: 3 por 5 son 15.', { r: 'por el parque: 3 · 5 = 15' }, '$3 \\cdot 5 = 15$'],
              ['También hay 2 avenidas que van directo, sin pasar por el parque.', { d: 1, r: 'directo: 2' }],
              ['En un viaje se va por el parque o directo, no por ambos: se suma.', { r: 'uno u otro: se suma' }],
              ['En total hay 15 más 2: 17 maneras de llegar.', { r: '15 + 2 = 17 maneras' }, '$15 + 2 = 17$'],
            ], 'Tramos seguidos se multiplican; caminos entre los que se escoge se suman.'),
          enFila('Del colegio a la biblioteca: pasando por la plaza hay **4** calles y luego **3**; directo hay **6**. Pon cada cantidad y el total.',
            ['por la plaza', 'directo', 'en total'], ['7', '6', '72', '18', '12', '13'], ['12', '6', '18'],
            'Por la plaza se recorren los dos tramos. Al final escoges un lado u otro.', '$4 \\cdot 3 = 12$, directo 6 y $12 + 6 = 18$.')],
        ['Paso a paso: casillas sin repetir',
          mira('Una **clave** se cuenta casilla por casilla: se escribe cuántas opciones caben en cada una y luego se **multiplica**.',
            claveRST, { a: 0, b: 0, c: 0, d: 0, ej: 0, rep: 0, r: 'una casilla por cada decisión', s: '' }, 218, [
              ['Cada casilla de la clave es una decisión, y todas se llenan.', {}],
              ['Dígitos son los signos 0, 1, 2 y así hasta 9. Con el cero son diez.', { d: 1, r: 'del 0 al 9 hay 10 dígitos' }],
              ['Ejemplo: dos letras distintas entre R, S, T, U y V, y un número del 1 al 3.', { d: 0, ej: 1, r: 'qué cabe en cada casilla' }],
              ['En la primera caben 5 letras. «Distintas» prohíbe repetir: en la segunda quedan 4.', { a: 1, b: 1, r: 'primero 5 y después 4' }],
              ['El número no choca con las letras: tiene sus 3 opciones.', { c: 1, r: 'número: 3' }],
              ['Se multiplican las tres casillas: 5 por 4 por 3 son 60 claves.', { r: '5 · 4 · 3 = 60 claves' }, '$5 \\cdot 4 \\cdot 3 = 60$'],
              ['Si dijera «se pueden repetir», la segunda tendría otra vez 5.', { rep: 1, r: 'repitiendo: 5 en la segunda', s: 'lee si deja repetir' }],
            ], 'Una casilla por decisión; sin repetir, la siguiente casilla del mismo tipo tiene una opción menos.'),
          enFila('Un casillero usa dos letras **distintas** entre M, N, P, Q, R, S y T, y un número del 1 al 4. Pon cada casilla y el total.',
            ['letra', 'otra', 'número', 'claves'], ['196', '6', '4', '17', '168', '7', '49'], ['7', '6', '4', '168'],
            'Cuenta las letras de la lista. La segunda no puede copiar a la primera; el número va aparte.', '$7 \\cdot 6 \\cdot 4 = 168$ claves.')],
        ['Paso a paso: duplicar y duplicar',
          mira('Cada **luz** puede estar prendida o apagada. ¿De cuántas maneras puede quedar un grupo de luces?',
            luces, { n: 1, r: '1 luz: 2 maneras', s: 'prendida o apagada' }, 224, [
              ['Con una sola luz hay 2 maneras: apagada o prendida.', {}],
              ['Con dos luces, cada estado de una va con cada estado de la otra.', { n: 2, r: '2 · 2 = 4', s: '4 maneras' }, '$2 \\cdot 2 = 4$'],
              ['Con tres, las 4 de antes salen con la nueva apagada y con ella prendida.', { n: 3, r: '2 · 2 · 2 = 8', s: '8 maneras' }, '$4 \\cdot 2 = 8$'],
              ['Cada luz nueva duplica, o sea multiplica por 2, lo que había.', { s: 'cada luz: el doble' }],
              ['2 · 2 · 2 se escribe corto 2³. El numerito dice cuántos doses se multiplican.', { r: '2³ = 8', s: '2³ es 2 · 2 · 2' }, '$2^3 = 8$'],
              ['Al revés: si hay 16 maneras, se multiplicaron cuatro doses. Son 4 luces.', { n: 4, r: '2⁴ = 16: son 4 luces', s: '2 · 2 · 2 · 2 = 16' }, '$2^4 = 16$'],
            ], 'Para saber cuántas luces hay, multiplica doses hasta llegar al total y cuenta cuántos usaste.'),
          xpHaz('dibujo', 'Un tablero de luces puede quedar de **128** maneras. Mueve el control hasta las **luces** que tiene.',
            { dib: soloLuces, v: { n: 1 }, metas: { n: 7 }, alto: 172, manijas: [{ k: 'n', min: 1, max: 9, paso: 1, et: 'luces' }],
              dice: () => 'Cada luz nueva duplica las maneras.', pista: 'Empieza en 2 con una luz y ve doblando; cuenta las luces que gastas hasta la meta.' },
            'Siete doses multiplicados dan 128: son 7 luces.')],
        ['Paso a paso: una casilla con regla',
          mira('A veces **una casilla** trae su propia regla. Esa casilla pierde opciones y las demás quedan **igual**.',
            clavePar, { a: 0, b: 0, c: 0, d: 0, ej: 0, rep: 0, r: 'tres ruedas con números', s: '' }, 218, [
              ['Un candado tiene tres ruedas con los números del 1 al 8.', { ej: 1 }],
              ['La regla de este candado: la última rueda solo acepta números pares.', { r: 'la regla es de la última', s: 'pares: 2, 4, 6 y 8' }],
              ['La primera y la segunda no tienen regla: cada una tiene 8 opciones.', { a: 1, b: 1, r: 'sin regla: 8 y 8' }],
              ['La última se queda con 2, 4, 6 y 8: son 4 opciones.', { c: 1, r: 'con regla: 4' }],
              ['Se permite repetir, así que usar un número no le quita nada a otra rueda.', { r: 'repetir permitido', s: 'no se resta nada más' }],
              ['Se multiplica rueda por rueda: 8 por 8 por 4 son 256 claves.', { r: '8 · 8 · 4 = 256 claves' }, '$8 \\cdot 8 \\cdot 4 = 256$'],
              ['Otra regla común, «no puede ser 0», quita una sola opción a esa casilla.', { s: '«no puede ser 0»: una menos' }],
            ], 'Primero mira qué casilla tiene regla, cuenta sus opciones y después multiplica todas.'),
          casillas('Dos ruedas del 1 al 7, se puede repetir, y la **segunda** solo acepta **impares**. Completa.',
            [['opciones de la primera', '7'], ['opciones de la segunda', '4'], ['claves en total', '28']], ['4', '49', '28', '3', '7', '11'],
            'Cuenta los impares uno por uno: 1, 3 y los que siguen. La primera rueda no tiene regla.', 'La segunda tiene 1, 3, 5 y 7: $7 \\cdot 4 = 28$.')],
      ],
      'Más difícil: al menos uno': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes al contar casos. Míralos despacio.',
          errores, cuatro([['sumar dos elecciones', 'multiplicarlas'], ['repetir si es distinto', 'quitar esa opción'], ['sumar y no restar', 'quitar los de ambos'], ['pasar del total', 'revisar el doble']]), 196, [
            ['Error 1: sumar cuando se hacen dos elecciones. Ahí se multiplica.', { f1: 1 }],
            ['Error 2: contar igual las casillas cuando el enunciado dice «distintos».', { f2: 1 }],
            ['Error 3: sumar dos grupos sin restar a quienes están en los dos.', { f3: 1 }],
            ['Error 4: dar un resultado mayor que todo lo que había. Algo se contó dos veces.', { f4: 1 }],
            ['Con las cifras 1, 2, 3 y 4, dos distintas dan 4 por 3: son 12 y no 16.', {}, '$4 \\cdot 3 = 12$'],
            ['Si dos grupos comparten gente, resta los repetidos una sola vez.', {}],
          ], 'Revisa si son dos elecciones o una, si se puede repetir y si alguien quedó contado dos veces.'),
        casillas('De **45** clientes, **28** compraron pan, **21** leche y **9** las dos cosas. Completa.',
          [['solo pan', '19'], ['solo leche', '12'], ['ninguna de las dos', '5']], ['5', '28', '19', '4', '12'],
          'A cada grupo quítale los que están en ambos. Después mira cuántos clientes faltan por contar.', '$28 - 9 = 19$, $21 - 9 = 12$ y $45 - 19 - 12 - 9 = 5$.')],
      ],
    },
    previo: {
      'Más difícil: al menos uno': [['Antes: alguno y ninguno',
        mira('Pronto saldrá la frase «**al menos uno**». Entendamos qué quiere decir y cuál es su **contrario**.',
          siNo, { al: 0, nin: 0, r: '4 formas de responder', s: '2 · 2 = 4' }, 188, [
            ['Dos preguntas de sí o no se pueden responder de 2 por 2 maneras.', {}, '$2 \\cdot 2 = 4$'],
            ['«Al menos uno» quiere decir uno o más: con uno ya se cumple.', { al: 1, r: 'al menos un sí', s: 'uno, dos o más' }],
            ['Las tres primeras tienen al menos un «sí», aunque una tenga dos.', { r: '3 tienen algún sí' }],
            ['Lo contrario es «ninguno»: ni un solo «sí». Solo la última cumple eso.', { nin: 1, r: 'ningún sí: no, no', s: 'el contrario' }],
            ['Juntas completan todo: las 4 formas menos la de ningún «sí» dejan 3.', { r: '4 − 1 = 3', s: 'todas − ninguno' }, '$4 - 1 = 3$'],
          ], '«Al menos uno» y «ninguno» son contrarios: juntos completan todos los casos.'),
        enFila('Ahora son **tres** preguntas de sí o no. Pon cuántas formas hay, cuántas sin ningún «sí» y cuántas con **al menos uno**.',
          ['formas', 'ningún sí', 'algún sí'], ['6', '1', '7', '9', '8', '3'], ['8', '1', '7'],
          'Cada pregunta nueva duplica las formas. Solo una forma es toda de «no».', '$2 \\cdot 2 \\cdot 2 = 8$, una es toda de «no» y $8 - 1 = 7$.')],
      ],
    },
    practica: {
      'Paso a paso: el número que falta': ['arbol-ramas'],
      'Paso a paso: ¿una cosa o varias?': ['se-multiplica'],
      'Paso a paso: caminos con paradas': ['rutas-tramos'],
      'Paso a paso: casillas sin repetir': ['placa-casillas'],
      'Paso a paso: duplicar y duplicar': ['interruptores'],
      'Paso a paso: una casilla con regla': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Contar casillas, multiplicar elecciones seguidas, sumar caminos aparte y restar lo que se contó dos veces.',
  });

  // ============================================================================================ 2 · permutaciones y combinaciones
  const oficios = (v, K) => {
    let h = '';
    [105, 235].forEach((x, i) => { h += K.r(x - 42, 104, 84, 44, 'fc', 10) + K.t(x, 166, i ? 'trapea' : 'barre', 's tm'); });
    for (let i = 0; i < 5; i++) {
      const t = i === 0 ? clip(v.a) : i === 1 ? clip(v.b) : 0, x = mez(70 + i * 50, i ? 235 : 105, t), y = mez(36, 126, t);
      h += K.c(x, y, 15, i === 0 ? 'fa' : i === 1 ? 'fg' : 'fc') + K.t(x, y + 5, i + 1, '');
    }
    h += K.f(v.a, K.t(105, 92, '5 opciones', 's ta')) + K.f(v.b, K.t(235, 92, '4 opciones', 's tg'));
    return h + K.t(170, 196, v.r, 'tg');
  };
  const siete = puestos(['1.º', '2.º', '3.º', '4.º', '5.º', '6.º', '7.º'], ['7', '6', '5', '4', '3', '2', '1']);
  const cuadros = puestos(['lugar 1', 'lugar 2', 'lugar 3', 'lugar 4'], ['8', '7', '6', '5']);
  const prueba = (v, K) => {
    const ficha = (x, y, s, tono) => caja(K, x - 34, y - 14, 68, 28, s, tono, 's');
    let h = K.t(90, 18, 'presidente', 's tm') + K.t(250, 18, 'vocero', 's tm') + K.r(48, 26, 84, 40, 'fc', 8) + K.r(208, 26, 84, 40, 'fc', 8);
    const a = clip(v.a), b = clip(v.b), salto = Math.sin(Math.PI * a) * 12;
    h += ficha(mez(90, 250, a), 46 - salto, 'Ana', 'fa') + ficha(mez(250, 90, a), 46 + salto, 'Luis', 'fg');
    h += K.f(v.va, K.t(170, 86, 'al cambiar: otro resultado', 's tf'));
    const s2 = Math.sin(Math.PI * b) * 12;
    h += K.r(70, 100, 200, 52, 'fc', 24) + ficha(mez(120, 220, b), 126 - s2, 'atlas', 'fa') + ficha(mez(220, 120, b), 126 + s2, 'novela', 'fg');
    h += K.f(v.vb, K.t(170, 176, 'al cambiar: llevas lo mismo', 's to'));
    return h + K.t(170, 206, v.r, 'tg');
  };
  const premios = (v, K) => {
    let h = '';
    const usados = [v.a, v.b, v.c].filter(x => x > 0.5).length;
    for (let i = 0; i < 9; i++) h += K.c(34 + i * 34, 34, 14, i < usados ? 'fn d' : 'fa') + K.t(34 + i * 34, 39, i + 1, 's');
    [[v.a, 80, '9', '1.º premio', 'fg'], [v.b, 170, '8', '2.º premio', 'fa'], [v.c, 260, '7', '3.º premio', 'ff']].forEach(([f, x, n, rot, tono]) => {
      h += K.r(x - 36, 74, 72, 48, 'fc', 8) + K.f(f, K.r(x - 36, 74, 72, 48, tono, 8) + K.t(x, 105, n, 'b')) + K.t(x, 140, rot, 's tm');
    });
    h += K.f(v.b, K.t(125, 105, '·', 'b')) + K.f(v.c, K.t(215, 105, '·', 'b'));
    return h + K.t(170, 168, v.r, 'b') + K.t(170, 196, v.s, 's tg');
  };
  const buscar = tablero([['la meta', '132 maneras', 'fg'], ['10 personas', '10 · 9 = 90: falta', 'ff'], ['11 personas', '11 · 10 = 110: falta', 'ff'], ['12 personas', '12 · 11 = 132: es', 'fo']]);
  const veces = tablero([['2 personas', '2 · 1 = 2 órdenes'], ['3 personas', '3 · 2 · 1 = 6 órdenes'], ['4 personas', '4 · 3 · 2 · 1 = 24 órdenes'], ['los grupos', 'con orden ÷ veces', 'fo']]);
  const juntar = (v, K) => {
    let h = K.t(170, 20, '9 poemas, se publican 3', 'ta') + K.f(v.a, K.t(170, 48, 'con orden: 9 · 8 · 7 = 504', ''));
    ['PQR', 'PRQ', 'QPR', 'QRP', 'RPQ', 'RQP'].forEach((s, i) => { h += K.f(clip(v.b * 6 - i), caja(K, 13 + i * 53, 62, 49, 28, s, v.c > 0.5 ? 'fa' : 'fc', 's')); });
    h += K.f(v.c, `<rect class="xl lg d gr" x="7" y="56" width="327" height="40" rx="14"/>` + K.t(170, 116, 'los mismos 3 poemas: 6 veces', 's tg'));
    h += K.f(v.d, K.t(170, 150, '504 ÷ 6 = 84', 'b to'));
    return h + K.t(170, 180, v.r, 's tm');
  };

  xpDetalla('icf-ma-azar-2', {
    antes: [
      ['Desde cero: puestos y decisiones',
        mira('Empecemos desde cero. Un **puesto** es un lugar que hay que llenar: una silla, un cargo o una posición en una fila.',
          oficios, { a: 0, b: 0, r: 'dos puestos por llenar' }, 210, [
            ['Aquí hay 5 voluntarios y dos puestos: quien barre y quien trapea.', {}],
            ['Llenar un puesto es tomar una decisión: ¿quién va ahí?', { r: 'un puesto, una decisión' }],
            ['Para barrer sirve cualquiera: hay 5 opciones.', { a: 1, r: 'primero: 5 opciones' }],
            ['Para trapear quedan 4, porque quien barre ya está ocupado.', { b: 1, r: 'después: 4 opciones' }],
            ['Son decisiones seguidas, así que se multiplican con el punto, «por».', { r: '5 · 4' }],
            ['5 por 4 son 20 maneras de repartir los dos oficios.', { r: '5 · 4 = 20 maneras' }, '$5 \\cdot 4 = 20$'],
            ['Como nadie ocupa dos puestos, las opciones bajan de una en una.', { r: 'nadie repite: baja de a 1' }],
          ], 'Cada puesto es una decisión; si nadie repite, el siguiente tiene una opción menos.'),
        casillas('Entre **12** personas se eligen quien cocina y quien lava, y nadie hace las dos cosas. Completa.',
          [['opciones para cocinar', '12'], ['opciones para lavar', '11'], ['maneras en total', '132']], ['144', '11', '132', '23', '12'],
          'Después de elegir a quien cocina, esa persona ya no está disponible.', '$12 \\cdot 11 = 132$ maneras.')],
    ],
    luego: {
      'Desde cero: ordenar en fila': [['Paso a paso: la fila completa',
        mira('Cuando se acomodan **todas** las cosas en fila, hay tantos puestos como cosas. Llenemos **7** puestos despacio.',
          siete, { k: 0, r: '7 cuadernos, 7 puestos', s: '' }, 172, [
            ['Hay 7 cuadernos distintos y un estante con 7 puestos.', {}],
            ['En el primer puesto sirven los 7; en el segundo, los 6 que quedan.', { k: 2, r: '7 y luego 6' }],
            ['Siguen 5, 4, 3 y 2: cada puesto gasta un cuaderno.', { k: 6, r: 'baja de uno en uno' }],
            ['En el último queda 1: solo hay una manera de llenarlo.', { k: 7, r: 'el último: 1' }],
            ['Se multiplica por partes: 42, luego 210, 840 y 2 520.', { r: '7 · 6 = 42, 42 · 5 = 210', s: '210 · 4 = 840, 840 · 3 = 2 520' }],
            ['Por 2 da 5 040, y multiplicar por 1 no cambia nada.', { r: '2 520 · 2 = 5 040', s: 'por 1 queda igual' }, '$2\\,520 \\cdot 2 = 5\\,040$'],
            ['A toda esa cadena se le llama 7 factorial y se escribe 7!.', { r: '7! = 5 040', s: 'se lee «7 factorial»' }, '$7! = 5\\,040$'],
          ], 'En una fila con todas las cosas se multiplica desde la cantidad que hay hasta llegar a 1.'),
        enFila('**Seis** bailarines entran en fila, uno por puesto. ¿Cuántas opciones quedan en el **tercer** puesto y en el **último**?',
          ['tercer puesto', 'último'], ['6', '1', '3', '4', '2'], ['4', '1'],
          'Ve restando: antes del tercero ya pasaron dos bailarines.', 'Para el tercero quedan 4 y para el último, 1.')],
      ],
      '¿Importa el orden?': [['Paso a paso: la prueba del cambio',
        mira('Para saber si **importa el orden** hay una prueba: arma un resultado, **cambia dos de lugar** y compara.',
          prueba, { a: 0, b: 0, va: 0, vb: 0, r: 'cambia dos y compara' }, 220, [
            ['Primer caso: Ana queda de presidenta y Luis de vocero.', {}],
            ['Cambiemos: ahora preside Luis y habla Ana. Es otro resultado.', { a: 1, va: 1, r: 'otro resultado' }],
            ['Entonces el orden importa: hay cargos o puestos distintos.', { r: 'cargos distintos: importa' }],
            ['Segundo caso: sacas de la biblioteca un atlas y una novela. Cambiémoslos.', { r: 'ahora, los libros' }],
            ['Te llevas exactamente los mismos libros: no pasó nada nuevo.', { b: 1, vb: 1, r: 'el mismo resultado' }],
            ['Cuando todos cumplen el mismo papel, el orden no importa.', { r: 'mismo papel: no importa' }],
            ['Palabras como «turno» o «puesto» avisan, pero haz siempre el cambio.', { r: 'ante la duda, cambia' }],
          ], 'Si al cambiar dos de lugar sale algo distinto, importa; si queda igual, no importa.'),
        toca('Toca las **dos** situaciones en que el orden **sí** importa.',
          ['Repartir los turnos del lunes y del martes', 'Dos vecinos que cargan juntos una mesa', 'Fijar a qué pueblo se va primero y a cuál después', 'Tres colores de témpera para llevar a clase'],
          [0, 2], 'Cambia dos de lugar en cada una y mira si alguien nota la diferencia.', 'Cambiar los turnos o el recorrido da otro resultado.')],
      ],
      'Con orden': [
        ['Paso a paso: tres premios distintos',
          mira('**Nueve** poemas compiten por tres premios distintos. Solo hay **3** puestos: no se llenan los demás.',
            premios, { a: 0, b: 0, c: 0, r: '9 poemas, 3 premios', s: '' }, 208, [
              ['Hay primero, segundo y tercer premio. Los otros poemas no reciben nada.', {}],
              ['Para el primer premio sirven los 9 poemas.', { a: 1, r: '9' }],
              ['Para el segundo quedan 8: el que ganó ya no puede repetir.', { b: 1, r: '9 · 8' }],
              ['Para el tercero quedan 7.', { c: 1, r: '9 · 8 · 7' }],
              ['9 por 8 son 72, y 72 por 7 son 504 maneras.', { r: '9 · 8 · 7 = 504', s: '72 · 7 = 504' }, '$9 \\cdot 8 \\cdot 7 = 504$'],
              ['Se para en tres números porque son tres premios: no se baja hasta 1.', { s: 'tres premios, tres números' }],
              ['Y no se divide: si dos poemas cambian de premio, el resultado es otro.', { s: 'con premios no se divide' }],
            ], 'Con orden, multiplica tantos números como puestos haya, bajando de uno en uno.'),
          enFila('**Seis** danzas compiten por **cuatro** premios distintos. Pon las opciones de cada premio y el total.',
            ['1.º', '2.º', '3.º', '4.º', 'total'], ['18', '5', '360', '3', '6', '120', '4'], ['6', '5', '4', '3', '360'],
            'Son tantos números como premios, y cada premio entregado deja una danza menos.', '$6 \\cdot 5 \\cdot 4 \\cdot 3 = 360$ maneras.')],
        ['Paso a paso: hallar cuántos eran',
          mira('Ahora **al revés**: se sabe cuántas maneras hay de elegir **monitor y secretario**, y falta saber cuántas personas son.',
            buscar, { f: 0, t: 'monitor y secretario', r: '' }, 232, [
              ['Son dos cargos distintos, así que no se divide nada.', {}],
              ['Hay 132 maneras. El total es un número por el que le sigue hacia abajo.', { f: 1, r: 'personas · (una menos)' }],
              ['Probemos con 10 personas: 10 por 9 son 90. Se queda corto.', { f: 2, r: 'hay que subir' }, '$10 \\cdot 9 = 90$'],
              ['Con 11 personas: 11 por 10 son 110. Todavía falta.', { f: 3 }, '$11 \\cdot 10 = 110$'],
              ['Con 12 personas: 12 por 11 son 132. Justo la meta.', { f: 4, r: 'son 12 personas' }, '$12 \\cdot 11 = 132$'],
              ['La respuesta es la cantidad de personas, el número mayor de la cuenta.', { r: 'respuesta: 12' }],
            ], 'Busca dos números seguidos que multiplicados den el total; el mayor es la cantidad de personas.'),
          enFila('Hay **182** maneras de elegir capitán y suplente. Pon cuántas **personas** son y cuántas quedan para **suplente**.',
            ['personas', 'para suplente'], ['12', '13', '91', '14', '180'], ['14', '13'],
            'Prueba con números mayores que 12 y multiplica cada uno por el anterior.', '$14 \\cdot 13 = 182$.')],
      ],
      'Sin orden se divide': [
        ['Paso a paso: grupos sin cargos',
          mira('Ahora de **9** poemas se escogen **3** para publicar, **sin premios**. Se hace en tres pasos.',
            juntar, { a: 0, b: 0, c: 0, d: 0, r: 'sin premios: el orden no importa' }, 192, [
              ['Los tres elegidos reciben lo mismo: es un grupo sin orden.', {}],
              ['Paso 1: cuenta como si importara el orden: 9 por 8 por 7, son 504.', { a: 1, r: 'paso 1: con orden' }, '$9 \\cdot 8 \\cdot 7 = 504$'],
              ['Mira los poemas P, Q y R: en esa cuenta salieron en 6 órdenes.', { b: 1, r: 'paso 2: los repetidos' }],
              ['Pero son el mismo grupo. Tres cosas se ordenan de 3 · 2 · 1 maneras.', { c: 1, r: '3 · 2 · 1 = 6' }, '$3 \\cdot 2 \\cdot 1 = 6$'],
              ['Paso 3: como cada grupo se contó 6 veces, divide 504 entre 6.', { d: 1, r: 'paso 3: dividir' }, '$504 \\div 6 = 84$'],
              ['Son 84 grupos. Ojo: se divide entre 6, no entre 3.', { r: 'entre 6, no entre 3' }],
            ], 'Cuenta con orden, halla en cuántos órdenes sale un mismo grupo y divide.'),
          enFila('De **13** láminas se escogen **2** para regalar juntas. Pon las parejas con orden, las veces que se repite cada una y los grupos.',
            ['con orden', 'se repite', 'grupos'], ['26', '2', '312', '78', '156', '13'], ['156', '2', '78'],
            'Dos láminas se pueden nombrar empezando por cualquiera de las dos.', '$13 \\cdot 12 = 156$ y $156 \\div 2 = 78$.')],
        ['Paso a paso: escribir la solución',
          mira('Una solución se escribe por renglones. Primero lee si el enunciado pide **decidir el orden** de lo que se escoge.',
            cuadros, { k: 0, r: 'de 8 cuadros, 4 en fila', s: '' }, 172, [
              ['De 8 cuadros se escogen 4 y se cuelgan en orden en una pared.', {}],
              ['Como se decide qué va en cada lugar, el orden importa.', { s: 'importa: no se divide' }],
              ['Primer renglón: para el primer lugar hay 8 opciones.', { k: 1, r: 'primer lugar: 8' }],
              ['Segundo renglón: para los siguientes quedan 7, luego 6 y luego 5.', { k: 4, r: 'después: 7, 6 y 5' }],
              ['Último renglón: se multiplican los cuatro y salen 1 680.', { r: '8 · 7 · 6 · 5 = 1 680' }, '$8 \\cdot 7 \\cdot 6 \\cdot 5 = 1\\,680$'],
              ['No se divide: los mismos 4 cuadros en otro orden forman otra pared.', { s: 'otro orden, otra pared' }],
            ], 'Si se pide el orden, escribe las opciones de cada lugar, multiplícalas y no dividas.'),
          casillas('De **16** fotos se escogen una para la portada y otra para la contraportada. Completa.',
            [['opciones para la portada', '16'], ['opciones para la otra', '15'], ['maneras en total', '240']], ['120', '15', '240', '16', '31'],
            'Portada y contraportada son lugares distintos. La foto usada ya no se repite.', '$16 \\cdot 15 = 240$, sin dividir.')],
      ],
      'Más difícil: filas con condiciones': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes al contar órdenes y grupos.',
          errores, cuatro([['sumar los puestos', 'multiplicarlos'], ['repetir a una persona', 'una opción menos'], ['dividir con cargos', 'solo si no hay orden'], ['no dividir en grupos', 'quitar repetidos']]), 196, [
            ['Error 1: sumar las opciones de los puestos. Se multiplican.', { f1: 1 }],
            ['Error 2: dejar que una misma persona llene dos puestos.', { f2: 1 }],
            ['Error 3: dividir cuando hay cargos o premios distintos.', { f3: 1 }],
            ['Error 4: contar parejas sin cargos como si hubiera orden.', { f4: 1 }],
            ['Con 18 personas, jefe y ayudante no son 18 + 17: son 18 por 17.', {}, '$18 \\cdot 17 = 306$'],
            ['Antes de dividir, cambia dos de lugar: si sale otra cosa, no dividas.', {}],
          ], 'Pregunta siempre si importa el orden: de eso depende que se divida o no.'),
        casillas('Hay **20** personas. Compara: elegir **capitán y suplente**, o elegir **dos que carguen juntos**.',
          [['capitán y suplente', '380'], ['dos que cargan juntos', '190']], ['39', '190', '400', '380', '760'],
          'En un caso cambiar los nombres da otro resultado; en el otro, no.', '$20 \\cdot 19 = 380$ y, sin orden, $380 \\div 2 = 190$.')],
      ],
    },
    previo: {
      'Sin orden se divide': [['Antes: veces repetidas',
        mira('Para contar **grupos** hay que usar **÷**, que se lee «entre», y saber en cuántos órdenes sale un mismo grupo.',
          veces, { f: 0, t: 'un mismo grupo, varios órdenes', r: '' }, 232, [
            ['Dividir es repartir en montones iguales: 12 fichas de a 2 son 6 montones.', {}, '$12 \\div 2 = 6$'],
            ['Una pareja, Sol y Luz, se puede nombrar de 2 maneras.', { f: 1 }, '$2 \\cdot 1 = 2$'],
            ['Tres personas se pueden nombrar de 6 maneras distintas.', { f: 2 }, '$3 \\cdot 2 \\cdot 1 = 6$'],
            ['Con cuatro personas ya son 24 maneras de nombrar el mismo grupo.', { f: 3 }, '$4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$'],
            ['Si cuentas con orden, cada grupo aparece todas esas veces.', { r: 'cada grupo sale repetido' }],
            ['Para contar grupos, divide la cuenta con orden entre las veces repetidas.', { f: 4, r: 'así quedan los grupos' }],
          ], 'Un grupo de 2 se repite 2 veces; de 3, 6 veces; de 4, 24 veces.'),
        casillas('Calcula cada cuenta.', [['5 · 4 · 3 · 2 · 1', '120'], ['60 ÷ 2', '30'], ['72 ÷ 6', '12']], ['30', '15', '120', '12', '66', '20'],
          'La primera es una cadena que baja de uno en uno. Las otras reparten en montones iguales.', '120 órdenes; 60 ÷ 2 = 30 y 72 ÷ 6 = 12.')],
      ],
    },
    practica: {
      'Paso a paso: la fila completa': ['fila-factorial'],
      'Paso a paso: la prueba del cambio': ['orden-no-importa'],
      'Paso a paso: tres premios distintos': ['podio-puestos'],
      'Paso a paso: hallar cuántos eran': ['cuantos-candidatos'],
      'Paso a paso: grupos sin cargos': ['divide-ordenes'],
      'Paso a paso: escribir la solución': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Llenar puestos, probar si el orden importa, multiplicar bajando y dividir los grupos repetidos.',
  });

  // ============================================================================================ 3 · probabilidad simple
  const partes = (v, K) => {
    const n = Math.max(1, ent(v.n)), w = 280 / n;
    let h = K.t(170, 20, 'una barra en partes iguales', 's tm');
    for (let i = 0; i < n; i++) h += K.r(30 + i * w, 32, w - 3, 42, i < ent(v.k) ? 'fA' : 'fc', 6);
    return h + K.t(170, 106, v.a, 'b') + K.t(170, 138, v.b, 'ta') + K.t(170, 166, v.c, 's tg');
  };
  const escala = (v, K) => {
    let h = '';
    for (let i = 0; i < 20; i++) h += K.f(v.d, K.c(44 + (i % 10) * 28, 24 + Math.floor(i / 10) * 26, 10, i < ent(v.k) ? 'fG' : 'fc'));
    h += K.l(30, 112, 310, 112, 'gr');
    for (let i = 0; i <= 10; i++) h += K.l(30 + i * 28, i % 5 ? 107 : 103, 30 + i * 28, i % 5 ? 117 : 121, 'lm');
    h += K.t(30, 138, '0', '') + K.t(170, 138, '0.5', '') + K.t(310, 138, '1', '') + K.f(v.p, K.t(58, 138, '0.1', 's ta') + K.t(114, 138, '0.3', 's ta') + K.t(142, 138, '0.4', 's ta'));
    h += K.f(v.q, K.c(30 + 280 * v.m, 112, 8, 'fF') + K.l(30 + 280 * v.m, 90, 30 + 280 * v.m, 102, 'lf gr') + K.t(30 + 280 * v.m, 84, '0.35', 's tf'));
    return h + K.t(170, 174, v.r, 'tg');
  };
  const tuEscala = (v, K) => {
    let h = K.t(170, 20, '20 canicas: 13 doradas', 'ta');
    for (let i = 0; i < 20; i++) h += K.c(44 + (i % 10) * 28, 40 + Math.floor(i / 10) * 24, 9, i < 13 ? 'fG' : 'fc');
    h += K.l(30, 122, 310, 122, 'gr');
    for (let i = 0; i <= 20; i++) h += K.l(30 + i * 14, i % 2 ? 119 : 115, 30 + i * 14, i % 2 ? 125 : 129, 'lm');
    h += K.t(30, 152, '0', '') + K.t(170, 152, '0.5', '') + K.t(310, 152, '1', '');
    return h + K.t(170, 180, `tu punto: ${Math.round(v.x * 100) / 100}`, 's tg');
  };
  const dosUrnas = (v, K) => {
    const n = ent(v.n);
    let h = K.f(v.a, K.t(170, 18, 'urna A: 4 naranjas de 16', 's'));
    for (let i = 0; i < 16; i++) h += K.f(v.a, K.c(40 + (i % 8) * 37, 36 + Math.floor(i / 8) * 22, 9, i < 4 ? 'ff' : 'fo'));
    h += K.l(20, 76, 320, 76, 'lm d') + K.f(v.b, K.t(170, 94, `urna B: ${n} bolas`, 's'));
    for (let i = 0; i < n; i++) h += K.f(v.b, K.c(40 + (i % 8) * 37, 112 + Math.floor(i / 8) * 22, 9, i < 6 ? 'ff' : 'fo'));
    return h + K.t(170, 196, v.r, 'tg');
  };
  const tuUrnas = (v, K) => {
    let h = K.t(170, 18, 'urna A: 5 naranjas de 8', 's');
    for (let i = 0; i < 8; i++) h += K.c(40 + i * 37, 38, 10, i < 5 ? 'ff' : 'fo');
    h += K.l(20, 58, 320, 58, 'lm d') + K.t(170, 78, 'urna B: 10 naranjas y tus verdes', 's');
    for (let i = 0; i < 10 + ent(v.g); i++) h += K.c(40 + (i % 8) * 37, 98 + Math.floor(i / 8) * 24, 10, i < 10 ? 'ff' : 'fo');
    return h;
  };
  const doce = (v, K) => {
    let h = '';
    for (let i = 0; i < 12; i++) {
      const n = i + 1, x = 22 + (i % 6) * 50, y = 22 + Math.floor(i / 6) * 44;
      const on = Math.max(n % 2 === 0 ? v.p : 0, n % 4 === 0 ? v.m : 0, v.todas, n > 9 ? v.g : 0);
      h += caja(K, x, y, 44, 36, n, 'fc') + K.f(on, caja(K, x, y, 44, 36, n, 'fa'));
    }
    return h + K.t(170, 134, v.r, '') + K.t(170, 162, v.s, 's tg');
  };
  const dados = (v, K) => {
    let h = K.t(152, 16, 'filas: dado 1, columnas: dado 2', 's tm');
    for (let a = 1; a <= 6; a++) {
      h += K.t(92 + (a - 1) * 24, 36, a, 's tg') + K.t(66, 56 + (a - 1) * 24, a, 's ta');
      for (let b = 1; b <= 6; b++) {
        const x = 80 + (b - 1) * 24, y = 41 + (a - 1) * 24, s = a + b;
        const on = Math.max((a === 2 && b === 4) || (a === 4 && b === 2) ? v.par : 0, s === 6 ? v.s6 : 0, s === 11 ? v.s11 : 0, a > 4 && b > 4 ? v.g : 0);
        h += K.r(x, y, 22, 20, 'fc', 4) + K.f(on, K.r(x, y, 22, 20, 'fA', 4)) + (a === 3 && b === 3 ? K.f(v.t3, K.r(x, y, 22, 20, 'fG', 4)) : '');
      }
    }
    h += K.f(v.s6, K.t(282, 74, 'suma 6: 5', 's ta')) + K.f(v.s11, K.t(282, 104, 'suma 11: 2', 's tf')) + K.f(v.g, K.t(282, 134, 'ambos 5 o 6: 4', 's tg'));
    return h + K.t(170, 208, v.r, 'tg');
  };
  const completa = (v, K) => {
    const w = 280 * v.a;
    let h = K.r(30, 40, 280, 48, 'fc', 8);
    for (let i = 1; i < 8; i++) h += K.f(v.u, K.l(30 + i * 35, 40, 30 + i * 35, 88, 'lm'));
    h += K.r(30, 40, w, 48, 'fg', 8) + K.t(30 + w / 2, 112, v.x, 's tg') + K.t(30 + w + (280 - w) / 2, 28, v.y, 's ta');
    return h + K.t(170, 144, v.r, 'b') + K.t(170, 172, v.s, 's tm');
  };
  const quince = (v, K) => {
    let h = '';
    for (let i = 0; i < 15; i++) {
      const x = 82 + (i % 5) * 44, y = 26 + Math.floor(i / 5) * 30;
      h += K.c(x, y, 11, i < 9 ? 'fa' : i < 13 ? 'ff' : 'fG') + (i < 9 ? K.f(v.x, K.l(x - 12, y + 12, x + 12, y - 12, 'lf gr')) : '');
    }
    return h + K.t(170, 132, v.a, '') + K.t(170, 160, v.b, 'ta') + K.t(170, 188, v.c, 'tg');
  };
  const comparar = (v, K) => {
    const n = Math.max(5, ent(v.n)), k = Math.round(n * 0.6);
    let h = K.t(170, 20, `urna A: ${k} doradas de ${n}`, 's');
    for (let i = 0; i < n; i++) h += K.r(30 + i * 280 / n, 30, 280 / n - 2, 30, i < k ? 'fG' : 'fc', 3);
    h += K.f(v.b, K.t(170, 86, 'urna B: 13 doradas de 20', 's'));
    for (let i = 0; i < 20; i++) h += K.f(v.b, K.r(30 + i * 14, 96, 12, 30, i < 13 ? 'fG' : 'fc', 3));
    return h + K.t(170, 154, v.r, 'b') + K.t(170, 182, v.s, 's tg');
  };

  xpDetalla('icf-ma-azar-3', {
    antes: [
      ['Desde cero: partes de un total',
        mira('Empecemos desde cero. Para medir qué tan fácil es algo se usan **partes de un total**: fracciones, decimales y porcentajes.',
          partes, { n: 4, k: 0, a: '4 partes iguales', b: '', c: '' }, 180, [
            ['Una barra se corta en 4 partes del mismo tamaño: ese es el total.', {}],
            ['Si pintas 3 de las 4, tienes la fracción 3/4, «tres de cuatro».', { k: 3, a: '3/4', b: '3 de 4' }, '$\\tfrac34$'],
            ['Arriba van las partes pintadas y abajo todas las partes. La raya es «entre».', { b: 'arriba pintadas, abajo todas', c: '3/4 es 3 ÷ 4' }],
            ['Al dividir 3 entre 4 sale 0.75: es el decimal de la misma parte.', { a: '3 ÷ 4 = 0.75', b: 'decimal', c: 'el punto separa las partes' }, '$3 \\div 4 = 0.75$'],
            ['Multiplicado por 100 es el porcentaje: 75 %, o sea 75 de cada 100.', { a: '75 %', b: '75 de cada 100', c: '0.75 · 100 = 75' }, '$0.75 \\cdot 100 = 75$'],
            ['Si cortas cada parte en dos, ves 6/8: la zona pintada es la misma.', { n: 8, k: 6, a: '6/8 = 3/4', b: 'la misma parte', c: '' }],
            ['Simplificar es dividir arriba y abajo entre el mismo número: aquí, 2.', { c: 'simplificar: ambos ÷ 2' }, '$\\tfrac68 = \\tfrac34$'],
          ], 'Una misma parte se escribe como fracción, como decimal o como porcentaje.'),
        casillas('Escribe la misma parte de otras formas.', [['7 ÷ 10', '0.7'], ['0.7 en porcentaje', '70 %'], ['10/16 simplificada', '5/8']], ['70 %', '7 %', '0.7', '5/8', '1.7', '4/8'],
          'Divide para el decimal, multiplica por 100 para el porcentaje y reparte arriba y abajo para simplificar.', '0.7 es 70 %, y 10/16 entre 2 es 5/8.')],
    ],
    luego: {
      'Favorables entre posibles': [
        ['Paso a paso: la escala de 0 a 1',
          mira('La probabilidad se puede marcar en una **escala**: una recta que va de **0** a **1** partida en pasos iguales.',
            escala, { d: 0, k: 0, p: 0, q: 0, m: 0, r: 'una recta de 0 a 1' }, 190, [
              ['En la punta izquierda está el 0 y en la derecha el 1.', {}],
              ['La recta tiene 10 pasos iguales y cada paso vale 0.1.', { p: 1, r: 'cada paso: 0.1' }],
              ['Una caja tiene 20 fichas y 7 son doradas: 7 favorables de 20.', { d: 1, k: 7, r: '7 de 20' }, '$\\tfrac{7}{20}$'],
              ['Para ponerla en la recta se divide 7 entre 20: sale 0.35.', { r: '7 ÷ 20 = 0.35' }, '$7 \\div 20 = 0.35$'],
              ['0.35 queda justo a la mitad entre 0.3 y 0.4.', { q: 1, m: 0.35, r: 'entre 0.3 y 0.4' }],
              ['Está antes de 0.5: sacar dorada es menos fácil que no sacarla.', { r: 'menos de la mitad' }],
            ], 'Divide favorables entre posibles y busca ese decimal en la recta de 0 a 1.'),
          xpHaz('dibujo', 'En una bolsa hay **20** canicas y **13** son doradas. Arrastra el punto hasta la probabilidad de sacar **dorada**.',
            { dib: tuEscala, v: { x: 0 }, metas: { x: 0.65 }, alto: 196,
              manijas: [{ k: 'x', min: 0, max: 1, paso: 0.05, r: 10, en: v => [30 + 280 * v.x, 122], de: x => (x - 30) / 280 }],
              pista: 'Divide las doradas entre todas las canicas y busca ese decimal en la recta.' },
            '13 ÷ 20 = 0.65, un poco más de la mitad.')],
        ['Paso a paso: dos urnas parejas',
          mira('Una **urna** es una caja de la que se saca una bola sin mirar. Dos son **igual de probables** si la parte naranja es igual.',
            dosUrnas, { a: 0, b: 0, n: 6, r: '«igual de probable»' }, 210, [
              ['«Igual de probable» quiere decir que las dos urnas dan la misma fracción.', {}],
              ['La urna A tiene 4 naranjas entre 16 bolas, y simplificando es 1/4.', { a: 1, r: '4/16 = 1/4' }, '$\\tfrac{4}{16} = \\tfrac14$'],
              ['O sea que, de cada cuatro bolas, una es naranja.', { r: 'una de cada cuatro' }],
              ['La urna B solo tiene sus 6 naranjas. Deben ser la cuarta parte.', { b: 1, r: '6 deben ser 1/4' }],
              ['Si 6 es un cuarto, el total son cuatro veces 6: 24 bolas.', { n: 24, r: '6 · 4 = 24 bolas' }, '$6 \\cdot 4 = 24$'],
              ['Las 24 incluyen las naranjas, así que las verdes son 24 − 6 = 18.', { r: 'verdes: 24 − 6 = 18' }, '$24 - 6 = 18$'],
              ['Comprueba: 6 de 24 también es 1/4. Las dos urnas quedan parejas.', { r: '6/24 = 1/4' }, '$\\tfrac{6}{24} = \\tfrac14$'],
            ], 'Halla la fracción de la primera urna, busca el total de la otra y resta las que ya había.'),
          xpHaz('dibujo', 'La urna A tiene **5** naranjas de **8** bolas. Ponle **verdes** a la B, que tiene **10** naranjas, hasta que queden parejas.',
            { dib: tuUrnas, v: { g: 0 }, metas: { g: 6 }, alto: 204, manijas: [{ k: 'g', min: 0, max: 12, paso: 1, et: 'verdes en B' }],
              pista: 'Las naranjas de B son el doble que las de A. Piensa cuántas bolas debe tener B en total.' },
            '10 de 16 es lo mismo que 5 de 8: van 6 verdes.')],
      ],
      'De 0 a 1': [['Paso a paso: tarjetas numeradas',
        mira('Con tarjetas numeradas hay que saber qué es **par**, **impar**, **múltiplo**, **mayor que** y **menor que**.',
          doce, { p: 0, m: 0, todas: 0, g: 0, r: 'tarjetas del 1 al 12', s: '12 casos posibles' }, 176, [
            ['Se saca una tarjeta entre 12, todas igual de fáciles de salir.', {}],
            ['Par es el que se reparte en dos sin que sobre; impar, el que deja 1.', { p: 1, r: 'pares: 2, 4, 6, 8, 10, 12', s: 'los demás son impares' }],
            ['Múltiplo de 4 es lo que sale al contar de 4 en 4.', { p: 0, m: 1, r: 'múltiplos de 4: 4, 8, 12', s: 'contar de 4 en 4' }],
            ['Sirven 3 de 12: la probabilidad es 3/12, que es 1/4.', { s: '3/12 = 1/4' }, '$\\tfrac{3}{12} = \\tfrac14$'],
            ['Que salga el 15 no lo cumple ninguna: 0 de 12 es 0, algo imposible.', { m: 0, r: 'el 15: ninguna', s: '0/12 = 0' }],
            ['«Menor que 20» lo cumplen todas: 12 de 12 es 1, algo seguro.', { todas: 1, r: 'menor que 20: todas', s: '12/12 = 1' }],
            ['«Mayor que 9» no incluye al 9: sirven solo el 10, el 11 y el 12.', { todas: 0, g: 1, r: 'mayor que 9: 10, 11 y 12', s: '3 de 12' }],
          ], 'Marca las tarjetas que cumplen, cuéntalas y divide entre todas.'),
        enFila('Tarjetas del **1 al 8**. Pon la probabilidad de **múltiplo de 5**, de **menor que 4** y de que sea **del 1 al 8**.',
          ['múltiplo de 5', 'menor que 4', 'del 1 al 8'], ['4/8', '1', '3/8', '0', '1/8', '5'], ['1/8', '3/8', '1'],
          'Escribe los números del 1 al 8 y marca los que cumplen cada condición. El 4 no es menor que 4.', 'Sirve el 5; luego 1, 2 y 3; y al final las ocho.')],
      ],
      'Lo contrario y dos dados': [
        ['Paso a paso: la tabla de dos dados',
          mira('Con **dos dados** conviene una tabla. La pareja **(2, 4)** quiere decir 2 en el primer dado y 4 en el segundo.',
            dados, { par: 0, s6: 0, t3: 0, s11: 0, g: 0, r: 'cada casilla es una pareja' }, 222, [
              ['La tabla tiene 6 filas y 6 columnas: 36 parejas, todas igual de fáciles.', {}, '$6 \\cdot 6 = 36$'],
              ['(2, 4) y (4, 2) caen en casillas distintas: cuentan por separado.', { par: 1, r: '(2, 4) y (4, 2): dos casos' }],
              ['Para que sumen 6: (1, 5), (2, 4), (3, 3), (4, 2) y (5, 1).', { par: 0, s6: 1, r: 'suma 6: 5 parejas' }],
              ['La pareja doble (3, 3) tiene una sola casilla: se cuenta una vez.', { t3: 1, r: '(3, 3) una sola vez' }],
              ['Para que sumen 11 solo sirven (5, 6) y (6, 5): son 2 de 36.', { s6: 0, t3: 0, s11: 1, r: 'suma 11: 2 de 36' }],
              ['Los dos dados con 5 o 6: dos opciones en cada uno, 4 parejas.', { s11: 0, g: 1, r: '2 · 2 = 4 parejas' }, '$2 \\cdot 2 = 4$'],
              ['La probabilidad siempre va sobre las 36 parejas, como 4/36.', { r: 'favorables sobre 36' }, '$\\tfrac{4}{36}$'],
            ], 'Cuenta las casillas que cumplen y escribe ese número sobre 36.'),
          xpHaz('rejilla', 'Toca **todas** las parejas en que los dos dados **suman 8**. Filas: primer dado; columnas: segundo.',
            { f: 6, c: 6, cw: 40, ch: 30, izq: 40, filas: ['1', '2', '3', '4', '5', '6'], cols: ['1', '2', '3', '4', '5', '6'], meta: [11, 16, 21, 26, 31], unoAUno: true,
              pista: 'Recorre el primer dado del 1 al 6 y pregunta qué le falta para 8. La pareja volteada es otra.' },
            'Son (2, 6), (3, 5), (4, 4), (5, 3) y (6, 2): 5 de 36.')],
        ['Paso a paso: lo que falta',
          mira('Algo **pasa** o **no pasa**. Las dos probabilidades juntas son **todo**: 1, o también 100 %.',
            completa, { a: 0, u: 0, x: '', y: '', r: 'todo es 1', s: '' }, 188, [
              ['La barra entera es todo lo que puede ocurrir.', {}],
              ['Ese todo se escribe 1, o 8/8 si hay ocho partes, o 100 %.', { u: 1, r: '1 = 8/8 = 100 %' }],
              ['Si graniza con 3/8, no graniza con lo que falta: 5/8.', { a: 0.375, x: 'sí: 3/8', y: 'no: 5/8', r: '8/8 − 3/8 = 5/8' }, '$1 - \\tfrac38 = \\tfrac58$'],
              ['Si un tiro entra con 70 %, falla con 100 % menos 70 %: 30 %.', { u: 0, a: 0.7, x: 'entra: 70 %', y: 'falla: 30 %', r: '100 % − 70 % = 30 %' }],
              ['Lo contrario de «todos llegan» es «alguno no llega», no «nadie llega».', { r: 'todos / alguno no', s: 'son contrarios' }],
              ['Lo contrario de «ninguno» es «al menos uno». Si ninguno es 4/11, falta 7/11.', { a: 0.36, x: 'ninguno: 4/11', y: 'al menos uno: 7/11', r: '11/11 − 4/11 = 7/11', s: '' }, '$1 - \\tfrac{4}{11} = \\tfrac{7}{11}$'],
            ], 'La probabilidad de lo contrario es 1 menos la que ya conoces, o 100 % menos ella.'),
          casillas('Pon en cada renglón la probabilidad de lo **contrario**.',
            [['si pasa 4/7, no pasa', '3/7'], ['si acierta 65 %, falla', '35 %'], ['ninguno 5/12, alguno', '7/12']], ['35 %', '7/4', '3/7', '5/12', '7/12', '45 %'],
            'Piensa cuánto le falta a cada una para completar el todo.', '$\\tfrac77 - \\tfrac47$, 100 % − 65 % y $\\tfrac{12}{12} - \\tfrac{5}{12}$.')],
        ['Paso a paso: sumar los que sirven',
          mira('Cuando sirven **varias clases** a la vez, se resuelve en tres renglones: el **total**, los que **sirven** y la **fracción**.',
            quince, { x: 0, a: '', b: '', c: '' }, 202, [
              ['Una caja tiene 9 canicas azules, 4 naranjas y 2 doradas.', {}],
              ['Renglón 1, el total: 9 más 4 más 2 son 15 canicas.', { a: '9 + 4 + 2 = 15' }, '$9 + 4 + 2 = 15$'],
              ['Piden naranja o dorada: las azules no sirven.', { x: 1, b: 'sirven naranjas o doradas' }],
              ['Renglón 2: sirven 4 naranjas más 2 doradas, que son 6.', { b: 'sirven: 4 + 2 = 6' }, '$4 + 2 = 6$'],
              ['Renglón 3: la probabilidad es 6 de 15.', { c: '6/15' }, '$\\tfrac{6}{15}$'],
              ['6 y 15 se pueden dividir entre 3: queda 2/5.', { c: '6/15 = 2/5' }, '$\\tfrac{6}{15} = \\tfrac25$'],
              ['«Que no sea azul» pide lo mismo. Revisa: 15/15 menos 9/15 da 6/15.', { b: '15/15 − 9/15 = 6/15' }],
            ], 'Suma el total, suma las clases que sirven, divide y simplifica.'),
          casillas('Hay **7** galletas de avena, **8** de coco y **5** de limón. Se quiere una **de coco o de limón**. Completa.',
            [['total de galletas', '20'], ['las que sirven', '13'], ['probabilidad', '13/20']], ['13', '7/20', '20', '13/20', '8', '15'],
            'Junta las tres clases para el total y solo las dos que se nombran para las que sirven.', '8 + 5 = 13, así que es 13 de 20.')],
      ],
      'Más difícil: casos igual de probables': [
        ['Paso a paso: comparar dos urnas',
          mira('¿En cuál urna es **más fácil** sacar dorada? No se decide contando doradas, sino comparando **qué parte** son.',
            comparar, { n: 5, b: 0, r: '¿cuál conviene?', s: '' }, 196, [
              ['La urna A tiene 3 doradas de 5 bolas.', {}],
              ['La urna B tiene 13 doradas de 20 bolas.', { b: 1, r: 'A: 3/5 y B: 13/20' }],
              ['Contar doradas no basta, porque las urnas tienen distinto tamaño.', { r: 'distinto tamaño' }],
              ['Para compararlas se ponen sobre el mismo total: A pasa a 20 partes.', { n: 20, r: '3/5 = 12/20', s: 'arriba y abajo por 4' }, '$\\tfrac35 = \\tfrac{12}{20}$'],
              ['Ahora es fácil: 13 de 20 es un poco más que 12 de 20.', { r: '13/20 es mayor que 12/20', s: 'conviene B' }],
              ['Con decimales sale igual: A es 0.6 y B es 0.65.', { r: '0.6 contra 0.65', s: 'conviene B' }, '$0.6 \\quad 0.65$'],
            ], 'Compara fracciones con el mismo total, o como decimales: gana la mayor.'),
          toca('Premio en la rifa A: **2** de 5 sobres. En la B: **5** de 10. En la C: **9** de 20. Subraya en cuál conviene sacar.',
            ['En la A', 'En la B', 'En la C', 'Da lo mismo en cualquiera'],
            [1], 'Escribe las tres rifas con el mismo número abajo antes de comparar.', 'Sobre 20 son 8, 10 y 9: gana la B.')],
        ['Errores que quitan puntos',
          mira('Estos son los **cuatro errores** más comunes en probabilidad.',
            errores, cuatro([['contar favorables', 'comparar fracciones'], ['dividir entre las otras', 'dividir entre todas'], ['dar más que 1', 'quedar entre 0 y 1'], ['creer que «ya toca»', 'cada vez empieza igual']]), 196, [
              ['Error 1: escoger la urna con más doradas sin mirar cuántas bolas tiene.', { f1: 1 }],
              ['Error 2: con 3 doradas y 7 azules, dorada es 3/10, no 3/7.', { f2: 1 }, '$\\tfrac{3}{10}$'],
              ['Error 3: responder 10/3. Una probabilidad nunca pasa de 1.', { f3: 1 }],
              ['Error 4: pensar que, tras varios sellos, la cara «ya tiene que salir».', { f4: 1 }],
              ['Antes de marcar, pregunta: ¿cuál es el total?, ¿cuáles sirven?', {}],
              ['Si te dan fracciones, compáralas con el mismo total o como decimales.', {}],
            ], 'Total de casos abajo, resultado entre 0 y 1 y comparación por la parte, no por la cantidad.'),
          casillas('Una bolsa tiene **2** fichas doradas y **6** azules. Completa.',
            [['sacar dorada', '1/4'], ['que no sea dorada', '3/4'], ['¿puede valer 5/4?', 'no']], ['3/4', 'sí', '1/3', '1/4', 'no'],
            'El total incluye los dos colores. Una probabilidad tiene un tope.', '2 de 8 es 1/4; lo contrario, 3/4; y nada pasa de 1.')],
      ],
    },
    practica: {
      'Paso a paso: la escala de 0 a 1': ['punto-escala'],
      'Paso a paso: dos urnas parejas': ['iguala-urnas'],
      'Paso a paso: tarjetas numeradas': ['cero-a-uno'],
      'Paso a paso: la tabla de dos dados': ['cuantas-parejas'],
      'Paso a paso: lo que falta': ['lo-que-falta'],
      'Paso a paso: sumar los que sirven': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Contar favorables y posibles, marcar de 0 a 1, usar la tabla de dados, restar lo contrario y comparar partes.',
  });

  // ============================================================================================ 4 · tablas y eventos dependientes
  const cuadrito = (v, K) => {
    let h = '';
    for (let i = 0; i < 3; i++) h += K.f(v.t, K.r(90 + i * 54, 40, 50, 60, i < 2 ? 'fa' : 'fc', 5));
    for (let f = 0; f < 2; f++) for (let c = 0; c < 4; c++) {
      const x = 90 + c * 40, y = 28 + f * 42;
      h += K.f(v.g, K.r(x, y, 38, 40, 'fc', 5)) + (c < 3 ? K.f(v.a, K.r(x, y, 38, 40, 'fa', 5)) : '');
      h += (c < 3 && !f ? K.f(v.b, K.r(x, y, 38, 40, 'fG', 5)) : '') + (c === 3 || f ? K.f(v.c, K.r(x, y, 38, 40, 'ff', 5)) : '');
    }
    return h + K.t(170, 142, v.r, 'b') + K.t(170, 170, v.s, 's tg');
  };
  const gorras = (v, K) => {
    let h = K.t(20, 20, 'niñas: 28 (con gorra: 12)', 's', 'start') + K.t(20, 82, 'niños: 20 (con gorra: 6)', 's', 'start');
    h += K.r(20, 28, 196, 32, 'fc', 6) + K.r(20, 90, 140, 32, 'fc', 6);
    h += K.f(v.m, K.r(20, 90, 140, 32, 'fa', 6)) + K.f(v.g, K.r(20, 28, 84, 32, 'fG', 6) + K.r(20, 90, 42, 32, 'fG', 6));
    h += K.f(v.s, K.r(104, 28, 112, 32, 'ff', 6) + K.r(62, 90, 98, 32, 'ff', 6)) + K.f(v.h, K.r(104, 28, 112, 32, 'ff', 6));
    h += K.l(104, 28, 104, 60, 'lm') + K.l(62, 90, 62, 122, 'lm');
    return h + K.t(170, 156, v.r, 'b') + K.t(170, 186, v.t, 's tg');
  };
  const arbol = (v, K) => {
    let h = K.f(v.a, K.l(30, 112, 130, 58, 'la gr') + K.l(30, 112, 130, 166, 'lg gr') + K.t(68, 72, '6/9', '') + K.t(68, 162, '3/9', ''));
    h += K.f(v.b, K.l(130, 58, 250, 32, 'la') + K.l(130, 58, 250, 84, 'lg') + K.t(184, 34, '5/8', '') + K.t(184, 90, '3/8', '') + K.c(250, 32, 9, 'fA') + K.c(250, 84, 9, 'fG') + K.t(266, 37, 'azul', 's', 'start') + K.t(266, 89, 'dorada', 's', 'start'));
    h += K.f(v.c, K.l(130, 166, 250, 140, 'la') + K.l(130, 166, 250, 192, 'lg') + K.t(184, 142, '6/8', '') + K.t(184, 198, '2/8', '') + K.c(250, 140, 9, 'fA') + K.c(250, 192, 9, 'fG') + K.t(266, 145, 'azul', 's', 'start') + K.t(266, 197, 'dorada', 's', 'start'));
    h += K.c(30, 112, 8, 'fk') + K.f(v.a, K.c(130, 58, 11, 'fA') + K.c(130, 166, 11, 'fG'));
    return h + K.t(170, 224, v.r, 'tg');
  };
  const sacar = (v, K) => {
    let h = K.t(170, 18, '3 doradas y 5 azules', 's tm');
    for (let i = 0; i < 8; i++) {
      const x = 65 + i * 30, sale = i === 0 ? clip(v.q) : 0;
      h += K.f(sale, K.c(x, 40, 11, 'fn d')) + K.c(x, mez(40, 82, sale), 11, i < 3 ? 'fG' : 'fa');
    }
    h += K.f(v.q, K.t(120, 87, 'se queda afuera', 's tf', 'start')) + K.f(v.d, K.t(170, 87, 'vuelve a la bolsa', 's to'));
    return h + K.t(170, 120, v.a, '') + K.t(170, 150, v.b, 'b') + K.t(170, 180, v.r, 's tg');
  };
  const dosLados = (v, K) => {
    let h = K.t(87, 20, 'no cambia', 's to') + K.t(253, 20, 'sí cambia', 's tf') + K.l(170, 28, 170, 118, 'lm d');
    h += K.f(v.a, caja(K, 6, 32, 156, 36, 'un dado, dos veces', 'fo', 's')) + K.f(v.b, caja(K, 178, 32, 156, 36, 'dos monitores', 'ff', 's'));
    h += K.f(v.c, caja(K, 6, 78, 156, 36, 'papelito que regresa', 'fo', 's')) + K.f(v.d, caja(K, 178, 78, 156, 36, 'dos galletas comidas', 'ff', 's'));
    return h + K.t(170, 148, v.r, '') + K.t(170, 176, v.s, 's tg');
  };
  const aro = (v, K) => {
    let h = K.t(130, 20, 'Ana sí', 's ta') + K.t(210, 20, 'Ana no: 3/4', 's tm') + K.t(100, 63, 'Beto sí', 's tg', 'end') + K.t(100, 135, 'Beto no: 3/5', 's tm', 'end');
    for (let f = 0; f < 5; f++) for (let c = 0; c < 4; c++) {
      const x = 110 + c * 40, y = 30 + f * 28, ninguno = c > 0 && f > 1;
      h += K.r(x, y, 38, 26, 'fc', 4) + (c === 0 ? K.f(v.a, K.r(x, y, 38, 26, 'fa', 4)) : '') + (f < 2 ? K.f(v.b, K.r(x, y, 38, 26, 'fG', 4)) : '');
      h += ninguno ? K.f(v.n, K.r(x, y, 38, 26, 'ff', 4)) : K.f(v.al, K.r(x, y, 38, 26, 'fo', 4));
    }
    return h + K.t(170, 196, v.r, 'b') + K.t(170, 224, v.s, 's tg');
  };
  const club = (v, K) => {
    let h = K.t(20, 20, 'mujeres: 14', 's', 'start') + K.t(20, 76, 'hombres: 16', 's', 'start');
    [[14, 6, 28], [16, 4, 84]].forEach(([n, a, y], f) => {
      for (let i = 0; i < n; i++) {
        const x = 20 + i * 19;
        h += K.r(x, y, 16, 24, 'fc', 4) + (i < a ? K.f(v.a, K.r(x, y, 16, 24, 'fG', 4)) : K.f(f ? v.no : Math.max(v.no, v.m), K.r(x, y, 16, 24, !f && v.m > 0.5 ? 'fo' : 'fa', 4)));
      }
    });
    h += K.f(v.a, K.t(320, 20, 'dorado: juega ajedrez', 's tg', 'end'));
    return h + K.t(170, 144, v.r, 'b') + K.t(170, 174, v.s, 's tg');
  };

  xpDetalla('icf-ma-azar-4', {
    antes: [
      ['Desde cero: partes de partes',
        mira('Empecemos desde cero. En este tema se usan **fracciones**: hay que saber **multiplicarlas**, **simplificarlas** y restarlas de 1.',
          cuadrito, { t: 1, g: 0, a: 0, b: 0, c: 0, r: '2/3', s: 'de 3 partes iguales, 2' }, 180, [
            ['La fracción 2/3 dice: de 3 partes iguales, toma 2.', {}],
            ['Ahora un cuadro de 8 partes con 3 de sus 4 columnas pintadas: es 3/4.', { t: 0, g: 1, a: 1, r: '3/4', s: '3 de 4 columnas' }],
            ['La mitad de esos 3/4 es la fila de arriba de lo pintado.', { b: 1, r: '1/2 de 3/4', s: '«de» se vuelve «por»' }],
            ['Se multiplica arriba con arriba y abajo con abajo: quedan 3 de 8.', { r: '1/2 · 3/4 = 3/8', s: '1 · 3 = 3 y 2 · 4 = 8' }, '$\\tfrac12 \\cdot \\tfrac34 = \\tfrac38$'],
            ['El todo es 1, aquí 8/8. Lo que no es esa parte son 5/8.', { c: 1, r: '1 − 3/8 = 5/8', s: 'lo que falta para el todo' }, '$1 - \\tfrac38 = \\tfrac58$'],
            ['Simplificar es dividir arriba y abajo entre lo mismo: 8/14 es 4/7.', { r: '8/14 = 4/7', s: 'los dos entre 2' }, '$\\tfrac{8}{14} = \\tfrac47$'],
            ['«Entre los de la noche» quiere decir que abajo van solo los de la noche.', { r: 'entre los de noche', s: 'cambia el número de abajo' }],
          ], 'Para multiplicar fracciones, arriba con arriba y abajo con abajo; para lo contrario, resta de 1.'),
        casillas('Calcula cada resultado.', [['2/3 · 4/7', '8/21'], ['6/21 simplificada', '2/7'], ['1 − 4/9', '5/9']], ['5/9', '6/10', '8/21', '2/7', '4/9', '3/7'],
          'Multiplica de frente, divide los dos números entre 3 y piensa el 1 como nueve novenos.', '$\\tfrac{2 \\cdot 4}{3 \\cdot 7} = \\tfrac{8}{21}$, $\\tfrac27$ y $\\tfrac59$.')],
    ],
    luego: {
      '¿Sobre quiénes?': [['Paso a paso: escoger entre todos',
        mira('Si la persona se escoge **entre todas**, abajo de la fracción va **todo el grupo**, aunque preguntes por una parte pequeña.',
          gorras, { m: 0, g: 0, s: 0, h: 0, r: '28 + 20 = 48', t: 'personas en total' }, 198, [
            ['Hay 28 niñas y 20 niños: en total, 48 personas.', {}, '$28 + 20 = 48$'],
            ['Usan gorra 12 niñas y 6 niños. Se escoge una persona entre todas.', { g: 1, r: 'abajo siempre 48' }],
            ['Que sea niño: 20 de 48. Dividiendo los dos entre 4 queda 5/12.', { g: 0, m: 1, r: '20/48 = 5/12', t: 'niño' }, '$\\tfrac{20}{48} = \\tfrac{5}{12}$'],
            ['Que no use gorra: usan 12 más 6, o sea 18; no usan 48 menos 18.', { m: 0, s: 1, r: '48 − 18 = 30', t: 'sin gorra, de los dos grupos' }, '$48 - 18 = 30$'],
            ['Entonces es 30 de 48, que dividiendo entre 6 queda 5/8.', { r: '30/48 = 5/8', t: 'sin gorra' }, '$\\tfrac{30}{48} = \\tfrac58$'],
            ['Niña sin gorra: de las 28 niñas quita las 12 que sí usan. Quedan 16.', { s: 0, h: 1, r: '28 − 12 = 16', t: 'niña sin gorra' }, '$28 - 12 = 16$'],
            ['Es 16 de 48, o sea 1/3: abajo siguen las 48 personas.', { r: '16/48 = 1/3', t: 'niña sin gorra' }, '$\\tfrac{16}{48} = \\tfrac13$'],
          ], 'Cuenta quiénes cumplen, sumando o restando grupos, y divide entre todas las personas.'),
        enFila('Hay **15** mujeres y **25** hombres. Van en bici **5** mujeres y **9** hombres. Escoge **entre todos** y completa.',
          ['mujer', 'sin bici', 'mujer en bici'], ['1/3', '1/8', '3/8', '3/5', '13/20', '7/20'], ['3/8', '13/20', '1/8'],
          'Suma primero a todas las personas. «Sin bici» son todas menos las que sí van en bici.', '15/40, 26/40 y 5/40, simplificadas.')],
      ],
      'Con o sin devolver': [
        ['Paso a paso: el árbol de la bolsa',
          mira('Un **árbol** dibuja dos pasos seguidos: cada **rama** es algo que puede salir y lleva escrita su probabilidad.',
            arbol, { a: 0, b: 0, c: 0, r: '6 azules y 3 doradas' }, 236, [
              ['La bolsa tiene 6 bolas azules y 3 doradas. Se sacan dos sin devolver.', {}],
              ['Primera rama: azul con 6 de 9 y dorada con 3 de 9.', { a: 1, r: 'primera vez: sobre 9' }],
              ['Si salió azul, quedan 5 azules y 3 doradas: 8 bolas.', { r: 'tras azul quedan 8' }],
              ['Desde ahí, azul vale 5/8 y dorada 3/8.', { b: 1, r: 'tras azul: 5/8 y 3/8' }],
              ['Si en cambio salió dorada, quedan 6 azules y 2 doradas: otra vez 8.', { r: 'tras dorada quedan 8' }],
              ['Desde esa rama, azul vale 6/8 y dorada 2/8.', { c: 1, r: 'tras dorada: 6/8 y 2/8' }],
              ['Revisa: las dos ramas que salen de un mismo punto suman 1.', { r: '5/8 + 3/8 = 8/8 = 1' }, '$\\tfrac58 + \\tfrac38 = 1$'],
            ], 'En la segunda rama hay una bola menos en total, y una menos del color que ya salió.'),
          xpHaz('fichas', 'Ahora son **7** azules y **4** doradas, **sin devolver**. Pon la probabilidad de cada segunda rama.',
            { slots: [{ x: 90, y: 24, w: 90, et: 'azul tras azul' }, { x: 250, y: 24, w: 90, et: 'dorada tras azul' }, { x: 90, y: 94, w: 90, et: 'azul tras dorada' }, { x: 250, y: 94, w: 90, et: 'dorada tras dorada' }],
              fichas: ['3/10', '7/11', '4/10', '6/10', '4/11', '7/10'], meta: ['6/10', '4/10', '7/10', '3/10'], alto: 134,
              pista: 'Había 11 bolas y ya salió una. Resta solo del color que salió.' },
            'Quedan 10 bolas: 6 y 4 tras azul; 7 y 3 tras dorada.')],
        ['Paso a paso: dos veces seguidas',
          mira('Para que pasen **dos cosas seguidas** se multiplica la primera probabilidad por la segunda. Ojo a si **se devuelve**.',
            sacar, { q: 0, d: 0, a: 'dos bolas, una tras otra', b: '', r: '' }, 192, [
              ['Queremos dos doradas seguidas, sacando de esta bolsa.', {}],
              ['La primera dorada: 3 de las 8 bolas.', { a: 'primera dorada: 3/8' }, '$\\tfrac38$'],
              ['Si se devuelve, la bolsa queda igual y la segunda vuelve a ser 3/8.', { d: 1, a: 'segunda, devolviendo: 3/8' }],
              ['Entonces las dos son 3/8 por 3/8: arriba 9 y abajo 64.', { b: '3/8 · 3/8 = 9/64', r: 'devolviendo' }, '$\\tfrac38 \\cdot \\tfrac38 = \\tfrac{9}{64}$'],
              ['Sin devolver, la dorada que salió falta: quedan 2 doradas de 7 bolas.', { d: 0, q: 1, a: 'segunda, sin devolver: 2/7', b: '', r: '' }, '$\\tfrac27$'],
              ['Las dos son 3/8 por 2/7: sale 6/56, que dividido entre 2 es 3/28.', { b: '3/8 · 2/7 = 3/28', r: 'sin devolver' }, '$\\tfrac38 \\cdot \\tfrac27 = \\tfrac{3}{28}$'],
              ['Si lo segundo es de otro color, cuenta cuántas de ese color quedan.', { r: 'cuenta el color que se pide' }],
            ], 'Devolviendo, la bolsa no cambia; sin devolver, la segunda fracción se calcula con lo que queda.'),
          casillas('Hay **3** fichas rojas y **4** blancas. Se quiere **roja y después blanca**. Completa.',
            [['blanca, devolviendo', '4/7'], ['blanca, sin devolver', '2/3'], ['las dos, devolviendo', '12/49'], ['las dos, sin devolver', '2/7']], ['2/7', '4/7', '12/49', '7/49', '2/3', '3/7'],
            'Mira qué queda en la caja antes del segundo turno y luego multiplica con la primera.', '3/7 · 4/7 = 12/49, y 3/7 · 4/6 = 2/7.')],
        ['Paso a paso: ¿cambia o no cambia?',
          mira('Dos cosas son **independientes** cuando lo primero que pasa **no cambia** la probabilidad de lo segundo.',
            dosLados, { a: 0, b: 0, c: 0, d: 0, r: '¿lo primero cambia lo segundo?', s: '' }, 188, [
              ['La pregunta es siempre: la segunda vez, ¿hay los mismos casos?', {}],
              ['Tirar un dado dos veces: el segundo tiro tiene las mismas 6 caras.', { a: 1, r: 'mismos casos', s: 'independientes' }],
              ['Dos monitores del curso: para el segundo hay uno menos. Eso es ser dependientes.', { b: 1, r: 'cambian los casos', s: 'dependientes' }],
              ['Sacar un papelito, anotarlo y meterlo otra vez: la bolsa queda igual.', { c: 1, r: 'regresa: todo igual', s: 'independientes' }],
              ['Comerse dos galletas de una caja: la primera ya no puede volver a salir.', { d: 1, r: 'no regresa: cambia', s: 'dependientes' }],
              ['Si dependen, igual se multiplica, pero con la segunda ya cambiada.', { r: 'cambiada: otra fracción', s: 'dependientes' }],
            ], 'Son independientes si la segunda vez hay exactamente los mismos casos que la primera.'),
          toca('Toca las **dos** en que lo primero **no cambia** lo segundo.',
            ['Repartir dos turnos sin repetir persona', 'Lanzar un dado y después una moneda', 'Prestar dos libros de un estante, uno tras otro', 'Sacar una ficha, regresarla, revolver y sacar otra'],
            [1, 3], 'En dos de ellas algo se gasta y no vuelve.', 'El dado no toca la moneda, y la ficha regresa.')],
      ],
      'Al menos uno': [
        ['Paso a paso: que fallen los dos',
          mira('Dos personas lanzan **cada una por su lado**. Para saber si **alguna** acierta, primero se calcula que **fallen las dos**.',
            aro, { a: 0, b: 0, n: 0, al: 0, r: '4 · 5 = 20 casillas', s: '' }, 236, [
              ['Ana encesta con 1/4: una columna de cuatro. Beto con 2/5: dos filas de cinco.', { a: 1, b: 1, r: 'aciertos: 1/4 y 2/5' }],
              ['Fallar es lo contrario: Ana falla con 3/4 y Beto con 3/5.', { r: 'fallos: 3/4 y 3/5' }, '$1 - \\tfrac14 = \\tfrac34$'],
              ['Las casillas donde fallan los dos son 9 de las 20.', { n: 1, r: '3/4 · 3/5 = 9/20', s: 'fallan los dos' }, '$\\tfrac34 \\cdot \\tfrac35 = \\tfrac{9}{20}$'],
              ['«Alguno acierta» son todas las demás casillas.', { a: 0, b: 0, al: 1, r: 'alguno: lo demás', s: 'todo menos «fallan los dos»' }],
              ['Se resta del todo, que es 20/20, y quedan 11/20.', { r: '20/20 − 9/20 = 11/20', s: 'al menos uno acierta' }, '$1 - \\tfrac{9}{20} = \\tfrac{11}{20}$'],
              ['No sumes 1/4 y 2/5: contarías dos veces las casillas donde aciertan ambos.', { al: 0, a: 1, b: 1, r: 'no se suman', s: 'la esquina se repite' }],
            ], 'Alguno acierta = 1 menos (falla el primero por falla el segundo).'),
          enFila('Dos timbres suenan con **1/2** y **2/7**, cada uno por su lado. Pon que **fallen** ambos, que suene **alguno** y que **suenen** ambos.',
            ['fallan ambos', 'alguno', 'suenan ambos'], ['11/14', '1/7', '9/14', '1/2', '5/14', '2/7'], ['5/14', '9/14', '1/7'],
            'Para los fallos usa lo contrario de cada uno. Para que suenen ambos, multiplica los aciertos.', '$\\tfrac12 \\cdot \\tfrac57 = \\tfrac{5}{14}$, alguno $\\tfrac{9}{14}$ y ambos $\\tfrac12 \\cdot \\tfrac27 = \\tfrac17$.')],
        ['Paso a paso: escoger dentro de un grupo',
          mira('En un club hay **14** mujeres y **16** hombres; juegan ajedrez **6** mujeres y **4** hombres. Escojamos entre quienes **no** juegan.',
            club, { a: 0, no: 0, m: 0, r: '14 y 16 personas', s: '' }, 190, [
              ['Pinta primero a quienes juegan ajedrez: 6 mujeres y 4 hombres.', { a: 1, r: 'juegan: 6 y 4' }],
              ['La elección es solo entre quienes no juegan. Ese es el nuevo total.', { no: 1, r: 'entre quienes no juegan' }],
              ['No juegan 14 − 6 = 8 mujeres y 16 − 4 = 12 hombres.', { r: '8 mujeres y 12 hombres' }, '$14 - 6 = 8$'],
              ['Renglón 1: el grupo tiene 8 más 12, o sea 20 personas.', { r: 'total: 8 + 12 = 20' }, '$8 + 12 = 20$'],
              ['Renglón 2: queremos que sea mujer; dentro del grupo hay 8.', { m: 1, r: 'sirven: 8', s: 'mujeres que no juegan' }],
              ['Renglón 3: 8 de 20, que dividiendo entre 4 es 2/5.', { r: '8/20 = 2/5', s: 'los 30 del club no van abajo' }, '$\\tfrac{8}{20} = \\tfrac25$'],
            ], 'La frase «entre quienes…» fija el total; después se cuenta cuántos de ese grupo sirven.'),
          casillas('Hay **20** niñas y **15** niños varones; llevan lonchera **7** niñas y **5** niños. Se escoge **entre los varones**. Probabilidad de **lonchera**.',
            [['total del grupo', '15'], ['llevan lonchera', '5'], ['probabilidad de lonchera', '1/3']], ['5', '35', '1/7', '15', '1/3', '12'],
            'Solo cuenta el grupo que se nombra al escoger; lo demás no entra.', 'Entre los 15 niños, 5: es 1/3.')],
      ],
      'Más difícil: completar la tabla': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con tablas y dos cosas seguidas.',
          errores, cuatro([['bajar solo arriba', 'bajar arriba y abajo'], ['dividir entre todos', 'entre el grupo dicho'], ['sumar dos seguidos', 'multiplicarlos'], ['sumar los aciertos', '1 − fallan todos']]), 196, [
            ['Error 1: sin devolver, restar 1 arriba y olvidar restar 1 también abajo.', { f1: 1 }],
            ['Error 2: usar todo el grupo cuando se escoge solo entre algunos.', { f2: 1 }],
            ['Error 3: sumar las probabilidades de dos cosas seguidas.', { f3: 1 }],
            ['Error 4: sumar aciertos para saber si alguno acierta.', { f4: 1 }],
            ['Moneda y dado: cara y un 6 son 1/2 por 1/6, que da 1/12.', {}, '$\\tfrac12 \\cdot \\tfrac16 = \\tfrac{1}{12}$'],
            ['Sumar daría 4/6: lograr las dos no puede ser más fácil que solo la cara.', {}],
          ], 'Revisa el total de cada paso y recuerda que dos cosas seguidas se multiplican.'),
        casillas('Hay **5** doradas y **4** azules. Se sacan dos **sin devolver**: primero **azul** y después **dorada**.',
          [['primera azul', '4/9'], ['segunda dorada', '5/8'], ['en ese orden', '5/18']], ['5/9', '5/8', '5/18', '4/9', '20/81'],
          'Después de la primera hay una bola menos, pero las doradas siguen completas.', '4/9 · 5/8 = 20/72, que es 5/18.')],
      ],
    },
    practica: {
      'Paso a paso: escoger entre todos': ['grupo-gafas'],
      'Paso a paso: el árbol de la bolsa': ['arbol-bolsa'],
      'Paso a paso: dos veces seguidas': ['devuelve-o-no'],
      'Paso a paso: ¿cambia o no cambia?': ['no-se-afectan'],
      'Paso a paso: que fallen los dos': ['fallan-todos'],
      'Paso a paso: escoger dentro de un grupo': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Mirar entre quiénes se escoge, ver qué queda, multiplicar los pasos y usar «todo menos ninguno».',
  });
}
;
//#archivo js/explora-det-icf-ma-base.js
// Lecciones muy detalladas del mundo «icf-ma-base» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mn = x => String(ent(x)).replace('-', '−');
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Recta de enteros: de lo a hi, entre x = 20 y x = 320, a la altura y. `cada`: cada cuántos se escribe el número.
  const px = (n, lo, hi) => 20 + (n - lo) / (hi - lo) * 300;
  const recta = (K, lo, hi, y, cada = 1) => {
    let h = K.l(12, y, 328, y, 'lm');
    for (let n = lo; n <= hi; n++) {
      const grande = n % cada === 0;
      h += K.l(px(n, lo, hi), y - (grande ? 5 : 3), px(n, lo, hi), y + (grande ? 5 : 3), n ? 'lm' : 'la gr');
      if (grande) h += K.t(px(n, lo, hi), y + 22, mn(n), n ? 's tm' : 's ta');
    }
    return h;
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 8, y, 158, 32, v[`m${i}`], 'ff') + K.l(26, y + 28, 148, y + 28, 'lf') + caja(K, 174, y, 158, 32, v[`b${i}`], 'fo'));
    }
    return h;
  };

  // ============================================================================================ 1 · enteros: deber y tener
  const fila = (v, K) => {
    const y = 104, X = n => px(n, -8, 8);
    let h = K.t(170, 28, v.t, 'ta') + K.l(12, y, 328, y, 'lm');
    for (let n = -8; n <= 8; n++) {
      h += K.l(X(n), y - 5, X(n), y + 5, 'lm');
      const f = n > 0 ? v.p : n < 0 ? v.n : v.z;
      h += K.f(f, K.t(X(n), y + 22, mn(n), n > 0 ? 's ta' : n < 0 ? 's tf' : 's'));
    }
    for (let n = 1; n <= 4; n++) h += K.f(clip(v.p * 4 - n + 1), K.c(X(n), y, 5, 'fA'));
    h += K.f(v.d, K.c(X(-2), y, 6, 'fF') + K.ar(X(-2), 62, X(-2), y - 11, 'lf') + K.t(X(-2), 54, 'debes 2', 's tf'));
    return h + K.f(v.w, K.t(260, y + 48, 'positivos', 'ta') + K.t(80, y + 48, 'negativos', 'tf')) + K.t(170, 182, v.r, 'tg');
  };
  const ubica = (v, K) => {
    const y = 108, X = n => px(n, -8, 8), x = v.x;
    let h = K.t(170, 26, v.t, 'ta') + K.l(12, y, 328, y, 'lm');
    for (let n = -8; n <= 8; n++) h += K.l(X(n), y - 5, X(n), y + 5, n ? 'lm' : 'la gr');
    h += K.t(X(0), y + 22, '0', 's') + K.t(X(2), y + 22, '2', 's');
    h += K.f(v.c, K.l(X(0), y - 16, X(1), y - 16, 'lg gr') + K.l(X(1), y - 16, X(2), y - 16, 'la gr') + K.t(X(1), y - 28, '2 pasos', 's tg'));
    h += K.f(v.a, K.ar(X(0), y - 26, X(x), y - 26, 'lg gr') + K.t(X(x / 2), y - 36, `${Math.abs(ent(x))} rayitas`, 's tg'));
    h += K.f(v.m, K.c(X(-x), y, 6, 'fG') + K.t(X(-x), y + 40, 'opuesto', 's tg') + K.l(X(0), 56, X(0), y - 8, 'lm d'));
    h += K.f(v.q, K.c(X(x), y, 6, 'fA') + K.t(X(x), y + 40, mn(x), 'ta'));
    return h + K.t(170, 180, v.r, 'tg');
  };
  const termo = (v, K) => {
    const Y = t => 102 - t * 9, x = v.x;
    let h = K.r(48, 18, 14, 164, 'fc', 7) + K.r(51, Y(x), 8, 182 - Y(x), x < 0 ? 'fF' : 'fA', 3) + K.c(55, 188, 12, x < 0 ? 'fF' : 'fA');
    for (let t = -8; t <= 8; t += 4) h += K.l(62, Y(t), 69, Y(t), t ? 'lm' : 'la') + K.t(40, Y(t) + 4, mn(t), t ? 's tm' : 's ta', 'end');
    h += K.t(76, Y(x) + 5, `${mn(x)} °C`, 'ta', 'start');
    return h + K.t(238, 52, v.a, 'ta') + K.t(238, 100, v.b, '') + K.t(238, 148, v.c, 'tg');
  };
  const signosDos = (v, K) => {
    const y = 114, X = n => px(n, -8, 8), x = v.x;
    return K.t(170, 34, v.t, 'b ta') + recta(K, -8, 8, y) + K.c(X(0), y, 5, 'fc') +
      K.ar(X(0), y - 28, X(x), y - 28, x < 0 ? 'lf gr' : 'la gr') + K.c(X(x), y, 6, x < 0 ? 'fF' : 'fA') + K.t(170, 174, v.r, 'b tg');
  };
  const viaje = (v, K) => {
    const y = 128, X = n => px(n, -8, 8), x = v.x;
    let h = K.t(170, 18, v.t, 'ta');
    [[v.c1, v.u1, 62], [v.c2, v.u2, 170], [v.c3, v.u3, 278]].forEach(([s, u, cx]) => { h += K.f(v.k, caja(K, cx - 50, 30, 100, 30, s, u > 0.5 ? 'fg' : 'fc', 's')); });
    h += recta(K, -8, 8, y) + K.c(X(-2), y, 10, 'fn d') + K.c(X(6), y, 5, 'fg');
    h += K.ar(X(6), y - 26, X(x), y - 26, 'la gr') + (Math.abs(x - 6) > 0.5 ? K.t(X((6 + x) / 2), y - 36, mn(x - 6), 'ta') : '');
    return h + K.c(X(x), y, 6, 'fA') + K.t(170, 182, v.r, 'tg');
  };
  const grupos = (v, K) => {
    let h = '';
    const g = ent(v.g), n = 5;
    for (let i = 0; i < g; i++) {
      h += K.r(88, 12 + i * 34, n * 32 + 8, 28, 'fn', 8) + K.t(76, 31 + i * 34, `${i + 1}`, 's tm', 'end');
      for (let j = 0; j < n; j++) h += K.c(108 + j * 32, 26 + i * 34, 9, v.neg > 0.5 ? 'ff' : 'fa') + K.t(108 + j * 32, 30 + i * 34, v.neg > 0.5 ? '−' : '+', 's');
    }
    return h + K.t(170, 168, v.t, 'ta') + K.t(170, 194, v.r, 'b');
  };
  const volteo = (v, K) => {
    const y = 124, X = n => px(n, -15, 15), s = 1 - 2 * clip(v.g), a = v.a, n = v.n;
    let h = K.t(170, 22, v.t, 'ta') + recta(K, -15, 15, y, 5) + K.c(X(-15), y, 11, 'fn d');
    for (let i = 0; i < n - 0.02 && i < 5; i++) {
      const p = X(a * i * s), q = X(a * (i + clip(n - i)) * s);
      h += `<path class="xl ${s < 0 ? 'la' : 'lg'} gr" d="M${K.n(p)} ${y} Q${K.n((p + q) / 2)} ${K.n(y - 52 * Math.abs(s) - 4)} ${K.n(q)} ${y}"/>`;
    }
    h += K.f(clip(n), K.t(170, 58, `salto ${mn(a)} · veces ${mn(ent(n) * (v.g > 0.5 ? -1 : 1))}`, 's'));
    return h + K.c(X(0), y, 5, 'fc') + K.c(X(a * n * s), y, 6, 'fA') + K.t(170, 180, v.r, 'b tg');
  };
  const dosPreguntas = (v, K) => {
    const val = [2, 3, 6], neg = [v.a, v.b, v.c].map(a => a > 0.5), con = val.map((n, i) => (neg[i] ? -n : n));
    const prod = con.reduce((a, b) => a * b, 1), suma = con.reduce((a, b) => a + b, 0);
    let h = '';
    con.forEach((n, i) => { const x = 80 + i * 90; h += caja(K, x - 30, 10, 60, 42, mn(n), neg[i] ? 'ff' : 'fa', 'b'); });
    h += K.r(20, 68, 142, 70, prod < 0 ? 'ff' : 'fa', 10) + K.t(91, 90, 'producto', 's tm') + K.t(91, 123, mn(prod), 'B');
    h += K.r(178, 68, 142, 70, suma < 0 ? 'ff' : 'fa', 10) + K.t(249, 90, 'suma', 's tm') + K.t(249, 123, mn(suma), 'B');
    return h + K.t(170, 168, v.t, 'tg');
  };
  const banco = (v, K) => {
    const y = 112, X = n => px(n, -20, 30), x = v.x;
    let h = K.t(170, 22, v.t, 'ta') + K.t(170, 52, v.op, 'b') + K.r(20, y - 7, X(0) - 20, 14, 'ff sn', 3) + K.l(12, y, 328, y, 'lm');
    for (let n = -20; n <= 30; n += 10) h += K.l(X(n), y - 6, X(n), y + 6, n ? 'lm' : 'la gr') + K.t(X(n), y + 23, mn(n), n ? 's tm' : 's ta');
    h += K.ar(X(v.de), y - 22, X(x), y - 22, x < v.de ? 'lf gr' : 'la gr') + K.c(X(v.de), y, 4, 'fg') + K.c(X(x), y, 7, x < 0 ? 'fF' : 'fA');
    return h + K.f(v.rojo, K.t(X(-10), y + 42, 'en rojo', 's tf')) + K.t(170, 180, v.r, 'b tg');
  };

  xpDetalla('icf-ma-base-1', {
    antes: [
      ['Desde cero: contar hacia los dos lados',
        xpMira('dibujo', 'Empecemos desde cero: los números en **fila**. Esa fila se llama **recta numérica**.',
          { dib: fila, v: { p: 0, z: 0, n: 0, d: 0, w: 0, t: 'una fila de números', r: '' }, alto: 192 }, [
            ['Para contar cosas usamos 1, 2, 3, 4. Van en fila, cada uno a un paso del anterior.', { p: 1, t: 'para contar' }],
            ['Antes del 1 va el 0. El cero quiere decir que no hay nada.', { z: 1, t: 'el cero: nada', r: '0 pesos: no tienes ni debes' }],
            ['Si no tienes plata y además debes 2 mil, estás por debajo de la nada.', { d: 1, t: 'deber es menos que nada', r: '' }],
            ['La fila sigue a la izquierda: −1, −2, −3. El signo − se lee «menos».', { n: 1, r: '−2 se lee «menos dos»' }, '$-2$'],
            ['A la derecha del 0 están los positivos. A la izquierda, los negativos.', { d: 0, w: 1, t: 'dos lados', r: '' }],
            ['Todos estos números sin pedazos, con el 0 incluido, se llaman enteros.', { t: 'los números enteros', r: '… −2, −1, 0, 1, 2 …' }],
          ], 'La recta tiene el 0 en medio: positivos a la derecha y negativos, con signo −, a la izquierda.'),
        xpHaz('casillas', 'Escribe el número que le toca a cada situación. El 0 es no tener nada, o el nivel del mar.',
          { filas: [{ tex: '$\\text{tener 9 mil}$', r: '9' }, { tex: '$\\text{deber 8 mil}$', r: '−8' }, { tex: '$\\text{7 m bajo el mar}$', r: '−7' }], fichas: ['9', '−9', '8', '−8', '7', '−7'], pista: 'Lo que se tiene es positivo; lo que se debe o está debajo lleva signo menos.' },
          'Tener o estar arriba es positivo; deber o estar debajo es negativo.')],
    ],
    previo: {
      'Repetir deudas': [['Desde cero: qué es multiplicar',
        xpMira('dibujo', 'Antes de seguir: ¿qué es **multiplicar**? Es contar grupos iguales sin contar de uno en uno.',
          { dib: grupos, v: { g: 1, neg: 0, t: '1 grupo de 5', r: '5' }, alto: 204 }, [
            ['Aquí hay un grupo de 5 monedas. Son 5.', {}, '$5$'],
            ['Con 2 grupos iguales son 5 más 5: diez monedas.', { g: 2, t: '2 grupos de 5', r: '5 + 5 = 10' }, '$5 + 5 = 10$'],
            ['Con 4 grupos son 5 + 5 + 5 + 5. Eso se escribe corto: 5 · 4.', { g: 4, t: '4 grupos de 5', r: '5 · 4 = 20' }, '$5 \\cdot 4 = 20$'],
            ['El punto · y el signo × quieren decir lo mismo: «por».', { t: '5 · 4 se lee «cinco por cuatro»' }, '$5 \\cdot 4 = 5 \\times 4$'],
            ['Los números que se multiplican se llaman factores. El resultado se llama producto.', { t: 'factores: 5 y 4', r: 'producto: 20' }, '$5 \\cdot 4 = 20$'],
            ['Si cada moneda fuera una deuda de mil, 4 grupos de −5 darían −20.', { neg: 1, t: '4 grupos de deudas', r: '(−5) · 4 = −20' }, '$(-5) \\cdot 4 = -20$'],
          ], 'Multiplicar es repetir grupos iguales. Los números que se multiplican son factores y el resultado, producto.'),
        xpHaz('casillas', 'Cada cuenta dice de cuánto es el grupo y cuántos grupos hay. Pon cada producto.',
          { filas: [{ tex: '$6 \\cdot 3$', r: '18' }, { tex: '$(-7) \\cdot 2$', r: '−14' }], fichas: ['18', '9', '−14', '14', '−5'], pista: 'La primera es 6 tres veces. La segunda son dos deudas de 7.' },
          'Repetir algo positivo da positivo; repetir una deuda da una deuda más grande.')]],
    },
    luego: {
      'Desde cero: deber y tener': [['Paso a paso: ubicar en la recta',
        xpMira('dibujo', 'A veces la recta trae **pocos números escritos** y toca contar rayitas. Vamos despacio.',
          { dib: ubica, v: { x: 0, c: 0, a: 0, m: 0, q: 0, t: 'solo están el 0 y el 2', r: '' }, alto: 192 }, [
            ['Del 0 al 2 hay dos pasos iguales: entonces cada rayita vale 1.', { c: 1, r: 'cada rayita vale 1' }],
            ['Para ubicar −7, sal del 0 y cuenta 7 rayitas hacia la izquierda.', { c: 0, a: 1, q: 1, x: -7, t: 'ubicar −7', r: 'siete a la izquierda' }, '$-7$'],
            ['¿Y qué es −(−7)? Un menos delante de un paréntesis pide el opuesto.', { a: 0, t: '−(−7): el opuesto de −7', r: '' }, '$-(-7)$'],
            ['El opuesto está a la misma distancia del 0, pero al otro lado.', { m: 1, r: 'misma distancia, otro lado' }],
            ['El opuesto de −7 queda 7 pasos a la derecha. Así que −(−7) es 7.', { r: '−(−7) = 7' }, '$-(-7) = 7$'],
            ['Igual con −(5): el opuesto de 5 está al otro lado. Es −5.', { x: 5, t: '−(5): el opuesto de 5', r: '−(5) = −5' }, '$-(5) = -5$'],
          ], 'Cuenta rayitas desde el 0. Un menos delante de un paréntesis cambia el número al otro lado del 0.'),
        xpHaz('recta', 'Arrastra la ficha al lugar de $-(-8)$, es decir, al opuesto de $-8$.', { modo: 'llegar', min: -8, max: 8, desde: -3, meta: 8 },
          'El opuesto de $-8$ está ocho pasos a la derecha del 0: es $8$.')]],
      'Subir y bajar': [['Paso a paso: varios cambios seguidos',
        xpMira('dibujo', 'Ahora **dos cambios**, uno tras otro. «Subir» es sumar y «bajar» es restar. El signo °C se lee «grados».',
          { dib: termo, v: { x: 1, a: 'al empezar: 1 °C', b: '', c: '' }, alto: 210 }, [
            ['Al empezar, el termómetro marca 1 grado. Ese es el punto de partida.', {}, '$1$'],
            ['Primer cambio: baja 6. Bajar es restar, así que escribimos 1 − 6.', { b: 'baja 6: 1 − 6' }, '$1 - 6$'],
            ['Del 1 al 0 hay un paso. Quedan 5 pasos más bajo cero: llegamos a −5.', { x: -5, b: '1 − 6 = −5' }, '$1 - 6 = -5$'],
            ['Segundo cambio: sube 3. Ojo: ahora se sale de −5, no de 1.', { c: 'sube 3: −5 + 3' }, '$-5 + 3$'],
            ['Tres pasos hacia arriba desde −5 son −4, −3 y −2.', { x: -2, c: '−5 + 3 = −2' }, '$-5 + 3 = -2$'],
            ['Al final marca 2 grados bajo cero. Se hace un cambio a la vez, en orden.', { a: 'al final: −2 °C' }, '$1 - 6 + 3 = -2$'],
          ], 'Cada cambio parte de donde quedó el anterior: subir suma y bajar resta, pasando por el cero.'),
        xpHaz('casillas', 'Amanece a −8 °C, sube 11 grados y después baja 9. Pon la temperatura que queda tras cada cambio.',
          { filas: [{ tex: '$\\text{al subir 11}$', r: '3' }, { tex: '$\\text{al bajar 9}$', r: '−6' }], fichas: ['3', '−3', '−6', '6', '19', '2'], pista: 'Primero sube desde −8. El segundo cambio parte del resultado del primero.' },
          '$-8 + 11 = 3$ y después $3 - 9 = -6$ grados.')]],
      'Restar es al revés': [['Desde cero: dos signos juntos',
        xpMira('dibujo', 'A veces salen **dos signos seguidos**, como $-(-3)$. El paréntesis solo los separa. Veamos los cuatro casos.',
          { dib: signosDos, v: { x: 0, t: 'dos signos', r: '' }, alto: 190 }, [
            ['Sumar un positivo, + (+3): son 3 pasos a la derecha, igual que + 3.', { x: 3, t: '+ (+3)', r: 'es + 3' }, '$+(+3) = +3$'],
            ['Sumar un negativo, + (−3): agregas una deuda. Vas 3 pasos a la izquierda.', { x: -3, t: '+ (−3)', r: 'es − 3' }, '$+(-3) = -3$'],
            ['Restar un positivo, − (+3): te quitan plata. También vas a la izquierda.', { t: '− (+3)', r: 'es − 3' }, '$-(+3) = -3$'],
            ['Restar un negativo, − (−3): te quitan una deuda. Vas a la derecha.', { x: 3, t: '− (−3)', r: 'es + 3' }, '$-(-3) = +3$'],
            ['El truco: si los dos signos son iguales queda +. Si son distintos queda −.', { t: 'iguales +, distintos −', r: '' }],
          ], 'Dos signos iguales juntos dan +; dos signos distintos dan −. Así queda un solo movimiento.'),
        xpHaz('casillas', 'Cambia cada pareja de signos por **un solo** signo.',
          { filas: [{ tex: '$+\\,(-9)$', r: '− 9' }, { tex: '$-\\,(-5)$', r: '+ 5' }, { tex: '$-\\,(+8)$', r: '− 8' }], fichas: ['+ 9', '− 9', '+ 5', '− 5', '− 8', '+ 8'], pista: 'Mira si los dos signos son iguales o distintos.' },
          'Distintos dan menos; iguales dan más.')],
      ['Paso a paso: armar un viaje',
        xpMira('dibujo', 'El **saldo** es lo que tienes o debes. Reto: pasar de un saldo de 6 a uno de −2 usando **dos tarjetas**.',
          { dib: viaje, v: { x: 6, k: 0, c1: '+ (−5)', c2: '− (−1)', c3: '− 3', u1: 0, u2: 0, u3: 0, t: 'salir de 6, llegar a −2', r: '' }, alto: 192 }, [
            ['Primero mira cuánto falta: de 6 a −2 hay 8 pasos hacia la izquierda.', { r: 'hay que bajar 8' }, '$6 \\to -2$'],
            ['Traduce cada tarjeta a un solo signo: + (−5) es − 5 y − (−1) es + 1.', { k: 1, r: 'valen −5, +1 y −3' }],
            ['Busca dos tarjetas que juntas bajen 8: la de −5 y la de −3.', { u1: 1, u3: 1, r: '−5 y −3 bajan 8' }, '$-5 - 3 = -8$'],
            ['Pruébalo. Desde el 6 bajas 5 y quedas en 1.', { x: 1, r: '6 − 5 = 1' }, '$6 - 5 = 1$'],
            ['Bajas 3 más y llegas a −2. Esa era la meta.', { x: -2, r: '1 − 3 = −2: llegaste' }, '$1 - 3 = -2$'],
            ['Con −5 y +1 solo bajarías 4 y caerías en 2. Esa pareja no sirve.', { x: 2, u3: 0, u2: 1, r: '6 − 5 + 1 = 2: no es' }, '$6 - 5 + 1 = 2$'],
          ], 'Mira cuánto hay que subir o bajar, convierte cada tarjeta a un signo y busca la pareja que lo logra.'),
        xpHaz('fichas', 'Quieres ir de $7$ a $-1$. Pon en la caja las **dos** tarjetas que juntas te llevan.',
          { slots: [{ x: 170, y: 40, w: 210, h: 56, n: 2, et: 'dos tarjetas' }], fichas: ['− 6', '+ (−2)', '− (−5)', '+ 4', '− 3'], meta: [['− 6', '+ (−2)']], alto: 96, pista: 'De 7 a −1 hay que bajar 8. Escribe primero cuánto sube o baja cada tarjeta.' },
          '$7 - 6 + (-2) = -1$: entre las dos bajan 8.')]],
      'Repetir deudas': [['Paso a paso: elegir salto y veces',
        xpMira('dibujo', 'Reto: caer en **−15** con saltos iguales y con las **veces negativas**. ¿De cuánto debe ser cada salto?',
          { dib: volteo, v: { a: 5, n: 0, g: 0, t: 'la meta es −15', r: '' }, alto: 194 }, [
            ['Veces negativas significa: armas la cadena y después la volteas en el 0.', { t: 'veces negativas: voltear' }],
            ['Probemos salto 5 y veces −3. Primero van tres saltos de 5, hasta 15.', { n: 3, r: '5 · 3 = 15' }, '$5 \\cdot 3 = 15$'],
            ['Como las veces son negativas, la cadena se voltea y cae en −15.', { g: 1, r: '5 · (−3) = −15' }, '$5 \\cdot (-3) = -15$'],
            ['Con salto −5 la cadena va a la izquierda y, al voltearla, cae en 15.', { a: -5, r: '(−5) · (−3) = 15: no' }, '$(-5) \\cdot (-3) = 15$'],
            ['Regla: con veces negativas, para caer en un negativo el salto es positivo.', { a: 5, r: 'salto positivo' }],
            ['También sirve salto 3 y veces −5. Busca dos números que multiplicados den 15.', { a: 3, n: 5, r: '3 · (−5) también da −15' }, '$3 \\cdot (-5) = -15$'],
          ], 'Signos distintos dan producto negativo. Busca dos números que multiplicados den la cantidad y reparte los signos.'),
        xpHaz('saltos', 'Cada salto mide $7$. Mueve la punta hasta el aro, en $-14$.', { a: 7, min: -15, max: 15, meta: -14 },
          '$7 \\cdot (-2) = -14$: dos saltos de 7, volteados.')],
      ['Paso a paso: producto y suma',
        xpMira('dibujo', 'Con 2, 3 y 6 miramos el **producto** (multiplicarlos) y la **suma** (juntarlos). Queremos producto positivo y suma negativa.',
          { dib: dosPreguntas, v: { a: 0, b: 0, c: 0, t: 'todos positivos' }, alto: 184 }, [
            ['Con los tres positivos: el producto es 36 y la suma es 11.', {}, '$2 \\cdot 3 \\cdot 6 = 36$'],
            ['Con un solo menos, el producto sale negativo. Para que sea positivo van cero o dos.', { b: 1, t: 'un menos: producto negativo' }],
            ['Para una suma negativa, las deudas deben pesar más: menos al 3 y al 6.', { c: 1, t: 'menos a los grandes' }],
            ['Para sumar junta lo bueno, 2, y las deudas, 9. Ganan las deudas.', { t: '2 − 9 = −7' }, '$2 + (-3) + (-6) = -7$'],
            ['El producto tiene dos menos, un número par: queda en 36. Se cumplen las dos.', { t: 'las dos se cumplen' }, '$2 \\cdot (-3) \\cdot (-6) = 36$'],
            ['Si los menos van en el 2 y el 3, la suma da 1: ya no es negativa.', { a: 1, c: 0, t: 'así no: la suma es positiva' }, '$-2 - 3 + 6 = 1$'],
          ], 'El producto mira cuántos signos menos hay; la suma mira qué pesa más, lo positivo o las deudas.'),
        xpHaz('casillas', 'Con los números $-2$, $3$ y $-7$, pon el producto y la suma.',
          { filas: [{ tex: '$\\text{producto}$', r: '42' }, { tex: '$\\text{suma}$', r: '−6' }], fichas: ['42', '−42', '−6', '6', '12', '−12'], pista: 'Para el producto cuenta los menos. Para la suma junta las deudas y compáralas con el 3.' },
          'Producto: $(-2) \\cdot 3 \\cdot (-7) = 42$. Suma: $3 - 9 = -6$.')]],
      'Más difícil: la distancia entre dos números': [['Paso a paso: una cuenta de banco',
        xpMira('dibujo', 'En un problema de plata, el **saldo** es lo que hay en la cuenta. Pagar resta y recibir suma.',
          { dib: banco, v: { x: 20, de: 20, rojo: 0, t: 'saldo al empezar', op: '', r: '20 mil' }, alto: 192 }, [
            ['La cuenta empieza con 20 mil pesos a favor.', {}, '$20$'],
            ['Se paga un recibo de 32 mil, más de lo que hay: 20 − 32 = −12.', { x: -12, t: 'recibo: sale plata', op: '20 − 32', r: '−12 mil' }, '$20 - 32 = -12$'],
            ['Un saldo negativo se llama «estar en rojo»: le debes 12 mil al banco.', { rojo: 1, t: 'estar en rojo' }],
            ['El banco cobra 3 mil más por eso. Otra resta, desde −12.', { de: -12, x: -15, t: 'cobro del banco', op: '−12 − 3', r: '−15 mil' }, '$-12 - 3 = -15$'],
            ['Llega un pago de 40 mil. Entra plata: se suma desde −15.', { de: -15, x: 25, t: 'pago: entra plata', op: '−15 + 40', r: '25 mil' }, '$-15 + 40 = 25$'],
            ['El saldo final es 25 mil, positivo: queda plata a favor.', { t: 'saldo final: a favor' }, '$20 - 32 - 3 + 40 = 25$'],
          ], 'Escribe con signo menos lo que sale y con más lo que entra, y haz un movimiento a la vez.'),
        xpHaz('casillas', 'Hay 15 mil. Se paga un recibo de 24 mil, cobran 2 mil y luego llegan 20 mil. Pon el saldo tras cada paso.',
          { filas: [{ tex: '$\\text{recibo}$', r: '−9' }, { tex: '$\\text{cobro}$', r: '−11' }, { tex: '$\\text{llegada}$', r: '9' }], fichas: ['−9', '9', '−11', '11', '−13', '31'], pista: 'Cada paso parte del saldo que dejó el anterior.' },
          '$15 - 24 = -9$, luego $-9 - 2 = -11$ y al final $-11 + 20 = 9$.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Mira los **cuatro errores** más comunes con signos. Conocerlos es la mejor forma de no caer.',
          { dib: errores, v: { m1: '−9 + 4 = −13', b1: '−9 + 4 = −5', f1: 0, m2: '−5 − 6 = 1', b2: '−5 − 6 = −11', f2: 0, m3: '3 − (−2) = 1', b3: '3 + 2 = 5', f3: 0, m4: '(−4)·(−2) = −8', b4: '(−4)·(−2) = 8', f4: 0 }, alto: 196 }, [
            ['Error 1: sumar los números sin mirar el signo.', { f1: 1 }],
            ['Subir 4 desde −9 acerca al cero: queda en −5, no en −13.', {}, '$-9 + 4 = -5$'],
            ['Error 2: bajar y que el resultado suba. Desde −5, bajar 6 llega a −11.', { f2: 1 }, '$-5 - 6 = -11$'],
            ['Error 3: restar un negativo como si fuera restar normal.', { f3: 1 }],
            ['Quitar una deuda hace subir: 3 − (−2) es 3 + 2.', {}, '$3 - (-2) = 5$'],
            ['Error 4: en un producto, dos signos menos dan positivo.', { f4: 1 }, '$(-4) \\cdot (-2) = 8$'],
          ], 'Subir acerca al cero desde abajo, bajar aleja, restar un negativo sube y menos por menos da más.'),
        xpHaz('casillas', 'Resuelve sin caer en las trampas.',
          { filas: [{ tex: '$-14 + 6$', r: '−8' }, { tex: '$-7 - 9$', r: '−16' }, { tex: '$(-3) \\cdot (-6)$', r: '18' }], fichas: ['−8', '−20', '−16', '2', '18', '−18'], pista: 'Piensa en la recta: ¿hacia qué lado se mueve? En el producto, cuenta los menos.' },
          '$-14 + 6 = -8$, $-7 - 9 = -16$ y dos menos dan $18$.')]],
    },
    practica: {
      'Paso a paso: ubicar en la recta': ['recta-muda'],
      'Paso a paso: varios cambios seguidos': ['termometro-cambio'],
      'Paso a paso: armar un viaje': ['arma-viaje'],
      'Paso a paso: elegir salto y veces': ['taller-saltos'],
      'Paso a paso: producto y suma': ['signos-condiciones'],
      'Paso a paso: una cuenta de banco': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'La recta y los signos, subir y bajar, dos signos juntos, multiplicar, producto y suma, y la plata paso a paso.',
  });

  // ============================================================================================ 2 · fracciones con barras
  const repartir = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    [60, 170, 280].forEach(x => { h += K.f(v.p, K.c(x, 128, 44, 'fn')); });
    for (let i = 0; i < 12; i++) {
      const m = clip(v.m * 12 - i), k = i % 3, j = Math.floor(i / 3);
      const x = K.lerp(95 + (i % 6) * 30, [60, 170, 280][k] - 13 + (j % 2) * 26, m), y = K.lerp(42 + Math.floor(i / 6) * 26, 115 + Math.floor(j / 2) * 26, m);
      h += K.c(x, y, 10, 'fg');
    }
    return h + K.t(170, 196, v.r, 'b tg');
  };
  const cinta = (v, K) => {
    const X = cm => 20 + cm * 15, c = ent(v.c), k = ent(v.k);
    let h = K.t(170, 30, v.t, 'ta') + K.r(20, 60, 300, 38, 'fc', 4) + K.r(20, 60, 60 * v.k, 38, 'fa', 4);
    for (let i = 1; i <= c && i <= 4; i++) h += K.l(X(4 * i), 52, X(4 * i), 106, 'lg gr') + K.t(X(4 * i), 122, `${4 * i}`, 's tg');
    h += K.t(20, 122, '0', 's tm') + K.t(328, 122, '20 cm', 's tm', 'end');
    if (c >= 4) for (let i = 0; i < 5; i++) h += K.t(X(4 * i + 2), 84, '4 cm', i < k ? 's ta' : 's tm');
    return h + K.t(170, 158, v.r, 'b');
  };
  const simplifica = (v, K) => {
    const n = ent(v.n);
    let h = K.t(170, 24, v.t, 'ta') + K.r(30, 46, 280, 46, 'fc', 3) + K.r(30, 46, 120, 46, 'fa', 3);
    for (let i = 1; i < n; i++) h += K.l(30 + 280 * i / n, 46, 30 + 280 * i / n, 92, 'lm');
    h += K.l(150, 38, 150, 100, 'la d') + K.t(90, 116, 'lo pintado', 's ta');
    return h + K.t(170, 150, v.fr, 'B ta') + K.t(170, 180, v.r, 'tg');
  };
  const comun = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    [[40, 2 / 5, 5, 'fa', v.f1], [92, 1 / 3, 3, 'fg', v.f2]].forEach(([y, f, n, tono, fr]) => {
      h += K.r(20, y, 240, 30, 'fc', 3) + K.r(20, y, 240 * f, 30, tono, 3);
      for (let i = 1; i < n; i++) h += K.f(1 - v.d, K.l(20 + 240 * i / n, y, 20 + 240 * i / n, y + 30, ''));
      for (let i = 1; i < 15; i++) h += K.f(v.d, K.l(20 + 16 * i, y, 20 + 16 * i, y + 30, 'lm'));
      h += K.t(300, y + 21, fr, 'b');
    });
    return h + K.t(170, 154, v.l1, 's ta') + K.t(170, 176, v.l2, 's tg');
  };
  const enMedio = (v, K) => {
    const X = u => 20 + 300 * u, y = 102;
    let h = K.t(170, 24, v.t, 'ta') + K.l(20, y, 320, y, 'lm') + K.l(20, y - 9, 20, y + 9, '') + K.l(320, y - 9, 320, y + 9, '') + K.t(20, y + 26, '0', 's tm') + K.t(320, y + 26, '1', 's tm');
    for (let i = 1; i < 6; i++) h += K.f(v.s, K.l(X(i / 6), y - 8, X(i / 6), y + 8, 'lm'));
    for (let i = 1; i < 12; i += 2) h += K.f(v.d, K.l(X(i / 12), y - 5, X(i / 12), y + 5, 'lm'));
    h += K.c(X(1 / 2), y, 5, 'fA') + K.c(X(2 / 3), y, 5, 'fA') + K.l(X(1 / 2), 76, X(1 / 2), y - 6, 'la d') + K.l(X(2 / 3), 76, X(2 / 3), y - 6, 'la d');
    h += K.t(X(1 / 2) - 6, 68, v.l1, 'ta') + K.t(X(2 / 3) + 6, 68, v.l2, 'ta');
    h += K.f(v.p, K.c(X(7 / 12), y, 6, 'fG') + K.l(X(7 / 12), y + 8, X(7 / 12), y + 24, 'lg') + K.t(X(7 / 12), y + 42, '7/12', 'b tg'));
    return h + K.t(170, 178, v.r, '');
  };
  const tanque = (v, K) => {
    const Y = u => 188 - 168 * u;
    let h = K.r(40, 20, 72, 168, 'fc', 6) + K.r(40, Y(v.h), 72, 168 * v.h, 'fa', 6);
    for (let i = 1; i < 12; i++) h += K.f(v.d, K.l(40, Y(i / 12), 112, Y(i / 12), 'lm'));
    h += K.f(v.u, K.r(38, Y(5 / 6), 76, 168 * (5 / 6 - 1 / 4), 'fg d', 4));
    h += K.t(120, Y(5 / 6) + 4, '5/6', 's ta', 'start') + K.t(120, Y(1 / 4) + 4, '1/4', 's tm', 'start');
    return h + K.t(244, 56, v.a, 'ta') + K.t(244, 104, v.b, '') + K.t(244, 152, v.c, 'tg');
  };
  const huerta = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    for (let f = 0; f < 3; f++) for (let c = 0; c < 5; c++) {
      h += K.r(61 + c * 44, 35 + f * 30, 42, 28, 'fc', 4);
      if (c < 3) h += K.f(v.a, K.r(61 + c * 44, 35 + f * 30, 42, 28, 'fa', 4));
      if (c < 3 && f === 0) h += K.f(v.b, K.r(61 + c * 44, 35 + f * 30, 42, 28, 'fG', 4));
    }
    return h + K.t(170, 150, v.r1, '') + K.t(170, 178, v.r2, 'b tg');
  };
  const sueldo = (v, K) => {
    let h = K.t(170, 18, 'sueldo: 900 mil', 'ta') + K.r(20, 50, 300, 40, 'fc', 3);
    [[v.a, 20, 100, 'fa', 'transporte', '300 mil'], [v.b, 120, 60, 'fg', 'mercado', '180 mil'], [v.c, 180, 140, 'fo', 'queda', '420 mil']].forEach(([f, x, w, tono, n, val]) => {
      h += K.f(f, K.r(x, 50, w, 40, tono, 3) + K.t(x + w / 2, 40, n, 's') + K.t(x + w / 2, 110, val, 's'));
    });
    return h + K.t(170, 148, v.r1, '') + K.t(170, 176, v.r2, 'tg');
  };

  xpDetalla('icf-ma-base-2', {
    antes: [
      ['Desde cero: repartir en partes iguales',
        xpMira('dibujo', 'Empecemos desde cero con una idea que las fracciones usan todo el tiempo: **repartir** en partes iguales.',
          { dib: repartir, v: { p: 0, m: 0, t: '12 arepas', r: '' }, alto: 206 }, [
            ['Aquí hay 12 arepas. Cada círculo es una arepa completa.', {}, '$12$'],
            ['Queremos dárselas a 3 personas, todas con la misma cantidad.', { p: 1, t: '3 platos iguales' }],
            ['Se entregan de a una, por turnos, hasta que no quede ninguna.', { m: 1, t: 'repartiendo por turnos' }],
            ['Cada plato queda con 4. Eso se escribe 12 ÷ 3 = 4.', { r: '12 ÷ 3 = 4' }, '$12 \\div 3 = 4$'],
            ['El signo ÷ se lee «dividido entre». Dividir es repartir en partes iguales.', { t: '÷ es «dividido entre»' }],
            ['Para comprobar: 3 platos de 4 son 3 · 4, que vuelve a dar 12.', { r: '3 · 4 = 12' }, '$3 \\cdot 4 = 12$'],
          ], 'Dividir es repartir en partes iguales: el total entre el número de partes dice cuánto vale cada una.'),
        xpHaz('casillas', 'Haz cada reparto: cuánto le toca a cada parte.',
          { filas: [{ tex: '$20 \\div 4$', r: '5' }, { tex: '$18 \\div 6$', r: '3' }, { tex: '$35 \\div 5$', r: '7' }], fichas: ['5', '16', '3', '12', '7', '30'], pista: 'Piensa: ¿cuántas veces cabe el segundo número en el primero?' },
          '$20 \\div 4 = 5$, porque $4 \\cdot 5 = 20$.')],
    ],
    luego: {
      'Desde cero: qué es una fracción': [['Paso a paso: cortar en partes iguales',
        xpMira('dibujo', 'Partamos una cinta de **20 cm** en 5 partes iguales. El signo cm se lee «centímetros» y mide largos.',
          { dib: cinta, v: { c: 0, k: 0, t: 'una cinta de 20 cm', r: '' }, alto: 172 }, [
            ['Según las partes se llaman: medios son 2, tercios 3, cuartos 4 y quintos 5.', { t: 'la queremos en quintos' }],
            ['Primero, cuánto mide cada parte: se reparten 20 cm entre 5.', { r: '20 ÷ 5 = 4 cm cada parte' }, '$20 \\div 5 = 4$'],
            ['El primer corte va a 4 cm de la punta, donde termina la primera parte.', { c: 1, r: 'primer corte: 4 cm' }],
            ['Los demás cortes se hallan sumando de a 4: 8, 12 y 16.', { c: 4, r: 'cortes: 4, 8, 12 y 16' }, '$4, \\; 8, \\; 12, \\; 16$'],
            ['Son 4 cortes para 5 partes: siempre hay un corte menos que partes.', { t: '5 partes iguales' }],
            ['Tres quintos son tres de esas partes: 4 + 4 + 4 son 12 cm.', { k: 3, r: '3/5 de la cinta = 12 cm' }, '$3 \\cdot 4 = 12$'],
          ], 'Divide el largo entre las partes: esa es la medida de cada una. Los cortes van sumando esa medida.'),
        xpHaz('fichas', 'Una cinta de **21 cm** se parte en **tercios**. Pon en qué centímetro va cada corte.',
          { slots: [{ x: 100, y: 28, w: 80, et: 'primer corte' }, { x: 240, y: 28, w: 80, et: 'segundo corte' }], fichas: ['3 cm', '7 cm', '10 cm', '14 cm', '18 cm'], meta: ['7 cm', '14 cm'], alto: 84, pista: 'Primero halla cuánto mide un tercio: reparte 21 entre 3.' },
          '$21 \\div 3 = 7$: los cortes van en 7 y en 14 cm.')]],
      'La misma cantidad': [['Paso a paso: simplificar y agrandar',
        xpMira('dibujo', 'Fracciones que valen lo mismo se llaman **equivalentes**. Reto: una igual a 6/14, pero con **más de 14** partes.',
          { dib: simplifica, v: { n: 14, fr: '6/14', t: 'seis de catorce partes', r: '' }, alto: 194 }, [
            ['Primero simplifica: dividir arriba y abajo entre el mismo número.', { r: 'simplificar: usar menos partes' }],
            ['6 y 14 se dividen entre 2. Queda 3/7: lo pintado no cambia.', { n: 7, fr: '3/7', t: 'pedazos más grandes', r: '6 ÷ 2 = 3 y 14 ÷ 2 = 7' }, '$\\tfrac{6}{14} = \\tfrac37$'],
            ['Ya no se puede más: ningún número mayor que 1 divide a 3 y a 7.', { r: '3/7 es la más sencilla' }],
            ['Ahora agranda: multiplica arriba y abajo por 3. Queda 9/21.', { n: 21, fr: '9/21', t: 'pedazos más pequeños', r: '3 · 3 = 9 y 7 · 3 = 21' }, '$\\tfrac37 = \\tfrac{9}{21}$'],
            ['9/21 mide igual que 6/14 y tiene más de 14 partes: sirve.', { r: 'sirve: 21 es más que 14' }, '$\\tfrac{6}{14} = \\tfrac{9}{21}$'],
          ], 'Simplifica primero y después multiplica arriba y abajo por un mismo número hasta tener las partes que piden.'),
        xpHaz('casillas', 'Busca la fracción equivalente que pide cada renglón.',
          { filas: [{ tex: '$\\tfrac{8}{14} \\text{ más sencilla}$', r: '4/7' }, { tex: '$\\tfrac56 \\text{ en 18 partes}$', r: '15/18' }], fichas: ['4/7', '2/3', '15/18', '5/18', '6/7', '17/18'], pista: 'En la primera divide arriba y abajo. En la segunda mira por cuánto se multiplica el 6 para dar 18.' },
          '$\\tfrac{8}{14}$ entre 2 es $\\tfrac47$; $\\tfrac56$ por 3 es $\\tfrac{15}{18}$.')]],
      'Pedazos del mismo tamaño': [['Paso a paso: hallar el pedazo común',
        xpMira('dibujo', '¿En qué pedazos hay que cortar? Se busca un número de partes que **sirva para las dos** fracciones.',
          { dib: comun, v: { d: 0, f1: '2/5', f2: '1/3', t: '¿cuál es mayor: 2/5 o 1/3?', l1: '', l2: '' }, alto: 190 }, [
            ['Cuenta de 5 en 5: 5, 10, 15. Esos cortes sirven para los quintos.', { l1: 'de 5 en 5: 5, 10, 15' }],
            ['Cuenta de 3 en 3: 3, 6, 9, 12, 15. Esos sirven para los tercios.', { l2: 'de 3 en 3: 3, 6, 9, 12, 15' }],
            ['El primer número que sale en las dos listas es 15: cortamos en quinceavos.', { d: 1, t: 'las dos en quinceavos' }, '$15$'],
            ['Cada quinto se vuelve 3 quinceavos. Entonces 2/5 son 6/15.', { f1: '6/15' }, '$\\tfrac25 = \\tfrac{6}{15}$'],
            ['Cada tercio se vuelve 5 quinceavos. Entonces 1/3 son 5/15.', { f2: '5/15' }, '$\\tfrac13 = \\tfrac{5}{15}$'],
            ['Con pedazos iguales se cuenta: 6 es más que 5, así que 2/5 es mayor.', { t: '2/5 es mayor que 1/3' }, '$\\tfrac{6}{15} > \\tfrac{5}{15}$'],
          ], 'El pedazo común es el primer número que sale al contar de a un denominador y de a el otro.'),
        xpHaz('casillas', 'Pon el **primer** número de partes que sirve para las dos clases de pedazos.',
          { filas: [{ tex: '$\\text{sextos y novenos}$', r: '18' }, { tex: '$\\text{medios y quintos}$', r: '10' }], fichas: ['18', '24', '10', '7', '20', '9'], pista: 'Cuenta de a uno y de a otro hasta que un número se repita.' },
          'De 6 en 6 y de 9 en 9, el primero que coincide es 18.')],
      ['Paso a paso: una fracción en medio',
        xpMira('dibujo', 'Reto: encontrar una fracción que quede **entre** 1/2 y 2/3. En la recta se ve muy bien.',
          { dib: enMedio, v: { s: 0, d: 0, p: 0, l1: '1/2', l2: '2/3', t: '¿qué hay entre 1/2 y 2/3?', r: '' }, alto: 192 }, [
            ['Pasamos las dos a sextos: 1/2 son 3/6 y 2/3 son 4/6.', { s: 1, l1: '3/6', l2: '4/6' }, '$\\tfrac36 \\text{ y } \\tfrac46$'],
            ['Entre 3 y 4 sextos no cabe ningún sexto: son vecinos.', { r: 'vecinos: no hay sitio' }],
            ['Cortamos cada sexto en dos y salen doceavos: 6/12 y 8/12.', { d: 1, l1: '6/12', l2: '8/12', r: 'ahora son doceavos' }, '$\\tfrac{6}{12} \\text{ y } \\tfrac{8}{12}$'],
            ['Entre 6 y 8 está el 7: la fracción 7/12 queda en medio.', { p: 1, r: 'entre 6 y 8 está el 7' }, '$\\tfrac{6}{12} < \\tfrac{7}{12} < \\tfrac{8}{12}$'],
            ['Regla: si quedan vecinas, usa el doble de partes y vuelve a mirar.', { r: 'vecinas: doble de partes' }],
          ], 'Pasa las dos a pedazos del mismo tamaño; si son vecinas, corta más fino hasta que quepa una en medio.'),
        xpHaz('barras', 'Corta la barra en **octavos** y toma una fracción que quede entre $\\tfrac14$ y $\\tfrac12$.', { meta: [3, 8], d: 4, cortar: true, dpide: 8 },
          'En octavos, $\\tfrac14 = \\tfrac28$ y $\\tfrac12 = \\tfrac48$: en medio queda $\\tfrac38$.')],
      ['Paso a paso: restar pedazos',
        xpMira('dibujo', '**Restar** fracciones es ver cuánto salió. Un tanque estaba lleno hasta 5/6 y después de usarlo quedó en 1/4.',
          { dib: tanque, v: { h: 5 / 6, d: 0, u: 0, a: 'antes: 5/6', b: '', c: '' }, alto: 200 }, [
            ['Al principio el agua llega a 5/6 de la altura del tanque.', {}, '$\\tfrac56$'],
            ['Después de usar agua, el nivel baja y queda en 1/4.', { h: 0.25, u: 1, b: 'quedó: 1/4' }, '$\\tfrac14$'],
            ['Lo usado es lo de antes menos lo que quedó: 5/6 − 1/4.', { c: 'usado: ¿cuánto?' }, '$\\tfrac56 - \\tfrac14$'],
            ['Sextos y cuartos no miden igual. Pasamos los dos a doceavos.', { d: 1, a: 'antes: 10/12', b: 'quedó: 3/12' }, '$\\tfrac56 = \\tfrac{10}{12}, \\; \\tfrac14 = \\tfrac{3}{12}$'],
            ['Se restan los de arriba: 10 − 3 = 7. El 12 de abajo no cambia.', { c: 'usado: 7/12' }, '$\\tfrac{10}{12} - \\tfrac{3}{12} = \\tfrac{7}{12}$'],
            ['Comprueba juntando: 7/12 usados más 3/12 que quedan son 10/12.', {}, '$\\tfrac{7}{12} + \\tfrac{3}{12} = \\tfrac{10}{12}$'],
          ], 'Para restar, pasa a pedazos del mismo tamaño y resta solo los de arriba; el de abajo no cambia.'),
        xpHaz('barras', 'Una jarra estaba llena hasta $\\tfrac23$ y quedó en $\\tfrac16$. Corta la barra y marca la parte que se sirvió.', { meta: [1, 2], d: 3, cortar: true },
          '$\\tfrac46 - \\tfrac16 = \\tfrac36$, que es la mitad de la jarra.')]],
      'La fracción de una cantidad': [['Paso a paso: la parte de una parte',
        xpMira('dibujo', 'Ahora una fracción **de otra** fracción, en un terreno. Las flores ocupan 3/5 y un tercio de las flores son rosas.',
          { dib: huerta, v: { a: 0, b: 0, t: 'terreno: 15 casillas iguales', r1: '', r2: '' }, alto: 192 }, [
            ['El terreno tiene 5 columnas y 3 filas: 15 casillas iguales.', {}, '$5 \\cdot 3 = 15$'],
            ['Las flores ocupan 3/5: son 3 de las 5 columnas, o sea 9 casillas.', { a: 1, r1: 'flores: 3 columnas, 9 casillas' }, '$\\tfrac35 \\text{ de } 15 = 9$'],
            ['Las rosas son un tercio de las flores. Ojo: de las flores, no del terreno.', { r1: 'rosas: 1/3 de las flores' }],
            ['La zona de flores tiene 3 filas iguales. Un tercio es una fila.', { b: 1, r1: 'una fila de las flores' }],
            ['Las rosas son 3 casillas de 15: eso es 1/5 de todo el terreno.', { r2: '3/15 = 1/5 del terreno' }, '$\\tfrac{3}{15} = \\tfrac15$'],
            ['Atajo: se multiplica arriba con arriba y abajo con abajo.', { r2: '1/3 · 3/5 = 3/15' }, '$\\tfrac13 \\cdot \\tfrac35 = \\tfrac{3}{15}$'],
          ], 'La parte de una parte se saca de la primera zona, no del total. En números, las fracciones se multiplican.'),
        xpHaz('rejilla', 'Hay 20 casillas. Se siembran $\\tfrac45$ y, **de lo sembrado**, $\\tfrac14$ es cilantro. Pinta las casillas de cilantro.',
          { f: 4, c: 5, cumple: c => c.filter(x => x === 1).length === 4, sol: [0, 1, 2, 3], lee: c => `$\\text{pintadas: } ${c.filter(x => x === 1).length}$`, pista: 'Primero halla cuántas casillas se sembraron; después toma la cuarta parte de esas.' },
          'Sembradas: $\\tfrac45 \\text{ de } 20 = 16$. Cilantro: $\\tfrac14 \\text{ de } 16 = 4$.')]],
      'Más difícil: la parte de lo que quedó': [['Paso a paso: dos gastos del total',
        xpMira('dibujo', 'Hay que **leer bien** de qué se saca cada fracción. Aquí las dos se sacan del sueldo completo.',
          { dib: sueldo, v: { a: 0, b: 0, c: 0, r1: '1/3 y 1/5, las dos del sueldo', r2: '' }, alto: 190 }, [
            ['De 900 mil, un tercio va a transporte y un quinto del sueldo, a mercado.', {}],
            ['Un tercio: 900 repartido entre 3 da 300 mil.', { a: 1, r2: '900 ÷ 3 = 300' }, '$900 \\div 3 = 300$'],
            ['Un quinto: 900 repartido entre 5 da 180 mil.', { b: 1, r2: '900 ÷ 5 = 180' }, '$900 \\div 5 = 180$'],
            ['Si fueran dos quintos, serían dos de esas partes: 360 mil.', { r2: 'dos quintos: 2 · 180 = 360' }, '$2 \\cdot 180 = 360$'],
            ['Lo que queda es el sueldo menos los dos gastos: 420 mil.', { c: 1, r1: 'queda lo demás', r2: '900 − 300 − 180 = 420' }, '$900 - 300 - 180 = 420$'],
            ['Si dijera «un quinto de lo que queda» tras el transporte, sería de 600.', { r1: 'otra pregunta, otra cuenta', r2: '600 ÷ 5 = 120' }, '$600 \\div 5 = 120$'],
          ], '«Del sueldo» se saca del total; «de lo que queda» se saca de lo que sobró. Lee eso antes de calcular.'),
        xpHaz('casillas', 'De 800 mil, $\\tfrac{3}{10}$ del total son arriendo y $\\tfrac18$ del total, servicios. Pon cada valor y lo que queda.',
          { filas: [{ tex: '$\\text{arriendo}$', r: '240 mil' }, { tex: '$\\text{servicios}$', r: '100 mil' }, { tex: '$\\text{queda}$', r: '460 mil' }], fichas: ['240 mil', '80 mil', '100 mil', '70 mil', '460 mil', '560 mil'], pista: 'Divide el total entre el número de abajo y multiplica por el de arriba.' },
          '$800 \\div 10 \\cdot 3 = 240$, $800 \\div 8 = 100$ y quedan $460$ mil.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Mira los **cuatro errores** más comunes con fracciones, para que no te pasen.',
          { dib: errores, v: { m1: '1/5 + 2/5 = 3/10', b1: '1/5 + 2/5 = 3/5', f1: 0, m2: '1/8 más que 1/3', b2: '1/3 más que 1/8', f2: 0, m3: '1/2 + 2/5 = 3/7', b3: '5/10 + 4/10', f3: 0, m4: '2/3 = 4/5', b4: '2/3 = 4/6', f4: 0 }, alto: 196 }, [
            ['Error 1: al sumar pedazos iguales, sumar también los de abajo.', { f1: 1 }],
            ['Un quinto más dos quintos son tres quintos. El pedazo sigue igual.', {}, '$\\tfrac15 + \\tfrac25 = \\tfrac35$'],
            ['Error 2: creer que 1/8 es mayor porque 8 es mayor que 3.', { f2: 1 }],
            ['Partir en más partes deja pedazos más pequeños.', {}, '$\\tfrac18 < \\tfrac13$'],
            ['Error 3: sumar pedazos de distinto tamaño. Primero van a décimos: 9/10.', { f3: 1 }, '$\\tfrac{5}{10} + \\tfrac{4}{10} = \\tfrac{9}{10}$'],
            ['Error 4: sumar 2 arriba y abajo. Para no cambiar el valor se multiplica.', { f4: 1 }, '$\\tfrac{2 \\cdot 2}{3 \\cdot 2} = \\tfrac46$'],
          ], 'Pedazos iguales antes de sumar; abajo no se suma; y para una equivalente se multiplica o divide, nunca se suma.'),
        xpHaz('casillas', 'Suma sin caer en las trampas.',
          { filas: [{ tex: '$\\tfrac27 + \\tfrac37$', r: '5/7' }, { tex: '$\\tfrac14 + \\tfrac25$', r: '13/20' }], fichas: ['5/7', '5/14', '13/20', '3/9', '3/20', '6/7'], pista: 'En la segunda, pasa primero las dos a veinteavos.' },
          '$\\tfrac27 + \\tfrac37 = \\tfrac57$ y $\\tfrac{5}{20} + \\tfrac{8}{20} = \\tfrac{13}{20}$.')]],
    },
    practica: {
      'Paso a paso: cortar en partes iguales': ['corta-iguales'],
      'Paso a paso: simplificar y agrandar': ['fraccion-gemela'],
      'Paso a paso: una fracción en medio': ['entre-fracciones'],
      'Paso a paso: restar pedazos': ['resta-falta'],
      'Paso a paso: la parte de una parte': ['parte-de-parte'],
      'Paso a paso: dos gastos del total': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Repartir, cortar en iguales, equivalentes, pedazo común, sumar y restar, parte de una parte y leer de qué se saca.',
  });

  // ============================================================================== 3 · decimales y el porcentaje como factor
  const decimas = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta') + K.r(20, 38, 300, 34, 'fc', 4) + K.r(20, 38, 30 * v.k, 34, 'fa', 4);
    for (let i = 1; i < 10; i++) h += K.f(v.c, K.l(20 + 30 * i, 38, 20 + 30 * i, 72, ''));
    let b = K.r(20, 88, 300, 34, 'fc', 4) + K.r(20, 88, 30 * v.k2, 34, 'fg', 4);
    for (let i = 1; i < 10; i++) b += K.l(20 + 30 * i, 88, 20 + 30 * i, 122, '');
    return h + K.f(v.s, b) + K.t(170, 168, v.n, 'B ta');
  };
  const rectaDec = (v, K) => {
    const X = u => 20 + 300 * u, y = 100;
    let h = K.t(170, 26, v.t, 'ta') + K.l(20, y, 320, y, 'lm');
    for (let i = 0; i <= 20; i++) { const g = i % 2 ? 5 : 9; h += K.l(X(i / 20), y - g, X(i / 20), y + g, 'lm'); }
    h += K.t(20, y + 28, '0', 's tm') + K.t(170, y + 28, '0.5', 's tm') + K.t(320, y + 28, '1', 's tm');
    h += K.f(v.q, K.ar(20, y - 18, X(v.x), y - 18, 'la gr') + K.c(X(v.x), y, 6, 'fA') + K.t(Math.max(46, Math.min(294, X(v.x))), 64, v.l, 'b ta'));
    return h + K.t(170, 172, v.r, 'tg');
  };
  const punto = (v, K) => {
    const d = String(v.d), W = 34, x0 = 170 - d.length * W / 2, p = ent(v.p);
    let h = K.t(170, 28, v.t, 'b ta');
    for (let i = 0; i < d.length; i++) {
      const sobra = i < p - 1 && /^0+$/.test(d.slice(0, i + 1));
      h += K.r(x0 + i * W + 3, 52, 28, 38, sobra ? 'fc d' : 'fa', 6) + K.t(x0 + i * W + 17, 78, d[i], sobra ? 'b tm' : 'b');
    }
    return h + K.c(x0 + v.p * W, 100, 5, 'fG') + K.t(x0 + v.p * W, 122, 'punto', 's tg') + K.t(170, 154, v.r, 'b tg');
  };
  const bloques = (v, K) => {
    const k = ent(v.k);
    let h = K.t(170, 28, v.t, 'ta');
    for (let i = 0; i < 10; i++) h += K.r(21 + 30 * i, 52, 28, 42, i < k ? 'fa' : 'fc', 4);
    h += K.f(v.h, K.r(21 + 30 * k, 52, 14, 42, 'fg', 3));
    for (let i = 0; i < 10; i++) h += K.t(35 + 30 * i, 112, '8', i < k ? 's ta' : 's tm');
    return h + K.t(170, 144, v.r1, '') + K.t(170, 174, v.r2, 'b tg');
  };
  const armar = (v, K) => {
    let h = '';
    [[v.a, 60, '25 %', '100', 'fa'], [v.b, 170, '10 %', '40', 'fg'], [v.c, 280, '1 %', '4', 'fo']].forEach(([f, x, p, n, tono]) => {
      h += K.f(f, K.r(x - 46, 20, 92, 64, tono, 10) + K.t(x, 43, p, '') + K.t(x, 72, n, 'b'));
    });
    h += K.r(20, 108, 300, 26, 'fc', 4) + K.f(v.a, K.r(20, 108, 75, 26, 'fa', 3)) + K.f(v.b, K.r(95, 108, 30, 26, 'fg', 3)) + K.f(v.c, K.r(125, 108, 4, 26, 'fo', 1));
    return h + K.t(20, 152, '0', 's tm', 'start') + K.t(320, 152, 'total: 400', 's tm', 'end') + K.t(170, 180, v.r, 'b tg');
  };
  const cambios = (v, K) => {
    const fil = (y, rot, n, tono) => K.t(72, y + 19, rot, 's', 'end') + K.r(80, y, n * 1.6, 28, tono, 4) + K.t(88 + n * 1.6, y + 19, `${ent(n)}`, 's', 'start');
    return fil(18, 'antes', 100, 'fa') + K.f(v.a, fil(58, 'sube 30 %', 100 + 30 * v.s, 'fg')) + K.f(v.b, fil(98, 'baja 20 %', 130 - 26 * v.u, 'fo')) +
      K.t(170, 154, v.t, 'ta') + K.t(170, 180, v.r, 'b tg');
  };
  const sube = (v, K) => {
    let h = K.t(170, 18, v.t, 'ta') + K.r(20, 54, 240, 38, 'fa', 4) + K.t(140, 78, '900 000', '');
    h += K.f(v.e, K.r(260, 54, 19.2, 38, 'fg', 3) + K.t(284, 44, '+ 72 000', 's tg'));
    h += K.f(v.f, K.t(140, 110, '100 %', 's ta') + K.t(276, 110, '8 %', 's tg'));
    return h + K.t(170, 142, v.r1, '') + K.t(170, 174, v.r2, 'b tg');
  };

  xpDetalla('icf-ma-base-3', {
    antes: [
      ['Desde cero: el punto y las décimas',
        xpMira('dibujo', 'Empecemos desde cero. Un número **decimal** sirve para escribir enteros y pedazos, usando un **punto**.',
          { dib: decimas, v: { c: 0, k: 0, s: 0, k2: 4, t: 'un entero', n: '1' }, alto: 186 }, [
            ['Un entero es una cosa completa. Piensa en una barra de chocolate.', { k: 10 }, '$1$'],
            ['La partimos en 10 trozos iguales. Cada trozo es una décima.', { c: 1, k: 1, t: 'una décima: 1 de 10', n: '1/10' }, '$\\tfrac{1}{10}$'],
            ['Una décima se escribe 0.1: cero enteros, punto y una décima.', { n: '0.1' }, '$\\tfrac{1}{10} = 0.1$'],
            ['Si tomas siete trozos son siete décimas, y se escribe 0.7.', { k: 7, t: 'siete décimas', n: '0.7' }, '$\\tfrac{7}{10} = 0.7$'],
            ['Una barra entera y cuatro décimas de otra se escribe 1.4.', { k: 10, s: 1, t: '1 entero y 4 décimas', n: '1.4' }, '$1 + \\tfrac{4}{10} = 1.4$'],
            ['El punto separa: a la izquierda van los enteros y a la derecha los pedazos.', { t: 'enteros . pedazos' }],
            ['En muchos cuadernos se usa coma, 1,4. Aquí escribimos punto: 1.4.', { t: 'coma o punto: lo mismo' }],
          ], 'A la izquierda del punto van los enteros; la primera cifra a la derecha cuenta décimas.'),
        xpHaz('casillas', 'Escribe cada cantidad como número decimal.',
          { filas: [{ tex: '$\\tfrac{9}{10}$', r: '0.9' }, { tex: '$\\text{2 enteros y 6 décimas}$', r: '2.6' }], fichas: ['0.9', '9.1', '2.6', '0.26', '6.2', '0.09'], pista: 'Los enteros van antes del punto y las décimas justo después.' },
          '$\\tfrac{9}{10} = 0.9$ y dos enteros con seis décimas son $2.6$.')],
    ],
    luego: {
      'Desde cero: décimas y centésimas': [['Paso a paso: decimales en la recta',
        xpMira('dibujo', 'Ubiquemos decimales en una **recta de 0 a 1**. Cada rayita vale 0.05, es decir, cinco centésimas.',
          { dib: rectaDec, v: { x: 0, q: 0, l: '', t: 'cada rayita vale 0.05', r: '' }, alto: 188 }, [
            ['De 0 a 1 hay 20 pasos iguales y cada uno vale 5 centésimas.', { r: '20 pasos de 5 centésimas' }],
            ['0.15 son 15 centésimas. Como 15 ÷ 5 = 3, son 3 rayitas.', { q: 1, x: 0.15, l: '0.15', r: '15 ÷ 5 = 3 rayitas' }, '$15 \\div 5 = 3$'],
            ['0.2 es lo mismo que 0.20, veinte centésimas: 4 rayitas desde el 0.', { x: 0.2, l: '0.2', r: '20 ÷ 5 = 4 rayitas' }, '$0.2 = 0.20$'],
            ['No lo confundas con 0.02: son solo 2 centésimas, casi pegado al 0.', { x: 0.02, l: '0.02', r: 'ni siquiera una rayita' }, '$0.02 < 0.2$'],
            ['Una fracción también cabe: 7/20 son 35 centésimas, 7 rayitas.', { x: 0.35, l: '7/20', r: '35 ÷ 5 = 7 rayitas' }, '$\\tfrac{7}{20} = \\tfrac{35}{100}$'],
            ['Y 9/10 son 90 centésimas: 18 rayitas, muy cerca del 1.', { x: 0.9, l: '9/10', r: '90 ÷ 5 = 18 rayitas' }, '$\\tfrac{9}{10} = 0.90$'],
          ], 'Para ubicar un número, pásalo a centésimas y divide entre 5: así sabes cuántas rayitas hay desde el 0.'),
        xpHaz('dibujo', 'Arrastra el punto por la recta hasta **0.65**. Cada rayita vale 0.05.',
          { dib: (v, K) => rectaDec({ x: v.x, q: 0, l: '', t: 'busca 0.65', r: '' }, K), v: { x: 0 }, metas: { x: 0.65 }, alto: 188,
            manijas: [{ k: 'x', min: 0, max: 1, paso: 0.05, en: v => [20 + 300 * v.x, 100], de: x => (x - 20) / 300 }], dice: v => `Llevas ${Math.round(v.x * 20)} rayitas desde el 0.` },
          '$65 \\div 5 = 13$ rayitas: un poco más allá de la mitad.')]],
      'Correr el punto': [['Paso a paso: hacia dónde y cuánto',
        xpMira('dibujo', 'Dos preguntas bastan para correr el punto: **hacia qué lado** y **cuántos lugares**. Mira cada cifra en su casilla.',
          { dib: punto, v: { d: '0048', p: 1, t: '0.0<tspan>48</tspan> × 100', r: '' }, alto: 168 }, [
            ['Primera pregunta: ¿crece o se achica? Por 100 el número crece.', { r: 'crece' }, '$0.048 \\times 100$'],
            ['Si crece, el punto va a la derecha; si se achica, a la izquierda.', { r: 'va a la derecha' }],
            ['Segunda pregunta: ¿cuántos lugares? Tantos como ceros: el 100 tiene dos.', { r: 'dos lugares' }],
            ['El punto salta dos casillas a la derecha. Los ceros de adelante sobran: 4.8.', { p: 3, r: '= 4.8' }, '$0.048 \\times 100 = 4.8$'],
            ['Otro: 7 por 0.01 se achica. El 7 se puede escribir 007.', { d: '007', p: 3, t: '7 × 0.01', r: 'a la izquierda' }, '$7 \\times 0.01$'],
            ['Corre dos lugares a la izquierda y se rellena con ceros: 0.07.', { p: 1, r: '= 0.07' }, '$7 \\times 0.01 = 0.07$'],
          ], 'Por más de 1 el punto va a la derecha; por 0.1 o 0.01, a la izquierda. Si faltan casillas, se ponen ceros.'),
        xpHaz('casillas', 'Corre el punto: primero decide el lado y después cuenta los lugares.',
          { filas: [{ tex: '$0.093 \\times 100$', r: '9.3' }, { tex: '$64 \\times 0.01$', r: '0.64' }, { tex: '$5.2 \\times 1000$', r: '5200' }], fichas: ['9.3', '0.93', '0.64', '6400', '5200', '520'], pista: 'Por 100 son dos lugares, por 1000 son tres y por 0.01 son dos hacia la izquierda.' },
          '$0.093 \\to 9.3$, $64 \\to 0.64$ y $5.2 \\to 5200$.')]],
      'De cada cien': [['Paso a paso: 10 %, 5 % y 1 %',
        xpMira('dibujo', 'El signo **%** se lee «por ciento»: de cada 100. Con tres piezas fáciles se saca casi cualquier porcentaje de 80 sillas.',
          { dib: bloques, v: { k: 0, h: 0, t: '80 sillas en 10 bloques de 8', r1: '', r2: '' }, alto: 188 }, [
            ['El 10 % es una de 10 partes iguales: 80 ÷ 10 = 8 sillas.', { k: 1, r1: '10 % de 80', r2: '80 ÷ 10 = 8' }, '$10\\,\\% \\text{ de } 80 = 8$'],
            ['El 5 % es la mitad del 10 %: son 4 sillas, medio bloque.', { k: 0, h: 1, r1: '5 %: la mitad del 10 %', r2: '8 ÷ 2 = 4' }, '$5\\,\\% \\text{ de } 80 = 4$'],
            ['Para el 45 % se toman cuatro veces el 10 % y una vez el 5 %.', { k: 4, h: 1, r1: '45 %: cuatro de 10 % y una de 5 %', r2: '' }, '$45 = 4 \\cdot 10 + 5$'],
            ['Cuatro bloques son 32 y medio bloque son 4: en total 36 sillas.', { r2: '32 + 4 = 36 sillas' }, '$4 \\cdot 8 + 4 = 36$'],
            ['El 1 % es una de 100 partes: 80 ÷ 100 = 0.8.', { r1: '1 % de 80', r2: '80 ÷ 100 = 0.8' }, '$1\\,\\% \\text{ de } 80 = 0.8$'],
            ['Por el otro camino sale igual: 45 % es 0.45 y 0.45 · 80 = 36.', { r1: 'comprobación', r2: '0.45 · 80 = 36' }, '$0.45 \\cdot 80 = 36$'],
          ], 'El 10 % es dividir entre 10, el 5 % es su mitad y el 1 % es dividir entre 100. Con ellos se arman los demás.'),
        xpHaz('rejilla', 'En un salón de **40** sillas está ocupado el **25 %**. Pinta las sillas ocupadas.',
          { f: 4, c: 10, cumple: c => c.filter(x => x === 1).length === 10, sol: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], lee: c => `$\\text{pintadas: } ${c.filter(x => x === 1).length}$`, pista: 'Halla el 10 % y el 5 % de 40 y júntalos hasta completar 25 %.' },
          '$10\\,\\%$ son 4 sillas y $5\\,\\%$ son 2: $4 + 4 + 2 = 10$.')],
      ['Paso a paso: armar un porcentaje',
        xpMira('dibujo', 'Un porcentaje se puede **armar con pedazos**. Para el 36 % de 400 juntamos 25 %, 10 % y 1 %.',
          { dib: armar, v: { a: 0, b: 0, c: 0, r: '36 % = 25 % + 10 % + 1 %' }, alto: 192 }, [
            ['Se escogen porcentajes fáciles que juntos den 36 por ciento.', {}, '$25 + 10 + 1 = 36$'],
            ['El 25 % es la cuarta parte: 400 ÷ 4 = 100.', { a: 1, r: '25 %: 400 ÷ 4 = 100' }, '$400 \\div 4 = 100$'],
            ['El 10 % de 400 se halla dividiendo entre 10: son 40.', { b: 1, r: '10 %: 400 ÷ 10 = 40' }, '$400 \\div 10 = 40$'],
            ['El 1 % de 400 se halla dividiendo entre 100: son 4.', { c: 1, r: '1 %: 400 ÷ 100 = 4' }, '$400 \\div 100 = 4$'],
            ['Se juntan las tres cantidades: 100 + 40 + 4 = 144.', { r: '36 % de 400 = 144' }, '$100 + 40 + 4 = 144$'],
            ['50 % es la mitad. El 20 % dobla al 10 % y el 2 % dobla al 1 %.', { r: '20 % de 400: 80   y   2 %: 8' }, '$20\\,\\% = 2 \\cdot 10\\,\\%$'],
          ], 'Calcula el 1 % y el 10 % del total; con ellos, la mitad y el cuarto armas cualquier porcentaje.'),
        xpHaz('fichas', 'El total es **600**. Pon las **tres** cartas que juntas son el **16 %**.',
          { slots: [{ x: 170, y: 40, w: 220, h: 54, n: 3, et: 'tres cartas' }], fichas: ['60', '300', '30', '120', '6', '12'], meta: [['60', '30', '6']], alto: 96, pista: 'Parte el 16 % en 10 %, 5 % y 1 %.' },
          '$60 + 30 + 6 = 96$, que es el $16\\,\\%$ de 600.')]],
      'El porcentaje como factor': [['Paso a paso: dos cambios seguidos',
        xpMira('dibujo', 'Un **factor** es el número por el que se multiplica. ¿Qué pasa si un precio **sube** y después **baja**?',
          { dib: cambios, v: { a: 0, s: 0, b: 0, u: 0, t: 'empezamos con 100', r: '' }, alto: 190 }, [
            ['Con un precio de 100, el resultado se lee directo como porcentaje.', {}, '$100$'],
            ['Sube 30 %: se multiplica por 1.3 y queda en 130.', { a: 1, s: 1, t: 'factor 1.3', r: '100 · 1.3 = 130' }, '$100 \\cdot 1.3 = 130$'],
            ['Ahora baja 20 %. Ese 20 % se saca de 130, no de 100.', { b: 1, t: 'factor 0.8, sobre 130', r: '' }, '$130 \\cdot 0.8$'],
            ['Para 130 · 0.8 haz 130 · 8 = 1 040 y corre un lugar: 104.', { u: 1, r: '130 · 0.8 = 104' }, '$130 \\cdot 0.8 = 104$'],
            ['Los dos factores se pueden juntar: 1.3 · 0.8 = 1.04.', { t: 'los dos factores juntos', r: '1.3 · 0.8 = 1.04' }, '$1.3 \\cdot 0.8 = 1.04$'],
            ['No sirve restar los porcentajes: 30 − 20 daría 110, y es falso.', { t: 'no se restan', r: 'quedan 104, no 110' }, '$104 \\neq 110$'],
          ], 'Cada cambio es un factor y actúa sobre el valor que dejó el anterior: se multiplican, no se suman ni restan.'),
        xpHaz('casillas', 'Un precio de 100 **sube 40 %** y después **baja 50 %**. Pon cuánto vale tras cada cambio.',
          { filas: [{ tex: '$\\text{al subir}$', r: '140' }, { tex: '$\\text{al bajar}$', r: '70' }], fichas: ['140', '60', '70', '90', '40', '50'], pista: 'Primero multiplica 100 por el factor de subida; el segundo factor va sobre ese resultado.' },
          '$100 \\cdot 1.4 = 140$ y $140 \\cdot 0.5 = 70$.')]],
      'Más difícil: volver al precio de antes': [['Paso a paso: calcular un aumento',
        xpMira('dibujo', 'Un **aumento** es lo que se le suma a un precio. Hagamos las cuentas de una bicicleta de 900 000 que sube 8 %.',
          { dib: sube, v: { e: 0, f: 0, t: 'precio de antes', r1: '', r2: '' }, alto: 190 }, [
            ['El precio de antes es el entero, el 100 % de la bicicleta.', {}, '$900\\,000$'],
            ['Primero el 8 % como decimal: el punto corre dos lugares a la izquierda.', { t: '8 % = 0.08', r1: '8 % = 0.08' }, '$8\\,\\% = 0.08$'],
            ['El aumento es 0.08 · 900 000. Piensa en 8 · 9 000 = 72 000.', { e: 1, r1: 'aumento: 0.08 · 900 000', r2: '72 000' }, '$0.08 \\cdot 900\\,000 = 72\\,000$'],
            ['El precio nuevo es el de antes más el aumento: 972 000.', { t: 'precio nuevo', r1: '900 000 + 72 000', r2: '972 000' }, '$900\\,000 + 72\\,000 = 972\\,000$'],
            ['En un solo paso se multiplica por 1.08: el 1 es lo de antes.', { f: 1, r1: '900 000 · 1.08' }, '$900\\,000 \\cdot 1.08 = 972\\,000$'],
            ['Los dos caminos dan igual. Uno sirve para comprobar el otro.', { t: 'dos caminos, un resultado' }],
          ], 'Aumento: porcentaje como decimal por el precio. Precio nuevo: precio más aumento, o precio por 1 más el decimal.'),
        xpHaz('casillas', 'Un computador de 2 500 000 sube 4 %. Completa las cuentas.',
          { filas: [{ tex: '$4\\,\\% \\text{ como decimal}$', r: '0.04' }, { tex: '$\\text{aumento}$', r: '100 000' }, { tex: '$\\text{factor}$', r: '1.04' }, { tex: '$\\text{precio nuevo}$', r: '2 600 000' }], fichas: ['0.04', '0.4', '100 000', '10 000', '1.04', '1.4', '2 600 000'], pista: 'Con una sola cifra el porcentaje lleva un cero después del punto.' },
          '$0.04 \\cdot 2\\,500\\,000 = 100\\,000$ y el precio queda en $2\\,600\\,000$.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Estos son los **cuatro errores** más comunes con porcentajes. Revisa siempre si tu resultado tiene sentido.',
          { dib: errores, v: { m1: '7 % = 0.7', b1: '7 % = 0.07', f1: 0, m2: '600 · 0.9 = 5400', b2: '600 · 0.9 = 540', f2: 0, m3: '40 000 − 10', b3: '40 000 · 0.9', f3: 0, m4: '+10 y −10: 100', b4: 'quedan 99', f4: 0 }, alto: 196 }, [
            ['Error 1: poner mal el punto. El 7 % es 7 centésimas.', { f1: 1 }, '$7\\,\\% = 0.07$'],
            ['Error 2: multiplicar por menos de 1 y que el número crezca.', { f2: 1 }],
            ['Piensa 6 · 90 = 540. Tiene que dar menos que 600.', {}, '$600 \\cdot 0.9 = 540$'],
            ['Error 3: restar el porcentaje como si fueran pesos.', { f3: 1 }],
            ['Un descuento del 10 % es pagar el 90 %: quedan 36 000.', {}, '$40\\,000 \\cdot 0.9 = 36\\,000$'],
            ['Error 4: creer que subir 10 % y bajar 10 % deja todo igual.', { f4: 1 }],
            ['De 100 pasas a 110, y el 10 % de 110 es 11: quedan 99.', {}, '$110 \\cdot 0.9 = 99$'],
          ], 'El porcentaje es un decimal de centésimas; bajar siempre achica; y subir y bajar lo mismo no se cancela.'),
        xpHaz('casillas', 'Resuelve sin caer en las trampas.',
          { filas: [{ tex: '$700 \\cdot 0.6$', r: '420' }, { tex: '$3\\,\\% \\text{ como decimal}$', r: '0.03' }, { tex: '$600 \\text{ menos el } 5\\,\\%$', r: '570' }], fichas: ['420', '4200', '0.03', '0.3', '570', '595'], pista: 'Por menos de 1 el número se achica. Quitar el 5 % es quedarse con el 95 %.' },
          '$700 \\cdot 0.6 = 420$, $3\\,\\% = 0.03$ y $600 \\cdot 0.95 = 570$.')]],
    },
    practica: {
      'Paso a paso: decimales en la recta': ['cuelga-decimales'],
      'Paso a paso: hacia dónde y cuánto': ['corre-coma'],
      'Paso a paso: 10 %, 5 % y 1 %': ['rejilla-otra'],
      'Paso a paso: armar un porcentaje': ['pedazos-porciento'],
      'Paso a paso: dos cambios seguidos': ['factor-final'],
      'Paso a paso: calcular un aumento': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Décimas y centésimas, correr el punto, porcentajes por piezas, factores seguidos, aumentos y volver atrás.',
  });

  // ================================================================================= 4 · orden de operaciones y despeje
  const signos = (v, K) => {
    const f = ent(v.f), c = ent(v.c), a = ent(v.a), q = ent(v.q);
    let h = K.t(170, 28, v.t, 'b ta');
    for (let i = 0; i < f; i++) for (let j = 0; j < c; j++) {
      const k = i * c + j, fuera = k >= f * c - q;
      h += K.c(170 - (c - 1) * 15 + j * 30, 54 + i * 26, 10, fuera ? 'fc d' : k < a ? 'fa' : 'fg');
    }
    return h + K.t(170, 192, v.r, 'b tg');
  };
  const parentesis = (v, K) => {
    const X = i => 50 + 40 * i, s = ['3', '+', '5', '·', '4', '−', '2'];
    let h = K.t(170, 28, v.t, 'ta') + K.f(v.p, K.r(X(v.a) - 19, 58, X(v.b) - X(v.a) + 38, 44, 'fa', 10));
    s.forEach((t, i) => { h += K.t(X(i), 87, t, 'b'); });
    h += K.f(v.p, K.t(X(v.a) - 14, 86, '(', 'b ta') + K.t(X(v.b) + 14, 86, ')', 'b ta'));
    return h + K.t(170, 136, v.r, '') + K.t(170, 170, v.s, 'b tg');
  };
  const cadenaX = (v, K) => {
    const F = [['Pedro', 'x', '1'], ['Rosa', 'x + 7', '8'], ['Tomás', '2(x + 7)', '16'], ['Uma', '2(x + 7) − 5', '11']];
    let h = '';
    F.forEach(([n, e, val], i) => {
      const y = 10 + i * 42;
      h += K.f(clip(v.n - i), caja(K, 14, y, 84, 32, n, 'fc') + caja(K, 108, y, 154, 32, e, i % 2 ? 'fg' : 'fa', 'b') + K.f(v.p, K.t(304, y + 22, `= ${val}`, 'b to')));
    });
    return h + K.f(v.p, K.t(304, 192, 'si x = 1', 's to')) + K.f(v.w, K.t(138, 192, '2x + 7 dobla solo la x', 's tf'));
  };
  const maquina = (v, K) => {
    const y = 64;
    return K.t(170, 18, v.t, 'ta') + K.c(34, y, 22, 'fc') + K.t(34, y + 6, v.e, 'b ta') + K.t(34, y + 40, 'entra', 's tm') +
      K.l(56, y, 84, y, 'lm') + caja(K, 84, y - 22, 66, 44, v.m1, 'fa', 'b') + K.l(150, y, 180, y, 'lm') + caja(K, 180, y - 22, 66, 44, v.m2, 'fg', 'b') +
      K.l(246, y, 280, y, 'lm') + K.c(302, y, 22, 'fc') + K.t(302, y + 6, v.s, 'b tg') + K.t(302, y + 40, 'sale', 's tm') + K.t(170, 132, v.r, 'b');
  };
  const balanza = (v, K) => {
    const g = (v.g || 0) * 14, yl = 78 + g, yr = 78 - g;
    return K.t(170, 24, v.t, 'ta') + K.p([[154, 142], [186, 142], [170, 82]], 'fa') + K.l(70, yl, 270, yr, 'la gr') +
      K.l(70, yl, 70, yl + 10, 'lm') + caja(K, 18, yl + 10, 104, 32, v.L, 'fc', 'b') + K.l(270, yr, 270, yr + 10, 'lm') + caja(K, 218, yr + 10, 104, 32, v.R, 'fc', 'b') +
      K.t(170, 170, Math.abs(v.g || 0) > 0.5 ? 'se inclinó' : 'derecha', Math.abs(v.g || 0) > 0.5 ? 'tf' : 'to');
  };
  const renglones = (v, K) => {
    const R = [['7x − 4 = 3x + 20', ''], ['4x − 4 = 20', '− 3x'], ['4x = 24', '+ 4'], ['x = 6', '÷ 4']];
    let h = '';
    R.forEach(([e, op], i) => {
      const y = 14 + i * 42;
      h += K.f(clip(v.n - i), caja(K, 40, y, 188, 30, e, i === 3 ? 'fo' : 'fa', 'b'));
      if (i) h += K.f(clip(v.o - i + 1), caja(K, 252, y - 6, 70, 30, op, 'fg', 'b'));
    });
    return h + K.t(287, 24, 'se hace', 's tm') + K.t(170, 198, v.k, 'tg');
  };
  const plan = (v, K) => {
    let h = K.r(20, 40, 300, 32, 'fc', 3) + K.f(v.a, K.r(20, 40, 204.5, 32, 'fa', 3) + K.t(122, 30, 'fijo: 15 000', 's ta'));
    for (let i = 0; i < 14; i++) h += K.f(v.b, K.r(224.5 + i * 6.8, 40, 5.8, 32, 'fg', 1));
    h += K.f(v.b, K.t(272, 30, '500 · g', 's tg')) + K.cota(20, 82, 320, 82, 'total: 22 000');
    return h + K.t(170, 128, v.l1, '') + K.t(170, 156, v.l2, 'ta') + K.t(170, 184, v.l3, 'b tg');
  };

  xpDetalla('icf-ma-base-4', {
    antes: [
      ['Desde cero: los signos de una cuenta',
        xpMira('dibujo', 'Empecemos desde cero: antes de las letras, hay que saber qué pide cada **signo** de una cuenta.',
          { dib: signos, v: { f: 1, c: 6, a: 4, q: 0, t: '4 + 2', r: '6' }, alto: 204 }, [
            ['El signo + junta: 4 bolitas y 2 bolitas son 6.', {}, '$4 + 2 = 6$'],
            ['El signo − quita: de 6 se van 5 y queda 1.', { a: 6, q: 5, t: '6 − 5', r: '1' }, '$6 - 5 = 1$'],
            ['El punto · significa «por», igual que ×: 3 filas de 4 son 12.', { f: 3, c: 4, a: 12, q: 0, t: '3 · 4', r: '12' }, '$3 \\cdot 4 = 12$'],
            ['El signo ÷ reparte: 12 en 2 filas iguales son 6 en cada una.', { f: 2, c: 6, t: '12 ÷ 2', r: '6 en cada fila' }, '$12 \\div 2 = 6$'],
            ['El paréntesis ( ) encierra lo que se hace primero.', { f: 3, c: 4, a: 8, t: '(2 + 1) · 4', r: '3 · 4 = 12' }, '$(2 + 1) \\cdot 4 = 12$'],
            ['El numerito de arriba es una potencia: 5² es 5 · 5.', { f: 5, c: 5, a: 25, t: '5²', r: '5 · 5 = 25' }, '$5^2 = 25$'],
            ['Una raya de fracción, como 10/2, también quiere decir dividir.', { f: 2, c: 5, a: 10, t: '10/2', r: '10 ÷ 2 = 5' }, '$\\tfrac{10}{2} = 5$'],
          ], 'Más junta, menos quita, el punto repite, ÷ reparte, el paréntesis manda y la potencia repite un producto.'),
        xpHaz('casillas', 'Calcula cada cuenta según su signo.',
          { filas: [{ tex: '$7 \\cdot 3$', r: '21' }, { tex: '$36 \\div 4$', r: '9' }, { tex: '$6^2$', r: '36' }], fichas: ['21', '10', '9', '32', '36', '12'], pista: 'La potencia no es multiplicar por 2: es multiplicar el 6 por sí mismo.' },
          '$7 \\cdot 3 = 21$, $36 \\div 4 = 9$ y $6^2 = 6 \\cdot 6 = 36$.')],
    ],
    luego: {
      'La cuenta por capas': [['Paso a paso: dónde va el paréntesis',
        xpMira('dibujo', 'Con los mismos números, mover el **paréntesis** cambia el resultado. Reto: que 3 + 5 · 4 − 2 dé **30**.',
          { dib: parentesis, v: { p: 0, a: 0, b: 2, t: 'sin paréntesis', r: '', s: '' }, alto: 186 }, [
            ['Sin paréntesis va primero 5 · 4 = 20. Luego 3 + 20 − 2.', { r: '3 + 20 − 2' }, '$3 + 5 \\cdot 4 - 2$'],
            ['Eso da 21 y queremos 30. Hay que cambiar qué se hace primero.', { s: '= 21, no es 30' }, '$= 21$'],
            ['Probamos encerrar 3 + 5. Adentro da 8.', { p: 1, t: 'primer intento', r: '8 · 4 − 2', s: '' }, '$(3 + 5) \\cdot 4 - 2$'],
            ['Sigue 8 · 4 = 32 y 32 − 2 = 30. Ese paréntesis sirve.', { s: '32 − 2 = 30: sirve' }, '$32 - 2 = 30$'],
            ['Probemos encerrar 4 − 2: adentro da 2 y queda 3 + 5 · 2.', { a: 4, b: 6, t: 'otro intento', r: '3 + 5 · 2', s: '' }, '$3 + 5 \\cdot (4 - 2)$'],
            ['Eso da 13: no sirve. Prueba cada lugar y haz la cuenta completa.', { s: '3 + 10 = 13: no' }, '$3 + 10 = 13$'],
          ], 'El paréntesis se resuelve primero: prueba dónde ponerlo y haz la cuenta capa por capa hasta el final.'),
        xpHaz('casillas', 'Los mismos números con el paréntesis en dos lugares. Pon cada resultado.',
          { filas: [{ tex: '$(1 + 5) \\cdot 3 - 2$', r: '16' }, { tex: '$1 + 5 \\cdot (3 - 2)$', r: '6' }], fichas: ['16', '6', '14', '4', '8', '12'], pista: 'Primero lo de adentro del paréntesis, luego el producto y al final sumas y restas.' },
          '$6 \\cdot 3 - 2 = 16$ y $1 + 5 \\cdot 1 = 6$.')],
      ['Paso a paso: de palabras a letras',
        xpMira('dibujo', 'Una **expresión** es una cuenta escrita con letras. Con una sola, la x, se escribe lo que tienen cuatro personas.',
          { dib: cadenaX, v: { n: 0, p: 0, w: 0 }, alto: 204 }, [
            ['Pedro tiene x láminas. No sabemos cuántas, así que usamos una letra.', { n: 1 }, '$x$'],
            ['Rosa tiene 7 más que Pedro: a la x se le suma 7.', { n: 2 }, '$x + 7$'],
            ['Tomás tiene el doble de Rosa. Doble es 2 veces; triple, 3 veces.', { n: 3 }, '$2(x + 7)$'],
            ['Un número pegado a un paréntesis o a una letra multiplica: 2x es 2 · x.', { n: 3 }, '$2x = 2 \\cdot x$'],
            ['El paréntesis dice que se dobla todo lo de Rosa, no solo la x.', { w: 1 }, '$2(x + 7) \\neq 2x + 7$'],
            ['Uma tiene 5 menos que Tomás: a todo lo de Tomás se le quitan 5.', { n: 4, w: 0 }, '$2(x + 7) - 5$'],
            ['Prueba con x = 1: Rosa tiene 8, Tomás 16 y Uma 11.', { p: 1 }, '$2 \\cdot 8 - 5 = 11$'],
          ], 'Escribe en orden: cada persona parte de la expresión anterior; si se multiplica todo, va entre paréntesis.'),
        xpHaz('fichas', 'Gael tiene **x** pesos. Hugo, 2 menos que Gael. Iris, el cuádruple (4 veces) de Hugo. Pon lo de cada uno.',
          { slots: [{ x: 90, y: 28, w: 110, et: 'Hugo' }, { x: 250, y: 28, w: 110, et: 'Iris' }], fichas: ['x − 2', '2 − x', '4(x − 2)', '4x − 2', 'x + 2'], meta: ['x − 2', '4(x − 2)'], alto: 84, pista: 'Primero lo de Hugo. Para Iris, multiplica por 4 todo lo de Hugo.' },
          'Hugo: $x - 2$. Iris: $4(x - 2)$, con paréntesis.')]],
      'La máquina al revés': [['Paso a paso: deshacer una máquina',
        xpMira('dibujo', 'Cada operación tiene una **contraria** que la deshace. Esta máquina multiplica por 4 y suma 6. Salió 38.',
          { dib: maquina, v: { e: '?', s: '38', m1: '× 4', m2: '+ 6', t: '¿qué número entró?', r: '' }, alto: 150 }, [
            ['Deshacer es ir de atrás hacia adelante. Lo último fue sumar 6.', { t: 'empezamos por el final' }],
            ['Lo contrario de sumar 6 es restar 6: 38 − 6 = 32.', { r: '38 − 6 = 32' }, '$38 - 6 = 32$'],
            ['Lo contrario de multiplicar por 4 es dividir entre 4: salen 8.', { e: '8', r: '32 ÷ 4 = 8' }, '$32 \\div 4 = 8$'],
            ['Comprueba hacia adelante: 8 · 4 = 32 y 32 + 6 = 38.', { t: 'comprobación', r: '8 · 4 + 6 = 38' }, '$8 \\cdot 4 + 6 = 38$'],
            ['Si la máquina resta, se deshace sumando. En esta salió 19: 19 + 2 = 21.', { e: '?', s: '19', m1: '× 3', m2: '− 2', t: 'otra máquina', r: '19 + 2 = 21' }, '$19 + 2 = 21$'],
            ['Después se divide entre 3: 21 ÷ 3 = 7. Entró el 7.', { e: '7', r: '21 ÷ 3 = 7' }, '$21 \\div 3 = 7$'],
          ], 'Deshaz en orden inverso: lo contrario de sumar es restar y lo contrario de multiplicar es dividir.'),
        xpHaz('dibujo', 'La máquina hace **× 6** y después **+ 1**. Salió **31**. Mueve la perilla hasta el número que entró.',
          { dib: (v, K) => maquina({ e: `${Math.round(v.x)}`, s: '31', m1: '× 6', m2: '+ 1', t: 'salió 31', r: '' }, K), v: { x: 0 }, metas: { x: 5 }, alto: 184,
            manijas: [{ k: 'x', min: 0, max: 12, paso: 1, et: 'lo que entra' }], dice: () => 'Deshaz: primero el + 1 y después el × 6.' },
          '$31 - 1 = 30$ y $30 \\div 6 = 5$.')]],
      'La balanza': [['Paso a paso: ¿sigue derecha?',
        xpMira('dibujo', 'El signo **=** dice que los dos lados valen lo mismo. Veamos qué cambios respetan esa igualdad y cuáles no.',
          { dib: balanza, v: { L: '3x + 5', R: 'x + 11', g: 0, t: 'una balanza nivelada' }, alto: 184 }, [
            ['Quita x de cada lado: quedan 2x + 5 y 11. Sigue nivelada.', { L: '2x + 5', R: '11', t: 'quitar x a los dos' }, '$2x + 5 = 11$'],
            ['Pon 2 en cada lado: quedan 2x + 7 y 13. Sigue nivelada.', { L: '2x + 7', R: '13', t: 'poner 2 a los dos' }, '$2x + 7 = 13$'],
            ['Duplica cada lado, todo lo de cada plato: 4x + 14 y 26.', { L: '4x + 14', R: '26', t: 'por 2 a los dos' }, '$4x + 14 = 26$'],
            ['Quita 4 solo a la izquierda: ese plato queda más liviano y sube.', { L: '4x + 10', g: -1, t: 'quitar 4 a un solo lado' }, '$4x + 10 \\neq 26$'],
            ['Quita 14 a la izquierda y 26 a la derecha: quitaste distinto, se inclina.', { L: '4x', R: '0', g: 1, t: 'quitar cantidades distintas' }, '$4x \\neq 0$'],
            ['La pregunta clave: ¿se hizo exactamente lo mismo a los dos platos?', { L: '4x + 14', R: '26', g: 0, t: 'lo mismo a los dos' }, '$4x + 14 = 26$'],
          ], 'Sumar, restar, multiplicar o dividir mantiene la igualdad solo si se hace exactamente igual en los dos lados.'),
        xpHaz('fichas', 'La balanza está nivelada. Clasifica cada cambio. «−2 y −6» quita 2 a un lado y 6 al otro.',
          { slots: [{ x: 85, y: 76, w: 154, h: 132, n: 3, et: 'sigue nivelada' }, { x: 255, y: 76, w: 154, h: 132, n: 3, et: 'se inclina' }], fichas: ['+3 a ambos', '−5 izquierda', '÷2 a ambos', '+1 derecha', '−x a ambos', '−2 y −6'], meta: [['+3 a ambos', '÷2 a ambos', '−x a ambos'], ['−5 izquierda', '+1 derecha', '−2 y −6']], alto: 172, pista: 'Si el cambio no es idéntico en los dos lados, la balanza se inclina.' },
          'Solo lo que se hace igual a los dos lados la deja nivelada.')],
      ['Paso a paso: despejar por renglones',
        xpMira('dibujo', 'Una **ecuación** es una igualdad con una letra. **Despejar** es dejar esa letra sola en un lado.',
          { dib: renglones, v: { n: 1, o: 0, k: 'hay x en los dos lados' }, alto: 210 }, [
            ['Primero junta las x: se quitan 3x de los dos lados.', { o: 1, k: '7x − 3x = 4x' }, '$7x - 3x = 4x$'],
            ['Queda 4x − 4 = 20. A la derecha ya no hay x.', { n: 2, k: 'las x quedaron de un solo lado' }, '$4x - 4 = 20$'],
            ['Ahora el número suelto: el − 4 se deshace sumando 4 a los dos.', { o: 2, k: '20 + 4 = 24' }, '$4x - 4 + 4 = 20 + 4$'],
            ['Queda 4x = 24: cuatro veces x vale 24.', { n: 3, k: '4x quiere decir 4 · x' }, '$4x = 24$'],
            ['El 4 multiplica, así que se divide entre 4 a los dos lados.', { o: 3, n: 4, k: '24 ÷ 4 = 6' }, '$x = 6$'],
            ['Comprueba en la primera: con x = 6 los dos lados dan 38.', { k: '7·6 − 4 = 38 y 3·6 + 20 = 38' }, '$38 = 38$'],
          ], 'Junta las x, quita el número suelto y reparte: cada paso se hace a los dos lados y al final se comprueba.'),
        xpHaz('fichas', 'Despeja $5x - 2 = 2x + 19$: arrastra cada renglón a su paso.',
          { slots: [{ x: 220, y: 22, w: 140, h: 36, et: 'quitar 2x', ex: -130, ey: 5 }, { x: 220, y: 66, w: 140, h: 36, et: 'sumar 2', ex: -130, ey: 5 }, { x: 220, y: 110, w: 140, h: 36, et: 'entre 3', ex: -130, ey: 5 }], fichas: ['3x − 2 = 19', '3x = 21', 'x = 7', '7x − 2 = 19', '3x = 17', 'x = 18'], meta: ['3x − 2 = 19', '3x = 21', 'x = 7'], alto: 132, pista: 'A 5x se le quitan 2x. El −2 se deshace sumando y el 3 que multiplica, dividiendo.' },
          '$3x - 2 = 19$, luego $3x = 21$ y por último $x = 7$.')]],
      'Más difícil: del español a la ecuación': [['Paso a paso: lo fijo y lo repetido',
        xpMira('dibujo', 'Un **cargo fijo** se paga una sola vez. Un plan cobra 15 000 fijos y 500 por cada giga extra. Se pagaron 22 000.',
          { dib: plan, v: { a: 0, b: 0, l1: '¿cuántos gigas extra fueron?', l2: '', l3: '' }, alto: 198 }, [
            ['Lo fijo son 15 000: se paga una vez, uses lo que uses.', { a: 1, l1: 'lo fijo: una sola vez' }, '$15\\,000$'],
            ['Cada giga cuesta 500. Con g gigas son 500 · g, escrito 500g.', { b: 1, l1: 'lo repetido: 500 por cada giga' }, '$500g$'],
            ['La ecuación junta las dos partes y las iguala al total pagado.', { l2: '15 000 + 500g = 22 000' }, '$15\\,000 + 500g = 22\\,000$'],
            ['Quita lo fijo a los dos lados: 22 000 − 15 000 = 7 000.', { l1: 'quitar lo fijo', l2: '500g = 7 000' }, '$500g = 7\\,000$'],
            ['Reparte entre 500. Es igual que 70 ÷ 5: son 14 gigas.', { l1: 'repartir entre 500', l3: 'g = 14' }, '$g = 7\\,000 \\div 500 = 14$'],
            ['Comprobación: 15 000 + 500 · 14 da otra vez 22 000.', { l1: 'comprobación', l2: '15 000 + 7 000 = 22 000' }, '$15\\,000 + 500 \\cdot 14 = 22\\,000$'],
          ], 'Escribe fijo más precio por cantidad igual al total; quita lo fijo, reparte y comprueba.'),
        xpHaz('casillas', 'Un taller cobra 40 000 por revisar y 6 000 por cada pieza. La cuenta fue de 76 000. Completa.',
          { filas: [{ tex: '$\\text{solo las piezas}$', r: '36 000' }, { tex: '$\\text{número de piezas}$', r: '6' }], fichas: ['36 000', '116 000', '6', '12', '46 000', '19'], pista: 'Quita primero lo de la revisión y reparte entre lo que vale una pieza.' },
          '$76\\,000 - 40\\,000 = 36\\,000$ y $36\\,000 \\div 6\\,000 = 6$.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de terminar, los **cuatro errores** más comunes con operaciones y ecuaciones.',
          { dib: errores, v: { m1: '12 − 2·4 = 40', b1: '12 − 8 = 4', f1: 0, m2: '2(x+5) = 2x+5', b2: '2(x+5) = 2x+10', f2: 0, m3: '3x = 18, x = 15', b3: 'x = 18 ÷ 3 = 6', f3: 0, m4: '−4 a un lado', b4: '−4 a los dos', f4: 0 }, alto: 196 }, [
            ['Error 1: restar antes de multiplicar. Primero va 2 · 4.', { f1: 1 }, '$12 - 2 \\cdot 4 = 4$'],
            ['El 2 solo multiplica al 4, no a la resta 12 − 2.', {}],
            ['Error 2: multiplicar el paréntesis a medias.', { f2: 1 }],
            ['El 2 reparte a los dos de adentro: a la x y al 5.', {}, '$2(x + 5) = 2x + 10$'],
            ['Error 3: restar el número que multiplica. Lo contrario es dividir.', { f3: 1 }, '$x = 18 \\div 3 = 6$'],
            ['Error 4: cambiar un solo lado. La igualdad se rompe.', { f4: 1 }],
          ], 'Multiplica antes de restar, reparte a todo el paréntesis, deshaz el producto dividiendo y cambia los dos lados.'),
        xpHaz('capas', 'Resuelve en orden: toca cada operación cuando le toque.', { expr: '30 - 4 * ( 2 + 3 )' },
          'Paréntesis $5$, producto $20$ y al final $30 - 20 = 10$.')]],
    },
    practica: {
      'Paso a paso: dónde va el paréntesis': ['parentesis-justo'],
      'Paso a paso: de palabras a letras': ['misma-x'],
      'Paso a paso: deshacer una máquina': ['maquina-formula'],
      'Paso a paso: ¿sigue derecha?': ['sigue-equilibrada'],
      'Paso a paso: despejar por renglones': ['pasos-despeje'],
      'Paso a paso: lo fijo y lo repetido': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Signos, letras, orden por capas, paréntesis, expresiones, máquinas al revés, balanza, despeje y problemas.',
  });
}
;
//#archivo js/explora-det-icf-ma-curvas.js
// Lecciones muy detalladas del mundo «icf-ma-curvas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-datos.js
// Lecciones muy detalladas del mundo «icf-ma-datos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  // El rótulo de una casilla en TeX: el tanto por ciento, el «por», el «entre», el «menos» y la flecha salen del texto.
  const tx = t => `$\\text{${t.replace(/%/g, '\\%').replace(/·/g, '}\\cdot\\text{').replace(/÷/g, '}\\div\\text{').replace(/−/g, '}-\\text{').replace(/→/g, '}\\to\\text{')}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([t, r]) => ({ tex: tx(t), r })), fichas, pista }, idea);
  const toca = (texto, opciones, bien, pista, idea) =>
    xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, opciones.length), meta: [bien], paras: opciones.map(o => [o]), pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Renglones de una solución: [rótulo, cuenta, color]; aparecen de a uno (f = cuántos se ven).
  const tablero = filas => (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.r(10, 32, 320, filas.length * 40 + 4, 'fn d', 10);
    filas.forEach(([rot, cuenta, tono], i) => {
      const y = 38 + i * 40;
      h += K.f(clip(v.f - i), caja(K, 16, y, 96, 32, rot, 'fc', 's') + caja(K, 118, y, 206, 32, cuenta, tono || 'fa'));
    });
    return h + K.t(170, filas.length * 40 + 60, v.r, 'tg');
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h;
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), {});
  // Barras verticales: rayas cada o.st hasta o.hi; q = ver los cuartos entre rayas, esc = ver la escala, eje y ray resaltan.
  const Y0 = 168, H = 132;
  const barras = (v, K, o) => {
    const n = o.vals.length, w = 250 / n, Y = x => Y0 - x / o.hi * H;
    let h = '';
    for (let k = 0; k <= o.hi; k += o.st) {
      h += K.l(60, Y(k), 320, Y(k), v.ray > 0.5 ? 'la' : 'ls') + K.t(52, Y(k) + 4, k, 's tm', 'end');
      if (k < o.hi) for (let j = 1; j < 4; j++) h += K.f(v.q || 0, K.l(60, Y(k + o.st * j / 4), 320, Y(k + o.st * j / 4), 'lm d'));
    }
    o.vals.forEach((x, i) => { h += K.r(66 + i * w + 8, Y(x), w - 16, Y0 - Y(x), i === o.on ? 'fA' : 'fa', 3) + K.t(66 + (i + 0.5) * w, Y0 + 17, o.rot[i], 's'); });
    h += K.l(60, 30, 60, Y0, v.eje > 0.5 ? 'lg gr' : 'lm');
    h += K.f(v.esc || 0, K.l(314, Y(0), 314, Y(o.st), 'lg gr') + K.t(319, Y(o.st / 2) + 4, o.st, 's tg', 'start'));
    return h + (o.nota ? K.t(190, 20, o.nota, 'tg') : '');
  };
  const man = (k, i, n, hi, paso) => ({ k, min: 0, max: hi, paso, r: 10, en: v => [66 + (i + 0.5) * 250 / n, Y0 - v[k] / hi * H], de: (x, y) => (Y0 - y) / H * hi });

  // ============================================================================================ 1 · tablas y gráficas
  const signos = (v, K) => {
    let h = K.t(170, 24, v.t, 'ta');
    for (let k = 0; k < 3; k++) h += K.f(v.g, K.r(21 + k * 100, 53, 99, 34, 'fc', 8));
    for (let k = 0; k < 4; k++) h += K.f(v.d, K.r(21 + k * 75, 53, 74, 34, 'fc', 8));
    h += K.f(v.p, K.r(21, 53, 74, 34, 'fo', 8));
    for (let i = 0; i < 12; i++) h += K.f(i >= 8 ? 1 - 0.8 * v.s : 1, K.c(33 + i * 25, 70, i < 7 ? 11 : 7, i < 7 ? 'fg' : 'fa'));
    return h + K.t(170, 128, v.r, 'b') + K.t(170, 156, v.n, 's tm');
  };
  const huevos = (v, K) => barras(v, K, { vals: [v.a, v.b, v.c], hi: 40, st: 10, rot: ['lun', 'mar', 'mié'], on: v.on, nota: v.nota });
  const rutas = (v, K) => barras(v, K, { vals: [250, 550], hi: 600, st: 200, rot: ['ruta 1', 'ruta 2'], on: v.on, nota: v.nota });
  const mercado = (v, K) => barras(v, K, { vals: [v.p, v.a, v.c], hi: 400, st: 100, rot: ['panela', 'arroz', 'café'], on: v.on, nota: v.nota });
  const cambio = (v, K) => barras(v, K, { vals: [v.a, v.b], hi: v.hi, st: v.st, rot: ['antes', 'ahora'], on: 1, nota: v.nota });
  const curso = (v, K) => barras(v, K, { vals: [v.a, v.b, v.c], hi: 600, st: 200, rot: ['inicio', 'después', 'al final'], on: v.on, nota: v.nota });
  // Línea de cuatro datos; on = el tramo que se está mirando.
  const linea = vals => (v, K) => {
    const X = i => 82 + i * 74, Y = x => Y0 - x / 150 * H;
    let h = K.t(190, 20, v.nota, 'tg');
    for (let k = 0; k <= 150; k += 50) h += K.l(60, Y(k), 320, Y(k), 'ls') + K.t(52, Y(k) + 4, k, 's tm', 'end');
    for (let i = 0; i < 3; i++) h += K.l(X(i), Y(vals[i]), X(i + 1), Y(vals[i + 1]), v.on === i ? 'lf gr' : 'la gr');
    vals.forEach((x, i) => { h += K.c(X(i), Y(x), 5, 'fA') + K.t(X(i), Y(x) - 11, x, 's') + K.t(X(i), Y0 + 17, `mes ${i + 1}`, 's tm'); });
    for (let i = 0; i < 3; i++) h += K.f(v.on === i ? 1 : 0, K.t((X(i) + X(i + 1)) / 2, 197, `tramo ${i + 1}`, 's tf'));
    return h;
  };
  const vuelta = (v, K) => K.c(110, 104, 76, 'fc') + K.sec(110, 104, 76, 90 - v.g, 90, 'fA') + K.c(110, 104, 3, 'fk') + K.t(266, 96, `${ent(v.g)}°`, 'B ta') + K.t(266, 130, v.n, 's tm');

  xpDetalla('icf-ma-datos-1', {
    antes: [
      ['Desde cero: datos y signos',
        mira('Empecemos desde cero. Un **dato** es una información que se anota, casi siempre un número. Con datos se usan unos pocos **signos**.',
          signos, { s: 0, g: 0, d: 0, p: 0, t: '7 mangos grandes y 5 pequeños', r: '', n: '' }, 172, [
            ['Aquí hay dos datos: 7 mangos grandes y 5 pequeños, de distinto color.', {}],
            ['El + se lee «más» y junta. El = se lee «da»: 7 + 5 = 12.', { t: 'juntar', r: '7 + 5 = 12', n: '+ se lee «más»' }, '$7 + 5 = 12$'],
            ['El signo − se lee «menos» y quita. Si se venden 4, quedan 8.', { s: 1, t: 'quitar 4', r: '12 − 4 = 8', n: '− se lee «menos»' }, '$12 - 4 = 8$'],
            ['El punto · se lee «por». Tres grupos de 4 mangos vuelven a ser 12.', { s: 0, g: 1, t: '3 grupos de 4', r: '3 · 4 = 12', n: '· se lee «por»' }, '$3 \\cdot 4 = 12$'],
            ['El signo ÷ se lee «entre» y reparte: 12 entre 4 personas, 3 para cada una.', { g: 0, d: 1, t: 'repartir entre 4', r: '12 ÷ 4 = 3', n: '÷ se lee «entre»' }, '$12 \\div 4 = 3$'],
            ['La raya de fracción habla de partes: 3/12 son 3 mangos de los 12.', { d: 0, p: 1, t: 'una parte del total', r: '3/12: 3 de 12', n: 'también significa 3 ÷ 12' }, '$\\tfrac{3}{12} = 3 \\div 12$'],
          ], 'Más junta, menos quita, por repite, entre reparte y la fracción dice qué parte es.'),
        casillas('Calcula cada cuenta.', [['15 − 6', '9'], ['4 · 7', '28'], ['24 ÷ 6', '4']], ['9', '28', '4', '21', '11', '18'],
          'Menos quita, por repite grupos y entre reparte en partes iguales.', '15 − 6 = 9, 4 · 7 = 28 y 24 ÷ 6 = 4.')],
      ['Desde cero: qué es una gráfica',
        mira('Una **gráfica** es un dibujo que muestra datos. La más común es la de **barras**. Conozcamos sus partes.',
          huevos, { a: 0, b: 0, c: 0, on: -1, eje: 0, ray: 0, esc: 0, nota: 'huevos recogidos' }, 195, [
            ['Cada día se recogieron huevos. Cada dato se convierte en una barra.', { a: 20, b: 30, c: 10 }],
            ['La línea parada a la izquierda, con números, se llama eje. Funciona como una regla.', { eje: 1, nota: 'el eje' }],
            ['Las líneas acostadas son las rayas. Cada una tiene su número en el eje.', { eje: 0, ray: 1, nota: 'las rayas' }],
            ['Lo que vale el salto de una raya a la siguiente es la escala. Aquí es 10.', { ray: 0, esc: 1, nota: 'la escala: de 10 en 10' }],
            ['Debajo de cada barra está su nombre. La del lunes llega a la raya del 20.', { esc: 0, on: 0, nota: 'lunes: 20' }],
            ['Para leer una barra, sigue su punta hacia el eje. La del martes marca 30.', { on: 1, nota: 'martes: 30' }],
          ], 'Eje, rayas, escala y nombres: con esas cuatro partes se lee cualquier gráfica de barras.'),
        xpHaz('dibujo', 'En una finca recogieron **50** huevos el sábado y **30** el domingo. Sube cada barra hasta su dato.',
          { dib: (v, K) => barras(v, K, { vals: [v.a, v.b], hi: 60, st: 10, rot: ['sábado', 'domingo'], on: -1 }), v: { a: 10, b: 10 }, metas: { a: 50, b: 30 }, alto: 195,
            manijas: [man('a', 0, 2, 60, 10), man('b', 1, 2, 60, 10)], pista: 'Busca en el eje el número de cada dato y lleva la punta hasta esa raya.' },
          'La punta de cada barra queda frente a su número en el eje.')],
    ],
    luego: {
      'Primero, la escala': [['Paso a paso: leer entre las rayas',
        mira('Muchas barras **no** terminan en una raya. Para leerlas, parte el hueco entre dos rayas en **4 pedazos** iguales.',
          rutas, { q: 0, on: -1, nota: 'pasajeros en dos rutas' }, 195, [
            ['Primero la escala: estas rayas van de 200 en 200.', {}],
            ['Parte cada hueco en 4 pedazos. Cada pedazo vale 200 ÷ 4, o sea 50.', { q: 1, nota: 'cada pedazo vale 50' }, '$200 \\div 4 = 50$'],
            ['Un pedazo es un cuarto del hueco; dos son la mitad; tres, tres cuartos.', { nota: 'cuarto 50 · mitad 100' }],
            ['La ruta 1 pasa la raya del 200 en un pedazo: 200 + 50 = 250.', { on: 0, nota: 'ruta 1: 250' }, '$200 + 50 = 250$'],
            ['La ruta 2 pasa la raya del 400 en tres pedazos: 400 + 150 = 550.', { on: 1, nota: 'ruta 2: 550' }, '$400 + 150 = 550$'],
            ['El total es la suma de las barras ya leídas: 250 + 550 = 800.', { on: -1, nota: 'total: 800' }, '$250 + 550 = 800$'],
          ], 'Raya de abajo más los pedazos que sube la barra; el total se suma al final.'),
        xpHaz('dibujo', 'Aquí las rayas van de **12** en 12. Mueve el control hasta el valor de la barra.',
          { dib: (v, K) => barras({}, K, { vals: [33], hi: 48, st: 12, rot: ['barra'], on: 0, nota: `tu lectura: ${ent(v.x)}` }), v: { x: 0 }, metas: { x: 33 }, alto: 244,
            manijas: [{ k: 'x', min: 0, max: 48, paso: 1, et: 'tu lectura' }], pista: 'Divide 12 entre 4. Mira en qué raya empieza y cuántos pedazos sube.' },
          'La raya es 24 y sube tres cuartos de 12, que son 9: vale 33.')],
      ['Paso a paso: dibujar una tabla',
        mira('Ahora al revés: la **tabla** da los números y tú dibujas cada **barra** hasta donde le toca.',
          mercado, { p: 0, a: 0, c: 0, q: 0, on: -1, nota: 'libras: 250, 400 y 175' }, 195, [
            ['La tabla dice: panela 250, arroz 400 y café 175 libras vendidas.', {}],
            ['La escala va de 100 en 100. Un cuarto del hueco son 100 ÷ 4: 25.', { q: 1, nota: 'un cuarto vale 25' }, '$100 \\div 4 = 25$'],
            ['400 tiene raya propia: la barra del arroz llega justo hasta ella.', { a: 400, on: 1, nota: 'arroz: 400' }],
            ['250 es 200 más 50: la mitad del camino entre las rayas 200 y 300.', { p: 250, on: 0, nota: 'panela: 250' }, '$200 + 50 = 250$'],
            ['175 es 100 más 75: tres cuartos del camino entre 100 y 200.', { c: 175, on: 2, nota: 'café: 175' }, '$100 + 75 = 175$'],
            ['Al final compara cada punta con la tabla, una por una.', { on: -1, nota: 'revisa las tres' }],
          ], 'Para dibujar un dato, busca la raya anterior y sube lo que falta: cuarto, mitad o tres cuartos.'),
        xpHaz('hoja', 'Marta pasó a esta gráfica la tabla: lápices **50**, reglas **35** y borradores **80**. Una barra quedó **mal** dibujada. Tócala.',
          { modo: 'toca', figura: { alto: 195, alt: 'Gráfica de barras con rayas de 20 en 20: lápices, reglas y borradores.', dib: K => barras({}, K, { vals: [50, 30, 80], hi: 80, st: 20, rot: ['lápices', 'reglas', 'borradores'], on: -1 }) },
            letras: ['A', 'B', 'C'], meta: [1], paras: [['La barra de los lápices.'], ['La barra de las reglas.'], ['La barra de los borradores.']], pista: 'Las rayas van de 20 en 20: la mitad de un hueco son 10 y un cuarto son 5. Compara cada punta con la tabla.' },
          'Reglas quedó en 30, a la mitad del hueco; 35 va a tres cuartos entre 20 y 40.')],
      ],
      'Cambio y porcentaje': [['Paso a paso: una barra que baja',
        mira('En una biblioteca había **80** libros prestados y la cifra **baja 35 %**. ¿Hasta dónde queda la barra nueva?',
          cambio, { a: 80, b: 80, hi: 100, st: 20, nota: '80, y baja 35 %' }, 195, [
            ['Lo de antes, 80, es el total: el 100 %.', {}],
            ['El 10 % se halla dividiendo entre 10: 80 ÷ 10 son 8.', { nota: '10 % de 80 = 8' }, '$80 \\div 10 = 8$'],
            ['El 30 % son tres de esos, 24. El 5 % es la mitad de 8: 4.', { nota: '30 % = 24 · 5 % = 4' }, '$3 \\cdot 8 = 24$'],
            ['Entonces el 35 % son 24 + 4: bajan 28 libros.', { nota: '35 % = 28' }, '$24 + 4 = 28$'],
            ['La barra nueva es lo de antes menos lo que bajó: 80 − 28 = 52.', { b: 52, nota: '80 − 28 = 52' }, '$80 - 28 = 52$'],
            ['No va en 28: eso es lo que se fue. La barra muestra lo que queda.', { nota: 'quedan 52, no 28' }],
          ], 'Si baja: halla el porcentaje de lo de antes y réstalo. La barra muestra lo que queda.'),
        casillas('Un tanque tenía **150** litros y **bajó 20 %**. Completa la cuenta hasta lo que queda.',
          [['10 % de 150', '15'], ['20 % de 150', '30'], ['quedan en el tanque', '120']], ['15', '30', '120', '130', '180', '20'],
          'Saca el 10 % de 150, dóblalo y réstalo de lo que había.', 'El 20 % de 150 son 30 y 150 − 30 = 120 litros: la barra muestra lo que queda, no lo que se fue.')],
      ['Paso a paso: subir y volver',
        mira('Un curso virtual tenía **300** inscritos, pasó a **600** y volvió a **300**. Hallemos los **dos** porcentajes.',
          curso, { a: 300, b: 0, c: 0, on: -1, nota: 'dos cambios seguidos' }, 195, [
            ['Primer cambio: de 300 sube a 600. La diferencia es 300.', { b: 600, on: 1, nota: 'subió 300' }, '$600 - 300 = 300$'],
            ['El porcentaje compara esa diferencia con lo de antes de ese paso: 300.', { on: 0, nota: 'antes: 300' }],
            ['300 ÷ 300 es 1, y 1 por 100 son 100 %. Subió el 100 %.', { on: 1, nota: '+100 %' }, '$1 \\cdot 100 = 100$'],
            ['Segundo cambio: de 600 baja a 300. Ahora lo de antes es 600.', { c: 300, on: 1, nota: 'antes: 600' }],
            ['La diferencia es la misma, 300. Y 300 ÷ 600 es 0.5.', { on: 2, nota: 'bajó 300' }, '$300 \\div 600 = 0.5$'],
            ['0.5 por 100 son 50: bajó el 50 %. Igual diferencia, otro porcentaje.', { nota: '−50 %' }, '$0.5 \\cdot 100 = 50$'],
          ], 'Porcentaje de cambio: diferencia ÷ lo de antes · 100. En cada paso, lo de antes es otro.'),
        casillas('Un número pasa de **20** a **50** y después vuelve a **20**. Pon cada cambio.',
          [['20 → 50', '+150 %'], ['50 → 20', '−60 %']], ['+150 %', '−60 %', '+60 %', '−150 %', '+30 %', '−30 %'],
          'En los dos pasos la diferencia es la misma; cambia el número entre el que divides.', '30 ÷ 20 son 150 % de subida; 30 ÷ 50 son 60 % de bajada.')],
      ['Paso a paso: la línea que sube',
        mira('Una **gráfica de línea** une con rectas los datos de varios meses. Cada pedazo entre dos puntos es un **tramo**.',
          linea([50, 60, 90, 130]), { on: -1, nota: 'cuatro meses, tres tramos' }, 206, [
            ['Los puntos son los datos: 50, 60, 90 y 130 visitas.', {}],
            ['Tramo 1: de 50 a 60 sube 10. Sobre 50, eso es el 20 %.', { on: 0, nota: '10 sobre 50: 20 %' }, '$\\tfrac{10}{50} = 20\\,\\%$'],
            ['Tramo 2: de 60 a 90 sube 30. Sobre 60 es la mitad: 50 %.', { on: 1, nota: '30 sobre 60: 50 %' }, '$\\tfrac{30}{60} = 50\\,\\%$'],
            ['Tramo 3: de 90 a 130 sube 40, la subida más grande en unidades.', { on: 2, nota: 'sube 40' }],
            ['Pero 40 sobre 90 es casi 44 %: menos que el 50 % del tramo 2.', { nota: '40 sobre 90: casi 44 %' }, '$\\tfrac{40}{90} \\approx 44\\,\\%$'],
            ['En porcentaje gana el tramo 2. Divide cada subida entre su punto de partida.', { on: 1, nota: 'gana el tramo 2' }],
          ], 'El tramo más empinado en unidades no siempre es el que más creció en porcentaje.'),
        toca('Cuatro meses: **80, 120, 50 y 80** visitas. Toca el tramo que más **creció en porcentaje**.', ['De 80 a 120', 'De 120 a 50', 'De 50 a 80'], 2,
          'Solo sirven los tramos que suben. Divide cada subida entre el número donde empieza.', '40 sobre 80 es 50 %; 30 sobre 50 es 60 %: gana el último.')],
      ],
      'La torta': [['Paso a paso: de la tabla a la torta',
        mira('En una cafetería pidieron arroz **100** personas, pasta **70** y sopa **30**. ¿Qué porcentaje y qué sector le toca a la sopa?',
          tablero([['total', '100 + 70 + 30 = 200'], ['la parte', '30 ÷ 200 = 0.15'], ['porcentaje', '0.15 · 100 = 15 %', 'fg'], ['sector', '0.15 · 360 = 54°', 'fo']]),
          { f: 0, t: 'almuerzos: 100, 70 y 30', r: '' }, 232, [
            ['Primero el total: todas las personas juntas son 200.', { f: 1 }, '$100 + 70 + 30 = 200$'],
            ['La sopa es una parte: 30 de 200. Dividiendo sale 0.15.', { f: 2 }, '$\\tfrac{30}{200} = 0.15$'],
            ['Por 100 el punto pasa dos lugares: es el 15 %.', { f: 3 }, '$0.15 \\cdot 100 = 15$'],
            ['El sector es esa misma parte de la vuelta, que mide 360°.', { f: 4 }],
            ['Truco: 15 · 360 son 5 400; con dos lugares tras el punto quedan 54°.', { r: '5 400 con dos decimales: 54' }, '$0.15 \\cdot 360 = 54$'],
            ['No pongas 30°: 30 son personas y los grados salen de 360.', { r: 'personas no son grados' }],
          ], 'Total, parte ÷ total, por 100 para el porcentaje y por 360 para los grados.'),
        casillas('Votaron **54** por fútbol, **48** por baile y **18** por ajedrez. Halla el total y lo del **baile**.',
          [['total de votos', '120'], ['porcentaje del baile', '40 %'], ['sector del baile', '144°']], ['120', '40 %', '144°', '48 %', '48°', '100'],
          'Suma los tres. Después divide 48 entre ese total y saca esa parte de 360°.', '48 de 120 es 0.4: el 40 %, y 0.4 · 360 = 144°.')],
      ],
      'Más difícil: la forma y el punto de partida': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes al leer tablas y gráficas. Míralos despacio.',
          errores, cuatro([['cada raya vale 1', 'mirar el eje'], ['dividir entre «después»', 'dividir entre «antes»'], ['subió 15: es 15 %', '15 de 50: es 30 %'], ['45 personas son 45°', '45 de 180 son 90°']]), 196, [
            ['Error 1: suponer que cada raya vale 1. Lee los números del eje.', { f1: 1 }],
            ['Error 2: dividir el cambio entre el valor final. Va entre el de antes.', { f2: 1 }],
            ['«Variación porcentual» es el cambio en %: de 120 a 66 es −54 ÷ 120 = −45 %.', {}, '$\\tfrac{-54}{120} = -45\\,\\%$'],
            ['Error 3: tomar unidades como porcentaje. De 50 a 65 sube 15, que es 30 %.', { f3: 1 }, '$\\tfrac{15}{50} = 30\\,\\%$'],
            ['Error 4: creer que personas son grados. 45 de 180 son un cuarto: 90°.', { f4: 1 }, '$360 \\div 4 = 90$'],
            ['Antes de marcar, pregunta: ¿cuánto había antes? ¿Cuál es el total?', {}],
          ], 'Mira el eje, divide entre lo de antes y no confundas unidades, porcentajes ni grados.'),
        casillas('Datos: **300, 240 y 270**. Aparte: **42 de 120** personas van en bus. Pon cada resultado.',
          [['cambio de 240 a 270', '+12.5 %'], ['grados de 42 en 120', '126°']], ['+12.5 %', '126°', '+30 %', '+11.1 %', '42°', '−12.5 %'],
          'El cambio se divide entre el valor de partida. Los grados son esa parte de 360.', '30 ÷ 240 es 12.5 %, y 42 ÷ 120 = 0.35, que de 360 son 126°.')],
      ],
    },
    previo: {
      'Cambio y porcentaje': [['Antes: más, menos y casi',
        mira('Un **cambio** compara dos momentos: lo de **antes** y lo de **ahora**. Se escribe con un signo delante.',
          cambio, { a: 30, b: 30, hi: 40, st: 10, nota: 'antes y ahora: 30' }, 195, [
            ['Una cuerda para saltar vale 30 mil pesos, antes y ahora.', {}],
            ['Si sube a 39, el cambio se escribe +9: nueve de más.', { b: 39, nota: '+9' }, '$39 - 30 = 9$'],
            ['Si baja a 21, se escribe −9: nueve de menos.', { b: 21, nota: '−9' }, '$21 - 30 = -9$'],
            ['En porcentaje igual: −30 % quiere decir que bajó 30 de cada 100.', { nota: '−30 %' }, '$\\tfrac{9}{30} = 30\\,\\%$'],
            ['Y +30 % quiere decir que subió esa misma parte de lo de antes.', { b: 39, nota: '+30 %' }],
            ['El signo ≈ se lee «es casi»: 100 ÷ 3 sigue sin acabar, y es ≈ 33.', { nota: '≈ se lee «es casi»' }, '$100 \\div 3 \\approx 33$'],
            ['El punto separa lo entero de las partes: 0.5 es media unidad y 0.25, un cuarto.', { nota: '0.5 es la mitad' }, '$0.5 = \\tfrac{1}{2}$'],
          ], 'El signo + indica subida, el − bajada y ≈ un valor aproximado.'),
        casillas('Escribe cada cambio con su signo.', [['de 70 a 55', '−15'], ['de 45 a 63', '+18']], ['−15', '+18', '+15', '−18', '125'],
          'Resta los dos números y decide si subió o bajó.', 'De 70 a 55 baja 15; de 45 a 63 sube 18.')],
      ],
      'La torta': [['Antes: la vuelta y los grados',
        mira('Una **gráfica circular**, o **torta**, es un círculo partido en pedazos. Cada pedazo se llama **sector**.',
          vuelta, { g: 60, n: 'un sector' }, 200, [
            ['Un sector sale del centro, como una tajada de torta.', {}],
            ['Lo abierto que está se mide en grados. Su signo es una bolita: °.', { g: 120, n: 'grados: °' }],
            ['Si el sector se abre por completo, da la vuelta entera: 360°.', { g: 360, n: 'vuelta completa' }, '$\\text{vuelta} = 360^\\circ$'],
            ['Media vuelta es 360 entre 2: son 180°.', { g: 180, n: 'media vuelta' }, '$360 \\div 2 = 180$'],
            ['Un cuarto de vuelta es 360 entre 4: son 90°.', { g: 90, n: 'un cuarto' }, '$360 \\div 4 = 90$'],
            ['El círculo entero representa el total de los datos; cada sector, una parte.', { g: 135, n: 'una parte del total' }],
          ], 'La vuelta completa mide 360° y representa todo; un sector es una parte.'),
        casillas('Calcula cuántos grados mide cada pedazo.',
          [['vuelta ÷ 3', '120°'], ['vuelta ÷ 6', '60°'], ['tres cuartos de vuelta', '270°']], ['120°', '60°', '270°', '180°', '36°', '300°'],
          'La vuelta mide 360. Para tres cuartos, halla un cuarto y tómalo tres veces.', '360 ÷ 3 = 120, 360 ÷ 6 = 60 y 3 · 90 = 270.')],
      ],
    },
    practica: {
      'Paso a paso: leer entre las rayas': ['lee-escala'],
      'Paso a paso: dibujar una tabla': ['pasa-tabla'],
      'Paso a paso: una barra que baja': ['barra-baja'],
      'Paso a paso: subir y volver': ['ida-vuelta-porciento'],
      'Paso a paso: la línea que sube': ['mayor-tramo'],
      'Paso a paso: de la tabla a la torta': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Leer la escala, dibujar barras, medir cambios sobre lo de antes y repartir los 360° de la torta.',
  });

  // ============================================================================================ 2 · promedio, mediana y moda
  const noches = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    [8, 6, 10].forEach((d, i) => { h += caja(K, 30 + i * 100, 40, 80, 46, String(d), v.on === i ? 'fg' : 'fa', 'b') + K.t(70 + i * 100, 104, `noche ${i + 1}`, 's tm'); });
    return h + K.t(170, 136, v.r, 'b') + K.t(170, 164, v.n, 's tg');
  };
  // Barras con una línea movible l: en naranja lo que sobra por encima y punteado lo que falta por debajo.
  const nivel = (vals, hi, st, cuenta) => (v, K) => {
    const w = 250 / vals.length, Y = x => Y0 - x / hi * H;
    let h = barras({}, K, { vals, hi, st, rot: vals.map(String), on: -1 }), s = 0, f = 0;
    vals.forEach((x, i) => {
      const px = 74 + i * w, ancho = w - 16;
      if (x > v.l) { s += x - v.l; h += K.r(px, Y(x), ancho, Y(v.l) - Y(x), 'ff', 3); }
      else { f += v.l - x; h += K.r(px, Y(v.l), ancho, Y(x) - Y(v.l), 'fn d', 3); }
    });
    h += K.l(60, Y(v.l), 320, Y(v.l), 'lg gr');
    return h + (cuenta ? K.t(190, 20, `línea ${ent(v.l)}: sobra ${ent(s)}, falta ${ent(f)}`, 's tg') : K.t(190, 20, 'busca el nivel parejo', 's tm'));
  };
  // Tarjetas que se ordenan (o de 0 a 1), con h = datos resaltados desde la izquierda y x = parejas de las puntas tachadas.
  const tarjetas = datos => {
    const orden = datos.map((d, i) => [d, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(z => z[1]);
    const puesto = datos.map((_, i) => orden.indexOf(i)), n = datos.length, x0 = 170 - (n - 1) * 31;
    return (v, K) => {
      let h = K.t(170, 22, v.t, 'ta');
      datos.forEach((d, i) => {
        const x = x0 + 62 * K.lerp(i, puesto[i], v.o), medio = (v.x || 0) > 1.5 && puesto[i] === (n - 1) / 2;
        const menor = (v.h || 0) > 0.5 && puesto[i] < ent(v.h);
        h += caja(K, x - 26, 48, 52, 46, String(d), medio ? 'fo' : menor ? 'fg' : 'fa', 'b');
      });
      for (let k = 0; k < 2; k++) for (const p of [k, n - 1 - k]) h += K.f(clip((v.x || 0) - k), K.l(x0 + 62 * p - 24, 92, x0 + 62 * p + 24, 50, 'lf gr'));
      return h + K.t(170, 126, v.r, 'b') + K.t(170, 154, v.s, 's tg');
    };
  };
  const decimos = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    for (let i = 0; i < 10; i++) h += K.r(20 + i * 30, 40, 28, 34, 'fc', 4) + K.f(clip(v.k - i), K.r(20 + i * 30, 40, 28, 34, 'fA', 4));
    h += K.t(20, 94, '0 %', 's tm', 'start') + K.t(320, 94, '100 %', 's tm', 'end');
    return h + K.t(170, 124, v.r, 'b') + K.t(170, 152, v.s, 's tg');
  };

  xpDetalla('icf-ma-datos-2', {
    antes: [
      ['Desde cero: una lista de datos',
        mira('Empecemos desde cero. Un **dato** es un número que anota algo. Varios datos seguidos forman una **lista**.',
          noches, { on: -1, t: 'páginas leídas', r: '', n: '' }, 180, [
            ['Una niña anotó las páginas que leyó en tres noches: 8, 6 y 10.', {}],
            ['Cada número es un dato. El de la primera noche es 8.', { on: 0, r: 'un dato: 8' }],
            ['Contar no es sumar. Si contamos los datos, hay 3.', { on: -1, r: 'cuántos datos: 3' }],
            ['El signo + se lee «más» y junta: en total leyó 24 páginas.', { r: '8 + 6 + 10 = 24', n: '+ junta' }, '$8 + 6 + 10 = 24$'],
            ['El signo ÷ se lee «entre» y reparte: 24 entre 3 noches son 8.', { r: '24 ÷ 3 = 8', n: '÷ reparte' }, '$24 \\div 3 = 8$'],
            ['El punto · se lee «por» y comprueba: 3 noches de 8 son 24.', { r: '3 · 8 = 24', n: '· repite' }, '$3 \\cdot 8 = 24$'],
            ['La raya de fracción también divide: 24 sobre 3 vale lo mismo que 24 ÷ 3.', { r: '24/3 = 8', n: 'la raya también divide' }, '$\\tfrac{24}{3} = 8$'],
          ], 'Dato, lista, cuántos son y cuánto suman: con eso se calculan todos los resúmenes.'),
        casillas('En la lista **7, 5, 9 y 7**, completa.',
          [['cuántos datos hay', '4'], ['cuánto suman', '28'], ['suma ÷ cuántos son', '7']], ['4', '28', '7', '9', '5'],
          'Primero cuenta los números. Luego júntalos y al final reparte esa suma.', 'Son 4 datos, suman 28 y 28 ÷ 4 = 7.')],
    ],
    luego: {
      'Repartir parejo': [['Paso a paso: poner la línea',
        mira('El promedio se puede ver como una **línea** pareja: lo que **sobra** por encima alcanza justo para lo que **falta** abajo.',
          nivel([12, 4, 10, 6], 14, 2, true), { l: 3 }, 195, [
            ['Cuatro cestas tienen 12, 4, 10 y 6 naranjas. Busquemos la línea del promedio.', {}],
            ['En 6 sobran 10 naranjas y solo faltan 2. La línea está muy baja.', { l: 6 }],
            ['En 10 sobran 2, pero faltan 10. Ahora está muy alta.', { l: 10 }],
            ['En 8 sobran 4 y 2, y faltan 4 y 2. Quedan iguales.', { l: 8 }, '$4 + 2 = 4 + 2$'],
            ['La cuenta lo confirma: las cuatro cestas suman 32 naranjas.', {}, '$12 + 4 + 10 + 6 = 32$'],
            ['Y 32 entre 4 cestas son 8: ese es el promedio.', {}, '$32 \\div 4 = 8$'],
          ], 'La línea del promedio deja igual lo que sobra arriba y lo que falta abajo.'),
        xpHaz('hoja', 'Así puso alguien la línea del promedio de **2, 9, 4 y 13**, y lo que sobra no llena lo que falta. Toca el paso que tiene el error.',
          { modo: 'toca', figura: { alto: 195, alt: 'Barras de 2, 9, 4 y 13 con una línea en 8: arriba sobran 6 y abajo faltan 10.', dib: K => nivel([2, 9, 4, 13], 14, 2, true)({ l: 8 }, K) },
            letras: ['A', 'B', 'C'], meta: [0], paras: [['Juntas, las barras suman 2 + 9 + 4 + 13 = 32.'], ['Son 4 barras, así que la suma se reparte entre 4.'], ['El promedio es 32 ÷ 4 = 8: la línea va en 8.']], pista: 'Rehaz cada paso con tu propia cuenta y compáralo con el que está escrito.' },
          'La suma es 28, no 32. Con 28 ÷ 4 = 7, lo que sobra arriba llena justo lo que falta abajo.')],
      ['Paso a paso: el dato que falta',
        mira('Hay tres datos, **11, 8 y 14**, y falta uno. Se quiere que el **promedio** de los cuatro sea **12**.',
          tablero([['deben sumar', '4 · 12 = 48'], ['ya hay', '11 + 8 + 14 = 33'], ['falta', '48 − 33 = 15', 'fg'], ['comprobar', '48 ÷ 4 = 12', 'fo']]),
          { f: 0, t: '11, 8, 14 y uno más', r: '' }, 232, [
            ['No conocemos el cuarto dato, pero sí el promedio que debe salir.', { r: 'meta: promedio 12' }],
            ['Promedio 12 con 4 datos significa que entre todos suman 4 veces 12.', { f: 1, r: 'el truco: pensar en la suma' }, '$4 \\cdot 12 = 48$'],
            ['Los tres datos que ya están suman 33.', { f: 2, r: '' }, '$11 + 8 + 14 = 33$'],
            ['Lo que falta es la diferencia entre 48 y 33: son 15.', { f: 3 }, '$48 - 33 = 15$'],
            ['Comprueba: con el 15 la suma es 48, y 48 entre 4 da 12.', { f: 4 }, '$33 + 15 = 48$'],
            ['El dato que falta no tiene que ser igual al promedio: aquí es mayor.', { r: 'falta 15, no 12' }],
          ], 'Dato que falta = promedio deseado · cuántos datos, menos lo que ya suman los otros.'),
        casillas('Van **20, 14, 17 y 25** puntos y falta una partida. ¿Cuánto debe sacar para que el **promedio** de las cinco sea **18**? Completa.',
          [['lo que deben sumar las 5', '90'], ['lo que ya suman las 4', '76'], ['la última partida', '14']], ['90', '76', '14', '18', '72', '16'],
          'Calcula cuánto deben sumar cinco datos y réstale lo que ya suman cuatro.', '5 · 18 = 90 y ya hay 76: falta 14.')],
      ],
      'El del centro y el que más sale': [['Paso a paso: el centro de muchos',
        mira('Cinco barrios recogieron **38, 25, 41, 25 y 33** bolsas. Hallemos la **mediana** sin afán.',
          tarjetas([38, 25, 41, 25, 33]), { o: 0, x: 0, t: 'bolsas por barrio', r: '', s: '' }, 170, [
            ['Así, revueltos, el del medio todavía no dice nada.', {}],
            ['Se ordenan de menor a mayor. El 25 está dos veces y se escribe dos veces.', { o: 1, r: 'ordenados' }],
            ['Tacha uno de cada punta: el primero y el último.', { x: 1, r: 'una pareja menos' }],
            ['Tacha otra pareja de las puntas. Queda un solo dato en el medio.', { x: 2, r: 'queda el del centro' }],
            ['Ese es 33: la mediana, con dos datos a cada lado.', { r: 'mediana: 33' }, '$\\text{mediana} = 33$'],
            ['Sin ordenar, el del medio era 41, y estaría mal.', { s: 'primero ordenar' }],
            ['Con 7 datos es igual: se tachan 3 parejas y queda el cuarto.', { s: 'con 7 datos: el cuarto' }],
          ], 'Ordena sin saltarte los repetidos y toma el dato que deja la misma cantidad a cada lado.'),
        xpHaz('fichas', 'Ordena de menor a mayor **12, 7, 19, 7 y 15**, y pon abajo la **mediana**.',
          { slots: [...[0, 1, 2, 3, 4].map(i => ({ x: 36 + i * 67, y: 30, w: 60 })), { x: 170, y: 100, w: 90, et: 'mediana' }],
            fichas: ['12', '7', '19', '7', '15', '12', '19'], meta: ['7', '7', '12', '15', '19', '12'], alto: 160, pista: 'El menor se repite. La mediana es el tercero de la fila ya ordenada.' },
          'Ordenados: 7, 7, 12, 15, 19. El tercero, 12, es la mediana.')],
      ['Paso a paso: tres resúmenes',
        mira('Seis estudiantes tardan **9, 4, 12, 4, 13 y 6** minutos en llegar. Hallemos **promedio, mediana y moda**.',
          tablero([['promedio', '48 ÷ 6 = 8'], ['ordenados', '4, 4, 6, 9, 12, 13'], ['mediana', '(6 + 9) ÷ 2 = 7.5', 'fg'], ['moda', '4, sale dos veces', 'fo']]),
          { f: 0, t: '9, 4, 12, 4, 13, 6', r: '' }, 232, [
            ['Para el promedio, suma los seis: 48. Reparte entre 6 y da 8.', { f: 1 }, '$48 \\div 6 = 8$'],
            ['Para la mediana, primero se ordenan de menor a mayor.', { f: 2 }],
            ['Seis es un número par: en el centro quedan dos datos, 6 y 9.', { r: 'dos en el centro: 6 y 9' }],
            ['Los paréntesis ( ) dicen qué se hace primero: aquí, sumar 6 y 9.', { r: '6 + 9 = 15' }, '$6 + 9 = 15$'],
            ['Después se parte en dos: 15 ÷ 2 es 7.5. Esa es la mediana.', { f: 3, r: '15 ÷ 2 = 7.5' }, '$(6 + 9) \\div 2 = 7.5$'],
            ['La moda es el dato que más sale: el 4, dos veces.', { f: 4, r: 'tres respuestas distintas' }],
          ], 'Con cantidad par, la mediana está a mitad de camino entre los dos datos del centro.'),
        casillas('Datos: **10, 3, 5, 14, 3 y 7**. Completa.',
          [['promedio', '7'], ['mediana', '6'], ['moda', '3']], ['7', '6', '3', '42', '5', '14'],
          'Suma y divide; luego ordena y mira los dos del centro; al final busca el repetido.', 'Suman 42: promedio 7. Ordenados 3, 3, 5, 7, 10, 14: mediana 6 y moda 3.')],
      ],
      'El dato que jala y el que pesa': [['Paso a paso: qué cambia y qué no',
        mira('En la lista **4, 4, 4, 9, 14** el primer 4 se copió como **44**. Revisemos **uno por uno** qué resultados cambian.',
          tablero([['suma', 'era 35 y ahora 75', 'ff'], ['promedio', 'era 7 y ahora 15', 'ff'], ['mediana', 'era 4 y ahora 9', 'ff'], ['moda', 'era 4 y sigue 4', 'fo']]),
          { f: 0, t: 'un 4 se copió como 44', r: '' }, 232, [
            ['La lista nueva, ya ordenada, es 4, 4, 9, 14 y 44.', { r: 'ordenar la lista nueva' }],
            ['La suma usa todos los datos: pasa de 35 a 75. Cambia.', { f: 1, r: '' }, '$4 + 4 + 9 + 14 + 44 = 75$'],
            ['El promedio sale de la suma: de 7 pasa a 15. También cambia.', { f: 2 }, '$75 \\div 5 = 15$'],
            ['La mediana era 4. El dato saltó al otro lado del centro y ahora es 9.', { f: 3 }],
            ['La moda mira el repetido: el 4 todavía sale dos veces.', { f: 4 }],
            ['Si el dato cambiado sigue del mismo lado del centro, la mediana no se mueve.', { r: 'mira de qué lado queda' }],
          ], 'La suma y el promedio usan todos los datos; la mediana y la moda se revisan en la lista nueva.'),
        xpHaz('fichas', 'En **5, 8, 8, 11, 18** el 18 se copió como **38**. Pon el **promedio** y la **mediana** de la lista nueva.',
          { slots: [{ x: 110, y: 46, w: 90, et: 'promedio' }, { x: 230, y: 46, w: 90, et: 'mediana' }], fichas: ['14', '8', '10', '11', '70'], meta: ['14', '8'], alto: 96,
            pista: 'Suma otra vez los cinco datos. Para el centro, mira si el 38 cambió de lado.' },
          'Suman 70: promedio 14, antes era 10. La mediana sigue en 8.')],
      ],
      'Más difícil: juntar dos grupos': [['Paso a paso: escribir la solución',
        mira('Seis viajes duran **25, 40, 25, 30, 25 y 35** minutos. Escribamos la solución completa. «**Media**» es otro nombre del promedio.',
          tablero([['ordenados', '25, 25, 25, 30, 35, 40'], ['media', '180 ÷ 6 = 30'], ['mediana', '(25 + 30) ÷ 2 = 27.5', 'fg'], ['moda', '25, sale tres veces', 'fo']]),
          { f: 0, t: 'minutos de seis viajes', r: '' }, 232, [
            ['Primer renglón: la lista ordenada, de menor a mayor.', { f: 1 }],
            ['Segundo renglón: la suma es 180, y entre 6 viajes la media es 30.', { f: 2 }, '$180 \\div 6 = 30$'],
            ['El 3.º y el 4.º, o sea tercero y cuarto, están en el centro.', { r: 'centro: 25 y 30' }],
            ['La mediana es la mitad de su suma: 55 ÷ 2 = 27.5.', { f: 3, r: '' }, '$55 \\div 2 = 27.5$'],
            ['Si fueran 8 datos, los del centro serían el 4.º y el 5.º.', { r: 'con 8 datos: 4.º y 5.º' }],
            ['Último renglón: la moda es 25, porque sale tres veces.', { f: 4, r: '' }],
            ['La media, 30, quedó sobre la mediana: los viajes largos la jalan.', { r: 'media 30, mediana 27.5' }],
          ], 'Orden fijo: ordenar, hallar la media, ubicar el centro y buscar el repetido.'),
        casillas('Ya ordenados: **12, 12, 12, 14, 18, 20, 20, 28**. Completa.',
          [['suma', '136'], ['media', '17'], ['mediana', '16'], ['moda', '12']], ['136', '17', '16', '12', '14', '20'],
          'Son ocho datos: la mediana está entre el cuarto y el quinto.', '136 ÷ 8 = 17; (14 + 18) ÷ 2 = 16; el 12 sale tres veces.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con promedio, mediana y moda.',
          errores, cuatro([['mediana sin ordenar', 'ordenar primero'], ['no contar los ceros', 'el cero es un dato'], ['promediar promedios', 'sumar los totales'], ['aportes ÷ 3', 'aportes sumados']]), 196, [
            ['Error 1: tomar el del medio de una lista sin ordenar.', { f1: 1 }],
            ['Error 2: saltarse un dato que vale cero. También cuenta.', { f2: 1 }],
            ['Error 3: promediar los promedios de grupos con distinto tamaño.', { f3: 1 }],
            ['Error 4: dividir los aportes de una nota con pesos. Solo se suman.', { f4: 1 }],
            ['Notas 3.0, 4.0 y 4.4 con pesos 20, 30 y 50 %: aportan 0.6, 1.2 y 2.2.', {}, '$0.5 \\cdot 4.4 = 2.2$'],
            ['La definitiva es la suma de los aportes: 4.0.', {}, '$0.6 + 1.2 + 2.2 = 4.0$'],
            ['Dividida entre 3 daría cerca de 1.3, menor que todas las notas. Imposible.', {}],
          ], 'Con pesos que suman 100 %, la nota es la suma de los aportes y queda entre las notas.'),
        casillas('Un trabajo, **4.5**, vale el **60 %**; una exposición, **2.5**, vale el **40 %**.',
          [['aporte del trabajo', '2.7'], ['aporte de la exposición', '1.0'], ['nota definitiva', '3.7']], ['2.7', '1.0', '3.7', '3.5', '1.85', '7.0'],
          'Multiplica cada nota por su peso en decimal. Después junta los aportes.', '0.6 · 4.5 = 2.7 y 0.4 · 2.5 = 1.0: la nota es 3.7.')],
      ],
    },
    previo: {
      'El dato que jala y el que pesa': [['Antes: porcentajes y decimales',
        mira('Pronto habrá notas con **peso**. Repasemos: **%** significa «de cada cien» y se puede escribir con punto, como **decimal**.',
          decimos, { k: 0, t: 'una barra en 10 trozos', r: '', s: '' }, 170, [
            ['La barra entera es el 100 %. Cada trozo vale el 10 %.', { r: 'un trozo: 10 %' }],
            ['El 30 % son tres trozos: 30 de cada 100.', { k: 3, r: '30 %' }, '$30\\,\\% = \\tfrac{30}{100}$'],
            ['Como decimal se escribe 0.3: tres décimas, la misma parte.', { r: '30 % = 0.3' }, '$30\\,\\% = 0.3$'],
            ['El peso es cuánto vale algo en la nota. Aquí, un quiz que pesa 30 %.', { s: 'peso del quiz: 30 %' }],
            ['Si en el quiz sacas 4.0, multiplica: 3 · 40 son 120, con dos decimales 1.20.', { r: '0.3 · 4.0 = 1.2' }, '$0.3 \\cdot 4.0 = 1.2$'],
            ['Ese 1.2 es el aporte: lo que el quiz pone en la nota final.', { s: 'aporte del quiz: 1.2' }],
          ], 'El aporte de una nota es su peso, escrito como decimal, por la nota.'),
        casillas('Completa las tres cuentas.',
          [['20 % como decimal', '0.2'], ['0.2 · 4.5', '0.9'], ['0.5 · 3.0', '1.5']], ['0.2', '0.9', '1.5', '2.0', '9', '0.02'],
          'Un porcentaje se divide entre 100. Al multiplicar, cuenta los lugares tras el punto.', '20 % = 0.2; 0.2 · 4.5 = 0.9 y 0.5 · 3.0 = 1.5.')],
      ],
      'El del centro y el que más sale': [['Antes: poner en orden',
        mira('**Ordenar de menor a mayor** es poner primero el número más pequeño y de último el más grande.',
          tarjetas([14, 9, 21, 9]), { o: 0, h: 0, t: 'cuatro datos', r: '', s: '' }, 170, [
            ['Estos son los datos como llegaron: 14, 9, 21 y 9.', {}],
            ['Se busca el menor. Aquí es el 9.', { h: 1, r: 'el menor: 9' }],
            ['El 9 aparece dos veces: los dos van primero, uno al lado del otro.', { o: 1, h: 2, r: 'los dos 9 primero' }],
            ['De los que quedan va el 14, y de último el 21.', { h: 0, r: '9, 9, 14, 21' }],
            ['Cuenta al final: había 4 datos y en la fila deben quedar 4.', { s: 'ninguno se pierde' }],
          ], 'Al ordenar no se borra ni se junta ningún dato, aunque esté repetido.'),
        xpHaz('fichas', 'Ordena de menor a mayor **30, 18, 25 y 18**.',
          { slots: [0, 1, 2, 3].map(i => ({ x: 62 + i * 72, y: 34, w: 62 })), fichas: ['25', '18', '30', '18'], meta: ['18', '18', '25', '30'], alto: 70,
            pista: 'Empieza por el más pequeño. Si está repetido, van sus dos fichas.' },
          'Quedan 18, 18, 25 y 30: cuatro datos entraron y cuatro salen.')],
      ],
    },
    practica: {
      'Paso a paso: poner la línea': ['nivela-linea'],
      'Paso a paso: el dato que falta': ['dato-para-promedio'],
      'Paso a paso: el centro de muchos': ['ordena-centro'],
      'Paso a paso: tres resúmenes': ['centros-par'],
      'Paso a paso: qué cambia y qué no': ['dato-exagerado'],
      'Paso a paso: escribir la solución': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Repartir parejo, completar sumas, ordenar para el centro, ver qué cambia y sumar aportes con peso.',
  });

  // ============================================================================================ 3 · muestras y conclusiones
  const ventas = (v, K) => barras(v, K, { vals: [v.a, v.b], hi: 50, st: 10, rot: ['A', 'B'], on: v.on, nota: v.nota });
  // Dos barras que arrancan en el número p (el piso): lo que se dibuja de cada una es su dato menos el piso.
  const corte = (v, K) => {
    const a = v.a, b = v.b, alto = x => 100 * (x - v.p) / (b - v.p);
    let h = K.t(170, 20, v.t, 'ta') + K.l(60, 36, 60, 150, 'lm') + K.l(60, 150, 310, 150, 'lm') + K.t(52, 136, 'piso', 's tm', 'end') + K.t(52, 154, ent(v.p), 's tg', 'end');
    [[a, 90, 'A', 'fa'], [b, 210, 'B', 'fA']].forEach(([x, px, n, tono]) => {
      h += K.r(px, 150 - alto(x), 60, alto(x), tono, 3) + K.t(px + 30, 142 - alto(x), `${n}: ${x}`, 's') + K.t(px + 30, 169, `mide ${ent(x - v.p)}`, 's ta');
    });
    return h + K.t(170, 196, v.r, 'tg');
  };
  // Cuatro barras acostadas con su porcentaje y la línea de la meta.
  const meta = (v, K) => {
    let h = K.t(210, 22, 'meta: 70 %', 's tf');
    [['21 de 30', 70], ['26 de 40', 65], ['36 de 48', 75], ['17 de 25', 68]].forEach(([t, pc], i) => {
      const y = 36 + i * 36, f = clip(v.f - i);
      h += K.t(62, y + 17, t, 's', 'end') + K.r(70, y, 200, 24, 'fc', 4) + K.f(f, K.r(70, y, 2 * pc, 24, pc >= 70 ? 'fo' : 'ff', 4) + K.t(278, y + 17, `${pc} %`, 's', 'start'));
    });
    return h + K.l(210, 30, 210, 174, 'lg d') + K.t(170, 196, v.r, 'tg');
  };
  // Dos grupos de distinto tamaño con barras del mismo largo: x y y son los pintados de cada uno.
  const parte = (ta, tb, que) => (v, K) => {
    let h = '';
    [[ta, v.x, 30, 'A'], [tb, v.y, 102, 'B']].forEach(([tot, k, y, n]) => {
      h += K.t(20, y - 8, `grupo ${n}: ${tot} personas`, 's tm', 'start') + K.r(20, y, 300, 28, 'fc', 4) + K.r(20, y, 300 * k / tot, 28, n === 'A' ? 'fa' : 'fg', 4);
      h += K.t(320, y - 8, `${que}: ${ent(k)}`, 's', 'end');
    });
    return h + K.t(170, 160, v.r, 'b') + K.t(170, 186, v.s, 's tg');
  };
  const mezcla = (v, K) => {
    let h = K.t(20, 24, 'el municipio', 's tm', 'start') + K.t(20, 108, 'la muestra: 60 personas', 's tm', 'start'), x = 20;
    [[150, '50 %', 'centro', 'fa', 30], [105, '35 %', 'ladera', 'fg', 21], [45, '15 %', 'vereda', 'ff', 9]].forEach(([w, pc, n, tono, cuantos], i) => {
      h += caja(K, x, 32, w - 2, 32, pc, tono, 's') + K.t(x + w / 2, 82, n, 's');
      const g = v[`g${i + 1}`] || 0;
      h += K.r(x, 116, w - 2, 32, 'fn d', 8) + K.f(g, caja(K, x, 116, w - 2, 32, String(cuantos), tono, 'b'));
      x += w;
    });
    return h + K.t(170, 178, v.r, 'tg');
  };
  const cien = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    const n = ent(v.n);
    for (let i = 0; i < 100; i++) h += K.r(30 + (i % 10) * 13, 34 + Math.floor(i / 10) * 13, 11, 11, i < n ? 'fA' : 'fc', 2);
    return h + K.t(252, 68, v.a, 'b') + K.t(252, 106, v.b, 'b ta') + K.t(252, 144, v.c, 's tg') + K.t(170, 190, v.r, 's tm');
  };

  xpDetalla('icf-ma-datos-3', {
    antes: [
      ['Desde cero: signos para comparar',
        mira('Empecemos desde cero. **Comparar** es mirar dos cantidades y decir en qué se diferencian. Para eso hay unos signos.',
          ventas, { a: 30, b: 36, on: -1, nota: 'panes vendidos' }, 195, [
            ['El puesto A vendió 30 panes y el puesto B, 36.', {}],
            ['El signo − se lee «menos» y da la diferencia: 36 − 30 = 6.', { on: 1, nota: '36 − 30 = 6' }, '$36 - 30 = 6$'],
            ['El signo ÷ se lee «entre» y dice cuántas veces cabe uno en otro.', { nota: '36 ÷ 30 = 1.2' }, '$36 \\div 30 = 1.2$'],
            ['«El doble» es 2 veces, «el triple» 3 veces y «el cuádruple» 4 veces.', { on: -1, nota: 'veces: 2, 3, 4' }],
            ['El signo % es «de cada cien»: 6 de 30 es lo mismo que 20 de 100, el 20 %.', { on: 1, nota: '6 de 30 = 20 de 100' }, '$\\tfrac{6}{30} = \\tfrac{20}{100}$'],
            ['La raya de fracción 6/30 se lee «6 de 30» y también significa dividir.', { nota: '6/30 es 6 ÷ 30' }, '$\\tfrac{6}{30} = 6 \\div 30$'],
            ['Y el signo ≈ quiere decir «casi»: se usa cuando el número se redondea.', { nota: '≈ se lee «casi»' }],
          ], 'Menos da la diferencia, entre da las veces y el porcentaje compara sobre cien.'),
        casillas('Completa cada cuenta.',
          [['35 − 28', '7'], ['36 ÷ 12', '3'], ['el doble de 14', '28']], ['7', '3', '28', '63', '2', '42'],
          'Menos resta, entre cuenta cuántas veces cabe y el doble es dos veces.', '35 − 28 = 7, 36 ÷ 12 = 3 y 2 · 14 = 28.')],
      ['Desde cero: el eje y su piso',
        mira('En una gráfica de **barras**, la regla con números de la izquierda es el **eje**. El número donde empieza lo llamaremos **piso**.',
          ventas, { a: 0, b: 0, on: -1, eje: 0, ray: 0, nota: 'dos datos: 20 y 40' }, 195, [
            ['Cada dato es una barra: entre más alta, más cantidad.', { a: 20, b: 40 }],
            ['El eje es la línea parada. Aquí empieza en 0: ese es su piso.', { eje: 1, nota: 'piso: 0' }],
            ['Las líneas acostadas, las rayas, van de 10 en 10.', { eje: 0, ray: 1, nota: 'rayas de 10 en 10' }],
            ['Con piso 0, cada barra mide exactamente su dato: A mide 20.', { ray: 0, on: 0, nota: 'A mide 20' }],
            ['B mide 40: se ve el doble de alta, y de verdad es el doble.', { on: 1, nota: 'B es el doble de A' }, '$40 \\div 20 = 2$'],
          ], 'Con el eje desde cero, lo que se ve en las barras coincide con los números.'),
        xpHaz('dibujo', 'En una gráfica con piso 0, **A** vale **35** y **B** vale **70**. Sube las dos barras.',
          { dib: (v, K) => barras(v, K, { vals: [v.a, v.b], hi: 80, st: 20, rot: ['A', 'B'], on: -1 }), v: { a: 10, b: 10 }, metas: { a: 35, b: 70 }, alto: 195,
            manijas: [man('a', 0, 2, 80, 5), man('b', 1, 2, 80, 5)], pista: 'Las rayas van de 20 en 20. Mira entre cuáles cae cada número.' },
          '70 queda a la mitad entre 60 y 80, y mide el doble que 35.')],
    ],
    luego: {
      'El eje que engaña': [['Paso a paso: cortar el eje',
        mira('Una cancha se usó **90** horas y otra **96**. Subamos el **piso** hasta que B **parezca 4 veces** A.',
          corte, { a: 90, b: 96, p: 0, t: 'A: 90 horas, B: 96', r: '' }, 208, [
            ['Con piso 0, las dos barras se ven casi iguales.', {}],
            ['Lo que se dibuja de cada barra es su dato menos el piso.', { r: 'alto = dato − piso' }],
            ['Con piso 80, A mide 10 y B mide 16: B ya se nota más alta.', { p: 80, r: '16 no es 4 veces 10' }, '$96 - 80 = 16$'],
            ['Con piso 86, A mide 4 y B mide 10: son 2.5 veces.', { p: 86, r: '10 son 2.5 veces 4' }, '$10 \\div 4 = 2.5$'],
            ['Con piso 88, A mide 2 y B mide 8: B parece 4 veces A.', { p: 88, r: '8 son 4 veces 2' }, '$8 \\div 2 = 4$'],
            ['Los datos nunca cambiaron: la diferencia real sigue siendo 6.', { r: 'solo cambió el dibujo' }],
          ], 'Resta el piso a cada dato y compara esas alturas; prueba pisos hasta lograr las veces pedidas.'),
        xpHaz('dibujo', 'A vale **33** y B vale **45**. Mueve el **piso** hasta que B parezca **5 veces** más alta que A.',
          { dib: (v, K) => corte({ a: 33, b: 45, p: v.p, t: 'A: 33, B: 45', r: '' }, K), v: { p: 0 }, metas: { p: 30 }, alto: 250,
            manijas: [{ k: 'p', min: 0, max: 32, paso: 2, et: 'piso del eje' }], pista: 'Mira lo que mide cada barra: la de B debe ser cinco veces la de A.' },
          'Con piso 30, A mide 3 y B mide 15, que son cinco veces 3.')],
      ['Paso a paso: la diferencia de verdad',
        mira('Este dibujo arranca en **78**. Dos tiendas vendieron **80** y **92** camisetas. ¿Cuánto **más** vendió B?',
          corte, { a: 80, b: 92, p: 78, t: 'eje que empieza en 78', r: '' }, 208, [
            ['A mide 2 y B mide 14: en el dibujo B parece 7 veces A.', { r: 'el dibujo exagera' }],
            ['Para saber cuántas más, se restan los datos: 92 − 80 = 12.', { r: '12 camisetas más' }, '$92 - 80 = 12$'],
            ['Para el porcentaje, esas 12 se comparan con A, lo que vendió A.', { r: '12 sobre 80' }],
            ['12 ÷ 80 es 0.15, y por 100 son 15 %.', { r: '0.15 · 100 = 15' }, '$12 \\div 80 = 0.15$'],
            ['Con el piso en 0 se ve la verdad: B es apenas 15 % más alta.', { p: 0, t: 'eje que empieza en 0', r: 'B: 15 % más que A' }],
            ['«Cuánto más que A» se divide entre A, no entre B ni entre alturas.', { r: 'dividir entre A' }],
          ], 'Unidades de más: resta los datos. Porcentaje más que A: esa resta ÷ A · 100.'),
        casillas('Un eje empieza en 18. El puesto A vendió **20** y el B, **27**.',
          [['unidades que B vendió de más', '7'], ['porcentaje más que A', '35 %']], ['7', '35 %', '9', '26 %', '135 %', '350 %'],
          'Resta los datos, no las alturas del dibujo. Compara esa resta con lo de A.', '27 − 20 = 7 y 7 ÷ 20 = 0.35, es decir, 35 %.')],
      ],
      'Grupos de distinto tamaño': [['Paso a paso: los que llegan a la meta',
        mira('Cuatro equipos anotan aciertos. ¿Cuáles llegan al **70 % o más**? Calculamos el porcentaje de **cada uno**.',
          meta, { f: 0, r: '' }, 208, [
            ['«70 % o más» incluye el 70 justo: tocar la línea ya cuenta.', { r: '70 % también entra' }],
            ['21 de 30: 21 ÷ 30 es 0.7, o sea 70 %. Entra.', { f: 1, r: '21 ÷ 30 = 0.7: entra' }, '$21 \\div 30 = 0.7$'],
            ['26 de 40 son 0.65: es 65 %. Se queda corto.', { f: 2, r: '65 %: no llega' }, '$26 \\div 40 = 0.65$'],
            ['36 de 48 son 0.75: es 75 %. Entra.', { f: 3, r: '75 %: entra' }, '$36 \\div 48 = 0.75$'],
            ['En 17 de 25, multiplica arriba y abajo por 4: 68 de 100.', { f: 4, r: '68 %: no llega' }, '$\\tfrac{17}{25} = \\tfrac{68}{100}$'],
            ['Con 26 aciertos se pierde frente a 21: importa de cuántos intentos son.', { r: 'entran dos equipos' }],
          ], 'Halla el porcentaje de cada grupo y compáralo con la meta; «o más» incluye la meta.'),
        xpHaz('rejilla', 'Toca **todos** los grupos donde aprobaron el **40 % o más**.',
          { f: 2, c: 2, cw: 110, ch: 44, celda: i => ['9 de 20', '14 de 40', '10 de 25', '21 de 60'][i], unoAUno: true, meta: [0, 2], pista: 'Pasa cada pareja a porcentaje y compárala con 40; el 40 justo también entra.' },
          '9 de 20 es 45 % y 10 de 25 es 40 %. Los otros dos son 35 %.')],
      ['Paso a paso: la misma proporción',
        mira('En el grupo A, **14 de 35** van en bicicleta. En el B hay **60**. ¿Cuántos deben ir en bici para la **misma proporción**?',
          parte(35, 60, 'en bici'), { x: 0, y: 0, r: '', s: '' }, 200, [
            ['«Proporción» es qué parte del grupo es: misma proporción, mismo porcentaje.', { x: 14, r: 'A: 14 de 35' }],
            ['En A: 14 ÷ 35 es 0.4, o sea 40 %.', { r: '14 ÷ 35 = 0.4', s: '40 %' }, '$14 \\div 35 = 0.4$'],
            ['En B se saca ese 40 % de 60. El 10 % de 60 son 6.', { r: '10 % de 60 = 6' }, '$60 \\div 10 = 6$'],
            ['Cuatro veces 6 son 24: esos deben ir en bicicleta.', { y: 24, r: 'B: 24 de 60' }, '$4 \\cdot 6 = 24$'],
            ['Las dos barras quedan pintadas hasta el mismo punto.', { s: 'las dos van en 40 %' }],
            ['Trampa: sumar 25 porque B tiene 25 más daría 39, que es el 65 %.', { r: '39 de 60 no es 40 %' }],
          ], 'Saca el porcentaje del primer grupo y aplícalo al tamaño del segundo.'),
        xpHaz('dibujo', 'En el grupo A, **21 de 28** reciclan. En B hay **40**. Mueve hasta tener la **misma proporción**.',
          { dib: (v, K) => parte(28, 40, 'reciclan')({ x: 21, y: v.y, r: '', s: '' }, K), v: { y: 0 }, metas: { y: 30 }, alto: 238,
            manijas: [{ k: 'y', min: 0, max: 40, paso: 1, et: 'reciclan en B' }], pista: 'Piensa qué parte de 28 son 21 y toma esa misma parte de 40.' },
          '21 de 28 son tres cuartos, 75 %; tres cuartos de 40 son 30.')],
      ],
      'La muestra': [['Paso a paso: una muestra con la misma mezcla',
        mira('Un municipio tiene **50 %** de gente en el centro, **35 %** en la ladera y **15 %** en la vereda. Armemos una muestra de **60**.',
          mezcla, { g1: 0, g2: 0, g3: 0, r: '' }, 196, [
            ['La muestra debe tener la misma mezcla que el municipio.', { r: 'mismos porcentajes' }],
            ['Centro: el 50 % es la mitad de 60, o sea 30 personas.', { g1: 1, r: '60 ÷ 2 = 30' }, '$60 \\div 2 = 30$'],
            ['Ladera: el 10 % de 60 es 6, así que el 30 % son 18.', { r: '30 % = 3 · 6 = 18' }, '$3 \\cdot 6 = 18$'],
            ['Falta un 5 %, que es 3. La ladera lleva 18 + 3 = 21.', { g2: 1, r: '18 + 3 = 21' }, '$18 + 3 = 21$'],
            ['Vereda: 15 % es un 10 % más un 5 %: 6 + 3 = 9.', { g3: 1, r: '6 + 3 = 9' }, '$6 + 3 = 9$'],
            ['Comprueba: 30 + 21 + 9 son 60. Tomar 20 de cada zona estaría mal.', { r: '30 + 21 + 9 = 60' }, '$30 + 21 + 9 = 60$'],
          ], 'Aplica cada porcentaje de la población al tamaño de la muestra y revisa que sumen.'),
        casillas('Hay **70 %** en grado 10 y 11, **25 %** en 8 y 9, y **5 %** en otros. La muestra es de **80**.',
          [['70 % de 80', '56'], ['25 % de 80', '20'], ['5 % de 80', '4']], ['56', '20', '4', '70', '25', '5'],
          'El 10 % de 80 son 8; el 25 % es la cuarta parte.', '56 + 20 + 4 = 80: la misma mezcla.')],
      ],
      'Más difícil: lo que sí se concluye': [['Paso a paso: escribir la conclusión',
        mira('¿A la gente de un municipio le gusta leer? Preguntaron en un **club de lectura**: **36 de 40** dijeron que sí.',
          tablero([['como decimal', '36 ÷ 40 = 0.9'], ['porcentaje', '0.9 · 100 = 90 %'], ['de dónde', 'solo del club', 'ff'], ['¿para todos?', 'no se puede', 'ff']]),
          { f: 0, t: '36 de 40 en un club de lectura', r: '' }, 232, [
            ['Primero la cuenta: 36 de 40 como decimal es 0.9.', { f: 1 }, '$36 \\div 40 = 0.9$'],
            ['Multiplicado por 100 queda el porcentaje: 90 % de la muestra.', { f: 2 }, '$0.9 \\cdot 100 = 90$'],
            ['Después pregunta de dónde salió la muestra: solo del club.', { f: 3 }],
            ['Quien va a ese club ya disfruta leer: la muestra está sesgada, o sea cargada.', { r: 'sesgada: cargada a un lado' }],
            ['Entonces el 90 % no sirve para hablar de todo el municipio.', { f: 4, r: '' }],
            ['La cuenta puede estar bien y la conclusión mal: se revisan las dos.', { r: 'revisa cuenta y muestra' }],
          ], 'Primero se calcula el porcentaje; después se mira a quiénes se preguntó antes de generalizar.'),
        casillas('Preguntaron a **20** hinchas en un estadio si les gusta el fútbol: **19** dijeron que sí.',
          [['19 ÷ 20', '0.95'], ['en porcentaje', '95 %'], ['¿vale para toda la ciudad?', 'no']], ['0.95', '95 %', 'no', 'sí', '19 %', '0.19'],
          'Calcula primero. Luego piensa quiénes van a un estadio.', '95 % de esos hinchas; el estadio no representa a la ciudad.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con gráficas, grupos y encuestas.',
          errores, cuatro([['creerle a la altura', 'mirar los números'], ['comparar cantidades', 'comparar porcentajes'], ['grande: sirve siempre', 'que todos puedan salir'], ['inventar la causa', 'solo lo preguntado']]), 196, [
            ['Error 1: comparar alturas sin mirar dónde está el piso del eje.', { f1: 1 }],
            ['Error 2: comparar cantidades cuando los grupos tienen distinto tamaño.', { f2: 1 }],
            ['28 de 35 es 80 % y 33 de 60 es 55 %: gana 28, aunque 33 sea mayor.', {}, '$28 \\div 35 = 0.8$'],
            ['Error 3: creer que una muestra grande sirve aunque esté cargada.', { f3: 1 }],
            ['Error 4: sacar causas, o hablar de gente a la que no se preguntó.', { f4: 1 }],
            ['Antes de marcar: ¿qué porcentaje es?, ¿de quién habla?, ¿qué se preguntó?', {}],
          ], 'Números antes que dibujos, porcentajes entre grupos y conclusiones solo sobre lo preguntado.'),
        casillas('En el taller A aprobaron **31 de 50** y en el B, **17 de 20**. Compara.',
          [['porcentaje de A', '62 %'], ['porcentaje de B', '85 %'], ['taller con mejor resultado', 'B']], ['62 %', '85 %', 'A', 'B', '31 %', '17 %'],
          'Divide los aprobados de cada taller entre su propio total.', '31 ÷ 50 = 62 % y 17 ÷ 20 = 85 %: gana B con menos aprobados.')],
      ],
    },
    previo: {
      'Grupos de distinto tamaño': [['Antes: de la parte al porcentaje',
        mira('Para comparar grupos hay que saber convertir «**tantos de tantos**» en porcentaje. Hay dos caminos.',
          cien, { n: 0, t: '9 de 25', a: '', b: '', c: '', r: '' }, 204, [
            ['Tenemos 9 de 25. La meta es saber cuántos serían de cada 100.', { a: '9 de 25' }],
            ['Camino 1: 25 cabe 4 veces en 100. Multiplica arriba y abajo por 4.', { c: 'por 4' }, '$25 \\cdot 4 = 100$'],
            ['9 por 4 son 36: es 36 de 100, o sea 36 %.', { n: 36, b: '36 %', r: '9 de 25 = 36 de 100' }, '$\\tfrac{9}{25} = \\tfrac{36}{100}$'],
            ['Camino 2, para 7 de 20: divide 7 ÷ 20, que da 0.35.', { n: 0, t: '7 de 20', a: '7 ÷ 20', b: '0.35', c: '', r: '' }, '$7 \\div 20 = 0.35$'],
            ['Y por 100 son 35: pintas 35 cuadritos de 100.', { n: 35, b: '35 %', c: 'por 100', r: '7 de 20 = 35 %' }, '$0.35 \\cdot 100 = 35$'],
          ], 'Porcentaje = parte ÷ total · 100, o llevar la fracción a un total de 100.'),
        casillas('Convierte cada pareja en porcentaje.',
          [['13 de 20', '65 %'], ['11 de 50', '22 %'], ['6 de 8', '75 %']], ['65 %', '22 %', '75 %', '13 %', '11 %', '68 %'],
          'Divide la parte entre el total y multiplica por 100.', '13 ÷ 20 = 0.65, 11 ÷ 50 = 0.22 y 6 ÷ 8 = 0.75.')],
      ],
    },
    practica: {
      'Paso a paso: cortar el eje': ['sube-piso'],
      'Paso a paso: la diferencia de verdad': ['diferencia-real'],
      'Paso a paso: los que llegan a la meta': ['pasan-porciento'],
      'Paso a paso: la misma proporción': ['misma-proporcion'],
      'Paso a paso: una muestra con la misma mezcla': ['muestra-parecida'],
      'Paso a paso: escribir la conclusión': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Mirar el piso del eje, comparar porcentajes, armar muestras parecidas y concluir solo lo preguntado.',
  });
}
;
//#archivo js/explora-det-icf-ma-dispersion.js
// Lecciones muy detalladas del mundo «icf-ma-dispersion» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-ecuaciones.js
// Lecciones muy detalladas del mundo «icf-ma-ecuaciones» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-espacio.js
// Lecciones muy detalladas del mundo «icf-ma-espacio» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-finanzas.js
// Lecciones muy detalladas del mundo «icf-ma-finanzas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Se
// supone que no se sabe casi nada de porcentajes ni de créditos: primero el porcentaje de una cantidad de plata, luego capital,
// tasa, período e interés (y, en la lección 2, contado, crédito y cuota); después de cada idea, un «Paso a paso» con cada cuenta
// escrita y un «Tu turno» sobre el dibujo, y un capítulo de errores comunes donde el error se ve en la escena. Los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios y de la explicación que ya estaba.
// Ojo: explora-ma-finanzas.js (que carga después) cambia pasos por su texto y mete un paso tras la primera explicación ('^'):
// ninguna frase de aquí repite las claves que busca, y la primera explicación de cada lección presenta a quien sale en ese paso.
{
  const lim = x => Math.max(0, Math.min(1, x)), R = Math.round, n2 = x => Math.round(x * 100) / 100;
  const P = x => String(n2(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');      // en pantalla: 80 000
  const N = x => String(n2(x)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');    // en TeX: 80\,000
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const haz = (texto, o, idea) => xpHaz('dibujo', texto, o, idea);
  // Casilleros en fila para los pasos de fichas (completar la cuenta o devolverse del resultado al dato).
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const asaV = (k, x, y0, u, min, max, paso, base = 0) => ({ k, min, max, paso, cara: 'v', en: v => [x, y0 - (v[k] - base) * u], de: (px, y) => base + (y0 - y) / u });
  const asaH = (k, y, x0, u, min, max, paso, base = 0) => ({ k, min, max, paso, cara: 'h', en: v => [x0 + (v[k] - base) * u, y], de: px => base + (px - x0) / u });

  // El porcentaje de una cantidad, en pedazos: la barra es el 100 % partida en diez; abajo, cada pedazo con su cuenta.
  const piezas = (total, fin) => (v, K) => {
    const d = total / 10, u = total / 100, m = total / 20;
    let h = K.t(170, 22, `${P(total)} pesos = 100 %`, 'ta');
    for (let i = 0; i < 10; i++) h += K.r(20 + 30 * i, 34, 28, 30, 'fc', 3);
    h += K.f(v.a, K.r(20, 34, 28, 30, 'fa', 3) + K.t(34, 54, '10 %', 's'));
    h += K.f(v.b, K.l(23, 30, 23, 68, 'lg gr'));
    h += K.f(v.c, K.r(50, 34, 14, 30, 'fg', 3));
    h += K.f(v.d, K.cota(20, 76, 64, 76, '15 %', 'tg'));
    const fila = (f, y, et, cuenta, nota, cls = 'ta') => K.f(f, K.t(22, y, et, `b ${cls}`, 'start') + K.t(84, y, cuenta, 's', 'start') + K.t(326, y, nota, 's tm', 'end'));
    h += fila(v.a, 116, '10 %', `${P(total)} → ${P(d)}`, 'corre el punto');
    h += fila(v.b, 140, '1 %', `${P(d)} → ${P(u)}`, 'otra vez');
    h += fila(v.c, 164, '5 %', `${P(d)} ÷ 2 = ${P(m)}`, 'mitad del 10 %', 'tg');
    h += fila(v.d, 188, '15 %', `${P(d)} + ${P(m)} = ${P(d + m)}`, '10 % y 5 %', 'tg');
    return h + fila(v.e, 212, fin[0], fin[1], fin[2], 'to');
  };

  // ============================================================================================ 1 · interés simple y compuesto
  // Arma el 12 % con bloques de 10 % y de 1 %.
  const arma = (v, K) => {
    const tot = 35000 * v.a + 3500 * v.b;
    let h = K.l(40, 170, 300, 170, 'lm') + K.t(170, 22, `${P(tot)} pesos`, 'b ta') + K.t(170, 40, `${R(v.a * 10 + v.b)} % de 350 000`, 's tm');
    for (let i = 0; i < v.a; i++) h += K.r(70, 146 - 24 * i, 60, 23, 'fa', 3) + K.t(100, 162 - 24 * i, '35 000', 's');
    for (let i = 0; i < v.b; i++) h += K.r(210, 158 - 12 * i, 60, 11, 'fg', 2);
    return h + K.t(100, 190, 'bloques de 10 %', 's tm') + K.t(240, 190, 'bloques de 1 %', 's tm') + K.t(240, 205, '3 500 cada uno', 's tm');
  };
  // Capital, tasa, período e interés: 750 000 pesos al 4 % mensual durante 3 meses.
  const periodo = (v, K) => {
    let h = K.f(v.c, K.r(14, 60, 92, 56, 'fa', 4) + K.t(60, 93, '750 000', 'b') + K.t(60, 134, 'capital', 's ta'));
    h += K.f(v.t, VV.chip(220, 26, 'tasa: 4 % mensual', 'fg'));
    h += K.f(v.p, K.t(220, 54, 'período: 1 mes', 's tm'));
    for (let i = 0; i < 3; i++) {
      const x = 128 + i * 66;
      h += K.f(lim(v.n - i), K.r(x, 66, 58, 44, 'fc', 4) + K.t(x + 29, 80, `mes ${i + 1}`, 's tm') + K.c(x + 29, 98, 9, 'fG') + K.t(x + 29, 126, '30 000', 's tg'));
    }
    h += K.f(v.s, K.cota(128, 146, 320, 146, 'interés: 90 000', 'tg'));
    return h + K.f(v.f, K.t(170, 196, 'se devuelven 840 000', 'b to'));
  };
  // Interés simple con cada cuenta: 360 000 al 3 % mensual, 8 meses.
  const simple = (v, K) => {
    let h = K.f(v.d, K.r(14, 60, 96, 70, 'fa', 4) + K.t(62, 99, '360 000', 'b') + K.t(62, 150, '3 % mensual', 's tm') + K.t(62, 168, '8 meses', 's tm'));
    h += K.f(v.u, K.t(220, 22, '1 % = 3 600', 's tm'));
    h += K.f(v.m, K.t(220, 42, '3 % = 10 800 por mes', 's tg'));
    for (let i = 0; i < 8; i++) h += K.f(lim(v.n - i), K.r(126 + (i % 4) * 50, 58 + Math.floor(i / 4) * 40, 46, 34, 'fg', 3) + K.t(149 + (i % 4) * 50, 80 + Math.floor(i / 4) * 40, '10 800', 's'));
    h += K.f(lim(v.n - 7), K.cota(126, 150, 322, 150, '8 · 10 800 = 86 400', 'tg'));
    return h + K.f(v.f, K.t(170, 196, 'total: 446 400 pesos', 'b to') + K.l(30, 182, 310, 182, 'lm'));
  };
  // Compuesto año por año: 600 000 al 5 % anual. Lo de antes (azul) y lo nuevo (oro).
  const SAL = [600000, 630000, 661500, 694575], cY = s => 180 - (s - 560000) * 0.0012;
  const comp = (v, K) => {
    let h = K.l(16, 180, 324, 180, 'lm') + K.t(18, 198, 'cortada en 560 000', 's tm', 'start');
    SAL.forEach((s, i) => {
      const x = 30 + i * 78, prev = i ? SAL[i - 1] : s;
      h += K.f(i ? lim(v.k - i + 1) : 1, K.r(x, cY(prev), 56, 180 - cY(prev), 'fa', 3) + (i ? K.r(x, cY(s), 56, cY(prev) - cY(s), 'fg', 3) : '') +
        K.t(x + 28, cY(s) - 8, P(s), 's b') + K.t(x + 28, 172, i ? `año ${i}` : 'hoy', 's tm'));
    });
    h += K.f(v.i, K.t(186, cY(661500) + 24, '+31 500', 's tg') + K.t(108, cY(630000) + 24, '+30 000', 's tg') + K.l(30, cY(600000), 324, cY(600000), 'la d'));
    return h + K.f(v.f, VV.chip(118, 26, '· 1.05 cada año', 'fg'));
  };
  // Dos años compuestos al 25 %.
  const bY = s => 190 - (s - 1000) * 0.15;
  const veinticinco = (v, K) => {
    let h = K.l(16, 190, 324, 190, 'lm') + K.t(18, 206, 'miles de pesos, cortada en 1 000', 's tm', 'start');
    [[40, 1200, 'hoy'], [140, v.a, 'año 1'], [240, v.b, 'año 2']].forEach(([x, s, et]) => {
      h += K.r(x, bY(s), 60, 190 - bY(s), x === 40 ? 'fa' : 'fg', 4) + K.t(x + 30, 182, et, 's tm') + K.t(x + 30, bY(s) - 18, P(s), 's b');
    });
    return h;
  };
  // La tasa y el período: 2 400 000 al 1.5 % mensual durante 2 años.
  const tasa = (v, K) => {
    let h = K.f(v.d, K.t(170, 20, '2 400 000 al 1.5 % mensual', 'ta') + K.t(170, 40, 'durante 2 años', 's tm'));
    for (let i = 0; i < 24; i++) {
      const x = 22 + (i % 12) * 25, y = 56 + Math.floor(i / 12) * 34;
      h += K.r(x, y, 22, 28, 'fc', 3) + K.f(lim(v.n - i), K.r(x, y, 22, 28, 'fa', 3) + K.t(x + 11, y + 19, i + 1, 's'));
    }
    h += K.f(v.p, K.t(170, 144, '24 · 1.5 % = 36 %', 'b tg'));
    h += K.f(v.i, K.t(170, 168, 'interés: 864 000 pesos', 's to'));
    return h + K.f(v.x, K.l(22, 70, 72, 70, 'lf gr') + K.t(170, 194, 'con 2 en vez de 24: solo 3 %', 's tf'));
  };
  // La cinta de los trimestres sobre un plazo de 30 meses.
  const cinta = (v, K) => {
    const X = m => 30 + m * 8;
    let h = K.l(X(0), 140, X(36), 140, 'lm');
    for (let m = 0; m <= 36; m += 3) h += K.l(X(m), 136, X(m), 144, 'lm');
    [[0, '0'], [12, '1 año'], [24, '2 años']].forEach(([m, t]) => { h += K.t(X(m), 162, t, 's tm'); });
    h += K.l(X(30), 40, X(30), 150, 'lf d') + K.t(X(30), 34, 'fin del plazo', 's tf');
    for (let i = 0; i < v.n; i++) h += K.r(X(3 * i) + 1, 90, 22, 30, 'fg', 3) + K.t(X(3 * i) + 12, 110, '4', 's');
    return h + K.t(170, 196, `${v.n} trimestres: ${4 * v.n} %`, 'b ta');
  };
  // Errores: la barra que crece igual (así no) y la que crece cada vez más (así sí). 2 000 000 al 20 % compuesto.
  const MAL = [2000, 2400, 2800, 3200], BIEN = [2000, 2400, 2880, 3456], eY = s => 172 - (s - 1600) * 0.07;
  const errores = (v, K) => {
    let h = K.l(16, 172, 324, 172, 'lm') + K.t(18, 204, 'miles de pesos', 's tm', 'start') + K.t(110, 20, 'así no', 's tf') + K.t(230, 20, 'así sí', 's to');
    for (let i = 0; i < 4; i++) {
      const x = 34 + i * 76, ver = i ? lim(v.k - i + 1) : 1;
      h += K.t(x + 27, 188, i ? `año ${i}` : 'hoy', 's tm');
      h += K.f(ver * (i < 2 ? 1 : v.w), K.r(x, eY(MAL[i]), 26, 172 - eY(MAL[i]), 'ff d', 2) + (i ? K.t(x + 13, eY(MAL[i]) - 6, `+${MAL[i] - MAL[i - 1]}`, 's tf') : ''));
      h += K.f(ver * (i < 2 ? 1 : v.r), K.r(x + 28, eY(BIEN[i]), 26, 172 - eY(BIEN[i]), 'fo', 2) + (i ? K.t(x + 41, eY(BIEN[i]) - 18, `+${BIEN[i] - BIEN[i - 1]}`, 's to') : ''));
    }
    h += K.f(lim(v.k - 2) * v.r, K.l(262, eY(3200), 262, eY(3456), 'lf gr') + K.t(320, eY(3330), '256', 's tf', 'end'));
    return h + K.f(v.e, VV.chip(170, 46, 'por 1.2, no por 20', 'ff'));
  };
  // La barra de Laura (gris, rayada) y la buena: 3 000 000 al 10 % compuesto.
  const lY = s => 190 - (s - 2800) * 0.15;
  const laura = (v, K) => {
    let h = K.l(16, 190, 324, 190, 'lm') + K.t(18, 206, 'miles de pesos, cortada en 2 800', 's tm', 'start');
    h += K.r(30, lY(3000), 60, 190 - lY(3000), 'fa', 3) + K.t(60, lY(3000) - 8, '3 000', 's b') + K.t(60, 182, 'hoy', 's tm');
    h += K.r(120, lY(3300), 60, 190 - lY(3300), 'fg', 3) + K.t(150, lY(3300) - 8, '3 300', 's b') + K.t(150, 182, 'año 1', 's tm');
    h += K.r(212, lY(3600), 44, 190 - lY(3600), 'fn d', 3) + K.t(234, lY(3600) - 8, 'Laura', 's tm');
    return h + K.r(262, lY(v.b), 56, 190 - lY(v.b), 'fg', 3) + K.t(290, lY(v.b) - 22, P(v.b), 's b') + K.t(262, 182, 'año 2', 's tm');
  };

  xpDetalla('icf-ma-finanzas-1', {
    antes: [
      ['Desde cero: el porcentaje de una cantidad',
        mira('Mateo quiere ahorrar. Antes, lo básico: sacar el **porcentaje** de una cantidad de plata, por ejemplo de 80 000 pesos.', piezas(80000, ['12 %', '8 000 + 800 + 800 = 9 600', '10 % y dos de 1 %']), { a: 0, b: 0, c: 0, d: 0, e: 0 }, 222, [
          ['Mateo tiene 80 000 pesos: esa cantidad completa es el 100 %.', {}],
          ['El 10 % es una de diez partes iguales: se corre el punto un lugar a la izquierda.', { a: 1 }, '$80\\,000 \\div 10 = 8\\,000$'],
          ['El 1 % es la décima parte del 10 %: otra vez se corre el punto.', { b: 1 }, '$8\\,000 \\div 10 = 800$'],
          ['El 5 % es la mitad del 10 %.', { c: 1 }, '$8\\,000 \\div 2 = 4\\,000$'],
          ['Para el 15 % se juntan dos pedazos: el 10 % y el 5 %.', { d: 1 }, '$8\\,000 + 4\\,000 = 12\\,000$'],
          ['Y el 12 % es el 10 % más dos veces el 1 %.', { e: 1 }, '$8\\,000 + 800 + 800 = 9\\,600$'],
        ], 'El 10 % se saca corriendo el punto; el 1 %, otra vez; los demás porcentajes se arman con esos pedazos.'),
        haz('Arma el **12 %** de **350 000** pesos: sube la pila de bloques de 10 % y la de bloques de 1 %.', {
          dib: arma, v: { a: 0, b: 0 }, alto: 214, metas: { a: 1, b: 2 },
          manijas: [asaV('a', 100, 170, 24, 0, 3, 1), asaV('b', 240, 170, 12, 0, 9, 1)],
          lee: v => `$${v.a} \\cdot 35\\,000 + ${v.b} \\cdot 3\\,500 = ${N(35000 * v.a + 3500 * v.b)}$`,
          dice: v => (v.a === 1 && v.b === 2 ? 'Eso: 10 % más 2 % son 42 000 pesos.' : v.a * 10 + v.b > 12 ? 'Te pasaste del 12 %.' : v.a === 0 ? 'Empieza por el 10 %: corre el punto en 350 000.' : ''),
          pista: 'Un bloque grande es el 10 %; cada bloque chico, el 1 %. Junta los que sumen 12 %.' },
        '12 % = 10 % + 1 % + 1 %: 35 000 + 3 500 + 3 500 = 42 000 pesos.')],
      ['Desde cero: período y tiempo',
        mira('Cuatro palabras que salen siempre: **capital**, **tasa**, **período** e **interés**. Velas con plata de verdad, en pesos.', periodo, { c: 0, t: 0, p: 0, n: 0, s: 0, f: 0 }, 206, [
          ['Se prestan 750 000 pesos: esa plata prestada es el capital.', { c: 1 }],
          ['La tasa dice 4 % mensual: cada mes se cobra el 4 % del capital.', { t: 1 }, '$4 \\cdot 7\\,500 = 30\\,000$'],
          ['El período es el mes: la unidad de tiempo en que se cobra la tasa.', { p: 1 }],
          ['El préstamo dura 3 meses: caben tres períodos.', { n: 3 }],
          ['El interés total junta los tres pedazos.', { s: 1 }, '$3 \\cdot 30\\,000 = 90\\,000$'],
          ['Al final se devuelve el capital más el interés.', { f: 1 }, '$750\\,000 + 90\\,000 = 840\\,000$'],
        ], 'La tasa viene con su período; el interés de un período se repite tantas veces como períodos quepan.'),
        xpHaz('fichas', 'Se prestan **900 000** pesos al **1 %** mensual durante **7** meses. Pon el interés de **un mes**, el **interés total** y lo que se **devuelve** al final.', {
          slots: fila('un mes', 'interés total', 'se devuelve'), fichas: ['9 000', '63 000', '963 000', '90 000', '630 000', '909 000'],
          meta: ['9 000', '63 000', '963 000'], alto: 96,
          pista: 'El 1 % se saca corriendo el punto dos lugares. Luego cuenta los meses y no olvides el capital.' },
        '1 % de 900 000 = 9 000 por mes; en 7 meses, 63 000 pesos; se devuelven 963 000.')],
    ],
    luego: {
      'Simple: suma lo mismo': [['Paso a paso: el interés simple, cuenta por cuenta',
        mira('Un ejemplo completo con **cada cuenta escrita**. Así se ordena cualquier problema de interés simple.', simple, { d: 0, u: 0, m: 0, n: 0, f: 0 }, 206, [
          ['Datos: 360 000 pesos al 3 % mensual simple durante 8 meses.', { d: 1 }],
          ['Primero el 1 %: se corre el punto dos lugares.', { u: 1 }, '$360\\,000 \\div 100 = 3\\,600$'],
          ['El 3 % son tres veces eso: es el interés de un mes.', { m: 1 }, '$3 \\cdot 3\\,600 = 10\\,800$'],
          ['Con interés simple cada mes cobra lo mismo: ocho bloques iguales.', { n: 8 }, '$8 \\cdot 10\\,800 = 86\\,400$'],
          ['Lo que se paga al final es capital más interés.', { f: 1 }, '$360\\,000 + 86\\,400 = 446\\,400$'],
        ], 'Interés simple: el interés de un período por el número de períodos; al final, capital más interés.'),
        xpHaz('fichas', 'Un préstamo de **650 000** pesos al **2 %** mensual simple cobró **52 000** pesos de interés. Pon el interés de **un mes** y cuántos **meses** duró.', {
          slots: fila('un mes', 'meses'), fichas: ['13 000', '4', '1 300', '40', '26 000', '2'],
          meta: ['13 000', '4'], alto: 96,
          pista: 'El 1 % de 650 000 se saca corriendo el punto; el 2 % es el doble. Luego mira cuántas veces cabe en 52 000.' },
        '2 % de 650 000 = 13 000 al mes; 52 000 ÷ 13 000 = 4 meses.')]],
      'Compuesto: multiplica': [['Paso a paso: el compuesto, año por año',
        mira('Ahora el compuesto, **año por año**: cada año se saca el porcentaje de **lo que ya hay**.', comp, { k: 0, i: 0, f: 0 }, 206, [
          ['Se ahorran 600 000 pesos al 5 % anual compuesto.', {}],
          ['Año 1: el 5 % de 600 000 son 30 000. Quedan 630 000.', { k: 1 }, '$600\\,000 \\cdot 1.05 = 630\\,000$'],
          ['Año 2: el 5 % se saca de 630 000, no de 600 000.', { k: 2 }, '$630\\,000 \\cdot 1.05 = 661\\,500$'],
          ['Por eso el interés del año 2 es 31 500: un poco más que el del año 1.', { i: 1 }],
          ['Año 3: otra vez por 1.05, sobre lo que ya hay.', { k: 3 }, '$661\\,500 \\cdot 1.05 = 694\\,575$'],
          ['En corto: 600 000 por 1.05 tres veces.', { f: 1 }, '$600\\,000 \\cdot 1.05^3 = 694\\,575$'],
        ], 'Compuesto: cada año se multiplica por 1 más la tasa; el interés crece porque la base crece.'),
        haz('Se ahorran **1 200 000** pesos al **25 %** anual compuesto. Sube la barra del año 1 y después la del año 2.', {
          dib: veinticinco, v: { a: 1200, b: 1200 }, alto: 214,
          manijas: [asaV('a', 170, 190, 0.15, 1200, 2000, 25, 1000), asaV('b', 270, 190, 0.15, 1200, 2000, 25, 1000)],
          cumple: v => v.a === 1500 && v.b === 1875, sol: { a: 1500, b: 1875 },
          lee: v => `$1\\,200\\,000 \\to ${N(v.a * 1000)} \\to ${N(v.b * 1000)}$`,
          dice: v => (v.a === 1500 && v.b === 1875 ? 'Eso: el año 2 gana 375 000, más que el año 1.' : v.a === 1500 && v.b === 1800 ? 'Sumaste 300 000 otra vez: el año 2 gana el 25 % de 1 500 000.' : v.a === 1200 ? 'El 25 % es la cuarta parte: empieza por el año 1.' : ''),
          pista: 'El año 2 saca la cuarta parte de lo que había al cerrar el año 1, no de lo de hoy.' },
        '1 200 000 · 1.25 = 1 500 000 y 1 500 000 · 1.25 = 1 875 000 pesos.')]],
      'El mismo periodo': [['Paso a paso: tasa y período',
        mira('Antes de multiplicar, **pasa el tiempo a los períodos de la tasa**. Mira un crédito a dos años con tasa mensual.', tasa, { d: 0, n: 0, p: 0, i: 0, x: 0 }, 204, [
          ['Un crédito de 2 400 000 pesos cobra 1.5 % mensual simple durante 2 años.', { d: 1 }],
          ['La tasa es mensual, así que el tiempo se cuenta en meses.', { n: 12 }],
          ['Dos años son 24 meses: caben 24 períodos.', { n: 24 }, '$2 \\cdot 12 = 24$'],
          ['Cada mes suma 1.5 %: en total, 36 %.', { p: 1 }, '$24 \\cdot 1.5\\,\\% = 36\\,\\%$'],
          ['Y el 36 % de 2 400 000 es el interés.', { i: 1 }, '$0.36 \\cdot 2\\,400\\,000 = 864\\,000$'],
          ['Usar 2 en vez de 24 daría solo 3 %: un error enorme.', { x: 1 }],
        ], 'Cuenta cuántos períodos de la tasa caben en el tiempo; luego multiplica.'),
        haz('Un crédito cobra **4 %** trimestral simple durante **2 años y medio**. Corre la cinta hasta cubrir ese tiempo en **trimestres**.', {
          dib: cinta, v: { n: 1 }, alto: 206, metas: { n: 10 },
          manijas: [{ k: 'n', min: 1, max: 12, paso: 1, cara: 'h', en: v => [30 + 24 * v.n, 105], de: x => (x - 30) / 24 }],
          lee: v => `$${v.n} \\cdot 4\\,\\% = ${4 * v.n}\\,\\%$`,
          dice: v => (v.n === 10 ? 'Diez trimestres: en total se cobra el 40 %.' : v.n === 2 || v.n === 3 ? 'Eso son años: la tasa cuenta trimestres.' : v.n < 10 ? 'La cinta aún no llega al final del plazo.' : 'Te pasaste del plazo.'),
          pista: 'Un trimestre son 3 meses. Pasa los 2 años y medio a meses primero.' },
        '2 años y medio = 30 meses = 10 trimestres: 10 · 4 % = 40 %.')]],
      'Más difícil: ¿cuándo se duplica?': [['Errores comunes con el interés',
        mira('Dos **errores comunes**. Míralos en la escena: la barra que crece igual y la que crece cada vez más.', errores, { k: 0, w: 0, r: 0, e: 0 }, 214, [
          ['Error típico: tratar el compuesto como si sumara siempre lo mismo.', {}],
          ['Con 2 000 000 al 20 % compuesto, el año 1 da igual en las dos cuentas.', { k: 1 }, '$2\\,000\\,000 \\cdot 1.2 = 2\\,400\\,000$'],
          ['Así no: sumar otra vez 400 000, como si fuera simple.', { k: 2, w: 1 }],
          ['Así sí: el 20 % de 2 400 000, que son 480 000.', { r: 1 }, '$2\\,400\\,000 \\cdot 1.2 = 2\\,880\\,000$'],
          ['Al año 3 la brecha ya es de 256 000 pesos, y sigue creciendo.', { k: 3 }, '$3\\,456\\,000 - 3\\,200\\,000 = 256\\,000$'],
          ['Otro error: multiplicar por 20 y no por 0.20.', { e: 1 }, '$20\\,\\% = 0.20$'],
        ], 'En compuesto cada año gana sobre el saldo nuevo, y el porcentaje se escribe como decimal.'),
        haz('Laura calculó **3 000 000** de pesos al **10 %** anual compuesto sumando 300 000 cada año. Su barra del año 2 va rayada: sube la buena.', {
          dib: laura, v: { b: 3000 }, alto: 214, metas: { b: 3630 },
          manijas: [asaV('b', 290, 190, 0.15, 3000, 3900, 30, 2800)],
          lee: v => `$${N(v.b * 1000)} - 3\\,300\\,000 = ${N((v.b - 3300) * 1000)}$`,
          dice: v => (v.b === 3630 ? 'Eso: 330 000 de interés en el año 2, no 300 000.' : v.b === 3600 ? 'Esa es la cuenta de Laura: el año 2 gana el 10 % de 3 300 000.' : v.b === 3000 ? 'El año 2 parte de lo que había al cerrar el año 1.' : ''),
          pista: 'Saca el 10 % del saldo del año 1 y súmaselo.' },
        'Año 2: 3 300 000 · 1.1 = 3 630 000 pesos; Laura se quedó corta en 30 000.')]],
    },
    practica: {
      'Paso a paso: el compuesto, año por año': ['base-del-interes', 'libreta-borrosa'],
      'Paso a paso: tasa y período': ['calendario-tasas'],
      'Más difícil: ¿cuándo se duplica?': ['semilla-doble'],
      'Errores comunes con el interés': ['cruce-alcancias'],
      'Así lo pregunta el examen': ['completa-solucion', 'caza-error'],
    },
  });

  // ============================================================================================ 2 · descuentos, IVA y cuotas
  // Una chaqueta de 120 000 con 15 % de descuento: la tijera corta la barra.
  const tijera = (v, K) => {
    const X = m => 20 + m * 2.5;
    let h = K.r(X(0), 50, X(v.p) - X(0), 40, 'fa', 3) + K.r(X(v.p), 50, X(120) - X(v.p), 40, 'ff', 3);
    h += K.t(X(0), 40, '0', 's tm') + K.t(X(120), 40, '120 000', 's tm', 'end');
    h += K.t((X(0) + X(v.p)) / 2, 116, `se paga ${P(v.p * 1000)}`, 's ta') + (v.p < 116 ? K.t((X(v.p) + X(120)) / 2, 140, `${P((120 - v.p) * 1000)}`, 's tf') : '');
    for (let m = 0; m <= 120; m += 12) h += K.l(X(m), 94, X(m), 100, 'lm');
    return h + K.t(170, 180, 'cada raya: 10 %', 's tm');
  };
  // Contado o crédito: una nevera de 1 800 000 o 12 cuotas de 175 000.
  const credito = (v, K) => {
    const u = 0.13;
    let h = K.f(v.a, K.t(20, 30, 'de contado', 's tm', 'start') + K.r(20, 38, 1800 * u, 30, 'fa', 3) + K.t(20 + 900 * u, 58, '1 800 000', 's'));
    h += K.f(lim(v.n), K.t(20, 98, 'a crédito', 's tm', 'start'));
    for (let i = 0; i < 12; i++) h += K.f(lim(v.n - i), K.r(20 + i * 175 * u, 106, 175 * u - 1.5, 30, 'fg', 2) + K.l(20 + (i + 0.5) * 175 * u, 140, 20 + (i + 0.5) * 175 * u, 146, 'lm'));
    h += K.f(lim(v.n - 11), K.t(170, 166, '12 cuotas de 175 000 = 2 100 000', 's tg'));
    h += K.f(v.d, K.l(20 + 1800 * u, 30, 20 + 1800 * u, 140, 'lf d') + K.cota(20 + 1800 * u, 186, 20 + 2100 * u, 186, '300 000', 'tf'));
    return h + K.f(v.e, VV.chip(110, 196, 'el precio del crédito', 'ff'));
  };
  // La bicicleta: el total a crédito, con una raya cada cuota de 150 000.
  const bici = (v, K) => {
    const X = m => 20 + m * 0.18;
    let h = K.t(20, 30, 'contado', 's tm', 'start') + K.r(X(0), 38, X(1100) - X(0), 30, 'fa', 3) + K.t(X(550), 58, '1 100 000', 's');
    h += K.t(20, 108, 'crédito', 's tm', 'start') + K.r(X(0), 116, X(v.t) - X(0), 30, 'fg', 3);
    for (let m = 150; m < v.t; m += 150) h += K.l(X(m), 116, X(m), 146, 'lm');
    h += K.l(X(1100), 30, X(1100), 156, 'la d');
    return h + K.t(170, 182, `${P(v.t * 1000)} pesos`, 'b tg') + K.t(170, 200, 'cada raya: una cuota', 's tm');
  };
  // Quitar el IVA: el total es el 119 %.
  const iva = (v, K) => {
    const u = 0.3;
    let h = K.f(v.a, K.t(170, 22, 'total con IVA: 833 000', 'b ta') + K.l(20, 30, 20 + 833 * u, 30, 'lm') + K.l(20 + 833 * u, 26, 20 + 833 * u, 34, 'lm'));
    h += K.f(v.b, K.r(20, 44, 700 * u, 34, 'fa', 3) + K.r(20 + 700 * u, 44, 133 * u, 34, 'fg', 3) + K.t(20 + 350 * u, 66, '100 %', 's') + K.t(20 + 766.5 * u, 66, '19 %', 's'));
    h += K.f(v.c, VV.flecha(250, 100, 90, 100, 'la gr', { fluye: true }) + K.t(170, 92, '÷ 1.19', 'ta') + K.t(20 + 350 * u, 126, 'base: 700 000', 'b ta'));
    h += K.f(v.d, K.t(20 + 766.5 * u, 126, 'IVA: 133 000', 's tg'));
    return h + K.f(v.e, VV.flecha(90, 156, 250, 156, 'lg gr', { fluye: true }) + K.t(170, 148, '· 1.19', 'tg') + K.t(170, 184, '700 000 · 1.19 = 833 000', 's to'));
  };
  // Descuento sobre el precio actual: 160 000, 25 % y luego 10 %.
  const actual = (v, K) => {
    const u = 1.8, fila = (y, total, queda, et) => K.r(20, y, queda * u, 28, 'fa', 3) + K.r(20 + queda * u, y, (total - queda) * u, 28, 'ff d', 3) + K.t(20 + queda * u / 2, y + 19, et, 's');
    let h = K.f(v.a, K.r(20, 30, 160 * u, 28, 'fa', 3) + K.t(164, 49, '160 000', 's') + K.t(20, 22, 'precio', 's tm', 'start'));
    h += K.f(v.b, fila(80, 160, 120, '120 000') + K.t(20, 72, 'menos 25 %: 40 000', 's tf', 'start'));
    h += K.f(v.c, K.l(20 + 120 * u, 66, 20 + 120 * u, 166, 'la d') + K.t(20, 122, '10 % de 120 000, no de 160 000', 's ta', 'start'));
    h += K.f(v.d, fila(130, 120, 108, '108 000'));
    return h + K.f(v.e, K.t(170, 190, 'rebaja total: 52 000, un 32.5 %', 'b to'));
  };
  // La cuota mes a mes: deuda de 1 500 000 al 2 % con abono fijo de 500 000.
  const cuota = (v, K) => {
    const u = 0.16, D = [1500, 1000, 500], I = [30, 20, 10];
    let h = K.t(20, 22, 'deuda', 's tm', 'start') + K.t(230, 22, 'cuota', 's tm', 'start');
    for (let m = 0; m < 3; m++) {
      const y = 34 + m * 50;
      h += K.f(m ? lim(v.k - m) : 1, K.r(20, y, D[m] * u, 24, 'fa', 3) + K.t(20 + D[m] * u / 2, y + 17, P(D[m] * 1000), 's') + K.t(20, y + 38, `mes ${m + 1}`, 's tm', 'start'));
      h += K.f(lim(v.k - m), K.r(230, y, I[m] * 1.2, 24, 'ff', 2) + K.r(230 + I[m] * 1.2, y, 50, 24, 'fg', 2) + K.t(320, y + 38, `${I[m]} 000 + 500 000`, 's', 'end'));
    }
    h += K.f(v.d, VV.flecha(250, 64, 200, 84, 'lg', { fluye: true }));
    return h + K.f(v.e, K.t(170, 196, 'la cuota baja porque la deuda baja', 's to'));
  };
  // La cuota del mes 2: abono fijo de 200 000 abajo e interés encima.
  const cuota2 = (v, K) => {
    let h = K.l(20, 190, 320, 190, 'lm') + K.t(20, 206, 'miles de pesos', 's tm', 'start');
    h += K.r(60, 150, 70, 40, 'fg', 3) + K.r(60, 150 - 24 * 3, 70, 24 * 3, 'ff', 3) + K.t(95, 70, '224', 's b') + K.t(95, 176, 'mes 1', 's tm');
    h += K.r(200, 150, 70, 40, 'fg', 3) + K.t(235, 174, 'abono', 's') + K.r(200, 150 - (v.c - 200) * 3, 70, (v.c - 200) * 3, 'ff', 3);
    return h + K.t(235, 140 - (v.c - 200) * 3, `${v.c}`, 's b') + K.t(300, 186, 'mes 2', 's tm', 'end');
  };
  // Errores: sumar descuentos (así no) contra multiplicarlos (así sí). 100 000 con 30 % y luego 10 %.
  const errPrecio = (v, K) => {
    const u = 2.8;
    let h = K.f(v.a, K.r(20, 26, 100 * u, 26, 'fc', 3) + K.t(170, 44, '100 000', 's') + K.t(20, 18, 'precio', 's tm', 'start'));
    h += K.f(v.w, K.r(20, 82, 60 * u, 26, 'ff d', 3) + K.t(20 + 30 * u, 100, '60 000', 's') + K.t(20, 74, 'así no: 30 + 10 = 40 %', 's tf', 'start'));
    h += K.f(v.r, K.r(20, 138, 70 * u, 26, 'fc', 3) + K.r(20, 138, 63 * u, 26, 'fo', 3) + K.t(20 + 31.5 * u, 156, '63 000', 's') + K.t(20, 130, 'así sí: 10 % de 70 000', 's to', 'start'));
    h += K.f(v.g, K.l(20 + 60 * u, 76, 20 + 60 * u, 170, 'lf d') + K.l(20 + 63 * u, 132, 20 + 63 * u, 170, 'lg d') + K.t(230, 190, 'diferencia: 3 000', 's tf'));
    return h + K.f(v.s, VV.chip(260, 112, '1.1 · 0.9 = 0.99', 'ff'));
  };
  // Sube 20 % y baja 20 %: la raya gris es el precio de antes.
  const subeBaja = (v, K) => {
    const X = m => 20 + (m - 250) * 1.6;
    let h = K.r(X(250), 50, X(v.p) - X(250), 34, 'fa', 3) + K.l(X(v.p), 40, X(v.p), 96, 'lg gr') + K.l(X(350), 30, X(350), 120, 'lm d') + K.t(X(350), 136, 'antes: 350 000', 's tm');
    for (let m = 250; m <= 430; m += 20) h += K.l(X(m), 88, X(m), 94, 'lm');
    return h + K.t(18, 44, 'cortada en 250 000', 's tm', 'start') + K.t(170, 170, `final: ${P(v.p * 1000)}`, 'b ta');
  };

  xpDetalla('icf-ma-finanzas-2', {
    antes: [
      ['Desde cero: el porcentaje de un precio',
        mira('En la tienda de doña Rosa todo se mide en porcentajes. Primero lo básico: sacar el **porcentaje** de un precio.', piezas(64000, ['paga', '64 000 − 9 600 = 54 400', 'con 15 % menos']), { a: 0, b: 0, c: 0, d: 0, e: 0 }, 222, [
          ['Unos audífonos cuestan 64 000 pesos: ese precio es el 100 %.', {}],
          ['El 10 %: se corre el punto un lugar a la izquierda.', { a: 1 }, '$64\\,000 \\div 10 = 6\\,400$'],
          ['El 1 % sale de correr el punto otra vez.', { b: 1 }, '$6\\,400 \\div 10 = 640$'],
          ['El 5 % es la mitad del 10 %.', { c: 1 }, '$6\\,400 \\div 2 = 3\\,200$'],
          ['El 15 % junta el 10 % y el 5 %.', { d: 1 }, '$6\\,400 + 3\\,200 = 9\\,600$'],
          ['Con un descuento del 15 % se pagan 54 400 pesos.', { e: 1 }, '$64\\,000 - 9\\,600 = 54\\,400$'],
        ], 'El 10 % se saca corriendo el punto; el 1 %, otra vez; los demás porcentajes se arman con esos pedazos.'),
        haz('Una chaqueta de **120 000** pesos tiene **15 %** de descuento. Corre la tijera hasta el precio que se paga.', {
          dib: tijera, v: { p: 120 }, alto: 192, metas: { p: 102 },
          manijas: [asaH('p', 70, 20, 2.5, 80, 120, 1)],
          lee: v => `$120\\,000 - ${N((120 - v.p) * 1000)} = ${N(v.p * 1000)}$`,
          dice: v => (v.p === 102 ? 'Eso: 18 000 de descuento, se pagan 102 000.' : v.p === 105 ? 'Restaste 15 000: el 15 % de 120 000 es más.' : v.p === 108 ? 'Eso es un descuento del 10 %; falta el 5 %.' : v.p === 120 ? 'Saca el 10 % y el 5 % de 120 000.' : ''),
          pista: 'Corre el punto para el 10 % y toma la mitad para el 5 %.' },
        '10 % = 12 000 y 5 % = 6 000: el descuento es 18 000 y se pagan 102 000.')],
      ['Desde cero: contado, crédito y cuota',
        mira('Dos maneras de pagar: **de contado**, todo hoy, o **a crédito**, en **cuotas**. Compáralas con una nevera.', credito, { a: 0, n: 0, d: 0, e: 0 }, 210, [
          ['Una nevera cuesta 1 800 000 pesos. De contado se paga todo hoy.', { a: 1 }],
          ['A crédito se paga por partes iguales, una cada mes: cada parte es una cuota.', { n: 4 }],
          ['Aquí son 12 cuotas de 175 000 pesos.', { n: 12 }, '$12 \\cdot 175\\,000 = 2\\,100\\,000$'],
          ['A crédito se paga más: la diferencia es el interés del crédito.', { d: 1 }, '$2\\,100\\,000 - 1\\,800\\,000 = 300\\,000$'],
          ['Ese extra es lo que cuesta no pagar todo de una vez.', { e: 1 }],
        ], 'Cuota: cada pago del crédito. Total a crédito = número de cuotas por su valor; lo que pasa del contado es interés.'),
        haz('Una bicicleta vale **1 100 000** pesos de contado o **8** cuotas de **150 000**. Corre la barra del crédito hasta lo que se paga en total.', {
          dib: bici, v: { t: 600 }, alto: 210, metas: { t: 1200 },
          manijas: [asaH('t', 131, 20, 0.18, 600, 1600, 50)],
          lee: v => `$${N(v.t * 1000)} \\div 150\\,000 = ${n2(v.t / 150)}\\text{ cuotas}$`,
          dice: v => (v.t === 1200 ? 'Eso: a crédito se pagan 100 000 pesos más.' : v.t === 1100 ? 'Ese es el precio de contado; el crédito suma 8 cuotas.' : v.t === 600 ? 'Multiplica el valor de la cuota por el número de cuotas.' : ''),
          pista: 'Cada raya de la barra es una cuota: cuenta hasta tener las que dice el plan.' },
        '8 · 150 000 = 1 200 000: el crédito cuesta 100 000 pesos más que el contado.')],
    ],
    luego: {
      'El IVA': [['Paso a paso: quitar el IVA de un recibo',
        mira('Paso a paso con **cada cuenta**: de un total que **ya trae IVA** se saca el precio sin IVA.', iva, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 196, [
          ['Un recibo dice: total con IVA del 19 %, 833 000 pesos.', { a: 1 }],
          ['Ese total es el 119 %: el precio base más su 19 %.', { b: 1 }],
          ['Para volver a la base se divide entre 1.19.', { c: 1 }, '$833\\,000 \\div 1.19 = 700\\,000$'],
          ['El IVA es lo que sobra del total.', { d: 1 }, '$833\\,000 - 700\\,000 = 133\\,000$'],
          ['Se comprueba al revés: 700 000 por 1.19 da 833 000.', { e: 1 }, '$700\\,000 \\cdot 1.19 = 833\\,000$'],
        ], 'Total con IVA ÷ 1.19 = base; el IVA es el total menos la base. Se comprueba multiplicando.'),
        xpHaz('fichas', 'Un recibo con IVA del **19 %** suma **952 000** pesos. Pon entre qué número se **divide** el total, el precio **sin IVA** y el **IVA**.', {
          slots: fila('se divide entre', 'sin IVA', 'IVA'), fichas: ['1.19', '800 000', '152 000', '0.19', '771 120', '180 880'],
          meta: ['1.19', '800 000', '152 000'], alto: 96,
          pista: 'El total es el 119 % de la base: el 19 % se sacó de la base, no del total.' },
        '952 000 ÷ 1.19 = 800 000 pesos; el IVA es 152 000. Quitar el 19 % del total daría 771 120, que se queda corto.')]],
      'Descuento sobre descuento': [['Paso a paso: un descuento sobre el precio actual',
        mira('Cada descuento se calcula sobre el **precio actual**, el que quedó después del anterior. Con cada cuenta escrita:', actual, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 200, [
          ['Unos zapatos de 160 000 pesos tienen 25 % de descuento.', { a: 1 }],
          ['El 25 % es la cuarta parte: 40 000. Quedan 120 000.', { b: 1 }, '$160\\,000 \\cdot 0.75 = 120\\,000$'],
          ['Luego viene otro 10 %: se saca del precio actual, 120 000.', { c: 1 }],
          ['El 10 % de 120 000 son 12 000: quedan 108 000.', { d: 1 }, '$120\\,000 \\cdot 0.9 = 108\\,000$'],
          ['En total se rebajan 52 000: un 32.5 %, no un 35 %.', { e: 1 }, '$0.75 \\cdot 0.9 = 0.675$'],
        ], 'El segundo descuento se saca de lo que quedó: se multiplican las partes que quedan.'),
        xpHaz('fichas', 'Un morral bajó **20 %** y luego **30 %** sobre lo que quedaba: quedó en **28 000** pesos. Pon el precio tras la **primera** rebaja y el de **antes**.', {
          slots: fila('tras el 20 %', 'de antes'), fichas: ['40 000', '50 000', '36 400', '56 000', '33 600', '45 500'],
          meta: ['40 000', '50 000'], alto: 96,
          pista: 'Devuélvete un descuento a la vez: los 28 000 son el 70 % de lo que había tras el primero.' },
        '28 000 ÷ 0.7 = 40 000 y 40 000 ÷ 0.8 = 50 000 pesos: sumar 20 % y 30 % no sirve para devolverse.')]],
      'La cuota': [['Paso a paso: la cuota, mes a mes',
        mira('Un crédito con **abono fijo**, mes a mes: la cuota es el interés de lo que se debe **más** el abono.', cuota, { k: 0, d: 0, e: 0 }, 206, [
          ['Se deben 1 500 000 pesos al 2 % mensual, con un abono fijo de 500 000.', {}],
          ['Mes 1: el 2 % de 1 500 000 son 30 000. La cuota es 530 000.', { k: 1 }, '$30\\,000 + 500\\,000 = 530\\,000$'],
          ['Solo el abono baja la deuda: quedan 1 000 000.', { d: 1 }, '$1\\,500\\,000 - 500\\,000 = 1\\,000\\,000$'],
          ['Mes 2: el interés se saca de lo que se debe ahora, 20 000.', { k: 2 }, '$0.02 \\cdot 1\\,000\\,000 = 20\\,000$'],
          ['Mes 3: 10 000 de interés, y con ese abono la deuda se acaba.', { k: 3 }, '$10\\,000 + 500\\,000 = 510\\,000$'],
          ['Cada cuota es menor porque la deuda va bajando.', { e: 1 }],
        ], 'Cuota = interés sobre la deuda de ese mes + abono; solo el abono baja la deuda.'),
        haz('Se deben **800 000** pesos al **3 %** mensual, con abono fijo de **200 000**. Sube la cuota del **mes 2**.', {
          dib: cuota2, v: { c: 200 }, alto: 214, metas: { c: 218 },
          manijas: [asaV('c', 235, 150, 3, 200, 240, 2, 200)],
          lee: v => `$${N(v.c * 1000)} = 200\\,000 + ${N((v.c - 200) * 1000)}$`,
          dice: v => (v.c === 218 ? 'Eso: el mes 2 cobra el 3 % de 600 000.' : v.c === 224 ? 'Ese es el interés del mes 1: la deuda ya bajó.' : v.c === 200 ? 'Primero mira cuánto se debe al empezar el mes 2.' : ''),
          pista: 'Al empezar el mes 2 ya se abonó una vez: el interés se saca de esa deuda.' },
        'Mes 2: se deben 600 000; el interés es 18 000 y la cuota, 218 000 pesos.')]],
      'Más difícil: descuento e IVA juntos': [['Errores comunes con los precios',
        mira('Dos **errores comunes** con los precios. En la escena se ve la barra de quien suma los porcentajes y la de quien no.', errPrecio, { a: 0, w: 0, r: 0, g: 0, s: 0 }, 200, [
          ['Error común: sumar dos descuentos seguidos.', {}],
          ['Una camisa de 100 000 pesos tiene 30 % y luego 10 % de descuento.', { a: 1 }],
          ['Así no: 30 + 10 = 40 %, y se pagarían 60 000.', { w: 1 }],
          ['Así sí: tras el 30 % quedan 70 000, y el 10 % es de 70 000.', { r: 1 }, '$70\\,000 \\cdot 0.9 = 63\\,000$'],
          ['La diferencia se ve: el descuento real es del 37 %, no del 40 %.', { g: 1 }, '$0.7 \\cdot 0.9 = 0.63$'],
          ['Otro error: subir 10 % y bajar 10 % no devuelve el precio.', { s: 1 }, '$1.1 \\cdot 0.9 = 0.99$'],
        ], 'Los porcentajes seguidos se multiplican; cada uno se saca del precio que hay en ese momento.'),
        haz('Un artículo de **350 000** pesos sube **20 %** y después baja **20 %**. La raya punteada es el precio de antes: corre la aguja al precio final.', {
          dib: subeBaja, v: { p: 300 }, alto: 186, metas: { p: 336 },
          manijas: [asaH('p', 67, 20, 1.6, 300, 430, 2, 250)],
          lee: v => `$${N(v.p * 1000)} \\div 350\\,000 = ${n2(v.p / 350)}$`,
          dice: v => (v.p === 336 ? 'Eso: 350 000, luego 420 000 y al final 336 000.' : v.p === 350 ? 'No vuelve al precio de antes: la bajada es el 20 % de 420 000.' : v.p === 420 ? 'Ese es el precio tras la subida; falta la bajada.' : v.p === 300 ? 'Sube el 20 % y luego baja el 20 % de lo que quedó.' : ''),
          pista: 'Multiplica por 1.2 y después por 0.8.' },
        '350 000 · 1.2 = 420 000 y 420 000 · 0.8 = 336 000: queda por debajo.')]],
    },
    practica: {
      'Desde cero: el multiplicador': ['lleva-paga'],
      'Paso a paso: quitar el IVA de un recibo': ['devuelve-iva'],
      'Paso a paso: un descuento sobre el precio actual': ['tijera-doble'],
      'Paso a paso: la cuota, mes a mes': ['plan-de-cuotas'],
      'Más difícil: descuento e IVA juntos': ['cajas-gemelas'],
      'Así lo pregunta el examen': ['completa-solucion', 'caza-error'],
    },
  });
}
;
//#archivo js/explora-det-icf-ma-forma.js
// Lecciones muy detalladas del mundo «icf-ma-forma» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-lineal.js
// Lecciones muy detalladas del mundo «icf-ma-lineal» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-medida.js
// Lecciones muy detalladas del mundo «icf-ma-medida» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios
// van intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const T = s => `$\\text{${s}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([tex, r]) => ({ tex, r })), fichas, pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h + K.t(170, 214, v.r || '', 'ta');
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), { r: '' });
  // Renglones sueltos en una columna, que aparecen de a uno (n = cuántos se ven); el último resalta.
  const columna = (K, x, y, lineas, n, dy = 28) => lineas.map((s, i) => K.f(clip(n - i), K.t(x, y + i * dy, s, i === lineas.length - 1 ? 'ta' : ''))).join('');
  // Rayas de una cuadrícula dentro de un rectángulo.
  const rayas = (K, x, y, a, b, u) => {
    let h = '';
    for (let i = 1; i < a; i++) h += K.l(x + i * u, y, x + i * u, y + b * u, 'ls');
    for (let j = 1; j < b; j++) h += K.l(x, y + j * u, x + a * u, y + j * u, 'ls');
    return h;
  };

  // ================================================================================================== 1 · perímetro y área
  const figuras = (v, K) => {
    let h = K.f(v.r, K.r(14, 56, 100, 64, 'fa', 2) + K.t(64, 146, 'rectángulo', 's tm'));
    h += K.f(v.c, K.r(134, 52, 68, 68, 'fg', 2) + K.t(168, 146, 'cuadrado', 's tm'));
    h += K.f(v.t, K.p([[222, 120], [326, 120], [286, 48]], 'fa') + K.t(274, 146, 'triángulo', 's tm') + K.c(286, 48, 4, 'fk'));
    h += K.f(v.b, K.l(222, 120, 326, 120, 'lg gr') + K.t(274, 166, 'base', 's tg'));
    h += K.f(v.h, K.l(286, 48, 286, 120, 'lf d') + K.pl([[286, 111], [295, 111], [295, 120]], 'lf') + K.t(286, 34, 'altura', 's tf'));
    return h + K.f(v.s, K.pl([[14, 56], [114, 56], [114, 120], [14, 120], [14, 56]], 'lf gr') + K.t(64, 34, 'borde', 's tf') + K.t(64, 93, 'superficie', 's'));
  };
  // Un rectángulo de 7 × 8 y un triángulo de base 16 y altura h, a la misma escala.
  const U1 = 9;
  const gemelas = (v, K) => {
    const y = 130, H = v.h * U1;
    let h = K.r(30, y - 8 * U1, 7 * U1, 8 * U1, 'fg', 2) + K.t(61, y + 18, '7', 's tg') + K.t(22, y - 31, '8', 's tg', 'end') + K.t(61, y - 30, '56', 'b');
    h += K.f(v.c, K.r(160, y - H, 16 * U1, H, 'fn d', 0));
    h += K.p([[160, y], [160 + 16 * U1, y], [232, y - H]], 'fa') + K.t(232, y + 18, '16', 's ta') + K.l(232, y - H, 232, y, 'lf d') + K.t(232, y - H - 7, v.et, 's tf');
    return h + K.t(170, 20, v.t, 'ta') + K.t(170, 178, v.r, 'tg');
  };
  // Un marco de varillas de 10 y 6 que se inclina hasta altura h.
  const marco = (v, K) => {
    const u = 18, b = 10 * u, L = 6 * u, H = v.h * u, s = Math.sqrt(Math.max(0, L * L - H * H)), x = 30, y = 150;
    let g = K.p([[x, y], [x + b, y], [x + b + s, y - H], [x + s, y - H]], 'fa');
    if (s > 1) g += K.f(v.c, K.p([[x, y], [x + s, y], [x + s, y - H]], 'fg') + K.p([[x + b, y], [x + b + s, y], [x + b + s, y - H]], 'fn d') + K.ar(x + s / 2, y + 28, x + b + s / 2, y + 28, 'lg'));
    g += K.l(x + s, y, x + s, y - H, 'lf d') + K.t(x + s + 7, y - H / 2 + 5, v.alt, 's tf', 'start');
    return g + K.t(x + b / 2, y + 18, 'base: 10', 's ta') + K.t(170, 20, v.t, 'ta') + K.t(170, 194, v.r, 'tg');
  };
  const trapecios = (v, K) => {
    let h = K.f(v.p, K.l(10, 60, 180, 60, 'lm d') + K.l(10, 120, 180, 120, 'lm d') + K.t(95, 30, 'paralelas', 's tm'));
    h += K.f(v.t, K.p([[20, 120], [170, 120], [130, 60], [50, 60]], 'fa') + K.t(95, 148, 'trapecio', 's ta'));
    h += K.f(v.b, K.l(20, 120, 170, 120, 'lg gr') + K.l(50, 60, 130, 60, 'lg gr') + K.t(95, 52, 'base', 's tg') + K.t(95, 111, 'base', 's tg'));
    h += K.f(v.m, K.t(95, 176, 'promedio de 8 y 4: 6', ''));
    h += K.f(v.r, K.p([[260, 44], [310, 94], [260, 144], [210, 94]], 'fg') + K.t(260, 166, 'rombo', 's tg'));
    return h + K.f(v.d, K.l(210, 94, 310, 94, 'lf') + K.l(260, 44, 260, 144, 'lf') + K.t(260, 190, 'dos diagonales', 's tf'));
  };
  // Trapecio de bases 15 y 9 y altura 4, con el rectángulo de base 12.
  const jardinera = (v, K) => {
    const u = 14, y = 128, H = 72, B = 15 * u, b = 9 * u, x = 170 - B / 2;
    let h = K.p([[x, y], [x + B, y], [170 + b / 2, y - H], [170 - b / 2, y - H]], 'fa') + K.t(170, y + 18, '15', 's ta') + K.t(170, y - H - 8, '9', 's ta') + K.t(x + B + 8, y - 30, '4', 's tm');
    h += K.f(v.m, K.r(170 - 6 * u, y - H, 12 * u, H, 'fg', 0) + K.t(170, y - H / 2 + 5, 'base 12', 'b'));
    return h + K.t(170, 20, v.t, 'ta') + K.t(170, 178, v.r, 'tg');
  };
  // Rombo de diagonales 10 y d dentro de su caja.
  const cometa = (v, K) => {
    const u = 11, cx = 90, cy = 96, a = 5 * u, b = v.d * u / 2;
    let h = K.f(v.c, K.r(cx - a, cy - b, 2 * a, 2 * b, 'fn d', 0));
    h += K.f(v.q, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => K.p([[cx + i * a, cy], [cx + i * a, cy + j * b], [cx, cy + j * b]], 'fg')).join(''));
    h += K.p([[cx - a, cy], [cx, cy - b], [cx + a, cy], [cx, cy + b]], 'fa') + K.l(cx - a, cy, cx + a, cy, 'lg') + K.t(cx, cy + 66, 'diagonal: 10', 's tg');
    h += K.f(v.e, K.l(cx, cy - b, cx, cy + b, 'lf') + K.t(cx, 24, v.et, 's tf'));
    return h + columna(K, 256, 54, ['área pedida: 45', 'caja: 2 · 45 = 90', '90 ÷ 10 = 9', 'diagonal: 9'], v.n, 32);
  };
  // Un triángulo con la base parada de 8 y el vértice libre a h de la base, a altura y.
  const parada = (v, K) => {
    const u = 18, x = 50, y0 = 170, vx = x + v.h * u, vy = y0 - v.y * u;
    let g = K.p([[x, y0], [x, y0 - 8 * u], [vx, vy]], 'fa') + K.l(x, y0, x, y0 - 8 * u, 'lg gr') + K.t(x - 8, y0 - 4 * u + 5, '8', 'b tg', 'end');
    g += K.f(v.d, K.l(x, vy, vx, vy, 'lf d') + K.t((x + vx) / 2, vy - 7, ent(v.h), 's tf')) + K.c(vx, vy, 4.5, 'fF');
    return g + columna(K, 260, 54, ['área pedida: 20', '2 · 20 = 40', '40 ÷ 8 = 5', 'altura: 5'], v.n, 32);
  };
  const corral = (v, K) => {
    const u = 13, x = 22, y = 34, w = 12 * u, a = 9 * u;
    let h = K.r(x, y, w, a, 'fa', 2) + K.t(x + w / 2, y - 9, '12 m', 's tm') + K.t(x + w / 2, y + a / 2 + 5, 'corral', '');
    h += K.t(x + w + 8, y + a / 2 + 5, '9 m', 's tm', 'start');
    h += K.f(v.v, K.pl([[x + 5 * u, y + a], [x, y + a], [x, y], [x + w, y], [x + w, y + a], [x + 7 * u, y + a]], 'lg gr'));
    h += K.f(v.p, K.l(x + 5 * u, y + a, x + 7 * u, y + a, 'lf d') + K.t(x + 6 * u, y + a + 19, 'puerta: 2 m', 's tf'));
    return h + columna(K, 274, 50, ['borde: 42', '42 − 2 = 40', '2 · 40 = 80', '80 · 3 = 240'], v.n, 32);
  };

  xpDetalla('icf-ma-medida-1', {
    antes: [
      ['Desde cero: figuras y sus partes',
        mira('Empecemos desde cero. Antes de medir, conozcamos las **figuras** y los **nombres** de sus partes.',
          figuras, { r: 0, c: 0, t: 0, b: 0, h: 0, s: 0 }, 186, [
            ['Un rectángulo tiene cuatro lados y cuatro esquinas rectas, como una hoja.', { r: 1 }],
            ['Un cuadrado es un rectángulo especial: sus cuatro lados miden lo mismo.', { c: 1 }],
            ['Un triángulo tiene tres lados y tres puntas, que se llaman vértices.', { t: 1 }],
            ['La base es el lado sobre el que se apoya la figura.', { b: 1 }],
            ['La altura va de la base a la punta de arriba, derecha, formando esquina recta.', { h: 1 }],
            ['El borde es la orilla; la superficie es todo lo que queda adentro.', { s: 1 }],
          ], 'Base y altura se miden en ángulo recto entre sí; borde es la orilla y superficie, lo de adentro.'),
        xpHaz('hoja', 'Un triángulo de cartón está parado sobre una mesa y piden su **altura**. Toca qué hay que medir.',
          { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El lado inclinado de la izquierda.'], ['Desde la mesa, en línea derecha, hasta la punta de arriba.'], ['Toda la orilla del cartón.']], pista: 'La altura no va torcida: piensa en cómo medirías cuánto sube desde la mesa.' },
          'La altura va derecha desde la base hasta la punta.')],
    ],
    previo: {
      'El promedio de las bases': [['Antes: trapecio y rombo',
        mira('Faltan dos figuras con nombre propio: el **trapecio** y el **rombo**. Y dos palabras: **paralelas** y **diagonal**.',
          trapecios, { p: 0, t: 0, b: 0, m: 0, r: 0, d: 0 }, 200, [
            ['Dos líneas paralelas van siempre a la misma distancia, como los rieles.', { p: 1 }],
            ['Un trapecio tiene cuatro lados, y dos de ellos son paralelos.', { t: 1 }],
            ['Esos dos lados paralelos son sus bases: casi siempre una es más larga.', { b: 1 }],
            ['El promedio de dos números está a mitad de camino: se suman y se parten en 2.', { m: 1 }, '$(8 + 4) \\div 2 = 6$'],
            ['Un rombo tiene los cuatro lados iguales, como una cometa pareja.', { r: 1 }],
            ['Sus diagonales son las dos líneas que van de punta a punta y se cruzan.', { d: 1 }],
          ], 'Trapecio: dos bases paralelas. Rombo: cuatro lados iguales y dos diagonales.'),
        casillas('Halla el **promedio** de cada pareja.',
          [[T('promedio de 18 y 4'), '11'], [T('promedio de 9 y 21'), '15']], ['11', '15', '22', '30', '7', '6'],
          'Suma los dos números y parte el resultado en dos.', '(18 + 4) ÷ 2 = 11 y (9 + 21) ÷ 2 = 15.')],
      ],
    },
    luego: {
      'Medio rectángulo': [['Paso a paso: igualar dos áreas',
        mira('Una ventana de **7 por 8** y un banderín en triángulo de base **16** deben cubrir lo **mismo**. ¿Qué altura lleva?',
          gemelas, { h: 2, c: 0, t: 'ventana y banderín', et: 'h = ?', r: '' }, 188, [
            ['La ventana mide 7 de base y 8 de alto: su área es 56.', {}, '$7 \\cdot 8 = 56$'],
            ['El banderín tiene base 16, y no sabemos su altura. Debe cubrir 56.', { r: 'meta: área 56' }],
            ['El triángulo es la mitad de su caja. La caja debe valer el doble: 112.', { c: 1, r: 'caja: 2 · 56 = 112' }, '$2 \\cdot 56 = 112$'],
            ['La caja mide base por altura: 112 repartido en una base de 16 da 7.', { h: 7, et: 'h = 7', r: '112 ÷ 16 = 7' }, '$112 \\div 16 = 7$'],
            ['Comprueba: 16 por 7 son 112, y la mitad es 56. Cubren lo mismo.', { r: '16 · 7 ÷ 2 = 56' }, '$\\tfrac{16 \\cdot 7}{2} = 56$'],
          ], 'Para igualar áreas: halla la que conoces, duplícala y reparte entre la base del triángulo.'),
        xpHaz('dibujo', 'Un rectángulo mide **6 por 5**. Mueve la altura del triángulo de base **20** hasta que cubra **lo mismo**.',
          { dib: (v, K) => K.r(30, 74, 54, 45, 'fg', 2) + K.t(57, 137, '6', 's tg') + K.t(22, 101, '5', 's tg', 'end') + K.p([[130, 119], [310, 119], [220, 119 - v.h * 9]], 'fa') + K.t(220, 137, '20', 's ta') + K.l(220, 119 - v.h * 9, 220, 119, 'lf d') + K.t(170, 20, `altura: ${ent(v.h)}`, 'ta'),
            v: { h: 1 }, metas: { h: 3 }, alto: 210, manijas: [{ k: 'h', min: 1, max: 8, paso: 1, et: 'altura' }], pista: 'Halla el área del rectángulo; la caja del triángulo debe valer el doble.' },
          '6 · 5 = 30 y 20 · 3 ÷ 2 = 30.')],
      ['Paso a paso: un marco que se acuesta',
        mira('Un marco hecho con dos varillas de **10** y dos de **6** se empuja de lado. ¿Qué pasa con su **área**?',
          marco, { h: 6, c: 0, alt: '6', t: 'marco derecho', r: 'área: 10 · 6 = 60' }, 204, [
            ['Derecho es un rectángulo: 10 de base por 6 de alto, área 60.', {}, '$10 \\cdot 6 = 60$'],
            ['Al empujarlo se aplasta. Las varillas miden igual, pero sube menos.', { h: 5, alt: '5', t: 'inclinado', r: 'las varillas no cambian' }],
            ['Se llama paralelogramo: sus lados de enfrente nunca se cruzan, aunque se alarguen.', { t: 'paralelogramo' }],
            ['Corta el triángulo de un lado y pégalo al otro: sale un rectángulo.', { c: 1, r: 'rectángulo de 10 por 5' }],
            ['Por eso el área es base por altura: 10 por 5 son 50. No uses el 6.', { r: 'área: 10 · 5 = 50' }, '$10 \\cdot 5 = 50$'],
            ['Para un área de 20, la altura debe ser 20 entre 10: apenas 2.', { h: 2, c: 0, alt: '2', r: '20 ÷ 10 = 2 de altura' }, '$20 \\div 10 = 2$'],
          ], 'En un marco inclinado el área es base por altura derecha, no por la varilla torcida.'),
        casillas('Otro marco tiene **base 9**. Completa.',
          [[T('altura para un área de 45'), '5'], [T('área con altura 2'), '18']], ['5', '18', '36', '7', '11'],
          'La base no cambia. Para la altura se divide; para el área se multiplica.', '45 ÷ 9 = 5 y 9 · 2 = 18.')],
      ],
      'El promedio de las bases': [['Paso a paso: del trapecio al rectángulo',
        mira('Una jardinera en trapecio tiene bases **15** y **9** y altura **4**. ¿Qué **rectángulo** de igual altura cubre lo mismo?',
          jardinera, { m: 0, t: 'jardinera', r: '' }, 188, [
            ['Las dos bases son las líneas paralelas: la de abajo 15 y la de arriba 9.', {}],
            ['La base del rectángulo es el promedio: primero se suman, dan 24.', { r: '15 + 9 = 24' }, '$15 + 9 = 24$'],
            ['Y la mitad de 24 es 12. Esa es la base que buscamos.', { m: 1, r: '24 ÷ 2 = 12' }, '$24 \\div 2 = 12$'],
            ['Las puntas que sobran abajo llenan los huecos de arriba.', { r: 'sobra y falta lo mismo' }],
            ['El rectángulo de 12 por 4 tiene área 48, igual que la jardinera.', { r: '12 · 4 = 48' }, '$12 \\cdot 4 = 48$'],
            ['Ojo: 24 no sirve como base. Falta partirlo en dos.', {}],
          ], 'La base del rectángulo gemelo es la suma de las bases del trapecio partida en dos.'),
        xpHaz('dibujo', 'Un trapecio tiene bases **17** y **5**. Estira el rectángulo, de la misma altura, hasta que cubra **lo mismo**.',
          { dib: (v, K) => K.p([[40, 90], [261, 90], [183, 40], [118, 40]], 'fg') + K.t(150, 108, '17', 's tg') + K.t(150, 32, '5', 's tg') + K.r(40, 114, v.w * 13, 50, 'fa', 2) + K.t(40 + v.w * 6.5, 145, ent(v.w), 'b'),
            v: { w: 3 }, metas: { w: 11 }, alto: 230, manijas: [{ k: 'w', min: 2, max: 18, paso: 1, et: 'base del rectángulo' }], pista: 'La base que buscas está a mitad de camino entre las dos bases.' },
          '(17 + 5) ÷ 2 = 11.')],
      ['Paso a paso: la diagonal que falta',
        mira('Una cometa en rombo tiene una diagonal de **10** y debe cubrir **45**. ¿Cuánto mide la **otra**?',
          cometa, { d: 6, c: 0, e: 0, q: 0, et: 'otra: ?', n: 0 }, 180, [
            ['Conocemos una diagonal, la acostada, y el área que se quiere.', { n: 1 }],
            ['El rombo cabe en una caja que mide lo mismo que sus dos diagonales.', { c: 1, e: 1 }],
            ['Ocupa justo la mitad: las cuatro esquinas pintadas suman otro tanto.', { q: 1 }],
            ['Entonces la caja vale el doble del área: 90.', { n: 2 }, '$2 \\cdot 45 = 90$'],
            ['Diez por la otra diagonal debe dar 90: la otra mide 9.', { d: 9, et: 'otra: 9', n: 3 }, '$90 \\div 10 = 9$'],
            ['Comprueba: 10 por 9 son 90 y la mitad es 45.', { n: 4 }, '$\\tfrac{10 \\cdot 9}{2} = 45$'],
          ], 'La diagonal que falta es el doble del área dividido entre la diagonal conocida.'),
        xpHaz('dibujo', 'Un rombo tiene una diagonal de **8**. Estira la otra hasta que el área sea **20**.',
          { dib: (v, K) => K.p([[130, 70], [170, 70 - v.d * 5], [210, 70], [170, 70 + v.d * 5]], 'fa') + K.l(130, 70, 210, 70, 'lg') + K.l(170, 70 - v.d * 5, 170, 70 + v.d * 5, 'lf') + K.t(238, 75, '8', 'tg') + K.t(60, 75, `otra: ${ent(v.d)}`, 'tf'),
            v: { d: 2 }, metas: { d: 5 }, alto: 200, manijas: [{ k: 'd', min: 2, max: 10, paso: 1, et: 'la otra diagonal' }], pista: 'Duplica el área para tener la caja y mira cuántas veces cabe el 8.' },
          '8 · 5 ÷ 2 = 20.')],
      ['Paso a paso: la base parada',
        mira('Un triángulo tiene la base **parada**, de **8**. ¿A cuánto de ella va el vértice para que el área sea **20**?',
          parada, { h: 2, y: 3, d: 0, n: 0 }, 186, [
            ['La base puede estar de pie. Aquí es el lado izquierdo y mide 8.', { n: 1 }],
            ['La altura es la distancia derecha de la base al vértice: ahora va acostada.', { d: 1 }],
            ['Subir o bajar el vértice no cambia esa distancia, ni el área.', { y: 6 }],
            ['Base por altura debe dar el doble del área, o sea 40.', { n: 2 }, '$2 \\cdot 20 = 40$'],
            ['40 entre 8 es 5: el vértice va a 5 cuadros de la base.', { h: 5, n: 3 }, '$40 \\div 8 = 5$'],
            ['La altura se cuenta desde la base, no desde el borde del dibujo.', { n: 4 }],
          ], 'Con la base parada, la altura se mide acostada: desde la base hasta el vértice.'),
        xpHaz('dibujo', 'La base parada mide **4**. Aleja el vértice hasta que el triángulo tenga área **18**.',
          { dib: (v, K) => K.p([[40, 40], [40, 120], [40 + v.h * 20, 80]], 'fa') + K.l(40, 40, 40, 120, 'lg gr') + K.t(30, 85, '4', 'b tg', 'end') + K.l(40, 80, 40 + v.h * 20, 80, 'lf d') + K.t(170, 20, `altura: ${ent(v.h)}`, 'ta'),
            v: { h: 2 }, metas: { h: 9 }, alto: 140, manijas: [{ k: 'h', min: 1, max: 12, paso: 1, en: v => [40 + v.h * 20, 80], de: x => (x - 40) / 20 }], pista: 'Duplica el área y repártela entre la base.' },
          '4 · 9 ÷ 2 = 18.')],
      ],
      'Más difícil: pasar unidades de área': [['Paso a paso: cercar y pagar',
        mira('Un corral de **12 m por 9 m** lleva **2 vueltas** de alambre, sin tapar una puerta de **2 m**. El metro vale **3 mil**.',
          corral, { v: 0, p: 0, n: 0 }, 180, [
            ['El alambre va por el borde, así que se trabaja con el perímetro.', {}],
            ['Los cuatro lados suman 12 + 9 + 12 + 9: son 42 metros.', { v: 1, p: 1, n: 1 }, '$12 + 9 + 12 + 9 = 42$'],
            ['En corto: 2 · (12 + 9). El paréntesis va primero, 21, y luego se duplica.', {}, '$2 \\cdot (12 + 9) = 2 \\cdot 21 = 42$'],
            ['La puerta no lleva alambre: cada vuelta usa 40 metros.', { n: 2 }, '$42 - 2 = 40$'],
            ['Son dos vueltas: 80 metros de alambre.', { n: 3 }, '$2 \\cdot 40 = 80$'],
            ['A 3 mil el metro, cuesta 240 mil pesos.', { n: 4 }, '$80 \\cdot 3 = 240$'],
          ], 'Perímetro, ajustes de la situación, número de vueltas y, de último, el precio.'),
        casillas('Un patio de **7 m por 5 m** se rodea con **4 vueltas** de cinta. Completa.',
          [[T('una vuelta en metros'), '24'], [T('cuatro vueltas'), '96']], ['24', '96', '35', '140', '12', '48'],
          'Rodear es sumar los cuatro lados. Después repite esa vuelta las veces pedidas.', '2 · (7 + 5) = 24 y 4 · 24 = 96 m.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con perímetros y áreas.',
          errores, cuatro([['área = sumar lados', 'área = base · altura'], ['triángulo: b · h', 'triángulo: b · h ÷ 2'], ['usar el lado torcido', 'usar la altura derecha'], ['lado 5 veces: área 5', 'lado 5 veces: área 25']]), 226, [
            ['Error 1: sumar los lados para el área. El área cuenta cuadros.', { f1: 1 }],
            ['Error 2: olvidar que el triángulo es solo la mitad de su caja.', { f2: 1 }],
            ['Error 3: usar un lado inclinado como altura. La altura va derecha.', { f3: 1 }],
            ['Error 4: creer que el área crece igual que los lados.', { f4: 1 }],
            ['Un cuadrado de lado 2 cubre 4; con lado 10 cubre 100: 25 veces más.', { r: '100 ÷ 4 = 25' }, '$100 \\div 4 = 25$'],
            ['Antes de calcular, pregunta: ¿se rodea o se cubre?', { r: '¿rodear o cubrir?' }],
          ], 'Distingue borde de superficie, usa la altura derecha y recuerda que al agrandar lados el área crece al cuadrado.'),
        casillas('Un cuadrado de lado **5** se agranda a lado **20**. Completa.',
          [[T('área de antes'), '25'], [T('área nueva'), '400'], [T('veces que creció'), '16']], ['25', '400', '16', '4', '100', '20'],
          'Halla las dos áreas, cada lado por sí mismo, y divide la nueva entre la de antes.', '25, 400 y 400 ÷ 25 = 16.')],
      ],
    },
    practica: {
      'Paso a paso: igualar dos áreas': ['misma-area'],
      'Paso a paso: un marco que se acuesta': ['inclina-marco'],
      'Paso a paso: del trapecio al rectángulo': ['trapecio-gemelo'],
      'Paso a paso: la diagonal que falta': ['rombo-diagonales'],
      'Paso a paso: la base parada': ['vertice-lejos'],
      'Paso a paso: cercar y pagar': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Rodear suma lados y cubrir cuenta cuadros; triángulo y rombo son medias cajas y el trapecio usa el promedio.',
  });

  // ======================================================================================= 2 · figuras compuestas y círculos
  const letras = (v, K) => {
    let h = K.r(30, 34, 108, 108, 'fa', 2) + K.t(84, 162, 'lado: l', 's ta') + K.f(v.s, K.t(84, 94, 'l = 6', 'B'));
    h += K.f(v.b, K.pl([[30, 34], [138, 34], [138, 142], [30, 142], [30, 34]], 'lg gr'));
    return h + columna(K, 250, 44, ['borde: 4 · l', '4 · 6 = 24', '4l es 4 · l', 'l² = 6 · 6 = 36', '≈ «es casi»'], v.n, 30);
  };
  const enPi = (v, K) => {
    const fila = (y, n, resta, tono) => { let h = ''; for (let i = 0; i < n; i++) h += caja(K, 20 + i * 38, y, 34, 30, 'π', i >= n - resta ? 'fn d' : tono, 'b'); return h; };
    let h = K.t(170, 20, v.t, 'ta') + K.f(v.a, fila(34, 6, 0, 'fa') + K.t(300, 55, '6π', 'b ta'));
    h += K.f(v.s, fila(76, 5, 0, 'fa') + K.t(300, 97, '5π', 'b ta') + fila(112, 2, 0, 'fg') + K.t(300, 133, '+ 2π', 'b tg'));
    return h + K.t(170, 170, v.r, 'b') + K.t(170, 196, v.u, 's tm');
  };
  const partes = (v, K) => {
    const c = [90, 96];
    let h = K.c(c[0], c[1], 66, 'fc') + K.f(v.d, K.c(c[0], c[1], 66, 'fa'));
    h += K.f(v.a, K.arc(c[0], c[1], 66, 0, 90, 'lg gr') + K.t(150, 32, 'arco', 's tg'));
    h += K.f(v.s, K.sec(c[0], c[1], 66, 0, 90, 'fg') + K.t(114, 80, 'sector', 's'));
    h += K.f(v.h, K.c(c[0], c[1], 32, 'fop') + K.c(c[0], c[1], 32, 'fn'));
    return h + K.c(c[0], c[1], 3, 'fk') + columna(K, 256, 50, ['disco: relleno', 'arco: borde', 'sector: tajada', 'vuelta: 360°', 'anillo: argolla'], v.n, 30);
  };
  const plaza = (v, K) => {
    const R = v.r * 7;
    return K.c(96, 100, R, 'fa') + K.l(96, 100, 96 + R, 100, 'lg gr') + K.c(96, 100, 3, 'fk') + K.t(96, 192, v.et, 'tg') +
      columna(K, 258, 52, ['área: 121π', 'r² = 121', '10 · 10 = 100', '11 · 11 = 121'], v.n, 32);
  };
  const arcos = (v, K) => K.c(96, 100, 72, 'fc') + K.sec(96, 100, 72, 0, v.a, 'fa') + K.arc(96, 100, 72, 0, v.a, 'lg gr') + K.l(96, 100, 168, 100, 'lm') + K.t(130, 118, 'r = 9', 's tm') + K.c(96, 100, 3, 'fk') +
    columna(K, 262, 46, ['borde: 18π', 'arco: 3π', '3 ÷ 18: un sexto', '360 ÷ 6 = 60', 'ángulo: 60°'], v.n, 30);
  const argolla = (v, K) => {
    const R = 7 * 11, r = v.r * 11;
    return K.c(96, 100, R, 'fa') + K.c(96, 100, r, 'fop') + K.c(96, 100, r, 'fn') + K.l(96, 100, 96, 100 - R, 'lg') + K.t(101, 36, '7', 's tg', 'start') + K.f(v.r, K.l(96, 100, 96 + r, 100, 'lf') + K.t(96 + r / 2, 116, v.et, 's tf')) +
      columna(K, 262, 46, ['disco: 49π', 'anillo: 24π', 'hueco: 25π', 'r² = 25', 'r = 5'], v.n, 30) + K.f(v.mal, K.t(262, 190, 'restar radios: no', 's tf'));
  };
  // Jardín de 12 × 6 con medio círculo en el extremo derecho.
  const jardin = (v, K) => {
    let h = K.sec(232, 88, 48, -90, 90, 'fg') + K.r(40, 40, 192, 96, 'fa', 0) + K.t(136, 32, '12', 's tm') + K.t(30, 93, '6', 's tm', 'end') + K.t(136, 154, '12', 's tm');
    h += K.f(v.s, K.pl([[232, 40], [40, 40], [40, 136], [232, 136]], 'lg gr'));
    h += K.f(v.n, K.l(232, 40, 232, 136, 'lf d') + K.t(224, 93, 'adentro', 's tf', 'end'));
    h += K.f(v.c, K.arc(232, 88, 48, -90, 90, 'lo gr') + K.t(305, 93, '3π', 'b to'));
    return h + K.t(170, 188, v.t, 'ta');
  };
  const tabla = (v, K) => {
    const u = 15, x = 20, y = 30, L = v.l * u, cx = x + 11 * u / 2, cy = y + 9 * u / 2;
    let h = K.r(x, y, 11 * u, 9 * u, 'fa', 2) + rayas(K, x, y, 11, 9, u) + K.t(cx, y - 8, '11', 's tm') + K.t(x + 11 * u + 8, cy + 5, '9', 's tm', 'start');
    h += K.f(v.q, K.r(cx - L / 2, cy - L / 2, L, L, 'ff', 2) + K.t(cx, cy + 5, v.et, 'b'));
    return h + columna(K, 270, 52, ['11 · 9 = 99', 'quedan 50', '99 − 50 = 49', 'lado: 7'], v.n, 32);
  };
  const patio = (v, K) => {
    let h = K.f(v.b, K.sec(160, 96, 56, -90, 90, 'fg')) + K.r(20, 40, 140, 112, 'fn', 0) + K.f(v.a, K.r(20, 40, 140, 112, 'fa', 0) + K.t(90, 101, '80', 'b'));
    h += K.t(90, 32, '10 m', 's tm') + K.t(90, 172, 'rectángulo', 's tm') + K.l(160, 40, 160, 152, 'lm d') + K.t(150, 76, '8', 's tm', 'end');
    h += K.f(v.c, K.l(160, 96, 216, 96, 'lf') + K.t(180, 89, '4', 's tf') + K.t(180, 124, '8π', 'b'));
    return h + columna(K, 280, 46, ['10 · 8 = 80', 'radio: 4', 'círculo: 16π', 'mitad: 8π', '80 + 8π'], v.n, 30);
  };

  xpDetalla('icf-ma-medida-2', {
    antes: [
      ['Desde cero: letras que guardan números',
        mira('Empecemos desde cero. En una **fórmula**, una **letra** guarda el puesto de un número.',
          letras, { s: 0, b: 0, n: 0 }, 180, [
            ['Llamemos l al lado de un cuadrado. La letra espera un número.', {}],
            ['Si el lado mide 6, escribimos l = 6 y usamos ese 6.', { s: 1 }],
            ['El borde son cuatro lados: 4 · l, que aquí es 24.', { b: 1, n: 2 }, '$4 \\cdot 6 = 24$'],
            ['Sin punto es lo mismo: 4l quiere decir 4 por l.', { n: 3 }],
            ['El 2 pequeño de l² se lee «al cuadrado»: l por l, o sea 36.', { n: 4 }, '$6^2 = 36$'],
            ['El signo ≈ se lee «es casi»: une un número con un valor cercano, como π ≈ 3.14.', { n: 5 }],
          ], 'Una fórmula es una receta: cambia cada letra por su número y haz la cuenta.'),
        casillas('Ahora la letra es **a = 7**. Completa.',
          [['$4a$', '28'], ['$a^2$', '49'], ['$2a$', '14']], ['28', '49', '14', '11', '47', '9'],
          'Cambia la letra por 7. Un número pegado a la letra multiplica; el 2 de arriba repite la letra.', '4 · 7 = 28, 7 · 7 = 49 y 2 · 7 = 14.')],
    ],
    previo: {
      'El círculo': [['Antes: contar en pi',
        mira('El número **π** es casi **3.14**. Muchas respuestas se dejan escritas con él, contando **cuántos π** hay.',
          enPi, { a: 0, s: 0, t: 'π es un número', r: '', u: '' }, 208, [
            ['π se lee «pi». No es una letra cualquiera: siempre vale casi 3.14.', {}],
            ['6π se lee «seis pi» y quiere decir 6 veces π.', { a: 1, r: '6π = 6 · π' }, '$6\\pi = 6 \\cdot \\pi$'],
            ['Para sumar se cuentan las π: cinco más dos son siete.', { s: 1, r: '5π + 2π = 7π' }, '$5\\pi + 2\\pi = 7\\pi$'],
            ['Para restar es igual: 20π menos 8π son 12π.', { r: '20π − 8π = 12π' }, '$20\\pi - 8\\pi = 12\\pi$'],
            ['Si piden un número, se cambia π por 3.14.', { r: '6π ≈ 18.84' }, '$6 \\cdot 3.14 = 18.84$'],
            ['Un número sin π no se junta con uno que tiene π: 10 + 3π se deja así.', { r: '10 + 3π queda así', u: 'son de distinta clase' }],
          ], 'Con π se cuenta como con cualquier objeto: se juntan solo las partes que lo llevan.'),
        casillas('Completa.',
          [['$9\\pi - 4\\pi$', '5π'], ['$3\\pi + 8\\pi$', '11π'], [T('10π, con π ≈ 3.14'), '31.4']], ['5π', '11π', '31.4', '13π', '5', '314'],
          'Suma o resta los números que acompañan a π. En la última, multiplica por 3.14.', '9 − 4 = 5, 3 + 8 = 11 y 10 · 3.14 = 31.4.')],
      ],
      'Partes y anillos': [['Antes: arco, sector y anillo',
        mira('Un círculo se puede partir. Cada parte tiene **nombre**: arco, sector y anillo.',
          partes, { d: 0, a: 0, s: 0, h: 0, n: 0 }, 190, [
            ['El disco es el círculo con todo lo de adentro: su superficie.', { d: 1, n: 1 }],
            ['Un arco es un pedazo del borde, una curva.', { a: 1, n: 2 }],
            ['Un sector es la tajada que va desde el centro hasta ese arco.', { s: 1, n: 3 }],
            ['El ángulo del centro dice cuánto se abre. La vuelta completa mide 360°.', { n: 4 }],
            ['Un anillo es un disco al que le quitaron otro más pequeño, del mismo centro.', { a: 0, s: 0, h: 1, n: 5 }],
          ], 'Arco es borde, sector es tajada y anillo es lo que queda entre dos círculos.'),
        casillas('Pon el nombre de cada cosa.',
          [[T('la corteza curva de una porción de pizza'), 'arco'], [T('la porción completa'), 'sector'], [T('una pista alrededor de un redondel de pasto'), 'anillo']], ['arco', 'sector', 'anillo', 'radio', 'diámetro'],
          'Piensa si es solo borde, una tajada desde el centro o una franja entre dos círculos.', 'La curva es un arco, la porción un sector y la pista un anillo.')],
      ],
    },
    luego: {
      'El círculo': [['Paso a paso: del área al radio',
        mira('Una plaza redonda ocupa **121π m²**. ¿Cuánto mide su **radio**?',
          plaza, { r: 4, n: 0, et: 'radio: ?' }, 204, [
            ['El área del círculo es π por el radio al cuadrado.', {}, '$\\text{área} = \\pi r^2$'],
            ['Aquí vale 121π. Las dos partes tienen π, así que r² debe ser 121.', { n: 2 }, '$r^2 = 121$'],
            ['Buscamos un número que por sí mismo dé 121. Con 10 falta.', { r: 10, n: 3, et: 'radio 10: 100π' }, '$10^2 = 100$'],
            ['Con 11 da justo 121: el radio es de 11 metros.', { r: 11, n: 4, et: 'radio 11: 121π' }, '$11^2 = 121$'],
            ['No partas 121 en dos: se busca la raíz, no la mitad.', {}, '$\\sqrt{121} = 11$'],
          ], 'Del área al radio: quita π y halla la raíz cuadrada de lo que queda.'),
        xpHaz('dibujo', 'Un tapete redondo ocupa **144π**. Mueve el **radio** hasta que sea el suyo.',
          { dib: (v, K) => K.c(170, 82, v.r * 5, 'fa') + K.l(170, 82, 170 + v.r * 5, 82, 'lg gr') + K.c(170, 82, 3, 'fk') + K.t(50, 30, `radio: ${ent(v.r)}`, 'ta'),
            v: { r: 3 }, metas: { r: 12 }, alto: 220, manijas: [{ k: 'r', min: 1, max: 15, paso: 1, et: 'radio' }], pista: 'El radio por sí mismo debe dar el número que acompaña a π.' },
          '12 · 12 = 144: el radio es 12.')],
      ],
      'Partes y anillos': [['Paso a paso: del arco al ángulo',
        mira('En un círculo de **radio 9** se quiere un arco que mida **3π**. ¿Cuántos **grados** hay que abrir?',
          arcos, { a: 0, n: 0 }, 190, [
            ['El borde completo mide 2 por π por el radio: 18π.', { n: 1 }, '$2\\pi \\cdot 9 = 18\\pi$'],
            ['El arco pedido es 3π, un pedazo de ese borde.', { n: 2 }],
            ['3 de 18 partes es lo mismo que 1 de 6: la sexta parte.', { n: 3 }, '$\\tfrac{3}{18} = \\tfrac{1}{6}$'],
            ['El ángulo es esa misma parte de la vuelta, que mide 360°.', {}],
            ['360 entre 6 son 60: se abre 60 grados.', { a: 60, n: 4 }, '$360 \\div 6 = 60$'],
            ['Con ese ángulo, el arco mide justo 3π.', { n: 5 }],
          ], 'Arco entre borde dice qué parte es; esa misma parte de 360° es el ángulo.'),
        xpHaz('dibujo', 'En un círculo de **radio 10**, abre el ángulo hasta que el arco mida **5π**.',
          { dib: (v, K) => K.c(170, 92, 72, 'fc') + K.sec(170, 92, 72, 0, v.a, 'fa') + K.arc(170, 92, 72, 0, v.a, 'lg gr') + K.c(170, 92, 3, 'fk') + K.t(50, 30, `${ent(v.a)}°`, 'B ta') + K.t(208, 110, 'r = 10', 's tm'),
            v: { a: 20 }, metas: { a: 90 }, alto: 230, manijas: [{ k: 'a', min: 10, max: 180, paso: 10, et: 'grados' }], pista: 'Halla el borde completo y mira qué parte de él es el arco.' },
          'El borde es 20π y 5π es la cuarta parte: 360 ÷ 4 = 90°.')],
      ['Paso a paso: el hueco de un anillo',
        mira('Un anillo tiene radio de afuera **7** y debe ocupar **24π**. ¿Qué **radio** tiene el hueco?',
          argolla, { r: 0, n: 0, mal: 0, et: '?' }, 200, [
            ['El disco completo, con radio 7, ocupa π por 7 al cuadrado.', { n: 1 }, '$\\pi \\cdot 7^2 = 49\\pi$'],
            ['De ese disco solo debe quedar un anillo de 24π.', { n: 2, r: 3 }],
            ['El hueco es lo que falta: 49π menos 24π son 25π.', { n: 3, r: 5 }, '$49\\pi - 24\\pi = 25\\pi$'],
            ['El hueco es un círculo: su radio al cuadrado vale 25.', { n: 4 }, '$r^2 = 25$'],
            ['Como 5 por 5 son 25, el radio del hueco es 5.', { n: 5, et: '5' }, '$\\sqrt{25} = 5$'],
            ['No restes radios: π por (7 − 5) al cuadrado da solo 4π, y el anillo mide 24π.', { mal: 1 }, '$49\\pi - 25\\pi = 24\\pi$'],
          ], 'Área del hueco = disco completo menos anillo; después se saca la raíz.'),
        xpHaz('dibujo', 'Un disco de **radio 10** debe quedar como anillo de **64π**. Ajusta el radio del **hueco**.',
          { dib: (v, K) => K.c(170, 82, 75, 'fa') + K.c(170, 82, v.r * 7.5, 'fop') + K.c(170, 82, v.r * 7.5, 'fn') + K.l(170, 82, 170 + v.r * 7.5, 82, 'lf') + K.c(170, 82, 3, 'fk') + K.t(44, 30, `hueco: ${ent(v.r)}`, 'tf'),
            v: { r: 1 }, metas: { r: 6 }, alto: 220, manijas: [{ k: 'r', min: 1, max: 9, paso: 1, et: 'radio del hueco' }], pista: 'Resta el anillo al disco completo: eso ocupa el hueco.' },
          '100π − 64π = 36π: el radio es 6.')],
      ],
      'Sumar piezas o quitar sobras': [['Paso a paso: el borde de una figura mixta',
        mira('Un jardín es un rectángulo de **12 por 6** con **medio círculo** en un extremo. ¿Cuánto mide su **borde**?',
          jardin, { s: 0, n: 0, c: 0, t: 'jardín' }, 200, [
            ['Borde es solo lo que se camina por fuera. Recorrámoslo.', {}],
            ['Dos lados largos y uno corto: 12 + 12 + 6 son 30.', { s: 1, t: 'rectos: 30' }, '$12 + 12 + 6 = 30$'],
            ['El otro lado corto quedó adentro: nadie camina por ahí.', { n: 1 }],
            ['La curva es medio círculo de diámetro 6. El círculo entero mide 6π.', { c: 1, t: 'círculo entero: 6π' }, '$\\pi \\cdot 6 = 6\\pi$'],
            ['La mitad es 3π: ese es el largo de la curva.', { t: 'curva: 3π' }, '$6\\pi \\div 2 = 3\\pi$'],
            ['El borde mide 30 + 3π. Son clases distintas: se deja así.', { t: 'borde: 30 + 3π' }, '$30 + 3\\pi$'],
          ], 'Recorre el borde: suma los lados rectos de afuera y la parte curva, sin la línea interna.'),
        casillas('Un tapete: rectángulo de **8** de largo y **3** de ancho, con medio círculo pegado al lado de **8**. Completa.',
          [[T('lados rectos de afuera'), '14'], [T('la curva'), '4π'], [T('borde'), '14 + 4π']], ['14', '4π', '14 + 4π', '22', '8π', '22 + 8π'],
          'El lado donde se apoya el medio círculo queda adentro. La curva es media vuelta.', '3 + 8 + 3 = 14 y 8π ÷ 2 = 4π.')],
      ['Paso a paso: el hueco cuadrado',
        mira('A una tabla de **11 por 9** se le abre un hueco **cuadrado** y deben quedar **50** cuadritos. ¿Qué **lado** tiene?',
          tabla, { q: 0, l: 3, n: 0, et: '?' }, 192, [
            ['La tabla completa tiene 11 por 9 cuadritos: 99.', { n: 1 }, '$11 \\cdot 9 = 99$'],
            ['Después del corte solo deben quedar 50.', { q: 1, n: 2 }],
            ['Lo que se quita es la diferencia: 99 menos 50, o sea 49.', { l: 5, n: 3 }, '$99 - 50 = 49$'],
            ['El hueco es un cuadrado: su área es lado por lado.', {}],
            ['Siete por siete es 49: el lado del hueco mide 7.', { l: 7, n: 4, et: '49' }, '$7 \\cdot 7 = 49$'],
            ['Comprueba: 99 menos 49 son 50.', {}, '$99 - 49 = 50$'],
          ], 'Hueco = total menos lo que queda; su lado es la raíz de esa área.'),
        xpHaz('dibujo', 'A una lámina de **12 por 10** se le abre un hueco cuadrado. Ajústalo hasta que queden **84** cuadritos.',
          { dib: (v, K) => K.r(98, 16, 144, 120, 'fa', 2) + rayas(K, 98, 16, 12, 10, 12) + K.r(170 - v.s * 6, 76 - v.s * 6, v.s * 12, v.s * 12, 'ff', 2) + K.t(52, 40, `lado: ${ent(v.s)}`, 'tf') + K.t(170, 154, '12', 's tm') + K.t(254, 80, '10', 's tm'),
            v: { s: 2 }, metas: { s: 6 }, alto: 214, manijas: [{ k: 's', min: 1, max: 9, paso: 1, et: 'lado del hueco' }], pista: 'Resta lo que debe quedar del total y busca un número que por sí mismo dé eso.' },
          '120 − 84 = 36: el lado es 6.')],
      ],
      'Más difícil: radio frente a diámetro': [['Paso a paso: rectángulo y medio círculo',
        mira('Un patio es un rectángulo de **10 por 8 m** con **medio círculo** sobre un lado de 8. ¿Cuál es su **área**?',
          patio, { a: 0, b: 0, c: 0, n: 0 }, 190, [
            ['La figura se parte en dos piezas conocidas.', { b: 1 }],
            ['El rectángulo cubre 10 por 8: 80 metros cuadrados.', { a: 1, n: 1 }, '$10 \\cdot 8 = 80$'],
            ['El lado de 8 es el diámetro del medio círculo: su radio es 4.', { c: 1, n: 2 }, '$8 \\div 2 = 4$'],
            ['El círculo entero ocuparía π por 4 al cuadrado: 16π.', { n: 3 }, '$\\pi \\cdot 4^2 = 16\\pi$'],
            ['Como es medio, se parte en dos: 8π.', { n: 4 }, '$16\\pi \\div 2 = 8\\pi$'],
            ['El área total es 80 + 8π metros cuadrados.', { n: 5 }, '$80 + 8\\pi$'],
          ], 'Parte la figura, halla el radio como la mitad del diámetro y suma las dos áreas.'),
        casillas('Un rectángulo de **15 por 12** lleva medio círculo sobre el lado de **12**. Completa.',
          [[T('radio'), '6'], [T('área del medio círculo'), '18π'], [T('área total'), '180 + 18π']], ['6', '18π', '180 + 18π', '12', '36π', '180 + 36π'],
          'El lado que toca la curva es el diámetro. Calcula el círculo entero y toma la mitad.', 'Radio 6, 36π ÷ 2 = 18π y el total 180 + 18π.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con círculos y figuras compuestas.',
          errores, cuatro([['área = 2πr', 'área = πr²'], ['radio = diámetro', 'radio = diámetro ÷ 2'], ['π · (8 − 6)²', '64π − 36π'], ['medio círculo = πr²', 'la mitad de πr²']]), 226, [
            ['Error 1: usar la fórmula del borde para el área.', { f1: 1 }],
            ['Error 2: meter el diámetro donde va el radio.', { f2: 1 }],
            ['Error 3: restar los radios en un anillo. Se restan las áreas.', { f3: 1 }],
            ['Error 4: olvidar que medio círculo es solo la mitad.', { f4: 1 }],
            ['Con radios 8 y 6, restar radios da 4π; restar áreas da 28π.', { r: '64π − 36π = 28π' }, '$64\\pi - 36\\pi = 28\\pi$'],
            ['Antes de calcular, mira si dieron radio o diámetro y si piden borde o área.', { r: '¿radio?, ¿borde o área?' }],
          ], 'Borde y área tienen fórmulas distintas, y ambas usan el radio con cuidado.'),
        casillas('Un disco tiene **diámetro 18**. Completa.',
          [[T('radio'), '9'], [T('área'), '81π'], [T('borde'), '18π']], ['9', '81π', '18π', '324π', '36π', '27'],
          'Parte el diámetro en dos. El área usa el radio al cuadrado; el borde, dos radios por π.', 'Radio 9, área 81π y borde 18π.')],
      ],
    },
    practica: {
      'Paso a paso: del área al radio': ['radio-area'],
      'Paso a paso: del arco al ángulo': ['arco-justo'],
      'Paso a paso: el borde de una figura mixta': ['borde-mixto'],
      'Paso a paso: el hueco cuadrado': ['marco-hueco'],
      'Paso a paso: el hueco de un anillo': ['anillo-justo'],
      'Paso a paso: rectángulo y medio círculo': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Contar en π, usar el radio, restar áreas y recorrer solo el borde de afuera.',
  });

  // ================================================================================================= 3 · volumen y capacidad
  const dimensiones = (v, K) => {
    let h = K.caja([110, 172], 18, 4, 3, v.c, 'fa');
    h += K.f(v.l, K.t(166, 170, 'largo', 's tg', 'start') + K.t(58, 170, 'ancho', 's tg', 'end'));
    h += K.f(clip(v.c - 1), K.t(184, 118, 'alto', 's tg', 'start'));
    h += K.f(v.t, `<ellipse class="xf fg" cx="276" cy="162" rx="30" ry="9"/>` + K.r(246, 112, 60, 50, 'fg', 0) + `<ellipse class="xf fg" cx="276" cy="112" rx="30" ry="9"/>` + K.t(276, 192, 'cilindro', 's tm'));
    return h + K.t(170, 22, v.s, 'ta') + K.t(170, 46, v.r, '');
  };
  const pilas = (v, K) => {
    const c = ent(v.c);
    return K.caja([140, 182], 14, 6, 4, c, 'fa') + K.t(260, 40, `capas: ${c}`, 'ta') + K.f(v.r, K.t(260, 80, '6 · 4 = 24', '')) + K.f(v.d, K.t(260, 120, '168 ÷ 24 = 7', 'tg')) + K.t(260, 160, `cubitos: ${24 * c}`, 'b');
  };
  const cil = (K, x, y, rx, H, tono) => `<ellipse class="xf ${tono}" cx="${x}" cy="${K.n(y)}" rx="${rx}" ry="12"/>` + K.r(x - rx, y - H, 2 * rx, H, tono, 0) + `<ellipse class="xf ${tono}" cx="${x}" cy="${K.n(y - H)}" rx="${rx}" ry="12"/>`;
  const tarro = (v, K) => cil(K, 90, 160, 50, v.h * 17, 'fa') + K.l(90, 160 - v.h * 17, 140, 160 - v.h * 17, 'lf') + K.t(90, 192, 'radio: 5', 's tf') + K.t(28, 165 - v.h * 8.5, v.et, 'b ta', 'end') +
    columna(K, 254, 48, ['volumen: 150π', 'base: 25π', '150 ÷ 25 = 6', 'altura: 6'], v.n, 32);
  const barquillos = (v, K) => {
    let h = K.p([[24, 40], [94, 40], [59, 160]], 'fg') + K.t(59, 184, 'cono', 's tm');
    h += K.r(124, 40, 70, 120, 'fn', 3) + K.r(124, 160 - v.n * 40, 70, v.n * 40, 'fa', 2) + K.t(159, 184, 'cilindro', 's tm') + K.t(159, 28, '15 cm', 's tm');
    for (let i = 1; i < 3; i++) h += K.l(124, 160 - i * 40, 194, 160 - i * 40, 'lm d');
    return h + columna(K, 268, 56, ['15 ÷ 3 = 5', 'un cono: 5 cm', 'dos: 10 cm'], v.k, 34) + K.f(v.m, K.t(268, 172, 'no es la mitad', 's tf'));
  };
  const piramide = (v, K) => {
    const o = [90, 176], u = 20, I = (x, y, z) => K.iso(o, u, x, y, z), alto = v.h * 16;
    const arriba = q => [q[0], q[1] - alto], c = I(2, 2, 0), P = [c[0], c[1] - alto];
    let h = K.p([I(0, 0, 0), I(4, 0, 0), I(4, 4, 0), I(0, 4, 0)], 'fc') + K.p([I(0, 0, 0), I(4, 0, 0), P], 'fa') + K.p([I(0, 0, 0), I(0, 4, 0), P], 'fg');
    h += K.f(v.p, K.p([I(0, 0, 0), I(4, 0, 0), I(4, 4, 0), I(0, 4, 0)].map(arriba), 'fn d') + [I(0, 0, 0), I(4, 0, 0), I(0, 4, 0)].map(q => K.l(q[0], q[1], q[0], q[1] - alto, 'lm d')).join(''));
    h += K.t(142, 184, '4', 's tm', 'start') + K.t(38, 184, '4', 's tm', 'end') + K.t(174, 150 - alto / 2, v.et, 's tf', 'start');
    return h + columna(K, 270, 48, ['volumen: 32', 'caja: 3 · 32 = 96', '96 ÷ 16 = 6', 'altura: 6'], v.n, 32);
  };
  const carton = (v, K) => {
    const I = (x, y, z) => K.iso([72, 150], 15, x, y, z);
    let h = K.p([I(0, 0, 0), I(6, 0, 0), I(6, 0, 4), I(0, 0, 4)], 'fc') + K.p([I(0, 0, 0), I(0, 3, 0), I(0, 3, 4), I(0, 0, 4)], 'fc') + K.p([I(0, 0, 4), I(6, 0, 4), I(6, 3, 4), I(0, 3, 4)], 'fc');
    h += K.f(v.a, K.p([I(0, 0, 4), I(6, 0, 4), I(6, 3, 4), I(0, 3, 4)], 'fa')) + K.f(v.b, K.p([I(0, 0, 0), I(6, 0, 0), I(6, 0, 4), I(0, 0, 4)], 'fg')) + K.f(v.c, K.p([I(0, 0, 0), I(0, 3, 0), I(0, 3, 4), I(0, 0, 4)], 'ff'));
    h += K.t(122, 152, '6', 's tm', 'start') + K.t(42, 164, '3', 's tm', 'end') + K.t(162, 90, '4', 's tm', 'start');
    return h + columna(K, 262, 44, ['tapa: 6 · 3 = 18', 'frente: 6 · 4 = 24', 'costado: 3 · 4 = 12', 'suma: 54', 'piel: 2 · 54 = 108'], v.n, 30);
  };
  const acuario = (v, K) => {
    let h = K.r(20, 40, 130, 120, 'fc', 3) + K.r(20, 160 - v.k * 24, 130, v.k * 24, 'fa', 2);
    for (let i = 1; i < 5; i++) h += K.l(20, 160 - i * 24, 150, 160 - i * 24, 'lm d');
    h += K.t(85, 180, '80 cm', 's tm') + K.t(158, 105, '60 cm', 's tm', 'start') + K.t(85, 26, 'fondo: 50 cm', 's tm');
    return h + columna(K, 270, 48, ['240 000 cm³', '240 000 ÷ 5', 'un quinto: 48 000', 'dos: 96 000', '96 litros'], v.n, 30);
  };

  // Cuatro sólidos con su nombre, que aparecen de a uno; p marca los que terminan en punta.
  const solidos = (v, K) => {
    const el = (x, y, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
    let h = K.f(v.a, el(46, 120, 30, 9, 'fa') + K.p([[16, 120], [76, 120], [46, 50]], 'fa') + K.t(46, 152, 'cono', 's'));
    h += K.f(v.b, K.p([[96, 118], [140, 132], [128, 46]], 'fg') + K.p([[140, 132], [160, 108], [128, 46]], 'fa') + K.t(128, 152, 'pirámide', 's'));
    h += K.f(v.c, K.r(186, 62, 44, 66, 'fc', 2) + K.p([[186, 62], [204, 46], [248, 46], [230, 62]], 'fa') + K.p([[230, 62], [248, 46], [248, 112], [230, 128]], 'fg') + K.t(216, 152, 'prisma', 's'));
    h += K.f(v.d, K.c(298, 92, 30, 'fa') + el(298, 92, 30, 9, 'fn d') + K.t(298, 152, 'esfera', 's'));
    return h + K.f(v.p, K.c(46, 50, 5, 'fk') + K.c(128, 46, 5, 'fk') + K.t(170, 176, 'con punta: cono y pirámide', 's tf'));
  };

  xpDetalla('icf-ma-medida-3', {
    previo: {
      'La tercera parte': [['Antes: sólidos con punta',
        mira('Antes de llenar sólidos, sus nombres: **cono**, **pirámide**, **prisma** y **esfera**.',
          solidos, { a: 0, b: 0, c: 0, d: 0, p: 0 }, 188, [
            ['Un cono tiene base redonda y termina en punta.', { a: 1 }],
            ['Una pirámide tiene base plana y caras que se juntan arriba en punta.', { b: 1 }],
            ['Un prisma tiene dos bases iguales y paredes derechas, como una columna cuadrada.', { c: 1 }],
            ['Una esfera es redonda por todos lados y no tiene caras planas.', { d: 1 }],
            ['Terminan en punta el cono y la pirámide. El prisma y la esfera no.', { p: 1 }],
          ], 'Con punta: cono, de base redonda, y pirámide. Sin punta: prisma, de paredes derechas, y esfera.'),
        xpHaz('fichas', 'Pon el nombre de la forma de cada objeto.', { slots: [{ x: 60, y: 44, w: 100, et: 'un ladrillo' }, { x: 170, y: 44, w: 100, et: 'un balón' }, { x: 280, y: 44, w: 100, et: 'gorro de fiesta' }],
          fichas: ['cono', 'pirámide', 'esfera', 'prisma'], meta: ['prisma', 'esfera', 'cono'], alto: 96, pista: 'Fíjate en cuál termina en punta y cuál es redondo por todos lados.' },
          'Ladrillo: prisma. Balón: esfera. Gorro de fiesta: cono.')],
      ],
    },
    antes: [
      ['Desde cero: largo, ancho y alto',
        mira('Empecemos desde cero. Una hoja es **plana**, pero una caja ocupa **espacio**: tiene tres medidas.',
          dimensiones, { c: 0, l: 0, t: 0, s: 'una figura plana', r: '' }, 200, [
            ['Una superficie plana tiene dos medidas: largo y ancho. Cada lado plano de una caja se llama cara.', { l: 1 }],
            ['Una caja tiene además alto: son tres medidas en direcciones distintas.', { c: 3, s: 'una caja: tres medidas' }],
            ['Se mide en centímetros, cm, o en metros, m. Un metro son 100 cm.', { r: '1 m = 100 cm' }],
            ['El área cuenta cuadritos, en cm². Un 3 arriba, en cm³, habla de cubitos.', { r: 'cm² cuadritos, cm³ cubitos' }],
            ['El 3 pequeño en 5³ se lee «al cubo»: 5 · 5 · 5, que es 125.', { r: '5³ = 5 · 5 · 5 = 125' }, '$5^3 = 125$'],
            ['Y un tarro de tapas redondas y paredes derechas se llama cilindro.', { t: 1, r: '' }],
          ], 'Largo, ancho y alto dan el espacio; «al cubo» multiplica un número tres veces.'),
        casillas('Calcula cada cubo.',
          [['$2^3$', '8'], ['$10^3$', '1 000'], ['$1^3$', '1']], ['8', '1 000', '1', '6', '30', '3'],
          'Al cubo es multiplicar el número tres veces por sí mismo, no por 3.', '2 · 2 · 2 = 8, 10 · 10 · 10 = 1 000 y 1 · 1 · 1 = 1.')],
    ],
    luego: {
      'Por capas': [['Paso a paso: cuántas capas faltan',
        mira('Una caja tiene un fondo de **6 por 4** cubitos y debe llevar **168**. ¿Cuántas **capas** son?',
          pilas, { c: 1, r: 0, d: 0 }, 210, [
            ['La primera capa cubre el fondo.', {}],
            ['Esa capa tiene 6 por 4, o sea 24 cubitos.', { r: 1 }, '$6 \\cdot 4 = 24$'],
            ['Con dos capas hay 48 y con tres, 72. Cada capa suma 24.', { c: 3 }, '$3 \\cdot 24 = 72$'],
            ['En vez de contar de una en una, se pregunta cuántas veces cabe 24 en 168.', { d: 1 }],
            ['168 entre 24 es 7: la caja lleva siete capas.', { c: 7 }, '$168 \\div 24 = 7$'],
            ['Comprueba: 7 capas de 24 son 168.', {}, '$7 \\cdot 24 = 168$'],
          ], 'Capas = volumen pedido dividido entre los cubitos de una capa.'),
        casillas('Una caja tiene fondo de **5 por 5** cubitos y debe llevar **250**. Completa.',
          [[T('cubitos de una capa'), '25'], [T('capas'), '10']], ['25', '10', '5', '20', '275'],
          'Primero cuenta una capa. Después mira cuántas veces cabe en el total.', '5 · 5 = 25 y 250 ÷ 25 = 10.')],
      ['Paso a paso: la altura de un cilindro',
        mira('Un tarro de **radio 5** debe tener un volumen de **150π**. ¿Qué **altura** necesita?',
          tarro, { h: 2, n: 0, et: '?' }, 204, [
            ['En un cilindro, cada capa es un círculo: la base.', { n: 1 }],
            ['La base ocupa π por el radio al cuadrado: 25π.', { n: 2 }, '$\\pi \\cdot 5^2 = 25\\pi$'],
            ['El volumen es esa base repetida a lo alto: base por altura.', {}, '$\\text{base} \\cdot \\text{altura}$'],
            ['Se busca cuántas veces cabe 25 en 150: seis.', { h: 6, n: 3, et: '6' }, '$150 \\div 25 = 6$'],
            ['El tarro debe medir 6 de alto.', { n: 4 }],
            ['No uses 2π por el radio: eso mide el borde, no el área de la base.', {}],
          ], 'Altura = volumen dividido entre el área de la base redonda.'),
        xpHaz('dibujo', 'Un vaso de **radio 4** debe tener **80π** de volumen. Dale su **altura**.',
          { dib: (v, K) => cil(K, 170, 140, 52, v.h * 13, 'fa') + K.t(236, 145, 'radio 4', 's tf', 'start') + K.t(104, 145 - v.h * 6.5, ent(v.h), 'b ta', 'end'),
            v: { h: 1 }, metas: { h: 5 }, alto: 220, manijas: [{ k: 'h', min: 1, max: 9, paso: 1, et: 'altura' }], pista: 'Halla el área de la base redonda y mira cuántas veces cabe.' },
          'La base es 16π y 80 ÷ 16 = 5.')],
      ],
      'La tercera parte': [['Paso a paso: el agua de dos conos',
        mira('Un **cono** es como un barquillo: base redonda y una punta. Vaciemos **dos** conos en un cilindro de **15 cm** de alto.',
          barquillos, { n: 0, k: 0, m: 0 }, 194, [
            ['El cono y el cilindro tienen la misma base y la misma altura.', {}],
            ['Un cono lleno solo ocupa la tercera parte del cilindro.', { k: 1 }],
            ['Al vaciar uno, el agua sube un tercio de 15: llega a 5 cm.', { n: 1, k: 2 }, '$15 \\div 3 = 5$'],
            ['El segundo cono sube otros 5 cm: ya va en 10 cm.', { n: 2, k: 3 }, '$2 \\cdot 5 = 10$'],
            ['Son dos de las tres partes iguales: dos tercios.', {}, '$\\tfrac{2}{3} \\cdot 15 = 10$'],
            ['Cada cono sube un tercio, no la mitad: en la punta cabe muy poco.', { m: 1 }],
          ], 'Cada cono lleno sube el nivel un tercio de la altura del cilindro de igual base y altura.'),
        xpHaz('dibujo', 'Vacía **un** cono lleno en un cilindro de igual base y altura, **21 cm**. Marca el nivel del agua.',
          { dib: (v, K) => K.p([[70, 20], [140, 20], [105, 125]], 'fg') + K.t(105, 142, 'cono', 's tm') + K.r(200, 20, 70, 105, 'fn', 3) + K.r(200, 125 - v.n * 5, 70, v.n * 5, 'fa', 2) + K.t(235, 142, `${ent(v.n)} cm`, 's ta'),
            v: { n: 0 }, metas: { n: 7 }, alto: 200, manijas: [{ k: 'n', min: 0, max: 21, paso: 1, et: 'nivel del agua' }], pista: 'Piensa qué parte del cilindro llena un solo cono.' },
          '21 ÷ 3 = 7 cm.')],
      ['Paso a paso: la altura de una pirámide',
        mira('Una **pirámide** de base cuadrada de lado **4** debe tener volumen **32**. ¿Qué **altura** necesita?',
          piramide, { h: 3, p: 0, n: 0, et: '?' }, 204, [
            ['Una pirámide tiene una base y caras en triángulo que se juntan arriba.', {}],
            ['Su base es un cuadrado de 4 por 4: área 16. Queremos volumen 32.', { n: 1 }, '$4 \\cdot 4 = 16$'],
            ['La caja de igual base y altura guarda tres pirámides: 96.', { p: 1, n: 2 }, '$3 \\cdot 32 = 96$'],
            ['En la caja, base por altura es 96, y la base es 16.', {}, '$16 \\cdot \\text{alto} = 96$'],
            ['96 entre 16 es 6: ese es el alto.', { h: 6, n: 3, et: '6' }, '$96 \\div 16 = 6$'],
            ['Comprueba: un tercio de 16 por 6 es 32.', { n: 4 }, '$\\tfrac{1}{3} \\cdot 16 \\cdot 6 = 32$'],
          ], 'Triplica el volumen para tener la caja y divide entre el área de la base.'),
        casillas('Una pirámide de base cuadrada de lado **5** tiene volumen **100**. Completa.',
          [[T('área de la base'), '25'], [T('volumen de la caja'), '300'], [T('altura'), '12']], ['25', '300', '12', '4', '20', '100'],
          'La caja guarda tres veces la pirámide. Después reparte entre la base.', '25, 3 · 100 = 300 y 300 ÷ 25 = 12.')],
      ],
      'Piel y litros': [['Paso a paso: las caras de una caja',
        mira('Una caja mide **6** de largo, **3** de fondo y **4** de alto. Hallemos cada **cara** y toda la **piel**.',
          carton, { a: 0, b: 0, c: 0, n: 0 }, 190, [
            ['Una caja tiene seis caras, y cada cara es un rectángulo.', {}],
            ['La tapa usa el largo y el fondo: 6 por 3 son 18.', { a: 1, n: 1 }, '$6 \\cdot 3 = 18$'],
            ['El frente usa el largo y el alto: 6 por 4 son 24.', { b: 1, n: 2 }, '$6 \\cdot 4 = 24$'],
            ['El costado usa el fondo y el alto: 3 por 4 son 12.', { c: 1, n: 3 }, '$3 \\cdot 4 = 12$'],
            ['Las tres caras que se ven suman 54.', { n: 4 }, '$18 + 24 + 12 = 54$'],
            ['Cada una tiene su gemela al otro lado: la piel mide 108.', { n: 5 }, '$2 \\cdot 54 = 108$'],
          ], 'La piel de una caja es dos veces la suma de la tapa, el frente y el costado.'),
        casillas('Una caja mide **7** de largo, **2** de fondo y **3** de alto. Completa.',
          [[T('tapa'), '14'], [T('frente'), '21'], [T('costado'), '6'], [T('toda la piel'), '82']], ['14', '21', '6', '82', '41', '42'],
          'Cada cara usa dos medidas distintas. Al final recuerda que cada cara está dos veces.', '14, 21, 6 y 2 · 41 = 82.')],
      ],
      'Más difícil: pasar unidades de volumen': [['Paso a paso: un acuario a medio llenar',
        mira('Un acuario mide **80 cm** de largo, **50** de fondo y **60** de alto. Tiene agua en **dos quintas partes**.',
          acuario, { k: 0, n: 0 }, 196, [
            ['Primero el volumen total: largo por fondo por alto.', { n: 1 }, '$80 \\cdot 50 \\cdot 60 = 240\\,000$'],
            ['Un quinto es una de 5 partes iguales: se divide entre 5.', { n: 2 }],
            ['240 000 entre 5 da 48 000 centímetros cúbicos.', { k: 1, n: 3 }, '$240\\,000 \\div 5 = 48\\,000$'],
            ['Dos quintos son dos de esas partes: 96 000.', { k: 2, n: 4 }, '$2 \\cdot 48\\,000 = 96\\,000$'],
            ['Cada litro son 1 000 cm³: al dividir se quitan tres ceros.', { n: 5 }, '$96\\,000 \\div 1\\,000 = 96$'],
            ['El acuario tiene 96 litros de agua.', {}],
          ], 'Volumen total, la parte llena y de cm³ a litros dividiendo entre 1 000.'),
        casillas('Un tanque de vidrio de **40 por 20 por 30 cm** está lleno hasta la **mitad**. Completa.',
          [[T('volumen total en cm³'), '24 000'], [T('agua en cm³'), '12 000'], [T('agua en litros'), '12']], ['24 000', '12 000', '12', '120', '2 400', '48 000'],
          'Multiplica las tres medidas, toma la mitad y pasa a litros.', '24 000, la mitad 12 000 y 12 litros.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con volúmenes y capacidades.',
          errores, cuatro([['volumen = una cara', 'tres medidas'], ['cono = cilindro', 'cono = un tercio'], ['1 m³ = 100 litros', '1 m³ = 1 000 litros'], ['triple lado: triple', 'triple lado: 27 veces']]), 226, [
            ['Error 1: multiplicar solo dos medidas. Eso es un área.', { f1: 1 }],
            ['Error 2: olvidar el tercio en el cono y en la pirámide.', { f2: 1 }],
            ['Error 3: creer que un metro cúbico son 100 litros. Son 1 000.', { f3: 1 }],
            ['Error 4: creer que el volumen crece igual que los lados.', { f4: 1 }],
            ['Un cubo de lado 10 guarda 1 000; con lado 30 guarda 27 000.', { r: '27 000 ÷ 1 000 = 27' }, '$30^3 = 27\\,000$'],
            ['Antes de responder, mira la unidad pedida: m², m³ o litros.', { r: '¿m², m³ o litros?' }],
          ], 'Tres medidas, el tercio cuando hay punta y mucho cuidado con las unidades.'),
        casillas('Un cubo de lado **5** se agranda a lado **20**. Completa.',
          [[T('volumen de antes'), '125'], [T('volumen nuevo'), '8 000'], [T('veces que creció'), '64']], ['125', '8 000', '64', '4', '400', '15'],
          'Halla los dos volúmenes con las tres medidas y divide el nuevo entre el de antes.', '125, 8 000 y 8 000 ÷ 125 = 64.')],
      ],
    },
    practica: {
      'Paso a paso: cuántas capas faltan': ['capas-caja'],
      'Paso a paso: la altura de un cilindro': ['cilindro-altura'],
      'Paso a paso: el agua de dos conos': ['cono-agua'],
      'Paso a paso: la altura de una pirámide': ['piramide-altura'],
      'Paso a paso: las caras de una caja': ['caras-caja'],
      'Paso a paso: un acuario a medio llenar': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Base por altura, un tercio si hay punta, la piel cara por cara y las unidades siempre revisadas.',
  });
}
;
//#archivo js/explora-det-icf-ma-numeros.js
// Lecciones muy detalladas del mundo «icf-ma-numeros» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-potencias.js
// Lecciones muy detalladas del mundo «icf-ma-potencias» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios
// van intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const M = n => String(n).replace('-', '−');
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const T = s => `$\\text{${s}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([tex, r]) => ({ tex, r })), fichas, pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Renglones de una solución: [rótulo, cuenta, color]; aparecen de a uno (f = cuántos se ven).
  const tablero = filas => (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.r(10, 32, 320, filas.length * 40 + 4, 'fn d', 10);
    filas.forEach(([rot, cuenta, tono], i) => {
      const y = 38 + i * 40;
      h += K.f(clip(v.f - i), caja(K, 16, y, 96, 32, rot, 'fc', 's') + caja(K, 118, y, 206, 32, cuenta, tono || 'fa'));
    });
    return h + K.t(170, filas.length * 40 + 60, v.r, 'tg');
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h + K.t(170, 214, v.r || '', 'ta');
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), { r: '' });
  // Renglones sueltos en una columna, que aparecen de a uno (n = cuántos se ven).
  const columna = (K, x, y, lineas, n, dy = 28) => lineas.map((s, i) => K.f(clip(n - i), K.t(x, y + i * dy, s, i === lineas.length - 1 ? 'ta' : ''))).join('');

  // ============================================================================================ 1 · cuadrado y raíz cuadrada
  const patio = (v, K) => {
    let h = K.f(v.q, K.r(30, 22, 140, 140, 'fc', 2));
    for (let i = 0; i < 100; i++) h += K.f(v.g, K.r(31 + (i % 10) * 14, 23 + Math.floor(i / 10) * 14, 12, 12, 'fa', 2));
    h += K.f(v.l, K.cota(30, 172, 170, 172, 'lado: 10', 'tg'));
    h += K.f(v.a, K.t(256, 50, '10 filas de 10', 's tm') + K.t(256, 80, 'área: 100', 'b ta'));
    h += K.f(v.p, K.t(256, 116, '10 · 10 = 100', 'b tg'));
    return h + K.f(v.e, K.t(256, 148, '· se lee «por»', 's tm') + K.t(256, 168, '= se lee «da»', 's tm'));
  };
  // El cuadrado de lado 17 partido en 10 y 7.
  const partido = (v, K) => {
    let h = K.r(30, 24, 153, 153, 'fc', 2);
    h += K.f(v.c, K.l(120, 24, 120, 177, 'lg gr') + K.l(30, 114, 183, 114, 'lg gr') + K.t(75, 17, '10', 's tg') + K.t(151, 17, '7', 's tg') + K.t(17, 73, '10', 's tg') + K.t(17, 150, '7', 's tg'));
    h += K.f(v.a, K.r(32, 26, 86, 86, 'fa', 3) + K.t(75, 75, '100', 'b'));
    h += K.f(v.b, K.r(122, 26, 59, 86, 'fg', 3) + K.t(151, 75, '70', 'b') + K.r(32, 116, 86, 59, 'fg', 3) + K.t(75, 151, '70', 'b'));
    h += K.f(v.d, K.r(122, 116, 59, 59, 'ff', 3) + K.t(151, 151, '49', 'b'));
    return h + K.t(262, 50, '17 · 17', 'b ta') + K.f(v.s, K.t(262, 88, '100 + 70', '') + K.t(262, 112, '+ 70 + 49', '') + K.t(262, 150, '= 289', 'B tg'));
  };
  // Una recta de 0 a 30 donde se cuelgan resultados.
  const X30 = n => 20 + n * 10;
  const recta30 = K => {
    let h = K.l(20, 112, 320, 112, 'lm');
    for (let i = 0; i <= 30; i++) h += K.l(X30(i), i % 5 ? 109 : 105, X30(i), i % 5 ? 115 : 119, 'lm') + (i % 5 ? '' : K.t(X30(i), 136, i, 's tm'));
    return h;
  };
  const colgar = (v, K) => {
    const bandera = (n, y, s, f, linea, letra) => K.f(f, K.l(X30(n), y + 6, X30(n), 112, `${linea} d`) + K.t(X30(n), y, s, `s ${letra}`) + K.c(X30(n), 112, 5, 'fA'));
    return recta30(K) + bandera(25, 38, '5² = 25', v.a, 'la', 'ta') + bandera(2, 78, '√4 = 2', v.b, 'lg', 'tg') +
      bandera(17, 58, '√289 = 17', v.c, 'lf', 'tf') + K.f(v.d, K.t(170, 164, 'de izquierda a derecha: 2, 17, 25', 's tm'));
  };
  const signosPor = tablero([['iguales', '3 · 2 = 6', 'fo'], ['distintos', '3 · (−2) = −6', 'ff'], ['distintos', '(−3) · 2 = −6', 'ff'], ['iguales', '(−3) · (−2) = 6', 'fo']]);
  // (−2) repetido n veces; par = las parejas; out = el menos de afuera.
  const factores = (v, K) => {
    const n = Math.max(1, ent(v.n)), out = v.out > 0.5, x0 = 170 - (n * 70 - 12) / 2, dentro = (-2) ** n;
    let h = K.t(170, 28, `${out ? '−' : ''}(−2)${SUP(n)}`, 'B ta');
    for (let i = 0; i < n; i++) h += K.r(x0 + i * 70, 46, 58, 36, i < 2 * Math.floor(n / 2) && v.par > 0.5 ? 'fo' : 'fa', 8) + K.t(x0 + i * 70 + 29, 70, '−2', 'b');
    h += K.f(v.par * (n >= 2 ? 1 : 0), K.l(x0 + 29, 90, x0 + 99, 90, 'lo gr') + K.t(x0 + 64, 108, 'pareja: da +', 's to'));
    h += K.t(170, 134, `adentro: ${M(dentro)}`, '');
    return h + K.f(v.res, K.t(170, 162, `con el menos de afuera: ${M(-dentro)}`, 'tg'));
  };
  // Una regla entre dos enteros, partida en décimas; x = dónde va la bandera.
  const decimas = lo => (v, K) => {
    const X = t => 30 + (t - lo) * 280;
    let h = K.t(170, 20, v.t, 'ta') + K.l(30, 96, 310, 96, 'lm');
    for (let i = 0; i <= 10; i++) h += K.l(X(lo + i / 10), 90, X(lo + i / 10), 102, 'lm') + K.t(X(lo + i / 10), 120, i && i < 10 ? `${lo}.${i}` : lo + i / 10, 's tm');
    h += K.l(X(v.x), 52, X(v.x), 96, 'la') + K.p([[X(v.x), 52], [X(v.x) + 18, 59], [X(v.x), 66]], 'fA');
    return h + K.t(170, 150, v.r, 'tg') + K.t(170, 174, v.s, 's tm');
  };
  // Copias de la terraza de 4 m: k = cuántas se ven.
  const terraza = (v, K) => {
    let h = '';
    for (let i = 0; i < 25; i++) h += K.f(clip(v.k - i), K.r(24 + (i % 5) * 28, 24 + Math.floor(i / 5) * 28, 26, 26, i ? 'fa' : 'fg', 3));
    h += K.f(v.u, K.cota(24, 172, 50, 172, '', 'tg') + K.t(24, 192, '4 m', 's tg', 'start'));
    return h + K.t(250, 40, v.a, '') + K.t(250, 74, v.b, '') + K.t(250, 112, v.c, 'tg') + K.t(250, 150, v.d, 'b ta');
  };
  const cancha = (v, K) => {
    let h = K.r(30, 30, 126, 126, 'fa', 3) + K.t(93, 98, '576 m²', 'b');
    h += K.f(v.l, K.t(93, 22, '24 m', 's tg') + K.t(93, 174, '24 m', 's tg'));
    h += K.f(v.b, K.pl([[30, 30], [156, 30], [156, 156], [30, 156], [30, 30]], 'lg gr'));
    return h + columna(K, 254, 52, ['√576 = 24', '4 · 24 = 96 m', '96 · 5 = 480', '480 mil pesos'], v.n, 32);
  };

  xpDetalla('icf-ma-potencias-1', {
    antes: [
      ['Desde cero: los signos y el cuadrado',
        mira('Empecemos desde cero. Un **cuadrado** tiene cuatro lados iguales y esquinas rectas. Contemos las **baldosas** que lo llenan.',
          patio, { q: 0, g: 0, l: 0, a: 0, p: 0, e: 0 }, 200, [
            ['Esto es un cuadrado: cuatro lados iguales y las esquinas rectas.', { q: 1 }],
            ['Lo llenamos de baldosas iguales. Hay tantas filas como columnas.', { g: 1 }],
            ['El lado es lo que mide una orilla. Aquí caben 10 baldosas en cada orilla.', { l: 1 }],
            ['El área es cuántas baldosas lo cubren: 10 filas de 10 son 100.', { a: 1 }],
            ['En vez de sumar 10 diez veces, se multiplica: 10 · 10 = 100.', { p: 1 }, '$10 \\cdot 10 = 100$'],
            ['El punto se lee «por» y el signo igual se lee «da»: a los dos lados hay lo mismo.', { e: 1 }],
          ], 'El lado mide una orilla; el área cuenta las baldosas: en un cuadrado es lado · lado.'),
        casillas('Calcula cada cuenta.', [['$7 + 7 + 7$', '21'], ['$4 \\cdot 7$', '28'], [T('baldosas con lado 30'), '900']], ['21', '28', '900', '11', '60', '120'],
          'Repetir una suma es multiplicar. En un cuadrado se multiplica el lado por sí mismo.', '7 + 7 + 7 = 21, 4 · 7 = 28 y 30 · 30 = 900.')],
    ],
    previo: {
      'La raíz es el lado': [['Paso a paso: cuadrados grandes',
        mira('¿Cuánto es **17 · 17**? Se puede calcular partiendo el cuadrado en pedazos fáciles.',
          partido, { c: 0, a: 0, b: 0, d: 0, s: 0 }, 190, [
            ['Es un cuadrado de lado 17. De memoria es difícil, así que lo partimos.', {}],
            ['Cada lado se parte en 10 y 7. El cuadrado queda en cuatro pedazos.', { c: 1 }, '$17 = 10 + 7$'],
            ['El pedazo grande mide 10 por 10: tiene 100 cuadritos.', { a: 1 }, '$10 \\cdot 10 = 100$'],
            ['Los dos pedazos alargados miden 10 por 7: 70 cada uno.', { b: 1 }, '$10 \\cdot 7 = 70$'],
            ['El pedazo pequeño mide 7 por 7: son 49.', { d: 1 }, '$7 \\cdot 7 = 49$'],
            ['Se juntan los cuatro: 100 + 70 + 70 + 49 da 289.', { s: 1 }, '$17^2 = 289$'],
          ], 'Un cuadrado grande se calcula partiendo el lado en decenas y unidades y sumando los cuatro pedazos.'),
        casillas('Parte el lado 21 en **20 y 1**. Completa.',
          [['$20 \\cdot 20$', '400'], [T('los dos alargados juntos'), '40'], ['$21^2$', '441']], ['400', '40', '441', '20', '42', '421'],
          'Cada alargado mide 20 por 1. Al final no olvides el cuadrito de 1 por 1.', '400 + 20 + 20 + 1 = 441.')],
      ],
      'El signo y la potencia': [['Antes: multiplicar con signos',
        mira('Un número **negativo** lleva un signo − delante, como una deuda. Veamos qué signo sale al **multiplicar**.',
          signosPor, { f: 0, t: 'signo de un producto', r: '' }, 232, [
            ['Positivo por positivo da positivo: tres veces 2 son 6.', { f: 1 }, '$3 \\cdot 2 = 6$'],
            ['Tres veces una deuda de 2 es una deuda de 6: sale negativo.', { f: 2 }, '$3 \\cdot (-2) = -6$'],
            ['El orden no cambia nada: menos por más también da menos.', { f: 3 }, '$(-3) \\cdot 2 = -6$'],
            ['Menos por menos da más: es lo contrario de una deuda.', { f: 4 }, '$(-3) \\cdot (-2) = 6$'],
            ['Signos iguales dan positivo; signos distintos dan negativo.', { r: 'iguales +, distintos −' }],
          ], 'Al multiplicar, dos signos iguales dan positivo y dos signos distintos dan negativo.'),
        casillas('Calcula cada producto con su signo.',
          [['$(-5) \\cdot 3$', '−15'], ['$(-5) \\cdot (-4)$', '20'], ['$(-1) \\cdot (-9)$', '9']], ['−15', '20', '9', '15', '−20', '−9'],
          'Primero multiplica sin signos; luego mira si los dos signos son iguales o distintos.', '(−5) · 3 = −15, (−5) · (−4) = 20 y (−1) · (−9) = 9.')],
      ],
      'Raíces que no son exactas': [['Antes: números con punto',
        mira('Entre dos números enteros hay más números. Se escriben con un **punto**, como **1.5**.',
          decimas(1), { x: 1, t: 'entre 1 y 2', r: '', s: '' }, 188, [
            ['El espacio entre 1 y 2 se parte en 10 pedazos iguales: son las décimas.', {}],
            ['1.5 se lee «uno punto cinco»: un entero y cinco décimas.', { x: 1.5, r: '1.5: justo en la mitad' }],
            ['1.9 tiene nueve décimas: está muy cerca del 2.', { x: 1.9, r: '1.9: casi 2' }],
            ['Para multiplicar 1.2 · 1.2, primero olvida el punto: 12 · 12 es 144.', { r: 'sin puntos: 12 · 12 = 144', s: '' }, '$12 \\cdot 12 = 144$'],
            ['Cada factor tiene una cifra tras el punto, así que el resultado lleva dos.', { x: 1.44, r: '1.2 · 1.2 = 1.44', s: 'dos cifras tras el punto' }, '$1.2^2 = 1.44$'],
          ], 'Las décimas parten cada unidad en 10; al multiplicar se cuentan las cifras tras el punto de los dos factores.'),
        casillas('Calcula.',
          [['$1.5 \\cdot 1.5$', '2.25'], ['$0.5 \\cdot 0.5$', '0.25'], [T('la mitad del camino de 2 a 3'), '2.5']], ['2.25', '0.25', '2.5', '1.0', '22.5'],
          'Multiplica como si no hubiera punto y al final deja dos cifras detrás de él.', '1.5 · 1.5 = 2.25, 0.5 · 0.5 = 0.25 y la mitad de 2 a 3 es 2.5.')],
      ],
    },
    luego: {
      'La raíz es el lado': [['Paso a paso: buscar el lado probando',
        mira('Un auditorio **cuadrado** tiene **676** sillas. ¿Cuántas van en cada fila? Se prueba y se **ajusta**.',
          tablero([['lado 20', '20 · 20 = 400: corto', 'ff'], ['lado 30', '30 · 30 = 900: se pasa', 'ff'], ['lado 24', '24 · 24 = 576: corto', 'fg'], ['lado 26', '26 · 26 = 676: justo', 'fo']]),
          { f: 0, t: '676 sillas en cuadrado', r: '' }, 232, [
            ['Cuadrado quiere decir igual número de filas que de sillas por fila.', {}],
            ['Empieza con un número fácil: con 20 salen 400 sillas, faltan.', { f: 1 }, '$20^2 = 400$'],
            ['Con 30 salen 900: sobran. El lado está entre 20 y 30.', { f: 2 }, '$30^2 = 900$'],
            ['676 termina en 6, así que el lado termina en 4 o en 6. Probamos 24.', { f: 3 }, '$24^2 = 576$'],
            ['576 se queda corto. El siguiente candidato, 26, da justo 676.', { f: 4 }, '$26^2 = 676$'],
            ['El lado buscado es la raíz cuadrada: la raíz de 676 es 26.', { r: '√676 = 26' }, '$\\sqrt{676} = 26$'],
          ], 'Para hallar un lado: acorta con decenas, mira la última cifra y comprueba multiplicando.'),
        casillas('Un mosaico **cuadrado** tiene **484** piezas. Completa.',
          [['$20^2$', '400'], [T('piezas por lado'), '22']], ['400', '22', '24', '242', '40'],
          'Parte de 20 y sube. La última cifra del área te ayuda a elegir cómo termina el lado.', '22 · 22 = 484: van 22 piezas por lado.')],
      ['Paso a paso: colgar cuentas en la recta',
        mira('Una **recta numérica** es como una regla: cada marca es un número. Primero se **calcula** y luego se cuelga el resultado.',
          colgar, { a: 0, b: 0, c: 0, d: 0 }, 180, [
            ['Los números van en orden y crecen hacia la derecha.', {}],
            ['5² se lee «cinco al cuadrado»: 5 · 5 = 25. Va en la marca 25.', { a: 1 }, '$5^2 = 25$'],
            ['√4 pregunta qué número por sí mismo da 4. Es 2, y va en el 2.', { b: 1 }, '$\\sqrt{4} = 2$'],
            ['√289 es 17, porque 17 · 17 da 289. Se cuelga en el 17.', { c: 1 }, '$\\sqrt{289} = 17$'],
            ['Quedan en orden de menor a mayor: 2, 17 y 25.', { d: 1 }],
          ], 'Calcula cada potencia o raíz antes de colgarla: el dibujo no muestra el valor, tú lo hallas.'),
        xpHaz('dibujo', 'Lleva la bandera **A** al valor de $6^2 - 8$ y la **B** al de $\\sqrt{100} + 2$.',
          { dib: (v, K) => recta30(K) + K.l(X30(v.a), 62, X30(v.a), 112, 'la d') + K.l(X30(v.b), 90, X30(v.b), 112, 'lg d'),
            v: { a: 0, b: 0 }, metas: { a: 28, b: 12 }, alto: 150,
            manijas: [{ k: 'a', min: 0, max: 30, paso: 1, r: 12, rot: () => 'A', en: v => [X30(v.a), 50], de: x => (x - 20) / 10 },
              { k: 'b', min: 0, max: 30, paso: 1, r: 12, rot: () => 'B', en: v => [X30(v.b), 82], de: x => (x - 20) / 10 }],
            pista: 'Calcula primero la potencia o la raíz y después haz la resta o la suma. No multipliques por 2.' },
          '6² − 8 = 36 − 8 = 28 y √100 + 2 = 10 + 2 = 12.')],
      ],
      'El signo y la potencia': [['Paso a paso: exponente y menos',
        mira('El número pequeño de arriba es el **exponente**: cuántas veces se multiplica la **base**. Probemos con la base −2.',
          factores, { n: 3, par: 0, out: 0, res: 0 }, 180, [
            ['En (−2)³ la base es −2 y el exponente 3: el −2 se escribe tres veces.', { n: 3 }],
            ['Con exponente 1 hay un solo factor: queda −2.', { n: 1 }, '$(-2)^1 = -2$'],
            ['Con exponente 2, los dos menos forman pareja y dan positivo: 4.', { n: 2, par: 1 }, '$(-2)^2 = 4$'],
            ['Con 3, un menos queda sin pareja: 4 por −2 da −8.', { n: 3 }, '$(-2)^3 = -8$'],
            ['Un menos afuera del paréntesis actúa al final: cambia el signo de lo que salió.', { out: 1 }],
            ['Como adentro salió −8, con el menos de afuera queda 8.', { res: 1 }, '$-(-2)^3 = 8$'],
          ], 'Primero se resuelve la potencia del paréntesis; el menos de afuera cambia el signo al final.'),
        casillas('Calcula cada potencia. La base ahora es 5.',
          [['$(-5)^3$', '−125'], ['$-(-5)^3$', '125'], ['$(-5)^4$', '625']], ['−125', '125', '625', '−625', '−15', '−20'],
          'Cuenta los menos que quedan sin pareja adentro; el de afuera se aplica de último.', '(−5)³ = −125, −(−5)³ = 125 y (−5)⁴ = 625.')],
      ],
      'Raíces que no son exactas': [['Paso a paso: afinar con décimas',
        mira('¿Cuánto vale **√70**? Primero se encierra entre dos enteros y después se afina con **décimas**.',
          decimas(8), { x: 8, t: '8 · 8 = 64 y 9 · 9 = 81', r: '', s: '' }, 188, [
            ['64 se queda corto y 81 se pasa: la raíz de 70 está entre 8 y 9.', {}],
            ['El signo < se lee «es menor que»: 8 es menor que √70, y √70 que 9.', { r: '< se lee «menor que»' }, '$8 < \\sqrt{70} < 9$'],
            ['Probamos la mitad: 8.5 · 8.5 es 72.25, que se pasa de 70.', { x: 8.5, r: '8.5 · 8.5 = 72.25', s: 'se pasa' }, '$8.5^2 = 72.25$'],
            ['Bajamos a 8.3: su cuadrado es 68.89, que se queda corto.', { x: 8.3, r: '8.3 · 8.3 = 68.89', s: 'corto' }, '$8.3^2 = 68.89$'],
            ['Con 8.4 sale 70.56. Está a 0.56 de 70; el 68.89 estaba a 1.11.', { x: 8.4, r: '8.4 · 8.4 = 70.56', s: 'el más cercano' }, '$8.4^2 = 70.56$'],
            ['Gana 8.4. Se escribe con ≈, que se lee «es casi».', { r: '√70 ≈ 8.4' }, '$\\sqrt{70} \\approx 8.4$'],
          ], 'La mejor décima es aquella cuyo cuadrado queda más cerca del número, por encima o por debajo.'),
        casillas('Estima $\\sqrt{40}$ paso a paso.',
          [[T('entero de abajo'), '6'], [T('entero de arriba'), '7'], [T('mejor décima'), '6.3']], ['6', '7', '6.3', '6.8', '5', '20'],
          'Busca los dos cuadrados exactos que encierran a 40. Después prueba una décima y mira si falta o sobra.', '36 < 40 < 49, y 6.3 · 6.3 = 39.69 es lo más cerca de 40.')],
      ],
      'Si el lado crece': [['Paso a paso: del área al lado nuevo',
        mira('Una terraza cuadrada de **4 m** de lado se agranda hasta tener **25 veces** su área. ¿Cuánto medirá el lado?',
          terraza, { k: 1, u: 1, a: '', b: '', c: '', d: '' }, 200, [
            ['La terraza mide 4 por 4: son 16 metros cuadrados, que se escriben 16 m².', { a: 'área: 16 m²' }, '$4 \\cdot 4 = 16$'],
            ['25 veces su área son 25 terrazas como esa, puestas en cuadrado.', { k: 25, b: '25 copias' }],
            ['Caben 5 copias en cada orilla, porque 5 · 5 = 25.', { c: '√25 = 5' }, '$\\sqrt{25} = 5$'],
            ['El lado se multiplica por 5, no por 25: queda de 20 m.', { d: 'lado: 20 m' }, '$5 \\cdot 4 = 20$'],
            ['Comprueba: 20 · 20 son 400, igual que 25 veces 16.', { a: '20 · 20 = 400', b: '25 · 16 = 400' }, '$20^2 = 25 \\cdot 16$'],
          ], 'Si el área se multiplica por un número, el lado se multiplica por la raíz de ese número.'),
        casillas('Un cuadrado de **3 m** de lado se agranda a **49 veces** su área. Completa.',
          [[T('el lado se multiplica por'), '7'], [T('lado nuevo en metros'), '21']], ['7', '21', '49', '147', '24'],
          '¿Qué número al cuadrado da las veces que creció el área? Con ese número se multiplica el lado.', '√49 = 7 y 7 · 3 = 21 m.')],
      ],
      'Más difícil: dos números con el mismo cuadrado': [['Paso a paso: del área a la malla',
        mira('Una cancha **cuadrada** de **576 m²** se rodea con una vuelta de malla a **5 mil** pesos el metro. ¿Cuánto cuesta?',
          cancha, { l: 0, b: 0, n: 0 }, 190, [
            ['Nos dan el área, la superficie. La malla va por el borde.', {}],
            ['Primero el lado: la raíz de 576. Como 24 · 24 = 576, mide 24 m.', { l: 1, n: 1 }, '$\\sqrt{576} = 24$'],
            ['El borde completo se llama perímetro: son los cuatro lados.', { b: 1, n: 2 }, '$4 \\cdot 24 = 96$'],
            ['Cada metro cuesta 5 mil: 96 metros por 5 son 480 mil.', { n: 3 }, '$96 \\cdot 5 = 480$'],
            ['La respuesta es 480 mil pesos. Ojo: 576 entre 4 no es el lado.', { n: 4 }],
          ], 'Orden: del área al lado con la raíz, del lado al perímetro por 4 y de ahí a lo que pidan.'),
        casillas('Al revés: un marco **cuadrado** usa **100 cm** de listón en su borde. Completa.',
          [[T('un lado en cm'), '25'], [T('área en cm²'), '625']], ['25', '625', '50', '400', '10 000'],
          'El borde son cuatro lados iguales: reparte el listón. Después multiplica el lado por sí mismo.', '100 ÷ 4 = 25 cm y 25 · 25 = 625 cm².')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con cuadrados y raíces. Míralos despacio.',
          errores, cuatro([['40² = 80', '40² = 1 600'], ['√900 = 450', '√900 = 30'], ['−2² = 4', '−2² = −4'], ['borde = lado · lado', 'borde = 4 · lado']]), 226, [
            ['Error 1: multiplicar por 2. El cuadrado multiplica el número por sí mismo.', { f1: 1 }],
            ['Error 2: creer que la raíz es la mitad. Es el lado: 30 · 30 = 900.', { f2: 1 }],
            ['Error 3: sin paréntesis, el cuadrado no toma el menos.', { f3: 1 }, '$-2^2 = -4$'],
            ['Error 4: lado por lado es el área; el borde son cuatro lados.', { f4: 1 }],
            ['En una cuenta larga van primero potencias y raíces; luego sumas y restas.', { r: 'potencias y raíces primero' }],
            ['Por ejemplo, 2² más √900: primero 4 y 30, y después se suman.', { r: '2² + √900 = 4 + 30 = 34' }, '$2^2 + \\sqrt{900} = 34$'],
          ], 'Potencias y raíces antes que sumas y restas; y mira si el menos está dentro de un paréntesis.'),
        casillas('Calcula en orden.',
          [['$10^2 - \\sqrt{9}$', '97'], ['$\\sqrt{25} - 3^2$', '−4']], ['97', '−4', '14', '1', '17', '−1'],
          'Resuelve cada potencia y cada raíz por separado; al final haz la resta en el orden en que está.', '100 − 3 = 97 y 5 − 9 = −4.')],
      ],
    },
    practica: {
      'Paso a paso: buscar el lado probando': ['patio-cuadrado'],
      'Paso a paso: colgar cuentas en la recta': ['recta-muda'],
      'Paso a paso: exponente y menos': ['potencia-signo'],
      'Paso a paso: afinar con décimas': ['raiz-bandera'],
      'Paso a paso: del área al lado nuevo': ['cuadrado-justo'],
      'Paso a paso: del área a la malla': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Cuadrado y raíz van de ida y vuelta; el paréntesis decide el signo y el lado crece con la raíz de las veces.',
  });

  // ================================================================================================== 2 · potencias de diez
  const arranque = (v, K) => {
    let h = '';
    ['7', '70', '700'].forEach((s, i) => {
      h += K.f(v.k - i, caja(K, 22 + i * 112, 26, 72, 36, s, i ? 'fg' : 'fa', 'b'));
      if (i) h += K.f(v.k - i, K.ar(96 + (i - 1) * 112, 44, 132 + (i - 1) * 112, 44, 'lg') + K.t(114 + (i - 1) * 112, 22, '· 10', 's tg'));
    });
    for (let i = 0; i < 3; i++) h += K.f(v.c, caja(K, 62 + i * 64, 86, 48, 34, '10', 'fa', 'b') + (i ? K.t(54 + i * 64, 108, '·', 'b') : ''));
    h += K.f(v.c, K.t(294, 110, '= 10³', 'b ta'));
    h += K.f(v.e, K.t(170, 144, 'base: 10   exponente: 3', 'tg'));
    return h + K.f(v.d, K.t(170, 174, '0.5 es la mitad de 1', ''));
  };
  // Una lista que sube de a un paso: k = cuántos pasos se ven.
  const cadena = (filas, rot) => (v, K) => {
    let h = K.t(170, 18, v.t, 'ta');
    filas.forEach((s, i) => { h += K.f(clip(v.k - i + 1), K.t(104, 48 + i * 30, `${rot} ${i}`, 's tm', 'end') + caja(K, 118, 30 + i * 30, 104, 26, s, i === ent(v.k) ? 'fg' : 'fa')); });
    return h + K.t(170, 38 + filas.length * 30 + 14, v.r, 'tg');
  };
  const paso = (v, K) => {
    let h = K.t(170, 18, 'repartir entre diez', 'ta');
    ['600', '60', '6', '0.6', '0.06'].forEach((s, i) => { h += K.f(clip(v.k - i + 1), caja(K, 118, 30 + i * 30, 104, 26, s, i === ent(v.k) ? 'fg' : 'fa') + (i ? K.t(232, 33 + i * 30, '÷ 10', 's tm', 'start') : '')); });
    return h + K.t(170, 202, v.r, 'tg');
  };
  const redondeo = (v, K) => {
    let h = K.t(90, 20, 'número', 's tm') + K.t(250, 20, 'a una cifra', 's tm');
    [['3 180', '3 000', 30], ['27', '30', 74]].forEach(([a, b, y], i) => {
      h += caja(K, 40, y, 100, 34, a, 'fc', 'b') + K.f(v[`r${i + 1}`], K.ar(148, y + 17, 192, y + 17, 'la') + caja(K, 200, y, 100, 34, b, 'fa', 'b'));
    });
    return h + K.f(v.m, K.t(170, 136, 'cifras: 3 · 3 = 9', '') + K.t(170, 160, 'ceros: 3 + 1 = 4', 'tg')) + K.f(v.s, K.t(170, 190, '9 y cuatro ceros: 90 000', 'b ta'));
  };
  // Cifras quietas y el punto que se corre k lugares (k < 0 a la izquierda).
  const coma = (v, K) => {
    const [e, d = ''] = String(v.n).split('.'), W = 26, x0 = 170, y = 66, k = ent(v.k);
    let h = K.t(170, 22, v.t || '', 'b ta');
    for (let i = -5; i <= 4; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], x = x0 + (i - 0.5) * W;
      const cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i >= k));
      h += K.r(x - 11, y - 18, 22, 30, c != null ? 'fa' : 'fc d', 5);
      if (c != null) h += K.t(x, y + 4, c, 'b'); else if (cero) h += K.t(x, y + 4, '0', 'b tm');
    }
    return h + K.c(x0 + v.k * W, y + 10, 4.6, 'fA') + K.t(170, 108, v.r || '', 'tg');
  };
  // Las cifras en casillas; el punto salta de la posición `de` a la posición p, contando los lugares.
  const lugares = (v, K) => {
    const d = String(v.d), W = 30, x0 = 170 - d.length * W / 2, p = ent(v.p), de = ent(v.de), n = Math.abs(p - de), s = Math.sign(p - de);
    let h = K.t(170, 22, v.t, 'ta');
    [...d].forEach((c, i) => { h += caja(K, x0 + i * W + 2, 46, W - 4, 34, c, c === '0' ? 'fc' : 'fa', 'b'); });
    for (let j = 0; j < n; j++) { const x = x0 + (de + s * (j + 0.5)) * W; h += K.arc(x, 90, 15, 180, 360, 'lg') + K.t(x, 124, j + 1, 's tg'); }
    return h + K.c(x0 + v.p * W, 90, 5, 'fA') + K.t(170, 152, v.r, 'b') + K.t(170, 176, v.s, 's tm');
  };
  const peldanos = (lo, hi, b, tb) => (v, K) => {
    const X = e => 30 + (e - lo) / (hi - lo) * 280, y = 84, k = ent(v.k);
    let h = K.t(170, 20, v.t, 'ta') + K.l(X(lo), y, X(hi), y, 'lm');
    for (let e = lo; e <= hi; e++) h += K.l(X(e), y - 6, X(e), y + 6, 'lm') + K.t(X(e), y + 24, `10${SUP(e)}`, 's tm');
    for (let i = 0; i < k; i++) { const a = X(b + i), z = X(b + i + 1); h += K.arc((a + z) / 2, y, (z - a) / 2, 0, 180, 'la gr') + K.t((a + z) / 2, y - (z - a) / 2 - 6, '×10', 's ta'); }
    return h + K.f(v.u, K.c(X(b), y, 6, 'fg') + K.t(X(b), y + 44, tb, 's tg')) + K.c(X(b + v.k), y, 6, 'fA');
  };
  const tornillos = tablero([['la cuenta', '(8.4 · 10⁷) ÷ (2 · 10⁴)', 'fc'], ['números', '8.4 ÷ 2 = 4.2'], ['potencias', '10⁷ ÷ 10⁴ = 10³', 'fg'], ['juntos', '4.2 · 10³ = 4 200', 'fo']]);

  xpDetalla('icf-ma-potencias-2', {
    antes: [
      ['Desde cero: factores, ceros y el punto',
        mira('Empecemos desde cero. Los números que se **multiplican** se llaman **factores**. El 10 es un factor muy especial.',
          arranque, { k: 0, c: 0, e: 0, d: 0 }, 188, [
            ['Tenemos 7 monedas en una bolsa. Vamos a multiplicar por 10.', { k: 1 }],
            ['7 · 10 son diez bolsas iguales: 70. Se agrega un cero a la derecha.', { k: 2 }, '$7 \\cdot 10 = 70$'],
            ['Otra vez por 10: 70 pasa a 700, con otro cero más.', { k: 3 }, '$70 \\cdot 10 = 700$'],
            ['Cuando un factor se repite, hay una forma corta: 10 · 10 · 10 es 10³.', { c: 1 }, '$10 \\cdot 10 \\cdot 10 = 10^3$'],
            ['El 10 es la base y el 3 pequeño es el exponente: cuenta los factores.', { e: 1 }],
            ['El punto separa lo entero de las partes: 0.5 es media unidad.', { d: 1 }, '$0.5 + 0.5 = 1$'],
          ], 'En un número entero, cada «· 10» agrega un cero; el exponente cuenta cuántas veces se repite el factor.'),
        casillas('Completa.',
          [['$26 \\cdot 10$', '260'], ['$26 \\cdot 10 \\cdot 10$', '2 600'], [T('exponente de 10 · 10 · 10 · 10'), '4']], ['260', '2 600', '4', '36', '40', '3'],
          'Cada 10 que multiplica agrega un cero. El exponente cuenta cuántos dieces hay.', '26 · 10 = 260, 26 · 100 = 2 600 y hay 4 factores.')],
    ],
    previo: {
      'Hacia lo pequeño': [['Antes: dividir entre diez',
        mira('**Dividir entre 10** es repartir en 10 partes iguales. Hace lo contrario de multiplicar por 10.',
          paso, { k: 0, r: '' }, 214, [
            ['Empezamos con 600 y vamos a repartir entre 10 varias veces.', {}],
            ['600 entre 10 son 60: desaparece un cero.', { k: 1 }, '$600 \\div 10 = 60$'],
            ['60 entre 10 son 6. Ya no quedan ceros que quitar.', { k: 2 }, '$60 \\div 10 = 6$'],
            ['6 entre 10 es 0.6: el punto corre a la izquierda. Son seis décimas.', { k: 3, r: '0.6: seis décimas' }, '$6 \\div 10 = 0.6$'],
            ['Una vez más sale 0.06, que son seis centésimas.', { k: 4, r: '0.06: seis centésimas' }, '$0.6 \\div 10 = 0.06$'],
            ['Un exponente negativo es eso en corto: 10⁻¹ quiere decir 1 entre 10.', { r: '10⁻¹ = 1 ÷ 10' }, '$10^{-1} = 0.1$'],
          ], 'Dividir entre 10 corre el punto un lugar a la izquierda; multiplicar por 10, a la derecha.'),
        casillas('Completa.',
          [['$350 \\div 10$', '35'], ['$35 \\div 10$', '3.5'], ['$0.9 \\cdot 100$', '90']], ['35', '3.5', '90', '9', '0.35'],
          'Entre 10, el punto va un lugar a la izquierda; por 100, dos lugares a la derecha.', '350 ÷ 10 = 35, 35 ÷ 10 = 3.5 y 0.9 · 100 = 90.')],
      ],
    },
    luego: {
      'Desde cero: un uno con ceros': [['Paso a paso: la cadena que crece',
        mira('Un video tiene **3** vistas y cada día se multiplican por **10**. ¿En cuántos días llega a **30 000**?',
          cadena(['3', '30', '300', '3 000', '30 000'], 'día'), { k: 0, t: 'vistas del video', r: '' }, 204, [
            ['El día 0 es el comienzo: todavía hay solo 3 vistas.', {}],
            ['Pasa un día: 3 · 10 son 30 vistas.', { k: 1 }, '$3 \\cdot 10 = 30$'],
            ['El día 2 hay 300. Cada día agrega exactamente un cero.', { k: 2 }, '$30 \\cdot 10 = 300$'],
            ['Día 3: 3 000. Día 4: 30 000, que es la meta.', { k: 4 }, '$3\\,000 \\cdot 10 = 30\\,000$'],
            ['Se cuentan los días que pasaron, no los números de la lista: son 4.', { r: '4 días' }],
            ['En corto: 3 multiplicado cuatro veces por 10.', { r: '3 · 10⁴ = 30 000' }, '$3 \\cdot 10^4 = 30\\,000$'],
          ], 'Cuando algo se multiplica por 10 cada vez, los pasos son los ceros nuevos que aparecen.'),
        xpHaz('dibujo', 'Una página tiene **8** visitas y cada semana se multiplican por **10**. Pon las semanas para llegar a **8 000 000**.',
          { dib: (v, K) => K.t(170, 22, 'meta: 8 000 000', 'b tg') + caja(K, 80, 40, 180, 40, `8 · 10${SUP(ent(v.d))}`, 'fa', 'b') + K.t(170, 100, `semanas: ${ent(v.d)}`, 's tm'),
            v: { d: 0 }, metas: { d: 6 }, alto: 164, manijas: [{ k: 'd', min: 0, max: 8, paso: 1, et: 'semanas' }], pista: 'Compara cuántos ceros tiene la meta: cada semana pone uno.' },
          '8 · 10⁶ = 8 000 000: seis semanas.')],
      ],
      'Multiplicar potencias de diez': [['Paso a paso: estimar redondeando',
        mira('**Estimar** es hallar un valor cercano sin hacer la cuenta exacta. Estimemos **3 180 × 27**.',
          redondeo, { r1: 0, r2: 0, m: 0, s: 0 }, 204, [
            ['El signo × también quiere decir «por». Redondear es cambiar por un número cercano y fácil.', {}],
            ['En 3 180 la segunda cifra es 1, menor que 5: la primera se queda en 3.', { r1: 1 }],
            ['En 27 la segunda cifra es 7, de 5 para arriba: la primera sube a 3.', { r2: 1 }],
            ['Se multiplican las primeras cifras y se juntan todos los ceros.', { m: 1 }, '$3\\,000 \\cdot 30$'],
            ['Un 9 seguido de cuatro ceros: la estimación es 90 000.', { s: 1 }, '$3 \\cdot 3 \\cdot 10^{3+1} = 90\\,000$'],
            ['La cuenta exacta da 85 860. El signo ≈, «es casi», sirve para escribirlo.', {}, '$3\\,180 \\cdot 27 \\approx 90\\,000$'],
          ], 'Redondea cada número a una cifra, multiplica esas cifras y junta los ceros de los dos.'),
        casillas('Estima **6 800 × 11** redondeando cada número a una cifra.',
          [[T('6 800 redondeado'), '7 000'], [T('11 redondeado'), '10'], [T('estimación'), '70 000']], ['7 000', '10', '70 000', '6 000', '20', '7 000 000'],
          'Mira la segunda cifra de cada número para saber si la primera sube. Después junta los ceros.', '7 000 · 10 = 70 000.')],
      ],
      'Hacia lo pequeño': [['Paso a paso: por 0.1 y por 0.01',
        mira('Multiplicar por un número como **0.01** achica: el punto se corre a la **izquierda**.',
          coma, { n: '62.8', k: 0, t: '62.8 cm', r: '' }, 124, [
            ['0.1 es una décima y 0.01 es una centésima: partes de una unidad.', {}],
            ['Por 0.1, el punto corre un lugar a la izquierda: sale 6.28.', { k: -1, t: '62.8 · 0.1' }, '$62.8 \\cdot 0.1 = 6.28$'],
            ['Por 0.01 son dos lugares. Un cero adelante completa el número.', { k: -2, t: '62.8 · 0.01' }, '$62.8 \\cdot 0.01 = 0.628$'],
            ['Truco: corre tantos lugares como cifras hay tras el punto de 0.01.', { r: '0.01 tiene 2: corre 2' }],
            ['Sirve para unidades: un centímetro es 0.01 m, así que quedaron metros.', { r: 'eso mismo, en metros' }],
            ['Si faltan cifras se rellena con ceros: 4 · 0.01 da 0.04.', { n: '4', k: -2, t: '4 · 0.01', r: '0.04' }, '$4 \\cdot 0.01 = 0.04$'],
          ], 'Multiplicar por 0.1, 0.01 o 0.001 corre el punto 1, 2 o 3 lugares a la izquierda.'),
        xpHaz('dibujo', 'Corre el punto para calcular $3.6 \\cdot 0.0001$.',
          { dib: (v, K) => coma({ n: '3.6', k: v.k, t: '3.6 · 0.00<tspan>01</tspan>' }, K), v: { k: 0 }, metas: { k: -4 }, alto: 176,
            manijas: [{ k: 'k', min: -5, max: 3, paso: 1, et: '← corre el punto →' }], pista: 'Cuenta las cifras que hay detrás del punto en el segundo número.' },
          'Cuatro cifras tras el punto: corre cuatro lugares y queda 0.00036.')],
      ],
      'Notación científica': [['Paso a paso: contar los lugares',
        mira('Para el **exponente** se cuentan los lugares que salta el punto hasta quedar tras la **primera cifra** que no es cero.',
          lugares, { d: '7140000', de: 7, p: 7, t: '7 140 000', r: '', s: '' }, 190, [
            ['La notación científica pide un número entre 1 y 10: aquí 7.14.', { s: 'el punto está al final' }],
            ['El punto salta desde el final hasta quedar justo después del 7.', { p: 1, s: '' }],
            ['Son seis saltos, así que 7 140 000 es 7.14 por 10 a la 6.', { r: '7.14 · 10⁶', s: 'grande: exponente positivo' }, '$7\\,140\\,000 = 7.14 \\cdot 10^6$'],
            ['Ahora uno pequeño: cero, punto, cuatro ceros y después 47.', { d: '0000047', de: 1, p: 1, t: '0.0000<tspan>47</tspan>', r: '', s: '' }],
            ['El punto salta a la derecha hasta quedar después del 4: cinco saltos.', { p: 6 }],
            ['Como el número es menor que 1, el exponente va negativo.', { r: '4.7 · 10⁻⁵', s: 'pequeño: exponente negativo' }, '$4.7 \\cdot 10^{-5}$'],
          ], 'Los saltos dan el exponente: positivo si el número es 10 o más, negativo si es menor que 1.'),
        xpHaz('dibujo', 'Escribe **92 000 000** en notación científica: mueve el exponente.',
          { dib: (v, K) => K.t(170, 34, '92 000 000', 'B') + K.t(170, 80, `9.2 · 10${SUP(ent(v.e))}`, 'B ta'),
            v: { e: 0 }, metas: { e: 7 }, alto: 160, manijas: [{ k: 'e', min: -9, max: 9, paso: 1, et: 'exponente' }], pista: 'Cuenta cuántas cifras quedan detrás del 9 cuando se escribe el número completo.' },
          'El punto salta 7 lugares: 9.2 · 10⁷.')],
      ],
      'Cuántas veces más': [['Paso a paso: tamaños muy pequeños',
        mira('Un plato pequeño mide unos **0.1 m** y un virus, unos $10^{-7}$ m. ¿Cuántas **veces** más ancho es el plato?',
          peldanos(-8, 0, -7, 'virus'), { k: 0, u: 0, t: 'cada marca es una potencia' }, 150, [
            ['0.1 es una décima de metro: en potencias se escribe 10 a la −1.', { t: 'plato: 10⁻¹ m' }, '$0.1 = 10^{-1}$'],
            ['El virus está en 10 a la −7, mucho más a la izquierda.', { u: 1, t: 'virus: 10⁻⁷ m' }],
            ['Cada salto de una marca a la siguiente multiplica por 10.', { k: 1, t: 'un salto: diez veces' }],
            ['Desde el −7 hasta el −1 hay que dar 6 saltos.', { k: 6, t: '6 saltos' }, '$-1 - (-7) = 6$'],
            ['Seis saltos son 10 a la 6: el plato es un millón de veces más ancho.', { t: '10⁶: un millón de veces' }, '$10^{-1} \\div 10^{-7} = 10^6$'],
          ], 'Pasa los dos tamaños a potencias de diez y cuenta los saltos desde el menor hasta el mayor.'),
        xpHaz('dibujo', 'Una uña mide **0.01 m** de ancho y un puente, **1 000 m** de largo. Salta desde la uña hasta el puente.',
          { dib: (v, K) => peldanos(-3, 5, -2, 'uña')({ k: v.k, u: 1, t: 'puente: 1 000 m' }, K), v: { k: 0 }, metas: { k: 5 }, alto: 200,
            manijas: [{ k: 'k', min: 0, max: 7, paso: 1, et: 'saltos de × 10' }], pista: 'Escribe 1 000 como potencia de diez y busca esa marca.' },
          '1 000 = 10³; de −2 a 3 hay 5 saltos: 100 000 veces.')],
      ],
      'Más difícil: operar en notación científica': [['Paso a paso: dividir y repartir',
        mira('Una fábrica tiene $8.4 \\cdot 10^7$ tornillos y los empaca en cajas de $2 \\cdot 10^4$. ¿Cuántas **cajas** salen?',
          tornillos, { f: 0, t: 'tornillos entre cajas', r: '' }, 232, [
            ['Repartir es dividir: cuántas veces cabe una caja en el total.', { f: 1 }],
            ['Primero los números solos: 8.4 entre 2 da 4.2.', { f: 2 }, '$8.4 \\div 2 = 4.2$'],
            ['Después las potencias: siete dieces arriba y cuatro abajo.', { r: '7 dieces y 4 dieces' }],
            ['Cuatro se cancelan con cuatro y quedan 3 dieces arriba.', { f: 3, r: '7 − 4 = 3' }, '$10^7 \\div 10^4 = 10^3$'],
            ['Se juntan las dos partes: 4.2 por mil son 4 200 cajas.', { f: 4, r: '' }, '$4.2 \\cdot 10^3 = 4\\,200$'],
          ], 'Al dividir: números entre números y, en las potencias de diez, se restan los exponentes.'),
        casillas('Calcula $(9 \\cdot 10^8) \\div (3 \\cdot 10^2)$ por partes.',
          [[T('los números'), '3'], [T('exponente de 10'), '6'], [T('resultado'), '3 000 000']], ['3', '6', '3 000 000', '10', '4', '30 000'],
          'Divide primero los dos números; luego resta los exponentes.', '9 ÷ 3 = 3 y 8 − 2 = 6: son 3 · 10⁶.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con las potencias de diez.',
          errores, cuatro([['10³ = 30', '10³ = 1 000'], ['10² · 10⁵ = 10¹⁰', '10² · 10⁵ = 10⁷'], ['0.06 = 6 · 10²', '0.06 = 6 · 10⁻²'], ['36 · 10⁴ es científica', '3.6 · 10⁵ sí lo es']]), 226, [
            ['Error 1: multiplicar 10 por el exponente. Se multiplican varios dieces.', { f1: 1 }],
            ['Error 2: multiplicar los exponentes. Al juntar dieces, se suman.', { f2: 1 }],
            ['Error 3: olvidar el menos. Un número menor que 1 lleva exponente negativo.', { f3: 1 }],
            ['Error 4: dejar 36 adelante. Debe ir un número entre 1 y 10.', { f4: 1 }],
            ['Al bajar 36 a 3.6 se divide entre 10, y el exponente sube uno.', { r: 'baja el número, sube el exponente' }, '$36 \\cdot 10^4 = 3.6 \\cdot 10^5$'],
          ], 'Cuenta dieces, revisa el signo del exponente y deja adelante un número entre 1 y 10.'),
        casillas('Escribe cada resultado.',
          [['$10^4 \\cdot 10^5$', '10⁹'], ['$10^9 \\div 10^3$', '10⁶'], ['$52 \\cdot 10^2$', '5.2 · 10³']], ['10⁹', '10⁶', '5.2 · 10³', '10²⁰', '10³', '5.2 · 10¹'],
          'Al multiplicar se suman, al dividir se restan. En la última, achica el número y compensa con el exponente.', '4 + 5 = 9, 9 − 3 = 6 y 52 · 10² = 5.2 · 10³.')],
      ],
    },
    practica: {
      'Paso a paso: la cadena que crece': ['crece-factor'],
      'Paso a paso: estimar redondeando': ['estima-diez'],
      'Paso a paso: por 0.1 y por 0.01': ['corre-coma'],
      'Paso a paso: contar los lugares': ['coma-cientifica'],
      'Paso a paso: tamaños muy pequeños': ['saltos-de-diez'],
      'Paso a paso: dividir y repartir': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Los ceros y los saltos del punto dan el exponente: se suman al multiplicar y se restan al dividir.',
  });

  // En una explicación detallada cada dibujo lleva una figura: a la cuenta de la explicación de siempre se le pone su recuadro.
  {
    const L = EXPLORA['icf-ma-potencias-2'], p = L.pasos.find(q => q.tipo === 'muestra' && L.caps[q.cap] === 'Más difícil: operar en notación científica');
    const cuenta = p.en.dib;
    p.en = { ...p.en, dib: (v, K) => K.r(30, 8, 280, 134, 'fn d', 10) + cuenta(v, K) };
  }

  // ================================================================================================= 3 · el plano cartesiano
  const U = 15, PX = x => 170 + x * U, PY = y => 105 - y * U;
  const red = K => {
    let h = '';
    for (let i = -6; i <= 6; i++) h += K.l(PX(i), PY(-6), PX(i), PY(6), i ? 'lr' : 'lm') + K.l(PX(-6), PY(i), PX(6), PY(i), i ? 'lr' : 'lm');
    for (const i of [-4, -2, 2, 4]) h += K.t(PX(i), PY(0) + 13, M(i), 's tm') + K.t(PX(0) - 5, PY(i) + 4, M(i), 's tm', 'end');
    return h + K.t(PX(6) + 5, PY(0) + 4, 'x', 's tm', 'start') + K.t(PX(0) + 9, PY(6) + 9, 'y', 's tm', 'start');
  };
  // Un punto con su rótulo corrido (dx, dy).
  const punto = (K, x, y, s = '', dx = 8, dy = -7, a = 'start', tono = 'fa') => K.c(PX(x), PY(y), 4.5, tono) + (s ? K.t(PX(x) + dx, PY(y) + dy, s, 's ta', a) : '');
  const poli = (K, ps, tono) => K.p(ps.map(([x, y]) => [PX(x), PY(y)]), tono);
  const mapa = (texto, pinta, metas, pista, idea) => xpHaz('dibujo', texto, { dib: (v, K) => red(K) + pinta(K), v: { x: 0, y: 0 }, metas, alto: 210, pista,
    lee: v => `$(${v.x}, ${v.y})$`,
    manijas: [{ k: ['x', 'y'], min: [-6, -6], max: [6, 6], paso: 1, r: 9, en: v => [PX(v.x), PY(v.y)], de: (a, b) => [(a - 170) / U, (105 - b) / U] }] }, idea);

  const conSigno = (v, K) => {
    const X = t => 142 + t * 20, Y = t => 90 - t * 17;
    let h = K.l(X(-6), 56, X(6), 56, 'lm');
    for (let t = -6; t <= 6; t++) h += K.l(X(t), t ? 52 : 46, X(t), t ? 60 : 66, 'lm') + (!t || (t > 0 ? v.d : v.i) > 0.5 ? K.t(X(t), 82, M(t), t ? 's tm' : 's') : '');
    h += K.f(v.m, K.c(X(-4), 56, 6, 'fA') + K.ar(X(0), 36, X(-4), 36, 'lg') + K.t(X(-2), 24, '4 pasos', 's tg'));
    let w = K.l(308, Y(4), 308, Y(-4), 'lm');
    for (let t = -4; t <= 4; t++) w += K.l(304, Y(t), 312, Y(t), 'lm') + (t % 2 ? '' : K.t(298, Y(t) + 4, M(t), 's tm', 'end'));
    return h + K.f(v.v, w) + K.f(v.p, caja(K, 82, 112, 120, 36, '(5, 1)', 'fa', 'b') + K.t(142, 172, 'un par de números', 's tm'));
  };
  const parque = (v, K) => red(K) + K.l(PX(0), PY(0), PX(v.x), PY(0), 'la gr') + K.l(PX(v.x), PY(0), PX(v.x), PY(v.y), 'la gr') + K.c(PX(0), PY(0), 3.5, 'fF') +
    punto(K, v.x, v.y, ent(v.y) === 4 ? '(−5, 4)' : '', 0, -10, 'middle', 'fA') + K.f(v.o, punto(K, 4, -5, '(4, −5)', 8, 10, 'start', 'fg'));
  const desliza = (v, K) => {
    const base = [[1, 3], [3, 3], [1, 5]], ahora = base.map(([x, y]) => [x + v.dx, y + v.dy]);
    return red(K) + poli(K, base, 'fn d') + poli(K, ahora, 'fa') + punto(K, ahora[0][0], ahora[0][1], 'A', -9, 15, 'middle', 'fA');
  };
  const espejo = (v, K) => red(K) + K.f(v.m, K.l(PX(-6), PY(0), PX(6), PY(0), 'lg gr')) + poli(K, [[5, -3], [2, -3], [5, -1]], 'fa') + punto(K, 5, -3, 'A (5, −3)', 8, 13) +
    K.f(v.d, K.l(PX(5), PY(-3), PX(5), PY(0), 'lf gr') + K.t(PX(5) + 9, PY(-1.5) + 4, '3', 's tf', 'start')) +
    K.f(v.r, poli(K, [[5, 3], [2, 3], [5, 1]], 'fg') + K.l(PX(5), PY(0), PX(5), PY(3), 'lf gr') + K.t(PX(5) + 9, PY(1.5) + 4, '3', 's tf', 'start') + punto(K, 5, 3, '(5, 3)', 8, -5, 'start', 'fg'));
  const esquinas = (v, K) => red(K) + K.pl([[4, -3], [4, 2], [-1, 2]].map(([x, y]) => [PX(x), PY(y)]), 'la gr') + punto(K, 4, -3, 'A', 10, 14) + punto(K, 4, 2, 'B', 10, -7) + punto(K, -1, 2, 'C', -10, -7, 'end') +
    K.f(v.b, K.ar(PX(4) + 7, PY(1.7), PX(4) + 7, PY(-2.7), 'lg') + K.t(PX(4) + 16, PY(-1.6), 'bajan 5', 's tg', 'start')) +
    K.f(v.c, K.ar(PX(-1), PY(2), PX(-1), PY(-3), 'lg gr')) + K.f(v.d, punto(K, -1, -3, 'D', -10, 15, 'end', 'fg')) + K.f(v.e, K.l(PX(4), PY(-3), PX(-1), PY(-3), 'lf gr'));
  const paradas = (v, K) => red(K) + punto(K, -2, -4, '(−2, −4)', -8, 4, 'end') + punto(K, -2, 2, '(−2, 2)', -8, -5, 'end') +
    (v.d > 0.1 ? K.l(PX(-2), PY(-4), PX(-2), PY(-4 + v.d), 'lg gr') + K.t(PX(-2) - 12, PY(-2.4), ent(v.d), 'b tg', 'end') : '');
  const terreno = (v, K) => red(K) + poli(K, [[-4, -1], [2, -1], [2, 4], [-4, 4]], 'fa') +
    K.f(v.l, K.l(PX(-4), PY(4), PX(2), PY(4), 'lg gr') + K.t(PX(-3), PY(4) - 7, 'largo: 6', 's tg')) +
    K.f(v.a, K.l(PX(-4), PY(-1), PX(-4), PY(4), 'lf gr') + K.t(PX(-4) - 7, PY(1.5) - 6, 'ancho: 5', 's tf', 'end')) +
    K.f(v.s, K.t(PX(-2), PY(2) + 5, '30', 'B'));

  xpDetalla('icf-ma-potencias-3', {
    antes: [
      ['Desde cero: la recta con signo',
        mira('Empecemos desde cero. En una **recta** cada número tiene su sitio. El **signo** dice hacia qué lado del cero está.',
          conSigno, { d: 0, i: 0, m: 0, v: 0, p: 0 }, 186, [
            ['El cero es el punto de partida: desde ahí se cuentan los pasos.', {}],
            ['A la derecha van los positivos: 1, 2, 3 y así sucesivamente.', { d: 1 }],
            ['A la izquierda van los negativos: llevan un signo menos delante.', { i: 1 }],
            ['El −4 está a cuatro pasos del cero, hacia la izquierda.', { m: 1 }],
            ['En una recta parada, los positivos suben y los negativos bajan.', { v: 1 }],
            ['Un par son dos números entre paréntesis, separados por una coma.', { p: 1 }],
          ], 'El número dice cuántos pasos y el signo hacia dónde: derecha o arriba si es positivo.'),
        xpHaz('dibujo', 'Un submarino se mueve **5 pasos a la izquierda** del cero. Arrastra el punto a su número.',
          { dib: (v, K) => { const X = t => 170 + t * 24; let h = K.l(X(-6), 56, X(6), 56, 'lm'); for (let t = -6; t <= 6; t++) h += K.l(X(t), t ? 50 : 42, X(t), t ? 62 : 70, 'lm') + K.t(X(t), 90, M(t), t ? 's tm' : 's'); return h; },
            v: { x: 0 }, metas: { x: -5 }, alto: 110, manijas: [{ k: 'x', min: -6, max: 6, paso: 1, r: 9, en: v => [170 + v.x * 24, 56], de: x => (x - 170) / 24 }], pista: 'Sal del cero y cuenta los pasos hacia el lado de los negativos.' },
          'Cinco pasos a la izquierda del cero es −5.')],
    ],
    luego: {
      'Desde cero: dos números para un lugar': [['Paso a paso: ubicar con signos',
        mira('Un parque está en **(−5, 4)** en el mapa de un barrio. Cada cuadro es una cuadra. Lleguemos desde el **origen**.',
          parque, { x: 0, y: 0, o: 0 }, 210, [
            ['El origen es el cruce de los dos ejes: el punto (0, 0).', {}, '$(0, 0)$'],
            ['El primer número es la x, −5: cinco cuadras a la izquierda.', { x: -5 }],
            ['El segundo es la y, 4: cuatro cuadras hacia arriba.', { y: 4 }, '$(-5, 4)$'],
            ['El parque quedó arriba y a la izquierda, porque x es negativa e y positiva.', {}],
            ['Cambiando el orden, (4, −5), se llega a un lugar muy distinto.', { o: 1 }, '$(4, -5) \\neq (-5, 4)$'],
          ], 'Sal del origen: primero de lado según la x y después arriba o abajo según la y.'),
        mapa('La piscina del barrio está en $(2, -5)$. Arrastra el punto hasta ella.', () => '', { x: 2, y: -5 },
          'El primer número se camina de lado; el segundo, de alto. Su signo dice hacia dónde.', '2 a la derecha y 5 hacia abajo.')]],
      'Moverse en el plano': [['Paso a paso: deslizar una figura',
        mira('**Trasladar** es deslizar una figura sin girarla. Este triángulo se mueve **4 a la izquierda** y **5 hacia abajo**.',
          desliza, { dx: 0, dy: 0 }, 210, [
            ['Una de sus puntas se llama A y está en (1, 3).', {}, '$A = (1, 3)$'],
            ['Todas las puntas harán el mismo camino. Seguimos solo la punta A.', {}],
            ['Primero de lado: a la x de A se le restan 4 y queda −3.', { dx: -4 }, '$1 - 4 = -3$'],
            ['Después de alto: a la y se le restan 5 y queda −2.', { dy: -5 }, '$3 - 5 = -2$'],
            ['A quedó en (−3, −2). La figura tiene la misma forma y tamaño.', {}, '$(-3, -2)$'],
            ['Ojo: los pasos se cuentan desde donde estaba A, no desde el origen.', {}],
          ], 'En una traslación los pasos se suman o se restan a la x y a la y del punto de partida.'),
        mapa('El triángulo se mueve **6 a la derecha** y **3 hacia arriba**. Arrastra el punto suelto adonde queda **A**.',
          K => poli(K, [[-4, -1], [-2, -1], [-4, 1]], 'fa') + punto(K, -4, -1, 'A', -9, 15, 'middle', 'fA'), { x: 2, y: 2 },
          'Empieza a contar en A, no en el cruce de los ejes. Primero de lado y luego de alto.', '−4 + 6 = 2 y −1 + 3 = 2.')]],
      'Signos y reflejos': [['Paso a paso: el espejo acostado',
        mira('**Reflejar** es copiar una figura al otro lado de una línea, como en un espejo. Aquí el espejo es el **eje x**.',
          espejo, { m: 0, d: 0, r: 0 }, 210, [
            ['El triángulo está debajo del eje x. Su punta A está en (5, −3).', {}],
            ['El espejo será la línea acostada, que es el eje x.', { m: 1 }],
            ['A está 3 cuadros por debajo del espejo.', { d: 1 }],
            ['Su reflejo queda 3 cuadros por encima, justo al frente: en (5, 3).', { r: 1 }, '$(5, -3) \\to (5, 3)$'],
            ['La x no cambió, sigue en 5. La y pasó de −3 a 3.', {}],
            ['Con el eje y de espejo pasa al revés: cambia la x y se queda la y.', {}],
          ], 'En el eje x se conserva la x y cambia el signo de la y; en el eje y, al contrario.'),
        mapa('Arrastra el punto suelto al **reflejo** de **A** en el **eje x**, la línea resaltada.',
          K => K.l(PX(-6), PY(0), PX(6), PY(0), 'lg gr') + punto(K, -5, -2, 'A', -9, 15, 'middle', 'fA'), { x: -5, y: 2 },
          'El reflejo queda al otro lado de la línea resaltada, a la misma distancia y justo al frente.', 'La x sigue en −5 y la y pasa de −2 a 2.')]],
      'Las esquinas de un rectángulo': [['Paso a paso: la cuarta esquina',
        mira('**A, B y C** son tres esquinas seguidas de un rectángulo. Busquemos la cuarta, **D**, copiando un lado.',
          esquinas, { b: 0, c: 0, d: 0, e: 0 }, 210, [
            ['A está en (4, −3), B en (4, 2) y C en (−1, 2).', {}],
            ['De B hasta A se bajan 5 cuadros, sin moverse de lado.', { b: 1 }, '$2 - 5 = -3$'],
            ['El lado de enfrente es igual: desde C también se bajan 5.', { c: 1 }],
            ['Bajando 5 desde (−1, 2) se llega a D, en (−1, −3).', { d: 1 }, '$D = (-1, -3)$'],
            ['Fíjate: D tiene la x de C y la y de A.', {}],
            ['Comprueba: de A a D se caminan 5 de lado, igual que de B a C.', { e: 1 }],
          ], 'Los lados opuestos de un rectángulo son iguales: repite desde C el camino de B a A.'),
        mapa('A, B y C son tres esquinas seguidas. Arrastra el punto a la **cuarta esquina**.',
          K => K.pl([[5, 4], [-2, 4], [-2, 1]].map(([x, y]) => [PX(x), PY(y)]), 'la gr') + punto(K, 5, 4, 'A', 8, -7) + punto(K, -2, 4, 'B', -9, -7, 'end') + punto(K, -2, 1, 'C', -9, 14, 'end'),
          { x: 5, y: 1 }, 'Mira cuánto se camina de B a A y haz ese mismo camino desde C.', 'De B a A se avanza 7 a la derecha; desde C se llega a (5, 1).')]],
      'Distancia en una misma línea': [['Paso a paso: cruzar el cero',
        mira('Dos paradas están en **(−2, −4)** y **(−2, 2)**. ¿Cuántas cuadras hay de una a otra?',
          paradas, { d: 0 }, 210, [
            ['Las dos tienen la misma x, −2: están en una misma línea parada.', {}],
            ['Solo cambia la y: una en −4, abajo, y la otra en 2, arriba.', {}],
            ['Desde −4 hasta el cero hay 4 cuadras.', { d: 4 }, '$4$'],
            ['Del cero hasta el 2 hay 2 cuadras más: en total son 6.', { d: 6 }, '$4 + 2 = 6$'],
            ['La cuenta corta es el mayor menos el menor: 2 − (−4).', {}, '$2 - (-4) = 6$'],
            ['Restar un negativo es sumar. Y una distancia nunca es negativa.', {}],
          ], 'Resta el número menor al mayor; si uno es negativo y el otro positivo, los dos tramos se suman.'),
        xpHaz('dibujo', 'Mide la distancia de $(-6, -3)$ a $(5, -3)$: alarga la cinta.',
          { dib: (v, K) => red(K) + (v.d > 0.1 ? K.l(PX(-6), PY(-3), PX(-6 + v.d), PY(-3), 'lg gr') : '') + punto(K, -6, -3, '(−6, −3)', 0, 19, 'middle'),
            v: { d: 0 }, metas: { d: 11 }, alto: 250, manijas: [{ k: 'd', min: 0, max: 12, paso: 1, et: 'largo de la cinta' }], pista: 'Cuenta desde un punto hasta el cero y suma lo que falta hasta el otro.' },
          '6 hasta el cero y 5 más: 5 − (−6) = 11.')]],
      'Más difícil: por las calles y a mitad de camino': [['Paso a paso: el área de un terreno',
        mira('Un terreno tiene esquinas en **(−4, −1)**, **(2, −1)**, **(2, 4)** y **(−4, 4)**, en metros. ¿Cuál es su área?',
          terreno, { l: 0, a: 0, s: 0 }, 210, [
            ['El área es cuántos cuadritos cubre: en un rectángulo, largo por ancho.', {}],
            ['El largo va de x = −4 a x = 2: son 4 más 2, o sea 6.', { l: 1 }, '$2 - (-4) = 6$'],
            ['El ancho va de y = −1 a y = 4: son 1 más 4, o sea 5.', { a: 1 }, '$4 - (-1) = 5$'],
            ['Se multiplican las dos medidas: 6 por 5 son 30 cuadritos.', { s: 1 }, '$6 \\cdot 5 = 30$'],
            ['Cada cuadrito mide 1 m de lado, así que son 30 metros cuadrados.', {}, '$30 \\text{ m}^2$'],
            ['Quien resta sin signos, 4 − 2, saca 2 y mide un lado equivocado.', {}],
          ], 'Halla cada lado restando las x o las y con su signo y después multiplica largo por ancho.'),
        casillas('Otro terreno: $(-1, -3)$, $(6, -3)$, $(6, 5)$ y $(-1, 5)$, en metros. Completa.',
          [[T('largo'), '7'], [T('ancho'), '8'], [T('área en m²'), '56']], ['7', '8', '56', '5', '2', '15'],
          'Para el largo mira las x; para el ancho, las y. Si un lado cruza el cero, suma los dos tramos.', '6 − (−1) = 7, 5 − (−3) = 8 y 7 · 8 = 56.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes en el plano.',
          errores, cuatro([['(5, 1): 5 hacia arriba', '(5, 1): 5 de lado'], ['de −3 a 2 hay 1', 'de −3 a 2 hay 5'], ['mover desde (0, 0)', 'mover desde el punto'], ['espejo x: cambia x', 'espejo x: cambia y']]), 226, [
            ['Error 1: leer el primer número como altura. El primero va de lado.', { f1: 1 }],
            ['Error 2: restar sin signos. Entre −3 y 2 se suman los dos tramos.', { f2: 1 }],
            ['Error 3: contar una traslación desde el origen. Se cuenta desde el punto.', { f3: 1 }],
            ['Error 4: en el espejo del eje x, la x se queda y cambia la y.', { f4: 1 }],
            ['Antes de responder, haz la caminata con el dedo: de lado y luego de alto.', { r: 'primero x, después y' }],
          ], 'Primero x y después y; los pasos se cuentan desde el punto y con su signo.'),
        casillas('Completa.',
          [[T('distancia de x = −5 a x = 1'), '6'], [T('reflejo de (6, 1) en el eje x'), '(6, −1)'], [T('(1, 1) sube 3'), '(1, 4)']], ['6', '(6, −1)', '(1, 4)', '4', '(−6, 1)', '(4, 1)'],
          'Suma los dos tramos si cruzas el cero; el eje x cambia la y; subir cambia la y.', '1 − (−5) = 6; el reflejo es (6, −1) y al subir queda (1, 4).')],
      ],
    },
    practica: {
      'Paso a paso: ubicar con signos': ['ubica-punto'],
      'Paso a paso: deslizar una figura': ['traslada-punto'],
      'Paso a paso: el espejo acostado': ['refleja-punto'],
      'Paso a paso: la cuarta esquina': ['cuarto-vertice'],
      'Paso a paso: cruzar el cero': ['mide-tramo'],
      'Paso a paso: el área de un terreno': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Cada punto es un par: x de lado, y de alto. Con eso se mueven, reflejan, miden y encierran figuras.',
  });
}
;
//#archivo js/explora-det-icf-ma-proporcion.js
// Lecciones muy detalladas del mundo «icf-ma-proporcion» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const dec = x => String(Math.round(x * 10) / 10);
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  // El rótulo de una casilla en TeX: el tanto por ciento, el «por» y el «entre» salen del texto.
  const tx = t => `$\\text{${t.replace(/%/g, '\\%').replace(/·/g, '}\\cdot\\text{').replace(/÷/g, '}\\div\\text{')}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([t, r]) => ({ tex: tx(t), r })), fichas, pista }, idea);
  const toca = (texto, opciones, bien, pista, idea) =>
    xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, opciones.length), meta: [bien], paras: opciones.map(o => [o]), pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Renglones de una solución: [rótulo, cuenta, color]; aparecen de a uno (f = cuántos se ven).
  const tablero = filas => (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.r(10, 32, 320, filas.length * 40 + 4, 'fn d', 10);
    filas.forEach(([rot, cuenta, tono], i) => {
      const y = 38 + i * 40;
      h += K.f(clip(v.f - i), caja(K, 16, y, 96, 32, rot, 'fc', 's') + caja(K, 118, y, 206, 32, cuenta, tono || 'fa'));
    });
    return h + K.t(170, filas.length * 40 + 60, v.r, 'tg');
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h;
  };
  // Dos filas de cantidades en columnas; las de arriba aparecen según f y las de abajo según g.
  const tabla = (nx, ny, xs, ys) => (v, K) => {
    const w = 244 / xs.length;
    let h = K.t(170, 22, v.t, 'ta') + K.t(44, 63, nx, 's ta') + K.t(44, 107, ny, 's tg');
    xs.forEach((a, i) => {
      const x = 88 + i * w;
      h += K.r(x + 2, 40, w - 4, 36, 'fc', 6) + K.r(x + 2, 84, w - 4, 36, 'fc', 6);
      h += K.f(clip(v.f - i), caja(K, x + 2, 40, w - 4, 36, a, 'fa')) + (v.f - i < 0.5 ? K.t(x + w / 2, 63, '?', 'tm') : '');
      h += K.f(clip(v.g - i), caja(K, x + 2, 84, w - 4, 36, ys[i], 'fg')) + (v.g - i < 0.5 ? K.t(x + w / 2, 107, '?', 'tm') : '');
    });
    return h + K.t(170, 148, v.r, '') + K.t(170, 174, v.s, 'tg');
  };

  // ============================================================================================ 1 · razones y escalas
  const platos = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    [60, 170, 280].forEach((x, i) => { h += K.c(x, 130, 42, 'fn') + K.t(x, 187, `plato ${i + 1}`, 's tm'); });
    for (let i = 0; i < 12; i++) {
      const m = clip(v.m * 12 - i), k = i % 3, j = Math.floor(i / 3);
      const x = K.lerp(44 + i * 23, [60, 170, 280][k] - 13 + (j % 2) * 26, m), y = K.lerp(56, 117 + Math.floor(j / 2) * 26, m);
      h += K.c(x, y, 9, 'fg');
    }
    for (let i = 0; i < 4; i++) h += K.f(v.q, K.r(33 + i * 69, 43, 68, 26, 'fn', 8));
    return h + K.t(170, 212, v.r, 'b tg');
  };
  const grupitos = (v, K) => {
    const g = ent(v.g);
    let h = K.t(20, 24, '12 fichas azules', 's ta', 'start') + K.t(20, 86, '18 fichas doradas', 's tg', 'start');
    [[12, 44, 'fA'], [18, 106, 'fG']].forEach(([n, y, tono]) => {
      for (let i = 0; i < n; i++) h += K.c(30 + i * 16, y, 6, tono);
      for (let k = 0; k < g; k++) h += K.r(22 + k * (n / g) * 16 + 1, y - 12, (n / g) * 16 - 2, 24, 'fn', 8);
    });
    return h + K.t(170, 150, v.r, 'b') + K.t(170, 178, v.s, 'tg');
  };
  const punto = (v, K) => {
    let h = K.t(170, 24, v.t, 'ta');
    const d = String(v.d);
    for (let i = 0; i < 6; i++) h += caja(K, 52 + i * 40, 48, 36, 44, d[i], 'fc', 'b');
    h += K.c(50 + v.p * 40, 100, 6, 'fF') + K.t(50 + v.p * 40, 122, 'punto', 's tf');
    return h + K.t(170, 152, v.r, 'b tg') + K.t(170, 178, v.s, 's tm');
  };
  const jarras = lista => (v, K) => {
    let h = '';
    lista.forEach(([a, b, corto, igual], i) => {
      const x = 10 + i * 66, alto = 90 * a / (a + b);
      let j = K.r(x, 42, 56, 90, 'fa', 6) + K.r(x, 132 - alto, 56, alto, 'fg', 4) + K.t(x + 28, 150, `${a} : ${b}`, 's');
      if (i === 0) j += K.t(x + 28, 28, 'modelo', 's ta');
      j += K.f(clip(v.s - i), K.t(x + 28, 168, `= ${corto}`, 's tg') + (i ? K.t(x + 28, 30, igual ? '✓' : '✗', igual ? 'b to' : 'b tf') : ''));
      h += K.f(clip(v.f - i), j);
    });
    return h + K.t(170, 196, v.r, 's');
  };
  // Barra de partes iguales repartida según la razón r: p = ya partida, k = ver lo que vale cada parte, g1…g3 = total de cada
  // dueño (q = mostrar «¿?» mientras no se sabe), c = cortes marcados.
  const reparto = (r, nombres, vale) => (v, K) => {
    const n = r.reduce((a, b) => a + b, 0), w = 300 / n;
    let h = K.t(170, 16, v.t, 'ta'), acum = 0;
    if (v.p < 0.5) h += K.r(20, 48, 300, 40, 'fc', 5) + K.t(170, 73, v.todo, 'b');
    r.forEach((q, i) => {
      const x = 20 + acum * w, tono = ['fa', 'fg', 'ff'][i], cls = ['ta', 'tg', 'tf'][i], medio = x + q * w / 2;
      if (v.p > 0.5) {
        for (let j = 0; j < q; j++) h += K.r(x + j * w + 1, 48, w - 2, 40, tono, 3) + K.f(v.k, K.t(x + (j + 0.5) * w, 73, String(vale), 's'));
        h += K.l(x + 3, 98, x + q * w - 3, 98, ['la', 'lg', 'lf'][i]) + K.t(medio, 116, nombres[i], `s ${cls}`);
        const f = v[`g${i + 1}`] || 0;
        h += K.f(f, K.t(medio, 140, String(q * vale), `b ${cls}`)) + (f < 0.5 && v.q > 0.5 ? K.t(medio, 140, '¿?', 'tm') : '');
      }
      acum += q;
      if (i < r.length - 1) h += K.f(clip((v.c || 0) - i), K.l(20 + acum * w, 40, 20 + acum * w, 96, 'lf gr') + K.t(20 + acum * w, 36, `corte ${acum * vale}`, 's tf'));
    });
    return h + K.t(170, 170, v.r, 'tg');
  };
  const mapa = (v, K) => {
    let h = K.t(170, 18, v.t, 'ta') + K.r(20, 28, 300, 52, 'fc', 8) + K.l(60, 52, 280, 52, 'lg gr') + K.c(60, 52, 7, 'fA') + K.c(280, 52, 7, 'fG') + K.t(170, 71, '8 cm en el mapa', 's');
    [[v.a, 'fa'], [v.b, 'fg'], [v.c, 'fo']].forEach(([s, tono], i) => { h += K.f(clip(v.f - i), caja(K, 30, 90 + i * 38, 280, 31, s, tono)); });
    return h + K.t(170, 226, v.r, 's tm');
  };

  xpDetalla('icf-ma-proporcion-1', {
    antes: [
      ['Desde cero: repartir y dividir',
        mira('Empecemos desde cero. **Dividir** es repartir en partes iguales. Su signo es ÷ y se lee «entre» o «dividido».',
          platos, { m: 0, q: 0, t: '12 empanadas', r: '' }, 222, [
            ['Hay 12 empanadas y tres platos. Queremos que a cada plato le toque lo mismo.', {}],
            ['Se van poniendo de a una, un plato tras otro, hasta que no quede ninguna.', { m: 1, t: 'repartir en 3 platos' }],
            ['Cada plato recibe 4. Eso se escribe 12 ÷ 3 = 4.', { r: '12 ÷ 3 = 4' }, '$12 \\div 3 = 4$'],
            ['Se comprueba con «por», el signo ·: 3 platos de 4 son 12.', { r: '3 · 4 = 12' }, '$3 \\cdot 4 = 12$'],
            ['Dividir también pregunta cuántas veces cabe. En 12 caben cuatro grupos de 3.', { m: 0, q: 1, t: '¿cuántas veces cabe 3?', r: '4 veces' }],
          ], 'Dividir es repartir en partes iguales o contar cuántas veces cabe un número en otro.'),
        casillas('Hay 30 colores para repartir por igual entre 5 niños. Completa las dos cuentas.',
          [['colores para cada niño', '6'], ['los 5 niños juntan', '30']], ['6', '30', '25', '35', '5'],
          'Busca el número que, repetido 5 veces, llega a 30.', '30 ÷ 5 = 6, y se comprueba con 5 · 6 = 30.')],
      ['Grupos iguales con dos colores',
        mira('Con **dos** cantidades se pueden armar grupos iguales. El signo **:** las escribe juntas y se lee «a».',
          grupitos, { g: 0, r: '12 : 18', s: 'se lee «12 a 18»' }, 192, [
            ['Tienes 12 fichas azules y 18 doradas. Se escribe 12 : 18, en ese orden.', {}, '$12 : 18$'],
            ['Armemos 2 grupos iguales: cada uno lleva 6 azules y 9 doradas.', { g: 2, r: '6 : 9', s: 'dos grupos iguales' }, '$12 \\div 2 = 6$'],
            ['Con 6 grupos, en cada uno quedan 2 azules y 3 doradas.', { g: 6, r: '2 : 3', s: 'seis grupos iguales' }, '$18 \\div 6 = 3$'],
            ['Quiere decir lo mismo: por cada 2 azules hay 3 doradas.', { s: 'por cada 2 azules, 3 doradas' }, '$12 : 18 = 2 : 3$'],
            ['Eso es simplificar: dividir los dos números entre el mismo número.', { s: 'simplificar: dividir los dos' }],
            ['Como 2 y 3 ya no se dividen entre un mismo número, ahí se para.', { s: '2 : 3 es la forma más corta' }],
          ], 'Simplificar es dividir los dos números entre el mismo, hasta que no se pueda más.'),
        casillas('Simplifica cada pareja hasta la forma más corta.',
          [['20 : 35', '4 : 7'], ['21 : 14', '3 : 2'], ['16 : 4', '4 : 1']], ['4 : 7', '3 : 2', '4 : 1', '1 : 4', '7 : 4'],
          'Divide los dos entre el número más grande que sirva a ambos. No cambies el orden.', '20 : 35 entre 5, 21 : 14 entre 7 y 16 : 4 entre 4.')],
    ],
    previo: {
      'Desde cero: unidades de medida': [['Por 10, por 100 y por 1 000',
        mira('Antes de cambiar medidas: multiplicar por **10, 100 o 1 000** mueve el punto, que separa los enteros de los pedazos.',
          punto, { d: '004200', p: 3, t: 'el número 4.2', r: '4.2', s: 'los ceros de las puntas no cambian nada' }, 190, [
            ['En 4.2 hay 4 enteros y 2 décimas. Los ceros de las puntas sobran.', {}, '$4.2$'],
            ['Por 10, el punto pasa un lugar a la derecha: 42.', { p: 4, t: '4.2 · 10', r: '42', s: '' }, '$4.2 \\cdot 10 = 42$'],
            ['Por 100 son dos lugares, tantos como ceros: 420.', { p: 5, t: '4.2 · 100', r: '420' }, '$4.2 \\cdot 100 = 420$'],
            ['Dividir hace lo contrario. Miremos 6 700, con el punto al final.', { d: '006700', p: 6, t: 'el número 6 700', r: '6 700' }],
            ['Entre 100 el punto pasa dos lugares a la izquierda: 67.', { p: 4, t: '6 700 ÷ 100', r: '67' }, '$6\\,700 \\div 100 = 67$'],
            ['Entre 1 000 son tres lugares: queda 6.7.', { p: 3, t: '6 700 ÷ 1 000', r: '6.7' }, '$6\\,700 \\div 1\\,000 = 6.7$'],
          ], 'Multiplicar mueve el punto a la derecha y dividir, a la izquierda: tantos lugares como ceros.'),
        casillas('Mueve el punto y escribe cada resultado.',
          [['7.4 · 100', '740'], ['930 ÷ 100', '9.3'], ['5 100 ÷ 1 000', '5.1']], ['740', '74', '9.3', '93', '5.1', '51'],
          'Cuenta los ceros y decide hacia qué lado va el punto.', '7.4 · 100 = 740, 930 ÷ 100 = 9.3 y 5 100 ÷ 1 000 = 5.1.')]],
    },
    luego: {
      'Comparar dividiendo': [['Paso a paso: ¿saben igual?',
        mira('Una pintura lleva **6** de amarillo por **8** de azul. ¿Qué tarros dan el **mismo color**? Se simplifica y se compara.',
          jarras([[6, 8, '3 : 4', true], [9, 12, '3 : 4', true], [15, 20, '3 : 4', true], [7, 9, '7 : 9', false], [8, 6, '4 : 3', false]]),
          { f: 1, s: 0, r: 'primero amarillo, después azul' }, 208, [
            ['El modelo es 6 : 8. Dividiendo los dos entre 2 queda 3 : 4.', { s: 1 }, '$6 : 8 = 3 : 4$'],
            ['En 9 : 12 se divide entre 3 y sale 3 : 4. Mismo color.', { f: 2, s: 2 }, '$9 : 12 = 3 : 4$'],
            ['En 15 : 20 se divide entre 5. También es 3 : 4.', { f: 3, s: 3 }, '$15 : 20 = 3 : 4$'],
            ['7 : 9 es el modelo con 1 más en cada uno. El signo ≠ se lee «no es igual».', { f: 4, s: 4, r: 'sumar lo mismo cambia el color' }, '$7 : 9 \\ne 3 : 4$'],
            ['8 : 6 usa los mismos números al revés: da 4 : 3, otro color.', { f: 5, s: 5, r: 'el orden importa' }, '$8 : 6 = 4 : 3$'],
            ['Revisa todos los tarros: solo sirven los que dan 3 : 4.', { r: 'iguales: los que dan 3 : 4' }],
          ], 'Dos mezclas quedan iguales si al simplificarlas dan la misma razón y en el mismo orden.'),
        toca('Una mezcla va en razón **10 : 4**. Toca la que queda **igual**.', ['15 : 6', '12 : 6', '4 : 10', '13 : 7'], 0,
          'Simplifica el modelo y después cada opción. Cuida el orden.', '10 : 4 es 5 : 2, y 15 : 6 entre 3 también es 5 : 2.')]],
      'Partes iguales': [['Paso a paso: una mezcla completa',
        mira('Ahora piden una cantidad **total**. Una masa lleva **7** tazas de harina por cada **2** de azúcar y se necesitan **45** tazas.',
          reparto([7, 2], ['harina', 'azúcar'], 5), { p: 0, k: 0, g1: 0, g2: 0, q: 1, c: 0, t: '45 tazas en razón 7 : 2', todo: '45 tazas', r: '' }, 182, [
            ['El total es todo junto: harina más azúcar suman 45 tazas.', { r: 'total: 45' }],
            ['Un grupo tiene 7 y 2: son 9 partes iguales.', { p: 1, r: '7 + 2 = 9 partes' }, '$7 + 2 = 9$'],
            ['Las 45 tazas se reparten entre las 9 partes: cada una vale 5.', { k: 1, r: '45 ÷ 9 = 5' }, '$45 \\div 9 = 5$'],
            ['La harina tiene 7 partes: 7 · 5 son 35 tazas.', { g1: 1, r: '7 · 5 = 35' }, '$7 \\cdot 5 = 35$'],
            ['El azúcar tiene 2 partes: 2 · 5 son 10 tazas.', { g2: 1, r: '2 · 5 = 10' }, '$2 \\cdot 5 = 10$'],
            ['Comprueba: 35 y 10 suman 45. Si no diera el total, algo falló.', { r: '35 + 10 = 45' }, '$35 + 10 = 45$'],
          ], 'Suma los números de la razón, divide el total entre esa suma y multiplica por cada número.'),
        casillas('Una limonada lleva **6** vasos de agua por cada **5** de jugo y hacen falta **55** vasos.',
          [['partes iguales', '11'], ['vasos en una parte', '5'], ['vasos de agua', '30'], ['vasos de jugo', '25']], ['11', '5', '30', '25', '6', '9'],
          'Primero junta las partes. Después reparte los 55 vasos.', '6 + 5 = 11 partes de 5: 30 de agua y 25 de jugo.')],
      ['Paso a paso: tres partes y dos cortes',
        mira('Con **tres** partes es igual. Se reparten **90** minutos de radio en razón **2 : 3 : 4** y se marcan **dos cortes**.',
          reparto([2, 3, 4], ['música', 'noticias', 'charla'], 10), { p: 0, k: 0, g1: 0, g2: 0, g3: 0, q: 0, c: 0, t: '90 minutos en razón 2 : 3 : 4', todo: '90 minutos', r: '' }, 182, [
            ['La barra es todo el tiempo. Con 2 : 3 : 4 hay 9 partes.', { p: 1, r: '2 + 3 + 4 = 9' }, '$2 + 3 + 4 = 9$'],
            ['Cada parte vale 90 entre 9: son 10 minutos.', { k: 1, r: '90 ÷ 9 = 10' }, '$90 \\div 9 = 10$'],
            ['Los tres tramos miden 20, 30 y 40 minutos, en ese orden.', { g1: 1, g2: 1, g3: 1, r: 'tramos: 20, 30 y 40' }],
            ['Un corte es el punto donde acaba un tramo. El primero va en 20.', { c: 1, r: 'primer corte: 20' }],
            ['El segundo se cuenta desde el comienzo: 20 más 30 da 50.', { c: 2, r: '20 + 30 = 50' }, '$20 + 30 = 50$'],
            ['No va en 30. Y del 50 al 90 quedan los 40 del último.', { r: '90 − 50 = 40' }, '$90 - 50 = 40$'],
          ], 'Los cortes se miden desde el comienzo: el segundo es la suma de los dos primeros tramos.'),
        casillas('Se reparten **70** kilómetros de una carrera en razón **3 : 1 : 3**.',
          [['una parte', '10'], ['primer corte', '30'], ['segundo corte', '40']], ['10', '30', '40', '70', '7'],
          'Cuenta las partes. El segundo corte incluye lo que va antes de él.', '70 ÷ 7 = 10: tramos 30, 10 y 30; cortes en 30 y 40.')],
      ['Paso a paso: partir de una parte',
        mira('A veces no dan el total sino **lo de una persona**. Tres hermanas ahorran en razón **5 : 2 : 3** y Bea puso **14** mil.',
          reparto([5, 2, 3], ['Ana', 'Bea', 'Cami'], 7), { p: 1, k: 0, g1: 0, g2: 0, g3: 0, q: 1, c: 0, t: 'Ana, Bea y Cami: 5 : 2 : 3', todo: '', r: '' }, 182, [
            ['El orden manda: a Ana le tocan 5 partes, a Bea 2 y a Cami 3.', {}],
            ['Los 14 mil de Bea son solo sus 2 partes.', { g2: 1, r: 'Bea: 2 partes = 14' }],
            ['Por eso se divide entre 2, no entre 10. Cada parte vale 7.', { k: 1, r: '14 ÷ 2 = 7' }, '$14 \\div 2 = 7$'],
            ['Con el valor de una parte salen las demás. Ana: 5 · 7 = 35.', { g1: 1, r: '5 · 7 = 35' }, '$5 \\cdot 7 = 35$'],
            ['Cami: 3 · 7 = 21 mil pesos.', { g3: 1, r: '3 · 7 = 21' }, '$3 \\cdot 7 = 21$'],
            ['El total es la suma de las tres: 70 mil.', { r: '35 + 14 + 21 = 70' }, '$35 + 14 + 21 = 70$'],
          ], 'Si dan lo de uno, divídelo entre SU número de la razón; así sale cuánto vale una parte.'),
        casillas('Dani, Eli y Fer aportan en razón **2 : 3 : 4**. **Fer** puso **20** mil.',
          [['una parte', '5'], ['puso Dani', '10'], ['puso Eli', '15'], ['total', '45']], ['5', '10', '15', '45', '20', '9'],
          'Fer es la tercera persona: mira cuántas partes le tocan.', '20 ÷ 4 = 5: Dani 10, Eli 15 y en total 45 mil.')]],
      'La escala': [['Paso a paso: del mapa a los kilómetros',
        mira('Un mapa está a escala **1 : 25 000** y dos pueblos quedan a **8 cm**. Vamos de centímetros a kilómetros en tres pasos.',
          mapa, { f: 0, t: 'escala 1 : 25 000', a: '8 · 25 000 = 200 000 cm', b: '200 000 ÷ 100 = 2 000 m', c: '2 000 ÷ 1 000 = 2 km', r: '' }, 236, [
            ['1 : 25 000 dice que 1 cm del mapa son 25 000 cm de verdad.', { r: '1 cm → 25 000 cm' }],
            ['Son 8 cm, así que se repite 8 veces: 200 000 cm.', { f: 1, r: 'paso 1: multiplicar' }, '$8 \\cdot 25\\,000 = 200\\,000$'],
            ['Cada 100 cm hacen 1 metro. Se divide entre 100.', { f: 2, r: 'paso 2: a metros' }, '$200\\,000 \\div 100 = 2\\,000$'],
            ['Cada 1 000 metros hacen 1 kilómetro. Se divide entre 1 000.', { f: 3, r: 'paso 3: a kilómetros' }, '$2\\,000 \\div 1\\,000 = 2$'],
            ['La distancia real es 2 km. La flecha → quiere decir «equivale a».', { r: '8 cm → 2 km' }],
          ], 'Multiplica los centímetros por la escala, divide entre 100 para metros y entre 1 000 para kilómetros.'),
        casillas('Escala **1 : 40 000**. En el mapa hay **9 cm** entre dos fincas.',
          [['centímetros reales', '360 000'], ['metros', '3 600'], ['kilómetros', '3.6']], ['360 000', '36 000', '3 600', '360', '3.6', '36'],
          'Primero multiplica. Después divide dos veces, una por cada cambio de unidad.', '9 · 40 000 = 360 000 cm, que son 3 600 m o 3.6 km.')]],
      'Más difícil: la parte y el total': [['Paso a paso: escribir la solución',
        mira('Un reparto se puede **escribir en cuatro renglones**. Una pintura mezcla rojo y blanco en razón **4 : 5**: se quieren **63** litros.',
          tablero([['partes', '4 + 5 = 9'], ['una parte', '63 ÷ 9 = 7'], ['rojo', '4 · 7 = 28', 'ff'], ['blanco', '5 · 7 = 35', 'fg']]),
          { f: 0, t: 'rojo : blanco = 4 : 5, 63 litros', r: '' }, 232, [
            ['Primer renglón: cuántas partes iguales hay en total.', { f: 1 }, '$4 + 5 = 9$'],
            ['Segundo renglón: cuántos litros vale cada parte.', { f: 2 }, '$63 \\div 9 = 7$'],
            ['Tercer renglón: el rojo tiene 4 partes de 7 litros.', { f: 3 }, '$4 \\cdot 7 = 28$'],
            ['Cuarto renglón: el blanco tiene 5 partes de 7 litros.', { f: 4 }, '$5 \\cdot 7 = 35$'],
            ['Cada renglón usa uno anterior. Al final comprueba que la suma dé el total.', { r: '28 + 35 = 63' }, '$28 + 35 = 63$'],
          ], 'Orden fijo: contar partes, hallar una parte y multiplicar por lo de cada color.'),
        casillas('Naranja y verde van en razón **5 : 3** y se quieren **48** litros. Llena los renglones.',
          [['partes en total', '8'], ['una parte', '6'], ['naranja', '30'], ['verde', '18']], ['8', '6', '30', '18', '15', '16'],
          'Sigue el mismo orden de los cuatro renglones.', '5 + 3 = 8; 48 ÷ 8 = 6; naranja 30 y verde 18.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con razones y escalas. Revisa cada uno antes de seguir.',
          errores, { m1: '2 : 5 igual a 3 : 6', b1: '2 : 5 igual a 4 : 10', f1: 0, m2: '42 en 2 : 5, ÷ 2', b2: '42 en 2 : 5, ÷ 7', f2: 0, m3: '500 cm son 50 m', b3: '500 cm son 5 m', f3: 0, m4: 'escala: 3 + 200', b4: 'escala: 3 · 200', f4: 0 }, 196, [
            ['Error 1: sumar lo mismo a los dos. La razón se conserva al multiplicar.', { f1: 1 }, '$2 : 5 = 4 : 10$'],
            ['Error 2: dividir el total entre un solo número de la razón.', { f2: 1 }],
            ['Con 2 : 5 hay 7 partes, así que 42 se divide entre 7.', {}, '$42 \\div 7 = 6$'],
            ['Error 3: pasar mal de centímetros a metros. Se divide entre 100.', { f3: 1 }, '$500 \\div 100 = 5$'],
            ['Error 4: sumar la escala. En escala 1 : 200 cada centímetro se multiplica.', { f4: 1 }, '$3 \\cdot 200 = 600$'],
            ['Un truco: el resultado debe tener sentido. Una sala no mide kilómetros.', {}],
          ], 'Multiplica para conservar la razón, divide entre todas las partes y revisa las unidades.'),
        casillas('Resuelve sin caer en las trampas.',
          [['partes en 4 : 7', '11'], ['900 cm en metros', '9'], ['plano 1 : 100, 6 cm, en metros', '6']], ['11', '7', '9', '90', '6', '600'],
          'Para las partes, suma. Para las unidades, divide entre 100.', '4 + 7 = 11; 900 cm = 9 m; 6 · 100 = 600 cm = 6 m.')]],
    },
    practica: {
      'Paso a paso: ¿saben igual?': ['mismo-sabor'],
      'Paso a paso: una mezcla completa': ['mezcla-total'],
      'Paso a paso: tres partes y dos cortes': ['corta-reparto'],
      'Paso a paso: partir de una parte': ['una-parte'],
      'Paso a paso: del mapa a los kilómetros': ['escala-real'],
      'Paso a paso: escribir la solución': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Dividir y simplificar, comparar mezclas, repartir en partes, usar escalas y revisar unidades.',
  });

  // ============================================================================================ 2 · porcentajes y cambios
  const rejillaCien = (v, K) => {
    const k = ent(v.k);
    let h = '';
    for (let i = 0; i < 100; i++) h += K.r(16 + (i % 10) * 15, 14 + Math.floor(i / 10) * 15, 13, 13, i < k ? 'fA' : 'fc', 2);
    return h + K.t(250, 44, v.a, 'B ta') + K.t(250, 92, v.b, 'b') + K.t(250, 134, v.c, 's tg') + K.t(170, 190, v.r, 'tg');
  };
  // ¿Cuántas veces cabe? Tres enteros; p = ver cada uno partido en medios.
  const medios = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    for (let i = 0; i < 3; i++) {
      const x = 20 + i * 103;
      h += K.r(x, 40, 94, 38, 'fa', 5) + K.t(x + 47, 98, 'un entero', 's tm');
      if (v.p > 0.5) h += K.l(x + 47, 40, x + 47, 78, 'lg gr') + K.t(x + 24, 64, '0.5', 's') + K.t(x + 71, 64, '0.5', 's');
    }
    return h + caja(K, 30, 112, 280, 32, v.a, 'fc') + K.t(170, 172, v.r, 'tg');
  };
  // Barra del total partida en n trozos; k = porcentaje pintado; u = ver cuánto vale cada trozo.
  const tramos = (total, n) => (v, K) => {
    const w = 300 / n, k = Math.max(0, Math.min(100, v.k));
    let h = K.t(170, 24, v.t, 'ta') + K.r(20, 48, 300, 44, 'fc', 3) + K.r(20, 48, 3 * k, 44, 'fa', 3);
    for (let i = 1; i < n; i++) h += K.l(20 + i * w, 48, 20 + i * w, 92, 'lm');
    for (let i = 0; i < n; i++) h += K.f(v.u, K.t(20 + (i + 0.5) * w, 75, String(total / n), 's'));
    h += K.t(20, 112, '0 %', 's tm', 'start') + K.t(320, 112, '100 %', 's tm', 'end');
    return h + K.t(170, 140, v.r1, 'b') + K.t(170, 168, v.r2, 'tg');
  };
  const piezas = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta') + K.t(34, 62, '10 %', 's ta') + K.t(34, 122, '1 %', 's tg');
    for (let i = 0; i < 2; i++) h += K.r(66 + i * 92, 40, 82, 36, 'fn d', 8) + K.f(clip(v.a - i), caja(K, 66 + i * 92, 40, 82, 36, '70', 'fa', 'b'));
    for (let i = 0; i < 4; i++) h += K.r(66 + i * 66, 102, 56, 32, 'fn d', 8) + K.f(clip(v.b - i), caja(K, 66 + i * 66, 102, 56, 32, '7', 'fg'));
    return h + K.t(170, 164, v.r1, 'b') + K.t(170, 190, v.r2, 'tg');
  };
  const dosPrecios = (v, K) => {
    const s = v.s || 1.5;
    let h = K.t(170, 22, v.t, 'ta') + K.t(56, 59, 'antes', 's tm', 'end') + K.t(56, 107, 'ahora', 's tm', 'end');
    h += K.r(64, 40, v.a * s, 30, 'fa', 4) + K.t(72 + v.a * s, 60, String(ent(v.a)), '', 'start');
    h += K.r(64, 88, v.b * s, 30, 'fg', 4) + K.t(72 + v.b * s, 108, String(ent(v.b)), '', 'start');
    h += K.l(64 + v.a * s, 34, 64 + v.a * s, v.b < v.a ? 84 : 124, 'lm d');
    return h + K.t(170, 148, v.r1, 'b') + K.t(170, 176, v.r2, 'tg');
  };

  xpDetalla('icf-ma-proporcion-2', {
    antes: [
      ['Desde cero: partir en cien partes',
        mira('Empecemos desde cero. Un cuadrado partido en **100** cuadritos iguales. «**Por ciento**», signo **%**, quiere decir de cada cien.',
          rejillaCien, { k: 0, a: '', b: '', c: '', r: 'el cuadrado entero: 100 cuadritos' }, 204, [
            ['El cuadrado completo es el total. Pintarlo todo es el 100 %.', { k: 100, a: '100 %', b: '1', c: 'todo' }, '$100\\,\\% = 1$'],
            ['Si pintas 7 cuadritos de los 100, pintaste el 7 %.', { k: 7, a: '7 %', b: '0.07', c: '7 de 100', r: '7 de cada 100' }, '$7\\,\\% = \\tfrac{7}{100}$'],
            ['7/100 se lee «7 de 100»: arriba las partes tomadas y abajo, en cuántas se partió.', {}, '$\\tfrac{7}{100}$'],
            ['Como fracción es 7/100. Como decimal, 0.07: siete centésimas.', { r: '7/100 = 0.07' }, '$\\tfrac{7}{100} = 0.07$'],
            ['La mitad son 50 cuadritos: el 50 % es lo mismo que 1/2.', { k: 50, a: '50 %', b: '1/2', c: '0.50', r: '50/100 = 1/2' }, '$50\\,\\% = \\tfrac{1}{2}$'],
            ['Para simplificar 20/100 divide arriba y abajo entre 20: queda 1/5.', { k: 20, a: '20 %', b: '1/5', c: '0.20', r: '20/100 = 1/5' }, '$\\tfrac{20}{100} = \\tfrac{1}{5}$'],
          ], 'Un porcentaje dice cuántas partes de cien: es una fracción sobre 100 y también un decimal.'),
        casillas('Escribe cada porcentaje de la otra forma que se pide.',
          [['9 % como decimal', '0.09'], ['75 % como fracción', '3/4'], ['60 % como decimal', '0.60']], ['0.09', '0.9', '3/4', '7/5', '0.60', '6.0'],
          'Escribe primero el porcentaje sobre 100. Para la fracción, divide arriba y abajo.', '9/100 = 0.09, 75/100 = 3/4 y 60/100 = 0.60.')],
    ],
    previo: {
      'Del pedazo al total': [['Antes: dividir entre un decimal',
        mira('Pronto habrá que dividir entre un número con punto. Primero la idea: **¿cuántas veces cabe?**',
          medios, { p: 0, t: '3 ÷ 0.5', a: '¿cuántos 0.5 caben en 3?', r: '' }, 188, [
            ['El número 0.5 es medio entero. Preguntamos cuántos medios caben en 3.', {}],
            ['Cada entero tiene 2 medios, así que en 3 caben 6.', { p: 1, a: '3 ÷ 0.5 = 6', r: 'el resultado es mayor que 3' }, '$3 \\div 0.5 = 6$'],
            ['Truco: multiplica los dos números por 10. El resultado no cambia.', { a: '30 ÷ 5 = 6', r: 'ya no hay punto' }, '$30 \\div 5 = 6$'],
            ['Con dos cifras tras el punto se multiplica por 100. Mira 8 ÷ 0.25.', { a: '8 ÷ 0.25 = 800 ÷ 25', r: 'los dos por 100' }, '$8 \\div 0.25 = 800 \\div 25$'],
            ['800 ÷ 25 es 32, porque 32 · 25 vuelve a dar 800.', { a: '800 ÷ 25 = 32', r: '32 · 25 = 800' }, '$800 \\div 25 = 32$'],
          ], 'Para dividir entre un decimal, multiplica los dos números por 10 o por 100 hasta quitar el punto.'),
        casillas('Quita el punto y divide.',
          [['12 ÷ 0.4', '30'], ['7 ÷ 0.35', '20']], ['30', '3', '20', '2', '48'],
          'Multiplica los dos números por 10 o por 100, según las cifras tras el punto.', '120 ÷ 4 = 30 y 700 ÷ 35 = 20.')]],
      'Los cambios multiplican': [['Un cambio es un factor',
        mira('Un **factor** es un número que multiplica. Todo aumento o descuento se puede escribir como **un solo factor**.',
          dosPrecios, { a: 50, b: 50, t: 'un precio de 50 mil', r1: '', r2: '' }, 190, [
            ['El precio de antes es el 100 %, o sea el factor 1.', { r1: '100 % → 1' }],
            ['Si sube 30 %, pagas 130 %: el factor es 1.30.', { b: 65, t: 'sube 30 %', r1: '130 % → 1.30' }, '$100\\,\\% + 30\\,\\% = 130\\,\\%$'],
            ['Para 50 · 1.3 haz 50 · 13 = 650 y divide entre 10: son 65.', { r1: '50 · 13 = 650', r2: '650 ÷ 10 = 65' }, '$50 \\cdot 1.3 = 65$'],
            ['Si baja 30 %, pagas 70 %: el factor es 0.70.', { b: 35, t: 'baja 30 %', r1: '70 % → 0.70', r2: '' }, '$100\\,\\% - 30\\,\\% = 70\\,\\%$'],
            ['Entonces 50 · 0.7: haz 50 · 7 = 350 y divide entre 10.', { r1: '50 · 7 = 350', r2: '350 ÷ 10 = 35' }, '$50 \\cdot 0.7 = 35$'],
          ], 'Si sube, el factor es 1 más el porcentaje en decimal; si baja, 1 menos ese decimal.'),
        casillas('Escribe el factor que corresponde a cada cambio.',
          [['sube 8 %', '1.08'], ['baja 40 %', '0.60'], ['sube 55 %', '1.55']], ['1.08', '1.8', '0.60', '1.40', '1.55', '0.55'],
          'Piensa qué porcentaje del precio de antes terminas pagando.', '108 %, 60 % y 155 % se escriben 1.08, 0.60 y 1.55.')],
      ['Paso a paso: un precio que sube',
        mira('Una chaqueta de **60** mil **sube 15 %**. Hallemos hasta dónde se estira la barra del precio nuevo.',
          dosPrecios, { a: 60, b: 60, t: '60 mil, sube 15 %', r1: '', r2: '' }, 190, [
            ['El 10 % de 60 es 60 ÷ 10: son 6 mil.', { r1: '10 % de 60 = 6' }, '$60 \\div 10 = 6$'],
            ['El 5 % es la mitad de eso: 3 mil.', { r1: '5 % de 60 = 3' }, '$6 \\div 2 = 3$'],
            ['El 15 % junta los dos: 9 mil. Ese es el aumento.', { r1: 'aumento: 6 + 3 = 9' }, '$6 + 3 = 9$'],
            ['El precio nuevo es el de antes más el aumento: 69 mil.', { b: 69, r1: '60 + 9 = 69', r2: 'la barra pasa a 69' }, '$60 + 9 = 69$'],
            ['Con factor sale igual: 60 · 1.15 = 69.', { r2: '60 · 1.15 = 69' }, '$60 \\cdot 1.15 = 69$'],
            ['El 9 es solo el pedazo que se pasa. La barra nueva llega a 69.', { r1: 'no es 9: es 69' }],
          ], 'Precio nuevo: halla el aumento y súmalo al precio de antes, o multiplica por el factor.'),
        xpHaz('dibujo', 'Un morral de **140** mil **sube 25 %**. Estira la barra de «ahora» hasta el precio nuevo.',
          { dib: (v, K) => dosPrecios({ a: 140, b: v.b, s: 1.2, t: '140 mil, sube 25 %', r1: '', r2: '' }, K), v: { b: 140 }, metas: { b: 175 }, alto: 210,
            manijas: [{ k: 'b', min: 100, max: 180, paso: 5, et: 'precio nuevo' }], pista: 'El 25 % es la cuarta parte. Súmala al precio de antes.' },
          '140 ÷ 4 = 35 y 140 + 35 = 175 mil.')]],
    },
    luego: {
      'De cada cien': [['Paso a paso: arrastrar un porcentaje',
        mira('En un vivero hay **40** plantas y el **65 %** ya dio flor. ¿Hasta qué número se arrastra la barra?',
          tramos(40, 10), { k: 0, u: 0, t: '65 % de 40 plantas', r1: '', r2: '' }, 182, [
            ['La barra completa son las 40 plantas: el 100 %.', { r1: 'total: 40' }],
            ['Partida en 10 trozos, cada uno es el 10 % y vale 4.', { u: 1, r1: '10 % de 40 = 4' }, '$40 \\div 10 = 4$'],
            ['Seis trozos forman el 60 %: 6 · 4 = 24 plantas.', { k: 60, r1: '60 % = 24' }, '$6 \\cdot 4 = 24$'],
            ['Falta un 5 %: medio trozo, que vale 2 plantas.', { k: 65, r1: '5 % = 2' }, '$4 \\div 2 = 2$'],
            ['En total 24 + 2 = 26. La barra se arrastra hasta 26.', { r2: '65 % de 40 = 26' }, '$24 + 2 = 26$'],
            ['Revisa: 65 % pasa de la mitad, y 26 pasa de 20.', { r1: 'tiene sentido' }],
          ], 'Halla el 10 % y el 5 % del total; súmalos hasta completar el porcentaje pedido.'),
        xpHaz('dibujo', 'Hay **120** cajas y se vendió el **15 %**. Arrastra hasta **cuántas cajas** se vendieron.',
          { dib: (v, K) => tramos(120, 10)({ k: v.x / 1.2, u: 0, t: '15 % de 120 cajas', r1: `${ent(v.x)} cajas`, r2: '' }, K), v: { x: 0 }, metas: { x: 18 }, alto: 210,
            manijas: [{ k: 'x', min: 0, max: 60, paso: 2, et: 'cajas' }], pista: 'Calcula el 10 % de 120 y la mitad de eso.' },
          '10 % son 12 y 5 % son 6: en total 18 cajas.')],
      ['Paso a paso: armar con piezas',
        mira('Un porcentaje se arma con **piezas**: unas del **10 %** y otras del **1 %**. Hagamos el **24 %** de **700**.',
          piezas, { a: 0, b: 0, t: '24 % de 700', r1: '', r2: '' }, 204, [
            ['Una pieza del 10 % es el total entre 10: vale 70.', { a: 1, r1: '10 % = 700 ÷ 10 = 70' }, '$700 \\div 10 = 70$'],
            ['Una pieza del 1 % es el total entre 100: vale 7.', { b: 1, r1: '1 % = 700 ÷ 100 = 7' }, '$700 \\div 100 = 7$'],
            ['En 24 hay dos dieces: se toman dos piezas de 70.', { a: 2, r1: '20 % = 70 + 70 = 140' }, '$2 \\cdot 70 = 140$'],
            ['Y quedan cuatro unos: cuatro piezas de 7.', { b: 4, r1: '4 % = 4 · 7 = 28' }, '$4 \\cdot 7 = 28$'],
            ['Todo junto: 140 más 28 son 168.', { r2: '24 % de 700 = 168' }, '$140 + 28 = 168$'],
            ['Una pieza grande, como el 50 %, que vale 350, aquí se pasa.', { r1: '50 % = 350: demasiado' }],
          ], 'Separa el porcentaje en dieces y unos; cada diez es una pieza del 10 % y cada uno, del 1 %.'),
        xpHaz('fichas', 'Pon las **cuatro** piezas que arman el **13 %** de **900**.',
          { slots: [{ x: 170, y: 40, w: 240, h: 54, n: 4, et: 'cuatro piezas' }], fichas: ['450', '180', '90', '9', '9', '9'], meta: [['90', '9', '9', '9']], alto: 96, pista: 'En 13 hay un diez y tres unos. Mira cuánto vale cada uno.' },
          '90 es el 10 % y tres veces 9 es el 3 %: suman 117.')],
      ['Paso a paso: ¿qué porcentaje es?',
        mira('Ahora al revés: dan la **parte** y el **total**, y piden el porcentaje. En un club de **60** personas, **21** nadan.',
          tramos(60, 10), { k: 0, u: 0, t: '21 de 60 personas', r1: '', r2: '' }, 182, [
            ['El total, 60, es el 100 %. Cada décimo vale 6 personas.', { u: 1, r1: '10 % = 60 ÷ 10 = 6' }, '$60 \\div 10 = 6$'],
            ['Tres trozos son 18 personas: ya llevamos el 30 %.', { k: 30, r1: '30 % = 18 personas' }, '$3 \\cdot 6 = 18$'],
            ['Para 21 faltan 3: medio trozo, que es el 5 %.', { k: 35, r1: '3 personas = 5 %' }, '$21 - 18 = 3$'],
            ['Entonces las 21 personas son 30 % más 5 %: el 35 %.', { r2: '21 de 60 = 35 %' }, '$30 + 5 = 35$'],
            ['Otro camino: 21/60, dividiendo arriba y abajo entre 3, es 7/20.', { r1: '21/60 = 7/20' }, '$\\tfrac{21}{60} = \\tfrac{7}{20}$'],
            ['Multiplica arriba y abajo por 5: 35/100, o sea 35 %.', { r1: '7/20 = 35/100' }, '$\\tfrac{7}{20} = \\tfrac{35}{100}$'],
          ], 'Para hallar el porcentaje, cuenta cuántos 10 % y 5 % caben en la parte, o lleva la fracción a base 100.'),
        xpHaz('dibujo', 'De **120** pasajeros, **66** van sentados. Arrastra hasta el **porcentaje**.',
          { dib: (v, K) => tramos(120, 10)({ k: v.k, u: 1, t: '66 de 120 pasajeros', r1: `${ent(v.k)} %`, r2: '' }, K), v: { k: 0 }, metas: { k: 55 }, alto: 210,
            manijas: [{ k: 'k', min: 0, max: 100, paso: 5, et: 'porcentaje' }], pista: 'Cada trozo vale 12 pasajeros. Cuenta cuántos trozos caben en 66.' },
          'Cinco trozos son 60 y faltan 6, medio trozo: 55 %.')]],
      'Del pedazo al total': [['Paso a paso: hallar el total',
        mira('**42** sillas rojas son el **35 %** de las sillas de un teatro. ¿Cuántas sillas hay en **total**?',
          tramos(120, 20), { k: 0, u: 0, t: '42 sillas son el 35 %', r1: '', r2: '' }, 182, [
            ['Esta vez el total no se conoce. Solo sabes cuánto es el 35 %.', { k: 35, r1: '35 % = 42' }],
            ['Parte la barra en trozos de 5 %. El 35 % son siete trozos.', { r1: '35 ÷ 5 = 7 trozos' }, '$35 \\div 5 = 7$'],
            ['Los siete trozos valen 42, así que cada uno vale 6.', { u: 1, r1: '42 ÷ 7 = 6' }, '$42 \\div 7 = 6$'],
            ['La barra completa, el 100 %, tiene 20 trozos de 5 %.', { k: 100, r1: '100 ÷ 5 = 20 trozos' }, '$100 \\div 5 = 20$'],
            ['El total es 20 trozos de 6: 120 sillas.', { r2: '20 · 6 = 120' }, '$20 \\cdot 6 = 120$'],
            ['Comprueba: el 35 % de 120 es 36 más 6, o sea 42.', { k: 35, r1: '36 + 6 = 42' }, '$36 + 6 = 42$'],
          ], 'Halla cuánto vale el 5 % a partir de la parte y multiplica por 20 para tener el total.'),
        casillas('**22** niños son el **55 %** de un grupo. Halla el total.',
          [['trozos de 5 % en 55 %', '11'], ['niños en un trozo', '2'], ['total del grupo', '40']], ['11', '2', '40', '20', '55', '12'],
          'Divide 55 entre 5. Después reparte los 22 niños entre esos trozos.', '11 trozos de 2 niños; 20 trozos son 40 niños.')]],
      'Más difícil: el porcentaje de un porcentaje': [['Paso a paso: rebaja y envío',
        mira('Un ventilador vale **600** mil. Le hacen **10 %** de descuento y al precio rebajado le suman **5 %** de envío.',
          tablero([['descuento', '0.10 · 600 = 60'], ['rebajado', '600 − 60 = 540'], ['envío', '0.05 · 540 = 27'], ['se paga', '540 + 27 = 567', 'fo']]),
          { f: 0, t: '600 mil: baja 10 % y sube 5 %', r: '' }, 232, [
            ['Primero el descuento: 10 % de 600 son 60 mil.', { f: 1 }, '$0.10 \\cdot 600 = 60$'],
            ['El precio rebajado es lo de antes menos el descuento.', { f: 2 }, '$600 - 60 = 540$'],
            ['El envío se calcula sobre 540, no sobre 600. Son 27.', { f: 3 }, '$0.05 \\cdot 540 = 27$'],
            ['Se paga el precio rebajado más el envío: 567 mil.', { f: 4 }, '$540 + 27 = 567$'],
            ['Quitar solo un 5 % a 600 daría 570. No es lo mismo.', { r: '567, no 570' }, '$567 \\ne 570$'],
          ], 'En cambios seguidos, cada porcentaje se calcula sobre el valor que dejó el paso anterior.'),
        casillas('Un mueble de **400** mil tiene **25 %** de descuento; luego suman **10 %** de armado.',
          [['descuento', '100'], ['rebajado', '300'], ['armado', '30'], ['se paga', '330']], ['100', '300', '30', '330', '40', '340'],
          'El segundo porcentaje se saca del precio ya rebajado.', '400 − 100 = 300; el 10 % de 300 es 30: se pagan 330.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con porcentajes. Míralos despacio.',
          errores, { m1: '15 % de 80 es 65', b1: '15 % de 80 es 12', f1: 0, m2: '12 de 48 es 12 %', b2: '12 de 48 es 25 %', f2: 0, m3: 'total: 18 · 0.3', b3: 'total: 18 ÷ 0.3', f3: 0, m4: '+50, −50 %: 100', b4: '+50, −50 %: 75', f4: 0 }, 196, [
            ['Error 1: restar el porcentaje. El 15 % de 80 se multiplica: 12.', { f1: 1 }, '$0.15 \\cdot 80 = 12$'],
            ['Error 2: creer que la parte ya es el porcentaje. Compárala con el total.', { f2: 1 }, '$\\tfrac{12}{48} = \\tfrac{1}{4}$'],
            ['Error 3: multiplicar cuando 18 es el 30 % y se busca el total.', { f3: 1 }, '$18 \\div 0.3 = 60$'],
            ['Error 4: creer que subir y bajar lo mismo deja el precio igual.', { f4: 1 }],
            ['100 sube 50 % y queda en 150; la mitad de 150 es 75.', {}, '$150 \\cdot 0.5 = 75$'],
            ['Quedan 25 menos que al inicio: el precio final es 25 % menor.', {}, '$100 - 75 = 25$'],
          ], 'El porcentaje multiplica a su total; subir y bajar el mismo porcentaje deja un precio menor.'),
        casillas('Resuelve sin caer en las trampas.',
          [['25 % de 36', '9'], ['30 es el 60 %: total', '50'], ['100 sube 30 % y baja 30 %', '91']], ['9', '11', '50', '18', '91', '100'],
          'La segunda pide el total: divide. En la tercera, la bajada se saca del precio ya subido.', '9; 30 ÷ 0.6 = 50 y 130 · 0.7 = 91.')]],
    },
    practica: {
      'Paso a paso: arrastrar un porcentaje': ['parte-barra'],
      'Paso a paso: armar con piezas': ['piezas-diez'],
      'Paso a paso: ¿qué porcentaje es?': ['porcentaje-barra'],
      'Paso a paso: hallar el total': ['total-barra'],
      'Paso a paso: un precio que sube': ['precio-nuevo'],
      'Paso a paso: rebaja y envío': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'De cada cien, piezas del 10 % y del 1 %, hallar el total, factores y cambios uno tras otro.',
  });

  // ============================================================================================ 3 · regla de tres
  const unoymedio = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    for (let i = 0; i < 3; i++) h += K.r(26 + i * 96, 40, 92, 38, 'fc', 4) + K.t(72 + i * 96, 96, 'un entero', 's tm');
    h += K.f(v.p, K.r(28, 43, 140, 32, 'fa', 4) + K.t(98, 64, '1.5', 'b') + K.r(172, 43, 140, 32, 'fg', 4) + K.t(242, 64, '1.5', 'b'));
    return h + caja(K, 30, 112, 280, 32, v.a, 'fc') + K.t(170, 172, v.r, 'tg');
  };
  const trabajo = (v, K) => {
    const u = 16, a = v.a, b = v.b, y = 180;
    let h = K.t(170, 20, v.t, 'ta') + K.r(70, y - b * u, a * u, b * u, 'fa', 2);
    for (let i = 1; i < a - 0.02; i++) h += K.l(70 + i * u, y - b * u, 70 + i * u, y, 'lm');
    for (let j = 1; j < b - 0.02; j++) h += K.l(70, y - j * u, 70 + a * u, y - j * u, 'lm');
    h += K.t(62, y - b * u / 2 + 4, `${ent(b)} h`, 's tg', 'end') + K.t(70 + a * u / 2, 198, `${ent(a)} bombas`, 's ta');
    return h + K.t(170, 224, v.r, 'tg');
  };
  const equipo = (v, K) => {
    let h = '';
    for (let i = 0; i < 5; i++) h += K.f(clip(v.m - i), K.t(84, 61 + i * 29, `sastre ${i + 1}`, 's tm', 'end'));
    for (let j = 0; j < 5; j++) h += K.f(clip(v.h - j), K.t(115 + j * 45, 34, `hora ${j + 1}`, 's tm'));
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) h += K.f(clip(v.m - i) * clip(v.h - j), caja(K, 94 + j * 45, 44 + i * 29, 42, 25, v.p > 0.5 ? '3' : '', 'fa', 's'));
    return h + K.t(170, 214, v.r, 'tg');
  };
  const doble = (v, K) => {
    let h = K.t(90, 22, v.na, 'ta') + K.t(250, 22, v.nb, 'tg');
    h += caja(K, 30, 34, 120, 34, v.a1, 'fa', 'b') + caja(K, 190, 34, 120, 34, v.b1, 'fg', 'b');
    h += K.f(v.f, K.ar(70, 72, 70, 108, 'la gr') + K.t(80, 95, '× 2', 's ta', 'start') + K.ar(230, 72, 230, 108, 'lg gr') + K.t(240, 95, v.op, 's tg', 'start') + caja(K, 30, 112, 120, 34, v.a2, 'fa', 'b') + caja(K, 190, 112, 120, 34, v.b2, 'fg', 'b'));
    return h + K.t(170, 178, v.r, 'b');
  };
  const cruz = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    h += K.f(v.k, K.l(112, 66, 228, 100, 'la gr') + K.l(112, 100, 228, 66, 'lg gr'));
    h += caja(K, 62, 38, 50, 34, v.a, 'fa', 'b') + caja(K, 62, 94, 50, 34, v.b, 'fg', 'b') + caja(K, 228, 38, 50, 34, v.c, 'fg', 'b') + caja(K, 228, 94, 50, 34, v.d, 'fa', 'b');
    h += K.l(58, 83, 116, 83, 'lm') + K.l(224, 83, 282, 83, 'lm') + K.f(1 - v.k, K.t(170, 89, '=', 'B'));
    return h + K.t(170, 158, v.r1, 'b') + K.t(170, 186, v.r2, 'tg');
  };

  xpDetalla('icf-ma-proporcion-3', {
    antes: [
      ['Desde cero: dos cosas que cambian juntas',
        mira('Empecemos desde cero. Una **cantidad** es algo que se cuenta o se mide: empanadas, pesos, horas. Miremos dos que van juntas.',
          tabla('empanadas', 'pesos', ['1', '2', '3', '6'], ['2 000', '4 000', '6 000', '12 000']), { f: 1, g: 1, t: 'cuántas y cuánto pagas', r: '', s: '' }, 188, [
            ['Una empanada cuesta 2 000 pesos. Esa es una pareja de cantidades.', { r: '1 empanada → 2 000' }],
            ['Con 2 empanadas pagas dos veces 2 000: son 4 000.', { f: 2, g: 2, r: '2 · 2 000 = 4 000' }, '$2 \\cdot 2\\,000 = 4\\,000$'],
            ['El punto · significa «por». Tres empanadas son 3 · 2 000.', { f: 3, g: 3, r: '3 · 2 000 = 6 000' }, '$3 \\cdot 2\\,000 = 6\\,000$'],
            ['Con 6 empanadas pagas 12 000. Al cambiar una cantidad, cambia la otra.', { f: 4, g: 4, r: '6 · 2 000 = 12 000' }],
            ['Al revés, con ÷, «entre»: 12 000 ÷ 2 000 dice que alcanza para 6.', { r: '12 000 ÷ 2 000 = 6', s: '«por» multiplica, «entre» divide' }, '$12\\,000 \\div 2\\,000 = 6$'],
          ], 'Dos cantidades relacionadas forman parejas: al cambiar una, cambia la otra.'),
        casillas('Una arepa cuesta **1 500** pesos. Completa.',
          [['pagas por 4 arepas', '6 000'], ['arepas con 9 000 pesos', '6']], ['6 000', '4 500', '6', '9', '5 500'],
          'Para pagar, multiplica. Para saber cuántas alcanzan, divide.', '4 · 1 500 = 6 000 y 9 000 ÷ 1 500 = 6.')],
    ],
    previo: {
      'Así lo pregunta el examen': [['La letra x y la multiplicación en cruz',
        mira('Una **x** es el nombre de un número que aún no conoces. Con dos fracciones iguales se halla **multiplicando en cruz**.',
          cruz, { k: 0, t: '3 kilos cuestan 12 mil; ¿y 5?', a: '3', b: '5', c: '12', d: 'x', r1: '', r2: '' }, 200, [
            ['La raya de fracción separa arriba y abajo. 3 es a 5 como 12 es a x.', {}, '$\\tfrac{3}{5} = \\tfrac{12}{x}$'],
            ['Multiplica en cruz: 3 por x, que se escribe 3x, es igual a 5 por 12.', { k: 1, r1: '3 · x = 5 · 12' }, '$3 \\cdot x = 5 \\cdot 12$'],
            ['Queda 3 · x = 60. Si 3 veces x es 60, entonces x = 60 ÷ 3.', { r1: '3 · x = 60', r2: 'x = 60 ÷ 3 = 20' }, '$x = 20$'],
            ['Así se escribe una directa: las dos fracciones comparan en el mismo orden.', { r2: '5 kilos: 20 mil' }],
            ['En una inversa se igualan productos: 2 grifos en 9 horas, 3 grifos en x.', { k: 0, t: 'inversa: grifos y horas', a: '2', b: '3', c: 'x', d: '9', r1: '3 · x = 2 · 9', r2: '' }, '$3 \\cdot x = 2 \\cdot 9$'],
            ['En la inversa una fracción va al revés: 2/3 = x/9, no 2/3 = 9/x.', {}, '$\\tfrac{2}{3} = \\tfrac{x}{9}$'],
            ['Así x = 6 horas. Elegir mal el tipo daña toda la cuenta.', { k: 1, r2: 'x = 18 ÷ 3 = 6' }, '$18 \\div 3 = 6$'],
          ], 'La x es el dato que falta. En la inversa se voltea una fracción antes de multiplicar en cruz.'),
        casillas('Es una proporción **directa**: $\\tfrac{2}{7} = \\tfrac{6}{x}$.',
          [['7 · 6', '42'], ['valor de x', '21']], ['42', '12', '21', '84', '14'],
          'Multiplica en cruz y luego divide entre el número que acompaña a x.', '2 · x = 42, así que x = 21.')]],
    },
    luego: {
      'Desde cero: lo que vale uno': [['Paso a paso: el unitario con punto',
        mira('**4** kilos de mango cuestan **14** mil. ¿Cuánto valen **10** kilos? El valor de uno puede salir con **punto**.',
          tabla('kilos', 'miles', ['4', '1', '10'], ['14', '3.5', '35']), { f: 1, g: 1, t: 'mango a precio fijo', r: '', s: '' }, 188, [
            ['Lo que sabes: 4 kilos valen 14 mil.', { r: '4 kilos → 14 mil' }],
            ['Para un kilo se divide el precio entre 4.', { f: 2, r: '14 ÷ 4' }, '$14 \\div 4$'],
            ['4 cabe 3 veces en 14, y 3 · 4 es 12. Sobran 2.', { r: '14 = 12 + 2' }, '$14 - 12 = 2$'],
            ['Esos 2 son la mitad de 4: se escribe 3.5, tres mil quinientos.', { g: 2, r: '14 ÷ 4 = 3.5', s: 'un kilo: 3.5 mil' }, '$14 \\div 4 = 3.5$'],
            ['Diez kilos: 10 · 3.5, que mueve el punto un lugar. Son 35.', { f: 3, g: 3, r: '10 · 3.5 = 35', s: '10 kilos: 35 mil' }, '$10 \\cdot 3.5 = 35$'],
          ], 'Divide para hallar lo que vale uno, aunque salga con punto, y multiplica por lo que te piden.'),
        casillas('**8** litros de pintura cuestan **52** mil. Halla el precio de uno y el de **6**.',
          [['un litro, en miles', '6.5'], ['seis litros, en miles', '39']], ['6.5', '6', '39', '36', '312'],
          'En 52, el 8 cabe varias veces y sobra algo: mira qué parte de 8 es lo que sobra.', '52 ÷ 8 = 6.5 y 6 · 6.5 = 39 mil.')]],
      'Crecen juntas': [['Dividir entre un número con punto',
        mira('Para llenar tablas a veces se divide entre un número como **1.5**. Preguntemos cuántas veces cabe.',
          unoymedio, { p: 0, t: '3 ÷ 1.5', a: '¿cuántas veces cabe 1.5 en 3?', r: '' }, 188, [
            ['El número 1.5 es un entero y medio.', {}],
            ['En 3 enteros cabe exactamente dos veces: 1.5 más 1.5.', { p: 1, a: '3 ÷ 1.5 = 2', r: '1.5 + 1.5 = 3' }, '$3 \\div 1.5 = 2$'],
            ['Truco: multiplica los dos números por 10. El resultado no cambia.', { a: '30 ÷ 15 = 2', r: 'ya no hay punto' }, '$30 \\div 15 = 2$'],
            ['Otra cuenta: 18 ÷ 1.5 se convierte en 180 ÷ 15.', { a: '18 ÷ 1.5 = 180 ÷ 15', r: 'los dos por 10' }, '$18 \\div 1.5 = 180 \\div 15$'],
            ['Y 180 ÷ 15 es 12. Comprueba: 12 · 1.5 = 18.', { a: '180 ÷ 15 = 12', r: '12 · 1.5 = 18' }, '$180 \\div 15 = 12$'],
          ], 'Multiplica los dos números por 10 para quitar el punto y divide como siempre.'),
        casillas('Quita el punto y divide.',
          [['21 ÷ 3.5', '6'], ['12 ÷ 0.5', '24']], ['6', '60', '24', '7', '8'],
          'Multiplica los dos números por 10 antes de dividir.', '210 ÷ 35 = 6 y 120 ÷ 5 = 24.')],
      ['Paso a paso: llenar una tabla',
        mira('Las copias tienen **precio fijo**: 4 copias valen 6 mil. Hay que completar los **huecos** de una tabla.',
          tabla('copias', 'miles', ['4', '10', '12', '1'], ['6', '15', '18', '1.5']), { f: 1, g: 1, t: 'copias a precio fijo', r: '', s: '' }, 188, [
            ['La primera columna está completa: de ahí sale el valor de una.', { r: '6 ÷ 4 = 1.5' }, '$6 \\div 4 = 1.5$'],
            ['Falta el precio de 10 copias: se multiplica, 10 · 1.5 = 15.', { f: 2, g: 2, r: 'abajo falta: multiplica', s: '10 · 1.5 = 15' }, '$10 \\cdot 1.5 = 15$'],
            ['Ahora falta cuántas copias se pagan con 18 mil.', { g: 3, r: 'arriba falta: divide', s: '18 ÷ 1.5' }],
            ['Se divide: 18 ÷ 1.5 es 180 ÷ 15, o sea 12 copias.', { f: 3, s: '180 ÷ 15 = 12' }, '$18 \\div 1.5 = 12$'],
            ['La columna de una sola copia es justo el unitario: 1.5.', { f: 4, g: 4, r: 'una copia', s: '1 · 1.5 = 1.5' }],
            ['En cada columna, abajo dividido entre arriba da siempre 1.5.', { r: '15 ÷ 10 = 1.5', s: '18 ÷ 12 = 1.5' }],
          ], 'En una tabla directa: abajo es arriba por el unitario, y arriba es abajo entre el unitario.'),
        casillas('Los jugos tienen precio fijo: **2** jugos cuestan **7** mil.',
          [['un jugo, en miles', '3.5'], ['8 jugos, en miles', '28'], ['jugos con 35 mil', '10']], ['3.5', '5', '28', '56', '10', '12'],
          'Halla el unitario. Para hallar cuántos jugos, divide el dinero entre ese valor.', '7 ÷ 2 = 3.5; 8 · 3.5 = 28 y 35 ÷ 3.5 = 10.')]],
      'Una sube y la otra baja': [['Paso a paso: repartir el mismo trabajo',
        mira('**9** bombas llenan una piscina en **4** horas. El **trabajo total** se mide en horas de bomba y no cambia.',
          trabajo, { a: 9, b: 4, t: 'una piscina', r: '' }, 234, [
            ['Cada cuadrito es una bomba trabajando una hora.', {}],
            ['Son 9 columnas de 4: 36 horas de bomba en total.', { r: '9 · 4 = 36' }, '$9 \\cdot 4 = 36$'],
            ['Con 12 bombas los 36 cuadritos se acomodan más bajitos.', { a: 12, b: 3, r: '36 ÷ 12 = 3 horas' }, '$36 \\div 12 = 3$'],
            ['Con solo 6 bombas hay menos columnas y quedan más altas.', { a: 6, b: 6, r: '36 ÷ 6 = 6 horas' }, '$36 \\div 6 = 6$'],
            ['Menos bombas, más horas. Siempre se divide el total entre las bombas.', { r: 'el área sigue siendo 36' }],
          ], 'Inversa: multiplica la primera pareja para tener el total y divídelo entre la nueva cantidad.'),
        xpHaz('dibujo', '**7** obreros hacen un muro en **8** días. Mueve los días para **4** obreros.',
          { dib: (v, K) => K.t(170, 20, `4 obreros · ${ent(v.b)} días`, 'ta') + K.r(110, 175 - v.b * 9, 120, v.b * 9, 'fa', 3) + K.t(100, 179 - v.b * 4.5, `${ent(v.b)}`, 's tg', 'end') + K.t(170, 193, '4 obreros', 's ta'),
            v: { b: 2 }, metas: { b: 14 }, alto: 250, manijas: [{ k: 'b', min: 1, max: 16, paso: 1, et: 'días' }], pista: 'Halla primero cuántos días de obrero tiene el muro.' },
          '7 · 8 = 56 y 56 ÷ 4 = 14 días.')]],
      'Lo que hace uno en una hora': [['Paso a paso: del equipo a las horas',
        mira('**3** sastres cosen **36** camisas en **4** horas. ¿Cuántas horas necesitan **5** sastres para **75** camisas?',
          equipo, { m: 3, h: 4, p: 0, r: '36 camisas en total' }, 224, [
            ['Cada casilla es un sastre trabajando una hora.', {}],
            ['Son 3 filas por 4 horas: 12 casillas.', { r: '3 · 4 = 12 casillas' }, '$3 \\cdot 4 = 12$'],
            ['Las 36 camisas se reparten: cada casilla hace 3.', { p: 1, r: '36 ÷ 12 = 3' }, '$36 \\div 12 = 3$'],
            ['Con 5 sastres, en una hora salen 5 · 3 = 15 camisas.', { m: 5, h: 1, r: '5 · 3 = 15 por hora' }, '$5 \\cdot 3 = 15$'],
            ['Para 75 camisas: 75 ÷ 15 son 5 horas.', { h: 5, r: '75 ÷ 15 = 5 horas' }, '$75 \\div 15 = 5$'],
            ['Comprueba: 25 casillas de 3 camisas dan 75.', { r: '25 · 3 = 75' }, '$25 \\cdot 3 = 75$'],
          ], 'Primero lo de uno en una hora; luego lo del equipo nuevo en una hora; al final divide lo pedido.'),
        casillas('**4** recolectores llenan **60** cajas en **3** horas. Ahora trabajan **2** y deben llenar **70**.',
          [['cajas de uno en una hora', '5'], ['cajas de los 2 en una hora', '10'], ['horas para 70 cajas', '7']], ['5', '15', '10', '30', '7', '14'],
          'Cuenta primero las casillas, recolectores por horas, y reparte entre ellas las 60.', '60 ÷ 12 = 5; 2 · 5 = 10; 70 ÷ 10 = 7 horas.')]],
      'Más difícil: ¿directa o inversa?': [['Paso a paso: la prueba del doble',
        mira('Para saber el tipo, **duplica** la primera cantidad (× 2) y mira qué le pasa a la segunda.',
          doble, { f: 0, na: 'kilos de arroz', nb: 'pesos', a1: '3', b1: '9 000', a2: '6', b2: '18 000', op: '× 2', r: '' }, 192, [
            ['Tres kilos de arroz cuestan 9 000 pesos.', {}],
            ['Con el doble, 6 kilos, pagas 18 000: también el doble. Directa.', { f: 1, r: 'directa: las dos × 2' }],
            ['Ahora un grupo alquila una cancha: 5 amigos ponen 12 000 cada uno.', { f: 0, na: 'amigos', nb: 'cada uno pone', a1: '5', b1: '12 000', a2: '10', b2: '6 000', op: '÷ 2', r: '' }],
            ['Con 10 amigos cada uno pone la mitad. Eso es inversa.', { f: 1, r: 'inversa: una × 2, otra ÷ 2' }],
            ['Si lees 20 páginas diarias en vez de 10, tardas la mitad: inversa.', { na: 'páginas al día', nb: 'días', a1: '10', b1: '30', a2: '20', b2: '15', r: 'inversa' }],
            ['Edad y estatura: al doble de años no mides el doble. No es ninguna.', { f: 0, na: 'edad', nb: 'estatura', a1: '8 años', b1: '¿?', r: 'no es proporcional' }],
          ], 'Duplica una: si la otra se duplica, es directa; si queda en la mitad, es inversa.'),
        toca('Toca la pareja que es **inversa**.', ['Boletas compradas y dinero que pagas.', 'Camiones iguales y viajes de cada uno para mover la misma arena.', 'Baldosas puestas y piso cubierto.'], 1,
          'Duplica la primera cantidad de cada opción y mira la segunda.', 'Con el doble de camiones, cada uno hace la mitad de viajes.')],
      ['Paso a paso: resolver una inversa',
        mira('Una impresora de **20** hojas por minuto tarda **15** minutos en un trabajo. ¿Cuánto tarda una de **30**?',
          tablero([['producto', '20 · 15 = 300'], ['con 30', '300 ÷ 30 = 10', 'fg'], ['el tiempo', 'baja: de 15 a 10', 'fo']]),
          { f: 0, t: 'el mismo trabajo, otra impresora', r: '' }, 192, [
            ['Más hojas por minuto significa terminar antes: es inversa.', { r: 'inversa' }],
            ['Lo que no cambia es el producto: las hojas del trabajo.', { f: 1 }, '$20 \\cdot 15 = 300$'],
            ['Con la nueva impresora se divide ese total entre 30.', { f: 2 }, '$300 \\div 30 = 10$'],
            ['El tiempo baja de 15 a 10 minutos, como se esperaba.', { f: 3 }],
            ['Inversamente proporcional quiere decir justo esto: una sube y la otra baja.', { r: 'una sube, la otra baja' }],
          ], 'Inversa: halla el producto fijo, divídelo entre el dato nuevo y revisa si sube o baja.'),
        casillas('Una llave de **12** litros por minuto llena un tanque en **15** minutos. Otra echa **9**.',
          [['litros del tanque', '180'], ['minutos con la otra', '20'], ['el tiempo', 'sube']], ['180', '135', '20', '11', 'sube', 'baja'],
          'El tanque es el producto. Luego piensa: ¿con menos chorro tarda más o menos?', '12 · 15 = 180 y 180 ÷ 9 = 20: el tiempo sube.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con la regla de tres.',
          errores, { m1: '6 personas: 48 · 6', b1: '6 personas: 48 ÷ 6', f1: 0, m2: 'más gente: más días', b2: 'más gente: menos días', f2: 0, m3: '3 → 12, 5 → 14', b3: '3 → 12, 5 → 20', f3: 0, m4: 'doble edad y talla', b4: 'no es proporcional', f4: 0 }, 196, [
            ['Error 1: en un trabajo fijo, multiplicar al final en vez de dividir.', { f1: 1 }],
            ['Si son 48 días de trabajo y 6 personas, tardan 8 días.', {}, '$48 \\div 6 = 8$'],
            ['Error 2: olvidar el sentido. Más gente para lo mismo tarda menos.', { f2: 1 }],
            ['Error 3: sumar lo mismo a los dos. Primero halla lo de uno.', { f3: 1 }, '$12 \\div 3 \\cdot 5 = 20$'],
            ['Error 4: usar regla de tres en cosas que no son proporcionales.', { f4: 1 }],
            ['Antes de responder, pregúntate si el número debía subir o bajar.', {}],
          ], 'Decide el tipo, haz la operación que corresponde y revisa que el resultado tenga sentido.'),
        casillas('Resuelve sin caer en las trampas.',
          [['72 días de trabajo entre 8 personas', '9'], ['2 panes valen 3 000; 6 valen', '9 000'], ['10 pintan en 6 días; 20 pintan en', '3']], ['9', '576', '9 000', '7 000', '3', '12'],
          'En las de trabajo fijo, piensa si debe dar más o menos que antes.', '72 ÷ 8 = 9; 1 500 · 6 = 9 000; 60 ÷ 20 = 3 días.')]],
    },
    practica: {
      'Paso a paso: el unitario con punto': ['precio-unidad'],
      'Paso a paso: llenar una tabla': ['tabla-directa'],
      'Paso a paso: repartir el mismo trabajo': ['rectangulo-trabajo'],
      'Paso a paso: del equipo a las horas': ['cuadros-trabajo'],
      'Paso a paso: la prueba del doble': ['crece-o-baja'],
      'Paso a paso: resolver una inversa': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Lo que vale uno, tablas, trabajo fijo, equipos por horas, la prueba del doble y la x en cruz.',
  });

  // ============================================================================================ 4 · tasas
  // Una vía de D kilómetros con dos viajeros: pa y pb son el kilómetro en que va cada uno.
  const via = (D, na, nb) => (v, K) => {
    const X = k => 30 + Math.max(0, Math.min(D, k)) / D * 280;
    let h = K.t(170, 22, v.t, 'ta') + K.l(30, 96, 310, 96, 'lm') + K.t(30, 150, 'km 0', 's tm') + K.t(310, 150, `km ${D}`, 's tm');
    h += K.c(X(v.pa), 88, 8, 'fA') + K.t(X(v.pa), 66, `${na} ${ent(v.pa)}`, 's ta');
    h += K.c(X(v.pb), 104, 8, 'fG') + K.t(X(v.pb), 130, `${nb} ${ent(v.pb)}`, 's tg');
    return h + K.t(170, 178, v.r, 'b');
  };
  const moto = (v, K) => {
    const X = k => 30 + k / 150 * 280;
    let h = K.t(170, 24, v.t, 'ta') + K.l(30, 86, 310, 86, 'lm');
    for (let k = 0; k <= 150; k += 50) h += K.l(X(k), 80, X(k), 92, 'lm') + K.t(X(k), 112, `${k} km`, 's tm');
    h += K.l(X(0), 86, X(v.x), 86, 'la gr') + K.c(X(v.x), 70, 9, 'fA') + K.f(clip(v.x / 50), K.t(X(v.x), 52, `${dec(v.x / 50)} h`, 's ta'));
    return h + caja(K, 40, 128, 260, 32, v.a, 'fc') + K.t(170, 182, v.r, 'tg');
  };
  const cabe = (v, K) => {
    const u = 300 / 140;
    let h = K.t(170, 22, v.t, 'ta') + K.r(20, 40, 140 * u, 36, 'fc', 4);
    h += K.f(v.a, K.r(20, 40, 80 * u, 36, 'fa', 4) + K.t(20 + 40 * u, 63, 'un 80', 's'));
    for (let i = 0; i < 3; i++) h += K.f(v.c, K.r(20 + (80 + i * 20) * u, 40, 20 * u, 36, 'fg', 3) + K.t(20 + (90 + i * 20) * u, 63, '20', 's'));
    h += K.f(v.b * (1 - clip(v.c)), K.r(20 + 80 * u, 40, 60 * u, 36, 'fg', 3) + K.t(20 + 110 * u, 63, 'sobran 60', 's'));
    h += K.t(20, 96, '0', 's tm', 'start') + K.t(320, 96, '140', 's tm', 'end');
    return h + caja(K, 40, 108, 260, 32, v.m, 'fc') + K.t(170, 170, v.r, 'tg');
  };
  const viajes = (v, K) => {
    let h = K.t(130, 24, 'km', 's tm') + K.t(210, 24, 'km/h', 's tm') + K.t(290, 24, 'horas', 's tm');
    [['moto', ['125', '50', '2.5'], 0, v.a], ['a pie', ['14', '4', '3.5'], 2, v.b], ['bus', ['260', '65', '4'], 1, v.c]].forEach(([n, d, falta, ver], i) => {
      const y = 36 + i * 42;
      h += K.t(44, y + 22, n, 's');
      d.forEach((s, j) => { const hueco = j === falta && ver < 0.5; h += caja(K, 94 + j * 80, y, 72, 34, hueco ? '¿?' : s, j === falta ? (hueco ? 'fn d' : 'fo') : 'fc'); });
    });
    return h + K.t(170, 188, v.r, 'tg');
  };
  const media = (v, K) => {
    let h = K.t(170, 20, 'dos tramos iguales', 'ta') + K.r(20, 32, 149, 28, 'fa', 4) + K.r(171, 32, 149, 28, 'fg', 4) + K.t(94, 51, '180 km a 90', 's') + K.t(245, 51, '180 km a 45', 's');
    h += K.t(170, 84, 'el tiempo de cada tramo', 's tm') + K.r(20, 94, 300, 30, 'fn d', 4);
    h += K.f(v.a, K.r(20, 94, 99, 30, 'fa', 4) + K.t(69, 114, '2 h', 'b')) + K.f(v.b, K.r(121, 94, 199, 30, 'fg', 4) + K.t(220, 114, '4 h', 'b'));
    return h + K.t(170, 152, v.m, 'b') + K.t(170, 180, v.r, 'tg');
  };

  xpDetalla('icf-ma-proporcion-4', {
    antes: [
      ['Desde cero: distancia, tiempo y «por»',
        mira('Empecemos desde cero: la **distancia** es cuánto camino hay y el **tiempo**, cuánto se demora. Sigamos una moto.',
          moto, { x: 0, t: 'la moto sale', a: 'km: kilómetro   h: hora', r: '' }, 192, [
            ['La distancia se mide en kilómetros, km: unas diez cuadras cada uno.', {}],
            ['El tiempo se mide en horas, h. Aquí la moto avanza 50 km en una.', { x: 50, t: 'pasó 1 hora', a: '50 km en 1 h' }],
            ['Si sigue igual, en 2 horas lleva dos veces 50: son 100 km.', { x: 100, t: 'pasaron 2 horas', a: '2 · 50 = 100' }, '$2 \\cdot 50 = 100$'],
            ['En 3 horas lleva 150 km. Cada hora agrega lo mismo.', { x: 150, t: 'pasaron 3 horas', a: '3 · 50 = 150' }, '$3 \\cdot 50 = 150$'],
            ['Se escribe 50 km/h. La raya / se lee «por cada».', { a: '50 km/h', r: '50 kilómetros por cada hora' }],
            ['Esa rapidez se llama velocidad. Con más velocidad avanzas más en cada hora.', { r: 'velocidad: km por cada hora' }],
          ], 'La velocidad dice cuántos kilómetros se avanzan en cada hora; se escribe km/h.'),
        casillas('Una lancha va a **40 km/h**. ¿Cuánto lleva recorrido?',
          [['en 1 hora, en km', '40'], ['en 3 horas, en km', '120'], ['en 5 horas, en km', '200']], ['40', '43', '120', '200', '45'],
          'Cada hora suma otra vez la misma distancia.', '40, luego 3 · 40 = 120 y 5 · 40 = 200 km.')],
    ],
    previo: {
      'Distancia, velocidad y tiempo': [['Antes: divisiones que no son exactas',
        mira('Los tiempos no siempre salen enteros. Veamos **140 ÷ 80**: cuántas veces cabe 80 en 140.',
          cabe, { a: 0, b: 0, c: 0, t: '140 ÷ 80', m: '¿cuántas veces cabe 80?', r: '' }, 186, [
            ['El 80 cabe una vez completa dentro de 140.', { a: 1, m: 'una vez, y sobra' }],
            ['Sobran 60. No alcanzan para otro 80 entero.', { b: 1, m: '140 − 80 = 60' }, '$140 - 80 = 60$'],
            ['El 80 se parte en 4 cuartos de 20. En los 60 hay tres.', { c: 1, m: '60 son 3 cuartos de 80' }, '$60 \\div 20 = 3$'],
            ['Tres cuartos se escribe 0.75. El resultado es 1.75.', { m: '140 ÷ 80 = 1.75', r: '1 vez y 3 cuartos' }, '$140 \\div 80 = 1.75$'],
            ['Si fueran horas, 1.75 h es 1 hora y 45 minutos.', { r: '0.75 h son 45 minutos' }, '$\\tfrac{3}{4} \\text{ de } 60 = 45$'],
          ], 'Lo que sobra se escribe como parte del divisor: la mitad es .5, un cuarto .25 y tres cuartos .75.'),
        casillas('Divide y escribe lo que sobra como parte con punto.',
          [['90 ÷ 60', '1.5'], ['110 ÷ 40', '2.75']], ['1.5', '1.3', '2.75', '2.3', '2.5'],
          'Mira cuántas veces cabe completo y qué parte del divisor es lo que sobra.', '90 ÷ 60 es 1 y medio; 110 ÷ 40 es 2 y tres cuartos.')]],
    },
    luego: {
      'Distancia, velocidad y tiempo': [['Paso a paso: el dato que falta',
        mira('Un viaje tiene **distancia, velocidad y tiempo**. Con dos datos se halla el tercero, y la operación cambia.',
          viajes, { a: 0, b: 0, c: 0, r: 'tres viajes con un hueco' }, 196, [
            ['Distancia es velocidad por tiempo. A la moto le falta la distancia.', { r: 'moto: falta la distancia' }],
            ['Haz 50 · 2.5: dos veces 50 y media vez 50. Son 125 km.', { a: 1, r: '100 + 25 = 125' }, '$50 \\cdot 2.5 = 125$'],
            ['A quien va a pie le falta el tiempo: distancia entre velocidad.', { r: 'tiempo: 14 ÷ 4' }],
            ['El 4 cabe 3 veces en 14 y sobra la mitad de 4: 3.5 horas.', { b: 1, r: '14 ÷ 4 = 3.5' }, '$14 \\div 4 = 3.5$'],
            ['Al bus le falta la velocidad: distancia entre tiempo.', { r: 'velocidad: 260 ÷ 4' }],
            ['260 ÷ 4 son 65 km/h. Comprueba: 65 · 4 = 260.', { c: 1, r: '260 ÷ 4 = 65' }, '$260 \\div 4 = 65$'],
          ], 'Distancia: velocidad por tiempo. Tiempo: distancia entre velocidad. Velocidad: distancia entre tiempo.'),
        casillas('Completa el dato que falta en cada viaje.',
          [['80 km/h por 1.5 h: km', '120'], ['48 km a 12 km/h: horas', '4'], ['150 km en 2 h: km/h', '75']], ['120', '95', '4', '36', '75', '300'],
          'Fíjate en qué dato falta: uno se multiplica, los otros dos se dividen.', '80 · 1.5 = 120; 48 ÷ 12 = 4; 150 ÷ 2 = 75.')],
      ['Paso a paso: la velocidad media',
        mira('La **velocidad media** es **toda** la distancia entre **todo** el tiempo. Un viaje: 180 km a 90 km/h y 180 km a 45 km/h.',
          media, { a: 0, b: 0, m: '', r: '' }, 192, [
            ['Los dos tramos miden lo mismo, pero no duran lo mismo.', {}],
            ['Primero: 180 km a 90 por hora son 2 horas.', { a: 1, m: '180 ÷ 90 = 2' }, '$180 \\div 90 = 2$'],
            ['Segundo: 180 km a 45 por hora son 4 horas.', { b: 1, m: '180 ÷ 45 = 4' }, '$180 \\div 45 = 4$'],
            ['En total son 360 km y 6 horas.', { m: '360 km en 6 h' }, '$2 + 4 = 6$'],
            ['La velocidad media es 360 ÷ 6: 60 km/h.', { m: '360 ÷ 6 = 60', r: 'media: 60 km/h' }, '$360 \\div 6 = 60$'],
            ['La mitad entre 90 y 45 sería 67.5, y está mal: vas lento más rato.', { r: 'no es 67.5' }],
          ], 'Velocidad media: suma las distancias, suma los tiempos y divide una suma entre la otra.'),
        casillas('Dos tramos de **240** km: uno a **80** km/h y otro a **120** km/h.',
          [['horas del primero', '3'], ['horas del segundo', '2'], ['velocidad media', '96']], ['3', '2', '96', '100', '5', '4'],
          'Halla el tiempo de cada tramo. Después usa los 480 km completos.', '3 + 2 = 5 horas y 480 ÷ 5 = 96 km/h.')]],
      'Juntos o detrás': [['Paso a paso: dos que se acercan',
        mira('Dos buses salen al tiempo desde las dos puntas de una vía de **270 km**: uno a **50** y otro a **40** km/h.',
          via(270, 'bus A', 'bus B'), { pa: 0, pb: 270, t: 'salida', r: '' }, 190, [
            ['Al comienzo están separados por toda la vía: 270 km.', { r: 'distancia: 270 km' }],
            ['En 1 hora el bus A avanza 50 y el bus B avanza 40.', { pa: 50, pb: 230, t: 'pasó 1 hora' }],
            ['La separación bajó 90 km: las velocidades se suman.', { r: '50 + 40 = 90 por hora' }, '$50 + 40 = 90$'],
            ['A las 2 horas ya acortaron 180 km y faltan 90.', { pa: 100, pb: 190, t: 'pasaron 2 horas', r: '270 − 180 = 90' }, '$270 - 180 = 90$'],
            ['A las 3 horas se juntan: los dos van en el km 150.', { pa: 150, pb: 150, t: 'pasaron 3 horas', r: '¡se encuentran!' }],
            ['Directo: la vía entre lo que acortan cada hora.', { r: '270 ÷ 90 = 3 horas' }, '$270 \\div 90 = 3$'],
          ], 'De frente: suma las velocidades y divide la separación entre esa suma.'),
        xpHaz('dibujo', 'Vía de **350 km**: salen de frente a **60** y **40** km/h. Mueve el reloj hasta el **encuentro**.',
          { dib: (v, K) => via(350, 'A', 'B')({ pa: 60 * v.t, pb: 350 - 40 * v.t, t: `reloj: ${dec(v.t)} h`, r: '' }, K), v: { t: 0 }, metas: { t: 3.5 }, alto: 232,
            manijas: [{ k: 't', min: 0, max: 5, paso: 0.5, et: 'horas' }], pista: 'Suma las velocidades y reparte los 350 km.' },
          '60 + 40 = 100 por hora y 350 ÷ 100 = 3.5 horas.')],
      ['Paso a paso: uno persigue a otro',
        mira('Un camión lleva **50 km** de **ventaja** y va a **50** km/h. Un carro sale tras él a **70** km/h.',
          via(250, 'carro', 'camión'), { pa: 0, pb: 50, t: 'la ventaja es 50 km', r: '' }, 190, [
            ['Ventaja es lo que el de adelante ya tiene recorrido de más.', { r: '50 − 0 = 50 km' }],
            ['En 1 hora el carro avanza 70 y el camión 50.', { pa: 70, pb: 100, t: 'pasó 1 hora' }],
            ['Ahora los separan 30 km. Se descontaron 20: las velocidades se restan.', { r: '70 − 50 = 20 por hora' }, '$70 - 50 = 20$'],
            ['A las 2 horas solo quedan 10 km de diferencia.', { pa: 140, pb: 150, t: 'pasaron 2 horas', r: '150 − 140 = 10' }],
            ['Se necesitan 50 ÷ 20, que son 2.5 horas.', { pa: 175, pb: 175, t: 'a las 2.5 horas', r: '50 ÷ 20 = 2.5' }, '$50 \\div 20 = 2.5$'],
            ['Los dos están en el km 175: lo alcanzó.', { r: '70 · 2.5 = 175' }, '$70 \\cdot 2.5 = 175$'],
          ], 'Detrás: resta las velocidades y divide la ventaja entre esa resta.'),
        xpHaz('dibujo', 'Hay **120 km** de ventaja. El de adelante va a **65** km/h y el de atrás a **95**. Pon el reloj cuando **lo alcanza**.',
          { dib: (v, K) => via(600, 'atrás', 'adelante')({ pa: 95 * v.t, pb: 120 + 65 * v.t, t: `reloj: ${dec(v.t)} h`, r: '' }, K), v: { t: 0 }, metas: { t: 4 }, alto: 232,
            manijas: [{ k: 't', min: 0, max: 5, paso: 0.5, et: 'horas' }], pista: 'Calcula cuántos kilómetros descuenta cada hora.' },
          '95 − 65 = 30 por hora y 120 ÷ 30 = 4 horas.')],
      ['Paso a paso: salir más tarde',
        mira('Un camión sale a **50** km/h. **Tres horas después** sale un carro por la misma vía a **80** km/h.',
          via(450, 'carro', 'camión'), { pa: 0, pb: 0, t: 'sale el camión', r: '' }, 190, [
            ['Aquí no dan la ventaja: toca calcularla.', {}],
            ['Mientras el carro espera, el camión anda solo 3 horas.', { pb: 150, t: 'pasan 3 horas', r: '3 · 50 = 150 km' }, '$3 \\cdot 50 = 150$'],
            ['Esos 150 km son la ventaja cuando arranca el carro.', { t: 'sale el carro', r: 'ventaja: 150 km' }],
            ['Desde ahí se descuentan 30 km cada hora.', { r: '80 − 50 = 30' }, '$80 - 50 = 30$'],
            ['El carro tarda 150 ÷ 30: son 5 horas en alcanzarlo.', { pa: 400, pb: 400, t: '5 horas después', r: '150 ÷ 30 = 5' }, '$150 \\div 30 = 5$'],
            ['Ojo: son 5 horas del carro. El camión lleva 8 andando.', { r: '3 + 5 = 8' }, '$3 + 5 = 8$'],
          ], 'Primero halla la ventaja: velocidad del primero por las horas que salió antes. Luego divide entre la resta.'),
        casillas('Una bicicleta sale a **18** km/h. **3 horas después** sale una moto a **45** km/h.',
          [['ventaja, en km', '54'], ['descuenta cada hora', '27'], ['horas de la moto', '2']], ['54', '135', '27', '63', '2', '5'],
          'La ventaja sale de lo que avanzó la bicicleta sola.', '3 · 18 = 54; 45 − 18 = 27; 54 ÷ 27 = 2 horas.')]],
      'Más difícil: cambiar las dos unidades': [['Paso a paso: comprar con otra moneda',
        mira('El **euro** es una moneda de Europa. Supón que uno vale **4 500** pesos. ¿Con **300** euros alcanza para algo de **1 200 000**?',
          tablero([['en pesos', '300 · 4 500'], ['son', '1 350 000'], ['¿alcanza?', 'sí: es más', 'fo'], ['sobran', '150 000', 'fg']]),
          { f: 0, t: '1 euro → 4 500 pesos', r: '' }, 232, [
            ['La tasa de cambio dice cuántos pesos vale una moneda extranjera.', { r: 'tasa: pesos por cada euro' }],
            ['Para pasar a pesos se multiplica la cantidad por la tasa.', { f: 1 }, '$300 \\cdot 4\\,500$'],
            ['Haz 3 · 4 500 = 13 500 y agrega dos ceros.', { f: 2 }, '$300 \\cdot 4\\,500 = 1\\,350\\,000$'],
            ['Compara con el precio: 1 350 000 es más que 1 200 000.', { f: 3 }],
            ['Lo que sobra es la resta de los dos valores en pesos.', { f: 4, r: '1 350 000 − 1 200 000' }, '$1\\,350\\,000 - 1\\,200\\,000 = 150\\,000$'],
          ], 'Pasa todo a la misma moneda multiplicando por la tasa; después compara y resta.'),
        casillas('Supón que un dólar vale **4 100** pesos. Tienes **200** dólares y algo cuesta **700 000** pesos.',
          [['tus dólares en pesos', '820 000'], ['¿alcanza?', 'sí'], ['pesos que sobran', '120 000']], ['820 000', '82 000', 'sí', 'no', '120 000', '12 000'],
          'Primero multiplica por la tasa. Solo se comparan pesos con pesos.', '200 · 4 100 = 820 000, y sobran 120 000.')],
      ['Paso a paso: horas con minutos',
        mira('Un trote de **14** km dura **1 hora y 45 minutos**. ¿A qué velocidad media fue?',
          tablero([['minutos', '45 ÷ 60 = 0.75'], ['tiempo', '1 + 0.75 = 1.75'], ['sin punto', '1 400 ÷ 175'], ['velocidad', '8 km/h', 'fo']]),
          { f: 0, t: '14 km en 1 h 45 min', r: '' }, 232, [
            ['Antes de dividir, el tiempo debe quedar todo en horas.', { r: 'minutos → horas' }],
            ['45 minutos de los 60 de una hora son 0.75 horas.', { f: 1 }, '$45 \\div 60 = 0.75$'],
            ['Se suma la hora completa: el viaje duró 1.75 horas.', { f: 2 }, '$1 + 0.75 = 1.75$'],
            ['Para 14 ÷ 1.75 multiplica los dos números por 100.', { f: 3, r: 'los dos por 100' }, '$14 \\div 1.75 = 1\\,400 \\div 175$'],
            ['175 cabe 8 veces en 1 400: la velocidad es 8 km/h.', { f: 4, r: '8 · 175 = 1 400' }, '$1\\,400 \\div 175 = 8$'],
          ], 'Pasa los minutos a horas dividiendo entre 60, suma las horas y solo entonces divide.'),
        casillas('Una caminata de **9** km dura **2 horas y 15 minutos**.',
          [['15 min en horas', '0.25'], ['tiempo total en horas', '2.25'], ['velocidad en km/h', '4']], ['0.25', '0.15', '2.25', '2.15', '4', '5'],
          'Divide los minutos entre 60. Para la última cuenta, multiplica los dos números por 100.', '15 ÷ 60 = 0.25; 900 ÷ 225 = 4 km/h.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con tasas y velocidades.',
          errores, { m1: '30 min = 0.30 h', b1: '30 min = 0.5 h', f1: 0, m2: 'tiempo: vel. ÷ km', b2: 'tiempo: km ÷ vel.', f2: 0, m3: 'media: sumar y ÷ 2', b3: 'media: km ÷ horas', f3: 0, m4: 'de frente: restar', b4: 'de frente: sumar', f4: 0 }, 196, [
            ['Error 1: pegar los minutos tras el punto. Media hora es 0.5.', { f1: 1 }, '$30 \\div 60 = 0.5$'],
            ['Error 2: dividir al revés. El tiempo es distancia entre velocidad.', { f2: 1 }],
            ['Error 3: promediar las velocidades. Usa distancia total y tiempo total.', { f3: 1 }],
            ['Error 4: restar cuando van de frente. Se acercan sumando.', { f4: 1 }],
            ['Solo cuando uno persigue al otro las velocidades se restan.', {}],
            ['Revisa siempre las unidades: km/h pide el tiempo en horas, no en minutos.', {}],
          ], 'Minutos entre 60, tiempo es distancia entre velocidad, la media usa totales y de frente se suma.'),
        casillas('Resuelve sin caer en las trampas.',
          [['2 h 30 min en horas', '2.5'], ['de frente a 30 y 45: acercan', '75'], ['uno de 45 persigue a uno de 30: descuenta', '15']], ['2.5', '2.3', '75', '37', '15', '90'],
          'Piensa en cada caso si las velocidades ayudan juntas o una compite con la otra.', '2.5 horas; 30 + 45 = 75; 45 − 30 = 15.')]],
    },
    practica: {
      'Paso a paso: el dato que falta': ['tres-viajes'],
      'Paso a paso: la velocidad media': ['media-viaje'],
      'Paso a paso: dos que se acercan': ['reloj-encuentro'],
      'Paso a paso: uno persigue a otro': ['reloj-caza'],
      'Paso a paso: salir más tarde': ['sale-despues'],
      'Paso a paso: comprar con otra moneda': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Tasas, tiempos con punto, el dato que falta, velocidad media, encuentros, persecuciones y cambio de moneda.',
  });
}
;
//#archivo js/explora-det-pu-ag.js
// Lecciones muy detalladas del mundo «pu-ag» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-ap.js
// Lecciones muy detalladas del mundo «pu-ap» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-ar.js
// Lecciones muy detalladas del mundo «pu-ar» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-cd.js
// Lecciones muy detalladas del mundo «pu-cd» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-cj.js
// Lecciones muy detalladas del mundo «pu-cj» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-cn.js
// Lecciones muy detalladas del mundo «pu-cn» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-co.js
// Lecciones muy detalladas del mundo «pu-co» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-dt.js
// Lecciones muy detalladas del mundo «pu-dt» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-ec.js
// Lecciones muy detalladas del mundo «pu-ec» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-es.js
// Lecciones muy detalladas del mundo «pu-es» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-fu.js
// Lecciones muy detalladas del mundo «pu-fu» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-gr.js
// Lecciones muy detalladas del mundo «pu-gr» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-in.js
// Lecciones muy detalladas del mundo «pu-in» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-lf.js
// Lecciones muy detalladas del mundo «pu-lf» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-lo.js
// Lecciones muy detalladas del mundo «pu-lo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-nu.js
// Lecciones muy detalladas del mundo «pu-nu» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-op.js
// Lecciones muy detalladas del mundo «pu-op» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-pb.js
// Lecciones muy detalladas del mundo «pu-pb» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-pr.js
// Lecciones muy detalladas del mundo «pu-pr» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-rf.js
// Lecciones muy detalladas del mundo «pu-rf» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-se.js
// Lecciones muy detalladas del mundo «pu-se» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-vo.js
// Lecciones muy detalladas del mundo «pu-vo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
