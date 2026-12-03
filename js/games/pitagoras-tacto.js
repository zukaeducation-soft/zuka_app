// Preicfes · Matemáticas · «Pitágoras» (icf-ma-forma-2) con manipulación directa (spec 2026-12-03-ma-interactiva). Motivo de la
// lección: el plano de un constructor (css: .lesson[data-leccion="icf-ma-forma-2"]): se estiran catetos, se desliza una
// escalera, se gira una tabla, se sube una cumbrera. Los cuadrados se ven y se cuentan; las medidas que faltan salen al comprobar.
const PITA = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const raiz = x => Math.sqrt(Math.max(0, x));
  // Cuadrado de n × n casillas con la esquina de arriba a la izquierda en (x, y).
  const casillas = (K, x, y, n, u, cls) => {
    let s = K.r(x, y, n * u, n * u, cls, 0);
    for (let i = 1; i < n; i++) s += K.l(x + i * u, y, x + i * u, y + n * u, 'lr') + K.l(x, y + i * u, x + n * u, y + i * u, 'lr');
    return s;
  };
  const recto = (K, x, y, sx = 1, sy = -1, r = 9) => K.pl([[x + sx * r, y], [x + sx * r, y + sy * r], [x, y + sy * r]], 'lm');

  // 1 · Los tres cuadrados: se estiran los catetos y los cuadrados crecen con ellos.
  const C1 = { x: 104, y: 186, u: 11 };
  const tres = (K, a, b, f, c2) => {
    const { x, y, u } = C1, A = [x + a * u, y], B = [x, y - b * u], n = [b * u, -a * u];
    let s = casillas(K, x, y, a, u, 'fg') + casillas(K, x - b * u, y - b * u, b, u, 'fa');
    s += K.p([A, B, [B[0] + n[0], B[1] + n[1]], [A[0] + n[0], A[1] + n[1]]], 'fo') + K.p([[x, y], A, B], 'fz') + recto(K, x, y);
    const m = [(A[0] + B[0] + n[0]) / 2, (A[1] + B[1] + n[1]) / 2];
    s += K.t(m[0], m[1] + 6, f ? N(a * a + b * b) : '?', 'b');
    s += K.t(x + a * u / 2, y + a * u + 16, `cateto ${a}`, 's tg') + K.t(x - b * u / 2, y + 16, `cateto ${b}`, 's ta');
    if (f && c2) s += K.t(x + a * u / 2, y + a * u / 2 + 5, N(a * a), '') + K.t(x - b * u / 2, y - b * u / 2 + 5, N(b * b), '');
    return s;
  };
  XG.tacto('cuadrados-vivos', {
    ini: () => ({ a: 3, b: 2 }), alto: () => 292, pie: 'Estira los dos catetos: los cuadrados crecen con ellos.',
    asas: () => [{ k: 'a', min: 1, max: 8, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [C1.x + v.a * C1.u, C1.y], de: x => (x - C1.x) / C1.u }, { k: 'b', min: 1, max: 8, paso: 1, cara: XG.asa.v, en: v => [C1.x, C1.y - v.b * C1.u], de: (x, y) => (C1.y - y) / C1.u }],
    ok: (v, p) => v.a * v.a + v.b * v.b === p.c2, sol: p => ({ a: p.sol[0], b: p.sol[1] }), texto: p => `catetos ${p.sol[0]} y ${p.sol[1]}`,
    vivo: v => `$${v.a}^2 + ${v.b}^2$`,
    dib: (v, K, p, f) => tres(K, v.a, v.b, f, p.c2),
    aviso: (v, p) => `${v.a * v.a} + ${v.b * v.b} = ${v.a * v.a + v.b * v.b}: el cuadrado grande debía medir ${p.c2}.`,
    bien: (v, p) => `${v.a * v.a} + ${v.b * v.b} = ${p.c2}: la hipotenusa mide la raíz de ${p.c2}${Number.isInteger(raiz(p.c2)) ? `, que es ${raiz(p.c2)}` : `, casi ${N(Math.round(raiz(p.c2) * 10) / 10)}`}.`,
    lee: v => `$${v.a}^2 + ${v.b}^2 = ${v.a * v.a + v.b * v.b}$`,
  });

  // 2 · Llenar el cuadrado grande: ya entró el de un cateto; se estira el otro hasta que lo llene justo.
  XG.tacto('llena-cuadrado', {
    ini: () => ({ x: 1 }), alto: () => 232, pie: 'Estira el cuadrado. Al comprobar, sus casillas se vacían en el grande.',
    asas: p => [{ k: 'x', min: 1, max: p.max, paso: 1, cara: XG.asa.xy, en: v => [22 + 9 * v.x, 196 - 9 * v.x], de: (x, y) => ((x - 22) + (196 - y)) / 18 }],
    ok: (v, p) => p.a * p.a + v.x * v.x === p.c * p.c, sol: p => ({ x: raiz(p.c * p.c - p.a * p.a) }), texto: p => `lado ${N(raiz(p.c * p.c - p.a * p.a))}`,
    vivo: (v, p) => `$${p.a}^2 + ${v.x}^2$ casillas`,
    dib(v, K, p, f) {
      const c = p.c, u = 130 / c, x0 = 192, y0 = 62, oro = p.a * p.a, fin = oro + v.x * v.x, tot = oro + Math.round(v.x * v.x * f);   // las casillas solo se vacían al comprobar
      let s = casillas(K, 22, 196 - 9 * v.x, v.x, 9, 'fa') + K.t(22, 214, `lado ${v.x}`, 's ta', 'start');
      let g = '', a = '', r = '';
      for (let i = 0; i < tot; i++) {
        const fila = Math.floor(i / c), col = i % c, q = `M${K.n(x0 + col * u + 0.6)} ${K.n(y0 + 130 - (fila + 1) * u + 0.6)}h${K.n(u - 1.2)}v${K.n(u - 1.2)}h${K.n(-(u - 1.2))}z`;
        if (i >= c * c) r += q; else if (i < oro) g += q; else a += q;
      }
      s += `<path class="xf fG sn" d="${g}"/><path class="xf fA sn" d="${a}"/>${r ? `<path class="xf fF sn" d="${r}"/>` : ''}` + K.r(x0, y0, 130, 130, 'fn', 0);
      s += K.t(x0 + 65, 212, `el grande: ${c} × ${c}`, 's tm') + K.t(x0 + 65, 227, `ya entró el del ${p.a}`, 's tg');
      return s + K.f(f, K.t(96, 26, `${oro} + ${v.x * v.x} = ${fin}`, fin === c * c ? 'to' : 'tf'));
    },
    aviso: (v, p) => { const t = p.a * p.a + v.x * v.x; return t > p.c * p.c ? `Se rebosó: ${p.a * p.a} + ${v.x * v.x} = ${t}, y caben ${p.c * p.c}.` : `Quedaron huecos: ${p.a * p.a} + ${v.x * v.x} = ${t}, y caben ${p.c * p.c}.`; },
    bien: (v, p) => `${p.c * p.c} − ${p.a * p.a} = ${v.x * v.x}: el otro cateto mide ${v.x}.`,
  });

  // 3 · La escalera: mide siempre lo mismo; al mover el pie, la punta sube o baja por la pared.
  const E = { x: 64, y: 196, u: 10 };
  XG.tacto('apoya-escalera', {
    ini: p => ({ x: p.ini }), alto: () => 236, pie: 'Arrastra el pie de la escalera.',
    asas: p => [{ k: 'x', min: p.min || 1, max: p.L - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [E.x + v.x * (p.u || E.u), E.y], de: x => (x - E.x) / (p.u || E.u) }],
    ok: (v, p) => v.x * v.x + p.h * p.h === p.L * p.L, sol: p => ({ x: raiz(p.L * p.L - p.h * p.h) }), texto: p => `el pie a ${N(raiz(p.L * p.L - p.h * p.h))} m de la pared`,
    dib(v, K, p, f) {
      const { x, y } = E, u = p.u || E.u, alt = raiz(p.L * p.L - v.x * v.x), T = [x, y - alt * u], P = [x + v.x * u, y], V = y - p.h * u;
      let s = K.r(x - 14, 14, 14, y - 14, 'fz', 0) + K.l(20, y, 326, y, 'gr') + K.t(326, 26, `ventana a ${p.h} m`, 's tg', 'end')
        + K.f(f, K.r(x - 40, V - 12, 24, 24, 'fg', 3) + K.l(x - 28, V - 12, x - 28, V + 12, 'lm') + K.l(x - 40, V, x - 16, V, 'lm'));   // la ventana no se ve hasta comprobar
      for (let i = 1; i <= p.L; i++) s += K.l(x + i * u, y, x + i * u, y + (i % 5 ? 4 : 8), 'lm') + (i % 5 ? '' : K.t(x + i * u, y + 22, i, 's tm'));
      s += `<line class="xl la" x1="${K.n(P[0])}" y1="${K.n(P[1])}" x2="${K.n(T[0])}" y2="${K.n(T[1])}" style="stroke-width:5"/>` + K.c(T[0], T[1], 4.5, 'fA');
      s += K.t((P[0] + T[0]) / 2 + 12, (P[1] + T[1]) / 2 - 6, `${p.L} m`, 's ta', 'start');
      return s + K.f(f, recto(K, x, y) + K.t(x + v.x * u / 2, y - 6, N(v.x), 'tg') + K.t(x + 8, y - alt * u / 2, N(Math.round(alt * 10) / 10), 'tg', 'start'));
    },
    aviso: (v, p) => `Con el pie a ${v.x} m la punta queda a ${N(Math.round(raiz(p.L * p.L - v.x * v.x) * 10) / 10)} m, y la ventana está a ${p.h}.`,
    bien: (v, p) => `${p.L * p.L} − ${p.h * p.h} = ${v.x * v.x}: el pie va a ${v.x} m.`,
    lee: (v, p) => `$${v.x}^2 + ${p.h}^2 = ${p.L}^2$`,
  });

  // 4 · A cierta distancia en línea recta: un punto en la cuadrícula, ni en la fila ni en la columna de A.
  const Q = { x: 38, y: 234, u: 24 };
  XG.tacto('cuerda-diez', {
    ini: () => ({ x: 3, y: 0 }), alto: () => 262, pie: 'Arrastra el punto por la cuadrícula.',
    asas: () => [{ k: ['x', 'y'], min: [0, 0], max: [11, 9], paso: 1, cara: XG.asa.xy, en: v => [Q.x + v.x * Q.u, Q.y - v.y * Q.u], de: (x, y) => [(x - Q.x) / Q.u, (Q.y - y) / Q.u] }],
    ok: (v, p) => v.x > 0 && v.y > 0 && v.x * v.x + v.y * v.y === p.d * p.d, sol: p => ({ x: p.sol[0], y: p.sol[1] }), texto: p => `por ejemplo, ${p.sol[0]} a la derecha y ${p.sol[1]} arriba`,
    vivo: v => `$${v.x}^2 + ${v.y}^2$`,
    dib(v, K, p, f) {
      const { x, y, u } = Q, P = [x + v.x * u, y - v.y * u];
      let s = '';
      for (let i = 0; i <= 11; i++) s += K.l(x + i * u, y, x + i * u, y - 9 * u, 'lr');
      for (let j = 0; j <= 9; j++) s += K.l(x, y - j * u, x + 11 * u, y - j * u, 'lr');
      s += K.pl([[x, y], [P[0], y], P], 'lg d') + K.l(x, y, P[0], P[1], 'la gr') + K.c(x, y, 6, 'fG') + K.t(x - 14, y + 5, 'A', 'tg');
      if (v.x && v.y) s += recto(K, P[0], y, -1, -1, 8);
      return s + K.f(f, (v.x ? K.t(x + v.x * u / 2, y + 17, v.x, 'tg') : '') + (v.y ? K.t(P[0] + 9, y - v.y * u / 2 + 4, v.y, 'tg', 'start') : ''));
    },
    aviso: (v, p) => (v.x === 0 || v.y === 0 ? 'Quedó en la misma línea de A: debe ir en diagonal.' : `${v.x * v.x} + ${v.y * v.y} = ${v.x * v.x + v.y * v.y}, y ${p.d} al cuadrado es ${p.d * p.d}.`),
    bien: (v, p) => `${v.x * v.x} + ${v.y * v.y} = ${p.d * p.d}: queda a ${p.d} en línea recta.`,
    lee: (v, p) => `$\\sqrt{${v.x * v.x} + ${v.y * v.y}} = ${N(Math.round(raiz(v.x * v.x + v.y * v.y) * 100) / 100)}$`,
  });

  // 5 · La escuadra sin escuadra: se gira una tabla y la cinta mide el tercer lado. Solo hay ángulo recto con una medida.
  const O = { x: 70, y: 196, u: 15 };
  const cinta = (p, g) => raiz(p.a * p.a + p.b * p.b - 2 * p.a * p.b * Math.cos(g * Math.PI / 180));
  XG.tacto('cierra-escuadra', {
    ini: () => ({ g: 50 }), alto: () => 232, pie: 'Gira la tabla corta y mira la cinta.',
    asas: p => [{ k: 'g', min: 30, max: 150, paso: 2, cara: XG.asa.xy, en: v => XPK.at(O.x, O.y, p.b * O.u, v.g), de: (x, y) => { const g = Math.atan2(O.y - y, x - O.x) * 180 / Math.PI; return g < 0 ? (g < -90 ? 180 : 0) : g; } }],
    ok: v => v.g === 90, sol: () => ({ g: 90 }), texto: p => `la cinta marca ${N(raiz(p.a * p.a + p.b * p.b))}`,
    dib(v, K, p, f) {
      const { x, y, u } = O, A = [x + p.a * u, y], B = K.at(x, y, p.b * u, v.g), L = cinta(p, v.g), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      const tabla = (P, cls) => `<line class="xl ${cls}" x1="${x}" y1="${y}" x2="${K.n(P[0])}" y2="${K.n(P[1])}" style="stroke-width:8"/>`;
      let s = K.l(A[0], A[1], B[0], B[1], 'lg d') + tabla(A, 'la') + tabla(B, 'la') + K.c(x, y, 4, 'fk');
      s += K.r(m[0] - 30, m[1] - 30, 60, 22, 'fg', 11) + K.t(m[0], m[1] - 14, `${L.toFixed(1)} m`, 's') + K.t(x + p.a * u / 2, y + 22, `${p.a} m`, 's ta') + K.t(B[0] - 14, B[1] - 12, `${p.b} m`, 's ta');
      return s + K.f(f, v.g === 90 ? recto(K, x + 4, y - 4, 1, -1, 12) : K.ang([x, y], A, B, 20, `${v.g}°`, 'ff', 'tf'));
    },
    aviso: (v, p) => `La cinta marca ${cinta(p, v.g).toFixed(1)}. Con la esquina a escuadra mediría la raíz de ${p.a * p.a} + ${p.b * p.b}.`,
    bien: (v, p) => `${p.a * p.a} + ${p.b * p.b} = ${p.a * p.a + p.b * p.b}: cuando la cinta marca ${N(raiz(p.a * p.a + p.b * p.b))}, el ángulo es recto.`,
  });

  // 6 · Pitágoras escondido: un techo de dos vigas iguales. La altura parte la base en dos.
  const T = { y: 206, u: 13 };
  XG.tacto('sube-cumbrera', {
    ini: () => ({ h: 2 }), alto: () => 240, pie: 'Sube o baja la punta del techo.',
    asas: p => [{ k: 'h', min: 1, max: p.max, paso: 1, cara: XG.asa.v, en: v => [170, T.y - v.h * (p.u || T.u)], de: (x, y) => (T.y - y) / (p.u || T.u) }],
    ok: (v, p) => (p.base / 2) ** 2 + v.h * v.h === p.L * p.L, sol: p => ({ h: raiz(p.L * p.L - (p.base / 2) ** 2) }), texto: p => `${N(raiz(p.L * p.L - (p.base / 2) ** 2))} m de alto`,
    dib(v, K, p, f) {
      const u = p.u || T.u, w = p.base * u / 2, y = T.y, P = [170, y - v.h * u], viga = raiz((p.base / 2) ** 2 + v.h * v.h);
      let s = K.p([[170 - w, y], [170 + w, y], P], 'fa') + K.l(170, y, P[0], P[1], 'lg d') + recto(K, 170, y, 1, -1, 8) + K.cota(170 - w, y + 10, 170 + w, y + 10, `base ${p.base} m`);
      s += K.pl([[170 - w, y], P, [170 + w, y]], 'gr') + K.t(26, 26, `vigas de ${p.L} m`, 's ta', 'start');
      return s + K.f(f, K.t(170 - w / 2 - 14, y - v.h * u / 2, N(Math.round(viga * 10) / 10), viga === p.L ? 'to' : 'tf', 'end') + K.t(170 + 8, y - v.h * u / 2 + 4, v.h, 'tg', 'start') + K.t(170 - w / 2, y - 6, p.base / 2, 'tg'));
    },
    aviso: (v, p) => `Con ${v.h} m de alto cada viga mediría ${N(Math.round(raiz((p.base / 2) ** 2 + v.h * v.h) * 10) / 10)}, y son de ${p.L}.`,
    bien: (v, p) => `Media base es ${p.base / 2}: ${p.L * p.L} − ${(p.base / 2) ** 2} = ${v.h * v.h}, y la altura es ${v.h}.`,
  });

  // 7 · En movimiento: se saca cinta hasta el largo del lado que falta y, al soltar, la pieza vuela a su sitio.
  const V = { x: 56, y: 190, u: 10, cu: 9, cy: 234 };   // la cinta va a otra escala que el triángulo: no sirve para medirlo
  XG.suelta('encaja-viga', {
    alto: 256, ms: 1300, pie: 'Saca la cinta hasta el largo justo y suelta.',
    asa: () => ({ min: 1, max: 27, paso: 1, ini: 1, cara: XG.asa.h, en: L => [30 + L * V.cu, V.cy], de: px => (px - 30) / V.cu }),
    meta: t => t[t.falta],
    dib(t, L, K, p, f) {
      const { x, y, u } = V, A = [x + t.a * u, y], B = [x, y - t.b * u], hyp = Math.hypot(t.a, t.b);
      const lado = { a: [[x, y], [1, 0]], b: [[x, y], [0, -1]], c: [A, [-t.a / hyp, -t.b / hyp]] };
      let s = K.p([[x, y], A, B], 'fz') + recto(K, x, y);
      const linea = (k, P, R2) => (t.falta === k ? K.l(P[0], P[1], R2[0], R2[1], 'lg d') : K.l(P[0], P[1], R2[0], R2[1], 'gr'));
      s += linea('a', [x, y], A) + linea('b', [x, y], B) + linea('c', A, B);
      const rot = k => (t.falta === k ? (f >= 1 ? `${t[k]}` : '?') : `${t[k]}`);
      s += K.t(x + t.a * u / 2, y + 17, rot('a'), t.falta === 'a' ? 'b tg' : 's') + K.t(x - 10, y - t.b * u / 2 + 4, rot('b'), t.falta === 'b' ? 'b tg' : 's', 'end') + K.t(x + t.a * u / 2 + 12, y - t.b * u / 2 - 8, rot('c'), t.falta === 'c' ? 'b tg' : 's', 'start');
      // La cinta, con sus marcas cada 5.
      s += K.r(30, V.cy - 7, 28 * V.cu, 14, 'fc', 3);
      for (let i = 0; i <= 28; i++) s += K.l(30 + i * V.cu, V.cy + 7, 30 + i * V.cu, V.cy + (i % 5 ? 10 : 13), 'lm') + (i % 5 || !i ? '' : K.t(30 + i * V.cu, V.cy + 21, i, 's tm'));
      const [S, d] = lado[t.falta], e = 1 - (1 - f) * (1 - f), mix = (P, R2) => [P[0] + (R2[0] - P[0]) * e, P[1] + (R2[1] - P[1]) * e];
      const P0 = mix([30, V.cy], S), P1 = mix([30 + L * V.cu, V.cy], [S[0] + d[0] * L * u, S[1] + d[1] * L * u]);
      const cls = f >= 1 ? (L === t[t.falta] ? 'lo' : 'lf') : 'la';
      return s + `<line class="xl ${cls}" x1="${K.n(P0[0])}" y1="${K.n(P0[1])}" x2="${K.n(P1[0])}" y2="${K.n(P1[1])}" style="stroke-width:7"/>` + (f ? '' : K.t(Math.min(300, 30 + L * V.cu + 22), V.cy - 14, L, 'ta'));
    },
    falla: (t, L) => `Una pieza de ${L} queda ${L > t[t.falta] ? 'larga' : 'corta'}. ${t.falta === 'c' ? 'Falta la hipotenusa: se suman los cuadrados.' : 'Falta un cateto: al cuadrado grande se le resta el otro.'}`,
    cuenta: t => (t.falta === 'c' ? `$\\sqrt{${t.a}^2 + ${t.b}^2} = ${t.c}$` : `$\\sqrt{${t.c}^2 - ${t.falta === 'a' ? t.b : t.a}^2} = ${t[t.falta]}$`),
  });

  return { tres, casillas, recto, cinta, N };
})();
