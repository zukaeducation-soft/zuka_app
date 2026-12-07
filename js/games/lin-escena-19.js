// Álgebra Lineal · juegos de la lección lin-19 «Espacio generado» (spec 2026-12-07-curso-algebra-lineal). El generado de unos
// vectores son todas sus combinaciones: con polinomios se mezclan curvas, con matrices se pesan casillas y en ℝ³ dos vectores
// barren un plano. Armazones de figura-kit.js con el kit LK; sin lienzo ni colores propios.
(() => {
  const sg = n => LK.menos(String(n));
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, L, T, ux, uy, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const cuadro = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const curva = (K, P, g, cls) => {
    let h = '', t = [];
    const fin = () => { if (t.length > 1) h += K.pl(t, cls); t = []; };
    for (let i = 0; i <= 80; i++) { const x = P.x0 + (P.x1 - P.x0) * i / 80, y = g(x); if (y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) t.push([P.X(x), P.Y(y)]); else fin(); }
    fin();
    return h;
  };
  const ev = c => x => c.reduce((s, a) => s * x + a, 0);
  const ptxt = (c, tex = false) => {
    const n = c.length - 1, m = tex ? '-' : '−';
    let s = '';
    c.forEach((a, i) => {
      if (!a) return;
      const k = n - i, A = Math.abs(a), t = `${A === 1 && k ? '' : A}${k === 0 ? '' : k === 1 ? 'x' : tex ? `x^${k}` : 'x²'}`;
      s += s ? ` ${a < 0 ? m : '+'} ${t}` : `${a < 0 ? m : ''}${t}`;
    });
    return s || '0';
  };
  const comb = (a, p, b, q) => p.map((x, i) => LK.F.add(LK.F.mul(a, x), LK.F.mul(b, q[i])).n);
  const igual = (u, w) => u.every((x, i) => x === w[i]);
  // Recta P0 + t·d recortada al cuadro (Liang-Barsky), o null.
  const recorta = (P, p0, d) => {
    let t0 = -1e9, t1 = 1e9;
    for (const [q, dd, lo, hi] of [[p0[0], d[0], P.x0, P.x1], [p0[1], d[1], P.y0, P.y1]]) {
      if (Math.abs(dd) < 1e-12) { if (q < lo || q > hi) return null; continue; }
      let a = (lo - q) / dd, b = (hi - q) / dd; if (a > b) [a, b] = [b, a];
      t0 = Math.max(t0, a); t1 = Math.min(t1, b);
    }
    return t0 < t1 ? [[p0[0] + t0 * d[0], p0[1] + t0 * d[1]], [p0[0] + t1 * d[0], p0[1] + t1 * d[1]]] : null;
  };

  // --------------------------------------------------------- b como combinación de dos polinomios: c₁p₁ + c₂p₂ = b
  // Dos perillas, una por peso; la curva de la mezcla se mueve en vivo y al comprobar aparece b.  v { c1, c2 }
  //   params { p1, p2, b, ini, ok }
  const PC = caja(-2, 3, -6, 8, 30, 18, 56, 12);
  const pesos = p => { for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) if (igual(comb(a, p.p1, b, p.p2), p.b)) return { c1: a, c2: b }; return null; };
  XG.figura('le-combina-curvas', {
    ini: p => ({ c1: p.ini[0], c2: p.ini[1] }),
    manijas: () => [{ k: 'c1', min: -4, max: 4, paso: 1, et: 'c₁, el peso de p₁' }, { k: 'c2', min: -4, max: 4, paso: 1, et: 'c₂, el peso de p₂' }],
    ok: (v, p) => igual(comb(v.c1, p.p1, v.c2, p.p2), p.b),
    sol: p => pesos(p),
    texto: p => { const s = pesos(p); return `$c_1 = ${s.c1}$, $c_2 = ${s.c2}$`; },
    alto: () => 286,
    dib(v, K, p, f) {
      const m = comb(v.c1, p.p1, v.c2, p.p2), bien = igual(m, p.b);
      let h = cuadro(K, PC) + curva(K, PC, ev(p.p1), 'lg') + curva(K, PC, ev(p.p2), 'lo') + curva(K, PC, ev(m), 'la gr')
        + K.t(8, 12, `p₁ = ${ptxt(p.p1)}`, 's tg', 'start') + K.t(332, 12, `p₂ = ${ptxt(p.p2)}`, 's to', 'end')
        + K.t(8, 200, `c₁p₁ + c₂p₂ = ${ptxt(m)}`, 's ta', 'start');
      return h + K.f(f, curva(K, PC, ev(p.b), 'lf gr d') + K.t(332, 200, `b = ${ptxt(p.b)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${v.c1}\\,p_1 + (${v.c2})\\,p_2 = ${ptxt(comb(v.c1, p.p1, v.c2, p.p2), true)}$`,
    aviso(v, p) {
      const s = pesos(p);
      if (v.c1 === -s.c1 && v.c2 === -s.c2) return 'Tienes los dos pesos con el signo cambiado: esa mezcla da −b.';
      if (v.c1 === s.c1) return 'El peso de p₁ ya sirve; ajusta el de p₂ mirando un coeficiente que solo tenga p₂.';
      if (v.c2 === s.c2) return 'El peso de p₂ ya sirve; ajusta el de p₁ mirando un coeficiente que solo tenga p₁.';
      return 'La mezcla todavía no es b. Iguala coeficiente a coeficiente: cada potencia de x da una ecuación.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- ¿b está en el plano gen{u, v}? se ajusta su altura
  // u y v barren un plano por el origen; b = (b₁, b₂, z) y se elige z.  v { z }   params { u, v, b2: [b₁, b₂], ini, ok }
  const C3 = LK.p3({ cx: 170, cy: 108, u: 19, az: 35, el: 20 });
  const ab = p => { const M = LK.inv([[p.u[0], p.v[0]], [p.u[1], p.v[1]]]), [a, b] = LK.av(M, p.b2); return [a, b]; };
  const zSol = p => { const [a, b] = ab(p); return LK.F.add(LK.F.mul(a, p.u[2]), LK.F.mul(b, p.v[2])).n; };
  XG.figura('le-altura-en-plano', {
    ini: p => ({ z: p.ini }),
    manijas: () => [{ k: 'z', min: -6, max: 6, paso: 1, et: 'z, la tercera componente de b' }],
    ok: (v, p) => v.z === zSol(p),
    sol: p => ({ z: zSol(p) }),
    texto: p => `$z = ${zSol(p)}$`,
    alto: () => 250,
    dib(v, K, p, f) {
      const [a, b] = ab(p).map(LK.F.val), bb = [...p.b2, v.z], O = C3.P([0, 0, 0]), B = C3.P(bb), pie = [...p.b2, zSol(p)], Pp = C3.P(pie), bien = v.z === zSol(p);
      const au = p.u.map(x => x * a), U = C3.P(p.u), V = C3.P(p.v), AU = C3.P(au);
      let h = LK.ejes3(K, C3, 3.4) + LK.plano3(K, C3, p.u, p.v, [0, 0, 0], 'fa', 2.4)
        + LK.flecha(K, ...O, ...U, 'lg', 'u') + LK.flecha(K, ...O, ...V, 'lo', 'v') + LK.flecha(K, ...O, ...B, 'la gr', 'b')
        + K.t(8, 16, `u = (${p.u.map(sg).join(', ')})`, 's tg', 'start') + K.t(8, 34, `v = (${p.v.map(sg).join(', ')})`, 's to', 'start')
        + K.t(332, 16, `b = (${bb.map(sg).join(', ')})`, 's ta', 'end');
      return h + K.f(f, LK.flecha(K, ...O, ...AU, 'lg d') + LK.flecha(K, ...AU, ...Pp, 'lo d') + K.c(...Pp, 5, 'fo') + K.l(...B, ...Pp, 'lf d')
        + K.t(332, 34, `${LK.ftxt(ab(p)[0])}u + ${LK.ftxt(ab(p)[1])}v = (${pie.map(sg).join(', ')})`, 's to', 'end')
        + K.t(332, 52, bien ? 'b está en el plano ✓' : 'b se sale del plano ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$\\mathbf{b} = (\\ldots, ${v.z})$`,
    aviso: (v, p) => `Con z = ${sg(v.z)} b se sale del plano. Halla primero los pesos de u y v con las dos primeras componentes.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- pesos de tres matrices: T = a·E₁ + b·E₂ + c·E₃
  // Se arrastra a cada hueco el peso de su matriz.  params { E: [E₁, E₂, E₃], T, metas, fichas, mira, trampas, ok }
  const SX = [28, 140, 252];
  const sumaM = (E, k) => E[0].map((r, i) => r.map((_, j) => E.reduce((s, M, n) => LK.F.add(s, LK.F.mul(k[n], M[i][j])), LK.F(0)).n));
  XG.rotula('le-pesos-matrices', {
    slots: () => SX.map(x => ({ x, y: 128, w: 40, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 216,
    texto: p => `$a = ${p.metas[0]}$, $b = ${p.metas[1]}$, $c = ${p.metas[2]}$`.replace(/−/g, '-'),
    fondo: (K, p, f) => {
      let h = K.t(118, 52, 'T =', 'tm', 'end') + LK.mat(K, 126, 20, p.T, { w: 26 });
      SX.forEach((x, n) => { h += K.t(x, 100, 'abc'[n], 's tm') + LK.mat(K, x + 24, 102, p.E[n], { w: 22 }) + K.t(x + 53, 172, `E${'₁₂₃'[n]}`, 's tm') + (n < 2 ? K.t(x + 106, 134, '+', 'tm') : ''); });
      const k = p.metas.map(m => +m.replace('−', '-')), R = sumaM(p.E, k);
      return h + K.f(f, K.t(170, 202, `${k[0]}E₁ + (${sg(k[1])})E₂ + (${sg(k[2])})E₃ = [${R.map(r => r.map(sg).join(' ')).join(' ; ')}]`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------- ¿qué generan? una recta, un plano o todo ℝ³
  // Cada renglón: unos vectores de ℝ³; se arrastra lo que generan. Al comprobar sale el rango y el dibujo de lo generado.
  //   params { filas: [[vectores]], metas, fichas, mira, ok }
  const yG = i => 52 + i * 58;
  const MC = (cx, cy) => LK.p3({ cx, cy, u: 7, az: 35, el: 22 });
  const forma = (K, vs, cx, cy) => {
    const C = MC(cx, cy), r = LK.rango(vs), O = C.P([0, 0, 0]);
    let h = LK.ejes3(K, C, 2.6).replace(/<text[^>]*>[^<]*<\/text>/g, '');
    if (r === 1) { const d = vs.find(w => w.some(x => x)), k = 2.4 / Math.hypot(...d); h += LK.recta3(K, C, [0, 0, 0], d, -k, k, 'la gr'); }
    if (r === 2) { const [a, b] = LK.rref(LK.T(vs)).piv.map(j => vs[j]), ka = 2 / Math.hypot(...a), kb = 2 / Math.hypot(...b); h += LK.plano3(K, C, a.map(x => x * ka), b.map(x => x * kb), [0, 0, 0], 'fa', 1); }
    if (r === 3) h += K.c(cx, cy, 15, 'fa');
    return h + K.c(...O, 2.5, 'fk');
  };
  XG.rotula('le-que-genera', {
    slots: p => p.filas.map((_, i) => ({ x: 280, y: yG(i), w: 100, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '),
    alto: p => yG(p.filas.length - 1) + 36,
    fondo: (K, p, f) => K.t(8, 16, 'Vectores de ℝ³: ¿qué generan?', 's tm', 'start') + p.filas.map((vs, i) => {
      const y = yG(i), t = vs.map(w => `(${w.map(sg).join(', ')})`), r = LK.rango(vs);
      return (i ? K.l(8, y - 29, 332, y - 29, 'ls') : '') + K.t(8, y - 4, t.slice(0, 2).join(', ') + (t.length > 2 ? ',' : ''), 's', 'start') + (t[2] ? K.t(8, y + 13, t[2], 's', 'start') : '')
        + K.f(f, (t[2] ? K.t(96, y + 13, `rango ${r}`, 's to', 'start') : K.t(8, y + 13, `rango ${r}`, 's to', 'start')) + forma(K, vs, 204, y));
    }).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------- el coeficiente que falta para que p esté en el generado
  // p tiene un coeficiente desconocido (el de la posición k); se elige con la regla.  v { a }
  //   params { g1, g2, p: [.., null, ..], k, ini, ok }
  const PF = caja(-2, 2, -6, 10, 46, 16, 62, 11);
  const faltante = p => {
    const kn = [0, 1, 2].filter(i => i !== p.k), M = LK.inv(kn.map(i => [p.g1[i], p.g2[i]])), [a, b] = LK.av(M, kn.map(i => p.p[i]));
    return { a, b, x: LK.F.add(LK.F.mul(a, p.g1[p.k]), LK.F.mul(b, p.g2[p.k])).n };
  };
  const conA = (p, a) => p.p.map((c, i) => (i === p.k ? a : c));
  XG.figura('le-coef-faltante', {
    ini: p => ({ a: p.ini }),
    manijas: () => [{ k: 'a', min: -6, max: 8, paso: 1, et: 'a, el coeficiente que falta' }],
    ok: (v, p) => v.a === faltante(p).x,
    sol: p => ({ a: faltante(p).x }),
    texto: p => `$a = ${faltante(p).x}$`,
    alto: () => 250,
    dib(v, K, p, f) {
      const q = conA(p, v.a), s = faltante(p), bien = v.a === s.x, c = comb(s.a, p.g1, s.b, p.g2);
      let h = cuadro(K, PF) + curva(K, PF, ev(p.g1), 'lg') + curva(K, PF, ev(p.g2), 'lo') + curva(K, PF, ev(q), 'la gr')
        + K.t(8, 12, `g₁ = ${ptxt(p.g1)}`, 's tg', 'start') + K.t(332, 12, `g₂ = ${ptxt(p.g2)}`, 's to', 'end') + K.t(8, 200, `p = ${ptxt(q)}`, 's ta', 'start');
      return h + K.f(f, curva(K, PF, ev(c), 'lf d') + K.t(332, 200, `${LK.ftxt(s.a)}g₁ + ${LK.ftxt(s.b)}g₂ = ${ptxt(c)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$p = ${ptxt(conA(p, v.a), true)}$`,
    aviso: v => `Con a = ${sg(v.a)} ninguna mezcla de g₁ y g₂ da p. Usa los dos coeficientes que ya conoces para hallar los pesos.`,
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------- dos vectores que generan una recta en vez de todo el plano
  // u fijo; v = (vx, k) con k en una perilla sobre la figura. La rejilla de combinaciones colapsa cuando v ∥ u.  v { k }
  //   params { u, vx, ini, ok }
  const PG = LK.plano({ x0: -6, x1: 6, y0: -5, y1: 5 }, 170, 124, 20);
  const kPar = p => LK.F.div(p.vx * p.u[1], p.u[0]).n;
  XG.figura('le-colapsa-recta', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: -5, max: 5, paso: 1, rot: () => 'v', en: v => [PG.X(p.vx), PG.Y(v.k)], de: (x, y) => (PG.oy - y) / PG.u }],
    ok: (v, p) => v.k === kPar(p),
    sol: p => ({ k: kPar(p) }),
    texto: p => `$\\mathbf{v} = (${p.vx}, ${kPar(p)})$`,
    alto: () => 240, pie: 'Arrastra la punta de v hacia arriba o hacia abajo.',
    dib(v, K, p, f) {
      const w = [p.vx, v.k], O = [PG.X(0), PG.Y(0)], par = LK.F.cero(LK.det([p.u, w]));
      let h = LK.rejilla(K, PG, { sin: true }), g = '';
      for (let i = -6; i <= 6; i++) {
        const a = recorta(PG, [i * p.u[0], i * p.u[1]], w), b = recorta(PG, [i * w[0], i * w[1]], p.u);
        if (a) g += K.l(PG.X(a[0][0]), PG.Y(a[0][1]), PG.X(a[1][0]), PG.Y(a[1][1]), 'lg');
        if (b && (w[0] || w[1])) g += K.l(PG.X(b[0][0]), PG.Y(b[0][1]), PG.X(b[1][0]), PG.Y(b[1][1]), 'lo');
      }
      h += `<g opacity="0.45">${g}</g>` + LK.flecha(K, ...O, PG.X(p.u[0]), PG.Y(p.u[1]), 'lg gr', 'u') + LK.flecha(K, ...O, PG.X(w[0]), PG.Y(w[1]), 'lo gr')
        + K.t(8, 16, `u = (${p.u.map(sg).join(', ')})`, 's tg', 'start') + K.t(332, 16, `v = (${sg(w[0])}, ${sg(w[1])})`, 's to', 'end');
      return h + K.f(f, K.t(170, 236, par ? 'gen{u, v} es solo una recta' : 'gen{u, v} es todo el plano', `s ${par ? 'to' : 'tf'}`)
        + K.t(332, 34, `det[u v] = ${LK.ftxt(LK.det([p.u, w]))}`, `s ${par ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\det\\begin{bmatrix} ${p.u[0]} & ${p.vx} \\\\ ${p.u[1]} & ${v.k} \\end{bmatrix} = ${LK.ftex(LK.det([p.u, [p.vx, v.k]]))}$`,
    aviso: () => 'Con ese v las combinaciones llenan todo el plano: para quedarse en una recta, v tiene que ir en la misma dirección que u.',
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------- en movimiento: un brazo que avanza a·u y luego k·v hasta el blanco
  //   tiro { q, u, v, a, b: blanco, r }
  const PB = caja(-4, 8, -4, 6, 38, 14, 22, 15.5);
  XG.tiros('le-brazo-pasos', {
    perilla: () => ({ et: 'pasos de v', min: 0, max: 6, cara: v => v, lee: v => `${v} pasos de v` }),
    meta: t => t.r, alto: 190, ms: 1700, pie: 'Fija cuántos pasos de v y suelta el brazo.',
    dib(t, v, K, p, f) {
      const O = [PB.X(0), PB.Y(0)], A = t.u.map(x => x * t.a);
      let h = cuadro(K, PB) + K.c(PB.X(t.b[0]), PB.Y(t.b[1]), 8, 'fo') + K.t(PB.X(t.b[0]) + 11, PB.Y(t.b[1]) + 4, 'blanco', 's to', 'start')
        + LK.flecha(K, ...O, PB.X(t.u[0]), PB.Y(t.u[1]), 'lg', 'u') + LK.flecha(K, ...O, PB.X(t.v[0]), PB.Y(t.v[1]), 'lo', 'v')
        + K.t(8, 186, `${t.a} ${t.a === 1 ? 'paso' : 'pasos'} de u, ya fijos`, 's tg', 'start');
      if (v == null) return h;
      const f1 = Math.min(1, f * 2), f2 = Math.max(0, f * 2 - 1), P1 = A.map(x => x * f1), P2 = [A[0] + t.v[0] * v * f2, A[1] + t.v[1] * v * f2];
      const cl = q => [Math.max(-4, Math.min(8, q[0])), Math.max(-4, Math.min(6, q[1]))], c1 = cl(P1), c2 = cl(P2), bien = v === t.r;
      return h + K.l(...O, PB.X(c1[0]), PB.Y(c1[1]), 'lg gr') + (f2 > 0 ? K.l(PB.X(c1[0]), PB.Y(c1[1]), PB.X(c2[0]), PB.Y(c2[1]), 'lo gr') : '')
        + K.c(PB.X(c2[0]), PB.Y(c2[1]), 6, f >= 1 ? (bien ? 'fo' : 'ff') : 'fA');
    },
    falla: (t, v) => { const e = [t.a * t.u[0] + v * t.v[0], t.a * t.u[1] + v * t.v[1]]; return `Con ${v} pasos de v el brazo queda en (${sg(e[0])}, ${sg(e[1])}), no en el blanco.`; },
    cuenta: t => `$${t.a}(${t.u.join(', ')}) + ${t.r}(${t.v.join(', ')}) = (${t.b.join(', ')})$`,
  });
})();
