// Generado por tools/empaquetar.js: no editar a mano.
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
;
//#archivo js/explora-ari-operar.js
// Explicaciones del mundo ari-operar «Operaciones con Naturales» (spec 2026-12-01-aritmetica-mundos): desde cero, con bloques de
// diez, rectas, rectángulos y repartos. Los ejemplos son distintos de los ejercicios y del gimnasio.
{
  const R = Math.round;
  const mil = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const barra = (K, x, y, h, cls = 'fa', w = 7) => K.r(x, y, w, h, cls, 1) + Array.from({ length: 9 }, (_, i) => K.l(x, y + (i + 1) * h / 10, x + w, y + (i + 1) * h / 10, 'lm')).join('');
  const placa = (K, x, y, s, cls = 'fg') => K.r(x, y, s, s, cls, 2) + [1, 2, 3].map(j => K.l(x + j * s / 4, y, x + j * s / 4, y + s, 'lm') + K.l(x, y + j * s / 4, x + s, y + j * s / 4, 'lm')).join('');
  const equis = (K, x, y, w, h) => K.l(x, y, x + w, y + h, 'lf gr') + K.l(x + w, y, x, y + h, 'lf gr');
  const arco = (K, a, b, y, alto, cls = 'la') => (Math.abs(b - a) < 1 ? '' : `<path class="xl ${cls}" d="M${K.n(a)} ${y} Q${K.n((a + b) / 2)} ${y - alto} ${K.n(b)} ${y}"/>`);
  // Tres errores: a la izquierda lo que sale mal y a la derecha lo que es.
  const errores = (v, K) => {
    const fila = (y, mal, bien, f) => K.f(f, K.r(12, y - 22, 154, 34, 'ff', 8) + K.t(89, y, mal, '') + K.l(28, y - 5, 150, y - 5, 'lf') + K.r(174, y - 22, 154, 34, 'fo', 8) + K.t(251, y, bien, ''));
    return K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(60, v.m1, v.b1, v.f1) + fila(112, v.m2, v.b2, v.f2) + fila(164, v.m3, v.b3, v.f3);
  };

  // ============================================================================== 1 · el sistema decimal y el redondeo
  const frijoles = (v, K) => {
    const n = R(v.n);
    let h = '';
    for (let j = 0; j < Math.ceil(n / 10); j++) if (v.g > 0.5 && (j + 1) * 10 <= n) h += K.r(58, 18 + j * 26, 226, 22, 'fg', 10);
    for (let i = 0; i < n; i++) h += K.c(72 + (i % 10) * 22, 29 + Math.floor(i / 10) * 26, 7, 'fa');
    return h + K.t(170, 122, v.t, 'b ta') + K.t(170, 152, v.r, 's tm');
  };
  const bloques = (v, K) => {
    const c = R(v.c), d = R(v.d), u = R(v.u);
    let h = '';
    for (let i = 0; i < c; i++) h += placa(K, 10 + (i % 5) * 34, 16 + Math.floor(i / 5) * 34, 30);
    for (let i = 0; i < d; i++) h += barra(K, 190 + i * 9.5, 16, 64, 'fa', 6);
    for (let i = 0; i < u; i++) h += K.r(292 + (i % 3) * 13, 16 + Math.floor(i / 3) * 13, 10, 10, 'ff', 1);
    return h + K.t(90, 104, 'cientos', 's tg') + K.t(232, 104, 'dieces', 's ta') + K.t(310, 104, 'unos', 's tf') + K.t(170, 134, v.t, 'b') + K.t(170, 160, v.r, 's tm');
  };
  const puestos = (v, K) => {
    const hh = R(v.h);
    let h = '';
    ['miles', 'centenas', 'decenas', 'unidades'].forEach((n, i) => {
      const x = 62 + i * 72, on = hh === 4 - i || hh === 5;
      h += K.r(x - 30, 40, 60, 54, on ? 'fg' : 'fc', 8) + K.t(x, 78, 3, 'B') + K.t(x, 26, n, 's tm');
    });
    return h + K.t(170, 128, v.t, 'b ta') + K.t(170, 156, v.r, 's tm');
  };
  const grupos3 = (v, K) => {
    const g = R(v.g), sep = v.sep * 26;
    let h = '';
    ['5', '2', '0', '7', '0'].forEach((d, i) => {
      const x = 88 + i * 36 + (i > 1 ? sep / 2 : -sep / 2), on = (g === 1 && i < 2) || (g === 2 && i > 1);
      h += K.r(x - 16, 30, 32, 44, on ? 'fg' : 'fc', 6) + K.t(x, 60, d, 'b');
    });
    if (v.sep > 0.5) h += K.t(93, 94, 'miles', 's tg') + K.t(235, 94, 'unidades', 's ta');
    return h + K.t(170, 128, v.t, 'ta') + K.t(170, 154, v.r, '');
  };
  const compara = (v, K) => {
    let h = '';
    if (v.m < 0.5) {
      const X = q => 20 + q * 30;
      h += K.l(12, 80, 328, 80, 'lm');
      for (let q = 0; q <= 10; q++) h += K.l(X(q), 74, X(q), 86, 'lm') + K.t(X(q), 106, q, 's tm');
      h += K.c(X(3), 80, 7, 'fa') + K.c(X(8), 80, 7, 'fg') + K.t(X(3), 56, 3, 'b ta') + K.t(X(8), 56, 8, 'b tg');
    } else {
      const col = R(v.col);
      if (col >= 0) h += K.r(51 + col * 22, 24, 22, 84, 'fn', 6);
      [[v.a, 54, 'ta'], [v.b, 98, 'tg']].forEach(([n, y, c]) => String(n).split('').forEach((d, i) => { h += K.t(62 + i * 22, y, d, `B ${c}`); }));
      h += K.t(262, 76, v.s, 'B');
    }
    return h + K.t(170, 140, v.t, '') + K.t(170, 166, v.r, 's tm');
  };
  const cerca = (v, K) => {
    const X = q => 40 + (q - 600) * 2.6, y = 92;
    let h = K.l(24, y, 316, y, 'lm');
    for (let q = 600; q <= 700; q += 10) h += K.l(X(q), y - (q % 100 ? 5 : 10), X(q), y + (q % 100 ? 5 : 10), q % 100 ? 'lm' : 'la gr');
    h += K.t(X(600), y + 32, 600, 'ta') + K.t(X(700), y + 32, 700, 'ta') + K.c(X(663), y, 6, 'fG') + K.t(X(663), 28, 663, 'b tg') + K.l(X(663), 36, X(663), y - 8, 'lg d');
    h += K.f(v.f1, arco(K, X(600), X(663), y - 12, 60, 'lm') + K.t(104, 56, 63, 'tm')) + K.f(v.f2, arco(K, X(663), X(700), y - 12, 40, 'lo gr') + K.t(278, 56, 37, 'to'));
    return h + K.t(170, 154, v.t, 'ta') + K.t(170, 178, v.r, 's tm');
  };
  const recta300 = (v, K) => {
    const X = q => 40 + (q - 300) * 2.6;
    let h = K.l(24, 70, 316, 70, 'lm');
    for (let q = 300; q <= 400; q += 10) h += K.l(X(q), 64, X(q), 76, 'lm');
    return h + K.t(X(300), 100, 300, '') + K.t(X(400), 100, 400, '') + K.t(170, 26, 'Lleva el punto al 360', 'ta');
  };

  xpLec('ari-operar-1', [
    ['Desde cero: contar con paquetes',
      xpMira('dibujo', 'Antes de hacer cuentas: ¿cómo contamos? Con **diez cifras**, del 0 al 9, y con **paquetes de diez**.', { dib: frijoles, v: { n: 1, g: 0, t: '', r: '' }, alto: 170 }, [
        ['Imagina que cuentas fríjoles sobre la mesa, uno por uno.', { n: 7, t: '7', r: 'una sola cifra' }],
        ['Con nueve todavía alcanza una sola cifra: el 9.', { n: 9, t: '9' }],
        ['Al llegar a diez ya no hay otra cifra: los amarramos en un paquete.', { n: 10, g: 1, t: '10', r: 'un paquete y nada suelto' }],
        ['Ese paquete se llama decena: una decena son diez unidades.', { r: '1 decena = 10 unidades' }],
        ['Siguen llegando fríjoles: ahora hay dos paquetes y tres sueltos.', { n: 23, t: '23', r: '2 decenas y 3 unidades' }],
        ['Se escribe 23: el 2 cuenta paquetes y el 3 cuenta sueltos.', { r: 'la cifra dice cuántos hay de cada uno' }],
        ['Con dos cifras alcanza para contar desde cero hasta noventa y nueve cosas.', { r: 'después de 99 viene el 100' }],
      ], 'Diez unidades forman una decena. Un número dice cuántos paquetes hay y cuántos quedan sueltos.'),
      xpHaz('casillas', 'Junta los paquetes de diez y los sueltos de cada cantidad.',
        { filas: [{ tex: '$\\text{4 decenas y 6 sueltos}$', r: '46' }, { tex: '$\\text{7 decenas y 0 sueltos}$', r: '70' }], fichas: ['46', '64', '70', '7', '13'], pista: 'La primera cifra cuenta los paquetes; la segunda, los que quedaron sueltos.' },
        'El 0 dice que no quedó ningún suelto, pero guarda su puesto.')],
    ['Cada puesto vale diez veces más',
      xpMira('dibujo', 'Cada **puesto** de un número vale **diez veces** el de su derecha: unidades, decenas, **centenas** (cientos) y miles.', { dib: bloques, v: { c: 0, d: 0, u: 0, t: '', r: '' }, alto: 172 }, [
        ['Un cuadrito suelto es una unidad, o sea, uno.', { u: 1, t: '1', r: 'una unidad' }],
        ['Diez cuadritos pegados forman una barra: una decena.', { u: 0, d: 1, t: '10', r: 'una decena' }],
        ['Diez barras juntas forman una placa: una centena, que es cien.', { d: 0, c: 1, t: '100', r: 'una centena' }],
        ['Ahora mira esta cantidad: 2 placas, 4 barras y 6 cuadritos.', { c: 2, d: 4, u: 6, t: '246', r: '2 centenas, 4 decenas, 6 unidades' }],
        ['Son 200, 40 y 6. Todo junto: doscientos cuarenta y seis.', { r: '200 + 40 + 6 = 246' }],
        ['Diez placas forman la pieza siguiente: mil. Siempre de diez en diez.', { c: 10, d: 0, u: 0, t: '1 000', r: '10 centenas = 1 000' }],
        ['Un cero en un puesto avisa que allí no quedó ninguna pieza suelta.', { c: 3, d: 0, u: 8, t: '308', r: 'ninguna barra: va un 0' }],
      ], 'Diez piezas de un puesto se cambian por una del puesto siguiente: 10 unidades, 1 decena; 10 decenas, 1 centena.'),
      xpHaz('dibujo', 'Arma el número **135** con las perillas: elige cuántas placas, barras y cuadritos.',
        { dib: (v, K) => { let h = ''; for (let i = 0; i < R(v.c); i++) h += placa(K, 10 + i * 34, 16, 30); for (let i = 0; i < R(v.d); i++) h += barra(K, 190 + i * 9.5, 16, 64, 'fa', 6); for (let i = 0; i < R(v.u); i++) h += K.r(292 + (i % 3) * 13, 16 + Math.floor(i / 3) * 13, 10, 10, 'ff', 1); return h + K.t(90, 104, 'cientos', 's tg') + K.t(232, 104, 'dieces', 's ta') + K.t(310, 104, 'unos', 's tf'); },
          v: { c: 0, d: 0, u: 0 }, alto: 266, manijas: [{ k: 'c', min: 0, max: 5, paso: 1, et: 'placas' }, { k: 'd', min: 0, max: 9, paso: 1, et: 'barras' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'cuadritos' }], metas: { c: 1, d: 3, u: 5 },
          lee: v => `$${v.c * 100 + v.d * 10 + v.u}$`, pista: 'Lee el número cifra por cifra: cientos, dieces y unos.' },
        'Una placa, tres barras y cinco cuadritos: $100 + 30 + 5 = 135$.')],
    ['Cuánto vale cada cifra',
      xpMira('dibujo', 'La misma cifra puede valer mucho o poco. Su **valor** depende del puesto donde esté.', { dib: puestos, v: { h: 0, t: '', r: '' }, alto: 172 }, [
        ['Mira este número: la cifra 3 aparece cuatro veces seguidas.', { t: '3 333', r: 'mismas cifras, distinto valor' }],
        ['El 3 de la derecha está en las unidades: vale 3.', { h: 1, t: '3', r: 'tres unidades' }],
        ['El que sigue hacia la izquierda está en las decenas: vale 30.', { h: 2, t: '30', r: 'tres decenas' }],
        ['El siguiente está en las centenas: vale 300.', { h: 3, t: '300', r: 'tres centenas' }],
        ['El de más a la izquierda está en los miles: vale 3 000.', { h: 4, t: '3 000', r: 'tres miles' }],
        ['Si juntas los cuatro valores, vuelve a salir el número completo.', { h: 5, t: '3 000 + 300 + 30 + 3', r: '= 3 333' }],
        ['Cada paso hacia la izquierda hace que la cifra valga diez veces más.', { r: 'de 3 a 30, de 30 a 300' }],
      ], 'Los puestos se cuentan desde la derecha: unidades, decenas, centenas y miles.'),
      xpHaz('casillas', '¿Cuánto **vale** la cifra que se nombra? Cuenta su puesto desde la derecha.',
        { filas: [{ tex: '$\\text{el 8 en 5 819}$', r: '800' }, { tex: '$\\text{el 7 en 2 471}$', r: '70' }], fichas: ['800', '8', '70', '7', '8 000'], pista: 'Cuenta desde la derecha: primero unidades, después decenas, después centenas.' },
        'El 8 está en las centenas y el 7 en las decenas.')],
    ['Leer y escribir números',
      xpMira('dibujo', 'Los números largos se leen en **grupos de tres** cifras, contados desde la derecha.', { dib: grupos3, v: { sep: 0, g: 0, t: '', r: '' }, alto: 172 }, [
        ['Este número tiene cinco cifras. Así, pegado, cuesta leerlo.', { t: '52070' }],
        ['Cuenta tres cifras desde la derecha y deja un espacio.', { sep: 1, t: '52 070' }],
        ['El grupo de la izquierda se lee y se le agrega la palabra «mil».', { g: 1, r: 'cincuenta y dos mil' }],
        ['El grupo de la derecha se lee tal cual: setenta.', { g: 2, r: 'cincuenta y dos mil setenta' }],
        ['El cero guarda un puesto vacío: sin él, las cifras cambiarían de lugar.', { r: '52 070 no es 5 270' }],
        ['Mil veces mil es un millón: se escribe con dos grupos de ceros.', { g: 0, t: '1 000 000', r: 'un millón' }],
        ['Para escribir lo que oyes, llena primero los miles y completa tres cifras más.', { t: '12 005', r: 'doce mil cinco' }],
      ], 'Separa de tres en tres desde la derecha. Donde la frase no nombra un puesto, se escribe 0.'),
      xpHaz('casillas', 'Escribe con cifras cada número. No dejes puestos vacíos.',
        { filas: [{ tex: '$\\text{seis mil doce}$', r: '6 012' }, { tex: '$\\text{treinta mil cien}$', r: '30 100' }], fichas: ['6 012', '612', '30 100', '3 100', '6 120'], pista: 'Antes de la palabra «mil» va un grupo; después van siempre tres cifras.' },
        'Después de los miles siempre quedan tres puestos, aunque haya ceros.')],
    ['¿Cuál es mayor?',
      xpMira('dibujo', '**Ordenar** es decidir cuál número es mayor y cuál menor. Los signos **<** y **>** lo dicen en corto.', { dib: compara, v: { m: 0, a: '', b: '', s: '', col: -1, t: '', r: '' }, alto: 180 }, [
        ['En la recta, el número que queda más a la derecha es el mayor.', { t: '8 es mayor que 3' }],
        ['Con números grandes, primero cuenta cuántas cifras tiene cada uno.', { m: 1, a: '985', b: '1020', t: '985 tiene 3 cifras; 1 020 tiene 4' }],
        ['Más cifras significa un número más grande. Se escribe con el signo «menor que».', { s: '<', t: '985 < 1 020', r: '< se lee «menor que»' }],
        ['Si tienen las mismas cifras, compara de izquierda a derecha.', { a: '4725', b: '4685', s: '', col: 0, t: 'empatan en los miles', r: '' }],
        ['En las centenas, 7 es más que 6: ahí se decide todo.', { col: 1, s: '>', t: '4 725 > 4 685', r: '> se lee «mayor que»' }],
        ['La parte abierta del signo siempre mira al número más grande.', { r: 'abierto al mayor, punta al menor' }],
      ], 'Más cifras, mayor. Con las mismas cifras manda la primera, desde la izquierda, que sea distinta.'),
      xpHaz('casillas', 'Escoge el número que se pide en cada pareja.',
        { filas: [{ tex: '$\\text{mayor: 7 020 o 7 200}$', r: '7 200' }, { tex: '$\\text{menor: 1 000 o 999}$', r: '999' }], fichas: ['7 200', '7 020', '999', '1 000'], pista: 'Cuenta primero las cifras; si empatan, ve comparando desde la izquierda.' },
        '7 200 gana en las centenas y 999 tiene menos cifras que 1 000.'),
      xpHaz('dibujo', 'Entre 300 y 400 cada marca vale **10**. Pon el punto donde va el 360.',
        { dib: recta300, v: { x: 300 }, alto: 130, manijas: [{ k: 'x', min: 300, max: 400, paso: 10, en: v => [40 + (v.x - 300) * 2.6, 70], de: x => 300 + (x - 40) / 2.6 }], metas: { x: 360 }, pista: 'Cuenta las marcas desde 300, de diez en diez.' },
        'Desde 300, seis marcas de a diez llegan al 360.')],
    ['Redondear: la marca más cercana',
      xpMira('dibujo', '**Redondear** es cambiar un número por una marca fácil que esté **cerca**. Sirve para hacerse una idea rápida.', { dib: cerca, v: { f1: 0, f2: 0, t: '', r: '' }, alto: 188 }, [
        ['Vamos a redondear 663 a la centena: mira entre qué centenas cae.', { t: 'está entre 600 y 700' }],
        ['Desde 600 hasta 663 hay 63 pasos.', { f1: 1, t: 'se aleja 63 del 600' }],
        ['Desde 663 hasta 700 faltan solo 37 pasos.', { f2: 1, t: 'le faltan 37 para 700' }],
        ['Gana la marca más cercana: 663 se redondea a 700.', { t: '663 ≈ 700', r: '≈ se lee «aproximadamente»' }],
        ['Atajo: mira la cifra que sigue, aquí las decenas. Es 6.', { r: 'de 5 a 9 sube; de 0 a 4 se queda' }],
        ['Si cae justo en la mitad, como 650, por acuerdo se sube.', { t: '650 ≈ 700' }],
        ['Para la decena o los miles se hace igual, mirando la cifra que sigue.', { t: '663 ≈ 660', r: 'a la decena: el 3 no sube' }],
      ], 'Redondear: busca las dos marcas vecinas y quédate con la más cercana. La mitad exacta sube.'),
      xpHaz('casillas', 'Redondea cada número como se pide.',
        { filas: [{ tex: '$\\text{843 a la decena}$', r: '840' }, { tex: '$\\text{1 760 a la centena}$', r: '1 800' }, { tex: '$\\text{2 399 a los miles}$', r: '2 000' }], fichas: ['840', '850', '1 800', '1 700', '2 000', '3 000'], pista: 'Mira solo la cifra que está justo a la derecha del puesto al que redondeas.' },
        'Un 3 se queda abajo, un 6 sube y 399 no llega a la mitad de mil.')],
    ['Errores comunes',
      xpMira('dibujo', 'Estos son los **tres tropiezos** más comunes con los números. Míralos para no caer.', { dib: errores, v: { m1: 'quince mil: 1 500', b1: 'es 15 000', f1: 0, m2: '1 000 < 998', b2: '1 000 > 998', f2: 0, m3: '449 ≈ 500', b3: '449 ≈ 400', f3: 0 }, alto: 190 }, [
        ['Primer error: olvidar que después de «mil» van tres cifras.', { f1: 1 }],
        ['Quince mil lleva el 15 y después tres ceros.', {}],
        ['Segundo error: comparar la primera cifra sin contar cuántas hay.', { f2: 1 }],
        ['Mil tiene cuatro cifras: es mayor que 998, que tiene tres.', {}],
        ['Tercer error: redondear paso a paso, primero a 450 y luego a 500.', { f3: 1 }],
        ['Se mira una sola vez: las decenas son 4, así que 449 baja.', {}],
      ], 'Cuenta los puestos, cuenta las cifras antes de comparar y redondea de un solo golpe.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$\\text{dos mil nueve}$', r: '2 009' }, { tex: '$\\text{551 a la centena}$', r: '600' }, { tex: '$\\text{mayor: 809 o 98}$', r: '809' }], fichas: ['2 009', '209', '600', '500', '809', '98'], pista: 'Cuenta los puestos que hay después de la palabra mil y las cifras de cada número.' },
        'Los miles piden tres puestos más, 51 pasa de la mitad y 809 tiene más cifras.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'A un concierto entraron **2 748** personas por la puerta norte y **3 190** por la sur. Completa el informe.',
        { filas: [{ tex: '$\\text{más gente}$', r: '3 190' }, { tex: '$\\text{norte, centenas}$', r: '2 700' }, { tex: '$\\text{sur, miles}$', r: '3 000' }], fichas: ['3 190', '2 748', '2 700', '2 800', '3 000', '4 000'], pista: 'Compara desde los miles y, para redondear, mira la cifra que sigue.' },
        '3 190 gana en los miles; 2 748 está más cerca de 2 700; 3 190 está más cerca de 3 000.')],
  ], 'Puestos de diez en diez, valor de cada cifra, orden y redondeo: con eso ya manejas cualquier número natural.');
  EXPLORA['ari-operar-1'].practica = {
    'Cada puesto vale diez veces más': ['op-bloques-arma'], 'Cuánto vale cada cifra': ['op-toca-valor'], 'Leer y escribir números': ['op-escribe-numero'],
    '¿Cuál es mayor?': ['op-signo-orden', 'op-ubica-numero'], 'Redondear: la marca más cercana': ['op-redondea-marca', 'op-se-redondea'], 'Ahora sí, un problema': ['op-lanza-redondeo'],
  };

  // ============================================================================== 2 · sumar y restar
  const montones = (v, K) => {
    const a = R(v.a), b = R(v.b), q = R(v.q);
    let h = '';
    for (let i = 0; i < a - q; i++) h += K.c(40 + (i % 6) * 22, 36 + Math.floor(i / 6) * 24, 8, 'fa');
    for (let i = 0; i < b; i++) h += K.c(200 + (i % 6) * 22, 36 + Math.floor(i / 6) * 24, 8, 'fg');
    for (let i = 0; i < q; i++) { const j = a - q + i; h += K.f(0.35, K.c(40 + (j % 6) * 22, 36 + Math.floor(j / 6) * 24, 8, 'ff')) + equis(K, 34 + (j % 6) * 22, 30 + Math.floor(j / 6) * 24, 12, 12); }
    return h + K.t(170, 122, v.t, 'b ta') + K.t(170, 152, v.r, 's tm');
  };
  const piezas = (v, K) => {
    const d = R(v.d), u = R(v.u), q = R(v.q), s = R(v.s);
    let h = '';
    for (let i = 0; i < d; i++) { h += barra(K, 20 + i * 13, 18, 54, i === d - 1 && v.nueva > 0.5 ? 'fg' : 'fa', 9); if (i >= d - s) h += equis(K, 20 + i * 13, 32, 9, 26); }
    for (let i = 0; i < u; i++) { const x = 156 + (i % 10) * 17, y = 22 + Math.floor(i / 10) * 24; h += K.r(x, y, 13, 13, 'ff', 2); if (i >= u - q) h += equis(K, x, y, 13, 13); }
    return h + K.t(70, 94, 'barras de diez', 's tm') + K.t(240, 94, 'sueltos', 's tm') + K.t(170, 126, v.t, 'b ta') + K.t(170, 156, v.r, 's tm');
  };
  const todo = (v, K) => {
    let h = K.t(170, 22, 'todo: 44', 'b') + K.r(40, 34, 260, 28, 'fc', 6) + K.f(v.f1, K.r(40, 76, 154, 32, 'fa', 6) + K.t(117, 98, 26, 'b ta')) + K.f(v.f2, K.r(194, 76, 106, 32, 'fg', 6) + K.t(247, 98, 18, 'b tg'));
    return h + K.t(170, 136, v.t, 'b ta') + K.t(170, 164, v.r, 's tm');
  };
  const salto = (v, K) => {
    const A = 40, B = 250, C = 238;
    let h = K.l(20, 98, 320, 98, 'lm') + K.c(A, 98, 5, 'fA') + K.t(A, 122, 235, 's');
    h += K.f(v.f1, arco(K, A, B, 92, 110, 'la') + K.t(140, 30, '+ 100', 'ta') + K.t(B + 8, 122, 335, 's tg'));
    h += K.f(v.f2, arco(K, B, C, 92, 40, 'lf gr') + K.t(268, 60, '− 1', 'tf') + K.t(C - 14, 122, 334, 's to'));
    return h + K.t(170, 152, v.t, 'b ta') + K.t(170, 178, v.r, 's tm');
  };
  const completa = (v, K) => {
    const X = [30, 78, 170, 306], et = [268, 270, 300, 500], cuanto = ['+ 2', '+ 30', '+ 200'], n = R(v.n);
    let h = K.l(16, 92, 324, 92, 'lm') + X.map((x, i) => K.c(x, 92, 5, i === 0 ? 'fA' : i === 3 ? 'fG' : 'fM') + K.t(x, 118, et[i], 's')).join('');
    for (let i = 0; i < n; i++) h += arco(K, X[i], X[i + 1], 86, 60, 'la') + K.t((X[i] + X[i + 1]) / 2, 40, cuanto[i], 'ta');
    return h + K.t(170, 150, v.t, 'b ta') + K.t(170, 176, v.r, 's tm');
  };

  const columnas = (v, K) => {
    const n = R(v.n);
    let h = K.t(78, 30, 'llevo', 's tm');
    ['4', '7', '9'].forEach((d, i) => { h += K.t(140 + i * 46, 60, d, 'B') + K.t(140 + i * 46, 102, ['3', '5', '6'][i], 'B') + (n >= 3 - i ? K.t(140 + i * 46, 146, ['8', '3', '5'][i], 'B ta') : ''); });
    if (n >= 1) h += K.c(186, 25, 12, 'fg') + K.t(186, 30, 1, '');
    if (n >= 2) h += K.c(140, 25, 12, 'fg') + K.t(140, 30, 1, '');
    return h + K.t(96, 102, '+', 'B') + K.l(86, 114, 254, 114) + K.t(170, 172, v.t, 'b ta') + K.t(170, 194, v.r, 's tm');
  };

  xpLec('ari-operar-2', [
    ['Desde cero: juntar y quitar',
      xpMira('dibujo', '**Sumar** es juntar y **restar** es quitar. Todo empieza con montones de cosas, como estas fichas.', { dib: montones, v: { a: 7, b: 0, q: 0, t: '', r: '' }, alto: 170 }, [
        ['Tienes 7 fichas sobre la mesa.', { t: '7' }],
        ['Un amigo te regala 5 más. Júntalas con las tuyas.', { b: 5, t: '7 + 5' }],
        ['Al contar todas salen 12. El signo + se lee «más».', { t: '7 + 5 = 12', r: 'el resultado se llama suma o total' }],
        ['Ahora otra historia: tienes 11 fichas y no hay regalo.', { a: 11, b: 0, t: '11', r: '' }],
        ['Gastas 4: se tachan. El signo − se lee «menos».', { q: 4, t: '11 − 4' }],
        ['Quedan 7. El resultado de una resta se llama diferencia.', { t: '11 − 4 = 7', r: 'diferencia: lo que queda o lo que falta' }],
      ], 'Sumar junta cantidades; restar quita una cantidad de otra o mide cuánto falta.'),
      xpHaz('casillas', 'Junta o quita según el signo.',
        { filas: [{ tex: '$6 + 9$', r: '15' }, { tex: '$14 - 6$', r: '8' }], fichas: ['15', '8', '3', '20', '54'], pista: 'El signo + manda juntar las dos cantidades; el signo − manda quitar la segunda.' },
        'Seis y nueve juntos son quince; a catorce se le quitan seis y quedan ocho.')],
    ['Sumar llevando',
      xpMira('dibujo', 'Para sumar números grandes se juntan **barras con barras** y **sueltos con sueltos**. Vamos con 26 + 18.', { dib: piezas, v: { d: 2, u: 6, q: 0, s: 0, nueva: 0, t: '26', r: '' }, alto: 172 }, [
        ['El 26 son 2 barras de diez y 6 cuadritos sueltos.', {}],
        ['Llega el 18: 1 barra y 8 sueltos. Quedan 3 barras y 14 sueltos.', { d: 3, u: 14, t: '26 + 18', r: '6 + 8 = 14 sueltos' }],
        ['Con 14 sueltos hay de sobra para armar otra barra: diez se pegan.', { d: 4, u: 4, nueva: 1, r: 'diez sueltos = 1 barra' }],
        ['Esa barra nueva se «lleva» a la columna de las decenas.', { r: 'decenas: 2 + 1 + 1 que se llevó' }],
        ['Quedan 4 barras y 4 sueltos: 26 + 18 = 44.', { t: '26 + 18 = 44' }],
        ['En columnas es igual: se empieza por la derecha y se lleva a la izquierda.', { r: 'con cientos pasa lo mismo: 257 + 186' }],
      ], 'Se suma de derecha a izquierda; cada grupo de diez pasa como 1 al puesto de la izquierda.'),
      xpHaz('casillas', 'Suma **257 + 186** puesto por puesto, empezando por las unidades.',
        { filas: [{ tex: '$\\text{unidades: se escribe}$', r: '3' }, { tex: '$\\text{decenas: se escribe}$', r: '4' }, { tex: '$\\text{total}$', r: '443' }], fichas: ['3', '4', '443', '13', '14', '333'], pista: 'En cada puesto escribe solo la última cifra y lleva la otra al puesto siguiente.' },
        '$7 + 6 = 13$, $5 + 8 + 1 = 14$ y $2 + 1 + 1 = 4$: da 443.')],
    ['Paso a paso: sumar en columnas',
      xpMira('dibujo', 'Los bloques se escriben en **columnas**: unidades bajo unidades y decenas bajo decenas. Sumemos 479 + 356.', { dib: columnas, v: { n: 0, t: '', r: '' }, alto: 200 }, [
        ['Pon un número debajo del otro, bien alineados por la derecha.', { t: '479 + 356' }],
        ['Unidades: 9 más 6 son 15. Escribe el 5 y lleva 1 a las decenas.', { n: 1, r: '9 + 6 = 15' }],
        ['Decenas: 7 más 5, más el 1 que venía, son 13. Escribe 3 y lleva 1.', { n: 2, r: '7 + 5 + 1 = 13' }],
        ['Centenas: 4 más 3, más el 1 que llegó, son 8.', { n: 3, r: '4 + 3 + 1 = 8' }],
        ['El resultado es 835. Está cerca de 480 más 360, así que suena bien.', { t: '479 + 356 = 835', r: 'estimar ayuda a revisar' }],
      ], 'De derecha a izquierda: una cifra por puesto, y cada paquete de diez pasa al puesto de la izquierda.'),
      xpHaz('casillas', 'Suma **568 + 247** en columnas.',
        { filas: [{ tex: '$\\text{unidades: se escribe}$', r: '5' }, { tex: '$\\text{decenas: se escribe}$', r: '1' }, { tex: '$\\text{total}$', r: '815' }], fichas: ['5', '1', '815', '15', '11', '705'], pista: 'Empieza por la derecha y no olvides sumar lo que llevas.' },
        '$8 + 7 = 15$, $6 + 4 + 1 = 11$ y $5 + 2 + 1 = 8$.')],
    ['Restar prestando',
      xpMira('dibujo', '¿Y si no alcanza para quitar? Se **rompe una barra** en diez sueltos. Vamos con 42 − 17.', { dib: piezas, v: { d: 4, u: 2, q: 0, s: 0, nueva: 0, t: '42 − 17', r: '' }, alto: 172 }, [
        ['Hay 4 barras y 2 sueltos. Hay que quitar 1 barra y 7 sueltos.', {}],
        ['De 2 sueltos no se pueden quitar 7. Hay que conseguir más.', { r: '2 − 7 no alcanza' }],
        ['Rompemos una barra: quedan 3 barras y 12 sueltos. Es lo mismo.', { d: 3, u: 12, t: '42 = 30 + 12' }],
        ['Ahora sí: quitamos 7 sueltos y quedan 5.', { q: 7, r: '12 − 7 = 5' }],
        ['Quitamos 1 barra y quedan 2. Resultado: 25.', { s: 1, t: '42 − 17 = 25', r: '3 barras − 1 barra = 2' }],
        ['Eso es «prestar»: una pieza grande se cambia por diez pequeñas.', { r: 'la cantidad no cambia al romper' }],
      ], 'Si en un puesto no alcanza, pide una pieza al de la izquierda: vale diez en el puesto donde estás.'),
      xpHaz('casillas', 'Resta **431 − 158**. Primero fíjate cuánto queda arriba después de prestar.',
        { filas: [{ tex: '$\\text{unidades de arriba}$', r: '11' }, { tex: '$\\text{decenas de arriba}$', r: '12' }, { tex: '$\\text{resultado}$', r: '273' }], fichas: ['11', '12', '273', '1', '3', '327'], pista: 'Las unidades piden una decena; después las decenas piden una centena.' },
        '431 se arma como 3 centenas, 12 decenas y 11 unidades: la resta da 273.')],
    ['Una deshace la otra',
      xpMira('dibujo', 'Suma y resta son **la misma historia** vista al revés: un **todo** partido en dos **partes**.', { dib: todo, v: { f1: 0, f2: 0, t: '', r: '' }, alto: 176 }, [
        ['Mira una barra completa: vale 44.', { t: '44' }],
        ['Se parte en dos pedazos: uno de 26 y otro de 18.', { f1: 1, f2: 1, r: 'dos partes forman el todo' }],
        ['Si juntas las partes, sale el todo.', { t: '26 + 18 = 44' }],
        ['También sirve al revés de orden: juntar no depende de cuál va primero.', { t: '18 + 26 = 44' }],
        ['Si al todo le quitas una parte, queda la otra.', { f1: 0.2, t: '44 − 26 = 18' }],
        ['Así se comprueba una resta: sumando lo que quedó con lo que quitaste.', { f1: 1, f2: 0.2, t: '44 − 18 = 26', r: 'comprobar: 26 + 18 = 44' }],
      ], 'Todo = parte + parte. Restar una parte del todo deja la otra: la resta se comprueba sumando.'),
      xpHaz('casillas', 'Sabemos que $75 - 19 = 56$. Completa sin volver a hacer la resta.',
        { filas: [{ tex: '$56 + 19$', r: '75' }, { tex: '$75 - 56$', r: '19' }], fichas: ['75', '19', '56', '94', '37'], pista: 'Busca cuál es el todo y cuáles las dos partes.' },
        '75 es el todo; 56 y 19 son las partes.')],
    ['Atajo: redondear y corregir',
      xpMira('dibujo', 'Un truco para sumar **de cabeza**: salta un número redondo y después **corrige**. Vamos con 235 + 99.', { dib: salto, v: { f1: 0, f2: 0, t: '235 + 99', r: '' }, alto: 188 }, [
        ['Sumar 99 es incómodo, pero 99 está pegado a 100.', { r: '99 es 1 menos que 100' }],
        ['Primero saltamos 100: desde 235 llegamos a 335.', { f1: 1, t: '235 + 100 = 335' }],
        ['Pero sumamos 1 de más. Hay que devolverse un paso.', { f2: 1, r: 'sobró 1' }],
        ['Llegamos a 334. Esa es la suma.', { t: '235 + 99 = 334' }],
        ['Si el número es un poco mayor que el redondo, se avanza más.', { r: '+ 102 es + 100 y luego + 2' }],
      ], 'Salta el número redondo y corrige: si sumaste de más, devuélvete; si sumaste de menos, avanza.'),
      xpHaz('casillas', 'Haz cada suma con el atajo del número redondo.',
        { filas: [{ tex: '$146 + 98$', r: '244' }, { tex: '$420 + 203$', r: '623' }], fichas: ['244', '248', '623', '617', '246'], pista: 'En una sumaste de más al redondear y en la otra de menos.' },
        '$146 + 100 - 2 = 244$ y $420 + 200 + 3 = 623$.')],
    ['Atajo: contar lo que falta',
      xpMira('dibujo', 'Restar también es preguntar **cuánto falta**. Para 500 − 268, subimos desde 268 hasta 500.', { dib: completa, v: { n: 0, t: '500 − 268', r: '' }, alto: 188 }, [
        ['Empezamos en 268 y queremos llegar a 500.', { r: '¿cuánto hay que sumar?' }],
        ['Primer salto: 2 pasos hasta la decena redonda, 270.', { n: 1, t: '+ 2' }],
        ['Segundo salto: 30 pasos hasta la centena, 300.', { n: 2, t: '+ 2 + 30' }],
        ['Último salto: 200 pasos hasta 500.', { n: 3, t: '+ 2 + 30 + 200' }],
        ['Juntando los saltos faltaban 232. Eso es la resta.', { t: '500 − 268 = 232', r: 'comprobar: 268 + 232 = 500' }],
      ], 'Para restar de cabeza, sube desde el número pequeño hasta el grande por marcas redondas y junta los saltos.'),
      xpHaz('casillas', 'Cuenta hacia arriba: ¿cuánto hay de **187** a **250**?',
        { filas: [{ tex: '$\\text{de 187 a 190}$', r: '3' }, { tex: '$\\text{de 190 a 250}$', r: '60' }, { tex: '$250 - 187$', r: '63' }], fichas: ['3', '60', '63', '7', '70', '137'], pista: 'Primero llega a la decena redonda y desde ahí salta hasta la meta.' },
        'Los dos saltos juntos son la diferencia: $3 + 60 = 63$.')],
    ['Errores comunes',
      xpMira('dibujo', 'Mira los **tres errores** que más se repiten al sumar y restar.', { dib: errores, v: { m1: '28 + 35 = 53', b1: '28 + 35 = 63', f1: 0, m2: '52 − 38 = 26', b2: '52 − 38 = 14', f2: 0, m3: '70 − 6 = 10', b3: '70 − 6 = 64', f3: 0 }, alto: 190 }, [
        ['Error 1: olvidar la decena que se llevaba.', { f1: 1 }],
        ['De 8 más 5 sale 13: ese diez hay que sumarlo.', {}],
        ['Error 2: restar la cifra pequeña de la grande porque «sí alcanza».', { f2: 1 }],
        ['Las unidades son 2 menos 8: se pide prestado, no se voltea.', {}],
        ['Error 3: poner el 6 debajo de las decenas.', { f3: 1 }],
        ['Cada cifra va en su puesto: unidades debajo de unidades.', {}],
      ], 'No olvides lo que llevas, nunca voltees la resta y alinea los números por la derecha.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$49 + 24$', r: '73' }, { tex: '$61 - 25$', r: '36' }, { tex: '$90 - 7$', r: '83' }], fichas: ['73', '63', '36', '44', '83', '20'], pista: 'Revisa lo que se lleva, pide prestado cuando no alcance y alinea por la derecha.' },
        'Llevando, prestando y alineando salen 73, 36 y 83.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En un cine había **215** personas. Salieron **78** y después entraron **96**. Lleva la cuenta.',
        { filas: [{ tex: '$\\text{tras salir}$', r: '137' }, { tex: '$\\text{tras entrar}$', r: '233' }, { tex: '$\\text{cambio total}$', r: '18' }], fichas: ['137', '233', '18', '163', '293', '174'], pista: 'Primero quita los que salieron y a ese resultado súmale los que entraron.' },
        '$215 - 78 = 137$, $137 + 96 = 233$: terminan 18 personas más que al comienzo.')],
  ], 'Llevar, prestar y los atajos son la misma idea: cambiar diez piezas de un puesto por una del otro.');
  EXPLORA['ari-operar-2'].practica = {
    'Sumar llevando': ['op-junta-bloques'], 'Paso a paso: sumar en columnas': ['op-columna-suma'], 'Restar prestando': ['op-quita-bloques', 'op-columna-resta'], 'Una deshace la otra': ['op-familia-cuentas'],
    'Atajo: redondear y corregir': ['op-ajusta-salto'], 'Atajo: contar lo que falta': ['op-saltos-completar'], 'Ahora sí, un problema': ['op-cuanto-falta'],
  };

  // ============================================================================== 3 · multiplicar
  const bolsas = (v, K) => {
    const g = R(v.g), n = R(v.n);
    let h = '';
    for (let i = 0; i < g; i++) { const x = 20 + i * 62; h += K.r(x, 18, 56, 76, 'fc', 12); for (let j = 0; j < n; j++) h += K.c(x + 16 + (j % 2) * 24, 34 + Math.floor(j / 2) * 22, 8, 'fa'); }
    return h + K.t(170, 128, v.t, 'b ta') + K.t(170, 156, v.r, 's tm');
  };
  const cuadros = (v, K) => {
    const f = R(v.f), c = R(v.c), k = R(v.k), u = 19, x0 = 170 - c * u / 2;
    let h = '';
    for (let j = 0; j < f; j++) for (let i = 0; i < c; i++) h += K.r(x0 + i * u + 1.5, 14 + j * u + 1.5, u - 3, u - 3, k && i >= k ? 'fg' : 'fa', 3);
    if (k && k < c) h += K.l(x0 + k * u, 8, x0 + k * u, 20 + f * u, 'lf gr');
    return h + K.t(170, 146, v.t, 'b ta') + K.t(170, 172, v.r, 's tm');
  };
  const lugares = (v, K) => {
    const k = R(v.k);
    let h = '';
    ['miles', 'cent.', 'dec.', 'unid.'].forEach((n, i) => { h += K.r(48 + i * 64, 36, 52, 46, 'fc', 8) + K.t(74 + i * 64, 24, n, 's tm'); });
    ['3', '6'].forEach((d, j) => { h += K.t(74 + (2 + j) * 64 - v.k * 64, 68, d, 'B ta'); });
    for (let j = 0; j < k; j++) h += K.t(74 + (3 - j) * 64, 68, '0', 'B tg');
    return h + K.t(170, 122, v.t, 'b ta') + K.t(170, 150, v.r, 's tm');
  };
  const cuatro = (v, K) => {
    const caja = (x, y, w, hh, cls, t, f) => K.r(x, y, w, hh, cls, 4) + K.f(f, K.t(x + w / 2, y + hh / 2 + 5, t, ''));
    return K.t(150, 22, 20, 'ta') + K.t(284, 22, 1, 'tg') + K.t(32, 60, 10, 'ta') + K.t(32, 110, 3, 'tg')
      + caja(56, 32, 190, 48, 'fa', '20 × 10 = 200', v.a) + caja(252, 32, 66, 48, 'fg', '10', v.b) + caja(56, 86, 190, 40, 'fg', '20 × 3 = 60', v.c) + caja(252, 86, 66, 40, 'ff', '3', v.d)
      + K.t(170, 156, v.t, 'b ta') + K.t(170, 180, v.r, 's tm');
  };
  const orden = (v, K) => {
    const dentro = R(v.p);
    let h = '';
    [5, 18, 2].forEach((n, i) => { h += K.r(64 + i * 78, 34, 56, 46, (dentro === 1 && i < 2) || (dentro === 2 && i !== 1) ? 'fg' : 'fc', 10) + K.t(92 + i * 78, 63, n, 'B') + (i ? K.t(53 + i * 78, 63, '×', 'b') : ''); });
    return h + K.t(170, 118, v.t, 'b ta') + K.t(170, 148, v.r, 's tm');
  };

  const renglonesProd = (v, K) => {
    const n = R(v.n);
    let h = K.t(180, 26, '43', 'B', 'end') + K.t(180, 64, '× 25', 'B', 'end') + K.l(90, 75, 192, 75);
    if (n >= 1) h += K.t(180, 100, '215', 'b ta', 'end') + K.t(210, 100, '43 × 5', 's tm', 'start');
    if (n >= 2) h += K.t(180, 126, '860', 'b tg', 'end') + K.t(210, 126, '43 × 20', 's tm', 'start');
    if (n >= 3) h += K.l(90, 136, 192, 136) + K.t(180, 160, '1 075', 'b to', 'end');
    return h + K.t(170, 188, v.t, 'ta') + K.t(170, 210, v.r, 's tm');
  };

  xpLec('ari-operar-3', [
    ['Desde cero: grupos iguales',
      xpMira('dibujo', '**Multiplicar** es contar **grupos iguales** sin contar de uno en uno. Empecemos con bolsas de naranjas.', { dib: bolsas, v: { g: 1, n: 5, t: '', r: '' }, alto: 172 }, [
        ['Una bolsa trae 5 naranjas.', { t: '5', r: '1 grupo de 5' }],
        ['Dos bolsas iguales: 5 y otras 5, son 10.', { g: 2, t: '5 + 5 = 10', r: '2 grupos de 5' }],
        ['Tres bolsas: sumamos el 5 tres veces y da 15.', { g: 3, t: '5 + 5 + 5 = 15', r: '3 grupos de 5' }],
        ['En corto se escribe 3 × 5. El signo × se lee «por».', { t: '3 × 5 = 15', r: 'cuántos grupos × cuánto trae cada uno' }],
        ['Cinco bolsas son 5 × 5, que es 25.', { g: 5, t: '5 × 5 = 25', r: '5 grupos de 5' }],
        ['Los números que se multiplican se llaman factores; el resultado, producto.', { r: 'factor × factor = producto' }],
        ['Cuando una historia diga «cinco grupos de seis», piensa en 5 × 6.', { g: 5, n: 6, t: '5 × 6 = 30', r: '5 grupos de 6' }],
      ], 'Multiplicar es sumar el mismo número varias veces: $3 \\times 5 = 5 + 5 + 5 = 15$.'),
      xpHaz('casillas', 'Cada multiplicación cuenta grupos iguales.',
        { filas: [{ tex: '$4 \\times 3$', r: '12' }, { tex: '$2 \\times 9$', r: '18' }], fichas: ['12', '7', '18', '11', '43'], pista: 'El primer número dice cuántos grupos hay y el segundo cuánto trae cada grupo.' },
        'Cuatro grupos de 3 son 12 y dos grupos de 9 son 18.')],
    ['El rectángulo y el giro',
      xpMira('dibujo', 'Si ordenas los grupos en **filas** (acostadas), queda un **rectángulo**. Las **columnas** son las de pie.', { dib: cuadros, v: { f: 1, c: 8, k: 0, t: '', r: '' }, alto: 180 }, [
        ['Esta es una fila de 8 baldosas.', { t: '1 × 8 = 8' }],
        ['Con 5 filas iguales tenemos un rectángulo.', { f: 5, t: '5 × 8', r: '5 filas, 8 en cada una' }],
        ['Se cuentan filas por columnas: son 40 baldosas.', { t: '5 × 8 = 40' }],
        ['Ahora gíralo: quedan 8 filas de 5 baldosas.', { f: 6, c: 5, t: 'al girar cambian filas y columnas', r: '' }],
        ['No entró ni salió ninguna: 8 × 5 también es 40.', { t: '8 × 5 = 5 × 8 = 40', r: 'el orden de los factores no importa' }],
        ['Las tablas de multiplicar son rectángulos: saber una te regala la otra.', { r: 'si sabes 8 × 9, ya sabes 9 × 8' }],
      ], 'Filas × columnas cuenta un rectángulo, y girarlo no cambia la cantidad.'),
      xpHaz('casillas', 'Usa el giro del rectángulo para completar.',
        { filas: [{ tex: '$9 \\times 4$', r: '36' }, { tex: '$\\text{4 filas de 9}$', r: '9 + 9 + 9 + 9' }], fichas: ['36', '13', '9 + 9 + 9 + 9', '9 + 4', '32'], pista: 'El mismo rectángulo se cuenta por filas o por columnas: mira cuántas filas hay y cuánto trae cada una.' },
        'Los dos factores se pueden cambiar de puesto.')],
    ['Partir el rectángulo',
      xpMira('dibujo', 'Una cuenta grande se **parte en dos fáciles**. Mira 6 × 14 cortando la columna 10.', { dib: cuadros, v: { f: 6, c: 14, k: 0, t: '6 × 14', r: '' }, alto: 180 }, [
        ['Este rectángulo tiene 6 filas y 14 columnas.', {}],
        ['Cortamos después de la columna 10. Quedan dos pedazos.', { k: 10, r: '14 = 10 + 4' }],
        ['El pedazo grande es 6 × 10: son 60.', { t: '6 × 10 = 60' }],
        ['El pedazo pequeño es 6 × 4: son 24.', { t: '6 × 4 = 24', r: 'el 6 multiplica a los dos' }],
        ['Juntamos los pedazos: 60 y 24 son 84.', { t: '6 × 14 = 60 + 24 = 84' }],
        ['A esto se le llama repartir: el 6 se reparte entre el 10 y el 4.', { r: 'se llama propiedad distributiva' }],
        ['Puedes cortar donde quieras, pero cortar en las decenas es lo más cómodo.', { r: 'decenas por un lado, unidades por otro' }],
      ], 'Parte un factor en pedazos cómodos, multiplica cada pedazo y suma.'),
      xpHaz('casillas', 'Calcula **8 × 12** partiendo el 12 en 10 y 2.',
        { filas: [{ tex: '$8 \\times 10$', r: '80' }, { tex: '$8 \\times 2$', r: '16' }, { tex: '$8 \\times 12$', r: '96' }], fichas: ['80', '16', '96', '82', '10', '90'], pista: 'Multiplica el 8 por cada pedazo y después junta los dos resultados.' },
        '$80 + 16 = 96$.')],
    ['Multiplicar por 10, 100 y 1 000',
      xpMira('dibujo', 'Multiplicar por **10** es facilísimo: cada cifra **sube un puesto** y queda un 0 a la derecha.', { dib: lugares, v: { k: 0, t: '36', r: '' }, alto: 166 }, [
        ['El 36 tiene 3 decenas y 6 unidades.', {}],
        ['Diez veces 36: cada unidad se vuelve decena y cada decena, centena.', { k: 1, t: '36 × 10' }],
        ['El puesto vacío se llena con un cero: 360.', { t: '36 × 10 = 360', r: 'un cero, un puesto' }],
        ['Por 100 las cifras suben dos puestos: 3 600.', { k: 2, t: '36 × 100 = 3 600', r: 'dos ceros, dos puestos' }],
        ['Por 40 se multiplica por 4 y después por 10.', { k: 1, t: '36 × 40 = 144 × 10', r: '36 × 40 = 1 440' }],
      ], 'Por 10, 100 o 1 000 las cifras suben uno, dos o tres puestos y los huecos se llenan con ceros.'),
      xpHaz('casillas', 'Multiplica subiendo los puestos.',
        { filas: [{ tex: '$8 \\times 100$', r: '800' }, { tex: '$15 \\times 1\\,000$', r: '15 000' }, { tex: '$5 \\times 30$', r: '150' }], fichas: ['800', '80', '15 000', '1 500', '150', '35'], pista: 'Cuenta los ceros del segundo número: cada uno sube las cifras un puesto.' },
        'Dos puestos, tres puestos, y 5 × 3 = 15 con un puesto más.')],
    ['Dos cifras por dos cifras',
      xpMira('dibujo', 'Con dos cifras por dos cifras, el rectángulo se corta en **cuatro pedazos**. Vamos con 21 × 13.', { dib: cuatro, v: { a: 0, b: 0, c: 0, d: 0, t: '21 × 13', r: '' }, alto: 188 }, [
        ['Partimos 21 en 20 y 1, y partimos 13 en 10 y 3.', { r: 'cuatro rectángulos' }],
        ['El pedazo grande es 20 por 10: son 200.', { a: 1 }],
        ['El de la derecha es 1 por 10, y el de abajo 20 por 3.', { b: 1, c: 1, r: '10 y 60' }],
        ['El de la esquina es 1 por 3: son 3.', { d: 1, r: '1 × 3 = 3' }],
        ['Sumamos los cuatro: 200, 10, 60 y 3 dan 273.', { t: '21 × 13 = 273' }],
        ['En columnas se hace igual en dos renglones: por 3 y por 10.', { r: '63 + 210 = 273' }],
      ], 'Se multiplica cada parte de un número por cada parte del otro y se suman los resultados.'),
      xpHaz('casillas', 'Haz **34 × 26** en dos renglones: primero por 6 y luego por 20.',
        { filas: [{ tex: '$34 \\times 6$', r: '204' }, { tex: '$34 \\times 20$', r: '680' }, { tex: '$34 \\times 26$', r: '884' }], fichas: ['204', '680', '884', '68', '272', '1 884'], pista: 'El 2 del 26 vale veinte: multiplica por 2 y sube un puesto.' },
        '$204 + 680 = 884$.')],
    ['Paso a paso: en columnas',
      xpMira('dibujo', 'En **columnas** se hacen dos renglones: uno por las **unidades** y otro por las **decenas**. Vamos con 43 × 25.', { dib: renglonesProd, v: { n: 0, t: '', r: '' }, alto: 218 }, [
        ['El 25 es 20 y 5: haremos un renglón para cada parte.', { t: '25 = 20 + 5' }],
        ['Primer renglón: 43 por 5 son 215.', { n: 1, r: '200 + 15' }],
        ['Segundo renglón: el 2 vale veinte, así que 43 por 20 son 860.', { n: 2, r: '43 × 2 = 86, y sube un puesto' }],
        ['Se suman los dos renglones: 215 más 860 son 1 075.', { n: 3, t: '43 × 25 = 1 075' }],
        ['Si olvidas el cero del segundo renglón, el resultado queda muy pequeño.', { r: '43 × 25 pasa de mil' }],
      ], 'Un renglón por las unidades, otro por las decenas terminado en cero, y al final la suma.'),
      xpHaz('casillas', 'Haz **52 × 31** en dos renglones.',
        { filas: [{ tex: '$52 \\times 1$', r: '52' }, { tex: '$52 \\times 30$', r: '1 560' }, { tex: '$52 \\times 31$', r: '1 612' }], fichas: ['52', '1 560', '1 612', '156', '208', '53'], pista: 'El 3 de 31 vale treinta: su renglón termina en cero.' },
        '$52 + 1\\,560 = 1\\,612$.')],
    ['Cambiar el orden para ir rápido',
      xpMira('dibujo', 'Cuando hay **varios factores**, puedes juntar primero los que quieras. Elige la pareja más cómoda.', { dib: orden, v: { p: 0, t: '5 × 18 × 2', r: '' }, alto: 166 }, [
        ['Tenemos tres factores: 5, 18 y 2.', {}],
        ['De izquierda a derecha toca 5 por 18: se puede, pero cuesta.', { p: 1, r: '5 × 18 = 90, y luego × 2' }],
        ['Mira que 5 y 2 forman un 10 redondo.', { p: 2, r: '5 × 2 = 10' }],
        ['Después, 10 por 18 sale de inmediato: 180.', { t: '10 × 18 = 180' }],
        ['El resultado es el mismo por los dos caminos.', { r: 'cambiar el orden no cambia el producto' }],
        ['Otras parejas cómodas son 4 con 25, que da 100, y 2 con 50.', { p: 0, r: 'búscalas antes de calcular' }],
      ], 'En una multiplicación puedes reordenar los factores: busca parejas que den 10, 100 o 1 000.'),
      xpHaz('casillas', 'Busca la pareja cómoda en **2 × 37 × 50**.',
        { filas: [{ tex: '$2 \\times 50$', r: '100' }, { tex: '$2 \\times 37 \\times 50$', r: '3 700' }], fichas: ['100', '52', '3 700', '370', '87'], pista: 'Junta primero los dos números que formen un redondo y deja el otro para el final.' },
        '$100 \\times 37 = 3\\,700$.')],
    ['Errores comunes',
      xpMira('dibujo', 'Antes de seguir, los **tres errores** que más aparecen al multiplicar.', { dib: errores, v: { m1: '3 × 4 = 7', b1: '3 × 4 = 12', f1: 0, m2: '26 × 30 = 78', b2: '26 × 30 = 780', f2: 0, m3: '5 × 13 = 53', b3: '50 + 15 = 65', f3: 0 }, alto: 190 }, [
        ['Error 1: sumar los factores en lugar de armar grupos.', { f1: 1 }],
        ['Tres grupos de 4 son 12; 3 más 4 es otra cosa.', {}],
        ['Error 2: olvidar que el 3 de 30 vale treinta.', { f2: 1 }],
        ['Multiplica por 3 y sube un puesto: aparece el cero.', {}],
        ['Error 3: repartir el 5 solo entre una de las partes.', { f3: 1 }],
        ['El 5 multiplica al 10 y también al 3.', {}],
      ], 'Grupos, no suma de factores; cuida los ceros y reparte el factor entre todas las partes.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$6 \\times 9$', r: '54' }, { tex: '$13 \\times 20$', r: '260' }, { tex: '$4 \\times 16$', r: '64' }], fichas: ['54', '15', '260', '26', '64', '46'], pista: 'Piensa en grupos, no olvides el cero y reparte el factor entre decenas y unidades.' },
        '$40 + 24 = 64$ en la última.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un bus escolar hace **12** viajes a la semana y en cada uno lleva **35** estudiantes. Calcula por partes.',
        { filas: [{ tex: '$35 \\times 10$', r: '350' }, { tex: '$35 \\times 2$', r: '70' }, { tex: '$\\text{cupos en la semana}$', r: '420' }], fichas: ['350', '70', '420', '47', '385', '3 500'], pista: 'Parte los 12 viajes en 10 y 2 y junta lo que salga.' },
        '$350 + 70 = 420$ cupos en la semana.')],
  ], 'Multiplicar es juntar grupos iguales: rectángulos, partes, ceros y cambios de orden te sirven para cualquier tamaño.');
  EXPLORA['ari-operar-3'].practica = {
    'El rectángulo y el giro': ['op-rectangulo', 'op-misma-cantidad'], 'Partir el rectángulo': ['op-parte-rectangulo'], 'Multiplicar por 10, 100 y 1 000': ['op-corre-lugares'],
    'Dos cifras por dos cifras': ['op-cuadros-cuatro'], 'Paso a paso: en columnas': ['op-columna-producto'], 'Cambiar el orden para ir rápido': ['op-pareja-facil'], 'Ahora sí, un problema': ['op-tiro-total'],
  };

  // ============================================================================== 4 · dividir
  const reparto = (v, K) => {
    const q = R(v.q), total = R(v.t), n = 5, queda = Math.max(0, total - n * q);
    let h = '';
    for (let i = 0; i < n; i++) { const x = 14 + i * 64; h += K.r(x, 14, 56, 72, 'fc', 12); for (let j = 0; j < q; j++) h += K.c(x + 16 + (j % 2) * 24, 30 + Math.floor(j / 2) * 22, 7, 'fa'); }
    for (let i = 0; i < queda; i++) h += K.c(24 + i * 17, 106, 6, 'fg');
    return h + K.t(170, 138, v.a, 'b ta') + K.t(170, 164, v.r, 's tm');
  };
  const agrupa = (v, K) => {
    const g = R(v.g);
    let h = '';
    for (let i = 0; i < g; i++) h += K.r(22 + i * 82, 18, 74, 50, 'fg', 12);
    for (let i = 0; i < 20; i++) { const j = Math.floor(i / 6), enBolsa = j < g && i < 18; h += enBolsa ? K.c(37 + j * 82 + (i % 3) * 22, 32 + Math.floor((i % 6) / 3) * 22, 7, 'fa') : K.c(30 + (i - g * 6) * 15, 94, 6, 'fa'); }
    return h + K.t(170, 132, v.t, 'b ta') + K.t(170, 158, v.r, 's tm');
  };
  const prueba = (v, K) => {
    let h = '';
    for (let i = 0; i < 4; i++) h += K.f(v.f1, K.r(22 + i * 66, 34, 62, 40, 'fa', 6) + K.t(53 + i * 66, 60, 7, 'b ta'));
    h += K.f(v.f2, K.r(286, 34, 30, 40, 'fg', 6) + K.t(301, 60, 3, 'b tg'));
    return h + K.t(170, 22, '31 repartido', 's tm') + K.t(170, 112, v.t, 'b ta') + K.t(170, 142, v.r, 's tm');
  };
  const larga = (v, K) => {
    const n = R(v.n), filas = [['cent.', '6', '2', '0'], ['dec.', '4', '1', '1'], ['unid.', '18', '6', '0']];
    let h = K.t(64, 22, '648 ÷ 3', 'ta') + K.t(140, 22, 'reparto', 's tm') + K.t(214, 22, 'a cada uno', 's tm') + K.t(292, 22, 'sobra', 's tm');
    filas.forEach(([et, a, b, c], i) => {
      const y = 56 + i * 36;
      h += K.t(54, y, et, 's tm');
      if (n > i) h += K.r(116, y - 20, 48, 28, 'fc', 6) + K.t(140, y, a, '') + K.r(190, y - 20, 48, 28, 'fg', 6) + K.t(214, y, b, '') + K.r(268, y - 20, 48, 28, 'fc', 6) + K.t(292, y, c, '');
    });
    return h + K.t(170, 166, v.t, 'b ta') + K.t(170, 188, v.r, 's tm');
  };
  const carros = (v, K) => {
    const c = R(v.c);
    let h = '';
    for (let i = 0; i < c; i++) { const x = 14 + (i % 5) * 64, y = 22 + Math.floor(i / 5) * 48, n = Math.min(4, Math.max(0, 34 - i * 4)); h += K.r(x, y, 56, 36, i === 8 ? 'fg' : 'fc', 10); for (let j = 0; j < n; j++) h += K.c(x + 11 + j * 11.5, y + 18, 4.5, 'fa'); }
    return h + K.t(170, 140, v.t, 'b ta') + K.t(170, 166, v.r, 's tm');
  };

  const saltos = (v, K) => {
    const k = R(v.k), X = q => 18 + q * 6.6;
    let h = K.l(10, 90, 330, 90, 'lm') + K.c(X(0), 90, 5, 'fA') + K.t(X(0), 116, 0, 's') + K.l(X(44), 40, X(44), 98, 'lg gr') + K.t(X(44), 30, 44, 'tg');
    for (let i = 0; i < k; i++) h += arco(K, X(i * 7), X((i + 1) * 7), 86, 40, 'la') + K.t(X((i + 1) * 7), 116, (i + 1) * 7, 's ta');
    return h + K.f(v.f, K.l(X(42), 90, X(44), 90, 'lf gr')) + K.t(170, 146, v.t, 'b ta') + K.t(170, 172, v.r, 's tm');
  };

  xpLec('ari-operar-4', [
    ['Desde cero: repartir',
      xpMira('dibujo', '**Dividir** es **repartir en partes iguales**: a todos les toca lo mismo. Mira estos dulces y estos cinco niños.', { dib: reparto, v: { q: 0, t: 15, a: '', r: '' }, alto: 176 }, [
        ['Hay 15 dulces y 5 platos, uno por niño.', { a: '15 dulces' }],
        ['Primera vuelta: un dulce para cada plato.', { q: 1, r: 'se gastaron 5 y quedan 10' }],
        ['Segunda vuelta: otro para cada uno.', { q: 2, r: 'quedan 5' }],
        ['Tercera vuelta: alcanza justo y no queda ninguno.', { q: 3, r: 'quedan 0' }],
        ['A cada uno le tocan 3. Se escribe 15 ÷ 5 = 3.', { a: '15 ÷ 5 = 3', r: '÷ se lee «dividido entre»' }],
        ['Se comprueba multiplicando: 5 platos con 3 son 15.', { r: '5 × 3 = 15' }],
        ['Si no sobra nada, la división se llama exacta: el reparto quedó completo.', { r: 'exacta: no queda ninguno suelto' }],
      ], 'Dividir reparte en partes iguales, y la multiplicación comprueba el reparto.'),
      xpHaz('casillas', 'Reparte en partes iguales.',
        { filas: [{ tex: '$12 \\div 4$', r: '3' }, { tex: '$18 \\div 2$', r: '9' }], fichas: ['3', '9', '8', '16', '6'], pista: 'Busca qué número, multiplicado por el divisor, devuelve la cantidad.' },
        '$4 \\times 3 = 12$ y $2 \\times 9 = 18$.')],
    ['Cociente y residuo',
      xpMira('dibujo', 'No siempre sale justo. Lo que le toca a cada uno es el **cociente** y lo que sobra, el **residuo**.', { dib: reparto, v: { q: 0, t: 17, a: '', r: '' }, alto: 176 }, [
        ['Ahora son 17 dulces para los mismos 5 platos.', { a: '17 ÷ 5' }],
        ['Dos vueltas: se usan 10 y quedan 7.', { q: 2, r: 'quedan 7: alcanza otra vuelta' }],
        ['Tercera vuelta: se usan 15 y quedan 2.', { q: 3, r: 'quedan 2' }],
        ['Con 2 dulces no alcanza para los 5: aquí se para.', { r: '2 es menor que 5' }],
        ['Cociente 3, residuo 2. El 5, entre quienes se reparte, es el divisor.', { a: 'cociente 3, residuo 2' }],
        ['El residuo siempre es menor que el divisor. Puede ser 0, 1, 2, 3 o 4.', { r: 'si es 5 o más, falta otra vuelta' }],
      ], 'Cociente: lo que le toca a cada uno. Residuo: lo que sobra, siempre menor que el divisor.'),
      xpHaz('casillas', 'Reparte **26** entre **4**.',
        { filas: [{ tex: '$\\text{cociente}$', r: '6' }, { tex: '$\\text{residuo}$', r: '2' }], fichas: ['6', '2', '5', '22', '4'], pista: 'Busca el resultado de la tabla del 4 que más se acerque a 26 sin pasarse.' },
        '$4 \\times 6 = 24$ y sobran 2.')],
    ['Agrupar en vez de repartir',
      xpMira('dibujo', 'La división contesta otra pregunta: **¿cuántos grupos** de cierto tamaño salen? Hay 20 canicas.', { dib: agrupa, v: { g: 0, t: '20 canicas', r: '' }, alto: 170 }, [
        ['Queremos bolsas con 6 canicas cada una.', { r: '¿cuántas bolsas se llenan?' }],
        ['Primera bolsa: salen 6 y quedan 14.', { g: 1, r: 'quedan 14' }],
        ['Segunda bolsa: quedan 8.', { g: 2, r: 'quedan 8' }],
        ['Tercera bolsa: quedan 2, que no llenan otra.', { g: 3, r: 'quedan 2' }],
        ['Salen 3 bolsas y sobran 2: 20 ÷ 6 da 3 con residuo 2.', { t: '20 ÷ 6: 3 y sobran 2' }],
        ['Repartir y agrupar usan la misma cuenta, con distinta pregunta.', { r: '¿cuánto a cada uno? o ¿cuántos grupos?' }],
        ['Antes de dividir, pregúntate qué representa cada número de la historia.', { r: 'el divisor: personas o tamaño' }],
      ], 'Dividir sirve para saber cuánto toca a cada uno o cuántos grupos completos se arman.'),
      xpHaz('casillas', 'Arma grupos de **5** con **33** fichas.',
        { filas: [{ tex: '$\\text{grupos completos}$', r: '6' }, { tex: '$\\text{fichas sueltas}$', r: '3' }], fichas: ['6', '3', '7', '28', '5'], pista: 'Cuenta de cinco en cinco sin pasarte de la cantidad que hay.' },
        'Seis grupos usan 30 y quedan 3.')],
    ['Paso a paso: saltar hasta el número',
      xpMira('dibujo', 'Para hallar el cociente se dan **saltos** del tamaño del divisor, sin pasarse. Vamos con 44 ÷ 7.', { dib: saltos, v: { k: 0, f: 0, t: '44 ÷ 7', r: '' }, alto: 180 }, [
        ['Salimos del cero y cada salto mide 7.', { r: '¿cuántos saltos caben hasta 44?' }],
        ['Dos saltos llegan a 14. Todavía falta mucho.', { k: 2, r: '7, 14' }],
        ['Cuatro saltos llegan a 28. Seguimos.', { k: 4, r: '7, 14, 21, 28' }],
        ['Seis saltos llegan a 42, muy cerca de la meta.', { k: 6, r: 'otro salto llegaría a 49: se pasa' }],
        ['Del 42 al 44 sobran 2: ese es el residuo.', { f: 1, t: '6 y sobran 2', r: '44 = 7 × 6 + 2' }],
      ], 'El cociente es la cantidad de saltos que caben; el residuo, lo que falta para llegar a la meta.'),
      xpHaz('casillas', 'Salta de **6 en 6** hasta **50**, sin pasarte.',
        { filas: [{ tex: '$\\text{último salto cae en}$', r: '48' }, { tex: '$\\text{saltos que caben}$', r: '8' }, { tex: '$\\text{sobran}$', r: '2' }], fichas: ['48', '8', '2', '54', '9', '4'], pista: 'Recorre la tabla del 6 y detente antes de pasar la meta.' },
        '$50 = 6 \\times 8 + 2$.')],
    ['La comprobación',
      xpMira('dibujo', 'Toda división se puede **comprobar**: los grupos más lo que sobró devuelven la cantidad inicial.', { dib: prueba, v: { f1: 0, f2: 0, t: '31 ÷ 4', r: '' }, alto: 156 }, [
        ['Dividimos 31 entre 4. Vamos a revisar el resultado.', {}],
        ['Salen 7 para cada uno: cuatro pedazos de 7.', { f1: 1, r: '4 × 7 = 28' }],
        ['Y quedan 3 que no alcanzaron a repartirse.', { f2: 1, r: 'residuo 3' }],
        ['Si juntas todo, vuelven los 31.', { t: '4 × 7 + 3 = 31' }],
        ['La cantidad repartida se llama dividendo.', { r: 'dividendo = divisor × cociente + residuo' }],
        ['Con esa regla también se encuentra un dividendo escondido.', { r: 'arma los grupos y suma lo que sobra' }],
      ], 'Dividendo = divisor × cociente + residuo. Si no da, algo quedó mal.'),
      xpHaz('casillas', 'Encuentra el número que, entre **9**, da **4** y sobra **7**.',
        { filas: [{ tex: '$9 \\times 4$', r: '36' }, { tex: '$\\text{el número}$', r: '43' }], fichas: ['36', '43', '20', '13', '29'], pista: 'Arma primero los grupos completos y después añade lo que sobró.' },
        '$36 + 7 = 43$.')],
    ['Dividir números grandes',
      xpMira('dibujo', 'Los números grandes se reparten **puesto por puesto**: primero las centenas, luego decenas y unidades.', { dib: larga, v: { n: 0, t: '', r: '' }, alto: 198 }, [
        ['Vamos a repartir 648 entre 3 personas.', { r: '6 centenas, 4 decenas y 8 unidades' }],
        ['Centenas: 6 entre 3 da 2 para cada uno y no sobra.', { n: 1 }],
        ['Decenas: 4 entre 3 da 1 y sobra 1 decena.', { n: 2, r: 'esa decena no se pierde' }],
        ['La decena sobrante vale 10 unidades: con las 8 son 18.', { n: 3, r: '18 unidades' }],
        ['18 entre 3 da 6. Leyendo lo que toca: 216.', { t: '648 ÷ 3 = 216' }],
        ['Si en un puesto no alcanza, se escribe 0 y todo pasa al siguiente.', { r: 'ejemplo: 520 ÷ 5 = 104' }],
        ['Al final se comprueba multiplicando el resultado por el divisor.', { r: '216 × 3 = 648' }],
      ], 'Se reparte de izquierda a derecha; lo que sobra se convierte en diez piezas del puesto siguiente.'),
      xpHaz('casillas', 'Divide **525 ÷ 5**, puesto por puesto.',
        { filas: [{ tex: '$\\text{centenas para cada uno}$', r: '1' }, { tex: '$\\text{decenas para cada uno}$', r: '0' }, { tex: '$\\text{resultado}$', r: '105' }], fichas: ['1', '0', '105', '15', '5', '150'], pista: 'Si las decenas no alcanzan para repartir, escribe cero y júntalas con las unidades.' },
        '2 decenas no alcanzan para 5: va un 0 y quedan 25 unidades.')],
    ['Qué hacer con lo que sobra',
      xpMira('dibujo', 'El residuo no siempre se ignora. Lee la pregunta: **34 personas** viajan en carros de **4**.', { dib: carros, v: { c: 0, t: '34 ÷ 4', r: '' }, alto: 176 }, [
        ['Dividimos 34 entre 4: da 8 y sobran 2.', { c: 8, t: '8 y sobran 2' }],
        ['¿Cuántos carros van llenos? Solo 8.', { r: 'carros llenos: 8' }],
        ['¿Cuántos carros se necesitan para que viajen todos? Se pide uno más.', { c: 9, t: '9 carros', r: 'los 2 que sobran también viajan' }],
        ['¿Cuántas personas van en ese último carro? El residuo: 2.', { r: 'respuesta: 2' }],
        ['La cuenta es la misma, pero las respuestas son tres distintas.', { t: '8, 9 o 2' }],
        ['Por eso, antes de responder, vuelve a leer qué te preguntaron.', { r: 'la pregunta decide la respuesta' }],
      ], 'Después de dividir, vuelve a la pregunta: ¿grupos completos, un grupo más o lo que sobra?'),
      xpHaz('casillas', 'Hay **23** fotos y en cada hoja del álbum caben **6**.',
        { filas: [{ tex: '$\\text{hojas llenas}$', r: '3' }, { tex: '$\\text{hojas que se usan}$', r: '4' }, { tex: '$\\text{fotos en la última}$', r: '5' }], fichas: ['3', '4', '5', '6', '17'], pista: 'Divide una sola vez y mira qué quiere saber cada renglón.' },
        '$23 = 6 \\times 3 + 5$: tres llenas, una cuarta con 5 fotos.')],
    ['Errores comunes',
      xpMira('dibujo', 'Estos son los **errores** que más aparecen al dividir.', { dib: errores, v: { m1: '19 ÷ 3: 5 y 4', b1: '19 ÷ 3: 6 y 1', f1: 0, m2: '816 ÷ 8 = 12', b2: '816 ÷ 8 = 102', f2: 0, m3: '6 ÷ 0 = 0', b3: 'no se puede', f3: 0 }, alto: 190 }, [
        ['Error 1: dejar un residuo más grande que el divisor.', { f1: 1 }],
        ['Si sobran 4 y se reparte entre 3, alcanza una vuelta más.', {}],
        ['Error 2: saltarse el cero cuando un puesto no alcanza.', { f2: 1 }],
        ['La decena no alcanza para 8: se escribe 0 y se sigue.', {}],
        ['Error 3: creer que se puede dividir entre cero.', { f3: 1 }],
        ['Repartir entre nadie no tiene sentido: esa división no existe.', {}],
      ], 'Residuo menor que el divisor, no te saltes ceros y nunca se divide entre cero.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$\\text{residuo de 25 ÷ 7}$', r: '4' }, { tex: '$612 \\div 6$', r: '102' }, { tex: '$0 \\div 6$', r: '0' }], fichas: ['4', '11', '102', '12', '0', '6'], pista: 'Deja un residuo pequeño, no olvides el cero del medio y piensa en repartir nada.' },
        'Repartir cero entre 6 sí se puede: a cada uno le toca 0.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En una fiesta hay **75** sillas y en cada mesa se sientan **8** personas, una por silla. Arma las mesas.',
        { filas: [{ tex: '$\\text{mesas completas}$', r: '9' }, { tex: '$\\text{sillas que sobran}$', r: '3' }, { tex: '$\\text{mesas para usar todas}$', r: '10' }], fichas: ['9', '3', '10', '8', '11', '67'], pista: 'Divide las sillas entre las de cada mesa y lee bien qué pregunta cada renglón.' },
        '$75 = 8 \\times 9 + 3$: nueve mesas completas y una más para las 3 sillas.')],
  ], 'Repartir o agrupar, cociente y residuo, la comprobación y leer la pregunta: eso es dividir.');
  EXPLORA['ari-operar-4'].practica = {
    'Cociente y residuo': ['op-reparte-platos', 'op-residuos-valen'], 'Agrupar en vez de repartir': ['op-llena-cajas'], 'La comprobación': ['op-arma-igualdad', 'op-numero-escondido'],
    'Dividir números grandes': ['op-division-larga'], 'Qué hacer con lo que sobra': ['op-que-sobra'], 'Ahora sí, un problema': ['op-saltos-resto'],
  };

  // ============================================================================== 5 · el orden de las operaciones
  // Renglones de una cuenta que se van resolviendo: se ven los primeros n.
  const pasos = lineas => (v, K) => {
    const n = R(v.n);
    let h = '';
    lineas.slice(0, n).forEach((l, i) => { h += K.r(60, 12 + i * 34, 220, 28, i === n - 1 ? 'fg' : 'fc', 8) + K.t(170, 32 + i * 34, l, 'b'); });
    const y = Math.max(164, 30 + lineas.length * 34);
    return h + K.t(170, y, v.t, 'ta') + K.t(170, y + 22, v.r, 's tm');
  };
  const caminos = (v, K) => K.t(170, 28, '6 + 2 × 4', 'B ta')
    + K.f(v.a, K.r(18, 52, 146, 78, 'ff', 10) + K.t(91, 80, '6 + 2 = 8', '') + K.t(91, 112, '8 × 4 = 32', ''))
    + K.f(v.b, K.r(176, 52, 146, 78, 'fo', 10) + K.t(249, 80, '2 × 4 = 8', '') + K.t(249, 112, '6 + 8 = 14', ''))
    + K.t(170, 156, v.t, 'b') + K.t(170, 180, v.r, 's tm');
  const cuadrado = (v, K) => {
    const s = R(v.s), x0 = 170 - s * 11;
    let h = '';
    for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) h += K.r(x0 + i * 22 + 1.5, 12 + j * 22 + 1.5, 19, 19, 'fa', 3);
    return h + K.t(170, 142, v.t, 'b ta') + K.t(170, 170, v.r, 's tm');
  };
  const izq = pasos(['24 ÷ 4 × 2', '6 × 2', '12']);

  xpLec('ari-operar-5', [
    ['Desde cero: una cuenta, un resultado',
      xpMira('dibujo', 'Una cuenta con **varias operaciones** puede dar resultados distintos si cada uno la hace a su manera.', { dib: caminos, v: { a: 0, b: 0, t: '', r: '' }, alto: 190 }, [
        ['Mira esta cuenta: tiene una suma y una multiplicación.', { t: '¿cuánto da?' }],
        ['Una persona suma primero y le sale 32.', { a: 1 }],
        ['Otra multiplica primero y le sale 14.', { b: 1 }],
        ['La cuenta es una sola: no puede tener dos resultados.', { t: 'hace falta un acuerdo' }],
        ['El acuerdo mundial: la multiplicación va antes. El correcto es 14.', { a: 0.3, t: '6 + 2 × 4 = 14' }],
        ['Piensa: son 6 sueltos y 2 paquetes de 4.', { r: 'los paquetes se cuentan antes de juntarlos' }],
        ['Las calculadoras científicas siguen ese mismo acuerdo.', { r: 'una sola cuenta, un solo resultado' }],
      ], 'Para que todos obtengan lo mismo hay un orden acordado para hacer las operaciones.'),
      xpHaz('casillas', 'Haz primero la multiplicación.',
        { filas: [{ tex: '$3 + 5 \\times 2$', r: '13' }, { tex: '$4 \\times 2 + 1$', r: '9' }], fichas: ['13', '16', '9', '12'], pista: 'Resuelve el pedazo del signo por, y solo después suma lo que quede.' },
        '$3 + 10 = 13$ y $8 + 1 = 9$.')],
    ['Por y entre van primero',
      xpMira('dibujo', '**Multiplicaciones y divisiones** se resuelven antes que **sumas y restas**. Vamos paso a paso.', { dib: pasos(['18 − 12 ÷ 3 + 5', '18 − 4 + 5', '14 + 5', '19']), v: { n: 1, t: '', r: '' }, alto: 196 }, [
        ['Esta cuenta tiene resta, división y suma.', { r: 'busca primero por y entre' }],
        ['La división va primero: 12 entre 3 es 4. Lo demás se copia.', { n: 2, t: '12 ÷ 3 = 4' }],
        ['Quedan resta y suma: se hacen de izquierda a derecha.', { n: 3, t: '18 − 4 = 14' }],
        ['Y al final, la suma: el resultado es 19.', { n: 4, t: '14 + 5 = 19' }],
        ['Copiar lo que no toca evita perder números por el camino.', { r: 'una operación por renglón' }],
        ['Antes de calcular, señala con el dedo la operación que va primero.', { r: 'primero se mira, después se calcula' }],
      ], 'Primero × y ÷; después + y −. En cada renglón, una sola operación.'),
      xpHaz('casillas', 'Primero por y entre, después más y menos.',
        { filas: [{ tex: '$20 - 3 \\times 4$', r: '8' }, { tex: '$7 + 16 \\div 8$', r: '9' }], fichas: ['8', '68', '9', '2', '5'], pista: 'Rodea mentalmente la multiplicación o la división y cámbiala por su resultado.' },
        '$20 - 12 = 8$ y $7 + 2 = 9$.')],
    ['Los paréntesis',
      xpMira('dibujo', 'Un **paréntesis** ( ) es un aviso: «**esto se hace primero**», sin importar qué operación tenga adentro.', { dib: pasos(['(6 + 2) × 4', '8 × 4', '32']), v: { n: 1, t: '', r: '' }, alto: 196 }, [
        ['Los mismos números de antes, ahora con paréntesis.', { r: 'lo de adentro va primero' }],
        ['Primero lo de adentro: 6 más 2 es 8.', { n: 2, t: '6 + 2 = 8' }],
        ['Después se multiplica: 8 por 4 es 32.', { n: 3, t: '8 × 4 = 32' }],
        ['Sin paréntesis daba 14: el paréntesis cambia la historia.', { r: 'son dos cuentas distintas' }],
        ['En la tienda: 20 000 menos (lo del pan más lo de la leche).', { t: 'devuelta = pago − (compras)', r: 'primero se junta la compra' }],
        ['Si hay un paréntesis dentro de otro, empieza por el de más adentro.', { r: 'de adentro hacia afuera' }],
      ], 'Lo que está entre paréntesis se resuelve antes que todo lo demás.'),
      xpHaz('casillas', 'Mira dónde está el paréntesis en cada una.',
        { filas: [{ tex: '$(10 - 4) \\times 3$', r: '18' }, { tex: '$10 - 4 \\times 2$', r: '2' }], fichas: ['18', '2', '12', '30', '16'], pista: 'Con paréntesis, lo de adentro; sin paréntesis, primero la multiplicación.' },
        '$6 \\times 3 = 18$, y $10 - 8 = 2$.')],
    ['Las potencias',
      xpMira('dibujo', 'Una **potencia** es multiplicar un número por sí mismo. El numerito de arriba, el **exponente**, dice cuántas veces.', { dib: cuadrado, v: { s: 1, t: '', r: '' }, alto: 184 }, [
        ['Este cuadrado de lado 1 tiene una baldosa.', { t: '1' }],
        ['Con lado 3 hay 3 filas de 3: son 9.', { s: 3, t: '3 × 3 = 9' }],
        ['En corto se escribe 3 con un 2 arriba: «tres al cuadrado».', { t: '3² = 9', r: 'no es 3 × 2' }],
        ['Con lado 5 son 5 filas de 5: veinticinco.', { s: 5, t: '5² = 5 × 5 = 25', r: '' }],
        ['Si el exponente es 3, van tres veces: 2 por 2 por 2.', { s: 2, t: '2³ = 2 × 2 × 2 = 8', r: 'se lee «dos al cubo»' }],
        ['En el orden, las potencias van después del paréntesis y antes de por.', { r: '3 + 2² = 3 + 4 = 7' }],
        ['El número grande se llama base; el pequeño de arriba, exponente.', { s: 2, t: '2³', r: 'base 2, exponente 3' }],
      ], 'La potencia dice cuántas veces se multiplica un número, y se calcula antes de × y ÷.'),
      xpHaz('casillas', 'Escribe las copias que se multiplican y calcula.',
        { filas: [{ tex: '$6^2$', r: '36' }, { tex: '$10^3$', r: '1 000' }, { tex: '$2 \\times 4^2$', r: '32' }], fichas: ['36', '12', '1 000', '30', '32', '64'], pista: 'El exponente cuenta cuántas veces aparece la base. En la última, la potencia va primero.' },
        '$6 \\times 6$, $10 \\times 10 \\times 10$ y $2 \\times 16$.')],
    ['De izquierda a derecha',
      xpMira('dibujo', 'Cuando hay operaciones **del mismo nivel**, como ÷ y ×, se hacen **de izquierda a derecha**.', { dib: izq, v: { n: 1, t: '', r: '' }, alto: 196 }, [
        ['Aquí hay una división y una multiplicación seguidas.', { r: 'ninguna manda sobre la otra' }],
        ['Se lee como un renglón: primero la de la izquierda.', { t: '24 ÷ 4 = 6' }],
        ['Con ese 6 se hace la multiplicación.', { n: 2, t: '6 × 2' }],
        ['El resultado es 12.', { n: 3, t: '6 × 2 = 12' }],
        ['Si multiplicaras primero saldría 3, que está mal.', { r: '24 ÷ 8 = 3 sería otra cuenta' }],
        ['Con sumas y restas pasa igual: de izquierda a derecha.', { r: '10 − 3 + 2 = 9' }],
        ['Es como leer un renglón: no saltes adelante para hacer lo que te gusta.', { r: 'orden de lectura entre iguales' }],
      ], '× y ÷ valen lo mismo; + y − también. Entre iguales manda el orden de lectura.'),
      xpHaz('casillas', 'Avanza de izquierda a derecha.',
        { filas: [{ tex: '$15 - 6 + 4$', r: '13' }, { tex: '$48 \\div 6 \\times 2$', r: '16' }], fichas: ['13', '5', '16', '4', '25'], pista: 'Haz la operación que aparece primero leyendo y usa ese resultado en la siguiente.' },
        '$9 + 4 = 13$ y $8 \\times 2 = 16$.')],
    ['Paso a paso: un renglón a la vez',
      xpMira('dibujo', 'Para no perderse se escribe **un renglón por paso**: cambia una operación por su resultado y copia lo demás.', { dib: pasos(['30 − 2 × (4 + 1) + 7', '30 − 2 × 5 + 7', '30 − 10 + 7', '20 + 7', '27']), v: { n: 1, t: '', r: '' }, alto: 230 }, [
        ['Esta cuenta mezcla resta, multiplicación, paréntesis y suma.', { r: 'primero busca el paréntesis' }],
        ['Paréntesis: 4 más 1 es 5. Todo lo demás se copia igual.', { n: 2, t: '4 + 1 = 5' }],
        ['Sigue la multiplicación: 2 por 5 son 10.', { n: 3, t: '2 × 5 = 10' }],
        ['Quedan resta y suma. La resta está primero: 30 menos 10.', { n: 4, t: '30 − 10 = 20' }],
        ['Último renglón: 20 más 7. La cuenta vale 27.', { n: 5, t: '20 + 7 = 27' }],
      ], 'Un renglón, una operación. Lo que no se usa se copia exactamente igual.'),
      xpHaz('casillas', 'Calcula **50 − (3 + 5) × 4**, un paso a la vez.',
        { filas: [{ tex: '$\\text{paréntesis}$', r: '8' }, { tex: '$\\text{producto}$', r: '32' }, { tex: '$\\text{resultado}$', r: '18' }], fichas: ['8', '32', '18', '47', '168', '12'], pista: 'Resuelve lo de adentro, después multiplica y deja la resta para el final.' },
        '$50 - 8 \\times 4 = 50 - 32 = 18$.')],
    ['Armar cuentas',
      xpMira('capas', 'Juntemos todas las reglas en **una sola cuenta**: paréntesis, potencia, por y, al final, restas y sumas.', { expr: '40 - 2 * ( 9 - 6 ) ^ 2 + 5' }, [
        ['Primero el paréntesis: 9 menos 6 es 3.', {}, '$9 - 6 = 3$'],
        ['Ahora la potencia: 3 al cuadrado es 9.', {}, '$3^2 = 9$'],
        ['Sigue la multiplicación: 2 por 9 es 18.', {}, '$2 \\times 9 = 18$'],
        ['De izquierda a derecha: 40 menos 18 es 22.', {}, '$40 - 18 = 22$'],
        ['Por último, 22 más 5: el resultado es 27.', {}, '$22 + 5 = 27$'],
      ], 'Paréntesis, potencias, × y ÷, y al final + y −, siempre de izquierda a derecha.'),
      xpHaz('capas', 'Ahora tú. Toca cada operación cuando le corresponda.', { expr: '6 + 3 * ( 8 - 5 ) ^ 2 - 10' },
        'Paréntesis 3, potencia 9, producto 27, y $6 + 27 - 10 = 23$.')],
    ['Errores comunes',
      xpMira('dibujo', 'Los **tres errores** que más cambian un resultado.', { dib: errores, v: { m1: '5 + 5 × 5 = 50', b1: '5 + 25 = 30', f1: 0, m2: '4² = 8', b2: '4² = 16', f2: 0, m3: '9 − 5 + 2 = 2', b3: '4 + 2 = 6', f3: 0 }, alto: 190 }, [
        ['Error 1: calcular de corrido, como se va leyendo.', { f1: 1 }],
        ['La multiplicación va primero: cinco más veinticinco.', {}],
        ['Error 2: multiplicar la base por el exponente.', { f2: 1 }],
        ['Cuatro al cuadrado es 4 por 4, no 4 por 2.', {}],
        ['Error 3: creer que la suma siempre va antes que la resta.', { f3: 1 }],
        ['Valen lo mismo: primero la que está a la izquierda.', {}],
        ['Antes de contestar, repasa el orden de tu cuenta renglón por renglón.', {}],
      ], 'No calcules de corrido, la potencia no es un por, y suma y resta se hacen en el orden en que aparecen.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$8 + 2 \\times 6$', r: '20' }, { tex: '$7^2$', r: '49' }, { tex: '$14 - 8 + 5$', r: '11' }], fichas: ['20', '60', '49', '14', '11', '1'], pista: 'Revisa qué va primero, cuántas veces se repite la base y desde qué lado se avanza.' },
        '$8 + 12 = 20$, $7 \\times 7 = 49$ y $6 + 5 = 11$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En la papelería compras **4** cuadernos de **3 000** y **2** lapiceros de **1 500**, y pagas con **20 000**.',
        { filas: [{ tex: '$4 \\times 3\\,000$', r: '12 000' }, { tex: '$12\\,000 + 2 \\times 1\\,500$', r: '15 000' }, { tex: '$20\\,000 - 15\\,000$', r: '5 000' }], fichas: ['12 000', '15 000', '5 000', '27 000', '7 000', '8 000'], pista: 'Cada producto por separado, después se junta la compra y al final se mira la devuelta.' },
        'La cuenta completa: $20\\,000 - (4 \\times 3\\,000 + 2 \\times 1\\,500) = 5\\,000$.')],
  ], 'El orden es paréntesis, potencias, por y entre, más y menos; entre iguales, de izquierda a derecha.');
  EXPLORA['ari-operar-5'].practica = {
    'De izquierda a derecha': ['op-primero-toca'], 'Los paréntesis': ['parentesis-justo', 'op-signos-recibo'], 'Las potencias': ['op-baldosas-potencia'],
    'Paso a paso: un renglón a la vez': ['op-por-capas'], 'Armar cuentas': ['op-pon-signos', 'op-mismo-valor'], 'Ahora sí, un problema': ['op-tiro-orden'],
  };
}
;
//#archivo js/explora-ari-divisibilidad.js
// Explicaciones del mundo ari-divisibilidad de Aritmética (spec 2026-12-01-aritmetica-mundos): desde cero, dibujando cada idea.
// Los ejemplos no son los de los ejercicios ni los del gimnasio.
{
  const R = Math.round, rango = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  // n puntos en filas de c; lo que no completa fila sale en naranja. t arriba, r abajo.
  const filas = (v, K) => {
    const n = R(v.n), c = Math.max(1, R(v.c)), f = Math.ceil(n / c), u = Math.min(24, 300 / c, 108 / f), sobra = n % c;
    return K.t(170, 20, v.t || '', 'ta') + rango(n, i => K.c(170 + (i % c - (c - 1) / 2) * u, 40 + Math.floor(i / c) * u, u * 0.36, i >= n - sobra ? 'fF' : 'fA')).join('') + K.t(170, 172, v.r || '', 'b');
  };
  // Renglones que aparecen uno por uno: v.k dice cuántos van; el último queda resaltado.
  const renglones = l => (v, K) => K.t(170, 20, v.t || '', 'ta') + l.slice(0, R(v.k)).map((s, i) => { const y = 32 + i * 30; return K.r(40, y, 260, 26, i === R(v.k) - 1 ? 'fa' : 'fc', 8) + K.t(170, y + 18, s, ''); }).join('') + K.t(170, 200, v.r || '', 'b tg');
  // Saltos de a en la recta de 0 a max.
  const saltos = (max, cada) => (v, K) => {
    const X = t => 18 + t * 304 / max, n = v.n;
    let h = K.t(170, 20, v.t || '', 'ta') + K.l(10, 108, 330, 108, 'lm') + rango(max / cada + 1, i => K.l(X(i * cada), 104, X(i * cada), 112, 'lm') + K.t(X(i * cada), 130, i * cada, 's tm')).join('');
    for (let i = 0; i < n - 0.02; i++) { const f = Math.min(1, n - i); h += K.pl(rango(13, j => [X(v.a * (i + f * j / 12)), 108 - 34 * Math.sin(Math.PI * f * j / 12)]), 'la'); }
    return h + K.c(X(v.a * n), 108, 7, 'fA') + K.t(170, 154, v.r || '', 'b');
  };
  // Errores: lo que está mal (izquierda) y lo correcto (derecha), que aparecen de a uno.
  const errores = l => (v, K) => K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to') + l.map(([m, b], i) => {
    const y = 56 + i * 48;
    return K.f(v[`m${i}`], K.r(10, y - 22, 156, 34, 'ff', 8) + K.t(88, y, m, 's') + K.l(24, y - 5, 152, y - 5, 'lf')) + K.f(v[`b${i}`], K.r(174, y - 22, 156, 34, 'fo', 8) + K.t(252, y, b, 's'));
  }).join('');
  const cerosErr = { m0: 0, b0: 0, m1: 0, b1: 0, m2: 0, b2: 0 };
  const errorEn = (l, texto, momentos, idea) => xpMira('dibujo', texto, { dib: errores(l), v: cerosErr, alto: 180 }, momentos, idea);

  // ============================================================================================= 1 · múltiplos y divisores
  {
    const parejas = (v, K) => K.t(170, 20, 'parejas que multiplican 20', 'ta') + ['1 · 20', '2 · 10', '4 · 5'].slice(0, R(v.k)).map((s, i) => K.r(100, 34 + i * 38, 140, 32, ['fa', 'fg', 'ff'][i], 8) + K.t(170, 56 + i * 38, s, 'b')).join('') + K.t(170, 172, v.m || '', 'b');
    const dos = (v, K) => K.t(170, 20, '3 filas de 8', 's tm') + rango(24, i => K.c(86 + (i % 8) * 24, 44 + Math.floor(i / 8) * 24, 8, 'fa')).join('') + K.f(v.f, K.r(72, 30, 196, 28, 'fn', 14)) + K.t(170, 130, v.a || '', 'b ta') + K.t(170, 162, v.b || '', 'b tg');
    xpLec('ari-divisibilidad-1', [
      ['Desde cero: repartir en filas',
        xpMira('dibujo', 'Empecemos con algo de la cocina: ordenar **huevos** en filas, todas iguales.', { dib: filas, v: { n: 12, c: 12, t: '', r: '' }, alto: 186 }, [
          ['Tienes doce huevos y quieres ordenarlos en filas con la misma cantidad cada una.', { t: '12 huevos' }],
          ['Primero en una sola fila larga: una fila de doce. No queda ninguno suelto.', { t: '1 fila de 12' }],
          ['Ahora en filas de cuatro. Salen tres filas completas y no sobra nada.', { c: 4, t: '3 filas de 4', r: '12 = 3 · 4' }],
          ['El punto · se lee «por»: tres por cuatro es tres veces el cuatro.', {}],
          ['En filas de cinco salen dos filas completas y dos huevos quedan sueltos.', { c: 5, t: 'filas de 5', r: 'sobran 2' }],
          ['Esos huevos que no alcanzan para completar otra fila son el sobrante.', {}],
          ['Repartir sin que sobre nada es repartir **exacto**. De eso trata toda esta lección.', { c: 6, t: '2 filas de 6', r: 'exacto: 12 = 2 · 6' }],
        ], 'Repartir exacto: filas iguales sin que quede nada suelto.'),
        xpHaz('casillas', 'Hay 17 empanadas y en cada plato van 5. ¿Cuántos platos se llenan y cuántas quedan sueltas?',
          { filas: [{ tex: '$\\text{platos llenos}$', r: '3' }, { tex: '$\\text{empanadas sueltas}$', r: '2' }], fichas: ['3', '2', '4', '5'], pista: 'Llena un plato a la vez y mira qué queda cuando ya no alcanza para otro.' },
          'Tres platos usan 15 empanadas y quedan 2: 17 = 3 · 5 + 2.')],
      ['La división exacta',
        xpMira('dibujo', 'Repartir en grupos iguales es **dividir**. Cada número de la división tiene su nombre.', { dib: filas, v: { n: 20, c: 5, t: '', r: '' }, alto: 186 }, [
          ['Dividir se escribe con el signo ÷. Aquí repartimos veinte entre cinco.', { t: '20 ÷ 5' }],
          ['El número que se reparte se llama **dividendo**: aquí es veinte.', { t: 'dividendo: 20' }],
          ['El tamaño de cada fila es el **divisor**: cinco puntos.', { t: 'divisor: 5' }],
          ['Las filas completas que salen son el **cociente**: cuatro.', { t: 'cociente: 4', r: '20 ÷ 5 = 4' }],
          ['Lo que sobra se llama **residuo**. Aquí es cero: la división es exacta.', { t: 'residuo: 0' }],
          ['Con veintitrés puntos sobran tres: el residuo es tres y ya no es exacta.', { n: 23, t: 'residuo: 3', r: '23 = 4 · 5 + 3' }],
          ['Para comprobar, multiplica divisor por cociente y suma el residuo: sale el dividendo.', { r: '5 · 4 + 3 = 23' }],
        ], 'Exacta quiere decir residuo cero. Si sobra algo, no es exacta.'),
        xpHaz('casillas', 'Reparte 38 lápices en cajas de 6. ¿Cuál es el cociente y cuál el residuo?',
          { filas: [{ tex: '$\\text{cociente}$', r: '6' }, { tex: '$\\text{residuo}$', r: '2' }], fichas: ['6', '2', '5', '8', '32'], pista: 'Busca el resultado de la tabla del 6 que más se acerca a 38 sin pasarse.' },
          '6 · 6 = 36 y faltan 2 para 38: cociente 6, residuo 2.')],
      ['Divisor: el que cabe justo',
        xpMira('dibujo', 'Ahora con **baldosas**: veamos en qué filas se pueden acomodar dieciocho.', { dib: filas, v: { n: 18, c: 18, t: '', r: '' }, alto: 186 }, [
          ['Con dieciocho baldosas queremos rectángulos completos, sin partir ni dejar ninguna.', { t: '18 baldosas' }],
          ['En filas de nueve salen dos filas exactas. El nueve cabe justo.', { c: 9, t: 'filas de 9', r: '18 = 2 · 9' }],
          ['En filas de seis salen tres filas exactas. El seis también cabe justo.', { c: 6, t: 'filas de 6', r: '18 = 3 · 6' }],
          ['En filas de cuatro sobran dos baldosas. El cuatro no cabe justo.', { c: 4, t: 'filas de 4', r: 'sobran 2' }],
          ['Un número que cabe justo en otro se llama su **divisor**.', { c: 3, t: 'filas de 3', r: '3 es divisor de 18' }],
          ['Los divisores de dieciocho son uno, dos, tres, seis, nueve y dieciocho.', { c: 6, t: 'divisores de 18', r: '1, 2, 3, 6, 9, 18' }],
        ], 'Divisor de un número: el que lo reparte exacto, con residuo cero.'),
        xpHaz('dibujo', 'Busca filas de más de 1 y menos de 8 en las que 25 baldosas no dejen sobrante.',
          { dib: (v, K) => { const c = R(v.c); return K.t(170, 18, `25 baldosas en filas de ${c}`, 'ta') + rango(25, i => K.c(170 + (i % c - (c - 1) / 2) * 20, 34 + Math.floor(i / c) * 11, 4.8, i >= 25 - 25 % c ? 'fF' : 'fA')).join(''); },
            v: { c: 2 }, cumple: v => v.c === 5, sol: { c: 5 }, alto: 236, manijas: [{ k: 'c', min: 2, max: 7, paso: 1, et: 'baldosas por fila' }],
            pista: 'Prueba cada tamaño de fila y quédate con el que no deje puntos naranja.',
            dice: v => (25 % v.c ? `En filas de ${v.c} sobran ${25 % v.c}.` : 'No sobra nada: ese cabe justo.') }, 'El 5 cabe justo en 25: es uno de sus divisores.')],
      ['Divisores en parejas',
        xpMira('dibujo', '¿Cómo encontrar **todos** los divisores sin olvidar ninguno? Vienen de a dos.', { dib: parejas, v: { k: 0, m: '' }, alto: 186 }, [
          ['Busquemos los divisores de veinte. La idea: cada divisor trae un compañero.', {}],
          ['Empezamos con el uno: uno por veinte es veinte. Primera pareja.', { k: 1 }],
          ['El dos también cabe: dos por diez. Segunda pareja.', { k: 2 }],
          ['El tres no cabe: veinte entre tres deja dos sueltos.', { m: '3 no: sobran 2' }],
          ['El cuatro sí: cuatro por cinco. El cinco ya queda como su compañero.', { k: 3, m: '' }],
          ['Los compañeros ya se encontraron: están todos, seis divisores de veinte.', { m: '1, 2, 4, 5, 10, 20' }],
          ['Este método sirve con cualquier número y no deja ningún divisor por fuera.', {}],
        ], 'Se prueba desde 1 hasta que las parejas se encuentren: cada acierto trae dos.'),
        xpHaz('casillas', 'Cada divisor de 32 tiene compañero. Divide para encontrarlo.',
          { filas: [{ tex: '$32 \\div 1$', r: '32' }, { tex: '$32 \\div 2$', r: '16' }, { tex: '$32 \\div 4$', r: '8' }], fichas: ['32', '16', '8', '12', '6'], pista: 'Pregúntate cuánto hay que multiplicar por el divisor para llegar a 32.' },
          'Las parejas de 32 son 1 y 32, 2 y 16, 4 y 8.')],
      ['Múltiplos: saltos iguales',
        xpMira('dibujo', 'Ahora al revés: salimos del cero y damos **saltos iguales**.', { dib: saltos(40, 5), v: { a: 5, n: 0, t: '', r: '' }, alto: 166 }, [
          ['Una rana sale del cero y siempre salta cinco puestos hacia adelante.', { t: 'saltos de 5' }],
          ['Con un salto cae en cinco. Con dos saltos cae en diez.', { n: 2, r: '5, 10' }],
          ['Tres saltos la dejan en quince y cuatro, en veinte.', { n: 4, r: '5, 10, 15, 20' }],
          ['Cada lugar donde cae es un **múltiplo** de cinco: cinco multiplicado por un número.', { r: '20 = 5 · 4' }],
          ['La lista no se acaba nunca: siempre se puede dar un salto más.', { n: 7, r: '25, 30, 35 …' }],
          ['El cero también es múltiplo: es el lugar de cero saltos.', { n: 0, r: '0 = 5 · 0' }],
        ], 'Múltiplos de 5: 0, 5, 10, 15… Son infinitos.'),
        xpHaz('dibujo', 'Mueve los saltos de 6 hasta caer en el primer múltiplo de 6 que está después del 20.',
          { dib: (v, K) => saltos(42, 6)({ a: 6, n: v.n, t: 'saltos de 6', r: '' }, K), v: { n: 0 }, cumple: v => v.n === 4, sol: { n: 4 }, alto: 214, manijas: [{ k: 'n', min: 0, max: 7, paso: 1, et: 'saltos' }],
            pista: 'Cuenta de seis en seis y detente en la primera vez que pases la marca.',
            dice: v => (v.n * 6 > 20 ? `Caes en ${v.n * 6}.` : `Caes en ${v.n * 6}: todavía no pasas el 20.`) }, '6 · 4 = 24 es el primero que pasa el 20.')],
      ['Dos palabras, una relación',
        xpMira('dibujo', 'Divisor y múltiplo cuentan **la misma relación** desde los dos lados.', { dib: dos, v: { f: 0, a: '', b: '' }, alto: 180 }, [
          ['Mira un rectángulo de tres filas con ocho puntos: son veinticuatro.', { a: '24 = 3 · 8' }],
          ['El ocho cabe justo en veinticuatro: ocho es **divisor** de veinticuatro.', { f: 1, b: '8 es divisor de 24' }],
          ['Visto al revés: veinticuatro se arma repitiendo ocho. Es **múltiplo** de ocho.', { a: '24 es múltiplo de 8' }],
          ['El número pequeño es el que divide; el grande es el múltiplo.', {}],
          ['Con el tres pasa igual: es divisor de veinticuatro.', { f: 0, b: '3 es divisor de 24' }],
          ['Y veinticuatro es múltiplo de tres. Una sola multiplicación da las cuatro frases.', { a: '24 es múltiplo de 3' }],
        ], 'Si 24 = 3 · 8, entonces 3 y 8 dividen a 24, y 24 es múltiplo de ambos.'),
        xpHaz('casillas', 'Como 35 = 5 · 7, completa las dos frases.',
          { filas: [{ tex: '$7 \\text{ es … de } 35$', r: 'divisor' }, { tex: '$35 \\text{ es … de } 7$', r: 'múltiplo' }], fichas: ['divisor', 'múltiplo', 'residuo'], pista: 'El que cabe dentro del otro recibe un nombre; el que se arma repitiendo, el otro.' },
          '7 divide a 35, y 35 es múltiplo de 7.')],
      ['Errores comunes',
        errorEn([['30 divide a 6', '6 divide a 30'], ['7: solo el 7', '7: el 1 y el 7'], ['múltiplos: 7, 14', '7, 14, 21, 28 …']], 'Antes del reto, tres tropiezos que le pasan a casi todo el mundo.', [
          ['Primer error: cambiar los papeles y decir que treinta divide a seis.', { m0: 1 }],
          ['El que divide es el pequeño: seis cabe justo en treinta.', { b0: 1 }],
          ['Segundo error: olvidar el uno o el mismo número al listar divisores.', { m1: 1 }],
          ['El siete tiene dos divisores: el uno y el siete.', { b1: 1 }],
          ['Tercer error: creer que los múltiplos se acaban pronto.', { m2: 1 }],
          ['Los múltiplos siguen sin final. Los divisores sí se pueden contar completos.', { b2: 1 }],
          ['Si dudas, imagina las filas: cuando no sobra nada, ese número es divisor.', {}],
        ], 'El pequeño divide, el 1 y el número cuentan, y los múltiplos no terminan.'),
        xpHaz('rejilla', 'Toca todos los divisores de 10. No olvides los dos que casi siempre se olvidan.',
          { f: 2, c: 5, celda: i => i + 1, meta: [0, 1, 4, 9], cw: 56, pista: 'Un divisor reparte a 10 sin sobrar. Revisa también el primero y el último.' }, 'Los divisores de 10 son 1, 2, 5 y 10.')],
      ['Ahora sí, un problema',
        xpHaz('casillas', 'Hay 40 globos para hacer ramos iguales, sin sobrar, de más de 5 y menos de 10 globos. ¿Cómo quedan?',
          { filas: [{ tex: '$\\text{globos por ramo}$', r: '8' }, { tex: '$\\text{ramos}$', r: '5' }], fichas: ['8', '5', '6', '7', '9', '4'], pista: 'Entre los números permitidos, busca el que cabe justo en 40.' },
          '40 = 5 · 8: cinco ramos de 8 globos, sin que sobre.')],
    ], 'Divisor: cabe justo. Múltiplo: se arma repitiendo. Y la división exacta no deja sobrante.');
    EXPLORA['ari-divisibilidad-1'].practica = { 'La división exacta': ['dv-sobrantes'], 'Divisor: el que cabe justo': ['dv-rectangulos'], 'Divisores en parejas': ['dv-parejas'], 'Múltiplos: saltos iguales': ['dv-primer-multiplo', 'dv-toca-multiplos'], 'Dos palabras, una relación': ['dv-palabras-division'], 'Errores comunes': ['dv-numero-secreto'], 'Ahora sí, un problema': ['dv-rana-salta'] };
  }

  // ============================================================================================= 2 · criterios de divisibilidad
  {
    // Un número como monedas de cien, de diez y de uno.
    const monedas = (v, K) => {
      const c = R(v.c), d = R(v.d), u = R(v.u);
      return K.t(170, 20, v.t || '', 'ta') + K.t(60, 46, 'de 100', 's tm') + K.t(176, 46, 'de 10', 's tm') + K.t(286, 46, 'de 1', 's tm')
        + rango(c, i => K.c(30 + (i % 3) * 30, 70 + Math.floor(i / 3) * 30, 13, v.f >= 1 ? 'fo' : 'fa')).join('')
        + rango(d, i => K.c(146 + (i % 4) * 22, 68 + Math.floor(i / 4) * 22, 9, v.f >= 2 ? 'fo' : 'fg')).join('')
        + rango(u, i => K.c(262 + (i % 4) * 18, 68 + Math.floor(i / 4) * 18, 6, 'fF')).join('') + K.t(170, 176, v.r || '', 'b');
    };
    // Las cifras en casillas, con las que se miran resaltadas.
    const casillas = (v, K) => {
      const s = String(v.n);
      return K.t(170, 22, v.t || '', 'ta') + [...s].map((x, i) => { const cx = 170 + (i - (s.length - 1) / 2) * 50, luz = String(v.luz || '').includes(String(i)); return K.r(cx - 21, 40, 42, 50, luz ? 'fg' : 'fc', 8) + K.t(cx, 75, x, 'B'); }).join('') + K.t(170, 124, v.a || '', 'b ta') + K.t(170, 158, v.r || '', 'b tg');
    };
    const puertas = (v, K) => K.t(170, 20, v.t || '', 'b ta') + [[100, 'puerta del 2', v.d, v.td], [240, 'puerta del 3', v.q, v.tq]].map(([x, n, est, txt]) => { const c = R(est) === 1 ? 'fo' : R(est) === 2 ? 'ff' : 'fc'; return K.r(x - 56, 38, 112, 90, c, 12) + K.t(x, 64, n, 's') + K.t(x, 104, R(est) === 1 ? 'pasa' : R(est) === 2 ? 'no pasa' : '¿?', 'b') + K.t(x, 150, txt || '', 's tm'); }).join('') + K.t(170, 180, v.r || '', 'b tg');
    xpLec('ari-divisibilidad-2', [
      ['Desde cero: saber sin repartir',
        xpMira('dibujo', '¿Se puede saber si algo se reparte exacto **sin hacer la división**? Veámoslo con monedas.', { dib: monedas, v: { c: 0, d: 0, u: 0, f: 0, t: '', r: '' }, alto: 186 }, [
          ['Tienes doscientos treinta y cuatro pesos en monedas de cien, de diez y de uno.', { c: 2, d: 3, u: 4, t: '234 pesos' }],
          ['Quieres saber si puedes partirlos en grupos iguales sin que sobre ni un peso.', {}],
          ['Podrías repartir moneda por moneda, pero existen atajos que ahorran casi todo.', {}],
          ['Un número es **divisible** entre otro cuando la división es exacta: residuo cero.', { r: 'divisible: residuo 0' }],
          ['Los atajos se llaman **criterios de divisibilidad**. Solo miran las cifras del número.', { r: 'criterios' }],
          ['Las **cifras** son los dibujos con que se escribe: en 234 están el 2, 3 y 4.', { r: '2 de cien, 3 de diez, 4 de uno' }],
        ], 'Divisible: se reparte sin sobrar. Los criterios lo averiguan mirando las cifras.'),
        xpHaz('casillas', '¿Cuántas monedas de cada clase hacen 351 pesos usando las menos posibles?',
          { filas: [{ tex: '$\\text{de } 100$', r: '3' }, { tex: '$\\text{de } 10$', r: '5' }, { tex: '$\\text{de } 1$', r: '1' }], fichas: ['3', '5', '1', '35', '0'], pista: 'Cada cifra, de izquierda a derecha, cuenta una clase de moneda.' },
          '351 son 3 cientos, 5 dieces y 1 suelto.')],
      ['La última cifra: 2, 5 y 10',
        xpMira('dibujo', 'Primer atajo: para **2, 5 y 10** solo importan las monedas sueltas.', { dib: monedas, v: { c: 6, d: 4, u: 0, f: 0, t: '640 pesos', r: '' }, alto: 186 }, [
          ['Una moneda de diez se parte exacto entre dos, entre cinco y entre diez.', { f: 0, r: '10 = 2 · 5' }],
          ['Una de cien son diez monedas de diez, así que también se parte exacto.', { f: 2, r: '100 = 10 · 10' }],
          ['Por eso los cientos y los dieces nunca dejan sobrante. Se miran las sueltas.', { f: 2, r: 'mira la última cifra' }],
          ['Entre dos: la última cifra debe ser 0, 2, 4, 6 u 8. Son los pares.', { r: 'entre 2: 0, 2, 4, 6, 8' }],
          ['Entre cinco: la última cifra debe ser cero o cinco.', { r: 'entre 5: 0 o 5' }],
          ['Entre diez: debe terminar en cero. El 640 cumple las tres reglas.', { r: 'entre 10: 0' }],
        ], 'Para 2, 5 y 10 basta la última cifra.'),
        xpHaz('rejilla', 'Marca cada casilla en la que la división sea exacta.',
          { f: 3, c: 3, filas: ['215', '640', '738'], cols: ['÷2', '÷5', '÷10'], meta: [1, 3, 4, 5, 6], cw: 62, pista: 'Mira solo la última cifra de cada número.' }, '215 solo entre 5; 640 entre las tres; 738 solo entre 2.')],
      ['Sumar cifras: 3 y 9',
        xpMira('dibujo', 'Con **3 y 9** la última cifra no alcanza. Miremos qué sobra de cada moneda.', { dib: monedas, v: { c: 3, d: 5, u: 1, f: 0, t: '351 pesos', r: '' }, alto: 186 }, [
          ['Si repartes una moneda de diez en grupos de nueve, sobra un peso.', { r: '10 = 9 + 1' }],
          ['Con cien pasa igual: once grupos de nueve son noventa y nueve, y sobra uno.', { r: '100 = 99 + 1' }],
          ['Entonces cada moneda de cien y cada una de diez deja un solo peso.', { r: 'cada moneda deja 1' }],
          ['En 351 sobran tres, cinco y el peso suelto: se juntan las cifras.', { r: '3 + 5 + 1 = 9' }],
          ['Esos nueve forman otro grupo exacto: 351 es divisible entre nueve.', { r: '9 se reparte: sí' }],
          ['Como nueve son tres grupos de tres, la misma suma sirve para el tres.', { r: 'entre 3: misma suma' }],
        ], 'Entre 3 o 9: la suma de las cifras debe ser divisible entre 3 o entre 9.'),
        xpHaz('casillas', 'Suma las cifras de 8 214 y di cuánto sobra al dividir entre 9 y entre 3.',
          { filas: [{ tex: '$\\text{suma de cifras}$', r: '15' }, { tex: '$\\text{sobra entre } 9$', r: '6' }, { tex: '$\\text{sobra entre } 3$', r: '0' }], fichas: ['15', '6', '0', '9', '3', '12'], pista: 'Primero suma las cuatro cifras; después reparte esa suma.' },
          '8 + 2 + 1 + 4 = 15: entre 9 sobran 6, entre 3 no sobra nada.')],
      ['Las dos últimas: 4',
        xpMira('dibujo', 'Para el **4** hay otro atajo, porque el cien se deja repartir exacto.', { dib: casillas, v: { n: '2316', luz: '', t: '', a: '', r: '' }, alto: 176 }, [
          ['Una moneda de diez no se reparte exacto entre cuatro: sobran dos.', { t: '10 entre 4', a: '10 = 4 · 2 + 2' }],
          ['En cambio cien sí: son veinticinco grupos de cuatro.', { t: '100 entre 4', a: '100 = 4 · 25' }],
          ['Entonces todos los cientos se reparten solos, sin dejar sobrante.', { t: 'los cientos no cuentan' }],
          ['Solo falta mirar las dos últimas cifras, lo que queda sin los cientos.', { luz: '23', a: 'se mira 16' }],
          ['En 2 316 las dos últimas forman dieciséis, que es cuatro veces cuatro.', { r: 'sí es divisible entre 4' }],
          ['En 2 318 forman dieciocho y sobran dos: no se deja entre cuatro.', { n: '2318', a: 'se mira 18', r: 'no es divisible entre 4' }],
        ], 'Entre 4: mira el número que forman las dos últimas cifras.'),
        xpHaz('rejilla', 'Toca los números que son divisibles entre 4.',
          { f: 1, c: 4, celda: i => ['524', '730', '1148', '962'][i], meta: [0, 2], cw: 76, ch: 46, pista: 'Tapa todo menos las dos últimas cifras y revisa si ese número es de la tabla del 4.' }, '24 y 48 son múltiplos de 4; 30 y 62 no.')],
      ['Dos puertas: el 6',
        xpMira('dibujo', 'Como 6 es **2 · 3**, hay que pasar dos puertas, una por cada uno.', { dib: puertas, v: { t: '', d: 0, q: 0, td: '', tq: '', r: '' }, alto: 192 }, [
          ['La puerta del dos mira si el número es par.', { t: '528', td: '¿es par?' }],
          ['La puerta del tres suma las cifras y mira si la suma es de tres.', { tq: '¿la suma es de 3?' }],
          ['El 528 es par y sus cifras suman quince: pasa las dos.', { d: 1, q: 1, td: 'termina en 8', tq: 'suma 15', r: 'divisible entre 6' }],
          ['El 415 es impar: se queda en la primera puerta.', { t: '415', d: 2, q: 0, td: 'termina en 5', tq: '', r: 'no es de 6' }],
          ['El 224 es par, pero sus cifras suman ocho: lo frena la segunda.', { t: '224', d: 1, q: 2, td: 'termina en 4', tq: 'suma 8', r: 'no es de 6' }],
          ['Solo con las dos puertas abiertas el número es divisible entre seis.', { r: 'las dos, o nada' }],
        ], 'Entre 6: par y con suma de cifras divisible entre 3.'),
        xpHaz('rejilla', 'Marca qué puertas pasa cada número.',
          { f: 3, c: 2, filas: ['702', '316', '453'], cols: ['del 2', 'del 3'], meta: [0, 1, 2, 5], cw: 70, pista: 'Para la primera mira el final; para la segunda suma las cifras.' }, '702 pasa las dos; 316 solo la del 2; 453 solo la del 3.')],
      ['El 11: sumar y restar',
        xpMira('dibujo', 'El **11** tiene un atajo curioso: las cifras se toman **una sí y una no**.', { dib: casillas, v: { n: '1364', luz: '', t: '', a: '', r: '' }, alto: 176 }, [
          ['Los lugares se cuentan desde la derecha: primero, segundo, tercero y cuarto.', { t: 'de derecha a izquierda' }],
          ['En 1 364 sumamos el primero y el tercero: cuatro más tres, siete.', { luz: '13', a: '4 + 3 = 7' }],
          ['Luego el segundo y el cuarto: seis más uno, también siete.', { luz: '02', a: '6 + 1 = 7' }],
          ['Se restan las dos sumas. Aquí la diferencia es cero.', { luz: '', a: '7 − 7 = 0' }],
          ['Si la diferencia da cero, once o veintidós, el número es divisible entre once.', { r: '1 364 es divisible entre 11' }],
          ['Funciona porque al diez le falta uno para once y cien deja uno sobre noventa y nueve.', { r: 'los sobrantes se turnan' }],
        ], 'Entre 11: la diferencia de las dos sumas alternas debe ser 0, 11, 22…'),
        xpHaz('casillas', 'Aplica la regla a 5 082, contando los lugares desde la derecha.',
          { filas: [{ tex: '$1.^{\\text{o}} + 3.^{\\text{o}}$', r: '2' }, { tex: '$2.^{\\text{o}} + 4.^{\\text{o}}$', r: '13' }, { tex: '$\\text{diferencia}$', r: '11' }], fichas: ['2', '13', '11', '15', '0'], pista: 'El primer lugar es la cifra de la derecha. Toma de dos en dos.' },
          '2 + 0 = 2 y 8 + 5 = 13: difieren en 11, así que 5 082 es divisible entre 11.')],
      ['Errores comunes',
        errorEn([['13 es de 3', '1 + 3 = 4: no'], ['316 es de 6', 'suma 10: no'], ['314 es de 4', '14 no es de 4']], 'Estos tres tropiezos salen de usar la regla de un número para otro.', [
          ['Primer error: pensar que si termina en tres, es divisible entre tres.', { m0: 1 }],
          ['El trece termina en tres, pero sus cifras suman cuatro: no se deja.', { b0: 1 }],
          ['Segundo error: creer que si termina en seis, es divisible entre seis.', { m1: 1 }],
          ['El 316 es par, pero suma diez: no pasa la puerta del tres.', { b1: 1 }],
          ['Tercer error: para el cuatro, mirar solo la última cifra.', { m2: 1 }],
          ['El 314 termina en cuatro, pero catorce no es de la tabla del cuatro.', { b2: 1 }],
        ], 'Cada divisor tiene su regla: última cifra, dos últimas o suma de cifras.'),
        xpHaz('rejilla', 'Toca solo los números divisibles entre 3.',
          { f: 1, c: 4, celda: i => ['43', '123', '51', '913'][i], meta: [1, 2], cw: 72, ch: 46, pista: 'La última cifra no decide: suma las cifras de cada uno.' }, '123 suma 6 y 51 suma 6: los dos son divisibles entre 3.')],
      ['Ahora sí, un problema',
        xpHaz('fichas', 'Hay 342 sillas. ¿En grupos de qué tamaño se pueden poner sin que sobre ninguna?',
          { slots: [{ x: 92, y: 66, w: 156, h: 72, n: 4, et: 'sirven', ey: -44 }, { x: 256, y: 66, w: 150, h: 72, n: 4, et: 'dejan sobrante', ey: -44 }], fichas: ['2', '4', '5', '9'], meta: [['2', '9'], ['4', '5']], alto: 112, pista: 'Usa la regla de cada uno: final, dos últimas cifras o suma.' },
          '342 es par y suma 9. Pero 42 no es de 4 y no termina en 0 ni en 5.')],
    ], 'Última cifra para 2, 5 y 10; dos últimas para 4; suma para 3 y 9; dos puertas para 6; alternadas para 11.');
    EXPLORA['ari-divisibilidad-2'].practica = { 'La última cifra: 2, 5 y 10': ['tabla-criterios'], 'Sumar cifras: 3 y 9': ['dv-sobras-nueve', 'dv-cifra-hueco'], 'Las dos últimas: 4': ['dv-parte-cien'], 'Dos puertas: el 6': ['dv-dos-puertas', 'dv-odometro'], 'El 11: sumar y restar': ['dv-once-zigzag'], 'Ahora sí, un problema': ['dv-falta-sumar'] };
  }

  // ============================================================================================= 3 · primos y factorización
  {
    const criba = (v, K) => {
      const k = R(v.k), ps = [2, 3, 5];
      return K.t(170, 20, v.t || '', 'ta') + rango(29, i => {
        const n = i + 2, x = 17 + (i % 10) * 34, y = 52 + Math.floor(i / 10) * 40;
        const tachado = ps.slice(0, k).some(q => n !== q && n % q === 0), primo = k >= 4 ? !tachado : ps.slice(0, k).includes(n);
        return (primo ? K.c(x, y, 15, 'fo') : '') + K.t(x, y + 5, n, tachado ? 's tm' : 's') + (tachado ? K.l(x - 10, y + 9, x + 10, y - 9, 'lf') : '');
      }).join('') + K.t(170, 176, v.r || '', 'b tg');
    };
    const parejas36 = renglones(['1 · 36', '2 · 18', '3 · 12', '4 · 9', '6 · 6']);
    // Árbol de 48: se abre en 6 y 8, y cada rama sigue hasta los primos.
    const arbol = (v, K) => {
      const e = R(v.e), n = (x, y, t, primo) => (primo ? K.c(x, y, 14, 'fa') : '') + K.t(x, y + 5, t, 'b'), r = (a, b, c, d) => K.l(a, b + 14, c, d - 15, 'lm');
      let h = n(170, 22, '48');
      if (e >= 1) h += r(160, 22, 100, 70) + r(180, 22, 240, 70) + n(100, 70, 6) + n(240, 70, 8);
      if (e >= 2) h += r(94, 70, 66, 116) + r(106, 70, 134, 116) + n(66, 116, 2, 1) + n(134, 116, 3, 1);
      if (e >= 3) h += r(234, 70, 210, 116) + r(246, 70, 280, 116) + n(210, 116, 2, 1) + n(280, 116, 4);
      if (e >= 4) h += r(274, 116, 256, 160) + r(286, 116, 304, 160) + n(256, 160, 2, 1) + n(304, 160, 2, 1);
      return h + K.t(110, 170, v.r || '', 'b tg');
    };
    const caminos = (v, K) => {
      const fila = (y, a, ps, f) => K.f(f, K.t(30, y + 5, a, 'b', 'start') + ps.map((q, i) => K.r(150 + i * 42, y - 16, 36, 32, q === 2 ? 'fa' : q === 3 ? 'fg' : 'ff', 7) + K.t(168 + i * 42, y + 5, q, 'b')).join(''));
      return K.t(170, 22, '150 por dos caminos', 'ta') + fila(62, '10 · 15', [2, 5, 3, 5], v.a) + fila(106, '6 · 25', [2, 3, 5, 5], v.b) + fila(150, 'ordenados', [2, 3, 5, 5], v.c) + K.t(170, 188, v.r || '', 'b tg');
    };
    xpLec('ari-divisibilidad-3', [
      ['Desde cero: armar rectángulos',
        xpMira('dibujo', 'Empecemos con **sillas**: ¿se pueden poner en varias filas iguales?', { dib: filas, v: { n: 12, c: 12, t: '', r: '' }, alto: 186 }, [
          ['Con sillas puedes armar rectángulos: varias filas, todas con la misma cantidad.', { t: '12 sillas' }],
          ['Con doce se puede de varias formas, por ejemplo tres filas de cuatro.', { c: 4, t: '12 en filas de 4', r: 'rectángulo: sí' }],
          ['Con once sillas pasa algo raro: en filas de dos sobra una.', { n: 11, c: 2, t: '11 en filas de 2', r: 'sobra 1' }],
          ['En filas de tres, de cuatro o de cinco también sobra siempre.', { c: 5, t: '11 en filas de 5', r: 'sobra 1' }],
          ['Solo queda una fila larga de once. No existe otro rectángulo.', { c: 11, t: '11 en 1 fila', r: 'solo una fila' }],
          ['La fila larga, de uno de ancho, siempre se puede armar con cualquier cantidad.', {}],
          ['Poder o no armar un rectángulo separa los números en dos grupos.', { n: 9, c: 3, t: '9 en filas de 3', r: 'dos grupos' }],
        ], 'Algunos números forman rectángulos y otros solo una fila.'),
        xpHaz('dibujo', 'Busca filas de más de 1 y menos de 13 en las que 21 sillas no dejen sobrante.',
          { dib: (v, K) => { const c = R(v.c); return K.t(170, 18, `21 sillas en filas de ${c}`, 'ta') + rango(21, i => K.c(170 + (i % c - (c - 1) / 2) * 20, 34 + Math.floor(i / c) * 11, 4.8, i >= 21 - 21 % c ? 'fF' : 'fA')).join(''); },
            v: { c: 2 }, cumple: v => v.c === 3 || v.c === 7, sol: { c: 7 }, alto: 226, manijas: [{ k: 'c', min: 2, max: 12, paso: 1, et: 'sillas por fila' }],
            pista: 'Busca un tamaño de fila que llene todas las filas, sin puntos naranja.',
            dice: v => (21 % v.c ? `En filas de ${v.c} sobran ${21 % v.c}.` : 'Forman un rectángulo.') }, '21 = 3 · 7: sí se puede armar un rectángulo.')],
      ['Primos y compuestos',
        xpMira('dibujo', 'Esos dos grupos tienen nombre: **primos** y **compuestos**.', { dib: filas, v: { n: 7, c: 7, t: '', r: '' }, alto: 186 }, [
          ['Un número **primo** tiene exactamente dos divisores: el uno y él mismo.', { t: '7 es primo' }],
          ['El siete solo se reparte exacto entre uno y entre siete.', { r: '7 = 1 · 7' }],
          ['Un número **compuesto** tiene más divisores: forma un rectángulo de verdad.', { n: 8, c: 4, t: '8 es compuesto', r: '8 = 2 · 4' }],
          ['El uno es especial: tiene un solo divisor, así que no es primo ni compuesto.', { n: 1, c: 1, t: 'el 1', r: 'ni primo ni compuesto' }],
          ['El dos es primo: solo lo dividen el uno y el dos.', { n: 2, c: 2, t: '2 es primo', r: '2 = 1 · 2' }],
          ['Es el único primo par, porque los demás pares se dejan dividir entre dos.', { n: 10, c: 5, t: '10 es par', r: '10 = 2 · 5' }],
        ], 'Primo: dos divisores. Compuesto: tres o más. El 1: ni lo uno ni lo otro.'),
        xpHaz('rejilla', 'Toca los números primos.',
          { f: 1, c: 5, celda: i => [1, 9, 11, 21, 29][i], meta: [2, 4], cw: 60, ch: 46, pista: 'Busca para cada uno un divisor distinto de 1 y de él mismo.' }, '11 y 29 son primos. 9 = 3 · 3, 21 = 3 · 7 y el 1 no cuenta.')],
      ['La criba',
        xpMira('dibujo', 'Una **criba** es como un colador: quita los compuestos y deja los primos.', { dib: criba, v: { k: 0, t: 'del 2 al 30', r: '' }, alto: 186 }, [
          ['Escribimos los números del dos al treinta para colarlos.', {}],
          ['El dos se queda porque es primo. Tachamos sus demás múltiplos: todos los pares.', { k: 1, t: 'turno del 2' }],
          ['No hace falta tachar con el cuatro: sus múltiplos ya cayeron con el dos.', {}],
          ['El siguiente sin tachar es el tres. Se queda y tacha sus otros múltiplos.', { k: 2, t: 'turno del 3' }],
          ['Ahora el cinco: se queda y tacha el veinticinco, que faltaba.', { k: 3, t: 'turno del 5' }],
          ['Lo que sobrevivió son primos: dos, tres, cinco, siete, once, trece y otros.', { k: 4, t: 'los sobrevivientes', r: 'todos son primos' }],
        ], 'Se tachan los múltiplos de cada primo: los que nunca se tachan son primos.'),
        xpHaz('rejilla', 'Ya pasaron el 2, el 3 y el 5. Si el 7 tampoco divide, es primo. Toca los primos.',
          { f: 2, c: 5, celda: i => 31 + i, meta: [0, 6], cw: 60, pista: 'Descarta los pares, los que terminan en 5, los de suma múltiplo de 3 y los de la tabla del 7.' }, 'Entre 31 y 40 solo son primos el 31 y el 37.')],
      ['Hasta dónde probar',
        xpMira('dibujo', 'Para saber si un número es primo **no hay que probar todos** los divisores.', { dib: parejas36, v: { k: 0, t: 'parejas de 36', r: '' }, alto: 208 }, [
          ['Los divisores vienen en parejas. Estas son las que multiplican treinta y seis.', { k: 2 }],
          ['A medida que uno crece, su compañero se hace más pequeño.', { k: 4 }],
          ['En el seis se encuentran: seis por seis ya da treinta y seis.', { k: 5, r: '6 · 6 = 36' }],
          ['Dos números mayores que seis, multiplicados, se pasan de treinta y seis.', { r: '7 · 7 = 49' }],
          ['Por eso toda pareja tiene un miembro que no pasa de seis.', {}],
          ['Para el 31 probamos 2, 3 y 5. Ninguno divide y 7 · 7 ya se pasa: es primo.', { r: '31 es primo' }],
          ['Así se ahorra mucho trabajo, sobre todo cuando el número es grande.', {}],
        ], 'Basta probar primos mientras el primo por sí mismo no pase del número.'),
        xpHaz('casillas', 'Para saber si 41 es primo, completa hasta dónde hay que probar.',
          { filas: [{ tex: '$\\text{último primo que se prueba}$', r: '5' }, { tex: '$5 \\cdot 5$', r: '25' }, { tex: '$7 \\cdot 7$', r: '49' }], fichas: ['5', '25', '49', '7', '11'], pista: 'Multiplica cada primo por sí mismo y detente antes de pasarte de 41.' },
          '25 no pasa de 41 y 49 sí: se prueban 2, 3 y 5. Ninguno divide.')],
      ['El árbol de factores',
        xpMira('dibujo', '**Factorizar** es escribir un número como multiplicación de primos.', { dib: arbol, v: { e: 0, r: '' }, alto: 184 }, [
          ['Cada número que se multiplica se llama **factor**. Vamos a abrir el cuarenta y ocho.', {}],
          ['Hacemos un árbol: cuarenta y ocho se abre en seis por ocho.', { e: 1 }],
          ['El seis se abre en dos y tres. Son primos: ahí esas ramas se detienen.', { e: 2 }],
          ['El ocho se abre en dos y cuatro.', { e: 3 }],
          ['Y el cuatro vuelve a abrirse en dos y dos.', { e: 4 }],
          ['En las puntas quedan solo primos: cuatro veces el dos y una vez el tres.', { r: '48 = 2·2·2·2·3' }],
          ['Puedes empezar por la rama que quieras: se abre hasta que todo sea primo.', {}],
        ], 'Se abre cada rama hasta que solo queden primos.'),
        xpHaz('casillas', 'Abre el 45 sacando cada vez el primo más pequeño que se pueda.',
          { filas: [{ tex: '$45 \\div 3$', r: '15' }, { tex: '$15 \\div 3$', r: '5' }], fichas: ['15', '5', '9', '3', '45'], pista: 'Divide y mira lo que queda; vuelve a dividir ese resultado.' },
          '45 = 3 · 15 y 15 = 3 · 5: entonces 45 = 3 · 3 · 5.')],
      ['Siempre los mismos ladrillos',
        xpMira('dibujo', '¿Y si abrimos el árbol **de otra manera**? Probemos con el 150.', { dib: caminos, v: { a: 0, b: 0, c: 0, r: '' }, alto: 198 }, [
          ['Primer camino: diez por quince. Salen dos, cinco, tres y cinco.', { a: 1 }],
          ['Segundo camino: seis por veinticinco. Salen dos, tres, cinco y cinco.', { b: 1 }],
          ['Son los mismos primos en otro orden. Cada número tiene un solo juego.', { c: 1 }],
          ['Esos primos son sus ladrillos: con ellos se arman todos sus divisores.', {}],
          ['El quince se arma con tres y cinco, así que divide a 150.', { r: '15 = 3 · 5: sí' }],
          ['El cuatro pide dos veces el dos y solo hay uno: no lo divide.', { r: '4 = 2 · 2: no' }],
        ], 'Un número divide a otro si todos sus ladrillos están en el otro.'),
        xpHaz('fichas', 'Arma el 70 con tres ladrillos primos, en cualquier orden.',
          { slots: [0, 1, 2].map(i => ({ x: 120 + i * 74, y: 56, w: 56 })), fichas: ['2', '5', '7', '10', '14', '35'], cumple: q => q.map(l => l[0]).sort().join() === '2,5,7', sol: ['2', '5', '7'], alto: 90,
            fondo: K => K.t(76, 61, '70 =', 'b', 'end') + K.t(157, 61, '·', 'b') + K.t(231, 61, '·', 'b'), pista: 'Solo valen primos: 10, 14 y 35 todavía se pueden abrir.' }, '70 = 2 · 5 · 7.')],
      ['Errores comunes',
        errorEn([['el 1 es primo', '1: un solo divisor'], ['9 impar: primo', '9 = 3 · 3'], ['60 = 4 · 15', '2 · 2 · 3 · 5']], 'Tres tropiezos típicos con los primos.', [
          ['Primer error: contar el uno entre los primos.', { m0: 1 }],
          ['El uno tiene un solo divisor, y un primo necesita dos.', { b0: 1 }],
          ['Segundo error: creer que todo impar es primo.', { m1: 1 }],
          ['El nueve es impar y aun así es tres por tres.', { b1: 1 }],
          ['Tercer error: dejar el árbol a medias, con factores compuestos.', { m2: 1 }],
          ['Hay que seguir hasta que todos los factores sean primos.', { b2: 1 }],
        ], 'El 1 no es primo, impar no basta y el árbol termina solo en primos.'),
        xpHaz('casillas', 'Completa: 63 se arma con un primo repetido dos veces y otro primo.',
          { filas: [{ tex: '$\\text{primo repetido}$', r: '3' }, { tex: '$\\text{el otro primo}$', r: '7' }], fichas: ['3', '2', '7', '9', '21'], pista: 'Empieza dividiendo 63 entre el primo más pequeño que se pueda.' },
          '63 = 3 · 3 · 7.')],
      ['Ahora sí, un problema',
        xpHaz('casillas', 'La clave de una caja es el número 2 · 3 · 3 · 11. Halla el número y su mayor divisor distinto de él.',
          { filas: [{ tex: '$\\text{el número}$', r: '198' }, { tex: '$\\text{mayor divisor distinto}$', r: '99' }], fichas: ['198', '99', '66', '19', '396'], pista: 'Multiplica los ladrillos. Para el mayor divisor, quita un solo ladrillo: el más pequeño.' },
          '2 · 3 · 3 · 11 = 198; sin el 2 queda 99, su mayor divisor distinto.')],
    ], 'Primos: los ladrillos. Cada número se arma con un solo juego de ellos.');
    EXPLORA['ari-divisibilidad-3'].practica = { 'Primos y compuestos': ['toca-primos'], 'La criba': ['dv-criba'], 'Hasta dónde probar': ['dv-hasta-raiz'], 'El árbol de factores': ['arbol-primos', 'dv-dos-caminos'], 'Siempre los mismos ladrillos': ['dv-ladrillos', 'dv-quien-divide'], 'Ahora sí, un problema': ['dv-torre-factores'] };
  }

  // ============================================================================================= 4 · máximo común divisor
  {
    // Dos cintas de a y b centímetros cortadas en trozos de s.
    const cintas = (v, K) => {
      const u = 280 / Math.max(v.a, v.b), s = R(v.s);
      return K.t(170, 20, v.t || '', 'ta') + [v.a, v.b].map((n, i) => {
        const y = 52 + i * 54;
        return K.t(30, y - 7, `${n} cm`, 's tm', 'start') + K.r(30, y, n * u, 24, i ? 'fg' : 'fa', 3) + (s ? rango(Math.floor(n / s), j => K.l(30 + (j + 1) * s * u, y - 3, 30 + (j + 1) * s * u, y + 27, 'gr')).join('') + (n % s ? K.r(30 + (n - n % s) * u, y, (n % s) * u, 24, 'ff', 2) : '') : '');
      }).join('') + K.t(170, 172, v.r || '', 'b');
    };
    // Dos listas de divisores; con v.e = 3 se encienden los comunes y con 4 el mayor.
    const listas = (a, b) => (v, K) => {
      const e = R(v.e), div = n => rango(n, i => i + 1).filter(d => n % d === 0), A = div(a), B = div(b);
      const paso = Math.min(46, 266 / (Math.max(A.length, B.length) - 1));
      const fila = (l, n, otra, y) => K.t(28, y + 5, n, 'b ta') + l.map((d, i) => { const x = 66 + i * paso, com = otra.includes(d), top = Math.max(...l.filter(q => otra.includes(q))); return K.r(x - paso / 2 + 2, y - 16, paso - 4, 32, e >= 4 && d === top ? 'fo' : e >= 3 && com ? 'fg' : 'fc', 8) + K.t(x, y + 5, d, ''); }).join('');
      return K.t(170, 20, v.t || '', 's tm') + (e >= 1 ? fila(A, a, B, 56) : '') + (e >= 2 ? fila(B, b, A, 104) : '') + K.t(170, 158, v.r || '', 'b tg');
    };
    const ladrillos = (v, K) => {
      const fila = (y, n, ps, marca) => K.t(66, y + 5, `${n} =`, 'b', 'end') + ps.map((q, i) => K.r(84 + i * 52, y - 18, 44, 36, v.m >= 1 && marca.includes(i) ? 'fo' : 'fc', 8) + K.t(106 + i * 52, y + 5, q, 'b')).join('');
      return K.t(170, 20, v.t || '', 'ta') + fila(58, 50, [2, 5, 5], [0, 1]) + fila(108, 70, [2, 5, 7], [0, 1]) + K.t(170, 162, v.r || '', 'b tg');
    };
    const euclides = (v, K) => {
      const u = 11, x0 = 38, y0 = 30, e = R(v.e), q = [[0, 0, 10], [10, 0, 10], [20, 0, 4], [20, 4, 4], [20, 8, 2], [22, 8, 2]];
      return K.t(170, 20, '24 por 10', 's tm') + K.r(x0, y0, 24 * u, 10 * u, 'fc', 0) + q.slice(0, e).map(([x, y, s]) => K.r(x0 + x * u, y0 + y * u, s * u, s * u, s === 10 ? 'fa' : s === 4 ? 'fg' : 'ff', 0) + K.t(x0 + (x + s / 2) * u, y0 + (y + s / 2) * u + 5, s, 's')).join('') + K.t(170, 170, v.r || '', 'b tg');
    };
    xpLec('ari-divisibilidad-4', [
      ['Desde cero: trozos iguales',
        xpMira('dibujo', 'Imagina **dos cintas** que quieres cortar en pedazos del mismo largo.', { dib: cintas, v: { a: 20, b: 32, s: 0, t: '', r: '' }, alto: 186 }, [
          ['Tienes una cinta de veinte centímetros y otra de treinta y dos.', { t: 'dos cintas' }],
          ['Quieres cortarlas en trozos del mismo largo, sin botar ni un pedacito.', {}],
          ['Con trozos de cinco, la primera queda exacta, pero a la segunda le sobran dos.', { s: 5, t: 'trozos de 5', r: 'sobran 2' }],
          ['Con trozos de dos, las dos quedan exactas: salen muchos pedazos cortos.', { s: 2, t: 'trozos de 2', r: 'sin sobrantes' }],
          ['Con trozos de cuatro también quedan exactas, y son más largos.', { s: 4, t: 'trozos de 4', r: 'sin sobrantes' }],
          ['Un largo sirve cuando no queda ningún pedazo suelto en ninguna de las cintas.', {}],
          ['Hallar el trozo más largo que sirve a las dos es el tema de hoy.', { t: '¿el más largo?' }],
        ], 'El trozo tiene que caber justo en las dos medidas.'),
        xpHaz('dibujo', 'Busca un largo mayor que 2 que corte exactas una cinta de 14 cm y otra de 21 cm.',
          { dib: (v, K) => cintas({ a: 14, b: 21, s: v.s, t: `trozos de ${R(v.s)}`, r: '' }, K), v: { s: 3 }, cumple: v => v.s === 7, sol: { s: 7 }, alto: 220, manijas: [{ k: 's', min: 3, max: 10, paso: 1, et: 'largo del trozo' }],
            pista: 'El largo tiene que ser divisor de las dos medidas a la vez.',
            dice: v => (14 % v.s || 21 % v.s ? 'A una de las cintas le sobra un pedazo.' : 'Las dos quedan exactas.') }, '7 cabe 2 veces en 14 y 3 veces en 21.')],
      ['Divisores comunes',
        xpMira('dibujo', 'El largo que corta una cinta sin sobrar es un **divisor** de su medida.', { dib: listas(20, 32), v: { e: 0, t: '', r: '' }, alto: 172 }, [
          ['Para cortar la cinta de veinte sin sobrar, el largo debe dividir a veinte.', { t: 'divisores' }],
          ['Estos son los divisores de veinte: uno, dos, cuatro, cinco, diez y veinte.', { e: 1 }],
          ['Y estos los de treinta y dos: uno, dos, cuatro, ocho, dieciséis y treinta y dos.', { e: 2 }],
          ['Los que aparecen en las dos listas se llaman **divisores comunes**.', { e: 3, r: 'comunes: 1, 2 y 4' }],
          ['Común quiere decir de ambos: cortan exacto las dos cintas.', {}],
          ['El cinco divide a veinte, pero no a treinta y dos: no es común.', { r: '5 no es común' }],
          ['Toda pareja de números comparte, como mínimo, el uno como divisor.', {}],
        ], 'Divisor común: el que divide a los dos números a la vez.'),
        xpHaz('rejilla', 'Toca los divisores comunes de 12 y 18.',
          { f: 1, c: 6, celda: i => [1, 2, 3, 4, 6, 9][i], meta: [0, 1, 2, 4], cw: 52, ch: 46, pista: 'Cada uno debe repartir exacto el 12 y también el 18.' }, '1, 2, 3 y 6 dividen a los dos.')],
      ['El mayor de todos',
        xpMira('dibujo', 'De todos los comunes, el **más grande** es el que más nos sirve.', { dib: listas(28, 42), v: { e: 2, t: '28 y 42', r: '' }, alto: 172 }, [
          ['Miremos los divisores de veintiocho y de cuarenta y dos.', {}],
          ['Los comunes son uno, dos, siete y catorce.', { e: 3, r: 'comunes: 1, 2, 7, 14' }],
          ['El mayor se llama **máximo común divisor**, y se escribe MCD.', { e: 4, r: 'MCD = 14' }],
          ['Máximo es el más grande; común, de los dos; divisor, que cabe justo.', {}],
          ['Sirve para repartir veintiocho niñas y cuarenta y dos niños en equipos iguales.', { t: '28 niñas y 42 niños' }],
          ['Salen catorce equipos, cada uno con dos niñas y tres niños.', { r: '14 equipos: 2 y 3' }],
        ], 'MCD: el mayor número que divide a los dos. Reparte en la mayor cantidad de grupos.'),
        xpHaz('casillas', 'Con 30 rosas y 45 claveles se arma la mayor cantidad de ramos iguales.',
          { filas: [{ tex: '$\\text{ramos}$', r: '15' }, { tex: '$\\text{rosas por ramo}$', r: '2' }, { tex: '$\\text{claveles por ramo}$', r: '3' }], fichas: ['15', '2', '3', '5', '9', '75'], pista: 'Busca el mayor divisor que 30 y 45 comparten y luego reparte.' },
          'MCD(30, 45) = 15: quince ramos con 2 rosas y 3 claveles.')],
      ['Con factores primos',
        xpMira('dibujo', 'Con números grandes, hacer listas cansa. Usemos los **ladrillos primos**.', { dib: ladrillos, v: { m: 0, t: '', r: '' }, alto: 176 }, [
          ['Cincuenta es dos por cinco por cinco.', { t: 'ladrillos' }],
          ['Setenta es dos por cinco por siete.', {}],
          ['Emparejamos los primos que están en los dos: un dos y un cinco.', { m: 1, t: 'parejas' }],
          ['El segundo cinco de cincuenta no tiene pareja en setenta: no se toma.', {}],
          ['El MCD es el producto de las parejas: dos por cinco, o sea diez.', { r: 'MCD = 2 · 5 = 10' }],
          ['Si no se pudiera emparejar ningún primo, el MCD sería uno.', { r: 'sin parejas: 1' }],
          ['Sale lo mismo que haciendo las dos listas de divisores, con menos trabajo.', {}],
        ], 'MCD: multiplica los primos que se pueden emparejar entre los dos números.'),
        xpHaz('casillas', 'Se sabe que 44 = 2 · 2 · 11 y que 66 = 2 · 3 · 11. Completa.',
          { filas: [{ tex: '$\\text{primo menor compartido}$', r: '2' }, { tex: '$\\text{primo mayor compartido}$', r: '11' }, { tex: '$\\text{MCD}$', r: '22' }], fichas: ['2', '11', '22', '3', '44', '4'], pista: 'Empareja uno a uno los primos que se repiten en las dos multiplicaciones.' },
          'Se comparten un 2 y un 11: el MCD es 22.')],
      ['El atajo de los cuadrados',
        xpMira('dibujo', 'Hay un atajo muy antiguo: cortar **cuadrados** lo más grandes posible.', { dib: euclides, v: { e: 0, r: '' }, alto: 182 }, [
          ['Tomamos un rectángulo de veinticuatro por diez y buscamos el MCD de esos números.', {}],
          ['Caben dos cuadrados de lado diez.', { e: 2, r: '24 − 20 = 4' }],
          ['Sobra una franja de cuatro por diez. Ahí hacemos lo mismo.', {}],
          ['Caben dos cuadrados de lado cuatro y queda un pedazo de cuatro por dos.', { e: 4, r: '10 − 8 = 2' }],
          ['En ese pedazo caben dos cuadrados de lado dos y no sobra nada.', { e: 6, r: 'sobra 0' }],
          ['El lado del último cuadrado es el MCD: dos.', { r: 'MCD(24, 10) = 2' }],
        ], 'Corta, mira lo que sobra y repite. El último lado que cierra exacto es el MCD.'),
        xpHaz('casillas', 'En un rectángulo de 44 × 16 cortas cuadrados de lado 16. Sigue el atajo.',
          { filas: [{ tex: '$\\text{cuadrados de } 16$', r: '2' }, { tex: '$\\text{ancho que sobra}$', r: '12' }, { tex: '$\\text{MCD}$', r: '4' }], fichas: ['2', '12', '4', '3', '8', '28'], pista: 'Resta lo que ocupan los cuadrados y repite con la franja que queda.' },
          '44 − 32 = 12; 16 − 12 = 4; y el 4 cabe exacto en 12: MCD 4.')],
      ['Primos entre sí',
        xpMira('dibujo', 'A veces dos números **no comparten nada** más que el uno.', { dib: listas(9, 10), v: { e: 0, t: '9 y 10', r: '' }, alto: 172 }, [
          ['Los divisores de nueve son uno, tres y nueve.', { e: 1 }],
          ['Los de diez son uno, dos, cinco y diez.', { e: 2 }],
          ['Solo coinciden en el uno: su MCD es uno.', { e: 3, r: 'MCD = 1' }],
          ['Dos números así se llaman **primos entre sí**.', { r: 'primos entre sí' }],
          ['Ojo: no hace falta que sean primos. El nueve y el diez son compuestos.', {}],
          ['Si compartieran un divisor mayor que uno, ya no serían primos entre sí.', {}],
          ['Con nueve lápices y diez borradores solo se puede armar una bolsa con todo.', {}],
        ], 'Primos entre sí: su máximo común divisor es 1.'),
        xpHaz('rejilla', 'Toca las parejas de números primos entre sí.',
          { f: 2, c: 2, celda: i => ['4 y 9', '6 y 15', '7 y 12', '12 y 20'][i], meta: [0, 2], cw: 110, ch: 46, pista: 'Si encuentras un número mayor que 1 que divida a los dos, esa pareja no va.' }, '4 y 9, y 7 y 12, solo comparten el 1.')],
      ['Errores comunes',
        errorEn([['MCD(8, 12) = 24', 'es 4'], ['MCD(12, 18) = 2', 'hay mayor: 6'], ['MCD(5, 20) = 20', 'es 5']], 'Tres tropiezos al calcular el máximo común divisor.', [
          ['Primer error: dar un número más grande que los dos de partida.', { m0: 1 }],
          ['Un divisor nunca supera al número: el MCD de ocho y doce es cuatro.', { b0: 1 }],
          ['Segundo error: quedarse con el primer divisor común que aparece.', { m1: 1 }],
          ['El dos sirve, pero el seis también y es mayor.', { b1: 1 }],
          ['Tercer error: tomar el número mayor sin revisar si divide al otro.', { m2: 1 }],
          ['El veinte no cabe en cinco: el máximo común divisor es cinco.', { b2: 1 }],
        ], 'El MCD no pasa del menor de los dos y debe ser el mayor de los comunes.'),
        xpHaz('casillas', 'Halla cada máximo común divisor.',
          { filas: [{ tex: '$\\text{MCD}(10, 25)$', r: '5' }, { tex: '$\\text{MCD}(9, 16)$', r: '1' }, { tex: '$\\text{MCD}(15, 45)$', r: '15' }], fichas: ['5', '1', '15', '50', '3', '45'], pista: 'Prueba si el menor divide al mayor; si no, baja por sus divisores.' },
          '5; 1, porque no comparten nada; y 15, porque divide a 45.')],
      ['Ahora sí, un problema',
        xpHaz('casillas', 'Hay tablas de 80 cm y 120 cm. Se cortan en trozos iguales, lo más largos posible, sin sobrar.',
          { filas: [{ tex: '$\\text{largo de cada trozo}$', r: '40' }, { tex: '$\\text{trozos en total}$', r: '5' }], fichas: ['40', '5', '20', '10', '200'], pista: 'El largo es el mayor divisor común; luego cuenta cuántos salen de cada tabla.' },
          'MCD(80, 120) = 40: salen 2 y 3 trozos, 5 en total.')],
    ], 'El MCD es el trozo más grande que cabe justo en los dos.');
    EXPLORA['ari-divisibilidad-4'].practica = { 'Divisores comunes': ['dv-comunes'], 'El mayor de todos': ['baldosa-mayor', 'dv-bolsas'], 'Con factores primos': ['dv-venn-primos'], 'El atajo de los cuadrados': ['dv-cuadrados-euclides'], 'Primos entre sí': ['dv-primos-entre-si'], 'Errores comunes': ['dv-reparte-trozos'], 'Ahora sí, un problema': ['dv-corta-cinta'] };
  }

  // ============================================================================================= 5 · mínimo común múltiplo
  {
    // Dos cosas que se repiten cada a y cada b minutos, hasta el minuto v.t.
    const ritmos = (v, K) => {
      const X = s => 30 + s * 10;
      return K.t(170, 20, v.t1 || '', 'ta') + [[2, 'campana: cada 2', 'fA'], [3, 'timbre: cada 3', 'fG']].map(([n, et, c], i) => {
        const y = 62 + i * 50;
        return K.t(30, y - 14, et, 's tm', 'start') + K.l(X(0), y, X(28), y, 'lm') + rango(Math.floor(v.t / n) + 1, j => K.c(X(j * n), y, 6, c)).join('');
      }).join('') + rango(5, i => K.t(X(i * 6), 138, i * 6, 's tm')).join('') + K.t(170, 168, v.r || '', 'b');
    };
    // Dos listas de múltiplos; con v.e = 3 se encienden los comunes y con 4 el primero.
    const listas = (a, b, n, m) => (v, K) => {
      const e = R(v.e), A = rango(n, i => a * (i + 1)), B = rango(m, i => b * (i + 1));
      const fila = (l, q, otro, y) => K.t(30, y + 5, `de ${q}`, 's ta', 'start') + l.map((x, i) => { const cx = 90 + (i % 5) * 52, cy = y + Math.floor(i / 5) * 34, com = x % otro === 0, primero = com && !l.slice(0, i).some(z => z % otro === 0); return K.r(cx - 22, cy - 15, 44, 30, e >= 4 && primero ? 'fo' : e >= 3 && com ? 'fg' : 'fc', 8) + K.t(cx, cy + 5, x, 's'); }).join('');
      return K.t(170, 20, v.t || '', 's tm') + (e >= 1 ? fila(A, a, b, 46) : '') + (e >= 2 ? fila(B, b, a, 46 + Math.ceil(n / 5) * 34 + 8) : '') + K.t(170, 186, v.r || '', 'b tg');
    };
    const juntos = (v, K) => {
      const fila = (y, n, ps, f) => K.f(f, K.t(76, y + 5, n, 'b', 'end') + ps.map((q, i) => (q ? K.r(92 + i * 52, y - 17, 44, 34, f >= 1 && n === 'MCM' ? 'fo' : 'fc', 8) + K.t(114 + i * 52, y + 5, q, 'b') : '')).join(''));
      return K.t(170, 20, v.t || '', 'ta') + fila(54, '18 =', [2, 3, 3, 0], 1) + fila(98, '30 =', [2, 3, 0, 5], 1) + fila(146, 'MCM', [v.a >= 1 ? 2 : 0, v.b >= 1 ? 3 : 0, v.b >= 1 ? 3 : 0, v.c >= 1 ? 5 : 0], 1) + K.t(170, 188, v.r || '', 'b tg');
    };
    const balanza = (v, K) => K.t(170, 22, '6 y 10', 'ta') + K.f(v.a, K.r(30, 50, 120, 50, 'fa', 10) + K.t(90, 82, '6 · 10', 'b') + K.t(90, 128, 'los números', 's tm')) + K.f(v.b, K.r(190, 50, 120, 50, 'fg', 10) + K.t(250, 82, '2 · 30', 'b') + K.t(250, 128, 'MCD · MCM', 's tm')) + K.f(v.c, K.t(170, 82, '=', 'B to')) + K.t(170, 168, v.r || '', 'b tg');
    const preguntas = (v, K) => K.f(v.a, K.r(14, 24, 150, 118, 'fa', 12) + K.t(89, 52, 'PARTIR', 'b') + K.t(89, 82, 'cortar', 's') + K.t(89, 104, 'repartir en grupos', 's') + K.t(89, 130, 'MCD', 'b ta')) + K.f(v.b, K.r(176, 24, 150, 118, 'fg', 12) + K.t(251, 52, 'JUNTAR', 'b') + K.t(251, 82, 'volver a coincidir', 's') + K.t(251, 104, 'emparejar alturas', 's') + K.t(251, 130, 'MCM', 'b tg')) + K.t(170, 172, v.r || '', 'ta');
    xpLec('ari-divisibilidad-5', [
      ['Desde cero: cosas que se repiten',
        xpMira('dibujo', 'Muchas cosas **se repiten** cada cierto tiempo: el bus, el semáforo, una alarma.', { dib: ritmos, v: { t: 0, t1: '', r: '' }, alto: 182 }, [
          ['Una campana suena cada dos minutos y un timbre cada tres.', { t1: 'dos ritmos' }],
          ['Un ritmo es algo que se repite cada cierta cantidad de tiempo, siempre igual.', {}],
          ['Los dos suenan juntos en el minuto cero, cuando empiezan.', { r: 'salen juntos' }],
          ['La campana vuelve en los minutos dos, cuatro y seis. El timbre, en tres y seis.', { t: 6, r: '' }],
          ['En el minuto seis suenan a la vez. Eso es **coincidir**.', { r: 'coinciden en 6' }],
          ['Siguen cada uno a su paso y vuelven a juntarse en el doce.', { t: 12, r: 'otra vez en 12' }],
          ['Y después en el dieciocho y en el veinticuatro: cada seis minutos.', { t: 24, r: '6, 12, 18, 24' }],
        ], 'Dos ritmos que salen juntos vuelven a coincidir cada cierto tiempo.'),
        xpHaz('dibujo', 'Un faro enciende cada 4 s y otro cada 5 s. Busca la primera vez que coinciden después de salir.',
          { dib: (v, K) => { const X = s => 30 + s * 11.6, t = R(v.t); return K.t(170, 20, `segundo ${t}`, 'ta') + [[4, 'cada 4 s', 'fA'], [5, 'cada 5 s', 'fG']].map(([n, et, c], i) => { const y = 62 + i * 50; return K.t(30, y - 14, et, 's tm', 'start') + K.l(30, y, X(24), y, 'lm') + rango(Math.floor(t / n), j => K.c(X((j + 1) * n), y, 6, c)).join(''); }).join(''); },
            v: { t: 1 }, cumple: v => v.t === 20, sol: { t: 20 }, alto: 200, manijas: [{ k: 't', min: 1, max: 24, paso: 1, et: 'tiempo' }],
            pista: 'El segundo debe estar en la tabla de los dos faros.',
            dice: v => (v.t % 4 || v.t % 5 ? 'En ese segundo no encienden los dos.' : 'Encienden los dos a la vez.') }, 'El 20 es el primero que está en las dos listas.')],
      ['Múltiplos comunes',
        xpMira('dibujo', 'Los momentos de cada ritmo son sus **múltiplos**.', { dib: listas(6, 10, 10, 6), v: { e: 0, t: '', r: '' }, alto: 200 }, [
          ['Algo que pasa cada seis minutos ocurre en los múltiplos de seis.', { t: 'dos listas' }],
          ['Son seis, doce, dieciocho, veinticuatro, treinta y así, sin final.', { e: 1 }],
          ['Algo cada diez minutos ocurre en diez, veinte, treinta, cuarenta y siguen.', { e: 2 }],
          ['Los que aparecen en las dos listas son los **múltiplos comunes**.', { e: 3, r: '30 y 60' }],
          ['Después vendrán noventa, ciento veinte y muchos más.', { r: '30, 60, 90 …' }],
          ['Como las listas no terminan, los múltiplos comunes son infinitos.', {}],
        ], 'Múltiplo común: está en la lista de los dos números.'),
        xpHaz('rejilla', 'Toca los múltiplos comunes de 5 y 7.',
          { f: 1, c: 6, celda: i => [14, 35, 50, 70, 85, 105][i], meta: [1, 3, 5], cw: 52, ch: 46, pista: 'Cada número marcado debe repartirse exacto entre 5 y también entre 7.' }, '35, 70 y 105 son de las dos tablas.')],
      ['El mínimo común múltiplo',
        xpMira('dibujo', 'Entre todos los comunes, hay uno que llega **primero**.', { dib: listas(12, 9, 5, 5), v: { e: 0, t: '12 y 9', r: '' }, alto: 200 }, [
          ['Se llama **mínimo común múltiplo** y se escribe MCM. Mínimo es el menor.', {}],
          ['Para hallarlo recorremos los múltiplos del mayor, que avanzan más rápido.', { e: 1 }],
          ['Miramos los de nueve: nueve, dieciocho, veintisiete, treinta y seis.', { e: 2 }],
          ['El doce y el veinticuatro no están en la lista del nueve. El treinta y seis sí.', { e: 3, r: '36 es común' }],
          ['Es el primero que comparten: el MCM de doce y nueve es treinta y seis.', { e: 4, r: 'MCM = 36' }],
          ['El cero está en todas las listas, pero no se cuenta: ahí apenas empiezan.', {}],
          ['Probar con los múltiplos del mayor ahorra pasos, porque esa lista avanza rápido.', {}],
        ], 'MCM: el menor múltiplo común mayor que cero.'),
        xpHaz('casillas', 'Recorre los múltiplos de 15 hasta hallar el primero que también sea de 6.',
          { filas: [{ tex: '$\\text{MCM}(6, 15)$', r: '30' }, { tex: '$\\text{vueltas de } 6$', r: '5' }, { tex: '$\\text{vueltas de } 15$', r: '2' }], fichas: ['30', '5', '2', '90', '15', '3'], pista: 'Escribe 15, 30, 45… y pregunta cuál se reparte exacto entre 6.' },
          '30 es el primero: 5 veces 6 y 2 veces 15.')],
      ['Con factores primos',
        xpMira('dibujo', 'También sale con **ladrillos**: el MCM debe contener a los dos números.', { dib: juntos, v: { t: '', a: 0, b: 0, c: 0, r: '' }, alto: 200 }, [
          ['Dieciocho es dos por tres por tres; treinta es dos por tres por cinco.', { t: '18 y 30' }],
          ['Los dos usan un dos: en el MCM basta con uno.', { a: 1 }],
          ['Del tres tomamos dos ladrillos, la mayor cantidad que alguno necesita.', { b: 1 }],
          ['El cinco solo lo pide el treinta, pero también tiene que entrar.', { c: 1 }],
          ['Queda dos por tres por tres por cinco: noventa.', { r: 'MCM = 90' }],
          ['Para el MCD se toma, en cambio, lo que se repite en ambos: dos por tres.', { r: 'MCD = 6' }],
          ['Noventa se reparte exacto entre dieciocho y también entre treinta: está comprobado.', {}],
        ], 'MCM: cada primo, la mayor cantidad de veces. MCD: solo lo que se empareja.'),
        xpHaz('casillas', 'Se sabe que 8 = 2 · 2 · 2 y que 20 = 2 · 2 · 5. Completa.',
          { filas: [{ tex: '$\\text{doses que lleva el MCM}$', r: '3' }, { tex: '$\\text{MCM}$', r: '40' }, { tex: '$\\text{MCD}$', r: '4' }], fichas: ['3', '40', '4', '2', '160', '5'], pista: 'Para el MCM toma los doses del que más tiene y agrega el primo que falte.' },
          'MCM = 2 · 2 · 2 · 5 = 40 y MCD = 2 · 2 = 4.')],
      ['El MCD y el MCM juntos',
        xpMira('dibujo', 'El MCD y el MCM tienen una **relación** que ahorra trabajo.', { dib: balanza, v: { a: 0, b: 0, c: 0, r: '' }, alto: 182 }, [
          ['Tomemos seis y diez. Su MCD es dos y su MCM es treinta.', {}],
          ['Multipliquemos los dos números: seis por diez es sesenta.', { a: 1 }],
          ['Ahora el MCD por el MCM: dos por treinta, también sesenta.', { b: 1 }],
          ['Los dos productos son iguales. Pasa con cualquier pareja de números.', { c: 1, r: '60 = 60' }],
          ['La razón: entre el MCD y el MCM se reparten todos los ladrillos de ambos.', {}],
          ['Con nueve y doce, de MCD tres: el MCM es ciento ocho entre tres.', { r: '108 ÷ 3 = 36' }],
          ['La relación también sirve para comprobar: si los productos no coinciden, hay un error.', {}],
        ], 'Un número por el otro es igual al MCD por el MCM.'),
        xpHaz('casillas', 'El MCD de 14 y 21 es 7. Usa la relación.',
          { filas: [{ tex: '$14 \\cdot 21$', r: '294' }, { tex: '$\\text{MCM}$', r: '42' }], fichas: ['294', '42', '35', '147', '2058'], pista: 'Primero multiplica los dos números; después divide entre el MCD.' },
          '294 ÷ 7 = 42.')],
      ['¿Cuál de los dos?',
        xpMira('dibujo', 'Antes de calcular, hay que decidir: ¿**partir** o **juntar**?', { dib: preguntas, v: { a: 0, b: 0, r: '' }, alto: 184 }, [
          ['Pregúntate si la respuesta es un pedazo de los datos o un encuentro.', { r: '¿pedazo o encuentro?' }],
          ['Cortar, repartir en grupos iguales o buscar la baldosa más grande es partir.', { a: 1 }],
          ['Partir pide el MCD, que nunca pasa del menor de los números.', { r: 'MCD: pequeño' }],
          ['Coincidir otra vez o igualar dos pilas de cajas es juntar.', { b: 1, r: '' }],
          ['Juntar pide el MCM, que nunca es menor que el mayor de los números.', { r: 'MCM: grande' }],
          ['Si dos buses salen juntos y preguntan cuándo vuelven a hacerlo: MCM.', { r: 'buses: MCM' }],
        ], 'Partir o repartir: MCD. Volver a coincidir: MCM.'),
        xpHaz('fichas', 'Decide qué se calcula en cada situación.',
          { slots: [{ x: 90, y: 70, w: 160, h: 84, n: 2, et: 'con MCD', ey: -50 }, { x: 254, y: 70, w: 160, h: 84, n: 2, et: 'con MCM', ey: -50 }], fichas: ['cortar', 'coincidir', 'repartir', 'emparejar'], meta: [['cortar', 'repartir'], ['coincidir', 'emparejar']], alto: 122, pista: 'Emparejar quiere decir lograr que dos torres de cajas queden igual de altas.' },
          'Cortar y repartir parten; coincidir y emparejar juntan.')],
      ['Errores comunes',
        errorEn([['MCM(10, 12) = 120', 'es 60'], ['MCM(3, 7) = 0', 'es 21'], ['MCM(4, 8) = 32', 'es 8']], 'Tres tropiezos con el mínimo común múltiplo.', [
          ['Primer error: multiplicar siempre los dos números y quedarse ahí.', { m0: 1 }],
          ['El sesenta ya está en las dos listas y es menor.', { b0: 1 }],
          ['Segundo error: contestar cero porque está en las dos listas.', { m1: 1 }],
          ['El cero no cuenta: el MCM de tres y siete es veintiuno.', { b1: 1 }],
          ['Tercer error: olvidar que el mayor puede ser ya la respuesta.', { m2: 1 }],
          ['Como ocho es múltiplo de cuatro, el MCM es ocho.', { b2: 1 }],
        ], 'Busca el primero común mayor que cero; a veces es el número mayor.'),
        xpHaz('casillas', 'Halla cada mínimo común múltiplo.',
          { filas: [{ tex: '$\\text{MCM}(9, 15)$', r: '45' }, { tex: '$\\text{MCM}(5, 7)$', r: '35' }, { tex: '$\\text{MCM}(8, 16)$', r: '16' }], fichas: ['45', '35', '16', '135', '12', '128'], pista: 'Recorre los múltiplos del mayor y detente en el primero que sirva.' },
          '45; 35, porque no comparten primos; y 16, que ya es múltiplo de 8.')],
      ['Ahora sí, un problema',
        xpHaz('casillas', 'Ana va a nadar cada 8 días y Luis cada 10. Hoy se encontraron. ¿Cuándo vuelven a verse?',
          { filas: [{ tex: '$\\text{días que pasan}$', r: '40' }, { tex: '$\\text{veces que va Ana}$', r: '5' }, { tex: '$\\text{veces que va Luis}$', r: '4' }], fichas: ['40', '5', '4', '80', '18', '2'], pista: 'Es un encuentro: busca el primer número que está en las dos listas.' },
          'MCM(8, 10) = 40: Ana va 5 veces más y Luis, 4.')],
    ], 'El MCM es el primer encuentro; el MCD, el trozo más grande.');
    EXPLORA['ari-divisibilidad-5'].practica = { 'Múltiplos comunes': ['saltos-cada-una', 'dv-multiplos-comunes'], 'El mínimo común múltiplo': ['dv-engranajes'], 'Con factores primos': ['exponentes-mcd'], 'El MCD y el MCM juntos': ['dv-balanza-mcm'], '¿Cuál de los dos?': ['dv-calendario', 'hora-del-cruce'], 'Ahora sí, un problema': ['dv-luces-juntas'] };
  }
}
;
//#archivo js/explora-ari-signos.js
// Aritmética · mundo «Números con Signo» (spec 2026-12-01-aritmetica-mundos): la explicación de cada lección, desde casi cero
// y mezclada con los ejercicios (`practica`). Ejemplos propios, que no son los de los ejercicios ni los del gimnasio.
{
  const R = Math.round;
  const clip = x => Math.max(0, Math.min(1, x));
  const entre = (x, a, b) => Math.max(a, Math.min(b, x));
  // Recta de −8 a 8 a la altura y: un entero cada 18 puntos.
  const X = n => 170 + n * 18;
  const regla = (K, y) => {
    let h = K.l(18, y, 322, y, 'lm');
    for (let t = -8; t <= 8; t++) h += K.l(X(t), y - (t ? 4 : 8), X(t), y + (t ? 4 : 8), t ? 'lm' : 'la gr') + K.t(X(t), y + 24, K.sig(t), t ? 's tm' : 's ta');
    return h;
  };
  // Cuadro de errores: a la izquierda lo que se escribe mal y a la derecha lo correcto. pares: [[mal, bien], …]; v { f0, f1… }
  const errores = pares => (v, K) => K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to') + pares.map(([m, b], i) => {
    const y = 56 + i * 42;
    return K.f(v[`f${i}`], K.r(12, y - 22, 154, 34, 'ff', 8) + K.t(89, y, m) + K.l(40, y - 5, 138, y - 5, 'lf') + K.r(174, y - 22, 154, 34, 'fo', 8) + K.t(251, y, b));
  }).join('');
  const SIN = { f0: 0, f1: 0, f2: 0, f3: 0 };

  // ====================================================================================== lección 1 · orden y distancia
  const termometro = (v, K) => {
    const Y = t => 100 - t * 13;
    let h = K.r(62, 12, 16, 176, 'fc', 8) + K.c(70, 192, 13, v.t < -0.05 ? 'fF' : 'fA') + K.r(66, Y(v.t), 8, 184 - Y(v.t), v.t < -0.05 ? 'fF' : 'fA', 4);
    for (let t = -6; t <= 6; t += 2) h += K.l(56, Y(t), 62, Y(t), 'lm') + K.t(48, Y(t) + 4, K.sig(t), t ? 's tm' : 's ta', 'end');
    return h + K.l(78, Y(0), 104, Y(0), 'la gr') + K.t(122, Y(0) + 4, 'cero', 's ta') + K.t(238, 58, v.a, 'ta') + K.t(238, 100, v.b, 'tg') + K.t(238, 142, v.c, 's tm');
  };
  const mar = (v, K) => {
    const Y = n => 92 - n * 12;
    let h = K.r(10, Y(0), 190, 76, 'fa', 6) + K.l(10, Y(0), 200, Y(0), 'la gr') + K.t(214, Y(0) + 5, '0', 'ta');
    h += K.f(v.vg, K.l(60, Y(0), 60, Y(v.g), 'lg d') + K.p([[60, Y(v.g) - 12], [72, Y(v.g)], [60, Y(v.g) + 10], [48, Y(v.g)]], 'fg') + K.t(90, Y(v.g) + 5, K.sig(R(v.g)), 'tg'));
    h += K.f(v.vs, K.l(132, Y(0), 132, Y(v.s), 'lf d') + K.r(112, Y(v.s) - 8, 40, 16, 'ff', 8) + K.t(176, Y(v.s) + 5, K.sig(R(v.s)), 'tf'));
    h += K.t(274, 44, v.a, 's tg') + K.t(274, 130, v.b, 's tf') + K.t(274, 160, v.c, 's ta');
    return h + K.f(v.m, K.r(14, 178, 150, 28, 'fo', 8) + K.t(89, 197, 'tienes 10: +10', 's') + K.r(176, 178, 150, 28, 'ff', 8) + K.t(251, 197, 'debes 10: −10', 's'));
  };
  const hundido = (v, K) => {
    const Y = n => 100 - n * 16;
    let h = K.r(76, Y(0), 190, 80, 'fa', 6) + K.l(76, Y(-5), 76, Y(5), 'lm');
    for (let n = -5; n <= 5; n++) h += K.l(72, Y(n), 80, Y(n), n ? 'lm' : 'la gr') + K.t(60, Y(n) + 4, K.sig(n), n ? 's tm' : 's ta', 'end');
    return h + K.l(80, Y(0), 266, Y(0), 'la gr') + K.t(296, Y(0) + 4, 'mar', 's ta') + K.l(170, Y(0), 170, Y(v.p), 'lg d');
  };
  const compara = (v, K) => {
    const p = (n, c, t) => K.c(X(n), 100, 8, c) + K.t(X(n), 76, K.sig(R(n)), t);
    return regla(K, 100) + p(v.x, 'fa', 'b ta') + p(v.y, 'fg', 'b tg') + K.t(170, 34, v.a, 'b') + K.t(170, 160, v.b, 's tm');
  };
  const reflejo = (v, K) => {
    const Z = n => 170 + n * 20, m = v.x * (1 - 2 * clip(v.m));
    let h = K.l(18, 96, 322, 96, 'lm');
    for (let t = -7; t <= 7; t++) h += K.l(Z(t), t ? 92 : 88, Z(t), t ? 100 : 104, t ? 'lm' : 'la gr') + K.t(Z(t), 120, K.sig(t), t ? 's tm' : 's ta');
    h += K.l(170, 40, 170, 86, 'la d') + K.t(170, 30, 'espejo', 's tm') + K.c(Z(v.x), 96, 8, 'fa') + K.t(Z(v.x), 72, K.sig(R(v.x)), 'b ta');
    h += K.f(clip(v.m), K.c(Z(m), 96, 8, 'fg')) + K.f(clip(v.m * 3 - 2), K.t(Z(m), 72, K.sig(R(m)), 'b tg'));
    return h + K.t(170, 160, v.a, 'b');
  };
  const cintaCero = (v, K) => {
    const Z = n => 170 + n * 20, n = R(Math.abs(v.x));
    let h = K.l(18, 90, 322, 90, 'lm');
    for (let t = -7; t <= 7; t++) h += K.l(Z(t), t ? 86 : 82, Z(t), t ? 94 : 98, t ? 'lm' : 'la gr') + K.t(Z(t), 114, K.sig(t), t ? 's tm' : 's ta');
    h += K.r(Z(Math.min(0, v.x)), 64, Math.abs(Z(v.x) - 170), 11, 'fA', 2) + K.c(Z(v.x), 90, 8, 'fg');
    return h + K.t(170, 40, `${n} ${n === 1 ? 'paso' : 'pasos'} desde el 0`, 'ta') + K.t(170, 148, v.a, 'b') + K.t(170, 172, v.b, 'b tg');
  };
  const tramo = (v, K) => {
    const dir = Math.sign(v.b - v.a) || 1, k = Math.floor(v.n + 0.001);
    let h = regla(K, 96);
    for (let i = 0; i < v.n - 0.02; i++) {
      const g = clip(v.n - i), c = X(v.a + dir * (i + 0.5));
      h += K.arc(c, 96, 9, dir > 0 ? 180 : 0, dir > 0 ? 180 - 180 * g : 180 * g, i % 2 ? 'lg gr' : 'la gr');
    }
    h += K.c(X(v.a), 96, 7, 'fa') + K.c(X(v.b), 96, 7, 'fg') + K.t(X(v.a), 70, K.sig(R(v.a)), 'b ta') + K.t(X(v.b), 70, K.sig(R(v.b)), 'b tg');
    return h + K.t(170, 30, k ? `${k} ${k === 1 ? 'paso' : 'pasos'}` : '¿cuántos pasos?', 'b') + K.t(170, 160, v.t, 'ta');
  };
  const dosLados = (v, K) => {
    let h = regla(K, 100) + K.c(X(v.c), 100, 8, 'fn') + K.t(X(v.c), 52, `parte de ${K.sig(R(v.c))}`, 's');
    h += K.ar(X(v.c), 74, X(v.c + v.d * v.rd), 74, 'la gr') + K.f(v.rd, K.c(X(v.c + v.d * v.rd), 100, 6, 'fA'));
    h += K.ar(X(v.c), 84, X(v.c - v.d * v.ri), 84, 'lg gr') + K.f(v.ri, K.c(X(v.c - v.d * v.ri), 100, 6, 'fg'));
    return h + K.t(170, 26, `a ${R(v.d)} pasos`, 'ta') + K.t(170, 160, v.t, 'b');
  };

  xpLec('ari-signos-1', [
    ['Desde cero: bajo cero',
      xpMira('dibujo', 'Empecemos desde cero. ¿Qué quiere decir un número con **signo menos**? Mira un termómetro.', { dib: termometro, v: { t: 0, a: '', b: '', c: '' }, alto: 212 }, [
        ['Un termómetro dice qué tan caliente o frío está algo, en grados.', { t: 4, a: 'se mide en grados' }],
        ['El cero es una marca especial: allí el agua empieza a congelarse.', { t: 0, b: '0: el agua se hiela' }],
        ['Por encima del cero contamos como siempre: 1, 2, 3 grados.', { t: 3, a: 'arriba: 1, 2, 3', b: '' }],
        ['Si hace todavía más frío que cero, seguimos contando hacia abajo.', { t: -4, a: 'debajo del cero', b: '¿cómo se escribe?' }],
        ['Cuatro grados bajo cero se escribe −4 y se lee «menos cuatro».', { b: '−4: menos cuatro' }],
        ['Aquí el signo menos no es una resta: dice de qué lado del cero está.', { c: 'el signo dice el lado' }],
      ], 'Un número negativo, como −4, está debajo del cero; uno positivo, como 4, está encima.'),
      xpHaz('casillas', 'Escribe cada temperatura como un número.',
        { filas: [{ tex: '$\\text{5 bajo cero}$', r: '−5' }, { tex: '$\\text{7 sobre cero}$', r: '7' }], fichas: ['−5', '5', '7', '−7'], pista: 'Lo que está bajo cero lleva el signo menos.' },
        'Bajo cero: con signo menos. Sobre cero: sin signo, o con +.')],
    ['Arriba y abajo del cero',
      xpMira('dibujo', 'El cero no vive solo en el termómetro. Sirve de **punto de partida** para muchas cosas.', { dib: mar, v: { g: 0, s: 0, vg: 0, vs: 0, m: 0, a: '', b: '', c: '' }, alto: 212 }, [
        ['La orilla del mar es un punto de partida: allí ponemos el 0.', { c: 'el mar es el 0' }],
        ['Una cometa vuela 4 metros sobre el mar. Se escribe 4, o también +4.', { g: 4, vg: 1, a: 'cometa: +4', c: '' }],
        ['Un buzo nada 6 metros bajo el mar. Se escribe −6.', { s: -6, vs: 1, b: 'buzo: −6' }],
        ['Los dos se alejaron del 0, pero en sentidos contrarios.', { c: 'sentidos opuestos' }],
        ['Con la plata es igual: tener 10 mil es +10 y deber 10 mil es −10.', { m: 1, c: '' }],
        ['En un edificio, el segundo sótano es el piso −2: está bajo la calle.', { c: 'sótano 2: −2' }],
      ], 'Antes de escribir el signo, pregunta de qué lado del cero está la cosa.'),
      xpHaz('dibujo', 'Arrastra el punto hasta **3 metros bajo el mar**.', { dib: hundido, v: { p: 0 }, alto: 200,
        manijas: [{ k: 'p', min: -5, max: 5, paso: 1, en: v => [170, 100 - v.p * 16], de: (x, y) => (100 - y) / 16, rot: v => String(v.p).replace('-', '−') }],
        metas: { p: -3 }, lee: v => `$${v.p}$`, pista: 'Debajo del mar los números llevan signo menos: una marca es un metro.' },
        'Tres metros bajo el mar se escribe −3.')],
    ['La recta de los enteros',
      xpMira('recta', 'Acostemos el termómetro: queda la **recta numérica**, el mapa de todos estos números.', { modo: 'llegar', min: -8, max: 8, desde: 0 }, [
        ['La recta numérica es una línea con marcas separadas siempre igual.', { de: 0, a: 0 }],
        ['A la derecha del 0 van 1, 2, 3 y los demás números positivos.', { de: 0, a: 3, zona: 'pos' }],
        ['A la izquierda van −1, −2, −3: son los números negativos.', { de: 0, a: -3, zona: 'neg' }],
        ['Para ubicar el −4, parte del 0 y da cuatro pasos a la izquierda.', { de: 0, a: -4, marcas: [-4], ms: 1800 }],
        ['El 0 no es positivo ni negativo: es la frontera entre los dos lados.', { de: -4, a: 0, zona: 'ambas', marcas: [0] }],
        ['Los positivos, los negativos y el cero juntos se llaman números enteros.', { de: 0, a: 0, zona: 'ambas' }],
      ], 'Positivos a la derecha del 0, negativos a la izquierda: todos ellos son enteros.'),
      xpHaz('recta', 'Lleva la ficha desde el 0 hasta el número **−7**.', { modo: 'llegar', min: -8, max: 8, desde: 0, meta: -7, pista: 'El signo dice hacia dónde y el número, cuántos pasos.' },
        'Siete pasos a la izquierda del 0: ahí vive el −7.')],
    ['Quién es menor',
      xpMira('dibujo', 'Con negativos, el número «más grande» a la vista no siempre es el **mayor**. Vamos despacio.', { dib: compara, v: { x: -6, y: 2, a: '', b: '' }, alto: 176 }, [
        ['Comparar dos números es decir cuál es menor, es decir, cuál va más abajo.', { b: 'menor: más abajo' }],
        ['El signo < se lee «es menor que» y su punta señala al más pequeño.', { a: '< es «menor que»' }],
        ['En la recta siempre es menor el que está más a la izquierda.', { b: 'izquierda: menor' }],
        ['Aquí −6 está a la izquierda de 2, entonces −6 < 2.', { a: '−6 < 2' }],
        ['Ahora −6 y −1. Otra vez gana la izquierda: −6 < −1.', { y: -1, a: '−6 < −1' }],
        ['Piensa en el frío: 6 bajo cero es más frío que 1 bajo cero.', { b: 'más frío: menor' }],
        ['El signo > dice lo contrario: −1 > −6 se lee «−1 es mayor que −6».', { a: '−1 > −6' }],
      ], 'Menor es el que queda más a la izquierda, aunque su cifra parezca grande.'),
      xpHaz('casillas', 'Pon el **menor** de cada pareja.',
        { filas: [{ tex: '$\\text{entre } -4 \\text{ y } -8$', r: '−8' }, { tex: '$\\text{entre } -1 \\text{ y } 0$', r: '−1' }], fichas: ['−4', '−8', '−1', '0'], pista: 'Imagina la recta y busca cuál queda más a la izquierda.' },
        'Entre dos negativos es menor el que está más lejos del 0.')],
    ['El opuesto',
      xpMira('dibujo', 'Cada número tiene una pareja al otro lado del cero. Se llama su **opuesto**.', { dib: reflejo, v: { x: 4, m: 0, a: '' }, alto: 176 }, [
        ['El opuesto de un número es su reflejo en un espejo puesto en el 0.', { m: 0 }],
        ['El 4 está 4 pasos a la derecha; su reflejo, 4 pasos a la izquierda.', { m: 1 }],
        ['Por eso el opuesto de 4 es −4. La distancia al 0 es la misma.', { a: 'opuesto de 4: −4' }],
        ['Funciona en los dos sentidos: el opuesto de −4 es 4.', { x: -4, a: 'opuesto de −4: 4' }],
        ['Un menos delante de un paréntesis pide el opuesto: −(−4) = 4.', { a: '−(−4) = 4' }],
        ['Con varios menos hay un reflejo por cada uno, de adentro hacia afuera.', { x: 2, m: 0, a: '−(−(−2))' }],
        ['El 2 pasa a −2, luego a 2 y por último a −2: −(−(−2)) = −2.', { m: 1, a: '−(−(−2)) = −2' }],
      ], 'El opuesto cambia de lado sin cambiar la distancia al 0.'),
      xpHaz('recta', 'Mueve tu ficha hasta que su **reflejo** caiga en el **3**.', { modo: 'espejo', min: -8, max: 8, desde: 0, meta: 3, pista: 'El reflejo queda a la misma distancia del 0, en el otro lado.' },
        'La ficha en −3 tiene su opuesto en 3.')],
    ['El valor absoluto',
      xpMira('dibujo', 'A veces solo importa **qué tan lejos** del cero está un número, sin decir de qué lado.', { dib: cintaCero, v: { x: 0, a: '', b: '' }, alto: 188 }, [
        ['El valor absoluto de un número es su distancia al 0, contada en pasos.', { a: 'distancia al 0' }],
        ['Del 0 al −4 hay 4 pasos, hacia la izquierda.', { x: -4 }],
        ['Se escribe con dos rayitas: |−4| = 4, «valor absoluto de menos 4».', { a: '|−4| = 4' }],
        ['Del 0 al 4 también hay 4 pasos, así que |4| = 4.', { x: 4, b: '|4| = 4' }],
        ['Una distancia no puede ser negativa: el resultado nunca lleva menos.', { a: 'nunca es negativo', b: '' }],
        ['El 0 no está lejos de sí mismo: |0| = 0.', { x: 0, a: '|0| = 0' }],
        ['Dos números opuestos tienen el mismo valor absoluto.', { x: -4, a: '|−4| = |4|' }],
      ], 'El valor absoluto cuenta pasos hasta el 0: por eso no es negativo.'),
      xpHaz('casillas', 'Pon el valor absoluto de cada número.',
        { filas: [{ tex: '$|{-9}|$', r: '9' }, { tex: '$|6|$', r: '6' }], fichas: ['9', '−9', '6', '−6'], pista: 'Cuenta los pasos hasta el 0: una distancia no lleva menos.' },
        'Nueve pasos y seis pasos: las distancias son positivas.')],
    ['La distancia entre dos números',
      xpMira('dibujo', '¿Y la distancia entre dos números que no son el cero? Se **cuentan los pasos** de uno a otro.', { dib: tramo, v: { a: -3, b: 4, n: 0, t: '' }, alto: 176 }, [
        ['La distancia entre dos números es cuántos pasos hay de uno al otro.', { t: 'de −3 a 4' }],
        ['Primero de −3 hasta el 0: se dan 3 pasos.', { n: 3, t: '3 pasos hasta el 0' }],
        ['Del 0 hasta el 4 son 4 pasos más: en total, 7.', { n: 7, t: '3 + 4 = 7' }],
        ['Ahora dos negativos, −8 y −3. Se cuentan solo los pasos entre ellos.', { a: -8, b: -3, n: 0, t: 'del mismo lado' }],
        ['De −8 a −3 hay 5 pasos, aunque ninguno cruza el cero.', { n: 5, t: '8 − 3 = 5' }],
        ['En lados distintos las partes se suman; en el mismo lado, se restan.', { t: 'mira de qué lado están' }],
      ], 'La distancia entre dos números se cuenta paso a paso y siempre es positiva.'),
      xpHaz('recta', 'Arrastra hasta el punto que está **8 pasos** a la derecha de **−5**.', { modo: 'distancia', min: -8, max: 8, ancla: -5, desde: -5, meta: 3, pista: 'Cuenta primero hasta el 0 y luego lo que falta.' },
        'De −5 al 0 hay 5 pasos y faltan 3: llegas al 3.'),
      xpMira('dibujo', 'Una pista de distancia no dice el **lado**. Veamos qué pasa y cómo se resuelve con dos pistas.', { dib: dosLados, v: { c: 1, d: 4, rd: 0, ri: 0, t: '' }, alto: 176 }, [
        ['Si solo sabes la distancia a un punto, hay dos lugares posibles.', { t: 'a 4 pasos de 1' }],
        ['Cuatro pasos a la derecha de 1 está el 5.', { rd: 1, t: 'derecha: 5' }],
        ['Y cuatro pasos a la izquierda de 1 está el −3. Los dos sirven.', { ri: 1, t: '−3  o  5' }],
        ['Otra pista: a 2 pasos de −5 pueden estar el −7 o el −3.', { c: -5, d: 2, t: '−7  o  −3' }],
        ['El lugar que cumple las dos pistas es el que se repite: −3.', { t: 'se repite el −3' }],
      ], 'Una distancia deja dos lugares; una segunda distancia permite elegir uno.'),
      xpHaz('recta', 'Toca los **dos** números que están a **6 pasos** del **−2**.', { modo: 'dos', min: -8, max: 8, ancla: -2, dist: 6, metas: [-8, 4], pista: 'Cuenta hacia la derecha y después hacia la izquierda.' },
        'Seis pasos desde −2 llevan a −8 o a 4.')],
    ['Errores comunes',
      xpMira('dibujo', 'Antes del problema, cuatro tropiezos muy comunes. Míralos para **no caer** en ellos.', { dib: errores([['−8 > −2', '−8 < −2'], ['|−4| = −4', '|−4| = 4'], ['−(−6) = −6', '−(−6) = 6'], ['de −3 a 4: 1', 'de −3 a 4: 7']]), v: { ...SIN }, alto: 200 }, [
        ['Primer error: creer que −8 es mayor que −2 porque 8 supera a 2.', { f0: 1 }],
        ['En la recta, −8 está más a la izquierda: es el menor.', {}],
        ['Segundo error: dejar un menos en el resultado de un valor absoluto.', { f1: 1 }],
        ['Tercero: olvidar que dos menos seguidos son dos vueltas.', { f2: 1 }],
        ['Cuarto: restar 4 menos 3 cuando los números están en lados distintos.', { f3: 1 }],
        ['Ojo con −|3|: primero la distancia, 3, y después su opuesto, −3.', {}],
      ], 'Mira la recta antes de decidir: te dice el orden, el lado y la distancia.'),
      xpHaz('casillas', 'Calcula mirando bien dónde está cada signo.',
        { filas: [{ tex: '$-(-12)$', r: '12' }, { tex: '$|{-15}|$', r: '15' }, { tex: '$-|3|$', r: '−3' }], fichas: ['12', '−12', '15', '−15', '−3', '3'], pista: 'Resuelve de adentro hacia afuera: primero el paréntesis o las rayitas.' },
        'Las rayitas dan una distancia; un menos de afuera pide después el opuesto.')],
    ['Ahora sí, un problema',
      xpHaz('recta', 'En una carretera recta, un paradero está en el kilómetro **−1**. Toca los dos puntos que quedan a **6 km** de él.', { modo: 'dos', min: -8, max: 8, ancla: -1, dist: 6, metas: [-7, 5], pista: 'Desde el paradero se puede avanzar hacia cualquiera de los dos lados.' },
        'Desde −1, seis kilómetros llevan a −7 o a 5.')],
  ], 'El signo dice el lado del cero y el valor absoluto, la distancia. Más a la izquierda, menor.');
  EXPLORA['ari-signos-1'].practica = { 'Arriba y abajo del cero': ['sg-altura'], 'La recta de los enteros': ['recta-muda'], 'Quién es menor': ['sg-orden'], 'El opuesto': ['sg-espejo'], 'El valor absoluto': ['sg-gemelos'], 'La distancia entre dos números': ['sg-pasos-entre', 'dos-radares'], 'Ahora sí, un problema': ['sg-sonar'] };

  // ======================================================================================= lección 2 · sumar y restar
  // Fichas: redondas (+1) arriba y cuadradas (−1) abajo; las primeras v.par parejas se cancelan.
  const parejas = (v, K) => {
    const a = R(v.a), d = R(v.d), k = Math.min(a, d, R(v.par)), x = i => 26 + i * 36;
    let h = '';
    for (let i = 0; i < a; i++) h += K.f(i < k ? 0.25 : 1, K.c(x(i), 58, 15, 'fa') + K.t(x(i), 63, '+1', 's'));
    for (let i = 0; i < d; i++) h += K.f(i < k ? 0.25 : 1, K.r(x(i) - 15, 90, 30, 30, 'ff', 6) + K.t(x(i), 110, '−1', 's'));
    for (let i = 0; i < k; i++) h += K.l(x(i), 73, x(i), 90, 'lg gr');
    return h + K.t(170, 24, v.t, 'ta') + K.t(170, 160, v.r, 'b');
  };
  const paseo = (v, K) => regla(K, 110) + K.c(X(v.de), 110, 6, 'fg') + K.l(X(v.de), 80, X(v.de), 104, 'lg d')
    + K.ar(X(v.de), 80, X(v.x), 80, v.x < v.de - 0.05 ? 'lf gr' : 'la gr') + K.c(X(v.x), 110, 8, 'fa') + K.t(170, 40, v.r, 'b');
  const meta = (v, K) => {
    const x = v.de + (v.a - v.de) * clip(v.n);
    return regla(K, 110) + K.c(X(v.de), 110, 6, 'fa') + K.c(X(v.a), 110, 11, 'fn') + K.t(X(v.de), 66, 'sale', 's ta') + K.t(X(v.a), 66, 'meta', 's tg')
      + K.ar(X(v.de), 84, X(x), 84, v.a < v.de ? 'lf gr' : 'la gr') + K.t(170, 32, v.r, 'b');
  };
  const volteo = (v, K) => K.f(v.a ? 1 : 0, K.r(14, 12, 128, 36, 'ff', 8) + K.t(78, 35, v.a)) + K.f(v.b ? 1 : 0, K.ar(148, 30, 184, 30, 'la gr') + K.r(190, 12, 136, 36, 'fo', 8) + K.t(258, 35, v.b))
    + regla(K, 118) + K.c(X(v.de), 118, 6, 'fg') + K.ar(X(v.de), 88, X(v.x), 88, v.x < v.de - 0.05 ? 'lf gr' : 'la gr') + K.c(X(v.x), 118, 8, 'fa');
  const ladrillos = (v, K) => {
    const caja = (x, y, s) => K.r(x - 34, y - 18, 68, 36, s ? 'fa' : 'fc d', 6) + K.t(x, y + 5, s, 'b');
    return caja(170, 30, v.top) + caja(132, 76, v.m1) + caja(208, 76, v.m2) + caja(94, 122, v.b1) + caja(170, 122, v.b2) + caja(246, 122, v.b3) + K.t(170, 172, v.t, 'ta');
  };
  const LAD = { top: '', m1: '', m2: '', b1: '', b2: '', b3: '', t: '' };

  xpLec('ari-signos-2', [
    ['Desde cero: sumar es juntar',
      xpMira('dibujo', 'Empecemos con algo que se puede tocar: **fichas**. Con ellas se entiende cualquier suma con signos.', { dib: parejas, v: { a: 0, d: 0, par: 0, t: '', r: '' }, alto: 176 }, [
        ['Cada ficha redonda vale +1: algo que tienes, como una moneda.', { a: 4, t: '+1: lo que tienes' }],
        ['Cada ficha cuadrada vale −1: algo que debes, como un vale de tienda.', { a: 0, d: 3, t: '−1: lo que debes' }],
        ['Sumar es juntar fichas. Juntar 4 y 3 fichas redondas da 7.', { a: 7, d: 0, t: 'juntar 4 y 3', r: '4 + 3 = 7' }],
        ['Juntar deudas hace crecer la deuda: 4 vales y 3 vales son 7 vales.', { a: 0, d: 7, t: 'juntar deudas', r: '(−4) + (−3) = −7' }],
        ['El paréntesis solo sirve para separar el signo + del número negativo.', { t: 'el paréntesis separa' }],
        ['Con signos iguales se suman las cantidades y se deja ese mismo signo.', { t: 'signos iguales: suma' }],
      ], 'Sumar es juntar. Si los dos son deudas, el resultado es una deuda más grande.'),
      xpHaz('casillas', 'Junta las fichas en tu cabeza y pon cada resultado.',
        { filas: [{ tex: '$(-2) + (-6)$', r: '−8' }, { tex: '$5 + 4$', r: '9' }], fichas: ['−8', '8', '9', '−9', '4'], pista: 'Si las dos fichas son de la misma clase, cuenta cuántas hay en total.' },
        'Dos deudas suman deuda; dos ganancias suman ganancia.')],
    ['Fichas que se cancelan',
      xpMira('dibujo', '¿Y si juntamos fichas de **distinta clase**? Pasa algo muy útil.', { dib: parejas, v: { a: 6, d: 2, par: 0, t: '6 + (−2)', r: '' }, alto: 176 }, [
        ['Ahora signos distintos: 6 fichas redondas y 2 cuadradas.', { t: '6 + (−2)' }],
        ['Una redonda y una cuadrada juntas valen 0: es una pareja neutra.', { par: 1, t: 'tener 1 y deber 1: 0' }],
        ['Se cancelan dos parejas y sobran 4 redondas: 6 + (−2) = 4.', { par: 2, r: '6 + (−2) = 4' }],
        ['Otro caso: 3 redondas y 8 cuadradas. Se forman tres parejas.', { a: 3, d: 8, par: 3, t: '3 + (−8)', r: '' }],
        ['Sobran 5 cuadradas, o sea 5 deudas: 3 + (−8) = −5.', { r: '3 + (−8) = −5' }],
        ['Gana la clase que tiene más fichas; el tamaño es lo que sobra.', { t: 'gana el grupo mayor' }],
        ['Poner una pareja neutra más no cambia el valor: sigue siendo −5.', { a: 4, d: 9, par: 4, t: 'una pareja más', r: '4 + (−9) = −5' }],
      ], 'Signos distintos: se cancelan parejas y queda lo que sobra, con su signo.'),
      xpHaz('casillas', 'Cancela las parejas y pon lo que queda.',
        { filas: [{ tex: '$7 + (-3)$', r: '4' }, { tex: '$2 + (-9)$', r: '−7' }], fichas: ['4', '−4', '10', '−7', '7', '11'], pista: 'Empareja una ganancia con una deuda hasta que se acabe una de las dos clases.' },
        'El signo es el del grupo más grande y se resta el pequeño.')],
    ['Caminar por la recta',
      xpMira('dibujo', 'La misma suma se puede **caminar** en la recta, que sirve para números más grandes.', { dib: paseo, v: { de: -6, x: -6, r: '' }, alto: 150 }, [
        ['Sumar un número positivo es caminar hacia la derecha.', { r: '−6 + 4' }],
        ['Desde −6 sumamos 4: cuatro pasos a la derecha, hasta −2.', { x: -2, r: '−6 + 4 = −2' }],
        ['Sumar un número negativo es caminar hacia la izquierda.', { de: 3, x: 3, r: '3 + (−8)' }],
        ['Desde 3 sumamos −8: ocho pasos a la izquierda, hasta −5.', { x: -5, r: '3 + (−8) = −5' }],
        ['Restar un positivo también lleva a la izquierda: desde 2 restamos 6.', { de: 2, x: 2, r: '2 − 6' }],
        ['Llegamos a −4. En un termómetro esto es bajar 6 grados.', { x: -4, r: '2 − 6 = −4' }],
      ], 'Subir o sumar positivos: a la derecha. Bajar o sumar negativos: a la izquierda.'),
      xpHaz('recta', 'Empieza en **1** y camina la suma **1 + (−7)**.', { modo: 'salto', min: -8, max: 8, desde: 1, suma: -7, meta: -6, pista: 'Sumar un negativo lleva hacia la izquierda, un paso por cada unidad.' },
        'Siete pasos a la izquierda desde 1 llegan a −6.')],
    ['El número que falta',
      xpMira('dibujo', 'A veces conoces **dónde empiezas y dónde terminas**, y te falta el número que se sumó.', { dib: meta, v: { de: -2, a: 3, n: 0, r: '' }, alto: 150 }, [
        ['Empezamos en −2 y queremos terminar en 3. ¿Qué número se suma?', { r: '−2 + ? = 3' }],
        ['Primero el sentido: 3 está a la derecha de −2, así que es positivo.', { r: 'a la derecha: +' }],
        ['Después el tamaño: 2 pasos hasta el 0 y otros 3 hasta la meta.', { n: 1, r: '2 + 3 = 5 pasos' }],
        ['Se sumó 5. Comprobamos: −2 + 5 = 3.', { r: '−2 + 5 = 3' }],
        ['Ahora de 4 a −1: la meta queda a la izquierda, se suma un negativo.', { de: 4, a: -1, n: 0, r: '4 + ? = −1' }],
        ['Son cinco pasos hacia atrás: 4 + (−5) = −1.', { n: 1, r: '4 + (−5) = −1' }],
      ], 'El número que falta es el camino de la salida a la meta: sentido y pasos.'),
      xpHaz('casillas', '¿Qué número se suma para hacer cada viaje?',
        { filas: [{ tex: '$\\text{de } -4 \\text{ a } 2$', r: '6' }, { tex: '$\\text{de } 3 \\text{ a } -3$', r: '−6' }], fichas: ['6', '−6', '2', '−2', '0'], pista: 'Decide primero si vas a la derecha o a la izquierda y luego cuenta.' },
        'A la derecha se suma un positivo; a la izquierda, un negativo.')],
    ['Restar es sumar el opuesto',
      xpMira('dibujo', 'Restar un negativo asusta, pero tiene un truco que se entiende: **sumar el opuesto**.', { dib: volteo, v: { a: '', b: '', de: -5, x: -5 }, alto: 150 }, [
        ['Tu saldo es −5 y te perdonan una deuda de 3: subes hasta −2.', { a: '−5 − (−3)', x: -2 }],
        ['Quitar una deuda de 3 hace lo mismo que sumar 3: te sube.', { b: '−5 + 3 = −2' }],
        ['Esa es la regla: restar un número es sumar su opuesto.', {}],
        ['2 − (−4) se convierte en 2 + 4: caminamos a la derecha hasta 6.', { a: '2 − (−4)', b: '2 + 4 = 6', de: 2, x: 6 }],
        ['5 − 9 se convierte en 5 + (−9): vamos a la izquierda hasta −4.', { a: '5 − 9', b: '5 + (−9) = −4', de: 5, x: -4 }],
        ['Cambian solo dos cosas: la resta y el signo del número que se resta.', { a: '−3 − (−5)', b: '−3 + 5', de: -3, x: -3 }],
        ['El primer número no cambia: −3 + 5 llega hasta 2.', { b: '−3 + 5 = 2', x: 2 }],
      ], 'Resta convertida en suma: se cambia el signo del segundo número y se camina.'),
      xpHaz('casillas', 'Convierte cada resta en suma y pon el resultado.',
        { filas: [{ tex: '$4 - 10$', r: '−6' }, { tex: '$-1 - (-8)$', r: '7' }], fichas: ['−6', '6', '7', '−9', '14'], pista: 'Deja quieto el primer número; cambia la resta por suma y el segundo por su opuesto.' },
        '4 + (−10) = −6 y −1 + 8 = 7.')],
    ['Cuentas largas',
      xpMira('dibujo', 'Con varios números seguidos no hay que correr: **un movimiento a la vez**, o agrupando.', { dib: paseo, v: { de: -4, x: -4, r: '' }, alto: 150 }, [
        ['Esta cuenta se camina de izquierda a derecha, empezando en −4.', { r: '−4 + 9 − 6 + 2' }],
        ['Primero −4 + 9: nueve pasos a la derecha, hasta 5.', { x: 5, r: '−4 + 9 = 5' }],
        ['Luego restamos 6: seis pasos a la izquierda, hasta −1.', { de: 5, x: -1, r: '5 − 6 = −1' }],
        ['Y sumamos 2: terminamos en 1.', { de: -1, x: 1, r: '−1 + 2 = 1' }],
        ['Atajo: junta lo que suma, 9 y 2, y lo que resta, 4 y 6.', { de: 1, r: '11 y −10' }],
        ['Al juntar los dos grupos: 11 + (−10) = 1. El mismo resultado.', { r: '11 + (−10) = 1' }],
      ], 'Cada signo va pegado al número que le sigue: así se pueden agrupar.'),
      xpHaz('casillas', 'Haz cada cuenta, un movimiento a la vez.',
        { filas: [{ tex: '$-5 + 8 - 4$', r: '−1' }, { tex: '$7 - 12 + 3$', r: '−2' }], fichas: ['−1', '1', '−2', '2', '−9'], pista: 'Resuelve las dos primeras y al resultado aplícale la tercera.' },
        '−5 + 8 = 3 y 3 − 4 = −1; 7 − 12 = −5 y −5 + 3 = −2.'),
      xpMira('dibujo', 'Las sumas con signo también arman **pirámides** y cuadros. Se resuelven con las mismas ideas.', { dib: ladrillos, v: { ...LAD }, alto: 188 }, [
        ['En una pirámide, cada ladrillo es la suma de los dos de abajo.', { b1: '4', b2: '−7', b3: '2' }],
        ['Encima de 4 y −7 va su suma: 4 + (−7) = −3.', { m1: '−3', t: '4 + (−7) = −3' }],
        ['Encima de −7 y 2 va −5. Y en la punta, −3 + (−5) = −8.', { m2: '−5', top: '−8', t: '−3 + (−5) = −8' }],
        ['Si falta uno de abajo, pregunta qué número se suma para llegar arriba.', { b1: '?', t: '? + (−7) = −3' }],
        ['En un cuadro mágico cada línea suma lo mismo: esa es la meta.', { t: '2 + ? + (−6) = −1' }],
        ['Los dos conocidos suman −4; para llegar a −1 se suma 3.', { t: '2 + 3 + (−6) = −1' }],
      ], 'Para hallar un número que falta en una suma, mira cuánto hay y cuánto debe quedar.'),
      xpHaz('casillas', 'Halla un ladrillo de arriba y el número que falta para llegar a otro.',
        { filas: [{ tex: '$\\text{sobre } -9 \\text{ y } 5$', r: '−4' }, { tex: '$\\text{con } 6 \\text{ da } -2$', r: '−8' }], fichas: ['−4', '4', '−8', '8', '−14'], pista: 'En el primero suma los dos; en el segundo, camina desde el 6 hasta la meta.' },
        '−9 + 5 = −4, y desde 6 hay que sumar −8 para llegar a −2.')],
    ['Errores comunes',
      xpMira('dibujo', 'Estos son los cuatro tropiezos más frecuentes al **sumar y restar** con signos.', { dib: errores([['−4 + (−3) = 7', '−4 + (−3) = −7'], ['2 − (−4) = −2', '2 − (−4) = 6'], ['−8 + 5 = −13', '−8 + 5 = −3'], ['3 − 9 = 6', '3 − 9 = −6']]), v: { ...SIN }, alto: 200 }, [
        ['Primer error: volver positiva una suma de deudas. Siguen siendo deuda.', { f0: 1 }],
        ['Segundo: restar un negativo como si nada. Se suma el opuesto.', { f1: 1 }],
        ['Tercero: sumar las cantidades cuando los signos son distintos. Se cancelan.', { f2: 1 }],
        ['Cuarto: voltear la resta. 3 − 9 no es 9 − 3.', { f3: 1 }],
        ['Si dudas, camina en la recta: te muestra el signo y el tamaño.', {}],
      ], 'Antes de responder, pregunta si el resultado debía quedar arriba o abajo del 0.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$-7 + 4$', r: '−3' }, { tex: '$-2 - 5$', r: '−7' }, { tex: '$1 - (-6)$', r: '7' }], fichas: ['−3', '3', '−7', '7', '−11'], pista: 'Convierte las restas en sumas y mira si los signos son iguales o distintos.' },
        '−7 + 4 = −3; −2 + (−5) = −7; 1 + 6 = 7.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una cuenta tiene **15** mil. Pagan un recibo de **22**, llegan **4** y el banco les **descuenta 6**. Pon el saldo después de cada paso, en miles.',
        { filas: [{ tex: '$\\text{tras el recibo}$', r: '−7' }, { tex: '$\\text{tras lo que llega}$', r: '−3' }, { tex: '$\\text{tras el descuento}$', r: '−9' }], fichas: ['−7', '−3', '−9', '7', '9', '3'], pista: 'Pagar y descontar restan; lo que llega suma. Cada paso parte del saldo anterior.' },
        '15 − 22 = −7, después −7 + 4 = −3 y al final −3 − 6 = −9.')],
  ], 'Signos iguales se suman; distintos se cancelan. Restar es sumar el opuesto.');
  EXPLORA['ari-signos-2'].practica = { 'Fichas que se cancelan': ['sg-neutros'], 'Caminar por la recta': ['termometro-cambio'], 'El número que falta': ['sg-salto-falta'], 'Restar es sumar el opuesto': ['sg-opuesto-suma', 'arma-viaje'], 'Cuentas largas': ['sg-magico', 'sg-piramide'], 'Ahora sí, un problema': ['sg-ascensor'] };

  // ================================================================================== lección 3 · multiplicar y dividir
  const bolsas = (v, K) => {
    const g = R(v.g), neg = v.neg >= 0.5;
    let h = '';
    for (let i = 0; i < g; i++) {
      const y = 50 + i * 38;
      h += K.r(84, y - 16, 156, 32, 'fn', 8) + K.t(72, y + 5, `bolsa ${i + 1}`, 's tm', 'end');
      for (let j = 0; j < 4; j++) h += neg ? K.r(96 + j * 36, y - 10, 20, 20, 'ff', 4) : K.c(106 + j * 36, y, 11, 'fa');
      h += K.t(274, y + 5, neg ? '−4' : '4', neg ? 'tf' : 'ta');
    }
    return h + K.t(170, 20, v.t, 'ta') + K.t(170, 172, v.r, 'b');
  };
  const columna = (v, K) => {
    let h = '';
    for (let i = 0; i < 6; i++) {
      const k = 3 - i, y = 24 + i * 29, f = clip(v.n - i), f2 = k < 0 ? `(${K.sig(k)})` : `${k}`;
      h += K.f(f, K.t(150, y, `${f2} · (−5)`, 'b', 'end') + K.t(170, y, '=', 'tm') + K.t(214, y, K.sig(k * -5), k < 0 ? 'b to' : 'b'));
      if (i) h += K.f(f, K.ar(254, y - 25, 254, y - 6, 'lo') + K.t(284, y - 10, '+5', 's to'));
    }
    return h + K.t(170, 204, v.t, 'ta');
  };
  const camino = (v, K) => {
    const x = X(v.x);
    return regla(K, 110) + K.c(x, 72, 8, 'fa') + K.l(x, 80, x, 96, 'la gr') + K.l(x, 96, x - 7, 106, 'la') + K.l(x, 96, x + 7, 106, 'la')
      + K.ar(x - 14, 72, x - 44 < 14 ? 14 : x - 44, 72, 'lg gr') + K.t(170, 30, v.a, 'ta') + K.t(170, 164, v.b, 'b');
  };
  const reparto = (v, K) => {
    const Z = n => 170 + n * 6, paso = v.d * Math.sign(v.q), n = Math.abs(v.q);
    let h = K.l(16, 108, 324, 108, 'lm') + K.l(170, 99, 170, 117, 'la gr') + K.t(170, 134, '0', 's ta') + K.c(Z(v.m), 108, 10, 'fn') + K.t(entre(Z(v.m), 30, 310), 134, K.sig(R(v.m)), 's tg');
    for (let i = 0; i < n - 0.02; i++) {
      const g = clip(n - i), a = Z(paso * i), b = Z(paso * (i + g)), c = (a + b) / 2;
      h += `<path class="xl ${v.q < 0 ? 'lf' : 'la'} gr" d="M${K.n(a)} 108 Q${K.n(c)} ${K.n(108 - 32 * g)} ${K.n(b)} 108"/>`;
    }
    return h + K.t(170, 36, v.a, 'b') + K.t(170, 168, v.b, 'b ta');
  };
  const copias = (v, K) => {
    const e = R(v.e), W = 74, x0 = 170 - e * W / 2, neg = v.neg >= 0.5, fuera = v.fuera >= 0.5;
    let h = K.t(170, 36, v.t, 'B ta');
    if (fuera) h += K.t(x0 - 6, 105, '−', 'B tf', 'end');
    for (let i = 0; i < e; i++) {
      h += K.r(x0 + i * W + 8, 76, W - 16, 44, neg ? 'ff' : 'fa', 8) + K.t(x0 + i * W + W / 2, 105, neg ? '−4' : '4', 'b');
      if (i) h += K.t(x0 + i * W, 103, '·', 'b');
    }
    return h + K.t(170, 164, v.r, 'b tg');
  };
  const cuatro = (v, K) => [v.n1, v.n2, v.n3, v.n4].map((s, i) => K.r(22 + i * 76, 22, 66, 44, s.startsWith('−') ? 'ff' : 'fa', 10) + K.t(55 + i * 76, 50, s, 'b')).join('')
    + K.t(170, 112, v.p, 'b ta') + K.t(170, 148, v.s, 'b tg');

  xpLec('ari-signos-3', [
    ['Desde cero: repetir lo mismo',
      xpMira('dibujo', 'Antes de hablar de signos, recordemos qué es **multiplicar**: contar grupos iguales sin ir de uno en uno.', { dib: bolsas, v: { g: 0, neg: 0, t: '', r: '' }, alto: 184 }, [
        ['Multiplicar es sumar el mismo número varias veces.', { g: 1, t: 'una bolsa de 4' }],
        ['Tres bolsas con 4 monedas cada una son 4 + 4 + 4 = 12.', { g: 3, t: 'tres bolsas', r: '4 + 4 + 4 = 12' }],
        ['Se escribe 3 · 4. El punto se lee «por»; 3 y 4 son factores y 12, el producto.', { t: '3 veces el 4', r: '3 · 4 = 12' }],
        ['Ahora una bolsa trae 4 vales de deuda: la bolsa vale −4.', { g: 1, neg: 1, t: 'una bolsa de deuda', r: '' }],
        ['Tres bolsas así son (−4) + (−4) + (−4), o sea −12.', { g: 3, t: 'tres bolsas de deuda', r: '3 · (−4) = −12' }],
        ['Entonces un número positivo por uno negativo da un negativo.', { t: 'más por menos: menos' }],
        ['El orden no cambia el producto: (−4) · 3 también es −12.', { r: '(−4) · 3 = −12' }],
      ], 'Repetir una deuda da deuda: positivo por negativo es negativo.'),
      xpHaz('casillas', 'Cada producto es una deuda repetida. Pon el resultado.',
        { filas: [{ tex: '$5 \\cdot (-2)$', r: '−10' }, { tex: '$(-6) \\cdot 3$', r: '−18' }], fichas: ['−10', '10', '−18', '18', '3'], pista: 'Piensa en grupos iguales de deudas y cuenta cuánto suman.' },
        'Con un solo número negativo, el producto es negativo.')],
    ['El patrón que lo explica',
      xpMira('dibujo', '¿Y **menos por menos**? No hay que memorizarlo: basta seguir un patrón.', { dib: columna, v: { n: 0, t: '' }, alto: 214 }, [
        ['En esta columna cada renglón repite el −5 una vez menos que el anterior.', { n: 1 }],
        ['Tres veces −5 es −15 y dos veces −5 es −10.', { n: 2 }],
        ['Al quitar una repetición quitas una deuda: el resultado sube 5.', { t: 'sube de 5 en 5' }],
        ['Siguen 1 · (−5) = −5 y 0 · (−5) = 0. El patrón se mantiene.', { n: 4 }],
        ['El renglón siguiente es (−1) · (−5). Sube otros 5 y da 5.', { n: 5 }],
        ['Y (−2) · (−5) da 10. Para no romper el patrón, menos por menos es más.', { n: 6, t: 'menos por menos: más' }],
      ], 'El patrón sube de forma pareja: por eso el producto de dos negativos es positivo.'),
      xpHaz('casillas', 'Sigue la columna del −3, que ahora sube de 3 en 3.',
        { filas: [{ tex: '$(-1) \\cdot (-3)$', r: '3' }, { tex: '$(-4) \\cdot (-3)$', r: '12' }], fichas: ['3', '−3', '12', '−12', '7'], pista: 'Empieza en 0 · (−3) y baja renglón por renglón sumando siempre lo mismo.' },
        'Dos factores negativos dan un producto positivo.')],
    ['La grabación al revés',
      xpMira('dibujo', 'Otra forma de verlo: **rebobinar un video** de alguien que camina.', { dib: camino, v: { x: 0, a: '', b: '' }, alto: 176 }, [
        ['Alguien camina a la izquierda 2 metros por segundo: su velocidad es −2.', { a: 'velocidad: −2', b: 'ahora: metro 0' }],
        ['Ahora está en el 0. Tres segundos después estará en −6.', { x: -6, b: '(−2) · 3 = −6' }],
        ['Pongamos el video al revés. Tres segundos antes de ahora es el tiempo −3.', { x: 0, a: 'tiempo: −3', b: '' }],
        ['Antes de llegar al 0 venía por la derecha: estaba en el 6.', { x: 6, b: 'estaba en 6' }],
        ['Por eso velocidad negativa por tiempo negativo da una posición positiva.', { b: '(−2) · (−3) = 6' }],
        ['Cada menos es una media vuelta: con dos, quedas otra vez a la derecha.', { a: 'dos vueltas: positivo' }],
      ], 'Caminar al revés, visto al revés, avanza: (−2) · (−3) = 6.'),
      xpHaz('casillas', 'La velocidad es **−5** metros por segundo. ¿En qué metro está en cada momento?',
        { filas: [{ tex: '$\\text{hace 2 segundos}$', r: '10' }, { tex: '$\\text{en 2 segundos}$', r: '−10' }], fichas: ['10', '−10', '7', '−7'], pista: 'El pasado se escribe como un tiempo negativo; multiplica por la velocidad.' },
        '(−5)(−2) = 10 y (−5)(2) = −10.'),
      xpMira('saltos', 'La misma idea con una cadena de saltos: las **veces negativas** la voltean.', { a: -4, meta: 8, min: -12, max: 12 }, [
        ['Cada salto mide −4. Con 1 vez caes en −4.', { de: -4, a: -4 }],
        ['Con 3 veces son tres saltos a la izquierda: caes en −12.', { de: -4, a: -12 }],
        ['Con 0 veces no hay saltos: te quedas en el 0.', { de: -12, a: 0 }],
        ['Si las veces son negativas, la cadena cruza el 0 y se voltea.', { de: 0, a: 8, ms: 2200 }],
        ['Con −2 veces el salto de −4 caes en 8, del lado positivo.', { de: 8, a: 8 }, '$(-4) \\cdot (-2) = 8$'],
      ], 'Las veces negativas voltean la cadena hacia el otro lado del cero.'),
      xpHaz('saltos', 'Cada salto mide **−3**. Arrastra la punta hasta caer en **9**.', { a: -3, meta: 9, min: -12, max: 12, pista: 'Para llegar a la derecha con saltos negativos hay que voltear la cadena.' },
        'Con −3 veces: (−3) · (−3) = 9.')],
    ['Muchos signos menos',
      xpMira('signos', 'Con **tres o más factores**, mira cuántos signos menos hay.', { factores: [3, 2, 4], menos: 2 }, [
        ['Con tres factores positivos, el producto es positivo: 24.', {}],
        ['Pon un signo menos: el producto da una vuelta y queda negativo.', { i: 0 }],
        ['Un segundo menos: otra vuelta, y vuelve a ser positivo.', { i: 1 }],
        ['Un tercer menos: queda negativo de nuevo.', { i: 2 }],
        ['Regla: cantidad par de menos, positivo; cantidad impar, negativo.', {}],
        ['El tamaño no cambia nunca: siempre sale de 3 · 2 · 4, que es 24.', {}],
      ], 'Cuenta los signos menos: par da positivo e impar da negativo.'),
      xpHaz('signos', 'Pon exactamente **dos** signos menos y mira el signo del producto.', { factores: [1, 5, 6], menos: 2, pista: 'Toca dos de los tres números; cada toque cambia su signo.' },
        'Dos signos menos: el producto vuelve a ser positivo.'),
      xpMira('dibujo', 'El **producto** y la **suma** miran cosas distintas. Conviene no confundirlos.', { dib: cuatro, v: { n1: '1', n2: '4', n3: '6', n4: '8', p: '', s: '' }, alto: 170 }, [
        ['La suma no cuenta signos: pesa el tamaño de cada número.', { p: 'producto: 192', s: 'suma: 19' }],
        ['Con −6 y −8 hay dos menos: el producto sigue siendo 192.', { n3: '−6', n4: '−8', s: '' }],
        ['Pero la suma es 1 + 4 − 6 − 8 = −9: pesan más los negativos.', { s: 'suma: −9' }],
        ['Si los menos van en 1 y 4, el producto no cambia.', { n1: '−1', n2: '−4', n3: '6', n4: '8', s: '' }],
        ['La suma ahora es 9: depende de a quiénes les pusiste el menos.', { s: 'suma: 9' }],
      ], 'El producto depende de cuántos menos hay; la suma, de en cuáles números están.'),
      xpHaz('casillas', 'Un producto y una suma: no uses la misma regla.',
        { filas: [{ tex: '$(-2)(-3)(-5)$', r: '−30' }, { tex: '$(-2) + (-3) + 10$', r: '5' }], fichas: ['−30', '30', '5', '−5', '15'], pista: 'En el primero cuenta los menos; en el segundo junta deudas y ganancias.' },
        'Tres menos: producto negativo. En la suma se cancelan deudas con ganancias.')],
    ['Dividir es buscar el factor',
      xpMira('dibujo', '**Dividir** es la pregunta al revés de multiplicar: ¿qué factor falta?', { dib: reparto, v: { d: -4, q: 0, m: 20, a: '', b: '' }, alto: 184 }, [
        ['El signo ÷ se lee «entre». Primero va el dividendo y después el divisor.', { a: '20 ÷ (−4)' }],
        ['Para 20 ÷ (−4) busco un número que, por −4, dé 20.', { a: '(−4) · ? = 20' }],
        ['Con saltos de −4 se llega a 20 si son −5 veces: ese es el cociente.', { q: -5, b: '20 ÷ (−4) = −5' }],
        ['En (−18) ÷ (−3): como (−3) · 6 = −18, el cociente es 6.', { d: -3, q: 6, m: -18, a: '(−18) ÷ (−3)', b: '= 6' }],
        ['En (−21) ÷ 7: como 7 · (−3) = −21, el cociente es −3.', { d: 7, q: -3, m: -21, a: '(−21) ÷ 7', b: '= −3' }],
        ['La regla es la misma: signos iguales dan positivo; distintos, negativo.', { a: 'misma regla de signos', b: '' }],
        ['Entre 0 no se divide: ningún número por 0 da algo distinto de 0.', { q: 0, a: 'entre 0 no se puede' }],
      ], 'El resultado de dividir se llama cociente: por el divisor devuelve el dividendo.'),
      xpHaz('casillas', 'Pregunta qué factor falta y pon cada cociente.',
        { filas: [{ tex: '$30 \\div (-5)$', r: '−6' }, { tex: '$(-32) \\div (-4)$', r: '8' }], fichas: ['−6', '6', '8', '−8', '−35'], pista: 'Comprueba multiplicando tu respuesta por el divisor.' },
        '(−5)(−6) = 30 y (−4)(8) = −32.')],
    ['Potencias y el signo',
      xpMira('dibujo', 'El numerito de arriba es una **potencia**. Con signos, el paréntesis lo cambia todo.', { dib: copias, v: { e: 2, neg: 0, fuera: 0, t: '4²', r: '' }, alto: 184 }, [
        ['La potencia 4² dice: multiplica el 4 por sí mismo, dos veces.', { r: '4 · 4 = 16' }],
        ['Con paréntesis, en (−4)², se repite todo, también el menos.', { neg: 1, t: '(−4)²', r: '' }],
        ['Son dos factores negativos: dos vueltas, y queda positivo.', { r: '(−4)(−4) = 16' }],
        ['Sin paréntesis, en −4², solo se repite el 4; el menos espera afuera.', { neg: 0, fuera: 1, t: '−4²', r: '−(4 · 4) = −16' }],
        ['En (−4)³ hay tres menos, una cantidad impar: da −64.', { neg: 1, fuera: 0, e: 3, t: '(−4)³', r: '(−4)(−4)(−4) = −64' }],
        ['Y un menos de afuera voltea el resultado: −(−4)² es −16.', { fuera: 1, e: 2, t: '−(−4)²', r: '−(16) = −16' }],
      ], 'Solo se repite lo que está pegado al exponente: mira si hay paréntesis.'),
      xpHaz('casillas', 'Calcula mirando dónde está cada menos.',
        { filas: [{ tex: '$(-6)^2$', r: '36' }, { tex: '$-7^2$', r: '−49' }, { tex: '$(-5)^3$', r: '−125' }], fichas: ['36', '−36', '49', '−49', '−125', '125'], pista: 'Escribe los factores que se repiten y cuenta los signos menos.' },
        '(−6)(−6) = 36; −(7 · 7) = −49; (−5)(−5)(−5) = −125.')],
    ['El orden de las operaciones',
      xpMira('capas', 'En una cuenta mezclada hay turnos: **paréntesis, potencias, por y entre, sumas y restas**.', { expr: '10 - 2 * ( 1 - 5 ) ^ 2' }, [
        ['Primero lo de adentro del paréntesis: 1 − 5 es −4.', {}, '$1 - 5 = -4$'],
        ['Después la potencia: −4 por −4 es 16.', {}, '$(-4)^2 = 16$'],
        ['Luego la multiplicación: 2 por 16 es 32.', {}, '$2 \\cdot 16 = 32$'],
        ['Y al final la resta: 10 − 32 es −22.', {}, '$10 - 32 = -22$'],
      ], 'Cada turno se resuelve completo antes de pasar al siguiente.'),
      xpHaz('capas', 'Toca cada operación cuando le llegue su turno.', { expr: '18 - 4 * ( 2 - 5 )', pista: 'Empieza por el paréntesis; la resta de afuera es lo último.' },
        '2 − 5 = −3, 4 · (−3) = −12 y 18 − (−12) = 30.'),
      xpMira('capas', 'Multiplicar y dividir comparten turno: se hacen **de izquierda a derecha**.', { expr: '-24 / 6 * 2 - 3 * -2' }, [
        ['Primero a la izquierda: −24 entre 6 da −4.', {}, '$-24 \\div 6 = -4$'],
        ['Sigue −4 por 2, que da −8.', {}, '$-4 \\cdot 2 = -8$'],
        ['Antes de restar falta otro producto: 3 por −2 da −6.', {}, '$3 \\cdot (-2) = -6$'],
        ['Por último, −8 menos −6: sumando el opuesto queda −2.', {}, '$-8 - (-6) = -2$'],
      ], 'Por y entre se atienden en orden de llegada; sumas y restas van después.'),
      xpHaz('capas', 'Hazlo tú: primero lo de multiplicar y dividir, en orden.', { expr: '-30 / 5 * 3 + 8', pista: 'La división está más a la izquierda: va primero.' },
        '−30 ÷ 5 = −6, −6 · 3 = −18 y −18 + 8 = −10.')],
    ['Errores comunes',
      xpMira('dibujo', 'Cuatro tropiezos que quitan puntos al **multiplicar y dividir** con signos.', { dib: errores([['(−3) · (−5) = −15', '(−3) · (−5) = 15'], ['−6² = 36', '−6² = −36'], ['8 + (−2) · 3 = 18', '8 + (−2) · 3 = 2'], ['−10 ÷ (−2) = −5', '−10 ÷ (−2) = 5']]), v: { ...SIN }, alto: 200 }, [
        ['Primer error: usar la regla de sumar. Menos por menos da más.', { f0: 1 }],
        ['Segundo: elevar el menos sin paréntesis. En −6² solo se eleva el 6.', { f1: 1 }],
        ['Tercero: sumar antes de multiplicar. El producto tiene prioridad.', { f2: 1 }],
        ['Cuarto: dejar negativo un cociente de signos iguales. Queda positivo.', { f3: 1 }],
        ['Revisa siempre dos cosas: el signo y el orden de las operaciones.', {}],
      ], 'Primero decide el orden; después, el signo de cada paso.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$(-9) \\cdot (-4)$', r: '36' }, { tex: '$-8^2$', r: '−64' }, { tex: '$6 + (-5) \\cdot 2$', r: '−4' }], fichas: ['36', '−36', '−64', '64', '−4', '2'], pista: 'Cuenta los menos, busca el paréntesis y haz el producto antes de la suma.' },
        'Dos menos dan 36; el menos de −8² queda afuera; y 6 − 10 = −4.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una bodega se enfría **3 grados cada hora** y ahora marca **0**. ¿Cuánto marcará en 5 horas y cuánto marcaba hace 2?',
        { filas: [{ tex: '$\\text{en 5 horas}$', r: '−15' }, { tex: '$\\text{hace 2 horas}$', r: '6' }], fichas: ['−15', '15', '6', '−6', '−1'], pista: 'El cambio de cada hora es negativo y el pasado es un tiempo negativo.' },
        '(−3)(5) = −15 grados y (−3)(−2) = 6 grados.')],
  ], 'Signos iguales dan positivo y distintos, negativo. Paréntesis, potencias, productos y sumas.');
  EXPLORA['ari-signos-3'].practica = { 'El patrón que lo explica': ['sg-patron'], 'La grabación al revés': ['sg-pelicula', 'taller-saltos'], 'Muchos signos menos': ['signos-condiciones'], 'Dividir es buscar el factor': ['sg-reparte'], 'Potencias y el signo': ['sg-potencias'], 'El orden de las operaciones': ['sg-orden-pasos'], 'Ahora sí, un problema': ['sg-voltea'] };
}
;
//#archivo js/explora-ari-fracciones.js
// Aritmética · mundo «Fracciones» (spec 2026-12-01-aritmetica-mundos): la explicación de cada lección, desde cero, con los
// ejercicios intercalados (`practica`). Ejemplos propios: no repiten los de los ejercicios ni los del gimnasio.
{
  const N = x => Math.round(x);
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const barra = (K, x, y, w, h, d, n, cls = 'fa', desde = 0) => {
    let s = K.r(x, y, w, h, 'fc', 4);
    for (const i of rango(Math.min(n, d - desde))) s += K.r(x + (desde + i) * w / d, y, w / d, h, cls, 2);
    for (let i = 1; i < d; i++) s += K.l(x + i * w / d, y, x + i * w / d, y + h, 'lm');
    return s;
  };
  const torta = (K, x, y, r, d, n, cls = 'fg') => rango(d).map(i => K.sec(x, y, r, 90 - i * 360 / d, 90 - (i + 1) * 360 / d, i < n ? cls : 'fc')).join('');
  const pie = (K, v, y) => K.t(170, 24, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');

  // Una barra (el entero). v { d: partes, n: pintadas, mal: 1 = cortes disparejos, t, r }
  const entero = (v, K) => {
    const d = Math.max(1, N(v.d)), n = N(v.n);
    if (N(v.mal)) {
      const c = [0, 50, 170, 215, 300];
      return pie(K, v, 140) + K.r(20, 50, 300, 52, 'fc', 4) + K.r(20, 50, 50, 52, 'ff', 2) + c.slice(1, -1).map(x => K.l(20 + x, 50, 20 + x, 102, 'lm')).join('');
    }
    return pie(K, v, 140) + barra(K, 20, 50, 300, 52, d, n, 'fa');
  };
  // Tortas: n porciones de 1/d, en las tortas que hagan falta. v { d, n, t, r }
  const tortas = (v, K) => {
    const d = Math.max(1, N(v.d)), n = N(v.n), m = Math.max(1, Math.ceil(n / d));
    return pie(K, v, 168) + rango(m).map(i => torta(K, 170 + (i - (m - 1) / 2) * 76, 90, 34, d, Math.max(0, Math.min(d, n - i * d)))).join('');
  };
  // Objetos que se reparten en g grupos iguales y se toman k. v { total, g (0 = sueltos), k, t, r }
  const grupos = (v, K) => {
    const T = N(v.total), g = N(v.g), k = N(v.k), per = g ? T / g : 0, col = Math.ceil(per / 2);
    let h = pie(K, v, 168);
    for (const i of rango(T)) {
      let x = 170 + (i % 8 - 3.5) * 34, y = 62 + Math.floor(i / 8) * 32;
      if (g) { const q = Math.floor(i / per), j = i % per; x = 170 + (q - (g - 1) / 2) * (320 / g) + (j % col - (col - 1) / 2) * 22; y = 68 + Math.floor(j / col) * 28; }
      h += K.c(x, y, 9, i < k ? 'fg' : 'fc');
    }
    for (const q of rango(g)) h += K.r(170 + (q - (g - 1) / 2) * (320 / g) - col * 11 - 4, 52, col * 22 + 8, 62, q * per < k ? 'fn gr' : 'fn d', 10);
    return h;
  };
  // Recta de 0 a hi con cada unidad en d partes y k saltos. v { d, hi, k, t, r }
  const recta = (v, K) => {
    const d = N(v.d), T = d * N(v.hi), X = i => 24 + i * 292 / T, k = N(v.k);
    let h = pie(K, v, 144) + K.l(16, 82, 324, 82, 'gr');
    for (let i = 0; i <= T; i++) h += i % d ? K.l(X(i), 77, X(i), 87, 'lm') : K.l(X(i), 70, X(i), 94, '') + K.t(X(i), 114, i / d, 'b');
    for (const i of rango(k)) h += K.arc((X(i) + X(i + 1)) / 2, 74, (X(1) - X(0)) / 2, 180, 0, 'lg');
    return h + K.c(X(k), 82, 7, 'fG');
  };
  // Dos barras para comparar. v { a, b: numerador y partes de arriba; c, e: de abajo; t, r }
  const dos = (v, K) => pie(K, v, 168) + barra(K, 76, 46, 244, 34, Math.max(1, N(v.b)), N(v.a), 'fa') + barra(K, 76, 100, 244, 34, Math.max(1, N(v.e)), N(v.c), 'fg') +
    K.t(40, 68, v.la || '', 'b ta') + K.t(40, 122, v.lc || '', 'b tg');
  // Suma sobre la misma barra: a partes y luego b. Si no caben, siguen en otra barra. v { d, a, b, t, r }
  const junta = (v, K) => {
    const d = Math.max(1, N(v.d)), a = N(v.a), b = N(v.b);
    let h = pie(K, v, 168) + barra(K, 20, 50, 300, 34, d, a, 'fa') + K.r(20 + a * 300 / d, 50, Math.max(0, Math.min(b, d - a)) * 300 / d, 34, 'fg', 2);
    if (a + b > d) h += barra(K, 20, 100, 300, 34, d, a + b - d, 'fg');
    return h;
  };
  // Rectángulo: c columnas (a pintadas) y f filas (b pintadas dentro de las columnas). v { c, a, f, b, t, r }
  const area = (v, K) => {
    const c = Math.max(1, N(v.c)), f = Math.max(1, N(v.f)), a = N(v.a), b = N(v.b), W = 240 / c, H = 100 / f;
    let h = pie(K, v, 172) + K.r(50, 40, 240, 100, 'fc', 2) + K.r(50, 40, a * W, 100, 'fa', 2) + K.r(50, 40, a * W, b * H, 'fg', 2);
    for (let i = 1; i < c; i++) h += K.l(50 + i * W, 40, 50 + i * W, 140, 'lm');
    for (let i = 1; i < f; i++) h += K.l(50, 40 + i * H, 290, 40 + i * H, 'lm');
    return h;
  };
  // Cuántas veces cabe: L unidades cortadas en d, y k bloques de s partes. v { d, L, s, k, t, r }
  const cabe = (v, K) => {
    const d = Math.max(1, N(v.d)), L = N(v.L), s = Math.max(1, N(v.s)), k = N(v.k), u = 300 / (d * L);
    let h = pie(K, v, 156) + barra(K, 20, 42, 300, 30, d * L, 0);
    for (let i = 0; i <= L; i++) h += K.l(20 + i * d * u, 36, 20 + i * d * u, 78, '') + K.t(20 + i * d * u, 94, i, 's tm');
    for (const i of rango(k)) h += K.r(20 + i * s * u + 1, 104, s * u - 2, 24, i % 2 ? 'fa' : 'fg', 4);
    return h;
  };
  // Una cantidad partida en d partes de `cada`; n tomadas. Abajo, lo que quedó partido en e partes (m tomadas).
  // v { d, n, cada, e, m, t, r }
  const todo = (v, K) => {
    const d = Math.max(1, N(v.d)), n = N(v.n), cada = N(v.cada), e = N(v.e), m = N(v.m);
    let h = pie(K, v, 168) + barra(K, 20, 44, 300, 34, d, n, 'fa');
    if (cada) h += rango(d).map(i => K.t(20 + (i + 0.5) * 300 / d, 66, cada, 's')).join('');
    if (e) {
      const x = 20 + n * 300 / d, w = 320 - x;
      h += K.l(x, 80, x, 98, 'lm d') + K.l(320, 80, 320, 98, 'lm d') + barra(K, x, 100, w, 30, e, m, 'fg');
      if (cada) h += rango(e).map(i => K.t(x + (i + 0.5) * w / e, 120, N((d - n) * cada / e), 's')).join('');
    }
    return h;
  };
  const sl = (k, min, max, et) => ({ k, min, max, paso: 1, et });
  const mira = (dib, texto, v, momentos, idea, alto = 184) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // ============================================================================================= 1 · qué es una fracción
  xpLec('ari-fracciones-1', [
    ['Desde cero: partir en partes iguales',
      mira(entero, 'Empecemos con algo de todos los días: una **panela** que se reparte.', { d: 1, n: 0, mal: 0, t: '', r: '' }, [
        ['Esta barra es una panela entera. A lo entero lo llamamos «el entero» o «la unidad».', { t: 'una panela entera' }],
        ['Si la partes en dos pedazos del mismo tamaño, cada uno es una mitad.', { d: 2, n: 1, t: 'una mitad', r: '1/2' }],
        ['En cuatro pedazos iguales, cada uno se llama un cuarto.', { d: 4, t: 'un cuarto', r: '1/4' }],
        ['Mira estos cortes: los pedazos salieron de tamaños distintos.', { mal: 1, t: 'pedazos disparejos', r: '' }],
        ['Aquí ninguno es «un cuarto», aunque sean cuatro: para nombrarlos, deben ser iguales.', { r: 'no son cuartos' }],
        ['Regla de oro: una fracción nombra pedazos iguales de un entero.', { mal: 0, d: 3, n: 1, t: 'un tercio', r: '1/3' }],
      ], 'Fracción: pedazos del mismo tamaño en que se partió un entero.'),
      xpHaz('dibujo', 'Parte la panela en **cuatro** pedazos iguales y deja pintado uno.', { dib: entero, v: { d: 1, n: 0, mal: 0, t: '', r: '' }, alto: 240,
        manijas: [sl('d', 1, 8, 'pedazos'), sl('n', 0, 8, 'pintados')], metas: { d: 4, n: 1 }, pista: 'Primero decide en cuántos pedazos iguales; después cuántos se pintan.' }, 'Un cuarto: se parte en cuatro y se toma uno.')],
    ['Arriba y abajo',
      mira(entero, 'Una fracción se escribe con dos números, uno **arriba** y otro **abajo** de una raya.', { d: 1, n: 0, mal: 0, t: '', r: '' }, [
        ['Partimos la barra en 7 pedazos iguales. Ese 7 va abajo.', { d: 7, t: 'abajo: en cuántas partes', r: '?/7' }],
        ['El número de abajo se llama denominador: dice de qué tamaño es cada pedazo.', { r: 'denominador: 7' }],
        ['Pintamos 4 pedazos. Ese 4 va arriba.', { n: 4, t: 'arriba: cuántas se toman', r: '4/7' }],
        ['El de arriba se llama numerador: cuenta cuántos pedazos tomamos.', { r: 'numerador: 4' }],
        ['4/7 se lee «cuatro séptimos». Así: medios, tercios, cuartos, quintos, sextos.', { t: 'cuatro séptimos' }],
        ['Si abajo hay un número grande, los pedazos son más pequeños.', { d: 10, n: 1, t: 'un décimo es pequeño', r: '1/10' }],
      ], 'Abajo: en cuántas partes iguales. Arriba: cuántas se toman.'),
      xpHaz('casillas', 'Escribe la fracción de cada caso: **arriba** lo tomado y **abajo** el total de pedazos iguales.',
        { filas: [{ tex: '$\\text{3 de 7 pedazos}$', r: '3/7' }, { tex: '$\\text{2 de 9 pedazos}$', r: '2/9' }], fichas: ['3/7', '7/3', '2/9', '9/2', '7/9'], pista: 'El número de pedazos en que se partió todo va abajo.' }, 'Primero abajo el total, arriba lo tomado.')],
    ['Una parte de un grupo',
      mira(grupos, 'El entero no tiene que ser una sola cosa: también puede ser un **grupo** de objetos.', { total: 15, g: 0, k: 0, t: '', r: '' }, [
        ['Tienes 15 botones. Todo el grupo es el entero.', { t: '15 botones', r: 'el entero' }],
        ['Para sacar dos tercios, primero repartimos los botones en 3 grupos iguales.', { g: 3, t: 'tres grupos iguales', r: '15 ÷ 3 = 5' }],
        ['Cada grupo es un tercio y tiene 5 botones.', { k: 5, t: 'un tercio', r: '1/3 de 15 = 5' }],
        ['Dos tercios son dos grupos: 10 botones.', { k: 10, t: 'dos tercios', r: '2/3 de 15 = 10' }],
        ['También sirve contar clases: si hay 10 botones azules de 15, son 10/15 del grupo.', { g: 0, t: 'azules del total', r: '10/15' }],
        ['Ojo: abajo va siempre el total del grupo, no los que faltan.', { t: 'abajo, el total' }],
      ], 'Parte de un grupo: reparte en grupos iguales y toma los que pide el numerador.'),
      mira(grupos, 'Paso a paso: un grupo con **dos clases** de cosas. La pregunta es cuál fracción es cada clase.', { total: 10, g: 0, k: 0, t: '', r: '' }, [
        ['En una finca hay 7 gallinas y 3 patos. Todos juntos son el grupo.', { t: '7 gallinas y 3 patos', r: '7 + 3 = 10' }],
        ['Abajo va el total de animales, que es diez.', { r: 'abajo: 10' }],
        ['Para las gallinas, arriba van las gallinas: siete.', { k: 7, t: 'las gallinas', r: '7/10' }],
        ['Para los patos, arriba van los patos: tres.', { t: 'los patos: los otros 3', r: '3/10' }],
        ['Juntas, las dos fracciones completan el grupo: diez décimos.', { k: 10, t: 'todo el grupo', r: '7/10 y 3/10' }],
      ], 'Arriba la clase que se pregunta; abajo, todo el grupo.'),
      xpHaz('casillas', 'En una caja hay **24** colores. Reparte en grupos iguales y toma lo que pide cada fracción.',
        { filas: [{ tex: '$\\tfrac{1}{4}\\text{ de }24$', r: '6' }, { tex: '$\\tfrac{3}{4}\\text{ de }24$', r: '18' }], fichas: ['6', '18', '4', '8', '21'], pista: 'Halla primero cuánto tiene un grupo.' }, 'Un grupo tiene 6; tres grupos, 18.')],
    ['La fracción en la recta',
      mira(recta, 'Las fracciones también son **puntos** de una recta numérica, entre los números enteros.', { d: 3, hi: 2, k: 0, t: '', r: '' }, [
        ['Una recta con los enteros 0, 1 y 2. Cada unidad está partida en 3.', { t: 'tercios en la recta' }],
        ['Del 0 damos un salto de un tercio.', { k: 1, r: '1/3' }],
        ['Con dos saltos llegamos a dos tercios.', { k: 2, r: '2/3' }],
        ['Con tres saltos completamos el 1: tres tercios son un entero.', { k: 3, r: '3/3 = 1' }],
        ['Podemos seguir: cuatro tercios quedan pasado el 1.', { k: 4, r: '4/3' }],
        ['Cada salto es igual. El de arriba cuenta saltos; el de abajo, su tamaño.', { k: 5, t: 'cinco saltos de un tercio', r: '5/3' }],
      ], 'En la recta: parte cada unidad en las partes de abajo y salta las veces de arriba.', 164),
      xpHaz('dibujo', 'Cada unidad está en **cuartos**. Lleva el punto a $\\tfrac{5}{4}$.', { dib: recta, v: { d: 4, hi: 2, k: 0, t: '', r: '' }, alto: 200,
        manijas: [sl('k', 0, 8, 'saltos de un cuarto')], metas: { k: 5 }, pista: 'Cuenta saltos desde el 0, sin detenerte en el 1.' }, 'Cinco cuartos: un entero y un cuarto más.')],
    ['Más de un entero',
      mira(tortas, '¿Qué pasa si el numerador es **mayor** que el denominador? Hacen falta más tortas.', { d: 3, n: 2, t: '', r: '' }, [
        ['Dos tercios de torta: menos que una torta. Se llama fracción propia.', { t: 'propia: menos de 1', r: '2/3' }],
        ['Tres tercios completan una torta. Eso es igual a 1.', { n: 3, t: 'igual a un entero', r: '3/3 = 1' }],
        ['Con cuatro tercios ya se necesita una segunda torta.', { n: 4, t: 'más de un entero', r: '4/3' }],
        ['Siete tercios llenan dos tortas y sobra un tercio.', { n: 7, t: 'siete tercios', r: '7/3' }],
        ['Si arriba es mayor que abajo, se llama fracción impropia.', { t: 'impropia: más de 1' }],
        ['Compara: arriba menor, menos de 1; iguales, 1; arriba mayor, más de 1.', { r: '2/3, 3/3, 7/3' }],
      ], 'Propia: menos de 1. Igual: vale 1. Impropia: más de 1.', 184),
      xpHaz('casillas', '¿Cuántos **enteros** son estas fracciones?', { filas: [{ tex: '$\\tfrac{4}{4}$', r: '1' }, { tex: '$\\tfrac{10}{5}$', r: '2' }, { tex: '$\\tfrac{9}{3}$', r: '3' }], fichas: ['1', '2', '3', '5', '4'], pista: 'Cada entero necesita tantos pedazos como diga el número de abajo.' }, 'Se cuenta cuántos grupos completos caben.')],
    ['Número mixto',
      mira(tortas, 'Una impropia se puede decir de otra forma: **enteros y un pedazo**. Eso es un número mixto.', { d: 4, n: 9, t: '', r: '' }, [
        ['Aquí hay nueve cuartos: nueve porciones de un cuarto.', { t: 'nueve cuartos', r: '9/4' }],
        ['Con cuatro porciones se llena una torta. Con ocho, dos.', { t: 'dos tortas llenas', r: '4 + 4 = 8' }],
        ['Sobra una porción. En total: dos enteros y un cuarto.', { t: 'dos enteros y un cuarto', r: '2 1/4' }],
        ['Se escribe el entero grande y la fracción al lado: 2 1/4.', { r: '9/4 = 2 1/4' }],
        ['Al revés: tres enteros y dos quintos son tres veces cinco, más dos.', { d: 5, n: 17, t: '3 enteros y 2 quintos', r: '3 · 5 + 2 = 17' }],
        ['O sea, 17 quintos. Se multiplica el entero por el de abajo y se suma el de arriba.', { r: '3 2/5 = 17/5' }],
      ], 'Mixto a impropia: entero por denominador, más numerador.', 184),
      xpHaz('casillas', 'Pasa de una forma a la otra.', { filas: [{ tex: '$\\tfrac{10}{3}$', r: '3 y 1/3' }, { tex: '$2\\,\\tfrac{3}{7}$', r: '17/7' }], fichas: ['3 y 1/3', '1 y 3/3', '17/7', '5/7', '13/7'], pista: 'En la primera forma grupos de tres; en la segunda, multiplica y suma.' }, '10 tercios son 3 grupos y sobra 1; 2 · 7 + 3 = 17.')],
    ['Errores comunes',
      mira(entero, 'Cuatro tropiezos típicos. Míralos una vez para **no caer** en ellos.', { d: 5, n: 2, mal: 0, t: '', r: '' }, [
        ['Error 1: contar lo no pintado. Aquí se pintaron 2 de 5, no 3.', { t: 'lo que se pide', r: '2/5, no 3/5' }],
        ['Error 2: comparar pintados con sin pintar. 2 de 3 no es la fracción del entero.', { r: '2/3 está mal' }],
        ['Abajo va el total de partes: aquí 5, no las que sobran.', { t: 'abajo: todas las partes', r: '2/5' }],
        ['Error 3: pedazos desiguales. Si no son iguales, no hay fracción que valga.', { mal: 1, t: 'cortes disparejos', r: 'no vale' }],
        ['Error 4: leer al revés. 5/4 es más de 1, 4/5 es menos de 1.', { mal: 0, d: 5, n: 4, t: '4/5 es menos de 1', r: '5/4 no es 4/5' }],
      ], 'Antes de escribir: ¿son iguales los pedazos? ¿cuántos hay en total? ¿cuántos se piden?'),
      xpHaz('casillas', 'En una canasta hay 7 aguacates y 4 limones. Fracción **de la canasta** que es cada fruta.',
        { filas: [{ tex: '$\\text{aguacates}$', r: '7/11' }, { tex: '$\\text{limones}$', r: '4/11' }], fichas: ['7/11', '4/11', '7/4', '4/7', '1/11'], pista: 'El entero es la canasta completa: cuenta todas las frutas.' }, 'Abajo va el total de frutas: 11.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En un salón de **28** estudiantes, $\\tfrac{4}{7}$ usan gafas. Mueve la perilla hasta cuántos son.', { dib: (v, K) => grupos({ total: 28, g: 0, k: v.k, t: '28 estudiantes', r: '' }, K), v: { k: 0 }, alto: 232,
        manijas: [sl('k', 0, 28, 'con gafas')], metas: { k: 16 }, pista: 'Parte 28 en 7 grupos iguales y toma cuatro.' }, '28 ÷ 7 = 4 y 4 · 4 = 16 estudiantes.')],
  ], 'Fracción: partes iguales de un entero, en una torta, un grupo o la recta.');

  // ============================================================================================= 2 · equivalentes y comparar
  xpLec('ari-fracciones-2', [
    ['Desde cero: la misma cantidad, otro nombre',
      xpMira('barras', 'Dos fracciones distintas pueden decir **exactamente la misma cantidad**.', {}, [
        ['Media panela: una parte de dos.', { barras: [{ n: 1, d: 2, label: '1/2' }] }],
        ['Ahora la misma panela en cuatro: tomamos dos. Ocupa lo mismo.', { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }] }],
        ['Y en ocho partes tomamos cuatro. Sigue llegando al mismo punto.', { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }, { n: 4, d: 8, label: '4/8' }] }],
        ['Las tres son la misma cantidad: las llamamos fracciones equivalentes.', { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }, { n: 4, d: 8, label: '4/8' }] }],
        ['Cambiaron el número de pedazos y su tamaño, pero no lo que se come.', { barras: [{ n: 4, d: 8, label: '4/8' }] }],
        ['Pregunta que vas a aprender a responder: ¿cómo saber si dos son equivalentes?', { barras: [{ n: 1, d: 3, label: '1/3' }, { n: 2, d: 6, label: '2/6' }] }],
      ], 'Equivalentes: distinto nombre, la misma cantidad.'),
      xpHaz('barras', 'Corta la barra en **12** partes y llénala hasta valer lo mismo que $\\tfrac{5}{6}$.', { meta: [5, 6], dpide: 12, cortar: true, d: 6, n: 0, pista: 'Cada sexto se vuelve dos pedazos más pequeños.' }, '5/6 es lo mismo que 10/12.')],
    ['Partir más fino: amplificar',
      mira(dos, 'Si cortas **cada pedazo** en varias partes iguales, la cantidad no cambia. Eso se llama amplificar.', { a: 4, b: 9, c: 4, e: 9, la: '4/9', lc: '4/9', t: '', r: '' }, [
        ['Arriba y abajo tenemos 4 pedazos de 9: la misma barra.', { t: 'cuatro novenos' }],
        ['En la de abajo cortamos cada noveno en 3. Ahora hay 27 pedazos.', { c: 12, e: 27, lc: '?', t: 'cada pedazo en 3', r: '9 · 3 = 27' }],
        ['Y los pintados también se partieron en 3: ahora son 12.', { lc: '12/27', r: '4 · 3 = 12' }],
        ['4/9 y 12/27 ocupan lo mismo.', { r: '4/9 = 12/27' }],
        ['Regla: multiplicar arriba y abajo por el mismo número no cambia el valor.', { t: 'misma cantidad', r: '× 3 y × 3' }],
        ['Sumar el mismo número arriba y abajo sí cambia el valor: eso no es amplificar.', { c: 7, e: 12, lc: '7/12', t: 'sumar 3 no sirve', r: '7/12 ≠ 4/9' }],
      ], 'Amplificar: arriba y abajo se multiplican por el mismo número.'),
      xpHaz('casillas', 'Amplifica: arriba va multiplicado por lo mismo que abajo.', { filas: [{ tex: '$\\tfrac{1}{3}$ con 12 abajo', r: '4/12' }, { tex: '$\\tfrac{3}{7}$ con 35 abajo', r: '15/35' }], fichas: ['4/12', '15/35', '10/12', '31/35', '3/12'], pista: 'Mira por cuánto se multiplicó el de abajo.' }, '1 · 4 = 4 y 3 · 5 = 15.')],
    ['Juntar pedazos: simplificar',
      mira(dos, 'Lo contrario: **agrupar** pedazos para que haya menos, pero más grandes. Eso es simplificar.', { a: 16, b: 28, c: 16, e: 28, la: '16/28', lc: '16/28', t: '', r: '' }, [
        ['16 de 28 pedazos pintados: son muchos pedacitos.', { t: 'dieciséis de veintiocho' }],
        ['Juntamos los pedazos de a dos. Quedan 14 bloques.', { c: 8, e: 14, lc: '8/14', t: 'bloques de 2', r: '28 ÷ 2 = 14' }],
        ['De ellos, 8 están pintados.', { r: '16 ÷ 2 = 8' }],
        ['Con bloques de 4: quedan 7 bloques y 4 pintados.', { c: 4, e: 7, lc: '4/7', t: 'bloques de 4', r: '16/28 = 4/7' }],
        ['Divides arriba y abajo por el mismo número, que debe dividir exacto a los dos.', { t: 'dividir arriba y abajo', r: '÷ 4 y ÷ 4' }],
      ], 'Simplificar: dividir arriba y abajo por el mismo número, sin dejar residuo.'),
      xpHaz('casillas', 'Divide arriba y abajo por el número indicado.', { filas: [{ tex: '$\\tfrac{12}{15}$ entre 3', r: '4/5' }, { tex: '$\\tfrac{10}{14}$ entre 2', r: '5/7' }], fichas: ['4/5', '5/7', '9/12', '8/12', '6/7'], pista: 'Haz la división por separado arriba y abajo.' }, '12 ÷ 3 = 4, 15 ÷ 3 = 5.')],
    ['La forma más simple',
      mira(dos, 'Seguimos dividiendo hasta que ningún número, salvo el **1**, divida a los dos.', { a: 30, b: 54, c: 30, e: 54, la: '30/54', lc: '30/54', t: '', r: '' }, [
        ['Queremos la forma más simple de 30/54.', { t: 'treinta cincuenta y cuatroavos' }],
        ['Vamos a dividir arriba y abajo varias veces, mientras se pueda hacer sin que sobre nada.', { t: 'dividir por partes' }],
        ['Los dos son pares: dividimos entre 2.', { c: 15, e: 27, lc: '15/27', r: '30/54 = 15/27' }],
        ['15 y 27 se dividen entre 3.', { c: 5, e: 9, lc: '5/9', r: '15/27 = 5/9' }],
        ['5 y 9 no comparten ningún divisor mayor que 1: terminamos.', { t: 'forma irreducible', r: '5/9' }],
        ['Atajo: dividir una sola vez por el mayor número que sirva, aquí el 6.', { r: '30 ÷ 6 = 5' }],
        ['Esta se llama fracción irreducible: ya no se puede reducir más.', { t: 'ya no se puede más' }],
      ], 'Irreducible: arriba y abajo solo comparten el 1.'),
      xpHaz('casillas', 'Simplifica hasta el final.', { filas: [{ tex: '$\\tfrac{18}{24}$', r: '3/4' }, { tex: '$\\tfrac{21}{49}$', r: '3/7' }], fichas: ['3/4', '3/7', '9/12', '6/8', '7/3'], pista: 'Busca el número más grande que divide a los dos.' }, '18 y 24 entre 6; 21 y 49 entre 7.')],
    ['Comparar con el mismo tamaño',
      mira(dos, '¿Cuál es mayor: 4/9 o 5/12? Primero hacemos que los pedazos sean **del mismo tamaño**.', { a: 4, b: 9, c: 5, e: 12, la: '4/9', lc: '5/12', t: '', r: '' }, [
        ['Los pedazos son de tamaños distintos: no se pueden contar juntos.', { t: 'tamaños distintos' }],
        ['36 se divide exacto entre 9 y entre 12.', { t: 'partes de 36', r: '36 sirve para las dos' }],
        ['4/9 amplificado por 4 es 16/36.', { a: 16, b: 36, la: '16/36', r: '4/9 = 16/36' }],
        ['5/12 amplificado por 3 es 15/36.', { c: 15, e: 36, lc: '15/36', r: '5/12 = 15/36' }],
        ['Ahora los pedazos son iguales: 16 es más que 15.', { t: 'se cuentan', r: '16/36 > 15/36' }],
        ['Por eso 4/9 es mayor que 5/12. El signo > se lee «mayor que».', { r: '4/9 > 5/12' }],
        ['Y el signo < se lee «menor que»: la punta señala siempre a la más pequeña.', { r: '5/12 < 4/9' }],
      ], 'Con el mismo tamaño de pedazo, gana la que tenga más pedazos.'),
      mira(dos, 'Paso a paso: buscar una fracción **en medio** de dos que parecen vecinas.', { a: 1, b: 5, c: 2, e: 5, la: '1/5', lc: '2/5', t: '', r: '' }, [
        ['Entre 1/5 y 2/5 no parece haber ningún quinto.', { t: 'nada en medio', r: '1/5 y 2/5' }],
        ['Cortamos cada quinto en dos: ahora son décimos.', { a: 2, b: 10, c: 4, e: 10, la: '2/10', lc: '4/10', r: '2/10 y 4/10' }],
        ['Entre 2 y 4 décimos aparece 3 décimos.', { c: 3, lc: '3/10', t: 'en medio', r: '3/10' }],
        ['Entonces 1/5 es menor que 3/10, y 3/10 es menor que 2/5.', { r: '1/5 < 3/10 < 2/5' }],
        ['Si todavía no aparece un hueco, corta más fino todavía.', { t: 'más partes, más huecos' }],
      ], 'Para meter una fracción en medio, usa pedazos más pequeños.'),
      xpHaz('casillas', 'Pon la fracción **mayor** de cada pareja. Pista: pasa las dos a doceavos.', { filas: [{ tex: '$\\tfrac{3}{4}\\text{ o }\\tfrac{5}{12}$', r: '3/4' }, { tex: '$\\tfrac{2}{3}\\text{ o }\\tfrac{7}{12}$', r: '2/3' }], fichas: ['3/4', '5/12', '2/3', '7/12'], pista: 'En doceavos: ¿cuántos vale cada una?' }, '3/4 = 9/12 y 2/3 = 8/12.')],
    ['Comparar con la mitad',
      mira(dos, 'A veces no hace falta calcular. Mira de qué lado de **la mitad** cae cada una.', { a: 4, b: 9, c: 6, e: 11, la: '4/9', lc: '6/11', t: '', r: '' }, [
        ['¿Cuántos novenos son la mitad? Cuatro y medio. Así que 4/9 queda antes.', { t: '4/9 es menos que 1/2', r: '4 es menos que 4.5' }],
        ['¿Y 6/11? La mitad son 5 y medio onceavos: 6 es más.', { t: '6/11 es más que 1/2', r: '6 es más que 5.5' }],
        ['Entonces 4/9 es menor que 6/11, sin sacar denominador común.', { r: '4/9 < 6/11' }],
        ['Otro atajo: mismo número arriba. Cinco pedazos de cuáles son más grandes.', { a: 5, b: 9, c: 5, e: 11, la: '5/9', lc: '5/11', t: 'mismo numerador', r: '' }],
        ['Los novenos son más grandes que los onceavos: 5/9 gana.', { r: '5/9 > 5/11' }],
        ['Con el numerador igual, el denominador menor es la fracción mayor.', { t: 'menos partes, más grandes' }],
      ], 'Mitad como referencia; con igual numerador, gana el denominador menor.'),
      xpHaz('casillas', 'Pon la fracción **menor** de cada pareja.', { filas: [{ tex: '$\\tfrac{3}{10}\\text{ o }\\tfrac{4}{7}$', r: '3/10' }, { tex: '$\\tfrac{6}{13}\\text{ o }\\tfrac{6}{17}$', r: '6/17' }], fichas: ['3/10', '4/7', '6/13', '6/17'], pista: 'La primera con la mitad; la segunda, por el tamaño del pedazo.' }, '3/10 está antes de la mitad; los diecisieteavos son más pequeños.')],
    ['Errores comunes',
      mira(dos, 'Tres errores que engañan a cualquiera. Míralos **con la barra**.', { a: 1, b: 3, c: 2, e: 4, la: '1/3', lc: '2/4', t: '', r: '' }, [
        ['Sumar 1 arriba y abajo: 1/3 se vuelve 2/4.', { t: 'sumar no es amplificar' }],
        ['Las barras no miden lo mismo: 1/3 no es igual a 2/4.', { r: '1/3 ≠ 2/4' }],
        ['Error 2: «mayor número abajo, mayor fracción». 1/12 es más pequeña que 1/5.', { a: 1, b: 12, c: 1, e: 5, la: '1/12', lc: '1/5', t: 'pedazos más chicos', r: '1/12 < 1/5' }],
        ['Error 3: simplificar solo arriba. 6/10 no es 3/10.', { a: 6, b: 10, c: 3, e: 10, la: '6/10', lc: '3/10', t: 'solo arriba: mal', r: '' }],
        ['Hay que dividir los dos: 6/10 es 3/5.', { c: 3, e: 5, lc: '3/5', r: '6/10 = 3/5' }],
        ['Prueba rápida: una fracción y su versión simplificada deben ocupar lo mismo en la barra.', { t: 'comprueba con la barra' }],
      ], 'Lo que haces arriba, lo haces abajo, y siempre multiplicando o dividiendo.'),
      xpHaz('casillas', 'Pon la fracción que de verdad es igual.', { filas: [{ tex: '$\\tfrac{4}{14}$', r: '2/7' }, { tex: '$\\tfrac{5}{6}$', r: '15/18' }], fichas: ['2/7', '15/18', '2/14', '8/9', '4/7'], pista: 'Divide o multiplica arriba y abajo por lo mismo.' }, '4/14 entre 2; 5/6 por 3.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Nora leyó $\\tfrac{7}{10}$ de un libro y Julio $\\tfrac{5}{8}$ del mismo. Pasa los dos a cuarentavos.', { filas: [{ tex: '$\\tfrac{7}{10}$', r: '28/40' }, { tex: '$\\tfrac{5}{8}$', r: '25/40' }], fichas: ['28/40', '25/40', '37/40', '35/40', '30/40'], pista: 'Cuántas veces cabe 10 en 40, y cuántas 8.' }, 'Nora leyó más: 28 contra 25 de 40.')],
  ], 'Equivalentes: multiplicar o dividir arriba y abajo. Para comparar, pedazos del mismo tamaño.');

  // ============================================================================================= 3 · sumar y restar
  xpLec('ari-fracciones-3', [
    ['Desde cero: juntar pedazos iguales',
      mira(junta, 'Sumar es **juntar**. Con fracciones se juntan pedazos del mismo tamaño y se cuentan.', { d: 11, a: 0, b: 0, t: '', r: '' }, [
        ['Una barra de 11 cuadros: cada cuadro es un onceavo.', { t: 'onceavos' }],
        ['Primero tomamos 2 cuadros.', { a: 2, r: '2/11' }],
        ['Luego otros 5, del mismo tamaño.', { b: 5, r: '2/11 + 5/11' }],
        ['En total hay 7 cuadros pintados.', { t: 'se cuentan los cuadros', r: '2/11 + 5/11 = 7/11' }],
        ['El 11 de abajo no cambia: solo dice el tamaño del cuadro.', { r: 'abajo queda 11' }],
        ['Es como contar frutas: 2 mangos más 5 mangos son 7 mangos.', { t: '2 + 5 = 7 onceavos' }],
        ['Las frutas del mismo tipo se cuentan juntas; los pedazos del mismo tamaño también.', { r: 'mismo tipo, mismo tamaño' }],
      ], 'Mismo tamaño de pedazo: se suman los de arriba y el de abajo no cambia.'),
      xpHaz('dibujo', 'Pinta primero $\\tfrac{5}{12}$ (azul) y después $\\tfrac{4}{12}$ (amarillo).', { dib: junta, v: { d: 12, a: 0, b: 0, t: '', r: '' }, alto: 256,
        manijas: [sl('a', 0, 12, 'primero'), sl('b', 0, 12, 'después')], metas: { a: 5, b: 4 }, pista: 'Cada perilla cuenta cuadros de la barra de doce.' }, 'Juntos son 9 de los 12 cuadros.')],
    ['Sumar y restar con el mismo abajo',
      mira(junta, 'Restar es **quitar**: de lo que hay, se sacan pedazos del mismo tamaño.', { d: 8, a: 7, b: 0, t: '', r: '' }, [
        ['Quedaron 7 octavos de una torta.', { t: 'hay 7 octavos', r: '7/8' }],
        ['Alguien come 2 octavos.', { a: 5, t: 'quitamos 2', r: '7/8 − 2/8' }],
        ['Al final quedan 5 octavos.', { r: '7/8 − 2/8 = 5/8' }],
        ['Si sumas y pasas del entero, el resultado es una impropia.', { a: 6, b: 5, t: 'más de un entero', r: '6/8 + 5/8 = 11/8' }],
        ['11 octavos son 1 entero y 3 octavos.', { r: '11/8 = 1 3/8' }],
        ['Siempre mira primero que los de abajo sean iguales.', { t: 'mismo abajo, listo' }],
        ['Si no lo son, todavía no se puede operar: toca igualarlos, como verás enseguida.', { t: 'primero igualar' }],
      ], 'Con el mismo denominador: se suman o restan los numeradores.'),
      xpHaz('casillas', 'Cuenta pedazos del mismo tamaño.', { filas: [{ tex: '$\\tfrac{9}{13} - \\tfrac{4}{13}$', r: '5/13' }, { tex: '$\\tfrac{5}{7} + \\tfrac{3}{7}$', r: '8/7' }], fichas: ['5/13', '8/7', '13/13', '8/14', '5/26'], pista: 'El número de abajo no se toca.' }, '9 − 4 = 5 y 5 + 3 = 8.')],
    ['Pedazos distintos no se suman',
      mira(dos, '¿Y si los pedazos tienen **tamaños distintos**? No se pueden contar todavía.', { a: 1, b: 2, c: 1, e: 5, la: '1/2', lc: '1/5', t: '', r: '' }, [
        ['Media barra y un quinto de barra: tamaños diferentes.', { t: 'tamaños distintos' }],
        ['Decir «2 pedazos» no dice cuánto hay.', { r: '¿dos qué?' }],
        ['Cortamos cada medio en 5: ahora hay décimos.', { a: 5, b: 10, la: '5/10', t: 'ahora en décimos', r: '1/2 = 5/10' }],
        ['Cada quinto en 2: también décimos.', { c: 2, e: 10, lc: '2/10', r: '1/5 = 2/10' }],
        ['Ya son del mismo tamaño: 5 más 2 son 7 décimos.', { r: '5/10 + 2/10 = 7/10' }],
        ['A ese tamaño que sirve a las dos lo llamamos denominador común.', { t: 'denominador común: 10' }],
      ], 'Primero se igualan los tamaños; después se suman.'),
      xpHaz('barras', 'Corta en **6** partes y llena lo que vale $\\tfrac{1}{3}$: así se prepara para sumarlo con sextos.', { meta: [1, 3], dpide: 6, cortar: true, d: 3, n: 0, pista: 'Cada tercio son dos sextos.' }, '1/3 es 2/6.')],
    ['El denominador común más pequeño',
      mira(dos, '¿Qué tamaño conviene? El **más pequeño** número que se divide exacto entre los dos.', { a: 3, b: 10, c: 1, e: 4, la: '3/10', lc: '1/4', t: '', r: '' }, [
        ['Queremos sumar 3/10 y 1/4.', { t: 'diez y cuatro' }],
        ['Múltiplos de 10: 10, 20, 30, 40.', { r: '10, 20, 30, 40' }],
        ['Múltiplos de 4: 4, 8, 12, 16, 20.', { r: '4, 8, 12, 16, 20' }],
        ['El primero que aparece en las dos listas es 20.', { r: 'común: 20' }],
        ['Ahora 3/10 es 6/20 y 1/4 es 5/20.', { a: 6, b: 20, c: 5, e: 20, la: '6/20', lc: '5/20', r: '6/20 y 5/20' }],
        ['El 40 también sirve, pero hace cuentas más largas.', { t: '20 es el más pequeño' }],
        ['Para dos números sin nada en común, como 4 y 7, el más pequeño es su producto: 28.', { t: '4 y 7 comparten 28' }],
      ], 'Denominador común más pequeño: el primer múltiplo que comparten los dos.'),
      xpHaz('casillas', '¿Cuál es el denominador común **más pequeño**?', { filas: [{ tex: '$\\tfrac{1}{6}\\text{ y }\\tfrac{1}{10}$', r: '30' }, { tex: '$\\tfrac{1}{9}\\text{ y }\\tfrac{1}{12}$', r: '36' }], fichas: ['30', '36', '60', '108', '16'], pista: 'Escribe los múltiplos del mayor y busca el primero que sirva para el otro.' }, '30 y 36 son los primeros que comparten.')],
    ['Sumar y restar con distintos',
      mira(junta, 'Ahora el proceso completo: **igualar, operar y revisar**.', { d: 20, a: 0, b: 0, t: '', r: '' }, [
        ['Pintamos 6 veinteavos, que valen 3/10.', { a: 6, t: '3/10 son 6/20', r: '6/20' }],
        ['Añadimos 5 veinteavos, que valen 1/4.', { b: 5, t: '1/4 son 5/20', r: '6/20 + 5/20' }],
        ['En total, 11 veinteavos.', { r: '3/10 + 1/4 = 11/20' }],
        ['Para restar se hace igual: 4/5 menos 1/3. El común es 15.', { d: 15, a: 12, b: 0, t: '4/5 son 12/15', r: '12/15' }],
        ['Quitamos 1/3, que son 5 quinceavos.', { a: 7, t: 'quitamos 5/15', r: '12/15 − 5/15' }],
        ['Contamos lo que sobra: quedan 7 quinceavos.', { r: '4/5 − 1/3 = 7/15' }],
      ], 'Igualar los de abajo, y luego sumar o restar los de arriba.'),
      mira(junta, 'Paso a paso: ¿cuánto **se gastó** si sabes cuánto había y cuánto quedó?', { d: 10, a: 8, b: 0, t: '', r: '' }, [
        ['Un galón estaba lleno hasta 4/5. Luego marcó solo 1/2.', { t: 'había 4/5, quedó 1/2' }],
        ['Los dos tamaños distintos se pasan a décimos.', { r: '4/5 = 8/10, 1/2 = 5/10' }],
        ['Lo gastado es lo que había menos lo que quedó.', { t: 'había − quedó', r: '8/10 − 5/10' }],
        ['Quitamos 5 décimos de los 8 que había.', { a: 3, r: '8/10 − 5/10 = 3/10' }],
        ['Se gastaron 3 décimos del galón. Comprueba: 3/10 más 5/10 son 8/10.', { t: 'comprobar sumando', r: 'se gastó 3/10' }],
      ], 'Lo que se gastó es la diferencia entre antes y después.'),
      xpHaz('casillas', 'Iguala los de abajo antes de operar.', { filas: [{ tex: '$\\tfrac{1}{2} + \\tfrac{2}{7}$', r: '11/14' }, { tex: '$\\tfrac{5}{6} - \\tfrac{2}{9}$', r: '11/18' }], fichas: ['11/14', '11/18', '3/9', '3/15', '9/14'], pista: 'El común de 2 y 7 es 14; el de 6 y 9 es 18.' }, '7/14 + 4/14 y 15/18 − 4/18.')],
    ['Con números mixtos',
      mira(junta, 'Con **enteros y pedazos**, conviene pasarlo todo a pedazos del mismo tamaño.', { d: 5, a: 0, b: 0, t: '', r: '' }, [
        ['3 enteros menos 1 y 2/5. ¿Cuánto queda?', { t: '3 − 1 2/5' }],
        ['Tres enteros son 15 quintos.', { a: 5, b: 10, r: '3 = 15/5' }],
        ['Uno y dos quintos son 7 quintos.', { t: '1 2/5 = 7/5', r: '7/5' }],
        ['Restamos: 15 quintos menos 7 son 8 quintos.', { a: 5, b: 3, r: '15/5 − 7/5 = 8/5' }],
        ['Ocho quintos son 1 entero y 3 quintos.', { t: '8/5 = 1 3/5' }],
        ['Si sumas mixtos, es igual: primero todo a pedazos, después a sumar.', { r: '1 3/5' }],
        ['Al final, si quieres, convierte la respuesta otra vez a número mixto.', { t: 'volver a mixto' }],
      ], 'Un mixto se vuelve impropia y luego se opera.'),
      xpHaz('casillas', 'Pasa primero cada mixto a pedazos.', { filas: [{ tex: '$1\\,\\tfrac{2}{7} + \\tfrac{3}{7}$', r: '12/7' }, { tex: '$2 - \\tfrac{5}{9}$', r: '13/9' }], fichas: ['12/7', '13/9', '6/7', '3/9', '15/7'], pista: 'Un entero son tantos pedazos como diga el de abajo.' }, '9/7 + 3/7 y 18/9 − 5/9.')],
    ['Errores comunes',
      mira(dos, 'El error más famoso: sumar **arriba con arriba y abajo con abajo**.', { a: 1, b: 2, c: 2, e: 4, la: '1/2', lc: '2/4', t: '', r: '' }, [
        ['Media más media: alguien suma 1 + 1 y 2 + 2.', { t: '¿1/2 + 1/2 = 2/4?' }],
        ['Pero 2/4 es media barra. Dos mitades deben ser un entero.', { r: '2/4 es solo la mitad' }],
        ['Lo correcto: 1/2 + 1/2 = 2/2, un entero.', { c: 2, e: 2, lc: '2/2', t: 'lo correcto', r: '1/2 + 1/2 = 1' }],
        ['Otro error: sumar los de arriba sin igualar antes los tamaños.', { a: 1, b: 3, c: 1, e: 6, la: '1/3', lc: '1/6', t: 'tamaños distintos', r: '' }],
        ['1/3 + 1/6 es 2/6 + 1/6, no 2/6.', { a: 2, b: 6, la: '2/6', r: '2/6 + 1/6 = 3/6' }],
        ['Antes de entregar, pregunta si el resultado tiene sentido: debe ser mayor que cada sumando.', { t: '¿tiene sentido?' }],
      ], 'El de abajo no se suma: dice el tamaño del pedazo.'),
      mira(junta, 'Paso a paso: ¿cuándo una suma completa **exactamente un entero**?', { d: 8, a: 5, b: 0, t: '', r: '' }, [
        ['Tenemos 5 octavos pintados de una barra.', { t: '5 octavos', r: '5/8' }],
        ['Para llegar al entero, faltan 3 octavos.', { b: 3, r: '5/8 + 3/8 = 8/8' }],
        ['Arriba quedó igual que abajo: eso es exactamente 1.', { t: 'un entero completo', r: '8/8 = 1' }],
        ['Con tamaños distintos, primero igualas: 1/4 más 6/8 son 2/8 más 6/8.', { a: 2, b: 6, t: '1/4 = 2/8', r: '1/4 + 6/8 = 8/8' }],
        ['También sirve para armar pedazos: tres tamaños que juntos llenen una marca.', { a: 4, b: 2, t: 'llenar hasta la marca', r: '1/2 + 2/8 = 6/8' }],
      ], 'La suma es 1 cuando, ya igualada, arriba y abajo coinciden.'),
      xpHaz('casillas', 'Elige el resultado correcto, no el del error.', { filas: [{ tex: '$\\tfrac{1}{4} + \\tfrac{1}{4}$', r: '2/4' }, { tex: '$\\tfrac{1}{5} + \\tfrac{1}{2}$', r: '7/10' }], fichas: ['2/4', '7/10', '2/8', '2/7'], pista: 'Primero iguala el tamaño; el de abajo no se suma.' }, '2/4 es media; y 2/10 + 5/10 = 7/10.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Para ir al colegio, Iván hace $\\tfrac{2}{7}$ del camino en bus y $\\tfrac{1}{2}$ en bici. ¿Cuánto lleva y cuánto falta?', { filas: [{ tex: '$\\text{lleva}$', r: '11/14' }, { tex: '$\\text{falta}$', r: '3/14' }], fichas: ['11/14', '3/14', '3/9', '6/9', '9/14'], pista: 'Pasa todo a catorceavos; el camino completo son 14/14.' }, '4/14 + 7/14 = 11/14, faltan 3/14.')],
  ], 'Para sumar y restar: igualar el tamaño, operar arriba y simplificar si se puede.');

  // ============================================================================================= 4 · multiplicar y dividir
  xpLec('ari-fracciones-4', [
    ['Desde cero: varias veces un pedazo',
      mira(junta, 'Multiplicar un número por una fracción es **repetir** el pedazo varias veces.', { d: 7, a: 0, b: 0, t: '', r: '' }, [
        ['Cada vaso lleva 2/7 de una jarra.', { t: 'un vaso: 2/7' }],
        ['Un vaso: 2 séptimos.', { a: 2, r: '2/7' }],
        ['Dos vasos: 2 más 2, son 4 séptimos.', { a: 2, b: 2, r: '2 · 2/7 = 4/7' }],
        ['Tres vasos: 6 séptimos.', { b: 4, r: '3 · 2/7 = 6/7' }],
        ['Regla: se multiplica solo el de arriba por las veces.', { t: 'veces por numerador', r: '3 · 2 = 6' }],
        ['El tamaño del pedazo, 7, no cambia.', { r: '6/7' }],
        ['Si el resultado pasa de un entero, queda una fracción impropia y está perfecto.', { t: 'puede pasar de 1' }],
      ], 'Número por fracción: se multiplica el numerador y el denominador queda igual.'),
      xpHaz('casillas', 'Repite el pedazo las veces que se piden.', { filas: [{ tex: '$5 \\cdot \\tfrac{2}{11}$', r: '10/11' }, { tex: '$4 \\cdot \\tfrac{3}{5}$', r: '12/5' }], fichas: ['10/11', '12/5', '7/11', '12/20', '10/55'], pista: 'Solo el de arriba se multiplica.' }, '5 · 2 = 10 y 4 · 3 = 12.')],
    ['Una parte de otra parte',
      mira(area, '¿Qué significa **2/3 de 5/7**? Tomar una parte de algo que ya es una parte.', { c: 7, a: 0, f: 1, b: 0, t: '', r: '' }, [
        ['Un terreno cortado en 7 franjas.', { t: '7 franjas' }],
        ['Pintamos 5 franjas: eso es 5/7.', { a: 5, r: '5/7' }],
        ['Ahora cortamos en 3 filas.', { f: 3, t: 'y en 3 filas', r: 'quedan 21 casillas' }],
        ['De lo pintado, tomamos 2 de las 3 filas.', { b: 2, t: '2/3 de 5/7' }],
        ['Quedan 2 por 5, o sea 10 casillas, de las 21.', { r: '10/21' }],
        ['Por eso 2/3 por 5/7 es 10/21.', { t: '«de» es «por»', r: '2/3 · 5/7 = 10/21' }],
        ['La palabra «de» entre dos fracciones siempre se traduce como multiplicación.', { r: '«2/3 de 5/7»' }],
      ], 'La parte de una parte se multiplica.'),
      xpHaz('dibujo', 'Pinta en el rectángulo $\\tfrac{1}{2}$ de $\\tfrac{3}{5}$: primero las franjas y luego las filas.', { dib: area, v: { c: 5, a: 0, f: 2, b: 0, t: 'la mitad de 3/5', r: '' }, alto: 260,
        manijas: [sl('a', 0, 5, 'franjas'), sl('b', 0, 2, 'filas')], metas: { a: 3, b: 1 }, pista: 'Primero las tres quintas partes; después la mitad de las filas.' }, '3 casillas de 10: 3/10.')],
    ['Multiplicar arriba y abajo',
      mira(area, 'La regla corta: **arriba por arriba** y **abajo por abajo**. Después se simplifica.', { c: 4, a: 3, f: 5, b: 2, t: '', r: '' }, [
        ['Queremos 2/5 de 3/4.', { t: '2/5 · 3/4' }],
        ['Arriba: 2 por 3 son 6 casillas pintadas.', { r: 'arriba 2 · 3 = 6' }],
        ['Abajo: 5 por 4 son 20 casillas en total.', { r: 'abajo 5 · 4 = 20' }],
        ['El resultado es 6/20.', { r: '6/20' }],
        ['Dividimos entre 2 arriba y abajo: 3/10.', { r: '6/20 = 3/10' }],
        ['También se puede simplificar antes, entre un número de arriba y uno de abajo.', { t: 'simplificar antes' }],
      ], 'Multiplicar: numerador por numerador y denominador por denominador.', 196),
      mira(area, 'Paso a paso: cuando los números son grandes, conviene **simplificar antes** de multiplicar.', { c: 7, a: 3, f: 6, b: 1, t: '', r: '' }, [
        ['Queremos 9/14 por 7/12.', { t: '9/14 · 7/12' }],
        ['9 y 12 se dividen entre 3: quedan 3 y 4.', { r: '9 → 3 y 12 → 4' }],
        ['7 y 14 se dividen entre 7: quedan 1 y 2.', { t: 'simplificar en cruz', r: '7 → 1 y 14 → 2' }],
        ['Ahora la cuenta es pequeña: 3 por 1, y 2 por 4.', { r: '3/2 · 1/4' }],
        ['El resultado es 3 octavos, ya simplificado.', { t: 'resultado', r: '3 · 1 = 3 y 2 · 4 = 8' }],
      ], 'Simplificar antes deja números pequeños.', 196),
      xpHaz('casillas', 'Multiplica y simplifica el resultado.', { filas: [{ tex: '$\\tfrac{8}{15} \\cdot \\tfrac{5}{12}$', r: '2/9' }, { tex: '$\\tfrac{4}{7} \\cdot \\tfrac{7}{10}$', r: '2/5' }], fichas: ['2/9', '2/5', '13/27', '11/17', '9/10'], pista: 'Multiplica arriba y abajo y luego divide los dos por el mayor número posible.' }, '40/180 = 2/9 y 28/70 = 2/5.')],
    ['Dividir: cuántas veces cabe',
      mira(cabe, 'Dividir también es preguntar **cuántas veces cabe** una cantidad en otra.', { d: 5, L: 3, s: 1, k: 0, t: '', r: '' }, [
        ['Tienes 3 litros de chicha y vasos de 1/5 de litro.', { t: '3 litros, vasos de 1/5' }],
        ['En un litro caben 5 vasos.', { k: 5, r: '1 L = 5 vasos' }],
        ['En dos litros, 10 vasos.', { k: 10, r: '2 L = 10 vasos' }],
        ['En tres litros, 15 vasos.', { k: 15, r: '3 ÷ 1/5 = 15' }],
        ['Si el vaso es de 3/5, cada uno ocupa tres quintos.', { s: 3, k: 0, t: 'vaso de 3/5', r: '' }],
        ['El litro tiene 5 quintos, y 3 litros reúnen 15 quintos en total.', { r: '3 L = 15 quintos' }],
        ['Caben 5 vasos de 3/5 en 3 litros.', { k: 5, r: '3 ÷ 3/5 = 5' }],
      ], 'Dividir es contar cuántas veces cabe.', 164),
      mira(cabe, 'Paso a paso: cuando hay fracciones por los dos lados, primero se pasa todo al **mismo tamaño**.', { d: 6, L: 3, s: 5, k: 0, t: '', r: '' }, [
        ['¿Cuántas veces cabe 5/6 de litro en 5/2 litros?', { t: '5/2 ÷ 5/6' }],
        ['5/2 son 15/6: lo mismo en sextos.', { r: '5/2 = 15/6' }],
        ['Cada recipiente gasta 5 sextos.', { k: 1, t: 'un recipiente', r: '5/6' }],
        ['Dos recipientes gastan 10 sextos.', { k: 2, r: '10/6' }],
        ['Tres gastan 15 sextos: justo lo que hay. Caben 3.', { k: 3, t: 'caben 3', r: '15 ÷ 5 = 3' }],
      ], 'Mismo tamaño de pedazo: luego se dividen los de arriba.', 164),
      xpHaz('dibujo', '¿Cuántos vasos de $\\tfrac{2}{3}$ de litro caben en **4** litros? Mueve la perilla.', { dib: cabe, v: { d: 3, L: 4, s: 2, k: 0, t: '4 litros, vasos de 2/3', r: '' }, alto: 220,
        manijas: [sl('k', 0, 8, 'vasos')], metas: { k: 6 }, pista: 'Cada litro son 3 tercios y cada vaso gasta 2.' }, '12 tercios ÷ 2 = 6 vasos.')],
    ['Dividir es multiplicar al revés',
      mira(cabe, 'Un atajo: dividir entre una fracción es **multiplicar por ella volteada**.', { d: 5, L: 2, s: 2, k: 0, t: '', r: '' }, [
        ['¿Cuántos vasos de 2/5 en 2 litros?', { t: '2 ÷ 2/5' }],
        ['Cada litro son 5 quintos. Dos litros son 10 quintos.', { r: '2 · 5 = 10' }],
        ['Cada vaso gasta 2 quintos: caben 10 entre 2, o sea 5.', { k: 5, r: '10 ÷ 2 = 5' }],
        ['Hicimos 2 por 5 y entre 2: eso es multiplicar por 5/2.', { t: 'multiplicar por 5/2', r: '2 · 5/2 = 5' }],
        ['Voltear una fracción es cambiar arriba y abajo. Se llama recíproco.', { r: '2/5 → 5/2' }],
        ['Se voltea la segunda, la que divide. Nunca la primera.', { t: 'la segunda se voltea' }],
        ['Piensa en el recíproco como la fracción que, multiplicada por la original, da 1.', { r: '2/5 · 5/2 = 1' }],
      ], 'a ÷ b: multiplica a por b volteada.', 164),
      xpHaz('casillas', 'Divide multiplicando por la segunda volteada.', { filas: [{ tex: '$\\tfrac{2}{3} \\div \\tfrac{4}{7}$', r: '7/6' }, { tex: '$\\tfrac{4}{5} \\div \\tfrac{2}{15}$', r: '6' }], fichas: ['7/6', '6', '8/21', '8/75', '6/7'], pista: 'Cambia el ÷ por · y voltea la segunda; luego simplifica.' }, '14/12 = 7/6 y 60/10 = 6.')],
    ['Repartir un pedazo',
      mira(junta, '¿Y dividir una fracción entre un número? Es **repartirla** en partes iguales.', { d: 7, a: 4, b: 0, t: '', r: '' }, [
        ['Quedan 4/7 de una torta.', { t: 'quedan 4/7', r: '4/7' }],
        ['La repartimos entre 2: cada uno recibe la mitad de eso.', { a: 2, b: 2, r: '4/7 ÷ 2 = 2/7' }],
        ['Si entre 3 no alcanza exacto, se corta más fino.', { d: 21, a: 12, b: 0, t: 'cortes más finos', r: '4/7 = 12/21' }],
        ['12 veintiunavos entre 3: cada uno recibe 4.', { a: 4, r: '4/7 ÷ 3 = 4/21' }],
        ['Regla: multiplicar abajo por el número entre quien se reparte.', { t: 'multiplica abajo', r: '7 · 3 = 21' }],
        ['Es la misma regla: ÷ 3 es por 1/3, el recíproco de 3.', { t: '÷ 3 es · 1/3' }],
        ['Comprueba multiplicando: lo que recibe cada uno, por tres, devuelve lo repartido.', { r: '4/21 · 3 = 4/7' }],
      ], 'Fracción entre número: el número multiplica al denominador.'),
      xpHaz('casillas', 'Reparte: el número multiplica abajo.', { filas: [{ tex: '$\\tfrac{2}{5} \\div 3$', r: '2/15' }, { tex: '$\\tfrac{5}{8} \\div 2$', r: '5/16' }], fichas: ['2/15', '5/16', '6/5', '5/4', '2/8'], pista: 'El pedazo que recibe cada uno es más pequeño que el original.' }, '5 · 3 = 15 y 8 · 2 = 16.')],
    ['Errores comunes',
      mira(cabe, 'Dos creencias que fallan: «multiplicar **siempre agranda**» y «voltear la que sea».', { d: 5, L: 2, s: 1, k: 0, t: '', r: '' }, [
        ['10 por 1/5 no agranda: son 2. Es una parte de 10.', { t: 'por menos de 1, achica', r: '10 · 1/5 = 2' }],
        ['Dividir entre 1/5 sí agranda: caben 10 vasos en 2 litros.', { k: 10, t: 'entre menos de 1, agranda', r: '2 ÷ 1/5 = 10' }],
        ['Al dividir se voltea solo la segunda.', { t: 'solo la segunda', r: '' }],
        ['Al multiplicar no se busca denominador común.', { t: 'sin común al multiplicar', r: '' }],
        ['Y al sumar sí se necesita: no confundas las dos reglas.', { t: 'sumar: sí · por: no' }],
        ['Con más de 1 es al revés: 10 por 3/2 sube a 15; 15 entre 3/2 baja a 10.', { t: 'más de 1: al revés', r: '10 · 3/2 = 15' }],
      ], 'Antes de calcular, decide si el resultado debe crecer o achicarse.', 164),
      xpHaz('casillas', 'Piensa si debe crecer o achicarse y calcula.', { filas: [{ tex: '$15 \\cdot \\tfrac{1}{3}$', r: '5' }, { tex: '$15 \\div \\tfrac{1}{3}$', r: '45' }], fichas: ['5', '45', '3', '12', '18'], pista: 'Por un tercio, la tercera parte; entre un tercio, cuántos tercios caben.' }, 'La tercera parte es 5; en 15 caben 45 tercios.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una cinta de **6 m** se corta en trozos de $\\tfrac{2}{5}$ m y cada trozo gasta $\\tfrac{3}{4}$ de su largo en un moño.', { filas: [{ tex: '$\\text{trozos}$', r: '15' }, { tex: '$\\text{metros por moño}$', r: '3/10' }], fichas: ['15', '3/10', '12/5', '8/15', '5/9'], pista: 'Primero cuántas veces cabe el trozo en 6; después, una parte de un trozo.' }, '6 ÷ 2/5 = 15 y 3/4 · 2/5 = 3/10.')],
  ], 'Por: arriba y abajo. Entre: se multiplica por la segunda volteada.');

  // ============================================================================================= 5 · problemas
  xpLec('ari-fracciones-5', [
    ['Desde cero: la parte de qué',
      mira(todo, 'En un problema, la fracción casi siempre es parte **de algo**. Ese algo es el todo.', { d: 9, n: 0, cada: 0, e: 0, m: 0, t: '', r: '' }, [
        ['Un bus con 45 pasajeros.', { t: '45 pasajeros: el todo' }],
        ['Dice: 4/9 son estudiantes. El todo son los 45.', { n: 4, r: '4/9 de 45' }],
        ['Lee «4/9 de» y pregunta: ¿de qué? Aquí, de los pasajeros.', { t: '¿de qué?' }],
        ['Si dice «de lo que quedó», el todo cambia.', { t: 'el todo puede cambiar' }],
        ['Antes de calcular, escribe en una frase cuál es el todo.', { t: 'primero: el todo', r: 'todo = 45' }],
        ['Después viene la cuenta: partir y tomar.', { cada: 5, r: '9 partes de 5' }],
        ['Y al final respondemos con una frase, con sus unidades: personas, pesos o litros.', { t: 'responder con unidades' }],
      ], 'Primero identifica el todo; después calcula.'),
      xpHaz('casillas', '¿Cuál es el **todo** de cada situación?', { filas: [{ tex: '$\\tfrac{2}{3}\\text{ de 21 sillas}$', r: '21' }, { tex: '$\\text{Se rompe } \\tfrac{1}{2}\\text{ de las 8 tazas}$', r: '8' }], fichas: ['21', '8', '2', '3', '1'], pista: 'Es la cantidad que está después de «de».' }, 'El todo es lo que se reparte.')],
    ['La fracción de una cantidad',
      mira(todo, 'Para sacar **4/9 de 45**: parte en 9 y toma 4.', { d: 9, n: 0, cada: 0, e: 0, m: 0, t: '', r: '' }, [
        ['Los 45 en 9 partes iguales.', { t: 'parte en 9' }],
        ['Cada parte es 45 entre 9: 5 pasajeros.', { cada: 5, r: '45 ÷ 9 = 5' }],
        ['Ahora tomamos 4 partes.', { n: 4, t: 'toma 4', r: '4 · 5 = 20' }],
        ['La respuesta es que 20 pasajeros son estudiantes.', { r: '4/9 de 45 = 20' }],
        ['También se puede escribir como multiplicar: 4/9 por 45.', { t: '«de» es «por»', r: '4/9 · 45 = 20' }],
        ['Si la división no da exacta, usa la multiplicación y simplifica.', { t: 'dos caminos' }],
      ], 'Fracción de una cantidad: dividir entre el de abajo y multiplicar por el de arriba.'),
      xpHaz('casillas', 'Divide primero y luego multiplica.', { filas: [{ tex: '$\\tfrac{2}{3}\\text{ de }27$', r: '18' }, { tex: '$\\tfrac{5}{6}\\text{ de }54$', r: '45' }], fichas: ['18', '45', '9', '40', '13'], pista: 'Halla cuánto vale un solo pedazo.' }, '27 ÷ 3 · 2 y 54 ÷ 6 · 5.')],
    ['Lo que queda',
      mira(todo, 'Si se gasta una parte, **lo que queda** es el entero menos esa parte.', { d: 10, n: 0, cada: 5, e: 0, m: 0, t: '', r: '' }, [
        ['Hay 50 mil pesos, partidos en 10 partes de 5 mil.', { t: '50 mil en 10 partes' }],
        ['De esas 10 partes se gastan tres.', { n: 3, t: 'se gasta', r: '3 · 5 = 15 mil' }],
        ['Quedan 7 partes: 7/10.', { t: 'quedan 7 de 10', r: '10/10 − 3/10 = 7/10' }],
        ['En plata: 50 menos 15 son 35 mil.', { r: '50 − 15 = 35' }],
        ['Con dos gastos del mismo todo, se suman las fracciones y se restan del entero.', { n: 5, t: '3/10 y 2/10', r: 'quedan 5/10' }],
        ['Esto solo vale si las dos fracciones son del mismo todo.', { t: 'mismo todo' }],
      ], 'Queda = entero − gastado.'),
      mira(todo, 'Paso a paso: un terreno **dividido en tres** partes, una detrás de otra.', { d: 12, n: 0, cada: 6, e: 0, m: 0, t: '', r: '' }, [
        ['Una finca de 72 hectáreas: 1/4 de maíz y 5/12 de yuca.', { t: '72 hectáreas en 12 partes' }],
        ['El maíz es un cuarto: 72 entre 4, son 18.', { n: 3, r: 'maíz: 18' }],
        ['La yuca son 5 doceavos: 5 veces 6, o sea 30.', { n: 8, t: 'maíz y yuca', r: 'yuca: 30' }],
        ['La yuca empieza donde termina el maíz: llega hasta la marca 48.', { r: '18 + 30 = 48' }],
        ['Lo que sobra es el resto de la finca: 24 hectáreas.', { t: 'el resto', r: '72 − 48 = 24' }],
      ], 'Cada fracción se saca del total; las marcas se van acumulando.'),
      xpHaz('casillas', 'Un tanque de 60 L gasta $\\tfrac{5}{12}$ de su agua.', { filas: [{ tex: '$\\text{gastado (L)}$', r: '25' }, { tex: '$\\text{queda (L)}$', r: '35' }], fichas: ['25', '35', '5', '55', '30'], pista: 'Primero cuánto vale un doceavo de 60.' }, '60 ÷ 12 · 5 = 25 y 60 − 25 = 35.')],
    ['Una parte de lo que queda',
      mira(todo, 'Ojo: si el segundo gasto es **«de lo que queda»**, el todo cambia.', { d: 8, n: 0, cada: 8, e: 0, m: 0, t: '', r: '' }, [
        ['En una biblioteca hay 64 libros: 8 partes de 8.', { t: '64 libros' }],
        ['Se prestan 3/8: 24 libros.', { n: 3, r: '3 · 8 = 24' }],
        ['Quedan 40. Ahora ese es el nuevo todo.', { t: 'nuevo todo: 40', r: '64 − 24 = 40' }],
        ['De los 40, 1/5 está dañado: partimos en 5.', { e: 5, t: '1/5 de lo que queda', r: '40 ÷ 5 = 8' }],
        ['Un pedazo: 8 libros dañados.', { m: 1, r: '8 dañados' }],
        ['No son 1/5 de 64: la frase dijo «de lo que queda».', { t: 'no es 1/5 de 64', r: '40 − 8 = 32 sanos' }],
      ], '«De lo que queda» cambia el todo en el segundo paso.'),
      xpHaz('casillas', 'De 42 empanadas se venden $\\tfrac{2}{7}$ y, **de las que quedan**, $\\tfrac{1}{3}$ se regalan.', { filas: [{ tex: '$\\text{vendidas}$', r: '12' }, { tex: '$\\text{regaladas}$', r: '10' }], fichas: ['12', '10', '14', '30', '18'], pista: 'La segunda fracción se saca de lo que no se vendió.' }, '42 ÷ 7 · 2 = 12; quedan 30; un tercio es 10.')],
    ['Del pedazo al total',
      mira(todo, 'Otra pregunta: conoces **una parte** y buscas el total.', { d: 10, n: 3, cada: 0, e: 0, m: 0, t: '', r: '' }, [
        ['3/10 de un grupo son 21 personas.', { t: '3 partes son 21' }],
        ['Esas 3 partes pintadas suman 21.', { r: '3 partes = 21' }],
        ['Una parte es 21 entre 3: 7.', { cada: 7, r: '21 ÷ 3 = 7' }],
        ['El total son 10 partes de 7.', { t: 'el total', r: '10 · 7 = 70' }],
        ['Entonces el grupo completo tiene 70 personas.', { r: '70' }],
        ['Compara: aquí se divide por el de arriba y se multiplica por el de abajo.', { t: 'al revés' }],
      ], 'Del pedazo al total: divide entre el de arriba y multiplica por el de abajo.'),
      mira(todo, 'Paso a paso: dos gastos seguidos y la pregunta es cuánto había **al principio**.', { d: 4, n: 3, cada: 6, e: 0, m: 0, t: '', r: '' }, [
        ['Tras gastar la mitad, y luego 1/4 de lo que quedaba, hay 18.', { t: 'al final quedan 18' }],
        ['Esos 18 son 3/4 de lo que había antes del segundo gasto.', { r: '3 partes son 18' }],
        ['Una parte es 6, y las cuatro son 24.', { n: 4, r: '18 ÷ 3 · 4 = 24' }],
        ['Esos 24 son la mitad del principio.', { d: 2, n: 1, cada: 24, t: 'la mitad era 24', r: '24 es 1/2' }],
        ['Al principio había 48. Comprueba: 48, menos 24, menos 6, queda 18.', { n: 2, t: 'al principio', r: '48' }],
      ], 'Se camina desde el final: cada paso se deshace sobre lo que había antes.'),
      xpHaz('casillas', 'Halla primero una parte y luego el total.', { filas: [{ tex: '$\\tfrac{3}{8}\\text{ son }24$', r: '64' }, { tex: '$\\tfrac{5}{7}\\text{ son }30$', r: '42' }], fichas: ['64', '42', '9', '72', '35'], pista: 'Divide el dato por el número de arriba.' }, '24 ÷ 3 · 8 = 64; 30 ÷ 5 · 7 = 42.')],
    ['Elegir la operación',
      mira(dos, 'La pregunta dice qué cuenta hacer: **parte de**, **cuántos caben**, juntar o quitar.', { a: 2, b: 5, c: 1, e: 5, la: '2/5', lc: '1/5', t: '', r: '' }, [
        ['«2/5 de algo»: una parte, se multiplica.', { t: '«de» → multiplicar', r: '2/5 · algo' }],
        ['«Cuántos pedazos de 1/5 caben»: se divide.', { t: '«cuántos caben» → dividir', r: 'algo ÷ 1/5' }],
        ['«Juntar» o «en total»: se suma.', { t: '«juntar» → sumar', r: '2/5 + 1/5' }],
        ['«Quitar» o «cuánto falta»: se resta.', { t: '«quitar» → restar', r: '2/5 − 1/5' }],
        ['Subraya la pregunta antes de operar.', { t: 'lee la pregunta' }],
        ['Si dudas, prueba con números fáciles: ¿qué cuenta daría la mitad de 10?', { t: 'probar con números fáciles' }],
      ], 'Parte de: por. Cuántos caben: entre. Juntar: más. Quitar: menos.'),
      xpHaz('casillas', 'Elige la cuenta de cada pregunta.', { filas: [{ tex: '$\\text{¿Cuántas porciones de }\\tfrac{1}{8}\\text{ hay en 2 pizzas?}$', r: 'dividir' }, { tex: '$\\tfrac{2}{3}\\text{ de 30 alumnos}$', r: 'multiplicar' }], fichas: ['dividir', 'multiplicar', 'sumar', 'restar'], pista: 'Mira si piden contar pedazos o tomar una parte.' }, 'Contar pedazos es dividir; una parte es multiplicar.')],
    ['Errores comunes',
      mira(todo, 'Tres errores en los problemas. El más común: **usar el todo equivocado**.', { d: 4, n: 1, cada: 15, e: 3, m: 1, t: '', r: '' }, [
        ['60 mil: se gasta 1/4 y luego 1/3 de lo que queda.', { t: '60 mil', r: '15 y 15' }],
        ['Error: sacar el segundo tercio de los 60. Sería 20.', { t: 'mal: 1/3 de 60', r: '20 no es' }],
        ['El tercio es de los 45 que quedan: 15.', { t: 'bien: 1/3 de 45', r: '45 ÷ 3 = 15' }],
        ['Otro error: quedarse con lo gastado cuando se pregunta lo que queda.', { t: 'lee qué piden', r: 'quedan 30' }],
        ['Y, al buscar el total, multiplicar por la fracción en vez de dividir.', { t: 'al revés para el total' }],
        ['Comprueba: tu respuesta debe cumplir la frase del problema.', { t: 'comprobar siempre' }],
      ], 'Comprueba leyendo la frase otra vez con tu respuesta.'),
      xpHaz('casillas', 'De 40 mil se gasta $\\tfrac{3}{8}$ y, **de lo que queda**, $\\tfrac{1}{5}$.', { filas: [{ tex: '$\\text{queda después del 1.º}$', r: '25' }, { tex: '$\\text{segundo gasto}$', r: '5' }], fichas: ['25', '5', '15', '8', '20'], pista: 'El quinto es de lo que sobró del primer gasto.' }, '40 − 15 = 25 y 25 ÷ 5 = 5.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una tienda vende $\\tfrac{3}{7}$ de su arroz en la mañana y le quedan **32 kg**. ¿Cuánto tenía al abrir y cuánto vendió?', { filas: [{ tex: '$\\text{tenía (kg)}$', r: '56' }, { tex: '$\\text{vendió (kg)}$', r: '24' }], fichas: ['56', '24', '14', '75', '45'], pista: 'Los 32 kg son las séptimas partes que no vendió. ¿Cuántas son?' }, '32 son 4/7: un séptimo es 8, total 56 y vendió 24.')],
  ], 'Identifica el todo, mira la pregunta y comprueba con la frase.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('ari-fracciones-1', {
    'Arriba y abajo': ['corta-iguales', 'fr-torta'], 'Una parte de un grupo': ['fr-grupo', 'fr-del-conjunto'], 'La fracción en la recta': ['fr-en-recta'],
    'Más de un entero': ['fr-lee-dibujo'], 'Número mixto': ['fr-mixto'], 'Ahora sí, un problema': ['fr-tiro-saltos'],
  });
  reparte('ari-fracciones-2', {
    'Partir más fino: amplificar': ['fraccion-gemela', 'fr-amplifica'], 'Juntar pedazos: simplificar': ['fr-simplifica'], 'La forma más simple': ['fr-escalera', 'fr-gemelas'],
    'Comparar con el mismo tamaño': ['entre-fracciones'], 'Comparar con la mitad': ['fr-signos'], 'Ahora sí, un problema': ['fr-tiro-equivale'],
  });
  reparte('ari-fracciones-3', {
    'Sumar y restar con el mismo abajo': ['fr-junta'], 'El denominador común más pequeño': ['fr-comun'], 'Sumar y restar con distintos': ['fr-suma-arma', 'resta-falta'],
    'Con números mixtos': ['fr-cinta'], 'Errores comunes': ['fr-suman-uno', 'piezas-exactas'], 'Ahora sí, un problema': ['fr-tiro-suma'],
  });
  reparte('ari-fracciones-4', {
    'Desde cero: varias veces un pedazo': ['fr-veces'], 'Una parte de otra parte': ['parte-de-parte'], 'Multiplicar arriba y abajo': ['fr-producto'],
    'Dividir: cuántas veces cabe': ['fr-cabe'], 'Dividir es multiplicar al revés': ['fr-voltea'], 'Repartir un pedazo': ['fr-reparte'], 'Errores comunes': ['fr-crece'], 'Ahora sí, un problema': ['fr-tiro-cabe'],
  });
  reparte('ari-fracciones-5', {
    'La fracción de una cantidad': ['fr-de-cantidad'], 'Lo que queda': ['fr-reparto'], 'Una parte de lo que queda': ['corta-barra', 'fr-resto'],
    'Del pedazo al total': ['total-escondido', 'desde-el-final'], 'Elegir la operación': ['fr-que-operacion'], 'Ahora sí, un problema': ['fr-tiro-cantidad'],
  });
}
;
//#archivo js/explora-ari-conjuntos.js
// Aritmética · «Conjuntos» (spec 2026-12-03-aritmetica-revision): la explicación de cada lección, desde cero, con los ejercicios
// intercalados (`practica`). Valeria («Vale») organiza su mochila, la tienda, la cancha y las encuestas del colegio. Los ejemplos
// son propios: no repiten los de los ejercicios, la evaluación, el gimnasio ni los videos. Reemplaza las explicaciones viejas de
// alg-0a, alg-0b y alg-0c (este archivo carga después).
{
  const N = x => Math.round(x);
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const cl = x => Math.max(0, Math.min(1, x));
  const sl = (k, min, max, et) => ({ k, min, max, paso: 1, et });
  const mira = (dib, texto, v, momentos, idea, alto = 200) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const ancho = t => Math.max(30, String(t).length * 7 + 16);
  // Ficha con su rótulo. cls: relleno; tc: color de la letra.
  const chip = (K, x, y, t, cls = 'fc', tc = '') => { const w = ancho(t); return K.r(x - w / 2, y - 12, w, 24, cls, 12) + K.t(x, y + 4, t, `s ${tc}`); };
  const pie = (K, v, y) => K.t(170, 20, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');
  // Vale: cabeza, pelo, cuerpo y cara. cara 1 = feliz, 0 = pensando.
  const vale = (K, x, y, cara = 1) => K.p([[x - 13, y + 44], [x + 13, y + 44], [x + 9, y + 16], [x - 9, y + 16]], 'fa') +
    K.c(x, y, 12, 'fc') + K.arc(x, y, 13, 20, 160, 'la gr') + K.c(x - 4, y - 1, 1.6, 'fk') + K.c(x + 4, y - 1, 1.6, 'fk') +
    (cara ? K.arc(x, y + 2, 5, 200, 340, 'la') : K.l(x - 4, y + 6, x + 4, y + 5, 'la'));
  const amigo = (K, x, y, cara = 1) => K.p([[x - 13, y + 44], [x + 13, y + 44], [x + 9, y + 16], [x - 9, y + 16]], 'fg') +
    K.c(x, y, 12, 'fc') + K.l(x - 10, y - 8, x + 10, y - 8, 'la gr') + K.c(x - 4, y - 1, 1.6, 'fk') + K.c(x + 4, y - 1, 1.6, 'fk') +
    (cara ? K.arc(x, y + 2, 5, 200, 340, 'la') : K.l(x - 4, y + 6, x + 4, y + 5, 'la'));
  const membrana = (K, x, y, rx, ry, nombre, cls = 'fa') => `<ellipse class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" rx="${rx}" ry="${ry}"/>` +
    K.t(x - rx + 14, y - ry + 14, nombre, 'b ta');
  const elipse = (K, x, y, rx, ry, cls = 'fn') => `<ellipse class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" rx="${rx}" ry="${ry}"/>`;

  // ------------------------------------------------------------------------------------------------- escenas
  // Mesa y membrana: los objetos pasan uno por uno; los que cumplen entran. cfg { items: [[t, entra]], nombre }. v { m, t, r }
  const mesa = cfg => (v, K) => {
    const n = cfg.items.length, m = v.m || 0;
    let h = pie(K, v, 192) + membrana(K, 214, 80, 108, 46, cfg.nombre) + vale(K, 46, 64, 1) + K.l(14, 138, 326, 138, 'ls gr');
    let dentro = 0;
    cfg.items.forEach(([t, si], i) => {
      const x0 = 34 + i * (272 / Math.max(1, n - 1)), y0 = 158, p = cl(m - i);
      if (si) {
        const j = dentro++, x1 = 214 + ((j % 3) - 1) * 64, y1 = 70 + Math.floor(j / 3) * 28;
        h += chip(K, K.lerp(x0, x1, p), K.lerp(y0, y1, p), t, p > 0.95 ? 'fg' : 'fc');
      } else h += chip(K, x0, y0, t, 'fc d', p > 0.95 ? 'tm' : '') + (p > 0.95 ? K.t(x0, y0 - 18, '✗', 's tf') : '');
    });
    return h;
  };
  // Dos amigos hacen la lista de una regla: si coinciden, la regla define un conjunto. cfg [{ regla, a, b }]. v { c, f, t, r }
  const jueces = cfg => (v, K) => {
    const c = cfg[Math.max(0, Math.min(cfg.length - 1, N(v.c)))], f = cl(v.f), igual = c.a.join() === c.b.join();
    let h = pie(K, v, 194) + K.t(170, 46, `«${c.regla}»`, 'b ta') + vale(K, 40, 74, igual || f < 0.9 ? 1 : 0) + amigo(K, 300, 74, igual || f < 0.9 ? 1 : 0);
    h += K.f(f, K.r(70, 62, 86, 104, 'fc', 8) + c.a.map((t, i) => K.t(113, 82 + i * 20, t, 's')).join('') +
      K.r(184, 62, 86, 104, 'fc', 8) + c.b.map((t, i) => K.t(227, 82 + i * 20, t, 's')).join(''));
    if (f > 0.95) h += igual ? K.t(170, 182, '✓ las listas coinciden', 's to') : K.t(170, 182, '✗ las listas no coinciden', 's tf');
    return h;
  };
  // La puerta del conjunto: un visitante llega, entra si pertenece y rebota si no. cfg { nombre, dentro, visitas: [[t, si]] }. v { k, f, t, r }
  const puerta = cfg => (v, K) => {
    const k = Math.max(0, Math.min(cfg.visitas.length - 1, N(v.k))), [t, si] = cfg.visitas[k], f = cl(v.f);
    let h = pie(K, v, 194) + membrana(K, 130, 98, 112, 62, cfg.nombre);
    cfg.dentro.forEach((e, i) => { h += chip(K, 74 + (i % 4) * 38, 80 + Math.floor(i / 4) * 34, e, 'fg'); });
    h += K.r(250, 66, 6, 64, 'fz', 2) + K.t(253, 58, 'puerta', 's tm');
    const x = si ? K.lerp(312, 212, f) : 312 - 50 * Math.sin(f * Math.PI);
    h += chip(K, x, 98, t, si && f > 0.95 ? 'fg' : 'fc');
    if (f > 0.95) h += K.t(296, 150, si ? `${t} ∈ ${cfg.nombre}` : `${t} ∉ ${cfg.nombre}`, `b ${si ? 'to' : 'tf'}`);
    return h;
  };
  // Una fila de números y las llaves que se llenan con los que cumplen. cfg { de, a, cumple(x), regla, puerta }. v { k, t, r }
  const fila = cfg => (v, K) => {
    const xs = rango(cfg.a - cfg.de + 1).map(i => cfg.de + i), si = xs.filter(cfg.cumple), k = v.k || 0, w = 300 / xs.length;
    let h = pie(K, v, 194);
    if (cfg.puerta) h += K.r(126, 92, 88, 26, 'fz', 6) + K.t(170, 110, cfg.puerta, 's') + vale(K, 46, 52, 1) + K.t(46, 118, 'Vale revisa', 's tm');
    else h += vale(K, 28, 48, 1) + K.l(14, 132, 326, 132, 'ls');
    const puestos = si.filter((_, i) => i < Math.floor(k + 1e-6));
    h += K.t(170, cfg.puerta ? 70 : 74, `{ ${puestos.join(', ')}${puestos.length ? ' ' : ''}}`, 'B ta');
    xs.forEach((x, i) => {
      const j = si.indexOf(x), p = j >= 0 ? cl(k - j) : 0, cx = 20 + (i + 0.5) * w;
      h += K.r(cx - w / 2 + 2, 140, w - 4, 26, j >= 0 && p > 0.95 ? 'fg' : 'fc', 6) + K.t(cx, 158, x, 's');
      if (j >= 0 && p > 0.05 && p < 0.95) h += K.ar(cx, 136, 170, cfg.puerta ? 82 : 86, 'lg');
    });
    return h;
  };
  // Lista en el celular y conjunto al lado. cfg { pasos: [[lista…]], orden }. v { k, t, r }
  const lista = cfg => (v, K) => {
    const L = cfg.pasos[Math.max(0, Math.min(cfg.pasos.length - 1, N(v.k)))], set = cfg.orden.filter(c => L.includes(c));
    let h = pie(K, v, 194) + K.r(30, 34, 108, 146, 'fz', 14) + K.r(38, 46, 92, 118, 'fc', 6) + K.c(84, 172, 4, 'fn');
    L.forEach((c, i) => { h += K.t(84, 64 + i * 20, `${i + 1}. ${c}`, 's'); });
    h += membrana(K, 246, 104, 82, 58, 'P');
    set.forEach((c, i) => { h += chip(K, 246 + ((i % 2) ? 32 : -32), 92 + Math.floor(i / 2) * 32, c, 'fg'); });
    return h + K.t(246, 34, `n(P) = ${set.length}`, 'b to');
  };
  // Pizarra de errores: cada renglón, lo mal hecho tachado y al lado lo bien hecho. cfg [[mal, bien]]. v { k, t, r }
  const pizarra = cfg => (v, K) => {
    const k = v.k || 0;
    let h = pie(K, v, 194) + K.r(14, 32, 312, 142, 'fz', 8) + K.t(96, 50, 'así no', 's tf') + K.t(254, 50, 'así sí', 's to');
    cfg.forEach(([mal, bien], i) => {
      const y = 76 + i * 28, f = cl(k - i);
      h += K.f(f, K.t(96, y, mal, 's') + K.l(96 - mal.length * 3.2, y - 4, 96 + mal.length * 3.2, y - 4, 'lf') + K.ar(166, y - 4, 186, y - 4, 'lm') + K.t(254, y, bien, 's to'));
    });
    return h;
  };
  // Tres cajas: vacía, con un elemento y con una caja vacía adentro. v { k, t, r }
  const cajas = (v, K) => {
    const k = v.k || 0, caja = (x, f, adentro, et, nota) => K.f(f, K.p([[x - 38, 82], [x + 38, 82], [x + 32, 146], [x - 32, 146]], 'fc') +
      K.l(x - 44, 82, x + 44, 82, 'la gr') + adentro + K.t(x, 168, et, 'b ta') + K.t(x, 50, nota, 's tm'));
    return pie(K, v, 194) +
      caja(62, cl(k), '', '{ } = ∅', 'vacío') +
      caja(170, cl(k - 1), K.c(170, 122, 14, 'fG') + K.t(170, 126, '☀', 's'), '{Sol}', 'unitario') +
      caja(278, cl(k - 2), K.p([[262, 108], [294, 108], [290, 140], [266, 140]], 'fz') + K.l(258, 108, 298, 108, 'la'), '{∅}', 'una caja vacía');
  };
  // Finito, infinito y universal. v { k, u, t, r }
  const infinito = (v, K) => {
    const k = v.k || 0, u = cl(v.u);
    let h = pie(K, v, 194) + K.f(u, K.r(10, 30, 320, 146, 'fn ls', 10) + K.t(24, 48, 'U', 'b tg'));
    h += K.f(cl(k), K.p([[34, 96], [134, 96], [124, 144], [44, 144]], 'fc') + rango(4).map(i => K.c(56 + i * 20, 118, 8, 'fg')).join('') + K.t(84, 164, 'finito: 4', 's'));
    h += K.f(cl(k - 1), K.l(160, 120, 322, 120, 'la') + rango(7).map(i => K.c(170 + i * 22, 120, 5, i < Math.min(7, 2 + (k - 1) * 3) ? 'fG' : 'fc')).join('') +
      K.t(318, 108, '…', 'b') + K.t(240, 164, 'infinito: no se acaba', 's'));
    return h;
  };
  // Estante: un conjunto chico entra en el grande; otro deja una pata afuera. cfg { B, A, C }. v { s, c, t, r }
  const estante = cfg => (v, K) => {
    const s = cl(v.s), c = cl(v.c);
    let h = pie(K, v, 194) + membrana(K, 196, 104, 124, 66, 'B');
    cfg.B.forEach((e, i) => { if (!cfg.A.includes(e)) h += chip(K, 150 + (i % 2) * 96, 70 + Math.floor(i / 2) * 64, e, 'fc'); });
    const ax = K.lerp(-60, 196, s);
    if (s > 0.01) h += elipse(K, ax, 104, 54, 34, 'fg') + K.t(ax - 34, 84, 'A', 's tg') + cfg.A.map((e, i) => chip(K, ax + (i ? 24 : -24), 106, e, 'fc')).join('');
    if (c > 0.01) {
      const cx = K.lerp(380, 290, c);
      h += elipse(K, cx, 154, 52, 24, 'ff') + K.t(cx + 40, 136, 'C', 's tf') + chip(K, cx - 22, 156, cfg.C[0], 'fc') + chip(K, cx + 24, 156, cfg.C[1], c > 0.95 ? 'ff' : 'fc');
    }
    return h;
  };
  // Dos palabras, dos conjuntos: flechas de ida y vuelta. v { k, t, r }
  const espejo = (v, K) => {
    const k = v.k || 0, A = ['s', 'a', 'l'];
    let h = pie(K, v, 194) + K.t(84, 46, 'SALA', 'b') + K.t(256, 46, 'ALAS', 'b');
    h += membrana(K, 84, 108, 66, 46, 'A') + membrana(K, 256, 108, 66, 46, 'B');
    A.forEach((e, i) => { h += K.f(cl(k), chip(K, 60 + i * 24, 112, e, 'fg') + chip(K, 232 + i * 24, 112, e, 'fg')); });
    h += K.f(cl(k - 1), K.ar(152, 92, 188, 92, 'lo') + K.t(170, 84, 'A ⊆ B', 's to'));
    h += K.f(cl(k - 2), K.ar(188, 128, 152, 128, 'lo') + K.t(170, 146, 'B ⊆ A', 's to'));
    h += K.f(cl(k - 3), K.t(170, 172, 'A = B', 'B to'));
    return h;
  };
  // Árbol de decisiones: cada topping va o no va. v { k, t, r }
  const arbol = (v, K) => {
    const k = v.k || 0, top = ['c', 'f', 'n'], X = (L, i) => 20 + (i + 0.5) * 300 / 2 ** L, Y = L => 40 + L * 38;
    let h = pie(K, v, 194);
    const et = (L, i) => { const s = top.filter((_, j) => j < L && !((i >> (L - 1 - j)) & 1)).join(''); return s || '∅'; };
    for (let L = 0; L <= 3; L++) {
      const f = L ? cl(k - L + 1) : 1;
      for (const i of rango(2 ** L)) {
        if (L) h += K.f(f, K.l(X(L - 1, i >> 1), Y(L - 1) + 10, X(L, i), Y(L) - 10, i & 1 ? 'lm d' : 'lg'));
        h += K.f(f, chip(K, X(L, i), Y(L), et(L, i), L === 3 ? 'fg' : 'fc'));
      }
      if (L) h += K.f(f, K.t(326, Y(L) + 4, `${2 ** L}`, 's tm', 'end'));
    }
    return h;
  };
  // Diagrama de Venn de dos conjuntos con zonas que se pintan. cfg { na, nb, els: [[t, z]] } con z en a, i, b, o.
  // v { k: fichas que ya entraron, op: zonas pintadas ('a i b o' en cualquier combinación), t, r }
  const venn = cfg => (v, K) => {
    const x1 = 138, x2 = 202, y0 = 100, R = 64, d = x2 - x1, hh = Math.sqrt(R * R - d * d / 4), xm = (x1 + x2) / 2;
    const P = `${K.n(xm)} ${K.n(y0 - hh)}`, Q = `${K.n(xm)} ${K.n(y0 + hh)}`, path = (dd, c) => `<path class="xf ${c}" d="${dd}"/>`;
    const Z = { i: `M${P} A${R} ${R} 0 0 1 ${Q} A${R} ${R} 0 0 1 ${P}Z`, a: `M${P} A${R} ${R} 0 1 0 ${Q} A${R} ${R} 0 0 1 ${P}Z`, b: `M${P} A${R} ${R} 0 1 1 ${Q} A${R} ${R} 0 0 0 ${P}Z` };
    const op = (v.op || '').split(' ').filter(Boolean);
    let h = pie(K, v, 194) + K.r(12, 28, 316, 146, op.includes('o') ? 'fg' : 'fc', 8) + K.t(24, 166, 'U', 's tm', 'start');
    if (op.includes('o')) h += K.c(x1, y0, R, 'fop') + K.c(x2, y0, R, 'fop');
    for (const z of ['a', 'i', 'b']) if (op.includes(z)) h += path(Z[z], 'fg');
    h += K.arc(x1, y0, R, 0, 360, 'la') + K.arc(x2, y0, R, 0, 360, 'la') + K.t(40, 50, cfg.na, 's ta', 'start') + K.t(300, 50, cfg.nb, 's ta', 'end');
    const lugar = { a: [x1 - 34, y0], i: [xm, y0], b: [x2 + 34, y0], o: [292, 150] }, cuenta = { a: 0, i: 0, b: 0, o: 0 }, tot = { a: 0, i: 0, b: 0, o: 0 };
    cfg.els.forEach(([, z]) => { tot[z]++; });
    cfg.els.forEach(([t, z], i) => {
      const j = cuenta[z]++, [x, y] = lugar[z], yy = z === 'o' ? y - j * 26 : y + (j - (tot[z] - 1) / 2) * 26;
      h += K.f(cl((v.k || 0) - i), chip(K, z === 'o' ? x - j * 0 : x, yy, t, 'fc'));
    });
    return h;
  };
  // Venn de tres conjuntos: ocho zonas. cfg { na, nb, nc, els: [[t, zona 0–7]] }. v { k, z, t, r }
  const venn3 = cfg => (v, K) => {
    const A = [134, 86], B = [206, 86], C = [170, 142], R = 54;
    const lugar = [[300, 44], [100, 66], [240, 66], [170, 62], [170, 178], [132, 128], [208, 128], [170, 106]];
    let h = pie(K, v, 214) + K.r(12, 28, 316, 168, 'fc', 8) + K.t(22, 190, 'U', 's tm', 'start');
    h += elipse(K, A[0], A[1], R, R, 'fa') + elipse(K, B[0], B[1], R, R, 'fg') + elipse(K, C[0], C[1], R, R, 'fo');
    h += K.t(56, 44, cfg.na, 's ta') + K.t(286, 98, cfg.nb, 's tg') + K.t(250, 186, cfg.nc, 's to');
    cfg.els.forEach(([t, z], i) => { h += K.f(cl((v.k || 0) - i), chip(K, lugar[z][0], lugar[z][1], t, 'fc')); });
    h += K.f(cl(v.z), lugar.map(([x, y], i) => (cfg.els.some(([, z]) => z === i) ? '' : K.c(x, y, 9, 'fG') + K.t(x, y + 4, i + 1, 's'))).join(''));
    return h;
  };

  // ============================================================================================= 1 · qué es un conjunto
  const mochila = mesa({ nombre: 'M', items: [['cuaderno', 1], ['balón', 0], ['lápiz', 1], ['gorra', 0], ['regla', 1], ['borrador', 1]] });
  xpLec('alg-0a', [
    ['Desde cero: juntar cosas',
      mira(mochila, 'Vale empaca su **mochila** para el colegio. Mira cómo nace un conjunto.', { m: 0, t: 'la mesa de Vale', r: '' }, [
        ['En la mesa hay seis cosas. Vale solo empaca las que usa en clase.', { t: 'útiles de clase' }],
        ['El cuaderno sirve en clase: entra a la mochila M.', { m: 1, r: 'cuaderno: adentro' }],
        ['El balón no es un útil de clase: se queda en la mesa.', { m: 2, r: 'balón: afuera' }],
        ['Lápiz adentro, gorra afuera, regla y borrador adentro.', { m: 6, r: 'cuatro adentro' }],
        ['Lo que quedó adentro es un conjunto: una colección de cosas que cumplen algo.', { t: 'el conjunto M', r: 'M = {cuaderno, lápiz, regla, borrador}' }],
        ['Cada cosa que está adentro se llama elemento del conjunto.', { t: 'cuatro elementos' }],
      ], 'Conjunto: una colección de cosas. Cada una de ellas es un elemento.'),
      mira(mesa({ nombre: 'F', items: [['rosa', 1], ['tulipán', 1], ['piedra', 0], ['girasol', 1], ['hoja', 0]] }), 'Otra colección, ahora en el jardín del colegio: **flores**.', { m: 0, t: 'el jardín', r: '' }, [
        ['Vale arma el conjunto F de las flores que ve en el jardín.', { t: 'flores del jardín' }],
        ['Rosa y tulipán son flores: entran.', { m: 2, r: 'rosa, tulipán' }],
        ['La piedra no es una flor: se queda afuera, aunque esté en el jardín.', { m: 3, r: 'piedra: afuera' }],
        ['El girasol entra. La hoja es de una planta, pero no es una flor.', { m: 5, r: 'F = {rosa, tulipán, girasol}' }],
        ['Un conjunto se nombra con mayúscula y se escribe entre llaves.', { t: 'mayúscula y llaves' }],
      ], 'Los conjuntos se nombran con mayúsculas y sus elementos van entre llaves.'),
      xpHaz('conjunto', 'Arma el conjunto E de las cosas que sirven **para escribir**. Arrastra solo esas.',
        { nombre: 'E', items: ['lápiz', 'balón', 'esfero', 'gorra', 'marcador'], meta: ['lápiz', 'esfero', 'marcador'], pista: 'Pregúntale a cada cosa: ¿con esto se puede escribir?' }, 'En E quedaron las tres cosas con las que se escribe.')],
    ['¿Está bien definido?',
      mira(jueces([
        { regla: 'las notas musicales', a: ['do re mi', 'fa sol', 'la si'], b: ['do re mi', 'fa sol', 'la si'] },
        { regla: 'las comidas deliciosas', a: ['arepa', 'sancocho', 'mango'], b: ['pizza', 'arroz', 'helado'] },
        { regla: 'meses que empiezan por J', a: ['junio', 'julio'], b: ['junio', 'julio'] }]),
      'No toda colección sirve. Para ser conjunto, **cualquiera** debe poder decidir qué entra.', { c: 0, f: 0, t: '', r: '' }, [
        ['Vale y Tomás escriben por separado la lista de las notas musicales.', { f: 1, t: 'cada uno hace su lista' }],
        ['Las dos listas son iguales: la regla está bien definida.', { r: 'sí es un conjunto' }],
        ['Ahora la regla es «las comidas deliciosas». Cada uno escribe lo suyo.', { c: 1, f: 0, r: '' }],
        ['Salen listas distintas: «deliciosas» depende del gusto de cada quien.', { f: 1, r: 'no está bien definido' }],
        ['Con «meses que empiezan por J» vuelven a coincidir: junio y julio.', { c: 2, r: 'sí es un conjunto' }],
        ['Truco: si la regla usa opiniones como bonito, mejor o rico, no sirve.', { t: 'sin opiniones' }],
      ], 'Bien definido: dos personas cualesquiera harían la misma lista.'),
      xpHaz('conjunto', 'Arrastra a la membrana solo las reglas que **sí** forman un conjunto bien definido.',
        { nombre: 'B', items: ['ríos de Colombia', 'frutas sabrosas', 'letras de SOL', 'días calurosos'], meta: ['ríos de Colombia', 'letras de SOL'], pista: '¿Dos personas harían la misma lista, o depende de quién opine?' }, 'Las reglas sin opiniones definen un conjunto.')],
    ['Pertenecer o no pertenecer',
      mira(puerta({ nombre: 'N', dentro: ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'], visitas: [['sol', 1], ['mar', 0], ['re', 1], ['pan', 0]] }),
        'Para decir si algo está en un conjunto hay dos símbolos: $\\in$ y $\\notin$.', { k: 0, f: 0, t: 'N: las notas musicales', r: '' }, [
          ['N tiene siete elementos: las notas musicales. La puerta deja entrar solo a ellas.', { t: 'siete notas adentro' }],
          ['Llega sol. Es una nota: entra. Se escribe sol ∈ N.', { f: 1, r: 'se lee: sol pertenece a N' }],
          ['Llega mar. No es una nota: rebota. Se escribe mar ∉ N.', { k: 1, f: 0, r: '' }],
          ['La raya sobre el símbolo significa «no»: mar no pertenece a N.', { f: 1, r: 'se lee: mar no pertenece a N' }],
          ['Primero va el elemento y después el conjunto: re ∈ N, nunca N ∈ re.', { k: 2, f: 1, r: 'elemento ∈ conjunto' }],
        ], '∈ se lee «pertenece a»; ∉, «no pertenece a». Primero el elemento, luego el conjunto.'),
      xpHaz('casillas', 'Con N, el conjunto de las notas musicales, pon $\\in$ o $\\notin$ en cada renglón.',
        { filas: [{ tex: '$\\text{fa}\\ \\square\\ N$', r: '∈' }, { tex: '$\\text{ma}\\ \\square\\ N$', r: '∉' }, { tex: '$\\text{la}\\ \\square\\ N$', r: '∈' }], fichas: ['∈', '∉', '∈', '∉'], pista: 'Recita do, re, mi, fa, sol, la, si y mira si aparece.' }, 'fa y la son notas; ma no lo es.')],
    ['Por extensión: uno por uno',
      mira(fila({ de: 1, a: 10, cumple: x => x % 2 === 1 }), 'Escribir **por extensión** es nombrar los elementos uno por uno, entre llaves.', { k: 0, t: 'impares menores que 10', r: '' }, [
        ['Queremos el conjunto de los números impares menores que 10.', { t: 'del 1 al 10' }],
        ['El 1 es impar: entra a las llaves.', { k: 1, r: 'primero el 1' }],
        ['El 2 es par, no entra. Siguen el 3 y el 5.', { k: 3, r: '1, 3, 5' }],
        ['Luego el 7 y el 9. El 10 es par y además no es menor que 10.', { k: 5, r: 'I = {1, 3, 5, 7, 9}' }],
        ['Las comas separan los elementos. Las llaves abren y cierran el conjunto.', { t: 'comas y llaves' }],
        ['Por extensión se ve todo de un vistazo, pero solo sirve si hay pocos.', { t: 'útil con pocos elementos' }],
      ], 'Por extensión: los elementos uno por uno, separados por comas y entre llaves.'),
      xpHaz('conjunto', 'Escribe por extensión D, el conjunto de los **divisores de 12**: arrastra adentro los que dividen exacto a 12.',
        { nombre: 'D', items: ['1', '2', '3', '4', '5', '6', '8', '12'], meta: ['1', '2', '3', '4', '6', '12'], pista: 'Prueba cada número: ¿12 entre ese número da exacto?' }, 'D = {1, 2, 3, 4, 6, 12}.')],
    ['Por comprensión: la regla',
      mira(fila({ de: 1, a: 12, cumple: x => x % 3 === 0, puerta: 'múltiplo de 3' }), 'Escribir **por comprensión** es dar la regla que cumplen los elementos, sin nombrarlos.', { k: 0, t: '', r: '' }, [
        ['Vale es la portera. Su regla: dejar pasar los múltiplos de 3.', { t: 'la regla de la portera' }],
        ['Pasa el 3. El 1 y el 2 no cumplen y se quedan.', { k: 1, r: 'el 3 pasa' }],
        ['Luego pasan el 6, el 9 y el 12.', { k: 4, r: 'cuatro pasaron' }],
        ['Por comprensión se escribe la regla: {x : x es múltiplo de 3, x ≤ 12}.', { r: '{x : x es múltiplo de 3}' }],
        ['Los dos puntos se leen «tal que»: los x tales que x es múltiplo de 3.', { t: 'dos puntos: tal que' }],
        ['Así se describen hasta conjuntos enormes con una sola frase.', { t: 'una regla, muchos elementos' }],
      ], 'Por comprensión: {x : regla}. Los dos puntos se leen «tal que».'),
      xpHaz('casillas', 'Cada regla escrita por comprensión, con su conjunto **por extensión**.',
        { filas: [{ tex: '$\\{x : x \\text{ es vocal de LUNA}\\}$', r: '{u, a}' }, { tex: '$\\{x : x \\text{ es cifra de } 525\\}$', r: '{5, 2}' }], fichas: ['{u, a}', '{5, 2}', '{l, u, n, a}', '{5}'], pista: 'Haz la lista de lo que cumple la regla y escribe cada cosa una vez.' }, 'Vocales de LUNA: u y a. Cifras de 525: 5 y 2.')],
    ['Sin repetidos y sin orden',
      mira(lista({ orden: ['Sol', 'Mar', 'Río'], pasos: [[], ['Sol'], ['Sol', 'Mar'], ['Sol', 'Mar', 'Río'], ['Sol', 'Mar', 'Río', 'Mar'], ['Río', 'Mar', 'Mar', 'Sol']] }),
        'Vale arma una lista de canciones. El conjunto P guarda **qué** canciones hay, no cuántas veces ni en qué orden.', { k: 0, t: '', r: '' }, [
          ['Agrega Sol, después Mar y después Río.', { k: 3, t: 'tres canciones', r: 'P = {Sol, Mar, Río}' }],
          ['Por error agrega Mar otra vez. La lista ya tiene cuatro renglones.', { k: 4, t: 'Mar repetida' }],
          ['Pero el conjunto no cambia: Mar ya estaba. En un conjunto nada se repite.', { r: 'P sigue con tres' }],
          ['Ahora pone el modo aleatorio y el orden de la lista cambia.', { k: 5, t: 'otro orden' }],
          ['El conjunto sigue igual: {Río, Mar, Sol} = {Sol, Mar, Río}.', { r: 'el orden no importa' }],
          ['n(P) es el cardinal: cuántos elementos distintos tiene P. Aquí, 3.', { t: 'el cardinal', r: 'n(P) = 3' }],
        ], 'En un conjunto nada se repite y el orden no importa. n(A) cuenta los distintos.'),
      xpHaz('conjunto', 'Mete en G **todas** las letras de GUAYABA, una por una. Mira cómo se funden las repetidas.',
        { nombre: 'G', items: ['g', 'u', 'a', 'y', 'a', 'b', 'a'], meta: ['g', 'u', 'a', 'y', 'b'], cardinal: true, pista: 'Arrastra las siete fichas; las letras iguales quedan como una sola.' }, 'GUAYABA tiene 7 letras pero n(G) = 5.')],
    ['Errores comunes',
      mira(pizarra([['N ∈ sol', 'sol ∈ N'], ['{p, a, p, a}', '{p, a}'], ['{a} ∈ {a, e}', 'a ∈ {a, e}'], ['las niñas lindas', 'las niñas del curso']]),
        'Cuatro tropiezos típicos con conjuntos. Míralos una vez para **no caer**.', { k: 0, t: 'la pizarra de Vale', r: '' }, [
          ['Error 1: poner el conjunto antes del elemento. Se escribe sol ∈ N.', { k: 1, r: 'primero el elemento' }],
          ['Error 2: repetir elementos. {p, a, p, a} es el mismo conjunto que {p, a}.', { k: 2, r: 'nada se repite' }],
          ['Error 3: confundir a con {a}. La letra a es elemento; {a} es un conjunto.', { k: 3, r: 'a no es lo mismo que {a}' }],
          ['Error 4: reglas con opiniones. «Lindas» no está bien definido.', { k: 4, r: 'reglas sin opiniones' }],
          ['Antes de responder, revisa: ¿regla clara?, ¿sin repetidos?, ¿símbolo bien puesto?', { t: 'tres preguntas' }],
        ], 'Revisa: regla sin opiniones, nada repetido y el elemento antes del ∈.'),
      xpHaz('casillas', 'Escribe cada conjunto **sin repetir** elementos.',
        { filas: [{ tex: '$\\{m, i, m, i\\}$', r: '{m, i}' }, { tex: '$\\{4, 1, 4, 4\\}$', r: '{1, 4}' }], fichas: ['{m, i}', '{1, 4}', '{m, i, m}', '{4, 4}'], pista: 'Cada elemento distinto va una sola vez.' }, 'Lo repetido sobra: {m, i} y {1, 4}.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En la heladería, Vale anota los sabores pedidos: fresa, mora, fresa, coco, mora, fresa, limón. ¿Cuántos elementos tiene S, el **conjunto** de sabores?',
        { dib: (v, K) => ['fresa', 'mora', 'fresa', 'coco', 'mora', 'fresa', 'limón'].map((s, i) => K.p([[30 + i * 46, 96], [52 + i * 46, 96], [41 + i * 46, 128]], 'fg') +
          K.c(41 + i * 46, 86, 13, 'fc') + K.t(41 + i * 46, 150, s, 's')).join('') + K.t(170, 40, `n(S) = ${N(v.k)}`, 'B ta'), v: { k: 0 }, alto: 220,
        manijas: [sl('k', 0, 8, 'elementos de S')], metas: { k: 4 }, pista: 'Los sabores repetidos cuentan una sola vez en el conjunto.' }, 'S = {fresa, mora, coco, limón}: n(S) = 4.')],
  ], 'Un conjunto es una colección bien definida, sin repetidos ni orden; se escribe por extensión o por comprensión.');

  // ============================================================================================= 2 · tipos y relaciones
  xpLec('alg-0b', [
    ['Desde cero: cajas vacías y llenas',
      mira(cajas, 'Los conjuntos son como **cajas**. Hay cajas vacías, cajas con una sola cosa y cajas con muchas.', { k: 0, t: '', r: '' }, [
        ['Una caja sin nada es el conjunto vacío. Se escribe ∅ o { }.', { k: 1, t: 'el conjunto vacío', r: 'n(∅) = 0' }],
        ['Ejemplo: los perros que hablan español. No hay ninguno: es vacío.', { r: '{x : x es perro que habla} = ∅' }],
        ['Una caja con un solo elemento es un conjunto unitario.', { k: 2, t: 'conjunto unitario', r: 'n = 1' }],
        ['La estrella de nuestro sistema solar es una sola: el Sol.', { r: '{Sol}' }],
        ['Cuidado: una caja que tiene adentro una caja vacía no está vacía.', { k: 3, t: 'la trampa', r: '{∅} tiene un elemento' }],
        ['Resumen: ∅ no tiene nada; {Sol} y {∅} tienen un elemento cada uno.', { t: 'tres cajas', r: '0, 1 y 1 elementos' }],
      ], 'Vacío: ningún elemento. Unitario: exactamente uno. {∅} tiene un elemento.'),
      xpHaz('casillas', '¿Cuántos elementos tiene cada conjunto?',
        { filas: [{ tex: '$\\text{semanas con 8 días}$', r: '0' }, { tex: '$\\text{el número par que es primo}$', r: '1' }], fichas: ['0', '1', '2', '8'], pista: '¿Existe algo que cumpla? ¿Cuántos cumplen?' }, 'No hay semanas de 8 días; el único par primo es el 2.')],
    ['Finito, infinito y universal',
      mira(infinito, 'Unos conjuntos se terminan de contar y otros no. Y todos viven dentro de un **universo**.', { k: 0, u: 0, t: '', r: '' }, [
        ['La canasta tiene 4 naranjas: se cuentan y se acaba. Es un conjunto finito.', { k: 1, t: 'finito', r: 'n = 4' }],
        ['Los números naturales 1, 2, 3… nunca se acaban: es un conjunto infinito.', { k: 2, t: 'infinito', r: 'ℕ = {1, 2, 3, …}' }],
        ['Los puntos suspensivos dicen «y así sigue sin parar».', { k: 3, r: 'los tres puntos: sigue' }],
        ['Ojo: los granos de arena de una playa son muchísimos, pero se acaban: finito.', { r: 'muchos no es infinito' }],
        ['El universal U es el conjunto de todo aquello de lo que se habla.', { u: 1, t: 'el universo U' }],
        ['Si hablamos de números, U pueden ser todos los naturales.', { r: 'U lo encierra todo' }],
      ], 'Finito: se termina de contar. Infinito: nunca. U: todo aquello de lo que se habla.'),
      xpHaz('casillas', '¿Finito o infinito?',
        { filas: [{ tex: '$\\text{letras del alfabeto}$', r: 'finito' }, { tex: '$\\text{múltiplos de 10}$', r: 'infinito' }, { tex: '$\\text{gotas de agua del mar}$', r: 'finito' }], fichas: ['finito', 'infinito', 'finito', 'infinito', 'finito'], pista: 'Pregunta si, con tiempo suficiente, se termina de contar.' }, 'Muchísimos no es infinito: las gotas del mar se acaban.')],
    ['Subconjunto: caber adentro',
      mira(estante({ B: ['leche', 'queso', 'yogur', 'kumis'], A: ['queso', 'yogur'], C: ['kumis', 'pan'] }), 'En la tienda, el estante B tiene los **lácteos**. Mira qué conjuntos caben en él.', { s: 0, c: 0, t: '', r: '' }, [
          ['B es el conjunto de los lácteos: leche, queso, yogur y kumis.', { t: 'B: lácteos' }],
          ['A tiene queso y yogur. Los dos están en B.', { s: 1, t: 'A cabe entero en B', r: 'A ⊆ B' }],
          ['A es subconjunto de B: todo elemento de A también está en B.', { r: 'se lee: A está contenido en B' }],
          ['C tiene kumis y pan. El kumis está en B, pero el pan no.', { c: 1, t: 'C deja algo afuera' }],
          ['Basta un elemento afuera para que no quepa: C no es subconjunto de B.', { r: 'C ⊄ B' }],
          ['Pertenecer es para elementos (∈); estar contenido, para conjuntos (⊆).', { t: '∈ elemento, ⊆ conjunto' }],
        ], 'A ⊆ B: todo elemento de A está en B. Uno solo afuera basta para que A ⊄ B.'),
      xpHaz('casillas', 'Con $B = \\{2, 3, 5, 7\\}$, pon $\\subseteq$ o $\\not\\subset$.',
        { filas: [{ tex: '$\\{2, 7\\}\\ \\square\\ B$', r: '⊆' }, { tex: '$\\{1, 2\\}\\ \\square\\ B$', r: '⊄' }, { tex: '$\\{5\\}\\ \\square\\ B$', r: '⊆' }], fichas: ['⊆', '⊄', '⊆', '⊄'], pista: 'Revisa cada elemento: si alguno no está en B, no cabe.' }, 'El 1 no está en B; los demás sí caben.')],
    ['Iguales y subconjunto propio',
      mira(espejo, 'Dos conjuntos son **iguales** cuando tienen exactamente los mismos elementos.', { k: 0, t: '', r: '' }, [
        ['A son las letras de SALA y B las de ALAS. Las dos dan s, a y l.', { k: 1, t: 'mismas letras', r: '{s, a, l}' }],
        ['Todo elemento de A está en B: A ⊆ B.', { k: 2, r: 'de ida' }],
        ['Y todo elemento de B está en A: B ⊆ A.', { k: 3, r: 'de vuelta' }],
        ['Cuando caben de ida y de vuelta, son iguales: A = B.', { k: 4, r: 'iguales' }],
        ['{a, l} cabe en A pero no es igual: es un subconjunto propio, {a, l} ⊂ A.', { t: 'subconjunto propio', r: '{a, l} ⊂ A' }],
        ['El vacío es subconjunto de cualquier conjunto: no tiene nada que se salga.', { t: 'el vacío cabe siempre', r: '∅ ⊆ A' }],
      ], 'Iguales: A ⊆ B y B ⊆ A. Propio: contenido pero distinto. ∅ está en todos.'),
      xpHaz('casillas', '¿Los dos conjuntos de letras son iguales? Pon $=$ o $\\neq$.',
        { filas: [{ tex: '$\\text{letras de ROSA y de OSAR}$', r: '=' }, { tex: '$\\text{letras de NIÑO y de NIÑA}$', r: '≠' }], fichas: ['=', '≠', '=', '≠'], pista: 'Escribe las letras de cada palabra sin repetir y compáralas.' }, 'ROSA y OSAR: {r, o, s, a}. NIÑO tiene o; NIÑA, a.')],
    ['Todos los subconjuntos',
      mira(arbol, 'Vale prepara copas de helado con **chispas** (c), **fresas** (f) y **nueces** (n). ¿Cuántas copas distintas hay?', { k: 0, t: '', r: '' }, [
        ['Empezamos sin nada: la copa sola es el vacío.', { t: 'una opción', r: '∅' }],
        ['Las chispas van o no van: dos caminos.', { k: 1, t: 'chispas: sí o no', r: '2 opciones' }],
        ['Con las fresas, cada camino se parte otra vez en dos.', { k: 2, t: 'fresas: sí o no', r: '2 · 2 = 4' }],
        ['Con las nueces se vuelve a duplicar: ocho copas.', { k: 3, t: 'nueces: sí o no', r: '2 · 2 · 2 = 8' }],
        ['Cada copa es un subconjunto de {c, f, n}. Con n elementos hay 2ⁿ subconjuntos.', { r: '2³ = 8 subconjuntos' }],
        ['Juntos forman el conjunto de partes: incluye a ∅ y a {c, f, n}.', { t: 'el conjunto de partes' }],
      ], 'Cada elemento va o no va: con n elementos hay 2ⁿ subconjuntos.'),
      xpHaz('casillas', '¿Cuántos subconjuntos tiene cada conjunto?',
        { filas: [{ tex: '$\\{x\\}$', r: '2' }, { tex: '$\\{1, 2, 3, 4, 5, 6\\}$', r: '64' }], fichas: ['2', '64', '1', '12', '36'], pista: 'Multiplica 2 por sí mismo tantas veces como elementos haya.' }, '2¹ = 2 y 2⁶ = 64.')],
    ['Disjuntos',
      mira(venn({ na: 'natación', nb: 'fútbol', els: [['lunes', 'a'], ['miércoles', 'a'], ['martes', 'b'], ['jueves', 'b'], ['domingo', 'o']] }),
        'Dos conjuntos son **disjuntos** cuando no comparten ningún elemento.', { k: 0, op: '', t: 'la semana de Vale', r: '' }, [
          ['Vale nada los lunes y miércoles. Juega fútbol los martes y jueves.', { k: 4, t: 'dos horarios' }],
          ['Ningún día está en los dos: el cruce queda vacío.', { op: 'i', r: 'N ∩ F = ∅' }],
          ['Por eso N y F son disjuntos. Sus círculos podrían dibujarse separados.', { op: '', r: 'disjuntos' }],
          ['El domingo no está en ninguno: queda afuera de los círculos, dentro de U.', { k: 5, r: 'domingo: descanso' }],
          ['Si Vale nadara también los martes, ya compartirían un día y no serían disjuntos.', { t: 'un día en común lo cambia' }],
          ['En el Venn de dos disjuntos, el cruce siempre queda sin nada que poner.', { op: 'i', t: 'cruce vacío', r: 'disjuntos: A ∩ B = ∅' }],
        ], 'Disjuntos: no comparten ningún elemento; su cruce es vacío.'),
      xpHaz('casillas', '¿Son disjuntos o se cruzan?',
        { filas: [{ tex: '$\\{1, 3, 5\\}\\text{ y }\\{2, 4\\}$', r: 'disjuntos' }, { tex: '$\\{a, b\\}\\text{ y }\\{b, c\\}$', r: 'se cruzan' }], fichas: ['disjuntos', 'se cruzan', 'disjuntos', 'se cruzan'], pista: 'Busca algún elemento que esté en los dos.' }, 'La b está en los dos; el otro par no comparte nada.')],
    ['Errores comunes',
      mira(pizarra([['n({∅}) = 0', 'n({∅}) = 1'], ['3 ⊆ {1, 3}', '3 ∈ {1, 3}'], ['{1} ∈ {1, 3}', '{1} ⊆ {1, 3}'], ['{a, b}: 3 partes', '{a, b}: 4 partes']]),
        'Los tropiezos de esta lección casi siempre son de **símbolos**. Repásalos.', { k: 0, t: '', r: '' }, [
          ['Error 1: creer que {∅} es vacío. Es una caja con algo adentro: un elemento.', { k: 1, r: 'n({∅}) = 1' }],
          ['Error 2: usar ⊆ con un elemento suelto. El 3 pertenece: 3 ∈ {1, 3}.', { k: 2, r: 'elemento con ∈' }],
          ['Error 3: usar ∈ con un conjunto. {1} está contenido: {1} ⊆ {1, 3}.', { k: 3, r: 'conjunto con ⊆' }],
          ['Error 4: olvidar el vacío o el conjunto completo al contar subconjuntos.', { k: 4, r: '∅, {a}, {b} y {a, b}' }],
          ['Pregunta clave: ¿a la izquierda hay un elemento o un conjunto?', { t: 'mira la izquierda' }],
        ], 'Elemento con ∈, conjunto con ⊆. {∅} tiene un elemento. ∅ y A también son partes de A.'),
      xpHaz('casillas', '¿Cuántos elementos tiene cada uno?',
        { filas: [{ tex: '$\\varnothing$', r: '0' }, { tex: '$\\{\\varnothing\\}$', r: '1' }, { tex: '$\\{\\varnothing, \\{1\\}\\}$', r: '2' }], fichas: ['0', '1', '2', '3'], pista: 'Cuenta lo que hay dentro de las llaves de afuera: cada caja cuenta como un elemento.' }, 'El vacío no tiene nada; las cajas de adentro cuentan como elementos.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un subconjunto **propio** de A es uno que cabe en A pero no es A. ¿Cuántos subconjuntos propios tiene $A = \\{r, s, t, u\\}$?',
        { dib: (v, K) => ['r', 's', 't', 'u'].map((e, i) => chip(K, 110 + i * 40, 84, e, 'fg')).join('') + membrana(K, 170, 84, 112, 40, 'A') +
          K.t(170, 160, `propios: ${N(v.k)}`, 'B ta'), v: { k: 0 }, alto: 220,
        manijas: [sl('k', 0, 20, 'subconjuntos propios')], metas: { k: 15 }, pista: 'Cuenta primero todos los subconjuntos y quita el que es igual a A.' }, '2⁴ = 16 subconjuntos; sin A mismo quedan 15.')],
  ], 'Vacío, unitario, finito e infinito; A ⊆ B si todo A está en B; con n elementos hay 2ⁿ subconjuntos.');

  // ============================================================================================= 3 · operaciones
  const clases = { na: 'Ana', nb: 'Juan', els: [['arte', 'a'], ['inglés', 'a'], ['música', 'i'], ['historia', 'i'], ['química', 'b'], ['física', 'o']] };
  xpLec('alg-0c', [
    ['Desde cero: dos círculos en una caja',
      mira(venn(clases), 'Ana y Juan dicen qué clases les gustan. Un **diagrama de Venn** lo muestra todo de una vez.', { k: 0, op: '', t: 'U: las clases del colegio', r: '' }, [
        ['El rectángulo es U: todas las clases del colegio. Cada círculo es un gusto.', { t: 'un círculo por persona' }],
        ['A Ana le gustan arte e inglés, y a Juan no: van en la parte de Ana sola.', { k: 2, r: 'solo Ana' }],
        ['Música e historia les gustan a los dos: van en el cruce de los círculos.', { k: 4, r: 'a los dos' }],
        ['Química solo le gusta a Juan. Física, a ninguno: queda afuera, dentro de U.', { k: 6, r: 'solo Juan; ninguno' }],
        ['Dos círculos parten la caja en cuatro zonas: solo A, ambos, solo B y ninguno.', { t: 'cuatro zonas' }],
      ], 'El diagrama de Venn: U es la caja, cada conjunto un círculo, y lo común va en el cruce.'),
      xpHaz('casillas', 'A cada caso, la zona del diagrama donde va.',
        { filas: [{ tex: '$\\text{está en A y en B}$', r: 'el cruce' }, { tex: '$\\text{solo está en B}$', r: 'solo B' }, { tex: '$\\text{no está en A ni en B}$', r: 'afuera' }], fichas: ['el cruce', 'solo B', 'afuera', 'solo A'], pista: 'Haz dos preguntas: ¿está en A? ¿está en B?' }, 'Las dos respuestas deciden la zona.')],
    ['Unión e intersección',
      mira(venn({ na: 'tienda 1', nb: 'tienda 2', els: [['arroz', 'a'], ['panela', 'a'], ['leche', 'i'], ['huevos', 'i'], ['café', 'b'], ['sal', 'o']] }),
        'Vale compara lo que venden dos tiendas del barrio. Dos operaciones nacen de ahí: **unión** e **intersección**.', { k: 6, op: '', t: '', r: '' }, [
          ['La unión A ∪ B junta todo lo que está en A o en B.', { op: 'a i b', t: 'A ∪ B: en A o en B' }],
          ['Se pinta todo lo de los dos círculos: arroz, panela, leche, huevos y café.', { r: 'A ∪ B tiene 5 elementos' }],
          ['La intersección A ∩ B deja solo lo que está en A y en B a la vez.', { op: 'i', t: 'A ∩ B: en A y en B' }],
          ['Se pinta solo el cruce: leche y huevos.', { r: 'A ∩ B = {leche, huevos}' }],
          ['Truco: ∪ parece una taza que recoge todo; ∩ es la parte de arriba, lo común.', { op: '', t: '∪ recoge, ∩ comparte' }],
          ['La sal no está en ninguna de las dos: no entra ni en la unión.', { t: 'la sal queda afuera' }],
        ], 'Unión ∪: en A o en B. Intersección ∩: en A y en B a la vez.'),
      xpHaz('conjunto', 'A son los pares hasta 12: {2, 4, 6, 8, 10, 12}. B, los múltiplos de 3 hasta 12: {3, 6, 9, 12}. Mete en C lo de $A \\cap B$.',
        { nombre: 'C', items: ['2', '6', '9', '12', '4', '3'], meta: ['6', '12'], pista: 'Solo entra lo que esté en las dos listas.' }, 'A ∩ B = {6, 12}.')],
    ['Diferencia: lo de uno solo',
      mira(venn({ na: 'Vale', nb: 'Tomás', els: [['ajedrez', 'a'], ['parqués', 'a'], ['dominó', 'i'], ['uno', 'b'], ['jenga', 'b']] }),
        'Vale y Tomás tienen juegos de mesa. ¿Cuáles tiene Vale que Tomás **no** tiene? Eso es la **diferencia**.', { k: 5, op: '', t: '', r: '' }, [
          ['A − B es lo que está en A pero no en B: la luna de A sin el cruce.', { op: 'a', t: 'A − B' }],
          ['Vale tiene ajedrez y parqués que Tomás no tiene.', { r: 'A − B = {ajedrez, parqués}' }],
          ['El dominó lo tienen los dos, así que no entra en la diferencia.', { t: 'lo común se quita' }],
          ['Al revés, B − A es lo de Tomás que Vale no tiene: uno y jenga.', { op: 'b', t: 'B − A', r: 'B − A = {uno, jenga}' }],
          ['A − B y B − A no son iguales: en la diferencia el orden importa.', { r: 'A − B ≠ B − A' }],
        ], 'A − B: lo de A que no está en B. El orden importa.'),
      xpHaz('casillas', 'Con $A = \\{m, a, r\\}$ y $B = \\{r, i, o\\}$:',
        { filas: [{ tex: '$A - B$', r: '{m, a}' }, { tex: '$B - A$', r: '{i, o}' }], fichas: ['{m, a}', '{i, o}', '{r}', '{m, a, i, o}'], pista: 'Al primero quítale lo que comparte con el segundo.' }, 'La r es común: se quita en las dos.')],
    ['Complemento: lo que falta',
      mira(venn({ na: 'colegio', nb: 'natación', els: [['lun', 'a'], ['mar', 'a'], ['jue', 'a'], ['mié', 'i'], ['vie', 'i'], ['sáb', 'b'], ['dom', 'o']] }),
        'El **complemento** de A es todo lo de U que no está en A. Por eso depende de quién sea U.', { k: 7, op: '', t: 'U: los días de la semana', r: '' }, [
          ['U son los siete días. A son los días de colegio, de lunes a viernes.', { op: 'a i', t: 'A: días de colegio' }],
          ['El complemento A′ son los días de U que no son de colegio.', { op: 'b o', t: 'A′: lo que falta' }],
          ['Quedan el sábado y el domingo.', { r: 'A′ = {sáb, dom}' }],
          ['A y A′ juntos forman todo U, y no comparten nada.', { op: 'a i b o', r: 'A ∪ A′ = U' }],
          ['Si U fueran solo los días de lunes a viernes, A′ sería vacío.', { op: '', t: 'sin U no hay complemento' }],
        ], 'A′: lo de U que no está en A. Depende del universo.'),
      xpHaz('conjunto', 'U = {1, 2, …, 8} y A son los primos: {2, 3, 5, 7}. Mete en P los elementos de $A\'$.',
        { nombre: 'P', items: ['1', '2', '3', '4', '5', '6', '7', '8'], meta: ['1', '4', '6', '8'], pista: 'Recorre U y deja por fuera los que están en A.' }, 'A′ = {1, 4, 6, 8}.')],
    ['Diferencia simétrica',
      mira(venn({ na: 'Ana', nb: 'Juan', els: [['L', 'a'], ['M', 'a'], ['P', 'i'], ['Q', 'i'], ['R', 'b'], ['S', 'b']] }),
        'Ana y Juan coleccionan láminas. Quieren cambiarse las que el otro **no** tiene: eso es la **diferencia simétrica**.', { k: 6, op: '', t: 'láminas de un álbum', r: '' }, [
          ['Ana tiene L, M, P y Q. Juan tiene P, Q, R y S.', { t: 'dos colecciones' }],
          ['Las que tienen los dos, P y Q, no sirven para cambiar.', { op: 'i', r: 'P y Q: repetidas' }],
          ['Sirven las que están en una sola colección: L, M, R y S.', { op: 'a b', r: 'A △ B = {L, M, R, S}' }],
          ['A △ B es estar en uno o en otro, pero no en los dos.', { t: 'A △ B: uno solo' }],
          ['Se arma juntando las dos diferencias: (A − B) ∪ (B − A).', { r: '(A − B) ∪ (B − A)' }],
        ], 'A △ B: en uno o en otro, pero no en los dos. Es (A − B) ∪ (B − A).'),
      xpHaz('casillas', 'Con $A = \\{1, 2, 3\\}$ y $B = \\{2, 3, 4, 5\\}$:',
        { filas: [{ tex: '$A \\triangle B$', r: '{1, 4, 5}' }, { tex: '$A \\cap B$', r: '{2, 3}' }], fichas: ['{1, 4, 5}', '{2, 3}', '{1, 2, 3, 4, 5}', '{4, 5}'], pista: 'Primero encuentra lo común; la simétrica es todo lo demás de los dos.' }, 'Común: 2 y 3. Lo de uno solo: 1, 4 y 5.')],
    ['Tres conjuntos',
      mira(venn3({ na: 'canta', nb: 'baila', nc: 'actúa', els: [['Lía', 1], ['Pablo', 2], ['Eva', 4], ['Tito', 3], ['Rosa', 7], ['Iván', 0]] }),
        'Con **tres** círculos el diagrama tiene más zonas. Vale ordena a los artistas de la feria del colegio.', { k: 0, z: 0, t: '', r: '' }, [
          ['Lía solo canta, Pablo solo baila y Eva solo actúa.', { k: 3, r: 'una cosa cada uno' }],
          ['Tito canta y baila, pero no actúa: va en el cruce de dos círculos.', { k: 4, r: 'dos cosas' }],
          ['Rosa hace las tres cosas: va en el centro, donde se cruzan los tres.', { k: 5, r: 'las tres' }],
          ['Iván no hace ninguna: afuera de los círculos, dentro de U.', { k: 6, r: 'ninguna' }],
          ['Los puntos marcan las zonas que quedaron vacías. En total hay 8 zonas.', { z: 1, r: '8 zonas' }],
          ['Para ubicar algo, hazle tres preguntas: ¿está en A? ¿en B? ¿en C?', { t: 'tres preguntas' }],
        ], 'Tres conjuntos dan 8 zonas; tres preguntas de sí o no dicen dónde va cada cosa.', 220),
      xpHaz('casillas', '¿Cuántas zonas tiene el diagrama, contando la de afuera?',
        { filas: [{ tex: '$\\text{con 2 conjuntos}$', r: '4' }, { tex: '$\\text{con 3 conjuntos}$', r: '8' }], fichas: ['4', '8', '3', '6', '9'], pista: 'Cada conjunto nuevo responde una pregunta más de sí o no.' }, '2² = 4 y 2³ = 8 zonas.')],
    ['Contar sin repetir',
      mira(venn({ na: 'bailaron', nb: 'cantaron', els: [['10', 'a'], ['4', 'i'], ['8', 'b'], ['3', 'o']] }),
        'En una fiesta de 25 invitados, 14 bailaron, 12 cantaron y 4 hicieron las dos cosas. ¿Cuántos hicieron **algo**?', { k: 0, op: '', t: '25 invitados', r: '' }, [
          ['Empieza por el cruce: 4 bailaron y cantaron.', { k: 2, op: 'i', r: 'cruce: 4' }],
          ['De los 14 que bailaron, 4 ya están en el cruce: solo bailaron 10.', { op: 'a', r: '14 − 4 = 10' }],
          ['De los 12 que cantaron, solo cantaron 12 − 4 = 8.', { k: 3, op: 'b', r: '12 − 4 = 8' }],
          ['Hicieron algo 10 + 4 + 8 = 22. Si sumas 14 + 12 = 26, cuentas dos veces a los 4.', { op: 'a i b', r: '14 + 12 − 4 = 22' }],
          ['Los que no hicieron nada: 25 − 22 = 3.', { k: 4, op: 'o', r: 'ninguno: 3' }],
          ['Regla: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).', { op: '', t: 'lo común se resta una vez' }],
        ], 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B): lo común se resta una vez.'),
      xpHaz('casillas', 'Usa la regla para contar.',
        { filas: [{ tex: '$n(A) = 9,\\ n(B) = 7,\\ n(A \\cap B) = 2:\\ n(A \\cup B)$', r: '14' }, { tex: '$n(A \\cup B) = 20,\\ n(A) = 12,\\ n(B) = 11:\\ n(A \\cap B)$', r: '3' }], fichas: ['14', '3', '16', '18', '23'], pista: 'Suma los dos grupos y quita lo común; en la segunda, lo que la suma se pasa es el cruce.' }, '9 + 7 − 2 = 14 y 12 + 11 − 20 = 3.')],
    ['Errores comunes',
      mira(pizarra([['∪ es «y»', '∪ es «o»'], ['A − B = B − A', 'A − B ≠ B − A'], ['n(A ∪ B) = 14 + 12', 'restar lo común'], ['A′ sin decir U', 'A′ dentro de U']]),
        'Los errores típicos con operaciones. Uno de ellos cuesta muchos puntos en los exámenes: **sumar sin restar**.', { k: 0, t: '', r: '' }, [
          ['Error 1: confundir ∪ con ∩. Unión es «o»: basta estar en uno.', { k: 1, r: 'unión: o; intersección: y' }],
          ['Error 2: creer que A − B es lo mismo que B − A. El orden importa.', { k: 2, r: 'el orden importa' }],
          ['Error 3: sumar dos grupos que se cruzan sin restar lo común.', { k: 3, r: 'lo común se resta una vez' }],
          ['Error 4: hablar de complemento sin saber cuál es el universo U.', { k: 4, r: 'primero U' }],
          ['Antes de operar, dibuja el Venn: las zonas no se equivocan.', { t: 'dibuja primero' }],
        ], 'Unión es «o», intersección es «y»; la diferencia tiene orden; al contar, resta lo común.'),
      xpHaz('casillas', 'Con $A = \\{1, 2\\}$ y $B = \\{2, 3\\}$:',
        { filas: [{ tex: '$A - B$', r: '{1}' }, { tex: '$B - A$', r: '{3}' }, { tex: '$A \\cap B$', r: '{2}' }], fichas: ['{1}', '{3}', '{2}', '{1, 3}'], pista: 'Ubica cada número en su zona del diagrama.' }, 'El 2 es común; el 1 es solo de A y el 3, solo de B.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En un grupo de **45** estudiantes, 30 leen en el bus, 19 oyen música y 7 hacen las dos cosas. ¿Cuántos **no** hacen ninguna?',
        { dib: (v, K) => venn({ na: 'leen', nb: 'música', els: [['30 en total', 'a'], ['7', 'i'], ['19 en total', 'b']] })({ k: 3, op: '', t: '45 estudiantes', r: `ninguna: ${N(v.k)}` }, K), v: { k: 0 }, alto: 250,
        manijas: [sl('k', 0, 15, 'no hacen ninguna')], metas: { k: 3 }, pista: 'Cuenta primero cuántos hacen algo, sin contar dos veces el cruce.' }, '30 + 19 − 7 = 42 hacen algo; 45 − 42 = 3 no hacen nada.')],
  ], 'Unión, intersección, diferencia, complemento y simétrica son zonas del Venn; al contar, lo común se resta una vez.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('alg-0a', {
    '¿Está bien definido?': ['cj-bien-definido'], 'Pertenecer o no pertenecer': ['cj-lonchera', 'cj-pertenece'], 'Por extensión: uno por uno': ['cj-extension'],
    'Por comprensión: la regla': ['cj-traduce', 'cj-regla'], 'Sin repetidos y sin orden': ['cj-sin-repetir'], 'Ahora sí, un problema': ['cj-tiro-cardinal'],
  });
  reparte('alg-0b', {
    'Finito, infinito y universal': ['cj-cuantos'], 'Subconjunto: caber adentro': ['cj-camisetas', 'cj-cabe-en'], 'Iguales y subconjunto propio': ['cj-gemelo', 'cj-simbolos'],
    'Todos los subconjuntos': ['cj-arma-partes'], 'Disjuntos': ['cj-traslapa'], 'Ahora sí, un problema': ['cj-tiro-partes'],
  });
  reparte('alg-0c', {
    'Unión e intersección': ['cj-jugos'], 'Diferencia: lo de uno solo': ['cj-opera'], 'Complemento: lo que falta': ['cj-casilleros'], 'Diferencia simétrica': ['cj-elige-op'],
    'Tres conjuntos': ['cj-tres-zonas'], 'Contar sin repetir': ['cj-encuesta', 'cj-zonas-tienda'], 'Ahora sí, un problema': ['cj-tiro-union'],
  });
}
