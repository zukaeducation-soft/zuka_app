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
