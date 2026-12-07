// Álgebra Lineal · explicación de lin-2 «Producto punto, norma y ángulo» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: el producto punto multiplica pareja por pareja y suma; de él salen el largo, la distancia y el ángulo, y su
// signo dice si el ángulo es agudo, recto u obtuso. Los ejemplos no son los de los ejercicios. Piezas XPK (el kit LK de los juegos
// no se carga en las explicaciones).
{
  const sg = n => String(n).replace('-', '−');
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P, nums = true) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    if (!nums) return h;
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) if (x && x % 2 === 0) h += K.t(P.X(x), P.Y(0) + 13, sg(x), 's tm');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) if (y && y % 2 === 0) h += K.t(P.X(0) - 5, P.Y(y) + 4, sg(y), 's tm', 'end');
    return h;
  };
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' }, TX = { la: 'ta', lg: 'tg', lf: 'tf', lo: 'to', lm: 'tm' };
  const fl = (K, P, a, b, cls = 'la', et = '') => {
    const x1 = P.X(a[0]), y1 = P.Y(a[1]), x2 = P.X(b[0]), y2 = P.Y(b[1]), L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const g = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(g), by = y2 - hd * Math.sin(g), c = cls.split(' ')[0];
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(g), by + s * Math.cos(g)], [bx + s * Math.sin(g), by - s * Math.cos(g)]], RELL[c] || 'fAi')
      + (et ? K.t(x2 + 12 * Math.cos(g) - 10 * Math.sin(g), y2 + 12 * Math.sin(g) + 10 * Math.cos(g) + 4, et, TX[c] || 'ta') : '');
  };

  // 1 · pareja por pareja: u = (2, 3), v = (4, 1)
  const P1 = pl({ x0: 0, x1: 5, y0: 0, y1: 4 }, 24, 180, 30);
  const pareja = (v, K) => {
    let h = rej(K, P1, false) + fl(K, P1, [0, 0], [2, 3], 'la gr', 'u') + fl(K, P1, [0, 0], [4, 1], 'lg gr', 'v');
    h += K.t(214, 30, 'u', 'ta') + K.t(254, 30, 'v', 'tg') + K.t(214, 60, '2', 'ta') + K.t(254, 60, '4', 'tg') + K.t(214, 90, '3', 'ta') + K.t(254, 90, '1', 'tg');
    h += K.f(v.t, K.t(234, 60, '·', 'tm') + K.t(234, 90, '·', 'tm') + K.t(278, 60, '→ 8', 'to', 'start') + K.t(278, 90, '→ 3', 'to', 'start'));
    h += K.f(v.s, K.l(270, 102, 330, 102, 'lm') + K.t(330, 124, 'u · v = 11', 'to', 'end'));
    return h + K.f(v.r, K.t(330, 160, '(1, 2, 3) · (4, 0, −1)', 's tf', 'end') + K.t(330, 178, '= 4 + 0 − 3 = 1', 's tf', 'end'));
  };
  const P1b = pl({ x0: -2, x1: 6, y0: -2, y1: 4 }, 70, 160, 28);
  const punto = (v, K) => rej(K, P1b) + fl(K, P1b, [0, 0], [1, 2], 'lg gr', '(1, 2)') + fl(K, P1b, [0, 0], [v.x, v.y], 'la gr', 'w')
    + K.t(332, 16, `(1, 2) · w = ${sg(v.x + 2 * v.y)}`, v.x + 2 * v.y === 4 ? 'to' : 'ta', 'end');

  // 2 · largo y distancia: v = (3, 4)
  const P2 = pl({ x0: -1, x1: 6, y0: -1, y1: 5 }, 46, 172, 30);
  const largo = (v, K) => {
    let h = rej(K, P2, false) + fl(K, P2, [0, 0], [3, 4], 'la gr', 'v');
    h += K.f(v.tri, K.l(P2.X(0), P2.Y(0), P2.X(3), P2.Y(0), 'lg gr') + K.l(P2.X(3), P2.Y(0), P2.X(3), P2.Y(4), 'lo gr')
      + K.t(P2.X(1.5), P2.Y(0) + 16, '3', 'tg') + K.t(P2.X(3) + 8, P2.Y(2) + 5, '4', 'to', 'start') + K.t(P2.X(1.2), P2.Y(2.4), '5', 'ta'));
    h += K.f(v.uni, K.arc(P2.X(0), P2.Y(0), P2.u, 0, 360, 'lm d') + fl(K, P2, [0, 0], [0.6, 0.8], 'lo gr') + K.t(P2.X(0) - 8, P2.Y(1) - 4, 'v/‖v‖', 's to', 'end'));
    return h + K.f(v.d, K.c(P2.X(0), P2.Y(1), 5, 'fk') + K.c(P2.X(4), P2.Y(4), 5, 'fk') + K.l(P2.X(0), P2.Y(1), P2.X(4), P2.Y(4), 'lf gr d')
      + K.t(332, 16, 'distancia = ‖(4, 3)‖ = 5', 's tf', 'end'));
  };
  const cinco = (v, K) => rej(K, P2) + K.arc(P2.X(0), P2.Y(0), 5 * P2.u, 0, 90, 'lm d') + fl(K, P2, [0, 0], [3, 4], 'lg', '(3, 4)') + fl(K, P2, [0, 0], [v.x, v.y], 'la gr')
    + K.t(332, 16, `‖·‖² = ${v.x * v.x + v.y * v.y}`, v.x * v.x + v.y * v.y === 25 ? 'to' : 'ta', 'end');

  // 3 · ángulo y signo: u = (4, 0); w = 3(cos a, sen a)
  const P3 = pl({ x0: -5, x1: 5, y0: -4, y1: 4 }, 170, 118, 24);
  const angulo = (v, K) => {
    const r = v.a * Math.PI / 180, w = [3 * Math.cos(r), 3 * Math.sin(r)], d = 4 * w[0];
    let h = rej(K, P3, false) + fl(K, P3, [0, 0], [4, 0], 'lg gr', 'u') + fl(K, P3, [0, 0], w, 'la gr', 'w');
    if (v.a > 2) h += K.ang([P3.X(0), P3.Y(0)], [P3.X(4), P3.Y(0)], [P3.X(w[0]), P3.Y(w[1])], 22, '', 'fa');
    const dice = Math.abs(d) < 0.2 ? ['u · w = 0: recto', 'to'] : d > 0 ? ['u · w > 0: agudo', 'tg'] : ['u · w < 0: obtuso', 'tf'];
    h += K.t(332, 16, dice[0], dice[1], 'end');
    return h + K.f(v.t, fl(K, P3, [0, 0], [-2, 3], 'lo gr') + fl(K, P3, [-2, 3], [2, 3], 'lg d') + fl(K, P3, [0, 0], [2, 3], 'lf gr', 'u + v') + K.t(8, 16, '‖u + v‖ ≤ ‖u‖ + ‖v‖', 's tf', 'start'));
  };
  const RUMBO = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  const rk = v => RUMBO[((Math.round(v.k || 0) % 8) + 8) % 8];
  const gira = (v, K) => { const w = rk(v), d = 2 * w[0] + w[1];
    return rej(K, P3, false) + RUMBO.map(q => K.c(P3.X(3 * q[0]), P3.Y(3 * q[1]), 3, 'fn')).join('') + fl(K, P3, [0, 0], [2, 1], 'lg gr', 'u')
      + fl(K, P3, [0, 0], [3 * w[0], 3 * w[1]], 'la gr', 'w') + K.t(332, 16, `u · w ${d > 0 ? '> 0' : d < 0 ? '< 0' : '= 0'}`, d < 0 ? 'to' : 'ta', 'end'); };

  // Problema: la base de la aspiradora sobre la pared y = 5
  const P4 = pl({ x0: -4, x1: 7, y0: 0, y1: 6 }, 106, 196, 24);
  const aspira = (v, K) => {
    const d2 = (v.x - 1) ** 2 + 16;
    return rej(K, P4) + K.l(P4.X(-4), P4.Y(5), P4.X(7), P4.Y(5), 'lm gr') + K.t(P4.X(7), P4.Y(5) - 6, 'pared y = 5', 's tm', 'end')
      + K.c(P4.X(1), P4.Y(1), 7, 'fk') + K.t(P4.X(1) + 10, P4.Y(1) + 16, 'robot (1, 1)', 's', 'start') + K.l(P4.X(1), P4.Y(1), P4.X(v.x), P4.Y(5), 'la d')
      + K.r(P4.X(v.x) - 9, P4.Y(5) - 7, 18, 14, 'fA', 3) + K.t(8, 16, `distancia² = ${d2}`, d2 === 25 ? 'to' : 'ta', 'start');
  };

  xpLec('lin-2', [
    ['Pareja por pareja',
      xpMira('dibujo', 'El **producto punto** convierte dos vectores en un solo número.', { dib: pareja, v: { t: 0, s: 0, r: 0 }, alto: 200 }, [
        ['El producto punto toma dos vectores y devuelve un número. Aquí u = (2, 3) y v = (4, 1).', {}],
        ['Se multiplican las componentes que ocupan el mismo lugar: 2 por 4 y 3 por 1.', { t: 1 }, '$2 \\cdot 4 = 8,\\quad 3 \\cdot 1 = 3$'],
        ['Y se suman esos productos: u · v = 8 + 3 = 11. Es un número, no una flecha.', { s: 1 }, '$\\mathbf{u} \\cdot \\mathbf{v} = 11$'],
        ['En ℝ³ es igual, con tres parejas: (1, 2, 3) · (4, 0, −1) = 4 + 0 − 3 = 1.', { r: 1 }, '$\\mathbf{u} \\cdot \\mathbf{v} = u_1v_1 + u_2v_2 + u_3v_3$'],
        ['El orden no importa: u · v = v · u. Y v · v suma los cuadrados de v.', {}, '$\\mathbf{v} \\cdot \\mathbf{v} = 4^2 + 1^2 = 17$'],
      ], 'El producto punto multiplica pareja por pareja y suma: $\\mathbf{u} \\cdot \\mathbf{v} = u_1v_1 + \\dots + u_nv_n$, un número.'),
      xpHaz('dibujo', 'Arrastra la punta de $\\mathbf{w}$ hasta un lugar donde $(1, 2) \\cdot \\mathbf{w} = 4$.', { dib: punto, v: { x: 4, y: 3 }, alto: 230,
        manijas: [{ k: ['x', 'y'], min: [-2, -2], max: [6, 4], paso: 1, en: v => [P1b.X(v.x), P1b.Y(v.y)], de: (x, y) => [(x - P1b.ox) / P1b.u, (P1b.oy - y) / P1b.u] }],
        cumple: v => v.x + 2 * v.y === 4, sol: { x: 2, y: 1 }, lee: v => `$1 \\cdot ${v.x} + 2 \\cdot ${v.y} = ${v.x + 2 * v.y}$`,
        dice: v => (v.x + 2 * v.y === 4 ? 'Da 4. Y no es el único: hay toda una recta de puntos así.' : `Da ${sg(v.x + 2 * v.y)}; tiene que dar 4.`) },
        'Sirven $(2, 1)$, $(0, 2)$, $(4, 0)$…: todos cumplen $x + 2y = 4$.')],
    ['Largo y distancia',
      xpMira('dibujo', 'El producto punto de un vector **consigo mismo** da su largo al cuadrado.', { dib: largo, v: { tri: 0, uni: 0, d: 0 }, alto: 210 }, [
        ['El largo de un vector se llama norma. Para v = (3, 4) se mira el triángulo de sus componentes.', { tri: 1 }],
        ['Por Pitágoras, ‖v‖² = 3² + 4² = 25, así que ‖v‖ = 5.', {}, '$\\|\\mathbf{v}\\| = \\sqrt{3^2 + 4^2} = 5$'],
        ['Eso es la raíz de v · v. En ℝ³ igual: ‖(1, 2, 2)‖ = √(1 + 4 + 4) = 3.', {}, '$\\|\\mathbf{v}\\| = \\sqrt{\\mathbf{v} \\cdot \\mathbf{v}}$'],
        ['Dividir v entre su norma da un vector de largo 1 con la misma dirección: el unitario.', { uni: 1 }, '$\\tfrac{1}{5}(3, 4) = (\\tfrac{3}{5}, \\tfrac{4}{5})$'],
        ['La distancia entre dos puntos es la norma de su diferencia: de (0, 1) a (4, 4) hay 5.', { d: 1 }, '$\\|(4, 4) - (0, 1)\\| = \\|(4, 3)\\| = 5$'],
        ['Una norma nunca es negativa, y solo el vector cero mide 0.', {}],
      ], 'Norma $\\sqrt{\\mathbf{v} \\cdot \\mathbf{v}}$, distancia $\\|\\mathbf{u} - \\mathbf{v}\\|$ y unitario $\\mathbf{v}/\\|\\mathbf{v}\\|$.'),
      xpHaz('dibujo', 'Arrastra la punta a otro punto entero, distinto de $(3, 4)$, que esté a distancia **exacta 5** del origen.', { dib: cinco, v: { x: 2, y: 2 }, alto: 210,
        manijas: [{ k: ['x', 'y'], min: [-1, -1], max: [6, 5], paso: 1, en: v => [P2.X(v.x), P2.Y(v.y)], de: (x, y) => [(x - P2.ox) / P2.u, (P2.oy - y) / P2.u] }],
        cumple: v => v.x * v.x + v.y * v.y === 25 && !(v.x === 3 && v.y === 4), sol: { x: 4, y: 3 }, lee: v => `$${v.x}^2 + ${v.y}^2 = ${v.x * v.x + v.y * v.y}$`,
        dice: v => (v.x * v.x + v.y * v.y === 25 ? (v.x === 3 && v.y === 4 ? 'Ese es (3, 4); busca otro.' : 'Mide 5: está sobre el arco de radio 5.') : 'La suma de los cuadrados tiene que dar 25.') },
        '$(4, 3)$, $(5, 0)$ y $(0, 5)$ miden 5: la suma de sus cuadrados es 25.')],
    ['El ángulo y su signo',
      xpMira('dibujo', 'El producto punto también **mide ángulos**.', { dib: angulo, v: { a: 30, t: 0 }, alto: 236 }, [
        ['El ángulo entre dos vectores sale del producto punto: cos θ = (u · w) / (‖u‖ ‖w‖).', {}, '$\\cos\\theta = \\tfrac{\\mathbf{u} \\cdot \\mathbf{w}}{\\|\\mathbf{u}\\|\\,\\|\\mathbf{w}\\|}$'],
        ['Con ángulo agudo el producto punto es positivo: los vectores van más o menos juntos.', { a: 50 }],
        ['Con ángulo recto vale 0: por ejemplo (1, 2) · (2, −1) = 2 − 2 = 0.', { a: 90 }, '$\\cos 90° = 0$'],
        ['Con ángulo obtuso es negativo: los vectores tiran hacia lados casi opuestos.', { a: 150 }],
        ['Como el coseno vive entre −1 y 1, |u · w| ≤ ‖u‖ ‖w‖: es la desigualdad de Cauchy-Schwarz.', { a: 180 }, '$|\\mathbf{u} \\cdot \\mathbf{w}| \\le \\|\\mathbf{u}\\|\\,\\|\\mathbf{w}\\|$'],
        ['Y un lado de un triángulo no supera a los otros dos juntos: la desigualdad triangular.', { t: 1 }, '$\\|\\mathbf{u} + \\mathbf{v}\\| \\le \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$'],
      ], 'El signo de $\\mathbf{u} \\cdot \\mathbf{w}$ dice el ángulo: positivo agudo, cero recto, negativo obtuso.'),
      xpHaz('dibujo', 'Con $\\mathbf{u} = (2, 1)$, gira $\\mathbf{w}$ hasta que el ángulo entre los dos sea **obtuso**.', { dib: gira, v: { k: 1 }, alto: 236,
        manijas: [{ k: 'k', min: 0, max: 7, paso: 1, en: v => [P3.X(3 * rk(v)[0]), P3.Y(3 * rk(v)[1])],
          de: (x, y) => { const g = Math.atan2(P3.oy - y, x - P3.ox); return ((Math.round(g / (Math.PI / 4)) % 8) + 8) % 8; } }],
        cumple: v => 2 * rk(v)[0] + rk(v)[1] < 0, sol: { k: 4 }, lee: v => `$\\mathbf{u} \\cdot \\mathbf{w} = ${2 * rk(v)[0] + rk(v)[1]}$`,
        dice: v => (2 * rk(v)[0] + rk(v)[1] < 0 ? 'Producto negativo: el ángulo es obtuso.' : 'El producto todavía no es negativo: abre más el ángulo.') },
        'El ángulo es obtuso cuando $\\mathbf{u} \\cdot \\mathbf{w} < 0$: por ejemplo $\\mathbf{w} = (-1, 0)$ da $-2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una aspiradora robot está en $(1, 1)$. Su base va pegada a la pared $y = 5$ y debe quedar a **5 m** del robot. Arrastra la base por la pared.', { dib: aspira, v: { x: 1 }, alto: 220,
        manijas: [{ k: 'x', min: -3, max: 6, paso: 1, cara: 'h', en: v => [P4.X(v.x), P4.Y(5)], de: x => (x - P4.ox) / P4.u }],
        cumple: v => v.x === 4 || v.x === -2, sol: { x: 4 }, lee: v => `$(${v.x} - 1)^2 + (5 - 1)^2 = ${(v.x - 1) ** 2 + 16}$`,
        dice: v => ((v.x - 1) ** 2 + 16 === 25 ? 'Justo 5 m: la diferencia es (±3, 4).' : 'La distancia al cuadrado tiene que dar 25.') },
        'La diferencia es $(x - 1, 4)$ y su norma al cuadrado, $(x - 1)^2 + 16 = 25$: $x - 1 = \\pm 3$, así que $x = 4$ o $x = -2$.')],
  ], 'El producto punto da el largo, la distancia y el ángulo; su signo dice el tipo de ángulo y Cauchy-Schwarz lo acota.');
}
