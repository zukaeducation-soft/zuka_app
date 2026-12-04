// Preicfes · Matemáticas · mundo icf-ma-dispersion: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Cada lección tiene su puesta en escena: el campo de tiro (rango y desviación), la línea de control de calidad de la fábrica
// (percentiles y cajas) y el estadio de noche (correlación). Los números de aquí no salen en los ejercicios de la lección.
{
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const media = a => a.reduce((s, x) => s + x, 0) / a.length;
  const corr = pts => {
    const mx = media(pts.map(p => p[0])), my = media(pts.map(p => p[1]));
    let sxy = 0, sxx = 0, syy = 0;
    pts.forEach(([x, y]) => { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; });
    return sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0;
  };
  // Regla horizontal de a a b en la altura y, con sus marcas.
  const regla = (K, X, y, a, b, cada = 1, rot = 2) => {
    let h = K.l(X(a), y, X(b), y, 'lm gr');
    for (let x = a; x <= b; x += cada) h += K.l(X(x), y - 4, X(x), y + 4, 'lm') + ((x - a) % rot === 0 ? K.t(X(x), y + 18, N(x), 's tm') : '');
    return h;
  };
  const flecha = (K, x, y, cls = 'fa') => K.l(x, y - 30, x, y - 4, 'lm') + K.p([[x, y], [x - 5, y - 9], [x + 5, y - 9]], cls) + K.p([[x, y - 30], [x - 5, y - 38], [x + 5, y - 38]], 'fn');

  // ================================================================================== lección 1: el campo de tiro
  const XT = x => 34 + x * 23;   // regla de 0 a 12 puntos
  // El promedio, que ya se conoce: la cuarta flecha completa el promedio pedido.
  const cuartaFlecha = (v, K) => {
    const d = [2, 4, 9, v.x], m = media(d);
    let h = regla(K, XT, 150, 0, 12) + K.t(170, 22, 'cuatro flechas, promedio pedido: 5', 's tm');
    d.forEach((x, i) => { h += flecha(K, XT(x), 146 - (i % 2) * 44, i === 3 ? 'fA' : 'fa'); });
    return h + K.l(XT(m), 60, XT(m), 160, 'lo d') + K.t(XT(m), 54, `promedio ${N(m)}`, 's to');
  };
  // El rango: dos flechas que se abren alrededor del mismo centro.
  const abreRango = (v, K) => {
    let h = regla(K, XT, 150, 0, 12) + K.t(170, 22, 'mismo promedio, 6: solo cambia qué tan abierto tira', 's tm');
    [6, 6 - v.d, 6 + v.d].forEach((x, i) => { h += flecha(K, XT(x), 146 - (i ? 0 : 44), i ? 'fA' : 'fa'); });
    return h + (v.d ? K.l(XT(6 - v.d), 170, XT(6 + v.d), 170, 'la') + K.t(170, 188, `rango = ${6 + v.d} − ${6 - v.d} = ${2 * v.d}`, 's ta') : K.t(170, 188, 'rango 0: todo en el centro', 's tm'));
  };
  // Las desviaciones con signo: el promedio es la línea donde se cancelan.
  const balanzaDesvio = (v, K) => {
    const d = [3, 5, 9, 11], s = d.reduce((a, x) => a + (x - v.m), 0);
    let h = regla(K, XT, 160, 0, 12) + K.l(XT(v.m), 30, XT(v.m), 160, 'lo');
    d.forEach((x, i) => {
      const y = 50 + i * 24;
      h += K.c(XT(x), y, 5, 'fa') + K.l(XT(v.m), y, XT(x), y, x >= v.m ? 'lg' : 'lf') + K.t((XT(v.m) + XT(x)) / 2, y - 6, (x >= v.m ? '+' : '') + N(x - v.m), x >= v.m ? 's tg' : 's tf');
    });
    return h + K.t(300, 26, `suma ${N(s)}`, s ? 'b tm' : 'b tg', 'end');
  };
  // Varianza = promedio de los cuadrados; desviación = su raíz.
  const cuadrados = (v, K) => {
    const X = x => 40 + x * 22, y0 = 168, a = 6 - v.s, b = 6 + v.s, ld = v.s * 22;
    let h = regla(K, X, y0, 0, 12);
    h += K.r(X(a), y0 - ld, ld, ld, 'fa', 2) + K.r(X(6), y0 - ld, ld, ld, 'fa', 2);
    h += K.c(X(a), y0, 5, 'fA') + K.c(X(b), y0, 5, 'fA') + K.l(X(6), y0 - 150, X(6), y0, 'lo d');
    return h + K.t(170, 22, `cuadrados de ${v.s * v.s} y ${v.s * v.s}: varianza ${v.s * v.s}`, 'b ta') + K.t(170, 42, `desviación = √${v.s * v.s} = ${v.s}`, 's to');
  };
  // Lo que viene: un dato raro arrastra el promedio y la desviación; la mediana se queda.
  const datoRaro = (v, K) => {
    const X = x => 30 + x * 13;
    let h = regla(K, X, 150, 0, 22, 1, 4);
    const pila = {};
    [4, 4, 5, 5, 6, 6].forEach(x => { const k = pila[x] = (pila[x] || 0) + 1; h += K.c(X(x), 136 - (k - 1) * 12, 5, 'fa'); });
    h += K.f(v.r, K.c(X(20), 136, 6, 'fF') + K.t(X(20), 118, 'dato raro', 's tf'));
    h += K.f(v.m, K.l(X(5), 50, X(5), 160, 'lg') + K.t(X(5), 44, 'mediana 5', 's tg'));
    h += K.f(v.p, K.l(X(50 / 7), 70, X(50 / 7), 160, 'lo d') + K.t(X(50 / 7) + 6, 66, 'promedio 7.1', 's to', 'start'));
    return h + K.f(v.c, K.r(X(4), 172, X(6) - X(4), 12, 'fg', 3) + K.t(170, 200, 'cuartiles: no les importa el raro', 's tg'));
  };
  xpCambia('icf-ma-dispersion-1', {
    '^': { ...xpHaz('dibujo', 'Viene del promedio: un arquero ya clavó 2, 4 y 9. Arrastra la cuarta flecha para que el promedio de las cuatro sea 5.', { dib: cuartaFlecha, v: { x: 12 }, metas: { x: 5 }, alto: 176,
      manijas: [{ k: 'x', min: 0, max: 12, paso: 1, cara: 'h', en: v => [XT(v.x), 166], de: x => (x - 34) / 23 }],
      lee: v => `$\\tfrac{2 + 4 + 9 + ${v.x}}{4} = ${N(media([2, 4, 9, v.x]))}$`, dice: v => (v.x === 5 ? 'Suman 20 y son 4: el promedio es 5.' : 'El promedio es la suma repartida en partes iguales.') }, 'El promedio reparte el total en partes iguales; dice dónde está el centro, no qué tan regados están.'), conecta: 'icf-ma-datos-2' },
    'Datos: 10, 12, 14 y 16': xpHaz('dibujo', 'Dos arqueros tienen promedio 6. Abre las flechas del segundo hasta que su rango sea 8.', { dib: abreRango, v: { d: 1 }, metas: { d: 4 }, alto: 196,
      manijas: [{ k: 'd', min: 0, max: 6, paso: 1, cara: 'h', en: v => [XT(6 + v.d), 166], de: x => (x - 34) / 23 - 6 }],
      lee: v => `$${6 + v.d} - ${6 - v.d} = ${2 * v.d}$`, dice: () => 'El promedio no se movió: el rango solo mira la flecha más alta y la más baja.' }, 'El rango es el mayor menos el menor: mide el ancho, no el centro.'),
    'Datos 2, 6, 7 y 13': xpHaz('dibujo', 'Flechas en 3, 5, 9 y 11. Mueve la línea vertical hasta que las desviaciones den cero: las de la derecha suman y las de la izquierda restan.', { dib: balanzaDesvio, v: { m: 2 }, metas: { m: 7 }, alto: 184,
      manijas: [{ k: 'm', min: 0, max: 12, paso: 1, cara: 'h', en: v => [XT(v.m), 30], de: x => (x - 34) / 23 }],
      lee: v => `$\\sum (x - ${v.m}) = ${N([3, 5, 9, 11].reduce((a, x) => a + x - v.m, 0))}$`, dice: () => 'Las de la derecha suman y las de la izquierda restan.' }, 'Las desviaciones del promedio siempre suman cero: por eso se elevan al cuadrado antes de promediarlas.'),
    'Datos 4 y 10': xpHaz('dibujo', 'Dos flechas a la misma distancia de 6. Sepáralas hasta que la varianza (el promedio de los cuadrados) sea 9.', { dib: cuadrados, v: { s: 1 }, metas: { s: 3 }, alto: 186,
      manijas: [{ k: 's', min: 1, max: 5, paso: 1, cara: 'h', en: v => [40 + (6 + v.s) * 22, 168], de: x => (x - 40) / 22 - 6 }],
      lee: v => `$\\tfrac{${v.s}^2 + ${v.s}^2}{2} = ${v.s * v.s}$`, dice: v => `Cada flecha está a ${v.s} del centro.` }, 'La varianza promedia los cuadrados de las distancias; la desviación es su raíz y vuelve a las unidades de los datos.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: un solo dato raro infla el promedio y la desviación. La mediana y los cuartiles casi no se mueven: por eso se usan en cajas.', { dib: datoRaro, v: { r: 0, m: 0, p: 0, c: 0 }, alto: 206 }, [
      ['Seis tiros juntos y uno muy lejos, en veinte.', { r: 1 }],
      ['La mediana sigue en cinco: el raro solo cuenta como uno más a la derecha.', { m: 1 }],
      ['El promedio salta de cinco a más de siete: el raro lo arrastra.', { p: 1 }],
      ['Los cuartiles miran posiciones, no tamaños: la caja casi no cambia.', { c: 1 }],
    ], 'Contra datos raros, la mediana y los cuartiles resisten mejor que el promedio.'), prepara: 'icf-ma-dispersion-2' },
  });

  // ================================================================================== lección 2: control de calidad en la fábrica
  const XF = x => 30 + x * 20;   // regla de 0 a 14 milímetros
  // Mediana: el corte que deja tantos tornillos a cada lado.
  const corteMediana = (v, K) => {
    const d = [1, 3, 5, 7, 8, 10, 12], izq = d.filter(x => x < v.m).length, der = d.filter(x => x > v.m).length;
    let h = regla(K, XF, 160, 0, 14);
    d.forEach(x => { h += K.r(XF(x) - 5, 150 - 18 - x * 7, 10, 18 + x * 7, x < v.m ? 'fg' : x > v.m ? 'fa' : 'fA', 2); });
    return h + K.l(XF(v.m), 20, XF(v.m), 160, 'lo') + K.t(XF(v.m) - 8, 30, `${izq} ←`, 's tg', 'end') + K.t(XF(v.m) + 8, 30, `→ ${der}`, 's ta', 'start');
  };
  // Percentil: la compuerta que deja pasar una parte de las cajas.
  const compuerta = (v, K) => {
    let h = K.l(20, 150, 320, 150, 'lm gr') + K.t(170, 22, '20 cajas, ordenadas por peso', 's tm');
    for (let i = 0; i < 20; i++) h += K.r(24 + i * 14.5, 150 - 16 - i * 3, 11, 16 + i * 3, i < v.k ? 'fg' : 'fa', 2);
    const x = 24 + v.k * 14.5 - 2;
    return h + K.l(x, 40, x, 160, 'lo') + K.t(x, 176, `${v.k} de 20 = ${v.k * 5} %`, 's to');
  };
  // La caja: de Q1 a Q3 cabe la mitad central.
  const cajaMitad = (v, K) => {
    const d = [2, 4, 5, 7, 8, 9, 11, 12, 14, 15, 17], X = x => 26 + x * 16;
    let h = regla(K, X, 170, 0, 18);
    const dentro = d.filter(x => x >= v.a && x <= v.b).length;
    h += K.r(X(v.a), 96, X(v.b) - X(v.a), 40, 'fc', 4) + K.l(X(9), 96, X(9), 136, 'lm');
    d.forEach(x => { h += K.c(X(x), 154, 5, x >= v.a && x <= v.b ? 'fA' : 'fa'); });
    return h + K.t(170, 40, `${dentro} de 11 datos dentro de la caja`, 'b ta') + K.t(X(9), 90, 'mediana 9', 's tm');
  };
  // El promedio se va detrás de un dato raro; la mediana no.
  const raroFabrica = (v, K) => {
    const d = [2, 3, 5, 6, v.x], m = media(d), X = x => 20 + x * 7.5;
    let h = regla(K, X, 150, 0, 40, 1, 10);
    d.forEach((x, i) => { h += K.c(X(x), 136, i === 4 ? 6 : 5, i === 4 ? 'fF' : 'fa'); });
    h += K.l(X(5), 40, X(5), 160, 'lg') + K.t(X(5), 34, 'mediana 5', 's tg');
    return h + K.l(X(m), 70, X(m), 160, 'lo d') + K.t(X(m) + 6, 66, `promedio ${N(m)}`, 's to', 'start');
  };
  // Viene de: la mediana del mundo de los datos.
  const repasoMediana = (v, K) => {
    const d = [4, 9, 6, 2, 8], s = [...d].sort((a, b) => a - b);
    let h = '';
    d.forEach((x, i) => { h += K.f(1 - v.o, K.r(40 + i * 54, 60, 40, 40, 'fa', 6) + K.t(60 + i * 54, 86, x, 'b')); });
    s.forEach((x, i) => { h += K.f(v.o, K.r(40 + i * 54, 60, 40, 40, i === 2 && v.m ? 'fA' : 'fa', 6) + K.t(60 + i * 54, 86, x, 'b')); });
    h += K.f(v.m, K.t(168, 128, 'el del centro: 6', 's to'));
    return h + K.f(v.q, K.l(40, 150, 300, 150, 'lm') + K.t(94, 170, 'cuarta parte', 's tg') + K.t(244, 170, 'cuarta parte', 's tg') + K.t(170, 190, 'los cuartiles cortan cada mitad otra vez', 's tm'));
  };
  // Lo que viene: dos variables a la vez.
  const dosVariables = (v, K) => {
    const X = x => 50 + x * 30, Y = y => 180 - y * 14;
    let h = K.l(40, 180, 320, 180, 'lm gr') + K.l(40, 180, 40, 20, 'lm');
    h += K.f(v.u, K.r(60, 186, 230, 8, 'fa', 3) + K.t(170, 210, 'una variable: su caja', 's tm'));
    [[1, 2], [2, 3], [3, 3.5], [4, 5], [5, 5.5], [6, 7], [7, 7.5], [8, 9]].forEach(([x, y]) => { h += K.f(v.n, K.c(X(x), Y(y), 5, 'fa')); });
    return h + K.f(v.r, K.l(X(0.5), Y(1.5), X(8.5), Y(9.2), 'lo d') + K.t(X(8.5), Y(9.6), 'suben juntas', 's to', 'end'));
  };
  xpCambia('icf-ma-dispersion-2', {
    '^': { ...xpMira('dibujo', 'Viene de la mediana: se ordenan los datos y se toma el del centro. Un cuartil es la misma idea, partida otra vez por la mitad.', { dib: repasoMediana, v: { o: 0, m: 0, q: 0 }, alto: 200 }, [
      ['Cinco piezas medidas en milímetros, sin orden.', {}],
      ['Primero se ordenan de menor a mayor.', { o: 1 }],
      ['La mediana es la del centro: seis.', { m: 1 }],
      ['Si cada mitad se parte otra vez, salen los cuartiles.', { q: 1 }],
    ], 'Los cuartiles parten los datos ordenados en cuatro partes con la misma cantidad.'), conecta: 'icf-ma-datos-2' },
    'Datos: 6, 2, 9, 4, 11, 7': xpHaz('dibujo', 'Siete tornillos ya ordenados por largo. Mueve el corte hasta que deje la misma cantidad a cada lado.', { dib: corteMediana, v: { m: 2 }, metas: { m: 7 }, alto: 182,
      manijas: [{ k: 'm', min: 0, max: 14, paso: 1, cara: 'h', en: v => [XF(v.m), 20], de: x => (x - 30) / 20 }],
      lee: v => `$\\text{corte} = ${v.m}\\ \\text{mm}$`, dice: () => 'La mediana es la posición del centro, no el promedio.' }, 'Con siete datos, la mediana es el cuarto: deja tres a cada lado.'),
    'De 80 personas, 56': xpHaz('dibujo', 'El control deja pasar las cajas livianas. Mueve la compuerta hasta el percentil 85: el 85 % de las cajas queda antes.', { dib: compuerta, v: { k: 4 }, metas: { k: 17 }, alto: 186,
      manijas: [{ k: 'k', min: 0, max: 20, paso: 1, cara: 'h', en: v => [24 + v.k * 14.5 - 2, 40], de: x => (x - 22) / 14.5 }],
      lee: v => `$\\tfrac{${v.k}}{20} = ${v.k * 5}\\,\\%$`, dice: () => 'Cada caja es el 5 % de las veinte.' }, 'El percentil p es el valor que deja el p % de los datos por debajo.'),
    'Cuartiles 8, 11 y 20': xpHaz('dibujo', 'Once piezas, mediana 9. Arrastra los bordes de la caja hasta Q1 y Q3: la mediana de cada mitad, sin contar el 9.', { dib: cajaMitad, v: { a: 2, b: 17 }, metas: { a: 5, b: 14 }, alto: 192,
      manijas: [{ k: 'a', min: 0, max: 9, paso: 1, cara: 'h', en: v => [26 + v.a * 16, 116], de: x => (x - 26) / 16 }, { k: 'b', min: 9, max: 18, paso: 1, cara: 'h', en: v => [26 + v.b * 16, 116], de: x => (x - 26) / 16 }],
      lee: v => `$Q_1 = ${v.a},\\ Q_3 = ${v.b},\\ Q_3 - Q_1 = ${v.b - v.a}$`, dice: () => 'Mitad de abajo: 2, 4, 5, 7, 8. Mitad de arriba: 11, 12, 14, 15, 17.' }, 'La caja va de Q1 a Q3; su largo, Q3 − Q1, es el rango intercuartílico.'),
    'Datos: 1, 4, 4, 7, 8, 10 y 13': xpHaz('dibujo', 'Cinco piezas: 2, 3, 5, 6 y una defectuosa. Arrastra la defectuosa hasta que el promedio llegue a 9; mira la mediana.', { dib: raroFabrica, v: { x: 9 }, metas: { x: 29 }, alto: 176,
      manijas: [{ k: 'x', min: 6, max: 40, paso: 1, cara: 'h', en: v => [20 + v.x * 7.5, 136], de: x => (x - 20) / 7.5 }],
      lee: v => `$\\tfrac{16 + ${v.x}}{5} = ${N((16 + v.x) / 5)}$`, dice: () => 'La mediana sigue en 5 aunque la pieza se vaya lejos.' }, 'Un dato raro arrastra el promedio; la mediana no se mueve.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: hasta aquí, una variable a la vez. Si se mide a la vez el largo y el peso, la pregunta es si suben juntos: la correlación.', { dib: dosVariables, v: { u: 0, n: 0, r: 0 }, alto: 214 }, [
      ['Con una sola medida, la caja resume todo.', { u: 1 }],
      ['Con dos medidas por pieza, cada pieza es un punto.', { n: 1 }],
      ['Si los puntos suben juntos, hay correlación positiva.', { r: 1 }],
      ['Medir qué tan juntos suben es la siguiente lección.', { u: 1, n: 1, r: 1 }],
    ], 'Dos variables se miran juntas en una nube de puntos.'), prepara: 'icf-ma-dispersion-3' },
  });

  // ================================================================================== lección 3: el estadio de noche
  const RU = [0.6, -0.8, 0.3, -0.5, 0.9, -0.2, 0.4, -0.7];   // ruido fijo de la nube
  const nubePts = (s, n) => RU.map((e, i) => [i + 1, 6 + s * (i + 1 - 4.5) * 0.8 + e * n]);
  const XE = x => 40 + x * 32, YE = y => 186 - y * 13;
  const nube = (v, K) => {
    const pts = nubePts(v.s, v.n ?? 1), r = corr(pts);
    let h = K.l(30, 186, 320, 186, 'lm gr') + K.l(30, 186, 30, 20, 'lm');
    h += K.l(XE(0.5), YE(6 + v.s * -3.2), XE(8.5), YE(6 + v.s * 3.2), 'lo d');
    pts.forEach(([x, y]) => { h += K.c(XE(x), YE(y), 5, 'fa'); });
    return h + K.t(310, 32, `r = ${N(r)}`, 'b ta', 'end');
  };
  const ladoNube = v => [XE(8.5), YE(6 + v.s * 3.2)];
  // Viene de la recta: pendiente positiva sube, negativa baja.
  const repasoRecta = (v, K) => {
    const X = x => 60 + x * 26, Y = y => 180 - y * 14;
    let h = K.l(40, 180, 320, 180, 'lm gr') + K.l(60, 190, 60, 20, 'lm');
    h += K.f(v.p, K.l(X(0), Y(2), X(9), Y(11), 'lg gr') + K.t(X(9), Y(11) + 16, 'm > 0: sube', 's tg', 'end'));
    h += K.f(v.n, K.l(X(0), Y(10), X(9), Y(1), 'lf gr') + K.t(X(9), Y(1) - 8, 'm < 0: baja', 's tf', 'end'));
    return h + K.f(v.c, K.t(180, 30, '¿a cuál se parece la nube?', 's ta'));
  };
  // Una recta que se estira fuera de los datos termina diciendo cosas imposibles.
  const extrapola = (v, K) => {
    const X = m => 40 + m * 4.6, Y = t => 170 - t * 11, t = 12 - 0.25 * v.m;
    let h = K.l(30, 170, 320, 170, 'lm gr') + K.l(40, 170, 40, 20, 'lm') + K.t(40, 186, '0', 's tm') + K.t(X(60), 186, '60 meses', 's tm', 'end');
    h += K.r(X(0), 26, X(6) - X(0), 144, 'fc', 2) + K.t(X(3), 22, 'datos', 's tm');
    [[0, 12.1], [1, 11.7], [2, 11.6], [3, 11.2], [4, 11.1], [5, 10.7], [6, 10.6]].forEach(([m, tt]) => { h += K.c(X(m), Y(tt), 4, 'fa'); });
    h += K.l(X(0), Y(12), X(v.m), Y(t), v.m > 6 ? 'lf d' : 'lo');
    return h + K.c(X(v.m), Y(Math.max(t, -1)), 6, t <= 0 ? 'fF' : 'fA') + K.t(Math.min(300, X(v.m) + 8), Math.max(30, Y(Math.max(t, -1)) - 10), `${N(t)} s`, t <= 0 ? 'b tf' : 'b ta', 'start');
  };
  // Lo que viene: el azar, cuando la nube no dice nada.
  const azarViene = (v, K) => {
    const pts = [[1, 6], [2, 3], [3, 8], [4, 5], [5, 2], [6, 7], [7, 4], [8, 6]];
    let h = K.l(30, 186, 320, 186, 'lm gr') + K.l(30, 186, 30, 20, 'lm');
    pts.forEach(([x, y]) => { h += K.f(v.n, K.c(XE(x), YE(y), 5, 'fa')); });
    h += K.f(v.r, K.t(250, 32, `r = ${N(corr(pts))}`, 'b ta'));
    return h + K.f(v.a, K.r(200, 60, 110, 36, 'fc', 8) + K.t(255, 84, 'puro azar', 's to'));
  };
  xpCambia('icf-ma-dispersion-3', {
    '^': { ...xpMira('dibujo', 'Viene de la función lineal: con pendiente positiva la recta sube y con negativa baja. Una nube de puntos se parece, más o menos, a una de esas rectas.', { dib: repasoRecta, v: { p: 0, n: 0, c: 0 }, alto: 200 }, [
      ['Con pendiente positiva, la recta sube de izquierda a derecha.', { p: 1 }],
      ['Con pendiente negativa, baja.', { n: 1 }],
      ['La correlación pregunta a cuál de las dos se parece una nube de puntos.', { c: 1 }],
      ['Y también qué tan cerca de esa recta quedan los puntos.', { p: 1, n: 1, c: 1 }],
    ], 'La correlación es el signo y la fuerza de la recta que insinúa la nube.'), conecta: 'icf-ma-lineal-1' },
    'Cada punto es un día': xpHaz('dibujo', 'Cada punto es un partido: minutos de calentamiento y goles. Inclina la nube para que más calentamiento vaya con más goles.', { dib: nube, v: { s: -1, n: 1 }, cumple: v => v.s > 0, sol: { s: 1 }, alto: 200,
      manijas: [{ k: 's', min: -2, max: 2, paso: 0.5, cara: 'v', en: ladoNube, de: (x, y) => ((186 - y) / 13 - 6) / 3.2 }],
      lee: v => `$r = ${N(corr(nubePts(v.s, 1)))}$`, dice: v => (v.s > 0 ? 'Suben juntas: correlación positiva.' : v.s < 0 ? 'Cuando una sube, la otra baja.' : 'Plana: no hay tendencia.') }, 'Si las dos variables suben juntas, r es positivo; si una baja cuando la otra sube, negativo.'),
    'Subraya el par con correlación': xpHaz('dibujo', 'Ahora minutos jugados y energía que queda. Inclina la nube hacia abajo hasta que r baje de −0.95.', { dib: nube, v: { s: 0.5, n: 1 }, cumple: v => corr(nubePts(v.s, 1)) < -0.95, sol: { s: -2 }, alto: 200,
      manijas: [{ k: 's', min: -2, max: 2, paso: 0.5, cara: 'v', en: ladoNube, de: (x, y) => ((186 - y) / 13 - 6) / 3.2 }],
      lee: v => `$r = ${N(corr(nubePts(v.s, 1)))}$`, dice: () => 'Más inclinada, el mismo ruido pesa menos.' }, 'Una r cercana a −1 es una relación negativa fuerte: los puntos casi caen sobre una recta que baja.'),
    'Subraya la correlación': xpHaz('dibujo', 'El signo dice hacia dónde; la fuerza, qué tan juntos van. Aprieta la nube contra su recta hasta que r sea exactamente 1.', { dib: nube, v: { s: 1, n: 3 }, metas: { n: 0 }, alto: 200,
      manijas: [{ k: 'n', min: 0, max: 3, paso: 0.5, cara: 'h', en: v => [40 + (4 + v.n) * 32, 24], de: x => (x - 40) / 32 - 4 }],
      lee: v => `$r = ${N(corr(nubePts(1, v.n)))}$`, dice: v => (v.n ? 'Mientras más regados, más cerca de cero.' : 'Todos sobre la recta: r = 1.') }, 'Mientras más pegados a una recta, más cerca está r de 1 o de −1; regados, cerca de 0.'),
    'Con niños de 2 a 10 años': xpHaz('dibujo', 'Un corredor baja su tiempo 0.25 s por mes en 6 meses. Estira la recta hacia el futuro hasta que prediga 0 segundos.', { dib: extrapola, v: { m: 6 }, metas: { m: 48 }, alto: 196,
      manijas: [{ k: 'm', min: 0, max: 60, paso: 4, cara: 'h', en: v => [40 + v.m * 4.6, 170 - Math.max(12 - 0.25 * v.m, -1) * 11], de: x => (x - 40) / 4.6 }],
      lee: v => `$12 - 0.25 \\cdot ${v.m} = ${N(12 - 0.25 * v.m)}$`, dice: v => (v.m > 6 ? 'Fuera de los datos, la recta ya no tiene por qué valer.' : 'Dentro de los datos, la recta describe bien.') }, 'Una tendencia vale dentro del rango de los datos; estirarla lejos (extrapolar) predice cosas imposibles.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: cuando r está cerca de cero, la nube no sigue ninguna recta. Lo que queda es azar, y el azar también se mide: con probabilidades.', { dib: azarViene, v: { n: 0, r: 0, a: 0 }, alto: 200 }, [
      ['Ocho puntos sin dirección.', { n: 1 }],
      ['Su correlación queda cerca de cero.', { r: 1 }],
      ['Ahí manda el azar: el siguiente mundo aprende a contarlo.', { a: 1 }],
      ['Contar casos posibles es el primer paso para medir el azar.', { n: 1, r: 1, a: 1 }],
    ], 'Sin tendencia, lo que queda es azar, y se mide con probabilidad.'), prepara: 'icf-ma-azar-1' },
  });

  // ================================================================ «Así lo pregunta el examen»: la figura del problema
  // La muestra y el «Tu turno» de cada lección llevan dibujados los datos del enunciado; en la muestra, `fig` resalta el dato del
  // que habla cada momento. Los pasos se escriben en js/explora-icf-ma-12-pasos.js: aquí solo se les añade la figura.
  const conFig = (figura, figs = []) => viejo => ({ ...viejo, ...(viejo.tipo === 'muestra'
    ? { en: { ...viejo.en, figura }, momentos: viejo.momentos.map((m, i) => (figs[i] == null ? m : { ...m, fig: figs[i] })) }
    : { figura }) });

  // Lección 1: promedio común y una franja de promedio ± desviación por grupo. n = 1 resalta el promedio; n = 2, la franja angosta.
  const bandas = o => (K, n) => {
    const X = t => 100 + (t - o.lo) * 210 / (o.hi - o.lo), Xm = X(o.prom);
    let h = regla(K, X, 150, o.lo, o.hi, o.cada, o.rot) + K.t(X(o.hi), 138, o.eje, 's tm', 'end');
    h += K.l(Xm, 34, Xm, 140, n === 1 ? 'lg gr' : 'lo d') + K.t(Xm, 26, `promedio ${o.promT}`, n === 1 ? 's tg' : 's to');
    o.filas.forEach(([quien, d, dT], i) => {
      const y = 58 + i * 50;
      h += K.t(14, y, quien, 'b ta', 'start') + K.t(14, y + 16, `desv. ${dT}`, 's tm', 'start');
      h += K.r(X(o.prom - d), y - 10, X(o.prom + d) - X(o.prom - d), 18, n === 2 && i === 0 ? 'fA' : 'fa', 4);
    });
    return h + K.t(30, 184, 'franja: promedio ± desviación', 's tm', 'start');
  };
  xpCambia('icf-ma-dispersion-1', {
    'Dos atletas tienen el mismo promedio': conFig({ alto: 192, alt: 'Juan y Pedro con promedio 12.0 s; la franja de Juan mide 0.2 s a cada lado y la de Pedro, 0.9 s.',
      dib: bandas({ lo: 11, hi: 13, cada: 0.5, rot: 1, prom: 12, promT: '12.0 s', eje: 'segundos', filas: [['Juan', 0.2, '0.2 s'], ['Pedro', 0.9, '0.9 s']] }) }, [0, 1, 0, 0, 2]),
    'Dos panaderías venden en promedio': conFig({ alto: 192, alt: 'Las panaderías A y B con promedio 50 panes; la desviación de A es 4 y la de B, 15.',
      dib: bandas({ lo: 30, hi: 70, cada: 5, rot: 2, prom: 50, promT: '50 panes', eje: 'panes al día', filas: [['A', 4, '4'], ['B', 15, '15']] }) }),
  });

  // Lección 2: la fila de todos, ordenada de menor a mayor puntaje, con la marca del estudiante. n = 1 resalta los de encima;
  // n = 2, los de debajo. Sin bloques (o.bloques = 0) la fila es una barra lisa: en «Tu turno» no se cuentan pedazos.
  const fila = o => (K, n) => {
    const x0 = 30, w = 280, xp = x0 + w * o.p / 100, b = o.bloques;
    let h = K.t(170, 22, `${o.n} ${o.quienes}, de menor a mayor puntaje`, 's tm');
    if (b) for (let i = 0; i < b; i++) { const deb = i < b * o.p / 100; h += K.r(x0 + i * w / b + 0.8, 60, w / b - 1.6, 24, n === 2 && deb ? 'fo' : n === 1 && !deb ? 'ff' : 'fc', 2); }
    else h += K.r(x0, 60, w, 24, 'fc', 4);
    h += K.l(xp, 50, xp, 96, 'la gr') + K.p([[xp - 5, 44], [xp + 5, 44], [xp, 52]], 'fA') + K.t(o.p > 70 ? xp + 6 : xp, 38, `${o.quien}: percentil ${o.p}`, 's ta', o.p > 70 ? 'end' : 'middle');
    h += K.t(x0, 104, 'menor', 's tm', 'start') + K.t(x0 + w, 104, 'mayor', 's tm', 'end');
    if (n === 1) h += K.t(x0 + w, 126, `${o.n * (100 - o.p) / 100} por encima`, 's tf', 'end');
    if (n === 2) h += K.t((x0 + xp) / 2, 126, `${o.n * o.p / 100} por debajo`, 's to');
    return h;
  };
  xpCambia('icf-ma-dispersion-2', {
    'Sara quedó en el percentil 90': conFig({ alto: 134, alt: 'Los 400 estudiantes en fila, de menor a mayor puntaje, y Sara en el percentil 90.',
      dib: fila({ n: 400, quienes: 'estudiantes', quien: 'Sara', p: 90, bloques: 20 }) }, [0, 0, 0, 1, 2]),
    'Tomás quedó en el percentil 60': conFig({ alto: 112, alt: 'Los 250 aspirantes en fila, de menor a mayor puntaje, y Tomás en el percentil 60.',
      dib: fila({ n: 250, quienes: 'aspirantes', quien: 'Tomás', p: 60, bloques: 0 }) }),
  });

  // Lección 3: la nube del enunciado con su r. n = 1 traza la tendencia; n = 2 marca una ciudad que se sale de ella.
  const CIUDADES = [[1.5, 10], [3, 9.5], [3, 6.5], [7, 3.5], [4, 7], [9, 5], [3.5, 5], [10, 3.5], [1.5, 6], [3.5, 4.5], [5, 7], [4.5, 7], [6.5, 6.5], [9.5, 3], [2.5, 5],
    [7, 3.5], [9, 3], [6.5, 2.5], [7, 3.5], [7, 2], [8, 1.5], [4, 7.5], [8, 2.5], [4.5, 8], [4.5, 4.5], [7.5, 3], [5, 5.5], [5, 4], [6, 5.5], [6, 6]];   // r = −0.70
  const FAMILIAS = [[0, 6], [1, 7], [2, 8.5], [3, 7.5], [0, 5], [1, 6], [2, 5], [3, 6], [0, 1.5], [1, 5], [2, 4.5], [3, 6.5], [0, 5.5], [1, 7], [2, 5], [3, 6.5], [0, 2],
    [1, 5.5], [2, 4], [3, 10], [0, 3.5], [1, 3.5], [2, 5], [3, 6.5], [0, 4], [1, 2.5], [2, 8.5], [3, 8.5], [0, 4.5], [1, 4.5], [2, 5.5], [3, 6], [0, 3], [1, 2.5], [2, 7.5],
    [3, 7], [0, 6], [1, 5], [2, 8.5], [3, 8.5], [0, 5.5], [1, 6.5], [2, 8.5], [3, 6.5], [0, 2], [1, 3.5], [2, 7], [3, 5.5], [0, 6], [1, 2.5]];   // r = 0.59, unos 0.6
  const ciudades = (K, n) => {
    const X = x => 40 + x * 26, Y = y => 150 - y * 12, mx = media(CIUDADES.map(q => q[0])), my = media(CIUDADES.map(q => q[1]));
    const m = CIUDADES.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) / CIUDADES.reduce((s, [x]) => s + (x - mx) ** 2, 0);
    let h = K.l(30, 150, 318, 150, 'lm gr') + K.l(40, 160, 40, 26, 'lm') + K.t(318, 168, 'bibliotecas', 's tm', 'end') + K.t(46, 22, 'delitos', 's tm', 'start');
    h += K.t(318, 30, `r = ${N(corr(CIUDADES))}`, 'b ta', 'end');
    CIUDADES.forEach(([x, y]) => { h += K.c(X(x), Y(y), 4, n === 2 && x === 9 && y === 5 ? 'fF' : 'fa'); });
    if (n === 1) h += K.l(X(0.5), Y(my + m * (0.5 - mx)), X(10.5), Y(my + m * (10.5 - mx)), 'lo d gr');
    if (n === 2) h += K.c(X(9), Y(5), 9, 'fn') + K.t(X(9), Y(5) - 14, 'excepción', 's tf');
    return h;
  };
  const familias = K => {
    const X = c => 70 + c * 70, Y = g => 150 - g * 12;
    let h = K.l(40, 150, 318, 150, 'lm gr') + K.l(40, 160, 40, 26, 'lm') + K.t(318, 184, 'carros por familia', 's tm', 'end') + K.t(46, 22, 'gasto en comida', 's tm', 'start');
    for (let c = 0; c <= 3; c++) h += K.l(X(c), 147, X(c), 153, 'lm') + K.t(X(c), 166, c, 's tm');
    FAMILIAS.forEach(([c, g], i) => { h += K.c(X(c) + ((i >> 2) % 7 - 3) * 4.5, Y(g), 3.5, 'fa'); });
    return h + K.t(318, 20, 'r = 0.6', 'b ta', 'end');
  };
  xpCambia('icf-ma-dispersion-3', {
    'donde hay más bibliotecas hay menos delitos': conFig({ alto: 176, alt: 'Nube de 30 ciudades: a más bibliotecas, menos delitos, con r = −0.7.', dib: ciudades }, [0, 0, 1, 2, 1]),
    'las que tienen más carros gastan más': conFig({ alto: 190, alt: 'Nube de 50 familias: carros por familia y gasto en comida, con r = 0.6.', dib: familias }),
  });
}
