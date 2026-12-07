// Álgebra Lineal · juegos de la lección lin-37 «Formas cuadráticas y cónicas» (spec 2026-12-07-curso-algebra-lineal).
// Una forma cuadrática q(x) = xᵀAx tiene su matriz simétrica; girar los ejes a los vectores propios de A borra el término
// cruzado, y sus valores propios dicen la forma de las curvas y superficies de nivel. Armazones de figura-kit.js (XG.figura,
// XG.rotula, XG.tiros) con el kit LK y las piezas XPK; cuentas exactas con LK.F. Sin lienzo ni colores propios.
(() => {
  const F = LK.F, sg = x => LK.menos(String(x)), r2 = x => sg(Math.round(x * 100) / 100 + 0);
  const rad = g => g * Math.PI / 180;
  const ang = d => ((Math.round(Math.atan2(d[1], d[0]) * 180 / Math.PI) % 360) + 360) % 360;
  const num = M => M.map(r => r.map(x => F.val(x)));
  const qN = (A, d) => A[0][0] * d[0] * d[0] + 2 * A[0][1] * d[0] * d[1] + A[1][1] * d[1] * d[1];
  const vtx = v => `(${v.map(x => LK.ftxt(x)).join(', ')})`;
  const tt = s => { const [a, b] = s.replace('−', '-').split('/'); return b ? LK.ftex(F(+a, +b)) : a; };
  // Polinomio a x² + b xy + c y² en texto de la escena (con «−») o en TeX.
  const forma = ([a, b, c], tex = false) => {
    const m = tex ? '-' : '−', sq = tex ? '^2' : '²';
    let s = '';
    [[a, `x${sq}`], [b, 'xy'], [c, `y${sq}`]].forEach(([k, t]) => {
      if (!k) return;
      const n = `${Math.abs(k) === 1 ? '' : Math.abs(k)}${t}`;
      s += s ? ` ${k < 0 ? m : '+'} ${n}` : `${k < 0 ? m : ''}${n}`;
    });
    return s || '0';
  };
  // Curva de nivel xᵀAx = c (A numérica 2×2): en cada dirección d, el radio r con r²·q(d) = c; se corta donde se sale de R.
  function nivel(K, P, A, c, cls, R) {
    let h = '', seg = [];
    const cierra = () => { if (seg.length > 1) h += K.pl(seg, cls); seg = []; };
    for (let k = 0; k <= 240; k++) {
      const a = rad(k * 1.5), d = [Math.cos(a), Math.sin(a)], q = qN(A, d);
      if (q * c > 1e-9 && Math.sqrt(c / q) <= R) { const r = Math.sqrt(c / q); seg.push([P.X(r * d[0]), P.Y(r * d[1])]); } else cierra();
    }
    cierra();
    return h;
  }
  const eje = (K, P, d, cls) => {
    const L = Math.hypot(d[0], d[1]), u = [d[0] / L, d[1] / L];
    const lim = s => Math.min(...[0, 1].map(i => (Math.abs(u[i]) < 1e-9 ? Infinity : (s * u[i] > 0 ? [P.x1, P.y1][i] : -[P.x0, P.y0][i]) / Math.abs(u[i]))));
    const a = lim(1), b = lim(-1);
    return K.l(P.X(u[0] * a), P.Y(u[1] * a), P.X(-u[0] * b), P.Y(-u[1] * b), cls);
  };
  const corchetes = (K, x0, x1, y0, y1) => K.pl([[x0 + 6, y0], [x0, y0], [x0, y1], [x0 + 6, y1]], 'lk-cb') + K.pl([[x1 - 6, y0], [x1, y0], [x1, y1], [x1 - 6, y1]], 'lk-cb');
  const aviso1 = (q, p) => { const i = (p.metas || metasF(p)).findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };

  // ------------------------------------------------------------- la matriz de la forma: el término cruzado se reparte
  // q = a x² + b xy + c y²; se arrastran las cuatro entradas de su matriz simétrica. Al comprobar salen dos curvas de nivel.
  //   params { co: [a, b, c], niveles: [c₁, c₂], fichas, mira, trampas, ok } (metas = [a, b/2, b/2, c])
  const metasF = p => [p.co[0], F(p.co[1], 2), F(p.co[1], 2), p.co[2]].map(x => LK.ftxt(x));
  const PF = LK.plano({ x0: -3.2, x1: 3.2, y0: -3.2, y1: 3.2 }, 274, 126, 17);
  XG.rotula('lq-forma-matriz', {
    slots: () => [{ x: 108, y: 82, w: 54, h: 38 }, { x: 170, y: 82, w: 54, h: 38 }, { x: 108, y: 130, w: 54, h: 38 }, { x: 170, y: 130, w: 54, h: 38 }],
    fichas: p => p.fichas, metas: p => metasF(p), alto: () => 220,
    texto: p => { const m = metasF(p).map(tt); return `$A = \\begin{bmatrix} ${m[0]} & ${m[1]} \\\\ ${m[2]} & ${m[3]} \\end{bmatrix}$`; },
    fondo(K, p, f) {
      const m = metasF(p), A = [[p.co[0], p.co[1] / 2], [p.co[1] / 2, p.co[2]]];
      let h = K.t(170, 22, `q(x, y) = ${forma(p.co)}`, '') + K.t(70, 112, 'A =', 'tm', 'end') + corchetes(K, 76, 202, 58, 154)
        + K.t(140, 186, 'q = xᵀ A x', 's tm') + K.t(140, 204, 'A simétrica: a₁₂ = a₂₁', 's tm');
      return h + K.f(f, K.l(PF.X(-3.2), PF.Y(0), PF.X(3.2), PF.Y(0), 'ls') + K.l(PF.X(0), PF.Y(-3.2), PF.X(0), PF.Y(3.2), 'ls')
        + p.niveles.map((c, i) => nivel(K, PF, A, c, i ? 'lg' : 'la', 3.2)).join('')
        + K.t(274, 196, `curvas q = ${p.niveles.join(' y ')}`, 's tm') + K.t(274, 214, `a₁₂ = a₂₁ = ${m[1]} ✓`, 's to'));
    },
    aviso: aviso1, bien: p => p.ok,
  });

  // ------------------------------------------------------------- girar los ejes hasta borrar el término cruzado
  // Una cónica xᵀAx = c y unos ejes nuevos y₁, y₂ que se giran (de 15 en 15 grados). En los ejes de A el término y₁y₂ se va.
  //   params { A, c, ev: [dos vectores propios enteros], ini, R, mira, ok }
  const PG = LK.plano({ x0: -5.4, x1: 5.4, y0: -4.1, y1: 4.1 }, 170, 132, 30);
  const giro = (A, t) => { const e1 = [Math.cos(rad(t)), Math.sin(rad(t))], e2 = [-e1[1], e1[0]];
    const B = (u, w) => u[0] * (A[0][0] * w[0] + A[0][1] * w[1]) + u[1] * (A[1][0] * w[0] + A[1][1] * w[1]);
    return [B(e1, e1), 2 * B(e1, e2), B(e2, e2)]; };
  const angs180 = p => p.ev.map(e => ang(e) % 180);
  const limpio = x => (Math.abs(x) < 1e-9 ? 0 : x);
  XG.figura('lq-gira-conica', {
    ini: p => ({ t: p.ini }),
    manijas: () => [{ k: 't', min: 0, max: 165, paso: 15, rot: () => 'y₁', en: v => [PG.X(3 * Math.cos(rad(v.t))), PG.Y(3 * Math.sin(rad(v.t)))],
      de: (x, y) => { let a = Math.atan2(PG.oy - y, x - PG.ox) * 180 / Math.PI; if (a < -7.5) a += 180; if (a >= 172.5) a -= 180; if (a < -7.5) a += 180; return a; } }],
    ok: (v, p) => angs180(p).includes(v.t),
    sol: p => ({ t: Math.min(...angs180(p)) }),
    texto: p => { const t = Math.min(...angs180(p)), [a, , c] = giro(num(p.A), t); return `$\\theta = ${t}^\\circ$: $${Math.round(a)}y_1^2 ${c < 0 ? '-' : '+'} ${Math.abs(Math.round(c))}y_2^2 = ${p.c}$`; },
    alto: () => 264, pie: 'Gira el eje y₁: el y₂ lo acompaña.',
    dib(v, K, p, f) {
      const A = num(p.A), e1 = [Math.cos(rad(v.t)), Math.sin(rad(v.t))];
      let h = LK.rejilla(K, PG, { sin: true }) + nivel(K, PG, A, p.c, 'lf gr', 5.4)
        + K.t(8, 18, `${forma([A[0][0], 2 * A[0][1], A[1][1]])} = ${p.c}`, 's tf', 'start');
      h += eje(K, PG, e1, 'la') + eje(K, PG, [-e1[1], e1[0]], 'lg')
        + K.t(PG.X(4.6 * e1[0]) + 6, PG.Y(4.6 * e1[1]) - 6, 'y₁', 's ta', 'start') + K.t(PG.X(-3.6 * e1[1]) + 6, PG.Y(3.6 * e1[0]) - 6, 'y₂', 's tg', 'start');
      const [a, b, c] = giro(A, v.t).map(limpio), bien = angs180(p).includes(v.t);
      return h + K.f(f, K.r(150, 236, 182, 24, 'fc', 6) + K.t(241, 253, `${r2(a)}y₁² ${b < 0 ? '−' : '+'} ${r2(Math.abs(b))}y₁y₂ ${c < 0 ? '−' : '+'} ${r2(Math.abs(c))}y₂²`, `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => { const [a, b, c] = giro(num(p.A), v.t).map(limpio); return `Con $\\theta = ${v.t}^\\circ$: $${r2(a).replace('−', '-')}y_1^2 ${b < 0 ? '-' : '+'} ${r2(Math.abs(b))}y_1y_2 ${c < 0 ? '-' : '+'} ${r2(Math.abs(c))}y_2^2 = ${p.c}$`; },
    aviso: (v, p) => `${p.mira} Con θ = ${v.t}° el término y₁y₂ todavía vale ${r2(limpio(giro(num(p.A), v.t)[1]))}.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- la frontera de lo definido positivo
  // q = a x² + 2k·xy + d y², con k ≥ 0 en una regla. Las curvas de nivel pasan de elipses a rectas y a hipérbolas.
  //   params { a, d, k (solución), ini, max, menos, mas, ok }
  const PD = LK.plano({ x0: -7, x1: 7, y0: -4.4, y1: 4.4 }, 170, 116, 22);
  const lams = (p, k) => { const m = (p.a + p.d) / 2, r = Math.sqrt(((p.a - p.d) / 2) ** 2 + k * k); return [m + r, m - r]; };
  XG.figura('lq-frontera-definida', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'k, la mitad del coeficiente de xy' }],
    ok: (v, p) => v.k === p.k,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: $\\det A = ${p.a} \\cdot ${p.d} - ${p.k}^2 = 0$`,
    alto: () => 272,
    dib(v, K, p, f) {
      const k = Math.round(v.k), A = [[p.a, k], [k, p.d]], [l1, l2] = lams(p, k), det = p.a * p.d - k * k;
      let h = K.l(PD.X(-7), PD.Y(0), PD.X(7), PD.Y(0), 'ls') + K.l(PD.X(0), PD.Y(-4.4), PD.X(0), PD.Y(4.4), 'ls')
        + [p.a * 1.5, p.a * 6].map((c, i) => nivel(K, PD, A, c, i ? 'la' : 'la gr', 5) + nivel(K, PD, A, -c, i ? 'lf' : 'lf gr', 5)).join('')
        + K.r(6, 4, 164, 24, 'fc', 6) + K.t(12, 21, `q = ${forma([p.a, 2 * k, p.d])}`, 's', 'start');
      return h + K.f(f, K.r(188, 4, 146, 44, 'fc', 6) + K.t(328, 21, `λ = ${r2(l1)} y ${r2(l2)}`, 's', 'end')
        + K.t(328, 40, `det A = ${sg(det)} ${det === 0 ? '✓' : '✗'}`, `s ${det === 0 ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const [l1, l2] = lams(p, v.k); return `$\\det A = ${p.a} \\cdot ${p.d} - ${v.k}^2 = ${p.a * p.d - v.k * v.k}$; $\\lambda \\approx ${r2(l1).replace('−', '-')}$ y $${r2(l2).replace('−', '-')}$`; },
    aviso: (v, p) => `${v.k < p.k ? p.menos : p.mas} Con k = ${v.k}, det A = ${sg(p.a * p.d - v.k * v.k)}.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- la ecuación en los ejes principales
  // Cónica xᵀAx = c con sus ejes y₁ (q₁) y y₂ (q₂) dibujados; se arrastran los coeficientes λ₁, λ₂ y los dos semiejes.
  //   params { A, c, q: [q1, q2], metas: [λ₁, λ₂, s₁, s₂], fichas, mira, trampas, ok }
  const plR = p => { const s = p.metas.slice(2).map(x => F.val(F(...x.replace('−', '-').split('/').map(Number)))), R = Math.max(...s) + 0.6; return [LK.plano({ x0: -R, x1: R, y0: -R, y1: R }, 86, 122, 70 / R), R, s]; };
  XG.rotula('lq-ecuacion-principal', {
    slots: () => [{ x: 212, y: 66, w: 52, h: 36 }, { x: 212, y: 112, w: 52, h: 36 }, { x: 296, y: 168, w: 52, h: 34 }, { x: 296, y: 212, w: 52, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 236,
    texto: p => `$${tt(p.metas[0])}y_1^2 + ${tt(p.metas[1])}y_2^2 = ${p.c}$; semiejes $${tt(p.metas[2])}$ y $${tt(p.metas[3])}$`,
    fondo(K, p, f) {
      const A = num(p.A), [PR, R, s] = plR(p), [q1, q2] = p.q, n1 = Math.hypot(...q1), n2 = Math.hypot(...q2);
      let h = K.t(240, 22, `${forma([A[0][0], 2 * A[0][1], A[1][1]])} = ${p.c}`, '')
        + K.l(PR.X(-R), PR.Y(0), PR.X(R), PR.Y(0), 'ls') + K.l(PR.X(0), PR.Y(-R), PR.X(0), PR.Y(R), 'ls')
        + eje(K, PR, q1, 'la') + eje(K, PR, q2, 'lg')
        + K.t(PR.X(0.86 * R * q1[0] / n1) + 6, PR.Y(0.86 * R * q1[1] / n1) - 4, 'y₁', 's ta', 'start') + K.t(PR.X(0.86 * R * q2[0] / n2) + 6, PR.Y(0.86 * R * q2[1] / n2) - 4, 'y₂', 's tg', 'start')
        + K.t(8, 228, `y₁ sobre ${vtx(q1)}, y₂ sobre ${vtx(q2)}`, 's tm', 'start')
        + K.t(244, 71, 'y₁²   +', '', 'start') + K.t(244, 117, `y₂²   = ${p.c}`, '', 'start')
        + K.t(174, 173, 'semieje en y₁:', 's tm', 'start') + K.t(174, 217, 'semieje en y₂:', 's tm', 'start');

      return h + K.f(f, nivel(K, PR, A, p.c, 'lo gr', R)
        + K.c(PR.X(s[0] * q1[0] / n1), PR.Y(s[0] * q1[1] / n1), 4, 'fO') + K.c(PR.X(s[1] * q2[0] / n2), PR.Y(s[1] * q2[1] / n2), 4, 'fO'));
    },
    aviso: aviso1, bien: p => p.ok,
  });

  // ------------------------------------------------------------- el vértice, en la rejilla de los ejes principales
  // La rejilla girada de los ejes y₁, y₂ (vectores propios de A); la cónica xᵀAx = c no se ve hasta comprobar. Se arrastra el
  // punto a un extremo del eje pedido.  params { A, c, q: [q1, q2], lam: [λ₁, λ₂], sols: [[a, b], …], trampas: [[a, b], …],
  // ini, mira, trampa, ok }
  const OV = [170, 131], UV = 26;
  const base = p => p.q.map(q => { const L = Math.hypot(...q); return [q[0] / L, q[1] / L]; });
  const pantalla = (p, a, b) => { const [e1, e2] = base(p); return [OV[0] + UV * (a * e1[0] + b * e2[0]), OV[1] - UV * (a * e1[1] + b * e2[1])]; };
  const esta = (L, a, b) => L.some(([x, y]) => x === a && y === b);
  XG.figura('lq-vertice-rotado', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: p => [{ k: ['a', 'b'], min: [-3, -3], max: [3, 3], paso: 1, en: v => pantalla(p, v.a, v.b),
      de: (x, y) => { const [e1, e2] = base(p), d = [(x - OV[0]) / UV, (OV[1] - y) / UV]; return [d[0] * e1[0] + d[1] * e1[1], d[0] * e2[0] + d[1] * e2[1]]; } }],
    ok: (v, p) => esta(p.sols, v.a, v.b),
    sol: p => ({ a: p.sols[0][0], b: p.sols[0][1] }),
    texto: p => `$(y_1, y_2) = (${p.sols.map(s => s.join(', ')).join(')$ o $(')})$`,
    alto: () => 262, pie: 'Arrastra el punto por la rejilla girada.',
    dib(v, K, p, f) {
      const [e1, e2] = base(p), A = num(p.A), q = p.lam[0] * v.a * v.a + p.lam[1] * v.b * v.b;
      let h = K.l(OV[0] - 150, OV[1], OV[0] + 150, OV[1], 'ls') + K.l(OV[0], OV[1] - 125, OV[0], OV[1] + 125, 'ls');
      for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) { const [x, y] = pantalla(p, a, b); h += K.c(x, y, 1.8, 'fM'); }
      const ex = (e, s) => [OV[0] + UV * 4 * s * e[0], OV[1] - UV * 4 * s * e[1]];
      h += K.l(...ex(e1, -1), ...ex(e1, 1), 'la') + K.l(...ex(e2, -1), ...ex(e2, 1), 'lg')
        + K.t(ex(e1, 1)[0] + 4, ex(e1, 1)[1] + 14, 'y₁', 's ta', 'start') + K.t(ex(e2, 1)[0] + 6, ex(e2, 1)[1] + 4, 'y₂', 's tg', 'start')
        + K.t(8, 18, `${forma([A[0][0], 2 * A[0][1], A[1][1]])} = ${p.c}`, 's', 'start');
      const [x, y] = pantalla(p, v.a, v.b), bien = esta(p.sols, v.a, v.b);
      h += K.l(OV[0], OV[1], x, y, 'lm d');
      return h + K.f(f, nivel(K, LK.plano({ x0: -6, x1: 6, y0: -5, y1: 5 }, OV[0], OV[1], UV), A, p.c, 'lo gr', 5)
        + p.sols.map(([a, b]) => K.c(...pantalla(p, a, b), 5, 'fO')).join('')
        + K.r(186, 232, 148, 26, 'fc', 6) + K.t(328, 250, `q(${v.a}, ${v.b}) = ${sg(q)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${p.lam[0]}y_1^2 + ${p.lam[1]}y_2^2 = ${p.lam[0]} \\cdot ${v.a * v.a} + ${p.lam[1]} \\cdot ${v.b * v.b} = ${p.lam[0] * v.a * v.a + p.lam[1] * v.b * v.b}$`,
    aviso: (v, p) => (esta(p.trampas, v.a, v.b) ? p.trampa : `${p.mira} Ahí la forma vale ${p.lam[0] * v.a * v.a + p.lam[1] * v.b * v.b}, no ${p.c}, o el punto no está en el eje pedido.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- superficies de nivel en el espacio
  // Forma de tres variables con su matriz A y tres direcciones propias; se arrastra el valor propio de cada una. Al comprobar
  // sale la superficie de nivel q = c en sus ejes.  params { A, dirs: [tres vectores], c, metas: [λ, λ, λ], fichas, sup, mira, trampas, ok }
  const C3 = LK.p3({ cx: 90, cy: 128, u: 22, az: 30, el: 20 });
  // Superficie Σ λᵢ yᵢ² = c dibujada por anillos alrededor del eje de mayor |λ| con signo propio (dos hojas o elipsoide).
  function cuadrica(K, p) {
    const L = p.metas.map(s => Number(s.replace('−', '-'))), e = p.dirs.map(d => { const n = Math.hypot(...d); return d.map(x => x / n); });
    const pos = L.map((l, i) => i).filter(i => L[i] * p.c > 0), neg = L.map((l, i) => i).filter(i => L[i] * p.c < 0);
    const pt = y => [0, 1, 2].map(j => y[0] * e[0][j] + y[1] * e[1][j] + y[2] * e[2][j]);
    let h = '';
    const anillo = (fijo, s, otros, rad) => {
      const pts = [];
      for (let k = 0; k <= 48; k++) { const a = k * Math.PI / 24, y = [0, 0, 0]; y[fijo] = s; y[otros[0]] = rad[0] * Math.cos(a); y[otros[1]] = rad[1] * Math.sin(a); pts.push(C3.P(pt(y))); }
      return K.pl(pts, 'lo');
    };
    if (pos.length === 1) {   // dos hojas alrededor del eje pos[0]
      const i = pos[0], o = neg, a = Math.sqrt(p.c / L[i]);
      for (const sgn of [1, -1]) for (const s of [1.08, 1.35, 1.7]) { const t = s * a, r = o.map(j => Math.sqrt((L[i] * t * t - p.c) / -L[j])); h += anillo(i, sgn * t, o, r); }
    } else if (pos.length === 2) {   // una hoja alrededor del eje neg[0]
      const i = neg[0], o = pos;
      for (const t of [-1.4, -0.7, 0, 0.7, 1.4]) { const r = o.map(j => Math.sqrt((p.c - L[i] * t * t) / L[j])); h += anillo(i, t, o, r); }
    } else {   // elipsoide
      const r = L.map(l => Math.sqrt(p.c / l));
      for (const t of [-0.8, -0.4, 0, 0.4, 0.8]) { const k = Math.sqrt(1 - t * t); h += anillo(2, t * r[2], [0, 1], [k * r[0], k * r[1]]); }
    }
    return h;
  }
  XG.rotula('lq-cuadrica-3d', {
    slots: () => [{ x: 312, y: 108, w: 40, h: 32 }, { x: 312, y: 152, w: 40, h: 32 }, { x: 312, y: 196, w: 40, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 238,
    texto: p => `$\\lambda = ${p.metas.map(tt).join(',\\ ')}$: ${p.sup}`,
    fondo(K, p, f) {
      const e = p.dirs.map(d => { const n = Math.hypot(...d); return d.map(x => x / n * 1.6); });
      let h = LK.ejes3(K, C3, 2) + e.map((d, i) => LK.flecha3(K, C3, [0, 0, 0], d, ['la', 'lg', 'lf'][i], ['d₁', 'd₂', 'd₃'][i])).join('')
        + LK.mat(K, 218, 4, p.A, { et: 'A =' })
        + p.dirs.map((d, i) => K.t(172, 113 + 44 * i, `${['d₁', 'd₂', 'd₃'][i]} = ${vtx(d)}: λ =`, 's', 'start')).join('');
      return h + K.f(f, cuadrica(K, p) + K.t(170, 232, `q = ${p.c}: ${p.sup}`, 's to'));
    },
    aviso: aviso1, bien: p => p.ok,
  });

  // ------------------------------------------------------------- en movimiento: el extremo de q en el círculo unidad
  // Un punto recorre el círculo unidad y una barra marca q en cada lugar. Se fija el máximo (o el mínimo) y al soltar el punto
  // da la vuelta.  tiro { q, A, f (la forma en texto), pide: 'max' | 'min', min, max, et }
  const PC = LK.plano({ x0: -1.3, x1: 1.3, y0: -1.3, y1: 1.3 }, 92, 124, 66);
  const extremo = t => { const A = t.A, m = (A[0][0] + A[1][1]) / 2, r = Math.sqrt(((A[0][0] - A[1][1]) / 2) ** 2 + A[0][1] ** 2); return t.pide === 'max' ? m + r : m - r; };
  const GX = 258;
  XG.tiros('lq-maximo-circulo', {
    perilla: t => ({ et: t.et, min: t.min, max: t.max, cara: v => v, lee: v => `${t.pide === 'max' ? 'máximo' : 'mínimo'} = ${sg(v)}` }),
    meta: t => Math.round(extremo(t)), alto: 226, ms: 2200, pie: 'Fija el valor y suelta: el punto da la vuelta al círculo.',
    dib(t, v, K, p, f) {
      const A = t.A, gmin = t.min, gmax = t.max, GY = y => 206 - (y - gmin) / (gmax - gmin) * 170;
      let h = K.l(PC.X(-1.3), PC.Y(0), PC.X(1.3), PC.Y(0), 'ls') + K.l(PC.X(0), PC.Y(-1.3), PC.X(0), PC.Y(1.3), 'ls')
        + K.t(8, 18, t.f, 's', 'start') + K.l(GX, GY(gmin), GX, GY(gmax), 'lm');
      h += `<circle class="xl lm" cx="${PC.X(0)}" cy="${PC.Y(0)}" r="66"/>`;
      for (let k = gmin; k <= gmax; k++) if (k % 2 === 0 || gmax - gmin <= 10) h += K.l(GX - 4, GY(k), GX + 4, GY(k), 'lm') + K.t(GX - 8, GY(k) + 4, sg(k), 's tm', 'end');
      if (v == null) return h;
      h += K.l(GX - 22, GY(v), GX + 50, GY(v), 'la d') + K.t(GX + 52, GY(v) + 4, 'tú', 's ta', 'start');
      const n = Math.max(1, Math.round(f * 96)), q = th => qN(A, [Math.cos(th), Math.sin(th)]);
      let mejor = q(0);
      for (let k = 0; k <= n; k++) { const x = q(k * Math.PI / 48); mejor = t.pide === 'max' ? Math.max(mejor, x) : Math.min(mejor, x); }
      const th = n * Math.PI / 48, d = [Math.cos(th), Math.sin(th)], ahora = q(th);
      h += LK.flecha(K, PC.X(0), PC.Y(0), PC.X(d[0]), PC.Y(d[1]), 'lg', '') + K.c(PC.X(d[0]), PC.Y(d[1]), 6, 'fG')
        + K.r(GX + 8, Math.min(GY(ahora), GY(Math.max(gmin, 0))), 14, Math.abs(GY(ahora) - GY(Math.max(gmin, 0))), 'fg', 2)
        + K.l(GX + 4, GY(mejor), GX + 30, GY(mejor), 'lf gr');
      if (f >= 1) { const m = Math.round(extremo(t)), bien = v === m; h += K.t(332, 218, `${t.pide === 'max' ? 'máximo' : 'mínimo'} = ${sg(m)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'); }
      return h;
    },
    falla: (t, v) => (t.pide === 'max' ? (v < extremo(t) ? 'Muy bajo: en la dirección del vector propio de λ mayor, q da más.' : 'Muy alto: en el círculo unidad q nunca pasa del valor propio mayor.')
      : (v > extremo(t) ? 'Muy alto: en la dirección del vector propio de λ menor, q da menos.' : 'Muy bajo: en el círculo unidad q nunca baja del valor propio menor.')),
    cuenta: t => { const A = t.A, l = [extremo({ ...t, pide: 'max' }), extremo({ ...t, pide: 'min' })].map(Math.round); return `$\\lambda = ${l[0]}$ y $${l[1]}$: en $\\|\\mathbf{x}\\| = 1$ el ${t.pide === 'max' ? 'máximo' : 'mínimo'} es $${t.pide === 'max' ? l[0] : l[1]}$ (traza $${A[0][0] + A[1][1]}$, det $${A[0][0] * A[1][1] - A[0][1] * A[1][0]}$)`; },
  });
})();
