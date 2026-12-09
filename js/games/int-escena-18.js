// Cálculo Integral · juegos de la lección int-18 «Secciones transversales y discos» (spec 2026-12-07-curso-calculo-integral). Un
// sólido se rebana: si cada corte tiene área A(x), el volumen es ∫ A(x) dx. Con secciones de forma conocida A sale de la base; si
// el sólido gira, cada corte es un disco de área πR², con R medido desde el eje de giro. Los sólidos van en 2D con perspectiva
// sencilla (óvalos para los discos). Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas
// XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                       // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);           // número para TeX
  // f lineal a trozos por sus puntos [[x, f(x)], …] y su integral exacta (trapecios entre los quiebres).
  const lin = pts => t => {
    if (t <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (t <= pts[i][0] + 1e-12) { const [a, fa] = pts[i - 1], [b, fb] = pts[i]; return fa + (fb - fa) * (t - a) / (b - a); }
    return pts.at(-1)[1];
  };
  const integ = (pts, a, b) => {
    const f = lin(pts), xs = [a, ...pts.map(q => q[0]).filter(x => x > a && x < b), b];
    let s = 0;
    for (let i = 1; i < xs.length; i++) s += (f(xs[i - 1]) + f(xs[i])) / 2 * (xs[i] - xs[i - 1]);
    return Math.round(s * 1e6) / 1e6;
  };
  // Óvalo (un disco o un corte visto de lado) como polígono.
  const ovalo = (K, cx, cy, rx, ry, cls, n = 36) => {
    const q = [];
    for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n; q.push([cx + Math.max(rx, 0.4) * Math.cos(a), cy + Math.max(ry, 0.4) * Math.sin(a)]); }
    return K.p(q, cls);
  };
  // Sólido acostado: eje horizontal a la altura Y0 del lienzo, radio rad(x) en píxeles, de a a b.
  const acostado = (K, X, Y0, rad, a, b, cls, n = 48) => {
    if (!(b - a > 1e-9)) return '';
    const up = [], dn = [];
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, r = rad(x); up.push([X(x), Y0 - r]); dn.push([X(x), Y0 + r]); }
    return K.p([...up, ...dn.reverse()], cls);
  };
  const TAPA = 0.32;   // un disco de radio r se ve como un óvalo de r · 0.32 por r

  // ---------------------------------------------------------------------------- rebanar: el volumen es el área bajo A(x)
  // Arriba un poste torneado con la sección A(x) de la gráfica de abajo. Se arrastra el corte x: el trozo de la izquierda y el área
  // bajo A se pintan en vivo. Al comprobar sale el volumen.
  //   params { pts, x1, ymax, T, x0, ini, sol, k (píxeles por √A), trampas: { fin, ini }, mira: [falta, sobra], ok }
  const C1 = { x: 34, y: 142, w: 280, h: 94 }, Y1 = 68;
  const p1 = p => INTK.plano({ x0: 0, x1: p.x1, y0: 0, y1: p.ymax }, C1);
  XG.figura('rebanada-corta-volumen', {
    ini: p => ({ x: p.ini }),
    manijas: p => { const P = p1(p); return [{ k: 'x', min: p.x0, max: p.x1, paso: 0.5, rot: () => 'x', en: v => [P.X(v.x), Y1], de: x => P.x(x) }]; },
    ok: (v, p) => v.x === p.sol,
    sol: p => ({ x: p.sol }),
    texto: p => `$x = ${p.sol}$: $\\int_0^{${p.sol}} A(x)\\,dx = ${p.T}$ dm³`,
    alto: () => 262, pie: 'Arrastra el corte x: el trozo de la izquierda se pinta.',
    dib(v, K, p, f) {
      const P = p1(p), A = lin(p.pts), rad = x => p.k * Math.sqrt(Math.max(0, A(x))), V = integ(p.pts, 0, v.x), bien = Math.abs(V - p.T) < 1e-9;
      let h = K.t(8, 16, `meta: V = ${N(p.T)} dm³`, 's ta', 'start');
      h += acostado(K, P.X, Y1, rad, 0, p.x1, 'fc') + acostado(K, P.X, Y1, rad, 0, v.x, 'fa')
        + ovalo(K, P.X(p.x1), Y1, TAPA * rad(p.x1), rad(p.x1), 'fc') + ovalo(K, P.X(v.x), Y1, TAPA * rad(v.x), rad(v.x), 'fg')
        + K.l(P.X(0) - 8, Y1, P.X(p.x1) + 12, Y1, 'lm d');
      h += INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'A(x)' }) + INTK.area(K, P, A, 0, v.x, 'fa') + INTK.curva(K, P, A, 'la gr')
        + K.l(P.X(v.x), Y1 + rad(v.x), P.X(v.x), P.Y(0), 'lm d');
      return h + K.f(f, K.t(332, 16, `V(${N(v.x)}) = ${N(V)} dm³ ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$V(${v.x}) = \\int_0^{${v.x}} A(x)\\,dx = ${T(integ(p.pts, 0, v.x))}$`,
    aviso: (v, p) => {
      const A = lin(p.pts), V = integ(p.pts, 0, v.x);
      if (p.trampas?.fin && Math.abs(A(v.x) * v.x - p.T) < 1e-9) return p.trampas.fin;
      if (p.trampas?.ini && Math.abs(A(0) * v.x - p.T) < 1e-9) return p.trampas.ini;
      return V < p.T ? p.mira[0] : p.mira[1];
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------------- secciones de forma conocida: el área de cada una
  // Tres secciones apoyadas en un segmento s de la base: cuadrado, semicírculo con ese diámetro y triángulo rectángulo isósceles con
  // un cateto en él. Se arrastra a cada una su área.   params { metas, fichas, trampas, mira, ok }
  const CX2 = [62, 170, 278], B2 = 122, S2 = 70;
  XG.rotula('rebanada-forma-seccion', {
    slots: () => CX2.map(x => ({ x, y: 170, w: 96, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 226,
    texto: p => `cuadrado: ${p.metas[0]}; semicírculo: ${p.metas[1]}; triángulo: ${p.metas[2]}`,
    fondo(K, p, f) {
      const [a, b, c] = CX2, m = S2 / 2;
      let h = K.r(a - m, B2 - S2, S2, S2, 'fa', 0) + K.sec(b, B2, m, 0, 180, 'fa') + K.p([[c - m, B2], [c + m, B2], [c - m, B2 - S2]], 'fa')
        + K.r(c - m, B2 - 10, 10, 10, 'fn', 0);
      h += CX2.map(x => K.l(x - m, B2, x + m, B2, 'lf gr') + K.t(x, B2 + 15, 's', 's tf')).join('');
      h += K.t(a, 30, 'cuadrado', 's tm') + K.t(b, 30, 'semicírculo', 's tm') + K.t(c, 30, 'triángulo', 's tm');
      return h + K.f(f, K.t(a, 212, 'con s = 2: 4', 's to') + K.t(b, 212, '≈ 1.57', 's to') + K.t(c, 212, '= 2', 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------ secciones cuadradas sobre una base del piso
  // La base es la región entre y = −√x y y = √x (0 ≤ x ≤ L), dibujada en el piso. En x = c se levanta un cuadrado: se arrastra su
  // altura. Al comprobar se levantan los demás y sale el volumen.   params { L, c, ini, min, max, sol, trampa, mira: [bajo, alto], ok }
  const O3 = [44, 206], U3 = 56, DX3 = 20, DY3 = 14, UZ3 = 30;
  const S3 = (x, y, z) => [O3[0] + x * U3 + y * DX3, O3[1] - y * DY3 - z * UZ3];
  const cuadro = (K, x, w, s, cls) => K.p([S3(x, -w, 0), S3(x, w, 0), S3(x, w, s), S3(x, -w, s)], cls);
  XG.figura('rebanada-base-cuadrados', {
    ini: p => ({ s: p.ini }),
    manijas: p => [{ k: 's', min: p.min, max: p.max, paso: 0.5, en: v => S3(p.c, 0, v.s), de: (x, y) => (O3[1] - y) / UZ3 }],
    ok: (v, p) => v.s === p.sol,
    sol: p => ({ s: p.sol }),
    texto: p => `$s = 2\\sqrt{${p.c}} = ${p.sol}$, $A(${p.c}) = ${p.sol * p.sol}$ y $V = \\int_0^{${p.L}} (2\\sqrt{x})^2\\,dx = ${2 * p.L * p.L}$`,
    alto: () => 256, pie: 'Arrastra hacia arriba o hacia abajo el borde del cuadrado.',
    dib(v, K, p, f) {
      const w = x => Math.sqrt(Math.max(0, x)), q = [], n = 40;
      for (let i = 0; i <= n; i++) q.push(S3(p.L * i / n, w(p.L * i / n), 0));
      for (let i = n; i >= 0; i--) q.push(S3(p.L * i / n, -w(p.L * i / n), 0));
      let h = K.p(q, 'fh') + K.pl(q, 'la') + K.l(...S3(0, 0, 0), ...S3(p.L + 0.5, 0, 0), 'lm d') + K.t(S3(p.L + 0.5, 0, 0)[0] + 4, S3(p.L + 0.5, 0, 0)[1] + 4, 'x', 's tm', 'start');
      for (let x = 1; x <= p.L; x++) { const [a, b] = S3(x, 0, 0); h += K.l(a, b - 3, a, b + 3, 'lm') + K.t(a + 2, b + 14, String(x), 's tm'); }
      h += K.t(S3(p.L, w(p.L), 0)[0] - 4, S3(p.L, w(p.L), 0)[1] - 8, 'y = √x', 's tm', 'end') + K.t(S3(p.L, -w(p.L), 0)[0], S3(p.L, -w(p.L), 0)[1] + 16, 'y = −√x', 's tm', 'end');
      const wc = w(p.c), bien = v.s === p.sol;
      // Al comprobar: los otros cuadrados (con su lado verdadero) detrás y delante del que se arrastra.
      let otros = '';
      for (let x = 0.5; x < p.L; x += 0.5) if (Math.abs(x - p.c) > 0.3) otros += cuadro(K, x, w(x), 2 * w(x), 'fh') + K.pl([S3(x, -w(x), 0), S3(x, -w(x), 2 * w(x)), S3(x, w(x), 2 * w(x)), S3(x, w(x), 0)], 'lm');
      h += K.f(f, otros) + K.l(...S3(p.c, -wc, 0), ...S3(p.c, wc, 0), 'lf gr') + cuadro(K, p.c, wc, v.s, 'fa');
      h += K.t(8, 16, `sección en x = ${N(p.c)}`, 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `lado ${N(v.s)}: área ${N(v.s * v.s)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(332, 36, `V = ∫ (2√x)² dx, de 0 a ${p.L}: ${2 * p.L * p.L}`, 's to', 'end'));
    },
    lee: (v, p) => `lado $s = ${v.s}$, área $A = s^2 = ${T(v.s * v.s)}$`,
    aviso: (v, p) => (v.s === p.trampa ? p.mira[2] : v.s < p.sol ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------- discos: armar la integral sobre cada eje
  // La región bajo y = 4 − x² (primer cuadrante). Se arrastran límite de arriba, radio y variable para girar sobre el eje x (arriba)
  // y sobre el eje y (abajo). Al comprobar salen los dos volúmenes.   params { metas, fichas, trampas, mira, vx, vy, ok }
  const C4 = { x: 40, y: 12, w: 110, h: 104 }, R4 = [166, 222], COL4 = [{ x: 86, w: 44 }, { x: 172, w: 100 }, { x: 282, w: 56 }];
  XG.rotula('disco-arma-integral', {
    slots: () => R4.flatMap(y => COL4.map(c => ({ x: c.x, y, w: c.w, h: 36 }))),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 246,
    texto: p => `eje x: $V = \\pi\\int_0^{${p.metas[0]}}$ (${p.metas[1]})² ${p.metas[2]}; eje y: $V = \\pi\\int_0^{${p.metas[3]}}$ (${p.metas[4]})² ${p.metas[5]}`,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: -0.4, x1: 2.6, y0: -0.4, y1: 4.6 }, C4), g = x => 4 - x * x;
      let h = INTK.area(K, P, g, 0, 2, 'fa') + INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + INTK.curva(K, P, g, 'la gr', 0, 2)
        + K.t(P.X(1.15) + 6, P.Y(g(1.15)) - 4, 'y = 4 − x²', 's ta', 'start') + K.t(P.X(0.5), P.Y(1.2), 'R', 'ta');
      h += K.t(8, R4[0] - 24, 'girando sobre el eje x:', 's tm', 'start') + K.t(8, R4[1] - 24, 'girando sobre el eje y:', 's tm', 'start');
      for (const y of R4) h += K.t(8, y + 5, 'V = π ∫₀', 'ta', 'start') + K.t(116, y + 5, '(', 'ta') + K.t(226, y + 5, ')²', 'ta', 'start');
      return h + K.f(f, K.t(332, 40, `eje x: V = ${p.vx}`, 's to', 'end') + K.t(332, 64, `eje y: V = ${p.vy}`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- discos con el eje desplazado: y = k
  // La región entre y = a·x² y la recta y = k gira sobre esa recta. En x = c se ve el disco: se arrastra su borde de abajo hasta el
  // radio verdadero. Al comprobar se dibuja el sólido entero y sale su volumen.
  //   params { a, k, c, ini, min, max, sol, trampas: { abajo, linea }, mira: [corto, largo], ok }
  const C5 = { x: 40, y: 24, w: 270, h: 216 };
  const b5 = p => Math.sqrt(p.k / p.a);
  const p5 = p => INTK.plano({ x0: -b5(p) - 0.6, x1: b5(p) + 0.6, y0: p.k - p.max - 0.4, y1: p.k + p.max + 0.4 }, C5);
  const V5 = p => { const b = b5(p); return 2 * (p.k * p.k * b - 2 * p.a * p.k * b ** 3 / 3 + p.a * p.a * b ** 5 / 5); };   // V / π
  XG.figura('disco-eje-desplazado', {
    ini: p => ({ R: p.ini }),
    manijas: p => { const P = p5(p); return [{ k: 'R', min: p.min, max: p.max, paso: 0.5, en: v => [P.X(p.c), P.Y(p.k - v.R)], de: (x, y) => p.k - P.y(y) }]; },
    ok: (v, p) => v.R === p.sol,
    sol: p => ({ R: p.sol }),
    texto: p => `$R(${p.c}) = ${p.k} - ${T(p.a * p.c * p.c)} = ${p.sol}$; $V = \\pi\\int_{-${T(b5(p))}}^{${T(b5(p))}} (${p.k} - ${p.a === 1 ? '' : T(p.a)}x^2)^2\\,dx \\approx ${T(Math.round(V5(p) * Math.PI * 10) / 10)}$`,
    alto: () => 262, pie: 'Arrastra el borde de abajo del disco.',
    dib(v, K, p, f) {
      const P = p5(p), b = b5(p), g = x => p.a * x * x, Rx = x => p.k - g(x), bien = v.R === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, etx: 'x', ety: 'y' });
      // Al comprobar: el sólido entero, la región y su espejo al otro lado del eje.
      h += K.f(f, INTK.area(K, P, x => p.k + Rx(x), -b, b, 'fh', g) + INTK.curva(K, P, x => p.k + Rx(x), 'lm', -b, b));
      h += INTK.area(K, P, () => p.k, -b, b, 'fa', g) + INTK.curva(K, P, g, 'la gr', -b, b)
        + K.l(P.X(P.x0), P.Y(p.k), P.X(P.x1), P.Y(p.k), 'lo d') + K.t(P.X(P.x1), P.Y(p.k) - 6, `eje y = ${N(p.k)}`, 's to', 'end');
      const cy = P.Y(p.k), ry = v.R * P.uy;
      h += ovalo(K, P.X(p.c), cy, TAPA * ry, ry, 'fg') + K.l(P.X(p.c), cy, P.X(p.c), P.Y(p.k - v.R), 'lf gr') + K.c(P.X(p.c), P.Y(g(p.c)), 4, 'fk')
        + K.t(8, 16, `disco en x = ${N(p.c)}`, 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `R = ${N(v.R)} ${bien ? '✓' : '✗'}   V ≈ ${N(V5(p) * Math.PI, 1)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `radio $R = ${v.R}$; la curva está a $${T(p.k - p.a * p.c * p.c)}$ del eje`,
    aviso: (v, p) => {
      if (Math.abs(v.R - p.a * p.c * p.c) < 1e-9) return p.trampas.abajo;
      if (v.R === p.k) return p.trampas.linea;
      return v.R < p.sol ? p.mira[0] : p.mira[1];
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- discos: el radio va al cuadrado
  // Una tolva: la recta y = m·x gira sobre el eje x, de 0 a h. Se arrastra el extremo h; al comprobar sale su volumen π∫(mx)².
  //   params { m, T (V/π pedido), min, max, ini, sol, trampa (h con π∫R = Tπ), mira: [falta, sobra, sinCuadrado], ok }
  const C6 = { x: 30, w: 280 }, Y6 = 110, SC6 = 7;
  const X6 = x => C6.x + x * 40;
  const V6 = (p, h) => p.m * p.m * h ** 3 / 3;   // V / π
  XG.figura('disco-tolva-volumen', {
    ini: p => ({ h: p.ini }),
    manijas: p => [{ k: 'h', min: p.min, max: p.max, paso: 0.5, rot: () => 'h', en: v => [X6(v.h), Y6], de: x => (x - C6.x) / 40 }],
    ok: (v, p) => v.h === p.sol,
    sol: p => ({ h: p.sol }),
    texto: p => `$h = ${p.sol}$: $\\pi\\int_0^{${p.sol}} (${p.m}x)^2\\,dx = \\tfrac{${p.m * p.m}\\pi h^3}{3} = ${p.T}\\pi$`,
    alto: () => 240, pie: 'Arrastra el extremo h de la tolva.',
    dib(v, K, p, f) {
      const rad = x => SC6 * p.m * x, V = V6(p, v.h), bien = Math.abs(V - p.T) < 1e-9;
      let h = K.l(X6(0), 214, X6(7), 214, 'lm');
      for (let x = 0; x <= 7; x++) h += K.l(X6(x), 210, X6(x), 218, 'lm') + K.t(X6(x), 232, String(x), 's tm');
      h += K.t(X6(7) + 6, 218, 'x', 's tm', 'start');
      h += acostado(K, X6, Y6, rad, 0, v.h, 'fa') + ovalo(K, X6(v.h), Y6, TAPA * rad(v.h), rad(v.h), 'fc')
        + K.l(X6(0) - 6, Y6, X6(7), Y6, 'lm d') + K.l(X6(v.h), Y6 + rad(v.h), X6(v.h), 210, 'lm d');
      h += K.t(8, 16, `meta: V = ${p.T}π dm³`, 's ta', 'start');
      return h + K.f(f, K.t(8, 34, `V = ${N(V)}π dm³ ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$V = \\pi\\int_0^{${v.h}} (${p.m}x)^2\\,dx = ${T(V6(p, v.h))}\\pi$`,
    aviso: (v, p) => (v.h === p.trampa ? p.mira[2] : V6(p, v.h) < p.T ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------- en movimiento: el agua que llena una copa de revolución
  // La copa sale de girar x = R(y) = √c2 · y^e sobre el eje y. Se fija la altura del agua y al soltar el agua sube hasta ahí; al
  // final se ve si cupo el volumen pedido.   tiro { q, c2, e, r2 (R² en TeX), V (volumen pedido / π), H, Hmax }
  const X7 = 112, YB7 = 196, UY7 = 20, UX7 = 24;
  const R7 = (t, y) => Math.sqrt(t.c2) * Math.max(0, y) ** t.e;
  const V7 = (t, h) => t.c2 * h ** (2 * t.e + 1) / (2 * t.e + 1);   // V / π
  XG.tiros('disco-llena-copa', {
    perilla: t => ({ et: 'altura del agua (cm)', min: 0, max: t.Hmax, cara: v => v, lee: v => `${v} cm` }),
    meta: t => t.H, alto: 216, ms: 1700, pie: 'Fija la altura y suelta: el agua cae.',
    dib(t, v, K, p, f) {
      const s = v == null ? 0 : v * f, n = 40, izq = [], der = [];
      for (let i = 0; i <= n; i++) { const y = t.Hmax * i / n; izq.push([X7 - R7(t, y) * UX7, YB7 - y * UY7]); der.push([X7 + R7(t, y) * UX7, YB7 - y * UY7]); }
      let h = '';
      if (s > 1e-6) {
        const ag = [];
        for (let i = 0; i <= n; i++) { const y = s * i / n; ag.push([X7 - R7(t, y) * UX7, YB7 - y * UY7]); }
        for (let i = n; i >= 0; i--) { const y = s * i / n; ag.push([X7 + R7(t, y) * UX7, YB7 - y * UY7]); }
        h += K.p(ag, 'fa') + ovalo(K, X7, YB7 - s * UY7, R7(t, s) * UX7, 0.22 * R7(t, s) * UX7, 'fa');
      }
      h += K.pl(izq, 'la gr') + K.pl(der, 'la gr') + ovalo(K, X7, YB7 - t.Hmax * UY7, R7(t, t.Hmax) * UX7, 0.22 * R7(t, t.Hmax) * UX7, 'fn')
        + K.l(X7, YB7 + 6, X7, YB7 - t.Hmax * UY7 - 12, 'lm d');
      // Regla de alturas a la derecha.
      h += K.l(224, YB7, 224, YB7 - t.Hmax * UY7, 'lm');
      for (let y = 0; y <= t.Hmax; y++) h += K.l(220, YB7 - y * UY7, 228, YB7 - y * UY7, 'lm') + K.t(232, YB7 - y * UY7 + 4, String(y), 's tm', 'start');
      if (v != null) h += K.l(214, YB7 - s * UY7, 232, YB7 - s * UY7, 'lo gr');
      h += K.t(332, 16, `meta: ${t.V}π cm³`, 's ta', 'end');
      if (v == null) return h;
      const bien = v === t.H;
      return h + K.t(332, 40, `h = ${N(s, 1)} cm`, 's tm', 'end') + K.f(f * 3 - 2, K.t(332, 62, `V = ${N(V7(t, v))}π ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const Vv = V7(t, v); return `Con ${v} cm de agua caben ${N(Vv)}π cm³: ${Vv > t.V ? 'más' : 'menos'} que ${t.V}π.`; },
    cuenta: t => `$\\pi\\int_0^{${t.H}} ${t.r2}\\,dy = ${t.V}\\pi$`,
  });
})();
