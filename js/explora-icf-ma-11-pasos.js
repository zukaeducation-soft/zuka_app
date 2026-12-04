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
