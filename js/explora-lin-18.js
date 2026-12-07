// Álgebra Lineal · explicación de lin-18 «Subespacios» (spec 2026-12-07-curso-algebra-lineal). Intuición primero: un trozo del
// espacio del que no se escapa nadie al sumar ni al escalar; luego las tres pruebas, los planos de ℝ³ y la intersección. Los
// ejemplos no son los de los ejercicios. Piezas locales con el mismo trazo del kit LK.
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
  const curva = (K, P, g, cls) => {
    let h = '', t = [];
    const fin = () => { if (t.length > 1) h += K.pl(t, cls); t = []; };
    for (let i = 0; i <= 60; i++) { const x = P.x0 + (P.x1 - P.x0) * i / 60, y = g(x); if (y >= P.y0 && y <= P.y1) t.push([P.X(x), P.Y(y)]); else fin(); }
    fin();
    return h;
  };
  // Cámara 3D como la de LK.p3.
  const p3 = (cx, cy, u, az = 35, el = 22) => {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    return ([x, y, z]) => { const X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a); return [cx + X * u, cy - (z * Math.cos(e) - Y * Math.sin(e)) * u]; };
  };
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const parche = (K, P, n, L, cls) => {
    const e = Math.abs(n[0]) <= Math.abs(n[1]) && Math.abs(n[0]) <= Math.abs(n[2]) ? [1, 0, 0] : Math.abs(n[1]) <= Math.abs(n[2]) ? [0, 1, 0] : [0, 0, 1];
    const u = cruz(n, e), v = cruz(n, u), nu = Math.hypot(...u), nv = Math.hypot(...v), q = (s, t) => P([0, 1, 2].map(i => s * u[i] * L / nu + t * v[i] * L / nv));
    return K.p([q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)], cls);
  };
  const ejes = (K, P, L) => [[L, 0, 0, 'x'], [0, L, 0, 'y'], [0, 0, L, 'z']].map(([x, y, z, t]) => { const b = P([x, y, z]), a = P([0, 0, 0]); return K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(b[0] + 6, b[1] + 4, t, 's tm', 'start'); }).join('');

  // 1 · una recta por el origen frente a otra que no pasa
  const P1 = caja(-6, 6, -4, 5, 26, 14, 24, 24);
  const recta = (v, K) => {
    const O = [P1.X(0), P1.Y(0)], at = q => [P1.X(q[0]), P1.Y(q[1])];
    let h = rej(K, P1) + curva(K, P1, x => x / 2, 'la gr') + fl(K, ...O, ...at([2, 1]), 'lg', 'u');
    h += K.f(v.a, fl(K, ...O, ...at([4, 2]), 'lg d', '2u', 2, 16) + fl(K, ...O, ...at([-2, -1]), 'lf', '−u', -28, 4));
    h += K.f(v.b, K.c(...at([-4, -2]), 4, 'fk') + K.c(...at([6, 3]), 4, 'fk') + K.t(P1.X(6) - 4, P1.Y(3) - 10, 'siguen en la recta', 's to', 'end'));
    h += K.f(v.c, curva(K, P1, x => x / 2 + 2, 'lf gr') + K.c(...at([-2, 1]), 4, 'fg') + K.c(...at([2, 3]), 4, 'fg') + K.c(...at([0, 4]), 6, 'ff') + K.t(P1.X(0) + 9, P1.Y(4) - 4, 'suma: (0, 4)', 's tf', 'start'));
    h += K.f(v.d, K.c(...O, 7, 'ff') + K.t(P1.X(0) + 10, P1.Y(0) + 18, 'falta el 0', 's tf', 'start'));
    return h;
  };
  const P1b = caja(-5, 5, -4, 4, 30, 12, 28, 24);
  const mueve = (v, K) => rej(K, P1b) + curva(K, P1b, x => -x + v.b, 'la gr') + K.c(P1b.X(0), P1b.Y(0), 5, v.b === 0 ? 'fo' : 'fk')
    + K.t(332, 12 + 14, `y = −x ${v.b < 0 ? '−' : '+'} ${Math.abs(v.b)}`, 's ta', 'end');

  // 2 · las tres pruebas en el semiplano y ≥ 0
  const P2 = caja(-5, 5, -3, 4, 26, 36, 24, 24);
  const pruebas = (v, K) => {
    const O = [P2.X(0), P2.Y(0)], at = q => [P2.X(q[0]), P2.Y(q[1])];
    let h = K.r(P2.X(-5), P2.Y(4), 240, 4 * 24, 'fa', 0) + rej(K, P2) + K.t(8, 16, 'W: el semiplano y ≥ 0', 's ta', 'start');
    const luz = (j, si, on) => K.f(on, K.c(250 + j * 30, 16, 8, si ? 'fo' : 'ff') + K.t(250 + j * 30, 40, ['0', '+', 'k'][j], 's tm'));
    h += luz(0, 1, v.z) + K.f(v.z, K.c(...O, 6, 'fo'));
    h += luz(1, 1, v.s) + K.f(v.s, fl(K, ...O, ...at([-3, 1]), 'lg') + fl(K, ...O, ...at([2, 2]), 'lg') + fl(K, ...O, ...at([-1, 3]), 'lo gr', 'suma'));
    h += luz(2, 0, v.k) + K.f(v.k, fl(K, ...O, ...at([3, 1]), 'lg', 'v') + fl(K, ...O, ...at([-3, -1]), 'lf gr', '−v', -26, 14));
    h += K.f(v.w, K.t(170, 214, 'una prueba falla: no es subespacio', 's tf'));
    return h;
  };
  const cruzEjes = K => { const P = caja(-4, 4, -2, 2, 60, 12, 28, 24); return rej(K, P) + K.l(P.X(-4), P.Y(0), P.X(4), P.Y(0), 'la gr') + K.l(P.X(0), P.Y(-2), P.X(0), P.Y(2), 'la gr')
    + K.t(8, 20, 'los dos ejes', 's ta', 'start') + ['¿0?', '¿suma?', '¿k·v?'].map((s, i) => K.t(48 + i * 98, 128, s, 's tm')).join(''); };

  // 3 · planos de ℝ³: intersección sí, unión no
  const C = p3(170, 112, 24);
  const N1 = [1, 1, -1], N2 = [1, -1, 0];
  const planos = (v, K) => {
    let h = ejes(K, C, 3.4);
    h += K.f(v.p, parche(K, C, N1, 2.6, 'fa') + K.t(8, 16, 'x + y − z = 0', 's ta', 'start'));
    h += K.f(v.q, parche(K, C, N2, 2.6, 'fg') + K.t(8, 34, 'x − y = 0', 's tg', 'start'));
    const d = cruz(N1, N2), k = 3 / Math.hypot(...d), a = C(d.map(x => -x * k)), b = C(d.map(x => x * k));
    h += K.f(v.r, K.l(a[0], a[1], b[0], b[1], 'lo gr') + K.t(332, 16, 'intersección: una recta', 's to', 'end'));
    const u = C([1, 0, 1]), w = C([1, 1, 0]), s = C([2, 1, 1]), O = C([0, 0, 0]);
    h += K.f(v.u, fl(K, ...O, ...u, 'la') + fl(K, ...O, ...w, 'lg') + fl(K, ...O, ...s, 'lf gr', 'u + v') + K.t(332, 34, 'la suma no está en ninguno', 's tf', 'end'));
    return h + K.c(...O, 4, 'fk');
  };
  const PQ = caja(-3, 2, -4, 5, 30, 14, 56, 20);
  const raiz = (v, K) => { const g = x => x * x + 2 * x + v.c;
    return rej(K, PQ) + K.c(PQ.X(-1), PQ.Y(0), 6, 'fk') + K.t(PQ.X(-1), PQ.Y(0) + 20, 'x = −1', 's tm') + curva(K, PQ, g, 'la gr')
      + K.t(332, 20, `q = x² + 2x ${v.c < 0 ? '−' : '+'} ${Math.abs(v.c)}`, 's ta', 'end'); };

  // Problema: caudales que se conservan
  const tubos = (v, K) => {
    const ok = 3 + 4 === v.z;
    return K.l(30, 70, 150, 110, 'la gr') + K.l(30, 160, 150, 110, 'lg gr') + K.l(150, 110, 300, 110, 'lo gr') + K.c(150, 110, 8, 'fk')
      + K.t(40, 60, 'x = 3 L/s', 's ta', 'start') + K.t(40, 182, 'y = 4 L/s', 's tg', 'start') + K.t(300, 98, `z = ${v.z} L/s`, 's to', 'end')
      + K.r(178, 101, Math.min(120, v.z * 12), 18, 'fo', 4) + K.t(170, 230, `entra ${3 + 4}, sale ${v.z}`, `s ${ok ? 'to' : 'tf'}`)
      + K.t(332, 16, 'x + y − z = 0', 's tm', 'end');
  };

  xpLec('lin-18', [
    ['Un espacio dentro de otro',
      xpMira('dibujo', 'Algunos trozos del plano son **cerrados**: ni sumando ni estirando se sale de ellos.', { dib: recta, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 236 }, [
        ['Dentro del plano vive la recta y = x/2. Toma un vector suyo, u = (2, 1).', {}],
        ['Estíralo: 2u y −u caen en la misma recta. Escalando no se sale.', { a: 1 }],
        ['Suma dos vectores de la recta y el resultado sigue en ella.', { b: 1 }, '$(-4, -2) + (6, 3) = (2, 1)$'],
        ['Por eso esa recta es un subespacio: un espacio vectorial dentro de otro.', {}],
        ['La recta y = x/2 + 2 no pasa por el origen. Dos de sus puntos suman algo fuera de ella.', { c: 1 }, '$(-2, 1) + (2, 3) = (0, 4)$'],
        ['Además le falta el cero. Esa recta no es subespacio.', { d: 1 }],
      ], 'Un subespacio es un trozo del espacio del que no se sale al sumar ni al escalar.'),
      xpHaz('dibujo', 'Desliza la recta $y = -x + b$ hasta que sea un **subespacio** del plano.', { dib: mueve, v: { b: 3 }, alto: 236,
        manijas: [{ k: 'b', min: -4, max: 4, paso: 1, et: 'b' }], metas: { b: 0 },
        lee: v => `$y = -x + (${v.b})$`, dice: v => (v.b === 0 ? 'Pasa por el origen: ahora sí es subespacio.' : 'No pasa por el origen: le falta el cero.') },
        'Con $b = 0$ la recta $y = -x$ pasa por el origen y es cerrada bajo suma y escalar.')],
    ['Las tres pruebas',
      xpMira('dibujo', 'No hace falta revisar las diez reglas: bastan **tres pruebas**.', { dib: pruebas, v: { z: 0, s: 0, k: 0, w: 0 }, alto: 226 }, [
        ['Para saber si W es subespacio se revisan tres cosas, en orden.', {}],
        ['Primera: ¿está el cero? El semiplano de arriba, y ≥ 0, sí lo tiene.', { z: 1 }],
        ['Segunda: ¿la suma de dos de W queda en W? Dos flechas hacia arriba suman hacia arriba.', { s: 1 }],
        ['Tercera: ¿k·v queda en W para todo k? Con k = −1 la flecha apunta hacia abajo.', { k: 1 }],
        ['Falló una prueba: el semiplano no es subespacio, aunque tenga el cero.', { w: 1 }],
      ], 'Cero, suma y escalar: si W pasa las tres, es subespacio; si falla una, no.'),
      xpHaz('fichas', 'W son los puntos de los **dos ejes** juntos. Pon «sí» o «no» bajo cada prueba: ¿la pasa?', {
        slots: [{ x: 48, y: 158, w: 70, h: 40 }, { x: 146, y: 158, w: 70, h: 40 }, { x: 244, y: 158, w: 70, h: 40 }],
        fichas: ['sí', 'sí', 'no', 'no'], meta: ['sí', 'no', 'sí'], alto: 206, fondo: cruzEjes },
        'El cero está y $k\\mathbf{v}$ sigue en su eje, pero $(1, 0) + (0, 1) = (1, 1)$ no está en ningún eje: falla la suma.')],
    ['Planos, matrices y polinomios',
      xpMira('dibujo', 'En $\\mathbb{R}^3$ los subespacios son rectas y planos **por el origen**.', { dib: planos, v: { p: 0, q: 0, r: 0, u: 0 }, alto: 226 }, [
        ['En ℝ³, el plano x + y − z = 0 pasa por el origen: es subespacio.', { p: 1 }],
        ['Otro plano por el origen, x − y = 0, también lo es.', { q: 1 }],
        ['Lo que tienen en común, su intersección, es una recta por el origen: otro subespacio.', { r: 1 }],
        ['La unión de los dos planos no: un vector de cada uno suma algo que no está en ninguno.', { u: 1 }, '$(1, 0, 1) + (1, 1, 0) = (2, 1, 1)$'],
        ['Con matrices y polinomios es igual: las simétricas, o los p con p(3) = 0, pasan las tres pruebas.', {}],
      ], 'Intersección de subespacios: subespacio. Unión: casi nunca, porque falla la suma.'),
      xpHaz('dibujo', 'En $P_2$, $W = \\{p : p(-1) = 0\\}$ es un subespacio. Elige $c$ para que $q = x^2 + 2x + c$ esté en $W$.', { dib: raiz, v: { c: -2 }, alto: 214,
        manijas: [{ k: 'c', min: -3, max: 4, paso: 1, et: 'c' }], metas: { c: 1 },
        lee: v => `$q(-1) = 1 - 2 + (${v.c}) = ${v.c - 1}$`, dice: v => (v.c === 1 ? 'q pasa por (−1, 0): está en W.' : 'q todavía no pasa por (−1, 0).') },
        '$q(-1) = 1 - 2 + c$, que es cero con $c = 1$: $q = (x + 1)^2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En un nudo de tuberías los caudales $(x, y, z)$ que se conservan cumplen $x + y - z = 0$ y forman un subespacio. Si $x = 3$ e $y = 4$, ¿cuánto vale $z$?', { dib: tubos, v: { z: 2 }, alto: 244,
        manijas: [{ k: 'z', min: 0, max: 10, paso: 1, et: 'z, lo que sale' }], metas: { z: 7 },
        lee: v => `$3 + 4 - ${v.z} = ${7 - v.z}$`, dice: v => (v.z === 7 ? 'Entra lo mismo que sale: el flujo se conserva.' : v.z < 7 ? 'Sale menos de lo que entra.' : 'Sale más de lo que entra.') },
        '$z = x + y = 7$. Sumar dos flujos que se conservan, o duplicar uno, da otro que se conserva: por eso es subespacio.')],
  ], 'Un subespacio contiene el cero y es cerrado bajo suma y escalar: rectas y planos por el origen, intersecciones, soluciones de Ax = 0.');
}
