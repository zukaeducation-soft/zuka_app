// Álgebra Lineal · explicación de lin-31 «Sistemas dinámicos y estado estable» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: aplicar una matriz muchas veces es multiplicar cada parte propia por λᵏ. Los ejemplos no son los de los
// ejercicios.
{
  const sg = n => String(n).replace(/-/g, '−');
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO' }, TXT = { la: 'ta', lg: 'tg', lf: 'tf', lo: 'to' };
  const fl = (K, x1, y1, x2, y2, cls, et = '') => {
    const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a), b = cls.split(' ')[0];
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[b] || 'fAi')
      + (et ? K.t(x2 + 12 * Math.cos(a) - 9 * Math.sin(a), y2 + 12 * Math.sin(a) + 9 * Math.cos(a) + 4, et, `s ${TXT[b] || 'ta'}`) : '');
  };
  const flP = (K, P, a, b, cls, et) => fl(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et);
  const mat = (K, x, y, M, w = 26, h = 20, et = '') => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (x0, s) => K.pl([[x0 + 6 * s, y], [x0, y], [x0, y + H], [x0 + 6 * s, y + H]], 'lk-cb');
    return (et ? K.t(x - 6, y + H / 2 + 5, et, 'tm', 'end') : '') + c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e))).join('')).join('');
  };
  // Anillo de direcciones: un punto por cada vector de la lista, en el ángulo de ese vector.
  const anillo = (K, cx, cy, R, vs, marca) => {
    const pt = w => { const a = Math.atan2(w[1], w[0]); return [cx + R * Math.cos(a), cy - R * Math.sin(a)]; };
    let h = K.c(cx, cy, R, 'lm');
    if (marca) h += [marca, marca.map(c => -c)].map(w => { const a = Math.atan2(w[1], w[0]); return K.l(cx + (R - 8) * Math.cos(a), cy - (R - 8) * Math.sin(a), cx + (R + 8) * Math.cos(a), cy - (R + 8) * Math.sin(a), 'lo gr'); }).join('');
    return h + vs.map((w, i) => K.c(...pt(w), i === vs.length - 1 ? 5 : 3, i === vs.length - 1 ? 'fA' : 'fO')).join('');
  };

  // 1 · aplicar una y otra vez: x₀ = (2, 0) = (1, 1) + (1, −1), con λ = 2 para (1, 1) y λ = 1 para (1, −1)
  const P1 = pl({ x0: -1, x1: 10, y0: -2, y1: 8 }, 34, 182, 17);
  const xk = k => [2 ** k + 1, 2 ** k - 1];
  const itera = (v, K) => {
    let h = rej(K, P1) + K.f(v.d, K.l(P1.X(-1), P1.Y(-1), P1.X(8), P1.Y(8), 'lo d'));
    const n = Math.floor(v.k + 1e-9);
    for (let j = 0; j <= n; j++) { const q = xk(j); h += K.c(P1.X(q[0]), P1.Y(q[1]), 4, 'fO') + K.t(P1.X(q[0]) + 6, P1.Y(q[1]) + 14, `x${'₀₁₂₃'[j]}`, 's to', 'start'); }
    const q = xk(v.k);
    h += flP(K, P1, [0, 0], q, 'la gr', '');
    h += K.t(330, 22, `x = 2ᵏ(1, 1) + (1, −1)`, 's tm', 'end') + K.t(330, 42, `k = ${sg(r1(v.k))}: (${sg(r1(q[0]))}, ${sg(r1(q[1]))})`, 's ta', 'end');
    const vs = []; for (let j = 0; j <= n; j++) vs.push(xk(j));
    return h + K.t(282, 190, 'direcciones', 's tm') + anillo(K, 282, 128, 36, vs, v.d ? [1, 1] : null);
  };

  // 2 · la dirección que manda: λ₁ = 2 con (1, 1), λ₂ = 1/2 con (1, −1)
  const P2 = pl({ x0: -6, x1: 6, y0: -5, y1: 5 }, 120, 106, 18);
  const manda = (v, K) => {
    const a = 2 ** v.k, b = 0.5 ** v.k, w = [a + b, a - b], n = Math.hypot(...w), u = [4 * w[0] / n, 4 * w[1] / n];
    let h = rej(K, P2) + K.l(P2.X(-5), P2.Y(-5), P2.X(5), P2.Y(5), 'lo d') + K.l(P2.X(-5), P2.Y(5), P2.X(5), P2.Y(-5), 'lg d');
    h += flP(K, P2, [0, 0], u, 'la gr', 'xₖ');
    h += K.t(330, 22, `parte de (1, 1): ×${sg(r1(a))}`, 's to', 'end') + K.t(330, 42, `parte de (1, −1): ×${sg(r2(b))}`, 's tg', 'end');
    const ang = Math.round(Math.atan2(w[1], w[0]) * 180 / Math.PI);
    return h + K.t(330, 62, `ángulo ${sg(ang)}°`, 's ta', 'end') + K.f(v.z, K.t(330, 196, 'gana el λ de mayor tamaño', 's to', 'end'));
  };

  // 3 · Markov: 300 personas, P = [[0.9, 0.2], [0.1, 0.8]], estable (200, 100)
  const P3 = [[0.9, 0.2], [0.1, 0.8]];
  const reparte = k => { let x = [300, 0]; for (let j = 0; j < Math.floor(k); j++) x = [P3[0][0] * x[0] + P3[0][1] * x[1], P3[1][0] * x[0] + P3[1][1] * x[1]]; return x; };
  const markov = (v, K) => {
    const x = reparte(v.k), Y = 176, H = 130, al = n => H * n / 300;
    let h = K.l(20, Y, 330, Y, 'lm') + mat(K, 30, 8, [['0.9', '0.2'], ['0.1', '0.8']], 34, 18, '');
    h += K.r(170 - 30, Y - al(x[0]), 60, al(x[0]), 'fa', 3) + K.r(270 - 30, Y - al(x[1]), 60, al(x[1]), 'fg', 3);
    h += K.t(170, Y + 18, 'río', 's tm') + K.t(270, Y + 18, 'valle', 's tm');
    h += K.t(170, Y - al(x[0]) - 8, sg(Math.round(x[0])), 's ta') + K.t(270, Y - al(x[1]) - 8, sg(Math.round(x[1])), 's tg');
    h += K.t(70, 98, `año ${Math.floor(v.k)}`, 's tm');
    return h + K.f(v.z, K.l(130, Y - al(200), 210, Y - al(200), 'lo d') + K.l(230, Y - al(100), 310, Y - al(100), 'lo d') + K.t(70, 120, 'Pq = q', 's to'));
  };
  const estable = (v, K) => {
    const s = v.s, r = 500 - s, Y = 168, H = 120, al = n => H * n / 500, sale = 0.4 * s, entra = 0.1 * r;
    let h = K.l(20, Y, 330, Y, 'lm') + K.r(50, Y - al(s), 64, al(s), 'fa', 3) + K.r(226, Y - al(r), 64, al(r), 'fg', 3);
    h += K.t(82, Y + 18, 'uno', 's tm') + K.t(258, Y + 18, 'dos', 's tm') + K.t(82, Y - al(s) - 8, sg(s), 's ta') + K.t(258, Y - al(r) - 8, sg(r), 's tg');
    h += fl(K, 128, 40, 212, 40, 'la', '') + K.t(170, 30, `salen ${sg(r1(sale))}`, 's ta') + fl(K, 212, 70, 128, 70, 'lg', '') + K.t(170, 90, `entran ${sg(r1(entra))}`, 's tg');
    return h;
  };

  // 4 · poblaciones por edades: L = [[0.4, f], [0.6, 0]]; con f = 1, λ = 1
  const edades = (v, K) => {
    const L = [[0.4, v.f], [0.6, 0]], Y = 176, H = 120;
    let x = [20, 0], h = K.l(110, Y, 330, Y, 'lm') + mat(K, 24, 8, [['0.4', sg(r1(v.f))], ['0.6', '0']], 30, 20, '');
    const l = (0.4 + Math.sqrt(0.16 + 2.4 * v.f)) / 2;
    for (let k = 0; k < 8; k++) {
      const X = 126 + k * 27, t = x[0] + x[1], a = Math.min(H, H * x[0] / 80), b = Math.min(H - a, H * x[1] / 80);
      h += K.r(X - 9, Y - a, 18, a, 'fa', 2) + K.r(X - 9, Y - a - b, 18, b, 'fg', 2) + K.t(X, Y + 16, String(k), 's tm');
      if (H * t / 80 > H) h += K.t(X, Y - H - 6, '↑', 's tf');
      x = [L[0][0] * x[0] + L[0][1] * x[1], L[1][0] * x[0]];
    }
    h += K.r(24, 90, 10, 10, 'fa', 2) + K.t(38, 99, 'jóvenes', 's ta', 'start') + K.r(24, 108, 10, 10, 'fg', 2) + K.t(38, 117, 'adultos', 's tg', 'start');
    return h + K.f(v.z, K.t(70, 150, `λ ≈ ${sg(r2(l))}`, `s ${Math.abs(l - 1) < 0.01 ? 'to' : 'tf'}`));
  };

  // 5 · tiempo continuo: x' = diag(−1, 1/2)x
  const P5 = pl({ x0: -6, x1: 6, y0: -4, y1: 4 }, 170, 100, 22);
  const continuo = (v, K) => {
    let h = rej(K, P5) + K.l(P5.X(-6), P5.Y(0), P5.X(6), P5.Y(0), 'lg gr') + K.l(P5.X(0), P5.Y(-4), P5.X(0), P5.Y(4), 'lf gr');
    const pts = []; for (let t = 0; t <= v.t + 1e-9; t += 0.05) { const q = [5 * Math.exp(-t), 0.3 * Math.exp(0.5 * t)]; if (q[1] > 4) break; pts.push([P5.X(q[0]), P5.Y(q[1])]); }
    if (pts.length > 1) h += K.pl(pts, 'la gr');
    const q = [5 * Math.exp(-v.t), Math.min(4, 0.3 * Math.exp(0.5 * v.t))];
    h += K.c(P5.X(q[0]), P5.Y(q[1]), 6, 'fA') + K.t(330, 22, `t = ${sg(r1(v.t))}`, 's tm', 'end');
    h += K.t(P5.X(5.8), P5.Y(0) + 16, 'λ = −1: se apaga', 's tg', 'end') + K.t(P5.X(0) + 8, P5.Y(3.6), 'λ = 1/2: crece', 's tf', 'start');
    return h + K.f(v.z, K.t(20, 22, 'x(t) = c₁e^(−t)e₁ + c₂e^(t/2)e₂', 's ta', 'start'));
  };

  // Problema: una plaga con L = [[0, 6], [s, 0]]
  const plaga = (v, K) => {
    const s = v.s / 100, l = Math.sqrt(6 * s), Y = 176, H = 120;
    let x = [40, 0], h = K.l(20, Y, 330, Y, 'lm') + mat(K, 24, 8, [['0', '6'], [sg(r2(s)), '0']], 34, 20, '');
    for (let k = 0; k < 9; k++) {
      const X = 40 + k * 34, t = x[0] + x[1], a = Math.min(H, H * t / 80);
      h += K.r(X - 11, Y - a, 22, a, k % 2 ? 'fg' : 'fa', 2) + K.t(X, Y + 16, String(k), 's tm');
      if (H * t / 80 > H) h += K.t(X, Y - H - 6, '↑', 's tf');
      x = [6 * x[1], s * x[0]];
    }
    return h + K.t(330, 22, `λ = √(6s) ≈ ${sg(r2(l))}`, `s ${l < 1 ? 'to' : 'tf'}`, 'end') + K.t(330, 42, l < 1 ? 'la plaga se apaga' : 'la plaga sigue', `s ${l < 1 ? 'to' : 'tf'}`, 'end');
  };

  xpLec('lin-31', [
    ['Aplicar una y otra vez',
      xpMira('dibujo', 'Un sistema dinámico aplica la misma matriz paso tras paso: $\\mathbf{x}_{k+1} = A\\mathbf{x}_k$.', { dib: itera, v: { k: 0, d: 0 }, alto: 222 }, [
        ['Partimos de x₀ = (2, 0), que es (1, 1) + (1, −1): dos vectores propios de A.', {}],
        ['A duplica la parte de (1, 1) y deja igual la de (1, −1).', { k: 1 }, '$\\mathbf{x}_1 = 2(1, 1) + (1, -1) = (3, 1)$'],
        ['Cada paso vuelve a duplicar la primera parte: x₂ = 4(1, 1) + (1, −1).', { k: 2 }],
        ['En general xₖ = 2ᵏ(1, 1) + (1, −1): una fórmula, sin multiplicar matrices.', { k: 3 }, '$\\mathbf{x}_k = 2^k(1, 1) + (1, -1)$'],
        ['Mira el anillo: los puntos se van juntando hacia la recta de (1, 1).', { d: 1 }],
      ], 'Si $\\mathbf{x}_0 = c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2$: $\\mathbf{x}_k = c_1\\lambda_1^k\\mathbf{v}_1 + c_2\\lambda_2^k\\mathbf{v}_2$.'),
      xpHaz('fichas', 'Con la misma $A$ ($\\lambda = 2$ para $(1, 1)$ y $\\lambda = 1$ para $(1, -1)$), $\\mathbf{x}_0 = (3, 1) = 2(1, 1) + (1, -1)$. Arrastra las coordenadas de $\\mathbf{x}_2$.', {
        slots: [{ x: 150, y: 40, w: 60, h: 38 }, { x: 240, y: 40, w: 60, h: 38 }],
        fichas: ['9', '7', '5', '12'], meta: ['9', '7'], alto: 76,
        fondo: K => K.t(100, 46, 'x₂ = (', 'ta', 'end') + K.t(195, 46, ',', 'ta') + K.t(276, 46, ')', 'ta', 'start') },
        '$\\mathbf{x}_2 = 2 \\cdot 2^2(1, 1) + (1, -1) = (8, 8) + (1, -1) = (9, 7)$.')],
    ['La dirección que manda',
      xpMira('dibujo', 'Cuando un valor propio es más grande que el otro, su parte termina mandando.', { dib: manda, v: { k: 0, z: 0 }, alto: 206 }, [
        ['Ahora λ = 2 para (1, 1) y λ = 1/2 para (1, −1). Empezamos con un poco de cada uno.', {}],
        ['En cada paso la parte de (1, 1) se duplica y la otra se parte por la mitad.', { k: 1 }],
        ['Después de cuatro pasos la parte de (1, −1) ya casi no se nota.', { k: 4 }],
        ['La flecha queda casi sobre la recta de (1, 1): el ángulo se acerca a 45°.', { k: 6 }],
        ['Se llama valor propio dominante: el de mayor tamaño gana la carrera.', { z: 1 }],
      ], 'El valor propio dominante manda: $A^k\\mathbf{x}_0$ gira hacia su vector propio; crece si es mayor que 1 y se apaga si es menor.'),
      xpHaz('fichas', '$A$ tiene $\\lambda_1 = 0.9$ con $\\mathbf{v}_1$ y $\\lambda_2 = 0.4$ con $\\mathbf{v}_2$. Si $\\mathbf{x}_0$ tiene algo de cada uno, ¿qué le pasa a $A^k\\mathbf{x}_0$?', {
        slots: [{ x: 250, y: 30, w: 96, h: 36 }, { x: 250, y: 78, w: 96, h: 36 }],
        fichas: ['se apaga', 'crece', 'v₁', 'v₂'], meta: ['se apaga', 'v₁'], alto: 100,
        fondo: K => K.t(190, 35, 'su tamaño', 's', 'end') + K.t(190, 83, 'se alinea con', 's', 'end') },
        'Los dos son menores que 1: se apaga. Y $0.4^k$ cae más rápido que $0.9^k$: lo que queda apunta hacia $\\mathbf{v}_1$.')],
    ['Cadenas de Markov',
      xpMira('dibujo', 'Si cada columna suma 1, la matriz solo reparte: nada se pierde ni se crea.', { dib: markov, v: { k: 0, z: 0 }, alto: 206 }, [
        ['300 aves en el río. Cada año 10 % del río va al valle y 20 % del valle vuelve.', {}],
        ['Después de un año: 270 en el río y 30 en el valle.', { k: 1 }],
        ['Año tras año el reparto cambia cada vez menos.', { k: 5 }],
        ['Se acerca a 200 y 100: ahí salen 20 del río y entran 20 del valle.', { k: 20 }],
        ['Ese reparto cumple Pq = q: es un vector propio de λ = 1, el estado estable.', { z: 1 }, '$P\\mathbf{q} = \\mathbf{q}$'],
      ], 'Una matriz de Markov siempre tiene $\\lambda = 1$; su vector propio con entradas que suman el total es el reparto estable.'),
      xpHaz('dibujo', '500 personas, dos barrios. Cada mes el 40 % de **uno** se muda a dos y el 10 % de **dos** a uno. ¿Cuántas en uno dejan el reparto quieto?', { dib: estable, v: { s: 300 }, metas: { s: 100 }, alto: 194,
        manijas: [{ k: 's', min: 0, max: 500, paso: 50, et: 'personas en uno' }],
        lee: v => `$0.4 \\cdot ${v.s} = ${r1(0.4 * v.s)}$ salen, $0.1 \\cdot ${500 - v.s} = ${r1(0.1 * (500 - v.s))}$ entran`,
        dice: v => (v.s === 100 ? 'Justo: salen 40 y entran 40.' : 0.4 * v.s > 0.1 * (500 - v.s) ? 'Salen más de los que entran: uno se vaciaría.' : 'Entran más de los que salen: uno se llenaría.') },
        '$0.4\\,s = 0.1\\,(500 - s)$ da $0.5\\,s = 50$ y $s = 100$: el reparto estable es $(100, 400)$.')],
    ['Poblaciones por edades',
      xpMira('dibujo', 'Una matriz por edades lleva una población de una generación a la siguiente.', { dib: edades, v: { f: 1.5, z: 0 }, alto: 206 }, [
        ['Arriba, las crías: cada joven deja 0.4 y cada adulto 1.5. Abajo, el 60 % de los jóvenes llega a adulto.', {}],
        ['Las barras crecen sin parar: el valor propio dominante es mayor que 1.', { z: 1 }],
        ['Si cada adulto deja solo 0.5 crías, el valor dominante baja de 1.', { f: 0.5 }],
        ['Con λ menor que 1 la población se apaga, generación tras generación.', {}],
        ['Con 1 cría por adulto, λ = 1 y se mantiene: la proporción de edades es su vector propio.', { f: 1 }],
      ], 'La población crece, se apaga o se mantiene según su valor propio dominante sea mayor, menor o igual a 1.'),
      xpHaz('fichas', 'Una especie tiene $L = \\begin{bmatrix} 0 & 4 \\\\ s & 0 \\end{bmatrix}$: cada adulto deja 4 crías y una fracción $s$ de las crías llega a adulta. ¿Qué $s$ da $\\lambda = 1$?', {
        slots: [{ x: 230, y: 40, w: 70, h: 38 }],
        fichas: ['1/4', '1/2', '4', '1/16'], meta: ['1/4'], alto: 76,
        fondo: K => K.t(180, 46, 's =', 'ta', 'end') },
        'Su polinomio es $\\lambda^2 - 4s = 0$, así $\\lambda = \\sqrt{4s}$. Para $\\lambda = 1$: $4s = 1$ y $s = \\tfrac{1}{4}$.')],
    ['Tiempo continuo',
      xpMira('dibujo', "Si el cambio es continuo, $\\mathbf{x}' = A\\mathbf{x}$, cada parte propia cambia como $e^{\\lambda t}$.", { dib: continuo, v: { t: 0, z: 0 }, alto: 200 }, [
        ['Con A diagonal, λ = −1 en el eje horizontal y λ = 1/2 en el vertical.', {}],
        ['La parte horizontal se encoge como e^(−t): el punto se acerca al eje vertical.', { t: 1.5 }],
        ['La parte vertical crece como e^(t/2): aunque empezó pequeña, termina mandando.', { t: 4 }],
        ['La solución junta las dos partes, cada una con su propia exponencial.', { z: 1 }, "$\\mathbf{x}(t) = c_1e^{-t}\\mathbf{e}_1 + c_2e^{t/2}\\mathbf{e}_2$"],
        ['Con λ negativo la parte se apaga; con λ positivo se escapa.', {}],
      ], "En $\\mathbf{x}' = A\\mathbf{x}$ cada parte propia vale $c\\,e^{\\lambda t}$: se apaga con $\\lambda < 0$ y se escapa con $\\lambda > 0$."),
      xpHaz('fichas', "En $\\mathbf{x}' = A\\mathbf{x}$ los valores propios de $A$ son $-3$ y $-1$. ¿Qué le pasa a toda trayectoria?", {
        slots: [{ x: 240, y: 40, w: 110, h: 38 }],
        fichas: ['llega a 0', 'se escapa', 'da vueltas'], meta: ['llega a 0'], alto: 76,
        fondo: K => K.t(160, 46, 'la trayectoria', 's', 'end') },
        'Las dos partes valen $c_1e^{-3t}$ y $c_2e^{-t}$: las dos se apagan, así que toda trayectoria llega al origen.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una plaga: cada adulto deja 6 larvas y solo la fracción $s$ de larvas llega a adulta. Con $\\lambda = \\sqrt{6s}$, desliza el **mayor** $s$, de 5 en 5 %, que apaga la plaga.', { dib: plaga, v: { s: 50 }, metas: { s: 15 }, alto: 206,
        manijas: [{ k: 's', min: 5, max: 50, paso: 5, et: 's en %' }],
        lee: v => `$\\lambda = \\sqrt{6 \\cdot ${r2(v.s / 100)}} \\approx ${r2(Math.sqrt(6 * v.s / 100))}$`,
        dice: v => (v.s === 15 ? 'Justo: con 15 % se apaga y con 20 % ya no.' : Math.sqrt(6 * v.s / 100) >= 1 ? 'Con ese s la plaga no se apaga: λ es 1 o más.' : 'Se apaga, pero hay un s más grande que también la apaga.') },
        '$\\sqrt{6s} < 1$ pide $s < \\tfrac{1}{6} \\approx 16.7\\,\\%$. De 5 en 5 %, el mayor es 15 %: $\\lambda \\approx 0.95$.')],
  ], 'Un sistema dinámico se entiende con sus valores propios: el dominante dice hacia dónde va y si crece, se apaga o se mantiene.');
}
