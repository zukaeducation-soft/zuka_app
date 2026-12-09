// Cálculo Integral · juegos de la lección int-20 «Cascarones cilíndricos» (spec 2026-12-07-curso-calculo-integral). Una tira
// delgada paralela al eje de giro barre un tubo hueco, un cascarón: desenrollado es una lámina de largo 2πr, alto h y grosor Δx, y
// el volumen del sólido es 2π∫(radio)(altura) dx, con el radio medido desde el eje de giro. Los sólidos van en 2D con perspectiva
// sencilla (óvalos para las bocas de los tubos). Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y
// las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                       // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);           // número para TeX
  // Óvalo (la boca de un tubo vista de lado) como polígono, o solo su borde.
  const ovalo = (K, cx, cy, rx, ry, cls, n = 36) => {
    const q = [];
    for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n; q.push([cx + Math.max(rx, 0.4) * Math.cos(a), cy + Math.max(ry, 0.4) * Math.sin(a)]); }
    return K.p(q, cls);
  };
  const borde = (K, cx, cy, rx, ry, cls, n = 36) => {
    const q = [];
    for (let i = 0; i <= n; i++) { const a = 2 * Math.PI * i / n; q.push([cx + Math.max(rx, 0.4) * Math.cos(a), cy + Math.max(ry, 0.4) * Math.sin(a)]); }
    return K.pl(q, cls);
  };
  // Pared de un tubo parado: de la boca de arriba (yT) a la de abajo (yB), con la mitad de enfrente de cada boca.
  const tubo = (K, cx, yT, yB, rx, ry, cls, n = 24) => {
    const q = [];
    for (let i = 0; i <= n; i++) { const a = Math.PI * i / n; q.push([cx + rx * Math.cos(a), yB + ry * Math.sin(a)]); }
    for (let i = n; i >= 0; i--) { const a = Math.PI * i / n; q.push([cx + rx * Math.cos(a), yT + ry * Math.sin(a)]); }
    return K.p(q, cls);
  };

  // ------------------------------------------------------------------------- un cascarón desenrollado: largo 2πr
  // Arriba un tubo delgado (radio r, altura h, grosor e). Se corta y se desenrolla: se arrastra el extremo de la lámina sobre una
  // regla marcada en múltiplos de π. Al comprobar sale el largo verdadero y el volumen 2πr·h·e.
  //   params { r, h, e, ini, min, max, sol (= 2r), trampas: { valor: aviso }, mira: [corto, largo], ok }
  const X1 = L => 24 + 32 * L, YP1 = 140, U1 = 20;
  XG.figura('cascaron-desenrolla', {
    ini: p => ({ L: p.ini }),
    manijas: p => [{ k: 'L', min: p.min, max: p.max, paso: 1, rot: () => 'L', en: v => [X1(v.L), YP1 + p.h * U1 / 2], de: x => (x - 24) / 32 }],
    ok: (v, p) => v.L === p.sol,
    sol: p => ({ L: p.sol }),
    texto: p => `largo $2\\pi r = ${p.sol}\\pi$; $\\Delta V \\approx 2\\pi r\\,h\\,\\Delta x = ${T(p.sol * p.h * p.e)}\\pi$`,
    alto: () => 236, pie: 'Arrastra el extremo de la lámina.',
    dib(v, K, p, f) {
      const cx = 92, yT = 30, yB = yT + p.h * U1, rx = p.r * U1, ry = 0.28 * rx, ri = (p.r - p.e) * U1, bien = v.L === p.sol;
      let h = tubo(K, cx, yT, yB, rx, ry, 'fa') + ovalo(K, cx, yT, rx, ry, 'fg') + ovalo(K, cx, yT, ri, 0.28 * ri, 'fn')
        + K.l(cx, yT + ry, cx, yB + ry, 'lf gr d') + K.l(cx, yT, cx + rx, yT, 'lm');
      h += K.t(174, 30, `radio r = ${N(p.r)} cm`, 's tm', 'start') + K.t(174, 50, `altura h = ${N(p.h)} cm`, 's tm', 'start')
        + K.t(174, 70, `grosor Δx = ${N(p.e)} cm`, 's tm', 'start');
      h += K.ar(cx, yB + ry + 6, cx, YP1 - 12, 'lm') + K.t(cx + 10, YP1 - 16, 'se corta y se desenrolla', 's tm', 'start');
      // La lámina: cara de enfrente y su canto (el grosor).
      const x1 = X1(v.L), alto = p.h * U1, g = 8;
      h += K.p([[24, YP1], [x1, YP1], [x1 + g, YP1 - g], [24 + g, YP1 - g]], 'fg') + K.r(24, YP1, x1 - 24, alto, 'fa', 0);
      // Regla en múltiplos de π.
      h += K.l(24, 194, X1(p.max), 194, 'lm') + K.t(24, 210, '0', 's tm');
      for (let k = 1; k <= p.max; k++) h += K.l(X1(k), 190, X1(k), 198, 'lm') + K.t(X1(k), 210, k === 1 ? 'π' : `${k}π`, 's tm');
      h += K.f(f, K.pl([[24, YP1], [X1(p.sol), YP1], [X1(p.sol), YP1 + alto], [24, YP1 + alto]], 'lo gr d')
        + K.t(8, 230, `ΔV ≈ ${v.L}π · ${N(p.h)} · ${N(p.e)} = ${N(v.L * p.h * p.e)}π cm³`, 's to', 'start'));
      return h + K.f(f, K.t(332, 16, `largo ${v.L}π ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `largo $= ${v.L}\\pi$; volumen $\\approx ${v.L}\\pi \\cdot ${p.h} \\cdot ${p.e} = ${T(v.L * p.h * p.e)}\\pi$`,
    aviso: (v, p) => p.trampas?.[v.L] || (v.L < p.sol ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------ qué tira pesa más: el cascarón vale radio × altura
  // La región bajo la recta y = H(1 − x/b) gira sobre el eje y. Se arrastra una tira vertical; se ve el cascarón que barre. Al
  // comprobar sale su r·h y el mayor.   params { H, b, w, ini, min, max, sol, trampas: { alta, ancha }, mira: [antes, despues], ok }
  const C2 = { x: 20, y: 34, w: 300, h: 186 };
  const p2 = p => INTK.plano({ x0: -p.b - 0.4, x1: p.b + 0.6, y0: -0.6, y1: p.H + 0.6 }, C2);
  const f2 = p => x => p.H * (1 - x / p.b);
  XG.figura('cascaron-pesa-tira', {
    ini: p => ({ c: p.ini }),
    manijas: p => { const P = p2(p); return [{ k: 'c', min: p.min, max: p.max, paso: 0.25, rot: () => 'x', en: v => [P.X(v.c), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$x = ${p.sol}$: $r \\cdot h = ${p.sol} \\cdot ${T(f2(p)(p.sol))} = ${T(p.sol * f2(p)(p.sol))}$, el mayor; $V = 2\\pi\\int_0^{${p.b}} x\\,(${p.H} - ${T(p.H / p.b)}x)\\,dx = ${T(p.H * p.b * p.b / 3)}\\pi$`,
    alto: () => 246, pie: 'Arrastra la tira por el eje x.',
    dib(v, K, p, f) {
      const P = p2(p), g = f2(p), hc = g(v.c), rx = v.c * P.ux, ry = 0.2 * rx, bien = v.c === p.sol;
      let h = tubo(K, P.X(0), P.Y(hc), P.Y(0), rx, ry, 'fh') + borde(K, P.X(0), P.Y(hc), rx, ry, 'lm');
      h += INTK.ejes(K, P, { dx: 1, dy: 2, etx: 'x', ety: '' }) + INTK.area(K, P, g, 0, p.b, 'fc') + INTK.curva(K, P, g, 'la gr', 0, p.b)
        + K.t(P.X(p.b * 0.55) + 8, P.Y(g(p.b * 0.55)) - 6, `y = ${N(p.H)} − ${N(p.H / p.b)}x`, 's ta', 'start');
      h += K.r(P.X(-v.c - p.w / 2), P.Y(hc), p.w * P.ux, hc * P.uy, 'fh', 0) + K.r(P.X(v.c - p.w / 2), P.Y(hc), p.w * P.ux, hc * P.uy, 'fa', 0)
        + K.l(P.X(0), P.Y(P.y0), P.X(0), P.Y(P.y1), 'lo d') + K.t(P.X(0) - 6, 46, 'eje de giro', 's to', 'end');
      h += K.t(8, 16, 'el cascarón de más volumen', 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `r·h = ${N(v.c)} · ${N(hc)} = ${N(v.c * hc)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(332, 34, `el mayor: ${N(p.sol * g(p.sol))}, en x = ${N(p.sol)}`, 's to', 'end'));
    },
    lee: (v, p) => `cascarón en $x = ${v.c}$: $r \\cdot h = ${v.c} \\cdot ${T(f2(p)(v.c))} = ${T(v.c * f2(p)(v.c))}$`,
    aviso: (v, p) => (v.c === p.min ? p.trampas.alta : v.c === p.max ? p.trampas.ancha : v.c < p.sol ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------- todas las tiras pesan igual: la región bajo y = c/x
  // La región bajo y = c/x, de x = 1 a x = b, gira sobre el eje y. Cada cascarón tiene r·h = c, así que el volumen 2πc(b − 1)
  // crece parejo. Se arrastra b; al comprobar sale el volumen.   params { c, T (V/π pedido), ini, min, max, sol, trampa, mira, ok }
  const C3 = { x: 14, y: 40, w: 312, h: 152 };
  const p3 = p => INTK.plano({ x0: -p.max - 0.6, x1: p.max + 0.6, y0: -0.5, y1: p.c + 0.8 }, C3);
  const V3 = (p, b) => 2 * p.c * (b - 1);   // V / π
  XG.figura('cascaron-campana', {
    ini: p => ({ b: p.ini }),
    manijas: p => { const P = p3(p); return [{ k: 'b', min: p.min, max: p.max, paso: 0.5, rot: () => 'b', en: v => [P.X(v.b), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.b === p.sol,
    sol: p => ({ b: p.sol }),
    texto: p => `$b = ${p.sol}$: $V = 2\\pi\\int_1^{${p.sol}} x \\cdot \\tfrac{${p.c}}{x}\\,dx = ${2 * p.c}\\pi(${p.sol} - 1) = ${p.T}\\pi$`,
    alto: () => 236, pie: 'Arrastra el borde b de la región.',
    dib(v, K, p, f) {
      const P = p3(p), g = x => p.c / x, V = V3(p, v.b), bien = Math.abs(V - p.T) < 1e-9;
      let h = ovalo(K, P.X(0), P.Y(0), v.b * P.ux, 0.12 * v.b * P.ux, 'fh') + ovalo(K, P.X(0), P.Y(0), P.ux, 0.12 * P.ux, 'fn');
      h += INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '', rotx: x => (x % 2 === 0 ? N(x) : '') }) + INTK.curva(K, P, g, 'lm d', 1, p.max + 0.4)
        + INTK.area(K, P, x => g(-x), -v.b, -1, 'fh') + INTK.area(K, P, g, 1, v.b, 'fa') + INTK.curva(K, P, g, 'la gr', 1, v.b)
        + K.l(P.X(0), P.Y(P.y0), P.X(0), P.Y(P.y1), 'lo d') + K.t(P.X(1.3), P.Y(g(1.3)) - 6, `y = ${p.c}/x`, 's ta', 'start');
      h += K.t(8, 16, `meta: V = ${p.T}π dm³`, 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `V = ${N(V)}π dm³ ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(332, 34, `cada tira: r·h = x · ${p.c}/x = ${p.c}`, 's to', 'end'));
    },
    lee: (v, p) => `$V = 2\\pi\\int_1^{${v.b}} x \\cdot \\tfrac{${p.c}}{x}\\,dx = ${T(V3(p, v.b))}\\pi$`,
    aviso: (v, p) => (v.b === p.trampa ? p.mira[2] : V3(p, v.b) < p.T ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- armar la integral con el eje desplazado x = −1
  // La región entre y = 4x − x² y y = x gira sobre la recta x = −1. Se arrastran el factor, el límite de arriba, el radio y la
  // altura de 2π∫(radio)(altura) dx.   params { metas, fichas, trampas, mira, v (volumen en texto), ok }
  const C4 = { x: 40, y: 8, w: 240, h: 132 };
  const P4 = INTK.plano({ x0: -1.6, x1: 3.6, y0: -0.4, y1: 4.6 }, C4);
  XG.rotula('cascaron-arma-integral', {
    slots: () => [{ x: 66, y: 178, w: 56, h: 36 }, { x: 186, y: 178, w: 46, h: 36 }, { x: 62, y: 226, w: 86, h: 36 }, { x: 202, y: 226, w: 104, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 250,
    texto: p => `$V = ${p.metas[0].replace('π', '\\pi ')}\\int_0^{${p.metas[1]}}$ (${p.metas[2]})(${p.metas[3]}) dx`,
    fondo(K, p, f) {
      const P = P4, F = x => 4 * x - x * x, G = x => x;
      let h = INTK.area(K, P, F, 0, 3, 'fa', G) + INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' })
        + INTK.curva(K, P, F, 'la gr', 0, 3.6) + INTK.curva(K, P, G, 'la gr', 0, 3.6)
        + K.t(P.X(2), P.Y(4) - 6, 'y = 4x − x²', 's ta') + K.t(P.X(3.2) + 4, P.Y(3.2) + 14, 'y = x', 's ta', 'start');
      h += K.l(P.X(-1), P.Y(P.y0), P.X(-1), P.Y(P.y1), 'lo gr d') + K.t(P.X(-1) - 4, P.Y(4.3), 'eje x = −1', 's to', 'end');
      h += K.r(P.X(1.9), P.Y(F(2)), 0.2 * P.ux, (F(2) - G(2)) * P.uy, 'fg', 0) + K.ar(P.X(-1), P.Y(0.5), P.X(1.9), P.Y(0.5), 'lf')
        + K.t(P.X(1.25), P.Y(0.5) - 5, 'radio', 's tf');
      h += K.t(8, 183, 'V =', 'ta', 'start') + K.t(100, 183, '∫ de 0 a', 'ta', 'start')
        + K.t(8, 231, '(', 'ta', 'start') + K.t(108, 231, ') · (', 'ta', 'start') + K.t(258, 231, ') dx', 'ta', 'start');
      return h + K.f(f, K.t(332, 183, `= ${p.v}`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // -------------------------------------------------------- el mismo sólido por los dos métodos: cascarones y arandelas
  // La región bajo y = √x, de 0 a 4, gira sobre el eje y. Arriba se arma con cascarones (en x) y abajo con arandelas (en y).
  // Al comprobar se ve que dan lo mismo.   params { metas, fichas, trampas, mira, v, ok }
  const P5 = INTK.plano({ x0: -0.4, x1: 4.6, y0: -0.3, y1: 2.5 }, { x: 40, y: 8, w: 260, h: 112 });
  XG.rotula('cascaron-dos-metodos', {
    slots: () => [{ x: 136, y: 172, w: 40, h: 36 }, { x: 222, y: 172, w: 64, h: 36 }, { x: 130, y: 230, w: 40, h: 36 }, { x: 190, y: 230, w: 52, h: 36 }, { x: 268, y: 230, w: 60, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 256,
    texto: p => `cascarones: $V = 2\\pi\\int_0^{${p.metas[0]}}$ x·${p.metas[1]} dx; arandelas: $V = \\pi\\int_0^{${p.metas[2]}}$ (${p.metas[3]} − ${p.metas[4]}) dy`,
    fondo(K, p, f) {
      const P = P5, g = x => Math.sqrt(Math.max(0, x));
      let h = INTK.area(K, P, g, 0, 4, 'fa') + INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + INTK.curva(K, P, g, 'la gr', 0, 4)
        + K.l(P.X(4), P.Y(0), P.X(4), P.Y(2), 'la') + K.t(P.X(4) + 6, P.Y(2) + 4, 'y = √x', 's ta', 'start');
      h += K.r(P.X(2.4), P.Y(g(2.5)), 0.2 * P.ux, g(2.5) * P.uy, 'fg', 0) + K.r(P.X(1.44), P.Y(1.3), (4 - 1.44) * P.ux, 0.2 * P.uy, 'fo', 0);
      h += K.t(8, 148, 'con cascarones (tiras verticales):', 's tm', 'start') + K.t(8, 177, 'V = 2π ∫ de 0 a', 'ta', 'start')
        + K.t(162, 177, 'x ·', 'ta', 'start') + K.t(260, 177, 'dx', 'ta', 'start');
      h += K.t(8, 206, 'con arandelas (tiras horizontales):', 's tm', 'start') + K.t(8, 235, 'V = π ∫ de 0 a', 'ta', 'start')
        + K.t(155, 235, '(', 'ta', 'start') + K.t(220, 235, '−', 'ta', 'start') + K.t(302, 235, ') dy', 'ta', 'start');
      return h + K.f(f, K.t(92, 24, `los dos dan ${p.v}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------- el eje lejos de la región: un molde de rosca
  // La región bajo y = H(1 − x/a), de 0 a a, gira sobre la recta x = k (k ≤ 0). Cada tira tiene radio x − k. Se arrastra el eje;
  // al comprobar sale el volumen πHa(a/3 − k).   params { H, a, T (V/π pedido), kmin, ini, sol, trampa, trampas: { cero, dos }, mira, ok }
  const C6 = { x: 16, y: 34, w: 306, h: 170 };
  const p6 = p => INTK.plano({ x0: p.kmin - 0.6, x1: p.a + 0.6, y0: -0.5, y1: p.H + 0.8 }, C6);
  const V6 = (p, k) => p.H * p.a * (p.a / 3 - k);   // V / π
  const alt6 = p => (p.H / p.a === 1 ? `${p.H} - x` : `${p.H} - ${T(p.H / p.a)}x`);
  const rad6 = k => (k === 0 ? 'x' : `x + ${T(-k)}`);
  XG.figura('cascaron-molde-rosca', {
    ini: p => ({ k: p.ini }),
    manijas: p => { const P = p6(p); return [{ k: 'k', min: p.kmin, max: 0, paso: 0.5, rot: () => 'k', en: v => [P.X(v.k), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$k = ${p.sol}$: $V = 2\\pi\\int_0^{${p.a}} (${rad6(p.sol)})(${alt6(p)})\\,dx = ${p.T}\\pi$`,
    alto: () => 244, pie: 'Arrastra el eje de giro x = k.',
    dib(v, K, p, f) {
      const P = p6(p), g = x => p.H * (1 - x / p.a), xs = p.a / 3, V = V6(p, v.k), bien = Math.abs(V - p.T) < 1e-9;
      const rx = (xs - v.k) * P.ux, ry = 0.16 * rx;
      let h = INTK.ejes(K, P, { dx: 1, dy: p.H > 4 ? 2 : 1, etx: 'x', ety: '', rotx: x => (x % 2 === 0 ? N(x) : '') });
      h += borde(K, P.X(v.k), P.Y(g(xs)), rx, ry, 'lm d') + borde(K, P.X(v.k), P.Y(0), rx, ry, 'lm d');
      h += INTK.area(K, P, g, 0, p.a, 'fa') + INTK.curva(K, P, g, 'la gr', 0, p.a) + K.t(P.X(p.a * 0.5) + 8, P.Y(g(p.a * 0.5)) - 6, `y = ${alt6(p).replace('-', '−')}`, 's ta', 'start')
        + K.r(P.X(xs - 0.1), P.Y(g(xs)), 0.2 * P.ux, g(xs) * P.uy, 'fg', 0);
      h += K.l(P.X(v.k), P.Y(P.y0), P.X(v.k), P.Y(P.y1), 'lo gr d') + K.t(P.X(v.k) + 4, P.Y(P.y1) + 4, 'eje', 's to', 'start')
        + K.ar(P.X(v.k), P.Y(0) - 14, P.X(xs - 0.1), P.Y(0) - 14, 'lf') + K.t((P.X(v.k) + P.X(xs)) / 2, P.Y(0) - 20, 'radio', 's tf');
      h += K.t(8, 16, `meta: V = ${p.T}π cm³`, 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `V = ${N(V)}π cm³ ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `radio $x - (${T(v.k)})$; $V = 2\\pi\\int_0^{${p.a}} (${rad6(v.k)})(${alt6(p)})\\,dx = ${T(V6(p, v.k))}\\pi$`,
    aviso: (v, p) => (v.k === 0 ? p.trampas.cero : v.k === p.trampa ? p.trampas.dos : V6(p, v.k) < p.T ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------- en movimiento: el torno del alfarero
  // La región bajo y = f(x) (polinomio de coeficientes c), de 0 a b, gira sobre el eje y. Se fija b y al soltar el torno la hace
  // girar: los cascarones se van sumando desde el eje. Al final se ve si salió el volumen pedido.
  //   tiro { q, c: [c0, c1, c2], V (V/π pedido), B (b correcto), max, xf (x·f(x) en TeX) }
  const F7 = t => x => (t.c[0] || 0) + (t.c[1] || 0) * x + (t.c[2] || 0) * x * x;
  const V7 = (t, b) => 2 * ((t.c[0] || 0) * b ** 2 / 2 + (t.c[1] || 0) * b ** 3 / 3 + (t.c[2] || 0) * b ** 4 / 4);   // V / π
  const p7 = t => { const F = F7(t); let m = 0; for (let i = 0; i <= 40; i++) m = Math.max(m, F(t.max * i / 40)); return INTK.plano({ x0: -t.max - 0.4, x1: t.max + 0.4, y0: -0.4, y1: m + 0.6 }, { x: 16, y: 44, w: 308, h: 148 }); };
  XG.tiros('cascaron-torno-alfarero', {
    perilla: t => ({ et: 'hasta x = b (dm)', min: 1, max: t.max, cara: v => v, lee: v => `b = ${v}` }),
    meta: t => t.B, alto: 214, ms: 1700, pie: 'Fija b y suelta: el torno gira la región.',
    dib(t, v, K, p, f) {
      const P = p7(t), F = F7(t);
      let h = INTK.ejes(K, P, { dx: 1, dy: P.y1 > 7 ? 3 : 1, etx: 'x', ety: '' }) + INTK.curva(K, P, F, 'lm d', 0, t.max)
        + K.l(P.X(0), P.Y(P.y0), P.X(0), P.Y(P.y1), 'lo d');
      h += K.t(8, 16, `meta: ${t.V}π dm³`, 's ta', 'start');
      if (v == null) return h;
      const s = v * f;
      h += ovalo(K, P.X(0), P.Y(0), s * P.ux, 0.14 * s * P.ux, 'fn') + INTK.area(K, P, x => F(-x), -s, 0, 'fh')
        + INTK.area(K, P, F, 0, v, 'fa') + INTK.curva(K, P, F, 'la gr', 0, v) + K.l(P.X(v), P.Y(0), P.X(v), P.Y(P.y1), 'lo');
      const bien = v === t.B;
      return h + K.t(332, 16, `b = ${N(s, 1)}`, 's tm', 'end') + K.f(f * 3 - 2, K.t(332, 34, `V = ${N(V7(t, v))}π ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const Vv = V7(t, v); return `Con b = ${v} el sólido tiene ${N(Vv)}π dm³: ${Vv > t.V ? 'más' : 'menos'} que ${t.V}π.`; },
    cuenta: t => `$2\\pi\\int_0^{${t.B}} ${t.xf}\\,dx = ${t.V}\\pi$`,
  });
})();
