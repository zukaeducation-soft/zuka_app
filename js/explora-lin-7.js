// Álgebra Lineal · explicación de lin-7 «Sistemas homogéneos e independencia lineal» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: un homogéneo siempre tiene la trivial; la pregunta es si tiene más. Los ejemplos no son los de los ejercicios.
// Las piezas de dibujo son locales (el kit LK vive con los juegos y aquí no está cargado), con el mismo trazo que LK.
{
  const sg = n => String(n).replace(/-/g, '−');
  const r1 = x => Math.round(x * 10) / 10;
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P, cada = 2) => {
    let h = '';
    for (let x = P.x0; x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = P.y0; y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    const yx = P.y0 < 0 ? P.Y(0) + 13 : P.Y(P.y0) + 13, xy = P.x0 < 0 ? P.X(0) - 5 : P.X(P.x0) - 5;
    for (let x = P.x0; x <= P.x1; x++) if (x && x % cada === 0) h += K.t(P.X(x), yx, sg(x), 's tm');
    for (let y = P.y0; y <= P.y1; y++) if (y && y % cada === 0) h += K.t(xy, P.Y(y) + 4, sg(y), 's tm', 'end');
    return h;
  };
  const rec = (K, P, a, b, c, cls) => {
    const q = [], m = (x, y) => { if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) q.push([x, y]); };
    if (Math.abs(b) > 1e-9) { m(P.x0, (c - a * P.x0) / b); m(P.x1, (c - a * P.x1) / b); }
    if (Math.abs(a) > 1e-9) { m((c - b * P.y0) / a, P.y0); m((c - b * P.y1) / a, P.y1); }
    let s = null, d = 0;
    q.forEach(u => q.forEach(w => { const e = Math.hypot(u[0] - w[0], u[1] - w[1]); if (e > d + 1e-9) { d = e; s = [u, w]; } }));
    return s ? K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls) : '';
  };
  // Flecha con punta llena, como LK.flecha.
  const REL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fle = (K, x1, y1, x2, y2, cls = 'la', et = '') => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a), n = K.n;
    const base = cls.split(' ').find(c => REL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + `<polygon class="xf ${REL[base]}" points="${n(x2)},${n(y2)} ${n(bx - s * Math.sin(a))},${n(by + s * Math.cos(a))} ${n(bx + s * Math.sin(a))},${n(by - s * Math.cos(a))}"/>`
      + (et ? K.t(x2 + 12 * Math.cos(a) - 10 * Math.sin(a), y2 + 12 * Math.sin(a) + 10 * Math.cos(a) + 4, et, { la: 'ta', lg: 'tg', lf: 'tf', lo: 'to', lm: 'tm' }[base]) : '');
  };
  const fv = (K, P, a, b, cls, et) => fle(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et);
  // Matriz con corchetes (como LK.mat): M de textos o números, w ancho de columna.
  const mat = (K, x, y, M, w = 26, cls = () => '') => {
    const H = 22 * M.length + 8, W = w * M[0].length + 14;
    return K.pl([[x + 6, y], [x, y], [x, y + H], [x + 6, y + H]], 'lk-cb') + K.pl([[x + W - 6, y], [x + W, y], [x + W, y + H], [x + W - 6, y + H]], 'lk-cb')
      + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * 22 + 16, sg(e), cls(i, j))).join('')).join('');
  };

  // 1 · siempre hay solución: dos rectas por el origen
  const P1 = pl({ x0: -4, x1: 4, y0: -4, y1: 4 }, 222, 118, 23);
  const th0 = Math.atan2(-3, 1), th1 = Math.atan2(1, 2);
  const triv = (v, K) => {
    const t = th0 + (th1 - th0) * v.giro, d = [Math.cos(t), Math.sin(t)];
    let h = rej(K, P1) + K.f(v.r1, rec(K, P1, 1, -2, 0, 'lg gr') + K.t(8, 22, 'x − 2y = 0', 's tg', 'start'))
      + K.f(v.r2, rec(K, P1, d[1], -d[0], 0, 'la gr') + K.t(8, 42, v.giro > 0.99 ? '2x − 4y = 0' : v.giro < 0.01 ? '3x + y = 0' : 'gira…', 's ta', 'start'))
      + K.f(v.o, K.c(P1.X(0), P1.Y(0), 6, 'fO') + K.t(P1.X(0) + 10, P1.Y(0) + 18, '(0, 0)', 's to', 'start'));
    for (let k = -3; k <= 3; k++) if (k) h += K.f(v.rec, K.c(P1.X(2 * k * 0.66), P1.Y(k * 0.66), 3.5, 'fO'));
    return h + mat(K, 8, 60, [[1, -2, 0], [v.giro > 0.5 ? 2 : 3, v.giro > 0.5 ? -4 : 1, 0]], 26);
  };
  const triH = (v, K) => rej(K, P1) + rec(K, P1, 1, 3, 0, 'lg gr') + rec(K, P1, 2, v.k, 0, 'la gr') + K.t(8, 22, 'x + 3y = 0', 's tg', 'start')
    + K.t(8, 42, `2x + ${sg(v.k)}y = 0`, 's ta', 'start') + K.c(P1.X(0), P1.Y(0), 4, 'fk');

  // 2 · particular más homogénea
  const P2 = pl({ x0: -4, x1: 5, y0: -3, y1: 5 }, 128, 150, 22);
  const part = (v, K) => {
    const q = [1 + v.t, 2 - v.t];
    return rej(K, P2) + K.f(v.n, rec(K, P2, 1, 1, 0, 'lm gr') + K.t(P2.X(-4) + 4, P2.Y(4) + 4, 'x + y = 0', 's tm', 'start'))
      + K.f(v.b, rec(K, P2, 1, 1, 3, 'la gr') + K.t(332, 24, 'x + y = 3', 's ta', 'end'))
      + K.f(v.p, K.c(P2.X(1), P2.Y(2), 5, 'fA') + K.t(P2.X(1) + 9, P2.Y(2) - 8, 'p', 's ta', 'start'))
      + (v.t > 0.05 ? fv(K, P2, [1, 2], q, 'lg', '') + K.c(P2.X(q[0]), P2.Y(q[1]), 6, 'fO')
        + K.t(332, 44, `p + h = (${sg(r1(q[0]))}, ${sg(r1(q[1]))})`, 's to', 'end') : '');
  };
  const partH = (v, K) => rej(K, P2) + rec(K, P2, 1, 1, 0, 'lm gr d') + rec(K, P2, 1, 1, 3, 'la') + K.c(P2.X(1), P2.Y(2), 4, 'fA')
    + K.t(P2.X(1) + 8, P2.Y(2) - 8, 'p', 's ta', 'start') + K.t(332, 24, `${sg(v.x)} + ${sg(v.y)} = ${sg(v.x + v.y)}`, v.x + v.y === 3 ? 'to' : 'ta', 'end');

  // 3 · independencia con el homogéneo
  const P3 = pl({ x0: -2, x1: 6, y0: -1, y1: 5 }, 92, 168, 26);
  const indep = (v, K) => {
    const O = [0, 0], A = [1, 2], B = [3, 1], C = [4, 3];
    let h = rej(K, P3) + K.f(v.a, fv(K, P3, O, A, 'la gr', 'v₁')) + K.f(v.b, fv(K, P3, O, B, 'lg gr', 'v₂'))
      + K.f(v.c3 * (1 - v.cad), fv(K, P3, O, C, 'lf gr', 'v₃'));
    if (v.cad > 0.01) h += K.f(v.cad, fv(K, P3, A, C, 'lg gr', '') + fv(K, P3, C, O, 'lf gr', '−v₃') + K.c(P3.X(0), P3.Y(0), 6, 'fO'));
    return h + mat(K, 258, 20, v.c3 > 0.5 ? [[1, 3, 4], [2, 1, 3]] : [[1, 3], [2, 1]], 22, (i, j) => (j === 2 ? 'tf' : ''));
  };
  const P3b = pl({ x0: -1, x1: 5, y0: -3, y1: 7 }, 70, 150, 17);
  const indH = (v, K) => rej(K, P3b) + fv(K, P3b, [0, 0], [1, 3], 'la gr', 'u') + (v.t ? fv(K, P3b, [0, 0], [2, v.t], 'lg gr', 'w') : '')
    + rec(K, P3b, 3, -1, 0, 'lm d') + K.t(332, 40, `det = ${sg(v.t - 6)}`, v.t === 6 ? 'to' : 'ta', 'end') + K.t(332, 60, `w = (2, ${sg(v.t)})`, 's tm', 'end');

  // Problema: mezclar dos tintes para obtener un tercero
  const COMP = ['rojo', 'azul', 'blanco'], U = [1, 0, 2], V = [0, 1, 1], W = [2, 3, 7];
  const tinte = (v, K) => {
    let h = K.t(8, 18, 'litros de pigmento por galón', 's tm', 'start');
    COMP.forEach((n, i) => {
      const y = 40 + i * 44, m = v.a * U[i] + v.b * V[i], ok = m === W[i];
      h += K.t(60, y + 15, n, 's tm', 'end') + K.r(68, y, W[i] * 30, 22, 'fn', 4) + K.l(68 + W[i] * 30, y - 4, 68 + W[i] * 30, y + 26, 'lo gr')
        + K.r(68, y + 2, v.a * U[i] * 30, 18, 'fa', 3) + K.r(68 + v.a * U[i] * 30, y + 2, v.b * V[i] * 30, 18, 'fg', 3)
        + K.t(332, y + 15, `${m} de ${W[i]}`, `s ${ok ? 'to' : 'tm'}`, 'end');
    });
    return h;
  };

  xpLec('lin-7', [
    ['Siempre hay una solución',
      xpMira('dibujo', 'Un sistema **homogéneo** tiene ceros a la derecha. Eso le garantiza algo.', { dib: triv, v: { r1: 0, r2: 0, giro: 0, o: 0, rec: 0 }, alto: 230 }, [
        ['Un sistema es homogéneo si todos sus términos de la derecha son cero: Ax = 0.', { r1: 1 }, '$x - 2y = 0$'],
        ['Cada ecuación es una recta que pasa por el origen, porque (0, 0) la cumple.', { r2: 1 }, '$3x + y = 0$'],
        ['Por eso nunca es inconsistente: x = 0 siempre sirve. Es la solución trivial.', { o: 1 }, '$\\mathbf{x} = \\mathbf{0}$'],
        ['Si las rectas se cruzan, el origen es la única solución.', {}, '$\\det = 1 + 6 = 7 \\neq 0$'],
        ['Si la segunda gira hasta coincidir con la primera, toda la recta resuelve el sistema.', { giro: 1, rec: 1 }, '$2x - 4y = 0$'],
        ['Con más incógnitas que ecuaciones siempre sobra una libre: infinitas soluciones.', {}],
      ], 'Un homogéneo siempre tiene la trivial; tiene más soluciones cuando queda una variable libre.'),
      xpHaz('dibujo', 'Sistema $x + 3y = 0$, $2x + ky = 0$. Elige $k$ para que tenga soluciones **no triviales**.', { dib: triH, v: { k: 0 }, metas: { k: 6 }, alto: 260,
        manijas: [{ k: 'k', min: -8, max: 8, paso: 1, et: 'k' }],
        lee: v => `$\\det = 1 \\cdot (${v.k}) - 3 \\cdot 2 = ${v.k - 6}$`,
        dice: v => (v.k === 6 ? 'Las dos rectas son la misma: infinitas soluciones.' : 'Se cruzan solo en el origen: solo la trivial.') },
        'Con $k = 6$ la segunda ecuación es la primera por 2: la misma recta.')],
    ['Particular más homogénea',
      xpMira('dibujo', 'El homogéneo también sirve para entender los sistemas que **no** lo son.', { dib: part, v: { n: 0, b: 0, p: 0, t: 0 }, alto: 230 }, [
        ['Ahora un sistema con lado derecho: x + y = 3. Primero miramos su homogéneo, x + y = 0.', { n: 1 }],
        ['Las soluciones de x + y = 3 forman otra recta, paralela a la del homogéneo.', { b: 1 }],
        ['Una solución cualquiera, p = (1, 2), se llama particular.', { p: 1 }, '$1 + 2 = 3$'],
        ['Si a p le sumas una solución h del homogéneo, sigues en la recta: A(p + h) = b + 0.', { t: 2 }, '$(1, 2) + 2(1, -1) = (3, 0)$'],
        ['Así salen todas: solución general = una particular + las del homogéneo.', {}, '$\\mathbf{x} = \\mathbf{p} + t(1, -1)$'],
      ], 'Las soluciones de $A\\mathbf{x} = \\mathbf{b}$ son una particular más todas las del homogéneo.'),
      xpHaz('dibujo', 'Arrastra el punto a **otra** solución de $x + y = 3$, distinta de $\\mathbf{p} = (1, 2)$.', { dib: partH, v: { x: -2, y: -2 }, alto: 230,
        manijas: [{ k: ['x', 'y'], min: [-4, -3], max: [5, 5], paso: 1, en: v => [P2.X(v.x), P2.Y(v.y)], de: (x, y) => [(x - 128) / 22, (150 - y) / 22] }],
        cumple: v => v.x + v.y === 3 && v.x !== 1, sol: { x: 3, y: 0 }, lee: v => `$(${v.x}, ${v.y}) - (1, 2) = (${v.x - 1}, ${v.y - 2})$`,
        dice: v => (v.x + v.y === 3 ? (v.x === 1 ? 'Esa es p: busca otra.' : 'Otra solución: le sumaste a p una del homogéneo.') : `Da ${v.x + v.y}; tiene que dar 3.`) },
        'Por ejemplo $(3, 0) = (1, 2) + 2(1, -1)$: la diferencia con $\\mathbf{p}$ resuelve $x + y = 0$.')],
    ['Independencia, con el homogéneo',
      xpMira('dibujo', 'Con un homogéneo se decide si unos vectores son **independientes**.', { dib: indep, v: { a: 0, b: 0, c3: 0, cad: 0 }, alto: 200 }, [
        ['¿Hay c₁, c₂ no ambos cero con c₁v₁ + c₂v₂ = 0? Tomemos v₁ = (1, 2), v₂ = (3, 1).', { a: 1, b: 1 }],
        ['Es un sistema homogéneo con v₁ y v₂ como columnas. Su determinante es 1 − 6 = −5.', {}, '$\\det\\begin{bmatrix} 1 & 3 \\\\ 2 & 1 \\end{bmatrix} = -5$'],
        ['Determinante distinto de cero: solo la trivial. Son independientes.', {}],
        ['Añade v₃ = (4, 3). Ahora hay tres vectores en el plano.', { c3: 1 }],
        ['v₁ + v₂ − v₃ = 0: la cadena vuelve al origen sin que todos los c sean cero.', { cad: 1 }, '$\\mathbf{v}_1 + \\mathbf{v}_2 - \\mathbf{v}_3 = \\mathbf{0}$'],
        ['Son dependientes: v₃ no aporta una dirección nueva; ya está en gen{v₁, v₂}.', {}],
      ], 'Independientes: el homogéneo con esos vectores como columnas tiene solo la solución trivial.'),
      xpHaz('dibujo', 'Elige $t$ para que $\\{(1, 3), (2, t)\\}$ sea **dependiente**.', { dib: indH, v: { t: 0 }, metas: { t: 6 }, alto: 260,
        manijas: [{ k: 't', min: -3, max: 7, paso: 1, et: 't' }],
        lee: v => `$\\det\\begin{bmatrix} 1 & 2 \\\\ 3 & ${v.t} \\end{bmatrix} = ${v.t - 6}$`,
        dice: v => (v.t === 6 ? 'w = 2u: están en la misma recta, son dependientes.' : 'Apuntan a direcciones distintas: independientes.') },
        'Con $t = 6$, $(2, 6) = 2(1, 3)$: uno es múltiplo del otro.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un tinte trae (rojo, azul, blanco) = (1, 0, 2) por galón, otro (0, 1, 1). ¿Con cuántos de cada uno sale el tinte (2, 3, 7)?', { dib: tinte, v: { a: 0, b: 0 }, metas: { a: 2, b: 3 }, alto: 270,
        manijas: [{ k: 'a', min: 0, max: 4, paso: 1, et: 'galones del primero' }, { k: 'b', min: 0, max: 4, paso: 1, et: 'galones del segundo' }],
        lee: v => `$${v.a}(1, 0, 2) + ${v.b}(0, 1, 1) = (${v.a}, ${v.b}, ${2 * v.a + v.b})$`,
        dice: v => (v.a === 2 && v.b === 3 ? 'Sale exacto: el tercer tinte es combinación de los otros dos. Son dependientes.' : 'Todavía no cuadra: compara barra por barra.') },
        'Rojo pide 2 del primero y azul 3 del segundo; el blanco confirma: $2 \\cdot 2 + 3 = 7$. Los tres vectores son dependientes.')],
  ], 'Un homogéneo siempre tiene la trivial; si tiene más, sus columnas son dependientes y alguna es combinación de las otras.');
}
