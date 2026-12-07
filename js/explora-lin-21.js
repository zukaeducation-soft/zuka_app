// Álgebra Lineal · explicación de lin-21 «Base y dimensión» (spec 2026-12-07-curso-algebra-lineal). Intuición primero: una base es
// un juego de flechas que llega a todo y sin sobrantes (su rejilla cubre el plano); todas las bases tienen el mismo tamaño, la
// dimensión. Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  const n2 = x => Math.round(x * 100) / 100;
  const ancho = s => { let w = 0; for (const ch of String(s)) w += /[0-9−\-+=]/.test(ch) ? 7.4 : /[a-zλ]/.test(ch) ? 6.6 : ch === '/' ? 4.6 : 7; return w; };
  function mat(K, x, y, M, o = {}) {
    const w = o.w || Math.max(24, ...M.flat().map(s => ancho(sg(s)) + 12)), h = o.h || 22, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
    let s = '';
    for (let j = 0; j < n; j++) { const c = o.col?.(j); if (c) s += K.r(x + 7 + j * w, y + 2, w, H - 4, c, 4); }
    s += K.pl([[x + 6, y], [x, y], [x, y + H], [x + 6, y + H]], 'lk-cb') + K.pl([[x + W - 6, y], [x + W, y], [x + W, y + H], [x + W - 6, y + H]], 'lk-cb');
    M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), o.cls?.(i, j) || ''); }));
    return s;
  }
  const plano = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  function rejilla(K, P) {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  }
  const RELLENO = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  function flecha(K, x1, y1, x2, y2, cls = 'la', et = '', lado = 1) {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELLENO[c]) || 'la';
    let h = K.l(x1, y1, bx, by, `${cls} gv`) + `<polygon class="xf ${RELLENO[base]}" points="${n2(x2)},${n2(y2)} ${n2(bx - s * Math.sin(a))},${n2(by + s * Math.cos(a))} ${n2(bx + s * Math.sin(a))},${n2(by - s * Math.cos(a))}"/>`;
    if (et) h += K.t(x2 + 12 * Math.cos(a) - lado * 10 * Math.sin(a), y2 + 12 * Math.sin(a) + lado * 10 * Math.cos(a) + 4, et, { lg: 'tg', lf: 'tf', lo: 'to', lm: 'tm' }[base] || 'ta');
    return h;
  }
  const fP = (K, P, a, b, cls, et, lado) => flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, lado);
  // Recta p0 + t·d recortada al cuadro; la rejilla oblicua de {b1, b2}.
  function corta(P, p0, d) {
    let a = -1e9, b = 1e9;
    for (const [i, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) {
      if (Math.abs(d[i]) < 1e-12) { if (p0[i] < lo - 1e-9 || p0[i] > hi + 1e-9) return null; continue; }
      const ta = (lo - p0[i]) / d[i], tb = (hi - p0[i]) / d[i];
      a = Math.max(a, Math.min(ta, tb)); b = Math.min(b, Math.max(ta, tb));
    }
    return a > b ? null : [[p0[0] + a * d[0], p0[1] + a * d[1]], [p0[0] + b * d[0], p0[1] + b * d[1]]];
  }
  function oblicua(K, P, b1, b2, cls = 'la') {
    let h = '';
    const seg = (p0, d) => { const s = corta(P, p0, d); if (s) h += K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls); };
    for (let k = -12; k <= 12; k++) { if (b2[0] || b2[1]) seg([k * b1[0], k * b1[1]], b2); if (b1[0] || b1[1]) seg([k * b2[0], k * b2[1]], b1); }
    return `<g opacity="0.55">${h}</g>`;
  }
  // 3D en perspectiva ortográfica (como LK.p3).
  function p3({ cx = 170, cy = 130, u = 30, az = 35, el = 22 } = {}) {
    const a = az * Math.PI / 180, e = el * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e);
    return { P: ([x, y, z]) => { const X = x * ca - y * sa, Y = x * sa + y * ca; return [cx + X * u, cy - (z * ce - Y * se) * u]; } };
  }
  const ejes3 = (K, C, L) => [[L, 0, 0, 'x'], [0, L, 0, 'y'], [0, 0, L, 'z']].map(([x, y, z, et]) => { const a = C.P([0, 0, 0]), b = C.P([x, y, z]); return K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(b[0] + (et === 'z' ? 0 : 8), b[1] + (et === 'z' ? -6 : 4), et, 's tm'); }).join('');
  const f3 = (K, C, b, cls, et) => { const p = C.P([0, 0, 0]), q = C.P(b); return flecha(K, p[0], p[1], q[0], q[1], cls, et); };
  const pl3 = (K, C, u, v, cls = 'fa', t = 1) => { const q = (s, r) => C.P([0, 1, 2].map(i => s * u[i] + r * v[i])); return K.p([q(-t, -t), q(t, -t), q(t, t), q(-t, t)], cls); };
  const det3 = ([a, b, c], [d, e, f], [g, h, i]) => a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);

  // 1 · qué es una base: la cuadrícula de siempre, otra rejilla girada y la que se aplasta
  const P1 = plano({ x0: -5, x1: 5, y0: -3, y1: 4 }, 170, 132, 24);
  const base = (v, K) => {
    let h = rejilla(K, P1);
    if (v.can > 0.5 && v.ob < 0.5) h += fP(K, P1, [0, 0], [1, 0], 'lg gr', 'e₁', -1) + fP(K, P1, [0, 0], [0, 1], 'lo gr', 'e₂');
    if (v.ob > 0.5 && v.plana < 0.5) h += oblicua(K, P1, [1, 1], [-1, 1]) + fP(K, P1, [0, 0], [1, 1], 'lg gr', 'b₁') + fP(K, P1, [0, 0], [-1, 1], 'lo gr', 'b₂', -1);
    if (v.plana > 0.5) h += oblicua(K, P1, [1, 1], [2, 2]) + fP(K, P1, [0, 0], [1, 1], 'lg gr', 'b₁') + fP(K, P1, [0, 0], [2, 2], 'lf gr', '') + K.t(332, 18, 'paralelas: la rejilla se aplasta', 's tf', 'end');
    if (v.pt > 0.5 && v.plana < 0.5) {
      if (v.ob < 0.5) h += K.pl([[P1.X(0), P1.Y(0)], [P1.X(3), P1.Y(0)], [P1.X(3), P1.Y(1)]], 'la gr d') + K.t(332, 18, '(3, 1) = 3e₁ + 1e₂', 's ta', 'end');
      if (v.ruta > 0.5) h += K.pl([[P1.X(0), P1.Y(0)], [P1.X(2), P1.Y(2)], [P1.X(3), P1.Y(1)]], 'lf gr d') + K.t(332, 18, '(3, 1) = 2b₁ − 1b₂', 's tf', 'end');
      h += K.c(P1.X(3), P1.Y(1), 5, 'fF');
    }
    return h;
  };
  // Práctica: b₁ = (1, 2) fijo y b₂ se arrastra hasta que b₁ + b₂ = (3, 1).
  const suma = (v, K) => {
    const b2 = [v.x, v.y], s = [1 + v.x, 2 + v.y];
    return rejilla(K, P1) + oblicua(K, P1, [1, 2], b2) + fP(K, P1, [0, 0], [1, 2], 'lg gr', 'b₁', -1) + fP(K, P1, [0, 0], b2, 'lo gr', '')
      + K.l(P1.X(1), P1.Y(2), P1.X(s[0]), P1.Y(s[1]), 'lo d') + K.c(P1.X(3), P1.Y(1), 6, 'fF') + K.t(P1.X(3) + 8, P1.Y(1) + 16, '(3, 1)', 's tf', 'start')
      + K.c(P1.X(s[0]), P1.Y(s[1]), 4, 'fA') + K.t(332, 18, `b₁ + b₂ = (${sg(s[0])}, ${sg(s[1])})`, 's ta', 'end');
  };

  // 2 · en ℝ³: tres flechas que no caben en un plano
  const U1 = [1, 1, 0], U2 = [0, 1, 1], C2 = p3({ cx: 130, cy: 138, u: 40, az: -20, el: 24 });
  const espacio = (v, K) => {
    let h = ejes3(K, C2, 2.2) + K.f(v.pl, pl3(K, C2, U1, U2, 'fa', 1.1)) + f3(K, C2, U1, 'lg gr', 'u₁') + f3(K, C2, U2, 'lo gr', 'u₂');
    if (v.t > 0.5 && v.mala < 0.5) h += f3(K, C2, [1, 0, 1], 'la gr', 'u₃') + K.t(332, 18, 'u₃ = (1, 0, 1) sale del plano', 's ta', 'end');
    if (v.mala > 0.5) h += f3(K, C2, [1, 2, 1], 'lf gr', 'u₁ + u₂') + K.t(332, 18, '(1, 2, 1) cae en el plano', 's tf', 'end');
    if (v.det > 0.5) h += mat(K, 236, 40, [[1, 0, v.mala > 0.5 ? 1 : 1], [1, 1, v.mala > 0.5 ? 2 : 0], [0, 1, 1]], { col: j => (j === 2 ? 'fh' : '') })
      + K.t(284, 136, `det = ${v.mala > 0.5 ? 0 : 2}`, v.mala > 0.5 ? 'tf' : 'to');
    return h;
  };
  const Ck = p3({ cx: 130, cy: 128, u: 40, az: -20, el: 24 });
  const tercero = (v, K) => {
    const w = [1, v.k, 1], d = det3([1, 0, 1], [1, 1, v.k], [0, 1, 1]);
    return ejes3(K, Ck, 2.2) + pl3(K, Ck, U1, U2, 'fa', 1.1) + f3(K, Ck, U1, 'lg gr', 'u₁') + f3(K, Ck, U2, 'lo gr', 'u₂') + f3(K, Ck, w, 'lf gr', 'w')
      + K.t(332, 18, `w = (1, ${sg(v.k)}, 1)`, 's tf', 'end') + K.t(332, 38, `det = ${sg(d)}`, `s ${d ? 'tm' : 'to'}`, 'end');
  };

  // 3 · dimensión: cada espacio con una base
  const FILAS = [['ℝ³', ['e₁', 'e₂', 'e₃']], ['P₂: grado ≤ 2', ['1', 'x', 'x²']], ['M₂ₓ₂', ['E₁₁', 'E₁₂', 'E₂₁', 'E₂₂']], ['x + y − z = 0', ['(−1, 1, 0)', '(1, 0, 1)']]];
  const dims = (v, K) => FILAS.map(([nom, bs], i) => {
    const y = 34 + i * 44; if (v.f < i + 1) return '';
    let x = 120, h = K.t(10, y + 5, nom, 's', 'start');
    for (const b of bs) { const w = Math.max(30, b.length * 7 + 12); h += K.r(x, y - 12, w, 24, 'fc', 7) + K.t(x + w / 2, y + 5, b, 's ta'); x += w + 6; }
    return h + K.t(332, y + 5, `dim ${bs.length}`, 'to', 'end');
  }).join('') + (v.f >= 5 ? K.t(170, 214, 'cada condición independiente quita una dirección', 's tm') : '');

  // 4 · recortar: de izquierda a derecha
  const P4 = plano({ x0: -2, x1: 5, y0: -1, y1: 4 }, 70, 160, 30);
  const WS = [[2, 1], [4, 2], [1, 3], [0, 1]], VA = ['se queda', 'sobra: 2w₁', 'se queda', 'sobra'];
  const recorta = (v, K) => {
    let h = rejilla(K, P4);
    WS.forEach((w, i) => {
      if (v.k < i + 1) return;
      const sob = VA[i].startsWith('sobra');
      h += fP(K, P4, [0, 0], w, sob ? 'lm d' : i ? 'lo gr' : 'lg gr', `w${'₁₂₃₄'[i]}`);
      h += K.t(332, 24 + i * 20, `w${'₁₂₃₄'[i]} = (${w.join(', ')}): ${VA[i]}`, `s ${sob ? 'tm' : 'to'}`, 'end');
    });
    if (v.k >= 5) h += K.t(332, 112, 'base: {w₁, w₃}, dimensión 2', 's ta', 'end');
    return h;
  };
  const VR = [[1, -2], [-2, 4], [3, 1], [1, 1]];
  const xr = i => 50 + i * 80;

  // Problema: el tercer comando de un dron
  const CD = p3({ cx: 120, cy: 130, u: 38, az: -20, el: 24 }), CANDS = [[1, 2, 1], [2, 1, -1], [0, 0, 1]];
  const dron = (v, K) => {
    const w = CANDS[v.k], d = det3([1, 0, w[0]], [1, 1, w[1]], [0, 1, w[2]]);
    let h = ejes3(K, CD, 2.2) + pl3(K, CD, U1, U2, 'fa', 1.1) + f3(K, CD, U1, 'lg gr', 'c₁') + f3(K, CD, U2, 'lo gr', 'c₂') + f3(K, CD, w, 'lf gr', 'c₃');
    CANDS.forEach((c, i) => { h += (i === v.k ? K.r(228, 30 + i * 26 - 15, 104, 22, 'fh', 5) : '') + K.t(236, 30 + i * 26, `${'abc'[i]}  (${c.map(sg).join(', ')})`, i === v.k ? 'tf' : 's', 'start'); });
    return h + K.t(280, 126, `det = ${sg(d)}`, 's tm');
  };

  xpLec('lin-21', [
    ['Qué es una base',
      xpMira('dibujo', 'Una base es un juego de flechas con el que se llega a **todo** el espacio, sin flechas de sobra.', { dib: base, v: { can: 0, pt: 0, ob: 0, ruta: 0, plana: 0 }, alto: 230 }, [
        ['La base más sencilla del plano: e₁ = (1, 0) y e₂ = (0, 1), la cuadrícula de siempre.', { can: 1 }],
        ['Al punto (3, 1) se llega con 3 pasos de e₁ y 1 de e₂, y de ninguna otra manera.', { pt: 1 }, '$(3, 1) = 3\\mathbf{e}_1 + 1\\mathbf{e}_2$'],
        ['Otra base: b₁ = (1, 1) y b₂ = (−1, 1). Su rejilla está girada, pero también cubre todo el plano.', { ob: 1 }],
        ['Al mismo punto se llega con 2 pasos de b₁ y −1 de b₂: otra base, otra receta, el mismo punto.', { ruta: 1 }, '$(3, 1) = 2(1, 1) - 1(-1, 1)$'],
        ['Si las dos flechas fueran paralelas, la rejilla se aplastaría en una recta y ya no llegaría a todo.', { plana: 1 }],
        ['Base = genera todo el espacio y sus vectores son independientes. Así cada punto tiene una sola receta.', { plana: 0, ob: 1, ruta: 1 }],
      ], 'Base: genera todo el espacio y sus vectores son independientes; cada punto se alcanza de una sola manera.'),
      xpHaz('dibujo', 'Con $\\mathbf{b}_1 = (1, 2)$, arrastra la punta de $\\mathbf{b}_2$ hasta que $\\mathbf{b}_1 + \\mathbf{b}_2 = (3, 1)$. Mira cómo cambia la rejilla.', { dib: suma, v: { x: -2, y: 1 }, metas: { x: 2, y: -1 }, alto: 230,
        manijas: [{ k: ['x', 'y'], min: [-5, -3], max: [4, 2], paso: 1, en: v => [P1.X(v.x), P1.Y(v.y)], de: (x, y) => [(x - P1.ox) / P1.u, (P1.oy - y) / P1.u] }],
        lee: v => `$\\mathbf{b}_1 + \\mathbf{b}_2 = (${1 + v.x}, ${2 + v.y})$`,
        dice: v => (v.x === 2 && v.y === -1 ? 'Listo: b₂ = (2, −1). La rejilla sigue cubriendo el plano: es una base.' : `La suma da (${sg(1 + v.x)}, ${sg(2 + v.y)}); debe dar (3, 1).`) },
        '$\\mathbf{b}_2 = (3, 1) - (1, 2) = (2, -1)$; con $\\det = 1(-1) - 2 \\cdot 2 = -5 \\neq 0$ sigue siendo base.')],
    ['En ℝ³: el determinante decide',
      xpMira('dibujo', 'En el espacio hacen falta **tres** flechas que no quepan en un mismo plano.', { dib: espacio, v: { pl: 0, t: 0, det: 0, mala: 0 }, alto: 236 }, [
        ['Dos flechas, u₁ = (1, 1, 0) y u₂ = (0, 1, 1), generan solo un plano que pasa por el origen.', { pl: 1 }],
        ['Una tercera, u₃ = (1, 0, 1), se sale de ese plano: con las tres se llega a todo ℝ³.', { t: 1 }],
        ['El determinante con esas tres columnas da 2, distinto de cero: confirma que son base.', { det: 1 }, '$\\det = 1(1 - 0) - 0 + 1(1 - 0) = 2$'],
        ['Si la tercera fuera (1, 2, 1) = u₁ + u₂, caería en el plano y el determinante daría 0.', { mala: 1 }],
        ['Regla práctica: n vectores de ℝⁿ son base exactamente cuando su determinante no es cero.', {}],
      ], 'n vectores de ℝⁿ forman una base si y solo si el determinante de la matriz con esas columnas no es cero.'),
      xpHaz('dibujo', 'Con $\\mathbf{u}_1 = (1, 1, 0)$ y $\\mathbf{u}_2 = (0, 1, 1)$, elige $k$ para que $\\mathbf{w} = (1, k, 1)$ **caiga** en su plano.', { dib: tercero, v: { k: 0 }, metas: { k: 2 }, alto: 262,
        manijas: [{ k: 'k', min: -3, max: 3, paso: 1, et: 'k, la segunda coordenada de w' }],
        lee: v => `$\\det = 2 - (${v.k}) = ${2 - v.k}$`,
        dice: v => (v.k === 2 ? 'Determinante 0: w = u₁ + u₂, cae en el plano y los tres no son base.' : 'El determinante no es 0: w todavía sale del plano.') },
        'El determinante vale $2 - k$; con $k = 2$, $\\mathbf{w} = (1, 2, 1) = \\mathbf{u}_1 + \\mathbf{u}_2$.')],
    ['La dimensión',
      xpMira('dibujo', 'Un espacio tiene muchas bases, pero todas tienen el **mismo** número de vectores.', { dib: dims, v: { f: 0 }, alto: 226 }, [
        ['Ese número se llama dimensión. En ℝ³ toda base tiene exactamente 3 vectores.', { f: 1 }],
        ['Los polinomios de grado a lo sumo 2 se arman con 1, x y x²: dimensión 3.', { f: 2 }, '$a + bx + cx^2$'],
        ['Las matrices 2×2 se arman con cuatro matrices que tienen un solo 1: dimensión 4.', { f: 3 }],
        ['El plano x + y − z = 0 deja libres y, z: tiene dimensión 2.', { f: 4 }, '$x = -y + z$'],
        ['Truco: escribe un elemento general y cuenta las letras libres. Cada condición independiente quita una.', { f: 5 }],
      ], 'La dimensión es el número de vectores de cualquier base: el número de parámetros libres.'),
      xpHaz('fichas', 'Arrastra la **dimensión** de cada espacio.', {
        slots: [{ x: 290, y: 30, w: 56, h: 40 }, { x: 290, y: 78, w: 56, h: 40 }, { x: 290, y: 126, w: 56, h: 40 }],
        fichas: ['3', '5', '1', '4', '9'], meta: ['3', '5', '1'], alto: 150,
        fondo: K => [['matrices 3×3 diagonales', 30], ['polinomios de grado ≤ 4', 78], ['una recta de ℝ⁴ por el origen', 126]].map(([t, y]) => K.t(10, y + 5, t, 's', 'start')).join('') },
        'Diagonales $3 \\times 3$: tres entradas libres. Grado $\\le 4$: $1, x, x^2, x^3, x^4$, cinco. Una recta: una dirección.')],
    ['Recortar y completar',
      xpMira('dibujo', 'Si un conjunto genera pero trae de más, se **recorta** de izquierda a derecha.', { dib: recorta, v: { k: 0 }, alto: 226 }, [
        ['w₁ = (2, 1) se queda: es la primera dirección.', { k: 1 }],
        ['w₂ = (4, 2) es 2w₁: no aporta nada nuevo y sobra.', { k: 2 }, '$\\mathbf{w}_2 = 2\\mathbf{w}_1$'],
        ['w₃ = (1, 3) apunta hacia otro lado: se queda. Con dos direcciones ya está todo ℝ².', { k: 3 }],
        ['w₄ = (0, 1) ya se arma con w₁ y w₃, así que sobra. Queda una base de dos vectores.', { k: 4 }, '$(0, 1) = -\\tfrac{1}{5}\\mathbf{w}_1 + \\tfrac{2}{5}\\mathbf{w}_3$'],
        ['Al revés, a un conjunto independiente se le completa con vectores que salgan de lo que ya genera.', { k: 5 }],
      ], 'Recortar: se quita todo vector que sea combinación de los anteriores. Completar: se añade uno que salga de lo generado.'),
      xpHaz('fichas', 'Estos cuatro vectores generan $\\mathbb{R}^2$. De izquierda a derecha, ¿cuál **queda** y cuál **sobra**?', {
        slots: VR.map((_, i) => ({ x: xr(i), y: 104, w: 70, h: 40 })), fichas: ['queda', 'queda', 'sobra', 'sobra'], meta: ['queda', 'sobra', 'queda', 'sobra'], alto: 132,
        fondo: K => VR.map((w, i) => mat(K, xr(i) - 19, 14, w.map(e => [e])) + K.t(xr(i), 10, `v${'₁₂₃₄'[i]}`, 's ta')).join('') },
        '$(-2, 4) = -2(1, -2)$ sobra; $(3, 1)$ da otra dirección y se queda; con dos direcciones ya se genera todo, así que $(1, 1)$ sobra.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un dron solo obedece combinaciones de los comandos $\\mathbf{c}_1 = (1, 1, 0)$ y $\\mathbf{c}_2 = (0, 1, 1)$. Elige el tercer comando que le deja llegar a **cualquier** punto.', { dib: dron, v: { k: 0 }, metas: { k: 2 }, alto: 250,
        manijas: [{ k: 'k', min: 0, max: 2, paso: 1, et: 'el tercer comando' }],
        lee: v => { const w = CANDS[v.k]; return `$\\det = ${det3([1, 0, w[0]], [1, 1, w[1]], [0, 1, w[2]])}$`; },
        dice: v => (v.k === 2 ? 'Sale del plano: con los tres comandos llega a todo ℝ³.' : 'Ese comando cae en el plano de los otros dos: el dron seguiría atrapado en él.') },
        '$(1, 2, 1) = \\mathbf{c}_1 + \\mathbf{c}_2$ y $(2, 1, -1) = 2\\mathbf{c}_1 - \\mathbf{c}_2$ están en el plano; $(0, 0, 1)$ no.')],
  ], 'Una base genera todo sin sobrar nada; todas tienen el mismo tamaño, la dimensión, que cuenta lo que queda libre.');
}
