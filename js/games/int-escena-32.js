// Cálculo Integral · juegos de la lección int-32 «Divergencia y prueba de la integral» (spec 2026-12-07-curso-calculo-integral).
// Si los términos no tienden a 0 la serie diverge (y al revés no vale: la armónica); si f es positiva y decreciente con aₙ = f(n),
// los rectángulos de ancho 1 quedan bajo la curva (corridos a la izquierda) o encima (a la derecha), y la serie y ∫ f convergen o
// divergen juntas; las series p convergen solo con p > 1, y el residuo R_N no pasa de ∫_N^∞ f. Armazones de figura-kit.js (XG.figura,
// XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sup = n => String(n).replace(/\d/g, c => SUP[c]);
  const sub = n => String(n).replace(/\d/g, c => SUB[c]);
  const ojo = (K, bien, s, y = 16) => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ------------------------------------------------------------------- la prueba del término: ¿a qué altura se apilan los aₙ?
  // Los términos aₙ = (c₀n + c₁)/(c₂n + c₃) son puntos; se arrastra la línea L a la altura a la que se acercan. Al comprobar sale
  // el límite y que, como no es 0, la suma parcial crece sin techo.
  //   params { c, et, tex (TeX del término), B, N (puntos), xh (x de la manija), mn, mx, paso, ini, sol, cero, ok }
  const C1 = { x: 34, y: 34, w: 270, h: 160 };
  const termino = (c, n) => (c[0] * n + c[1]) / (c[2] * n + c[3]);
  XG.figura('diverge-nivel-terminos', {
    ini: p => ({ L: p.ini }),
    manijas: p => { const P = INTK.plano(p.B, C1); return [{ k: 'L', min: p.mn, max: p.mx, paso: p.paso, rot: () => 'L', en: v => [P.X(p.xh), P.Y(v.L)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.L === p.sol,
    sol: p => ({ L: p.sol }),
    texto: p => `$\\lim_{n \\to \\infty} ${p.tex} = ${p.sol} \\ne 0$: la serie diverge`,
    alto: () => 236, pie: 'Arrastra la línea L a la altura a la que se acercan los puntos.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C1), bien = v.L === p.sol;
      let h = INTK.ejes(K, P, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ', rejilla: true })
        + K.l(P.X(P.x0), P.Y(v.L), P.X(P.x1), P.Y(v.L), 'lg gr d');
      let S = 0;
      for (let n = 1; n <= p.N; n++) { S += termino(p.c, n); h += K.c(P.X(n), P.Y(termino(p.c, n)), 4, 'fa'); }
      h += K.t(8, 16, p.et, 's ta', 'start');
      return h + K.f(f, K.l(P.X(P.x0), P.Y(p.sol), P.X(P.x1), P.Y(p.sol), 'lo gr')
        + ojo(K, bien, `aₙ → ${N(p.sol)} ≠ 0: diverge`)
        + K.t(332, 228, `S${sub(p.N)} = ${N(S, 1)}: la suma crece sin techo`, 's to', 'end'));
    },
    lee: (v, p) => `$L = ${T(v.L)}$; $\\lim_{n \\to \\infty} ${p.tex} = ${p.sol}$`,
    aviso: (v, p) => (v.L === 0 ? p.cero
      : v.L < p.sol ? 'Los puntos de la derecha quedan por encima de esa línea: se acercan a una altura mayor.'
        : 'Los puntos nunca llegan tan alto: se acercan a una altura menor. Divide arriba y abajo entre n.'),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- rectángulos bajo y sobre la curva: los índices
  // f(x) = k/x positiva y decreciente, aₙ = f(n). Los rectángulos rellenos (aₙ en [n − 1, n]) quedan bajo la curva y los de
  // contorno (aₙ en [n, n + 1]) encima. Se arrastran los índices que faltan en Σ ≤ ∫₁ᴺ f ≤ Σ.
  //   params { k, N, et, lx, ly, B, metas, fichas, trampas, mira: [2], ok }
  const C3 = { x: 34, y: 22, w: 280, h: 114 };
  XG.rotula('prueba-integral-encaje', {
    slots: () => [{ x: 124, y: 170, w: 40, h: 28 }, { x: 278, y: 212, w: 40, h: 28 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 236,
    texto: p => `$\\sum_{n=2}^{${p.N}} a_n \\le \\int_1^{${p.N}} f(x)\\,dx \\le \\sum_{n=1}^{${p.N - 1}} a_n$`,
    fondo(K, p, f) {
      const P = INTK.plano(p.B, C3), F = x => p.k / x;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, ety: '' }) + INTK.rects(K, P, F, 1, p.N, p.N - 1, 'der', 'fn');
      for (let n = 1; n < p.N; n++) h += K.pl([[P.X(n), P.Y(0)], [P.X(n), P.Y(F(n))], [P.X(n + 1), P.Y(F(n))], [P.X(n + 1), P.Y(0)]], 'lg');
      h += INTK.curva(K, P, F, 'la gr', 0.9, P.x1) + K.t(P.X(p.lx), P.Y(p.ly), p.et, 's ta', 'start');
      h += K.t(8, 174, 'Σ aₙ desde n =', 's ta', 'start') + K.t(150, 174,`hasta ${p.N}  ≤  ∫₁${sup(p.N)} f(x) dx`, 's ta', 'start')
        + K.t(8, 216, `∫₁${sup(p.N)} f(x) dx  ≤  Σ aₙ desde n = 1 hasta`, 's ta', 'start');
      return h + K.f(f, INTK.rects(K, P, F, 1, p.N, p.N - 1, 'der', 'fa')
        + K.t(332, 14, `bajo la curva: a₂ … a${sub(p.N)} · encima: a₁ … a${sub(p.N - 1)}`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- la cota de la suma: a₁ más el área bajo la curva desde 1
  // aₙ = c/nᵖ. Bajo la curva desde x = 1 caben a₂, a₃, …; a₁ queda afuera. Se sube la barra hasta la cota a₁ + ∫₁^∞ f que da la
  // prueba. Al comprobar, la barra se arma con a₁ y la integral, y se marca la suma verdadera.
  //   params { c, p, et, tI (TeX del integrando), mx, paso, ini, sol, solo (∫ sola), B, ok }
  const C4 = { x: 34, y: 34, w: 196, h: 176 }, CB = { x: 272, y: 34, w: 40, h: 176 };
  const suma4 = p => { let t = 0; const M = 20000; for (let n = 1; n <= M; n++) t += p.c / n ** p.p; return t + p.c / ((p.p - 1) * M ** (p.p - 1)); };
  XG.figura('prueba-integral-cota-suma', {
    ini: p => ({ A: p.ini }),
    manijas: p => { const Q = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.mx }, CB); return [{ k: 'A', min: 0, max: p.mx, paso: p.paso, rot: () => 's', en: v => [CB.x + CB.w / 2, Q.Y(v.A)], de: (x, y) => Q.y(y) }]; },
    ok: (v, p) => v.A === p.sol,
    sol: p => ({ A: p.sol }),
    texto: p => `$\\sum a_n \\le a_1 + \\int_1^{\\infty} ${p.tI}\\,dx = ${T(p.c)} + ${T(p.solo)} = ${T(p.sol)}$`,
    alto: () => 250, pie: 'Sube la barra hasta la cota que da la prueba de la integral.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C4), Q = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.mx }, CB), F = x => p.c / x ** p.p, bien = v.A === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 0.5, ety: '' }) + INTK.area(K, P, F, 1, P.x1, 'fn')
        + K.r(P.X(0), P.Y(F(1)), P.X(1) - P.X(0), P.Y(0) - P.Y(F(1)), 'fg', 0) + K.t(P.X(0.5), P.Y(F(1) / 2) + 4, 'a₁', 's tm')
        + INTK.rects(K, P, F, 1, 6, 5, 'der', 'fa') + INTK.curva(K, P, F, 'la gr', 1, P.x1) + K.t(8, 16, p.et, 's ta', 'start');
      h += K.r(CB.x, CB.y, CB.w, CB.h, 'fn', 2) + K.r(CB.x, Q.Y(v.A), CB.w, Q.Y(0) - Q.Y(v.A), 'fk', 0);
      for (let k = 0.5; k < p.mx; k += 0.5) h += K.l(CB.x, Q.Y(k), CB.x + CB.w, Q.Y(k), 'ls');
      for (let k = 0; k <= p.mx + 1e-9; k += 0.5) h += K.t(CB.x - 4, Q.Y(k) + 4, N(k), 's tm', 'end');
      h += K.t(CB.x + CB.w / 2, CB.y + CB.h + 18, `tu cota: ${N(v.A)}`, 's tm');
      const s = suma4(p);
      return h + K.f(f, K.r(CB.x + 6, Q.Y(p.c), CB.w - 12, Q.Y(0) - Q.Y(p.c), 'fg', 0) + K.r(CB.x + 6, Q.Y(p.c + p.solo), CB.w - 12, Q.Y(p.c) - Q.Y(p.c + p.solo), 'fa', 0)
        + K.l(CB.x - 2, Q.Y(s), CB.x + CB.w + 2, Q.Y(s), 'lo gr') + K.t(CB.x - 6, Q.Y(s) - 6, `suma ≈ ${N(s)}`, 's to', 'end')
        + ojo(K, bien, `a₁ + ∫ = ${N(p.c)} + ${N(p.solo)} = ${N(p.sol)}`, 28));
    },
    lee: (v, p) => `Cota: $a_1 + \\int_1^{\\infty} ${p.tI}\\,dx = ${T(p.sol)}$; tu valor: $${T(v.A)}$`,
    aviso: (v, p) => {
      if (Math.abs(v.A - p.solo) < 1e-9) return 'Esa es solo la integral: los rectángulos bajo la curva empiezan en a₂, así que a₁ queda afuera y hay que sumarlo.';
      if (Math.abs(v.A - p.c) < 1e-9) return 'Ese es solo a₁: falta el área bajo la curva desde x = 1, que cubre a a₂, a₃, …';
      return v.A < p.sol ? 'Esa altura queda corta: la cota debe cubrir a₁ y todo el área bajo la curva desde x = 1.'
        : 'Esa altura sí cubre la suma, pero no es la cota de la prueba: a₁ más el área bajo la curva desde 1 da menos.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------ series p: el exponente que queda en el denominador
  // El término es nᵃ/n^q = 1/n^(q − a). Se arrastra q por una regla; los términos y la curva cambian en vivo. Se busca el menor q de
  // la rejilla con el que la serie converge (q − a > 1). Al comprobar sale p = q − a y el veredicto.
  //   params { a, tn (término en la escena), mn, mx, paso, ini, sol, y1, ok }
  const C5 = { x: 34, y: 30, w: 280, h: 150 }, TY = 220, TX0 = 50, TX1 = 300;
  const tq = (p, q) => TX0 + (q - p.mn) / (p.mx - p.mn) * (TX1 - TX0);
  XG.figura('serie-p-exponente', {
    ini: p => ({ q: p.ini }),
    manijas: p => [{ k: 'q', min: p.mn, max: p.mx, paso: p.paso, rot: v => N(v.q, 1), en: v => [tq(p, v.q), TY], de: x => p.mn + (x - TX0) / (TX1 - TX0) * (p.mx - p.mn) }],
    ok: (v, p) => v.q === p.sol,
    sol: p => ({ q: p.sol }),
    texto: p => `$q = ${p.sol}$: el término es $\\tfrac{1}{n^{${T(p.sol - p.a)}}}$, una serie $p$ con $p = ${T(p.sol - p.a)} > 1$: converge`,
    alto: () => 250, pie: 'Arrastra q por la regla.',
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 12.5, y0: 0, y1: p.y1 }, C5), e = v.q - p.a, F = x => x ** -e, bien = v.q === p.sol;
      let h = INTK.ejes(K, P, { dx: 2, dy: 0.5, etx: 'n', ety: '' }) + INTK.curva(K, P, F, 'lg', 1, P.x1);
      for (let n = 1; n <= 12; n++) { const y = F(n); h += K.c(P.X(n), P.Y(Math.min(y, P.y1)), 4, y > P.y1 ? 'fg' : 'fa'); }
      h += K.t(8, 16, `término: ${p.tn}`, 's ta', 'start');
      h += K.l(TX0, TY, TX1, TY, 'lm') + K.t(TX0 - 10, TY + 4, 'q', 's tm', 'end');
      for (let q = p.mn; q <= p.mx + 1e-9; q += p.paso) h += K.l(tq(p, q), TY - 4, tq(p, q), TY + 4, 'lm') + K.t(tq(p, q), TY + 24, N(q), 's tm');
      return h + K.f(f, INTK.area(K, P, F, 1, P.x1, 'fa') + ojo(K, bien, `p = ${N(e)} ${e > 1 ? '> 1: converge' : '≤ 1: diverge'}`));
    },
    lee: (v, p) => `$q = ${T(v.q)}$: el término es $n^{${T(p.a - v.q)}}$, una serie $p$ con $p = ${T(v.q - p.a)}$`,
    aviso: (v, p) => {
      const e = v.q - p.a;
      if (Math.abs(e - 1) < 1e-9) return 'Con ese q el término queda 1/n: es la armónica, que diverge aunque sus términos bajen a 0.';
      if (e < 1) return 'Con ese q el exponente que queda abajo es menor que 1 (o los términos ni bajan a 0): la serie diverge.';
      return 'Con ese q la serie sí converge, pero hay un valor menor en la regla que también sirve.';
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------- positiva y decreciente: desde dónde se puede usar la prueba
  // f(x) = ln x / x sube hasta x = e y luego baja. Se arrastra el inicio m por el eje: desde ahí se pinta la región. Se busca el menor
  // entero desde el que f es positiva y decreciente. Al comprobar se marca el tramo que sube, la cima y el veredicto de la integral.
  //   params { et, mn, mx, ini, sol, B, ok }
  const C6 = { x: 34, y: 30, w: 280, h: 170 };
  const F6 = x => Math.log(x) / x;
  XG.figura('prueba-integral-decreciente', {
    ini: p => ({ m: p.ini }),
    manijas: p => { const P = INTK.plano(p.B, C6); return [{ k: 'm', min: p.mn, max: p.mx, paso: 1, rot: () => 'm', en: v => [P.X(v.m), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.m === p.sol,
    sol: p => ({ m: p.sol }),
    texto: p => `$m = ${p.sol}$: $f'(x) = \\tfrac{1 - \\ln x}{x^2} < 0$ para $x > e$, y $\\int_{${p.sol}}^{\\infty} \\tfrac{\\ln x}{x}\\,dx = \\infty$: la serie diverge`,
    alto: () => 236, pie: 'Arrastra m por el eje: desde ahí se aplicaría la prueba.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C6), bien = v.m === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 0.1, ety: '' }) + INTK.area(K, P, F6, v.m, P.x1, 'fn')
        + K.l(P.X(v.m), P.Y(P.y0), P.X(v.m), P.Y(P.y1), 'lg gr d') + INTK.curva(K, P, F6, 'la gr', 1, P.x1);
      for (let n = 1; n <= 9; n++) h += K.c(P.X(n), P.Y(F6(n)), 4, 'fa');
      h += K.t(8, 16, p.et, 's ta', 'start');
      return h + K.f(f, INTK.curva(K, P, F6, 'lf gr', 1, Math.E) + K.c(P.X(Math.E), P.Y(1 / Math.E), 5, 'fo')
        + K.t(P.X(Math.E) + 8, P.Y(1 / Math.E) - 8, 'cima en x = e ≈ 2.72', 's to', 'start')
        + ojo(K, bien, bien ? `desde ${v.m} baja: ∫ = ∞, diverge` : v.m < p.sol ? `desde ${v.m} todavía sube` : `desde ${v.m} baja, pero hay uno menor`, 34));
    },
    lee: v => `$m = ${v.m}$; $f'(x) = \\tfrac{1 - \\ln x}{x^2} < 0$ solo cuando $x > e \\approx 2.72$`,
    aviso: (v, p) => (v.m === 1 ? 'Desde 1 no: f(1) = 0 y la curva sube hasta su cima. La prueba pide f positiva y decreciente.'
      : v.m < p.sol ? 'Entre ese punto y la cima la curva todavía sube: desde ahí no es decreciente.'
        : 'Desde ahí sí es decreciente, pero se pide el menor entero desde el que se cumple.'),
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------- el residuo: cuántos términos para un error pedido
  // aₙ = 1/nᵖ. Se arrastra N: a la izquierda los términos sumados y a la derecha la cola (rectángulos de aₙ con n > N), que cabe bajo
  // la curva desde N. Se busca el menor N con ∫_N^∞ f ≤ tol. Al comprobar sale el valor de la cota.
  //   params { p, tol, et, tI (TeX), y1, mn, mx, ini, sol, ok }
  const C7 = { x: 34, y: 30, w: 280, h: 160 };
  const cota7 = (p, n) => 1 / ((p.p - 1) * n ** (p.p - 1));
  XG.figura('prueba-integral-residuo', {
    ini: p => ({ N: p.ini }),
    manijas: p => { const P = INTK.plano({ x0: 0, x1: p.mx + 2, y0: 0, y1: p.y1 }, C7); return [{ k: 'N', min: p.mn, max: p.mx, paso: 1, rot: () => 'N', en: v => [P.X(v.N), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.N === p.sol,
    sol: p => ({ N: p.sol }),
    texto: p => `$R_N \\le \\int_N^{\\infty} ${p.tI}\\,dx = ${p.formula} \\le ${p.tol}$ desde $N = ${p.sol}$`,
    alto: () => 236, pie: 'Arrastra N: a la derecha queda la cola que falta sumar.',
    dib(v, K, p, f) {
      const x1 = p.mx + 2, P = INTK.plano({ x0: 0, x1, y0: 0, y1: p.y1 }, C7), F = x => x ** -p.p, b = cota7(p, v.N), bien = v.N === p.sol;
      let h = INTK.ejes(K, P, { dx: 2, dy: p.y1 / 3, etx: 'n', ety: '' }) + INTK.rects(K, P, F, 0, v.N, v.N, 'der', 'fg')
        + INTK.area(K, P, F, v.N, x1, 'fn') + INTK.rects(K, P, F, v.N, x1, x1 - v.N, 'der', 'fa')
        + INTK.curva(K, P, F, 'la gr', 1, x1) + K.t(8, 16, `${p.et}, error menor que ${N(p.tol, 4)}`, 's ta', 'start');
      return h + K.f(f, ojo(K, b <= p.tol + 1e-12, `∫${sub(v.N)}^∞ = ${N(b, 4)} ${b <= p.tol + 1e-12 ? '≤' : '>'} ${N(p.tol, 4)}`, 34)
        + K.t(332, 52, bien ? 'el menor N que lo garantiza' : b <= p.tol + 1e-12 ? 'sirve, pero no es el menor' : 'la cola puede pesar más', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$N = ${v.N}$: $R_N \\le \\int_{${v.N}}^{\\infty} ${p.tI}\\,dx = ${T(cota7(p, v.N))}$`,
    aviso: (v, p) => {
      const arriba = cota7(p, v.N) <= p.tol + 1e-12, abajo = cota7(p, v.N + 1) <= p.tol + 1e-12;
      if (!arriba && abajo) return 'Con ese N solo la integral desde N + 1 baja de la tolerancia, y esa es la cota de abajo del residuo. Para garantizar el error se integra desde N.';
      if (!arriba) return 'Con ese N la cola todavía puede pesar más que la tolerancia: hacen falta más términos.';
      return 'Con ese N el error ya queda bajo la tolerancia, pero se pide el menor N que lo garantiza.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- en movimiento: el robot que camina sumando los términos
  // En el paso n el robot avanza aₙ metros (1/n, 1/√n o 1/n²). Abajo, las barras de los pasos, que se achican. Se fija el número de
  // pasos y al soltar camina; se busca el primer paso con el que pasa la marca.
  //   tiro { q, et, k ('arm' | 'raiz' | 'cuad'), marca, max, cuenta }   (la meta es el primer n con Sₙ > marca)
  const paso8 = (k, n) => (k === 'arm' ? 1 / n : k === 'raiz' ? 1 / Math.sqrt(n) : 1 / (n * n));
  const S8 = (k, v) => { let s = 0; for (let n = 1; n <= v; n++) s += paso8(k, n); return s; };
  const meta8 = t => { let n = 1; while (S8(t.k, n) <= t.marca) n++; return n; };
  const TR = { x0: 30, x1: 320, y: 44 }, BB = { x: 30, y: 84, w: 290, h: 86 };
  XG.tiros('diverge-caminante', {
    perilla: t => ({ et: t.et, min: 0, max: t.max, cara: v => v, lee: v => `${v} pasos` }),
    meta: t => meta8(t), alto: 214, ms: 2200, pie: 'Fija el número de pasos y suelta: el robot camina.',
    dib(t, v, K, p, f) {
      const D = Math.max(t.marca * 1.25, S8(t.k, t.max)) * 1.05, X = d => TR.x0 + d / D * (TR.x1 - TR.x0);
      const w = BB.w / t.max, k = v == null ? 0 : v * f, j = Math.floor(k), pos = S8(t.k, j) + (j < (v || 0) ? (k - j) * paso8(t.k, j + 1) : 0);
      let h = K.l(TR.x0, TR.y, TR.x1, TR.y, 'lm');
      for (let d = 0; d <= D + 1e-9; d += 0.5) h += K.l(X(d), TR.y - 3, X(d), TR.y + 3, 'lm') + K.t(X(d), TR.y + 16, N(d), 's tm');
      h += K.l(X(t.marca), TR.y - 22, X(t.marca), TR.y + 4, 'lo gr') + K.t(X(t.marca) + 4, TR.y - 14, `${N(t.marca)} m`, 's to', 'start');
      h += K.c(X(pos), TR.y - 9, 7, 'fa');
      for (let n = 1; n <= t.max; n++) {
        const hb = paso8(t.k, n) * BB.h;
        h += K.r(BB.x + (n - 1) * w + 3, BB.y + BB.h - hb, w - 6, hb, n <= k + 1e-9 ? 'fa' : 'fn', 1) + K.t(BB.x + (n - 0.5) * w, BB.y + BB.h + 14, String(n), 's tm');
      }
      h += K.t(8, 16, `paso n: avanza ${t.et}`, 's ta', 'start');
      if (v == null) return h;
      const s = S8(t.k, v), bien = v === meta8(t);
      return h + K.t(332, 206, `tras ${N(k, 1)} pasos: ${N(pos)} m`, `s ${f < 1 ? 'tm' : bien ? 'to' : 'tf'}`, 'end')
        + (f < 1 ? '' : K.t(8, 206, s > t.marca ? 'pasó la marca' : 'no llega', `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    falla: (t, v) => (S8(t.k, v) <= t.marca ? `Tras ${v} pasos lleva ${N(S8(t.k, v))} m: todavía no pasa la marca de ${N(t.marca)} m.`
      : `Tras ${v} pasos ya pasó la marca, pero la había pasado antes: se busca el primer paso.`),
    cuenta: t => t.cuenta,
  });
})();
