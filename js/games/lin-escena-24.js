// Álgebra Lineal · juegos de la lección lin-24 «Transformaciones lineales» (spec 2026-12-07-curso-algebra-lineal). Una
// transformación lineal respeta la suma y el escalar: el origen se queda, las rectas van a rectas, los puntos igual de separados
// siguen igual de separados y basta saber qué les pasa a los vectores de una base. Armazones de figura-kit.js dibujados con LK.
(() => {
  const sg = n => LK.menos(String(n));
  const vt = v => `(${v.map(sg).join(', ')})`;
  const vx = v => `(${v.join(', ')})`;
  const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const ap = (M, v) => LK.num(LK.av(M, v));
  const suma = (a, b) => a.map((x, i) => LK.num([LK.F.add(x, b[i])])[0]);
  const por = (k, a) => a.map(x => LK.num([LK.F.mul(k, x)])[0]);
  // Recorte al cuadro de un plano (la malla deformada sale del lienzo si no se recorta).
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const asa = (P, kx, ky, mn, mx, rot) => ({ k: [kx, ky], min: mn, max: mx, paso: 1, rot, en: v => [P.X(v[kx]), P.Y(v[ky])], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] });
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const O = [0, 0];
  // Texto de una componente lineal: lin([2, −1]) → «2x − y».
  const lin = (cs, vs = 'xy') => { let s = ''; cs.forEach((a, i) => { if (!a) return; const t = `${Math.abs(a) === 1 ? '' : Math.abs(a)}${vs[i]}`; s += s ? `${a < 0 ? ' − ' : ' + '}${t}` : `${a < 0 ? '−' : ''}${t}`; }); return s || '0'; };
  const mas = (s, c) => (c ? `${s} ${c < 0 ? '−' : '+'} ${Math.abs(c)}` : s);

  // ------------------------------------------------------------------- la imagen de una suma es la suma de las imágenes
  // Se conocen T(u) y T(v); se arrastra el punto donde cae T(u + v).  v { x, y }   params { u, v, Tu, Tv, ini, ok }
  const PL = LK.plano({ x0: -4, x1: 4, y0: -4, y1: 4 }, 88, 120, 17), PR = LK.plano({ x0: -4, x1: 4, y0: -4, y1: 4 }, 252, 120, 17);
  XG.figura('lt-suma-imagenes', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [asa(PR, 'x', 'y', [-4, -4], [4, 4], () => '?')],
    ok: (v, p) => igual([v.x, v.y], suma(p.Tu, p.Tv)),
    sol: p => { const s = suma(p.Tu, p.Tv); return { x: s[0], y: s[1] }; },
    texto: p => `$T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v}) = ${vx(suma(p.Tu, p.Tv))}$`,
    alto: () => 206, pie: 'Arrastra el punto de la derecha hasta T(u + v).',
    dib(v, K, p, f) {
      const s = suma(p.Tu, p.Tv), uv = suma(p.u, p.v);
      let h = K.t(88, 26, 'antes de T', 's tm') + K.t(252, 26, 'después de T', 's tm') + LK.rejilla(K, PL, { sin: true }) + LK.rejilla(K, PR, { sin: true });
      h += K.pl([[PL.X(0), PL.Y(0)], [PL.X(p.u[0]), PL.Y(p.u[1])], [PL.X(uv[0]), PL.Y(uv[1])], [PL.X(p.v[0]), PL.Y(p.v[1])], [PL.X(0), PL.Y(0)]], 'lm d')
        + fl(K, PL, O, p.u, 'lg', 'u') + fl(K, PL, O, p.v, 'lo', 'v') + fl(K, PL, O, uv, 'la', 'u + v');
      h += fl(K, PR, O, p.Tu, 'lg', 'T(u)') + fl(K, PR, O, p.Tv, 'lo', 'T(v)');
      if (v.x || v.y) h += fl(K, PR, O, [v.x, v.y], 'la');
      return h + K.f(f, K.pl([[PR.X(p.Tu[0]), PR.Y(p.Tu[1])], [PR.X(s[0]), PR.Y(s[1])], [PR.X(p.Tv[0]), PR.Y(p.Tv[1])]], 'lo d')
        + K.c(PR.X(s[0]), PR.Y(s[1]), 6, 'fo') + K.t(252, 200, `T(u) + T(v) = ${vt(s)}`, `s ${igual([v.x, v.y], s) ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `Tu punto: $${vx([v.x, v.y])}$; $T(\\mathbf{u}) + T(\\mathbf{v}) = ${vx(suma(p.Tu, p.Tv))}$`,
    aviso: (v, p) => {
      const w = [v.x, v.y];
      if (igual(w, suma(p.u, p.v))) return 'Ese es u + v, pero sin transformar: lo que se pide es dónde lo deja T.';
      if (igual(w, suma(p.Tu, por(-1, p.Tv))) || igual(w, suma(p.Tv, por(-1, p.Tu)))) return 'Restaste las imágenes. La suma u + v va a la suma T(u) + T(v): arma el paralelogramo con las dos flechas.';
      return 'No hace falta conocer T: si es lineal, T(u + v) es la punta del paralelogramo que forman T(u) y T(v).';
    },
    bien: () => 'T respeta la suma: la imagen del paralelogramo es otro paralelogramo.',
  });

  // ------------------------------------------------------------------- una traslación no es lineal: el origen se mueve
  // S(x) = M·x + (b, d). Se eligen b y d con las reglas hasta que S sea lineal.  v { b, d }   params { M, b0, d0, ok }
  const PQ = LK.plano({ x0: -8, x1: 8, y0: -3, y1: 4 }, 170, 120, 18);
  const S = (p, v, [x, y]) => [p.M[0][0] * x + p.M[0][1] * y + v.b, p.M[1][0] * x + p.M[1][1] * y + v.d];
  XG.figura('lt-quita-traslado', {
    ini: p => ({ b: p.b0, d: p.d0 }),
    manijas: () => [{ k: 'b', min: -3, max: 3, paso: 1, et: 'b, lo que se suma a la primera componente' }, { k: 'd', min: -3, max: 3, paso: 1, et: 'd, lo que se suma a la segunda' }],
    ok: v => v.b === 0 && v.d === 0,
    sol: () => ({ b: 0, d: 0 }),
    texto: p => `$b = 0$ y $d = 0$: $S(x, y) = (${lin(p.M[0]).replace(/−/g, '-')}, ${lin(p.M[1]).replace(/−/g, '-')})$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const b = Math.round(v.b), d = Math.round(v.d), w = { b, d };
      let h = K.t(8, 18, `S(x, y) = (${mas(lin(p.M[0]), b)}, ${mas(lin(p.M[1]), d)})`, 'ta', 'start') + LK.rejilla(K, PQ);
      const q = [[0, 0], [1, 0], [1, 1], [0, 1]].map(c => S(p, w, c));
      let pts = '';
      for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) { const [a, c] = S(p, w, [x, y]); pts += K.c(PQ.X(a), PQ.Y(c), 2.6, 'fA'); }
      h += caja('ltq', PQ, K.p(q.map(([a, c]) => [PQ.X(a), PQ.Y(c)]), 'fa') + pts)
        + K.c(PQ.X(b), PQ.Y(d), 6, 'fF') + K.t(PQ.X(b) + 9, PQ.Y(d) - 8, 'S(0)', 's tf', 'start');
      const su = S(p, w, [1, 0]), sv = S(p, w, [0, 1]), s2 = suma(su, sv), s1 = S(p, w, [1, 1]), ok = igual(s1, s2);
      return h + K.f(f, K.r(150, 26, 184, 40, 'fc', 5) + K.t(330, 42, `S(e₁) + S(e₂) = ${vt(s2)}`, `s ${ok ? 'to' : 'tf'}`, 'end')
        + K.t(330, 60, `S(e₁ + e₂) = ${vt(s1)} ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$S(0, 0) = (${v.b}, ${v.d})$; una lineal deja el origen en $(0, 0)$`,
    aviso: v => (v.b === 0 || v.d === 0 ? 'Vas bien, pero S(0, 0) todavía no es el origen: falta anular la otra componente.' : 'El origen se mueve a S(0, 0) = (b, d). Una transformación lineal siempre deja el cero en el cero.'),
    bien: () => 'Sin el término que traslada, S respeta la suma y los múltiplos: ya es lineal.',
  });

  // ------------------------------------------------------------- puntos igual de separados siguen igual de separados
  // A, B, C en una recta con B en la mitad. Se conocen T(A) y T(B); se arrastra T(C).  v { x, y }   params { A, B, TA, TB, ini }
  XG.figura('lt-punto-medio', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [asa(PR, 'x', 'y', [-4, -4], [4, 4], () => 'C')],
    ok: (v, p) => igual([v.x, v.y], suma(por(2, p.TB), por(-1, p.TA))),
    sol: p => { const s = suma(por(2, p.TB), por(-1, p.TA)); return { x: s[0], y: s[1] }; },
    texto: p => `$T(C) = 2\\,T(B) - T(A) = ${vx(suma(por(2, p.TB), por(-1, p.TA)))}$`,
    alto: () => 206, pie: 'Arrastra C del lado derecho hasta donde lo deja T.',
    dib(v, K, p, f) {
      const C = suma(por(2, p.B), por(-1, p.A)), TC = suma(por(2, p.TB), por(-1, p.TA));
      let h = K.t(88, 26, 'antes de T', 's tm') + K.t(252, 26, 'después de T', 's tm') + LK.rejilla(K, PL, { sin: true }) + LK.rejilla(K, PR, { sin: true });
      h += K.l(PL.X(p.A[0]), PL.Y(p.A[1]), PL.X(C[0]), PL.Y(C[1]), 'la');
      [[p.A, 'A'], [p.B, 'B'], [C, 'C']].forEach(([q, et]) => { h += K.c(PL.X(q[0]), PL.Y(q[1]), 4.5, 'fA') + K.t(PL.X(q[0]) + 8, PL.Y(q[1]) + 4, et, 's ta', 'start'); });
      [[p.TA, 'T(A)'], [p.TB, 'T(B)']].forEach(([q, et]) => { h += K.c(PR.X(q[0]), PR.Y(q[1]), 4.5, 'fA') + K.t(PR.X(q[0]) + 8, PR.Y(q[1]) + 4, et, 's ta', 'start'); });
      return h + K.f(f, K.l(PR.X(p.TA[0]), PR.Y(p.TA[1]), PR.X(TC[0]), PR.Y(TC[1]), 'lo d') + K.c(PR.X(TC[0]), PR.Y(TC[1]), 6, 'fo')
        + K.t(252, 200, `T(C) = 2·T(B) − T(A) = ${vt(TC)}`, `s ${igual([v.x, v.y], TC) ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `Tu $T(C) = ${vx([v.x, v.y])}$; como $C = 2B - A$, $T(C) = 2T(B) - T(A) = ${vx(suma(por(2, p.TB), por(-1, p.TA)))}$`,
    aviso: (v, p) => {
      const w = [v.x, v.y];
      if (igual(w, suma(p.TA, p.TB))) return 'Sumaste T(A) + T(B). Pero C = 2B − A: lo que sirve es 2·T(B) − T(A).';
      if (igual(w, suma(por(2, p.B), por(-1, p.A)))) return 'Ese es C sin transformar. Del lado derecho, C queda tan lejos de T(B) como T(A), del otro lado.';
      return 'T(C) va en la recta de T(A) y T(B), al otro lado de T(B) y a la misma distancia: B es la mitad de A y C.';
    },
    bien: () => 'La recta fue a otra recta y la mitad siguió siendo la mitad: así actúa una transformación lineal.',
  });

  // ------------------------------------------------------- T queda decidida por lo que les hace a los vectores de una base
  // Se sabe T(u₁) = w₁ y T(u₂) = w₂; se arrastran T(e₁) y T(e₂) y el plano entero se deforma.  v { a, b, c, d }
  //   params { u1, w1, u2, w2, ini, ok }   columnas: T(e₁) = (a, b), T(e₂) = (c, d)
  const PB = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 120, 22);
  const Mv = v => [[v.a, v.c], [v.b, v.d]];
  const solB = p => { const U = [[p.u1[0], p.u2[0]], [p.u1[1], p.u2[1]]], W = [[p.w1[0], p.w2[0]], [p.w1[1], p.w2[1]]]; return LK.num(LK.mul(W, LK.inv(U))); };
  XG.figura('lt-base-decide', {
    ini: () => ({ a: 1, b: 0, c: 0, d: 1 }),
    manijas: () => [asa(PB, 'a', 'b', [-3, -3], [3, 3], () => 'e₁'), asa(PB, 'c', 'd', [-3, -3], [3, 3], () => 'e₂')],
    ok: (v, p) => igual(ap(Mv(v), p.u1), p.w1) && igual(ap(Mv(v), p.u2), p.w2),
    sol: p => { const M = solB(p); return { a: M[0][0], b: M[1][0], c: M[0][1], d: M[1][1] }; },
    texto: p => { const M = solB(p); return `$T(\\mathbf{e}_1) = (${M[0][0]}, ${M[1][0]})$ y $T(\\mathbf{e}_2) = (${M[0][1]}, ${M[1][1]})$`; },
    alto: () => 236, pie: 'Arrastra las puntas de T(e₁) y T(e₂): el plano se deforma con ellas.',
    dib(v, K, p, f) {
      const M = Mv(v);
      let h = LK.rejilla(K, PB, { sin: true }) + caja('ltb', PB, LK.malla(K, PB, M, { n: 9, sinBase: true }));
      h += K.r(6, 6, 174, 22, 'fc', 5) + K.t(12, 21, `T${vt(p.u1)} = ${vt(p.w1)}   T${vt(p.u2)} = ${vt(p.w2)}`, 's ta', 'start');
      [[p.w1, 'w₁'], [p.w2, 'w₂']].forEach(([q, et]) => { h += `<circle class="xl lm d" cx="${PB.X(q[0])}" cy="${PB.Y(q[1])}" r="8"/>` + K.t(PB.X(q[0]) + 10, PB.Y(q[1]) + 16, et, 's tm', 'start'); });
      h += fl(K, PB, O, [v.a, v.b], 'lg') + fl(K, PB, O, [v.c, v.d], 'lo');
      const i1 = ap(M, p.u1), i2 = ap(M, p.u2), ok1 = igual(i1, p.w1), ok2 = igual(i2, p.w2);
      return h + K.f(f, fl(K, PB, O, i1, ok1 ? 'lo gr' : 'lf gr') + fl(K, PB, O, i2, ok2 ? 'lo gr' : 'lf gr')
        + K.t(330, 222, `T${vt(p.u1)} = ${vt(i1)} ${ok1 ? '✓' : '✗'}   T${vt(p.u2)} = ${vt(i2)} ${ok2 ? '✓' : '✗'}`, `s ${ok1 && ok2 ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const M = Mv(v); return `Con tus columnas: $T${vx(p.u1)} = ${vx(ap(M, p.u1))}$ y $T${vx(p.u2)} = ${vx(ap(M, p.u2))}$`; },
    aviso: (v, p) => {
      const M = Mv(v);
      if (igual([v.a, v.b], p.w1) && igual([v.c, v.d], p.w2)) return `Pusiste T${vt(p.u1)} como si fuera T(e₁), pero ${vt(p.u1)} no es e₁. Escribe e₁ y e₂ como combinación de los vectores dados.`;
      return `Con tus columnas, T${vt(p.u1)} da ${vt(ap(M, p.u1))} y T${vt(p.u2)} da ${vt(ap(M, p.u2))}. Escribe e₁ y e₂ como combinación de ${vt(p.u1)} y ${vt(p.u2)}.`;
    },
    bien: () => 'Dos imágenes de una base bastan: con ellas T queda decidida en todo el plano.',
  });

  // ------------------------------------------------------------------------- la prueba de la suma, casilla por casilla
  // Una función con fórmula; se arrastran T(u) + T(v), T(u + v) y el veredicto.  params { f: [texto], u, v, metas, fichas, mira, trampas, ok }
  XG.rotula('lt-prueba-suma', {
    slots: () => [{ x: 266, y: 82, w: 112, h: 40 }, { x: 266, y: 132, w: 112, h: 40 }, { x: 266, y: 182, w: 112, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `${p.metas[0]} y ${p.metas[1]}: ${p.metas[2]} es lineal`, alto: () => 232,
    fondo: (K, p, f) => K.t(8, 22, p.f, 'ta', 'start') + K.t(8, 44, `u = ${p.u}   v = ${p.v}   u + v = ${p.uv}`, 's tm', 'start')
      + K.t(200, 87, 'T(u) + T(v) =', '', 'end') + K.t(200, 137, 'T(u + v) =', '', 'end') + K.t(200, 187, '¿es lineal?', '', 'end')
      + K.f(f, K.t(8, 224, p.cuenta, 's to', 'start')),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- una combinación de entradas da la misma combinación de salidas
  // Se conocen T(u) y T(v); con a y b se arma a·T(u) + b·T(v) hasta la meta w.  v { a, b }   params { Tu, Tv, w, sol, ini, ok }
  const PC = LK.plano({ x0: -9, x1: 9, y0: -4, y1: 5 }, 170, 116, 16);
  XG.figura('lt-combina-imagen', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: () => [{ k: 'a', min: -3, max: 3, paso: 1, et: 'a, las veces de u' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'b, las veces de v' }],
    ok: (v, p) => v.a === p.sol[0] && v.b === p.sol[1],
    sol: p => ({ a: p.sol[0], b: p.sol[1] }),
    texto: p => `$\\mathbf{x} = ${p.sol[0]}\\mathbf{u} + ${p.sol[1]}\\mathbf{v}$: $T(\\mathbf{x}) = ${p.sol[0]}\\,T(\\mathbf{u}) + ${p.sol[1]}\\,T(\\mathbf{v}) = ${vx(p.w)}$`.replace(/\+ -/g, '- '),
    alto: () => 290,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), A = por(a, p.Tu), R = suma(A, por(b, p.Tv)), ok = igual(R, p.w);
      let h = LK.rejilla(K, PC) + K.t(8, 18, `x = ${sg(a)}·u + ${sg(b)}·v`, 'ta', 'start');
      h += `<circle class="xl lm d" cx="${PC.X(p.w[0])}" cy="${PC.Y(p.w[1])}" r="9"/>` + K.t(PC.X(p.w[0]) + 12, PC.Y(p.w[1]) - 8, `w = ${vt(p.w)}`, 's tm', 'start');
      h += fl(K, PC, O, p.Tu, 'lg', 'T(u)') + fl(K, PC, O, p.Tv, 'lo', 'T(v)');
      h += caja('ltc', PC, (a ? fl(K, PC, O, A, 'lg d') : '') + (b ? fl(K, PC, A, R, 'lo d') : '') + (a || b ? fl(K, PC, O, R, 'la gr') : ''));
      return h + K.f(f, K.t(330, 18, `T(x) = ${vt(R)} ${ok ? '= w' : '≠ w'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$T(\\mathbf{x}) = ${v.a}\\,T(\\mathbf{u}) + ${v.b}\\,T(\\mathbf{v}) = ${vx(suma(por(v.a, p.Tu), por(v.b, p.Tv)))}$`,
    aviso: (v, p) => (v.a === p.sol[1] && v.b === p.sol[0] ? 'Cambiaste los papeles de a y b: a multiplica a T(u) y b a T(v).'
      : `Con a = ${sg(v.a)} y b = ${sg(v.b)}, T(x) = a·T(u) + b·T(v) = ${vt(suma(por(v.a, p.Tu), por(v.b, p.Tv)))}, no ${vt(p.w)}.`),
    bien: () => 'T no mira dentro: la misma receta de u y v da la misma receta de T(u) y T(v).',
  });

  // ---------------------------------------------------------------------- en movimiento: un dron que estira la imagen
  // Se conoce T(v); el dron vuela a T(k·v) = k·T(v). Se fija k y al soltar vuela.  tiro { q, Tv, w, k, et }
  const PD = LK.plano({ x0: -13, x1: 13, y0: -6, y1: 6 }, 170, 86, 12);
  XG.tiros('lt-dron-escala', {
    perilla: t => ({ et: t.et, min: -4, max: 4, cara: v => v, lee: v => `k = ${sg(v)}` }),
    meta: t => t.k, alto: 176, ms: 1500, pie: 'Fija k y suelta: el dron vuela a k·T(v).',
    dib(t, v, K, p, f) {
      let h = LK.rejilla(K, PD, { cada: 4 }) + fl(K, PD, O, t.Tv, 'lg gr', 'T(v)');
      h += `<circle class="xl lo" cx="${PD.X(t.w[0])}" cy="${PD.Y(t.w[1])}" r="9"/>` + K.c(PD.X(t.w[0]), PD.Y(t.w[1]), 3, 'fO');
      if (v == null) return h;
      const R = por(v, t.Tv), x = R[0] * f, y = R[1] * f, ok = igual(R, t.w);
      for (let j = 1; j <= Math.abs(v) && j <= Math.abs(v) * f + 1e-9; j++) { const q = por(Math.sign(v) * j, t.Tv); h += K.c(PD.X(q[0]), PD.Y(q[1]), 2.5, 'fA'); }
      h += K.l(PD.X(0), PD.Y(0), PD.X(x), PD.Y(y), 'la d') + K.r(PD.X(x) - 7, PD.Y(y) - 4, 14, 8, f >= 1 ? (ok ? 'fo' : 'ff') : 'fA', 3)
        + K.l(PD.X(x) - 9, PD.Y(y) - 6, PD.X(x) + 9, PD.Y(y) - 6, 'la gr');
      return h + K.f(f * 3 - 2, K.t(332, 170, `${sg(v)}·T(v) = ${vt(R)}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => `Con k = ${sg(v)} el dron llega a ${vt(por(v, t.Tv))}; la meta está en ${vt(t.w)}.`,
    cuenta: t => `$T(${t.k}\\mathbf{v}) = ${t.k}\\,T(\\mathbf{v}) = ${t.k} \\cdot ${vx(t.Tv)} = ${vx(t.w)}$`,
  });
})();
