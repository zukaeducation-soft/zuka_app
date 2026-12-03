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
