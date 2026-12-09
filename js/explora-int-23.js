// Cálculo Integral · explicación de int-23 «Coordenadas polares» (spec 2026-12-07-curso-calculo-integral). Intuición primero: un
// punto es un giro y una distancia; el ángulo se decide con los signos de x y de y; un punto tiene muchos nombres (r negativo
// camina hacia atrás); r = f(θ) dibuja circunferencias, cardioides y rosas; las simetrías salen de un cambio de variable y la
// tangente de dy/dθ. Los ejemplos no son los de los ejercicios.
{
  const RAD = Math.PI / 180;
  const at = (cx, cy, r, g) => [cx + r * Math.cos(g * RAD), cy - r * Math.sin(g * RAD)];
  const giro = (cx, cy, x, y) => { let a = Math.atan2(cy - y, x - cx) / RAD; if (a < -15) a += 360; return a; };
  const nm = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const tx = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d);
  const curva = (K, cx, cy, u, rf, a, b, cls = 'la gr', n = 200) => {
    if (!(b - a > 0.5)) return '';
    const out = []; let cur = [];
    for (let i = 0; i <= n; i++) { const g = a + (b - a) * i / n, r = rf(g); if (Number.isFinite(r)) cur.push(at(cx, cy, r * u, g)); else { if (cur.length > 1) out.push(cur); cur = []; } }
    if (cur.length > 1) out.push(cur);
    return out.map(q => K.pl(q, cls)).join('');
  };
  const rejilla = (K, cx, cy, u, R) => {
    let h = '';
    for (let k = 1; k <= R; k++) h += K.arc(cx, cy, k * u, 0, 360, 'ls') + K.t(cx + k * u, cy + 13, String(k), 's tm');
    for (let g = 0; g < 360; g += 30) { const [x, y] = at(cx, cy, R * u, g); h += K.l(cx, cy, x, y, 'ls'); }
    return h + K.l(cx - R * u - 8, cy, cx + R * u + 8, cy, 'lm') + K.l(cx, cy - R * u - 8, cx, cy + R * u + 8, 'lm');
  };

  // 1 · un giro y una distancia
  const O1 = { cx: 150, cy: 124, u: 26 };
  const punto = (v, K) => {
    const { cx, cy, u } = O1, r = v.r, g = v.g, [qx, qy] = at(cx, cy, r * u, g), X = r * Math.cos(g * RAD), Y = r * Math.sin(g * RAD);
    let h = rejilla(K, cx, cy, u, 4) + K.sec(cx, cy, 20, 0, g, 'fa') + K.l(cx, cy, qx, qy, 'la gr') + K.c(qx, qy, 5, 'fk');
    const [tx1, ty1] = at(cx, cy, 30, g / 2);
    if (g > 8) h += K.t(tx1 + 4, ty1 + 4, 'θ', 's ta', 'start');
    h += K.f(v.cart, K.l(qx, qy, qx, cy, 'lg d') + K.l(cx, cy, qx, cy, 'lg gr') + K.t((cx + qx) / 2, cy + (Y < 0 ? -6 : 16), 'x', 's tg')
      + K.t(qx + (X < 0 ? -6 : 6), (qy + cy) / 2 + 4, 'y', 's tg', X < 0 ? 'end' : 'start') + K.t(332, 16, `(x, y) = (${nm(X)}, ${nm(Y)})`, 's tg', 'end'));
    const [mx, my] = at(cx, cy, 100, -45);
    h += K.f(v.mal, K.l(cx, cy, mx, my, 'lf d') + K.t(mx + 4, my + 4, 'arctan: −45°', 's tf', 'start'));
    return h + K.t(8, 16, `(r, θ) = (${nm(r)}, ${Math.round(g)}°)`, 's ta', 'start');
  };

  // 2 · un punto, muchos nombres
  const O2 = { cx: 170, cy: 120, u: 24 };
  const nombres = (v, K) => {
    const { cx, cy, u } = O2, [ex, ey] = at(cx, cy, 86, v.g), [bx, by] = at(cx, cy, 86, v.g + 180), [qx, qy] = at(cx, cy, v.r * u, v.g), [px, py] = at(cx, cy, 2 * u, 60);
    let h = rejilla(K, cx, cy, u, 3) + K.l(cx, cy, ex, ey, 'la') + K.l(cx, cy, bx, by, 'lm d');
    h += K.f(v.marca, K.c(px, py, 7, 'fa') + K.t(px + 10, py - 8, 'P', 's ta', 'start'));
    if (Math.abs(v.r) > 0.05) h += K.l(cx, cy, qx, qy, v.r > 0 ? 'la gr' : 'lf gr');
    return h + K.c(qx, qy, 5, 'fk') + K.t(8, 16, `(r, θ) = (${nm(v.r)}, ${Math.round(v.g)}°)`, 's ta', 'start');
  };

  // 3 · curvas polares
  const O3 = { cx: 170, cy: 120, u: 24 };
  const CURVAS = [
    ['r = 2', g => 2, 'T0'],
    ['θ = 60°', null, null],
    ['r = 4 cos θ', g => 4 * Math.cos(g * RAD), 'T2'],
    ['r = 2 − 2 sen θ', g => 2 - 2 * Math.sin(g * RAD), 'T3'],
    ['r = 3 sen 2θ', g => 3 * Math.sin(2 * g * RAD), 'T4'],
    ['r = 3 sen 3θ', g => 3 * Math.sin(3 * g * RAD), 'T5'],
  ];
  const curvas = (v, K) => {
    const { cx, cy, u } = O3, k = Math.max(0, Math.min(5, Math.round(v.k))), [et, rf, T] = CURVAS[k];
    let h = K.l(cx - 108, cy, cx + 108, cy, 'lm') + K.l(cx, cy - 108, cx, cy + 108, 'lm') + K.arc(cx, cy, 2 * u, 0, 360, 'ls') + K.arc(cx, cy, 4 * u, 0, 360, 'ls');
    if (rf) {
      const t = v[T], [qx, qy] = at(cx, cy, rf(t) * u, t);
      h += curva(K, cx, cy, u, rf, 0, t) + (t > 0.5 ? K.c(qx, qy, 4, 'fk') : '') + K.t(332, 16, `θ de 0° a ${Math.round(t)}°`, 's tm', 'end');
    } else {
      const [a, b] = at(cx, cy, 104, 60), [c, d] = at(cx, cy, 104, 240);
      h += K.l(c, d, a, b, 'la gr') + K.sec(cx, cy, 18, 0, 60, 'fa');
    }
    return h + K.t(8, 16, et, 's ta', 'start');
  };
  const O3h = { cx: 170, cy: 116, u: 44 };
  const rosa = (v, K) => {
    const { cx, cy, u } = O3h;
    return K.l(cx - 96, cy, cx + 96, cy, 'lm') + K.l(cx, cy - 96, cx, cy + 96, 'lm') + curva(K, cx, cy, u, g => 2 * Math.cos(v.n * g * RAD), 0, 360, 'la gr', 480)
      + K.t(8, 16, `r = 2 cos(${v.n}θ)`, 's ta', 'start');
  };

  // 4 · simetrías y tangentes
  const O4 = { cx: 170, cy: 124, u: 26 };
  const SIM = [g => 2 + Math.cos(g * RAD), g => 2 + Math.sin(g * RAD), g => { const c = Math.cos(2 * g * RAD); return c >= -1e-12 ? 2 * Math.sqrt(Math.max(0, c)) : NaN; }];
  const simetria = (v, K) => {
    const { cx, cy, u } = O4, k = Math.max(0, Math.min(3, Math.round(v.k)));
    let h = K.l(cx - 100, cy, cx + 100, cy, 'lm') + K.l(cx, cy - 100, cx, cy + 100, 'lm');
    if (k < 3) {
      h += curva(K, cx, cy, u, SIM[k], 0, 360, 'la gr', 300);
      if (k === 0) h += K.f(v.esp, K.l(cx - 104, cy, cx + 104, cy, 'lo gr d') + K.t(332, 16, 'espejo: eje x', 's to', 'end'));
      if (k === 1) h += K.f(v.esp, K.l(cx, cy - 100, cx, cy + 100, 'lo gr d') + K.t(332, 16, 'espejo: eje y', 's to', 'end'));
      if (k === 2) { const [a, b] = at(cx, cy, SIM[2](20) * u, 20), [c, d] = at(cx, cy, SIM[2](20) * u, 200); h += K.l(a, b, c, d, 'lo d') + K.c(a, b, 4, 'fk') + K.c(c, d, 4, 'fk') + K.c(cx, cy, 3, 'fo') + K.t(332, 16, 'media vuelta: el polo', 's to', 'end'); }
      return h + K.t(8, 16, ['r = 2 + cos θ', 'r = 2 + sen θ', 'r² = 4 cos 2θ'][k], 's ta', 'start');
    }
    const g = v.g, r = 3 * Math.sin(g * RAD), [qx, qy] = at(cx, cy, r * u, g), dx = 3 * Math.cos(2 * g * RAD), dy = 3 * Math.sin(2 * g * RAD), L = Math.hypot(dx, dy) || 1;
    h += curva(K, cx, cy, u, t => 3 * Math.sin(t * RAD), 0, 180, 'la gr') + K.l(qx - 60 * dx / L, qy + 60 * dy / L, qx + 60 * dx / L, qy - 60 * dy / L, 'lo gr') + K.c(qx, qy, 5, 'fk');
    return h + K.t(8, 16, `r = 3 sen θ   θ = ${Math.round(g)}°`, 's ta', 'start');
  };
  const O4h = { cx: 110, cy: 126, u: 26 };
  const r4h = g => 4 * Math.cos(g * RAD);
  const tangente = (v, K) => {
    const { cx, cy, u } = O4h, g = v.g, r = r4h(g), [qx, qy] = at(cx, cy, r * u, g), y = r * Math.sin(g * RAD);
    const dx = -4 * Math.sin(2 * g * RAD), dy = 4 * Math.cos(2 * g * RAD), L = Math.hypot(dx, dy) || 1;
    return K.l(cx - 20, cy, cx + 124, cy, 'lm') + K.l(cx, cy - 70, cx, cy + 70, 'lm') + curva(K, cx, cy, u, r4h, 0, 180, 'la gr')
      + K.l(qx, qy, qx, cy, 'lm d') + K.l(qx - 55 * dx / L, qy + 55 * dy / L, qx + 55 * dx / L, qy - 55 * dy / L, 'lo gr') + K.c(qx, qy, 6, 'fk')
      + K.t(8, 16, 'r = 4 cos θ', 's ta', 'start') + K.t(332, 16, `θ = ${g}°   y = ${nm(y)}`, 's tm', 'end');
  };

  // Problema: el micrófono cardioide
  const O5 = { cx: 150, cy: 120, u: 46, RR: 106 };
  const micro = (v, K) => {
    const { cx, cy, u, RR } = O5, r = 1 + Math.cos(v.g * RAD), [sx, sy] = at(cx, cy, RR, v.g), [qx, qy] = at(cx, cy, r * u, v.g);
    const pts = []; for (let i = 0; i <= 120; i++) pts.push(at(cx, cy, (1 + Math.cos(i * 3 * RAD)) * u, i * 3));
    return K.p(pts, 'fa') + K.pl(pts, 'la gr') + K.l(cx - 40, cy, cx + 112, cy, 'lm') + K.arc(cx, cy, u, 0, 360, 'ls') + K.arc(cx, cy, 2 * u, 0, 360, 'ls')
      + K.l(cx, cy, sx, sy, 'lm d') + K.r(cx - 5, cy - 8, 10, 16, 'fk', 4) + K.c(qx, qy, 5, 'fo')
      + K.t(8, 16, 'sensibilidad r = 1 + cos θ', 's ta', 'start') + K.t(332, 16, `capta ${nm(r)} de 2`, 's to', 'end');
  };

  xpLec('int-23', [
    ['Un giro y una distancia',
      xpMira('dibujo', 'Un punto también se ubica con **un giro y una distancia**.', { dib: punto, v: { r: 3, g: 0, cart: 0, mal: 0 }, alto: 240 }, [
        ['En polares un punto se ubica con dos datos: el giro θ desde el eje x y la distancia r al polo.', { g: 50 }],
        ['Las patas del triángulo dan las cartesianas: x = r cos θ, y = r sen θ.', { cart: 1 }, '$x = r\\cos\\theta,\\quad y = r\\operatorname{sen}\\theta$'],
        ['De vuelta, r sale de Pitágoras. Para el punto (−2, 2), r = √8 ≈ 2.83.', { r: 2.83, g: 135 }, '$r = \\sqrt{x^2 + y^2}$'],
        ['El ángulo cumple tan θ = y/x = −1. Pero arctan(−1) = −45°, y ese rayo apunta al cuarto cuadrante.', { mal: 1 }, '$\\arctan(-1) = -45^\\circ$'],
        ['Con x < 0 y y > 0 el punto está en el segundo cuadrante: se suma 180° y θ = 135°.', { mal: 0.3 }, '$\\theta = -45^\\circ + 180^\\circ = 135^\\circ$'],
      ], 'Un punto es $(r, \\theta)$: $x = r\\cos\\theta$, $y = r\\operatorname{sen}\\theta$. El ángulo se decide con los signos de $x$ y $y$.'),
      xpHaz('dibujo', 'Una boya está en el punto cartesiano $(0, -3)$. Arrastra el punto a sus coordenadas polares, con $r > 0$.', {
        dib: punto, v: { r: 2, g: 30, cart: 1, mal: 0 }, metas: { r: 3, g: 270 }, alto: 240,
        manijas: [{ k: ['r', 'g'], min: [1, 0], max: [4, 330], paso: [1, 30], en: v => at(O1.cx, O1.cy, v.r * O1.u, v.g), de: (x, y) => [Math.hypot(x - O1.cx, y - O1.cy) / O1.u, giro(O1.cx, O1.cy, x, y)] }],
        lee: v => `$(${v.r}, ${v.g}^\\circ) \\to (x, y) = (${tx(v.r * Math.cos(v.g * RAD))}, ${tx(v.r * Math.sin(v.g * RAD))})$`,
        dice: v => (v.r === 3 && v.g === 270 ? 'Eso: a 3 del polo, girando 270°, justo hacia abajo.' : `Ese punto es (x, y) = (${nm(v.r * Math.cos(v.g * RAD))}, ${nm(v.r * Math.sin(v.g * RAD))}).`) },
        '$(0, -3)$ está a 3 del polo, sobre el eje $y$ negativo: $(3, 270^\\circ)$.')],
    ['Un punto, muchos nombres',
      xpMira('dibujo', 'El mismo punto tiene **muchos nombres** en polares.', { dib: nombres, v: { g: 0, r: 2, marca: 1 }, alto: 236 }, [
        ['Este punto P es (2, 60°): se gira 60° y se caminan 2 pasos sobre el rayo.', { g: 60 }],
        ['Si se da una vuelta más, se llega al mismo sitio: (2, 420°) es el mismo punto.', { g: 420 }, '$(2, 60^\\circ) = (2, 420^\\circ)$'],
        ['Ahora gira a 240°: el rayo mira justo al lado contrario de P.', { g: 240 }],
        ['Con r = −2 se caminan dos pasos hacia atrás del rayo: otra vez P.', { r: -2 }, '$(2, 60^\\circ) = (-2, 240^\\circ)$'],
        ['Por eso un punto tiene infinitos nombres. El polo es r = 0, con cualquier giro.', { r: 0 }, '$(r, \\theta) = (-r, \\theta + 180^\\circ)$'],
      ], 'Un punto tiene muchos nombres: $(r, \\theta) = (r, \\theta + 360^\\circ) = (-r, \\theta + 180^\\circ)$.'),
      xpHaz('dibujo', 'Ubica el punto $(-2, 90^\\circ)$: gira el rayo desde el aro y elige $r$ abajo.', {
        dib: nombres, v: { g: 0, r: 1, marca: 0 }, metas: { g: 90, r: -2 }, alto: 262,
        manijas: [{ k: 'g', min: 0, max: 330, paso: 30, rot: () => 'θ', en: v => at(O2.cx, O2.cy, 86, v.g), de: (x, y) => giro(O2.cx, O2.cy, x, y) },
          { k: 'r', min: -3, max: 3, paso: 1, et: 'r (negativo: hacia atrás del rayo)' }],
        lee: v => `$(${v.r}, ${v.g}^\\circ)$`,
        dice: v => (v.r === -2 && v.g === 90 ? 'Eso: el rayo mira arriba y r = −2 baja hasta (0, −2).' : v.r < 0 ? `Con r < 0 el punto queda detrás del rayo de ${v.g}°.` : 'Con r ≥ 0 el punto queda sobre el rayo, no detrás.') },
        '$(-2, 90^\\circ)$: el rayo mira hacia arriba y $r < 0$ baja al punto $(0, -2)$.')],
    ['Curvas polares',
      xpMira('dibujo', 'Una ecuación $r = f(\\theta)$ es un **lápiz que gira**: a cada giro, una distancia.', { dib: curvas, v: { k: 0, T0: 0, T2: 0, T3: 0, T4: 0, T5: 0 }, alto: 240 }, [
        ['La ecuación más simple, r = 2: todos los puntos a distancia 2 del polo. Es una circunferencia.', { T0: 360 }],
        ['θ = 60° fija el giro y deja libre a r, incluso negativo: es una recta que pasa por el polo.', { k: 1 }],
        ['r = 4 cos θ es otra circunferencia (x² + y² = 4x): queda completa con θ de 0° a 180°.', { k: 2, T2: 180 }, '$r^2 = 4r\\cos\\theta \\Rightarrow x^2 + y^2 = 4x$'],
        ['r = 2 − 2 sen θ es una cardioide: un corazón con la punta en el polo, aquí apuntando abajo.', { k: 3, T3: 360 }],
        ['r = 3 sen 2θ es una rosa de 4 pétalos: con n par en sen nθ salen 2n pétalos.', { k: 4, T4: 360 }],
        ['r = 3 sen 3θ solo tiene 3: con n impar salen n, y la curva se completa en 180°.', { k: 5, T5: 180 }, '$n$ impar: $n$ pétalos; $n$ par: $2n$'],
      ], 'Circunferencias, rectas, cardioides y rosas: en $r = a\\operatorname{sen}(n\\theta)$ hay $n$ pétalos si $n$ es impar y $2n$ si es par.'),
      xpHaz('dibujo', 'Mueve $n$ hasta que la rosa $r = 2\\cos(n\\theta)$ tenga **16** pétalos.', {
        dib: rosa, v: { n: 1 }, metas: { n: 8 }, alto: 262,
        manijas: [{ k: 'n', min: 1, max: 10, paso: 1, et: 'n en r = 2 cos(nθ)' }],
        lee: v => `$r = 2\\cos(${v.n}\\theta)$`,
        dice: v => { const k = v.n % 2 ? v.n : 2 * v.n; return v.n === 8 ? 'Eso: n = 8 es par y da 2n = 16 pétalos.' : `Con n = ${v.n} hay ${k} pétalos.`; } },
        'Con $n = 8$, par, la rosa tiene $2n = 16$ pétalos.')],
    ['Simetrías y tangentes',
      xpMira('dibujo', 'Un **cambio de variable** dice si hay espejo, y $\\tfrac{dy}{d\\theta}$ dice dónde la curva va plana.', { dib: simetria, v: { k: 0, esp: 0, g: 30 }, alto: 240 }, [
        ['Cambiar θ por −θ no altera cos θ: r = 2 + cos θ se refleja en el eje x.', { esp: 1 }, '$\\cos(-\\theta) = \\cos\\theta$'],
        ['Cambiar θ por π − θ no altera sen θ: r = 2 + sen θ se refleja en el eje y.', { k: 1 }, '$\\operatorname{sen}(\\pi - \\theta) = \\operatorname{sen}\\theta$'],
        ['En r² = 4 cos 2θ, cambiar r por −r no cambia nada: es simétrica respecto al polo.', { k: 2 }, '$(-r)^2 = r^2$'],
        ['Para la tangente, la curva es x = r cos θ, y = r sen θ, con θ de parámetro.', { k: 3, g: 30 }, '$\\dfrac{dy}{dx} = \\dfrac{dy/d\\theta}{dx/d\\theta}$'],
        ['Es horizontal donde dy/dθ = 0: en r = 3 sen θ, arriba del todo, con θ = 90°.', { g: 90 }],
        ['Y es vertical donde dx/dθ = 0: aquí en θ = 45°, el punto más a la derecha.', { g: 45 }],
      ], 'θ → −θ: eje x; θ → π − θ: eje y; r → −r: el polo. Tangente horizontal donde $\\tfrac{dy}{d\\theta} = 0$.'),
      xpHaz('dibujo', 'En la circunferencia $r = 4\\cos\\theta$, arrastra el punto por la mitad de arriba hasta donde la tangente es **horizontal**.', {
        dib: tangente, v: { g: 0 }, metas: { g: 45 }, alto: 220,
        manijas: [{ k: 'g', min: 0, max: 75, paso: 15, en: v => at(O4h.cx, O4h.cy, r4h(v.g) * O4h.u, v.g), de: (x, y) => { const a = Math.atan2(O4h.cy - y, x - O4h.cx) / RAD; return a < 0 ? 0 : a; } }],
        lee: v => `$y = 4\\cos\\theta\\operatorname{sen}\\theta = ${tx(r4h(v.g) * Math.sin(v.g * RAD))}$`,
        dice: v => (v.g === 45 ? 'Eso: la altura y = 2 sen 2θ es máxima en 45°.' : `Ahí la altura es y = ${nm(r4h(v.g) * Math.sin(v.g * RAD))}; busca la mayor.`) },
        '$y = 4\\cos\\theta\\operatorname{sen}\\theta = 2\\operatorname{sen}2\\theta$ es máxima en $\\theta = 45^\\circ$: ahí $\\tfrac{dy}{d\\theta} = 0$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un micrófono cardioide capta $r = 1 + \\cos\\theta$: de frente ($\\theta = 0$) capta 2. Arrastra la fuente de sonido, entre $0^\\circ$ y $180^\\circ$, hasta donde capta **la mitad**.', {
        dib: micro, v: { g: 30 }, metas: { g: 90 }, alto: 236,
        manijas: [{ k: 'g', min: 0, max: 180, paso: 15, rot: () => '♪', en: v => at(O5.cx, O5.cy, O5.RR, v.g), de: (x, y) => { const a = Math.atan2(O5.cy - y, x - O5.cx) / RAD; return a < -90 ? 180 : a < 0 ? 0 : a; } }],
        lee: v => `$r = 1 + \\cos ${v.g}^\\circ = ${tx(1 + Math.cos(v.g * RAD))}$`,
        dice: v => (v.g === 90 ? 'Eso: de lado, cos θ = 0 y capta 1, la mitad de 2.' : `Ahí capta ${nm(1 + Math.cos(v.g * RAD))}; la mitad de 2 es 1.`) },
        '$1 + \\cos\\theta = 1$ pide $\\cos\\theta = 0$: de lado, a $90^\\circ$, el micrófono capta la mitad.')],
  ], 'Un punto es $(r, \\theta)$ con el ángulo en su cuadrante; $r = f(\\theta)$ dibuja circunferencias, caracoles y rosas.');
}
