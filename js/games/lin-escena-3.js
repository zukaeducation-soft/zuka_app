// Álgebra Lineal · juegos de la lección lin-3 «Ortogonalidad y proyección» (spec 2026-12-07-curso-algebra-lineal).
// Ortogonales si el producto punto es cero; la proyección es la sombra perpendicular y deja una componente ortogonal; un plano se
// describe con su normal, la distancia a un plano sale de la normal y el producto cruz da un vector perpendicular a dos. Armazones
// de figura-kit.js dibujados con el kit LK (js/games/lin-kit.js) y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const sg = LK.menos;
  const tup = v => `(${v.map(x => LK.ftxt(x)).join(', ')})`;
  const tupT = v => `(${v.map(x => LK.ftex(x)).join(', ')})`;
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const n2 = a => dot(a, a);
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const resta = (a, b) => a.map((x, i) => x - b[i]);
  const mas = (a, b) => a.map((x, i) => x + b[i]);
  const por = (c, a) => a.map(x => c * x);
  // Escuadra del ángulo recto en el vértice V (px) entre las direcciones a y b (px), de lado s.
  const escuadra = (K, V, a, b, s = 9) => {
    const na = Math.hypot(...a) || 1, nb = Math.hypot(...b) || 1, A = [a[0] / na * s, a[1] / na * s], B = [b[0] / nb * s, b[1] / nb * s];
    return K.pl([[V[0] + A[0], V[1] + A[1]], [V[0] + A[0] + B[0], V[1] + A[1] + B[1]], [V[0] + B[0], V[1] + B[1]]], 'lm');
  };
  const ecPlano = (n, d) => {
    let s = '';
    n.forEach((a, i) => { if (!a) return; const t = `${Math.abs(a) === 1 ? '' : Math.abs(a)}${'xyz'[i]}`; s += s ? `${a < 0 ? ' − ' : ' + '}${t}` : `${a < 0 ? '−' : ''}${t}`; });
    return `${s} = ${sg(d)}`;
  };
  // Dos direcciones dentro del plano de normal n (para dibujarlo), de largo 1.
  const base = n => {
    const e = Math.abs(n[2]) < 0.9 * Math.sqrt(n2(n)) ? [0, 0, 1] : [1, 0, 0], a = cruz(n, e), b = cruz(n, a), u = x => por(1 / Math.sqrt(n2(x)), x);
    return [u(a), u(b)];
  };

  // ------------------------------------------------------------------------- ortogonales: la viga perpendicular
  // Se arrastra la punta de w hasta que u·w = 0 (sin que w sea el vector cero).  v { x, y }   params { u, sol, ini, ok }
  const PO = LK.plano({ x0: -7, x1: 7, y0: -6, y1: 6 }, 170, 120, 17);
  XG.figura('lv-gira-ortogonal', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-6, -6], max: [6, 6], paso: 1, en: v => [PO.X(v.x), PO.Y(v.y)], de: (x, y) => [(x - PO.ox) / PO.u, (PO.oy - y) / PO.u] }],
    ok: (v, p) => (v.x || v.y) && dot(p.u, [v.x, v.y]) === 0,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{w} = ${tupT(p.sol)}$ (o un múltiplo distinto de cero): $\\mathbf{u} \\cdot \\mathbf{w} = 0$`,
    alto: () => 240, pie: 'Arrastra la punta de la viga w.',
    dib(v, K, p, f) {
      const w = [v.x, v.y], d = dot(p.u, w), ok = (v.x || v.y) && d === 0;
      let h = LK.rejilla(K, PO) + K.l(PO.X(-6 * p.u[0] / 3), PO.Y(-6 * p.u[1] / 3), PO.X(6 * p.u[0] / 3), PO.Y(6 * p.u[1] / 3), 'lg d');
      h += fl(K, PO, [0, 0], p.u, 'lg gr', 'u') + fl(K, PO, [0, 0], w, 'la gr', 'w');
      return h + K.f(f, (ok ? escuadra(K, [PO.X(0), PO.Y(0)], [p.u[0], -p.u[1]], [w[0], -w[1]], 11) : '') + K.r(214, 4, 122, 26, 'fc', 6)
        + K.t(330, 22, `u·w = ${sg(d)} ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\mathbf{u} \\cdot \\mathbf{w} = ${p.u[0]} \\cdot ${v.x < 0 ? `(${v.x})` : v.x} + ${p.u[1] < 0 ? `(${p.u[1]})` : p.u[1]} \\cdot ${v.y < 0 ? `(${v.y})` : v.y} = ${dot(p.u, [v.x, v.y])}$`,
    aviso(v, p) {
      if (!v.x && !v.y) return 'El vector cero es ortogonal a todo, pero no es una viga: elige un w que tenga largo.';
      const d = dot(p.u, [v.x, v.y]);
      return d > 0 ? `u·w = ${d}: es positivo, así que el ángulo todavía es agudo. Ábrelo.` : `u·w = ${sg(d)}: es negativo, así que el ángulo es obtuso. Ciérralo.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- proyección: la sombra perpendicular sobre v
  // Se desliza el pie S = t·v por la recta de v hasta que u − S quede perpendicular a v.  v { t }
  //   params { u, v, tmin, tmax, ini, ok }   (t va de medio en medio)
  const PS = LK.plano({ x0: -3, x1: 9, y0: -2, y1: 8 }, 98, 206, 24);
  const tSol = p => LK.F.div(LK.dot(p.u, p.v), LK.dot(p.v, p.v));
  XG.figura('lv-sombra-proyeccion', {
    ini: p => ({ t: p.ini }),
    manijas: p => [{ k: 't', min: p.tmin, max: p.tmax, paso: 0.5, rot: v => LK.ftxt(LK.F(v.t)), en: v => [PS.X(v.t * p.v[0]), PS.Y(v.t * p.v[1])],
      de: (x, y) => ((x - PS.ox) / PS.u * p.v[0] + (PS.oy - y) / PS.u * p.v[1]) / n2(p.v) }],
    ok: (v, p) => LK.F.eq(LK.F(v.t), tSol(p)),
    sol: p => ({ t: LK.F.val(tSol(p)) }),
    texto: p => { const t = tSol(p); return `$\\operatorname{proy}_{\\mathbf{v}}\\mathbf{u} = \\tfrac{${dot(p.u, p.v)}}{${n2(p.v)}}\\,\\mathbf{v} = ${tupT(p.v.map(x => LK.F.mul(t, x)))}$`; },
    alto: () => 262, pie: 'Desliza el pie de la sombra por la recta de v.',
    dib(v, K, p, f) {
      const S = por(v.t, p.v), t = LK.F.val(tSol(p)), Q = por(t, p.v), ok = LK.F.eq(LK.F(v.t), tSol(p));
      let h = LK.rejilla(K, PS) + K.l(PS.X(-1.5 * p.v[0]), PS.Y(-1.5 * p.v[1]), PS.X(8.5 / Math.max(1, Math.abs(p.v[0])) * p.v[0]), PS.Y(8.5 / Math.max(1, Math.abs(p.v[0])) * p.v[1]), 'lm d');
      h += fl(K, PS, [0, 0], p.v, 'lg gr', 'v') + fl(K, PS, [0, 0], p.u, 'la gr', 'u') + K.l(PS.X(p.u[0]), PS.Y(p.u[1]), PS.X(S[0]), PS.Y(S[1]), 'lm d');
      return h + K.f(f, fl(K, PS, [0, 0], Q, 'lo gr', 'proy', { lado: -1 }) + K.l(PS.X(p.u[0]), PS.Y(p.u[1]), PS.X(Q[0]), PS.Y(Q[1]), 'lf gr')
        + escuadra(K, [PS.X(Q[0]), PS.Y(Q[1])], [p.v[0], -p.v[1]], [p.u[0] - Q[0], -(p.u[1] - Q[1])])
        + K.r(180, 230, 156, 26, 'fc', 6) + K.t(330, 248, `u·v / v·v = ${dot(p.u, p.v)}/${n2(p.v)} ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const S = por(v.t, p.v), z = resta(p.u, S); return `$(\\mathbf{u} - t\\mathbf{v}) \\cdot \\mathbf{v} = ${tupT(z.map(x => LK.F(x)))} \\cdot ${tupT(p.v)} = ${LK.ftex(LK.F(dot(z, p.v)))}$`; },
    aviso(v, p) {
      if (v.t * p.v[0] === p.u[0]) return 'Dejaste caer la sombra en vertical, justo debajo de la punta de u. La proyección cae perpendicular a v, no al suelo.';
      const z = dot(resta(p.u, por(v.t, p.v)), p.v);
      return `Con t = ${LK.ftxt(LK.F(v.t))}, el segmento de la punta de u al pie no es perpendicular a v: (u − t·v)·v = ${LK.ftxt(LK.F(z))}, y debe dar 0.`;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------- descomponer: u = proyección + componente ortogonal
  // Se arrastran las componentes de p = proy_v u y de z = u − p.   params { u, v, metas: [p1, p2, z1, z2], fichas, mira, trampas, ok }
  const CO = { ox: 22, oy: 184, s: 18 };
  XG.rotula('lv-componente-ortogonal', {
    slots: () => [[258, 62], [310, 62], [258, 150], [310, 150]].map(([x, y]) => ({ x, y, w: 46, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 206,
    texto: p => { const t = tSol(p), P = p.v.map(x => LK.F.mul(t, x)); return `$\\mathbf{p} = ${tupT(P)}$, $\\mathbf{z} = ${tupT(p.u.map((x, i) => LK.F.sub(x, P[i])))}$`; },
    fondo(K, p, f) {
      const X = x => CO.ox + x * CO.s, Y = y => CO.oy - y * CO.s, t = LK.F.val(tSol(p)), P = por(t, p.v);
      let h = K.l(X(0), Y(0), X(9), Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(9.5), 'lm') + K.l(X(0), Y(0), X(4.6 * p.v[0]), Y(4.6 * p.v[1]), 'lm d');
      h += LK.flecha(K, X(0), Y(0), X(p.v[0]), Y(p.v[1]), 'lg gr', 'v') + LK.flecha(K, X(0), Y(0), X(p.u[0]), Y(p.u[1]), 'la gr', 'u');
      h += K.t(232, 67, 'p = (', 'to', 'end') + K.t(282, 67, ',', 'tm') + K.t(336, 67, ')', 'to', 'end');
      h += K.t(232, 155, 'z = (', 'tf', 'end') + K.t(282, 155, ',', 'tm') + K.t(336, 155, ')', 'tf', 'end');
      h += K.t(334, 26, 'p, a lo largo de v', 's to', 'end') + K.t(334, 114, 'z, perpendicular a v', 's tf', 'end');
      return h + K.f(f, LK.flecha(K, X(0), Y(0), X(P[0]), Y(P[1]), 'lo gr', 'p') + LK.flecha(K, X(P[0]), Y(P[1]), X(p.u[0]), Y(p.u[1]), 'lf gr', 'z')
        + escuadra(K, [X(P[0]), Y(P[1])], [-p.v[0], p.v[1]], [p.u[0] - P[0], -(p.u[1] - P[1])]));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k]?.[0] !== m); return p.trampas?.[`${i}:${q[i]?.[0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- el plano por su normal: el poste toca el techo
  // Un techo plano pasa por P con normal n; un poste vertical sale de (a, b, 0). Se sube el punto Q = (a, b, z) hasta el techo.
  //   v { z }   params { P, n, ab: [a, b], zmax, u (escala, 26), ini, ok }
  const camT = p => LK.p3({ cx: p.cx || 150, cy: 192, u: p.u || 26, az: 35, el: 22 });
  XG.figura('lv-poste-techo', {
    ini: p => ({ z: p.ini }),
    manijas: p => { const C = camT(p), y0 = C.P([...p.ab, 0])[1], k = C.u * Math.cos(C.el * Math.PI / 180);
      return [{ k: 'z', min: 0, max: p.zmax || 6, paso: 1, rot: () => 'Q', en: v => C.P([...p.ab, v.z]), de: (x, y) => (y0 - y) / k }]; },
    ok: (v, p) => dot(p.n, resta([...p.ab, v.z], p.P)) === 0,
    sol: p => ({ z: p.P[2] - (p.n[0] * (p.ab[0] - p.P[0]) + p.n[1] * (p.ab[1] - p.P[1])) / p.n[2] }),
    texto: p => { const z = GAMES['lv-poste-techo'].solve(p).z; return `$z = ${z}$: $\\mathbf{n} \\cdot (Q - P) = ${tupT(p.n)} \\cdot ${tupT(resta([...p.ab, z], p.P))} = 0$`; },
    alto: () => 250, pie: 'Sube o baja el punto Q por el poste.',
    dib(v, K, p, f) {
      const C = camT(p), [a, b] = base(p.n), Q = [...p.ab, v.z], val = dot(p.n, resta(Q, p.P)), ok = val === 0;
      const q = s => C.P(s), pP = q(p.P), pQ = q(Q), b0 = q([...p.ab, 0]), b1 = q([...p.ab, p.zmax || 6]);
      let h = LK.ejes3(K, C, 4) + LK.plano3(K, C, por(2.4, a), por(2.4, b), p.P, 'fa', 1) + K.l(b0[0], b0[1], b1[0], b1[1], 'lm d') + K.c(b0[0], b0[1], 3, 'fk');
      h += K.c(pP[0], pP[1], 4, 'fk') + K.t(pP[0] - 8, pP[1] - 6, 'P', 's', 'end') + K.l(pP[0], pP[1], pQ[0], pQ[1], 'lm') + K.t(8, 16, `techo: ${ecPlano(p.n, dot(p.n, p.P))}`, 'ta', 'start');
      return h + K.f(f, LK.flecha3(K, C, p.P, mas(p.P, por(0.45, p.n)), 'lo gr', 'n') + K.r(186, 222, 150, 24, 'fc', 6)
        + K.t(330, 239, `n·(Q − P) = ${sg(val)} ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\mathbf{n} \\cdot (Q - P) = ${tupT(p.n)} \\cdot ${tupT(resta([...p.ab, v.z], p.P))} = ${dot(p.n, resta([...p.ab, v.z], p.P))}$`,
    aviso(v, p) {
      const val = dot(p.n, resta([...p.ab, v.z], p.P));
      return val > 0 ? `n·(Q − P) = ${val}: positivo, Q quedó por encima del techo (del lado hacia donde apunta n).` : `n·(Q − P) = ${sg(val)}: negativo, Q quedó por debajo del techo.`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------------- distancia de un punto a un plano
  // Se arrastran |n·Q − d|, ‖n‖ y la distancia |n·Q − d| / ‖n‖.   params { n, d, Q, metas, fichas, mira, trampas, ok }
  const camD = LK.p3({ cx: 92, cy: 132, u: 17, az: 35, el: 22 });
  XG.rotula('lv-distancia-plano', {
    slots: () => [52, 116, 180].map(y => ({ x: 292, y, w: 74, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => { const a = Math.abs(dot(p.n, p.Q) - p.d), N = Math.sqrt(n2(p.n)); return `$\\tfrac{|${dot(p.n, p.Q)} - ${p.d}|}{${N}} = ${LK.ftex(LK.F(a, N))}$`; },
    fondo(K, p, f) {
      const C = camD, [a, b] = base(p.n), N = Math.sqrt(n2(p.n)), k = (dot(p.n, p.Q) - p.d) / n2(p.n), H = resta(p.Q, por(k, p.n)), O = por(p.d / n2(p.n), p.n);
      const q = C.P(p.Q), hh = C.P(H);
      let h = LK.ejes3(K, C, 3.2) + LK.plano3(K, C, por(3, a), por(3, b), O, 'fa', 1) + K.c(q[0], q[1], 4, 'fF') + K.t(q[0] + 7, q[1] - 6, 'Q', 's tf', 'start');
      h += K.t(8, 16, ecPlano(p.n, p.d), 'ta', 'start') + K.t(8, 34, `Q = ${tup(p.Q)}`, 's tf', 'start');
      h += K.t(250, 57, '|n·Q − d| =', 's', 'end') + K.t(250, 121, '‖n‖ =', 's', 'end') + K.t(250, 185, 'distancia =', 's', 'end');
      return h + K.f(f, K.l(q[0], q[1], hh[0], hh[1], 'lf gr d') + K.c(hh[0], hh[1], 3, 'fk') + K.t(8, 206, `d = ${LK.ftxt(LK.F(Math.abs(dot(p.n, p.Q) - p.d), N))}`, 's tf', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k]?.[0] !== m); return p.trampas?.[`${i}:${q[i]?.[0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- producto cruz: un vector perpendicular a los dos
  // Se arrastran las tres componentes de u × v.   params { u, v, metas, fichas, mira, trampas, ok }
  const camX = LK.p3({ cx: 262, cy: 72, u: 15, az: 35, el: 22 });
  XG.rotula('lv-cruz-componentes', {
    slots: () => [96, 170, 244].map(x => ({ x, y: 132, w: 56, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 212,
    texto: p => `$\\mathbf{u} \\times \\mathbf{v} = ${tupT(cruz(p.u, p.v))}$`,
    fondo(K, p, f) {
      const c = cruz(p.u, p.v), C = camX;
      let h = LK.mat(K, 34, 12, [['i', 'j', 'k'], p.u, p.v], { cls: i => (i === 0 ? 'tm' : i === 1 ? 'ta' : 'tg') }) + K.t(24, 59, 'u', 's ta', 'end') + K.t(24, 81, 'v', 's tg', 'end');
      h += K.t(66, 137, 'u × v = (', 'tm', 'end') + K.t(133, 137, ',', 'tm') + K.t(207, 137, ',', 'tm') + K.t(276, 137, ')', 'tm', 'start');
      h += LK.ejes3(K, C, 3) + LK.flecha3(K, C, [0, 0, 0], p.u, 'la gr', 'u') + LK.flecha3(K, C, [0, 0, 0], p.v, 'lg gr', 'v');
      const N = Math.sqrt(n2(c)), cc = por(2.6 / N, c);
      return h + K.f(f, K.p([C.P([0, 0, 0]), C.P(p.u), C.P(mas(p.u, p.v)), C.P(p.v)], 'fa') + LK.flecha3(K, C, [0, 0, 0], cc, 'lo gr', 'u×v')
        + K.t(170, 182, `u·(u × v) = ${dot(p.u, c)}   v·(u × v) = ${dot(p.v, c)}`, 's to') + K.t(170, 202, `área del paralelogramo = ‖u × v‖ = √${n2(c)}`, 's to'));
    },
    aviso(q, p) {
      const c = cruz(p.u, p.v), puso = q.map(l => l[0]);
      if (puso.every((x, i) => x === sg(-c[i]))) return 'Ese es v × u: cambiar el orden cambia el signo de todo el vector.';
      const i = p.metas.findIndex((m, k) => puso[k] !== m);
      return p.trampas?.[`${i}:${puso[i]}`] || p.mira[i];
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------- en movimiento: un dron sube por una recta hasta tocar un plano
  // El dron sigue x = p + t·d; se fija t y al soltar vuela. Toca el techo si n·x = c.  tiro { q, p, d, n, c, r }
  const camR = LK.p3({ cx: 124, cy: 192, u: 22, az: 35, el: 22 });
  XG.tiros('lv-dron-plano', {
    perilla: () => ({ et: 'Tiempo de vuelo, t', min: 0, max: 6, cara: v => v, lee: v => `t = ${v}` }),
    meta: t => t.r, alto: 230, ms: 1700, pie: 'Fija t y suelta: el dron sube por la recta.',
    dib(t, v, K, p, f) {
      const C = camR, H = mas(t.p, por(t.r, t.d)), [a, b] = base(t.n);
      let h = LK.ejes3(K, C, 4) + LK.plano3(K, C, por(2.2, a), por(2.2, b), H, 'fa', 1) + LK.recta3(K, C, t.p, t.d, 0, 6.2, 'lm d');
      h += K.t(8, 16, `recta: ${tup(t.p)} + t·${tup(t.d)}`, 's tm', 'start') + K.t(8, 34, `techo: ${ecPlano(t.n, t.c)}`, 's ta', 'start');
      const s = v == null ? 0 : v * f, X = mas(t.p, por(s, t.d)), x = C.P(X), p0 = C.P(t.p);
      h += K.c(p0[0], p0[1], 3, 'fk');
      if (v != null) h += K.l(p0[0], p0[1], x[0], x[1], 'la gr');
      h += K.r(x[0] - 10, x[1] - 3, 20, 6, 'fk', 3) + K.l(x[0] - 13, x[1] - 7, x[0] - 4, x[1] - 7, 'lm gr') + K.l(x[0] + 4, x[1] - 7, x[0] + 13, x[1] - 7, 'lm gr');
      if (v == null) return h;
      const val = dot(t.n, mas(t.p, por(v, t.d))), ok = v === t.r;
      return h + K.f(f * 4 - 3, K.t(332, 220, `n·x = ${val} ${ok ? '✓ toca' : `✗ (pide ${t.c})`}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const X = mas(t.p, por(v, t.d)), val = dot(t.n, X); return `Con t = ${v} el dron queda en ${tup(X)}: n·x = ${val}, ${val > t.c ? 'atravesó' : 'no alcanza'} el techo (${t.c}).`; },
    cuenta: t => `$\\mathbf{n} \\cdot (\\mathbf{p} + t\\mathbf{d}) = ${dot(t.n, t.p)} + ${dot(t.n, t.d)}t = ${t.c} \\;\\Rightarrow\\; t = ${t.r}$`,
  });
})();
