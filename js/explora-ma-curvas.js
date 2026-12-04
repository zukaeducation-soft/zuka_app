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
