// Preicfes · Matemáticas · mundo icf-ma-ecuaciones: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos. Una puesta en escena por
// lección: 1 Rosa y su balanza en la plaza, 2 el taller de don Efra, 3 Nidia y los faros del puerto de noche, 4 Julián en la zona de carga.
(() => {
  const sig = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const expr = (A, B) => { const a = A ? `${A === 1 ? '' : A}x` : ''; return a && B ? `${a} + ${B}` : a || `${B}`; };

  // ───────────────────────────────────────── piezas comunes
  // Balanza de platos derecha o inclinada (th en grados, positivo = baja la izquierda).
  const balanza = (K, th, iz, de, o = {}) => {
    const cx = 170, by = o.by || 50, L = 92, py = o.py || 186, w = 112, r = th * Math.PI / 180, dx = L * Math.cos(r), dy = L * Math.sin(r);
    const pl = [cx - dx, py + dy], pr = [cx + dx, py - dy];
    let s = K.p([[cx - 30, py + 26], [cx + 30, py + 26], [cx + 6, by + 8], [cx - 6, by + 8]], 'fz');
    [[[cx - dx, by + dy], pl], [[cx + dx, by - dy], pr]].forEach(([E, P]) => { s += K.l(E[0], E[1], P[0] - w / 2 + 8, P[1], 'lm') + K.l(E[0], E[1], P[0] + w / 2 - 8, P[1], 'lm'); });
    s += K.l(cx - dx, by + dy, cx + dx, by - dy, 'gr') + K.c(cx, by, 6, 'fk');
    s += (iz ? iz(pl[0], pl[1]) : '') + (de ? de(pr[0], pr[1]) : '');
    return s + K.r(pl[0] - w / 2, pl[1], w, 6, 'fz', 3) + K.r(pr[0] - w / 2, pr[1], w, 6, 'fz', 3);
  };
  // Pila de cajas (16 de alto) a la izquierda del centro del plato y de pesas (8 de alto) a la derecha; las `qc`/`qp` de arriba, quitadas.
  const pila = (K, x, y, nc, np, qc = 0, qp = 0, et = '?') => {
    let s = '';
    for (let i = 0; i < nc; i++) s += i >= nc - qc ? K.r(x - 34, y - (i + 1) * 16, 22, 15, 'fn d', 3) : K.r(x - 34, y - (i + 1) * 16, 22, 15, 'fa', 3) + K.t(x - 23, y - i * 16 - 4, et, 's');
    for (let j = 0; j < np; j++) s += K.r(x + 12, y - (j + 1) * 8, 22, 7, j >= np - qp ? 'fn d' : 'fg', 2);
    return s;
  };
  const rejilla = (K, x0, y0, u, n, m = n) => {
    let s = '';
    for (let i = 0; i <= n; i++) s += K.l(x0 + i * u, y0, x0 + i * u, y0 - m * u, 'ls') + (i % 2 ? '' : K.t(x0 + i * u, y0 + 14, i, 's tm'));
    for (let j = 0; j <= m; j++) s += K.l(x0, y0 - j * u, x0 + n * u, y0 - j * u, 'ls') + (j % 2 || !j ? '' : K.t(x0 - 6, y0 - j * u + 4, j, 's tm', 'end'));
    return s;
  };
  const lancha = (K, x, y, cls = 'fA') => K.p([[x - 11, y - 2], [x + 11, y - 2], [x + 6, y + 6], [x - 6, y + 6]], cls) + K.l(x, y - 2, x, y - 13, 'la');
  const faro = (K, x, y, et) => K.p([[x - 7, y + 40], [x + 7, y + 40], [x + 4, y + 8], [x - 4, y + 8]], 'fc') + K.r(x - 6, y, 12, 8, 'fG', 2) + K.t(x, y + 54, et, 's tg');
  const cuadro = (K, x, y, w, cls = 'fa') => K.r(x, y, w, w, cls, 2);

  // ───────────────────────────────────────── lección 1 · Rosa y la balanza de la plaza
  const plaza = (v, K) => {
    let s = '';
    if (v.s > 0.01) s += K.f(v.s, [3, 5, 7, 9].map((n, i) => K.c(60 + i * 46, 30, 15, 'fc') + K.t(60 + i * 46, 35, n, 's')).join('') + K.c(244, 30, 15, 'fA') + K.t(244, 35, v.b < 0.5 ? '11' : '?', 's') + K.t(300, 35, 'regla: +2', 's tm'));
    if (v.b > 0.01) {
      const et = v.q > 0.9 ? '7' : '?';
      s += K.f(v.b, balanza(K, 0, (x, y) => pila(K, x, y, 1, 2, 0, 0, et), (x, y) => pila(K, x, y, 0, 9), { by: 76, py: 186 }));
    }
    return s + K.f(v.q, K.t(170, 226, 'caja + 2 = 9, así que la caja guarda 7', 's ta'));
  };
  const B1 = { py: 196 };
  const rosaQuita = (v, K) => {
    const et = v.c === 4 && v.p === 2 ? '6' : '?';
    const s = balanza(K, 0, (x, y) => pila(K, x, y, 6, 2, v.c, v.p, et), (x, y) => pila(K, x, y, 4, 14, v.c, v.p, et), { by: 46, py: B1.py });
    return s + K.t(170, 226, `quedan ${expr(6 - v.c, 2 - v.p)} = ${expr(4 - v.c, 14 - v.p)}`, 's ta');
  };
  const U5 = 44;   // la barra de Iris; un año mide 4
  const barras5 = (v, K) => {
    let s = K.t(18, 38, 'Iris', 's tm', 'start') + K.r(64, 24, U5, 20, 'fa', 3) + K.t(64 + U5 / 2, 38, 'x', 's');
    s += K.t(18, 88, 'tío', 's tm', 'start');
    for (let i = 0; i < v.k; i++) s += K.r(64 + i * U5, 74, U5 - 1, 20, 'fa', 3) + K.t(64 + i * U5 + U5 / 2, 88, 'x', 's');
    if (v.r) s += K.r(64 + v.k * U5 - v.r * 4, 70, v.r * 4, 28, 'ff d', 2) + K.t(64 + v.k * U5 - v.r * 2, 64, `−${v.r}`, 's tf');
    const junt = (1 + v.k) * U5 - v.r * 4;
    s += K.t(18, 158, 'juntos', 's tm', 'start') + K.r(64, 144, junt, 20, 'fg', 3) + K.l(64 + 39 * 4, 136, 64 + 39 * 4, 172, 'lg gr d') + K.t(64 + 39 * 4, 188, '39 años', 's tg');
    return s;
  };
  const columnas7 = (v, K) => {
    let s = K.l(30, 200, 240, 200, 'lm gr');
    [v.n - 1, v.n, v.n + 1].forEach((h, i) => { const x = 116 + (i - 1) * 54; s += K.r(x - 20, 200 - h * 4, 40, h * 4, i === 1 ? 'fa' : 'fg', 3) + K.t(x, 216, sig(h), 's'); });
    const tot = 3 * v.n, y63 = 200 - 63 * 2.2;
    s += K.r(280, y63, 26, 63 * 2.2, 'fn d', 3) + K.r(280, 200 - Math.min(tot, 80) * 2.2, 26, Math.min(tot, 80) * 2.2, tot === 63 ? 'fo' : 'fc', 3);
    return s + K.l(272, y63, 314, y63, 'lg gr') + K.t(293, y63 - 8, '63', 's tg') + K.t(293, 216, 'suman', 's tm');
  };
  const T12 = { x0: 40, y0: 200, u: 6 };
  const terreno = (v, K) => {
    const { x0, y0, u } = T12, X = x0 + v.l * u, Y = y0 - v.a * u;
    let s = K.r(x0, Y, v.l * u, v.a * u, 'su', 2) + K.pl([[x0, Y], [X, Y], [X, y0], [x0, y0], [x0, Y]], 'lg gr');
    s += K.t(x0 + v.l * u / 2, y0 + 16, `largo ${v.l} m`, 's tm') + K.t(x0 - 6, y0 - v.a * u / 2 + 4, `${v.a}`, 's tm', 'end');
    return s + K.t(322, 22, `alambre: ${2 * (v.a + v.l)} de 76 m`, 's ta', 'end');
  };

  xpCambia('icf-ma-ecuaciones-1', {
    '^': { ...xpMira('dibujo', 'En la ruta venías de las sucesiones, donde una regla daba cada término. Ahora el camino va al revés, y empieza en la plaza de mercado.',
      { dib: plaza, v: { s: 0, b: 0, q: 0 }, alto: 236 }, [
        ['En las sucesiones conocías la regla y hallabas el término: 3, 5, 7, 9… el siguiente es 11.', { s: 1 }],
        ['Hoy la pregunta se voltea: se conoce el resultado y se busca el número escondido.', { s: 0.35 }],
        ['Rosa vende panela en la plaza. En un plato pone una caja cerrada y 2 pesas; en el otro, 9 pesas.', { b: 1 }],
        ['La balanza queda derecha. Sorpresa: sin abrir la caja ya se sabe que guarda 7 kilos.', { q: 1 }],
      ], 'Una ecuación pregunta por un número escondido; la balanza derecha dice cuánto vale.'), conecta: 'icf-ma-numeros-3' },
    '$6x + 2 = 4x + 14$': xpHaz('dibujo', '$6x + 2 = 4x + 14$ en la balanza de Rosa. Quita **lo mismo de los dos platos** hasta dejar las cajas solas en un lado y las pesas en el otro.',
      { dib: rosaQuita, v: { c: 0, p: 0 }, metas: { c: 4, p: 2 }, alto: 236, manijas: [
        { k: 'c', min: 0, max: 4, paso: 1, cara: 'v', en: v => [55, B1.py - (6 - v.c) * 16 - 2], de: (x, y) => 6 - (B1.py - 2 - y) / 16 },
        { k: 'p', min: 0, max: 2, paso: 1, cara: 'v', en: v => [285, B1.py - (14 - v.p) * 8 - 2], de: (x, y) => 14 - (B1.py - 2 - y) / 8 }],
        lee: v => `$${expr(6 - v.c, 2 - v.p)} = ${expr(4 - v.c, 14 - v.p)}$`, dice: v => `Quitaste ${v.c} cajas y ${v.p} pesas de cada plato.` },
      'Quitar lo mismo de los dos lados no tuerce la balanza: $2x = 12$, así que $x = 6$.'),
    'Iris tiene x años': xpHaz('dibujo', 'Iris tiene x años y su tío, **el triple menos 5**. Arma la barra del tío: copias de la de Iris y el corte de los años que sobran.',
      { dib: barras5, v: { k: 1, r: 0 }, metas: { k: 3, r: 5 }, alto: 200, manijas: [
        { k: 'k', min: 1, max: 4, paso: 1, cara: 'h', en: v => [64 + v.k * U5, 84], de: x => (x - 64) / U5 },
        { k: 'r', min: 0, max: 8, paso: 1, cara: 'h', en: v => [64 + v.k * U5 - v.r * 4, 116], de: (x, y, v) => (64 + v.k * U5 - x) / 4 }],
        lee: v => `$\\text{tío} = ${v.k === 1 ? '' : v.k}x${v.r ? ` - ${v.r}` : ''}$`, dice: v => `La barra del tío: ${v.k} ${v.k === 1 ? 'copia' : 'copias'} de la de Iris${v.r ? ` menos ${v.r} años` : ''}.` },
      'El triple menos 5 es $3x - 5$; con Iris suman $4x - 5 = 39$: Iris tiene 11 y el tío 28.'),
    'Tres números seguidos suman 63': xpHaz('dibujo', 'Tres números **seguidos** suman 63. Sube la columna del medio: las otras la siguen, una con uno menos y otra con uno más.',
      { dib: columnas7, v: { n: 10 }, metas: { n: 21 }, alto: 226, manijas: [{ k: 'n', min: 10, max: 30, paso: 1, cara: 'v', en: v => [116, 200 - v.n * 4], de: (x, y) => (200 - y) / 4 }],
        lee: v => `$${v.n - 1} + ${v.n} + ${v.n + 1} = ${3 * v.n}$`, dice: v => `Los tres suman ${3 * v.n}.` },
      'Lo que le falta al de abajo le sobra al de arriba: el del medio es $63 \\div 3 = 21$; son 20, 21 y 22.'),
    'Un terreno es 8 m más largo': { ...xpHaz('dibujo', 'Rosa cerca un terreno 8 m más largo que ancho con 76 m de alambre. Arrastra la esquina. Pasar de la situación a la ecuación, lo que sigue en la ruta, empieza así.',
      { dib: terreno, v: { a: 10, l: 10 }, cumple: v => v.l === v.a + 8 && 2 * (v.a + v.l) === 76, sol: { a: 15, l: 23 }, alto: 226, manijas: [
        { k: ['l', 'a'], min: [1, 1], max: [45, 25], paso: [1, 1], cara: 'xy', en: v => [T12.x0 + v.l * T12.u, T12.y0 - v.a * T12.u], de: (x, y) => [(x - T12.x0) / T12.u, (T12.y0 - y) / T12.u] }],
        lee: v => `$2(${v.a} + ${v.l}) = ${2 * (v.a + v.l)}$`, dice: v => `Ancho ${v.a} m y largo ${v.l} m.` },
      'Ancho $a$ y largo $a + 8$: la mitad de la cerca es $2a + 8 = 38$, así que $a = 15$ y el largo, 23.'), prepara: 'icf-ma-lineal-2' },
  });

  // ───────────────────────────────────────── lección 2 · el taller de don Efra
  const taller = (v, K) => {
    let s = K.f(v.a, cuadro(K, 30, 40, 54) + K.t(57, 72, 'x²', 'b') + K.r(100, 40, 14, 54, 'fg', 2) + K.t(107, 110, 'x', 's tm') + cuadro(K, 128, 80, 14, 'ff') + K.t(135, 110, '1', 's tm'));
    s += K.f(v.b, K.t(30, 132, 'x²: cuadrado · x: barra · 1: cuadrito', 's tm', 'start'));
    if (v.c > 0.01) {
      let g = cuadro(K, 170, 40, 40) + cuadro(K, 214, 40, 40);
      for (let i = 0; i < 3; i++) g += K.r(258 + i * 14, 40, 10, 40, 'fg', 2);
      g += cuadro(K, 302, 66, 12, 'ff');
      s += K.f(v.c, g + K.t(240, 100, '2x² + 3x + 1', 'b ta'));
    }
    if (v.d > 0.01) {
      const g = cuadro(K, 214, 150, 40) + K.r(170, 150, 10, 40, 'fg', 2) + cuadro(K, 186, 176, 12, 'ff') + K.r(258, 150, 10, 40, 'fg', 2) + cuadro(K, 272, 150, 40) + K.r(316, 150, 10, 40, 'fg', 2);
      s += K.f(v.d, g + K.t(240, 212, 'otro orden, la misma expresión', 's tg'));
    }
    return s;
  };
  const bandeja3 = (v, K) => {
    let s = K.t(170, 18, '9x + 4 − 6x + 2', 's ta');
    for (let i = 0; i < 9; i++) s += K.r(20 + i * 12, 28, 8, 34, 'fa', 2);
    for (let j = 0; j < 4; j++) s += cuadro(K, 134 + (j % 2) * 12, 30 + Math.floor(j / 2) * 14, 9, 'fg');
    for (let i = 0; i < 6; i++) s += K.r(170 + i * 12, 28, 8, 34, 'ff', 2);
    s += K.t(204, 76, 'se quitan', 's tf');
    for (let j = 0; j < 2; j++) s += cuadro(K, 248 + j * 12, 40, 9, 'fg');
    s += K.l(14, 98, 326, 98, 'ls') + K.t(326, 114, 'bandeja', 's tm', 'end');
    for (let i = 0; i < v.n; i++) s += K.r(40 + i * 14, 132, 8, 34, 'fa', 2);
    for (let j = 0; j < v.m; j++) s += cuadro(K, 40 + j * 14, 190, 10, 'fg');
    return s + K.t(26, 154, 'x', 's ta', 'end') + K.t(26, 200, '1', 's tg', 'end');
  };
  const R5 = { x0: 40, y0: 24, X: 70, u: 10 };
  const rect5 = (v, K) => {
    const { x0, y0, X, u } = R5, R = x0 + X, B = y0 + X;
    let s = cuadro(K, x0, y0, X) + K.t(x0 + X / 2, y0 + X / 2 + 6, 'x²', 'b');
    for (let i = 0; i < v.a; i++) s += K.r(R + i * u, y0, u, X, 'fg', 0);
    for (let j = 0; j < v.b; j++) s += K.r(x0, B + j * u, X, u, 'fg', 0);
    for (let i = 0; i < v.a; i++) for (let j = 0; j < v.b; j++) s += K.r(R + i * u, B + j * u, u, u, 'ff', 0);
    return s + K.t(326, 200, 'debe dar', 's tm', 'end') + K.t(326, 220, 'x² + 11x + 24', 'b ta', 'end');
  };
  const filas7 = (v, K) => {
    const na = Math.floor(14 / v.h), nb = Math.floor(35 / v.h), ra = 14 % v.h, rb = 35 % v.h;
    let s = K.t(170, 16, '14x + 35', 's ta');
    for (let r = 0; r < v.h; r++) {
      const y = 28 + r * 14;
      for (let i = 0; i < na; i++) s += K.r(34 + i * 6, y + 1, 4, 11, 'fa', 1);
      for (let j = 0; j < nb; j++) s += K.r(34 + na * 6 + 6 + j * 5.5, y + 4, 4, 4, 'fg', 1);
    }
    s += K.l(26, 28, 26, 28 + v.h * 14, 'la gr');
    s += K.r(120, 186, 206, 32, 'ff d', 6) + K.t(128, 180, 'sobra', 's tf', 'start');
    for (let i = 0; i < ra; i++) s += K.r(126 + i * 6, 192, 4, 11, 'fa', 1);
    for (let j = 0; j < rb; j++) s += K.r(126 + ra * 6 + 6 + (j % 24) * 7, 194 + Math.floor(j / 24) * 8, 4, 4, 'fg', 1);
    return s;
  };
  const X9 = n => 30 + (n + 5) * 28;
  const recta9 = (v, K) => {
    let s = K.l(18, 200, 322, 200, 'lm gr');
    for (let n = -5; n <= 5; n++) s += K.l(X9(n), 195, X9(n), 205, 'lm') + K.t(X9(n), 222, sig(n), 's tm');
    const val = 2 * v.x * v.x, h = val * 2.6, y18 = 186 - 18 * 2.6;
    s += K.r(X9(v.x) - 12, 186 - h, 24, h, val === 18 ? 'fo' : 'fa', 3) + K.l(20, y18, 320, y18, 'lg d') + K.t(320, y18 - 6, '18', 's tg', 'end');
    return s + K.t(X9(v.x), 180 - h, `${val}`, 's ta');
  };
  const maquina = (v, K) => {
    let s = K.f(v.a, K.r(30, 30, 110, 54, 'fz', 10) + K.r(38, 38, 94, 38, 'fc', 8) + K.t(85, 62, '3x + 2', 'b'));
    s += K.f(v.b, [[1, 5], [2, 8], [3, 11]].map(([e, o], i) => K.t(160, 44 + i * 18, `entra ${e} → sale ${o}`, 's ta', 'start')).join(''));
    if (v.c > 0.01) {
      const X = e => 60 + e * 50, Y = o => 214 - o * 7;
      let g = K.l(50, 214, 300, 214, 'lm') + K.l(50, 214, 50, 104, 'lm');
      [[1, 5], [2, 8], [3, 11], [4, 14]].forEach(([e, o]) => { g += K.c(X(e), Y(o), 5, 'fA') + K.t(X(e), 230, e, 's tm'); });
      s += K.f(v.c, g) + K.f(v.d, K.l(X(0), Y(2), X(4.6), Y(15.8), 'la gr d') + K.t(318, 132, 'una recta', 's ta', 'end'));
    }
    return s;
  };

  xpCambia('icf-ma-ecuaciones-2', {
    '^': { ...xpMira('dibujo', 'En la lección de plantear ecuaciones la letra era una caja con un número adentro. En el taller de don Efra las letras son piezas que se cortan y se juntan.',
      { dib: taller, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 226 }, [
        ['En la plaza, la letra era una caja cerrada. En el taller de don Efra, las letras son piezas de lámina.', { a: 1 }],
        ['Un cuadrado de lado x es x²; una barra de x por 1 es x; un cuadrito es 1.', { b: 1 }],
        ['Con piezas se arma 2x² + 3x + 1: dos cuadrados, tres barras y un cuadrito.', { c: 1 }],
        ['La sorpresa: un montón revuelto es la misma expresión. Solo importa cuántas piezas hay de cada clase.', { d: 1 }],
      ], 'Una expresión es un montón de piezas: lo que cuenta es cuántas hay de cada clase.'), conecta: 'icf-ma-ecuaciones-1' },
    'Junta $9x + 4 - 6x + 2$': xpHaz('dibujo', 'Junta $9x + 4 - 6x + 2$: pon en la bandeja las barras y los cuadritos que quedan.',
      { dib: bandeja3, v: { n: 0, m: 0 }, metas: { n: 3, m: 6 }, alto: 214, manijas: [
        { k: 'n', min: 0, max: 12, paso: 1, cara: 'h', en: v => [46 + v.n * 14, 150], de: x => (x - 46) / 14 },
        { k: 'm', min: 0, max: 9, paso: 1, cara: 'h', en: v => [46 + v.m * 14, 196], de: x => (x - 46) / 14 }],
        lee: v => `$${v.n}x + ${v.m}$`, dice: v => `En la bandeja: ${v.n} barras y ${v.m} cuadritos.` },
      'Barras con barras y cuadritos con cuadritos: $9x - 6x = 3x$ y $4 + 2 = 6$.'),
    '(x + 3)(x + 8)': xpHaz('dibujo', 'Estira las dos franjas hasta que el rectángulo tenga área $x^2 + 11x + 24$.',
      { dib: rect5, v: { a: 0, b: 0 }, cumple: v => v.a + v.b === 11 && v.a * v.b === 24, sol: { a: 3, b: 8 }, alto: 230, manijas: [
        { k: 'a', min: 0, max: 10, paso: 1, cara: 'h', en: v => [R5.x0 + R5.X + v.a * R5.u, R5.y0 + R5.X / 2], de: x => (x - R5.x0 - R5.X) / R5.u },
        { k: 'b', min: 0, max: 10, paso: 1, cara: 'v', en: v => [R5.x0 + R5.X / 2, R5.y0 + R5.X + v.b * R5.u], de: (x, y) => (y - R5.y0 - R5.X) / R5.u }],
        lee: v => `$(x + ${v.a})(x + ${v.b}) = x^2 + ${v.a + v.b}x + ${v.a * v.b}$`, dice: v => `Barras: ${v.a + v.b}; cuadritos en la esquina: ${v.a * v.b}.` },
      'Las franjas juntas dan $11x$ y la esquina 24: el rectángulo es $(x + 3)(x + 8)$.'),
    '14x + 35': xpHaz('dibujo', 'En $14x + 35$ arma filas iguales sin que sobre nada, con el **mayor** número de filas.',
      { dib: filas7, v: { h: 1 }, metas: { h: 7 }, alto: 226, manijas: [{ k: 'h', min: 1, max: 10, paso: 1, cara: 'v', en: v => [16, 28 + v.h * 14], de: (x, y) => (y - 28) / 14 }],
        lee: v => `$${v.h}$ filas`, dice: v => `${v.h} ${v.h === 1 ? 'fila' : 'filas'}; ${14 % v.h || 35 % v.h ? 'algo sobra' : 'no sobra nada'}.` },
      'Siete filas de $2x + 5$: el factor común es 7 y $14x + 35 = 7(2x + 5)$.'),
    'Con $x = -3$': xpHaz('dibujo', 'Mueve x hasta el valor **negativo** con el que $2x^2$ vale 18. Ojo: primero se eleva al cuadrado y después se multiplica.',
      { dib: recta9, v: { x: 1 }, metas: { x: -3 }, alto: 232, manijas: [{ k: 'x', min: -5, max: 5, paso: 1, cara: 'h', en: v => [X9(v.x), 200], de: x => (x - 30) / 28 - 5 }],
        lee: v => `$2 \\cdot (${v.x})^2 = 2 \\cdot ${v.x * v.x} = ${2 * v.x * v.x}$`, dice: v => `Con x = ${sig(v.x)}, 2x² vale ${2 * v.x * v.x}.` },
      '$(-3)^2 = 9$, que es positivo; por 2 da 18. Con negativos, el paréntesis manda.'),
    '$': { ...xpMira('dibujo', 'Para cerrar el taller: una expresión es una máquina que convierte un número en otro. Mira qué dibujan sus parejas: con eso empieza la función lineal.',
      { dib: maquina, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 240 }, [
        ['Don Efra arma una máquina que cobra 2 mil fijos y 3 mil por hora: su expresión es 3x + 2.', { a: 1 }],
        ['Entra 1, sale 5; entra 2, sale 8; entra 3, sale 11. Cada hora suma lo mismo.', { b: 1 }],
        ['Si cada pareja se dibuja como un punto, quedan en fila.', { c: 1 }],
        ['Esa fila es una recta: de la situación a su ecuación es lo que sigue en la ruta.', { d: 1 }],
      ], 'Una expresión como 3x + 2 es una regla: da una salida por cada entrada, y sus parejas forman una recta.'), prepara: 'icf-ma-lineal-2' },
  });

  // ───────────────────────────────────────── lección 3 · Nidia y los faros del puerto
  const P0 = { x0: 40, y0: 214, u: 16 };
  const puerto = (v, K) => {
    const X = x => P0.x0 + x * P0.u, Y = y => P0.y0 - y * P0.u;
    let s = K.f(0.4 + 0.6 * v.a, rejilla(K, P0.x0, P0.y0, P0.u, 10) + faro(K, 300, 20, 'faro 1') + faro(K, 300, 120, 'faro 2'));
    if (v.b > 0.01) s += K.f(v.b, K.l(X(0), Y(10), X(10), Y(0), 'la') + [[1, 9], [4, 6], [7, 3]].map(([a, b]) => K.c(X(a), Y(b), 4, 'fc')).join('') + K.t(X(0) + 6, Y(10) + 4, 'x + y = 10', 's ta', 'start'));
    if (v.c > 0.01) s += K.f(v.c, K.l(X(4), Y(0), X(10), Y(6), 'lg') + [[5, 1], [6, 2], [8, 4]].map(([a, b]) => K.c(X(a), Y(b), 4, 'fc')).join('') + K.t(X(10) - 4, Y(6) - 8, 'x = y + 4', 's tg', 'end'));
    if (v.d > 0.01) s += K.f(v.d, lancha(K, X(7), Y(3)) + K.t(X(7) + 14, Y(3) + 4, '(7, 3)', 'b ta', 'start'));
    return s;
  };
  const G1 = { x0: 40, y0: 230, u: 18 };
  const pista1 = (v, K) => {
    const X = x => G1.x0 + x * G1.u, Y = y => G1.y0 - y * G1.u;
    let s = rejilla(K, G1.x0, G1.y0, G1.u, 12, 12);
    s += K.l(X(0), Y(12), X(12), Y(0), 'la') + K.t(X(1), Y(12) + 4, 'suman 12', 's ta', 'start');
    return s + K.l(X(0), Y(0), X(12), Y(6), 'lg') + K.t(X(12), Y(6) - 8, 'el primero, doble', 's tg', 'end');
  };
  const RT = { xs: [258, 308], y0: 200, y1: 80, max: 8 };
  const tinto = (K, x, y) => K.r(x, y + 4, 14, 16, 'fa', 3) + K.l(x + 14, y + 9, x + 18, y + 13, 'la');
  const pan = (K, x, y) => K.r(x, y + 8, 22, 12, 'fg', 6);
  const recibos3 = (v, K) => {
    let s = '';
    [[2, 1, 11], [2, 4, 20]].forEach(([a, b, t], k) => {
      const y = 24 + k * 64;
      s += K.r(10, y - 6, 232, 40, 'fc', 6);
      for (let i = 0; i < a; i++) s += tinto(K, 18 + i * 24, y);
      for (let j = 0; j < b; j++) s += pan(K, 68 + j * 28, y);
      s += K.t(234, y + 20, `${t}`, 'b', 'end');
    });
    [['t', 0, 'tinto'], ['p', 1, 'pan']].forEach(([k, i, et]) => {
      const x = RT.xs[i], y = RT.y0 - v[k] / RT.max * (RT.y0 - RT.y1);
      s += K.l(x, RT.y1 - 10, x, RT.y0, 'ls') + K.r(x - 18, y + 14, 36, 20, 'fc', 4) + K.t(x, y + 28, v[k], 's ta') + K.t(x, RT.y0 + 18, et, 's tm');
    });
    return s;
  };
  const boletas = (v, K) => {
    let s = '';
    for (let i = 0; i < 16; i++) { const x = 34 + i * 17, ocho = i < v.k; s += K.r(x + 1, 60, 15, 30, ocho ? 'fa' : 'fg', 3) + K.t(x + 8.5, 80, ocho ? '8' : '3', 's'); }
    const dx = 34 + v.k * 17;
    s += K.l(dx, 50, dx, 98, 'lf gr') + K.t(dx - 4, 44, 'de 8', 's tm', 'end') + K.t(dx + 4, 44, 'de 3', 's tm', 'start');
    const tot = 8 * v.k + 3 * (16 - v.k), W = 260, sx = W / 128;
    s += K.r(40, 150, W, 14, 'fc', 4) + K.r(40, 150, tot * sx, 14, tot === 78 ? 'fo' : 'fA', 4) + K.l(40 + 78 * sx, 142, 40 + 78 * sx, 172, 'lg gr') + K.t(40 + 78 * sx, 186, '78 mil', 's tg');
    return s;
  };
  const hermanos = (v, K) => {
    let s = K.l(60, 210, 280, 210, 'lm gr');
    for (let y = 0; y <= 40; y += 10) s += K.l(60, 210 - y * 4, 280, 210 - y * 4, 'ls') + K.t(54, 214 - y * 4, y, 's tm', 'end');
    [['m', 120, 'menor', 'fg'], ['M', 220, 'mayor', 'fa']].forEach(([k, x, et, cls]) => { s += K.r(x - 24, 210 - v[k] * 4, 48, v[k] * 4, cls, 3) + K.t(x, 226, et, 's tm') + K.t(x + 30, 214 - v[k] * 4, v[k], 's', 'start'); });
    return s;
  };
  const planes = (v, K) => {
    const X = h => 50 + h * 26, Y = c => 210 - c * 4.2;
    let s = K.l(50, 210, 320, 210, 'lm') + K.l(50, 210, 50, 30, 'lm');
    for (let h = 0; h <= 10; h += 2) s += K.t(X(h), 226, h, 's tm');
    s += K.f(v.a, K.t(60, 28, 'lancha A: 10 + 2h · lancha B: 4h', 's ta', 'start'));
    if (v.b > 0.01) s += K.f(v.b, K.l(X(0), Y(10), X(10), Y(30), 'la gr') + K.l(X(0), Y(0), X(10), Y(40), 'lg gr') + K.t(X(10), Y(30) + 16, 'A', 's ta') + K.t(X(10) - 10, Y(40) + 4, 'B', 's tg', 'end'));
    if (v.c > 0.01) s += K.f(v.c, K.c(X(5), Y(20), 7, 'fA') + K.t(X(5) + 10, Y(20) + 20, '(5, 20)', 'b ta', 'start'));
    if (v.d > 0.01) s += K.f(v.d, K.r(X(0), 196, X(5) - X(0), 8, 'fg', 2) + K.r(X(5), 196, X(10) - X(5), 8, 'fa', 2) + K.t(X(2.5), 190, 'conviene B', 's tm') + K.t(X(7.5), 190, 'conviene A', 's tm'));
    return s;
  };

  xpCambia('icf-ma-ecuaciones-3', {
    '^': { ...xpMira('dibujo', 'Venías de las expresiones algebraicas: cada una era una regla. En el puerto de Nidia, de noche, hay dos reglas a la vez, una por cada faro.',
      { dib: puerto, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 236 }, [
        ['Nidia cuida el puerto de noche. Cada faro alumbra solo las lanchas que cumplen su pista.', { a: 1 }],
        ['Faro 1: x y y suman 10. Hay muchas lanchas que lo cumplen: (1, 9), (4, 6), (7, 3)…', { b: 1 }],
        ['Faro 2: x es 4 más que y. También hay muchas: (5, 1), (6, 2), (8, 4)…', { c: 1 }],
        ['Sorpresa: una sola lancha está en las dos rectas, la de (7, 3). Hallarla es resolver un sistema.', { d: 1 }],
      ], 'Un sistema son dos pistas al mismo tiempo; la solución es el punto que cumple las dos.'), conecta: 'icf-ma-ecuaciones-2' },
    'Dos números suman 12': xpHaz('dibujo', 'Dos números suman 12 y el primero es el doble del segundo. Lleva la lancha al punto que cumple las dos pistas.',
      { dib: pista1, v: { x: 2, y: 2 }, metas: { x: 8, y: 4 }, alto: 248, manijas: [
        { k: ['x', 'y'], min: [0, 0], max: [12, 12], paso: [1, 1], cara: 'xy', en: v => [G1.x0 + v.x * G1.u, G1.y0 - v.y * G1.u], de: (x, y) => [(x - G1.x0) / G1.u, (G1.y0 - y) / G1.u] }],
        lee: v => `$(${v.x}, ${v.y})$`, dice: v => `En (${v.x}, ${v.y}): suman ${v.x + v.y} y el primero ${v.x === 2 * v.y ? 'sí' : 'no'} es el doble.` },
      'En (8, 4): $8 + 4 = 12$ y 8 es el doble de 4. Es el cruce de las dos rectas.'),
    'Dos tintos y un pan valen 11': xpHaz('dibujo', 'Dos tintos y un pan valen 11; dos tintos y cuatro panes, 20. Cuelga el precio del tinto y el del pan.',
      { dib: recibos3, v: { t: 0, p: 0 }, metas: { t: 4, p: 3 }, alto: 226, manijas: [['t', 0], ['p', 1]].map(([k, i]) => ({ k, min: 0, max: RT.max, paso: 1, cara: 'v', en: v => [RT.xs[i], RT.y0 - v[k] / RT.max * (RT.y0 - RT.y1)], de: (x, y) => (RT.y0 - y) / (RT.y0 - RT.y1) * RT.max })),
        lee: v => `$2 \\cdot ${v.t} + ${v.p} = ${2 * v.t + v.p}, \\quad 2 \\cdot ${v.t} + 4 \\cdot ${v.p} = ${2 * v.t + 4 * v.p}$`, dice: v => `Con esos precios, los recibos dan ${2 * v.t + v.p} y ${2 * v.t + 4 * v.p}.` },
      'Los tintos se repiten: 3 panes más cuestan 9 más, 3 cada pan. Entonces cada tinto vale 4.'),
    'Hay 16 boletas': xpHaz('dibujo', 'Hay 16 boletas de 3 y de 8 mil que suman 78 mil. Mueve la divisoria: a su izquierda quedan las de 8.',
      { dib: boletas, v: { k: 0 }, metas: { k: 6 }, alto: 200, manijas: [{ k: 'k', min: 0, max: 16, paso: 1, cara: 'h', en: v => [34 + v.k * 17, 112], de: x => (x - 34) / 17 }],
        lee: v => `$${v.k} \\cdot 8 + ${16 - v.k} \\cdot 3 = ${8 * v.k + 3 * (16 - v.k)}$`, dice: v => `${v.k} de 8 y ${16 - v.k} de 3: suman ${8 * v.k + 3 * (16 - v.k)} mil.` },
      'Todas de 3 sumarían 48; faltan 30 y cada cambio a 8 suma 5: son 6 de 8 y 10 de 3.'),
    'Dos hermanos tienen juntos 52': xpHaz('dibujo', 'Dos hermanos tienen juntos 52 años y se llevan 8. Sube las dos barras hasta sus edades.',
      { dib: hermanos, v: { m: 10, M: 10 }, metas: { m: 22, M: 30 }, alto: 234, manijas: [['m', 120], ['M', 220]].map(([k, x]) => ({ k, min: 0, max: 40, paso: 1, cara: 'v', en: v => [x, 210 - v[k] * 4], de: (px, py) => (210 - py) / 4 })),
        lee: v => `$${v.m} + ${v.M} = ${v.m + v.M}, \\quad ${v.M} - ${v.m} = ${v.M - v.m}$`, dice: v => `Suman ${v.m + v.M} y se llevan ${v.M - v.m}.` },
      'Sin los 8 de ventaja quedan 44, dos veces el menor: 22 y 30.'),
    '$': { ...xpMira('dibujo', 'Para cerrar la noche en el puerto: dos planes de alquiler también son un sistema. El cruce de sus rectas dice desde cuándo conviene cada uno.',
      { dib: planes, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 236 }, [
        ['Nidia compara dos lanchas de alquiler: la A cobra 10 fijos y 2 por hora; la B, 4 por hora sin fijo.', { a: 1 }],
        ['Cada plan es una recta: lo que cuesta según las horas.', { b: 1 }],
        ['Se cruzan en 5 horas, donde las dos cobran 20: ese punto es la solución del sistema.', { c: 1 }],
        ['Antes de 5 horas conviene la B; después, la A. Comparar planes así es lo que sigue en la ruta.', { d: 1 }],
      ], 'El cruce de dos planes es la solución de su sistema: ahí cuestan lo mismo, y a cada lado gana uno.'), prepara: 'icf-ma-lineal-3' },
  });

  // ───────────────────────────────────────── lección 4 · Julián en la zona de carga
  const cabina = (K, x, piso, n, hc, cls = 'fg') => {
    let s = K.r(x, piso - 150, 100, 154, 'fc', 4) + K.c(x + 18, piso - 52, 7, 'fz') + K.r(x + 11, piso - 44, 14, 40, 'fz', 4);
    for (let i = 0; i < n; i++) s += K.r(x + 44, piso - (i + 1) * hc, 48, hc - 1, cls, 1);
    return s;
  };
  const carga = (v, K) => {
    let s = K.f(v.a * (1 - v.b), balanza(K, 0, (x, y) => pila(K, x, y, 1, 0, 0, 0, 'x'), (x, y) => pila(K, x, y, 0, 6), { by: 40, py: 110 }) + K.t(170, 150, 'una balanza: un solo valor', 's tm'));
    s += K.f(v.b, cabina(K, 40, 214, Math.round(v.n), 14) + K.t(160, 40, 'máximo 300 kg', 's tg', 'start') + K.t(160, 60, 'cajas de 40 kg', 's tm', 'start'));
    s += K.f(v.c, [1, 2, 3, 4, 5, 6, 7].map(n => K.c(160 + (n - 1) * 22, 100, 8, 'fo') + K.t(160 + (n - 1) * 22, 104, n, 's')).join('') + K.t(160, 128, 'todas suben', 's to', 'start'));
    s += K.f(v.d, K.c(160 + 7 * 22, 100, 8, 'ff') + K.t(160 + 7 * 22, 104, '8', 's') + K.t(160, 152, '7 · 40 = 280: sube', 's ta', 'start') + K.t(160, 172, '8 · 40 = 320: pita', 's tf', 'start'));
    return s;
  };
  const XR = n => 30 + (n + 6) * 280 / 12;
  const rayo5 = (v, K) => {
    let s = K.t(170, 26, '−3x &lt; 12', 'b');
    const x = XR(v.b);
    s += K.r(v.d ? x : 24, 103, v.d ? 316 - x : x - 24, 14, 'fa', 2) + K.l(18, 110, 322, 110, 'lm');
    for (let n = -6; n <= 6; n++) s += K.l(XR(n), 105, XR(n), 115, 'lm') + K.t(XR(n), 136, sig(n), 's tm');
    s += K.c(x, 110, 8, v.e ? 'fA' : 'fc') + K.l(x, 100, x, 80 - v.e * 22, 'ls d');
    return s + K.ar(170, 170, v.d ? 286 : 54, 170, 'la gr') + K.t(170, 194, v.d ? 'hacia los mayores' : 'hacia los menores', 's tm');
  };
  const S7 = 2.2;
  const presupuesto = (v, K) => {
    const tot = 28 + 9 * v.n, tope = 30 + 100 * S7;
    let s = K.r(30, 90, 28 * S7, 26, 'fz', 3) + K.t(30 + 14 * S7, 108, 'entrada', 's');
    for (let i = 0; i < v.n; i++) s += K.r(30 + (28 + 9 * i) * S7 + 1, 90, 9 * S7 - 2, 26, 30 + (28 + 9 * (i + 1)) * S7 > tope + 0.5 ? 'ff' : 'fg', 3);
    s += K.l(tope, 72, tope, 134, 'lg gr') + K.t(tope, 62, '100 mil', 's tg');
    return s + K.t(170, 172, `gasto: ${tot} mil`, tot > 100 ? 's tf' : 's ta');
  };
  const buses9 = (v, K) => {
    let s = K.t(20, 26, '200 personas · 45 por bus', 's tm', 'start') + K.l(10, 124, 330, 124, 'lm');
    for (let i = 0; i < v.n; i++) { const x = 18 + i * 38, lleno = Math.max(0, Math.min(1, (200 - i * 45) / 45)); s += K.r(x, 78, 32, 38, 'fc', 5) + K.r(x + 2, 114 - 34 * lleno, 28, 34 * lleno, 'fa', 3) + K.c(x + 7, 119, 3.5, 'fz') + K.c(x + 25, 119, 3.5, 'fz'); }
    const faltan = 200 - 45 * v.n;
    return s + K.t(170, 176, faltan > 0 ? `quedan ${faltan} sin puesto` : `sobran ${-faltan} puestos`, faltan > 0 ? 's tf' : 's ta');
  };
  const ascensor12 = (v, K) => {
    const kg = 140 + 25 * v.n;
    let s = cabina(K, 40, 214, v.n, 6, kg > 500 ? 'ff' : 'fg') + K.c(40 + 34, 214 - 52, 7, 'fz') + K.r(40 + 27, 214 - 44, 14, 40, 'fz', 4);
    s += K.t(170, 40, 'máximo 500 kg', 's tg', 'start') + K.t(170, 60, 'dos personas de 70 kg', 's tm', 'start') + K.t(170, 80, 'cajas de 25 kg', 's tm', 'start');
    return s + K.t(170, 110, `pesa ${kg} kg`, kg > 500 ? 's tf' : 's ta', 'start');
  };

  xpCambia('icf-ma-ecuaciones-4', {
    '^': { ...xpMira('dibujo', 'En la lección de plantear ecuaciones, la balanza buscaba un solo número. En la zona de carga de Julián lo que importa es otra cosa: un límite.',
      { dib: carga, v: { a: 0, b: 0, c: 0, d: 0, n: 0 }, alto: 226 }, [
        ['En la balanza de la plaza se buscaba el único peso que la dejaba derecha.', { a: 1 }],
        ['Julián maneja desde afuera un montacargas que sube solo las cajas y aguanta como máximo 300 kg.', { b: 1, n: 7 }],
        ['Con cajas de 40 kg sube con 1, con 2… hasta con 7: no hay una respuesta, hay muchas.', { c: 1 }],
        ['Sorpresa: con 7 cajas son 280 kg y sube; con 8 serían 320 y pita. El límite queda entre las dos.', { d: 1 }],
      ], 'Una desigualdad no busca un número: dice hasta dónde se puede llegar.'), conecta: 'icf-ma-ecuaciones-1' },
    '-3x < 12': xpHaz('dibujo', 'Pinta los números que cumplen $-3x < 12$: mueve el borde, la flecha y el aro (lleno entra, hueco no).',
      { dib: rayo5, v: { b: 0, d: 0, e: 1 }, metas: { b: -4, d: 1, e: 0 }, alto: 206, manijas: [
        { k: 'b', min: -6, max: 6, paso: 1, cara: 'h', en: v => [XR(v.b), 110], de: x => (x - 30) * 12 / 280 - 6 },
        { k: 'd', min: 0, max: 1, paso: 1, cara: 'h', en: v => [v.d ? 300 : 40, 170], de: x => (x - 40) / 260 },
        { k: 'e', min: 0, max: 1, paso: 1, cara: 'v', en: v => [XR(v.b), 80 - v.e * 22], de: (x, y) => (80 - y) / 22 }],
        lee: v => `$x ${v.d ? (v.e ? '\\ge' : '>') : (v.e ? '\\le' : '<')} ${v.b}$`, dice: v => `Borde en ${sig(v.b)}, hacia los ${v.d ? 'mayores' : 'menores'}, ${v.e ? 'con' : 'sin'} el borde.` },
      'Al dividir entre $-3$ el signo se voltea: $x > -4$, y el $-4$ no entra.'),
    'Con 100 mil se pagan 28': xpHaz('dibujo', 'Con 100 mil se pagan 28 de entrada y 9 por juego. Llena la barra con la mayor cantidad de juegos que alcanza.',
      { dib: presupuesto, v: { n: 0 }, metas: { n: 8 }, alto: 190, manijas: [{ k: 'n', min: 0, max: 12, paso: 1, cara: 'h', en: v => [30 + (28 + 9 * v.n) * S7, 103], de: x => ((x - 30) / S7 - 28) / 9 }],
        lee: v => `$28 + 9 \\cdot ${v.n} = ${28 + 9 * v.n} ${28 + 9 * v.n <= 100 ? '\\le' : '>'} 100$`, dice: v => `${v.n} ${v.n === 1 ? 'juego' : 'juegos'}.` },
      '$28 + 9 \\cdot 8 = 100$: con 8 juegos se gasta justo todo. «Como máximo» deja entrar el borde.'),
    'Un bus lleva 45': xpHaz('dibujo', 'Un bus lleva 45 personas y van 200 al paseo. Pon los buses que hacen falta para que nadie se quede.',
      { dib: buses9, v: { n: 1 }, metas: { n: 5 }, alto: 190, manijas: [{ k: 'n', min: 1, max: 8, paso: 1, cara: 'h', en: v => [18 + v.n * 38 - 3, 142], de: x => (x + 3 - 18) / 38 }],
        lee: v => `$${v.n} \\cdot 45 = ${45 * v.n}$`, dice: v => `${v.n} ${v.n === 1 ? 'bus' : 'buses'}.` },
      '$200 \\div 45 \\approx 4.4$: con 4 buses quedan 20 personas, así que hacen falta 5. Aquí se redondea hacia arriba.'),
    'Un ascensor aguanta 500 kg': { ...xpHaz('dibujo', 'Julián y un compañero (70 kg cada uno) suben cajas de 25 kg en un ascensor de 500 kg. Carga el máximo: comparar planes, lo que sigue, usa estos límites.',
      { dib: ascensor12, v: { n: 0 }, metas: { n: 14 }, alto: 226, manijas: [{ k: 'n', min: 0, max: 20, paso: 1, cara: 'v', en: v => [108, 210 - v.n * 6], de: (x, y) => (210 - y) / 6 }],
        lee: v => `$140 + 25 \\cdot ${v.n} = ${140 + 25 * v.n}$`, dice: v => `${v.n} ${v.n === 1 ? 'caja' : 'cajas'}.` },
      'Quedan $500 - 140 = 360$ kg y $360 \\div 25 = 14.4$: caben 14 cajas; la parte decimal no completa otra.'), prepara: 'icf-ma-lineal-3' },
  });

  // ───────────────────────────────────────── «Así lo pregunta el examen»: la figura del problema sobre la hoja
  // La muestra lleva `en.figura` y algunos momentos `fig` (redibujan con ese n); el «Tu turno» lleva `figura` con los datos
  // del enunciado y nada que delate la opción. Las preguntas, opciones y claves siguen en js/explora-icf-ma-7-pasos.js.
  const conFig = (figura, fig) => viejo => ({ ...viejo, en: { ...viejo.en, figura }, momentos: viejo.momentos.map((m, i) => (fig[i] != null ? { ...m, fig: fig[i] } : m)) });
  const turnoFig = figura => viejo => ({ ...viejo, figura });
  const libreta = (K, x, y, et) => K.r(x, y, 26, 38, 'fa', 3) + K.l(x + 5, y + 3, x + 5, y + 35, 'lm') + K.t(x + 15, y + 24, et, 's');

  // 1 · Lina: un estuche una vez y c cuadernos repetidos.
  const lina = (K, n) => {
    let s = K.r(18, 40, 84, 36, 'fg', 8) + K.l(26, 49, 94, 49, 'lm') + K.t(60, 68, '6 mil', 's') + K.t(60, 94, 'un estuche', 's tm');
    [128, 162, 196].forEach(x => { s += libreta(K, x, 38, '4'); });
    s += K.t(240, 62, '…', 'b') + K.t(190, 94, 'c cuadernos de 4 mil', 's tm');
    s += K.r(262, 38, 68, 42, 'fc', 6) + K.t(296, 55, 'total', 's tm') + K.t(296, 72, '30 mil', 's ta');
    if (n >= 1) s += K.t(60, 114, 'una sola vez', 's tg') + K.t(190, 114, 'se repite c veces', 's ta');
    if (n >= 2) s += K.r(18, 124, 60, 22, 'fg', 3) + K.t(48, 140, '6', 's') + K.r(80, 124, 240, 22, 'fa', 3) + K.t(200, 140, '4 · c', 's');
    return s;
  };
  // 1 · Tu turno: la moto en el taller y su cuenta.
  const moto = K => {
    let s = K.c(40, 92, 15, 'fz') + K.c(112, 92, 15, 'fz') + K.c(40, 92, 5, 'fc') + K.c(112, 92, 5, 'fc');
    s += K.p([[40, 92], [62, 66], [100, 66], [112, 92]], 'fa') + K.r(56, 58, 32, 8, 'fz', 4) + K.l(100, 66, 108, 50, 'la') + K.l(102, 50, 116, 50, 'la');
    s += K.r(150, 10, 180, 104, 'fc', 6);
    [['revisión', '15 mil', 32], ['cada repuesto', '9 mil', 54], ['repuestos', 'r', 76]].forEach(([a, b, y], i) => { s += K.t(162, y, a, i === 2 ? 's tm' : 's', 'start') + K.t(320, y, b, i === 2 ? 's ta' : 's', 'end'); });
    return s + K.l(162, 86, 320, 86, 'lm') + K.t(162, 104, 'total', 's', 'start') + K.t(320, 104, '51 mil', 's ta', 'end');
  };

  // 2 · El rectángulo de ancho x y largo «el doble más 4»; cada momento resalta lo que mide una opción.
  const R2 = { x0: 90, y0: 34, w: 160, h: 56 };
  const marco2 = (K, n) => {
    const { x0, y0, w, h } = R2, X = x0 + w, Y = y0 + h, larg = n === 5 ? '6' : n >= 1 ? '2x + 4' : 'el doble del ancho, más 4', anch = n === 5 ? '1' : 'x';
    let s = n === 3 ? K.r(x0, y0, w, h, 'su', 2) + K.t(x0 + w / 2, y0 + h / 2 + 5, 'área', 's ta') : '';
    s += K.pl([[x0, y0], [X, y0], [X, Y], [x0, Y], [x0, y0]], 'lm');
    const lado = { arr: [x0, y0, X, y0], izq: [x0, y0, x0, Y], aba: [x0, Y, X, Y], der: [X, y0, X, Y] };
    const luz = n === 2 ? ['arr', 'izq'] : n === 4 || n === 5 ? ['arr', 'izq', 'aba', 'der'] : n === 6 ? ['arr', 'aba'] : [];
    luz.forEach(k => { const [a, b, c, d] = lado[k]; s += K.l(a, b, c, d, 'la gr'); });
    s += K.t(x0 + w / 2, y0 - 9, larg, n >= 1 ? 's ta' : 's') + K.t(x0 - 9, y0 + h / 2 + 4, anch, 's', 'end');
    if (n >= 4) s += K.t(x0 + w / 2, Y + 18, larg, 's ta') + K.t(X + 9, y0 + h / 2 + 4, anch, 's', 'start');
    const pie = { 2: 'un ancho y un largo: medio borde', 6: 'solo los dos largos', 4: 'x + (2x + 4) + x + (2x + 4)', 5: '1 + 6 + 1 + 6 = 14' }[n];
    return s + (pie ? K.t(170, 136, pie, n === 6 ? 's tf' : 's ta') : '');
  };
  // 2 · Tu turno: la huerta, con sus medidas tal como las dice el enunciado.
  const huerta = K => K.r(96, 34, 150, 52, 'fc', 2) + K.pl([[96, 34], [246, 34], [246, 86], [96, 86], [96, 34]], 'lm') +
    K.t(171, 24, 'largo: el triple del ancho, menos 2', 's') + K.t(87, 64, 'x', 's', 'end') + K.t(171, 106, 'huerta', 's tm');

  // 3 · Dos compras de arepas y gaseosas; los totales a la derecha de cada una.
  const arepa = (K, x, y, et = '') => K.c(x, y, 10, 'fg') + (et ? K.t(x, y + 4, et, 's') : '');
  const gaseosa = (K, x, y, et = '') => K.r(x - 6, y - 12, 12, 26, 'fa', 3) + K.r(x - 3, y - 17, 6, 6, 'fa', 1) + (et ? K.t(x, y + 26, et, 's ta') : '');
  const compras = (K, n) => {
    let s = K.t(170, 14, 'a: precio de la arepa · g: precio de la gaseosa', 's tm');
    [[2, 3, 13, 'a', '2a + 3g'], [1, 2, 8, 'b', 'a + 2g']].forEach(([na, ng, t, , ec], k) => {
      const y = 28 + k * 54;
      s += K.r(10, y, 192, 44, 'fc', 6) + (n === 1 ? K.r(132, y + 8, 66, 28, 'su', 4) : '');
      for (let i = 0; i < na; i++) s += arepa(K, 32 + i * 26, y + 22, n >= 3 ? '2' : '');
      for (let j = 0; j < ng; j++) s += gaseosa(K, 84 + j * 18, y + 22, '');
      s += K.t(194, y + 29, `${t} mil`, 'b', 'end');
      if (n >= 2) s += K.t(212, y + 27, `${ec} = ${t}`, 's ta', 'start');
      if (n >= 3) s += K.t(84 + (ng - 1) * 9, y + 42, `g = 3`, 's ta');
    });
    return s + (n === 1 ? K.t(170, 140, 'cada compra con su propio total', 's tg') : '');
  };
  // 3 · Tu turno: nueve cosas sin abrir y los dos precios.
  const bolsa9 = K => {
    let s = '';
    for (let i = 0; i < 9; i++) s += K.r(14 + i * 22, 26, 20, 28, 'fn d', 4) + K.t(24 + i * 22, 45, '?', 's tm');
    s += K.t(112, 74, '9 cosas', 's tm');
    s += K.arc(234, 34, 8, 0, 360, 'la') + K.t(256, 39, 'manilla 2 mil', 's', 'start');
    s += K.c(232, 66, 6, 'fa') + K.r(236, 64, 12, 4, 'fa', 1) + K.t(256, 71, 'llavero 1 mil', 's', 'start');
    return s + K.t(170, 104, 'pagaron 14 mil en total', 's ta');
  };

  // 4 · La regla de estaturas de 100 a 200 cm; la banda y los aros salen con la explicación.
  const H4 = h => 30 + (h - 100) * 2.8;
  const estatura = (K, n) => {
    let s = K.t(170, 18, 'estatura en centímetros', 's tm');
    if (n === 3) s += K.r(H4(100), 64, H4(120) - H4(100), 12, 'ff d', 2) + K.r(H4(190), 64, H4(200) - H4(190), 12, 'ff d', 2);
    if (n === 1 || n === 2) s += K.r(H4(120), 64, H4(190) - H4(120), 12, 'fa', 2);
    s += K.l(20, 70, 320, 70, 'lm');
    for (let h = 100; h <= 200; h += 10) s += K.l(H4(h), 65, H4(h), 75, 'lm') + (h % 20 || h === 120 ? '' : K.t(H4(h), 94, h, 's tm'));
    s += K.t(H4(120), 48, '120', 's tg') + K.t(H4(190), 48, '190', 's tg') + K.l(H4(120), 52, H4(120), 62, 'lg') + K.l(H4(190), 52, H4(190), 62, 'lg');
    if (n === 1 || n === 2) s += K.c(H4(120), 70, 7, 'fA') + K.c(H4(190), 70, 7, n === 2 ? 'ff' : 'fc');
    const pie = { 1: '120 entra · 190 no entra', 2: 'con 190 justos no se sube', 3: 'los que no pueden subir' }[n];
    return s + (pie ? K.t(170, 116, pie, n === 1 ? 's ta' : 's tf') : '');
  };
  // 4 · Tu turno: la recta de las edades con los dos bordes del enunciado, sin decir cuál entra.
  const E4 = e => 30 + (e - 8) * 23;
  const edades = K => {
    let s = K.t(170, 18, 'edad en años', 's tm') + K.l(20, 60, 320, 60, 'lm');
    for (let e = 8; e <= 20; e++) s += K.l(E4(e), 55, E4(e), 65, 'lm') + (e === 12 || e === 17 ? '' : K.t(E4(e), 84, e, 's tm'));
    [12, 17].forEach(e => { s += K.l(E4(e), 34, E4(e), 66, 'lg d') + K.t(E4(e), 84, e, 's tg'); });
    return s + K.t(E4(12), 30, 'más de 12', 's tg', 'end') + K.t(E4(17), 30, 'como máximo 17', 's tg', 'start');
  };

  xpCambia('icf-ma-ecuaciones-1', {
    'Lina pagó 30 mil': conFig({ alto: 156, alt: 'Un estuche de 6 mil, varios cuadernos de 4 mil y un total de 30 mil.', dib: lina }, { 1: 1, 4: 2 }),
    'revisar la moto': turnoFig({ alto: 120, alt: 'Una moto y la cuenta del taller: revisión 15 mil, cada repuesto 9 mil, r repuestos, total 51 mil.', dib: moto }),
  });
  xpCambia('icf-ma-ecuaciones-2', {
    'el largo es el doble del ancho más 4': conFig({ alto: 146, alt: 'Un rectángulo de ancho x cuyo largo es el doble del ancho más 4.', dib: marco2 }, { 0: 1, 1: 2, 2: 3, 3: 6, 4: 4, 5: 5 }),
    'Una huerta mide x de ancho': turnoFig({ alto: 116, alt: 'Una huerta rectangular de ancho x; el largo es el triple del ancho menos 2.', dib: huerta }),
  });
  xpCambia('icf-ma-ecuaciones-3', {
    'Dos arepas y tres gaseosas': conFig({ alto: 150, alt: 'Dos compras: dos arepas y tres gaseosas por 13 mil; una arepa y dos gaseosas por 8 mil.', dib: compras }, { 1: 1, 4: 2, 5: 3 }),
    'manillas (m)': turnoFig({ alto: 114, alt: 'Nueve cosas sin abrir, manillas de 2 mil y llaveros de 1 mil, pagadas con 14 mil.', dib: bolsa9 }),
  });
  xpCambia('icf-ma-ecuaciones-4', {
    'medir **al menos** 120 cm': conFig({ alto: 126, alt: 'Una regla de estaturas de 100 a 200 cm con marcas en 120 y en 190.', dib: estatura }, { 1: 1, 3: 2, 4: 3, 5: 1 }),
    'Una tarifa es para quienes': turnoFig({ alto: 96, alt: 'Una recta de edades de 8 a 20 años con marcas en 12 y en 17.', dib: edades }),
  });
})();
