// Cálculo Integral · juegos de la lección int-19 «Arandelas» (spec 2026-12-07-curso-calculo-integral). Una región entre dos
// curvas gira alrededor de un eje y cada rebanada es una arandela: área π(R² − r²), nunca π(R − r)²; los radios se miden desde el
// eje de giro (|curva − k|), el de afuera sale de la curva más lejana y, con eje vertical, se integra en y. Los sólidos se dibujan
// en 2D con perspectiva sencilla (elipses para las arandelas), con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  // Una curva por sus datos: { c: [c₀, c₁, c₂], s } es c₀ + c₁x + c₂x² + s·√x (x ≥ 0 en la raíz). Así caben en los parámetros.
  const fn = s => x => (s.c || []).reduce((t, c, i) => t + c * x ** i, 0) + (s.s || 0) * Math.sqrt(Math.max(0, x));
  // ∫ₐᵇ h por Simpson (las funciones de aquí son polinomios y raíces: basta y sobra).
  const simp = (h, a, b, n = 600) => { const d = (b - a) / n; let s = h(a) + h(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * h(a + i * d); return s * d / 3; };
  const N = (v, d = 2) => INTK.num(v, d);
  const T = v => String(Math.round(v * 1000) / 1000);
  const neg = v => (v < 0 ? `(${T(v)})` : T(v));
  // Puntos de una elipse (o de un arco de ella) de centro (cx, cy), semiejes rx, ry; ángulos en radianes, contra el reloj.
  const ovalo = (cx, cy, rx, ry, t0 = 0, t1 = 2 * Math.PI, n = 40) => {
    const q = [];
    for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n; q.push([cx + rx * Math.cos(t), cy - ry * Math.sin(t)]); }
    return q;
  };
  // Arandela en perspectiva (su eje es horizontal): elipse angosta de alto 2R con el hueco de alto 2r (en píxeles).
  const E = 0.3;
  const arandela = (K, cx, cy, R, r, cls = 'fg') => (R > 0.5 ? K.p(ovalo(cx, cy, E * R, R), cls) : '') + (r > 0.5 ? K.p(ovalo(cx, cy, E * r, r), 'fc') : '');
  // Media arandela (el corte de un lado del eje): dir = 1 hacia arriba en pantalla, −1 hacia abajo.
  const media = (K, cx, cy, R, r, dir, cls = 'fg') => {
    if (R < 0.5) return '';
    const fuera = ovalo(cx, cy, E * R, dir * R, 0, Math.PI), dentro = r > 0.5 ? ovalo(cx, cy, E * r, dir * r, 0, Math.PI).reverse() : [[cx, cy]];
    return K.p([...fuera, ...dentro], cls);
  };
  // Región entre dos curvas de x (arriba f, abajo g) de a a b.
  const region = (K, P, f, g, a, b, cls = 'fa') => INTK.area(K, P, f, a, b, cls, g);

  // ----------------------------------------------------------------------------- los radios se miden desde el eje de giro
  // La región entre f y g gira alrededor de y = k; en x = c se arrastran el radio de afuera R y el del hueco r (desde el eje).
  // Mientras tanto se ve la media arandela que forman; al comprobar salen los radios buenos.
  //   params { f, g, a, b, k, c, vista: [x0, x1, y0, y1], max, ini: { R, r }, desdeX, cambia, soloR, soloR2, mira, ok }
  const C1 = { x: 34, y: 26, w: 236, h: 226 };
  const p1 = p => INTK.plano({ x0: p.vista[0], x1: p.vista[1], y0: p.vista[2], y1: p.vista[3] }, C1);
  const radios = p => {
    const f = fn(p.f)(p.c), g = fn(p.g)(p.c), s = (f + g) / 2 > p.k ? 1 : -1;
    const lejos = s > 0 ? Math.max(f, g) : Math.min(f, g), cerca = s > 0 ? Math.min(f, g) : Math.max(f, g);
    return { s, lejos, cerca, R: Math.abs(lejos - p.k), r: Math.abs(cerca - p.k) };
  };
  XG.figura('arandela-radios', {
    ini: p => ({ ...p.ini }),
    manijas: p => {
      const P = p1(p), { s } = radios(p);
      return [{ k: 'R', min: 0.5, max: p.max, paso: 0.5, rot: () => 'R', en: v => [P.X(p.c), P.Y(p.k + s * v.R)], de: (x, y) => s * (P.y(y) - p.k) },
        { k: 'r', min: 0, max: p.max, paso: 0.5, rot: () => 'r', en: v => [P.X(p.c) + 36, P.Y(p.k + s * v.r)], de: (x, y) => s * (P.y(y) - p.k) }];
    },
    ok: (v, p) => { const b = radios(p); return v.R === b.R && v.r === b.r; },
    sol: p => { const b = radios(p); return { R: b.R, r: b.r }; },
    texto: p => { const b = radios(p); return `$R = ${T(b.R)}$ y $r = ${T(b.r)}$, medidos desde el eje $y = ${T(p.k)}$`; },
    alto: () => 262, pie: 'Arrastra R y r: miden desde el eje de giro.',
    dib(v, K, p, f) {
      const P = p1(p), F = fn(p.f), G = fn(p.g), b = radios(p), s = b.s, X = P.X(p.c), Yk = P.Y(p.k), u = P.uy;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + region(K, P, F, G, p.a, p.b) + INTK.curva(K, P, F, 'la gr', p.a, p.b) + INTK.curva(K, P, G, 'la gr', p.a, p.b);
      h += K.l(P.X(P.x0), Yk, P.X(P.x1), Yk, 'lg gr d') + K.t(332, Yk + (s > 0 ? 16 : -8), `eje y = ${N(p.k)}`, 's tg', 'end');
      h += K.l(X, P.Y(P.y0), X, P.Y(P.y1), 'ls d') + K.t(X, P.Y(P.y0) + 12, `x = ${N(p.c)}`, 's tm');
      h += media(K, X, Yk, v.R * u, v.r * u, s) + K.l(X, Yk, X, P.Y(p.k + s * v.R), 'la gr') + K.l(X + 36, Yk, X + 36, P.Y(p.k + s * v.r), 'la');
      const bien = v.R === b.R && v.r === b.r;
      return h + K.t(8, 14, 'la región gira alrededor del eje', 's tm', 'start') + K.f(f, K.l(X - 12, Yk, X - 12, P.Y(b.lejos), 'lo gr') + K.l(X + 48, Yk, X + 48, P.Y(b.cerca), 'lo gr')
        + K.t(332, 32, `R = ${N(b.R)}   r = ${N(b.r)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const b = radios(p); return b.s > 0 ? `$R = ${T(b.lejos)} - ${neg(p.k)} = ${T(b.R)}$, $r = ${T(b.cerca)} - ${neg(p.k)} = ${T(b.r)}$` : `$R = ${T(p.k)} - ${T(b.lejos)} = ${T(b.R)}$, $r = ${T(p.k)} - ${T(b.cerca)} = ${T(b.r)}$`; },
    aviso: (v, p) => {
      const b = radios(p);
      if (p.k !== 0 && v.R === Math.abs(b.lejos) && v.r === Math.abs(b.cerca)) return p.desdeX;
      if (v.R === b.r && v.r === b.R) return p.cambia;
      if (v.R === b.R) return p.soloR;
      if (v.r === b.r) return p.soloR2;
      return p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- el hueco justo: π(R² − r²), no π(R − r)²
  // De frente, una rebanada de tubo: el borde de afuera es fijo y se agranda o achica el hueco hasta que el área sea la pedida.
  //   params { R, A (en múltiplos de π), ini, sol, trampas: { r: aviso }, mira: [poco material, mucho material], ok }
  const CX2 = 112, CY2 = 124, U2 = 20;
  XG.figura('arandela-hueco', {
    ini: p => ({ r: p.ini }),
    manijas: p => [{ k: 'r', min: 0.5, max: p.R - 0.5, paso: 0.5, rot: () => 'r', en: v => [CX2 + v.r * U2, CY2], de: x => (x - CX2) / U2 }],
    ok: (v, p) => v.r === p.sol,
    sol: p => ({ r: p.sol }),
    texto: p => `$r = ${p.sol}$: $\\pi(${p.R}^2 - ${p.sol}^2) = ${p.A}\\pi$`,
    alto: () => 258, pie: 'Arrastra el borde del hueco.',
    dib(v, K, p, f) {
      const A = p.R ** 2 - v.r ** 2, bien = v.r === p.sol;
      let h = K.c(CX2, CY2, p.R * U2, 'fg') + K.c(CX2, CY2, v.r * U2, 'fc') + K.l(CX2, CY2, CX2 + v.r * U2, CY2, 'la gr');
      const q = K.at(CX2, CY2, p.R * U2, 135);
      h += K.l(CX2, CY2, q[0], q[1], 'lm') + K.t(q[0] - 4, q[1] - 6, `R = ${N(p.R)}`, 's tm', 'end');
      h += K.l(CX2, 244, CX2 + p.R * U2, 244, 'lm');
      for (let i = 0; i <= p.R; i++) h += K.l(CX2 + i * U2, 240, CX2 + i * U2, 248, 'lm') + K.t(CX2 + i * U2, 258, String(i), 's tm');
      // De lado: la misma rebanada con grosor Δx.
      const x2 = 276, y2 = 124, k2 = 9;
      h += arandela(K, x2 + 12, y2, p.R * k2, v.r * k2, 'fg') + arandela(K, x2, y2, p.R * k2, v.r * k2, 'fg') + K.t(x2 + 6, y2 + p.R * k2 + 18, 'grosor Δx', 's tm');
      h += K.t(8, 16, `meta: área = ${N(p.A)}π`, 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `π(${N(p.R)}² − ${N(v.r)}²) = ${N(A)}π ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\pi(R^2 - r^2) = \\pi(${p.R}^2 - ${T(v.r)}^2) = ${T(p.R ** 2 - v.r ** 2)}\\pi$`,
    aviso: (v, p) => p.trampas?.[String(v.r)] || (p.R ** 2 - v.r ** 2 < p.A ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- armar la integral: rótulos para límites y radios
  // Arriba la región y el eje (horizontal: se integra en x; vertical: en y); abajo V = π ∫ (□² − □²) d· con cuatro lugares.
  //   params { f, g (de x; en el vertical, x = f(y) a la derecha y x = g(y) a la izquierda), a, b, k (eje), vista, metas, fichas,
  //            et: [rótulo de f, rótulo de g], trampas, mira: [límites, radios], ok }
  const SL = [{ x: 62, y: 180, w: 46, h: 32 }, { x: 62, y: 226, w: 46, h: 32 }, { x: 156, y: 204, w: 86, h: 38 }, { x: 270, y: 204, w: 86, h: 38 }];
  const CF = { x: 34, y: 18, w: 280, h: 128 };
  // Una ficha (texto plano) escrita en TeX para la solución: x² → x^2, √y → \sqrt{y}, y/2 → \tfrac{y}{2}, − → -.
  const aTex = s => s.replace(/−/g, '-').replace(/√(\w)/g, '\\sqrt{$1}').replace(/(\w)\/(\d)/g, '\\tfrac{$1}{$2}').replace(/²/g, '^2');
  function arma(name, vertical) {
    const d = vertical ? 'dy' : 'dx';
    XG.rotula(name, {
      slots: () => SL,
      fichas: p => p.fichas, metas: p => p.metas, alto: () => 252,
      texto: p => { const m = p.metas.map(aTex); return `$V = \\pi\\int_{${m[1]}}^{${m[0]}} \\left((${m[2]})^2 - (${m[3]})^2\\right)${d}$`; },
      fondo(K, p, f) {
        const P = INTK.plano({ x0: p.vista[0], x1: p.vista[1], y0: p.vista[2], y1: p.vista[3] }, CF), F = fn(p.f), G = fn(p.g);
        let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' });
        if (!vertical) {
          h += region(K, P, F, G, p.a, p.b) + INTK.curva(K, P, F, 'la gr', p.a, p.b) + INTK.curva(K, P, G, 'la gr', p.a, p.b)
            + K.l(P.X(P.x0), P.Y(p.k), P.X(P.x1), P.Y(p.k), 'lg gr d') + K.t(P.X(P.x1), P.Y(p.k) - 6, `eje y = ${N(p.k)}`, 's tg', 'end');
          const xm = (p.a + p.b) / 2, fm = F(xm), gm = G(xm), lj = Math.abs(fm - p.k) > Math.abs(gm - p.k) ? fm : gm, cc = lj === fm ? gm : fm;
          h += K.f(f, K.l(P.X(xm) - 5, P.Y(p.k), P.X(xm) - 5, P.Y(lj), 'lo gr') + K.l(P.X(xm) + 5, P.Y(p.k), P.X(xm) + 5, P.Y(cc), 'lo'));
        } else {
          const izq = [], der = [];
          for (let i = 0; i <= 40; i++) { const y = p.a + (p.b - p.a) * i / 40; der.push([P.X(F(y)), P.Y(y)]); izq.push([P.X(G(y)), P.Y(y)]); }
          h += K.p([...der, ...izq.reverse()], 'fa') + K.pl(der, 'la gr') + K.pl(izq.reverse(), 'la gr')
            + K.l(P.X(p.k), P.Y(P.y0), P.X(p.k), P.Y(P.y1), 'lg gr d') + K.t(P.X(p.k) + 4, P.Y(P.y1) + 10, `eje x = ${N(p.k)}`, 's tg', 'start');
          const ym = (p.a + p.b) / 2, fm = F(ym), gm = G(ym), lj = Math.abs(fm - p.k) > Math.abs(gm - p.k) ? fm : gm, cc = lj === fm ? gm : fm;
          h += K.f(f, K.l(P.X(p.k), P.Y(ym) - 5, P.X(lj), P.Y(ym) - 5, 'lo gr') + K.l(P.X(p.k), P.Y(ym) + 5, P.X(cc), P.Y(ym) + 5, 'lo'));
        }
        h += K.t(P.X(p.lf[0]), P.Y(p.lf[1]), p.et[0], 's ta', 'start') + K.t(P.X(p.lg[0]), P.Y(p.lg[1]), p.et[1], 's ta', 'start');
        return h + K.t(8, 168, 'V =', 'ta', 'start') + K.t(36, 212, 'π∫', 'ta', 'end') + K.t(104, 210, '(', 'ta')
          + K.t(213, 210, '² −', 'ta') + K.t(314, 210, `)²${d}`, 's ta', 'start')
          + K.t(156, 170, 'R, de afuera', 's tm') + K.t(270, 170, 'r, del hueco', 's tm');
      },
      aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i < 2 ? 0 : 1]; },
      bien: p => p.ok,
    });
  }
  arma('arandela-arma-integral', false);
  arma('arandela-eje-vertical', true);

  // -------------------------------------------------------------------------- ¿alrededor de qué eje? leer la integral
  // Se da la integral; se arrastra el eje horizontal y = k hasta que sus radios sean los de la integral. Mientras tanto, los
  // radios se ven como trazos del eje a las curvas; al comprobar salen escritos y el eje bueno.
  //   params { f, g, a, b, sol, kmin, kmax, ini, vista, R, r (textos de la integral), trampas: { k: aviso }, mira, ok }
  const C4 = { x: 34, y: 26, w: 250, h: 222 };
  const p4 = p => INTK.plano({ x0: p.vista[0], x1: p.vista[1], y0: p.vista[2], y1: p.vista[3] }, C4);
  XG.figura('arandela-eje-busca', {
    ini: p => ({ k: p.ini }),
    manijas: p => { const P = p4(p); return [{ k: 'k', min: p.kmin, max: p.kmax, paso: 0.5, rot: () => 'k', en: v => [P.X(P.x1) + 22, P.Y(v.k)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `El eje es $y = ${p.sol}$: $R = ${p.R}$ y $r = ${p.r}$`,
    alto: () => 262, pie: 'Arrastra el eje de giro.',
    dib(v, K, p, f) {
      const P = p4(p), F = fn(p.f), G = fn(p.g);
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + region(K, P, F, G, p.a, p.b) + INTK.curva(K, P, F, 'la gr', p.a, p.b) + INTK.curva(K, P, G, 'la gr', p.a, p.b);
      for (const x of [p.a + (p.b - p.a) * 0.25, p.a + (p.b - p.a) * 0.75]) {
        const fy = F(x), gy = G(x), lj = Math.abs(fy - v.k) >= Math.abs(gy - v.k) ? fy : gy, cc = lj === fy ? gy : fy;
        h += K.l(P.X(x) - 3, P.Y(v.k), P.X(x) - 3, P.Y(lj), 'lg gr') + K.l(P.X(x) + 3, P.Y(v.k), P.X(x) + 3, P.Y(cc), 'lg');
      }
      h += K.l(P.X(P.x0), P.Y(v.k), P.X(P.x1) + 10, P.Y(v.k), 'lg gr d') + K.t(8, 14, 'eje de giro: y = k', 's tm', 'start');
      const bien = v.k === p.sol;
      return h + K.f(f, (bien ? '' : K.l(P.X(P.x0), P.Y(p.sol), P.X(P.x1), P.Y(p.sol), 'lo d'))
        + K.t(332, 14, `k = ${N(v.k)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Con $y = ${T(v.k)}$: $R = ${p.et[0]} - ${neg(v.k)}$ y $r = ${p.et[1]} - ${neg(v.k)}$`,
    aviso: (v, p) => p.trampas?.[String(v.k)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ el sólido que se alarga: V(b) = π ∫₀ᵇ (R² − r²) dx
  // Un cilindro de radio R con una cavidad r(x) que se ensancha (gira alrededor del eje x). Se arrastra el largo b hasta que el
  // material sea el pedido. El sólido se ve de lado, con su cara final en perspectiva.
  //   params { R, cav (curva del hueco), T (en múltiplos de π), bmin, bmax, ini, sol, vista, mira: [falta, sobra], trampa, ok }
  const C6 = { x: 34, y: 34, w: 270, h: 196 };
  const p6 = p => INTK.plano({ x0: p.vista[0], x1: p.vista[1], y0: -p.vista[2], y1: p.vista[2] }, C6);
  const V6 = (p, b) => simp(x => p.R ** 2 - fn(p.cav)(x) ** 2, 0, b);
  XG.figura('arandela-largo', {
    ini: p => ({ b: p.ini }),
    manijas: p => { const P = p6(p); return [{ k: 'b', min: p.bmin, max: p.bmax, paso: 0.5, rot: () => 'b', en: v => [P.X(v.b), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.b === p.sol,
    sol: p => ({ b: p.sol }),
    texto: p => `$b = ${p.sol}$: $\\pi\\int_0^{${p.sol}} \\left(${p.R}^2 - r(x)^2\\right)dx = ${p.T}\\pi$`,
    alto: () => 250, pie: 'Arrastra b: el sólido se alarga.',
    dib(v, K, p, f) {
      const P = p6(p), r = fn(p.cav), R = () => p.R, mr = x => -r(x), mR = () => -p.R, Vb = V6(p, v.b), bien = Math.abs(Vb - p.T) < 1e-6;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '' });
      h += region(K, P, R, r, 0, v.b, 'fa') + region(K, P, mr, mR, 0, v.b, 'fh') + INTK.curva(K, P, r, 'la', 0, v.b) + INTK.curva(K, P, mr, 'la d', 0, v.b)
        + K.l(P.X(0), P.Y(p.R), P.X(v.b), P.Y(p.R), 'la gr') + K.l(P.X(0), P.Y(-p.R), P.X(v.b), P.Y(-p.R), 'la d');
      h += arandela(K, P.X(v.b), P.Y(0), p.R * P.uy, r(v.b) * P.uy, 'fg') + K.t(P.X(0), P.Y(p.R) - 8, `R = ${N(p.R)}`, 's tm', 'start');
      h += K.t(8, 16, `meta: V = ${N(p.T)}π`, 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `V = ${N(Vb)}π ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$V(${T(v.b)}) = \\pi\\int_0^{${T(v.b)}} \\left(${p.R}^2 - r(x)^2\\right)dx = ${T(V6(p, v.b))}\\pi$`,
    aviso: (v, p) => (Math.abs(simp(x => (p.R - fn(p.cav)(x)) ** 2, 0, v.b) - p.T) < 0.3 ? p.trampa : V6(p, v.b) < p.T ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------ en movimiento: el torno que talla la pieza
  // Se fija el volumen (en múltiplos de π) y al soltar el torno gira: las arandelas se apilan de a a b, el sólido aparece y el
  // medidor de material sube hasta el volumen de verdad; la raya marca el valor elegido.
  //   tiro { q, f, g, a, b, k, V (meta, entero), trampas: { valor: aviso } }
  const CT = { x: 30, y: 30, w: 206, h: 160 }, MT = { x: 284, y: 34, w: 34, h: 150 }, VMAX = 24;
  const pt = t => {
    const F = fn(t.f), G = fn(t.g); let lo = t.k, hi = t.k;
    for (let i = 0; i <= 20; i++) { const x = t.a + (t.b - t.a) * i / 20; for (const y of [F(x), G(x)]) { const d = Math.abs(y - t.k); lo = Math.min(lo, t.k - d); hi = Math.max(hi, t.k + d); } }
    return INTK.plano({ x0: 0, x1: t.b + 0.4, y0: Math.min(lo, 0) - 0.3, y1: Math.max(hi, 0) + 0.3 }, CT);
  };
  const Vt = (t, s) => simp(x => { const F = fn(t.f)(x) - t.k, G = fn(t.g)(x) - t.k; return Math.max(F * F, G * G) - Math.min(F * F, G * G); }, t.a, s);
  const yM = v => MT.y + MT.h - Math.min(v, VMAX) / VMAX * MT.h;
  XG.tiros('arandela-torno', {
    perilla: () => ({ et: 'volumen ÷ π', min: 0, max: VMAX, cara: v => v, lee: v => `${v}π` }),
    meta: t => t.V, alto: 212, ms: 2000, pie: 'Fija el volumen y suelta: el torno gira.',
    dib(t, v, K, p, f) {
      const P = pt(t), F = fn(t.f), G = fn(t.g), s = v == null ? t.a : t.a + (t.b - t.a) * f;
      const R = x => Math.max(Math.abs(F(x) - t.k), Math.abs(G(x) - t.k)), r = x => Math.min(Math.abs(F(x) - t.k), Math.abs(G(x) - t.k));
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, etx: 'x', ety: 'y' }) + K.l(P.X(P.x0), P.Y(t.k), P.X(P.x1), P.Y(t.k), 'lg gr d') + K.t(CT.x, 16, `eje y = ${N(t.k)}`, 's tg', 'start');
      if (s > t.a + 1e-6) {
        h += region(K, P, x => t.k + R(x), x => t.k + r(x), t.a, s, 'fh') + region(K, P, x => t.k - r(x), x => t.k - R(x), t.a, s, 'fh');
        const n = 8;
        for (let i = 0; i <= n; i++) { const x = t.a + (t.b - t.a) * i / n; if (x <= s + 1e-9) h += arandela(K, P.X(x), P.Y(t.k), R(x) * P.uy, r(x) * P.uy, 'fg'); }
      }
      h += region(K, P, F, G, t.a, t.b, 'fa') + INTK.curva(K, P, F, 'la gr', t.a, t.b) + INTK.curva(K, P, G, 'la gr', t.a, t.b);
      const Vs = v == null ? 0 : Vt(t, s);
      h += K.r(MT.x, MT.y, MT.w, MT.h, 'fc', 4) + K.r(MT.x, yM(Vs), MT.w, MT.y + MT.h - yM(Vs), 'fg', 2) + K.t(MT.x + MT.w / 2, 16, 'material', 's tm')
        + K.t(MT.x + MT.w / 2, MT.y + MT.h + 16, `${N(Vs, 1)}π`, 's tm');
      if (v == null) return h;
      const bien = v === t.V;
      return h + K.l(MT.x - 8, yM(v), MT.x + MT.w + 4, yM(v), 'lf gr') + K.t(MT.x - 10, yM(v) + 4, `${v}π`, 's tf', 'end')
        + K.f(f * 3 - 2, K.t(CT.x, 206, `V = ${N(Vt(t, t.b), 2)}π · elegiste ${v}π`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    falla: (t, v) => t.trampas?.[String(v)] || `Con ese eje el volumen no es ${v}π: el torno talló ${N(Vt(t, t.b), 2)}π. Revisa los radios desde el eje.`,
    cuenta: t => `$V = \\pi\\int_{${t.a}}^{${t.b}} \\left(R^2 - r^2\\right)dx = ${t.V}\\pi$`,
  });
})();
