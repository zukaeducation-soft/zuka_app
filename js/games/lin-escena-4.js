// Álgebra Lineal · juegos de la lección lin-4 «Sistemas y matriz aumentada» (spec 2026-12-07-curso-algebra-lineal).
// Una ecuación lineal es una recta (con tres incógnitas, un plano); el sistema se guarda en su matriz aumentada y su solución es
// lo común a todas las ecuaciones. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujo con el kit LK y las
// piezas XPK; sin lienzo ni colores propios.
(() => {
  const F = LK.F, sg = LK.menos;
  // Ecuación con sus coeficientes: eq([2, −1], 3) → «2x − y = 3» (texto de la escena); tex = true para KaTeX.
  const eq = (cs, c, vs = 'xyz', tex = false) => {
    const m = tex ? '-' : '−';
    let s = '';
    cs.forEach((a, i) => {
      if (!a) return;
      const t = `${Math.abs(a) === 1 ? '' : Math.abs(a)}${vs[i]}`;
      s += s ? `${a < 0 ? ` ${m} ` : ' + '}${t}` : `${a < 0 ? m : ''}${t}`;
    });
    return `${s || '0'} = ${tex ? c : sg(c)}`;
  };
  const eqT = (cs, c, vs) => eq(cs, c, vs, true);
  // Trozo de la recta ax + by = c que cabe en el cuadro del plano, o null.
  function trozo(a, b, c, P) {
    const q = [], mete = (x, y) => { if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) q.push([x, y]); };
    if (Math.abs(b) > 1e-12) { mete(P.x0, (c - a * P.x0) / b); mete(P.x1, (c - a * P.x1) / b); }
    if (Math.abs(a) > 1e-12) { mete((c - b * P.y0) / a, P.y0); mete((c - b * P.y1) / a, P.y1); }
    let mejor = null, d = 0;
    q.forEach(u => q.forEach(w => { const e = Math.hypot(u[0] - w[0], u[1] - w[1]); if (e > d + 1e-9) { d = e; mejor = [u, w]; } }));
    return mejor;
  }
  const recta = (K, P, a, b, c, cls) => { if (!a && !b) return ''; const s = trozo(a, b, c, P); return s ? K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls) : ''; };
  // Casos de un sistema 2×2 [[a, b, c], [d, e, f]]: 'una' (con el punto exacto), 'ninguna' o 'infinitas'.
  const caso = ([a, b, c], [d, e, f]) => {
    const D = a * e - b * d;
    if (D) return { caso: 'una', x: F(c * e - b * f, D), y: F(a * f - c * d, D) };
    return { caso: a * f === c * d && b * f === c * e ? 'infinitas' : 'ninguna' };
  };
  // Fondo suave de una fila de LK.mat (mismas medidas que el kit).
  const filaR = (K, x, y, M, o, i, cls) => K.r(x + 4, y + 4 + i * (o.h || 22), LK.matW(M, o) - 8, o.h || 22, cls, 4);
  const lineas = ['la', 'lg', 'lo'], textos = ['ta', 'tg', 'to'];

  // ------------------------------------------------------------------- tres rectas que pasan por un mismo punto
  // Un sistema de tres ecuaciones con dos incógnitas (y su matriz aumentada 3×3); se arrastra el punto a la solución.
  //   v { x, y }   params { E: [[a, b, c] × 3], sol: [x, y], ini: [x, y], mira (aviso cuando no cumple ninguna), ok }
  const PT = LK.plano({ x0: 0, x1: 8, y0: 0, y1: 7 }, 22, 206, 24);
  const OT = { w: 30, h: 26 };
  const cumple = (E, x, y) => E.map(([a, b, c]) => a * x + b * y === c);
  XG.figura('ls-tres-rectas', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [0, 0], max: [8, 7], paso: 1, en: v => [PT.X(v.x), PT.Y(v.y)], de: (x, y) => [(x - PT.ox) / PT.u, (PT.oy - y) / PT.u] }],
    ok: (v, p) => v.x === p.sol[0] && v.y === p.sol[1],
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$(x, y) = (${p.sol.join(', ')})$`,
    alto: () => 230, pie: 'Arrastra el punto que brilla.',
    dib(v, K, p, f) {
      const x = Math.round(v.x), y = Math.round(v.y), M = p.E, c = cumple(M, x, y), mx = 228, my = 40;
      let h = LK.rejilla(K, PT) + M.map(([a, b, cc], i) => recta(K, PT, a, b, cc, `${lineas[i]} gr`)).join('');
      h += K.t(mx + LK.matW(M, OT) / 2, 24, '[A | b]', 's tm');
      h += K.f(f, M.map((_, i) => filaR(K, mx, my, M, OT, i, c[i] ? 'fho' : 'fh')).join(''));
      h += LK.mat(K, mx, my, M, { ...OT, aug: 2, cls: i => textos[i] });
      M.forEach(([a, b, cc], i) => { const va = a * x + b * y; h += K.f(f, K.t(mx + LK.matW(M, OT) / 2, my + 120 + i * 18, `F${'₁₂₃'[i]}: ${sg(va)} ${c[i] ? '✓' : `≠ ${sg(cc)}`}`, `s ${c[i] ? 'to' : 'tf'}`)); });
      return h + K.f(f, K.c(PT.X(p.sol[0]), PT.Y(p.sol[1]), 7, 'fo'));
    },
    lee: (v, p) => p.E.map(([a, b]) => `$${a} \\cdot ${v.x} + ${b < 0 ? `(${b})` : b} \\cdot ${v.y} = ${a * v.x + b * v.y}$`).join(', '),
    aviso: (v, p) => {
      const c = cumple(p.E, v.x, v.y), si = c.map((z, i) => (z ? `F${i + 1}` : '')).filter(Boolean), no = c.map((z, i) => (z ? '' : `F${i + 1}`)).filter(Boolean);
      return si.length ? `Ese punto cumple ${si.join(' y ')}, pero no ${no.join(' ni ')}: la solución tiene que estar en las tres rectas.` : p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- escribir la matriz aumentada
  // Ecuaciones desordenadas (términos a los dos lados, incógnitas que faltan) y su matriz aumentada con huecos.
  //   params { E: [texto de cada ecuación], M: [[a, b, c, d] × 3] la aumentada, huecos: [[i, j], …], fichas (sobrantes),
  //            mira: [aviso por hueco], trampas: { 'k:ficha': aviso }, ok }
  const MA = { w: 46, h: 38 }, MX = 75, MY = 74;
  const celda = (i, j) => ({ x: MX + 7 + j * MA.w + MA.w / 2, y: MY + 4 + i * MA.h + MA.h / 2 });
  XG.rotula('ls-arma-aumentada', {
    slots: p => p.huecos.map(([i, j]) => ({ ...celda(i, j), w: 42, h: 34 })),
    fichas: p => [...p.huecos.map(([i, j]) => LK.ftxt(p.M[i][j])), ...p.fichas],
    metas: p => p.huecos.map(([i, j]) => LK.ftxt(p.M[i][j])),
    texto: p => `$\\left[\\begin{array}{ccc|c} ${p.M.map(r => r.join(' & ')).join(' \\\\ ')} \\end{array}\\right]$`,
    alto: () => 214,
    fondo(K, p, f) {
      const hueco = (i, j) => p.huecos.some(([a, b]) => a === i && b === j);
      let h = p.E.map((e, i) => K.t(8, 16 + i * 18, e, 's', 'start')).join('');
      h += ['x', 'y', 'z', 'b'].map((e, j) => K.t(celda(0, j).x, MY - 6, e, 's tm')).join('');
      h += LK.mat(K, MX, MY, p.M.map((r, i) => r.map((e, j) => (hueco(i, j) ? '' : e))), { ...MA, aug: 3 });
      return h + K.f(f, K.t(170, MY + 132, 'cada fila, una ecuación; cada columna, una incógnita', 's to'));
    },
    aviso: (q, p) => { const m = p.huecos.map(([i, j]) => LK.ftxt(p.M[i][j])), k = m.findIndex((x, i) => q[i][0] !== x); return p.trampas?.[`${k}:${q[k][0]}`] || p.mira[k]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- los tres casos, desde la matriz
  // Tres matrices aumentadas 2×3; a cada una se le arrastra cuántas soluciones tiene. Al comprobar se dibujan sus rectas.
  //   params { sis: [[[a, b, c], [d, e, f]] × 3], fichas (sobrantes), mira: [aviso por sistema], trampas, ok }
  const NOM = { una: 'una', ninguna: 'ninguna', infinitas: 'infinitas' };
  const yC = i => 12 + i * 72, OC = { w: 28, h: 22 };
  const PM = (i) => LK.plano({ x0: -4, x1: 4, y0: -3, y1: 3 }, 168, yC(i) + 30, 8);
  XG.rotula('ls-casos-rectas', {
    slots: p => p.sis.map((_, i) => ({ x: 280, y: yC(i) + 28, w: 96, h: 36 })),
    fichas: p => [...p.sis.map(s => NOM[caso(...s).caso]), ...p.fichas],
    metas: p => p.sis.map(s => NOM[caso(...s).caso]),
    texto: p => p.sis.map(s => NOM[caso(...s).caso]).join('; '), alto: () => 226,
    fondo: (K, p, f) => p.sis.map((s, i) => {
      const P = PM(i), r = caso(...s);
      return (i ? K.l(8, yC(i) - 8, 332, yC(i) - 8, 'ls') : '') + LK.mat(K, 22, yC(i) + 4, s, { ...OC, aug: 2 })
        + K.r(132, yC(i) + 4, 72, 52, 'fc', 4)
        + K.f(f, recta(K, P, ...s[0], 'la gr') + recta(K, P, ...s[1], r.caso === 'infinitas' ? 'lg gr d' : 'lg gr')
          + (r.caso === 'una' && Math.abs(LK.F.val(r.x)) <= 4 && Math.abs(LK.F.val(r.y)) <= 3 ? K.c(P.X(LK.F.val(r.x)), P.Y(LK.F.val(r.y)), 3, 'fo') : ''));
    }).join(''),
    aviso: (q, p) => { const m = p.sis.map(s => NOM[caso(...s).caso]), k = m.findIndex((x, i) => q[i][0] !== x); return p.trampas?.[`${k}:${q[k][0]}`] || p.mira[k]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------- una casilla de la matriz mueve la recta
  // Matriz [[a, b, c], [d, A, B]]: se eligen A y B con dos reglas y la segunda recta se mueve en vivo. caso 'infinitas' o
  // 'ninguna'.  v { A, B }   params { L: [a, b, c], d, A0, B0, rA: [min, max], rB: [min, max], caso, paralela (aviso cuando
  // ya son paralelas pero falta el término), cruza (aviso cuando se cruzan), misma (aviso si coinciden y se pedía ninguna), ok }
  const PA = LK.plano({ x0: -4, x1: 8, y0: -2, y1: 5 }, 84, 110, 18), OA = { w: 30, h: 26 };
  XG.figura('ls-ajusta-casilla', {
    ini: p => ({ A: p.A0, B: p.B0 }),
    manijas: p => [{ k: 'A', min: p.rA[0], max: p.rA[1], paso: 1, et: 'casilla de y en la fila 2' }, { k: 'B', min: p.rB[0], max: p.rB[1], paso: 1, et: 'casilla b de la fila 2' }],
    ok: (v, p) => caso(p.L, [p.d, v.A, v.B]).caso === p.caso,
    sol: p => { const k = p.d / p.L[0]; return p.caso === 'infinitas' ? { A: k * p.L[1], B: k * p.L[2] } : { A: k * p.L[1], B: k * p.L[2] + (k * p.L[2] + 2 <= p.rB[1] ? 2 : -2) }; },
    texto: p => { const k = p.d / p.L[0]; return p.caso === 'infinitas' ? `$A = ${k * p.L[1]}$ y $B = ${k * p.L[2]}$` : `$A = ${k * p.L[1]}$ y cualquier $B \\neq ${k * p.L[2]}$`; },
    alto: () => 290,
    dib(v, K, p, f) {
      const A = Math.round(v.A), B = Math.round(v.B), [a, b, c] = p.L, r = caso(p.L, [p.d, A, B]);
      let h = LK.rejilla(K, PA) + recta(K, PA, a, b, c, 'la gr') + recta(K, PA, p.d, A, B, r.caso === 'infinitas' ? 'lg gr d' : 'lg gr');
      h += LK.mat(K, 236, 30, [[a, b, c], [p.d, A, B]], { ...OA, aug: 2, cls: i => (i ? 'tg' : 'ta'), fila: i => (i ? 'fhg' : '') });
      h += K.t(282, 18, '[A | b]', 's tm');
      const dice = r.caso === 'una' ? `se cortan en (${LK.ftxt(r.x)}, ${LK.ftxt(r.y)}): una solución` : r.caso === 'ninguna' ? 'paralelas: ninguna solución' : 'la misma recta: infinitas soluciones';
      return h + K.f(f, K.t(170, 166, dice, `s ${r.caso === p.caso ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `Fila 2: $${eqT([p.d, v.A], v.B)}$; fila 1: $${eqT(p.L.slice(0, 2), p.L[2])}$`,
    aviso: (v, p) => { const r = caso(p.L, [p.d, v.A, v.B]).caso; return r === 'una' ? p.cruza : r === 'infinitas' ? p.misma : p.paralela; },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- sistemas equivalentes: las mismas soluciones
  // El sistema S (dos rectas que se cortan en un punto) y el sistema T, al que le falta el término c de su primera fila.
  //   v { c }   params { S: [[a, b, c] × 2], T: [[a, b], [a, b, c]], c0, rc: [min, max], mira, ok }
  const PE = LK.plano({ x0: -2, x1: 8, y0: -1, y1: 7 }, 52, 178, 19), OE = { w: 28, h: 22 };
  const cS = p => { const r = caso(...p.S); return [LK.F.val(r.x), LK.F.val(r.y)]; };
  const cBuena = p => { const [x, y] = cS(p); return p.T[0][0] * x + p.T[0][1] * y; };
  XG.figura('ls-equivalente', {
    ini: p => ({ c: p.c0 }),
    manijas: p => [{ k: 'c', min: p.rc[0], max: p.rc[1], paso: 1, et: 'c, el término de la fila 1 de T' }],
    ok: (v, p) => v.c === cBuena(p),
    sol: p => ({ c: cBuena(p) }),
    texto: p => `$c = ${cBuena(p)}$`,
    alto: () => 262,
    dib(v, K, p, f) {
      const c = Math.round(v.c), [x, y] = cS(p), T = [[...p.T[0], c], p.T[1]], r = caso(...T);
      let h = LK.rejilla(K, PE) + p.S.map(s => recta(K, PE, ...s, 'lm d')).join('') + recta(K, PE, ...T[0], 'la gr') + recta(K, PE, ...T[1], 'lg gr');
      h += K.c(PE.X(x), PE.Y(y), 5, 'fk');
      h += K.t(260, 16, 'S', 's tm') + LK.mat(K, 222, 22, p.S, { ...OE, aug: 2 });
      h += K.t(260, 96, 'T', 's tm') + LK.mat(K, 222, 102, T, { ...OE, aug: 2, cls: i => (i ? 'tg' : 'ta') });
      const igual = r.caso === 'una' && LK.F.val(r.x) === x && LK.F.val(r.y) === y;
      return h + K.f(f, K.t(260, 166, r.caso === 'una' ? `T: (${LK.ftxt(r.x)}, ${LK.ftxt(r.y)})` : 'T: sin un solo punto', `s ${igual ? 'to' : 'tf'}`)
        + K.t(260, 182, `S: (${x}, ${y})`, 's tm') + K.t(260, 198, igual ? 'equivalentes' : 'no equivalentes', `s ${igual ? 'to' : 'tf'}`));
    },
    lee: (v, p) => { const [x, y] = cS(p), [a, b] = p.T[0]; return `En la solución de S: $${a} \\cdot ${x} + ${b < 0 ? `(${b})` : b} \\cdot ${y} = ${a * x + b * y}$; tu $c = ${v.c}$`; },
    aviso: (v, p) => `${p.mira} Con c = ${sg(v.c)} la primera recta de T no pasa por la solución de S.`,
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- tres planos: la recta común perfora el tercero
  // Dos planos se cortan en la recta P(t) = P0 + t·d; se desliza el punto por ella hasta que caiga en el tercer plano.
  //   v { t }   params { pl: [[a, b, c, d] × 3] (el tercero es el que se perfora), P0, dir, t, t0, rt: [min, max],
  //            nom: [texto de cada plano], mira, ok }
  const C3 = LK.p3({ cx: 150, cy: 132, u: 19, az: 38, el: 24 });
  const PtE = (p, t) => p.P0.map((x, i) => x + t * p.dir[i]);
  const evalP = (pl, X) => pl[0] * X[0] + pl[1] * X[1] + pl[2] * X[2];
  // Un trozo del plano ax + by + cz = d alrededor de su punto más cercano a Q (dos direcciones dentro del plano).
  const parche = (K, pl, Q, cls, t) => {
    const n = pl.slice(0, 3), k = (pl[3] - evalP(pl, Q)) / evalP(pl, n), o = Q.map((x, i) => x + k * n[i]);
    const ref = Math.abs(n[2]) < 0.9 * Math.hypot(...n) ? [0, 0, 1] : [1, 0, 0];
    const u = [n[1] * ref[2] - n[2] * ref[1], n[2] * ref[0] - n[0] * ref[2], n[0] * ref[1] - n[1] * ref[0]], nu = Math.hypot(...u);
    const w = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]], nw = Math.hypot(...w);
    return LK.plano3(K, C3, u.map(x => x / nu), w.map(x => x / nw), o, cls, t);
  };
  XG.figura('ls-recta-perfora', {
    ini: p => ({ t: p.t0 }),
    manijas: p => [{ k: 't', min: p.rt[0], max: p.rt[1], paso: 1, et: 't: el punto camina por la recta común' }],
    ok: (v, p) => v.t === p.t,
    sol: p => ({ t: p.t }),
    texto: p => `$t = ${p.t}$: el punto $(${PtE(p, p.t).join(', ')})$`,
    alto: () => 270,
    dib(v, K, p, f) {
      const t = Math.round(v.t), X = PtE(p, t), Xs = PtE(p, p.t), [p1, p2, p3] = p.pl;
      let h = LK.ejes3(K, C3, 4) + parche(K, p1, Xs, 'fa', 2.6) + parche(K, p2, Xs, 'fg', 2.6) + K.f(0.35 + 0.65 * f, parche(K, p3, Xs, 'fo', 2.2));
      h += LK.recta3(K, C3, p.P0, p.dir, p.rt[0] - 0.5, p.rt[1] + 0.5, 'lm gr');
      const q = C3.P(X), val = evalP(p3, X), si = val === p3[3];
      h += K.c(q[0], q[1], 6, 'fA');
      h += p.nom.map((s, i) => K.t(8, 16 + i * 18, s, `s ${['ta', 'tg', 'to'][i]}`, 'start')).join('');
      h += K.t(332, 16, `P = (${X.map(sg).join(', ')})`, 's', 'end');
      return h + K.f(f, K.t(332, 34, `en Π₃: ${sg(val)} ${si ? '✓' : `≠ ${sg(p3[3])}`}`, `s ${si ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const X = PtE(p, v.t), [a, b, c] = p.pl[2]; return `$P = (${X.join(', ')})$; en $\\Pi_3$: $${a} \\cdot ${X[0] < 0 ? `(${X[0]})` : X[0]} + ${b < 0 ? `(${b})` : b} \\cdot ${X[1] < 0 ? `(${X[1]})` : X[1]} + ${c} \\cdot ${X[2] < 0 ? `(${X[2]})` : X[2]} = ${evalP(p.pl[2], X)}$`; },
    aviso: (v, p) => { const X = PtE(p, v.t); return `${p.mira} En t = ${sg(v.t)} el punto da ${sg(evalP(p.pl[2], X))} en la ecuación de Π₃, no ${sg(p.pl[2][3])}.`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: dos caminos que se cruzan
  // Dos caminos son dos rectas. Se fija la x del cruce y al soltar un carro avanza por el camino 1 hasta esa x.
  //   tiro { q, r1: [a, b, c], r2: [a, b, c], x, et }
  const PC = LK.plano({ x0: 0, x1: 11, y0: 0, y1: 8 }, 30, 196, 24);
  const yEn = ([a, b, c], x) => F.div(F.sub(c, F.mul(a, x)), b);
  XG.tiros('ls-cruce-caminos', {
    perilla: () => ({ et: 'x del cruce', min: 0, max: 10, cara: v => v, lee: v => `x = ${v}` }),
    meta: t => t.x, alto: 214, ms: 1600, pie: 'Fija la x del cruce y suelta: el carro va por el camino 1.',
    dib(t, v, K, p, f) {
      let h = LK.rejilla(K, PC) + recta(K, PC, ...t.r1, 'la gr') + recta(K, PC, ...t.r2, 'lg gr')
        + K.t(332, 16, `camino 1: ${eq(t.r1.slice(0, 2), t.r1[2])}`, 's ta', 'end') + K.t(332, 34, `camino 2: ${eq(t.r2.slice(0, 2), t.r2[2])}`, 's tg', 'end');
      if (v == null) return h;
      const xs = v * f, ys = (t.r1[2] - t.r1[0] * xs) / t.r1[1], x0 = 0, y0 = t.r1[2] / t.r1[1];
      h += K.l(PC.X(x0), PC.Y(y0), PC.X(xs), PC.Y(ys), 'la gr d');
      h += K.r(PC.X(xs) - 8, PC.Y(ys) - 6, 16, 12, 'fA', 3);
      if (f < 1) return h;
      const y1 = yEn(t.r1, v), y2 = yEn(t.r2, v), si = LK.F.eq(y1, y2);
      return h + K.l(PC.X(v), PC.Y(0), PC.X(v), PC.Y(8), 'lm d') + K.c(PC.X(v), PC.Y(LK.F.val(y2)), 5, si ? 'fo' : 'fF')
        + K.t(332, 52, si ? `se cruzan en (${v}, ${LK.ftxt(y1)})` : `camino 1: y = ${LK.ftxt(y1)}; camino 2: y = ${LK.ftxt(y2)}`, `s ${si ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => `En x = ${v} el camino 1 va en y = ${LK.ftxt(yEn(t.r1, v))} y el camino 2 en y = ${LK.ftxt(yEn(t.r2, v))}: ahí no se cruzan.`,
    cuenta: t => `$${eqT(t.r1.slice(0, 2), t.r1[2])}$ y $${eqT(t.r2.slice(0, 2), t.r2[2])}$ $\\Rightarrow$ $x = ${t.x}$, $y = ${LK.ftex(yEn(t.r1, t.x))}$`,
  });
})();
