// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-lin-21.js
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
;
//#archivo js/explora-lin-22.js
// Álgebra Lineal · explicación de lin-22 «Espacios fila, columna y nulo» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: una matriz trae tres espacios (lo que alcanza, lo que generan sus filas y lo que manda a cero), y la escalonada los
// lee todos de una vez. Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  const n2 = x => Math.round(x * 100) / 100;
  const ancho = s => { let w = 0; for (const ch of String(s)) w += /[0-9−\-+=]/.test(ch) ? 7.4 : /[a-zλ]/.test(ch) ? 6.6 : ch === '/' ? 4.6 : 7; return w; };
  function mat(K, x, y, M, o = {}) {
    const w = o.w || Math.max(24, ...M.flat().map(s => ancho(sg(s)) + 12)), h = o.h || 22, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
    let s = o.et ? K.t(x - 6, y + H / 2 + 5, o.et, 'tm', 'end') : '';
    for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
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
  function corta(P, d) {
    let a = -1e9, b = 1e9;
    for (const [i, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) {
      if (Math.abs(d[i]) < 1e-12) continue;
      const ta = lo / d[i], tb = hi / d[i];
      a = Math.max(a, Math.min(ta, tb)); b = Math.min(b, Math.max(ta, tb));
    }
    return [[a * d[0], a * d[1]], [b * d[0], b * d[1]]];
  }
  const recta = (K, P, d, cls) => { const [p, q] = corta(P, d); return K.l(P.X(p[0]), P.Y(p[1]), P.X(q[0]), P.Y(q[1]), cls); };

  // 1 · tres espacios de M = [[1, −1], [−2, 2]]: lo que alcanza, lo que generan sus filas y lo que manda a cero
  const P1 = plano({ x0: -5, x1: 5, y0: -4, y1: 4 }, 170, 118, 24);
  const tres = (v, K) => {
    let h = rejilla(K, P1) + mat(K, 34, 6, [[1, -1], [-2, 2]], { et: 'M' });
    if (v.col > 0.5) h += fP(K, P1, [0, 0], [1, -2], 'lo gr', 'c₁') + fP(K, P1, [0, 0], [-1, 2], 'lo gr', 'c₂', -1);
    if (v.colL > 0.5) h += recta(K, P1, [1, -2], 'lo') + K.t(332, 214, 'Col M: y = −2x', 's to', 'end');
    if (v.nul > 0.5) h += recta(K, P1, [1, 1], 'lg') + fP(K, P1, [0, 0], [2, 2], 'lg gr', '(2, 2)') + K.t(332, 18, 'Nul M: y = x', 's tg', 'end');
    if (v.fil > 0.5) h += recta(K, P1, [1, -1], 'lf') + K.t(332, 36, 'Fil M: y = −x', 's tf', 'end');
    if (v.perp > 0.5) h += K.t(8, 214, 'Fil M ⟂ Nul M', 's ta', 'start');
    return h;
  };
  const nulM = (v, K) => {
    const y = [v.x - v.y, -2 * v.x + 2 * v.y];
    return rejilla(K, P1) + mat(K, 34, 6, [[1, -1], [-2, 2]], { et: 'M' }) + fP(K, P1, [0, 0], [v.x, v.y], 'la gr', 'x')
      + K.r(214, 6, 120, 40, 'fc', 6) + K.t(274, 22, `x = (${sg(v.x)}, ${sg(v.y)})`, 's ta') + K.t(274, 39, `M·x = (${sg(y[0])}, ${sg(y[1])})`, `s ${y[0] || y[1] ? 'tm' : 'to'}`);
  };

  // 2 · la escalonada: pivotes, columnas de A, filas de R y la relación entre columnas
  const A2 = [[1, -1, 2, 1], [2, -2, 5, 4], [-1, 1, -1, 1]], R2 = [[1, -1, 0, -3], [0, 0, 1, 2], [0, 0, 0, 0]], PV = [0, 2];
  const lee = (v, K) => {
    let h = mat(K, 34, 8, A2, { et: 'A', col: j => (v.cola > 0.5 && PV.includes(j) ? 'fh' : '') });
    if (v.r > 0.5) h += mat(K, 204, 8, R2, { et: 'R', col: j => (v.piv > 0.5 && v.cola < 0.5 && PV.includes(j) ? 'fh' : ''), fila: i => (v.fil > 0.5 && i < 2 ? 'fh' : ''), cls: (i, j) => (v.piv > 0.5 && PV[i] === j ? 'ta' : '') });
    if (v.piv > 0.5) h += K.t(170, 116, 'pivotes en las columnas 1 y 3', 's ta');
    if (v.cola > 0.5) h += K.t(8, 142, 'base de Col A: (1, 2, −1) y (2, 5, −1)', 's to', 'start');
    if (v.fil > 0.5) h += K.t(8, 166, 'base de Fil A: (1, −1, 0, −3) y (0, 0, 1, 2)', 's tf', 'start');
    if (v.rel > 0.5) h += K.t(8, 190, 'la columna 2 de R es −1·e₁: en A, c₂ = −c₁', 's tm', 'start');
    return h;
  };

  // 3 · lo libre es el nulo
  const libre = (v, K) => {
    let h = mat(K, 34, 8, R2.slice(0, 2), { et: 'R', col: j => (v.lib > 0.5 && !PV.includes(j) ? 'fh' : '') });
    if (v.lib > 0.5) h += K.t(332, 24, 'libres: x₂ y x₄', 's ta', 'end');
    if (v.e1 > 0.5) h += K.t(332, 46, 'x₁ = x₂ + 3x₄', 's tm', 'end') + K.t(332, 64, 'x₃ = −2x₄', 's tm', 'end');
    if (v.v1 > 0.5) h += K.t(8, 104, 'x₂ = 1, x₄ = 0', 's tm', 'start') + mat(K, 40, 112, [[1], [1], [0], [0]]);
    if (v.v2 > 0.5) h += K.t(170, 104, 'x₂ = 0, x₄ = 1', 's tm', 'start') + mat(K, 200, 112, [[3], [0], [-2], [1]]);
    if (v.dim > 0.5) h += K.t(170, 222, 'dos libres → dim Nul A = 2', 's to');
    return h;
  };

  // 4 · rango + nulidad: las columnas se reparten
  const B4 = [1, 0, 1, 0, 0, 1];   // columnas pivote de una matriz 3×6 de rango 3
  const reparte = (v, K) => {
    let h = K.t(170, 20, 'una matriz 3×6: una casilla por columna', 's tm');
    B4.forEach((piv, j) => {
      const x = 30 + j * 47, cls = v.piv > 0.5 ? (piv ? 'fa' : v.lib > 0.5 ? 'fo' : 'fc') : 'fc';
      h += K.r(x, 40, 41, 40, cls, 6) + K.t(x + 20.5, 96, `c${'₁₂₃₄₅₆'[j]}`, 's tm');
    });
    if (v.piv > 0.5) h += K.t(30, 124, 'pivotes: rango 3', 's ta', 'start');
    if (v.lib > 0.5) h += K.t(310, 124, 'libres: nulidad 3', 's tg', 'end');
    if (v.suma > 0.5) h += K.t(170, 156, 'rango + nulidad = 3 + 3 = 6 columnas', 'to');
    if (v.fc > 0.5) h += K.t(170, 186, 'dim Col A = dim Fil A = rango', 's tm');
    return h;
  };
  const barra = (v, K) => {
    let h = K.t(170, 20, 'matriz 5×9 de rango 4', 's tm');
    for (let j = 0; j < 9; j++) h += K.r(16 + j * 34, 40, 30, 36, j < 4 ? 'fa' : j < 4 + v.k ? 'fo' : 'fc', 6);
    return h + K.t(170, 100, `rango 4 + nulidad ${v.k} = ${4 + v.k}`, `s ${4 + v.k === 9 ? 'to' : 'tm'}`);
  };

  // Problema: cajas de café y azúcar (Col M, una recta)
  const P5 = plano({ x0: -1, x1: 6, y0: -1, y1: 8 }, 40, 210, 22);
  const cajas = (v, K) => {
    const b = [v.k, 4];
    let h = rejilla(K, P5) + fP(K, P5, [0, 0], [1, 2], 'lg gr', 'caja A', -1) + fP(K, P5, [0, 0], [3, 6], 'lo gr', 'caja B');
    h += K.c(P5.X(b[0]), P5.Y(b[1]), 6, 'fF') + K.t(P5.X(b[0]) + 9, P5.Y(b[1]) + 5, `(${sg(v.k)}, 4)`, 's tf', 'start');
    return h + K.t(332, 18, 'x: café (kg) · y: azúcar (kg)', 's tm', 'end');
  };

  xpLec('lin-22', [
    ['Tres espacios de una matriz',
      xpMira('dibujo', 'Una matriz trae **tres** espacios: lo que alcanza, lo que generan sus filas y lo que manda a cero.', { dib: tres, v: { col: 0, colL: 0, nul: 0, fil: 0, perp: 0 }, alto: 226 }, [
        ['Mira M: sus columnas son c₁ = (1, −2) y c₂ = (−1, 2). Son opuestas.', { col: 1 }],
        ['Todo M·x es una mezcla de c₁ y c₂: cae en esta recta. Ese es el espacio columna.', { colL: 1 }, '$M\\mathbf{x} = x_1\\mathbf{c}_1 + x_2\\mathbf{c}_2$'],
        ['M manda a cero los x con x₁ = x₂: la recta y = x, el espacio nulo.', { nul: 1 }, '$M(2, 2) = (0, 0)$'],
        ['Las filas (1, −1) y (−2, 2) generan otra recta: el espacio fila.', { fil: 1 }],
        ['Curioso: la recta de las filas es perpendicular a la del nulo. Cada fila por x da cero.', { perp: 1 }],
      ], 'Col A: lo que A alcanza. Fil A: lo que generan sus filas. Nul A: los x con Ax = 0.'),
      xpHaz('dibujo', 'Arrastra la punta de $\\mathbf{x}$ hasta un vector del **espacio nulo** de $M$ cuya primera coordenada sea 3.', { dib: nulM, v: { x: 1, y: -2 }, metas: { x: 3, y: 3 }, alto: 226,
        manijas: [{ k: ['x', 'y'], min: [-5, -4], max: [5, 4], paso: 1, en: v => [P1.X(v.x), P1.Y(v.y)], de: (x, y) => [(x - P1.ox) / P1.u, (P1.oy - y) / P1.u] }],
        lee: v => `$M\\mathbf{x} = (${v.x - v.y}, ${-2 * v.x + 2 * v.y})$`,
        dice: v => (v.x === 3 && v.y === 3 ? 'M·(3, 3) = (0, 0): está en el espacio nulo.' : v.x === v.y ? 'Va bien: M·x = 0. Ahora haz que la primera coordenada sea 3.' : 'M·x todavía no es cero: las dos coordenadas tienen que ser iguales.') },
        '$M\\mathbf{x} = \\mathbf{0}$ pide $x_1 = x_2$; con primera coordenada 3, $\\mathbf{x} = (3, 3)$.')],
    ['La escalonada lo dice todo',
      xpMira('dibujo', 'Escalonar $A$ hasta $R$ no cambia cómo se relacionan sus columnas: por eso $R$ **lee** los tres espacios.', { dib: lee, v: { r: 0, piv: 0, cola: 0, fil: 0, rel: 0 }, alto: 204 }, [
        ['Se escalona A con operaciones de fila hasta llegar a R.', { r: 1 }],
        ['R tiene pivotes en las columnas 1 y 3: el rango es 2.', { piv: 1 }],
        ['Las columnas 1 y 3 de A, no de R, son base del espacio columna.', { cola: 1 }],
        ['Las filas no nulas de R son base del espacio fila: escalonar no lo cambia.', { fil: 1 }],
        ['Y una columna sin pivote dice cómo se arma: c₂ = −c₁, en R y también en A.', { rel: 1 }, '$(-1, -2, 1) = -(1, 2, -1)$'],
      ], 'Columnas pivote de A: base de Col A. Filas no nulas de R: base de Fil A. Las dos tienen tantos vectores como pivotes.'),
      xpHaz('fichas', 'Arriba están $B$ y su escalonada $R$. Arma una base de $\\operatorname{Col} B$ con las columnas pivote, en orden.', {
        slots: [{ x: 98, y: 112, w: 120, h: 40, et: 'primera' }, { x: 242, y: 112, w: 120, h: 40, et: 'segunda' }],
        fichas: ['(1, 2, 3)', '(0, 1, 1)', '(2, 4, 6)', '(1, 0, 0)', '(0, 0, 1)'], meta: ['(1, 2, 3)', '(0, 1, 1)'], alto: 166,
        fondo: K => mat(K, 40, 6, [[1, 2, 0], [2, 4, 1], [3, 6, 1]], { et: 'B' }) + mat(K, 210, 6, [[1, 2, 0], [0, 0, 1], [0, 0, 0]], { et: 'R' }) },
        'Pivotes en las columnas 1 y 3: la base son esas columnas de $B$, $(1, 2, 3)$ y $(0, 1, 1)$, no las de $R$.')],
    ['Lo libre es el nulo',
      xpMira('dibujo', 'Cada columna **sin** pivote es una variable libre, y cada libre aporta un vector a la base del nulo.', { dib: libre, v: { lib: 0, e1: 0, v1: 0, v2: 0, dim: 0 }, alto: 232 }, [
        ['Con la R de antes, las columnas 2 y 4 no tienen pivote: x₂ y x₄ quedan libres.', { lib: 1 }],
        ['Las ecuaciones de R despejan las demás en función de las libres.', { e1: 1 }, '$x_1 = x_2 + 3x_4,\\ x_3 = -2x_4$'],
        ['Con x₂ = 1 y x₄ = 0 sale el vector (1, 1, 0, 0).', { v1: 1 }],
        ['Con x₂ = 0 y x₄ = 1 sale (3, 0, −2, 1).', { v2: 1 }],
        ['Dos libres, dos vectores: la nulidad de A es 2.', { dim: 1 }],
      ], 'Una variable libre por columna sin pivote; con cada una en 1 y las demás en 0 sale la base de Nul A.'),
      xpHaz('fichas', 'Con $R = \\begin{bmatrix} 1 & 0 & 2 \\\\ 0 & 1 & -1 \\end{bmatrix}$ la libre es $x_3$. Completa el vector del nulo con $x_3 = 1$.', {
        slots: [{ x: 120, y: 34, w: 52, h: 36, et: 'x₁', ex: -44, ey: 5 }, { x: 120, y: 80, w: 52, h: 36, et: 'x₂', ex: -44, ey: 5 }, { x: 120, y: 126, w: 52, h: 36, et: 'x₃', ex: -44, ey: 5 }],
        fichas: ['−2', '1', '1', '2', '−1', '0'], meta: ['−2', '1', '1'], alto: 150,
        fondo: K => K.t(196, 58, 'x₁ + 2x₃ = 0', 's tm', 'start') + K.t(196, 104, 'x₂ − x₃ = 0', 's tm', 'start') },
        'De $R$: $x_1 = -2x_3$ y $x_2 = x_3$. Con $x_3 = 1$ el vector es $(-2, 1, 1)$.')],
    ['Rango y nulidad',
      xpMira('dibujo', 'Las columnas de una matriz se reparten: unas tienen pivote y las otras quedan libres.', { dib: reparte, v: { piv: 0, lib: 0, suma: 0, fc: 0 }, alto: 200 }, [
        ['Una matriz de 3×6 tiene seis columnas. Escalonada, tres de ellas tienen pivote.', { piv: 1 }],
        ['Las otras tres son variables libres: la nulidad es 3.', { lib: 1 }],
        ['Pivotes más libres son todas las columnas: rango + nulidad = 6.', { suma: 1 }, '$\\operatorname{rango} A + \\dim \\operatorname{Nul} A = n$'],
        ['Y como los pivotes dan las dos bases, Col A y Fil A tienen la misma dimensión.', { fc: 1 }],
      ], 'Rango + nulidad = número de columnas, y el espacio columna y el fila tienen la misma dimensión: el rango.'),
      xpHaz('dibujo', 'Una matriz $5 \\times 9$ tiene rango 4. Ajusta la **nulidad**.', { dib: barra, v: { k: 0 }, metas: { k: 5 }, alto: 120,
        manijas: [{ k: 'k', min: 0, max: 9, paso: 1, et: 'nulidad' }],
        lee: v => `$4 + ${v.k} = ${4 + v.k}$`,
        dice: v => (v.k === 5 ? 'Rango 4 y nulidad 5 suman las 9 columnas.' : `Con nulidad ${v.k} la suma da ${4 + v.k}; debe dar 9, las columnas.`) },
        '$\\dim \\operatorname{Nul} A = 9 - 4 = 5$: cuentan las columnas, no las filas.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una caja A trae 1 kg de café y 2 de azúcar; una caja B, 3 y 6. Con azúcar 4 kg, ¿cuánto café pedir para que el pedido se arme con cajas?', { dib: cajas, v: { k: 5 }, metas: { k: 2 }, alto: 238,
        manijas: [{ k: 'k', min: 0, max: 6, paso: 1, et: 'kg de café del pedido' }],
        lee: v => `$(${v.k}, 4) ${v.k === 2 ? '\\in' : '\\notin'} \\operatorname{Col} M$`,
        dice: v => (v.k === 2 ? 'Con 2 kg de café el pedido cae en la recta de las cajas: se puede armar.' : 'Ese punto está fuera de la recta de las cajas: ninguna mezcla lo da.') },
        'Las dos cajas están en la recta $y = 2x$: $\\operatorname{Col} M$ es esa recta. Con 4 kg de azúcar, el café debe ser 2 kg.')],
  ], 'Col A, Fil A y Nul A salen de la escalonada: los pivotes dan el rango, lo libre la nulidad, y juntos suman las columnas.');
}
;
//#archivo js/explora-lin-23.js
// Álgebra Lineal · explicación de lin-23 «Coordenadas y cambio de base» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: la misma flecha tiene una receta en cada rejilla; las coordenadas se hallan con un sistema y una matriz traduce de una
// base a otra. Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  const n2 = x => Math.round(x * 100) / 100;
  const ancho = s => { let w = 0; for (const ch of String(s)) w += /[0-9−\-+=]/.test(ch) ? 7.4 : /[a-zλ]/.test(ch) ? 6.6 : ch === '/' ? 4.6 : 7; return w; };
  function mat(K, x, y, M, o = {}) {
    const w = o.w || Math.max(24, ...M.flat().map(s => ancho(sg(s)) + 12)), h = o.h || 22, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
    let s = o.et ? K.t(x - 6, y + H / 2 + 5, o.et, 'tm', 'end') : '';
    for (let j = 0; j < n; j++) { const c = o.col?.(j); if (c) s += K.r(x + 7 + j * w, y + 2, w, H - 4, c, 4); }
    s += K.pl([[x + 6, y], [x, y], [x, y + H], [x + 6, y + H]], 'lk-cb') + K.pl([[x + W - 6, y], [x + W, y], [x + W, y + H], [x + W - 6, y + H]], 'lk-cb');
    if (o.aug != null) s += K.l(x + 7 + o.aug * w, y + 5, x + 7 + o.aug * w, y + H - 5, 'lm');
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
    for (let k = -14; k <= 14; k++) { seg([k * b1[0], k * b1[1]], b2); seg([k * b2[0], k * b2[1]], b1); }
    return `<g opacity="0.55">${h}</g>`;
  }
  const comb = (c, B) => B[0].map((_, i) => B.reduce((s, b, k) => s + c[k] * b[i], 0));
  // Ruta c₁b₁ y luego c₂b₂, punta con cola.
  const ruta = (K, P, b1, b2, c, cls1 = 'lg', cls2 = 'lo') => { const m = comb([c[0], 0], [b1, b2]), e = comb(c, [b1, b2]); return fP(K, P, [0, 0], m, `${cls1} gr`, '') + fP(K, P, m, e, `${cls2} gr`, ''); };

  // 1 · una receta por base: (4, 5) en la estándar y en B = {(2, 1), (1, 2)}
  const P1 = plano({ x0: -1, x1: 6, y0: -1, y1: 6 }, 60, 196, 26);
  const B1 = [[2, 1], [1, 2]];
  const receta = (v, K) => {
    let h = rejilla(K, P1);
    if (v.ob > 0.5) h += oblicua(K, P1, ...B1, 'lg') + fP(K, P1, [0, 0], B1[0], 'lg gr', 'b₁', -1) + fP(K, P1, [0, 0], B1[1], 'lo gr', 'b₂');
    if (v.est > 0.5 && v.ob < 0.5) h += K.pl([[P1.X(0), P1.Y(0)], [P1.X(4), P1.Y(0)], [P1.X(4), P1.Y(5)]], 'la gr d') + K.t(332, 40, '4e₁ + 5e₂', 's ta', 'end');
    if (v.ruta > 0.5) h += ruta(K, P1, ...B1, [1, 2]) + K.t(332, 40, '1·b₁ + 2·b₂', 's tg', 'end');
    if (v.nota > 0.5) h += K.t(332, 62, '[v]_B = (1, 2)', 's to', 'end');
    return h + K.c(P1.X(4), P1.Y(5), 6, 'fF') + K.t(332, 18, 'v = (4, 5)', 's tf', 'end');
  };
  const P1b = plano({ x0: -1, x1: 10, y0: -1, y1: 10 }, 40, 214, 19);
  const nudos = (v, K) => {
    const q = comb([v.c1, v.c2], B1);
    return rejilla(K, P1b) + oblicua(K, P1b, ...B1, 'lg') + fP(K, P1b, [0, 0], B1[0], 'lg gr', 'b₁', -1) + fP(K, P1b, [0, 0], B1[1], 'lo gr', 'b₂')
      + K.c(P1b.X(5), P1b.Y(4), 6, 'fF') + K.t(P1b.X(5) + 9, P1b.Y(4) + 14, 'w = (5, 4)', 's tf', 'start')
      + K.c(P1b.X(q[0]), P1b.Y(q[1]), 4, 'fA') + K.t(332, 18, `en B: (${sg(v.c1)}, ${sg(v.c2)})`, 's ta', 'end') + K.t(332, 36, `= (${sg(q[0])}, ${sg(q[1])})`, 's tm', 'end');
  };

  // 2 · hallar coordenadas: un sistema con los vectores de B por columnas
  const sistema = (v, K) => {
    let h = K.t(170, 20, 'B = {(1, 3), (2, 1)},  v = (4, 7)', 's ta');
    if (v.ec > 0.5) h += K.t(170, 46, 'c₁(1, 3) + c₂(2, 1) = (4, 7)', 's tm');
    if (v.aug > 0.5) h += mat(K, 40, 62, [[1, 2, 4], [3, 1, 7]], { aug: 2, col: j => (j < 2 ? '' : 'fh') });
    if (v.red > 0.5) h += K.t(170, 92, '→', 'tm') + mat(K, 200, 62, [[1, 0, 2], [0, 1, 1]], { aug: 2 });
    if (v.res > 0.5) h += K.t(170, 146, '[v]_B = (2, 1)', 'to');
    if (v.chk > 0.5) h += K.t(170, 176, '2(1, 3) + 1(2, 1) = (4, 7)', 's tg');
    return h;
  };

  // 3 · la matriz de cambio: sus columnas son los vectores de B
  const P3 = plano({ x0: -2, x1: 3, y0: -1, y1: 5 }, 200, 196, 28);
  const B3 = [[1, 1], [-1, 2]];
  const cambio = (v, K) => {
    let h = rejilla(K, P3) + fP(K, P3, [0, 0], B3[0], 'lg gr', 'b₁', -1) + fP(K, P3, [0, 0], B3[1], 'lo gr', 'b₂');
    h += mat(K, 34, 20, [[1, -1], [1, 2]], { et: 'P', col: j => (v.col > 0.5 ? (j ? 'fh' : 'fh') : '') });
    if (v.col > 0.5) h += K.t(48, 92, 'b₁', 's tg') + K.t(80, 92, 'b₂', 's to');
    if (v.mult > 0.5) h += K.t(14, 124, 'P·(2, 1) = 2b₁ + 1b₂', 's ta', 'start') + K.t(14, 144, '= (1, 4)', 's ta', 'start');
    if (v.walk > 0.5) h += ruta(K, P3, ...B3, [2, 1]) + K.c(P3.X(1), P3.Y(4), 5, 'fF');
    if (v.inv > 0.5) h += K.t(14, 176, 'de vuelta: P⁻¹·(1, 4) = (2, 1)', 's tf', 'start');
    return h;
  };

  // 4 · coordenadas de polinomios
  const pol = (v, K) => {
    let h = K.t(170, 22, 'B = {1, x − 1, (x − 1)²}', 's ta') + K.t(170, 48, 'p = 2 + 3x + x²', 'tf');
    if (v.t > 0.5) h += K.t(170, 80, 'con t = x − 1, es decir x = t + 1', 's tm');
    if (v.sus > 0.5) h += K.t(170, 106, 'p = 2 + 3(t + 1) + (t + 1)²', 's tm');
    if (v.ord > 0.5) h += K.t(170, 132, '= 6 + 5t + t²', 's tm');
    if (v.res > 0.5) h += K.t(170, 164, '[p]_B = (6, 5, 1)', 'to');
    return h;
  };

  // Problema: dos tintas
  const P5 = plano({ x0: -1, x1: 9, y0: -1, y1: 7 }, 40, 206, 24);
  const TA = [2, 1], TB = [1, 2];
  const tintas = (v, K) => {
    const q = comb([v.a, v.b], [TA, TB]);
    return rejilla(K, P5) + ruta(K, P5, TA, TB, [v.a, v.b]) + fP(K, P5, [0, 0], TA, 'lg gr', 'A', -1) + fP(K, P5, [0, 0], TB, 'lo gr', 'B')
      + K.c(P5.X(7), P5.Y(5), 7, 'fF') + K.t(P5.X(7), P5.Y(5) - 12, 'pedido (7, 5)', 's tf')
      + K.t(332, 18, `${v.a} de A + ${v.b} de B = (${q[0]}, ${q[1]})`, 's ta', 'end') + K.t(332, 36, 'x: rojo · y: azul', 's tm', 'end');
  };

  xpLec('lin-23', [
    ['Una receta por base',
      xpMira('dibujo', 'Las coordenadas de un vector son una **receta**: cuántos pasos dar con cada vector de la base.', { dib: receta, v: { est: 0, ob: 0, ruta: 0, nota: 0 }, alto: 226 }, [
        ['En la cuadrícula de siempre, v = (4, 5) son 4 pasos de e₁ y 5 de e₂.', { est: 1 }],
        ['Ahora la base B = {(2, 1), (1, 2)} dibuja otra rejilla, inclinada.', { ob: 1 }],
        ['Sobre esa rejilla, v se alcanza con 1 paso de b₁ y 2 pasos de b₂.', { ruta: 1 }, '$(4, 5) = 1(2, 1) + 2(1, 2)$'],
        ['Esos pesos son las coordenadas de v en B: se escriben [v]_B = (1, 2).', { nota: 1 }],
        ['La flecha no cambió. Cambió la rejilla con que se mide, y con ella la receta.', {}],
      ], 'Las coordenadas [v]_B son los pesos de la única combinación de la base que da v.'),
      xpHaz('dibujo', 'Con la misma base $B$, arrastra el punto por los nudos de su rejilla hasta $\\mathbf{w} = (5, 4)$.', { dib: nudos, v: { c1: 0, c2: 2 }, metas: { c1: 2, c2: 1 }, alto: 226,
        manijas: [{ k: ['c1', 'c2'], min: [0, 0], max: [3, 3], paso: 1, en: v => { const q = comb([v.c1, v.c2], B1); return [P1b.X(q[0]), P1b.Y(q[1])]; },
          de: (x, y) => { const X = (x - P1b.ox) / P1b.u, Y = (P1b.oy - y) / P1b.u; return [(2 * X - Y) / 3, (2 * Y - X) / 3]; } }],
        lee: v => `$[\\mathbf{w}]_B \\stackrel{?}{=} (${v.c1}, ${v.c2})$`,
        dice: v => (v.c1 === 2 && v.c2 === 1 ? 'Llegaste: w = 2b₁ + 1b₂, así que [w]_B = (2, 1).' : 'Ese nudo no es w: cuenta pasos sobre las rayas inclinadas.') },
        '$2(2, 1) + 1(1, 2) = (5, 4)$: $[\\mathbf{w}]_B = (2, 1)$.')],
    ['Hallarlas: un sistema',
      xpMira('dibujo', 'Para hallar la receta sin dibujo se resuelve un **sistema**: los vectores de la base van como columnas.', { dib: sistema, v: { ec: 0, aug: 0, red: 0, res: 0, chk: 0 }, alto: 190 }, [
        ['Se busca c₁ y c₂ con c₁(1, 3) + c₂(2, 1) = (4, 7).', { ec: 1 }],
        ['La aumentada lleva b₁ y b₂ como columnas y v al final.', { aug: 1 }],
        ['Se escalona hasta que a la izquierda quede la identidad.', { red: 1 }],
        ['La última columna son las coordenadas: [v]_B = (2, 1).', { res: 1 }],
        ['Siempre conviene comprobar armando la combinación.', { chk: 1 }, '$2(1, 3) + 1(2, 1) = (4, 7)$'],
      ], 'Coordenadas en B: se resuelve la aumentada [b₁ … bₙ | v]; como B es base, la solución es única.'),
      xpHaz('fichas', 'Con $B = \\{(1, 0), (1, 2)\\}$, arrastra las coordenadas de $\\mathbf{v} = (3, 4)$ en esa base.', {
        slots: [{ x: 120, y: 60, w: 52, h: 40, et: 'c₁' }, { x: 220, y: 60, w: 52, h: 40, et: 'c₂' }],
        fichas: ['1', '2', '3', '4', '−1'], meta: ['1', '2'], alto: 104,
        fondo: K => K.t(170, 18, 'c₁(1, 0) + c₂(1, 2) = (3, 4)', 's tm') },
        'La segunda coordenada solo la da $(1, 2)$: $2c_2 = 4$, $c_2 = 2$. Luego $c_1 + 2 = 3$, $c_1 = 1$.')],
    ['La matriz de cambio',
      xpMira('dibujo', 'Una matriz guarda la base y **traduce** coordenadas en $B$ a coordenadas estándar.', { dib: cambio, v: { col: 0, mult: 0, walk: 0, inv: 0 }, alto: 226 }, [
        ['Con B = {(1, 1), (−1, 2)}, la matriz P lleva b₁ y b₂ como columnas.', { col: 1 }],
        ['Multiplicar P por unas coordenadas arma la combinación: P·(2, 1) = 2b₁ + b₂.', { mult: 1 }],
        ['En el plano: dos pasos de b₁ y uno de b₂ llegan a (1, 4).', { walk: 1 }],
        ['Para volver de la estándar a B se usa la inversa de P.', { inv: 1 }, '$P^{-1}(1, 4) = (2, 1)$'],
      ], 'P con los vectores de B por columnas cumple x = P[x]_B; para ir al revés se usa P⁻¹.'),
      xpHaz('fichas', 'Llena la matriz $P$ que lleva coordenadas en $B = \\{(2, 1), (1, 1)\\}$ a coordenadas estándar.', {
        slots: [{ x: 140, y: 40, w: 52, h: 38 }, { x: 200, y: 40, w: 52, h: 38 }, { x: 140, y: 86, w: 52, h: 38 }, { x: 200, y: 86, w: 52, h: 38 }],
        fichas: ['2', '1', '1', '1', '0', '3'], meta: ['2', '1', '1', '1'], alto: 116,
        fondo: K => K.t(96, 68, 'P =', 'tm', 'end') + K.pl([[114, 16], [108, 16], [108, 110], [114, 110]], 'lk-cb') + K.pl([[226, 16], [232, 16], [232, 110], [226, 110]], 'lk-cb') + K.t(140, 12, 'b₁', 's tg') + K.t(200, 12, 'b₂', 's to') },
        'Las columnas de $P$ son los vectores de $B$: $P = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$.')],
    ['Más allá de las flechas',
      xpMira('dibujo', 'Las coordenadas funcionan en cualquier espacio con base, también en los **polinomios**.', { dib: pol, v: { t: 0, sus: 0, ord: 0, res: 0 }, alto: 182 }, [
        ['Una base de P₂ centrada en 1: sus piezas son 1, x − 1 y (x − 1)².', { t: 1 }],
        ['Se reescribe p poniendo x = t + 1 en todas partes.', { sus: 1 }],
        ['Al desarrollar y agrupar queda en potencias de t = x − 1.', { ord: 1 }, '$2 + 3t + 3 + t^2 + 2t + 1$'],
        ['Los coeficientes son las coordenadas: [p]_B = (6, 5, 1).', { res: 1 }],
      ], 'En P₂ las coordenadas son los coeficientes de p escrito con las piezas de la base.'),
      xpHaz('fichas', 'Con $B = \\{1,\\ 1 + x\\}$ en $P_1$, arrastra las coordenadas de $p = 4 + 3x$.', {
        slots: [{ x: 120, y: 60, w: 52, h: 40, et: 'de 1' }, { x: 220, y: 60, w: 52, h: 40, et: 'de 1 + x' }],
        fichas: ['1', '3', '4', '−1'], meta: ['1', '3'], alto: 104,
        fondo: K => K.t(170, 18, 'c₁·1 + c₂(1 + x) = 4 + 3x', 's tm') },
        'Solo $1 + x$ trae $x$: $c_2 = 3$. Su parte constante es 3, así que $c_1 = 4 - 3 = 1$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'La tinta A aporta 2 de rojo y 1 de azul; la B, 1 de rojo y 2 de azul. ¿Cuánto de cada una da el tono (7, 5)? Ajusta las dos cantidades.', { dib: tintas, v: { a: 1, b: 1 }, metas: { a: 3, b: 1 }, alto: 222,
        manijas: [{ k: 'a', min: 0, max: 4, paso: 1, et: 'tinta A' }, { k: 'b', min: 0, max: 4, paso: 1, et: 'tinta B' }],
        lee: v => `$${v.a}(2, 1) + ${v.b}(1, 2) = (${2 * v.a + v.b}, ${v.a + 2 * v.b})$`,
        dice: v => (v.a === 3 && v.b === 1 ? '3 de A y 1 de B dan (7, 5): son las coordenadas del tono en la base de las tintas.' : 'La mezcla todavía no da (7, 5).') },
        '$2a + b = 7$ y $a + 2b = 5$: $a = 3$, $b = 1$. El tono tiene coordenadas $(3, 1)$ en la base $\\{A, B\\}$.')],
  ], 'Las coordenadas son la receta de un vector en una base: se hallan con un sistema y una matriz de cambio las traduce.');
}
;
//#archivo js/explora-lin-24.js
// Álgebra Lineal · explicación de lin-24 «Transformaciones lineales» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: una transformación lineal respeta la suma y el escalar, deja quieto el origen y queda decidida por lo que le
// hace a la base. Los ejemplos no son los de los ejercicios. Dibuja con piezas propias, iguales a las del kit LK.
{
  const sg = n => String(n).replace(/-/g, '−');
  const r2 = x => Math.round(x * 100) / 100;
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
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const mulv = (A, [x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
  const malla = (K, P, M, n = 8) => {
    const im = ([x, y]) => [P.X(M[0][0] * x + M[0][1] * y), P.Y(M[1][0] * x + M[1][1] * y)];
    let h = '<g opacity="0.45">';
    for (let k = -n; k <= n; k++) { const a = im([k, -n]), b = im([k, n]), c = im([-n, k]), d = im([n, k]); h += K.l(a[0], a[1], b[0], b[1], 'la') + K.l(c[0], c[1], d[0], d[1], 'la'); }
    return `${h}</g>`;
  };
  const vt = v => `(${v.map(x => sg(r2(x))).join(', ')})`;
  const asa = (P, mn, mx) => [{ k: ['x', 'y'], min: mn, max: mx, paso: 1, en: v => [P.X(v.x), P.Y(v.y)], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] }];

  // 1 · dos reglas: T(x, y) = (2x, x + y); u = (1, 1), v = (1, −1)
  const PL = pl({ x0: -1, x1: 5, y0: -2, y1: 4 }, 30, 120, 22), PR = pl({ x0: -1, x1: 5, y0: -2, y1: 4 }, 200, 120, 22);
  const A1 = [[2, 0], [1, 1]], u1 = [1, 1], v1 = [1, -1];
  const reglas = (v, K) => {
    const ku = u1.map(c => c * v.k), s = [ku[0] + v1[0], ku[1] + v1[1]], Tu = mulv(A1, ku), Tv = mulv(A1, v1), Ts = mulv(A1, s);
    let h = rej(K, PL) + rej(K, PR) + K.t(85, 18, 'antes', 's tm') + K.t(255, 18, 'después de T', 's tm');
    h += flP(K, PL, [0, 0], ku, 'la gr', 'u') + flP(K, PL, [0, 0], v1, 'lg gr', 'v');
    h += K.f(v.s, flP(K, PL, [0, 0], s, 'lo gr', 'u+v') + K.pl([[PL.X(ku[0]), PL.Y(ku[1])], [PL.X(s[0]), PL.Y(s[1])], [PL.X(v1[0]), PL.Y(v1[1])]], 'lm d'));
    h += K.f(v.t, flP(K, PR, [0, 0], Tu, 'la gr', 'T(u)') + flP(K, PR, [0, 0], Tv, 'lg gr', 'T(v)'));
    h += K.f(v.s * v.t, flP(K, PR, [0, 0], Ts, 'lo gr') + K.pl([[PR.X(Tu[0]), PR.Y(Tu[1])], [PR.X(Ts[0]), PR.Y(Ts[1])], [PR.X(Tv[0]), PR.Y(Tv[1])]], 'lm d'));
    return h + K.f(v.q, K.t(170, 194, `T(u + v) = ${vt(Ts)} = T(u) + T(v)`, 's to'));
  };
  const B1 = [[1, 1], [0, 2]], Tu2 = mulv(B1, [1, 0]), Tv2 = mulv(B1, [1, 1]);
  const sumaHaz = (v, K) => rej(K, PL) + rej(K, PR) + K.t(85, 18, 'u y v', 's tm') + K.t(255, 18, 'sus imágenes', 's tm')
    + flP(K, PL, [0, 0], [1, 0], 'la gr', 'u') + flP(K, PL, [0, 0], [1, 1], 'lg gr', 'v') + flP(K, PL, [0, 0], [2, 1], 'lo gr d', 'u+v')
    + flP(K, PR, [0, 0], Tu2, 'la gr', 'T(u)') + flP(K, PR, [0, 0], Tv2, 'lg gr', 'T(v)') + flP(K, PR, [0, 0], [v.x, v.y], 'lo gr');

  // 2 · lo que no es lineal: correr todo el plano
  const P2 = pl({ x0: -4, x1: 6, y0: -2, y1: 4 }, 120, 130, 20);
  const PUN = []; for (let x = -1; x <= 1; x++) for (let y = 0; y <= 2; y++) PUN.push([x, y]);
  const corre = (v, K) => {
    const b = [r2(v.c), r2(v.c / 2)];
    let h = rej(K, P2) + PUN.map(([x, y]) => K.c(P2.X(x + b[0]), P2.Y(y + b[1]), 4, 'fA')).join('');
    h += `<circle class="xl lo d" cx="${P2.X(0)}" cy="${P2.Y(0)}" r="8"/>` + K.c(P2.X(b[0]), P2.Y(b[1]), 5, 'fO') + K.t(12, 22, `S(x) = x + ${vt(b)}`, 's ta', 'start');
    h += K.f(v.f, flP(K, P2, [0, 0], b, 'lo gr', 'b') + K.t(332, 22, 'S(u+v) ≠ S(u) + S(v)', 's tf', 'end'));
    return h + K.t(332, 182, `S(0) = ${vt(b)}`, `s ${b[0] || b[1] ? 'tf' : 'to'}`, 'end');
  };
  const B2 = [[2, 1], [0, 1]];
  const origen = (v, K) => {
    const c = Math.round(v.c);
    let h = rej(K, P2) + PUN.map(([x, y]) => { const q = mulv(B2, [x, y]); return K.c(P2.X(q[0]), P2.Y(q[1] + c), 4, 'fA'); }).join('');
    return h + `<circle class="xl lo d" cx="${P2.X(0)}" cy="${P2.Y(0)}" r="8"/>` + K.c(P2.X(0), P2.Y(c), 5, c ? 'fF' : 'fO') + K.t(12, 22, `T(x, y) = (2x + y, y ${c < 0 ? '−' : '+'} ${Math.abs(c)})`, 's ta', 'start');
  };

  // 3 · la base decide todo: T(e₁) = (1, 2), T(e₂) = (−1, 1)
  const P3 = pl({ x0: -4, x1: 4, y0: -2, y1: 6 }, 170, 170, 20);
  const M3 = [[1, -1], [2, 1]];
  const base = (v, K) => {
    const M = [[1 + (M3[0][0] - 1) * v.t, M3[0][1] * v.t], [M3[1][0] * v.t, 1 + (M3[1][1] - 1) * v.t]], e1 = mulv(M, [1, 0]), e2 = mulv(M, [0, 1]), q = mulv(M, [2, 1]);
    let h = rej(K, P3) + caja('xl24c', P3, malla(K, P3, M)) + flP(K, P3, [0, 0], e1, 'la gr', 'T(e₁)') + flP(K, P3, [0, 0], e2, 'lg gr', 'T(e₂)');
    h += K.f(v.p, K.c(P3.X(q[0]), P3.Y(q[1]), 6, 'fO') + K.t(P3.X(q[0]) + 10, P3.Y(q[1]) + 4, v.t > 0.5 ? 'T(2, 1)' : '(2, 1)', 's to', 'start'));
    h += K.f(v.c, K.pl([[P3.X(0), P3.Y(0)], [P3.X(2 * e1[0]), P3.Y(2 * e1[1])], [P3.X(q[0]), P3.Y(q[1])]], 'lo d'));
    return h + K.t(12, 22, `T(e₁) = ${vt(e1)}`, 's tm', 'start') + K.t(12, 40, `T(e₂) = ${vt(e2)}`, 's tm', 'start');
  };
  const M3b = [[2, 0], [1, 1]];
  const baseHaz = (v, K) => rej(K, P3) + caja('xl24d', P3, malla(K, P3, M3b)) + flP(K, P3, [0, 0], [2, 1], 'la gr', 'T(e₁)') + flP(K, P3, [0, 0], [0, 1], 'lg gr', 'T(e₂)')
    + K.c(P3.X(v.x), P3.Y(v.y), 6, 'fO') + K.t(12, 22, 'T(1, 2) = ?', 's tm', 'start');

  // Problema: un programa que inclina letras
  const P4 = pl({ x0: -2, x1: 6, y0: -1, y1: 4 }, 90, 150, 26);
  const M4 = [[1, 1], [0, 1]];
  const inclina = (v, K) => {
    const cuad = [[0, 0], [2, 0], [2, 3], [0, 3]];
    return rej(K, P4) + K.pl([...cuad, cuad[0]].map(([x, y]) => [P4.X(x), P4.Y(y)]), 'lm d') + K.p(cuad.map(q => mulv(M4, q)).map(([x, y]) => [P4.X(x), P4.Y(y)]), 'fh')
      + K.c(P4.X(2), P4.Y(3), 5, 'fA') + K.t(P4.X(2) - 8, P4.Y(3) - 6, '(2, 3)', 's ta', 'end') + K.c(P4.X(v.x), P4.Y(v.y), 6, 'fO');
  };

  xpLec('lin-24', [
    ['Dos reglas',
      xpMira('dibujo', 'Una transformación manda cada flecha del plano a otra. Mira qué pasa con una suma.', { dib: reglas, v: { t: 0, s: 0, q: 0, k: 1 }, alto: 204 }, [
        ['T toma cada flecha del plano de la izquierda y la manda a otra flecha en el de la derecha.', { t: 1 }],
        ['A la izquierda, u + v es la diagonal del paralelogramo que arman u y v.', { s: 1 }],
        ['Su imagen T(u + v) cae justo en la diagonal de T(u) y T(v): T respeta la suma.', { q: 1 }, '$T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$'],
        ['Con un escalar pasa lo mismo: si u se estira al doble, T(u) también.', { k: 2, s: 0, q: 0 }, '$T(c\\,\\mathbf{u}) = c\\,T(\\mathbf{u})$'],
        ['Esas dos reglas juntas son lo que quiere decir que T es lineal.', { k: 1 }],
      ], 'Lineal = respeta la suma y el escalar: $T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v})$.'),
      xpHaz('dibujo', 'Con $T(x, y) = (x + y,\\; 2y)$, $\\mathbf{u} = (1, 0)$ y $\\mathbf{v} = (1, 1)$, arrastra la flecha naranja a **$T(\\mathbf{u}) + T(\\mathbf{v})$**.', { dib: sumaHaz, v: { x: 1, y: 3 }, alto: 204,
        manijas: asa(PR, [-1, -2], [5, 4]), cumple: v => v.x === Tu2[0] + Tv2[0] && v.y === Tu2[1] + Tv2[1], sol: { x: 3, y: 2 },
        lee: v => `Tu punto: $(${v.x}, ${v.y})$; $T(\\mathbf{u}) + T(\\mathbf{v}) = (1, 0) + (2, 2)$`,
        dice: v => (v.x === 3 && v.y === 2 ? 'Es la diagonal de T(u) y T(v): la suma de las imágenes.' : 'Busca la punta del paralelogramo que arman T(u) y T(v).') },
        '$T(\\mathbf{u}) + T(\\mathbf{v}) = (1, 0) + (2, 2) = (3, 2)$, y en efecto $T(2, 1) = (3, 2)$.')],
    ['Lo que no es lineal',
      xpMira('dibujo', 'Correr todo el plano un paso parece la transformación más sencilla. ¿Es lineal?', { dib: corre, v: { c: 0, f: 0 }, alto: 196 }, [
        ['Correr el plano es sumar el mismo vector b a cada punto: S(x) = x + b.', { c: 0 }],
        ['Pero así el origen se mueve: S(0) = b, que no es el vector cero.', { c: 2 }, '$S(\\mathbf{0}) = \\mathbf{b} \\neq \\mathbf{0}$'],
        ['Y la suma falla: S(u + v) suma una b, pero S(u) + S(v) suma dos.', { f: 1 }],
        ['Toda transformación lineal deja quieto el origen, porque T(0) = T(0·v) = 0·T(v).', { c: 0, f: 0 }, '$T(\\mathbf{0}) = \\mathbf{0}$'],
        ['Por eso es la primera prueba: si T(0) no es 0, T no es lineal.', {}],
      ], 'Si $T(\\mathbf{0}) \\neq \\mathbf{0}$, $T$ no es lineal: correr el plano no lo es.'),
      xpHaz('dibujo', '$T(x, y) = (2x + y,\\; y + c)$. Mueve $c$ hasta que el origen **quede quieto**, la primera condición para que $T$ sea lineal.', { dib: origen, v: { c: 2 }, metas: { c: 0 }, alto: 274,
        manijas: [{ k: 'c', min: -3, max: 3, paso: 1, et: 'c' }],
        lee: v => `$T(0, 0) = (0, ${sg(v.c)})$`,
        dice: v => (v.c === 0 ? 'T(0) = 0: el origen se queda quieto.' : 'El origen todavía se mueve.') },
        'Con $c = 0$, $T(0, 0) = (0, 0)$ y $T(x, y) = (2x + y,\\; y)$ es una matriz por $(x, y)$: lineal.')],
    ['La base decide todo',
      xpMira('dibujo', 'Si sabemos a dónde van $\\mathbf{e}_1$ y $\\mathbf{e}_2$, ¿sabemos a dónde va todo?', { dib: base, v: { t: 0, p: 0, c: 0 }, alto: 214 }, [
        ['El punto (2, 1) es dos pasos de e₁ y un paso de e₂.', { p: 1 }],
        ['Ahora aplica T: e₁ va a (1, 2), e₂ va a (−1, 1) y la rejilla entera se deforma con ellas.', { t: 1 }],
        ['El punto sigue siendo dos pasos y un paso, pero ahora de T(e₁) y de T(e₂).', { c: 1 }, '$T(2, 1) = 2T(\\mathbf{e}_1) + T(\\mathbf{e}_2) = (1, 5)$'],
        ['Así pasa con cualquier punto: T(x, y) = x·T(e₁) + y·T(e₂).', {}],
        ['Basta saber lo que T le hace a una base para saber lo que le hace a todo.', {}],
      ], 'Una transformación lineal queda decidida por las imágenes de una base.'),
      xpHaz('dibujo', '$T$ manda $\\mathbf{e}_1$ a $(2, 1)$ y $\\mathbf{e}_2$ a $(0, 1)$. Arrastra el punto a **$T(1, 2)$**.', { dib: baseHaz, v: { x: 0, y: 0 }, alto: 214,
        manijas: asa(P3, [-4, -2], [4, 6]), cumple: v => v.x === 2 && v.y === 3, sol: { x: 2, y: 3 },
        lee: v => `Tu punto: $(${v.x}, ${v.y})$`,
        dice: v => (v.x === 2 && v.y === 3 ? 'Un paso de T(e₁) y dos de T(e₂): (2, 3).' : 'Da un paso de T(e₁) y dos de T(e₂).') },
        '$T(1, 2) = 1\\cdot(2, 1) + 2\\cdot(0, 1) = (2, 3)$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un programa inclina las letras con una transformación lineal: $T(1, 0) = (1, 0)$ y $T(0, 1) = (1, 1)$. Arrastra el punto a donde va la **esquina $(2, 3)$**.', { dib: inclina, v: { x: 0, y: 0 }, alto: 180,
        manijas: asa(P4, [-2, -1], [6, 4]), cumple: v => v.x === 5 && v.y === 3, sol: { x: 5, y: 3 },
        lee: v => `Tu punto: $(${v.x}, ${v.y})$; $T(2, 3) = 2(1, 0) + 3(1, 1)$`,
        dice: v => (v.x === 5 && v.y === 3 ? 'La esquina inclinada: (5, 3).' : 'Dos veces T(1, 0) más tres veces T(0, 1).') },
        '$T(2, 3) = 2(1, 0) + 3(1, 1) = (5, 3)$: la altura se conserva y la esquina se corre 3 a la derecha.')],
  ], 'Una transformación lineal respeta sumas y escalares, deja quieto el origen y queda decidida por lo que le hace a una base.');
}
;
//#archivo js/explora-lin-25.js
// Álgebra Lineal · explicación de lin-25 «Matriz estándar y geometría del plano» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: las columnas de la matriz son las imágenes de e₁ y e₂, y con ellas se mueve todo el plano; girar y reflejar
// son matrices, y componer es multiplicar (el orden importa). Los ejemplos no son los de los ejercicios.
{
  const sg = n => String(n).replace(/-/g, '−');
  const r2 = x => Math.round(x * 100) / 100;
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
  const flP = (K, P, b, cls, et) => fl(K, P.X(0), P.Y(0), P.X(b[0]), P.Y(b[1]), cls, et);
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const mulv = (A, [x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
  const mulm = (A, B) => [[A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]], [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]];
  const malla = (K, P, M, n = 8) => {
    const im = ([x, y]) => [P.X(M[0][0] * x + M[0][1] * y), P.Y(M[1][0] * x + M[1][1] * y)];
    let h = '<g opacity="0.45">';
    for (let k = -n; k <= n; k++) { const a = im([k, -n]), b = im([k, n]), c = im([-n, k]), d = im([n, k]); h += K.l(a[0], a[1], b[0], b[1], 'la') + K.l(c[0], c[1], d[0], d[1], 'la'); }
    return `${h}</g>`;
  };
  const mat = (K, x, y, M, w = 30, h = 20) => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (x0, s) => K.pl([[x0 + 6 * s, y], [x0, y], [x0, y + H], [x0 + 6 * s, y + H]], 'lk-cb');
    return K.r(x - 8, y - 4, W + 16, H + 8, 'fc', 6) + c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), 's')).join('')).join('');
  };
  const LETRA = [[0, 0], [0, 2], [1.2, 2], [1.2, 1.6], [0.4, 1.6], [0.4, 1.2], [1, 1.2], [1, 0.8], [0.4, 0.8], [0.4, 0]];
  const F = (K, P, M, cls) => K.p(LETRA.map(q => mulv(M, q)).map(([x, y]) => [P.X(x), P.Y(y)]), cls);
  const Fb = (K, P, M, cls) => { const q = LETRA.map(q => mulv(M, q)).map(([x, y]) => [P.X(x), P.Y(y)]); return K.pl([...q, q[0]], cls); };
  const I = [[1, 0], [0, 1]];
  const mez = (A, B, t) => A.map((r, i) => r.map((a, j) => a + (B[i][j] - a) * t));
  const asas = P => [{ k: ['a', 'b'], min: [-2, -2], max: [2, 2], paso: 1, en: v => [P.X(v.a), P.Y(v.b)], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] },
    { k: ['c', 'd'], min: [-2, -2], max: [2, 2], paso: 1, en: v => [P.X(v.c), P.Y(v.d)], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] }];
  const Mc = v => [[v.a, v.c], [v.b, v.d]];

  // 1 · las columnas mandan: M = [[1, 2], [−1, 1]]
  const P1 = pl({ x0: -6, x1: 6, y0: -3, y1: 4 }, 190, 128, 22);
  const M1 = [[1, 2], [-1, 1]];
  const columnas = (v, K) => {
    const M = mez(I, M1, v.t), e1 = mulv(M, [1, 0]), e2 = mulv(M, [0, 1]);
    let h = rej(K, P1) + caja('xl25a', P1, malla(K, P1, M) + F(K, P1, M, 'fh'));
    h += flP(K, P1, e1, 'la gr', 'T(e₁)') + flP(K, P1, e2, 'lg gr', 'T(e₂)');
    return h + K.f(v.c, mat(K, 22, 14, M.map(r => r.map(r2)), 34, 22) + K.t(22, 80, 'columnas: T(e₁), T(e₂)', 's tm', 'start'));
  };
  const M1b = [[1, 0], [-1, 1]];
  const colHaz = (v, K) => rej(K, P1) + caja('xl25b', P1, malla(K, P1, Mc(v)) + F(K, P1, Mc(v), 'fh')) + flP(K, P1, [v.a, v.b], 'la gr', 'T(e₁)') + flP(K, P1, [v.c, v.d], 'lg gr', 'T(e₂)')
    + mat(K, 22, 14, Mc(v), 30, 22);

  // 2 · girar: [[cos θ, −sen θ], [sen θ, cos θ]]
  const P2 = pl({ x0: -4, x1: 4, y0: -3, y1: 3 }, 230, 104, 24);
  const gira = (v, K) => {
    const t = v.th * Math.PI / 180, c = r2(Math.cos(t)), s = r2(Math.sin(t)), R = [[c, -s], [s, c]], M = mez(R, [[-1, 0], [0, 1]], v.r);
    let h = rej(K, P2) + Fb(K, P2, I, 'lo d') + F(K, P2, M, 'fh') + flP(K, P2, mulv(M, [1, 0]), 'la gr', 'T(e₁)') + flP(K, P2, mulv(M, [0, 1]), 'lg gr', 'T(e₂)');
    h += mat(K, 22, 20, M.map(r => r.map(r2)), 40, 22);
    return h + K.t(22, 96, v.r > 0.5 ? 'espejo en el eje y' : `giro de ${Math.round(v.th)}°`, 's ta', 'start');
  };
  const giraHaz = (v, K) => {
    const t = v.th * Math.PI / 180, R = [[Math.round(Math.cos(t)), -Math.round(Math.sin(t))], [Math.round(Math.sin(t)), Math.round(Math.cos(t))]];
    return rej(K, P2) + Fb(K, P2, I, 'lo d') + F(K, P2, R, 'fh') + mat(K, 22, 20, R, 34, 22) + K.t(22, 96, `θ = ${v.th}°`, 's ta', 'start');
  };

  // 3 · componer: G gira 90°, E refleja en el eje x
  const P3 = pl({ x0: -4, x1: 4, y0: -3, y1: 3 }, 170, 110, 24);
  const G = [[0, -1], [1, 0]], E = [[1, 0], [0, -1]];
  const compone = (v, K) => {
    const pri = v.o > 0.5 ? E : G, seg = v.o > 0.5 ? G : E, M1 = mez(I, pri, v.a), M2 = mez(M1, mulm(seg, pri), v.b);
    let h = rej(K, P3) + Fb(K, P3, I, 'lm d') + F(K, P3, M2, 'fh') + Fb(K, P3, M2, 'la');
    h += K.t(12, 22, v.o > 0.5 ? 'primero E, luego G' : 'primero G, luego E', 's ta', 'start');
    return h + K.f(v.b, K.t(332, 22, v.o > 0.5 ? 'matriz GE' : 'matriz EG', 's to', 'end'));
  };

  // Problema: un brazo que gira 90° y alarga al doble
  const P4 = pl({ x0: -4, x1: 4, y0: -3, y1: 3 }, 170, 112, 26);
  const brazo = (v, K) => rej(K, P4) + caja('xl25c', P4, malla(K, P4, Mc(v)) + F(K, P4, Mc(v), 'fh')) + flP(K, P4, [v.a, v.b], 'la gr', 'T(e₁)') + flP(K, P4, [v.c, v.d], 'lg gr', 'T(e₂)')
    + mat(K, 22, 14, Mc(v), 30, 22);

  xpLec('lin-25', [
    ['Las columnas mandan',
      xpMira('dibujo', 'Toda transformación lineal del plano es una matriz. ¿De dónde salen sus números?', { dib: columnas, v: { t: 0, c: 0 }, alto: 220 }, [
        ['Mira solo dos flechas: e₁ = (1, 0) y e₂ = (0, 1). Con ellas se arma todo el plano.', { t: 0 }],
        ['Aplica T: e₁ va a (1, −1) y e₂ va a (2, 1). La rejilla y la F se deforman con ellas.', { t: 1 }],
        ['Esas dos flechas, puestas de pie, son las columnas de la matriz.', { c: 1 }, '$A = [\\,T(\\mathbf{e}_1)\\;\\; T(\\mathbf{e}_2)\\,]$'],
        ['Así A·(x, y) = x·T(e₁) + y·T(e₂): la matriz guarda lo que T le hace a la base.', {}],
        ['Para hallar la matriz de una T, basta preguntar a dónde van e₁ y e₂.', {}],
      ], 'La matriz estándar de $T$ tiene por columnas $T(\\mathbf{e}_1)$ y $T(\\mathbf{e}_2)$.'),
      xpHaz('dibujo', 'Una **cizalla vertical** deja $\\mathbf{e}_2$ quieto y baja $\\mathbf{e}_1$ una unidad. Arrastra $T(\\mathbf{e}_1)$ y $T(\\mathbf{e}_2)$ para armar su matriz.', { dib: colHaz, v: { a: 1, b: 0, c: 0, d: 1 }, alto: 220,
        manijas: asas(P1), cumple: v => v.a === 1 && v.b === -1 && v.c === 0 && v.d === 1, sol: { a: 1, b: -1, c: 0, d: 1 },
        lee: v => `Tu matriz: $\\begin{bmatrix} ${sg(v.a)} & ${sg(v.c)} \\\\ ${sg(v.b)} & ${sg(v.d)} \\end{bmatrix}$`,
        dice: v => (v.a === 1 && v.b === -1 && v.c === 0 && v.d === 1 ? 'e₁ bajó una unidad y e₂ se quedó: la F se inclina.' : 'e₂ no se mueve; e₁ baja una unidad.') },
        '$T(\\mathbf{e}_1) = (1, -1)$ y $T(\\mathbf{e}_2) = (0, 1)$ son las dos columnas de la matriz.')],
    ['Girar y reflejar',
      xpMira('dibujo', 'Un giro mueve $\\mathbf{e}_1$ y $\\mathbf{e}_2$ sobre el círculo. Sus columnas salen del coseno y el seno.', { dib: gira, v: { th: 0, r: 0 }, alto: 186 }, [
        ['Sin girar, la matriz es la identidad: e₁ y e₂ se quedan donde están.', { th: 0 }],
        ['Al girar 30°, e₁ va a (cos 30°, sen 30°) y e₂ a (−sen 30°, cos 30°).', { th: 30 }, '$R_\\theta = \\begin{bmatrix} \\cos\\theta & -\\operatorname{sen}\\theta \\\\ \\operatorname{sen}\\theta & \\cos\\theta \\end{bmatrix}$'],
        ['Con 90°, e₁ llega a e₂ y e₂ a −e₁: las entradas son 0, 1 y −1.', { th: 90 }],
        ['Con 180° todo se voltea: la matriz es −I.', { th: 180 }],
        ['Un espejo en el eje y deja e₂ y voltea e₁: columnas (−1, 0) y (0, 1). La F queda al revés.', { th: 0, r: 1 }],
      ], 'Un giro de $\\theta$ tiene columnas $(\\cos\\theta, \\operatorname{sen}\\theta)$ y $(-\\operatorname{sen}\\theta, \\cos\\theta)$.'),
      xpHaz('dibujo', 'Mueve $\\theta$ hasta que la matriz del giro sea $\\begin{bmatrix} 0 & 1 \\\\ -1 & 0 \\end{bmatrix}$.', { dib: giraHaz, v: { th: 0 }, metas: { th: 270 }, alto: 252,
        manijas: [{ k: 'th', min: 0, max: 330, paso: 30, et: 'θ' }],
        lee: v => `$\\theta = ${v.th}°$`,
        dice: v => (v.th === 270 ? 'e₁ baja a (0, −1): un giro de 270°, o 90° hacia la derecha.' : 'Mira a dónde debe ir e₁: la primera columna es (0, −1).') },
        'La primera columna, $(0, -1)$, es $\\mathbf{e}_1$ girado $270°$ (o $-90°$): $\\cos 270° = 0$ y $\\operatorname{sen} 270° = -1$.')],
    ['Componer es multiplicar',
      xpMira('dibujo', 'Hacer una transformación y luego otra es otra transformación. ¿Importa el orden?', { dib: compone, v: { a: 0, b: 0, o: 0 }, alto: 196 }, [
        ['G gira 90° y E refleja en el eje x. Primero aplica G a la F.', { a: 1 }],
        ['Ahora E: la F girada se refleja. El total es la matriz EG (lo primero va a la derecha).', { b: 1 }, '$(E \\circ G)(\\mathbf{x}) = EG\\,\\mathbf{x}$'],
        ['Empieza de nuevo, en el otro orden: primero E.', { o: 1, a: 0, b: 0 }],
        ['Y luego G. La F termina en otro lugar: GE no es EG.', { a: 1, b: 1 }],
        ['Componer es multiplicar matrices, y el orden importa.', {}],
      ], 'Hacer $A$ y luego $B$ es la matriz $BA$: lo primero va a la derecha, y en general $BA \\neq AB$.'),
      xpHaz('fichas', 'Primero se aplica $E$ (espejo en el eje $x$) y luego $G$ (giro de $90°$). Arrastra los factores de la **matriz total** en orden.', {
        slots: [{ x: 196, y: 70, w: 64, h: 42 }, { x: 266, y: 70, w: 64, h: 42 }],
        fichas: ['G', 'E', 'Gᵀ', 'I'], meta: ['G', 'E'], alto: 130,
        fondo: K => K.t(150, 76, 'total =', '', 'end') + K.t(231, 124, 'lo primero va a la derecha', 's tm') + K.t(170, 22, 'x → E → G', 's ta') },
        'El vector pasa primero por $E$ y luego por $G$: $G(E\\mathbf{x}) = (GE)\\mathbf{x}$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un brazo robótico **gira $90°$** a la izquierda y **alarga al doble** todo lo que toma. Arrastra $T(\\mathbf{e}_1)$ y $T(\\mathbf{e}_2)$ para armar su matriz.', { dib: brazo, v: { a: 1, b: 0, c: 0, d: 1 }, alto: 200,
        manijas: asas(P4), cumple: v => v.a === 0 && v.b === 2 && v.c === -2 && v.d === 0, sol: { a: 0, b: 2, c: -2, d: 0 },
        lee: v => `Tu matriz: $\\begin{bmatrix} ${sg(v.a)} & ${sg(v.c)} \\\\ ${sg(v.b)} & ${sg(v.d)} \\end{bmatrix}$`,
        dice: v => (v.a === 0 && v.b === 2 && v.c === -2 && v.d === 0 ? 'Girada y al doble: la F se levanta y crece.' : 'Gira cada flecha 90° y luego hazla el doble de larga.') },
        'Girado y al doble: $T(\\mathbf{e}_1) = (0, 2)$ y $T(\\mathbf{e}_2) = (-2, 0)$, es decir $2R_{90°}$.')],
  ], 'Las columnas de la matriz son las imágenes de la base; girar y reflejar son matrices, y componer es multiplicar.');
}
;
//#archivo js/explora-lin-26.js
// Álgebra Lineal · explicación de lin-26 «Núcleo e imagen» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: lo que una matriz aplasta al cero es el núcleo, lo que alcanza es la imagen (lo que generan sus columnas),
// y cada dimensión del dominio va a parar a uno de los dos. Los ejemplos no son los de los ejercicios.
{
  const sg = n => String(n).replace(/-/g, '−');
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
  const flP = (K, P, b, cls, et) => fl(K, P.X(0), P.Y(0), P.X(b[0]), P.Y(b[1]), cls, et);
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const mulv = (A, [x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
  const malla = (K, P, M, n = 8) => {
    const im = ([x, y]) => [P.X(M[0][0] * x + M[0][1] * y), P.Y(M[1][0] * x + M[1][1] * y)];
    let h = '<g opacity="0.45">';
    for (let k = -n; k <= n; k++) { const a = im([k, -n]), b = im([k, n]), c = im([-n, k]), d = im([n, k]); h += K.l(a[0], a[1], b[0], b[1], 'la') + K.l(c[0], c[1], d[0], d[1], 'la'); }
    return `${h}</g>`;
  };
  const recta = (K, P, d, cls) => K.l(P.X(-20 * d[0]), P.Y(-20 * d[1]), P.X(20 * d[0]), P.Y(20 * d[1]), cls);
  const mat = (K, x, y, M, w = 26, h = 20) => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (x0, s) => K.pl([[x0 + 6 * s, y], [x0, y], [x0, y + H], [x0 + 6 * s, y + H]], 'lk-cb');
    return K.r(x - 8, y - 4, W + 16, H + 8, 'fc', 6) + c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), 's')).join('')).join('');
  };
  const mez = (A, B, t) => A.map((r, i) => r.map((a, j) => a + (B[i][j] - a) * t));
  const I = [[1, 0], [0, 1]];
  const asa = P => [{ k: ['x', 'y'], min: [-3, -3], max: [3, 3], paso: 1, en: v => [P.X(v.x), P.Y(v.y)], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] }];

  // 1 · lo que se aplasta: A = [[2, 4], [1, 2]]
  const P1 = pl({ x0: -6, x1: 6, y0: -3, y1: 4 }, 190, 124, 22);
  const A1 = [[2, 4], [1, 2]];
  const aplasta = (v, K) => {
    const M = mez(I, A1, v.t), n = mulv(M, [-2, 1]);
    let h = rej(K, P1) + caja('xl26a', P1, malla(K, P1, M) + K.f(v.k, recta(K, P1, [-2, 1], 'lo d')));
    h += K.f(v.k, K.c(P1.X(n[0]), P1.Y(n[1]), 6, 'fO') + K.t(P1.X(n[0]) - 8, P1.Y(n[1]) - 8, v.t > 0.9 ? 'va al 0' : '(−2, 1)', 's to', 'end'));
    h += K.f(v.p, flP(K, P1, mulv(M, [1, 0]), 'la gr') + flP(K, P1, mulv(M, [-1, 1]), 'lg gr') + K.t(332, 26, v.t > 0.9 ? 'T(v) = T(v + n)' : 'v y v + n', 's ta', 'end'));
    return h + mat(K, 20, 14, A1) + K.t(332, 214, 'núcleo: la recta punteada', 's to', 'end');
  };
  const A1b = [[1, 3], [2, 6]];
  const aplHaz = (v, K) => rej(K, P1) + caja('xl26b', P1, malla(K, P1, A1b) + flP(K, P1, mulv(A1b, [v.x, v.y]), 'lf gr')) + flP(K, P1, [v.x, v.y], 'la gr', 'v') + mat(K, 20, 14, A1b)
    + K.t(332, 26, 'rojo: A·v', 's tf', 'end');
  const nucleo = A => v => (v.x || v.y) && mulv(A, [v.x, v.y]).every(c => c === 0);

  // 2 · lo que se alcanza: B = [[1, 2], [−1, −2]]
  const P2 = pl({ x0: -6, x1: 6, y0: -4, y1: 4 }, 190, 116, 20);
  const B2 = [[1, 2], [-1, -2]];
  const PTS = []; for (let x = -2; x <= 2; x++) for (let y = -1; y <= 1; y++) PTS.push([x, y]);
  const alcanza = (v, K) => {
    const M = mez(I, B2, v.t);
    let h = rej(K, P2) + caja('xl26c', P2, K.f(v.r, recta(K, P2, [1, -1], 'lo d')) + PTS.map(q => { const w = mulv(M, q); return K.c(P2.X(w[0]), P2.Y(w[1]), 3.5, 'fA'); }).join(''));
    h += K.f(v.c, flP(K, P2, [1, -1], 'lg gr', 'col 1') + flP(K, P2, [2, -2], 'lf gr d', 'col 2'));
    return h + mat(K, 20, 14, B2) + K.f(v.r, K.t(332, 26, 'imagen: una recta', 's to', 'end'));
  };
  const B2b = [[2, -1], [-4, 2]];
  const alcHaz = (v, K) => rej(K, P2) + flP(K, P2, [2, -4], 'lg gr', '') + flP(K, P2, [-1, 2], 'lf gr', '') + K.c(P2.X(v.x), P2.Y(v.y), 6, 'fO')
    + mat(K, 20, 14, B2b) + K.t(332, 26, '¿llega A·x a b?', 's tm', 'end');
  const enImagen = v => (v.x || v.y) && 2 * v.x + v.y === 0;

  // 3 · las cuentas cuadran: una matriz de 3 × 5
  const cuentas = (v, K) => {
    const r = Math.round(v.r), n = 5;
    let h = K.t(170, 20, 'dimensiones del dominio ℝ⁵', 's tm') + K.r(14, 128, 140, 60, 'fc', 8) + K.r(186, 128, 140, 60, 'fc', 8);
    h += K.t(84, 204, `núcleo: ${n - r}`, 's to') + K.t(256, 204, `imagen: ${r}`, 's ta');
    for (let i = 0; i < n; i++) {
      const im = i < r, x0 = 62 + i * 46, y0 = 46, x1 = im ? 200 + (i % 3) * 42 : 28 + ((i - r) % 3) * 42, y1 = 142;
      h += K.r(x0 + (x1 - x0) * v.m, y0 + (y1 - y0) * v.m, 34, 34, im ? 'fA' : 'fO', 6);
    }
    return h + K.f(v.s, K.t(170, 108, `${r} + ${n - r} = ${n}`, 'ta'));
  };

  // Problema: un sensor que no ve ciertas entradas
  const S4 = [[3, 1], [6, 2]];

  xpLec('lin-26', [
    ['Lo que se aplasta',
      xpMira('dibujo', 'Algunas matrices aplastan el plano. ¿Qué vectores desaparecen?', { dib: aplasta, v: { t: 0, k: 0, p: 0 }, alto: 222 }, [
        ['Esta matriz tiene columnas (2, 1) y (4, 2): la segunda es el doble de la primera.', {}],
        ['Al aplicarla, el plano entero se aplasta sobre una recta.', { t: 1 }],
        ['Una recta completa de vectores va a parar al cero: ese es el núcleo.', { k: 1 }, '$A(-2, 1) = (0, 0)$'],
        ['Si n está en el núcleo, v y v + n caen en el mismo lugar: T ya no los distingue.', { p: 1 }],
        ['Para una matriz, el núcleo es Nul A: las soluciones de Ax = 0.', {}, '$\\ker T = \\{\\mathbf{x} : A\\mathbf{x} = \\mathbf{0}\\}$'],
      ], 'El núcleo son los vectores que $T$ manda al cero; si tiene más que el cero, $T$ no es inyectiva.'),
      xpHaz('dibujo', 'Arrastra un vector $\\mathbf{v} \\neq \\mathbf{0}$ que $A = \\begin{bmatrix} 1 & 3 \\\\ 2 & 6 \\end{bmatrix}$ mande al **cero**.', { dib: aplHaz, v: { x: 1, y: 1 }, alto: 222,
        manijas: asa(P1), cumple: nucleo(A1b), sol: { x: -3, y: 1 },
        lee: v => { const w = mulv(A1b, [v.x, v.y]); return `$A(${sg(v.x)}, ${sg(v.y)}) = (${sg(w[0])}, ${sg(w[1])})$`; },
        dice: v => (nucleo(A1b)(v) ? 'A·v es el cero: v está en el núcleo.' : (v.x || v.y) ? 'A·v todavía no es el cero.' : 'El cero siempre va al cero: busca otro.') },
        '$x + 3y = 0$ (la segunda fila es el doble): sirve $(-3, 1)$ o $(3, -1)$. El núcleo es la recta $\\operatorname{gen}\\{(-3, 1)\\}$.')],
    ['Lo que se alcanza',
      xpMira('dibujo', '¿A qué vectores puede llegar $A\\mathbf{x}$?', { dib: alcanza, v: { t: 0, c: 0, r: 0 }, alto: 200 }, [
        ['A·x es x₁ veces la primera columna más x₂ veces la segunda: una combinación de columnas.', { c: 1 }, '$A\\mathbf{x} = x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2$'],
        ['Aquí las dos columnas, (1, −1) y (2, −2), están en la misma recta.', {}],
        ['Aplica la matriz a muchos puntos: todas las imágenes caen en esa recta.', { t: 1 }],
        ['Esa recta es la imagen: lo que generan las columnas.', { r: 1 }, '$\\operatorname{Im} T = \\operatorname{gen}\\{(1, -1)\\}$'],
        ['Un b fuera de la recta no se alcanza: Ax = b no tiene solución.', {}],
      ], 'La imagen de $T(\\mathbf{x}) = A\\mathbf{x}$ es el espacio que generan las columnas de $A$.'),
      xpHaz('dibujo', 'Con $A = \\begin{bmatrix} 2 & -1 \\\\ -4 & 2 \\end{bmatrix}$, arrastra un $\\mathbf{b} \\neq \\mathbf{0}$ que **sí** se alcance: que esté en la imagen.', { dib: alcHaz, v: { x: 1, y: 1 }, alto: 200,
        manijas: asa(P2), cumple: enImagen, sol: { x: 1, y: -2 },
        lee: v => `$\\mathbf{b} = (${sg(v.x)}, ${sg(v.y)})$`,
        dice: v => (enImagen(v) ? 'b está en la recta de las columnas: se alcanza.' : (v.x || v.y) ? 'b está fuera de la recta de las columnas.' : 'El cero siempre se alcanza: busca otro.') },
        'Las columnas $(2, -4)$ y $(-1, 2)$ están en la recta de $(1, -2)$: la imagen es esa recta, y $(1, -2)$ se alcanza.')],
    ['Las cuentas cuadran',
      xpMira('dibujo', 'Cada dimensión del dominio va a parar a uno de dos lugares.', { dib: cuentas, v: { m: 0, r: 2, s: 0 }, alto: 214 }, [
        ['Una matriz de 3 × 5 recibe vectores de ℝ⁵: entran cinco dimensiones.', {}],
        ['Con rango 2, dos dimensiones llegan a la imagen y las otras tres se aplastan en el núcleo.', { m: 1 }],
        ['Cada pivote es una dimensión de la imagen; cada variable libre, una del núcleo.', {}],
        ['Ninguna se pierde: rango + nulidad = número de columnas.', { s: 1 }, '$\\operatorname{rango} A + \\operatorname{nulidad} A = n$'],
        ['Si el rango fuera 3, al núcleo solo irían 2.', { r: 3 }],
      ], 'Rango más nulidad da la dimensión del dominio: el número de columnas.'),
      xpHaz('fichas', 'Una matriz de $3 \\times 8$ tiene **rango 2**. Arrastra la dimensión del dominio, el rango y la nulidad.', {
        slots: [{ x: 280, y: 30, w: 64, h: 36 }, { x: 280, y: 74, w: 64, h: 36 }, { x: 280, y: 118, w: 64, h: 36 }],
        fichas: ['8', '2', '6', '3', '5'], meta: ['8', '2', '6'], alto: 142,
        fondo: K => ['dominio', 'rango', 'nulidad'].map((e, i) => K.t(236, 35 + i * 44, e, 's', 'end')).join('') + K.t(20, 60, 'matriz 3 × 8', 'ta', 'start') + K.t(20, 84, 'rango 2', 's tm', 'start') },
        'El dominio es $\\mathbb{R}^8$ (una dimensión por columna). Rango 2, así que la nulidad es $8 - 2 = 6$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un sensor convierte una entrada $(x, y)$ en $(3x + y,\\; 6x + 2y)$. Arrastra una entrada **distinta de cero** que el sensor no detecta: lee $(0, 0)$.', { dib: (v, K) => rej(K, P1) + caja('xl26d', P1, malla(K, P1, S4) + flP(K, P1, mulv(S4, [v.x, v.y]), 'lf gr')) + flP(K, P1, [v.x, v.y], 'la gr', 'entrada') + mat(K, 20, 14, S4) + K.t(332, 26, 'rojo: la lectura', 's tf', 'end'), v: { x: 1, y: 0 }, alto: 222,
        manijas: asa(P1), cumple: nucleo(S4), sol: { x: -1, y: 3 },
        lee: v => { const w = mulv(S4, [v.x, v.y]); return `Lectura: $(${sg(w[0])}, ${sg(w[1])})$`; },
        dice: v => (nucleo(S4)(v) ? 'El sensor lee cero: esa entrada está en el núcleo.' : (v.x || v.y) ? 'El sensor todavía lee algo.' : 'La entrada cero no cuenta: busca otra.') },
        '$3x + y = 0$ da $y = -3x$: entradas como $(-1, 3)$ o $(1, -3)$ son invisibles para el sensor. Por eso no es inyectivo.')],
  ], 'El núcleo es lo que se aplasta, la imagen lo que se alcanza, y rango más nulidad da la dimensión del dominio.');
}
;
//#archivo js/explora-lin-27.js
// Álgebra Lineal · explicación de lin-27 «Representación matricial» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: en otra base se cuenta con otra rejilla; las columnas de [T]_B son las imágenes de la base contadas en esa
// rejilla; con polinomios la matriz multiplica coeficientes, y cambiar de base es P⁻¹AP. Los ejemplos no son los de los ejercicios.
{
  const sg = n => String(n).replace(/-/g, '−');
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
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const mulv = (A, [x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
  const mat = (K, x, y, M, w = 26, h = 20) => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (x0, s) => K.pl([[x0 + 6 * s, y], [x0, y], [x0, y + H], [x0 + 6 * s, y + H]], 'lk-cb');
    return K.r(x - 8, y - 4, W + 16, H + 8, 'fc', 6) + c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), 's')).join('')).join('');
  };
  const comb = (B, c) => [c[0] * B[0][0] + c[1] * B[1][0], c[0] * B[0][1] + c[1] * B[1][1]];
  const rejB = (K, P, B, cls = 'la', n = 9) => {
    let h = '';
    for (let k = -n; k <= n; k++) { const a = comb(B, [k, -20]), b = comb(B, [k, 20]), c = comb(B, [-20, k]), d = comb(B, [20, k]); h += K.l(P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), k ? cls : 'lm') + K.l(P.X(c[0]), P.Y(c[1]), P.X(d[0]), P.Y(d[1]), k ? cls : 'lm'); }
    return `<g opacity="0.5">${h}</g>`;
  };
  const asaB = (P, B, k1, k2) => {
    const [[a, b], [c, d]] = B, D = a * d - b * c;
    return { k: [k1, k2], min: [-3, -3], max: [3, 3], paso: 1, en: v => { const q = comb(B, [v[k1], v[k2]]); return [P.X(q[0]), P.Y(q[1])]; },
      de: (x, y) => { const X = (x - P.ox) / P.u, Y = (P.oy - y) / P.u; return [(X * d - Y * c) / D, (a * Y - b * X) / D]; } };
  };
  const O = [0, 0];

  // 1 · contar en otra base: B = {(1, 0), (1, 2)}; T refleja en el eje x
  const P1 = pl({ x0: -5, x1: 6, y0: -3, y1: 4 }, 150, 126, 22);
  const B1 = [[1, 0], [1, 2]];
  const otra = (v, K) => {
    let h = rej(K, P1) + caja('xl27a', P1, K.f(v.g, rejB(K, P1, B1)));
    h += flP(K, P1, O, B1[0], 'lg gr', 'b₁') + flP(K, P1, O, B1[1], 'lg gr', 'b₂');
    h += K.f(v.c, flP(K, P1, O, [2, 0], 'la') + flP(K, P1, [2, 0], [3, 2], 'la') + K.c(P1.X(3), P1.Y(2), 5, 'fA') + K.t(P1.X(3) + 8, P1.Y(2) - 4, '(3, 2)', 's ta', 'start'));
    h += K.f(v.t, flP(K, P1, O, [1, -2], 'lo gr', 'T(b₂)'));
    return h + K.f(v.k, mat(K, 262, 14, [[1, 2], [0, -1]]) + K.t(262, 76, '[T]_B', 's to', 'start'));
  };
  const B1b = [[1, 0], [1, 1]];
  const otraHaz = (v, K) => {
    const w = comb(B1b, [v.a, v.b]);
    return rej(K, P1) + caja('xl27b', P1, rejB(K, P1, B1b)) + flP(K, P1, O, B1b[0], 'lg gr', 'b₁') + flP(K, P1, O, B1b[1], 'lg gr', 'b₂')
      + flP(K, P1, O, w, 'lo gr') + K.t(332, 22, `en B: (${sg(v.a)}, ${sg(v.b)})`, 's to', 'end');
  };

  // 2 · polinomios en columnas: T(p) = x·p′
  const FIL = [['1', '0', [0, 0, 0]], ['x', 'x', [0, 1, 0]], ['x²', '2x²', [0, 0, 2]]];
  const polis = (v, K) => {
    let h = K.t(20, 22, 'T(p) = x·p′ en P₂, base 1, x, x²', 's tm', 'start');
    FIL.forEach(([a, b, c], i) => { const y = 58 + i * 40, o = [v.a, v.b, v.c][i]; h += K.t(20, y, `T(${a})`, 'ta', 'start') + K.f(o, K.t(74, y, `= ${b}`, 'ta', 'start') + K.t(150, y, `→ (${c.join(', ')})`, 's tm', 'start')); });
    return h + K.f(v.m, mat(K, 236, 40, [[0, 0, 0], [0, 1, 0], [0, 0, 2]], 24, 24) + K.t(286, 150, '[T]', 's to'));
  };

  // 3 · cambio de base: A = [[3, 1], [0, 2]], B = {(1, 0), (1, −1)}
  const P3 = pl({ x0: -2, x1: 5, y0: -3, y1: 2 }, 70, 90, 24);
  const A3 = [[3, 1], [0, 2]], B3 = [[1, 0], [1, -1]];
  const cambio = (v, K) => {
    const s1 = 1 + 2 * v.t, s2 = 1 + v.t, q = [[0, 0], [s1, 0], [s1 + s2, -s2], [s2, -s2]].map(([x, y]) => [P3.X(x), P3.Y(y)]);
    let h = rej(K, P3) + K.p(q, 'fh') + flP(K, P3, O, [s1, 0], 'lg gr', 'b₁') + flP(K, P3, O, [s2, -s2], 'lo gr', 'b₂');
    h += K.t(12, 176, v.t > 0.9 ? 'A estira b₁ ×3 y b₂ ×2' : 'el cuadro de la base B', 's ta', 'start');
    const xs = [222, 296], et = ['B', 'normal'];
    h += K.f(v.d, xs.map((x, i) => K.r(x - 30, 30, 60, 24, 'fc', 6) + K.t(x, 46, et[i], 's')).join('') + K.ar(254, 36, 264, 36, 'lm') + K.ar(264, 50, 254, 50, 'lm')
      + K.t(259, 24, 'P', 's ta') + K.t(259, 66, 'P⁻¹', 's ta') + K.t(296, 84, 'A actúa aquí', 's tm'));
    return h + mat(K, 250, 110, A3) + K.t(236, 138, 'A =', 's tm', 'end');
  };
  const A3b = [[4, -1], [2, 1]], B3b = [[1, 1], [1, 2]];
  const P3b = pl({ x0: -3, x1: 6, y0: -1, y1: 7 }, 150, 150, 17);
  const diag = (v, K) => {
    const a = v.a, d = v.d, b1 = B3b[0], b2 = B3b[1];
    const mio = [[0, 0], b1.map(x => x * a), [b1[0] * a + b2[0] * d, b1[1] * a + b2[1] * d], b2.map(x => x * d)].map(([x, y]) => [P3b.X(x), P3b.Y(y)]);
    const r1 = mulv(A3b, b1), r2 = mulv(A3b, b2), real = [[0, 0], r1, [r1[0] + r2[0], r1[1] + r2[1]], r2].map(([x, y]) => [P3b.X(x), P3b.Y(y)]);
    return rej(K, P3b) + caja('xl27c', P3b, K.p(mio, 'fh') + K.pl([...real, real[0]], 'lo d')) + flP(K, P3b, O, b1, 'lg gr', 'b₁') + flP(K, P3b, O, b2, 'lg gr', 'b₂')
      + mat(K, 22, 14, A3b) + K.t(332, 22, 'punteado: la imagen real', 's to', 'end');
  };

  // Problema: un videojuego con coordenadas en diagonal
  const P4 = pl({ x0: -6, x1: 6, y0: -6, y1: 6 }, 200, 100, 15);
  const B4 = [[1, 1], [-1, 1]];
  const juego = (v, K) => {
    const w = comb(B4, [v.a, v.b]);
    return rej(K, P4) + caja('xl27d', P4, rejB(K, P4, B4, 'la', 7)) + flP(K, P4, O, B4[0], 'lg gr', 'b₁') + flP(K, P4, O, B4[1], 'lg gr', 'b₂')
      + K.c(P4.X(1), P4.Y(3), 5, 'fA') + K.t(P4.X(1) + 8, P4.Y(3) - 4, 'v', 's ta', 'start') + K.c(P4.X(w[0]), P4.Y(w[1]), 6, 'fO')
      + K.t(12, 22, '[v]_B = (2, 1)', 's ta', 'start') + K.t(12, 42, `tuyo: (${sg(v.a)}, ${sg(v.b)})`, 's to', 'start');
  };

  xpLec('lin-27', [
    ['Contar en otra base',
      xpMira('dibujo', 'Una base distinta es otra rejilla para contar. ¿Cómo se ve una transformación contada en ella?', { dib: otra, v: { g: 0, c: 0, t: 0, k: 0 }, alto: 210 }, [
        ['La base B = {(1, 0), (1, 2)} arma su propia rejilla, inclinada.', { g: 1 }],
        ['El punto (3, 2) es 2 pasos de b₁ y 1 paso de b₂: en B sus coordenadas son (2, 1).', { c: 1 }, '$[(3, 2)]_B = (2, 1)$'],
        ['Ahora T refleja en el eje x. b₁ no cambia: en B, T(b₁) = (1, 0).', { c: 0, t: 1 }],
        ['T(b₂) = (1, −2) es 2 pasos de b₁ y −1 de b₂: en B es (2, −1).', {}, '$(1, -2) = 2\\mathbf{b}_1 - \\mathbf{b}_2$'],
        ['Esas coordenadas, puestas de pie, son las columnas de [T]_B.', { k: 1 }, '$[T]_B = \\begin{bmatrix} 1 & 2 \\\\ 0 & -1 \\end{bmatrix}$'],
      ], 'La columna $j$ de $[T]_B$ es $T(\\mathbf{b}_j)$ contado en la rejilla de $B$.'),
      xpHaz('dibujo', '$T$ refleja en la recta $y = x$ y $B = \\{(1, 0), (1, 1)\\}$. Arrastra la flecha a $T(\\mathbf{b}_1) = (0, 1)$ por los **nudos de B**.', { dib: otraHaz, v: { a: 1, b: 0 }, alto: 210,
        manijas: [asaB(P1, B1b, 'a', 'b')], cumple: v => v.a === -1 && v.b === 1, sol: { a: -1, b: 1 },
        lee: v => `En $B$: $(${sg(v.a)}, ${sg(v.b)})$, el punto $${sg(v.a)}\\mathbf{b}_1 + ${v.b < 0 ? `(${sg(v.b)})` : v.b}\\mathbf{b}_2$`,
        dice: v => (v.a === -1 && v.b === 1 ? '(0, 1) = −b₁ + b₂: la primera columna de [T]_B es (−1, 1).' : 'Busca el nudo que cae en (0, 1).') },
        '$(0, 1) = -1\\cdot(1, 0) + 1\\cdot(1, 1)$: en $B$, $T(\\mathbf{b}_1)$ es $(-1, 1)$.')],
    ['Polinomios en columnas',
      xpMira('dibujo', 'Con polinomios pasa igual: la base es $1, x, x^2$ y las coordenadas son los coeficientes.', { dib: polis, v: { a: 0, b: 0, c: 0, m: 0 }, alto: 170 }, [
        ['Un polinomio a + bx + cx² de P₂ se guarda como tres números: (a, b, c).', {}],
        ['T(p) = x·p′. Al 1 le hace 0, porque su derivada es cero.', { a: 1 }],
        ['A x le hace x·1 = x, y a x² le hace x·2x = 2x².', { b: 1, c: 1 }],
        ['Cada imagen, en coeficientes, es una columna: [T] queda diagonal.', { m: 1 }],
        ['Ahora aplicar T es multiplicar: T(3 + x − x²) = x − 2x², es decir (0, 1, −2).', {}, '$[T]\\,(3, 1, -1) = (0, 1, -2)$'],
      ], 'Con la base $1, x, x^2$, una transformación de polinomios es una matriz que multiplica coeficientes.'),
      xpHaz('fichas', 'En $P_2$, T(p) = p + p′ (el polinomio más su derivada). Arrastra la **columna** de $[T]$ de cada vector de la base $1, x, x^2$.', {
        slots: [{ x: 90, y: 104, w: 92, h: 40 }, { x: 190, y: 104, w: 92, h: 40 }, { x: 290, y: 104, w: 92, h: 40 }],
        fichas: ['(1, 0, 0)', '(1, 1, 0)', '(0, 2, 1)', '(0, 1, 0)', '(1, 2, 1)'], meta: ['(1, 0, 0)', '(1, 1, 0)', '(0, 2, 1)'], alto: 140,
        fondo: K => ['T(1)', 'T(x)', 'T(x²)'].map((e, i) => K.t(90 + 100 * i, 72, e, 's tg')).join('') + K.t(170, 24, 'T(p) = p + p′', 'ta') },
        '$T(1) = 1$, $T(x) = x + 1$ y $T(x^2) = x^2 + 2x$: columnas $(1, 0, 0)$, $(1, 1, 0)$ y $(0, 2, 1)$.')],
    ['Cambiar de base',
      xpMira('dibujo', 'La misma transformación puede tener una matriz complicada en una base y una sencilla en otra.', { dib: cambio, v: { t: 0, d: 0 }, alto: 184 }, [
        ['En la base de siempre, A = [[3, 1], [0, 2]] mezcla las dos coordenadas.', {}],
        ['Mira la base B = {(1, 0), (1, −1)}: A estira b₁ al triple y b₂ al doble.', { t: 1 }, '$A\\mathbf{b}_1 = 3\\mathbf{b}_1,\\quad A\\mathbf{b}_2 = 2\\mathbf{b}_2$'],
        ['Contada en B, la transformación solo estira: [T]_B = diag(3, 2).', {}],
        ['Para pasar de una matriz a otra: P lleva de B a la base de siempre, A actúa y P⁻¹ regresa.', { d: 1 }, '$[T]_B = P^{-1}AP$'],
        ['Es la misma T vista con otros ojos: cambia la matriz, no la transformación.', {}],
      ], 'En otra base la matriz cambia a $P^{-1}AP$; una buena base la deja diagonal.'),
      xpHaz('dibujo', '$A = \\begin{bmatrix} 4 & -1 \\\\ 2 & 1 \\end{bmatrix}$ y $B = \\{(1, 1), (1, 2)\\}$. Elige cuánto se estira cada vector de $B$ para que tu figura cubra la **punteada**.', { dib: diag, v: { a: 1, d: 1 }, metas: { a: 3, d: 2 }, alto: 290,
        manijas: [{ k: 'a', min: -3, max: 3, paso: 1, et: 'a: estira b₁' }, { k: 'd', min: -3, max: 3, paso: 1, et: 'd: estira b₂' }],
        lee: v => `$[T]_B = \\begin{bmatrix} ${sg(v.a)} & 0 \\\\ 0 & ${sg(v.d)} \\end{bmatrix}$`,
        dice: v => (v.a === 3 && v.d === 2 ? 'b₁ se triplica y b₂ se duplica: [T]_B = diag(3, 2).' : 'Tu figura aún no cubre la imagen real.') },
        '$A(1, 1) = (3, 3) = 3\\mathbf{b}_1$ y $A(1, 2) = (2, 4) = 2\\mathbf{b}_2$: en $B$ la matriz es $\\operatorname{diag}(3, 2)$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un videojuego cuenta posiciones en $B = \\{(1, 1), (-1, 1)\\}$. El personaje en $[\\mathbf{v}]_B = (2, 1)$ se refleja en el eje $x$. Arrastra su **nueva posición** por los nudos de $B$.', { dib: juego, v: { a: 2, b: 1 }, alto: 200,
        manijas: [asaB(P4, B4, 'a', 'b')], cumple: v => v.a === -1 && v.b === -2, sol: { a: -1, b: -2 },
        lee: v => `En $B$: $(${sg(v.a)}, ${sg(v.b)})$`,
        dice: v => (v.a === -1 && v.b === -2 ? 'El reflejo de (1, 3) es (1, −3): en B, (−1, −2).' : 'v es (1, 3); su reflejo en el eje x es (1, −3). Búscalo en la rejilla.') },
        '$\\mathbf{v} = 2(1, 1) + (-1, 1) = (1, 3)$; reflejado, $(1, -3) = -1(1, 1) - 2(-1, 1)$: en $B$ es $(-1, -2)$.')],
  ], 'La matriz de $T$ en una base tiene por columnas las imágenes de la base, contadas en ella; cambiar de base es $P^{-1}AP$.');
}
;
//#archivo js/explora-lin-28.js
// Álgebra Lineal · explicación de lin-28 «Isomorfismos e inversas» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: la inversa deshace (al revés y en el orden contrario), y dos espacios de la misma dimensión son el mismo
// espacio con otro nombre: cuatro números pueden ser un vector, un polinomio o una matriz. Los ejemplos no son los de los ejercicios.
{
  const sg = n => String(n).replace(/-/g, '−');
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const mulv = (A, [x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
  const mulm = (A, B) => [[A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]], [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]];
  const mez = (A, B, t) => A.map((r, i) => r.map((a, j) => a + (B[i][j] - a) * t));
  const mat = (K, x, y, M, w = 26, h = 20) => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (x0, s) => K.pl([[x0 + 6 * s, y], [x0, y], [x0, y + H], [x0 + 6 * s, y + H]], 'lk-cb');
    return K.r(x - 8, y - 4, W + 16, H + 8, 'fc', 6) + c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), 's')).join('')).join('');
  };
  const LETRA = [[0, 0], [0, 2], [1.2, 2], [1.2, 1.6], [0.4, 1.6], [0.4, 1.2], [1, 1.2], [1, 0.8], [0.4, 0.8], [0.4, 0]];
  const F = (K, P, M, cls) => K.p(LETRA.map(q => mulv(M, q)).map(([x, y]) => [P.X(x), P.Y(y)]), cls);
  const Fb = (K, P, M, cls) => { const q = LETRA.map(q => mulv(M, q)).map(([x, y]) => [P.X(x), P.Y(y)]); return K.pl([...q, q[0]], cls); };
  const I = [[1, 0], [0, 1]];

  // 1 · deshacer: la cizalla A = [[1, 2], [0, 1]] y su inversa
  const P1 = pl({ x0: -3, x1: 6, y0: -1, y1: 3 }, 120, 150, 24);
  const A1 = [[1, 2], [0, 1]], A1i = [[1, -2], [0, 1]];
  const deshace = (v, K) => {
    const M = mulm(mez(I, A1i, v.u), mez(I, A1, v.t));
    return rej(K, P1) + Fb(K, P1, I, 'lo d') + caja('xl28a', P1, F(K, P1, M, 'fh') + Fb(K, P1, M, 'la'))
      + mat(K, 20, 14, A1) + K.t(12, 80, 'A', 's ta', 'start') + K.f(v.m, mat(K, 238, 14, A1i) + K.t(230, 80, 'A⁻¹', 's to', 'start'));
  };
  const A1b = [[1, 0], [3, 1]];
  const P1b = pl({ x0: -3, x1: 6, y0: -2, y1: 6 }, 120, 168, 19);
  const deshHaz = (v, K) => {
    const S = [[1, 0], [v.k, 1]], M = mulm(S, A1b);
    return rej(K, P1b) + Fb(K, P1b, I, 'lo d') + caja('xl28b', P1b, F(K, P1b, A1b, 'fg') + F(K, P1b, M, 'fh') + Fb(K, P1b, M, 'la'))
      + mat(K, 238, 14, A1b) + K.t(230, 80, 'A', 's ta', 'start') + K.t(12, 22, 'verde: A·F', 's tg', 'start');
  };

  // 2 · al revés y en el orden contrario: H estira al doble en x, G gira 90°
  const P2 = pl({ x0: -4, x1: 4, y0: -1, y1: 3 }, 170, 140, 26);
  const H = [[2, 0], [0, 1]], G = [[0, -1], [1, 0]], Hi = [[0.5, 0], [0, 1]], Gi = [[0, 1], [-1, 0]];
  const ETAPA = [I, H, mulm(G, H), mulm(Gi, mulm(G, H)), mulm(Hi, mulm(Gi, mulm(G, H)))];
  const ROT = ['la F', 'después de H', 'después de G', 'quitando G', 'quitando H'];
  const orden = (v, K) => {
    const k = Math.min(3, Math.floor(v.s)), M = mez(ETAPA[k], ETAPA[k + 1], v.s - k);
    return rej(K, P2) + Fb(K, P2, I, 'lo d') + F(K, P2, M, 'fh') + Fb(K, P2, M, 'la') + K.t(12, 22, ROT[Math.round(v.s)], 's ta', 'start')
      + K.t(332, 22, Math.round(v.s) <= 2 ? 'T = GH' : 'T⁻¹ = H⁻¹G⁻¹', 's to', 'end');
  };

  // 3 · mismo espacio, otro nombre: (2, −1, 0, 3)
  const NUM = [2, -1, 0, 3];
  const POS = [
    [[95, 96], [145, 96], [195, 96], [245, 96]],
    [[70, 96], [140, 96], [210, 96], [280, 96]],
    [[146, 74], [194, 74], [146, 122], [194, 122]],
  ];
  const ETQ = [['', '', '', ''], ['', 'x', 'x²', 'x³'], ['', '', '', '']];
  const formas = (v, K) => {
    const k = Math.min(1, Math.floor(v.f)), r = v.f - k, op = j => Math.max(0, 1 - Math.abs(v.f - j));
    let h = '';
    NUM.forEach((n, i) => { const [x0, y0] = POS[k][i], [x1, y1] = POS[k + 1][i], x = x0 + (x1 - x0) * r, y = y0 + (y1 - y0) * r; h += K.r(x - 18, y - 18, 36, 32, 'fA', 6) + K.t(x, y + 4, sg(n)); });
    h += K.f(op(0), K.t(70, 101, '(', 'B') + K.t(272, 101, ')', 'B') + K.t(170, 168, 'un vector de ℝ⁴', 'ta'));
    h += K.f(op(1), ETQ[1].map((e, i) => K.t(POS[1][i][0] + 22, POS[1][i][1] - 8, e, 's to', 'start')).join('') + K.t(170, 168, 'un polinomio de P₃: 2 − x + 3x³', 'ta'));
    h += K.f(op(2), K.pl([[132, 50], [122, 50], [122, 142], [132, 142]], 'lk-cb') + K.pl([[208, 50], [218, 50], [218, 142], [208, 142]], 'lk-cb') + K.t(170, 168, 'una matriz de 2 × 2', 'ta'));
    return h + K.t(170, 22, 'cuatro números libres', 's tm');
  };
  const P3 = pl({ x0: -3, x1: 3, y0: -3, y1: 4 }, 100, 116, 14);
  const recta = (v, K) => rej(K, P3) + caja('xl28c', P3, K.l(P3.X(-3), P3.Y(v.a - 3 * v.b), P3.X(3), P3.Y(v.a + 3 * v.b), 'la'))
    + K.t(200, 60, `p(x) = ${v.a || !v.b ? sg(v.a) : ''}${v.b ? `${v.a ? (v.b < 0 ? ' − ' : ' + ') : v.b < 0 ? '−' : ''}${Math.abs(v.b) === 1 ? '' : Math.abs(v.b)}x` : ''}`, 'ta', 'start')
    + K.t(200, 90, `en ℝ²: (${sg(v.a)}, ${sg(v.b)})`, 's tm', 'start');

  // Problema: calibrar un sensor con dos lecturas
  const P4 = pl({ x0: -3, x1: 3, y0: -2, y1: 8 }, 100, 150, 14);
  const calibra = (v, K) => {
    const q = x => v.a + v.b * x;
    return rej(K, P4) + caja('xl28d', P4, K.l(P4.X(-3), P4.Y(q(-3)), P4.X(3), P4.Y(q(3)), 'la'))
      + `<circle class="xl lo d" cx="${P4.X(-1)}" cy="${P4.Y(1)}" r="7"/><circle class="xl lo d" cx="${P4.X(1)}" cy="${P4.Y(5)}" r="7"/>`
      + K.t(190, 50, `p(−1) = ${sg(q(-1))}`, 's ta', 'start') + K.t(190, 72, `p(1) = ${sg(q(1))}`, 's ta', 'start') + K.t(190, 100, 'pedido: (1, 5)', 's to', 'start');
  };

  xpLec('lin-28', [
    ['Deshacer',
      xpMira('dibujo', 'Si una transformación deforma el plano, ¿hay otra que lo deje como estaba?', { dib: deshace, v: { t: 0, u: 0, m: 0 }, alto: 182 }, [
        ['La cizalla A inclina la F hacia la derecha: corre cada punto dos veces su altura.', { t: 1 }],
        ['Para deshacerla hay que correr lo mismo hacia la izquierda: esa es A⁻¹.', { m: 1 }],
        ['Aplica A⁻¹ después de A y la F vuelve exacta a su lugar.', { u: 1 }, '$A^{-1}A = I$'],
        ['Una matriz que aplasta no tiene inversa: dos puntos distintos cayeron en el mismo.', {}],
        ['Por eso T(x) = Ax es invertible justo cuando A lo es, y T⁻¹(x) = A⁻¹x.', {}, '$T^{-1}(\\mathbf{x}) = A^{-1}\\mathbf{x}$'],
      ], 'La inversa deshace: $T^{-1}(T(\\mathbf{v})) = \\mathbf{v}$, y para una matriz es $A^{-1}$.'),
      xpHaz('dibujo', '$A = \\begin{bmatrix} 1 & 0 \\\\ 3 & 1 \\end{bmatrix}$ sube cada punto tres veces su $x$. Elige $k$ para que $\\begin{bmatrix} 1 & 0 \\\\ k & 1 \\end{bmatrix}$ la **deshaga**.', { dib: deshHaz, v: { k: 0 }, metas: { k: -3 }, alto: 268,
        manijas: [{ k: 'k', min: -4, max: 4, paso: 1, et: 'k' }],
        lee: v => `$\\begin{bmatrix} 1 & 0 \\\\ ${sg(v.k)} & 1 \\end{bmatrix} A = \\begin{bmatrix} 1 & 0 \\\\ ${sg(v.k + 3)} & 1 \\end{bmatrix}$`,
        dice: v => (v.k === -3 ? 'Baja lo mismo que A subió: la F vuelve a su lugar.' : 'La F todavía no vuelve a la punteada.') },
        'Con $k = -3$ se baja lo mismo que $A$ subió: el producto da $I$. La inversa de una cizalla es la cizalla opuesta.')],
    ['Al revés y en orden contrario',
      xpMira('dibujo', 'Si $T$ hace dos cosas seguidas, ¿en qué orden se deshacen?', { dib: orden, v: { s: 0 }, alto: 176 }, [
        ['T primero estira al doble en horizontal: esa es H.', { s: 1 }],
        ['Y después gira 90°: esa es G. En total, T = GH.', { s: 2 }, '$T = GH$'],
        ['Para deshacerla, primero se quita lo último que se hizo: girar −90°.', { s: 3 }],
        ['Y luego se encoge a la mitad. La F vuelve a su sitio.', { s: 4 }, '$T^{-1} = H^{-1}G^{-1}$'],
        ['Como con medias y zapatos: lo último que te pones es lo primero que te quitas.', {}],
      ], 'La inversa de una composición va al revés y en orden contrario: $(GH)^{-1} = H^{-1}G^{-1}$.'),
      xpHaz('fichas', '$T$ hace primero $B$ y luego $A$, así que $T = AB$. Arrastra los factores de $T^{-1}$ **en orden**.', {
        slots: [{ x: 196, y: 70, w: 64, h: 42 }, { x: 266, y: 70, w: 64, h: 42 }],
        fichas: ['B⁻¹', 'A⁻¹', 'A', 'B'], meta: ['B⁻¹', 'A⁻¹'], alto: 130,
        fondo: K => K.t(150, 76, 'T⁻¹ =', '', 'end') + K.t(231, 124, 'lo que actúa primero, a la derecha', 's tm') + K.t(170, 22, 'x → B → A', 's ta') },
        'Se quita primero $A$ y luego $B$: $T^{-1} = B^{-1}A^{-1}$ (lo que actúa primero va a la derecha).')],
    ['Mismo espacio, otro nombre',
      xpMira('dibujo', 'Cuatro números pueden vestirse de tres formas distintas.', { dib: formas, v: { f: 0 }, alto: 180 }, [
        ['Estos cuatro números son un vector de ℝ⁴.', { f: 0 }],
        ['También pueden ser los coeficientes de un polinomio de P₃: 2 − x + 3x³.', { f: 1 }],
        ['O las entradas de una matriz de 2 × 2.', { f: 2 }],
        ['Sumar o multiplicar por un número da lo mismo en las tres formas: los espacios son isomorfos.', {}],
        ['Basta que tengan la misma dimensión, aquí 4.', {}, '$\\mathbb{R}^4 \\cong P_3 \\cong M_{2 \\times 2}$'],
      ], 'Un isomorfismo es una transformación lineal biyectiva; dos espacios lo son si tienen la misma dimensión.'),
      xpHaz('dibujo', 'Cada $p = a + bx$ de $P_1$ es el vector $(a, b)$ de $\\mathbb{R}^2$. Arma el polinomio que corresponde a **$(-1, 2)$**.', { dib: recta, v: { a: 0, b: 0 }, metas: { a: -1, b: 2 }, alto: 274,
        manijas: [{ k: 'a', min: -3, max: 3, paso: 1, et: 'a: término constante' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'b: coeficiente de x' }],
        lee: v => `$p(x) = ${sg(v.a)} + ${v.b < 0 ? `(${sg(v.b)})` : v.b}x$`,
        dice: v => (v.a === -1 && v.b === 2 ? 'p = −1 + 2x: el vector (−1, 2) con otro nombre.' : 'a es el número solo y b el que multiplica a x.') },
        'El primer número es el término constante y el segundo el coeficiente de $x$: $p(x) = -1 + 2x$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un sensor se calibra con una recta $p = a + bx$. Debe marcar **1** en $x = -1$ y **5** en $x = 1$: $T(p) = (p(-1), p(1)) = (1, 5)$. Encuentra $a$ y $b$.', { dib: calibra, v: { a: 0, b: 0 }, metas: { a: 3, b: 2 }, alto: 274,
        manijas: [{ k: 'a', min: -5, max: 5, paso: 1, et: 'a: término constante' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'b: pendiente' }],
        lee: v => `$T(p) = (${sg(v.a - v.b)}, ${sg(v.a + v.b)})$`,
        dice: v => (v.a === 3 && v.b === 2 ? 'Pasa por los dos aros: T⁻¹(1, 5) = 3 + 2x.' : 'La recta debe pasar por los dos aros.') },
        '$a - b = 1$ y $a + b = 5$: sumando, $2a = 6$. Así $a = 3$, $b = 2$ y $p = 3 + 2x$, la única recta con esas lecturas.')],
  ], 'La inversa deshace al revés y en orden contrario, y los espacios de igual dimensión son isomorfos.');
}
;
//#archivo js/explora-lin-29.js
// Álgebra Lineal · explicación de lin-29 «Valores y vectores propios» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: la mayoría de las flechas se tuercen; las pocas que no, son los vectores propios. Los ejemplos no son los
// de los ejercicios. Dibuja con piezas propias (corchetes, flechas de punta llena) iguales a las del kit LK.
{
  const sg = n => String(n).replace(/-/g, '−');
  const r2 = x => Math.round(x * 100) / 100;
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  // Flecha con punta llena; el rótulo toma el color de la línea.
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO' }, TXT = { la: 'ta', lg: 'tg', lf: 'tf', lo: 'to' };
  const fl = (K, x1, y1, x2, y2, cls, et = '') => {
    const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a), b = cls.split(' ')[0];
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[b] || 'fAi')
      + (et ? K.t(x2 + 12 * Math.cos(a) - 9 * Math.sin(a), y2 + 12 * Math.sin(a) + 9 * Math.cos(a) + 4, et, `s ${TXT[b] || 'ta'}`) : '');
  };
  // Recorta a un cuadro en unidades: [x, y].
  const cab = (P, x, y) => { const k = (c, a, b) => (c > 0 ? (b - 0.3) / c : c < 0 ? (a + 0.3) / c : Infinity), s = Math.min(1, k(x, P.x0, P.x1), k(y, P.y0, P.y1)); return [x * s, y * s]; };
  const flP = (K, P, [x, y], cls, et) => { const [a, b] = cab(P, x, y); return fl(K, P.X(0), P.Y(0), P.X(a), P.Y(b), cls, et); };
  const rec = (K, P, [dx, dy], cls) => { if (Math.hypot(dx, dy) < 1e-6) return ''; const a = cab(P, dx * 99, dy * 99), b = cab(P, -dx * 99, -dy * 99); return K.l(P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls); };
  // Matriz con corchetes: entradas ya escritas como texto.
  const mat = (K, x, y, M, w = 28, h = 20, et = '') => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (x0, s) => K.pl([[x0 + 6 * s, y], [x0, y], [x0, y + H], [x0 + 6 * s, y + H]], 'lk-cb');
    return (et ? K.t(x - 6, y + H / 2 + 5, et, 'tm', 'end') : '') + c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e))).join('')).join('');
  };
  const tarj = (K, x, y, M, w, h, et) => K.r(x - 8, y - 4, w * M[0].length + 30, h * M.length + 16, 'fc', 6) + mat(K, x, y, M, w, h, et);
  const mulv = (A, [x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];

  // 1 · flechas que no se tuercen: A = [[2, 1], [1, 2]], v gira
  const P1 = pl({ x0: -7, x1: 7, y0: -5, y1: 5 }, 170, 120, 20);
  const A1 = [[2, 1], [1, 2]];
  const gira = (v, K) => {
    const t = v.th * Math.PI / 180, u = [2 * Math.cos(t), 2 * Math.sin(t)], w = mulv(A1, u), cerca = Math.abs(u[0] * w[1] - u[1] * w[0]) < 0.05;
    return rej(K, P1) + K.f(v.rec, rec(K, P1, u, 'lo d')) + flP(K, P1, w, 'lf gr', 'A·v') + flP(K, P1, u, 'la gr', 'v') + tarj(K, 22, 10, A1, 24, 20, '')
      + K.t(332, 22, `v a ${Math.round(v.th)}°`, 's ta', 'end') + K.f(v.l, K.t(332, 40, cerca ? (v.th < 90 ? 'A·v = 3·v' : 'A·v = 1·v') : 'A·v se tuerce', `s ${cerca ? 'to' : 'tf'}`, 'end'));
  };
  const A1b = [[1, 1], [-2, 4]];
  const busca = (v, K) => { const w = mulv(A1b, [v.x, v.y]); return rej(K, P1) + rec(K, P1, [v.x, v.y], 'lo d') + flP(K, P1, w, 'lf gr', 'A·v') + flP(K, P1, [v.x, v.y], 'la gr', '') + tarj(K, 22, 10, A1b, 24, 20, ''); };

  // 2 · el polinomio característico: A = [[6, −2], [2, 1]]
  const A2 = [[6, -2], [2, 1]], c2 = (A, l) => (A[0][0] - l) * (A[1][1] - l) - A[0][1] * A[1][0];
  const graf = (K, A, l, x0 = 188) => {
    const GX = q => x0 + (q + 3) / 10 * (330 - x0), ys = []; for (let q = -3; q <= 7.001; q += 0.25) ys.push(c2(A, q));
    const lo = Math.min(...ys, 0), hi = Math.max(...ys, 0), GY = y => 180 - (y - lo) / (hi - lo) * 150;
    return K.l(x0, GY(0), 330, GY(0), 'lm') + K.pl(ys.map((y, i) => [GX(-3 + i * 0.25), GY(y)]), 'la') + K.c(GX(l), GY(c2(A, l)), 6, Math.abs(c2(A, l)) < 1e-9 ? 'fO' : 'fA')
      + K.t(x0, GY(0) + 14, '−3', 's tm', 'start') + K.t(330, GY(0) + 14, '7', 's tm', 'end') + K.t((x0 + 330) / 2, 16, 'det(A − λI)', 's tm');
  };
  const poli = (v, K) => {
    const l = r2(v.l), d = r2(c2(A2, l));
    return mat(K, 70, 26, [[sg(r2(6 - l)), '−2'], ['2', sg(r2(1 - l))]], 38, 22, 'A − λI =') + K.t(18, 100, `λ = ${sg(l)}`, 'ta', 'start')
      + K.t(18, 124, `det = ${sg(d)}`, Math.abs(d) < 1e-9 ? 'to' : 'tf', 'start') + K.f(v.g, graf(K, A2, l))
      + K.f(v.z, K.t(18, 160, 'λ² − 7λ + 10', 's tm', 'start') + K.t(18, 178, '= (λ − 2)(λ − 5)', 's tm', 'start'));
  };
  const A2b = [[1, 4], [1, 1]];
  const poli2 = (v, K) => { const d = c2(A2b, v.l); return mat(K, 70, 26, [[sg(1 - v.l), '4'], ['1', sg(1 - v.l)]], 38, 22, 'B − λI =') + K.t(18, 110, `det = ${sg(d)}`, d === 0 ? 'to' : 'tf', 'start') + graf(K, A2b, v.l); };

  // 3 · espacio propio y multiplicidades: de la cizalla [[2, 1], [0, 2]] a 2I
  const P3 = pl({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 104, 18);
  const malla = (K, P, M, n = 7) => {
    const im = ([x, y]) => [P.X(M[0][0] * x + M[0][1] * y), P.Y(M[1][0] * x + M[1][1] * y)];
    let h = '<g opacity="0.4">';
    for (let k = -n; k <= n; k++) { const a = im([k, -n]), b = im([k, n]), c = im([-n, k]), d = im([n, k]); h += K.l(a[0], a[1], b[0], b[1], 'la') + K.l(c[0], c[1], d[0], d[1], 'la'); }
    return `${h}</g>`;
  };
  const multi = (v, K) => {
    const M = [[2, 1 - v.k], [0, 2]], todo = v.k > 0.5;
    let h = rej(K, P3) + malla(K, P3, M) + tarj(K, 22, 10, [['2', sg(r2(1 - v.k))], ['0', '2']], 26, 20, '');
    h += K.f(v.r * (1 - v.k), K.l(P3.X(-7), P3.Y(0), P3.X(7), P3.Y(0), 'lo gr') + K.t(332, 98, 'Nul(A − 2I): una recta', 's to', 'end'));
    h += K.f(v.r * v.k, K.r(P3.X(-7), P3.Y(4), 14 * 18, 8 * 18, 'fh', 0) + K.t(332, 194, 'Nul(A − 2I): todo el plano', 's to', 'end'));
    return h + K.f(v.s, K.t(332, 24, todo ? 'algebraica 2, geométrica 2' : 'algebraica 2, geométrica 1', 's tm', 'end'))
      + K.f(v.t, K.t(170, 214, 'suma de los λ = traza; producto = det', 's ta'));
  };

  // Problema: un filtro de imagen
  const A4 = [[4, -2], [1, 1]];
  const filtro = (v, K) => { const w = mulv(A4, [v.x, v.y]); return rej(K, P1) + rec(K, P1, [v.x, v.y], 'lo d') + flP(K, P1, w, 'lf gr', 'A·v') + flP(K, P1, [v.x, v.y], 'la gr', '') + tarj(K, 22, 10, A4, 24, 20, ''); };
  const propio = (A, l) => v => (v.x || v.y) && mulv(A, [v.x, v.y]).every((c, i) => c === l * [v.x, v.y][i]);
  const mano = [{ k: ['x', 'y'], min: [-3, -3], max: [3, 3], paso: 1, en: v => [P1.X(v.x), P1.Y(v.y)], de: (x, y) => [(x - P1.ox) / P1.u, (P1.oy - y) / P1.u] }];
  const leeAv = A => v => { const w = mulv(A, [v.x, v.y]); return `$A(${v.x}, ${v.y}) = (${w[0]}, ${w[1]})$`; };

  xpLec('lin-29', [
    ['Flechas que no se tuercen',
      xpMira('dibujo', 'Una matriz mueve las flechas del plano. Mira qué le pasa a $A\\mathbf{v}$ mientras $\\mathbf{v}$ gira.', { dib: gira, v: { th: 0, rec: 0, l: 0 }, alto: 232 }, [
        ['Una matriz manda cada flecha a otra: casi siempre A·v apunta hacia otro lado.', { th: 0 }],
        ['Si giramos v, A·v gira también, pero con otro ángulo: se tuerce.', { th: 100 }],
        ['En 45° pasa algo raro: A·v cae justo sobre la recta de v.', { th: 45, rec: 1, l: 1 }, '$A(1, 1) = (3, 3) = 3(1, 1)$'],
        ['Ahí A no tuerce la flecha: la estira 3 veces. v es un vector propio y 3, su valor propio.', {}],
        ['En 135° ocurre otra vez, ahora sin estirar: el valor propio es 1.', { th: 135 }, '$A(-1, 1) = (-1, 1)$'],
        ['El vector cero no cuenta: A·0 = λ·0 vale con cualquier número.', {}],
      ], 'Un vector propio no cambia de recta: $A\\mathbf{v} = \\lambda\\mathbf{v}$ con $\\mathbf{v} \\neq \\mathbf{0}$.'),
      xpHaz('dibujo', 'Con $A = \\begin{bmatrix} 1 & 1 \\\\ -2 & 4 \\end{bmatrix}$, arrastra $\\mathbf{v}$ hasta que $A$ lo **triplique**: $A\\mathbf{v} = 3\\mathbf{v}$.', { dib: busca, v: { x: 1, y: 0 }, alto: 232,
        manijas: mano, cumple: propio(A1b, 3), sol: { x: 1, y: 2 }, lee: leeAv(A1b),
        dice: v => (propio(A1b, 3)(v) ? 'A·v es el triple de v: vector propio con λ = 3.' : (v.x || v.y) ? 'A·v todavía no es el triple de v.' : 'El cero no cuenta como vector propio.') },
        '$A(1, 2) = (1 + 2,\\ -2 + 8) = (3, 6) = 3(1, 2)$.')],
    ['El polinomio característico',
      xpMira('dibujo', 'Girar flechas no alcanza. Hay una cuenta que encuentra todos los $\\lambda$ de una vez.', { dib: poli, v: { l: 0, g: 0, z: 0 }, alto: 200 }, [
        ['Pedir A·v = λ·v es pedir (A − λI)·v = 0 con v distinto de cero.', {}, '$A\\mathbf{v} = \\lambda\\mathbf{v} \\iff (A - \\lambda I)\\mathbf{v} = \\mathbf{0}$'],
        ['Eso solo pasa si A − λI aplasta alguna flecha: si su determinante es cero.', {}],
        ['Al mover λ cambia la diagonal de A − λI, y su determinante dibuja una parábola.', { l: 3.5, g: 1 }],
        ['En λ = 2 el determinante vale cero: 2 es valor propio.', { l: 2 }, '$(6 - 2)(1 - 2) + 4 = 0$'],
        ['En λ = 5 también se anula. Son las dos raíces del polinomio característico.', { l: 5, z: 1 }, '$\\det(A - \\lambda I) = \\lambda^2 - 7\\lambda + 10$'],
        ['Los valores propios son las raíces de det(A − λI). Después, cada vector propio sale de (A − λI)·v = 0.', {}],
      ], 'Los valores propios son las raíces de $\\det(A - \\lambda I) = 0$.'),
      xpHaz('dibujo', 'Con $B = \\begin{bmatrix} 1 & 4 \\\\ 1 & 1 \\end{bmatrix}$, mueve $\\lambda$ hasta el valor propio **positivo**: donde $\\det(B - \\lambda I) = 0$.', { dib: poli2, v: { l: 0 }, metas: { l: 3 }, alto: 246,
        manijas: [{ k: 'l', min: -3, max: 6, paso: 1, et: 'λ' }],
        lee: v => `$\\det(B - ${v.l < 0 ? `(${v.l})` : v.l}I) = (1 - ${v.l < 0 ? `(${v.l})` : v.l})^2 - 4 = ${c2(A2b, v.l)}$`,
        dice: v => (c2(A2b, v.l) === 0 ? (v.l > 0 ? 'Se anula: λ = 3 es valor propio de B.' : 'Se anula, pero ese es el negativo.') : 'El determinante todavía no es cero.') },
        '$(1 - \\lambda)^2 - 4 = 0$ da $1 - \\lambda = \\pm 2$: $\\lambda = 3$ o $\\lambda = -1$.')],
    ['Espacio propio y multiplicidades',
      xpMira('dibujo', 'Un valor propio puede repetirse. ¿Cuántas direcciones propias trae?', { dib: multi, v: { k: 0, r: 0, s: 0, t: 0 }, alto: 222 }, [
        ['En una triangular, A − λI también lo es: su determinante es el producto de la diagonal.', {}, '$\\det(A - \\lambda I) = (2 - \\lambda)^2$'],
        ['Por eso sus valores propios se leen en la diagonal. Aquí λ = 2 sale dos veces: algebraica 2.', { s: 1 }],
        ['Sus vectores propios, con el cero, forman Nul(A − 2I): esta vez es solo una recta. Geométrica 1.', { r: 1 }],
        ['Si la entrada de arriba se vuelve 0, A = 2I y todo vector es propio: la geométrica sube a 2.', { k: 1 }],
        ['La geométrica siempre está entre 1 y la algebraica.', {}],
        ['Los λ suman la traza y multiplicados dan el determinante. Si un λ es 0, A no es invertible.', { t: 1 }, '$\\lambda_1 + \\lambda_2 = \\operatorname{tr} A,\\quad \\lambda_1\\lambda_2 = \\det A$'],
      ], 'El espacio propio es $\\operatorname{Nul}(A - \\lambda I)$; su dimensión es la multiplicidad geométrica.'),
      xpHaz('fichas', 'Para $\\begin{bmatrix} 4 & 0 & 1 \\\\ 0 & 4 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$ arrastra el valor propio repetido, el simple, la traza y el determinante.', {
        slots: [{ x: 280, y: 28, w: 70, h: 36 }, { x: 280, y: 72, w: 70, h: 36 }, { x: 280, y: 116, w: 70, h: 36 }, { x: 280, y: 160, w: 70, h: 36 }],
        fichas: ['4', '1', '9', '16', '8', '5'], meta: ['4', '1', '9', '16'], alto: 184,
        fondo: K => mat(K, 20, 40, [[4, 0, 1], [0, 4, 0], [0, 0, 1]], 24, 22) + ['repetido', 'simple', 'traza', 'det'].map((e, i) => K.t(236, 33 + i * 44, e, 's', 'end')).join('') },
        'Diagonal $4, 4, 1$: el 4 se repite y el 1 es simple. Traza $4 + 4 + 1 = 9$ y determinante $4 \\cdot 4 \\cdot 1 = 16$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un filtro de imagen aplica $A = \\begin{bmatrix} 4 & -2 \\\\ 1 & 1 \\end{bmatrix}$ a cada píxel. Arrastra la flecha a una dirección que el filtro no inclina y **estira al triple**.', { dib: filtro, v: { x: 0, y: 1 }, alto: 232,
        manijas: mano, cumple: propio(A4, 3), sol: { x: 2, y: 1 }, lee: leeAv(A4),
        dice: v => (propio(A4, 3)(v) ? 'Las líneas en esa dirección solo se alargan al triple.' : propio(A4, 2)(v) ? 'Esa dirección tampoco se inclina, pero se estira al doble.' : 'El filtro todavía inclina esa flecha.') },
        '$A(2, 1) = (8 - 2,\\ 2 + 1) = (6, 3) = 3(2, 1)$: las líneas en la dirección $(2, 1)$ conservan su dirección y triplican su largo.')],
  ], 'Los vectores propios son las direcciones que una matriz no tuerce; los valores propios, las raíces de $\\det(A - \\lambda I)$.');
}
;
//#archivo js/explora-lin-30.js
// Álgebra Lineal · explicación de lin-30 «Diagonalización» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: en la rejilla de los vectores propios la matriz solo estira. Los ejemplos no son los de los ejercicios.
{
  const sg = n => String(n).replace(/-/g, '−');
  const r2 = x => Math.round(x * 100) / 100;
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
  // La rejilla entera transformada por M (interpolada con t desde la identidad).
  const malla = (K, P, M, t = 1, n = 7, cls = 'la', op = 0.4) => {
    const A = [[1 + (M[0][0] - 1) * t, M[0][1] * t], [M[1][0] * t, 1 + (M[1][1] - 1) * t]], im = ([x, y]) => [P.X(A[0][0] * x + A[0][1] * y), P.Y(A[1][0] * x + A[1][1] * y)];
    let h = `<g opacity="${op}">`;
    for (let k = -n; k <= n; k++) { const a = im([k, -n]), b = im([k, n]), c = im([-n, k]), d = im([n, k]); h += K.l(a[0], a[1], b[0], b[1], cls) + K.l(c[0], c[1], d[0], d[1], cls); }
    return `${h}</g>`;
  };
  const cuad = (K, P, u, w, cls) => K.p([[0, 0], u, [u[0] + w[0], u[1] + w[1]], w].map(([x, y]) => [P.X(x), P.Y(y)]), cls);

  // 1 · en la base propia solo se estira: A = [[1, 2], [0, 3]], propios (1, 0) con 1 y (1, 1) con 3
  const P1 = pl({ x0: -8, x1: 8, y0: -4, y1: 5 }, 170, 108, 18);
  const A1 = [[1, 2], [0, 3]];
  const base = (v, K) => {
    const T = ([x, y]) => [x + 2 * y * v.t, (1 + 2 * v.t) * y], e1 = T([1, 0]), e2 = T([0, 1]), p2 = T([1, 1]);
    let h = rej(K, P1) + malla(K, P1, A1, v.t, 8, 'la', 0.25 * (1 - v.e));
    h += K.f(1 - v.e, cuad(K, P1, e1, e2, 'fa') + flP(K, P1, [0, 0], e1, 'la gr', '') + flP(K, P1, [0, 0], e2, 'la gr', ''));
    h += K.f(v.e, cuad(K, P1, [1, 0], p2, 'fh') + flP(K, P1, [0, 0], [1, 0], 'lg gr', '') + flP(K, P1, [0, 0], p2, 'lo gr', ''));
    h += mat(K, 24, 8, A1, 24, 20) + K.f(v.e, K.t(330, 22, `p₂ = (1, 1) → ${sg(r2(p2[0]))}, ${sg(r2(p2[1]))}`, 's to', 'end') + K.t(330, 40, 'p₁ = (1, 0) se queda', 's tg', 'end'));
    return h + K.f(v.d, K.t(170, 202, 'en la base propia: D = diag(1, 3)', 's ta'));
  };
  const estira = (v, K) => { const q = [v.l, v.l]; return rej(K, P1) + K.l(P1.X(-5), P1.Y(-5), P1.X(5), P1.Y(5), 'lo d') + flP(K, P1, [0, 0], q, 'lf gr', 'λ·p') + flP(K, P1, [0, 0], [1, 1], 'la gr', 'p') + mat(K, 24, 8, [[2, 1], [1, 2]], 24, 20) + K.t(330, 22, `λ = ${sg(v.l)}`, 's tf', 'end'); };

  // 2 · A = PDP⁻¹: tres viajes
  const viaje = (v, K) => {
    const P = [[1, 1], [0, 1]], D = [[1, 0], [0, 3]], Pi = [[1, -1], [0, 1]], on = k => (v.k === k ? 'fh' : '');
    let h = '';
    [[24, P, 'P'], [128, D, 'D'], [232, Pi, 'P⁻¹']].forEach(([x, M, et], i) => {
      const c = on(i + 1); if (c) h += K.r(x - 8, 30, 86, 64, c, 8);
      h += mat(K, x, 38, M, 24, 20) + K.t(x + 31, 116, et, 'ta');
    });
    h += K.t(170, 20, 'A = P · D · P⁻¹  (se lee de derecha a izquierda)', 's tm');
    const dice = ['', 'P regresa a la rejilla de siempre', 'D estira: ×1 en p₁ y ×3 en p₂', 'P⁻¹ pasa x a coordenadas propias'][v.k] || '';
    return h + K.t(170, 146, dice, 's to') + K.f(v.z, K.t(170, 172, 'AP = PD: A·(columna k) = dₖ·(columna k)', 's ta'));
  };

  // 3 · cuándo falla: [[2, 1], [0, 2 + s]] con s de 1 a 0
  const P3 = pl({ x0: -8, x1: 8, y0: -4, y1: 4 }, 170, 100, 18);
  const falla = (v, K) => {
    const k = 2 + v.s, M = [[2, 1], [0, k]], d = [1, k - 2];
    let h = rej(K, P3) + malla(K, P3, M, 1, 8, 'la', 0.3) + K.l(P3.X(-8), P3.Y(0), P3.X(8), P3.Y(0), 'lo gr');
    if (v.s > 0.02) { const m = Math.min(4 / Math.abs(d[1]), 8); h += K.l(P3.X(-m * d[0]), P3.Y(-m * d[1]), P3.X(m * d[0]), P3.Y(m * d[1]), 'lo gr d'); }
    h += K.r(16, 4, 86, 58, 'fc', 6) + mat(K, 24, 8, [[2, 1], [0, sg(r2(k))]], 24, 20);
    return h + K.t(330, 22, v.s > 0.02 ? 'dos direcciones propias' : 'una sola dirección propia', `s ${v.s > 0.02 ? 'to' : 'tf'}`, 'end') + K.f(v.z, K.t(330, 40, 'no alcanza para P', 's tf', 'end'));
  };

  // 4 · potencias: x = p₁ + p₂ con p₁ = (1, 0) (λ = 2) y p₂ = (0, 1) (λ = 1)… sobre una rejilla
  const P4 = pl({ x0: -1, x1: 17, y0: -1, y1: 3 }, 22, 150, 17);
  const pot = (v, K) => {
    let h = rej(K, P4);
    for (let j = 0; j <= Math.floor(v.k + 1e-9); j++) h += K.c(P4.X(2 ** j), P4.Y(1), 5, 'fA') + K.t(P4.X(2 ** j), P4.Y(1) - 10, `A${'⁰¹²³⁴'[j]}x`, 's ta');
    const q = 2 ** v.k;
    h += K.c(P4.X(q), P4.Y(1), 7, 'fO') + K.t(170, 22, 'Aᵏx = 2ᵏ·(1, 0) + 1ᵏ·(0, 1)', 's tm') + K.t(170, 42, `k = ${sg(r2(v.k))}: (${sg(r2(q))}, 1)`, 's to');
    return h + K.f(v.z, mat(K, 24, 56, [['2ᵏ', 0], [0, '1ᵏ']], 30, 20, '') + K.t(150, 86, 'Dᵏ: se eleva la diagonal', 's ta', 'start'));
  };
  const pot2 = (v, K) => { const y = 3 ** v.k - 1; return K.t(170, 30, `Aᵏx₀ = 3ᵏ·(0, 1) + (1, −1) = (1, ${sg(y)})`, 's ta') + K.l(30, 120, 310, 120, 'lm') + K.c(30 + Math.min(1, y / 30) * 280, 120, 7, y === 26 ? 'fO' : 'fA') + K.l(30 + 26 / 30 * 280, 106, 30 + 26 / 30 * 280, 134, 'lo gr') + K.t(30 + 26 / 30 * 280, 152, '26', 's to') + K.t(30, 152, '0', 's tm'); };

  // Problema: un espejo oblicuo
  const P5 = pl({ x0: -6, x1: 6, y0: -3, y1: 5 }, 170, 132, 20);
  const espejo = (v, K) => rej(K, P5) + K.l(P5.X(-1.5), P5.Y(-3), P5.X(2.5), P5.Y(5), 'lo d') + flP(K, P5, [0, 0], [1, 2], 'lg gr', 'p₁') + flP(K, P5, [0, 0], [1, 0], 'la gr', 'p₂')
    + K.c(P5.X(2), P5.Y(2), 6, 'fk') + K.t(P5.X(2) + 10, P5.Y(2) - 6, '(2, 2)', 's', 'start') + K.c(P5.X(v.x), P5.Y(v.y), 4, 'fA') + K.t(330, 20, 'p₁: λ = 1    p₂: λ = −1', 's tm', 'end');

  xpLec('lin-30', [
    ['En la base propia solo se estira',
      xpMira('dibujo', 'Con la rejilla de siempre, $A$ tuerce los cuadros. Con otra rejilla, ya no.', { dib: base, v: { t: 0, e: 0, d: 0 }, alto: 214 }, [
        ['A deforma la rejilla: el cuadrado unidad se vuelve un paralelogramo torcido.', { t: 1 }],
        ['Ahora usemos otra base: p₁ = (1, 0) y p₂ = (1, 1), los vectores propios de A.', { t: 0, e: 1 }],
        ['Al aplicar A, p₁ se queda igual y p₂ se estira 3 veces sin girar.', { t: 1 }, '$A(1, 1) = (3, 3) = 3(1, 1)$'],
        ['El paralelogramo de la base propia no se tuerce: solo se alarga en la dirección de p₂.', {}],
        ['Visto en esa base, A es una diagonal: multiplica una coordenada por 1 y la otra por 3.', { d: 1 }],
      ], 'En una base de vectores propios la matriz solo estira cada eje por su valor propio.'),
      xpHaz('dibujo', 'Con $\\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$, $\\mathbf{p} = (1, 1)$ es vector propio. Estira $\\mathbf{p}$ hasta donde lo manda la matriz: elige su $\\lambda$.', { dib: estira, v: { l: 1 }, metas: { l: 3 }, alto: 240,
        manijas: [{ k: 'l', min: -2, max: 5, paso: 1, et: 'λ' }],
        lee: v => `$${v.l < 0 ? `(${v.l})` : v.l}(1, 1) = (${v.l}, ${v.l})$`,
        dice: v => (v.l === 3 ? 'Justo: la matriz manda (1, 1) a (3, 3).' : `La matriz manda (1, 1) a (3, 3), no a (${sg(v.l)}, ${sg(v.l)}).`) },
        '$\\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}(1, 1) = (3, 3)$: $\\lambda = 3$.')],
    ['A = PDP⁻¹',
      xpMira('dibujo', 'La rejilla propia se escribe con matrices: $P$, $D$ y $P^{-1}$.', { dib: viaje, v: { k: 0, z: 0 }, alto: 186 }, [
        ['P guarda los vectores propios en columnas: (1, 0) y (1, 1).', { k: 1 }],
        ['D guarda los valores propios en el mismo orden: 1 y 3 en la diagonal.', { k: 2 }],
        ['P⁻¹ hace el viaje de ida: traduce un vector a coordenadas de la base propia.', { k: 3 }],
        ['Entonces A = PDP⁻¹: traducir, estirar cada eje y regresar.', { k: 2 }, '$A = PDP^{-1}$'],
        ['La clave es AP = PD: A por cada columna de P da esa columna por su valor propio.', { z: 1 }, '$AP = PD$'],
      ], '$A = PDP^{-1}$: $P$ con vectores propios en columnas, $D$ con sus valores propios en el mismo orden.'),
      xpHaz('fichas', 'Para $B = \\begin{bmatrix} 2 & 0 \\\\ 1 & 3 \\end{bmatrix}$ arma $P$ y $D$ poniendo **primero** $\\lambda = 3$.', {
        slots: [{ x: 78, y: 70, w: 70, h: 38 }, { x: 154, y: 70, w: 70, h: 38 }, { x: 246, y: 50, w: 46, h: 34 }, { x: 300, y: 92, w: 46, h: 34 }],
        fichas: ['(0, 1)', '(1, −1)', '3', '2', '(1, 1)', '5'], meta: ['(0, 1)', '(1, −1)', '3', '2'], alto: 124,
        fondo: K => K.t(116, 26, 'P', 'ta') + K.pl([[44, 46], [38, 46], [38, 94], [44, 94]], 'lk-cb') + K.pl([[188, 46], [194, 46], [194, 94], [188, 94]], 'lk-cb')
          + K.t(273, 22, 'D', 'ta') + K.pl([[222, 30], [216, 30], [216, 112], [222, 112]], 'lk-cb') + K.pl([[324, 30], [330, 30], [330, 112], [324, 112]], 'lk-cb') + K.t(300, 55, '0', 'tm') + K.t(246, 97, '0', 'tm') },
        '$B - 3I$ pide $x = 0$: $(0, 1)$. $B - 2I$ pide $x + y = 0$: $(1, -1)$. Así $D = \\operatorname{diag}(3, 2)$, en el mismo orden.')],
    ['Cuándo falla',
      xpMira('dibujo', 'No toda matriz se diagonaliza. Mira qué pasa cuando dos valores propios se juntan.', { dib: falla, v: { s: 1, z: 0 }, alto: 200 }, [
        ['Con 2 y 3 en la diagonal hay dos valores propios distintos y dos rectas propias.', { s: 1 }],
        ['Si la esquina de abajo se acerca a 2, la segunda recta se va acostando sobre la primera.', { s: 0.4 }],
        ['Cuando llega a 2, las dos rectas se funden: queda una sola dirección propia.', { s: 0 }, '$A - 2I = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$'],
        ['λ = 2 es doble, pero su espacio propio mide 1. Falta una columna para P.', { z: 1 }],
        ['Regla: se diagonaliza si hay n vectores propios independientes. Valores distintos siempre bastan.', {}],
      ], 'Se diagonaliza si hay $n$ vectores propios independientes; falla si una multiplicidad geométrica se queda corta.'),
      xpHaz('fichas', 'Matriz $3 \\times 3$: $\\lambda = 1$ doble con $\\dim \\operatorname{Nul}(A - I) = 1$ y $\\lambda = 4$ simple. ¿Cuántas direcciones propias hay? ¿Se diagonaliza?', {
        slots: [{ x: 250, y: 30, w: 70, h: 38 }, { x: 250, y: 80, w: 70, h: 38 }],
        fichas: ['2', '3', 'sí', 'no'], meta: ['2', 'no'], alto: 104,
        fondo: K => K.t(200, 35, 'independientes', 's', 'end') + K.t(200, 85, '¿se diagonaliza?', 's', 'end') },
        'Uno de $\\lambda = 1$ y uno de $\\lambda = 4$: dos, y hacen falta tres. No se diagonaliza.')],
    ['Potencias sin multiplicar',
      xpMira('dibujo', 'Aplicar $A$ muchas veces es fácil en la base propia.', { dib: pot, v: { k: 0, z: 0 }, alto: 200 }, [
        ['x = (1, 1) suma dos vectores propios: (1, 0) con λ = 2 y (0, 1) con λ = 1.', {}],
        ['Cada vez que se aplica A, la parte de (1, 0) se duplica y la de (0, 1) se queda.', { k: 1 }],
        ['Después de 4 veces: 2⁴ = 16 en la primera coordenada, sin multiplicar matrices.', { k: 4 }, '$A^4\\mathbf{x} = 16(1, 0) + (0, 1)$'],
        ['En matrices: Aᵏ = PDᵏP⁻¹, y Dᵏ es elevar cada número de la diagonal.', { z: 1 }, '$A^k = PD^kP^{-1}$'],
        ['Así se calcula A⁵⁰ con tres productos, no con cincuenta.', {}],
      ], '$A^k = PD^kP^{-1}$: en la base propia cada coordenada se multiplica por $\\lambda^k$.'),
      xpHaz('dibujo', '$\\mathbf{x}_0 = (0, 1) + (1, -1)$, con $\\lambda = 3$ para $(0, 1)$ y $\\lambda = 1$ para $(1, -1)$. ¿Con cuántas aplicaciones de $A$ la segunda coordenada llega a **26**?', { dib: pot2, v: { k: 0 }, metas: { k: 3 }, alto: 226,
        manijas: [{ k: 'k', min: 0, max: 5, paso: 1, et: 'veces que se aplica A' }],
        lee: v => `$3^{${v.k}} - 1 = ${3 ** v.k - 1}$`,
        dice: v => (3 ** v.k - 1 === 26 ? 'Justo: 3³ − 1 = 26.' : `Con ${v.k} vale ${3 ** v.k - 1}.`) },
        '$A^k\\mathbf{x}_0 = 3^k(0, 1) + (1, -1) = (1,\\ 3^k - 1)$, y $3^3 - 1 = 26$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un espejo oblicuo deja fija $\\mathbf{p}_1 = (1, 2)$ y voltea $\\mathbf{p}_2 = (1, 0)$. Arrastra el **reflejo** de $(2, 2) = \\mathbf{p}_1 + \\mathbf{p}_2$.', { dib: espejo, v: { x: 2, y: -2 }, metas: { x: 0, y: 2 }, alto: 200,
        manijas: [{ k: ['x', 'y'], min: [-5, -3], max: [5, 4], paso: 1, en: v => [P5.X(v.x), P5.Y(v.y)], de: (x, y) => [(x - P5.ox) / P5.u, (P5.oy - y) / P5.u] }],
        lee: v => `$(${v.x}, ${v.y})$`,
        dice: v => (v.x === 0 && v.y === 2 ? 'Es el reflejo: p₁ se queda y p₂ cambia de signo.' : v.x === 2 && v.y === 2 ? 'Ese es el punto mismo, sin reflejar.' : 'Ahí no cae el reflejo: p₁ se conserva y p₂ se voltea.') },
        '$A(\\mathbf{p}_1 + \\mathbf{p}_2) = \\mathbf{p}_1 - \\mathbf{p}_2 = (1, 2) - (1, 0) = (0, 2)$. Dos reflejos dan $D^2 = I$.')],
  ], 'Diagonalizar es mirar la matriz en su base propia: allí solo estira, y las potencias son potencias de números.');
}
;
//#archivo js/explora-lin-31.js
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
;
//#archivo js/explora-lin-32.js
// Álgebra Lineal · explicación de lin-32 «Complemento ortogonal y bases ortonormales» (spec 2026-12-07-curso-algebra-lineal).
// Perpendicular = producto punto cero, el complemento ortogonal como lo que es perpendicular a todo W, las dimensiones que se
// reparten el espacio y las coordenadas que salen como sombras en una base ortogonal. Los ejemplos no son los de los ejercicios.
// Piezas de dibujo locales (el kit LK no está cargado aquí).
{
  const sg = n => String(n).replace(/-/g, '−');
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P, cada = 2) => {
    let h = '';
    for (let x = P.x0; x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = P.y0; y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    const yx = P.Y(0) + 13, xy = P.X(0) - 5;
    for (let x = P.x0; x <= P.x1; x++) if (x && x % cada === 0) h += K.t(P.X(x), yx, sg(x), 's tm');
    for (let y = P.y0; y <= P.y1; y++) if (y && y % cada === 0) h += K.t(xy, P.Y(y) + 4, sg(y), 's tm', 'end');
    return h;
  };
  const REL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fle = (K, x1, y1, x2, y2, cls = 'la') => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a), n = K.n;
    const base = cls.split(' ').find(c => REL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + `<polygon class="xf ${REL[base]}" points="${n(x2)},${n(y2)} ${n(bx - s * Math.sin(a))},${n(by + s * Math.cos(a))} ${n(bx + s * Math.sin(a))},${n(by - s * Math.cos(a))}"/>`;
  };
  const vec = (K, P, a, cls, et, b = [0, 0]) => fle(K, P.X(b[0]), P.Y(b[1]), P.X(b[0] + a[0]), P.Y(b[1] + a[1]), cls)
    + (et ? K.t(P.X(b[0] + a[0]) + 8, P.Y(b[1] + a[1]) - 6, et, `s t${cls[1]}`, 'start') : '');
  const esq = (K, P, a, b, s = 9) => {
    const u = [a[0] / Math.hypot(...a), -a[1] / Math.hypot(...a)], w = [b[0] / Math.hypot(...b), -b[1] / Math.hypot(...b)], O = [P.X(0), P.Y(0)];
    return K.pl([[O[0] + u[0] * s, O[1] + u[1] * s], [O[0] + (u[0] + w[0]) * s, O[1] + (u[1] + w[1]) * s], [O[0] + w[0] * s, O[1] + w[1] * s]], 'lm');
  };
  // Cámara 3D ortográfica (x a la derecha-adelante, y al fondo, z arriba).
  const p3 = (cx, cy, u, az = 35, el = 24) => {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    return ([x, y, z]) => [cx + (x * Math.cos(a) - y * Math.sin(a)) * u, cy - (z * Math.cos(e) - (x * Math.sin(a) + y * Math.cos(a)) * Math.sin(e)) * u];
  };

  // 1 · perpendicular es producto punto cero
  const P1 = pl({ x0: -4, x1: 4, y0: -3, y1: 4 }, 170, 116, 24);
  const perp = (v, K) => {
    let h = rej(K, P1) + K.f(v.a, vec(K, P1, [2, 1], 'lg', 'a'));
    h += K.f(v.l, K.l(P1.X(-1.5), P1.Y(3), P1.X(1.5), P1.Y(-3), 'lo d') + vec(K, P1, [1, -2], 'lo', '−b'));
    h += K.f(v.b, vec(K, P1, [-1, 2], 'la', 'b') + esq(K, P1, [2, 1], [-1, 2]));
    return h + K.f(v.c, K.t(170, 222, 'a·b = 2·(−1) + 1·2 = 0', 'ta'));
  };
  const P1h = pl({ x0: -4, x1: 4, y0: -4, y1: 4 }, 170, 116, 24);
  const perpH = (v, K) => rej(K, P1h) + vec(K, P1h, [2, -3], 'lg', 'w') + (v.x || v.y ? vec(K, P1h, [v.x, v.y], 'la', 'v') : '')
    + K.t(8, 228, `v·w = 2·(${sg(v.x)}) − 3·(${sg(v.y)}) = ${sg(2 * v.x - 3 * v.y)}`, `s ${2 * v.x - 3 * v.y === 0 && (v.x || v.y) ? 'to' : 'ta'}`, 'start');

  // 2 · el complemento ortogonal en el espacio
  const C2 = p3(170, 128, 30);
  const comp = (v, K) => {
    const q = (a, b) => C2([a, b, 0]), O = C2([0, 0, 0]), Z = C2([0, 0, 3]), Zm = C2([0, 0, -1.6]);
    let h = K.f(v.pl, K.p([q(-2.4, -2.4), q(2.4, -2.4), q(2.4, 2.4), q(-2.4, 2.4)], 'fh') + K.t(q(2.4, -2.4)[0] + 4, q(2.4, -2.4)[1] + 14, 'W', 'tg', 'start')
      + fle(K, O[0], O[1], ...C2([2, 0, 0]), 'lg') + fle(K, O[0], O[1], ...C2([0, 2, 0]), 'lg'));
    h += K.f(v.n, K.l(Zm[0], Zm[1], Z[0], Z[1], 'lo') + K.t(Z[0] + 8, Z[1] + 4, 'W⊥', 'to', 'start') + K.pl([[O[0] + 10, O[1]], [O[0] + 10, O[1] - 10], [O[0], O[1] - 10]], 'lm'));
    return h + K.f(v.d, K.t(170, 214, 'dim W + dim W⊥ = 2 + 1 = 3', 'ta'));
  };
  const dimH = (v, K) => {
    let h = K.t(170, 22, 'ℝ⁷: siete direcciones independientes', 's tm');
    for (let i = 0; i < 7; i++) {
      const cls = i < 3 ? 'fg' : i < 3 + v.k ? 'fo' : 'fn';
      h += K.r(30 + i * 40, 50, 34, 44, cls, 6) + K.t(47 + i * 40, 77, i < 3 ? 'W' : i < 3 + v.k ? 'W⊥' : '', 's ta');
    }
    const t = 3 + v.k;
    return h + K.t(170, 130, `3 + ${v.k} = ${t}`, `ta`) + K.t(170, 156, t === 7 ? 'llenan el espacio, sin sobrar' : t < 7 ? 'faltan direcciones' : 'se pasan del espacio', `s ${t === 7 ? 'to' : 'tf'}`);
  };

  // 3 · coordenadas en una base ortogonal: sombras
  const P3 = pl({ x0: -3, x1: 5, y0: -1, y1: 5 }, 110, 140, 22);
  const coords = (v, K) => {
    let h = rej(K, P3) + K.f(v.g, vec(K, P3, [1, 2], 'lg', 'u₁') + vec(K, P3, [-2, 1], 'lf', 'u₂') + esq(K, P3, [1, 2], [-2, 1]))
      + K.c(P3.X(4), P3.Y(3), 5, 'fAi') + K.t(P3.X(4) + 8, P3.Y(3) - 6, 'y', 'ta', 'start');
    h += K.f(v.c1, fle(K, P3.X(0), P3.Y(0), P3.X(2), P3.Y(4), 'lg d') + K.t(228, 40, 'c₁ = 10/5 = 2', 's tg', 'start'));
    h += K.f(v.c2, fle(K, P3.X(2), P3.Y(4), P3.X(4), P3.Y(3), 'lf d') + K.t(228, 62, 'c₂ = −5/5 = −1', 's tf', 'start'));
    return h + K.f(v.s, K.t(228, 90, 'y = 2u₁ − u₂', 's to', 'start') + K.t(170, 186, 'base ortonormal: c = y·u', 's to'));
  };
  const P3h = pl({ x0: -5, x1: 5, y0: -5, y1: 5 }, 170, 100, 18);
  const onH = (v, K) => {
    const q1 = [0.6, 0.8], q2 = [-0.8, 0.6], a = [v.c1 * q1[0], v.c1 * q1[1]], b = [a[0] + v.c2 * q2[0], a[1] + v.c2 * q2[1]], ok = v.c1 === 3 && v.c2 === -4;
    return rej(K, P3h, 5) + K.c(P3h.X(5), P3h.Y(0), 5, 'fAi') + K.t(P3h.X(5) - 4, P3h.Y(0) - 8, 'y', 'ta', 'end')
      + vec(K, P3h, [3 * q1[0], 3 * q1[1]].map(x => x / 3), 'lg', 'q₁') + vec(K, P3h, q2, 'lf', 'q₂')
      + (v.c1 ? fle(K, P3h.X(0), P3h.Y(0), P3h.X(a[0]), P3h.Y(a[1]), 'lg d') : '') + (v.c2 ? fle(K, P3h.X(a[0]), P3h.Y(a[1]), P3h.X(b[0]), P3h.Y(b[1]), 'lf d') : '')
      + K.c(P3h.X(b[0]), P3h.Y(b[1]), 4, ok ? 'fO' : 'fM');
  };

  // Problema: una dirección perpendicular a una pared y de largo fijo
  const Pp = pl({ x0: -5, x1: 5, y0: -5, y1: 5 }, 170, 120, 20);
  const pared = (v, K) => {
    const pts = [];
    for (let k = 0; k <= 48; k++) pts.push([Pp.X(5 * Math.cos(k * Math.PI / 24)), Pp.Y(5 * Math.sin(k * Math.PI / 24))]);
    const d = 4 * v.x - 3 * v.y, L = v.x * v.x + v.y * v.y;
    return rej(K, Pp, 5) + K.pl(pts, 'lm d') + K.l(Pp.X(-5), Pp.Y(3.75), Pp.X(5), Pp.Y(-3.75), 'lg') + vec(K, Pp, [4, -3], 'lg', 'w')
      + (v.x || v.y ? vec(K, Pp, [v.x, v.y], 'la', 'v') : '')
      + K.t(8, 236, `v·w = ${sg(d)}`, `s ${d === 0 ? 'to' : 'ta'}`, 'start') + K.t(332, 236, `‖v‖² = ${L}`, `s ${L === 25 ? 'to' : 'ta'}`, 'end');
  };

  xpLec('lin-32', [
    ['Perpendicular es producto punto cero',
      xpMira('dibujo', 'Dos vectores son **ortogonales** cuando forman una esquina. El producto punto lo detecta sin medir ángulos.', { dib: perp, v: { a: 0, b: 0, l: 0, c: 0 }, alto: 232 }, [
        ['Dos flechas son perpendiculares cuando forman una esquina, como dos paredes de un cuarto.', { a: 1 }],
        ['Con a = (2, 1) y b = (−1, 2) se ve la esquina en el dibujo.', { b: 1 }],
        ['El producto punto lo confirma sin transportador: suma de productos igual a cero.', { c: 1 }, '$\\mathbf{a}\\cdot\\mathbf{b} = 2(-1) + 1\\cdot 2 = 0$'],
        ['Todos los múltiplos de b también dan cero con a: forman una recta entera.', { l: 1 }],
        ['Esa recta reúne todo lo que es perpendicular a a. Pronto tendrá nombre.', {}],
      ], 'Dos vectores son ortogonales si su producto punto vale $0$: $\\mathbf{a}\\cdot\\mathbf{b} = 0$.'),
      xpHaz('dibujo', 'Con $\\mathbf{w} = (2, -3)$, arrastra la punta de un $\\mathbf{v}$ **distinto de cero** que sea ortogonal a $\\mathbf{w}$.', { dib: perpH, v: { x: 2, y: 2 }, alto: 240,
        manijas: [{ k: ['x', 'y'], min: [-4, -4], max: [4, 4], paso: 1, en: v => [P1h.X(v.x), P1h.Y(v.y)], de: (x, y) => [(x - P1h.ox) / P1h.u, (P1h.oy - y) / P1h.u] }],
        cumple: v => (v.x || v.y) && 2 * v.x - 3 * v.y === 0, sol: { x: 3, y: 2 },
        lee: v => `$\\mathbf{v}\\cdot\\mathbf{w} = ${2 * v.x - 3 * v.y}$`,
        dice: v => (!v.x && !v.y ? 'El cero es ortogonal a todo, pero se pide otro.' : 2 * v.x - 3 * v.y === 0 ? 'Producto punto cero: forman esquina.' : 'El producto punto aún no es cero.') },
        '$2v_1 - 3v_2 = 0$: por ejemplo $\\mathbf{v} = (3, 2)$ o $(-3, -2)$.')],
    ['El complemento ortogonal',
      xpMira('dibujo', 'Lo que es perpendicular a **todo** un subespacio $W$ forma otro subespacio: $W^{\\perp}$.', { dib: comp, v: { pl: 0, n: 0, d: 0 }, alto: 226 }, [
        ['W es un plano por el origen del espacio, como el piso de un cuarto.', { pl: 1 }],
        ['Lo que es perpendicular a todo el piso es la recta vertical: se llama W perp.', { n: 1 }, '$W^{\\perp}$'],
        ['No hace falta probar cada vector de W: basta con una base, dos productos punto en cero.', {}],
        ['Las dimensiones se reparten el espacio: dos del piso y una vertical.', { d: 1 }, '$\\dim W + \\dim W^{\\perp} = n$'],
        ['Si W son las filas de una matriz, W perp es su espacio nulo.', {}, '$(\\operatorname{Fil} A)^{\\perp} = \\operatorname{Nul} A$'],
      ], '$W^{\\perp}$ reúne los vectores ortogonales a todo $W$; basta revisar una base y $\\dim W + \\dim W^{\\perp} = n$.'),
      xpHaz('dibujo', 'En $\\mathbb{R}^7$, un subespacio $W$ tiene dimensión 3. Desliza la dimensión de $W^{\\perp}$.', { dib: dimH, v: { k: 0 }, metas: { k: 4 }, alto: 260,
        manijas: [{ k: 'k', min: 0, max: 7, paso: 1, et: 'dim W⊥' }],
        lee: v => `$3 + ${v.k} = ${3 + v.k}$`,
        dice: v => (v.k === 4 ? 'Entre los dos llenan las siete direcciones.' : 3 + v.k < 7 ? 'Faltan direcciones por cubrir.' : 'Se pasan: el espacio tiene siete.') },
        '$\\dim W^{\\perp} = 7 - 3 = 4$.')],
    ['Coordenadas que son sombras',
      xpMira('dibujo', 'En una base **ortogonal** cada coordenada se calcula sola, sin resolver un sistema.', { dib: coords, v: { g: 0, c1: 0, c2: 0, s: 0 }, alto: 196 }, [
        ['u₁ = (1, 2) y u₂ = (−2, 1) son ortogonales: su producto punto es cero.', { g: 1 }],
        ['Queremos escribir y = (4, 3) como combinación de los dos, sin plantear sistema.', {}],
        ['Cada coordenada es una sombra: y·u₁ dividido entre u₁·u₁.', { c1: 1 }, '$c_1 = \\tfrac{10}{5} = 2$'],
        ['Lo mismo con u₂: y·u₂ entre u₂·u₂ da menos uno.', { c2: 1 }, '$c_2 = \\tfrac{-5}{5} = -1$'],
        ['Si además cada vector mide 1, la base es ortonormal y la coordenada es solo y·u.', { s: 1 }, '$c_i = \\mathbf{y}\\cdot\\mathbf{u}_i$'],
      ], 'En base ortogonal, $c_i = \\tfrac{\\mathbf{y}\\cdot\\mathbf{u}_i}{\\mathbf{u}_i\\cdot\\mathbf{u}_i}$: cada una es una sombra.'),
      xpHaz('dibujo', 'La base $\\mathbf{q}_1 = (0.6, 0.8)$, $\\mathbf{q}_2 = (-0.8, 0.6)$ es ortonormal. Ajusta $c_1$ y $c_2$ para llegar a $\\mathbf{y} = (5, 0)$.', { dib: onH, v: { c1: 0, c2: 0 }, metas: { c1: 3, c2: -4 }, alto: 290,
        manijas: [{ k: 'c1', min: -5, max: 5, paso: 1, et: 'c₁' }, { k: 'c2', min: -5, max: 5, paso: 1, et: 'c₂' }],
        lee: v => `$c_1\\mathbf{q}_1 + c_2\\mathbf{q}_2 = (${Math.round((0.6 * v.c1 - 0.8 * v.c2) * 10) / 10}, ${Math.round((0.8 * v.c1 + 0.6 * v.c2) * 10) / 10})$`,
        dice: v => (v.c1 === 3 && v.c2 === -4 ? 'Llegaste a y: c₁ = y·q₁ y c₂ = y·q₂.' : 'Todavía no llegas a y.') },
        '$c_1 = \\mathbf{y}\\cdot\\mathbf{q}_1 = 3$ y $c_2 = \\mathbf{y}\\cdot\\mathbf{q}_2 = -4$: $3\\mathbf{q}_1 - 4\\mathbf{q}_2 = (5, 0)$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un robot avanza pegado a una pared de dirección $\\mathbf{w} = (4, -3)$ y debe salir **perpendicular** a ella con un paso de largo 5. Arrastra ese paso $\\mathbf{v}$.', { dib: pared, v: { x: 5, y: 0 }, alto: 244,
        manijas: [{ k: ['x', 'y'], min: [-5, -5], max: [5, 5], paso: 1, en: v => [Pp.X(v.x), Pp.Y(v.y)], de: (x, y) => [(x - Pp.ox) / Pp.u, (Pp.oy - y) / Pp.u] }],
        cumple: v => 4 * v.x - 3 * v.y === 0 && v.x * v.x + v.y * v.y === 25, sol: { x: 3, y: 4 },
        lee: v => `$\\mathbf{v}\\cdot\\mathbf{w} = ${4 * v.x - 3 * v.y}$, $\\|\\mathbf{v}\\|^2 = ${v.x * v.x + v.y * v.y}$`,
        dice: v => (4 * v.x - 3 * v.y === 0 && v.x * v.x + v.y * v.y === 25 ? 'Perpendicular a la pared y de largo 5.' : 4 * v.x - 3 * v.y === 0 ? 'Es perpendicular, pero el largo no es 5.' : 'Todavía no es perpendicular a la pared.') },
        '$4v_1 - 3v_2 = 0$ y $v_1^2 + v_2^2 = 25$: $\\mathbf{v} = (3, 4)$ o $(-3, -4)$.')],
  ], 'Ortogonal es producto punto cero; $W^{\\perp}$ reúne lo perpendicular a $W$ y en una base ortogonal las coordenadas son sombras.');
}
;
//#archivo js/explora-lin-33.js
// Álgebra Lineal · explicación de lin-33 «Proyección y Gram-Schmidt» (spec 2026-12-07-curso-algebra-lineal). La proyección
// como la sombra que cae a 90° sobre una recta y sobre un plano, y = ŷ + z, y Gram-Schmidt quitando la sombra paso a paso.
// Los ejemplos no son los de los ejercicios. Piezas de dibujo locales (el kit LK no está cargado aquí).
{
  const sg = n => String(n).replace(/-/g, '−');
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P, cada = 2) => {
    let h = '';
    for (let x = P.x0; x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = P.y0; y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    const yx = P.Y(0) + 13, xy = P.X(0) - 5;
    for (let x = P.x0; x <= P.x1; x++) if (x && x % cada === 0) h += K.t(P.X(x), yx, sg(x), 's tm');
    for (let y = P.y0; y <= P.y1; y++) if (y && y % cada === 0) h += K.t(xy, P.Y(y) + 4, sg(y), 's tm', 'end');
    return h;
  };
  const REL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fle = (K, x1, y1, x2, y2, cls = 'la') => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a), n = K.n;
    const base = cls.split(' ').find(c => REL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + `<polygon class="xf ${REL[base]}" points="${n(x2)},${n(y2)} ${n(bx - s * Math.sin(a))},${n(by + s * Math.cos(a))} ${n(bx + s * Math.sin(a))},${n(by - s * Math.cos(a))}"/>`;
  };
  const vec = (K, P, a, cls, et, b = [0, 0]) => fle(K, P.X(b[0]), P.Y(b[1]), P.X(b[0] + a[0]), P.Y(b[1] + a[1]), cls)
    + (et ? K.t(P.X(b[0] + a[0]) + 8, P.Y(b[1] + a[1]) - 6, et, `s t${cls[1]}`, 'start') : '');
  const p3 = (cx, cy, u, az = 35, el = 26) => {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    return ([x, y, z]) => [cx + (x * Math.cos(a) - y * Math.sin(a)) * u, cy - (z * Math.cos(e) - (x * Math.sin(a) + y * Math.cos(a)) * Math.sin(e)) * u];
  };
  const f3 = (K, C, a, b, cls) => { const p = C(a), q = C(b); return fle(K, p[0], p[1], q[0], q[1], cls); };

  // 1 · la sombra sobre una recta
  const P1 = { ...pl({ x0: -2, x1: 5, y0: -1, y1: 4 }, 100, 146, 28) };
  const sombra = (v, K) => {
    let h = rej(K, P1) + K.f(v.r, K.l(P1.X(-2), P1.Y(-1), P1.X(5), P1.Y(2.5), 'lg gr') + vec(K, P1, [2, 1], 'lg', 'u'));
    h += K.f(v.y, vec(K, P1, [1, 3], 'lf', 'y'));
    h += K.f(v.l, K.l(P1.X(1), P1.Y(3), P1.X(2), P1.Y(1), 'la d') + K.c(P1.X(2), P1.Y(1), 5, 'fAi'));
    h += K.f(v.z, fle(K, P1.X(2), P1.Y(1), P1.X(1), P1.Y(3), 'lo') + K.t(P1.X(1.5) - 10, P1.Y(2), 'z', 'to', 'end'));
    return h + K.f(v.c, K.t(332, 26, 'ŷ = (5/5)·u = (2, 1)', 's ta', 'end') + K.t(332, 46, 'z = y − ŷ = (−1, 2)', 's to', 'end'));
  };
  const P1h = pl({ x0: -1, x1: 5, y0: -1, y1: 4 }, 120, 140, 30);
  const sombraH = (v, K) => {
    const q = [v.t, 2 * v.t], dd = 5 - 5 * v.t, ok = v.t === 1;
    return rej(K, P1h) + K.l(P1h.X(-0.5), P1h.Y(-1), P1h.X(2), P1h.Y(4), 'lg') + vec(K, P1h, [1, 2], 'lg', 'u')
      + K.c(P1h.X(5), P1h.Y(0), 5, 'fF') + K.t(P1h.X(5), P1h.Y(0) - 10, 'y', 'tf') + K.l(P1h.X(5), P1h.Y(0), P1h.X(q[0]), P1h.Y(q[1]), ok ? 'lo' : 'la d')
      + K.c(P1h.X(q[0]), P1h.Y(q[1]), 5, ok ? 'fO' : 'fAi') + K.t(8, 176, `(y − t·u)·u = ${sg(dd)}`, `s ${ok ? 'to' : 'ta'}`, 'start');
  };

  // 2 · sobre un plano: y = ŷ + z
  const C2 = p3(160, 150, 32);
  const piso = (v, K) => {
    const q = (a, b) => C2([a, b, 0]);
    let h = K.p([q(-1, -1.5), q(3.2, -1.5), q(3.2, 2.5), q(-1, 2.5)], 'fh') + K.t(q(3.2, -1.5)[0] + 4, q(3.2, -1.5)[1] + 12, 'W', 'tg', 'start')
      + f3(K, C2, [0, 0, 0], [1, 0, 0], 'lg') + f3(K, C2, [0, 0, 0], [0, 1, 0], 'lg');
    h += K.f(v.y, f3(K, C2, [0, 0, 0], [2, 1, 3], 'lf') + K.t(C2([2, 1, 3])[0] + 8, C2([2, 1, 3])[1], 'y', 'tf', 'start'));
    h += K.f(v.s, K.l(...C2([2, 1, 3]), ...C2([2, 1, 0]), 'la d') + K.c(...C2([2, 1, 0]), 5, 'fAi'));
    h += K.f(v.p, f3(K, C2, [0, 0, 0], [2, 1, 0], 'la') + K.t(C2([2, 1, 0])[0] + 8, C2([2, 1, 0])[1] + 10, 'ŷ', 'ta', 'start'));
    h += K.f(v.z, f3(K, C2, [2, 1, 0], [2, 1, 3], 'lo') + K.t(C2([2, 1, 1.5])[0] + 8, C2([2, 1, 1.5])[1], 'z', 'to', 'start'));
    return h + K.f(v.c, K.t(8, 22, 'y = (2, 1, 3) = (2, 1, 0) + (0, 0, 3)', 's ta', 'start'));
  };
  const C2h = p3(150, 140, 30);
  const pisoH = (v, K) => {
    const Q = [v.c1 + v.c2, v.c1 - v.c2, 0], Y = [3, 1, 4], ok = v.c1 === 2 && v.c2 === 1, q = (a, b) => C2h([a, b, 0]);
    return K.p([q(-1.5, -2), q(4.6, -2), q(4.6, 3), q(-1.5, 3)], 'fh') + f3(K, C2h, [0, 0, 0], [1, 1, 0], 'lg') + f3(K, C2h, [0, 0, 0], [1, -1, 0], 'lg')
      + K.t(C2h([1, 1, 0])[0] + 6, C2h([1, 1, 0])[1] - 4, 'u₁', 's tg', 'start') + K.t(C2h([1, -1, 0])[0] - 4, C2h([1, -1, 0])[1] + 12, 'u₂', 's tg', 'end')
      + f3(K, C2h, [0, 0, 0], Y, 'lf') + K.t(C2h(Y)[0] + 8, C2h(Y)[1], 'y', 'tf', 'start')
      + K.l(...C2h(Y), ...C2h(Q), ok ? 'lo' : 'la d') + K.c(...C2h(Q), 5, ok ? 'fO' : 'fAi')
      + K.t(8, 22, `c₁u₁ + c₂u₂ = (${sg(Q[0])}, ${sg(Q[1])}, 0)`, `s ${ok ? 'to' : 'ta'}`, 'start');
  };

  // 3 · Gram-Schmidt: quitar la sombra
  const P3 = pl({ x0: -2, x1: 4, y0: -1, y1: 3 }, 130, 132, 34);
  const gs = (v, K) => {
    let h = rej(K, P3) + vec(K, P3, [2, 0], 'lg', 'v₁') + K.f(v.v, vec(K, P3, [1, 2], 'lf', 'v₂'));
    h += K.f(v.s, K.l(P3.X(1), P3.Y(2), P3.X(1), P3.Y(0), 'la d') + fle(K, P3.X(0), P3.Y(0), P3.X(1), P3.Y(0), 'la') + K.t(P3.X(1), P3.Y(0) + 26, 'sombra (1, 0)', 's ta'));
    h += K.f(v.w, vec(K, P3, [0, 2], 'lo', 'w₂') + K.pl([[P3.X(0) + 9, P3.Y(0)], [P3.X(0) + 9, P3.Y(0) - 9], [P3.X(0), P3.Y(0) - 9]], 'lm'));
    return h + K.f(v.c, K.t(8, 22, 'w₂ = v₂ − (v₂·v₁ / v₁·v₁) v₁ = (1, 2) − (1, 0)', 's ta', 'start'));
  };
  const P3h = pl({ x0: -3, x1: 3, y0: -1, y1: 3 }, 170, 132, 34);
  const gsH = (v, K) => {
    const ok = v.x === -1 && v.y === 1, d = v.x + v.y;
    return rej(K, P3h) + vec(K, P3h, [1, 1], 'lg', 'v₁') + vec(K, P3h, [0, 2], 'lf', 'v₂') + K.l(P3h.X(0), P3h.Y(2), P3h.X(v.x), P3h.Y(v.y), 'lm d')
      + (v.x || v.y ? vec(K, P3h, [v.x, v.y], ok ? 'lo' : 'la', 'w₂') : '') + K.t(8, 22, `w₂·v₁ = ${sg(d)}`, `s ${d === 0 ? 'to' : 'ta'}`, 'start')
      + K.t(332, 22, `quitado: (${sg(-v.x)}, ${sg(2 - v.y)})`, 's tm', 'end');
  };

  // Problema: el punto de una carretera recta más cercano a un dron
  const Pp = pl({ x0: -1, x1: 7, y0: -1, y1: 7 }, 120, 214, 26);
  const dron = (v, K) => {
    const q = [v.t, v.t], d2 = (2 - v.t) ** 2 + (6 - v.t) ** 2, ok = v.t === 4;
    return rej(K, Pp) + K.l(Pp.X(-1), Pp.Y(-1), Pp.X(7), Pp.Y(7), 'lg') + K.t(Pp.X(7) - 4, Pp.Y(7) + 16, 'carretera', 's tg', 'end')
      + K.c(Pp.X(2), Pp.Y(6), 6, 'fF') + K.t(Pp.X(2) + 10, Pp.Y(6) - 6, 'dron (2, 6)', 's tf', 'start')
      + K.l(Pp.X(2), Pp.Y(6), Pp.X(q[0]), Pp.Y(q[1]), ok ? 'lo' : 'la d') + K.t(332, 22, `distancia² = ${d2}`, `s ${ok ? 'to' : 'ta'}`, 'end');
  };

  xpLec('lin-33', [
    ['La sombra sobre una recta',
      xpMira('dibujo', 'Proyectar es dejar caer una **sombra a 90°**: el punto de la recta más cercano.', { dib: sombra, v: { r: 0, y: 0, l: 0, z: 0, c: 0 }, alto: 200 }, [
        ['Una recta pasa por el origen en la dirección de u = (2, 1).', { r: 1 }],
        ['Desde y = (1, 3), una lámpara alumbra en ángulo recto sobre la recta.', { y: 1 }],
        ['La sombra cae en el pie de la perpendicular: es el punto más cercano a y.', { l: 1 }],
        ['Lo que sobra, z = y − ŷ, queda perpendicular a u.', { z: 1 }, '$\\mathbf{z}\\cdot\\mathbf{u} = 0$'],
        ['Pedir z·u = 0 da la fórmula: y·u entre u·u veces u.', { c: 1 }, '$\\hat{\\mathbf{y}} = \\tfrac{\\mathbf{y}\\cdot\\mathbf{u}}{\\mathbf{u}\\cdot\\mathbf{u}}\\,\\mathbf{u}$'],
      ], 'La sombra sobre la recta de $u$ es $\\tfrac{y\\cdot u}{u\\cdot u}\\,u$: el punto de la recta más cercano a $y$.'),
      xpHaz('dibujo', 'Desliza el punto $t\\,\\mathbf{u}$ por la recta de $\\mathbf{u} = (1, 2)$ hasta la sombra de $\\mathbf{y} = (5, 0)$.', { dib: sombraH, v: { t: 0 }, metas: { t: 1 }, alto: 260,
        manijas: [{ k: 't', min: 0, max: 2, paso: 1, et: 't, cuántas veces u' }],
        lee: v => `$(\\mathbf{y} - ${v.t}\\mathbf{u})\\cdot\\mathbf{u} = ${5 - 5 * v.t}$`,
        dice: v => (v.t === 1 ? 'Cae a 90°: esa es la sombra.' : 'El segmento no cae en ángulo recto.') },
        '$\\tfrac{\\mathbf{y}\\cdot\\mathbf{u}}{\\mathbf{u}\\cdot\\mathbf{u}} = \\tfrac{5}{5} = 1$: la sombra es $\\hat{\\mathbf{y}} = (1, 2)$.')],
    ['Sobre un plano: y = ŷ + z',
      xpMira('dibujo', 'Sobre un plano $W$ la sombra también cae a 90°, y parte a $\\mathbf{y}$ en dos piezas.', { dib: piso, v: { y: 0, s: 0, p: 0, z: 0, c: 0 }, alto: 230 }, [
        ['W es el piso, generado por dos vectores ortogonales.', {}],
        ['El punto y = (2, 1, 3) flota sobre el piso.', { y: 1 }],
        ['Una plomada desde y cae a 90° sobre el piso.', { s: 1 }],
        ['Donde toca está ŷ, la proyección: el punto de W más cercano a y.', { p: 1 }],
        ['Lo que queda, z, es perpendicular a todo W: vive en W perp.', { z: 1 }, '$\\mathbf{y} = \\hat{\\mathbf{y}} + \\mathbf{z}$'],
        ['Con una base ortogonal de W, ŷ suma las sombras sobre cada vector de la base.', { c: 1 }, '$\\hat{\\mathbf{y}} = \\sum \\tfrac{\\mathbf{y}\\cdot\\mathbf{u}_i}{\\mathbf{u}_i\\cdot\\mathbf{u}_i}\\mathbf{u}_i$'],
      ], 'Todo $y$ se parte en $\\hat{y} \\in W$ y $z \\in W^{\\perp}$; con base ortogonal, $\\hat{y}$ suma las sombras.'),
      xpHaz('dibujo', 'El piso es $W = \\operatorname{gen}\\{(1, 1, 0), (1, -1, 0)\\}$. Ajusta $c_1$ y $c_2$ para que $c_1\\mathbf{u}_1 + c_2\\mathbf{u}_2$ sea la sombra de $\\mathbf{y} = (3, 1, 4)$.', { dib: pisoH, v: { c1: 0, c2: 0 }, metas: { c1: 2, c2: 1 }, alto: 290,
        manijas: [{ k: 'c1', min: -2, max: 4, paso: 1, et: 'c₁' }, { k: 'c2', min: -2, max: 4, paso: 1, et: 'c₂' }],
        lee: v => `$c_1 = ${v.c1}$, $c_2 = ${v.c2}$`,
        dice: v => (v.c1 === 2 && v.c2 === 1 ? 'La plomada cae justo ahí: (3, 1, 0).' : 'Ese punto del piso no está debajo de y.') },
        '$c_1 = \\tfrac{4}{2} = 2$ y $c_2 = \\tfrac{2}{2} = 1$: $\\hat{\\mathbf{y}} = (3, 1, 0)$ y $\\mathbf{z} = (0, 0, 4)$.')],
    ['Gram-Schmidt: quitar la sombra',
      xpMira('dibujo', 'Gram-Schmidt convierte una base cualquiera en una **ortogonal** quitando sombras.', { dib: gs, v: { v: 0, s: 0, w: 0, c: 0 }, alto: 214 }, [
        ['Se empieza con v₁ = (2, 0): el primer vector se queda como está.', {}],
        ['El segundo, v₂ = (1, 2), no es perpendicular a v₁.', { v: 1 }],
        ['Su sombra sobre v₁ es (1, 0): es la parte que sobra.', { s: 1 }],
        ['Al quitarla queda w₂ = (0, 2), perpendicular a v₁.', { w: 1, c: 1 }, '$\\mathbf{w}_2 = \\mathbf{v}_2 - \\tfrac{\\mathbf{v}_2\\cdot\\mathbf{v}_1}{\\mathbf{v}_1\\cdot\\mathbf{v}_1}\\mathbf{v}_1$'],
        ['Con un tercer vector se le quitan dos sombras, una por cada w anterior.', {}],
        ['Al dividir cada w entre su longitud, la base queda ortonormal: A = QR.', {}, '$A = QR$'],
      ], 'Gram-Schmidt: cada vector nuevo pierde sus sombras sobre los $\\mathbf{w}$ anteriores; el espacio generado no cambia.'),
      xpHaz('dibujo', 'Con $\\mathbf{v}_1 = (1, 1)$ y $\\mathbf{v}_2 = (0, 2)$, arrastra la punta de $\\mathbf{w}_2$ hasta quitarle a $\\mathbf{v}_2$ su sombra sobre $\\mathbf{v}_1$.', { dib: gsH, v: { x: 0, y: 2 }, alto: 190,
        manijas: [{ k: ['x', 'y'], min: [-3, -1], max: [3, 3], paso: 1, en: v => [P3h.X(v.x), P3h.Y(v.y)], de: (x, y) => [(x - P3h.ox) / P3h.u, (P3h.oy - y) / P3h.u] }],
        cumple: v => v.x === -1 && v.y === 1, sol: { x: -1, y: 1 },
        lee: v => `$\\mathbf{w}_2\\cdot\\mathbf{v}_1 = ${v.x + v.y}$`,
        dice: v => (v.x === -1 && v.y === 1 ? 'Perpendicular a v₁ y le falta justo la sombra.' : v.x + v.y === 0 ? 'Es perpendicular, pero no es v₂ menos su sombra.' : 'Todavía no es perpendicular a v₁.') },
        'La sombra es $\\tfrac{2}{2}(1, 1) = (1, 1)$, así que $\\mathbf{w}_2 = (0, 2) - (1, 1) = (-1, 1)$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un dron está en $(2, 6)$ y una carretera recta pasa por el origen con dirección $(1, 1)$. Desliza el punto $(t, t)$ de la carretera **más cercano** al dron.', { dib: dron, v: { t: 0 }, alto: 290,
        manijas: [{ k: 't', min: 0, max: 6, paso: 1, en: v => [Pp.X(v.t), Pp.Y(v.t)], de: (x, y) => ((x - Pp.ox) / Pp.u + (Pp.oy - y) / Pp.u) / 2 }],
        cumple: v => v.t === 4, sol: { t: 4 },
        lee: v => `$\\text{distancia}^2 = ${(2 - v.t) ** 2 + (6 - v.t) ** 2}$`,
        dice: v => (v.t === 4 ? 'El segmento cae a 90°: es el punto más cercano.' : 'Hay un punto de la carretera más cerca del dron.') },
        '$\\tfrac{(2, 6)\\cdot(1, 1)}{(1, 1)\\cdot(1, 1)} = \\tfrac{8}{2} = 4$: el punto es $(4, 4)$, a distancia $\\sqrt{8}$.')],
  ], 'Proyectar es dejar caer la sombra a 90°: $\\mathbf{y} = \\hat{\\mathbf{y}} + \\mathbf{z}$, y Gram-Schmidt quita sombras para ortogonalizar.');
}
;
//#archivo js/explora-lin-34.js
// Álgebra Lineal · explicación de lin-34 «Mínimos cuadrados» (spec 2026-12-07-curso-algebra-lineal). Cuando Ax = b no tiene
// solución se busca el x que menos falla: Ax̂ es la sombra de b sobre el espacio columna, el residuo es ortogonal a las columnas
// y salen las ecuaciones normales AᵀAx = Aᵀb. Los ejemplos no son los de los ejercicios. Piezas de dibujo locales.
{
  const sg = n => String(n).replace(/-/g, '−');
  const REL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fle = (K, x1, y1, x2, y2, cls = 'la') => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a), n = K.n;
    const base = cls.split(' ').find(c => REL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + `<polygon class="xf ${REL[base]}" points="${n(x2)},${n(y2)} ${n(bx - s * Math.sin(a))},${n(by + s * Math.cos(a))} ${n(bx + s * Math.sin(a))},${n(by - s * Math.cos(a))}"/>`;
  };
  // Plano de datos: x de x0 a x1 en «ancho» px desde «izq», y de 0 a y1 con sy px por unidad desde «top».
  const DP = (x0, x1, y1, izq, ancho, top, sy) => ({ x0, x1, y1, X: x => izq + (x - x0) * ancho / (x1 - x0), Y: y => top + (y1 - y) * sy });
  const malla = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(0), P.X(x), P.Y(P.y1), x ? 'ls' : 'lm') + K.t(P.X(x), P.Y(0) + 13, sg(x), 's tm');
    for (let y = 0; y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y ? 'ls' : 'lm');
    return h;
  };
  const pts = (K, P, xs, ys) => xs.map((x, i) => K.c(P.X(x), P.Y(ys[i]), 5, 'fF')).join('');
  const res = (K, P, xs, ys, f, cls) => xs.map((x, i) => K.l(P.X(x), P.Y(ys[i]), P.X(x), P.Y(f(x)), cls)).join('');
  const sse = (xs, ys, f) => xs.reduce((s, x, i) => s + (ys[i] - f(x)) ** 2, 0);
  const p3 = (cx, cy, u, az = 35, el = 26) => {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    return ([x, y, z]) => [cx + (x * Math.cos(a) - y * Math.sin(a)) * u, cy - (z * Math.cos(e) - (x * Math.sin(a) + y * Math.cos(a)) * Math.sin(e)) * u];
  };

  // 1 · cuando no hay solución: el que menos falla
  const X1 = [0, 1, 2], Y1 = [1, 2, 2], P1 = DP(-0.5, 2.5, 3, 60, 220, 30, 44);
  const nada = (v, K) => {
    let h = malla(K, P1) + pts(K, P1, X1, Y1);
    h += K.f(v.a, K.l(P1.X(-0.5), P1.Y(0.5), P1.X(2.5), P1.Y(3), 'lf d') + K.t(8, 196, 'por los dos primeros: falla el tercero por 1', 's tf', 'start'));
    h += K.f(v.b, K.l(P1.X(-0.5), P1.Y(7 / 6 - 0.25), P1.X(2.5), P1.Y(7 / 6 + 1.25), 'la') + res(K, P1, X1, Y1, x => 7 / 6 + x / 2, 'la d'));
    return h + K.f(v.c, K.t(8, 216, 'se reparte el error: suma de cuadrados mínima', 's to', 'start'));
  };
  const X1h = [0, 1, 2], Y1h = [1, 2, 6], P1h = DP(-0.5, 2.5, 7, 60, 220, 24, 22);
  const nadaH = (v, K) => {
    const e = sse(X1h, Y1h, () => v.c);
    return malla(K, P1h) + res(K, P1h, X1h, Y1h, () => v.c, 'la d') + K.l(P1h.X(-0.5), P1h.Y(v.c), P1h.X(2.5), P1h.Y(v.c), v.c === 3 ? 'lo' : 'la') + pts(K, P1h, X1h, Y1h)
      + K.t(332, 18, `suma de cuadrados: ${e}`, `s ${v.c === 3 ? 'to' : 'ta'}`, 'end');
  };

  // 2 · la sombra de b sobre el espacio columna
  const C2 = p3(160, 150, 32);
  const sombra = (v, K) => {
    const q = (a, b) => C2([a, b, 0]);
    let h = K.p([q(-1, -1.5), q(3.4, -1.5), q(3.4, 2.6), q(-1, 2.6)], 'fh') + K.t(q(3.4, -1.5)[0] + 4, q(3.4, -1.5)[1] + 12, 'Col A', 's tg', 'start');
    h += K.f(v.c, fle(K, ...C2([0, 0, 0]), ...C2([1.4, 0, 0]), 'lg') + fle(K, ...C2([0, 0, 0]), ...C2([0, 1.4, 0]), 'lg'));
    h += K.f(v.b, fle(K, ...C2([0, 0, 0]), ...C2([2, 1.5, 2.6]), 'lf') + K.t(C2([2, 1.5, 2.6])[0] + 8, C2([2, 1.5, 2.6])[1], 'b', 'tf', 'start'));
    h += K.f(v.p, K.l(...C2([2, 1.5, 2.6]), ...C2([2, 1.5, 0]), 'la d') + K.c(...C2([2, 1.5, 0]), 5, 'fAi') + K.t(C2([2, 1.5, 0])[0] + 8, C2([2, 1.5, 0])[1] + 12, 'Ax̂', 'ta', 'start'));
    h += K.f(v.r, fle(K, ...C2([2, 1.5, 0]), ...C2([2, 1.5, 2.6]), 'lo') + K.t(C2([2, 1.5, 1.3])[0] + 8, C2([2, 1.5, 1.3])[1], 'b − Ax̂', 's to', 'start'));
    return h + K.f(v.n, K.t(8, 22, 'Aᵀ(b − Ax̂) = 0   →   AᵀA x̂ = Aᵀb', 'ta', 'start'));
  };
  const A2 = [1, 2, 2], B2 = [0, 3, 6];
  const barras = (v, K) => {
    let h = K.t(8, 18, 'a = (1, 2, 2), b = (0, 3, 6): barras de b y de x·a', 's tm', 'start');
    A2.forEach((a, i) => {
      const y = 44 + i * 46, b = B2[i], xa = v.x * a;
      h += K.t(20, y + 16, `${i + 1}`, 's tm') + K.r(40, y, b * 30, 14, 'fF', 3) + K.r(40, y + 18, xa * 30, 14, 'fAi', 3)
        + K.t(332, y + 14, `b = ${b}`, 's tf', 'end') + K.t(332, y + 30, `x·a = ${xa}`, 's ta', 'end');
    });
    const r = B2.map((b, i) => b - v.x * A2[i]), e = r.reduce((s, x) => s + x * x, 0);
    return h + K.t(8, 194, `‖b − x·a‖² = ${e}`, `s ${v.x === 2 ? 'to' : 'ta'}`, 'start');
  };

  // 3 · ajustar una recta a datos
  const X3 = [0, 1, 2, 3], Y3 = [1, 1, 2, 4], P3 = DP(-0.5, 3.5, 5, 24, 146, 30, 30);
  const recta = (v, K) => {
    const f = x => 0.5 + x;
    let h = malla(K, P3) + pts(K, P3, X3, Y3);
    h += K.f(v.a, K.t(178, 40, 'columnas de A:', 's tm', 'start') + K.t(178, 56, '(1, 1, 1, 1) y (0, 1, 2, 3)', 's tm', 'start'));
    h += K.f(v.n, K.t(178, 84, 'AᵀA = [4 6; 6 14]', 's ta', 'start') + K.t(178, 100, 'Aᵀb = (8, 17)', 's ta', 'start'));
    h += K.f(v.s, K.t(178, 128, 'a = 0.5, m = 1', 's to', 'start'));
    return h + K.f(v.l, K.l(P3.X(-0.5), P3.Y(0), P3.X(3.5), P3.Y(4), 'lo') + res(K, P3, X3, Y3, f, 'lo d'));
  };
  const X3h = [-1, 0, 1], Y3h = [2, 1, 6], P3h = DP(-1.5, 1.5, 8, 70, 200, 20, 20);
  const rectaH = (v, K) => {
    const f = x => v.a + v.m * x, ok = v.a === 3 && v.m === 2, e = sse(X3h, Y3h, f);
    return malla(K, P3h) + res(K, P3h, X3h, Y3h, x => Math.max(0, Math.min(8, f(x))), 'la d') + K.l(P3h.X(-1.5), P3h.Y(Math.max(0, Math.min(8, f(-1.5)))), P3h.X(1.5), P3h.Y(Math.max(0, Math.min(8, f(1.5)))), ok ? 'lo' : 'la')
      + pts(K, P3h, X3h, Y3h) + K.t(332, 18, `suma de cuadrados: ${e}`, `s ${ok ? 'to' : 'ta'}`, 'end');
  };

  // Problema: precio por kilo de unos envíos
  const Xp = [1, 2, 3], Yp = [3, 2, 7], Pp = DP(0, 4, 10, 50, 240, 24, 18);
  const envio = (v, K) => {
    const m = v.k / 2, f = x => m * x, e = sse(Xp, Yp, f), ok = v.k === 4;
    let h = malla(K, Pp);
    Xp.forEach((x, i) => { const r = Yp[i] - f(x), s = Math.abs(r) * 18; if (s > 0.5) h += K.r(Pp.X(x), Math.min(Pp.Y(Yp[i]), Pp.Y(f(x))), s, s, 'fh', 0); });
    return h + res(K, Pp, Xp, Yp, f, 'la') + K.l(Pp.X(0), Pp.Y(0), Pp.X(m > 2.5 ? 10 / m : 4), Pp.Y(m > 2.5 ? 10 : 4 * m), ok ? 'lo' : 'la') + pts(K, Pp, Xp, Yp)
      + K.t(332, 18, `área de los cuadrados: ${Math.round(e * 100) / 100}`, `s ${ok ? 'to' : 'ta'}`, 'end');
  };

  xpLec('lin-34', [
    ['Cuando no hay solución',
      xpMira('dibujo', 'Con más datos que incógnitas casi nunca hay una solución exacta. Se busca la que **menos falla**.', { dib: nada, v: { a: 0, b: 0, c: 0 }, alto: 226 }, [
        ['Tres mediciones: (0, 1), (1, 2) y (2, 2). No están en una misma recta.', {}],
        ['Una recta por las dos primeras deja la tercera por fuera.', { a: 1 }],
        ['El sistema A x = b no tiene solución: no hay recta que toque los tres.', {}, '$A\\mathbf{x} = \\mathbf{b}$ es inconsistente'],
        ['Mejor una recta que reparta el error entre todos los puntos.', { b: 1 }],
        ['Se mide con la suma de los cuadrados de los residuos verticales.', { c: 1 }, '$\\|A\\mathbf{x} - \\mathbf{b}\\|^2$ mínimo'],
      ], 'Si $Ax = b$ no tiene solución, se busca el $\\hat{x}$ que hace mínimo $\\|Ax - b\\|$: mínimos cuadrados.'),
      xpHaz('dibujo', 'Tres pesadas de un mismo objeto dieron 1, 2 y 6 kilos. Sube o baja la recta horizontal hasta la **menor suma de cuadrados**.', { dib: nadaH, v: { c: 0 }, metas: { c: 3 }, alto: 250,
        manijas: [{ k: 'c', min: 0, max: 6, paso: 1, et: 'c, el valor estimado' }],
        lee: v => `$(1 - ${v.c})^2 + (2 - ${v.c})^2 + (6 - ${v.c})^2 = ${(1 - v.c) ** 2 + (2 - v.c) ** 2 + (6 - v.c) ** 2}$`,
        dice: v => (v.c === 3 ? 'Es el promedio: la menor suma posible.' : 'La suma de cuadrados todavía puede bajar.') },
        'La mejor constante es el promedio, $\\tfrac{1 + 2 + 6}{3} = 3$, con suma de cuadrados $4 + 1 + 9 = 14$.')],
    ['La sombra de b',
      xpMira('dibujo', 'Todo lo que $A\\mathbf{x}$ puede dar es el espacio columna. El mejor $A\\hat{\\mathbf{x}}$ es la **sombra** de $\\mathbf{b}$ ahí.', { dib: sombra, v: { c: 0, b: 0, p: 0, r: 0, n: 0 }, alto: 230 }, [
        ['Los resultados posibles de A x forman un plano: el espacio columna de A.', { c: 1 }],
        ['El vector b está fuera de ese plano: por eso no hay solución.', { b: 1 }],
        ['El punto del plano más cercano a b es su sombra a 90°: ahí está A x̂.', { p: 1 }],
        ['El residuo b − A x̂ queda perpendicular a cada columna de A.', { r: 1 }],
        ['Escribir eso con Aᵀ da las ecuaciones normales.', { n: 1 }, '$A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$'],
      ], 'El residuo $\\mathbf{b} - A\\hat{\\mathbf{x}}$ es ortogonal a las columnas: $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$.'),
      xpHaz('dibujo', 'Con una sola columna $\\mathbf{a} = (1, 2, 2)$ y $\\mathbf{b} = (0, 3, 6)$, ajusta $x$ para que $x\\,\\mathbf{a}$ quede lo más cerca posible de $\\mathbf{b}$.', { dib: barras, v: { x: 0 }, metas: { x: 2 }, alto: 250,
        manijas: [{ k: 'x', min: 0, max: 3, paso: 1, et: 'x' }],
        lee: v => `$\\|\\mathbf{b} - ${v.x}\\mathbf{a}\\|^2 = ${[0, 3, 6].reduce((s, b, i) => s + (b - v.x * [1, 2, 2][i]) ** 2, 0)}$`,
        dice: v => (v.x === 2 ? 'La menor distancia: x = a·b / a·a.' : 'Todavía puedes acercarte más a b.') },
        'La ecuación normal es $(\\mathbf{a}\\cdot\\mathbf{a})x = \\mathbf{a}\\cdot\\mathbf{b}$: $9x = 18$ y $x = 2$.')],
    ['Ajustar una recta',
      xpMira('dibujo', 'Para la recta $y = a + mx$, cada dato da una fila de $A$ y las ecuaciones normales dan $a$ y $m$.', { dib: recta, v: { a: 0, n: 0, s: 0, l: 0 }, alto: 200 }, [
        ['Cuatro datos: (0, 1), (1, 1), (2, 2) y (3, 4).', {}],
        ['A tiene una columna de unos y la columna de los x; b son los y.', { a: 1 }],
        ['AᵀA y Aᵀb salen de sumas: n, suma de x, suma de x², suma de y, suma de xy.', { n: 1 }],
        ['Al resolver el sistema de dos por dos salen a y m.', { s: 1 }, '$a = 0.5,\\ m = 1$'],
        ['La recta y = 0.5 + x deja la menor suma de cuadrados de los residuos.', { l: 1 }, '$y = 0.5 + x$'],
      ], 'Para $y = a + mx$: $A$ lleva unos y los $x$, $\\mathbf{b}$ los $y$, y se resuelve $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$.'),
      xpHaz('dibujo', 'Datos $(-1, 2)$, $(0, 1)$ y $(1, 6)$. Ajusta $a$ y $m$ de la recta $y = a + mx$ hasta la menor suma de cuadrados.', { dib: rectaH, v: { a: 0, m: 0 }, metas: { a: 3, m: 2 }, alto: 290,
        manijas: [{ k: 'a', min: 0, max: 5, paso: 1, et: 'a, altura en x = 0' }, { k: 'm', min: -2, max: 4, paso: 1, et: 'm, pendiente' }],
        lee: v => `suma de cuadrados $= ${[-1, 0, 1].reduce((s, x, i) => s + ([2, 1, 6][i] - v.a - v.m * x) ** 2, 0)}$`,
        dice: v => (v.a === 3 && v.m === 2 ? 'La recta de mínimos cuadrados.' : 'Otra recta deja menos error.') },
        'Con $x$ simétricos, $a = \\tfrac{\\sum y}{3} = 3$ y $m = \\tfrac{\\sum xy}{\\sum x^2} = \\tfrac{4}{2} = 2$: $y = 3 + 2x$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Tres envíos de 1, 2 y 3 kilos costaron 3, 2 y 7 mil pesos. Con el modelo $y = mx$, gira la recta hasta la tarifa $m$ por kilo que menos falla.', { dib: envio, v: { k: 1 }, metas: { k: 4 }, alto: 250,
        manijas: [{ k: 'k', min: 0, max: 8, paso: 1, en: v => [Pp.X(2.5), Pp.Y(1.25 * v.k)], de: (x, y) => (Pp.Y(0) - y) / 18 / 1.25 }],
        lee: v => `$m = ${v.k / 2}$: área $= ${Math.round([1, 2, 3].reduce((s, x, i) => s + ([3, 2, 7][i] - v.k / 2 * x) ** 2, 0) * 100) / 100}$`,
        dice: v => (v.k === 4 ? 'Tarifa de mínimos cuadrados: 2 mil por kilo.' : 'El área de los cuadrados todavía puede bajar.') },
        '$m = \\tfrac{\\sum xy}{\\sum x^2} = \\tfrac{3 + 4 + 21}{1 + 4 + 9} = \\tfrac{28}{14} = 2$ mil pesos por kilo.')],
  ], '$A\\hat{x}$ es la sombra de $b$ en el espacio columna y sale de $A^TA\\hat{x} = A^Tb$.');
}
;
//#archivo js/explora-lin-35.js
// Álgebra Lineal · explicación de lin-35 «Espacios con producto interno» (spec 2026-12-07-curso-algebra-lineal). El producto
// punto es un caso: otras reglas (con pesos, con integrales) también miden ángulos y longitudes si cumplen simetría,
// linealidad y positividad. Los ejemplos no son los de los ejercicios. Piezas de dibujo locales.
{
  const sg = n => String(n).replace(/-/g, '−');
  const REL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fle = (K, x1, y1, x2, y2, cls = 'la') => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a), n = K.n;
    const base = cls.split(' ').find(c => REL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + `<polygon class="xf ${REL[base]}" points="${n(x2)},${n(y2)} ${n(bx - s * Math.sin(a))},${n(by + s * Math.cos(a))} ${n(bx + s * Math.sin(a))},${n(by - s * Math.cos(a))}"/>`;
  };
  // Rejilla de vectores: origen (ox, oy), u px por unidad, de −m a m.
  const rej = (K, ox, oy, u, m) => {
    let h = '';
    for (let i = -m; i <= m; i++) h += K.l(ox + i * u, oy - m * u, ox + i * u, oy + m * u, i ? 'ls' : 'lm') + K.l(ox - m * u, oy + i * u, ox + m * u, oy + i * u, i ? 'ls' : 'lm');
    return h;
  };
  // Plano de funciones: x de x0 a x1 en «ancho» px desde «izq»; y de y0 a y1 con sy px por unidad, techo en «top».
  const FP = (x0, x1, y0, y1, izq, ancho, top, sy) => ({ x0, x1, y0, y1, X: x => izq + (x - x0) * ancho / (x1 - x0), Y: y => top + (y1 - y) * sy });
  const ejes = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), 'ls') + K.t(P.X(x), P.Y(P.y0) + 13, sg(x), 's tm');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y ? 'ls' : 'lm');
    return h;
  };
  const curva = (K, P, f, cls, a = P.x0, b = P.x1) => K.pl(Array.from({ length: 41 }, (_, i) => { const x = a + (b - a) * i / 40; return [P.X(x), P.Y(f(x))]; }), cls);
  // Área con signo entre f y el eje: verde arriba, naranja abajo.
  const area = (K, P, f, a, b) => {
    let h = '';
    for (let i = 0; i < 40; i++) {
      const x = a + (b - a) * (i + 0.5) / 40, y = f(x), w = (P.X(b) - P.X(a)) / 40;
      h += K.r(P.X(a) + i * w, Math.min(P.Y(y), P.Y(0)), w + 0.4, Math.abs(P.Y(y) - P.Y(0)), y >= 0 ? 'fo' : 'ff', 0);
    }
    return h;
  };
  const r2 = x => Math.round(x * 100) / 100;

  // 1 · producto con pesos: ⟨u, v⟩ = u₁v₁ + 4u₂v₂
  const O1 = [100, 112], U1 = 32;
  const pesos = (v, K) => {
    const q = ([x, y]) => [O1[0] + x * U1, O1[1] - y * U1];
    let h = rej(K, O1[0], O1[1], U1, 3);
    h += fle(K, ...O1, ...q([2, 1]), 'la') + K.t(q([2, 1])[0] + 10, q([2, 1])[1] - 4, 'u', 's ta', 'start');
    h += K.f(v.v, fle(K, ...O1, ...q([2, -1]), 'lf') + K.t(q([2, -1])[0] + 10, q([2, -1])[1] + 12, 'v', 's tf', 'start'));
    h += K.f(v.d, K.t(212, 40, 'punto: 4 − 1 = 3', 's tm', 'start'));
    h += K.f(v.w, K.t(212, 64, 'pesos 1 y 4:', 's tg', 'start') + K.t(212, 80, '4 − 4 = 0', 's tg', 'start'));
    h += K.f(v.e, K.pl(Array.from({ length: 49 }, (_, i) => { const t = i * Math.PI / 24; return [O1[0] + 2 * Math.cos(t) * U1, O1[1] - Math.sin(t) * U1]; }), 'lg d')
      + K.t(212, 112, 'la «circunferencia»', 's tg', 'start') + K.t(212, 128, 'de radio 2: un óvalo', 's tg', 'start'));
    return h;
  };
  const O1h = [130, 120], U1h = 30;
  const pesosH = (v, K) => {
    const q = ([x, y]) => [O1h[0] + x * U1h, O1h[1] - y * U1h], ip = 2 * v.a + 4, ok = ip === 0;
    let h = rej(K, O1h[0], O1h[1], U1h, 3);
    h += fle(K, ...O1h, ...q([2, 1]), 'la') + K.t(q([2, 1])[0] + 8, q([2, 1])[1] - 4, 'u', 's ta', 'start');
    h += fle(K, ...O1h, ...q([v.a, 2]), ok ? 'lo' : 'lf') + K.t(q([v.a, 2])[0], q([v.a, 2])[1] - 8, 'v', `s ${ok ? 'to' : 'tf'}`);
    return h + K.t(332, 18, `⟨u, v⟩ = ${sg(ip)}`, `s ${ok ? 'to' : 'ta'}`, 'end');
  };

  // 2 · funciones como vectores: ⟨f, g⟩ = ∫ f g
  const P2 = FP(0, 1, -1, 1, 60, 196, 30, 70);
  const funcs = (v, K) => {
    let h = ejes(K, P2);
    h += K.f(v.f, curva(K, P2, () => 1, 'la') + K.t(P2.X(1) + 6, P2.Y(1) + 4, 'f = 1', 's ta', 'start'));
    h += K.f(v.g, curva(K, P2, x => 2 * x - 1, 'lf') + K.t(P2.X(1) + 6, P2.Y(1) + 20, 'g = 2x − 1', 's tf', 'start'));
    h += K.f(v.a, area(K, P2, x => 2 * x - 1, 0, 1));
    h += K.f(v.c, K.t(8, 196, 'lo de arriba y lo de abajo se cancelan: ⟨f, g⟩ = 0', 's to', 'start'));
    return h;
  };
  const P2h = FP(0, 2, -2, 2, 50, 220, 30, 36);
  const funcsH = (v, K) => {
    const c = v.k / 4, ip = 2 - 2 * c, ok = v.k === 4;
    let h = ejes(K, P2h) + area(K, P2h, x => x - c, 0, 2) + curva(K, P2h, () => 1, 'la') + curva(K, P2h, x => x - c, ok ? 'lo' : 'lf');
    return h + K.t(332, 18, `⟨1, x − ${r2(c)}⟩ = ${sg(r2(ip))}`, `s ${ok ? 'to' : 'ta'}`, 'end');
  };

  // 3 · los tres requisitos
  const reglas = (v, K) => {
    let h = '';
    const fila = (y, s, f) => K.f(f, K.r(14, y - 15, 312, 24, 'fh', 4) + K.t(24, y + 2, s, 's ta', 'start'));
    h += fila(30, 'simetría: ⟨u, v⟩ = ⟨v, u⟩', v.s);
    h += fila(64, 'linealidad: ⟨au + bw, v⟩ = a⟨u, v⟩ + b⟨w, v⟩', v.l);
    h += fila(98, 'positividad: ⟨v, v⟩ > 0 si v ≠ 0', v.p);
    h += K.f(v.x, K.t(24, 140, 'la regla u₁v₁ − u₂v₂ con v = (1, 1):', 's tm', 'start') + K.t(24, 158, '⟨v, v⟩ = 1 − 1 = 0, y v no es cero', 's tf', 'start'));
    h += K.f(v.n, K.t(24, 186, 'falla la positividad: no es producto interno', 's tf', 'start'));
    return h;
  };
  const O3 = [110, 118], U3 = 24;
  const reglasH = (v, K) => {
    const q = ([x, y]) => [O3[0] + x * U3, O3[1] - y * U3], vv = v.a * v.a - 9, ok = vv === 0;
    let h = rej(K, O3[0], O3[1], U3, 4);
    h += fle(K, ...O3, ...q([v.a, 1]), ok ? 'lo' : 'la') + K.t(q([v.a, 1])[0] + 6, q([v.a, 1])[1] - 6, 'v', `s ${ok ? 'to' : 'ta'}`, 'start');
    h += K.t(332, 18, `⟨v, v⟩ = ${v.a}² − 9 = ${sg(vv)}`, `s ${ok ? 'tf' : 'ta'}`, 'end');
    return h;
  };

  // 4 · problema: la rampa que mejor imita un tobogán y = x²
  const Pp = FP(0, 1, 0, 2, 50, 220, 28, 90);
  const rampa = (v, K) => {
    const m = v.k / 4, e = 1 / 5 - m / 2 + m * m / 3, ok = v.k === 3;
    let h = ejes(K, Pp);
    for (let i = 0; i < 40; i++) {
      const x = (i + 0.5) / 40, a = x * x, b = m * x, w = 220 / 40;
      h += K.r(Pp.X(0) + i * w, Math.min(Pp.Y(a), Pp.Y(b)), w + 0.4, Math.abs(Pp.Y(a) - Pp.Y(b)), 'fh', 0);
    }
    h += curva(K, Pp, x => x * x, 'lf') + K.t(Pp.X(1) + 6, Pp.Y(1) + 4, 'y = x²', 's tf', 'start');
    h += K.l(Pp.X(0), Pp.Y(0), Pp.X(1), Pp.Y(m), ok ? 'lo' : 'la');
    return h + K.t(332, 18, `‖x² − mx‖² = ${r2(e * 1000) / 1000}`, `s ${ok ? 'to' : 'ta'}`, 'end');
  };

  xpLec('lin-35', [
    ['Otro modo de medir',
      xpMira('dibujo', 'El producto punto no es la única forma de medir ángulos. Con **pesos** se obtiene otro producto interno.', { dib: pesos, v: { v: 0, d: 0, w: 0, e: 0 }, alto: 220 }, [
        ['Los vectores u = (2, 1) y v = (2, −1).', { v: 1 }],
        ['Con el producto punto dan 4 − 1 = 3: no son perpendiculares.', { d: 1 }],
        ['Una regla nueva: la segunda coordenada pesa 4 veces más.', { w: 1 }, '$\\langle u, v\\rangle = u_1v_1 + 4u_2v_2$'],
        ['Con esa regla, ⟨u, v⟩ = 4 − 4 = 0: ahora son ortogonales.', { w: 1 }],
        ['La longitud también cambia: los vectores de longitud 2 forman un óvalo.', { e: 1 }, '$\\|v\\| = \\sqrt{\\langle v, v\\rangle}$'],
      ], 'Un producto interno con pesos positivos mide de otro modo: cambia qué es perpendicular y cuánto mide un vector.'),
      xpHaz('dibujo', 'Con $\\langle u, v\\rangle = u_1v_1 + 2u_2v_2$ y $u = (2, 1)$, mueve la primera coordenada de $v = (a, 2)$ hasta que sea **ortogonal** a $u$.', { dib: pesosH, v: { a: 1 }, metas: { a: -2 }, alto: 240,
        manijas: [{ k: 'a', min: -3, max: 3, paso: 1, et: 'a, primera coordenada de v' }],
        lee: v => `$\\langle u, v\\rangle = 2(${sg(v.a)}) + 2(1)(2) = ${sg(2 * v.a + 4)}$`,
        dice: v => (v.a === -2 ? 'Ortogonales con esta regla, aunque el dibujo no lo parezca.' : 'El producto con pesos todavía no da cero.') },
        'Con pesos, $2a + 4 = 0$ da $a = -2$: $v = (-2, 2)$ es ortogonal a $u$ aunque el ángulo dibujado no sea recto.')],
    ['Funciones como vectores',
      xpMira('dibujo', 'Las funciones se suman y se escalan como vectores. Su producto interno es una **integral**.', { dib: funcs, v: { f: 0, g: 0, a: 0, c: 0 }, alto: 206 }, [
        ['La función constante f = 1 en el intervalo de 0 a 1.', { f: 1 }],
        ['La función g = 2x − 1, una recta que cruza el eje en la mitad.', { g: 1 }],
        ['El producto interno multiplica las dos y suma con una integral.', { g: 1 }, '$\\langle f, g\\rangle = \\int_0^1 f(x)\\,g(x)\\,dx$'],
        ['El área bajo el eje resta y la de arriba suma.', { a: 1 }],
        ['Las dos áreas son iguales: el producto da cero y f y g son ortogonales.', { c: 1 }, '$\\int_0^1 (2x - 1)\\,dx = 0$'],
      ], 'En funciones, $\\langle f, g\\rangle = \\int_a^b fg\\,dx$; si da cero, las funciones son ortogonales.'),
      xpHaz('dibujo', 'En el intervalo de 0 a 2, mueve $c$ hasta que $x - c$ sea **ortogonal** a la constante 1: que el área verde y la naranja se cancelen.', { dib: funcsH, v: { k: 0 }, metas: { k: 4 }, alto: 200,
        manijas: [{ k: 'k', min: 0, max: 8, paso: 1, et: 'c, en cuartos' }],
        lee: v => `$\\int_0^2 (x - ${r2(v.k / 4)})\\,dx = ${sg(r2(2 - v.k / 2))}$`,
        dice: v => (v.k === 4 ? 'Áreas iguales: producto cero.' : 'Una de las dos áreas todavía es mayor.') },
        '$\\int_0^2 (x - c)\\,dx = 2 - 2c = 0$ da $c = 1$, el punto medio del intervalo.')],
    ['Las tres reglas',
      xpMira('dibujo', 'No cualquier fórmula sirve. Un producto interno debe cumplir **tres reglas**.', { dib: reglas, v: { s: 0, l: 0, p: 0, x: 0, n: 0 }, alto: 200 }, [
        ['Simetría: no importa el orden de los vectores.', { s: 1 }],
        ['Linealidad: se reparte sobre sumas y saca escalares.', { s: 1, l: 1 }],
        ['Positividad: un vector distinto de cero tiene longitud positiva.', { s: 1, l: 1, p: 1 }],
        ['La fórmula u₁v₁ − u₂v₂ es simétrica y lineal, pero con v = (1, 1) da cero.', { s: 1, l: 1, p: 1, x: 1 }],
        ['Un vector no nulo con longitud cero: esa fórmula no es producto interno.', { s: 1, l: 1, p: 1, x: 1, n: 1 }],
      ], 'Producto interno = simétrico, lineal y con $\\langle v, v\\rangle > 0$ para todo $v \\neq 0$.'),
      xpHaz('dibujo', 'La fórmula $u_1v_1 - 9u_2v_2$ parece buena. Mueve $a$ en $v = (a, 1)$ hasta que $\\langle v, v\\rangle = 0$ y **la positividad falle**.', { dib: reglasH, v: { a: 0 }, metas: { a: 3 }, alto: 230,
        manijas: [{ k: 'a', min: 0, max: 4, paso: 1, et: 'a, primera coordenada de v' }],
        lee: v => `$\\langle v, v\\rangle = ${v.a}^2 - 9 = ${sg(v.a * v.a - 9)}$`,
        dice: v => (v.a === 3 ? 'v no es cero y su «longitud» es cero: falla.' : 'Todavía no da cero.') },
        'Con $v = (3, 1)$, $9 - 9 = 0$ sin que $v$ sea cero: la fórmula no es un producto interno.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un tobogán tiene la forma $y = x^2$ entre 0 y 1. Gira la rampa recta $y = mx$ hasta la que **menos se aleja**, medida con la integral.', { dib: rampa, v: { k: 6 }, metas: { k: 3 }, alto: 230,
        manijas: [{ k: 'k', min: 0, max: 8, paso: 1, en: v => [Pp.X(1), Pp.Y(v.k / 4)], de: (x, y) => (Pp.Y(0) - y) / 90 * 4 }],
        lee: v => `$m = ${r2(v.k / 4)}$: error $= ${r2((1 / 5 - v.k / 8 + (v.k / 4) ** 2 / 3) * 1000) / 1000}$`,
        dice: v => (v.k === 3 ? 'La sombra de x² sobre la recta de x.' : 'La franja gris todavía puede achicarse.') },
        '$m = \\tfrac{\\langle x^2, x\\rangle}{\\langle x, x\\rangle} = \\tfrac{1/4}{1/3} = \\tfrac{3}{4}$: la misma sombra de siempre, con integrales.')],
  ], 'Un producto interno (con pesos o con integrales) trae ángulos, longitudes y sombras a cualquier espacio vectorial.');
}
;
//#archivo js/explora-lin-36.js
// Álgebra Lineal · explicación de lin-36 «Matrices simétricas y teorema espectral» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: una matriz simétrica estira el círculo en una elipse cuyos ejes son sus vectores propios, siempre en ángulo
// recto; luego S = QDQᵀ como girar, estirar y girar de vuelta. Los ejemplos no son los de los ejercicios. Piezas locales con el
// mismo trazo del kit LK (las explicaciones no cargan lin-kit.js).
{
  const sg = n => String(n).replace('-', '−');
  const r2 = x => sg(Math.round(x * 100) / 100 + 0);
  const D = Math.PI / 180, r = Math.SQRT1_2;
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fl = (K, x1, y1, x2, y2, cls = 'la', et = '', dx = 8, dy = -6) => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[base])
      + (et ? K.t(x2 + dx, y2 + dy, et, `s ${base === 'lg' ? 'tg' : base === 'lo' ? 'to' : base === 'lf' ? 'tf' : 'ta'}`, 'start') : '');
  };
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const ap = (M, p) => [M[0][0] * p[0] + M[0][1] * p[1], M[1][0] * p[0] + M[1][1] * p[1]];
  const mul = (A, B) => [0, 1].map(i => [0, 1].map(j => A[i][0] * B[0][j] + A[i][1] * B[1][j]));
  const giro = t => [[Math.cos(t), -Math.sin(t)], [Math.sin(t), Math.cos(t)]];
  // La imagen del círculo de radio ρ por la matriz M (con M = I es el círculo mismo).
  const imagen = (K, P, M, rho, cls) => K.pl(Array.from({ length: 73 }, (_, i) => { const q = ap(M, [rho * Math.cos(i * 5 * D), rho * Math.sin(i * 5 * D)]); return [P.X(q[0]), P.Y(q[1])]; }), cls);
  // Una matriz 2 × 2 entre corchetes, con su nombre a la izquierda.
  const mat = (K, cx, y, M, lab = 'S =', cls = () => 's ta', dx = 34) => {
    const l = cx - dx - 2, rr = cx + dx + 2, t = y - 14, b = y + 26;
    return (lab ? K.t(l - 6, y + 10, lab, 's ta', 'end') : '') + K.pl([[l + 5, t], [l, t], [l, b], [l + 5, b]], 'lm') + K.pl([[rr - 5, t], [rr, t], [rr, b], [rr - 5, b]], 'lm')
      + M.map((f, i) => f.map((x, j) => K.t(cx + (j - 0.5) * dx, y + i * 20, sg(x), cls(i, j))).join('')).join('');
  };
  // Marca de ángulo recto en el punto O (pantalla) entre dos direcciones unitarias del plano.
  const recto = (K, O, a, b, s = 10) => K.pl([[O[0] + s * a[0], O[1] - s * a[1]], [O[0] + s * (a[0] + b[0]), O[1] - s * (a[1] + b[1])], [O[0] + s * b[0], O[1] - s * b[1]]], 'lm');
  const recta = (K, P, d, L, cls) => { const n = Math.hypot(...d), k = L / n; return K.l(P.X(-k * d[0]), P.Y(-k * d[1]), P.X(k * d[0]), P.Y(k * d[1]), cls); };
  // Manija sobre un círculo: el ángulo en grados, de 0 a 345.
  const angulo = (P, rho) => ({ k: 'a', min: 0, max: 345, paso: 15, rot: v => `${v.a}°`, en: v => [P.X(rho * Math.cos(v.a * D)), P.Y(rho * Math.sin(v.a * D))],
    de: (x, y) => ((Math.atan2(P.Y(0) - y, x - P.X(0)) / D) % 360 + 360) % 360 });

  // 1 · el círculo se estira en una elipse
  const S1 = [[4, 1], [1, 4]];
  const P1 = caja(-5.5, 5.5, -5.5, 5.5, 12, 14, 17, 17), O1 = [P1.X(0), P1.Y(0)], at1 = q => [P1.X(q[0]), P1.Y(q[1])];
  const estira = (v, K) => {
    const t = v.t, M = [[1 + 3 * t, t], [t, 1 + 3 * t]];
    let h = rej(K, P1) + imagen(K, P1, [[1, 0], [0, 1]], 1, 'lm') + imagen(K, P1, M, 1, 'la gr') + K.t(272, 20, 'S simétrica', 's ta') + mat(K, 272, 44, S1);
    h += K.f(v.e, fl(K, ...O1, ...at1([5 * r, 5 * r]), 'lo') + fl(K, ...O1, ...at1([3 * r, -3 * r]), 'lg')
      + K.t(214, 104, 'λ₁ = 5 en (1, 1)', 's to', 'start') + K.t(214, 124, 'λ₂ = 3 en (1, −1)', 's tg', 'start'));
    h += K.f(v.n, fl(K, ...O1, ...at1([1, 0]), 'lm') + fl(K, ...O1, ...at1([4, 1]), 'lf') + K.t(214, 154, '(1, 0) → (4, 1)', 's tf', 'start'));
    h += K.f(v.q, recto(K, O1, [r, r], [r, -r]) + K.t(214, 184, 'ejes a 90°', 's tm', 'start'));
    return h;
  };
  const SA = [[1, 2], [2, 1]];
  const PA = caja(-4, 4, -4, 4, 14, 12, 24, 24), OA = [PA.X(0), PA.Y(0)], atA = q => [PA.X(q[0]), PA.Y(q[1])];
  const uSu = (M, a) => { const u = [Math.cos(a * D), Math.sin(a * D)]; return [u, ap(M, u)]; };
  const paralelo = (u, w) => Math.abs(u[0] * w[1] - u[1] * w[0]) < 1e-9;
  const voltea = (v, K) => {
    const [u, w] = uSu(SA, v.a), par = paralelo(u, w);
    return rej(K, PA) + imagen(K, PA, [[1, 0], [0, 1]], 1, 'ls') + imagen(K, PA, SA, 1, 'lm') + fl(K, ...OA, ...atA(w), 'lo', 'Su') + fl(K, ...OA, ...atA(u), 'la')
      + mat(K, 278, 34, SA) + K.t(222, 100, `u a ${v.a}°`, 's ta', 'start')
      + K.t(222, 124, par ? 'Su paralelo a u' : 'Su sale girado', `s ${par ? 'to' : 'tm'}`, 'start');
  };

  // 2 · ejes torcidos frente a ejes en ángulo recto
  const PL = caja(-3, 3, -3, 3, 14, 34, 25, 25), PR = caja(-3, 3, -3, 3, 178, 34, 25, 25);
  const compara = (v, K) => {
    let h = rej(K, PL) + rej(K, PR) + K.t(89, 22, 'A, no simétrica', 's tm') + K.t(253, 22, 'S, simétrica', 's tm');
    h += K.f(v.a, recta(K, PL, [1, 0], 2.9, 'lo gr') + recta(K, PL, [1, 1], 2.9, 'lg gr') + K.t(PL.X(2.9), PL.Y(0) - 6, '(1, 0)', 's to', 'end') + K.t(PL.X(2) - 4, PL.Y(2.05), '(1, 1)', 's tg', 'end'));
    h += K.f(v.b, K.t(PL.X(1.3), PL.Y(0.45), '45°', 's tf', 'start'));
    h += K.f(v.s, recta(K, PR, [1, 1], 2.9, 'lo gr') + recta(K, PR, [1, -1], 2.9, 'lg gr') + recto(K, [PR.X(0), PR.Y(0)], [r, r], [r, -r], 12) + K.t(PR.X(0.9), PR.Y(0) + 5, '90°', 's to', 'start'));
    h += K.f(v.r, K.t(170, 208, 'λ₁ u·w = λ₂ u·w  ⇒  u·w = 0', 's ta'));
    return h;
  };
  const SB = [[-8, 3], [3, 0]];
  const PB = caja(-4, 4, -4, 4, 16, 12, 24, 24), OB = [PB.X(0), PB.Y(0)];
  const otroEje = (v, K) => {
    const w = [v.x, v.y], Sw = ap(SB, w), d = v.x + 3 * v.y;
    return rej(K, PB) + recta(K, PB, [1, 3], 3.9, 'lo gr') + fl(K, ...OB, PB.X(1), PB.Y(3), 'lo', 'q₁', 8, 4) + fl(K, ...OB, PB.X(v.x), PB.Y(v.y), 'la', 'w', 8, 12)
      + mat(K, 280, 34, SB) + K.t(222, 96, 'q₁ = (1, 3), λ = 1', 's to', 'start')
      + K.t(222, 140, `w · q₁ = ${sg(d)}`, `s ${d === 0 ? 'to' : 'ta'}`, 'start') + K.t(222, 162, `Sw = (${sg(Sw[0])}, ${sg(Sw[1])})`, 's tm', 'start');
  };

  // 3 · S = QDQᵀ: girar, estirar, girar de vuelta
  const pasos = (v, K) => {
    const M = mul(giro(45 * D * v.c), mul([[1 + 4 * v.b, 0], [0, 1 + 2 * v.b]], giro(-45 * D * v.a)));
    return rej(K, P1) + imagen(K, P1, [[1, 0], [0, 1]], 1, 'lm') + imagen(K, P1, M, 1, 'la gr')
      + fl(K, ...O1, ...at1(ap(M, [r, r])), 'lo', 'q₁') + fl(K, ...O1, ...at1(ap(M, [r, -r])), 'lg', 'q₂', 8, 12)
      + K.f(v.a, K.t(214, 40, 'Qᵀ: gira', 's ta', 'start')) + K.f(v.b, K.t(214, 70, 'D: estira 5 y 3', 's ta', 'start'))
      + K.f(v.c, K.t(214, 100, 'Q: gira de vuelta', 's ta', 'start') + K.t(214, 140, 'S = Q D Qᵀ', 's to', 'start'));
  };
  const SC = [[2, -3], [-3, 2]], PC = caja(-5, 5, -5, 5, 14, 10, 15, 15), OC = [PC.X(0), PC.Y(0)];
  const QDQ = v => { const a = (v.l1 + v.l2) / 2, b = (v.l1 - v.l2) / 2; return [[a, b], [b, a]]; };
  const arma = (v, K) => {
    const M = QDQ(v), igual = (i, j) => `s ${M[i][j] === SC[i][j] ? 'to' : 'tf'}`;
    return rej(K, PC) + imagen(K, PC, M, 1, 'la gr') + fl(K, ...OC, PC.X(v.l1 * r), PC.Y(v.l1 * r), 'lo') + fl(K, ...OC, PC.X(v.l2 * r), PC.Y(-v.l2 * r), 'lg')
      + K.t(262, 22, 'Q D Qᵀ', 's ta') + mat(K, 262, 48, M, '', igual) + K.t(262, 100, 'S', 's tm') + mat(K, 262, 124, SC, '');
  };

  // Problema: la lámina de caucho
  const SF = [[5, -2], [-2, 5]], PF = caja(-7.5, 7.5, -7.5, 7.5, 14, 12, 13, 13), OF = [PF.X(0), PF.Y(0)];
  const lamina = (v, K) => {
    const [u, w] = uSu(SF, v.a), L = Math.hypot(...w);
    return rej(K, PF) + imagen(K, PF, [[1, 0], [0, 1]], 1, 'lm') + imagen(K, PF, SF, 1, 'ls') + fl(K, ...OF, PF.X(w[0]), PF.Y(w[1]), 'lo', 'Su') + fl(K, ...OF, PF.X(u[0]), PF.Y(u[1]), 'la')
      + mat(K, 280, 34, SF) + K.t(222, 96, `|Su| = ${r2(L)}`, 's to', 'start') + K.r(222, 106, L * 14, 12, 'fo', 3) + K.t(222, 140, `u a ${v.a}°`, 's ta', 'start');
  };

  xpLec('lin-36', [
    ['El círculo se vuelve elipse',
      xpMira('dibujo', 'Una matriz **simétrica** estira el círculo unidad en una elipse, y los ejes de esa elipse lo dicen todo sobre ella.', { dib: estira, v: { t: 0, e: 0, n: 0, q: 0 }, alto: 222 }, [
        ['La matriz S tiene iguales las dos entradas de fuera de la diagonal: es simétrica, S = Sᵀ.', {}],
        ['Aplica S a cada punto del círculo unidad. El círculo se estira y queda una elipse.', { t: 1 }],
        ['Los ejes de la elipse son direcciones que S solo estira: sus vectores propios.', { e: 1 }, '$S\\,(1, 1) = 5\\,(1, 1)$'],
        ['Fuera de los ejes, S gira los vectores: (1, 0) sale hacia (4, 1).', { n: 1 }],
        ['Y los dos ejes forman ángulo recto. En una matriz simétrica eso siempre pasa.', { q: 1 }],
      ], 'Una matriz simétrica vuelve el círculo una elipse: sus ejes son los vectores propios, y son perpendiculares.'),
      xpHaz('dibujo', 'La matriz $S$ tiene filas $(1, 2)$ y $(2, 1)$. Gira el vector unidad $\\mathbf u$ hasta un eje donde $S$ lo **voltea**: $S\\mathbf u = -\\mathbf u$.', {
        dib: voltea, v: { a: 0 }, alto: 220, manijas: [angulo(PA, 1)], cumple: v => v.a === 135 || v.a === 315, sol: { a: 135 },
        lee: v => { const w = uSu(SA, v.a)[1]; return `$S\\mathbf u = (${r2(w[0]).replace('−', '-')}, ${r2(w[1]).replace('−', '-')})$`; },
        dice: v => (v.a === 135 || v.a === 315 ? 'S voltea a u sin girarlo: λ = −1.' : v.a === 45 || v.a === 225 ? 'Ahí S estira por 3: es el otro eje. Busca donde lo voltea.' : 'Su sale girado: todavía no es un eje.') },
        '$S(-1, 1) = (1, -1)$: la dirección $(-1, 1)$ es propia con $\\lambda = -1$, perpendicular al eje de $\\lambda = 3$.')],
    ['Ejes en ángulo recto',
      xpMira('dibujo', 'Con una matriz cualquiera los ejes propios pueden quedar torcidos. Con una **simétrica**, nunca.', { dib: compara, v: { a: 0, b: 0, s: 0, r: 0 }, alto: 222 }, [
        ['Mira A, que no es simétrica: sus direcciones propias son (1, 0) y (1, 1).', { a: 1 }],
        ['Entre esas dos direcciones hay 45 grados: no son perpendiculares.', { b: 1 }],
        ['S sí es simétrica. Sus direcciones propias, (1, 1) y (1, −1), forman 90 grados.', { s: 1 }],
        ['La razón está en la simetría: con dos valores propios distintos, u·w tiene que ser 0.', { r: 1 }, '$\\lambda_1\\,\\mathbf u\\cdot\\mathbf w = \\mathbf u\\cdot S\\mathbf w = \\lambda_2\\,\\mathbf u\\cdot\\mathbf w$'],
        ['Por eso basta un vector propio de S: el otro eje es su perpendicular.', {}],
      ], 'Si S es simétrica, los vectores propios de valores propios distintos son perpendiculares.'),
      xpHaz('dibujo', 'La matriz simétrica $S$, de filas $(-8, 3)$ y $(3, 0)$, tiene $\\mathbf q_1 = (1, 3)$ con $\\lambda = 1$. Arrastra $\\mathbf w$ hasta un vector propio del **otro** eje.', {
        dib: otroEje, v: { x: 2, y: 2 }, alto: 220,
        manijas: [{ k: ['x', 'y'], min: [-4, -4], max: [4, 4], paso: 1, en: v => [PB.X(v.x), PB.Y(v.y)], de: (x, y) => [(x - 16) / 24 - 4, 4 - (y - 12) / 24] }],
        cumple: v => (v.x !== 0 || v.y !== 0) && v.x + 3 * v.y === 0, sol: { x: 3, y: -1 },
        lee: v => `$\\mathbf w = (${v.x}, ${v.y})$`,
        dice: v => { const Sw = ap(SB, [v.x, v.y]); return !v.x && !v.y ? 'El vector cero no cuenta como vector propio.' : v.x + 3 * v.y === 0 ? 'Sw = −9w: es el otro eje, perpendicular a q₁.' : `Sw = (${sg(Sw[0])}, ${sg(Sw[1])}) no es múltiplo de w.`; } },
        '$\\mathbf w = (3, -1)$ es perpendicular a $(1, 3)$ y $S\\mathbf w = (-27, 9) = -9\\,\\mathbf w$: el otro valor propio es $-9$.')],
    ['Girar, estirar y girar de vuelta',
      xpMira('dibujo', 'El **teorema espectral**: toda matriz simétrica se arma con un giro, un estiramiento por ejes y el giro de vuelta.', { dib: pasos, v: { a: 0, b: 0, c: 0 }, alto: 222 }, [
        ['Toda matriz simétrica se parte en tres movimientos: girar, estirar y girar de vuelta.', {}],
        ['Primero Qᵀ gira el plano hasta poner los ejes propios sobre los ejes x e y.', { a: 1 }],
        ['Luego D, que es diagonal, estira cada eje por su valor propio: 5 y 3.', { b: 1 }],
        ['Al final Q devuelve los ejes a su lugar. El resultado es S aplicada al círculo.', { c: 1 }, '$S = Q D Q^{\\mathsf T}$'],
        ['Las columnas de Q son los vectores propios unitarios; D lleva los valores propios.', {}],
      ], 'Toda matriz simétrica es S = QDQᵀ: Q ortogonal con los ejes propios y D diagonal con los valores propios.'),
      xpHaz('dibujo', 'Con $\\mathbf q_1 = (1, 1)/\\sqrt2$ y $\\mathbf q_2 = (1, -1)/\\sqrt2$, elige los valores propios para que $QDQ^{\\mathsf T}$ sea $S$, de filas $(2, -3)$ y $(-3, 2)$.', {
        dib: arma, v: { l1: 1, l2: 1 }, alto: 260,
        manijas: [{ k: 'l1', min: -4, max: 6, paso: 1, et: 'λ₁, sobre (1, 1)' }, { k: 'l2', min: -4, max: 6, paso: 1, et: 'λ₂, sobre (1, −1)' }], metas: { l1: -1, l2: 5 },
        lee: v => `$\\lambda_1 = ${v.l1},\\; \\lambda_2 = ${v.l2}$`,
        dice: v => (v.l1 === -1 && v.l2 === 5 ? 'QDQᵀ coincide con S en las cuatro casillas.' : v.l1 === 5 && v.l2 === -1 ? 'Están cambiados: mira qué le hace S a (1, 1).' : 'Compara las casillas: la diagonal es (λ₁ + λ₂)/2.') },
        '$S(1, 1) = (-1, -1)$ y $S(1, -1) = (5, -5)$: $\\lambda_1 = -1$ y $\\lambda_2 = 5$, y $QDQ^{\\mathsf T}$ reconstruye $S$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una lámina de caucho se deforma según $S$, de filas $(5, -2)$ y $(-2, 5)$. Gira la dirección $\\mathbf u$ hasta donde la lámina se estira **más**.', {
        dib: lamina, v: { a: 0 }, alto: 222, manijas: [angulo(PF, 1)], cumple: v => v.a === 135 || v.a === 315, sol: { a: 135 },
        lee: v => `$|S\\mathbf u| = ${r2(Math.hypot(...uSu(SF, v.a)[1]))}$`,
        dice: v => (v.a === 135 || v.a === 315 ? 'Ahí estira 7, el mayor valor propio.' : v.a === 45 || v.a === 225 ? 'Ahí solo estira 3: es el eje del menor.' : `Estira ${r2(Math.hypot(...uSu(SF, v.a)[1]))}: sigue girando.`) },
        'El estiramiento máximo es el mayor valor propio, 7, en la dirección $(-1, 1)$; el mínimo, 3, en la perpendicular.')],
  ], 'Una matriz simétrica tiene ejes propios perpendiculares y es S = QDQᵀ: girar, estirar por sus valores propios y volver.');
}
;
//#archivo js/explora-lin-37.js
// Álgebra Lineal · explicación de lin-37 «Formas cuadráticas y cónicas» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: una forma cuadrática es xᵀAx con A simétrica; girando a los ejes propios el término cruzado desaparece y los signos de
// los valores propios dicen qué curva es. Los ejemplos no son los de los ejercicios. Piezas locales con el mismo trazo del kit LK
// (las explicaciones no cargan lin-kit.js).
{
  const sg = n => String(n).replace('-', '−');
  const r2 = x => sg(Math.round(x * 100) / 100 + 0), n2 = x => String(Math.round(x * 100) / 100 + 0);
  const D = Math.PI / 180;
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fl = (K, x1, y1, x2, y2, cls = 'la', et = '', dx = 8, dy = -6) => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[base])
      + (et ? K.t(x2 + dx, y2 + dy, et, `s ${base === 'lg' ? 'tg' : base === 'lo' ? 'to' : base === 'lf' ? 'tf' : 'ta'}`, 'start') : '');
  };
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const qf = (A, d) => A[0][0] * d[0] * d[0] + 2 * A[0][1] * d[0] * d[1] + A[1][1] * d[1] * d[1];
  // La curva xᵀAx = c (c > 0) en coordenadas polares: r = √(c / q(θ)) donde q(θ) > 0; se corta al salir del recuadro.
  const nivel = (K, P, A, c, cls) => {
    let h = '', t = [];
    const fin = () => { if (t.length > 1) h += K.pl(t, cls); t = []; };
    for (let i = 0; i <= 360; i++) {
      const d = [Math.cos(i * D), Math.sin(i * D)], q = qf(A, d);
      if (q < 1e-6) { fin(); continue; }
      const rho = Math.sqrt(c / q), x = rho * d[0], y = rho * d[1];
      if (x < P.x0 || x > P.x1 || y < P.y0 || y > P.y1) { fin(); continue; }
      t.push([P.X(x), P.Y(y)]);
    }
    fin();
    return h;
  };
  const mat = (K, cx, y, M, lab = 'A =', dx = 34) => {
    const l = cx - dx - 2, rr = cx + dx + 2, t = y - 14, b = y + 26;
    return (lab ? K.t(l - 6, y + 10, lab, 's ta', 'end') : '') + K.pl([[l + 5, t], [l, t], [l, b], [l + 5, b]], 'lm') + K.pl([[rr - 5, t], [rr, t], [rr, b], [rr - 5, b]], 'lm')
      + M.map((f, i) => f.map((x, j) => K.t(cx + (j - 0.5) * dx, y + i * 20, sg(x), 's ta')).join('')).join('');
  };
  const eje = (K, P, d, L, cls) => K.l(P.X(-L * d[0]), P.Y(-L * d[1]), P.X(L * d[0]), P.Y(L * d[1]), cls);
  const termino = (k, s) => (k === 0 ? '' : ` ${k < 0 ? '−' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}${s}`);
  const angulo = (P, rho, max, mod) => ({ k: 'a', min: 0, max, paso: 15, rot: v => `${v.a}°`, en: v => [P.X(rho * Math.cos(v.a * D)), P.Y(rho * Math.sin(v.a * D))],
    de: (x, y) => ((Math.atan2(P.Y(0) - y, x - P.X(0)) / D) % mod + mod) % mod });

  // 1 · de la forma a la matriz
  const A1 = [[3, -2], [-2, 6]], PN = caja(-3, 3, -3, 3, 196, 60, 22, 22);
  const forma = (v, K) => {
    let h = K.t(40, 30, 'q =', 'ta', 'start') + K.t(96, 30, '3x²', 'to') + K.t(170, 30, '− 4xy', 'tf') + K.t(244, 30, '+ 6y²', 'tg');
    h += K.t(34, 128, 'A =', 's ta', 'end') + K.pl([[45, 76], [40, 76], [40, 156], [45, 156]], 'lm') + K.pl([[155, 76], [160, 76], [160, 156], [155, 156]], 'lm');
    h += K.f(v.a, K.t(70, 106, '3', 'to') + fl(K, 96, 38, 74, 86, 'lo'));
    h += K.f(v.c, K.t(130, 150, '6', 'tg') + fl(K, 236, 38, 138, 130, 'lg'));
    h += K.f(v.b, K.t(130, 106, '−2', 'tf') + K.t(70, 150, '−2', 'tf') + fl(K, 170, 38, 128, 86, 'lf') + fl(K, 164, 38, 80, 130, 'lf'));
    h += K.f(v.x, K.t(100, 190, 'q = xᵀ A x', 'ta'));
    h += K.f(v.n, rej(K, PN) + nivel(K, PN, A1, 14, 'la gr') + K.t(262, 210, 'q = 14', 's ta'));
    return h;
  };
  const PM = caja(-3.5, 3.5, -3.5, 3.5, 186, 14, 20, 20);
  const reparte = (v, K) => {
    const A = [[2, v.m], [v.m, 2]];
    return mat(K, 90, 46, A) + K.t(16, 120, `2x²${termino(2 * v.m, 'xy')} + 2y²`, `s ${v.m === 3 ? 'to' : 'ta'}`, 'start')
      + K.t(16, 146, 'meta: 2x² + 6xy + 2y²', 's tm', 'start') + rej(K, PM) + nivel(K, PM, A, 8, 'la gr') + K.t(256, 170, 'q = 8', 's tm');
  };

  // 2 · girar hasta los ejes principales
  const PG = caja(-3.5, 3.5, -3.5, 3.5, 14, 14, 28, 28), fi = Math.atan2(1, 2);
  const gira = (v, K) => {
    const f = fi * v.g, d1 = [Math.cos(f), Math.sin(f)], d2 = [Math.sin(f), -Math.cos(f)];
    let h = rej(K, PG) + nivel(K, PG, A1, 14, 'la gr') + eje(K, PG, d1, 3.3, 'lo') + eje(K, PG, d2, 3.3, 'lg')
      + K.t(PG.X(3.3 * d1[0]) - 4, PG.Y(3.3 * d1[1]) - 6, 'y₁', 's to', 'end') + K.t(PG.X(3.3 * d2[0]) + 8, PG.Y(3.3 * d2[1]), 'y₂', 's tg', 'start');
    h += K.f(v.g, K.t(220, 40, 'y₁ sobre (2, 1)', 's to', 'start') + K.t(220, 60, 'y₂ sobre (1, −2)', 's tg', 'start'));
    h += K.f(v.e, K.t(220, 100, '2y₁² + 7y₂² = 14', 's ta', 'start'));
    const s1 = Math.sqrt(7), s2 = Math.sqrt(2), e1 = [2 / Math.sqrt(5), 1 / Math.sqrt(5)], e2 = [1 / Math.sqrt(5), -2 / Math.sqrt(5)];
    h += K.f(v.s, K.c(PG.X(s1 * e1[0]), PG.Y(s1 * e1[1]), 4, 'fO') + K.c(PG.X(s2 * e2[0]), PG.Y(s2 * e2[1]), 4, 'fG')
      + K.t(220, 130, 'semiejes:', 's tm', 'start') + K.t(220, 150, '√7 ≈ 2.65 sobre y₁', 's to', 'start') + K.t(220, 170, '√2 ≈ 1.41 sobre y₂', 's tg', 'start'));
    return h;
  };
  const A2 = [[3, -1], [-1, 3]], PR = caja(-3, 3, -3, 3, 14, 14, 30, 30);
  const enGiro = (A, a) => { const e1 = [Math.cos(a * D), Math.sin(a * D)], e2 = [-e1[1], e1[0]];
    return [qf(A, e1), 2 * (e1[0] * (A[0][0] * e2[0] + A[0][1] * e2[1]) + e1[1] * (A[1][0] * e2[0] + A[1][1] * e2[1])), qf(A, e2), e1, e2]; };
  const rota = (v, K) => {
    const [a, b, c, e1, e2] = enGiro(A2, v.a), sin = Math.abs(b) < 1e-9;
    return rej(K, PR) + nivel(K, PR, A2, 8, 'la gr') + eje(K, PR, e1, 2.9, 'lo') + eje(K, PR, e2, 2.9, 'lg')
      + K.t(PR.X(2.9 * e2[0]) + 6, PR.Y(2.9 * e2[1]) + 4, 'y₂', 's tg', 'start')
      + K.t(204, 40, 'en los ejes girados:', 's tm', 'start') + K.t(204, 66, `${r2(a)} y₁²`, 's to', 'start')
      + K.t(204, 90, `${r2(b)} y₁y₂, el cruzado`, `s ${sin ? 'to' : 'tf'}`, 'start') + K.t(204, 114, `${r2(c)} y₂²`, 's tg', 'start') + K.t(204, 140, '= 8', 's ta', 'start');
  };

  // 3 · los signos de los valores propios
  const TIPOS = [[[[2, 1], [1, 2]], 'λ: 3 y 1', 'elipse', 'definida', 'a'], [[[1, 2], [2, 1]], 'λ: 3 y −1', 'hipérbola', 'indefinida', 'b'], [[[1, 1], [1, 1]], 'λ: 2 y 0', 'dos rectas', 'semidefinida', 'c']];
  const tipos = (v, K) => TIPOS.map(([A, l, n, d, k], i) => {
    const P = caja(-3, 3, -3, 3, 10 + 109 * i, 52, 17, 17), cx = 61 + 109 * i;
    return rej(K, P) + K.f(v[k], nivel(K, P, A, 3, 'la gr') + K.t(cx, 30, l, 's ta') + K.t(cx, 176, n, 's to') + K.t(cx, 196, d, 's tm'));
  }).join('') + K.f(v.d, K.t(170, 218, 'det A = λ₁ λ₂', 's ta'));
  const PK = caja(-3.5, 3.5, -3.5, 3.5, 16, 12, 24, 24);
  const clase = (l1, l2) => (l1 > 0 && l2 > 0 ? 'elipse' : l1 * l2 < 0 ? 'hipérbola' : l1 === 0 || l2 === 0 ? (l1 + l2 > 0 ? 'dos rectas' : 'ningún punto') : 'ningún punto');
  const signos = (v, K) => {
    const A = [[1, v.k], [v.k, 1]], l1 = 1 + v.k, l2 = 1 - v.k;
    return rej(K, PK) + nivel(K, PK, A, 3, 'la gr') + K.t(198, 36, `q = x²${termino(2 * v.k, 'xy')} + y²`, 's ta', 'start')
      + K.t(198, 70, `λ₁ = ${sg(l1)}`, 's to', 'start') + K.t(198, 92, `λ₂ = ${sg(l2)}`, 's tg', 'start') + K.t(198, 126, `q = 3: ${clase(l1, l2)}`, 's tm', 'start');
  };

  // Problema: la energía de un resorte doble
  const AE = [[3, 1], [1, 3]], PE = caja(-2.5, 2.5, -2.5, 2.5, 14, 14, 38, 38);
  const energia = (v, K) => {
    const u = [Math.cos(v.a * D), Math.sin(v.a * D)], E = qf(AE, u);
    return rej(K, PE) + K.pl(Array.from({ length: 73 }, (_, i) => [PE.X(Math.cos(i * 5 * D)), PE.Y(Math.sin(i * 5 * D))]), 'lm')
      + fl(K, PE.X(0), PE.Y(0), PE.X(u[0]), PE.Y(u[1]), 'la') + K.t(214, 40, 'E = 3x² + 2xy + 3y²', 's ta', 'start')
      + K.t(214, 90, `E(u) = ${r2(E)}`, 's to', 'start') + K.r(214, 100, E * 24, 14, 'fo', 3) + K.t(214, 140, `u a ${v.a}°`, 's ta', 'start');
  };
  const Eu = a => qf(AE, [Math.cos(a * D), Math.sin(a * D)]);

  xpLec('lin-37', [
    ['Una forma, una matriz',
      xpMira('dibujo', 'Una **forma cuadrática** solo tiene términos de grado dos, y cabe entera en una matriz simétrica.', { dib: forma, v: { a: 0, b: 0, c: 0, x: 0, n: 0 }, alto: 226 }, [
        ['Una forma cuadrática solo tiene términos de grado dos: x², xy e y².', {}],
        ['El coeficiente de x² va arriba a la izquierda y el de y², abajo a la derecha.', { a: 1, c: 1 }],
        ['El de xy se parte por la mitad: −2 y −2, uno a cada lado. Así la matriz queda simétrica.', { b: 1 }],
        ['Con esa matriz, q se escribe xᵀAx: un vector, una matriz y el mismo vector.', { x: 1 }, '$q = \\mathbf x^{\\mathsf T} A\\,\\mathbf x$'],
        ['Los puntos con q = 14 forman una curva: aquí, una elipse inclinada.', { n: 1 }],
      ], 'Toda forma cuadrática es xᵀAx con A simétrica: la diagonal lleva x² e y², y el término xy se reparte en dos mitades.'),
      xpHaz('dibujo', 'Desliza el número de las dos casillas de fuera para que la matriz sea la de $q = 2x^2 + 6xy + 2y^2$.', {
        dib: reparte, v: { m: 6 }, alto: 236, manijas: [{ k: 'm', min: -3, max: 6, paso: 1, et: 'casillas de fuera' }], metas: { m: 3 },
        lee: v => `$2x^2 ${v.m < 0 ? '-' : '+'} ${Math.abs(2 * v.m)}xy + 2y^2$`,
        dice: v => (v.m === 3 ? 'Las dos mitades suman 6xy: es la matriz de q.' : v.m === 6 ? 'Así el término cruzado sale 12xy: el 6 se contó dos veces.' : `Con ${sg(v.m)} en cada casilla sale ${sg(2 * v.m)}xy.`) },
        'Cada casilla de fuera lleva la mitad del coeficiente de $xy$: $3 + 3 = 6$.')],
    ['Girar hasta los ejes principales',
      xpMira('dibujo', 'El término $xy$ inclina la curva. Si se miden las cosas sobre los **ejes propios**, desaparece.', { dib: gira, v: { g: 0, e: 0, s: 0 }, alto: 226 }, [
        ['La curva 3x² − 4xy + 6y² = 14 está inclinada por culpa del término xy.', {}],
        ['Gira los ejes hasta los vectores propios de A: (2, 1) y (1, −2).', { g: 1 }],
        ['En esos ejes nuevos, y₁ e y₂, el término cruzado desaparece. Los coeficientes son los valores propios.', { e: 1 }, '$2y_1^2 + 7y_2^2 = 14$'],
        ['Dividiendo entre 14 se leen los semiejes: raíz de 7 sobre y₁ y raíz de 2 sobre y₂.', { s: 1 }],
        ['Girar no cambia la forma de la curva, solo cómo se escribe.', {}],
      ], 'Con x = Qy la forma pasa a λ₁y₁² + λ₂y₂²: los ejes principales son los vectores propios.'),
      xpHaz('dibujo', 'Gira el eje $y_1$ de la curva $3x^2 - 2xy + 3y^2 = 8$ hasta que en los ejes girados **no quede término cruzado**.', {
        dib: rota, v: { a: 0 }, alto: 210, manijas: [angulo(PR, 2.6, 165, 180)], cumple: v => v.a === 45 || v.a === 135, sol: { a: 45 },
        lee: v => { const [a, b, c] = enGiro(A2, v.a); return `$${n2(a)}\\,y_1^2 + (${n2(b)})\\,y_1y_2 + ${n2(c)}\\,y_2^2 = 8$`; },
        dice: v => (v.a === 45 ? 'Sin término cruzado: 2y₁² + 4y₂² = 8.' : v.a === 135 ? 'Sin término cruzado: 4y₁² + 2y₂² = 8.' : 'Todavía queda término cruzado.') },
        'A $45°$ los ejes son los vectores propios $(1, 1)$ y $(-1, 1)$: la curva es $2y_1^2 + 4y_2^2 = 8$, una elipse.')],
    ['Clasificar por los valores propios',
      xpMira('dibujo', 'Sin dibujar nada, los **signos** de los valores propios dicen qué curva es $\\mathbf x^{\\mathsf T}A\\mathbf x = c$.', { dib: tipos, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 224 }, [
        ['Los valores propios dicen qué curva es xᵀAx = c, con c positivo, sin dibujarla.', {}],
        ['Si los dos son positivos, la curva es una elipse: la forma es definida positiva.', { a: 1 }],
        ['Si tienen signos opuestos, es una hipérbola: la forma es indefinida.', { b: 1 }],
        ['Si uno es cero, quedan dos rectas paralelas: la forma es semidefinida.', { c: 1 }],
        ['Y como el producto de los valores propios es el determinante, a veces basta det A.', { d: 1 }, '$\\det A = \\lambda_1\\lambda_2$'],
      ], 'Valores propios positivos: elipse. Signos opuestos: hipérbola. Uno cero: dos rectas paralelas.'),
      xpHaz('dibujo', 'Elige $k$ para que la forma $x^2 + 2kxy + y^2$ tenga valores propios $3$ y $-1$.', {
        dib: signos, v: { k: 0 }, alto: 236, manijas: [{ k: 'k', min: -3, max: 3, paso: 1, et: 'k' }], cumple: v => v.k === 2 || v.k === -2, sol: { k: 2 },
        lee: v => `$\\lambda_1 = ${1 + v.k},\\; \\lambda_2 = ${1 - v.k}$`,
        dice: v => (v.k === 2 || v.k === -2 ? 'λ = 3 y −1: signos opuestos, una hipérbola.' : `λ = ${sg(1 + v.k)} y ${sg(1 - v.k)}: no son 3 y −1.`) },
        'Los valores propios de esa matriz son $1 + k$ y $1 - k$: con $k = 2$ (o $k = -2$) quedan $3$ y $-1$, y la curva es una hipérbola.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'La energía de un resorte doble es $E = 3x^2 + 2xy + 3y^2$. Gira la dirección unitaria $\\mathbf u$ hasta donde $E$ es **máxima**.', {
        dib: energia, v: { a: 0 }, alto: 220, manijas: [angulo(PE, 1, 345, 360)], cumple: v => v.a === 45 || v.a === 225, sol: { a: 45 },
        lee: v => `$E(\\mathbf u) = ${n2(Eu(v.a))}$`,
        dice: v => (v.a === 45 || v.a === 225 ? 'E = 4, el mayor valor propio: dirección (1, 1).' : v.a === 135 || v.a === 315 ? 'E = 2: es el mínimo, el menor valor propio.' : `E = ${r2(Eu(v.a))}: sigue girando.`) },
        'Sobre el círculo unidad $E$ va de $2$ a $4$, sus valores propios: el máximo está en el vector propio $(1, 1)/\\sqrt2$.')],
  ], 'Una forma cuadrática es xᵀAx; en los ejes propios queda λ₁y₁² + λ₂y₂², y los signos de los λ dicen si es elipse o hipérbola.');
}
