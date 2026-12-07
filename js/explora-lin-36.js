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
