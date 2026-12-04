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
