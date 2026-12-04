// Preicfes · Matemáticas · mundo icf-ma-forma: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
//   Ángulos (icf-ma-forma-1), «el taller de Iván»: una bola que rebota entre paredes paralelas, un cable con gancho entre dos
//     vigas, las esquinas rasgadas de un papel, la punta de un tejado sobre una viga, varillas que giran como compás, el brazo de
//     un robot y una tijera que corta.
//   Semejanza (icf-ma-forma-3), «la ciudad de las sombras»: el sol mueve dos sombras, un nudo entre repisas paralelas, la barra
//     de una carpa, un mosaico que se copia, un tanque que se llena, una linterna que agranda y una torre que se sube.
//   Razones trigonométricas (icf-ma-forma-4), «el farero»: una rampa en la cuadrícula, dos toboganes gemelos, el haz del faro,
//     la mirada a una azotea, una noria que dibuja su onda, una cometa y una grúa.
// Ninguna escena dice la respuesta mientras se arma: lo que se ve en vivo es lo que el estudiante construye.
const MAFORMA = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const N1 = x => N(Math.round(x * 10) / 10);
  const R = g => g * Math.PI / 180;
  const reloj = mem => (mem && mem.reloj) || 0;
  const giro = (O, x, y) => Math.atan2(O[1] - y, x - O[0]) * 180 / Math.PI;   // hacia dónde queda (x, y) visto desde O
  const g360 = (O, x, y) => { const g = giro(O, x, y); return g < 0 ? g + 360 : g; };
  const entre = (V, P, Q) => { const d = Math.abs(giro(V, P[0], P[1]) - giro(V, Q[0], Q[1])) % 360; return d > 180 ? 360 - d : d; };
  const mezcla = (P, Q, f) => [P[0] + (Q[0] - P[0]) * f, P[1] + (Q[1] - P[1]) * f];
  const barra = (K, P, Q, cls, w) => `<line class="xl ${cls}" x1="${K.n(P[0])}" y1="${K.n(P[1])}" x2="${K.n(Q[0])}" y2="${K.n(Q[1])}" style="stroke-width:${w}"/>`;
  // El trozo de un camino quebrado que ya se recorrió (t de 0 a 1).
  const tramo = (pts, t) => {
    const L = []; let tot = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    let r = tot * Math.max(0, Math.min(1, t)); const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      if (r >= L[i - 1]) { out.push(pts[i]); r -= L[i - 1]; continue; }
      out.push(mezcla(pts[i - 1], pts[i], L[i - 1] ? r / L[i - 1] : 0)); break;
    }
    return out;
  };

  // ───────────────────────────────────────────── Ángulos y desigualdad triangular ─────────────────────────────────────────────

  // 1 · Zigzag entre paralelas (ensayo): la bola sale con un ángulo y cada rebote lo repite (alternos), así que los tramos son
  // iguales. El hueco está a tres tramos: se apunta para que el primero llegue a un tercio del camino.
  const Z = { x0: 30, yt: 80, yb: 150 }, ZW = Z.yb - Z.yt;
  const avance = g => ZW / Math.tan(R(g));
  const zig = g => {
    const a = avance(g), pts = [[Z.x0, Z.yb]];
    for (let i = 1; i <= 3; i++) {
      const [px, py] = pts[pts.length - 1], nx = px + a, ny = i % 2 ? Z.yt : Z.yb;
      if (nx > 326) { pts.push([326, py + (ny - py) * (326 - px) / a]); break; }
      pts.push([nx, ny]);
    }
    return pts;
  };
  const hueco = p => Z.x0 + 3 * avance(p.g);
  XG.ensayo('zigzag-paralelas', {
    guia: [['turn', 'Gira la mira de la bola y toca ▶: rebota entre las dos paredes.', {}]],
    pie: 'Apunta la bola y lánzala.', alto: () => 236, ms: 2200,
    lanza: () => [306, 206],
    ini: () => ({ g: 15 }),
    asas: () => [{ k: 'g', min: 15, max: 75, paso: 5, cara: XG.asa.xy, en: v => XPK.at(Z.x0, Z.yb, 58, v.g), de: (x, y) => giro([Z.x0, Z.yb], x, y) }],
    logra: (v, p) => v.g === p.g,
    resultado: (v, p) => {
      if (v.g === p.g) return 'La bola cayó justo en el hueco.';
      return Z.x0 + 3 * avance(v.g) < hueco(p) ? 'La bola tocó la pared de arriba antes del hueco.' : 'La bola pasó de largo: llegó después del hueco.';
    },
    sol: p => ({ g: p.g }), texto: p => `sale a ${p.g}° con la pared`,
    aviso: () => 'En cada rebote el ángulo se repite (son alternos entre paralelas): los tres tramos avanzan lo mismo, y el hueco queda a tres tramos de la salida.',
    bien: v => `Sale a ${v.g}° y en cada rebote vuelve a formar ${v.g}° con la pared: tres tramos iguales la llevan al hueco.`,
    lee: v => `$${v.g}^\\circ$ en cada rebote`,
    dib(v, K, p, t, mem) {
      const hx = hueco(p), S = [Z.x0, Z.yb];
      let s = K.r(14, Z.yt, 312, ZW, 'fo', 0);
      s += K.l(14, Z.yt, hx - 11, Z.yt, 'la gr') + K.l(hx + 11, Z.yt, 326, Z.yt, 'la gr') + K.c(hx, Z.yt - 3, 9, 'fk') + K.l(14, Z.yb, 326, Z.yb, 'la gr');
      s += K.t(hx, Z.yt - 18, 'hueco', 's tm') + K.t(326, Z.yb + 24, 'las dos paredes son paralelas', 's tm', 'end');
      mem.rastros.forEach(r => { s += K.pl(zig(r.v.g), 'lm d rastro'); });
      s += K.sec(S[0], S[1], 24, 0, v.g, 'fg') + K.t(...K.at(S[0], S[1], 38, v.g / 2), `${N(v.g)}°`, 's tg');
      if (t <= 0) {
        const M = K.at(S[0], S[1], 58, v.g);
        return s + K.l(S[0], S[1], M[0], M[1], 'lm d') + K.c(S[0], S[1] - 6, 6, 'fA');
      }
      const pts = zig(v.g), cam = tramo(pts, t), b = cam[cam.length - 1];
      s += K.pl(cam, 'la') + K.c(b[0], b[1], 6, 'fA');
      if (t >= 1) pts.forEach((P, i) => { const Q = pts[i + 1]; if (i && Q && P[0] < 326) s += K.ang(P, [P[0] + 34, P[1]], Q, 15, `${N(v.g)}°`, 'fg', 's tg'); });
      return s;
    },
  });

  // 2 · El gancho entre dos vigas paralelas: el ángulo del gancho vale lo que suman los dos de las vigas. Dos condiciones a la vez.
  const GP = { P: [34, 46], Q: [34, 206] };
  const cruce = v => { const ta = Math.tan(R(v.a)), tb = Math.tan(R(v.b)), x = GP.P[0] + (GP.Q[1] - GP.P[1]) / (ta + tb); return [x, GP.P[1] + (x - GP.P[0]) * ta]; };
  const cabe = v => cruce(v)[0] <= 318;
  XG.tacto('gancho-paralelas', {
    guia: [['turn', 'Gira cada tramo del cable desde su viga: el gancho queda donde se cruzan.', {}]],
    ini: () => ({ a: 40, b: 40 }), alto: () => 236, pie: 'Gira los dos tramos del cable.',
    asas: () => [
      { k: 'a', min: 10, max: 80, paso: 5, cara: XG.asa.xy, limita: cabe, en: v => XPK.at(GP.P[0], GP.P[1], 48, -v.a), de: (x, y) => -giro(GP.P, x, y) },
      { k: 'b', min: 10, max: 80, paso: 5, cara: XG.asa.xy, limita: cabe, en: v => XPK.at(GP.Q[0], GP.Q[1], 48, v.b), de: (x, y) => giro(GP.Q, x, y) }],
    ok: (v, p) => v.a + v.b === p.giro && v.a - v.b === p.dif,
    sol: p => ({ a: (p.giro + p.dif) / 2, b: (p.giro - p.dif) / 2 }), texto: p => `${(p.giro + p.dif) / 2}° arriba y ${(p.giro - p.dif) / 2}° abajo`,
    vivo: v => `$${v.a}^\\circ$ arriba y $${v.b}^\\circ$ abajo`,
    dib(v, K, p, f) {
      const { P, Q } = GP, H = cruce(v);
      let s = K.l(14, P[1], 326, P[1], 'la gr') + K.l(14, Q[1], 326, Q[1], 'la gr') + K.t(326, P[1] - 9, 'viga', 's tm', 'end') + K.t(326, Q[1] + 20, 'viga paralela', 's tm', 'end');
      s += K.ang(P, [P[0] + 40, P[1]], H, 22, `${N(v.a)}°`, 'fa', 's ta') + K.ang(Q, [Q[0] + 40, Q[1]], H, 22, `${N(v.b)}°`, 'fg', 's tg');
      s += K.l(P[0], P[1], H[0], H[1], 'la') + K.l(H[0], H[1], Q[0], Q[1], 'lg') + K.c(P[0], P[1], 4, 'fk') + K.c(Q[0], Q[1], 4, 'fk');
      s += K.l(H[0], H[1], H[0], H[1] + 14, 'lm') + K.c(H[0], H[1] + 20, 6, 'fG') + K.c(H[0], H[1], 4, 'fk');
      s += K.f(f, K.l(14, H[1], 326, H[1], 'lm d') + K.ang(H, [H[0] - 40, H[1]], P, 16, '', 'fa') + K.ang(H, [H[0] - 40, H[1]], Q, 24, '', 'fg')
        + K.t(H[0] + 14, H[1] - 8, `${N(v.a + v.b)}°`, v.a + v.b === p.giro ? 'b to' : 'b tf', 'start'));
      return s;
    },
    aviso: (v, p) => `El ángulo del gancho vale lo que suman los dos de las vigas: con ${v.a}° y ${v.b}° da ${v.a + v.b}°${v.a - v.b !== p.dif ? `, y la diferencia entre ellos es ${v.a - v.b}°` : ''}.`,
    bien: v => `Una paralela por el gancho parte su ángulo en dos alternos: ${v.a}° + ${v.b}° = ${v.a + v.b}°.`,
    lee: v => `$${v.a}^\\circ + ${v.b}^\\circ = ${v.a + v.b}^\\circ$`,
  });

  // 3 · Las esquinas rasgadas (el papel tiembla con el aire): se mueve la punta; al comprobar, las tres esquinas se juntan sobre
  // una recta. Se pide la punta en ángulo recto y las dos esquinas de abajo iguales.
  const ER = { A: [60, 190], B: [252, 190], u: 24 };
  const esquinas = v => { const C = [ER.A[0] + v.x * ER.u, ER.A[1] - v.y * ER.u], a = entre(ER.A, ER.B, C), b = entre(ER.B, ER.A, C); return { C, a, b, c: 180 - a - b }; };
  XG.tacto('esquinas-rotas', {
    guia: [['drag', 'Arrastra la punta del papel. Al comprobar, sus tres esquinas se juntan sobre una recta.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 7, y: 2 }), alto: () => 256, pie: 'Mueve la punta del triángulo de papel.', vive: true,
    asas: () => [{ k: ['x', 'y'], min: [0, 1], max: [10, 6], paso: 1, cara: XG.asa.xy, en: v => [ER.A[0] + v.x * ER.u, ER.A[1] - v.y * ER.u], de: (x, y) => [(x - ER.A[0]) / ER.u, (ER.A[1] - y) / ER.u] }],
    ok: (v, p) => { const e = esquinas(v); return Math.abs(e.c - p.c) < 0.01 && Math.abs(e.a - e.b) < 0.01; },
    sol: p => {
      const w = (ER.B[0] - ER.A[0]) / ER.u;
      return { x: w / 2, y: Math.round(w / 2 * Math.tan(R((180 - p.c) / 2))) };
    },
    texto: () => 'la punta encima de la mitad de la base y tan alta como media base',
    vivo: v => { const e = esquinas(v); return `$A \\approx ${Math.round(e.a)}^\\circ$, $B \\approx ${Math.round(e.b)}^\\circ$`; },
    dib(v, K, p, f, mem) {
      const e = esquinas(v), { A, B } = ER, w = f ? 0 : Math.sin(reloj(mem) * 2.2) * 1.4, C = [e.C[0], e.C[1] + w];
      let s = '';
      for (let i = 0; i <= 10; i++) for (let j = 1; j <= 6; j++) s += K.c(A[0] + i * ER.u, A[1] - j * ER.u, 1.3, 'fM');
      s += K.p([A, B, C], 'fc') + K.ang(A, B, C, 20, `${Math.round(e.a)}°`, 'fa', 's ta') + K.ang(B, A, C, 20, `${Math.round(e.b)}°`, 'fg', 's tg') + K.ang(C, A, B, 16, '', 'ff');
      s += K.t(A[0] - 10, A[1] + 6, 'A', 's', 'end') + K.t(B[0] + 10, B[1] + 6, 'B', 's', 'start');
      // Al comprobar: las tres esquinas, juntas sobre una recta.
      const M = [170, 242], a0 = 180 - e.a;
      s += K.f(f, K.l(66, M[1], 274, M[1], 'lm') + K.sec(M[0], M[1], 26, a0, 180, 'fa') + K.sec(M[0], M[1], 26, e.b, a0, 'ff') + K.sec(M[0], M[1], 26, 0, e.b, 'fg')
        + K.t(...K.at(M[0], M[1], 38, (e.b + a0) / 2), `${Math.round(e.c)}°`, Math.abs(e.c - p.c) < 0.01 ? 's to' : 's tf'));
      return s;
    },
    aviso: v => { const e = esquinas(v); return `A mide unos ${Math.round(e.a)}° y B unos ${Math.round(e.b)}°: a la punta le quedan ${Math.round(e.c)}°. Las tres esquinas juntas siempre llenan media vuelta.`; },
    bien: v => { const e = esquinas(v); return `A y B suman ${Math.round(e.a + e.b)}°: a la punta le queda el resto de la media vuelta, ${Math.round(e.c)}°.`; },
    lee: v => { const e = esquinas(v); return `$${Math.round(e.a)}^\\circ + ${Math.round(e.b)}^\\circ + ${Math.round(e.c)}^\\circ = 180^\\circ$`; },
  });

  // 4 · La punta del tejado corre por una viga paralela al piso: el exterior en B vale A + C, así que «el doble de A» pide C = A,
  // y eso hace iguales los lados de enfrente (BC = AB). Lo que se ve en vivo es lo que mide la viga inclinada.
  const VT = { A: [70, 196], u: 14 };
  const tejado = (v, p) => {
    const B = [VT.A[0] + p.ab * VT.u, VT.A[1]], C = [VT.A[0] + v.x * VT.u, VT.A[1] - p.h * VT.u], a = entre(VT.A, B, C), b = entre(B, VT.A, C);
    return { B, C, a, b, c: 180 - a - b, ext: 180 - b, bc: Math.hypot(v.x - p.ab, p.h) };
  };
  XG.tacto('viga-tejado', {
    guia: [['drag', 'Corre la punta del tejado por la viga de arriba.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 9 }), alto: () => 236, pie: 'Corre la punta por la viga.',
    asas: () => [{ k: 'x', min: -2, max: 14, paso: 1, teclaH: true, cara: XG.asa.h, en: (v, p) => [VT.A[0] + v.x * VT.u, VT.A[1] - p.h * VT.u], de: x => (x - VT.A[0]) / VT.u }],
    ok: (v, p) => { const T = tejado(v, p); return Math.abs(T.ext - 2 * T.a) < 0.5; },
    sol: p => ({ x: p.ab - Math.sqrt(p.ab * p.ab - p.h * p.h) }), texto: p => `la punta donde la viga inclinada de la derecha mide ${p.ab} m, como la base`,
    vivo: (v, p) => `viga inclinada de la derecha: ${N1(tejado(v, p).bc)} m`,
    dib(v, K, p, f) {
      const T = tejado(v, p), { A } = VT, { B, C } = T, y = C[1];
      let s = K.l(14, y, 326, y, 'lm gr');
      for (let i = -2; i <= 14; i++) s += K.l(A[0] + i * VT.u, y - 3, A[0] + i * VT.u, y + 3, 'lm');
      s += K.l(14, A[1], 326, A[1], 'lm') + K.l(B[0], B[1], 326, B[1], 'lm d');
      s += K.p([A, B, C], 'fa') + K.ang(A, B, C, 18, '', 'fg') + K.ang(B, [326, B[1]], C, 22, '', 'ff') + K.ang(C, A, B, 14, '', 'fg');
      s += barra(K, A, C, 'la', 4) + barra(K, B, C, 'la', 4) + barra(K, A, B, 'la', 4);
      s += K.t(A[0] - 8, A[1] + 5, 'A', 's', 'end') + K.t(B[0] + 10, B[1] + 18, 'B', 's', 'start') + K.cota(A[0], 216, B[0], 216, `${p.ab} m`);
      s += K.f(f, K.t(...K.at(A[0], A[1], 34, T.a / 2), `${Math.round(T.a)}°`, 's tg') + K.t(...K.at(B[0], B[1], 40, (180 - T.b) / 2), `${Math.round(T.ext)}°`, Math.abs(T.ext - 2 * T.a) < 0.5 ? 's to' : 's tf')
        + K.t(C[0], C[1] + 30, `${Math.round(T.c)}°`, 's tg'));
      return s;
    },
    aviso: (v, p) => { const T = tejado(v, p); return `El exterior en B vale A + C. Para que sea el doble de A, la punta debe medir lo mismo que A (ahora A ≈ ${Math.round(T.a)}° y la punta ≈ ${Math.round(T.c)}°): entonces el triángulo es isósceles.`; },
    bien: (v, p) => { const T = tejado(v, p); return `La punta y A miden ${Math.round(T.a)}°: el exterior en B es ${Math.round(T.ext)}°, el doble. Por eso la viga inclinada mide ${p.ab} m, igual que la base.`; },
  });

  // 5 · Las varillas que giran como compás (ensayo): una fija y otra que se corta, sobre una base. Al lanzar, las dos giran y
  // dejan su arco: se juntan arriba solo si la base es menor que las dos juntas. Se busca la más corta que todavía cierra.
  const CC = { A: [64, 176], u: 10 };
  const ccB = p => [CC.A[0] + p.c * CC.u, CC.A[1]];
  const giros = (x, p) => {
    if (x < p.c - p.a) return [90, 90];
    if (x >= p.c + p.a || x === p.c - p.a) return [0, 180];
    const cA = (p.a * p.a + p.c * p.c - x * x) / (2 * p.a * p.c), cB = (x * x + p.c * p.c - p.a * p.a) / (2 * x * p.c);
    return [Math.acos(cA) * 180 / Math.PI, 180 - Math.acos(cB) * 180 / Math.PI];
  };
  XG.ensayo('compas-cierra', {
    guia: [['drag', 'Corta la varilla de la derecha arrastrando su punta y toca ▶: las dos giran como un compás.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corta la varilla y lánzala.', alto: () => 214, ms: 2000,
    lanza: () => [312, 36],
    ini: () => ({ x: 2 }),
    asas: () => [{ k: 'x', min: 1, max: 14, paso: 1, teclaH: true, cara: XG.asa.h, en: (v, p) => [ccB(p)[0] + v.x * CC.u, CC.A[1]], de: (x, y, v, p) => (x - ccB(p)[0]) / CC.u }],
    logra: (v, p) => v.x === p.c - p.a + 1,
    resultado: (v, p) => {
      if (v.x < p.c - p.a) return `Con ${v.x} no se alcanzan: arriba queda un hueco.`;
      if (v.x >= p.c + p.a || v.x === p.c - p.a) return `Con ${v.x} se acuestan sobre la base: queda una línea, no un triángulo.`;
      return v.x === p.c - p.a + 1 ? `Con ${v.x} se juntan arriba: el marco cierra.` : `Con ${v.x} el marco cierra, pero una varilla más corta también cerraría.`;
    },
    sol: p => ({ x: p.c - p.a + 1 }), texto: p => `una varilla de ${p.c - p.a + 1}`,
    aviso: () => 'Las dos que giran tienen que pasar, juntas, del largo de la base. La más corta que cierra es la que apenas lo logra.',
    bien: (v, p) => `${p.a} + ${v.x} = ${p.a + v.x}, apenas más que ${p.c}: es la varilla más corta con la que el marco cierra.`,
    lee: (v, p) => `$${p.a} + ${v.x}$ frente a $${p.c}$`,
    dib(v, K, p, t, mem) {
      const { A } = CC, B = ccB(p), u = CC.u, [fa, fb] = giros(v.x, p), ta = 180 + (fa - 180) * t, tb = fb * t;
      let s = K.l(14, A[1], 326, A[1], 'lm') + barra(K, A, B, 'lf', 6) + K.t((A[0] + B[0]) / 2, A[1] + 22, `base ${p.c}`, 's tf');
      mem.rastros.forEach(r => { s += K.arc(B[0], B[1], r.v.x * u, 0, 180, 'lm rastro'); });
      if (t > 0) s += K.arc(A[0], A[1], p.a * u, ta, 180, 'lm d') + K.arc(B[0], B[1], v.x * u, 0, tb, 'lm d');
      const PA = K.at(A[0], A[1], p.a * u, ta), PB = K.at(B[0], B[1], v.x * u, tb);
      if (t >= 1 && v.x > p.c - p.a && v.x < p.c + p.a) s += K.p([A, B, PA], 'fa') + K.c(PA[0], PA[1], 5, 'fG');
      s += barra(K, A, PA, 'la', 6) + barra(K, B, PB, 'lg', 6) + K.c(A[0], A[1], 4.5, 'fk') + K.c(B[0], B[1], 4.5, 'fk');
      const ma = mezcla(A, PA, 0.5), mb = mezcla(B, PB, 0.5);
      s += K.t(ma[0] + (t ? -12 : 0), ma[1] + (t ? 0 : -12), p.a, 's ta') + K.t(mb[0] + (t ? 12 : 0), mb[1] + (t ? 0 : -12), N(v.x), 's tg');
      return s;
    },
  });

  // 6 · El brazo de un robot (respira mientras espera): la mano llega a lo que queda entre la resta y la suma de sus dos tramos.
  // Se ponen las dos cajas en el punto más cercano y en el más lejano que alcanza con el codo doblado.
  const BR = { S: [50, 168], u: 18 };
  const pose = (d, p) => {
    if (d >= p.a + p.b) return [0, 0];
    if (d <= p.a - p.b) return [60, 240];
    const th = Math.acos((p.a * p.a + d * d - p.b * p.b) / (2 * p.a * d)) * 180 / Math.PI, E = [p.a * Math.cos(R(th)), p.a * Math.sin(R(th))];
    return [th, Math.atan2(-E[1], d - E[0]) * 180 / Math.PI];
  };
  const alcanza = (d, p) => d > p.a - p.b && d < p.a + p.b;
  XG.tacto('brazo-alcance', {
    guia: [['drag', 'Arrastra cada caja por la mesa. Al comprobar, el brazo intenta tomarlas.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ n: 2, f: 12 }), alto: () => 226, pie: 'Pon las dos cajas sobre la mesa.', vive: true, ms: 2200,
    asas: () => ['n', 'f'].map(k => ({ k, min: 1, max: 13, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [BR.S[0] + v[k] * BR.u, 206], de: x => (x - BR.S[0]) / BR.u })),
    ok: (v, p) => v.n === p.a - p.b + 1 && v.f === p.a + p.b - 1,
    sol: p => ({ n: p.a - p.b + 1, f: p.a + p.b - 1 }), texto: p => `la caja dorada en ${p.a - p.b + 1} y la azul en ${p.a + p.b - 1}`,
    vivo: v => `cerca: ${N(v.n)} · lejos: ${N(v.f)}`,
    dib(v, K, p, f, mem) {
      const { S, u } = BR, y = S[1], re = reloj(mem), quieto = [72 + Math.sin(re * 1.6) * 3, -14 + Math.sin(re * 1.6 + 1) * 4];
      let s = K.l(14, y, 326, y, 'la gr') + K.r(S[0] - 16, y, 32, 14, 'fz', 3);
      for (let d = 1; d <= 13; d++) s += K.l(S[0] + d * u, y + 2, S[0] + d * u, y + 7, 'lm') + K.t(S[0] + d * u, y + 20, d, 's tm');
      const caja = (d, cls, ok) => K.r(S[0] + d * u - 9, y - 18, 18, 18, ok == null ? cls : ok ? 'bien' : 'mal', 2);
      s += caja(v.n, 'fg', f >= 0.5 ? alcanza(v.n, p) && v.n === p.a - p.b + 1 : null) + caja(v.f, 'fa', f >= 1 ? alcanza(v.f, p) && v.f === p.a + p.b - 1 : null);
      // La pose: quieto, luego hacia la caja cercana y luego hacia la lejana.
      const P1 = pose(v.n, p), P2 = pose(v.f, p), e = f <= 0.5 ? f * 2 : (f - 0.5) * 2, de = f <= 0.5 ? quieto : P1, a = f <= 0.5 ? P1 : P2;
      const th = de[0] + (a[0] - de[0]) * (f ? e : 0), ph = de[1] + (a[1] - de[1]) * (f ? e : 0);
      const H0 = [S[0], y - 6], E = K.at(H0[0], H0[1], p.a * u, th), T = K.at(E[0], E[1], p.b * u, ph);
      s += barra(K, H0, E, 'la', 7) + barra(K, E, T, 'lg', 6) + K.c(H0[0], H0[1], 6, 'fk') + K.c(E[0], E[1], 5, 'fk') + K.c(T[0], T[1], 4, 'fA');
      const m1 = mezcla(H0, E, 0.5), m2 = mezcla(E, T, 0.5);
      s += K.t(m1[0] - 12, m1[1], p.a, 's ta', 'end') + K.t(m2[0], m2[1] - 10, p.b, 's tg');
      return s;
    },
    aviso: (v, p) => `Con el codo doblado, la mano llega a más de ${p.a - p.b} (la resta) y a menos de ${p.a + p.b} (la suma). En la resta queda plegado; en la suma, estirado.`,
    bien: (v, p) => `De ${p.a - p.b + 1} a ${p.a + p.b - 1}: hombro, codo y mano forman un triángulo, y su tercer lado va entre la resta y la suma.`,
  });

  // 7 · En movimiento: la tijera. Se abre con el asa de arriba a la derecha; el ángulo marcado es su opuesto o su vecino. Al soltar
  // corta el papel.
  const TJ = [170, 116];
  const esq = (q, x) => ({ BL: x, TL: 180 - x, BR: 180 - x }[q]);
  const arcoDe = (q, x) => ({ BL: [180, 180 + x], TL: [x, 180], BR: [180 + x, 360] }[q]);
  XG.suelta('tijera-papel', {
    guia: [['turn', 'Abre la tijera con su asa y suéltala: corta el papel.', {}]],
    alto: 236, ms: 1200, pie: 'Abre la tijera y suéltala.',
    asa: () => ({ min: 10, max: 170, paso: 5, ini: 90, cara: XG.asa.xy, en: x => XPK.at(TJ[0], TJ[1], 84, x), de: (px, py) => { const g = g360(TJ, px, py); return g > 180 ? (g > 270 ? 10 : 170) : g; } }),
    meta: t => t.g,
    dib(t, x, K, p, f) {
      let s = K.r(26, 22, 288, 190, 'fc', 4);
      if (f > 0) { const a = K.at(TJ[0], TJ[1], 140 * f, x), b = K.at(TJ[0], TJ[1], 140 * f, x + 180); s += K.l(a[0], a[1], b[0], b[1], 'lf d'); }
      const [a0, a1] = arcoDe(t.esq, x), m = K.at(TJ[0], TJ[1], 58, (a0 + a1) / 2), va = esq(t.esq, x);
      s += K.sec(TJ[0], TJ[1], 42, a0, a1, 'fg') + K.t(m[0], m[1] + 5, f >= 1 ? `${N(va)}°` : '?', f >= 1 ? (va === t.mide ? 'to' : 'tf') : 'tg');
      s += K.sec(TJ[0], TJ[1], 22, 0, x, 'fa') + K.t(...K.at(TJ[0], TJ[1], 32, x / 2).map((q, i) => q + (i ? 4 : 0)), `${N(x)}°`, 's ta');
      const hoja = (g, cls) => { const P = K.at(TJ[0], TJ[1], 122, g), Q = K.at(TJ[0], TJ[1], 48, g + 180), O = K.at(TJ[0], TJ[1], 72, g + 180); return barra(K, P, Q, cls, 6) + `<circle class="xl ${cls}" cx="${K.n(O[0])}" cy="${K.n(O[1])}" r="13" style="stroke-width:5"/>`; };
      return s + hoja(0, 'lm') + hoja(x, 'la') + K.c(TJ[0], TJ[1], 4.5, 'fk');
    },
    falla: (t, x) => `Con ${N(x)}° arriba a la derecha, el marcado mide ${N(esq(t.esq, x))}°. ${t.esq === 'BL' ? 'El de enfrente por el vértice es igual al de arriba a la derecha.' : 'Es vecino del de arriba a la derecha: juntos suman 180°.'}`,
    cuenta: t => (t.esq === 'BL' ? `$${t.g}^\\circ$ (opuestos por el vértice)` : `$180^\\circ - ${t.mide}^\\circ = ${t.g}^\\circ$`),
  });

  // ───────────────────────────────────────────────────── Tales y semejanza ─────────────────────────────────────────────────────

  // 1 · Dos sombras y la niebla (ensayo, dos mundos): el sol mueve a la vez la sombra del palo y la del árbol; la copa está en la
  // niebla. Se sube la bandera a la altura de la copa y el viento se lleva la niebla.
  const SD = { y: 222, u: 11, palo: 70, arbol: 150, ks: [0.5, 0.75, 1, 1.25], sol: [[104, 28], [78, 40], [54, 58], [34, 82]] };
  const niebla = [[132, 66, 30], [168, 46, 32], [198, 78, 27], [150, 108, 32], [186, 124, 26], [124, 128, 22], [114, 92, 20]];
  const sdI = v => Math.max(0, Math.min(3, Math.round(v.s)));
  XG.ensayo('sol-dos-sombras', {
    guia: [['drag', 'Mueve el sol y sube la bandera. Toca ▶ y el viento se lleva la niebla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve el sol, sube la bandera y lanza.', alto: () => 262, ms: 1800,
    lanza: () => [312, 34],
    ini: () => ({ s: 0, h: 4 }),
    asas: () => [
      { k: 's', min: 0, max: 3, paso: 1, cara: XG.asa.xy, en: v => SD.sol[sdI(v)], de: (x, y) => SD.sol.map((q, i) => [Math.hypot(q[0] - x, q[1] - y), i]).sort((a, b) => a[0] - b[0])[0][1] },
      { k: 'h', min: 1, max: 18, paso: 0.5, cara: XG.asa.v, en: v => [SD.arbol + 24, SD.y - v.h * SD.u], de: (x, y) => (SD.y - y) / SD.u }],
    logra: (v, p) => v.h === p.H,
    resultado: (v, p) => (v.h === p.H ? 'Tu bandera tocó justo la copa.' : v.h < p.H ? 'La copa quedó por encima de tu bandera.' : 'Tu bandera quedó por encima de la copa.'),
    sol: p => ({ s: 2, h: p.H }), texto: p => `el árbol mide ${p.H} m`,
    aviso: () => 'A la misma hora, la sombra de cada cosa es su altura multiplicada por el mismo número. Mira cuánto da cada metro del palo y úsalo con la sombra del árbol.',
    bien: (v, p) => `Cuando la sombra del palo mide lo mismo que el palo, la del árbol mide lo mismo que el árbol: ${p.H} m. Con cualquier hora, la razón es la misma.`,
    lee: v => `tu bandera: $${v.h}$ m`,
    dib(v, K, p, t, mem) {
      const { y, u } = SD, k = SD.ks[sdI(v)], sol = SD.sol[sdI(v)];
      const pt = [SD.palo, y - p.palo * u], ps = SD.palo + p.palo * k * u, at = SD.arbol + p.H * k * u, top = y - p.H * u;
      let s = K.c(sol[0], sol[1], 11, 'fG');
      s += K.l(14, y, 326, y, 'la gr');
      s += barra(K, [SD.palo, y], [ps, y], 'lm', 5) + barra(K, [SD.arbol, y], [Math.min(at, 326), y], 'lm', 7);
      s += K.l(pt[0] - (ps - pt[0]) * 1.2, pt[1] - (y - pt[1]) * 1.2, ps, y, 'lg d');
      s += barra(K, [SD.palo, y], pt, 'la', 4) + K.t(SD.palo - 7, y - 8, `${p.palo} m`, 's ta', 'end');
      s += K.t((SD.palo + ps) / 2, y + 18, `${N(p.palo * k)} m`, 's tm') + K.t(Math.min((SD.arbol + at) / 2, 260), y + 34, `sombra ${N(p.H * k)} m`, 's tm');
      mem.rastros.forEach(r => { s += K.l(SD.arbol, y - r.v.h * u, SD.arbol + 30, y - r.v.h * u, 'lm rastro'); });
      if (t > 0) s += K.l(at, y, SD.arbol, top, 'lg d');
      s += barra(K, [SD.arbol, y], [SD.arbol, top], 'lm', 6) + K.c(SD.arbol, top, 16, 'fo');
      const op = Math.max(0, 1 - t), dx = 50 * t;
      if (op > 0) s += `<g opacity="${K.n(op)}">${niebla.map(([x, q, r]) => K.c(x + dx, q, r, 'fc sn')).join('')}</g>`;
      const fy = y - v.h * u, bien = t >= 1 && v.h === p.H;
      s += K.l(SD.arbol, fy, SD.arbol + 24, fy, t >= 1 ? (bien ? 'lo' : 'lf') : 'lg d') + K.p([[SD.arbol + 24, fy - 12], [SD.arbol + 44, fy - 6], [SD.arbol + 24, fy]], 'fG')
        + K.t(SD.arbol + 48, fy + 4, `${N(v.h)} m`, 's tg', 'start');
      return s;
    },
  });

  // 2 · El nudo de Tales: tres repisas paralelas cortan dos cuerdas. La de la derecha está estirada aparte (abajo): se pone el nudo
  // donde la cruzará la repisa del medio. Al comprobar, la cuerda vuela a su sitio y la repisa queda paralela o torcida.
  const NT = { L0: [30, 34], uL: 14, fL: 0.2, R0: [150, 34], sy: 214, sx: 30, sw: 270 };
  const nt = p => {
    const dir = [Math.sin(NT.fL), Math.cos(NT.fL)], largo = (p.a + p.b) * NT.uL, baja = largo * dir[1], larR = p.total * NT.uL, fR = Math.acos(Math.min(1, baja / larR));
    return { dir, L1: [NT.L0[0] + largo * dir[0], NT.L0[1] + baja], K2: [NT.L0[0] + p.a * NT.uL * dir[0], NT.L0[1] + p.a * NT.uL * dir[1]], R1: [NT.R0[0] + larR * Math.sin(fR), NT.L0[1] + baja] };
  };
  XG.tacto('nudo-tales', {
    guia: [['drag', 'Corre el nudo por la cuerda de abajo. Al comprobar, la cuerda vuela a su sitio.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ s: 10 }), alto: () => 236, pie: 'Corre el nudo por la cuerda estirada.',
    asas: p => [{ k: 's', min: 0.5, max: p.total - 0.5, paso: 0.5, teclaH: true, cara: XG.asa.h, en: (v, q) => [NT.sx + v.s * NT.sw / q.total, NT.sy], de: (x, y, v, q) => (x - NT.sx) * q.total / NT.sw }],
    ok: (v, p) => v.s * (p.a + p.b) === p.a * p.total,
    sol: p => ({ s: p.a * p.total / (p.a + p.b) }), texto: p => `el nudo a ${N(p.a * p.total / (p.a + p.b))} del extremo de arriba`,
    vivo: v => `nudo a ${N(v.s)} del extremo de arriba`,
    dib(v, K, p, f) {
      const G = nt(p), y3 = G.L1[1], y2 = G.K2[1], S0 = mezcla([NT.sx, NT.sy], NT.R0, f), S1 = mezcla([NT.sx + NT.sw, NT.sy], G.R1, f), nudo = mezcla(S0, S1, v.s / p.total);
      let s = K.l(14, NT.L0[1], 326, NT.L0[1], 'la gr') + K.l(14, y3, 326, y3, 'la gr') + K.l(14, y2, G.K2[0] + 34, y2, 'la gr');
      s += barra(K, NT.L0, G.L1, 'lg', 4) + K.c(G.K2[0], G.K2[1], 5, 'fG');
      const m1 = mezcla(NT.L0, G.K2, 0.5), m2 = mezcla(G.K2, G.L1, 0.5);
      s += K.t(m1[0] + 12, m1[1] + 4, p.a, 's tg', 'start') + K.t(m2[0] + 12, m2[1] + 4, p.b, 's tg', 'start');
      s += K.c(NT.R0[0], NT.R0[1], 4, 'fk') + K.c(G.R1[0], G.R1[1], 4, 'fk') + K.f(1 - f, K.t(NT.R0[0] + 8, NT.R0[1] + 18, 'aquí va la otra cuerda', 's tm', 'start'));
      s += barra(K, S0, S1, 'lg', 4);
      if (f <= 0) for (let i = 0; i <= p.total; i++) { const x = NT.sx + i * NT.sw / p.total; s += K.l(x, NT.sy + 4, x, NT.sy + (i % 5 ? 8 : 12), 'lm'); }
      s += K.f(1 - f, K.t(NT.sx, NT.sy - 10, 'arriba', 's tm', 'start') + K.t(NT.sx + NT.sw, NT.sy - 10, `mide ${p.total}`, 's tm', 'end'));
      s += K.f(f, barra(K, G.K2, nudo, v.s * (p.a + p.b) === p.a * p.total ? 'lo' : 'lf', 4));
      return s + K.c(nudo[0], nudo[1], 6, 'fG');
    },
    aviso: (v, p) => `En la cuerda de la izquierda el primer tramo es ${p.a} de ${p.a + p.b}; en la otra debe ser la misma parte de ${p.total}. Tu nudo dejó ${N(v.s)} de ${p.total}.`,
    bien: (v, p) => `${p.a} de ${p.a + p.b} es la misma parte que ${N(v.s)} de ${p.total}: la repisa del medio queda paralela (Tales).`,
  });

  // 3 · La barra de la carpa: una barra paralela a la base corta un triángulo pequeño arriba. Su largo no se ve mientras se mueve.
  const CP = { Bl: [60, 210], u: 16 };
  const cpA = p => [CP.Bl[0] + 90, CP.Bl[1] - Math.sqrt((p.lado * CP.u) ** 2 - 90 * 90)];
  const cpBr = p => [CP.Bl[0] + p.base * CP.u, CP.Bl[1]];
  XG.tacto('corta-paralela', {
    guia: [['drag', 'Sube o baja la barra por el lado de la carpa.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 3 }), alto: () => 236, pie: 'Corre la barra por el lado.',
    asas: p => [{ k: 'x', min: 1, max: p.lado - 1, paso: 1, cara: XG.asa.xy, en: (v, q) => mezcla(cpA(q), CP.Bl, v.x / q.lado), de: (x, y, v, q) => { const A = cpA(q), d = [CP.Bl[0] - A[0], CP.Bl[1] - A[1]]; return ((x - A[0]) * d[0] + (y - A[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]) * q.lado; } }],
    ok: (v, p) => p.base * v.x === p.barra * p.lado,
    sol: p => ({ x: p.barra * p.lado / p.base }), texto: p => `la barra a ${N(p.barra * p.lado / p.base)} de la punta`,
    vivo: v => `barra a ${N(v.x)} de la punta`,
    dib(v, K, p, f) {
      const A = cpA(p), Bl = CP.Bl, Br = cpBr(p), L = mezcla(A, Bl, v.x / p.lado), Rr = mezcla(A, Br, v.x / p.lado), largo = p.base * v.x / p.lado;
      let s = K.l(14, Bl[1], 326, Bl[1], 'lm') + K.p([A, Bl, Br], 'fa') + K.f(f, K.p([A, L, Rr], 'fg'));
      const nx = -(Bl[1] - A[1]), ny = Bl[0] - A[0], nl = Math.hypot(nx, ny);
      for (let i = 1; i < p.lado; i++) { const P = mezcla(A, Bl, i / p.lado); s += K.l(P[0], P[1], P[0] + nx / nl * 6, P[1] + ny / nl * 6, 'lm'); }
      const ml = mezcla(A, Bl, 0.5);
      s += K.t(ml[0] - 30, ml[1] - 4, `lado ${p.lado}`, 's ta', 'end') + K.t((Bl[0] + Br[0]) / 2, Bl[1] + 20, `base ${p.base}`, 's ta');
      s += barra(K, L, Rr, 'lg', 6) + K.c(A[0], A[1], 4, 'fk') + K.t(A[0], A[1] - 10, 'punta', 's tm');
      return s + K.f(f, K.t((L[0] + Rr[0]) / 2, L[1] - 9, N(largo), largo === p.barra ? 'b to' : 'b tf'));
    },
    aviso: (v, p) => (v.x === p.lado - p.barra * p.lado / p.base ? 'Contaste desde abajo: el triángulo pequeño es el de arriba, y su lado se cuenta desde la punta.' : `Con la barra a ${N(v.x)} de la punta, el triángulo de arriba es ${N(v.x)}/${p.lado} del grande: la barra mide ${p.base} · ${N(v.x)}/${p.lado} = ${N(p.base * v.x / p.lado)}.`),
    bien: (v, p) => `La barra está a ${N(v.x)} de ${p.lado} desde la punta: mide ${p.base} · ${N(v.x)}/${p.lado} = ${p.barra}, la misma parte de la base.`,
  });

  // 4 · El mosaico que se copia con baldosas del mismo tamaño: si el lado crece por k, las baldosas crecen por k · k.
  const CB = { o: [24, 44], t: 14, c: [100, 44] };
  XG.tacto('copia-baldosas', {
    guia: [['drag', 'Estira la esquina de la copia: crece sin deformarse.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ k: 1.5 }), alto: () => 216, pie: 'Estira la copia por su esquina.',
    asas: () => [{ k: 'k', min: 1, max: 5, paso: 0.5, cara: XG.asa.xy, en: (v, q) => [CB.c[0] + q.w * CB.t * v.k, CB.c[1] + q.h * CB.t * v.k], de: (x, y, v, q) => { const dx = q.w * CB.t, dy = q.h * CB.t; return ((x - CB.c[0]) * dx + (y - CB.c[1]) * dy) / (dx * dx + dy * dy); } }],
    ok: (v, p) => p.w * p.h * v.k * v.k === p.n,
    sol: p => ({ k: Math.sqrt(p.n / (p.w * p.h)) }), texto: p => `el lado por ${N(Math.sqrt(p.n / (p.w * p.h)))}`,
    vivo: v => `el lado por ${N(v.k)}`,
    dib(v, K, p, f) {
      const { o, t, c } = CB, W = p.w * t * v.k, H = p.h * t * v.k, n = p.w * p.h * v.k * v.k;
      let s = '';
      for (let i = 0; i < p.w; i++) for (let j = 0; j < p.h; j++) s += K.r(o[0] + i * t, o[1] + j * t, t, t, 'fg', 0);
      s += K.t(o[0] + p.w * t / 2, o[1] + p.h * t + 16, `${p.w * p.h} baldosas`, 's tg');
      s += K.r(c[0], c[1], W, H, 'fa', 2);
      if (f > 0) {
        let g = '';
        for (let x = c[0] + t; x < c[0] + W - 0.5; x += t) g += K.l(x, c[1], x, c[1] + H, 'lr');
        for (let y = c[1] + t; y < c[1] + H - 0.5; y += t) g += K.l(c[0], y, c[0] + W, y, 'lr');
        s += K.f(f, g + K.t(c[0] + W / 2, Math.min(c[1] + H + 18, 210), `${N(n)} baldosas`, n === p.n ? 'b to' : 'b tf'));
      }
      return s + K.t(c[0] + W - 8, c[1] + H - 8, `×${N(v.k)}`, 's ta', 'end') + K.t(c[0], c[1] - 10, 'la copia', 's tm', 'start');
    },
    aviso: (v, p) => `Con el lado por ${N(v.k)}, lo que cubre crece por ${N(v.k)} · ${N(v.k)} = ${N(v.k * v.k)}: la copia gasta ${N(p.w * p.h * v.k * v.k)} baldosas.`,
    bien: (v, p) => `El lado por ${N(v.k)} hace el área ${N(v.k * v.k)} veces mayor: ${p.w * p.h} · ${N(v.k * v.k)} = ${p.n} baldosas.`,
  });

  // 5 · El tanque que se llena (ensayo): con la maqueta se echan los litros pedidos en el tanque real. Si su lado crece por k,
  // le cabe k · k · k veces más: o se riega, o no se llena, o se llena justo.
  const MT = { o: [54, 178], u: 16, O: [184, 204] };
  const capa = (v, p) => p.litros * v.k ** 3;
  XG.ensayo('maqueta-tanque', {
    guia: [['drag', 'Estira el tanque por su esquina y toca ▶: le echan agua con la maqueta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Estira el tanque real y lánzalo.', alto: () => 236, ms: 2400,
    lanza: () => [314, 206],
    ini: () => ({ k: 1.5 }),
    asas: () => [{ k: 'k', min: 1, max: 5, paso: 0.5, cara: XG.asa.xy, en: v => [MT.O[0] + 13.856 * v.k, MT.O[1] - 22.4 * v.k], de: (x, y) => ((x - MT.O[0]) * 13.856 - (y - MT.O[1]) * 22.4) / (13.856 ** 2 + 22.4 ** 2) }],
    logra: (v, p) => capa(v, p) === p.meta,
    resultado: (v, p) => { const c = capa(v, p); return c === p.meta ? `Los ${p.meta} litros lo llenaron justo.` : c < p.meta ? `Le cabían ${N(c)} L: el agua se regó.` : `Echaron ${p.meta} L y no se llenó: le caben ${N(c)} L.`; },
    sol: p => ({ k: Math.cbrt(p.meta / p.litros) }), texto: p => `el lado por ${N(Math.cbrt(p.meta / p.litros))}`,
    aviso: () => 'Lo que guarda un tanque es un volumen: si el lado crece por k, el volumen crece por k · k · k. Busca cuántas maquetas deben caber en el grande.',
    bien: (v, p) => `Lado por ${N(v.k)}: volumen por ${N(v.k ** 3)}. ${p.litros} L · ${N(v.k ** 3)} = ${p.meta} L.`,
    lee: (v, p) => `le caben $${p.litros} \\cdot ${N(v.k)}^3$ L`,
    dib(v, K, p, t, mem) {
      const u = MT.u * v.k, c = capa(v, p), vol = p.meta * t, lleno = Math.min(1, vol / c);
      let s = K.l(14, 212, 326, 212, 'lm') + K.caja(MT.o, MT.u, 1, 1, 1, 'fg', false) + K.t(MT.o[0], MT.o[1] + 22, `maqueta: ${p.litros} L`, 's tg');
      mem.rastros.forEach(r => { s += K.caja(MT.O, MT.u * r.v.k, 1, 1, 1, 'fn rastro', false); });
      if (t > 0) s += K.caja(MT.O, u, 1, 1, lleno, 'ag', false);
      s += K.caja(MT.O, u, 1, 1, 1, 'fn', false) + K.t(MT.O[0], MT.O[1] + 22, `tanque real: ×${N(v.k)}`, 's ta');
      if (t > 0 && t < 1) {
        const top = K.iso(MT.O, u, 0.5, 0.5, 1.15), M = K.iso(MT.o, MT.u, 1, 0, 1.1);
        for (let i = 0; i < 5; i++) { const q = mezcla(M, top, ((t * 6 + i / 5) % 1)); s += K.c(q[0], q[1], 2.6, 'ag2'); }
        s += K.t(170, 28, `${Math.floor(p.meta / p.litros * t)} maquetas echadas`, 's tm');
      }
      if (t > 0 && vol > c) for (let i = 0; i < 6; i++) { const q = K.iso(MT.O, u, i % 2 ? 1.05 : -0.05, (i % 3) / 2, 1 - ((t * 3 + i / 6) % 1)); s += K.c(q[0], q[1], 2.8, 'ag2'); }
      return s;
    },
  });

  // 6 · La linterna (ensayo): la figura de cartón se corre por el riel y, al encender, su sombra crece en la pared en la misma razón
  // que la distancia. Es una homotecia con centro en la linterna.
  const LP = { O: [34, 122], pared: 300, riel: 228, c: 13 };
  const lu = p => (LP.pared - LP.O[0]) / p.D;
  XG.ensayo('linterna-pared', {
    guia: [['drag', 'Corre la figura por el riel y toca ▶: la linterna se enciende.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre la figura y enciende la linterna.', alto: () => 250, ms: 1500,
    lanza: () => [230, 32],
    ini: () => ({ d: 9 }),
    asas: p => [{ k: 'd', min: 1, max: p.D - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: (v, q) => [LP.O[0] + v.d * lu(q), LP.riel], de: (x, y, v, q) => (x - LP.O[0]) / lu(q) }],
    logra: (v, p) => v.d * p.veces === p.D,
    resultado: (v, p) => { const k = p.D / v.d; return k === p.veces ? 'La sombra llenó justo el marco.' : k > p.veces ? 'La sombra salió más grande que el marco.' : 'La sombra quedó más pequeña que el marco.'; },
    sol: p => ({ d: p.D / p.veces }), texto: p => `la figura a ${N(p.D / p.veces)} pasos de la linterna`,
    aviso: () => 'La sombra crece tantas veces como la pared está más lejos que la figura: pared ÷ figura. Busca dónde esa división da lo que pide el marco.',
    bien: (v, p) => `La pared está ${N(p.D / v.d)} veces más lejos que la figura: la sombra es ${N(p.D / v.d)} veces más alta. Es una homotecia con centro en la linterna.`,
    lee: (v, p) => `$${p.D} \\div ${N(v.d)}$`,
    dib(v, K, p, t, mem) {
      const { O, pared, riel, c } = LP, u = lu(p), x = O[0] + v.d * u, k = p.D / v.d;
      let s = K.l(pared, 14, pared, riel, 'la gr') + K.r(pared - 5, O[1] - c * p.veces, 10, 2 * c * p.veces, 'fn d', 1) + K.t(pared - 10, O[1] - c * p.veces - 8, 'marco', 's tm', 'end');
      s += K.l(14, riel, pared, riel, 'lm');
      for (let i = 0; i <= p.D; i++) s += K.l(O[0] + i * u, riel - 3, O[0] + i * u, riel + 3, 'lm') + (i % 2 ? '' : K.t(O[0] + i * u, riel + 17, i, 's tm'));
      mem.rastros.forEach(r => { const kk = Math.min(p.D / r.v.d, 8); s += K.l(pared + 7, O[1] - c * kk, pared + 7, O[1] + c * kk, 'lm rastro'); });
      if (t > 0) {
        const h = Math.min(c * k, 110);
        s += K.f(t * 0.6, K.p([O, [pared, O[1] - h], [pared, O[1] + h]], 'fg')) + K.f(t, K.l(O[0], O[1], pared, O[1] - h, 'lg') + K.l(O[0], O[1], pared, O[1] + h, 'lg') + barra(K, [pared, O[1] - h], [pared, O[1] + h], 'lf', 8));
      }
      s += K.l(x, O[1] + c, x, riel, 'lm') + K.p([[x - 7, O[1] + c], [x + 7, O[1] + c], [x, O[1] - c]], 'fz');
      return s + K.r(O[0] - 14, O[1] - 9, 16, 18, 'fz', 3) + K.c(O[0] + 4, O[1], 5, t > 0 ? 'fG' : 'fM');
    },
  });

  // 7 · En movimiento: la torre. Con la sombra de un palo y la de la torre a la misma hora, se sube la torre hasta su altura y, al
  // soltar, el rayo de sol dice si quedó bien.
  const ST = { y: 214, u: 7, palo: 40, torre: 118 };
  XG.suelta('sube-torre', {
    guia: [['fling', 'Sube la torre hasta su altura y suéltala: el rayo de sol la mide.', {}]],
    alto: 236, ms: 1400, pie: 'Sube la torre y suéltala.',
    asa: () => ({ min: 1, max: 24, paso: 1, ini: 4, cara: XG.asa.v, en: x => [ST.torre + 11, ST.y - x * ST.u], de: (px, py) => (ST.y - py) / ST.u }),
    meta: t => t.h,
    dib(t, x, K, p, f) {
      const { y, u } = ST, ps = ST.palo + t.sp * u, ts = ST.torre + t.st * u, top = [ST.torre, y - t.h * u];
      let s = K.c(30, 30, 10, 'fG') + K.l(14, y, 326, y, 'la gr');
      s += barra(K, [ST.palo, y], [ps, y], 'lm', 5) + barra(K, [ST.palo, y], [ST.palo, y - t.hp * u], 'la', 4) + K.t(ST.palo - 6, y - t.hp * u - 6, `${t.hp} m`, 's ta', 'end') + K.t((ST.palo + ps) / 2, y + 18, `${t.sp} m`, 's tm');
      s += barra(K, [ST.torre, y], [ts, y], 'lm', 7) + K.t((ST.torre + ts) / 2 + 10, y + 18, `sombra ${t.st} m`, 's tm');
      s += K.r(ST.torre - 11, y - x * u, 22, x * u, 'fz', 1) + K.t(ST.torre - 16, y - x * u + 4, `${N(x)} m`, 's ta', 'end');
      if (f > 0) {
        s += K.l(ps, y, ps + (ST.palo - ps) * f, y - t.hp * u * f, 'lg d') + K.l(ts, y, ts + (top[0] - ts) * f, y - t.h * u * f, 'lg');
        if (f >= 1) s += K.c(top[0], top[1], 5, x === t.h ? 'fo' : 'fF');
      }
      return s;
    },
    falla: (t, x) => `${x > t.h ? 'La torre quedó más alta que donde llega el rayo de sol.' : 'La torre quedó más baja que donde llega el rayo de sol.'} A la misma hora, altura ÷ sombra es igual en el palo y en la torre.`,
    cuenta: t => `$\\tfrac{${t.hp}}{${t.sp}} \\cdot ${t.st} = ${t.h}$`,
  });

  // ──────────────────────────────────────────────── Razones trigonométricas ────────────────────────────────────────────────

  // 1 · La rampa en la cuadrícula: largo fijo y seno pedido a la vez. Se ve el largo; el seno sale al comprobar.
  const RS = { O: [40, 202], u: 22 };
  XG.tacto('rampa-seno', {
    guia: [['drag', 'Arrastra la punta de la rampa por la cuadrícula.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ i: 4, j: 2 }), alto: () => 228, pie: 'Arrastra la punta de la rampa.',
    asas: () => [{ k: ['i', 'j'], min: [1, 1], max: [12, 8], paso: 1, cara: XG.asa.xy, en: v => [RS.O[0] + v.i * RS.u, RS.O[1] - v.j * RS.u], de: (x, y) => [(x - RS.O[0]) / RS.u, (RS.O[1] - y) / RS.u] }],
    ok: (v, p) => v.i * v.i + v.j * v.j === p.L * p.L && v.j === p.op,
    sol: p => ({ i: Math.sqrt(p.L * p.L - p.op * p.op), j: p.op }), texto: p => `sube ${p.op} y avanza ${N(Math.sqrt(p.L * p.L - p.op * p.op))}`,
    vivo: v => `rampa: ${N1(Math.hypot(v.i, v.j))} m`,
    dib(v, K, p, f) {
      const { O, u } = RS, T = [O[0] + v.i * u, O[1] - v.j * u], L = Math.hypot(v.i, v.j);
      let s = '';
      for (let i = 0; i <= 12; i++) s += K.l(O[0] + i * u, O[1], O[0] + i * u, O[1] - 8 * u, 'lr');
      for (let j = 0; j <= 8; j++) s += K.l(O[0], O[1] - j * u, O[0] + 12 * u, O[1] - j * u, 'lr');
      s += K.p([O, [T[0], O[1]], T], 'fa') + K.l(T[0], T[1], T[0], O[1], 'lm d') + barra(K, O, T, 'la', 5) + K.ang(O, [O[0] + 40, O[1]], T, 26, 'θ', 'fg', 's');
      s += K.r(T[0] - 4, T[1] - 14, 34, 14, 'fz', 2);
      const ok = v.j === p.op && L === p.L;
      return s + K.f(f, K.t(T[0] + 8, (T[1] + O[1]) / 2 + 4, N(v.j), 'tf', 'start') + K.t((O[0] + T[0]) / 2, O[1] + 18, N(v.i), 'tg') + K.t(O[0] + 10, 24, `sen θ = ${N(v.j)}/${N1(L)}`, ok ? 'to' : 'tf', 'start'));
    },
    aviso: v => `Tu rampa mide ${N1(Math.hypot(v.i, v.j))} y sube ${N(v.j)}: su seno es ${N(v.j)} ÷ ${N1(Math.hypot(v.i, v.j))}. El seno es lo que sube (el opuesto) entre la rampa (la hipotenusa).`,
    bien: (v, p) => `Sube ${N(v.j)} en una rampa de ${p.L}: seno = ${N(v.j)}/${p.L}, lo pedido. Avanza ${N(v.i)}, como pide Pitágoras.`,
  });

  // 2 · Toboganes gemelos: el grande tiene el mismo ángulo que el pequeño. Se estira su rampa (se ve su largo, no su altura).
  const TGm = { F: [122, 214], u: 8 };
  const tgDir = p => { const s = p.sube / p.rampa; return [Math.sqrt(1 - s * s), s]; };
  XG.tacto('tobogan-gemelo', {
    guia: [['drag', 'Estira la rampa del tobogán grande por su punta.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ L: 8 }), alto: () => 236, pie: 'Estira la rampa del grande.',
    asas: () => [{ k: 'L', min: 4, max: 30, paso: 1, cara: XG.asa.xy, en: (v, q) => { const [c, s] = tgDir(q); return [TGm.F[0] + v.L * TGm.u * c, TGm.F[1] - v.L * TGm.u * s]; }, de: (x, y, v, q) => { const [c, s] = tgDir(q); return ((x - TGm.F[0]) * c + (TGm.F[1] - y) * s) / TGm.u; } }],
    ok: (v, p) => v.L * p.sube === p.alto * p.rampa,
    sol: p => ({ L: p.alto * p.rampa / p.sube }), texto: p => `una rampa de ${N(p.alto * p.rampa / p.sube)} m`,
    vivo: v => `rampa del grande: ${N(v.L)} m`,
    dib(v, K, p, f) {
      const [c, sn] = tgDir(p), { F, u } = TGm, T = [F[0] + v.L * u * c, F[1] - v.L * u * sn], m0 = [22, 214], m1 = [22 + p.rampa * 10 * c, 214 - p.rampa * 10 * sn];
      let s = K.l(14, 214, 326, 214, 'la gr');
      s += barra(K, m0, m1, 'lg', 4) + K.l(m1[0], m1[1], m1[0], 214, 'lm') + K.t(m1[0] + 5, (m1[1] + 214) / 2 + 4, `${p.sube} m`, 's tm', 'start') + K.t((m0[0] + m1[0]) / 2 - 4, (m0[1] + m1[1]) / 2 - 8, `${p.rampa} m`, 's tg', 'end');
      for (let i = 1; i <= v.L; i++) { const P = [F[0] + i * u * c, F[1] - i * u * sn]; s += K.l(P[0], P[1], P[0] - sn * (i % 5 ? 4 : 8), P[1] - c * (i % 5 ? 4 : 8), 'lm'); }
      s += barra(K, F, T, 'la', 6) + K.r(T[0] - 2, T[1] - 4, 26, 8, 'fz', 2) + K.ang(F, [F[0] + 40, F[1]], T, 24, '', 'fg') + K.ang(m0, [m0[0] + 30, 214], m1, 14, '', 'fg');
      return s + K.f(f, K.l(T[0], T[1], T[0], 214, 'lf d') + K.t(T[0] + 8, (T[1] + 214) / 2, `${N(v.L * sn)} m`, v.L * p.sube === p.alto * p.rampa ? 'to' : 'tf', 'start'));
    },
    aviso: (v, p) => `Con el mismo ángulo, en los dos toboganes lo que sube ÷ la rampa vale ${p.sube}/${p.rampa}. Con ${N(v.L)} m de rampa sube ${N(v.L * p.sube / p.rampa)} m.`,
    bien: (v, p) => `Mismo ángulo, misma razón: ${p.alto} ÷ ${N(v.L)} = ${p.sube} ÷ ${p.rampa}. El tamaño no cambia el seno.`,
  });

  // 3 · El haz del faro (ensayo, el mar se mueve): se baja el haz un ángulo y se enciende. Cada intento deja su rastro.
  const FH = { L: [52, 64], mar: 194, u: 6.5 };
  const caeEn = g => FH.L[0] + (FH.mar - FH.L[1]) / Math.tan(R(Math.max(0.5, g)));
  const barcoX = p => FH.L[0] + p.d * FH.u;
  XG.ensayo('faro-haz', {
    guia: [['turn', 'Baja el haz del faro con su asa y toca ▶ para encenderlo.', {}]],
    pie: 'Baja el haz y enciende el faro.', alto: () => 232, ms: 1800, vive: true,
    lanza: () => [312, 30],
    ini: () => ({ g: 10 }),
    asas: () => [{ k: 'g', min: 5, max: 85, paso: 5, cara: XG.asa.xy, en: v => XPK.at(FH.L[0], FH.L[1], 48, -v.g), de: (x, y) => -giro(FH.L, x, y) }],
    logra: (v, p) => v.g === p.g,
    resultado: (v, p) => (v.g === p.g ? 'El haz alumbró el barco.' : caeEn(v.g) < barcoX(p) ? 'El haz cayó al agua antes del barco.' : 'El haz pasó por encima del barco y cayó más lejos.'),
    sol: p => ({ g: p.g }), texto: p => `bajar el haz ${p.g}°`,
    aviso: () => 'El ángulo que baja el haz es el mismo con que el barco ve la luz (alternos): desde el barco, la altura del faro queda enfrente y la distancia, al lado. Esa razón es la tangente.',
    bien: (v, p) => `${p.h} ÷ ${p.d} ≈ ${N(p.h / p.d)}, la tangente de ${v.g}°: el haz cae justo en el barco.`,
    lee: v => `el haz baja $${N(v.g)}^\\circ$`,
    dib(v, K, p, t, mem) {
      const { L, mar } = FH, re = reloj(mem), bx = barcoX(p), sube = Math.sin(re * 1.8) * 1.5;
      const fin = g => { const x = caeEn(g); return x <= 326 ? [x, mar] : [326, L[1] + (326 - L[0]) * Math.tan(R(g))]; };
      const ola = [];
      for (let x = 14; x <= 326; x += 8) ola.push([x, mar + Math.sin(x / 13 + re * 2) * 1.6]);
      let s = K.p([...ola, [326, 226], [14, 226]], 'ag') + K.pl(ola, 'la');
      s += K.p([[30, mar + 2], [34, 150], [72, 160], [84, mar + 2]], 'fz') + K.r(44, L[1], 16, 150 - L[1], 'fc', 0) + K.r(40, L[1] - 14, 24, 14, 'fz', 2);
      s += K.l(L[0], L[1], 326, L[1], 'lm d') + K.cota(24, L[1], 24, mar, `${p.h} m`) + K.t((L[0] + bx) / 2, mar + 24, `${p.d} m`, 's ta');
      mem.rastros.forEach(r => { const E = fin(r.v.g); s += K.l(L[0], L[1], E[0], E[1], 'lm d rastro'); });
      const g = t > 0 ? v.g * t : v.g, E = fin(Math.max(0.5, g));
      if (t > 0) {
        const E1 = fin(Math.max(0.5, g - 2)), E2 = fin(g + 2);
        s += K.p([L, E1, E2], 'fg') + K.l(L[0], L[1], E[0], E[1], 'lg');
        if (t >= 1 && E[1] >= mar - 1) s += `<ellipse class="xf fG" cx="${K.n(E[0])}" cy="${K.n(mar)}" rx="12" ry="3" opacity=".7"/>`;
      } else {
        const M = K.at(L[0], L[1], 48, -v.g);
        s += K.l(L[0], L[1], M[0], M[1], 'lg d') + K.ang(L, [L[0] + 40, L[1]], M, 26, `${N(v.g)}°`, 'fg', 's tg');
      }
      const lit = t >= 1 && v.g === p.g;
      s += `<g transform="translate(0 ${K.n(sube)})">${lit ? K.c(bx, mar - 8, 16, 'fG') : ''}${K.p([[bx - 16, mar - 4], [bx + 16, mar - 4], [bx + 10, mar + 4], [bx - 10, mar + 4]], 'fz')}${K.p([[bx, mar - 24], [bx, mar - 6], [bx + 12, mar - 6]], 'fc')}</g>`;
      return s + K.c(L[0], L[1], 5, t > 0 ? 'fG' : 'fM');
    },
  });

  // 4 · La mirada a la azotea: Sofía camina hasta ver el borde de la azotea a 45°. La mirada sale de sus ojos, no del suelo.
  const OA = { y: 226, u: 9, ed: 300 };
  XG.tacto('ojos-azotea', {
    guia: [['drag', 'Arrastra a Sofía por el suelo, acercándola o alejándola del edificio.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ d: 8 }), alto: () => 250, pie: 'Camina hasta el punto justo.',
    asas: () => [{ k: 'd', min: 5, max: 30, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [OA.ed - v.d * OA.u, 240], de: x => (OA.ed - x) / OA.u }],
    ok: (v, p) => Math.abs(v.d - (p.H - p.ojos)) < 1e-6,
    sol: p => ({ d: p.H - p.ojos }), texto: p => `a ${N(p.H - p.ojos)} m del edificio`,
    vivo: v => `a ${N(v.d)} m del edificio`,
    dib(v, K, p, f) {
      const { y, u, ed } = OA, x = ed - v.d * u, ye = y - p.ojos * u, techo = y - p.H * u, llega = ye - v.d * u;
      let s = K.l(14, y, 326, y, 'la gr') + K.r(ed, techo, 26, y - techo, 'fz', 0);
      for (let j = techo + 14; j < y - 10; j += 18) s += K.r(ed + 6, j, 6, 8, 'fc', 1) + K.r(ed + 15, j, 6, 8, 'fc', 1);
      s += K.t(ed - 6, techo + 4, `${p.H} m`, 's ta', 'end');
      for (let d = 0; d <= 30; d++) s += K.l(ed - d * u, y + 2, ed - d * u, y + (d % 5 ? 5 : 9), 'lm') + (d % 5 || !d ? '' : K.t(ed - d * u, y + 21, d, 's tm'));
      s += K.c(x, ye - 3, 4, 'fk') + K.l(x, ye + 1, x, y - 6, 'la') + K.l(x, y - 6, x - 4, y, 'la') + K.l(x, y - 6, x + 4, y, 'la') + K.c(x + 2, ye - 3, 1.4, 'fG');
      s += K.f(f, K.l(x, ye, ed, llega, Math.abs(llega - techo) < 0.5 ? 'lo' : 'lf') + K.l(x, ye, ed, ye, 'lm d') + K.ang([x, ye], [x + 30, ye], [ed, llega], 20, '45°', 'fg', 's tg') + K.c(ed, llega, 4, 'fG'));
      return s;
    },
    aviso: (v, p) => (Math.abs(v.d - p.H) < 1e-6 ? `Olvidaste los ojos: la mirada sale a ${p.ojos} m del suelo, así que sube ${p.ojos} m menos.` : `A 45° la mirada sube lo mismo que avanza: desde ${N(v.d)} m llega a ${N(p.ojos + v.d)} m de altura, y la azotea está a ${p.H} m.`),
    bien: (v, p) => `Desde los ojos (${p.ojos} m) faltan ${N(p.H - p.ojos)} m. A 45° la tangente es 1: hay que estar a esa misma distancia, ${N(v.d)} m.`,
  });

  // 5 · La noria (ensayo): se escoge la cabina y se pone a andar; su altura se dibuja como una onda. Dos condiciones: a cierta
  // altura sobre el eje y bajando.
  const NR = { C: [84, 124], r: 56, gx: 168, gw: 150 };
  XG.ensayo('noria-seno', {
    guia: [['turn', 'Arrastra la cabina por la rueda y toca ▶: la noria gira y dibuja su altura.', {}]],
    pie: 'Escoge la cabina y pon a andar la noria.', alto: () => 236, ms: 2600,
    lanza: () => [312, 214],
    ini: () => ({ a: 0 }),
    asas: () => [{ k: 'a', min: 0, max: 345, paso: 15, cara: XG.asa.xy, en: v => XPK.at(NR.C[0], NR.C[1], NR.r, v.a), de: (x, y) => g360(NR.C, x, y) }],
    logra: (v, p) => Math.abs(p.r * Math.sin(R(v.a)) - p.h) < 1e-9 && Math.cos(R(v.a)) < 0,
    resultado: (v, p) => { const h = p.r * Math.sin(R(v.a)), c = Math.cos(R(v.a)); return `Salió a ${N1(Math.abs(h))} m ${h >= 0 ? 'sobre' : 'bajo'} el eje, ${Math.abs(c) < 1e-9 ? (h > 0 ? 'en lo más alto' : 'en lo más bajo') : c < 0 ? 'bajando' : 'subiendo'}.`; },
    sol: p => ({ a: 180 - Math.asin(p.h / p.r) * 180 / Math.PI }), texto: p => `la cabina a ${N(180 - Math.asin(p.h / p.r) * 180 / Math.PI)}°, a la izquierda y arriba`,
    aviso: () => 'La altura sobre el eje es el radio por el seno del ángulo. La rueda gira al revés del reloj: bajan las cabinas del lado izquierdo.',
    bien: (v, p) => `sen ${N(v.a)}° = ${N(p.h / p.r)}: sale a ${p.h} m sobre el eje y la rueda la lleva hacia abajo. Su altura dibuja una onda que se repite en cada vuelta.`,
    lee: (v, p) => `altura $= ${p.r} \\operatorname{sen} ${N(v.a)}^\\circ$`,
    dib(v, K, p, t, mem) {
      const { C, r, gx, gw } = NR, gira = 360 * t, onda = (a, hasta) => { const q = []; for (let i = 0; i <= 48 * hasta; i++) { const s = i / 48; q.push([gx + gw * s, C[1] - r * Math.sin(R(a + 360 * s))]); } return q; };
      let s = K.l(C[0] - 40, 214, C[0], C[1], 'lm gr') + K.l(C[0] + 40, 214, C[0], C[1], 'lm gr') + K.l(14, 214, 160, 214, 'lm');
      s += `<circle class="xl la" cx="${C[0]}" cy="${C[1]}" r="${r}"/>`;
      for (let k = 0; k < 360; k += 15) { const P = K.at(C[0], C[1], r, k + gira); s += k % 45 ? K.c(P[0], P[1], 1.6, 'fM') : K.l(C[0], C[1], P[0], P[1], 'lr') + K.c(P[0], P[1], 4, 'fc'); }
      s += K.ar(...K.at(C[0], C[1], r + 12, 70), ...K.at(C[0], C[1], r + 12, 110), 'lm') + K.t(C[0], C[1] - r - 22, 'gira así', 's tm');
      s += K.l(C[0], C[1], gx + gw, C[1], 'lm d') + K.t(gx + gw, C[1] - 6, 'eje', 's tm', 'end') + K.l(gx, C[1] - r - 8, gx, C[1] + r + 8, 'lm') + K.t(gx + 4, C[1] - r - 12, 'altura', 's tm', 'start');
      s += K.t(C[0] + r / 2, C[1] + 16, `${p.r} m`, 's tm');
      mem.rastros.forEach(q => { s += K.pl(onda(q.v.a, 1), 'lm rastro'); });
      if (t > 0) { const q = onda(v.a, t); s += K.pl(q, 'lg') + K.c(q[q.length - 1][0], q[q.length - 1][1], 4, 'fG'); }
      const P = K.at(C[0], C[1], r, v.a + gira);
      return s + K.r(P[0] - 7, P[1] - 5, 14, 12, 'fA', 3) + K.c(C[0], C[1], 4, 'fk');
    },
  });

  // 6 · La cometa (el viento la mece): se inclina la cuerda; el punto del suelo bajo la cometa sale al comprobar.
  const CM = { M: [40, 206], L: 180 };
  XG.tacto('cometa-cuerda', {
    guia: [['turn', 'Inclina la cuerda arrastrando la cometa.', {}]],
    ini: () => ({ g: 20 }), alto: () => 232, pie: 'Inclina la cuerda de la cometa.', vive: true,
    asas: () => [{ k: 'g', min: 15, max: 85, paso: 5, cara: XG.asa.xy, en: v => XPK.at(CM.M[0], CM.M[1], CM.L, v.g), de: (x, y) => giro(CM.M, x, y) }],
    ok: (v, p) => Math.abs(p.L * Math.cos(R(v.g)) - p.d) < 1e-9,
    sol: p => ({ g: Math.round(Math.acos(p.d / p.L) * 180 / Math.PI) }), texto: p => `la cuerda a ${N(Math.acos(p.d / p.L) * 180 / Math.PI)}° del suelo`,
    vivo: v => `la cuerda forma $${N(v.g)}^\\circ$ con el suelo`,
    dib(v, K, p, f, mem) {
      const { M, L } = CM, re = f ? 0 : reloj(mem), P = K.at(M[0], M[1], L, v.g), w = [Math.sin(re * 2.1) * 3, Math.cos(re * 1.7) * 2], Q = [P[0] + w[0], P[1] + w[1]], m = mezcla(M, Q, 0.55);
      let s = K.l(14, 214, 326, 214, 'la gr') + `<path class="xl la" d="M${M[0]} ${M[1]} Q${K.n(m[0])} ${K.n(m[1])} ${K.n(Q[0])} ${K.n(Q[1])}"/>`;
      s += K.ang(M, [M[0] + 40, M[1]], P, 30, `${N(v.g)}°`, 'fg', 's tg') + K.c(M[0], M[1], 4, 'fk') + K.l(M[0], M[1] + 1, M[0], 214, 'la');
      s += K.p([[Q[0], Q[1] - 14], [Q[0] + 10, Q[1]], [Q[0], Q[1] + 16], [Q[0] - 10, Q[1]]], 'fg') + K.pl([[Q[0], Q[1] + 16], [Q[0] - 6, Q[1] + 26], [Q[0] + 4, Q[1] + 34]], 'lm');
      const d = p.L * Math.cos(R(v.g));
      return s + K.f(f, K.l(P[0], P[1], P[0], 214, 'lm d') + barra(K, [M[0], 214], [P[0], 214], Math.abs(d - p.d) < 1e-9 ? 'lo' : 'lf', 4) + K.t((M[0] + P[0]) / 2, 228, `${N1(d)} m`, 's'));
    },
    aviso: (v, p) => `Con ${N(v.g)}° el punto bajo la cometa queda a ${N1(p.L * Math.cos(R(v.g)))} m: es la cuerda por el coseno, el lado que toca el ángulo.`,
    bien: (v, p) => `cos ${N(v.g)}° = ${N(p.d / p.L)}: el punto bajo la cometa queda a ${p.d} m de la mano.`,
  });

  // 7 · En movimiento: la grúa. Con el largo del brazo y lo que se pide (alto, afuera, o los dos iguales), se inclina y se suelta.
  const GR = { P: [70, 196], L: 150 };
  XG.suelta('grua-brazo', {
    guia: [['fling', 'Inclina el brazo de la grúa y suéltalo: deja la carga.', {}]],
    alto: 232, ms: 1300, pie: 'Inclina el brazo y suéltalo.',
    asa: () => ({ min: 10, max: 80, paso: 5, ini: 10, cara: XG.asa.xy, en: x => XPK.at(GR.P[0], GR.P[1], GR.L, x), de: (px, py) => giro(GR.P, px, py) }),
    meta: t => t.g,
    dib(t, x, K, p, f) {
      const { P, L } = GR, T = K.at(P[0], P[1], L, x), B = K.at(P[0], P[1], 34, x + 180), alto = t.L * Math.sin(R(x)), afuera = t.L * Math.cos(R(x)), baja = 16 + 20 * f;
      let s = K.l(14, 214, 326, 214, 'lm') + K.r(P[0] - 8, P[1], 16, 214 - P[1], 'fz', 0) + K.l(P[0], P[1], 326, P[1], 'lm d') + K.t(326, P[1] - 6, 'eje', 's tm', 'end');
      s += barra(K, B, T, 'la', 7) + K.r(B[0] - 9, B[1] - 6, 18, 14, 'fz', 2) + K.c(P[0], P[1], 5, 'fk');
      s += K.l(T[0], T[1], T[0], T[1] + baja, 'lm') + K.r(T[0] - 9, T[1] + baja, 18, 12, 'fg', 2);
      const mb = mezcla(P, T, 0.55);
      s += K.ang(P, [P[0] + 40, P[1]], T, 26, x < 25 ? '' : `${N(x)}°`, 'fa', 's ta') + (x < 25 ? K.t(P[0] + 36, P[1] + 14, `${N(x)}°`, 's ta', 'start') : '') + K.t(mb[0] - 6, mb[1] - 10, `${t.L} m`, 's ta', 'end');
      return s + K.f(f, K.l(T[0], T[1], T[0], P[1], 'lf d') + K.t(T[0] + 8, (T[1] + P[1]) / 2, `${N1(alto)} m`, 's tf', 'start') + K.t((P[0] + T[0]) / 2, P[1] + 14, `${N1(afuera)} m`, 's tg'));
    },
    falla: (t, x) => `Con ${N(x)}° la punta queda ${N1(t.L * Math.sin(R(x)))} m sobre el eje y ${N1(t.L * Math.cos(R(x)))} m afuera. ${{ alto: 'La altura es el brazo por el seno.', lejos: 'Lo de afuera es el brazo por el coseno.', igual: 'Alto y afuera iguales: la tangente vale 1.' }[t.pide] || ''}`,
    cuenta: t => `$${t.c}$`,
  });

  return { N, giro, entre, tramo, zig, esquinas, tejado, giros, pose, nt };
})();
