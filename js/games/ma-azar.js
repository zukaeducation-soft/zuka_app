// Preicfes · Matemáticas · mundo icf-ma-azar: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Cuatro ambientes: la heladería de la feria (sumar o multiplicar), la carpa de premios (orden o no), la ruleta nocturna
// (probabilidad simple) y la libreta de doble entrada (tablas y eventos que dependen). Nada dice la respuesta mientras se
// arma: los números que la delatan salen al comprobar o al correr la escena con lo que armó el estudiante.
const MAZAR = (() => {
  const R = Math.round;
  const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const C = (n, k) => (k < 0 || k > n ? 0 : fact(n) / (fact(k) * fact(n - k)));
  const P = (n, k) => (k < 0 || k > n ? 0 : fact(n) / fact(n - k));
  // Busca en una rejilla de valores enteros la primera combinación que cumple.
  const busca = (rangos, ok) => {
    const ks = Object.keys(rangos);
    const va = (i, v) => {
      if (i === ks.length) return ok(v) ? v : null;
      const [a, b] = rangos[ks[i]];
      for (let x = a; x <= b; x++) { const r = va(i + 1, { ...v, [ks[i]]: x }); if (r) return r; }
      return null;
    };
    return va(0, {});
  };
  // Palanca del tablero (como el taxímetro): se arrastra a lo largo de un riel.
  const lev = (k, y, x0, w, min, max, paso = 1) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h,
    en: v => [x0 + (v[k] - min) / (max - min) * w, y], de: x => min + (x - x0) / w * (max - min) });
  const riel = (K, y, x0, w, min, max, paso, et, val) => {
    let s = K.t(12, y + 4, et, 's tm', 'start') + K.l(x0, y, x0 + w, y, 'lm gr');
    for (let q = min; q <= max + 1e-9; q += paso) s += K.l(x0 + (q - min) / (max - min) * w, y - 3, x0 + (q - min) / (max - min) * w, y + 3, 'lm');
    return s + K.t(x0 + w + 10, y + 4, val, 's ta', 'start');
  };
  const ticket = (K, x, y, w, l1, l2) => K.r(x, y, w, l2 ? 40 : 24, 'fg', 6) + K.t(x + w / 2, y + 16, l1, 's tg') + (l2 ? K.t(x + w / 2, y + 32, l2, 's tg') : '');
  const caja = (K, x, y, w, txt, bien) => K.r(x, y, w, 22, bien ? 'bien' : 'mal', 5) + K.t(x + w / 2, y + 15, txt, 's');
  const fr = (a, b) => `${a}/${b}`;
  const rastros = (K, mem, x, y, f, a = 'end') => (mem.rastros.length ? K.t(x, y, mem.rastros.map(r => f(r.v)).join('   '), 's tm rastro', a) : '');

  // ══════════════════════════ Lección 1 · la heladería de la feria: ¿se suma o se multiplica? ══════════════════════════

  // 1 · Ensayo: se arma la vitrina (sabores y toppings) y la máquina enumera las copas; deben salir las copas pedidas y,
  // a la vez, los pedidos de una sola cosa. El error de sumar cuando se multiplica sale en la misma corrida.
  const vitrina = p => v => v.a * v.b === p.copas && v.a + v.b === p.sueltos && v.b > v.a;
  XG.ensayo('heladeria-copas', {
    guia: [['drag', 'Mueve las palancas de sabores y toppings y toca ▶: la máquina arma todas las copas posibles.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la vitrina con las dos palancas y pon a correr la máquina.', alto: () => 252, ms: 2400, vive: true,
    lanza: () => [314, 222],
    ini: () => ({ a: 1, b: 1 }),
    asas: () => [lev('a', 208, 92, 150, 1, 9), lev('b', 236, 92, 150, 1, 9)],
    logra: (v, p) => vitrina(p)(v),
    resultado: v => `Tu vitrina dio ${v.a * v.b} copas de sabor y topping, y ${v.a + v.b} pedidos de una sola cosa.`,
    sol: p => busca({ a: [1, 9], b: [1, 9] }, vitrina(p)),
    texto: p => { const s = busca({ a: [1, 9], b: [1, 9] }, vitrina(p)); return `${s.a} sabores y ${s.b} toppings`; },
    aviso: (v, p) => `Una copa es un sabor y además un topping: se multiplica. Un pedido suelto es una cosa o la otra: se suma. Busca dos números que den ${p.copas} al multiplicarlos y ${p.sueltos} al sumarlos.`,
    bien: v => `${v.a} · ${v.b} = ${v.a * v.b} copas (sabor y topping) y ${v.a} + ${v.b} = ${v.a + v.b} pedidos de una sola cosa.`,
    lee: v => `$${v.a} \\cdot ${v.b} = ${v.a * v.b} \\qquad ${v.a} + ${v.b} = ${v.a + v.b}$`,
    dib(v, K, p, t, mem) {
      const a = R(v.a), b = R(v.b), n = a * b, hechas = t > 0 ? Math.floor(t * n + 1e-9) : 0, bob = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2.4) * 1.5;
      let s = '';
      for (let i = 0; i < 10; i++) s += K.r(i * 34, 0, 34, 10, i % 2 ? 'fc' : 'ff', 0);
      s += K.t(12, 32, 'sabores', 's tm', 'start') + K.t(12, 74, 'toppings', 's tm', 'start');
      for (let i = 0; i < a; i++) s += K.c(82 + i * 16, 28 + (i % 2 ? bob : -bob), 6.5, 'fA');
      for (let j = 0; j < b; j++) s += K.r(66, 66 + j * 13, 9, 9, 'ff', 2);
      if (t > 0) for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) {
        const k = j * a + i;
        s += K.p([[76 + i * 16, 66 + j * 13], [88 + i * 16, 66 + j * 13], [85 + i * 16, 76 + j * 13], [79 + i * 16, 76 + j * 13]], k < hechas ? 'fA' : 'fc');
      }
      s += ticket(K, 232, 20, 98, `pedido: ${p.copas} copas`, `y ${p.sueltos} sueltos`);
      if (t > 0) s += K.t(281, 82, `copas: ${hechas}`, 's ta');
      if (t >= 1) s += caja(K, 232, 92, 98, `${n} copas`, n === p.copas) + caja(K, 232, 120, 98, `${a + b} sueltos`, a + b === p.sueltos);
      s += rastros(K, mem, 330, 168, r => `${R(r.a)}·${R(r.b)}`);
      return s + riel(K, 208, 92, 150, 1, 9, 1, 'sabores', a) + riel(K, 236, 92, 150, 1, 9, 1, 'toppings', b);
    },
  });

  // 2 · Puentes y lanchas: tramos que se recorren seguidos (se multiplican) y la ruta aparte (se suma), dos condiciones a la vez.
  const viaB = (v, p) => p.ab * R(v.x);
  const puentes = p => v => p.ab * v.x + v.y === p.total && p.ab * v.x === p.veces * v.y;
  XG.tacto('puentes-ruta', {
    guia: [['drag', 'Sube o baja el asa del río para poner puentes y corre la de abajo para poner lanchas.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 1, y: 1 }), alto: () => 222, pie: 'Arrastra los puentes del río y las lanchas de abajo.',
    asas: () => [{ k: 'x', min: 1, max: 8, paso: 1, cara: XG.asa.v, en: v => [240, 150 - v.x * 14], de: (x, y) => (150 - y) / 14 },
      { k: 'y', min: 1, max: 8, paso: 1, cara: XG.asa.h, en: v => [60 + v.y * 22, 206], de: x => (x - 60) / 22 }],
    ok: (v, p) => puentes(p)(v),
    sol: p => busca({ x: [1, 8], y: [1, 8] }, puentes(p)),
    texto: p => { const s = busca({ x: [1, 8], y: [1, 8] }, puentes(p)); return `${s.x} puentes y ${s.y} lanchas`; },
    vivo: v => `${R(v.x)} puentes · ${R(v.y)} lanchas`,
    dib(v, K, p, f) {
      const x = R(v.x), y = R(v.y);
      let s = K.r(226, 8, 28, 210, 'fa', 6);
      for (let i = 0; i < p.ab; i++) { const o = (i - (p.ab - 1) / 2) * 9; s += K.pl([[40, 110], [96 + o, 70 + o], [170, 44]], 'lm'); }
      for (let i = 0; i < x; i++) { const o = (i - (x - 1) / 2) * 8; s += K.pl([[170, 44], [236, 62 + o], [300, 110]], 'la gr'); }
      for (let j = 0; j < y; j++) s += K.pl([[40, 110], [80, 150 + j * 6], [262, 150 + j * 6], [300, 110]], 'lg d');
      [[40, 110, 'A'], [170, 44, 'B'], [300, 110, 'C']].forEach(([cx, cy, n]) => { s += K.c(cx, cy, 13, 'fz') + K.t(cx, cy + 5, n, 'b'); });
      s += K.t(40, 140, 'feria', 's tm') + K.t(300, 140, 'parqueo', 's tm') + K.t(240, 196, 'río', 's tm');
      return s + K.f(f, K.r(8, 4, 150, 50, 'fc', 6) + K.t(83, 22, `por B: ${p.ab} · ${x} = ${p.ab * x}`, 's ta') + K.t(83, 42, `directo: ${y}`, 's tg'));
    },
    aviso: (v, p) => `Por B hay ${p.ab} · ${R(v.x)} = ${viaB(v, p)} rutas y directo ${R(v.y)}: en total ${viaB(v, p) + R(v.y)}. Por B debe haber ${p.veces} veces lo de directo.`,
    bien: (v, p) => `Tramos seguidos se multiplican: ${p.ab} · ${v.x} = ${viaB(v, p)}. Ir por B o directo se suma: ${viaB(v, p)} + ${v.y} = ${p.total}.`,
    lee: (v, p) => `$${p.ab} \\cdot ${v.x} + ${v.y} = ${viaB(v, p) + v.y}$`,
  });

  // 3 · Los carnés de la feria: se corre un círculo sobre el otro hasta que el cruce cuente bien a toda la gente.
  const cxB = x => 250 - x * 5.2;
  XG.tacto('carnet-feria', {
    guia: [['drag', 'Corre el círculo de la derecha sobre el otro: lo que queda adentro de los dos es el cruce.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 0 }), alto: () => 222, pie: 'Arrastra el círculo de la derecha.',
    asas: p => [{ k: 'x', min: 0, max: p.b, paso: 1, cara: XG.asa.h, en: v => [cxB(v.x), 190], de: x => (250 - x) / 5.2 }],
    ok: (v, p) => p.a + p.b - v.x + p.nin === p.tot, sol: p => ({ x: p.a + p.b + p.nin - p.tot }), texto: p => `${p.a + p.b + p.nin - p.tot} compraron las dos cosas`,
    dib(v, K, p, f) {
      const x = R(v.x), c = cxB(v.x);
      let s = K.c(110, 108, 72, 'fa') + K.c(c, 108, 66, 'fg');
      s += K.t(110, 26, p.ea, 's ta') + K.t(Math.min(c, 290), 32, p.eb, 's tg') + K.t(330, 214, `ninguno: ${p.nin}`, 's tm', 'end');
      const der = Math.min(182, c + 66), izq = Math.max(c - 66, 38);
      s += K.t((38 + Math.min(izq, 182)) / 2, 114, p.a - x, 'b') + K.t((Math.max(der, 182) + c + 66) / 2, 114, p.b - x, 'b');
      if (x > 0) s += K.t((izq + der) / 2, 114, x, 'b tf');
      return s + K.f(f, K.t(150, 214, `${p.a - x} + ${x} + ${p.b - x} + ${p.nin} = ${p.a + p.b - x + p.nin}`, 's ta'));
    },
    aviso: (v, p) => `Así quedan ${p.a - R(v.x)} + ${R(v.x)} + ${p.b - R(v.x)} + ${p.nin} = ${p.a + p.b - R(v.x) + p.nin} personas, y en la feria hubo ${p.tot}.`,
    bien: (v, p) => `${p.a} + ${p.b} cuenta dos veces a los del cruce: ${p.a + p.b} + ${p.nin} − ${p.tot} = ${v.x} compraron las dos cosas.`,
    lee: (v, p) => `$${p.a} + ${p.b} - ${v.x} + ${p.nin} = ${p.tot}$`,
  });

  // 4 · Ensayo: el panel de luces. Se escoge cuántos interruptores y la máquina recorre todos los diseños: cada interruptor
  // duplica. Se logra con el menor número que alcanza lo pedido.
  const dis = n => 2 ** R(n);
  const minLuces = p => { let n = 1; while (dis(n) < p.min) n++; return n; };
  XG.ensayo('panel-patrones', {
    guia: [['drag', 'Corre la palanca para poner interruptores y toca ▶: el panel muestra todos sus diseños.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge cuántos interruptores tiene el panel y ponlo a correr.', alto: () => 228, ms: 2600,
    lanza: () => [314, 206],
    ini: () => ({ n: 1 }),
    asas: () => [lev('n', 206, 70, 180, 1, 10)],
    logra: (v, p) => dis(v.n) >= p.min && dis(v.n - 1) < p.min,
    resultado: (v, p) => `Con ${v.n} interruptores salieron ${dis(v.n)} diseños. ${dis(v.n) < p.min ? 'No alcanzan.' : dis(v.n - 1) >= p.min ? 'Alcanzan, pero sobra al menos un interruptor.' : 'Justo.'}`,
    sol: p => ({ n: minLuces(p) }),
    texto: p => `${minLuces(p)} interruptores`,
    aviso: (v, p) => `Con 1 interruptor hay 2 diseños y cada interruptor nuevo duplica los que había. Busca el primero que llegue a ${p.min}.`,
    bien: (v, p) => `${v.n - 1} interruptores dan ${dis(v.n - 1)}, que no alcanzan; ${v.n} dan ${dis(v.n)}, que sí llegan a ${p.min}.`,
    lee: v => `$2^{${v.n}} = ${dis(v.n)}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), tot = 2 ** n, k = t > 0 ? Math.min(tot - 1, Math.floor(t * tot)) : 0, w = 28, x0 = 170 - n * w / 2;
      let s = K.r(12, 14, 316, 96, 'fc', 10);
      for (let i = 0; i < n; i++) {
        const on = t > 0 && ((k >> (n - 1 - i)) & 1), x = x0 + i * w + 5;
        s += K.r(x, 30, 18, 40, 'fz', 5) + K.c(x + 9, on ? 40 : 60, 7, on ? 'fG' : 'fM') + K.c(x + 9, 88, 5, on ? 'fG' : 'fc');
      }
      s += ticket(K, 20, 124, 150, `pedido: al menos ${p.min}`, 'con los menos posibles');
      if (t > 0) s += K.t(250, 140, `diseño ${k + 1}`, 'b ta');
      if (t >= 1) s += caja(K, 194, 150, 112, `${tot} diseños`, tot >= p.min && tot / 2 < p.min);
      s += rastros(K, mem, 330, 186, r => `${R(r.n)}→${dis(r.n)}`);
      return s + riel(K, 206, 70, 180, 1, 10, 1, 'luces', n);
    },
  });

  // 5 · La carta de sándwiches con dos combinaciones prohibidas: se alarga la carta de rellenos.
  XG.tacto('menu-veto', {
    guia: [['drag', 'Corre el borde derecho de la carta para poner más o menos rellenos.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ r: 2 }), alto: () => 210, pie: 'Arrastra el borde de la carta de rellenos.',
    asas: () => [{ k: 'r', min: 2, max: 10, paso: 1, cara: XG.asa.h, en: v => [84 + v.r * 24, 186], de: x => (x - 84) / 24 }],
    ok: (v, p) => p.panes * v.r - p.veta === p.total, sol: p => ({ r: (p.total + p.veta) / p.panes }), texto: p => `${(p.total + p.veta) / p.panes} rellenos`,
    dib(v, K, p, f) {
      const r = R(v.r), panes = ['integral', 'blanco', 'maíz'];
      let s = '';
      for (let j = 0; j < r; j++) s += K.t(96 + j * 24, 26, j + 1, 's tm');
      panes.forEach((nm, i) => {
        s += K.t(80, 56 + i * 44, nm, 's', 'end');
        for (let j = 0; j < r; j++) {
          const vet = i === 0 && j < p.veta, x = 85 + j * 24, y = 36 + i * 44;
          s += K.r(x, y, 22, 34, vet ? 'fc' : 'fa', 5);
          if (vet) s += K.l(x + 4, y + 4, x + 18, y + 30, 'lf') + K.l(x + 18, y + 4, x + 4, y + 30, 'lf');
        }
      });
      s += K.l(84 + r * 24, 30, 84 + r * 24, 172, 'lm d');
      return s + K.f(f, K.t(200, 206, `${p.panes} · ${r} − ${p.veta} = ${p.panes * r - p.veta}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.r)} rellenos hay ${p.panes} · ${R(v.r)} = ${p.panes * R(v.r)} parejas, menos las ${p.veta} prohibidas: ${p.panes * R(v.r) - p.veta}.`,
    bien: (v, p) => `Cada pan va con cada relleno: ${p.panes} · ${v.r} = ${p.panes * v.r}; sin las ${p.veta} prohibidas quedan ${p.total}.`,
    lee: (v, p) => `$${p.panes} \\cdot ${v.r} - ${p.veta} = ${p.total}$`,
  });

  // 6 · El código de la taquilla: dos letras distintas y un dígito. Se arma cuántas letras hay en la rueda.
  const letras = p => busca({ k: [2, 10] }, v => v.k * (v.k - 1) * 10 === p.total);
  XG.tacto('codigo-casillas', {
    guia: [['drag', 'Sube o baja la pila de letras: la segunda casilla tiene las mismas menos la que ya se usó.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ k: 2 }), alto: () => 214, pie: 'Arrastra la pila de letras.',
    asas: () => [{ k: 'k', min: 2, max: 10, paso: 1, cara: XG.asa.v, en: v => [96, 186 - v.k * 15], de: (x, y) => (186 - y) / 15 }],
    ok: (v, p) => v.k * (v.k - 1) * 10 === p.total, sol: p => letras(p), texto: p => `${letras(p).k} letras`,
    dib(v, K, p, f) {
      const k = R(v.k), L = 'ABCDEFGHIJ';
      let s = K.t(60, 206, '1.ª letra', 's tm') + K.t(150, 206, '2.ª letra', 's tm') + K.t(250, 206, 'dígito', 's tm');
      for (let i = 0; i < k; i++) {
        s += K.r(42, 178 - i * 15, 36, 13, 'fa', 3) + K.t(60, 189 - i * 15, L[i], 's');
        s += K.r(132, 178 - i * 15, 36, 13, i === 0 ? 'fc' : 'fa', 3) + K.t(150, 189 - i * 15, L[i], 's' + (i === 0 ? ' tm' : ''));
      }
      s += K.l(134, 190, 166, 178, 'lf');
      for (let d = 0; d < 10; d++) s += K.r(232, 178 - d * 15, 36, 13, 'fg', 3) + K.t(250, 189 - d * 15, d, 's');
      return s + K.f(f, K.t(170, 18, `${k} · ${k - 1} · 10 = ${k * (k - 1) * 10}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.k)} letras salen ${R(v.k)} · ${R(v.k) - 1} · 10 = ${R(v.k) * (R(v.k) - 1) * 10} códigos, y deben ser ${p.total}.`,
    bien: (v, p) => `La segunda letra no puede repetir la primera: ${v.k} · ${v.k - 1} · 10 = ${p.total} códigos.`,
    lee: v => `$${v.k} \\cdot ${v.k - 1} \\cdot 10 = ${v.k * (v.k - 1) * 10}$`,
  });

  // 7 · En movimiento: se apilan copas hasta el número que responde y, al soltar, se sirven una por una.
  XG.suelta('torre-copas', {
    guia: [['drag', 'Sube la torre de copas hasta el número que responde y suelta: se sirven una por una.', { tile: '●', slot: 'ahí' }]],
    alto: 232, ms: 1600, pie: 'Apila las copas y suelta.',
    asa: () => ({ min: 0, max: 30, paso: 1, ini: 0, cara: XG.asa.v, en: x => [150, 214 - x * 6], de: (px, py) => (214 - py) / 6 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const n = R(x), llenas = f > 0 ? Math.floor(f * n + 1e-9) : 0;
      let s = K.r(60, 216, 220, 8, 'fz', 3);
      for (let q = 0; q <= 30; q += 5) s += K.l(104, 214 - q * 6, 112, 214 - q * 6, 'lm') + K.t(98, 218 - q * 6, q, 's tm', 'end');
      for (let i = 0; i < n; i++) { const y = 214 - (i + 1) * 6; s += K.p([[132, y], [168, y], [164, y + 6], [136, y + 6]], i < llenas ? 'fA' : 'fc'); }
      if (f >= 1) s += K.t(200, 214 - n * 6 + 4, `${n} copas`, 'ta', 'start');
      return s + K.c(260, 60, 22, 'fg') + K.t(260, 66, '?', 'b tg');
    },
    falla: (t, x) => `Apilaste ${x} copas. ${(t.e && t.e[x]) || 'Si se hace una cosa y además otra, se multiplica; si se lleva una sola, se suma.'}`,
    cuenta: t => `$${t.c}$`,
  });

  // ══════════════════════════ Lección 2 · la carpa de premios: ¿importa el orden? ══════════════════════════

  // 1 · Ensayo: candidatos y puestos. La máquina cuenta los podios (con orden) y los agrupa en comités (sin orden).
  const podio = p => v => v.k <= v.n && P(v.n, v.k) === p.podios && C(v.n, v.k) === p.comites;
  XG.ensayo('podio-o-comite', {
    guia: [['drag', 'Mueve las palancas de candidatos y puestos y toca ▶: los podios se juntan en comités.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma los candidatos y los puestos y pon a contar.', alto: () => 254, ms: 2600,
    lanza: () => [314, 226],
    ini: () => ({ n: 3, k: 1 }),
    asas: () => [{ ...lev('n', 212, 92, 150, 3, 10), limita: v => v.k <= v.n }, { ...lev('k', 240, 92, 150, 1, 5), limita: v => v.k <= v.n }],
    logra: (v, p) => podio(p)(v),
    resultado: v => `Con ${v.n} candidatos y ${v.k} puestos salieron ${P(v.n, v.k)} podios y ${C(v.n, v.k)} comités.`,
    sol: p => busca({ n: [3, 10], k: [1, 5] }, podio(p)),
    texto: p => { const s = busca({ n: [3, 10], k: [1, 5] }, podio(p)); return `${s.n} candidatos y ${s.k} puestos`; },
    aviso: (v, p) => `En un podio importa quién queda en cada puesto; en un comité no. Cada comité aparece en tantos podios como órdenes tienen sus miembros: ${p.podios} ÷ ${p.comites} dice cuántos órdenes.`,
    bien: v => `Con orden salen ${P(v.n, v.k)} podios; cada comité aparece ${fact(v.k)} veces, así que ${P(v.n, v.k)} ÷ ${fact(v.k)} = ${C(v.n, v.k)} comités.`,
    lee: v => `$${P(v.n, v.k)} \\div ${v.k}! = ${C(v.n, v.k)}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), k = Math.min(R(v.k), n), pod = P(n, k), com = C(n, k);
      let s = '';
      for (let i = 0; i < n; i++) s += K.c(40 + i * 30, 26, 10, i < k && t > 0 ? 'fA' : 'fc') + K.t(40 + i * 30, 30, i + 1, 's');
      for (let i = 0; i < k; i++) { const h = 50 - i * 8; s += K.r(20 + i * 26, 150 - h, 24, h, i === 0 ? 'fg' : 'fa', 3) + K.t(32 + i * 26, 166, `${i + 1}.º`, 's tm'); }
      s += K.t(20, 92, 'podio', 's tm', 'start') + K.r(176, 120, 130, 30, 'fc', 8) + K.t(241, 166, 'comité', 's tm');
      for (let i = 0; i < k; i++) s += K.c(191 + i * 25, 112, 8, 'fa');
      s += ticket(K, 160, 50, 170, `pedido: ${p.podios} podios`, `y ${p.comites} comités`);
      if (t > 0) s += K.t(70, 186, `podios: ${Math.floor(Math.min(1, t * 2) * pod + 1e-9)}`, 's ta') + K.t(241, 186, `comités: ${t > 0.5 ? Math.floor((t - 0.5) * 2 * com + 1e-9) : 0}`, 's tg');
      if (t >= 1) s += K.t(156, 186, pod === p.podios && com === p.comites ? '✓' : '✗', pod === p.podios && com === p.comites ? 'b to' : 'b tf');
      s += rastros(K, mem, 330, 102, r => `${R(r.n)},${R(r.k)}`);
      return s + riel(K, 212, 92, 150, 3, 10, 1, 'candidatos', n) + riel(K, 240, 92, 150, 1, 5, 1, 'puestos', R(v.k));
    },
  });

  // 2 · Fichas iguales: se corre la raya que dice cuántas fichas son la misma letra; los órdenes que se ven distintos bajan.
  const iguales = p => busca({ a: [1, p.len] }, v => fact(p.len) / fact(v.a) === p.total);
  XG.tacto('fichas-iguales', {
    guia: [['drag', 'Corre la raya: las fichas de la izquierda son la misma letra repetida.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 1 }), alto: () => 190, pie: 'Arrastra la raya de las fichas iguales.',
    asas: p => [{ k: 'a', min: 1, max: p.len, paso: 1, cara: XG.asa.h, en: v => [37 + v.a * 46, 146], de: x => (x - 37) / 46 }],
    ok: (v, p) => fact(p.len) / fact(v.a) === p.total, sol: p => iguales(p), texto: p => `la A está ${iguales(p).a} veces`,
    dib(v, K, p, f) {
      const a = R(v.a), L = 'BCDEFGH';
      let s = K.t(170, 30, `una palabra de ${p.len} letras`, 's tm');
      for (let i = 0; i < p.len; i++) { const x = 40 + i * 46, ig = i < a; s += K.r(x, 60, 40, 48, ig ? 'fg' : 'fa', 8) + K.t(x + 20, 92, ig ? 'A' : L[i - a], 'b'); }
      s += K.l(37 + a * 46, 50, 37 + a * 46, 128, 'lf d');
      return s + K.f(f, K.t(170, 180, `${fact(p.len)} ÷ ${a}! = ${fact(p.len)} ÷ ${fact(a)} = ${fact(p.len) / fact(a)}`, 's ta'));
    },
    aviso: (v, p) => `Con la A ${R(v.a)} veces, los ${fact(p.len)} órdenes se dividen entre ${R(v.a)}! = ${fact(R(v.a))}: quedan ${fact(p.len) / fact(R(v.a))}.`,
    bien: (v, p) => `Las ${v.a} A se ordenan entre sí de ${fact(v.a)} maneras que se ven iguales: ${fact(p.len)} ÷ ${fact(v.a)} = ${p.total}.`,
    lee: (v, p) => `$\\dfrac{${p.len}!}{${v.a}!} = ${fact(p.len) / fact(v.a)}$`,
  });

  // 3 · Ensayo: el torneo todos contra todos. Se escoge cuántos equipos y el calendario dibuja cada partido.
  const equipos = p => busca({ n: [3, 14] }, v => v.n * (v.n - 1) / 2 === p.partidos);
  XG.ensayo('torneo-cruces', {
    guia: [['drag', 'Corre la palanca para poner equipos y toca ▶: se dibuja una línea por cada partido.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge cuántos equipos y arma el calendario.', alto: () => 236, ms: 2600,
    lanza: () => [314, 214],
    ini: () => ({ n: 3 }),
    asas: () => [lev('n', 214, 70, 170, 3, 14)],
    logra: (v, p) => v.n * (v.n - 1) / 2 === p.partidos,
    resultado: v => `Con ${v.n} equipos, el calendario tuvo ${v.n * (v.n - 1) / 2} partidos.`,
    sol: p => equipos(p), texto: p => `${equipos(p).n} equipos`,
    aviso: (v, p) => `Cada equipo juega con todos los demás, pero A contra B es el mismo partido que B contra A: cuenta con orden y divide entre 2 hasta llegar a ${p.partidos}.`,
    bien: v => `${v.n} · ${v.n - 1} = ${v.n * (v.n - 1)} con orden; cada partido salió dos veces: ${v.n * (v.n - 1) / 2}.`,
    lee: v => `$\\dfrac{${v.n} \\cdot ${v.n - 1}}{2} = ${v.n * (v.n - 1) / 2}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), E = n * (n - 1) / 2, m = t > 0 ? Math.floor(t * E + 1e-9) : 0, pt = i => K.at(124, 100, 80, 90 + i * 360 / n);
      let s = '', c = 0;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { if (c < m) { const [a, b] = [pt(i), pt(j)]; s += K.l(a[0], a[1], b[0], b[1], 'la'); } c++; }
      for (let i = 0; i < n; i++) { const [x, y] = pt(i); s += K.c(x, y, 9, 'fg') + K.t(x, y + 4, i + 1, 's'); }
      s += ticket(K, 236, 20, 96, `${p.partidos} partidos`);
      if (t > 0) s += K.t(284, 70, `partidos: ${m}`, 's ta');
      if (t >= 1) s += caja(K, 236, 80, 96, `${E} partidos`, E === p.partidos);
      s += rastros(K, mem, 330, 186, r => `${R(r.n)}→${R(r.n) * (R(r.n) - 1) / 2}`);
      return s + riel(K, 214, 70, 170, 3, 14, 1, 'equipos', n);
    },
  });

  // 4 · El jurado mixto: dos elecciones sin orden que se hacen a la vez. Se alarga la banca de los profesores.
  const banca = p => busca({ h: [2, 9] }, v => C(p.m, 2) * C(v.h, 2) === p.total);
  XG.tacto('jurado-bancas', {
    guia: [['drag', 'Corre el final de la banca de abajo para sentar más o menos profesores.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ h: 2 }), alto: () => 210, pie: 'Arrastra el final de la banca de abajo.',
    asas: () => [{ k: 'h', min: 2, max: 9, paso: 1, cara: XG.asa.h, en: v => [56 + v.h * 30, 150], de: x => (x - 56) / 30 }],
    ok: (v, p) => C(p.m, 2) * C(v.h, 2) === p.total, sol: p => banca(p), texto: p => `${banca(p).h} profesores`,
    dib(v, K, p, f) {
      const h = R(v.h);
      let s = K.t(16, 36, 'profesoras', 's tm', 'start') + K.r(40, 70, 36 * p.m + 10, 8, 'fz', 3);
      for (let i = 0; i < p.m; i++) s += K.c(63 + i * 36, 58, 11, 'fa');
      s += K.t(16, 120, 'profesores', 's tm', 'start') + K.r(40, 162, h * 30 + 4, 8, 'fz', 3);
      for (let i = 0; i < h; i++) s += K.c(60 + i * 30, 150, 10, 'fg');
      return s + K.f(f, K.t(170, 198, `${C(p.m, 2)} parejas · ${C(h, 2)} parejas = ${C(p.m, 2) * C(h, 2)} jurados`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.h)} profesores hay ${C(R(v.h), 2)} parejas de ellos; por ${C(p.m, 2)} parejas de profesoras dan ${C(p.m, 2) * C(R(v.h), 2)} jurados.`,
    bien: (v, p) => `De ${p.m} profesoras salen ${C(p.m, 2)} parejas y de ${v.h} profesores, ${C(v.h, 2)}: se escogen las dos cosas, ${C(p.m, 2)} · ${C(v.h, 2)} = ${p.total}.`,
    lee: (v, p) => `$\\tfrac{${p.m} \\cdot ${p.m - 1}}{2} \\cdot \\tfrac{${v.h} \\cdot ${v.h - 1}}{2} = ${p.total}$`,
  });

  // 5 · Lleva o deja: escoger los que se llevan es escoger los que se quedan. Se corre la raya del estante.
  const lleva = p => busca({ k: [0, p.n] }, v => C(p.n, v.k) === p.maneras && v.k > p.n / 2);
  XG.tacto('lleva-o-deja', {
    guia: [['drag', 'Corre la raya del estante: los libros de la izquierda se van en la maleta.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ k: 0 }), alto: () => 210, pie: 'Arrastra la raya del estante.',
    asas: p => [{ k: 'k', min: 0, max: p.n, paso: 1, cara: XG.asa.h, en: v => [36 + v.k * 34, 180], de: x => (x - 36) / 34 }],
    ok: (v, p) => C(p.n, v.k) === p.maneras && v.k > p.n / 2, sol: p => lleva(p), texto: p => `se lleva ${lleva(p).k} libros`,
    dib(v, K, p, f) {
      const k = R(v.k);
      let s = K.r(26, 150, 290, 8, 'fz', 2);
      for (let i = 0; i < p.n; i++) { const h = 70 + (i * 37 % 5) * 8, x = 40 + i * 34, va = i < k; s += K.r(x, 150 - h - (va ? 14 : 0), 26, h, va ? 'fA' : 'fc', 3); }
      s += K.l(36 + k * 34, 40, 36 + k * 34, 166, 'lf d') + K.t(28, 24, 'se lleva', 's ta', 'start') + K.t(312, 24, 'se queda', 's tm', 'end');
      return s + K.f(f, K.t(170, 204, `escoger ${k} = dejar ${p.n - k}: ${C(p.n, k)} maneras`, 's ta'));
    },
    aviso: (v, p) => `Llevar ${R(v.k)} da ${C(p.n, R(v.k))} maneras. Escoger los que te llevas es lo mismo que escoger los que dejas.`,
    bien: (v, p) => `Llevarse ${v.k} es dejar ${p.n - v.k}: los dos dan ${p.maneras} maneras, y ${v.k} es más de la mitad.`,
    lee: (v, p) => `$\\binom{${p.n}}{${v.k}} = \\binom{${p.n}}{${p.n - v.k}} = ${p.maneras}$`,
  });

  // 6 · Dos libros amarrados: se amarran como un solo bloque que se ordena por dentro.
  const estante = p => busca({ n: [3, 8] }, v => 2 * fact(v.n - 1) === p.total);
  XG.tacto('libros-amarrados', {
    guia: [['drag', 'Corre el final del estante para poner más o menos libros; los dos amarrados van juntos.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ n: 3 }), alto: () => 200, pie: 'Arrastra el final del estante.',
    asas: () => [{ k: 'n', min: 3, max: 8, paso: 1, cara: XG.asa.h, en: v => [40 + v.n * 34, 172], de: x => (x - 40) / 34 }],
    ok: (v, p) => 2 * fact(v.n - 1) === p.total, sol: p => estante(p), texto: p => `${estante(p).n} libros`,
    dib(v, K, p, f) {
      const n = R(v.n);
      let s = K.r(26, 150, Math.max(60, n * 34 + 20), 8, 'fz', 2);
      for (let i = 0; i < n; i++) s += K.r(40 + i * 34, 76, 26, 74, i < 2 ? 'fg' : 'fa', 3);
      s += K.r(36, 104, 64, 10, 'ff', 4) + K.t(70, 64, 'amarrados', 's tf');
      return s + K.f(f, K.t(170, 194, `2 · ${n - 1}! = 2 · ${fact(n - 1)} = ${2 * fact(n - 1)}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.n)} libros, el bloque y los demás son ${R(v.n) - 1} cosas: ${R(v.n) - 1}! = ${fact(R(v.n) - 1)} órdenes, por 2 dentro del bloque.`,
    bien: (v, p) => `El bloque cuenta como un libro: ${v.n - 1}! = ${fact(v.n - 1)} órdenes, y por dentro se ordena de 2 maneras: ${p.total}.`,
    lee: v => `$2 \\cdot ${v.n - 1}! = ${2 * fact(v.n - 1)}$`,
  });

  // 7 · En movimiento: el martillo de la feria. Se sube el disco hasta el número que responde y, al soltar, sube de verdad.
  XG.suelta('martillo-feria', {
    guia: [['drag', 'Sube el disco hasta el número que responde y suelta: el martillo lo lanza.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1500, pie: 'Sube el disco y suelta.',
    asa: () => ({ min: 0, max: 45, paso: 1, ini: 0, cara: XG.asa.v, en: x => [200, 214 - x * 4], de: (px, py) => (214 - py) / 4 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const n = R(x), e = f > 0 ? 1 - (1 - f) ** 2 : 0, y = 214 - (f > 0 ? n * e : n) * 4, da = f >= 1 && n === t.r;
      let s = K.r(186, 26, 28, 194, 'fc', 6) + K.c(200, 20, 12, da ? 'fG' : 'fz');
      for (let q = 0; q <= 45; q += 5) s += K.l(214, 214 - q * 4, 222, 214 - q * 4, 'lm') + K.t(228, 218 - q * 4, q, 's tm', 'start');
      s += K.r(60, 206, 110, 14, 'fz', 4) + K.r(84, 170, 16, 40, 'fa', 3) + K.r(64, 160, 56, 18, 'ff', 4);
      s += K.r(188, y - 5, 24, 10, 'fA', 4);
      if (f >= 1) s += K.t(262, y + 4, n, 'b ta', 'start');
      return s;
    },
    falla: (t, x) => `Subió hasta ${x}. ${(t.e && t.e[x]) || 'Pregunta si cambiar el orden da otra cosa: si sí, no se divide; si no, se divide entre los órdenes.'}`,
    cuenta: t => `$${t.c}$`,
  });

  // ══════════════════════════ Lección 3 · la ruleta nocturna: favorables entre posibles ══════════════════════════

  // Giros de prueba: una sucesión fija (la misma cada vez) para que la frecuencia se acerque a la probabilidad.
  const giros = (seed, n, m) => { let s = seed % 2147483646 + 1; const r = []; for (let i = 0; i < n; i++) { s = s * 16807 % 2147483647; r.push(Math.floor((s - 1) / 2147483646 * m)); } return r; };
  const color = (q, o, c) => (q < o ? 0 : q < o + c ? 1 : 2);
  const pinta = p => v => v.o + v.c <= p.n && v.o * p.oroDe === p.n && v.c === p.veces * (p.n - v.o - v.c);

  // 1 · Ensayo, dos mundos: se pinta la ruleta (oro y coral) para que cumpla dos probabilidades; al girar 120 veces, las
  // barras de frecuencia se acercan a lo que se pintó.
  XG.ensayo('ruleta-pintada', {
    guia: [['drag', 'Pinta la ruleta con las dos palancas (oro y coral) y toca ▶: gira 120 veces y las barras cuentan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pinta las casillas de la ruleta y ponla a girar.', alto: () => 262, ms: 3000, vive: true,
    lanza: () => [314, 234],
    ini: () => ({ o: 0, c: 0 }),
    asas: p => [{ ...lev('o', 220, 92, 150, 0, p.n), limita: v => v.o + v.c <= p.n }, { ...lev('c', 248, 92, 150, 0, p.n), limita: v => v.o + v.c <= p.n }],
    logra: (v, p) => pinta(p)(v),
    resultado: (v, p) => { const g = giros(v.o * 13 + v.c * 7 + 5, 120, p.n).map(q => color(q, v.o, v.c)); return `En 120 giros salió oro ${g.filter(x => !x).length}, coral ${g.filter(x => x === 1).length} y gris ${g.filter(x => x === 2).length} veces.`; },
    sol: p => busca({ o: [0, p.n], c: [0, p.n] }, pinta(p)),
    texto: p => { const s = busca({ o: [0, p.n], c: [0, p.n] }, pinta(p)); return `${s.o} de oro, ${s.c} coral y ${p.n - s.o - s.c} grises`; },
    aviso: (v, p) => `Oro debe ser una de cada ${p.oroDe} casillas. Con las que queden, coral tiene que tener ${p.veces} veces las casillas grises: reparte el resto en partes de 1 + ${p.veces}.`,
    bien: (v, p) => `${v.o} de ${p.n} es 1/${p.oroDe}; quedan ${p.n - v.o}: ${v.c} coral y ${p.n - v.o - v.c} grises, y el coral sale el doble de fácil.`,
    lee: (v, p) => `$P(\\text{oro}) = \\tfrac{${v.o}}{${p.n}} \\quad P(\\text{coral}) = \\tfrac{${v.c}}{${p.n}} \\quad P(\\text{gris}) = \\tfrac{${p.n - v.o - v.c}}{${p.n}}$`,
    dib(v, K, p, t, mem) {
      const o = R(v.o), c = Math.max(0, Math.min(R(v.c), p.n - o)), ang = t > 0 ? (1 - (1 - t) ** 3) * 2160 : Math.sin((mem.reloj || 0) * 1.5) * 4;
      let s = '';
      for (let i = 0; i < p.n; i++) { const a = 90 - i * 360 / p.n - ang, cl = ['fG', 'ff', 'fc'][color(i, o, c)]; s += K.sec(96, 112, 80, a - 360 / p.n, a, cl); }
      s += K.c(96, 112, 10, 'fz') + K.p([[90, 20], [102, 20], [96, 36]], 'fk');
      const g = giros(o * 13 + c * 7 + 5, 120, p.n), hasta = t > 0 ? Math.floor(t * 120) : 0, cnt = [0, 0, 0];
      for (let i = 0; i < hasta; i++) cnt[color(g[i], o, c)]++;
      ['oro', 'coral', 'gris'].forEach((nm, i) => {
        const x = 206 + i * 42, h = hasta ? cnt[i] / hasta * 150 : 0;
        s += K.l(x - 4, 180, x + 34, 180, 'lm') + K.r(x, 180 - h, 30, h, ['fG', 'ff', 'fc'][i], 3) + K.t(x + 15, 196, nm, 's tm');
        if (hasta) s += K.t(x + 15, 174 - h, cnt[i], 's');
      });
      if (t > 0) s += K.t(268, 16, `giro ${hasta}`, 's ta');
      return s + riel(K, 220, 92, 150, 0, p.n, 1, 'oro', o) + riel(K, 248, 92, 150, 0, p.n, 1, 'coral', c);
    },
  });

  // 2 · Dos urnas parejas: a la urna B se le echan verdes hasta que sacar naranja sea igual de probable que en A.
  XG.tacto('urnas-parejas', {
    guia: [['drag', 'Sube el asa de la urna B para echarle bolas verdes.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ v: 0 }), alto: () => 222, pie: 'Arrastra el asa de la urna B.',
    asas: () => [{ k: 'v', min: 0, max: 20, paso: 1, cara: XG.asa.v, en: v => [322, 196 - v.v * 7.5], de: (x, y) => (196 - y) / 7.5 }],
    ok: (v, p) => p.b * p.ta === p.a * (p.b + v.v), sol: p => ({ v: p.b * p.ta / p.a - p.b }), texto: p => `${p.b * p.ta / p.a - p.b} verdes`,
    dib(v, K, p, f) {
      const n = R(v.v);
      let s = K.pl([[14, 60], [14, 206], [146, 206], [146, 60]], 'gr') + K.t(80, 46, 'urna A', 's tm');
      for (let i = 0; i < p.ta; i++) s += K.c(34 + (i % 5) * 23, 192 - Math.floor(i / 5) * 23, 9.5, i < p.a ? 'ff' : 'fo');
      s += K.pl([[164, 46], [164, 206], [308, 206], [308, 46]], 'gr') + K.t(236, 32, 'urna B', 's tm');
      for (let i = 0; i < p.b + n; i++) s += K.c(180 + (i % 6) * 23, 192 - Math.floor(i / 6) * 23, 9.5, i < p.b ? 'ff' : 'fo');
      return s + K.f(f, K.t(80, 24, `${p.a}/${p.ta}`, 'b ta') + K.t(236, 16, `${p.b}/${p.b + n}`, 'b ta'));
    },
    aviso: (v, p) => `En B quedaron ${p.b} naranjas de ${p.b + R(v.v)} bolas. En A son ${p.a} de ${p.ta}: compara qué parte del total es naranja en cada una.`,
    bien: (v, p) => `${p.b} de ${p.b + v.v} es la misma parte que ${p.a} de ${p.ta}: las dos urnas dan naranja igual de fácil.`,
    lee: (v, p) => `$\\tfrac{${p.a}}{${p.ta}} = \\tfrac{${p.b}}{${p.b + v.v}}$`,
  });

  // 3 · La tabla de dos dados: se arrastra la suma por su regla y se iluminan sus parejas.
  const pares = s => { let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) c++; return c; };
  const suma = p => busca({ s: [2, 12] }, v => pares(v.s) * p.den === 36 && v.s > p.mayor);
  XG.tacto('dados-suma', {
    guia: [['drag', 'Corre la ficha por la regla de las sumas: se encienden las parejas que dan esa suma.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ s: 2 }), alto: () => 222, pie: 'Arrastra la ficha de la suma.',
    asas: () => [{ k: 's', min: 2, max: 12, paso: 1, cara: XG.asa.h, en: v => [30 + (v.s - 2) * 16.8, 206], de: x => (x - 30) / 16.8 + 2 }],
    ok: (v, p) => pares(v.s) * p.den === 36 && v.s > p.mayor, sol: p => suma(p), texto: p => `la suma ${suma(p).s}`,
    dib(v, K, p, f) {
      const s0 = R(v.s);
      let s = '';
      for (let a = 1; a <= 6; a++) { s += K.t(20, 35 + (a - 1) * 28, a, 's tm') + K.t(44 + (a - 1) * 28, 12, a, 's tm'); }
      for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) s += K.r(31 + (b - 1) * 28, 17 + (a - 1) * 28, 26, 26, a + b === s0 ? 'fA' : 'fc', 4);
      s += K.l(30, 206, 198, 206, 'lm gr');
      for (let q = 2; q <= 12; q++) s += K.t(30 + (q - 2) * 16.8, 192, q, 's tm');
      s += K.t(268, 60, '36 parejas', 's tm') + K.t(268, 80, 'igual de probables', 's tm');
      return s + K.f(f, K.t(268, 124, `${pares(s0)}/36`, 'B ta'));
    },
    aviso: (v, p) => `La suma ${R(v.s)} sale en ${pares(R(v.s))} de las 36 parejas; 1/${p.den} de 36 son ${36 / p.den} parejas. Y la suma debe pasar de ${p.mayor}.`,
    bien: (v, p) => `La suma ${v.s} sale en ${pares(v.s)} parejas: ${pares(v.s)}/36 = 1/${p.den}, y es mayor que ${p.mayor}.`,
    lee: v => `$\\tfrac{${pares(v.s)}}{36}$`,
  });

  // 4 · Ensayo: la chinche. Con la proporción vista en una muestra, se escoge cuántos lanzamientos hacer para esperar cierto
  // número de puntas arriba; la máquina lanza y cuenta.
  const arriba = (N, p) => Math.floor(N * p.k / p.n + 1e-9);
  const sube = (i, p) => Math.floor((i + 1) * p.k / p.n) > Math.floor(i * p.k / p.n);
  XG.ensayo('chinche-mil', {
    guia: [['drag', 'Corre la palanca para decidir cuántas chinches lanzar y toca ▶: caen y se cuentan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge cuántos lanzamientos hacer y lanza.', alto: () => 230, ms: 2600,
    lanza: () => [314, 208],
    ini: () => ({ N: 0 }),
    asas: () => [lev('N', 208, 70, 200, 0, 300, 10)],
    logra: (v, p) => v.N * p.k === p.meta * p.n,
    resultado: (v, p) => `En ${v.N} lanzamientos cayeron ${arriba(v.N, p)} con la punta arriba.`,
    sol: p => ({ N: p.meta * p.n / p.k }),
    texto: p => `${p.meta * p.n / p.k} lanzamientos`,
    aviso: (v, p) => `En la muestra cayeron ${p.k} de ${p.n} con la punta arriba. Con esa misma proporción, busca cuántos lanzamientos dan ${p.meta}.`,
    bien: (v, p) => `${p.k} de ${p.n} es la proporción; ${v.N} lanzamientos dan ${v.N} · ${p.k}/${p.n} = ${p.meta} con la punta arriba.`,
    lee: (v, p) => `$\\tfrac{${p.k}}{${p.n}} \\cdot ${v.N} = ${arriba(v.N, p)}$`,
    dib(v, K, p, t, mem) {
      const N = R(v.N / 10) * 10, hay = t > 0 ? Math.floor(t * N) : 0;
      const pin = (x, y, up, cl) => (up ? K.l(x, y + 3, x, y - 3, cl) + K.c(x, y + 3, 1.8, 'fk') : K.l(x - 3, y, x + 3, y, cl) + K.c(x - 3, y, 1.8, 'fk'));
      let s = K.t(16, 18, `muestra: ${p.n} lanzamientos`, 's tm', 'start');
      for (let i = 0; i < p.n; i++) s += pin(20 + i * 7.6, 34, sube(i, p), 'la');
      let up = 0;
      for (let i = 0; i < hay; i++) { const u = sube(i, p); if (u) up++; s += pin(22 + (i % 30) * 10, 58 + Math.floor(i / 30) * 12, u, u ? 'lg' : 'lm'); }
      s += ticket(K, 196, 2, 140, `queremos ${p.meta} arriba`);
      if (t > 0) s += K.t(170, 186, `arriba: ${up} de ${hay}`, 's ta');
      s += rastros(K, mem, 330, 186, r => `${R(r.N)}→${arriba(R(r.N), p)}`);
      return s + riel(K, 208, 70, 200, 0, 300, 10, 'lanzar', N);
    },
  });

  // 5 · La rifa más tacaña: la menor cantidad de premios con la que la rifa B ya es más probable que la A.
  const rifa = p => busca({ q: [0, p.nb] }, v => v.q * p.na > p.ka * p.nb && (v.q - 1) * p.na <= p.ka * p.nb);
  XG.tacto('rifa-minima', {
    guia: [['drag', 'Corre la raya de la rifa B: las boletas de la izquierda tienen premio.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ q: 0 }), alto: () => 206, pie: 'Arrastra la raya de los premios de la rifa B.',
    asas: p => [{ k: 'q', min: 0, max: p.nb, paso: 1, cara: XG.asa.h, en: v => [18 + v.q * 25, 188], de: x => (x - 18) / 25 }],
    ok: (v, p) => v.q * p.na > p.ka * p.nb && (v.q - 1) * p.na <= p.ka * p.nb, sol: p => rifa(p), texto: p => `${rifa(p).q} premios`,
    dib(v, K, p, f) {
      const q = R(v.q), bol = (x, y, w, pr) => K.r(x, y, w, 34, pr ? 'fg' : 'fc', 4) + (pr ? K.t(x + w / 2, y + 23, '★', 's tg') : '');
      let s = K.t(16, 30, 'rifa A', 's tm', 'start');
      for (let i = 0; i < p.na; i++) s += bol(30 + i * 28, 40, 24, i < p.ka);
      s += K.t(16, 112, 'rifa B', 's tm', 'start');
      for (let i = 0; i < p.nb; i++) s += bol(20 + i * 25, 122, 21, i < q);
      s += K.l(18 + q * 25, 116, 18 + q * 25, 166, 'lf d');
      return s + K.f(f, K.t(326, 30, `A: ${(p.ka / p.na).toFixed(2)}`, 's ta', 'end') + K.t(326, 112, `B: ${(q / p.nb).toFixed(2)}`, 's ta', 'end'));
    },
    aviso: (v, p) => `B con ${R(v.q)} premios da ${R(v.q)}/${p.nb}; A da ${p.ka}/${p.na}. Pásalas a decimal y compara; con un premio menos, B ya no debe ganar.`,
    bien: (v, p) => `${v.q}/${p.nb} ≈ ${(v.q / p.nb).toFixed(2)} supera ${p.ka}/${p.na} = ${(p.ka / p.na).toFixed(2)}, y con ${v.q - 1} premios (${((v.q - 1) / p.nb).toFixed(2)}) no alcanzaba.`,
    lee: (v, p) => `$\\tfrac{${v.q}}{${p.nb}} > \\tfrac{${p.ka}}{${p.na}}$`,
  });

  // 6 · El frasco de caramelos: lo contrario completa 1. Se pintan los de menta.
  XG.tacto('caramelos-menta', {
    guia: [['drag', 'Corre el asa bajo el frasco: los caramelos de la izquierda se vuelven de menta.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ m: 0 }), alto: () => 210, pie: 'Arrastra el asa bajo el frasco.',
    asas: p => [{ k: 'm', min: 0, max: p.n, paso: 1, cara: XG.asa.h, en: v => [64 + v.m * 10, 192], de: x => (x - 64) / 10 }],
    ok: (v, p) => (p.n - v.m) * p.no[1] === p.no[0] * p.n, sol: p => ({ m: p.n - p.no[0] * p.n / p.no[1] }), texto: p => `${p.n - p.no[0] * p.n / p.no[1]} de menta`,
    dib(v, K, p, f) {
      const m = R(v.m);
      let s = K.pl([[90, 34], [90, 172], [250, 172], [250, 34]], 'gr') + K.r(82, 22, 176, 12, 'fz', 4);
      for (let i = 0; i < p.n; i++) s += K.c(108 + (i % 6) * 25, 156 - Math.floor(i / 6) * 28, 10, i < m ? 'fo' : 'ff');
      s += K.l(64, 192, 304, 192, 'lm') + K.t(270, 60, 'menta', 's to', 'start') + K.t(270, 80, 'fresa', 's tf', 'start');
      return s + K.f(f, K.t(170, 14, `no menta: ${p.n - m}/${p.n}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.m)} de menta, los que no son de menta son ${p.n - R(v.m)} de ${p.n}. Lo que pasa y lo que no completan 1.`,
    bien: (v, p) => `No menta: ${p.n - v.m}/${p.n} = ${p.no[0]}/${p.no[1]}; menta: ${v.m}/${p.n}, lo que falta para 1.`,
    lee: (v, p) => `$1 - \\tfrac{${p.no[0]}}{${p.no[1]}} = \\tfrac{${v.m}}{${p.n}}$`,
  });

  // 7 · En movimiento: el dardo sobre la escala de 0 a 1. Se apunta y, al soltar, vuela.
  XG.suelta('dardo-escala', {
    guia: [['drag', 'Apunta la mira sobre la escala de 0 a 1 y suelta: el dardo vuela hasta ahí.', { tile: '●', slot: 'ahí' }]],
    alto: 200, ms: 1300, pie: 'Apunta y suelta el dardo.',
    asa: () => ({ min: 0, max: 100, paso: 5, ini: 50, cara: XG.asa.h, en: x => [30 + x * 2.8, 150], de: px => (px - 30) / 2.8 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const X = 30 + x * 2.8, da = f >= 1 && x === t.r;
      let s = K.r(20, 70, 300, 50, 'fc', 8) + K.l(30, 95, 310, 95, 'lm gr');
      [[0, '0'], [25, '1/4'], [50, '1/2'], [75, '3/4'], [100, '1']].forEach(([q, et]) => { s += K.l(30 + q * 2.8, 84, 30 + q * 2.8, 106, 'lm') + K.t(30 + q * 2.8, 62, et, 's tm'); });
      for (let q = 5; q < 100; q += 5) if (q % 25) s += K.l(30 + q * 2.8, 90, 30 + q * 2.8, 100, 'lr');
      if (f > 0) { const px = 170 + (X - 170) * f, py = 190 - 95 * f - Math.sin(Math.PI * f) * 40; s += K.l(px, py, px, py + 18, 'la gr') + K.p([[px - 4, py], [px + 4, py], [px, py - 8]], 'fA'); }
      else s += K.l(X, 106, X, 140, 'la d');
      if (f >= 1) s += K.c(X, 95, 6, da ? 'fG' : 'fA') + K.t(X, 136, String(x / 100), 'b ta');
      return s;
    },
    falla: (t, x) => `El dardo cayó en ${x / 100}. ${(t.e && t.e[x]) || 'Cuenta los casos que sirven y divídelos entre todos los casos posibles.'}`,
    cuenta: t => `$${t.c}$`,
  });

  // ══════════════════════════ Lección 4 · la libreta de doble entrada: lo que depende ══════════════════════════

  // 1 · Ensayo: la urna de la que se sacan dos bolas sin devolver. Se arma para que la primera roja salga una parte de las
  // veces y las dos rojas, otra; al correr se dibuja el árbol con lo que salió de esa urna.
  const dosRojas = p => v => { const t = v.r + v.b; return t >= 2 && v.r * p.pri[1] === p.pri[0] * t && v.r * (v.r - 1) * p.dos[1] === p.dos[0] * t * (t - 1); };
  XG.ensayo('urna-dos-rojas', {
    guia: [['drag', 'Mete bolas rojas y blancas con las dos palancas y toca ▶: se sacan dos, sin devolver la primera.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la urna con las dos palancas y saca dos bolas.', alto: () => 254, ms: 2600,
    lanza: () => [314, 226],
    ini: () => ({ r: 0, b: 0 }),
    asas: () => [lev('r', 212, 92, 150, 0, 10), lev('b', 240, 92, 150, 0, 10)],
    logra: (v, p) => dosRojas(p)(v),
    resultado: v => { const t = v.r + v.b; return t < 2 ? 'Con menos de dos bolas no se pueden sacar dos.' : `Tu urna: primera roja ${fr(v.r, t)}; después, otra roja ${fr(Math.max(0, v.r - 1), t - 1)}.`; },
    sol: p => busca({ r: [0, 10], b: [0, 10] }, dosRojas(p)),
    texto: p => { const s = busca({ r: [0, 10], b: [0, 10] }, dosRojas(p)); return `${s.r} rojas y ${s.b} blancas`; },
    aviso: (v, p) => `La primera roja debe salir ${fr(p.pri[0], p.pri[1])} de las veces; para la segunda hay una roja menos y una bola menos. Multiplica las dos ramas: debe dar ${fr(p.dos[0], p.dos[1])}.`,
    bien: v => `${fr(v.r, v.r + v.b)} · ${fr(v.r - 1, v.r + v.b - 1)} = ${fr(v.r * (v.r - 1), (v.r + v.b) * (v.r + v.b - 1))}: la segunda rama ya cambió porque no se devolvió la primera.`,
    lee: v => `$\\tfrac{${v.r}}{${v.r + v.b}} \\cdot \\tfrac{${Math.max(0, v.r - 1)}}{${Math.max(1, v.r + v.b - 1)}}$`,
    dib(v, K, p, t, mem) {
      const r = R(v.r), b = R(v.b), n = r + b, sale = t > 0.2 && n >= 2 && r >= 1;
      let s = K.pl([[16, 20], [16, 120], [128, 120], [128, 20]], 'gr') + K.t(72, 140, 'urna', 's tm');
      for (let i = 0; i < n; i++) s += K.c(32 + (i % 5) * 20, 108 - Math.floor(i / 5) * 20, 8, (i < r ? 'ff' : 'fc') + (sale && i === 0 ? ' rastro' : ''));
      s += ticket(K, 150, 156, 176, `1.ª roja: ${fr(p.pri[0], p.pri[1])}`, `las dos rojas: ${fr(p.dos[0], p.dos[1])}`);
      if (t > 0 && n >= 2) {
        s += K.c(160, 72, 5, 'fz') + K.f(Math.min(1, t * 2), K.l(160, 72, 236, 40, 'la gr') + K.c(236, 40, 8, 'ff') + K.t(194, 46, fr(r, n), 's ta') + K.l(160, 72, 236, 104, 'lm') + K.c(236, 104, 8, 'fc') + K.t(194, 106, fr(b, n), 's tm'));
        s += K.f(Math.max(0, t * 2 - 1), K.l(244, 40, 316, 40, 'la gr') + K.c(316, 40, 8, 'ff') + K.t(280, 32, fr(Math.max(0, r - 1), n - 1), 's ta'));
      }
      if (t >= 1 && n >= 2) s += caja(K, 150, 126, 176, `dos rojas: ${fr(r * Math.max(0, r - 1), n * (n - 1))}`, dosRojas(p)({ r, b }));
      s += rastros(K, mem, 16, 160, q => `${R(q.r)}R ${R(q.b)}B`, 'start');
      return s + riel(K, 212, 92, 150, 0, 10, 1, 'rojas', r) + riel(K, 240, 92, 150, 0, 10, 1, 'blancas', b);
    },
  });

  // 2 · La tabla del bus: se llena la casilla que falta para que, entre quienes usan bus, la probabilidad de la mañana cumpla.
  XG.tacto('tabla-bus', {
    guia: [['drag', 'Alarga la barra de la casilla «mañana · bus»: la de al lado se ajusta sola.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 0 }), alto: () => 210, pie: 'Arrastra la barra de la casilla que falta.',
    asas: p => [{ k: 'x', min: 0, max: p.m, paso: 1, cara: XG.asa.h, en: v => [118 + v.x * 5, 86], de: x => (x - 118) / 5 }],
    ok: (v, p) => v.x * p.cond[1] === p.cond[0] * (v.x + p.bt), sol: p => ({ x: p.cond[0] * p.bt / (p.cond[1] - p.cond[0]) }), texto: p => `${p.cond[0] * p.bt / (p.cond[1] - p.cond[0])} de la mañana usan bus`,
    dib(v, K, p, f) {
      const x = R(v.x);
      let s = K.t(165, 30, 'bus', 's ta') + K.t(275, 30, 'sin bus', 's tm');
      s += K.t(18, 90, `mañana (${p.m})`, 's', 'start') + K.t(18, 140, `tarde (${p.t})`, 's', 'start');
      s += K.l(112, 40, 112, 170, 'lm') + K.l(222, 40, 222, 170, 'lm') + K.l(14, 112, 330, 112, 'lm') + K.l(14, 40, 330, 40, 'lm');
      s += K.r(118, 78, x * 5, 16, 'fA', 3) + K.t(165, 70, x, 's');
      s += K.r(228, 78, (p.m - x) * 5, 16, 'fc', 3) + K.t(275, 70, p.m - x, 's tm');
      s += K.r(118, 128, p.bt * 5, 16, 'fA', 3) + K.t(165, 122, p.bt, 's') + K.r(228, 128, (p.t - p.bt) * 5, 16, 'fc', 3) + K.t(275, 122, p.t - p.bt, 's tm');
      s += K.t(165, 190, `usan bus: ${x + p.bt}`, 's ta');
      return s + K.f(f, K.t(278, 190, `mañana: ${x}/${x + p.bt}`, 's ta'));
    },
    aviso: (v, p) => `Entre los que usan bus hay ${R(v.x) + p.bt}, y de ellos ${R(v.x)} son de la mañana: ${R(v.x)}/${R(v.x) + p.bt}. Abajo va solo el total de los que usan bus.`,
    bien: (v, p) => `Entre los ${v.x + p.bt} que usan bus, ${v.x} son de la mañana: ${v.x}/${v.x + p.bt} = ${fr(p.cond[0], p.cond[1])}.`,
    lee: (v, p) => `$\\tfrac{${v.x}}{${v.x} + ${p.bt}} = \\tfrac{${p.cond[0]}}{${p.cond[1]}}$`,
  });

  // 3 · Ensayo: las dos alarmas en 100 noches. Se ajusta cada probabilidad de falla y la cuadrícula se llena noche a noche:
  // las dos fallan en el rectángulo que comparten (por eso se multiplica).
  const alarmas = p => v => v.a * v.b === p.ambas && v.b === p.veces * v.a;
  XG.ensayo('noches-alarma', {
    guia: [['drag', 'Ajusta cuánto falla cada alarma con las palancas y toca ▶: se llenan 100 noches.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ajusta las dos alarmas y corre las 100 noches.', alto: () => 262, ms: 3000,
    lanza: () => [314, 228],
    ini: () => ({ a: 0, b: 0 }),
    asas: () => [lev('a', 214, 92, 150, 0, 10), lev('b', 242, 92, 150, 0, 10)],
    logra: (v, p) => alarmas(p)(v),
    resultado: v => `En 100 noches fallaron las dos en ${v.a * v.b}; A falló en ${v.a * 10} y B en ${v.b * 10}.`,
    sol: p => busca({ a: [0, 10], b: [0, 10] }, alarmas(p)),
    texto: p => { const s = busca({ a: [0, 10], b: [0, 10] }, alarmas(p)); return `A falla ${s.a / 10} y B ${s.b / 10}`; },
    aviso: (v, p) => `Que fallen las dos es el rectángulo común: (falla A) · (falla B) de las 100 noches. Busca dos décimas, B igual a ${p.veces} veces A, cuyo producto dé ${p.ambas} de 100.`,
    bien: v => `${v.a / 10} · ${v.b / 10} = ${v.a * v.b / 100}: ${v.a * v.b} de 100 noches fallan las dos, y B falla el doble que A.`,
    lee: v => `$${v.a / 10} \\cdot ${v.b / 10} = ${v.a * v.b / 100}$`,
    dib(v, K, p, t, mem) {
      const a = R(v.a), b = R(v.b), hay = t > 0 ? Math.floor(t * 100) : 0;
      let s = K.r(30, 20, 140, 140, 'fc', 2);
      s += K.r(30, 164, a * 14, 6, 'ff', 2) + K.r(174, 20, 6, b * 14, 'fg', 2) + K.t(30, 186, 'falla A', 's tf', 'start') + K.t(186, 16, 'falla B', 's tg', 'start');
      let dos = 0;
      for (let k = 0; k < hay; k++) {
        const i = k % 10, j = Math.floor(k / 10), fa = i < a, fb = j < b;
        if (fa && fb) dos++;
        s += K.r(31 + i * 14, 21 + j * 14, 12, 12, fa && fb ? 'fF' : fa ? 'ff' : fb ? 'fg' : 'fa', 2);
      }
      s += ticket(K, 194, 40, 138, 'B falla el doble que A', `y las dos en ${p.ambas} de 100`);
      if (t > 0) s += K.t(263, 110, `noche ${hay}`, 's ta') + K.t(263, 128, `las dos: ${dos}`, 's tf');
      s += rastros(K, mem, 330, 186, r => `${R(r.a) / 10}·${R(r.b) / 10}`);
      return s + riel(K, 214, 92, 150, 0, 10, 1, 'falla A', a / 10) + riel(K, 242, 92, 150, 0, 10, 1, 'falla B', b / 10);
    },
  });

  // 4 · La bolsa antes y después: sale una dorada y no se devuelve. Se echan azules para que la segunda cumpla.
  XG.tacto('bolsa-segunda', {
    guia: [['drag', 'Corre el asa para echar azules; la segunda bolsa es la misma sin la dorada que salió.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 0 }), alto: () => 214, pie: 'Arrastra el asa bajo la bolsa de la izquierda.',
    asas: () => [{ k: 'a', min: 0, max: 15, paso: 1, cara: XG.asa.h, en: v => [24 + v.a * 8.5, 196], de: x => (x - 24) / 8.5 }],
    ok: (v, p) => (p.d - 1) * p.cond[1] === p.cond[0] * (p.d - 1 + v.a), sol: p => ({ a: (p.d - 1) * p.cond[1] / p.cond[0] - (p.d - 1) }), texto: p => `${(p.d - 1) * p.cond[1] / p.cond[0] - (p.d - 1)} azules`,
    dib(v, K, p, f) {
      const a = R(v.a), bolsa = (x0, d) => {
        let s = K.p([[x0 + 10, 60], [x0 + 140, 60], [x0 + 130, 176], [x0 + 20, 176]], 'fc');
        for (let i = 0; i < d + a; i++) s += K.c(x0 + 34 + (i % 5) * 21, 162 - Math.floor(i / 5) * 21, 8.5, i < d ? 'fG' : 'fa');
        return s;
      };
      let s = bolsa(10, p.d) + bolsa(186, p.d - 1) + K.t(85, 50, 'antes', 's tm') + K.t(261, 50, 'después', 's tm');
      s += K.ar(150, 100, 196, 100, 'lg') + K.c(173, 82, 8.5, 'fG') + K.t(173, 26, 'sale una dorada', 's tg');
      s += K.l(24, 196, 152, 196, 'lm');
      return s + K.f(f, K.t(261, 202, `otra dorada: ${p.d - 1}/${p.d - 1 + a}`, 's ta'));
    },
    aviso: (v, p) => `Después de sacar la dorada quedan ${p.d - 1} doradas de ${p.d - 1 + R(v.a)} bolas. La segunda se mide en la bolsa de después.`,
    bien: (v, p) => `Quedan ${p.d - 1} doradas de ${p.d - 1 + v.a}: ${p.d - 1}/${p.d - 1 + v.a} = ${fr(p.cond[0], p.cond[1])}.`,
    lee: (v, p) => `$\\tfrac{${p.d - 1}}{${p.d - 1 + v.a}} = \\tfrac{${p.cond[0]}}{${p.cond[1]}}$`,
  });

  // 5 · Contraejemplo de dependencia: se ajustan los días tarde con lluvia hasta que la lluvia ya no cambie la probabilidad.
  XG.tacto('lluvia-tarde', {
    guia: [['drag', 'Corre el asa de los días con lluvia: los de la izquierda son días en que el bus llegó tarde.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 0 }), alto: () => 214, pie: 'Arrastra el asa de los días con lluvia.',
    asas: p => [{ k: 'x', min: 0, max: p.ll, paso: 1, cara: XG.asa.h, en: v => [30 + v.x * 12, 100], de: x => (x - 30) / 12 }],
    ok: (v, p) => v.x * p.sec === p.st * p.ll, sol: p => ({ x: p.st * p.ll / p.sec }), texto: p => `${p.st * p.ll / p.sec} días tarde con lluvia`,
    dib(v, K, p, f) {
      const x = R(v.x), dia = (cx, cy, tarde, lluvia) => K.r(cx, cy, 20, 18, tarde ? 'ff' : 'fc', 4) + (lluvia ? K.l(cx + 6, cy + 5, cx + 4, cy + 13, 'la') + K.l(cx + 13, cy + 5, cx + 11, cy + 13, 'la') : K.c(cx + 10, cy + 9, 4, 'fg'));
      let s = K.t(16, 24, `${p.ll} días con lluvia`, 's ta', 'start');
      for (let i = 0; i < p.ll; i++) s += dia(30 + (i % 10) * 24, 34 + Math.floor(i / 10) * 24, i < x, true);
      s += K.l(30, 100, 270, 100, 'lm') + K.t(16, 128, `${p.sec} días secos`, 's tm', 'start');
      for (let i = 0; i < p.sec; i++) s += dia(30 + (i % 10) * 24, 138 + Math.floor(i / 10) * 22, i < p.st, false);
      s += K.r(290, 34, 14, 14, 'ff', 3) + K.t(288, 64, 'tarde', 's tf', 'start');
      return s + K.f(f, K.t(330, 120, `${x}/${p.ll}`, 's ta', 'end') + K.t(330, 210, `${p.st}/${p.sec}`, 's ta', 'end'));
    },
    aviso: (v, p) => `Con lluvia llegó tarde ${R(v.x)} de ${p.ll} días; sin lluvia, ${p.st} de ${p.sec}. Para que la lluvia no cambie nada, las dos partes deben ser iguales.`,
    bien: (v, p) => `${v.x}/${p.ll} = ${p.st}/${p.sec}: llueva o no, el bus llega tarde con la misma probabilidad. Los dos hechos son independientes.`,
    lee: (v, p) => `$\\tfrac{${v.x}}{${p.ll}} = \\tfrac{${p.st}}{${p.sec}}$`,
  });

  // 6 · Dos semáforos seguidos: el cuadrado de área. Se baja el borde del verde del segundo.
  XG.tacto('dos-semaforos', {
    guia: [['drag', 'Baja el borde del verde del segundo semáforo: el rectángulo común es pasar los dos en verde.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ b: 0 }), alto: () => 210, pie: 'Arrastra el borde del verde del segundo semáforo.',
    asas: () => [{ k: 'b', min: 0, max: 8, paso: 1, cara: XG.asa.v, en: v => [202, 24 + v.b * 20], de: (x, y) => (y - 24) / 20 }],
    ok: (v, p) => p.a[0] * v.b * p.meta[1] === p.a[1] * 8 * p.meta[0], sol: p => ({ b: p.a[1] * 8 * p.meta[0] / (p.a[0] * p.meta[1]) }), texto: p => `el segundo en verde ${p.a[1] * 8 * p.meta[0] / (p.a[0] * p.meta[1])}/8 del tiempo`,
    dib(v, K, p, f) {
      const b = R(v.b), wa = 160 * p.a[0] / p.a[1];
      let s = K.r(30, 24, 160, 160, 'fc', 2) + K.r(30, 24, wa, 160, 'fo', 2) + K.r(30, 24, 160, b * 20, 'fg', 2) + K.r(30, 24, wa, b * 20, 'fA', 2);
      for (let i = 1; i < 8; i++) s += K.l(30, 24 + i * 20, 190, 24 + i * 20, 'lr');
      for (let i = 1; i < p.a[1]; i++) s += K.l(30 + i * 160 / p.a[1], 24, 30 + i * 160 / p.a[1], 184, 'lr');
      s += K.t(30 + wa / 2, 202, `1.º en verde: ${fr(p.a[0], p.a[1])}`, 's to') + K.t(226, 40, '2.º en verde', 's tg', 'start');
      return s + K.f(f, K.t(274, 120, `${fr(p.a[0], p.a[1])} · ${b}/8`, 's ta') + K.t(274, 140, `= ${fr(p.a[0] * b, p.a[1] * 8)}`, 's ta'));
    },
    aviso: (v, p) => `El rectángulo común ocupa ${fr(p.a[0], p.a[1])} · ${R(v.b)}/8 del cuadrado, y debe ocupar ${fr(p.meta[0], p.meta[1])}.`,
    bien: (v, p) => `${fr(p.a[0], p.a[1])} · ${v.b}/8 = ${fr(p.a[0] * v.b, p.a[1] * 8)} = ${fr(p.meta[0], p.meta[1])}: dos cosas que no se afectan se multiplican.`,
    lee: (v, p) => `$\\tfrac{${p.a[0]}}{${p.a[1]}} \\cdot \\tfrac{${v.b}}{8} = \\tfrac{${p.meta[0]}}{${p.meta[1]}}$`,
  });

  // 7 · En movimiento: la canica que rueda y cae en el vaso del porcentaje que responde.
  XG.suelta('canica-vasos', {
    guia: [['drag', 'Corre la mira sobre el vaso del porcentaje que responde y suelta: la canica rueda y cae.', { tile: '●', slot: 'ahí' }]],
    alto: 210, ms: 1600, pie: 'Apunta al vaso y suelta la canica.',
    asa: () => ({ min: 0, max: 60, paso: 5, ini: 60, cara: XG.asa.h, en: x => [30 + x / 5 * 23, 120], de: px => (px - 30) / 23 * 5 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const X = 30 + x / 5 * 23, da = f >= 1 && x === t.r;
      let s = K.l(14, 30, 120, 70, 'lm gr') + K.l(120, 70, 320, 70, 'lm');
      for (let i = 0; i <= 12; i++) { const cx = 30 + i * 23; s += K.p([[cx - 9, 150], [cx + 9, 150], [cx + 7, 178], [cx - 7, 178]], da && i * 5 === x ? 'fo' : 'fc') + K.t(cx, 196, i * 5, 's tm'); }
      if (f > 0) {
        let bx, by;
        if (f * 1.6 < 1) { bx = 14 + (X - 14) * f * 1.6; by = bx < 120 ? 30 + (bx - 14) * 40 / 106 : 70; } else { bx = X; by = 70 + 98 * Math.min(1, (f * 1.6 - 1) / 0.6) ** 2; }
        s += K.c(bx, by - 7, 7, 'fA');
      } else s += K.c(20, 24, 7, 'fA') + K.l(X, 106, X, 144, 'la d');
      if (f >= 1) s += K.t(X, 142, `${x} %`, 'b ta');
      return s;
    },
    falla: (t, x) => `Cayó en el vaso de ${x} %. ${(t.e && t.e[x]) || 'Seguidos se multiplican; mira si la primera vez cambia lo que queda.'}`,
    cuenta: t => `$${t.c}$`,
  });

  return { fact, C, P, pares };
})();
