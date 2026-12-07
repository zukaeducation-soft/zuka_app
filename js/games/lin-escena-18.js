// Álgebra Lineal · juegos de la lección lin-18 «Subespacios» (spec 2026-12-07-curso-algebra-lineal). Un subespacio es un trozo del
// espacio que contiene el cero y no se deja escapar al sumar ni al escalar: rectas y planos por el origen, intersecciones, matrices
// y polinomios con una condición. Armazones de figura-kit.js con el kit LK; sin lienzo ni colores propios.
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
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  // Dos direcciones (de largo L) que generan el plano perpendicular a n, para dibujarlo.
  const base2 = (n, L = 2.6) => {
    const e = Math.abs(n[0]) <= Math.abs(n[1]) && Math.abs(n[0]) <= Math.abs(n[2]) ? [1, 0, 0] : Math.abs(n[1]) <= Math.abs(n[2]) ? [0, 1, 0] : [0, 0, 1];
    const u = cruz(n, e), v = cruz(n, u), nu = Math.hypot(...u), nv = Math.hypot(...v);
    return [u.map(x => x * L / nu), v.map(x => x * L / nv)];
  };
  const C3 = LK.p3({ cx: 170, cy: 104, u: 21, az: 35, el: 22 });

  // ------------------------------------------------------------------ una recta del plano: ¿pasa por el cero y por w?
  // Se arrastran dos puntos de la recta (en x = 0 y en x = xs).  v { b, m }   params { w, xs, ini, ok }
  const PR = caja(-4, 4, -7, 7, 26, 14, 36, 14);
  const pasaW = (v, p) => LK.F.eq(LK.F.add(v.b, LK.F.mul(LK.F.div(v.m - v.b, p.xs), p.w[0])), p.w[1]);
  XG.figura('le-recta-por-cero', {
    ini: p => ({ b: p.ini[0], m: p.ini[1] }),
    manijas: p => [
      { k: 'b', min: -7, max: 7, paso: 1, en: v => [PR.X(0), PR.Y(v.b)], de: (x, y) => PR.y1 - (y - PR.T) / PR.uy },
      { k: 'm', min: -7, max: 7, paso: 1, en: v => [PR.X(p.xs), PR.Y(v.m)], de: (x, y) => PR.y1 - (y - PR.T) / PR.uy }],
    ok: (v, p) => v.b === 0 && pasaW(v, p),
    sol: p => ({ b: 0, m: LK.F.div(p.w[1] * p.xs, p.w[0]).n }),
    texto: p => `$y = ${LK.ftex(LK.F(p.w[1], p.w[0]))}x$`,
    alto: () => 226, pie: 'Arrastra los dos puntos de la recta.',
    dib(v, K, p, f) {
      const k = LK.F.div(v.m - v.b, p.xs), g = x => v.b + LK.F.val(k) * x, sub = v.b === 0, w = pasaW(v, p);
      let h = cuadro(K, PR) + curva(K, PR, g, 'la gr') + K.c(PR.X(p.w[0]), PR.Y(p.w[1]), 6, 'fk') + K.t(PR.X(p.w[0]) + 9, PR.Y(p.w[1]) - 6, 'w', 's', 'start')
        + K.t(8, 220, `y = ${LK.ftxt(k)}x ${v.b < 0 ? '−' : '+'} ${Math.abs(v.b)}`, 's ta', 'start');
      let r = K.c(PR.X(0), PR.Y(0), 6, sub ? 'fo' : 'ff') + K.t(332, 16, sub ? 'contiene el 0 ✓' : 'no contiene el 0 ✗', `s ${sub ? 'to' : 'tf'}`, 'end')
        + K.t(332, 34, w ? 'contiene a w ✓' : 'no contiene a w ✗', `s ${w ? 'to' : 'tf'}`, 'end');
      if (!sub) {   // dos puntos de la recta y su suma, que se escapa
        const a = [1, g(1)], c = [-1, g(-1)], s = [a[0] + c[0], a[1] + c[1]];
        if (Math.abs(s[1]) <= 7) r += K.c(PR.X(a[0]), PR.Y(a[1]), 4, 'fg') + K.c(PR.X(c[0]), PR.Y(c[1]), 4, 'fg') + K.c(PR.X(s[0]), PR.Y(s[1]), 5, 'ff') + K.t(PR.X(s[0]) - 8, PR.Y(s[1]) + 16, 'suma', 's tf', 'end');
      }
      return h + K.f(f, r);
    },
    lee: (v, p) => `$y = ${LK.ftex(LK.F.div(v.m - v.b, p.xs))}x + (${v.b})$`,
    aviso: (v, p) => (v.b !== 0 ? 'La recta no pasa por el origen: le falta el cero, así que no puede ser subespacio.' : 'Ya pasa por el origen y es subespacio, pero w no está en ella: gírala.'),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ un plano de ℝ³ por el origen que contenga a w
  // Plano a·x + b·y + c·z = d con a y b fijos; se eligen c y d.  v { c, d }   params { n: [a, b], w, ini, ok }
  const cdSol = p => ({ c: LK.F.div(-(p.n[0] * p.w[0] + p.n[1] * p.w[1]), p.w[2]).n, d: 0 });
  const plTxt = (p, c, d, tex) => `${p.n[0]}x ${p.n[1] < 0 ? (tex ? '-' : '−') : '+'} ${Math.abs(p.n[1])}y ${c < 0 ? (tex ? '-' : '−') : '+'} ${Math.abs(c)}z = ${tex ? d : sg(d)}`;
  XG.figura('le-plano-ajusta', {
    ini: p => ({ c: p.ini[0], d: p.ini[1] }),
    manijas: () => [{ k: 'c', min: -4, max: 4, paso: 1, et: 'c, el coeficiente de z' }, { k: 'd', min: -4, max: 4, paso: 1, et: 'd, el término' }],
    ok: (v, p) => { const s = cdSol(p); return v.c === s.c && v.d === 0; },
    sol: p => cdSol(p),
    texto: p => `$${plTxt(p, cdSol(p).c, 0, true)}$`,
    alto: () => 286,
    dib(v, K, p, f) {
      const n = [p.n[0], p.n[1], v.c], nn = n[0] * n[0] + n[1] * n[1] + n[2] * n[2], o = n.map(x => x * v.d / nn), [a, b] = base2(n);
      const cero = v.d === 0, pw = p.n[0] * p.w[0] + p.n[1] * p.w[1] + v.c * p.w[2], w = pw === v.d;
      let h = LK.ejes3(K, C3, 3.6) + LK.plano3(K, C3, a, b, o, 'fa', 1) + LK.recta3(K, C3, o, a, -1, 1, 'la') + LK.recta3(K, C3, o, b, -1, 1, 'la');
      const O = C3.P([0, 0, 0]), W = C3.P(p.w);
      h += K.c(O[0], O[1], 4, 'fk') + LK.flecha(K, O[0], O[1], W[0], W[1], 'lo', 'w') + K.t(8, 16, plTxt(p, v.c, v.d), 's ta', 'start');
      return h + K.f(f, K.c(O[0], O[1], 7, cero ? 'fo' : 'ff') + K.t(332, 16, cero ? '0 está en el plano ✓' : 'el 0 no está ✗', `s ${cero ? 'to' : 'tf'}`, 'end')
        + K.t(332, 34, `en w: ${sg(pw)} ${w ? '= d ✓' : '≠ d ✗'}`, `s ${w ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${plTxt(p, v.c, v.d, true)}$`,
    aviso: (v, p) => (v.d !== 0 ? 'Con d distinto de cero el origen no cumple la ecuación: el plano no pasa por el 0.' : `Ya pasa por el origen, pero w no cumple la ecuación: en w da ${sg(p.n[0] * p.w[0] + p.n[1] * p.w[1] + v.c * p.w[2])}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- la unión de dos rectas no es cerrada bajo la suma
  // Rectas y = m1·x, y = m2·x; u en la primera, v en la segunda. Se arrastra w hasta u + v.  v { x, y }
  //   params { m1, m2, u, v, ini, ok }
  const PU = LK.plano({ x0: -5, x1: 5, y0: -5, y1: 5 }, 170, 124, 20);
  const enL = (m, x, y) => y === m * x;
  XG.figura('le-union-rectas', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-5, -5], max: [5, 5], paso: 1, rot: () => 'w', en: v => [PU.X(v.x), PU.Y(v.y)], de: (x, y) => [(x - PU.ox) / PU.u, (PU.oy - y) / PU.u] }],
    ok: (v, p) => v.x === p.u[0] + p.v[0] && v.y === p.u[1] + p.v[1],
    sol: p => ({ x: p.u[0] + p.v[0], y: p.u[1] + p.v[1] }),
    texto: p => `$\\mathbf{u} + \\mathbf{v} = (${p.u[0] + p.v[0]}, ${p.u[1] + p.v[1]})$`,
    alto: () => 240, pie: 'Arrastra la punta de w.',
    dib(v, K, p, f) {
      const O = [PU.X(0), PU.Y(0)], s = [p.u[0] + p.v[0], p.u[1] + p.v[1]], fuera = !enL(p.m1, ...s) && !enL(p.m2, ...s);
      let h = LK.rejilla(K, PU) + curva(K, PU, x => p.m1 * x, 'lg gr') + curva(K, PU, x => p.m2 * x, 'lo gr')
        + K.t(8, 16, `L₁: y = ${p.m1 === 1 ? '' : p.m1 === -1 ? '−' : sg(p.m1)}x`, 's tg', 'start') + K.t(8, 34, `L₂: y = ${p.m2 === 1 ? '' : p.m2 === -1 ? '−' : sg(p.m2)}x`, 's to', 'start')
        + LK.flecha(K, ...O, PU.X(p.u[0]), PU.Y(p.u[1]), 'lg', 'u') + LK.flecha(K, ...O, PU.X(p.v[0]), PU.Y(p.v[1]), 'lo', 'v') + LK.flecha(K, ...O, PU.X(v.x), PU.Y(v.y), 'la gr');
      return h + K.f(f, LK.flecha(K, PU.X(p.u[0]), PU.Y(p.u[1]), PU.X(s[0]), PU.Y(s[1]), 'lo d') + K.c(PU.X(s[0]), PU.Y(s[1]), 6, 'ff')
        + K.t(332, 16, fuera ? 'u + v no está en L₁ ni en L₂' : 'u + v cae en una recta', `s ${fuera ? 'tf' : 'to'}`, 'end') + K.t(332, 34, 'la unión no es cerrada', 's tf', 'end'));
    },
    lee: v => `$\\mathbf{w} = (${v.x}, ${v.y})$`,
    aviso(v, p) {
      const es = (a, b) => v.x === a && v.y === b;
      if (es(p.u[0] - p.v[0], p.u[1] - p.v[1]) || es(p.v[0] - p.u[0], p.v[1] - p.u[1])) return 'Eso es una resta: u + v suma componente con componente.';
      if (enL(p.m1, v.x, v.y) || enL(p.m2, v.x, v.y)) return 'Ese punto está sobre una de las rectas, pero no es u + v: suma las componentes.';
      return 'w todavía no es u + v: pon la cola de v en la punta de u.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- las tres pruebas, en orden: cero, suma, escalar
  // Cada renglón: un conjunto; se arrastra la primera prueba que falla, o «subespacio». Al comprobar se encienden las tres
  // luces de la prueba y sale el contraejemplo.  params { filas: [{ t1, t2, ce, luces: [cero, suma, escalar] }], metas, fichas, mira, ok }
  const yT = i => 54 + i * 60;
  XG.rotula('le-criterio-tres', {
    slots: p => p.filas.map((_, i) => ({ x: 270, y: yT(i), w: 124, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '),
    alto: p => yT(p.filas.length - 1) + 44,
    fondo: (K, p, f) => K.t(8, 16, 'Pruebas en orden: cero, suma, escalar.', 's tm', 'start') + p.filas.map((r, i) => {
      const y = yT(i);
      return (i ? K.l(8, y - 30, 332, y - 30, 'ls') : '') + K.t(8, y - 8, r.t1, 's', 'start') + K.t(8, y + 9, r.t2, 's ta', 'start')
        + K.f(f, K.t(8, y + 25, r.ce, 's tm', 'start') + ['0', '+', 'k'].map((s, j) => K.c(170 + j * 13, y - 12, 5.5, r.luces[j] ? 'fo' : 'ff') + K.t(170 + j * 13, y + 4, s, 's tm')).join(''));
    }).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- la intersección de dos planos por el origen
  // Se eligen a y b de la dirección d = (a, b, 1) hasta que la recta quede en los dos planos.  v { a, b }
  //   params { n1, n2, ini, ok }
  const dSol = p => { const d = cruz(p.n1, p.n2); return { a: LK.F.div(d[0], d[2]).n, b: LK.F.div(d[1], d[2]).n }; };
  const pTxt = n => { let s = ''; n.forEach((a, i) => { if (!a) return; const t = `${Math.abs(a) === 1 ? '' : Math.abs(a)}${'xyz'[i]}`; s += s ? ` ${a < 0 ? '−' : '+'} ${t}` : `${a < 0 ? '−' : ''}${t}`; }); return `${s} = 0`; };
  XG.figura('le-corte-planos', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: () => [{ k: 'a', min: -4, max: 4, paso: 1, et: 'a, primera componente de d' }, { k: 'b', min: -4, max: 4, paso: 1, et: 'b, segunda componente de d' }],
    ok: (v, p) => { const s = dSol(p); return v.a === s.a && v.b === s.b; },
    sol: p => dSol(p),
    texto: p => { const s = dSol(p); return `$\\mathbf{d} = (${s.a}, ${s.b}, 1)$`; },
    alto: () => 286,
    dib(v, K, p, f) {
      const d = [v.a, v.b, 1], s = dSol(p), t = [s.a, s.b, 1], k = 2.4 / Math.hypot(...d), k2 = 2.4 / Math.hypot(...t), d1 = LK.dot(p.n1, d), d2 = LK.dot(p.n2, d);
      const [a1, b1] = base2(p.n1, 2.4), [a2, b2] = base2(p.n2, 2.4);
      let h = LK.ejes3(K, C3, 3.6) + LK.plano3(K, C3, a1, b1, [0, 0, 0], 'fg', 1) + LK.plano3(K, C3, a2, b2, [0, 0, 0], 'fa', 1)
        + LK.recta3(K, C3, [0, 0, 0], d, -k, k, 'lf gr') + K.t(8, 16, `Π₁: ${pTxt(p.n1)}`, 's tg', 'start') + K.t(8, 34, `Π₂: ${pTxt(p.n2)}`, 's ta', 'start')
        + K.t(332, 16, `d = (${sg(v.a)}, ${sg(v.b)}, 1)`, 's tf', 'end');
      const o1 = LK.F.cero(d1), o2 = LK.F.cero(d2);
      return h + K.f(f, LK.recta3(K, C3, [0, 0, 0], t, -k2, k2, 'lo gr') + K.t(332, 34, `n₁·d = ${LK.ftxt(d1)} ${o1 ? '✓' : '✗'}`, `s ${o1 ? 'to' : 'tf'}`, 'end')
        + K.t(332, 52, `n₂·d = ${LK.ftxt(d2)} ${o2 ? '✓' : '✗'}`, `s ${o2 ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\mathbf{n}_1 \\cdot \\mathbf{d} = ${LK.ftex(LK.dot(p.n1, [v.a, v.b, 1]))}$, $\\mathbf{n}_2 \\cdot \\mathbf{d} = ${LK.ftex(LK.dot(p.n2, [v.a, v.b, 1]))}$`,
    aviso(v, p) {
      const d = [v.a, v.b, 1], o1 = LK.F.cero(LK.dot(p.n1, d)), o2 = LK.F.cero(LK.dot(p.n2, d));
      return o1 ? 'La recta ya está en el primer plano, pero se sale del segundo.' : o2 ? 'La recta ya está en el segundo plano, pero se sale del primero.' : 'La recta no está en ninguno de los dos planos: debe cumplir las dos ecuaciones.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------- polinomios con una raíz fija: un subespacio de P₂
  // W = { p : p(x0) = 0 }. Se sube o baja q (q + c) hasta que esté en W; al comprobar, p + q y 2q también pasan por el punto.
  //   v { c }   params { x0, p, q (con q(0) = 0), ini, ok }
  const PW = caja(-1, 4, -6, 6, 30, 22, 56, 16);
  const cW = p => -ev([...p.q, 0])(p.x0);
  XG.figura('le-pasa-por-dos', {
    ini: p => ({ c: p.ini }),
    manijas: () => [{ k: 'c', min: -6, max: 6, paso: 1, rot: () => 'q', en: v => [PW.X(0), PW.Y(v.c)], de: (x, y) => PW.y1 - (y - PW.T) / PW.uy }],
    ok: (v, p) => v.c === cW(p),
    sol: p => ({ c: cW(p) }),
    texto: p => `$q(x) = ${ptxt([p.q[0], p.q[1], cW(p)], true)}$`,
    alto: () => 240, pie: 'Sube o baja la curva q.',
    dib(v, K, p, f) {
      const q = [p.q[0], p.q[1], v.c], g = ev(q), en = g(p.x0) === 0;
      let h = cuadro(K, PW) + K.c(PW.X(p.x0), PW.Y(0), 6, 'fk') + K.t(PW.X(p.x0), PW.Y(0) + 18, `x = ${p.x0}`, 's tm')
        + curva(K, PW, ev(p.p), 'lg gr') + curva(K, PW, g, 'la gr')
        + K.t(8, 234, `p = ${ptxt(p.p)}`, 's tg', 'start') + K.t(332, 234, `q = ${ptxt(q)}`, 's ta', 'end');
      const s = p.p.map((a, i) => a + q[i]);
      return h + K.f(f, curva(K, PW, ev(s), 'lo d') + curva(K, PW, x => 2 * g(x), 'lf d')
        + K.t(332, 16, `q(${p.x0}) = ${sg(g(p.x0))} ${en ? '✓' : '✗'}`, `s ${en ? 'to' : 'tf'}`, 'end') + K.t(332, 34, en ? 'p + q y 2q también pasan' : 'q no está en W', `s ${en ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$q(${p.x0}) = ${ev([p.q[0], p.q[1], v.c])(p.x0)}$`,
    aviso: (v, p) => `q todavía no pasa por (${p.x0}, 0): en x = ${p.x0} vale ${sg(ev([p.q[0], p.q[1], v.c])(p.x0))}, y en W tiene que valer 0.`,
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------- en movimiento: una sonda que solo viaja por gen{u}
  // La recta por el origen con dirección u es un subespacio: escalar u nunca saca a la sonda de ella.
  //   tiro { q, u, P, r }
  const PS = caja(-8, 8, -5, 5, 26, 22, 18, 15);
  XG.tiros('le-sonda-recta', {
    perilla: () => ({ et: 'k: la sonda va a k·u', min: -4, max: 5, cara: v => v, lee: v => `k = ${v}` }),
    meta: t => t.r, alto: 190, ms: 1500, pie: 'Fija k y suelta la sonda.',
    dib(t, v, K, p, f) {
      const O = [PS.X(0), PS.Y(0)], L = Math.min(t.u[0] ? 8 / Math.abs(t.u[0]) : 99, t.u[1] ? 5 / Math.abs(t.u[1]) : 99);
      let h = cuadro(K, PS) + K.l(PS.X(-L * t.u[0]), PS.Y(-L * t.u[1]), PS.X(L * t.u[0]), PS.Y(L * t.u[1]), 'lm d')
        + LK.flecha(K, ...O, PS.X(t.u[0]), PS.Y(t.u[1]), 'lg', 'u') + K.c(PS.X(t.P[0]), PS.Y(t.P[1]), 7, 'fo') + K.t(PS.X(t.P[0]), PS.Y(t.P[1]) - 11, 'estación', 's to');
      if (v == null) return h;
      const x = v * t.u[0] * f, y = v * t.u[1] * f, bien = v === t.r, cx = Math.max(-8, Math.min(8, x)), cy = Math.max(-5, Math.min(5, y));
      return h + K.l(...O, PS.X(cx), PS.Y(cy), 'la gr') + K.c(PS.X(cx), PS.Y(cy), 6, f >= 1 ? (bien ? 'fo' : 'ff') : 'fA')
        + K.f(f * 3 - 2, K.t(332, 186, `${v}·u = (${sg(v * t.u[0])}, ${sg(v * t.u[1])})`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => `Con k = ${v} la sonda queda en (${sg(v * t.u[0])}, ${sg(v * t.u[1])}): sigue en la recta, pero no en la estación.`,
    cuenta: t => `$${t.r}\\,(${t.u.join(', ')}) = (${t.P.join(', ')})$`,
  });
})();
