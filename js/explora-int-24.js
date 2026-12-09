// Cálculo Integral · explicación de int-24 «Área y longitud en polares» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: en polares el área se corta en sectores (½ r² Δθ), una hoja va de un cero de r al siguiente, la curva se cuenta una
// sola vez, entre dos curvas se restan los cuadrados y la longitud sale del triangulito de lados r Δθ y Δr. Los ejemplos no son
// los de los ejercicios.
{
  const RAD = Math.PI / 180;
  const nm = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const tx = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d);
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const piTxt = (n, d = 1) => { const g = mcd(n, d) || 1, a = n / g, b = d / g; return a === 0 ? '0' : `${a < 0 ? '−' : ''}${Math.abs(a) === 1 ? '' : Math.abs(a)}π${b === 1 ? '' : `/${b}`}`; };
  const piTex = (n, d = 1) => { const g = mcd(n, d) || 1, a = n / g, b = d / g; if (a === 0) return '0'; const k = Math.abs(a) === 1 ? '' : Math.abs(a); return b === 1 ? `${a < 0 ? '-' : ''}${k}\\pi` : `${a < 0 ? '-' : ''}\\tfrac{${k}\\pi}{${b}}`; };
  const gTxt = g => piTxt(g, 180), gTex = g => piTex(g, 180);
  const pt = (O, S, r, g) => [O[0] + S * r * Math.cos(g * RAD), O[1] - S * r * Math.sin(g * RAD)];
  const grados = (O, x, y, lo) => { let g = Math.atan2(O[1] - y, x - O[0]) / RAD; if (g < lo) g += 360; return g; };
  const muestras = (a, b) => { const n = Math.max(6, Math.ceil(Math.abs(b - a) / 2)), l = []; for (let i = 0; i <= n; i++) l.push(a + (b - a) * i / n); return l; };
  const traza = (K, O, S, f, a, b, cls = 'la gr') => (b - a > 0.2 ? K.pl(muestras(a, b).map(g => pt(O, S, f(g * RAD), g)), cls) : '');
  const barre = (K, O, S, f, a, b, cls = 'fa') => (b - a > 0.2 ? K.p([O, ...muestras(a, b).map(g => pt(O, S, f(g * RAD), g))], cls) : '');
  const entre = (K, O, S, fR, fr, a, b, cls = 'fa') => (b - a > 0.2 ? K.p([...muestras(a, b).map(g => pt(O, S, fR(g * RAD), g)), ...muestras(a, b).reverse().map(g => pt(O, S, fr(g * RAD), g))], cls) : '');
  const area = (f, a, b) => { if (!(b > a)) return 0; const n = 600, h = (b - a) * RAD / n; let s = 0; for (let i = 0; i <= n; i++) { const r = f(a * RAD + i * h); s += r * r * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2); } return s * h / 6; };
  const rejilla = (K, O, S, rmax) => {
    let h = '';
    for (let k = 1; k <= rmax; k++) h += K.arc(O[0], O[1], k * S, 0, 360, 'ls');
    for (let g = 0; g < 180; g += 30) { const [x1, y1] = pt(O, S, rmax, g), [x2, y2] = pt(O, S, -rmax, g); h += K.l(x1, y1, x2, y2, g % 90 ? 'ls' : 'lm'); }
    return h;
  };

  // 1 · sectores, no rectángulos: r = 2 + cos θ
  const O1 = [170, 124], S1 = 34, f1 = t => 2 + Math.cos(t);
  const sectores = (v, K) => {
    const n = Math.round(v.n);
    let h = rejilla(K, O1, S1, 3);
    if (n >= 1) {
      const d = 360 / n; let s = 0;
      for (let i = 0; i < n; i++) { const r = f1((i + 0.5) * d * RAD); s += 0.5 * r * r * d * RAD; h += K.sec(O1[0], O1[1], r * S1, i * d, (i + 1) * d, i === 0 && v.uno > 0.5 ? 'fo' : 'fa') + K.l(O1[0], O1[1], ...pt(O1, S1, r, i * d), 'lm'); }
      h += K.t(8, 16, `${n} sectores`, 's ta', 'start') + K.t(332, 16, `Σ ½ r² Δθ ≈ ${nm(s)}`, 's ta', 'end');
    }
    h += K.f(v.lleno, barre(K, O1, S1, f1, 0, 360, 'fa') + K.t(332, 16, 'área = 9π/2 ≈ 14.14', 's to', 'end'));
    h += traza(K, O1, S1, f1, 0, 360) + K.c(O1[0], O1[1], 4, 'fk') + K.t(O1[0] - 6, O1[1] + 16, 'polo', 's tm', 'end');
    if (v.uno > 0.5 && n >= 4) { const d = 360 / n, r = f1(d / 2 * RAD), [ax, ay] = pt(O1, S1, r + 0.35, d / 2); h += K.t(ax, ay + 4, 'Δθ', 's to', 'start') + K.t(...pt(O1, S1, r / 2, -10), 'r', 's to'); }
    return h;
  };
  const O1h = [170, 118], S1h = 40;

  // 2 · una hoja y una sola vuelta: r = 2 sen 3θ
  const O2 = [170, 124], S2 = 45, f2 = t => 2 * Math.sin(3 * t);
  const rosa = (v, K) => {
    const b = v.b;
    let h = rejilla(K, O2, S2, 2) + traza(K, O2, S2, f2, 0, 180, 'lm d') + K.t(8, 16, 'r = 2 sen 3θ', 's ta', 'start');
    h += K.f(v.hoja, barre(K, O2, S2, f2, 0, 60, 'fa')) + K.f(v.todo, barre(K, O2, S2, f2, 0, 180, 'fa'));
    if (b > 180) h += barre(K, O2, S2, f2, 180, b, 'ff');
    h += traza(K, O2, S2, f2, 0, Math.min(b, 180)) + (b > 180 ? traza(K, O2, S2, f2, 180, b, 'lf gr') : '');
    return h + K.l(O2[0], O2[1], ...pt(O2, 100, 1, b), 'lm') + K.c(...pt(O2, S2, f2(b * RAD), b), 4, 'fk') + K.t(332, 16, `θ = ${Math.round(b)}°`, 's tm', 'end');
  };
  const O2h = [170, 140], S2h = 50, f2h = t => 2 * Math.sin(t);

  // 3 · entre dos curvas: círculo r = 3 sen θ y cardioide r = 1 + sen θ
  const O3 = [170, 172], S3 = 45, R3 = t => 3 * Math.sin(t), r3 = t => 1 + Math.sin(t);
  const dos = (v, K) => {
    let h = rejilla(K, O3, S3, 3) + K.f(v.fill, entre(K, O3, S3, R3, r3, 30, 150, 'fa'));
    if (v.tira > 0.01) h += K.f(v.tira, entre(K, O3, S3, R3, r3, 84, 96, 'fo') + K.t(O3[0] + 12, O3[1] - 2.6 * S3, 'R', 's to', 'start') + K.t(O3[0] + 12, O3[1] - 1.5 * S3, 'r', 's to', 'start'));
    h += traza(K, O3, S3, R3, 0, 180) + traza(K, O3, S3, r3, 0, 360, 'lg gr') + K.c(O3[0], O3[1], 4, 'fk');
    h += K.t(8, 16, 'afuera: r = 3 sen θ', 's ta', 'start') + K.t(8, 34, 'adentro: r = 1 + sen θ', 's tg', 'start');
    h += K.f(v.cut, [30, 150].map(g => K.l(O3[0], O3[1], ...pt(O3, S3, 1.5, g), 'lo') + K.c(...pt(O3, S3, 1.5, g), 4, 'fo')).join('') + K.t(332, 16, 'cortes: π/6 y 5π/6', 's to', 'end'));
    return h + K.f(v.mal, K.t(332, 34, '½(R − r)² ✗', 's tf', 'end'));
  };
  const O3h = [170, 182], S3h = 60, R3h = t => 2 * Math.sin(t);

  // 4 · la longitud: el triangulito de lados r Δθ y Δr; luego el círculo r = 2 sen θ
  const O4 = [150, 150], S4 = 40, O4c = [170, 206], S4c = 60;
  const largo = (v, K) => {
    if (v.c < 0.5) {
      const a = 50, b = 72, r1 = f1(a * RAD), r2 = f1(b * RAD), P1 = pt(O4, S4, r1, a), P2 = pt(O4, S4, r2, b), Q = pt(O4, S4, r1, b);
      let h = rejilla(K, O4, S4, 3) + traza(K, O4, S4, f1, 0, 360) + K.t(8, 16, 'r = 2 + cos θ', 's ta', 'start') + K.c(O4[0], O4[1], 4, 'fk');
      h += K.l(O4[0], O4[1], ...P1, 'lm d') + K.l(O4[0], O4[1], ...Q, 'lm d');
      return h + K.f(v.tri, K.arc(O4[0], O4[1], r1 * S4, a, b, 'lo gr') + K.l(...Q, ...P2, 'lf gr') + K.l(...P1, ...P2, 'la gr')
        + K.t(...pt(O4, S4, r1 + 0.45, (a + b) / 2), 'r Δθ', 's to') + K.t(Q[0] - 6, Q[1] - 2, 'Δr', 's tf', 'end') + K.t(P2[0] + 30, P2[1] + 34, 'Δs', 's ta'));
    }
    const f = t => 2 * Math.sin(t), L = 2 * v.b * RAD;
    return rejilla(K, O4c, S4c, 2) + traza(K, O4c, S4c, f, 0, 180, 'lm d') + traza(K, O4c, S4c, f, 0, v.b, 'lo gr') + K.c(O4c[0], O4c[1], 4, 'fk')
      + K.t(8, 16, 'r = 2 sen θ', 's ta', 'start') + K.t(332, 16, `L = ${nm(L)}`, 's to', 'end')
      + (v.b > 1 ? K.c(...pt(O4c, S4c, f(v.b * RAD), v.b), 5, 'fk') : '');
  };
  const O4h = [60, 110], S4h = 30;

  // Problema: el micrófono cardioide r = 2 + 2 cos θ
  const O5 = [130, 112], S5 = 24, f5 = t => 2 + 2 * Math.cos(t);

  xpLec('int-24', [
    ['Sectores, no rectángulos',
      xpMira('dibujo', 'En polares el área se barre con **sectores**, como rebanadas de pizza.', { dib: sectores, v: { n: 0, uno: 0, lleno: 0 }, alto: 236 }, [
        ['En polares la curva se mide desde el polo con un radio que gira, como r = 2 + cos θ.', {}],
        ['No sirven rectángulos parados en un eje: cortamos en rebanadas, sectores. Con 6 ya se parece.', { n: 6 }, '$A \\approx \\sum \\tfrac12 r_i^2\\,\\Delta\\theta$'],
        ['Un sector de radio r y ángulo Δθ es casi un triángulo de base rΔθ y altura r: ½ r² Δθ.', { uno: 1 }, '$\\tfrac12 \\cdot r \\cdot r\\,\\Delta\\theta = \\tfrac12 r^2\\,\\Delta\\theta$'],
        ['Con 24 sectores casi no sobra ni falta nada: la suma se acerca a 14.14.', { n: 24, uno: 0 }],
        ['En el límite la suma es una integral. El ½ viene del sector: sin él, el área saldría doble.', { n: 0, lleno: 1 }, '$A = \\tfrac12\\int_0^{2\\pi} (2 + \\cos\\theta)^2\\,d\\theta = \\tfrac{9\\pi}{2}$'],
      ], 'En polares el área se suma con sectores de área $\\tfrac12 r^2\\,\\Delta\\theta$: $A = \\tfrac12\\int_\\alpha^\\beta r^2\\,d\\theta$.'),
      xpHaz('dibujo', 'En el círculo $r = 2$, arrastra el borde del sector hasta que su área sea $\\pi$.', {
        dib: (v, K) => rejilla(K, O1h, S1h, 2) + K.sec(O1h[0], O1h[1], 2 * S1h, 0, v.g, 'fa') + K.arc(O1h[0], O1h[1], 2 * S1h, 0, 360, 'la gr')
          + K.l(O1h[0], O1h[1], ...pt(O1h, S1h, 2, 0), 'la gr') + K.l(O1h[0], O1h[1], ...pt(O1h, S1h, 2, v.g), 'la gr') + K.t(8, 16, 'meta: área = π', 's ta', 'start'),
        v: { g: 30 }, metas: { g: 90 }, alto: 220,
        manijas: [{ k: 'g', min: 15, max: 345, paso: 15, en: v => pt(O1h, S1h, 2, v.g), de: (x, y) => grados(O1h, x, y, 7.5) }],
        lee: v => `$A = \\tfrac12 \\cdot 2^2 \\cdot ${gTex(v.g)} = ${piTex(4 * v.g, 360)}$`,
        dice: v => (v.g === 90 ? 'Justo: ½ · 4 · π/2 = π.' : v.g === 45 ? 'Con π/4 el área es π/2: sin el ½ habrías creído que ya era π.' : `Con ${gTxt(v.g)} el área es ${piTxt(4 * v.g, 360)}; la meta es π.`) },
        'Con $r = 2$, $\\tfrac12 \\cdot 4 \\cdot \\theta = \\pi$ da $\\theta = \\tfrac{\\pi}{2}$: un cuarto del círculo.')],
    ['Una hoja y una sola vuelta',
      xpMira('dibujo', 'Antes de integrar: ¿entre qué ángulos se dibuja lo que quieres medir, **una sola vez**?', { dib: rosa, v: { b: 0, hoja: 0, todo: 0 }, alto: 236 }, [
        ['En la rosa r = 2 sen 3θ el radio sale del polo, crece y vuelve: la primera hoja.', { b: 60 }],
        ['Una hoja va de un cero de r al siguiente: aquí, de θ = 0 a θ = π/3.', { hoja: 1 }, '$A_{\\text{hoja}} = \\tfrac12\\int_0^{\\pi/3} 4\\operatorname{sen}^2 3\\theta\\,d\\theta = \\tfrac{\\pi}{3}$'],
        ['Entre π/3 y 2π/3 r es negativo: el punto sale al lado contrario y dibuja la hoja de abajo.', { b: 120, hoja: 0 }],
        ['En θ = π ya están las tres hojas: la rosa entera mide π, tres veces π/3.', { b: 180, todo: 1 }, '$\\tfrac12\\int_0^{\\pi} 4\\operatorname{sen}^2 3\\theta\\,d\\theta = \\pi$'],
        ['Si θ sigue hasta 2π, la curva pasa otra vez por encima y la integral cuenta cada hoja dos veces.', { b: 360 }, '$\\tfrac12\\int_0^{2\\pi} r^2\\,d\\theta = 2\\pi$, el doble'],
      ], 'Una hoja va de un cero de $r$ al siguiente; la curva entera se integra en el intervalo donde se traza una sola vez.'),
      xpHaz('dibujo', 'Arrastra $\\beta$ para que $\\tfrac12\\int_0^{\\beta} r^2\\,d\\theta$ cubra el círculo $r = 2\\operatorname{sen}\\theta$ **una sola vez**.', {
        dib: (v, K) => rejilla(K, O2h, S2h, 2) + traza(K, O2h, S2h, f2h, 0, 180, 'lm d') + barre(K, O2h, S2h, f2h, 0, Math.min(v.b, 180), 'fa')
          + (v.b > 180 ? barre(K, O2h, S2h, f2h, 180, v.b, 'ff') : '') + traza(K, O2h, S2h, f2h, 0, v.b) + K.l(O2h[0], O2h[1], ...pt(O2h, 80, 1, v.b), 'lm')
          + K.t(8, 16, 'r = 2 sen θ', 's ta', 'start'),
        v: { b: 45 }, metas: { b: 180 }, alto: 236,
        manijas: [{ k: 'b', min: 15, max: 360, paso: 15, en: v => pt(O2h, 80, 1, v.b), de: (x, y) => grados(O2h, x, y, 7.5) }],
        lee: v => `$\\tfrac12\\int_0^{${gTex(v.b)}} 4\\operatorname{sen}^2\\theta\\,d\\theta \\approx ${tx(area(f2h, 0, v.b))}$`,
        dice: v => (v.b === 180 ? 'Justo: de 0 a π el círculo se traza una vez y su área es π.' : v.b < 180 ? 'Todavía falta un pedazo del círculo por barrer.' : 'Te pasaste de π: el círculo se vuelve a trazar y esa parte se cuenta dos veces.') },
        'El círculo $r = 2\\operatorname{sen}\\theta$ se cierra en $\\theta = \\pi$, y su área es $\\pi$.')],
    ['Entre dos curvas',
      xpMira('dibujo', 'Para el área entre dos curvas polares: **cortes** primero, luego sector grande menos sector chico.', { dib: dos, v: { cut: 0, fill: 0, tira: 0, mal: 0 }, alto: 226 }, [
        ['Buscamos la parte del círculo r = 3 sen θ fuera de la cardioide r = 1 + sen θ.', {}],
        ['Primero los cortes: se igualan los radios y salen θ = π/6 y θ = 5π/6.', { cut: 1 }, '$3\\operatorname{sen}\\theta = 1 + \\operatorname{sen}\\theta \\Rightarrow \\operatorname{sen}\\theta = \\tfrac12$'],
        ['Cada rebanada delgada va del radio de adentro, r, al de afuera, R: es un sector grande menos uno chico.', { tira: 1 }],
        ['Por eso se restan los cuadrados: ½(R² − r²)Δθ. Elevar la resta, ½(R − r)², da otra cosa.', { mal: 1 }, '$A = \\tfrac12\\int_{\\pi/6}^{5\\pi/6} (R^2 - r^2)\\,d\\theta$'],
        ['Aquí la zona mide justo π. El polo también es común a las dos curvas, pero la ecuación no lo encuentra.', { fill: 1, tira: 0, mal: 0 }, '$\\tfrac12\\int_{\\pi/6}^{5\\pi/6} \\left(9\\operatorname{sen}^2\\theta - (1 + \\operatorname{sen}\\theta)^2\\right) d\\theta = \\pi$'],
      ], 'Entre dos curvas polares: los límites son los cortes y $A = \\tfrac12\\int_\\alpha^\\beta (R^2 - r^2)\\,d\\theta$.'),
      xpHaz('dibujo', 'Arrastra el rayo hasta donde se cortan $r = 2\\operatorname{sen}\\theta$ y $r = 1$ en el **primer cuadrante**.', {
        dib: (v, K) => rejilla(K, O3h, S3h, 1) + traza(K, O3h, S3h, R3h, 0, 180) + K.arc(O3h[0], O3h[1], S3h, 0, 360, 'lg gr') + K.l(O3h[0], O3h[1], ...pt(O3h, 140, 1, v.g), 'lf')
          + K.t(8, 16, 'r = 2 sen θ', 's ta', 'start') + K.t(8, 34, 'r = 1', 's tg', 'start'),
        v: { g: 120 }, metas: { g: 30 }, alto: 250,
        manijas: [{ k: 'g', min: 15, max: 165, paso: 15, en: v => pt(O3h, 140, 1, v.g), de: (x, y) => grados(O3h, x, y, -82) }],
        lee: v => `$\\theta = ${gTex(v.g)}$: $2\\operatorname{sen}\\theta = ${tx(R3h(v.g * RAD))}$`,
        dice: v => (v.g === 30 ? 'Eso: 2 sen θ = 1 da sen θ = ½, θ = π/6.' : v.g === 150 ? 'Ese también es un corte, pero en el segundo cuadrante.' : `En ${gTxt(v.g)} el círculo da r = ${nm(R3h(v.g * RAD))}, no 1.`) },
        'Se igualan los radios: $2\\operatorname{sen}\\theta = 1$ da $\\theta = \\tfrac{\\pi}{6}$ en el primer cuadrante.')],
    ['La longitud de la curva',
      xpMira('dibujo', 'Para medir el **largo** de una curva polar, mira un trocito con lupa.', { dib: largo, v: { tri: 0, c: 0, b: 0 }, alto: 236 }, [
        ['Partimos la curva en trocitos. En cada uno el punto gira un poco y se aleja o acerca del polo.', { tri: 1 }],
        ['Al girar Δθ avanza r·Δθ de lado; al cambiar el radio avanza Δr. Los dos tramos forman casi un ángulo recto.', {}, '$\\Delta s \\approx \\sqrt{(r\\,\\Delta\\theta)^2 + (\\Delta r)^2}$'],
        ['Se saca Δθ de la raíz y en el límite sale la fórmula. Aquí no va el ½ de los sectores.', {}, '$L = \\int_\\alpha^\\beta \\sqrt{r^2 + (r\')^2}\\,d\\theta$'],
        ['Ejemplo: r = 2 sen θ. Bajo la raíz queda 4 sen²θ + 4 cos²θ, que es 4.', { tri: 0, c: 1 }, '$\\sqrt{r^2 + (r\')^2} = \\sqrt{4} = 2$'],
        ['De 0 a π el círculo se recorre una vez: L = 2π, su circunferencia. Hasta 2π saldría el doble.', { b: 180 }, '$L = \\int_0^{\\pi} 2\\,d\\theta = 2\\pi$'],
        ['La raíz nunca es negativa: si queda √(4 cos²θ), eso es 2|cos θ|, y se parte donde cambia de signo.', {}],
      ], 'La longitud en polares es $L = \\int_\\alpha^\\beta \\sqrt{r^2 + (r\')^2}\\,d\\theta$, recorriendo la curva una sola vez.'),
      xpHaz('dibujo', 'La curva $r = 4\\cos\\theta$ es un círculo. Elige con la regla su **longitud**, recorrido una sola vez.', {
        dib: (v, K) => traza(K, O4h, S4h, t => 4 * Math.cos(t), 0, 180) + K.l(O4h[0], O4h[1], O4h[0] + 130, O4h[1], 'lm') + K.c(O4h[0], O4h[1], 4, 'fk')
          + K.t(200, 60, 'r = 4 cos θ', 's ta', 'start') + K.t(200, 82, 'r′ = −4 sen θ', 's tm', 'start') + K.t(200, 120, `tu L = ${v.k === 1 ? '' : v.k}π`, 's ta', 'start'),
        v: { k: 1 }, metas: { k: 4 }, alto: 240,
        manijas: [{ k: 'k', min: 1, max: 8, paso: 1, et: 'L, en múltiplos de π' }],
        lee: v => `Tu valor: $L = ${v.k === 1 ? '' : v.k}\\pi$`,
        dice: v => (v.k === 4 ? 'Eso: la raíz vale 4 y θ va de 0 a π: L = 4π.' : v.k === 8 ? 'Eso es dar dos vueltas: el círculo r = 4 cos θ se cierra en θ = π.' : 'Bajo la raíz queda 16 cos²θ + 16 sen²θ = 16. ¿Entre qué ángulos se integra?') },
        '$\\sqrt{16\\cos^2\\theta + 16\\operatorname{sen}^2\\theta} = 4$ y el círculo se recorre con $\\theta \\in [0, \\pi]$: $L = 4\\pi$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un micrófono capta el sonido dentro de la cardioide $r = 2 + 2\\cos\\theta$ (en metros). ¿Cuánta área cubre? Elige el valor con la regla.', {
        dib: (v, K) => rejilla(K, O5, S5, 4) + barre(K, O5, S5, f5, 0, 360, 'fa') + traza(K, O5, S5, f5, 0, 360) + K.c(O5[0], O5[1], 5, 'fk')
          + K.t(O5[0] - 8, O5[1] + 18, 'micrófono', 's tm', 'end') + K.t(332, 40, 'r = 2 + 2cos θ', 's ta', 'end') + K.t(332, 62, `tu área: ${v.k}π m²`, 's ta', 'end'),
        v: { k: 1 }, metas: { k: 6 }, alto: 240,
        manijas: [{ k: 'k', min: 1, max: 12, paso: 1, et: 'área, en múltiplos de π (m²)' }],
        lee: v => `Tu valor: $A = ${v.k === 1 ? '' : v.k}\\pi$ m²`,
        dice: v => (v.k === 6 ? 'Eso: ½∫(2 + 2cos θ)² dθ de 0 a 2π da 6π m².' : v.k === 12 ? 'Ese valor olvida el ½ del sector: es el doble.' : v.k === 3 ? 'Esa es solo la mitad de arriba, de 0 a π.' : 'Desarrolla (2 + 2cos θ)² y usa cos²θ = (1 + cos 2θ)/2.') },
        '$\\tfrac12\\int_0^{2\\pi} (4 + 8\\cos\\theta + 4\\cos^2\\theta)\\,d\\theta = \\tfrac12(8\\pi + 0 + 4\\pi) = 6\\pi$ m².')],
  ], 'En polares el área es $\\tfrac12\\int r^2\\,d\\theta$ ; entre curvas se restan cuadrados; el largo es $\\int\\sqrt{r^2 + r\'^2}\\,d\\theta$.');
}
