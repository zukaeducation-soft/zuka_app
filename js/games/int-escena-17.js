// Cálculo Integral · juegos de la lección int-17 «Área entre curvas» (spec 2026-12-07-curso-calculo-integral). El área entre dos
// curvas es ∫ (arriba − abajo): los límites son las x donde las curvas se cortan; si se cruzan dentro, se parte ahí y se suman los
// pedazos; con franjas acostadas es ∫ (derecha − izquierda) dy entre los y de los cortes. Armazones de figura-kit.js (XG.figura,
// XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  // Polinomio por sus coeficientes [c₀, c₁, c₂, …] y su integral exacta de a a b.
  const pol = c => x => c.reduce((s, a, i) => s + a * x ** i, 0);
  const prim = c => x => c.reduce((s, a, i) => s + a * x ** (i + 1) / (i + 1), 0);
  const integ = (c, a, b) => prim(c)(b) - prim(c)(a);
  const resta = (f, g) => Array.from({ length: Math.max(f.length, g.length) }, (_, i) => (f[i] || 0) - (g[i] || 0));
  // Región entre dos curvas y = F(x), y = G(x) de a a b: cada tramo con su color según cuál va arriba (pos si F > G).
  function entre(K, P, F, G, a, b, pos = 'fa', neg = 'fg', n = 120) {
    if (!(b - a > 1e-9)) return '';
    const top = x => Math.max(F(x), G(x)), bot = x => Math.min(F(x), G(x));
    let h = '', ini = a, sg = Math.sign(F(a + (b - a) * 1e-3) - G(a + (b - a) * 1e-3)) || 1;
    for (let i = 1; i <= n; i++) {
      const x = a + (b - a) * i / n, s = Math.sign(F(x) - G(x)) || sg;
      if (s !== sg || i === n) { h += INTK.area(K, P, top, ini, x, sg > 0 ? pos : neg, bot, 40); ini = x; sg = s; }
    }
    return h;
  }
  // Curva acostada x = g(y) entre y0 y y1, recortada al cuadro.
  function curvaY(K, P, g, cls, y0 = P.y0, y1 = P.y1, n = 120) {
    const out = []; let cur = [];
    for (let i = 0; i <= n; i++) {
      const y = y0 + (y1 - y0) * i / n, x = g(y);
      if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9) cur.push([P.X(x), P.Y(y)]);
      else { if (cur.length > 1) out.push(cur); cur = []; }
    }
    if (cur.length > 1) out.push(cur);
    return out.map(t => K.pl(t, cls)).join('');
  }
  // Región entre x = R(y) y x = L(y) de y = c a y = d (franjas horizontales), recortada al cuadro.
  function entreY(K, P, R, L, c, d, cls = 'fa', n = 60) {
    if (!(d - c > 1e-9)) return '';
    const cx = x => Math.min(P.x1, Math.max(P.x0, x)), der = [], izq = [];
    for (let i = 0; i <= n; i++) { const y = c + (d - c) * i / n, a = R(y), b = L(y); der.push([P.X(cx(Math.max(a, b))), P.Y(y)]); izq.push([P.X(cx(Math.min(a, b))), P.Y(y)]); }
    return K.p([...der, ...izq.reverse()], cls);
  }
  // Los nombres de las dos curvas arriba, cada uno en el color de su trazo.
  const dos = (K, a, b, cb = 'tg', x = 8, y = 16) => K.t(x, y, a, 's ta', 'start') + K.t(x + a.length * 6.2 + 18, y, b, `s ${cb}`, 'start');
  const ojo = (bien, s) => K => K.t(332, 16, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ------------------------------------------------------------------------------- encerrar la región: los límites son los cortes
  // Dos manijas sobre el eje x, a y b; entre ellas se pinta en vivo lo que queda entre las curvas. Al comprobar salen los cortes.
  //   params { f, g (coeficientes; f la de arriba en la región), ef, eg, B, mn, mx, a0, b0, sol: [a, b], ejes: [x donde una curva
  //   corta el eje], A (área en texto), eje, orden, mira, ok }
  const C1 = { x: 34, y: 28, w: 280, h: 196 };
  XG.figura('entre-curvas-encierra', {
    ini: p => ({ a: p.a0, b: p.b0 }),
    manijas: p => { const P = INTK.plano(p.B, C1); return ['a', 'b'].map(k => ({ k, min: p.mn, max: p.mx, paso: 0.5, rot: () => k, en: v => [P.X(v[k]), P.Y(0)], de: x => P.x(x) })); },
    ok: (v, p) => v.a === p.sol[0] && v.b === p.sol[1],
    sol: p => ({ a: p.sol[0], b: p.sol[1] }),
    texto: p => `$a = ${p.sol[0]}$, $b = ${p.sol[1]}$: $A = \\int_{${p.sol[0]}}^{${p.sol[1]}} (\\text{arriba} - \\text{abajo})\\,dx = ${p.A}$`,
    alto: () => 250, pie: 'Arrastra a y b por el eje: entre ellos se pinta la región.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C1), F = pol(p.f), G = pol(p.g), lo = Math.min(v.a, v.b), hi = Math.max(v.a, v.b), bien = v.a === p.sol[0] && v.b === p.sol[1];
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, rejilla: true }) + entre(K, P, F, G, lo, hi, 'fa', 'fa')
        + INTK.curva(K, P, F, 'la gr') + INTK.curva(K, P, G, 'lg gr')
        + [v.a, v.b].map(x => K.l(P.X(x), P.Y(0), P.X(x), P.Y(Math.max(F(x), G(x), 0)), 'lm d')).join('')
        + dos(K, p.ef, p.eg);
      return h + K.f(f, p.sol.map(x => K.c(P.X(x), P.Y(F(x)), 5, 'fo')).join('')
        + ojo(bien, bien ? `A = ${p.A}` : `cortes: ${N(p.sol[0])} y ${N(p.sol[1])}`)(K));
    },
    lee: (v, p) => `$a = ${T(v.a)}$, $b = ${T(v.b)}$; las curvas se cortan en $x = ${p.sol[0]}$ y $x = ${p.sol[1]}$`,
    aviso: (v, p) => {
      if (v.a === p.sol[1] && v.b === p.sol[0]) return p.orden;
      if (p.ejes.includes(v.a) || p.ejes.includes(v.b)) return p.eje;
      if (v.a === p.sol[0]) return 'El límite a está bien; b no: busca el otro punto donde las dos curvas se cortan.';
      if (v.b === p.sol[1]) return 'El límite b está bien; a no: busca el otro punto donde las dos curvas se cortan.';
      return p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------ armar la integral: límites, arriba y abajo
  // Se arrastran a ∫ □→□ ( □ − □ ) dx los dos límites y las dos curvas. Al comprobar, la región se pinta y sale su área.
  //   params { f (arriba), g (abajo), ef, eg (texto de cada curva), B, sol: [a, b], metas, fichas, trampas, mira: [4], A, ok }
  const C2 = { x: 34, y: 10, w: 280, h: 120 };
  XG.rotula('entre-curvas-arma', {
    slots: () => [{ x: 64, y: 196, w: 50, h: 30 }, { x: 64, y: 158, w: 50, h: 30 }, { x: 152, y: 177, w: 86, h: 36 }, { x: 256, y: 177, w: 86, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => `$A = \\int_{${p.sol[0]}}^{${p.sol[1]}} \\big((${p.tf}) - (${p.tg})\\big)\\,dx = ${p.A}$`,
    fondo(K, p, f) {
      const P = INTK.plano(p.B, C2), F = pol(p.f), G = pol(p.g);
      let h = INTK.ejes(K, P, { dx: 1, dy: 2 }) + INTK.curva(K, P, F, 'la gr') + INTK.curva(K, P, G, 'lg gr')
        + K.t(P.X(p.rf[0]), P.Y(p.rf[1]), p.ef, 's ta', 'start') + K.t(P.X(p.rg[0]), P.Y(p.rg[1]), p.eg, 's tg', 'start');
      h += K.t(30, 186, '∫', 'ta') + K.t(104, 182, '(', 'ta') + K.t(204, 182, '−', 'ta') + K.t(304, 182, ') dx', 'ta', 'start');
      return h + K.f(f, entre(K, P, F, G, p.sol[0], p.sol[1], 'fa', 'fa') + p.sol.map(x => K.c(P.X(x), P.Y(F(x)), 4, 'fo')).join('')
        + K.t(332, 150, `A = ${p.A}`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- partir donde se cruzan: el cuchillo
  // Las curvas se cruzan dentro del intervalo. Se arrastra el corte c: a la izquierda se integra (izq.) y a la derecha (der.), cada
  // pedazo con su resta. Al comprobar salen los dos pedazos y su suma; solo en el cruce los dos son positivos.
  //   params { f, g (coeficientes; f arriba a la izquierda), ef, eg, dl, dr (texto de las restas), x0, x1, B, paso, ini, sol, A,
  //   entera, antes, despues, ok }
  const C3 = { x: 34, y: 40, w: 280, h: 172 };
  const piezas = (p, c) => { const d = resta(p.f, p.g); return [integ(d, p.x0, c), -integ(d, c, p.x1)]; };
  XG.figura('entre-curvas-cuchillo', {
    ini: p => ({ c: p.ini }),
    manijas: p => { const P = INTK.plano(p.B, C3); return [{ k: 'c', min: p.x0, max: p.x1, paso: p.paso, rot: () => 'c', en: v => [P.X(v.c), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$c = ${p.sol}$: $A = \\int_{${p.x0}}^{${p.sol}} (${p.tl})\\,dx + \\int_{${p.sol}}^{${p.x1}} (${p.tr})\\,dx = ${p.A}$`,
    alto: () => 250, pie: 'Arrastra c: a cada lado se integra con su propia resta.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C3), F = pol(p.f), G = pol(p.g), [L, R] = piezas(p, v.c), bien = v.c === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy || 1 }) + entre(K, P, F, G, p.x0, v.c, 'fa', 'fa') + entre(K, P, F, G, v.c, p.x1, 'fg', 'fg')
        + INTK.curva(K, P, F, 'la gr', p.x0, p.x1) + INTK.curva(K, P, G, 'lg gr', p.x0, p.x1)
        + K.l(P.X(v.c), P.Y(P.y0), P.X(v.c), P.Y(P.y1), 'lo gr d')
        + K.t(8, 16, `izq.: ${p.dl}`, 's ta', 'start') + K.t(8, 32, `der.: ${p.dr}`, 's tg', 'start')
        + K.t(P.X(p.rf[0]), P.Y(p.rf[1]), p.ef, 's ta', 'end') + K.t(P.X(p.rg[0]), P.Y(p.rg[1]), p.eg, 's tg', 'end');
      return h + K.f(f, K.t(332, 16, `${N(L)} + ${N(R)} = ${N(L + R)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const [L, R] = piezas(p, v.c); return `$\\int_{${p.x0}}^{${T(v.c)}} (${p.tl})\\,dx = ${T(L)}$, $\\int_{${T(v.c)}}^{${p.x1}} (${p.tr})\\,dx = ${T(R)}$`; },
    aviso: (v, p) => (v.c === p.x0 || v.c === p.x1 ? p.entera : v.c < p.sol ? p.antes : p.despues),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- franjas acostadas: derecha menos izquierda en y
  // Curvas x = R(y) (derecha) y x = L(y) (izquierda). Se arrastran c y d por el eje y; entre ellos se pinta la región con franjas
  // horizontales. Al comprobar salen los cortes y el área.   params { R, L (coeficientes en y), eR, eL, B, mn, mx, c0, d0, sol,
  //   xs (las x de los cortes), A, conx, orden, mira, ok }
  const C4 = { x: 30, y: 26, w: 280, h: 200 };
  XG.figura('entre-curvas-acostada', {
    ini: p => ({ c: p.c0, d: p.d0 }),
    manijas: p => { const P = INTK.plano(p.B, C4); return ['c', 'd'].map(k => ({ k, min: p.mn, max: p.mx, paso: 0.5, rot: () => k, en: v => [P.X(0), P.Y(v[k])], de: (x, y) => P.y(y) })); },
    ok: (v, p) => v.c === p.sol[0] && v.d === p.sol[1],
    sol: p => ({ c: p.sol[0], d: p.sol[1] }),
    texto: p => `$c = ${p.sol[0]}$, $d = ${p.sol[1]}$: $A = \\int_{${p.sol[0]}}^{${p.sol[1]}} \\big((${p.tR}) - (${p.tL})\\big)\\,dy = ${p.A}$`,
    alto: () => 250, pie: 'Arrastra c y d por el eje y: entre ellos se pinta la región.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C4), R = pol(p.R), L = pol(p.L), lo = Math.min(v.c, v.d), hi = Math.max(v.c, v.d), bien = v.c === p.sol[0] && v.d === p.sol[1];
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, rejilla: true }) + entreY(K, P, R, L, lo, hi, 'fa')
        + curvaY(K, P, R, 'la gr') + curvaY(K, P, L, 'lg gr')
        + [v.c, v.d].map(y => K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), 'lm d')).join('')
        + dos(K, p.eR, p.eL);
      const fr = (lo + hi) / 2;
      h += K.f(f, p.sol.map(y => K.c(P.X(R(y)), P.Y(y), 5, 'fo')).join('')
        + K.l(P.X(Math.min(R(fr), L(fr))), P.Y(fr), P.X(Math.max(R(fr), L(fr))), P.Y(fr), 'lo gr')
        + ojo(bien, bien ? `A = ${p.A}` : `cortes: y = ${N(p.sol[0])} y y = ${N(p.sol[1])}`)(K));
      return h;
    },
    lee: (v, p) => `$c = ${T(v.c)}$, $d = ${T(v.d)}$; las curvas se cortan en $y = ${p.sol[0]}$ y $y = ${p.sol[1]}$`,
    aviso: (v, p) => {
      if (v.c === p.sol[1] && v.d === p.sol[0]) return p.orden;
      if (p.xs.includes(v.c) || p.xs.includes(v.d)) return p.conx;
      if (v.c === p.sol[0]) return 'El límite c está bien; d no: busca la otra altura donde las curvas se cortan.';
      if (v.d === p.sol[1]) return 'El límite d está bien; c no: busca la otra altura donde las curvas se cortan.';
      return p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------- la recta que gira: el área entre y = kx² y y = mx
  // Se arrastra la recta por el origen (su manija en x = xh) y cambia su pendiente m: corta a la parábola en x = m/k y encierra
  // un área que se pinta en vivo. Se busca la m que encierra el área pedida.   params { k, T (área), sol, ini, mn, mx, xh, B, ok }
  const C5 = { x: 34, y: 26, w: 280, h: 200 };
  const area5 = (p, m) => m ** 3 / (6 * p.k * p.k);
  XG.figura('entre-curvas-gira-recta', {
    ini: p => ({ m: p.ini }),
    manijas: p => { const P = INTK.plano(p.B, C5); return [{ k: 'm', min: p.mn, max: p.mx, paso: 0.5, en: v => [P.X(p.xh), P.Y(v.m * p.xh)], de: (x, y) => P.y(y) / p.xh }]; },
    ok: (v, p) => v.m === p.sol,
    sol: p => ({ m: p.sol }),
    texto: p => `$m = ${p.sol}$: se cortan en $x = ${T(p.sol / p.k)}$ y $\\int_0^{${T(p.sol / p.k)}} (${p.sol}x - ${p.tk})\\,dx = ${p.T}$`,
    alto: () => 250, pie: 'Arrastra la recta: gira sobre el origen.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C5), Pa = x => p.k * x * x, Re = x => v.m * x, xc = v.m / p.k, A = area5(p, v.m), bien = v.m === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, rejilla: true }) + entre(K, P, Re, Pa, 0, Math.min(xc, P.x1), 'fa', 'fa')
        + INTK.curva(K, P, Pa, 'lg gr') + INTK.curva(K, P, Re, 'la gr', 0, P.x1)
        + K.t(8, 16, `meta: área = ${N(p.T)}`, 's ta', 'start') + K.t(P.X(p.lx), P.Y(p.ly), p.eg, 's tg', 'end');
      return h + K.f(f, K.c(P.X(xc), P.Y(Re(xc)), 5, 'fo') + K.l(P.X(xc), P.Y(0), P.X(xc), P.Y(Re(xc)), 'lo d')
        + K.t(P.X(xc), P.Y(0) + 26, `x = ${N(xc)}`, 's to')
        + K.t(332, 16, `área = ${N(A)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$m = ${T(v.m)}$: se cortan en $x = ${T(v.m / p.k)}$; el área encerrada es $${T(area5(p, v.m))}$`,
    aviso: (v, p) => (area5(p, v.m) < p.T ? `Falta área. La recta y = ${N(v.m)}x corta la parábola en x = ${N(v.m / p.k)}: inclínala más.` : `Sobra área. La recta y = ${N(v.m)}x corta la parábola en x = ${N(v.m / p.k)}: bájala.`),
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- el área total de dos pedazos: una barra que se llena
  // Las curvas se cruzan en `cruce`: dos pedazos (pintados con dos colores). Se sube la barra hasta el área total. Al comprobar,
  // los dos pedazos se apilan en la barra.   params { f, g, ef, eg, x0, x1, cruce, B, mx, ini, sol, trampas, mira, ok }
  const C6 = { x: 34, y: 30, w: 196, h: 190 }, CB = { x: 270, y: 30, w: 44, h: 190 };
  const lobulos = p => { const d = resta(p.f, p.g); return [Math.abs(integ(d, p.x0, p.cruce)), Math.abs(integ(d, p.cruce, p.x1))]; };
  XG.figura('entre-curvas-total', {
    ini: p => ({ A: p.ini }),
    manijas: p => { const Q = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.mx }, CB); return [{ k: 'A', min: 0, max: p.mx, paso: 1, rot: () => 'A', en: v => [CB.x + CB.w / 2, Q.Y(v.A)], de: (x, y) => Q.y(y) }]; },
    ok: (v, p) => v.A === p.sol,
    sol: p => ({ A: p.sol }),
    texto: p => { const [a1, a2] = lobulos(p); return `$A = ${T(a1)} + ${T(a2)} = ${p.sol}$`; },
    alto: () => 250, pie: 'Sube la barra hasta el área total entre las curvas.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C6), Q = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.mx }, CB), F = pol(p.f), G = pol(p.g), [a1, a2] = lobulos(p), bien = v.A === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy || 2, rejilla: true }) + entre(K, P, F, G, p.x0, p.cruce, 'fa', 'fa') + entre(K, P, F, G, p.cruce, p.x1, 'fg', 'fg')
        + INTK.curva(K, P, F, 'la gr', p.x0, p.x1) + INTK.curva(K, P, G, 'lm gr', p.x0, p.x1)
        + dos(K, p.ef, p.eg, 'tm');
      h += K.r(CB.x, CB.y, CB.w, CB.h, 'fn', 2) + K.r(CB.x, Q.Y(v.A), CB.w, Q.Y(0) - Q.Y(v.A), 'fk', 0);
      for (let k = 1; k < p.mx; k++) h += K.l(CB.x, Q.Y(k), CB.x + CB.w, Q.Y(k), 'ls');
      for (let k = 0; k <= p.mx; k += 2) h += K.t(CB.x - 4, Q.Y(k) + 4, N(k), 's tm', 'end');
      h += K.t(CB.x + CB.w / 2, CB.y + CB.h + 18, `tu área: ${N(v.A)}`, 's tm');
      return h + K.f(f, K.r(CB.x + 6, Q.Y(a1), CB.w - 12, Q.Y(0) - Q.Y(a1), 'fa', 0) + K.r(CB.x + 6, Q.Y(a1 + a2), CB.w - 12, Q.Y(a1) - Q.Y(a1 + a2), 'fg', 0)
        + K.t(CB.x - 6, 16, `${N(a1)} + ${N(a2)} = ${N(a1 + a2)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const [a1, a2] = lobulos(p); return `Pedazos: $${T(a1)}$ y $${T(a2)}$; tu área: $${T(v.A)}$`; },
    aviso: (v, p) => p.trampas?.[String(v.A)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------- en movimiento: dos carros y el área entre sus velocidades
  // Arriba la pista con A y B; abajo vA(t) y vB(t). La ventaja de A es d₀ + ∫₀ᵗ (vA − vB). Se fija el segundo y al soltar corre
  // el tiempo: el área entre las velocidades se pinta (a favor de A o de B) y los carros avanzan.
  //   tiro { q, et, vA, vB (coeficientes), d0, T, Tmax, igual (t con vA = vB), otra, otras: { t: aviso }, cuenta }
  const CV = { x: 34, y: 74, w: 280, h: 100 };
  const gap = (t, s) => t.d0 + integ(resta(t.vA, t.vB), 0, s);
  const posA = (t, s) => t.d0 + integ(t.vA, 0, s), posB = (t, s) => integ(t.vB, 0, s);
  const pv = t => { let hi = 0; for (let i = 0; i <= 40; i++) { const s = t.Tmax * i / 40; hi = Math.max(hi, pol(t.vA)(s), pol(t.vB)(s)); } return INTK.plano({ x0: 0, x1: t.Tmax, y0: 0, y1: Math.ceil(hi + 1) }, CV); };
  const lejos = t => { let hi = 1; for (let i = 0; i <= 40; i++) { const s = t.Tmax * i / 40; hi = Math.max(hi, posA(t, s), posB(t, s)); } return hi; };
  XG.tiros('entre-curvas-carrera', {
    perilla: t => ({ et: t.et, min: 0, max: t.Tmax, cara: v => v, lee: v => `${v} s` }),
    meta: t => t.T, alto: 214, ms: 2000, pie: 'Fija el segundo y suelta: los carros arrancan.',
    dib(t, v, K, p, f) {
      const P = pv(t), FA = pol(t.vA), FB = pol(t.vB), s = v == null ? 0 : v * f, L = lejos(t), X = d => 40 + d / L * 270;
      let h = K.l(40, 30, 310, 30, 'lm') + K.l(40, 56, 310, 56, 'lm') + K.t(8, 34, 'A', 's ta', 'start') + K.t(8, 60, 'B', 's tg', 'start')
        + K.r(X(posA(t, s)) - 10, 22, 20, 14, 'fa', 3) + K.r(X(posB(t, s)) - 10, 48, 20, 14, 'fg', 3);
      h += INTK.ejes(K, P, { dx: t.Tmax > 8 ? 2 : 1, dy: P.y1 > 10 ? 4 : 2, etx: 't', ety: 'v' }) + entre(K, P, FA, FB, 0, s, 'fa', 'fg')
        + INTK.curva(K, P, FA, 'la gr') + INTK.curva(K, P, FB, 'lg gr') + K.t(332, 70, 'v en m/s', 's tm', 'end');
      if (v == null) return h;
      const D = gap(t, s), bien = v === t.T;
      return h + K.l(P.X(s), P.Y(P.y0), P.X(s), P.Y(P.y1), 'lm d') + K.t(34, 208, `t = ${N(s, 1)} s`, 's tm', 'start')
        + K.t(332, 208, Math.abs(D) < 1e-6 ? 'van parejos' : `adelante ${D > 0 ? 'A' : 'B'} por ${N(Math.abs(D), 1)} m`, `s ${f < 1 ? 'tm' : bien ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => {
      if (t.otras?.[v]) return t.otras[v];
      if (v === t.igual) return t.otra;
      const D = gap(t, v);
      return Math.abs(D) < 1e-9 ? `A los ${v} s van parejos, pero eso no es lo que se pide.` : `A los ${v} s ${D > 0 ? 'A' : 'B'} va adelante por ${N(Math.abs(D), 1)} m.`;
    },
    cuenta: t => t.cuenta,
  });
})();
