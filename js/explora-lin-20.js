// Álgebra Lineal · explicación de lin-20 «Independencia lineal» (spec 2026-12-07-curso-algebra-lineal). Intuición primero:
// un vector sobra si su dirección ya estaba; luego la prueba del cero, el determinante como área que se aplana y unos paquetes
// de una tienda. Los ejemplos no son los de los ejercicios. Piezas locales con el mismo trazo del kit LK.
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
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const p3 = (cx, cy, u, az = 35, el = 22) => {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    return ([x, y, z]) => { const X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a); return [cx + X * u, cy - (z * Math.cos(e) - Y * Math.sin(e)) * u]; };
  };
  const ejes = (K, P, L) => [[L, 0, 0, 'x'], [0, L, 0, 'y'], [0, 0, L, 'z']].map(([x, y, z, t]) => { const b = P([x, y, z]), a = P([0, 0, 0]); return K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(b[0] + 6, b[1] + 4, t, 's tm', 'start'); }).join('');

  // 1 · un vector sobra cuando su dirección ya estaba
  const P1 = caja(-2, 6, -2, 6, 50, 14, 28, 26);
  const at1 = q => [P1.X(q[0]), P1.Y(q[1])];
  const sobra = (v, K) => {
    const O = at1([0, 0]);
    let h = rej(K, P1) + fl(K, ...O, ...at1([1, 2]), 'lg', 'u', 6, -4) + K.f(v.v, fl(K, ...O, ...at1([3, 1]), 'lo', 'v', 6, 4));
    h += K.f(v.v, K.t(332, 16, 'u y v: dos direcciones', 's to', 'end'));
    h += K.f(v.w, fl(K, ...O, ...at1([2, 4]), 'lf gr', 'w = 2u', 6, -2) + K.t(332, 34, 'w ya estaba en la recta de u', 's tf', 'end'));
    h += K.f(v.c, fl(K, ...at1([2, 4]), ...at1([0, 0]), 'lf d') + K.t(8, 232, '2u − w = 0, con pesos que no son cero', 's tf', 'start'));
    return h;
  };
  const U2 = [2, 1], V2 = [-1, 1], W2 = [-1, -5];
  const P1b = caja(-3, 6, -1, 5, 40, 10, 28, 22);
  const cierra = (v, K) => {
    const at = q => [P1b.X(Math.max(-3, Math.min(6, q[0]))), P1b.Y(Math.max(-1, Math.min(5, q[1])))];
    const A = [v.a * U2[0], v.a * U2[1]], B = [A[0] + v.b * V2[0], A[1] + v.b * V2[1]], E = [B[0] + W2[0], B[1] + W2[1]];
    return rej(K, P1b) + fl(K, ...at([0, 0]), ...at(A), 'lg gr') + fl(K, ...at(A), ...at(B), 'lo gr') + fl(K, ...at(B), ...at(E), 'lf gr', 'w')
      + K.c(...at([0, 0]), 5, 'fk') + K.t(8, 162, `termina en (${sg(E[0])}, ${sg(E[1])})`, 's ta', 'start');
  };

  // 2 · la prueba del cero en ℝ³
  const C = p3(170, 126, 30);
  const prueba = (v, K) => {
    const O = C([0, 0, 0]), a = [1, 0, 0], b = [0, 1, 1];
    let h = ejes(K, C, 2.8) + K.p([[-1.6, -1.6], [1.6, -1.6], [1.6, 1.6], [-1.6, 1.6]].map(([s, t]) => C(a.map((x, i) => s * x + t * b[i]))), 'fa')
      + fl(K, ...O, ...C(a), 'lg', 'a') + fl(K, ...O, ...C(b), 'lg', 'b');
    h += K.f(v.c, fl(K, ...O, ...C([1, 1, 2]), 'lo gr', 'c') + K.t(332, 16, 'c sale del plano', 's to', 'end'));
    h += K.f(v.s, K.t(332, 34, 'solo 0a + 0b + 0c = 0', 's to', 'end'));
    h += K.f(v.d, fl(K, ...O, ...C([1, 2, 2]), 'lf gr', 'd', 8, 10) + K.t(8, 16, 'd = a + 2b, dentro del plano', 's tf', 'start'));
    h += K.f(v.e, K.t(8, 34, 'a + 2b − d = 0: dependientes', 's tf', 'start'));
    return h + K.c(...O, 4, 'fk');
  };
  const filas = K => [['(1, 0), (0, 2)', 34], ['(3, 6), (1, 2)', 104], ['(1, 0, 0), (0, 0, 0)', 174]]
    .map(([t, y]) => K.t(8, y, t, 's', 'start') + K.l(8, y + 34, 332, y + 34, 'ls')).join('');

  // 3 · el determinante como área que se aplana
  const P3 = caja(-1, 7, -1, 4, 40, 14, 32, 26);
  const area = (v, K) => {
    const at = q => [P3.X(q[0]), P3.Y(q[1])], u = [2, 1], w = [v.k, 2], O = at([0, 0]), kr = Math.round(v.k), d = 4 - kr;
    return rej(K, P3) + K.p([O, at(u), at([u[0] + w[0], u[1] + w[1]]), at(w)], 'fa') + fl(K, ...O, ...at(u), 'lg', 'u', 6, 10) + fl(K, ...O, ...at(w), 'lo', 'v')
      + K.t(332, 16, `det = 2·2 − 1·${sg(kr)} = ${sg(d)}`, `s ${d ? 'ta' : 'tf'}`, 'end') + K.t(8, 182, d ? 'área ≠ 0: independientes' : 'área 0: dependientes', `s ${d ? 'to' : 'tf'}`, 'start');
  };

  // Problema: paquetes de una tienda
  const paquetes = (v, K) => {
    const fila = (y, et, na, nb, meta) => {
      let h = K.t(8, y + 14, et, 's tm', 'start'), x = 92;
      for (let i = 0; i < meta; i++) h += K.r(92 + i * 26, y, 22, 20, 'fa', 3);
      for (let i = 0; i < na && x < 320; i++, x += 26) h += K.r(x + 3, y + 3, 16, 14, 'fg', 2);
      for (let i = 0; i < nb && x < 320; i++, x += 26) h += K.r(x + 3, y + 3, 16, 14, 'fo', 2);
      return h + K.t(332, y + 34, `${na + nb} de ${meta}`, `s ${na + nb === meta ? 'to' : 'tm'}`, 'end');
    };
    return K.t(8, 16, 'A = (2, 1)', 's tg', 'start') + K.t(170, 16, 'B = (1, 3)', 's to') + K.t(332, 16, 'C = (4, 7)', 's ta', 'end')
      + fila(40, 'cuadernos', 2 * v.a, v.b, 4) + fila(94, 'lápices', v.a, 3 * v.b, 7);
  };

  xpLec('lin-20', [
    ['Nadie sobra',
      xpMira('dibujo', 'Un vector **sobra** cuando su dirección ya la daban los otros.', { dib: sobra, v: { v: 0, w: 0, c: 0 }, alto: 238 }, [
        ['Empieza con u = (1, 2): una dirección.', {}],
        ['v = (3, 1) apunta a otro lado: aporta una dirección nueva.', { v: 1 }],
        ['w = (2, 4) es 2u: ya estaba en la recta de u, no aporta nada.', { v: 1, w: 1 }],
        ['Por eso hay pesos que no son todos cero y dan el vector cero.', { v: 1, w: 1, c: 1 }, '$2\\mathbf{u} + 0\\mathbf{v} - \\mathbf{w} = \\mathbf{0}$'],
        ['Un conjunto donde nadie sobra se llama linealmente independiente.', { v: 1 }],
      ], 'Independientes: ningún vector es combinación de los otros. Dependientes: alguno sobra.'),
      xpHaz('dibujo', 'Con $\\mathbf{u} = (2, 1)$, $\\mathbf{v} = (-1, 1)$ y $\\mathbf{w} = (-1, -5)$, elige $a$ y $b$ para que $a\\mathbf{u} + b\\mathbf{v} + \\mathbf{w}$ vuelva al origen.', { dib: cierra, v: { a: 1, b: 1 }, alto: 250,
        manijas: [{ k: 'a', min: 0, max: 4, paso: 1, et: 'a, el peso de u' }, { k: 'b', min: 0, max: 4, paso: 1, et: 'b, el peso de v' }], metas: { a: 2, b: 3 },
        lee: v => `$${v.a}\\mathbf{u} + ${v.b}\\mathbf{v} + \\mathbf{w} = (${2 * v.a - v.b - 1}, ${v.a + v.b - 5})$`,
        dice: v => (v.a === 2 && v.b === 3 ? 'El camino se cierra: los tres son dependientes.' : 'Todavía no vuelve al origen.') },
        '$2a - b = 1$ y $a + b = 5$ dan $a = 2$, $b = 3$: una combinación no trivial da el cero.')],
    ['La prueba del cero',
      xpMira('dibujo', 'Para saber si son independientes se busca **otra** forma de llegar al cero, además de todos los pesos en cero.', { dib: prueba, v: { c: 0, s: 0, d: 0, e: 0 }, alto: 226 }, [
        ['a y b generan un plano por el origen.', {}],
        ['c = (1, 1, 2) se sale de ese plano.', { c: 1 }],
        ['Entonces la única forma de sumar cero es con los tres pesos en cero: independientes.', { c: 1, s: 1 }],
        ['En cambio d = (1, 2, 2) está en el plano: es a + 2b.', { d: 1 }],
        ['Con d hay pesos no nulos que dan cero: el conjunto {a, b, d} es dependiente.', { d: 1, e: 1 }],
      ], 'Si c₁v₁ + … + cₖvₖ = 0 solo con todos los pesos en cero, son independientes.'),
      xpHaz('fichas', 'Arrastra «independiente» o «dependiente» a cada conjunto.', {
        slots: [{ x: 270, y: 30, w: 124, h: 40 }, { x: 270, y: 100, w: 124, h: 40 }, { x: 270, y: 170, w: 124, h: 40 }],
        fichas: ['independiente', 'dependiente', 'independiente', 'dependiente'], meta: ['independiente', 'dependiente', 'dependiente'], alto: 214, fondo: filas },
        'Los ejes van en direcciones distintas. $(3, 6) = 3(1, 2)$. Un conjunto con el cero siempre es dependiente.')],
    ['Con el determinante',
      xpMira('dibujo', 'Dos vectores del plano forman un paralelogramo: su **determinante** es su área con signo.', { dib: area, v: { k: 1 }, alto: 200 }, [
        ['u = (2, 1) y v = (1, 2) forman un paralelogramo de área 3.', {}],
        ['Si v se inclina hacia u, el paralelogramo se adelgaza.', { k: 3 }],
        ['Cuando v es paralelo a u, el área es cero: v = 2u.', { k: 4 }, '$\\det\\begin{bmatrix} 2 & 4 \\\\ 1 & 2 \\end{bmatrix} = 0$'],
        ['Determinante cero quiere decir dependientes; distinto de cero, independientes.', { k: 4 }],
      ], 'Con n vectores de ℝⁿ: independientes exactamente cuando su determinante no es cero.'),
      xpHaz('dibujo', 'Con $\\mathbf{u} = (2, 1)$ y $\\mathbf{v} = (k, 2)$, elige $k$ para que el área sea cero y los dos sean **dependientes**.', { dib: area, v: { k: 0 }, alto: 236,
        manijas: [{ k: 'k', min: -1, max: 7, paso: 1, et: 'k, la primera componente de v' }], metas: { k: 4 },
        lee: v => `$\\det = 4 - ${v.k} = ${4 - v.k}$`,
        dice: v => (v.k === 4 ? 'El paralelogramo se aplanó: v = 2u.' : 'Todavía tiene área: siguen independientes.') },
        '$\\det = 2 \\cdot 2 - 1 \\cdot k = 4 - k$, que es cero con $k = 4$: entonces $\\mathbf{v} = (4, 2) = 2\\mathbf{u}$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una tienda arma paquetes: A trae 2 cuadernos y 1 lápiz; B, 1 y 3. ¿Con cuántos A y B se arma el paquete C de 4 cuadernos y 7 lápices?', { dib: paquetes, v: { a: 0, b: 1 }, alto: 236,
        manijas: [{ k: 'a', min: 0, max: 4, paso: 1, et: 'paquetes A' }, { k: 'b', min: 0, max: 4, paso: 1, et: 'paquetes B' }], metas: { a: 1, b: 2 },
        lee: v => `$${v.a}(2, 1) + ${v.b}(1, 3) = (${2 * v.a + v.b}, ${v.a + 3 * v.b})$`,
        dice: v => (v.a === 1 && v.b === 2 ? 'C = A + 2B: el paquete C sobra, se arma con los otros.' : 'Ajusta hasta llenar las dos filas exactas.') },
        '$a = 1$, $b = 2$: como $\\mathbf{C} = \\mathbf{A} + 2\\mathbf{B}$, los tres paquetes son dependientes.')],
  ], 'Independientes: ningún vector sobra, solo los pesos cero dan el cero; con n vectores de ℝⁿ, determinante distinto de cero.');
}
