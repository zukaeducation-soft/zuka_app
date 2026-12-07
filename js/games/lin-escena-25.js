// Álgebra Lineal · juegos de la lección lin-25 «Matriz estándar y geometría del plano» (spec 2026-12-07-curso-algebra-lineal).
// Las columnas de la matriz son T(e₁) y T(e₂); girar, reflejar, proyectar, estirar y cizallar son matrices, y componer es
// multiplicar (el orden importa). La rejilla entera se deforma con LK.malla. Armazones de figura-kit.js.
(() => {
  const sg = n => LK.menos(String(n));
  const vt = v => `(${v.map(sg).join(', ')})`;
  const vx = v => `(${v.join(', ')})`;
  const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const ap = (M, v) => LK.num(LK.av(M, v));
  const mx = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const asa = (P, kx, ky, mn, mx2, rot) => ({ k: [kx, ky], min: mn, max: mx2, paso: 1, rot, en: v => [P.X(v[kx]), P.Y(v[ky])], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] });
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const O = [0, 0];
  // La letra F (no tiene simetrías: se nota si quedó girada o reflejada), movida a `en`.
  const LETRA = [[0, 0], [0, 2], [1.2, 2], [1.2, 1.6], [0.4, 1.6], [0.4, 1.2], [1, 1.2], [1, 0.8], [0.4, 0.8], [0.4, 0]];
  const fig = (P, M, en = [0, 0]) => LETRA.map(([x, y]) => { const a = x + en[0], b = y + en[1]; return [P.X(M[0][0] * a + M[0][1] * b), P.Y(M[1][0] * a + M[1][1] * b)]; });
  const llena = (K, P, M, cls, en) => K.p(fig(P, M, en), cls);
  const borde = (K, P, M, cls, en) => { const q = fig(P, M, en); return K.pl([...q, q[0]], cls); };
  const I = [[1, 0], [0, 1]];
  const Mc = v => [[v.a, v.c], [v.b, v.d]];
  const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');

  // --------------------------------------------------------------- se arrastran T(e₁) y T(e₂) y el plano entero se deforma
  // Se busca la matriz de una transformación descrita con palabras; la F punteada es la meta.  v { a, b, c, d }
  //   params { M: la matriz pedida, que: texto, trampas: [[matriz, aviso]], ok }
  const PB = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 124, 22);
  XG.figura('lt-arrastra-base', {
    ini: () => ({ a: 1, b: 0, c: 0, d: 1 }),
    manijas: () => [asa(PB, 'a', 'b', [-2, -2], [2, 2], () => 'e₁'), asa(PB, 'c', 'd', [-2, -2], [2, 2], () => 'e₂')],
    ok: (v, p) => igual(Mc(v).flat(), p.M.flat()),
    sol: p => ({ a: p.M[0][0], b: p.M[1][0], c: p.M[0][1], d: p.M[1][1] }),
    texto: p => `$A = ${mx(p.M)}$`,
    alto: () => 240, pie: 'Arrastra las puntas de T(e₁) y T(e₂) hasta que la F caiga en la punteada.',
    dib(v, K, p, f) {
      const M = Mc(v), ok = igual(M.flat(), p.M.flat());
      let h = LK.rejilla(K, PB, { sin: true }) + caja('lta', PB, LK.malla(K, PB, M, { n: 9, sinBase: true, sinCuadro: true }) + llena(K, PB, M, 'fa'));
      h += borde(K, PB, p.M, 'lo d') + fl(K, PB, O, [v.a, v.b], 'lg') + fl(K, PB, O, [v.c, v.d], 'lo');
      h += K.r(6, 6, 96, 64, 'fc', 6) + LK.mat(K, 34, 12, M, { w: 26, h: 24, et: 'A =', col: j => (j ? 'fho' : 'fhg') });
      return h + K.t(332, 20, p.que, 's tm', 'end') + K.f(f, K.t(332, 230, ok ? 'la F cae justo en la meta' : 'la F no cae en la punteada', `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `Tu matriz: $${mx(Mc(v))}$ (columnas $T(\\mathbf{e}_1)$ y $T(\\mathbf{e}_2)$)`,
    aviso: (v, p) => {
      const M = Mc(v).flat();
      for (const [T, a] of p.trampas || []) if (igual(M, T.flat())) return a;
      if (igual([v.a, v.b], [p.M[0][0], p.M[1][0]])) return 'T(e₁) ya está bien; falta llevar T(e₂) a donde la transformación deja a e₂.';
      if (igual([v.c, v.d], [p.M[0][1], p.M[1][1]])) return 'T(e₂) ya está bien; falta llevar T(e₁) a donde la transformación deja a e₁.';
      return 'Piensa en el vector (1, 0) solo: ¿a dónde lo manda la transformación? Esa es la primera columna.';
    },
    bien: () => 'Las columnas de la matriz son las imágenes de e₁ y e₂: con ellas se mueve todo el plano.',
  });

  // ------------------------------------------------------------------ leer la matriz en la rejilla deformada
  // La rejilla deformada por M, con T(e₁) y T(e₂); se arrastran las cuatro entradas.  params { M, fichas, metas, trampas, mira, ok }
  const PL = LK.plano({ x0: -4, x1: 4, y0: -3, y1: 3 }, 104, 104, 22);
  XG.rotula('lt-lee-columnas', {
    slots: () => [{ x: 254, y: 84, w: 40, h: 38 }, { x: 300, y: 84, w: 40, h: 38 }, { x: 254, y: 130, w: 40, h: 38 }, { x: 300, y: 130, w: 40, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `$${mx(p.M)}$`, alto: () => 208,
    fondo: (K, p, f) => {
      const [[a, c], [b, d]] = p.M;
      let h = LK.rejilla(K, PL, { sin: true }) + caja('ltl', PL, LK.malla(K, PL, p.M, { n: 9, e1: ' ', e2: ' ' }))
        + K.t(Math.min(PL.X(a) + 6, 168), PL.Y(b) + (b > d ? -6 : 14), 'T(e₁)', 's tg', 'start') + K.t(Math.min(PL.X(c) + 6, 168), PL.Y(d) + (d >= b ? -6 : 14), 'T(e₂)', 's to', 'start');
      h += K.pl([[234, 60], [228, 60], [228, 154], [234, 154]], 'lk-cb') + K.pl([[320, 60], [326, 60], [326, 154], [320, 154]], 'lk-cb') + K.t(222, 112, 'A =', 'tm', 'end');
      h += K.t(254, 46, 'col 1', 's tg') + K.t(300, 46, 'col 2', 's to');
      return h + K.f(f, K.t(8, 188, `T(e₁) = ${vt([a, b])}`, 's tg', 'start') + K.t(8, 204, `T(e₂) = ${vt([c, d])}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ el espejo: se gira la recta hasta que el reflejo cuadre
  // Recta por el origen con ángulo θ; la F se refleja en ella. La meta es la F punteada.  v { th }   params { th, en, ok }
  const PE = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 102, 20);
  const COS = { 0: '1', 30: '√3/2', 60: '1/2', 90: '0', 120: '−1/2', 150: '−√3/2', 180: '−1', 210: '−√3/2', 240: '−1/2', 270: '0', 300: '1/2', 330: '√3/2' };
  const SEN = a => COS[(a + 270) % 360];
  const refl = th => { const t = 2 * th * Math.PI / 180; return [[Math.cos(t), Math.sin(t)], [Math.sin(t), -Math.cos(t)]]; };
  XG.figura('lt-espejo-recta', {
    ini: p => ({ th: p.th0 }),
    manijas: () => [{ k: 'th', min: 0, max: 165, paso: 15, et: 'θ, el ángulo del espejo (grados)' }],
    ok: (v, p) => v.th === p.th,
    sol: p => ({ th: p.th }),
    texto: p => `$\\theta = ${p.th}^\\circ$`,
    alto: () => 250,
    dib(v, K, p, f) {
      const th = Math.round(v.th / 15) * 15, R = refl(th), t = th * Math.PI / 180, d = [Math.cos(t) * 9, Math.sin(t) * 9];
      let h = LK.rejilla(K, PE, { sin: true }) + llena(K, PE, I, 'fg', p.en) + borde(K, PE, refl(p.th), 'lo d', p.en);
      h += caja('lte', PE, K.l(PE.X(-d[0]), PE.Y(-d[1]), PE.X(d[0]), PE.Y(d[1]), 'lm gr') + llena(K, PE, R, 'fa', p.en));
      h += K.t(8, 18, `espejo a ${th}°`, 's tm', 'start');
      const m = [[COS[2 * th % 360], SEN(2 * th % 360)], [SEN(2 * th % 360), COS[(2 * th + 180) % 360]]];
      return h + K.f(f, K.r(214, 4, 122, 60, 'fc', 6) + LK.mat(K, 246, 8, m, { w: 38, h: 24, et: 'A =' }));
    },
    lee: v => `Espejo a $${v.th}^\\circ$: la matriz es $\\begin{bmatrix} \\cos ${2 * v.th}^\\circ & \\operatorname{sen} ${2 * v.th}^\\circ \\\\ \\operatorname{sen} ${2 * v.th}^\\circ & -\\cos ${2 * v.th}^\\circ \\end{bmatrix}$`,
    aviso: (v, p) => (v.th === (p.th + 90) % 180 ? 'Ese espejo es perpendicular al bueno: la F queda al otro lado. Gíralo un cuarto de vuelta.'
      : 'El reflejo no cae sobre la punteada. El espejo pasa justo por la mitad entre cada punto y su reflejo.'),
    bien: () => 'Cada punto y su reflejo quedan a la misma distancia del espejo, en una perpendicular.',
  });

  // ------------------------------------------------------------- la sombra: proyectar un punto sobre una recta por el origen
  // Recta L con dirección u; se arrastra el pie Q de la perpendicular desde P. Al comprobar, el plano entero se aplasta en L.
  //   v { x, y }   params { u, P, ini, ok }
  const PS = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 114, 22);
  const proy = p => LK.num(LK.proy(p.P, p.u));
  const Mp = p => { const n = LK.dot(p.u, p.u); return [[LK.F.div(p.u[0] * p.u[0], n), LK.F.div(p.u[0] * p.u[1], n)], [LK.F.div(p.u[0] * p.u[1], n), LK.F.div(p.u[1] * p.u[1], n)]]; };
  XG.figura('lt-proyecta-sombra', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [asa(PS, 'x', 'y', [-4, -4], [4, 4], () => 'Q')],
    ok: (v, p) => igual([v.x, v.y], proy(p)),
    sol: p => { const q = proy(p); return { x: q[0], y: q[1] }; },
    texto: p => `$Q = ${vx(proy(p))}$; la proyección es $${mx(Mp(p))}$`,
    alto: () => 232, pie: 'Arrastra Q sobre la recta, al pie de la perpendicular desde P.',
    dib(v, K, p, f) {
      const q = proy(p), d = [p.u[0] * 4, p.u[1] * 4], M = LK.num(Mp(p));
      let h = LK.rejilla(K, PS) + caja('ltp', PS, (f > 0.01 ? LK.malla(K, PS, M, { n: 9, t: f, cls: 'lo', sinBase: true }) : '') + K.l(PS.X(-d[0]), PS.Y(-d[1]), PS.X(d[0]), PS.Y(d[1]), 'la gr'));
      h += K.t(PS.X(d[0] * 0.8), PS.Y(d[1] * 0.8) - 8, 'L', 'ta') + K.c(PS.X(p.P[0]), PS.Y(p.P[1]), 5, 'fk') + K.t(PS.X(p.P[0]) + 8, PS.Y(p.P[1]) - 6, `P ${vt(p.P)}`, 's', 'start');
      h += K.l(PS.X(p.P[0]), PS.Y(p.P[1]), PS.X(v.x), PS.Y(v.y), 'lm d');
      return h + K.f(f, K.c(PS.X(q[0]), PS.Y(q[1]), 6, 'fo') + K.r(6, 6, 150, 58, 'fc', 6) + LK.mat(K, 40, 10, Mp(p), { w: 34, h: 24, et: 'A =' }));
    },
    lee: (v, p) => `$\\operatorname{proy}_L P = \\tfrac{P \\cdot \\mathbf{u}}{\\mathbf{u} \\cdot \\mathbf{u}}\\,\\mathbf{u} = ${vx(proy(p))}$; tu $Q = ${vx([v.x, v.y])}$`,
    aviso: (v, p) => {
      const enL = v.x * p.u[1] - v.y * p.u[0] === 0;
      if (enL) return 'Q ya está sobre la recta, pero el segmento PQ no queda perpendicular a ella. Corre Q por la recta.';
      return 'La sombra de P cae sobre la recta L: Q tiene que estar en L, al pie de la perpendicular que baja desde P.';
    },
    bien: () => 'La proyección manda todo el plano a la recta: cada punto cae al pie de su perpendicular.',
  });

  // ------------------------------------------------------------------ componer es multiplicar, y el orden importa
  // La F y su imagen final; se arrastra qué se hace primero, qué después y la matriz del total.  params { metas, fichas, defs, uno, dos, total, ok, mira, trampas }
  const P1 = LK.plano({ x0: -3, x1: 3, y0: -3, y1: 3 }, 84, 88, 15), P2 = LK.plano({ x0: -3, x1: 3, y0: -3, y1: 3 }, 256, 88, 15);
  XG.rotula('lt-compone-orden', {
    slots: () => [{ x: 70, y: 188, w: 84, h: 38 }, { x: 170, y: 188, w: 84, h: 38 }, { x: 274, y: 188, w: 90, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `primero ${p.metas[0]}, después ${p.metas[1]}: ${p.metas[2]}`, alto: () => 214,
    fondo: (K, p, f) => {
      let h = K.t(170, 16, p.defs, 's tm') + LK.rejilla(K, P1, { sin: true }) + LK.rejilla(K, P2, { sin: true }) + llena(K, P1, I, 'fg') + llena(K, P2, p.total, 'fa');
      h += K.t(84, 150, 'la F', 's tg') + K.t(256, 150, 'lo que debe quedar', 's ta') + K.ar(136, 88, 204, 88, 'lm');
      h += K.t(70, 166, 'primero', 's tm') + K.t(170, 166, 'después', 's tm') + K.t(274, 166, 'matriz del total', 's tm');
      return h + K.f(f, borde(K, P1, p.uno, 'lo d') + K.t(170, 78, p.medio, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ estirar los ejes: una matriz diagonal
  // diag(a, d) con dos reglas; la F se estira (y se voltea con un negativo) hasta la punteada.  v { a, d }   params { a, d, ok }
  const PD = LK.plano({ x0: -8, x1: 8, y0: -4, y1: 4 }, 170, 104, 18);
  XG.figura('lt-estira-ejes', {
    ini: () => ({ a: 1, d: 1 }),
    manijas: () => [{ k: 'a', min: -3, max: 3, paso: 1, et: 'a, cuánto se estira el eje x' }, { k: 'd', min: -3, max: 3, paso: 1, et: 'd, cuánto se estira el eje y' }],
    ok: (v, p) => v.a === p.a && v.d === p.d,
    sol: p => ({ a: p.a, d: p.d }),
    texto: p => `$A = ${mx([[p.a, 0], [0, p.d]])}$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const a = Math.round(v.a), d = Math.round(v.d), M = [[a, 0], [0, d]], ok = a === p.a && d === p.d;
      let h = LK.rejilla(K, PD) + caja('ltd', PD, LK.malla(K, PD, M, { n: 9, sinBase: true, sinCuadro: true, op: 0.3 }) + llena(K, PD, M, 'fa'));
      h += borde(K, PD, [[p.a, 0], [0, p.d]], 'lo d') + K.r(6, 4, 100, 60, 'fc', 6) + LK.mat(K, 38, 8, M, { w: 26, h: 24, et: 'A =' });
      return h + K.f(f, K.t(332, 20, ok ? 'la F cae en la punteada' : 'no coincide con la punteada', `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$A = ${mx([[v.a, 0], [0, v.d]])}$: $(x, y) \\mapsto (${v.a}x,\\; ${v.d}y)$`,
    aviso: (v, p) => {
      if (v.a === p.d && v.d === p.a) return 'Cambiaste los ejes: a estira lo horizontal y d lo vertical.';
      if (Math.abs(v.a) === Math.abs(p.a) && Math.abs(v.d) === Math.abs(p.d)) return 'El tamaño ya cuadra, pero la F quedó volteada al revés: un número negativo refleja ese eje.';
      return 'Mide la punteada: ¿cuántas veces más ancha y más alta que la F? Fíjate también hacia dónde mira.';
    },
    bien: () => 'Una matriz diagonal estira cada eje por su cuenta; un negativo, además, lo refleja.',
  });

  // ---------------------------------------------------------- en movimiento: aplicar la misma matriz una y otra vez
  // Un punto salta con A, A², A³…; se fija k y al soltar salta k veces.  tiro { q, M, x0, k, max, et }
  const PO = LK.plano({ x0: -6, x1: 6, y0: -3, y1: 3 }, 170, 86, 26);
  const orbita = (t, k) => { const out = [t.x0]; for (let j = 0; j < k; j++) out.push(ap(t.M, out[j])); return out; };
  XG.tiros('lt-orbita-potencias', {
    perilla: t => ({ et: t.et, min: 0, max: t.max, cara: v => v, lee: v => `${v} ${v === 1 ? 'vez' : 'veces'}` }),
    meta: t => t.k, alto: 176, ms: 1700, pie: 'Fija cuántas veces se aplica A y suelta.',
    dib(t, v, K, p, f) {
      const meta = orbita(t, t.k)[t.k];
      let h = LK.rejilla(K, PO) + K.c(PO.X(t.x0[0]), PO.Y(t.x0[1]), 5, 'fk') + K.t(PO.X(t.x0[0]) + 8, PO.Y(t.x0[1]) - 8, 'x₀', 's', 'start');
      h += `<circle class="xl lo" cx="${PO.X(meta[0])}" cy="${PO.Y(meta[1])}" r="10"/>` + K.c(PO.X(meta[0]), PO.Y(meta[1]), 3, 'fO');
      h += K.r(6, 4, 96, 60, 'fc', 6) + LK.mat(K, 38, 8, t.M, { w: 26, h: 24, et: 'A =' });
      if (v == null) return h;
      const pts = orbita(t, v), s = f * v, j = Math.min(v - 1, Math.floor(s)), r = s - j;
      for (let i = 1; i <= Math.min(v, Math.floor(s + 1e-9)); i++) h += K.l(PO.X(pts[i - 1][0]), PO.Y(pts[i - 1][1]), PO.X(pts[i][0]), PO.Y(pts[i][1]), 'la d') + K.c(PO.X(pts[i][0]), PO.Y(pts[i][1]), 3, 'fA');
      const a = pts[Math.max(0, j)], b = pts[Math.max(0, j) + 1] || a, x = a[0] + (b[0] - a[0]) * r, y = a[1] + (b[1] - a[1]) * r, ok = igual(pts[v], meta);
      return h + K.c(PO.X(x), PO.Y(y), 6, f >= 1 ? (ok ? 'fo' : 'ff') : 'fA') + K.f(f * 3 - 2, K.t(332, 170, `A${sup(v)}·x₀ = ${vt(pts[v])}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => `Con ${v} ${v === 1 ? 'vez' : 'veces'} el punto queda en ${vt(orbita(t, v)[v])}; la meta es ${vt(orbita(t, t.k)[t.k])}.`,
    cuenta: t => `$A^{${t.k}}\\mathbf{x}_0 = ${vx(orbita(t, t.k)[t.k])}$`,
  });
})();
