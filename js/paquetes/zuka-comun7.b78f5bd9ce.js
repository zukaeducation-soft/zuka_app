// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-ma-ecuaciones.js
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
;
//#archivo js/explora-ma-lineal.js
// Preicfes · Matemáticas · mundo icf-ma-lineal: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Puesta en escena: lineal-1 el agua (la muestra), lineal-2 el taxi de noche de Don Elkin, lineal-3 Valentina y su plan de celular.
{
  const X = (x, xm) => 52 + x / xm * 256, Y = (y, ym) => 176 - y / ym * 144;
  const r2 = x => Math.round(x * 100) / 100;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');       // en pantalla: 10 000
  const tmil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, '\\,');    // en TeX: 10\,000
  // Plano de 0 a xm y de 0 a ym, con rayas cada sx y cada sy.
  const plano = (K, o) => {
    let s = '';
    for (let i = 0; i <= o.xm + 1e-9; i += o.sx) s += K.l(X(i, o.xm), 32, X(i, o.xm), 176, i ? 'ls' : 'lm') + K.t(X(i, o.xm), 192, mil(i), 's tm');
    for (let k = 0; k <= o.ym + 1e-9; k += o.sy) s += K.l(52, Y(k, o.ym), 308, Y(k, o.ym), k ? 'ls' : 'lm') + (k ? K.t(46, Y(k, o.ym) + 4, mil(k), 's tm', 'end') : '');
    if (o.ex) s += K.t(308, 170, o.ex, 's tg', 'end');
    if (o.ey) s += K.t(58, 26, o.ey, 's ta', 'start');
    return s;
  };
  // Curva y = f(x) de 0 a xm, cortada donde se sale del plano.
  const curva = (K, f, o, cls) => {
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const x = o.xm * i / 60, y = f(x);
      if (y > o.ym || y < 0) { if (pts.length) break; continue; }
      pts.push([X(x, o.xm), Y(y, o.ym)]);
    }
    return pts.length > 1 ? K.pl(pts, cls) : '';
  };
  // Raya vertical que se arrastra de lado (para comparar dos planes en un mismo valor).
  const raya = (k, o) => ({ k, min: 0, max: o.xm, paso: 1, cara: 'h', en: v => [X(v[k], o.xm), 44], de: x => (x - 52) / 256 * o.xm });
  const cursor = (K, x, o, fs) => K.l(X(x, o.xm), 44, X(x, o.xm), 176, 'lm d') + fs.map(([f, c]) => (f(x) <= o.ym ? K.c(X(x, o.xm), Y(f(x), o.ym), 5, c) : '')).join('');
  const rotulo = (K, f, o, t, cls) => { let x = o.xm; while (f(x) > o.ym && x > 0) x -= o.xm / 60; return K.t(Math.min(X(x, o.xm) + 4, 300), Y(f(x), o.ym) - 6, t, cls, 'start'); };
  // «Así lo pregunta el examen»: la figura del problema (escena `hoja`, figura.dib(K, n)). Un depósito que empieza lleno hasta
  // `nivel` (de `cap`) y pierde `sale` por unidad; a la derecha, las unidades 0, 1 y 2. Con `vals`, n dibuja la idea de un momento:
  // 1 el signo (baja), 2 el punto de partida, 3 el cambio parejo, 4 los tres valores.
  const deposito = (K, o, n = 0) => {
    const y0 = 160, h = 124, lv = y0 - o.nivel / o.cap * h, cx = [208, 254, 300], cy = y => y0 - y / o.cap * h, pila = o.forma === 'pila';
    let s = pila ? K.r(54, 26, 32, 10, 'fz', 3) + K.r(30, 36, 80, 124, 'fz', 10) + K.r(36, lv, 68, y0 - 6 - lv, 'fa', 6)
      : K.r(30, 30, 80, 130, 'fz', 6) + K.r(32, lv, 76, y0 - 2 - lv, 'fa', 4) + K.r(64, 160, 12, 8, 'fz', 2);
    s += K.l(110, lv, 122, lv, 'lm') + K.t(126, lv + 4, o.rot, 's ta', 'start');
    s += K.ar(150, 112, 150, 140, n === 1 ? 'lf gr' : 'lm') + K.t(150, 158, o.sale, `s ${n === 1 ? 'tf' : 'tm'}`) + K.t(150, 174, `cada ${o.ud}`, `s ${n === 1 ? 'tf' : 'tm'}`);
    s += K.l(186, y0, 322, y0, 'lm') + cx.map((x, i) => K.t(x, y0 + 16, i, 's tm')).join('') + K.t(322, y0 + 32, o.uds, 's tm', 'end');
    const v = o.vals || [];
    if (n === 1) s += K.ar(cx[0], cy(o.nivel) + 4, cx[2], cy(o.nivel) + 40, 'lf d') + K.t(cx[2], cy(o.nivel) - 2, 'baja', 's tf', 'end');
    if (n === 2) s += K.c(cx[0], cy(v[0]), 6, 'fG') + K.t(cx[0] + 10, cy(v[0]) - 8, `empieza en ${v[0]}`, 's tg', 'start');
    if (n === 3) s += [0, 1].map(i => K.t((cx[i] + cx[i + 1]) / 2, y0 - 30, `−${o.paso}`, 's ta')).join('') + K.t(254, 40, 'cada vez lo mismo', 's tm');
    if (n === 4) s += v.map((y, i) => K.r(cx[i] - 12, cy(y), 24, y0 - cy(y), 'fg', 3) + K.t(cx[i], cy(y) - 6, y, 's tg')).join('');
    else s += cx.map((x, i) => (n === 2 && !i ? '' : K.t(x, y0 - 30, '?', 'b tm'))).join('');
    return s;
  };
  // El recibo de la lavandería: arriba lo que dice el aviso; abajo, con n, lo que cobraría cada opción por 2 kilos.
  const LAV = [null,
    ['A', [[6000, 'fg', 'kilo 1'], [6000, 'fg', 'kilo 2'], [2500, 'fa']], 'tf'],
    ['C', [[8500, 'fc', 'kilo 1'], [8500, 'fc', 'kilo 2']], 'tf'],
    ['D', [[6000, 'fg'], [2500, 'fa']], 'tf'],
    ['B', [[6000, 'fg'], [2500, 'fa', 'kilo 1'], [2500, 'fa', 'kilo 2']], 'to']];
  const lavanderia = (K, n = 0) => {
    const u = 17, x0 = 24;
    let s = K.t(x0, 22, 'el servicio, una vez', 's tm', 'start') + K.r(x0, 30, 6 * u, 26, 'fg', 4) + K.t(x0 + 3 * u, 48, '6 000', 's')
      + K.t(x0 + 130, 22, 'por cada kilo', 's tm', 'start') + K.r(x0 + 130, 30, 2.5 * u, 26, 'fa', 4) + K.t(x0 + 130 + 1.25 * u, 48, '2 500', 's')
      + K.t(316, 48, '× k kilos', 's tm', 'end');
    if (!n) return s + K.t(170, 110, 'C = ?', 'b tm');
    const [op, bl, cl] = LAV[n], tot = bl.reduce((a, b) => a + b[0], 0);
    s += K.t(x0, 92, `opción ${op} con 2 kilos`, 's tm', 'start') + K.t(316, 92, `= ${mil(tot)}`, `s ${cl}`, 'end');
    let x = x0;
    bl.forEach(([w, c, et]) => { s += K.r(x, 100, w / 1000 * u - 2, 26, c, 4) + K.t(x + w / 2000 * u, 118, mil(w), 's') + (et ? K.t(x + w / 2000 * u, 142, et, 's tm') : ''); x += w / 1000 * u; });
    if (n === 3) s += K.t(170, 142, 'con 1 kilo o con 10, lo mismo', 's tf');
    return s;
  };
  // Los dos planes de Ana: las rectas y la raya de sus 30 minutos; con n, los cobros en 30 (1) y el empate en 40 (2).
  const PE = { xm: 60, ym: 60000, sx: 10, sy: 15000, ex: 'minutos', ey: 'pesos' };
  const planA = x => 20000 + 500 * x, planB = x => 1000 * x;
  const planesAna = (K, n = 0) => {
    let s = plano(K, PE) + curva(K, planA, PE, 'la gr') + K.t(X(60, 60) - 4, Y(planA(60), 60000) + 16, 'A', 's ta', 'end') + curva(K, planB, PE, 'lg gr') + K.t(X(56, 60) - 6, Y(planB(56), 60000), 'B', 's tg', 'end');
    s += K.l(X(30, 60), 40, X(30, 60), 176, 'lm d') + K.t(X(30, 60), 36, 'Ana: 30 min', 's tm');
    if (n === 1) s += K.c(X(30, 60), Y(planA(30), 60000), 5, 'fa') + K.t(X(30, 60) - 8, Y(planA(30), 60000) - 6, '35 000', 's ta', 'end')
      + K.c(X(30, 60), Y(planB(30), 60000), 5, 'fG') + K.t(X(30, 60) + 8, Y(planB(30), 60000) + 14, '30 000', 's tg', 'start');
    if (n === 2) s += K.c(X(40, 60), Y(40000, 60000), 7, 'fF') + K.t(X(40, 60) + 10, Y(40000, 60000) + 16, 'empate en 40', 's tf', 'start');
    return s;
  };
  // Los dos talleres de Luis: lo que dice cada aviso y las 5 horas que necesita (sin rectas: no se delata cuál cobra menos).
  const talleres = K => {
    let s = '';
    [['TALLER X', 'fijo: 30 000', '10 000 por hora', 14], ['TALLER Y', 'sin fijo', '18 000 por hora', 176]].forEach(([n, a, b, x]) => {
      s += K.r(x, 12, 150, 66, 'fc', 8) + K.r(x, 12, 150, 22, 'fz', 8) + K.t(x + 75, 28, n, 's tc') + K.t(x + 12, 52, a, 's', 'start') + K.t(x + 12, 70, b, 's tm', 'start');
    });
    const hx = h => 30 + h * 35;
    s += K.r(hx(0), 112, hx(5) - hx(0), 16, 'fa', 8) + K.t((hx(0) + hx(5)) / 2, 104, 'Luis: 5 horas', 's ta') + K.l(hx(0), 138, hx(8), 138, 'lm');
    for (let h = 0; h <= 8; h++) s += K.l(hx(h), 134, hx(h), 142, 'lm') + K.t(hx(h), 158, h, 's tm');
    return s + K.t(hx(8), 176, 'horas', 's tm', 'end');
  };

  // ───────────────────────────────────────────────────────────────── lineal-1: el agua (la muestra; solo el hilo)
  const balde = (v, K) => {
    const h = 13.6, lv = 176 - v.l * h;
    let s = K.l(150, 20, 150, 34, 'lm') + K.l(150, 20, 196, 20, 'lm') + K.t(204, 24, '21 L en 3 min', 's tg', 'start');
    s += K.r(110, 40, 120, 136, 'fz', 6) + (v.l > 0 ? K.r(112, lv, 116, 174 - lv, 'fa', 4) : '');
    for (let k = 0; k <= 10; k++) s += K.l(230, 176 - k * h, 238, 176 - k * h, 'lm') + (k % 2 ? '' : K.t(244, 180 - k * h, k, 's tm', 'start'));
    return s + K.t(170, 196, 'en 1 minuto', 's tm');
  };
  const P1 = { xm: 8, ym: 60, sx: 2, sy: 15, ex: 'minutos', ey: 'litros' };
  const tanque = (v, K) => plano(K, P1) + K.l(X(0, 8), Y(v.b, 60), X(8, 8), Y(v.b + 40, 60), 'la gr') + K.c(X(3, 8), Y(27, 60), 6, 'fG') + K.t(X(3, 8) + 10, Y(27, 60) + 16, '(3, 27)', 's tg', 'start');

  xpCambia('icf-ma-lineal-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de **tasas**: una llave echa **21 litros en 3 minutos**. Arrastra el nivel del balde hasta lo que entra en **1 minuto**.', {
      dib: balde, v: { l: 0 }, metas: { l: 7 }, alto: 204,
      manijas: [{ k: 'l', min: 0, max: 10, paso: 1, cara: 'v', en: v => [170, 176 - v.l * 13.6], de: (x, y) => (176 - y) / 13.6 }],
      lee: v => `$${v.l} \\cdot 3 = ${v.l * 3} \\text{ litros}$`, dice: () => 'Lo que entra en un minuto, tres veces, tiene que dar lo de tres minutos.',
    }, 'La tasa es lo de cada minuto: $21 \\div 3 = 7$ litros por minuto. En una gráfica, esa tasa será la pendiente.'), conecta: 'icf-ma-proporcion-4' },
    '$': { ...xpHaz('dibujo', 'Un tanque tiene **27 litros** en el minuto **3** y sube **5 por minuto**. Arrastra el punto del minuto **0**: con ese punto de partida empieza la lección que sigue.', {
      dib: tanque, v: { b: 0 }, metas: { b: 12 }, alto: 204,
      manijas: [{ k: 'b', min: 0, max: 30, paso: 1, cara: 'v', en: v => [X(0, 8), Y(v.b, 60)], de: (x, y) => (176 - y) / 144 * 60 }],
      lee: v => `$${v.b} + 5 \\cdot 3 = ${v.b + 15}$`, dice: () => 'La recta tiene que pasar por el punto del minuto 3.',
    }, 'Devolverse 3 minutos de 5 litros: $27 - 15 = 12$. Ese punto de partida es lo fijo de una ecuación.'), prepara: 'icf-ma-lineal-2' },
    'Un tanque tiene 50 litros y pierde': v => ({ ...v, momentos: v.momentos.map((m, i) => ({ ...m, fig: i })),
      en: { ...v.en, figura: { alto: 200, alt: 'Un tanque con 50 litros que pierde 5 litros cada minuto, y los minutos 0, 1 y 2 por llenar',
        dib: (K, n) => deposito(K, { cap: 60, nivel: 50, rot: '50 L', sale: '−5 L', ud: 'minuto', uds: 'minutos', paso: 5, vals: [50, 45, 40] }, n) } } }),
    'Un celular tiene 90 %': v => ({ ...v, figura: { alto: 200, alt: 'Una batería al 90 % que pierde 4 % cada hora, y las horas 0, 1 y 2 por llenar',
      dib: K => deposito(K, { forma: 'pila', cap: 100, nivel: 90, rot: '90 %', sale: '−4 %', ud: 'hora', uds: 'horas' }) } }),
  });

  // ───────────────────────────────────────────────────────────────── lineal-2: el taxi de noche de Don Elkin
  const TX = k => 40 + k * 32;
  const taxi = (v, K) => {
    let s = K.l(22, 160, 318, 160, 'lm');
    for (let k = 0; k <= 8; k++) s += K.l(TX(k), 156, TX(k), 164, 'lm') + K.t(TX(k), 182, k, 's tm');
    s += K.t(318, 198, 'km', 's tm', 'end');
    const x = TX(v.k);
    s += K.r(x - 21, 132, 42, 18, 'fa', 5) + K.r(x - 11, 121, 22, 13, 'fa', 4) + K.c(x - 12, 152, 5, 'fz') + K.c(x + 12, 152, 5, 'fz');
    if (v.e) s += K.r(108, 22, 124, 46, 'fz', 8) + K.t(170, 54, mil(v.b + v.m * v.k), 'ta') + K.t(170, 84, 'taxímetro', 's tm');
    if (v.f) s += K.t(TX(0) + 6, 112, 'banderazo', 's tg', 'start');
    return s;
  };
  const T0 = { k: 0, b: 3600, m: 800, e: 0, f: 0 };
  const barra = (v, K) => {   // 5 + 4x = 41 con cajas
    const s0 = 5, x0 = 30;
    let s = K.r(x0, 80, 5 * s0, 40, 'fz', 4) + K.t(x0 + 12.5, 106, '5', 's');
    for (let i = 0; i < 4; i++) s += K.r(x0 + 25 + i * v.x * s0, 80, v.x * s0, 40, 'fa', 4) + (v.x >= 3 ? K.t(x0 + 25 + (i + 0.5) * v.x * s0, 106, 'x', 's') : '');
    s += K.l(x0 + 41 * s0, 60, x0 + 41 * s0, 140, 'lg d') + K.t(x0 + 41 * s0, 54, '41', 's tg');
    return s;
  };
  const fotos = (v, K) => {
    const s0 = 280 / 240, x0 = 30;
    let s = K.r(x0, 80, 96 * s0, 40, 'fz', 4) + K.t(x0 + 48 * s0, 106, '96', 's');
    for (let i = 0; i < v.d; i++) s += K.r(x0 + (96 + 12 * i) * s0, 80, 12 * s0, 40, 'fa', 2);
    s += K.l(x0 + 180 * s0, 60, x0 + 180 * s0, 140, 'lg d') + K.t(x0 + 180 * s0, 54, '180 fotos', 's tg');
    return s + K.t(x0 + 48 * s0, 146, 'hoy', 's tm') + (v.d ? K.t(x0 + (96 + 6 * v.d) * s0, 146, `${v.d} días`, 's tm') : '');
  };
  const P2 = { xm: 8, ym: 24, sx: 2, sy: 6, ex: 'unidades', ey: 'cobro' };
  const P3 = { xm: 10, ym: 14000, sx: 2, sy: 3500, ex: 'km', ey: 'pesos' };
  const P4 = { xm: 16, ym: 280000, sx: 4, sy: 70000, ex: 'meses', ey: 'pesos' };

  xpCambia('icf-ma-lineal-2', {
    '^': { ...xpHaz('dibujo', 'En **plantear ecuaciones** resolviste cosas como **5 + 4x = 41**. Arrastra el tamaño de las cajas **x** hasta que la barra mida 41.', {
      dib: barra, v: { x: 2 }, metas: { x: 9 }, alto: 160,
      manijas: [{ k: 'x', min: 1, max: 12, paso: 1, cara: 'h', en: v => [30 + (5 + 4 * v.x) * 5, 100], de: x => ((x - 30) / 5 - 5) / 4 }],
      lee: v => `$5 + 4 \\cdot ${v.x} = ${5 + 4 * v.x}$`, dice: () => 'El 5 no cambia: solo crecen las cuatro cajas.',
    }, 'Se quita lo que está solo y se reparte: $36 \\div 4 = 9$. Así se resuelven también los cobros de esta lección.'), conecta: 'icf-ma-ecuaciones-1' },
    'muchos cobros son': xpMira('dibujo', 'Empecemos por la idea, en el taxi de **Don Elkin**: muchos cobros son **un fijo más algo por cada unidad**.', { dib: taxi, v: { ...T0 }, alto: 204 }, [
      ['Don Elkin maneja un taxi de noche. Antes de arrancar, el taxímetro ya marca 3 600.', { e: 1 }],
      ['Eso es el banderazo: se paga apenas uno se sube, aunque el taxi no avance.', { f: 1 }],
      ['Después, cada kilómetro suma 800. Con 1 km marca 4 400; con 2, 5 200.', { k: 2 }],
      ['La sorpresa: el banderazo no se repite. Se cobra una sola vez por viaje.', { k: 4 }],
      ['La regla queda así: un fijo más 800 por cada kilómetro.', { k: 4 }, '$C = 3\\,600 + 800k$'],
    ], 'Un cobro lineal es un fijo, que se paga una vez, más lo mismo por cada unidad.'),
    'Una pizzería cobra 18': xpHaz('dibujo', 'Con esa tarifa, arrastra el taxi de Don Elkin hasta donde el taxímetro marca **7 600**.', {
      dib: taxi, v: { ...T0, e: 1 }, metas: { k: 5 }, alto: 204,
      manijas: [{ k: 'k', min: 0, max: 8, paso: 1, cara: 'h', en: v => [TX(v.k), 141], de: x => (x - 40) / 32 }],
      lee: v => `$3\\,600 + 800 \\cdot ${v.k} = ${tmil(3600 + 800 * v.k)}$`, dice: v => `El taxi va en el kilómetro ${v.k}.`,
    }, 'Sin el banderazo quedan 4 000, y $4\\,000 \\div 800 = 5$ kilómetros.'),
    'Arma la recta de **8 fijos': xpHaz('dibujo', 'Arma la recta de **8 fijos y 1.5 por cada uno**: arrastra dónde empieza y dónde va en **8** unidades.', {
      dib: (v, K) => plano(K, P2) + K.l(X(0, 8), Y(v.b, 24), X(8, 8), Y(v.e, 24), 'la gr'), v: { b: 2, e: 6 }, metas: { b: 8, e: 20 }, alto: 204,
      manijas: [
        { k: 'b', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(0, 8), Y(v.b, 24)], de: (x, y) => (176 - y) / 144 * 24 },
        { k: 'e', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(8, 8), Y(v.e, 24)], de: (x, y) => (176 - y) / 144 * 24 },
      ],
      lee: v => `$(${v.e} - ${v.b}) \\div 8 = ${r2((v.e - v.b) / 8)} \\text{ por cada uno}$`, dice: () => 'Lo fijo es la altura en 0; lo de cada uno, cuánto sube por paso.',
    }, 'Empieza en 8 y en 8 pasos sube $8 \\cdot 1.5 = 12$: termina en 20.'),
    'Un celular tiene 96 fotos': xpHaz('dibujo', 'Un celular tiene **96 fotos** y toma **12 por día**. Arrastra los días hasta que haya **180** fotos.', {
      dib: fotos, v: { d: 0 }, metas: { d: 7 }, alto: 160,
      manijas: [{ k: 'd', min: 0, max: 12, paso: 1, cara: 'h', en: v => [30 + (96 + 12 * v.d) * 280 / 240, 100], de: x => ((x - 30) * 240 / 280 - 96) / 12 }],
      lee: v => `$96 + 12 \\cdot ${v.d} = ${96 + 12 * v.d}$`, dice: () => 'Las 96 de hoy no se mueven: solo crecen los días.',
    }, 'Faltan $180 - 96 = 84$ fotos, y $84 \\div 12 = 7$ días.'),
    'Por 3 clases se pagan 44': xpHaz('dibujo', 'Don Elkin cambió la tarifa. Un viaje de **3 km** costó **5 900** y uno de **8 km**, **9 400**. Arrastra el cobro en **0 km** y en **10 km**.', {
      dib: (v, K) => plano(K, P3) + K.l(X(0, 10), Y(v.b, 14000), X(10, 10), Y(v.e, 14000), 'la gr')
        + K.c(X(3, 10), Y(5900, 14000), 6, 'fG') + K.c(X(8, 10), Y(9400, 14000), 6, 'fG'),
      v: { b: 2000, e: 6000 }, metas: { b: 3800, e: 10800 }, alto: 204,
      manijas: [
        { k: 'b', min: 0, max: 14000, paso: 200, cara: 'v', en: v => [X(0, 10), Y(v.b, 14000)], de: (x, y) => (176 - y) / 144 * 14000 },
        { k: 'e', min: 0, max: 14000, paso: 200, cara: 'v', en: v => [X(10, 10), Y(v.e, 14000)], de: (x, y) => (176 - y) / 144 * 14000 },
      ],
      lee: v => `$(${tmil(v.e)} - ${tmil(v.b)}) \\div 10 = ${tmil((v.e - v.b) / 10)} \\text{ por km}$`, dice: () => 'La recta tiene que pasar por los dos recibos.',
    }, 'De 3 a 8 km subió 3 500: 700 por km. El banderazo nuevo: $5\\,900 - 2\\,100 = 3\\,800$.'),
    '$': { ...xpHaz('dibujo', 'Laura abre una cuenta con **200 000** y cada mes le pagan **4 000** de interés, siempre lo mismo. Arrastra los meses hasta que tenga **240 000**.', {
      dib: (v, K) => plano(K, P4) + K.l(X(0, 16), Y(200000, 280000), X(16, 16), Y(264000, 280000), 'la gr') + K.l(52, Y(240000, 280000), 308, Y(240000, 280000), 'lg d'),
      v: { m: 0 }, metas: { m: 10 }, alto: 204,
      manijas: [{ k: 'm', min: 0, max: 16, paso: 1, cara: 'h', en: v => [X(v.m, 16), Y(200000 + 4000 * v.m, 280000)], de: x => (x - 52) / 256 * 16 }],
      lee: v => `$200\\,000 + 4\\,000 \\cdot ${v.m} = ${tmil(200000 + 4000 * v.m)}$`, dice: v => `Van ${v.m} meses.`,
    }, 'Faltan 40 000, y $40\\,000 \\div 4\\,000 = 10$ meses. El interés simple también es una recta.'), prepara: 'icf-ma-finanzas-1' },
    'Una lavandería cobra 6 000': v => ({ ...v, momentos: v.momentos.map((m, i) => ({ ...m, fig: [0, 0, 1, 2, 3, 4][i] })),
      en: { ...v.en, figura: { alto: 152, alt: 'El aviso de la lavandería: 6 000 una vez por el servicio y 2 500 por cada kilo', dib: (K, n) => lavanderia(K, n) } } }),
    'Un tanque tiene 800 litros': v => ({ ...v, figura: { alto: 200, alt: 'Un tanque con 800 litros al que se le sacan 25 litros cada día, y los días 0, 1 y 2 por llenar',
      dib: K => deposito(K, { cap: 1000, nivel: 800, rot: '800 L', sale: '−25 L', ud: 'día', uds: 'días' }) } }),
  });

  // ───────────────────────────────────────────────────────────────── lineal-3: Valentina elige plan de celular
  const P5 = { xm: 8, ym: 12, sx: 2, sy: 3, ex: 'x', ey: 'y' };
  const P6 = { xm: 8, ym: 20000, sx: 1, sy: 5000, ex: 'GB', ey: 'pesos' };
  const libre = x => 2500 * x, fijo = x => 10000 + 500 * x;
  const valentina = (v, K) => {
    let s = plano(K, P6);
    if (v.a) s += curva(K, libre, P6, 'la gr') + rotulo(K, libre, P6, 'Libre', 's ta');
    if (v.b) s += curva(K, fijo, P6, 'lg gr') + rotulo(K, fijo, P6, 'Fijo', 's tg');
    if (v.cur) s += cursor(K, v.x, P6, [[libre, 'fa'], [fijo, 'fG']]);
    if (v.cruce) s += K.c(X(5, 8), Y(12500, 20000), 8, 'fG') + K.t(X(5, 8), Y(12500, 20000) - 14, 'empate', 's tg');
    return s;
  };
  const compara = (o, fa, fb, k) => (v, K) => plano(K, o) + curva(K, fa, o, 'la gr') + rotulo(K, fa, o, 'A', 's ta') + curva(K, fb, o, 'lg gr') + rotulo(K, fb, o, 'B', 's tg') + cursor(K, v[k], o, [[fa, 'fa'], [fb, 'fG']]);
  const P7 = { xm: 8, ym: 50, sx: 1, sy: 10, ex: 'días', ey: 'costo' };
  const P8 = { xm: 10, ym: 70, sx: 1, sy: 10, ex: 'clases', ey: 'costo' };
  const P9 = { xm: 12, ym: 70, sx: 2, sy: 10, ex: 'GB', ey: 'costo' };
  const PA = { xm: 10, ym: 24000, sx: 2, sy: 6000, ex: 'GB', ey: 'pesos' };
  const PB = { xm: 8, ym: 250, sx: 1, sy: 50, ex: 'horas', ey: 'cantidad' };

  xpCambia('icf-ma-lineal-3', {
    '^': { ...xpHaz('dibujo', 'En **sistemas** resolviste dos ecuaciones a la vez: **y = 2x + 1** y **y = 10 − x**. Arrastra el punto hasta donde las dos rectas se cruzan.', {
      dib: (v, K) => plano(K, P5) + curva(K, x => 2 * x + 1, P5, 'la gr') + curva(K, x => 10 - x, P5, 'lg gr') + K.c(X(v.px, 8), Y(v.py, 12), 6, 'fG'),
      v: { px: 1, py: 1 }, metas: { px: 3, py: 7 }, alto: 204,
      manijas: [{ k: ['px', 'py'], min: [0, 0], max: [8, 12], paso: [1, 1], r: 10, en: v => [X(v.px, 8), Y(v.py, 12)], de: (x, y) => [(x - 52) / 256 * 8, (176 - y) / 144 * 12] }],
      lee: v => `$2 \\cdot ${v.px} + 1 = ${2 * v.px + 1};\\; 10 - ${v.px} = ${10 - v.px}$`, dice: () => 'El cruce cumple las dos ecuaciones al mismo tiempo.',
    }, 'En (3, 7) las dos dan 7. Comparar dos planes es lo mismo: buscar dónde se cruzan.'), conecta: 'icf-ma-ecuaciones-3' },
    'dos planes empatan': xpMira('dibujo', 'Empecemos por la idea, con **Valentina**: dos planes empatan **en el cruce** de sus rectas.', { dib: valentina, v: { a: 0, b: 0, x: 0, cur: 0, cruce: 0 }, alto: 204 }, [
      ['Valentina va a comprar un plan de celular y duda entre dos.', {}],
      ['El Libre no cobra fijo, pero cada GB vale 2 500.', { a: 1 }],
      ['El Fijo cobra 10 000 al mes y cada GB, solo 500.', { b: 1 }],
      ['Con pocos GB gana el Libre: arranca desde cero.', { cur: 1, x: 2 }],
      ['Pero el Fijo sube más despacio y lo alcanza: 2 000 menos por cada GB.', { x: 4 }],
      ['En 5 GB cuestan lo mismo, 12 500: ese cruce es el empate.', { x: 5, cruce: 1 }],
      ['La sorpresa: el mejor plan no existe solo; depende de cuánto use ella.', { x: 7 }],
    ], 'El cruce de las dos rectas es el empate; a cada lado gana un plan distinto.'),
    'A: 3 fijos y 5 por día': xpHaz('dibujo', 'A: **3 fijos** y **5 por día**. B: **15 fijos** y **2 por día**. Arrastra la raya hasta el día en que cuestan **lo mismo**.', {
      dib: compara(P7, d => 3 + 5 * d, d => 15 + 2 * d, 'd'), v: { d: 0 }, metas: { d: 4 }, alto: 204, manijas: [raya('d', P7)],
      lee: v => `$A = ${3 + 5 * v.d};\\; B = ${15 + 2 * v.d}$`, dice: () => 'Mira cuál de los dos puntos queda más arriba.',
    }, 'B empieza 12 más caro y A lo alcanza 3 por día: $12 \\div 3 = 4$ días.'),
    'A: 6 por clase': xpHaz('dibujo', 'A: **6 por clase**. B: **30 fijos** y **1 por clase**. Arrastra la raya a la **primera** clase en que B ya sale **más barato**.', {
      dib: compara(P8, c => 6 * c, c => 30 + c, 'c'), v: { c: 0 }, metas: { c: 7 }, alto: 204, manijas: [raya('c', P8)],
      lee: v => `$A = ${6 * v.c};\\; B = ${30 + v.c}$`, dice: () => 'Empatar no es ganar: B tiene que quedar por debajo.',
    }, 'Empatan en 6 clases (36 y 36). Desde la séptima, B queda abajo: 37 contra 42.'),
    'A: 25 fijos y 2 por GB': xpHaz('fichas', 'Valentina usará **6 GB**. A: **25 fijos** y **2 por GB**. B: **5 por GB**, sin fijo. Pon lo que cobra cada plan con sus 6 GB y cuál le conviene.', {
      slots: ['A con 6 GB', 'B con 6 GB', 'conviene'].map((et, i) => ({ x: 85 * (i + 1), y: 46, w: 80, et })), fichas: ['37', '30', 'B', 'A', '162'], meta: ['37', '30', 'B'], alto: 96,
      pista: 'Calcula los dos cobros con los 6 GB que usará: el fijo se paga una sola vez.',
    }, 'A: $25 + 2 \\cdot 6 = 37$; B: $5 \\cdot 6 = 30$. Con 6 GB le conviene B; con 9 GB o más, ya ganaría A.'),
    'Comprar una impresora cuesta 240': xpHaz('dibujo', 'Valentina tiene el Fijo: **10 000** y **500 por GB**. Un plan nuevo no cobra fijo. Arrastra su recta para que los dos **empaten en 8 GB**.', {
      dib: (v, K) => plano(K, PA) + curva(K, fijo, PA, 'lg gr') + rotulo(K, fijo, PA, 'Fijo', 's tg') + K.l(X(8, 10), 44, X(8, 10), 176, 'lm d') + K.t(X(8, 10), 38, '8 GB', 's tm')
        + K.l(X(0, 10), Y(0, 24000), X(10, 10), Y(v.e, 24000), 'la gr'),
      v: { e: 5000 }, metas: { e: 17500 }, alto: 204,
      manijas: [{ k: 'e', min: 0, max: 24000, paso: 500, cara: 'v', en: v => [X(10, 10), Y(v.e, 24000)], de: (x, y) => (176 - y) / 144 * 24000 }],
      lee: v => `$${tmil(v.e)} \\div 10 = ${tmil(v.e / 10)} \\text{ por GB}$`, dice: () => 'Las dos rectas tienen que juntarse justo en la raya de 8 GB.',
    }, 'Con 8 GB el Fijo cobra 14 000, y $14\\,000 \\div 8 = 1\\,750$ por GB. Antes de 8 GB, gana el plan nuevo.'),
    '$': { ...xpHaz('dibujo', 'Unas bacterias empiezan en **1** y se duplican cada hora; otro cultivo empieza en **40** y suma **10** por hora. Arrastra a la **primera** hora en que ganan las bacterias.', {
      dib: compara(PB, h => 2 ** h, h => 40 + 10 * h, 'h'), v: { h: 0 }, metas: { h: 7 }, alto: 204, manijas: [raya('h', PB)],
      lee: v => `$2^{${v.h}} = ${2 ** v.h};\\; 40 + 10 \\cdot ${v.h} = ${40 + 10 * v.h}$`, dice: () => 'La curva A empieza abajo, pero cada hora se duplica.',
    }, 'En 6 horas: 64 contra 100; en 7: 128 contra 110. Lo que se duplica termina ganándole a cualquier recta.'), prepara: 'icf-ma-curvas-2' },
    'Plan A: 20 000 fijos': v => ({ ...v, momentos: v.momentos.map((m, i) => ({ ...m, fig: [0, 1, 1, 1, 2, 1][i] })),
      en: { ...v.en, figura: { alto: 200, alt: 'Las rectas de los planes A y B, con una raya en los 30 minutos que habla Ana', dib: (K, n) => planesAna(K, n) } } }),
    'Taller X: 30 000': v => ({ ...v, figura: { alto: 184, alt: 'Los avisos de los talleres X y Y, y las 5 horas que necesita Luis', dib: K => talleres(K) } }),
  });
}
;
//#archivo js/explora-ma-finanzas.js
// Preicfes · Matemáticas · mundo icf-ma-finanzas: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Lección 1: Mateo y su abuela ahorran (simple contra compuesto); lección 2: la tienda de doña Rosa (descuentos, IVA, cuotas).
(() => {
  const K = XPK, n2 = x => Math.round(x * 100) / 100;
  const N = x => String(n2(x)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');   // en TeX
  const P = x => String(n2(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');     // en pantalla
  const igual = (a, b) => Math.abs(a - b) < 1e-6;

  // ── Lección 1 ───────────────────────────────────────────────────────────────────────────────────────────────────────
  // La recta del ahorro de Mateo (viene de las funciones lineales): 200 mil al 10 % simple.
  const rX = n => 46 + n * 44, rY = s => 170 - (s - 180) * 0.75;
  const recta = v => {
    let h = K.l(40, 170, 320, 170, 'lm') + K.l(46, 176, 46, 22, 'lm');
    for (let n = 0; n <= 6; n++) h += K.t(rX(n), 188, n, 's tm');
    h += K.t(326, 205, 'años', 's tm', 'end') + K.t(52, 30, 'saldo (mil)', 's tm', 'start');
    const m = (v.s - 200) / 5;
    h += K.l(rX(0), rY(200), rX(6), rY(200 + 6 * m), 'la d');
    h += K.c(rX(0), rY(200), 5, 'fg') + K.t(rX(0) + 10, rY(200) + 16, '200', 's tm', 'start');
    h += K.c(rX(1), rY(230), 5, 'fg') + K.t(rX(1) + 4, rY(230) - 10, '230', 's tm', 'start');
    return h;
  };

  // El frasco de un año: capital abajo, interés encima.
  const fY = s => 170 - (s - 360) * 1.3;
  const frasco = v => {
    let h = K.r(126, 30, 88, 142, 'fc', 14) + K.r(130, fY(400), 80, 170 - fY(400), 'fa', 4);
    if (v.s > 400) h += K.r(130, fY(v.s), 80, fY(400) - fY(v.s), 'fg', 4);
    h += K.t(170, (fY(400) + 170) / 2 + 5, '400', 'b') + K.l(226, fY(400), 250, fY(400), 'lm');
    h += K.t(256, fY(400) + 5, 'capital', 's tm', 'start') + K.t(256, fY(v.s) + 5, v.s > 400 ? 'interés' : '', 's tm', 'start');
    return h + K.t(60, 60, '5 %', 'b tg') + K.t(60, 80, 'anual', 's tm');
  };

  // La torre del préstamo: cada mes se le pone encima el interés de un mes (sin rayas: se calcula).
  const tY = s => 150 - (s - 150) * 1.2;
  const torre = v => {
    let h = K.r(140, 150, 60, 36, 'fa', 3) + K.t(170, 173, '150', 'b');
    if (v.s > 150) h += K.r(140, tY(v.s), 60, 150 - tY(v.s), 'fg', 3);
    for (let s = 160; s <= 240; s += 20) h += K.l(214, tY(s), 222, tY(s), 'lm') + K.t(228, tY(s) + 4, s, 's tm', 'start');
    h += K.r(52, 150 - 9 * 1.2, 40, 9 * 1.2, 'fg', 2) + K.t(72, 166, '1 mes', 's tm');
    return h + K.t(72, 182, '6 % de 150', 's tm');
  };

  // Dos años compuestos: el año 2 gana sobre lo del año 1.
  const bY = s => 180 - (s - 900) * 0.35;
  const barras = v => {
    let h = K.l(16, bY(1000), 300, bY(1000), 'lm d');
    [[24, 1000, 'año 0'], [120, v.a, 'año 1'], [226, v.b, 'año 2']].forEach(([x, s, et]) => {
      h += K.r(x, bY(s), 60, 180 - bY(s), x === 24 ? 'fa' : 'fg', 4) + K.t(x + 30, 196, et, 's tm');
      if (x > 24) h += K.t(x + 30, bY(s) - 18, P(s), 's b');
    });
    return h + K.t(54, bY(1000) - 8, '1 000', 's b');
  };

  // ¿Cuándo se duplica al 15 %? Las dos banderas van dejando su rastro.
  const dX = n => 70 + n * 25, dY = m => 175 - (m - 1) * 95;
  const doble = v => {
    let h = K.l(64, 175, 328, 175, 'lm') + K.l(70, 181, 70, 34, 'lm') + K.l(70, dY(2), 328, dY(2), 'la d') + K.t(318, dY(2) - 6, 'doble', 's tg', 'end');
    for (let n = 0; n <= 10; n += 2) h += K.t(dX(n), 189, n, 's tm');
    const sp = [], cp = [];
    for (let n = 0; n <= v.s; n++) sp.push([dX(n), dY(1 + 0.15 * n)]);
    for (let n = 0; n <= v.c; n++) cp.push([dX(n), dY(Math.pow(1.15, n))]);
    h += K.pl(sp, 'lm') + K.pl(cp, 'lg');
    sp.forEach(q => { h += K.c(q[0], q[1], 3, 'fa'); });
    cp.forEach(q => { h += K.c(q[0], q[1], 3, 'fg'); });
    h += K.l(dX(v.s), 200, dX(v.s), sp.at(-1)[1], 'lm d') + K.l(dX(v.c), 16, dX(v.c), cp.at(-1)[1], 'lm d');
    return h + K.t(8, 204, 'simple', 's tm', 'start') + K.t(8, 20, 'compuesto', 's tg', 'start');
  };

  // Mateo contra su abuela: el tiempo corre y las dos barras crecen.
  const cX = n => 40 + (n - 1) * 29, cY = s => 150 - (s - 100) * 0.8;
  const carrera = v => {
    const m = 100 + 12 * v.n, a = 100 * Math.pow(1.1, v.n);
    let h = K.l(40, 186, 301, 186, 'lm');
    for (let n = 1; n <= 10; n++) h += K.l(cX(n), 182, cX(n), 190, 'lm');
    h += K.r(80, cY(m), 70, 160 - cY(m), 'fa', 4) + K.r(190, cY(a), 70, 160 - cY(a), 'fg', 4);
    h += K.t(115, cY(m) - 8, P(m), 's b') + K.t(225, cY(a) - 8, P(a), 's b');
    h += K.t(115, 176, 'Mateo', 's tm') + K.t(225, 176, 'abuela', 's tm');
    return h + K.t(326, 208, `año ${v.n}`, 's tm', 'end');
  };

  // «Así lo pregunta el examen»: la tabla del saldo como barras, periodo por periodo. n = 0: solo el arranque y los huecos;
  // 1: se marca el arranque; 2: la trampa de sumar siempre lo mismo; 3: multiplicar por el mismo factor.
  const tabla = (C, r, per, rot) => (K2, n) => {
    const f = 1 + r / 100, top = C * f ** 3, y0 = 150, y = s => y0 - 80 * (s - 0.4 * C) / (top - 0.4 * C);
    let h = K2.l(16, y0, 330, y0, 'lm') + K2.t(10, 16, rot, 's tm', 'start');
    h += K2.r(30, y(C), 50, y0 - y(C), 'fa', 4) + K2.t(55, y(C) - 8, P(C), 'b');
    if (n === 1) h += K2.t(55, y(C) - 30, 'arranca aquí', 's ta');
    for (let i = 1; i <= 3; i++) {
      const x = 30 + i * 80, s = n === 2 ? C + C * r / 100 * i : C * f ** i;
      h += n < 2 ? K2.r(x, y(top), 50, y0 - y(top), 'fn', 4) + K2.t(x + 25, (y(top) + y0) / 2 + 6, '?', 'b tm')
        : K2.r(x, y(s), 50, y0 - y(s), n === 2 ? 'ff' : 'fg', 4) + K2.t(x + 25, y(s) - 8, P(s), n === 2 ? 'b tf' : 'b tg');
    }
    for (let i = 0; i <= 3; i++) h += K2.t(55 + i * 80, y0 + 18, `${per} ${i}`, 's tm');
    if (n === 2) h += K2.t(330, 34, `¿sumar ${P(C * r / 100)} cada ${per}?`, 's tf', 'end');
    if (n === 3) h += K2.t(330, 34, `× ${P(f)} cada ${per}`, 's tg', 'end');
    return h;
  };
  const conFig = (p, figura, figs) => ({ ...p, en: { ...p.en, figura }, momentos: p.momentos.map((m, i) => (figs[i] ? { ...m, fig: figs[i] } : m)) });

  xpCambia('icf-ma-finanzas-1', {
    '¿Qué tabla muestra el saldo': p => conFig(p, { alto: 180, alt: 'Barras del saldo: 100 mil en el año 0 y los años 1, 2 y 3 por llenar.', dib: tabla(100, 10, 'año', '100 mil al 10 % anual compuesto') }, { 1: 1, 3: 2, 4: 3 }),
    'Una deuda de 50 mil crece': p => ({ ...p, figura: { alto: 180, alt: 'Barras de la deuda: 50 mil en el mes 0 y los meses 1, 2 y 3 por llenar.', dib: tabla(50, 20, 'mes', '50 mil al 20 % mensual compuesto') } }),
    'Antes de las fórmulas: el **interés**': p => ({ ...p, texto: 'Mateo y su abuela ahorran, cada uno a su manera. Para entenderlos: el **interés** es lo que se paga por usar plata ajena, un **porcentaje** de ella.' }),
    '^': xpHaz('dibujo', 'Mateo ahorra **200** mil al **15 %** anual simple: cada año suma lo mismo, como un plan fijo. Sube el punto del año 5 hasta que la línea pase por el año 1.', {
      conecta: 'icf-ma-lineal-2', dib: recta, v: { s: 200 }, alto: 212,
      manijas: [{ k: 's', min: 200, max: 380, paso: 10, cara: 'v', en: v => [rX(5), rY(v.s)], de: (x, y) => 180 + (170 - y) / 0.75 }],
      metas: { s: 350 }, lee: v => `\\text{año } 5:\\ ${v.s}\\text{ mil}`,
      dice: v => (v.s === 350 ? 'La línea pasa por los dos puntos: sube 30 cada año.' : v.s < 350 ? 'La línea queda por debajo del año 1.' : 'La línea pasa por encima del año 1.'),
      pista: 'En un año subió 30; en cinco años sube cinco veces eso.' },
    'El interés simple es una recta: el capital es donde arranca y el interés de un año, la pendiente.'),
    'Se ahorran 300 mil al 5 % anual': xpHaz('dibujo', 'Se ahorran **400** mil al **5 %** anual. Sube el nivel del frasco hasta lo que hay al final del primer año.', {
      dib: frasco, v: { s: 400 }, alto: 190,
      manijas: [{ k: 's', min: 400, max: 460, paso: 5, cara: 'v', en: v => [170, fY(v.s)], de: (x, y) => 360 + (170 - y) / 1.3 }],
      metas: { s: 420 }, lee: v => `400 + ${v.s - 400} = ${v.s}`,
      dice: v => (v.s === 420 ? 'Eso: el 5 % de 400 son 20.' : v.s === 405 ? 'Ese 5 es la tasa, no el interés: el 5 % de 400 es más.' : v.s > 420 ? 'Te pasaste del 5 %.' : ''),
      pista: 'El 5 % de 400 es cinco veces el 1 % de 400.' },
    'Un año de interés: el capital más su porcentaje.'),
    'Se prestan 150 mil al 6 % mensual': xpHaz('dibujo', 'Se prestan **150** mil al **6 %** mensual simple. El bloque de la izquierda es un mes de interés: sube la torre hasta lo que se debe al **mes 5**.', {
      dib: torre, v: { s: 150 }, alto: 200,
      manijas: [{ k: 's', min: 150, max: 240, paso: 3, cara: 'v', en: v => [170, tY(v.s)], de: (x, y) => 150 + (150 - y) / 1.2 }],
      metas: { s: 195 }, lee: v => `150 + ${v.s - 150} = ${v.s}`,
      dice: v => (v.s === 195 ? 'Cinco meses de 9: se deben 195.' : v.s === 180 ? 'Sumaste 6 por mes: el 6 % de 150 es más que 6.' : v.s === 159 ? 'Eso es un solo mes.' : ''),
      pista: 'Saca el 6 % de 150 y ponlo cinco veces encima.' },
    'Con simple, el interés de cada mes es el mismo: se multiplica por los meses.'),
    'Se ponen 1 000 al 10 % anual compuesto': xpHaz('dibujo', 'Se ponen **1 000** mil al **10 %** anual compuesto. Sube las barras de los años 1 y 2.', {
      dib: barras, v: { a: 1000, b: 1000 }, alto: 205,
      manijas: [{ k: 'a', min: 1000, max: 1300, paso: 10, cara: 'v', en: v => [150, bY(v.a)], de: (x, y) => 900 + (180 - y) / 0.35 },
        { k: 'b', min: 1000, max: 1300, paso: 10, cara: 'v', en: v => [256, bY(v.b)], de: (x, y) => 900 + (180 - y) / 0.35 }],
      cumple: v => v.a === 1100 && v.b === 1210, sol: { a: 1100, b: 1210 },
      lee: v => `${N(1000)} \\to ${N(v.a)} \\to ${N(v.b)}`,
      dice: v => (v.a === 1100 && v.b === 1200 ? 'Sumaste 100 otra vez: el año 2 gana el 10 % de 1 100.' : v.a === 1100 && v.b === 1210 ? 'Eso: el interés del año 1 también gana interés.' : ''),
      pista: 'El año 2 gana el 10 % de lo que había al terminar el año 1.' },
    'Con compuesto, cada año se multiplica por lo mismo: 1.1 y otra vez 1.1.'),
    'Al 15 % anual, pon el primer año': xpHaz('dibujo', 'Al **15 %** anual, corre cada bandera al primer año en que su ahorro pasa la raya del doble. La curva que se dispara es la **exponencial** que viene después.', {
      prepara: 'icf-ma-curvas-2', dib: doble, v: { s: 1, c: 1 }, alto: 218,
      manijas: [{ k: 's', min: 1, max: 10, paso: 1, cara: 'h', en: v => [dX(v.s), 200], de: x => (x - 70) / 25 },
        { k: 'c', min: 1, max: 10, paso: 1, cara: 'h', en: v => [dX(v.c), 16], de: x => (x - 70) / 25 }],
      cumple: v => v.s === 7 && v.c === 5, sol: { s: 7, c: 5 },
      lee: v => `1 + 0.15 \\cdot ${v.s} = ${n2(1 + 0.15 * v.s)}\\qquad 1.15^{${v.c}} \\approx ${n2(Math.pow(1.15, v.c))}`,
      dice: v => (v.s === 7 && v.c === 5 ? 'El compuesto llega en 5 años; el simple tarda 7.' : v.c === 4 ? 'En el año 4 el compuesto aún no llega al doble.' : v.s === 6 ? 'En el año 6 el simple tiene 1.9 veces: no alcanza.' : ''),
      pista: 'Cada bandera va donde su punto cruza la raya por primera vez, no después.' },
    'El compuesto se duplica antes: su curva crece cada vez más rápido.'),
    'A: 100 mil al 12 % anual simple': xpHaz('dibujo', 'Mateo pone **100** mil al **12 %** simple y su abuela, **100** mil al **10 %** compuesto. Corre el tiempo al primer año en que la abuela tiene más.', {
      dib: carrera, v: { n: 1 }, alto: 212,
      manijas: [{ k: 'n', min: 1, max: 10, paso: 1, cara: 'h', en: v => [cX(v.n), 186], de: x => 1 + (x - 40) / 29 }],
      metas: { n: 5 }, lee: v => `100 + 12 \\cdot ${v.n} = ${100 + 12 * v.n}\\qquad 100 \\cdot 1.1^{${v.n}} \\approx ${n2(100 * Math.pow(1.1, v.n))}`,
      dice: v => (v.n < 5 ? 'Mateo va adelante: su tasa es mayor.' : v.n === 5 ? 'Año 5: la abuela pasa, 161.05 contra 160.' : 'La abuela ya iba adelante desde antes.'),
      pista: 'Avanza año por año y compara los dos saldos.' },
    'Una tasa menor, compuesta, termina ganándole a una mayor simple.'),
  });

  // ── Lección 2 ───────────────────────────────────────────────────────────────────────────────────────────────────────
  // El cuaderno de doña Rosa (viene de porcentajes): 40 mil con 30 % de rebaja.
  const eX = p => 40 + p * 6.5;
  const etiqueta = v => {
    let h = K.r(40, 56, 260, 28, 'fc', 6) + K.r(40, 56, eX(v.p) - 40, 28, 'fg', 6);
    for (let p = 0; p <= 40; p += 10) h += K.l(eX(p), 92, eX(p), 100, 'lm') + K.t(eX(p), 116, p, 's tm');
    return h + K.t(40, 40, 'cuaderno · 40 mil · 30 % menos', 's tm', 'start') + K.t(300, 138, 'mil', 's tm', 'end');
  };

  // Las agujas de los multiplicadores: debajo de 1 baja el precio, encima lo sube.
  const mY = m => 180 - (m - 0.8) * 500;
  const agujas = v => {
    let h = K.l(60, mY(1), 290, mY(1), 'la d') + K.t(296, mY(1) + 4, '1', 's tg', 'start');
    for (const m of [0.8, 0.9, 1.1]) h += K.l(60, mY(m), 290, mY(m), 'lm') + K.t(296, mY(m) + 4, m, 's tm', 'start');
    [[110, v.d, '−15 %'], [230, v.a, '+8 %']].forEach(([x, m, et]) => { h += K.l(x, mY(1), x, mY(m), 'lg') + K.t(x, 196, et, 's b'); });
    return h + K.t(30, mY(1) - 6, 'igual', 's tm', 'start');
  };

  // La base y su impuesto encima, contra la raya de lo pagado.
  const iY = s => 175 - (s - 350) * 0.55;
  const impuesto = v => {
    let h = K.r(120, iY(v.b), 60, 175 - iY(v.b), 'fa', 3) + K.r(120, iY(1.1 * v.b), 60, iY(v.b) - iY(1.1 * v.b), 'fo', 3);
    h += K.l(90, iY(550), 280, iY(550), 'la d') + K.t(280, iY(550) - 6, '550 pagado', 's tg', 'end');
    return h + K.t(210, iY(v.b) - (iY(v.b) - iY(1.1 * v.b)) / 2 + 4, '10 %', 's tm', 'start') + K.t(210, iY(v.b) + 16, 'base', 's tm', 'start');
  };

  // Cien cuadritos: el primer 10 % ya se fue; el segundo se saca de lo que quedó.
  const rejilla = v => {
    let h = '';
    for (let c = 0; c < 10; c++) for (let f = 0; f < 10; f++) {
      const k = (c - 1) * 10 + f, cls = c === 0 ? 'mal' : k < v.q ? 'fg' : 'rastro';
      h += K.r(40 + c * 18, 10 + f * 18, 16, 16, cls, 2);
    }
    h += K.l(280, 10, 280, 190, 'lm');
    for (const q of [70, 80, 90]) h += K.t(296, 14 + (90 - q) * 9, `${q} %`, 's tm', 'start');
    return h;
  };

  // Los tenis: precio, con descuento, con IVA.
  const pY = s => 185 - (s - 100) * 1.1;
  const tenis = v => {
    let h = '';
    [[30, 200, 'precio'], [130, v.p, 'con 25 % menos'], [230, v.f, 'con IVA']].forEach(([x, s, et]) => {
      h += K.r(x, pY(s), 50, 185 - pY(s), x === 30 ? 'fa' : 'fg', 4) + K.t(x + 25, 200, et, 's tm');
      h += K.t(x + 25, pY(s) - 18, P(s), 's b');
    });
    return h;
  };

  // El carro que pierde el 20 % cada año: la curva baja cada vez menos (la raya punteada es «restar lo mismo»).
  const vX = n => 50 + n * 64, vY = s => 175 - (s - 450) * 0.28;
  const carro = v => {
    let h = K.l(44, 175, 326, 175, 'lm') + K.l(50, 181, 50, 14, 'lm');
    for (let n = 0; n <= 4; n++) h += K.t(vX(n), 193, n, 's tm');
    h += K.l(vX(0), vY(1000), vX(2.5), vY(500), 'lm d') + K.t(vX(2.5) + 8, vY(500) + 4, 'si restara lo mismo', 's tm', 'start');
    h += K.pl([[vX(0), vY(1000)], [vX(1), vY(800)], [vX(2), vY(v.s)]], 'lg');
    h += K.c(vX(0), vY(1000), 5, 'fg') + K.t(vX(0) + 10, vY(1000) + 4, '1 000', 's tm', 'start');
    h += K.c(vX(1), vY(800), 5, 'fg') + K.t(vX(1) + 10, vY(800) - 8, '800', 's tm', 'start');
    return h + K.t(326, 208, 'años', 's tm', 'end');
  };

  // «Así lo pregunta el examen»: el total con IVA partido en la base y su 19 %. n = 1: la cuenta buena (595 ÷ 1.19);
  // 2: además, la trampa de sacar el 19 % de lo que ya trae IVA.
  const celular = (K2, n) => {
    const B = 260 / 1.19;
    let h = K2.t(10, 16, 'celular: 595 mil con IVA del 19 %', 's tm', 'start') + K2.l(40, 42, 300, 42, 'lm') + K2.l(40, 37, 40, 47, 'lm') + K2.l(300, 37, 300, 47, 'lm');
    h += K2.t(170, 36, '595 con IVA', 's tm') + K2.r(40, 52, B, 36, 'fa', 3) + K2.r(40 + B, 52, 260 - B, 36, 'fo', 3);
    h += K2.t(40 + B / 2, 76, n ? '500' : '?', 'b') + K2.t(40 + B + (260 - B) / 2, 75, n ? '95' : '19 %', 's');
    h += K2.t(40 + B / 2, 106, 'sin IVA (100 %)', 's tm') + K2.t(300, 106, 'IVA', 's tm', 'end');
    if (n === 1) h += K2.t(170, 136, '100 % + 19 % = 119 %', 's tg');
    if (n === 2) h += K2.r(40, 118, 260, 28, 'fc', 3) + K2.r(300 - 0.19 * 260, 118, 0.19 * 260, 28, 'ff', 3) + K2.t(46, 137, 'así no: 19 % de 595', 's tf', 'start');
    return h;
  };
  // La deuda y la cuota del «Tu turno»: solo los datos del enunciado.
  const deuda = K2 => K2.t(10, 16, '2 % mensual sobre lo que se debe', 's tm', 'start') + K2.t(40, 36, 'deuda', 's tm', 'start') +
    K2.r(40, 42, 250, 32, 'fa', 3) + K2.t(165, 64, '500 mil', 'b') + K2.r(40, 88, 40, 24, 'fg', 3) + K2.t(90, 105, 'cuota: 80 mil', 's tm', 'start');

  xpCambia('icf-ma-finanzas-2', {
    'Un celular cuesta 595 mil': p => conFig(p, { alto: 150, alt: 'Barra del total de 595 mil partida en el precio sin IVA y el IVA del 19 %.', dib: celular }, { 0: 1, 2: 2 }),
    'Un descuento quita un pedazo del precio': p => ({ ...p, texto: 'En la tienda de doña Rosa los precios cambian: un descuento quita un pedazo y un impuesto lo agrega. Todo se resume en un **multiplicador**.' }),
    '^': xpHaz('dibujo', 'Doña Rosa rebaja **30 %** un cuaderno de **40** mil. Como en porcentajes, lo que queda es el 70 %: corre la etiqueta hasta el precio nuevo.', {
      conecta: 'icf-ma-proporcion-2', dib: etiqueta, v: { p: 40 }, alto: 150,
      manijas: [{ k: 'p', min: 0, max: 40, paso: 1, cara: 'h', en: v => [eX(v.p), 70], de: x => (x - 40) / 6.5 }],
      metas: { p: 28 }, lee: v => `${v.p}\\text{ mil} = ${n2(v.p / 40 * 100)}\\,\\%\\text{ de } 40`,
      dice: v => (v.p === 28 ? 'Queda el 70 %: 0.7 · 40 = 28.' : v.p === 12 ? 'Ese es el descuento, el 30 % de 40: no lo que se paga.' : ''),
      pista: 'El 10 % de 40 es 4; el 70 % es siete veces eso.' },
    'Rebajar un 30 % es pagar el 70 %: multiplicar por 0.7.'),
    'Pon el multiplicador de un descuento del 15 %': xpHaz('dibujo', 'Corre cada aguja a su **multiplicador**: la de un descuento del **15 %** y la de un aumento del **8 %**. La raya de 1 deja el precio igual.', {
      dib: agujas, v: { d: 1, a: 1 }, alto: 205,
      manijas: [{ k: 'd', min: 0.8, max: 1.1, paso: 0.01, cara: 'v', en: v => [110, mY(v.d)], de: (x, y) => 0.8 + (180 - y) / 500 },
        { k: 'a', min: 0.8, max: 1.1, paso: 0.01, cara: 'v', en: v => [230, mY(v.a)], de: (x, y) => 0.8 + (180 - y) / 500 }],
      cumple: v => igual(v.d, 0.85) && igual(v.a, 1.08), sol: { d: 0.85, a: 1.08 },
      lee: v => `\\times ${n2(v.d)}\\qquad \\times ${n2(v.a)}`,
      dice: v => (igual(v.d, 0.85) && igual(v.a, 1.08) ? 'Quitar 15 % deja 0.85; sumar 8 % da 1.08.' : igual(v.d, 1.15) ? 'Un descuento no puede pasar de 1.' : ''),
      pista: 'Pregúntate qué parte del precio queda o se paga, escrita como decimal.' },
    'Descuento: multiplicador menor que 1. Aumento: mayor que 1.'),
    'Con un impuesto del 10 % se pagan 550 mil': xpHaz('dibujo', 'Con un impuesto del **10 %** se pagan **550** mil. Mueve la base: encima va su 10 %. Busca la base que con su impuesto llega justo a la raya.', {
      dib: impuesto, v: { b: 400 }, alto: 190,
      manijas: [{ k: 'b', min: 400, max: 560, paso: 5, cara: 'v', en: v => [150, iY(v.b)], de: (x, y) => 350 + (175 - y) / 0.55 }],
      metas: { b: 500 }, lee: v => `${v.b} + 0.1 \\cdot ${v.b} = ${n2(1.1 * v.b)}`,
      dice: v => (v.b === 500 ? 'Base 500 y su 10 %: justo 550.' : v.b === 495 ? 'Quitaste el 10 % de 550: con su impuesto da 544.5.' : ''),
      pista: 'El impuesto se saca de la base, no de lo pagado: base por 1.1 debe dar 550.' },
    'Para volver al precio sin impuesto se divide entre el multiplicador.'),
    '10 % de descuento y después otro 10 %': xpHaz('dibujo', 'Una prenda tiene **10 %** de descuento y después otro **10 %**. La primera columna ya se fue: baja la aguja hasta lo que queda al final.', {
      dib: rejilla, v: { q: 90 }, alto: 200,
      manijas: [{ k: 'q', min: 70, max: 90, paso: 1, cara: 'v', en: v => [280, 10 + (90 - v.q) * 9], de: (x, y) => 90 - (y - 10) / 9 }],
      metas: { q: 81 }, lee: v => `\\text{queda } ${v.q}\\,\\%`,
      dice: v => (v.q === 81 ? 'Queda 0.9 · 0.9 = 0.81: un descuento total de 19 %.' : v.q === 80 ? 'Quitaste 10 y 10: el segundo 10 % es de 90, o sea 9.' : ''),
      pista: 'El segundo descuento se saca de los cuadritos que quedaron, no de los cien.' },
    'Dos descuentos seguidos se multiplican; no se suman.'),
    'Unos tenis de 200 mil tienen 25 % de descuento': xpHaz('dibujo', 'Unos tenis de **200** mil tienen **25 %** de descuento y luego IVA del **19 %**. Sube las barras: el precio con descuento y el que se paga.', {
      dib: tenis, v: { p: 200, f: 200 }, alto: 210,
      manijas: [{ k: 'p', min: 100, max: 240, paso: 5, cara: 'v', en: v => [155, pY(v.p)], de: (x, y) => 100 + (185 - y) / 1.1 },
        { k: 'f', min: 140, max: 240, paso: 0.5, cara: 'v', en: v => [255, pY(v.f)], de: (x, y) => 100 + (185 - y) / 1.1 }],
      cumple: v => v.p === 150 && igual(v.f, 178.5), sol: { p: 150, f: 178.5 },
      lee: v => `200 \\to ${n2(v.p)} \\to ${n2(v.f)}`,
      dice: v => (v.p === 150 && igual(v.f, 178.5) ? 'Eso: 200 · 0.75 · 1.19.' : v.p === 150 && igual(v.f, 169) ? 'Sumaste 19 mil: el IVA es el 19 % de 150.' : ''),
      pista: 'Primero el descuento; el IVA se calcula sobre el precio ya rebajado.' },
    'Descuento e IVA son multiplicadores: el orden no cambia el total.'),
    'Se deben 500 mil al 2 % mensual': p => [{ ...p, figura: { alto: 120, alt: 'Barra de la deuda de 500 mil y, debajo, la cuota de 80 mil.', dib: deuda } }, xpHaz('dibujo', 'Un carro de **1 000** mil pierde el **20 %** de su valor cada año. Pon el punto del año 2. La curva que baja cada vez menos es la **exponencial** que viene después.', {
      prepara: 'icf-ma-curvas-2', dib: carro, v: { s: 1000 }, alto: 214,
      manijas: [{ k: 's', min: 500, max: 1000, paso: 10, cara: 'v', en: v => [vX(2), vY(v.s)], de: (x, y) => 450 + (175 - y) / 0.28 }],
      metas: { s: 640 }, lee: v => `\\text{año } 2:\\ ${v.s}\\text{ mil}`,
      dice: v => (v.s === 640 ? 'Eso: 800 · 0.8 = 640. Baja cada vez menos.' : v.s === 600 ? 'Eso sería restar 200 otra vez: el año 2 pierde el 20 % de 800.' : ''),
      pista: 'El segundo año pierde el 20 % de lo que valía al empezarlo.' },
    'Perder un porcentaje fijo cada año es multiplicar por lo mismo: la curva baja cada vez menos.')],
    'Una moto vale 4 000 mil': p => ({ ...p, texto: p.texto.replace('Una moto vale 4 000 mil.', 'Doña Rosa quiere una moto de 4 000 mil.') }),
  });
})();
;
//#archivo js/explora-ma-medida.js
// Preicfes · Matemáticas · mundo icf-ma-medida: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Tres puestas en escena: el jardín de Doña Rosa (perímetro y área), la pista y la plaza (círculos) y los tanques (volumen).
(() => {
  const N = x => Math.round(x * 100) / 100;
  const GR = Math.PI / 180;
  // Las manijas viejas eran reglas debajo del dibujo: ahora se toman sobre la figura misma.
  const mano = (cara, en, de) => viejo => ({ ...viejo, manijas: viejo.manijas.map(m => ({ ...m, cara, en, de })) });
  const angulo = (cx, cy) => (x, y) => { let g = Math.atan2(cy - y, x - cx) / GR; if (g < 0) g += 360; return g > 345 ? 360 : g; };
  const marco = (K, x, y, w, h, cls = 'lg gr') => K.pl([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], cls);
  const rejilla = (K, x, y, a, b, u) => { let s = ''; for (let i = 1; i < a; i++) s += K.l(x + i * u, y, x + i * u, y + b * u, 'ls'); for (let j = 1; j < b; j++) s += K.l(x, y + j * u, x + a * u, y + j * u, 'ls'); return s; };
  const isoX = (o, u, a) => o[0] + a * u * 0.866;

  // ======================================================================================= Perímetro y área: el jardín
  xpCambia('icf-ma-medida-1', {
    '^': xpHaz('dibujo', 'Como en las potencias: un cuadrado de n baldosas por lado tiene n · n baldosas. Agranda el patio hasta que tenga **81 baldosas**.', {
      conecta: 'icf-ma-potencias-1',
      dib: (v, K) => { const u = 14, x = 60, y = 200 - v.n * u; return K.r(x, y, v.n * u, v.n * u, 'su', 2) + rejilla(K, x, y, v.n, v.n, u) + marco(K, x, y, v.n * u, v.n * u) + K.t(x + v.n * u / 2, 218, `${v.n} por lado`, 's tg') + K.t(266, 60, `${v.n * v.n} baldosas`, 'ta'); },
      v: { n: 3 }, metas: { n: 9 }, alto: 232,
      manijas: [{ k: 'n', min: 1, max: 10, paso: 1, cara: 'xy', en: v => [60 + v.n * 14, 200 - v.n * 14], de: (x, y) => ((x - 60) + (200 - y)) / 28 }],
      lee: v => `$${v.n}^2 = ${v.n * v.n}$`, dice: () => 'Cuenta las baldosas de un lado y multiplica.', pista: 'Busca el número que multiplicado por sí mismo da las baldosas.',
    }, 'El área de un cuadrado es su lado al cuadrado: por eso se dice «metros cuadrados».'),
    'Una cancha mide 12 m por 7 m': xpHaz('dibujo', 'Una cancha tiene **30 m** de borde y **56 m²** de superficie. Arrastra su esquina hasta que cumpla las dos cosas.', {
      dib: (v, K) => { const u = 14, x = 40, y0 = 196, W = v.w * u, H = v.h * u; return K.l(x, y0, x + 12 * u + 6, y0, 'lm') + K.l(x, y0, x, y0 - 9 * u - 6, 'lm') + K.r(x, y0 - H, W, H, 'su', 2) + rejilla(K, x, y0 - H, v.w, v.h, u) + marco(K, x, y0 - H, W, H) + K.t(x + W / 2, y0 + 16, `${v.w} m`, 's tg') + K.t(x - 6, y0 - H / 2 + 4, `${v.h} m`, 's tg', 'end') + K.r(230, 20, 100, 44, 'fc', 6) + K.t(280, 37, `borde ${2 * (v.w + v.h)}`, 's tg') + K.t(280, 55, `superficie ${v.w * v.h}`, 's ta'); },
      v: { w: 3, h: 2 }, cumple: v => v.w + v.h === 15 && v.w * v.h === 56, sol: { w: 8, h: 7 }, alto: 226,
      manijas: [{ k: ['w', 'h'], min: [1, 1], max: [12, 9], paso: [1, 1], cara: 'xy', en: v => [40 + v.w * 14, 196 - v.h * 14], de: (x, y) => [(x - 40) / 14, (196 - y) / 14] }],
      lee: v => `$2(${v.w} + ${v.h}) = ${2 * (v.w + v.h)}$ y $${v.w} \\cdot ${v.h} = ${v.w * v.h}$`,
      dice: v => (2 * (v.w + v.h) === 30 ? 'El borde ya da; ahora mira la superficie.' : 'El borde suma los cuatro lados.'), pista: 'Con 30 de borde, largo más ancho dan la mitad. Entre esos pares, busca el que cubre 56.',
    }, 'El borde suma los cuatro lados; la superficie es largo por ancho. Con el mismo borde se puede cubrir más o menos.'),
    'La base mide 10. Mueve la altura': mano('v', v => [132, 160 - 18 * v.h], (x, y) => (160 - y) / 18),
    'Un rectángulo mide **6 por 5**': mano('v', v => [220, 119 - 9 * v.h], (x, y) => (119 - y) / 9),
    'Un trapecio tiene bases **17** y **5**': mano('h', v => [40 + 13 * v.w, 139], x => (x - 40) / 13),
    'Un rombo tiene una diagonal de **8**': mano('v', v => [170, 70 - 5 * v.d], (x, y) => (70 - y) / 5),
    'Un patio de **7 m por 5 m** se rodea': xpHaz('dibujo', 'Un patio tiene **7 m** de frente. Se rodea con **4 vueltas** de cinta y se gastan **96 m**. Arrastra el fondo hasta que la cuenta cierre.', {
      dib: (v, K) => { const u = 14, x = 50, y0 = 200, W = 7 * u, H = v.h * u; let s = K.r(x, y0 - H, W, H, 'su', 2); for (let k = 0; k < 4; k++) s += marco(K, x - 4 - 4 * k, y0 - H - 4 - 4 * k, W + 8 + 8 * k, H + 8 + 8 * k, k ? 'la' : 'lg gr'); return s + K.t(x + W / 2, y0 + 30, '7 m', 's tg') + K.t(x + W + 26, y0 - H / 2 + 4, `${v.h} m`, 's tg', 'start') + K.r(214, 24, 116, 44, 'fc', 6) + K.t(272, 41, `una vuelta ${2 * (7 + v.h)}`, 's tg') + K.t(272, 59, `cuatro: ${8 * (7 + v.h)}`, 's ta'); },
      v: { h: 2 }, metas: { h: 5 }, alto: 236,
      manijas: [{ k: 'h', min: 1, max: 10, paso: 1, cara: 'v', en: v => [99, 200 - v.h * 14], de: (x, y) => (200 - y) / 14 }],
      lee: v => `$4 \\cdot 2(7 + ${v.h}) = ${8 * (7 + v.h)}$`, dice: () => 'Primero una vuelta; luego, por cuatro.', pista: 'Reparte la cinta entre las vueltas: así sabes lo que mide una.',
    }, 'Para cercar con varias vueltas: el borde de una vuelta por el número de vueltas.'),
    'Un cuadrado de lado **5** se agranda a lado **20**': xpHaz('dibujo', 'Un cuadrado de lado **2** se agranda, con la misma forma, hasta cubrir **16 veces** su área. Arrastra la esquina.', {
      dib: (v, K) => { const u = 16, x = 40, y0 = 204, S = v.s * u; return K.r(x, y0 - S, S, S, 'fa', 2) + rejilla(K, x, y0 - S, v.s, v.s, u) + K.r(x, y0 - 2 * u, 2 * u, 2 * u, 'fg', 2) + K.t(x + S / 2, y0 + 16, `lado ${v.s}`, 's ta') + K.r(222, 24, 108, 44, 'fc', 6) + K.t(276, 41, `lado ×${N(v.s / 2)}`, 's tg') + K.t(276, 59, `área ×${N(v.s * v.s / 4)}`, 's ta'); },
      v: { s: 3 }, metas: { s: 8 }, alto: 226,
      manijas: [{ k: 's', min: 2, max: 10, paso: 1, cara: 'xy', en: v => [40 + v.s * 16, 204 - v.s * 16], de: (x, y) => ((x - 40) + (204 - y)) / 32 }],
      lee: v => `$${N(v.s / 2)} \\cdot ${N(v.s / 2)} = ${N(v.s * v.s / 4)}$`, dice: () => 'Mira cuántas veces cabe el cuadrado viejo.', pista: 'Si el lado se multiplica por un número, el área se multiplica por ese número dos veces.',
    }, 'Si el lado se multiplica por k, el área se multiplica por k · k: lado doble, área cuádruple.'),
    '$': xpHaz('dibujo', 'Esto sirve para Pitágoras: el cuadrado del lado largo cubre lo mismo que los otros dos juntos. Agranda el cuadrado grande hasta que cubra **9 + 16**.', {
      prepara: 'icf-ma-forma-2',
      dib: (v, K) => { const u = 13, S = v.s * u; return K.r(24, 200 - 3 * u, 3 * u, 3 * u, 'fg', 2) + rejilla(K, 24, 200 - 3 * u, 3, 3, u) + K.r(76, 200 - 4 * u, 4 * u, 4 * u, 'fG', 2) + rejilla(K, 76, 200 - 4 * u, 4, 4, u) + K.t(43, 216, '9', 's tg') + K.t(102, 216, '16', 's tg') + K.r(160, 200 - S, S, S, 'su', 2) + rejilla(K, 160, 200 - S, v.s, v.s, u) + marco(K, 160, 200 - S, S, S) + K.t(160 + S / 2, 216, `${v.s * v.s}`, 's ta'); },
      v: { s: 2 }, metas: { s: 5 }, alto: 226,
      manijas: [{ k: 's', min: 1, max: 8, paso: 1, cara: 'xy', en: v => [160 + v.s * 13, 200 - v.s * 13], de: (x, y) => ((x - 160) + (200 - y)) / 26 }],
      lee: v => `$${v.s}^2 = ${v.s * v.s}$`, dice: () => 'Suma las dos áreas pequeñas.', pista: 'Junta los cuadritos de los dos cuadrados y busca el lado que los cubre.',
    }, 'Las áreas de cuadrados se suman: así se prueba Pitágoras en la lección de triángulos.'),
  });
  EXPLORA['icf-ma-medida-1'].practica = {
    'Borde y superficie': ['huerta-doble'], 'Paso a paso: igualar dos áreas': ['estaca-camino'], 'Paso a paso: un marco que se acuesta': ['corral-rio'],
    'Paso a paso: la diagonal que falta': ['cometa-liston'], 'Más difícil: pasar unidades de área': ['baldosa-patio'],
    'Paso a paso: cercar y pagar': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };

  // ========================================================================== Figuras compuestas y círculos: la pista
  xpCambia('icf-ma-medida-2', {
    '^': xpHaz('dibujo', 'Del cuadrado al círculo: un círculo de **radio 4** cabe justo dentro de un cuadrado. Agranda el cuadrado hasta que lo encierre sin cortarlo.', {
      conecta: 'icf-ma-medida-1',
      dib: (v, K) => { const h = v.s * 5; return K.r(170 - h, 110 - h, 2 * h, 2 * h, 'su', 2) + marco(K, 170 - h, 110 - h, 2 * h, 2 * h) + K.c(170, 110, 40, 'fa') + K.l(170, 110, 210, 110, 'lf') + K.t(190, 104, '4', 's tf') + K.t(24, 30, `lado ${v.s}`, 's tg', 'start') + K.t(24, 48, `cuadrado ${v.s * v.s}`, 's tg', 'start'); },
      v: { s: 4 }, metas: { s: 8 }, alto: 226,
      manijas: [{ k: 's', min: 2, max: 12, paso: 1, cara: 'xy', en: v => [170 + v.s * 5, 110 + v.s * 5], de: (x, y) => ((x - 170) + (y - 110)) / 10 }],
      lee: v => `$${v.s}^2 = ${v.s * v.s}$ y $\\pi \\cdot 4^2 = 16\\pi \\approx 50.3$`, dice: () => 'El círculo toca los cuatro lados.', pista: 'De un lado al otro del círculo hay dos radios.',
    }, 'Un círculo de radio r cabe en un cuadrado de lado 2r y cubre algo más de sus tres cuartas partes.'),
    'Una rueda tiene **radio** 20 cm': xpHaz('dibujo', 'Una rueda avanza **10π cm** en una vuelta. Arrastra su radio hasta que el borde, desenrollado, mida eso.', {
      dib: (v, K) => { const L = 2 * v.r * 5.5 * Math.PI, m = 10 * 5.5 * Math.PI; return K.c(100, 96, v.r * 9, 'fc') + K.l(100, 96, 100 + v.r * 9, 96, 'lg gr') + K.c(100, 96, 3, 'fk') + K.t(100 + v.r * 4.5, 90, `r = ${v.r}`, 's tg') + K.l(30, 206, 30 + L, 206, 'la gr') + K.l(30 + m, 196, 30 + m, 216, 'lf d') + K.t(30 + m, 190, '10π', 's tf') + K.t(30, 228, `borde ${2 * v.r}π`, 's ta', 'start'); },
      v: { r: 2 }, metas: { r: 5 }, alto: 236,
      manijas: [{ k: 'r', min: 1, max: 8, paso: 1, cara: 'h', en: v => [100 + v.r * 9, 96], de: x => (x - 100) / 9 }],
      lee: v => `$2\\pi \\cdot ${v.r} = ${2 * v.r}\\pi$`, dice: () => 'Una vuelta desenrolla todo el borde.', pista: 'El borde es dos veces π por el radio.',
    }, 'Una vuelta de rueda avanza su borde: dos veces π por el radio, o π por el diámetro.'),
    'Un disco tiene **diámetro** 10': xpHaz('dibujo', 'Un arco de medio círculo mide **3π**. Estira el ancho de la media rueda, su diámetro, hasta que el arco mida eso.', {
      dib: (v, K) => { const R = v.d * 5.5; return K.sec(170, 176, R, 0, 180, 'fa') + K.arc(170, 176, R, 0, 180, 'lg gr') + K.l(170 - R, 176, 170 + R, 176, 'lf') + K.t(170, 196, `diámetro ${v.d}`, 's tf') + K.t(170, 30, `arco ${N(v.d / 2)}π`, 'ta'); },
      v: { d: 2 }, metas: { d: 6 }, alto: 214,
      manijas: [{ k: 'd', min: 2, max: 12, paso: 2, cara: 'h', en: v => [170 + v.d * 5.5, 176], de: x => (x - 170) / 5.5 }],
      lee: v => `$\\pi \\cdot ${N(v.d / 2)} = ${N(v.d / 2)}\\pi$`, dice: () => 'Media vuelta es la mitad del borde.', pista: 'Media vuelta mide π por el radio, y el radio es la mitad del diámetro.',
    }, 'El borde entero es π por el diámetro; medio círculo, la mitad de eso.'),
    'Un tapete redondo ocupa **144π**': mano('h', v => [170 + 5 * v.r, 82], x => (x - 170) / 5),
    'El círculo mide $36\\pi$. Abre el sector': mano('xy', v => [170 + 72 * Math.cos(v.a * GR), 92 - 72 * Math.sin(v.a * GR)], angulo(170, 92)),
    'En un círculo de **radio 10**, abre': mano('xy', v => [170 + 72 * Math.cos(v.a * GR), 92 - 72 * Math.sin(v.a * GR)], (x, y) => { let g = Math.atan2(92 - y, x - 170) / GR; if (g < -90) g += 360; return g; }),
    'Un disco de **radio 10** debe quedar como anillo': mano('h', v => [170 + 7.5 * v.r, 82], x => (x - 170) / 7.5),
    'A una placa de 9 por 6': xpHaz('dibujo', 'A una placa de **9 por 6** se le corta un cuadrado en una esquina y deben quedar **45** cuadros. Arrastra el corte.', {
      dib: (v, K) => { const u = 18, x = 60, y = 40, c = v.s * u; return K.r(x, y, 9 * u, 6 * u, 'fa', 2) + rejilla(K, x, y, 9, 6, u) + K.r(x + 9 * u - c, y, c, c, 'fop', 0) + K.r(x + 9 * u - c, y, c, c, 'fn d', 0) + K.t(x + 4.5 * u, y + 6 * u + 18, '9', 's tm') + K.t(x - 8, y + 3 * u + 4, '6', 's tm', 'end') + K.t(170, 196, `quedan ${54 - v.s * v.s}`, 'ta'); },
      v: { s: 1 }, metas: { s: 3 }, alto: 214,
      manijas: [{ k: 's', min: 1, max: 5, paso: 1, cara: 'xy', en: v => [222 - v.s * 18, 40 + v.s * 18], de: (x, y) => ((222 - x) + (y - 40)) / 36 }],
      lee: v => `$54 - ${v.s}^2 = ${54 - v.s * v.s}$`, dice: () => 'Lo que queda es la placa menos el corte.', pista: 'Mira cuánto hay que quitar y busca el cuadrado que mide eso.',
    }, 'Una figura con un mordisco es la figura completa menos lo que se quitó.'),
    'A una lámina de **12 por 10**': mano('xy', v => [170 + 6 * v.s, 76 + 6 * v.s], (x, y) => ((x - 170) + (y - 76)) / 12),
    'Un tapete redondo mide **4 m de diámetro**': xpHaz('dibujo', 'Un tapete redondo debe cubrir **9π m²**. Arrastra su borde: la medida que ves es el **diámetro**.', {
      dib: (v, K) => { const R = v.d * 6; return K.c(150, 108, R, 'fa') + K.l(150 - R, 108, 150 + R, 108, 'lf gr') + K.t(150, 100, `diámetro ${v.d}`, 's tf') + K.t(280, 40, `radio ${N(v.d / 2)}`, 's tg') + K.t(280, 60, `área ${N(v.d * v.d / 4)}π`, 's ta'); },
      v: { d: 2 }, metas: { d: 6 }, alto: 216,
      manijas: [{ k: 'd', min: 2, max: 14, paso: 2, cara: 'h', en: v => [150 + v.d * 6, 108], de: x => (x - 150) / 6 }],
      lee: v => `$\\pi \\cdot ${N(v.d / 2)}^2 = ${N(v.d * v.d / 4)}\\pi$`, dice: () => 'La fórmula del área usa el radio.', pista: 'Primero parte el diámetro en dos; esa mitad, al cuadrado, va con π.',
    }, 'El área pide el radio: si te dan el diámetro, pártelo en dos antes de elevar al cuadrado.'),
    'Un jardín redondo de radio 4 m lleva alrededor': xpHaz('dibujo', 'Un jardín redondo de **radio 4 m** lleva alrededor un camino que cubre **9π m²**. Arrastra el borde de afuera del camino.', {
      dib: (v, K) => K.c(170, 116, v.R * 10, 'fz') + K.c(170, 116, 40, 'su') + K.l(170, 116, 170 + v.R * 10, 116, 'lg d') + K.t(170 + v.R * 5 + 20, 110, `R = ${v.R}`, 's tg') + K.t(170, 120, 'jardín', 's tm') + K.t(20, 226, `camino ${v.R * v.R - 16}π`, 's ta', 'start'),
      v: { R: 8 }, metas: { R: 5 }, alto: 236,
      manijas: [{ k: 'R', min: 5, max: 10, paso: 1, cara: 'h', en: v => [170 + v.R * 10, 116], de: x => (x - 170) / 10 }],
      lee: v => `$\\pi \\cdot ${v.R}^2 - \\pi \\cdot 4^2 = ${v.R * v.R - 16}\\pi$`, dice: () => 'El camino es el círculo grande menos el jardín.', pista: 'Suma el camino y el jardín: eso cubre el círculo grande.',
    }, 'Un camino alrededor es un anillo: círculo de afuera menos círculo de adentro.'),
    '$': xpHaz('dibujo', 'En la siguiente lección se miden ángulos: un cuarto de vuelta es un ángulo recto, de **90°**. Abre el sector hasta que sea un cuarto del círculo.', {
      prepara: 'icf-ma-forma-1',
      dib: (v, K) => K.c(170, 112, 80, 'fc') + K.sec(170, 112, 80, 0, v.a, 'fa') + K.l(90, 112, 250, 112, 'ls') + K.l(170, 32, 170, 192, 'ls') + K.c(170, 112, 3, 'fk') + K.t(20, 30, `${v.a}°`, 'B ta', 'start') + K.t(20, 50, `${N(v.a / 3.6)} % de la vuelta`, 's tm', 'start'),
      v: { a: 210 }, metas: { a: 90 }, alto: 214,
      manijas: [{ k: 'a', min: 30, max: 330, paso: 30, cara: 'xy', en: v => [170 + 80 * Math.cos(v.a * GR), 112 - 80 * Math.sin(v.a * GR)], de: angulo(170, 112) }],
      lee: v => `$\\tfrac{${v.a}}{360}$ de vuelta`, dice: () => 'Las rayas parten el círculo en cuatro.', pista: 'Una vuelta entera son 360°: busca la cuarta parte.',
    }, 'Un ángulo es una parte de la vuelta: la vuelta entera son 360° y un cuarto son 90°.'),
  });
  EXPLORA['icf-ma-medida-2'].practica = {
    'El círculo': ['pista-escalonada'], 'Partes y anillos': ['cabra-cuerda'], 'Paso a paso: del arco al ángulo': ['aspersor-sector'],
    'Paso a paso: el hueco de un anillo': ['plaza-fuente'], 'Paso a paso: el borde de una figura mixta': ['marco-ventana'],
    'Paso a paso: rectángulo y medio círculo': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };

  // =========================================================================== Volumen y capacidad: tanques y cajas
  xpCambia('icf-ma-medida-3', {
    '^': xpHaz('dibujo', 'Del círculo al cilindro: la base de un tarro es un círculo. Si esa base mide **9π**, arrastra su borde hasta el radio que tiene.', {
      conecta: 'icf-ma-medida-2',
      dib: (v, K) => `<ellipse class="xf fa" cx="170" cy="150" rx="${v.r * 20}" ry="${v.r * 7}"/>` + K.l(170, 150, 170 + v.r * 20, 150, 'lg gr') + K.c(170, 150, 3, 'fk') + K.t(170 + v.r * 10, 144, `r = ${v.r}`, 's tg') + K.t(170, 40, `base ${v.r * v.r}π`, 'ta'),
      v: { r: 1 }, metas: { r: 3 }, alto: 214,
      manijas: [{ k: 'r', min: 1, max: 7, paso: 1, cara: 'h', en: v => [170 + v.r * 20, 150], de: x => (x - 170) / 20 }],
      lee: v => `$\\pi \\cdot ${v.r}^2 = ${v.r * v.r}\\pi$`, dice: () => 'Es el área de un círculo.', pista: 'El número que acompaña a π es el radio por sí mismo.',
    }, 'Un cilindro es una pila de círculos: su base es π r², como en la lección de círculos.'),
    'Calcula cada cubo': xpHaz('dibujo', 'Un cubo se arma con **64 cubitos**. Arrastra su esquina hasta que tenga la arista justa.', {
      dib: (v, K) => K.caja([150, 214], 14, v.a, v.a, v.a, 'fa') + K.t(286, 40, `${v.a * v.a * v.a} cubitos`, 'ta'),
      v: { a: 2 }, metas: { a: 4 }, alto: 226,
      manijas: [{ k: 'a', min: 1, max: 6, paso: 1, cara: 'h', en: v => [isoX([150, 214], 14, v.a), 214 - v.a * 14 * 0.4], de: x => (x - 150) / (14 * 0.866) }],
      lee: v => `$${v.a} \\cdot ${v.a} \\cdot ${v.a} = ${v.a ** 3}$`, dice: () => 'Largo, ancho y alto son iguales.', pista: 'Busca un número que, multiplicado tres veces por sí mismo, dé los cubitos.',
    }, 'Un cubo de arista a guarda a · a · a cubitos: a al cubo.'),
    'Un cartón de leche': xpHaz('dibujo', 'Un cartón tiene base de **10 cm por 10 cm** y debe guardar **2 litros**, que son 2 000 cm³. Sube su altura.', {
      dib: (v, K) => { const H = v.h * 4; return K.r(140, 210 - H, 60, H, 'fc', 2) + K.r(140, 210 - H, 60, H, 'ag2', 2) + K.p([[140, 210 - H], [170, 196 - H], [200, 210 - H]], 'fz') + K.t(170, 226, '10 por 10', 's tm') + K.t(210, 210 - H / 2, `${v.h} cm`, 's tg', 'start') + K.r(232, 24, 98, 44, 'fc', 6) + K.t(281, 41, `${100 * v.h} cm³`, 's ta') + K.t(281, 59, `${N(v.h / 10)} litros`, 's tg'); },
      v: { h: 5 }, metas: { h: 20 }, alto: 236,
      manijas: [{ k: 'h', min: 5, max: 40, paso: 5, cara: 'v', en: v => [170, 210 - v.h * 4], de: (x, y) => (210 - y) / 4 }],
      lee: v => `$100 \\cdot ${v.h} = ${100 * v.h}$ cm³`, dice: () => 'Cada centímetro de alto guarda una capa de cien.', pista: 'Un litro son mil centímetros cúbicos; reparte entre la base.',
    }, 'Un litro es un cubo de 10 cm de lado: mil centímetros cúbicos.'),
    'Cada capa es de 4 por 3. Apila': mano('v', v => [178.66, 142 - 20 * v.c], (x, y) => (142 - y) / 20),
    // Pregunta inversa: las capas ya están puestas; lo que falta es el fondo.
    'Una caja tiene fondo de **5 por 5**': xpHaz('dibujo', 'Una caja de **4 capas** debe llevar **120** cubitos y su fondo tiene **5** de frente. Arrastra el fondo hacia atrás hasta que quepan.', {
      dib: (v, K) => K.caja([200, 220], 10, 5, v.b, 4, 'fa') + K.t(24, 40, `${20 * v.b} cubitos`, 'ta', 'start') + K.t(24, 60, `fondo 5 por ${v.b}`, 's tg', 'start'),
      v: { b: 2 }, metas: { b: 6 }, alto: 232,
      manijas: [{ k: 'b', min: 1, max: 9, paso: 1, cara: 'h', en: v => XPK.iso([200, 220], 10, 0, v.b, 0), de: x => (200 - x) / (10 * 0.866) }],
      lee: v => `$5 \\cdot ${v.b} \\cdot 4 = ${20 * v.b}$`, dice: () => 'Cada fila del fondo, en las 4 capas, suma veinte.', pista: 'Reparte los cubitos entre las capas: eso es una capa. Luego mira cuántas filas de 5 tiene.',
    }, 'Si faltan el largo o el ancho, se reparte el volumen entre lo que sí se sabe: aquí, 120 entre 4 capas y entre 5.'),
    // Pregunta inversa: la altura está dada; se busca el radio (otro mando del mismo vaso).
    'Un vaso de **radio 4** debe tener': xpHaz('dibujo', 'Un vaso de **5 de alto** debe tener **80π** de volumen. Arrastra el borde de su base hasta el **radio** que necesita.', {
      dib: (v, K) => { const R = v.r * 13, yb = 176, H = 65, yt = yb - H, el = (y, cls) => `<ellipse class="xf ${cls}" cx="150" cy="${y}" rx="${R}" ry="${N(R * 0.3)}"/>`; return el(yb, 'fa') + K.r(150 - R, yt, 2 * R, H, 'fc', 0) + el(yt, 'fc') + K.l(150 - R, yt, 150 - R, yb, 'lm') + K.l(150 + R, yt, 150 + R, yb, 'lm') + K.l(150, yb, 150 + R, yb, 'lg gr') + K.t(150 + R / 2, yb + 20, `r = ${v.r}`, 's tg') + K.t(150 - R - 8, yt + H / 2 + 4, 'alto 5', 's tm', 'end') + K.r(240, 20, 90, 44, 'fc', 6) + K.t(285, 37, `base ${v.r * v.r}π`, 's tg') + K.t(285, 55, `vaso ${5 * v.r * v.r}π`, 's ta'); },
      v: { r: 1 }, metas: { r: 4 }, alto: 214,
      manijas: [{ k: 'r', min: 1, max: 6, paso: 1, cara: 'h', en: v => [150 + v.r * 13, 176], de: x => (x - 150) / 13 }],
      lee: v => `$\\pi \\cdot ${v.r}^2 \\cdot 5 = ${5 * v.r * v.r}\\pi$`, dice: () => 'Primero piensa cuánto debe medir la base.', pista: 'Reparte el volumen entre la altura: eso mide la base. Después busca el radio que al cuadrado da ese número.',
    }, 'Volumen entre altura da la base; y de la base, π r², sale el radio.'),
    'Vacía **un** cono lleno en un cilindro': mano('v', v => [235, 125 - 5 * v.n], (x, y) => (125 - y) / 5),
    'Una pirámide de base cuadrada de lado **5**': xpHaz('dibujo', 'Una pirámide de base cuadrada de lado **6** debe tener volumen **84**. Sube su punta.', {
      dib: (v, K) => { const H = v.h * 15; return K.r(128, 210 - H, 84, H, 'fn d', 0) + K.p([[128, 210], [212, 210], [170, 210 - H]], 'fa') + K.t(170, 226, 'lado 6', 's tm') + K.t(220, 214 - H / 2, `${v.h}`, 's tg', 'start') + K.r(238, 24, 92, 44, 'fc', 6) + K.t(284, 41, `caja ${36 * v.h}`, 's tm') + K.t(284, 59, `pirámide ${12 * v.h}`, 's ta'); },
      v: { h: 2 }, metas: { h: 7 }, alto: 236,
      manijas: [{ k: 'h', min: 1, max: 12, paso: 1, cara: 'v', en: v => [170, 210 - v.h * 15], de: (x, y) => (210 - y) / 15 }],
      lee: v => `$\\tfrac{36 \\cdot ${v.h}}{3} = ${12 * v.h}$`, dice: () => 'La pirámide es la tercera parte de su caja.', pista: 'La caja de la misma base y altura vale el triple de la pirámide.',
    }, 'Pirámide: área de la base por altura, entre tres.'),
    'Una caja mide **7** de largo, **2** de fondo': xpHaz('dibujo', 'Una caja mide **5** de largo y **4** de fondo, y para forrarla entera se usan **94** cuadros. Sube su altura.', {
      dib: (v, K) => K.caja([150, 220], 12, 5, 4, v.h, 'fa') + K.r(234, 24, 96, 44, 'fc', 6) + K.t(282, 41, 'tapas 40', 's tm') + K.t(282, 59, `piel ${40 + 18 * v.h}`, 's ta'),
      v: { h: 1 }, metas: { h: 3 }, alto: 232,
      manijas: [{ k: 'h', min: 1, max: 8, paso: 1, cara: 'v', en: v => [isoX([150, 220], 12, 5), 196 - v.h * 12], de: (x, y) => (196 - y) / 12 }],
      lee: v => `$2(20 + ${5 * v.h} + ${4 * v.h}) = ${40 + 18 * v.h}$`, dice: () => 'Dos tapas de 5 por 4 y cuatro costados.', pista: 'Las tapas no cambian; cada cuadro de altura agrega una franja alrededor.',
    }, 'Piel de una caja: dos tapas y cuatro costados, cara por cara.'),
    'Un tanque de vidrio de **40 por 20 por 30 cm**': xpHaz('dibujo', 'Un acuario tiene fondo de **50 por 30 cm**. Se le echan **30 litros**. Arrastra el nivel hasta donde llega el agua.', {
      dib: (v, K) => K.r(95, 210 - v.h * 4, 150, v.h * 4, 'ag2', 0) + K.pl([[95, 50], [95, 210], [245, 210], [245, 50]], 'gr') + K.t(170, 226, '50 por 30 cm', 's tm') + K.t(252, 214 - v.h * 4, `${v.h} cm`, 's tg', 'start') + K.t(20, 36, `${N(1.5 * v.h)} litros`, 'ta', 'start'),
      v: { h: 5 }, metas: { h: 20 }, alto: 236,
      manijas: [{ k: 'h', min: 5, max: 40, paso: 5, cara: 'v', en: v => [170, 210 - v.h * 4], de: (x, y) => (210 - y) / 4 }],
      lee: v => `$50 \\cdot 30 \\cdot ${v.h} = ${1500 * v.h}$ cm³`, dice: () => 'Cada centímetro de agua es una capa de 50 por 30.', pista: 'Pasa los litros a centímetros cúbicos y repártelos en el fondo.',
    }, 'Altura del agua: el volumen repartido en el fondo, con las unidades iguales.'),
    'A una caja de 2 por 3 por 5': xpHaz('dibujo', 'Una caja de **2 por 3 por 5** se agranda con la misma forma hasta guardar **8 veces** lo de antes. Arrastra la escala.', {
      dib: (v, K) => K.caja([150, 222], 8, 2 * v.k, 3 * v.k, 5 * v.k, 'fa', false) + K.t(20, 36, `medidas ×${N(v.k)}`, 's tg', 'start') + K.t(20, 56, `guarda ${N(30 * v.k ** 3)}`, 'ta', 'start'),
      v: { k: 1 }, metas: { k: 2 }, alto: 236,
      manijas: [{ k: 'k', min: 1, max: 3, paso: 0.5, cara: 'v', en: v => [isoX([150, 222], 8, 2 * v.k), 222 - 46.4 * v.k], de: (x, y) => (222 - y) / 46.4 }],
      lee: v => `$30 \\cdot ${N(v.k)}^3 = ${N(30 * v.k ** 3)}$`, dice: () => 'Antes guardaba 30.', pista: 'Las tres medidas crecen a la vez: el volumen se multiplica por la escala tres veces.',
    }, 'Si cada medida se multiplica por k, el volumen se multiplica por k · k · k.'),
    '$': xpHaz('dibujo', 'Después se arman sólidos con plantillas. Esta tiene un fondo de **4 por 3** y se dobla en caja abierta que debe guardar **24**. Sube las solapas.', {
      prepara: 'icf-ma-espacio-2',
      dib: (v, K) => { const u = 20, x = 130, y = 100, h = v.h * u; return K.r(x, y, 4 * u, 3 * u, 'fa', 0) + K.r(x, y - h, 4 * u, h, 'fg', 0) + K.r(x, y + 3 * u, 4 * u, h, 'fg', 0) + K.r(x - h, y, h, 3 * u, 'fg', 0) + K.r(x + 4 * u, y, h, 3 * u, 'fg', 0) + rejilla(K, x, y, 4, 3, u) + K.t(x + 2 * u, y + 1.5 * u + 5, 'fondo', 's tm') + K.t(20, 30, `alto ${v.h}`, 's tg', 'start') + K.t(20, 50, `guarda ${12 * v.h}`, 'ta', 'start'); },
      v: { h: 1 }, metas: { h: 2 }, alto: 226,
      manijas: [{ k: 'h', min: 1, max: 4, paso: 1, cara: 'v', en: v => [170, 100 - v.h * 20], de: (x, y) => (100 - y) / 20 }],
      lee: v => `$4 \\cdot 3 \\cdot ${v.h} = ${12 * v.h}$`, dice: () => 'Las solapas serán las paredes.', pista: 'La altura de la caja es lo que miden las solapas.',
    }, 'Una plantilla doblada es una caja: el fondo es la base y las solapas dan la altura.'),
  });
  EXPLORA['icf-ma-medida-3'].practica = {
    'Por capas': ['caja-esquinas'], 'Paso a paso: la altura de un cilindro': ['grifo-alarma'], 'Paso a paso: el agua de dos conos': ['conos-vaso'],
    'Paso a paso: las caras de una caja': ['forra-caja'], 'Más difícil: pasar unidades de volumen': ['piedra-pecera'],
    'Paso a paso: un acuario a medio llenar': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };
})();
;
//#archivo js/explora-ma-forma.js
// Preicfes · Matemáticas · mundo icf-ma-forma: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
//   forma-1 «El taller de Iván»: de la tajada de pizza (círculos) a girar una bandera (rotaciones); los ángulos se abren
//     tomando el rayo, el triángulo se cierra girando su lado y la tercera varilla se estira hasta que ya no cierra.
//   forma-2 (la muestra de Pitágoras): del área del cuadrado a la distancia en coordenadas.
//   forma-3 «La ciudad de las sombras»: de la escala de un plano a la homotecia; la foto, la copia y las paralelas, en la mano.
//   forma-4 «El farero»: de las sombras semejantes a la rueda que gira (periódicas); rampas y triángulos que se estiran.
(() => {
  const R = g => g * Math.PI / 180;
  const giro = (O, x, y) => Math.atan2(O[1] - y, x - O[0]) * 180 / Math.PI;
  const g360 = (O, x, y) => { const g = giro(O, x, y); return g < 0 ? g + 360 : g; };
  const corta = (x, a, b) => Math.max(a, Math.min(b, x));
  const N = x => String(Math.round(x * 10) / 10);
  const grueso = (K, P, Q, cls, w) => `<line class="xl ${cls}" x1="${K.n(P[0])}" y1="${K.n(P[1])}" x2="${K.n(Q[0])}" y2="${K.n(Q[1])}" style="stroke-width:${w}"/>`;

  // ── forma-1 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  // La tajada de pizza: un sector de la vuelta que se abre tomando su borde.
  const PZ = [170, 108];
  const pizza = (v, K) => `<circle class="xf fo" cx="${PZ[0]}" cy="${PZ[1]}" r="74"/><circle class="xl lm" cx="${PZ[0]}" cy="${PZ[1]}" r="74"/>`
    + K.sec(PZ[0], PZ[1], 74, 0, v.g, 'fg') + K.l(PZ[0], PZ[1], PZ[0] + 74, PZ[1], 'la') + K.l(PZ[0], PZ[1], ...K.at(PZ[0], PZ[1], 74, v.g), 'la')
    + K.t(PZ[0], 212, `${v.g}° de 360°`, 'ta');
  // Un ángulo con un rayo fijo a la derecha y otro que se toma por la punta.
  const AV = [86, 176];
  const abre = (v, K) => K.l(AV[0], AV[1], 316, AV[1], 'la') + K.l(AV[0], AV[1], ...K.at(AV[0], AV[1], 130, v.g), 'la')
    + K.sec(AV[0], AV[1], 30, 0, v.g, 'fg') + K.t(...K.at(AV[0], AV[1], 50, v.g / 2), `${v.g}°`, 's tg') + K.c(AV[0], AV[1], 4, 'fk');
  const deAbre = (x, y) => { const g = giro(AV, x, y); return g < 0 ? (g < -90 ? 180 : 0) : g; };
  // Dos vecinos sobre una recta: se toma el rayo; el vecino de la izquierda es lo que falta.
  const VC = [170, 170];
  const vecinos = (v, K) => K.l(24, VC[1], 316, VC[1], 'la') + K.l(VC[0], VC[1], ...K.at(VC[0], VC[1], 120, v.g), 'la')
    + K.sec(VC[0], VC[1], 28, 0, v.g, 'fa') + K.sec(VC[0], VC[1], 40, v.g, 180, 'fg') + K.t(...K.at(VC[0], VC[1], 62, (v.g + 180) / 2), `${180 - v.g}°`, 's tg')
    + K.t(...K.at(VC[0], VC[1], 46, v.g / 2), `${v.g}°`, 's ta') + K.c(VC[0], VC[1], 4, 'fk');
  const deVec = (x, y) => { const g = giro(VC, x, y); return g < 0 ? (g < -90 ? 180 : 0) : g; };
  // Triángulo con 35° fijos en A: el lado de B gira y el tercer ángulo sale solo.
  const TA = [56, 196], TB = [256, 196];
  const tercero = v => { const ta = Math.tan(R(35)), tb = Math.tan(R(v.b)), x = TA[0] + (TB[0] - TA[0]) * tb / (ta + tb); return [x, TA[1] - (x - TA[0]) * ta]; };
  const tri35 = (v, K) => {
    const C = tercero(v);
    return K.l(14, TA[1], 326, TA[1], 'lm') + K.p([TA, TB, C], 'fa') + K.ang(TA, TB, C, 26, '35°', 'fg', 's tg') + K.ang(TB, TA, C, 26, `${v.b}°`, 'fg', 's tg')
      + K.ang(C, TA, TB, 16, '', 'ff') + K.t(C[0], C[1] - 10, `${145 - v.b}°`, 's to');
  };
  // Tres varillas: 8 desde A, 3 desde B y la tercera de base, que se estira por su punta.
  const VA = [34, 186], VU = 20;
  const varillas = (v, K) => {
    const B = [VA[0] + v.x * VU, VA[1]], a = 8, b = 3;
    let s = K.l(14, VA[1], 326, VA[1], 'lm') + grueso(K, VA, B, 'lf', 6);
    if (v.x > a - b && v.x < a + b) {
      const cx = (a * a - b * b + v.x * v.x) / (2 * v.x), h = Math.sqrt(Math.max(0, a * a - cx * cx)), C = [VA[0] + cx * VU, VA[1] - h * VU];
      s += K.p([VA, B, C], 'fa') + K.l(VA[0], VA[1], C[0], C[1], 'la') + K.l(B[0], B[1], C[0], C[1], 'lg') + K.c(C[0], C[1], 5, 'fG');
    } else {
      const corto = v.x <= a - b, P = K.at(VA[0], VA[1], a * VU, corto ? 70 : 2), Q = K.at(B[0], B[1], b * VU, corto ? 110 : 178);
      s += K.l(VA[0], VA[1], P[0], P[1], 'la') + K.l(B[0], B[1], Q[0], Q[1], 'lg') + K.t(170, 20, corto ? 'no se alcanzan' : 'quedan acostadas', 's tf');
    }
    return s + K.t(VA[0] + 30, VA[1] - 40, '8', 's ta') + K.t(B[0] - 4, VA[1] - 28, '3', 's tg') + K.t((VA[0] + B[0]) / 2, VA[1] + 20, v.x, 's tf');
  };
  // La bandera que gira sobre su clavo (con la de antes, quieta y punteada).
  const BD = [170, 136];
  const bandera = (v, K) => {
    const d = 90 - v.g, T = K.at(BD[0], BD[1], 90, d), tip = K.at(T[0], T[1], 50, d - 90 - 16), low = K.at(BD[0], BD[1], 62, d);
    return K.l(BD[0], BD[1], BD[0], BD[1] - 90, 'lm d') + K.p([[BD[0], BD[1] - 90], [BD[0] + 48, BD[1] - 76], [BD[0], BD[1] - 62]], 'fn')
      + grueso(K, BD, T, 'la', 4) + K.p([T, tip, low], 'fg') + K.sec(BD[0], BD[1], 26, d, 90, 'fa') + K.c(BD[0], BD[1], 5, 'fk') + K.t(BD[0], 236, `giró ${v.g}°`, 'ta');
  };

  xpCambia('icf-ma-forma-1', {
    '^': { ...xpHaz('dibujo', 'Una tajada de pizza es una parte de la **vuelta** entera. Iván abre una hasta **un cuarto de vuelta**: tómala por el borde.', {
      dib: pizza, v: { g: 30 }, metas: { g: 90 }, alto: 226,
      manijas: [{ k: 'g', min: 15, max: 345, paso: 15, cara: 'xy', en: v => XPK.at(PZ[0], PZ[1], 74, v.g), de: (x, y) => g360(PZ, x, y) }] },
    'Un cuarto de vuelta son 360 ÷ 4 = 90°: el ángulo recto, la esquina de un cuaderno.'), conecta: 'icf-ma-medida-2' },
    'Abre el ángulo hasta **135°**': viejo => ({ ...viejo, dib: abre, v: { g: 30 }, alto: 220,
      manijas: [{ k: 'g', min: 0, max: 180, paso: 15, cara: 'xy', en: v => XPK.at(AV[0], AV[1], 70, v.g), de: deAbre }] }),
    'Empecemos por la idea: dos ángulos vecinos': viejo => ({ ...viejo, texto: 'En el taller de Iván las tablas giran sobre un clavo. Empecemos por la idea: dos ángulos vecinos sobre una recta completan **180°**.' }),
    'Gira el rayo hasta que el vecino mida': viejo => ({ ...viejo, dib: vecinos, alto: 220,
      manijas: [{ k: 'g', min: 15, max: 165, paso: 15, cara: 'xy', en: v => XPK.at(VC[0], VC[1], 120, v.g), de: deVec }] }),
    'dos ángulos miden 35° y 85°': xpHaz('dibujo', 'Un triángulo tiene 35° en A. Gira el lado de la derecha hasta que el ángulo en B mida **85°** y mira cuánto le queda a la punta.', {
      dib: tri35, v: { b: 40 }, metas: { b: 85 }, alto: 220,
      manijas: [{ k: 'b', min: 20, max: 95, paso: 5, cara: 'xy', en: v => XPK.at(TB[0], TB[1], 64, 180 - v.b), de: (x, y) => 180 - giro(TB, x, y) }],
      lee: v => `$180^\\circ - 35^\\circ - ${v.b}^\\circ = ${145 - v.b}^\\circ$` },
    'A la punta le quedan 180 − 35 − 85 = 60°; su exterior vale 35 + 85 = 120°: la suma de los dos lejanos.'),
    'Tercera idea: un lado no puede': viejo => ({ ...viejo, texto: 'La sorpresa del taller: tres varillas no siempre cierran. Tercera idea: un lado no puede ser tan largo como **los otros dos juntos**.' }),
    'Dos lados miden 8 y 3': xpHaz('dibujo', 'Iván tiene varillas de 8 y 3. Estira la tercera hasta la **más larga** (entera) con la que el triángulo todavía cierra.', {
      dib: varillas, v: { x: 4 }, metas: { x: 10 }, alto: 214,
      manijas: [{ k: 'x', min: 1, max: 14, paso: 1, cara: 'h', en: v => [VA[0] + v.x * VU, VA[1]], de: x => (x - VA[0]) / VU }],
      lee: v => `tercera: $${v.x}$ frente a $8 + 3 = 11$` },
    'Debe ser menor que 8 + 3 = 11: la más larga es 10. Y la más corta, 6, porque debe pasar de 8 − 3 = 5.'),
    '$': { ...xpHaz('dibujo', 'Iván cierra el taller girando la bandera de la puerta. Lo que sigue es **rotar** figuras: gírala **un cuarto de vuelta** sobre su clavo.', {
      dib: bandera, v: { g: 0 }, metas: { g: 90 }, alto: 248,
      manijas: [{ k: 'g', min: 0, max: 180, paso: 15, cara: 'xy', en: v => XPK.at(BD[0], BD[1], 90, 90 - v.g), de: (x, y) => corta(90 - giro(BD, x, y), 0, 180) }] },
    'Girar un cuarto de vuelta es rotar 90°: la bandera no cambia de forma ni de tamaño, solo de dirección.'), prepara: 'icf-ma-espacio-1' },
  });

  // ── forma-2 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const CU = [96, 210], CQ = 18;
  const baldosas = (v, K) => {
    let s = '';
    for (let i = 0; i < v.n; i++) for (let j = 0; j < v.n; j++) s += K.r(CU[0] + i * CQ, CU[1] - (j + 1) * CQ, CQ, CQ, 'fg', 0);
    return s + K.r(CU[0], CU[1] - v.n * CQ, v.n * CQ, v.n * CQ, 'fn', 0) + K.t(CU[0] + v.n * CQ / 2, CU[1] + 18, `lado ${v.n}`, 's tm');
  };
  const PO = [60, 214], PU = 20;
  const plano = (v, K) => {
    let s = '';
    for (let i = 0; i <= 12; i++) s += K.l(PO[0] + i * PU, PO[1], PO[0] + i * PU, PO[1] - 9 * PU, 'lr');
    for (let j = 0; j <= 9; j++) s += K.l(PO[0], PO[1] - j * PU, PO[0] + 12 * PU, PO[1] - j * PU, 'lr');
    const P = [PO[0] + v.x * PU, PO[1] - v.y * PU];
    return s + K.l(PO[0], PO[1], PO[0] + 12 * PU, PO[1], 'la') + K.l(PO[0], PO[1], PO[0], PO[1] - 9 * PU, 'la') + K.p([PO, [P[0], PO[1]], P], 'fa')
      + K.l(PO[0], PO[1], P[0], P[1], 'lg') + K.c(PO[0], PO[1], 4, 'fk') + K.t(PO[0] - 8, PO[1] + 14, 'O', 's', 'end')
      + K.t((PO[0] + P[0]) / 2, PO[1] + 16, v.x, 's tm') + K.t(P[0] + 8, (P[1] + PO[1]) / 2, v.y, 's tm', 'start');
  };
  xpCambia('icf-ma-forma-2', {
    '^': { ...xpHaz('dibujo', 'En la lección de **perímetro y área** viste que un cuadrado cubre su lado por sí mismo. Estira este hasta que tenga **36** baldosas.', {
      dib: baldosas, v: { n: 2 }, metas: { n: 6 }, alto: 236,
      manijas: [{ k: 'n', min: 1, max: 10, paso: 1, cara: 'xy', en: v => [CU[0] + v.n * CQ, CU[1] - v.n * CQ], de: (x, y) => ((x - CU[0]) + (CU[1] - y)) / (2 * CQ) }],
      lee: v => `$${v.n} \\cdot ${v.n} = ${v.n * v.n}$` },
    'Lado 6: 6 · 6 = 36 baldosas. Eso es 6², y la raíz de 36 es 6.'), conecta: 'icf-ma-medida-1' },
    '$': { ...xpHaz('dibujo', 'Lo que sigue son las **coordenadas**: la distancia entre dos puntos es una hipotenusa. Lleva el punto a **10** del origen, sin ir por los ejes.', {
      dib: plano, v: { x: 2, y: 2 }, cumple: v => v.x * v.x + v.y * v.y === 100 && v.x > 0 && v.y > 0, sol: { x: 6, y: 8 }, alto: 236,
      manijas: [{ k: ['x', 'y'], min: [0, 0], max: [12, 9], paso: 1, cara: 'xy', en: v => [PO[0] + v.x * PU, PO[1] - v.y * PU], de: (x, y) => [(x - PO[0]) / PU, (PO[1] - y) / PU] }],
      lee: v => `$\\sqrt{${v.x}^2 + ${v.y}^2} \\approx ${N(Math.hypot(v.x, v.y))}$` },
    'Con 6 y 8: √(36 + 64) = √100 = 10. En el plano, Pitágoras mide distancias.'), prepara: 'icf-ma-espacio-3' },
  });

  // ── forma-3 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  // La pared en el plano: cada centímetro son 2 m.
  const MP = [40, 140], MC = 22;
  const pared = (v, K) => {
    let s = '';
    for (let i = 0; i <= 12; i++) s += K.l(MP[0] + i * MC, MP[1] + 14, MP[0] + i * MC, MP[1] + (i % 2 ? 20 : 24), 'lm') + (i % 2 ? '' : K.t(MP[0] + i * MC, MP[1] + 38, i, 's tm'));
    return s + K.l(MP[0], MP[1] + 14, MP[0] + 12 * MC, MP[1] + 14, 'lm') + K.t(MP[0], MP[1] + 58, 'centímetros del plano', 's tm', 'start')
      + grueso(K, MP, [MP[0] + v.L * MC, MP[1]], 'lg', 9) + K.t(170, 44, '1 cm del plano = 2 m de verdad', 'ta');
  };
  // La foto que se amplía por la esquina: el ancho ya es 5.
  const FO = [40, 226], FU = 20;
  const foto = (v, K) => K.r(FO[0], FO[1] - 3 * FU, 2 * FU, 3 * FU, 'fg', 2) + K.t(FO[0] + FU, FO[1] + 16, '2 × 3', 's tg')
    + K.r(FO[0] + 70, FO[1] - v.h * FU, v.w * FU, v.h * FU, 'fa', 2) + K.l(FO[0] + 70, FO[1], FO[0] + 70 + v.w * FU, FO[1] - v.h * FU, 'lm d')
    + K.t(FO[0] + 70 + v.w * FU / 2, FO[1] + 16, `ancho ${v.w}`, 's ta') + K.t(FO[0] + 64, FO[1] - v.h * FU / 2, `alto ${v.h}`, 's ta', 'end');
  // La copia de un triángulo de 5, 7 y 9 (base 9): se estira por su esquina.
  const SU = 6.2, SO = [24, 214], sx = 57 / 18, sh = Math.sqrt(25 - sx * sx);
  const copia = (v, K) => {
    const k = v.k, A = SO, B = [SO[0] + 9 * k * SU, SO[1]], C = [SO[0] + sx * k * SU, SO[1] - sh * k * SU], a0 = [230, 62];
    const pa = [a0, [a0[0] + 9 * SU, a0[1]], [a0[0] + sx * SU, a0[1] - sh * SU]];
    return K.p(pa, 'fg') + K.t(a0[0] + 4.5 * SU, a0[1] + 14, '9', 's tg') + K.t(a0[0] + 4, a0[1] - 14, '5', 's tg', 'end') + K.t(a0[0] + 46, a0[1] - 14, '7', 's tg', 'start')
      + K.p([A, B, C], 'fa') + K.t((A[0] + B[0]) / 2, A[1] + 16, N(9 * k), 's ta') + K.t((A[0] + C[0]) / 2 - 8, (A[1] + C[1]) / 2, N(5 * k), 's ta', 'end')
      + K.t((B[0] + C[0]) / 2 + 8, (B[1] + C[1]) / 2, N(7 * k), 's ta', 'start');
  };
  // Tales: dos rectas desde O; la segunda raya se corre hasta quedar paralela a la primera.
  const TO = [22, 210], d1 = 4, d2 = 38, TU = 9.4;
  const sobre = (d, t) => XPK.at(TO[0], TO[1], t * TU, d);
  const tales = (v, K) => {
    const P1 = sobre(d1, 3), P2 = sobre(d1, 15), Q1 = sobre(d2, 5), Q2 = sobre(d2, v.s);
    const r = (d, t, dx, dy) => { const P = sobre(d, t); return [P[0] + dx, P[1] + dy]; };
    return K.l(TO[0], TO[1], ...sobre(d1, 31), 'la') + K.l(TO[0], TO[1], ...sobre(d2, 30), 'la') + K.l(P1[0], P1[1], Q1[0], Q1[1], 'lg') + K.l(P2[0], P2[1], Q2[0], Q2[1], v.s === 25 ? 'lo' : 'lf')
      + K.t(...r(d1, 1.5, 0, 16), '3', 's tm') + K.t(...r(d1, 9, 0, 16), '12', 's tm') + K.t(...r(d2, 2.5, -10, -6), '5', 's tm', 'end')
      + K.c(P1[0], P1[1], 3, 'fk') + K.c(P2[0], P2[1], 3, 'fk') + K.c(Q1[0], Q1[1], 3, 'fk');
  };
  // La homotecia: desde el centro, la figura se aleja y crece.
  const HO = [36, 196], HF = [[70, 176], [96, 176], [70, 152]];
  const homo = (v, K) => {
    const im = HF.map(([x, y]) => [HO[0] + (x - HO[0]) * v.k, HO[1] + (y - HO[1]) * v.k]);
    return im.map(P => K.l(HO[0], HO[1], P[0], P[1], 'lm d')).join('') + K.p(HF, 'fg') + K.p(im, 'fa') + K.c(HO[0], HO[1], 5, 'fk') + K.t(HO[0], HO[1] + 18, 'centro', 's tm');
  };
  xpCambia('icf-ma-forma-3', {
    '^': { ...xpHaz('dibujo', 'En la lección de **escalas** viste que un plano achica todo por el mismo número. Luna mira un plano: estira la pared hasta que represente **8 m**.', {
      dib: pared, v: { L: 1 }, metas: { L: 4 }, alto: 220,
      manijas: [{ k: 'L', min: 0.5, max: 12, paso: 0.5, cara: 'h', en: v => [MP[0] + v.L * MC, MP[1]], de: x => (x - MP[0]) / MC }],
      lee: v => `$${v.L}$ cm en el plano` },
    'Cada centímetro son 2 m: 8 m caben en 8 ÷ 2 = 4 cm. La escala multiplica todas las medidas por el mismo número.'), conecta: 'icf-ma-proporcion-1' },
    'Amplía la foto de 2 por 3': viejo => ({ ...viejo, dib: foto, alto: 250,
      manijas: [{ k: 'h', min: 1, max: 9, paso: 0.5, cara: 'v', en: v => [FO[0] + 70 + v.w * FU, FO[1] - v.h * FU], de: (x, y) => (FO[1] - y) / FU }] }),
    'Empecemos por la idea: en figuras': viejo => ({ ...viejo, texto: 'Luna, la fotógrafa, recorre la ciudad de las sombras. Empecemos por la idea: en figuras **semejantes** todo crece por el mismo número.' }),
    'Dos triángulos son semejantes: 5, 7 y 9': xpHaz('dibujo', 'Un triángulo mide 5, 7 y 9. Estira su copia hasta que el lado de 5 mida **20** y mira qué les pasa a los otros dos.', {
      dib: copia, v: { k: 1.5 }, metas: { k: 4 }, alto: 232,
      manijas: [{ k: 'k', min: 1, max: 5, paso: 0.5, cara: 'h', en: v => [SO[0] + 9 * v.k * SU, SO[1]], de: x => (x - SO[0]) / (9 * SU) }] },
    'Todo creció por 4: el de 7 mide 28 y el de 9 mide 36.'),
    'Segunda idea: las **paralelas**': viejo => ({ ...viejo, texto: 'Luna estira cuerdas entre repisas paralelas. Segunda idea: las **paralelas** parten dos rectas en la misma razón.' }),
    'Los trozos de una recta miden 3 y 12': xpHaz('dibujo', 'En una recta los trozos miden 3 y 12; en la otra, el primero mide 5. Corre el punto hasta que las dos rayas queden **paralelas**.', {
      dib: tales, v: { s: 12 }, metas: { s: 25 }, alto: 226,
      manijas: [{ k: 's', min: 7, max: 30, paso: 1, cara: 'xy', en: v => sobre(d2, v.s), de: (x, y) => ((x - TO[0]) * Math.cos(R(d2)) + (TO[1] - y) * Math.sin(R(d2))) / TU }],
      lee: v => `segundo trozo: $${v.s - 5}$` },
    'El segundo trozo es 12 ÷ 3 = 4 veces el primero en las dos rectas: 5 · 4 = 20.'),
    '$': { ...xpHaz('dibujo', 'Lo que sigue es la **homotecia**: agrandar una figura desde un punto, como la linterna de Luna. Aleja la figura hasta que quede del **triple**.', {
      dib: homo, v: { k: 1.5 }, metas: { k: 3 }, alto: 216,
      manijas: [{ k: 'k', min: 1, max: 4, paso: 0.5, cara: 'xy', en: v => [HO[0] + (HF[1][0] - HO[0]) * v.k, HO[1] + (HF[1][1] - HO[1]) * v.k], de: x => (x - HO[0]) / (HF[1][0] - HO[0]) }] },
    'Desde el centro, cada punto queda tres veces más lejos: la figura crece sin deformarse. Eso es una homotecia.'), prepara: 'icf-ma-espacio-1' },
  });

  // ── forma-4 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const SY = 206, SX = 52, SUu = 14;
  const poste = (v, K) => {
    const top = [SX, SY - v.h * SUu], fin = SX + 1.5 * v.h * SUu;
    return K.c(312, 30, 11, 'fG') + K.l(14, SY, 326, SY, 'la gr') + grueso(K, [SX, SY], [fin, SY], 'lm', 7)
      + K.l(top[0], top[1], fin, SY, 'lg d') + grueso(K, [SX, SY], top, 'la', 5) + K.t(170, 30, 'sombra ÷ altura = 1.5', 'ta');
  };
  const RO = [30, 208], RU = 12;
  const rampas = (v, K) => {
    const T1 = [RO[0] + 12 * RU, RO[1] - 3 * RU], T2 = [RO[0] + 20 * RU, RO[1] - v.s * RU];
    return K.l(14, RO[1], 326, RO[1], 'lm') + K.p([RO, [T2[0], RO[1]], T2], 'fa') + K.p([RO, [T1[0], RO[1]], T1], 'fg') + K.l(T2[0], T2[1], T2[0], RO[1], 'lm d')
      + K.t(T1[0], RO[1] + 16, '12', 's tg') + K.t(T1[0] + 6, T1[1] + 14, '3', 's tg', 'start') + K.t(T2[0], RO[1] + 16, '20', 's ta') + K.l(RO[0], RO[1], T2[0], T2[1], 'la');
  };
  const TGo = [60, 220], TGu = 7;
  const tangente = (v, K) => {
    const B = [TGo[0] + 20 * TGu, TGo[1]], T = [B[0], TGo[1] - v.o * TGu];
    return K.p([TGo, B, T], 'fa') + K.r(B[0] - 9, B[1] - 9, 9, 9, 'fn', 0) + K.ang(TGo, B, T, 26, 'θ', 'fg', 's') + K.t((TGo[0] + B[0]) / 2, TGo[1] + 16, '20', 's tm')
      + K.t(B[0] + 8, (T[1] + B[1]) / 2, v.o, 's ta', 'start') + K.t((TGo[0] + T[0]) / 2 - 10, (TGo[1] + T[1]) / 2 - 8, N(Math.hypot(20, v.o)), 's tg', 'end');
  };
  const IO = [60, 200], IL = 12 * 14;
  const inclina = (v, K) => {
    const T = K.at(IO[0], IO[1], IL, v.g), sube = 12 * Math.sin(R(v.g)), m = K.at(IO[0], IO[1], IL / 2, v.g);
    return K.l(14, IO[1], 326, IO[1], 'lm') + K.p([IO, [T[0], IO[1]], T], 'fa') + K.l(T[0], T[1], T[0], IO[1], 'lm d') + K.ang(IO, [IO[0] + 40, IO[1]], T, 28, `${v.g}°`, 'fg', 's tg')
      + K.t(m[0] - 8, m[1] - 10, '12 m', 's ta', 'end') + K.t(T[0] + 8, (T[1] + IO[1]) / 2, `sube ${N(sube)}`, 's tm', 'start');
  };
  const RC = [110, 120], RR = 70;
  const rueda = (v, K) => {
    const P = K.at(RC[0], RC[1], RR, v.a), h = RR * Math.sin(R(v.a));
    return `<circle class="xl la" cx="${RC[0]}" cy="${RC[1]}" r="${RR}"/>` + K.l(RC[0] - RR - 14, RC[1], 316, RC[1], 'lm d') + K.l(RC[0], RC[1], P[0], P[1], 'la')
      + K.l(P[0], P[1], P[0], RC[1], 'lg') + K.sec(RC[0], RC[1], 20, 0, v.a, 'fg') + K.c(RC[0], RC[1], 4, 'fk') + K.c(P[0], P[1], 6, 'fA')
      + grueso(K, [250, RC[1]], [250, RC[1] - h], 'lg', 8) + K.t(262, RC[1] - h / 2 + 4, `${N(h / RR)} del radio`, 's tg', 'start');
  };
  xpCambia('icf-ma-forma-4', {
    '^': { ...xpHaz('dibujo', 'En **semejanza** viste que, a la misma hora, sombra ÷ altura no cambia. El farero estira su poste: llévalo hasta que la sombra mida **12 m**.', {
      dib: poste, v: { h: 2 }, metas: { h: 8 }, alto: 226,
      manijas: [{ k: 'h', min: 1, max: 10, paso: 0.5, cara: 'v', en: v => [SX, SY - v.h * SUu], de: (x, y) => (SY - y) / SUu }],
      lee: v => `poste de $${v.h}$ m` },
    'La sombra es 1.5 veces la altura: 12 ÷ 1.5 = 8 m. Esa razón fija es la idea de toda la trigonometría.'), conecta: 'icf-ma-forma-3' },
    'Una rampa sube 3 m mientras avanza 12 m': xpHaz('dibujo', 'Una rampa sube 3 m mientras avanza 12 m. Otra, igual de inclinada, avanza 20 m: sube su punta hasta la misma inclinación.', {
      dib: rampas, v: { s: 1 }, metas: { s: 5 }, alto: 226,
      manijas: [{ k: 's', min: 1, max: 12, paso: 0.5, cara: 'v', en: v => [RO[0] + 20 * RU, RO[1] - v.s * RU], de: (x, y) => (RO[1] - y) / RU }],
      lee: v => `$${v.s} \\div 20 = ${Math.round(v.s / 20 * 1000) / 1000}$` },
    '$3 \\div 12 = 0.25$ y $20 \\cdot 0.25 = 5$: igual de inclinada quiere decir la misma división.'),
    'Empecemos por la idea: los lados se nombran': viejo => ({ ...viejo, texto: 'El farero de la isla mide sin subir a ningún lado. Empecemos por la idea: los lados se nombran **desde θ**.' }),
    'La tangente de un ángulo es 3/4': xpHaz('dibujo', 'La tangente de un ángulo es 3/4 y su adyacente mide 20. Sube el opuesto hasta esa tangente y lee la hipotenusa.', {
      dib: tangente, v: { o: 6 }, metas: { o: 15 }, alto: 236,
      manijas: [{ k: 'o', min: 4, max: 26, paso: 1, cara: 'v', en: v => [TGo[0] + 20 * TGu, TGo[1] - v.o * TGu], de: (x, y) => (TGo[1] - y) / TGu }],
      lee: v => `$\\tan\\theta = \\tfrac{${v.o}}{20}$` },
    'Todo creció por 5 desde 3, 4 y 5: opuesto 15, adyacente 20 e hipotenusa 25.'),
    'Una rampa de 12 m forma 30°': xpHaz('dibujo', 'Una rampa de 12 m se puede inclinar. Llévala a **30°** (seno 0.5) y mira cuánto sube.', {
      dib: inclina, v: { g: 10 }, metas: { g: 30 }, alto: 226,
      manijas: [{ k: 'g', min: 5, max: 80, paso: 5, cara: 'xy', en: v => XPK.at(IO[0], IO[1], IL, v.g), de: (x, y) => giro(IO, x, y) }] },
    '$12 \\cdot 0.5 = 6$: a 30° la rampa sube la mitad de su largo.'),
    '$': { ...xpHaz('dibujo', 'Lo que sigue son las funciones **periódicas**: la altura de un punto que gira es radio por seno. Gíralo hasta **medio radio** sobre el eje, del lado derecho.', {
      dib: rueda, v: { a: 0 }, metas: { a: 30 }, alto: 226,
      manijas: [{ k: 'a', min: 0, max: 345, paso: 15, cara: 'xy', en: v => XPK.at(RC[0], RC[1], RR, v.a), de: (x, y) => g360(RC, x, y) }] },
    'sen 30° = 1/2: a 30° el punto está a medio radio. Si sigue girando, su altura se repite en cada vuelta.'), prepara: 'icf-ma-curvas-3' },
  });
})();
;
//#archivo js/explora-ma-espacio.js
// Preicfes · Matemáticas · mundo icf-ma-espacio: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
//   Lección 1, el estudio de espejos: viene de Tales (la foto que se amplía) y lleva a las parábolas que se trasladan.
//   Lección 2, el taller de cajas: viene de contar cubos por capas y lleva a las coordenadas en 3D.
//   Lección 3, la sala de radar: viene del plano cartesiano y lleva a las funciones que dan vueltas (seno y coseno).
(() => {
  const S = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const X = x => String(Math.round(x * 100) / 100);
  // Plano pequeño: x de x0 a x1, y de y0 a y1, con su cuadrícula y los ejes.
  const plano = (x0, x1, y0, y1, u, ox, oy) => {
    const G = { u, X: x => ox + x * u, Y: y => oy - y * u };
    G.gx = sx => (sx - ox) / u; G.gy = sy => (oy - sy) / u;
    G.red = K => {
      let s = '';
      for (let i = x0; i <= x1; i++) s += K.l(G.X(i), G.Y(y0), G.X(i), G.Y(y1), i === 0 ? 'lm' : 'lr');
      for (let j = y0; j <= y1; j++) s += K.l(G.X(x0), G.Y(j), G.X(x1), G.Y(j), j === 0 ? 'lm' : 'lr');
      return s;
    };
    return G;
  };
  const punto = (K, x, y, et, cls = 'fa', tcls = 'b') => K.c(x, y, 5, cls) + (et ? K.t(x + 9, y - 8, et, tcls, 'start') : '');
  const ang = (x, y, cx, cy) => { const g = (Math.atan2(cy - y, x - cx) * 180 / Math.PI + 360) % 360; return g > 352.5 ? 0 : g; };

  // ─────────────── Lección 1 · el estudio de espejos ───────────────
  const P1 = plano(-5, 5, -4, 4, 22, 170, 104);
  const fotoK = (v, K) => {
    const O = [60, 186], u = 22, w = 3 * u, h = 2 * u;
    let s = K.l(O[0], O[1], O[0] + w * 3.4, O[1] - h * 3.4, 'lm d');
    s += K.r(O[0], O[1] - h * v.k, w * v.k, h * v.k, 'fa', 0) + K.r(O[0], O[1] - h, w, h, 'fg', 0);
    s += K.t(O[0] + w / 2, O[1] + 16, '3', 's tm') + K.t(O[0] - 8, O[1] - h / 2 + 4, '2', 's tm', 'end');
    s += K.t(O[0] + w * v.k / 2, O[1] - h * v.k - 8, S(3 * v.k), 's ta') + K.t(O[0] + w * v.k + 8, O[1] - h * v.k / 2, S(2 * v.k), 's ta', 'start');
    return s + K.c(O[0], O[1], 4, 'fk') + K.t(O[0] - 4, O[1] + 16, 'centro', 's tm', 'end');
  };
  const conecta1 = { ...xpHaz('dibujo', 'En **Tales y semejanza** ampliaste fotos sin deformarlas. En este estudio la copia sale de un punto: arrastra su esquina hasta que los lados midan el **doble**.',
    { dib: fotoK, v: { k: 1.5 }, metas: { k: 2 }, alto: 206,
      manijas: [{ k: 'k', min: 1, max: 3, paso: 0.25, cara: 'xy', en: v => [60 + 66 * v.k, 186 - 44 * v.k], de: (x, y) => ((x - 60) * 66 + (186 - y) * 44) / (66 * 66 + 44 * 44) }],
      lee: v => `3 \\times ${X(v.k)} = ${X(3 * v.k)},\\quad 2 \\times ${X(v.k)} = ${X(2 * v.k)}`,
      dice: v => (v.k === 2 ? 'Los dos lados se duplicaron: misma forma, el doble de grande.' : 'Los dos lados crecen por el mismo número: la forma no cambia.') },
    'Ampliar desde un punto multiplica todos los lados por el mismo factor: eso será la homotecia.'), conecta: 'icf-ma-forma-3' };

  const espejoX = (v, K) => {
    let s = P1.red(K) + `<line class="xl la gr" x1="${P1.X(-5)}" y1="${P1.Y(0)}" x2="${P1.X(5)}" y2="${P1.Y(0)}"/>` + K.t(P1.X(5), P1.Y(0) - 6, 'espejo', 's ta', 'end');
    const A = [P1.X(2), P1.Y(-1)], B = [P1.X(v.x), P1.Y(v.y)];
    s += K.l(A[0], A[1], A[0], P1.Y(0), 'lg d') + K.l(B[0], B[1], B[0], P1.Y(0), 'lm d');
    return s + punto(K, A[0], A[1], 'A(2, −1)', 'fg', 'b tg') + punto(K, B[0], B[1], '', 'fA');
  };
  const refl1 = xpHaz('dibujo', 'Refleja **A(2, −1)** en el espejo del eje x: arrastra el punto hasta su imagen, igual de lejos del espejo pero al otro lado.',
    { dib: espejoX, v: { x: -2, y: 3 }, metas: { x: 2, y: 1 }, alto: 206,
      manijas: [{ k: ['x', 'y'], min: [-5, -4], max: [5, 4], paso: 1, cara: 'xy', en: v => [P1.X(v.x), P1.Y(v.y)], de: (x, y) => [P1.gx(x), P1.gy(y)] }],
      lee: v => `(${X(v.x)}, ${X(v.y)})`,
      dice: v => (v.x !== 2 ? 'La imagen queda en la misma vertical que A: el espejo no la corre de lado.' : v.y === 1 ? 'A está 1 debajo del espejo y la imagen 1 encima: solo cambió el signo de y.' : `Está a ${S(Math.abs(v.y))} del espejo y A está a 1.`) },
    'Al reflejar en el eje x la imagen queda en la misma vertical, a la misma distancia: solo cambia el signo de y.');

  const giro1 = xpHaz('dibujo', 'Gira el punto **(0, 5)** alrededor del origen, **90° contra el reloj**: arrástralo por el círculo hasta su imagen.',
    { dib: (v, K) => {
        const G = plano(-6, 6, -6, 6, 15, 170, 108), O = [G.X(0), G.Y(0)], P = XPK.at(O[0], O[1], 75, v.a);
        let s = G.red(K) + K.arc(O[0], O[1], 75, 0, 359.95, 'lg d') + K.c(O[0], O[1], 4, 'fk');
        s += K.l(O[0], O[1], O[0], O[1] - 75, 'lm') + K.l(O[0], O[1], P[0], P[1], 'la') + (v.a !== 90 ? K.arc(O[0], O[1], 22, 90, v.a, 'la') : '');
        return s + punto(K, O[0], O[1] - 75, '(0, 5)', 'fg', 'b tg') + K.t(326, 26, `giro ${S(v.a - 90)}°`, 's ta', 'end');
      }, v: { a: 120 }, metas: { a: 180 }, alto: 216,
      manijas: [{ k: 'a', min: 90, max: 270, paso: 15, cara: 'xy', en: v => XPK.at(170, 108, 75, v.a), de: (x, y) => { const g = ang(x, y, 170, 108); return g < 45 ? 360 : g; } }],
      lee: v => `${X(v.a - 90)}^\\circ`,
      dice: v => (v.a === 180 ? 'Un cuarto de vuelta: de arriba pasó a la izquierda, y sigue a 5 del centro.' : 'Por el círculo, el punto nunca cambia su distancia al centro.') },
    'Al rotar, cada punto se mueve por un círculo: cambia de lugar pero no de distancia al centro.');

  const homo1 = xpHaz('dibujo', 'Amplía el cuadrado de lado **3** con factor **2** desde su esquina: arrastra la esquina de la copia y mira cuántos cuadrados como el original caben.',
    { dib: (v, K) => {
        const O = [70, 196], u = 13, L = 3 * u * v.k;
        let s = K.l(O[0], O[1], O[0] + 3 * u * 3.2, O[1] - 3 * u * 3.2, 'lm d') + K.r(O[0], O[1] - L, L, L, 'fa', 0);
        for (let i = 1; i < v.k - 1e-9; i++) s += K.l(O[0] + i * 3 * u, O[1], O[0] + i * 3 * u, O[1] - L, 'lr') + K.l(O[0], O[1] - i * 3 * u, O[0] + L, O[1] - i * 3 * u, 'lr');
        s += K.r(O[0], O[1] - 3 * u, 3 * u, 3 * u, 'fg', 0) + K.c(O[0], O[1], 4, 'fk');
        return s + K.t(O[0] + L + 10, O[1] - L / 2, `lado ${S(3 * v.k)}`, 's ta', 'start') + K.t(326, 26, `área ${S(9 * v.k * v.k)}`, 's ta', 'end');
      }, v: { k: 1.5 }, metas: { k: 2 }, alto: 210,
      manijas: [{ k: 'k', min: 1, max: 3, paso: 0.5, cara: 'xy', en: v => [70 + 39 * v.k, 196 - 39 * v.k], de: (x, y) => ((x - 70) + (196 - y)) / 78 }],
      lee: v => `\\text{lado } 3 \\cdot ${X(v.k)} = ${X(3 * v.k)},\\ \\text{área } 9 \\cdot ${X(v.k * v.k)} = ${X(9 * v.k * v.k)}`,
      dice: v => (v.k === 2 ? 'El lado se duplicó y el área se multiplicó por 4: caben cuatro cuadrados.' : 'El lado crece por el factor; el área, por el factor dos veces.') },
    'En una homotecia de factor k los lados se multiplican por k y el área por k al cuadrado.');

  const parab = (v, K) => {
    const G = plano(-5, 5, -2, 6, 22, 170, 170);
    let s = G.red(K);
    const f = x => (x - v.h) * (x - v.h) + v.k, pts = [], base = [];
    for (let x = -5; x <= 5.001; x += 0.1) { const y = f(x); if (y <= 6.3) pts.push([G.X(x), G.Y(y)]); }
    for (let x = -2.5; x <= 2.501; x += 0.1) base.push([G.X(x), G.Y(x * x)]);
    s += K.pl(base, 'lm d') + K.pl(pts, 'la gr') + K.c(G.X(v.h), G.Y(v.k), 5, 'fA');
    if (Math.abs(v.h) + Math.abs(v.k) > 0.05) s += K.ar(G.X(0), G.Y(0), G.X(v.h), G.Y(v.k), 'lg');
    return s;
  };
  const prepara1 = { ...xpMira('dibujo', 'Lo que sigue: en **Cuadráticas** la parábola se traslada como estas figuras. Correr su vértice mueve toda la curva lo mismo, punto por punto.',
    { dib: parab, v: { h: 0, k: 0 }, alto: 212 },
    [['La parábola de siempre tiene su vértice en el origen.', { h: 0, k: 0 }],
     ['Se corre 2 a la derecha: cada punto de la curva avanza 2.', { h: 2, k: 0 }],
     ['Ahora sube 3: toda la curva sube lo mismo, sin deformarse.', { h: 2, k: 3 }],
     ['Es una traslación: misma forma, otro lugar. Así se leerán las gráficas que siguen.', { h: -1, k: 2 }]],
    'Trasladar una gráfica es correr todos sus puntos lo mismo, igual que una figura.'), prepara: 'icf-ma-curvas-1' };

  // La muestra vieja «Desde cero» (explora-icf-ma-11-pasos.js): su primer momento repite la conexión que ya hace el paso
  // `conecta`, y el encuadre del boceto la recortaba casi cuadrada (a 375 px la escena pasaba de 370 px y la idea no cabía).
  // Una franja invisible y ancha a la altura de la figura ensancha el marco: la figura se ve igual, la escena queda más baja.
  const ancha = (cx, cy) => viejo => {
    const franja = `<rect data-liso x="${cx - 125}" y="${cy}" width="250" height="1" fill="none" stroke="none"/>`;
    const envuelve = f => (typeof f === 'function' ? (v, K, ...r) => f(v, K, ...r) + franja : f);
    const q = { ...viejo, momentos: viejo.momentos.slice(1) };
    if (q.en) q.en = { ...q.en, dib: envuelve(q.en.dib) };
    if (q.dib) q.dib = envuelve(q.dib);
    return q;
  };

  xpCambia('icf-ma-espacio-1', {
    'Para mover figuras hay que saber': ancha(170, 110),
    '^': conecta1,
    'Pon la imagen de (2, −1)': refl1,
    'Pon la imagen de (0, 5)': giro1,
    'Un cuadrado de lado 3 se amplía': homo1,
    '$': prepara1,
  });

  // ─────────────── Lección 2 · el taller de cajas ───────────────
  const cubos = (K, o, u, h) => {   // plano de alturas h[fila][col], fila 0 = atrás
    let s = '';
    const lista = [];
    h.forEach((f, r) => f.forEach((n, c) => { for (let z = 0; z < Math.floor(n + 1e-9); z++) lista.push([c, h.length - 1 - r, z]); }));
    lista.sort((a, b) => (b[0] + b[1]) - (a[0] + a[1]) || a[2] - b[2]).forEach(([x, y, z]) => { s += K.caja(K.iso(o, u, x, y, z), u, 1, 1, 1, 'cu', false); });
    return s;
  };
  const conecta2 = { ...xpHaz('dibujo', 'En **Volumen y capacidad** contaste cubos por capas. En el taller hay una pila de cuatro torres: sube la de atrás hasta que la pila tenga **9 cubos**.',
    { dib: (v, K) => cubos(K, [150, 176], 20, [[v.h, 3], [2, 1]]) + K.t(326, 26, `${S(2 + 3 + 1 + v.h)} cubos`, 's ta', 'end'), v: { h: 0 }, metas: { h: 3 }, alto: 206,
      manijas: [{ k: 'h', min: 0, max: 5, paso: 1, cara: 'v', en: v => { const q = XPK.iso([150, 176], 20, 0.5, 1.5, v.h); return [q[0] - 34, q[1]]; }, de: (x, y) => (XPK.iso([150, 176], 20, 0.5, 1.5, 0)[1] - y) / 20 }],
      lee: v => `${X(v.h)} + 3 + 2 + 1 = ${X(v.h + 6)}`,
      dice: v => (v.h === 3 ? 'Nueve cubos: también cuentan los que quedan tapados.' : 'La altura de cada torre ya cuenta los cubos de abajo, aunque no se vean.') },
    'El total de una pila es la suma de las alturas de sus torres, también de las que no se ven.'), conecta: 'icf-ma-medida-3' };

  const CRUZ = [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]];
  const pliega = (v, K) => {
    if (typeof MAESP === 'undefined') return K.t(170, 100, 'molde', 's tm');
    const { MOLDE, V3 } = MAESP, th = v.a * Math.PI / 180, C = { yaw: 0.35 * v.a / 90, pitch: 0.95, s: 34, cx: 170, cy: 100 };
    const caras = MOLDE.pliega(CRUZ, 2, th).map((P, i) => ({ p: P.map(q => [q[0] - 1.5, q[1] + 1.5, q[2]]), cls: i === 2 ? 'fg' : 'fa' }));
    return V3.pinta(K, C, caras) + K.t(326, 26, v.a === 90 ? '6 caras · 12 aristas' : `doblez ${S(v.a)}°`, 's ta', 'end');
  };
  const caja2 = xpHaz('dibujo', 'Este molde es la caja de zapatos. Arrastra el doblez hasta **cerrarla** y cuenta sus caras y sus aristas.',
    { dib: pliega, v: { a: 0 }, metas: { a: 90 }, alto: 214,
      manijas: [{ k: 'a', min: 0, max: 90, paso: 15, cara: 'h', en: v => [60 + v.a * 2.4, 196], de: x => (x - 60) / 2.4 }],
      lee: v => (v.a === 90 ? '6 \\text{ caras},\\ 12 \\text{ aristas}' : `${X(v.a)}^\\circ`),
      dice: v => (v.a === 90 ? 'Cerrada: 6 caras de 4 bordes, compartidos de a dos: 12 aristas.' : 'Cada cara gira sobre la arista que la une con su vecina.') },
    'Al doblar el molde, cada arista junta dos caras: por eso 6 caras de 4 lados dan 12 aristas.');

  const ojo2 = (v, K) => {
    const O = [100, 116], H = [4, 2, 1], a = v.a * Math.PI / 180;
    let s = K.c(O[0], O[1], 64, 'fc') + K.t(O[0], O[1] - 74, 'desde arriba', 's tm');
    H.forEach((n, i) => { const y = O[1] - 30 + i * 30; s += K.r(O[0] - 12, y - 12, 24, 24, 'cu', 3) + K.t(O[0], y + 5, n, 'b'); });
    const E = [O[0] + 64 * Math.cos(a), O[1] + 64 * Math.sin(a)];
    s += K.l(E[0], E[1], O[0], O[1], 'lm d') + K.c(E[0], E[1], 8, 'fc') + K.c(E[0], E[1], 3.5, 'fk');
    // Lo que ve el ojo: cada torre corrida según cómo la mira; la de adelante tapa a las de atrás.
    const base = 196, cx = 262;
    s += K.t(cx, 40, 'lo que ve el ojo', 's tm') + K.l(cx - 64, base, cx + 64, base, 'lm');
    H.map((n, i) => ({ n, d: (i - 1) * Math.sin(a), x: (i - 1) * Math.cos(a) })).sort((p, q) => p.d - q.d)
      .forEach(o => { s += K.r(cx + o.x * 30 - 13, base - o.n * 30, 26, o.n * 30, 'fa', 0); });
    return s;
  };
  const vista2 = xpHaz('dibujo', 'Tres torres de **4**, **2** y **1** están en fila, una detrás de otra. Mueve el ojo hasta mirarlas **de frente**, a lo largo de la fila.',
    { dib: ojo2, v: { a: 0 }, metas: { a: 90 }, alto: 206,
      manijas: [{ k: 'a', min: 0, max: 180, paso: 15, cara: 'xy', en: v => [100 + 64 * Math.cos(v.a * Math.PI / 180), 116 + 64 * Math.sin(v.a * Math.PI / 180)], de: (x, y) => { const g = (Math.atan2(y - 116, x - 100) * 180 / Math.PI + 360) % 360; return g > 270 ? 0 : g > 180 ? 180 : g; } }],
      lee: v => (v.a === 90 ? '\\text{se ve una sola torre de } 4' : `${X(v.a)}^\\circ`),
      dice: v => (v.a === 90 ? 'De frente la torre de 4 tapa a las otras: se ve un solo rectángulo de 4.' : 'De lado se ven las tres; al girar, las más bajas se esconden tras la alta.') },
    'De frente se ve solo la torre más alta de cada fila: las bajas quedan tapadas, pero siguen ahí.');

  const hexa2 = (v, K) => {
    const C = [62, 56], R = 26;
    const hex = dy => Array.from({ length: 6 }, (_, i) => [C[0] + R * Math.cos(i * Math.PI / 3), C[1] + dy + R * Math.sin(i * Math.PI / 3)]);
    let s = K.p(hex(0), 'fg') + K.p(hex(104), 'fg');
    for (let i = 0; i < 6; i++) if (i < v.n) s += K.r(100 + i * 34, 72, 32, 76, 'fa', 0) + K.t(116 + i * 34, 115, i + 1, 's tc');
    return s + K.t(326, 26, `${S(v.n)} rectángulos y 2 hexágonos`, 's ta', 'end');
  };
  const prisma2 = xpHaz('dibujo', 'Desenrolla el costado de un prisma de base **hexagonal**: arrastra la tira hasta abrirlo todo y cuenta cuántos rectángulos salen.',
    { dib: hexa2, v: { n: 1 }, metas: { n: 6 }, alto: 196,
      manijas: [{ k: 'n', min: 1, max: 6, paso: 1, cara: 'h', en: v => [100 + v.n * 34, 172], de: x => (x - 100) / 34 }],
      lee: v => `${X(v.n)} \\text{ rectángulos} + 2 \\text{ hexágonos}`,
      dice: v => (v.n === 6 ? 'Un rectángulo por cada lado del hexágono: 6, más las 2 tapas.' : 'Cada lado de la base pone una cara rectangular en el costado.') },
    'El molde de un prisma lleva sus dos bases y un rectángulo por cada lado de la base.');

  const prepara2 = { ...xpMira('dibujo', 'Lo que sigue: en **Coordenadas en 3D** cada cubo de estas torres tendrá su dirección: cuánto a lo ancho, cuánto al fondo y a qué altura.',
    { dib: (v, K) => {
        const q = XPK.iso([150, 180], 22, v.x + 0.5, v.y + 0.5, v.z + 1);
        return cubos(K, [150, 180], 22, [[1, 3], [2, 1]]) + K.c(q[0], q[1], 6, 'fA') + K.t(326, 26, `(${S(v.x)}, ${S(v.y)}, ${S(v.z)})`, 's ta', 'end');
      }, v: { x: 0, y: 0, z: 0 }, alto: 206 },
    [['Esta pila del taller se puede leer con tres números por cubo.', { x: 0, y: 0, z: 0 }],
     ['Uno a lo ancho: el cubo de la derecha tiene 1 en x.', { x: 1, y: 0, z: 0 }],
     ['Otro al fondo: la fila de atrás tiene 1 en y.', { x: 1, y: 1, z: 0 }],
     ['Y la altura: el cubo de arriba de la torre alta tiene 2 en z.', { x: 1, y: 1, z: 2 }]],
    'Ancho, fondo y altura: tres números ubican cualquier cubo, y eso son las coordenadas en 3D.'), prepara: 'icf-ma-espacio-3' };

  xpCambia('icf-ma-espacio-2', {
    'Un cuerpo sólido tiene **caras**': ancha(153, 122),
    '^': conecta2,
    'Una caja de zapatos es un prisma rectangular': caja2,
    'Una columna tiene torres de 4, 2 y 1': vista2,
    'Prisma de base hexagonal': prisma2,
    '$': prepara2,
  });

  // ─────────────── Lección 3 · la sala de radar ───────────────
  const P3 = plano(-5, 5, -3, 4, 22, 170, 112);
  const conecta3 = { ...xpHaz('dibujo', 'En **El plano cartesiano** ubicaste puntos con dos números. En la sala de radar hay tres boyas: lleva la cuarta adonde cierre un **rectángulo**.',
    { dib: (v, K) => {
        const Q = [[-3, -1], [4, -1], [4, 2], [v.x, v.y]].map(([x, y]) => [P3.X(x), P3.Y(y)]);
        return P3.red(K) + K.pl([...Q, Q[0]], 'lg d') + Q.slice(0, 3).map((q, i) => punto(K, q[0], q[1], ['(−3, −1)', '(4, −1)', '(4, 2)'][i], 'fg', 's tg')).join('');
      }, v: { x: 1, y: 3 }, metas: { x: -3, y: 2 }, alto: 200,
      manijas: [{ k: ['x', 'y'], min: [-5, -3], max: [5, 4], paso: 1, cara: 'xy', en: v => [P3.X(v.x), P3.Y(v.y)], de: (x, y) => [P3.gx(x), P3.gy(y)] }],
      lee: v => `(${X(v.x)}, ${X(v.y)})`,
      dice: v => (v.x === -3 && v.y === 2 ? 'Toma la x de una boya y la y de otra: cierra el rectángulo.' : 'La boya que falta está en la misma vertical que una y en la misma horizontal que otra.') },
    'Cada punto del plano son dos números: cuánto de lado y cuánto de alto.'), conecta: 'icf-ma-potencias-3' };

  const G3 = plano(0, 7, 0, 15, 11, 90, 186);
  const escalon = xpHaz('dibujo', 'Camina de **(1, 2)** a **(6, 14)** en escalera: arrastra la esquina hasta que el camino vaya primero de lado y después solo hacia arriba.',
    { dib: (v, K) => {
        const A = [G3.X(1), G3.Y(2)], B = [G3.X(6), G3.Y(14)], E = [G3.X(v.x), G3.Y(v.y)];
        let s = G3.red(K) + K.l(A[0], A[1], B[0], B[1], 'lm d') + K.pl([A, E, B], 'la gr');
        if (v.x === 6 && v.y === 2) s += K.t(E[0] + 10, (E[1] + B[1]) / 2, '12', 'b ta', 'start') + K.t((A[0] + E[0]) / 2, A[1] + 16, '5', 'b ta') + K.t((A[0] + B[0]) / 2 - 10, (A[1] + B[1]) / 2, '13', 'b tg', 'end');
        return s + punto(K, A[0], A[1], '', 'fg') + punto(K, B[0], B[1], '', 'fg') + K.c(E[0], E[1], 4, 'fA');
      }, v: { x: 3, y: 8 }, metas: { x: 6, y: 2 }, alto: 206,
      manijas: [{ k: ['x', 'y'], min: [0, 0], max: [7, 15], paso: 1, cara: 'xy', en: v => [G3.X(v.x), G3.Y(v.y)], de: (x, y) => [G3.gx(x), G3.gy(y)] }],
      lee: v => (v.x === 6 && v.y === 2 ? '\\sqrt{5^2 + 12^2} = \\sqrt{169} = 13' : `(${X(v.x)}, ${X(v.y)})`),
      dice: v => (v.x === 6 && v.y === 2 ? '5 de lado y 12 hacia arriba: la recta es la hipotenusa, 13.' : 'Los escalones salen de restar: cuánto cambia la x y cuánto cambia la y.') },
    'La distancia entre dos puntos es la hipotenusa de la escalera: los catetos salen de restar coordenadas.');

  const G4 = plano(0, 6, 0, 6, 26, 90, 180);
  const medio3 = xpHaz('dibujo', 'Arrastra el punto al **medio** entre **(2, 1)** y **(5, 5)**: debe quedar sobre el segmento y a la misma distancia de los dos.',
    { dib: (v, K) => {
        const A = [G4.X(2), G4.Y(1)], B = [G4.X(5), G4.Y(5)], M = [G4.X(v.x), G4.Y(v.y)], dA = Math.hypot(v.x - 2, v.y - 1), dB = Math.hypot(v.x - 5, v.y - 5);
        let s = G4.red(K) + K.l(A[0], A[1], B[0], B[1], 'la');
        s += K.l(M[0], M[1], A[0], A[1], 'lg d') + K.l(M[0], M[1], B[0], B[1], 'lm d');
        return s + punto(K, A[0], A[1], '', 'fg') + punto(K, B[0], B[1], '', 'fg') + K.c(M[0], M[1], 5, 'fA') + K.t(326, 26, `${S(dA)} y ${S(dB)}`, 's ta', 'end');
      }, v: { x: 2, y: 4 }, metas: { x: 3.5, y: 3 }, alto: 200,
      manijas: [{ k: ['x', 'y'], min: [0, 0], max: [6, 6], paso: 0.5, cara: 'xy', en: v => [G4.X(v.x), G4.Y(v.y)], de: (x, y) => [G4.gx(x), G4.gy(y)] }],
      lee: v => `\\left(\\tfrac{2 + 5}{2}, \\tfrac{1 + 5}{2}\\right) \\to (${X(v.x)}, ${X(v.y)})`,
      dice: v => (v.x === 3.5 && v.y === 3 ? 'Justo en el medio: a 2.5 de cada extremo. Es el promedio de las x y de las y.' : 'El medio queda a mitad de camino en x y a mitad de camino en y.') },
    'El punto medio promedia las x y promedia las y de los extremos.');

  const D3 = { o: [150, 176], u: 13 };
  const dron = (v, K) => {
    const P = (x, y, z) => XPK.iso(D3.o, D3.u, x, y, z), L = 7, Hh = 10;
    let s = K.p([P(0, 0, 0), P(L, 0, 0), P(L, L, 0), P(0, L, 0)], 'fc');
    for (let i = 1; i < L; i++) s += K.l(...P(i, 0, 0), ...P(i, L, 0), 'lr') + K.l(...P(0, i, 0), ...P(L, i, 0), 'lr');
    const Z = P(0, 0, Hh);
    s += K.l(...P(0, 0, 0), ...Z, 'lm') + K.t(Z[0] - 8, Z[1] + 4, 'z', 's tm', 'end');
    const S0 = P(v.x, v.y, 0), D = P(v.x, v.y, v.z), O = P(0, 0, 0);
    s += K.l(S0[0], S0[1], D[0], D[1], 'lm d') + `<ellipse class="xf fM" cx="${XPK.n(S0[0])}" cy="${XPK.n(S0[1])}" rx="8" ry="3.5"/>` + K.l(O[0], O[1], D[0], D[1], 'la');
    s += K.r(D[0] - 11, D[1] - 4, 22, 8, 'fA', 4) + K.c(O[0], O[1], 4, 'fk');
    return s + K.t(326, 26, `(${S(v.x)}, ${S(v.y)}, ${S(v.z)})`, 's ta', 'end');
  };
  const dron3 = xpHaz('dibujo', 'Lleva el dron desde la esquina hasta **(2, 6, 9)**: mueve su sombra por el piso y súbelo con la otra asa.',
    { dib: dron, v: { x: 4, y: 1, z: 3 }, metas: { x: 2, y: 6, z: 9 }, alto: 214,
      manijas: [
        { k: ['x', 'y'], min: [0, 0], max: [7, 7], paso: 1, cara: 'xy', en: v => XPK.iso(D3.o, D3.u, v.x, v.y, 0), de: (sx, sy) => { const a = (sx - D3.o[0]) / (D3.u * 0.866), b = (D3.o[1] - sy) / (D3.u * 0.4); return [(a + b) / 2, (b - a) / 2]; } },
        { k: 'z', min: 1, max: 10, paso: 1, cara: 'v', en: v => XPK.iso(D3.o, D3.u, v.x, v.y, v.z), de: (sx, sy, v) => (XPK.iso(D3.o, D3.u, v.x, v.y, 0)[1] - sy) / D3.u },
      ],
      lee: v => `\\sqrt{${X(v.x * v.x)} + ${X(v.y * v.y)} + ${X(v.z * v.z)}} = \\sqrt{${X(v.x * v.x + v.y * v.y + v.z * v.z)}}`,
      dice: v => (v.x === 2 && v.y === 6 && v.z === 9 ? 'El cable mide √121 = 11: Pitágoras con tres avances.' : 'Primero la sombra en el piso, con x y y; después la altura, z.') },
    'En el espacio cada punto lleva tres números, y la distancia suma los cuadrados de los tres avances.');

  const RD = { x: 150, y: 116, u: 14 };
  const polar3 = xpHaz('dibujo', 'Gira el rayo hasta **150°** y camina **6 pasos**: mira cuánto quedó de alto y hacia qué lado.',
    { dib: (v, K) => {
        let s = '';
        for (let r = 1; r <= 7; r++) s += K.arc(RD.x, RD.y, r * RD.u, 0, 359.95, r % 2 ? 'lr' : 'lm');
        s += K.l(RD.x - 104, RD.y, RD.x + 104, RD.y, 'lm') + K.l(RD.x, RD.y - 104, RD.x, RD.y + 104, 'lm');
        const P = XPK.at(RD.x, RD.y, v.r * RD.u, v.g), y = v.r * Math.sin(v.g * Math.PI / 180), x = v.r * Math.cos(v.g * Math.PI / 180);
        s += K.l(RD.x, RD.y, P[0], P[1], 'la gr') + K.l(P[0], P[1], P[0], RD.y, 'lg d') + (v.g ? K.arc(RD.x, RD.y, 20, 0, v.g, 'la') : '');
        return s + K.c(P[0], P[1], 5, 'fA') + K.t(330, 26, `alto ${S(y)}`, 's ta', 'end') + K.t(330, 44, x < -1e-9 ? 'a la izquierda' : x > 1e-9 ? 'a la derecha' : 'sobre el eje', 's tm', 'end');
      }, v: { g: 60, r: 3 }, metas: { g: 150, r: 6 }, alto: 232,
      manijas: [
        { k: 'g', min: 0, max: 345, paso: 15, cara: 'xy', en: v => XPK.at(RD.x, RD.y, 112, v.g), de: (x, y) => ang(x, y, RD.x, RD.y) },
        { k: 'r', min: 1, max: 7, paso: 1, r: 11, en: v => XPK.at(RD.x, RD.y, v.r * RD.u, v.g), de: (x, y, v) => { const a = v.g * Math.PI / 180; return ((x - RD.x) * Math.cos(a) - (y - RD.y) * Math.sin(a)) / RD.u; } },
      ],
      lee: v => `y = ${X(v.r)} \\cdot \\operatorname{sen} ${X(v.g)}^\\circ = ${X(v.r * Math.sin(v.g * Math.PI / 180))}`,
      dice: v => (v.g === 150 && v.r === 6 ? 'A 150° la altura es la mitad de los pasos, 3, y queda a la izquierda.' : 'El giro dice hacia dónde mirar; los pasos, cuánto caminar.') },
    'En polares se gira y luego se camina; la altura que se alcanza sale del seno del giro.');

  const onda = (v, K) => {
    const O = [70, 104], R = 44, P = XPK.at(O[0], O[1], R, v.g), pts = [];
    let s = K.arc(O[0], O[1], R, 0, 359.95, 'lm') + K.l(O[0], O[1], P[0], P[1], 'la') + K.c(P[0], P[1], 5, 'fA');
    for (let g = 0; g <= v.g + 0.01; g += 5) pts.push([130 + g * 0.55, O[1] - R * Math.sin(g * Math.PI / 180)]);
    s += K.l(130, O[1], 330, O[1], 'lm') + (pts.length > 1 ? K.pl(pts, 'la gr') : '');
    const F = [130 + v.g * 0.55, O[1] - R * Math.sin(v.g * Math.PI / 180)];
    return s + K.l(P[0], P[1], F[0], F[1], 'lg d') + K.c(F[0], F[1], 4, 'fG');
  };
  const prepara3 = { ...xpMira('dibujo', 'Lo que sigue: en **Trigonométricas** este mismo giro del radar se vuelve una onda: mientras el punto da vueltas, su altura sube y baja.',
    { dib: onda, v: { g: 0 }, alto: 200 },
    [['El punto del radar empieza sin girar: altura cero.', { g: 0 }],
     ['A los 90° llega a lo más alto del círculo.', { g: 90 }],
     ['A los 180° vuelve a la altura cero, del otro lado.', { g: 180 }],
     ['Al completar la vuelta, su altura dibujó una onda que se repite.', { g: 360 }]],
    'La altura de un punto que gira sube y baja una y otra vez: esa es la idea del seno.'), prepara: 'icf-ma-curvas-3' };

  xpCambia('icf-ma-espacio-3', {
    '^': conecta3,
    'De (1, 2) a (6, 14)': escalon,
    'De (2, 1) a (5, 5)': medio3,
    'De (0, 0, 0) a (2, 6, 9)': dron3,
    'Un punto está a 6 pasos a 150°': polar3,
    '$': prepara3,
  });
})();
;
//#archivo js/explora-ma-curvas.js
// Preicfes · Matemáticas · mundo icf-ma-curvas: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Cada lección tiene su puesta en escena: el campo de tiro (la muestra), el laboratorio de cultivos, la feria y el puerto, y la
// mesa de recortes. Los números de aquí no salen en los ejercicios de la lección.
{
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const curva = (K, f, X, Y, a, b, cls = 'la gr', lo = -1e9, hi = 1e9, n = 60) => (b - a < 1e-6 ? '' : K.pl(Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [X(x), Y(lim(f(x), lo, hi))]; }), cls));
  const ejes = (K, X, Y, x0, x1, y0, y1) => {
    let h = '';
    for (let x = Math.ceil(x0); x <= x1; x++) h += K.l(X(x), Y(y0), X(x), Y(y1), x ? 'lr' : 'lm');
    for (let y = Math.ceil(y0); y <= y1; y++) h += K.l(X(x0), Y(y), X(x1), Y(y), y ? 'lr' : 'lm');
    return h;
  };
  const grados = (x, y, cx, cy) => (Math.atan2(cy - y, x - cx) * 180 / Math.PI + 360) % 360;
  const sen = g => Math.sin(g * Math.PI / 180);

  // ================================================================================== lección 1: el campo de tiro (la muestra)
  // Recta frente a parábola: los escalones de la recta son iguales; los de x², no (pero sus diferencias sí).
  const escalones = (v, K) => {
    const X = x => 40 + x * 62, Y = y => 196 - y * 10;
    let h = ejes(K, X, Y, 0, 4.6, 0, 17) + K.t(X(4.6), Y(0) + 16, 'x', 's tm');
    for (let x = 0; x <= 4; x++) h += K.t(X(x), Y(0) + 16, x, 's tm');
    h += K.f(v.r, curva(K, x => 2 * x, X, Y, 0, 4.4, 'lg gr') + K.t(X(4.4) - 4, Y(8.8) + 16, 'y = 2x', 's tg', 'end'));
    for (let x = 0; x < 4; x++) h += K.f(v.r, K.l(X(x), Y(2 * x), X(x + 1), Y(2 * x), 'lg d') + K.l(X(x + 1), Y(2 * x), X(x + 1), Y(2 * x + 2), 'lg') + K.t(X(x + 1) + 6, Y(2 * x + 1) + 4, '+2', 's tg', 'start'));
    h += K.f(v.p, curva(K, x => x * x, X, Y, 0, 4.1, 'la gr') + K.t(X(4.1) - 6, Y(16.8), 'y = x²', 's ta', 'end'));
    for (let x = 0; x < 4; x++) h += K.f(v.p, K.l(X(x), Y(x * x), X(x + 1), Y(x * x), 'la d') + K.l(X(x + 1), Y(x * x), X(x + 1), Y((x + 1) ** 2), 'la') + K.t(X(x + 1) - 6, Y(x * x + x + 0.5) + 4, `+${2 * x + 1}`, 's ta', 'end'));
    h += K.f(v.d, K.r(60, 18, 170, 26, 'fc', 6) + K.t(145, 36, '1, 3, 5, 7: crecen de 2 en 2', 's ta'));
    return h + K.f(v.c, K.t(145, 62, 'la pendiente cambia', 's to'));
  };
  // El vértice de una parábola que abre hacia arriba: debajo de él no hay nada; su sombra en el eje y es el rango.
  const sombraRango = (v, K) => {
    const X = x => 70 + x * 46, Y = y => 196 - y * 16, f = x => (x - 2) ** 2 + 1;
    let h = ejes(K, X, Y, -1, 5.5, 0, 10.5);
    h += curva(K, f, X, Y, -1, 5, 'la gr', 0, 10.5) + K.f(v.v, K.c(X(2), Y(1), 6, 'fA') + K.t(X(2) + 10, Y(1) + 16, 'vértice (2, 1)', 's ta', 'start'));
    h += K.f(v.p, K.l(X(-1), Y(1), X(5.5), Y(1), 'lf d') + K.t(X(5.5), Y(1) - 6, 'nunca baja de 1', 's tf', 'end'));
    h += K.f(v.s, K.r(X(0) - 5, Y(10.5), 10, Y(1) - Y(10.5), 'fg', 3) + K.t(X(0) - 10, Y(6), 'rango', 's tg', 'end'));
    return h + K.f(v.y, K.t(X(0) - 10, Y(1) + 4, 'desde 1', 's tg', 'end'));
  };
  xpCambia('icf-ma-curvas-1', {
    '^': { ...xpMira('dibujo', 'Viene de la recta: allí cada paso de x subía lo mismo. En la parábola los escalones crecen, y por eso la línea se curva.', { dib: escalones, v: { r: 0, p: 0, d: 0, c: 0 }, alto: 214 }, [
      ['En la recta y = 2x, cada paso a la derecha sube lo mismo: dos.', { r: 1 }],
      ['En y = x² los escalones crecen: uno, tres, cinco, siete.', { p: 1 }],
      ['Lo que sí se repite es cuánto crecen: de dos en dos.', { d: 1 }],
      ['Por eso la parábola se curva: su pendiente cambia en cada paso.', { c: 1 }],
    ], 'La recta sube lo mismo en cada paso; la parábola, cada vez más.'), conecta: 'icf-ma-lineal-1' },
    '$': { ...xpMira('dibujo', 'Lo que viene: el vértice dice dónde empieza el rango. Si la parábola abre hacia arriba, nunca baja de su vértice.', { dib: sombraRango, v: { v: 0, p: 0, s: 0, y: 0 }, alto: 214 }, [
      ['Esta parábola abre hacia arriba y su vértice está en dos, uno.', { v: 1 }],
      ['Por debajo de la altura del vértice no hay ningún punto de la curva.', { p: 1 }],
      ['Su sombra sobre el eje y es el rango: todas las alturas que alcanza.', { s: 1 }],
      ['El rango empieza en uno, la altura del vértice, y sigue hacia arriba.', { y: 1 }],
    ], 'El vértice marca dónde empieza (o termina) el rango.'), prepara: 'icf-ma-curvas-4' },
  });

  // ================================================================================== lección 2: el laboratorio de cultivos
  // El interés compuesto de la lección de finanzas: 1 000 al 50 % anual.
  const ahorro = (v, K) => {
    const X = n => 44 + n * 42, Y = q => 170 - q * 0.012;
    let h = K.l(24, 170, 320, 170, 'lm gr') + K.l(24, Y(4000), 320, Y(4000), 'lg d') + K.t(320, Y(4000) - 6, '4 000', 's tg', 'end');
    for (let n = 0; n <= 6; n++) {
      const q = 1000 * 1.5 ** n;
      h += K.t(X(n), 186, `año ${n}`, 's tm');
      if (n <= v.n) h += K.r(X(n) - 14, Y(q), 28, 170 - Y(q), q > 4000 ? 'fo' : 'fa', 3) + K.t(X(n), Y(q) - 6, mil(q), 's ta');
    }
    return h + K.t(90, 20, '× 1.5 cada año', 's tm');
  };
  // La potencia como torre de factores.
  const torre = (v, K) => {
    let h = K.t(170, 28, `3 multiplicado ${v.e} ${v.e === 1 ? 'vez' : 'veces'}`, 's tm');
    for (let i = 0; i < v.e; i++) h += K.r(28 + i * 40, 46, 32, 32, 'fa', 6) + K.t(44 + i * 40, 68, '3', 'b') + (i ? K.t(24 + i * 40, 68, '·', 's tm') : '');
    if (!v.e) h += K.t(170, 68, 'ningún factor: vale 1', 's tm');
    return h + K.t(170, 116, `= ${mil(3 ** v.e)}`, 'b ta') + K.l(40, 150, 292, 150, 'lm gr');
  };
  // y = 5 · 3ˣ con barras en x = 0, 1, 2.
  const barras3 = (v, K) => {
    const Y = y => 176 - y * 2.8;
    let h = K.l(30, 176, 310, 176, 'lm gr');
    for (let y = 10; y <= 50; y += 10) h += K.l(30, Y(y), 310, Y(y), 'lr') + K.t(26, Y(y) + 4, y, 's tm', 'end');
    [[80, v.a, 'x = 0'], [240, v.b, 'x = 2']].forEach(([x, y, et]) => { h += K.r(x - 18, Y(y), 36, 176 - Y(y), 'fa', 3) + K.t(x, 194, et, 's tm') + K.t(x + 24, Y(y) + 4, N(y), 's ta', 'start'); });
    h += K.r(142, Y(15), 36, 176 - Y(15), 'fn d', 3) + K.t(160, 194, 'x = 1', 's tm') + K.t(160, Y(15) - 8, '?', 's tm');
    return h + K.ar(104, 22, 136, 22, 'lm') + K.t(120, 14, '× 3', 's tm') + K.ar(184, 22, 216, 22, 'lm') + K.t(200, 14, '× 3', 's tm');
  };
  // La regla logarítmica: cada salto multiplica por 10.
  const reglaLog = (v, K) => {
    const X = n => 34 + n * 38;
    let h = K.l(X(0), 120, X(7), 120, 'lm gr');
    for (let n = 0; n <= 7; n++) h += K.l(X(n), 112, X(n), 128, 'lm') + K.t(X(n), 148, n < 4 ? mil(10 ** n) : `10<tspan dy="-6" font-size="10">${n}</tspan>`, 's tm');
    for (let n = 0; n < v.n; n++) h += K.arc((X(n) + X(n + 1)) / 2, 120, 19, 0, 180, 'la') + K.t((X(n) + X(n + 1)) / 2, 92, '×10', 's ta');
    return h + K.t(170, 40, `${v.n} ${v.n === 1 ? 'salto' : 'saltos'}: ${mil(10 ** v.n)}`, 'b ta');
  };
  // Lo que viene: gráficas de datos donde se reconoce el crecimiento.
  const datos = (v, K) => {
    const X = d => 46 + d * 46, Y = y => 180 - y * 1.5;
    let h = K.l(30, 180, 320, 180, 'lm gr') + K.l(30, 180, 30, 20, 'lm');
    for (let d = 0; d <= 5; d++) h += K.t(X(d), 196, `día ${d}`, 's tm');
    h += K.f(v.m, [3, 6, 12, 24, 48, 96].map((y, d) => K.r(X(d) - 13, Y(y), 26, 180 - Y(y), 'fa', 2)).join(''));
    h += K.f(v.l, K.pl([0, 1, 2, 3, 4, 5].map(d => [X(d), Y(10 + 14 * d)]), 'lg gr') + K.t(X(5) + 6, Y(80) + 4, '+14', 's tg', 'start'));
    h += K.f(v.e, K.pl([0, 1, 2, 3, 4, 5].map(d => [X(d), Y(3 * 2 ** d)]), 'lo gr') + K.t(X(5) - 20, Y(96) - 6, '×2', 's to', 'end'));
    return h + K.f(v.s, K.t(130, 30, 'despacio… y de pronto se dispara', 's ta'));
  };
  SIM.modelos['cv-baja'] = {
    alto: 150, v: { t: 0 },
    mandos: { t: { min: 0, max: 12, paso: 1, et: 'Horas' } },
    calc: v => ({ q: 60 * 0.75 ** v.t }),
    dib(v, K, c) {
      const X = t => 34 + t * 23, Y = q => 128 - q * 1.7;
      let h = K.l(30, 128, 318, 128, 'lm gr') + K.t(318, 144, 'h', 's tm', 'end') + K.t(26, 132, '0', 's tm', 'end') + K.t(26, Y(60) + 4, '60', 's tm', 'end');
      for (let t = 0; t <= 12; t += 2) h += K.l(X(t), 125, X(t), 131, 'lm');
      h += curva(K, t => 60 * 0.75 ** t, X, Y, 0, Math.max(0.01, v.t), 'la gr');
      for (let t = 0; t <= v.t; t++) h += K.c(X(t), Y(60 * 0.75 ** t), 3, 'fA');
      return h + K.t(Math.min(300, X(v.t) + 6), Math.max(14, Y(c.q) - 10), `${N(c.q)} mg`, 's ta', 'start');
    },
    lee: (v, c) => `$60 \\cdot 0.75^{${v.t}} = ${simX(c.q)}\\ \\text{mg}$`,
    dice: (v, c) => (v.t ? `Quedan ${N(c.q)} mg: cada hora queda el 75 % de lo que había.` : 'Al empezar hay 60 mg en la sangre.'),
  };
  xpCambia('icf-ma-curvas-2', {
    '^': { ...xpHaz('dibujo', 'Viene del interés compuesto: 1 000 pesos al 50 % anual se multiplican por 1.5 cada año. Lleva el reloj al primer año en que pasan de 4 000.', { dib: ahorro, v: { n: 1 }, metas: { n: 4 }, alto: 204,
      manijas: [{ k: 'n', min: 0, max: 6, paso: 1, cara: 'h', en: v => [44 + v.n * 42, 192], de: x => (x - 44) / 42 }],
      lee: v => `$1000 \\cdot 1.5^{${v.n}} = ${mil(1000 * 1.5 ** v.n)}$`, dice: () => 'Cada año se multiplica lo que ya había, no lo del principio.' }, 'Multiplicar cada vez por lo mismo es una exponencial: eso era el interés compuesto.'), conecta: 'icf-ma-finanzas-1' },
    'Pon el valor de $5^3$': xpHaz('dibujo', 'Arrastra el exponente hasta que la base 3, multiplicada por sí misma, dé **243**.', { dib: torre, v: { e: 2 }, metas: { e: 5 }, alto: 170,
      manijas: [{ k: 'e', min: 0, max: 7, paso: 1, cara: 'h', en: v => [40 + v.e * 36, 150], de: x => (x - 40) / 36 }],
      lee: v => `$3^{${v.e}} = ${mil(3 ** v.e)}$`, dice: () => 'Cada factor más multiplica por 3 lo que había.' }, 'El exponente cuenta cuántas veces se multiplica la base.'),
    'y = 5 · 3ˣ. Pon': xpHaz('dibujo', 'y = 5 · 3ˣ: se empieza en 5 y cada paso multiplica por 3. Sube las barras de x = 0 y x = 2 a su altura.', { dib: barras3, v: { a: 20, b: 20 }, metas: { a: 5, b: 45 }, alto: 204,
      manijas: [{ k: 'a', min: 0, max: 50, paso: 5, cara: 'v', en: v => [80, 176 - v.a * 2.8], de: (x, y) => (176 - y) / 2.8 }, { k: 'b', min: 0, max: 50, paso: 5, cara: 'v', en: v => [240, 176 - v.b * 2.8], de: (x, y) => (176 - y) / 2.8 }],
      lee: v => `x = 0: $${v.a}$ · x = 2: $${v.b}$`, dice: () => 'En x = 0 la potencia vale 1; en x = 2 se multiplica dos veces.' }, '$5 \\cdot 3^0 = 5$ y $5 \\cdot 3^2 = 45$: el 5 es donde empieza.'),
    'Cada año se pierde el 25 %': simHaz('cv-baja', 'Un medicamento de **60 mg**: cada hora queda el 75 % de lo que había. Predice y lleva el tiempo a **12 horas**.', { v: { t: 0 }, hasta: (c, v) => v.t === 12, sol: { t: 12 },
      predice: { q: '¿Qué pasa con el medicamento si pasan muchas horas?', ops: ['Llega a 0 mg', 'Se acerca a 0 sin llegar', 'Vuelve a subir'], bien: 1, porque: 'Cada hora queda el 75 % de lo que había: es cada vez menos, pero nunca 0.' } },
      'Con base entre 0 y 1 la exponencial baja cada vez más despacio, sin llegar a 0.'),
    'Pon log₂ 64': xpHaz('dibujo', 'En una regla logarítmica cada salto multiplica por 10. Lleva la marca a 100 000: los saltos que diste son log₁₀ 100 000.', { dib: reglaLog, v: { n: 1 }, metas: { n: 5 }, alto: 170,
      manijas: [{ k: 'n', min: 0, max: 7, paso: 1, cara: 'h', en: v => [34 + v.n * 38, 120], de: x => (x - 34) / 38 }],
      lee: v => `$10^{${v.n}} = ${mil(10 ** v.n)}$`, dice: () => 'Cuenta los ceros: cada salto añade uno.' }, '$\\log_{10} 100\\,000 = 5$: el logaritmo cuenta los saltos.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: en las gráficas de datos verás este crecimiento. Lo que se duplica no sube en escalera: empieza despacio y se dispara.', { dib: datos, v: { m: 0, l: 0, e: 0, s: 0 }, alto: 206 }, [
      ['Una gráfica de barras de un cultivo, día por día: barras que se duplican.', { m: 1 }],
      ['Lo que suma lo mismo cada día dibuja una línea recta.', { l: 1 }],
      ['Lo que se duplica empieza por debajo y después la pasa.', { e: 1 }],
      ['Así se reconoce una exponencial en los datos, sin hacer la cuenta.', { s: 1 }],
    ], 'En una gráfica de datos, lo exponencial empieza despacio y se dispara.'), prepara: 'icf-ma-frecuencias-2' },
  });

  // ================================================================================== lección 3: la feria y el puerto
  // Razón trigonométrica: con un radio de 6, la altura sobre el centro es 6 · sen θ.
  const radio6 = (v, K) => {
    const cx = 110, cy = 170, R = 120, [x, y] = K.at(cx, cy, R, v.g);
    let h = K.l(cx - 10, cy, cx + R + 20, cy, 'lm') + K.arc(cx, cy, R, 0, 90, 'lr d');
    h += K.p([[cx, cy], [x, y], [x, cy]], 'fg') + K.l(cx, cy, x, y, 'la gr') + K.l(x, y, x, cy, 'lo gr') + K.arc(cx, cy, 26, 0, v.g, 'la');
    h += K.t(cx + 34, cy - 8, `${v.g}°`, 's ta', 'start') + K.t((cx + x) / 2 - 8, (cy + y) / 2 - 6, '6', 's ta', 'end');
    return h + K.t(Math.min(300, x + 10), (y + cy) / 2 + 4, N(6 * sen(v.g)), 's to', 'start');
  };
  // Noria de radio 6 con centro a 7 m.
  const noria6 = (v, K) => {
    const cx = 130, cy = 104, R = 72, u = 12, Y = hh => 188 - hh * u, [x, y] = K.at(cx, cy, R, v.g);
    let h = K.r(0, 188, 340, 12, 'su sn', 0) + `<circle class="xl lm" cx="${cx}" cy="${cy}" r="${R}"/>` + K.l(cx - 16, 188, cx, cy, 'lm') + K.l(cx + 16, 188, cx, cy, 'lm');
    for (let i = 0; i < 8; i++) { const [a, b] = K.at(cx, cy, R, i * 45); h += K.l(cx, cy, a, b, 'lr'); }
    h += K.l(270, Y(0), 270, Y(14), 'lm');
    for (let hh = 0; hh <= 14; hh += 2) h += K.l(266, Y(hh), 274, Y(hh), 'lm') + K.t(280, Y(hh) + 4, hh, 's tm', 'start');
    return h + K.l(x, y, 270, y, 'lr d') + K.c(270, y, 3.5, 'fA') + K.t(130, 18, `${N(7 + 6 * sen(v.g))} m del suelo`, 's ta');
  };
  // Una luz que sube y baja con periodo 5; la llave mide desde la cresta de los 2 s.
  const llave = (v, K) => {
    const X = t => 24 + t * 24, Y = b => 104 - b * 46, f = t => Math.cos(2 * Math.PI * (t - 2) / 5);
    let h = K.l(X(0), 160, X(12), 160, 'lm gr');
    for (let t = 0; t <= 12; t++) h += K.l(X(t), 157, X(t), 163, 'lm') + (t % 2 ? '' : K.t(X(t), 178, `${t} s`, 's tm'));
    h += curva(K, f, X, Y, 0, 12, 'la gr', -1, 1, 120) + K.c(X(2), Y(1), 5, 'fA');
    return h + K.cota(X(2), 30, X(v.x), 30, `${v.x - 2} s`, 'ta') + K.l(X(v.x), 36, X(v.x), 160, 'lf d');
  };
  // Una boya entre 3 y 9 m que sale del centro subiendo: la curva pasa por la cresta que se arrastra.
  const boya = (v, K) => {
    const X = t => 30 + t * 22, Y = hh => 184 - hh * 13, A = v.hy - 6, q = Math.max(0.5, v.tx);
    let h = '';
    for (let hh = 0; hh <= 12; hh += 3) h += K.l(X(0), Y(hh), X(12), Y(hh), hh ? 'lr' : 'lm') + K.t(X(0) - 6, Y(hh) + 4, hh, 's tm', 'end');
    for (let t = 0; t <= 12; t += 3) h += K.t(X(t), Y(0) + 16, `${t} s`, 's tm');
    h += K.l(X(0), Y(3), X(12), Y(3), 'lg d') + K.l(X(0), Y(9), X(12), Y(9), 'lg d') + K.t(X(12) + 4, Y(9) + 4, '9', 's tg', 'start') + K.t(X(12) + 4, Y(3) + 4, '3', 's tg', 'start');
    return h + curva(K, t => 6 + A * Math.sin(Math.PI * t / (2 * q)), X, Y, 0, 12, 'la gr', 0, 12.5, 120) + K.c(X(0), Y(6), 4, 'fA');
  };
  // El resorte: y = 9 + 4 sen(…). Dos líneas para su punto más alto y el más bajo.
  const resorte = (v, K) => {
    const Y = y => 196 - y * 10.5;
    let h = K.l(60, Y(0), 60, Y(16), 'lm');
    for (let y = 0; y <= 16; y += 2) h += K.l(56, Y(y), 64, Y(y), 'lm') + K.t(50, Y(y) + 4, y, 's tm', 'end');
    const top = Y(16) + 4, bot = Y(9) - 6, pts = [];
    for (let i = 0; i <= 12; i++) pts.push([i % 2 ? 150 : 170, top + i * (bot - top) / 12]);
    h += K.r(130, top - 6, 60, 6, 'fz', 2) + K.pl(pts, 'lm') + K.r(146, bot, 28, 16, 'fA', 3);
    h += K.l(60, Y(9), 300, Y(9), 'lr d') + K.t(110, Y(9) - 6, 'centro', 's tm');
    return h + [[v.a, 'alto'], [v.b, 'bajo']].map(([y, et]) => K.l(60, Y(y), 300, Y(y), 'la gr') + K.t(300, Y(y) - 6, `${et}: ${y}`, 's ta', 'end')).join('');
  };
  // Lo que viene: el rango de una onda.
  const rangoOnda = (v, K) => {
    const X = t => 70 + t * 20, Y = y => 190 - y * 10, f = t => 9 + 5 * Math.sin(t * Math.PI / 3);
    let h = K.l(X(0), Y(0), X(12), Y(0), 'lm gr') + K.l(X(0), Y(0), X(0), Y(16), 'lm');
    h += curva(K, f, X, Y, 0, 12, 'la gr', -1e9, 1e9, 120);
    h += K.f(v.m, K.l(X(0), Y(14), X(12), Y(14), 'lg d') + K.t(X(0) - 6, Y(14) + 4, '14', 's tg', 'end') + K.l(X(0), Y(4), X(12), Y(4), 'lg d') + K.t(X(0) - 6, Y(4) + 4, '4', 's tg', 'end'));
    return h + K.f(v.s, K.r(X(0) - 40, Y(14), 10, Y(4) - Y(14), 'fg', 3) + K.t(X(0) - 44, Y(9) + 4, 'rango', 's tg', 'end')) + K.f(v.y, K.t(200, 22, 'rango: de 4 a 14', 's ta'));
  };
  SIM.modelos['cv-onda'] = {
    alto: 150, v: { m: 6, a: 2 },
    mandos: { m: { min: 0, max: 24, paso: 1, et: 'Línea media' }, a: { min: 0, max: 12, paso: 1, et: 'Amplitud' } },
    calc: v => ({ lo: v.m - v.a, hi: v.m + v.a }),
    dib(v, K, c) {
      const X = t => 40 + t * 23, Y = y => 136 - lim(y, -2, 25) * 5;
      let h = K.l(X(0), Y(0), X(12), Y(0), 'lm');
      h += K.l(X(0), Y(4), X(12), Y(4), 'lg d') + K.l(X(0), Y(20), X(12), Y(20), 'lg d') + K.t(X(0) - 6, Y(4) + 4, '4', 's tg', 'end') + K.t(X(0) - 6, Y(20) + 4, '20', 's tg', 'end');
      h += K.l(X(0), Y(v.m), X(12), Y(v.m), 'lr d') + curva(K, t => v.m + v.a * Math.sin(t * Math.PI / 3), X, Y, 0, 12, 'la gr', -2, 25, 96);
      return h + K.t(X(12), 14, `tu onda: de ${N(c.lo)} a ${N(c.hi)}`, 's ta', 'end');
    },
    lee: (v, c) => `$${v.m} - ${v.a} = ${simX(c.lo)} \\qquad ${v.m} + ${v.a} = ${simX(c.hi)}$`,
    dice: (v, c) => (c.lo === 4 && c.hi === 20 ? 'Tu onda va justo de 4 a 20.' : `Tu onda va de ${N(c.lo)} a ${N(c.hi)}; la gris, de 4 a 20.`),
  };
  xpCambia('icf-ma-curvas-3', {
    '^': { ...xpHaz('dibujo', 'Viene de las razones del triángulo: con un radio de 6, la altura sobre el centro es 6 · sen θ. Gira el radio hasta que esa altura sea 3.', { dib: radio6, v: { g: 75 }, metas: { g: 30 }, alto: 186,
      manijas: [{ k: 'g', min: 0, max: 90, paso: 15, cara: 'xy', en: v => XPK.at(110, 170, 120, v.g), de: (x, y) => grados(x, y, 110, 170) }],
      lee: v => `$6 \\operatorname{sen} ${v.g}° = ${N(6 * sen(v.g))}$`, dice: () => 'La altura es el cateto opuesto: hipotenusa por seno.' }, 'Seno = cateto opuesto ÷ hipotenusa: en una rueda, la altura de la cabina sobre el centro.'), conecta: 'icf-ma-forma-4' },
    'Una rueda tiene radio 8 m': xpHaz('dibujo', 'Una noria de radio 6 m tiene su centro a 7 m del suelo. Lleva la cabina al lugar donde está a 1 m del suelo.', { dib: noria6, v: { g: 0 }, metas: { g: 270 }, alto: 204,
      manijas: [{ k: 'g', min: 0, max: 345, paso: 15, cara: 'xy', en: v => XPK.at(130, 104, 72, v.g), de: (x, y) => grados(x, y, 130, 104) }],
      lee: v => `$7 + 6 \\operatorname{sen} ${v.g}° = ${N(7 + 6 * sen(v.g))}$`, dice: () => 'Lo más bajo de la rueda es el centro menos el radio.' }, 'Cada vuelta la cabina repite las mismas alturas: de 1 m a 13 m, y otra vez.'),
    'Un péndulo hace 10 idas': xpHaz('dibujo', 'Una luz sube y baja de brillo. Arrastra el final de la llave, que sale de la cresta de los 2 s, hasta la cresta siguiente: eso mide el periodo.', { dib: llave, v: { x: 4 }, metas: { x: 7 }, alto: 190,
      manijas: [{ k: 'x', min: 3, max: 12, paso: 1, cara: 'h', en: v => [24 + v.x * 24, 160], de: x => (x - 24) / 24 }],
      lee: v => `la llave mide $${v.x - 2}$ s`, dice: () => 'De una cresta a la siguiente, sin saltarse ninguna.' }, 'El periodo se mide de una cresta a la siguiente: aquí, 5 s.'),
    'Una onda va de 5 a 25': simHaz('cv-onda', 'Una onda va de **4** a **20**. Predice su amplitud y luego mueve la línea media y la amplitud hasta cubrirla.', { v: { m: 6, a: 2 }, hasta: (c, v) => v.m === 12 && v.a === 8, sol: { m: 12, a: 8 },
      predice: { q: 'Si una onda va de 4 a 20, ¿cuál es su amplitud?', ops: ['16', '8', '12'], bien: 1, porque: 'La amplitud va del centro, 12, a la cresta, 20: es 8, la mitad de 16.' } },
      'La línea media está en la mitad; la amplitud va de ella a la cresta, la mitad del recorrido.'),
    'Una boya sube y baja entre 2 m y 8 m': xpHaz('dibujo', 'Una boya va entre 3 m y 9 m, sale del centro subiendo y tarda 12 s en cada oscilación. Arrastra su primera cresta.', { dib: boya, v: { tx: 6, hy: 8 }, metas: { tx: 3, hy: 9 }, alto: 206,
      manijas: [{ k: ['tx', 'hy'], min: [1, 7], max: [12, 12], paso: [1, 1], cara: 'xy', en: v => [30 + v.tx * 22, 184 - v.hy * 13], de: (x, y) => [(x - 30) / 22, (184 - y) / 13] }],
      lee: v => `cresta a los $${v.tx}$ s, a $${v.hy}$ m`, dice: () => 'Del centro a la cresta hay un cuarto de oscilación.' }, 'La cresta está a una amplitud sobre el centro y a un cuarto de periodo de la salida.'),
    'Un resorte: y = 8 + 3 sen': xpHaz('dibujo', 'Un resorte oscila según y = 9 + 4 sen(…), en cm. Arrastra la línea de su punto más alto y la de su punto más bajo.', { dib: resorte, v: { a: 10, b: 8 }, metas: { a: 13, b: 5 }, alto: 210,
      manijas: [{ k: 'a', min: 0, max: 16, paso: 1, cara: 'v', en: v => [250, 196 - v.a * 10.5], de: (x, y) => (196 - y) / 10.5, limita: v => v.a > v.b }, { k: 'b', min: 0, max: 16, paso: 1, cara: 'v', en: v => [210, 196 - v.b * 10.5], de: (x, y) => (196 - y) / 10.5, limita: v => v.a > v.b }],
      lee: v => `alto $${v.a}$ · bajo $${v.b}$`, dice: () => 'El seno va de −1 a 1: suma y resta la amplitud al centro.' }, '$9 + 4 = 13$ y $9 - 4 = 5$.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: el rango de una onda es todo lo que hay entre su mínimo y su máximo. En la próxima lección lo leerás en cualquier gráfica.', { dib: rangoOnda, v: { m: 0, s: 0, y: 0 }, alto: 206 }, [
      ['Esta onda sube y baja sin parar, siempre entre las mismas alturas.', {}],
      ['Su punto más alto está en catorce y el más bajo en cuatro.', { m: 1 }],
      ['Su sombra sobre el eje vertical es su rango.', { s: 1 }],
      ['El rango va de cuatro a catorce: la amplitud es la mitad de ese tramo.', { y: 1 }],
    ], 'El rango de una onda va de su mínimo a su máximo.'), prepara: 'icf-ma-curvas-4' },
  });

  // ================================================================================== lección 4: la mesa de recortes
  // La parábola de la lección 1: y = (x − 3)² − 2 y un piso que se baja hasta su punto más bajo.
  const piso = (v, K) => {
    const X = x => 40 + x * 42, Y = y => 170 - y * 12, f = x => (x - 3) ** 2 - 2;
    let h = ejes(K, X, Y, 0, 6.5, -4, 8);
    for (let x = 1; x <= 6; x++) h += K.t(X(x), Y(0) + 15, x, 's tm');
    for (let y = -4; y <= 8; y += 2) if (y) h += K.t(X(0) - 6, Y(y) + 4, N(y), 's tm', 'end');
    h += curva(K, f, X, Y, 0.2, 5.8, 'la gr');
    return h + K.r(X(0), Y(v.k), X(6.5) - X(0), Y(-4) - Y(v.k) + 2, 'fz', 0) + K.l(X(0), Y(v.k), X(6.5), Y(v.k), 'lf gr') + K.t(X(6.5) - 30, Y(v.k) - 6, `piso: ${N(v.k)}`, 's tf', 'end');
  };
  // La regla «el triple más dos»: entran 1 y 3.
  const triple = (v, K) => {
    const X = x => 60 + x * 55, Y = y => 190 - y * 11;
    let h = K.l(X(0), Y(0), X(4.4), Y(0), 'lm gr') + K.l(X(0), Y(0), X(0), Y(15), 'lm');
    for (let x = 0; x <= 4; x++) h += K.t(X(x), Y(0) + 16, x, 's tm');
    for (let y = 2; y <= 14; y += 2) h += K.l(X(0) - 3, Y(y), X(4.4), Y(y), 'lr') + K.t(X(0) - 8, Y(y) + 4, y, 's tm', 'end');
    h += K.r(250, 14, 84, 40, 'fc', 8) + K.t(292, 30, 'entra x', 's tm') + K.t(292, 46, 'sale 3x + 2', 's tm');
    return h + [[1, v.a], [3, v.b]].map(([x, y]) => K.l(X(x), Y(0), X(x), Y(y), 'la d') + K.t(X(x) + 16, Y(y) + 4, y, 's ta', 'start')).join('');
  };
  // 12 ÷ (x − 3): una ficha recorre la recta y la máquina dice qué sale.
  const hueco = (v, K) => {
    const X = x => 40 + (x + 3) * 26, d = v.h - 3;
    let h = K.l(X(-3), 150, X(7), 150, 'lm gr');
    for (let x = -3; x <= 7; x++) h += K.l(X(x), 146, X(x), 154, 'lm') + K.t(X(x), 172, N(x), 's tm');
    h += K.r(90, 24, 160, 54, 'fc', 10) + K.t(170, 46, '12 ÷ (x − 3)', 's tm');
    return h + K.t(170, 68, d ? `= 12 ÷ ${N(d)} = ${N(12 / d)}` : '÷ 0: no se puede', d ? 's ta' : 's tf') + K.l(X(v.h), 128, 170, 82, 'lr d');
  };
  // y = 2x − 6: dos puntos en los ejes; la recta se arma con ellos.
  const cortes = (v, K) => {
    const X = x => 120 + x * 25, Y = y => 110 - y * 12;
    let h = ejes(K, X, Y, -2, 7, -8, 4);
    for (let x = -2; x <= 6; x += 2) if (x) h += K.t(X(x), Y(0) + 15, N(x), 's tm');
    for (let y = -8; y <= 4; y += 4) if (y) h += K.t(X(0) - 6, Y(y) + 4, N(y), 's tm', 'end');
    if (v.cx) { const m = -v.cy / v.cx, a = Y(lim(v.cy + m * -2, -9, 5)), b = Y(lim(v.cy + m * 7, -9, 5)); h += K.l(X(-2), a, X(7), b, 'la d'); }
    return h + K.t(330, 20, 'y = 2x − 6', 'b', 'end');
  };
  // La batería: 90 % que baja 6 % por hora. Se arrastra el final del dominio.
  const bateria = (v, K) => {
    const X = t => 40 + t * 11, Y = b => 180 - b * 1.5, b = 90 - 6 * v.t;
    let h = K.l(X(0), Y(0), X(24), Y(0), 'lm gr') + K.l(X(0), Y(0), X(0), Y(100), 'lm');
    for (let t = 0; t <= 24; t += 4) h += K.t(X(t), Y(0) + 16, `${t} h`, 's tm');
    for (let q = 30; q <= 90; q += 30) h += K.l(X(0) - 3, Y(q), X(24), Y(q), 'lr') + K.t(X(0) - 6, Y(q) + 4, `${q} %`, 's tm', 'end');
    h += K.l(X(0), Y(90), X(v.t), Y(Math.max(-20, b)), b < 0 ? 'lf gr' : 'la gr') + K.c(X(0), Y(90), 4, 'fA');
    return h + K.t(Math.min(240, X(v.t) + 8), Y(Math.max(-20, b)) - 8, b < 0 ? `${N(b)} %: no existe` : `${N(b)} %`, b < 0 ? 's tf' : 's ta', 'start');
  };
  // Lo que viene: los ejes de una gráfica de datos son dominio y rango.
  const ejesDatos = (v, K) => {
    const X = i => 90 + i * 50, Y = y => 176 - y * 4;
    let h = K.l(46, 176, 320, 176, 'lm gr') + K.l(46, 176, 46, 24, 'lm');
    [12, 25, 31, 18, 9].forEach((y, i) => { h += K.r(X(i) - 16, Y(y), 32, 176 - Y(y), 'fa', 2) + K.t(X(i), 192, ['lun', 'mar', 'mié', 'jue', 'vie'][i], 's tm'); });
    h += K.f(v.x, K.r(X(0) - 20, 198, X(4) - X(0) + 40, 6, 'fo', 3) + K.t(X(2), 216, 'dominio: qué se midió', 's to'));
    return h + K.f(v.y, K.r(30, Y(31), 6, Y(9) - Y(31), 'fg', 3) + K.t(54, Y(31) - 8, 'rango: de 9 a 31', 's tg', 'start'));
  };
  xpCambia('icf-ma-curvas-4', {
    '^': { ...xpHaz('dibujo', 'Viene de la parábola: y = (x − 3)² − 2 abre hacia arriba. Arrastra el piso hasta la altura más baja que alcanza la curva: ahí empieza su rango.', { dib: piso, v: { k: 2 }, metas: { k: -2 }, alto: 226,
      manijas: [{ k: 'k', min: -4, max: 4, paso: 1, cara: 'v', en: v => [300, 170 - v.k * 12], de: (x, y) => (170 - y) / 12 }],
      lee: v => `piso en $${N(v.k)}$`, dice: () => 'El punto más bajo de una parábola que abre hacia arriba es su vértice.' }, 'El rango de una parábola empieza en la altura de su vértice.'), conecta: 'icf-ma-curvas-1' },
    'La regla es «el doble menos uno»': xpHaz('dibujo', 'La regla es «el triple más dos». Sube los puntos de las entradas 1 y 3 a la salida que les toca.', { dib: triple, v: { a: 8, b: 8 }, metas: { a: 5, b: 11 }, alto: 214,
      manijas: [{ k: 'a', min: 0, max: 14, paso: 1, cara: 'v', en: v => [115, 190 - v.a * 11], de: (x, y) => (190 - y) / 11 }, { k: 'b', min: 0, max: 14, paso: 1, cara: 'v', en: v => [225, 190 - v.b * 11], de: (x, y) => (190 - y) / 11 }],
      lee: v => `entra 1, sale $${v.a}$ · entra 3, sale $${v.b}$`, dice: () => 'Primero por tres y después más dos.' }, 'A cada entrada le toca una sola salida: $3 \\cdot 1 + 2 = 5$ y $3 \\cdot 3 + 2 = 11$.'),
    'Subraya el valor que **no** puede entrar': xpHaz('dibujo', 'En y = 12 ÷ (x − 3) hay una entrada que no se puede usar. Corre la ficha hasta ella: ahí la máquina no da nada.', { dib: hueco, v: { h: 0 }, metas: { h: 3 }, alto: 184,
      manijas: [{ k: 'h', min: -3, max: 7, paso: 1, cara: 'h', en: v => [40 + (v.h + 3) * 26, 150], de: x => (x - 40) / 26 - 3 }],
      lee: v => `x = $${N(v.h)}$`, dice: () => 'Abajo no puede quedar 0.' }, 'Con $x = 3$ se dividiría entre 0: el 3 queda fuera del dominio.'),
    'y = 3x + 12. Pon': xpHaz('dibujo', 'y = 2x − 6. Arrastra el punto del eje y y el del eje x a donde la recta corta cada eje. La recta se arma con ellos.', { dib: cortes, v: { cy: 2, cx: -1 }, metas: { cy: -6, cx: 3 }, alto: 220,
      manijas: [{ k: 'cy', min: -8, max: 4, paso: 1, cara: 'v', en: v => [120, 110 - v.cy * 12], de: (x, y) => (110 - y) / 12 }, { k: 'cx', min: -2, max: 6, paso: 1, cara: 'h', en: v => [120 + v.cx * 25, 110], de: x => (x - 120) / 25 }],
      lee: v => `corte y: $${N(v.cy)}$ · corte x: $${N(v.cx)}$`, dice: () => 'En el eje y, x vale 0; en el eje x, y vale 0.' }, 'Con $x = 0$, $y = -6$; con $y = 0$, $2x = 6$ y $x = 3$.'),
    'Un celular tiene 80 %': xpHaz('dibujo', 'Un parlante tiene 90 % de batería y gasta 6 % por hora. Arrastra el final de la línea hasta cuando se agota: ahí termina el dominio.', { dib: bateria, v: { t: 5 }, metas: { t: 15 }, alto: 214,
      manijas: [{ k: 't', min: 1, max: 24, paso: 1, cara: 'h', en: v => [40 + v.t * 11, 180 - Math.max(-20, 90 - 6 * v.t) * 1.5], de: x => (x - 40) / 11 }],
      lee: v => `$90 - 6 \\cdot ${v.t} = ${N(90 - 6 * v.t)}$`, dice: () => 'Después de 0 % la fórmula ya no tiene sentido.' }, '$90 \\div 6 = 15$ h: dominio de 0 a 15 y rango de 0 a 90.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: en una gráfica de datos, el eje x dice qué se midió y el eje y cuánto salió. Leerla es leer su dominio y su rango.', { dib: ejesDatos, v: { x: 0, y: 0 }, alto: 222 }, [
      ['Una gráfica de barras: visitas a una biblioteca de lunes a viernes.', {}],
      ['Lo que hay en el eje horizontal es lo que se midió: el dominio.', { x: 1 }],
      ['Las alturas que aparecen son las salidas: el rango, de nueve a treinta y uno.', { y: 1 }],
      ['Con eso ya sabes leer cualquier gráfica de datos.', {}],
    ], 'En una gráfica de datos, el eje horizontal es el dominio y las alturas, el rango.'), prepara: 'icf-ma-frecuencias-1' },
  });
}
;
//#archivo js/explora-ma-frecuencias.js
// Preicfes · Matemáticas · mundo icf-ma-frecuencias: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Cada lección abre con su ambiente (la jornada electoral, la pista de atletismo, la sala de redacción), dice de dónde viene y,
// antes del cierre, a dónde lleva. Casi todo «Tu turno» se resuelve arrastrando sobre el dibujo.
{
  const R = Math.round;
  const clip = x => Math.max(0, Math.min(1, x));
  const COL = ['fa', 'fg', 'ff'];
  // Asa vertical (punta de una columna) y horizontal (marca sobre una barra o un riel), sobre la figura misma.
  const asaV = (k, x, base, u, max, paso = 1) => ({ k, min: 0, max, paso, cara: 'v', en: v => [x, base - v[k] * u], de: (px, y) => (base - y) / u });
  const asaH = (k, x0, w, y, min, max, paso) => ({ k, min, max, paso, cara: 'h', en: v => [x0 + (v[k] - min) / (max - min) * w, y], de: x => min + (x - x0) / w * (max - min) });
  const rayas = (K, x0, x1, base, u, max, cada) => {
    let h = '';
    for (let n = 0; n <= max; n += cada) h += K.l(x0, base - n * u, x1, base - n * u, n ? 'ls' : 'lm') + K.t(x0 - 6, base - n * u + 4, n, 's tm', 'end');
    return h;
  };
  const columnas = (K, vals, xs, base, u, nombres, w = 46) => vals.map((n, i) => K.r(xs[i] - w / 2, base - n * u, w, n * u, COL[i % 3], 2) + K.t(xs[i], base + 16, nombres[i], 's')).join('');
  // Barra del 100 % de x0 a x0 + w con su relleno hasta pc y rayas de 10 en 10.
  const cien = (K, x0, y, w, h, pc, cls = 'fa') => {
    let s = K.r(x0, y, w, h, 'fc', 4) + K.r(x0, y, w * clip(pc / 100), h, cls, 4);
    for (let n = 0; n <= 100; n += 10) s += K.l(x0 + w * n / 100, y + h, x0 + w * n / 100, y + h + (n % 50 ? 3 : 6), 'lm');
    return s + K.t(x0, y + h + 18, '0 %', 's tm', 'start') + K.t(x0 + w / 2, y + h + 18, '50 %', 's tm') + K.t(x0 + w, y + h + 18, '100 %', 's tm', 'end');
  };
  const gente = (K, n, marcados, x0, y0, por, d, cls = 'fA') => {
    let s = '';
    for (let i = 0; i < n; i++) s += K.c(x0 + (i % por) * d, y0 + Math.floor(i / por) * d, d * 0.34, i < marcados ? cls : 'fc');
    return s;
  };
  // Pasos con manijas de las explicaciones viejas que se arrastraban en una regla: ahora se arrastran sobre la barra.
  const sobreBarra = y => viejo => ({ ...viejo, alto: 150, manijas: viejo.manijas.map(m => ({ ...m, cara: 'h', en: v => [20 + 3 * v[m.k], y], de: x => (x - 20) / 3 })) });
  const haz = (texto, o, idea) => xpHaz('dibujo', texto, o, idea);
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  // Barras del 100 % con su marca (una por fila), columnas con la punta en la mano y un selector de casilla.
  const pctM = (texto, filas, metas, paso, pista, idea) => haz(texto, {
    dib: (v, K) => filas.map(([rot, k, cls], i) => K.t(20, 30 + 80 * i, rot, 's', 'start') + cien(K, 20, 38 + 80 * i, 300, 22, v[k], cls)).join(''),
    v: Object.fromEntries(filas.map(f => [f[1], 0])), metas, alto: 96 + 80 * (filas.length - 1), manijas: filas.map(([, k], i) => asaH(k, 20, 300, 49 + 80 * i, 0, 100, paso)),
    dice: v => filas.map(([rot, k]) => `${rot.split(':')[0]}: ${v[k]} %`).join(' · '), pista }, idea);
  const XS3 = { 1: [170], 2: [130, 230], 3: [110, 185, 260], 4: [95, 160, 225, 290] };
  const colM = (texto, nombres, cols, metas, max, u, paso, cada, pista, idea, arriba = () => '') => {
    const xs = XS3[cols.length], val = v => cols.map(c => (typeof c === 'string' ? v[c] : c));
    return haz(texto, {
      dib: (v, K) => arriba(v, K) + rayas(K, 60, 310, 176, u, max, cada) + columnas(K, val(v), xs, 176, u, nombres),
      v: Object.fromEntries(cols.filter(c => typeof c === 'string').map(c => [c, 0])), metas, alto: 200,
      manijas: cols.map((c, i) => (typeof c === 'string' ? asaV(c, xs[i], 176, u, max, paso) : null)).filter(Boolean),
      dice: v => `Columnas: ${val(v).join(', ')}.`, pista }, idea);
  };
  const elige = (texto, fondo, xs, y, meta, ini, rot, pista, idea, alto = 190) => haz(texto, {
    dib: (v, K) => fondo(v, K) + K.p([[xs[R(v.i)], y - 22], [xs[R(v.i)] - 6, y - 32], [xs[R(v.i)] + 6, y - 32]], 'fk'),
    v: { i: ini }, metas: { i: meta }, alto,
    manijas: [{ k: 'i', min: 0, max: xs.length - 1, paso: 1, cara: 'h', en: v => [xs[R(v.i)], y], de: x => { let b = 0; xs.forEach((q, j) => { if (Math.abs(q - x) < Math.abs(xs[b] - x)) b = j; }); return b; } }],
    dice: v => `La marca está en ${rot[R(v.i)]}.`, pista }, idea);
  const iconos = (K, xs, y) => {
    const [a, b, c, d] = xs;
    return K.r(a - 18, y - 10, 10, 20, 'fa', 1) + K.r(a - 5, y - 24, 10, 34, 'fg', 1) + K.r(a + 8, y - 4, 10, 14, 'ff', 1) +
      K.sec(b, y - 6, 18, 90, 210, 'fa') + K.sec(b, y - 6, 18, -30, 90, 'fg') + K.sec(b, y - 6, 18, 210, 330, 'ff') +
      K.pl([[c - 20, y + 6], [c - 8, y - 12], [c + 4, y - 4], [c + 18, y - 22]], 'la gr') +
      K.r(d - 20, y - 4, 10, 14, 'fa', 0) + K.r(d - 10, y - 20, 10, 30, 'fa', 0) + K.r(d, y - 12, 10, 22, 'fa', 0) + K.r(d + 10, y, 10, 10, 'fa', 0);
  };

  // ═════════════ 1 · Variables y frecuencias: la jornada electoral ═════════════
  const PAP = ['A', 'B', 'A', 'C', 'B', 'A', 'C', 'A', 'A', 'C'];
  const jornada = (v, K) => {
    let s = K.r(18, 20, 120, 70, 'fc', 8) + K.r(58, 16, 40, 5, 'fk', 2) + K.t(78, 106, 'la urna', 's tm');
    const n = R(v.k * 12);
    for (let i = 0; i < 12; i++) {
      const sale = i < n, x = sale ? 176 + (i % 6) * 22 : 30 + (i % 6) * 17, y = sale ? 30 + Math.floor(i / 6) * 16 : 34 + Math.floor(i / 6) * 22;
      s += K.r(x - 7, y - 5, 14, 10, COL[[0, 1, 0, 2, 0, 1, 0, 0, 2, 1, 0, 2][i]], 2);
    }
    s += K.f(v.t, K.t(176, 84, 'A 6 · B 3 · C 3', 's', 'start') + K.t(176, 100, 'frecuencia absoluta', 's tm', 'start'));
    s += K.f(v.b, cien(K, 20, 126, 300, 22, 0) + K.r(20, 126, 150, 22, 'fa', 4) + K.r(170, 126, 75, 22, 'fg', 0) + K.r(245, 126, 75, 22, 'ff', 4) + K.t(95, 141, '50 %', 's') + K.t(207, 141, '25 %', 's') + K.t(282, 141, '25 %', 's'));
    return s + K.f(v.c, K.t(170, 186, 'frecuencia relativa = parte ÷ total', 's ta'));
  };
  xpCambia('icf-ma-frecuencias-1', {
    '^': [
      mira('Día de elecciones en el colegio. La urna guarda las papeletas; contarlas y repartirlas es todo el tema de hoy.', jornada, { k: 0, t: 0, b: 0, c: 0 }, 196, [
        ['La urna de vidrio tiene 12 papeletas de tres colores: una por candidato.', {}],
        ['El jurado las saca una por una y las pone en filas.', { k: 1 }],
        ['Contar cuántas tiene cada uno da su frecuencia absoluta: 6, 3 y 3.', { k: 1, t: 1 }],
        ['La barra del 100 % es toda la urna: 6 de 12 ocupan la mitad.', { k: 1, t: 1, b: 1 }],
        ['Esa parte es la frecuencia relativa: la cantidad dividida entre el total.', { k: 1, t: 1, b: 1, c: 1 }],
      ], 'Contar da la frecuencia absoluta; dividir entre el total, la relativa.'),
      Object.assign(haz('En Porcentajes y cambios viste que una parte se mide contra su total. De 60 votantes, 15 votaron en blanco: corre la marca a ese porcentaje.', {
        dib: (v, K) => K.t(170, 20, '60 votantes · en blanco, marcados', 's tm') + gente(K, 60, 15, 26, 38, 20, 15) + cien(K, 20, 100, 300, 24, v.p),
        v: { p: 0 }, metas: { p: 25 }, alto: 170, manijas: [asaH('p', 20, 300, 112, 0, 100, 5)],
        lee: v => `$${v.p}\\,\\%$`, dice: v => `La marca está en ${v.p} %.`, pista: 'Mira qué parte de los 60 son los marcados: ¿cuántas veces cabe 15 en 60?' },
      '15 de 60 es la cuarta parte: el 25 %. Así se mide cualquier frecuencia relativa.'), { conecta: 'icf-ma-proporcion-2' }),
    ],
    'Respuestas anotadas: pizza': null,
    'Reparte cada variable': colM('Se preguntó a 12 estudiantes cuántos hermanos tienen: 1, 0, 2, 1, 1, 0, 2, 1, 0, 1, 1, 2. La variable toma los valores 0, 1 y 2. Sube cada columna.',
      ['0', '1', '2'], ['a', 'b', 'c'], { a: 3, b: 6, c: 3 }, 8, 16, 1, 2, 'Recorre la lista y cuenta cuántas veces sale cada valor de la variable.', 'Una variable cuantitativa toma valores; cada valor tiene su frecuencia: 3, 6 y 3.'),
    'El clima de 7 días': haz('La urna de un salón trae 10 papeletas: A, B, A, C, B, A, C, A, A, C. Sube cada columna hasta su frecuencia absoluta.', {
      dib: (v, K) => PAP.map((t, i) => K.r(28 + i * 29, 16, 24, 18, COL['ABC'.indexOf(t)], 3) + K.t(40 + i * 29, 30, t, 's')).join('') + rayas(K, 60, 310, 170, 14, 7, 1) + columnas(K, [v.a, v.b, v.c], [110, 185, 260], 170, 14, ['A', 'B', 'C']),
      v: { a: 0, b: 0, c: 0 }, metas: { a: 5, b: 2, c: 3 }, alto: 196, manijas: [asaV('a', 110, 170, 14, 7), asaV('b', 185, 170, 14, 7), asaV('c', 260, 170, 14, 7)],
      dice: v => `Columnas: ${v.a}, ${v.b} y ${v.c}.`, pista: 'Cuenta una letra cada vez. Las tres columnas deben sumar las 10 papeletas.' },
    'A tiene 5, B tiene 2 y C tiene 3: suman 10, el total de papeletas.'),
    'Escribe cada parte como **porcentaje**': haz('De 40 estudiantes, 14 llegan caminando (los marcados). Corre la marca a esa frecuencia relativa, en porcentaje.', {
      dib: (v, K) => gente(K, 40, 14, 40, 26, 10, 26) + cien(K, 20, 132, 300, 24, v.p, 'fg'),
      v: { p: 0 }, metas: { p: 35 }, alto: 196, manijas: [asaH('p', 20, 300, 144, 0, 100, 5)],
      lee: v => `$${v.p}\\,\\%$`, dice: v => `La marca está en ${v.p} %.`, pista: 'Cada estudiante es una parte de cuarenta: ¿cuánto vale uno solo en porcentaje?' },
    'Cada estudiante vale 2.5 %: 14 de 40 son el 35 %.'),
    'De 20 sillas de un bus': pctM('De 20 sillas de un bus, 17 van ocupadas. Corre la marca a esa frecuencia relativa, en porcentaje.', [['ocupadas: 17 de 20', 'p', 'fg']], { p: 85 }, 5,
      'Cada silla es una parte de veinte: piensa cuánto vale una sola en porcentaje.', '17 de 20 son 85 de cada 100: el 85 %.'),
    'De 20 personas, 3 toman té': sobreBarra(81),
    'Halla el **total** en cada caso': haz('Se sabe que 6 personas son el 30 % de una encuesta. Arrastra el tamaño de la encuesta hasta que esas 6 sean el 30 %.', {
      dib: (v, K) => { const n = R(v.n); return K.t(170, 18, `encuesta de ${n} personas`, 's tm') + gente(K, n, 6, 30, 36, 14, 20) + cien(K, 20, 150, 300, 18, 600 / n, 'fA') + K.l(110, 144, 110, 174, 'lg gr') + K.t(110, 140, '30 %', 's tg'); },
      v: { n: 40 }, metas: { n: 20 }, alto: 236, manijas: [asaH('n', 20, 300, 214, 5, 40, 1)],
      dice: v => `Con ${v.n} personas, las 6 son el ${R(600 / v.n * 10) / 10} %.`, pista: 'Si 30 % son 6, piensa cuántas personas son el 10 % y completa hasta el 100 %.' },
    'Si el 30 % son 6, el 10 % son 2 y el 100 % son 20.'),
    'Faltas a clase': colM('Faltas a clase en un curso: 0 faltas, 5 personas; 1 falta, 3; 2 faltas, 4. Sube la escalera de frecuencias acumuladas.',
      ['hasta 0', 'hasta 1', 'hasta 2'], ['a', 'b', 'c'], { a: 5, b: 8, c: 12 }, 14, 9, 1, 2, 'Cada escalón es el de antes más su propia fila; el último da el total del curso.', 'Acumulados 5, 8 y 12: el último es el total de personas.'),
    'Son 40 boletas': colM('Son 40 boletas: 12 rojas, el 45 % azules y el resto verdes. Sube las columnas de azules y verdes.',
      ['rojas', 'azules', 'verdes'], [12, 'b', 'c'], { b: 18, c: 10 }, 20, 6.5, 1, 5, 'Saca el porcentaje de las 40 boletas para las azules; las verdes son lo que falta para llegar a 40.', 'El 45 % de 40 son 18 azules; quedan 40 − 12 − 18 = 10 verdes.'),
    'De 20 frutas': pctM('De 20 frutas, 7 son peras, 8 son mangos y el resto, limas. Corre la marca a la frecuencia relativa de las limas.', [['limas: lo que falta de 20', 'p', 'ff']], { p: 25 }, 5,
      'Halla primero cuántas limas hay y después qué parte de las 20 frutas son.', 'Limas: 20 − 7 − 8 = 5, que son 5 de 20 = 25 %.'),
    'En 40 casas hay': haz('En 40 casas hay: ninguna bicicleta en 18, una en 14 y dos en 8. Sube la escalera de frecuencias acumuladas.', {
      dib: (v, K) => rayas(K, 60, 310, 176, 3.4, 40, 10) + columnas(K, [v.a, v.b, v.c], [110, 185, 260], 176, 3.4, ['hasta 0', 'hasta 1', 'hasta 2']),
      v: { a: 0, b: 0, c: 0 }, metas: { a: 18, b: 32, c: 40 }, alto: 200, manijas: [asaV('a', 110, 176, 3.4, 40, 2), asaV('b', 185, 176, 3.4, 40, 2), asaV('c', 260, 176, 3.4, 40, 2)],
      dice: v => `Escalones: ${v.a}, ${v.b} y ${v.c}.`, pista: 'Cada escalón guarda todo lo anterior y le suma su propia fila. El último es el total de casas.' },
    'Se acumula 18, luego 18 + 14 = 32 y al final 32 + 8 = 40, el total.'),
    '$': Object.assign(haz('Esto sirve en Promedio, mediana y moda: la mediana está donde la acumulada pasa la mitad. En las 40 casas, lleva la marca a ese valor.', {
      dib: (v, K) => rayas(K, 60, 310, 166, 3.2, 40, 10) + columnas(K, [18, 32, 40], [110, 185, 260], 166, 3.2, ['0', '1', '2']) + K.l(60, 166 - 20 * 3.2, 310, 166 - 20 * 3.2, 'lg d') + K.t(312, 166 - 20 * 3.2 - 4, 'mitad: 20', 's tg', 'end') + K.p([[110 + v.m * 75, 192], [104 + v.m * 75, 202], [116 + v.m * 75, 202]], 'fk'),
      v: { m: 2 }, metas: { m: 1 }, alto: 226, manijas: [{ k: 'm', min: 0, max: 2, paso: 1, cara: 'h', en: v => [110 + v.m * 75, 208], de: x => (x - 110) / 75 }],
      dice: v => `La marca está en ${v.m} bicicletas.`, pista: 'Busca la primera columna de la escalera que alcanza o pasa la línea de la mitad.' },
    'Hasta 0 van 18, menos de la mitad; hasta 1 van 32: la mediana es 1 bicicleta.'), { prepara: 'icf-ma-datos-2' }),
  });

  // ═════════════ 2 · Histogramas y líneas: la pista de atletismo ═════════════
  const pista = (v, K) => {
    let s = '';
    for (let c = 0; c < 4; c++) s += K.l(14, 26 + c * 14, 326, 26 + c * 14, 'ls');
    [0.9, 0.62, 0.78].forEach((q, i) => { const x = 20 + 290 * clip(v.k) * q; s += K.c(x, 33 + i * 14, 5, COL[i]); });
    s += K.f(v.t, K.t(170, 98, 'nueve tiempos, en segundos', 's tm'));
    const h = [2, 4, 3];
    s += K.f(v.h, K.l(60, 176, 300, 176, 'lm') + h.map((n, i) => K.r(60 + i * 80, 176 - n * 14, 80, n * 14, 'fa', 0) + K.t(60 + i * 80, 192, 40 + i * 10, 's tm')).join('') + K.t(300, 192, 70, 's tm'));
    return s + K.f(v.l, K.t(170, 214, 'barras pegadas: cada una, un tramo', 's ta'));
  };
  xpCambia('icf-ma-frecuencias-2', {
    '^': [
      mira('En la pista se miden tiempos y casi ninguno se repite. Por eso se agrupan en tramos.', pista, { k: 0, t: 0, h: 0, l: 0 }, 222, [
        ['Tres corredores salen en la pista; el cronómetro marca a cada uno.', {}],
        ['Llegan en tiempos distintos: casi ninguno se repite.', { k: 1 }],
        ['Con nueve tiempos así, contar repetidos no sirve.', { k: 1, t: 1 }],
        ['Se agrupan en tramos de 10 segundos y se cuenta cuántos caen en cada uno.', { k: 1, t: 1, h: 1 }],
        ['Esa gráfica de barras pegadas es el histograma.', { k: 1, t: 1, h: 1, l: 1 }],
      ], 'Muchas medidas distintas se agrupan en tramos; el histograma cuenta por tramo.'),
      Object.assign(haz('En Variables y frecuencias apilaste respuestas. Con medidas se apila por tramos: datos 4, 12, 15, 18, 19, 23 y 27. Sube la barra de cada tramo.', {
        dib: (v, K) => { const X = d => 50 + d * 8; let s = K.l(50, 60, 290, 60, 'lm'); [0, 10, 20, 30].forEach(d => { s += K.l(X(d), 54, X(d), 66, 'lm') + K.t(X(d), 80, d, 's tm'); }); [4, 12, 15, 18, 19, 23, 27].forEach(d => { s += K.c(X(d), 50, 3.6, 'fA'); }); return s + rayas(K, 50, 290, 200, 22, 5, 1) + [v.a, v.b, v.c].map((n, i) => K.r(X(i * 10), 200 - n * 22, 80, n * 22, 'fa', 0)).join(''); },
        v: { a: 0, b: 0, c: 0 }, metas: { a: 1, b: 4, c: 2 }, alto: 214, manijas: ['a', 'b', 'c'].map((k, i) => asaV(k, 90 + i * 80, 200, 22, 5)),
        dice: v => `Barras: ${v.a}, ${v.b} y ${v.c}.`, pista: 'Cuenta los puntos entre dos rayas vecinas: el borde de la izquierda entra.' },
      'De 0 a 10 hay 1 dato, de 10 a 20 hay 4 y de 20 a 30 hay 2.'), { conecta: 'icf-ma-frecuencias-1' }),
    ],
    'Ordena en tu cabeza 41': null,
    '¿En cuál intervalo se anota': elige('Una maleta de 50 kg se anota en un solo tramo. Lleva la marca al tramo donde va el 50.',
      (v, K) => { let h = K.l(20, 70, 320, 70, 'lm'); [30, 40, 50, 60, 70].forEach((q, i) => { h += K.l(20 + i * 75, 62, 20 + i * 75, 78, 'lm') + K.t(20 + i * 75, 96, q, 's tm'); }); ['[30, 40)', '[40, 50)', '[50, 60)', '[60, 70)'].forEach((t, i) => { h += K.t(57 + i * 75, 52, t, 's'); }); return h + K.c(170, 70, 5, 'fA'); },
      [57, 132, 207, 282], 150, 2, 0, ['[30, 40)', '[40, 50)', '[50, 60)', '[60, 70)'], 'El corchete incluye su borde; el paréntesis lo deja para el tramo siguiente.', 'El 50 abre el tramo [50, 60): el borde izquierdo entra.'),
    'Con los datos 2, 4, 11': colM('Con los datos 2, 4, 11, 13, 14, 19, 27 y 28, sube las barras de tramos de ancho 10.',
      ['[0, 10)', '[10, 20)', '[20, 30)'], ['a', 'b', 'c'], { a: 2, b: 4, c: 2 }, 6, 20, 1, 1, 'Busca los datos de cada tramo; el borde izquierdo entra.', 'Con ancho 10 hay 2, 4 y 2 datos: tres barras.'),
    'Deja el tramo más lleno con 4': v => ({ ...v, alto: 150, manijas: [{ k: 'w', min: 0, max: 2, paso: 1, cara: 'h', en: s => [26 + [3, 6, 12][R(s.w)] * 12, 30], de: x => { const d = (x - 26) / 12; return d < 4.5 ? 0 : d < 9 ? 1 : 2; } }] }),
    'El día 4 llegaron 15 clientes': v => ({ ...v, alto: 150, manijas: [{ k: ['d', 'n'], min: [1, 0], max: [5, 40], paso: [1, 5], cara: 'xy', en: s => [70 + (s.d - 1) * 60, 110 - s.n * 2.2], de: (x, y) => [(x - 70) / 60 + 1, (110 - y) / 2.2] }] }),
    'Encierra el tramo más largo': v => ({ ...v, alto: 190, manijas: ['a', 'b'].map(k => ({ k, min: 0, max: 5, paso: 1, cara: 'h', en: s => [45 + s[k] * 50, 165], de: x => (x - 45) / 50 })) }),
    'Una serie vale 8, 8, 5 y 9': elige('Una serie vale 8, 8, 5 y 9. Lleva la marca al único tramo que baja.',
      (v, K) => { const X = i => 60 + i * 80, Y = n => 130 - n * 10; let h = K.l(40, 130, 320, 130, 'lm'); h += K.pl([8, 8, 5, 9].map((n, i) => [X(i), Y(n)]), 'la gr'); [8, 8, 5, 9].forEach((n, i) => { h += K.c(X(i), Y(n), 4, 'fA') + K.t(X(i), Y(n) - 9, n, 's'); }); return h; },
      [100, 180, 260], 170, 1, 0, ['el tramo 1', 'el tramo 2', 'el tramo 3'], 'Compara en cada tramo el punto de llegada con el de salida.', 'De 8 a 5 baja; de 8 a 8 sigue igual; de 5 a 9 sube.'),
    'Un histograma usa los tramos': colM('Un histograma tiene 4 datos en [0, 5) y 6 en [5, 10). ¿Cuántos datos pueden ser menores que 3, como mucho? Sube esa columna.',
      ['en [0, 5)', 'en [5, 10)', 'menos de 3'], [4, 6, 'c'], { c: 4 }, 10, 12, 1, 2, 'Piensa qué datos podrían estar por debajo de 3 si todos los de un tramo quedaran a la izquierda.', 'Como mucho, los 4 del primer tramo; los de [5, 10) nunca son menores que 3.'),
    'Un histograma tiene barras de 3, 9 y 6': haz('Un histograma tiene barras de 3, 9 y 6 en [0, 5), [5, 10) y [10, 15). Sube la escalera de acumulados de cada tramo.', {
      dib: (v, K) => rayas(K, 50, 310, 176, 7, 20, 5) + [3, 9, 6].map((n, i) => K.r(56 + i * 88, 176 - n * 7, 34, n * 7, 'fc', 0)).join('') + [v.a, v.b, v.c].map((n, i) => K.r(92 + i * 88, 176 - n * 7, 34, n * 7, 'fg', 0) + K.t(90 + i * 88, 192, ['[0, 5)', '[5, 10)', '[10, 15)'][i], 's tm')).join(''),
      v: { a: 0, b: 0, c: 0 }, metas: { a: 3, b: 12, c: 18 }, alto: 204, manijas: ['a', 'b', 'c'].map((k, i) => asaV(k, 109 + i * 88, 176, 7, 20)),
      dice: v => `Acumulados: ${v.a}, ${v.b} y ${v.c}.`, pista: 'Cada escalón es la barra gris de su tramo más todo lo que venía antes.' },
    'Acumulados 3, 3 + 9 = 12 y 12 + 6 = 18: el último es el total.'),
    // Cuatro «sube la barra» seguidos: este se responde completando la cadena en casillas (el paso de la ampliación).
    // Y el de los datos sueltos se reparte con fichas: cada dato a su tramo, en vez de subir otra vez las barras.
    'Datos: 2, 7, 12, 4': xpHaz('fichas', 'Datos: 2, 7, 12, 4, 15, 10, 8 y 11. Reparte cada dato en su tramo de 5; el borde de la izquierda entra en el tramo.', {
      slots: [{ x: 87, y: 40, w: 158, h: 56, n: 3, et: '[0, 5)' }, { x: 253, y: 40, w: 158, h: 56, n: 3, et: '[5, 10)' }, { x: 87, y: 122, w: 158, h: 56, n: 3, et: '[10, 15)' }, { x: 253, y: 122, w: 158, h: 56, n: 3, et: '[15, 20)' }],
      fichas: ['2', '7', '12', '4', '15', '10', '8', '11'], meta: [['2', '4'], ['7', '8'], ['12', '10', '11'], ['15']], alto: 176,
      pista: 'Mira entre qué múltiplos de 5 queda cada dato. El 10 y el 15 son bordes: van en el tramo que empiezan.' },
    'En [0, 5) caen 2 y 4; en [5, 10), 7 y 8; en [10, 15), 10, 11 y 12; y en [15, 20), el 15: barras de 2, 2, 3 y 1.'),
    'Completa sin caer en los errores': colM('Un histograma tiene barras de 3, 5 y 2 en [0, 10), [10, 20) y [20, 30). Alguien dice que hay 30 datos. Sube la barra del total verdadero.',
      ['[0, 10)', '[10, 20)', '[20, 30)', 'total'], [3, 5, 2, 't'], { t: 10 }, 30, 4.5, 1, 5, 'El 30 es donde termina el último tramo, no cuántos datos hay. Suma las alturas.', 'El total es 3 + 5 + 2 = 10: la suma de las barras, no el último borde.'),
    'Un histograma muestra 7 encomiendas': haz('Un histograma muestra 7 encomiendas en [0, 4) kg, 11 en [4, 8) y 2 en [8, 12). Corre la marca al porcentaje que pesa menos de 8 kg.', {
      dib: (v, K) => rayas(K, 70, 290, 96, 6.5, 12, 4) + [7, 11, 2].map((n, i) => K.r(80 + i * 70, 96 - n * 6.5, 70, n * 6.5, i < 2 ? 'fa' : 'fc', 0) + K.t(80 + i * 70, 110, i * 4, 's tm')).join('') + cien(K, 20, 134, 300, 22, v.p, 'fg'),
      v: { p: 0 }, metas: { p: 90 }, alto: 196, manijas: [asaH('p', 20, 300, 145, 0, 100, 5)],
      lee: v => `$${v.p}\\,\\%$`, dice: v => `La marca está en ${v.p} %.`, pista: 'Junta las barras que pesan menos de 8 kg y compáralas con el total de encomiendas.' },
    'Menos de 8 kg son 7 + 11 = 18 de 20: el 90 %.'),
    '$': Object.assign(haz('En Percentiles y cajas se busca dónde cae la cuarta parte de los datos. Con las 20 encomiendas, lleva la marca al tramo donde cae la número 5.', {
      dib: (v, K) => rayas(K, 70, 290, 150, 6, 20, 5) + [7, 18, 20].map((n, i) => K.r(80 + i * 70, 150 - n * 6, 70, n * 6, 'fg', 0) + K.t(115 + i * 70, 150 - n * 6 - 4, n, 's')).join('') + K.l(70, 120, 290, 120, 'lf d') + K.t(292, 116, 'dato 5', 's tf', 'end') + K.p([[115 + v.t * 70, 162], [109 + v.t * 70, 172], [121 + v.t * 70, 172]], 'fk'),
      v: { t: 2 }, metas: { t: 0 }, alto: 200, manijas: [{ k: 't', min: 0, max: 2, paso: 1, cara: 'h', en: v => [115 + v.t * 70, 182], de: x => (x - 115) / 70 }],
      dice: v => `La marca está en el tramo ${['[0, 4)', '[4, 8)', '[8, 12)'][R(v.t)]}.`, pista: 'Las columnas son acumulados: busca la primera que ya llega a la línea del dato 5.' },
    'Hasta el primer tramo ya van 7 encomiendas: la número 5 pesa menos de 4 kg.'), { prepara: 'icf-ma-dispersion-2' }),
  });

  // ═════════════ 3 · Escoger y comparar gráficas: la sala de redacción ═════════════
  const sala = (v, K) => {
    let s = K.r(14, 10, 312, 34, 'fc', 6) + K.t(26, 32, '«Norte triplica a Sur»', 'b', 'start');
    const b = v.r > 0.5 ? 0 : 120, Y = q => 170 - (q - b) / (220 - b) * 110;
    s += K.l(60, 170, 300, 170, 'lm') + K.t(54, 174, b, 's tm', 'end');
    [[150, 'Sur'], [210, 'Norte']].forEach(([q, nm], i) => { s += K.r(100 + i * 100, Y(q), 60, 170 - Y(q), 'fa', 0) + K.t(130 + i * 100, 188, nm, 's'); });
    if (b) s += K.pl([[54, 164], [60, 160], [66, 168]], 'lf');
    s += K.f(v.o, K.t(316, 80, 'el eje', 's tf', 'end') + K.t(316, 96, 'empieza en 120', 's tf', 'end'));
    return s + K.f(v.r * v.c, K.t(170, 214, 'desde 0: Norte es 1.4 veces Sur', 's to'));
  };
  xpCambia('icf-ma-frecuencias-3', {
    '^': [
      mira('En la sala de redacción del periódico escolar, una gráfica puede decir la verdad o exagerarla.', sala, { o: 0, r: 0, c: 0 }, 222, [
        ['El titular dice que Norte triplica a Sur, y la gráfica parece darle la razón.', {}],
        ['Pero el eje no empieza en 0: empieza en 120.', { o: 1 }],
        ['Se repara el eje: desde 0, cada barra mide su dato completo.', { o: 1, r: 1 }],
        ['Ahora se ve la verdad: 210 frente a 150 es 1.4 veces, no 3.', { o: 1, r: 1, c: 1 }],
      ], 'Una gráfica honesta empieza sus barras en 0 y avanza lo mismo en cada raya.'),
      Object.assign(haz('En Razones y escalas un plano reduce todo por igual. Un eje es una escala: cada raya vale 10. La barra A vale 30; sube la barra B hasta 50.', {
        dib: (v, K) => rayas(K, 70, 300, 186, 2, 80, 10) + columnas(K, [30, v.b], [130, 230], 186, 2, ['A', 'B'], 56),
        v: { b: 0 }, metas: { b: 50 }, alto: 210, manijas: [asaV('b', 230, 186, 2, 80, 5)],
        dice: v => `B mide ${v.b}.`, pista: 'Lee la raya que dice el valor de B: la escala es la misma para las dos barras.' },
      'Con la misma escala, B sube 5 rayas y A solo 3.'), { conecta: 'icf-ma-proporcion-1' }),
    ],
    '¿Qué figura es?': null,
    'Escoge la figura para cada caso': elige('La temperatura de un día, hora por hora. Lleva la marca a la figura que muestra mejor ese cambio en el tiempo.',
      (v, K) => iconos(K, [55, 130, 205, 280], 70) + ['barras', 'circular', 'líneas', 'histograma'].map((t, i) => K.t(55 + i * 75, 110, t, 's tm')).join(''),
      [55, 130, 205, 280], 160, 2, 0, ['barras', 'circular', 'líneas', 'histograma'], 'Pregúntate qué quiere ver el lector: un cambio, una parte, una comparación o un reparto de medidas.', 'Un cambio en el tiempo se sigue con una gráfica de líneas.'),
    'El equipo rojo ganó 7 de 10': haz('El equipo rojo ganó 7 de 10 juegos y el azul, 12 de 30. Corre el corte de cada barra del 100 % a su porcentaje.', {
      dib: (v, K) => K.t(20, 30, 'rojo: 7 de 10', 's', 'start') + cien(K, 20, 38, 300, 22, v.r, 'ff') + K.t(20, 110, 'azul: 12 de 30', 's', 'start') + cien(K, 20, 118, 300, 22, v.a, 'fa'),
      v: { r: 0, a: 0 }, metas: { r: 70, a: 40 }, alto: 176, manijas: [asaH('r', 20, 300, 49, 0, 100, 5), asaH('a', 20, 300, 129, 0, 100, 5)],
      dice: v => `Rojo ${v.r} %, azul ${v.a} %.`, pista: 'Cada equipo se mide contra sus propios juegos, no contra los del otro.' },
    'Rojo gana el 70 % y azul el 40 %: azul ganó más juegos, pero una parte menor.'),
    'En el grupo M, 17 de 50': pctM('En el grupo M, 17 de 50 cantan; en el N, 21 de 25. Corre el corte de cada barra a su porcentaje.', [['M: 17 de 50', 'm', 'fa'], ['N: 21 de 25', 'n', 'fg']], { m: 34, n: 84 }, 2,
      'Cada grupo se mide contra su propio total: lleva cada uno a cien.', 'M: 17 de 50 = 34 %. N: 21 de 25 = 84 %.'),
    'El eje dice 0, ?, 40': haz('El eje dice 0, 40 y 80, con rayas igual de separadas y dos números borrados. Lleva la raya del 20 y la del 60 a su lugar.', {
      dib: (v, K) => { const X = q => 30 + q * 3.5; let s = K.l(30, 90, 310, 90, 'lm'); [0, 40, 80].forEach(q => { s += K.l(X(q), 82, X(q), 98, 'lm') + K.t(X(q), 116, q, 's'); }); return s + K.l(X(v.a), 84, X(v.a), 96, 'lg gr') + K.t(X(v.a), 70, 20, 's tg') + K.l(X(v.b), 84, X(v.b), 96, 'lg gr') + K.t(X(v.b), 70, 60, 's tg'); },
      v: { a: 5, b: 75 }, metas: { a: 20, b: 60 }, alto: 140, manijas: [asaH('a', 30, 280, 90, 0, 80, 5), asaH('b', 30, 280, 90, 0, 80, 5)],
      dice: v => `Rayas en ${v.a} y ${v.b}.`, pista: 'De 0 a 40 hay dos saltos iguales: la raya que falta va justo en la mitad.' },
    'Cada salto vale 20: las rayas van en 0, 20, 40, 60 y 80.'),
    'Un eje dice 0, ?, ?, 36': haz('Un eje tiene rayas igual de separadas: dice 0 y, en la tercera raya, 36. Lleva la raya del 12 y la del 48 a su lugar.', {
      dib: (v, K) => { const X = q => 30 + q * 5; let s = K.l(30, 90, 310, 90, 'lm'); [0, 36].forEach(q => { s += K.l(X(q), 82, X(q), 98, 'lm') + K.t(X(q), 116, q, 's'); }); return s + K.l(X(v.a), 84, X(v.a), 96, 'lg gr') + K.t(X(v.a), 70, 12, 's tg') + K.l(X(v.b), 84, X(v.b), 96, 'lg gr') + K.t(X(v.b), 70, 48, 's tg'); },
      v: { a: 4, b: 56 }, metas: { a: 12, b: 48 }, alto: 140, manijas: [asaH('a', 30, 280, 90, 0, 56, 4), asaH('b', 30, 280, 90, 0, 56, 4)],
      dice: v => `Rayas en ${v.a} y ${v.b}.`, pista: 'De 0 a la tercera raya hay tres saltos iguales: halla cuánto vale uno.' },
    'Tres saltos llegan a 36: cada uno vale 12, y la cuarta raya es 48.'),
    'En una tienda, 30 %': sobreBarra(75),
    'De 10 personas, 6 prefieren playa': sobreBarra(81),
    'El total es 40. Halla el ángulo': haz('En una encuesta de 40 personas, 14 van en bus. Abre el sector del bus en la gráfica circular.', {
      dib: (v, K) => { let s = K.c(170, 100, 74, 'fc'); for (let g = 0; g < 360; g += 9) { const [a, b] = K.at(170, 100, 74, 90 - g), [c, d] = K.at(170, 100, g % 90 ? 70 : 64, 90 - g); s += K.l(a, b, c, d, 'lm'); } return s + (v.g > 0 ? K.sec(170, 100, 74, 90 - v.g, 90, 'fa') : '') + K.l(170, 100, 170, 26, 'lm') + K.t(170, 196, `${v.g}°`, 's ta'); },
      v: { g: 0 }, metas: { g: 126 }, alto: 206, manijas: [{ k: 'g', min: 0, max: 351, paso: 9, cara: 'xy', en: v => XPK.at(170, 100, 74, 90 - v.g), de: (x, y) => { let g = Math.atan2(x - 170, 100 - y) * 180 / Math.PI; if (g < 0) g += 360; return g; } }],
      dice: v => `El sector mide ${v.g}°.`, pista: 'Cada persona toma la misma parte de la vuelta: reparte 360° entre las 40 personas.' },
    'Cada persona vale 9°: 14 personas son 126°.'),
    'En A, 40 % de 50': haz('En A, 40 % de 50 personas leen; en B, 10 % de 300. Sube cada columna hasta las personas que leen.', {
      dib: (v, K) => rayas(K, 70, 300, 180, 3.6, 40, 10) + columnas(K, [v.a, v.b], [130, 230], 180, 3.6, ['A', 'B'], 56),
      v: { a: 0, b: 0 }, metas: { a: 20, b: 30 }, alto: 206, manijas: [asaV('a', 130, 180, 3.6, 40, 5), asaV('b', 230, 180, 3.6, 40, 5)],
      dice: v => `A ${v.a} personas, B ${v.b}.`, pista: 'Saca cada porcentaje del tamaño de su propio grupo: así se pasa de partes a personas.' },
    'A: 40 % de 50 son 20. B: 10 % de 300 son 30. B tiene menor parte y más personas.'),
    'En C, 50 % de 20': colM('En C, 50 % de 20 personas votan sí; en D, 30 % de 100. Sube cada columna hasta las personas que votan sí.',
      ['C', 'D'], ['c', 'd'], { c: 10, d: 30 }, 40, 3.6, 5, 10, 'Saca cada porcentaje del tamaño de su propio grupo.', 'C: 10 personas; D: 30. La parte es mayor en C y las personas, en D.'),
    'En E, 12 de 48': pctM('En E, 12 de 48 usan casco; en F, 18 de 40. Corre el corte de cada barra a su porcentaje.', [['E: 12 de 48', 'e', 'fa'], ['F: 18 de 40', 'f', 'fg']], { e: 25, f: 45 }, 5,
      'Divide los que usan casco entre el total de su grupo.', 'E: 25 %; F: 45 %. F gana por 20 puntos porcentuales.'),
    'Revisa y completa': colM('Una gráfica dibujó la barra de 40 más baja que la de 30 porque su eje no avanzaba igual. Sube la barra de 40 a su altura honesta.',
      ['A: 30', 'B: 40'], [30, 'b'], { b: 40 }, 50, 3, 5, 10, 'Con un eje parejo, cada barra mide su dato: lee la raya que le corresponde.', 'En un eje honesto, 40 queda más alto que 30, en la proporción de los datos.'),
    'En el club A, 18 de 60': haz('En el club A, 18 de 60 socios nadan; en el B, 12 de 25. Corre el corte de cada barra del 100 % a la parte que nada.', {
      dib: (v, K) => K.t(20, 30, 'club A: 18 de 60', 's', 'start') + cien(K, 20, 38, 300, 22, v.a, 'fa') + K.t(20, 110, 'club B: 12 de 25', 's', 'start') + cien(K, 20, 118, 300, 22, v.b, 'fg'),
      v: { a: 0, b: 0 }, metas: { a: 30, b: 48 }, alto: 176, manijas: [asaH('a', 20, 300, 49, 0, 100, 2), asaH('b', 20, 300, 129, 0, 100, 2)],
      dice: v => `A ${v.a} %, B ${v.b} %.`, pista: 'Divide los que nadan entre los socios de su propio club.' },
    'A: 18 de 60 = 30 %. B: 12 de 25 = 48 %. Menos socios, pero mayor parte.'),
    '$': Object.assign(haz('En Muestras y conclusiones se juzga qué dice una encuesta. Si los 600 socios de A nadaran como su muestra de 60, ¿cuántos serían? Corre la marca.', {
      dib: (v, K) => { let s = K.t(170, 18, '600 socios: cada bloque, 20', 's tm'); for (let b = 0; b < 30; b++) { const x = 22 + (b % 10) * 30, y = 30 + Math.floor(b / 10) * 22, f = clip((v.n - b * 20) / 20); s += K.r(x, y, 26, 18, 'fc', 3) + (f > 0 ? K.r(x, y, 26 * f, 18, 'fa', 3) : ''); } return s + K.l(20, 120, 320, 120, 'lm') + K.t(20, 140, 0, 's tm') + K.t(320, 140, 600, 's tm'); },
      v: { n: 0 }, metas: { n: 180 }, alto: 150, manijas: [asaH('n', 20, 300, 120, 0, 600, 20)],
      dice: v => `Pintaste ${v.n} socios.`, pista: 'La muestra dice qué parte nada; esa misma parte se toma de los 600.' },
    'El 30 % de 600 son 180: la muestra se estira al grupo entero.'), { prepara: 'icf-ma-datos-3' }),
  });
  EXPLORA['icf-ma-frecuencias-1'].amplia.conecta = 'icf-ma-proporcion-2';   // con la ruta del hilo, Datos va después

  // Qué juego se practica al terminar cada capítulo (la ruta intercala explicación y ejercicios).
  EXPLORA['icf-ma-frecuencias-1'].practica = {
    'Paso a paso: apilar respuestas': ['arma-encuesta'], 'La parte del total: frecuencia relativa': ['urnas-gemelas'], 'Paso a paso: la barra del cien': ['escrutinio-urna'],
    'Paso a paso: hallar el total': ['voto-tardio'], 'Paso a paso: la escalera': ['torniquete'], 'Paso a paso: escribir la solución': ['completa-solucion'], 'Errores comunes con las frecuencias': ['caza-error'],
  };
  EXPLORA['icf-ma-frecuencias-2'].practica = {
    'Paso a paso: los bordes': ['dato-perdido'], 'Paso a paso: armar el histograma': ['funde-intervalos'], 'Paso a paso: escoger el ancho': ['ancho-justo'],
    'Paso a paso: encerrar una subida': ['lupa-tramos'], 'Más difícil: lo que el histograma calla': ['cota-histograma'], 'Paso a paso: escribir lo hallado': ['completa-solucion'], 'Errores comunes con intervalos': ['caza-error'],
  };
  EXPLORA['icf-ma-frecuencias-3'].practica = {
    'Paso a paso: de cantidades a porcentajes': ['estira-al-cien'], 'El eje debe ser justo': ['eje-cortado'], 'Paso a paso: la torta de tres partes': ['torta-al-reves'],
    'Paso a paso: la misma tabla en otra figura': ['bolsa-area'], 'Paso a paso: partes o personas': ['titular-personas'], 'Paso a paso: comparar y escribirlo': ['completa-solucion'], 'Errores comunes al graficar': ['caza-error'],
  };
}
;
//#archivo js/explora-ma-datos.js
// Preicfes · Matemáticas · mundo icf-ma-datos: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
{
  const N = x => String(Math.round(x * 100) / 100);
  const Y0 = 168, H = 136, X0 = 66, W = 250;
  const yDe = (o, x) => Y0 - (Math.max(o.lo || 0, x) - (o.lo || 0)) / (o.hi - (o.lo || 0)) * H;
  const deY = (o, y) => (o.lo || 0) + (Y0 - y) / H * (o.hi - (o.lo || 0));
  // Barras con su eje (de o.lo a o.hi, rayas cada o.st). `anchos` reparte el ancho según el peso; `lin` dibuja la línea del promedio.
  const cajas = o => { const a = o.anchos || o.rot.map(() => 1), t = a.reduce((s, x) => s + x, 0); let x = X0; return a.map(w => { const c = [x, w / t * W]; x += w / t * W; return c; }); };
  const barras = (K, o) => {
    let h = '';
    for (let k = o.lo || 0; k <= o.hi + 1e-6; k += o.st) h += K.l(X0 - 6, yDe(o, k), 320, yDe(o, k), 'ls') + K.t(X0 - 12, yDe(o, k) + 4, N(k), 's tm', 'end');
    cajas(o).forEach(([x, w], i) => {
      const on = Array.isArray(o.on) ? o.on.includes(i) : o.on === i;
      h += K.r(x + (o.anchos ? 2 : 8), yDe(o, o.vals[i]), w - (o.anchos ? 4 : 16), Y0 - yDe(o, o.vals[i]), on ? 'fA' : 'fa', 3) + K.t(x + w / 2, Y0 + 17, o.rot[i], 's');
    });
    if (o.lin != null) h += K.l(X0 - 6, yDe(o, o.lin), 326, yDe(o, o.lin), 'lg d');
    if (o.lin2 != null) h += K.l(X0 - 6, yDe(o, o.lin2), 326, yDe(o, o.lin2), 'lo d');
    return h + (o.nota ? K.t(190, 18, o.nota, 's tg') : '');
  };
  const asaBarra = (k, i, o, paso, min = o.lo || 0) => ({ k, min, max: o.hi, paso, cara: 'v', en: v => { const [x, w] = cajas(o)[i]; return [x + w / 2, yDe(o, v[k])]; }, de: (x, y) => deY(o, y) });
  const asaLinea = (k, o, paso, x = 318) => ({ k, min: o.lo || 0, max: o.hi, paso, cara: 'v', en: v => [x, yDe(o, v[k])], de: (x2, y) => deY(o, y) });
  const sobra = (d, m) => d.reduce((s, x) => s + Math.max(0, x - m), 0), falta = (d, m) => d.reduce((s, x) => s + Math.max(0, m - x), 0);
  const nivel = d => v => `arriba sobran ${N(sobra(d, v.m))}, abajo faltan ${N(falta(d, v.m))}`;
  const nivelDice = d => v => `Arriba sobran ${N(sobra(d, v.m))} y abajo faltan ${N(falta(d, v.m))}.`;

  // Torta con un borde que se gira (g en grados, en el sentido del reloj desde arriba).
  const TC = [170, 104], TR = 78;
  const torta = (K, g, rot) => {
    const m = K.at(TC[0], TC[1], TR * 0.6, 90 - g / 2);
    return K.sec(TC[0], TC[1], TR, 90 - 360, 90 - g, 'fn') + (g > 0.5 ? K.sec(TC[0], TC[1], TR, 90 - g, 90, 'fA') : '') + K.t(m[0], m[1] + 5, rot, 's') + K.t(318, 30, `${N(g)}°`, 'tm', 'end');
  };
  const asaTorta = { k: 'g', min: 0, max: 360, paso: 15, cara: 'xy', en: v => [TC[0] + TR * Math.sin(v.g * Math.PI / 180), TC[1] - TR * Math.cos(v.g * Math.PI / 180)], de: (x, y) => (Math.atan2(x - TC[0], TC[1] - y) * 180 / Math.PI + 360) % 360 };

  // El piso del eje, que se sube o se baja con una perilla a la izquierda.
  const PT = [26, 168, 48];   // x de la perilla, y del piso 0, y del piso más alto
  const asaPiso = max => ({ k: 'p', min: 0, max, paso: 1, cara: 'v', en: v => [PT[0], PT[1] - v.p / max * (PT[1] - PT[2])], de: (x, y) => (PT[1] - y) / (PT[1] - PT[2]) * max });
  const conPiso = (K, o, p) => K.l(PT[0], PT[1], PT[0], PT[2], 'lm') + K.t(PT[0], PT[1] + 18, 'piso', 's tm') + barras(K, { ...o, lo: p, st: Math.max(1, Math.ceil((o.hi - p) / 6)) }) + K.t(190, 18, `A se ve de ${N(o.vals[0] - p)}, B de ${N(o.vals[1] - p)}`, 's tg');

  // Columnas del mismo alto: cada una es el 100 % de su grupo y lo pintado es la parte que cumple.
  const colX = [120, 240];
  const columnas = (K, cs) => cs.map((c, i) => K.r(colX[i] - 34, Y0 - H, 68, H, 'fn', 4) + K.r(colX[i] - 34, Y0 - c.val / c.tot * H, 68, c.val / c.tot * H, 'fA', 4) + K.t(colX[i], Y0 + 17, c.rot, 's') + K.t(colX[i], Y0 - H - 8, `${N(c.val)} de ${c.tot}`, 's tm')).join('') + K.l(40, Y0, 300, Y0, 'lm');
  const asaCol = (k, i, tot, paso) => ({ k, min: 0, max: tot, paso, cara: 'v', en: v => [colX[i], Y0 - v[k] / tot * H], de: (x, y) => (Y0 - y) / H * tot });

  // Una recta de 0 a 12 con los datos apilados y dos marcas que se corren.
  const RX = x => 30 + x / 12 * 280;
  const recta = (K, d, v) => {
    let h = K.l(30, 120, 310, 120, 'lm');
    for (let k = 0; k <= 12; k += 1) h += K.l(RX(k), 116, RX(k), 124, 'lm') + (k % 2 ? '' : K.t(RX(k), 140, k, 's tm'));
    const vistos = {};
    d.forEach(x => { vistos[x] = (vistos[x] || 0) + 1; h += K.c(RX(x), 120 - 12 * vistos[x], 5, 'fA'); });
    h += K.l(RX(v.m), 72, RX(v.m), 118, 'lg d') + K.t(RX(v.m), 50, 'mediana', 's tg');
    return h + K.l(RX(v.o), 122, RX(v.o), 160, 'lo d') + K.t(RX(v.o), 192, 'moda', 's to');
  };

  // ============================================================== Lección 1 · Leer tablas y gráficas (el periódico)
  const F1 = { hi: 8, st: 2, rot: ['mora', 'lulo', 'mango'] };
  const C1 = { hi: 60, st: 10, rot: ['antes', 'ahora'] };
  const V1 = { hi: 60, st: 10, rot: ['antes', 'después', 'vuelta'] };
  const P1 = { hi: 10, st: 2, rot: ['lun', 'mar', 'mié'] };
  const det = id => !!(EXPLORA[id] && EXPLORA[id].detalle);   // los cambios van sobre la explicación detallada (explora-det-icf-ma-datos.js)
  if (det('icf-ma-datos-1')) xpCambia('icf-ma-datos-1', {
    '^': { ...xpHaz('dibujo', '**Tu turno.** Vienes de contar frecuencias: en la tabla, jugos de **mora 4, lulo 7 y mango 2**. Esa tabla se dibuja: sube cada barra hasta su frecuencia.', {
      dib: (v, K) => barras(K, { ...F1, vals: [v.a, v.b, v.c] }), v: { a: 1, b: 1, c: 1 }, metas: { a: 4, b: 7, c: 2 }, alto: 195,
      manijas: [asaBarra('a', 0, F1, 1), asaBarra('b', 1, F1, 1), asaBarra('c', 2, F1, 1)],
      lee: v => `mora ${v.a} · lulo ${v.b} · mango ${v.c}`, dice: v => `Las barras dicen ${v.a}, ${v.b} y ${v.c}.` },
    'Una gráfica de barras es la tabla de frecuencias dibujada: la altura de cada barra es cuántas veces salió.'), conecta: 'icf-ma-frecuencias-1' },
    'Escribe cada cambio con su signo.': xpHaz('dibujo', 'Antes había **50**. Arrastra la barra de ahora hasta que el cambio sea de **−15**.', {
      dib: (v, K) => barras(K, { ...C1, vals: [50, v.b], on: 1 }), v: { b: 50 }, metas: { b: 35 }, alto: 195, manijas: [asaBarra('b', 1, C1, 5)],
      lee: v => `$${v.b} - 50 = ${v.b - 50 > 0 ? '+' : ''}${v.b - 50}$`, dice: v => (v.b > 50 ? `Subió ${v.b - 50}: el cambio lleva signo más.` : v.b < 50 ? `Bajó ${50 - v.b}: el cambio lleva signo menos.` : 'Sin cambio: 0.') },
    'El signo dice hacia dónde va: más si sube, menos si baja. $35 - 50 = -15$.'),
    'Un número pasa de **20** a **50**': xpHaz('dibujo', 'De **20** subió a **50**, un +150 %. Arrastra la tercera barra hasta que baje el **60 %** desde 50, y mira adónde llega.', {
      dib: (v, K) => barras(K, { ...V1, vals: [20, 50, v.c], on: 2 }), v: { c: 50 }, metas: { c: 20 }, alto: 195, manijas: [asaBarra('c', 2, V1, 5)],
      lee: v => `$\\tfrac{${v.c} - 50}{50} = ${N((v.c - 50) / 50 * 100)}\\,\\%$`, dice: v => `Desde 50 el cambio es de ${N((v.c - 50) / 50 * 100)} %.` },
    'Bajar el 60 % desde 50 devuelve a 20: subir 150 % y bajar 60 % se deshacen, porque cada porcentaje mira su propio «antes».'),
    'Calcula cuántos grados mide cada pedazo.': xpHaz('dibujo', 'En un curso de **24**, a **9** les gusta el cine. Gira el borde hasta que el sector del cine mida lo que le toca.', {
      dib: (v, K) => torta(K, v.g, 'cine'), v: { g: 60 }, metas: { g: 135 }, alto: 200, manijas: [asaTorta],
      lee: v => `$\\tfrac{${N(v.g)}}{360}$ de 24 son ${N(v.g / 360 * 24)}`, dice: v => `Ese sector sería de ${N(v.g / 360 * 24)} estudiantes.` },
    '$\\tfrac{9}{24}$ de 360° son 135°: el sector es la misma fracción de la vuelta que el grupo del total.'),
    '$': { ...xpHaz('dibujo', '**Tu turno.** Lo que lees en una gráfica se resume con un número. Barras **2, 9 y 4**: sube la línea hasta que lo que sobra arriba llene lo que falta abajo.', {
      dib: (v, K) => barras(K, { ...P1, vals: [2, 9, 4], lin: v.m }), v: { m: 8 }, metas: { m: 5 }, alto: 195, manijas: [asaLinea('m', P1, 0.5)],
      lee: nivel([2, 9, 4]), dice: nivelDice([2, 9, 4]) },
    'Esa altura pareja es el **promedio**: la próxima lección empieza justo aquí.'), prepara: 'icf-ma-datos-2' },
  });

  // Un eje que no empieza en cero, antes de rotula-eje (que pide hallar el piso y lo que vale cada raya).
  const PISO = ['', 'el eje empieza en 200, no en 0', 'cada raya suma 10', 'A: 200 + 1.5 · 10 = 215', 'de A a B: 2.5 rayas y 25 más', 'piso: 215 − 1.5 · 10 = 200'];
  const pisoDib = (v, K) => barras(K, { lo: 200, hi: 260, st: 10, rot: ['A', 'B', 'C'], vals: [215, 240, 225], on: v.f === 3 || v.f === 5 ? 0 : v.f === 4 ? [0, 1] : -1, nota: PISO[v.f] })
    + (v.f === 1 || v.f === 5 ? K.l(X0 - 6, Y0, 320, Y0, 'la gr') : '') + (v.f === 2 ? K.l(X0 + 2, yDe({ lo: 200, hi: 260 }, 210), X0 + 2, yDe({ lo: 200, hi: 260 }, 220), 'la gr') : '');
  const T1 = { lo: 40, hi: 70, st: 5, rot: ['A', 'B'] };
  if (det('icf-ma-datos-1')) xpCambia('icf-ma-datos-1', {
    'Aquí las rayas van de **12** en 12': viejo => [viejo,
      xpMira('dibujo', 'Algunos ejes **no empiezan en cero**. Antes de leer una barra, mira el número de abajo: ese es el **piso** del eje.', { dib: pisoDib, v: { f: 0 }, alto: 195 }, [
        ['Mira primero el número de abajo del eje. Aquí no es cero: es doscientos.', { f: 1 }],
        ['Cada raya suma diez: doscientos diez, doscientos veinte, y así hasta doscientos sesenta.', { f: 2 }],
        ['La barra A sube raya y media sobre el piso: 200 más 1.5 por 10 da 215.', { f: 3 }, '$200 + 1.5 \\cdot 10 = 215$'],
        ['Al revés: si A vale 215 y B vale 240, entre ellas hay 2.5 rayas y 25 de diferencia.', { f: 4 }, '$25 \\div 2.5 = 10$ por raya'],
        ['Para hallar el piso, bájate desde A: le quitas sus 1.5 rayas de 10 y llegas a 200.', { f: 5 }, '$215 - 1.5 \\cdot 10 = 200$'],
      ], 'Valor = piso + rayas · lo que vale cada raya. Con dos barras conocidas salen la raya y el piso.'),
      xpHaz('dibujo', 'Este eje empieza en **40** y cada raya vale **5**. Sube la barra B hasta **57.5**.', {
        dib: (v, K) => barras(K, { ...T1, vals: [50, v.b], on: 1 }), v: { b: 45 }, metas: { b: 57.5 }, alto: 195, manijas: [asaBarra('b', 1, T1, 2.5, 40)],
        lee: v => `$40 + ${N((v.b - 40) / 5)} \\cdot 5 = ${N(v.b)}$`, dice: v => `B sube ${N((v.b - 40) / 5)} rayas sobre el piso: vale ${N(v.b)}.` },
      'Se cuenta desde el piso: 40 + 3.5 · 5 = 57.5. Leída desde cero, la barra engaña.')],
  });

  // ============================================================== Lección 2 · Promedio, mediana y moda (el estadio)
  const G2 = { hi: 8, st: 2, rot: ['1', '2', '3', '4'] };
  const D2 = { hi: 8, st: 2, rot: ['Ana', 'Beto', 'Caro', 'Dani', 'cada uno'] };
  const W2 = { hi: 5, st: 1, rot: ['taller 30 %', 'examen 70 %'], anchos: [30, 70] };
  const E2 = { hi: 40, st: 10, rot: ['1', '2', '3', '4', '5'] };
  const K2 = { lo: 50, hi: 90, st: 10, rot: ['20 personas', '5'], anchos: [20, 5] };
  const H2 = { hi: 10, st: 2, rot: ['1', '2', '3', '4'] };
  const O2 = { hi: 32, st: 8, rot: ['1.º', '2.º', '3.º', '4.º'] };
  const M2 = { hi: 20, st: 4, rot: ['1', '2', '3', '4', '5'] };
  const P2 = { hi: 5, st: 1, rot: ['nota', '30 %'] };
  const kilos = d => [20 * Math.max(0, 60 - d) + 5 * Math.max(0, 80 - d), 20 * Math.max(0, d - 60) + 5 * Math.max(0, d - 80)];
  if (det('icf-ma-datos-2')) xpCambia('icf-ma-datos-2', {
    '^': { ...xpHaz('dibujo', '**Tu turno.** De frecuencias: **3** jugadoras hicieron **2** goles y **1** hizo **6**. Las cuatro son barras: sube la línea a su promedio.', {
      dib: (v, K) => barras(K, { ...G2, vals: [2, 2, 2, 6], lin: v.m }), v: { m: 4 }, metas: { m: 3 }, alto: 195, manijas: [asaLinea('m', G2, 0.5)],
      lee: nivel([2, 2, 2, 6]), dice: nivelDice([2, 2, 2, 6]) },
    'No es 4, la mitad entre 2 y 6: el 2 sale tres veces y pesa más. $\\tfrac{3 \\cdot 2 + 6}{4} = 3$.'), conecta: 'icf-ma-frecuencias-1' },
    'Cuatro hermanos tienen 2, 6, 3 y 5 dulces': xpHaz('dibujo', 'Cuatro hermanos tienen **2, 6, 3 y 5** dulces. Si los juntan y los reparten parejo, ¿cuánto le toca a cada uno? Sube su barra.', {
      dib: (v, K) => barras(K, { ...D2, vals: [2, 6, 3, 5, v.c], on: 4 }), v: { c: 1 }, metas: { c: 4 }, alto: 195, manijas: [asaBarra('c', 4, D2, 0.5)],
      lee: v => `$4 \\cdot ${N(v.c)} = ${N(4 * v.c)}$ de 16 dulces`, dice: v => (4 * v.c < 16 ? `Sobran ${N(16 - 4 * v.c)} dulces sin repartir.` : 4 * v.c > 16 ? `Faltan ${N(4 * v.c - 16)} dulces.` : 'Alcanza justo.') },
    'Juntos son 16 y $16 \\div 4 = 4$: el promedio es lo que le toca a cada uno al repartir parejo.'),
    'Con estos datos, 8, 2, 6, 2, 10 y 5': xpHaz('dibujo', 'Datos: **8, 2, 6, 2, 10 y 5**. Corre la marca de la **mediana** y la de la **moda** hasta su lugar en la recta.', {
      dib: (v, K) => recta(K, [8, 2, 6, 2, 10, 5], v), v: { m: 9, o: 11 }, metas: { m: 5.5, o: 2 }, alto: 200,
      manijas: [{ k: 'm', min: 0, max: 12, paso: 0.5, cara: 'h', en: v => [RX(v.m), 72], de: x => (x - 30) / 280 * 12 }, { k: 'o', min: 0, max: 12, paso: 0.5, cara: 'h', en: v => [RX(v.o), 160], de: x => (x - 30) / 280 * 12 }],
      lee: v => `mediana ${N(v.m)} · moda ${N(v.o)}`, dice: v => `A la izquierda de la mediana quedan ${[8, 2, 6, 2, 10, 5].filter(x => x < v.m).length} datos.` },
    'Ordenados: 2, 2, 5, 6, 8, 10. La mediana queda entre 5 y 6, en 5.5; la moda es el 2, la pila más alta.'),
    'Ordena de menor a mayor **30, 18, 25 y 18**': xpHaz('dibujo', 'Datos **30, 18, 25 y 18**. Ordenados quedan en escalera: sube cada barra hasta su dato, del menor al mayor.', {
      dib: (v, K) => barras(K, { ...O2, vals: [v.a, v.b, v.c, v.d], on: [0, 1, 2, 3] }), v: { a: 10, b: 10, c: 10, d: 10 }, metas: { a: 18, b: 18, c: 25, d: 30 }, alto: 195,
      manijas: [asaBarra('a', 0, O2, 1), asaBarra('b', 1, O2, 1), asaBarra('c', 2, O2, 1), asaBarra('d', 3, O2, 1)],
      lee: v => `${v.a}, ${v.b}, ${v.c}, ${v.d}`, dice: v => (v.a <= v.b && v.b <= v.c && v.c <= v.d ? 'La escalera sube: van en orden.' : 'Alguna barra baja: la escalera no va en orden.') },
    'En orden: 18, 18, 25, 30. El 18 que se repite va dos veces, una al lado de la otra.'),
    'Ordena de menor a mayor **12, 7, 19, 7 y 15**': xpHaz('dibujo', 'Datos **12, 7, 19, 7 y 15**. Lleva la línea a la **mediana**: tiene que dejar dos barras por debajo y dos por encima.', {
      dib: (v, K) => barras(K, { ...M2, vals: [12, 7, 19, 7, 15], lin: v.m }), v: { m: 7 }, metas: { m: 12 }, alto: 195, manijas: [asaLinea('m', M2, 1)],
      lee: v => `debajo ${[12, 7, 19, 7, 15].filter(x => x < v.m).length} · encima ${[12, 7, 19, 7, 15].filter(x => x > v.m).length}`, dice: v => `Debajo de la línea quedan ${[12, 7, 19, 7, 15].filter(x => x < v.m).length} barras y encima ${[12, 7, 19, 7, 15].filter(x => x > v.m).length}.` },
    'Ordenados: 7, 7, 12, 15, 19. La mediana es 12, el del centro: dos datos abajo y dos arriba.'),
    'Completa las tres cuentas.': xpHaz('dibujo', 'El **30 %** se escribe **0.3**. Una nota vale **5**: sube la barra hasta el **30 %** de esa nota.', {
      dib: (v, K) => barras(K, { ...P2, vals: [5, v.c], on: 1 }), v: { c: 4 }, metas: { c: 1.5 }, alto: 195, manijas: [asaBarra('c', 1, P2, 0.1)],
      lee: v => `$\\tfrac{${N(v.c)}}{5} = ${N(v.c / 5 * 100)}\\,\\%$`, dice: v => `Esa barra es el ${N(v.c / 5 * 100)} % de la nota.` },
    '$0.3 \\cdot 5 = 1.5$: tomar el 30 % de algo es multiplicarlo por 0.3.'),
    'En el taller, que vale el 30 %': xpHaz('dibujo', 'Taller **5** (vale **30 %**) y examen **3** (vale **70 %**): cada barra es tan ancha como su peso. Sube la línea hasta la nota definitiva.', {
      dib: (v, K) => barras(K, { ...W2, vals: [5, 3], lin: v.d }), v: { d: 4.5 }, metas: { d: 3.6 }, alto: 195, manijas: [asaLinea('d', W2, 0.1)],
      lee: v => `arriba $0.3 \\cdot ${N(Math.max(0, 5 - v.d))}$, abajo $0.7 \\cdot ${N(Math.max(0, v.d - 3))}$`, dice: v => `Sobra ${N(0.3 * Math.max(0, 5 - v.d))} arriba y falta ${N(0.7 * Math.max(0, v.d - 3))} abajo.` },
    'La barra ancha pesa más y jala la línea: $0.3 \\cdot 5 + 0.7 \\cdot 3 = 3.6$, más cerca del 3 que del 5.'),
    'En **5, 8, 8, 11, 18** el 18 se copió': xpHaz('dibujo', 'En **5, 8, 8, 11, 18** el 18 se copió como **38**. Lleva la línea del **promedio** (derecha) y la de la **mediana** (izquierda) a lo que da la lista mal copiada.', {
      dib: (v, K) => barras(K, { ...E2, vals: [5, 8, 8, 11, 38], on: 4, lin: v.p, lin2: v.m }), v: { p: 8, m: 14 }, metas: { p: 14, m: 8 }, alto: 195,
      manijas: [asaLinea('p', E2, 1, 318), asaLinea('m', E2, 1, 36)],
      lee: v => `promedio ${v.p} · mediana ${v.m}`, dice: v => `Con la línea en ${v.p} arriba sobran ${sobra([5, 8, 8, 11, 38], v.p)} y abajo faltan ${falta([5, 8, 8, 11, 38], v.p)}.` },
    'El 38 sube el promedio de 10 a 14, pero la mediana sigue en 8: el del centro no cambia.'),
    'Un grupo de 20 personas promedia 60 kg': xpHaz('dibujo', '**20** personas promedian **60** kg y otras **5** promedian **80** kg. Cada bloque es tan ancho como su grupo: sube la línea al promedio de las 25.', {
      dib: (v, K) => barras(K, { ...K2, vals: [60, 80], lin: v.d }), v: { d: 70 }, metas: { d: 64 }, alto: 195, manijas: [asaLinea('d', K2, 1)],
      lee: v => `arriba sobran ${kilos(v.d)[0]} kg · abajo faltan ${kilos(v.d)[1]} kg`, dice: v => `Sobran ${kilos(v.d)[0]} kg arriba y faltan ${kilos(v.d)[1]} abajo.` },
    'No es 70, el punto medio: $\\tfrac{20 \\cdot 60 + 5 \\cdot 80}{25} = 64$. El grupo grande jala el promedio.'),
    '$': { ...xpHaz('dibujo', '**Tu turno.** Estos datos salen de **4** hinchas en el estadio: **3, 5, 4 y 8** partidos al mes. Sube la línea a su promedio.', {
      dib: (v, K) => barras(K, { ...H2, vals: [3, 5, 4, 8], lin: v.m }), v: { m: 8 }, metas: { m: 5 }, alto: 195, manijas: [asaLinea('m', H2, 0.5)],
      lee: nivel([3, 5, 4, 8]), dice: nivelDice([3, 5, 4, 8]) },
    'Promedio 5, pero solo de quienes estaban en el estadio. Si esa muestra sirve para toda la ciudad, lo verás en la próxima lección.'), prepara: 'icf-ma-datos-3' },
  });

  // ============================================================== Lección 3 · Muestras y conclusiones (la encuestadora)
  const S3 = { hi: 24, st: 4, rot: ['1', '2', '3', '4', '5'] };
  const T3 = { hi: 30, st: 2, lo: 18, rot: ['A', 'B'] };
  const R3 = { hi: 100, st: 20, rot: ['rojo', 'azul'] };
  const M3 = { hi: 80, st: 20, rot: ['10 y 11', '8 y 9', 'otros'] };
  const Z3 = { hi: 10, st: 2, rot: ['1', '2', '3'] };
  if (det('icf-ma-datos-3')) xpCambia('icf-ma-datos-3', {
    '^': { ...xpHaz('dibujo', '**Tu turno.** De la lección anterior: un dato raro jala el promedio. Horas de sueño: **6, 7, 7, 8** y alguien anotó **22**. Lleva la línea al promedio.', {
      dib: (v, K) => barras(K, { ...S3, vals: [6, 7, 7, 8, 22], on: 4, lin: v.m }), v: { m: 7 }, metas: { m: 10 }, alto: 195, manijas: [asaLinea('m', S3, 0.5)],
      lee: nivel([6, 7, 7, 8, 22]), dice: nivelDice([6, 7, 7, 8, 22]) },
    'Da 10 horas, y casi nadie duerme así. Antes de concluir algo de una encuesta, mira de dónde salen sus datos.'), conecta: 'icf-ma-datos-2' },
    'Baja el piso del eje hasta que el dibujo deje de engañar': xpHaz('dibujo', 'La tienda A vendió **30** y la B, **36**. Baja el piso del eje con la perilla de la izquierda hasta que el dibujo deje de engañar.', {
      dib: (v, K) => conPiso(K, { hi: 40, rot: ['A', 'B'], vals: [30, 36] }, v.p), v: { p: 27 }, metas: { p: 0 }, alto: 200, manijas: [asaPiso(28)],
      lee: v => `B se ve $\\tfrac{${36 - v.p}}{${30 - v.p}} = ${N((36 - v.p) / (30 - v.p))}$ veces A`, dice: v => `En el dibujo B parece ${N((36 - v.p) / (30 - v.p))} veces A; de verdad es 1.2 veces.` },
    'Con el piso en 0, B se ve 1.2 veces A, que es la verdad: vendió un 20 % más, no el triple.'),
    'Mueve el **piso** hasta que B parezca **5 veces**': xpHaz('dibujo', 'A vale **33** y B vale **45**. Sube el **piso** hasta que B parezca **5 veces** más alta que A.', {
      dib: (v, K) => conPiso(K, { hi: 48, rot: ['A', 'B'], vals: [33, 45] }, v.p), v: { p: 0 }, metas: { p: 30 }, alto: 200, manijas: [asaPiso(32)],
      lee: v => `$\\tfrac{45 - ${v.p}}{33 - ${v.p}} = ${N((45 - v.p) / (33 - v.p))}$`, dice: v => `B sobresale ${45 - v.p} y A, ${33 - v.p}.` },
    'Con el piso en 30, A sobresale 3 y B 15, cinco veces más. Y de verdad B solo tiene 12 más que A.'),
    'Un eje empieza en 18': xpHaz('dibujo', 'El eje empieza en **18** y A vendió **20**. Sube la barra de B hasta que **parezca 4 veces** la de A, y lee cuánto vendió de verdad.', {
      dib: (v, K) => barras(K, { ...T3, vals: [20, v.b], on: 1 }), v: { b: 20 }, metas: { b: 26 }, alto: 195, manijas: [asaBarra('b', 1, T3, 1, 18)],
      lee: v => `en el dibujo $\\tfrac{${v.b - 18}}{2}$ · de verdad $\\tfrac{${v.b}}{20}$`, dice: v => `Se ve ${N((v.b - 18) / 2)} veces A; de verdad vende ${N(v.b / 20)} veces.` },
    'Se ve 4 veces más alta con 26 contra 20, pero B vendió solo un 30 % más que A.'),
    'El equipo rojo ganó 12 de sus 20': xpHaz('dibujo', 'El rojo ganó **12 de 20** partidos y el azul **15 de 30**. Sube cada barra hasta el porcentaje de partidos que ganó.', {
      dib: (v, K) => barras(K, { ...R3, vals: [v.r, v.a], on: [0, 1] }), v: { r: 20, a: 20 }, metas: { r: 60, a: 50 }, alto: 195, manijas: [asaBarra('r', 0, R3, 5), asaBarra('a', 1, R3, 5)],
      lee: v => `rojo ${v.r} % · azul ${v.a} %`, dice: v => `${v.r} % de 20 son ${N(v.r / 5)}; ${v.a} % de 30 son ${N(v.a * 0.3)}.` },
    'Rojo 60 % y azul 50 %: el azul ganó más partidos, pero una parte menor de los suyos.'),
    'En el grupo A, **21 de 28** reciclan': xpHaz('dibujo', 'En el grupo A, **21 de 28** reciclan. En B hay **40**. Sube la parte pintada de B hasta tener la **misma proporción**.', {
      dib: (v, K) => columnas(K, [{ val: 21, tot: 28, rot: 'grupo A' }, { val: v.b, tot: 40, rot: 'grupo B' }]), v: { b: 10 }, metas: { b: 30 }, alto: 195, manijas: [asaCol('b', 1, 40, 1)],
      lee: v => `$\\tfrac{21}{28}$ frente a $\\tfrac{${v.b}}{40}$`, dice: v => `B recicla el ${N(v.b / 40 * 100)} %; A, el 75 %.` },
    '$\\tfrac{21}{28} = 75\\,\\%$ y el 75 % de 40 son 30: las dos columnas quedan pintadas a la misma altura.'),
    'Hay **70 %** en grado 10 y 11': xpHaz('dibujo', 'Hay **70 %** en grado 10 y 11, **25 %** en 8 y 9, y **5 %** en otros. Sube cada barra para una muestra de **80** con esa mezcla.', {
      dib: (v, K) => barras(K, { ...M3, vals: [v.a, v.b, v.c], on: [0, 1, 2] }), v: { a: 30, b: 30, c: 20 }, metas: { a: 56, b: 20, c: 4 }, alto: 195,
      manijas: [asaBarra('a', 0, M3, 2), asaBarra('b', 1, M3, 2), asaBarra('c', 2, M3, 2)],
      lee: v => `${v.a} + ${v.b} + ${v.c} = ${v.a + v.b + v.c}`, dice: v => `Así serían ${N(v.a / 0.8)} %, ${N(v.b / 0.8)} % y ${N(v.c / 0.8)} %.` },
    'El 70 % de 80 son 56, el 25 % son 20 y el 5 % son 4: la muestra tiene la misma mezcla que el colegio.'),
    'Una ciudad tiene 30 000 jóvenes': xpHaz('dibujo', 'Una ciudad tiene **30 000** jóvenes. De **200** sorteados, **50** montan en bici a diario. Sube la columna de la ciudad (en miles) hasta tu estimación.', {
      dib: (v, K) => columnas(K, [{ val: 50, tot: 200, rot: 'muestra' }, { val: v.c, tot: 30, rot: 'ciudad (miles)' }]), v: { c: 15 }, metas: { c: 7.5 }, alto: 195, manijas: [asaCol('c', 1, 30, 0.5)],
      lee: v => `$\\tfrac{50}{200}$ frente a $\\tfrac{${N(v.c)}}{30}$`, dice: v => `En la ciudad serían el ${N(v.c / 30 * 100)} %; en la muestra, el 25 %.` },
    'En la muestra monta el 25 %, y el 25 % de 30 000 son 7 500 jóvenes. Vale si el sorteo fue entre todos.'),
    '$': { ...xpHaz('dibujo', '**Tu turno.** Lo que sigue es medir cuánto se **separan** los datos. Barras **2, 6 y 10**: lleva la línea al promedio y mira cuánto se aleja cada una.', {
      dib: (v, K) => barras(K, { ...Z3, vals: [2, 6, 10], lin: v.m }), v: { m: 9 }, metas: { m: 6 }, alto: 195, manijas: [asaLinea('m', Z3, 0.5)],
      lee: v => `distancias ${[2, 6, 10].map(d => N(Math.abs(d - v.m))).join(', ')}`, dice: nivelDice([2, 6, 10]) },
    'Promedio 6, y las barras se alejan 4, 0 y 4: esa distancia al promedio es la **dispersión**, el tema que sigue.'), prepara: 'icf-ma-dispersion-1' },
  });

  // Los ejercicios nuevos, cada uno tras el capítulo que practica (la zona de examen sigue cerrando la lección).
  if (det('icf-ma-datos-1')) EXPLORA['icf-ma-datos-1'].practica = {
    'Paso a paso: leer entre las rayas': ['rotula-eje'], 'Paso a paso: dibujar una tabla': ['tabla-manchada'], 'Paso a paso: subir y volver': ['vuelve-precio'],
    'Paso a paso: la línea que sube': ['titular-contra'], 'La torta': ['torta-desde-barras'], 'Paso a paso: de la tabla a la torta': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };
  if (det('icf-ma-datos-2')) EXPLORA['icf-ma-datos-2'].practica = {
    'Paso a paso: el centro de muchos': ['marcador-danado'], 'Paso a paso: tres resúmenes': ['cinco-notas'], 'El dato que jala y el que pesa': ['boletin-ponderado'],
    'Paso a paso: qué cambia y qué no': ['balancin-datos'], 'Más difícil: juntar dos grupos': ['estadio-promedio'], 'Paso a paso: escribir la solución': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };
  if (det('icf-ma-datos-3')) EXPLORA['icf-ma-datos-3'].practica = {
    'Paso a paso: cortar el eje': ['afiche-piso'], 'Grupos de distinto tamaño': ['junta-sondeos'], 'Paso a paso: la misma proporción': ['mayoria-barrios'],
    'Paso a paso: una muestra con la misma mezcla': ['encuesta-estadio'], 'Más difícil: lo que sí se concluye': ['lago-marcados'], 'Paso a paso: escribir la conclusión': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };
}
;
//#archivo js/explora-ma-dispersion.js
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
;
//#archivo js/explora-ma-azar.js
// Preicfes · Matemáticas · mundo icf-ma-azar: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Cuatro puestas en escena: la heladería de la feria (sumar o multiplicar), la carpa de premios (puestos, filas y grupos),
// la ruleta nocturna (favorables entre posibles) y la libreta de doble entrada (tablas, ramas y cosas que no se afectan).
(() => {
  // Los pasos que se cambian son los de la versión ampliada (js/explora-det-icf-ma-azar.js); sin ella no hay nada que cambiar.
  if (typeof XP_DETALLE === 'undefined' || !XP_DETALLE['icf-ma-azar-1']) return;
  const R = Math.round;
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
  const riel = (K, x0, x1, y, n) => {
    let s = K.l(x0, y, x1, y, 'lm gr');
    for (let i = 0; i <= n; i++) { const x = x0 + i / n * (x1 - x0); s += K.l(x, y - 3, x, y + 3, 'lm'); }
    return s;
  };
  // Manija que corre en línea recta: horizontal (o vertical con cara 'v'), de min a max, dx por paso.
  const man = (k, min, max, x0, dx, y, cara = 'h') => (cara === 'h'
    ? { k, min, max, paso: 1, cara, en: v => [x0 + (v[k] - min) * dx, y], de: x => (x - x0) / dx + min }
    : { k, min, max, paso: 1, cara, en: v => [y, x0 + (v[k] - min) * dx], de: (x, yy) => (yy - x0) / dx + min });
  const fija = (id, con, pre) => { const L = EXPLORA[id]; if (con) L.pasos[1].conecta = con; L.pasos[L.pasos.length - 2].prepara = pre; };

  // ═════════════ Lección 1 · la heladería de la feria ═════════════
  const copa = (K, x, y, c = 'fa') => K.p([[x - 7, y - 4], [x + 7, y - 4], [x + 2, y + 9], [x - 2, y + 9]], 'fc') + K.c(x, y - 8, 6, c);
  const vitrina = (v, K) => {
    const a = R(v.a), b = R(v.b);
    let s = K.t(64, 22, 'sabores', 's tm') + K.t(170, 22, 'toppings', 's tm');
    for (let j = 0; j < b; j++) s += K.p([[122 + j * 30 - 6, 44], [122 + j * 30 + 6, 44], [122 + j * 30, 33]], 'fg');
    for (let i = 0; i < a; i++) { s += K.c(80, 66 + i * 30, 8, 'ff'); for (let j = 0; j < b; j++) s += copa(K, 122 + j * 30, 68 + i * 30); }
    s += K.t(170, 168, `${a} · ${b} = ${a * b} copas`, 'b ta');
    if (v.s > 0.5) s += K.t(170, 192, `una sola cosa: ${a} + ${b} = ${a + b}`, 's tg');
    return s;
  };
  const llantas = (v, K) => {
    const c = R(v.c);
    let s = K.t(20, 20, '5 colores por 3 sillas, en cada tabla', 's tm', 'start');
    for (let t = 0; t < c; t++) {
      const x0 = 30 + t * 48;
      s += K.r(x0 - 2, 30, 34, 54, 'fc', 4);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) s += K.r(x0 + j * 10 + 1, 33 + i * 10, 8, 8, 'fa', 2);
      s += K.t(x0 + 15, 100, `ll. ${t + 1}`, 's tm');
    }
    return s + riel(K, 45, 285, 124, 5) + K.t(170, 154, `5 · 3 · ${c} = ${15 * c} modelos`, 'b ta');
  };
  const estante = (v, K) => {
    const r = R(v.r);
    let s = K.t(170, 30, `una sola cosa: 6 + ${r} = ${6 + r}`, 'b') + K.l(20, 104, 320, 104, 'lm');
    for (let i = 0; i < 6; i++) s += K.r(30 + i * 18, 50, 14, 54, 'fa', 2);
    for (let i = 0; i < r; i++) s += K.r(30 + (6 + i) * 18, 74, 14, 30, 'fg', 2);
    s += K.t(81, 122, 'libros', 's ta') + (r > 1 ? K.t(30 + (6 + r / 2) * 18, 122, 'revistas', 's tg') : '');
    return s + riel(K, 138, 282, 148, 8);
  };
  const tramos = (v, K) => {
    const k = R(v.k), A = [30, 70], P = [170, 70], B = [310, 70];
    let s = '';
    for (let i = 0; i < 4; i++) s += K.pl([A, [100, 46 + i * 16], P], 'la');
    for (let i = 0; i < k; i++) s += K.pl([P, [240, 70 - (k - 1) * 7 + i * 14], B], 'lg');
    for (let i = 0; i < 2; i++) s += K.pl([A, [170, 124 + i * 10], B], 'lm d');
    s += K.c(...A, 9, 'ff') + K.c(...P, 9, 'fc') + K.c(...B, 9, 'ff');
    s += K.t(34, 98, 'colegio', 's tm') + K.t(170, 32, 'plaza', 's tm') + K.t(304, 98, 'biblioteca', 's tm');
    return s + riel(K, 60, 270, 160, 7) + K.t(170, 186, `4 · ${k} + 2 = ${4 * k + 2}`, 'b ta');
  };
  const LET = 'MNPQRSTUV';
  const casilleros = (v, K) => {
    const n = R(v.n);
    let s = '';
    for (let i = 0; i < n; i++) s += K.r(26 + i * 32, 22, 26, 26, 'fc', 5) + K.t(39 + i * 32, 41, LET[i], 's');
    s += riel(K, 84, 308, 62, 7);
    const caja = (x, val, et) => K.r(x - 26, 82, 52, 40, 'fa', 6) + K.t(x, 108, val, 'b') + K.t(x, 140, et, 's tm');
    s += caja(60, n, 'letra 1') + K.t(102, 108, '·', 'b') + caja(144, n - 1, 'letra 2') + K.t(186, 108, '·', 'b') + caja(228, 4, 'número');
    return s + K.t(170, 172, `${n} · ${n - 1} · 4 = ${n * (n - 1) * 4}`, 'b ta');
  };
  const ruedas = (v, K) => {
    const n = R(v.n);
    let s = K.t(20, 20, 'rueda 1: cualquiera', 's tm', 'start') + K.t(20, 84, 'rueda 2: solo impares', 's tm', 'start');
    for (let i = 1; i <= n; i++) {
      const x = 8 + i * 24;
      s += K.r(x - 10, 30, 20, 22, 'fa', 4) + K.t(x, 46, i, 's') + K.r(x - 10, 94, 20, 22, i % 2 ? 'fg' : 'fc', 4) + K.t(x, 110, i, 's');
    }
    return s + riel(K, 80, 296, 138, 9) + K.t(170, 166, `${n} · ${Math.ceil(n / 2)} = ${n * Math.ceil(n / 2)}`, 'b ta');
  };
  const venn = (v, K) => {
    const x = R(v.x), cb = 250 - x * 14;
    let s = K.arc(120, 80, 58, 0, 360, 'la gr') + K.arc(cb, 80, 46, 0, 360, 'lg gr');
    s += K.t(100, 14, 'cantan: 10', 's ta') + K.t(Math.min(cb + 20, 296), 24, 'bailan: 7', 's tg');
    s += K.t(92, 86, 10 - x, 'b ta') + K.t(cb + 18, 86, 7 - x, 'b tg') + (x ? K.t((cb - 46 + 178) / 2, 86, x, 'b') : '');
    return s + K.t(170, 182, `10 + 7 − ${x} = ${17 - x}`, 'b');
  };
  // Las ocho formas de responder tres preguntas de sí (S) o no (N), en desorden: solo una no tiene ningún «sí».
  const FORMAS = ['SNS', 'NNS', 'SSS', 'NSN', 'NNN', 'SSN', 'NSS', 'SNN'];
  const placa = (v, K) => {
    const n = R(v.n), c = 15;
    let s = K.t(30, 20, 'la fila y la columna de la A', 's tm', 'start');
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += K.r(30 + j * c, 30 + i * c, c - 2, c - 2, i === 0 || j === 0 ? 'fa' : 'fc', 2);
    s += K.t(180, 60, `en total: ${n} · ${n} = ${n * n}`, 's', 'start') + K.t(180, 88, `sin A: ${n - 1} · ${n - 1} = ${(n - 1) ** 2}`, 's tm', 'start');
    s += K.t(180, 116, `con alguna A: ${2 * n - 1}`, 's ta', 'start');
    return s + riel(K, 60, 150, 168, 6);
  };

  xpCambia('icf-ma-azar-1', {
    '^': xpMira('dibujo', 'En la **heladería de la feria** cada copa junta **un sabor y un topping**. Mira cómo crece la vitrina cuando hay más de cada cosa.', { dib: vitrina, v: { a: 1, b: 1, s: 0 }, alto: 200 }, [
      ['En «Operar por partes» un rectángulo de 3 por 4 tenía 12 cuadritos. Aquí cada cuadrito es una copa.', {}],
      ['Con 1 sabor y 1 topping hay una sola copa.', {}],
      ['Con 3 sabores, una columna de tres copas.', { a: 3 }],
      ['Con 4 toppings, cada sabor sale cuatro veces: 3 · 4 = 12 copas.', { b: 4 }, '$3 \\cdot 4 = 12$'],
      ['Si en cambio se pide una sola cosa suelta, hay 3 + 4 = 7 pedidos.', { s: 1 }, '$3 + 4 = 7$'],
    ], 'Sabor **y** topping: se multiplica. Un sabor **o** un topping solo: se suma.'),
    'Una bicicleta lleva **5** colores': xpHaz('dibujo', 'Una bicicleta lleva **5** colores, **3** sillas y un tipo de llanta: hay **45** modelos. Arrastra cuántas llantas hay.', {
      dib: llantas, v: { c: 1 }, alto: 168, metas: { c: 3 }, manijas: [man('c', 1, 6, 45, 48, 124)],
      lee: v => `$5 \\cdot 3 \\cdot ${v.c} = ${15 * v.c}$`, dice: v => `Cada llanta suma otra tabla de 15 modelos: van ${15 * v.c}.`,
    }, '$5 \\cdot 3 \\cdot 3 = 45$: la elección que falta se halla dividiendo.'),
    '6 libros y 3 revistas': xpHaz('dibujo', 'Llevas **una sola** cosa del estante: un libro **o** una revista. Hay **6** libros. Arrastra las revistas hasta que haya **10** opciones.', {
      dib: estante, v: { r: 0 }, alto: 160, metas: { r: 4 }, manijas: [man('r', 0, 8, 138, 18, 148)],
      lee: v => `$6 + ${v.r} = ${6 + v.r}$`, dice: v => (v.r ? `Te llevas una sola cosa: 6 libros más ${v.r} revistas.` : 'Arrastra la raya del estante para poner revistas.'),
    }, '$6 + 4 = 10$: escoger una sola cosa suma las opciones.'),
    'Del colegio a la biblioteca': xpHaz('dibujo', 'Pasando por la plaza hay **4** calles y luego otras; directo hay **2**. Arrastra las calles del segundo tramo hasta que haya **14** maneras.', {
      dib: tramos, v: { k: 1 }, alto: 196, metas: { k: 3 }, manijas: [man('k', 1, 8, 60, 30, 160)],
      lee: v => `$4 \\cdot ${v.k} + 2 = ${4 * v.k + 2}$`, dice: v => `Por la plaza: 4 por ${v.k}. Directo se suman 2 aparte.`,
    }, 'Tramos seguidos se multiplican y el camino aparte se suma: $4 \\cdot 3 + 2 = 14$.'),
    'Un casillero usa dos letras': xpHaz('dibujo', 'Un casillero usa dos letras **distintas** y un número del 1 al 4. Hay **120** casilleros. Arrastra cuántas letras hay.', {
      dib: casilleros, v: { n: 2 }, alto: 186, metas: { n: 6 }, manijas: [man('n', 2, 9, 84, 32, 62)],
      lee: v => `$${v.n} \\cdot ${v.n - 1} \\cdot 4 = ${v.n * (v.n - 1) * 4}$`, dice: v => `La segunda letra pierde la primera: ${v.n} y luego ${v.n - 1}.`,
    }, '$6 \\cdot 5 \\cdot 4 = 120$: sin repetir, cada casilla tiene una opción menos.'),
    'Dos ruedas del 1 al 7': xpHaz('dibujo', 'Dos ruedas van del 1 al mismo número y la **segunda** solo acepta **impares**. Hay **45** claves. Arrastra hasta qué número llegan.', {
      dib: ruedas, v: { n: 3 }, alto: 176, metas: { n: 9 }, manijas: [man('n', 3, 12, 80, 24, 138)],
      lee: v => `$${v.n} \\cdot ${Math.ceil(v.n / 2)} = ${v.n * Math.ceil(v.n / 2)}$`, dice: v => `La primera tiene ${v.n} opciones; la segunda, solo ${Math.ceil(v.n / 2)} impares.`,
    }, 'La casilla con regla pierde opciones y la otra queda igual: $9 \\cdot 5 = 45$.'),
    '10 cantan, 7 bailan': xpHaz('dibujo', '**10** cantan y **7** bailan, y hacen alguna de las dos **14** personas. Corre el círculo del baile hasta que el cruce cuente bien.', {
      dib: venn, v: { x: 0 }, alto: 196, metas: { x: 3 }, manijas: [man('x', 0, 7, 250, -14, 146)],
      lee: v => `$10 + 7 - ${v.x} = ${17 - v.x}$`, dice: v => (v.x ? `Hay ${v.x} en el cruce: al sumar se contaron dos veces.` : 'Sin cruce, nadie hace las dos cosas.'),
    }, 'Los del cruce se cuentan dos veces al sumar: $10 + 7 - 3 = 14$.'),
    'Ahora son **tres** preguntas': xpHaz('rejilla', 'Un formulario tiene **3** preguntas de sí (S) o no (N). Toca **todas** las formas de responder que tienen **al menos un** «sí».', {
      f: 2, c: 4, celda: i => FORMAS[i], meta: FORMAS.map((x, i) => (x.includes('S') ? i : -1)).filter(i => i >= 0),
      lee: c => `$${c.filter(x => x === 1).length} \\text{ de } 2^3 = 8$`, dice: c => `${c.filter(x => x === 1).length} formas marcadas.`,
      pista: 'Busca la única forma que no sirve: la que no tiene ninguna S.',
    }, '$2^3 = 8$ formas y solo NNN no tiene ningún «sí»: $8 - 1 = 7$. Al menos uno es todo menos ninguno.'),
    'Un tablero de luces puede quedar': xpHaz('hoja', 'Un tablero de luces que se prenden o se apagan puede quedar de **128** maneras. Toca el renglón donde está el error.', {
      modo: 'toca', meta: [1], paras: [['Cada luz tiene 2 opciones: prendida o apagada.'], ['Con n luces hay 2 · n maneras de dejar el tablero.'], ['Entonces 2 · n = 128 y el tablero tiene 64 luces.']],
      pista: 'Pon una luz más: ¿las maneras aumentan en 2 o se duplican?',
    }, 'Cada luz nueva duplica las maneras: son $2^n$, no $2 \\cdot n$. $2^7 = 128$: el tablero tiene 7 luces.'),
    'Una placa lleva 2 letras': xpHaz('dibujo', 'Una placa lleva **2** letras que se pueden repetir. Las que tienen **al menos una A** son **11**. Arrastra cuántas letras hay.', {
      dib: placa, v: { n: 2 }, alto: 184, metas: { n: 6 }, manijas: [man('n', 2, 8, 60, 15, 168)],
      lee: v => `$${v.n}^2 - ${v.n - 1}^2 = ${2 * v.n - 1}$`, dice: v => `Todas menos las que no tienen A: ${v.n * v.n} menos ${(v.n - 1) ** 2}.`,
    }, '$36 - 25 = 11$: «al menos una» es todo menos ninguna.'),
    '$': xpMira('dibujo', 'Las letras **distintas** del casillero ya dejaron ver la idea que sigue: cada puesto que se llena gasta una opción.', { dib: casilleros, v: { n: 9 }, alto: 186 }, [
      ['Con 7 letras, la primera casilla tiene 7 opciones.', { n: 7 }],
      ['La segunda ya no puede repetir la primera: quedan 6.', {}],
      ['En la carpa de premios pasará igual: quien gana el oro ya no compite por la plata.', { n: 5 }],
      ['Con eso se cuentan podios, filas y grupos: las permutaciones y las combinaciones.', { n: 4 }],
    ], 'Cada puesto lleno gasta una opción: así empiezan las permutaciones.'),
  });
  fija('icf-ma-azar-1', 'icf-ma-cuentas-2', 'icf-ma-azar-2');
  EXPLORA['icf-ma-azar-1'].practica = {
    'Paso a paso: el número que falta': ['heladeria-copas'],
    'Paso a paso: caminos con paradas': ['puentes-ruta'],
    'Paso a paso: duplicar y duplicar': ['panel-patrones'],
    'Paso a paso: una casilla con regla': ['menu-veto'],
    'Lo que se cuenta dos veces': ['carnet-feria'],
    'Más difícil: al menos uno': ['completa-solucion'],
    'Errores que quitan puntos': ['caza-error'],
  };

  // ═════════════ Lección 2 · la carpa de premios ═════════════
  const podio = (v, K) => {
    const k = R(v.k);
    const B = [[170, 60, 'oro', 6], [110, 80, 'plata', 5], [230, 96, 'bronce', 4]];
    let s = '';
    B.forEach(([x, y, et, n], i) => { s += K.r(x - 28, y, 56, 130 - y, i < k ? 'fg' : 'fc', 4) + K.t(x, 146, et, 's tm') + (i < k ? K.t(x, y - 10, n, 'b tg') : ''); });
    for (let i = 0; i < 6; i++) s += K.c(60 + i * 44, 170, 8, i < k ? 'fz' : 'fa');
    return s + (k >= 3 ? K.t(170, 26, '6 · 5 · 4 = 120 podios', 'b ta') : '');
  };
  const ramas = (v, K) => {
    const r = R(v.r);
    let s = K.t(60, 14, 'cocina', 's tm') + K.t(176, 14, 'lava', 's tm');
    for (let i = 0; i < 5; i++) {
      const y = 30 + i * 30;
      s += K.c(60, y, 9, 'fa') + K.t(60, y + 4, 'ABCDE'[i], 's');
      for (let j = 0; j < r; j++) { const yy = y - (r - 1) * 5 + j * 10; s += K.l(70, y, 170, yy, 'lm') + K.c(176, yy, 3, 'fg'); }
    }
    return s + K.t(260, 96, `5 · ${r} = ${5 * r}`, 'b ta') + riel(K, 210, 310, 172, 4);
  };
  const marcos = (v, K) => {
    const n = R(v.n);
    let s = '';
    for (let i = 0; i < n; i++) s += K.r(22 + i * 38, 40, 32, 44, 'fg', 3) + K.r(27 + i * 38, 45, 22, 34, 'fc', 2) + K.t(38 + i * 38, 68, n - i, 's');
    s += K.t(170, 24, 'opciones en cada marco', 's tm');
    return s + riel(K, 92, 320, 110, 6) + K.t(170, 140, `${n}! = ${fact(n)} órdenes`, 'b ta');
  };
  const bailarines = (v, K) => {
    const k = R(v.k);
    let s = K.t(170, 20, '7 bailarines, uno por puesto', 's tm');
    for (let i = 0; i < 7; i++) {
      const x = 30 + i * 42;
      s += K.r(x, 34, 36, 40, i === k - 1 ? 'fg' : i < k ? 'fa' : 'fc', 5) + (i < k ? K.t(x + 18, 60, 7 - i, 'b') : '') + K.t(x + 18, 92, i + 1, 's tm');
    }
    return s + K.t(170, 144, `puesto ${k}: quedan ${8 - k}`, 'b ta');
  };
  const premios = (v, K) => {
    const k = R(v.k);
    let s = K.t(170, 18, '8 equipos, premios distintos', 's tm');
    for (let i = 0; i < k; i++) s += K.r(40 + i * 56, 40, 44, 60, 'fg', 6) + K.c(62 + i * 56, 40, 9, 'fG') + K.t(62 + i * 56, 82, 8 - i, 'b');
    let p = 1; for (let i = 0; i < k; i++) p *= 8 - i;
    return s + riel(K, 84, 308, 120, 4) + K.t(170, 150, `${Array.from({ length: k }, (_, i) => 8 - i).join(' · ')} = ${p}`, 'b ta');
  };
  const capitanes = (v, K) => {
    const n = R(v.n);
    let s = '';
    for (let i = 0; i < n; i++) s += K.c(30 + i * 18, 24, 6, 'fa');
    s += riel(K, 48, 300, 46, 14);
    s += K.r(60, 70, 90, 40, 'fg', 6) + K.t(105, 96, n, 'b') + K.t(105, 126, 'capitán', 's tm');
    s += K.r(190, 70, 90, 40, 'fa', 6) + K.t(235, 96, n - 1, 'b') + K.t(235, 126, 'suplente', 's tm');
    return s + K.t(170, 152, `${n} · ${n - 1} = ${n * (n - 1)}`, 'b ta');
  };
  const saludos = (v, K) => {
    const n = R(v.n), P = Array.from({ length: n }, (_, i) => [110 + 62 * Math.cos(2 * Math.PI * i / n - Math.PI / 2), 82 + 62 * Math.sin(2 * Math.PI * i / n - Math.PI / 2)]);
    let s = '';
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) s += K.l(...P[i], ...P[j], 'lr');
    P.forEach(q => { s += K.c(...q, 7, 'fa'); });
    s += K.t(196, 64, `con orden: ${n} · ${n - 1}`, 's tm', 'start') + K.t(196, 100, `saludos: ${n * (n - 1) / 2}`, 'b ta', 'start');
    return s + riel(K, 40, 280, 172, 8);
  };
  const PERM = ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'];
  const grupos = (v, K) => {
    const d = R(v.d);
    let s = '';
    for (let i = 0; i < d; i++) { const x = 30 + (i % 5) * 58, y = 20 + Math.floor(i / 5) * 40; s += K.r(x, y, 50, 30, i < 6 ? 'fg' : 'ff', 5) + K.t(x + 25, y + 20, i < 6 ? PERM[i] : 'otra', 's'); }
    return s + riel(K, 40, 274, 128, 9) + K.t(170, 156, 60 % d ? `60 ÷ ${d} no da exacto` : `60 ÷ ${d} = ${60 / d} grupos`, 'b ta');
  };
  const alFinal = (v, K) => {
    const n = R(v.n);
    let s = K.l(20, 92, 320, 92, 'lm');
    for (let i = 0; i < n; i++) {
      const arte = i === n - 1;
      s += K.r(30 + i * 36, 40, 30, 52, arte ? 'fg' : 'fa', 3) + K.t(45 + i * 36, 30, arte ? 1 : n - 1 - i, 's tm');
    }
    s += K.t(45 + (n - 1) * 36, 72, 'A', 's tg');
    return s + riel(K, 96, 312, 118, 6) + K.t(170, 148, `${n - 1}! · 1 = ${fact(n - 1)}`, 'b ta');
  };

  xpCambia('icf-ma-azar-2', {
    '^': xpMira('dibujo', 'En la **carpa de premios** hay seis finalistas y tres premios distintos. Mira cómo se llena el podio, puesto por puesto.', { dib: podio, v: { k: 0 }, alto: 186 }, [
      ['En «Sumar o multiplicar casos» cada casilla tenía sus opciones, y se multiplicaban.', {}],
      ['Para el oro sirve cualquiera de los 6 finalistas.', { k: 1 }],
      ['Quien ganó el oro ya no compite por la plata: quedan 5.', { k: 2 }],
      ['Para el bronce quedan 4: hay 6 · 5 · 4 podios.', { k: 3 }, '$6 \\cdot 5 \\cdot 4 = 120$'],
    ], 'Cada puesto gasta a una persona: $6 \\cdot 5 \\cdot 4 = 120$ podios.'),
    'Entre **12** personas': xpHaz('dibujo', 'Entre **5** personas se elige quien cocina y luego quien lava; nadie hace las dos. Arrastra cuántas ramas salen de cada cocinero.', {
      dib: ramas, v: { r: 1 }, alto: 186, metas: { r: 4 }, manijas: [man('r', 1, 5, 210, 25, 172)],
      lee: v => `$5 \\cdot ${v.r} = ${5 * v.r}$`, dice: v => (v.r === 5 ? 'Con 5 ramas, el cocinero también lavaría.' : `${v.r} ramas por cada uno de los 5 cocineros.`),
    }, 'El que cocina ya no lava: de cada uno salen 4 ramas, $5 \\cdot 4 = 20$.'),
    'Cinco fotos van en una fila': xpHaz('dibujo', 'Unas fotos van en fila, una por marco. Hay **720** órdenes. Arrastra cuántos marcos hay.', {
      dib: marcos, v: { n: 2 }, alto: 152, metas: { n: 6 }, manijas: [man('n', 2, 8, 92, 38, 110)],
      lee: v => `$${v.n}! = ${fact(v.n)}$`, dice: v => `Cada marco tiene una opción menos que el anterior: ${v.n}!.`,
    }, '$6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 720$: una fila completa es un factorial.'),
    '**Seis** bailarines': xpHaz('dibujo', '**Siete** bailarines entran en fila. Arrastra hasta el puesto en el que quedan **3** bailarines para escoger.', {
      dib: bailarines, v: { k: 1 }, alto: 156, metas: { k: 5 }, manijas: [man('k', 1, 7, 48, 42, 108)],
      lee: v => `$7 - ${v.k} + 1 = ${8 - v.k}$`, dice: v => `Antes del puesto ${v.k} ya entraron ${v.k - 1}.`,
    }, 'En el puesto 5 ya entraron 4: quedan $7 - 4 = 3$.'),
    '9 personas, capitán y portero': xpHaz('dibujo', 'Hay **8** equipos y varios premios **distintos**. Arrastra cuántos premios hay para que haya **336** maneras de repartirlos.', {
      dib: premios, v: { k: 1 }, alto: 160, metas: { k: 3 }, manijas: [man('k', 1, 5, 84, 56, 120)],
      lee: v => `$${Array.from({ length: v.k }, (_, i) => 8 - i).join(' \\cdot ')}$`, dice: v => `${v.k} premios: se multiplica bajando desde 8.`,
    }, '$8 \\cdot 7 \\cdot 6 = 336$: se multiplica bajando y se para en el último premio.'),
    '**Seis** danzas': xpHaz('hoja', 'Cuatro premios **distintos** se reparten entre **6** danzas, uno por danza. Toca el renglón donde está el error.', {
      modo: 'toca', meta: [2], paras: [['Los premios son distintos: importa cuál recibe cada danza.'], ['El primer premio tiene 6 danzas posibles; el segundo, 5.'], ['Para los cuatro premios: 6 · 5 · 4 · 3 · 2 · 1 = 720 maneras.']],
      pista: '¿Cuántos puestos hay que llenar? Cuenta cuántos factores hacen falta.',
    }, 'Solo hay 4 premios: se para en el cuarto factor, $6 \\cdot 5 \\cdot 4 \\cdot 3 = 360$. Seguir hasta 1 llenaría puestos que no existen.'),
    'Hay **182** maneras': xpHaz('dibujo', 'Elegir capitán y suplente se puede de **182** maneras. Arrastra cuántas personas hay.', {
      dib: capitanes, v: { n: 2 }, alto: 162, metas: { n: 14 }, manijas: [man('n', 2, 16, 48, 18, 46)],
      lee: v => `$${v.n} \\cdot ${v.n - 1} = ${v.n * (v.n - 1)}$`, dice: v => `${v.n} para capitán y ${v.n - 1} para suplente.`,
    }, 'Dos números seguidos que dan 182: $14 \\cdot 13$.'),
    'De 6 personas se escogen 2': xpHaz('dibujo', 'En una mesa redonda cada persona saluda **una vez** a cada otra y hay **15** saludos. Arrastra cuántas personas hay.', {
      dib: saludos, v: { n: 2 }, alto: 186, metas: { n: 6 }, manijas: [man('n', 2, 10, 40, 30, 172)],
      lee: v => `$\\tfrac{${v.n} \\cdot ${v.n - 1}}{2} = ${v.n * (v.n - 1) / 2}$`, dice: () => 'Ana saluda a Beto es el mismo saludo que Beto a Ana.',
    }, '$\\tfrac{6 \\cdot 5}{2} = 15$: sin orden, cada pareja se contó dos veces.'),
    'De **13** láminas': xpHaz('dibujo', 'De **5** láminas se escogen **3** para regalar juntas; con orden salen **60**. Arrastra cuántas veces aparece el grupo A, B, C.', {
      dib: grupos, v: { d: 1 }, alto: 166, metas: { d: 6 }, manijas: [man('d', 1, 10, 40, 26, 128)],
      lee: v => (60 % v.d ? `$60 \\div ${v.d}$` : `$60 \\div ${v.d} = ${60 / v.d}$`), dice: v => (v.d < 6 ? 'Aún faltan órdenes de A, B y C.' : v.d > 6 ? 'A, B y C solo tienen 6 órdenes: ya sobran.' : 'Son todos los órdenes de A, B y C.'),
    }, 'Cada grupo de 3 aparece $3! = 6$ veces: $60 \\div 6 = 10$ grupos.'),
    'Cuatro libros van en un estante': xpHaz('dibujo', 'El libro de arte va siempre **al final** del estante. Hay **120** órdenes. Arrastra cuántos libros hay.', {
      dib: alFinal, v: { n: 2 }, alto: 158, metas: { n: 6 }, manijas: [man('n', 2, 8, 96, 36, 118)],
      lee: v => `$${v.n - 1}! = ${fact(v.n - 1)}$`, dice: v => `El de arte no se mueve: se ordenan los otros ${v.n - 1}.`,
    }, 'El puesto fijo tiene una sola opción: $5! = 120$, con 6 libros.'),
    '$': xpMira('dibujo', 'Contar grupos sin orden dice **cuántos casos** hay. Ese número es justo lo que pide la probabilidad.', { dib: saludos, v: { n: 6 }, alto: 186 }, [
      ['En la mesa de 6 hay 15 saludos distintos.', {}],
      ['Con 5 personas serían 10, y con 4, solo 6.', { n: 5 }],
      ['Si se sortea un saludo para la foto, cada uno es un caso igual de posible.', { n: 4 }],
      ['Casos que sirven entre todos los casos: eso es lo que sigue, la probabilidad.', { n: 6 }],
    ], 'Contar todos los casos es la mitad del trabajo de la probabilidad.'),
  });
  fija('icf-ma-azar-2', 'icf-ma-azar-1', 'icf-ma-azar-3');
  EXPLORA['icf-ma-azar-2'].practica = {
    'Antes: veces repetidas': ['fichas-iguales'],
    'Sin orden se divide': ['podio-o-comite', 'torneo-cruces'],
    'Paso a paso: grupos sin cargos': ['jurado-bancas', 'lleva-o-deja'],
    'Paso a paso: escribir la solución': ['completa-solucion'],
    'Errores que quitan puntos': ['caza-error'],
  };

  // ═════════════ Lección 3 · la ruleta nocturna ═════════════
  const rueda = (K, cx, cy, r, n, k) => {
    let s = '';
    for (let i = 0; i < n; i++) s += K.sec(cx, cy, r, 90 - i * 360 / n, 90 - (i + 1) * 360 / n, i < k ? 'fg' : 'fc');
    return s + K.c(cx, cy, 5, 'fk') + K.p([[cx - 6, cy - r - 12], [cx + 6, cy - r - 12], [cx, cy - r + 2]], 'ff');
  };
  const ruletaMira = (v, K) => {
    const k = R(v.k);
    let s = rueda(K, 100, 96, 66, 8, k) + K.t(100, 186, `${k} de 8 casillas`, 's tg');
    if (v.g > 0.5) {
      s += K.t(250, 40, 'en 80 giros', 's tm') + K.r(200, 56, 100, 24, 'fc', 3) + K.r(200, 56, 100 * 31 / 80, 24, 'fg', 3);
      s += K.l(200 + 100 * 3 / 8, 50, 200 + 100 * 3 / 8, 86, 'lf') + K.t(250, 110, 'oro: 31 de 80', 's') + K.t(250, 132, 'casi 3/8', 's tf');
    }
    return s;
  };
  const dado = (v, K) => {
    const t = R(v.t);
    let s = K.t(170, 20, 'mayor que la raya', 's tm');
    for (let i = 0; i < 6; i++) s += K.r(40 + i * 44, 36, 36, 36, i + 1 > t ? 'fg' : 'fc', 7) + K.t(58 + i * 44, 60, i + 1, 'b');
    const x = 36 + t * 44;
    return s + K.l(x, 30, x, 80, 'lf gr') + K.t(170, 128, `${6 - t} de 6`, 'b ta');
  };
  const ruleta15 = (v, K) => {
    const k = R(v.k);
    return rueda(K, 110, 92, 66, 15, k) + K.t(260, 80, `${k} de 15`, 'b tg') + K.t(260, 104, 'casillas de oro', 's tm') + riel(K, 40, 310, 176, 15);
  };
  const jarra = (K, x, y, nc, cols, dibuja) => {
    let s = K.p([[x, y], [x + cols * 18 + 8, y], [x + cols * 18 + 4, y + 96], [x + 4, y + 96]], 'fc');
    for (let i = 0; i < nc; i++) s += K.c(x + 13 + (i % cols) * 18, y + 86 - Math.floor(i / cols) * 17, 7, dibuja(i));
    return s;
  };
  const dosUrnas = (v, K) => {
    const g = R(v.g);
    let s = jarra(K, 30, 30, 8, 4, i => (i < 5 ? 'ff' : 'fo')) + jarra(K, 170, 30, 10 + g, 6, i => (i < 10 ? 'ff' : 'fo'));
    s += K.t(70, 148, 'A: 5 de 8', 's tf') + K.t(230, 148, `B: 10 de ${10 + g}`, 's tf');
    return s + riel(K, 170, 314, 172, 12);
  };
  const tarjetas = (v, K) => {
    const n = R(v.n), m = Math.floor(n / 3);
    let s = '';
    for (let i = 1; i <= n; i++) s += K.r(4 + i * 23, 20, 20, 28, i % 3 ? 'fc' : 'fg', 4) + K.t(14 + i * 23, 39, i, 's');
    return s + riel(K, 244, 336, 66, 4) + K.t(170, 104, `múltiplos de 3: ${m} de ${n}`, 'b ta');
  };
  const dados36 = (v, K) => {
    const s0 = R(v.s);
    let s = '', c = 0;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const on = i + j + 2 === s0; c += on; s += K.r(30 + j * 20, 24 + i * 20, 18, 18, on ? 'fg' : 'fc', 3); }
    s += K.t(90, 16, 'segundo dado', 's tm') + K.t(176, 40, `suma ${s0}: ${c} parejas`, 's', 'start') + K.t(176, 70, `no sale: ${36 - c} de 36`, 's tf', 'start');
    return s + riel(K, 170, 300, 168, 5);
  };
  const galletas = (v, K) => {
    const l = R(v.l);
    let s = K.t(170, 22, 'avena · coco · limón', 's tm');
    for (let i = 0; i < 15 + l; i++) s += K.c(16 + i * 11, 54, 5, i < 7 ? 'fc' : i < 15 ? 'fg' : 'fo');
    return s + riel(K, 60, 300, 110, 12) + K.t(170, 142, `sirven ${8 + l} de ${15 + l}`, 'b ta');
  };
  const monedas = (v, K) => {
    const n = R(v.n), N = 2 ** n;
    let s = '', c = 0;
    for (let b = 0; b < N; b++) {
      const una = b.toString(2).split('').filter(d => d === '1').length === 1; c += una;
      const x = 14 + (b % 8) * 40, y = 20 + Math.floor(b / 8) * 24;
      s += K.r(x, y, 36, 18, una ? 'fg' : 'fc', 4);
      for (let i = 0; i < n; i++) s += K.c(x + 6 + i * 6, y + 9, 2.4, (b >> i) & 1 ? 'fF' : 'fz');
    }
    return s + riel(K, 60, 260, 150, 4) + K.t(170, 128, `una sola cara: ${c} de ${N}`, 'b ta');
  };

  xpCambia('icf-ma-azar-3', {
    '^': xpMira('dibujo', 'La **ruleta nocturna** de la feria tiene 8 casillas iguales. Antes de girarla ya se puede decir qué parte de las veces saldrá oro.', { dib: ruletaMira, v: { k: 0, g: 0 }, alto: 196 }, [
      ['En «Variables y frecuencias» la frecuencia relativa era una parte del total.', {}],
      ['Aquí se pintan 3 de las 8 casillas de oro.', { k: 3 }],
      ['Cada casilla es igual de posible: el oro es 3 de 8 casos.', {}, '$\\tfrac38$'],
      ['Al girarla 80 veces, la frecuencia del oro queda cerca de 3/8.', { g: 1 }],
      ['La probabilidad dice qué parte de las veces se espera.', {}],
    ], 'Probabilidad: casos que sirven entre casos posibles, todos igual de probables.'),
    'Se lanza un dado normal': xpHaz('dibujo', 'Se lanza un dado. Arrastra la raya hasta que sacar un número **mayor** que ella tenga probabilidad $\\tfrac13$.', {
      dib: dado, v: { t: 0 }, alto: 140, metas: { t: 4 }, manijas: [man('t', 0, 6, 36, 44, 96)],
      lee: v => `$\\tfrac{${6 - v.t}}{6}$`, dice: v => `Sirven ${6 - v.t} de las 6 caras.`,
    }, 'Mayor que 4 sirven 5 y 6: $\\tfrac26 = \\tfrac13$.'),
    'Hay 12 bolas. Mueve': xpHaz('dibujo', 'Una ruleta tiene **15** casillas iguales. Pinta de oro las que hagan falta para que el oro salga con probabilidad $\\tfrac25$.', {
      dib: ruleta15, v: { k: 0 }, alto: 190, metas: { k: 6 }, manijas: [man('k', 0, 15, 40, 18, 176)],
      lee: v => `$\\tfrac{${v.k}}{15}$`, dice: v => `${v.k} casillas de oro entre 15.`,
    }, '$\\tfrac25$ de 15 son 6 casillas: $\\tfrac{6}{15} = \\tfrac25$.'),
    'La urna A tiene **5** naranjas': xpHaz('dibujo', 'La urna A tiene **5** naranjas de **8** bolas. La B tiene **10** naranjas: échale verdes hasta que sacar naranja sea igual de probable.', {
      dib: dosUrnas, v: { g: 0 }, alto: 186, metas: { g: 6 }, manijas: [man('g', 0, 12, 170, 12, 172)],
      lee: v => `$\\tfrac58 \\text{ y } \\tfrac{10}{${10 + v.g}}$`, dice: v => `B tiene ${10 + v.g} bolas y 10 son naranjas.`,
    }, 'B tiene el doble de naranjas: necesita el doble de bolas, $\\tfrac{10}{16} = \\tfrac58$.'),
    'Una tarjeta del 1 al 5': xpHaz('hoja', 'Se saca una tarjeta de un mazo numerado del **1 al 6**. Toca las **dos** que tienen probabilidad **1**: las seguras.', {
      modo: 'toca', meta: [0, 3], paras: [['Sale un número menor que 7.'], ['Sale un 7.'], ['Sale un número par.'], ['Sale un número mayor que 0.']],
      pista: 'Seguro es que sirven las 6 tarjetas. Revisa cada frase con todas, del 1 al 6.',
    }, 'Menor que 7 y mayor que 0 sirven las 6 tarjetas: $\\tfrac66 = 1$, seguro. Sacar un 7 es imposible (0) y un par es $\\tfrac36$.'),
    'Tarjetas del **1 al 8**': xpHaz('dibujo', 'Las tarjetas van del 1 a un número entre **10** y **14**. Arrastra hasta que sacar un múltiplo de 3 tenga probabilidad exacta $\\tfrac13$.', {
      dib: tarjetas, v: { n: 10 }, alto: 120, metas: { n: 12 }, manijas: [man('n', 10, 14, 244, 23, 66)],
      lee: v => `$\\tfrac{${Math.floor(v.n / 3)}}{${v.n}}$`, dice: v => `Del 1 al ${v.n} hay ${Math.floor(v.n / 3)} múltiplos de 3.`,
    }, 'Del 1 al 12 hay 4 múltiplos de 3: $\\tfrac{4}{12} = \\tfrac13$.'),
    'Pon en cuántas parejas la suma es 4': xpHaz('dibujo', 'En la tabla de dos dados, arrastra hasta la suma **mayor que 7** que **no** sale con probabilidad $\\tfrac{31}{36}$.', {
      dib: dados36, v: { s: 7 }, alto: 184, metas: { s: 8 }, manijas: [man('s', 7, 12, 170, 26, 168)],
      lee: v => `$1 - \\tfrac{${6 - Math.abs(v.s - 7)}}{36}$`, dice: v => `La suma ${v.s} sale en ${6 - Math.abs(v.s - 7)} parejas.`,
    }, 'La suma 8 sale en 5 parejas: no sale en $36 - 5 = 31$.'),
    'Hay **7** galletas': xpHaz('dibujo', 'Hay **7** galletas de avena y **8** de coco. Arrastra las de limón hasta que sacar una de coco **o** de limón tenga probabilidad $\\tfrac23$.', {
      dib: galletas, v: { l: 0 }, alto: 152, metas: { l: 6 }, manijas: [man('l', 0, 12, 60, 20, 110)],
      lee: v => `$\\tfrac{8 + ${v.l}}{${15 + v.l}}$`, dice: v => `Sirven las 8 de coco y las ${v.l} de limón.`,
    }, '$\\tfrac{8 + 6}{21} = \\tfrac{14}{21} = \\tfrac23$: «o» suma los casos que sirven.'),
    'Se lanzan tres monedas': xpHaz('dibujo', 'Se lanzan varias monedas. Arrastra cuántas hasta que salga **exactamente una cara** con probabilidad $\\tfrac14$.', {
      dib: monedas, v: { n: 1 }, alto: 166, metas: { n: 4 }, manijas: [man('n', 1, 5, 60, 50, 150)],
      lee: v => `$\\tfrac{${v.n}}{${2 ** v.n}}$`, dice: v => `Con ${v.n} monedas hay ${2 ** v.n} casos igual de probables.`,
    }, 'Con 4 monedas hay 16 casos y 4 tienen una sola cara: $\\tfrac{4}{16} = \\tfrac14$.'),
    '$': xpMira('dibujo', 'Hasta aquí se sacó **una sola** cosa. ¿Qué pasa si se saca una galleta, no se devuelve y se saca otra?', { dib: galletas, v: { l: 6 }, alto: 152 }, [
      ['Con 21 galletas, coco o limón es 14 de 21.', {}],
      ['Si sale una de limón y no se devuelve, quedan 20.', { l: 5 }],
      ['Si sale otra de limón, quedan 19: la parte que sirve vuelve a cambiar.', { l: 4 }],
      ['Eso, y las tablas con totales, es lo que sigue.', {}],
    ], 'Sacar sin devolver cambia la segunda probabilidad: eso viene ahora.'),
  });
  fija('icf-ma-azar-3', 'icf-ma-frecuencias-1', 'icf-ma-azar-4');
  EXPLORA['icf-ma-azar-3'].practica = {
    'Paso a paso: la escala de 0 a 1': ['ruleta-pintada'],
    'Paso a paso: dos urnas parejas': ['urnas-parejas'],
    'Paso a paso: la tabla de dos dados': ['dados-suma'],
    'Paso a paso: lo que falta': ['chinche-mil'],
    'Paso a paso: comparar dos urnas': ['rifa-minima', 'completa-solucion'],
    'Errores que quitan puntos': ['caza-error'],
  };

  // ═════════════ Lección 4 · la libreta de doble entrada ═════════════
  const libreta = (v, K) => {
    const f = R(v.f);
    const X = [130, 200, 270], Y = [56, 90, 124];
    let s = K.t(X[0], 36, 'bus', 's tm') + K.t(X[1], 36, 'no', 's tm') + K.t(X[2], 36, 'total', 's tm');
    [['mañana', 6, 19, 25], ['tarde', 10, 5, 15], ['total', 16, 24, 40]].forEach(([et, a, b, t], i) => {
      const cls = j => (f >= 3 ? (i === 1 && j === 0 ? 'fg' : i === 1 ? 'fa' : 'fc') : f >= 2 && j === 0 ? 'fg' : 'fc');
      s += K.t(60, Y[i] + 6, et, 's tm');
      if (f >= 1) [a, b, t].forEach((n, j) => { s += K.r(X[j] - 28, Y[i] - 14, 56, 28, cls(j), 4) + K.t(X[j], Y[i] + 6, n, 's'); });
    });
    return s + (f >= 2 ? K.t(170, 172, f >= 3 ? 'entre los de la tarde: 10 de 15' : 'entre todos: 16 de 40', 'b ta') : '');
  };
  const noche = (v, K) => {
    const x = R(v.x);
    let s = K.t(20, 22, 'noche: 12', 's ta', 'start') + K.t(20, 92, 'día: 18 (no cuentan aquí)', 's tm', 'start');
    for (let i = 0; i < 12; i++) s += K.r(40 + i * 22, 32, 18, 18, i < x ? 'fg' : 'fa', 3);
    for (let i = 0; i < 18; i++) s += K.r(20 + i * 16, 102, 12, 12, 'fc', 2);
    return s + K.t(170, 140, `moto: ${x} de 12`, 'b tg');
  };
  const bici40 = (v, K) => {
    const h = R(v.h);
    let s = K.t(20, 18, '15 mujeres · 25 hombres', 's tm', 'start');
    for (let i = 0; i < 40; i++) {
      const x = 42 + (i % 10) * 28, y = 36 + Math.floor(i / 10) * 24, bici = i < 15 ? i < 5 : i - 15 < h;
      s += i < 15 ? K.c(x, y, 8, bici ? 'fg' : 'fc') : K.r(x - 8, y - 8, 16, 16, bici ? 'fg' : 'fc', 2);
    }
    return s + riel(K, 40, 300, 146, 20) + K.t(170, 172, `en bici: ${5 + h} de 40`, 'b tg');
  };
  const bolsaSin = (v, K) => {
    const b = R(v.b);
    let s = K.t(80, 20, 'antes', 's tm') + K.t(240, 20, 'después de sacar una roja', 's tm');
    s += jarra(K, 30, 30, 4 + b, 4, i => (i < 4 ? 'ff' : 'fc')) + jarra(K, 196, 30, 3 + b, 4, i => (i < 3 ? 'ff' : 'fc'));
    return s + K.t(240, 148, `roja: 3 de ${3 + b}`, 's tf') + riel(K, 60, 300, 172, 12);
  };
  const arbol = (v, K) => {
    const a = R(v.a), t = 3 + a;
    let s = K.c(30, 90, 6, 'fk');
    s += K.l(30, 90, 140, 50, 'lf') + K.l(30, 90, 140, 130, 'la') + K.l(150, 50, 270, 28, 'lf') + K.l(150, 50, 270, 72, 'la');
    s += K.c(150, 50, 9, 'ff') + K.c(150, 130, 9, 'fa') + K.c(280, 28, 8, 'ff') + K.c(280, 72, 8, 'fa');
    s += K.t(78, 58, `3/${t}`, 's tf') + K.t(78, 128, `${a}/${t}`, 's ta') + K.t(212, 30, `2/${t - 1}`, 's tf') + K.t(212, 82, `${a}/${t - 1}`, 's ta');
    return s + K.t(170, 154, `3/${t} · 2/${t - 1} = 6/${t * (t - 1)}`, 's tf') + riel(K, 60, 300, 172, 12);
  };
  const focos = (v, K) => {
    const x = R(v.x), L = 120, x0 = 40, y0 = 24;
    let s = K.r(x0, y0, L, L, 'fc', 2) + K.r(x0, y0, L / 2, L, 'fa', 2) + K.r(x0, y0, L, x * 20, 'fg', 2) + K.r(x0, y0, L / 2, x * 20, 'ff', 2);
    s += K.t(x0 + L / 4, y0 + L + 16, 'A falla', 's ta') + K.t(196, 40, `ambos fallan: ${x}/12`, 's tf', 'start') + K.t(196, 70, `alguno funciona: ${12 - x}/12`, 's', 'start');
    return s + K.l(172, y0, 172, y0 + L, 'lm gr');
  };
  const timbres = (v, K) => {
    const y = R(v.y), c = 22, x0 = 40, y0 = 24;
    let s = '';
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) s += K.r(x0 + j * c, y0 + i * c, c - 2, c - 2, j < 2 && i < y ? 'ff' : j < 2 ? 'fa' : i < y ? 'fg' : 'fc', 2);
    s += K.t(x0 + c, y0 + 5 * c + 16, 'el 1.º falla', 's ta') + K.t(196, 50, `fallan los dos: ${2 * y}/25`, 's tf', 'start');
    return s + K.l(162, y0, 162, y0 + 5 * c, 'lm gr');
  };
  const ropa = (v, K) => {
    const r = R(v.r), X = [130, 200, 270], Y = [52, 86, 120];
    let s = K.t(X[0], 32, 'tarjeta', 's tm') + K.t(X[1], 32, 'efectivo', 's tm') + K.t(X[2], 32, 'total', 's tm');
    [['ropa', 18, r - 18, r], ['otra', 12, 38 - r, 50 - r], ['total', 30, 20, 50]].forEach(([et, a, b, t], i) => {
      s += K.t(56, Y[i] + 6, et, 's tm');
      [a, b, t].forEach((n, j) => { s += K.r(X[j] - 28, Y[i] - 14, 56, 28, i === 0 && j !== 1 ? 'fg' : 'fc', 4) + K.t(X[j], Y[i] + 6, n, 's'); });
    });
    return s + riel(K, 60, 300, 170, 12);
  };
  const azulDorada = (v, K) => {
    const a = R(v.a);
    let s = '';
    for (let i = 0; i < 3 + a; i++) s += K.c(30 + i * 22, 30, 8, i < 3 ? 'fG' : 'fa');
    s += K.r(50, 60, 100, 44, 'fa', 6) + K.t(100, 88, `azul: ${a}/${3 + a}`, 's') + K.r(190, 60, 100, 44, 'fg', 6) + K.t(240, 88, `dorada: 3/${2 + a}`, 's');
    s += K.ar(150, 82, 188, 82, 'lm');
    return s + riel(K, 60, 270, 150, 7);
  };

  xpCambia('icf-ma-azar-4', {
    '^': xpMira('dibujo', 'La **libreta de doble entrada** reparte a 40 estudiantes en cuatro casillas: jornada y bus. Mira cómo cambia la respuesta según el total de abajo.', { dib: libreta, v: { f: 0 }, alto: 186 }, [
      ['En «Probabilidad simple» se dividían los casos que sirven entre todos los casos.', {}],
      ['La libreta reparte a los 40 estudiantes por jornada y por bus.', { f: 1 }],
      ['Entre todos, usar bus es 16 de 40.', { f: 2 }, '$\\tfrac{16}{40}$'],
      ['Pero entre los de la tarde es 10 de 15: cambió el total de abajo.', { f: 3 }, '$\\tfrac{10}{15}$'],
      ['La pregunta «¿sobre quiénes?» decide qué va abajo.', {}],
    ], 'El total de abajo es el grupo entre el que se escoge.'),
    'De 30 trabajan 12 de noche': xpHaz('dibujo', 'De **30** empleados, **12** son de noche. Arrastra cuántos de la noche van en moto hasta que, **entre los de la noche**, moto valga $\\tfrac14$.', {
      dib: noche, v: { x: 0 }, alto: 150, metas: { x: 3 }, manijas: [man('x', 0, 12, 40, 22, 60)],
      lee: v => `$\\tfrac{${v.x}}{12}$`, dice: v => `Abajo van solo los 12 de la noche: ${v.x} de 12.`,
    }, 'Entre los de la noche: $\\tfrac{3}{12} = \\tfrac14$. Los 18 del día no cuentan.'),
    'Hay **15** mujeres y **25**': xpHaz('dibujo', 'Hay **15** mujeres y **25** hombres; van en bici **5** mujeres y algunos hombres. Arrastra hasta que, **entre todos**, bici valga $\\tfrac{3}{10}$.', {
      dib: bici40, v: { h: 0 }, alto: 184, metas: { h: 7 }, manijas: [man('h', 0, 20, 40, 13, 146)],
      lee: v => `$\\tfrac{5 + ${v.h}}{40}$`, dice: v => `Entre todos: ${5 + v.h} de las 40 personas.`,
    }, 'Entre todos: $\\tfrac{5 + 7}{40} = \\tfrac{12}{40} = \\tfrac{3}{10}$.'),
    '4 rojas y 4 blancas': xpHaz('dibujo', 'Una bolsa tiene **4** rojas y algunas blancas. Sale una roja y **no** se devuelve. Arrastra las blancas hasta que la segunda sea roja con $\\tfrac13$.', {
      dib: bolsaSin, v: { b: 0 }, alto: 186, metas: { b: 6 }, manijas: [man('b', 0, 12, 60, 20, 172)],
      lee: v => `$\\tfrac{3}{${3 + v.b}}$`, dice: v => `Después quedan 3 rojas de ${3 + v.b} bolas.`,
    }, 'Sin devolver quedan 3 rojas: $\\tfrac{3}{9} = \\tfrac13$ con 6 blancas.'),
    'Ahora son **7** azules': xpHaz('dibujo', 'Una bolsa tiene **3** doradas y algunas azules. Sin devolver, la rama «dorada y otra dorada» vale $\\tfrac{1}{15}$. Arrastra las azules.', {
      dib: arbol, v: { a: 0 }, alto: 186, metas: { a: 7 }, manijas: [man('a', 0, 12, 60, 20, 172)],
      lee: v => `$\\tfrac{3}{${3 + v.a}} \\cdot \\tfrac{2}{${2 + v.a}}$`, dice: v => `Hay ${3 + v.a} bolas; en la segunda rama, una menos.`,
    }, '$\\tfrac{3}{10} \\cdot \\tfrac{2}{9} = \\tfrac{6}{90} = \\tfrac{1}{15}$: se multiplica a lo largo de la rama.'),
    'Dos focos fallan con 1/3': xpHaz('dibujo', 'Un foco falla con $\\tfrac12$ y otro, por su lado, con la parte que arrastras. Haz que **al menos uno funcione** con probabilidad $\\tfrac56$.', {
      dib: focos, v: { x: 0 }, alto: 170, metas: { x: 2 }, manijas: [man('x', 0, 6, 24, 20, 172, 'v')],
      lee: v => `$1 - \\tfrac12 \\cdot \\tfrac{${v.x}}{6}$`, dice: v => `El rincón donde fallan los dos es ${v.x} de 12.`,
    }, 'Fallan los dos: $\\tfrac12 \\cdot \\tfrac13 = \\tfrac16$. Alguno funciona: $1 - \\tfrac16 = \\tfrac56$.'),
    'Dos timbres suenan': xpHaz('dibujo', 'Dos timbres fallan cada uno por su lado; el primero con $\\tfrac25$. Arrastra la falla del segundo hasta que **fallen los dos** con $\\tfrac{6}{25}$.', {
      dib: timbres, v: { y: 0 }, alto: 164, metas: { y: 3 }, manijas: [man('y', 0, 5, 24, 22, 162, 'v')],
      lee: v => `$\\tfrac25 \\cdot \\tfrac{${v.y}}{5}$`, dice: v => `El segundo falla en ${v.y} de 5 filas.`,
    }, '$\\tfrac25 \\cdot \\tfrac35 = \\tfrac{6}{25}$: cosas que no se afectan se multiplican.'),
    'De 50 clientes, 30 pagan': xpHaz('dibujo', 'De **50** clientes, **30** pagan con tarjeta, y **18** compraron ropa con tarjeta. Arrastra el total de ropa hasta que, **entre los de ropa**, tarjeta valga $\\tfrac34$.', {
      dib: ropa, v: { r: 18 }, alto: 186, metas: { r: 24 }, manijas: [man('r', 18, 30, 60, 20, 170)],
      lee: v => `$\\tfrac{18}{${v.r}}$`, dice: v => `Entre los ${v.r} de ropa, 18 pagaron con tarjeta.`,
    }, '$\\tfrac{18}{24} = \\tfrac34$: abajo va el total de la fila de ropa.'),
    'Hay **5** doradas y **4** azules': xpHaz('dibujo', 'Hay **3** doradas y algunas azules. Sin devolver, «azul y luego dorada» vale $\\tfrac27$. Arrastra las azules.', {
      dib: azulDorada, v: { a: 1 }, alto: 166, cumple: v => 21 * v.a === 2 * (3 + v.a) * (2 + v.a), sol: { a: 4 }, manijas: [man('a', 1, 8, 60, 30, 150)],
      lee: v => `$\\tfrac{${v.a}}{${3 + v.a}} \\cdot \\tfrac{3}{${2 + v.a}}$`, dice: v => `Después de la azul quedan ${2 + v.a} bolas.`,
    }, '$\\tfrac47 \\cdot \\tfrac36 = \\tfrac{12}{42} = \\tfrac27$: la segunda se divide entre una bola menos.'),
    '$': xpMira('dibujo', 'Con la libreta se ve el error más común: dividir entre **todos** cuando la pregunta escoge dentro de un grupo.', { dib: libreta, v: { f: 0 }, alto: 186 }, [
      ['La libreta tiene a los 40 estudiantes.', { f: 1 }],
      ['Alguien dice: «usar bus en la tarde es 10 de 40», dividiendo entre todos.', { f: 2 }],
      ['Pero se escogía entre los de la tarde: 10 de 15.', { f: 3 }],
      ['Saber por qué un procedimiento está mal es lo que sigue: validar razonamientos.', {}],
    ], 'Revisar sobre qué grupo se divide es validar un procedimiento.'),
  });
  fija('icf-ma-azar-4', 'icf-ma-azar-3', 'icf-ma-argumenta-1');
  EXPLORA['icf-ma-azar-4'].practica = {
    'Paso a paso: escoger entre todos': ['tabla-bus'],
    'Paso a paso: el árbol de la bolsa': ['urna-dos-rojas'],
    'Paso a paso: dos veces seguidas': ['bolsa-segunda'],
    'Paso a paso: ¿cambia o no cambia?': ['lluvia-tarde'],
    'Paso a paso: que fallen los dos': ['noches-alarma'],
    'Paso a paso: escoger dentro de un grupo': ['completa-solucion'],
    'Errores que quitan puntos': ['caza-error'],
  };

  // ═════════════ «Así lo pregunta el examen»: la figura del problema ═════════════
  // Los pasos se escriben en js/explora-icf-ma-3-pasos.js; aquí solo se les añade la figura con las piezas de cada escena. En la
  // muestra, un momento con `fig` la redibuja para señalar el dato del que habla; en «Tu turno» solo hay datos, nunca la respuesta.
  const conFig = (figura, figs = []) => viejo => ({ ...viejo, ...(viejo.tipo === 'muestra'
    ? { en: { ...viejo.en, figura }, momentos: viejo.momentos.map((m, i) => (figs[i] == null ? m : { ...m, fig: figs[i] })) }
    : { figura }) });

  // 1 · El menú: 3 sopas, 5 platos y 2 postres; un almuerzo lleva uno de cada grupo.
  const MENU = [['sopas', 3, 'fa'], ['platos', 5, 'fg'], ['postres', 2, 'ff']], MX = [58, 170, 282];
  const menu = (K, n) => {
    let s = '';
    MENU.forEach(([et, k, c], g) => {
      s += K.r(MX[g] - 52, 10, 104, 84, 'fc', 10) + K.t(MX[g], 30, `${et}: ${k}`, 's tm');
      for (let i = 0; i < k; i++) {
        const x = MX[g] - (k - 1) * 9 + i * 18, on = n === 2 || (n === 1 && i === 0);
        s += g === 2 ? copa(K, x, 64, on ? 'fA' : c) : K.c(x, 62, 7, on ? 'fA' : c);
      }
    });
    if (n === 1) s += K.pl([[MX[0] - 18, 62], [MX[1] - 36, 62]], 'la') + K.pl([[MX[1] - 36, 62], [MX[2] - 9, 60]], 'la') + K.t(170, 124, 'un almuerzo: una sopa, un plato y un postre', 's ta');
    if (n === 2) s += K.t(170, 124, 'una sola cosa de todo el menú: 3 + 5 + 2', 's tf');
    if (n === 3) s += K.t(114, 70, '·', 'b') + K.t(226, 70, '·', 'b') + K.t(170, 124, '3 · 5 · 2 = 30 almuerzos', 'b to');
    return s;
  };
  // 1 · De la casa al colegio: 3 caminos a pie o 2 rutas de bus.
  const viaje = K => {
    let s = '';
    for (let i = 0; i < 3; i++) s += K.pl([[50, 64], [170, 52 - i * 16], [290, 64]], 'la');
    for (let j = 0; j < 2; j++) s += K.pl([[50, 76], [170, 92 + j * 16], [290, 76]], 'lg d');
    s += K.c(38, 70, 13, 'fz') + K.r(290, 56, 30, 28, 'fz', 4) + K.t(38, 102, 'casa', 's tm') + K.t(305, 102, 'colegio', 's tm');
    return s + K.t(250, 16, 'a pie: 3 caminos', 's ta') + K.t(170, 134, 'en bus: 2 rutas', 's tg');
  };
  xpCambia('icf-ma-azar-1', {
    'Un restaurante ofrece 3 sopas': conFig({ alto: 140, alt: 'El menú: 3 sopas, 5 platos fuertes y 2 postres', dib: menu }, [1, 2, 0, 3, 3]),
    'Para ir al colegio, Ana': conFig({ alto: 142, alt: 'De la casa al colegio: 3 caminos a pie arriba y 2 rutas de bus abajo', dib: viaje }),
  });

  // 2 · Ocho estudiantes y dos puestos iguales: A y B es la misma pareja que B y A.
  const curso8 = (K, n) => {
    let s = '';
    for (let i = 0; i < 8; i++) s += K.c(30 + i * 40, 22, 12, n >= 1 && i < 2 ? 'fA' : 'fa') + K.t(30 + i * 40, 27, 'ABCDEFGH'[i], 's');
    [110, 230].forEach((x, j) => { s += K.r(x - 34, 48, 68, 34, 'fg', 8) + (n >= 1 ? K.t(x, 70, 'AB'[j], 'b') : ''); });
    if (n === 0) s += K.t(170, 108, 'dos puestos con los mismos deberes', 's tm');
    if (n === 1) s += K.t(170, 108, 'A y B es la misma pareja que B y A', 's tf');
    if (n === 2) s += K.t(170, 108, 'con orden: 8 · 7 = 56', 's tm') + K.t(170, 130, 'cada pareja salió 2 veces: 56 ÷ 2 = 28', 's to');
    return s;
  };
  // 2 · Seis canciones y tres cupos iguales del concurso.
  const canciones = K => {
    let s = '';
    for (let i = 0; i < 6; i++) s += K.r(26 + i * 50, 10, 38, 38, 'fa', 6) + K.t(45 + i * 50, 35, `♪${i + 1}`, 's');
    [90, 170, 250].forEach(x => { s += K.r(x - 30, 66, 60, 34, 'fc d', 8) + K.t(x, 88, 'cupo', 's tm'); });
    return s + K.t(170, 124, 'tres cupos iguales: no hay primero ni último', 's tg');
  };
  xpCambia('icf-ma-azar-2', {
    'De 8 estudiantes se escogen 2': conFig({ alto: 140, alt: 'Ocho estudiantes, de la A a la H, y dos puestos iguales', dib: curso8 }, [0, 1, 1, 1, 1, 2]),
    'De 6 canciones, una emisora': conFig({ alto: 134, alt: 'Seis canciones y tres cupos iguales para el concurso', dib: canciones }),
  });

  // 3 · La ruleta de 8 casillas: 3 azules, 4 rojas y 1 verde. `n` enciende un color: 1 verde, 2 azul, 3 rojo y azul.
  const RUL = [['azul', 3, 'fa'], ['roja', 4, 'ff'], ['verde', 1, 'fo']];
  const ruleta8 = (K, n) => {
    const luz = [[0, 1, 2], [2], [0], [0, 1]][n];
    let s = '', i = 0;
    RUL.forEach(([, k, c], g) => { for (let j = 0; j < k; j++, i++) s += K.sec(88, 76, 60, 90 - i * 45, 90 - (i + 1) * 45, luz.includes(g) ? c : 'fc'); });
    s += K.c(88, 76, 5, 'fk') + K.p([[82, 6], [94, 6], [88, 18]], 'fz');
    RUL.forEach(([et, k, c], g) => { s += K.r(184, 28 + g * 32, 16, 16, luz.includes(g) ? c : 'fc', 3) + K.t(208, 41 + g * 32, `${et}: ${k} ${k === 1 ? 'casilla' : 'casillas'}`, 's', 'start'); });
    const dice = ['', 'verde: 1 de 8 casillas, no 1 de 3 colores', 'azul: 3 de 8, no 3 de 5', 'roja: 4 de 8 · azul: 3 de 8'][n];
    return s + (dice ? K.t(170, 156, dice, n === 3 ? 's to' : 's tf') : '');
  };
  // 3 · La caja de lápices: 5 negros, 3 rojos y 2 azules.
  const LAP = [['negros', 5, 'fz'], ['rojos', 3, 'ff'], ['azules', 2, 'fa']];
  const lapices = K => {
    let s = K.r(18, 16, 304, 92, 'fc', 10), i = 0;
    LAP.forEach(([et, k, c]) => {
      const x0 = 40 + i * 28;
      for (let j = 0; j < k; j++, i++) { const x = 40 + i * 28; s += K.r(x, 46, 14, 52, c, 3) + K.p([[x, 46], [x + 14, 46], [x + 7, 30]], c); }
      s += K.t(x0 + (k * 28 - 14) / 2, 128, `${et}: ${k}`, 's tm');
    });
    return s;
  };
  xpCambia('icf-ma-azar-3', {
    'Una ruleta tiene 8 casillas iguales: 3 azules': conFig({ alto: 164, alt: 'Ruleta de 8 casillas iguales: 3 azules, 4 rojas y 1 verde', dib: ruleta8 }, [0, 1, 2, 0, 3]),
    'Una caja tiene 5 lápices negros': conFig({ alto: 140, alt: 'Una caja con 5 lápices negros, 3 rojos y 2 azules', dib: lapices }),
  });

  // 4 · La encuesta: 80 personas, 30 del campo y 12 del campo con moto; lo que el enunciado no dice queda en «?».
  const encuesta = (K, n) => {
    const X = [130, 200, 270], Y = [50, 84, 118];
    const val = [['12', '?', '30'], ['?', '?', n === 3 ? '50' : '?'], ['?', '?', '80']];
    const luz = [[], [[0, 0], [2, 2]], [[0, 2], [2, 2]], [[0, 0], [1, 2]], [[0, 0], [0, 2]]][n];
    let s = K.t(X[0], 28, 'moto', 's tm') + K.t(X[1], 28, 'sin moto', 's tm') + K.t(X[2], 28, 'total', 's tm');
    ['campo', 'ciudad', 'total'].forEach((et, f) => {
      s += K.t(56, Y[f] + 6, et, 's tm');
      val[f].forEach((d, c) => { const on = luz.some(([a, b]) => a === f && b === c); s += K.r(X[c] - 28, Y[f] - 14, 56, 28, on ? (n === 4 ? 'fo' : 'ff') : 'fc', 4) + K.t(X[c], Y[f] + 6, d, d === '?' ? 's tm' : 's'); });
    });
    const dice = ['', '12 de 80: divide entre todos', '30 de 80: vivir en el campo', '12 de 50: el grupo de la ciudad', '12 de las 30 personas del campo'][n];
    return s + (dice ? K.t(170, 154, dice, n === 4 ? 's to' : 's tf') : '');
  };
  // 4 · La caja de jugos: 4 de mora y 2 de lulo; se sacan dos sin devolver.
  const jugos = K => {
    let s = K.r(16, 22, 232, 76, 'fc', 10);
    for (let i = 0; i < 6; i++) { const x = 30 + i * 36; s += K.r(x, 40, 30, 46, i < 4 ? 'fa' : 'fg', 4) + K.l(x + 20, 40, x + 24, 30, 'lm'); }
    [262, 300].forEach((x, j) => { s += K.r(x, 34, 30, 46, 'fc d', 4) + K.t(x + 15, 96, `${j + 1}.º`, 's tm'); });
    return s + K.t(99, 118, 'mora: 4', 's ta') + K.t(207, 118, 'lulo: 2', 's tg') + K.t(296, 118, 'sin devolver', 's tm');
  };
  xpCambia('icf-ma-azar-4', {
    'Se encuestó a 80 personas': conFig({ alto: 162, alt: 'Tabla de la encuesta: 12 del campo con moto, 30 del campo y 80 en total', dib: encuesta }, [0, 1, 2, 3, 4]),
    'En una caja hay 4 jugos de mora': conFig({ alto: 128, alt: 'Una caja con 4 jugos de mora y 2 de lulo, y dos puestos para sacar dos sin devolver', dib: jugos }),
  });
})();
;
//#archivo js/explora-ma-argumenta.js
// Preicfes · Matemáticas · mundo icf-ma-argumenta: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Es el último mundo de la ruta: cada lección vuelve a escenas de mundos anteriores (porcentajes, conjuntos, primos, áreas,
// sistemas, promedios) para validarlas. Tres ambientes: la pizarra del detective, el tribunal y el expediente.
// Los números de aquí no salen en los ejercicios de la lección.
{
  const signo = x => String(x).replace('-', '−');
  // Cinta de números del 1 al 20, con la marca que se arrastra.
  const NX = k => 18 + k * 15.2;
  const cinta = (K, n, marca, cls = 'fa') => {
    let h = K.l(NX(1) - 8, 120, NX(20) + 8, 120, 'lm');
    for (let k = 1; k <= 20; k++) h += K.l(NX(k), 115, NX(k), 125, 'lm') + (k === n ? '' : K.t(NX(k), 142, k, 's tm'));
    return h + K.r(NX(n) - 12, 128, 24, 20, cls, 6) + K.t(NX(n), 142, n, 'b') + (marca ? K.t(NX(n), 106, marca, 's ta') : '');
  };
  // Recta de −6 a 6.
  const RX = x => 170 + x * 24;
  const recta = (K, y = 120) => {
    let h = K.l(RX(-6.5), y, RX(6.5), y, 'lm');
    for (let x = -6; x <= 6; x++) h += K.l(RX(x), y - 5, RX(x), y + 5, x ? 'lm' : 'la') + K.t(RX(x), y + 20, signo(x), 's tm');
    return h;
  };

  // ================================================================================== lección 1: la pizarra del detective
  // Porcentajes (mundo 3): bajar 20 % y luego subir 20 % no deja el precio igual.
  const vueltaPorcentaje = (v, K) => {
    const Y = q => 180 - q * 1.4, bar = (x, q, et, cls) => K.r(x - 26, Y(q), 52, 180 - Y(q), cls, 4) + K.t(x, Y(q) - 6, q, 'b') + K.t(x, 198, et, 's tm');
    let h = K.l(24, 180, 320, 180, 'lm') + bar(60, 100, 'precio', 'fa');
    h += K.f(v.b, bar(170, 80, '− 20 %', 'fc') + K.ar(92, 50, 140, 64, 'lm') + K.t(116, 46, '× 0.8', 's tm'));
    h += K.f(v.s, bar(280, 96, '+ 20 %', 'fo') + K.ar(202, 64, 250, 50, 'lm') + K.t(226, 46, '× 1.2', 's tm'));
    return h + K.f(v.c, K.l(34, Y(100), 310, Y(100), 'lf d') + K.t(310, Y(100) - 6, 'no vuelve a 100', 's tf', 'end'));
  };
  // «Si termina en 0, es par»: la regla no va al revés.
  const cintaPar = (v, K) => {
    let h = K.r(20, 14, 300, 30, 'fc', 8) + K.t(170, 34, '«Si termina en 0, es par»', 's ta');
    const par = v.n % 2 === 0, cero = v.n % 10 === 0;
    h += cinta(K, v.n, par ? 'par' : 'impar', par && !cero ? 'fg' : 'fa');
    return h + K.t(170, 78, par && !cero ? 'es par y no termina en 0' : cero ? 'termina en 0 y es par: cumple la regla' : 'impar: no dice nada', par && !cero ? 's tg' : 's tm');
  };
  // Conjuntos (mundo 5): «si llueve, el piso se moja» pone un conjunto dentro de otro.
  const vennLluvia = (v, K) => {
    const px = 10 + v.x * 10, py = 10 + v.y * 10, d = Math.hypot(px - 150, py - 100), dentro = d < 82, chico = Math.hypot(px - 150, py - 116) < 40;
    let h = K.c(150, 100, 82, 'fn') + K.c(150, 116, 40, 'fa') + K.t(150, 36, 'piso mojado', 's tm') + K.t(150, 120, 'llueve', 's ta');
    h += K.c(px, py, 8, dentro ? 'fo' : 'fg');
    return h + K.t(330, 196, dentro ? (chico ? 'llovió: el piso se mojó' : 'mojado, sin saber si llovió') : 'piso seco: no llovió', dentro ? 's tm' : 's tg', 'end');
  };
  // Hace falta, pero no basta: dos lados iguales no hacen equilátero al triángulo.
  const isosceles = (v, K) => {
    const A = [100, 180], B = [240, 180], P = [v.x, v.y], la = Math.hypot(P[0] - A[0], P[1] - A[1]), lb = Math.hypot(P[0] - B[0], P[1] - B[1]);
    const iso = Math.abs(la - lb) < 1, eq = iso && Math.abs(la - 140) < 8;
    let h = K.p([A, B, P], iso ? (eq ? 'fo' : 'fg') : 'fn') + K.t(170, 198, '140', 's tm');
    h += K.t((A[0] + P[0]) / 2 - 10, (A[1] + P[1]) / 2, Math.round(la), 's tm', 'end') + K.t((B[0] + P[0]) / 2 + 10, (B[1] + P[1]) / 2, Math.round(lb), 's tm', 'start');
    return h + K.t(330, 24, eq ? 'equilátero' : iso ? 'dos iguales, no equilátero' : 'tres lados distintos', iso && !eq ? 's tg' : 's tm', 'end');
  };
  // Paso a paso: el 15 % de 80 en una barra de 20 casillas de 4.
  const barraPorciento = (v, K) => {
    let h = '';
    for (let k = 0; k < 20; k++) h += K.r(20 + k * 15, 90, 14, 40, k < v.c ? 'fa' : 'fn', 2);
    h += K.cota(20, 150, 320, 150, '80 = 20 casillas de 4');
    h += K.t(20, 70, 'cada casilla: 5 % = 4', 's tm', 'start');
    return h + K.t(320, 70, `${v.c * 5} % → ${v.c * 4}`, 'b ta', 'end');
  };
  // El área no crece como el lado.
  const cuadrados = (v, K) => {
    const u = 20, o = [40, 176];
    let h = '';
    for (let i = 0; i < v.s; i++) for (let j = 0; j < v.s; j++) h += K.r(o[0] + i * u, o[1] - (j + 1) * u, u - 2, u - 2, i < 3 && j < 3 ? 'fa' : 'fo', 2);
    h += K.r(o[0] - 1, o[1] - 3 * u - 1, 3 * u, 3 * u, 'fn d', 2);
    return h + K.t(330, 60, `lado ${v.s}: área ${v.s * v.s}`, 'b ta', 'end') + K.t(330, 84, `${Math.round(v.s * v.s / 9 * 100) / 100} veces la de lado 3`, 's tm', 'end');
  };
  // Lo que viene: un «todos» cae con un solo caso.
  const primos = (v, K) => {
    const P = [3, 5, 7, 11, 13, 17, 19];
    let h = K.t(170, 30, '«Todos los primos son impares»', 's ta');
    P.forEach((q, i) => { h += K.f(v.a, K.r(26 + i * 42, 70, 34, 34, 'fa', 6) + K.t(43 + i * 42, 93, q, 'b')); });
    h += K.f(v.b, K.r(150, 130, 40, 40, 'fo', 6) + K.t(170, 156, '2', 'b') + K.t(170, 190, 'primo y par', 's to'));
    return h + K.f(v.c, K.l(30, 30, 310, 30, 'lo'));
  };

  xpCambia('icf-ma-argumenta-1', {
    '^': { ...xpMira('dibujo', 'Viene de los porcentajes: un descuento y un aumento del mismo porcentaje no se cancelan, porque se sacan de bases distintas. Ese error suena lógico.', { dib: vueltaPorcentaje, v: { b: 0, s: 0, c: 0 }, alto: 206 }, [
      ['Un precio de cien. Baja el veinte por ciento: se multiplica por cero coma ocho.', { b: 1 }],
      ['Queda en ochenta. Ahora sube el veinte por ciento, pero de ochenta.', { b: 1, s: 1 }],
      ['Queda en noventa y seis: no vuelve a cien.', { b: 1, s: 1, c: 1 }],
      ['Decir «bajó y subió lo mismo, queda igual» suena lógico, y es falso.', { b: 1, s: 1, c: 1 }],
    ], 'Un porcentaje se saca de lo que hay en ese momento: bajar y subir lo mismo no deja igual.'), conecta: 'icf-ma-proporcion-2' },
    'Subraya la afirmación **verdadera**': xpHaz('dibujo', '«Si un número termina en 0, es par» es verdadera. ¿Vale al revés? Lleva la marca a un número **par** que **no** termine en 0.', { dib: cintaPar, v: { n: 10 }, cumple: v => v.n % 2 === 0 && v.n % 10 !== 0, sol: { n: 4 }, alto: 160,
      manijas: [{ k: 'n', min: 1, max: 20, paso: 1, cara: 'h', en: v => [NX(v.n), 138], de: x => (x - 18) / 15.2 }],
      lee: v => `${v.n}: ${v.n % 2 ? 'impar' : 'par'}, ${v.n % 10 ? 'no termina en 0' : 'termina en 0'}`, dice: () => 'Busca un par que acabe en otra cifra.' }, 'Una afirmación verdadera puede ser falsa al revés: «si es par, termina en 0» no vale.'),
    'El piso está seco': { ...xpHaz('dibujo', 'Como en los diagramas de conjuntos: «si llueve, el piso se moja» pone «llueve» dentro de «piso mojado». El piso está seco: lleva el punto a donde debe estar.', { dib: vennLluvia, v: { x: 15, y: 11 }, cumple: v => Math.hypot(10 + v.x * 10 - 150, 10 + v.y * 10 - 100) > 86, sol: { x: 29, y: 10 }, alto: 206,
      manijas: [{ k: ['x', 'y'], min: [0, 0], max: [31, 18], paso: [1, 1], cara: 'xy', en: v => [10 + v.x * 10, 10 + v.y * 10], de: (x, y) => [(x - 10) / 10, (y - 10) / 10] }],
      lee: v => (Math.hypot(10 + v.x * 10 - 150, 10 + v.y * 10 - 100) > 86 ? 'fuera de los dos círculos' : 'dentro de «piso mojado»'), dice: () => 'Seco quiere decir fuera del círculo grande.' }, 'Si no pasa lo segundo, no pasó lo primero: fuera del grande, fuera del chico.'), conecta: 'icf-ma-numeros-2' },
    'para que un triángulo sea **equilátero**': xpHaz('dibujo', 'Para ser equilátero **hace falta** tener dos lados iguales. ¿Basta? Arrastra la punta hasta un triángulo con dos lados iguales que **no** sea equilátero.', { dib: isosceles, v: { x: 120, y: 90 }, cumple: v => v.x === 170 && Math.abs(Math.hypot(70, 180 - v.y) - 140) > 12, sol: { x: 170, y: 120 }, alto: 206,
      manijas: [{ k: ['x', 'y'], min: [60, 20], max: [280, 160], paso: [10, 10], cara: 'xy', en: v => [v.x, v.y], de: (x, y) => [x, y] }],
      lee: v => { const a = Math.round(Math.hypot(v.x - 100, v.y - 180)), b = Math.round(Math.hypot(v.x - 240, v.y - 180)); return `lados ${a}, ${b} y 140`; }, dice: () => 'Con la punta justo en la mitad, los lados de los costados son iguales.' }, 'Dos lados iguales hacen falta para ser equilátero, pero no bastan.'),
    'el 15 % de 80': xpHaz('dibujo', 'Para el 15 % de 80, cada paso debe justificarse: 80 se parte en 20 casillas de 4 (cada una es el 5 %). Llena hasta el **15 %**.', { dib: barraPorciento, v: { c: 8 }, metas: { c: 3 }, alto: 170,
      manijas: [{ k: 'c', min: 0, max: 20, paso: 1, cara: 'h', en: v => [20 + v.c * 15, 110], de: x => (x - 20) / 15 }],
      lee: v => `$${v.c} \\cdot 5\\,\\% = ${v.c * 5}\\,\\%$ de 80 $= ${v.c * 4}$`, dice: () => '¿Cuántas veces cabe el 5 % en el 15 %?' }, 'Tres casillas de 4: el 15 % de 80 es 12. Cada paso se puede revisar.'),
    'Si duplico el lado de un cuadrado': xpHaz('dibujo', 'Dani: «si duplico el lado de un cuadrado, su área se duplica». Su cuadrado tiene lado 3. Arrastra el lado hasta el **doble** y mira el área.', { dib: cuadrados, v: { s: 4 }, metas: { s: 6 }, alto: 190,
      manijas: [{ k: 's', min: 1, max: 7, paso: 1, cara: 'h', en: v => [40 + v.s * 20, 182], de: x => (x - 40) / 20 }],
      lee: v => `$${v.s}^2 = ${v.s * v.s}$`, dice: () => 'El doble de 3 es el lado que buscas.' }, 'Con el lado doble el área es 36: cuatro veces 9. El razonamiento de Dani suena bien y es falso.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: para tumbar una afirmación con «todos» no hace falta un razonamiento largo. Basta un solo caso que la incumpla: un contraejemplo.', { dib: primos, v: { a: 0, b: 0, c: 0 }, alto: 206 }, [
      ['La afirmación: todos los primos son impares.', {}],
      ['Tres, cinco, siete, once: muchos casos a favor no la prueban.', { a: 1 }],
      ['El dos es primo y es par.', { a: 1, b: 1 }],
      ['Con ese solo caso, la afirmación queda tachada.', { a: 1, b: 1, c: 1 }],
    ], 'Un solo caso en contra tumba un «todos».'), prepara: 'icf-ma-argumenta-2' },
  });

  // ================================================================================== lección 2: el tribunal
  // Primos (mundo 1): casi todos impares.
  const criba = (v, K) => {
    const pr = n => n > 1 && [2, 3, 5, 7, 11, 13].every(d => d === n || n % d);
    let h = '';
    for (let n = 1; n <= 24; n++) {
      const x = 30 + ((n - 1) % 8) * 40, y = 40 + Math.floor((n - 1) / 8) * 44, es = pr(n);
      h += K.r(x - 16, y - 16, 32, 32, es && v.p ? (n === 2 && v.d ? 'fo' : 'fa') : 'fn', 6) + K.t(x, y + 5, n, es && v.p ? 'b' : 's tm');
    }
    return h + K.f(v.d, K.t(170, 196, 'el 2: el único primo par', 's to'));
  };
  // «Todos los meses tienen 30 días o más».
  const DIAS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], MES = 'EFMAMJJASOND';
  const meses = (v, K) => {
    const Y = d => 170 - (d - 20) * 9;
    let h = K.l(16, Y(30), 288, Y(30), 'lf d') + K.t(334, Y(30) + 4, '30 días', 's tf', 'end');
    DIAS.forEach((d, i) => { const x = 30 + i * 22; h += K.r(x - 9, Y(d), 18, 170 - Y(d), i === v.m ? (d < 30 ? 'fo' : 'fa') : 'fn', 3) + K.t(x, 188, MES[i], i === v.m ? 'b' : 's tm'); });
    return h + K.t(30 + v.m * 22, Y(DIAS[v.m]) - 8, DIAS[v.m], 's ta');
  };
  // «Todo múltiplo de 3 es impar».
  const cintaTres = (v, K) => {
    const m3 = v.n % 3 === 0, par = v.n % 2 === 0;
    let h = K.r(20, 14, 300, 30, 'fc', 8) + K.t(170, 34, '«Todo múltiplo de 3 es impar»', 's ta');
    h += cinta(K, v.n, m3 ? 'de 3' : '', m3 && par ? 'fo' : 'fa');
    return h + K.t(170, 78, m3 ? (par ? 'múltiplo de 3 y par' : 'múltiplo de 3 e impar: cumple') : 'no es múltiplo de 3: no sirve', m3 && par ? 's to' : 's tm');
  };
  // «Si sumo dos números, el resultado es mayor que el primero».
  const suma = (v, K) => {
    let h = recta(K, 130) + K.c(RX(3), 130, 7, 'fa') + K.t(RX(3), 108, 'a = 3', 's ta');
    const r = 3 + v.b;
    h += K.ar(RX(3), 150, RX(r), 150, v.b > 0 ? 'lg' : 'lo');
    return h + K.c(RX(r), 130, 6, v.b > 0 ? 'fg' : 'fo') + K.t(170, 40, `3 + (${signo(v.b)}) = ${signo(r)}`, 'b') + K.t(170, 64, r > 3 ? 'mayor que 3' : 'no es mayor que 3', r > 3 ? 's tm' : 's to');
  };
  // «n² + 1 siempre es par».
  const puntos = (v, K) => {
    const n = Math.abs(v.n), u = n > 4 ? 16 : 20, o = [40, 30];
    let h = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) h += K.c(o[0] + i * u + u / 2, o[1] + j * u + u / 2, u / 2 - 3, 'fa');
    h += K.c(o[0] + n * u + 18, o[1] + u / 2, u / 2 - 3, 'fo');
    const q = v.n * v.n + 1;
    return h + K.t(330, 60, `n = ${signo(v.n)}: ${q}`, 'b', 'end') + K.t(330, 84, q % 2 ? 'impar' : 'par', q % 2 ? 's to' : 's tm', 'end');
  };
  // «Al dividir entre 2, el resultado es menor».
  const mitad = (v, K) => {
    let h = recta(K, 130) + K.c(RX(v.x), 130, 7, 'fa') + K.c(RX(v.x / 2), 130, 5, v.x / 2 < v.x ? 'fg' : 'fo');
    h += K.ar(RX(v.x), 154, RX(v.x / 2), 154, v.x / 2 < v.x ? 'lg' : 'lo');
    return h + K.t(170, 40, `${signo(v.x)} ÷ 2 = ${signo(v.x / 2)}`, 'b') + K.t(170, 64, v.x / 2 < v.x ? 'menor' : 'no es menor', v.x / 2 < v.x ? 's tm' : 's to');
  };
  // Buses cada 4 minutos y trenes cada 6, en un tablero de 1 a 36.
  const tablero = (v, K) => {
    const n = v.f * 6 + v.c + 1;
    let h = '';
    for (let k = 1; k <= 36; k++) {
      const c = (k - 1) % 6, f = Math.floor((k - 1) / 6), x = 30 + c * 38, y = 18 + f * 30, juntos = k % 12 === 0;
      h += K.r(x - 17, y, 34, 26, k === n ? (juntos && k % 24 ? 'fo' : 'fa') : juntos ? 'fc' : 'fn', 5) + K.t(x, y + 18, k, k === n ? 'b' : 's tm');
    }
    return h + K.t(330, 40, n % 4 ? 'sin bus' : 'bus', 's tm', 'end') + K.t(330, 62, n % 6 ? 'sin tren' : 'tren', 's tm', 'end') + K.t(330, 84, n % 24 ? 'no es de 24' : 'de 24', 's tm', 'end');
  };
  // Lo que viene: con un solo dato salen muchas respuestas.
  const recta8 = (v, K) => {
    const X = x => 50 + x * 30, Y = y => 180 - y * 18;
    let h = K.l(X(0), Y(0), X(8.5), Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(8.5), 'lm') + K.t(X(8.5), Y(0) + 16, 'x', 's tm') + K.t(X(0) - 10, Y(8.5), 'y', 's tm');
    h += K.f(v.r, K.l(X(0), Y(8), X(8), Y(0), 'la') + K.t(X(5), Y(5) - 6, 'x + y = 8', 's ta', 'start'));
    for (let x = 0; x <= 8; x++) h += K.f(v.p, K.c(X(x), Y(8 - x), 4, 'fa'));
    return h + K.f(v.u, K.l(X(0), Y(2), X(8), Y(2), 'lg d') + K.c(X(6), Y(2), 7, 'fg') + K.t(X(8), Y(2) - 8, 'y = 2', 's tg', 'end'));
  };

  // Antes de primo-impostor: por qué una fórmula de primos falla. Si n es el número que se suma, todos los sumandos lo
  // tienen de factor y el resultado se arma en rectángulo. Puntos en filas (primo: una sola fila).
  const menor = m => { for (let d = 2; d * d <= m; d++) if (m % d === 0) return d; return 1; };
  const filas = (K, m, d) => {
    const cols = d > 1 ? m / d : m, sp = Math.min(14, 280 / cols);
    let h = '';
    for (let i = 0; i < m; i++) h += K.c(30 + (i % cols) * sp + sp / 2, 56 + Math.floor(i / cols) * sp, sp * 0.33, d > 1 ? 'fo' : 'fa');
    return h;
  };
  const seisN = (v, K) => {
    const n = Math.round(v.n), m = 6 * n + 5;
    let h = K.r(20, 10, 300, 28, 'fc', 8) + K.t(170, 29, '«6n + 5 es primo para todo n»', 's ta') + filas(K, m, v.f ? 5 : 1);
    h += K.t(170, 160, `n = ${n}: 6 · ${n} + 5 = ${m}`, 'b');
    return h + K.t(170, 184, v.f ? `${m} = 5 · ${m / 5}: no es primo` : 'solo en fila: primo', v.f ? 's to' : 's tm');
  };
  const dosN = (v, K) => {
    const m = 2 * v.n * v.n + 3, d = menor(m);
    let h = K.r(20, 10, 300, 28, 'fc', 8) + K.t(170, 29, '«2n² + 3 es primo para todo n»', 's ta') + filas(K, m, d);
    h += K.t(170, 150, d > 1 ? `${m} = ${d} · ${m / d}` : `${m}: solo en fila`, d > 1 ? 'b to' : 'b') + K.l(70, 180, 270, 180, 'lm');
    for (let n = 0; n <= 4; n++) h += K.l(70 + n * 50, 175, 70 + n * 50, 185, 'lm') + K.t(70 + n * 50, 200, n, 's tm');
    return h;
  };

  const ARG2_PRIMO = {
    'El primero es 3: mueve el segundo': viejo => [viejo,
      xpMira('dibujo', 'Que una fórmula funcione en los primeros casos no prueba nada. Para hallar el caso que falla, busca un n que deje sacar un **factor común**.', { dib: seisN, v: { n: 0, f: 0 }, alto: 200 }, [
        ['La afirmación: seis n más cinco es primo. Con n igual a cero da 5, que es primo.', {}],
        ['Con n igual a 1, 2, 3 y 4 salen 11, 17, 23 y 29: todos primos. Parece que siempre.', { n: 4 }],
        ['Prueba n igual a 5, el mismo número que se suma: los dos sumandos tienen el factor 5.', { n: 5 }, '$6 \\cdot 5 + 5$'],
        ['Se saca el 5 de factor común: 5 por 7 da 35, y los puntos se arman en rectángulo.', { f: 1 }, '$5 \\cdot (6 + 1) = 35$'],
        ['Con cuadrados pasa igual: si todos los sumandos comparten un factor, el resultado no es primo.', {}],
      ], 'Si n hace que todos los sumandos compartan un factor, se saca de factor común y el resultado no es primo.'),
      xpHaz('dibujo', '«2n² + 3 es primo para todo n». Mueve n hasta un caso que **no** sea primo: busca un factor que compartan los sumandos.', { dib: dosN, v: { n: 1 }, cumple: v => menor(2 * v.n * v.n + 3) > 1, sol: { n: 3 }, alto: 210,
        manijas: [{ k: 'n', min: 0, max: 4, paso: 1, cara: 'h', en: v => [70 + v.n * 50, 180], de: x => (x - 70) / 50 }],
        lee: v => `$2 \\cdot ${v.n}^2 + 3 = ${2 * v.n * v.n + 3}$`, dice: () => 'Con 0, 1 y 2 sale primo. ¿Qué n comparte factor con el 3?' },
      'Con n = 3 los dos sumandos tienen el factor 3: 2 · 9 + 3 = 3 · (6 + 1) = 21, que no es primo.')],
  };

  xpCambia('icf-ma-argumenta-2', {
    '^': { ...xpMira('dibujo', 'Viene de los primos: en la criba casi todos los primos son impares. Pero «casi todos» no es «todos»: uno solo basta para tumbar la frase.', { dib: criba, v: { p: 0, d: 0 }, alto: 206 }, [
      ['Los números del uno al veinticuatro.', {}],
      ['Los primos: dos, tres, cinco, siete, once, trece, diecisiete, diecinueve y veintitrés.', { p: 1 }],
      ['Todos son impares, menos uno: el dos.', { p: 1, d: 1 }],
      ['Ese solo caso basta para que «todos los primos son impares» sea falsa.', { p: 1, d: 1 }],
    ], 'Muchos casos a favor no prueban un «todos»; uno en contra lo tumba.'), conecta: 'icf-ma-cuentas-3' },
    'Todos los meses tienen 30 días o más': xpHaz('dibujo', 'En el juicio, el abogado afirma: «todos los meses tienen 30 días o más». Lleva el puntero al mes que lo tumba.', { dib: meses, v: { m: 4 }, cumple: v => DIAS[v.m] < 30, sol: { m: 1 }, alto: 200,
      manijas: [{ k: 'm', min: 0, max: 11, paso: 1, cara: 'h', en: v => [30 + v.m * 22, 186], de: x => (x - 30) / 22 }],
      lee: v => `${DIAS[v.m]} días`, dice: () => 'Busca la barra que no llega a la línea.' }, 'Febrero tiene 28 o 29 días: un solo mes basta para tumbar el «todos».'),
    'Todo múltiplo de 4 es múltiplo de 8': xpHaz('dibujo', '«Todo múltiplo de 3 es impar». Lleva la marca a un número que la tumbe: tiene que **ser** múltiplo de 3 y **no** ser impar.', { dib: cintaTres, v: { n: 9 }, cumple: v => v.n % 6 === 0, sol: { n: 6 }, alto: 160,
      manijas: [{ k: 'n', min: 1, max: 20, paso: 1, cara: 'h', en: v => [NX(v.n), 138], de: x => (x - 18) / 15.2 }],
      lee: v => `${v.n}: ${v.n % 3 ? 'no es de 3' : 'de 3'} y ${v.n % 2 ? 'impar' : 'par'}`, dice: () => 'Un número par que esté en la tabla del 3.' }, 'El contraejemplo cumple la condición y falla la conclusión: el 6, el 12 o el 18.'),
    'Si sumo dos números, el resultado es mayor que el primero': xpHaz('dibujo', '«Si sumo dos números, el resultado es mayor que el primero». El primero es 3: mueve el segundo hasta que la suma **no** quede a la derecha del 3.', { dib: suma, v: { b: 2 }, cumple: v => v.b <= 0, sol: { b: -2 }, alto: 180,
      manijas: [{ k: 'b', min: -6, max: 3, paso: 1, cara: 'h', en: v => [RX(3 + v.b), 150], de: x => (x - 170) / 24 - 3 }],
      lee: v => `$3 + (${signo(v.b)}) = ${signo(3 + v.b)}$`, dice: () => 'Sumar no siempre lleva a la derecha.' }, 'Con el cero o un negativo la suma no crece: la frase solo vale para positivos.'),
    'si ocurre siempre o a veces': xpHaz('dibujo', 'Con n entero, «n² + 1 siempre es par». Prueba y cambia n hasta un caso en que salga **impar**.', { dib: puntos, v: { n: 3 }, cumple: v => (v.n * v.n + 1) % 2 === 1, sol: { n: 2 }, alto: 170,
      manijas: [{ k: 'n', min: -5, max: 5, paso: 1, cara: 'h', en: v => [170 + v.n * 28, 160], de: x => (x - 170) / 28 }],
      lee: v => `$${v.n < 0 ? `(${signo(v.n)})` : v.n}^2 + 1 = ${v.n * v.n + 1}$`, dice: () => 'Mira qué pasa cuando n es par.' }, 'Con n impar sale par; con n par, impar: ocurre a veces, no siempre.'),
    'Al dividir un número entre 2': xpHaz('dibujo', '«Al dividir un número entre 2, el resultado es menor». Mueve el número hasta que su mitad **no** quede a su izquierda.', { dib: mitad, v: { x: 4 }, cumple: v => v.x <= 0, sol: { x: -4 }, alto: 180,
      manijas: [{ k: 'x', min: -6, max: 6, paso: 1, cara: 'h', en: v => [RX(v.x), 130], de: x => (x - 170) / 24 }],
      lee: v => `$${signo(v.x)} \\div 2 = ${signo(v.x / 2)}$`, dice: () => 'Prueba con el cero y con los negativos.' }, 'La mitad de −4 es −2, que es mayor: los negativos y el cero tumban la frase.'),
    'Subraya el cambio que la tumba': xpHaz('dibujo', 'En la terminal sale un bus cada 4 minutos y un tren cada 6. El cartel: «si salen juntos, pasó un múltiplo de 24 minutos». Lleva la marca al minuto que lo tumba.', { dib: tablero, v: { c: 1, f: 2 }, cumple: v => { const n = v.f * 6 + v.c + 1; return n % 12 === 0 && n % 24 !== 0; }, sol: { c: 5, f: 1 }, alto: 200,
      manijas: [{ k: ['c', 'f'], min: [0, 0], max: [5, 5], paso: [1, 1], cara: 'xy', en: v => [30 + v.c * 38, 31 + v.f * 30], de: (x, y) => [(x - 30) / 38, (y - 31) / 30] }],
      lee: v => `minuto ${v.f * 6 + v.c + 1}`, dice: () => 'Salen juntos cuando el minuto está en las dos tablas.' }, 'Salen juntos a los 12 minutos, que no es múltiplo de 24: el cartel cae.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: a veces lo que falla no es el razonamiento sino los datos. Con «x + y = 8» y enteros desde 0 salen nueve parejas; hace falta otro dato para dejar una.', { dib: recta8, v: { r: 0, p: 0, u: 0 }, alto: 206 }, [
      ['Un solo dato: x más y es ocho.', { r: 1 }],
      ['Con enteros desde cero caben nueve parejas sobre la recta.', { r: 1, p: 1 }],
      ['Si además y es dos, queda una sola: seis y dos.', { r: 1, p: 1, u: 1 }],
      ['Un dato dejaba nueve respuestas; dos datos, una sola.', { r: 1, p: 1, u: 1 }],
    ], 'Si con los datos salen varias respuestas, la información no alcanza.'), prepara: 'icf-ma-argumenta-3' },
  });

  xpCambia('icf-ma-argumenta-2', ARG2_PRIMO);   // después: la clave es el texto que deja el cambio de arriba

  // ================================================================================== lección 3: el expediente
  // Promedio (mundo 14): el promedio por la cantidad de datos da la suma, aunque no se sepa cada dato.
  const sumaPromedio = (v, K) => {
    const Y = q => 170 - q * 8, d = [9, 14, 13];
    let h = K.l(24, 170, 320, 170, 'lm');
    d.forEach((q, i) => { h += K.r(50 + i * 60 - 20, Y(q), 40, 170 - Y(q), v.s ? 'fn' : 'fa', 4) + K.t(50 + i * 60, Y(q) - 6, v.s ? '?' : q, v.s ? 's tm' : 'b'); });
    h += K.f(v.m, K.l(24, Y(12), 200, Y(12), 'lf d') + K.t(200, Y(12) - 6, 'promedio 12', 's tf', 'end'));
    return h + K.f(v.t, K.r(236, 60, 80, 70, 'fc', 8) + K.t(276, 88, '3 · 12', 's tm') + K.t(276, 114, '= 36', 'b ta'));
  };
  // Una caja con base 3 × 4: sin el volumen no hay alto; con él, uno solo.
  const cajaAlto = (v, K) => K.caja([110, 186], 15, 3, 4, v.h, 'fa') + K.t(330, 50, `volumen = 3 · 4 · ${v.h}`, 's tm', 'end') + K.t(330, 76, `= ${12 * v.h}`, 'b ta', 'end');
  // Dos rectas de precios: cada dato solo es una recta de posibles; juntos se cruzan.
  const dosRectas = (v, K) => {
    const X = x => 50 + x * 42, Y = y => 180 - y * 22;
    let h = K.l(X(0), Y(0), X(6.5), Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(7.5), 'lm');
    for (let k = 1; k <= 6; k++) h += K.t(X(k), Y(0) + 16, k, 's tm') + K.t(X(0) - 10, Y(k) + 4, k, 's tm', 'end');
    h += K.l(X(0), Y(7), X(3.5), Y(0), 'la') + K.t(X(0.4) + 6, Y(7) + 4, '2x + y = 7', 's ta', 'start');
    h += K.l(X(0), Y(4), X(4), Y(0), 'lg') + K.t(X(4) - 2, Y(0) - 8, 'x + y = 4', 's tg', 'start');
    const a = 2 * v.x + v.y === 7, b = v.x + v.y === 4;
    return h + K.c(X(v.x), Y(v.y), 8, a && b ? 'fo' : a || b ? 'fa' : 'fn') + K.t(330, 24, `cuaderno ${v.x}, lápiz ${v.y}`, 's tm', 'end');
  };
  // Edades de tres hermanos con promedio 15.
  const hermanos = (v, K) => {
    const Y = q => 180 - q * 7, d = [12, 14, v.c], m = (12 + 14 + v.c) / 3;
    let h = K.l(24, 180, 320, 180, 'lm') + K.l(24, Y(15), 290, Y(15), 'lf d') + K.t(334, Y(15) - 6, 'pide 15', 's tf', 'end');
    d.forEach((q, i) => { h += K.r(70 + i * 80 - 22, Y(q), 44, 180 - Y(q), i === 2 ? 'fo' : 'fa', 4) + K.t(70 + i * 80, Y(q) - 6, q, 'b'); });
    return h + K.l(24, Y(m), 290, Y(m), 'la') + (Math.abs(m - 15) > 0.01 ? K.t(334, Y(m) + 16, `hay ${Math.round(m * 100) / 100}`, 's ta', 'end') : '');
  };
  // «¿Es x mayor que y?» con solo el dato «x es par».
  const xy = (v, K) => {
    const X = k => 30 + k * 28;
    let h = K.l(X(0) - 8, 120, X(10) + 8, 120, 'lm');
    for (let k = 0; k <= 10; k++) h += K.l(X(k), 115, X(k), 125, 'lm') + K.t(X(k), 160, k, 's tm');
    h += K.c(X(v.x), 120, 9, v.x % 2 ? 'fn' : 'fa') + K.t(X(v.x), 98, 'x', 'b') + K.c(X(v.y), 120, 7, 'fc') + K.t(X(v.y), 146, 'y', 'b');
    return h + K.t(170, 40, `x = ${v.x} (${v.x % 2 ? 'impar' : 'par'}), y = ${v.y}`, 's tm') + K.t(170, 64, v.x > v.y ? 'x es mayor' : v.x < v.y ? 'x es menor' : 'iguales', 's ta');
  };
  // Una carretera: tiempo y velocidad alcanzan para la distancia.
  const carretera = (v, K) => {
    const X = d => 20 + d * 1.25;
    let h = K.l(X(0), 120, X(240), 120, 'lm');
    for (let d = 0; d <= 240; d += 30) h += K.l(X(d), 114, X(d), 126, 'lm') + K.t(X(d), 146, d, 's tm');
    h += K.r(X(v.d) - 16, 92, 32, 20, 'fa', 5) + K.c(X(v.d) - 8, 114, 4, 'fc') + K.c(X(v.d) + 8, 114, 4, 'fc');
    return h + K.t(170, 40, `${v.d} km a 60 km/h: ${Math.round(v.d / 60 * 100) / 100} h`, 's ta') + K.t(170, 64, 'salió 8:20 · llegó 10:50', 's tm');
  };
  // Tres pagos que suman 45, nadie más de 20: el menor pago posible.
  const pagos = (v, K) => {
    const Y = q => 170 - q * 6, c = 45 - v.a - v.b, mal = c > 20;
    let h = K.l(24, 170, 320, 170, 'lm') + K.l(24, Y(20), 320, Y(20), 'lf d') + K.t(320, Y(20) - 6, 'tope: 20', 's tf', 'end');
    [[v.a, 'fa'], [v.b, 'fa'], [Math.min(c, 26), mal ? 'fo' : 'fg']].forEach(([q, cls], i) => { h += K.r(60 + i * 80 - 22, Y(q), 44, 170 - Y(q), cls, 4) + K.t(60 + i * 80, Y(q) - 6, i === 2 ? c : q, 'b'); });
    return h + K.t(220, 190, mal ? 'el tercero pasa el tope' : 'el tercero', mal ? 's to' : 's tm');
  };

  xpCambia('icf-ma-argumenta-3', {
    '^': { ...xpMira('dibujo', 'Viene del promedio: aunque no se sepa cada dato, el promedio por la cantidad de datos da la suma. Un dato puede estar escondido en otros.', { dib: sumaPromedio, v: { s: 0, m: 0, t: 0 }, alto: 200 }, [
      ['Tres compras: nueve, catorce y trece mil.', {}],
      ['Su promedio es doce.', { m: 1 }],
      ['Si se tapan los tres datos y solo queda el promedio…', { m: 1, s: 1 }],
      ['…la suma sigue saliendo: tres por doce, treinta y seis.', { m: 1, s: 1, t: 1 }],
    ], 'Promedio por cantidad = suma: un dato que no se ve puede salir de otros.'), conecta: 'icf-ma-datos-2' },
    'Se quiere el alto de una caja': xpHaz('dibujo', 'Una caja tiene base de 3 × 4. Sin otro dato su alto puede ser cualquiera; el dato que faltaba es su volumen: **60**. Sube el alto hasta que lo cumpla.', { dib: cajaAlto, v: { h: 2 }, metas: { h: 5 }, alto: 200,
      manijas: [{ k: 'h', min: 1, max: 7, paso: 1, cara: 'v', en: v => [80, 186 - v.h * 15], de: (x, y) => (186 - y) / 15 }],
      lee: v => `$3 \\cdot 4 \\cdot ${v.h} = ${12 * v.h}$`, dice: () => 'La base ya da 12 cubitos por piso.' }, 'Con la base y el volumen el alto queda determinado: una sola respuesta.'),
    'el precio de un lápiz': { ...xpHaz('dibujo', 'Como en los sistemas: 2 cuadernos y un lápiz valen 7; uno y uno, 4. Cada dato solo es una recta de precios. Lleva el punto al único que cumple los dos.', { dib: dosRectas, v: { x: 1, y: 1 }, cumple: v => 2 * v.x + v.y === 7 && v.x + v.y === 4, sol: { x: 3, y: 1 }, alto: 206,
      manijas: [{ k: ['x', 'y'], min: [0, 0], max: [6, 7], paso: [1, 1], cara: 'xy', en: v => [50 + v.x * 42, 180 - v.y * 22], de: (x, y) => [(x - 50) / 42, (180 - y) / 22] }],
      lee: v => `$2 \\cdot ${v.x} + ${v.y} = ${2 * v.x + v.y}$ · $${v.x} + ${v.y} = ${v.x + v.y}$`, dice: () => 'Busca dónde se cruzan las dos rectas.' }, 'Un dato solo deja muchos precios; los dos juntos, uno: donde se cruzan.'), conecta: 'icf-ma-ecuaciones-3' },
    'edad promedio de 3 hermanos': xpHaz('dibujo', 'Se pide la edad del tercer hermano. Datos: los otros tienen 12 y 14, y el promedio de los tres es **15**. Sube su barra hasta que el promedio sea 15.', { dib: hermanos, v: { c: 13 }, metas: { c: 19 }, alto: 200,
      manijas: [{ k: 'c', min: 5, max: 24, paso: 1, cara: 'v', en: v => [230, 180 - v.c * 7], de: (x, y) => (180 - y) / 7 }],
      lee: v => `$(12 + 14 + ${v.c}) \\div 3 = ${Math.round((26 + v.c) / 3 * 100) / 100}$`, dice: () => 'Los tres deben sumar tres veces el promedio.' }, 'Los tres suman 45: el tercero tiene 45 − 26 = 19. Con esos datos alcanza.'),
    'Dato 2: x es par': xpHaz('dibujo', '¿Es x mayor que y? Con el dato «x es par» solo, ¿alcanza? Pon a x en un número **par** y **mayor** que y; así ves que ese dato no decide.', { dib: xy, v: { x: 2, y: 5 }, cumple: v => v.x % 2 === 0 && v.x > v.y, sol: { x: 6, y: 5 }, alto: 170,
      manijas: [{ k: 'x', min: 0, max: 10, paso: 1, cara: 'h', en: v => [30 + v.x * 28, 120], de: x => (x - 30) / 28 }, { k: 'y', min: 0, max: 10, paso: 1, cara: 'h', en: v => [30 + v.y * 28, 140], de: x => (x - 30) / 28 }],
      lee: v => `x = ${v.x}, y = ${v.y}`, dice: () => 'Antes x era par y menor; ahora haz que sea par y mayor.' }, 'Con x = 2 e y = 5, x es menor; con x = 6 e y = 5, mayor: el dato «x es par» no alcanza.'),
    'Un bus salió a las 7:10': xpHaz('dibujo', 'Un bus salió a las 8:20 y llegó a las 10:50, siempre a 60 km/h. No dicen la distancia, pero se puede sacar. Lleva el bus a donde llegó.', { dib: carretera, v: { d: 60 }, metas: { d: 150 }, alto: 170,
      manijas: [{ k: 'd', min: 0, max: 240, paso: 30, cara: 'h', en: v => [20 + v.d * 1.25, 102], de: x => (x - 20) / 1.25 }],
      lee: v => `$${v.d} \\div 60 = ${Math.round(v.d / 60 * 100) / 100}$ h`, dice: () => 'Primero cuenta cuánto tiempo viajó.' }, 'Viajó 2.5 h a 60 km/h: 150 km. El dato estaba escondido en las horas.'),
    'recogieron 30 tapas': xpHaz('dibujo', 'Tres amigos pagaron entre todos **45** mil y nadie pagó más de 20. No se sabe cuánto puso cada uno. Mueve los dos primeros pagos hasta que el tercero sea **el menor posible**.', { dib: pagos, v: { a: 15, b: 15 }, metas: { a: 20, b: 20 }, alto: 200,
      manijas: [{ k: 'a', min: 5, max: 20, paso: 1, cara: 'v', en: v => [60, 170 - v.a * 6], de: (x, y) => (170 - y) / 6 }, { k: 'b', min: 5, max: 20, paso: 1, cara: 'v', en: v => [140, 170 - v.b * 6], de: (x, y) => (170 - y) / 6 }],
      lee: v => `tercero: $45 - ${v.a} - ${v.b} = ${45 - v.a - v.b}$`, dice: () => 'Lo que los otros ponen de más, el tercero lo pone de menos.' }, 'Si los otros dos ponen el tope, el tercero pone 5: al menos 5 mil, con seguridad.'),
  });
}
