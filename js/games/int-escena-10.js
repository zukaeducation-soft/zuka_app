// Cálculo Integral · juegos de la lección int-10 «Integración por partes» (spec 2026-12-07-curso-calculo-integral). La regla del
// producto al revés: ∫ u dv = uv − ∫ v du (el rectángulo uv partido en dos regiones), elegir una u que se simplifique al derivar,
// el signo menos, aplicarla dos veces, el caso que vuelve a la integral del principio y las integrales definidas, donde uv se
// evalúa en los dos límites. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) con el kit INTK y las piezas XPK.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);
  const T = v => String(Math.round(v * 1000) / 1000);
  const PI = Math.PI;
  // Múltiplos de π: k cuartos (q = 4) o k medios (q = 2), en texto plano y en TeX.
  const piTxt = (k, q = 4) => {
    if (k === 0) return '0';
    const g = (a, b) => (b ? g(b, a % b) : a), d = g(k, q), n = k / d, m = q / d;
    return `${n === 1 ? '' : n}π${m === 1 ? '' : `/${m}`}`;
  };
  const piTex = (k, q = 4) => {
    if (k === 0) return '0';
    const g = (a, b) => (b ? g(b, a % b) : a), d = g(k, q), n = k / d, m = q / d;
    return m === 1 ? `${n === 1 ? '' : n}\\pi` : `\\tfrac{${n === 1 ? '' : n}\\pi}{${m}}`;
  };
  // Área con signo bajo una f suave: se parte donde f cambia de signo (arriba con `pos`, abajo con `neg`).
  function areaS(K, P, f, a, b, pos = 'fa', neg = 'ff') {
    if (!(b - a > 1e-9)) return '';
    const n = 120, cortes = [a];
    for (let i = 1; i <= n; i++) {
      const u = a + (b - a) * (i - 1) / n, w = a + (b - a) * i / n;
      if (f(u) * f(w) < 0) { let lo = u, hi = w; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } cortes.push((lo + hi) / 2); }
    }
    cortes.push(b);
    let h = '';
    for (let i = 1; i < cortes.length; i++) {
      const u = cortes[i - 1], w = cortes[i];
      if (w - u < 1e-9) continue;
      h += INTK.area(K, P, f, u, w, f((u + w) / 2) >= 0 ? pos : neg);
    }
    return h;
  }

  // ------------------------------------------------------------------------- el rectángulo uv partido en dos regiones
  // La curva va de (u(a), v(a)) a (u(b), v(b)). Debajo de ella está ∫ v du (dato); a su izquierda, ∫ u dv. Las dos juntas son el
  // rectángulo grande menos el pequeño. Se elige ∫ u dv con la regla; al comprobar se pinta la región de la izquierda.
  //   params { pts: [[u, v], …] (crecientes), max, ini, sol, trampas: { valor: aviso }, mira: [poco, mucho], ok }
  const B1 = { x0: 0, x1: 5, y0: 0, y1: 5 }, C1 = { x: 34, y: 22, w: 176, h: 176 };
  const abajo = pts => pts.slice(1).reduce((s, q, i) => s + (pts[i][1] + q[1]) / 2 * (q[0] - pts[i][0]), 0);
  const izq = pts => pts.slice(1).reduce((s, q, i) => s + (pts[i][0] + q[0]) / 2 * (q[1] - pts[i][1]), 0);
  const uvAB = pts => { const [ua, va] = pts[0], [ub, vb] = pts.at(-1); return [ub * vb, ua * va]; };
  XG.figura('partes-rectangulo', {
    ini: p => ({ A: p.ini }),
    manijas: p => [{ k: 'A', min: 0, max: p.max, paso: 1, et: 'tu valor del área ∫ u dv' }],
    ok: (v, p) => v.A === p.sol,
    sol: p => ({ A: p.sol }),
    texto: p => { const [g, c] = uvAB(p.pts); return `$\\int u\\,dv = \\big[uv\\big] - \\int v\\,du = (${g} - ${c}) - ${T(abajo(p.pts))} = ${p.sol}$`; },
    alto: () => 288, pie: 'Elige el área de la región de la izquierda con la regla.',
    dib(v, K, p, f) {
      const P = INTK.plano(B1, C1), q = p.pts.map(([u, w]) => [P.X(u), P.Y(w)]), [ua, va] = p.pts[0], [ub, vb] = p.pts.at(-1);
      const [g, c] = uvAB(p.pts), ab = abajo(p.pts), bien = v.A === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, rejilla: true, etx: 'u', ety: 'v' });
      h += K.p([...q, [P.X(ub), P.Y(0)], [P.X(ua), P.Y(0)]], 'fg');
      const zona = [...q, [P.X(0), P.Y(vb)], [P.X(0), P.Y(va)]];
      h += K.pl([...zona, zona[0]], 'lm d') + K.f(f, K.p(zona, bien ? 'fo' : 'fa'));
      h += K.l(P.X(0), P.Y(vb), P.X(ub), P.Y(vb), 'lo d') + K.l(P.X(ub), P.Y(vb), P.X(ub), P.Y(0), 'lo d')
        + K.l(P.X(0), P.Y(va), P.X(ua), P.Y(va), 'lm d') + K.l(P.X(ua), P.Y(va), P.X(ua), P.Y(0), 'lm d');
      h += K.pl(q, 'la gr') + K.c(q[0][0], q[0][1], 4, 'fk') + K.c(q.at(-1)[0], q.at(-1)[1], 4, 'fk');
      h += K.t(222, 40, 'abajo:', 's tm', 'start') + K.t(222, 58, `∫ v du = ${N(ab)}`, 's tg', 'start')
        + K.t(222, 88, 'izquierda:', 's tm', 'start') + K.t(222, 106, `∫ u dv = ${v.A}`, 's ta', 'start');
      return h + K.f(f, K.t(222, 140, `uv: ${N(g)} − ${N(c)} = ${N(g - c)}`, 's to', 'start')
        + K.t(222, 160, `${N(g - c)} − ${N(ab)} = ${N(g - c - ab)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => { const [g, c] = uvAB(p.pts); return `Tu valor: $${v.A}$; $\\big[uv\\big] - \\int v\\,du = ${g - c} - ${T(abajo(p.pts))} = ${T(izq(p.pts))}$`; },
    aviso: (v, p) => p.trampas?.[String(v.A)] || (v.A < p.sol ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- elegir u: la que se simplifica al derivar
  // Tres integrales; a cada una se le arrastra su u. Al comprobar, junto a cada fila sale la integral ∫ v du que queda.
  //   params { ints: [3 textos], metas: [u de cada una], fichas, resto: [lo que queda con la buena elección], trampas, mira, ok }
  XG.rotula('partes-elige-u', {
    slots: () => [0, 1, 2].map(i => ({ x: 168, y: 52 + i * 52, w: 92, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 200,
    texto: p => p.ints.map((s, i) => `${s}: u = ${p.metas[i]}`).join('; '),
    fondo(K, p, f) {
      let h = K.t(14, 16, 'integral', 's tm', 'start') + K.t(168, 16, 'u', 's tm') + K.f(f, K.t(222, 16, 'queda: ∫ v du', 's to', 'start'));
      p.ints.forEach((s, i) => {
        const y = 52 + i * 52;
        h += K.t(14, y + 5, s, 'ta', 'start') + K.t(116, y + 5, 'u =', 's tm', 'end') + K.f(f, K.t(222, y + 5, p.resto[i], 's to', 'start'));
      });
      return h;
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------ el signo menos: se arma la primitiva y se deriva
  // ∫ x·trig(ax) dx por partes. Se elige el coeficiente k del último término de F; al comprobar se dibuja F′ encima del integrando:
  // solo con el k bueno coinciden.   params { fn: 'cos' | 'sen', a, min, max, paso, ini, sol, ver (texto de F con k), trampas, mira, ok }
  const C3 = { x: 34, y: 34, w: 280, h: 160 };
  const fTrig = p => (p.fn === 'cos' ? x => x * Math.cos(p.a * x) : x => x * Math.sin(p.a * x));
  // F_k y su derivada: cos → x·sen(ax)/a + k·cos(ax);  sen → −x·cos(ax)/a + k·sen(ax).
  const Fk = (p, k) => (p.fn === 'cos' ? x => x * Math.sin(p.a * x) / p.a + k * Math.cos(p.a * x) : x => -x * Math.cos(p.a * x) / p.a + k * Math.sin(p.a * x));
  const dFk = (p, k) => (p.fn === 'cos' ? x => Math.sin(p.a * x) / p.a + x * Math.cos(p.a * x) - k * p.a * Math.sin(p.a * x)
    : x => -Math.cos(p.a * x) / p.a + x * Math.sin(p.a * x) + k * p.a * Math.cos(p.a * x));
  const p3 = () => INTK.plano({ x0: 0, x1: 3, y0: -3.2, y1: 3.2 }, C3);
  XG.figura('partes-coeficiente', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: p.min, max: p.max, paso: p.paso, et: 'el coeficiente k del último término' }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$k = ${T(p.sol)}$: ${p.tex}`,
    alto: () => 290, pie: 'Mueve k; al comprobar se deriva tu F.',
    dib(v, K, p, f) {
      const P = p3(), bien = v.k === p.sol;
      let h = K.t(8, 16, p.ver.replace('k', N(v.k)), 's ta', 'start')
        + INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '' }) + INTK.curva(K, P, fTrig(p), 'lg gr') + K.t(P.X(3) - 4, P.Y(3) + 2, p.fnTxt, 's tg', 'end');
      h += K.f(1 - f, INTK.curva(K, P, Fk(p, v.k), 'la') + K.t(P.X(0.1), P.Y(-3) - 2, 'F(x), tu primitiva', 's ta', 'start'));
      return h + K.f(f, INTK.curva(K, P, dFk(p, v.k), `${bien ? 'lo' : 'lf'} gr d`)
        + K.t(P.X(0.1), P.Y(-3) - 2, bien ? 'F′ = integrando ✓' : 'F′ no es el integrando ✗', `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => { const r = (p.fn === 'cos' ? 1 : -1) * (1 / p.a - v.k * p.a); return `Con $k = ${T(v.k)}$: $F'(x) - \\text{integrando} = ${T(r)}\\,${p.fn === 'cos' ? '\\operatorname{sen}' : '\\cos'} ${p.a === 1 ? '' : p.a}x$`; },
    aviso: (v, p) => p.trampas?.[String(v.k)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------------------- dos veces: la tabla de partes
  // ∫ x²·e^{cx} dx: se deriva x² hasta 0 y se integra la exponencial; los productos en diagonal llevan signos + − +. Se arrastran
  // los tres términos del resultado; al comprobar se dibujan las flechas de la tabla.   params { int, D, I, metas, fichas, trampas, mira, ok }
  XG.rotula('partes-dos-veces', {
    slots: () => [62, 170, 278].map(x => ({ x, y: 160, w: 100, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 200,
    texto: p => `${p.int} = ${p.metas.join(' ')} + C`,
    fondo(K, p, f) {
      let h = K.t(14, 16, 'u y sus derivadas', 's tm', 'start') + K.t(326, 16, 'dv y sus integrales', 's tm', 'end');
      p.D.forEach((s, i) => { h += K.t(60, 40 + i * 20, s, 's ta'); });
      p.I.forEach((s, i) => { h += K.t(280, 40 + i * 20, s, 's tg'); });
      h += K.f(f, [0, 1, 2].map(i => K.ar(84, 36 + i * 20, 246, 54 + i * 20, 'lo') + K.t(165, 44 + i * 20, '+−+'[i], 's to')).join(''));
      return h + K.t(170, 124, `${p.int} =`, 'ta') + K.t(326, 192, '+ C', 's tm', 'end');
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- el caso que vuelve: la balanza de la I
  // Tras dos veces por partes queda I = R − b·I. Se elige cuántas I quedan a la izquierda al pasar la de la derecha; la balanza se
  // queda quieta mientras se responde y al comprobar se inclina si no equilibra (R vale c·I con c el bueno).
  //   params { eq, R, b, min, max, paso, ini, sol, trampas, mira, ok }
  XG.figura('partes-ciclica', {
    ini: p => ({ c: p.ini }),
    manijas: p => [{ k: 'c', min: p.min, max: p.max, paso: p.paso, et: 'cuántas I quedan a la izquierda' }],
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$${T(p.sol)}\\,I = R$, así que $I = \\tfrac{R}{${T(p.sol)}}$`,
    alto: () => 270, pie: 'Elige cuántas I quedan del lado izquierdo.',
    dib(v, K, p, f) {
      const bien = v.c === p.sol, ang = f * Math.max(-0.22, Math.min(0.22, (p.sol - v.c) * 0.25));   // > 0: pesa más R (derecha)
      const cx = 170, cy = 104, L = 120, at = s => [cx + s * L * Math.cos(ang), cy + s * L * Math.sin(ang)];
      const [xa, ya] = at(-1), [xb, yb] = at(1);
      let h = K.t(170, 18, p.eq, 'ta') + K.t(170, 38, p.R, 's tm');
      h += K.p([[cx, cy], [cx - 16, 196], [cx + 16, 196]], 'fn') + K.l(xa, ya, xb, yb, 'lm gr') + K.c(cx, cy, 4, 'fk');
      // Platillo izquierdo: c unidades de I, en bloques de un cuarto.
      const n = Math.round(v.c / 0.25), w = 9, x0 = xa - Math.min(n, 12) * w / 2;
      h += K.l(xa - 44, ya + 34, xa + 44, ya + 34, 'lm gr') + K.l(xa, ya, xa - 40, ya + 34, 'lm') + K.l(xa, ya, xa + 40, ya + 34, 'lm');
      for (let i = 0; i < n; i++) { const fila = Math.floor(i / 12), col = i % 12; h += K.r(x0 + col * w, ya + 34 - 12 * (fila + 1), w - 1, 11, i < 4 * Math.floor(n / 4) ? 'fa' : 'fg', 1); }
      h += K.t(xa, ya + 52, `${N(v.c)} · I`, 's ta');
      // Platillo derecho: R.
      h += K.l(xb - 44, yb + 34, xb + 44, yb + 34, 'lm gr') + K.l(xb, yb, xb - 40, yb + 34, 'lm') + K.l(xb, yb, xb + 40, yb + 34, 'lm')
        + K.r(xb - 26, yb + 8, 52, 25, 'fk', 3) + K.t(xb, yb + 26, 'R', 'ta') + K.t(xb, yb + 52, 'R', 's tm');
      return h + K.f(f, K.t(170, 212, bien ? 'equilibra ✓' : 'no equilibra ✗', `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `Tu lado izquierdo: $${T(v.c)}\\,I$; queda $I + ${T(p.b)}\\,I = ${T(p.sol)}\\,I = R$`,
    aviso: (v, p) => p.trampas?.[String(v.c)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- partes con límites: el área neta de x·sen x o x·cos x
  // Se arrastra b (en cuartos de π) por el eje; el área con signo de 0 a b se pinta en vivo. Hay que llegar a la meta usando la
  // primitiva por partes y evaluándola en los dos límites. Al comprobar sale el valor.
  //   params { fn: 'sen' | 'cos', meta (texto), M (valor), ini, sol (k), trampas: { k: aviso }, mira: [poco, mucho] }
  const C6 = { x: 34, y: 30, w: 280, h: 186 };
  const f6 = p => (p.fn === 'sen' ? x => x * Math.sin(x) : x => x * Math.cos(x));
  const F6 = p => (p.fn === 'sen' ? b => Math.sin(b) - b * Math.cos(b) : b => b * Math.sin(b) + Math.cos(b) - 1);
  const p6 = p => INTK.plano(p.fn === 'sen' ? { x0: 0, x1: 2 * PI, y0: -5.2, y1: 2.6 } : { x0: 0, x1: 2 * PI, y0: -3.8, y1: 6.6 }, C6);
  XG.figura('partes-area-seno', {
    ini: p => ({ k: p.ini }),
    manijas: p => { const P = p6(p); return [{ k: 'k', min: 1, max: 8, paso: 1, rot: () => 'b', en: v => [P.X(v.k * PI / 4), P.Y(0)], de: x => P.x(x) / (PI / 4) }]; },
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$b = ${piTex(p.sol)}$: $\\int_0^{${piTex(p.sol)}} x\\,${p.fn === 'sen' ? '\\operatorname{sen}' : '\\cos'} x\\,dx = ${p.metaTex}$`,
    alto: () => 250, pie: 'Arrastra b por el eje: el área con signo se pinta sola.',
    dib(v, K, p, f) {
      const P = p6(p), b = v.k * PI / 4, val = F6(p)(b), bien = v.k === p.sol;
      let h = INTK.ejes(K, P, { dx: PI / 2, dy: 2, etx: 'x', ety: '', rotx: x => piTxt(Math.round(x / (PI / 4))) });
      h += areaS(K, P, f6(p), 0, b) + INTK.curva(K, P, f6(p), 'la gr') + K.t(8, 16, `meta: ∫ de 0 a b = ${p.meta}`, 's ta', 'start');
      h += K.t(332, 16, `x·${p.fn} x`, 's tm', 'end');
      return h + K.f(f, K.t(332, 238, `∫ de 0 a ${piTxt(v.k)} = ${N(val)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\int_0^{${piTex(v.k)}} x\\,${p.fn === 'sen' ? '\\operatorname{sen}' : '\\cos'} x\\,dx = ${T(F6(p)(v.k * PI / 4))}$`,
    aviso: (v, p) => { const val = F6(p)(v.k * PI / 4); return p.trampas?.[String(v.k)] || `En b = ${piTxt(v.k)} el área neta vale ${N(val)}, ${val < p.M ? 'menos' : 'más'} que la meta.`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------- en movimiento: el carrito cuya posición sale integrando por partes
  // v(t) = c·t·cos t o c·t·sen t (m/s), sale de s = 0. Se fija el instante (en medios de π) y al soltar el tiempo corre: el área
  // bajo v se pinta y el carrito avanza o retrocede con ella.   tiro { q, fn, c, N (posición pedida), T (k), otra }
  const CV = { x: 34, y: 26, w: 280, h: 92 }, TMAX = 3 * PI;
  const vel = t => (t.fn === 'cos' ? s => t.c * s * Math.cos(s) : s => t.c * s * Math.sin(s));
  const pos = t => (t.fn === 'cos' ? s => t.c * (s * Math.sin(s) + Math.cos(s) - 1) : s => t.c * (Math.sin(s) - s * Math.cos(s)));
  const rango = t => { let lo = 0, hi = 0; for (let i = 0; i <= 120; i++) { const y = pos(t)(TMAX * i / 120); lo = Math.min(lo, y); hi = Math.max(hi, y); } return [lo, hi]; };
  XG.tiros('partes-carrito', {
    perilla: () => ({ et: 'instante pedido', min: 0, max: 6, cara: k => piTxt(k, 2), lee: k => `t = ${piTxt(k, 2)} s` }),
    meta: t => t.T, alto: 206, ms: 1900, pie: 'Fija el instante y suelta: el tiempo corre.',
    dib(t, v, K, p, f) {
      const vm = Math.max(...Array.from({ length: 61 }, (_, i) => Math.abs(vel(t)(TMAX * i / 60)))) * 1.1;
      const P = INTK.plano({ x0: 0, x1: TMAX, y0: -vm, y1: vm }, CV), s = v == null ? 0 : v * PI / 2 * f;
      let h = K.t(8, 16, 'velocidad v(t) en m/s', 's tm', 'start') + INTK.ejes(K, P, { dx: PI, dy: 0, etx: 't', ety: '', rotx: x => piTxt(Math.round(x / PI), 1) });
      h += areaS(K, P, vel(t), 0, s) + INTK.curva(K, P, vel(t), 'la gr');
      if (v != null) h += K.l(P.X(s), CV.y, P.X(s), CV.y + CV.h, 'lm d');
      // El riel: de lo a hi metros.
      const [lo, hi] = rango(t), m = Math.max(1, (hi - lo) * 0.06), X = y => 34 + (y - (lo - m)) / (hi - lo + 2 * m) * 272, yr = 178;
      h += K.l(34, yr, 306, yr, 'lm gr') + K.l(X(0), yr - 6, X(0), yr + 6, 'lm') + (Math.abs(X(t.N) - X(0)) > 30 ? K.t(X(0), yr + 18, '0', 's tm') : '')
        + K.l(X(t.N), yr - 30, X(t.N), yr + 6, 'lo gr') + K.t(X(t.N), yr + 18, `${N(t.N)} m`, 's to');
      const xc = X(v == null ? 0 : pos(t)(s));
      h += K.r(xc - 14, yr - 22, 28, 14, 'fk', 3) + K.c(xc - 8, yr - 5, 4, 'fn') + K.c(xc + 8, yr - 5, 4, 'fn');
      if (v == null) return h;
      const bien = v === t.T;
      return h + K.f(f * 3 - 2, K.t(332, 200, `en t = ${piTxt(v, 2)}: s = ${N(pos(t)(v * PI / 2))} m`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const y = pos(t)(v * PI / 2); return Math.abs(y - t.N) < 1e-9 ? (t.otra || (v === 0 ? 'En t = 0 el carrito apenas sale; se pide cuándo vuelve a estar ahí.' : 'En ese instante también está ahí, pero no es el que se pide.')) : `En t = ${piTxt(v, 2)} s el carrito está en ${N(y)} m, no en ${N(t.N)} m.`; },
    cuenta: t => `$s(${piTex(t.T, 2)}) = \\int_0^{${piTex(t.T, 2)}} v(t)\\,dt = ${t.Ntex || T(t.N)}$`,
  });
})();
