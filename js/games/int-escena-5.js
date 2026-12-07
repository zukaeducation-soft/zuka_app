// Cálculo Integral · juegos de la lección int-5 «Antiderivadas» (spec 2026-12-07-curso-calculo-integral). Una primitiva F de f
// es una función con F' = f: su pendiente en cada x es lo que vale f ahí. Todas las primitivas son F + C (la misma curva subida
// o bajada). Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni
// colores propios.
(() => {
  const N = INTK.num;
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const sup = n => String(n).split('').map(c => SUP[c] || c).join('');
  // a·xⁿ para la escena: 0, 5, 3x, 2x³…
  const mono = (a, n) => (a === 0 ? '0' : n === 0 ? N(a) : `${a === 1 ? '' : a === -1 ? '−' : N(a)}x${n === 1 ? '' : sup(n)}`);
  const monoT = (a, n) => (a === 0 ? '0' : n === 0 ? `${a}` : `${a === 1 ? '' : a === -1 ? '-' : a}x${n === 1 ? '' : `^{${n}}`}`);
  // Segmento tangente: por (x, y) con pendiente s (en unidades del plano), de largo L píxeles.
  const tangente = (K, P, x, y, s, cls, L = 34) => {
    const dx = P.ux, dy = -s * P.uy, m = Math.hypot(dx, dy) || 1, ex = dx / m * L / 2, ey = dy / m * L / 2, X = P.X(x), Y = P.Y(y);
    return K.l(X - ex, Y - ey, X + ex, Y + ey, cls);
  };
  const dentro = (P, y) => y >= P.y0 && y <= P.y1;

  // --------------------------------------------------------------------- F' = f: armar F con las pendientes que da f
  // f vale una constante en cada tramo [i, i + 1]; F empieza en F(0) = F0 y se arrastran F(1), F(2), F(3).  v { a, b, c }
  //   params { f: [f₀, f₁, f₂], F0, trampa (pusiste los valores de f como alturas), ok }
  const PPf = INTK.plano({ x0: 0, x1: 3, y0: -2, y1: 3 }, { x: 46, y: 26, w: 270, h: 62 });
  const PPF = INTK.plano({ x0: 0, x1: 3, y0: -2, y1: 4 }, { x: 46, y: 118, w: 270, h: 132 });
  const KS = ['a', 'b', 'c'];
  const metasF = p => { const o = [p.F0]; p.f.forEach(s => o.push(o.at(-1) + s)); return o; };
  XG.figura('primitiva-por-pendientes', {
    ini: p => ({ a: p.F0, b: p.F0, c: p.F0 }),
    manijas: () => KS.map((k, i) => ({ k, min: -2, max: 4, paso: 1, en: v => [PPF.X(i + 1), PPF.Y(v[k])], de: (x, y) => PPF.y(y) })),
    ok: (v, p) => { const m = metasF(p); return KS.every((k, i) => v[k] === m[i + 1]); },
    sol: p => { const m = metasF(p); return { a: m[1], b: m[2], c: m[3] }; },
    texto: p => { const m = metasF(p); return `$F(1) = ${m[1]},\\; F(2) = ${m[2]},\\; F(3) = ${m[3]}$`; },
    alto: () => 270, pie: 'Arrastra los tres puntos de F, arriba o abajo.',
    dib(v, K, p, f) {
      let h = INTK.ejes(K, PPf, { dx: 1, dy: 2, etx: '', ety: 'f' }) + INTK.ejes(K, PPF, { dx: 1, dy: 2, rejilla: true, etx: 'x', ety: 'F' });
      p.f.forEach((s, i) => {
        const x0 = PPf.X(i), x1 = PPf.X(i + 1), y = PPf.Y(s), y0 = PPf.Y(0);
        h += K.r(x0, Math.min(y, y0), x1 - x0, Math.abs(y - y0), 'fg', 0) + K.l(x0, y, x1, y, 'lg gr') + K.t((x0 + x1) / 2, Math.min(y, y0) - 4, `f = ${N(s)}`, 's tg');
      });
      const pts = [[0, p.F0], ...KS.map((k, i) => [i + 1, Math.round(v[k])])];
      h += K.pl(pts.map(([x, y]) => [PPF.X(x), PPF.Y(y)]), 'la gr') + K.c(PPF.X(0), PPF.Y(p.F0), 5, 'fk');
      return h + K.f(f, pts.slice(1).map(([x, y], i) => {
        const d = y - pts[i][1], bien = d === p.f[i];
        return K.t((PPF.X(x) + PPF.X(x - 1)) / 2, PPF.Y(PPF.y1) + 14, `cambia ${N(d)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`);
      }).join(''));
    },
    lee: (v, p) => `$F(0) = ${p.F0},\\; F(1) = ${v.a},\\; F(2) = ${v.b},\\; F(3) = ${v.c}$`,
    aviso(v, p) {
      if (KS.every((k, i) => v[k] === p.f[i])) return p.trampa;
      const pts = [p.F0, v.a, v.b, v.c], i = p.f.findIndex((s, j) => pts[j + 1] - pts[j] !== s), d = pts[i + 1] - pts[i];
      return `Entre x = ${i} y x = ${i + 1}, f vale ${N(p.f[i])}: F tiene que cambiar ${N(p.f[i])} en ese tramo, y la tuya cambia ${N(d)}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- la familia F + C: otra primitiva de la misma f
  // F es un polinomio (coeficientes cF). La curva G = F + (una recta que pasa por c en xa y por d en xb) se arrastra con dos
  // manijas; G es otra primitiva de f solo si c = d ≠ 0: la misma curva subida o bajada.  v { c, d }
  //   params { cF: [c₀, c₁, c₂], fe, Fe, B: { x0, x1, y0, y1 }, dy, xa, xb, ini: [c, d], recta, misma, ok }
  const pv = (c, x) => c.reduce((s, a, i) => s + a * x ** i, 0);
  const pd = (c, x) => c.reduce((s, a, i) => s + (i ? i * a * x ** (i - 1) : 0), 0);
  const CAJA2 = { x: 34, y: 40, w: 290, h: 196 };
  const P2 = p => INTK.plano(p.B, CAJA2);
  XG.figura('familia-copia-paralela', {
    ini: p => ({ c: p.ini[0], d: p.ini[1] }),
    manijas: p => {
      const P = P2(p);
      return [
        { k: 'c', min: -3, max: 3, paso: 1, en: v => [P.X(p.xa), P.Y(pv(p.cF, p.xa) + v.c)], de: (x, y) => P.y(y) - pv(p.cF, p.xa) },
        { k: 'd', min: -3, max: 3, paso: 1, en: v => [P.X(p.xb), P.Y(pv(p.cF, p.xb) + v.d)], de: (x, y) => P.y(y) - pv(p.cF, p.xb) }];
    },
    ok: (v, p) => v.c === v.d && v.c !== 0,
    sol: p => ({ c: p.ini[0] || 2, d: p.ini[0] || 2 }),
    texto: () => '$G(x) = F(x) + C$ con $C \\neq 0$: la misma curva subida o bajada entera',
    alto: () => 250, pie: 'Arrastra las dos manijas de la curva G.',
    dib(v, K, p, f) {
      const P = P2(p), c = v.c, d = v.d, m = (d - c) / (p.xb - p.xa), G = x => pv(p.cF, x) + c + m * (x - p.xa);
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy, rejilla: true }) + INTK.curva(K, P, x => pv(p.cF, x), 'lg gr') + INTK.curva(K, P, G, 'la gr')
        + K.t(8, 14, `${p.fe}`, 's tm', 'start') + K.t(8, 30, `${p.Fe}`, 's tg', 'start') + K.t(332, 30, 'G: la tuya', 's ta', 'end');
      const xs = [p.B.x0 + 0.5, (p.B.x0 + p.B.x1) / 2, p.B.x1 - 0.5], igual = c === d;
      return h + K.f(f, xs.map(x => (dentro(P, pv(p.cF, x)) ? tangente(K, P, x, pv(p.cF, x), pd(p.cF, x), 'lm gr') : '')
        + (dentro(P, G(x)) ? tangente(K, P, x, G(x), pd(p.cF, x) + m, `${igual ? 'lo' : 'lf'} gr`) : '')).join('')
        + K.t(332, 14, igual ? `G − F = ${N(c)} en todo x` : `G − F va de ${N(c)} a ${N(d)}`, `s ${igual && c ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$G(${p.xa}) - F(${p.xa}) = ${v.c}$ y $G(${p.xb}) - F(${p.xb}) = ${v.d}$`,
    aviso: (v, p) => (v.c !== v.d ? p.recta : p.misma),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- la regla de la potencia: F(x) = a·xⁿ para f(x) = k·xʳ
  // Dos reglas: el coeficiente a y el exponente n. Al comprobar se dibuja F' sobre f.  v { a, n }
  //   params { k, r, x1, ymax, dy, ok }
  const CAJA3 = { x: 40, y: 30, w: 280, h: 148 };
  const P3 = p => INTK.plano({ x0: 0, x1: p.x1, y0: 0, y1: p.ymax }, CAJA3);
  XG.figura('primitiva-sube-exponente', {
    ini: () => ({ a: 1, n: 1 }),
    manijas: () => [{ k: 'a', min: 0, max: 12, paso: 1, et: 'a, el coeficiente de F' }, { k: 'n', min: 0, max: 5, paso: 1, et: 'n, el exponente de F' }],
    ok: (v, p) => v.n === p.r + 1 && v.a === p.k / (p.r + 1),
    sol: p => ({ a: p.k / (p.r + 1), n: p.r + 1 }),
    texto: p => `$F(x) = ${monoT(p.k / (p.r + 1), p.r + 1)}$`,
    alto: () => 296,
    dib(v, K, p, f) {
      const P = P3(p), a = Math.round(v.a), n = Math.round(v.n), da = a * n, dn = Math.max(0, n - 1), bien = da === p.k && dn === p.r && n > 0;
      let h = INTK.ejes(K, P, { dx: 0.5, dy: p.dy }) + INTK.curva(K, P, x => p.k * x ** p.r, 'lg gr') + INTK.curva(K, P, x => a * x ** n, 'la gr')
        + K.t(8, 16, `f(x) = ${mono(p.k, p.r)}`, 's tg', 'start') + K.t(332, 16, `F(x) = ${mono(a, n)}`, 's ta', 'end');
      return h + K.f(f, INTK.curva(K, P, x => da * x ** dn, 'lf gr d') + K.t(332, 34, `F′(x) = ${mono(da, dn)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$F(x) = ${monoT(v.a, v.n)}$, $F'(x) = ${monoT(v.a * v.n, Math.max(0, v.n - 1))}$`,
    aviso(v, p) {
      if (v.n === p.r - 1 && v.a === p.k * p.r) return `Eso es derivar f, no integrarla: al integrar el exponente sube a ${p.r + 1}.`;
      if (v.n === p.r + 1 && v.a === p.k) return `El exponente ya sube, pero falta dividir: al derivar ${mono(p.k, p.r + 1)} el ${p.r + 1} baja y multiplica.`;
      if (v.n !== p.r + 1) return `Al derivar xⁿ el exponente baja uno; para que F′ tenga exponente ${p.r}, F tiene que tener uno más.`;
      return `El exponente está bien. Al derivar ${mono(v.a, v.n)} sale ${mono(v.a * v.n, v.n - 1)}: el coeficiente tiene que dar ${p.k}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- rótulos: integrando y su primitiva
  // Cada renglón es una integral; se le arrastra su primitiva. Al comprobar sale la derivada que lo confirma.
  //   params { filas, metas, fichas, deriva, mira, trampas, ok }
  const yT = i => 30 + i * 52;
  const avisoRot = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  XG.rotula('tabla-de-primitivas', {
    slots: p => p.filas.map((_, i) => ({ x: 258, y: yT(i), w: 144, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: p => yT(p.filas.length - 1) + 30,
    texto: p => p.filas.map((r, i) => `${r} = ${p.metas[i]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((r, i) => K.t(8, yT(i) + 3, `${r} =`, '', 'start') + K.f(f, K.t(8, yT(i) + 21, p.deriva[i], 's to', 'start'))).join(''),
    aviso: avisoRot,
    bien: p => p.ok,
  });

  // Simplificar antes de integrar: cada integrando se multiplica, se divide o se desarrolla primero.
  //   params { filas, simple, metas, fichas, mira, trampas, ok }
  const yS = i => 52 + i * 76;
  XG.rotula('simplifica-y-primitiva', {
    slots: p => p.filas.map((_, i) => ({ x: 222, y: yS(i), w: 212, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: p => yS(p.filas.length - 1) + 24,
    texto: p => p.filas.map((r, i) => `${r} = ${p.metas[i]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((r, i) => K.t(8, yS(i) - 26, r, '', 'start') + K.t(108, yS(i) + 5, 'primitiva:', 's tm', 'end')
      + K.f(f, K.t(332, yS(i) - 26, p.simple[i], 's to', 'end')) + (i ? K.l(8, yS(i) - 44, 332, yS(i) - 44, 'ls') : '')).join(''),
    aviso: avisoRot,
    bien: p => p.ok,
  });

  // ----------------------------------------------------- dos respuestas que se ven distintas y son de la misma familia
  // sen²x y −cos²x son primitivas de 2·sen x·cos x. Se sube o se baja −cos²x + C hasta que se encime con sen²x.  v { c }
  //   params { c0, mira, cero, ok }
  const P6 = INTK.plano({ x0: 0, x1: 6.3, y0: -3, y1: 2.5 }, { x: 30, y: 40, w: 296, h: 190 });
  const PIS = ['0', 'π/2', 'π', '3π/2', '2π'];
  const A6 = x => Math.sin(x) ** 2, B6 = (x, c) => -(Math.cos(x) ** 2) + c;
  XG.figura('dos-respuestas-una-familia', {
    ini: p => ({ c: p.c0 }),
    manijas: () => [{ k: 'c', min: -2, max: 2, paso: 0.5, en: v => [P6.X(Math.PI), P6.Y(B6(Math.PI, v.c))], de: (x, y) => P6.y(y) + 1 }],
    ok: v => v.c === 1,
    sol: () => ({ c: 1 }),
    texto: () => '$C = 1$: $-\\cos^2 x + 1 = \\operatorname{sen}^2 x$',
    alto: () => 250, pie: 'Arrastra la curva −cos²x + C arriba o abajo.',
    dib(v, K, p, f) {
      const c = Math.round(v.c * 2) / 2;
      let h = INTK.ejes(K, P6, { dx: Math.PI / 2, dy: 1, rotx: x => PIS[Math.round(x / (Math.PI / 2))] || '' })
        + INTK.curva(K, P6, A6, 'lg gr') + INTK.curva(K, P6, x => B6(x, c), 'la gr')
        + K.t(8, 14, 'primera: sen²x', 's tg', 'start') + K.t(332, 14, `segunda: −cos²x ${c < 0 ? '−' : '+'} ${N(Math.abs(c))}`, 's ta', 'end');
      const bien = c === 1;
      return h + K.f(f, [Math.PI / 2, 3 * Math.PI / 2, 2.4].map(x => {
        const ya = A6(x), yb = B6(x, c);
        return Math.abs(ya - yb) < 0.05 ? K.c(P6.X(x), P6.Y(ya), 5, 'fo') : K.ar(P6.X(x), P6.Y(Math.max(P6.y0, yb)), P6.X(x), P6.Y(ya), 'lf');
      }).join('') + K.t(332, 32, bien ? 'se enciman: difieren en una constante' : `sen²x − (−cos²x + C) = ${N(1 - c)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$-\\cos^2 x + (${v.c})$`,
    aviso: (v, p) => (v.c === 0 ? p.cero : `${p.mira} Con C = ${N(v.c)} todavía no se enciman.`),
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------- en movimiento: un carrito que recorre la gráfica de F = k·g(x)
  // Se fija k y al soltar el carrito recorre F; su pendiente (flecha) se compara en cada punto con f (flecha punteada).
  //   tiro { q, g: 'pot3' | 'ln' | 'at', r }   (f = r·g′, así que la meta es k = r)
  const FORMAS = {
    pot3: { F: x => x ** 3, d: x => 3 * x * x, B: { x0: 0, x1: 1.5, y0: 0, y1: 28 }, dx: 0.5, dy: 7,
      Ft: k => `${k}x³`, dt: k => `${3 * k}x²`, FT: k => `${k}x^3`, dT: k => `${3 * k}x^2` },
    ln: { F: Math.log, d: x => 1 / x, B: { x0: 0.5, x1: 3, y0: -6, y1: 9 }, dx: 0.5, dy: 3,
      Ft: k => `${k} ln x`, dt: k => `${k}/x`, FT: k => `${k}\\ln x`, dT: k => `\\tfrac{${k}}{x}` },
    at: { F: Math.atan, d: x => 1 / (1 + x * x), B: { x0: 0, x1: 3, y0: 0, y1: 10 }, dx: 1, dy: 2,
      Ft: k => `${k} arctan x`, dt: k => `${k}/(1 + x²)`, FT: k => `${k}\\arctan x`, dT: k => `\\tfrac{${k}}{1 + x^2}` },
  };
  const CAJA7 = { x: 40, y: 34, w: 280, h: 128 };
  XG.tiros('carrito-sobre-primitiva', {
    perilla: () => ({ et: 'k, el coeficiente de F', min: 0, max: 8, cara: v => v, lee: v => `k = ${v}` }),
    meta: t => t.r, alto: 190, ms: 1700, pie: 'Fija k y suelta el carrito.',
    dib(t, v, K, p, f) {
      const S = FORMAS[t.g], P = INTK.plano(S.B, CAJA7);
      let h = INTK.ejes(K, P, { dx: S.dx, dy: S.dy }) + K.t(8, 16, `f(x) = ${S.dt(t.r)}`, 's tg', 'start');
      if (v == null) return h;
      const x = S.B.x0 + (S.B.x1 - S.B.x0) * Math.max(0.001, f), y = v * S.F(x), bien = v === t.r;
      h += K.t(332, 16, `F(x) = ${S.Ft(v)}`, 's ta', 'end') + INTK.curva(K, P, z => v * S.F(z), f >= 1 ? (bien ? 'lo gr' : 'lf gr') : 'la gr', S.B.x0, x);
      if (dentro(P, y)) h += tangente(K, P, x, y, t.r * S.d(x), 'lm d', 52) + tangente(K, P, x, y, v * S.d(x), 'la gr', 52) + K.c(P.X(x), P.Y(y), 7, 'fA');
      return h + K.f(f * 3 - 2, K.t(332, 180, `F′(x) = ${S.dt(v)} ${bien ? '= f(x) ✓' : '≠ f(x) ✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const S = FORMAS[t.g]; return `Con k = ${v}, F′(x) = ${S.dt(v)}: ${v < t.r ? 'se queda corta' : 'se pasa'} frente a f(x) = ${S.dt(t.r)}.`; },
    cuenta: t => { const S = FORMAS[t.g]; return `$F(x) = ${S.FT(t.r)} \\;\\Rightarrow\\; F'(x) = ${S.dT(t.r)} = f(x)$`; },
  });
})();
