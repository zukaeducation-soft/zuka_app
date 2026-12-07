// Álgebra Lineal · juegos de la lección lin-29 «Valores y vectores propios» (spec 2026-12-07-curso-algebra-lineal).
// Un vector propio es una flecha que la matriz no tuerce: A·v cae sobre la recta de v y la estira λ veces. Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con el kit LK; cuentas exactas con LK.F.
(() => {
  const F = LK.F, sg = n => LK.menos(String(n)), tx = n => (n < 0 ? `(${n})` : `${n}`);
  const Av = (A, v) => LK.num(LK.av(A, v));
  const paralelo = (a, b) => a[0] * b[1] - a[1] * b[0] === 0;
  // Punto recortado al cuadro del plano (para dibujar flechas largas sin salirse): [x, y, ¿se cortó?].
  const cortar = (P, x, y) => {
    const lim = (c, a, b) => (c > 0 ? (b - 0.3) / c : c < 0 ? (a + 0.3) / c : Infinity), s = Math.min(1, lim(x, P.x0, P.x1), lim(y, P.y0, P.y1));
    return [x * s, y * s, s < 1];
  };
  const fl = (K, P, [x, y], cls, et = '', o) => { const [a, b] = cortar(P, x, y); return LK.flecha(K, P.X(0), P.Y(0), P.X(a), P.Y(b), cls, et, o); };
  // Recta por el origen con dirección d, de borde a borde del plano.
  const recta = (K, P, [dx, dy], cls) => { if (!dx && !dy) return ''; const a = cortar(P, dx * 99, dy * 99), b = cortar(P, -dx * 99, -dy * 99); return K.l(P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls); };
  // Matriz sobre una tarjeta (para que la rejilla no la ensucie).
  const tarjeta = (K, x, y, M, o = {}) => K.r(x - 6 - (o.etW || 0), y - 4, LK.matW(M, o) + 12 + (o.etW || 0), LK.matH(M, o) + 8, 'fc', 6) + LK.mat(K, x, y, M, o);
  const vtex = v => `(${v.map(String).join(', ')})`;

  // ------------------------------------------------------------------ el vector que A no tuerce
  // Se arrastra la punta de v por la rejilla; A·v la sigue. Hay que dejar v en una dirección que A solo estire λ veces.
  //   v { x, y }   params { A, lam, ini: [x, y], mira, otro (es propio, pero de otro λ), cero, ok }
  const P1 = LK.plano({ x0: -6, x1: 6, y0: -5, y1: 5 }, 170, 124, 22);
  const propios = (p, lam) => { const r = []; for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) if ((x || y) && Av(p.A, [x, y]).every((c, i) => c === lam * [x, y][i])) r.push([x, y]); return r; };
  XG.figura('lp-alinea-propio', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-2, -2], max: [2, 2], paso: 1, rot: () => 'v', en: v => [P1.X(v.x), P1.Y(v.y)], de: (x, y) => [(x - P1.ox) / P1.u, (P1.oy - y) / P1.u] }],
    ok: (v, p) => (v.x !== 0 || v.y !== 0) && Av(p.A, [v.x, v.y]).every((c, i) => c === p.lam * [v.x, v.y][i]),
    sol: p => { const [x, y] = propios(p, p.lam)[0]; return { x, y }; },
    texto: p => `$\\mathbf{v} = ${propios(p, p.lam).map(vtex).join('$ o $')}$: $A\\mathbf{v} = ${p.lam}\\mathbf{v}$`,
    alto: () => 248, pie: 'Arrastra la punta de v: A·v la sigue.',
    dib(v, K, p, f) {
      const x = Math.round(v.x), y = Math.round(v.y), w = Av(p.A, [x, y]), bien = (x || y) && w[0] === p.lam * x && w[1] === p.lam * y;
      let h = LK.rejilla(K, P1, { sin: true }) + tarjeta(K, 22, 10, p.A, { h: 20, w: 26 }) + K.t(22, 72, `se busca λ = ${sg(p.lam)}`, 's tm', 'start');
      h += K.f(f, recta(K, P1, [x, y], 'lo d') + K.t(332, 236, bien ? `A·v = ${sg(p.lam)}·v ✓` : x || y ? (paralelo(w, [x, y]) ? 'A·v cae en la recta de v, con otro λ' : 'A·v se sale de la recta de v') : 'v = 0 no cuenta', `s ${bien ? 'to' : 'tf'}`, 'end'));
      h += fl(K, P1, w, 'lf gr', 'A·v') + fl(K, P1, [x, y], 'la gr', '');
      return h + K.f(f, K.t(332, 20, `A·v = (${w.map(sg).join(', ')})`, 's tf', 'end'));
    },
    lee: (v, p) => { const w = Av(p.A, [v.x, v.y]); return `$A\\mathbf{v} = A${vtex([v.x, v.y])} = ${vtex(w)}$`; },
    aviso: (v, p) => {
      if (!v.x && !v.y) return p.cero;
      const w = Av(p.A, [v.x, v.y]);
      return paralelo(w, [v.x, v.y]) ? p.otro : `${p.mira} Ahora A·v = (${w.map(sg).join(', ')}): no es un múltiplo de v.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ las dos raíces de det(A − λI)
  // Dos reglas: λ₁ (la menor) y λ₂ (la mayor). Arriba, las matrices A − λI cambian casilla por casilla; al comprobar sale
  // la parábola del polinomio característico con los dos puntos.  v { a, b }   params { A, mira: [λ₁, λ₂], diag, signo, ok }
  const raices = A => { const t = A[0][0] + A[1][1], d = A[0][0] * A[1][1] - A[0][1] * A[1][0], s = Math.sqrt(t * t - 4 * d); return [(t - s) / 2, (t + s) / 2]; };
  const carac = (A, l) => (A[0][0] - l) * (A[1][1] - l) - A[0][1] * A[1][0];
  const menosI = (A, l) => [[A[0][0] - l, A[0][1]], [A[1][0], A[1][1] - l]];
  const GX = l => 196 + (l + 4) / 10 * 132;
  XG.figura('lp-anula-determinante', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: () => [{ k: 'a', min: -4, max: 6, paso: 1, et: 'λ₁, la menor' }, { k: 'b', min: -4, max: 6, paso: 1, et: 'λ₂, la mayor' }],
    ok: (v, p) => { const [r1, r2] = raices(p.A); return v.a === r1 && v.b === r2; },
    sol: p => { const [a, b] = raices(p.A); return { a, b }; },
    texto: p => { const [a, b] = raices(p.A), t = a + b, d = a * b; return `$\\lambda^2 ${t < 0 ? '+' : '-'} ${Math.abs(t)}\\lambda ${d < 0 ? '-' : '+'} ${Math.abs(d)} = 0$: $\\lambda_1 = ${a}$, $\\lambda_2 = ${b}$`; },
    alto: () => 290,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), Ma = menosI(p.A, a), Mb = menosI(p.A, b), da = carac(p.A, a), db = carac(p.A, b);
      let h = LK.mat(K, 82, 8, Ma, { et: 'A − λ₁I =', w: 28, h: 20 }) + LK.mat(K, 82, 84, Mb, { et: 'A − λ₂I =', w: 28, h: 20 });
      h += K.f(f, K.t(82, 72, `det = ${sg(da)} ${da === 0 ? '✓' : '✗'}`, `s ${da === 0 ? 'to' : 'tf'}`, 'start') + K.t(82, 148, `det = ${sg(db)} ${db === 0 ? '✓' : '✗'}`, `s ${db === 0 ? 'to' : 'tf'}`, 'start'));
      // La gráfica de det(A − λI) a la derecha: solo se dibuja al comprobar.
      const ls = []; for (let l = -4; l <= 6.001; l += 0.25) ls.push([l, carac(p.A, l)]);
      const lo = Math.min(...ls.map(q => q[1]), 0), hi = Math.max(...ls.map(q => q[1]), 0), GY = y => 166 - (y - lo) / ((hi - lo) || 1) * 146;
      h += K.l(196, GY(0), 328, GY(0), 'lm') + K.t(262, 14, 'det(A − λI)', 's tm');
      h += K.f(f, K.pl(ls.map(([l, y]) => [GX(l), GY(y)]), 'la gr') + K.c(GX(a), GY(da), 5, da === 0 ? 'fO' : 'fF') + K.c(GX(b), GY(db), 5, db === 0 ? 'fO' : 'fF'));
      return h + K.t(GX(-4), GY(0) + 14, '−4', 's tm') + K.t(GX(6), GY(0) + 14, '6', 's tm');
    },
    lee: (v, p) => `$\\det(A - ${tx(v.a)}I) = ${carac(p.A, v.a)}$ y $\\det(A - ${tx(v.b)}I) = ${carac(p.A, v.b)}$`,
    aviso: (v, p) => {
      const [r1, r2] = raices(p.A), da = carac(p.A, v.a), db = carac(p.A, v.b);
      if ((v.a === p.A[0][0] && v.b === p.A[1][1]) || (v.a === p.A[1][1] && v.b === p.A[0][0])) return p.diag;
      if ((v.a === -r2 && v.b === -r1) || (v.a === -r1 && v.b === -r2)) return p.signo;
      if (v.a === r2 && v.b === r1) return 'Son las dos raíces, pero al revés: la menor va en la primera regla.';
      return da !== 0 ? `${p.mira[0]} Con λ₁ = ${sg(v.a)}, det(A − λ₁I) = ${sg(da)}.` : `${p.mira[1]} Con λ₂ = ${sg(v.b)}, det(A − λ₂I) = ${sg(db)}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ tableros con una matriz y casillas rotuladas
  // Base común de los rótulos del mundo: la matriz A a la izquierda, los lugares en una columna a la derecha con su rótulo y,
  // al comprobar, las cuentas que lo confirman (líneas de p.revela). Cada juego pone su propio dibujo encima (extra).
  const yR = i => 34 + i * 46;
  const tablero = (nombre, extra) => XG.rotula(nombre, {
    slots: p => p.et.map((_, i) => ({ x: 290, y: yR(i), w: 76, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: p => 30 + p.et.length * 46,
    texto: p => p.et.map((e, i) => `${e}: $${String(p.metas[i]).replace(/−/g, '-')}$`).join('; '),
    fondo: (K, p, f) => LK.mat(K, 16, 10, p.A, { w: 26, h: 22 }) + p.et.map((e, i) => K.t(244, yR(i) + 5, e, 's', 'end')).join('')
      + extra(K, p, f) + K.f(f, (p.revela || []).map((s, i) => K.t(10, 30 + LK.matH(p.A, { h: 22 }) + 4 + i * 18, s, 's to', 'start')).join('')),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });
  // Multiplicidades: en una triangular los valores propios son la diagonal; la geométrica es la dimensión de Nul(A − λI).
  tablero('lp-multiplicidades', (K, p, f) => K.f(1 - f, K.t(10, 10 + LK.matH(p.A, { h: 22 }) + 18, 'triangular: mira la diagonal', 's tm', 'start')));
  // Traza y determinante: suman y multiplican los valores propios.
  tablero('lp-traza-determinante', (K, p, f) => {
    const y = 10 + LK.matH(p.A, { h: 22 }) + 24;
    return K.f(1 - f, K.t(10, y, 'traza: suma de la diagonal', 's tm', 'start') + K.t(10, y + 18, 'det: ad − bc', 's tm', 'start'));
  });

  // ------------------------------------------------------------------ una entrada que pone a v en su propia recta
  // Con la regla se elige la entrada b de A; la rejilla entera se deforma con A. Hay que lograr que v caiga en su propia recta.
  //   v { b }   params { A: con null en la entrada que se elige, pos: [i, j], v: [x, y], b, b0, min, max, mira, ok }
  const P4 = LK.plano({ x0: -8, x1: 8, y0: -5, y1: 5 }, 170, 104, 18);
  const conB = (p, b) => p.A.map((r, i) => r.map((e, j) => (i === p.pos[0] && j === p.pos[1] ? b : e)));
  XG.figura('lp-ajusta-entrada', {
    ini: p => ({ b: p.b0 }),
    manijas: p => [{ k: 'b', min: p.min, max: p.max, paso: 1, et: 'b, la entrada que falta' }],
    ok: (v, p) => v.b === p.b,
    sol: p => ({ b: p.b }),
    texto: p => { const w = Av(conB(p, p.b), p.v); return `$b = ${p.b}$: $A${vtex(p.v)} = ${vtex(w)} = ${w[0] / p.v[0] || w[1] / p.v[1]}${vtex(p.v)}$`; },
    alto: () => 262,
    dib(v, K, p, f) {
      const b = Math.round(v.b), A = conB(p, b), w = Av(A, p.v), bien = paralelo(w, p.v);
      let h = LK.rejilla(K, P4, { sin: true }) + LK.malla(K, P4, A, { n: 9, sinBase: true, op: 0.35 }) + recta(K, P4, p.v, 'lo d');
      h += tarjeta(K, 24, 8, A.map(r => r.map(e => e)), { h: 20, w: 26 }) + K.t(320, 22, `v = (${p.v.map(sg).join(', ')})`, 's ta', 'end');
      h += fl(K, P4, w, 'lf gr', 'A·v') + fl(K, P4, p.v, 'la gr', 'v', { lado: -1 });
      return h + K.f(f, K.t(320, 40, bien ? `A·v = ${sg(w[0] / p.v[0] || w[1] / p.v[1])}·v ✓` : 'A·v fuera de la recta', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$A${vtex(p.v)} = ${vtex(Av(conB(p, v.b), p.v))}$`,
    aviso: (v, p) => { const w = Av(conB(p, v.b), p.v); return `${p.mira} Con b = ${sg(v.b)}, A·v = (${w.map(sg).join(', ')}): no es múltiplo de (${p.v.map(sg).join(', ')}).`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ λ = 0: la rejilla se aplasta
  // La primera columna de A está fija; se arrastra la segunda. El paralelogramo de las columnas mide |det A|; cuando se vuelve
  // un segmento, A·x = 0 tiene solución no nula y 0 es valor propio.  v { x, y }   params { c1, ini, mira, ok }
  const P6 = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 104, 22);
  const detC = (p, x, y) => p.c1[0] * y - p.c1[1] * x;
  XG.figura('lp-aplasta-columna', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-3, -3], max: [3, 3], paso: 1, rot: () => 'c₂', en: v => [P6.X(v.x), P6.Y(v.y)], de: (x, y) => [(x - P6.ox) / P6.u, (P6.oy - y) / P6.u] }],
    ok: (v, p) => detC(p, v.x, v.y) === 0,
    sol: p => ({ x: p.c1[0], y: p.c1[1] }),
    texto: p => `$\\mathbf{c}_2 = t\\,${vtex(p.c1)}$ (paralela a la primera): $\\det A = 0$ y $\\lambda = 0$ es valor propio`,
    alto: () => 214,
    dib(v, K, p, f) {
      const x = Math.round(v.x), y = Math.round(v.y), d = detC(p, x, y), A = [[p.c1[0], x], [p.c1[1], y]];
      let h = LK.rejilla(K, P6, { sin: true }) + K.p([[P6.X(0), P6.Y(0)], [P6.X(p.c1[0]), P6.Y(p.c1[1])], [P6.X(p.c1[0] + x), P6.Y(p.c1[1] + y)], [P6.X(x), P6.Y(y)]], 'fa');
      h += K.f(f, LK.malla(K, P6, A, { n: 7, sinBase: true, sinCuadro: true, op: 0.4, cls: 'lf' }));
      h += LK.flecha(K, P6.X(0), P6.Y(0), P6.X(p.c1[0]), P6.Y(p.c1[1]), 'lg gr', 'c₁') + LK.flecha(K, P6.X(0), P6.Y(0), P6.X(x), P6.Y(y), 'la gr', '');
      h += tarjeta(K, 24, 8, A, { h: 20, w: 26 });
      return h + K.f(f, K.t(322, 22, d === 0 ? 'det A = 0: λ = 0 ✓' : `det A = ${sg(d)} ≠ 0`, `s ${d === 0 ? 'to' : 'tf'}`, 'end')
        + K.t(322, 40, d === 0 ? 'la rejilla cae en una recta' : 'la rejilla no se aplasta', 's tm', 'end'));
    },
    lee: (v, p) => `$\\det A = ${p.c1[0]} \\cdot ${tx(v.y)} - ${p.c1[1]} \\cdot ${tx(v.x)} = ${detC(p, v.x, v.y)}$`,
    aviso: (v, p) => `${p.mira} Ahora det A = ${sg(detC(p, v.x, v.y))}: el paralelogramo todavía tiene área.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: estira v y suelta
  // Cada tiro trae A y un vector propio v. Se fija λ y al soltar la flecha v se estira λ veces; al final aparece A·v.
  //   tiro { q, A, v }
  const PT = LK.plano({ x0: -8, x1: 8, y0: -4, y1: 5 }, 170, 118, 18);
  const lamDe = t => { const w = Av(t.A, t.v); return t.v[0] ? w[0] / t.v[0] : w[1] / t.v[1]; };
  XG.tiros('lp-estira-y-suelta', {
    perilla: () => ({ et: 'λ: cuántas veces se estira v', min: -4, max: 6, cara: v => sg(v), lee: v => `λ = ${sg(v)}` }),
    meta: t => lamDe(t), alto: 214, ms: 1500, pie: 'Fija λ y suelta: v se estira λ veces.',
    dib(t, v, K, p, f) {
      let h = LK.rejilla(K, PT, { sin: true }) + recta(K, PT, t.v, 'lm d') + tarjeta(K, 24, 10, t.A, { h: 20, w: 26 }) + fl(K, PT, t.v, 'la gr', 'v');
      if (v == null) return h;
      const g = Math.min(1, f * 1.4), k = 1 + (v - 1) * g, w = Av(t.A, t.v), bien = v === lamDe(t);
      h += fl(K, PT, [t.v[0] * k, t.v[1] * k], 'lf gr', '');
      return h + K.f(f * 3 - 2, (() => { const [a, b] = cortar(PT, w[0], w[1]); return K.c(PT.X(a), PT.Y(b), 7, bien ? 'fO' : 'fF') + K.t(322, 22, `A·v = (${w.map(sg).join(', ')})`, `s ${bien ? 'to' : 'tf'}`, 'end'); })());
    },
    falla: (t, v) => { const w = Av(t.A, t.v); return `Con λ = ${sg(v)}, v llega a (${t.v.map(c => sg(c * v)).join(', ')}), pero A·v = (${w.map(sg).join(', ')}).`; },
    cuenta: t => `$A${vtex(t.v)} = ${vtex(Av(t.A, t.v))} = ${lamDe(t)}\\,${vtex(t.v)}$`,
  });
})();
