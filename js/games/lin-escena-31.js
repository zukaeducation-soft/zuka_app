// Álgebra Lineal · juegos de la lección lin-31 «Sistemas dinámicos y estado estable» (spec 2026-12-07-curso-algebra-lineal).
// Aplicar una matriz una y otra vez: el vector se alinea con la dirección del valor propio dominante, una cadena de Markov se
// asienta en el vector propio de λ = 1 y en x' = Ax cada parte crece o se apaga como e^{λt}. Armazones de figura-kit.js
// dibujados con el kit LK.
(() => {
  const sg = n => LK.menos(String(n)), tx = n => (n < 0 ? `(${n})` : `${n}`);
  const d1 = n => { const r = Math.round(n * 10) / 10; return sg(Object.is(r, -0) ? 0 : r); };
  const Av = (A, v) => [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
  const vtex = v => `(${v.map(String).join(', ')})`, vtxt = v => `(${v.map(sg).join(', ')})`;
  const sub = n => String(n).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c] || c).join('');
  const cortar = (P, x, y) => {
    const lim = (c, a, b) => (c > 0 ? (b - 0.3) / c : c < 0 ? (a + 0.3) / c : Infinity), s = Math.min(1, lim(x, P.x0, P.x1), lim(y, P.y0, P.y1));
    return [x * s, y * s];
  };
  const fl = (K, P, [x, y], cls, et = '', o) => { const [a, b] = cortar(P, x, y); return LK.flecha(K, P.X(0), P.Y(0), P.X(a), P.Y(b), cls, et, o); };
  const recta = (K, P, [dx, dy], cls) => { const a = cortar(P, dx * 99, dy * 99), b = cortar(P, -dx * 99, -dy * 99); return K.l(P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls); };
  const tarjeta = (K, x, y, M, o = {}) => K.r(x - 6, y - 4, LK.matW(M, o) + 12, LK.matH(M, o) + 8, 'fc', 6) + LK.mat(K, x, y, M, o);
  const enCuadro = (P, [x, y]) => x >= P.x0 && x <= P.x1 && y >= P.y0 && y <= P.y1;
  const paralelo = (a, b) => Math.abs(a[0] * b[1] - a[1] * b[0]) < 1e-9;

  // ------------------------------------------------------------------ el reparto que ya no cambia
  // Dos estaciones de un sistema con T objetos; cada paso sale la fracción a de la primera y la fracción b de la segunda. Se
  // desliza cuántos hay en la primera: las dos flechas de lo que sale cambian en vivo; al comprobar se dibuja el paso siguiente.
  //   v { s }   params { a, b, T, paso, n: [nombre 1, nombre 2], mira, ok }
  const sigue = (p, s) => s - p.a * s + p.b * (p.T - s);
  XG.figura('lp-reparto-que-no-cambia', {
    ini: p => ({ s: p.T }),
    manijas: p => [{ k: 's', min: 0, max: p.T, paso: p.paso, et: `en ${p.n[0]}` }],
    ok: (v, p) => Math.abs(sigue(p, v.s) - v.s) < 1e-9,
    sol: p => ({ s: Math.round(p.T * p.b / (p.a + p.b)) }),
    texto: p => { const s = Math.round(p.T * p.b / (p.a + p.b)); return `$${s}$ en ${p.n[0]} y $${p.T - s}$ en ${p.n[1]}: salen $${d1(p.a * s)}$ y entran $${d1(p.b * (p.T - s))}$`.replace(/−/g, '-'); },
    alto: () => 220,
    dib(v, K, p, f) {
      const s = v.s, r = p.T - s, Y = 150, H = 110, alto = n => H * n / p.T, sale = p.a * s, entra = p.b * r, s2 = sigue(p, s);
      let h = K.l(20, Y, 320, Y, 'lm');
      const caja = (x, n, cls, nom) => K.r(x - 34, Y - alto(n), 68, alto(n), cls, 3) + K.t(x, Y + 18, nom, 's tm') + K.t(x, Y - alto(n) - 8, sg(n), 's ta');
      h += caja(80, s, 'fa', p.n[0]) + caja(260, r, 'fg', p.n[1]);
      h += LK.flecha(K, 126, 52, 214, 52, 'la', '') + K.t(170, 42, `salen ${d1(sale)}`, 's ta');
      h += LK.flecha(K, 214, 84, 126, 84, 'lg', '') + K.t(170, 104, `entran ${d1(entra)}`, 's tg');
      const bien = Math.abs(s2 - s) < 1e-9;
      h += K.f(f, K.l(42, Y - alto(s2), 118, Y - alto(s2), 'lf d') + (Math.abs(alto(s2) - alto(s)) > 16 ? K.t(42, Y - alto(s2) - 6, `luego ${d1(s2)}`, 's tf', 'start') : '')
        + K.t(170, 196, bien ? 'lo que sale = lo que entra: no cambia ✓' : (s2 < s ? `${p.n[0]} baja a ${d1(s2)}` : `${p.n[0]} sube a ${d1(s2)}`), `s ${bien ? 'to' : 'tf'}`));
      return h;
    },
    lee: (v, p) => `$${p.a}\\cdot ${v.s} \\text{ salen},\\ ${p.b}\\cdot ${p.T - v.s} \\text{ entran}$`,
    aviso: (v, p) => {
      const sale = p.a * v.s, entra = p.b * (p.T - v.s);
      return `${p.mira} Con ${v.s} en ${p.n[0]} salen ${d1(sale)} y entran ${d1(entra)}: ${sale > entra ? 'quedarían menos' : 'quedarían más'}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ hacia dónde tiende Aᵏx₀
  // Se arrastra x₀. En vivo se ve A·x₀; al comprobar, las direcciones de x₀, Ax₀, A²x₀, … se marcan en un anillo: casi todas
  // giran hacia la recta del valor propio dominante. Hay que encontrar un x₀ cuya trayectoria NO gire (sobre la otra recta).
  //   v { x, y }   params { A, dom, otra, ldom, lotra, ini, mira, ok }
  const P2 = LK.plano({ x0: -7, x1: 7, y0: -5, y1: 5 }, 120, 112, 15);
  XG.figura('lp-hacia-donde-tiende', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-2, -2], max: [2, 2], paso: 1, rot: () => 'x₀', en: v => [P2.X(v.x), P2.Y(v.y)], de: (x, y) => [(x - P2.ox) / P2.u, (P2.oy - y) / P2.u] }],
    ok: (v, p) => Boolean(v.x || v.y) && paralelo([v.x, v.y], p.otra),
    sol: p => ({ x: p.otra[0], y: p.otra[1] }),
    texto: p => `$\\mathbf{x}_0$ sobre la recta de $${vtex(p.otra)}$ ($\\lambda = ${p.lotra}$): nunca toma parte de la dirección dominante $${vtex(p.dom)}$`,
    alto: () => 224,
    dib(v, K, p, f) {
      const x = [Math.round(v.x), Math.round(v.y)], ax = Av(p.A, x);
      let h = LK.rejilla(K, P2, { sin: true }) + tarjeta(K, 18, 8, p.A, { h: 20, w: 24 });
      h += K.f(f, recta(K, P2, p.dom, 'lo gr') + recta(K, P2, p.otra, 'lg d'));
      if (x[0] || x[1]) h += fl(K, P2, ax, 'lm', 'Ax₀', { lado: -1 }) + fl(K, P2, x, 'la gr', '');
      // El anillo de direcciones, a la derecha.
      const cx = 278, cy = 112, R = 44;
      h += `<circle class="xl lm" cx="${cx}" cy="${cy}" r="${R}"/>` + K.t(cx, cy + R + 22, 'direcciones de Aᵏx₀', 's tm');
      const ang = w => Math.atan2(w[1], w[0]), pt = (w, rr) => [cx + rr * Math.cos(ang(w)), cy - rr * Math.sin(ang(w))];
      h += K.f(f, [p.dom, p.dom.map(c => -c)].map(w => { const [a, b] = pt(w, R + 8), [c, d] = pt(w, R - 8); return K.l(a, b, c, d, 'lo gr'); }).join(''));
      if (!x[0] && !x[1]) return h + K.t(cx, cy + 4, 'x₀ = 0', 's tf');
      let w = x;
      const pasos = [];
      for (let k = 0; k <= 7; k++) { pasos.push(w); w = Av(p.A, w); }
      h += K.c(...pt(pasos[0], R), 5, 'fA');
      h += K.f(f, pasos.slice(1).map((q, k) => K.c(...pt(q, R), 3 + k * 0.4, 'fO')).join(''));
      const quieto = paralelo(x, p.otra);
      return h + K.f(f, K.t(334, 22, quieto ? (p.lotra < 0 ? 'no gira: va y vuelve ✓' : 'no gira ✓') : 'gira hacia la dominante', `s ${quieto ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\mathbf{x}_0 = (${v.x}, ${v.y})$, $A\\mathbf{x}_0 = ${vtex(Av(p.A, [v.x, v.y]))}$`,
    aviso: (v, p) => {
      if (!v.x && !v.y) return 'El vector cero se queda quieto, pero no es un punto de partida: no tiene dirección.';
      if (paralelo([v.x, v.y], p.dom)) return `${p.mira} Ese x₀ ya está en la recta dominante: se estira por ${sg(p.ldom)} sin girar, pero es justo la dirección a la que todos llegan.`;
      return `${p.mira} Ese x₀ tiene una parte en ${vtxt(p.dom)}, que crece ×${sg(p.ldom)} en cada paso y termina mandando.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ una población que se mantiene
  // Matriz de dos edades: L = [[f₁, f₂], [s, 0]] (crías de jóvenes y adultos; jóvenes que sobreviven). Se desliza f₂. Las
  // barras del total se dibujan en vivo por generaciones; al comprobar aparece el valor propio dominante.
  //   v { f }   params { f1, s, min, max, paso, x0, mira, ok }
  const ldom = (p, f2) => (p.f1 + Math.sqrt(p.f1 * p.f1 + 4 * f2 * p.s)) / 2;
  XG.figura('lp-leslie-equilibrio', {
    ini: p => ({ f: p.max }),
    manijas: p => [{ k: 'f', min: p.min, max: p.max, paso: p.paso, et: 'f₂, crías por adulto' }],
    ok: (v, p) => Math.abs(ldom(p, v.f) - 1) < 1e-9,
    sol: p => ({ f: (1 - p.f1) / p.s }),
    texto: p => `$f_2 = ${(1 - p.f1) / p.s}$: $\\lambda = 1$ y la población se mantiene`,
    alto: () => 230,
    dib(v, K, p, f) {
      const L = [[p.f1, v.f], [p.s, 0]], gen = [];
      let x = p.x0.slice();
      for (let k = 0; k < 9; k++) { gen.push(x); x = Av(L, x); }
      const T0 = p.x0[0] + p.x0[1], Y = 176, H = 120, esc = n => Math.min(H, H * n / (2 * T0));
      let h = tarjeta(K, 44, 8, [[String(p.f1), String(v.f)], [String(p.s), '0']], { h: 20, w: 30, et: 'L =' });
      h += K.l(20, Y, 330, Y, 'lm') + K.l(20, Y - esc(T0), 330, Y - esc(T0), 'lm d') + K.t(330, Y - esc(T0) - 6, 'inicio', 's tm', 'end');
      gen.forEach((g, k) => {
        const X = 136 + k * 23, a = esc(g[0]), b = Math.min(H - a, esc(g[1]));
        h += K.r(X - 8, Y - a, 16, a, 'fa', 2) + K.r(X - 8, Y - a - b, 16, b, 'fg', 2) + K.t(X, Y + 16, String(k), 's tm');
        if (esc(g[0] + g[1]) >= H) h += K.t(X, Y - H - 6, '↑', 's tf');
      });
      h += K.t(136, Y + 34, 'generación', 's tm', 'start') + K.r(20, 98, 10, 10, 'fa', 2) + K.t(34, 107, 'jóvenes', 's ta', 'start') + K.r(20, 116, 10, 10, 'fg', 2) + K.t(34, 125, 'adultos', 's tg', 'start');
      const l = ldom(p, v.f), bien = Math.abs(l - 1) < 1e-9;
      return h + K.f(f, K.t(330, 22, `λ dominante ≈ ${sg(Math.round(l * 100) / 100)}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(330, 40, bien ? 'se mantiene ✓' : l > 1 ? 'crece sin parar' : 'se apaga', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$L = \\begin{bmatrix} ${p.f1} & ${v.f} \\\\ ${p.s} & 0 \\end{bmatrix}$`,
    aviso: (v, p) => {
      const l = ldom(p, v.f);
      return `${p.mira} Con f₂ = ${v.f} el valor propio dominante es ${l > 1 ? 'mayor' : 'menor'} que 1: la población ${l > 1 ? 'crece' : 'se apaga'} generación tras generación.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ tres estados en fila: el reparto estable
  // Cadena de tres estados en fila (1 ↔ 2 ↔ 3) con sus probabilidades en las flechas. Se arrastra cuántos de N hay en cada uno
  // a la larga. Al comprobar se escribe, para cada estado, lo que entra.   params { n, N, P, et, metas, fichas, mira, trampas, ok }
  XG.rotula('lp-cadena-tres', {
    slots: () => [{ x: 60, y: 172, w: 72, h: 36 }, { x: 170, y: 172, w: 72, h: 36 }, { x: 280, y: 172, w: 72, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 232,
    texto: p => `A la larga: $${p.metas.join('$, $')}$ de $${p.N}$`,
    fondo(K, p, f) {
      const X = [60, 170, 280], Y = 84, e = p.et;
      let h = K.t(170, 18, `${p.N} en total; cada paso se reparten así`, 's tm');
      X.forEach((x, i) => { h += K.c(x, Y, 24, i === 1 ? 'fhg' : i === 2 ? 'fho' : 'fh') + K.t(x, Y + 5, p.n[i], 's ta'); h += K.t(x, Y - 36, `queda ${e[i][i]}`, 's tm'); });
      h += LK.flecha(K, 86, Y - 8, 144, Y - 8, 'la', '') + K.t(115, Y - 14, e[1][0], 's ta');
      h += LK.flecha(K, 144, Y + 8, 86, Y + 8, 'lg', '') + K.t(115, Y + 24, e[0][1], 's tg');
      h += LK.flecha(K, 196, Y - 8, 254, Y - 8, 'lg', '') + K.t(225, Y - 14, e[2][1], 's tg');
      h += LK.flecha(K, 254, Y + 8, 196, Y + 8, 'lo', '') + K.t(225, Y + 24, e[1][2], 's to');
      h += X.map(x => K.t(x, 146, 'a la larga', 's tm')).join('');
      return h + K.f(f, K.t(170, 220, p.revela, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ silla de montar: x' = Ax
  // Diagrama de fase con flechitas A·x. Se arrastra el punto de partida; al comprobar, la trayectoria
  // x(t) = c₁e^{λ₁t}v₁ + c₂e^{λ₂t}v₂ se dibuja. Hay que encontrar un punto de partida que llegue al origen.
  //   v { x, y }   params { A, v1, l1, v2, l2, ini, mira, ok }   (λ₁ > 0 > λ₂)
  const P5 = LK.plano({ x0: -8, x1: 8, y0: -5, y1: 5 }, 170, 112, 19);
  const ces = (p, x) => { const D = p.v1[0] * p.v2[1] - p.v1[1] * p.v2[0]; return [(x[0] * p.v2[1] - x[1] * p.v2[0]) / D, (p.v1[0] * x[1] - p.v1[1] * x[0]) / D]; };
  XG.figura('lp-silla-de-montar', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-2, -2], max: [2, 2], paso: 1, rot: () => 'x(0)', en: v => [P5.X(v.x), P5.Y(v.y)], de: (x, y) => [(x - P5.ox) / P5.u, (P5.oy - y) / P5.u] }],
    ok: (v, p) => Boolean(v.x || v.y) && paralelo([v.x, v.y], p.v2),
    sol: p => ({ x: p.v2[0], y: p.v2[1] }),
    texto: p => `$\\mathbf{x}(0)$ sobre la recta de $${vtex(p.v2)}$: $\\mathbf{x}(t) = c\\,e^{${p.l2}t}${vtex(p.v2)} \\to \\mathbf{0}$`,
    alto: () => 224,
    dib(v, K, p, f) {
      let h = LK.rejilla(K, P5, { sin: true });
      for (let i = -7; i <= 7; i += 2) for (let j = -4; j <= 4; j += 2) {
        const w = Av(p.A, [i, j]), n = Math.hypot(...w) || 1, a = [i + 0.7 * w[0] / n, j + 0.7 * w[1] / n];
        h += K.l(P5.X(i), P5.Y(j), P5.X(a[0]), P5.Y(a[1]), 'lm') + K.c(P5.X(a[0]), P5.Y(a[1]), 1.6, 'fk');
      }
      h += tarjeta(K, 50, 8, p.A, { h: 20, w: 24, et: "x' =" });
      h += K.f(f, recta(K, P5, p.v1, 'lf d') + recta(K, P5, p.v2, 'lo d'));
      const x = [Math.round(v.x), Math.round(v.y)];
      if (!x[0] && !x[1]) return h + K.c(P5.X(0), P5.Y(0), 5, 'fA');
      const [c1, c2] = ces(p, x), pts = [];
      for (let t = 0; t <= 3 * f + 1e-9; t += 0.03) {
        const q = [c1 * Math.exp(p.l1 * t) * p.v1[0] + c2 * Math.exp(p.l2 * t) * p.v2[0], c1 * Math.exp(p.l1 * t) * p.v1[1] + c2 * Math.exp(p.l2 * t) * p.v2[1]];
        if (!enCuadro(P5, q)) break;
        pts.push([P5.X(q[0]), P5.Y(q[1])]);
      }
      if (pts.length > 1) h += K.pl(pts, 'lo gr');
      const llega = paralelo(x, p.v2);
      h += K.c(P5.X(x[0]), P5.Y(x[1]), 5, 'fA');
      return h + K.f(f, K.t(330, 22, llega ? 'llega al origen ✓' : 'se escapa', `s ${llega ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\mathbf{x}(0) = (${v.x}, ${v.y})$, $\\mathbf{x}'(0) = ${vtex(Av(p.A, [v.x, v.y]))}$`,
    aviso: (v, p) => {
      if (!v.x && !v.y) return 'Desde el origen no hay trayectoria: se queda quieto. Busca otro punto que llegue a él.';
      return `${p.mira} Ese punto tiene parte en ${vtxt(p.v1)}, que crece como ${p.l1 === 1 ? 'eᵗ' : `e^(${p.l1}t)`}: la trayectoria se escapa.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ fórmula cerrada de xₖ = Aᵏx₀
  // x₀ = c₁v₁ + c₂v₂ ⇒ xₖ = c₁λ₁ᵏv₁ + c₂λ₂ᵏv₂. Lugares: c₁, c₂ y las dos coordenadas de xₖ para el k pedido.
  //   params { A, x0, v1, l1, v2, l2, k, metas, fichas, mira, trampas, ok }
  XG.rotula('lp-formula-cerrada', {
    slots: () => [{ x: 64, y: 112, w: 48, h: 34 }, { x: 206, y: 112, w: 48, h: 34 }, { x: 140, y: 166, w: 52, h: 34 }, { x: 222, y: 166, w: 52, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 204,
    texto: p => `$c_1 = ${p.metas[0]}$, $c_2 = ${p.metas[1]}$ y $\\mathbf{x}_{${p.k}} = (${p.metas[2]}, ${p.metas[3]})$`.replace(/−/g, '-'),
    fondo(K, p, f) {
      let h = LK.mat(K, 30, 8, p.A, { et: 'A =', w: 24, h: 20 }) + LK.vec(K, 134, 8, p.x0, { et: 'x₀ =', w: 24, h: 20 });
      h += K.t(330, 24, `v₁ = ${vtxt(p.v1)}, λ₁ = ${sg(p.l1)}`, 's ta', 'end') + K.t(330, 44, `v₂ = ${vtxt(p.v2)}, λ₂ = ${sg(p.l2)}`, 's tg', 'end');
      h += K.t(2, 117, 'xₖ =', 'ta', 'start');
      h += K.t(94, 117, `· ${sg(p.l1)}ᵏ${vtxt(p.v1)} +`, 's ta', 'start') + K.t(236, 117, `· (${sg(p.l2)})ᵏ${vtxt(p.v2)}`, 's tg', 'start');
      h += K.t(104, 171, `x${sub(p.k)} = (`, 'ta', 'end') + K.t(181, 171, ',', 'ta') + K.t(252, 171, ')', 'ta', 'start');
      const xs = [p.x0]; for (let j = 0; j < p.k; j++) xs.push(Av(p.A, xs[j]));
      return h + K.f(f, K.t(170, 198, `paso a paso: ${xs.map(vtxt).join(' → ')}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: el reparto paso a paso
  // Dos estaciones; cada tiro pide cuántos habrá en una de ellas tras n pasos (o a la larga, n = 0). Se fija el valor en
  // bloques de 50 y, al soltar, las barras se reparten paso a paso hasta el final.
  //   tiro { q, P (columnas: de 1, de 2), x0, i, n (0 = a la larga), nom }
  const reparte = (t, n) => { let x = t.x0.slice(); for (let j = 0; j < n; j++) x = Av(t.P, x); return x; };
  const fin = t => { if (t.n) return reparte(t, t.n); const T = t.x0[0] + t.x0[1], a = t.P[1][0], b = t.P[0][1]; return [T * b / (a + b), T * a / (a + b)]; };
  XG.tiros('lp-generaciones', {
    perilla: t => ({ et: `en ${t.nom[t.i]} (de 50 en 50)`, min: 0, max: (t.x0[0] + t.x0[1]) / 50, cara: v => v * 50, lee: v => String(v * 50) }),
    meta: t => Math.round(fin(t)[t.i] / 50), alto: 212, ms: 2000, pie: 'Fija cuántos habrá y suelta.',
    dib(t, v, K, p, f) {
      const T = t.x0[0] + t.x0[1], Y = 172, H = 120, alto = n => H * n / T, pasos = t.n || 10;
      let h = LK.mat(K, 30, 8, t.P.map(r => r.map(String)), { et: 'P =', w: 34, h: 18 }) + K.t(330, 22, t.n ? `después de ${t.n} pasos` : 'a la larga', 's tm', 'end');
      h += K.l(150, Y, 330, Y, 'lm');
      const g = v == null ? 0 : f * pasos, k = Math.floor(g), u = g - k, a = reparte(t, k), b = reparte(t, Math.min(pasos, k + 1)), x = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
      const col = (X, n, cls, nom) => K.r(X - 26, Y - alto(n), 52, alto(n), cls, 3) + K.t(X, Y + 18, nom, 's tm');
      h += col(200, x[0], 'fa', t.nom[0]) + col(286, x[1], 'fg', t.nom[1]);
      if (v != null) {
        const X = t.i ? 286 : 200, yv = Y - alto(v * 50);
        h += K.l(X - 36, yv, X + 36, yv, 'lf') + K.t(X - 40, yv + 4, String(v * 50), 's tf', 'end');
        if (f >= 1) { const ok = v === Math.round(fin(t)[t.i] / 50); h += K.t(90, 120, `quedan ${Math.round(x[t.i])}`, `s ${ok ? 'to' : 'tf'}`); }
        h += K.t(90, 100, t.n ? `paso ${Math.min(pasos, Math.round(g))}` : `paso ${Math.min(pasos, Math.round(g))} de muchos`, 's tm');
      } else h += K.t(90, 100, `al inicio: ${t.x0[0]} y ${t.x0[1]}`, 's tm');
      return h;
    },
    falla: (t, v) => `Quedan ${Math.round(fin(t)[t.i])} en ${t.nom[t.i]}, no ${v * 50}.`,
    cuenta: t => (t.n ? `$P^{${t.n}}\\mathbf{x}_0 = ${vtex(fin(t).map(n => Math.round(n)))}$` : `$\\text{a la larga } ${vtex(fin(t).map(n => Math.round(n)))}$`),
  });
})();
