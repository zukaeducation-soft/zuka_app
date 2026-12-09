// Cálculo Integral · explicación de int-28 «Centro de masa y Pappus» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// una regla con pesas se equilibra donde los momentos se compensan (un promedio pesado); una lámina se parte en franjas que son
// pesas con centro a media altura; la simetría y las piezas ahorran cuentas; y al girar una región, su centroide da una vuelta y
// el volumen es el área por ese recorrido. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const gira = (pts, cx, cy, th) => pts.map(([x, y]) => [cx + (x - cx) * Math.cos(th) - (y - cy) * Math.sin(th), cy + (x - cx) * Math.sin(th) + (y - cy) * Math.cos(th)]);
  const elipse = (cx, cy, rx, ry, n = 48) => Array.from({ length: n + 1 }, (_, i) => [cx + rx * Math.cos(2 * Math.PI * i / n), cy + ry * Math.sin(2 * Math.PI * i / n)]);

  // 1 · el balancín: una regla de 8 con pesas
  const XR = x => 34 + x * 34, YR = 100;
  const regla = (K, ms, v) => {
    const M = ms.reduce((s, [, m]) => s + m, 0), tau = ms.reduce((s, [x, m]) => s + m * (x - v.p), 0);
    const th = (v.a > 0.5 ? v.tilt : 0) * Math.max(-1, Math.min(1, tau / (M * 1.2))) * 14 * Math.PI / 180, cx = XR(v.p);
    let h = K.l(XR(0), 176, XR(8), 176, 'lm');
    for (let k = 0; k <= 8; k++) h += K.l(XR(k), 172, XR(k), 180, 'lm') + K.t(XR(k), 194, String(k), 's tm');
    h += K.f(1 - v.a, K.r(XR(0) - 2, 104, 12, 72, 'fn', 1) + K.r(XR(8) - 10, 104, 12, 72, 'fn', 1));
    h += K.f(v.a, K.p([[cx, YR + 4], [cx - 14, 148], [cx + 14, 148]], 'fg'));
    h += K.p(gira([[XR(0) - 6, YR - 4], [XR(8) + 6, YR - 4], [XR(8) + 6, YR + 4], [XR(0) - 6, YR + 4]], cx, YR, th), 'fk');
    for (const [x, m] of ms) {
      const w = 12 + 4 * m, al = 10 + 3 * m, [tx, ty] = gira([[XR(x), YR - 10 - al]], cx, YR, th)[0];
      h += K.p(gira([[XR(x) - w / 2, YR - 4 - al], [XR(x) + w / 2, YR - 4 - al], [XR(x) + w / 2, YR - 4], [XR(x) - w / 2, YR - 4]], cx, YR, th), 'fa') + K.t(tx, ty, `${m} kg`, 's ta');
    }
    return { h, tau };
  };
  const M1 = [[2, 3], [6, 1]];
  const balancin = (v, K) => {
    const { h, tau } = regla(K, M1, v), izq = M1.filter(([x]) => x < v.p).reduce((s, [x, m]) => s + m * (v.p - x), 0), der = M1.filter(([x]) => x > v.p).reduce((s, [x, m]) => s + m * (x - v.p), 0);
    return h + K.f(v.mo, K.t(8, 18, `izquierda: ${nm(izq)}   derecha: ${nm(der)}`, 's to', 'start'))
      + K.f(v.a * v.tilt, K.t(332, 18, Math.abs(tau) < 0.05 ? 'en equilibrio' : `cae a la ${tau > 0 ? 'derecha' : 'izquierda'}`, 's tm', 'end'));
  };
  const M1b = [[1, 2], [3, 2], [7, 4]];

  // 2 · una lámina en franjas: la región bajo y = 3 − x
  const f2 = x => 3 - x, P2 = INTK.plano({ x0: -0.3, x1: 3.6, y0: -0.3, y1: 3.6 }, { x: 40, y: 22, w: 200, h: 200 });
  const franjas = (v, K) => {
    let h = INTK.ejes(K, P2, { dx: 1, dy: 1 });
    const n = Math.round(v.n);
    if (n < 1) h += INTK.area(K, P2, f2, 0, 3, 'fa');
    else for (let i = 0; i < n; i++) {
      const dx = 3 / n, m = (i + 0.5) * dx;
      h += K.r(P2.X(i * dx), P2.Y(f2(m)), P2.X(dx) - P2.X(0), P2.Y(0) - P2.Y(f2(m)), 'fa', 0) + K.l(P2.X(i * dx), P2.Y(f2(m)), P2.X(i * dx), P2.Y(0), 'lm');
      h += K.f(v.dots, K.c(P2.X(m), P2.Y(f2(m) / 2), 3.5, 'fo'));
    }
    h += INTK.curva(K, P2, f2, 'la gr', 0, 3) + K.t(P2.X(1.6), P2.Y(1.9), 'y = 3 − x', 's ta', 'start');
    h += K.f(v.dots, K.t(250, 60, 'centro:', 's to', 'start') + K.t(250, 78, '(x, f/2)', 's to', 'start'));
    h += K.f(v.cen, K.l(P2.X(1), P2.Y(0), P2.X(1), P2.Y(1), 'lo d') + K.l(P2.X(0), P2.Y(1), P2.X(1), P2.Y(1), 'lo d') + K.c(P2.X(1), P2.Y(1), 6, 'fo')
      + K.t(250, 130, 'se sostiene', 's to', 'start') + K.t(250, 148, 'en (1, 1)', 's to', 'start'));
    return h;
  };
  const f2b = x => 2 * x, P2b = INTK.plano({ x0: -0.3, x1: 3.5, y0: -0.4, y1: 6.6 }, { x: 40, y: 20, w: 200, h: 210 });

  // 3 · simetría y piezas
  const P3 = INTK.plano({ x0: -0.5, x1: 6.5, y0: -0.5, y1: 3.8 }, { x: 34, y: 26, w: 280, h: 172 });
  const PZ = [[0, 2, 0, 2], [2, 6, 0, 1]];
  const piezas = (v, K) => {
    let h = INTK.ejes(K, P3, { dx: 1, dy: 1 });
    const par = x => 3 - (x - 2) ** 2;
    h += K.f(v.s, INTK.area(K, P3, par, 2 - Math.sqrt(3), 2 + Math.sqrt(3), 'fa') + INTK.curva(K, P3, par, 'la gr', 2 - Math.sqrt(3), 2 + Math.sqrt(3))
      + K.l(P3.X(2), P3.Y(-0.3), P3.X(2), P3.Y(3.6), 'lo gr d') + K.t(P3.X(2) + 6, P3.Y(3.4), 'eje de simetría', 's to', 'start'));
    h += K.f(v.pz, PZ.map(([a, b, c, d]) => K.r(P3.X(a), P3.Y(d), P3.X(b) - P3.X(a), P3.Y(c) - P3.Y(d), 'fa', 0)).join(''));
    h += K.f(v.pz * v.w, PZ.map(([a, b, c, d]) => K.c(P3.X((a + b) / 2), P3.Y((c + d) / 2), 4, 'fg') + K.t(P3.X((a + b) / 2), P3.Y(d) - 6, `área ${(b - a) * (d - c)}`, 's tg')).join(''));
    const T3 = [[0, 0], [6, 0], [3, 3]];
    h += K.f(v.tr, K.p(T3.map(([x, y]) => [P3.X(x), P3.Y(y)]), 'fa') + T3.map(([x, y]) => K.c(P3.X(x), P3.Y(y), 3.5, 'fg')).join('')
      + K.l(P3.X(3), P3.Y(3), P3.X(3), P3.Y(0), 'lm d') + K.c(P3.X(3), P3.Y(1), 6, 'fo') + K.t(P3.X(3) + 10, P3.Y(1) + 4, '(3, 1)', 's to', 'start'));
    return h;
  };

  // 4 · Pappus: un cuadrado de lado 2 que gira alrededor del eje vertical
  const P4 = INTK.plano({ x0: -6.5, x1: 6.5, y0: -2.6, y1: 2.6 }, { x: 20, y: 30, w: 300, h: 120 });
  const pappus = (v, K) => {
    const u = P4.ux, ry = 0.24, d = v.d;
    let h = K.l(P4.X(0), 24, P4.X(0), 156, 'lm d') + K.t(P4.X(0) + 6, 166, 'eje', 's tm', 'start');
    h += K.f(v.tor, [1, -1].map(y => [d - 1, d + 1].map(R => K.pl(elipse(P4.X(0), P4.Y(y), R * u, R * u * ry), 'lg')).join('')).join('')
      + [-1, 1].map(s => K.l(P4.X(s * (d + 1)), P4.Y(1), P4.X(s * (d + 1)), P4.Y(-1), 'lg')).join(''));
    h += K.r(P4.X(-d - 1), P4.Y(1), 2 * u, 2 * u, 'fn', 0) + K.r(P4.X(d - 1), P4.Y(1), 2 * u, 2 * u, 'fa', 0) + K.c(P4.X(d), P4.Y(0), 3.5, 'fo');
    h += K.f(v.path, K.pl(elipse(P4.X(0), P4.Y(0), d * u, d * u * ry), 'lo gr d') + K.t(332, 18, `recorre 2π·${nm(d)}`, 's to', 'end'));
    h += K.f(v.bo, K.l(P4.X(d - 1), P4.Y(-1.6), P4.X(d - 1), P4.Y(1.6), 'lf gr') + K.t(P4.X(d - 1), P4.Y(-2.2), 'no: el borde', 's tf'));
    return h;
  };
  const P4b = INTK.plano({ x0: -3.6, x1: 3.6, y0: -0.4, y1: 3.4 }, { x: 34, y: 30, w: 272, h: 144 });

  // Problema: una pieza de torno con sección de 2 × 3
  const P5 = INTK.plano({ x0: -9, x1: 9, y0: -2.2, y1: 2.2 }, { x: 14, y: 40, w: 312, h: 76 });
  const torno = (v, K) => {
    const u = P5.ux;
    return K.l(P5.X(0), 34, P5.X(0), 122, 'lm d') + K.t(P5.X(0) + 6, 132, 'eje', 's tm', 'start')
      + K.pl(elipse(P5.X(0), P5.Y(0), v.d * u, v.d * u * 0.22), 'lo d')
      + K.r(P5.X(-v.d - 1), P5.Y(1.5), 2 * u, 3 * u, 'fn', 0) + K.r(P5.X(v.d - 1), P5.Y(1.5), 2 * u, 3 * u, 'fa', 0) + K.c(P5.X(v.d), P5.Y(0), 3.5, 'fo')
      + K.t(8, 18, 'meta: 60π cm³', 's ta', 'start') + K.t(332, 18, 'sección de 2 × 3 cm', 's tm', 'end');
  };

  xpLec('int-28', [
    ['El balancín',
      xpMira('dibujo', 'Antes de las láminas, una regla con pesas: ¿dónde se apoya para que no se caiga?', { dib: balancin, v: { p: 4, a: 0, tilt: 0, mo: 0 }, alto: 204 }, [
        ['Una regla con dos pesas: 3 kg en x = 2 y 1 kg en x = 6. Busquemos dónde apoyarla.', {}],
        ['Si la apoyamos en la mitad, x = 4, la pesa grande la tumba hacia la izquierda.', { a: 1, tilt: 1 }],
        ['Cada pesa empuja con su masa por su distancia al apoyo. A eso se le llama momento.', { mo: 1 }, '$m_1 d_1 \\text{ frente a } m_2 d_2$'],
        ['En x = 3 se equilibra: 3 kg a 1 m de un lado, 1 kg a 3 m del otro.', { p: 3 }, '$3 \\cdot 1 = 1 \\cdot 3$'],
        ['La cuenta general: los momentos respecto al origen sobre la masa total. Es un promedio pesado.', {}, '$\\bar x = \\dfrac{\\sum m_i x_i}{\\sum m_i} = \\dfrac{3 \\cdot 2 + 1 \\cdot 6}{4} = 3$'],
      ], 'Un balancín se equilibra en $\\bar x = \\tfrac{\\sum m_i x_i}{\\sum m_i}$: los momentos sobre la masa total.'),
      xpHaz('dibujo', 'Pesas de 2 kg en $x = 1$, 2 kg en $x = 3$ y 4 kg en $x = 7$. Arrastra el **apoyo** hasta que la regla quede en equilibrio.', {
        dib: (v, K) => { const { h, tau } = regla(K, M1b, { ...v, a: 1, tilt: 1 }); return h + K.t(332, 18, Math.abs(tau) < 1e-9 ? 'en equilibrio' : `cae a la ${tau > 0 ? 'derecha' : 'izquierda'}`, 's tm', 'end'); },
        v: { p: 2 }, metas: { p: 4.5 }, alto: 204,
        manijas: [{ k: 'p', min: 0, max: 8, paso: 0.5, rot: () => '▲', en: v => [XR(v.p), 138], de: x => (x - 34) / 34 }],
        lee: v => `Apoyo en $${v.p}$`,
        dice: v => (v.p === 4.5 ? 'Eso: 2·1 + 2·3 + 4·7 = 36 entre 8 kg da 4.5.' : 'La pesa de 4 kg cuenta el doble: el apoyo se corre hacia ella.') },
        '$\\bar x = \\tfrac{2 \\cdot 1 + 2 \\cdot 3 + 4 \\cdot 7}{8} = \\tfrac{36}{8} = 4.5$: más cerca de la pesa grande que el promedio sin pesar.')],
    ['Una lámina en franjas',
      xpMira('dibujo', 'Una lámina de lata no tiene pesas sueltas: tiene la masa repartida. La partimos en **franjas**.', { dib: franjas, v: { n: 0, dots: 0, cen: 0 }, alto: 236 }, [
        ['Una lámina con la forma de la región bajo y = 3 − x. ¿En qué punto se sostiene en un dedo?', {}],
        ['La partimos en franjas verticales. Cada una es casi un rectángulo y pesa como su área: f(x)·Δx.', { n: 6 }],
        ['El centro de cada franja está en x, a media altura: f(x)/2. Ahí la tratamos como una pesa.', { dots: 1 }],
        ['Para x̄ cada franja pesa f·Δx y su brazo es x. Se suma y se divide por el área total.', {}, '$\\bar x = \\dfrac{1}{A}\\int_a^b x\\,f(x)\\,dx$'],
        ['Para ȳ el brazo es la altura del centro, f/2. Masa por brazo da ½ f².', {}, '$\\bar y = \\dfrac{1}{A}\\int_a^b \\tfrac12 f(x)^2\\,dx$'],
        ['Aquí A = 4.5 y los dos momentos dan 4.5: la lámina se sostiene en (1, 1).', { n: 0, dots: 0, cen: 1 }, '$\\bar x = \\tfrac{4.5}{4.5} = 1, \\quad \\bar y = \\tfrac{4.5}{4.5} = 1$'],
      ], 'Centroide de una lámina: $\\bar x = \\tfrac{1}{A}\\int x f\\,dx$ y $\\bar y = \\tfrac{1}{A}\\int \\tfrac12 f^2\\,dx$.'),
      xpHaz('dibujo', 'La lámina bajo $y = 2x$ en $[0, 3]$ tiene $A = 9$ y $\\bar x = 2$. Arrastra el punto por la recta $x = 2$ hasta la altura $\\bar y$.', {
        dib: (v, K) => INTK.ejes(K, P2b, { dx: 1, dy: 1 }) + INTK.area(K, P2b, f2b, 0, 3, 'fa') + INTK.curva(K, P2b, f2b, 'la gr', 0, 3)
          + K.l(P2b.X(2), P2b.Y(0), P2b.X(2), P2b.Y(6.4), 'lo d') + K.t(P2b.X(1.2), P2b.Y(5), 'y = 2x', 's ta', 'end') + K.t(332, 18, `ȳ = ${nm(v.y, 1)}`, 's ta', 'end'),
        v: { y: 5 }, metas: { y: 2 }, alto: 246,
        manijas: [{ k: 'y', min: 0, max: 6, paso: 0.5, rot: () => 'ȳ', en: v => [P2b.X(2), P2b.Y(v.y)], de: (x, y) => P2b.y(y) }],
        lee: v => `$\\bar y = ${v.y}$`,
        dice: v => (v.y === 2 ? 'Eso: ½·∫4x² dx = 18, y 18 / 9 = 2.' : v.y === 4 ? 'Ese es el doble: se te fue el ½ de ½ f².' : 'Calcula ∫ ½ (2x)² dx de 0 a 3 y divide por el área.') },
        '$M_x = \\int_0^3 \\tfrac12 (2x)^2\\,dx = 18$ y $\\bar y = \\tfrac{18}{9} = 2$: un tercio de la altura del triángulo.')],
    ['Simetría y piezas',
      xpMira('dibujo', 'Dos atajos: la **simetría** y partir la figura en **piezas** sencillas.', { dib: piezas, v: { s: 1, pz: 0, w: 0, tr: 0 }, alto: 214 }, [
        ['Si una lámina es simétrica respecto a una recta, su centro de masa está sobre esa recta.', {}],
        ['Esta región es simétrica respecto a x = 2: sin integrar, ya sabemos que x̄ = 2.', {}, '$\\bar x = 2$'],
        ['Una figura hecha de piezas: un cuadrado de 2 × 2 y un rectángulo de 4 × 1.', { s: 0, pz: 1 }],
        ['Cada pieza se cambia por una pesa en su propio centro, con masa igual a su área. Y se hace el balancín.', { w: 1 }, '$\\bar x = \\dfrac{\\sum A_i x_i}{\\sum A_i}$'],
        ['Un triángulo tiene el centroide en el promedio de sus vértices: a un tercio de su altura.', { pz: 0, w: 0, tr: 1 }, '$\\left(\\tfrac{0 + 6 + 3}{3}, \\tfrac{0 + 0 + 3}{3}\\right) = (3, 1)$'],
      ], 'Simetría: el centroide está sobre el eje. Piezas: cada una es una pesa de masa igual a su área, en su centro.'),
      xpHaz('dibujo', 'Arrastra el punto a la $\\bar x$ de la figura hecha con el cuadrado de $2 \\times 2$ y el rectángulo de $4 \\times 1$.', {
        dib: (v, K) => piezas({ s: 0, pz: 1, w: 1, tr: 0 }, K) + K.l(P3.X(v.x), P3.Y(-0.3), P3.X(v.x), P3.Y(3.4), 'lo d') + K.t(332, 18, `x̄ = ${nm(v.x, 1)}`, 's ta', 'end'),
        v: { x: 5 }, metas: { x: 2.5 }, alto: 214,
        manijas: [{ k: 'x', min: 0, max: 6, paso: 0.5, rot: () => 'x̄', en: v => [P3.X(v.x), P3.Y(0)], de: x => P3.x(x) }],
        lee: v => `$\\bar x = ${v.x}$`,
        dice: v => (v.x === 2.5 ? 'Eso: (4·1 + 4·4) / 8 = 2.5.' : v.x === 3 ? 'Ese es el centro del contorno; el cuadrado concentra mucha área a la izquierda.' : 'Cada pieza pesa como su área (4 y 4) y va en su centro.') },
        'Las dos piezas tienen área 4, con centros en $x = 1$ y $x = 4$: $\\bar x = \\tfrac{4 \\cdot 1 + 4 \\cdot 4}{8} = 2.5$.')],
    ['El teorema de Pappus',
      xpMira('dibujo', 'Al **girar** una región alrededor de un eje, su centroide da una vuelta. Eso basta para el volumen.', { dib: pappus, v: { d: 3, tor: 0, path: 0, bo: 0 }, alto: 186 }, [
        ['Gira una región alrededor de un eje que no la corta: se forma un sólido con hueco, un anillo.', { tor: 1 }],
        ['Pappus: el volumen es el área de la región por la distancia que recorre su centroide.', { path: 1 }, '$V = A \\cdot 2\\pi d$'],
        ['Este cuadrado de lado 2 tiene el centro a 3 del eje: en una vuelta recorre 2π · 3 = 6π.', {}],
        ['Volumen: 4 · 6π = 24π. Con arandelas sale igual: π(4² − 2²) · 2 = 24π.', {}, '$V = 4 \\cdot 6\\pi = 24\\pi$'],
        ['Ojo: cuenta la distancia del centroide, no la del borde. Y la vuelta mide 2πd, no πd.', { bo: 1 }],
      ], 'Pappus: $V = A \\cdot 2\\pi d$, con $d$ la distancia del centroide al eje.'),
      xpHaz('dibujo', 'El triángulo $(0, 0)$, $(3, 0)$, $(0, 3)$ gira alrededor del eje $y$: es un cono de $9\\pi$. Arrastra $\\bar x$ hasta que Pappus dé $9\\pi$.', {
        dib: (v, K) => K.l(P4b.X(0), 24, P4b.X(0), 180, 'lm d') + K.l(P4b.X(-3.4), P4b.Y(0), P4b.X(3.4), P4b.Y(0), 'lm')
          + K.p([[P4b.X(0), P4b.Y(0)], [P4b.X(-3), P4b.Y(0)], [P4b.X(0), P4b.Y(3)]], 'fn') + K.p([[P4b.X(0), P4b.Y(0)], [P4b.X(3), P4b.Y(0)], [P4b.X(0), P4b.Y(3)]], 'fa')
          + K.pl(elipse(P4b.X(0), P4b.Y(1), v.x * P4b.ux, v.x * P4b.ux * 0.22), 'lo d') + K.t(332, 18, `V = 4.5 · 2π · ${nm(v.x, 1)}`, 's ta', 'end'),
        v: { x: 2.5 }, metas: { x: 1 }, alto: 196,
        manijas: [{ k: 'x', min: 0, max: 3, paso: 0.5, rot: () => 'x̄', en: v => [P4b.X(v.x), P4b.Y(1)], de: x => P4b.x(x) }],
        lee: v => `$V = 4.5 \\cdot 2\\pi \\cdot ${v.x} = ${nm(9 * v.x, 1)}\\pi$`,
        dice: v => (v.x === 1 ? 'Eso: el centroide del triángulo es el promedio de sus vértices, x̄ = 1.' : `Con x̄ = ${nm(v.x, 1)} sale ${nm(9 * v.x, 1)}π; el cono mide 9π.`) },
        '$A = 4.5$ y $\\bar x = \\tfrac{0 + 3 + 0}{3} = 1$: $V = 4.5 \\cdot 2\\pi \\cdot 1 = 9\\pi$, el volumen del cono.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En un torno se hace un anillo girando un rectángulo de $2 \\times 3$ cm alrededor de un eje. Debe gastar $60\\pi$ cm³ de metal. Arrastra la sección a la distancia justa.', {
        dib: torno, v: { d: 1.5 }, metas: { d: 5 }, alto: 146,
        manijas: [{ k: 'd', min: 1, max: 8, paso: 0.5, rot: () => 'd', en: v => [P5.X(v.d), P5.Y(0)], de: x => P5.x(x) }],
        lee: v => `$V = 6 \\cdot 2\\pi \\cdot ${v.d} = ${nm(12 * v.d, 1)}\\pi$ cm³`,
        dice: v => (v.d === 5 ? 'Eso: el centro recorre 10π y 6 · 10π = 60π cm³.' : v.d === 4 || v.d === 6 ? 'Esa es la distancia de un borde; cuenta el centro del rectángulo.' : `Con d = ${nm(v.d, 1)} salen ${nm(12 * v.d, 1)}π cm³; la meta es 60π.`) },
        'El área es 6 y el centroide es el centro del rectángulo: $6 \\cdot 2\\pi d = 60\\pi$ da $d = 5$ cm.')],
  ], 'El centro de masa es un promedio pesado de momentos; con simetría y piezas se ahorran cuentas, y Pappus da volúmenes con el centroide.');
}
