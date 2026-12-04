// Preicfes · Matemáticas · mundo icf-ma-espacio: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
//   Lección 1 · estudio de espejos: el espejo que se coloca, el clavo del giro, el caleidoscopio, el proyector, el orden de dos
//     movimientos, el vitral que se amplía y la veleta.
//   Lección 2 · taller de cajas: el molde que se dobla en vivo, las sombras de una torre, la mesa que gira, la carpa que cierra,
//     la etiqueta que se enrolla, el molde que se repara y el dado que rueda. Trae su propio motor 3D mínimo (V3) y el plegado de
//     moldes de cubo (MOLDE), que el armazón no tenía.
//   Lección 3 · radar y coordenadas: el barco del radar, la estaca del cuadrado, el contraejemplo del radio, el dron atado al
//     rincón, la antena entre dos pueblos, el regreso en la niebla y el faro.
const MAESP = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');   // en pantalla
  const T = x => String(Math.round(x * 100) / 100);                      // en TeX
  const ease = t => 1 - (1 - t) * (1 - t);
  const suave = t => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));
  const casi = (a, b) => Math.abs(a - b) < 1e-6;
  const mismo = (A, B) => A.length === B.length && A.every(p => B.some(q => casi(p[0], q[0]) && casi(p[1], q[1])));
  const r6 = x => Math.round(x * 1e6) / 1e6;
  const gira = ([x, y], [cx, cy], g) => { const a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), dx = x - cx, dy = y - cy; return [r6(cx + dx * c - dy * s), r6(cy + dx * s + dy * c)]; };
  const ang = (x, y, cx, cy) => (Math.atan2(cy - y, x - cx) * 180 / Math.PI + 360) % 360;   // en pantalla, contra el reloj
  const vuelta = g => (g > 352.5 ? 0 : g);
  // Plano cartesiano en pantalla.
  const plano = G => ({ ...G, X: x => G.ox + x * G.u, Y: y => G.oy - y * G.u, gx: sx => (sx - G.ox) / G.u, gy: sy => (G.oy - sy) / G.u });
  const red = (K, G, num = true) => {
    let s = K.r(G.X(G.x0) - 6, G.Y(G.y1) - 6, (G.x1 - G.x0) * G.u + 12, (G.y1 - G.y0) * G.u + 12, 'fc', 8);
    for (let i = G.x0; i <= G.x1; i++) s += K.l(G.X(i), G.Y(G.y0), G.X(i), G.Y(G.y1), i === 0 ? 'lm' : 'lr');
    for (let j = G.y0; j <= G.y1; j++) s += K.l(G.X(G.x0), G.Y(j), G.X(G.x1), G.Y(j), j === 0 ? 'lm' : 'lr');
    if (num) {
      if (G.y0 <= 0 && G.y1 >= 0) for (let i = G.x0; i <= G.x1; i++) if (i && i % 2 === 0) s += K.t(G.X(i), G.Y(0) + 13, N(i), 's tm');
      if (G.x0 <= 0 && G.x1 >= 0) for (let j = G.y0; j <= G.y1; j++) if (j && j % 2 === 0) s += K.t(G.X(0) - 4, G.Y(j) + 4, N(j), 's tm', 'end');
    }
    return s;
  };
  const pts = (G, P) => P.map(([x, y]) => [G.X(x), G.Y(y)]);
  const lado = (dx, dy) => [dx > 0 ? `${N(dx)} a la derecha` : dx < 0 ? `${N(-dx)} a la izquierda` : '', dy > 0 ? `${N(dy)} hacia arriba` : dy < 0 ? `${N(-dy)} hacia abajo` : ''].filter(Boolean).join(' y ');
  const G1 = plano({ x0: -6, x1: 6, y0: -4, y1: 4, u: 24, ox: 170, oy: 120 });
  const enRed = v => [G1.X(v.x), G1.Y(v.y)];
  const deRed = (x, y) => [G1.gx(x), G1.gy(y)];

  // ───────────────────────────── Lección 1 · estudio de espejos ─────────────────────────────

  // 1 · El espejo que se coloca: se corre y se gira un espejo; al comprobar, la figura se dobla sobre él y cae (o no) en la silueta.
  // El error típico, reflejar en el eje equivocado o en una recta que no pasa por la mitad, se ve al doblarse.
  const NORM = { 0: [0, 1], 45: [-1, 1], 90: [1, 0], 135: [1, 1] };
  const A4 = a => [0, 45, 90, 135].reduce((b, c) => (Math.abs(c - a) < Math.abs(b - a) ? c : b), 0);
  const refleja = (P, a, d) => { const [nx, ny] = NORM[A4(a)], k = (nx * P[0] + ny * P[1] - d) / (nx * nx + ny * ny); return [r6(P[0] - 2 * k * nx), r6(P[1] - 2 * k * ny)]; };
  const pie = (a, d) => { const [nx, ny] = NORM[A4(a)], q = nx * nx + ny * ny; return [d * nx / q, d * ny / q]; };
  const recta = (a, d, tex) => {
    const A = A4(a), m = tex ? '-' : '−', s = Math.abs(d) < 1e-9 ? '' : d > 0 ? ` + ${T(d)}` : ` ${m} ${T(-d)}`, v = tex ? T(d) : N(d);
    return A === 0 ? `y = ${v}` : A === 90 ? `x = ${v}` : A === 45 ? `y = x${s}` : `y = ${m}x${s}`;
  };
  const recorta = (F, t, G) => {
    let lo = -1e9, hi = 1e9;
    [[F[0], t[0], G.x0, G.x1], [F[1], t[1], G.y0, G.y1]].forEach(([f, d, a, b]) => {
      if (Math.abs(d) < 1e-9) { if (f < a - 1e-9 || f > b + 1e-9) { lo = 1; hi = 0; } } else { const s1 = (a - f) / d, s2 = (b - f) / d; lo = Math.max(lo, Math.min(s1, s2)); hi = Math.min(hi, Math.max(s1, s2)); }
    });
    return lo > hi ? null : [[F[0] + lo * t[0], F[1] + lo * t[1]], [F[0] + hi * t[0], F[1] + hi * t[1]]];
  };
  const espejo = (K, a, d) => {
    const [nx, ny] = NORM[A4(a)], seg = recorta(pie(a, d), [-ny, nx], G1);
    if (!seg) return '';
    const [[x1, y1], [x2, y2]] = pts(G1, seg), L = Math.hypot(x2 - x1, y2 - y1) || 1, ox = -(y2 - y1) / L * 3, oy = (x2 - x1) / L * 3;
    return `<line class="xl lr" x1="${K.n(x1 + ox)}" y1="${K.n(y1 + oy)}" x2="${K.n(x2 + ox)}" y2="${K.n(y2 + oy)}" style="stroke-width:5"/>` + K.l(x1, y1, x2, y2, 'la gr');
  };
  const silEsp = p => p.fig.map(P => refleja(P, p.a, p.d));
  XG.tacto('espejo-silueta', {
    guia: [['drag', 'Corre el espejo y gíralo con su otra asa; al comprobar, la figura se dobla sobre él.', { tile: '●', slot: 'ahí' }]],
    pie: 'Coloca el espejo: una asa lo corre y la otra lo gira.', alto: () => 236,
    ini: p => ({ a: p.ini[0], d: p.ini[1] }),
    asas: () => [
      { k: 'd', min: -4, max: 4, paso: 0.5, cara: XG.asa.xy, en: v => { const F = pie(v.a, v.d); return [G1.X(F[0]), G1.Y(F[1])]; }, de: (x, y, v) => { const [nx, ny] = NORM[A4(v.a)]; return nx * G1.gx(x) + ny * G1.gy(y); } },
      { k: 'a', min: 0, max: 135, paso: 45, cara: XG.asa.punto, en: v => { const F = pie(v.a, v.d); return XPK.at(G1.X(F[0]), G1.Y(F[1]), 72, A4(v.a)); }, de: (x, y, v) => { const F = pie(v.a, v.d), g = ang(x, y, G1.X(F[0]), G1.Y(F[1])) % 180; return g > 157.5 ? 0 : g; } },
    ],
    ok: (v, p) => mismo(p.fig.map(P => refleja(P, v.a, v.d)), silEsp(p)),
    sol: p => ({ a: p.a, d: p.d }), texto: p => `el espejo sobre la recta ${recta(p.a, p.d)}`,
    vivo: v => `$\\text{espejo: } ${recta(v.a, v.d, true)}$`,
    dib(v, K, p, f) {
      const sil = silEsp(p), img = p.fig.map(P => refleja(P, v.a, v.d));
      let s = red(K, G1) + K.p(pts(G1, sil), 'fn d') + K.p(pts(G1, p.fig), 'fa') + espejo(K, v.a, v.d);
      if (f > 0) {
        const e = suave(f), mid = p.fig.map((P, i) => [P[0] + (img[i][0] - P[0]) * e, P[1] + (img[i][1] - P[1]) * e]);
        s += K.f(Math.min(1, f * 2), p.fig.map((P, i) => K.l(G1.X(P[0]), G1.Y(P[1]), G1.X(img[i][0]), G1.Y(img[i][1]), 'lm d')).join(''));
        s += K.p(pts(G1, mid), f >= 1 ? (mismo(img, sil) ? 'fo' : 'ff') : 'fg');
      }
      return s;
    },
    aviso: (v, p) => (A4(v.a) === A4(p.a)
      ? 'La dirección del espejo va bien, pero no pasa por la mitad entre cada punto y su silueta: cada uno debe quedar igual de lejos del espejo.'
      : 'Al doblarse, la figura cayó volteada hacia otro lado: la línea que une cada punto con su silueta debe cruzar el espejo en ángulo recto.'),
    bien: () => 'Cada vértice y su copia quedan igual de lejos del espejo, y la línea que los une lo cruza en ángulo recto.',
    lee: v => `$${recta(v.a, v.d, true)}$`,
  });

  // 2 · El clavo del giro (ensayo): se clava el centro y la figura gira un cuarto de vuelta; cada intento deja su huella.
  const silGiro = p => p.fig.map(P => gira(P, p.c, p.g));
  const caeGiro = (v, p) => mismo(p.fig.map(P => gira(P, [v.x, v.y], p.g)), silGiro(p));
  XG.ensayo('centro-giro', {
    guia: [['drag', 'Arrastra el clavo y toca ▶: la figura gira alrededor de él.', { tile: '●', slot: 'ahí' }]],
    pie: 'Clava el centro del giro y lánzalo.', alto: () => 236, ms: 1900,
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    asas: () => [{ k: ['x', 'y'], min: [G1.x0, G1.y0], max: [G1.x1, G1.y1], paso: 1, cara: XG.asa.xy, en: enRed, de: deRed }],
    logra: caeGiro,
    resultado: (v, p) => (caeGiro(v, p) ? 'Giró un cuarto de vuelta y cayó justo sobre la silueta.' : `Giró alrededor de (${N(v.x)}, ${N(v.y)}), pero cayó corrida de la silueta.`),
    sol: p => ({ x: p.c[0], y: p.c[1] }), texto: p => `el clavo en (${N(p.c[0])}, ${N(p.c[1])})`,
    aviso: () => 'El centro queda a la misma distancia de cada vértice y de su copia, y los ve formar un ángulo recto: gira a mano un vértice un cuarto de vuelta.',
    bien: () => 'Desde el clavo, cada vértice y su copia quedan a la misma distancia y forman un ángulo recto.',
    lee: v => `$\\text{centro} = (${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, t, mem) {
      const C = [v.x, v.y], e = suave(t);
      let s = red(K, G1) + K.p(pts(G1, silGiro(p)), 'fn d');
      mem.rastros.forEach(r => { s += K.p(pts(G1, p.fig.map(P => gira(P, [r.v.x, r.v.y], p.g))), 'fa rastro') + K.c(G1.X(r.v.x), G1.Y(r.v.y), 4, 'fk rastro'); });
      if (t > 0) p.fig.forEach(P => { const d = Math.hypot(P[0] - C[0], P[1] - C[1]); if (d > 0.01) { const a0 = Math.atan2(P[1] - C[1], P[0] - C[0]) * 180 / Math.PI; s += K.arc(G1.X(C[0]), G1.Y(C[1]), d * G1.u, a0, a0 + p.g * e, 'lm d'); } });
      const ahora = p.fig.map(P => gira(P, C, p.g * e));
      s += K.p(pts(G1, ahora), t >= 1 ? (caeGiro(v, p) ? 'fo' : 'ff') : 'fa');
      return s + K.c(G1.X(C[0]), G1.Y(C[1]), 5, 'fk') + K.c(G1.X(C[0]), G1.Y(C[1]), 2, 'fc');
    },
  });

  // 3 · El caleidoscopio: dos espejos con bisagra. La figura se refleja en el fijo y luego en el que se gira; se busca la abertura
  // con que el doble reflejo la deja girada lo pedido (dos reflejos = un giro del doble del ángulo entre los espejos).
  const KO = { x: 170, y: 136, R: 112 };
  const KM = [[40, 12], [80, 12], [80, 22], [56, 22], [56, 36], [40, 36]];
  const enK = ([x, y]) => [KO.x + x, KO.y - y];
  const refK = ([x, y], th) => { const c = Math.cos(2 * th * Math.PI / 180), s = Math.sin(2 * th * Math.PI / 180); return [x * c + y * s, x * s - y * c]; };
  XG.tacto('caleidoscopio', {
    guia: [['turn', 'Gira el segundo espejo; al comprobar, la figura se refleja en los dos.', {}]],
    pie: 'Gira el espejo móvil del caleidoscopio.', alto: () => 270,
    ini: p => ({ t: p.ini }),
    asas: () => [{ k: 't', min: 15, max: 165, paso: 15, cara: XG.asa.xy, en: v => XPK.at(KO.x, KO.y, 98, v.t), de: (x, y) => { const g = ang(x, y, KO.x, KO.y); return g > 270 ? 0 : g > 180 ? 180 : g; } }],
    ok: (v, p) => (2 * v.t) % 360 === p.g % 360,
    sol: p => ({ t: p.g / 2 }), texto: p => `los espejos abiertos ${N(p.g / 2)}°`,
    vivo: v => `$\\text{abertura: } ${T(v.t)}^\\circ$`,
    dib(v, K, p, f) {
      const th = v.t, sil = KM.map(P => gira(P, [0, 0], p.g));
      let s = K.c(KO.x, KO.y, KO.R, 'fc') + K.arc(KO.x, KO.y, KO.R - 6, 0, 359.95, 'lr') + K.sec(KO.x, KO.y, 66, 0, th, 'fa');
      s += K.p(sil.map(enK), 'fn d') + K.p(KM.map(enK), 'fa');
      const m1 = XPK.at(KO.x, KO.y, KO.R, 0), m2 = XPK.at(KO.x, KO.y, KO.R, th);
      s += K.l(KO.x, KO.y, m1[0], m1[1], 'la gr') + K.l(KO.x, KO.y, m2[0], m2[1], 'la gr') + K.c(KO.x, KO.y, 5, 'fk');
      if (f > 0) {
        const r1 = KM.map(P => [P[0], -P[1]]), r2 = r1.map(P => refK(P, th)), bien = (2 * th) % 360 === p.g % 360;
        s += K.f(Math.min(1, f * 2.2), K.p(r1.map(enK), 'fg'));
        s += K.f(Math.max(0, f * 2.2 - 1.1), K.p(r2.map(enK), f >= 1 ? (bien ? 'fo' : 'ff') : 'fg'));
        if (f >= 1) s += K.t(KO.x, KO.y + KO.R + 18, `giró ${N((2 * th) % 360)}°`, bien ? 'to' : 'tf');
      }
      return s;
    },
    aviso: v => `Con los espejos abiertos ${N(v.t)}°, la figura quedó girada ${N((2 * v.t) % 360)}°: dos reflejos seguidos giran el doble del ángulo entre los espejos.`,
    bien: v => `Abiertos ${N(v.t)}°: un espejo la voltea, el otro la vuelve a voltear, y entre los dos la giran ${N(2 * v.t)}°.`,
  });

  // 4 · El proyector (ensayo): se pone la lámpara y el factor; al lanzar, la luz amplía la figura desde la lámpara.
  const RAIL = { x: 70, w: 180, y: 246 };
  const silPro = p => p.fig.map(([x, y]) => [p.o[0] + p.k * (x - p.o[0]), p.o[1] + p.k * (y - p.o[1])]);
  const imgPro = (v, p, m) => p.fig.map(([x, y]) => [v.x + m * (x - v.x), v.y + m * (y - v.y)]);
  XG.ensayo('proyector-homotecia', {
    guia: [['drag', 'Pon la lámpara, elige el factor en la regla y toca ▶: la luz amplía la figura.', { tile: '●', slot: 'ahí' }]],
    pie: 'Coloca la lámpara y el factor del proyector.', alto: () => 272, ms: 1800,
    ini: p => ({ x: p.ini[0], y: p.ini[1], k: 1 }),
    asas: () => [
      { k: ['x', 'y'], min: [G1.x0, G1.y0], max: [G1.x1, G1.y1], paso: 1, cara: XG.asa.xy, en: enRed, de: deRed },
      { k: 'k', min: 1, max: 4, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [RAIL.x + (v.k - 1) / 3 * RAIL.w, RAIL.y], de: x => 1 + (x - RAIL.x) / RAIL.w * 3 },
    ],
    logra: (v, p) => mismo(imgPro(v, p, v.k), silPro(p)),
    resultado: (v, p) => {
      if (mismo(imgPro(v, p, v.k), silPro(p))) return 'La imagen cayó justo sobre la pantalla.';
      const k = v.k === p.k, o = v.x === p.o[0] && v.y === p.o[1];
      return k ? 'El tamaño quedó bien, pero la imagen cayó corrida.' : o ? 'Salió del lugar correcto, pero con otro tamaño.' : 'Ni el tamaño ni el lugar coinciden con la pantalla.';
    },
    sol: p => ({ x: p.o[0], y: p.o[1], k: p.k }), texto: p => `la lámpara en (${N(p.o[0])}, ${N(p.o[1])}) y factor ${N(p.k)}`,
    aviso: () => 'Las rectas que unen cada vértice con su copia pasan todas por la lámpara, y la copia queda tantas veces más lejos como dice el factor.',
    bien: (v, p) => `Las rectas de cada vértice a su copia se cruzan en la lámpara, y cada copia queda ${N(p.k)} veces más lejos que el original.`,
    lee: v => `$\\text{lámpara } (${T(v.x)}, ${T(v.y)}),\\ k = ${T(v.k)}$`,
    dib(v, K, p, t, mem) {
      const e = suave(t), m = 1 + (v.k - 1) * e, img = imgPro(v, p, m), L = [G1.X(v.x), G1.Y(v.y)];
      let s = red(K, G1) + K.p(pts(G1, silPro(p)), 'fn d');
      mem.rastros.forEach(r => { s += K.p(pts(G1, imgPro(r.v, p, r.v.k)), 'fa rastro') + K.c(G1.X(r.v.x), G1.Y(r.v.y), 4, 'fG rastro'); });
      if (t > 0) s += K.f(Math.min(1, t * 3), img.map(Q => K.l(L[0], L[1], G1.X(Q[0]), G1.Y(Q[1]), 'lg d')).join(''));
      s += K.p(pts(G1, p.fig), 'fa');
      if (t > 0) s += K.p(pts(G1, img), t >= 1 ? (mismo(imgPro(v, p, v.k), silPro(p)) ? 'fo' : 'ff') : 'fg');
      s += K.c(L[0], L[1], 11, 'fn') + K.c(L[0], L[1], 7, 'fG');
      // La regla del factor.
      s += K.t(14, RAIL.y + 4, 'factor', 's tm', 'start') + K.l(RAIL.x, RAIL.y, RAIL.x + RAIL.w, RAIL.y, 'lm gr');
      for (let q = 1; q <= 4; q++) s += K.l(RAIL.x + (q - 1) / 3 * RAIL.w, RAIL.y - 5, RAIL.x + (q - 1) / 3 * RAIL.w, RAIL.y + 5, 'lm') + K.t(RAIL.x + (q - 1) / 3 * RAIL.w, RAIL.y + 20, `×${q}`, 's tm');
      return s;
    },
  });

  // 5 · Dos movimientos en orden (ensayo): la figura se refleja en el eje y y luego se corre con la flecha que se arma.
  const silOrd = p => p.fig.map(([x, y]) => [-x + p.w[0], y + p.w[1]]);
  const finOrd = (v, p) => p.fig.map(([x, y]) => [-x + v.x, y + v.y]);
  XG.ensayo('orden-movimientos', {
    guia: [['drag', 'Arrastra la punta de la flecha y toca ▶: primero se refleja y luego se corre.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la flecha del corrimiento y lanza los dos movimientos.', alto: () => 236, ms: 2200,
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    asas: () => [{ k: ['x', 'y'], min: [G1.x0, G1.y0], max: [G1.x1, G1.y1], paso: 1, cara: XG.asa.xy, en: enRed, de: deRed }],
    logra: (v, p) => mismo(finOrd(v, p), silOrd(p)),
    resultado: (v, p) => (mismo(finOrd(v, p), silOrd(p)) ? 'Primero se volteó y luego se corrió: cayó justo en la silueta.' : `Quedó ${[v.x > p.w[0] ? 'a la derecha' : v.x < p.w[0] ? 'a la izquierda' : '', v.y > p.w[1] ? 'arriba' : v.y < p.w[1] ? 'abajo' : ''].filter(Boolean).join(' y ')} de la silueta. El orden importa: la flecha se mide desde la figura ya volteada.`),
    sol: p => ({ x: p.w[0], y: p.w[1] }), texto: p => `la flecha (${N(p.w[0])}, ${N(p.w[1])})`,
    aviso: () => 'Haz los movimientos en su orden: refleja primero la figura en el eje y (la x cambia de signo) y mide la flecha desde esa figura volteada hasta la silueta.',
    bien: () => 'Al reflejar, cada x cambia de signo; luego la flecha suma lo mismo a todos los puntos y la figura cae en la silueta.',
    lee: v => `$\\vec w = (${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, t, mem) {
      let s = red(K, G1) + `<line class="xl lr" x1="${G1.X(0) + 3}" y1="${G1.Y(G1.y0)}" x2="${G1.X(0) + 3}" y2="${G1.Y(G1.y1)}" style="stroke-width:5"/>` + K.l(G1.X(0), G1.Y(G1.y0), G1.X(0), G1.Y(G1.y1), 'la gr') + K.t(G1.X(0) + 8, G1.Y(G1.y1) + 12, 'espejo', 's ta', 'start');
      s += K.p(pts(G1, silOrd(p)), 'fn d');
      mem.rastros.forEach(r => { s += K.p(pts(G1, finOrd(r.v, p)), 'fa rastro'); });
      const a = suave(Math.min(1, t / 0.5)), b = suave(Math.max(0, (t - 0.5) / 0.5));
      const ahora = p.fig.map(([x, y]) => [x * (1 - 2 * a) + v.x * b, y + v.y * b]);
      s += K.p(pts(G1, ahora), t >= 1 ? (mismo(finOrd(v, p), silOrd(p)) ? 'fo' : 'ff') : 'fa');
      if (t === 0 && (v.x || v.y)) s += K.ar(G1.X(0), G1.Y(0), G1.X(v.x), G1.Y(v.y), 'lg gr');
      return s;
    },
  });

  // 6 · El vitral que se amplía: homotecia desde la esquina marcada; la copia debe gastar tantas veces el vidrio del original.
  const VI = { x: 40, y: 228, u: 11 };
  XG.tacto('pintura-ampliada', {
    guia: [['drag', 'Arrastra la esquina de la copia; al comprobar, se llena de vitrales como el original.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la esquina de la copia del vitral.', alto: () => 250,
    ini: () => ({ k: 1.5 }),
    asas: p => { const vx = p.w * VI.u, vy = p.h * VI.u; return [{ k: 'k', min: 1, max: 9, paso: 0.5, cara: XG.asa.xy, en: v => [VI.x + vx * v.k, VI.y - vy * v.k], de: (x, y) => ((x - VI.x) * vx + (VI.y - y) * vy) / (vx * vx + vy * vy) }]; },
    ok: (v, p) => casi(v.k * v.k, p.veces), sol: p => ({ k: Math.sqrt(p.veces) }), texto: p => `factor ${N(Math.sqrt(p.veces))}`,
    vivo: v => `$\\text{factor } k = ${T(v.k)}$`,
    dib(v, K, p, f) {
      const W = p.w * VI.u, H = p.h * VI.u, k = v.k, lim = Math.min(9.6, (330 - VI.x) / W, (VI.y - 8) / H);
      let s = K.r(VI.x, VI.y - H * k, W * k, H * k, 'fa', 0) + K.l(VI.x, VI.y, VI.x + W * lim, VI.y - H * lim, 'lm d');
      if (f > 0) {
        let g = '';
        for (let i = 1; i < k - 1e-9; i++) g += K.l(VI.x + i * W, VI.y, VI.x + i * W, VI.y - H * k, 'lr') + K.l(VI.x, VI.y - i * H, VI.x + W * k, VI.y - i * H, 'lr');
        const bien = casi(k * k, p.veces);
        s += K.f(f, g + K.t(326, 30, `${N(k)} × ${N(k)} = ${N(k * k)} vitrales`, bien ? 'to' : 'tf', 'end'));
      }
      s += K.r(VI.x, VI.y - H, W, H, 'fg', 0) + K.c(VI.x, VI.y, 4, 'fk') + K.t(VI.x + W + 6, VI.y - 4, 'original', 's tg', 'start');
      return s;
    },
    aviso: (v, p) => `Con factor ${N(v.k)} el vidrio crece ${N(v.k)} × ${N(v.k)} = ${N(v.k * v.k)} veces, y debía crecer ${p.veces}: los lados y el área no crecen lo mismo.`,
    bien: (v, p) => `Los lados crecieron ${N(v.k)} veces y el vidrio ${N(v.k)} × ${N(v.k)} = ${p.veces} veces: caben ${p.veces} vitrales como el original.`,
    lee: v => `$k^2 = ${T(v.k * v.k)}$`,
  });

  // 7 · La veleta (suelta): se lleva la manivela al giro y, al soltar, la veleta gira contra el reloj alrededor del clavo.
  const VE = { x: 112, y: 128, dx: 262, dy: 120, dr: 50 };
  const VELA = [[-3, 0], [3, 0], [3, 50], [40, 60], [3, 70], [-3, 72]];
  const vela = (b, g) => VELA.map(P => gira(P, [0, 0], b - 90 + g)).map(([x, y]) => [VE.x + x, VE.y - y]);
  XG.suelta('gira-bandera', {
    guia: [['turn', 'Lleva la manivela al ángulo y suéltala: la veleta gira contra el reloj.', {}]],
    alto: 236, ms: 1500, pie: 'Gira la manivela y suelta.',
    asa: () => ({ min: 0, max: 315, paso: 45, ini: 0, cara: XG.asa.xy, en: x => XPK.at(VE.dx, VE.dy, VE.dr, x), de: (px, py) => vuelta(ang(px, py, VE.dx, VE.dy)) }),
    meta: t => t.g,
    dib(t, x, K, p, f) {
      let s = K.p(vela(t.b, t.g), 'fn d');
      if (f > 0) s += K.arc(VE.x, VE.y, 30, t.b, t.b + x * f, 'lg gr');
      s += K.p(vela(t.b, x * f), f >= 1 ? (x === t.g ? 'fo' : 'ff') : 'fa') + K.c(VE.x, VE.y, 5, 'fk');
      // La manivela: una rueda con sus marcas, contra el reloj desde la derecha.
      s += K.c(VE.dx, VE.dy, VE.dr + 8, 'fc') + K.c(VE.dx, VE.dy, 4, 'fk');
      for (let g = 0; g < 360; g += 45) { const a = XPK.at(VE.dx, VE.dy, VE.dr + 8, g), b = XPK.at(VE.dx, VE.dy, VE.dr + 2, g); s += K.l(a[0], a[1], b[0], b[1], 'lm'); }
      [[0, '0°'], [90, '90°'], [180, '180°'], [270, '270°']].forEach(([g, e]) => { const q = XPK.at(VE.dx, VE.dy, VE.dr + 21, g); s += K.t(q[0], q[1] + 4, e, 's tm'); });
      const q = XPK.at(VE.dx, VE.dy, VE.dr, x);
      s += K.l(VE.dx, VE.dy, q[0], q[1], 'la gr') + (x ? K.arc(VE.dx, VE.dy, 18, 0, x, 'la') : '');
      return s + K.t(VE.x, 222, 'clavo', 's tm');
    },
    falla: (t, x) => (x === 360 - t.g ? 'Ese giro va con el reloj: contra el reloj se sube desde la derecha hacia arriba.' : `Con ${x}° la veleta no cae sobre la punteada: mira hacia dónde apuntaba el mástil antes y después.`),
    cuenta: t => `$\\text{giró } ${t.g}^\\circ$`,
  });

  // ───────────────────────────── Lección 2 · taller de cajas ─────────────────────────────
  // Un motor 3D mínimo: cámara que gira (yaw) y se inclina (pitch); se pintan las caras de atrás hacia adelante.
  const V3 = {
    cam(C, [x, y, z]) {
      const cy = Math.cos(C.yaw), sy = Math.sin(C.yaw), x1 = x * cy - y * sy, y1 = x * sy + y * cy, cp = Math.cos(C.pitch), sp = Math.sin(C.pitch);
      return [C.cx + C.s * x1, C.cy - C.s * (z * cp + y1 * sp), y1 * cp - z * sp];
    },
    ve: (C, [nx, ny, nz]) => -(nx * Math.sin(C.yaw) + ny * Math.cos(C.yaw)) * Math.cos(C.pitch) + nz * Math.sin(C.pitch) > 1e-6,
    pinta(K, C, caras) {
      return caras.map(c => { const q = c.p.map(P => V3.cam(C, P)); return { ...c, q, d: q.reduce((a, b) => a + b[2], 0) / q.length }; })
        .sort((a, b) => b.d - a.d)
        .map(c => K.p(c.q.map(z => [z[0], z[1]]), c.cls) + (c.et ? K.t(c.q.reduce((a, b) => a + b[0], 0) / c.q.length, c.q.reduce((a, b) => a + b[1], 0) / c.q.length + 5, c.et, c.tcls || 'b') : '')).join('');
    },
    rotZ: ([x, y, z], g, [cx, cy]) => { const c = Math.cos(g), s = Math.sin(g), dx = x - cx, dy = y - cy; return [cx + dx * c - dy * s, cy + dx * s + dy * c, z]; },
  };
  // Cubo unidad: sus seis caras con su normal.
  const CARAS = [[[0, 0, 1], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]], [[0, 0, -1], [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]]], [[0, -1, 0], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]], [[0, 1, 0], [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]]], [[-1, 0, 0], [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]]], [[1, 0, 0], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]]];
  // Construcción de cubos (lista [x, y, z]) girada g radianes alrededor de c, sin las caras escondidas.
  const torre = (cubos, g, c, C, cls) => {
    const hay = new Set(cubos.map(q => q.join(','))), out = [];
    cubos.forEach(([x, y, z]) => CARAS.forEach(([n, P]) => {
      if (hay.has([x + n[0], y + n[1], z + n[2]].join(','))) return;
      if (!V3.ve(C, V3.rotZ(n, g, [0, 0]))) return;
      out.push({ p: P.map(([a, b, e]) => V3.rotZ([x + a, y + b, z + e], g, c)), cls: n[2] === 1 ? `${cls} b` : cls });
    }));
    return out;
  };

  // Moldes de cubo que se doblan en vivo. Columna → x, fila → −y; cada cara gira 90° sobre la arista que la une con su madre.
  const MOLDE = (() => {
    const k = (c, r) => `${c},${r}`;
    function arbol(cel, raiz) {
      const idx = new Map(cel.map((q, i) => [k(q[0], q[1]), i])), padre = cel.map(() => -2), cola = [raiz];
      padre[raiz] = -1;
      while (cola.length) {
        const i = cola.shift(), [c, r] = cel[i];
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dc, dr]) => { const j = idx.get(k(c + dc, r + dr)); if (j != null && padre[j] === -2) { padre[j] = i; cola.push(j); } });
      }
      return padre;
    }
    const esquinas = ([c, r]) => [[c, -r, 0], [c + 1, -r, 0], [c + 1, -r - 1, 0], [c, -r - 1, 0]];
    const bisagra = (P, Q) => { const o = [Q[0] - P[0], -(Q[1] - P[1]), 0]; return { A: [P[0] + 0.5 + o[0] * 0.5, -P[1] - 0.5 + o[1] * 0.5, 0], o, d: [-o[1], o[0], 0] }; };
    // Gira X alrededor de la bisagra b: la parte que salía en la dirección o se levanta hacia +z.
    const giraB = (X, b, th) => {
      const r = [X[0] - b.A[0], X[1] - b.A[1], X[2]], a = r[0] * b.o[0] + r[1] * b.o[1], e = r[0] * b.d[0] + r[1] * b.d[1], c = Math.cos(th), s = Math.sin(th), a2 = a * c - r[2] * s;
      return [b.A[0] + b.d[0] * e + b.o[0] * a2, b.A[1] + b.d[1] * e + b.o[1] * a2, a * s + r[2] * c];
    };
    function pliega(cel, raiz, th) {
      const padre = arbol(cel, raiz);
      return cel.map((q, i) => {
        const cadena = [];
        for (let j = i; padre[j] >= 0; j = padre[j]) cadena.push(bisagra(cel[padre[j]], cel[j]));
        return esquinas(q).map(X => cadena.reduce((Y, b) => giraB(Y, b, th), X));
      });
    }
    const centros = (cel, raiz) => pliega(cel, raiz, Math.PI / 2).map(P => [0, 1, 2].map(j => Math.round(P.reduce((a, b) => a + b[j], 0) / 4 * 1000) / 1000));
    const bloque = cel => cel.some(([c, r]) => [[1, 0], [0, 1], [1, 1]].every(([a, b]) => cel.some(q => q[0] === c + a && q[1] === r + b)));
    function cierra(cel, raiz = 0) {
      if (cel.length !== 6 || bloque(cel) || arbol(cel, raiz).some(x => x === -2)) return false;
      return new Set(centros(cel, raiz).map(q => q.join(','))).size === 6;
    }
    const opuesta = (cel, raiz, i) => { const C = centros(cel, raiz); return C.findIndex((q, j) => j !== i && Math.abs(Math.hypot(q[0] - C[i][0], q[1] - C[i][1], q[2] - C[i][2]) - 1) < 1e-3); };
    return { pliega, centros, cierra, opuesta };
  })();
  // Cámara para un molde: la raíz queda quieta y el molde entero se ve centrado.
  const camMolde = (cel, raiz, s, cx, cy, yaw = 0) => {
    const xs = cel.map(q => q[0]), ys = cel.map(q => q[1]), mx = (Math.min(...xs) + Math.max(...xs) + 1) / 2, my = -(Math.min(...ys) + Math.max(...ys) + 1) / 2;
    const rc = [cel[raiz][0] + 0.5, -cel[raiz][1] - 0.5], pitch = 0.95;
    return { rc, C: { yaw, pitch, s, cx: cx - s * (mx - rc[0]), cy: cy + s * Math.sin(pitch) * (my - rc[1]) } };
  };
  const enCelda = (M, c, r) => { const P = V3.cam(M.C, [c + 0.5 - M.rc[0], -r - 0.5 - M.rc[1], 0]); return [P[0], P[1]]; };
  const deCelda = (M, x, y) => { const X = (x - M.C.cx) / M.C.s + M.rc[0], Y = (M.C.cy - y) / (M.C.s * Math.sin(M.C.pitch)) + M.rc[1]; return [X - 0.5, -Y - 0.5]; };
  const dibMolde = (K, cel, raiz, th, M, cls) => V3.pinta(K, M.C, MOLDE.pliega(cel, raiz, th).map((P, i) => ({ p: P.map(q => [q[0] - M.rc[0], q[1] - M.rc[1], q[2]]), ...cls(i) })));

  // 1 · El molde que se dobla (ensayo, predice y mira): se pone la moneda en la cara que quedará enfrente de la estrella; al lanzar,
  // el molde se dobla en vivo y se ve dónde quedó.
  const DC = { s: 44, cx: 170, cy: 112 };
  const celEn = (cel, c, r) => cel.findIndex(q => q[0] === Math.round(c) && q[1] === Math.round(r));
  XG.ensayo('dobla-caja', {
    guia: [['drag', 'Pon la moneda en la cara que crees opuesta a la estrella y toca ▶: el molde se dobla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la moneda y dobla el molde.', alto: () => 236, ms: 2600, intentos: 2,
    ini: p => ({ c: p.cel[p.ini][0], r: p.cel[p.ini][1] }),
    asas: p => { const M = camMolde(p.cel, p.raiz, DC.s, DC.cx, DC.cy), xs = p.cel.map(q => q[0]), ys = p.cel.map(q => q[1]); return [{ k: ['c', 'r'], min: [Math.min(...xs), Math.min(...ys)], max: [Math.max(...xs), Math.max(...ys)], paso: 1, r: 11, cara: XG.asa.punto, limita: v => celEn(p.cel, v.c, v.r) >= 0 && celEn(p.cel, v.c, v.r) !== p.est, en: v => enCelda(M, v.c, v.r), de: (x, y) => deCelda(M, x, y) }]; },
    logra: (v, p) => celEn(p.cel, v.c, v.r) === MOLDE.opuesta(p.cel, p.raiz, p.est),
    resultado: (v, p) => (celEn(p.cel, v.c, v.r) === MOLDE.opuesta(p.cel, p.raiz, p.est) ? 'La moneda quedó justo enfrente de la estrella.' : 'La moneda quedó en una cara vecina de la estrella, no enfrente.'),
    sol: p => { const j = MOLDE.opuesta(p.cel, p.raiz, p.est); return { c: p.cel[j][0], r: p.cel[j][1] }; },
    texto: () => 'la cara que no toca a la estrella',
    aviso: () => 'Dos caras en línea recta con una sola en medio quedan opuestas; si el molde da un giro, sigue la cara que se dobla sobre la estrella.',
    bien: () => 'La cara opuesta es la única que no comparte arista con la estrella: al doblar, quedan una frente a la otra.',
    dib(v, K, p, t, mem) {
      const yaw = 0.55 * ease(Math.max(0, (t - 0.68) / 0.32)), th = Math.PI / 2 * suave(Math.min(1, t / 0.68)), M = camMolde(p.cel, p.raiz, DC.s, DC.cx, DC.cy, yaw);
      const i = celEn(p.cel, v.c, v.r), bien = i >= 0 && i === MOLDE.opuesta(p.cel, p.raiz, p.est);
      let s = dibMolde(K, p.cel, p.raiz, th, M, j => ({ cls: j === p.est ? 'fg' : t >= 1 && j === i ? (bien ? 'fo' : 'ff') : 'fa', et: j === p.est ? '★' : j === i ? '●' : '', tcls: j === p.est ? 'b tg' : 'b' }));
      if (t === 0) mem.rastros.forEach(r => { const [x, y] = enCelda(M, r.v.c, r.v.r); s += K.l(x - 7, y - 7, x + 7, y + 7, 'lf rastro') + K.l(x - 7, y + 7, x + 7, y - 7, 'lf rastro'); });
      return s;
    },
  });

  // 2 · Las sombras de la torre: se suben las torres en el plano; al encender las lámparas, sus sombras deben llenar las dos
  // siluetas pedidas, con la menor cantidad de cubos.
  const ST = { x: 50, w: 52, g: 6, tops: [140, 206], u: 10.5 };
  const KS = [['a0', 'a1', 'a2'], ['b0', 'b1', 'b2']];
  const alturas = v => KS.map(f => f.map(k => v[k]));
  const frente = h => [0, 1, 2].map(c => Math.max(h[0][c], h[1][c]));
  const ladoV = h => h.map(f => Math.max(...f));
  const suma = v => KS.flat().reduce((a, k) => a + v[k], 0);
  const cumpleST = (v, p) => { const h = alturas(v); return frente(h).join() === p.cols.join() && ladoV(h).join() === p.filas.join(); };
  const todasST = () => Array.from({ length: 15625 }, (_, n) => { const v = {}; KS.flat().forEach(k => { v[k] = n % 5; n = Math.floor(n / 5); }); return v; });
  const MINIMO = {};
  const minimo = p => { const key = p.cols.join() + '|' + p.filas.join(); if (MINIMO[key] == null) MINIMO[key] = Math.min(99, ...todasST().filter(v => cumpleST(v, p)).map(suma)); return MINIMO[key]; };
  XG.tacto('sombras-torre', {
    guia: [['slide', 'Sube o baja cada torre en el plano; al comprobar, las lámparas proyectan sus sombras.', { vert: true }]],
    pie: 'Sube las torres del plano.', alto: () => 276,
    ini: () => ({ a0: 1, a1: 1, a2: 1, b0: 1, b1: 1, b2: 1 }),
    asas: () => KS.flatMap((f, r) => f.map((k, c) => ({ k, min: 0, max: 4, paso: 1, r: 11, cara: XG.asa.v, en: v => [ST.x + c * (ST.w + ST.g) + ST.w / 2, ST.tops[r] + 50 - v[k] * ST.u], de: (x, y) => (ST.tops[r] + 50 - y) / ST.u }))),
    ok: (v, p) => cumpleST(v, p) && suma(v) === minimo(p),
    sol: p => todasST().find(v => cumpleST(v, p) && suma(v) === minimo(p)),
    texto: p => `${minimo(p)} cubos, con cada sombra hecha por la torre más alta de su columna o de su fila`,
    vivo: v => `$${suma(v)}\\ \\text{cubos}$`,
    dib(v, K, p, f) {
      const h = alturas(v), F = frente(h), L = ladoV(h), bienF = F.join() === p.cols.join(), bienL = L.join() === p.filas.join();
      let s = K.t(14, 82, 'sombra de frente', 's tm', 'start') + K.l(ST.x - 4, 130, ST.x + 3 * (ST.w + ST.g), 130, 'lm');
      [0, 1, 2].forEach(c => {
        const x = ST.x + c * (ST.w + ST.g) + ST.w / 2 - 15;
        s += K.f(f, K.r(x, 130 - F[c] * 11, 30, F[c] * 11, bienF ? 'fo' : 'ff', 0));
        s += K.r(x, 130 - p.cols[c] * 11, 30, p.cols[c] * 11, 'fn d', 0);
      });
      const xl = ST.x + 3 * (ST.w + ST.g) + 6;
      s += K.t(xl, ST.tops[0] - 8, 'sombra de lado', 's tm', 'start') + K.l(xl, ST.tops[0], xl, ST.tops[1] + 56, 'lm');
      [0, 1].forEach(r => {
        const y = ST.tops[r] + 13;
        s += K.f(f, K.r(xl, y, L[r] * 12, 30, bienL ? 'fo' : 'ff', 0));
        s += K.r(xl, y, p.filas[r] * 12, 30, 'fn d', 0);
      });
      ['atrás', 'adelante'].forEach((e, r) => { s += K.t(ST.x - 6, ST.tops[r] + 32, e, 's tm', 'end'); });
      KS.forEach((fila, r) => fila.forEach((k, c) => {
        const x = ST.x + c * (ST.w + ST.g), y = ST.tops[r];
        s += K.r(x, y, ST.w, 56, 'fc', 6);
        for (let i = 0; i < Math.floor(v[k] + 1e-9); i++) s += K.r(x + 11, y + 50 - (i + 1) * ST.u + 1.5, 30, ST.u - 2, 'cu', 2);
      }));
      // La torre en perspectiva, viva.
      const o = [282, 76], u = 11, cubos = [];
      KS.forEach((fila, r) => fila.forEach((k, c) => { for (let z = 0; z < Math.floor(v[k] + 1e-9); z++) cubos.push([c, r === 0 ? 1 : 0, z]); }));
      cubos.sort((a, b) => (b[0] + b[1]) - (a[0] + a[1]) || a[2] - b[2]).forEach(([x, y, z]) => { s += K.caja(K.iso(o, u, x, y, z), u, 1, 1, 1, 'cu', false); });
      if (f > 0) s += K.f(f, K.t(14, 22, `${suma(v)} cubos`, cumpleST(v, p) && suma(v) === minimo(p) ? 'to' : 'tf', 'start'));
      return s;
    },
    aviso: (v, p) => {
      const h = alturas(v);
      if (frente(h).join() !== p.cols.join()) return 'La sombra de frente no coincide: en cada columna se ve solamente su torre más alta.';
      if (ladoV(h).join() !== p.filas.join()) return 'La sombra de lado no coincide: en cada fila se ve solamente su torre más alta.';
      return `Las dos sombras coinciden, pero sobran cubos (${suma(v)}): busca una torre que haga de las dos sombras a la vez.`;
    },
    bien: (v, p) => `Cada sombra la hace la torre más alta de su columna o de su fila; con ${minimo(p)} cubos no sobra ninguno.`,
  });

  // 3 · La mesa giratoria (ensayo, predice y mira): se dibuja en la tarjeta la silueta que verá el ojo de la izquierda; al lanzar,
  // la mesa gira un cuarto de vuelta (con el ojo encima) y el lado del ojo queda de frente.
  const MG = { x: 26, base: 250, u: 13, C: { yaw: -0.6, pitch: 0.62, s: 25, cx: 214, cy: 150 } };
  const izq = p => p.h.map(f => Math.max(...f));
  XG.ensayo('mesa-giratoria', {
    guia: [['slide', 'Sube las tres barras de la tarjeta y toca ▶: la mesa gira y muestra lo que ve el ojo.', { vert: true }]],
    pie: 'Dibuja en la tarjeta la silueta que verá el ojo y gira la mesa.', alto: () => 270, ms: 2600,
    ini: () => ({ a: 1, b: 1, c: 1 }),
    asas: () => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 4, paso: 1, r: 11, cara: XG.asa.v, en: v => [MG.x + i * 32 + 13, MG.base - v[k] * MG.u], de: (x, y) => (MG.base - y) / MG.u })),
    logra: (v, p) => [v.a, v.b, v.c].join() === izq(p).join(),
    resultado: (v, p) => ([v.a, v.b, v.c].join() === izq(p).join() ? 'Desde la izquierda se ve justo lo que dibujaste.' : 'Desde la izquierda se ve otra silueta: compárala con tu tarjeta.'),
    sol: p => { const [a, b, c] = izq(p); return { a, b, c }; },
    texto: p => `las alturas ${izq(p).join(', ')}, de atrás hacia adelante`,
    aviso: () => 'Desde la izquierda cada fila se ve como una sola torre, la más alta; la fila de atrás queda a la izquierda del ojo.',
    bien: () => 'Cada barra es la torre más alta de su fila; la fila de atrás aparece a la izquierda del ojo y la de adelante, a la derecha.',
    lee: v => `$${v.a},\\ ${v.b},\\ ${v.c}$`,
    dib(v, K, p, t, mem) {
      const g = Math.PI / 2 * suave(t), C = MG.C, cubos = [];
      p.h.forEach((f, r) => f.forEach((n, c) => { for (let z = 0; z < n; z++) cubos.push([c - 1.5, 0.5 - r, z]); }));
      const disco = Array.from({ length: 28 }, (_, k) => V3.cam(C, [2.5 * Math.cos(k * Math.PI / 14), 2.5 * Math.sin(k * Math.PI / 14), 0])).map(q => [q[0], q[1]]);
      let s = K.p(disco, 'fc');
      const marca = V3.cam(C, V3.rotZ([0, -2.3, 0], g, [0, 0])); s += K.c(marca[0], marca[1], 3, 'fM');
      const ojo = V3.cam(C, V3.rotZ([-2.9, 0, 0.6], g, [0, 0]));
      s += V3.pinta(K, C, torre(cubos, g, [0, 0], C, 'cu'));
      s += K.c(ojo[0], ojo[1], 9, 'fc') + K.c(ojo[0], ojo[1], 4, 'fk') + K.t(ojo[0], ojo[1] - 14, 'ojo', 's tm');
      // La tarjeta.
      s += K.r(MG.x - 10, MG.base - 84, 116, 98, 'fc', 8) + K.t(MG.x + 48, MG.base - 68, 'lo que verá el ojo', 's tm') + K.l(MG.x - 4, MG.base, MG.x + 94, MG.base, 'lm');
      const real = izq(p), bien = [v.a, v.b, v.c].join() === real.join();
      if (t >= 1) real.forEach((n, i) => { s += K.r(MG.x + i * 32, MG.base - n * MG.u, 26, n * MG.u, bien ? 'fo' : 'ff', 0); });
      mem.rastros.forEach(r => ['a', 'b', 'c'].forEach((k, i) => { s += K.l(MG.x + i * 32, MG.base - r.v[k] * MG.u, MG.x + i * 32 + 26, MG.base - r.v[k] * MG.u, 'lf rastro'); }));
      ['a', 'b', 'c'].forEach((k, i) => { const n = Math.max(0, v[k]); s += K.r(MG.x + i * 32, MG.base - n * MG.u, 26, n * MG.u, t >= 1 ? 'fn d' : 'fa', 0); });
      return s;
    },
  });

  // 4 · La carpa que cierra: se estira la cara triangular del molde; al comprobar, las cuatro caras se levantan y la punta debe
  // tocar la argolla del poste (altura, media base y cara forman un triángulo rectángulo).
  const PC = { yaw: 0, pitch: 0.95, s: 13, cx: 170, cy: 124 };
  const altoPunta = (sl, b) => (sl > b / 2 ? Math.sqrt(sl * sl - b * b / 4) : 0);
  XG.tacto('cierra-piramide', {
    guia: [['drag', 'Estira la cara del molde; al comprobar, las cuatro caras se levantan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Estira las caras de la carpa.', alto: () => 262,
    ini: () => ({ sl: 2 }),
    asas: p => [{ k: 'sl', min: 1, max: 8, paso: 0.5, cara: XG.asa.v, en: v => [PC.cx, PC.cy + PC.s * Math.sin(PC.pitch) * (p.b / 2 + v.sl)], de: (x, y) => (y - PC.cy) / (PC.s * Math.sin(PC.pitch)) - p.b / 2 }],
    ok: (v, p) => casi(altoPunta(v.sl, p.b), p.h), sol: p => ({ sl: Math.sqrt(p.h * p.h + p.b * p.b / 4) }), texto: p => `caras de ${N(Math.sqrt(p.h * p.h + p.b * p.b / 4))} m de alto`,
    dib(v, K, p, f) {
      const m = p.b / 2, sl = v.sl, aT = sl > m ? Math.acos(m / sl) : Math.PI / 2, a = aT * suave(f), hp = altoPunta(sl, p.b), bien = casi(hp, p.h);
      const tri = g => [[-m, -m, 0], [m, -m, 0], [0, -m - sl * Math.cos(a), sl * Math.sin(a)]].map(q => V3.rotZ(q, g, [0, 0]));
      const caras = [{ p: [[-m, -m, 0], [m, -m, 0], [m, m, 0], [-m, m, 0]], cls: 'fc' }, ...[0, 1, 2, 3].map(k => ({ p: tri(k * Math.PI / 2), cls: f >= 1 ? (bien ? 'fo' : 'ff') : k === 0 ? 'fg' : 'fa' }))];
      let s = V3.pinta(K, PC, caras);
      const b0 = V3.cam(PC, [0, 0, 0]), b1 = V3.cam(PC, [0, 0, p.h]);
      s += K.l(b0[0], b0[1], b1[0], b1[1], 'lm d') + `<ellipse class="xl lg" cx="${K.n(b1[0])}" cy="${K.n(b1[1])}" rx="7" ry="3"/>` + K.t(b1[0] + 12, b1[1] + 4, `argolla a ${p.h} m`, 's tg', 'start');
      const e = V3.cam(PC, [m, m, 0]), e2 = V3.cam(PC, [-m, m, 0]);
      s += K.t((e[0] + e2[0]) / 2, e[1] - 6, `base ${p.b} m`, 's tm');
      if (f >= 1) { const q = V3.cam(PC, [0, 0, hp]); s += K.t(q[0] - 12, q[1] - 8, sl > m ? `punta a ${N(hp)} m` : 'no se juntan', bien ? 'to' : 'tf', 'end'); }
      return s;
    },
    aviso: (v, p) => (v.sl <= p.b / 2 ? 'Con caras tan cortas, las puntas no alcanzan a juntarse sobre el centro.' : `Con caras de ${N(v.sl)} m la punta queda a ${N(altoPunta(v.sl, p.b))} m: la cara es la hipotenusa de un triángulo con la altura y media base.`),
    bien: (v, p) => `Altura ${p.h} y media base ${N(p.b / 2)}: ${p.h * p.h} + ${N(p.b * p.b / 4)} = ${N(v.sl * v.sl)}, y la cara mide ${N(v.sl)} m.`,
    lee: (v, p) => `$h = \\sqrt{${T(v.sl)}^2 - ${T(p.b / 2)}^2}$`,
  });

  // 5 · La etiqueta de la lata (ensayo): se corta la tira de un largo y, al lanzar, se enrolla sobre la tapa.
  const EL = { x: 70, y: 96, u: 6 };
  const vueltaL = p => 2 * 3.14 * p.r;
  XG.ensayo('enrolla-etiqueta', {
    guia: [['drag', 'Corta la tira a un largo y toca ▶: se enrolla sobre la tapa.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corta la etiqueta y enróllala.', alto: () => 210, ms: 2200, lanza: () => [312, 40],
    ini: () => ({ L: 10 }),
    asas: () => [{ k: 'L', min: 5, max: 40, paso: 0.2, teclaH: true, cara: XG.asa.h, en: v => [EL.x + v.L * EL.u, EL.y + 64], de: x => (x - EL.x) / EL.u }],
    logra: (v, p) => casi(v.L, vueltaL(p)),
    resultado: (v, p) => { const d = Math.round((v.L - vueltaL(p)) * 10) / 10; return casi(d, 0) ? 'Cerró justo: sin hueco y sin montarse.' : d < 0 ? `Faltaron ${N(-d)} cm para cerrar la vuelta.` : `Sobraron ${N(d)} cm: se montó sobre sí misma.`; },
    sol: p => ({ L: Math.round(vueltaL(p) * 10) / 10 }), texto: p => `${N(vueltaL(p))} cm`,
    aviso: () => 'La etiqueta da una vuelta completa a la tapa: mide lo mismo que su circunferencia, 2 por 3.14 por el radio, y no el diámetro.',
    bien: (v, p) => `Una vuelta completa: 2 × 3.14 × ${p.r} = ${N(vueltaL(p))} cm.`,
    lee: v => `$L = ${T(v.L)}\\ \\text{cm}$`,
    dib(v, K, p, t, mem) {
      const R = p.r * EL.u, cx = EL.x, cy = EL.y - 20, L = v.L, s0 = L * suave(t), a0 = -90, aE = a0 + s0 / p.r * 180 / Math.PI, Cv = vueltaL(p);
      let s = K.c(cx, cy, R, 'fc') + K.l(cx, cy, cx + R, cy, 'lm d') + K.t(cx + R / 2, cy - 5, `${p.r} cm`, 's tm') + K.c(cx, cy, 2.5, 'fk');
      if (s0 > 0.01) {
        s += K.arc(cx, cy, R + 4, a0, a0 + Math.min(aE - a0, 359.9), 'lg gr');
        if (aE - a0 > 360) s += K.arc(cx, cy, R + 9, a0, aE - 360, 'lf gr');
      }
      // Lo que queda suelto sale tangente desde donde va el enrollado.
      const q = XPK.at(cx, cy, R + 4, aE), ta = (aE + 90) * Math.PI / 180, resto = (L - s0) * EL.u;
      if (resto > 0.5 && t > 0) s += `<line class="xl lg" x1="${K.n(q[0])}" y1="${K.n(q[1])}" x2="${K.n(q[0] + resto * Math.cos(ta))}" y2="${K.n(q[1] - resto * Math.sin(ta))}" style="stroke-width:8"/>`;
      if (t >= 1) {
        const bien = casi(L, Cv);
        if (!bien && L < Cv) s += K.arc(cx, cy, R + 4, aE, a0 + 360, 'lf gr') + K.t(cx + R + 30, cy + 4, 'hueco', 'tf', 'start');
        else s += K.t(cx + R + 30, cy + 4, bien ? 'cierra' : 'se monta', bien ? 'to' : 'tf', 'start');
      }
      // La regla y la tira que se corta.
      const y = EL.y + 76;
      if (t === 0) s += `<line class="xl lg" x1="${EL.x}" y1="${EL.y + 64}" x2="${K.n(EL.x + L * EL.u)}" y2="${EL.y + 64}" style="stroke-width:8"/>`;
      s += K.l(EL.x, y, EL.x + 40 * EL.u, y, 'lm');
      for (let c = 0; c <= 40; c++) s += K.l(EL.x + c * EL.u, y, EL.x + c * EL.u, y + (c % 5 ? 3 : 7), 'lm') + (c % 10 || !c ? '' : K.t(EL.x + c * EL.u, y + 20, c, 's tm'));
      s += K.t(EL.x - 6, y + 4, 'cm', 's tm', 'end');
      mem.rastros.forEach(r => { s += K.l(EL.x + r.v.L * EL.u, y - 8, EL.x + r.v.L * EL.u, y + 8, 'lf rastro'); });
      return s;
    },
  });

  // 6 · El molde que se repara: falta la tapa; se pega donde el molde cierre la caja y la tapa quede con su bisagra en la cara de la
  // estrella (la cara que falta tiene cuatro lugares donde cierra, uno por cada arista; solo uno la cuelga de la estrella).
  const RM = { s: 40, cx: 170, cy: 110 };
  const celRM = (p, v) => [...p.fijas, [Math.round(v.c), Math.round(v.r)]];
  const pegada = (p, v) => Math.abs(p.fijas[p.est][0] - v.c) + Math.abs(p.fijas[p.est][1] - v.r) === 1;
  const vale = (p, v) => MOLDE.cierra(celRM(p, v), p.raiz) && pegada(p, v);
  const vecina = (p, v) => !p.fijas.some(q => q[0] === v.c && q[1] === v.r) && p.fijas.some(q => Math.abs(q[0] - v.c) + Math.abs(q[1] - v.r) === 1);
  const camRM = p => camMolde([...p.fijas, p.marco[0], p.marco[1]], p.raiz, RM.s, RM.cx, RM.cy);
  XG.tacto('repara-molde', {
    guia: [['drag', 'Arrastra la tapa a un borde del molde; al comprobar, el molde se dobla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pega la tapa en un borde del molde.', alto: () => 240,
    ini: p => ({ c: p.ini[0], r: p.ini[1] }),
    asas: p => { const M = camRM(p); return [{ k: ['c', 'r'], min: p.marco[0], max: p.marco[1], paso: 1, r: 12, cara: XG.asa.xy, limita: v => vecina(p, v), en: v => enCelda(M, v.c, v.r), de: (x, y) => deCelda(M, x, y) }]; },
    ok: (v, p) => vale(p, v),
    sol: p => { for (let c = p.marco[0][0]; c <= p.marco[1][0]; c++) for (let r = p.marco[0][1]; r <= p.marco[1][1]; r++) if (vecina(p, { c, r }) && vale(p, { c, r })) return { c, r }; return { c: 0, r: 0 }; },
    texto: () => 'la tapa pegada a la estrella, en el único borde donde el molde cierra',
    dib(v, K, p, f) {
      const M = camRM(p), cel = celRM(p, v), cierra = MOLDE.cierra(cel, p.raiz), bien = vale(p, v);
      let s = '';
      for (let c = p.marco[0][0]; c <= p.marco[1][0]; c++) for (let r = p.marco[0][1]; r <= p.marco[1][1]; r++) { if (!vecina(p, { c, r })) continue; const [x, y] = enCelda(M, c, r); s += K.c(x, y, 2.5, 'fM'); }
      const th = Math.PI / 2 * suave(cierra ? f : Math.min(f, 0.7));
      s += dibMolde(K, cel, p.raiz, th, M, j => ({ cls: j === p.est ? 'fg' : j === 5 ? (f >= 1 ? (bien ? 'fo' : 'ff') : 'fA') : 'fa', et: j === p.est ? '★' : j === 5 ? 'tapa' : '', tcls: j === p.est ? 'b tg' : 's tc' }));
      if (f >= 1) s += K.t(170, 230, cierra ? (bien ? 'cierra, y la tapa cuelga de la estrella' : 'cierra, pero la tapa no cuelga de la estrella') : 'no cierra: dos caras chocan', bien ? 'to' : 'tf');
      return s;
    },
    aviso: (v, p) => (MOLDE.cierra(celRM(p, v), p.raiz) ? 'El molde cierra, pero la bisagra de la tapa quedó en otra cara: la tapa debe ir pegada a un borde de la estrella.' : pegada(p, v) ? 'La tapa está pegada a la estrella, pero así el molde no cierra: al doblarlo, la tapa cae sobre una cara que ya está.' : 'Así el molde no cierra: al doblarlo, dos caras caen en el mismo lado de la caja.'),
    bien: () => 'Ese es el único borde de la estrella donde la tapa cae en el lado vacío de la caja: el molde cierra y la tapa cuelga de la estrella.',
  });

  // 7 · El dado que rueda (suelta): se elige el número que quedará arriba y, al soltar, el dado rueda de verdad.
  const DD = { C: { yaw: -0.5, pitch: 0.5, s: 46, cx: 120, cy: 118 }, y: 210, x0: 86, dx: 40 };
  const rodar = (et, dir) => (dir === 'adelante' ? { T: et.B, F: et.T, D: et.F, B: et.D, R: et.R, L: et.L } : { T: et.L, R: et.T, D: et.R, L: et.D, F: et.F, B: et.B });
  const etDado = t => ({ T: t.T, F: t.F, R: t.R, D: 7 - t.T, B: 7 - t.F, L: 7 - t.R });
  const arriba = t => { let e = etDado(t); for (let i = 0; i < t.n; i++) e = rodar(e, t.dir); return e.T; };
  const CARAD = [['T', [0, 0, 1], [[-0.5, -0.5, 1], [0.5, -0.5, 1], [0.5, 0.5, 1], [-0.5, 0.5, 1]]], ['D', [0, 0, -1], [[-0.5, -0.5, 0], [-0.5, 0.5, 0], [0.5, 0.5, 0], [0.5, -0.5, 0]]], ['F', [0, -1, 0], [[-0.5, -0.5, 0], [0.5, -0.5, 0], [0.5, -0.5, 1], [-0.5, -0.5, 1]]], ['B', [0, 1, 0], [[-0.5, 0.5, 0], [-0.5, 0.5, 1], [0.5, 0.5, 1], [0.5, 0.5, 0]]], ['L', [-1, 0, 0], [[-0.5, -0.5, 0], [-0.5, -0.5, 1], [-0.5, 0.5, 1], [-0.5, 0.5, 0]]], ['R', [1, 0, 0], [[0.5, -0.5, 0], [0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, -0.5, 1]]]];
  const dado = (K, t, f, x) => {
    const C = DD.C, n = t.n, fin = f >= 1, w = Math.min(n - 1e-9, f * n), k = fin ? n : Math.floor(w), th = fin ? 0 : suave(w - k) * Math.PI / 2;
    let e = etDado(t); for (let i = 0; i < k; i++) e = rodar(e, t.dir);
    const ad = t.dir === 'adelante';
    const mueve = P => {
      const Q = ad ? [P[0], P[1] - k, P[2]] : [P[0] + k, P[1], P[2]];
      if (ad) { const y0 = -k - 0.5, dy = Q[1] - y0; return [Q[0], y0 + dy * Math.cos(th) - Q[2] * Math.sin(th), dy * Math.sin(th) + Q[2] * Math.cos(th)]; }
      const x0 = k + 0.5, dx = Q[0] - x0; return [x0 + dx * Math.cos(th) + Q[2] * Math.sin(th), Q[1], -dx * Math.sin(th) + Q[2] * Math.cos(th)];
    };
    const giraN = nn => (ad ? [nn[0], nn[1] * Math.cos(th) - nn[2] * Math.sin(th), nn[1] * Math.sin(th) + nn[2] * Math.cos(th)] : [nn[0] * Math.cos(th) + nn[2] * Math.sin(th), nn[1], -nn[0] * Math.sin(th) + nn[2] * Math.cos(th)]);
    const caras = CARAD.filter(([, nn]) => V3.ve(C, giraN(nn))).map(([q, , P]) => ({ p: P.map(mueve), cls: fin && q === 'T' ? (e.T === x ? 'fo' : 'ff') : q === 'T' ? 'fc b' : 'fc', et: String(e[q]) }));
    return V3.pinta(K, C, caras);
  };
  XG.suelta('dado-vuelca', {
    guia: [['drag', 'Lleva la ficha al número que quedará arriba y suelta: el dado rueda.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1700, pie: 'Elige el número y suelta para que el dado ruede.',
    asa: () => ({ min: 1, max: 6, paso: 1, ini: 1, cara: (px, py, x) => `<g class="xp-tok"><circle cx="${XPK.n(px)}" cy="${XPK.n(py)}" r="14"/><text x="${XPK.n(px)}" y="${XPK.n(py + 5)}">${x}</text></g>`, en: x => [DD.x0 + (x - 1) * DD.dx, DD.y], de: px => 1 + (px - DD.x0) / DD.dx }),
    meta: t => arriba(t),
    dib(t, x, K, p, f) {
      let s = dado(K, t, f, x);
      const fl = t.dir === 'adelante' ? (t.n > 1 ? `rueda ${t.n} veces hacia ti` : 'rueda una vez hacia ti') : 'rueda una vez a la derecha';
      s += K.t(326, 26, fl, 's ta', 'end');
      for (let n = 1; n <= 6; n++) s += K.r(DD.x0 + (n - 1) * DD.dx - 15, DD.y - 15, 30, 30, 'fc', 7) + K.t(DD.x0 + (n - 1) * DD.dx, DD.y + 5, n, 's tm');
      return s + K.t(DD.x0 - 22, DD.y + 5, 'arriba:', 's tm', 'end');
    },
    falla: (t, x) => { const e = etDado(t), ad = t.dir === 'adelante'; return x === (ad ? e.F : e.R) ? 'Ese número estaba a la vista y se va hacia donde rueda el dado: arriba sube la cara del lado contrario.' : x === (ad ? e.R : e.F) ? 'Esa cara está de lado: al rodar en esa dirección no se mueve de su sitio. Arriba sube la cara del lado contrario.' : 'Arriba no queda ese: piensa qué cara viene desde el lado contrario al que rueda; las opuestas suman 7.'; },
    cuenta: t => `$\\text{arriba: } ${arriba(t)}$`,
  });

  // ───────────────────────────── Lección 3 · radar y coordenadas ─────────────────────────────

  // 1 · El radar (ensayo): el barco da vueltas alrededor de la isla; se fija el ángulo y la distancia de la sonda para que llegue
  // al mismo tiempo que el barco. La estela dice cuánto avanza el barco en un minuto.
  const RD = { x: 170, y: 140, u: 13, rim: 124 };
  const metaR = p => ({ g: (p.g0 + p.w * p.min) % 360, r: p.r0 });
  const barco = (K, x, y, g, cls) => K.p([[-9, -4], [7, -4], [11, 0], [7, 4], [-9, 4]].map(q => gira(q, [0, 0], g + 90)).map(([a, b]) => [x + a, y - b]), cls);
  XG.ensayo('radar-barco', {
    guia: [['turn', 'Gira el rayo desde el borde, corre la sonda sobre él y toca ▶ para lanzarla.', {}]],
    pie: 'Fija el ángulo y la distancia de la sonda del radar.', alto: () => 290, ms: 2600, vive: true,
    ini: () => ({ g: 0, r: 2 }),
    asas: () => [
      { k: 'g', min: 0, max: 345, paso: 15, cara: XG.asa.xy, en: v => XPK.at(RD.x, RD.y, RD.rim, v.g), de: (x, y) => vuelta(ang(x, y, RD.x, RD.y)) },
      { k: 'r', min: 1, max: 7, paso: 1, cara: XG.asa.punto, en: v => XPK.at(RD.x, RD.y, v.r * RD.u, v.g), de: (x, y, v) => { const a = v.g * Math.PI / 180; return ((x - RD.x) * Math.cos(a) - (y - RD.y) * Math.sin(a)) / RD.u; } },
    ],
    logra: (v, p) => { const m = metaR(p); return v.g === m.g && v.r === m.r; },
    resultado: (v, p) => { const m = metaR(p); return v.g === m.g && v.r === m.r ? 'La sonda y el barco llegaron juntos.' : v.g === m.g ? 'Buen rumbo, pero la sonda no cayó en el anillo del barco.' : 'Cuando la sonda llegó, el barco estaba en otro lugar.'; },
    sol: p => metaR(p), texto: p => { const m = metaR(p); return `${m.r} anillos a ${m.g}°`; },
    aviso: () => 'El barco no cambia de anillo: solo cambia su ángulo. Mira cuánto avanzó entre las marcas de la estela y súmale eso por cada minuto que tarda la sonda.',
    bien: (v, p) => `En ${p.min} minutos el barco avanza ${p.w * p.min}°: de ${p.g0}° pasa a ${metaR(p).g}°, siempre en el anillo ${p.r0}.`,
    lee: v => `$(${T(v.r)};\\ ${T(v.g)}^\\circ)$`,
    dib(v, K, p, t, mem) {
      const { x, y, u } = RD;
      let s = K.c(x, y, 8 * u + 6, 'fc');
      for (let r = 1; r <= 8; r++) s += K.arc(x, y, r * u, 0, 359.95, r % 2 ? 'lr' : 'lm');
      for (let g = 0; g < 360; g += 30) { const a = XPK.at(x, y, 8 * u + 6, g), b = XPK.at(x, y, 8 * u - 2, g), q = XPK.at(x, y, 8 * u + 18, g); s += K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(q[0], q[1] + 4, `${g}°`, 's tm'); }
      // El barrido que gira solo.
      if (t === 0 && mem.reloj) { const b = (mem.reloj * 50) % 360; s += `<g opacity=".28">${K.sec(x, y, 8 * u, b - 24, b, 'fo')}</g>`; }
      // El barco: estela de los minutos anteriores y su lugar.
      const gb = p.g0 + p.w * p.min * suave(t), P = XPK.at(x, y, p.r0 * u, gb);
      [2, 1].forEach(k => { const q = XPK.at(x, y, p.r0 * u, p.g0 - p.w * k); s += K.c(q[0], q[1], 3.5, k === 2 ? 'fM rastro' : 'fM'); });
      s += K.arc(x, y, p.r0 * u, p.g0 - 2 * p.w, gb, 'lm d');
      mem.rastros.forEach(r => { const q = XPK.at(x, y, r.v.r * u, r.v.g); s += K.l(q[0] - 6, q[1] - 6, q[0] + 6, q[1] + 6, 'lf rastro') + K.l(q[0] - 6, q[1] + 6, q[0] + 6, q[1] - 6, 'lf rastro'); });
      const m = metaR(p), bien = v.g === m.g && v.r === m.r;
      s += barco(K, P[0], P[1], gb, t >= 1 && bien ? 'fo' : 'fG');
      // El rayo y la sonda.
      const R = XPK.at(x, y, 8 * u, v.g), S = XPK.at(x, y, v.r * u * suave(t), v.g), D = XPK.at(x, y, v.r * u, v.g);
      s += K.l(x, y, R[0], R[1], 'la') + K.c(x, y, 4, 'fk');
      if (t > 0) s += K.c(S[0], S[1], 5, t >= 1 ? (bien ? 'fo' : 'fF') : 'fA');
      if (t >= 1 && !bien) s += K.c(D[0], D[1], 9, 'fn d');
      return s;
    },
  });

  // 2 · La estaca del cuadrado: con A y B ya clavadas, se ponen C y D para cerrar una cerca cuadrada hacia el lago.
  const GQ = plano({ x0: 0, x1: 7, y0: -2, y1: 7, u: 22, ox: 93, oy: 214 });
  const esqCD = p => { const [a, b] = p.A, [c, d] = p.B, wx = c - a, wy = d - b; return { cx: c - wy, cy: d + wx, dx: a - wy, dy: b + wx }; };
  XG.tacto('estaca-cuadrada', {
    guia: [['drag', 'Arrastra las estacas C y D hasta cerrar la cerca; al comprobar, se miden lados y esquinas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Clava las estacas C y D.', alto: () => 264,
    ini: p => ({ cx: p.ini[0], cy: p.ini[1], dx: p.ini[2], dy: p.ini[3] }),
    asas: () => [
      { k: ['cx', 'cy'], min: [GQ.x0, GQ.y0], max: [GQ.x1, GQ.y1], paso: 1, cara: XG.asa.xy, en: v => [GQ.X(v.cx), GQ.Y(v.cy)], de: (x, y) => [GQ.gx(x), GQ.gy(y)], limita: v => !(v.cx === v.dx && v.cy === v.dy) },
      { k: ['dx', 'dy'], min: [GQ.x0, GQ.y0], max: [GQ.x1, GQ.y1], paso: 1, cara: XG.asa.xy, en: v => [GQ.X(v.dx), GQ.Y(v.dy)], de: (x, y) => [GQ.gx(x), GQ.gy(y)], limita: v => !(v.cx === v.dx && v.cy === v.dy) },
    ],
    ok: (v, p) => { const m = esqCD(p); return v.cx === m.cx && v.cy === m.cy && v.dx === m.dx && v.dy === m.dy; },
    sol: p => esqCD(p), texto: p => { const m = esqCD(p); return `C en (${m.cx}, ${m.cy}) y D en (${m.dx}, ${m.dy})`; },
    vivo: v => `$C(${T(v.cx)}, ${T(v.cy)})\\quad D(${T(v.dx)}, ${T(v.dy)})$`,
    dib(v, K, p, f) {
      let s = K.r(GQ.X(0), 4, 7 * GQ.u, 16, 'fa', 8) + K.t(GQ.X(3.5), 16, 'lago', 's ta') + red(K, GQ);
      const Q = [p.A, p.B, [v.cx, v.cy], [v.dx, v.dy]], S = pts(GQ, Q), m = esqCD(p), bien = v.cx === m.cx && v.cy === m.cy && v.dx === m.dx && v.dy === m.dy;
      s += K.p(S, f >= 1 ? (bien ? 'fo' : 'ff') : 'fn') + K.pl([...S, S[0]], 'lg d');
      ['A', 'B'].forEach((e, i) => { s += K.c(S[i][0], S[i][1], 6, 'fG') + K.t(S[i][0] + (i ? 10 : -10), S[i][1] + 16, e, 'b tg'); });
      s += K.t(S[2][0] + 14, S[2][1] - 8, 'C', 'b ta') + K.t(S[3][0] - 14, S[3][1] - 8, 'D', 'b ta');
      if (f > 0) {
        let r = '';
        for (let i = 0; i < 4; i++) { const P = Q[i], Q2 = Q[(i + 1) % 4], L2 = (Q2[0] - P[0]) ** 2 + (Q2[1] - P[1]) ** 2; r += K.t((S[i][0] + S[(i + 1) % 4][0]) / 2 + 8, (S[i][1] + S[(i + 1) % 4][1]) / 2 - 6, `√${L2}`, 's tm', 'start'); }
        s += K.f(f, r);
      }
      return s;
    },
    aviso: () => 'Gira la flecha de A a B un cuarto de vuelta, contra el reloj: lo que avanzaba a la derecha ahora sube y lo que subía ahora va a la izquierda. Esa flecha lleva de B a C y de A a D.',
    bien: (v, p) => { const [a, b] = p.A, [c, d] = p.B; return `De A a B se avanza (${N(c - a)}, ${N(d - b)}); girada un cuarto de vuelta queda (${N(-(d - b))}, ${N(c - a)}): los cuatro lados miden √${(c - a) ** 2 + (d - b) ** 2} y las esquinas son rectas.`; },
  });

  // 3 · El contraejemplo del radio: alguien dice que a cierta distancia del origen solo están los puntos sobre los ejes; se
  // arrastra un punto que le lleve la contraria. Al comprobar, el compás traza todos los que están a esa distancia.
  const GR = plano({ x0: -10, x1: 10, y0: -10, y1: 10, u: 11, ox: 170, oy: 122 });
  XG.tacto('otro-radio', {
    guia: [['drag', 'Arrastra el punto; al comprobar, el compás traza todos los que están a esa distancia.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el punto por la cuadrícula.', alto: () => 246,
    ini: p => ({ x: p.d, y: 0 }),
    asas: () => [{ k: ['x', 'y'], min: [GR.x0, GR.y0], max: [GR.x1, GR.y1], paso: 1, cara: XG.asa.xy, en: v => [GR.X(v.x), GR.Y(v.y)], de: (x, y) => [GR.gx(x), GR.gy(y)] }],
    ok: (v, p) => v.x !== 0 && v.y !== 0 && v.x * v.x + v.y * v.y === p.d * p.d,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }), texto: p => `por ejemplo (${p.sol[0]}, ${p.sol[1]})`,
    vivo: v => `$(${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, f) {
      let s = red(K, GR);
      const P = [GR.X(v.x), GR.Y(v.y)], O = [GR.X(0), GR.Y(0)], d2 = v.x * v.x + v.y * v.y, bien = v.x !== 0 && v.y !== 0 && d2 === p.d * p.d;
      s += K.l(O[0], O[1], P[0], P[1], 'la d') + K.c(O[0], O[1], 4, 'fk');
      if (f > 0) s += K.f(f, K.arc(O[0], O[1], p.d * GR.u * Math.min(1, f * 1.2), 0, 359.95, 'lg gr') + K.pl([O, [P[0], O[1]], P], 'lm d') + K.t(P[0] + 10, P[1] - 10, `√${N(d2)}`, bien ? 'to' : 'tf', 'start'));
      return s + K.c(P[0], P[1], 5, f >= 1 ? (bien ? 'fo' : 'fF') : 'fA');
    },
    aviso: (v, p) => (v.x === 0 || v.y === 0 ? 'Ese punto está sobre un eje: es justo de los que él ya nombró. Busca uno que no esté sobre los ejes.' : `Ese punto está a √${v.x * v.x + v.y * v.y} del origen; para estar a ${p.d}, los cuadrados de sus dos coordenadas deben sumar ${p.d * p.d}.`),
    bien: (v, p) => `${v.x * v.x} + ${v.y * v.y} = ${p.d * p.d}: ese punto está a ${p.d} del origen y no está sobre los ejes. La afirmación era falsa.`,
  });

  // 4 · El dron atado al rincón: el cable debe quedar tenso y el dron, sobre la línea pintada del piso. Una asa mueve su sombra en
  // el piso y la otra, su altura.
  const DR = { ox: 170, oy: 124, u: 12 };
  const iso3 = (x, y, z) => [DR.ox + (x - y) * DR.u * 0.866, DR.oy + (x + y) * DR.u * 0.4 - z * DR.u];
  XG.tacto('dron-rincon', {
    guia: [['drag', 'Mueve la sombra del dron en el piso y súbelo con la otra asa; al comprobar, el cable se tensa.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve el dron: su sombra y su altura.', alto: () => 262,
    ini: () => ({ x: 2, y: 4, z: 6 }),
    asas: p => [
      { k: ['x', 'y'], min: [0, 0], max: [p.lado, p.lado], paso: 1, r: 11, cara: XG.asa.xy, en: v => iso3(v.x, v.y, 0), de: (sx, sy) => { const a = (sx - DR.ox) / (DR.u * 0.866), b = (sy - DR.oy) / (DR.u * 0.4); return [(a + b) / 2, (b - a) / 2]; } },
      { k: 'z', min: 1, max: p.alto, paso: 1, r: 11, cara: XG.asa.v, en: v => iso3(v.x, v.y, v.z), de: (sx, sy, v) => (iso3(v.x, v.y, 0)[1] - sy) / DR.u },
    ],
    ok: (v, p) => v.x === v.y && v.x * v.x + v.y * v.y + v.z * v.z === p.cable * p.cable,
    sol: p => ({ x: p.sol[0], y: p.sol[1], z: p.sol[2] }), texto: p => `el dron en (${p.sol.join(', ')})`,
    vivo: v => `$(${T(v.x)}, ${T(v.y)}, ${T(v.z)})$`,
    dib(v, K, p, f) {
      const L = p.lado, Hh = p.alto, P = iso3;
      let s = K.p([P(0, 0, 0), P(L, 0, 0), P(L, L, 0), P(0, L, 0)], 'fc') + K.p([P(0, 0, 0), P(0, 0, Hh), P(0, L, Hh), P(0, L, 0)], 'fa') + K.p([P(0, 0, 0), P(0, 0, Hh), P(L, 0, Hh), P(L, 0, 0)], 'fa');
      for (let i = 1; i < L; i++) s += K.l(...P(i, 0, 0), ...P(i, L, 0), 'lr') + K.l(...P(0, i, 0), ...P(L, i, 0), 'lr');
      const E = P(L, L, 0);
      s += K.l(...P(0, 0, 0), ...E, 'lg gr') + K.t(E[0], E[1] + 18, 'línea pintada', 's tg');
      const D = P(v.x, v.y, Math.max(1, v.z)), Sh = P(v.x, v.y, 0), O = P(0, 0, 0), c2 = v.x * v.x + v.y * v.y + v.z * v.z, bien = v.x === v.y && c2 === p.cable * p.cable;
      s += `<ellipse class="xf fM" cx="${K.n(Sh[0])}" cy="${K.n(Sh[1])}" rx="9" ry="4"/>` + K.l(Sh[0], Sh[1], D[0], D[1], 'lm d');
      s += K.c(O[0], O[1], 4, 'fk') + K.t(O[0], O[1] - 8, 'rincón', 's tm');
      if (f > 0) s += K.f(f, K.l(O[0], O[1], D[0], D[1], bien ? 'lo gr' : 'lf gr') + K.t((O[0] + D[0]) / 2 - 10, (O[1] + D[1]) / 2, `√${c2}`, bien ? 'to' : 'tf', 'end'));
      else { const M = [(O[0] + D[0]) / 2, Math.max(O[1], D[1]) + 26]; s += `<path class="xl lm d" d="M${K.n(O[0])} ${K.n(O[1])} Q${K.n(M[0])} ${K.n(M[1])} ${K.n(D[0])} ${K.n(D[1])}"/>`; }
      s += K.r(D[0] - 12, D[1] - 4, 24, 8, 'fA', 4) + K.l(D[0] - 15, D[1] - 7, D[0] - 5, D[1] - 7, 'la') + K.l(D[0] + 5, D[1] - 7, D[0] + 15, D[1] - 7, 'la');
      return s;
    },
    aviso: (v, p) => (v.x !== v.y ? 'El dron debe ir sobre la línea pintada: ahí sus dos coordenadas del piso son iguales.' : `En (${v.x}, ${v.y}, ${v.z}) el cable mediría √${v.x * v.x + v.y * v.y + v.z * v.z}: para medir ${p.cable}, los tres cuadrados deben sumar ${p.cable * p.cable}.`),
    bien: (v, p) => `${v.x * v.x} + ${v.y * v.y} + ${v.z * v.z} = ${p.cable * p.cable}: el cable de ${p.cable} m queda tenso y el dron vuela sobre la línea.`,
  });

  // 5 · La antena entre dos pueblos (ensayo): se pone la antena en la carretera y, al lanzar, la señal sale en ondas; debe llegar a
  // los dos pueblos al mismo tiempo.
  const GA = plano({ x0: 0, x1: 10, y0: 0, y1: 7, u: 26, ox: 40, oy: 216 });
  const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
  XG.ensayo('antena-pueblos', {
    guia: [['drag', 'Corre la antena por la carretera y toca ▶: la señal sale en ondas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la antena en la carretera y enciéndela.', alto: () => 250, ms: 2400, lanza: () => [44, 22],
    ini: () => ({ x: 0 }),
    asas: () => [{ k: 'x', min: 0, max: 9, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [GA.X(v.x), GA.Y(0)], de: x => GA.gx(x) }],
    logra: (v, p) => casi(dist([v.x, 0], p.A) ** 2, dist([v.x, 0], p.B) ** 2),
    resultado: (v, p) => { const a = dist([v.x, 0], p.A), b = dist([v.x, 0], p.B); return casi(a * a, b * b) ? 'La señal llegó a los dos pueblos al mismo tiempo.' : `La señal llegó primero a ${a < b ? 'A' : 'B'}: ese pueblo quedó más cerca.`; },
    sol: p => ({ x: p.sol }), texto: p => `la antena en (${N(p.sol)}, 0)`,
    aviso: () => 'La antena debe quedar igual de lejos de A y de B. Con Pitágoras, cada distancia sale de lo que se avanza de lado y de lo que se sube.',
    bien: (v, p) => `Desde (${N(v.x)}, 0): ${N((v.x - p.A[0]) ** 2)} + ${p.A[1] ** 2} = ${N((v.x - p.B[0]) ** 2)} + ${p.B[1] ** 2}, y las dos distancias son iguales.`,
    lee: (v, p) => `$\\sqrt{${T((v.x - p.A[0]) ** 2 + p.A[1] ** 2)}}\\ \\text{y}\\ \\sqrt{${T((v.x - p.B[0]) ** 2 + p.B[1] ** 2)}}$`,
    dib(v, K, p, t, mem) {
      let s = red(K, GA) + K.r(GA.X(0) - 6, GA.Y(0) - 5, 10 * GA.u + 12, 10, 'fz', 4) + K.t(GA.X(10), GA.Y(0) + 22, 'carretera', 's tm', 'end');
      const a = dist([v.x, 0], p.A), b = dist([v.x, 0], p.B), R = Math.max(a, b) * 1.08 * suave(t), Q = [GA.X(v.x), GA.Y(0)];
      mem.rastros.forEach(r => { s += K.l(GA.X(r.v.x), GA.Y(0) - 10, GA.X(r.v.x), GA.Y(0) + 10, 'lf rastro'); });
      if (t > 0) for (let k = 0; k < 3; k++) { const rr = R - k * 0.9; if (rr > 0.1) s += K.arc(Q[0], Q[1], rr * GA.u, 0, 180, k ? 'lr' : 'lg'); }
      [['A', p.A, a], ['B', p.B, b]].forEach(([e, P, d]) => {
        const S = [GA.X(P[0]), GA.Y(P[1])], luz = t > 0 && R >= d - 1e-9;
        s += K.p([[S[0] - 10, S[1] + 8], [S[0] + 10, S[1] + 8], [S[0] + 10, S[1] - 3], [S[0], S[1] - 11], [S[0] - 10, S[1] - 3]], luz ? 'fG' : 'fc') + K.t(S[0] + 15, S[1] + 4, e, 'b', 'start');
        if (t >= 1) s += K.l(Q[0], Q[1], S[0], S[1], 'lm d') + K.t((Q[0] + S[0]) / 2 + 6, (Q[1] + S[1]) / 2, `√${N(d * d)}`, casi(a * a, b * b) ? 's to' : 's tf', 'start');
      });
      return s + K.l(Q[0], Q[1], Q[0], Q[1] - 22, 'la gr') + K.c(Q[0], Q[1] - 24, 4, 'fA');
    },
  });

  // 6 · El regreso en la niebla (ensayo): el puerto no se ve; con la bitácora del viaje de ida se fija el rumbo y la distancia del
  // regreso. Al lanzar, el barco navega y la niebla se abre.
  const NB = { x: 170, y: 136, u: 13, ring: 30 };
  const metaN = p => ({ g: (p.g0 + 180) % 360, r: p.r0 });
  const puerto = p => XPK.at(NB.x, NB.y, p.r0 * NB.u, (p.g0 + 180) % 360);
  XG.ensayo('niebla-puerto', {
    guia: [['turn', 'Gira el rumbo en la rosa, corre la distancia y toca ▶: el barco navega en la niebla.', {}]],
    pie: 'Fija el rumbo y la distancia del regreso.', alto: () => 270, ms: 2400, vive: true,
    ini: () => ({ g: 0, r: 4 }),
    asas: () => [
      { k: 'g', min: 0, max: 345, paso: 15, cara: XG.asa.punto, en: v => XPK.at(NB.x, NB.y, NB.ring, v.g), de: (x, y) => vuelta(ang(x, y, NB.x, NB.y)) },
      { k: 'r', min: 4, max: 9, paso: 1, cara: XG.asa.xy, en: v => XPK.at(NB.x, NB.y, v.r * NB.u, v.g), de: (x, y, v) => { const a = v.g * Math.PI / 180; return ((x - NB.x) * Math.cos(a) - (y - NB.y) * Math.sin(a)) / NB.u; } },
    ],
    logra: (v, p) => { const m = metaN(p); return v.g === m.g && v.r === m.r; },
    resultado: (v, p) => { const E = XPK.at(NB.x, NB.y, v.r * NB.u, v.g), P = puerto(p), d = Math.hypot(E[0] - P[0], E[1] - P[1]) / NB.u; return d < 1e-6 ? 'Llegó al puerto: la niebla se abrió sobre el faro.' : `El barco quedó a ${N(Math.round(d * 10) / 10)} millas del puerto.`; },
    sol: p => metaN(p), texto: p => { const m = metaN(p); return `${m.r} millas a ${m.g}°`; },
    aviso: () => 'Para volver se hace el mismo viaje al revés: la misma distancia y el rumbo opuesto, que es media vuelta (180°) más.',
    bien: (v, p) => `${p.g0}° + 180° = ${metaN(p).g}°: misma distancia, rumbo opuesto, y el barco vuelve al puerto.`,
    lee: v => `$(${T(v.r)};\\ ${T(v.g)}^\\circ)$`,
    dib(v, K, p, t, mem) {
      let s = '';
      const E = XPK.at(NB.x, NB.y, v.r * NB.u * suave(t), v.g), Pt = puerto(p), m = metaN(p), bien = v.g === m.g && v.r === m.r, r = mem.reloj || 0;
      mem.rastros.forEach(q => { const F = XPK.at(NB.x, NB.y, q.v.r * NB.u, q.v.g); s += K.l(NB.x, NB.y, F[0], F[1], 'lm d rastro') + K.c(F[0], F[1], 4, 'fM rastro'); });
      if (t >= 1) s += K.c(Pt[0], Pt[1], 16, bien ? 'fo' : 'fg') + K.p([[Pt[0] - 4, Pt[1] + 8], [Pt[0] + 4, Pt[1] + 8], [Pt[0] + 2, Pt[1] - 10], [Pt[0] - 2, Pt[1] - 10]], 'fG') + K.t(Pt[0] + 20, Pt[1] + 4, 'puerto', 's tg', 'start');
      // La niebla, que se mueve sola.
      let n = '';
      [[40, 70, 70], [270, 90, 80], [110, 220, 80], [280, 230, 70], [200, 170, 60], [60, 170, 50]].forEach(([x, y, w], k) => { n += `<ellipse class="xf fc sn" cx="${K.n(x + Math.sin(r * 0.4 + k) * 8)}" cy="${y}" rx="${w}" ry="${K.n(w * 0.42)}"/>`; });
      s += `<g opacity=".62">${n}</g>`;
      if (t > 0) s += K.l(NB.x, NB.y, E[0], E[1], 'la gr');
      // La rosa del rumbo alrededor del barco.
      s += K.arc(NB.x, NB.y, NB.ring, 0, 359.95, 'lm');
      for (let g = 0; g < 360; g += 45) { const a = XPK.at(NB.x, NB.y, NB.ring + 4, g), b = XPK.at(NB.x, NB.y, NB.ring - 3, g); s += K.l(a[0], a[1], b[0], b[1], 'lm'); }
      const z = XPK.at(NB.x, NB.y, NB.ring + 10, 0); s += K.t(z[0], z[1] - 6, '0°', 's tm', 'start');
      if (t === 0) { const R2 = XPK.at(NB.x, NB.y, v.r * NB.u, v.g); s += K.l(NB.x, NB.y, R2[0], R2[1], 'la d'); }
      s += barco(K, E[0], E[1], v.g - 90, 'fG');
      s += K.r(8, 6, 216, 36, 'fc', 8) + K.t(16, 21, 'bitácora de la ida:', 's tm', 'start') + K.t(16, 36, `${p.r0} millas a ${p.g0}° desde el puerto`, 's ta', 'start');
      return s;
    },
  });

  // 7 · El faro (suelta): el bote pide ayuda desde un punto del plano; se apunta el haz y, al soltar, el faro barre hasta ahí.
  const GF = plano({ x0: -6, x1: 6, y0: -6, y1: 6, u: 16, ox: 170, oy: 120 });
  const angF = t => (Math.atan2(t.y, t.x) * 180 / Math.PI + 360) % 360;
  XG.suelta('haz-del-faro', {
    guia: [['turn', 'Gira el haz del faro hacia el bote y suelta: el faro barre hasta ahí.', {}]],
    alto: 236, ms: 1600, pie: 'Apunta el haz del faro y suelta.',
    asa: () => ({ min: 0, max: 345, paso: 15, ini: 0, cara: XG.asa.xy, en: x => XPK.at(GF.ox, GF.oy, 76, x), de: (px, py) => vuelta(ang(px, py, GF.ox, GF.oy)) }),
    meta: t => Math.round(angF(t)),
    dib(t, x, K, p, f) {
      let s = red(K, GF);
      const a = x * suave(f), B = [GF.X(t.x), GF.Y(t.y)], ga = Math.round(angF(t)), H = XPK.at(GF.ox, GF.oy, 104, a);
      s += `<g opacity=".45">${K.sec(GF.ox, GF.oy, 104, a - 7, a + 7, 'fg')}</g>` + K.l(GF.ox, GF.oy, H[0], H[1], 'lg');
      const visto = f > 0 && Math.abs(((a - ga) % 360 + 540) % 360 - 180) < 8;
      if (visto || f >= 1) s += barco(K, B[0], B[1], 0, f >= 1 ? (x === ga ? 'fo' : 'fF') : 'fG');
      s += K.r(GF.ox - 6, GF.oy - 6, 12, 12, 'fk', 2) + K.c(GF.ox, GF.oy - 9, 4, 'fG');
      return s;
    },
    falla: (t, x) => { const cuad = g => Math.floor((((g % 360) + 360) % 360) / 90); return cuad(x) !== cuad(Math.round(angF(t))) ? 'El haz apuntó a otro cuadrante: mira los signos de x y de y para saber hacia dónde está el bote.' : 'El cuadrante va bien, pero el ángulo no: compara cuánto se va de lado con cuánto sube o baja.'; },
    cuenta: t => `$(${t.x}, ${t.y})\\ \\to\\ ${Math.round(angF(t))}^\\circ$`,
  });

  return { N, mismo, gira, refleja, MOLDE, V3, minimo };
})();
