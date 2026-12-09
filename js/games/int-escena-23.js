// Cálculo Integral · juegos de la lección int-23 «Coordenadas polares» (spec 2026-12-07-curso-calculo-integral). Un punto es un
// giro θ y una distancia r; el ángulo se decide con los signos de x y de y (no solo con arctan), r negativo camina hacia atrás del
// rayo, las rosas tienen n o 2n pétalos y se completan en 180° o 360°, los caracoles se leen con a y b, las simetrías con un cambio
// de variable y las tangentes con dy/dθ. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) con las piezas XPK e INTK;
// sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                        // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);            // número para TeX
  const RAD = Math.PI / 180;
  const at = (cx, cy, r, g) => [cx + r * Math.cos(g * RAD), cy - r * Math.sin(g * RAD)];
  // Ángulo (en grados, de 0 a 360) del píxel (x, y) visto desde (cx, cy); un poco por debajo del eje cuenta como 0.
  const giro = (cx, cy, x, y, corte = -15) => { let a = Math.atan2(cy - y, x - cx) / RAD; if (a < corte) a += 360; return a; };
  // Curva polar r = rf(θ) para θ de a a b (grados); se corta donde rf no está definida.
  function curvaPolar(K, cx, cy, u, rf, a, b, cls = 'la gr', n = 240) {
    if (!(b - a > 1e-6)) return '';
    const out = []; let cur = [];
    for (let i = 0; i <= n; i++) {
      const g = a + (b - a) * i / n, r = rf(g);
      if (Number.isFinite(r)) cur.push(at(cx, cy, r * u, g)); else { if (cur.length > 1) out.push(cur); cur = []; }
    }
    if (cur.length > 1) out.push(cur);
    return out.map(q => K.pl(q, cls)).join('');
  }
  // Rejilla polar: circunferencias r = 1 … R, rayos cada 30° y los dos ejes; `marcas` pone los grados afuera.
  function rejilla(K, cx, cy, u, R, o = {}) {
    let h = '';
    for (let k = 1; k <= R; k++) h += K.arc(cx, cy, k * u, 0, 360, 'ls');
    for (let g = 0; g < 360; g += 30) { const [x, y] = at(cx, cy, R * u, g); h += K.l(cx, cy, x, y, 'ls'); }
    h += K.l(cx - R * u - 8, cy, cx + R * u + 8, cy, 'lm') + K.l(cx, cy - R * u - 8, cx, cy + R * u + 8, 'lm');
    if (o.numeros) for (let k = 1; k <= R; k++) h += K.t(cx + k * u, cy + 13, String(k), 's tm');
    if (o.marcas) for (let g = 0; g < 360; g += o.marcas) { const [x, y] = at(cx, cy, (R + 0.7) * u, g); h += K.t(x, y + 4, `${g}°`, 's tm'); }
    return h;
  }
  const cuadrante = g => {
    const m = ((g % 360) + 360) % 360;
    if (m % 90 === 0) return ['sobre el eje x positivo', 'sobre el eje y positivo', 'sobre el eje x negativo', 'sobre el eje y negativo'][m / 90];
    return `en el cuadrante ${['I', 'II', 'III', 'IV'][Math.floor(m / 90)]}`;
  };

  // ---------------------------------------------------------------------- de cartesianas a polares: el ángulo con su cuadrante
  // Se arrastra el punto por la rejilla polar (r de 1 a 7, θ cada 30°). La escena muestra (r, θ); el punto pedido (x, y) solo
  // aparece al comprobar.   params { x, y, xs (texto de (x, y)), r, g, trampa (θ de arctan), ini: [r, θ], cuenta, avisos, ok }
  const C1 = { cx: 170, cy: 138, u: 15, R: 7 };
  XG.figura('polares-cuadrante', {
    ini: p => ({ r: p.ini[0], g: p.ini[1] }),
    manijas: () => [{ k: ['r', 'g'], min: [1, 0], max: [7, 330], paso: [1, 30],
      en: v => at(C1.cx, C1.cy, v.r * C1.u, v.g), de: (x, y) => [Math.hypot(x - C1.cx, y - C1.cy) / C1.u, giro(C1.cx, C1.cy, x, y)] }],
    ok: (v, p) => v.r === p.r && v.g === p.g,
    sol: p => ({ r: p.r, g: p.g }),
    texto: p => p.cuenta,
    alto: () => 276, pie: 'Arrastra el punto: cambia su distancia al polo y su giro.',
    dib(v, K, p, f) {
      const { cx, cy, u } = C1, [qx, qy] = at(cx, cy, v.r * u, v.g), bien = v.r === p.r && v.g === p.g;
      let h = rejilla(K, cx, cy, u, C1.R, { marcas: 30 });
      h += K.sec(cx, cy, 20, 0, v.g, 'fa') + K.l(cx, cy, qx, qy, 'la gr');
      h += K.t(8, 14, `(r, θ) = (${v.r}, ${v.g}°)`, 's ta', 'start') + K.t(332, 14, `pedido: (x, y) = (${p.xs})`, 's tm', 'end');
      const [px, py] = [cx + p.x * u, cy - p.y * u], X = v.r * Math.cos(v.g * RAD), Y = v.r * Math.sin(v.g * RAD);
      h += K.f(f, K.c(px, py, 7, 'fo') + K.t(px + 10, py - 8, '(x, y)', 's to', 'start')
        + K.t(332, 270, `tu punto: (${N(X)}, ${N(Y)}) ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    lee: v => `$(r, \\theta) = (${v.r}, ${v.g}^\\circ)$: $x = ${v.r}\\cos ${v.g}^\\circ = ${T(v.r * Math.cos(v.g * RAD))}$, $y = ${v.r}\\operatorname{sen} ${v.g}^\\circ = ${T(v.r * Math.sin(v.g * RAD))}$`,
    aviso: (v, p) => {
      if (v.r === p.r && v.g === p.trampa) return p.avisos.trampa;
      if (v.g === p.g) return p.avisos.r;
      if (v.r === p.r) return p.avisos.g;
      return p.avisos.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------ el mismo punto con r negativo
  // Se gira el rayo (manija en el aro) y se elige r con la regla: con r < 0 el punto camina hacia atrás del rayo.
  //   params { P: [r, θ], r, g (la respuesta con r < 0), ini: [r, θ], cuenta, avisos: { positivo, cero, trampa, mira }, ok }
  const C2 = { cx: 170, cy: 120, u: 20, R: 4, RR: 92 };
  const pos2 = (r, g) => at(C2.cx, C2.cy, r * C2.u, g);
  XG.figura('polares-r-negativo', {
    ini: p => ({ g: p.ini[1], r: p.ini[0] }),
    manijas: () => [
      { k: 'g', min: 0, max: 330, paso: 30, rot: () => 'θ', en: v => at(C2.cx, C2.cy, C2.RR, v.g), de: (x, y) => giro(C2.cx, C2.cy, x, y) },
      { k: 'r', min: -4, max: 4, paso: 1, et: 'r: pasos sobre el rayo (si es negativo, hacia atrás)' }],
    ok: (v, p) => v.r === p.r && v.g === p.g,
    sol: p => ({ g: p.g, r: p.r }),
    texto: p => p.cuenta,
    alto: () => 270, pie: 'Gira el rayo desde el aro y elige r abajo.',
    dib(v, K, p, f) {
      const { cx, cy, u, RR } = C2, [ex, ey] = at(cx, cy, RR, v.g), [bx, by] = at(cx, cy, RR, v.g + 180), [qx, qy] = pos2(v.r, v.g), [px, py] = pos2(...p.P);
      const mismo = Math.hypot(qx - px, qy - py) < 0.5, bien = v.r === p.r && v.g === p.g;
      let h = rejilla(K, cx, cy, u, C2.R, { numeros: true });
      h += K.t(cx + 104, cy + 4, '0°', 's tm', 'start') + K.t(cx, cy - 100, '90°', 's tm') + K.t(cx - 104, cy + 4, '180°', 's tm', 'end');
      h += K.l(cx, cy, ex, ey, 'la') + K.l(cx, cy, bx, by, 'lm d');
      h += K.c(px, py, 7, 'fa') + K.t(px + 10, py - 8, 'P', 's ta', 'start');
      if (v.r !== 0) h += K.l(cx, cy, qx, qy, v.r > 0 ? 'la gr' : 'lf gr');
      h += K.c(qx, qy, 5, 'fk');
      h += K.t(8, 16, `(r, θ) = (${N(v.r)}, ${v.g}°)`, 's ta', 'start') + K.t(332, 16, `P = (${p.P[0]}, ${p.P[1]}°)`, 's tm', 'end');
      h += K.f(f, K.t(332, 34, mismo ? (bien ? 'mismo punto que P, con r < 0 ✓' : 'mismo punto, pero no con r < 0 ✗') : 'no es el punto P ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    lee: v => `$(${N(v.r).replace('−', '-')}, ${v.g}^\\circ)$ es el punto $(x, y) = (${T(v.r * Math.cos(v.g * RAD))}, ${T(v.r * Math.sin(v.g * RAD))})$`,
    aviso: (v, p) => {
      const [qx, qy] = pos2(v.r, v.g), [px, py] = pos2(...p.P);
      if (v.r === 0) return p.avisos.cero;
      if (Math.hypot(qx - px, qy - py) < 0.5) return p.avisos.positivo;
      if (v.r === p.r && v.g === p.P[1]) return p.avisos.trampa;
      return p.avisos.mira;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------------- rosas: n o 2n pétalos
  // La rosa pedida se ve tenue; mientras se mueve n se dibuja el primer pétalo de r = a cos(nθ) (de −90°/n a 90°/n). Al
  // comprobar sale la rosa completa.   params { a, n (respuesta), petalos, ini, trampas: { n: aviso }, ok }
  const C3 = { cx: 170, cy: 120, u: 30 };
  const petalos = n => (n % 2 ? n : 2 * n);
  XG.figura('rosa-cuenta-petalos', {
    ini: p => ({ n: p.ini }),
    manijas: p => [{ k: 'n', min: 1, max: 10, paso: 1, et: `n en r = ${p.a} cos(nθ)` }],
    ok: (v, p) => v.n === p.n,
    sol: p => ({ n: p.n }),
    texto: p => `$n = ${p.n}$, ${p.n % 2 ? `impar: $${p.n}$ pétalos` : `par: $2n = ${2 * p.n}$ pétalos`}`,
    alto: () => 280, pie: 'Mueve n: tu primer pétalo se dibuja sobre la rosa.',
    dib(v, K, p, f) {
      const { cx, cy } = C3, u = 90 / p.a, rf = n => g => p.a * Math.cos(n * g * RAD), n = v.n, bien = n === p.n;
      let h = K.l(cx - 100, cy, cx + 100, cy, 'lm') + K.l(cx, cy - 100, cx, cy + 100, 'lm');
      h += curvaPolar(K, cx, cy, u, rf(p.n), 0, 360, 'lm', 360);
      const pts = []; for (let i = 0; i <= 60; i++) { const g = -90 / n + 180 / n * i / 60; pts.push(at(cx, cy, rf(n)(g) * u, g)); }
      h += K.p(pts, 'fa') + K.pl(pts, 'la gr');
      h += K.t(8, 16, `r = ${p.a} cos(${n}θ)`, 's ta', 'start') + K.t(332, 16, `la rosa: ${p.petalos} pétalos`, 's tm', 'end');
      h += K.f(f, curvaPolar(K, cx, cy, u, rf(n), 0, 360, 'lo gr', 480)
        + K.t(332, 34, `n = ${n}: ${petalos(n)} pétalos ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    lee: (v, p) => `$r = ${p.a}\\cos(${v.n}\\theta)$: $n$ ${v.n % 2 ? 'impar' : 'par'}, ${petalos(v.n)} pétalos`,
    aviso: (v, p) => p.trampas?.[v.n] || (petalos(v.n) < p.petalos
      ? `Con n = ${v.n} salen ${petalos(v.n)} pétalos: faltan. Tu pétalo es más ancho que los de la rosa.`
      : `Con n = ${v.n} salen ${petalos(v.n)} pétalos: sobran. Tu pétalo es más angosto que los de la rosa.`),
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- hasta dónde girar para dibujar la rosa completa
  // Un lápiz traza r = a cos(kθ) mientras θ va de 0 al valor de la regla; con r < 0 pinta al lado opuesto. Se busca el menor θ
  // final con la curva completa.   params { a, k, sol, ini, cuenta, avisos: { falta, repasa, doble }, ok }
  const C4 = { cx: 170, cy: 118, u: 30 };
  XG.figura('rosa-traza-completa', {
    ini: p => ({ T: p.ini }),
    manijas: () => [{ k: 'T', min: 0, max: 360, paso: 15, et: 'θ final del lápiz (°)' }],
    ok: (v, p) => v.T === p.sol,
    sol: p => ({ T: p.sol }),
    texto: p => p.cuenta,
    alto: () => 280, pie: 'Mueve la regla: el lápiz traza la curva hasta ese ángulo.',
    dib(v, K, p, f) {
      const { cx, cy } = C4, u = 90 / p.a, rf = g => p.a * Math.cos(p.k * g * RAD), r = rf(v.T), [qx, qy] = at(cx, cy, r * u, v.T), [ex, ey] = at(cx, cy, p.a * u, v.T);
      let h = K.l(cx - 100, cy, cx + 100, cy, 'lm') + K.l(cx, cy - 100, cx, cy + 100, 'lm') + K.arc(cx, cy, p.a * u, 0, 360, 'ls');
      h += K.f(f, curvaPolar(K, cx, cy, u, rf, 0, p.sol, 'lo d', 360));
      h += K.l(cx, cy, ex, ey, 'lm d') + curvaPolar(K, cx, cy, u, rf, 0, v.T, 'la gr', 360);
      if (v.T > p.sol) h += K.f(f, curvaPolar(K, cx, cy, u, rf, p.sol, v.T, 'lf gr d', 240));
      h += K.l(cx, cy, qx, qy, r < 0 ? 'lf' : 'la') + K.c(qx, qy, 5, 'fk');
      h += K.t(8, 16, `θ = ${v.T}°   r = ${N(r)}`, 's ta', 'start') + K.t(332, 16, `r = ${p.a} cos(${p.k}θ)`, 's tm', 'end');
      if (r < -1e-9) h += K.t(8, 34, 'r < 0: pinta al lado opuesto', 's tf', 'start');
      h += K.f(f, K.t(332, 34, `completa en θ = ${p.sol}°`, 's to', 'end'));
      return h;
    },
    lee: (v, p) => `$r = ${p.a}\\cos(${p.k}\\theta)$ con $0 \\le \\theta \\le ${v.T}^\\circ$`,
    aviso: (v, p) => (v.T < p.sol ? p.avisos.falta : v.T === 360 ? p.avisos.doble : p.avisos.repasa),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------ caracoles: la ecuación de cada curva
  // Tres curvas r = a + b·cos θ (o sen θ); se arrastra la ecuación de cada una. Al comprobar se nombra su forma.
  //   params { curvas: [[a, b, 'cos' | 'sen']] × 3, formas: [texto] × 3, metas, fichas, trampas, mira, ok }
  const PX = [60, 170, 280], CY5 = 74, U5 = 14;
  XG.rotula('caracol-ecuacion', {
    slots: () => PX.map(x => ({ x, y: 148, w: 100, h: 34 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 172,
    texto: p => p.tex.map((m, i) => `${'ABC'[i]}: $r = ${m}$`).join('; '),
    fondo(K, p, f) {
      return p.curvas.map(([a, b, fn], i) => {
        const cx = PX[i] - 50 + 32, rf = g => a + b * (fn === 'cos' ? Math.cos(g * RAD) : Math.sin(g * RAD));
        return K.t(PX[i] - 48, 14, 'ABC'[i], 's ta', 'start')
          + [2, 4].map(k => K.arc(cx, CY5, k * U5, 0, 360, 'ls')).join('')
          + K.l(PX[i] - 48, CY5, PX[i] + 48, CY5, 'lm') + K.l(cx, CY5 - 46, cx, CY5 + 46, 'lm')
          + curvaPolar(K, cx, CY5, U5, rf, 0, 360, 'la gr', 240)
          + K.f(f, K.t(PX[i] + 48, 14, p.formas[i], 's to', 'end'));
      }).join('');
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || `${p.mira} Revisa la curva ${'ABC'[i]}.`; },
    bien: p => p.ok,
  });

  // -------------------------------------------------------------------- tangente horizontal: donde y = r sen θ deja de subir
  // Se arrastra el punto por la mitad de arriba de r = a(1 + cos θ); la escena escribe su altura y. Al comprobar se dibuja la
  // tangente con su pendiente (dy/dθ)/(dx/dθ).   params { a, sol, ini, cuenta, avisos: { cero, noventa, sube, baja }, ok }
  const C6 = { cx: 110, cy: 120, u: 30 };
  const r6 = (p, g) => p.a * (1 + Math.cos(g * RAD));
  const der6 = (p, g) => { const t = g * RAD, r = r6(p, g), rp = -p.a * Math.sin(t); return [rp * Math.cos(t) - r * Math.sin(t), rp * Math.sin(t) + r * Math.cos(t)]; };
  function tangente6(K, p, g, cls) {
    const { cx, cy, u } = C6, [dx, dy] = der6(p, g), L = Math.hypot(dx, dy) || 1, [qx, qy] = at(cx, cy, r6(p, g) * u, g);
    return K.l(qx - 55 * dx / L, qy + 55 * dy / L, qx + 55 * dx / L, qy - 55 * dy / L, cls);
  }
  const pend6 = (p, g) => { const [dx, dy] = der6(p, g); return Math.abs(dx) < 1e-9 ? 'vertical' : Math.abs(dy) < 1e-9 ? 'horizontal' : `pendiente ${N(dy / dx)}`; };
  XG.figura('cardioide-tangente', {
    ini: p => ({ g: p.ini }),
    manijas: p => [{ k: 'g', min: 0, max: 150, paso: 15, en: v => at(C6.cx, C6.cy, r6(p, v.g) * C6.u, v.g),
      de: (x, y) => { const a = Math.atan2(C6.cy - y, x - C6.cx) / RAD; return a < 0 ? (a < -90 ? 180 : 0) : a; } }],
    ok: (v, p) => v.g === p.sol,
    sol: p => ({ g: p.sol }),
    texto: p => p.cuenta,
    alto: () => 230, pie: 'Arrastra el auto por la curva.',
    dib(v, K, p, f) {
      const { cx, cy, u } = C6, r = r6(p, v.g), [qx, qy] = at(cx, cy, r * u, v.g), y = r * Math.sin(v.g * RAD), bien = v.g === p.sol;
      let h = [1, 2, 3, 4].map(k => K.arc(cx, cy, k * u, 0, 360, 'ls')).join('');
      h += K.l(cx - 34, cy, cx + 140, cy, 'lm') + K.l(cx, cy - 98, cx, cy + 98, 'lm') + K.t(cx + 4 * u, cy + 13, String(2 * p.a), 's tm');
      h += curvaPolar(K, cx, cy, u, g => r6(p, g), 0, 360, 'la gr', 240);
      h += K.l(qx, qy, qx, cy, 'lm d') + K.t(qx + 6, (qy + cy) / 2 + 4, `y = ${N(y)}`, 's ta', 'start') + K.c(qx, qy, 6, 'fk');
      h += K.t(8, 16, `θ = ${v.g}°   r = ${N(r)}`, 's ta', 'start') + K.t(332, 16, `y = r·sen θ = ${N(y)}`, 's tm', 'end');
      h += K.f(f, tangente6(K, p, v.g, bien ? 'lo gr' : 'lf gr') + (bien ? '' : tangente6(K, p, p.sol, 'lo d'))
        + K.t(332, 222, `en θ = ${v.g}°: ${pend6(p, v.g)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    lee: (v, p) => { const r = r6(p, v.g); return `$\\theta = ${v.g}^\\circ$: $y = r\\operatorname{sen}\\theta = ${T(r)} \\cdot ${T(Math.sin(v.g * RAD))} = ${T(r * Math.sin(v.g * RAD))}$`; },
    aviso: (v, p) => (v.g === 0 ? p.avisos.cero : v.g === 90 ? p.avisos.noventa : der6(p, v.g)[1] > 0 ? p.avisos.sube : p.avisos.baja),
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------------------------- simetrías de una curva polar
  // Tres ecuaciones; a cada una se le arrastra su simetría. Al comprobar se dibujan las curvas con su espejo.
  //   params { filas: [[texto, tipo]] × 3 (tipo 'cx', 'sy', 'lem' para dibujar), metas, fichas, trampas, mira, ok }
  const FY = [36, 96, 156];
  const curva7 = {
    cx: (a, b) => g => a - b * Math.cos(g * RAD),
    sy: (a, b) => g => a + b * Math.sin(g * RAD),
    lem: a => g => { const s = Math.sin(2 * g * RAD); return s >= -1e-12 ? Math.sqrt(a * Math.max(0, s)) : NaN; },
  };
  XG.rotula('polares-simetria', {
    slots: () => FY.map(y => ({ x: 278, y, w: 100, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 196,
    texto: p => p.filas.map((r, i) => `$${r[2]}$: ${p.metas[i]}`).join('; '),
    fondo(K, p, f) {
      return p.filas.map(([t, tipo, , q], i) => {
        const cx = 180, cy = FY[i], u = 5;
        let h = K.t(10, cy + 5, t, 'ta', 'start');
        const esp = p.metas[i] === 'eje x' ? K.l(cx - 30, cy, cx + 30, cy, 'lo d') : p.metas[i] === 'eje y' ? K.l(cx, cy - 28, cx, cy + 28, 'lo d') : K.c(cx, cy, 3, 'fo');
        return h + K.f(f, curvaPolar(K, cx, cy, u, curva7[tipo](...q), 0, 360, 'la', 240) + esp);
      }).join('');
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: el aspersor que apunta a la planta
  // Un aspersor en el origen gira desde el eje x positivo; se fija el giro (en pasos de 15°) y al soltar gira y lanza el chorro.
  // La planta, en (x, y), solo aparece al final.   tiro { q, x, y, g (respuesta en grados), atan (θ de arctan, o null), c }
  const O8 = { cx: 170, cy: 116, u: 18 };
  XG.tiros('polares-aspersor', {
    perilla: () => ({ et: 'giro del aspersor', min: 0, max: 24, cara: v => `${v * 15}°`, lee: v => `θ = ${v * 15}°` }),
    meta: t => t.g / 15, alto: 236, ms: 1900, pie: 'Fija el giro y suelta: el aspersor gira y dispara.',
    dib(t, v, K, p, f) {
      const { cx, cy, u } = O8;
      let h = '';
      for (let k = -5; k <= 5; k++) if (k) h += K.l(cx + k * u, cy - 5 * u, cx + k * u, cy + 5 * u, 'ls') + K.l(cx - 5 * u, cy + k * u, cx + 5 * u, cy + k * u, 'ls');
      h += K.l(cx - 5 * u - 6, cy, cx + 5 * u + 6, cy, 'lm') + K.l(cx, cy - 5 * u - 6, cx, cy + 5 * u + 6, 'lm');
      for (const k of [-4, -2, 2, 4]) h += K.t(cx + k * u, cy + 13, N(k), 's tm') + K.t(cx - 6, cy - k * u + 4, N(k), 's tm', 'end');
      h += K.t(cx + 5 * u + 10, cy + 4, 'x', 's tm', 'start') + K.t(cx + 6, cy - 5 * u - 2, 'y', 's tm', 'start');
      const g = v == null ? 0 : v * 15 * Math.min(1, f / 0.55), [bx, by] = at(cx, cy, 36, g);
      h += K.sec(cx, cy, 16, 0, g, 'fa') + K.l(cx, cy, bx, by, 'la gr') + K.c(cx, cy, 6, 'fk');
      if (v == null) return h;
      const R = Math.hypot(t.x, t.y), s = Math.max(0, (f - 0.55) / 0.45), d = R * s;
      for (let k = 0.5; k < d; k += 0.6) { const [x, y] = at(cx, cy, k * u, g); h += K.c(x, y, 2.5, 'fa'); }
      if (s > 0) { const [x, y] = at(cx, cy, d * u, g); h += K.c(x, y, 4, 'fa'); }
      const [px, py] = [cx + t.x * u, cy - t.y * u], bien = v === t.g / 15;
      h += K.f(f * 3 - 2, K.c(px, py, 7, bien ? 'fo' : 'fF') + K.t(px + 10, py - 8, 'planta', `s ${bien ? 'to' : 'tf'}`, 'start')
        + K.t(332, 230, bien ? 'el chorro llega a la planta ✓' : `a ${v * 15}° el chorro no llega ✗`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    falla: (t, v) => {
      const g = v * 15;
      if (t.atan != null && g === t.atan) return `${g}° es lo que da arctan(y/x): apunta al lado opuesto. Mira los signos de x y de y.`;
      if (g === (t.g + 180) % 360) return 'El chorro salió justo hacia el lado contrario: la planta está a media vuelta de ahí.';
      return `A ${g}° el chorro cae ${cuadrante(g)}; la planta está ${cuadrante(t.g)}.`;
    },
    cuenta: t => t.c,
  });
})();
