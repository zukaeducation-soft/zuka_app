// Álgebra Lineal · explicación de lin-14 «Determinante por cofactores» (spec 2026-12-07-curso-algebra-lineal). Intuición primero:
// el determinante 2 × 2 como área con signo, luego menores y cofactores, el desarrollo por una línea y los atajos (Sarrus y
// triangulares). Los ejemplos no son los de los ejercicios. Piezas locales con el mismo trazo del kit LK (aquí LK aún no está
// cargado en todas las pruebas).
{
  const sg = n => String(n).replace('-', '−');
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fl = (K, x1, y1, x2, y2, cls = 'la', et = '', dx = 8, dy = -6) => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[base])
      + (et ? K.t(x2 + dx, y2 + dy, et, `s ${base === 'lg' ? 'tg' : base === 'lo' ? 'to' : base === 'lf' ? 'tf' : 'ta'}`, 'start') : '');
  };
  // Matriz con corchetes: (x, y) arriba a la izquierda. `cls(i, j)` da la clase de cada entrada.
  const mat = (K, x, y, M, w = 26, h = 22, cls = () => 's') => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (X, l) => K.pl([[X + 6 * l, y], [X, y], [X, y + H], [X + 6 * l, y + H]], 'lk-cb');
    return c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), cls(i, j))).join('')).join('');
  };
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const par = (P, a, b) => [[P.X(0), P.Y(0)], [P.X(a[0]), P.Y(a[1])], [P.X(a[0] + b[0]), P.Y(a[1] + b[1])], [P.X(b[0]), P.Y(b[1])]];
  const d2 = (a, b) => a[0] * b[1] - a[1] * b[0];

  // 1 · el área con signo
  const P1 = caja(-1, 8, -1, 6, 30, 16, 26, 26), U1 = [4, 1], V1 = [2, 3];
  const area = (v, K) => {
    const V = [2, 3 - 2.5 * v.pl], O = [P1.X(0), P1.Y(0)], at = q => [P1.X(q[0]), P1.Y(q[1])], d = Math.round(d2(U1, V) * 2) / 2;
    let h = rej(K, P1) + K.f(v.ar, K.p(par(P1, U1, V), v.gi ? 'fhg' : 'fh'));
    h += fl(K, ...O, ...at(U1), 'lg', 'u') + fl(K, ...O, ...at(V), 'lo', 'v', -18, -4);
    h += K.f(v.ar, K.t(332, 18, `área = ${Math.abs(d)}`, 's ta', 'end'));
    h += K.f(v.gi, K.t(332, 36, `det[u v] = ${sg(d)}`, 's to', 'end') + K.t(332, 54, `det[v u] = ${sg(-d)}`, 's tf', 'end'));
    return h;
  };
  const P1b = caja(-4, 5, -3, 5, 30, 14, 30, 24);
  const busca = (v, K) => {
    const O = [P1b.X(0), P1b.Y(0)], W = [v.x, v.y], d = d2([2, 1], W);
    return rej(K, P1b) + K.p(par(P1b, [2, 1], W), d === 5 ? 'fhg' : 'fh') + fl(K, ...O, P1b.X(2), P1b.Y(1), 'lg', 'u') + fl(K, ...O, P1b.X(v.x), P1b.Y(v.y), 'la gr', 'v')
      + K.t(332, 14, `det = ${sg(d)}`, `s ${d === 5 ? 'to' : 'ta'}`, 'end');
  };

  // 2 · menores y cofactores
  const M2 = [[3, 1, 2], [1, 4, 0], [2, 5, 1]];
  const cof = (v, K) => {
    const tacha = (i, j) => v.cr && (i === 0 || j === 1);
    let h = K.t(8, 16, 'A', 's ta', 'start') + mat(K, 20, 24, M2, 30, 26, (i, j) => (tacha(i, j) ? (i === 0 && j === 1 ? 's to' : 's tm') : 's'));
    h += K.f(v.cr, K.l(24, 41, 128, 41, 'lf') + K.l(65, 28, 65, 110, 'lf'));
    h += K.f(v.me, K.t(150, 46, 'M₁₂ = det', 's', 'start') + mat(K, 220, 26, [[1, 0], [2, 1]], 24, 22) + K.t(300, 60, '= 1', 's to', 'start'));
    h += K.f(v.si, mat(K, 20, 130, [['+', '−', '+'], ['−', '+', '−'], ['+', '−', '+']], 30, 26, (i, j) => ((i + j) % 2 ? 's tf' : 's tg')) + K.t(150, 170, 'signo (−1)ⁱ⁺ʲ', 's', 'start'));
    h += K.f(v.co, K.t(150, 196, 'C₁₂ = −M₁₂ = −1', 's tf', 'start'));
    h += K.f(v.de, K.t(150, 222, 'det A = 12 − 1 − 6 = 5', 's ta', 'start'));
    return h;
  };
  const c23 = (v, K) => mat(K, 20, 24, M2, 30, 26, (i, j) => (i === 1 || j === 2 ? 's tm' : 's')) + K.l(24, 65, 128, 65, 'lf') + K.l(125, 28, 125, 110, 'lf')
    + K.t(150, 50, 'C₂₃ = (−1)²⁺³ · M₂₃', 's', 'start') + K.t(150, 76, `tu valor: ${sg(v.c)}`, `s ${v.c === -13 ? 'to' : 'ta'}`, 'start');

  // 3 · atajos
  const P3 = [[2, 1, 0], [1, 3, 1], [0, 2, 4]], T3 = [[2, 5, 1], [0, 3, 4], [0, 0, -1]];
  const atajo = (v, K) => {
    const w = 28, X = j => 26 + j * w, Y = i => 40 + i * 24;
    let h = K.t(8, 16, 'Sarrus: copia las dos primeras columnas', 's tm', 'start');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) h += K.t(X(j), Y(i), sg(P3[i][j % 3]), j > 2 ? 's tm' : 's');
    h += K.l(X(2.5), 26, X(2.5), 94, 'ls d');
    for (let s = 0; s < 3; s++) h += K.f(v.ba, K.l(X(s) - 4, Y(0) - 8, X(s + 2) + 4, Y(2) - 2, 'lg')) + K.f(v.su, K.l(X(s) - 4, Y(2) - 2, X(s + 2) + 4, Y(0) - 8, 'lf'));
    h += K.f(v.ba, K.t(180, 36, 'bajan: 24 + 0 + 0 = 24', 's tg', 'start'));
    h += K.f(v.su, K.t(180, 58, 'suben: 0 + 4 + 4 = 8', 's tf', 'start'));
    h += K.f(v.su, K.t(180, 84, 'det = 24 − 8 = 16', 's ta', 'start'));
    h += K.f(v.tr, mat(K, 20, 120, T3, 30, 26, (i, j) => (i === j ? 's ta' : i > j ? 's tm' : 's')) + K.t(150, 150, 'triangular: ceros abajo', 's tm', 'start'));
    h += K.f(v.pr, K.t(150, 176, 'det = 2 · 3 · (−1) = −6', 's to', 'start'));
    return h;
  };
  const cero = (v, K) => {
    const N = [[2, 0, 1], [1, 3, 0], [4, 0, v.a]], d = 3 * (2 * v.a - 4);
    return mat(K, 20, 24, N, 30, 26, (i, j) => (j === 1 ? 's to' : 's')) + K.r(64, 26, 28, 84, 'fh', 4)
      + K.t(150, 46, 'columna 2: un solo término', 's to', 'start') + K.t(150, 72, `det = 3·(2·${sg(v.a)} − 4)`, 's', 'start') + K.t(150, 98, `= ${sg(d)}`, `s ${d === 6 ? 'to' : 'ta'}`, 'start');
  };

  // Problema: el sprite que se aplasta
  const PS = caja(-1, 9, -1, 10, 40, 14, 20, 20);
  const sprite = (v, K) => {
    const a = [2, 3], b = [v.t, 6], d = d2(a, b), O = [PS.X(0), PS.Y(0)];
    return rej(K, PS) + K.p(par(PS, [1, 0], [0, 1]), 'fhg') + K.p(par(PS, a, b), d ? 'fh' : 'fhg') + fl(K, ...O, PS.X(2), PS.Y(3), 'lg', 'T(e₁)') + fl(K, ...O, PS.X(v.t), PS.Y(6), 'lo', 'T(e₂)', -46, -4)
      + K.t(332, 18, `det T = ${sg(d)}`, `s ${d ? 'ta' : 'to'}`, 'end') + K.t(332, 36, d ? `área × ${Math.abs(d)}` : 'aplastado', 's tm', 'end');
  };

  xpLec('lin-14', [
    ['Un número con signo',
      xpMira('dibujo', 'El **determinante** de dos vectores mide el área del paralelogramo que forman, con un signo que dice hacia dónde gira.', { dib: area, v: { ar: 0, gi: 0, pl: 0 }, alto: 210 }, [
        ['Dos flechas, u = (4, 1) y v = (2, 3), salen del origen.', {}],
        ['Juntas arman un paralelogramo. Su área es 4·3 − 1·2 = 10.', { ar: 1 }, '$\\det\\begin{bmatrix} 4 & 2 \\\\ 1 & 3 \\end{bmatrix} = 4 \\cdot 3 - 2 \\cdot 1 = 10$'],
        ['Si cambias el orden, el área es la misma pero el giro va al revés: el signo cambia.', { gi: 1 }],
        ['Ahora baja la punta de v hasta que quede en la misma recta que u.', { pl: 1 }],
        ['El paralelogramo se aplasta y el determinante vale 0: los dos vectores son paralelos.', {}, '$4 \\cdot 0.5 - 1 \\cdot 2 = 0$'],
      ], 'En 2 × 2, $\\det = ad - bc$ es el área con signo del paralelogramo de las columnas; vale 0 si son paralelas.'),
      xpHaz('dibujo', 'Con $\\mathbf{u} = (2, 1)$, arrastra la punta de $\\mathbf{v}$ hasta que $\\det[\\mathbf{u}\\;\\mathbf{v}] = 5$.', { dib: busca, v: { x: 3, y: 0 }, alto: 220,
        manijas: [{ k: ['x', 'y'], min: [-4, -3], max: [5, 5], paso: 1, en: v => [P1b.X(v.x), P1b.Y(v.y)], de: (x, y) => [(x - 30) / 30 - 4, 5 - (y - 14) / 24] }],
        cumple: v => 2 * v.y - v.x === 5, sol: { x: 1, y: 3 }, lee: v => `$2 \\cdot ${v.y} - 1 \\cdot ${v.x} = ${2 * v.y - v.x}$`,
        dice: v => (2 * v.y - v.x === 5 ? 'Área 5 y el giro de u a v va en contra del reloj.' : 2 * v.y - v.x === -5 ? 'Área 5, pero con signo −: el giro va al revés.' : 'Todavía no: mira el área del paralelogramo.') },
        'Cualquier $\\mathbf{v}$ con $2v_2 - v_1 = 5$ sirve, como $(1, 3)$ o $(-1, 2)$: todos quedan en una recta paralela a $\\mathbf{u}$.')],
    ['Menores y cofactores',
      xpMira('dibujo', 'En $3 \\times 3$ el determinante se arma con determinantes $2 \\times 2$ más chicos: los **menores**.', { dib: cof, v: { cr: 0, me: 0, si: 0, co: 0, de: 0 }, alto: 236 }, [
        ['Para la entrada de la fila 1 y columna 2, tacha su fila y su columna.', { cr: 1 }],
        ['Lo que queda es una matriz 2 × 2. Su determinante es el menor M₁₂ = 1.', { me: 1 }, '$M_{12} = \\det\\begin{bmatrix} 1 & 0 \\\\ 2 & 1 \\end{bmatrix} = 1$'],
        ['Cada casilla lleva un signo, como un tablero de ajedrez que empieza en +.', { si: 1 }],
        ['El cofactor es el menor con su signo. En la casilla (1, 2) el signo es −.', { co: 1 }, '$C_{12} = (-1)^{1+2} M_{12} = -1$'],
        ['El determinante es cada entrada de la fila 1 por su cofactor, todo sumado.', { de: 1 }, '$3 \\cdot 4 + 1 \\cdot (-1) + 2 \\cdot (-3) = 5$'],
      ], 'El cofactor $C_{ij} = (-1)^{i+j} M_{ij}$; el determinante es la suma de entrada por cofactor a lo largo de una fila.'),
      xpHaz('dibujo', 'En la misma matriz, mueve el número hasta el **cofactor** $C_{23}$ (fila 2, columna 3).', { dib: c23, v: { c: 0 }, alto: 150,
        manijas: [{ k: 'c', min: -15, max: 15, paso: 1, et: 'C₂₃' }], metas: { c: -13 }, lee: v => `$C_{23} = ${v.c}$`,
        dice: v => (v.c === -13 ? 'Eso: el menor vale 13 y la casilla (2, 3) lleva signo −.' : v.c === 13 ? 'Ese es el menor; falta el signo de la casilla (2, 3).' : 'Calcula el 2 × 2 que queda sin la fila 2 ni la columna 3.') },
        '$M_{23} = \\det\\begin{bmatrix} 3 & 1 \\\\ 2 & 5 \\end{bmatrix} = 13$ y $(-1)^{2+3} = -1$: $C_{23} = -13$.')],
    ['Atajos que ahorran cuentas',
      xpMira('dibujo', 'Se puede desarrollar por **cualquier** fila o columna y da lo mismo. Hay atajos para no hacer de más.', { dib: atajo, v: { ba: 0, su: 0, tr: 0, pr: 0 }, alto: 200 }, [
        ['Conviene la fila o columna con más ceros: cada cero borra un término entero.', {}],
        ['En 3 × 3, Sarrus: copia dos columnas y multiplica las diagonales que bajan.', { ba: 1 }, '$2 \\cdot 3 \\cdot 4 + 1 \\cdot 1 \\cdot 0 + 0 \\cdot 1 \\cdot 2 = 24$'],
        ['Luego resta las que suben. Aquí queda 24 − 8 = 16. Solo sirve en 3 × 3.', { su: 1 }],
        ['Si debajo de la diagonal todo es cero, la matriz es triangular.', { tr: 1 }],
        ['Su determinante es el producto de la diagonal: desarrollando por la columna 1 sale solo.', { pr: 1 }, '$2 \\cdot 3 \\cdot (-1) = -6$'],
      ], 'Desarrolla por la línea con más ceros; en 3 × 3 sirve Sarrus y en una triangular basta multiplicar la diagonal.'),
      xpHaz('dibujo', 'La columna 2 tiene dos ceros. Desarrolla por ella y elige $a$ para que $\\det = 6$.', { dib: cero, v: { a: 0 }, alto: 150,
        manijas: [{ k: 'a', min: -3, max: 6, paso: 1, et: 'a' }], metas: { a: 3 }, lee: v => `$\\det = ${3 * (2 * v.a - 4)}$`,
        dice: v => (v.a === 3 ? 'Justo: 3 · (6 − 4) = 6.' : 'Por la columna 2 solo queda el 3 por su cofactor.') },
        'Por la columna 2 queda $3 \\cdot \\det\\begin{bmatrix} 2 & 1 \\\\ 4 & a \\end{bmatrix} = 3(2a - 4)$, que vale 6 con $a = 3$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un juego deforma cada sprite con $T = \\begin{bmatrix} 2 & t \\\\ 3 & 6 \\end{bmatrix}$. ¿Qué $t$ lo **aplasta** en una línea?', { dib: sprite, v: { t: 1 }, alto: 250,
        manijas: [{ k: 't', min: -1, max: 6, paso: 1, et: 't' }], metas: { t: 4 }, lee: v => `$\\det T = 12 - 3 \\cdot ${v.t} = ${12 - 3 * v.t}$`,
        dice: v => (v.t === 4 ? 'El cuadro quedó en una línea: det T = 0.' : 'Todavía tiene área: el determinante no es cero.') },
        '$\\det T = 2 \\cdot 6 - 3t = 12 - 3t$, que vale 0 con $t = 4$: las dos columnas quedan paralelas y el sprite pierde su área.')],
  ], 'El determinante es el área (o volumen) con signo; se calcula por cofactores a lo largo de la línea con más ceros.');
}
