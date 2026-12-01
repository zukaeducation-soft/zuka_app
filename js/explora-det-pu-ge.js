// Lecciones muy detalladas del mundo «pu-ge» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien casi
// no sabe nada: cada palabra y cada signo se explican antes de usarse, cada capítulo termina en «tu turno» y los ejercicios van
// intercalados. Los números y las figuras son distintos de los de los ejercicios, el gimnasio y la evaluación.
{
  // ------------------------------------------------------------------------------------------------ piezas comunes
  const MATE = { '°': '^\\circ', 'π': '\\pi', '≈': '\\approx', '²': '^{2}', '³': '^{3}' };
  const fq = t => `$\\text{${t.replace(/[°π≈²³]/g, c => `}${MATE[c]}\\text{`)}}$`;
  const N = x => Math.round(x);
  // Las fichas se escriben con las respuestas primero: aquí se revuelven para que tocarlas en orden no resuelva nada.
  const revuelve = (f, r) => {
    const m = [...f.filter((_, i) => i % 2), ...f.filter((_, i) => !(i % 2)).reverse()];
    for (let k = 0; k < m.length; k++) { const g = [...m.slice(k), ...m.slice(0, k)]; if (r.every((x, i) => g[i] !== x)) return g; }
    return m;
  };
  // «Tu turno» de casillas: filas [rótulo o $fórmula$, respuesta].
  const cas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([a, r]) => ({ tex: a.startsWith('$') ? a : fq(a), r })), fichas: revuelve(fichas, filas.map(x => x[1])), pista }, idea);
  const tit = (v, K, y = 18) => (v.t ? K.t(170, y, v.t, 'ta') : '');
  const pie = (v, K, y) => (v.r ? K.t(170, y, v.r, 'b tg') : '');
  // Abertura entre los ángulos a0 y a1 (contra las agujas del reloj), con su rótulo a la distancia d.
  const abre = (K, V, a0, a1, r, label, cls = 'fa', tcls = 'ta', d = r + 18) => {
    const [x, y] = K.at(V[0], V[1], d, (a0 + a1) / 2);
    return K.sec(V[0], V[1], r, a0, a1, cls) + (label ? K.t(x, y + 5, label, tcls) : '');
  };
  const rayo = (K, V, g, L, cls = '') => K.l(...V, ...K.at(...V, L, g), cls);
  // El cuadrito que marca la esquina recta en V, entre los lados hacia P y hacia Q.
  const esquina = (K, V, P, Q, s = 11) => {
    const u = W => { const d = Math.hypot(W[0] - V[0], W[1] - V[1]) || 1; return [(W[0] - V[0]) / d * s, (W[1] - V[1]) / d * s]; };
    const a = u(P), b = u(Q);
    return K.pl([[V[0] + a[0], V[1] + a[1]], [V[0] + a[0] + b[0], V[1] + a[1] + b[1]], [V[0] + b[0], V[1] + b[1]]], 'lm');
  };
  // Cuadrícula de c × f cuadros de lado u, con la esquina de arriba en (x, y).
  const malla = (K, x, y, c, f, u) => {
    let h = '';
    for (let i = 0; i <= c; i++) h += K.l(x + i * u, y, x + i * u, y + f * u, 'ls');
    for (let j = 0; j <= f; j++) h += K.l(x, y + j * u, x + c * u, y + j * u, 'ls');
    return h;
  };
  const elipse = (x, y, rx, ry, cls = '') => `<ellipse class="xf ${cls}" cx="${XPK.n(x)}" cy="${XPK.n(y)}" rx="${XPK.n(rx)}" ry="${XPK.n(ry)}"/>`;
  const curva = (d, cls = '') => `<path class="${cls}" d="${d}"/>`;
  // Añade un cambio de dibujo al momento i de la explicación del capítulo `cap`.
  const mueve = (id, cap, i, v) => {
    const L = EXPLORA[id], p = L.pasos.find(q => q.tipo === 'muestra' && L.caps[q.cap] === cap);
    p.momentos[i] = { ...p.momentos[i], v: { ...p.momentos[i].v, ...v } };
  };
  // Tabla de errores: a la izquierda lo que está mal y a la derecha lo correcto; cada fila aparece con f1, f2…
  const errores = filas => (v, K) => K.t(87, 18, 'mal', 's tf') + K.t(253, 18, 'bien', 's to') + filas.map(([m, b], i) => {
    const y = 48 + i * 40;
    return K.f(v['f' + (i + 1)], K.r(6, y - 19, 162, 30, 'ff', 8) + K.t(87, y + 1, m, 's') + K.r(172, y - 19, 162, 30, 'fo', 8) + K.t(253, y + 1, b, 's'));
  }).join('') + (v.t ? K.t(170, 34 + filas.length * 40, v.t, 's ta') : '');

  // ================================================================================================ pu-ge-1 · ángulos
  {
    const abertura = (v, K) => {
      const V = [160, 158], L = 82 + 48 * v.largo, a = N(v.a);
      return tit(v, K) + K.f(v.r2, abre(K, V, 0, v.a, 34, v.num > 0.5 ? `${a}°` : '', 'fa', 'ta', 56) + rayo(K, V, v.a, L, 'la gr'))
        + rayo(K, V, 0, L, 'gr') + K.c(...V, 5, 'fk') + K.f(v.vert, K.t(V[0], 184, 'vértice', 's tg'));
    };
    const conNombre = (v, K) => {
      const V = [170, 118], a = N(v.a);
      return tit(v, K) + abre(K, V, 0, v.a, 40, `${a}°`, 'fa', 'ta', 62) + rayo(K, V, 0, 92) + rayo(K, V, v.a, 92, 'la gr')
        + (a === 90 ? K.f(v.sq, esquina(K, V, [260, 118], [170, 28], 16)) : '') + K.c(...V, 5, 'fk');
    };
    // Tres parientes de un ángulo de 66°: complemento, suplemento y opuesto por el vértice.
    const parientes = (v, K) => {
      const A = [24, 142], B = [168, 142], C = [282, 112], p = N(v.p), nom = (x, s, k) => K.t(x, 182, s, p === k ? 's ta' : 's tm');
      return tit(v, K)
        + abre(K, A, 0, 66, 30, '66°', 'fa', 'ta', 48) + K.f(v.r1, abre(K, A, 66, 90, 40, '24°', 'fg', 'tg', 56)) + rayo(K, A, 0, 70) + rayo(K, A, 90, 70) + rayo(K, A, 66, 70, 'la') + esquina(K, A, [90, 142], [24, 70], 9)
        + abre(K, B, 0, 66, 30, '66°', 'fa', 'ta', 47) + K.f(v.r2, abre(K, B, 66, 180, 24, '114°', 'fg', 'tg', 44)) + K.l(112, 142, 224, 142) + rayo(K, B, 66, 70, 'la')
        + abre(K, C, 0, 66, 22, '66°', 'fa', 'ta', 38) + K.f(v.r3, abre(K, C, 180, 246, 22, '66°', 'fa', 'ta', 38)) + K.l(234, 112, 330, 112) + K.l(...K.at(...C, 52, 66), ...K.at(...C, 52, 246))
        + nom(52, 'complemento', 1) + nom(168, 'suplemento', 2) + nom(282, 'opuesto', 3);
    };
    // Media vuelta repartida en partes de 30°.
    const reparto = (v, K) => {
      const V = [170, 150], n = N(v.n);
      let h = tit(v, K) + abre(K, V, 0, 30, 84, v.a > 0.5 ? '30°' : '', 'fg', 'tg', 106) + abre(K, V, 30, 180, 70, v.b > 0.5 ? '150°' : '', 'fa', 'ta', 92);
      for (let i = 2; i < n; i++) h += rayo(K, V, i * 30, 70, 'lm');
      return h + K.l(40, 150, 300, 150) + rayo(K, V, 30, 100, 'gr') + K.c(...V, 5, 'fk') + pie(v, K, 186);
    };
    const parale = (v, K) => {
      const X = y => 170 + (101 - y) / 2.25, y2a = 140 + v.inc, y2b = 140 - v.inc;
      let h = K.f(v.den, K.r(20, 62, 300, 78, 'fo', 0)) + tit(v, K) + K.l(20, 62, 320, 62, 'gr') + K.f(v.dos, K.l(20, y2a, 320, y2b, 'gr'));
      h += K.f(v.tr, K.l(X(26), 26, X(182), 182, 'la gr'));
      const nums = [[-24, -10], [24, -10], [-28, 20], [20, 20]];
      [62, 140].forEach((y, k) => nums.forEach(([dx, dy], i) => { h += K.f(v.num, K.t(X(y) + dx, y + dy, k * 4 + i + 1, 's')); }));
      return h + (v.r ? K.t(170, 196, v.r, 's tg') : '');
    };
    // Dos paralelas y una transversal que forma a grados con ellas. Esquinas: NE, NO, SO, SE de cada cruce.
    const cruces = a => {
      const t = Math.tan(a * Math.PI / 180), X = y => 170 + (104 - y) / t;
      return { P: [X(62), 62], Q: [X(146), 146], arr: [X(30), 30], aba: [X(178), 178] };
    };
    const esq = (K, V, i, a, label, cls, tcls) => {
      const [d, h] = [[0, a], [a, 180], [180, 180 + a], [180 + a, 360]][i];
      return abre(K, V, d, h, 20, label, cls, tcls, 37);
    };
    const lineas = (K, a) => { const c = cruces(a); return K.l(20, 62, 320, 62) + K.l(20, 146, 320, 146) + K.l(...c.arr, ...c.aba, 'la gr'); };
    const ocho = (v, K) => {
      const c = cruces(68);
      return tit(v, K) + K.f(v.d, esq(K, c.P, 1, 68, '112°', 'fa', 'ta')) + K.f(v.op, esq(K, c.P, 3, 68, '112°', 'fa', 'ta')) + K.f(v.co, esq(K, c.Q, 1, 68, '112°', 'fa', 'ta'))
        + K.f(v.ve, esq(K, c.P, 2, 68, '68°', 'fg', 'tg') + esq(K, c.P, 0, 68, '68°', 'fg', 'tg')) + K.f(v.re, esq(K, c.Q, 0, 68, '68°', 'fg', 'tg') + esq(K, c.Q, 2, 68, '68°', 'fg', 'tg') + esq(K, c.Q, 3, 68, '112°', 'fa', 'ta'))
        + lineas(K, 68) + pie(v, K, 202);
    };
    const balanza = (v, K) => {
      const n = N(v.n), w = N(v.w);
      let h = tit(v, K, 24) + K.l(30, 126, 150, 126, 'gr') + K.l(190, 126, 310, 126, 'gr') + K.l(90, 126, 90, 146) + K.l(250, 126, 250, 146) + K.l(90, 146, 250, 146) + K.p([[170, 146], [152, 176], [188, 176]], 'fn');
      for (let i = 0; i < n; i++) h += K.r(36 + i * 38, 88, 34, 36, 'fa', 6) + K.t(53 + i * 38, 112, 'x', 'b ta');
      h += K.f(v.pw, K.c(130, 105, 18, 'fg') + K.t(130, 110, w, 'b'));
      return h + K.r(220, 88, 60, 36, 'fg', 6) + K.t(250, 112, N(v.d), 'b') + pie(v, K, 200);
    };
    const conj = (v, K) => {
      const c = cruces(66);
      return tit(v, K) + esq(K, c.P, 3, 66, v.va > 0.5 ? '114°' : v.le > 0.5 ? 'x + 48' : '', 'fg', 'tg') + esq(K, c.Q, 0, 66, v.va > 0.5 ? '66°' : v.le > 0.5 ? 'x' : '', 'fa', 'ta') + lineas(K, 66) + pie(v, K, 202);
    };
    // Tres triángulos con rayitas en los lados iguales.
    const raya = (K, P, Q, n) => {
      const mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, d = Math.hypot(Q[0] - P[0], Q[1] - P[1]), ux = (Q[0] - P[0]) / d, uy = (Q[1] - P[1]) / d;
      let h = '';
      for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 5; h += K.l(mx + ux * o - uy * 6, my + uy * o + ux * 6, mx + ux * o + uy * 6, my + uy * o - ux * 6, 'lg'); }
      return h;
    };
    const EQ = [[18, 130], [102, 130], [60, 57.3]], IS = [[135, 130], [205, 130], [170, 40]], ES = [[232, 130], [330, 130], [250, 60]];
    const tres = (K, cual) => {
      const T = (P, i) => K.p(P, cual === i ? 'fa' : 'fn');
      return T(EQ, 1) + T(IS, 2) + T(ES, 3) + raya(K, EQ[0], EQ[1], 1) + raya(K, EQ[1], EQ[2], 1) + raya(K, EQ[2], EQ[0], 1)
        + raya(K, IS[0], IS[2], 2) + raya(K, IS[1], IS[2], 2);
    };
    const trios = (v, K) => {
      const k = N(v.k);
      return tit(v, K) + tres(K, k) + [...EQ, ...IS, ...ES].map(p => K.f(v.pu, K.c(...p, 3.5, 'fk'))).join('')
        + K.f(v.n1, K.t(60, 160, 'equilátero', 's')) + K.f(v.n2, K.t(170, 160, 'isósceles', 's')) + K.f(v.n3, K.t(282, 160, 'escaleno', 's'));
    };
    // Triángulo isósceles con los ángulos de abajo b (base de 110).
    const techo = b => [[115, 168], [225, 168], [170, 168 - 55 * Math.tan(b * Math.PI / 180)]];
    const techoD = (v, K) => {
      const [A, B, C] = techo(v.b), b = N(v.b), abajo = v.sab > 0.5 ? `${b}°` : '';
      return tit(v, K) + abre(K, A, 0, v.b, 24, abajo, 'fa', 'ta', 39) + abre(K, B, 180 - v.b, 180, 24, abajo, 'fa', 'ta', 39)
        + K.f(v.top, abre(K, C, 180 + v.b, 360 - v.b, 22, '44°', 'fg', 'tg', 40)) + K.pl([A, B, C, A]) + pie(v, K, 196);
    };
    // Triángulo con 38° a la izquierda y exterior de 122° a la derecha.
    const exterior = (v, K) => {
      const A = [50, 170], B = [220, 170], ta = Math.tan(38 * Math.PI / 180), tb = Math.tan(58 * Math.PI / 180), x = 170 * tb / (ta + tb), C = [50 + x, 170 - x * ta];
      return tit(v, K) + abre(K, A, 0, 38, 26, v.i > 0.5 ? '38°' : '', 'fa', 'ta', 44) + K.f(v.e, K.l(220, 170, 326, 170, 'lm d') + abre(K, B, 0, 122, 26, v.ve > 0.5 ? '122°' : 'exterior', 'fo', 'to', 48))
        + K.f(v.ar, abre(K, C, 218, 302, 22, '84°', 'fg', 'tg', 40)) + K.f(v.vec, abre(K, B, 122, 180, 22, '58°', 'ff', 'tf', 38)) + K.pl([A, B, C, A]) + pie(v, K, 196);
    };
    const IRR = [[110, 70], [215, 55], [250, 130], [190, 160], [95, 135]];
    const poli = (v, K) => {
      const n = N(v.n), P = v.irr > 0.5 ? IRR : Array.from({ length: n }, (_, i) => K.at(170, 108, 66, 90 + i * 360 / n));
      return tit(v, K) + K.p(P, 'fa') + P.map(p => K.f(v.pu, K.c(...p, 4, 'fk'))).join('') + pie(v, K, 198);
    };
    const giro = (v, K) => {
      const C = [158, 108], V = i => K.at(...C, 76, 270 + i * 30), P = Array.from({ length: 12 }, (_, i) => V(i)), E = [V(1)[0] + (V(1)[0] - V(0)[0]) * 1.5, V(1)[1] + (V(1)[1] - V(0)[1]) * 1.5];
      return tit(v, K) + K.f(v.ex, K.l(...V(1), ...E, 'lm d') + abre(K, V(1), 15, 45, 28, '', 'fg') + K.t(247, 151, '30°', 'tg'))
        + K.p(P, 'fn') + K.f(v.in, abre(K, V(1), 45, 195, 18, '', 'fa') + K.t(172, 147, '150°', 'ta'))
        + K.f(v.n, K.t(158, 112, '12 lados', 'b ta')) + pie(v, K, 212);
    };
    const tiros = (v, K) => {
      const p = N(v.p);
      let h = tit(v, K);
      if (p === 1) { const V = [170, 140]; h += abre(K, V, 0, 38, 44, v.s > 0.5 ? '38°' : '?', 'fg', 'tg', 66) + abre(K, V, 38, 180, 30, '142°', 'fa', 'ta', 50) + K.l(50, 140, 290, 140) + rayo(K, V, 38, 105, 'la gr'); }
      if (p === 2) {
        const A = [80, 150], B = [260, 150], ta = Math.tan(33 * Math.PI / 180), tb = Math.tan(63 * Math.PI / 180), x = 180 * tb / (ta + tb), C = [80 + x, 150 - x * ta];
        h += abre(K, A, 0, 33, 28, '33°', 'fa', 'ta', 47) + abre(K, C, 213, 297, 20, '84°', 'fa', 'ta', 36) + abre(K, B, 117, 180, 22, v.s > 0.5 ? '63°' : '?', 'fg', 'tg', 40) + K.pl([A, B, C, A]);
      }
      if (p === 3) { const c = cruces(66); h += esq(K, c.Q, 0, 66, '66°', 'fa', 'ta') + esq(K, c.P, 3, 66, v.s > 0.5 ? '114°' : '?', 'fg', 'tg') + lineas(K, 66); }
      return h + pie(v, K, 202);
    };
    // Reloj: horas h, minutos m. Los ángulos se miden desde el 12, girando como las agujas.
    const reloj = (v, K) => {
      const C = [170, 118], gm = 90 - 300, gh = 90 - (120 + 25 * v.mv);
      let h = tit(v, K) + K.c(...C, 84, 'fn') + K.f(v.u, abre(K, C, 60, 90, 56, '', 'fo'));
      for (let i = 1; i <= 12; i++) { const [x, y] = K.at(...C, 69, 90 - i * 30); h += K.t(x, y + 4, i, 's'); }
      h += K.f(v.sec, abre(K, C, gm, gh, 22, '', 'fg') + K.t(140, 160, '155°', 'tg'));
      h += K.f(v.mi, rayo(K, C, gm, 56, 'la gr')) + K.f(v.ho, rayo(K, C, gh, 38, 'gr'));
      return h + K.c(...C, 4, 'fk') + pie(v, K, 222);
    };
    const err1 = errores([['conjugados: iguales', 'conjugados: suman 180°'], ['complemento: a 180°', 'complemento: a 90°'], ['horario quieto', 'horario avanza'], ['responder la x', 'responder el ángulo']]);

    // Paralelas con la transversal hacia el otro lado y los ángulos con letras revueltas, para clasificar.
    const letradas = K => {
      const X = y => 170 - (101 - y) / 2.25;
      let h = K.l(20, 62, 320, 62, 'gr') + K.l(20, 140, 320, 140, 'gr') + K.l(X(26), 26, X(182), 182, 'la gr');
      const pos = [[-24, -10], [24, -10], [-24, 20], [28, 20]];
      [['c', 'f', 'a', 'h'], ['e', 'b', 'g', 'd']].forEach((l, k) => l.forEach((s, i) => { const y = [62, 140][k]; h += K.t(X(y) + pos[i][0], y + pos[i][1], s, 'b'); }));
      return h;
    };

    xpDetalla('pu-ge-1', {
      antes: [
        ['Desde cero: qué es un ángulo',
          xpMira('dibujo', 'Empecemos desde cero. ¿Qué es un **ángulo**? Es la abertura entre dos líneas que salen del mismo punto.', { dib: abertura, v: { r2: 0, a: 30, num: 0, largo: 0, vert: 0, t: '' }, alto: 192 }, [
            ['Un rayo es una línea derecha que sale de un punto y sigue en una sola dirección.', { t: 'un rayo' }],
            ['Dos rayos que salen del mismo punto forman un ángulo. Ese punto se llama vértice.', { r2: 1, vert: 1, t: 'dos rayos: un ángulo' }],
            ['El ángulo dice cuánto se abrió un rayo respecto del otro, como una tijera.', { a: 54, t: 'la abertura' }],
            ['Se mide en grados, y su signo es un circulito arriba: 54° se lee 54 grados.', { num: 1, t: '54 grados' }],
            ['Si alargas los rayos, el ángulo no cambia: solo importa la abertura.', { largo: 1, t: 'rayos largos, mismo ángulo' }],
            ['Si abres más los rayos, el número de grados crece.', { a: 128, t: 'más abierto: más grados' }],
          ], 'Un ángulo es la abertura entre dos rayos con el mismo vértice, y se mide en grados (°).'),
          xpHaz('dibujo', 'Abre el rayo hasta que el ángulo mida lo mismo que **dos aberturas de 34°** puestas juntas.', {
            dib: (v, K) => abertura({ ...v, r2: 1, num: 1, largo: 1, vert: 0, t: '' }, K), v: { a: 120 }, metas: { a: 68 }, alto: 192,
            manijas: [{ k: 'a', min: 20, max: 160, paso: 2, en: v => XPK.at(160, 158, 130, v.a), de: (x, y) => (y > 158 ? (x < 160 ? 180 : 0) : Math.atan2(158 - y, x - 160) * 180 / Math.PI) }],
            lee: v => `$\\text{tu ángulo: } ${v.a}^\\circ$`, dice: () => 'Arrastra la punta del rayo.', pista: 'Dos aberturas juntas se suman.' },
            '$34^\\circ + 34^\\circ = 68^\\circ$: las aberturas juntas se suman.')],
        ['Desde cero: ángulos con nombre',
          xpMira('dibujo', 'Hay ángulos que aparecen tanto que tienen **nombre propio**. Vale la pena aprenderlos.', { dib: conNombre, v: { a: 360, sq: 0, t: 'vuelta completa' }, alto: 200 }, [
            ['Girar hasta volver al punto de partida es una vuelta completa: 360°.', { a: 360 }],
            ['Media vuelta es la mitad: 180°. Los rayos quedan en línea recta: es el ángulo llano.', { a: 180, t: 'media vuelta: ángulo llano' }],
            ['Un cuarto de vuelta mide 90°. Es la esquina de una hoja: el ángulo recto.', { a: 90, sq: 1, t: 'ángulo recto' }],
            ['Menos de 90° es un ángulo agudo, como la punta de una porción de pizza.', { a: 38, sq: 0, t: 'agudo: menos de 90°' }],
            ['Entre 90° y 180° es un ángulo obtuso: más abierto que una esquina.', { a: 134, t: 'obtuso: entre 90° y 180°' }],
            ['En los dibujos, un cuadrito en el vértice avisa que ahí hay 90°.', { a: 90, sq: 1, t: 'el cuadrito avisa: 90°' }],
          ], 'Agudo: menos de 90°. Recto: 90°. Obtuso: entre 90° y 180°. Llano: 180°. Vuelta: 360°.'),
          cas('Calcula cuánto mide cada abertura.', [['tres rectos juntos', '270°'], ['un tercio de un recto', '30°']], ['270°', '30°', '120°', '60°', '93°'],
            'Un recto mide 90°. En una junta tres; en la otra, repártelo en tres partes iguales.', 'Tres rectos son $3 \\cdot 90 = 270$ grados (el punto · quiere decir «por»); un tercio es 90 repartido en 3 partes: 30.')],
      ],
      previo: {
        'Paralelas y transversal': [['Desde cero: rectas paralelas',
          xpMira('dibujo', 'Antes de seguir, tres palabras sobre líneas: **recta**, **paralelas** y **transversal**.', { dib: parale, v: { dos: 0, inc: 0, tr: 0, num: 0, den: 0, t: '', r: '' }, alto: 204 }, [
            ['Una recta es una línea derecha que sigue sin fin por sus dos lados.', { t: 'una recta' }],
            ['Dos rectas son paralelas si van siempre a la misma distancia, como los rieles del tren.', { dos: 1, t: 'paralelas: nunca se cruzan' }],
            ['Si se van acercando, tarde o temprano se cortan: ya no son paralelas.', { inc: 32, t: 'estas no son paralelas' }],
            ['Una tercera recta que atraviesa a las dos se llama transversal.', { inc: 0, tr: 1, t: 'la transversal' }],
            ['En cada cruce quedan cuatro ángulos. En total son ocho: aquí van numerados.', { num: 1, t: 'ocho ángulos' }],
            ['Los que quedan en la franja del medio son internos; los de afuera, externos.', { den: 1, t: 'internos: en la franja del medio' }],
          ], 'Paralelas: nunca se cruzan. La transversal las atraviesa y forma ocho ángulos: internos y externos.'),
          xpHaz('fichas', 'Otra figura. Lleva cada ángulo, por su letra, a su grupo.', { fondo: letradas, alto: 250,
            slots: [{ x: 88, y: 214, w: 140, h: 40, n: 2, et: 'internos', ey: -26 }, { x: 252, y: 214, w: 140, h: 40, n: 2, et: 'externos', ey: -26 }],
            fichas: ['c', 'a', 'd', 'b'], meta: [['a', 'b'], ['c', 'd']], pista: 'Busca cada letra y mira si está entre las dos paralelas o por fuera.' },
            'a y b están en la franja entre las paralelas; c y d quedan por fuera.')]],
        'Los ángulos de un triángulo': [['Desde cero: triángulos',
          xpMira('dibujo', 'Ahora la figura de tres lados: el **triángulo**. Según sus lados, tiene un apellido.', { dib: trios, v: { k: 0, pu: 0, n1: 0, n2: 0, n3: 0, t: '' }, alto: 176 }, [
            ['Un triángulo es una figura cerrada de tres lados derechos.', { t: 'tres lados' }],
            ['Sus tres puntas son los vértices, y en cada vértice hay un ángulo.', { pu: 1, t: 'tres vértices, tres ángulos' }],
            ['Las rayitas iguales marcan lados que miden lo mismo.', { pu: 0, t: 'rayitas: lados iguales' }],
            ['Equilátero: los tres lados iguales. También sus tres ángulos son iguales.', { k: 1, n1: 1, t: 'tres iguales' }],
            ['Isósceles: dos lados iguales. Los dos ángulos frente a ellos también son iguales.', { k: 2, n2: 1, t: 'dos iguales' }],
            ['Escaleno: los tres lados distintos, y sus tres ángulos también.', { k: 3, n3: 1, t: 'ninguno igual' }],
          ], 'Equilátero: tres lados iguales. Isósceles: dos. Escaleno: ninguno.'),
          xpHaz('fichas', 'Mira las rayitas y ponle su nombre a cada triángulo.', { alto: 196,
            fondo: K => K.p([[14, 120], [104, 120], [30, 52]], 'fn') + K.p([[130, 120], [214, 120], [172, 47.3]], 'fn') + K.p([[240, 120], [328, 120], [284, 20]], 'fn')
              + raya(K, [130, 120], [214, 120], 1) + raya(K, [214, 120], [172, 47.3], 1) + raya(K, [172, 47.3], [130, 120], 1)
              + raya(K, [240, 120], [284, 20], 1) + raya(K, [328, 120], [284, 20], 1),
            slots: [{ x: 56, y: 154, w: 100, h: 40 }, { x: 172, y: 154, w: 100, h: 40 }, { x: 284, y: 154, w: 100, h: 40 }],
            fichas: ['isósceles', 'escaleno', 'equilátero'], meta: ['escaleno', 'equilátero', 'isósceles'], pista: 'Cuenta cuántos lados de cada uno llevan la misma rayita.' },
            'Sin rayitas, escaleno; tres iguales, equilátero; dos iguales, isósceles.')]],
        'Polígonos: cortar en triángulos': [['Desde cero: polígonos',
          xpMira('dibujo', 'Un triángulo es el más pequeño de una familia: los **polígonos**.', { dib: poli, v: { n: 3, irr: 0, pu: 0, t: '3 lados: triángulo', r: '' }, alto: 206 }, [
            ['Un polígono es una figura cerrada hecha solo de lados derechos.', { n: 3 }],
            ['Con 4 lados se llama cuadrilátero, como esta baldosa.', { n: 4, t: '4 lados: cuadrilátero' }],
            ['Con 5 es un pentágono y con 6, un hexágono.', { n: 6, t: '6 lados: hexágono' }],
            ['Siempre tiene tantos vértices, y tantos ángulos, como lados.', { pu: 1, t: '6 lados, 6 vértices' }],
            ['Es regular si todos sus lados y todos sus ángulos miden lo mismo.', { r: 'regular: todo igual' }],
            ['Este tiene cinco lados distintos: es un pentágono, pero no es regular.', { irr: 1, t: 'pentágono no regular', r: '' }],
          ], 'Polígono: lados derechos y figura cerrada. Regular: todos los lados y ángulos iguales.'),
          xpHaz('fichas', 'Pon cada polígono, por su letra, en su grupo.', { alto: 224,
            fondo: K => { const reg = (x, n, g) => Array.from({ length: n }, (_, i) => K.at(x, 70, 36, g + i * 360 / n));
              return K.p(reg(44, 4, 45), 'fn') + K.p([[92, 52], [168, 52], [168, 90], [92, 90]], 'fn') + K.p(reg(216, 3, 90), 'fn') + K.p([[262, 54], [300, 32], [330, 66], [322, 104], [274, 92]], 'fn')
                + [[44, 'A'], [130, 'B'], [216, 'C'], [298, 'D']].map(([x, l]) => K.t(x, 128, l, 'b')).join(''); },
            slots: [{ x: 88, y: 186, w: 140, h: 40, n: 2, et: 'regulares', ey: -26 }, { x: 252, y: 186, w: 140, h: 40, n: 2, et: 'no regulares', ey: -26 }],
            fichas: ['A', 'B', 'C', 'D'], meta: [['A', 'C'], ['B', 'D']], pista: 'Regular exige las dos cosas: lados iguales y ángulos iguales.' },
            'El cuadrado A y el triángulo C tienen todo igual; el rectángulo B y la figura D, no.')]],
      },
      luego: {
        'Ángulos que se completan': [
          ['Paso a paso: tres parientes',
            xpMira('dibujo', 'Un mismo ángulo puede tener **tres parientes**. Se calculan mirando qué figura forman juntos.', { dib: parientes, v: { p: 0, r1: 0, r2: 0, r3: 0, t: 'el dato: 66°' }, alto: 192 }, [
              ['Nos dan un ángulo de 66° y preguntan por sus parientes. Vamos uno por uno.', { p: 0 }],
              ['Complemento: lo que le falta para llegar a 90°, la esquina recta.', { p: 1, t: 'complemento: hasta 90°' }],
              ['90 menos 66 son 24. El complemento de 66° mide 24°.', { r1: 1, t: '90 − 66 = 24' }],
              ['Suplemento: lo que le falta para 180°, la línea recta. 180 menos 66 son 114.', { p: 2, r2: 1, t: '180 − 66 = 114' }],
              ['Opuesto por el vértice: el de enfrente en un cruce. Mide lo mismo, 66°.', { p: 3, r3: 1, t: 'el de enfrente es igual' }],
              ['Antes de restar, mira la figura: ¿esquina recta, línea recta o cruce?', { p: 0, t: 'primero mira la figura' }],
            ], 'Esquina recta: resta a 90°. Línea recta: resta a 180°. De enfrente en un cruce: es igual.'),
            cas('Pon cada pariente.', [['complemento de 32°', '58°'], ['suplemento de 32°', '148°'], ['complemento de 79°', '11°']], ['58°', '148°', '11°', '101°', '68°'],
              'El complemento llega a la esquina recta; el suplemento, a la línea recta.', '$90 - 32 = 58$, $180 - 32 = 148$ y $90 - 79 = 11$.')],
          ['Paso a paso: repartir en partes',
            xpMira('dibujo', 'A veces no dan ningún número, solo cuántas **veces** cabe un ángulo en su vecino.', { dib: reparto, v: { n: 2, a: 0, b: 0, t: 'uno es 5 veces el otro', r: '' }, alto: 196 }, [
              ['Dos ángulos vecinos completan una recta y el azul es 5 veces el dorado.', { n: 2 }],
              ['El dorado es una parte. El azul son 5 partes iguales a esa.', { n: 6, t: 'dorado: 1 parte, azul: 5' }],
              ['Juntos son 1 más 5: seis partes que llenan la media vuelta de 180°.', { r: '1 + 5 = 6 partes' }],
              ['Cada parte mide 180 entre 6, que son 30°: ese es el dorado. El signo ÷ se lee «entre».', { a: 1, r: '180 ÷ 6 = 30' }],
              ['El azul son cinco partes: 5 por 30, que son 150°.', { b: 1, r: '5 · 30 = 150' }],
              ['Comprueba: 30 más 150 dan 180. Se reparte entre 6 partes, no entre 5.', { r: '30 + 150 = 180' }],
            ], 'Si uno es 5 veces el otro, son 6 partes: cuenta también la del pequeño antes de repartir 180°.'),
            cas('Dos vecinos sobre una recta: uno es **8 veces** el otro. Completa.', [['número de partes', '9'], ['el pequeño', '20°'], ['el grande', '160°']], ['9', '8', '20°', '160°', '22.5°', '157.5°'],
              'Cuenta juntas las partes del pequeño y las del grande, y reparte 180°.', 'Son $1 + 8 = 9$ partes; $180 \\div 9 = 20$ y $8 \\cdot 20 = 160$.')],
        ],
        'Paralelas y transversal': [
          ['Paso a paso: un dato, ocho ángulos',
            xpMira('dibujo', 'Con paralelas, **un solo ángulo** alcanza para saber los ocho. Veamos cómo se riegan.', { dib: ocho, v: { d: 1, op: 0, co: 0, ve: 0, re: 0, t: 'un dato: 112°', r: '' }, alto: 210 }, [
              ['El dato: arriba a la izquierda hay un ángulo de 112°. Faltan siete.', { d: 1 }],
              ['Su opuesto por el vértice, el de enfrente, mide lo mismo: 112°.', { op: 1, t: 'opuesto: igual' }],
              ['El correspondiente está en la misma esquina del otro cruce: también 112°.', { co: 1, t: 'correspondiente: igual' }],
              ['Los vecinos sobre una recta completan 180°: miden 180 menos 112, o sea 68°.', { ve: 1, t: 'vecino: 180 − 112 = 68' }],
              ['Abajo se repite la historia: ya están los ocho ángulos.', { re: 1, t: 'los ocho' }],
              ['Solo salen dos medidas: todos los obtusos son iguales y todos los agudos también.', { t: 'solo 112° y 68°' }],
            ], 'Un ángulo da los ocho: los obtusos miden igual, los agudos también, y uno de cada tipo suman 180°.'),
            cas('Las rectas son paralelas. Pon cada medida.', [['conjugado de 124°', '56°'], ['conjugado de 47°', '133°'], ['conjugado del alterno de 98°', '82°']], ['56°', '133°', '82°', '98°', '43°'],
              'Los alternos y los correspondientes copian la medida; los conjugados completan 180°.', '$180 - 124 = 56$ y $180 - 47 = 133$. El alterno de 98° mide 98°, y su conjugado, $82^\\circ$.')],
          ['Desde cero: letras y ecuaciones',
            xpMira('dibujo', 'A veces un ángulo no se conoce. Se le pone una **letra** y se busca con una ecuación.', { dib: balanza, v: { n: 2, w: 14, pw: 1, d: 50, t: '', r: '' }, alto: 206 }, [
              ['Una letra, casi siempre x, guarda el lugar de un número que no conocemos.', { t: 'x: un número escondido' }],
              ['Escribir 2x quiere decir dos veces x: x más x.', { t: '2x = x + x' }],
              ['Una ecuación es una balanza pareja: 2x más 14 pesa lo mismo que 50.', { t: '2x + 14 = 50' }],
              ['Quitamos 14 de los dos lados y sigue pareja: 2x vale 36.', { w: 0, pw: 0, d: 36, t: '2x = 36', r: '50 − 14 = 36' }],
              ['Partimos los dos lados en dos: una sola x vale 18.', { n: 1, d: 18, t: 'x = 18', r: '36 ÷ 2 = 18' }],
              ['Comprueba con el número: 18 más 18, más 14, son 50.', { r: '18 + 18 + 14 = 50' }],
            ], 'Haz lo mismo en los dos lados hasta dejar la x sola, y comprueba reemplazando.'),
            cas('Halla la x de cada balanza.', [['$3x + 15 = 96;\\ x$', '27'], ['$2x + 22 = 180;\\ x$', '79']], ['27', '79', '81', '37', '101', '158'],
              'Primero quita de los dos lados el número suelto; después reparte entre las x.', '$96 - 15 = 81$ y $81 \\div 3 = 27$. $180 - 22 = 158$ y $158 \\div 2 = 79$.')],
          ['Paso a paso: conjugados con diferencia',
            xpMira('dibujo', 'Ahora la letra sirve: dos **conjugados** de los que solo sabemos cuánto se llevan.', { dib: conj, v: { le: 0, va: 0, t: 'se llevan 48°', r: '' }, alto: 210 }, [
              ['El dorado y el azul son conjugados internos, y el dorado mide 48° más.', {}],
              ['Llamamos x al azul. El dorado es entonces x más 48.', { le: 1, t: 'azul: x, dorado: x + 48' }],
              ['Como son conjugados, suman 180°: x, más x, más 48, igual a 180.', { r: '2x + 48 = 180' }],
              ['Quitamos 48 de los dos lados: 2x vale 132.', { r: '2x = 132' }],
              ['La mitad: x vale 66. El dorado es 66 más 48, o sea 114°.', { va: 1, r: 'x = 66' }],
              ['Se comprueban las dos pistas: suman 180 y se llevan 48.', { r: '114 + 66 = 180' }],
            ], 'Conjugados con diferencia: x más x más la diferencia es 180; despeja y suma.'),
            cas('Dos ángulos son conjugados internos y uno mide **16° más** que el otro. Halla los dos.', [['el menor', '82°'], ['el mayor', '98°']], ['82°', '98°', '164°', '74°', '106°'],
              'Llama x al menor, escribe la suma de los dos y despeja.', '$2x + 16 = 180$ da $x = 82$; el mayor mide $82 + 16 = 98$.')],
        ],
        'Los ángulos de un triángulo': [
          ['Paso a paso: el ángulo que falta',
            xpMira('dibujo', 'Con la suma de 180° y un triángulo **isósceles** se resuelve un techo completo.', { dib: techoD, v: { b: 68, top: 1, sab: 0, t: 'arriba abre 44°', r: '' }, alto: 204 }, [
              ['Un techo isósceles abre arriba 44° y sus dos ángulos de abajo son iguales.', {}],
              ['Los tres suman 180°. Quitamos el de arriba: 180 menos 44 son 136.', { r: '180 − 44 = 136' }],
              ['Esos 136 grados son de los dos de abajo juntos.', { t: 'abajo, entre los dos: 136°' }],
              ['Como son iguales, a cada uno le toca la mitad: 68°.', { sab: 1, r: '136 ÷ 2 = 68' }],
              ['Comprueba: 68 más 68 más 44 son 180.', { r: '68 + 68 + 44 = 180' }],
              ['Si te dan uno de abajo, el otro es igual y arriba queda lo que falte.', { t: 'abajo siempre en pareja' }],
            ], 'En un isósceles: resta a 180° el ángulo de arriba y parte lo que queda en dos.'),
            cas('Ahora al revés: en un techo isósceles, **cada** ángulo de abajo mide **42°**.', [['los dos de abajo juntos', '84°'], ['el de arriba', '96°']], ['84°', '96°', '42°', '138°', '48°'],
              'Suma los dos de abajo y mira cuánto falta para la suma de un triángulo.', '$42 + 42 = 84$ y $180 - 84 = 96$.')],
          ['Paso a paso: el ángulo exterior',
            xpMira('dibujo', 'Vamos despacio con el ángulo **exterior**, el que queda por fuera al alargar un lado.', { dib: exterior, v: { i: 0, e: 0, ve: 0, ar: 0, vec: 0, t: '', r: '' }, alto: 204 }, [
              ['Alargamos la base hacia la derecha: por fuera aparece el ángulo exterior.', { e: 1, t: 'un lado alargado' }],
              ['El exterior vale lo mismo que los otros dos ángulos de adentro juntos, los lejanos.', { t: 'exterior = los dos lejanos' }],
              ['Datos: el de la izquierda mide 38° y el exterior, 122°.', { i: 1, ve: 1, t: 'datos: 38° y 122°' }],
              ['El de arriba es lo que falta: 122 menos 38, que son 84°.', { ar: 1, r: '122 − 38 = 84' }],
              ['El de adentro, vecino del exterior, completa la línea: 180 menos 122 son 58°.', { vec: 1, r: '180 − 122 = 58' }],
              ['Comprueba: 38 más 84 más 58 son 180.', { r: '38 + 84 + 58 = 180' }],
            ], 'Exterior = suma de los dos interiores lejanos; con su vecino de adentro suma 180°.'),
            cas('Un triángulo tiene un ángulo de **47°** y, en otro vértice, un exterior de **106°**.', [['el ángulo que falta lejos', '59°'], ['el vecino del exterior', '74°']], ['59°', '74°', '153°', '133°', '27°'],
              'Uno sale restando al exterior; el otro, completando la línea recta.', '$106 - 47 = 59$ y $180 - 106 = 74$.')],
        ],
        'Polígonos: cortar en triángulos': [
          ['Paso a paso: el polígono al revés',
            xpMira('dibujo', 'Ahora al revés: nos dan **un ángulo** de un polígono regular y preguntan cuántos lados tiene.', { dib: giro, v: { ex: 0, in: 0, n: 0, t: '', r: '' }, alto: 220 }, [
              ['Cada ángulo de adentro de un polígono regular mide 150°. ¿Cuántos lados tiene?', { in: 1, t: 'adentro: 150°' }],
              ['Al alargar un lado aparece el exterior: 180 menos 150, que son 30°.', { ex: 1, r: '180 − 150 = 30' }],
              ['Si caminas por el borde, en cada esquina giras esos 30°.', { t: 'en cada esquina giras 30°' }],
              ['Al terminar la vuelta quedas mirando como al inicio: los giros suman 360°.', { t: 'los giros suman 360°', r: '' }],
              ['¿Cuántos giros de 30 caben en 360? 360 entre 30 son 12: doce lados.', { n: 1, r: '360 ÷ 30 = 12' }],
              ['Comprueba: 12 lados son 10 triángulos, 1 800 grados; entre 12 dan 150.', { r: '1 800 ÷ 12 = 150' }],
            ], 'Exterior = 180° menos el interior; número de lados = 360° entre el exterior.'),
            cas('Cada ángulo de un polígono regular mide **160°**. Completa.', [['ángulo exterior', '20°'], ['número de lados', '18']], ['20°', '18', '40°', '36', '10°'],
              'Primero lo que le falta para 180°; después, cuántos giros caben en una vuelta.', '$180 - 160 = 20$ y $360 \\div 20 = 18$ lados.')],
          ['Repaso: tres cuentas rápidas',
            xpMira('dibujo', 'Antes de seguir, repasemos **tres cuentas** que completan 180°. Cambia la figura, no la idea.', { dib: tiros, v: { p: 1, s: 0, t: 'vecino sobre una recta', r: '' }, alto: 208 }, [
              ['Vecino sobre una recta: si uno mide 142°, el otro es lo que falta.', { p: 1 }],
              ['180 menos 142 son 38°.', { s: 1, r: '180 − 142 = 38' }],
              ['Triángulo con 33° y 84°: el tercero completa los 180.', { p: 2, s: 0, t: 'tercer ángulo', r: '' }],
              ['Se restan los dos: 180 menos 33, menos 84, quedan 63°.', { s: 1, r: '180 − 33 − 84 = 63' }],
              ['Conjugado interno de 66°, entre paralelas: también completa 180.', { p: 3, s: 0, t: 'conjugado interno', r: '' }],
              ['180 menos 66 son 114°. Las tres veces fue la misma resta.', { s: 1, r: '180 − 66 = 114' }],
            ], 'Vecino en una recta, tercer ángulo y conjugado: en los tres se completa 180°.'),
            cas('Tres seguidas. Pon cada ángulo.', [['vecino de 134°', '46°'], ['tercero de 29° y 77°', '74°'], ['conjugado de 101°', '79°']], ['46°', '74°', '79°', '56°', '106°', '89°'],
              'En las tres, parte de 180° y quita lo que ya conoces.', '$180 - 134 = 46$, $180 - 29 - 77 = 74$ y $180 - 101 = 79$.')],
          ['Paso a paso: las agujas del reloj',
            xpMira('dibujo', 'Un reloj de agujas también tiene ángulos. La **larga** marca minutos y la **corta**, horas.', { dib: reloj, v: { u: 0, mi: 0, ho: 0, mv: 0, sec: 0, t: '', r: '' }, alto: 230 }, [
              ['Entre un número y el siguiente hay 360 entre 12: son 30°.', { u: 1, r: '360 ÷ 12 = 30' }],
              ['Veamos las 4:50. A los 50 minutos la larga apunta al 10: 10 por 30, 300°.', { u: 0, mi: 1, t: '4:50, la larga', r: '10 · 30 = 300' }],
              ['A las 4 en punto la corta estaba en el 4: 4 por 30, 120° desde el 12.', { ho: 1, t: 'la corta a las 4:00', r: '4 · 30 = 120' }],
              ['Pero no se queda quieta: avanza 30° en 60 minutos, medio grado por minuto.', { t: 'la corta también camina', r: '30 ÷ 60 = 0.5' }],
              ['En 50 minutos avanza 50 por 0.5, que son 25°. Queda en 145°.', { mv: 1, t: 'la corta a las 4:50', r: '120 + 25 = 145' }],
              ['El ángulo entre las dos es la resta: 300 menos 145, o sea 155°.', { sec: 1, t: 'entre las agujas', r: '300 − 145 = 155' }],
            ], 'Larga: 6° por minuto. Corta: 30° por hora más 0.5° por minuto. Resta las dos posiciones.'),
            cas('Son las **10:40**. Mide desde el 12, girando como las agujas.', [['la aguja larga', '240°'], ['la aguja corta', '320°'], ['ángulo entre las dos', '80°']], ['240°', '320°', '80°', '300°', '60°', '200°'],
              'La corta ya pasó del 10: suma lo que caminó durante los 40 minutos.', 'Larga: $40 \\cdot 6 = 240$. Corta: $300 + 40 \\cdot 0.5 = 320$. Resta: $80^\\circ$.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes de los retos finales, **cuatro errores** muy comunes. Míralos para no caer.', { dib: err1, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 214 }, [
              ['Error 1: creer que los conjugados internos son iguales. Se completan: suman 180°.', { f1: 1 }],
              ['Error 2: confundir complemento, que llega a 90°, con suplemento, que llega a 180°.', { f2: 1 }],
              ['Error 3: olvidar que la aguja corta se mueve mientras pasan los minutos.', { f3: 1 }],
              ['Error 4: responder con la x cuando preguntan cuánto miden los ángulos.', { f4: 1 }],
              ['Con la x hallada, reemplázala en cada ángulo y revisa la suma.', { t: 'reemplaza y comprueba' }],
            ], 'Conjugados suman 180°, el reloj no se detiene y después de la x faltan los ángulos.'),
            cas('Dos conjugados internos miden $5x + 6$ y $x + 12$ grados. Completa.', [['valor de x', '27'], ['el ángulo mayor', '141°'], ['el ángulo menor', '39°']], ['27', '141°', '39°', '32', '166°', '28'],
              'Suma las dos expresiones, iguálalas a 180 y al final reemplaza la x.', '$6x + 18 = 180$ da $x = 27$; entonces $5 \\cdot 27 + 6 = 141$ y $27 + 12 = 39$.')],
        ],
      },
      practica: {
        'Paso a paso: tres parientes': ['tres-parientes'],
        'Paso a paso: repartir en partes': ['vecinos-razon'],
        'Paso a paso: un dato, ocho ángulos': ['cruce-ocho'],
        'Paso a paso: conjugados con diferencia': ['conjugados-justos'],
        'Paso a paso: el ángulo que falta': ['tercer-angulo'],
        'Paso a paso: el ángulo exterior': ['exterior-alcanza'],
        'Paso a paso: el polígono al revés': ['poligono-regular'],
        'Repaso: tres cuentas rápidas': ['lanza-angulo'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Ángulos con nombre, parientes, paralelas, ecuaciones, triángulos, polígonos y las agujas del reloj.',
    });
  }

  // ================================================================================================ pu-ge-2 · Pitágoras
  {
    // Triángulo rectángulo con la esquina recta arriba.
    const A = [60, 168], B = [282, 166], C = [150, 58];
    const partes = (v, K) => tit(v, K) + K.p([A, B, C], 'fa') + K.f(v.sq, esquina(K, C, A, B, 15))
      + K.f(v.cat, K.l(...A, ...C, 'lg gr') + K.l(...C, ...B, 'lg gr') + K.t(66, 108, 'cateto', 's tg') + K.t(252, 100, 'cateto', 's tg'))
      + K.f(v.hip, K.l(...A, ...B, 'lf gr') + K.t(176, 188, 'hipotenusa', 's tf'));
    const cuadro = (v, K) => {
      const n = N(v.n), u = 23, x = 170 - n * u / 2;
      let h = tit(v, K);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) h += K.f(j < v.llena ? 1 : 0.18, K.r(x + i * u + 2, 40 + j * u + 2, u - 4, u - 4, 'fa', 4));
      return h + K.r(x, 40, n * u, n * u, 'fn', 4) + K.t(170, 40 + n * u + 18, n, 's tm') + K.t(x - 12, 40 + n * u / 2 + 5, n, 's tm') + pie(v, K, 224);
    };
    // Lista de cuadrados del 1 al 11.
    const lista = (v, K) => {
      let h = tit(v, K);
      for (let i = 1; i <= 11; i++) {
        const x = 40 + ((i - 1) % 6) * 52, y = 54 + Math.floor((i - 1) / 6) * 52, on = N(v.a) === i || N(v.b) === i;
        h += K.f(v.ver, K.r(x - 23, y - 18, 46, 36, on ? (v.no > 0.5 ? 'ff' : 'fo') : 'fn', 7) + K.t(x, y + 5, i * i, 's'));
      }
      return h + (v.w ? K.t(170, 160, v.w, 's tg') : '') + pie(v, K, 190);
    };
    // Cometa a 60 de altura con un hilo de 65; quien la sostiene está a 25.
    const mastil = (v, K) => tit(v, K) + K.l(30, 184, 310, 184, 'lm') + K.l(130, 184, 130, 40, 'lm d') + K.l(130, 40, 190, 184, 'la gr') + K.p([[130, 28], [140, 40], [130, 54], [120, 40]], 'fg') + esquina(K, [130, 184], [130, 40], [190, 184])
      + K.f(v.dc, K.t(196, 108, 'hilo 65', 's ta')) + K.f(v.dp, K.t(160, 202, '25', 's')) + K.t(121, 116, v.alt > 0.5 ? '60' : '?', 'b tg', 'end') + pie(v, K, 226);
    // Dos cables desde la misma punta.
    const dos = (v, K) => tit(v, K) + K.l(16, 180, 324, 180, 'lm') + K.l(110, 180, 110, 36, 'gr') + K.l(110, 36, 50, 180, 'la gr') + esquina(K, [110, 180], [110, 36], [275, 180])
      + K.t(52, 100, '52', 's ta') + K.t(80, 198, '20', 's') + K.t(120, 132, v.alt > 0.5 ? '48' : '?', 's tg', 'start')
      + K.f(v.c2, K.l(110, 36, 275, 180, 'lg gr') + K.t(194, 198, '55', 's') + K.t(220, 96, v.lar > 0.5 ? '73' : '?', 'b tg')) + pie(v, K, 222);
    // Medidas básicas: diagonal, equilátero y su altura.
    const palabras = (v, K) => {
      const q = [[30, 70], [130, 70], [130, 170], [30, 170]], T = [[190, 170], [310, 170], [250, 66.1]];
      return tit(v, K) + K.p(q, 'fn') + K.p(T, 'fn') + K.f(v.dg, K.l(30, 170, 130, 70, 'lf gr') + K.t(80, 192, 'diagonal', 's tf'))
        + K.f(v.ang, K.ang(T[0], T[1], T[2], 20, '', 'fg') + K.ang(T[1], T[2], T[0], 20, '', 'fg') + K.ang(T[2], T[0], T[1], 20, '', 'fg') + K.t(250, 52, '60° cada ángulo', 's tg'))
        + K.f(v.al, K.l(250, 66.1, 250, 170, 'la gr') + esquina(K, [250, 170], [250, 66], [310, 170], 9) + K.t(250, 192, v.mit > 0.5 ? 'dos mitades' : 'altura', 's ta'))
        + K.f(v.borde, K.pl([...T, T[0]], 'lg gr')) + pie(v, K, 218);
    };
    // Un triángulo 3-4-5 con los rótulos que se le pongan.
    const familia = (v, K) => {
      const P = [86, 180], Q = [246, 180], R = [246, 60];
      return tit(v, K) + K.p([P, Q, R], 'fa') + esquina(K, Q, P, R, 13) + K.t(166, 200, v.a || '', 'b') + K.t(258, 126, v.b || '', 'b', 'start') + K.t(150, 108, v.c || '', 'b tg', 'end') + pie(v, K, 226);
    };
    // La diagonal del cuadrado de lado 7, encerrada entre dos enteros.
    const raizD = (v, K) => {
      const X = x => 44 + (x - 9) * 252;
      return tit(v, K) + K.r(135, 34, 70, 70, 'fn', 0) + K.l(135, 104, 205, 34, 'lf gr') + K.t(124, 74, '7', 's') + K.t(170, 120, '7', 's') + K.t(216, 40, '√98', 's tf', 'start')
        + K.f(v.re, K.l(X(9), 166, X(10), 166) + [9, 10].map(x => K.l(X(x), 160, X(x), 172) + K.t(X(x), 190, x, 's')).join('') + K.t(X(9), 208, '81', 's tm') + K.t(X(10), 208, '100', 's tm'))
        + K.f(v.med, K.l(X(9.5), 160, X(9.5), 172) + K.t(X(9.5), 190, '9.5', 's') + K.t(X(9.5), 208, '90.25', 's tm'))
        + K.f(v.pt, K.c(X(9.9), 166, 6, 'ff') + K.t(X(9.9), 150, '98', 's tf')) + pie(v, K, 234);
    };
    // Equilátero de lado 8.
    const equi = (v, K) => {
      const P = [90, 186], Q = [250, 186], R = [170, 47.4], M = [170, 186];
      return tit(v, K) + K.p([P, Q, R], 'fn') + K.f(v.h, K.p([P, M, R], 'fa') + K.l(...R, ...M, 'lf gr') + esquina(K, M, R, P, 10))
        + K.f(v.l, K.t(116, 114, '8', 'b', 'end')) + K.f(v.m, K.t(130, 204, '4', 'b ta') + K.t(210, 204, '4', 'b tm'))
        + K.f(v.al, K.t(180, 138, v.raiz > 0.5 ? '4√3' : '?', 'b tf', 'start')) + pie(v, K, 228);
    };
    // Cuadrícula con A en (1, 1).
    const GP = (x, y) => [58 + x * 32, 190 - y * 32];
    const cuadricula = (v, K) => {
      const a = GP(1, 1), b = GP(5, 4), c = GP(5, 1);
      return tit(v, K) + malla(K, 58, 30, 7, 5, 32) + K.f(v.cat, K.l(...a, ...c, 'lg gr') + K.l(...c, ...b, 'lg gr') + K.t((a[0] + c[0]) / 2, a[1] + 15, '4', 's tg') + K.t(c[0] + 14, (c[1] + b[1]) / 2 + 5, '3', 's tg'))
        + K.f(v.rec, K.l(...a, ...b, 'lf gr') + K.t(124, 96, v.med > 0.5 ? '5' : '?', 'b tf')) + K.c(...a, 6, 'fk') + K.t(a[0] - 14, a[1] - 6, 'A') + K.c(...b, 6, 'fk') + K.t(b[0] + 14, b[1] - 6, 'B') + pie(v, K, 214);
    };
    // Repaso: falta la hipotenusa (20 y 99) o un cateto (39 y 89).
    const sumaResta = (v, K) => {
      const p = N(v.p);
      let h = tit(v, K);
      if (p === 1) { const a = [50, 140], b = [288, 140], c = [288, 92]; h += K.p([a, b, c], 'fa') + esquina(K, b, a, c) + K.t(169, 160, '99', 'b') + K.t(300, 122, '20', 'b', 'start') + K.t(150, 96, v.s > 0.5 ? '101' : '?', 'b tg'); }
      if (p === 2) { const a = [50, 170], b = [290, 170], c = [290, 53]; h += K.p([a, b, c], 'fa') + esquina(K, b, a, c) + K.t(170, 190, v.s > 0.5 ? '80' : '?', 'b tg') + K.t(300, 118, '39', 'b', 'start') + K.t(144, 100, '89', 'b'); }
      return h + pie(v, K, 214);
    };
    // Isósceles 65, 65, 32: altura 63.
    const isos = (v, K) => {
      const p = [130, 190], q = [210, 190], r = [170, 32.5], m = [170, 190];
      return tit(v, K) + K.p([p, q, r], 'fa') + K.f(v.lado, K.t(142, 112, '65', 'b', 'end') + K.t(198, 112, '65', 'b', 'start'))
        + K.f(v.base, K.t(170, 208, v.med > 0.5 ? '16  y  16' : '32', 'b')) + K.f(v.al, K.l(...r, ...m, 'lf gr') + esquina(K, m, r, p, 9))
        + K.f(v.num, K.t(250, 120, 'altura', 's tf', 'start') + K.t(250, 140, v.sab > 0.5 ? '63' : '?', 'b tf', 'start')) + pie(v, K, 230);
    };
    const err2 = errores([['restar los lados', 'restar los cuadrados'], ['sumar siempre', 'cateto: se resta'], ['usar la base entera', 'usar media base'], ['parar a medias', 'releer la pregunta']]);
    // Triángulo con letras en los lados (la esquina recta queda abajo a la derecha).
    const letras = K => { const P = [60, 110], Q = [262, 110], R = [262, 24]; return K.p([P, Q, R], 'fn') + esquina(K, Q, P, R, 13) + K.t(160, 128, 'p', 'b') + K.t(276, 72, 'q', 'b') + K.t(150, 56, 'r', 'b'); };

    xpDetalla('pu-ge-2', {
      antes: [
        ['Desde cero: el triángulo rectángulo',
          xpMira('dibujo', 'Empecemos desde cero. Hay un triángulo especial: el que tiene una **esquina como la de una hoja**.', { dib: partes, v: { sq: 0, cat: 0, hip: 0, t: '' }, alto: 200 }, [
            ['Un triángulo es una figura cerrada de tres lados derechos.', { t: 'un triángulo' }],
            ['Un ángulo es la abertura entre dos lados, y se mide en grados: el signo °.', { t: 'ángulos: se miden en grados' }],
            ['La esquina de una hoja abre 90°: es un ángulo recto. Se marca con un cuadrito.', { sq: 1, t: 'ángulo recto: 90°' }],
            ['El triángulo que tiene un ángulo recto se llama triángulo rectángulo.', { t: 'triángulo rectángulo' }],
            ['Los dos lados que forman la esquina recta se llaman catetos.', { cat: 1, t: 'los catetos' }],
            ['El lado de enfrente, que no toca el cuadrito, es la hipotenusa: siempre el más largo.', { hip: 1, t: 'la hipotenusa' }],
          ], 'Catetos: los lados de la esquina recta. Hipotenusa: el de enfrente, el más largo.'),
          xpHaz('fichas', 'La esquina recta tiene el cuadrito. Pon cada letra en su grupo.', { fondo: letras, alto: 196,
            slots: [{ x: 100, y: 168, w: 160, h: 40, n: 2, et: 'catetos', ey: -26 }, { x: 266, y: 168, w: 100, h: 40, et: 'hipotenusa', ey: -26 }],
            fichas: ['r', 'q', 'p'], meta: [['p', 'q'], 'r'], pista: 'Mira cuáles dos lados se juntan en el cuadrito.' },
            'p y q forman la esquina recta; r queda enfrente.')],
        ['Desde cero: cuadrado y raíz',
          xpMira('dibujo', 'Dos operaciones más antes de empezar: **elevar al cuadrado** y sacar **raíz cuadrada**.', { dib: cuadro, v: { n: 4, llena: 0, t: '', r: '' }, alto: 228 }, [
            ['Un cuadrado de lado 4 se llena con 4 filas de 4 cuadritos.', { llena: 4, t: 'lado 4' }],
            ['Son 16. Eso se escribe 4², y se lee cuatro al cuadrado: 4 por 4.', { r: '4² = 4 · 4 = 16' }],
            ['El 16 es su área: cuántos cuadritos caben adentro. El punto · quiere decir «por».', { t: 'área: 16 cuadritos' }],
            ['La raíz cuadrada va al revés: sabes el área y buscas el lado. Se escribe √.', { t: 'raíz: del área al lado', r: '√16 = 4' }],
            ['Con 36 cuadritos el lado es 6, porque 6 por 6 son 36.', { n: 6, llena: 6, t: 'área 36', r: '√36 = 6' }],
            ['Ojo: 6² no es 6 por 2, y √36 no es la mitad de 36.', { t: 'no es duplicar ni partir', r: '6² = 36' }],
          ], 'El cuadrado de un número es multiplicarlo por sí mismo; la raíz busca ese número.'),
          cas('Calcula.', [['$19^2$', '361'], ['$\\sqrt{121}$', '11']], ['361', '11', '38', '60.5', '110'],
            'En una multiplica el número por sí mismo; en la otra busca qué número por sí mismo da 121.', '$19 \\cdot 19 = 361$ y $11 \\cdot 11 = 121$.')],
      ],
      previo: {
        'Triángulos que conviene reconocer': [['Desde cero: diagonal y equilátero',
          xpMira('dibujo', 'Tres palabras que vienen ahora: **diagonal**, **equilátero** y **altura**.', { dib: palabras, v: { dg: 0, ang: 0, al: 0, mit: 0, borde: 0, t: '', r: '' }, alto: 224 }, [
            ['La diagonal de un cuadrado o de un rectángulo une dos esquinas opuestas.', { dg: 1, t: 'diagonal' }],
            ['Esa línea parte la figura en dos triángulos rectángulos.', { t: 'dos triángulos rectángulos' }],
            ['Un triángulo equilátero tiene tres lados iguales y tres ángulos de 60°.', { ang: 1, t: 'equilátero' }],
            ['Su altura es la línea que baja derecha desde una punta hasta la base.', { al: 1, t: 'la altura' }],
            ['La altura cae en el centro: parte la base en dos mitades iguales.', { mit: 1, t: 'media base a cada lado' }],
            ['El perímetro es la suma de los lados: todo lo que mide el borde.', { borde: 1, t: 'perímetro: el borde', r: 'lado + lado + lado' }],
          ], 'Diagonal: de esquina a esquina opuesta. La altura del equilátero parte la base en dos.'),
          cas('Dos triángulos equiláteros.', [['lado, si el borde mide 45', '15'], ['media base, si el lado es 14', '7']], ['15', '7', '28', '22.5', '135'],
            'Los tres lados son iguales; la altura parte la base en dos.', '$45 \\div 3 = 15$ y $14 \\div 2 = 7$.')]],
      },
      luego: {
        'Tres cuadrados': [['Paso a paso: buscar los catetos',
          xpMira('dibujo', 'A veces dan el cuadrado de la hipotenusa y hay que **encontrar los catetos**. Se busca en una lista.', { dib: lista, v: { ver: 0, a: 0, b: 0, no: 0, t: 'meta: suma 130', w: '', r: '' }, alto: 200 }, [
            ['Buscamos dos catetos mayores que 5, cuyos cuadrados sumen 130.', {}],
            ['Escribe los cuadrados: 1, 4, 9, 16, 25, 36 y así hasta pasar cerca de 130.', { ver: 1, t: 'los cuadrados' }],
            ['Toma uno grande, 121. Faltan 9, que es 3 por 3. Pero 3 no pasa de 5.', { a: 11, b: 3, no: 1, w: '121 + 9 = 130', r: '3 no sirve' }],
            ['Prueba con 100. Faltan 30, y 30 no está en la lista.', { a: 10, b: 0, w: '130 − 100 = 30', r: '30 no es cuadrado' }],
            ['Prueba con 81. Faltan 49, que sí está: es 7 por 7.', { a: 9, b: 7, no: 0, w: '81 + 49 = 130', r: '' }],
            ['Los catetos son 9 y 7: los dos pasan de 5 y sus cuadrados suman 130.', { r: 'catetos: 9 y 7' }],
          ], 'Resta cuadrados al total hasta que sobre otro cuadrado, y revisa la condición pedida.'),
          cas('Dos catetos mayores que 2: el cuadrado de la hipotenusa vale **157**.', [['cateto mayor', '11'], ['cateto menor', '6']], ['11', '6', '12', '5', '9', '8'],
            'Réstale a 157 un cuadrado de la lista y mira si lo que queda también está en ella.', '$157 - 121 = 36$, así que los catetos son 11 y 6.')]],
        'El lado que falta': [
          ['Paso a paso: la cometa y su hilo',
            xpMira('dibujo', 'Las escaleras, las cuerdas y las rampas esconden un **triángulo rectángulo**. Hay que verlo.', { dib: mastil, v: { dc: 0, dp: 0, alt: 0, t: '', r: '' }, alto: 232 }, [
              ['Una cometa vuela alta. Su hilo, bien tenso, baja hasta la mano de Sara.', { t: 'cometa, hilo y piso' }],
              ['La altura y el piso hacen esquina recta: son los catetos. El hilo es la hipotenusa.', { t: 'el hilo es la hipotenusa' }],
              ['El hilo mide 65 m y Sara está a 25 m del punto bajo la cometa. Falta un cateto.', { dc: 1, dp: 1, t: 'falta un cateto: se resta' }],
              ['65 por 65 son 4 225, y 25 por 25 son 625.', { r: '65² = 4 225 y 25² = 625' }],
              ['Se restan los cuadrados: 4 225 menos 625 son 3 600.', { r: '4 225 − 625 = 3 600' }],
              ['La raíz de 3 600 es 60 m. La altura es menor que el hilo, como debe ser.', { alt: 1, r: '√3 600 = 60' }],
            ], 'El lado inclinado es la hipotenusa. Para un cateto, resta los cuadrados y saca la raíz.'),
            cas('Una escalera de **51 dm** (decímetros) apoya su pie a **24 dm** de la pared. ¿A qué altura llega?', [['altura al cuadrado', '2 025'], ['altura en dm', '45']], ['2 025', '45', '27', '3 177', '75'],
              'La escalera es el lado largo: resta los cuadrados.', '$51^2 - 24^2 = 2601 - 576 = 2\\,025$ y $\\sqrt{2\\,025} = 45$.')],
          ['Paso a paso: dos triángulos seguidos',
            xpMira('dibujo', 'Algunos problemas piden **dos cuentas**: un triángulo entrega el dato que el otro necesita.', { dib: dos, v: { alt: 0, c2: 0, lar: 0, t: '', r: '' }, alto: 228 }, [
              ['De lo alto de una torre salen dos cuerdas tensas hasta el suelo.', { t: 'primera: 52, a 20 del pie' }],
              ['De la primera se sabe el largo y dónde toca el suelo: falta la altura.', { c2: 1, t: 'dos triángulos, una altura' }],
              ['52 al cuadrado menos 20 al cuadrado: 2 704 menos 400 son 2 304.', { r: '2 704 − 400 = 2 304' }],
              ['La raíz de 2 304 es 48. Esa altura sirve para los dos triángulos.', { alt: 1, r: '√2 304 = 48' }],
              ['La segunda llega a 55 del pie. Ahora falta la hipotenusa: se suma.', { t: 'segunda: se suma', r: '2 304 + 3 025 = 5 329' }],
              ['La raíz de 5 329 es 73: ese es el largo de la segunda cuerda.', { lar: 1, r: '√5 329 = 73' }],
            ], 'Primero halla el lado que comparten los dos triángulos; con él resuelve el segundo.'),
            cas('De una torre salen dos cuerdas. Una, de **85** m, llega al suelo a **13** m del pie; la otra llega a **63** m.', [['altura de la torre', '84'], ['segunda cuerda', '105']], ['84', '105', '72', '148', '98'],
              'Con el primero resta cuadrados; con el segundo, súmalos.', '$85^2 - 13^2 = 7056 = 84^2$ y $84^2 + 63^2 = 11\\,025 = 105^2$.')],
        ],
        'Triángulos que conviene reconocer': [
          ['Paso a paso: reconocer la familia',
            xpMira('dibujo', 'Si un triángulo rectángulo es un **3-4-5 agrandado**, el lado que falta sale sin raíces.', { dib: familia, v: { a: '4', b: '3', c: '5', t: 'el modelo', r: '' }, alto: 232 }, [
              ['Este es el modelo: catetos 3 y 4, hipotenusa 5.', {}],
              ['Ahora un triángulo con catetos 44 y 33. Divide los dos entre 11: quedan 4 y 3.', { a: '44', b: '33', c: '?', t: 'divide entre 11', r: '44 ÷ 11 = 4 y 33 ÷ 11 = 3' }],
              ['Falta el 5 del modelo. Se multiplica de vuelta: 5 por 11 son 55.', { c: '55', r: '5 · 11 = 55' }],
              ['Otro: hipotenusa 100 y cateto 60. Divide entre 20: quedan 5 y 3.', { a: '?', b: '60', c: '100', t: 'divide entre 20', r: '100 ÷ 20 = 5 y 60 ÷ 20 = 3' }],
              ['En el modelo falta el 4: 4 por 20 son 80.', { a: '80', r: '4 · 20 = 80' }],
              ['Cuidado: el 5 siempre le toca a la hipotenusa, que es el lado más largo.', { t: 'el 5 es la hipotenusa', r: '' }],
            ], 'Divide los lados conocidos por un mismo número; si salen del 3-4-5, multiplica el que falta.'),
            cas('Los dos triángulos son 3-4-5 agrandados.', [['catetos 39 y 52: hipotenusa', '65'], ['hip. 70 y cateto 42: el otro', '56']], ['65', '56', '91', '28', '80'],
              'Divide los dos lados conocidos por el mismo número y mira cuál del 3-4-5 falta.', 'Entre 13: $5 \\cdot 13 = 65$. Entre 14: $4 \\cdot 14 = 56$.')],
          ['Paso a paso: raíces que no son exactas',
            xpMira('dibujo', 'No toda raíz da un número entero. Aprendamos a **encerrarla** entre dos números.', { dib: raizD, v: { re: 0, med: 0, pt: 0, t: '', r: '' }, alto: 240 }, [
              ['La diagonal de un cuadrado de lado 7: 49 más 49 son 98. Mide √98.', { r: '7² + 7² = 98' }],
              ['Ningún entero multiplicado por sí mismo da 98. Hay que acercarse.', { r: '' }],
              ['9 por 9 son 81 y 10 por 10 son 100: la raíz está entre 9 y 10.', { re: 1, r: 'entre 9 y 10' }],
              ['Probamos la mitad: 9.5 por 9.5 son 90.25. Todavía falta.', { med: 1, r: 'falta todavía' }],
              ['98 está mucho más cerca de 100: la diagonal mide casi 10, unos 9.9.', { pt: 1, r: '√98 ≈ 9.9' }],
              ['El signo ≈ dice «aproximadamente». Atajo: diagonal ≈ lado por 1.41.', { r: '7 · 1.41 = 9.87' }],
            ], 'Encierra la raíz entre dos cuadrados conocidos y mira de cuál queda más cerca.'),
            cas('La diagonal de un cuadrado de lado **4** mide $\\sqrt{32}$. Enciérrala.', [['entero que está debajo', '5'], ['entero que está encima', '6'], ['marca más cercana, de medio en medio', '5.5']], ['5', '6', '5.5', '4', '8', '16'],
              'Multiplica cada candidato por sí mismo y compáralo con 32.', '$5^2 = 25$, $5.5^2 = 30.25$ y $6^2 = 36$: 32 queda más cerca de 30.25.')],
          ['Paso a paso: la altura del equilátero',
            xpMira('dibujo', 'La **altura** de un equilátero se saca con Pitágoras. Hagámoslo con lado 8.', { dib: equi, v: { h: 0, l: 0, m: 0, al: 0, raiz: 0, t: '', r: '' }, alto: 236 }, [
              ['Un equilátero de perímetro 24 tiene lados de 24 entre 3: miden 8.', { l: 1, t: 'perímetro 24', r: '24 ÷ 3 = 8' }],
              ['La altura parte la base en dos: cada mitad mide 4.', { h: 1, m: 1, r: '8 ÷ 2 = 4' }],
              ['Queda un triángulo rectángulo: hipotenusa 8 y un cateto 4.', { al: 1, t: 'medio equilátero', r: '' }],
              ['La altura al cuadrado es 64 menos 16, o sea 48.', { r: '8² − 4² = 48' }],
              ['48 es 16 por 3, y la raíz de 16 es 4: queda 4√3, o sea 4 por √3.', { raiz: 1, r: '√48 = √16 · √3 = 4√3' }],
              ['Siempre pasa: la altura es la media base por √3.', { t: 'altura = media base · √3', r: '4√3 ≈ 6.9' }],
            ], 'Lado entre 2 es la media base; la altura es esa media base por $\\sqrt{3}$.'),
            cas('Un equilátero tiene **perímetro 30**.', [['lado', '10'], ['media base', '5'], ['altura', '5√3']], ['10', '5', '5√3', '10√3', '15', '5√2'],
              'Reparte el borde en tres, parte un lado en dos y usa la regla de la altura.', '$30 \\div 3 = 10$, la mitad es 5 y la altura, $\\sqrt{100 - 25} = 5\\sqrt3$.')],
          ['Paso a paso: distancias en la cuadrícula',
            xpMira('dibujo', 'En una cuadrícula, la distancia **en línea recta** entre dos puntos es una hipotenusa.', { dib: cuadricula, v: { cat: 0, rec: 0, med: 0, t: '', r: '' }, alto: 220 }, [
              ['Queremos la distancia derecha de A a B, no el camino por las líneas.', { rec: 1, t: 'de A a B' }],
              ['De A a B se avanza 4 cuadros a la derecha y 3 hacia arriba: son los catetos.', { cat: 1, t: 'los catetos se cuentan' }],
              ['16 más 9 son 25, y la raíz de 25 es 5.', { r: '4² + 3² = 25' }],
              ['B está a distancia 5 de A.', { med: 1, r: '√25 = 5' }],
              ['No es 7: ir por las líneas es más largo que ir derecho.', { t: '7 es el camino con esquina', r: '5 es la línea recta' }],
              ['Al revés: busca dos cuadrados que sumen el cuadrado de la distancia.', { t: 'al revés: descompón', r: '' }],
            ], 'Cuenta cuánto avanzas a un lado y cuánto subes: esos son los catetos de la distancia.'),
            xpHaz('rejilla', 'Toca **todas** las casillas cuya distancia a A, al cuadrado, sea **20**. Cuenta pasos a la derecha y hacia arriba.',
              { f: 5, c: 6, filas: ['4', '3', '2', '1', '0'], cols: ['0', '1', '2', '3', '4', '5'], izq: 40, cw: 44, ch: 36, estados: 2, rot: ['', 'B'], celda: i => (i === 24 ? 'A' : ''), meta: [2, 16], pie: 'filas: suben, columnas: derecha',
                lleno: c => c.filter(x => x === 1).length >= 2, pista: 'Busca dos cuadrados que sumen 20; luego cámbiales el orden.', dice: c => `Marcaste ${c.filter(x => x === 1).length}. Otro toque quita la marca.` },
              '$4^2 + 2^2 = 20$: sirven 4 a la derecha y 2 arriba, o 2 a la derecha y 4 arriba.')],
          ['Repaso: ¿se suma o se resta?',
            xpMira('dibujo', 'Antes de calcular, una pregunta: ¿falta la **hipotenusa** o un **cateto**?', { dib: sumaResta, v: { p: 1, s: 0, t: '¿qué falta?', r: '' }, alto: 220 }, [
              ['Aquí se conocen los dos catetos, 20 y 99. Falta la hipotenusa: se suma.', { p: 1, t: 'falta la hipotenusa' }],
              ['400 más 9 801 son 10 201.', { r: '20² + 99² = 10 201' }],
              ['La raíz de 10 201 es 101.', { s: 1, r: '√10 201 = 101' }],
              ['Ahora hipotenusa 89 y cateto 39. Falta un cateto: se resta.', { p: 2, s: 0, t: 'falta un cateto', r: '' }],
              ['7 921 menos 1 521 son 6 400.', { r: '89² − 39² = 6 400' }],
              ['Para la raíz, prueba números redondos: 80 por 80 son 6 400.', { s: 1, r: '√6 400 = 80' }],
            ], 'Falta la hipotenusa: suma cuadrados. Falta un cateto: resta. Y al final, la raíz.'),
            cas('Decide si sumas o restas.', [['catetos 13 y 84: hipotenusa', '85'], ['hip. 97 y cateto 65: el otro', '72']], ['85', '72', '97', '32', '162'],
              'La hipotenusa siempre es la más larga; mira cuál de los lados te piden.', '$13^2 + 84^2 = 7225 = 85^2$ y $97^2 - 65^2 = 5184 = 72^2$.')],
          ['Paso a paso: la altura escondida',
            xpMira('dibujo', 'A veces el triángulo rectángulo está **dentro** de otro. Un isósceles esconde dos.', { dib: isos, v: { lado: 0, base: 0, med: 0, al: 0, num: 0, sab: 0, t: '', r: '' }, alto: 236 }, [
              ['Isósceles quiere decir con dos lados iguales. Aquí miden 65, y la base, 32.', { lado: 1, base: 1, t: 'lados 65, 65 y base 32' }],
              ['El área de un triángulo es base por altura, partido en dos. Falta la altura.', { num: 1, al: 1, t: 'falta la altura' }],
              ['La altura cae en la mitad de la base: quedan 16 a cada lado.', { med: 1, r: '32 ÷ 2 = 16' }],
              ['El lado de 65 queda frente a la esquina recta: es hipotenusa. Se resta.', { r: '4 225 − 256 = 3 969' }],
              ['La raíz de 3 969 es 63: esa es la altura, más corta que el lado.', { sab: 1, r: '√3 969 = 63' }],
              ['Área: 32 por 63, entre 2, son 1 008.', { t: 'área', r: '32 · 63 ÷ 2 = 1 008' }],
            ], 'En un isósceles, la altura parte la base en dos y forma un rectángulo con el lado como hipotenusa.'),
            cas('Un isósceles tiene dos lados de **29** y base de **40**.', [['media base', '20'], ['altura', '21'], ['área', '420']], ['20', '21', '420', '840', '35', '40'],
              'Parte la base, resta cuadrados y al final base por altura entre dos.', '$29^2 - 20^2 = 441 = 21^2$ y $40 \\cdot 21 \\div 2 = 420$.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes de los retos finales, los **errores** que más se repiten con Pitágoras.', { dib: err2, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 214 }, [
              ['Error 1: restar o sumar los lados. Pitágoras trabaja con sus cuadrados.', { f1: 1 }],
              ['Error 2: sumar cuando falta un cateto. Para un lado corto se resta.', { f2: 1 }],
              ['Error 3: en un isósceles, usar la base entera. La altura la parte en dos.', { f3: 1 }],
              ['Error 4: parar a medio camino. Quizá piden dos piezas, un borde o un área.', { f4: 1 }],
              ['Prueba rápida: la hipotenusa debe salir más larga que cada cateto.', { t: 'la hipotenusa siempre es mayor' }],
            ], 'Cuadrados antes que lados, resta si falta un cateto y responde justo lo que piden.'),
            cas('Un techo lleva **dos vigas** iguales. Cada una es la hipotenusa de un triángulo de catetos 20 y 48.', [['una viga', '52'], ['las dos vigas', '104']], ['52', '104', '68', '136', '44'],
              'Primero una viga con sus cuadrados; después cuenta cuántas son.', '$20^2 + 48^2 = 2704 = 52^2$ y $2 \\cdot 52 = 104$.')],
        ],
      },
      practica: {
        'Paso a paso: buscar los catetos': ['cuadrado-catetos'],
        'Paso a paso: la cometa y su hilo': ['cateto-falta'],
        'Paso a paso: dos triángulos seguidos': ['dos-pasos'],
        'Paso a paso: reconocer la familia': ['lados-familia'],
        'Paso a paso: raíces que no son exactas': ['diagonal-cuadrado'],
        'Paso a paso: la altura del equilátero': ['equilatero-partes'],
        'Paso a paso: distancias en la cuadrícula': ['a-diez-pasos'],
        'Repaso: ¿se suma o se resta?': ['lanza-cuerda'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Catetos e hipotenusa, cuadrados y raíces, familias de triángulos y la altura escondida.',
    });
    // En «El lado que falta» el dibujo casi no cambiaba: al dar las áreas, se rotulan los cuadrados de los lados conocidos.
    mueve('pu-ge-2', 'El lado que falta', 1, { lc: '29² = 841', lb: '21² = 441' });
    // Al restar los lados, los rótulos vuelven a ser los lados.
    mueve('pu-ge-2', 'El lado que falta', 4, { lc: '29', lb: '21' });
  }

  // ================================================================================================ pu-ge-3 · semejanza
  {
    const razon = (v, K) => {
      const n = N(v.cortes);
      let h = tit(v, K) + K.r(40, 50, 60, 24, 'fa', 5) + K.t(30, 67, '3', 's', 'end') + K.r(40, 108, 240 * v.largo, 24, 'fg', 5) + K.t(30, 125, '12', 's', 'end');
      for (let i = 1; i < n; i++) h += K.l(40 + 60 * i, 104, 40 + 60 * i, 136, 'gr');
      return h + K.f(v.dif, K.pl([[100, 100], [100, 92], [280, 92], [280, 100]], 'lf') + K.t(190, 84, '9 más', 's tf')) + pie(v, K, 172);
    };
    const medidas = (v, K) => {
      const p = N(v.p);
      let h = tit(v, K);
      if (p === 1) h += K.l(95, 100, 245, 100, 'la gr') + K.l(95, 92, 95, 108) + K.l(245, 92, 245, 108) + K.t(170, 126, 'largo: 5 cm', 's');
      if (p === 2) { for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) h += K.r(97 + i * 30, 60 + j * 30, 28, 28, 'fa', 3); h += K.t(170, 142, '5', 's') + K.t(83, 95, '2', 's') + K.f(v.borde, K.pl([[95, 58], [247, 58], [247, 120], [95, 120], [95, 58]], 'lg gr')); }
      if (p === 3) h += XPK.caja([150, 170], 24, 5, 2, 3, 'fa');
      return h + pie(v, K, 196);
    };
    // Afiche de 5 × 2 ampliado a 17.5 × 7.
    const afiche = (v, K) => {
      const w = 5 + 12.5 * v.k, h = 2 + 5 * v.k;
      return tit(v, K) + K.r(24, 44, 60, 24, 'fa', 2) + K.t(54, 84, '5', 's') + K.t(96, 61, '2', 's')
        + K.r(110, 104, w * 12, h * 12, 'fg', 2) + K.t(110 + w * 6, 104 + h * 12 + 17, v.w || '?', 's tg') + K.t(100, 108 + h * 6, v.h || '?', 's tg', 'end') + pie(v, K, 232);
    };
    // Niño de 1.2 con sombra de 1.6 y edificio con sombra de 12 (misma escala: 14 px por metro).
    const sombra = (v, K) => {
      const U = 14, V = [40, 180], E = [120, 180];
      return tit(v, K) + K.l(16, 180, 324, 180, 'lm') + K.l(V[0], 180, V[0], 180 - 1.2 * U, 'gr') + K.l(V[0], 180 - 1.2 * U, V[0] + 1.6 * U, 180, 'lg gr')
        + K.t(V[0] - 6, 156, '1.2', 's', 'end') + K.t(V[0] + 11, 198, '1.6', 's tg')
        + K.l(E[0], 180, E[0], 54, 'gr') + K.f(v.ray, K.l(E[0], 54, E[0] + 12 * U, 180, 'lg gr d')) + K.t(E[0] + 6 * U, 198, '12', 's tg') + K.t(E[0] - 8, 122, v.alt > 0.5 ? '9' : '?', 'b ta', 'end') + pie(v, K, 224);
    };
    // Tres paralelas: a la izquierda 5 y 8; a la derecha 10 y 16.
    const tales = (v, K) => {
      const Y = [44, 44 + 140 * 5 / 13, 184], Iz = y => 30 + (y - 44) * 0.14, De = y => 76 + (y - 44) * 1.755;
      let h = tit(v, K) + Y.map(y => K.l(16, y, 324, y, 'lm')).join('') + K.l(Iz(30), 30, Iz(196), 196, 'la gr') + K.l(De(34), 34, De(190), 190, 'lg gr');
      const m = [(Y[0] + Y[1]) / 2, (Y[1] + Y[2]) / 2];
      h += K.f(v.iz, K.t(Iz(m[0]) + 14, m[0] + 5, '5', 'b ta') + K.t(Iz(m[1]) + 16, m[1] + 5, '8', 'b ta'));
      h += K.f(v.de, K.t(De(m[0]) + 16, m[0] - 2, '10', 'b tg', 'start') + K.t(De(m[1]) + 16, m[1] - 2, v.res > 0.5 ? '16' : '?', 'b tg', 'start'));
      return h + pie(v, K, 222);
    };
    // Un camino de 9 cm en un mapa 1 : 30 000.
    const mapa = (v, K) => {
      const p = N(v.p);
      let h = tit(v, K) + K.r(40, 30, 260, 62, 'fn', 8) + K.l(80, 70, 260, 70, 'lg gr') + K.c(80, 70, 5, 'fk') + K.c(260, 70, 5, 'fk') + K.t(170, 58, '9 cm en el mapa', 's tg') + K.t(170, 86, '1 : 30 000', 's tm');
      if (p >= 1) h += K.r(100, 98, 140, 26, 'fa', 7) + K.t(170, 116, '270 000 cm', 's');
      if (p >= 2) h += K.ar(170, 126, 170, 136, 'lm') + K.r(100, 138, 140, 26, 'fg', 7) + K.t(170, 156, '2 700 m', 's') + K.t(252, 134, '÷ 100', 's ta', 'start');
      if (p >= 3) h += K.ar(170, 166, 170, 176, 'lm') + K.r(100, 178, 140, 26, 'fo', 7) + K.t(170, 196, '2.7 km', 's') + K.t(252, 174, '÷ 1 000', 's ta', 'start');
      return h + pie(v, K, 226);
    };
    // Un tapete cuadrado que crece 7 veces el lado.
    const tapete = (v, K) => {
      const n = N(v.n), u = 18;
      let h = tit(v, K) + K.r(30, 160 - u, u, u, 'fa', 0) + K.t(40, 180, '1', 's');
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) h += K.r(130 + i * u, 160 - (j + 1) * u, u, u, 'fg', 0);
      return h + K.f(v.lado, K.t(130 + n * u / 2, 180, '7', 'b tg')) + K.f(v.area, K.t(300, 96, '49', 'b ta')) + pie(v, K, 206);
    };
    // Cubo copiado con la arista 7 veces más larga.
    const cubo = (v, K) => {
      const p = N(v.p), o = [200, 180], u = 11;
      let h = tit(v, K) + XPK.caja([48, 180], u, 1, 1, 1, 'fa') + XPK.caja(o, u, 7, 7, 7, p === 3 ? 'fo' : 'fn', p === 3);
      if (p === 1) h += K.l(...K.iso(o, u, 0, 0, 0), ...K.iso(o, u, 7, 0, 0), 'lf gr') + K.l(...K.iso([48, 180], u, 0, 0, 0), ...K.iso([48, 180], u, 1, 0, 0), 'lf gr');
      if (p === 2) h += K.p([K.iso(o, u, 0, 0, 0), K.iso(o, u, 7, 0, 0), K.iso(o, u, 7, 0, 7), K.iso(o, u, 0, 0, 7)], 'ff') + K.p([K.iso([48, 180], u, 0, 0, 0), K.iso([48, 180], u, 1, 0, 0), K.iso([48, 180], u, 1, 0, 1), K.iso([48, 180], u, 0, 0, 1)], 'ff');
      return h + pie(v, K, 214);
    };
    // 21 × 15 achicado a la novena parte.
    const achica = (v, K) => {
      const u = 8, x = 86, y = 40;
      let h = tit(v, K) + K.r(x, y, 21 * u, 15 * u, 'fn', 0);
      for (let i = 1; i < 3; i++) h += K.f(v.corte, K.l(x + 7 * i * u, y, x + 7 * i * u, y + 15 * u, 'lm d') + K.l(x, y + 5 * i * u, x + 21 * u, y + 5 * i * u, 'lm d'));
      h += K.f(v.uno, K.r(x, y + 10 * u, 7 * u, 5 * u, 'fo', 0));
      return h + K.t(x + 21 * u / 2, y + 15 * u + 17, '21', 's') + K.t(x - 8, y + 15 * u / 2, '15', 's', 'end') + K.f(v.med, K.t(x + 28, y + 12.5 * u + 5, '7 × 5', 's')) + pie(v, K, 206);
    };
    const repaso = (v, K) => {
      const p = N(v.p);
      let h = tit(v, K);
      if (p === 1) h += K.r(60, 70, 7 * 12, 56, 'fn', 0) + K.t(102, 146, '7 cm', 's') + K.t(102, 62, 'plano', 's tm') + K.ar(166, 98, 200, 98, 'la') + K.t(260, 103, v.s > 0.5 ? '28 m' : '? m', 'b ta') + K.t(260, 62, 'real', 's tm') + K.t(183, 86, '1 : 400', 's tm');
      if (p === 2) h += K.r(40, 130, 4 * 6, 9 * 6, 'fa', 0) + K.t(52, 202, '4', 's') + K.t(30, 162, '9', 's', 'end') + K.r(210, 40, 12 * 6, 27 * 6, 'fg', 0) + K.t(246, 218, '12', 's') + K.t(292, 125, v.s > 0.5 ? '27' : '?', 'b tg', 'start');
      if (p === 3) h += K.l(12, 180, 336, 180, 'lm') + K.l(30, 180, 30, 170, 'gr') + K.l(30, 170, 70, 180, 'lg gr') + K.t(22, 170, '1', 's', 'end') + K.t(50, 198, '4', 's') + K.l(90, 180, 90, 120, 'gr') + K.l(90, 120, 330, 180, 'lg gr') + K.t(210, 198, '24', 's') + K.t(82, 146, v.s > 0.5 ? '6' : '?', 'b ta', 'end');
      return h + pie(v, K, 234);
    };
    const err3 = errores([['sumar lo mismo', 'multiplicar'], ['área: factor una vez', 'área: factor dos veces'], ['borde: factor dos veces', 'borde: factor una vez'], ['área del plano · 500', 'primero cada largo']]);

    xpDetalla('pu-ge-3', {
      antes: [
        ['Desde cero: comparar tamaños',
          xpMira('dibujo', 'Empecemos desde cero. ¿De cuántas formas se **comparan** dos tamaños?', { dib: razon, v: { largo: 1, cortes: 1, dif: 0, t: '', r: '' }, alto: 180 }, [
            ['Una cinta mide 3 centímetros y otra, 12. ¿Cómo las comparamos?', { t: '3 cm y 12 cm' }],
            ['Restando: la grande tiene 9 centímetros más.', { dif: 1, t: 'restar: cuánto más', r: '12 − 3 = 9' }],
            ['Dividiendo: 12 entre 3 es 4. La grande es 4 veces la pequeña.', { dif: 0, cortes: 4, t: 'dividir: cuántas veces', r: '12 ÷ 3 = 4' }],
            ['Esa comparación por división se llama razón: la razón de 12 a 3 es 4.', { t: 'la razón' }],
            ['Multiplicar por 4 convierte la corta en la larga. El punto · quiere decir «por».', { r: '3 · 4 = 12' }],
            ['Dividir entre 4 hace el camino de regreso, de la larga a la corta.', { r: '12 ÷ 4 = 3' }],
          ], 'La razón dice cuántas veces es un tamaño respecto de otro: se halla dividiendo.'),
          cas('Una cuerda de 4 se cambia por una de 14.', [['veces que creció', '3.5'], ['una de 6 crecida igual', '21']], ['3.5', '21', '10', '16', '9.5'],
            'Divide la nueva entre la vieja y multiplica por ese número, no le sumes.', '$14 \\div 4 = 3.5$ y $6 \\cdot 3.5 = 21$.')],
        ['Desde cero: largo, área y volumen',
          xpMira('dibujo', 'Hay tres clases de medidas: **largo**, **área** y **volumen**. No crecen igual.', { dib: medidas, v: { p: 1, borde: 0, t: 'una línea', r: '' }, alto: 204 }, [
            ['El largo mide una línea. Se usa el centímetro, cm, o el metro, m.', { p: 1 }],
            ['El área es la superficie que se cubre. Se cuenta en cuadritos.', { p: 2, t: 'una superficie' }],
            ['Este rectángulo de 5 por 2 tiene 10 cuadritos: largo por ancho.', { r: 'área: 5 · 2 = 10' }],
            ['Su perímetro es la vuelta por el borde: 5 más 2, más 5, más 2, que son 14.', { borde: 1, r: 'perímetro: 14' }],
            ['El volumen es el espacio que se llena. Se cuenta en cubitos.', { p: 3, borde: 0, t: 'un cuerpo', r: '' }],
            ['Esta caja de 5, 2 y 3 guarda tres capas de 10: 30 cubitos.', { r: 'volumen: 5 · 2 · 3 = 30' }],
          ], 'Largo: una línea. Área: cuadritos que cubren. Volumen: cubitos que llenan.'),
          cas('Un rectángulo mide **7 por 4**.', [['perímetro', '22'], ['área', '28'], ['cubitos si tiene 2 capas', '56']], ['22', '28', '56', '11', '14'],
            'El borde suma los cuatro lados; el área multiplica dos; cada capa repite el área.', '$7 + 4 + 7 + 4 = 22$, $7 \\cdot 4 = 28$ y $28 \\cdot 2 = 56$.')],
      ],
      luego: {
        'La misma forma': [['Paso a paso: el factor y la copia',
          xpMira('dibujo', 'Para ampliar sin deformar se busca un solo número: el **factor**.', { dib: afiche, v: { k: 0, w: '5', h: '2', t: '', r: '' }, alto: 238 }, [
            ['Un afiche de 5 de ancho y 2 de alto se va a ampliar.', { t: 'el original' }],
            ['La copia debe quedar de 7 de alto. Falta saber el ancho.', { k: 1, w: '?', h: '7', t: 'alto nuevo: 7' }],
            ['Compara lados que se corresponden: alto con alto. 7 entre 2 es 3.5.', { r: '7 ÷ 2 = 3.5' }],
            ['Ese 3.5 es el factor: todos los largos se multiplican por él.', { t: 'factor 3.5' }],
            ['El ancho nuevo es 5 por 3.5, que son 17.5.', { w: '17.5', r: '5 · 3.5 = 17.5' }],
            ['Error típico: el alto creció 5, así que sumar 5 al ancho. Eso deforma.', { r: 'no se suma: se multiplica' }],
          ], 'Factor = medida nueva entre la medida vieja del mismo lado; con él se multiplican los demás.'),
          cas('Una tarjeta de **12 de ancho y 8 de alto** se amplía, sin deformarse, hasta **14 de alto**.', [['factor', '1.75'], ['ancho de la copia', '21']], ['1.75', '21', '18', '6', '3'],
            'Compara los dos altos dividiendo y usa ese número con el ancho.', 'El factor es $14 \\div 8 = 1.75$ y el ancho, $12 \\cdot 1.75 = 21$.')]],
        'Sombras y Tales': [
          ['Paso a paso: la altura con la sombra',
            xpMira('dibujo', 'Con dos **sombras** se mide un edificio sin subirse a él.', { dib: sombra, v: { ray: 0, alt: 0, t: '', r: '' }, alto: 230 }, [
              ['Un niño de 1.2 m de estatura da 1.6 m de sombra.', { t: 'el niño' }],
              ['A la misma hora, un edificio da 12 m de sombra. El sol llega igual de inclinado.', { ray: 1, t: 'misma hora, misma forma' }],
              ['Compara sombra con sombra: 12 entre 1.6 son 7.5.', { r: '12 ÷ 1.6 = 7.5' }],
              ['La sombra del edificio es 7.5 veces la del niño.', { t: 'factor 7.5' }],
              ['Entonces su altura también: 1.2 por 7.5 son 9 m.', { alt: 1, r: '1.2 · 7.5 = 9' }],
              ['Revisa: en los dos, la sombra es más larga que la altura. Tiene sentido.', { r: '9 m de alto, 12 m de sombra' }],
            ], 'El factor sale de las dos sombras y se aplica a la altura conocida.'),
            cas('Un bastón de **0.8 m** da **1.4 m** de sombra; un árbol, **7 m** de sombra.', [['veces que crece la sombra', '5'], ['altura del árbol (m)', '4']], ['5', '4', '6.4', '5.6', '8.75'],
              'Primero compara las sombras; luego aplica ese número a la altura del bastón.', '$7 \\div 1.4 = 5$ y $0.8 \\cdot 5 = 4$ metros.')],
          ['Paso a paso: tres paralelas',
            xpMira('dibujo', 'El teorema de **Tales**, despacio: tres paralelas cortan dos rectas en trozos proporcionales.', { dib: tales, v: { iz: 0, de: 0, res: 0, t: '', r: '' }, alto: 228 }, [
              ['Tres rectas paralelas cortan a otras dos. En cada una quedan dos trozos.', { t: 'dos trozos en cada recta' }],
              ['En la recta izquierda los trozos miden 5 y 8.', { iz: 1, t: 'izquierda: 5 y 8' }],
              ['En la derecha, el trozo de arriba mide 10. Falta el de abajo.', { de: 1, t: 'derecha: 10 y ?' }],
              ['Compara los trozos que están entre las mismas paralelas: 10 es 2 veces 5.', { r: '10 ÷ 5 = 2' }],
              ['Toda la derecha va al doble: el trozo que falta es 2 por 8, o sea 16.', { res: 1, r: '8 · 2 = 16' }],
              ['Nunca se suma la diferencia: 8 más 5 daría 13, y es falso.', { r: '5 es a 8 como 10 es a 16' }],
            ], 'Entre las mismas paralelas, los trozos de una recta y de la otra tienen siempre el mismo factor.'),
            cas('Tres paralelas. Izquierda: trozos **8** y **14**. Derecha: el primero mide **12**.', [['factor de izquierda a derecha', '1.5'], ['trozo que falta', '21']], ['1.5', '21', '18', '4', '2'],
              'Compara los primeros trozos y usa el mismo número con los segundos.', '$12 \\div 8 = 1.5$ y $14 \\cdot 1.5 = 21$.')],
          ['Paso a paso: escalas y unidades',
            xpMira('dibujo', 'Un mapa es una copia semejante muy pequeña. Su factor se llama **escala**.', { dib: mapa, v: { p: 0, t: '', r: '' }, alto: 232 }, [
              ['1 : 30 000 se lee «uno a treinta mil»: 1 cm del mapa son 30 000 cm de verdad.', { t: 'la escala' }],
              ['Un camino de 9 cm en el mapa mide 9 por 30 000: son 270 000 cm.', { p: 1, r: '9 · 30 000' }],
              ['Cambiamos de unidad. Como 100 cm hacen 1 m, son 2 700 m.', { p: 2, r: '100 cm = 1 m' }],
              ['Y como 1 000 m hacen 1 kilómetro, km, son 2.7 km.', { p: 3, r: '1 000 m = 1 km' }],
              ['Al pasar a una unidad más grande se divide: caben menos veces.', { t: 'unidad grande: se divide', r: '' }],
              ['Atajo: 1 cm vale 300 m, y 9 cm valen 9 veces eso.', { r: '9 · 300 m = 2 700 m' }],
            ], 'Multiplica por la escala para tener centímetros reales; luego divide: entre 100 a metros, entre 1 000 a km.'),
            cas('Escala **1 : 5 000**. En el plano, una calle mide **12 cm**.', [['centímetros reales', '60 000'], ['metros', '600'], ['kilómetros', '0.6']], ['60 000', '600', '0.6', '6', '5 012', '6 000'],
              'Multiplica primero; después cambia de unidad en dos pasos.', '$12 \\cdot 5000 = 60\\,000$ cm, que son 600 m, o sea 0.6 km.')],
        ],
        'Largo, área y volumen': [
          ['Paso a paso: del área al factor',
            xpMira('dibujo', 'Ahora al revés: sabemos cuánto creció el **área** y buscamos cuánto creció el lado.', { dib: tapete, v: { n: 1, lado: 0, area: 0, t: '', r: '' }, alto: 212 }, [
              ['Un tapete cuadrado ahora gasta 49 veces la tela de antes.', { area: 1, t: 'área: 49 veces' }],
              ['¿Cuántas veces creció su lado? El área crece a lo ancho y a lo alto.', { t: '¿y el lado?' }],
              ['Buscamos un número que multiplicado por sí mismo dé 49: la raíz, √49.', { r: 'factor · factor = 49' }],
              ['7 por 7 son 49: caben 7 filas de 7 tapetes pequeños.', { n: 7, r: '√49 = 7' }],
              ['El lado se multiplicó por 7.', { lado: 1, t: 'lado: 7 veces' }],
              ['No se parte el área entre 2: la mitad de 49 no dice nada del lado.', { r: 'raíz, no mitad' }],
            ], 'Si el área se multiplica por un número, el lado se multiplica por su raíz cuadrada.'),
            cas('Dos carteles cuadrados crecieron. ¿Por cuánto se multiplicó cada lado?', [['área por 81: lado por', '9'], ['área por 100: lado por', '10']], ['9', '10', '40.5', '50', '81'],
              'Busca el número que usado dos veces en una multiplicación dé el área.', '$9 \\cdot 9 = 81$ y $10 \\cdot 10 = 100$.')],
          ['Paso a paso: tres crecimientos',
            xpMira('dibujo', 'Un mismo cubo, tres preguntas distintas: **borde**, **cara** y **relleno**.', { dib: cubo, v: { p: 0, t: '', r: '' }, alto: 220 }, [
              ['Copiamos un cubo con la arista, que es cada borde, 7 veces más larga.', { t: 'arista por 7' }],
              ['Una cinta que va por un borde es un largo: se multiplica por 7. El signo × también dice «por».', { p: 1, t: 'cinta: un largo', r: '× 7' }],
              ['La pintura cubre una cara, que es área: por 7 y otra vez por 7.', { p: 2, t: 'pintura: un área', r: '7 · 7 = 49' }],
              ['La arena llena el cubo, que es volumen: por 7 tres veces.', { p: 3, t: 'arena: un volumen', r: '7 · 7 · 7 = 343' }],
              ['Eso se escribe 7³ y se lee siete al cubo.', { r: '7³ = 343' }],
              ['Antes de calcular pregunta: ¿es una línea, una superficie o un relleno?', { p: 0, t: '¿línea, superficie o relleno?', r: '' }],
            ], 'Con factor k, los largos van por k, las áreas por k dos veces y los volúmenes por k tres veces.'),
            cas('Una caja se copia con la arista **10 veces** más larga. ¿Por cuánto se multiplica cada gasto?', [['cinta por un borde', '× 10'], ['pintura', '× 100'], ['arena', '× 1 000']], ['× 10', '× 100', '× 1 000', '× 20', '× 30'],
              'Piensa cuántas direcciones tiene cada material: una, dos o tres.', 'Borde: 10. Cara: $10 \\cdot 10 = 100$. Relleno: $10 \\cdot 10 \\cdot 10 = 1000$.')],
          ['Paso a paso: achicar la copia',
            xpMira('dibujo', 'También se puede **achicar**: el factor es una fracción, un pedazo de 1.', { dib: achica, v: { corte: 0, uno: 0, med: 0, t: '', r: '' }, alto: 212 }, [
              ['Queremos una copia de la misma forma con la novena parte del área.', { t: 'la novena parte' }],
              ['La novena parte es repartir en 9 pedazos iguales y quedarse con uno.', { corte: 1, uno: 1, t: '9 pedazos iguales' }],
              ['Cada lado quedó partido en 3: la copia usa un tercio de cada lado.', { r: 'lados entre 3' }],
              ['Un tercio por un tercio es un noveno. Así sale el factor.', { r: '1/3 · 1/3 = 1/9' }],
              ['21 entre 3 son 7 y 15 entre 3 son 5: la copia mide 7 por 5.', { med: 1, r: '7 · 5 = 35' }],
              ['Si dividieras los lados entre 9, el área quedaría 81 veces más pequeña.', { r: '1/9 · 1/9 = 1/81' }],
            ], 'Para la novena parte del área, cada lado va entre 3: el número que usado dos veces da 9.'),
            cas('Una lámina de **48 por 32** se copia con la misma forma y **1/16** del área.', [['ancho de la copia', '12'], ['alto de la copia', '8']], ['12', '8', '3', '2', '16'],
              'Busca el número que usado dos veces dé 16 y reparte cada lado entre él.', 'Cada lado va entre 4: $48 \\div 4 = 12$ y $32 \\div 4 = 8$.')],
          ['Repaso: plano, copia y sombra',
            xpMira('dibujo', 'Tres situaciones distintas y la misma idea: hallar el **factor** y multiplicar.', { dib: repaso, v: { p: 1, s: 0, t: 'un plano', r: '' }, alto: 240 }, [
              ['Plano 1 : 400: cada centímetro son 400 cm, es decir, 4 metros.', { p: 1, r: '1 cm → 4 m' }],
              ['Una pared de 7 cm en ese plano mide 7 por 4: 28 metros.', { s: 1, r: '7 · 4 = 28' }],
              ['En una copia semejante, el lado de 4 pasa a 12: el factor es 3.', { p: 2, s: 0, t: 'una copia', r: '12 ÷ 4 = 3' }],
              ['Entonces el lado de 9 pasa a 27. Se multiplica, no se suma.', { s: 1, r: '9 · 3 = 27' }],
              ['Una estaca de 1 m da 4 m de sombra, y un muro da 24 m.', { p: 3, s: 0, t: 'dos sombras', r: '24 ÷ 4 = 6' }],
              ['La sombra del muro es 6 veces la otra: el muro mide 6 m.', { s: 1, r: '1 · 6 = 6' }],
            ], 'Plano, copia o sombra: divide dos medidas que se corresponden y multiplica la que falta.'),
            cas('Tres seguidas.', [['1 : 600, 8 cm: metros', '48'], ['6 pasa a 21; 10 pasa a', '35'], ['estaca 3, sombra 4; sombra 36', '27']], ['48', '35', '27', '25', '4 800', '17'],
              'En la primera cambia de centímetros a metros; en las otras halla antes el factor.', '$8 \\cdot 6 = 48$; $10 \\cdot 3.5 = 35$; $3 \\cdot 9 = 27$.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes de los retos finales, los **cuatro tropiezos** de la semejanza.', { dib: err3, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 214 }, [
              ['Error 1: sumar lo mismo a todos los lados. La forma se conserva multiplicando.', { f1: 1 }],
              ['Error 2: usar el factor una sola vez para el área. Va dos veces.', { f2: 1 }],
              ['Error 3: usarlo dos veces para el perímetro. El borde es un largo: va una vez.', { f3: 1 }],
              ['Error 4: multiplicar el área del plano por la escala. Convierte antes cada largo.', { f4: 1 }],
              ['Un patio de 3 por 3 cm, a 1 : 500, mide 15 por 15 m: son 225 metros cuadrados.', { t: '15 m · 15 m = 225 m²' }],
            ], 'Largos por el factor, áreas por el factor dos veces; en un plano, primero los largos.'),
            cas('Triángulos semejantes: el menor mide **4, 5 y 7**. En el mayor, el lado de 4 mide **14**.', [['factor', '3.5'], ['perímetro del mayor', '56']], ['3.5', '56', '196', '26', '10'],
              'El borde es un largo: piensa cuántas veces debe entrar el factor.', '$14 \\div 4 = 3.5$ y $(4 + 5 + 7) \\cdot 3.5 = 56$.')],
        ],
      },
      practica: {
        'Paso a paso: el factor y la copia': ['foto-fiel'],
        'Paso a paso: la altura con la sombra': ['sombra-poste'],
        'Paso a paso: tres paralelas': ['tales-corte'],
        'Paso a paso: escalas y unidades': ['escala-mapa'],
        'Paso a paso: del área al factor': ['papel-factor'],
        'Paso a paso: tres crecimientos': ['tres-crecimientos'],
        'Paso a paso: achicar la copia': ['achica-area'],
        'Repaso: plano, copia y sombra': ['lanza-escala'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Razón y factor, sombras, Tales, escalas, y cómo crecen el borde, el área y el volumen.',
    });
  }

  // ================================================================================================ pu-ge-4 · áreas
  {
    const borde = (v, K) => {
      const x = 80, y = 46, u = 30;
      let h = tit(v, K);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) h += K.f(v.rel, K.r(x + i * u + 2, y + j * u + 2, u - 4, u - 4, 'fa', 3));
      h += malla(K, x, y, 6, 4, u) + K.f(v.per, K.pl([[x, y], [x + 180, y], [x + 180, y + 120], [x, y + 120], [x, y]], 'lg gr'))
        + K.f(v.uno, K.r(x, y, u, u, 'fg', 0) + K.t(x - 8, y + 20, '1 cm²', 's tg', 'end'));
      return h + K.t(170, 184, '6', 's') + K.t(272, 111, '4', 's') + pie(v, K, 212);
    };
    // Paralelogramo, trapecio y rombo.
    const formas = (v, K) => {
      const k = N(v.k);
      let h = tit(v, K);
      if (k === 1) h += K.p([[60, 150], [220, 150], [270, 60], [110, 60]], 'fa') + K.f(v.b, K.l(60, 150, 220, 150, 'lg gr') + K.t(140, 170, 'base', 's tg')) + K.f(v.al, K.l(110, 60, 110, 150, 'lf gr') + esquina(K, [110, 150], [110, 60], [220, 150], 10) + K.t(120, 110, 'altura', 's tf', 'start'));
      if (k === 2) h += K.p([[50, 150], [290, 150], [220, 60], [110, 60]], 'fg') + K.t(170, 170, 'lado paralelo largo', 's') + K.t(165, 52, 'lado paralelo corto', 's');
      if (k === 3) h += K.p([[70, 108], [170, 48], [270, 108], [170, 168]], 'fo') + K.f(v.dg, K.l(70, 108, 270, 108, 'lm d') + K.l(170, 48, 170, 168, 'lm d') + esquina(K, [170, 108], [270, 108], [170, 48], 10));
      return h + pie(v, K, 198);
    };
    const igualar = (v, K) => {
      const u = 11, x = 80;
      return tit(v, K) + K.r(x, 30, 12 * u, 5 * u, 'fa', 0) + K.t(x - 8, 62, '5', 's', 'end') + K.t(x + 6 * u, 100, '12', 's') + K.t(x + 6 * u, 63, v.a || '', 'b')
        + K.f(v.tri, K.p([[x, 192], [x + 15 * u, 192], [x + 4 * u, 192 - 8 * u]], 'fg') + K.t(x + 7.5 * u, 209, '15', 's tg') + K.l(x + 4 * u, 192 - 8 * u, x + 4 * u, 192, 'lf d') + K.t(x + 4 * u + 6, 168, v.h || '?', 'b tf', 'start')) + pie(v, K, 234);
    };
    // Triángulo 5-12-13.
    const pit = (v, K) => {
      const a = [60, 150], b = [276, 150], c = [276, 60];
      return tit(v, K) + K.p([a, b, c], 'fa') + esquina(K, b, a, c) + K.t(168, 170, v.f > 0.5 ? '?' : '12', 'b') + K.t(288, 110, '5', 'b', 'start') + K.f(v.h, K.t(158, 90, '13', 'b tg')) + pie(v, K, 204);
    };
    // Marco de 15 y 13 que se inclina: altura h y corrimiento √(169 − h²).
    const marco = (v, K) => {
      const u = 10, x = 38, y = 190, hh = v.h * u, d = Math.sqrt(Math.max(0, 169 - v.h * v.h)) * u;
      const P = [[x, y], [x + 15 * u, y], [x + 15 * u + d, y - hh], [x + d, y - hh]];
      return tit(v, K) + K.p(P, 'fa') + K.t(x + 7.5 * u, y + 17, '15', 's') + K.t(x + d / 2 - 8, y - hh / 2, '13', 's', 'end')
        + K.f(v.al, K.l(x + d, y - hh, x + d, y, 'lf d') + K.t(x + d + 7, y - hh / 2 + 5, v.num > 0.5 ? '5' : '?', 'b tf', 'start')) + K.f(v.co, K.t(x + d / 2 + 6, y - 5, '12', 's tg')) + pie(v, K, 232);
    };
    // Rombo de diagonales 11 (acostada) y 6.
    const rombo = (v, K) => {
      const u = 22, cx = 170, cy = 112, a = 5.5 * u, b = 3 * u;
      return tit(v, K) + K.f(v.caja, K.r(cx - a, cy - b, 2 * a, 2 * b, 'fc', 0)) + K.p([[cx - a, cy], [cx, cy - b], [cx + a, cy], [cx, cy + b]], 'fa')
        + K.l(cx - a, cy, cx + a, cy, 'lm d') + K.l(cx, cy - b, cx, cy + b, 'lm d') + K.t(cx - 14, cy - 18, '6', 'b', 'end') + K.t(cx + 34, cy + 17, v.d > 0.5 ? '11' : '?', 'b ta') + pie(v, K, 206);
    };
    // Trapecio de bases 13 y 7 y su rectángulo de base 10.
    const gemelo = (v, K) => {
      const u = 18, x = 53, y = 130;
      return tit(v, K) + K.p([[x, y], [x + 13 * u, y], [x + 10 * u, y - 4 * u], [x + 3 * u, y - 4 * u]], 'fa') + K.t(x + 6.5 * u, y + 17, '13', 's ta') + K.t(x + 6.5 * u, y - 4 * u - 8, '7', 's ta') + K.t(x - 6, y - 30, '4', 's', 'end')
        + K.f(v.rec, K.r(x + 1.5 * u, y - 4 * u, 10 * u, 4 * u, 'fg', 0) + K.t(x + 6.5 * u, y - 2 * u + 5, v.base > 0.5 ? '10' : '?', 'b tg')) + pie(v, K, 180);
    };
    const circulo = (v, K) => {
      const C = [170, 112], R = 70;
      return tit(v, K) + K.c(...C, R, 'fa') + K.c(...C, 4, 'fk') + K.f(v.r1, K.l(...C, ...K.at(...C, R, 50), 'lf gr') + K.t(214, 94, 'r', 'b tf'))
        + K.f(v.d, K.l(100, 112, 240, 112, 'lg gr') + K.t(134, 132, 'diámetro', 's tg')) + K.f(v.ci, K.arc(...C, R, 0, 359.99, 'lo gr') + K.t(252, 176, 'borde', 's to', 'start')) + pie(v, K, 212);
    };
    const fuente = (v, K) => {
      const C = [170, 112];
      return tit(v, K) + K.c(...C, 72, 'fa') + K.c(...C, 4, 'fk') + K.l(...C, ...K.at(...C, 72, 30), 'lf gr') + K.t(196, 80, v.r1 > 0.5 ? '9' : '?', 'b tf') + K.t(170, 144, 'área 81π', 'b') + pie(v, K, 212);
    };
    // Rueda de radio 1 (9 px) que avanza una vuelta cada 2π (56.5 px).
    const rueda = (v, K) => {
      const R = 9, P = 2 * Math.PI * R, x = 28 + v.n * P, g = -90 - v.n * 360;
      let h = tit(v, K) + K.l(10, 120, 330, 120, 'lm');
      for (let i = 0; i <= 5; i++) h += K.l(28 + i * P, 115, 28 + i * P, 127, 'lm') + K.f(v.n >= i - 0.05 ? 1 : 0.25, K.t(28 + i * P, 144, i ? `${2 * i}π` : '0', 's'));
      return h + K.c(x, 120 - R, R, 'fa') + K.l(x, 120 - R, ...K.at(x, 120 - R, R, g), 'lf gr') + K.t(170, 66, 'radio 1', 's tm') + pie(v, K, 184);
    };
    // Sector de radio 18 y 40°.
    const sector = (v, K) => {
      const C = [150, 118];
      return tit(v, K) + K.c(...C, 76, 'fn') + K.sec(...C, 76, 0, 40, 'fa') + K.f(v.arco, K.arc(...C, 76, 0, 40, 'lg gr') + K.t(240, 84, '4π', 'b tg', 'start')) + K.t(190, 136, '18', 's') + K.f(v.ang, K.t(196, 109, v.sab > 0.5 ? '40°' : '?', 'b ta'))
        + K.f(v.todo, K.t(70, 52, '36π', 'b')) + pie(v, K, 218);
    };
    // Mesa: rectángulo de 9 × 4 con medio círculo a la derecha.
    const mesa = (v, K) => {
      const x = 30, y = 50, W = 216, H = 96;
      return tit(v, K) + curva(`M${x} ${y} H${x + W} A48 48 0 0 1 ${x + W} ${y + H} H${x} Z`, 'xf fa') + K.l(x + W, y, x + W, y + H, 'lm d')
        + K.t(x + W / 2, y - 8, '9', 's') + K.t(x + W / 2, y + H + 17, '9', 's') + K.t(x - 8, y + H / 2 + 5, '4', 's', 'end')
        + K.f(v.rec, K.pl([[x + W, y], [x, y], [x, y + H], [x + W, y + H]], 'lg gr'))
        + K.f(v.cur, curva(`M${x + W} ${y} A48 48 0 0 1 ${x + W} ${y + H}`, 'xl lf gr') + K.t(x + W + 14, y + H / 2 + 5, '2π', 'b tf', 'start')) + pie(v, K, 196);
    };
    // Cuadrado de lado 4 con medios círculos en tres lados.
    const tresC = (v, K) => {
      const x = 126, y = 80, S = 88;
      return tit(v, K) + curva(`M${x} ${y + S} A44 44 0 0 1 ${x} ${y} A44 44 0 0 1 ${x + S} ${y} A44 44 0 0 1 ${x + S} ${y + S} Z`, 'xf fa') + K.pl([[x, y + S], [x, y], [x + S, y], [x + S, y + S]], 'lm d')
        + K.t(x + S / 2, y + S + 17, '4', 'b') + K.f(v.c1, K.t(x + S / 2, y - 4, '2π', 'b tg') + K.t(x - 12, y + S / 2 + 5, '2π', 'b tg') + K.t(x + S + 12, y + S / 2 + 5, '2π', 'b tg')) + pie(v, K, 214);
    };
    const err4 = errores([['radio por diámetro', 'mirar cuál dan'], ['altura: lado inclinado', 'altura: línea derecha'], ['sumar lados de adentro', 'solo el borde de fuera'], ['vuelta de 180°', 'vuelta de 360°'], ['olvidar la mitad', 'triángulo: entre 2']]);

    xpDetalla('pu-ge-4', {
      antes: [
        ['Desde cero: área y borde',
          xpMira('dibujo', 'Empecemos desde cero. Una figura plana se puede medir de dos formas: **por el borde** o **por dentro**.', { dib: borde, v: { rel: 0, per: 0, uno: 0, t: '', r: '' }, alto: 218 }, [
            ['El perímetro es lo que se camina por el borde de la figura: es un largo.', { per: 1, t: 'perímetro: el borde' }],
            ['El área es lo que ocupa por dentro. Se cuenta en cuadritos.', { per: 0, rel: 1, t: 'área: lo de adentro' }],
            ['Un cuadrito de 1 centímetro de lado es un centímetro cuadrado: 1 cm².', { uno: 1, t: 'la unidad de área' }],
            ['Aquí hay 4 filas de 6 cuadritos. El punto · quiere decir «por».', { uno: 0, r: '6 · 4 = 24 cm²' }],
            ['El borde mide 6 más 4, más 6, más 4: son 20 centímetros.', { per: 1, t: 'perímetro', r: '6 + 4 + 6 + 4 = 20 cm' }],
          ], 'Perímetro: suma de los lados. Área: cuadritos que caben; en un rectángulo, base por altura.'),
          cas('Un rectángulo mide **9 por 7**.', [['área', '63'], ['perímetro', '32']], ['63', '32', '16', '81', '49'],
            'Para dentro multiplica; para el borde suma los cuatro lados.', '$9 \\cdot 7 = 63$ y $9 + 7 + 9 + 7 = 32$.')],
        ['Desde cero: base, altura y figuras',
          xpMira('dibujo', 'Antes de las fórmulas, los **nombres**: base, altura y tres figuras que vas a usar.', { dib: formas, v: { k: 1, b: 0, al: 0, dg: 0, t: '', r: '' }, alto: 204 }, [
            ['La base es el lado sobre el que se apoya la figura.', { b: 1, t: 'la base' }],
            ['La altura se mide derecho desde la base hasta arriba, haciendo esquina recta.', { al: 1, t: 'la altura' }],
            ['Esta figura es un paralelogramo: sus lados de enfrente son paralelos, nunca se cruzan.', { t: 'paralelogramo' }],
            ['El lado inclinado es más largo que la altura: no los confundas.', { t: 'lado inclinado ≠ altura', r: 'el signo ≠ dice «distinto»' }],
            ['El trapecio tiene dos lados paralelos de distinto largo, llamados bases.', { k: 2, t: 'trapecio', r: '' }],
            ['El rombo tiene cuatro lados iguales. Sus diagonales unen las puntas opuestas.', { k: 3, dg: 1, t: 'rombo y sus diagonales' }],
          ], 'Altura: la línea derecha desde la base. Paralelogramo, trapecio y rombo tienen sus propias medidas.'),
          xpHaz('fichas', 'Ponle su nombre a cada figura.', { alto: 184,
            fondo: K => K.p([[22, 79], [52, 34], [82, 79], [52, 124]], 'fn') + K.p([[134, 100], [222, 100], [198, 46], [158, 46]], 'fn') + K.p([[244, 100], [310, 100], [330, 46], [264, 46]], 'fn'),
            slots: [{ x: 52, y: 154, w: 90, h: 40 }, { x: 156, y: 154, w: 92, h: 40 }, { x: 272, y: 154, w: 128, h: 40 }],
            fichas: ['trapecio', 'paralelogramo', 'rombo', 'rectángulo'], meta: ['rombo', 'trapecio', 'paralelogramo'], pista: 'Mira cuáles lados miden igual y cuáles van paralelos.' },
            'Cuatro lados iguales: rombo. Dos bases de distinto largo: trapecio. Rectángulo inclinado: paralelogramo.')],
      ],
      previo: {
        'El círculo': [['Desde cero: radio, diámetro y π',
          xpMira('dibujo', 'Para hablar de **círculos** hacen falta cuatro palabras y un número muy famoso.', { dib: circulo, v: { r1: 0, d: 0, ci: 0, t: '', r: '' }, alto: 220 }, [
            ['En un círculo, todos los puntos del borde quedan a igual distancia del centro.', { t: 'el centro' }],
            ['Esa distancia es el radio, que se escribe r.', { r1: 1, t: 'el radio' }],
            ['De lado a lado, pasando por el centro, está el diámetro: mide dos radios.', { d: 1, t: 'diámetro = 2 radios' }],
            ['El borde del círculo se llama circunferencia.', { ci: 1, t: 'la circunferencia' }],
            ['π, que se lee «pi», es un número: el borde mide π diámetros, unos 3.14.', { t: 'π ≈ 3.14', r: '≈ quiere decir «aproximadamente»' }],
            ['8π quiere decir 8 por π. Muchas respuestas se dejan así, sin calcular.', { r: '8π = 8 · π' }],
          ], 'Radio: del centro al borde. Diámetro: dos radios. π: cuántos diámetros mide el borde.'),
          cas('Completa estas medidas de círculos.', [['diámetro si el radio es 11', '22'], ['radio si el diámetro es 30', '15']], ['22', '15', '60', '5.5', '11π'],
            'El diámetro está hecho de dos radios.', '$2 \\cdot 11 = 22$ y $30 \\div 2 = 15$.')]],
      },
      luego: {
        'Base por altura': [
          ['Paso a paso: igualar dos áreas',
            xpMira('dibujo', 'Un problema típico: que dos figuras **distintas** ocupen lo mismo.', { dib: igualar, v: { tri: 0, a: '', h: '?', t: '', r: '' }, alto: 238 }, [
              ['Un rectángulo mide 12 por 5: ocupa 60 cuadritos.', { a: '60', t: 'el rectángulo' }],
              ['Queremos un triángulo de base 15 con la misma área. ¿Qué altura necesita?', { tri: 1, t: '¿qué altura?' }],
              ['El triángulo vale base por altura, partido en dos.', { r: '15 · altura ÷ 2 = 60' }],
              ['Entonces base por altura debe dar el doble: 120.', { r: '15 · altura = 120' }],
              ['120 entre 15 son 8: esa es la altura.', { h: '8', r: '120 ÷ 15 = 8' }],
              ['Comprueba: 15 por 8 son 120, y la mitad es 60.', { r: '15 · 8 ÷ 2 = 60' }],
            ], 'Calcula el área conocida y deshaz la fórmula de la otra: para el triángulo, duplica y divide.'),
            cas('Un triángulo de **base 24** debe ocupar lo mismo que un rectángulo de **9 por 8**.', [['área del rectángulo', '72'], ['altura del triángulo', '6']], ['72', '6', '3', '144', '24'],
              'El triángulo vale la mitad de base por altura: piensa en el doble del área.', '$9 \\cdot 8 = 72$ y $2 \\cdot 72 \\div 24 = 6$.')],
          ['Desde cero: Pitágoras en un minuto',
            xpMira('dibujo', 'El siguiente reto necesita una regla de los triángulos con **esquina recta**.', { dib: pit, v: { h: 0, f: 0, t: '', r: '' }, alto: 210 }, [
              ['Un triángulo rectángulo tiene una esquina de 90°, como la de una hoja.', { t: 'esquina recta' }],
              ['El lado frente a ella es la hipotenusa. Los otros dos son los catetos.', { h: 1, t: 'catetos e hipotenusa' }],
              ['Pitágoras: cateto al cuadrado más cateto al cuadrado da hipotenusa al cuadrado.', { r: '5 · 5 + 12 · 12 = 13 · 13' }],
              ['5² es 5 por 5, 25. Y 25 más 144 dan 169, que es 13 por 13.', { r: '25 + 144 = 169' }],
              ['Si falta un cateto, se resta: 169 menos 25 son 144.', { f: 1, t: 'falta un cateto', r: '169 − 25 = 144' }],
              ['El número que por sí mismo da 144 es 12: es la raíz cuadrada, √144.', { r: '√144 = 12' }],
            ], 'Para un cateto: hipotenusa al cuadrado menos el otro al cuadrado, y raíz cuadrada.'),
            cas('La hipotenusa mide **17** y un cateto, **8**.', [['$17^2 - 8^2$', '225'], ['el otro cateto', '15']], ['225', '15', '9', '25', '289'],
              'Resta los dos cuadrados y busca qué número por sí mismo da eso.', '$289 - 64 = 225$ y $\\sqrt{225} = 15$.')],
          ['Paso a paso: el marco que se inclina',
            xpMira('dibujo', 'Un marco de varillas se **acuesta**: los lados no cambian, pero el área sí.', { dib: marco, v: { h: 13, al: 0, num: 0, co: 0, t: '', r: '' }, alto: 238 }, [
              ['Un marco de varillas de 15 y 13 está derecho: encierra 15 por 13.', { t: 'derecho: 15 · 13 = 195' }],
              ['Al inclinarlo baja la altura, así que encierra menos área.', { h: 9, al: 1, t: 'inclinado: menos altura' }],
              ['Queremos área 75. Es base por altura: 15 por la altura.', { t: 'meta: área 75', r: '15 · altura = 75' }],
              ['75 entre 15 son 5: la altura debe ser 5.', { h: 5, num: 1, r: '75 ÷ 15 = 5' }],
              ['La varilla de 13 es una hipotenusa: la punta se corrió 169 menos 25, 144.', { r: '13² − 5² = 144' }],
              ['La raíz de 144 es 12: ese es el corrimiento.', { co: 1, r: '√144 = 12' }],
            ], 'Área entre base da la altura; con la varilla y la altura, Pitágoras da el corrimiento.'),
            cas('Un marco de varillas de **30** y **25** se inclina hasta encerrar un área de **210**, con la de 30 como base.', [['altura', '7'], ['cuánto se corrió', '24']], ['7', '24', '18', '8', '32'],
              'La altura sale del área; después la varilla inclinada es la hipotenusa.', '$210 \\div 30 = 7$ y $\\sqrt{25^2 - 7^2} = 24$.')],
        ],
        'El rombo: media caja': [['Paso a paso: la diagonal que falta',
          xpMira('dibujo', 'Nos dan el área del rombo y una diagonal. Hay que **devolverse**.', { dib: rombo, v: { caja: 0, d: 0, t: '', r: '' }, alto: 212 }, [
            ['Una diagonal mide 6 y el rombo debe ocupar 33. ¿Cuánto mide la otra?', { t: 'área 33' }],
            ['El rombo es la mitad de su caja: diagonal por diagonal, entre dos.', { caja: 1, r: '6 · otra ÷ 2 = 33' }],
            ['La caja entera debe ocupar el doble: 66.', { t: 'la caja: el doble', r: '6 · otra = 66' }],
            ['66 entre 6 son 11: la otra diagonal mide 11.', { d: 1, r: '66 ÷ 6 = 11' }],
            ['Comprueba: 11 por 6 son 66, y la mitad es 33.', { r: '11 · 6 ÷ 2 = 33' }],
          ], 'Duplica el área del rombo y divide entre la diagonal que conoces.'),
          cas('Una diagonal mide **10** y el rombo ocupa **65**.', [['área de la caja', '130'], ['la otra diagonal', '13']], ['130', '13', '6.5', '55', '32.5'],
            'La caja es el doble del rombo; después divide entre la diagonal conocida.', '$2 \\cdot 65 = 130$ y $130 \\div 10 = 13$.')]],
        'El trapecio: dos juntos': [['Paso a paso: trapecio y rectángulo',
          xpMira('dibujo', 'Un trapecio ocupa lo mismo que un **rectángulo** de base intermedia.', { dib: gemelo, v: { rec: 0, base: 0, t: '', r: '' }, alto: 186 }, [
            ['Un trapecio de bases 13 y 7, con altura 4.', { t: 'bases 13 y 7' }],
            ['El promedio de dos números es su suma partida en dos.', { t: 'promedio de las bases' }],
            ['13 más 7 son 20, y la mitad es 10.', { r: '13 + 7 = 20 y 20 ÷ 2 = 10' }],
            ['Un rectángulo de base 10 y la misma altura ocupa lo mismo.', { rec: 1, base: 1, r: '10 · 4 = 40' }],
            ['Lo que le sobra al trapecio por abajo es lo que le falta por arriba.', { t: 'sobra abajo, falta arriba' }],
            ['El paréntesis dice qué se hace primero: aquí, la suma.', { r: '(13 + 7) · 4 ÷ 2 = 40' }],
          ], 'Trapecio: promedio de las bases por la altura.'),
          cas('Un trapecio tiene bases **14** y **8** y altura **5**.', [['base del rectángulo igual', '11'], ['área', '55']], ['11', '55', '22', '110', '6'],
            'Primero la base que queda en el medio; después base por altura.', '$(14 + 8) \\div 2 = 11$ y $11 \\cdot 5 = 55$.')]],
        'El círculo': [
          ['Paso a paso: del área al radio',
            xpMira('dibujo', 'Ahora nos dan el **área** de un círculo y piden su radio.', { dib: fuente, v: { r1: 0, t: '', r: '' }, alto: 218 }, [
              ['Una fuente redonda ocupa 81π metros cuadrados. ¿Cuál es su radio?', { t: 'una fuente' }],
              ['El área es π por radio por radio. Entonces radio por radio es 81.', { r: 'π · r · r = 81π' }],
              ['El número que por sí mismo da 81 es 9.', { r1: 1, r: 'r = √81 = 9' }],
              ['Cuidado: no se parte 81 entre 2. Eso mezclaría área con borde.', { t: 'raíz, no mitad' }],
              ['Si el dato fuera el borde, 18π, sería 2 por r: otra vez r igual a 9.', { t: 'con el borde se divide', r: '2 · r = 18' }],
            ], 'Con el área: quita π y saca raíz. Con el borde: quita π y divide entre 2.'),
            cas('Dos círculos. Halla cada radio.', [['radio, si el área es 121π', '11'], ['radio, si el borde es 30π', '15']], ['11', '15', '60.5', '30', '121'],
              'Mira si el dato es área o borde: cada uno se deshace distinto.', '$\\sqrt{121} = 11$ y $30 \\div 2 = 15$.')],
          ['Paso a paso: la rueda que avanza',
            xpMira('dibujo', 'Cuando una **rueda** da una vuelta completa, avanza exactamente el largo de su borde.', { dib: rueda, v: { n: 0, t: '', r: '' }, alto: 190 }, [
              ['Al dar una vuelta, la rueda deja marcado todo su borde en el piso.', { n: 1, t: 'una vuelta = un borde' }],
              ['Ese largo es 2 por π por el radio, o π por el diámetro.', { t: 'borde = 2 · π · r' }],
              ['Con radio 1, cada vuelta avanza 2π.', { n: 2, r: '2 vueltas: 4π' }],
              ['Para avanzar 10π, ¿cuántas veces cabe 2π en 10π?', { n: 5, t: 'meta: 10π', r: '10π ÷ 2π = 5' }],
              ['Si te dan el diámetro, no lo dupliques: con diámetro 6, cada vuelta es 6π.', { t: 'diámetro 6: 6π por vuelta' }],
            ], 'Vueltas = distancia ÷ borde de la rueda; con el radio, el borde es 2 · π · r.'),
            cas('Una rueda de **radio 6** debe avanzar **84π**.', [['avance de una vuelta', '12π'], ['número de vueltas', '7']], ['12π', '7', '14', '6π', '24π'],
              'Primero cuánto mide el borde; después cuántas veces cabe en la distancia.', '$2 \\cdot 6 = 12$, así que una vuelta es $12\\pi$ y $84\\pi \\div 12\\pi = 7$.')],
        ],
        'El sector: una tajada': [['Paso a paso: del arco al ángulo',
          xpMira('dibujo', 'El **arco** es el borde curvo del sector. Con él se sabe cuánto abre la tajada.', { dib: sector, v: { arco: 0, ang: 0, sab: 0, todo: 0, t: '', r: '' }, alto: 224 }, [
            ['Un sector de radio 18 tiene un arco de 4π. ¿Cuántos grados abre?', { arco: 1, ang: 1, t: 'radio 18, arco 4π' }],
            ['El borde del círculo entero es 2 por π por 18: 36π.', { todo: 1, r: '2 · π · 18 = 36π' }],
            ['El arco son 4 de esas 36 partes.', { r: '4π de 36π' }],
            ['4 de 36 es la novena parte de la vuelta, que se escribe 1/9.', { r: '4 ÷ 36 = 1/9' }],
            ['La novena parte de 360° son 40°.', { sab: 1, r: '360 ÷ 9 = 40' }],
            ['Orden: borde entero, qué fracción es el arco y esa fracción de 360°.', { t: 'tres pasos' }],
          ], 'Divide el arco entre el borde entero y toma esa fracción de 360°.'),
          cas('Un sector de **radio 6** tiene un arco de **4π**.', [['borde entero', '12π'], ['ángulo', '120°']], ['12π', '120°', '36π', '90°', '60°'],
            'Compara el arco con el borde de todo el círculo.', 'El borde es $12\\pi$; $4\\pi$ es un tercio, y $360 \\div 3 = 120$.')]],
        'Por el borde': [
          ['Paso a paso: bordes con curvas',
            xpMira('dibujo', 'En una figura mixta, camina el borde **tramo por tramo**: rectos por un lado, curvas por otro.', { dib: mesa, v: { rec: 0, cur: 0, t: '', r: '' }, alto: 202 }, [
              ['Una mesa: rectángulo de 9 por 4 con medio círculo pegado a la derecha.', { t: 'la mesa' }],
              ['Rectos de afuera: 9 arriba, 4 a la izquierda y 9 abajo, que son 22.', { rec: 1, r: '9 + 4 + 9 = 22' }],
              ['El lado derecho del rectángulo quedó adentro, tapado: no se cuenta.', { t: 'lo de adentro no es borde' }],
              ['El medio círculo, o semicírculo, tiene diámetro 4. Su curva es la mitad de 4π: 2π.', { cur: 1, r: '4π ÷ 2 = 2π' }],
              ['El borde mide 22 más 2π. Se dejan sumados: uno lleva π y el otro no.', { t: 'borde total', r: '22 + 2π' }],
            ], 'Suma solo lo que está por fuera; media circunferencia es π por el diámetro, entre 2.'),
            cas('Un rectángulo de **11 de ancho y 10 de alto** lleva medio círculo pegado a la **izquierda**.', [['tramos rectos de afuera', '32'], ['la curva', '5π']], ['32', '5π', '42', '10π', '36'],
              'El lado donde va pegado el medio círculo no se camina; la curva es media vuelta.', '$11 + 11 + 10 = 32$ y $10\\pi \\div 2 = 5\\pi$.')],
          ['Paso a paso: varias curvas',
            xpMira('dibujo', 'Con **varias curvas** conviene agruparlas. Y a veces piden usar π como 3.', { dib: tresC, v: { c1: 0, t: '', r: '' }, alto: 220 }, [
              ['Un cuadrado de lado 4 con medio círculo en tres de sus lados.', { t: 'cuadrado con tres curvas' }],
              ['Por fuera queda un solo lado recto, el de abajo: 4.', { t: 'recto: 4', r: '' }],
              ['Cada curva es la mitad de 4π, o sea 2π.', { c1: 1, r: '4π ÷ 2 = 2π' }],
              ['Dos medias hacen un círculo entero. Las tres suman 6π.', { t: 'las tres curvas', r: '3 · 2π = 6π' }],
              ['Si piden π ≈ 3, o sea que π vale cerca de 3, entonces 6π son unos 18.', { r: '6 · 3 = 18' }],
              ['El borde entero mide unos 4 más 18: 22.', { t: 'borde', r: '4 + 18 = 22' }],
            ], 'Agrupa las medias circunferencias, suma los rectos de afuera y reemplaza π al final.'),
            cas('Un cuadrado de **lado 6** tiene medio círculo en **cada uno** de sus cuatro lados.', [['borde escrito con π', '12π'], ['borde con π ≈ 3', '36']], ['12π', '36', '24π', '72', '18'],
              'Junta las medias de dos en dos. ¿Queda algún tramo recto por fuera?', 'Son 2 círculos de diámetro 6: $2 \\cdot 6\\pi = 12\\pi$, unos $12 \\cdot 3 = 36$.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes de los retos finales, los **cinco errores** de áreas y bordes.', { dib: err4, v: { f1: 0, f2: 0, f3: 0, f4: 0, f5: 0, t: '' }, alto: 228 }, [
              ['Error 1: usar el diámetro como si fuera radio, o al revés. Léelo dos veces.', { f1: 1 }],
              ['Error 2: tomar el lado inclinado como altura. La altura es la línea derecha.', { f2: 1 }],
              ['Error 3: sumar al borde un lado que quedó por dentro de la figura.', { f3: 1 }],
              ['Error 4: comparar un sector con media vuelta. El círculo entero son 360°.', { f4: 1 }],
              ['Error 5: olvidar la mitad en el triángulo, el rombo y el trapecio.', { f5: 1 }],
            ], 'Radio o diámetro, altura derecha, solo borde de afuera, 360° y las mitades.'),
            cas('Un sector de **radio 10** abre **72°**.', [['área del círculo entero', '100π'], ['área del sector', '20π']], ['100π', '20π', '40π', '50π', '20'],
              'Mira qué fracción de la vuelta completa es el ángulo.', '$72 \\div 360 = \\tfrac15$ y $100\\pi \\div 5 = 20\\pi$.')],
        ],
      },
      practica: {
        'Paso a paso: igualar dos áreas': ['misma-area'],
        'Paso a paso: el marco que se inclina': ['inclina-marco'],
        'Paso a paso: la diagonal que falta': ['rombo-diagonales'],
        'Paso a paso: trapecio y rectángulo': ['trapecio-gemelo'],
        'Paso a paso: del área al radio': ['radio-area'],
        'Paso a paso: la rueda que avanza': ['rueda-lanza'],
        'Paso a paso: del arco al ángulo': ['arco-justo'],
        'Paso a paso: bordes con curvas': ['borde-mixto'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Área y borde, base y altura, rombo, trapecio, círculos, sectores y figuras mixtas.',
    });
  }

  // ================================================================================================ pu-ge-5 · sombreado
  {
    const sombreado = (v, K) => {
      const x = 65, y = 36, u = 30;
      let h = tit(v, K) + K.r(x, y, 7 * u, 4 * u, v.so > 0.5 ? 'fa' : 'fn', 0) + K.f(v.hu, K.r(x + 2 * u, y + u, 2 * u, 2 * u, 'fz', 0)) + malla(K, x, y, 7, 4, u);
      return h + K.t(170, 174, '7', 's') + K.t(53, 101, '4', 's') + pie(v, K, 204);
    };
    // El mismo triángulo con su copia girada (paralelogramo de base 10 y altura 3, a 15 px).
    const trianguloDoble = (v, K) => {
      const p = N(v.p);
      let h = tit(v, K);
      if (p === 1) h += K.c(170, 100, 64, 'fa') + K.c(170, 100, 4, 'fk') + K.l(170, 100, 234, 100, 'lf gr') + K.t(202, 92, '4', 'b tf');
      if (p === 2) h += K.f(v.dos, K.p([[210, 142], [270, 97], [120, 97]], 'fn')) + K.p([[60, 142], [210, 142], [120, 97]], 'fa') + K.l(120, 97, 120, 142, 'lf d') + K.t(135, 162, '10', 's') + K.t(128, 128, '3', 's tf', 'start');
      return h + pie(v, K, 196);
    };
    // Lámina de 11 × 6 a la que se le quita un cuadrado.
    const lamina = (v, K) => {
      const x = 40, y = 26, u = 19;
      return tit(v, K) + K.r(x, y, 13 * u, 8 * u, 'fa', 0) + K.f(v.hu, K.r(x + 3 * u, y + u, 6 * u, 6 * u, 'fz', 0)) + malla(K, x, y, 13, 8, u)
        + K.t(x + 6.5 * u, y + 8 * u + 17, '13', 's') + K.t(x - 8, y + 4 * u + 5, '8', 's', 'end') + K.f(v.lado, K.t(x + 6 * u, y + 4 * u + 5, '6 · 6', 'b')) + pie(v, K, 222);
    };
    const anillo = (v, K) => {
      const C = [170, 114];
      return tit(v, K) + K.c(...C, 85, 'fa') + K.f(v.hu, K.c(...C, 51, 'fz')) + K.c(...C, 4, 'fk') + K.l(...C, ...K.at(...C, 85, 20), 'lf gr') + K.t(238, 76, '10', 'b tf')
        + K.f(v.rr, K.l(...C, ...K.at(...C, 51, 150), 'lg gr') + K.t(140, 86, '6', 'b tg')) + pie(v, K, 224);
    };
    // Foto de 5 × 3 con un marco de ancho a.
    const anden = (v, K) => {
      const u = 22, cx = 170, cy = 108, w = (5 + 2 * v.a) * u, h = (3 + 2 * v.a) * u;
      return tit(v, K) + K.r(cx - w / 2, cy - h / 2, w, h, 'fg', 0) + K.r(cx - 55, cy - 33, 110, 66, 'fo', 0) + K.t(cx, cy + 5, '5 × 3', 'b') + K.f(v.med, K.t(cx, cy - h / 2 + 17, '9', 's') + K.t(cx - w / 2 + 12, cy + 5, '7', 's')) + pie(v, K, 212);
    };
    // Base parada de 4: el vértice a 7 cuadros.
    const parada = (v, K) => {
      const x = 42, y = 36, u = 26, B = x + u, V = [B + 7 * u, y + v.y * u];
      return tit(v, K) + malla(K, x, y, 10, 6, u) + K.p([[B, y + u], [B, y + 5 * u], V], 'fa') + K.l(B, y + u, B, y + 5 * u, 'lg gr') + K.t(B - 8, y + 3 * u + 5, '4', 'b tg', 'end')
        + K.f(v.al, K.l(B, V[1], V[0], V[1], 'lf d') + K.t(B + 3.5 * u, V[1] - 6, v.num > 0.5 ? '7' : '?', 'b tf')) + K.c(...V, 5, 'fk') + pie(v, K, 214);
    };
    // El triángulo torcido en una caja de 9 × 6: A(0, 4), B(9, 0), C(5, 6).
    const caja = (v, K) => {
      const u = 26, Q = (x, y) => [53 + x * u, 190 - y * u], A = Q(0, 4), B = Q(9, 0), C = Q(5, 6);
      return tit(v, K) + malla(K, 53, 34, 9, 6, u) + K.f(v.a, K.p([Q(0, 0), B, A], 'fg') + K.t(Q(1.4, 0.9)[0], Q(1.4, 0.9)[1], v.na > 0.5 ? '18' : 'a', 'b'))
        + K.f(v.b, K.p([B, Q(9, 6), C], 'ff') + K.t(Q(7.8, 4.4)[0], Q(7.8, 4.4)[1], v.nb > 0.5 ? '12' : 'b', 'b'))
        + K.f(v.c, K.p([C, Q(0, 6), A], 'fo') + K.t(Q(1.4, 5)[0], Q(1.4, 5)[1], v.nc > 0.5 ? '5' : 'c', 'b'))
        + K.p([A, B, C], 'fa') + K.t(Q(4.8, 2.9)[0], Q(4.8, 2.9)[1], v.nt > 0.5 ? '19' : 'T', 'b ta') + pie(v, K, 214);
    };
    // Letrero: rectángulo de 8 × 4 y punta de altura 5.
    const casa = (v, K) => {
      const u = 17, x = 102, y = 196, p = y - 4 * u, V = [x + v.x * u, p - 5 * u];
      return tit(v, K) + K.r(x, p, 8 * u, 4 * u, 'fg', 0) + K.f(v.te, K.p([[x, p], [x + 8 * u, p], V], 'fa') + K.l(V[0], V[1], V[0], p, 'lf d')) + K.t(x + 4 * u, y + 17, '8', 's') + K.t(x - 8, y - 2 * u + 5, '4', 's', 'end')
        + K.f(v.a1, K.t(x + 4 * u, y - 2 * u + 5, '32', 'b')) + K.f(v.a2, K.t(x + 8 * u + 12, p - 2.5 * u, v.num > 0.5 ? 'altura 5' : 'altura ?', 's tf', 'start')) + pie(v, K, 234);
    };
    // Bandera de 7 × 4 con una onda que falta a la izquierda y sobra a la derecha.
    const bandera = (v, K) => {
      const u = 30, x = 45, y = 40, W = 7 * u, H = 4 * u, r = H / 2, d = W * v.mueve;
      return tit(v, K) + curva(`M${x} ${y} H${x + W} V${y + H} H${x} A${r} ${r} 0 0 0 ${x} ${y} Z`, 'xf fa') + curva(`M${XPK.n(x + W - d)} ${y} a${r} ${r} 0 0 1 0 ${H} Z`, 'xf fg')
        + K.t(x + W / 2, y + H + 18, '7', 's') + K.t(x - 8, y + r + 5, '4', 's', 'end') + pie(v, K, 206);
    };
    // Tres figuras con piezas quitadas, a 18 px.
    const quitar = (v, K) => {
      const p = N(v.p), u = 16;
      let h = tit(v, K);
      if (p === 1) h += K.r(94, 36, 9 * u, 9 * u, 'fa', 0) + K.r(94 + 2 * u, 36 + 3 * u, 5 * u, 2 * u, 'fz', 0) + K.t(94 + 4.5 * u, 36 + 9 * u + 17, '9', 's') + K.t(86, 117, '9', 's', 'end') + K.t(94 + 4.5 * u, 36 + 4 * u + 5, '5 × 2', 's');
      if (p === 2) { const X = x => 68 + x * 20, Y = y => 180 - y * 20; h += K.p([[X(0), Y(0)], [X(10), Y(0)], [X(5), Y(6)]], 'fa') + K.r(X(4), Y(2.5), 40, 40, 'fz', 0) + K.t(X(5), Y(0) + 17, '10', 's') + K.l(X(5), Y(6), X(5), Y(2.5), 'lf d') + K.t(X(5) + 8, Y(4), '6', 's tf', 'start') + K.t(X(5), Y(1.5) + 5, '2×2', 's'); }
      if (p === 3) { const X = x => 60 + x * 20, Y = y => 170 - y * 20; h += K.r(X(0), Y(6), 220, 120, 'fn', 0) + K.p([[X(3), Y(0)], [X(8), Y(0)], [X(11), Y(6)], [X(0), Y(6)]], 'fa') + K.t(X(5.5), Y(6) - 8, '11', 's') + K.t(X(0) - 8, Y(3) + 5, '6', 's', 'end') + K.t(X(1.5), Y(0) + 17, '3', 's') + K.t(X(9.5), Y(0) + 17, '3', 's'); }
      return h + pie(v, K, 222);
    };
    // Cuadrícula con coordenadas.
    const coord = (v, K) => {
      const u = 24, X = x => 40 + x * u, Y = y => 196 - y * u;
      let h = tit(v, K) + malla(K, 40, 28, 12, 7, u);
      for (let i = 0; i <= 12; i += 1) h += K.t(X(i), 213, i, 's tm');
      for (let j = 1; j <= 7; j++) h += K.t(30, Y(j) + 4, j, 's tm', 'end');
      h += K.f(v.tri, K.p([[X(2), Y(2)], [X(11), Y(2)], [X(5), Y(6)]], 'fa'));
      h += K.f(v.p1, K.c(X(2), Y(2), 5, 'fk')) + K.f(v.p2, K.c(X(11), Y(2), 5, 'fk')) + K.f(v.p3, K.c(X(5), Y(6), 5, 'fk') + K.t(X(5) + 10, Y(6) - 4, '(5, 6)', 's', 'start'));
      h += K.f(v.al, K.l(X(5), Y(2), X(5), Y(6), 'lf d')) + K.f(v.ba, K.l(X(2), Y(2), X(11), Y(2), 'lg gr'));
      return h + pie(v, K, 234);
    };
    // Cuadrado de diagonal 8 dentro de su caja.
    const diag = (v, K) => {
      const u = 19, x = 94, y = 40, c = [x + 4 * u, y + 4 * u], D = [[x, c[1]], [c[0], y], [x + 8 * u, c[1]], [c[0], y + 8 * u]];
      return tit(v, K) + K.f(v.circ, K.c(...c, 4 * u, 'fn')) + K.f(v.caja, K.r(x, y, 8 * u, 8 * u, 'fc', 0)) + K.p(D, 'fa') + K.l(x, c[1], x + 8 * u, c[1], 'lf d') + K.t(c[0], c[1] - 8, '8', 'b tf') + pie(v, K, 214);
    };
    const err5 = errores([['triángulo sin mitad', 'base · altura ÷ 2'], ['quitar una sola pieza', 'quitar todas'], ['altura: lado torcido', 'altura en esquina recta'], ['diagonal como lado', 'caja y la mitad']]);

    xpDetalla('pu-ge-5', {
      antes: [
        ['Desde cero: lo pintado',
          xpMira('dibujo', 'Empecemos desde cero: ¿qué quiere decir hallar un **área sombreada**?', { dib: sombreado, v: { so: 0, hu: 0, t: '', r: '' }, alto: 210 }, [
            ['El área de una figura es cuántos cuadritos caben dentro de ella.', { t: 'área: cuadritos' }],
            ['En un rectángulo se cuenta rápido: base por altura. 7 por 4 son 28.', { so: 1, r: '7 · 4 = 28' }],
            ['El punto · quiere decir «por». Sombreado quiere decir pintado.', { t: 'sombreado: pintado' }],
            ['Si se recorta un hueco, esos cuadritos ya no cuentan.', { hu: 1, t: 'el hueco no cuenta', r: 'hueco: 2 · 2 = 4' }],
            ['Pintado y hueco juntos forman la figura entera.', { r: '28 − 4 = 24 pintados' }],
          ], 'Sombreado: lo pintado. Es la figura entera menos lo que está en blanco.'),
          cas('Una lámina de **12 por 5** tiene un hueco de **14** cuadros.', [['lámina entera', '60'], ['parte pintada', '46']], ['60', '46', '74', '34', '17'],
            'Primero la figura entera; después quita lo que no está pintado.', '$12 \\cdot 5 = 60$ y $60 - 14 = 46$.')],
        ['Desde cero: círculo y triángulo',
          xpMira('dibujo', 'Dos figuras que aparecen a cada rato: el **círculo** y el **triángulo**.', { dib: trianguloDoble, v: { p: 1, dos: 0, t: 'el círculo', r: '' }, alto: 202 }, [
            ['En un círculo, el radio va del centro al borde. Aquí mide 4.', { p: 1 }],
            ['Su área es π por radio por radio, donde π es un número cercano a 3.14.', { r: 'π · r · r' }],
            ['Con radio 4 son π por 16, que se escribe 16π.', { r: 'π · 4 · 4 = 16π' }],
            ['En un triángulo, la altura va derecha desde la base hasta la punta de enfrente.', { p: 2, t: 'base 10 y altura 3', r: '' }],
            ['Con una copia girada se forma un paralelogramo, un rectángulo inclinado, de 10 por 3.', { dos: 1, t: 'dos triángulos iguales', r: '10 · 3 = 30' }],
            ['El triángulo es la mitad: base por altura entre dos, o sea 15.', { dos: 0, t: 'la mitad', r: '10 · 3 ÷ 2 = 15' }],
          ], 'Círculo: π por radio por radio. Triángulo: base por altura entre dos.'),
          cas('Dos áreas.', [['círculo de radio 9', '81π'], ['triángulo: base 12, altura 7', '42']], ['81π', '42', '18π', '84', '19'],
            'En el círculo el radio va dos veces; en el triángulo no olvides la mitad.', '$\\pi \\cdot 9 \\cdot 9 = 81\\pi$ y $12 \\cdot 7 \\div 2 = 42$.')],
      ],
      previo: {
        'Triángulos en la cuadrícula': [['Paso a paso: la base parada',
          xpMira('dibujo', 'Un triángulo puede estar de lado. La **base** puede ir parada, y la altura, acostada.', { dib: parada, v: { y: 3, al: 0, num: 0, t: '', r: '' }, alto: 220 }, [
            ['Aquí la base está parada sobre una línea vertical y mide 4 cuadros.', { t: 'base parada: 4' }],
            ['La altura se mide en esquina recta con la base: ahora va de lado.', { al: 1, t: 'altura acostada' }],
            ['Es la distancia horizontal desde la punta hasta la línea de la base.', { t: 'de la punta a la base' }],
            ['Para un área de 14, base por altura debe dar 28: la altura es 7.', { num: 1, r: '4 · 7 ÷ 2 = 14' }],
            ['Si la punta sube o baja, esa distancia no cambia, ni el área.', { y: 1, t: 'subir no cambia', r: 'sigue en 14' }],
            ['Y si baja, tampoco cambia: solo alejarla de la base cambia el área.', { y: 5, t: 'bajar tampoco' }],
          ], 'La altura es la distancia en esquina recta de la punta a la línea de la base, esté como esté.'),
          cas('Dos triángulos con la **base parada**. La distancia se mide desde la punta hasta la línea de la base.', [['área: base 12, distancia 6', '36'], ['distancia: base 10, área 45', '9']], ['36', '9', '72', '4.5', '18'],
            'En uno aplica la fórmula; en el otro devuélvete: duplica el área y divide.', '$12 \\cdot 6 \\div 2 = 36$ y $2 \\cdot 45 \\div 10 = 9$.')]],
      },
      luego: {
        'La grande menos lo que falta': [
          ['Paso a paso: el hueco cuadrado',
            xpMira('dibujo', 'Ahora al revés: sabemos lo que **queda** y buscamos el tamaño del hueco.', { dib: lamina, v: { hu: 0, lado: 0, t: '', r: '' }, alto: 228 }, [
              ['A una lámina de 13 por 8 se le quita un cuadrado y quedan 68 cuadros.', { t: 'quedan 68' }],
              ['La lámina entera son 13 por 8: 104.', { r: '13 · 8 = 104' }],
              ['Lo que se fue es la diferencia: 104 menos 68, o sea 36.', { r: '104 − 68 = 36' }],
              ['Un cuadrado de área 36 tiene lado 6, porque 6 por 6 son 36.', { hu: 1, lado: 1, r: '6 · 6 = 36' }],
              ['Ese signo √ es la raíz cuadrada: busca el lado a partir del área.', { t: '√ : del área al lado', r: '√36 = 6' }],
              ['Comprueba: 104 menos 36 son 68.', { r: '104 − 36 = 68' }],
            ], 'Hueco = entera menos lo que queda; si es cuadrado, su lado es la raíz de esa área.'),
            cas('A una lámina de **10 por 9** se le abre un hueco rectangular de **7** de ancho y quedan **55** cuadros.', [['cuadros que se quitaron', '35'], ['alto del hueco', '5']], ['35', '5', '55', '145', '7'],
              'Mira cuántos cuadros faltan en la lámina; ese es el rectángulo del hueco.', '$90 - 55 = 35$ y $35 \\div 7 = 5$.')],
          ['Paso a paso: el anillo',
            xpMira('dibujo', 'Un disco con un hueco redondo se llama **anillo**. Se resta igual: grande menos pequeño.', { dib: anillo, v: { hu: 0, rr: 0, t: '', r: '' }, alto: 230 }, [
              ['A un disco de radio 10 se le abre un hueco redondo en el centro.', { hu: 1, t: 'un anillo' }],
              ['El disco entero ocupa π por 10 por 10: 100π.', { r: 'π · 10 · 10 = 100π' }],
              ['Queremos que el anillo, lo pintado, valga 64π.', { t: 'anillo: 64π' }],
              ['El hueco es lo que falta: 100π menos 64π, que son 36π.', { r: '100π − 64π = 36π' }],
              ['Un círculo de área 36π tiene radio 6, porque 6 por 6 son 36.', { rr: 1, r: 'radio del hueco: 6' }],
              ['No se restan los radios: se restan las áreas.', { r: '10 − 6 no es el anillo' }],
            ], 'Área del hueco = disco entero menos anillo; su radio es la raíz del número que acompaña a π.'),
            cas('Un disco de **radio 8** debe quedar como anillo de área **39π**.', [['área del hueco', '25π'], ['radio del hueco', '5']], ['25π', '5', '31π', '103π', '12.5'],
              'Calcula el disco entero, quítale el anillo y busca el radio del círculo que sobra.', '$64\\pi - 39\\pi = 25\\pi$, de radio 5.')],
          ['Paso a paso: el andén parejo',
            xpMira('dibujo', 'Un **marco parejo** es una franja del mismo ancho alrededor de un rectángulo.', { dib: anden, v: { a: 0, med: 0, t: '', r: '' }, alto: 218 }, [
              ['Una foto de 5 por 3 va a llevar un marco de 2 de ancho por todo el borde.', { t: 'la foto' }],
              ['El marco suma 2 a cada costado: por fuera crece 4 a lo largo y 4 a lo ancho.', { a: 2, t: 'marco de ancho 2' }],
              ['Afuera mide 5 más 4, por 3 más 4: 9 por 7.', { med: 1, r: '9 · 7 = 63' }],
              ['El marco es lo de afuera menos la foto: 63 menos 15.', { t: 'afuera menos foto' }],
              ['Son 48 cuadros de marco. A esa franja también se le llama andén.', { r: '63 − 15 = 48' }],
              ['Si te dan el área del marco, súmale la foto y busca qué ancho produce ese total.', { t: 'al revés: suma la foto' }],
            ], 'Por fuera, cada medida crece dos anchos; la franja es el rectángulo grande menos el de adentro.'),
            cas('Un espejo de **4 por 2** tiene un marco parejo que ocupa **216** cuadros.', [['área de afuera', '224'], ['ancho del marco', '6']], ['224', '6', '208', '12', '8'],
              'Suma espejo y marco; luego prueba anchos: cada medida crece dos anchos.', '$216 + 8 = 224 = 16 \\cdot 14$, que corresponde a un ancho de 6.')],
        ],
        'Triángulos en la cuadrícula': [
          ['Paso a paso: la caja torcida',
            xpMira('dibujo', 'Vamos despacio con otro triángulo torcido: **caja menos esquinas**.', { dib: caja, v: { a: 0, b: 0, c: 0, na: 0, nb: 0, nc: 0, nt: 0, t: '', r: '' }, alto: 220 }, [
              ['El triángulo T toca los bordes de una caja de 9 por 6.', { t: 'caja de 9 por 6' }],
              ['Esquina a: sus lados rectos, los catetos, miden 9 y 4. Su área: 18.', { a: 1, na: 1, r: '9 · 4 ÷ 2 = 18' }],
              ['Esquina b: catetos de 4 y 6. Su área es 12.', { b: 1, nb: 1, r: '4 · 6 ÷ 2 = 12' }],
              ['Esquina c: catetos de 5 y 2. Su área es 5.', { c: 1, nc: 1, r: '5 · 2 ÷ 2 = 5' }],
              ['Las tres esquinas suman 18 más 12 más 5: 35.', { r: '18 + 12 + 5 = 35' }],
              ['T es la caja menos las esquinas: 54 menos 35, que son 19.', { nt: 1, r: '54 − 35 = 19' }],
            ], 'Cada esquina es medio rectángulo; resta las tres al área de la caja.'),
            xpHaz('fichas', 'Caja de **9 por 8**. Pon el área de cada esquina y la del triángulo T.', {
              fondo: K => { const u = 22, Q = (x, y) => [14 + x * u, 190 - y * u], A = Q(0, 2), B = Q(9, 0), C = Q(5, 8);
                return malla(K, 14, 14, 9, 8, u) + K.p([Q(0, 0), B, A], 'fg') + K.p([B, Q(9, 8), C], 'ff') + K.p([C, Q(0, 8), A], 'fo') + K.p([A, B, C], 'fa')
                  + K.t(...Q(1.5, 0.45), 'a', 'b') + K.t(...Q(8, 5.6), 'b', 'b') + K.t(...Q(1.3, 6.4), 'c', 'b') + K.t(...Q(4.8, 3.2), 'T', 'b ta')
                  + ['a', 'b', 'c', 'T'].map((l, i) => K.t(238, 36 + 48 * i, l, 'b')).join(''); },
              slots: [0, 1, 2, 3].map(i => ({ x: 290, y: 30 + 48 * i, w: 62, h: 36 })), alto: 200,
              fichas: ['40', '15', '32', '9', '18', '16'], meta: ['9', '16', '15', '32'], pista: 'Cuenta en la cuadrícula los dos catetos de cada esquina y toma la mitad.' },
              '$9$, $16$ y $15$ suman 40; $T = 72 - 40 = 32$.')],
          ['Paso a paso: figuras pegadas',
            xpMira('dibujo', 'Cuando dos figuras van **pegadas**, las áreas se suman. Y se puede ir al revés.', { dib: casa, v: { te: 0, a1: 0, a2: 0, num: 0, x: 3, t: '', r: '' }, alto: 240 }, [
              ['Un letrero es un rectángulo con un triángulo encima: su área es la suma.', { te: 1, t: 'dos piezas pegadas' }],
              ['El rectángulo mide 8 por 4: 32.', { a1: 1, r: '8 · 4 = 32' }],
              ['El letrero entero debe ocupar 52: al triángulo le tocan 20.', { a2: 1, t: 'letrero: 52', r: '52 − 32 = 20' }],
              ['En el triángulo, 8 por la altura, entre dos, debe dar 20.', { r: '8 · altura ÷ 2 = 20' }],
              ['8 por la altura son 40: la altura es 5.', { num: 1, r: '40 ÷ 8 = 5' }],
              ['La punta puede correrse a un lado: solo importa su altura.', { x: 7, t: 'la punta se corre', r: 'el área no cambia' }],
            ], 'Resta la parte conocida y deshaz la fórmula del triángulo: duplica y divide entre la base.'),
            cas('Un rectángulo de **10 por 3** lleva un triángulo encima y entre los dos ocupan **65**.', [['área del triángulo', '35'], ['altura del triángulo', '7']], ['35', '7', '3.5', '95', '14'],
              'Quita el rectángulo al total; el triángulo es la mitad de su base por su altura.', '$65 - 30 = 35$ y $2 \\cdot 35 \\div 10 = 7$.')],
        ],
        'Mover piezas': [
          ['Paso a paso: la bandera ondeada',
            xpMira('dibujo', 'Si lo que **falta** y lo que **sobra** son piezas idénticas, se compensan.', { dib: bandera, v: { mueve: 0, t: '', r: '' }, alto: 212 }, [
              ['Una bandera de 7 de largo y 4 de alto, con una onda en cada extremo.', { t: 'la bandera' }],
              ['A la izquierda le falta un medio círculo. A la derecha le sobra uno igual.', { t: 'falta uno, sobra otro' }],
              ['Llevamos la pieza que sobra hasta el hueco.', { mueve: 1, t: 'la movemos' }],
              ['Queda un rectángulo de 7 por 4: 28.', { r: '7 · 4 = 28' }],
              ['Como las dos piezas son iguales, ni siquiera hace falta usar π.', { r: 'área: 28' }],
            ], 'Una pieza que sobra y otra igual que falta se anulan: queda la figura sencilla.'),
            cas('Una franja de **12 por 5** gana un triángulo de área **6** a un lado y pierde otro igual al otro lado.', [['área final', '60'], ['área si solo perdiera uno', '54']], ['60', '54', '66', '48', '72'],
              'Mira qué le pasa a la cuenta cuando se suma y se resta lo mismo.', '$60 + 6 - 6 = 60$; si solo pierde, $60 - 6 = 54$.')],
          ['Repaso: quitar varias piezas',
            xpMira('dibujo', 'Tres casos y una sola idea: área de afuera **menos** todo lo que falta.', { dib: quitar, v: { p: 1, t: 'cuadrado con hueco', r: '' }, alto: 228 }, [
              ['Cuadrado de lado 9 con un hueco de 5 por 2: 81 menos 10.', { p: 1, r: '81 − 10 = 71' }],
              ['Un triángulo de base 10 y altura 6 vale 30.', { p: 2, t: 'triángulo con hueco', r: '10 · 6 ÷ 2 = 30' }],
              ['Con un hueco de 2 por 2 quedan 30 menos 4: 26.', { r: '30 − 4 = 26' }],
              ['Un rectángulo de 11 por 6 sin dos esquinas triangulares, de lados 3 y 6.', { p: 3, t: 'dos esquinas fuera', r: '11 · 6 = 66' }],
              ['Cada esquina vale 3 por 6 entre dos: 9. Son dos esquinas.', { r: '2 · 9 = 18' }],
              ['Quedan 66 menos 18, o sea 48.', { r: '66 − 18 = 48' }],
            ], 'Calcula la figura completa y resta cada pieza que falta, sin olvidar ninguna.'),
            cas('Tres figuras con piezas quitadas.', [['lado 7, hueco 2 por 6', '37'], ['triáng. 14 y 5, hueco 4 por 3', '23'], ['10 por 7 sin 2 triáng. de 4 y 3', '58']], ['37', '23', '58', '49', '64', '47'],
              'La primera es un cuadrado y la tercera pierde dos esquinas triangulares: resta todo lo que falta.', '$49 - 12 = 37$; $35 - 12 = 23$; $70 - 6 - 6 = 58$.')],
          ['Paso a paso: puntos con coordenadas',
            xpMira('dibujo', 'En una cuadrícula, cada punto tiene una **dirección**: dos números entre paréntesis.', { dib: coord, v: { p1: 0, p2: 0, p3: 0, tri: 0, al: 0, ba: 0, t: '', r: '' }, alto: 240 }, [
              ['El punto (5, 6) está 5 pasos a la derecha del cero y 6 hacia arriba.', { p3: 1, t: '(derecha, arriba)' }],
              ['Marcamos otros dos: (2, 2) y (11, 2).', { p1: 1, p2: 1, t: 'tres vértices' }],
              ['Uniendo los tres queda un triángulo.', { tri: 1 }],
              ['Los dos de abajo tienen la misma altura, 2: forman una base acostada de 9.', { ba: 1, r: 'base: 11 − 2 = 9' }],
              ['La altura va desde la base, en 2, hasta el vértice, en 6: mide 4.', { al: 1, r: 'altura: 6 − 2 = 4' }],
              ['El área es 9 por 4, entre dos: 18.', { r: '9 · 4 ÷ 2 = 18' }],
            ], 'Primer número: a la derecha. Segundo: hacia arriba. Restando coordenadas salen base y altura.'),
            cas('Triángulo con vértices **(1, 3)**, **(15, 3)** y **(6, 16)**.', [['base', '14'], ['altura', '13'], ['área', '91']], ['14', '13', '91', '16', '15', '182'],
              'Los dos puntos con el mismo segundo número forman la base.', '$15 - 1 = 14$, $16 - 3 = 13$ y $14 \\cdot 13 \\div 2 = 91$.')],
          ['Paso a paso: cuadrado por su diagonal',
            xpMira('dibujo', 'A veces de un cuadrado solo se conoce la **diagonal**, de punta a punta.', { dib: diag, v: { caja: 0, circ: 0, t: '', r: '' }, alto: 220 }, [
              ['Este cuadrado está girado. Su diagonal, de punta a punta, mide 8.', { t: 'diagonal: 8' }],
              ['La diagonal no es el lado: es más larga que él.', { t: 'diagonal ≠ lado' }],
              ['Lo metemos en una caja de lado 8, igual a la diagonal.', { caja: 1, t: 'caja de 8 por 8' }],
              ['Las cuatro esquinas que sobran juntan lo mismo que el cuadrado.', { t: 'la mitad es cuadrado' }],
              ['Entonces es la mitad de la caja: 8 por 8 entre dos, 32.', { r: '8 · 8 ÷ 2 = 32' }],
              ['Si sus puntas tocan la circunferencia, el borde de un círculo, la diagonal es su diámetro.', { caja: 0, circ: 1, t: 'dentro de un círculo', r: 'diámetro = diagonal' }],
            ], 'Área de un cuadrado desde su diagonal: diagonal por diagonal, entre dos.'),
            cas('Un cuadrado de **diagonal 14** está dentro de un círculo que toca sus cuatro puntas.', [['área del cuadrado', '98'], ['radio del círculo', '7']], ['98', '7', '196', '49', '28'],
              'Piensa en la caja de la diagonal. El diámetro cruza el círculo por el centro y mide dos radios.', '$14 \\cdot 14 \\div 2 = 98$ y $14 \\div 2 = 7$.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes de los retos finales, los **errores** que más aparecen en áreas sombreadas.', { dib: err5, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 214 }, [
              ['Error 1: olvidar la mitad en las esquinas, que son triángulos.', { f1: 1 }],
              ['Error 2: quitar una sola pieza cuando faltan varias iguales.', { f2: 1 }],
              ['Error 3: usar un lado torcido como altura.', { f3: 1 }],
              ['Error 4: multiplicar la diagonal por sí misma como si fuera el lado.', { f4: 1 }],
              ['Revisa al final: lo sombreado nunca puede ser mayor que la figura entera.', { t: 'lo pintado cabe en la figura' }],
            ], 'Mitades en los triángulos, todas las piezas, altura en esquina recta y diagonal con cuidado.'),
            cas('A una lámina de **14 por 11** le cortan sus **cuatro** esquinas: triángulos de lados rectos 6 y 3.', [['cada esquina', '9'], ['las cuatro', '36'], ['lo que queda', '118']], ['9', '36', '118', '18', '82'],
              'Cada esquina es medio rectángulo; al final resta las cuatro.', '$6 \\cdot 3 \\div 2 = 9$, $4 \\cdot 9 = 36$ y $154 - 36 = 118$.')],
        ],
      },
      practica: {
        'Paso a paso: el hueco cuadrado': ['marco-hueco'],
        'Paso a paso: el anillo': ['anillo-justo'],
        'Paso a paso: el andén parejo': ['anden-ancho'],
        'Paso a paso: la base parada': ['vertice-lejos'],
        'Paso a paso: la caja torcida': ['caja-torcida'],
        'Paso a paso: figuras pegadas': ['techo-justo'],
        'Paso a paso: la bandera ondeada': ['bandera-onda'],
        'Repaso: quitar varias piezas': ['llena-lanza'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'La grande menos lo que falta, anillos, andenes, cajas, piezas que se compensan y coordenadas.',
    });
    // En «Mover piezas» la pieza saltaba de una vez: ahora se la ve a medio camino.
    mueve('pu-ge-5', 'Mover piezas', 1, { t: 0.55 });
  }

  // ================================================================================================ pu-ge-6 · volúmenes
  {
    const cubitos = (v, K) => {
      const a = N(v.a), b = N(v.b), c = N(v.c);
      return tit(v, K) + XPK.caja([140, 178], 24, a, b, c, 'fa') + pie(v, K, 208);
    };
    // Cilindro dibujado: centro de la tapa de abajo, radio horizontal y altura.
    const cil = (K, x, y, r, h, cls = 'fa') => curva(`M${x - r} ${y - h} V${y} A${r} ${XPK.n(r * 0.28)} 0 0 0 ${x + r} ${y} V${y - h}`, 'xf ' + cls) + elipse(x, y - h, r, r * 0.28, cls);
    const cono = (K, x, y, r, h, cls = 'fg') => curva(`M${x} ${y - h} L${x - r} ${y} A${r} ${XPK.n(r * 0.28)} 0 0 0 ${x + r} ${y} Z`, 'xf ' + cls);
    const cuerpos = (v, K) => {
      const k = N(v.k), tono = i => (k === i ? 'fa' : 'fn');
      return tit(v, K) + XPK.caja([48, 142], 17, 2, 2, 3, tono(1), false) + cil(K, 130, 142, 28, 70, tono(2))
        + curva('M214 62 L186 130 L222 146 L246 124 Z M214 62 L222 146', 'xf ' + tono(3)) + K.c(296, 112, 32, tono(4))
        + K.f(v.n1, K.t(50, 178, 'prisma', 's')) + K.f(v.n2, K.t(130, 178, 'cilindro', 's')) + K.f(v.n3, K.t(216, 178, 'pirámide', 's')) + K.f(v.n4, K.t(296, 178, 'esfera', 's')) + pie(v, K, 204);
    };
    // Caja de base 6 × 5 que se llena por capas.
    const capas = (v, K) => {
      const c = N(v.c);
      return tit(v, K) + XPK.caja([160, 196], 18, 6, 5, c, 'fa') + K.t(336, 96, `${c} ${c === 1 ? 'capa' : 'capas'}`, 'b ta', 'end') + pie(v, K, 224);
    };
    // Tarro de radio 5 y altura 7 (12 px por unidad).
    const tarro = (v, K) => tit(v, K) + cil(K, 170, 160, 60, 84, 'fa') + K.l(170, 76, 230, 76, 'lf gr') + K.t(200, 72, '5', 's tf') + K.f(v.h, K.l(244, 76, 244, 160, 'lm') + K.t(254, 124, v.num > 0.5 ? '7' : '?', 'b tg', 'start'))
      + K.f(v.base, K.t(100, 124, '25π', 'b', 'end')) + pie(v, K, 206);
    // Tanque de fondo 4 × 3 con agua hasta la altura n (en metros).
    const tanque = (v, K) => {
      const o = [186, 176], u = 24, I = (x, y, z) => XPK.iso(o, u, x, y, z), L = (P, Q) => K.l(...P, ...Q, 'lm');
      return tit(v, K) + K.f(v.ag, XPK.caja(o, u, 4, 3, v.n, 'fa', false)) + L(I(0, 0, 0), I(4, 0, 0)) + L(I(0, 0, 0), I(0, 3, 0)) + L(I(0, 0, 0), I(0, 0, 2.5)) + L(I(4, 0, 0), I(4, 0, 2.5)) + L(I(0, 3, 0), I(0, 3, 2.5))
        + L(I(0, 0, 2.5), I(4, 0, 2.5)) + L(I(0, 0, 2.5), I(0, 3, 2.5)) + K.t(250, 178, '4 m', 's') + K.t(140, 180, '3 m', 's') + K.f(v.num, K.t(336, 112, '1.5 m', 'b ta', 'end')) + pie(v, K, 214);
    };
    // Cilindro de 9 de alto (14 px) que recibe conos de la misma base.
    const vaciar = (v, K) => {
      const y = 180, H = 126, h = v.n * 14;
      return tit(v, K) + K.f(v.n > 0.05 ? 1 : 0, cil(K, 96, y, 46, h, 'fa')) + curva(`M50 ${y - H} V${y} A46 12.9 0 0 0 142 ${y} V${y - H}`, 'xl') + `<ellipse class="xl" cx="96" cy="${y - H}" rx="46" ry="12.9"/>`
        + cono(K, 250, y, 46, H, 'fg') + K.t(36, 122, '9', 's', 'end') + K.f(v.n > 0.5 ? 1 : 0, K.t(160, y - h + 5, N(v.n), 'b ta', 'start')) + pie(v, K, 222);
    };
    // Pirámide de base cuadrada de lado 3 y altura 10 (15 px por unidad).
    const piram = (v, K) => {
      const A = [138, 190], B = [183, 190], C = [201, 174], D = [156, 174], M = [169.5, 182], P = [169.5, 32];
      return tit(v, K) + K.p([A, B, C, D], 'fn') + K.p([A, B, P], 'fa') + K.p([B, C, P], 'fg') + K.t(160, 208, '3', 's') + K.t(206, 190, '3', 's')
        + K.f(v.al, K.l(...M, ...P, 'lf d') + K.t(214, 104, v.num > 0.5 ? 'altura 10' : 'altura ?', 'b tf', 'start')) + pie(v, K, 230);
    };
    // Cilindro, cono y esfera.
    const trio = (v, K) => {
      const k = N(v.k);
      let h = tit(v, K);
      if (k < 3) h += cil(K, 90, 160, 40, 48, k === 1 ? 'fa' : 'fn') + cono(K, 240, 160, 40, 48, k === 2 ? 'fg' : 'fn') + K.t(90, 188, 'cilindro', 's') + K.t(240, 188, 'cono', 's') + K.t(90, 92, '150π', 'b ta') + K.f(v.n2, K.t(240, 92, '50π', 'b tg'));
      else h += cil(K, 170, 166, 48, 96, 'fn') + K.c(170, 118, 48, 'fa') + K.t(70, 116, '432π', 'b', 'end') + K.f(v.n3, K.t(236, 124, '288π', 'b ta', 'start'));
      return h + pie(v, K, 212);
    };
    // Red desplegada de una caja de 7 × 4 de base y 3 de alto (13 px).
    const red = (v, K) => {
      const u = 13, x = 125, y = 28, cara = (f, X, Y, W, H, cls, s) => K.f(f, K.r(X, Y, W * u, H * u, cls, 0) + (s ? K.t(X + W * u / 2, Y + H * u / 2 + 5, s, 's') : ''));
      return tit(v, K) + cara(1, x, y, 7, 3, v.fr > 0.5 ? 'fg' : 'fn', v.fr > 0.5 ? '21' : '') + cara(1, x, y + 3 * u, 7, 4, v.ta > 0.5 ? 'fa' : 'fn', v.ta > 0.5 ? '28' : '') + cara(1, x, y + 7 * u, 7, 3, v.fr > 0.5 ? 'fg' : 'fn', v.fr > 0.5 ? '21' : '')
        + cara(1, x, y + 10 * u, 7, 4, v.ta > 0.5 ? 'fa' : 'fn', v.ta > 0.5 ? '28' : '') + cara(v.lados, x - 3 * u, y + 3 * u, 3, 4, v.co > 0.5 ? 'fo' : 'fn', v.co > 0.5 ? '12' : '') + cara(v.lados, x + 7 * u, y + 3 * u, 3, 4, v.co > 0.5 ? 'fo' : 'fn', v.co > 0.5 ? '12' : '')
        + K.t(x + 3.5 * u, y - 5, '7', 's tm') + K.t(x - 7, y + 1.5 * u + 5, '3', 's tm', 'end') + K.f(v.lados, K.t(x - 3 * u - 7, y + 5 * u + 5, '4', 's tm', 'end')) + pie(v, K, 232);
    };
    // Cubo: una cara y su arista.
    const dado = (v, K) => {
      const o = [170, 176], u = 16, I = (x, y, z) => XPK.iso(o, u, x, y, z);
      return tit(v, K) + XPK.caja(o, u, 5, 5, 5, 'fn', false) + K.f(v.cara, K.p([I(0, 0, 0), I(5, 0, 0), I(5, 0, 5), I(0, 0, 5)], 'fa') + K.t(205, 124, v.a > 0.5 ? '25' : '?', 'b'))
        + K.f(v.ar, K.l(...I(0, 0, 0), ...I(5, 0, 0), 'lf gr') + K.t(214, 180, v.l > 0.5 ? '5' : '?', 'b tf', 'start')) + pie(v, K, 212);
    };
    // Nevera de 50 × 30 × 40 con agua hasta las tres cuartas partes.
    const nevera = (v, K) => {
      const x = 90, y = 44, W = 150, H = 120;
      return tit(v, K) + K.f(v.ag, K.r(x, y + H / 4, W, 3 * H / 4, 'fa', 0)) + K.pl([[x, y], [x, y + H], [x + W, y + H], [x + W, y]], 'gr')
        + [1, 2, 3].map(i => K.f(v.mar, K.l(x - 6, y + H * i / 4, x + 6, y + H * i / 4, 'lg gr'))).join('') + K.t(x + W / 2, y + H + 18, '50 cm', 's') + K.t(x - 14, y + H / 2 + 5, '40 cm', 's', 'end') + K.t(x + W + 10, y + 16, 'fondo 30 cm', 's tm', 'start')
        + K.f(v.num, K.t(x + W + 12, y + 3 * H / 4, '30 cm', 'b ta', 'start')) + pie(v, K, 212);
    };
    // Copa cónica (punta abajo) con agua hasta un tercio de la altura.
    const copa = (v, K) => {
      const x = 150, y = 194, H = 150, R = 66, f = 1 / 3;
      return tit(v, K) + K.p([[x - R, y - H], [x + R, y - H], [x, y]], 'fn') + K.f(v.ag, K.p([[x - R * f, y - H * f], [x + R * f, y - H * f], [x, y]], 'fa'))
        + K.f(v.al, K.l(250, y, 250, y - H * f, 'lg gr') + K.t(258, y - H * f / 2 + 5, '1/3', 's tg', 'start') + K.l(304, y, 304, y - H, 'lm') + K.t(310, y - H / 2 + 5, '1', 's tm', 'start'))
        + K.f(v.ra, K.l(x, y - H * f, x + R * f, y - H * f, 'lf gr') + K.t(x + R * f + 14, y - H * f - 4, 'radio: 1/3', 's tf', 'start')) + pie(v, K, 222);
    };
    // 25.6 m³ en recipientes de 1 m³: 26 cubitos, el último a medio llenar.
    const reparte = (v, K) => {
      const n = N(v.n);
      let h = tit(v, K) + XPK.caja([48, 126], 15, 4, 2, 3.2, 'fa', false) + K.t(60, 160, '25.6 m³', 's');
      for (let i = 0; i < 26; i++) {
        const x = 122 + (i % 7) * 29, y = 50 + Math.floor(i / 7) * 29;
        if (i < n) h += K.r(x, y, 25, 25, i === 25 ? 'fn' : 'fg', 4) + (i === 25 ? K.r(x, y + 10, 25, 15, 'ff', 1) : '');
      }
      return h + K.f(v.cu > 0.5 ? 1 : 0, K.t(223, 186, n === 1 ? '1 recipiente' : `${n} recipientes`, 's')) + pie(v, K, 214);
    };
    const err6 = errores([['cono sin el tercio', 'base · altura ÷ 3'], ['litros = centímetros³', 'dividir entre 1 000'], ['volumen: factor 1 vez', 'volumen: factor 3 veces'], ['redondear hacia abajo', 'que quepa toda el agua']]);

    xpDetalla('pu-ge-6', {
      antes: [
        ['Desde cero: llenar un cuerpo',
          xpMira('dibujo', 'Empecemos desde cero. Una figura plana se cubre; un cuerpo, como una caja, **se llena**.', { dib: cubitos, v: { a: 1, b: 1, c: 1, t: '', r: '' }, alto: 214 }, [
            ['El volumen es el espacio que ocupa un cuerpo: lo que le cabe por dentro.', { t: 'volumen' }],
            ['Se cuenta en cubitos. Un cubito de 1 cm por lado es 1 centímetro cúbico: 1 cm³.', { t: '1 cm³' }],
            ['Una fila de 5 cubitos tiene un volumen de 5.', { a: 5, r: '5 cubitos' }],
            ['Con 3 filas así se forma un piso de 15 cubitos. El punto · quiere decir «por».', { b: 3, r: '5 · 3 = 15' }],
            ['Dos pisos iguales guardan 30 cubitos.', { c: 2, r: '15 · 2 = 30' }],
            ['Largo, ancho y alto: las tres medidas que se multiplican en una caja.', { t: 'largo · ancho · alto', r: '5 · 3 · 2 = 30' }],
          ], 'Volumen: cubitos que caben. En una caja es largo por ancho por alto.'),
          cas('Una caja mide **6 por 2** de base y **4** de alto.', [['cubitos de un piso', '12'], ['cubitos de toda la caja', '48']], ['12', '48', '24', '8', '36'],
            'Primero el piso; después cuántos pisos hay.', '$6 \\cdot 2 = 12$ y $12 \\cdot 4 = 48$.')],
        ['Desde cero: nombres de los cuerpos',
          xpMira('dibujo', 'Para no perderse, hay que reconocer los **cuerpos** por su nombre.', { dib: cuerpos, v: { k: 0, n1: 0, n2: 0, n3: 0, n4: 0, t: '', r: '' }, alto: 210 }, [
            ['Un prisma recto repite su base hasta arriba. Una caja es un prisma.', { k: 1, n1: 1 }],
            ['Un cilindro es redondo y recto, como un tarro: sus dos tapas son círculos.', { k: 2, n2: 1 }],
            ['Una pirámide tiene base plana y termina en punta. Un cono es igual, de base redonda.', { k: 3, n3: 1 }],
            ['La esfera es una bola.', { k: 4, n4: 1 }],
            ['La base del cilindro es un círculo: π por radio por radio. El radio va del centro al borde.', { k: 2, t: 'base redonda', r: 'π · r · r' }],
            ['π, o «pi», vale cerca de 3.14. Se escribe π ≈ 3.14, y 5π es 5 por π.', { k: 0, t: 'π ≈ 3.14', r: '≈ dice «aproximadamente»' }],
          ], 'Prisma y cilindro: base repetida. Pirámide y cono: terminan en punta. Esfera: la bola.'),
          cas('¿Qué nombre recibe cada cuerpo?', [['una lata de atún', 'cilindro'], ['una naranja', 'esfera'], ['un gorro de fiesta', 'cono']], ['cilindro', 'esfera', 'cono', 'prisma', 'pirámide'],
            'Piensa en la forma de la base y en si termina en punta.', 'La lata es un cilindro, la naranja se parece a una esfera y el gorro es un cono.')],
      ],
      luego: {
        'Capas que se apilan': [
          ['Paso a paso: del volumen a la altura',
            xpMira('dibujo', 'Ahora al revés: nos dan el **volumen** y piden la altura.', { dib: capas, v: { c: 1, t: 'base 6 por 5', r: '' }, alto: 230 }, [
              ['Una caja tiene base de 6 por 5 y debe guardar 150 cubitos. ¿Cuántas capas?', { c: 1 }],
              ['Cada capa cubre la base: 6 por 5, que son 30 cubitos.', { r: '6 · 5 = 30 por capa' }],
              ['Con dos capas van 60, y con tres, 90.', { c: 3, r: '3 · 30 = 90' }],
              ['¿Cuántas veces cabe 30 en 150? 150 entre 30 son 5.', { c: 5, r: '150 ÷ 30 = 5' }],
              ['Como cada capa mide 1 de alto, la caja mide 5 de alto.', { r: 'altura: 5' }],
              ['Regla: la altura es el volumen entre el área de la base.', { t: 'altura = volumen ÷ base' }],
            ], 'Divide el volumen entre el área de la base y obtienes la altura.'),
            cas('Una caja de base **7 por 3** debe guardar **168** cubitos.', [['cubitos por capa', '21'], ['número de capas', '8']], ['21', '8', '10', '147', '16'],
              'Mira cuántos caben en un piso y cuántos pisos hacen falta.', '$7 \\cdot 3 = 21$ y $168 \\div 21 = 8$.')],
          ['Paso a paso: la altura de un tarro',
            xpMira('dibujo', 'En el **cilindro** la regla es la misma; solo cambia la base, que es un círculo.', { dib: tarro, v: { h: 0, num: 0, base: 0, t: '', r: '' }, alto: 212 }, [
              ['Un tarro de radio 5 debe guardar 175π. ¿Qué altura necesita?', { h: 1, t: 'volumen 175π' }],
              ['Su base es un círculo: π por 5 por 5, que son 25π.', { base: 1, r: 'π · 5 · 5 = 25π' }],
              ['El volumen es base por altura: 25π por la altura da 175π.', { r: '25π · altura = 175π' }],
              ['π está en los dos lados, así que basta dividir 175 entre 25.', { r: '175 ÷ 25 = 7' }],
              ['La altura del tarro es 7.', { num: 1, t: 'altura 7' }],
              ['Ojo: en la base va radio por radio, no el radio dos veces sumado.', { t: 'r · r, no r + r' }],
            ], 'Altura del cilindro: volumen entre π por radio por radio.'),
            cas('Un cilindro de **radio 3** debe tener volumen **72π**.', [['área de la base', '9π'], ['altura', '8']], ['9π', '8', '6π', '12', '24'],
              'La base lleva el radio dos veces multiplicando; después divide.', '$\\pi \\cdot 3 \\cdot 3 = 9\\pi$ y $72 \\div 9 = 8$.')],
          ['Paso a paso: litros y metros cúbicos',
            xpMira('dibujo', 'El agua se compra en **litros**, pero los tanques se miden en metros. Hay que traducir.', { dib: tanque, v: { n: 0.05, ag: 0, num: 0, t: '', r: '' }, alto: 220 }, [
              ['Un metro cúbico, m³, es un cubo de 1 metro por lado.', { t: '1 m³' }],
              ['Ahí caben 1 000 litros de agua: como mil botellas de un litro.', { t: '1 m³ = 1 000 litros' }],
              ['A un tanque de fondo 4 por 3 m se le echan 18 000 litros: son 18 m³.', { r: '18 000 ÷ 1 000 = 18' }],
              ['El fondo mide 12 metros cuadrados, m².', { r: '4 · 3 = 12' }],
              ['El nivel es el volumen entre el área del fondo: 18 entre 12, 1.5 m.', { n: 1.5, ag: 1, num: 1, r: '18 ÷ 12 = 1.5' }],
              ['En pequeño: 1 litro son 1 000 cm³, un cubo de 10 cm por lado.', { t: '1 litro = 1 000 cm³' }],
            ], 'Pasa los litros a metros cúbicos dividiendo entre 1 000 y luego divide entre el área del fondo.'),
            cas('Un tanque de fondo **5 por 3 m** recibe **12 000 litros**.', [['área del fondo (m²)', '15'], ['altura del agua (m)', '0.8']], ['15', '0.8', '8', '1.25', '80'],
              'Primero cambia de unidad; después reparte el volumen sobre el fondo.', '$5 \\cdot 3 = 15$; son 12 metros cúbicos y $12 \\div 15 = 0.8$.')],
        ],
        'Conos y pirámides: un tercio': [
          ['Paso a paso: vaciar conos',
            xpMira('dibujo', 'Veamos **hasta dónde sube** el agua cuando se vacían conos en un cilindro.', { dib: vaciar, v: { n: 0, t: '', r: '' }, alto: 228 }, [
              ['Un cilindro de altura 9 y un cono con la misma base y la misma altura.', { t: 'misma base y altura' }],
              ['El cono lleno, vaciado en el cilindro, llena un tercio.', { n: 3, t: 'un cono: un tercio', r: '9 ÷ 3 = 3' }],
              ['Un tercio, 1/3, es partir en tres y tomar una parte. El agua llega a 3.', { r: '1/3 de 9 es 3' }],
              ['Con un segundo cono sube hasta 6: son dos tercios, 2/3.', { n: 6, t: 'dos conos: 2/3', r: '2 · 3 = 6' }],
              ['Con el tercer cono llega a 9: el cilindro queda lleno.', { n: 9, t: 'tres conos: lleno', r: '3 · 3 = 9' }],
            ], 'Cada cono igual de base y altura sube el agua un tercio de la altura del cilindro.'),
            cas('Al vaciar **dos** conos llenos en un cilindro de su misma base y altura, el agua llega a **14**.', [['sube un solo cono', '7'], ['alto del cilindro', '21']], ['7', '21', '28', '42', '14'],
              'Reparte la subida entre los dos conos; piensa qué parte del cilindro es cada uno.', '$14 \\div 2 = 7$ es un tercio, así que el cilindro mide $3 \\cdot 7 = 21$.')],
          ['Paso a paso: la altura de una pirámide',
            xpMira('dibujo', 'La **pirámide** es la tercera parte del prisma. Usemos la regla al revés.', { dib: piram, v: { al: 0, num: 0, t: '', r: '' }, alto: 236 }, [
              ['Una pirámide de base cuadrada, de lado 3, debe tener volumen 30.', { al: 1, t: 'volumen 30' }],
              ['La base mide 3 por 3: 9.', { r: '3 · 3 = 9' }],
              ['Su volumen es un tercio de la base por la altura.', { r: '9 · altura ÷ 3 = 30' }],
              ['Un tercio de 9 es 3: cada unidad de altura aporta 3.', { r: '3 · altura = 30' }],
              ['30 entre 3 son 10: esa es la altura.', { num: 1, r: '30 ÷ 3 = 10' }],
              ['El prisma con esa base y esa altura valdría tres veces más: 90.', { t: 'prisma: 90', r: '9 · 10 = 90' }],
            ], 'Toma un tercio del área de la base y divide el volumen entre ese número.'),
            cas('Una pirámide de base cuadrada de **lado 9** tiene volumen **135**.', [['un tercio de la base', '27'], ['altura', '5']], ['27', '5', '81', '15', '1.7'],
              'Calcula la base, toma su tercera parte y mira cuántas veces cabe en el volumen.', '$81 \\div 3 = 27$ y $135 \\div 27 = 5$.')],
          ['Paso a paso: cilindro, cono y esfera',
            xpMira('dibujo', 'Los tres cuerpos redondos se calculan desde **el cilindro**. Basta saber qué fracción es cada uno.', { dib: trio, v: { k: 1, n2: 0, n3: 0, t: '', r: '' }, alto: 218 }, [
              ['Cilindro de radio 5 y altura 6: la base es 25π y por 6 da 150π.', { k: 1, t: 'el cilindro', r: '25π · 6 = 150π' }],
              ['Un cono con esa base y esa altura es un tercio: 50π.', { k: 2, n2: 1, t: 'el cono: 1/3', r: '150π ÷ 3 = 50π' }],
              ['Una esfera que cabe justa en un cilindro toca la tapa, el fondo y los lados.', { k: 3, t: 'la esfera justa', r: '' }],
              ['Esa esfera llena dos tercios del cilindro.', { t: 'la esfera: 2/3' }],
              ['Si ese cilindro vale 432π, un tercio es 144π y dos tercios son 288π.', { n3: 1, r: '2 · 144π = 288π' }],
              ['Resumen: cilindro, todo; esfera, dos tercios; cono, un tercio.', { r: 'todo, 2/3 y 1/3' }],
            ], 'Calcula el cilindro: el cono es su tercera parte y la esfera justa, dos terceras partes.'),
            cas('Calcula los tres volúmenes.', [['cilindro: radio 4, altura 3', '48π'], ['cono: radio 6, altura 5', '60π'], ['esfera en cilindro de 24π', '16π']], ['48π', '60π', '16π', '180π', '8π', '12π'],
              'Halla primero el cilindro de cada caso y toma la fracción que corresponda.', '$16\\pi \\cdot 3 = 48\\pi$; $36\\pi \\cdot 5 \\div 3 = 60\\pi$; $\\tfrac23 \\cdot 24\\pi = 16\\pi$.')],
        ],
        'La piel: desarrollar la caja': [
          ['Paso a paso: cada cara de la caja',
            xpMira('dibujo', 'Abramos una caja de **7 por 4** de base y **3** de alto, y midamos cada cara.', { dib: red, v: { lados: 0, ta: 0, fr: 0, co: 0, t: '', r: '' }, alto: 238 }, [
              ['Cada lado plano de la caja es una cara. Al abrirla se ven las seis.', { lados: 1 }],
              ['Tapa y fondo miden 7 por 4: 28 cada una.', { ta: 1, r: '7 · 4 = 28' }],
              ['Frente y atrás miden 7 por 3: 21 cada una.', { fr: 1, r: '7 · 3 = 21' }],
              ['Los dos costados miden 4 por 3: 12 cada uno.', { co: 1, r: '4 · 3 = 12' }],
              ['Una de cada clase suma 28 más 21 más 12: 61.', { r: '28 + 21 + 12 = 61' }],
              ['Hay dos de cada clase, así que toda la piel mide el doble: 122.', { r: '2 · 61 = 122' }],
            ], 'Calcula tapa, frente y costado; súmalos y duplica.'),
            cas('Una caja mide **8 por 5** de base y **2** de alto.', [['tapa', '40'], ['frente', '16'], ['costado', '10'], ['toda la piel', '132']], ['40', '16', '10', '132', '66', '80'],
              'Cada cara combina dos de las tres medidas, y cada clase aparece dos veces.', '$40 + 16 + 10 = 66$ y $2 \\cdot 66 = 132$.')],
          ['Paso a paso: del área a la arista',
            xpMira('dibujo', 'Con la piel de un **cubo** se descubre cuánto mide su arista, que es cada borde.', { dib: dado, v: { cara: 0, a: 0, ar: 0, l: 0, t: '', r: '' }, alto: 218 }, [
              ['Un cubo tiene 6 caras cuadradas iguales.', { t: 'seis caras iguales' }],
              ['Si toda la piel mide 150, cada cara mide 150 entre 6: 25.', { cara: 1, a: 1, r: '150 ÷ 6 = 25' }],
              ['La arista es el lado de ese cuadrado.', { ar: 1, t: 'la arista' }],
              ['Un cuadrado de área 25 tiene lado 5: es la raíz cuadrada, √25.', { l: 1, r: '√25 = 5' }],
              ['Con la arista sale el volumen: 5 por 5 por 5, que se escribe 5³.', { t: 'volumen', r: '5³ = 125' }],
              ['El orden importa: primero entre 6 y después la raíz.', { t: 'primero ÷ 6, luego √' }],
            ], 'Divide la piel entre 6, saca la raíz cuadrada y tienes la arista.'),
            cas('La piel de un cubo mide **294**.', [['área de una cara', '49'], ['arista', '7'], ['volumen', '343']], ['49', '7', '343', '36', '294', '21'],
              'Reparte entre las caras, busca el lado del cuadrado y multiplícalo tres veces.', '$294 \\div 6 = 49$, $\\sqrt{49} = 7$ y $7^3 = 343$.')],
          ['Paso a paso: llenar una fracción',
            xpMira('dibujo', 'A veces el recipiente no se llena entero, sino hasta una **fracción** de su altura.', { dib: nevera, v: { ag: 0, mar: 0, num: 0, t: '', r: '' }, alto: 218 }, [
              ['Una nevera de caja mide 50 cm por 30 cm, y 40 cm de alto.', { t: 'una nevera' }],
              ['Tiene agua hasta las tres cuartas partes de su altura: 3/4.', { mar: 1, ag: 1, t: 'hasta 3/4' }],
              ['40 entre 4 son 10, y por 3 son 30 cm: esa es la altura del agua.', { num: 1, r: '40 ÷ 4 · 3 = 30' }],
              ['El agua es otra caja: 50 por 30 por 30, que son 45 000 cm³.', { r: '50 · 30 · 30 = 45 000' }],
              ['Cada 1 000 cm³ son un litro: hay 45 litros.', { r: '45 000 ÷ 1 000 = 45' }],
              ['La altura que se usa es la del agua, no la del recipiente.', { t: 'altura del agua' }],
            ], 'Halla primero la altura del agua, luego su volumen y al final cambia a litros.'),
            cas('A una pecera de **80 por 30 cm** y **50** de alto le faltan **30 cm** de agua para llenarse.', [['altura del agua', '20'], ['volumen en cm³', '48 000'], ['litros', '48']], ['20', '48 000', '48', '120 000', '480', '30'],
              'Halla primero hasta dónde llega el agua y solo entonces multiplica.', '$50 - 30 = 20$; $80 \\cdot 30 \\cdot 20 = 48\\,000$; son 48 litros.')],
          ['Paso a paso: cuerpos semejantes',
            xpMira('dibujo', 'Dos cuerpos son **semejantes** si tienen la misma forma en distinto tamaño.', { dib: copa, v: { ag: 0, al: 0, ra: 0, t: '', r: '' }, alto: 228 }, [
              ['Una copa en forma de cono, con la punta abajo.', { t: 'la copa' }],
              ['Tiene agua hasta un tercio de su altura. El agua forma un cono pequeño.', { ag: 1, al: 1, t: 'agua: otro cono' }],
              ['Es semejante a la copa: su altura es un tercio y su radio también.', { ra: 1, t: 'misma forma' }],
              ['El volumen usa radio, radio y altura: el factor entra tres veces.', { r: 'factor tres veces' }],
              ['Un tercio por un tercio por un tercio es un veintisieteavo: 1/27.', { r: '1/3 · 1/3 · 1/3 = 1/27' }],
              ['En esa copa cabrían 27 de esos cononcitos de agua.', { t: 'solo 1/27 de la copa' }],
            ], 'En cuerpos semejantes, el volumen cambia con el factor usado tres veces.'),
            cas('Otra copa igual de forma tiene agua hasta la **cuarta parte** de su altura. Di qué fracción de la copa es cada cosa.', [['radio del agua', '1/4'], ['volumen del agua', '1/64']], ['1/4', '1/64', '1/16', '1/12', '1/3'],
              'El radio crece igual que la altura; el volumen usa ese factor tres veces.', 'El radio es $\\tfrac14$ y el volumen, $\\left(\\tfrac14\\right)^3 = \\tfrac1{64}$.')],
          ['Paso a paso: cuántos recipientes',
            xpMira('dibujo', 'Si hay que repartir agua en **recipientes iguales**, no puede quedar nada por fuera.', { dib: reparte, v: { n: 0, cu: 0, t: '', r: '' }, alto: 220 }, [
              ['Una alberca en forma de caja mide 4 m por 2 m y tiene 3.2 m de agua.', { t: '4 m, 2 m y 3.2 m' }],
              ['Su volumen es 4 por 2, que son 8, y 8 por 3.2.', { r: '4 · 2 · 3.2' }],
              ['Eso da 25.6 metros cúbicos de agua.', { r: '8 · 3.2 = 25.6' }],
              ['Se pasa a cubos de 1 m³. Con 25 cubos queda agua por fuera.', { n: 25, cu: 1, t: '25 no alcanzan' }],
              ['Esos 0.6 m³ que sobran necesitan otro cubo: son 26.', { n: 26, t: 'hacen falta 26', r: 'se redondea hacia arriba' }],
            ], 'Calcula el volumen, divide entre lo que cabe en cada recipiente y redondea hacia arriba.'),
            cas('¿Cuántos recipientes hacen falta, como mínimo?', [['18.3 m³ en cubos de 1 m³', '19'], ['41 litros en jarras de 6', '7']], ['19', '7', '18', '6', '5'],
              'Mira si la división es exacta; si sobra algo, también hay que guardarlo.', 'Con 18 sobran 0.3, así que son 19. Con 6 jarras caben 36: hacen falta 7.')],
          ['Errores que quitan puntos',
            xpMira('dibujo', 'Antes de los retos finales, los **errores** más repetidos con volúmenes.', { dib: err6, v: { f1: 0, f2: 0, f3: 0, f4: 0, t: '' }, alto: 214 }, [
              ['Error 1: olvidar el tercio en conos y pirámides.', { f1: 1 }],
              ['Error 2: dar centímetros cúbicos como si fueran litros. Divide entre 1 000.', { f2: 1 }],
              ['Error 3: creer que el volumen crece igual que el largo. El factor va tres veces.', { f3: 1 }],
              ['Error 4: redondear hacia abajo cuando toda el agua debe caber.', { f4: 1 }],
              ['Pregunta siempre: ¿piden cubrir, que es piel, o llenar, que es volumen?', { t: 'cubrir o llenar' }],
            ], 'El tercio, las unidades, el factor tres veces y el redondeo hacia arriba.'),
            cas('Dos cuentas sin trampas.', [['cono de radio 3, altura 7', '21π'], ['arista doble: volumen por', '8']], ['21π', '63π', '8', '2', '6'],
              'El cono es una parte del cilindro; al duplicar la arista, el factor entra tres veces.', '$9\\pi \\cdot 7 \\div 3 = 21\\pi$ y $2 \\cdot 2 \\cdot 2 = 8$.')],
        ],
      },
      practica: {
        'Paso a paso: del volumen a la altura': ['capas-caja'],
        'Paso a paso: la altura de un tarro': ['cilindro-altura'],
        'Paso a paso: litros y metros cúbicos': ['litros-nivel'],
        'Paso a paso: vaciar conos': ['cono-agua'],
        'Paso a paso: la altura de una pirámide': ['piramide-altura'],
        'Paso a paso: cilindro, cono y esfera': ['llena-tanque'],
        'Paso a paso: cada cara de la caja': ['caras-caja'],
        'Paso a paso: del área a la arista': ['cubo-arista'],
        'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
        'Ahora sí, un problema': ['opcion-examen'],
      },
      cierre: 'Capas, cilindros, litros, conos, pirámides, esferas, la piel y cómo crece el volumen.',
    });
  }
}
