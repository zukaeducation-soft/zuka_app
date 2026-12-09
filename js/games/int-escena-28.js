// Cálculo Integral · juegos de la lección int-28 «Centro de masa y Pappus» (spec 2026-12-07-curso-calculo-integral). Un balancín
// se equilibra en el promedio pesado x̄ = Σ mᵢxᵢ / Σ mᵢ; una lámina homogénea se parte en franjas que pesan f·dx, con centro en
// (x, f/2): x̄ = (1/A) ∫ x f dx y ȳ = (1/A) ∫ ½ f² dx; la simetría y las piezas ahorran cuentas; y Pappus: al girar una región, el
// volumen es el área por la distancia que recorre su centroide, V = A · 2πd. Armazones de figura-kit.js (XG.figura, XG.rotula,
// XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  // Polinomios por sus coeficientes [c₀, c₁, …]: valor, producto e integral exacta de a a b.
  const pol = c => x => c.reduce((s, a, i) => s + a * x ** i, 0);
  const mul = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((u, i) => b.forEach((w, j) => { r[i + j] += u * w; })); return r; };
  const integ = (c, a, b) => c.reduce((s, k, i) => s + k * (b ** (i + 1) - a ** (i + 1)) / (i + 1), 0);
  // Área, momentos y centroide de la región bajo y = f(x) (coeficientes) de a a b.
  const lamina = (f, a, b) => {
    const A = integ(f, a, b), My = integ(mul([0, 1], f), a, b), Mx = integ(mul(f, f), a, b) / 2;
    return { A, My, Mx, xb: My / A, yb: Mx / A };
  };
  const sub = s => `<tspan baseline-shift="sub" style="font-size:10px">${s}</tspan>`;
  // Gira puntos [x, y] alrededor de (cx, cy) un ángulo th (radianes; positivo = a favor del reloj en la pantalla).
  const gira = (pts, cx, cy, th) => pts.map(([x, y]) => [cx + (x - cx) * Math.cos(th) - (y - cy) * Math.sin(th), cy + (x - cx) * Math.sin(th) + (y - cy) * Math.cos(th)]);
  const elipse = (cx, cy, rx, ry, n = 48) => Array.from({ length: n + 1 }, (_, i) => [cx + rx * Math.cos(2 * Math.PI * i / n), cy + ry * Math.sin(2 * Math.PI * i / n)]);
  const marca = (K, bien, s, y = 16) => K.t(332, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ------------------------------------------------------------------------------------- el balancín: masas sobre una regla
  // Una regla de largo L con pesas; mientras se responde descansa sobre dos calzas. Se arrastra el apoyo; al comprobar se quitan
  // las calzas y la regla gira hacia el lado cuyo momento gana (o se queda quieta si el apoyo está en x̄).
  //   params { L, m: [[x, masa], …], ini, sol, prom (promedio de las posiciones sin pesar), promedio (aviso), ok }
  const YB = 104;
  const balance = p => { const M = p.m.reduce((s, [, m]) => s + m, 0), My = p.m.reduce((s, [x, m]) => s + m * x, 0); return { M, My, xb: My / M }; };
  XG.figura('centroide-balancin', {
    ini: p => ({ p: p.ini }),
    manijas: p => { const X = x => 30 + x * 280 / p.L; return [{ k: 'p', min: 0, max: p.L, paso: 0.5, rot: () => '▲', en: v => [X(v.p), 140], de: x => (x - 30) * p.L / 280 }]; },
    ok: (v, p) => v.p === p.sol,
    sol: p => ({ p: p.sol }),
    texto: p => { const b = balance(p); return `$\\bar x = \\dfrac{\\sum m_i x_i}{\\sum m_i} = \\dfrac{${T(b.My)}}{${T(b.M)}} = ${T(b.xb)}$`; },
    alto: () => 200, pie: 'Arrastra el apoyo bajo la regla.',
    dib(v, K, p, f) {
      const X = x => 30 + x * 280 / p.L, b = balance(p), tau = p.m.reduce((s, [x, m]) => s + m * (x - v.p), 0);
      const th = f * Math.max(-1, Math.min(1, tau / (b.M * p.L * 0.12))) * 14 * Math.PI / 180, cx = X(v.p), bien = v.p === p.sol;
      let h = K.l(X(0), 176, X(p.L), 176, 'lm');
      for (let k = 0; k <= p.L; k++) h += K.l(X(k), 172, X(k), 180, 'lm') + K.t(X(k), 194, N(k), 's tm');
      h += K.f(1 - f, K.r(X(0) - 2, 108, 12, 68, 'fn', 1) + K.r(X(p.L) - 10, 108, 12, 68, 'fn', 1));
      h += K.p([[cx, YB + 4], [cx - 14, 150], [cx + 14, 150]], 'fg');
      h += K.p(gira([[X(0) - 6, YB - 4], [X(p.L) + 6, YB - 4], [X(p.L) + 6, YB + 4], [X(0) - 6, YB + 4]], cx, YB, th), 'fk');
      for (const [x, m] of p.m) {
        const w = 12 + 4 * m, alto = 10 + 3 * m, q = gira([[X(x) - w / 2, YB - 4 - alto], [X(x) + w / 2, YB - 4 - alto], [X(x) + w / 2, YB - 4], [X(x) - w / 2, YB - 4]], cx, YB, th);
        const [tx, ty] = gira([[X(x), YB - 10 - alto]], cx, YB, th)[0];
        h += K.p(q, 'fa') + K.t(tx, ty, `${N(m)} kg`, 's ta');
      }
      return h + K.f(f, K.c(X(b.xb), 176, 5, 'fo') + marca(K, bien, `Σm·x / Σm = ${N(b.My)}/${N(b.M)} = ${N(b.xb)}`)
        + K.t(8, 16, Math.abs(tau) < 1e-9 ? 'en equilibrio' : `se va a la ${tau > 0 ? 'derecha' : 'izquierda'}`, 's tm', 'start'));
    },
    lee: (v, p) => { const b = balance(p); return `$\\bar x = \\dfrac{${p.m.map(([x, m]) => `${m}\\cdot ${x}`).join(' + ')}}{${T(b.M)}} = ${T(b.xb)}$; tu apoyo: $${T(v.p)}$`; },
    aviso: (v, p) => {
      if (v.p === p.prom) return p.promedio;
      const tau = p.m.reduce((s, [x, m]) => s + m * (x - v.p), 0);
      return tau > 0 ? `Con el apoyo en ${N(v.p)} la regla cae a la derecha: los momentos de ese lado pesan más. Corre el apoyo hacia allá.`
        : `Con el apoyo en ${N(v.p)} la regla cae a la izquierda: los momentos de ese lado pesan más. Corre el apoyo hacia allá.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- armar los momentos de una lámina: x f y ½ f²
  // La región bajo y = f(x) con una franja marcada (su centro en (x, f/2)). Se arrastran los integrandos de Mᵧ y Mₓ y el valor del
  // área. Al comprobar aparece el centroide.   params { f, a, b, B, ef, xs, metas: [Mᵧ, Mₓ, A], fichas, trampas, mira: [3], ok }
  const CA = { x: 34, y: 10, w: 190, h: 120 };
  XG.rotula('centroide-arma-formulas', {
    slots: () => [{ x: 150, y: 168, w: 100, h: 32 }, { x: 150, y: 214, w: 100, h: 32 }, { x: 294, y: 168, w: 68, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 236,
    texto: p => { const L = lamina(p.f, p.a, p.b); return `$M_y = \\int_{${p.a}}^{${p.b}} ${p.tMy}\\,dx = ${T(L.My)}$, $M_x = \\int_{${p.a}}^{${p.b}} ${p.tMx}\\,dx = ${T(L.Mx)}$, $A = ${T(L.A)}$: $(\\bar x, \\bar y) = (${T(L.xb)}, ${T(L.yb)})$`; },
    fondo(K, p, f) {
      const P = INTK.plano(p.B, CA), F = pol(p.f), L = lamina(p.f, p.a, p.b), w = (p.b - p.a) / 12;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2 }) + INTK.area(K, P, F, p.a, p.b, 'fn') + INTK.curva(K, P, F, 'la gr', p.a, p.b)
        + K.r(P.X(p.xs - w / 2), P.Y(F(p.xs)), P.X(p.xs + w / 2) - P.X(p.xs - w / 2), P.Y(0) - P.Y(F(p.xs)), 'fa', 0)
        + K.c(P.X(p.xs), P.Y(F(p.xs) / 2), 4, 'fo') + K.t(P.X(p.xs) - 8, P.Y(F(p.xs) / 2) + 4, '(x, f/2)', 's to', 'end')
        + K.t(P.X(p.b) - 4, P.Y(F(p.b)) + 2, p.ef, 's ta', 'end');
      h += K.t(236, 34, 'franja:', 's tm', 'start') + K.t(236, 52, 'masa f·dx', 's tm', 'start') + K.t(236, 70, 'centro (x, f/2)', 's tm', 'start');
      h += K.t(8, 174, `M${sub('y')} = ∫`, 'ta', 'start') + K.t(204, 174, 'dx', 'ta', 'start') + K.t(236, 174, 'A =', 'ta', 'start')
        + K.t(8, 220, `M${sub('x')} = ∫`, 'ta', 'start') + K.t(204, 220, 'dx', 'ta', 'start')
        + K.t(236, 208, `x̄ = M${sub('y')}/A`, 's tm', 'start') + K.t(236, 226, `ȳ = M${sub('x')}/A`, 's tm', 'start');
      return h + K.f(f, K.c(P.X(L.xb), P.Y(L.yb), 6, 'fo') + K.l(P.X(L.xb), P.Y(0), P.X(L.xb), P.Y(L.yb), 'lo d')
        + K.t(236, 100, `x̄ = ${N(L.xb)}`, 's to', 'start') + K.t(236, 118, `ȳ = ${N(L.yb)}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- el punto donde se sostiene una lámina (x̄, ȳ)
  // La región bajo y = f(x) de a a b. Se arrastra un punto a cualquier lugar; al comprobar aparecen x̄ y ȳ con sus cuentas.
  //   params { f, a, b, ef, B, px, py, ymax, ini: [x, y], sol: [x̄, ȳ], doble, medio, mitad, mira, ok }
  const CL = { x: 40, y: 24, w: 270, h: 200 };
  XG.figura('centroide-lamina-punto', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: p => { const P = INTK.plano(p.B, CL); return [{ k: ['x', 'y'], min: [p.a, 0], max: [p.b, p.ymax], paso: [p.px, p.py], en: v => [P.X(v.x), P.Y(v.y)], de: (x, y) => [P.x(x), P.y(y)] }]; },
    ok: (v, p) => v.x === p.sol[0] && v.y === p.sol[1],
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => { const L = lamina(p.f, p.a, p.b); return `$A = ${T(L.A)}$, $\\bar x = \\tfrac{1}{A}\\int x\\,f\\,dx = ${T(L.xb)}$, $\\bar y = \\tfrac{1}{A}\\int \\tfrac12 f^2\\,dx = ${T(L.yb)}$`; },
    alto: () => 250, pie: 'Arrastra el punto adonde la lámina se sostendría en un dedo.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, CL), F = pol(p.f), L = lamina(p.f, p.a, p.b), bien = v.x === p.sol[0] && v.y === p.sol[1];
      let h = INTK.ejes(K, P, { dx: 0.5, dy: 1, rejilla: true }) + INTK.area(K, P, F, p.a, p.b, 'fa') + INTK.curva(K, P, F, 'la gr', p.a, p.b)
        + K.t(8, 16, p.ef, 's ta', 'start');
      return h + K.f(f, K.l(P.X(L.xb), P.Y(P.y0), P.X(L.xb), P.Y(P.y1), 'lo d') + K.l(P.X(P.x0), P.Y(L.yb), P.X(P.x1), P.Y(L.yb), 'lo d')
        + K.c(P.X(L.xb), P.Y(L.yb), 6, 'fo') + K.c(P.X(v.x), P.Y(v.y), 4, bien ? 'fo' : 'ff')
        + marca(K, bien, `x̄ = ${N(L.My)}/${N(L.A)} = ${N(L.xb)}`) + K.t(332, 32, `ȳ = ${N(L.Mx)}/${N(L.A)} = ${N(L.yb)}`, 's to', 'end'));
    },
    lee: (v, p) => { const L = lamina(p.f, p.a, p.b); return `Tu punto: $(${T(v.x)}, ${T(v.y)})$; el centroide: $\\left(\\tfrac{${T(L.My)}}{${T(L.A)}}, \\tfrac{${T(L.Mx)}}{${T(L.A)}}\\right) = (${T(L.xb)}, ${T(L.yb)})$`; },
    aviso: (v, p) => {
      if (v.y === 2 * p.sol[1]) return p.doble;
      if (v.x === (p.a + p.b) / 2) return p.medio;
      if (v.y === p.ymax / 2) return p.mitad;
      if (v.x === p.sol[0]) return 'x̄ está bien; ȳ no: cada franja tiene su centro a media altura, f/2, y pesa f·dx.';
      if (v.y === p.sol[1]) return 'ȳ está bien; x̄ no: cada franja pesa f·dx y su brazo es x. Divide el momento por el área.';
      return p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------- una figura hecha de piezas rectangulares
  // Se arrastra el punto de equilibrio; al comprobar cada pieza se vuelve una pesa en su centro (con su área) y el centroide
  // queda sobre la recta que las une.   params { piezas: [[x0, x1, y0, y1], …], B, mx, my, ini, sol, simetria, ys: { y: aviso },
  //   bajo, alto, ok }
  const CP = { x: 40, y: 26, w: 260, h: 200 };
  const juntas = p => {
    const ps = p.piezas.map(([a, b, c, d]) => ({ A: (b - a) * (d - c), x: (a + b) / 2, y: (c + d) / 2 })), A = ps.reduce((s, q) => s + q.A, 0);
    return { ps, A, x: ps.reduce((s, q) => s + q.A * q.x, 0) / A, y: ps.reduce((s, q) => s + q.A * q.y, 0) / A };
  };
  XG.figura('centroide-suma-piezas', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: p => { const P = INTK.plano(p.B, CP); return [{ k: ['x', 'y'], min: [0, 0], max: [p.mx, p.my], paso: 0.5, en: v => [P.X(v.x), P.Y(v.y)], de: (x, y) => [P.x(x), P.y(y)] }]; },
    ok: (v, p) => v.x === p.sol[0] && v.y === p.sol[1],
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => { const J = juntas(p); return `$\\bar y = \\dfrac{${J.ps.map(q => `${T(q.A)}\\cdot ${T(q.y)}`).join(' + ')}}{${T(J.A)}} = ${T(J.y)}$, $\\bar x = ${T(J.x)}$`; },
    alto: () => 250, pie: 'Arrastra el punto donde la placa se sostiene.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, CP), J = juntas(p), bien = v.x === p.sol[0] && v.y === p.sol[1];
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, rejilla: true });
      for (const [a, b, c, d] of p.piezas) h += K.r(P.X(a), P.Y(d), P.X(b) - P.X(a), P.Y(c) - P.Y(d), 'fa', 0);
      let g = J.ps.slice(1).map((q, i) => K.l(P.X(J.ps[i].x), P.Y(J.ps[i].y), P.X(q.x), P.Y(q.y), 'lo d')).join('');
      g += J.ps.map(q => K.c(P.X(q.x), P.Y(q.y), 4, 'fg') + K.t(P.X(q.x) + 8, P.Y(q.y) - 6, `A = ${N(q.A)}`, 's tg', 'start')).join('');
      g += K.c(P.X(J.x), P.Y(J.y), 6, 'fo') + K.c(P.X(v.x), P.Y(v.y), 4, bien ? 'fo' : 'ff')
        + marca(K, bien, `ȳ = ${J.ps.map(q => `${N(q.A)}·${N(q.y)}`).join(' + ')} / ${N(J.A)} = ${N(J.y)}`);
      return h + K.f(f, g);
    },
    lee: (v, p) => { const J = juntas(p); return `Tu punto: $(${T(v.x)}, ${T(v.y)})$; el centroide: $(${T(J.x)}, ${T(J.y)})$`; },
    aviso: (v, p) => (v.x !== p.sol[0] ? p.simetria : p.ys?.[String(v.y)] || (v.y < p.sol[1] ? p.bajo : p.alto)),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- Pappus: el disco que gira y forma una dona
  // Un disco de radio r a distancia d del eje (vertical). Al girar, su centro recorre una vuelta de largo 2πd y el volumen es
  // πr² · 2πd. Se arrastra el disco; al comprobar sale la dona y su volumen.   params { r, meta (en π²), mx, ini, sol, ok }
  const CD = { x: 20, y: 34, w: 300, h: 137 }, BD = { x0: -7, x1: 7, y0: -3.2, y1: 3.2 };
  const vol = (p, d) => 2 * p.r * p.r * d;   // el volumen en unidades de π²
  XG.figura('pappus-dona', {
    ini: p => ({ d: p.ini }),
    manijas: p => { const P = INTK.plano(BD, CD); return [{ k: 'd', min: p.r, max: p.mx, paso: 0.5, rot: () => 'd', en: v => [P.X(v.d), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.d === p.sol,
    sol: p => ({ d: p.sol }),
    texto: p => `$d = ${p.sol}$: $V = A \\cdot 2\\pi d = ${T(p.r * p.r)}\\pi \\cdot 2\\pi \\cdot ${p.sol} = ${T(p.meta)}\\pi^2$`,
    alto: () => 214, pie: 'Arrastra el disco: el eje es la recta punteada.',
    dib(v, K, p, f) {
      const P = INTK.plano(BD, CD), u = P.ux, bien = v.d === p.sol, ry = 0.24;
      let h = K.l(P.X(0), CD.y - 6, P.X(0), CD.y + CD.h + 6, 'lm d') + K.t(P.X(0) + 6, CD.y + CD.h + 4, 'eje', 's tm', 'start')
        + K.l(P.X(-6.8), P.Y(0), P.X(6.8), P.Y(0), 'ls')
        + K.pl(elipse(P.X(0), P.Y(0), v.d * u, v.d * u * ry), 'lo d')
        + K.c(P.X(-v.d), P.Y(0), p.r * u, 'fn') + K.c(P.X(v.d), P.Y(0), p.r * u, 'fa') + K.c(P.X(v.d), P.Y(0), 3, 'fo')
        + K.t(8, 16, `meta: V = ${N(p.meta)}π²`, 's ta', 'start') + K.t(8, 32, `área del disco: ${N(p.r * p.r)}π`, 's tm', 'start');
      const anillo = [v.d - p.r, v.d + p.r].map(R => K.pl(elipse(P.X(0), P.Y(0), R * u, R * u * ry), 'la')).join('')
        + K.pl(elipse(P.X(0), P.Y(-p.r), v.d * u, v.d * u * ry), 'lg') + K.pl(elipse(P.X(0), P.Y(p.r), v.d * u, v.d * u * ry), 'lg');
      return h + K.f(f, anillo + marca(K, bien, `V = ${N(p.r * p.r)}π · 2π·${N(v.d)} = ${N(vol(p, v.d))}π²`, 196));
    },
    lee: (v, p) => `$V = ${T(p.r * p.r)}\\pi \\cdot 2\\pi \\cdot ${T(v.d)} = ${T(vol(p, v.d))}\\pi^2$; la meta es $${T(p.meta)}\\pi^2$`,
    aviso: (v, p) => {
      if (v.d === p.sol - p.r) return 'Dejaste el borde de afuera del disco a la distancia buena, pero en Pappus cuenta el centroide: el centro del disco.';
      if (v.d === p.sol + p.r) return 'Dejaste el borde de adentro del disco a la distancia buena, pero en Pappus cuenta el centroide: el centro del disco.';
      if (v.d === 2 * p.sol) return 'Así A · π · d daría la meta, pero el centro da una vuelta entera: recorre 2πd, no πd.';
      return `Con d = ${N(v.d)} el volumen es ${N(vol(p, v.d))}π² y la meta es ${N(p.meta)}π²: ${vol(p, v.d) < p.meta ? 'aleja' : 'acerca'} el disco del eje.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------- Pappus con fichas: área, centroide, recorrido y volumen
  // Un triángulo gira alrededor del eje y. Se arrastran A, x̄, la distancia 2πx̄ y el volumen. Al comprobar, el centroide recorre
  // su vuelta.   params { tri: [[x, y] ×3], B, metas: [A, x̄, 2πx̄, V], fichas, trampas, mira: [4], ok }
  const CT = { x: 20, y: 8, w: 300, h: 98 };
  XG.rotula('pappus-arma-volumen', {
    slots: () => [{ x: 84, y: 142, w: 64, h: 32 }, { x: 236, y: 142, w: 64, h: 32 }, { x: 150, y: 192, w: 70, h: 32 }, { x: 276, y: 192, w: 76, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => `$A = ${p.tex[0]}$, $\\bar x = ${p.tex[1]}$, recorre $2\\pi \\bar x = ${p.tex[2]}$: $V = ${p.tex[3]}$`,
    fondo(K, p, f) {
      const P = INTK.plano(p.B, CT), cx = p.tri.reduce((s, q) => s + q[0], 0) / 3, cy = p.tri.reduce((s, q) => s + q[1], 0) / 3;
      let h = K.l(P.X(0), CT.y - 4, P.X(0), CT.y + CT.h + 4, 'lm d') + K.l(P.X(P.x0), P.Y(0), P.X(P.x1), P.Y(0), 'lm')
        + K.p(p.tri.map(([x, y]) => [P.X(-x), P.Y(y)]), 'fn') + K.p(p.tri.map(([x, y]) => [P.X(x), P.Y(y)]), 'fa')
        + p.tri.map(([x, y]) => K.t(P.X(x), P.Y(y) + (y ? -6 : 16), `(${N(x)}, ${N(y)})`, 's tm')).join('')
        + K.t(P.X(0) + 4, CT.y + 8, 'eje', 's tm', 'start');
      h += K.t(10, 148, 'A =', 'ta', 'start') + K.t(162, 148, 'x̄ =', 'ta', 'start') + K.t(8, 198, 'recorre 2πx̄ =', 's ta', 'start') + K.t(196, 198, 'V =', 'ta', 'start');
      return h + K.f(f, K.pl(elipse(P.X(0), P.Y(cy), cx * P.ux, cx * P.ux * 0.22), 'lo d') + K.c(P.X(cx), P.Y(cy), 5, 'fo'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------- en movimiento: una varilla de densidad variable y su apoyo
  // La varilla es más gruesa donde es más densa. Se fija el apoyo y al soltar se quitan las calzas: la varilla gira hacia el lado
  // cuyo momento ∫ ρ(x)(x − apoyo) dx gana, o se queda quieta en x̄ = ∫ x ρ / ∫ ρ.
  //   tiro { q, et, rho (coeficientes), L, er (texto de ρ), medio (aviso del punto medio), cuenta }
  const YV = 92;
  const varilla = t => { const M = integ(t.rho, 0, t.L), My = integ(mul([0, 1], t.rho), 0, t.L); return { M, My, xb: My / M }; };
  XG.tiros('centroide-varilla-apoyo', {
    perilla: t => ({ et: t.et, min: 0, max: t.L, cara: v => v, lee: v => `${v} m` }),
    meta: t => Math.round(varilla(t).xb),
    alto: 200, ms: 2000, pie: 'Fija el apoyo y suelta: se quitan las calzas.',
    dib(t, v, K, p, f) {
      const X = x => 30 + x * 280 / t.L, R = pol(t.rho), V = varilla(t);
      let rmax = 0; for (let i = 0; i <= 40; i++) rmax = Math.max(rmax, R(t.L * i / 40));
      const g = x => 5 + 22 * R(x) / rmax;
      const puesto = v != null, tau = puesto ? V.M * (V.xb - v) : 0, fase = Math.max(0, Math.min(1, (f - 0.25) / 0.75));
      const th = puesto ? fase * Math.max(-1, Math.min(1, tau / (V.M * t.L * 0.1))) * 16 * Math.PI / 180 : 0, cx = puesto ? X(v) : X(t.L / 2);
      let h = K.t(8, 16, t.er, 's ta', 'start') + K.l(X(0), 176, X(t.L), 176, 'lm');
      for (let k = 0; k <= t.L; k++) h += K.l(X(k), 172, X(k), 180, 'lm') + K.t(X(k), 194, N(k), 's tm');
      h += K.f(puesto ? 1 - Math.min(1, f * 4) : 1, K.r(X(0) - 2, YV + g(0) / 2, 12, 150 - YV - g(0) / 2, 'fn', 1) + K.r(X(t.L) - 10, YV + g(t.L) / 2, 12, 150 - YV - g(t.L) / 2, 'fn', 1));
      if (puesto) h += K.p([[cx, YV + 14], [cx - 14, 150], [cx + 14, 150]], 'fg');
      const arriba = [], abajo = [];
      for (let i = 0; i <= 40; i++) { const x = t.L * i / 40; arriba.push([X(x), YV - g(x) / 2]); abajo.push([X(x), YV + g(x) / 2]); }
      h += K.p(gira([...arriba, ...abajo.reverse()], cx, YV, th), 'fa');
      if (!puesto) return h;
      const bien = v === Math.round(V.xb);
      return h + K.f(f, K.c(X(V.xb), 176, 5, 'fo'))
        + K.t(332, 16, f < 1 ? '' : Math.abs(tau) < 1e-9 ? 'en equilibrio ✓' : `cae a la ${tau > 0 ? 'derecha' : 'izquierda'} ✗`, `s ${bien ? 'to' : 'tf'}`, 'end');
    },
    falla: (t, v) => {
      if (v === t.L / 2) return t.medio;
      const V = varilla(t);
      return `Con el apoyo en ${v} m la varilla cae a la ${V.xb > v ? 'derecha' : 'izquierda'}: el momento de ese lado, ∫ ρ(x)(x − ${v}) dx, es mayor.`;
    },
    cuenta: t => t.cuenta,
  });
})();
