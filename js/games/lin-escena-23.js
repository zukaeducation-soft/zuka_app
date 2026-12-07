// Álgebra Lineal · juegos de la lección lin-23 «Coordenadas y cambio de base» (spec 2026-12-07-curso-algebra-lineal). Las
// coordenadas de un vector dependen de la base: son la receta de pasos sobre la rejilla de esa base. La misma flecha tiene una
// receta en cada rejilla, y una matriz de cambio de base traduce de una a otra. Armazones de figura-kit.js con el kit LK.
(() => {
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(d => SUB[d]).join('');
  const tx = q => LK.ftxt(q), tup = v => `(${v.map(tx).join(', ')})`, ttex = v => `(${v.map(LK.ftex).join(', ')})`;
  const flechaP = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const comb = (c, B) => B[0].map((_, i) => B.reduce((s, b, k) => s + c[k] * b[i], 0));
  const num = s => +String(s).replace('−', '-');
  function corta(P, p0, d) {
    let a = -1e9, b = 1e9;
    for (const [i, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) {
      if (Math.abs(d[i]) < 1e-12) { if (p0[i] < lo - 1e-9 || p0[i] > hi + 1e-9) return null; continue; }
      const ta = (lo - p0[i]) / d[i], tb = (hi - p0[i]) / d[i];
      a = Math.max(a, Math.min(ta, tb)); b = Math.min(b, Math.max(ta, tb));
    }
    return a > b ? null : [[p0[0] + a * d[0], p0[1] + a * d[1]], [p0[0] + b * d[0], p0[1] + b * d[1]]];
  }
  function oblicua(K, P, b1, b2, cls = 'la', n = 14) {
    let h = '';
    const seg = (p0, d) => { const s = corta(P, p0, d); if (s) h += K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls); };
    for (let k = -n; k <= n; k++) { seg([k * b1[0], k * b1[1]], b2); seg([k * b2[0], k * b2[1]], b1); }
    return `<g opacity="0.55">${h}</g>`;
  }
  // Coordenadas de v en la base {b1, b2} de ℝ² (Cramer, exactas si son enteras).
  const coord2 = (b1, b2, v) => { const d = b1[0] * b2[1] - b1[1] * b2[0]; return [(v[0] * b2[1] - v[1] * b2[0]) / d, (b1[0] * v[1] - b1[1] * v[0]) / d]; };
  // Camino de la receta: c₁ pasos de b₁ y luego c₂ pasos de b₂.
  const camino = (K, P, b1, b2, c, f, cls1 = 'lg', cls2 = 'lo') => {
    const m = comb([c[0], 0], [b1, b2]), e = comb(c, [b1, b2]);
    return flechaP(K, P, [0, 0], [m[0] * Math.min(1, f * 2), m[1] * Math.min(1, f * 2)], `${cls1} gr`, '')
      + (f > 0.5 ? flechaP(K, P, m, [m[0] + (e[0] - m[0]) * Math.min(1, f * 2 - 1), m[1] + (e[1] - m[1]) * Math.min(1, f * 2 - 1)], `${cls2} gr`, '') : '');
  };

  // ------------------------------------------------------------------ la misma flecha en la rejilla de B
  // Un punto se arrastra por los nudos de la rejilla de B; su posición son sus coordenadas en B. Hay que llevarlo a v.
  //   v { c1, c2 }   params { b1, b2, v, ini: [c1, c2], ok }
  const PD = LK.plano({ x0: -8, x1: 8, y0: -5, y1: 5 }, 170, 118, 20);
  const nudo = (p, v) => comb([v.c1, v.c2], [p.b1, p.b2]);
  XG.figura('lb-dos-rejillas', {
    ini: p => ({ c1: p.ini[0], c2: p.ini[1] }),
    manijas: p => [{ k: ['c1', 'c2'], min: [-2, -2], max: [2, 3], paso: 1, rot: () => '●',
      en: v => { const q = nudo(p, v); return [PD.X(q[0]), PD.Y(q[1])]; },
      de: (x, y) => coord2(p.b1, p.b2, [(x - PD.ox) / PD.u, (PD.oy - y) / PD.u]) }],
    ok: (v, p) => { const q = nudo(p, v); return q[0] === p.v[0] && q[1] === p.v[1]; },
    sol: p => { const c = coord2(p.b1, p.b2, p.v); return { c1: c[0], c2: c[1] }; },
    texto: p => `$[\\mathbf{v}]_B = ${ttex(coord2(p.b1, p.b2, p.v))}$`,
    alto: () => 234, pie: 'Arrastra el punto por los nudos de la rejilla de B.',
    dib(v, K, p, f) {
      const c = [Math.round(v.c1), Math.round(v.c2)], q = comb(c, [p.b1, p.b2]);
      let h = LK.rejilla(K, PD, { sin: true }) + oblicua(K, PD, p.b1, p.b2, 'la');
      h += flechaP(K, PD, [0, 0], p.b1, 'lg gr', 'b₁', { lado: -1 }) + flechaP(K, PD, [0, 0], p.b2, 'lo gr', 'b₂');
      h += K.c(PD.X(p.v[0]), PD.Y(p.v[1]), 7, 'fF') + K.t(PD.X(p.v[0]), PD.Y(p.v[1]) - 12, `v = ${tup(p.v)}`, 's tf');
      h += K.c(PD.X(q[0]), PD.Y(q[1]), 4, 'fA');
      h += K.r(6, 6, 132, 40, 'fc', 6) + K.t(14, 22, `en B: (${tx(c[0])}, ${tx(c[1])})`, 's ta', 'start') + K.t(14, 39, `en la estándar: ${tup(q)}`, 's tm', 'start');
      const bien = q[0] === p.v[0] && q[1] === p.v[1];
      return h + K.f(f, camino(K, PD, p.b1, p.b2, c, f) + K.r(196, 196, 138, 34, 'fc', 6)
        + K.t(265, 210, `${tx(c[0])}·b₁ + ${tx(c[1])}·b₂ = ${tup(q)}`.replace('+ −', '− '), `s ${bien ? 'to' : 'tf'}`) + K.t(265, 225, bien ? 'llega a v' : 'no llega a v', `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$${v.c1}\\,\\mathbf{b}_1 + ${v.c2}\\,\\mathbf{b}_2 = ${ttex(nudo(p, v))}$`.replace('+ -', '- '),
    aviso: (v, p) => `Ese nudo es ${v.c1}·b₁ + ${v.c2}·b₂ = ${tup(nudo(p, v))}, no ${tup(p.v)}. Cuenta los pasos de b₁ y de b₂ desde el origen.`.replace('+ −', '− ').replace('+ -', '− '),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ de la receta en B a la cuadrícula estándar
  // Se conocen las coordenadas [v]_B; se arrastra v en la cuadrícula de siempre hasta donde de verdad está.
  //   v { x, y }   params { b1, b2, c: [c1, c2], ini, ok }
  const PE = LK.plano({ x0: -5, x1: 5, y0: -4, y1: 4 }, 170, 118, 24);
  XG.figura('lb-de-b-a-estandar', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-5, -4], max: [5, 4], paso: 1, rot: () => 'v', en: v => [PE.X(v.x), PE.Y(v.y)], de: (x, y) => [(x - PE.ox) / PE.u, (PE.oy - y) / PE.u] }],
    ok: (v, p) => { const q = comb(p.c, [p.b1, p.b2]); return v.x === q[0] && v.y === q[1]; },
    sol: p => { const q = comb(p.c, [p.b1, p.b2]); return { x: q[0], y: q[1] }; },
    texto: p => `$\\mathbf{v} = ${p.c[0]}\\mathbf{b}_1 ${p.c[1] < 0 ? '-' : '+'} ${Math.abs(p.c[1])}\\mathbf{b}_2 = ${ttex(comb(p.c, [p.b1, p.b2]))}$`,
    alto: () => 234, pie: 'Arrastra la punta de v en la cuadrícula estándar.',
    dib(v, K, p, f) {
      const x = [Math.round(v.x), Math.round(v.y)], q = comb(p.c, [p.b1, p.b2]), bien = x[0] === q[0] && x[1] === q[1];
      let h = LK.rejilla(K, PE, { sin: true }) + K.f(f, oblicua(K, PE, p.b1, p.b2, 'lg'));
      h += flechaP(K, PE, [0, 0], p.b1, 'lg gr', 'b₁', { lado: -1 }) + flechaP(K, PE, [0, 0], p.b2, 'lo gr', 'b₂') + flechaP(K, PE, [0, 0], x, 'la gr', 'v');
      h += K.r(206, 6, 128, 40, 'fc', 6) + K.t(270, 22, `[v]_B = ${tup(p.c)}`, 's ta') + K.t(270, 39, `v = ${tup(x)}`, 's tm');
      return h + K.f(f, camino(K, PE, p.b1, p.b2, p.c, f, 'lf', 'lf') + K.c(PE.X(q[0]), PE.Y(q[1]), 6, 'fF')
        + K.r(196, 196, 138, 34, 'fc', 6) + K.t(265, 210, `${p.c[0]}b₁ ${p.c[1] < 0 ? '−' : '+'} ${Math.abs(p.c[1])}b₂ = ${tup(q)}`, `s ${bien ? 'to' : 'tf'}`) + K.t(265, 225, bien ? 'ahí está v' : 'v está en el punto rojo', `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$\\mathbf{v} = (${v.x}, ${v.y})$`,
    aviso: (v, p) => `${p.mira} Tu punto (${tx(v.x)}, ${tx(v.y)}) no es ${p.c[0]}·b₁ ${p.c[1] < 0 ? '−' : '+'} ${Math.abs(p.c[1])}·b₂.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ coordenadas de un polinomio en otra base
  // Base B = {q₁, q₂, q₃} de P₂ dibujada como columnas de coeficientes (en 1, x, x²); se arrastran los tres coeficientes de p.
  //   params { B: [[c0, c1, c2] × 3], nombres: [texto × 3], p: [c0, c1, c2], ptxt, metas, fichas, mira, trampas, ok }
  const polTxt = c => { const t = c.map((a, i) => [a, ['', 'x', 'x²'][i]]).filter(([a]) => a).map(([a, m], k) => `${k ? (a < 0 ? ' − ' : ' + ') : a < 0 ? '−' : ''}${Math.abs(a) === 1 && m ? '' : Math.abs(a)}${m}`).join(''); return t || '0'; };
  XG.rotula('lb-coord-polinomio', {
    slots: () => [0, 1, 2].map(i => ({ x: 98 + i * 72, y: 150, w: 52, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => `$[p]_B = (${p.metas.map(m => m.replace('−', '-')).join(', ')})$`,
    fondo(K, p, f) {
      let h = K.t(170, 18, `p = ${p.ptxt}`, 'ta');
      h += LK.mat(K, 70, 30, LK.T(p.B), { w: 34, et: 'B', col: j => (f > 0.5 ? 'fh' : '') }) + K.t(194, 68, '=', 'tm') + LK.vec(K, 212, 30, p.p, { w: 34 });
      h += [0, 1, 2].map(i => K.t(70 + 7 + 17 + i * 34, 120, `q${sub(i + 1)}`, 's tg')).join('') + K.t(266, 120, 'p', 's ta');
      h += [0, 1, 2].map(i => K.t(30, 46 + i * 22, ['1', 'x', 'x²'][i], 's tm')).join('');
      h += K.t(64, 155, '[p]_B', 's ta', 'end');
      const v = p.metas.map(num), suma = comb(v, p.B);
      return h + K.f(f, K.t(170, 202, `${p.metas.map((m, i) => `${m}·q${sub(i + 1)}`).join(' + ').replace(/\+ −/g, '− ')} = ${polTxt(suma)}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ la matriz de cambio de base, columna por columna
  // Dibujo de las dos bases B (azul) y C (verde); se llena P_{C←B}: su columna j son las coordenadas de bⱼ en C.
  //   params { B: [b1, b2], C: [c1, c2], metas: [4 entradas por filas], fichas, mira: [4], trampas, ok }
  const PM = LK.plano({ x0: -2, x1: 3, y0: -1, y1: 2.6 }, 84, 160, 34);
  const SLM = [[232, 96], [294, 96], [232, 146], [294, 146]];
  XG.rotula('lb-matriz-cambio', {
    slots: () => SLM.map(([x, y]) => ({ x, y, w: 52, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => `$P_{C \\leftarrow B} = \\begin{bmatrix} ${p.metas[0]} & ${p.metas[1]} \\\\ ${p.metas[2]} & ${p.metas[3]} \\end{bmatrix}$`.replace(/−/g, '-'),
    fondo(K, p, f) {
      let h = LK.rejilla(K, PM, { sin: true });
      h += flechaP(K, PM, [0, 0], p.C[0], 'lg gr', 'c₁', { lado: 1 }) + flechaP(K, PM, [0, 0], p.C[1], 'lg gr', 'c₂', { lado: -1 });
      h += flechaP(K, PM, [0, 0], p.B[0], 'la gr', 'b₁', { lado: -1 }) + flechaP(K, PM, [0, 0], p.B[1], 'la gr', 'b₂', { lado: 1 });
      h += K.t(8, 18, `B = {${tup(p.B[0])}, ${tup(p.B[1])}}`, 's ta', 'start') + K.t(8, 36, `C = {${tup(p.C[0])}, ${tup(p.C[1])}}`, 's tg', 'start');
      h += K.t(263, 54, 'P de B a C', 's tm') + K.t(232, 70, '[b₁]_C', 's ta') + K.t(294, 70, '[b₂]_C', 's ta');
      h += K.pl([[206, 72], [200, 72], [200, 170], [206, 170]], 'lk-cb') + K.pl([[320, 72], [326, 72], [326, 170], [320, 170]], 'lk-cb');
      if (f > 0.01) {
        const m = p.metas.map(num), k = Math.min(1, f);
        [0, 1].forEach(j => {
          const a = [m[j] * p.C[0][0], m[j] * p.C[0][1]], e = p.B[j];
          h += K.f(k, K.pl([[PM.X(0), PM.Y(0)], [PM.X(a[0]), PM.Y(a[1])], [PM.X(e[0]), PM.Y(e[1])]], 'lf d'));
        });
        h += K.f(f, K.t(263, 200, `b₁ = ${m[0]}c₁ + ${m[2]}c₂`.replace(/\+ -/g, '− ').replace(/ 1c/g, ' c'), 's to'));
      }
      return h;
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ escalera en 3D: coordenadas en una base de ℝ³
  // Con tres reglas se eligen c₁, c₂, c₃; el camino c₁b₁ → c₂b₂ → c₃b₃ se dibuja punta con cola y debe terminar en v.
  //   v { c1, c2, c3 }   params { B: [b1, b2, b3], v, ini, ok }
  const C3 = LK.p3({ cx: 96, cy: 196, u: 42, az: 30, el: 22 });
  const sol3 = p => { const M = LK.T(p.B).map((r, i) => [...r, p.v[i]]), { R } = LK.rref(M); return R.map(r => LK.F.val(r[3])); };
  XG.figura('lb-escalera-3d', {
    ini: p => ({ c1: p.ini[0], c2: p.ini[1], c3: p.ini[2] }),
    manijas: () => [1, 2, 3].map(i => ({ k: `c${i}`, min: -3, max: 3, paso: 1, et: `c${sub(i)}, pasos de b${sub(i)}` })),
    ok: (v, p) => { const q = comb([v.c1, v.c2, v.c3], p.B); return q.every((x, i) => x === p.v[i]); },
    sol: p => { const s = sol3(p); return { c1: s[0], c2: s[1], c3: s[2] }; },
    texto: p => `$[\\mathbf{v}]_B = ${ttex(sol3(p))}$`,
    alto: () => 296,
    dib(v, K, p, f) {
      const c = [Math.round(v.c1), Math.round(v.c2), Math.round(v.c3)], cls = ['lg', 'lo', 'lf'];
      let h = LK.ejes3(K, C3, 3), a = [0, 0, 0];
      p.B.forEach((b, i) => { h += LK.flecha3(K, C3, [0, 0, 0], b, 'lm', `b${sub(i + 1)}`); });
      const P = C3.P(p.v); h += K.c(P[0], P[1], 7, 'fF') + K.t(P[0] + 10, P[1] - 8, 'v', 's tf', 'start');
      c.forEach((k, i) => { const b = a.map((x, j) => x + k * p.B[i][j]); h += LK.flecha3(K, C3, a, b, `${cls[i]} gr`, ''); a = b; });
      const E = C3.P(a); h += K.c(E[0], E[1], 4, 'fA');
      h += K.r(222, 6, 112, 58, 'fc', 6) + K.t(278, 22, `v = ${tup(p.v)}`, 's tf') + K.t(278, 40, `c = ${tup(c)}`, 's ta') + K.t(278, 57, `llega a ${tup(a)}`, 's tm');
      const bien = a.every((x, i) => x === p.v[i]);
      return h + K.f(f, LK.mat(K, 230, 80, LK.T(p.B).map((r, i) => [...r, p.v[i]]), { w: 24, aug: 3, et: '' }) + K.t(278, 186, bien ? 'llega a v' : 'no llega a v', `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$${v.c1}\\mathbf{b}_1 + ${v.c2}\\mathbf{b}_2 + ${v.c3}\\mathbf{b}_3 = ${ttex(comb([v.c1, v.c2, v.c3], p.B))}$`.replace(/\+ -/g, '- '),
    aviso: (v, p) => { const q = comb([v.c1, v.c2, v.c3], p.B); return `La escalera termina en ${tup(q)}, no en ${tup(p.v)}. ${p.mira}`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ usar la matriz de cambio
  // P lleva coordenadas en B a coordenadas estándar: x = P·[x]_B. Se arrastran las dos entradas del resultado.
  //   params { P, c: [x]_B, metas, fichas, trampas, mira, ok }
  XG.rotula('lb-aplica-cambio', {
    slots: () => [{ x: 108, y: 132, w: 52, h: 36 }, { x: 108, y: 176, w: 52, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 206,
    texto: p => `$\\mathbf{x} = P[\\mathbf{x}]_B = (${p.metas.map(m => m.replace('−', '-')).join(', ')})$`,
    fondo(K, p, f) {
      let h = LK.mat(K, 34, 8, p.P, { w: 30, et: 'P' }) + LK.vec(K, 112, 8, p.c, { w: 30 }) + K.t(170, 44, '= x', 'tm', 'start');
      h += K.t(46, 82, 'P', 's tm') + K.t(127, 82, '[x]_B', 's ta');
      h += K.t(64, 158, 'x =', 'tm', 'end') + K.pl([[84, 112], [78, 112], [78, 196], [84, 196]], 'lk-cb') + K.pl([[132, 112], [138, 112], [138, 196], [132, 196]], 'lk-cb');
      const b1 = [p.P[0][0], p.P[1][0]], b2 = [p.P[0][1], p.P[1][1]], m = comb(p.c, [b1, b2]);
      h += K.f(f, (() => {
        const a0 = comb([p.c[0], 0], [b1, b2]), xs = [0, a0[0], m[0]], ys = [0, a0[1], m[1]];
        const B = { x0: Math.min(-1, ...xs) - 1, x1: Math.max(1, ...xs) + 1, y0: Math.min(-1, ...ys) - 1, y1: Math.max(1, ...ys) + 1 };
        const u = Math.min(16, 120 / (B.x1 - B.x0), 76 / (B.y1 - B.y0)), PA = LK.plano(B, 168 - B.x0 * u, 120 + B.y1 * u, u);
        let g = '';
        for (let x = PA.x0; x <= PA.x1; x++) g += K.l(PA.X(x), PA.Y(PA.y0), PA.X(x), PA.Y(PA.y1), x ? 'ls' : 'lm');
        for (let y = PA.y0; y <= PA.y1; y++) g += K.l(PA.X(PA.x0), PA.Y(y), PA.X(PA.x1), PA.Y(y), y ? 'ls' : 'lm');
        const a = comb([p.c[0], 0], [b1, b2]);
        return g + flechaP(K, PA, [0, 0], a, 'lg gr', '') + flechaP(K, PA, a, m, 'lo gr', '') + K.c(PA.X(m[0]), PA.Y(m[1]), 5, 'fF') + K.t(PA.X(m[0]), PA.Y(m[1]) - 9, tup(m), 's tf', 'middle');
      })());
      return h;
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: el robot que solo anda por B
  // Un robot avanza solo en las direcciones de la base; se fija cuántos pasos da en la dirección pedida y al soltar camina. Acierta
  // si desde ahí la otra dirección lo lleva a la caja.  tiro { q, b1, b2, v, pide: 0 | 1, et }
  const PT = LK.plano({ x0: -2, x1: 8, y0: -1, y1: 6 }, 90, 166, 19);
  const metaT = t => coord2(t.b1, t.b2, t.v)[t.pide];
  XG.tiros('lb-lanza-coordenada', {
    perilla: t => ({ et: t.et, min: 0, max: 4, cara: v => v, lee: v => `${v} pasos` }),
    meta: t => metaT(t), alto: 212, ms: 1600, pie: 'Fija los pasos y suelta.',
    dib(t, v, K, p, f) {
      const B = [t.b1, t.b2], d = B[t.pide], o = B[1 - t.pide];
      let h = LK.rejilla(K, PT, { sin: true }) + oblicua(K, PT, t.b1, t.b2, 'la', 10);
      h += flechaP(K, PT, [0, 0], d, 'lg gr', t.pide ? 'b₂' : 'b₁', { lado: -1 }) + flechaP(K, PT, [0, 0], o, 'lo gr', t.pide ? 'b₁' : 'b₂');
      h += K.r(PT.X(t.v[0]) - 7, PT.Y(t.v[1]) - 7, 14, 14, 'fF', 3) + K.t(PT.X(t.v[0]), PT.Y(t.v[1]) - 12, `caja ${tup(t.v)}`, 's tf');
      if (v == null) return h + K.c(PT.X(0), PT.Y(0), 6, 'fA');
      const g = Math.min(1, f), q = [v * d[0] * g, v * d[1] * g];
      h += K.l(PT.X(0), PT.Y(0), PT.X(q[0]), PT.Y(q[1]), 'la gr') + K.c(PT.X(q[0]), PT.Y(q[1]), 6, 'fA');
      if (f >= 1) {
        const s = corta(PT, q, o); if (s) h += K.l(PT.X(s[0][0]), PT.Y(s[0][1]), PT.X(s[1][0]), PT.Y(s[1][1]), v === metaT(t) ? 'lo d' : 'lf d');
      }
      return h + K.f(f * 3 - 2, K.r(236, 6, 98, 26, 'fc', 6) + K.t(285, 24, v === metaT(t) ? 'llega a la caja' : 'no pasa por ella', `s ${v === metaT(t) ? 'to' : 'tf'}`));
    },
    falla: (t, v) => { const c = coord2(t.b1, t.b2, t.v); return `Con ${v} pasos la otra dirección no pasa por la caja. ${v < c[t.pide] ? 'Faltan pasos' : 'Sobran pasos'}: resuelve las dos ecuaciones de la receta.`; },
    cuenta: t => { const c = coord2(t.b1, t.b2, t.v); return `$${ttex(t.v)} = ${c[0]}${ttex(t.b1)} + ${c[1]}${ttex(t.b2)}$`; },
  });
})();
