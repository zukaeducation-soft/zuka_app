// Álgebra Lineal · juegos de la lección lin-6 «Rango y tipos de solución» (spec 2026-12-07-curso-algebra-lineal).
// El rango cuenta pivotes; comparar el de A con el de [A | b] dice si hay solución y las columnas sin pivote dan las variables
// libres de la solución paramétrica. Un parámetro k en la matriz decide entre una, ninguna e infinitas. Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujo con el kit LK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const F = LK.F, sg = LK.menos, ft = LK.ftxt;
  const SUB = ['₁', '₂', '₃', '₄', '₅', '₆'];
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
  // Rangos de A y de [A | b] y el caso que dicen.
  const rangos = M => ({ A: LK.rango(M.map(r => r.slice(0, -1))), Ab: LK.rango(M), n: M[0].length - 1 });
  const casoDe = M => { const r = rangos(M); return r.A < r.Ab ? 'ninguna' : r.A === r.n ? 'una' : 'infinitas'; };
  const pivote = r => r.findIndex(x => !F.cero(x));
  // Escalona hacia abajo sin normalizar (para mostrar la escalera con números enteros cuando se puede).
  function escalona(M0) {
    const M = M0.map(r => r.map(LK.fr)), m = M.length, n = M[0].length - 1;
    let f = 0;
    for (let c = 0; c < n && f < m; c++) {
      let p = f; while (p < m && F.cero(M[p][c])) p++;
      if (p === m) continue;
      [M[f], M[p]] = [M[p], M[f]];
      for (let i = f + 1; i < m; i++) if (!F.cero(M[i][c])) { const t = F.div(M[i][c], M[f][c]); M[i] = M[i].map((x, j) => F.sub(x, F.mul(t, M[f][j]))); }
      f++;
    }
    return M;
  }

  // ---------------------------------------------------------------- rango de A y de [A | b] en tres escaleras
  // Tres matrices escalonadas 3×4; bajo cada una se arrastra el rango de A y el de [A | b]. Al comprobar sale el caso.
  //   params { M: [3 matrices], extra: [fichas que sobran], ok }
  const OR = { w: 22, h: 18 }, XR = [8, 119, 230], YR = 34;
  const rgs = p => p.M.flatMap(M => { const r = rangos(M); return [`${r.A}`, `${r.Ab}`]; });
  const NOMC = { una: 'una solución', ninguna: 'ninguna', infinitas: 'infinitas' };
  XG.rotula('ls-rango-escalon', {
    slots: () => XR.flatMap(x => [{ x: x + 27, y: 140, w: 44, h: 34 }, { x: x + 77, y: 140, w: 44, h: 34 }]),
    fichas: p => [...rgs(p), ...p.extra], metas: rgs,
    texto: p => p.M.map((M, i) => { const r = rangos(M); return `matriz ${i + 1}: $${r.A}$ y $${r.Ab}$`; }).join('; '), alto: () => 190,
    fondo(K, p, f) {
      return p.M.map((M, i) => {
        const x = XR[i], c = casoDe(M), r = rangos(M);
        return K.t(x + 51, 20, `matriz ${i + 1}`, 's tm') + LK.mat(K, x, YR, M, { ...OR, aug: 3, fila: k => (f > 0.5 && k >= r.A ? (pivote(M[k].map(LK.fr)) === 3 ? 'fF' : 'fc') : '') })
          + K.t(x + 27, 114, 'A', 's ta') + K.t(x + 77, 114, '[A | b]', 's tg')
          + K.f(f, K.t(x + 51, 180, NOMC[c], `s ${c === 'ninguna' ? 'tf' : 'to'}`));
      }).join('');
    },
    aviso: (q, p) => {
      const m = rgs(p), k = m.findIndex((x, i) => q[i][0] !== x), i = Math.floor(k / 2), puso = +q[k][0], bien = +m[k];
      if (k % 2 === 0) return puso > bien ? `En la matriz ${i + 1} contaste de más en A: una fila de ceros en A no suma al rango, aunque su b no sea cero.`
        : `En la matriz ${i + 1}, A tiene más filas con pivote: cuenta cada fila que no sea toda de ceros a la izquierda de la raya.`;
      return puso < bien ? `En [A | b] de la matriz ${i + 1} la columna b también cuenta: una fila (0 0 0 | c) con c distinto de 0 tiene su pivote en b.`
        : `En [A | b] de la matriz ${i + 1} el rango no puede pasar de las filas que tienen algo distinto de cero.`;
    },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------- columnas básicas y libres
  // Forma escalonada reducida; cada columna de incógnita tiene una ficha que se baja a «libre» o se deja en «básica».
  //   v { c0 … c(n−1) } (0 básica, 1 libre)   params { M: forma reducida (última columna b), ok }
  const YB = 140, YL = 184, OL = { w: 38, h: 24 };
  const nInc = p => p.M[0].length - 1;
  const XL = p => (340 - LK.matW(p.M, OL)) / 2, cxL = (p, j) => XL(p) + 7 + j * OL.w + OL.w / 2;
  const libres = p => { const piv = p.M.map(r => pivote(r.slice(0, -1).map(LK.fr))); return [...Array(nInc(p)).keys()].map(j => (piv.includes(j) ? 0 : 1)); };
  const nombres = (p, t) => libres(p).map((l, j) => (l === t ? `x${SUB[j]}` : '')).filter(Boolean).join(', ');
  XG.figura('ls-columnas-libres', {
    ini: p => Object.fromEntries([...Array(nInc(p)).keys()].map(j => [`c${j}`, 0])),
    manijas: p => [...Array(nInc(p)).keys()].map(j => ({ k: `c${j}`, min: 0, max: 1, paso: 1, rot: () => `x${SUB[j]}`, en: v => [cxL(p, j), v[`c${j}`] ? YL : YB], de: (x, y) => (y - YB) / (YL - YB) })),
    ok: (v, p) => libres(p).every((l, j) => v[`c${j}`] === l),
    sol: p => Object.fromEntries(libres(p).map((l, j) => [`c${j}`, l])),
    texto: p => `libres: ${nombres(p, 1)}; básicas: ${nombres(p, 0)}`,
    alto: () => 230, pie: 'Baja a «libre» la ficha de cada columna sin pivote.',
    dib(v, K, p, f) {
      const n = nInc(p), L = libres(p), x0 = XL(p);
      let h = K.r(8, YB - 18, 324, 36, 'fc', 6) + K.r(8, YL - 18, 324, 36, 'fc', 6) + K.t(14, YB - 22, 'básicas', 's tm', 'start') + K.t(14, YL + 30, 'libres', 's tm', 'start');
      h += [...Array(n)].map((_, j) => K.t(cxL(p, j), 18, `x${SUB[j]}`, 's tm')).join('') + K.t(cxL(p, n), 18, 'b', 's tm');
      h += LK.mat(K, x0, 24, p.M, { ...OL, aug: n, col: j => (f > 0.5 && j < n ? (L[j] ? 'fhg' : '') : ''),
        cls: (i, j) => (f > 0.5 && j === pivote(p.M[i].slice(0, -1).map(LK.fr)) ? 'to' : '') });
      h += [...Array(n)].map((_, j) => K.l(cxL(p, j), 112, cxL(p, j), YL + 14, 'ls d')).join('');
      return h + K.f(f, [...Array(n)].map((_, j) => (v[`c${j}`] !== L[j] ? K.c(cxL(p, j), v[`c${j}`] ? YL : YB, 20, 'fF') : '')).join(''));
    },
    lee: (v, p) => { const l = [...Array(nInc(p)).keys()].filter(j => v[`c${j}`]).map(j => `x_${j + 1}`); return l.length ? `libres: $${l.join(', ')}$` : 'ninguna libre'; },
    aviso: (v, p) => {
      const L = libres(p);
      for (let j = 0; j < L.length; j++) {
        if (v[`c${j}`] === L[j]) continue;
        return L[j] ? `La columna de x${SUB[j]} no tiene pivote: ninguna fila la despeja, así que x${SUB[j]} queda libre.`
          : `La columna de x${SUB[j]} tiene un pivote (un 1 que empieza una fila): x${SUB[j]} es básica, se despeja de esa fila.`;
      }
      return 'Revisa las fichas.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- la solución paramétrica
  // Forma reducida 3×4 con una columna libre: se arrastran el punto y la dirección de x = p + t·d.
  //   params { M, extra: [fichas que sobran], ok }
  const OP = { w: 34, h: 24 }, YP = [148, 182, 216];
  const param = p => {
    const n = p.M[0].length - 1, R = p.M.map(r => r.map(LK.fr)), piv = R.map(r => pivote(r.slice(0, -1))), lib = [...Array(n).keys()].find(j => !piv.includes(j));
    const pt = Array(n).fill(F(0)), d = Array(n).fill(F(0));
    R.forEach((r, i) => { if (piv[i] >= 0) { pt[piv[i]] = r[n]; d[piv[i]] = F.neg(r[lib]); } });
    d[lib] = F(1);
    return { pt, d, lib };
  };
  const metasP = p => { const { pt, d } = param(p); return [...pt, ...d].map(ft); };
  const VS = ['x', 'y', 'z'];
  XG.rotula('ls-arma-parametrica', {
    slots: () => [...YP.map(y => ({ x: 156, y, w: 44, h: 32 })), ...YP.map(y => ({ x: 276, y, w: 44, h: 32 }))],
    fichas: p => [...metasP(p), ...p.extra], metas: metasP,
    texto: p => { const { pt, d } = param(p); return `$(${pt.map(LK.ftex).join(', ')}) + t\\,(${d.map(LK.ftex).join(', ')})$`; }, alto: () => 240,
    fondo(K, p, f) {
      const { pt, d, lib } = param(p), n = 3;
      let h = VS.map((e, j) => K.t(8 + 7 + j * OP.w + OP.w / 2, 18, e, 's tm')).join('') + K.t(8 + 7 + 3 * OP.w + OP.w / 2, 18, 'b', 's tm');
      h += LK.mat(K, 8, 24, p.M, { ...OP, aug: n, col: j => (j === lib ? 'fhg' : '') });
      h += K.t(332, 40, `${VS[lib]} es libre: ${VS[lib]} = t`, 's tg', 'end');
      const linea = j => {
        if (j === lib) return `${VS[j]} = t`;
        const b = F.val(d[j]);
        return `${VS[j]} = ${ft(pt[j])}${b ? `${b < 0 ? ' − ' : ' + '}${Math.abs(b) === 1 ? '' : ft(F.mul(b < 0 ? -1 : 1, d[j]))}t` : ''}`;
      };
      h += K.f(f, VS.map((e, j) => K.t(332, 64 + j * 20, linea(j), 's to', 'end')).join(''));
      // Las dos columnas: punto y dirección, con sus corchetes.
      const cor = (x, l) => K.pl([[x + 6 * l, 128], [x, 128], [x, 234], [x + 6 * l, 234]], 'lk-cb');
      h += K.t(98, 186, VS.join(', ').replace(/^/, '(') + ') =', 's', 'end');
      h += cor(128, 1) + cor(184, -1) + K.t(216, 186, '+  t', '', 'middle') + cor(248, 1) + cor(304, -1);
      h += K.t(156, 122, 'punto', 's tm') + K.t(276, 122, 'dirección', 's tm');
      return h;
    },
    aviso: (q, p) => {
      const m = metasP(p), k = m.findIndex((x, i) => q[i][0] !== x), { d, lib } = param(p), j = k % 3, puso = q[k][0];
      if (k < 3) return j === lib ? `${VS[j]} es la libre: en el punto (t = 0) vale 0.` : `El punto es lo que vale cada básica cuando t = 0: mira la columna b de la fila de ${VS[j]}.`;
      if (j === lib) return `${VS[j]} = t avanza 1 por cada t: su número en la dirección es 1.`;
      if (puso === ft(F.neg(d[j]))) return `Signo: al pasar el término de ${VS[lib]} al otro lado del igual, su coeficiente cambia de signo.`;
      return `La dirección de ${VS[j]} es el número que acompaña a t: el coeficiente de ${VS[lib]} en su fila, con el signo cambiado.`;
    },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------- un parámetro k en la matriz
  // Sistema 3×3 con k en la tercera fila; la regla mueve k, la matriz y su escalera cambian en vivo. Se busca el k del caso pedido.
  //   v { k }   params { M: 3×4 (una casilla puede ser [c0, c1, c2] = c0 + c1·k + c2·k²), rk: [min, max], caso, sim, ult, ok }
  const OK6 = { w: 30, h: 24 };
  const conK = (p, k) => p.M.map(r => r.map(e => (Array.isArray(e) ? e[0] + e[1] * k + e[2] * k * k : e)));
  const kSol = p => { for (let k = p.rk[0]; k <= p.rk[1]; k++) if (casoDe(conK(p, k)) === p.caso) return k; return null; };
  XG.figura('ls-parametro-k', {
    ini: p => ({ k: p.k0 ?? 0 }),
    manijas: p => [{ k: 'k', min: p.rk[0], max: p.rk[1], paso: 1, et: 'k' }],
    ok: (v, p) => casoDe(conK(p, v.k)) === p.caso,
    sol: p => ({ k: kSol(p) }),
    texto: p => `$k = ${kSol(p)}$`,
    alto: () => 250,
    dib(v, K, p, f) {
      const k = Math.round(v.k), M = conK(p, k), E = escalona(M), c = casoDe(M);
      let h = K.t(75, 22, 'el sistema', 's tm') + K.t(265, 22, 'escalonada', 's tm');
      h += LK.mat(K, 8, 32, M, { ...OK6, aug: 3, fila: i => (i === 2 ? 'fhg' : '') }) + LK.flecha(K, 148, 72, 192, 72, 'lm');
      h += LK.mat(K, 198, 32, E, { ...OK6, aug: 3, fila: i => (i === 2 ? 'fh' : '') });
      h += K.t(170, 138, p.sim, 's tm') + K.t(170, 158, p.ult, 's tm');
      return h + K.f(f, K.t(170, 182, `con k = ${sg(k)}: ${c === 'una' ? 'una solución' : c === 'ninguna' ? 'ninguna solución' : 'infinitas soluciones'}`, `s ${c === p.caso ? 'to' : 'tf'}`));
    },
    lee: (v, p) => { const E = escalona(conK(p, v.k)); return `última fila: $(${E[2].slice(0, 3).map(LK.ftex).join(', ')} \\mid ${LK.ftex(E[2][3])})$`; },
    aviso: (v, p) => {
      const M = conK(p, v.k), E = escalona(M), c = casoDe(M), u = E[2].map(ft);
      if (c === 'una') return `Con k = ${sg(v.k)} la última fila tiene pivote en la parte de A (${u[2]}): hay un pivote por incógnita y la solución es única.`;
      if (c === 'ninguna') return `Con k = ${sg(v.k)} la última fila es (0, 0, 0 | ${u[3]}): eso dice 0 = ${u[3]}, ninguna solución, no ${p.caso === 'infinitas' ? 'infinitas' : 'lo pedido'}.`;
      return `Con k = ${sg(v.k)} la última fila es toda de ceros: los rangos coinciden y sobra una incógnita, infinitas soluciones, no ninguna.`;
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- la recta de los k
  // Un sistema 2×2 con k; sobre la recta de los valores de k se arrastra qué pasa en los dos valores especiales y en los demás.
  //   params { q: texto del sistema, E: [[a, b, c], [d, e, f]] (casillas [c0, c1, c2]), kN, kI, otro, extra, mira, trampas, ok }
  const XK = k => 170 + k * 35, YK = 64;
  const evalE = (p, k) => p.E.map(r => r.map(e => (Array.isArray(e) ? e[0] + e[1] * k + e[2] * k * k : e)));
  const mini = (K, p, k, cx, cy) => {
    const P = LK.plano({ x0: -4, x1: 4, y0: -3, y1: 3 }, cx, cy, 6), [r1, r2] = evalE(p, k), mismo = casoDe(evalE(p, k)) === 'infinitas';
    return K.r(cx - 26, cy - 20, 52, 40, 'fc', 4) + K.l(P.X(-4), P.Y(0), P.X(4), P.Y(0), 'ls') + K.l(P.X(0), P.Y(-3), P.X(0), P.Y(3), 'ls')
      + recta(K, P, ...r1, 'la') + recta(K, P, ...r2, mismo ? 'lg d' : 'lg');
  };
  const SK = p => [{ x: XK(p.kN), y: 122 }, { x: XK(p.kI), y: 122 }, { x: 170, y: 184 }];
  XG.rotula('ls-recta-de-k', {
    slots: p => SK(p).map(s => ({ ...s, w: 96, h: 34 })),
    fichas: p => ['ninguna', 'infinitas', 'una', ...p.extra], metas: () => ['ninguna', 'infinitas', 'una'],
    texto: p => `$k = ${p.kN}$: ninguna; $k = ${p.kI}$: infinitas; otro $k$: una`, alto: () => 256,
    fondo(K, p, f) {
      let h = K.t(170, 20, p.q, 's') + K.l(XK(-4) - 12, YK, XK(4) + 12, YK, 'lm');
      for (let k = -4; k <= 4; k++) h += K.l(XK(k), YK - 4, XK(k), YK + 4, 'lm') + K.t(XK(k), YK + 18, sg(k), 's tm');
      h += K.c(XK(p.kN), YK, 5, 'fn') + K.c(XK(p.kI), YK, 5, 'fn') + K.t(XK(4) + 6, YK - 10, 'k', 's tm', 'start');
      h += K.t(XK(p.kN), 100, `k = ${sg(p.kN)}`, 's ta') + K.t(XK(p.kI), 100, `k = ${sg(p.kI)}`, 's ta') + K.t(170, 162, 'cualquier otro k', 's ta');
      return h + K.f(f, mini(K, p, p.kN, XK(p.kN), 228) + mini(K, p, p.kI, XK(p.kI), 228) + mini(K, p, p.otro, 170, 228));
    },
    aviso: (q, p) => {
      const m = ['ninguna', 'infinitas', 'una'], k = m.findIndex((x, i) => q[i][0] !== x);
      if (q[k][0] === 'dos') return 'Un sistema lineal nunca tiene exactamente dos soluciones: o ninguna, o una, o infinitas.';
      return p.trampas?.[`${k}:${q[k][0]}`] || p.mira[k];
    },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------- el rango se ve en los planos
  // Tres escenas de tres planos (un punto, una recta común, un túnel); bajo cada una se arrastra «rango A y rango [A | b]».
  //   params { orden: ['punto' | 'recta' | 'tunel'] × 3, extra, ok }
  const RG = { punto: '3 y 3', recta: '2 y 2', tunel: '2 y 3' }, VER = { punto: 'una', recta: 'infinitas', tunel: 'ninguna' };
  const CXG = [60, 170, 280];
  const escena3 = (K, tipo, cx, f) => {
    const C = LK.p3({ cx, cy: 78, u: 21, az: 35, el: 22 });
    let h = '';
    if (tipo === 'punto') {
      h += LK.plano3(K, C, [1, 0, 0], [0, 1, 0], [0, 0, 0], 'fa', 1.5) + LK.plano3(K, C, [0, 1, 0], [0, 0, 1], [0, 0, 0], 'fg', 1.5) + LK.plano3(K, C, [1, 0, 0], [0, 0, 1], [0, 0, 0], 'fo', 1.5);
      const q = C.P([0, 0, 0]); h += K.f(f, K.c(q[0], q[1], 5, 'fk'));
    } else if (tipo === 'recta') {
      [0, 60, 120].forEach((g, i) => { const a = g * Math.PI / 180; h += LK.plano3(K, C, [Math.cos(a), Math.sin(a), 0], [0, 0, 1], [0, 0, 0], ['fa', 'fg', 'fo'][i], 1.5); });
      h += K.f(f, LK.recta3(K, C, [0, 0, 0], [0, 0, 1], -1.7, 1.7, 'lo gr'));
    } else {
      const V = [[-1.2, -0.7], [1.2, -0.7], [0, 1.3]];
      V.forEach((a, i) => {
        const b = V[(i + 1) % 3], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        h += LK.plano3(K, C, [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], [0, 0, 1], m, ['fa', 'fg', 'fo'][i], 1.3);
        h += K.f(f, LK.recta3(K, C, [a[0], a[1], 0], [0, 0, 1], -1.3, 1.3, 'lf'));
      });
    }
    return h;
  };
  XG.rotula('ls-rango-geometria', {
    slots: () => CXG.map(x => ({ x, y: 150, w: 70, h: 34 })),
    fichas: p => [...p.orden.map(t => RG[t]), ...p.extra], metas: p => p.orden.map(t => RG[t]),
    texto: p => p.orden.map(t => RG[t]).join('; '), alto: () => 200,
    fondo(K, p, f) {
      return K.t(170, 16, 'rango de A y rango de [A | b]', 's tm') + p.orden.map((t, i) => escena3(K, t, CXG[i], f)
        + K.f(f, K.t(CXG[i], 188, VER[t] === 'una' ? 'una solución' : VER[t], `s ${VER[t] === 'ninguna' ? 'tf' : 'to'}`))).join('');
    },
    aviso: (q, p) => {
      const k = p.orden.findIndex((t, i) => q[i][0] !== RG[t]), t = p.orden[k];
      return {
        punto: 'Esos tres planos tienen un solo punto en común: la solución es única, así que hay un pivote por cada incógnita.',
        recta: 'Esos planos comparten una recta entera: hay solución (los dos rangos son iguales) y queda una variable libre.',
        tunel: 'Esos planos se cortan de dos en dos, pero ningún punto está en los tres: no hay solución, y eso pasa cuando [A | b] tiene un pivote más que A.',
      }[t];
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: girar la recta hasta que sea paralela
  // Se fija k en a₂x + ky = c₂; al soltar, la segunda recta gira desde k = 0 hasta k. Paralela a la primera: ninguna solución.
  //   tiro { q, a1, b1, c1, a2, c2, k }
  const PG = LK.plano({ x0: -2, x1: 8, y0: -3, y1: 5 }, 104, 136, 22);
  const eqTx = (a, b, c) => `${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y = ${c}`;
  XG.tiros('ls-gira-paralela', {
    perilla: () => ({ et: 'k', min: 0, max: 12, cara: v => v, lee: v => `k = ${v}` }),
    meta: t => t.k, alto: 214, ms: 1500, pie: 'Fija k y suelta: la segunda recta gira hasta su lugar.',
    dib(t, v, K, p, f) {
      let h = LK.rejilla(K, PG) + recta(K, PG, t.a1, t.b1, t.c1, 'la gr');
      h += K.t(8, 16, eqTx(t.a1, t.b1, t.c1), 's ta', 'start') + K.t(8, 34, `${t.a2}x + ky = ${t.c2}`, 's tg', 'start');
      if (v == null) return h;
      const kk = v * f, par = t.a1 * v === t.b1 * t.a2;
      h += recta(K, PG, t.a2, kk, t.c2, 'lg gr');
      if (f < 1) return h;
      return h + K.t(332, 16, par ? 'paralelas: ninguna solución' : 'se cortan: una solución', `s ${par ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => `Con k = ${v}: ${t.a1}·${v} = ${t.a1 * v} y ${t.b1}·${t.a2} = ${t.b1 * t.a2} son distintos, así que las rectas se cortan.`,
    cuenta: t => `$${t.a1} \\cdot k = ${t.b1} \\cdot ${t.a2} \\Rightarrow k = ${t.k}$`,
  });
})();
